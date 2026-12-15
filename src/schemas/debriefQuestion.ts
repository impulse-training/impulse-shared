import { z } from "zod";
import { timestampSchema } from "../utils/timestampSchema";
import { answerSpecSchema } from "./question/answerSpec";

/**
 * Which debrief outcome(s) a question should be asked after:
 *  - "acted"    — a setback: the user acted on the urge.
 *  - "resisted" — a success: the user resisted the urge.
 */
export const debriefOutcomeSchema = z.enum(["acted", "resisted"]);

export type DebriefOutcome = z.infer<typeof debriefOutcomeSchema>;

const debriefQuestionObjectSchema = z.object({
  id: z.string().optional(),
  question: z.string().min(1),
  behaviorIds: z.array(z.string().min(1)).min(1),
  // Which debrief outcome(s) trigger this question. Defaults to both so a
  // question with no explicit setting (incl. legacy docs) fires on either.
  askOn: z.array(debriefOutcomeSchema).min(1).default(["acted", "resisted"]),
  // How the user answers — shared with tactic question steps.
  answerSpec: answerSpecSchema,
  enabled: z.boolean().default(true),
  /**
   * When to ask, beyond the outcome. "aboveUsual": only in the recap of a day
   * the behavior was clearly worse than usual (overGoalWorseThanUsual), and
   * never after a log in the moment. "What led to it?" is worth asking about
   * a day that stood out, not about every log (2026-11-10). A field, not an
   * askOn value: installed apps parse askOn strictly, and an unknown enum
   * value would break their Questions screen; an unknown field is dropped.
   */
  askWhen: z.enum(["aboveUsual"]).optional(),
  /**
   * Also ask it in the daily recap, near the end of the check-in, on a day no
   * debrief already asked it (owner's decision, 2026-12-10). A field, not an
   * askOn value, for the same reason as askWhen. Absent counts as true (see
   * debriefQuestionAsksInRecap); only false leaves the recap out.
   */
  askInRecap: z.boolean().optional(),
  /**
   * false: never asked at a debrief, only in the recap ("In the daily recap"
   * alone). Absent means asked at the debrief per askOn. askOn keeps at least
   * one outcome even then, because installed apps require one.
   */
  askAtDebrief: z.boolean().optional(),
  createdAt: timestampSchema.optional(),
  updatedAt: timestampSchema.optional(),
});

/**
 * Lift legacy/flat debrief-question shapes into the unified `answerSpec` model:
 *  - older docs carried a top-level `options` array (choice-only),
 *  - a brief intermediate shape carried a flat `answerType: "choice" | "text"`.
 * Both predate `answerSpec`; map them on read so no data migration is needed.
 */
function liftLegacyDebriefQuestion(val: unknown): unknown {
  if (!val || typeof val !== "object" || Array.isArray(val)) return val;
  const v = val as Record<string, unknown>;
  if (v.answerSpec !== undefined) return v;

  if (v.answerType === "text") {
    return { ...v, answerSpec: { type: "text" } };
  }
  if (Array.isArray(v.options) && v.options.length > 0) {
    return { ...v, answerSpec: { type: "choice", options: v.options } };
  }
  return v;
}

/**
 * A configurable, per-behavior question, asked during the debrief — after the
 * user resolves the urge as either "I acted on it" or "I resisted". The answer
 * is described by the shared `answerSpec` (text / choice / slider).
 *
 * Stored at `users/{userId}/debriefQuestions/{id}`. When the debrief resolves
 * for one of the associated behaviors, a deterministic `debrief_question`
 * session task is queued to ask it — but only when the resolved outcome is in
 * the question's `askOn` set (and `askAtDebrief` is not false). With
 * `askInRecap` it is also asked in the daily recap. (In-the-moment questions are authored as
 * question tactics in the plan, not here.)
 */
export const debriefQuestionSchema = z.preprocess(
  liftLegacyDebriefQuestion,
  debriefQuestionObjectSchema,
);

export type DebriefQuestion = z.infer<typeof debriefQuestionSchema>;

/**
 * Whether a question is asked after a log in the moment: not one pinned to a
 * day worse than usual, and not one asked only in the daily recap.
 */
export function debriefQuestionAsksInTheMoment(
  q: Pick<DebriefQuestion, "askWhen"> & { askAtDebrief?: boolean },
): boolean {
  return q.askWhen !== "aboveUsual" && q.askAtDebrief !== false;
}

/**
 * Whether a question is asked in the daily recap (on a day no debrief asked it).
 *
 * Absent `askInRecap` means yes: a question saved before the recap choice
 * existed was otherwise never asked to a member who logs without an urge
 * debrief ("A custom check-in question is never asked", 2026-12-10). Only an
 * explicit `false` (the member switched the recap off) leaves it out, and a
 * worse-than-usual question keeps to its own pin on such days.
 */
export function debriefQuestionAsksInRecap(q: {
  askInRecap?: boolean;
  askWhen?: "aboveUsual";
}): boolean {
  return q.askInRecap !== false && q.askWhen !== "aboveUsual";
}
