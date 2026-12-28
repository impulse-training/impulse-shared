"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OWN_WARNING_LIVE_DAYS = exports.ownWarningSchema = void 0;
const zod_1 = require("zod");
const timestampSchema_1 = require("../utils/timestampSchema");
/**
 * The user's own warning: they told the coach they are worried about slipping
 * back, or need to be careful.
 *
 * 2026-11-26: "I do need to be very careful, though. It's been in situations
 * like this that I've let my guard down and slipped again." A run of 30-odd
 * days ended three days later, and nothing had held on to the sentence.
 *
 * Lives at users/{uid}/ownWarnings/{id}. Read from the finished transcript
 * (impulse-functions sessionSweeps/ownWarnings), from the user's turns only.
 */
exports.ownWarningSchema = zod_1.z.object({
    id: zod_1.z.string().optional(),
    userId: zod_1.z.string(),
    /** Their words, quoted from the transcript. */
    said: zod_1.z.string().min(1),
    /** The behavior it is about, when they said which. */
    behaviorId: zod_1.z.string().optional(),
    /** The user's local date they said it (YYYY-MM-DD). */
    saidOn: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    /** Re-reading this session replaces what it produced. */
    sourceSessionId: zod_1.z.string(),
    createdAt: timestampSchema_1.timestampSchema,
    updatedAt: timestampSchema_1.timestampSchema,
});
/** How many days after it was said a warning is still in play. */
exports.OWN_WARNING_LIVE_DAYS = 7;
