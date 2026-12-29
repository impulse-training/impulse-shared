import { TagGroup, Tactic, TacticPhase } from "../schemas";
import { orderTerminalTacticsLast, tacticIsTerminal } from "./tacticOrdering";

// ── Types ────────────────────────────────────────────────────────────────────

export interface TacticWithMeta extends Tactic {
  id: string;
  path: string;
}

export interface TagGroupLookup {
  /**
   * Map from lowercase group NAME **or** group ID -> { groupId, options }.
   *
   * Indications name their group in free text (see `tagIndicationSchema`), and
   * both forms occur in the wild: seeded tactics/plans were authored against
   * group ids ("emotion", "activity") while the group's display name is
   * "Feeling"/"Activity". Keying on the name alone silently dropped every
   * id-keyed indication — they never matched, and a dead indication looks
   * exactly like a tactic that simply didn't rank. So accept either, with the
   * name taking precedence if some other group's id ever collides with it.
   *
   * `options` is keyed the same way: lowercase option label or option id.
   */
  byName: Map<
    string,
    { groupId: string; options: Map<string, string> }
  >;
}

export interface TacticRatings {
  helpful: number;
  notHelpful: number;
}

/**
 * Per-session controls layered on top of tag/rating scoring. Carries the
 * human-oversight and behavior-fit signals: which behaviors/topics the session
 * is about, plus pinned (boost) and suppressed (hard-exclude) tactic IDs
 * gathered from behavior- and user-level preferences.
 */
export interface TacticScoringContext {
  behaviorIds?: string[];
  behaviorTopicIds?: string[];
  pinnedTacticIds?: string[];
  suppressedTacticIds?: string[];
  /**
   * True when the session carries no primary-tag signal (only a behavior, or
   * nothing). Used to hard-exclude presumptuous tactics (see `presumesState`)
   * whose fit we can't justify without context — otherwise they win arbitrary
   * ties on empty tags and get suggested regardless of the user's situation.
   */
  lowSignal?: boolean;
  /** The session's conversation mode. Used to hard-exclude tactics whose
   * `excludeModes` names this mode (see `tacticSchema.excludeModes`). */
  sessionMode?: "voice" | "text";
}

/** Ranking boost applied to a pinned tactic. Large enough to clear a tactic's
 * recency penalty, small enough that a strong tag/topic match still competes. */
export const PINNED_TACTIC_BONUS = 3;

/** Ranking boost for a tactic the user made themselves (see
 * `tacticIsUserOwned`). The thing they told us helps should outrank a generic
 * catalog tactic that matches the moment about as well; a strong tag/topic
 * match on a catalog tactic still competes. Smaller than a pin: a pin is an
 * explicit human call about THIS moment's fit, ownership is a standing prior. */
export const OWNED_TACTIC_BONUS = 2;

/**
 * True for a tactic the user made themselves: it lives in their library
 * (`users/{uid}/tactics/...`) and is not a kept copy of a catalog tactic.
 * `createdByUid` can't answer this: copying a catalog tactic stamps it too.
 * Only `sourceRefPath` (set on every kept copy) tells the two apart.
 */
export function tacticIsUserOwned(
  tactic: Pick<TacticWithMeta, "path" | "sourceRefPath">,
): boolean {
  return tactic.path.startsWith("users/") && !tactic.sourceRefPath;
}

// ── Tag group lookup builder ─────────────────────────────────────────────────

export function buildTagGroupLookup(
  tagGroups: Array<{ id: string; data: TagGroup }>,
): TagGroupLookup {
  const byName = new Map<
    string,
    { groupId: string; options: Map<string, string> }
  >();

  const entries = tagGroups.map(({ id, data }) => {
    const optionsMap = new Map<string, string>();
    // Ids first, labels second: a label wins any collision with an unrelated
    // option's id within the same group.
    for (const opt of data.options) optionsMap.set(opt.id.toLowerCase(), opt.id);
    for (const opt of data.options) {
      optionsMap.set(opt.label.toLowerCase(), opt.id);
    }
    return { id, data, entry: { groupId: id, options: optionsMap } };
  });

  // Two passes rather than one, so a group's display name always beats some
  // OTHER group's id — with a single pass the winner would depend on the order
  // the groups came back from Firestore.
  for (const { id, entry } of entries) byName.set(id.toLowerCase(), entry);
  for (const { data, entry } of entries) {
    byName.set(data.name.toLowerCase(), entry);
  }

  return { byName };
}

// ── Resolve tag indication to session tag keys ───────────────────────────────

function tagIndicationMatchesSession(
  indication: { tagGroupName: string; optionLabels: string[] },
  sessionTags: Record<string, string[]>,
  lookup: TagGroupLookup,
): boolean {
  const groupEntry = lookup.byName.get(indication.tagGroupName.toLowerCase());
  if (!groupEntry) return false;

  const sessionValues = sessionTags[groupEntry.groupId];
  if (!sessionValues || sessionValues.length === 0) return false;

  for (const label of indication.optionLabels) {
    const optionId = groupEntry.options.get(label.toLowerCase());
    if (optionId && sessionValues.includes(optionId)) {
      return true;
    }
  }

  return false;
}

// ── Score a single tactic ────────────────────────────────────────────────────

