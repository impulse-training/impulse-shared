import { z } from "zod";
export declare const behaviorContextSchema: z.ZodObject<{
    behaviorId: z.ZodString;
    behaviorName: z.ZodString;
    trackingType: z.ZodEnum<["counter", "timer", "boolean", "scale", "occurrence"]>;
    description: z.ZodOptional<z.ZodString>;
    benefits: z.ZodOptional<z.ZodArray<z.ZodUnion<[z.ZodObject<{
        text: z.ZodString;
        need: z.ZodOptional<z.ZodEnum<["relaxation", "stimulation", "escape", "connection", "control", "pleasure", "achievement", "boredom_relief", "comfort", "focus"]>>;
    }, "strip", z.ZodTypeAny, {
        text: string;
        need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
    }, {
        text: string;
        need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
    }>, z.ZodPipeline<z.ZodEffects<z.ZodString, {
        text: string;
    }, string>, z.ZodObject<{
        text: z.ZodString;
        need: z.ZodOptional<z.ZodEnum<["relaxation", "stimulation", "escape", "connection", "control", "pleasure", "achievement", "boredom_relief", "comfort", "focus"]>>;
    }, "strip", z.ZodTypeAny, {
        text: string;
        need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
    }, {
        text: string;
        need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
    }>>]>, "many">>;
    drawbacks: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    trackingUnit: z.ZodOptional<z.ZodString>;
    goalLabel: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    behaviorId: string;
    behaviorName: string;
    trackingType: "boolean" | "counter" | "timer" | "scale" | "occurrence";
    trackingUnit?: string | undefined;
    goalLabel?: string | undefined;
    description?: string | undefined;
    benefits?: {
        text: string;
        need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
    }[] | undefined;
    drawbacks?: string[] | undefined;
}, {
    behaviorId: string;
    behaviorName: string;
    trackingType: "boolean" | "counter" | "timer" | "scale" | "occurrence";
    trackingUnit?: string | undefined;
    goalLabel?: string | undefined;
    description?: string | undefined;
    benefits?: (string | {
        text: string;
        need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
    })[] | undefined;
    drawbacks?: string[] | undefined;
}>;
export declare const tacticContextSchema: z.ZodObject<{
    tacticId: z.ZodString;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    instructions: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    title: string;
    tacticId: string;
    description?: string | undefined;
    instructions?: string | undefined;
}, {
    title: string;
    tacticId: string;
    description?: string | undefined;
    instructions?: string | undefined;
}>;
export declare const activeExperimentContextSchema: z.ZodObject<{
    behaviorIds: z.ZodArray<z.ZodString, "many">;
    behaviorNames: z.ZodArray<z.ZodString, "many">;
    experimentQuestion: z.ZodString;
    observations: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    behaviorIds: string[];
    behaviorNames: string[];
    experimentQuestion: string;
    observations: string[];
}, {
    behaviorIds: string[];
    behaviorNames: string[];
    experimentQuestion: string;
    observations: string[];
}>;
/**
 * One time-window of Impulse Mode catch-rate data. Mirrors the behavior-state
 * windowing (short/medium/long = 7/30/90 days) so the two trend systems read
 * consistently. `trend` compares this window's catch rate to its longer-window
 * baseline; `dataCompleteness` reflects how many events fell in the window
 * (impulse events are far sparser than daily behavior samples, so absolute
 * event-count thresholds are used rather than a per-day ratio).
 */
export declare const catchRateWindowSchema: z.ZodObject<{
    windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
    /** Impulse Mode sessions in the window (caught moments). */
    activations: z.ZodNumber;
    /** Direct behavior logs in the window (missed moments). */
    misses: z.ZodNumber;
    /** activations / (activations + misses); null when no events in the window. */
    catchRate: z.ZodNullable<z.ZodNumber>;
    /** activations + misses. */
    sampleCount: z.ZodNumber;
    trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
    dataCompleteness: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
}, "strip", z.ZodTypeAny, {
    windowSizeDays: 7 | 30 | 90;
    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
    sampleCount: number;
    dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
    activations: number;
    misses: number;
    catchRate: number | null;
}, {
    windowSizeDays: 7 | 30 | 90;
    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
    sampleCount: number;
    dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
    activations: number;
    misses: number;
    catchRate: number | null;
}>;
export type CatchRateWindow = z.infer<typeof catchRateWindowSchema>;
/**
 * Denormalized Impulse Mode usage stats, refreshed daily at recap-build (and by
 * the backfill script). Lets the recap AI calibrate framing to the user's real
 * engagement — critically, the catch rate: how often they reach for Impulse Mode
 * when an urge hits (activations) vs. logging the behavior directly (misses).
 */
