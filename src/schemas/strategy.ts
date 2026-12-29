import { z } from "zod";
import { goalSchema } from "./goal";
import { tacticAgreementSchema } from "./agreement";
import { timestampSchema } from "../utils/timestampSchema";
import { getDateString } from "../utils/dates";

/**
 * A strategy: one coherent answer to "what do I do about this?", built with
 * the user, accepted move by move, then carried by the app until it is retired.
 *
 *   users/{uid}/strategies/{strategyId}
 *   users/{uid}/strategies/{strategyId}/days/{dateString}   (adherence)
 *
 * The per-day plan snapshots (strategySnapshot.ts) used to live in this
 * collection; they are at `users/{uid}/planHistory/{date}`.
 *
 * Shape of the pipeline this models:
 *   - A model reasons FREELY and writes the strategy in prose (`source.prose`).
 *   - A mapper splits the prose into ITEMS: the moves, in the strategy's own
 *     words. The item is the unit the user accepts or declines.
 *   - Each item carries zero or more BINDINGS: how Impulse expresses and
 *     enforces it (a goal, a trigger plan, a boundary the recap checks, a
 *     setup checklist...). An item with no bindings is framing: shown, not
 *     tracked. Bindings are implementation; the user never accepts a binding.
 *   - Negotiation is free text. Each round produces a new `revision`: edited
 *     and added items are "proposed"; untouched items keep their review state
 *     and text byte-for-byte. While a strategy runs, an accepted item stays in
 *     force as it is and its new version waits beside it (`replaces`) for the
 *     user's yes (see applyStrategyRevision, decideStrategyItems).
 *   - Accepting is applied server-side: the client flips `userReview`, the
 *     server compiles accepted bindings into triggers / plans / goals and
 *     stamps the created ids back onto the binding.
 *
 * Tactic content: `tacticIds` reference the user's library only. Concrete
 * actions with no library match are `scopedSteps`: they live on this strategy,
 * are labelled with their author, and are never written to `tactics`.
 */

// ---------------------------------------------------------------------------
// Building blocks

/** "HH:MM", 24h. */
const clockTimeSchema = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);

/**
 * "system": the starter strategy made with an experiment ("track and
 * notice"), before the user has a strategy of their own.
 */
export const strategyAuthorSchema = z.enum(["ai", "coach", "user", "system"]);
export type StrategyAuthor = z.infer<typeof strategyAuthorSchema>;

/** A concrete action with no tactic-library equivalent. Strategy-scoped. */
export const scopedStepSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
  authoredBy: strategyAuthorSchema,
});
export type ScopedStep = z.infer<typeof scopedStepSchema>;

/**
 * Where a boundary starts or ends. Real rules are anchored to moments, not
 * clocks ("until I sit down to work", "from waking"), so an event anchor is
 * first-class; `approxTime` is what reminders and the recap fall back on.
 */
export const boundaryAnchorSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("clock"), time: clockTimeSchema }),
  z.object({
    kind: z.literal("event"),
    event: z.enum(["wake", "leave_home", "work_start", "work_end", "bedtime", "slip"]),
    approxTime: clockTimeSchema.optional(),
  }),
]);
export type BoundaryAnchor = z.infer<typeof boundaryAnchorSchema>;

// ---------------------------------------------------------------------------
// Bindings: how Impulse carries an item

const behaviorIdsField = z.array(z.string()).default([]);

/** Replace a behavior's goal. Previous goal kept so retiring can restore it. */
export const goalBindingSchema = z.object({
  type: z.literal("goal"),
  behaviorId: z.string().min(1),
  goal: goalSchema,
  previousGoal: goalSchema.optional(),
  appliedAt: timestampSchema.optional(),
});

/**
 * An impulse plan: "when X, I will Y". X is the urge for a behavior
 * (`urgeOf`: the plan is that behavior's own agreement) or a feeling or
 * situation (a trigger: existing, or created from `triggerText` and `tags`).
 * Compiling sets the "Next up" agreement to the first library tactic: the one
 * in-the-moment mechanism that is delivered deterministically. An agreement is
 * a "next time" promise and is used up when started, so the plan's "when"
 * outlives its tactic; the screen reads the live agreement. Scoped steps have
 * no tactic doc; impulse sessions read them from the strategy.
 */
export const triggerPlanBindingSchema = z.object({
  type: z.literal("trigger_plan"),
  /** The urge for this behavior: compiles to behaviors/{urgeOf}.agreement. */
  urgeOf: z.string().optional(),
  existingTriggerId: z.string().optional(),
  triggerText: z.string().optional(),
  /** tagGroupId -> optionId: the feeling or situation a created trigger matches on. */
  tags: z.record(z.string(), z.string()).optional(),
  /**
   * The user's plan before the strategy carried it: shown and tracked, never
   * changed by compiling or undone by uncompiling.
   */
  linked: z.boolean().optional(),
  behaviorIds: behaviorIdsField,
  tacticIds: z.array(z.string()).default([]),
  scopedSteps: z.array(scopedStepSchema).default([]),
  createdTriggerId: z.string().optional(),
  /** Set when compiling replaced an agreement; restored on uncompile. */
  previousAgreement: tacticAgreementSchema.optional(),
  appliedAt: timestampSchema.optional(),
});

/**
 * A routine prompted at a fixed time. Compiles to a scheduled plan, or points
 * at one the user already had (`existingPlanId`), which the strategy shows
 * but never deletes.
 */
export const scheduledPlanBindingSchema = z.object({
  type: z.literal("scheduled_plan"),
  existingPlanId: z.string().optional(),
  hour: z.number().int().min(0).max(23),
  minute: z.number().int().min(0).max(59),
  weekdays: z.array(z.number().int().min(0).max(6)).min(1),
  behaviorIds: behaviorIdsField,
  tacticIds: z.array(z.string()).default([]),
  scopedSteps: z.array(scopedStepSchema).default([]),
  createdPlanId: z.string().optional(),
});

/**
 * A standing rule that is not a goal: "no feeds until I sit down to work",
 * "not while walking", "phone out of private spots after a slip". The evening
 * recap asks `recapQuestion`; the answer is a StrategyDay entry, and kept days
 * form the boundary's streak when `tracksStreak`.
 */
export const boundaryBindingSchema = z
  .object({
    type: z.literal("boundary"),
    rule: z.string().min(1),
    recapQuestion: z.string().min(1),
    start: boundaryAnchorSchema.optional(),
    end: boundaryAnchorSchema.optional(),
    /** A non-time condition: "while walking", "at the café". */
    context: z.string().optional(),
    /** Days it applies; absent = every day. 0 = Sunday. */
    weekdays: z.array(z.number().int().min(0).max(6)).optional(),
    behaviorIds: behaviorIdsField,
    tracksStreak: z.boolean().default(false),
    /**
     * A push at this local time on the days `reminderCadence` picks: daily
     * at first, fewer as kept days add up, daily again after a miss.
     */
    reminder: z
      .object({
        time: clockTimeSchema,
        /** The user turned it off. */
        off: z.boolean().optional(),
        /** "Back to daily": kept days count from this date. */
        sinceDateString: z.string().optional(),
      })
      .optional(),
  })
  .refine((b) => b.start || b.end || b.context, {
    message: "A boundary needs a start, an end, or a context",
  });

