"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isUserContext = exports.isTacticContext = exports.isBehaviorContext = exports.userContextSchema = exports.COACH_NOTES_DOC_ID = exports.coachNotesSchema = exports.userBrainMirrorSchema = exports.brainMemorySchema = exports.brainMemoryCategorySchema = exports.impulseUsageStatsSchema = exports.catchRateWindowSchema = exports.activeExperimentContextSchema = exports.tacticContextSchema = exports.behaviorContextSchema = void 0;
const zod_1 = require("zod");
const behavior_1 = require("./behavior");
const timestampSchema_1 = require("../utils/timestampSchema");
exports.behaviorContextSchema = zod_1.z.object({
    behaviorId: zod_1.z.string(),
    behaviorName: zod_1.z.string(),
    trackingType: zod_1.z.enum(["counter", "timer", "boolean", "scale", "occurrence"]),
    description: zod_1.z.string().optional(),
    // Tolerant like behaviorSchema.benefits: old denormalized copies hold bare
    // strings until afterUserBehaviorWrite re-propagates the structured shape.
    benefits: zod_1.z.array(behavior_1.behaviorBenefitElementSchema).optional(),
    drawbacks: zod_1.z.array(zod_1.z.string()).optional(),
    trackingUnit: zod_1.z.string().optional(),
    goalLabel: zod_1.z.string().optional(),
});
exports.tacticContextSchema = zod_1.z.object({
    tacticId: zod_1.z.string(),
    title: zod_1.z.string(),
    description: zod_1.z.string().optional(),
    instructions: zod_1.z.string().optional(),
});
exports.activeExperimentContextSchema = zod_1.z.object({
    behaviorIds: zod_1.z.array(zod_1.z.string()),
    behaviorNames: zod_1.z.array(zod_1.z.string()),
    experimentQuestion: zod_1.z.string(),
    observations: zod_1.z.array(zod_1.z.string()),
});
/**
 * One time-window of Impulse Mode catch-rate data. Mirrors the behavior-state
 * windowing (short/medium/long = 7/30/90 days) so the two trend systems read
 * consistently. `trend` compares this window's catch rate to its longer-window
 * baseline; `dataCompleteness` reflects how many events fell in the window
 * (impulse events are far sparser than daily behavior samples, so absolute
 * event-count thresholds are used rather than a per-day ratio).
 */
exports.catchRateWindowSchema = zod_1.z.object({
    windowSizeDays: zod_1.z.union([zod_1.z.literal(7), zod_1.z.literal(30), zod_1.z.literal(90)]),
    /** Impulse Mode sessions in the window (caught moments). */
    activations: zod_1.z.number(),
    /** Direct behavior logs in the window (missed moments). */
    misses: zod_1.z.number(),
    /** activations / (activations + misses); null when no events in the window. */
    catchRate: zod_1.z.number().min(0).max(1).nullable(),
    /** activations + misses. */
    sampleCount: zod_1.z.number(),
    trend: behavior_1.trendSchema,
    dataCompleteness: behavior_1.dataCompletenessSchema,
});
/**
 * Denormalized Impulse Mode usage stats, refreshed daily at recap-build (and by
 * the backfill script). Lets the recap AI calibrate framing to the user's real
 * engagement — critically, the catch rate: how often they reach for Impulse Mode
 * when an urge hits (activations) vs. logging the behavior directly (misses).
 */
exports.impulseUsageStatsSchema = zod_1.z.object({
    /** Lifetime count of Impulse Mode sessions (caught moments). */
    impulseActivations: zod_1.z.number(),
    /** Lifetime count of behavior occurrence logs NOT tied to an impulse session (misses). */
    directLogs: zod_1.z.number(),
    catchRateLifetime: zod_1.z.number().nullable(),
    /** Catch-rate windows mirroring behavior-state windowing (7/30/90 days). */
    windows: zod_1.z.object({
        short: exports.catchRateWindowSchema,
        medium: exports.catchRateWindowSchema,
        long: exports.catchRateWindowSchema,
    }),
    firstImpulseAt: timestampSchema_1.timestampSchema.nullable().optional(),
    lastImpulseAt: timestampSchema_1.timestampSchema.nullable().optional(),
    /** Local date the stats were last computed for; used to skip same-day recompute. */
    computedDateString: zod_1.z.string().optional(),
    computedAt: timestampSchema_1.timestampSchema.optional(),
});
/**
 * Category of a durable brain memory. The first five are what the weekly
 * insight extraction emits about behavior; `life_context` is the situation
 * the user is living through for a season (buying a house, a wedding, a new
 * job), which the same extraction records so the coach knows the backdrop
 * without being told twice; `self_report` is a captured answer to a recap
 * reflection question, in the user's own words (see
 * impulse-functions/src/brain/captureRecapAnswer.ts).
 */
