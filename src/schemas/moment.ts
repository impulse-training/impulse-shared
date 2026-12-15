import { z } from "zod";
import { timestampSchema } from "../utils/timestampSchema";

/**
 * How an urge ended. What the user told us and what was worked out afterwards
 * are kept apart: a guess must carry its confidence and evidence, and must
 * never read as something they reported.
 */
export const momentOutcomeSchema = z.discriminatedUnion("source", [
  z.object({
    source: z.literal("reported"),
    /** true = acted on it, false = got through it. */
    actedOnUrge: z.boolean(),
    at: timestampSchema,
  }),
  z.object({
    source: z.literal("inferred"),
    actedOnUrge: z.boolean(),
    confidence: z.number().min(0).max(1),
    evidence: z.array(z.string()),
    at: timestampSchema,
  }),
]);
export type MomentOutcome = z.infer<typeof momentOutcomeSchema>;

/**
 * An urge: users/{uid}/moments/{id}.
 *
 * A moment is not a conversation. It can start with a press and no words, span
 * a call and a typed chat an hour apart, or be recorded the next evening for a
 * behavior nobody talked about at the time. It keeps only what is true of the
 * urge itself; what happened around it is in the journal, on entries that
 * carry this doc's id as `momentId`.
 */
export const momentSchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  startedAt: timestampSchema,
  /** Null while it is still going. */
  endedAt: timestampSchema.nullable(),
  /** The user's local day (YYYY-MM-DD) of `startedAt`. */
  dateString: z.string(),
  /** What opened it: the app's button, the ring, a behavior log, or a recap looking back. */
  source: z.enum(["button", "ring", "log", "recap"]),
  /** The behaviors the urge was about, only as the user's own words identify them. */
  behaviorIds: z.array(z.string()),
  tags: z.record(z.string(), z.array(z.string())).optional(),
  /** The conversations had about it (users/{uid}/sessions/{id}), oldest first. */
  conversationIds: z.array(z.string()),
  /** The behavior log it was recorded for, when it was recorded after the fact. */
  sourceLogId: z.string().optional(),
  outcome: momentOutcomeSchema.optional(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
});

export type Moment = z.infer<typeof momentSchema>;
