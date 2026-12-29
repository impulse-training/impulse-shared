import { z } from "zod";
import { sessionBaseSchema } from "./base";
import { recapDayFactSchema, recapGapSchema } from "./recap";
import { timestampSchema } from "../../utils/timestampSchema";

export const generalSessionSchema = sessionBaseSchema.extend({
  type: z.literal("general"),
  intensity: z.number().optional(),
  /**
   * The day still waiting to be recapped that this conversation may pick up
   * (YYYY-MM-DD), kept current by the server before each reply. Absent when
   * nothing is open. The prompt and showDayTotals both read it.
   */
  openRecapDateString: z.string().optional(),
  /**
   * The day this conversation was opened to recap (the Recap button, a recap
   * reminder), YYYY-MM-DD. It stays the open day until it is confirmed,
   * whatever day it is by then.
   */
  recapRequestedDateString: z.string().optional(),
  /** When the reminder that opens this conversation was pushed. */
  recapPromptNotifiedAt: timestampSchema.nullable().optional(),
  /**
   * The day this conversation recapped, or is recapping: set when the coach
   * puts its totals card up (showDayTotals). Unlike `dateString`, which is the
   * day the conversation happened.
   */
  recapDateString: z.string().optional(),
  /** What happened that day, pinned when its totals are confirmed here. */
  recapDayFacts: z.array(recapDayFactSchema).optional(),
  /**
   * Days before that one that were never recapped, to ask about once. Pinned
   * when the day is confirmed here, or when the conversation opens if it has
   * been a while (recapGap.ts in impulse-functions).
   */
  recapGap: recapGapSchema.optional(),
  /**
   * Before the ring is paired, a day's recap also explores one prepared
   * question from their queue. Read afterwards: answered here, or back in the
   * queue (exploreQuestion sweep in impulse-functions).
   */
  exploreQuestion: z
    .object({
      taskId: z.string(),
      questionId: z.string(),
      question: z.string(),
      metaInstructions: z.string(),
      behaviorId: z.string(),
      behaviorName: z.string(),
      answeredAt: timestampSchema.optional(),
    })
    .optional(),
});
export type GeneralSession = z.infer<typeof generalSessionSchema>;
