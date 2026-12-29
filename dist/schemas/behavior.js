"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.behaviorIsActive = exports.isBehavior = exports.behaviorSchema = exports.streakAttestationEntrySchema = exports.streakAttestationStatusSchema = exports.streakForgivenessEntrySchema = exports.formatBenefitsForPrompt = exports.normalizeBehaviorBenefits = exports.behaviorBenefitElementSchema = exports.behaviorBenefitSchema = exports.benefitNeedSchema = exports.behaviorStateSchema = exports.behaviorStruggleSchema = exports.WINDOW_SIZES = exports.recentSliceSchema = exports.behaviorStateMetaSchema = exports.behaviorStateGoalSchema = exports.trackingWindowSchema = exports.behaviorWindowSchema = exports.behaviorMeaningSchema = exports.behaviorStretchesSchema = exports.globalStreaksSchema = exports.changeStageSourceSchema = exports.changeStageSchema = exports.streaksSchema = exports.behaviorStateGoalTypeSchema = exports.dataCompletenessSchema = exports.stabilitySchema = exports.trendSchema = exports.behaviorTemplateSchema = exports.streakLabels = exports.baselinePeriods = exports.trackingTypes = void 0;
exports.isBehaviorState = isBehaviorState;
const zod_1 = require("zod");
const documentReferenceSchema_1 = require("../utils/documentReferenceSchema");
const timestampSchema_1 = require("../utils/timestampSchema");
const agreement_1 = require("./agreement");
const goal_1 = require("./goal");
const behaviorTrackingData_1 = require("./behaviorTrackingData");
const behaviorTemplate_1 = require("./behaviorTemplate");
const behaviorTopic_1 = require("./behaviorTopic");
const behaviorModality_1 = require("./behaviorModality");
const milestoneAchievement_1 = require("./milestoneAchievement");
// Re-export for backward compatibility
var behaviorTemplate_2 = require("./behaviorTemplate");
Object.defineProperty(exports, "trackingTypes", { enumerable: true, get: function () { return behaviorTemplate_2.trackingTypes; } });
Object.defineProperty(exports, "baselinePeriods", { enumerable: true, get: function () { return behaviorTemplate_2.baselinePeriods; } });
Object.defineProperty(exports, "streakLabels", { enumerable: true, get: function () { return behaviorTemplate_2.streakLabels; } });
var behaviorTemplate_3 = require("./behaviorTemplate");
Object.defineProperty(exports, "behaviorTemplateSchema", { enumerable: true, get: function () { return behaviorTemplate_3.behaviorTemplateSchema; } });
// Trend indicates the direction of behavior adherence over time
exports.trendSchema = zod_1.z.enum([
    "IMPROVING",
    "DECLINING",
    "STABLE",
    "VOLATILE",
    "INSUFFICIENT_DATA",
]);
// Stability indicates how consistent the behavior pattern is
exports.stabilitySchema = zod_1.z.enum(["HIGH", "MEDIUM", "LOW"]);
// Data completeness indicates how much data is available for the window
exports.dataCompletenessSchema = zod_1.z.enum(["HIGH", "MEDIUM", "LOW"]);
// Goal type for behavior state (simplified from the behavior goal schema)
exports.behaviorStateGoalTypeSchema = zod_1.z.enum([
    "MAX_PER_DAY",
    "MIN_PER_DAY",
    "ELIMINATE",
    "CUSTOM",
]);
// Streaks tracking for a behavior window (window-scoped)
exports.streaksSchema = zod_1.z.object({
    longestMet: zod_1.z.number(),
    currentMet: zod_1.z.number(),
    currentFail: zod_1.z.number(),
});
// Stage of Change (Prochaska & DiClemente's Transtheoretical Model). A
// first-class, user-declared primitive per behavior — NOT inferred from data.
// Drives which reflective recap questions are surfaced: e.g. once a user is in
// "action", questions designed to move them *toward* acting (readiness checks,
// "when did you realize you wanted to change") are no longer served.
exports.changeStageSchema = zod_1.z.enum([
    "precontemplation",
    "contemplation",
    "preparation",
    "action",
    "maintenance",
    "relapse",
]);
/**
 * Who set a behavior's changeStage:
 * - `onboarding` — the AI's light first read when the behavior was created.
 * - `user`       — picked on the behavior screen.
 * - `proposal`   — the user accepted a proposed_change_stage card.
 * - `auto`       — the reconciliation moved it without asking (a setback
 *                  moves an active behavior to "relapse").
 */