export declare const impulseUsageStatsSchema: z.ZodObject<{
    /** Lifetime count of Impulse Mode sessions (caught moments). */
    impulseActivations: z.ZodNumber;
    /** Lifetime count of behavior occurrence logs NOT tied to an impulse session (misses). */
    directLogs: z.ZodNumber;
    catchRateLifetime: z.ZodNullable<z.ZodNumber>;
    /** Catch-rate windows mirroring behavior-state windowing (7/30/90 days). */
    windows: z.ZodObject<{
        short: z.ZodObject<{
            windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
            /** Impulse Mode sessions in the window (caught moments). */
            activations: z.ZodNumber;
            /** Direct behavior logs in the window (missed moments). */
            misses: z.ZodNumber;
            /** activations / (activations + misses); null when no events in the window. */
            catchRate: z.ZodNullable<z.ZodNumber>;
            /** activations + misses. */
            sampleCount: z.ZodNumber;
            trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
            dataCompleteness: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
        }, "strip", z.ZodTypeAny, {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        }, {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        }>;
        medium: z.ZodObject<{
            windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
            /** Impulse Mode sessions in the window (caught moments). */
            activations: z.ZodNumber;
            /** Direct behavior logs in the window (missed moments). */
            misses: z.ZodNumber;
            /** activations / (activations + misses); null when no events in the window. */
            catchRate: z.ZodNullable<z.ZodNumber>;
            /** activations + misses. */
            sampleCount: z.ZodNumber;
            trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
            dataCompleteness: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
        }, "strip", z.ZodTypeAny, {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        }, {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        }>;
        long: z.ZodObject<{
            windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
            /** Impulse Mode sessions in the window (caught moments). */
            activations: z.ZodNumber;
            /** Direct behavior logs in the window (missed moments). */
            misses: z.ZodNumber;
            /** activations / (activations + misses); null when no events in the window. */
            catchRate: z.ZodNullable<z.ZodNumber>;
            /** activations + misses. */
            sampleCount: z.ZodNumber;
            trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
            dataCompleteness: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
        }, "strip", z.ZodTypeAny, {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        }, {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        }>;
    }, "strip", z.ZodTypeAny, {
        short: {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        };
        medium: {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        };
        long: {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        };
    }, {
        short: {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        };
        medium: {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        };
        long: {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        };
    }>;
    firstImpulseAt: z.ZodOptional<z.ZodNullable<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>>;
    lastImpulseAt: z.ZodOptional<z.ZodNullable<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>>;
    /** Local date the stats were last computed for; used to skip same-day recompute. */
    computedDateString: z.ZodOptional<z.ZodString>;
    computedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
}, "strip", z.ZodTypeAny, {
    windows: {
        short: {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        };
        medium: {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        };
        long: {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        };
    };
    impulseActivations: number;
    directLogs: number;
    catchRateLifetime: number | null;
    lastImpulseAt?: import("../types").Timestamp | null | undefined;
    computedAt?: import("../types").Timestamp | undefined;
    firstImpulseAt?: import("../types").Timestamp | null | undefined;
    computedDateString?: string | undefined;
}, {
    windows: {
        short: {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        };
        medium: {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        };
        long: {
            windowSizeDays: 7 | 30 | 90;
            trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
            sampleCount: number;
            dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            activations: number;
            misses: number;
            catchRate: number | null;
        };
    };
    impulseActivations: number;
    directLogs: number;
    catchRateLifetime: number | null;
    lastImpulseAt?: import("../types").Timestamp | null | undefined;
    computedAt?: import("../types").Timestamp | undefined;
    firstImpulseAt?: import("../types").Timestamp | null | undefined;
    computedDateString?: string | undefined;
}>;
export type ImpulseUsageStats = z.infer<typeof impulseUsageStatsSchema>;
/**
 * Category of a durable brain memory. The first five are what the weekly
 * insight extraction emits about behavior; `life_context` is the situation
 * the user is living through for a season (buying a house, a wedding, a new
 * job), which the same extraction records so the coach knows the backdrop
 * without being told twice; `self_report` is a captured answer to a recap
 * reflection question, in the user's own words (see
 * impulse-functions/src/brain/captureRecapAnswer.ts).
 */
