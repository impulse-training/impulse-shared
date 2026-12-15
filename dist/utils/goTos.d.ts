import type { UsedTacticAgreement } from "../schemas/agreement";
import type { TacticEffectiveness, TacticEffectivenessSessionOutcome } from "../schemas/tacticEffectiveness";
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
/**
 * Their go-tos for one urge or situation, best first. `matches` picks the
 * uses that were about it. The plan they last used comes first whatever its
 * count, unless that use is known not to have helped. The plan that stands
 * for next time is left out: it has its own place.
 */
export declare function goTosFor({ effectiveness, matches, lastUsedAgreement, nextTimeTacticId, excludedTacticIds, }: {
    effectiveness: Pick<TacticEffectiveness, "tacticId" | "outcomesBySession">[];
    matches: (outcome: TacticEffectivenessSessionOutcome) => boolean;
    lastUsedAgreement?: Pick<UsedTacticAgreement, "tacticId">;
    nextTimeTacticId?: string;
    /** Tactics they said are not for this. */
    excludedTacticIds?: string[];
}): GoTo[];
