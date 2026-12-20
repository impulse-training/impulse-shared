import { z } from "zod";
export declare const recapQuestionSourceSchema: z.ZodEnum<["sequence", "baseline", "milestone", "streak-progress", "trend", "graph"]>;
export type RecapQuestionSource = z.infer<typeof recapQuestionSourceSchema>;
/**
 * Authoritative streak figure for a focus behavior, computed synchronously when
 * the user confirms day totals and pinned onto the recap session. The AI reads
 * this directly so the streak it reports can't lag behind the async behavior-state
 * recompute (the `afterDaySummaryWrite` trigger races `respondWithAI` otherwise).
 */
export declare const recapStreakContextEntrySchema: z.ZodObject<{
    behaviorName: z.ZodString;
    /** Days the current streak spans, inclusive of the just-confirmed day. */
    streakDays: z.ZodNumber;
    currentStreakStartDate: z.ZodOptional<z.ZodString>;
    lastAchievedRungLabel: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    behaviorName: string;
    streakDays: number;
    currentStreakStartDate?: string | undefined;
    lastAchievedRungLabel?: string | undefined;
}, {
    behaviorName: string;
    streakDays: number;
    currentStreakStartDate?: string | undefined;
    lastAchievedRungLabel?: string | undefined;
}>;
export type RecapStreakContextEntry = z.infer<typeof recapStreakContextEntrySchema>;
/**
 * The salient streak event for a behavior on the recap day, derived from the
 * goal-comparison history at day-totals confirmation. This is the factual spine
 * the recap is grounded in — the question layer enriches it, never replaces it.
 */
export declare const recapDayEventSchema: z.ZodEnum<["relapse", "slip", "relapse_aftermath", "over_goal", "milestone", "streak_continues", "none"]>;
export type RecapDayEvent = z.infer<typeof recapDayEventSchema>;
/**
 * Deterministic per-behavior fact for the recap day, computed and pinned at
 * day-totals confirmation. Authoritative "what happened today" the recap leads
 * with — so the opener can never miss a relapse or milestone.
 */
export declare const recapDayFactSchema: z.ZodObject<{
    behaviorId: z.ZodString;
    behaviorName: z.ZodString;
    /**
     * How much this behavior matters to this user (0..1), snapshotted at
     * fact-build time via effectiveBehaviorSalience (explicit importance
     * override, else derived struggle weight). The facts block orders and
     * headlines by it: a modest event on the behavior that owns the user's
     * struggle outranks a bigger structural event on a side experiment.
     */
    salience: z.ZodOptional<z.ZodNumber>;
    /** How today's logged total compared to this behavior's goal. */
    goalStatus: z.ZodEnum<["met", "missed", "no_goal", "unknown"]>;
    event: z.ZodEnum<["relapse", "slip", "relapse_aftermath", "over_goal", "milestone", "streak_continues", "none"]>;
    /**
     * For "relapse" / "slip" / "relapse_aftermath": length (days) of the run
     * that broke.
     * For "streak_continues" / "milestone": current run length including today.
     */
    streakDays: z.ZodOptional<z.ZodNumber>;
    /** Start date of the (broken or ongoing) run, when known. */
    streakStartDate: z.ZodOptional<z.ZodString>;
    /**
     * For "relapse_aftermath": how many days into the current slip the user is
     * (consecutive misses ending today, inclusive), so the arc reads in human
     * terms ("day 2 of the slip").
     */
    daysIntoRelapse: z.ZodOptional<z.ZodNumber>;
    /**
     * For "relapse_aftermath": the date the current slip began — i.e. the day the
     * streak actually broke. `daysIntoRelapse` alone can't be turned back into a
     * date (a frozen, un-recapped day inside the slip isn't counted), so the
     * recap needs this to place the break in time rather than implying it
     * happened on the recap day.
     */
    relapseStartDate: z.ZodOptional<z.ZodString>;
    /** For "milestone": the rung label reached today (e.g. "7 days"). */
    milestoneLabel: z.ZodOptional<z.ZodString>;
    /**
     * For "over_goal": consecutive missed days ending today, inclusive. A missed
     * recap (UNSPECIFIED_FOR_DAY) is skipped, as in the streak logic.
     */
    daysOverGoal: z.ZodOptional<z.ZodNumber>;
    /**
     * For "over_goal": today's measured amount over their average on the days
     * before it (the 14 with a goal comparison). Absent when there is no history
     * to compare with.
     */
    amountVsUsual: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    behaviorId: string;
    behaviorName: string;
    event: "relapse" | "none" | "slip" | "milestone" | "relapse_aftermath" | "over_goal" | "streak_continues";
    goalStatus: "unknown" | "missed" | "met" | "no_goal";
    salience?: number | undefined;
    streakDays?: number | undefined;
    streakStartDate?: string | undefined;
    daysIntoRelapse?: number | undefined;
    relapseStartDate?: string | undefined;
    milestoneLabel?: string | undefined;
    daysOverGoal?: number | undefined;
    amountVsUsual?: number | undefined;
}, {
    behaviorId: string;
    behaviorName: string;
    event: "relapse" | "none" | "slip" | "milestone" | "relapse_aftermath" | "over_goal" | "streak_continues";
    goalStatus: "unknown" | "missed" | "met" | "no_goal";
    salience?: number | undefined;
    streakDays?: number | undefined;
    streakStartDate?: string | undefined;
    daysIntoRelapse?: number | undefined;
    relapseStartDate?: string | undefined;
    milestoneLabel?: string | undefined;
    daysOverGoal?: number | undefined;
    amountVsUsual?: number | undefined;
}>;
export type RecapDayFact = z.infer<typeof recapDayFactSchema>;
/** An over-goal day at this multiple of their usual amount is the day's news. */
export declare const OVER_GOAL_WORSE_THAN_USUAL_RATIO = 1.5;
/**
 * Whether an over-goal day was clearly worse than their usual. The one rule
 * that decides when a chronic stretch leads the recap (opener, question) rather
 * than sitting as backdrop: leading every day it is over goal makes the
 * question a ritual, and never leading pretends the stretch isn't happening.
 */
export declare function overGoalWorseThanUsual(fact: RecapDayFact): boolean;
/**
 * Why a logged instance of a behavior on the recap day is worth talking about.
 * Deterministic, computed at day-totals confirmation (never judged by a model):
 * - "ended_streak": it broke a run (the behavior's day fact is relapse/slip).
 * - "late_night": it started between 22:00 and 04:00, user-local.
 * - "long_stretch": one sitting at least twice their usual daily amount.
 * - "high_salience": the goal was missed on a behavior that carries their struggle.
 */
export declare const recapMomentReasonSchema: z.ZodEnum<["ended_streak", "late_night", "long_stretch", "high_salience"]>;
export type RecapMomentReason = z.infer<typeof recapMomentReasonSchema>;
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
export declare const recapMomentSchema: z.ZodObject<{
    logId: z.ZodString;
    behaviorId: z.ZodString;
    behaviorName: z.ZodString;
    /** When it started (the log's timestamp). */
    startedAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
    /** The start, user-local, "HH:mm", for the prompt. */
    localTime: z.ZodString;
    /** The amount as the app shows it ("1h15m"). */
    amount: z.ZodOptional<z.ZodString>;
    impulseSessionId: z.ZodNullable<z.ZodString>;
    reflection: z.ZodEnum<["reflected", "unreflected", "none"]>;
    remarkable: z.ZodArray<z.ZodEnum<["ended_streak", "late_night", "long_stretch", "high_salience"]>, "many">;
    /** Set by debriefMoment once the user has talked it through in the recap. */
    debriefedAt: z.ZodOptional<z.ZodNullable<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>>;
}, "strip", z.ZodTypeAny, {
    startedAt: import("../../types").Timestamp;
    behaviorId: string;
    behaviorName: string;
    logId: string;
    localTime: string;
    impulseSessionId: string | null;
    reflection: "none" | "reflected" | "unreflected";
    remarkable: ("ended_streak" | "late_night" | "long_stretch" | "high_salience")[];
    amount?: string | undefined;
    debriefedAt?: import("../../types").Timestamp | null | undefined;
}, {
    startedAt: import("../../types").Timestamp;
    behaviorId: string;
    behaviorName: string;
    logId: string;
    localTime: string;
    impulseSessionId: string | null;
    reflection: "none" | "reflected" | "unreflected";
    remarkable: ("ended_streak" | "late_night" | "long_stretch" | "high_salience")[];
    amount?: string | undefined;
    debriefedAt?: import("../../types").Timestamp | null | undefined;
}>;
export type RecapMoment = z.infer<typeof recapMomentSchema>;
/**
 * Un-recapped days before the recap day that the coach should ask about once,
 * for one behavior ("anything on X since we last recapped?"). Computed and
 * pinned at day-totals confirmation (computeRecapGap in impulse-functions);
 * the recordGapDays tool stamps `answer` when the user has said how it went.
 */