export declare const brainMemoryCategorySchema: z.ZodEnum<["trigger", "what_works", "what_doesnt", "pattern", "context", "life_context", "self_report"]>;
export type BrainMemoryCategory = z.infer<typeof brainMemoryCategorySchema>;
/** One durable memory about the user, mirrored from the impulse-brain. */
export declare const brainMemorySchema: z.ZodObject<{
    /** Thought id in the brain (for traceability / edits). */
    id: z.ZodString;
    /** Second-person, standalone statement ("You tend to…"). */
    statement: z.ZodString;
    category: z.ZodEnum<["trigger", "what_works", "what_doesnt", "pattern", "context", "life_context", "self_report"]>;
    /** Behavior this memory is about; absent for general memories. */
    behaviorId: z.ZodOptional<z.ZodString>;
    behaviorName: z.ZodOptional<z.ZodString>;
    /** For self_report: the recap question node this answered. */
    questionId: z.ZodOptional<z.ZodString>;
    /** For self_report: the question as it was asked. */
    question: z.ZodOptional<z.ZodString>;
    /** ISO date-time the memory was captured in the brain. */
    createdAt: z.ZodString;
    /**
     * The statement as one short line for a list ("Waiting on a slow tool late
     * at night"). Written with the insight; older memories get one from the
     * backfill, and a memory without one is shown by its statement.
     */
    headline: z.ZodOptional<z.ZodString>;
    /** The dated observations the memory rests on, second person. */
    evidence: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    /** ISO date-time the user said this one is right, on the Me tab. */
    confirmedAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    id: string;
    createdAt: string;
    category: "trigger" | "context" | "pattern" | "what_works" | "what_doesnt" | "life_context" | "self_report";
    statement: string;
    behaviorId?: string | undefined;
    behaviorName?: string | undefined;
    question?: string | undefined;
    confirmedAt?: string | undefined;
    evidence?: string[] | undefined;
    questionId?: string | undefined;
    headline?: string | undefined;
}, {
    id: string;
    createdAt: string;
    category: "trigger" | "context" | "pattern" | "what_works" | "what_doesnt" | "life_context" | "self_report";
    statement: string;
    behaviorId?: string | undefined;
    behaviorName?: string | undefined;
    question?: string | undefined;
    confirmedAt?: string | undefined;
    evidence?: string[] | undefined;
    questionId?: string | undefined;
    headline?: string | undefined;
}>;
export type BrainMemory = z.infer<typeof brainMemorySchema>;
/**
 * Firestore mirror of what the impulse-brain holds about this user — the
 * living profile summary plus the active insights — so every prompt can inject
 * durable memory without a network hop to the brain at prompt-build time.
 * The brain (Supabase) remains the store of record; this is rewritten whole
 * by syncBrainToUserContext after every derivation / capture.
 */