exports.brainMemoryCategorySchema = zod_1.z.enum([
    "trigger",
    "what_works",
    "what_doesnt",
    "pattern",
    "context",
    "life_context",
    "self_report",
]);
/** One durable memory about the user, mirrored from the impulse-brain. */
exports.brainMemorySchema = zod_1.z.object({
    /** Thought id in the brain (for traceability / edits). */
    id: zod_1.z.string(),
    /** Second-person, standalone statement ("You tend to…"). */
    statement: zod_1.z.string(),
    category: exports.brainMemoryCategorySchema,
    /** Behavior this memory is about; absent for general memories. */
    behaviorId: zod_1.z.string().optional(),
    behaviorName: zod_1.z.string().optional(),
    /** For self_report: the recap question node this answered. */
    questionId: zod_1.z.string().optional(),
    /** For self_report: the question as it was asked. */
    question: zod_1.z.string().optional(),
    /** ISO date-time the memory was captured in the brain. */
    createdAt: zod_1.z.string(),
    /**
     * The statement as one short line for a list ("Waiting on a slow tool late
     * at night"). Written with the insight; older memories get one from the
     * backfill, and a memory without one is shown by its statement.
     */
    headline: zod_1.z.string().optional(),
    /** The dated observations the memory rests on, second person. */
    evidence: zod_1.z.array(zod_1.z.string()).optional(),
    /** ISO date-time the user said this one is right, on the Me tab. */
    confirmedAt: zod_1.z.string().optional(),
});
/**
 * Firestore mirror of what the impulse-brain holds about this user — the
 * living profile summary plus the active insights — so every prompt can inject
 * durable memory without a network hop to the brain at prompt-build time.
 * The brain (Supabase) remains the store of record; this is rewritten whole
 * by syncBrainToUserContext after every derivation / capture.
 */
exports.userBrainMirrorSchema = zod_1.z.object({
    /** The living "what we know about this user" profile, second person. */
    summary: zod_1.z.string(),
    /** Active (non-superseded) memories, newest first, capped. */
    memories: zod_1.z.array(exports.brainMemorySchema),
    /**
     * The same profile, written about one behavior at a time, keyed by behavior
     * id. Only behaviors with enough memories to say something get one.
     */
    behaviorSummaries: zod_1.z.record(zod_1.z.string()).optional(),
    /** When the mirror was last rewritten from the brain. */
    syncedAt: timestampSchema_1.timestampSchema,
    /** ISO date-time of the last completed insight derivation, if known. */
    derivedAt: zod_1.z.string().optional(),
});
/**
 * `users/{uid}/coachNotes/current`: the copy of the brain mirror the user
 * reads on the Me tab. Same shape as `userContexts/{uid}.brain` and written
 * with it by syncBrainToUserContext; it exists because `userContexts` holds
 * prompt material the app has no business reading.
 */
exports.coachNotesSchema = exports.userBrainMirrorSchema;
exports.COACH_NOTES_DOC_ID = "current";
exports.userContextSchema = zod_1.z.object({
    behaviors: zod_1.z.record(exports.behaviorContextSchema),
    tactics: zod_1.z.record(exports.tacticContextSchema),
    activeExperiment: exports.activeExperimentContextSchema.nullable().optional(),
    communicationProfile: zod_1.z.string().optional(),
    communicationProfileVersion: zod_1.z.number().optional(),
    usage: exports.impulseUsageStatsSchema.optional(),
    brain: exports.userBrainMirrorSchema.optional(),
    createdAt: timestampSchema_1.timestampSchema.optional(),
    updatedAt: timestampSchema_1.timestampSchema.optional(),
});
// Type guard functions
const isBehaviorContext = (value) => {
    return exports.behaviorContextSchema.safeParse(value).success;
};
exports.isBehaviorContext = isBehaviorContext;
const isTacticContext = (value) => {
    return exports.tacticContextSchema.safeParse(value).success;
};
exports.isTacticContext = isTacticContext;
const isUserContext = (value) => {
    return exports.userContextSchema.safeParse(value).success;
};
exports.isUserContext = isUserContext;
