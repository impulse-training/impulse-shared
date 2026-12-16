import { TagGroup, Tactic } from "../schemas";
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
    byName: Map<string, {
        groupId: string;
        options: Map<string, string>;
    }>;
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
export declare const PINNED_TACTIC_BONUS = 3;
/** Ranking boost for a tactic the user made themselves (see
 * `tacticIsUserOwned`). The thing they told us helps should outrank a generic
 * catalog tactic that matches the moment about as well; a strong tag/topic
 * match on a catalog tactic still competes. Smaller than a pin: a pin is an
 * explicit human call about THIS moment's fit, ownership is a standing prior. */
export declare const OWNED_TACTIC_BONUS = 2;
/**
 * True for a tactic the user made themselves: it lives in their library
 * (`users/{uid}/tactics/...`) and is not a kept copy of a catalog tactic.
 * `createdByUid` can't answer this: copying a catalog tactic stamps it too.
 * Only `sourceRefPath` (set on every kept copy) tells the two apart.
 */
export declare function tacticIsUserOwned(tactic: Pick<TacticWithMeta, "path" | "sourceRefPath">): boolean;
export declare function buildTagGroupLookup(tagGroups: Array<{
    id: string;
    data: TagGroup;
}>): TagGroupLookup;
export declare function scoreTactic(tactic: TacticWithMeta, sessionTags: Record<string, string[]>, recentTacticIds: string[], tacticRatings: Map<string, TacticRatings>, lookup: TagGroupLookup, context?: TacticScoringContext): number | null;
export declare function selectBestTacticsPerPhase(allTactics: TacticWithMeta[], sessionTags: Record<string, string[]>, recentTacticIds: string[], tacticRatings: Map<string, TacticRatings>, lookup: TagGroupLookup, context?: TacticScoringContext): TacticWithMeta[];
/**
 * Returns true if the session has any primary tag groups with values set,
 * or has any behavior IDs assigned. Used to gate plan improvisation —
 * non-primary tags alone (location, moment) should not trigger improvisation.
 */
export declare function sessionHasPrimaryTagsOrBehaviors(sessionTags: Record<string, string[]>, tagGroups: Array<{
    id: string;
    isPrimary?: boolean;
}>, behaviorIds?: string[]): boolean;
