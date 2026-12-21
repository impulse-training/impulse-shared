"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isSetupShortcutTask = exports.isReflectOnMetricsTask = exports.isSuggestTacticTask = exports.isToolkitPlanningTask = exports.isReviewTriggerTask = exports.isRecapQuestionTask = exports.isProposeMaskBehaviorTask = exports.isProposeExperimentTask = exports.isProposeGoalTask = exports.isSuggestStrategyTask = exports.isMergeBehaviorsTask = exports.isTask = exports.isTaskAwaitingApproval = exports.TASK_TYPES_REQUIRING_APPROVAL = exports.PRESS_TARGET = exports.taskSchema = exports.pressImpulseButtonTaskSchema = exports.protectNextWindowTaskSchema = exports.protectNextWindowVariantSchema = exports.closingReflectionTaskSchema = exports.weeklyReviewTaskSchema = exports.weekLookbackTaskSchema = exports.resumeRecapRemindersTaskSchema = exports.modalityChoiceTaskSchema = exports.offerRingTaskSchema = exports.setupShortcutTaskSchema = exports.containLapseTaskSchema = exports.buildCollectionTaskSchema = exports.buildCollectionStageSchema = exports.understandBehaviorTaskSchema = exports.collectBaselineTaskSchema = exports.reflectOnMetricsTaskSchema = exports.suggestTacticTaskSchema = exports.toolkitPlanningTaskSchema = exports.reviewTriggerTaskSchema = exports.recapQuestionTaskSchema = exports.createSessionTaskSchema = exports.proposeMaskBehaviorTaskSchema = exports.proposeChangeStageTaskSchema = exports.proposeExperimentTaskSchema = exports.proposedMetricSchema = exports.proposeGoalTaskSchema = exports.suggestStrategyTaskSchema = exports.mergeBehaviorsTaskSchema = exports.taskBaseSchema = exports.claimableSessionTypeSchema = exports.taskCategorySchema = exports.dismissedReasonSchema = exports.taskStatusSchema = void 0;
const zod_1 = require("zod");
const goal_1 = require("./goal");
const behavior_1 = require("./behavior");
const proposedStrategyModificationLog_1 = require("./log/proposedStrategyModificationLog");
const timestampSchema_1 = require("../utils/timestampSchema");
const metric_1 = require("./metric");
exports.taskStatusSchema = zod_1.z.enum(["open", "completed", "dismissed"]);
/**
 * Why a task reached the terminal `dismissed` status, when the distinction
 * matters (currently the reclaimable weekly-review bundle):
 * - `declined` — the user actively said no (tapped "Not this time" on the card).
 * - `ignored`  — auto-closed after being re-presented across the cap (3) recaps
 *   without ever being engaged/resolved. Not the same as a deliberate no; a
 *   coach reading the dashboard should be able to tell "he passed on it" from
 *   "he never actually saw/acted on it".
 * - `resumed`  — a session task that was carried forward into a later session
 *   (an unfinished weekly-review beat picked up the next day). Not a decision
 *   about the task at all: the live copy lives in `resumedInSessionId`, and
 *   the source-task status sync must ignore it.
 * - `superseded` — the program moved past the point where it made sense
 *   (a collect_baseline once the behavior's strategy is in a trial; see
 *   isTaskMootedByStrategies). Not a decision by the user either.
 */