/** A one-off environment change, confirmed step by step. */
export const setupBindingSchema = z.object({
  type: z.literal("setup"),
  steps: z
    .array(
      z.object({
        id: z.string().min(1),
        text: z.string().min(1),
        doneAt: timestampSchema.optional(),
        /** The user chose not to do this step: decided, not outstanding. */
        skippedAt: timestampSchema.optional(),
      }),
    )
    .min(1),
});

/** A dated look-back, optionally with the decision rule agreed up front. */
export const checkInBindingSchema = z.object({
  type: z.literal("check_in"),
  /** Days after activation. */
  afterDays: z.number().int().positive(),
  prompt: z.string().min(1),
  decisionRule: z.string().optional(),
  scheduledCheckInId: z.string().optional(),
});

/** Runs the strategy as the intervene stage of an experiment. */
export const experimentBindingSchema = z.object({
  type: z.literal("experiment"),
  /** The Experiment this strategy runs (users/{uid}/experiments/{id}). */
  experimentId: z.string().optional(),
  /**
   * The experiment stage the strategy runs it in: "observe" for the starter
   * strategy (tracking and noticing), "intervene" for a real one.
   */
  stage: z.enum(["observe", "intervene"]).default("intervene"),
  targetDays: z.number().int().positive(),
  /** What to notice each day, in the strategy's words. */
  observations: z.array(z.string()).default([]),
});

// A discriminatedUnion can't hold the refined boundary schema, so union.
export const strategyBindingSchema = z.union([
  goalBindingSchema,
  triggerPlanBindingSchema,
  scheduledPlanBindingSchema,
  boundaryBindingSchema,
  setupBindingSchema,
  checkInBindingSchema,
  experimentBindingSchema,
]);
export type StrategyBinding = z.infer<typeof strategyBindingSchema>;
export type BoundaryBinding = z.infer<typeof boundaryBindingSchema>;
export type SetupBinding = z.infer<typeof setupBindingSchema>;

// ---------------------------------------------------------------------------
// Items

/** What the move is to the user. Drives grouping on the strategy screen. */
export const strategyItemKindSchema = z.enum([
  "setup", // change the environment once
  "boundary", // a standing rule
  "moment", // what to do when the urge comes
  "fallback", // what to do when the plan falls through
  "routine", // a recurring prompt
  "experiment", // the time-boxed test
  "review", // the dated look-back
  "framing", // a way to see it; nothing to check
]);
export type StrategyItemKind = z.infer<typeof strategyItemKindSchema>;

export const strategyItemSchema = z.object({
  id: z.string().min(1),
  /** The move in the strategy's own words, second person. */
  text: z.string().min(1),
  /**
   * The move as a plan the user reads and edits: WHEN it applies and WHAT they
   * do then, each in their words. Absent on moves written before 2026-12-12;
   * read both through planOfItem (utils/plansInForce), which works them out.
   */
  when: z.string().min(1).optional(),
  what: z.string().min(1).optional(),
  why: z.string().optional(),
  kind: strategyItemKindSchema,
  bindings: z.array(strategyBindingSchema).default([]),
  /** How completely the bindings express `text`. */
  fidelity: z.enum(["exact", "partial", "lossy"]),
  /** What the bindings cannot carry. Shown to coaches, not users. */
  lossNote: z.string().optional(),
  userReview: z.enum(["proposed", "accepted", "declined"]).default("proposed"),
  userReviewedAt: timestampSchema.optional(),
  /** Revision that introduced the current text. */
  textRevision: z.number().int().positive(),
  /**
   * A proposed item that takes an accepted item's place once the user says
   * yes; until then the accepted one stays in force. "edit": the same move
   * reworded, so it takes over that item's id (and with it the day record).
   * "swap": a different move in its place, which keeps its own id.
   */
  replaces: z.object({ itemId: z.string().min(1), as: z.enum(["edit", "swap"]) }).optional(),
});
export type StrategyItem = z.infer<typeof strategyItemSchema>;

// ---------------------------------------------------------------------------
// Strategy

export const strategyRoundSchema = z.object({
  /** The revision this round produced. */
  revision: z.number().int().positive(),
  userFeedback: z.string(),
  coachReply: z.string(),
  at: timestampSchema,
  /** The strategy_proposal card that presented this revision. */
  proposalLogId: z.string().optional(),
});

/**
 * How a weekly review left the strategy. "undecided" is its own verdict: a
 * user who says "I don't know, let's move on" has not confirmed anything.
 */
export const strategyReviewVerdictSchema = z.enum([
  "kept", // the user affirmed it as it is
  "revised", // moves were changed (revision requested or decided)
  "undecided", // the user didn't commit either way
  "retired", // the user stopped it
]);
export type StrategyReviewVerdict = z.infer<typeof strategyReviewVerdictSchema>;

export const strategyReviewSchema = z.object({
  weekOfDateString: z.string(),
  verdict: strategyReviewVerdictSchema,
  /** One line, the user's own framing where possible. */
  note: z.string().optional(),
  sessionId: z.string(),
  at: timestampSchema,
});
export type StrategyReview = z.infer<typeof strategyReviewSchema>;

/**
 * Where a strategy is in its run of experiments. baseline: tracking with no
 * changes, the window every trial is compared with. trial: one experiment
 * running for a fixed window. kept: the last experiment's moves were kept
 * and carry on with no clock.
 */
export const strategyPhaseSchema = z.enum(["baseline", "trial", "kept"]);
export type StrategyPhase = z.infer<typeof strategyPhaseSchema>;

/** A run of whole days in the user's calendar, both ends included. */
export const dateWindowSchema = z.object({
  fromDateString: z.string(),
  toDateString: z.string(),
});
export type DateWindow = z.infer<typeof dateWindowSchema>;

