import { z } from "zod";
import { timestampSchema } from "../../utils/timestampSchema";
import { logBaseSchema } from "./base";

/**
 * The card that opens the choice of how to manage a behavior (`choose`), and
 * the one that asks how a held step went (`next_step`). The app opens a screen
 * from it; the server works out what is open, writes the behavior and answers
 * the card (utils/behaviorModality).
 */
export const modalityChoiceLogSchema = logBaseSchema.extend({
  type: z.literal("modality_choice"),
  isDisplayable: z.literal(true),
  data: z.object({
    behaviorId: z.string().min(1),
    purpose: z.enum(["choose", "next_step"]),
    /** choose: the amount they told the coach, filled in for them to check. next_step: what the held step asked for. */
    currentPerDay: z.number().optional(),
    /** next_step: of the held days we have a total for, how many kept to it. */
    daysWithin: z.number().int().optional(),
    daysCounted: z.number().int().optional(),
    respondedAt: timestampSchema.optional(),
    /** "doctor": a doctor comes first. "later": put off. "held": stay on the same step. */
    outcome: z.enum(["chosen", "stepped", "held", "doctor", "later"]).optional(),
    /** What was agreed, in a line, for the answered card. */
    summary: z.string().optional(),
    /** What to watch for and what comes next, under it. */
    detail: z.string().optional(),
  }),
});

export type ModalityChoiceLog = z.infer<typeof modalityChoiceLogSchema>;
