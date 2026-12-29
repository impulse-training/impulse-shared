import { z } from "zod";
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
export declare const ownWarningSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    userId: z.ZodString;
    /** Their words, quoted from the transcript. */
    said: z.ZodString;
    /** The behavior it is about, when they said which. */
    behaviorId: z.ZodOptional<z.ZodString>;
    /** The user's local date they said it (YYYY-MM-DD). */
    saidOn: z.ZodString;
    /** Re-reading this session replaces what it produced. */
    sourceSessionId: z.ZodString;
    createdAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
    updatedAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
}, "strip", z.ZodTypeAny, {
    createdAt: import("../types").Timestamp;
    updatedAt: import("../types").Timestamp;
    userId: string;
    sourceSessionId: string;
    saidOn: string;
    said: string;
    id?: string | undefined;
    behaviorId?: string | undefined;
}, {
    createdAt: import("../types").Timestamp;
    updatedAt: import("../types").Timestamp;
    userId: string;
    sourceSessionId: string;
    saidOn: string;
    said: string;
    id?: string | undefined;
    behaviorId?: string | undefined;
}>;
export type OwnWarning = z.infer<typeof ownWarningSchema>;
/** How many days after it was said a warning is still in play. */
export declare const OWN_WARNING_LIVE_DAYS = 7;