export const strategySchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  title: z.string().min(1),
  /** The diagnosis: what loop is running. Second person. */
  rationale: z.string().min(1),
  /** Dated observations from the user's own data. Rendered above the items. */
  evidence: z.array(z.string()).default([]),
  behaviorIds: z.array(z.string()).default([]),
  status: z.enum(["draft", "active", "retired"]),
  revision: z.number().int().positive(),
  items: z.array(strategyItemSchema),
  rounds: z.array(strategyRoundSchema).default([]),
  /** Weekly reviews of this strategy, oldest first. */
  reviews: z.array(strategyReviewSchema).default([]),
  source: z.object({
    authoredBy: strategyAuthorSchema,
    /** The reasoner's full prose, kept verbatim. */
    prose: z.string().optional(),
    model: z.string().optional(),
    sessionId: z.string().optional(),
    /** A system-drafted experiment's rung on the change ladder (utils/changeLadder). */
    rung: z.enum(["later", "less", "without"]).optional(),
  }),
  /** Where the user put it among their strategies (Strategy tab order). */
  ordinal: z.number().optional(),
  activatedAt: timestampSchema.optional(),
  retiredAt: timestampSchema.optional(),
  retiredReason: z.string().optional(),
  /**
   * Set aside by the user for now, to come back to: still theirs and still
   * active, but its lines aren't held, asked about or reminded of until they
   * pick it back up (which clears this). A review note saying "on hold" left
   * the coach holding them to a strategy they had paused (2026-11-01).
   */
  onHold: z
    .object({
      sinceDateString: z.string(),
      sessionId: z.string(),
      /** Why, close to their words. */
      note: z.string().optional(),
      at: timestampSchema,
    })
    .optional(),
  /**
   * What the user settled on in a chat, read from the transcript after the
   * session (functions sessionSweeps "planAgreements"), recaps and morning
   * calls included.
   *
   * A change to this strategy holds for the day it was made; their next recap
   * asks whether to keep it, revises the strategy if so, and the recap's own
   * sweep clears it.
   *
   * A commitment is a step they agreed to take that is not a line of the
   * strategy ("see the GP on Monday before stopping"). It stays until its day
   * (`dueDateString`; with none, until their next recap): the coach keeps it in
   * mind until then and brings it up on the day, and the recap of that day
   * asks how it went and clears it.
   */
  chatAgreements: z
    .array(
      z.object({
        sessionId: z.string(),
        dateString: z.string(),
        /** "commitment" for a step outside the strategy's lines; absent for a change. */
        kind: z.enum(["change", "commitment"]).optional(),
        /** The line it changes, when it changes one. */
        itemId: z.string().optional(),
        /** What they settled on, close to their words. */
        agreement: z.string(),
        /** A commitment's day (YYYY-MM-DD, their local date), when they named one. */
        dueDateString: z.string().optional(),
        at: timestampSchema,
      }),
    )
    .optional(),
  /**
   * A proposal waiting for the user, offered in an evening recap: each offer
   * and their answer. "go_through" put it in front of them in that recap;
   * "not_now" left it waiting. A second "not now" retires it.
   */
  recapOffers: z
    .array(z.object({ dateString: z.string(), sessionId: z.string(), answer: z.enum(["go_through", "not_now"]) }))
    .optional(),
  /**
   * The run of experiments (absent on strategies from before phases). One
   * strategy covers one or more behaviors and runs one trial at a time.
   */
  phase: strategyPhaseSchema.optional(),
  /**
   * Standing rules rather than a test: for a behavior the user holds steady
   * or that comes rarely, a window would almost always end with nothing to
   * judge. Started with no end date; the recap after each occurrence asks
   * how the rules held (see openEndedReviewDate).
   */
  openEnded: z.literal(true).optional(),
  /** The comparison window: from the start of tracking until the first trial. */
  baseline: z
    .object({
      startedAt: timestampSchema,
      startDateString: z.string(),
      endDateString: z.string().optional(),
    })
    .optional(),
  /** The one outcome measure every trial is judged on (users/{uid}/metrics/{id}). */
  outcomeMetricId: z.string().optional(),
  /**
   * The last change the user asked for, which is saved as soon as it is
   * written: what it replaced, so the app can offer an undo
   * (undoStrategyChange). Good only while `revision` is still this one.
   */
  lastChange: z
    .object({
      revision: z.number().int().positive(),
      at: timestampSchema,
      /** The moves it reworded or took out, as they were. */
      before: z.array(strategyItemSchema),
      /** Every move's id in order, before the change. */
      order: z.array(z.string()),
      /** Routines the change switched off, switched on again by an undo. */
      pausedPlanIds: z.array(z.string()).optional(),
      /** The suggestion it took in from another strategy, put back by an undo. */
      idea: z.object({ strategyId: z.string(), item: strategyItemSchema }).optional(),
    })
    .optional(),
  /** The trial running (phase "trial") or last kept (phase "kept"). */
  currentTrialId: z.string().optional(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
});
export type Strategy = z.infer<typeof strategySchema>;

/** One day of an experiment against its lines (see trialDayOutcomes). */
export const trialDaySchema = z.object({
  dateString: z.string(),
  outcome: z.enum(["kept", "broken"]),
  /**
   * On a broken day, the lines (strategy item ids) that cost it: one slipped
   * line is enough to make the day not held, so the app names which. Absent
   * on days computed before this was recorded.
   */
  brokenItemIds: z.array(z.string()).optional(),
});
export type TrialDay = z.infer<typeof trialDaySchema>;

/**
 * Baseline vs trial, as computed when the verdict was offered: what the user
 * saw. Per behavior in the strategy's scope, plus its outcome measure.
 * "cant_tell" is a real answer: too few days or readings to call it.
 */
export const trialComparisonSchema = z.object({
  baseline: dateWindowSchema,
  trial: dateWindowSchema,
  behaviors: z.array(
    z.object({
      behaviorId: z.string(),
      baselineDailyMean: z.number(),
      trialDailyMean: z.number(),
    }),
  ),
  outcome: z
    .object({
      metricId: z.string(),
      /** Mean reading on the 3-point value scale (older app builds show it) */
      baselineMean: z.number(),
      trialMean: z.number(),
      /** Mean LEVEL (1-5), centred on normal (3). Absent on comparisons computed before levels. */
      baselineLevelMean: z.number().optional(),
      trialLevelMean: z.number().optional(),
      baselineReadings: z.number().int().nonnegative(),
      trialReadings: z.number().int().nonnegative(),
    })
    .optional(),
  confidence: z.enum(["cant_tell", "low", "moderate", "high"]),
  /**
   * The experiment's days against its lines, when it tests any. The outcome
   * measure is read on the kept days only; behaviors on every day.
   */
  days: z.array(trialDaySchema).optional(),
  computedAt: timestampSchema,
});
export type TrialComparison = z.infer<typeof trialComparisonSchema>;

/**
 * keep: the moves carry on, no clock. adjust: a new trial with changed moves.
 * drop: we learned this doesn't help; the strategy goes back to baseline
 * until another idea starts. extend: run more days before deciding.
 */
export const trialDecisionSchema = z.enum(["keep", "adjust", "drop", "extend"]);
export type TrialDecision = z.infer<typeof trialDecisionSchema>;

const windowDaysSchema = z.number().int().positive();

/**
 * One time-boxed experiment inside a strategy:
 *
 *   users/{uid}/strategies/{strategyId}/trials/{trialId}
 *
 * Shown to the user as an experiment, asked as a question ("What happens
 * when..."): the user is the scientist, and a verdict reports what was found.
 * An idea is a trial not started yet. Starting one applies its items to the
 * strategy (applyStrategyRevision), so the strategy's items stay the moves in
 * force and its bindings compile as before.
 */