export declare const userBrainMirrorSchema: z.ZodObject<{
    /** The living "what we know about this user" profile, second person. */
    summary: z.ZodString;
    /** Active (non-superseded) memories, newest first, capped. */
    memories: z.ZodArray<z.ZodObject<{
        /** Thought id in the brain (for traceability / edits). */
        id: z.ZodString;
        /** Second-person, standalone statement ("You tend to…"). */
        statement: z.ZodString;
        category: z.ZodEnum<["trigger", "what_works", "what_doesnt", "pattern", "context", "life_context", "self_report"]>;
        /** Behavior this memory is about; absent for general memories. */
        behaviorId: z.ZodOptional<z.ZodString>;
        behaviorName: z.ZodOptional<z.ZodString>;
        /** For self_report: the recap question node this answered. */
        questionId: z.ZodOptional<z.ZodString>;
        /** For self_report: the question as it was asked. */
        question: z.ZodOptional<z.ZodString>;
        /** ISO date-time the memory was captured in the brain. */
        createdAt: z.ZodString;
        /**
         * The statement as one short line for a list ("Waiting on a slow tool late
         * at night"). Written with the insight; older memories get one from the
         * backfill, and a memory without one is shown by its statement.
         */
        headline: z.ZodOptional<z.ZodString>;
        /** The dated observations the memory rests on, second person. */
        evidence: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        /** ISO date-time the user said this one is right, on the Me tab. */
        confirmedAt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        createdAt: string;
        category: "trigger" | "context" | "pattern" | "what_works" | "what_doesnt" | "life_context" | "self_report";
        statement: string;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        question?: string | undefined;
        confirmedAt?: string | undefined;
        evidence?: string[] | undefined;
        questionId?: string | undefined;
        headline?: string | undefined;
    }, {
        id: string;
        createdAt: string;
        category: "trigger" | "context" | "pattern" | "what_works" | "what_doesnt" | "life_context" | "self_report";
        statement: string;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        question?: string | undefined;
        confirmedAt?: string | undefined;
        evidence?: string[] | undefined;
        questionId?: string | undefined;
        headline?: string | undefined;
    }>, "many">;
    /**
     * The same profile, written about one behavior at a time, keyed by behavior
     * id. Only behaviors with enough memories to say something get one.
     */
    behaviorSummaries: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    /** When the mirror was last rewritten from the brain. */
    syncedAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
    /** ISO date-time of the last completed insight derivation, if known. */
    derivedAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    summary: string;
    memories: {
        id: string;
        createdAt: string;
        category: "trigger" | "context" | "pattern" | "what_works" | "what_doesnt" | "life_context" | "self_report";
        statement: string;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        question?: string | undefined;
        confirmedAt?: string | undefined;
        evidence?: string[] | undefined;
        questionId?: string | undefined;
        headline?: string | undefined;
    }[];
    syncedAt: import("../types").Timestamp;
    behaviorSummaries?: Record<string, string> | undefined;
    derivedAt?: string | undefined;
}, {
    summary: string;
    memories: {
        id: string;
        createdAt: string;
        category: "trigger" | "context" | "pattern" | "what_works" | "what_doesnt" | "life_context" | "self_report";
        statement: string;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        question?: string | undefined;
        confirmedAt?: string | undefined;
        evidence?: string[] | undefined;
        questionId?: string | undefined;
        headline?: string | undefined;
    }[];
    syncedAt: import("../types").Timestamp;
    behaviorSummaries?: Record<string, string> | undefined;
    derivedAt?: string | undefined;
}>;
export type UserBrainMirror = z.infer<typeof userBrainMirrorSchema>;
/**
 * `users/{uid}/coachNotes/current`: the copy of the brain mirror the user
 * reads on the Me tab. Same shape as `userContexts/{uid}.brain` and written
 * with it by syncBrainToUserContext; it exists because `userContexts` holds
 * prompt material the app has no business reading.
 */
