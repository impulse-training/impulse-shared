"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.recapSessionSchema = exports.recapGapSchema = exports.recapGapBehaviorSchema = exports.recapMomentSchema = exports.recapMomentReasonSchema = exports.OVER_GOAL_WORSE_THAN_USUAL_RATIO = exports.recapDayFactSchema = exports.recapDayEventSchema = exports.recapStreakContextEntrySchema = exports.recapQuestionSourceSchema = void 0;
exports.overGoalWorseThanUsual = overGoalWorseThanUsual;
const zod_1 = require("zod");
const timestampSchema_1 = require("../../utils/timestampSchema");
const base_1 = require("./base");
exports.recapQuestionSourceSchema = zod_1.z.enum([
    "sequence",
    "baseline",
    "milestone",
    // Active clean streak continuing on an in-between (non-rung) early day — a
    // light "still going" beat, distinct from a milestone celebration.
    "streak-progress",
    "trend",
    // A question chosen from the recap question graph by (day-event, change-stage,
    // behavior similarity), pinned in `recapSelectedQuestion`. Enriches the day's
    // facts; never replaces them.
    "graph",
]);
/**
 * Authoritative streak figure for a focus behavior, computed synchronously when
 * the user confirms day totals and pinned onto the recap session. The AI reads
 * this directly so the streak it reports can't lag behind the async behavior-state
 * recompute (the `afterDaySummaryWrite` trigger races `respondWithAI` otherwise).
 */
exports.recapStreakContextEntrySchema = zod_1.z.object({
    behaviorName: zod_1.z.string(),
    /** Days the current streak spans, inclusive of the just-confirmed day. */
    streakDays: zod_1.z.number(),
    currentStreakStartDate: zod_1.z.string().optional(),
    lastAchievedRungLabel: zod_1.z.string().optional(),
});
/**
 * The salient streak event for a behavior on the recap day, derived from the
 * goal-comparison history at day-totals confirmation. This is the factual spine
 * the recap is grounded in — the question layer enriches it, never replaces it.
 */
exports.recapDayEventSchema = zod_1.z.enum([
    // A meaningful streak ended today (the user logged the behavior past goal).
    "relapse",
    // A SHORT run (1-6 clean days, below the meaningful-relapse threshold) ended
    // today. Not a "relapse" headline, but it happened on the day being recapped,
    // which makes it fresher news than any other behavior's ongoing slip. Kept
    // distinct from "none" so a fresh slip is never invisible to the recap — as
    // "none" it was filtered out of the facts block entirely, and the commentary
    // would fixate on an older, still-running slip of another behavior instead of
    // the thing that actually happened that day.
    "slip",
    // Today is another miss in the ongoing aftermath of a meaningful streak that
    // broke on an earlier day — i.e. day 2+ of a slip, still not back on track.
    // The break itself was flagged "relapse" on its day; this keeps the recap
    // grounded in the human-terms arc (long streak, recent break, N days into the
    // slip) so the opener doesn't drift into "nice work / standard day." Awareness,
    // not a fresh event to lead with.
    "relapse_aftermath",
    // Over goal again on a behavior with no run to break: the day before was a
    // miss too, and no meaningful streak sits behind the stretch (that would be
    // "relapse_aftermath"). Before this existed the day read as "none" and was
    // dropped from the facts block, so a user over goal on their main behavior
    // eight days in ten heard the recap talk about everything else (2026-10-10).
    // Backdrop by default; the day's news only when it was clearly worse than
    // usual (see overGoalWorseThanUsual).
    "over_goal",
    // The streak reached a milestone rung today.
    "milestone",
    // An active streak continued today (no rung hit, no break).
    "streak_continues",
    // Nothing notable about this behavior's streak today.
    "none",
]);
/**
 * Deterministic per-behavior fact for the recap day, computed and pinned at
 * day-totals confirmation. Authoritative "what happened today" the recap leads
 * with — so the opener can never miss a relapse or milestone.
 */
