import { z } from "zod";
import { timestampSchema } from "../utils/timestampSchema";

const dateString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

/**
 * Something the user said helps them that is not in their toolkit yet:
 * "I did my Duolingo and the pull went", "lying down and doing nothing
 * untangles me".
 *
 * Lives at users/{uid}/tacticCandidates/{id}. Spotted after a session from the
 * user's own turns (impulse-functions sessionSweeps/tacticOutcomes), quoted,
 * never from the coach's. Every prompt carries the open ones, so the coach can
 * name the thing back to them when it fits, and in a calm moment offer once to
 * keep it. It becomes a tactic only on their yes, in their words
 * (addTacticToLibrary); the coach never writes it into the library itself.
 *
 * "unhelpful" ones are what they said does not help: title is the kind of move,
 * said is their words, and the coach is told to leave that kind of move out.
 */
export const tacticCandidateStatusSchema = z.enum([
  /** Spotted, not yet offered back. */
  "spotted",
  /** Offered and the user said yes; it is in their library now. */
  "kept",
  /** Offered and the user said no, or not now. Not offered again. */
  "declined",
  /**
   * The other way round: they tried it, or it was suggested, and they said it
   * does not help them or does not suit them. Nobody suggests it again.
   */
  "unhelpful",
]);
export type TacticCandidateStatus = z.infer<typeof tacticCandidateStatusSchema>;

export const tacticCandidateSchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  /** Short name for the thing, in the user's terms ("Duolingo lesson"). */
  title: z.string().min(1),
  /** The user's words that told it helps, quoted. */
  said: z.string(),
  /** When or where it helps, in their terms, when they said ("when I'm overwhelmed"). */
  when: z.string().optional(),
  saidOn: dateString,
  /** Set when they said it again in a later conversation. */
  lastSaidOn: dateString.optional(),
  sourceSessionId: z.string(),
  status: tacticCandidateStatusSchema,
  /** The library tactic it became, once kept. */
  keptTacticId: z.string().optional(),
  resolvedSessionId: z.string().optional(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
});
export type TacticCandidate = z.infer<typeof tacticCandidateSchema>;