exports.dismissedReasonSchema = zod_1.z.enum(["ignored", "declined", "resumed", "expired", "superseded"]);
exports.taskCategorySchema = zod_1.z.enum(["zara", "deterministic"]);
exports.claimableSessionTypeSchema = zod_1.z.enum(["recap", "general", "toolkitPlanning"]);
exports.taskBaseSchema = zod_1.z.object({
    id: zod_1.z.string().optional(),
    userId: zod_1.z.string(),
    category: exports.taskCategorySchema.default("zara"),
    status: exports.taskStatusSchema.default("open"),
    title: zod_1.z.string().min(1),
    instructions: zod_1.z.string().min(1),
    context: zod_1.z.string().optional(),
    ordinal: zod_1.z.number().int().min(0).optional(),
    minAppVersion: zod_1.z.string().optional(),
    requiredTools: zod_1.z.array(zod_1.z.string()).optional(),
    /**
     * Tools to inject for this task WITHOUT a completion contract: getTaskTools
     * exposes them alongside requiredTools, but creditCalledTools never counts
     * them, so calling every one of them does not complete the task. For arcs
     * whose completion is decided elsewhere (e.g. protect_next_window completes
     * via the showCloseButton gate) but that still need optional in-arc tools.
     */
    optionalTools: zod_1.z.array(zod_1.z.string()).optional(),
    /**
     * The conversation this task drives is a durable source of understanding
     * about the user (e.g. understand_behavior), not a routine beat. When a
     * foundational task resolves as COMPLETED, its session transcript is
     * ingested into the brain right then, uncapped and tagged with the task
     * type as its source (see ingestFoundationalSession) — instead of being
     * left to the weekly digest, where it competes with a week of chat under a
     * two-insights-per-run cap and would mostly be lost. Copied onto the
     * session task when claimed, so the session-task trigger can read it.
     */
    foundational: zod_1.z.boolean().optional(),
    dependsOnTaskId: zod_1.z.string().optional(),
    claimableSessionTypes: zod_1.z.array(exports.claimableSessionTypeSchema).min(1).optional(),
    /**
     * Passive-display deterministic tasks: after processing, don't end the turn
     * — let the AI still respond (see processDeterministicTasks). Copied onto
     * the session task when claimed.
     */
    triggerAIAfter: zod_1.z.boolean().optional(),
    createdBy: zod_1.z.string().optional(),
    /**
     * When this task stops being worth doing, whether or not anything picked it
     * up. A window guard opened by a slip the user reported this morning is
     * stale tomorrow: the hours it was protecting are gone. Prompt builders skip
     * an expired task and the creator sweeps expired ones closed
     * (dismissedReason "expired"). Absent means the task has no deadline, which
     * is every task written before 2026-09-23.
     */
    expiresAt: timestampSchema_1.timestampSchema.optional(),
    /**
     * The opposite bound: no claim path presents the task before this instant.
     * For follow-ups that only make sense after some living has happened (a
     * build_collection revisit asks what they tried since). Absent = available
     * immediately.
     */
    availableAt: timestampSchema_1.timestampSchema.optional(),
    /**
     * How many recap sessions have surfaced this task. Set to 1 on first claim
     * and incremented each time a fresh recap reclaims it off an earlier,
     * unresolved recap (see reclaimStrandedWeeklyReview). Drives the retry cap:
     * after being presented across the cap number of recaps without resolution,
     * the task is auto-closed (dismissed / `ignored`) instead of following the
     * user forever. Absent on older tasks — treat missing as 1.
     */
    presentationCount: zod_1.z.number().int().min(0).optional(),
    createdAt: timestampSchema_1.timestampSchema,
    updatedAt: timestampSchema_1.timestampSchema,
    completedAt: timestampSchema_1.timestampSchema.optional(),
    dismissedAt: timestampSchema_1.timestampSchema.optional(),
    /** Set alongside `dismissedAt` when the distinction matters — see dismissedReasonSchema. */
    dismissedReason: exports.dismissedReasonSchema.optional(),
    /**
     * Human sign-off for task types in TASK_TYPES_REQUIRING_APPROVAL: absent
     * means "awaiting coach review" and no claim path may present the task to
     * the user (see isTaskAwaitingApproval). Set from the coach dashboard.
     * Other task types are auto-approved by not being in that set, so they
     * never carry these fields.
     */
    approvedAt: timestampSchema_1.timestampSchema.optional(),
    /** Why the coach approved it — recorded alongside `approvedAt`. */
    approvalReason: zod_1.z.string().optional(),
    /**
     * Opt-in: surface this open user-level task as a card on the native home
     * screen (below the experiment card). Tapping the card calls
     * POST app/sessions/ensureTask, which claims the task into a dedicated
     * `task_<taskId>` session. Set per task at creation — most task types stay
     * recap/session-claimed only.
     */
    showOnHome: zod_1.z.boolean().optional(),
    /** Card subtitle when shown on home; the card falls back to generic copy. */
    homeSubtitle: zod_1.z.string().optional(),
    /**
     * Session currently working this task. Recap claiming and the ensureTask
     * endpoint both stamp it (the latter with a deterministic `task_<taskId>`
     * id), on any claimable task type — base-level, though a couple of
     * variants re-declare it from before it lived here.
     */
    claimedBySessionId: zod_1.z.string().optional(),
});
exports.mergeBehaviorsTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("merge_behaviors"),
    sourceBehaviorIds: zod_1.z.array(zod_1.z.string()).min(2),
    targetBehavior: zod_1.z.object({
        name: zod_1.z.string().min(1),
        description: zod_1.z.string().optional(),
        trackingType: zod_1.z.enum(["counter", "timer", "scale", "occurrence"]).optional(),
        synonyms: zod_1.z.array(zod_1.z.string()).optional(),
    }),
});
exports.suggestStrategyTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("suggest_strategy"),
    suggestedStrategy: zod_1.z.object({
        title: zod_1.z.string().min(1),
        summary: zod_1.z.string().min(1),
        // The same operations union proposals use (create_trigger, create_plan,
        // set_behavior_goal) — previously a stricter local copy that drifted.
        operations: zod_1.z.array(proposedStrategyModificationLog_1.strategyModificationOperationSchema).min(1),
    }),
});
/**
 * A coach-prepared proposal to change one behavior's goal (e.g. switch to a
 * contain goal with afternoon-only windows). Lighter than suggest_strategy —
 * no triggers or plans, just the goal. In the weekly review it is claimed and
 * surfaced BEFORE any suggest_strategy tasks, so the goal lands first and the
 * strategy suggestions can build on it. The AI presents it by calling
 * proposeGoalChange, which renders an accept/decline card; accepting sets the
 * goal on the behavior (applied server-side).
 */
