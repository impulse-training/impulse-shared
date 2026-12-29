"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generalSessionSchema = void 0;
const zod_1 = require("zod");
const base_1 = require("./base");
const recap_1 = require("./recap");
const timestampSchema_1 = require("../../utils/timestampSchema");
exports.generalSessionSchema = base_1.sessionBaseSchema.extend({
    type: zod_1.z.literal("general"),
    intensity: zod_1.z.number().optional(),
    /**
     * The day still waiting to be recapped that this conversation may pick up
     * (YYYY-MM-DD), kept current by the server before each reply. Absent when
     * nothing is open. The prompt and showDayTotals both read it.
     */
    openRecapDateString: zod_1.z.string().optional(),
    /**
     * The day this conversation was opened to recap (the Recap button, a recap
     * reminder), YYYY-MM-DD. It stays the open day until it is confirmed,
     * whatever day it is by then.
     */
    recapRequestedDateString: zod_1.z.string().optional(),
    /** When the reminder that opens this conversation was pushed. */
    recapPromptNotifiedAt: timestampSchema_1.timestampSchema.nullable().optional(),
    /**
     * The day this conversation recapped, or is recapping: set when the coach
     * puts its totals card up (showDayTotals). Unlike `dateString`, which is the
     * day the conversation happened.
     */
    recapDateString: zod_1.z.string().optional(),
    /** What happened that day, pinned when its totals are confirmed here. */
    recapDayFacts: zod_1.z.array(recap_1.recapDayFactSchema).optional(),
    /**
     * Days before that one that were never recapped, to ask about once. Pinned
     * when the day is confirmed here, or when the conversation opens if it has
     * been a while (recapGap.ts in impulse-functions).
     */
    recapGap: recap_1.recapGapSchema.optional(),
    /**
     * Before the ring is paired, a day's recap also explores one prepared
     * question from their queue. Read afterwards: answered here, or back in the
     * queue (exploreQuestion sweep in impulse-functions).
     */
    exploreQuestion: zod_1.z
        .object({
        taskId: zod_1.z.string(),
        questionId: zod_1.z.string(),
        question: zod_1.z.string(),
        metaInstructions: zod_1.z.string(),
        behaviorId: zod_1.z.string(),
        behaviorName: zod_1.z.string(),
        answeredAt: timestampSchema_1.timestampSchema.optional(),
    })
        .optional(),
});