export const strategyTrialSchema = z
  .object({
    id: z.string().optional(),
    userId: z.string(),
    strategyId: z.string(),
    status: z.enum(["idea", "running", "decided", "declined"]),
    title: z.string().min(1),
    /** The experiment's question, in the user's voice. */
    question: z.string().min(1),
    rationale: z.string().optional(),
    evidence: z.array(z.string()).default([]),
    items: z.array(strategyItemSchema),
    source: z.object({
      authoredBy: strategyAuthorSchema,
      prose: z.string().optional(),
      model: z.string().optional(),
      sessionId: z.string().optional(),
    }),
    /** The window the idea suggests, from how often the behavior happens. */
    proposedWindowDays: windowDaysSchema.optional(),
    /** Runs with no window until changed; reviewed after each occurrence. */
    openEnded: z.literal(true).optional(),
    /** Open-ended: the last day already reviewed in a recap. */
    reviewedThroughDateString: z.string().optional(),
    startedAt: timestampSchema.optional(),
    /** The first day of the trial, in the user's calendar. */
    startDateString: z.string().optional(),
    /** The window the user agreed to on starting. */
    windowDays: windowDaysSchema.optional(),
    /** Days added by "run 7 more days". */
    extendedDays: z.number().int().nonnegative().optional(),
    verdict: z
      .object({
        decision: trialDecisionSchema,
        decidedAt: timestampSchema,
        /** One line on what was found, the user's own framing where possible. */
        summary: z.string().optional(),
        comparison: trialComparisonSchema.optional(),
        sessionId: z.string().optional(),
      })
      .optional(),
    /**
     * Moves dropped from or brought back into the strategy while this trial
     * ran: what it tested changed on that day, so the verdict says so.
     */
    changes: z
      .array(
        z.object({
          at: timestampSchema,
          /** Day of the trial it happened on (1 = its first day). */
          day: z.number().int().positive(),
          kind: z.enum(["dropped", "restored"]),
          itemId: z.string().min(1),
          /** The move's text at the time, for the verdict. */
          text: z.string().min(1),
        }),
      )
      .optional(),
    /** Recap offers of this idea and the answers (see Strategy.recapOffers). */
    recapOffers: z
      .array(z.object({ dateString: z.string(), sessionId: z.string(), answer: z.enum(["go_through", "not_now"]) }))
      .optional(),
    createdAt: timestampSchema,
    updatedAt: timestampSchema,
  })
  .refine(
    (t) => t.status === "idea" || t.status === "declined" || (t.startedAt && t.startDateString && (t.windowDays || t.openEnded)),
    { message: "A started trial needs startedAt, startDateString and windowDays (or openEnded)" },
  )
  .refine((t) => t.status !== "idea" || t.proposedWindowDays || t.openEnded, {
    message: "An idea needs proposedWindowDays (or openEnded)",
  })
  .refine((t) => t.status !== "decided" || t.verdict, {
    message: "A decided trial needs a verdict",
  });
export type StrategyTrial = z.infer<typeof strategyTrialSchema>;
export type TrialChange = NonNullable<StrategyTrial["changes"]>[number];

/**
 * How one move went on one day. kept: did it / held it / used it. partly:
 * some of it. broken: didn't / slipped. na: it didn't apply (a weekday rule
 * on a weekend, a moment that never came).
 */
export const strategyDayOutcomeSchema = z.enum(["kept", "partly", "broken", "na"]);
export type StrategyDayOutcome = z.infer<typeof strategyDayOutcomeSchema>;

/** One day of a strategy's moves: strategies/{id}/days/{dateString}. */
export const strategyDaySchema = z.object({
  dateString: z.string(),
  /**
   * itemId -> outcome, for every move checked that day: lines, routines and
   * in-the-moment plans (the name is from when only lines were checked).
   */
  boundaries: z.record(z.string(), strategyDayOutcomeSchema),
  /**
   * Moves whose outcome the app filled in from what it already knew (a
   * routine marked done, a plan used in the moment, a line with nothing
   * logged). The user's own answer replaces it and drops it from here.
   */
  prefilled: z.array(z.string()).optional(),
  /** Where the answer came from. */
  source: z.enum(["recap", "user", "coach"]),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
});
export type StrategyDay = z.infer<typeof strategyDaySchema>;

/**
 * A request to build or revise a strategy: users/{uid}/strategyRequests/{id}.
 * Written by the proposeStrategy / reviseStrategy tools (which run in both
 * the functions runtime and the voice agent, so they only write this doc);
 * a functions trigger runs the reasoning pipeline (minutes, not a turn) and
 * delivers the result into `sessionId` as a strategy_proposal card.
 *
 * The pipeline reads the session transcript itself; `ask` / `feedback` are
 * the model's short pointer to what the user wants, not a substitute for it.
 */
export const strategyRequestSchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  sessionId: z.string(),
  /**
   * build: a new strategy from the conversation. revise: the user's pushback.
   * review: the week's record, prepared before a weekly review (no user
   * feedback; the card waits in the review session, no reply is posted).
   */
  kind: z.enum(["build", "revise", "review"]),
  /** review: the week under review (its last day). */
  weekOfDateString: z.string().optional(),
  /** build: the behaviors this is about (may be empty = infer). */
  behaviorIds: z.array(z.string()).default([]),
  /** build: what the user is asking for, close to their words. */
  ask: z.string().optional(),
  /** revise: the strategy being negotiated. */
  strategyId: z.string().optional(),
  /** revise: the user's pushback, close to their words. */
  feedback: z.string().optional(),
  /**
   * revise: the coach's own idea rather than something they asked for. It is
   * offered, and joins the strategy only with their yes. Absent: they asked,
   * so it is saved as soon as it is written.
   */
  asIdea: z.boolean().optional(),
  /**
   * revise: the recurring moment (users/{uid}/recurringMoments/{id}) this
   * drafts a plan for. Written by a pass over a finished conversation, so
   * nothing is posted into it; the next conversation offers the plan.
   */
  recurringMomentId: z.string().optional(),
  status: z.enum(["pending", "running", "done", "failed"]),
  /**
   * build: where a running build is, for the progress the app shows. ideas:
   * reasoning freely over the conversation and history (most of the wait).
   * moves: shaping those ideas into the strategy's moves.
   */
  stage: z.enum(["ideas", "moves"]).optional(),
  /** When it started running; the app's progress bar counts from here. */
  startedAt: timestampSchema.optional(),
  /** coach: proposeStrategy. button: the user tapped "Just build it". */
  source: z.enum(["coach", "button"]).optional(),
  error: z.string().optional(),
  /** The strategy written (build) or revised (revise). */
  resultStrategyId: z.string().optional(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
});
export type StrategyRequest = z.infer<typeof strategyRequestSchema>;

// ---------------------------------------------------------------------------
// Helpers