exports.changeStageSourceSchema = zod_1.z.enum([
    "onboarding",
    "user",
    "proposal",
    "auto",
]);
// Global streaks tracking (not limited to any window)
exports.globalStreaksSchema = zod_1.z.object({
    currentStreak: zod_1.z.number(),
    longestStreak: zod_1.z.number(),
    // Date when the current streak started (ISO date string)
    currentStreakStartDate: zod_1.z.string().optional(),
    // Date when the longest streak started (ISO date string)
    longestStreakStartDate: zod_1.z.string().optional(),
});
// Sub-day "time without the behavior" stats for eliminate goals. Wall-clock
// anchored: clients render the live figure as now − currentStartAt.
exports.behaviorStretchesSchema = zod_1.z.object({
    longestMs: zod_1.z.number(),
    longestStartAt: timestampSchema_1.timestampSchema.optional(),
    // Null/absent while the longest stretch is the ongoing one. Written as an
    // explicit null (not omitted) because behavior state is persisted with a
    // deep merge — omission would leave a stale end time behind.
    longestEndAt: timestampSchema_1.timestampSchema.nullable().optional(),
    // When the current stretch began (last occurrence, or a conservative day
    // boundary when times are unknown). MAY BE IN THE FUTURE (acted today with
    // unknown last time → end of today) — consumers must clamp elapsed to 0.
    currentStartAt: timestampSchema_1.timestampSchema.optional(),
});
// Rich, reflective meaning associated with a behavior
exports.behaviorMeaningSchema = zod_1.z.object({
    importance: zod_1.z.enum(["LOW", "MEDIUM", "HIGH", "CORE"]),
    emotionalTone: zod_1.z.object({
        primary: zod_1.z.enum([
            "NEUTRAL",
            "FRUSTRATED",
            "ASHAMED",
            "CONFLICTED",
            "MOTIVATED",
            "RESIGNED",
        ]),
        confidence: zod_1.z.enum(["LOW", "MEDIUM", "HIGH"]),
    }),
    motivation: zod_1.z.object({
        reasons: zod_1.z.array(zod_1.z.string()),
        valuesLinked: zod_1.z.array(zod_1.z.string()),
        avoidanceDriven: zod_1.z.boolean(),
    }),
    selfNarrative: zod_1.z.object({
        identityStatement: zod_1.z.string().optional(),
        perceivedControl: zod_1.z.enum(["LOW", "MEDIUM", "HIGH"]),
    }),
    friction: zod_1.z
        .object({
        commonTriggers: zod_1.z.array(zod_1.z.string()).optional(),
        highRiskContexts: zod_1.z.array(zod_1.z.string()).optional(),
    })
        .optional(),
});
// BehaviorWindow represents computed metrics for a specific time window (7, 30, or 90 days)
exports.behaviorWindowSchema = zod_1.z.object({
    windowSizeDays: zod_1.z.union([zod_1.z.literal(7), zod_1.z.literal(30), zod_1.z.literal(90)]),
    adherenceRate: zod_1.z.number().min(0).max(1),
    averageMeasured: zod_1.z.number().optional(),
    trend: exports.trendSchema,
    stability: exports.stabilitySchema,
    streaks: exports.streaksSchema,
    recencyWeightedScore: zod_1.z.number().min(0).max(1),
    sampleCount: zod_1.z.number(),
});
// TrackingWindow represents computed metrics for a specific time window based on measured values
// (used for behaviors without goals).
exports.trackingWindowSchema = zod_1.z.object({
    windowSizeDays: zod_1.z.union([zod_1.z.literal(7), zod_1.z.literal(30), zod_1.z.literal(90)]),
    averageMeasured: zod_1.z.number().optional(),
    trend: exports.trendSchema,
    stability: exports.stabilitySchema,
    sampleCount: zod_1.z.number(),
});
// Goal information stored in behavior state
exports.behaviorStateGoalSchema = zod_1.z.object({
    goalLabel: zod_1.z.string(),
    unit: zod_1.z.string(),
    targetValue: zod_1.z.number().optional(),
    goalType: exports.behaviorStateGoalTypeSchema,
});
// Metadata for the behavior state
exports.behaviorStateMetaSchema = zod_1.z.object({
    lastUpdatedAt: timestampSchema_1.timestampSchema,
    dataCompleteness: exports.dataCompletenessSchema,
});
exports.recentSliceSchema = zod_1.z.object({
    days: zod_1.z
        .array(zod_1.z.object({
        offset: zod_1.z.number().int().min(0),
        measured: zod_1.z.number(),
        status: zod_1.z.enum(["MET", "NOT_MET_FAIL", "UNSPECIFIED_FOR_DAY"]),
        // Whether the user confirmed this day's totals (dayTotalsConfirmedAt on
        // the daySummary). Unconfirmed days (incl. an in-progress today) are
        // rendered as gaps in the behavior-card trendline rather than points.
        // Optional so legacy docs (written before this field) stay valid; the
        // writers always populate it, and a missing value reads as unconfirmed.
        confirmed: zod_1.z.boolean().optional(),
    }))
        .max(7),
    direction: zod_1.z.enum(["IMPROVING", "DECLINING", "FLAT", "MIXED"]),
    contrast: zod_1.z.enum(["LOW", "MODERATE", "STRONG"]),
    salience: zod_1.z.enum(["LOW", "MEDIUM", "HIGH"]),
});
// Window size constants
exports.WINDOW_SIZES = {
    short: 7,
    medium: 30,
    long: 90,
};
// BehaviorState represents the embedded state for a single behavior at
// users/{userId}/behaviors/{behaviorId}.state
// How much this behavior actually figures in the user's struggle, derived
// from what the logs prove rather than declared: impulse-session mass over the
// trailing 90 days, recency-weighted (30-day half-life, acted-on urges count
// double), normalized to 0..1 via rw/(rw+K). Computed by updateBehaviorState
// alongside the windows, from the same daySummaries. Consumers should read
// salience through `effectiveBehaviorSalience` (utils), which lets the
// behavior's explicit `importance` override this derived weight.
exports.behaviorStruggleSchema = zod_1.z.object({
    impulseCount90d: zod_1.z.number(),
    impulseCount7d: zod_1.z.number(),
    lapseCount90d: zod_1.z.number(),
    /** Recency-weighted impulse mass the weight was normalized from. */
    recencyWeighted: zod_1.z.number(),
    /** Normalized 0..1 struggle weight. */
    weight: zod_1.z.number().min(0).max(1),
    lastImpulseAt: timestampSchema_1.timestampSchema.optional(),
});
exports.behaviorStateSchema = zod_1.z.object({
    behaviorId: zod_1.z.string(),
    goal: exports.behaviorStateGoalSchema.optional(),
    meaning: exports.behaviorMeaningSchema.optional(),
    struggle: exports.behaviorStruggleSchema.optional(),
    // Global streaks (not limited to any window)
    globalStreaks: exports.globalStreaksSchema.optional(),
    // Sub-day stretch stats (eliminate goals only)
    stretches: exports.behaviorStretchesSchema.optional(),
    windows: zod_1.z.object({
        short: exports.behaviorWindowSchema,
        medium: exports.behaviorWindowSchema,
        long: exports.behaviorWindowSchema,
    }),
    trackingWindows: zod_1.z
        .object({
        short: exports.trackingWindowSchema,
        medium: exports.trackingWindowSchema,
        long: exports.trackingWindowSchema,
    })
        .optional(),
    recentSlice: exports.recentSliceSchema.optional(),
    milestoneProgress: milestoneAchievement_1.milestoneProgressSchema.optional(),
    meta: exports.behaviorStateMetaSchema,
});
function isBehaviorState(value) {
    return exports.behaviorStateSchema.safeParse(value).success;
}
// The normalized "need" a behavior serves — the underlying pull behind a
// benefit. Deliberately small and closed: it exists so benefits can be matched
// across behaviors ("things that relax me") when suggesting substitutes.
// `need` is optional on each benefit — the model tags a need only when
// confident; absence means "other/unclassified", so there is no "other" value.
exports.benefitNeedSchema = zod_1.z.enum([
    "relaxation", // winding down, calming, stress relief
    "stimulation", // excitement, novelty, the dopamine hit
    "escape", // numbing / avoiding feelings or situations
    "connection", // social belonging, intimacy, not feeling alone
    "control", // sense of agency, order, autonomy
    "pleasure", // sensory enjoyment (taste, arousal, physical feel)
    "achievement", // progress, mastery, competence
    "boredom_relief", // filling empty time
    "comfort", // self-soothing, familiarity, safety
    "focus", // concentration, alertness, mental energy
]);
// One benefit a behavior gives the user: their own words, plus (when the
// model/coach is confident) the normalized need it serves.
exports.behaviorBenefitSchema = zod_1.z.object({
    /** What the behavior gives them, in the user's own words. */
    text: zod_1.z.string().min(1),
    need: exports.benefitNeedSchema.optional(),
});
// Tolerant element schema: benefits were historically bare strings, and old
// docs (and old denormalized userContexts copies) still hold them. Strings
// parse and normalize to `{ text }`, so schema validation stays green across
// both shapes and no deploy ordering hinges on the data migration
// (migrateBehaviorBenefitsShape in impulse-functions is hygiene, not a gate).
exports.behaviorBenefitElementSchema = zod_1.z.union([
    exports.behaviorBenefitSchema,
    zod_1.z
        .string()
        .min(1)
        .transform((text) => ({ text }))
        .pipe(exports.behaviorBenefitSchema),
]);
/**
 * Normalize a raw `benefits` value (possibly legacy `string[]`, possibly mixed)
 * into structured entries. Most readers cast Firestore data without zod
 * parsing, so anything consuming benefits should go through this.
 */