exports.proposeGoalTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("propose_goal"),
    behaviorId: zod_1.z.string().min(1),
    proposedGoal: zod_1.z.object({
        title: zod_1.z.string().min(1),
        summary: zod_1.z.string().min(1),
        goal: goal_1.goalSchema,
    }),
});
exports.proposedMetricSchema = zod_1.z.object({
    name: zod_1.z.string().min(1).max(metric_1.METRIC_NAME_MAX_LENGTH),
    /** LEGACY word scale (see metricScaleSchema); still accepted from older writers */
    scale: metric_1.metricScaleSchema.optional(),
    /** The five level labels the metric should use (see metricLevelLabelsSchema) */
    levels: metric_1.metricLevelLabelsSchema.optional(),
});
exports.proposeExperimentTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("propose_experiment"),
    proposedExperiment: zod_1.z.object({
        behaviorId: zod_1.z.string().min(1),
        metrics: zod_1.z.array(exports.proposedMetricSchema).min(1),
        experimentQuestion: zod_1.z.string().min(1),
    }),
});
/**
 * Asks the user to confirm moving one behavior to a different Stage of Change,
 * raised either by the change-stage reconciliation (impulse-functions
 * reconcileChangeStage) when tracking supports a later stage, or by what the
 * user said in a session (evaluateStageFromSpeech, with `said`): the early
 * stages live in their words, not in logs. Deterministic: a recap claims it
 * and renders a proposed_change_stage card, or a call asks it; accepting
 * writes the stage server-side. A setback moves an active behavior to
 * "relapse" automatically, without a task.
 */
