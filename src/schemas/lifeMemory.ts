import { z } from "zod";
import { timestampSchema } from "../utils/timestampSchema";

const dateString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

/**
 * Someone in the user's life, as they named them: "Fernanda", their wife.
 *
 * Lives at users/{uid}/people/{id}. Extracted after a session from the user's
 * own turns (impulse-functions sessionSweeps/lifeMemory), never from the
 * coach's. Every prompt carries the list, so the coach knows who "she" is,
 * and every call gives the names to speech recognition, so "Fernanda" is not
 * heard as "Fernando" (2026-12-13).
 */
export const personSchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  /** The name as the user uses it. */
  name: z.string().min(1),
  /** Who they are to the user, in the user's terms ("wife", "my boss"), when said. */
  relation: z.string().optional(),
  /** The user's words that named them, quoted. */
  said: z.string(),
  saidOn: dateString,
  lastMentionedOn: dateString,
  sourceSessionId: z.string(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
});
export type Person = z.infer<typeof personSchema>;

/**
 * A consequence of a behavior the user told Impulse about, dated, in their
 * words: "nicked my finger trimming a nail, dropped a spoon: uncoordinated",
 * after two mezcals.
 *
 * Lives at users/{uid}/consequences/{id}. Extracted after a session from the
 * user's own turns. The general `drawbacks` on a behavior are labels; these
 * are the specific, recent costs the user lived, which is what helps in an
 * impulse moment: their own evidence, not the coach's argument.
 */
export const behaviorConsequenceSchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  behaviorId: z.string(),
  /** The consequence, short, the way the coach would refer back to it, in their terms. */
  what: z.string().min(1),
  /** The user's words that told it, quoted. */
  said: z.string(),
  /** The local date it happened (the occurrence), when they said; else the day they said it. */
  occurredOn: dateString,
  saidOn: dateString,
  sourceSessionId: z.string(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
});
export type BehaviorConsequence = z.infer<typeof behaviorConsequenceSchema>;
