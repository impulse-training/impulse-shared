import type { UsedTacticAgreement } from "../schemas/agreement";
import type {
  TacticEffectiveness,
  TacticEffectivenessSessionOutcome,
} from "../schemas/tacticEffectiveness";

/**
 * What a person reaches for when one urge or situation comes: the toolkit
 * beside (or instead of) their one "next time" commitment. Nothing here is
 * stored. It is read from how the times they used each tactic went, so a
 * go-to is earned, and goes when it stops helping.
 */
export interface GoTo {
  tacticId: string;
  /** Times they did it and went without. */
  helped: number;
  /** It was their last next-time plan here, now used. */
  lastUsed: boolean;
}

/** One time could be luck. */
const MIN_HELPED = 2;
const MAX_GO_TOS = 4;

const helped = (o: TacticEffectivenessSessionOutcome) =>
  o.rating !== "not_helpful" && (o.rating === "helpful" || (o.completed && o.actedOnUrge === false));
const didNotHelp = (o: TacticEffectivenessSessionOutcome) =>
  o.rating === "not_helpful" || (o.rating !== "helpful" && o.completed && o.actedOnUrge === true);
const at = (o: TacticEffectivenessSessionOutcome) => o.sessionDate?.toMillis?.() ?? 0;

/**
 * Their go-tos for one urge or situation, best first. `matches` picks the
 * uses that were about it. The plan they last used comes first whatever its
 * count, unless that use is known not to have helped. The plan that stands
 * for next time is left out: it has its own place.
 */
export function goTosFor({
  effectiveness,
  matches,
  lastUsedAgreement,
  nextTimeTacticId,
  excludedTacticIds = [],
}: {
  effectiveness: Pick<TacticEffectiveness, "tacticId" | "outcomesBySession">[];
  matches: (outcome: TacticEffectivenessSessionOutcome) => boolean;
  lastUsedAgreement?: Pick<UsedTacticAgreement, "tacticId">;
  nextTimeTacticId?: string;
  /** Tactics they said are not for this. */
  excludedTacticIds?: string[];
}): GoTo[] {
  const left = new Set([...excludedTacticIds, ...(nextTimeTacticId ? [nextTimeTacticId] : [])]);
  const rows = effectiveness.map(({ tacticId, outcomesBySession }) => {
    const uses = Object.values(outcomesBySession ?? {}).filter(matches).sort((a, b) => at(b) - at(a));
    const wins = uses.filter(helped).length;
    return {
      tacticId,
      helped: wins,
      earned: wins >= MIN_HELPED && wins > uses.filter(didNotHelp).length,
      lastFailed: !!uses[0] && didNotHelp(uses[0]),
    };
  });

  const lastId = lastUsedAgreement?.tacticId;
  const last = rows.find((r) => r.tacticId === lastId);
  const showLast = !!lastId && !last?.lastFailed;
  const earned = rows
    .filter((r) => r.earned && !(showLast && r.tacticId === lastId))
    .sort((a, b) => b.helped - a.helped)
    .map(({ tacticId, helped }) => ({ tacticId, helped, lastUsed: tacticId === lastId }));
  return [
    ...(showLast && lastId ? [{ tacticId: lastId, helped: last?.helped ?? 0, lastUsed: true }] : []),
    ...earned,
  ]
    .filter((g) => !left.has(g.tacticId))
    .slice(0, MAX_GO_TOS);
}
