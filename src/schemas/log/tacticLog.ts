import { z } from "zod";
import { tacticSchema } from "../tactic";
import { attachmentSchema } from "../attachment";
import { timestampSchema } from "../../utils/timestampSchema";
import { answerTypeSchema } from "../question/answerSpec";
import { logBaseSchema } from "./base";

/** Response to a tactic question step, typed off the shared answer-type enum. */
export const tacticResponseSchema = z.object({
  responseType: answerTypeSchema,
  value: z.union([z.string(), z.number()]),
  formattedValue: z.string(),
});
export type TacticResponse = z.infer<typeof tacticResponseSchema>;

// Tactic Activity Log Schema
export const tacticLogSchema = logBaseSchema.extend({
  type: z.literal("tactic"),
  isDisplayable: z.boolean(),
  data: z.object({
    tactic: tacticSchema,
    // Firestore document path of the tactic (e.g. "users/{uid}/tactics/{id}" or "tactics/{id}")
    tacticRefPath: z.string(),
    // If this tactic activity originated from displaying a plan, include the planId
    planId: z.string().optional(),
    // If this tactic activity originated from the session's PlansLogView, include the log id
    planLogId: z.string().optional(),
    // total number of steps in the tactic at the time of logging
    stepCount: z.number().int().nonnegative().optional(),
    // 0-based indexes of completed steps (progressive)
    completedStepIndexes: z.array(z.number().int().nonnegative()).optional(),
    // whether the tactic is fully completed (all steps done)
    completed: z.boolean().optional(),
    // True when the app presented this card deterministically as the next
    // tactic in the session's plan (not via an AI suggestTactic call)
    autoAdvanced: z.boolean().optional(),
    // Optional response for question-type tactic steps
    response: tacticResponseSchema.optional(),
    // Summary of the tactic chat conversation
    conversationSummary: z.string().optional(),
    // Summarization lifecycle tracking
    startedSummarizingConversationAt: timestampSchema.optional(),
    finishedSummarizingConversationAt: timestampSchema.optional(),
    // Photos uploaded to verify step completion, keyed by step index
    verificationPhotos: z.record(z.coerce.number(), attachmentSchema).optional(),
    // User rating of how helpful the tactic was
    rating: z.enum(["helpful", "not_helpful"]).optional(),
    ratedAt: timestampSchema.optional(),
    // Where the rating came from: the user rating it in the app, or what they
    // said about it in the conversation, read after the session
    // (impulse-functions sessionSweeps/tacticOutcomes). Unset on older ratings,
    // which were all the user's own.
    ratingSource: z.enum(["user", "transcript"]).optional(),
    // For a transcript rating: the user's words it was read from, quoted.
    ratingSaid: z.string().optional(),
    // Read after the session from the conversation rather than tapped: the
    // coach named this tactic and the user took it up in words ("phone off at
    // the entrance" / "yeah, I can do that"), or said they did a tactic whose
    // card they never ticked. A log created this way is hidden from the
    // transcript (isDisplayable false); it exists so the use counts.
    recordedFrom: z.literal("transcript").optional(),
    // The user's words taking it up, quoted.
    recordedSaid: z.string().optional(),
  }),
});

export type TacticLog = z.infer<typeof tacticLogSchema>;