export declare const coachNotesSchema: z.ZodObject<{
    /** The living "what we know about this user" profile, second person. */
    summary: z.ZodString;
    /** Active (non-superseded) memories, newest first, capped. */
    memories: z.ZodArray<z.ZodObject<{
        /** Thought id in the brain (for traceability / edits). */
        id: z.ZodString;
        /** Second-person, standalone statement ("You tend to…"). */
        statement: z.ZodString;
        category: z.ZodEnum<["trigger", "what_works", "what_doesnt", "pattern", "context", "life_context", "self_report"]>;
        /** Behavior this memory is about; absent for general memories. */
        behaviorId: z.ZodOptional<z.ZodString>;
        behaviorName: z.ZodOptional<z.ZodString>;
        /** For self_report: the recap question node this answered. */
        questionId: z.ZodOptional<z.ZodString>;
        /** For self_report: the question as it was asked. */
        question: z.ZodOptional<z.ZodString>;
        /** ISO date-time the memory was captured in the brain. */
        createdAt: z.ZodString;
        /**
         * The statement as one short line for a list ("Waiting on a slow tool late
         * at night"). Written with the insight; older memories get one from the
         * backfill, and a memory without one is shown by its statement.
         */
        headline: z.ZodOptional<z.ZodString>;
        /** The dated observations the memory rests on, second person. */
        evidence: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        /** ISO date-time the user said this one is right, on the Me tab. */
        confirmedAt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        createdAt: string;
        category: "trigger" | "context" | "pattern" | "what_works" | "what_doesnt" | "life_context" | "self_report";
        statement: string;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        question?: string | undefined;
        confirmedAt?: string | undefined;
        evidence?: string[] | undefined;
        questionId?: string | undefined;
        headline?: string | undefined;
    }, {
        id: string;
        createdAt: string;
        category: "trigger" | "context" | "pattern" | "what_works" | "what_doesnt" | "life_context" | "self_report";
        statement: string;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        question?: string | undefined;
        confirmedAt?: string | undefined;
        evidence?: string[] | undefined;
        questionId?: string | undefined;
        headline?: string | undefined;
    }>, "many">;
    /**
     * The same profile, written about one behavior at a time, keyed by behavior
     * id. Only behaviors with enough memories to say something get one.
     */
    behaviorSummaries: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    /** When the mirror was last rewritten from the brain. */
    syncedAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
    /** ISO date-time of the last completed insight derivation, if known. */
    derivedAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    summary: string;
    memories: {
        id: string;
        createdAt: string;
        category: "trigger" | "context" | "pattern" | "what_works" | "what_doesnt" | "life_context" | "self_report";
        statement: string;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        question?: string | undefined;
        confirmedAt?: string | undefined;
        evidence?: string[] | undefined;
        questionId?: string | undefined;
        headline?: string | undefined;
    }[];
    syncedAt: import("../types").Timestamp;
    behaviorSummaries?: Record<string, string> | undefined;
    derivedAt?: string | undefined;
}, {
    summary: string;
    memories: {
        id: string;
        createdAt: string;
        category: "trigger" | "context" | "pattern" | "what_works" | "what_doesnt" | "life_context" | "self_report";
        statement: string;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        question?: string | undefined;
        confirmedAt?: string | undefined;
        evidence?: string[] | undefined;
        questionId?: string | undefined;
        headline?: string | undefined;
    }[];
    syncedAt: import("../types").Timestamp;
    behaviorSummaries?: Record<string, string> | undefined;
    derivedAt?: string | undefined;
}>;
export type CoachNotes = UserBrainMirror;
export declare const COACH_NOTES_DOC_ID = "current";
export declare const userContextSchema: z.ZodObject<{
    behaviors: z.ZodRecord<z.ZodString, z.ZodObject<{
        behaviorId: z.ZodString;
        behaviorName: z.ZodString;
        trackingType: z.ZodEnum<["counter", "timer", "boolean", "scale", "occurrence"]>;
        description: z.ZodOptional<z.ZodString>;
        benefits: z.ZodOptional<z.ZodArray<z.ZodUnion<[z.ZodObject<{
            text: z.ZodString;
            need: z.ZodOptional<z.ZodEnum<["relaxation", "stimulation", "escape", "connection", "control", "pleasure", "achievement", "boredom_relief", "comfort", "focus"]>>;
        }, "strip", z.ZodTypeAny, {
            text: string;
            need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
        }, {
            text: string;
            need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
        }>, z.ZodPipeline<z.ZodEffects<z.ZodString, {
            text: string;
        }, string>, z.ZodObject<{
            text: z.ZodString;
            need: z.ZodOptional<z.ZodEnum<["relaxation", "stimulation", "escape", "connection", "control", "pleasure", "achievement", "boredom_relief", "comfort", "focus"]>>;
        }, "strip", z.ZodTypeAny, {
            text: string;
            need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
        }, {
            text: string;
            need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
        }>>]>, "many">>;
        drawbacks: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        trackingUnit: z.ZodOptional<z.ZodString>;
        goalLabel: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        behaviorId: string;
        behaviorName: string;
        trackingType: "boolean" | "counter" | "timer" | "scale" | "occurrence";
        trackingUnit?: string | undefined;
        goalLabel?: string | undefined;
        description?: string | undefined;
        benefits?: {
            text: string;
            need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
        }[] | undefined;
        drawbacks?: string[] | undefined;
    }, {
        behaviorId: string;
        behaviorName: string;
        trackingType: "boolean" | "counter" | "timer" | "scale" | "occurrence";
        trackingUnit?: string | undefined;
        goalLabel?: string | undefined;
        description?: string | undefined;
        benefits?: (string | {
            text: string;
            need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
        })[] | undefined;
        drawbacks?: string[] | undefined;
    }>>;
    tactics: z.ZodRecord<z.ZodString, z.ZodObject<{
        tacticId: z.ZodString;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        instructions: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        title: string;
        tacticId: string;
        description?: string | undefined;
        instructions?: string | undefined;
    }, {
        title: string;
        tacticId: string;
        description?: string | undefined;
        instructions?: string | undefined;
    }>>;
    activeExperiment: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        behaviorIds: z.ZodArray<z.ZodString, "many">;
        behaviorNames: z.ZodArray<z.ZodString, "many">;
        experimentQuestion: z.ZodString;
        observations: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        behaviorIds: string[];
        behaviorNames: string[];
        experimentQuestion: string;
        observations: string[];
    }, {
        behaviorIds: string[];
        behaviorNames: string[];
        experimentQuestion: string;
        observations: string[];
    }>>>;
    communicationProfile: z.ZodOptional<z.ZodString>;
    communicationProfileVersion: z.ZodOptional<z.ZodNumber>;
    usage: z.ZodOptional<z.ZodObject<{
        /** Lifetime count of Impulse Mode sessions (caught moments). */
        impulseActivations: z.ZodNumber;
        /** Lifetime count of behavior occurrence logs NOT tied to an impulse session (misses). */
        directLogs: z.ZodNumber;
        catchRateLifetime: z.ZodNullable<z.ZodNumber>;
        /** Catch-rate windows mirroring behavior-state windowing (7/30/90 days). */
        windows: z.ZodObject<{
            short: z.ZodObject<{
                windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
                /** Impulse Mode sessions in the window (caught moments). */
                activations: z.ZodNumber;
                /** Direct behavior logs in the window (missed moments). */
                misses: z.ZodNumber;
                /** activations / (activations + misses); null when no events in the window. */
                catchRate: z.ZodNullable<z.ZodNumber>;
                /** activations + misses. */
                sampleCount: z.ZodNumber;
                trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
                dataCompleteness: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
            }, "strip", z.ZodTypeAny, {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            }, {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            }>;
            medium: z.ZodObject<{
                windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
                /** Impulse Mode sessions in the window (caught moments). */
                activations: z.ZodNumber;
                /** Direct behavior logs in the window (missed moments). */
                misses: z.ZodNumber;
                /** activations / (activations + misses); null when no events in the window. */
                catchRate: z.ZodNullable<z.ZodNumber>;
                /** activations + misses. */
                sampleCount: z.ZodNumber;
                trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
                dataCompleteness: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
            }, "strip", z.ZodTypeAny, {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            }, {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            }>;
            long: z.ZodObject<{
                windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
                /** Impulse Mode sessions in the window (caught moments). */
                activations: z.ZodNumber;
                /** Direct behavior logs in the window (missed moments). */
                misses: z.ZodNumber;
                /** activations / (activations + misses); null when no events in the window. */
                catchRate: z.ZodNullable<z.ZodNumber>;
                /** activations + misses. */
                sampleCount: z.ZodNumber;
                trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
                dataCompleteness: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
            }, "strip", z.ZodTypeAny, {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            }, {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            }>;
        }, "strip", z.ZodTypeAny, {
            short: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
            medium: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
            long: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
        }, {
            short: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
            medium: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
            long: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
        }>;
        firstImpulseAt: z.ZodOptional<z.ZodNullable<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>>;
        lastImpulseAt: z.ZodOptional<z.ZodNullable<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>>;
        /** Local date the stats were last computed for; used to skip same-day recompute. */
        computedDateString: z.ZodOptional<z.ZodString>;
        computedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
    }, "strip", z.ZodTypeAny, {
        windows: {
            short: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
            medium: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
            long: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
        };
        impulseActivations: number;
        directLogs: number;
        catchRateLifetime: number | null;
        lastImpulseAt?: import("../types").Timestamp | null | undefined;
        computedAt?: import("../types").Timestamp | undefined;
        firstImpulseAt?: import("../types").Timestamp | null | undefined;
        computedDateString?: string | undefined;
    }, {
        windows: {
            short: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
            medium: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
            long: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
        };
        impulseActivations: number;
        directLogs: number;
        catchRateLifetime: number | null;
        lastImpulseAt?: import("../types").Timestamp | null | undefined;
        computedAt?: import("../types").Timestamp | undefined;
        firstImpulseAt?: import("../types").Timestamp | null | undefined;
        computedDateString?: string | undefined;
    }>>;
    brain: z.ZodOptional<z.ZodObject<{
        /** The living "what we know about this user" profile, second person. */
        summary: z.ZodString;
        /** Active (non-superseded) memories, newest first, capped. */
        memories: z.ZodArray<z.ZodObject<{
            /** Thought id in the brain (for traceability / edits). */
            id: z.ZodString;
            /** Second-person, standalone statement ("You tend to…"). */
            statement: z.ZodString;
            category: z.ZodEnum<["trigger", "what_works", "what_doesnt", "pattern", "context", "life_context", "self_report"]>;
            /** Behavior this memory is about; absent for general memories. */
            behaviorId: z.ZodOptional<z.ZodString>;
            behaviorName: z.ZodOptional<z.ZodString>;
            /** For self_report: the recap question node this answered. */
            questionId: z.ZodOptional<z.ZodString>;
            /** For self_report: the question as it was asked. */
            question: z.ZodOptional<z.ZodString>;
            /** ISO date-time the memory was captured in the brain. */
            createdAt: z.ZodString;
            /**
             * The statement as one short line for a list ("Waiting on a slow tool late
             * at night"). Written with the insight; older memories get one from the
             * backfill, and a memory without one is shown by its statement.
             */
            headline: z.ZodOptional<z.ZodString>;
            /** The dated observations the memory rests on, second person. */
            evidence: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            /** ISO date-time the user said this one is right, on the Me tab. */
            confirmedAt: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            id: string;
            createdAt: string;
            category: "trigger" | "context" | "pattern" | "what_works" | "what_doesnt" | "life_context" | "self_report";
            statement: string;
            behaviorId?: string | undefined;
            behaviorName?: string | undefined;
            question?: string | undefined;
            confirmedAt?: string | undefined;
            evidence?: string[] | undefined;
            questionId?: string | undefined;
            headline?: string | undefined;
        }, {
            id: string;
            createdAt: string;
            category: "trigger" | "context" | "pattern" | "what_works" | "what_doesnt" | "life_context" | "self_report";
            statement: string;
            behaviorId?: string | undefined;
            behaviorName?: string | undefined;
            question?: string | undefined;
            confirmedAt?: string | undefined;
            evidence?: string[] | undefined;
            questionId?: string | undefined;
            headline?: string | undefined;
        }>, "many">;
        /**
         * The same profile, written about one behavior at a time, keyed by behavior
         * id. Only behaviors with enough memories to say something get one.
         */
        behaviorSummaries: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        /** When the mirror was last rewritten from the brain. */
        syncedAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
        /** ISO date-time of the last completed insight derivation, if known. */
        derivedAt: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        summary: string;
        memories: {
            id: string;
            createdAt: string;
            category: "trigger" | "context" | "pattern" | "what_works" | "what_doesnt" | "life_context" | "self_report";
            statement: string;
            behaviorId?: string | undefined;
            behaviorName?: string | undefined;
            question?: string | undefined;
            confirmedAt?: string | undefined;
            evidence?: string[] | undefined;
            questionId?: string | undefined;
            headline?: string | undefined;
        }[];
        syncedAt: import("../types").Timestamp;
        behaviorSummaries?: Record<string, string> | undefined;
        derivedAt?: string | undefined;
    }, {
        summary: string;
        memories: {
            id: string;
            createdAt: string;
            category: "trigger" | "context" | "pattern" | "what_works" | "what_doesnt" | "life_context" | "self_report";
            statement: string;
            behaviorId?: string | undefined;
            behaviorName?: string | undefined;
            question?: string | undefined;
            confirmedAt?: string | undefined;
            evidence?: string[] | undefined;
            questionId?: string | undefined;
            headline?: string | undefined;
        }[];
        syncedAt: import("../types").Timestamp;
        behaviorSummaries?: Record<string, string> | undefined;
        derivedAt?: string | undefined;
    }>>;
    createdAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
    updatedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
}, "strip", z.ZodTypeAny, {
    behaviors: Record<string, {
        behaviorId: string;
        behaviorName: string;
        trackingType: "boolean" | "counter" | "timer" | "scale" | "occurrence";
        trackingUnit?: string | undefined;
        goalLabel?: string | undefined;
        description?: string | undefined;
        benefits?: {
            text: string;
            need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
        }[] | undefined;
        drawbacks?: string[] | undefined;
    }>;
    tactics: Record<string, {
        title: string;
        tacticId: string;
        description?: string | undefined;
        instructions?: string | undefined;
    }>;
    createdAt?: import("../types").Timestamp | undefined;
    updatedAt?: import("../types").Timestamp | undefined;
    usage?: {
        windows: {
            short: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
            medium: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
            long: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
        };
        impulseActivations: number;
        directLogs: number;
        catchRateLifetime: number | null;
        lastImpulseAt?: import("../types").Timestamp | null | undefined;
        computedAt?: import("../types").Timestamp | undefined;
        firstImpulseAt?: import("../types").Timestamp | null | undefined;
        computedDateString?: string | undefined;
    } | undefined;
    brain?: {
        summary: string;
        memories: {
            id: string;
            createdAt: string;
            category: "trigger" | "context" | "pattern" | "what_works" | "what_doesnt" | "life_context" | "self_report";
            statement: string;
            behaviorId?: string | undefined;
            behaviorName?: string | undefined;
            question?: string | undefined;
            confirmedAt?: string | undefined;
            evidence?: string[] | undefined;
            questionId?: string | undefined;
            headline?: string | undefined;
        }[];
        syncedAt: import("../types").Timestamp;
        behaviorSummaries?: Record<string, string> | undefined;
        derivedAt?: string | undefined;
    } | undefined;
    activeExperiment?: {
        behaviorIds: string[];
        behaviorNames: string[];
        experimentQuestion: string;
        observations: string[];
    } | null | undefined;
    communicationProfile?: string | undefined;
    communicationProfileVersion?: number | undefined;
}, {
    behaviors: Record<string, {
        behaviorId: string;
        behaviorName: string;
        trackingType: "boolean" | "counter" | "timer" | "scale" | "occurrence";
        trackingUnit?: string | undefined;
        goalLabel?: string | undefined;
        description?: string | undefined;
        benefits?: (string | {
            text: string;
            need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
        })[] | undefined;
        drawbacks?: string[] | undefined;
    }>;
    tactics: Record<string, {
        title: string;
        tacticId: string;
        description?: string | undefined;
        instructions?: string | undefined;
    }>;
    createdAt?: import("../types").Timestamp | undefined;
    updatedAt?: import("../types").Timestamp | undefined;
    usage?: {
        windows: {
            short: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
            medium: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
            long: {
                windowSizeDays: 7 | 30 | 90;
                trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                sampleCount: number;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
                activations: number;
                misses: number;
                catchRate: number | null;
            };
        };
        impulseActivations: number;
        directLogs: number;
        catchRateLifetime: number | null;
        lastImpulseAt?: import("../types").Timestamp | null | undefined;
        computedAt?: import("../types").Timestamp | undefined;
        firstImpulseAt?: import("../types").Timestamp | null | undefined;
        computedDateString?: string | undefined;
    } | undefined;
    brain?: {
        summary: string;
        memories: {
            id: string;
            createdAt: string;
            category: "trigger" | "context" | "pattern" | "what_works" | "what_doesnt" | "life_context" | "self_report";
            statement: string;
            behaviorId?: string | undefined;
            behaviorName?: string | undefined;
            question?: string | undefined;
            confirmedAt?: string | undefined;
            evidence?: string[] | undefined;
            questionId?: string | undefined;
            headline?: string | undefined;
        }[];
        syncedAt: import("../types").Timestamp;
        behaviorSummaries?: Record<string, string> | undefined;
        derivedAt?: string | undefined;
    } | undefined;
    activeExperiment?: {
        behaviorIds: string[];
        behaviorNames: string[];
        experimentQuestion: string;
        observations: string[];
    } | null | undefined;
    communicationProfile?: string | undefined;
    communicationProfileVersion?: number | undefined;
}>;
export type BehaviorContext = z.infer<typeof behaviorContextSchema>;
export type TacticContext = z.infer<typeof tacticContextSchema>;
export type ActiveExperimentContext = z.infer<typeof activeExperimentContextSchema>;
export type UserContext = z.infer<typeof userContextSchema>;
export declare const isBehaviorContext: (value: unknown) => value is BehaviorContext;
export declare const isTacticContext: (value: unknown) => value is TacticContext;
export declare const isUserContext: (value: unknown) => value is UserContext;