export declare const recapGapBehaviorSchema: z.ZodObject<{
    behaviorId: z.ZodString;
    behaviorName: z.ZodString;
    /** The un-recapped days still open for this behavior, oldest first. */
    openDates: z.ZodArray<z.ZodString, "many">;
    /** The current streak through the recap day, before the gap is settled. */
    streakDays: z.ZodNumber;
    /** What the user said, once recorded. Absent = still to ask. */
    answer: z.ZodOptional<z.ZodEnum<["clean", "slipped", "not_sure"]>>;
    answeredAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
}, "strip", z.ZodTypeAny, {
    behaviorId: string;
    behaviorName: string;
    streakDays: number;
    openDates: string[];
    answeredAt?: import("../../types").Timestamp | undefined;
    answer?: "clean" | "slipped" | "not_sure" | undefined;
}, {
    behaviorId: string;
    behaviorName: string;
    streakDays: number;
    openDates: string[];
    answeredAt?: import("../../types").Timestamp | undefined;
    answer?: "clean" | "slipped" | "not_sure" | undefined;
}>;
export type RecapGapBehavior = z.infer<typeof recapGapBehaviorSchema>;
export declare const recapGapSchema: z.ZodObject<{
    /** The latest recapped day before the first open day. */
    lastRecappedDate: z.ZodOptional<z.ZodString>;
    /** Contiguous runs of open days across the listed behaviors, oldest first. */
    ranges: z.ZodArray<z.ZodObject<{
        startDate: z.ZodString;
        endDate: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        startDate: string;
        endDate: string;
    }, {
        startDate: string;
        endDate: string;
    }>, "many">;
    dayCount: z.ZodNumber;
    /** Most salient first. */
    behaviors: z.ZodArray<z.ZodObject<{
        behaviorId: z.ZodString;
        behaviorName: z.ZodString;
        /** The un-recapped days still open for this behavior, oldest first. */
        openDates: z.ZodArray<z.ZodString, "many">;
        /** The current streak through the recap day, before the gap is settled. */
        streakDays: z.ZodNumber;
        /** What the user said, once recorded. Absent = still to ask. */
        answer: z.ZodOptional<z.ZodEnum<["clean", "slipped", "not_sure"]>>;
        answeredAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    }, "strip", z.ZodTypeAny, {
        behaviorId: string;
        behaviorName: string;
        streakDays: number;
        openDates: string[];
        answeredAt?: import("../../types").Timestamp | undefined;
        answer?: "clean" | "slipped" | "not_sure" | undefined;
    }, {
        behaviorId: string;
        behaviorName: string;
        streakDays: number;
        openDates: string[];
        answeredAt?: import("../../types").Timestamp | undefined;
        answer?: "clean" | "slipped" | "not_sure" | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    dayCount: number;
    behaviors: {
        behaviorId: string;
        behaviorName: string;
        streakDays: number;
        openDates: string[];
        answeredAt?: import("../../types").Timestamp | undefined;
        answer?: "clean" | "slipped" | "not_sure" | undefined;
    }[];
    ranges: {
        startDate: string;
        endDate: string;
    }[];
    lastRecappedDate?: string | undefined;
}, {
    dayCount: number;
    behaviors: {
        behaviorId: string;
        behaviorName: string;
        streakDays: number;
        openDates: string[];
        answeredAt?: import("../../types").Timestamp | undefined;
        answer?: "clean" | "slipped" | "not_sure" | undefined;
    }[];
    ranges: {
        startDate: string;
        endDate: string;
    }[];
    lastRecappedDate?: string | undefined;
}>;
export type RecapGap = z.infer<typeof recapGapSchema>;
export declare const recapSessionSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    title: z.ZodString;
    behaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    momentId: z.ZodOptional<z.ZodString>;
    date: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
    dateString: z.ZodString;
    userId: z.ZodString;
    mode: z.ZodDefault<z.ZodEnum<["text", "voice"]>>;
    voiceEnabled: z.ZodOptional<z.ZodBoolean>;
    currentTactic: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        links: z.ZodOptional<z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            title: z.ZodOptional<z.ZodString>;
            imageUrl: z.ZodOptional<z.ZodString>;
            domain: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            url: string;
            title?: string | undefined;
            imageUrl?: string | undefined;
            domain?: string | undefined;
        }, {
            url: string;
            title?: string | undefined;
            imageUrl?: string | undefined;
            domain?: string | undefined;
        }>, "many">>;
        notes: z.ZodOptional<z.ZodArray<z.ZodObject<{
            text: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            text: string;
        }, {
            text: string;
        }>, "many">>;
        aiInstructions: z.ZodOptional<z.ZodString>;
        understanding: z.ZodOptional<z.ZodObject<{
            satisfies: z.ZodOptional<z.ZodArray<z.ZodEnum<["relaxation", "stimulation", "escape", "connection", "control", "pleasure", "achievement", "boredom_relief", "comfort", "focus"]>, "many">>;
            note: z.ZodOptional<z.ZodString>;
            avoidWhen: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        }, "strip", z.ZodTypeAny, {
            updatedAt?: import("../../types").Timestamp | undefined;
            note?: string | undefined;
            satisfies?: ("relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus")[] | undefined;
            avoidWhen?: string | undefined;
        }, {
            updatedAt?: import("../../types").Timestamp | undefined;
            note?: string | undefined;
            satisfies?: ("relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus")[] | undefined;
            avoidWhen?: string | undefined;
        }>>;
        createdByUid: z.ZodOptional<z.ZodString>;
        recommended: z.ZodOptional<z.ZodBoolean>;
        phase: z.ZodOptional<z.ZodEnum<["regulate", "shift", "reengage"]>>;
        modality: z.ZodCatch<z.ZodOptional<z.ZodEnum<["move", "still", "sense", "reflect", "connect", "environment"]>>>;
        steps: z.ZodArray<z.ZodEffects<z.ZodDiscriminatedUnion<"mode", [z.ZodObject<{
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodOptional<z.ZodLiteral<"default">>;
            text: z.ZodString;
            durationSeconds: z.ZodOptional<z.ZodNumber>;
            requiresPhotoVerification: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            text: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            mode?: "default" | undefined;
            durationSeconds?: number | undefined;
            requiresPhotoVerification?: boolean | undefined;
        }, {
            text: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            mode?: "default" | undefined;
            durationSeconds?: number | undefined;
            requiresPhotoVerification?: boolean | undefined;
        }>, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"breathing">;
            breathingPattern: z.ZodObject<{
                inhale: z.ZodNumber;
                hold: z.ZodOptional<z.ZodNumber>;
                exhale: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                inhale: number;
                exhale: number;
                hold?: number | undefined;
            }, {
                inhale: number;
                exhale: number;
                hold?: number | undefined;
            }>;
            cycles: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            mode: "breathing";
            breathingPattern: {
                inhale: number;
                exhale: number;
                hold?: number | undefined;
            };
            text?: string | undefined;
            cycles?: number | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, {
            mode: "breathing";
            breathingPattern: {
                inhale: number;
                exhale: number;
                hold?: number | undefined;
            };
            text?: string | undefined;
            cycles?: number | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }>, z.ZodObject<{
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"capture">;
            id: z.ZodOptional<z.ZodString>;
            createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            text: z.ZodString;
            placeholder: z.ZodOptional<z.ZodString>;
            behaviorId: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            text: string;
            mode: "capture";
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorId?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            placeholder?: string | undefined;
        }, {
            text: string;
            mode: "capture";
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorId?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            placeholder?: string | undefined;
        }>, z.ZodObject<{
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"notifySupport">;
            groupId: z.ZodString;
            text: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            text: string;
            mode: "notifySupport";
            groupId: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, {
            text: string;
            mode: "notifySupport";
            groupId: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }>, z.ZodObject<{
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"question">;
            id: z.ZodOptional<z.ZodString>;
            createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            text: z.ZodString;
            answerSpec: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
                type: z.ZodLiteral<"text">;
                suggestedResponses: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            }, "strip", z.ZodTypeAny, {
                type: "text";
                suggestedResponses?: string[] | undefined;
            }, {
                type: "text";
                suggestedResponses?: string[] | undefined;
            }>, z.ZodObject<{
                type: z.ZodLiteral<"choice">;
                options: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    label: z.ZodString;
                }, "strip", z.ZodTypeAny, {
                    id: string;
                    label: string;
                }, {
                    id: string;
                    label: string;
                }>, "many">;
            }, "strip", z.ZodTypeAny, {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "choice";
            }, {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "choice";
            }>, z.ZodObject<{
                type: z.ZodLiteral<"multiChoice">;
                options: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    label: z.ZodString;
                }, "strip", z.ZodTypeAny, {
                    id: string;
                    label: string;
                }, {
                    id: string;
                    label: string;
                }>, "many">;
            }, "strip", z.ZodTypeAny, {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "multiChoice";
            }, {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "multiChoice";
            }>, z.ZodObject<{
                type: z.ZodLiteral<"slider1To10">;
                sliderConfig: z.ZodDefault<z.ZodObject<{
                    minLabel: z.ZodOptional<z.ZodString>;
                    maxLabel: z.ZodOptional<z.ZodString>;
                }, "strip", z.ZodTypeAny, {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                }, {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                type: "slider1To10";
                sliderConfig: {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                };
            }, {
                type: "slider1To10";
                sliderConfig?: {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                } | undefined;
            }>]>;
        }, "strip", z.ZodTypeAny, {
            text: string;
            mode: "question";
            answerSpec: {
                type: "text";
                suggestedResponses?: string[] | undefined;
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "choice";
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "multiChoice";
            } | {
                type: "slider1To10";
                sliderConfig: {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                };
            };
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, {
            text: string;
            mode: "question";
            answerSpec: {
                type: "text";
                suggestedResponses?: string[] | undefined;
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "choice";
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "multiChoice";
            } | {
                type: "slider1To10";
                sliderConfig?: {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                } | undefined;
            };
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }>, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"media">;
            media: z.ZodArray<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>, "many">;
        }, "strip", z.ZodTypeAny, {
            mode: "media";
            media: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }[];
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, {
            mode: "media";
            media: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }[];
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }>, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"audio">;
            audio: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            generationJobId: z.ZodOptional<z.ZodString>;
            autoplay: z.ZodOptional<z.ZodBoolean>;
            loopCount: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            mode: "audio";
            audio?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            generationJobId?: string | undefined;
            autoplay?: boolean | undefined;
            loopCount?: number | undefined;
        }, {
            mode: "audio";
            audio?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            generationJobId?: string | undefined;
            autoplay?: boolean | undefined;
            loopCount?: number | undefined;
        }>, z.ZodObject<{
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"affirmation">;
            text: z.ZodDefault<z.ZodString>;
            affirmationText: z.ZodString;
            repeatCount: z.ZodDefault<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            text: string;
            mode: "affirmation";
            affirmationText: string;
            repeatCount: number;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, {
            mode: "affirmation";
            affirmationText: string;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            repeatCount?: number | undefined;
        }>, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"pedometer">;
            targetSteps: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            mode: "pedometer";
            targetSteps: number;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, {
            mode: "pedometer";
            targetSteps: number;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }>, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"phoneCall">;
            contactName: z.ZodString;
            phoneNumber: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            mode: "phoneCall";
            contactName: string;
            phoneNumber: string;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, {
            mode: "phoneCall";
            contactName: string;
            phoneNumber: string;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }>, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"zara">;
            direction: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            mode: "zara";
            text?: string | undefined;
            direction?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, {
            mode: "zara";
            text?: string | undefined;
            direction?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }>]>, {
            text: string;
            mode: "affirmation";
            affirmationText: string;
            repeatCount: number;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "audio";
            audio?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            generationJobId?: string | undefined;
            autoplay?: boolean | undefined;
            loopCount?: number | undefined;
        } | {
            mode: "breathing";
            breathingPattern: {
                inhale: number;
                exhale: number;
                hold?: number | undefined;
            };
            text?: string | undefined;
            cycles?: number | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "capture";
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorId?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            placeholder?: string | undefined;
        } | {
            text: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            mode?: "default" | undefined;
            durationSeconds?: number | undefined;
            requiresPhotoVerification?: boolean | undefined;
        } | {
            mode: "media";
            media: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }[];
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "pedometer";
            targetSteps: number;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "notifySupport";
            groupId: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "phoneCall";
            contactName: string;
            phoneNumber: string;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "question";
            answerSpec: {
                type: "text";
                suggestedResponses?: string[] | undefined;
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "choice";
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "multiChoice";
            } | {
                type: "slider1To10";
                sliderConfig: {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                };
            };
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "zara";
            text?: string | undefined;
            direction?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, unknown>, "many">;
        tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        isMultiStep: z.ZodOptional<z.ZodBoolean>;
        autoplay: z.ZodOptional<z.ZodBoolean>;
        indications: z.ZodOptional<z.ZodObject<{
            behaviors: z.ZodOptional<z.ZodArray<z.ZodObject<{
                behaviorId: z.ZodString;
                behaviorName: z.ZodString;
                weight: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }, {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }>, "many">>;
            behaviorTopics: z.ZodOptional<z.ZodArray<z.ZodObject<{
                behaviorTopicId: z.ZodString;
                weight: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                weight: number;
                behaviorTopicId: string;
            }, {
                weight: number;
                behaviorTopicId: string;
            }>, "many">>;
            tags: z.ZodOptional<z.ZodArray<z.ZodObject<{
                tagGroupName: z.ZodString;
                optionLabels: z.ZodArray<z.ZodString, "many">;
                weight: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }, {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }>, "many">>;
        }, "strip", z.ZodTypeAny, {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        }, {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        }>>;
        contraindications: z.ZodOptional<z.ZodObject<{
            behaviors: z.ZodOptional<z.ZodArray<z.ZodObject<{
                behaviorId: z.ZodString;
                behaviorName: z.ZodString;
                weight: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }, {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }>, "many">>;
            behaviorTopics: z.ZodOptional<z.ZodArray<z.ZodObject<{
                behaviorTopicId: z.ZodString;
                weight: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                weight: number;
                behaviorTopicId: string;
            }, {
                weight: number;
                behaviorTopicId: string;
            }>, "many">>;
            tags: z.ZodOptional<z.ZodArray<z.ZodObject<{
                tagGroupName: z.ZodString;
                optionLabels: z.ZodArray<z.ZodString, "many">;
                weight: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }, {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }>, "many">>;
        }, "strip", z.ZodTypeAny, {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        }, {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        }>>;
        completionTrigger: z.ZodOptional<z.ZodEnum<["device-restart"]>>;
        effectiveness: z.ZodOptional<z.ZodEnum<["low", "medium", "high"]>>;
        timeToComplete: z.ZodOptional<z.ZodEnum<["quick", "medium", "long"]>>;
        effort: z.ZodOptional<z.ZodEnum<["low", "medium", "high"]>>;
        worksAnywhere: z.ZodOptional<z.ZodBoolean>;
        presumesState: z.ZodOptional<z.ZodString>;
        excludeModes: z.ZodOptional<z.ZodArray<z.ZodEnum<["voice", "text"]>, "many">>;
        aiConfiguration: z.ZodOptional<z.ZodObject<{
            defaultConversationMode: z.ZodOptional<z.ZodEnum<["voice", "text"]>>;
            goal: z.ZodString;
            prompt: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            goal: string;
            defaultConversationMode?: "text" | "voice" | undefined;
            prompt?: string | undefined;
        }, {
            goal: string;
            defaultConversationMode?: "text" | "voice" | undefined;
            prompt?: string | undefined;
        }>>;
        generationStatus: z.ZodOptional<z.ZodEnum<["pending", "processing", "completed", "failed"]>>;
        generationError: z.ZodOptional<z.ZodString>;
        generationProvider: z.ZodOptional<z.ZodString>;
        generationProviderJobId: z.ZodOptional<z.ZodString>;
        generationPrompt: z.ZodOptional<z.ZodString>;
        generationVoice: z.ZodOptional<z.ZodNullable<z.ZodEnum<["m", "f"]>>>;
        collectionTemplateIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        sourceRefPath: z.ZodOptional<z.ZodString>;
        keptAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        createdAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
        updatedAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
    }, "strip", z.ZodTypeAny, {
        createdAt: import("../../types").Timestamp;
        updatedAt: import("../../types").Timestamp;
        steps: ({
            text: string;
            mode: "affirmation";
            affirmationText: string;
            repeatCount: number;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "audio";
            audio?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            generationJobId?: string | undefined;
            autoplay?: boolean | undefined;
            loopCount?: number | undefined;
        } | {
            mode: "breathing";
            breathingPattern: {
                inhale: number;
                exhale: number;
                hold?: number | undefined;
            };
            text?: string | undefined;
            cycles?: number | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "capture";
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorId?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            placeholder?: string | undefined;
        } | {
            text: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            mode?: "default" | undefined;
            durationSeconds?: number | undefined;
            requiresPhotoVerification?: boolean | undefined;
        } | {
            mode: "media";
            media: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }[];
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "pedometer";
            targetSteps: number;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "notifySupport";
            groupId: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "phoneCall";
            contactName: string;
            phoneNumber: string;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "question";
            answerSpec: {
                type: "text";
                suggestedResponses?: string[] | undefined;
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "choice";
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "multiChoice";
            } | {
                type: "slider1To10";
                sliderConfig: {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                };
            };
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "zara";
            text?: string | undefined;
            direction?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        })[];
        id?: string | undefined;
        title?: string | undefined;
        description?: string | undefined;
        tags?: string[] | undefined;
        autoplay?: boolean | undefined;
        links?: {
            url: string;
            title?: string | undefined;
            imageUrl?: string | undefined;
            domain?: string | undefined;
        }[] | undefined;
        notes?: {
            text: string;
        }[] | undefined;
        aiInstructions?: string | undefined;
        understanding?: {
            updatedAt?: import("../../types").Timestamp | undefined;
            note?: string | undefined;
            satisfies?: ("relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus")[] | undefined;
            avoidWhen?: string | undefined;
        } | undefined;
        createdByUid?: string | undefined;
        recommended?: boolean | undefined;
        phase?: "shift" | "regulate" | "reengage" | undefined;
        modality?: "move" | "still" | "sense" | "reflect" | "connect" | "environment" | undefined;
        isMultiStep?: boolean | undefined;
        indications?: {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        } | undefined;
        contraindications?: {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        } | undefined;
        completionTrigger?: "device-restart" | undefined;
        effectiveness?: "medium" | "low" | "high" | undefined;
        timeToComplete?: "medium" | "long" | "quick" | undefined;
        effort?: "medium" | "low" | "high" | undefined;
        worksAnywhere?: boolean | undefined;
        presumesState?: string | undefined;
        excludeModes?: ("text" | "voice")[] | undefined;
        aiConfiguration?: {
            goal: string;
            defaultConversationMode?: "text" | "voice" | undefined;
            prompt?: string | undefined;
        } | undefined;
        generationStatus?: "pending" | "completed" | "failed" | "processing" | undefined;
        generationError?: string | undefined;
        generationProvider?: string | undefined;
        generationProviderJobId?: string | undefined;
        generationPrompt?: string | undefined;
        generationVoice?: "m" | "f" | null | undefined;
        collectionTemplateIds?: string[] | undefined;
        sourceRefPath?: string | undefined;
        keptAt?: import("../../types").Timestamp | undefined;
    }, {
        createdAt: import("../../types").Timestamp;
        updatedAt: import("../../types").Timestamp;
        steps: unknown[];
        id?: string | undefined;
        title?: string | undefined;
        description?: string | undefined;
        tags?: string[] | undefined;
        autoplay?: boolean | undefined;
        links?: {
            url: string;
            title?: string | undefined;
            imageUrl?: string | undefined;
            domain?: string | undefined;
        }[] | undefined;
        notes?: {
            text: string;
        }[] | undefined;
        aiInstructions?: string | undefined;
        understanding?: {
            updatedAt?: import("../../types").Timestamp | undefined;
            note?: string | undefined;
            satisfies?: ("relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus")[] | undefined;
            avoidWhen?: string | undefined;
        } | undefined;
        createdByUid?: string | undefined;
        recommended?: boolean | undefined;
        phase?: "shift" | "regulate" | "reengage" | undefined;
        modality?: unknown;
        isMultiStep?: boolean | undefined;
        indications?: {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        } | undefined;
        contraindications?: {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        } | undefined;
        completionTrigger?: "device-restart" | undefined;
        effectiveness?: "medium" | "low" | "high" | undefined;
        timeToComplete?: "medium" | "long" | "quick" | undefined;
        effort?: "medium" | "low" | "high" | undefined;
        worksAnywhere?: boolean | undefined;
        presumesState?: string | undefined;
        excludeModes?: ("text" | "voice")[] | undefined;
        aiConfiguration?: {
            goal: string;
            defaultConversationMode?: "text" | "voice" | undefined;
            prompt?: string | undefined;
        } | undefined;
        generationStatus?: "pending" | "completed" | "failed" | "processing" | undefined;
        generationError?: string | undefined;
        generationProvider?: string | undefined;
        generationProviderJobId?: string | undefined;
        generationPrompt?: string | undefined;
        generationVoice?: "m" | "f" | null | undefined;
        collectionTemplateIds?: string[] | undefined;
        sourceRefPath?: string | undefined;
        keptAt?: import("../../types").Timestamp | undefined;
    }>>;
    currentTacticStepIndex: z.ZodOptional<z.ZodNumber>;
    isDraft: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    showTactics: z.ZodOptional<z.ZodBoolean>;
    summaryData: z.ZodOptional<z.ZodObject<{
        type: z.ZodOptional<z.ZodEnum<["impulse", "general", "onboarding", "recap", "behavior", "dayRecap", "timePlan", "locationPlan", "adjustment"]>>;
        tacticsByTitle: z.ZodRecord<z.ZodString, z.ZodArray<z.ZodAny, "many">>;
        behaviorsByName: z.ZodRecord<z.ZodString, z.ZodArray<z.ZodAny, "many">>;
        outcomeLogs: z.ZodArray<z.ZodAny, "many">;
        plansLogs: z.ZodArray<z.ZodAny, "many">;
        metricLogs: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
        firstMessageLog: z.ZodOptional<z.ZodAny>;
        firstCallLog: z.ZodOptional<z.ZodAny>;
        hasContent: z.ZodBoolean;
    }, "strip", z.ZodTypeAny, {
        tacticsByTitle: Record<string, any[]>;
        behaviorsByName: Record<string, any[]>;
        outcomeLogs: any[];
        plansLogs: any[];
        hasContent: boolean;
        type?: "onboarding" | "behavior" | "impulse" | "general" | "recap" | "dayRecap" | "timePlan" | "locationPlan" | "adjustment" | undefined;
        metricLogs?: any[] | undefined;
        firstMessageLog?: any;
        firstCallLog?: any;
    }, {
        tacticsByTitle: Record<string, any[]>;
        behaviorsByName: Record<string, any[]>;
        outcomeLogs: any[];
        plansLogs: any[];
        hasContent: boolean;
        type?: "onboarding" | "behavior" | "impulse" | "general" | "recap" | "dayRecap" | "timePlan" | "locationPlan" | "adjustment" | undefined;
        metricLogs?: any[] | undefined;
        firstMessageLog?: any;
        firstCallLog?: any;
    }>>;
    behaviorDataTotals: z.ZodOptional<z.ZodArray<z.ZodObject<{
        behaviorId: z.ZodOptional<z.ZodString>;
        behaviorName: z.ZodOptional<z.ZodString>;
        behaviorTrackingUnit: z.ZodOptional<z.ZodString>;
        trackingType: z.ZodOptional<z.ZodEnum<["counter", "timer", "scale", "occurrence"]>>;
        value: z.ZodOptional<z.ZodNumber>;
        formattedValue: z.ZodOptional<z.ZodString>;
        period: z.ZodOptional<z.ZodEnum<["daily", "weekly"]>>;
    }, "strip", z.ZodTypeAny, {
        value?: number | undefined;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        behaviorTrackingUnit?: string | undefined;
        trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
        formattedValue?: string | undefined;
        period?: "daily" | "weekly" | undefined;
    }, {
        value?: number | undefined;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        behaviorTrackingUnit?: string | undefined;
        trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
        formattedValue?: string | undefined;
        period?: "daily" | "weekly" | undefined;
    }>, "many">>;
    seededInstructions: z.ZodOptional<z.ZodString>;
    strategyId: z.ZodOptional<z.ZodString>;
    defaultSystemPrompt: z.ZodOptional<z.ZodString>;
    summary: z.ZodOptional<z.ZodString>;
    aiSummary: z.ZodOptional<z.ZodString>;
    summaryRequestedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    summarizedAt: z.ZodNullable<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    summarizeClaimedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    sweepsOwed: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    reflectRequestedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    debriefAfter: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    followUpPending: z.ZodOptional<z.ZodBoolean>;
    followUpSentAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    debriefCombinedIntoSessionId: z.ZodOptional<z.ZodString>;
    origin: z.ZodOptional<z.ZodEnum<["native", "mac", "ring"]>>;
    source: z.ZodOptional<z.ZodEnum<["adjustment", "morningCheckIn"]>>;
    morningCheckIn: z.ZodOptional<z.ZodObject<{
        deliveredAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
        deliveredAs: z.ZodEnum<["call", "push"]>;
        dateString: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        dateString: string;
        deliveredAt: import("../../types").Timestamp;
        deliveredAs: "push" | "call";
    }, {
        dateString: string;
        deliveredAt: import("../../types").Timestamp;
        deliveredAs: "push" | "call";
    }>>;
    timeUnspecified: z.ZodOptional<z.ZodBoolean>;
    triggerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    agentConnectedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    sharingMessage: z.ZodOptional<z.ZodString>;
    sharedWithUserIds: z.ZodArray<z.ZodString, "many">;
    sharedWithSupportGroups: z.ZodArray<z.ZodType<import("../..").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../..").DocumentReferenceLike<unknown>>, "many">;
    openAfter: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    firstOpenedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    lastReadAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    unreadSince: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    lastMessageAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    lastMessagePreview: z.ZodOptional<z.ZodString>;
    hiddenFromHomeAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    responseStartedProcessingAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    responseRequestId: z.ZodOptional<z.ZodString>;
    responseError: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    planStartedProcessingAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    startedPlanIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    completedPlanIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    activeCallLogId: z.ZodOptional<z.ZodString>;
    supportMessageId: z.ZodOptional<z.ZodString>;
    coachGuidanceItems: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        text: z.ZodString;
        sentAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        text: string;
        sentAt: import("../../types").Timestamp;
    }, {
        id: string;
        text: string;
        sentAt: import("../../types").Timestamp;
    }>, "many">>;
    liveCallContextUpdates: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        text: z.ZodString;
        createdAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
        respond: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        createdAt: import("../../types").Timestamp;
        text: string;
        respond?: boolean | undefined;
    }, {
        id: string;
        createdAt: import("../../types").Timestamp;
        text: string;
        respond?: boolean | undefined;
    }>, "many">>;
    tags: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodString, "many">>>;
    aiFinalizedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    closeDecidedBy: z.ZodOptional<z.ZodEnum<["ai", "reviewer"]>>;
    startedDeletingAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    deletingError: z.ZodOptional<z.ZodString>;
} & {
    type: z.ZodLiteral<"recap">;
    recapMode: z.ZodOptional<z.ZodDefault<z.ZodEnum<["daily", "weekly"]>>>;
    completedAt: z.ZodOptional<z.ZodNullable<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>>;
    recapPromptNotifiedAt: z.ZodOptional<z.ZodNullable<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>>;
    pendingTaskResolution: z.ZodOptional<z.ZodBoolean>;
    recapQuestionId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    recapQuestionSource: z.ZodOptional<z.ZodEnum<["sequence", "baseline", "milestone", "streak-progress", "trend", "graph"]>>;
    recapQuestionTaskId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    focusBehaviorId: z.ZodOptional<z.ZodString>;
    focusBehaviorName: z.ZodOptional<z.ZodString>;
    focusBehaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    focusBehaviorNames: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    recapStreakContextByBehaviorId: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        behaviorName: z.ZodString;
        /** Days the current streak spans, inclusive of the just-confirmed day. */
        streakDays: z.ZodNumber;
        currentStreakStartDate: z.ZodOptional<z.ZodString>;
        lastAchievedRungLabel: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        behaviorName: string;
        streakDays: number;
        currentStreakStartDate?: string | undefined;
        lastAchievedRungLabel?: string | undefined;
    }, {
        behaviorName: string;
        streakDays: number;
        currentStreakStartDate?: string | undefined;
        lastAchievedRungLabel?: string | undefined;
    }>>>;
    recapDayFacts: z.ZodOptional<z.ZodArray<z.ZodObject<{
        behaviorId: z.ZodString;
        behaviorName: z.ZodString;
        /**
         * How much this behavior matters to this user (0..1), snapshotted at
         * fact-build time via effectiveBehaviorSalience (explicit importance
         * override, else derived struggle weight). The facts block orders and
         * headlines by it: a modest event on the behavior that owns the user's
         * struggle outranks a bigger structural event on a side experiment.
         */
        salience: z.ZodOptional<z.ZodNumber>;
        /** How today's logged total compared to this behavior's goal. */
        goalStatus: z.ZodEnum<["met", "missed", "no_goal", "unknown"]>;
        event: z.ZodEnum<["relapse", "slip", "relapse_aftermath", "over_goal", "milestone", "streak_continues", "none"]>;
        /**
         * For "relapse" / "slip" / "relapse_aftermath": length (days) of the run
         * that broke.
         * For "streak_continues" / "milestone": current run length including today.
         */
        streakDays: z.ZodOptional<z.ZodNumber>;
        /** Start date of the (broken or ongoing) run, when known. */
        streakStartDate: z.ZodOptional<z.ZodString>;
        /**
         * For "relapse_aftermath": how many days into the current slip the user is
         * (consecutive misses ending today, inclusive), so the arc reads in human
         * terms ("day 2 of the slip").
         */
        daysIntoRelapse: z.ZodOptional<z.ZodNumber>;
        /**
         * For "relapse_aftermath": the date the current slip began — i.e. the day the
         * streak actually broke. `daysIntoRelapse` alone can't be turned back into a
         * date (a frozen, un-recapped day inside the slip isn't counted), so the
         * recap needs this to place the break in time rather than implying it
         * happened on the recap day.
         */
        relapseStartDate: z.ZodOptional<z.ZodString>;
        /** For "milestone": the rung label reached today (e.g. "7 days"). */
        milestoneLabel: z.ZodOptional<z.ZodString>;
        /**
         * For "over_goal": consecutive missed days ending today, inclusive. A missed
         * recap (UNSPECIFIED_FOR_DAY) is skipped, as in the streak logic.
         */
        daysOverGoal: z.ZodOptional<z.ZodNumber>;
        /**
         * For "over_goal": today's measured amount over their average on the days
         * before it (the 14 with a goal comparison). Absent when there is no history
         * to compare with.
         */
        amountVsUsual: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        behaviorId: string;
        behaviorName: string;
        event: "relapse" | "none" | "slip" | "milestone" | "relapse_aftermath" | "over_goal" | "streak_continues";
        goalStatus: "unknown" | "missed" | "met" | "no_goal";
        salience?: number | undefined;
        streakDays?: number | undefined;
        streakStartDate?: string | undefined;
        daysIntoRelapse?: number | undefined;
        relapseStartDate?: string | undefined;
        milestoneLabel?: string | undefined;
        daysOverGoal?: number | undefined;
        amountVsUsual?: number | undefined;
    }, {
        behaviorId: string;
        behaviorName: string;
        event: "relapse" | "none" | "slip" | "milestone" | "relapse_aftermath" | "over_goal" | "streak_continues";
        goalStatus: "unknown" | "missed" | "met" | "no_goal";
        salience?: number | undefined;
        streakDays?: number | undefined;
        streakStartDate?: string | undefined;
        daysIntoRelapse?: number | undefined;
        relapseStartDate?: string | undefined;
        milestoneLabel?: string | undefined;
        daysOverGoal?: number | undefined;
        amountVsUsual?: number | undefined;
    }>, "many">>;
    recapMoments: z.ZodOptional<z.ZodArray<z.ZodObject<{
        logId: z.ZodString;
        behaviorId: z.ZodString;
        behaviorName: z.ZodString;
        /** When it started (the log's timestamp). */
        startedAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
        /** The start, user-local, "HH:mm", for the prompt. */
        localTime: z.ZodString;
        /** The amount as the app shows it ("1h15m"). */
        amount: z.ZodOptional<z.ZodString>;
        impulseSessionId: z.ZodNullable<z.ZodString>;
        reflection: z.ZodEnum<["reflected", "unreflected", "none"]>;
        remarkable: z.ZodArray<z.ZodEnum<["ended_streak", "late_night", "long_stretch", "high_salience"]>, "many">;
        /** Set by debriefMoment once the user has talked it through in the recap. */
        debriefedAt: z.ZodOptional<z.ZodNullable<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>>;
    }, "strip", z.ZodTypeAny, {
        startedAt: import("../../types").Timestamp;
        behaviorId: string;
        behaviorName: string;
        logId: string;
        localTime: string;
        impulseSessionId: string | null;
        reflection: "none" | "reflected" | "unreflected";
        remarkable: ("ended_streak" | "late_night" | "long_stretch" | "high_salience")[];
        amount?: string | undefined;
        debriefedAt?: import("../../types").Timestamp | null | undefined;
    }, {
        startedAt: import("../../types").Timestamp;
        behaviorId: string;
        behaviorName: string;
        logId: string;
        localTime: string;
        impulseSessionId: string | null;
        reflection: "none" | "reflected" | "unreflected";
        remarkable: ("ended_streak" | "late_night" | "long_stretch" | "high_salience")[];
        amount?: string | undefined;
        debriefedAt?: import("../../types").Timestamp | null | undefined;
    }>, "many">>;
    recapGap: z.ZodOptional<z.ZodObject<{
        /** The latest recapped day before the first open day. */
        lastRecappedDate: z.ZodOptional<z.ZodString>;
        /** Contiguous runs of open days across the listed behaviors, oldest first. */
        ranges: z.ZodArray<z.ZodObject<{
            startDate: z.ZodString;
            endDate: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            startDate: string;
            endDate: string;
        }, {
            startDate: string;
            endDate: string;
        }>, "many">;
        dayCount: z.ZodNumber;
        /** Most salient first. */
        behaviors: z.ZodArray<z.ZodObject<{
            behaviorId: z.ZodString;
            behaviorName: z.ZodString;
            /** The un-recapped days still open for this behavior, oldest first. */
            openDates: z.ZodArray<z.ZodString, "many">;
            /** The current streak through the recap day, before the gap is settled. */
            streakDays: z.ZodNumber;
            /** What the user said, once recorded. Absent = still to ask. */
            answer: z.ZodOptional<z.ZodEnum<["clean", "slipped", "not_sure"]>>;
            answeredAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        }, "strip", z.ZodTypeAny, {
            behaviorId: string;
            behaviorName: string;
            streakDays: number;
            openDates: string[];
            answeredAt?: import("../../types").Timestamp | undefined;
            answer?: "clean" | "slipped" | "not_sure" | undefined;
        }, {
            behaviorId: string;
            behaviorName: string;
            streakDays: number;
            openDates: string[];
            answeredAt?: import("../../types").Timestamp | undefined;
            answer?: "clean" | "slipped" | "not_sure" | undefined;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        dayCount: number;
        behaviors: {
            behaviorId: string;
            behaviorName: string;
            streakDays: number;
            openDates: string[];
            answeredAt?: import("../../types").Timestamp | undefined;
            answer?: "clean" | "slipped" | "not_sure" | undefined;
        }[];
        ranges: {
            startDate: string;
            endDate: string;
        }[];
        lastRecappedDate?: string | undefined;
    }, {
        dayCount: number;
        behaviors: {
            behaviorId: string;
            behaviorName: string;
            streakDays: number;
            openDates: string[];
            answeredAt?: import("../../types").Timestamp | undefined;
            answer?: "clean" | "slipped" | "not_sure" | undefined;
        }[];
        ranges: {
            startDate: string;
            endDate: string;
        }[];
        lastRecappedDate?: string | undefined;
    }>>;
    recapSelectedQuestion: z.ZodOptional<z.ZodObject<{
        questionId: z.ZodString;
        question: z.ZodString;
        metaInstructions: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        question: string;
        questionId: string;
        metaInstructions: string;
    }, {
        question: string;
        questionId: string;
        metaInstructions: string;
    }>>;
    recapReconciledAt: z.ZodOptional<z.ZodNullable<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>>;
    recapPresentableProposalLogIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    recapUserRaisedIdeas: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    weeklyReviewVersion: z.ZodOptional<z.ZodNumber>;
    weeklyReviewKind: z.ZodOptional<z.ZodEnum<["early", "weekly"]>>;
    weeklyReviewResumedFromSessionId: z.ZodOptional<z.ZodString>;
    recapReviewedBehaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "recap";
    date: import("../../types").Timestamp;
    userId: string;
    dateString: string;
    title: string;
    mode: "text" | "voice";
    sharedWithUserIds: string[];
    isDraft: boolean;
    summarizedAt: import("../../types").Timestamp | null;
    sharedWithSupportGroups: import("../..").DocumentReferenceLike<unknown>[];
    id?: string | undefined;
    createdAt?: import("../../types").Timestamp | undefined;
    updatedAt?: import("../../types").Timestamp | undefined;
    source?: "morningCheckIn" | "adjustment" | undefined;
    behaviorIds?: string[] | undefined;
    tags?: Record<string, string[]> | undefined;
    morningCheckIn?: {
        dateString: string;
        deliveredAt: import("../../types").Timestamp;
        deliveredAs: "push" | "call";
    } | undefined;
    agentConnectedAt?: import("../../types").Timestamp | undefined;
    summary?: string | undefined;
    startedDeletingAt?: import("../../types").Timestamp | undefined;
    triggerId?: string | null | undefined;
    completedAt?: import("../../types").Timestamp | null | undefined;
    strategyId?: string | undefined;
    momentId?: string | undefined;
    origin?: "native" | "mac" | "ring" | undefined;
    voiceEnabled?: boolean | undefined;
    currentTactic?: {
        createdAt: import("../../types").Timestamp;
        updatedAt: import("../../types").Timestamp;
        steps: ({
            text: string;
            mode: "affirmation";
            affirmationText: string;
            repeatCount: number;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "audio";
            audio?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            generationJobId?: string | undefined;
            autoplay?: boolean | undefined;
            loopCount?: number | undefined;
        } | {
            mode: "breathing";
            breathingPattern: {
                inhale: number;
                exhale: number;
                hold?: number | undefined;
            };
            text?: string | undefined;
            cycles?: number | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "capture";
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorId?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            placeholder?: string | undefined;
        } | {
            text: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            mode?: "default" | undefined;
            durationSeconds?: number | undefined;
            requiresPhotoVerification?: boolean | undefined;
        } | {
            mode: "media";
            media: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }[];
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "pedometer";
            targetSteps: number;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "notifySupport";
            groupId: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "phoneCall";
            contactName: string;
            phoneNumber: string;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "question";
            answerSpec: {
                type: "text";
                suggestedResponses?: string[] | undefined;
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "choice";
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "multiChoice";
            } | {
                type: "slider1To10";
                sliderConfig: {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                };
            };
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "zara";
            text?: string | undefined;
            direction?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        })[];
        id?: string | undefined;
        title?: string | undefined;
        description?: string | undefined;
        tags?: string[] | undefined;
        autoplay?: boolean | undefined;
        links?: {
            url: string;
            title?: string | undefined;
            imageUrl?: string | undefined;
            domain?: string | undefined;
        }[] | undefined;
        notes?: {
            text: string;
        }[] | undefined;
        aiInstructions?: string | undefined;
        understanding?: {
            updatedAt?: import("../../types").Timestamp | undefined;
            note?: string | undefined;
            satisfies?: ("relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus")[] | undefined;
            avoidWhen?: string | undefined;
        } | undefined;
        createdByUid?: string | undefined;
        recommended?: boolean | undefined;
        phase?: "shift" | "regulate" | "reengage" | undefined;
        modality?: "move" | "still" | "sense" | "reflect" | "connect" | "environment" | undefined;
        isMultiStep?: boolean | undefined;
        indications?: {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        } | undefined;
        contraindications?: {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        } | undefined;
        completionTrigger?: "device-restart" | undefined;
        effectiveness?: "medium" | "low" | "high" | undefined;
        timeToComplete?: "medium" | "long" | "quick" | undefined;
        effort?: "medium" | "low" | "high" | undefined;
        worksAnywhere?: boolean | undefined;
        presumesState?: string | undefined;
        excludeModes?: ("text" | "voice")[] | undefined;
        aiConfiguration?: {
            goal: string;
            defaultConversationMode?: "text" | "voice" | undefined;
            prompt?: string | undefined;
        } | undefined;
        generationStatus?: "pending" | "completed" | "failed" | "processing" | undefined;
        generationError?: string | undefined;
        generationProvider?: string | undefined;
        generationProviderJobId?: string | undefined;
        generationPrompt?: string | undefined;
        generationVoice?: "m" | "f" | null | undefined;
        collectionTemplateIds?: string[] | undefined;
        sourceRefPath?: string | undefined;
        keptAt?: import("../../types").Timestamp | undefined;
    } | undefined;
    currentTacticStepIndex?: number | undefined;
    showTactics?: boolean | undefined;
    summaryData?: {
        tacticsByTitle: Record<string, any[]>;
        behaviorsByName: Record<string, any[]>;
        outcomeLogs: any[];
        plansLogs: any[];
        hasContent: boolean;
        type?: "onboarding" | "behavior" | "impulse" | "general" | "recap" | "dayRecap" | "timePlan" | "locationPlan" | "adjustment" | undefined;
        metricLogs?: any[] | undefined;
        firstMessageLog?: any;
        firstCallLog?: any;
    } | undefined;
    behaviorDataTotals?: {
        value?: number | undefined;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        behaviorTrackingUnit?: string | undefined;
        trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
        formattedValue?: string | undefined;
        period?: "daily" | "weekly" | undefined;
    }[] | undefined;
    seededInstructions?: string | undefined;
    defaultSystemPrompt?: string | undefined;
    aiSummary?: string | undefined;
    summaryRequestedAt?: import("../../types").Timestamp | undefined;
    summarizeClaimedAt?: import("../../types").Timestamp | undefined;
    sweepsOwed?: string[] | undefined;
    reflectRequestedAt?: import("../../types").Timestamp | undefined;
    debriefAfter?: import("../../types").Timestamp | undefined;
    followUpPending?: boolean | undefined;
    followUpSentAt?: import("../../types").Timestamp | undefined;
    debriefCombinedIntoSessionId?: string | undefined;
    timeUnspecified?: boolean | undefined;
    sharingMessage?: string | undefined;
    openAfter?: import("../../types").Timestamp | undefined;
    firstOpenedAt?: import("../../types").Timestamp | undefined;
    lastReadAt?: import("../../types").Timestamp | undefined;
    unreadSince?: import("../../types").Timestamp | undefined;
    lastMessageAt?: import("../../types").Timestamp | undefined;
    lastMessagePreview?: string | undefined;
    hiddenFromHomeAt?: import("../../types").Timestamp | undefined;
    responseStartedProcessingAt?: import("../../types").Timestamp | undefined;
    responseRequestId?: string | undefined;
    responseError?: string | null | undefined;
    planStartedProcessingAt?: import("../../types").Timestamp | undefined;
    startedPlanIds?: string[] | undefined;
    completedPlanIds?: string[] | undefined;
    activeCallLogId?: string | undefined;
    supportMessageId?: string | undefined;
    coachGuidanceItems?: {
        id: string;
        text: string;
        sentAt: import("../../types").Timestamp;
    }[] | undefined;
    liveCallContextUpdates?: {
        id: string;
        createdAt: import("../../types").Timestamp;
        text: string;
        respond?: boolean | undefined;
    }[] | undefined;
    aiFinalizedAt?: import("../../types").Timestamp | undefined;
    closeDecidedBy?: "ai" | "reviewer" | undefined;
    deletingError?: string | undefined;
    recapMode?: "daily" | "weekly" | undefined;
    recapPromptNotifiedAt?: import("../../types").Timestamp | null | undefined;
    pendingTaskResolution?: boolean | undefined;
    recapQuestionId?: string | null | undefined;
    recapQuestionSource?: "trend" | "baseline" | "milestone" | "sequence" | "streak-progress" | "graph" | undefined;
    recapQuestionTaskId?: string | null | undefined;
    focusBehaviorId?: string | undefined;
    focusBehaviorName?: string | undefined;
    focusBehaviorIds?: string[] | undefined;
    focusBehaviorNames?: string[] | undefined;
    recapStreakContextByBehaviorId?: Record<string, {
        behaviorName: string;
        streakDays: number;
        currentStreakStartDate?: string | undefined;
        lastAchievedRungLabel?: string | undefined;
    }> | undefined;
    recapDayFacts?: {
        behaviorId: string;
        behaviorName: string;
        event: "relapse" | "none" | "slip" | "milestone" | "relapse_aftermath" | "over_goal" | "streak_continues";
        goalStatus: "unknown" | "missed" | "met" | "no_goal";
        salience?: number | undefined;
        streakDays?: number | undefined;
        streakStartDate?: string | undefined;
        daysIntoRelapse?: number | undefined;
        relapseStartDate?: string | undefined;
        milestoneLabel?: string | undefined;
        daysOverGoal?: number | undefined;
        amountVsUsual?: number | undefined;
    }[] | undefined;
    recapMoments?: {
        startedAt: import("../../types").Timestamp;
        behaviorId: string;
        behaviorName: string;
        logId: string;
        localTime: string;
        impulseSessionId: string | null;
        reflection: "none" | "reflected" | "unreflected";
        remarkable: ("ended_streak" | "late_night" | "long_stretch" | "high_salience")[];
        amount?: string | undefined;
        debriefedAt?: import("../../types").Timestamp | null | undefined;
    }[] | undefined;
    recapGap?: {
        dayCount: number;
        behaviors: {
            behaviorId: string;
            behaviorName: string;
            streakDays: number;
            openDates: string[];
            answeredAt?: import("../../types").Timestamp | undefined;
            answer?: "clean" | "slipped" | "not_sure" | undefined;
        }[];
        ranges: {
            startDate: string;
            endDate: string;
        }[];
        lastRecappedDate?: string | undefined;
    } | undefined;
    recapSelectedQuestion?: {
        question: string;
        questionId: string;
        metaInstructions: string;
    } | undefined;
    recapReconciledAt?: import("../../types").Timestamp | null | undefined;
    recapPresentableProposalLogIds?: string[] | undefined;
    recapUserRaisedIdeas?: string[] | undefined;
    weeklyReviewVersion?: number | undefined;
    weeklyReviewKind?: "weekly" | "early" | undefined;
    weeklyReviewResumedFromSessionId?: string | undefined;
    recapReviewedBehaviorIds?: string[] | undefined;
}, {
    type: "recap";
    date: import("../../types").Timestamp;
    userId: string;
    dateString: string;
    title: string;
    sharedWithUserIds: string[];
    summarizedAt: import("../../types").Timestamp | null;
    sharedWithSupportGroups: import("../..").DocumentReferenceLike<unknown>[];
    id?: string | undefined;
    createdAt?: import("../../types").Timestamp | undefined;
    updatedAt?: import("../../types").Timestamp | undefined;
    source?: "morningCheckIn" | "adjustment" | undefined;
    behaviorIds?: string[] | undefined;
    tags?: Record<string, string[]> | undefined;
    mode?: "text" | "voice" | undefined;
    morningCheckIn?: {
        dateString: string;
        deliveredAt: import("../../types").Timestamp;
        deliveredAs: "push" | "call";
    } | undefined;
    agentConnectedAt?: import("../../types").Timestamp | undefined;
    summary?: string | undefined;
    startedDeletingAt?: import("../../types").Timestamp | undefined;
    triggerId?: string | null | undefined;
    completedAt?: import("../../types").Timestamp | null | undefined;
    strategyId?: string | undefined;
    momentId?: string | undefined;
    origin?: "native" | "mac" | "ring" | undefined;
    voiceEnabled?: boolean | undefined;
    currentTactic?: {
        createdAt: import("../../types").Timestamp;
        updatedAt: import("../../types").Timestamp;
        steps: unknown[];
        id?: string | undefined;
        title?: string | undefined;
        description?: string | undefined;
        tags?: string[] | undefined;
        autoplay?: boolean | undefined;
        links?: {
            url: string;
            title?: string | undefined;
            imageUrl?: string | undefined;
            domain?: string | undefined;
        }[] | undefined;
        notes?: {
            text: string;
        }[] | undefined;
        aiInstructions?: string | undefined;
        understanding?: {
            updatedAt?: import("../../types").Timestamp | undefined;
            note?: string | undefined;
            satisfies?: ("relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus")[] | undefined;
            avoidWhen?: string | undefined;
        } | undefined;
        createdByUid?: string | undefined;
        recommended?: boolean | undefined;
        phase?: "shift" | "regulate" | "reengage" | undefined;
        modality?: unknown;
        isMultiStep?: boolean | undefined;
        indications?: {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        } | undefined;
        contraindications?: {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        } | undefined;
        completionTrigger?: "device-restart" | undefined;
        effectiveness?: "medium" | "low" | "high" | undefined;
        timeToComplete?: "medium" | "long" | "quick" | undefined;
        effort?: "medium" | "low" | "high" | undefined;
        worksAnywhere?: boolean | undefined;
        presumesState?: string | undefined;
        excludeModes?: ("text" | "voice")[] | undefined;
        aiConfiguration?: {
            goal: string;
            defaultConversationMode?: "text" | "voice" | undefined;
            prompt?: string | undefined;
        } | undefined;
        generationStatus?: "pending" | "completed" | "failed" | "processing" | undefined;
        generationError?: string | undefined;
        generationProvider?: string | undefined;
        generationProviderJobId?: string | undefined;
        generationPrompt?: string | undefined;
        generationVoice?: "m" | "f" | null | undefined;
        collectionTemplateIds?: string[] | undefined;
        sourceRefPath?: string | undefined;
        keptAt?: import("../../types").Timestamp | undefined;
    } | undefined;
    currentTacticStepIndex?: number | undefined;
    isDraft?: boolean | undefined;
    showTactics?: boolean | undefined;
    summaryData?: {
        tacticsByTitle: Record<string, any[]>;
        behaviorsByName: Record<string, any[]>;
        outcomeLogs: any[];
        plansLogs: any[];
        hasContent: boolean;
        type?: "onboarding" | "behavior" | "impulse" | "general" | "recap" | "dayRecap" | "timePlan" | "locationPlan" | "adjustment" | undefined;
        metricLogs?: any[] | undefined;
        firstMessageLog?: any;
        firstCallLog?: any;
    } | undefined;
    behaviorDataTotals?: {
        value?: number | undefined;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        behaviorTrackingUnit?: string | undefined;
        trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
        formattedValue?: string | undefined;
        period?: "daily" | "weekly" | undefined;
    }[] | undefined;
    seededInstructions?: string | undefined;
    defaultSystemPrompt?: string | undefined;
    aiSummary?: string | undefined;
    summaryRequestedAt?: import("../../types").Timestamp | undefined;
    summarizeClaimedAt?: import("../../types").Timestamp | undefined;
    sweepsOwed?: string[] | undefined;
    reflectRequestedAt?: import("../../types").Timestamp | undefined;
    debriefAfter?: import("../../types").Timestamp | undefined;
    followUpPending?: boolean | undefined;
    followUpSentAt?: import("../../types").Timestamp | undefined;
    debriefCombinedIntoSessionId?: string | undefined;
    timeUnspecified?: boolean | undefined;
    sharingMessage?: string | undefined;
    openAfter?: import("../../types").Timestamp | undefined;
    firstOpenedAt?: import("../../types").Timestamp | undefined;
    lastReadAt?: import("../../types").Timestamp | undefined;
    unreadSince?: import("../../types").Timestamp | undefined;
    lastMessageAt?: import("../../types").Timestamp | undefined;
    lastMessagePreview?: string | undefined;
    hiddenFromHomeAt?: import("../../types").Timestamp | undefined;
    responseStartedProcessingAt?: import("../../types").Timestamp | undefined;
    responseRequestId?: string | undefined;
    responseError?: string | null | undefined;
    planStartedProcessingAt?: import("../../types").Timestamp | undefined;
    startedPlanIds?: string[] | undefined;
    completedPlanIds?: string[] | undefined;
    activeCallLogId?: string | undefined;
    supportMessageId?: string | undefined;
    coachGuidanceItems?: {
        id: string;
        text: string;
        sentAt: import("../../types").Timestamp;
    }[] | undefined;
    liveCallContextUpdates?: {
        id: string;
        createdAt: import("../../types").Timestamp;
        text: string;
        respond?: boolean | undefined;
    }[] | undefined;
    aiFinalizedAt?: import("../../types").Timestamp | undefined;
    closeDecidedBy?: "ai" | "reviewer" | undefined;
    deletingError?: string | undefined;
    recapMode?: "daily" | "weekly" | undefined;
    recapPromptNotifiedAt?: import("../../types").Timestamp | null | undefined;
    pendingTaskResolution?: boolean | undefined;
    recapQuestionId?: string | null | undefined;
    recapQuestionSource?: "trend" | "baseline" | "milestone" | "sequence" | "streak-progress" | "graph" | undefined;
    recapQuestionTaskId?: string | null | undefined;
    focusBehaviorId?: string | undefined;
    focusBehaviorName?: string | undefined;
    focusBehaviorIds?: string[] | undefined;
    focusBehaviorNames?: string[] | undefined;
    recapStreakContextByBehaviorId?: Record<string, {
        behaviorName: string;
        streakDays: number;
        currentStreakStartDate?: string | undefined;
        lastAchievedRungLabel?: string | undefined;
    }> | undefined;
    recapDayFacts?: {
        behaviorId: string;
        behaviorName: string;
        event: "relapse" | "none" | "slip" | "milestone" | "relapse_aftermath" | "over_goal" | "streak_continues";
        goalStatus: "unknown" | "missed" | "met" | "no_goal";
        salience?: number | undefined;
        streakDays?: number | undefined;
        streakStartDate?: string | undefined;
        daysIntoRelapse?: number | undefined;
        relapseStartDate?: string | undefined;
        milestoneLabel?: string | undefined;
        daysOverGoal?: number | undefined;
        amountVsUsual?: number | undefined;
    }[] | undefined;
    recapMoments?: {
        startedAt: import("../../types").Timestamp;
        behaviorId: string;
        behaviorName: string;
        logId: string;
        localTime: string;
        impulseSessionId: string | null;
        reflection: "none" | "reflected" | "unreflected";
        remarkable: ("ended_streak" | "late_night" | "long_stretch" | "high_salience")[];
        amount?: string | undefined;
        debriefedAt?: import("../../types").Timestamp | null | undefined;
    }[] | undefined;
    recapGap?: {
        dayCount: number;
        behaviors: {
            behaviorId: string;
            behaviorName: string;
            streakDays: number;
            openDates: string[];
            answeredAt?: import("../../types").Timestamp | undefined;
            answer?: "clean" | "slipped" | "not_sure" | undefined;
        }[];
        ranges: {
            startDate: string;
            endDate: string;
        }[];
        lastRecappedDate?: string | undefined;
    } | undefined;
    recapSelectedQuestion?: {
        question: string;
        questionId: string;
        metaInstructions: string;
    } | undefined;
    recapReconciledAt?: import("../../types").Timestamp | null | undefined;
    recapPresentableProposalLogIds?: string[] | undefined;
    recapUserRaisedIdeas?: string[] | undefined;
    weeklyReviewVersion?: number | undefined;
    weeklyReviewKind?: "weekly" | "early" | undefined;
    weeklyReviewResumedFromSessionId?: string | undefined;
    recapReviewedBehaviorIds?: string[] | undefined;
}>;
export type RecapSession = z.infer<typeof recapSessionSchema>;
