"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tacticLogSchema = exports.tacticResponseSchema = void 0;
const zod_1 = require("zod");
const tactic_1 = require("../tactic");
const attachment_1 = require("../attachment");
const timestampSchema_1 = require("../../utils/timestampSchema");
const answerSpec_1 = require("../question/answerSpec");
const base_1 = require("./base");
/** Response to a tactic question step, typed off the shared answer-type enum. */
exports.tacticResponseSchema = zod_1.z.object({
    responseType: answerSpec_1.answerTypeSchema,
    value: zod_1.z.union([zod_1.z.string(), zod_1.z.number()]),
    formattedValue: zod_1.z.string(),
});
// Tactic Activity Log Schema
exports.tacticLogSchema = base_1.logBaseSchema.extend({
    type: zod_1.z.literal("tactic"),
    isDisplayable: zod_1.z.boolean(),
    data: zod_1.z.object({
        tactic: tactic_1.tacticSchema,
        // Firestore document path of the tactic (e.g. "users/{uid}/tactics/{id}" or "tactics/{id}")
        tacticRefPath: zod_1.z.string(),
        // If this tactic activity originated from displaying a plan, include the planId
        planId: zod_1.z.string().optional(),
        // If this tactic activity originated from the session's PlansLogView, include the log id
        planLogId: zod_1.z.string().optional(),
        // total number of steps in the tactic at the time of logging
        stepCount: zod_1.z.number().int().nonnegative().optional(),
        // 0-based indexes of completed steps (progressive)
        completedStepIndexes: zod_1.z.array(zod_1.z.number().int().nonnegative()).optional(),
        // whether the tactic is fully completed (all steps done)
        completed: zod_1.z.boolean().optional(),
        // True when the app presented this card deterministically as the next
        // tactic in the session's plan (not via an AI suggestTactic call)
        autoAdvanced: zod_1.z.boolean().optional(),
        // Optional response for question-type tactic steps
        response: exports.tacticResponseSchema.optional(),
        // Summary of the tactic chat conversation
        conversationSummary: zod_1.z.string().optional(),
        // Summarization lifecycle tracking
        startedSummarizingConversationAt: timestampSchema_1.timestampSchema.optional(),
        finishedSummarizingConversationAt: timestampSchema_1.timestampSchema.optional(),
        // Photos uploaded to verify step completion, keyed by step index
        verificationPhotos: zod_1.z.record(zod_1.z.coerce.number(), attachment_1.attachmentSchema).optional(),
        // User rating of how helpful the tactic was
        rating: zod_1.z.enum(["helpful", "not_helpful"]).optional(),
        ratedAt: timestampSchema_1.timestampSchema.optional(),
        // Where the rating came from: the user rating it in the app, or what they
        // said about it in the conversation, read after the session
        // (impulse-functions sessionSweeps/tacticOutcomes). Unset on older ratings,
        // which were all the user's own.
        ratingSource: zod_1.z.enum(["user", "transcript"]).optional(),
        // For a transcript rating: the user's words it was read from, quoted.
        ratingSaid: zod_1.z.string().optional(),
        // Read after the session from the conversation rather than tapped: the
        // coach named this tactic and the user took it up in words ("phone off at
        // the entrance" / "yeah, I can do that"), or said they did a tactic whose
        // card they never ticked. A log created this way is hidden from the
        // transcript (isDisplayable false); it exists so the use counts.
        recordedFrom: zod_1.z.literal("transcript").optional(),
        // The user's words taking it up, quoted.
        recordedSaid: zod_1.z.string().optional(),
    }),
});
