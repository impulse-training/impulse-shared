"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.daySummarySchema = exports.recapResponseValueSchema = exports.behaviorDayBoundsSchema = exports.goalComparisonEntrySchema = void 0;
exports.isValidDaySummary = isValidDaySummary;
const zod_1 = require("zod");
const objectOf_1 = require("../utils/objectOf");
const outcomes_1 = require("../utils/outcomes");
const timestampSchema_1 = require("../utils/timestampSchema");
const behavior_1 = require("./behavior");
const log_1 = require("./log");
const supportGroupPermissions_1 = require("./supportGroupPermissions");
const supportGroupSummary_1 = require("./utils/supportGroupSummary");
const outcomeEnum = outcomes_1.outcomeSchema;
/** Schema for a single goal comparison entry */
exports.goalComparisonEntrySchema = zod_1.z.object({
    goalLabel: zod_1.z.string(),
    unit: zod_1.z.string(),
    measured: zod_1.z.number(),
    targetValue: zod_1.z.number().optional(),
    status: zod_1.z.enum(["MET", "NOT_MET_FAIL", "UNSPECIFIED_FOR_DAY", "NO_GOAL"]),
});
/**
 * Per-behavior first/last occurrence times for the day (eliminate-goal stretch
 * metric). An absent or null field means "unknown" — the stretch engine applies
 * conservative start-of-day / end-of-day defaults AT COMPUTE TIME; defaults are
 * never stored here.
 */
exports.behaviorDayBoundsSchema = zod_1.z.object({
    firstAt: timestampSchema_1.timestampSchema.nullable().optional(),
    lastAt: timestampSchema_1.timestampSchema.nullable().optional(),
    // true = the user attested this field at recap; server-side derivation from
    // timed logs must not overwrite a confirmed field.
    firstAtConfirmed: zod_1.z.boolean().optional(),
    lastAtConfirmed: zod_1.z.boolean().optional(),
});
/** Structured value emitted by the RecapResponseControl when the user confirms totals */
exports.recapResponseValueSchema = zod_1.z.object({
    behaviorTotals: zod_1.z.record(zod_1.z.string(), zod_1.z.object({
        value: zod_1.z.number(),
        formattedValue: zod_1.z.string(),
        behaviorName: zod_1.z.string(),
    })),
    summaryText: zod_1.z.string(),
    goalComparisonByBehaviorId: zod_1.z
        .record(zod_1.z.string(), exports.goalComparisonEntrySchema)
        .optional(),
    behaviorsById: zod_1.z.record(zod_1.z.string(), behavior_1.behaviorSchema).optional(),
});
exports.daySummarySchema = zod_1.z.object({
    id: zod_1.z.string().optional(),
    // dateString: z.string(),
    userId: zod_1.z.string(),
    impulseSessionOutcomesById: (0, objectOf_1.objectOf)(outcomeEnum),
    // value units: minutes for timer, raw count for counter, scale level (1-3) for scale
    behaviorDataTotalByBehaviorId: (0, objectOf_1.objectOf)(log_1.behaviorTrackingDataSchema),
    behaviorsById: (0, objectOf_1.objectOf)(behavior_1.behaviorSchema).optional(),
    tacticsUsed: zod_1.z.array(zod_1.z.any()).default([]),
    summaryText: zod_1.z.string().nullable(),
    supportGroupSummariesById: (0, objectOf_1.objectOf)(supportGroupSummary_1.supportGroupSummarySchema),
    supportGroupPermissionsById: (0, objectOf_1.optionalObjectOf)(supportGroupPermissions_1.supportGroupPermissionsSchema),
    sharedWithUserIds: zod_1.z.array(zod_1.z.string()),
    // Per-behavior goal comparison for the day
    goalComparisonByBehaviorId: zod_1.z
        .record(zod_1.z.string(), exports.goalComparisonEntrySchema)
        .optional(),
    // Per-session impulse data, keyed by sessionId for clean deletion tracking
    impulsesBySessionId: zod_1.z
        .record(zod_1.z.string(), zod_1.z.object({
        behaviorIds: zod_1.z.array(zod_1.z.string()),
        actedOnUrge: zod_1.z.boolean(),
    }))
        .optional(),
    // Per-behavior first/last occurrence times (eliminate-goal stretch metric)
    behaviorDayBoundsByBehaviorId: (0, objectOf_1.optionalObjectOf)(exports.behaviorDayBoundsSchema),
    // When the user confirms their day totals
    dayTotalsConfirmedAt: timestampSchema_1.timestampSchema.nullable(),
    /** The conversation the day was confirmed in: what the journal opens for it. */
    recapSessionId: zod_1.z.string().optional(),
    // When the user confirms totals and starts the recap flow
    recapStartedAt: timestampSchema_1.timestampSchema.optional(),
    recapCutoffTime: timestampSchema_1.timestampSchema.optional(),
    // Tracks which support groups have been notified about this day's recap
    supportGroupNotificationSentAtById: zod_1.z
        .record(zod_1.z.string(), timestampSchema_1.timestampSchema)
        .optional(),
    createdAt: timestampSchema_1.timestampSchema.optional(),
    updatedAt: timestampSchema_1.timestampSchema.optional(),
});
function isValidDaySummary(value) {
    return exports.daySummarySchema.safeParse(value).success;
}