exports.recapDayFactSchema = zod_1.z.object({
    behaviorId: zod_1.z.string(),
    behaviorName: zod_1.z.string(),
    /**
     * How much this behavior matters to this user (0..1), snapshotted at
     * fact-build time via effectiveBehaviorSalience (explicit importance
     * override, else derived struggle weight). The facts block orders and
     * headlines by it: a modest event on the behavior that owns the user's
     * struggle outranks a bigger structural event on a side experiment.
     */
    salience: zod_1.z.number().min(0).max(1).optional(),
    /** How today's logged total compared to this behavior's goal. */
    goalStatus: zod_1.z.enum(["met", "missed", "no_goal", "unknown"]),
    event: exports.recapDayEventSchema,
    /**
     * For "relapse" / "slip" / "relapse_aftermath": length (days) of the run
     * that broke.
     * For "streak_continues" / "milestone": current run length including today.
     */
    streakDays: zod_1.z.number().optional(),
    /** Start date of the (broken or ongoing) run, when known. */
    streakStartDate: zod_1.z.string().optional(),
    /**
     * For "relapse_aftermath": how many days into the current slip the user is
     * (consecutive misses ending today, inclusive), so the arc reads in human
     * terms ("day 2 of the slip").
     */
    daysIntoRelapse: zod_1.z.number().optional(),
    /**
     * For "relapse_aftermath": the date the current slip began — i.e. the day the
     * streak actually broke. `daysIntoRelapse` alone can't be turned back into a
     * date (a frozen, un-recapped day inside the slip isn't counted), so the
     * recap needs this to place the break in time rather than implying it
     * happened on the recap day.
     */
    relapseStartDate: zod_1.z.string().optional(),
    /** For "milestone": the rung label reached today (e.g. "7 days"). */
    milestoneLabel: zod_1.z.string().optional(),
    /**
     * For "over_goal": consecutive missed days ending today, inclusive. A missed
     * recap (UNSPECIFIED_FOR_DAY) is skipped, as in the streak logic.
     */
    daysOverGoal: zod_1.z.number().optional(),
    /**
     * For "over_goal": today's measured amount over their average on the days
     * before it (the 14 with a goal comparison). Absent when there is no history
     * to compare with.
     */
    amountVsUsual: zod_1.z.number().optional(),
});
/** An over-goal day at this multiple of their usual amount is the day's news. */
exports.OVER_GOAL_WORSE_THAN_USUAL_RATIO = 1.5;
/**
 * Whether an over-goal day was clearly worse than their usual. The one rule
 * that decides when a chronic stretch leads the recap (opener, question) rather
 * than sitting as backdrop: leading every day it is over goal makes the
 * question a ritual, and never leading pretends the stretch isn't happening.
 */
function overGoalWorseThanUsual(fact) {
    return (fact.event === "over_goal" &&
        typeof fact.amountVsUsual === "number" &&
        fact.amountVsUsual >= exports.OVER_GOAL_WORSE_THAN_USUAL_RATIO);
}
/**
 * Why a logged instance of a behavior on the recap day is worth talking about.
 * Deterministic, computed at day-totals confirmation (never judged by a model):
 * - "ended_streak": it broke a run (the behavior's day fact is relapse/slip).
 * - "late_night": it started between 22:00 and 04:00, user-local.
 * - "long_stretch": one sitting at least twice their usual daily amount.
 * - "high_salience": the goal was missed on a behavior that carries their struggle.
 */
exports.recapMomentReasonSchema = zod_1.z.enum([
    "ended_streak",
    "late_night",
    "long_stretch",
    "high_salience",
]);
/**
 * A logged instance of a behavior on the recap day, matched against the impulse
 * moments the user had around it. Pinned at day-totals confirmation, so the
 * recap knows which moments the user already talked through and which nobody
 * has looked at yet.
 *
 * - "reflected": an impulse moment exists and the user talked about it
 *   afterwards (the debrief, or a debriefNote).
 * - "unreflected": an impulse moment exists, but nothing was said after it.
 * - "none": the log has no impulse moment at all (logged on the totals card,
 *   or after the fact).
 */