/** Does a boundary apply on this weekday (0 = Sunday)? */
export const boundaryAppliesOn = (binding: Pick<BoundaryBinding, "weekdays">, weekday: number) =>
  !binding.weekdays || binding.weekdays.includes(weekday);

/**
 * A line that holds the whole day ("No coffee, all day."): no start, no end,
 * and no context beyond "all day". Only such a line is settled by the day's
 * totals: any amount of its behavior breaks it, none keeps it. A line with a
 * window ("until work") or a context ("at cafés") covers part of the day, so a
 * logged amount says nothing about it on its own.
 */
export const isAllDayLine = (binding: Pick<BoundaryBinding, "start" | "end" | "context">): boolean =>
  !binding.start &&
  !binding.end &&
  (binding.context === undefined || binding.context.trim() === "" || binding.context.trim().toLowerCase() === "all day");

/** "until you start work (~08:30)" — human wording for an anchor. */
export function describeBoundaryAnchor(anchor: BoundaryAnchor): string {
  if (anchor.kind === "clock") return anchor.time;
  const label: Record<typeof anchor.event, string> = {
    wake: "waking up",
    leave_home: "leaving home",
    work_start: "starting work",
    work_end: "finishing work",
    bedtime: "bedtime",
    slip: "a slip",
  };
  return anchor.approxTime ? `${label[anchor.event]} (~${anchor.approxTime})` : label[anchor.event];
}

export const acceptedStrategyItems = (strategy: Pick<Strategy, "items">) =>
  strategy.items.filter((i) => i.userReview === "accepted");

/** Moves still waiting for a yes or no (framing is never decided). */
export const undecidedStrategyItems = <T extends Pick<StrategyItem, "userReview" | "kind">>(items: T[]): T[] =>
  items.filter((i) => (i.userReview ?? "proposed") === "proposed" && i.kind !== "framing");

/**
 * The items after the user's yes or no to some of them. A yes to an item that
 * `replaces` another puts it in that one's place; a no removes it, and the one
 * it would have replaced stands as it was. Any other item is decided in place.
 */
export function decideStrategyItems(
  items: StrategyItem[],
  itemIds: string[],
  decision: "accepted" | "declined",
  at: StrategyItem["userReviewedAt"],
): StrategyItem[] {
  return itemIds.reduce((current, id) => {
    const item = current.find((i) => i.id === id);
    if (!item) return current;
    const { replaces, ...rest } = item;
    const decided: StrategyItem = { ...rest, userReview: decision, userReviewedAt: at };
    if (!replaces || !current.some((i) => i.id === replaces.itemId)) {
      return current.map((i) => (i.id === id ? decided : i));
    }
    const others = current.filter((i) => i.id !== id);
    if (decision === "declined") return others;
    const inPlace = replaces.as === "edit" ? { ...decided, id: replaces.itemId } : decided;
    return others.map((i) => (i.id === replaces.itemId ? inPlace : i));
  }, items);
}

/**
 * Two strategies overlap when they cover a behavior in common. A behavior has
 * at most one running strategy, so starting one retires the active strategies
 * it overlaps.
 */
export const strategiesOverlap = (a: Pick<Strategy, "behaviorIds">, b: Pick<Strategy, "behaviorIds">) =>
  a.behaviorIds.some((id) => b.behaviorIds.includes(id));

/** Every accepted boundary binding, with the item it belongs to. */
export function activeBoundaries(strategy: Pick<Strategy, "items">) {
  return acceptedStrategyItems(strategy).flatMap((item) =>
    item.bindings
      .filter((b): b is BoundaryBinding => b.type === "boundary")
      .map((binding) => ({ item, binding })),
  );
}

/** Setup steps neither confirmed nor skipped, across accepted items. */
export function pendingSetupSteps(strategy: Pick<Strategy, "items">) {
  return acceptedStrategyItems(strategy).flatMap((item) =>
    item.bindings
      .filter((b): b is SetupBinding => b.type === "setup")
      .flatMap((b) => b.steps.filter((s) => !s.doneAt && !s.skippedAt).map((step) => ({ item, step }))),
  );
}

/**
 * Consecutive kept days for one boundary item, counting back from the most
 * recent recorded day. "na" days and days with no entry for the item are
 * skipped (a weekday rule shouldn't break on a weekend); a broken day ends it.
 * A partly day neither ends it nor adds to it.
 */
export function boundaryStreak(
  days: Pick<StrategyDay, "dateString" | "boundaries">[],
  itemId: string,
): number {
  const sorted = [...days].sort((a, b) => b.dateString.localeCompare(a.dateString));
  let streak = 0;
  for (const day of sorted) {
    const outcome = day.boundaries[itemId];
    if (outcome === "kept") streak++;
    else if (outcome === "broken") break;
  }
  return streak;
}

// ---------------------------------------------------------------------------
// Reminders

/**
 * The adaptive reminder ladder. Kept days in a row (since the last miss)
 * move a move down it; a partly or broken day puts it back on daily. Days
 * with no answer change nothing. `every`: remind every Nth day of the stage
 * (0 = no reminders; it has become a habit).
 */
export const REMINDER_LADDER = [
  { stage: "daily", fromKept: 0, every: 1 },
  { stage: "alternate", fromKept: 3, every: 2 },
  { stage: "every_third", fromKept: 7, every: 3 },
  { stage: "habit", fromKept: 14, every: 0 },
] as const;
export type ReminderStage = (typeof REMINDER_LADDER)[number]["stage"];

/** Misses among the last answered days that put a move up for review. */
export const REMINDER_REVIEW_MISSES = 3;
export const REMINDER_REVIEW_WINDOW = 5;

const dayNumber = (dateString: string) => Math.round(Date.parse(`${dateString}T12:00:00Z`) / 86_400_000);

export interface ReminderCadence {
  stage: ReminderStage;
  keptInRow: number;
  /** Whether the reminder goes out on `todayDateString`. */
  firesToday: boolean;
  /** Missed often lately: worth asking whether it still fits (weekly review). */
  needsReview: boolean;
}

/**
 * Where a move's reminder stands on `todayDateString`, from its answered days
 * before today. Stateless: the app and the server compute the same thing.
 */
