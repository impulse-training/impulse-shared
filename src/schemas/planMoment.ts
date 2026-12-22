import { z } from "zod";
import { timestampSchema } from "../utils/timestampSchema";

/**
 * One time a plan's WHEN came up: users/{uid}/planMoments/{id}. Read from a
 * finished conversation, so it holds only what they said; anything they did
 * not say is "unknown", never a guess. A strategy's `days` record whether a
 * move held over a day; this records the moments inside it.
 */
export const planMomentSchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  strategyId: z.string().min(1),
  itemId: z.string().min(1),
  /** The plan as it read then: plans are reworded, and the record is of this one. */
  when: z.string(),
  what: z.string(),
  /** Their local day the moment happened on. */
  dateString: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  /** Whether they did the WHAT. */
  did: z.enum(["yes", "partly", "no", "unknown"]),
  /** What came after: held off what the plan is about, or went ahead with it. */
  after: z.enum(["held", "acted", "unknown"]),
  /** What they said about it, close to their words. */
  said: z.string().optional(),
  /** The conversations it was read from, first one first. */
  sessionIds: z.array(z.string()).min(1),
  /**
   * When they answered the follow-up card about it. `did` holds the answer;
   * still "unknown" here means they let it go. It is not asked about again.
   */
  answeredAt: timestampSchema.optional(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
});
export type PlanMoment = z.infer<typeof planMomentSchema>;