exports.proposeChangeStageTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("propose_change_stage"),
    behaviorId: zod_1.z.string().min(1),
    /** The declared stage the proposal was computed against. Absent = never declared. */
    fromStage: behavior_1.changeStageSchema.optional(),
    toStage: behavior_1.changeStageSchema,
    /** The current streak (days) at evaluation time, for the card's evidence. */
    streakDays: zod_1.z.number().int().min(0),
    /**
     * Present when the proposal comes from the user's own words: their sentence,
     * verbatim, and the session they said it in. The evidence is then the quote,
     * not the streak.
     */
    said: zod_1.z
        .object({
        quote: zod_1.z.string().min(1),
        sessionId: zod_1.z.string().min(1),
    })
        .optional(),
    /**
     * effectiveBehaviorSalience at evaluation time. Ranks proposals for the
     * recap claim, and a behavior below DEFAULT_BEHAVIOR_SALIENCE is never paired
     * into a combined question. Absent on proposals raised before it existed.
     */
    salience: zod_1.z.number().min(0).max(1).optional(),
});
exports.proposeMaskBehaviorTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("propose_mask_behavior"),
    behaviorId: zod_1.z.string().min(1),
});
const sessionLogTemplateSchema = zod_1.z.object({
    type: zod_1.z.string(),
    isDisplayable: zod_1.z.literal(true),
    data: zod_1.z.record(zod_1.z.string(), zod_1.z.any()),
    message: zod_1.z
        .object({
        role: zod_1.z.enum(["assistant", "user"]),
        content: zod_1.z.string(),
    })
        .optional(),
});
exports.createSessionTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("create_session"),
    lazy: zod_1.z.boolean().default(false),
    taskIds: zod_1.z.array(zod_1.z.string()).optional(),
    notification: zod_1.z.object({
        title: zod_1.z.string(),
        body: zod_1.z.string(),
        data: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional(),
    }).optional(),
    sessionTemplate: zod_1.z.object({
        title: zod_1.z.string(),
        logs: zod_1.z.array(sessionLogTemplateSchema),
        notification: zod_1.z.object({
            title: zod_1.z.string(),
            body: zod_1.z.string(),
            data: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional(),
        }).optional(),
    }).optional(),
});
exports.recapQuestionTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("recap_question"),
    recapQuestionId: zod_1.z.string(),
    behaviorId: zod_1.z.string(),
    behaviorName: zod_1.z.string(),
    ordinal: zod_1.z.number().int().min(0),
    answerSummary: zod_1.z.string().optional(),
    claimedBySessionId: zod_1.z.string().optional(),
});
exports.reviewTriggerTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("review_trigger"),
    impulseSessionId: zod_1.z.string(),
    debriefOutcome: zod_1.z.enum(["acted", "resisted"]),
    suggestedTrigger: zod_1.z.object({
        tags: zod_1.z.record(zod_1.z.string(), zod_1.z.string()),
        behaviorIds: zod_1.z.array(zod_1.z.string()).optional(),
    }),
    suggestedPlan: zod_1.z.object({
        name: zod_1.z.string(),
        tacticIds: zod_1.z.array(zod_1.z.string()).optional(),
        newTactics: zod_1.z.array(zod_1.z.object({
            title: zod_1.z.string(),
            description: zod_1.z.string().optional(),
        })).optional(),
    }),
});
exports.toolkitPlanningTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("toolkit_planning"),
});
const tacticSuggestionSchema = zod_1.z.object({
    theme: zod_1.z.string().min(1),
    guidance: zod_1.z.string().optional(),
    tacticId: zod_1.z.string().optional(),
});
exports.suggestTacticTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("suggest_tactic"),
    suggestions: zod_1.z.array(tacticSuggestionSchema).min(1),
});
exports.reflectOnMetricsTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("reflect_on_metrics"),
    behaviorName: zod_1.z.string().min(1),
    metricIds: zod_1.z.array(zod_1.z.string().min(1)).min(1),
    metricNames: zod_1.z.array(zod_1.z.string().min(1)).min(1),
    experimentQuestion: zod_1.z.string().min(1),
    timeWindowDays: zod_1.z.number().int().positive(),
    /**
     * Set when this check-in was triggered by a behavior milestone (e.g. 7 = the
     * 1-week rung). Drives before/after framing in getTaskContext ("you just hit a
     * week — how's X compared to when you started?"). Absent for the baseline
     * check-in created at experiment start.
     */
    milestoneRungDays: zod_1.z.number().int().positive().optional(),
    /** Human label for the milestone rung (e.g. "1 week"), for prompt wording. */
    milestoneRungLabel: zod_1.z.string().optional(),
});
exports.collectBaselineTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("collect_baseline"),
    behaviorId: zod_1.z.string().min(1),
});
/**
 * Get to know a behavior created OUTSIDE onboarding (a general chat where the
 * user mentioned something new and agreed to track it). Onboarding earns this
 * understanding in the flow itself; a mid-program createBehavior skips all of
 * that, so this task queues the conversation — the pull first (what it gives
 * them, and the need that serves), then what it costs them, plus when it
 * happens — for a later session. It has NO requiredTools: the model writes no
 * structured data mid-conversation. It resolves through dismissTask
 * (successful: true once both sides are on the table, false if the user
 * declines); on the successful path the tool extracts description /
 * benefits / drawbacks from the transcript onto the behavior doc and refuses
 * — with a corrective result naming the missing side — while the picture is
 * still one-sided. Marked `foundational`, so completion also ingests the
 * transcript into the brain immediately.
 */