export function reminderCadence(
  days: Pick<StrategyDay, "dateString" | "boundaries">[],
  itemId: string,
  todayDateString: string,
  reminder?: Pick<NonNullable<BoundaryBinding["reminder"]>, "off" | "sinceDateString">,
): ReminderCadence {
  const since = reminder?.sinceDateString;
  const answered = days
    .filter((d) => d.dateString < todayDateString && (!since || d.dateString >= since))
    .sort((a, b) => a.dateString.localeCompare(b.dateString))
    .map((d) => ({ dateString: d.dateString, outcome: d.boundaries[itemId] }))
    .filter((d) => d.outcome === "kept" || d.outcome === "partly" || d.outcome === "broken");

  let keptInRow = 0;
  let rung = 0;
  let rungSince: string | undefined;
  for (const d of answered) {
    keptInRow = d.outcome === "kept" ? keptInRow + 1 : 0;
    let next = 0;
    REMINDER_LADDER.forEach((r, i) => {
      if (keptInRow >= r.fromKept) next = i;
    });
    if (next !== rung) rungSince = d.dateString;
    rung = next;
  }

  const { stage, every } = REMINDER_LADDER[rung];
  const firesToday =
    !reminder?.off &&
    every > 0 &&
    (every === 1 || !rungSince || (dayNumber(todayDateString) - dayNumber(rungSince)) % every === 0);
  const recent = answered.slice(-REMINDER_REVIEW_WINDOW);
  const needsReview = recent.filter((d) => d.outcome === "broken").length >= REMINDER_REVIEW_MISSES;
  return { stage, keptInRow, firesToday, needsReview };
}

/** How often the reminder goes out at this stage, for the strategy screen. */
export const REMINDER_STAGE_LABELS: Record<ReminderStage, string> = {
  daily: "every day",
  alternate: "every other day",
  every_third: "every few days",
  habit: "not needed now",
};

// ---------------------------------------------------------------------------
// The line passing

/** No line-passed push is sent at or after this hour, or before LINE_PASSED_QUIET_END. */
export const LINE_PASSED_QUIET_START = 22;
export const LINE_PASSED_QUIET_END = 7;

/**
 * The agreed clock time a line holds off until ("No drinks before 11:00"):
 * when it passes, the app sends a word at that time (decided by Michael,
 * 2026-12-10). Only a clock end is a time that passes; an event end ("until
 * work") has no exact moment. None in the night, and none when the user has
 * turned this move's reminders off: they asked for no pushes about it. The
 * server sends and the strategy screen says so from this one reading.
 */
export function linePassedNoticeTime(
  binding: Pick<BoundaryBinding, "end" | "reminder">,
): string | null {
  if (binding.end?.kind !== "clock" || binding.reminder?.off) return null;
  const hour = Number(binding.end.time.split(":")[0]);
  if (!Number.isFinite(hour) || hour >= LINE_PASSED_QUIET_START || hour < LINE_PASSED_QUIET_END) return null;
  return binding.end.time;
}

// ---------------------------------------------------------------------------
// Negotiation

export type StrategyRevisionOp =
  | { op: "keep"; itemId: string }
  | { op: "drop"; itemId: string }
  | { op: "edit"; itemId: string; item: Omit<StrategyItem, "id" | "userReview" | "userReviewedAt" | "textRevision"> }
  | {
      op: "add";
      item: Omit<StrategyItem, "userReview" | "userReviewedAt" | "textRevision">;
      /** The item this one takes the place of. */
      replacesItemId?: string;
    };

export interface StrategyRevision {
  ops: StrategyRevisionOp[];
  rationale?: string;
  userFeedback: string;
  coachReply: string;
}

/**
 * Apply one negotiation round. The guarantee that makes per-item acceptance
 * meaningful: an item no op edits or drops comes through unchanged, review
 * state included. Edited and added items are "proposed" at the new revision,
 * since the user hasn't seen that text. Items with no op are kept (a reviser
 * that forgets an item must not delete it).
 *
 * While the strategy runs, what the user agreed to holds until they agree to
 * something else: an accepted item stays as it is and its edit (or the added
 * item taking its place) waits beside it, marked with `replaces`. A draft has
 * nothing in force, so its items are edited in place.
 */
export function applyStrategyRevision<
  T extends Pick<Strategy, "items" | "revision" | "rationale" | "rounds"> & Partial<Pick<Strategy, "status">>,
>(strategy: T, revision: StrategyRevision, at: StrategyDay["createdAt"]): T {
  const next = strategy.revision + 1;
  const byId = new Map(strategy.items.map((i) => [i.id, i]));
  const inForce = (id: string) =>
    strategy.status === "active" && byId.get(id)?.userReview === "accepted" && byId.get(id)?.kind !== "framing";
  const dropped = new Set<string>();
  const held = new Set<string>();
  const edits = new Map<string, StrategyItem>();
  const added: StrategyItem[] = [];

  for (const op of revision.ops) {
    if (op.op === "keep") continue;
    if (op.op === "add") {
      if (byId.has(op.item.id)) throw new Error(`add: item ${op.item.id} already exists`);
      const swap = op.replacesItemId && inForce(op.replacesItemId) ? op.replacesItemId : undefined;
      if (swap) held.add(swap);
      added.push({
        ...op.item,
        userReview: "proposed",
        textRevision: next,
        ...(swap ? { replaces: { itemId: swap, as: "swap" as const } } : {}),
      });
      continue;
    }
    const current = byId.get(op.itemId);
    if (!current) throw new Error(`${op.op}: unknown item ${op.itemId}`);
    if (op.op === "drop") {
      dropped.add(op.itemId);
    } else if (inForce(op.itemId) && op.item.kind !== "framing") {
      held.add(op.itemId);
      added.push({
        ...op.item,
        id: `${op.itemId}~r${next}`,
        userReview: "proposed",
        textRevision: next,
        replaces: { itemId: op.itemId, as: "edit" },
      });
    } else {
      edits.set(op.itemId, {
        ...op.item,
        id: op.itemId,
        userReview: "proposed",
        textRevision: next,
        ...(current.replaces ? { replaces: current.replaces } : {}),
      });
    }
  }

  // An item with a new version this round stays until the user decides; an
  // older version still waiting for it gives way. One dropped outright takes
  // whatever was waiting for it along.
  const gone = (i: StrategyItem) => {
    const target = i.replaces?.itemId;
    if (dropped.has(i.id) && !held.has(i.id)) return true;
    return !!target && (held.has(target) || dropped.has(target));
  };
  const items = strategy.items
    .filter((i) => !gone(i))
    .map((i) => edits.get(i.id) ?? i)
    .concat(added);

  return {
    ...strategy,
    items,
    revision: next,
    rationale: revision.rationale ?? strategy.rationale,
    rounds: [
      ...strategy.rounds,
      { revision: next, userFeedback: revision.userFeedback, coachReply: revision.coachReply, at },
    ],
  };
}

/** The moves a requested change wrote or reworded (see Strategy.lastChange). */
export const lastChangedItems = (strategy: Pick<Strategy, "items" | "lastChange" | "revision">): StrategyItem[] =>
  strategy.lastChange && strategy.lastChange.revision === strategy.revision
    ? strategy.items.filter((i) => i.textRevision === strategy.revision && i.kind !== "framing" && i.userReview !== "proposed")
    : [];

/**
 * Save a change the user asked for: asking is the yes, so every move the
 * revision wrote is in, in the place of the one it replaces. `lastChange`
 * keeps what it replaced, for undo.
 */
