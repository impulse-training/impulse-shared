import { z } from "zod";
import { timestampSchema } from "../../utils/timestampSchema";
import { logBaseSchema } from "./base";

/**
 * A card asking the member to confirm an entry for one of their tracked
 * behaviors before anything is logged: "Log 1 glass of Water?".
 *
 * Written by the coach's proposeBehaviorLog tool when, in Impulse Mode, the
 * member says they are having (or just had) something a behavior of theirs
 * counts — "I'll have a water" for a Water behavior tracked in glasses.
 * Owner decision 2026-12-10 (LXUsbnHmAXG7VpeTmNIr): saying it logs a glass,
 * but only after the member confirms it on a card. So the coach never writes
 * the behavior log itself; the client does, when the member taps the card's
 * confirm button, and records the outcome here:
 *
 * - `status: "logged"` with `behaviorLogId` — the behavior log it created;
 * - `status: "dismissed"` — the member said not now, nothing was logged.
 *
 * Absent `status` = still waiting for the member.
 */
export const behaviorLogProposalLogSchema = logBaseSchema.extend({
  type: z.literal("behavior_log_proposal"),
  isDisplayable: z.literal(true),
  data: z.object({
    behaviorId: z.string().min(1),
    behaviorName: z.string().min(1),
    /** The amount to log, in the behavior's own unit (1 glass). */
    value: z.number().positive(),
    /** The behavior's tracking unit at proposal time ("glasses"), if any. */
    unit: z.string().optional(),
    status: z.enum(["logged", "dismissed"]).optional(),
    behaviorLogId: z.string().optional(),
    respondedAt: timestampSchema.optional(),
  }),
});

export type BehaviorLogProposalLog = z.infer<
  typeof behaviorLogProposalLogSchema
>;