exports.understandBehaviorTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("understand_behavior"),
    behaviorId: zod_1.z.string().min(1),
    behaviorName: zod_1.z.string().optional(),
});
/**
 * Build a benefit collection ("What helps you relax?") out of the user's OWN
 * ideas, created once a feeling has come up in two impulse moments. Multi-day:
 *
 * - `explore` — an open exploration of what already works for them. Their
 *   ideas are captured with addToCollection (refuses unless the words are in a
 *   user message). Only once their contribution has been explored (or they
 *   say they have none) does topUpCollection add a few vetted catalog tactics
 *   for the same feeling, so the collection ends abundant. Resolves through
 *   dismissTask(successful: true), which refuses until the top-up has run.
 * - `revisit` — a later, lighter pass (availableAt ≈ next day): did they try
 *   any, and has anything else turned up? Resolves through dismissTask.
 *
 * The collection itself is `users/{uid}/tacticCollections/{collectionId}`
 * with source kind "benefit", written lazily by the first capture or top-up.
 */
exports.buildCollectionStageSchema = zod_1.z.enum(["explore", "revisit"]);
exports.buildCollectionTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("build_collection"),
    stage: exports.buildCollectionStageSchema,
    collectionId: zod_1.z.string().min(1),
    collectionName: zod_1.z.string().min(1),
    need: behavior_1.benefitNeedSchema,
    question: zod_1.z.string().min(1),
    feelingGroupId: zod_1.z.string().min(1),
    feelingOptionId: zod_1.z.string().min(1),
    feelingLabel: zod_1.z.string().optional(),
});
/**
 * Post-lapse containment: created on the impulse session at the moment the
 * user reports they acted on the urge (the session's phase moves to
 * "contain"). The task shifts the session objective from debriefing a closed
 * moment to limiting the blast radius — is it still going, what's left of
 * the day, protect the next vulnerable window. The computed containment
 * brief (Nth lapse today, broken streak, related behaviors, local hour) goes
 * in the base `context` field; completion is credited when the protective
 * check-in is scheduled (requiredTools: ["scheduleCheckIn"]).
 */
exports.containLapseTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("contain_lapse"),
    behaviorId: zod_1.z.string().min(1),
    behaviorName: zod_1.z.string().optional(),
    /**
     * first — full flow: assess, protect the window, offer the check-in.
     * standing_plan — a containment plan already exists today: reference it,
     *   ask what broke, adjust; no fresh assessment ceremony.
     * pattern — day ≥2 of a multi-day slip: name the pattern gently, smaller
     *   ask, lean toward the recap/coach surfaces that own multi-day work.
     */
    variant: zod_1.z.enum(["first", "standing_plan", "pattern"]),
});
/**
 * The durable user-scoped "set up in-the-moment access" task — the parent of
 * the concrete install steps (setup_back_tap_shortcut / setup_widget). It is
 * generated up front for a new user, claimed into their onboarding session,
 * and — if never completed there — re-claimed by later recaps. Completed only
 * on real proof (an impulse_started log) or superseded by an explicit skip.
 * Rendering is handled by the `setup_shortcut` deterministic handler in
 * impulse-functions. (Renamed from `show_impulse_mode_intro` 2026-07.)
 */