export function scoreTactic(
  tactic: TacticWithMeta,
  sessionTags: Record<string, string[]>,
  recentTacticIds: string[],
  tacticRatings: Map<string, TacticRatings>,
  lookup: TagGroupLookup,
  context: TacticScoringContext = {},
): number | null {
  const {
    behaviorIds,
    behaviorTopicIds,
    pinnedTacticIds,
    suppressedTacticIds,
    lowSignal,
    sessionMode,
  } = context;

  // 1. Hard exclude: user/behavior suppression (human oversight)
  if (suppressedTacticIds?.includes(tactic.id)) {
    return null; // EXCLUDED
  }

  // 1a. Hard exclude: tactic is contraindicated for this session's mode
  //     (e.g. a tactic that doesn't work spoken aloud shouldn't surface in a
  //     voice session).
  if (sessionMode && tactic.excludeModes?.includes(sessionMode)) {
    return null; // EXCLUDED
  }

  // 1b. Hard exclude: presumptuous tactic on a low-signal session. A tactic that
  //     presumes a physical state we can't verify (e.g. "Stand Up" presumes the
  //     user is sitting/lying) is only eligible once the session has real
  //     context — otherwise we'd suggest it on empty tags, where the "choice" is
  //     arbitrary and may contradict the user's situation.
  if (tactic.presumesState && lowSignal) {
    return null; // EXCLUDED
  }

  // 2. Hard exclude: tag contraindications
  if (tactic.contraindications?.tags) {
    for (const contra of tactic.contraindications.tags) {
      if (tagIndicationMatchesSession(contra, sessionTags, lookup)) {
        return null; // EXCLUDED
      }
    }
  }

  // 3. Hard exclude: behavior-topic contraindications (e.g. anxiety
  //    down-regulators are a poor fit for arousal-driven sexual urges)
  if (tactic.contraindications?.behaviorTopics && behaviorTopicIds?.length) {
    for (const contra of tactic.contraindications.behaviorTopics) {
      if (behaviorTopicIds.includes(contra.behaviorTopicId)) {
        return null; // EXCLUDED
      }
    }
  }

  // 4. Base score
  let score = 1;

  // 5. Behavior indication boost
  if (tactic.indications?.behaviors && behaviorIds?.length) {
    for (const indication of tactic.indications.behaviors) {
      if (behaviorIds.includes(indication.behaviorId)) {
        score += indication.weight;
      }
    }
  }

  // 6. Behavior-topic indication boost
  if (tactic.indications?.behaviorTopics && behaviorTopicIds?.length) {
    for (const indication of tactic.indications.behaviorTopics) {
      if (behaviorTopicIds.includes(indication.behaviorTopicId)) {
        score += indication.weight;
      }
    }
  }

  // 7. Tag indication boost
  if (tactic.indications?.tags) {
    for (const indication of tactic.indications.tags) {
      if (tagIndicationMatchesSession(indication, sessionTags, lookup)) {
        score += indication.weight;
      }
    }
  }

  // 8. Pinned-tactic boost (human oversight)
  if (pinnedTacticIds?.includes(tactic.id)) {
    score += PINNED_TACTIC_BONUS;
  }

  // 8a. The user's own tactic (standing prior, see OWNED_TACTIC_BONUS)
  if (tacticIsUserOwned(tactic)) {
    score += OWNED_TACTIC_BONUS;
  }

  // 9. Recency penalty -- most recent 3 completed tactics are penalized
  const recencyIndex = recentTacticIds.indexOf(tactic.id);
  if (recencyIndex !== -1 && recencyIndex < 3) {
    score -= 3 - recencyIndex; // -3, -2, -1
  }

  // 10. User rating boost
  const ratings = tacticRatings.get(tactic.id);
  if (ratings) {
    const total = ratings.helpful + ratings.notHelpful;
    if (total > 0) {
      const helpfulRatio = ratings.helpful / total;
      const confidence = Math.min(total / 5, 1);
      // Range: roughly -2 to +2
      score += (helpfulRatio * 2 - 1) * confidence * 2;
    }
  }

  return score;
}

// ── Select best tactic per phase ─────────────────────────────────────────────

export function selectBestTacticsPerPhase(
  allTactics: TacticWithMeta[],
  sessionTags: Record<string, string[]>,
  recentTacticIds: string[],
  tacticRatings: Map<string, TacticRatings>,
  lookup: TagGroupLookup,
  context: TacticScoringContext = {},
): TacticWithMeta[] {
  const phases: TacticPhase[] = ["regulate", "shift", "reengage"];
  const selected: TacticWithMeta[] = [];

  for (const phase of phases) {
    const phaseTactics = allTactics.filter((t) => t.phase === phase);
    let best: { tactic: TacticWithMeta; score: number } | null = null;

    for (const tactic of phaseTactics) {
      const score = scoreTactic(
        tactic,
        sessionTags,
        recentTacticIds,
        tacticRatings,
        lookup,
        context,
      );
      if (score === null) continue;
      // Ties go to the user's own tactic. Catalog tactics are loaded first, so
      // a plain `>` handed every tie to the catalog.
      if (
        !best ||
        score > best.score ||
        (score === best.score &&
          tacticIsUserOwned(tactic) &&
          !tacticIsUserOwned(best.tactic))
      ) {
        best = { tactic, score };
      }
    }

    if (best) {
      selected.push(best.tactic);
    }
  }

  // Phase order puts a regulate-phase "turn off your phone" first; a terminal
  // tactic ends the guided session, so it must close the sequence instead.
  return orderTerminalTacticsLast(selected, tacticIsTerminal);
}

// ── Check if session has primary tags or behaviors ───────────────────────────

/**
 * Returns true if the session has any primary tag groups with values set,
 * or has any behavior IDs assigned. Used to gate plan improvisation —
 * non-primary tags alone (location, moment) should not trigger improvisation.
 */
export function sessionHasPrimaryTagsOrBehaviors(
  sessionTags: Record<string, string[]>,
  tagGroups: Array<{ id: string; isPrimary?: boolean }>,
  behaviorIds?: string[],
): boolean {
  if (behaviorIds && behaviorIds.length > 0) return true;

  for (const group of tagGroups) {
    if (group.isPrimary && sessionTags[group.id]?.length > 0) {
      return true;
    }
  }

  return false;
}