exports.recapMomentSchema = zod_1.z.object({
    logId: zod_1.z.string(),
    behaviorId: zod_1.z.string(),
    behaviorName: zod_1.z.string(),
    /** When it started (the log's timestamp). */
    startedAt: timestampSchema_1.timestampSchema,
    /** The start, user-local, "HH:mm", for the prompt. */
    localTime: zod_1.z.string(),
    /** The amount as the app shows it ("1h15m"). */
    amount: zod_1.z.string().optional(),
    impulseSessionId: zod_1.z.string().nullable(),
    reflection: zod_1.z.enum(["reflected", "unreflected", "none"]),
    remarkable: zod_1.z.array(exports.recapMomentReasonSchema),
    /** Set by debriefMoment once the user has talked it through in the recap. */
    debriefedAt: timestampSchema_1.timestampSchema.nullable().optional(),
});
/**
 * Un-recapped days before the recap day that the coach should ask about once,
 * for one behavior ("anything on X since we last recapped?"). Computed and
 * pinned at day-totals confirmation (computeRecapGap in impulse-functions);
 * the recordGapDays tool stamps `answer` when the user has said how it went.
 */
exports.recapGapBehaviorSchema = zod_1.z.object({
    behaviorId: zod_1.z.string(),
    behaviorName: zod_1.z.string(),
    /** The un-recapped days still open for this behavior, oldest first. */
    openDates: zod_1.z.array(zod_1.z.string()),
    /** The current streak through the recap day, before the gap is settled. */
    streakDays: zod_1.z.number(),
    /** What the user said, once recorded. Absent = still to ask. */
    answer: zod_1.z.enum(["clean", "slipped", "not_sure"]).optional(),
    answeredAt: timestampSchema_1.timestampSchema.optional(),
});
exports.recapGapSchema = zod_1.z.object({
    /** The latest recapped day before the first open day. */
    lastRecappedDate: zod_1.z.string().optional(),
    /** Contiguous runs of open days across the listed behaviors, oldest first. */
    ranges: zod_1.z.array(zod_1.z.object({ startDate: zod_1.z.string(), endDate: zod_1.z.string() })),
    dayCount: zod_1.z.number(),
    /** Most salient first. */
    behaviors: zod_1.z.array(exports.recapGapBehaviorSchema),
});
exports.recapSessionSchema = base_1.sessionBaseSchema.extend({
    type: zod_1.z.literal("recap"),
    /**
     * "weekly" once a week (Sunday, at the user's configured recap time,
     * regardless of their daily recap.trigger.weekdays cadence) — the recap
     * runs with a week-scale look-back and the plan-review beat instead of the
     * daily shape. Set once at session creation; never flips mid-conversation.
     */
    recapMode: zod_1.z.enum(["daily", "weekly"]).default("daily").optional(),
    /** Set when user confirms day totals — mirrors daySummary.dayTotalsConfirmedAt */
    completedAt: timestampSchema_1.timestampSchema.nullable().optional(),
    /**
     * Set by processRecaps when the recap-prompt push notification has been sent.
     * Decouples notification idempotency from day_totals_prompt existence so a
     * session pre-created by scheduled_preCreateRecaps doesn't suppress the
     * trigger-time notification.
     */
    recapPromptNotifiedAt: timestampSchema_1.timestampSchema.nullable().optional(),
    /** True while open tasks are being resolved before day totals */
    pendingTaskResolution: zod_1.z.boolean().optional(),
    recapQuestionId: zod_1.z.string().nullable().optional(),
    recapQuestionSource: exports.recapQuestionSourceSchema.optional(),
    recapQuestionTaskId: zod_1.z.string().nullable().optional(),
    focusBehaviorId: zod_1.z.string().optional(),
    focusBehaviorName: zod_1.z.string().optional(),
    focusBehaviorIds: zod_1.z.array(zod_1.z.string()).optional(),
    focusBehaviorNames: zod_1.z.array(zod_1.z.string()).optional(),
    /**
     * Streak figures pinned at day-totals confirmation, keyed by behaviorId.
     * Authoritative source for the AI's "N day streak" language in the recap.
     */
    recapStreakContextByBehaviorId: zod_1.z
        .record(zod_1.z.string(), exports.recapStreakContextEntrySchema)
        .optional(),
    /**
     * Deterministic per-behavior facts for the recap day, pinned at day-totals
     * confirmation. The factual spine the recap leads with.
     */
    recapDayFacts: zod_1.z.array(exports.recapDayFactSchema).optional(),
    /**
     * The day's logged instances with a real start time, each matched to its
     * impulse moment (if any) and flagged when remarkable. Pinned at day-totals
     * confirmation beside recapDayFacts; the recap debriefs the remarkable ones
     * nobody has talked through yet.
     */
    recapMoments: zod_1.z.array(exports.recapMomentSchema).optional(),
    /**
     * Un-recapped days worth asking about, pinned at day-totals confirmation
     * beside recapDayFacts. Absent when there is no gap to settle.
     */
    recapGap: exports.recapGapSchema.optional(),
    /**
     * The question chosen from the recap question graph at confirmation (source
     * "graph"), pinned with its text so the prompt builder renders it without a
     * lookup. Enriches the day's facts.
     */
    recapSelectedQuestion: zod_1.z
        .object({
        questionId: zod_1.z.string(),
        question: zod_1.z.string(),
        metaInstructions: zod_1.z.string(),
    })
        .optional(),
    /**
     * Set by judgeRecapReconciliation once the weekly-mode reflection has
     * settled and pending strategy proposals have been reconciled against it.
     * Idempotency marker — also gates the Plan Review prompt section and (for
     * weekly mode) the close judge, so plan review can't be skipped or closed
     * over before reconciliation has run.
     */
    recapReconciledAt: timestampSchema_1.timestampSchema.nullable().optional(),
    /**
     * Pending, non-contradicted proposedStrategyModificationLog ids the weekly
     * recap prompt is allowed to present — never the raw pending collection.
     */
    recapPresentableProposalLogIds: zod_1.z.array(zod_1.z.string()).optional(),
    /**
     * User-originated plan ideas surfaced during this session's reflection that
     * weren't covered by any pending coach proposal (e.g. "morning walks").
     */
    recapUserRaisedIdeas: zod_1.z.array(zod_1.z.string()).optional(),
    /**
     * Weekly-review flow version, stamped at beat-write time. 2 = per-behavior
     * review beats (review_behavior tasks, per-behavior week cards, scoped
     * reconciliation). Absent/1 = the original single week_lookback flow; old
     * sessions keep running the v1 code paths.
     */
    weeklyReviewVersion: zod_1.z.number().optional(),
    /**
     * Which review token this weekly-mode session claimed: "early" (day 3 of a
     * running trial, framed as three days in) or "weekly" (the Sunday review).
     * Absent on sessions from before early reviews, and on forced weekly mode;
     * readers treat absent as "weekly".
     */
    weeklyReviewKind: zod_1.z.enum(["early", "weekly"]).optional(),
    /**
     * Set when this session hosts a weekly review that was started, but not
     * finished, in an earlier session (the review's unfinished behavior beats
     * were carried forward within the token's resume window). Points at that
     * earlier session.
     */
    weeklyReviewResumedFromSessionId: zod_1.z.string().optional(),
    /**
     * Behaviors whose review beat has completed this session (appended by
     * completeBehaviorReview). Progress/debugging aid, not a control surface.
     */
    recapReviewedBehaviorIds: zod_1.z.array(zod_1.z.string()).optional(),
});