exports.setupShortcutTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("setup_shortcut"),
    /** Which setup card to show; if absent it is recomputed from behaviors. */
    shortcutType: zod_1.z.enum(["back_tap", "lock_screen_widget"]).optional(),
    /** Marks this as a returning nudge so the card copy can be tailored. */
    returning: zod_1.z.boolean().optional(),
});
/**
 * Onboarding: offer the Impulse ring and wait for the answer. "Later" leads on
 * to the shortcut setup; ordering skips it.
 */
exports.offerRingTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("offer_ring"),
});
/**
 * Put up the card for choosing how to handle a behavior, under the reply that
 * introduced it (offerModality). Closed once the card is answered.
 */
exports.modalityChoiceTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("modality_choice"),
    behaviorId: zod_1.z.string().min(1),
    /** "next_step": a held step has run its days. Absent = the first choice. */
    purpose: zod_1.z.enum(["choose", "next_step"]).optional(),
    /** The daily amount they told the coach, for the card to fill in. */
    currentPerDay: zod_1.z.number().optional(),
});
/**
 * Durable user-scoped task for a returning user whose scheduled recap
 * reminders are paused (userData recap.paused). Claimed into their next
 * opened recap; the deterministic handler renders a resume_recap_reminders_cta
 * card and hands off to the AI (triggerAIAfter) to introduce it. Responding
 * "resume" clears recap.paused and completes the task; declining completes it
 * too (they can re-enable any time in settings).
 */
exports.resumeRecapRemindersTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("resume_recap_reminders"),
});
/**
 * The weekly review's first beat: reflect on the week just passed as one shape.
 * Injected as a session task on a weekly-mode recap (never user-level), it
 * completes when the AI calls reconcileStrategyProposals (its requiredTool),
 * which is the Phase-1 → Phase-2 (plan review) transition. The week-shape prose
 * is rendered live in getTaskContext, so no data is snapshotted onto the task.
 */
exports.weekLookbackTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("week_lookback"),
    /** The Sunday review this beat belongs to (the recap dateString). */
    weekOfDateString: zod_1.z.string().optional(),
});
/**
 * The weekly review as a claimable token, one per week. Created on the local
 * Sunday (by any recap path that runs that day); the FIRST recap session the
 * user actually engages with on or after that Sunday claims it, and claiming
 * is what makes that session run in weekly mode — so reviewing Saturday on
 * Sunday morning hosts the weekly review, and the 9pm Sunday session then runs
 * as a plain daily. Unclaimed tasks roll forward within the week (a skipped
 * Sunday means Monday's first recap picks it up); a new Sunday retires any
 * older still-open token. Never becomes a session task: claiming stamps
 * claimedBySessionId + completed in one transaction.
 */
exports.weeklyReviewTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("weekly_review"),
    /** The local Sunday this review week is anchored to (YYYY-MM-DD). */
    weekAnchorDateString: zod_1.z.string(),
    claimedBySessionId: zod_1.z.string().optional(),
    /**
     * Validity window for carrying an UNFINISHED review forward: a recap opened
     * on or before this local date (YYYY-MM-DD) whose claiming session still has
     * open review_behavior beats adopts them and runs in weekly mode. Past it,
     * the half-done review is left where it stopped. Absent on tokens minted
     * before the window existed; readers fall back to the day after the anchor.
     */
    resumeUntilDateString: zod_1.z.string().optional(),
    /** Set when the review moved sessions: the session that first claimed it. */
    resumedFromSessionId: zod_1.z.string().optional(),
    /**
     * "early": minted on day 3 of a running trial (anchor = that day, not a
     * Sunday), so a strategy's first review comes three days in. Absent on the
     * regular Sunday token.
     */
    kind: zod_1.z.enum(["early", "weekly"]).optional(),
    /** Early tokens: the strategy and trial whose day 3 minted it. */
    strategyId: zod_1.z.string().optional(),
    trialId: zod_1.z.string().optional(),
});
/**
 * The user-authored beat that closes a recap (see userData
 * recap.closingReflection). Injected as a SESSION task, never user-level, and
 * — unlike every other session task — written LAZILY rather than at session
 * creation.
 *
 * The lazy write is load-bearing. getTaskContext renders the lowest-ordinal
 * open `zara` task as an Active Task Override that supersedes the session
 * objective, and a daily recap normally has no open zara task at all. Written
 * up front this beat would be the only one, so it would take over the recap
 * from turn one no matter how high its ordinal. Instead judgeRecapClose writes
 * it at the moment it would otherwise have surfaced "Done for now" — i.e. once
 * the night's real reflection has actually run its course.
 *
 * Completed by the `logClosingReflection` tool, which also records what the
 * user said as a closing_reflection log.
 */