export function saveRequestedRevision<T extends Pick<Strategy, "items" | "revision">>(
  before: Pick<Strategy, "items">,
  revised: T,
  at: Strategy["updatedAt"],
): T & Pick<Strategy, "lastChange"> {
  const written = revised.items.filter((i) => i.textRevision === revised.revision && i.kind !== "framing");
  const items = decideStrategyItems(revised.items, written.map((i) => i.id), "accepted", at);
  const now = new Map(items.map((i) => [i.id, i]));
  return {
    ...revised,
    items,
    lastChange: {
      revision: revised.revision,
      at,
      before: before.items.filter((i) => now.get(i.id)?.textRevision !== i.textRevision),
      order: before.items.map((i) => i.id),
    },
  };
}

/**
 * Put back what the last requested change replaced, as a new revision, so the
 * app stops carrying the undone moves and carries the old ones again. Nothing
 * to undo once the strategy has moved on.
 */
export function undoStrategyChange<T extends Pick<Strategy, "items" | "revision" | "lastChange">>(
  strategy: T,
): T | undefined {
  const change = strategy.lastChange;
  if (!change || change.revision !== strategy.revision) return undefined;
  const revision = strategy.revision + 1;
  const back = new Set(change.before.map((i) => i.id));
  const place = new Map(change.order.map((id, i) => [id, i]));
  const items = strategy.items
    // A suggestion that arrived since is not part of the change.
    .filter((i) => (i.textRevision !== change.revision || i.userReview === "proposed") && !back.has(i.id))
    .concat(change.before.map((i) => ({ ...i, textRevision: revision })))
    .sort((a, b) => (place.get(a.id) ?? Infinity) - (place.get(b.id) ?? Infinity) || 0);
  return { ...strategy, items, revision, lastChange: undefined };
}

export const isStrategy = (value: unknown): value is Strategy =>
  strategySchema.safeParse(value).success;

/**
 * Running: active and not on hold. Its lines apply, get asked about and get
 * reminders. A held strategy is still active (it is theirs, in their list),
 * just not running.
 */
export const strategyIsRunning = (strategy: Pick<Strategy, "status"> & { onHold?: Strategy["onHold"] | null }): boolean =>
  strategy.status === "active" && !strategy.onHold;

/** The experiment binding of the strategy's accepted moves, if it runs one. */
export function strategyExperimentBinding(
  strategy: Pick<Strategy, "items">,
): Extract<StrategyBinding, { type: "experiment" }> | undefined {
  for (const item of strategy.items) {
    if (item.userReview !== "accepted") continue;
    for (const b of item.bindings) if (b.type === "experiment") return b;
  }
  return undefined;
}

/** The starter strategy made with an experiment, before a real one exists. */
export const isStarterStrategy = (strategy: Pick<Strategy, "source"> & Partial<Pick<Strategy, "phase">>) =>
  // The app also writes experiments ("a week without coffee"); once one runs
  // (or its moves were kept) it is a strategy like any other, not the starter.
  strategy.source.authoredBy === "system" && strategy.phase !== "trial" && strategy.phase !== "kept";

// ---------------------------------------------------------------------------
// Daily check-off
// ---------------------------------------------------------------------------

/** The kinds of move checked day by day (setup, review and framing are not). */
export const DAILY_STRATEGY_KINDS = ["boundary", "routine", "moment", "fallback"] as const;

/**
 * The moves of a running strategy to check for a day: accepted lines,
 * routines and in-the-moment plans that apply on that weekday (0 = Sunday).
 */
/** Milliseconds of a Firestore timestamp, from either SDK or as serialized. */
function timestampMs(ts: unknown): number | undefined {
  if (!ts || typeof ts !== "object") return undefined;
  const t = ts as { toMillis?: () => number; seconds?: number; _seconds?: number };
  if (typeof t.toMillis === "function") return t.toMillis();
  const seconds = t.seconds ?? t._seconds;
  return typeof seconds === "number" ? seconds * 1000 : undefined;
}

/**
 * The user's day a move started on: the later of the strategy going live and
 * the move being accepted. Undefined when neither is recorded (older docs),
 * which counts as always in force.
 */
export function strategyItemStartDate(
  strategy: Pick<Strategy, "activatedAt">,
  item: Pick<StrategyItem, "userReviewedAt">,
  timezone: string,
): string | undefined {
  const starts = [timestampMs(strategy.activatedAt), timestampMs(item.userReviewedAt)].filter(
    (ms): ms is number => ms !== undefined,
  );
  return starts.length ? getDateString(new Date(Math.max(...starts)), timezone) : undefined;
}

/**
 * The accepted moves that apply on a weekday. With `on`, only the moves
 * already in force that day: a strategy accepted this morning has nothing to
 * ask about yesterday (2026-10-11, a recap asked whether the phone had slept
 * outside the bedroom the night before the user agreed to it).
 */
export function dailyStrategyItems(
  strategy: Pick<Strategy, "items"> & Partial<Pick<Strategy, "activatedAt">>,
  weekday: number,
  on?: { dateString: string; timezone: string },
): StrategyItem[] {
  return acceptedStrategyItems(strategy).filter((item) => {
    if (!(DAILY_STRATEGY_KINDS as readonly string[]).includes(item.kind)) return false;
    if (on) {
      const start = strategyItemStartDate(strategy, item, on.timezone);
      if (start && start > on.dateString) return false;
    }
    const days = item.bindings.flatMap((b) =>
      b.type === "boundary" || b.type === "scheduled_plan" ? [b.weekdays ?? null] : [],
    );
    // No weekday rule on any binding: every day.
    return days.length === 0 || days.some((d) => d === null || d.includes(weekday));
  });
}

/** The three answers for a move, in the move's own words, worst first. */
export function strategyOutcomeLabels(kind: StrategyItem["kind"]): Record<"broken" | "partly" | "kept", string> & { na?: string } {
  switch (kind) {
    case "boundary":
      return { broken: "Slipped", partly: "Mostly", kept: "Held" };
    case "moment":
    case "fallback":
      return { broken: "Didn't use it", partly: "Partly", kept: "Used it", na: "Didn't come up" };
    default:
      return { broken: "Didn't do it", partly: "Partly", kept: "Did it" };
  }
}

/** A waiting proposal is retired after this many "not now"s in recaps. */
export const MAX_STRATEGY_RECAP_DECLINES = 2;

// ---------------------------------------------------------------------------
// Trial clock. Date strings are the user's calendar days ("YYYY-MM-DD"); the
// arithmetic runs in UTC so DST never shifts a day.