const normalizeBehaviorBenefits = (raw) => {
    if (!Array.isArray(raw))
        return [];
    const entries = [];
    for (const item of raw) {
        if (typeof item === "string") {
            const text = item.trim();
            if (text)
                entries.push({ text });
        }
        else if (item &&
            typeof item === "object" &&
            typeof item.text === "string") {
            const text = item.text.trim();
            if (!text)
                continue;
            const need = item.need;
            entries.push(exports.benefitNeedSchema.safeParse(need).success
                ? { text, need: need }
                : { text });
        }
    }
    return entries;
};
exports.normalizeBehaviorBenefits = normalizeBehaviorBenefits;
/**
 * The one shared rendering of benefits/drawbacks for LLM prompts (used by
 * impulse-tools, impulse-functions and impulse-voice-agent so the framing
 * never drifts). Returns [] when there is nothing to say; callers join with
 * newlines at whatever indent suits their prompt.
 */
const formatBenefitsForPrompt = (benefits, drawbacks) => {
    const lines = [];
    const normalized = (0, exports.normalizeBehaviorBenefits)(benefits);
    if (normalized.length > 0) {
        const rendered = normalized
            .map((b) => (b.need ? `${b.need.replace("_", " ")}: "${b.text}"` : `"${b.text}"`))
            .join("; ");
        lines.push(`What it gives them: ${rendered}`);
    }
    const cleanedDrawbacks = (drawbacks !== null && drawbacks !== void 0 ? drawbacks : [])
        .map((d) => d.trim())
        .filter(Boolean);
    if (cleanedDrawbacks.length > 0) {
        lines.push(`What it costs them: ${cleanedDrawbacks.join("; ")}`);
    }
    return lines;
};
exports.formatBenefitsForPrompt = formatBenefitsForPrompt;
// These are stored at the user-level, as in, users/$userId/behaviors/$behaviorId
// A coach-granted, retroactive streak rescue: a specific NOT_MET_FAIL day that
// should NOT break the streak. The usage stays logged and honest — only the
// streak forgives the day. Set only via the coach dashboard (coach-only for now).
exports.streakForgivenessEntrySchema = zod_1.z.object({
    /** Local ISO date (YYYY-MM-DD) of the forgiven day. */
    date: zod_1.z.string(),
    reason: zod_1.z.string().optional(),
    byCoachId: zod_1.z.string().optional(),
    at: timestampSchema_1.timestampSchema,
});
// What the user said about a day that was never recapped, when the coach asked
// about the gap afterwards ("we haven't recapped since the 16th, anything on X
// since then?"). The day's daySummary stays untouched and unconfirmed: nothing
// was measured, so nothing is written where measurements live, and analytics
// that read daySummaries never see a remembered day as a recorded one. Only
// the streak math reads these, through `applyStreakAttestations` in
// impulse-functions, and only for a day with no real goal comparison: a logged
// slip or a late recap of the same day always wins.
exports.streakAttestationStatusSchema = zod_1.z.enum([
    // "Nothing on it that day": counts toward the streak like a met day.
    "clean",
    // "I slipped that day": breaks the streak like a missed day.
    "slipped",
    // Asked, and the user could not say. The day stays frozen (neither counts
    // nor breaks), and is recorded so the same day is never asked about twice.
    "unknown",
]);
exports.streakAttestationEntrySchema = zod_1.z.object({
    /** Local ISO date (YYYY-MM-DD) of the un-recapped day. */
    date: zod_1.z.string(),
    status: exports.streakAttestationStatusSchema,
    /** The session the user said it in. */
    sessionId: zod_1.z.string().optional(),
    at: timestampSchema_1.timestampSchema,
});
exports.behaviorSchema = behaviorTemplate_1.behaviorTemplateBase
    .extend({
    id: zod_1.z.string().optional(),
    description: zod_1.z.string(),
    ordinal: zod_1.z.number().default(0),
    // What the behavior gives the user. Structured (see behaviorBenefitSchema);
    // legacy string entries still parse via the tolerant element schema.
    // Captured conversationally by the understand_behavior task, extracted
    // from the transcript when it resolves (see extractBehaviorUnderstanding
    // in impulse-functions). Drawbacks stay freeform strings —
    // only benefits need the normalized `need` dimension for substitute
    // matching.
    benefits: zod_1.z.array(exports.behaviorBenefitElementSchema).default([]),
    drawbacks: zod_1.z.array(zod_1.z.string()).default([]),
    goal: goal_1.goalSchema.optional(),
    /** How they chose to manage it; `goal` is what today asks. See behaviorModality. */
    modality: behaviorModality_1.behaviorModalitySchema.optional(),
    /** Their answers before a first cut, for a withdrawal-risk behavior. */
    withdrawalCheck: behaviorModality_1.withdrawalCheckSchema.optional(),
    lastTrackedAt: timestampSchema_1.timestampSchema.optional(),
    /**
     * "Next up" for this behavior: the ONE tactic the user agreed to try the
     * next time it comes round. Delivered alone, without an alternative beside
     * it — they already chose, and the impulse moment is the worst place to
     * reopen that. See tacticAgreementSchema.
     */
    agreement: agreement_1.tacticAgreementSchema.optional(),
    /** The last agreement used up here, and when. See usedTacticAgreementSchema. */
    lastUsedAgreement: agreement_1.usedTacticAgreementSchema.optional(),
    /**
     * @deprecated The ordered go-to list. Superseded by `agreement`: a list
     * invites sequencing, and the impulse moment is no longer a playlist.
     * Read only by the migration that collapses it to its first entry.
     */
    tactics: zod_1.z.array(documentReferenceSchema_1.documentReferenceSchema).optional(),
    /** @deprecated Superseded by `agreement.agreedAt`. */
    tacticsAgreedAt: timestampSchema_1.timestampSchema.optional(),
    // Tactic IDs to never recommend in-the-moment for this behavior. Applied as
    // a hard exclude in the scoring engine. Set by the user or a coach when a
    // tactic is a poor fit for this behavior (e.g. cold-water for arousal urges).
    suppressedTacticIds: zod_1.z.array(zod_1.z.string()).optional(),
    initialUsage: behaviorTrackingData_1.behaviorTrackingDataSchema.optional(),
    // The user's (or coach's) explicit statement of how much this behavior
    // matters to their struggle, 1 (peripheral) to 5 (the core of why they're
    // here). Optional: absent means "let the data speak" — the derived
    // state.struggle.weight carries salience instead. Read through
    // `effectiveBehaviorSalience` (utils), never directly, so the override
    // and the derived weight stay interchangeable to consumers.
    importance: zod_1.z.number().int().min(1).max(5).optional(),
    masked: zod_1.z.boolean().optional().default(false),
    behaviorTemplateId: zod_1.z.string().optional(),
    // Display color for this behavior (hex string, e.g. "#C4362C")
    color: zod_1.z.string().optional(),
    // Reference to the behavior topic (e.g., "substances", "digital-screen-use")
    // Used for matching users to support groups with similar focus areas
    behaviorTopicId: behaviorTopic_1.behaviorTopicIdSchema.optional(),
    // When true, the recap session should collect baseline usage data for this behavior
    needsBaselineData: zod_1.z.boolean().optional().default(false),
    // Whether the recap asks for the day's First/Last times on a scale
    // behavior with an eliminate goal. Absent means ask; only an explicit
    // false turns it off (the server then counts the day from midnight).
    askRecapFirstLast: zod_1.z.boolean().optional(),
    // Opt-in "time each one" tracking for a counter or occurrence behavior
    // (drinks, say): Progress offers a one-tap log that records one at the
    // moment it happens, and shows the time of the day's first one. Absent
    // means off; logging is otherwise unchanged.
    timeEachLog: zod_1.z.boolean().optional(),
    // Monitor only: something they are wary of and want the coach to know
    // about, without a target. Monitor, reduce and eliminate are the three
    // stances; a behavior is never something to build. A monitored behavior
    // has no goal, so no streak and no clean-day framing ("28 days free" is
    // wrong for an occasional drink with friends). The daily recap leaves it
    // out unless it was logged; a day without a log is no data, not a clean
    // day. Read through `behaviorIsMonitorOnly`.
    monitorOnly: zod_1.z.boolean().optional(),
    // For a monitored behavior: ask about it once a week, in the weekly
    // review, instead of never. Ignored unless monitorOnly.
    weeklyCheckIn: zod_1.z.boolean().optional(),
    // Stage of Change for this behavior (Transtheoretical Model). Gates which
    // reflective recap questions are surfaced. Absent = unknown → no stage
    // gating applied. Seeded by onboarding, editable by the user, and kept
    // current by the change-stage reconciliation (see changeStageSource).
    changeStage: exports.changeStageSchema.optional(),
    // When changeStage last changed, by anyone.
    changeStageUpdatedAt: timestampSchema_1.timestampSchema.optional(),
    // Who set the current changeStage. Absent on older docs = unknown.
    changeStageSource: exports.changeStageSourceSchema.optional(),
    customMilestoneRungs: zod_1.z.array(milestoneAchievement_1.milestoneRungSchema).optional(),
    mergedIntoBehaviorId: zod_1.z.string().optional(),
    mergedFromBehaviorIds: zod_1.z.array(zod_1.z.string()).optional(),
    mergedAt: timestampSchema_1.timestampSchema.optional(),
    // Set when the user archives the behavior: it stays on record (history,
    // logs, plans) but leaves the active set the app and the assistant work
    // with. Distinct from merge (which folds it into another behavior) and
    // from delete. Read through `behaviorIsActive`.
    archivedAt: timestampSchema_1.timestampSchema.optional(),
    // User-confirmed streak start date (ISO string), set when backdating a streak after a goal change
    streakOverrideStartDate: zod_1.z.string().optional(),
    // Coach-granted retroactive streak rescues (per-day). A forgiven NOT_MET_FAIL
    // day is treated as non-breaking by computeGlobalStreaks; the underlying
    // usage/logs are untouched. Complementary to `tolerance` (prospective by
    // design and unable to rescue a past break).
    streakForgiveness: zod_1.z.array(exports.streakForgivenessEntrySchema).optional(),
    // The user's own after-the-fact account of un-recapped days (per-day),
    // gathered by the recap's gap check-in. See streakAttestationEntrySchema.
    streakAttestations: zod_1.z.array(exports.streakAttestationEntrySchema).optional(),
    // Grace band for win-day streaks, in the same unit as the day's measured
    // total (minutes for timers, raw count for counters). A day still counts
    // toward the streak when its total stays within goal target + tolerance.
    // Sourced from the behavior template's defaultTolerance at creation
    // (0 for abstinence-style behaviors), user-overridable.
    //
    // IMPORTANT: tolerance is invisible prospectively. It is NEVER surfaced as a
    // "remaining today"/spend-down budget anywhere in the UI. The displayed
    // target stays at the goal (0 for eliminate); tolerance only ever operates
    // silently as streak-survival, observed after the fact.
    // Optional (not `.default(0)`) so it stays additive — absent is treated as 0
    // by resolveEffectiveTolerance / computeGoalComparison.
    tolerance: zod_1.z.number().optional(),
    // A scheduled tolerance change that only takes effect from effectiveDate
    // (local ISO date, YYYY-MM-DD) forward. This is the edit guard: editing
    // tolerance sets effectiveDate = tomorrow so it cannot retroactively rescue
    // a break already in progress for the current day.
    pendingTolerance: zod_1.z
        .object({ value: zod_1.z.number(), effectiveDate: zod_1.z.string() })
        .optional(),
    // Computed state for this behavior (windows, trend, etc.)
    state: exports.behaviorStateSchema.optional(),
    // High-water mark: the largest single-day total ever recorded for this
    // behavior, in the SAME canonical unit as daySummary
    // behaviorDataTotalByBehaviorId.value (minutes for timer, raw count for
    // counter, level for scale). Used purely as the fixed y-axis ceiling for
    // behavior charts so bar heights stay comparable across weeks instead of
    // rescaling to each week's own max. Maintained monotonically by
    // reaggregateDaySummaryBehaviorTotals (bumped when a day's total exceeds
    // it) and populated historically by backfillMaxTrackedPerDay. Absent for
    // behaviors with no tracked data yet; consumers fall back to the visible
    // window's max.
    maxTrackedPerDay: zod_1.z.number().optional(),
});
const isBehavior = (value) => exports.behaviorSchema.safeParse(value).success;
exports.isBehavior = isBehavior;
/** Neither merged away nor archived: the set the app and assistant act on. */
const behaviorIsActive = (behavior) => !behavior.mergedIntoBehaviorId && !behavior.archivedAt;
exports.behaviorIsActive = behaviorIsActive;