exports.closingReflectionTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("closing_reflection"),
    /** The user's own question text, handed to the assistant verbatim. */
    prompt: zod_1.z.string().min(1),
});
/**
 * Which time-shaped variant of the protect_next_window arc runs. Time alters
 * the arc rather than suppressing it — containment is immediate risk
 * management and coexists with the (retrospective) recap:
 * - daytime   — full arc: what they're moving into, resolve the obstacle,
 *               settle a next action.
 * - evening   — the window is the rest of the evening: shape it lightly and
 *               transition toward winding down/sleep.
 * - pre_recap — the nightly recap is imminent: keep it to ONE short exchange
 *               about the next hour; the recap revisits the commitment.
 */
exports.protectNextWindowVariantSchema = zod_1.z.enum([
    "daytime",
    "evening",
    "pre_recap",
]);
/**
 * Resisted-path CONTAINMENT, on impulse sessions. Containment is the support
 * that begins once an urge is acknowledged and continues until the user has
 * safely transitioned into the next part of their day:
 *
 *   Containment
 *   ├── resisted path → protect_next_window (this task)
 *   └── acted path    → contain_lapse
 *
 * Separate task types for now (different entry logic and completion
 * contracts) sharing the same principles: near-term protection, vetted tactic
 * access, check-in scheduling, appetite/fatigue controls, structured outcome
 * logging. The arc: understand what the user is moving into, resolve any
 * immediate obstacle, settle on a manageable next action, optionally protect
 * the window (check-in / break tactic).
 *
 * One task carries the whole arc (the contain_lapse pattern), with the full
 * frame written into `instructions` at injection. Injected lazily by the
 * showCloseButton gate at the moment the model first tries to close a settled
 * resisted debrief — never at session creation, where it would hijack the
 * urge conversation as the Active Task Override from turn one. To the user
 * this is ONE continuous conversation: the debrief is a transition inside
 * containment, never an announced phase change. Completed by the same gate on
 * the NEXT close attempt once the user has engaged (no model-called outcome
 * tool — the outcome/commitment log is extracted from the transcript in the
 * background, see afterSessionTaskWrite); dismissed = the user passed, never
 * re-offered that day.
 */
exports.protectNextWindowTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("protect_next_window"),
    variant: exports.protectNextWindowVariantSchema,
});
/**
 * Ask the user to reach for the button when the moment comes, until they have
 * done it enough times that the asking is over.
 *
 * Opened only after a slip they reported that had no impulse session behind it
 * (a moment they went through alone), satisfied by PRESS_TARGET impulse
 * sessions however they start one, and reopened by the next press-less slip.
 * Before this the coach asked at every named worry, which is nagging rather
 * than coaching: the ask exists while the habit does not.
 */