const addDays = (dateString: string, days: number): string => {
  const d = new Date(`${dateString}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

const daysBetween = (from: string, to: string): number =>
  Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 864e5);

type TrialClock = { startDateString: string; windowDays: number; extendedDays?: number };

/** An open-ended trial: no end, reviewed after each occurrence. */
export type OpenClock = { startDateString: string; openEnded: true; reviewedThroughDateString?: string };

export const isOpenEndedClock = (t: TrialClock | OpenClock): t is OpenClock => "openEnded" in t && t.openEnded === true;

/**
 * The day an open-ended trial's review is due for: the first day the
 * behavior happened after what's already reviewed (from the start on), up to
 * today. Null when nothing has happened since.
 */
export const openEndedReviewDate = (
  t: OpenClock,
  occurrenceDateStrings: string[],
  todayDateString: string,
): string | null => {
  const from = t.reviewedThroughDateString;
  const due = occurrenceDateStrings
    .filter((d) => d >= t.startDateString && (!from || d > from) && d <= todayDateString)
    .sort();
  return due[0] ?? null;
};

/** How far back runsOpenEnded looks, and the history it needs to call a behavior rare. */
export const OPEN_ENDED_LOOKBACK_DAYS = 56;
export const OPEN_ENDED_MIN_TRACKED_DAYS = 28;

/**
 * Whether a strategy for these behaviors runs as standing rules rather than a
 * windowed trial: every behavior is held steady (maintenance) or comes less
 * than once a week over enough history. One frequent behavior keeps the
 * window, since it gives the trial something to judge; too little history is
 * not evidence of rarity.
 */
export const runsOpenEnded = (
  behaviors: { changeStage?: string | null; occurrenceDays?: number; trackedDays?: number }[],
): boolean =>
  behaviors.length > 0 &&
  behaviors.every(
    (b) =>
      b.changeStage === "maintenance" ||
      (b.trackedDays !== undefined &&
        b.occurrenceDays !== undefined &&
        b.trackedDays >= OPEN_ENDED_MIN_TRACKED_DAYS &&
        (b.occurrenceDays / b.trackedDays) * 7 < 1),
  );

/** The trial's last day, extensions included. */
export const trialEndDateString = (t: TrialClock): string =>
  addDays(t.startDateString, t.windowDays + (t.extendedDays ?? 0) - 1);

/** "Run 7 more days" adds this many to the window. */
export const TRIAL_EXTENSION_DAYS = 7;

/**
 * Whether "run 7 more" is still on offer: a trial runs to at most twice its
 * window, so slipped days can be made up but it always ends.
 */
export const trialCanExtend = (t: { windowDays?: number; extendedDays?: number; openEnded?: boolean }): boolean =>
  t.openEnded === true ||
  (t.windowDays !== undefined && (t.extendedDays ?? 0) + TRIAL_EXTENSION_DAYS <= t.windowDays);

/** "Day N": 1 on the first day. */
export const trialDayNumber = (t: Pick<TrialClock, "startDateString">, todayDateString: string): number =>
  daysBetween(t.startDateString, todayDateString) + 1;

/** From the last day on, the verdict is due: it lands in that evening's recap. */
export const isTrialDue = (t: TrialClock, todayDateString: string): boolean =>
  todayDateString >= trialEndDateString(t);

// ---------------------------------------------------------------------------
// Eligible days. An experiment's lines ("no coffee, all day") are what it
// tests, so only the days they held say anything about it: a coffee day in "a
// week without coffee" is not a day without coffee, whatever the calendar says.

/** The boundaries an experiment tests: the strategy's accepted lines that came with the trial. */
export function trialBoundaries(strategy: Pick<Strategy, "items">, trial: Pick<StrategyTrial, "items">) {
  const ids = new Set(trial.items.map((i) => i.id));
  return activeBoundaries(strategy).filter((b) => ids.has(b.item.id));
}

/**
 * How each day of an experiment went against its lines, start through today:
 *
 *   broken  a line was answered broken or partly in a recap, or the behavior
 *           an all-day line rules out was logged (on a day the line applies)
 *           and the member didn't answer that line themselves
 *   kept    a day that's over with neither, or today once the member has
 *           rated every line that applies today Held
 *
 * The member's own answer for a line settles it: a log only stands in for a
 * line nobody answered (2026-12-05, s4-7: a line rated Held showed "Kept
 * today" while the experiment drew the day as a slip, "0 OF 7 DAYS HELD",
 * because some of its behavior was logged earlier that day). An answer the
 * app prefilled (`prefilled`) is not the member's own.
 *
 * Today is otherwise listed only once it's broken; until then it's still
 * open. A line with a start, an end or a context ("until work", "at cafés")
 * can't be read from a log's day, so only its recap answer counts (see
 * isAllDayLine). Null when the experiment tests no line: every day of it is a
 * day of the experiment.
 */
export function trialDayOutcomes(input: {
  trial: TrialClock | OpenClock;
  boundaries: { item: Pick<StrategyItem, "id">; binding: BoundaryBinding }[];
  days: (Pick<StrategyDay, "dateString" | "boundaries"> & Partial<Pick<StrategyDay, "prefilled">>)[];
  /** dateString -> behavior ids with any log that day. */
  loggedBehaviorIds: Record<string, string[]>;
  todayDateString: string;
}): TrialDay[] | null {
  const { trial, boundaries, todayDateString } = input;
  if (boundaries.length === 0) return null;
  const answers = new Map(input.days.map((d) => [d.dateString, d]));
  // Open-ended: no end, and only the days since the last review count.
  const first = isOpenEndedClock(trial)
    ? trial.reviewedThroughDateString && trial.reviewedThroughDateString >= trial.startDateString
      ? addDays(trial.reviewedThroughDateString, 1)
      : trial.startDateString
    : trial.startDateString;
  const end = isOpenEndedClock(trial)
    ? todayDateString
    : trialEndDateString(trial) < todayDateString
      ? trialEndDateString(trial)
      : todayDateString;
  const out: TrialDay[] = [];
  for (let date = first; date <= end; date = addDays(date, 1)) {
    const weekday = new Date(`${date}T00:00:00Z`).getUTCDay();
    const day = answers.get(date);
    const answered = day?.boundaries ?? {};
    const prefilled = new Set(day?.prefilled ?? []);
    // The member's own "Held" for this line, not one the app filled in.
    const ratedKept = (id: string) => answered[id] === "kept" && !prefilled.has(id);
    const logged = input.loggedBehaviorIds[date] ?? [];
    const brokenItemIds = boundaries
      .filter(
        ({ item, binding }) =>
          answered[item.id] === "broken" ||
          answered[item.id] === "partly" ||
          (!ratedKept(item.id) &&
            isAllDayLine(binding) &&
            boundaryAppliesOn(binding, weekday) &&
            binding.behaviorIds.some((id) => logged.includes(id))),
      )
      .map(({ item }) => item.id);
    const applying = boundaries.filter(({ binding }) => boundaryAppliesOn(binding, weekday));
    const confirmed = applying.length > 0 && applying.every(({ item }) => ratedKept(item.id));
    if (brokenItemIds.length > 0) out.push({ dateString: date, outcome: "broken", brokenItemIds: [...new Set(brokenItemIds)] });
    else if (date < todayDateString || confirmed) out.push({ dateString: date, outcome: "kept" });
  }
  return out;
}