exports.pressImpulseButtonTaskSchema = exports.taskBaseSchema.extend({
    type: zod_1.z.literal("press_impulse_button"),
    /** Impulse sessions started since this task opened. */
    pressCount: zod_1.z.number().int().min(0).default(0),
    /** How many it takes to settle the habit. */
    pressTarget: zod_1.z.number().int().min(1).default(3),
    /** How many times a press-less slip has brought it back. */
    revivals: zod_1.z.number().int().min(0).optional(),
});
exports.taskSchema = zod_1.z.discriminatedUnion("type", [
    exports.mergeBehaviorsTaskSchema,
    exports.suggestStrategyTaskSchema,
    exports.proposeGoalTaskSchema,
    exports.proposeExperimentTaskSchema,
    exports.proposeMaskBehaviorTaskSchema,
    exports.proposeChangeStageTaskSchema,
    exports.createSessionTaskSchema,
    exports.recapQuestionTaskSchema,
    exports.reviewTriggerTaskSchema,
    exports.toolkitPlanningTaskSchema,
    exports.suggestTacticTaskSchema,
    exports.reflectOnMetricsTaskSchema,
    exports.collectBaselineTaskSchema,
    exports.understandBehaviorTaskSchema,
    exports.containLapseTaskSchema,
    exports.setupShortcutTaskSchema,
    exports.offerRingTaskSchema,
    exports.modalityChoiceTaskSchema,
    exports.resumeRecapRemindersTaskSchema,
    exports.weekLookbackTaskSchema,
    exports.weeklyReviewTaskSchema,
    exports.closingReflectionTaskSchema,
    exports.protectNextWindowTaskSchema,
    exports.pressImpulseButtonTaskSchema,
    exports.buildCollectionTaskSchema,
]);
/** Impulse sessions it takes to settle the button habit. */
exports.PRESS_TARGET = 3;
/**
 * Task types that must NEVER reach the user without a human (coach) sign-off.
 * System code may still create these tasks, but every claim path skips them
 * until a coach sets `approvedAt` (from the dashboard). review_trigger is here
 * because auto-raised "common trigger" patterns (e.g. tagging "Walking" as a
 * trigger) need a human sanity check before the AI proposes formalizing them.
 */
exports.TASK_TYPES_REQUIRING_APPROVAL = new Set([
    "review_trigger",
]);
/**
 * True when a task must be held back from claiming because it still needs
 * coach approval. Takes raw doc data (claim paths work with untyped
 * snapshots); tasks of types outside TASK_TYPES_REQUIRING_APPROVAL are
 * implicitly auto-approved. Legacy docs of a gated type predate `approvedAt`
 * and are treated as awaiting approval — they were never human-reviewed.
 */
const isTaskAwaitingApproval = (task) => typeof task.type === "string" &&
    exports.TASK_TYPES_REQUIRING_APPROVAL.has(task.type) &&
    task.approvedAt == null;
exports.isTaskAwaitingApproval = isTaskAwaitingApproval;
const isTask = (value) => exports.taskSchema.safeParse(value).success;
exports.isTask = isTask;
const isMergeBehaviorsTask = (value) => exports.mergeBehaviorsTaskSchema.safeParse(value).success;
exports.isMergeBehaviorsTask = isMergeBehaviorsTask;
const isSuggestStrategyTask = (value) => exports.suggestStrategyTaskSchema.safeParse(value).success;
exports.isSuggestStrategyTask = isSuggestStrategyTask;
const isProposeGoalTask = (value) => exports.proposeGoalTaskSchema.safeParse(value).success;
exports.isProposeGoalTask = isProposeGoalTask;
const isProposeExperimentTask = (value) => exports.proposeExperimentTaskSchema.safeParse(value).success;
exports.isProposeExperimentTask = isProposeExperimentTask;
const isProposeMaskBehaviorTask = (value) => exports.proposeMaskBehaviorTaskSchema.safeParse(value).success;
exports.isProposeMaskBehaviorTask = isProposeMaskBehaviorTask;
const isRecapQuestionTask = (value) => exports.recapQuestionTaskSchema.safeParse(value).success;
exports.isRecapQuestionTask = isRecapQuestionTask;
const isReviewTriggerTask = (value) => exports.reviewTriggerTaskSchema.safeParse(value).success;
exports.isReviewTriggerTask = isReviewTriggerTask;
const isToolkitPlanningTask = (value) => exports.toolkitPlanningTaskSchema.safeParse(value).success;
exports.isToolkitPlanningTask = isToolkitPlanningTask;
const isSuggestTacticTask = (value) => exports.suggestTacticTaskSchema.safeParse(value).success;
exports.isSuggestTacticTask = isSuggestTacticTask;
const isReflectOnMetricsTask = (value) => exports.reflectOnMetricsTaskSchema.safeParse(value).success;
exports.isReflectOnMetricsTask = isReflectOnMetricsTask;
const isSetupShortcutTask = (value) => exports.setupShortcutTaskSchema.safeParse(value).success;
exports.isSetupShortcutTask = isSetupShortcutTask;
