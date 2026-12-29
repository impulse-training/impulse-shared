import { z } from "zod";
/** Schema for a single goal comparison entry */
export declare const goalComparisonEntrySchema: z.ZodObject<{
    goalLabel: z.ZodString;
    unit: z.ZodString;
    measured: z.ZodNumber;
    targetValue: z.ZodOptional<z.ZodNumber>;
    status: z.ZodEnum<["MET", "NOT_MET_FAIL", "UNSPECIFIED_FOR_DAY", "NO_GOAL"]>;
}, "strip", z.ZodTypeAny, {
    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY" | "NO_GOAL";
    goalLabel: string;
    unit: string;
    measured: number;
    targetValue?: number | undefined;
}, {
    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY" | "NO_GOAL";
    goalLabel: string;
    unit: string;
    measured: number;
    targetValue?: number | undefined;
}>;
export type GoalComparisonEntry = z.infer<typeof goalComparisonEntrySchema>;
/**
 * Per-behavior first/last occurrence times for the day (eliminate-goal stretch
 * metric). An absent or null field means "unknown" — the stretch engine applies
 * conservative start-of-day / end-of-day defaults AT COMPUTE TIME; defaults are
 * never stored here.
 */
export declare const behaviorDayBoundsSchema: z.ZodObject<{
    firstAt: z.ZodOptional<z.ZodNullable<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>>;
    lastAt: z.ZodOptional<z.ZodNullable<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>>;
    firstAtConfirmed: z.ZodOptional<z.ZodBoolean>;
    lastAtConfirmed: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    firstAt?: import("../types").Timestamp | null | undefined;
    lastAt?: import("../types").Timestamp | null | undefined;
    firstAtConfirmed?: boolean | undefined;
    lastAtConfirmed?: boolean | undefined;
}, {
    firstAt?: import("../types").Timestamp | null | undefined;
    lastAt?: import("../types").Timestamp | null | undefined;
    firstAtConfirmed?: boolean | undefined;
    lastAtConfirmed?: boolean | undefined;
}>;
export type BehaviorDayBounds = z.infer<typeof behaviorDayBoundsSchema>;
/** Structured value emitted by the RecapResponseControl when the user confirms totals */
export declare const recapResponseValueSchema: z.ZodObject<{
    behaviorTotals: z.ZodRecord<z.ZodString, z.ZodObject<{
        value: z.ZodNumber;
        formattedValue: z.ZodString;
        behaviorName: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: number;
        behaviorName: string;
        formattedValue: string;
    }, {
        value: number;
        behaviorName: string;
        formattedValue: string;
    }>>;
    summaryText: z.ZodString;
    goalComparisonByBehaviorId: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        goalLabel: z.ZodString;
        unit: z.ZodString;
        measured: z.ZodNumber;
        targetValue: z.ZodOptional<z.ZodNumber>;
        status: z.ZodEnum<["MET", "NOT_MET_FAIL", "UNSPECIFIED_FOR_DAY", "NO_GOAL"]>;
    }, "strip", z.ZodTypeAny, {
        status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY" | "NO_GOAL";
        goalLabel: string;
        unit: string;
        measured: number;
        targetValue?: number | undefined;
    }, {
        status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY" | "NO_GOAL";
        goalLabel: string;
        unit: string;
        measured: number;
        targetValue?: number | undefined;
    }>>>;
    behaviorsById: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        name: z.ZodString;
        trackingType: z.ZodEnum<["counter", "timer", "scale", "occurrence"]>;
        trackingUnit: z.ZodOptional<z.ZodString>;
        baselinePeriod: z.ZodOptional<z.ZodEnum<["daily", "weekly"]>>;
        synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        streakLabel: z.ZodOptional<z.ZodEnum<["clean", "free", "sober"]>>;
        withdrawalRisk: z.ZodOptional<z.ZodBoolean>;
        defaultTolerance: z.ZodOptional<z.ZodNumber>;
        recapQuestionSequence: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        createdAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        updatedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
    } & {
        id: z.ZodOptional<z.ZodString>;
        description: z.ZodString;
        ordinal: z.ZodDefault<z.ZodNumber>;
        benefits: z.ZodDefault<z.ZodArray<z.ZodUnion<[z.ZodObject<{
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
        drawbacks: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        goal: z.ZodOptional<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
            type: z.ZodLiteral<"eliminate">;
        }, "strip", z.ZodTypeAny, {
            type: "eliminate";
        }, {
            type: "eliminate";
        }>, z.ZodObject<{
            type: z.ZodLiteral<"reduceEveryDay">;
            target: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            type: "reduceEveryDay";
            target: number;
        }, {
            type: "reduceEveryDay";
            target: number;
        }>, z.ZodObject<{
            type: z.ZodLiteral<"reduceIndividualDays">;
            dailyTargets: z.ZodObject<{
                0: z.ZodNumber;
                1: z.ZodNumber;
                2: z.ZodNumber;
                3: z.ZodNumber;
                4: z.ZodNumber;
                5: z.ZodNumber;
                6: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                0: number;
                1: number;
                2: number;
                5: number;
                3: number;
                6: number;
                4: number;
            }, {
                0: number;
                1: number;
                2: number;
                5: number;
                3: number;
                6: number;
                4: number;
            }>;
        }, "strip", z.ZodTypeAny, {
            type: "reduceIndividualDays";
            dailyTargets: {
                0: number;
                1: number;
                2: number;
                5: number;
                3: number;
                6: number;
                4: number;
            };
        }, {
            type: "reduceIndividualDays";
            dailyTargets: {
                0: number;
                1: number;
                2: number;
                5: number;
                3: number;
                6: number;
                4: number;
            };
        }>, z.ZodObject<{
            type: z.ZodLiteral<"contain">;
            allowedWindows: z.ZodArray<z.ZodObject<{
                dayOfWeek: z.ZodNumber;
                startTime: z.ZodString;
                endTime: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                dayOfWeek: number;
                startTime: string;
                endTime: string;
            }, {
                dayOfWeek: number;
                startTime: string;
                endTime: string;
            }>, "many">;
        }, "strip", z.ZodTypeAny, {
            type: "contain";
            allowedWindows: {
                dayOfWeek: number;
                startTime: string;
                endTime: string;
            }[];
        }, {
            type: "contain";
            allowedWindows: {
                dayOfWeek: number;
                startTime: string;
                endTime: string;
            }[];
        }>]>>;
        modality: z.ZodOptional<z.ZodObject<{
            kind: z.ZodEnum<["stop", "step_down", "contain"]>;
            destinationPerDay: z.ZodOptional<z.ZodNumber>;
            doctorLed: z.ZodOptional<z.ZodBoolean>;
            step: z.ZodOptional<z.ZodObject<{
                targetPerDay: z.ZodNumber;
                startDateString: z.ZodString;
                holdDays: z.ZodNumber;
                fromGoal: z.ZodOptional<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
                    type: z.ZodLiteral<"eliminate">;
                }, "strip", z.ZodTypeAny, {
                    type: "eliminate";
                }, {
                    type: "eliminate";
                }>, z.ZodObject<{
                    type: z.ZodLiteral<"reduceEveryDay">;
                    target: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    type: "reduceEveryDay";
                    target: number;
                }, {
                    type: "reduceEveryDay";
                    target: number;
                }>, z.ZodObject<{
                    type: z.ZodLiteral<"reduceIndividualDays">;
                    dailyTargets: z.ZodObject<{
                        0: z.ZodNumber;
                        1: z.ZodNumber;
                        2: z.ZodNumber;
                        3: z.ZodNumber;
                        4: z.ZodNumber;
                        5: z.ZodNumber;
                        6: z.ZodNumber;
                    }, "strip", z.ZodTypeAny, {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    }, {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    }>;
                }, "strip", z.ZodTypeAny, {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                }, {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                }>, z.ZodObject<{
                    type: z.ZodLiteral<"contain">;
                    allowedWindows: z.ZodArray<z.ZodObject<{
                        dayOfWeek: z.ZodNumber;
                        startTime: z.ZodString;
                        endTime: z.ZodString;
                    }, "strip", z.ZodTypeAny, {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }, {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }>, "many">;
                }, "strip", z.ZodTypeAny, {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                }, {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                }>]>>;
            }, "strip", z.ZodTypeAny, {
                targetPerDay: number;
                startDateString: string;
                holdDays: number;
                fromGoal?: {
                    type: "eliminate";
                } | {
                    type: "reduceEveryDay";
                    target: number;
                } | {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                } | {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                } | undefined;
            }, {
                targetPerDay: number;
                startDateString: string;
                holdDays: number;
                fromGoal?: {
                    type: "eliminate";
                } | {
                    type: "reduceEveryDay";
                    target: number;
                } | {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                } | {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                } | undefined;
            }>>;
            chosenAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
        }, "strip", z.ZodTypeAny, {
            kind: "contain" | "stop" | "step_down";
            chosenAt: import("../types").Timestamp;
            destinationPerDay?: number | undefined;
            doctorLed?: boolean | undefined;
            step?: {
                targetPerDay: number;
                startDateString: string;
                holdDays: number;
                fromGoal?: {
                    type: "eliminate";
                } | {
                    type: "reduceEveryDay";
                    target: number;
                } | {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                } | {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                } | undefined;
            } | undefined;
        }, {
            kind: "contain" | "stop" | "step_down";
            chosenAt: import("../types").Timestamp;
            destinationPerDay?: number | undefined;
            doctorLed?: boolean | undefined;
            step?: {
                targetPerDay: number;
                startDateString: string;
                holdDays: number;
                fromGoal?: {
                    type: "eliminate";
                } | {
                    type: "reduceEveryDay";
                    target: number;
                } | {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                } | {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                } | undefined;
            } | undefined;
        }>>;
        withdrawalCheck: z.ZodOptional<z.ZodObject<{
            seizure: z.ZodOptional<z.ZodBoolean>;
            sedatives: z.ZodOptional<z.ZodBoolean>;
            health: z.ZodOptional<z.ZodBoolean>;
            answeredAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        }, "strip", z.ZodTypeAny, {
            answeredAt?: import("../types").Timestamp | undefined;
            seizure?: boolean | undefined;
            sedatives?: boolean | undefined;
            health?: boolean | undefined;
        }, {
            answeredAt?: import("../types").Timestamp | undefined;
            seizure?: boolean | undefined;
            sedatives?: boolean | undefined;
            health?: boolean | undefined;
        }>>;
        lastTrackedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        agreement: z.ZodOptional<z.ZodObject<{
            tacticId: z.ZodString;
            tacticRefPath: z.ZodString;
            tacticTitle: z.ZodString;
            agreedAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
            agreedInSessionId: z.ZodOptional<z.ZodString>;
            lastHonouredAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            honouredCount: z.ZodOptional<z.ZodNumber>;
            lastPassedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            passedCount: z.ZodOptional<z.ZodNumber>;
            lastDeliveredAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            lastDeliveredSessionId: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        }, {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        }>>;
        lastUsedAgreement: z.ZodOptional<z.ZodObject<{
            tacticId: z.ZodString;
            tacticRefPath: z.ZodString;
            tacticTitle: z.ZodString;
            agreedAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
            agreedInSessionId: z.ZodOptional<z.ZodString>;
            lastHonouredAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            honouredCount: z.ZodOptional<z.ZodNumber>;
            lastPassedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            passedCount: z.ZodOptional<z.ZodNumber>;
            lastDeliveredAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            lastDeliveredSessionId: z.ZodOptional<z.ZodString>;
        } & {
            usedAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
        }, "strip", z.ZodTypeAny, {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            usedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        }, {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            usedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        }>>;
        tactics: z.ZodOptional<z.ZodArray<z.ZodType<import("..").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("..").DocumentReferenceLike<unknown>>, "many">>;
        tacticsAgreedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        suppressedTacticIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        initialUsage: z.ZodOptional<z.ZodObject<{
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
        }>>;
        importance: z.ZodOptional<z.ZodNumber>;
        masked: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
        behaviorTemplateId: z.ZodOptional<z.ZodString>;
        color: z.ZodOptional<z.ZodString>;
        behaviorTopicId: z.ZodOptional<z.ZodEnum<[string, ...string[]]>>;
        needsBaselineData: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
        askRecapFirstLast: z.ZodOptional<z.ZodBoolean>;
        timeEachLog: z.ZodOptional<z.ZodBoolean>;
        monitorOnly: z.ZodOptional<z.ZodBoolean>;
        weeklyCheckIn: z.ZodOptional<z.ZodBoolean>;
        changeStage: z.ZodOptional<z.ZodEnum<["precontemplation", "contemplation", "preparation", "action", "maintenance", "relapse"]>>;
        changeStageUpdatedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        changeStageSource: z.ZodOptional<z.ZodEnum<["onboarding", "user", "proposal", "auto"]>>;
        customMilestoneRungs: z.ZodOptional<z.ZodArray<z.ZodObject<{
            days: z.ZodNumber;
            label: z.ZodString;
            isCustom: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            days: number;
            label: string;
            isCustom?: boolean | undefined;
        }, {
            days: number;
            label: string;
            isCustom?: boolean | undefined;
        }>, "many">>;
        mergedIntoBehaviorId: z.ZodOptional<z.ZodString>;
        mergedFromBehaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        mergedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        archivedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        streakOverrideStartDate: z.ZodOptional<z.ZodString>;
        streakForgiveness: z.ZodOptional<z.ZodArray<z.ZodObject<{
            date: z.ZodString;
            reason: z.ZodOptional<z.ZodString>;
            byCoachId: z.ZodOptional<z.ZodString>;
            at: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
        }, "strip", z.ZodTypeAny, {
            at: import("../types").Timestamp;
            date: string;
            reason?: string | undefined;
            byCoachId?: string | undefined;
        }, {
            at: import("../types").Timestamp;
            date: string;
            reason?: string | undefined;
            byCoachId?: string | undefined;
        }>, "many">>;
        streakAttestations: z.ZodOptional<z.ZodArray<z.ZodObject<{
            date: z.ZodString;
            status: z.ZodEnum<["clean", "slipped", "unknown"]>;
            sessionId: z.ZodOptional<z.ZodString>;
            at: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
        }, "strip", z.ZodTypeAny, {
            at: import("../types").Timestamp;
            status: "unknown" | "clean" | "slipped";
            date: string;
            sessionId?: string | undefined;
        }, {
            at: import("../types").Timestamp;
            status: "unknown" | "clean" | "slipped";
            date: string;
            sessionId?: string | undefined;
        }>, "many">>;
        tolerance: z.ZodOptional<z.ZodNumber>;
        pendingTolerance: z.ZodOptional<z.ZodObject<{
            value: z.ZodNumber;
            effectiveDate: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            value: number;
            effectiveDate: string;
        }, {
            value: number;
            effectiveDate: string;
        }>>;
        state: z.ZodOptional<z.ZodObject<{
            behaviorId: z.ZodString;
            goal: z.ZodOptional<z.ZodObject<{
                goalLabel: z.ZodString;
                unit: z.ZodString;
                targetValue: z.ZodOptional<z.ZodNumber>;
                goalType: z.ZodEnum<["MAX_PER_DAY", "MIN_PER_DAY", "ELIMINATE", "CUSTOM"]>;
            }, "strip", z.ZodTypeAny, {
                goalLabel: string;
                unit: string;
                goalType: "MAX_PER_DAY" | "MIN_PER_DAY" | "ELIMINATE" | "CUSTOM";
                targetValue?: number | undefined;
            }, {
                goalLabel: string;
                unit: string;
                goalType: "MAX_PER_DAY" | "MIN_PER_DAY" | "ELIMINATE" | "CUSTOM";
                targetValue?: number | undefined;
            }>>;
            meaning: z.ZodOptional<z.ZodObject<{
                importance: z.ZodEnum<["LOW", "MEDIUM", "HIGH", "CORE"]>;
                emotionalTone: z.ZodObject<{
                    primary: z.ZodEnum<["NEUTRAL", "FRUSTRATED", "ASHAMED", "CONFLICTED", "MOTIVATED", "RESIGNED"]>;
                    confidence: z.ZodEnum<["LOW", "MEDIUM", "HIGH"]>;
                }, "strip", z.ZodTypeAny, {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                }, {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                }>;
                motivation: z.ZodObject<{
                    reasons: z.ZodArray<z.ZodString, "many">;
                    valuesLinked: z.ZodArray<z.ZodString, "many">;
                    avoidanceDriven: z.ZodBoolean;
                }, "strip", z.ZodTypeAny, {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                }, {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                }>;
                selfNarrative: z.ZodObject<{
                    identityStatement: z.ZodOptional<z.ZodString>;
                    perceivedControl: z.ZodEnum<["LOW", "MEDIUM", "HIGH"]>;
                }, "strip", z.ZodTypeAny, {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                }, {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                }>;
                friction: z.ZodOptional<z.ZodObject<{
                    commonTriggers: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
                    highRiskContexts: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
                }, "strip", z.ZodTypeAny, {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                }, {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                importance: "HIGH" | "MEDIUM" | "LOW" | "CORE";
                emotionalTone: {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                };
                motivation: {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                };
                selfNarrative: {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                };
                friction?: {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                } | undefined;
            }, {
                importance: "HIGH" | "MEDIUM" | "LOW" | "CORE";
                emotionalTone: {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                };
                motivation: {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                };
                selfNarrative: {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                };
                friction?: {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                } | undefined;
            }>>;
            struggle: z.ZodOptional<z.ZodObject<{
                impulseCount90d: z.ZodNumber;
                impulseCount7d: z.ZodNumber;
                lapseCount90d: z.ZodNumber;
                recencyWeighted: z.ZodNumber;
                weight: z.ZodNumber;
                lastImpulseAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            }, "strip", z.ZodTypeAny, {
                impulseCount90d: number;
                impulseCount7d: number;
                lapseCount90d: number;
                recencyWeighted: number;
                weight: number;
                lastImpulseAt?: import("../types").Timestamp | undefined;
            }, {
                impulseCount90d: number;
                impulseCount7d: number;
                lapseCount90d: number;
                recencyWeighted: number;
                weight: number;
                lastImpulseAt?: import("../types").Timestamp | undefined;
            }>>;
            globalStreaks: z.ZodOptional<z.ZodObject<{
                currentStreak: z.ZodNumber;
                longestStreak: z.ZodNumber;
                currentStreakStartDate: z.ZodOptional<z.ZodString>;
                longestStreakStartDate: z.ZodOptional<z.ZodString>;
            }, "strip", z.ZodTypeAny, {
                currentStreak: number;
                longestStreak: number;
                currentStreakStartDate?: string | undefined;
                longestStreakStartDate?: string | undefined;
            }, {
                currentStreak: number;
                longestStreak: number;
                currentStreakStartDate?: string | undefined;
                longestStreakStartDate?: string | undefined;
            }>>;
            stretches: z.ZodOptional<z.ZodObject<{
                longestMs: z.ZodNumber;
                longestStartAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
                longestEndAt: z.ZodOptional<z.ZodNullable<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>>;
                currentStartAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            }, "strip", z.ZodTypeAny, {
                longestMs: number;
                longestStartAt?: import("../types").Timestamp | undefined;
                longestEndAt?: import("../types").Timestamp | null | undefined;
                currentStartAt?: import("../types").Timestamp | undefined;
            }, {
                longestMs: number;
                longestStartAt?: import("../types").Timestamp | undefined;
                longestEndAt?: import("../types").Timestamp | null | undefined;
                currentStartAt?: import("../types").Timestamp | undefined;
            }>>;
            windows: z.ZodObject<{
                short: z.ZodObject<{
                    windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
                    adherenceRate: z.ZodNumber;
                    averageMeasured: z.ZodOptional<z.ZodNumber>;
                    trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
                    stability: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
                    streaks: z.ZodObject<{
                        longestMet: z.ZodNumber;
                        currentMet: z.ZodNumber;
                        currentFail: z.ZodNumber;
                    }, "strip", z.ZodTypeAny, {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    }, {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    }>;
                    recencyWeightedScore: z.ZodNumber;
                    sampleCount: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }, {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }>;
                medium: z.ZodObject<{
                    windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
                    adherenceRate: z.ZodNumber;
                    averageMeasured: z.ZodOptional<z.ZodNumber>;
                    trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
                    stability: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
                    streaks: z.ZodObject<{
                        longestMet: z.ZodNumber;
                        currentMet: z.ZodNumber;
                        currentFail: z.ZodNumber;
                    }, "strip", z.ZodTypeAny, {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    }, {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    }>;
                    recencyWeightedScore: z.ZodNumber;
                    sampleCount: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }, {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }>;
                long: z.ZodObject<{
                    windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
                    adherenceRate: z.ZodNumber;
                    averageMeasured: z.ZodOptional<z.ZodNumber>;
                    trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
                    stability: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
                    streaks: z.ZodObject<{
                        longestMet: z.ZodNumber;
                        currentMet: z.ZodNumber;
                        currentFail: z.ZodNumber;
                    }, "strip", z.ZodTypeAny, {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    }, {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    }>;
                    recencyWeightedScore: z.ZodNumber;
                    sampleCount: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }, {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }>;
            }, "strip", z.ZodTypeAny, {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            }, {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            }>;
            trackingWindows: z.ZodOptional<z.ZodObject<{
                short: z.ZodObject<{
                    windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
                    averageMeasured: z.ZodOptional<z.ZodNumber>;
                    trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
                    stability: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
                    sampleCount: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }, {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }>;
                medium: z.ZodObject<{
                    windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
                    averageMeasured: z.ZodOptional<z.ZodNumber>;
                    trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
                    stability: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
                    sampleCount: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }, {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }>;
                long: z.ZodObject<{
                    windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
                    averageMeasured: z.ZodOptional<z.ZodNumber>;
                    trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
                    stability: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
                    sampleCount: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }, {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }>;
            }, "strip", z.ZodTypeAny, {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            }, {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            }>>;
            recentSlice: z.ZodOptional<z.ZodObject<{
                days: z.ZodArray<z.ZodObject<{
                    offset: z.ZodNumber;
                    measured: z.ZodNumber;
                    status: z.ZodEnum<["MET", "NOT_MET_FAIL", "UNSPECIFIED_FOR_DAY"]>;
                    confirmed: z.ZodOptional<z.ZodBoolean>;
                }, "strip", z.ZodTypeAny, {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }, {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }>, "many">;
                direction: z.ZodEnum<["IMPROVING", "DECLINING", "FLAT", "MIXED"]>;
                contrast: z.ZodEnum<["LOW", "MODERATE", "STRONG"]>;
                salience: z.ZodEnum<["LOW", "MEDIUM", "HIGH"]>;
            }, "strip", z.ZodTypeAny, {
                days: {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }[];
                direction: "IMPROVING" | "DECLINING" | "FLAT" | "MIXED";
                contrast: "LOW" | "MODERATE" | "STRONG";
                salience: "HIGH" | "MEDIUM" | "LOW";
            }, {
                days: {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }[];
                direction: "IMPROVING" | "DECLINING" | "FLAT" | "MIXED";
                contrast: "LOW" | "MODERATE" | "STRONG";
                salience: "HIGH" | "MEDIUM" | "LOW";
            }>>;
            milestoneProgress: z.ZodOptional<z.ZodObject<{
                lastAchievedRung: z.ZodNullable<z.ZodObject<{
                    days: z.ZodNumber;
                    label: z.ZodString;
                    isCustom: z.ZodOptional<z.ZodBoolean>;
                }, "strip", z.ZodTypeAny, {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                }, {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                }>>;
                nextRung: z.ZodNullable<z.ZodObject<{
                    days: z.ZodNumber;
                    label: z.ZodString;
                    isCustom: z.ZodOptional<z.ZodBoolean>;
                }, "strip", z.ZodTypeAny, {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                }, {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                }>>;
                currentStreakDays: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                lastAchievedRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                nextRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                currentStreakDays: number;
            }, {
                lastAchievedRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                nextRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                currentStreakDays: number;
            }>>;
            meta: z.ZodObject<{
                lastUpdatedAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
                dataCompleteness: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
            }, "strip", z.ZodTypeAny, {
                lastUpdatedAt: import("../types").Timestamp;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            }, {
                lastUpdatedAt: import("../types").Timestamp;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            }>;
        }, "strip", z.ZodTypeAny, {
            behaviorId: string;
            windows: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            };
            meta: {
                lastUpdatedAt: import("../types").Timestamp;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            };
            goal?: {
                goalLabel: string;
                unit: string;
                goalType: "MAX_PER_DAY" | "MIN_PER_DAY" | "ELIMINATE" | "CUSTOM";
                targetValue?: number | undefined;
            } | undefined;
            meaning?: {
                importance: "HIGH" | "MEDIUM" | "LOW" | "CORE";
                emotionalTone: {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                };
                motivation: {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                };
                selfNarrative: {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                };
                friction?: {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                } | undefined;
            } | undefined;
            struggle?: {
                impulseCount90d: number;
                impulseCount7d: number;
                lapseCount90d: number;
                recencyWeighted: number;
                weight: number;
                lastImpulseAt?: import("../types").Timestamp | undefined;
            } | undefined;
            globalStreaks?: {
                currentStreak: number;
                longestStreak: number;
                currentStreakStartDate?: string | undefined;
                longestStreakStartDate?: string | undefined;
            } | undefined;
            stretches?: {
                longestMs: number;
                longestStartAt?: import("../types").Timestamp | undefined;
                longestEndAt?: import("../types").Timestamp | null | undefined;
                currentStartAt?: import("../types").Timestamp | undefined;
            } | undefined;
            trackingWindows?: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            } | undefined;
            recentSlice?: {
                days: {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }[];
                direction: "IMPROVING" | "DECLINING" | "FLAT" | "MIXED";
                contrast: "LOW" | "MODERATE" | "STRONG";
                salience: "HIGH" | "MEDIUM" | "LOW";
            } | undefined;
            milestoneProgress?: {
                lastAchievedRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                nextRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                currentStreakDays: number;
            } | undefined;
        }, {
            behaviorId: string;
            windows: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            };
            meta: {
                lastUpdatedAt: import("../types").Timestamp;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            };
            goal?: {
                goalLabel: string;
                unit: string;
                goalType: "MAX_PER_DAY" | "MIN_PER_DAY" | "ELIMINATE" | "CUSTOM";
                targetValue?: number | undefined;
            } | undefined;
            meaning?: {
                importance: "HIGH" | "MEDIUM" | "LOW" | "CORE";
                emotionalTone: {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                };
                motivation: {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                };
                selfNarrative: {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                };
                friction?: {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                } | undefined;
            } | undefined;
            struggle?: {
                impulseCount90d: number;
                impulseCount7d: number;
                lapseCount90d: number;
                recencyWeighted: number;
                weight: number;
                lastImpulseAt?: import("../types").Timestamp | undefined;
            } | undefined;
            globalStreaks?: {
                currentStreak: number;
                longestStreak: number;
                currentStreakStartDate?: string | undefined;
                longestStreakStartDate?: string | undefined;
            } | undefined;
            stretches?: {
                longestMs: number;
                longestStartAt?: import("../types").Timestamp | undefined;
                longestEndAt?: import("../types").Timestamp | null | undefined;
                currentStartAt?: import("../types").Timestamp | undefined;
            } | undefined;
            trackingWindows?: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            } | undefined;
            recentSlice?: {
                days: {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }[];
                direction: "IMPROVING" | "DECLINING" | "FLAT" | "MIXED";
                contrast: "LOW" | "MODERATE" | "STRONG";
                salience: "HIGH" | "MEDIUM" | "LOW";
            } | undefined;
            milestoneProgress?: {
                lastAchievedRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                nextRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                currentStreakDays: number;
            } | undefined;
        }>>;
        maxTrackedPerDay: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        trackingType: "counter" | "timer" | "scale" | "occurrence";
        description: string;
        ordinal: number;
        benefits: {
            text: string;
            need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
        }[];
        drawbacks: string[];
        masked: boolean;
        needsBaselineData: boolean;
        id?: string | undefined;
        createdAt?: import("../types").Timestamp | undefined;
        updatedAt?: import("../types").Timestamp | undefined;
        trackingUnit?: string | undefined;
        baselinePeriod?: "daily" | "weekly" | undefined;
        color?: string | undefined;
        synonyms?: string[] | undefined;
        streakLabel?: "clean" | "free" | "sober" | undefined;
        withdrawalRisk?: boolean | undefined;
        defaultTolerance?: number | undefined;
        recapQuestionSequence?: string[] | undefined;
        importance?: number | undefined;
        goal?: {
            type: "eliminate";
        } | {
            type: "reduceEveryDay";
            target: number;
        } | {
            type: "reduceIndividualDays";
            dailyTargets: {
                0: number;
                1: number;
                2: number;
                5: number;
                3: number;
                6: number;
                4: number;
            };
        } | {
            type: "contain";
            allowedWindows: {
                dayOfWeek: number;
                startTime: string;
                endTime: string;
            }[];
        } | undefined;
        modality?: {
            kind: "contain" | "stop" | "step_down";
            chosenAt: import("../types").Timestamp;
            destinationPerDay?: number | undefined;
            doctorLed?: boolean | undefined;
            step?: {
                targetPerDay: number;
                startDateString: string;
                holdDays: number;
                fromGoal?: {
                    type: "eliminate";
                } | {
                    type: "reduceEveryDay";
                    target: number;
                } | {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                } | {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                } | undefined;
            } | undefined;
        } | undefined;
        withdrawalCheck?: {
            answeredAt?: import("../types").Timestamp | undefined;
            seizure?: boolean | undefined;
            sedatives?: boolean | undefined;
            health?: boolean | undefined;
        } | undefined;
        lastTrackedAt?: import("../types").Timestamp | undefined;
        agreement?: {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        } | undefined;
        lastUsedAgreement?: {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            usedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        } | undefined;
        tactics?: import("..").DocumentReferenceLike<unknown>[] | undefined;
        tacticsAgreedAt?: import("../types").Timestamp | undefined;
        suppressedTacticIds?: string[] | undefined;
        initialUsage?: {
            value?: number | undefined;
            behaviorId?: string | undefined;
            behaviorName?: string | undefined;
            behaviorTrackingUnit?: string | undefined;
            trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
            formattedValue?: string | undefined;
            period?: "daily" | "weekly" | undefined;
        } | undefined;
        behaviorTemplateId?: string | undefined;
        behaviorTopicId?: string | undefined;
        askRecapFirstLast?: boolean | undefined;
        timeEachLog?: boolean | undefined;
        monitorOnly?: boolean | undefined;
        weeklyCheckIn?: boolean | undefined;
        changeStage?: "precontemplation" | "contemplation" | "preparation" | "action" | "maintenance" | "relapse" | undefined;
        changeStageUpdatedAt?: import("../types").Timestamp | undefined;
        changeStageSource?: "user" | "onboarding" | "proposal" | "auto" | undefined;
        customMilestoneRungs?: {
            days: number;
            label: string;
            isCustom?: boolean | undefined;
        }[] | undefined;
        mergedIntoBehaviorId?: string | undefined;
        mergedFromBehaviorIds?: string[] | undefined;
        mergedAt?: import("../types").Timestamp | undefined;
        archivedAt?: import("../types").Timestamp | undefined;
        streakOverrideStartDate?: string | undefined;
        streakForgiveness?: {
            at: import("../types").Timestamp;
            date: string;
            reason?: string | undefined;
            byCoachId?: string | undefined;
        }[] | undefined;
        streakAttestations?: {
            at: import("../types").Timestamp;
            status: "unknown" | "clean" | "slipped";
            date: string;
            sessionId?: string | undefined;
        }[] | undefined;
        tolerance?: number | undefined;
        pendingTolerance?: {
            value: number;
            effectiveDate: string;
        } | undefined;
        state?: {
            behaviorId: string;
            windows: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            };
            meta: {
                lastUpdatedAt: import("../types").Timestamp;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            };
            goal?: {
                goalLabel: string;
                unit: string;
                goalType: "MAX_PER_DAY" | "MIN_PER_DAY" | "ELIMINATE" | "CUSTOM";
                targetValue?: number | undefined;
            } | undefined;
            meaning?: {
                importance: "HIGH" | "MEDIUM" | "LOW" | "CORE";
                emotionalTone: {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                };
                motivation: {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                };
                selfNarrative: {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                };
                friction?: {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                } | undefined;
            } | undefined;
            struggle?: {
                impulseCount90d: number;
                impulseCount7d: number;
                lapseCount90d: number;
                recencyWeighted: number;
                weight: number;
                lastImpulseAt?: import("../types").Timestamp | undefined;
            } | undefined;
            globalStreaks?: {
                currentStreak: number;
                longestStreak: number;
                currentStreakStartDate?: string | undefined;
                longestStreakStartDate?: string | undefined;
            } | undefined;
            stretches?: {
                longestMs: number;
                longestStartAt?: import("../types").Timestamp | undefined;
                longestEndAt?: import("../types").Timestamp | null | undefined;
                currentStartAt?: import("../types").Timestamp | undefined;
            } | undefined;
            trackingWindows?: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            } | undefined;
            recentSlice?: {
                days: {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }[];
                direction: "IMPROVING" | "DECLINING" | "FLAT" | "MIXED";
                contrast: "LOW" | "MODERATE" | "STRONG";
                salience: "HIGH" | "MEDIUM" | "LOW";
            } | undefined;
            milestoneProgress?: {
                lastAchievedRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                nextRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                currentStreakDays: number;
            } | undefined;
        } | undefined;
        maxTrackedPerDay?: number | undefined;
    }, {
        name: string;
        trackingType: "counter" | "timer" | "scale" | "occurrence";
        description: string;
        id?: string | undefined;
        createdAt?: import("../types").Timestamp | undefined;
        updatedAt?: import("../types").Timestamp | undefined;
        trackingUnit?: string | undefined;
        baselinePeriod?: "daily" | "weekly" | undefined;
        color?: string | undefined;
        synonyms?: string[] | undefined;
        streakLabel?: "clean" | "free" | "sober" | undefined;
        withdrawalRisk?: boolean | undefined;
        defaultTolerance?: number | undefined;
        recapQuestionSequence?: string[] | undefined;
        importance?: number | undefined;
        goal?: {
            type: "eliminate";
        } | {
            type: "reduceEveryDay";
            target: number;
        } | {
            type: "reduceIndividualDays";
            dailyTargets: {
                0: number;
                1: number;
                2: number;
                5: number;
                3: number;
                6: number;
                4: number;
            };
        } | {
            type: "contain";
            allowedWindows: {
                dayOfWeek: number;
                startTime: string;
                endTime: string;
            }[];
        } | undefined;
        ordinal?: number | undefined;
        benefits?: (string | {
            text: string;
            need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
        })[] | undefined;
        drawbacks?: string[] | undefined;
        modality?: {
            kind: "contain" | "stop" | "step_down";
            chosenAt: import("../types").Timestamp;
            destinationPerDay?: number | undefined;
            doctorLed?: boolean | undefined;
            step?: {
                targetPerDay: number;
                startDateString: string;
                holdDays: number;
                fromGoal?: {
                    type: "eliminate";
                } | {
                    type: "reduceEveryDay";
                    target: number;
                } | {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                } | {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                } | undefined;
            } | undefined;
        } | undefined;
        withdrawalCheck?: {
            answeredAt?: import("../types").Timestamp | undefined;
            seizure?: boolean | undefined;
            sedatives?: boolean | undefined;
            health?: boolean | undefined;
        } | undefined;
        lastTrackedAt?: import("../types").Timestamp | undefined;
        agreement?: {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        } | undefined;
        lastUsedAgreement?: {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            usedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        } | undefined;
        tactics?: import("..").DocumentReferenceLike<unknown>[] | undefined;
        tacticsAgreedAt?: import("../types").Timestamp | undefined;
        suppressedTacticIds?: string[] | undefined;
        initialUsage?: {
            value?: number | undefined;
            behaviorId?: string | undefined;
            behaviorName?: string | undefined;
            behaviorTrackingUnit?: string | undefined;
            trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
            formattedValue?: string | undefined;
            period?: "daily" | "weekly" | undefined;
        } | undefined;
        masked?: boolean | undefined;
        behaviorTemplateId?: string | undefined;
        behaviorTopicId?: string | undefined;
        needsBaselineData?: boolean | undefined;
        askRecapFirstLast?: boolean | undefined;
        timeEachLog?: boolean | undefined;
        monitorOnly?: boolean | undefined;
        weeklyCheckIn?: boolean | undefined;
        changeStage?: "precontemplation" | "contemplation" | "preparation" | "action" | "maintenance" | "relapse" | undefined;
        changeStageUpdatedAt?: import("../types").Timestamp | undefined;
        changeStageSource?: "user" | "onboarding" | "proposal" | "auto" | undefined;
        customMilestoneRungs?: {
            days: number;
            label: string;
            isCustom?: boolean | undefined;
        }[] | undefined;
        mergedIntoBehaviorId?: string | undefined;
        mergedFromBehaviorIds?: string[] | undefined;
        mergedAt?: import("../types").Timestamp | undefined;
        archivedAt?: import("../types").Timestamp | undefined;
        streakOverrideStartDate?: string | undefined;
        streakForgiveness?: {
            at: import("../types").Timestamp;
            date: string;
            reason?: string | undefined;
            byCoachId?: string | undefined;
        }[] | undefined;
        streakAttestations?: {
            at: import("../types").Timestamp;
            status: "unknown" | "clean" | "slipped";
            date: string;
            sessionId?: string | undefined;
        }[] | undefined;
        tolerance?: number | undefined;
        pendingTolerance?: {
            value: number;
            effectiveDate: string;
        } | undefined;
        state?: {
            behaviorId: string;
            windows: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            };
            meta: {
                lastUpdatedAt: import("../types").Timestamp;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            };
            goal?: {
                goalLabel: string;
                unit: string;
                goalType: "MAX_PER_DAY" | "MIN_PER_DAY" | "ELIMINATE" | "CUSTOM";
                targetValue?: number | undefined;
            } | undefined;
            meaning?: {
                importance: "HIGH" | "MEDIUM" | "LOW" | "CORE";
                emotionalTone: {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                };
                motivation: {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                };
                selfNarrative: {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                };
                friction?: {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                } | undefined;
            } | undefined;
            struggle?: {
                impulseCount90d: number;
                impulseCount7d: number;
                lapseCount90d: number;
                recencyWeighted: number;
                weight: number;
                lastImpulseAt?: import("../types").Timestamp | undefined;
            } | undefined;
            globalStreaks?: {
                currentStreak: number;
                longestStreak: number;
                currentStreakStartDate?: string | undefined;
                longestStreakStartDate?: string | undefined;
            } | undefined;
            stretches?: {
                longestMs: number;
                longestStartAt?: import("../types").Timestamp | undefined;
                longestEndAt?: import("../types").Timestamp | null | undefined;
                currentStartAt?: import("../types").Timestamp | undefined;
            } | undefined;
            trackingWindows?: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            } | undefined;
            recentSlice?: {
                days: {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }[];
                direction: "IMPROVING" | "DECLINING" | "FLAT" | "MIXED";
                contrast: "LOW" | "MODERATE" | "STRONG";
                salience: "HIGH" | "MEDIUM" | "LOW";
            } | undefined;
            milestoneProgress?: {
                lastAchievedRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                nextRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                currentStreakDays: number;
            } | undefined;
        } | undefined;
        maxTrackedPerDay?: number | undefined;
    }>>>;
}, "strip", z.ZodTypeAny, {
    behaviorTotals: Record<string, {
        value: number;
        behaviorName: string;
        formattedValue: string;
    }>;
    summaryText: string;
    goalComparisonByBehaviorId?: Record<string, {
        status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY" | "NO_GOAL";
        goalLabel: string;
        unit: string;
        measured: number;
        targetValue?: number | undefined;
    }> | undefined;
    behaviorsById?: Record<string, {
        name: string;
        trackingType: "counter" | "timer" | "scale" | "occurrence";
        description: string;
        ordinal: number;
        benefits: {
            text: string;
            need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
        }[];
        drawbacks: string[];
        masked: boolean;
        needsBaselineData: boolean;
        id?: string | undefined;
        createdAt?: import("../types").Timestamp | undefined;
        updatedAt?: import("../types").Timestamp | undefined;
        trackingUnit?: string | undefined;
        baselinePeriod?: "daily" | "weekly" | undefined;
        color?: string | undefined;
        synonyms?: string[] | undefined;
        streakLabel?: "clean" | "free" | "sober" | undefined;
        withdrawalRisk?: boolean | undefined;
        defaultTolerance?: number | undefined;
        recapQuestionSequence?: string[] | undefined;
        importance?: number | undefined;
        goal?: {
            type: "eliminate";
        } | {
            type: "reduceEveryDay";
            target: number;
        } | {
            type: "reduceIndividualDays";
            dailyTargets: {
                0: number;
                1: number;
                2: number;
                5: number;
                3: number;
                6: number;
                4: number;
            };
        } | {
            type: "contain";
            allowedWindows: {
                dayOfWeek: number;
                startTime: string;
                endTime: string;
            }[];
        } | undefined;
        modality?: {
            kind: "contain" | "stop" | "step_down";
            chosenAt: import("../types").Timestamp;
            destinationPerDay?: number | undefined;
            doctorLed?: boolean | undefined;
            step?: {
                targetPerDay: number;
                startDateString: string;
                holdDays: number;
                fromGoal?: {
                    type: "eliminate";
                } | {
                    type: "reduceEveryDay";
                    target: number;
                } | {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                } | {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                } | undefined;
            } | undefined;
        } | undefined;
        withdrawalCheck?: {
            answeredAt?: import("../types").Timestamp | undefined;
            seizure?: boolean | undefined;
            sedatives?: boolean | undefined;
            health?: boolean | undefined;
        } | undefined;
        lastTrackedAt?: import("../types").Timestamp | undefined;
        agreement?: {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        } | undefined;
        lastUsedAgreement?: {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            usedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        } | undefined;
        tactics?: import("..").DocumentReferenceLike<unknown>[] | undefined;
        tacticsAgreedAt?: import("../types").Timestamp | undefined;
        suppressedTacticIds?: string[] | undefined;
        initialUsage?: {
            value?: number | undefined;
            behaviorId?: string | undefined;
            behaviorName?: string | undefined;
            behaviorTrackingUnit?: string | undefined;
            trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
            formattedValue?: string | undefined;
            period?: "daily" | "weekly" | undefined;
        } | undefined;
        behaviorTemplateId?: string | undefined;
        behaviorTopicId?: string | undefined;
        askRecapFirstLast?: boolean | undefined;
        timeEachLog?: boolean | undefined;
        monitorOnly?: boolean | undefined;
        weeklyCheckIn?: boolean | undefined;
        changeStage?: "precontemplation" | "contemplation" | "preparation" | "action" | "maintenance" | "relapse" | undefined;
        changeStageUpdatedAt?: import("../types").Timestamp | undefined;
        changeStageSource?: "user" | "onboarding" | "proposal" | "auto" | undefined;
        customMilestoneRungs?: {
            days: number;
            label: string;
            isCustom?: boolean | undefined;
        }[] | undefined;
        mergedIntoBehaviorId?: string | undefined;
        mergedFromBehaviorIds?: string[] | undefined;
        mergedAt?: import("../types").Timestamp | undefined;
        archivedAt?: import("../types").Timestamp | undefined;
        streakOverrideStartDate?: string | undefined;
        streakForgiveness?: {
            at: import("../types").Timestamp;
            date: string;
            reason?: string | undefined;
            byCoachId?: string | undefined;
        }[] | undefined;
        streakAttestations?: {
            at: import("../types").Timestamp;
            status: "unknown" | "clean" | "slipped";
            date: string;
            sessionId?: string | undefined;
        }[] | undefined;
        tolerance?: number | undefined;
        pendingTolerance?: {
            value: number;
            effectiveDate: string;
        } | undefined;
        state?: {
            behaviorId: string;
            windows: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            };
            meta: {
                lastUpdatedAt: import("../types").Timestamp;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            };
            goal?: {
                goalLabel: string;
                unit: string;
                goalType: "MAX_PER_DAY" | "MIN_PER_DAY" | "ELIMINATE" | "CUSTOM";
                targetValue?: number | undefined;
            } | undefined;
            meaning?: {
                importance: "HIGH" | "MEDIUM" | "LOW" | "CORE";
                emotionalTone: {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                };
                motivation: {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                };
                selfNarrative: {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                };
                friction?: {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                } | undefined;
            } | undefined;
            struggle?: {
                impulseCount90d: number;
                impulseCount7d: number;
                lapseCount90d: number;
                recencyWeighted: number;
                weight: number;
                lastImpulseAt?: import("../types").Timestamp | undefined;
            } | undefined;
            globalStreaks?: {
                currentStreak: number;
                longestStreak: number;
                currentStreakStartDate?: string | undefined;
                longestStreakStartDate?: string | undefined;
            } | undefined;
            stretches?: {
                longestMs: number;
                longestStartAt?: import("../types").Timestamp | undefined;
                longestEndAt?: import("../types").Timestamp | null | undefined;
                currentStartAt?: import("../types").Timestamp | undefined;
            } | undefined;
            trackingWindows?: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            } | undefined;
            recentSlice?: {
                days: {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }[];
                direction: "IMPROVING" | "DECLINING" | "FLAT" | "MIXED";
                contrast: "LOW" | "MODERATE" | "STRONG";
                salience: "HIGH" | "MEDIUM" | "LOW";
            } | undefined;
            milestoneProgress?: {
                lastAchievedRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                nextRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                currentStreakDays: number;
            } | undefined;
        } | undefined;
        maxTrackedPerDay?: number | undefined;
    }> | undefined;
}, {
    behaviorTotals: Record<string, {
        value: number;
        behaviorName: string;
        formattedValue: string;
    }>;
    summaryText: string;
    goalComparisonByBehaviorId?: Record<string, {
        status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY" | "NO_GOAL";
        goalLabel: string;
        unit: string;
        measured: number;
        targetValue?: number | undefined;
    }> | undefined;
    behaviorsById?: Record<string, {
        name: string;
        trackingType: "counter" | "timer" | "scale" | "occurrence";
        description: string;
        id?: string | undefined;
        createdAt?: import("../types").Timestamp | undefined;
        updatedAt?: import("../types").Timestamp | undefined;
        trackingUnit?: string | undefined;
        baselinePeriod?: "daily" | "weekly" | undefined;
        color?: string | undefined;
        synonyms?: string[] | undefined;
        streakLabel?: "clean" | "free" | "sober" | undefined;
        withdrawalRisk?: boolean | undefined;
        defaultTolerance?: number | undefined;
        recapQuestionSequence?: string[] | undefined;
        importance?: number | undefined;
        goal?: {
            type: "eliminate";
        } | {
            type: "reduceEveryDay";
            target: number;
        } | {
            type: "reduceIndividualDays";
            dailyTargets: {
                0: number;
                1: number;
                2: number;
                5: number;
                3: number;
                6: number;
                4: number;
            };
        } | {
            type: "contain";
            allowedWindows: {
                dayOfWeek: number;
                startTime: string;
                endTime: string;
            }[];
        } | undefined;
        ordinal?: number | undefined;
        benefits?: (string | {
            text: string;
            need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
        })[] | undefined;
        drawbacks?: string[] | undefined;
        modality?: {
            kind: "contain" | "stop" | "step_down";
            chosenAt: import("../types").Timestamp;
            destinationPerDay?: number | undefined;
            doctorLed?: boolean | undefined;
            step?: {
                targetPerDay: number;
                startDateString: string;
                holdDays: number;
                fromGoal?: {
                    type: "eliminate";
                } | {
                    type: "reduceEveryDay";
                    target: number;
                } | {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                } | {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                } | undefined;
            } | undefined;
        } | undefined;
        withdrawalCheck?: {
            answeredAt?: import("../types").Timestamp | undefined;
            seizure?: boolean | undefined;
            sedatives?: boolean | undefined;
            health?: boolean | undefined;
        } | undefined;
        lastTrackedAt?: import("../types").Timestamp | undefined;
        agreement?: {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        } | undefined;
        lastUsedAgreement?: {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            usedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        } | undefined;
        tactics?: import("..").DocumentReferenceLike<unknown>[] | undefined;
        tacticsAgreedAt?: import("../types").Timestamp | undefined;
        suppressedTacticIds?: string[] | undefined;
        initialUsage?: {
            value?: number | undefined;
            behaviorId?: string | undefined;
            behaviorName?: string | undefined;
            behaviorTrackingUnit?: string | undefined;
            trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
            formattedValue?: string | undefined;
            period?: "daily" | "weekly" | undefined;
        } | undefined;
        masked?: boolean | undefined;
        behaviorTemplateId?: string | undefined;
        behaviorTopicId?: string | undefined;
        needsBaselineData?: boolean | undefined;
        askRecapFirstLast?: boolean | undefined;
        timeEachLog?: boolean | undefined;
        monitorOnly?: boolean | undefined;
        weeklyCheckIn?: boolean | undefined;
        changeStage?: "precontemplation" | "contemplation" | "preparation" | "action" | "maintenance" | "relapse" | undefined;
        changeStageUpdatedAt?: import("../types").Timestamp | undefined;
        changeStageSource?: "user" | "onboarding" | "proposal" | "auto" | undefined;
        customMilestoneRungs?: {
            days: number;
            label: string;
            isCustom?: boolean | undefined;
        }[] | undefined;
        mergedIntoBehaviorId?: string | undefined;
        mergedFromBehaviorIds?: string[] | undefined;
        mergedAt?: import("../types").Timestamp | undefined;
        archivedAt?: import("../types").Timestamp | undefined;
        streakOverrideStartDate?: string | undefined;
        streakForgiveness?: {
            at: import("../types").Timestamp;
            date: string;
            reason?: string | undefined;
            byCoachId?: string | undefined;
        }[] | undefined;
        streakAttestations?: {
            at: import("../types").Timestamp;
            status: "unknown" | "clean" | "slipped";
            date: string;
            sessionId?: string | undefined;
        }[] | undefined;
        tolerance?: number | undefined;
        pendingTolerance?: {
            value: number;
            effectiveDate: string;
        } | undefined;
        state?: {
            behaviorId: string;
            windows: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            };
            meta: {
                lastUpdatedAt: import("../types").Timestamp;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            };
            goal?: {
                goalLabel: string;
                unit: string;
                goalType: "MAX_PER_DAY" | "MIN_PER_DAY" | "ELIMINATE" | "CUSTOM";
                targetValue?: number | undefined;
            } | undefined;
            meaning?: {
                importance: "HIGH" | "MEDIUM" | "LOW" | "CORE";
                emotionalTone: {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                };
                motivation: {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                };
                selfNarrative: {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                };
                friction?: {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                } | undefined;
            } | undefined;
            struggle?: {
                impulseCount90d: number;
                impulseCount7d: number;
                lapseCount90d: number;
                recencyWeighted: number;
                weight: number;
                lastImpulseAt?: import("../types").Timestamp | undefined;
            } | undefined;
            globalStreaks?: {
                currentStreak: number;
                longestStreak: number;
                currentStreakStartDate?: string | undefined;
                longestStreakStartDate?: string | undefined;
            } | undefined;
            stretches?: {
                longestMs: number;
                longestStartAt?: import("../types").Timestamp | undefined;
                longestEndAt?: import("../types").Timestamp | null | undefined;
                currentStartAt?: import("../types").Timestamp | undefined;
            } | undefined;
            trackingWindows?: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            } | undefined;
            recentSlice?: {
                days: {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }[];
                direction: "IMPROVING" | "DECLINING" | "FLAT" | "MIXED";
                contrast: "LOW" | "MODERATE" | "STRONG";
                salience: "HIGH" | "MEDIUM" | "LOW";
            } | undefined;
            milestoneProgress?: {
                lastAchievedRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                nextRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                currentStreakDays: number;
            } | undefined;
        } | undefined;
        maxTrackedPerDay?: number | undefined;
    }> | undefined;
}>;
export type RecapResponseValue = z.infer<typeof recapResponseValueSchema>;
export declare const daySummarySchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    userId: z.ZodString;
    impulseSessionOutcomesById: z.ZodRecord<z.ZodString, z.ZodEnum<["success", "partial", "setback"]>>;
    behaviorDataTotalByBehaviorId: z.ZodRecord<z.ZodString, z.ZodObject<{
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
    }>>;
    behaviorsById: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        name: z.ZodString;
        trackingType: z.ZodEnum<["counter", "timer", "scale", "occurrence"]>;
        trackingUnit: z.ZodOptional<z.ZodString>;
        baselinePeriod: z.ZodOptional<z.ZodEnum<["daily", "weekly"]>>;
        synonyms: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        streakLabel: z.ZodOptional<z.ZodEnum<["clean", "free", "sober"]>>;
        withdrawalRisk: z.ZodOptional<z.ZodBoolean>;
        defaultTolerance: z.ZodOptional<z.ZodNumber>;
        recapQuestionSequence: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        createdAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        updatedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
    } & {
        id: z.ZodOptional<z.ZodString>;
        description: z.ZodString;
        ordinal: z.ZodDefault<z.ZodNumber>;
        benefits: z.ZodDefault<z.ZodArray<z.ZodUnion<[z.ZodObject<{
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
        drawbacks: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        goal: z.ZodOptional<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
            type: z.ZodLiteral<"eliminate">;
        }, "strip", z.ZodTypeAny, {
            type: "eliminate";
        }, {
            type: "eliminate";
        }>, z.ZodObject<{
            type: z.ZodLiteral<"reduceEveryDay">;
            target: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            type: "reduceEveryDay";
            target: number;
        }, {
            type: "reduceEveryDay";
            target: number;
        }>, z.ZodObject<{
            type: z.ZodLiteral<"reduceIndividualDays">;
            dailyTargets: z.ZodObject<{
                0: z.ZodNumber;
                1: z.ZodNumber;
                2: z.ZodNumber;
                3: z.ZodNumber;
                4: z.ZodNumber;
                5: z.ZodNumber;
                6: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                0: number;
                1: number;
                2: number;
                5: number;
                3: number;
                6: number;
                4: number;
            }, {
                0: number;
                1: number;
                2: number;
                5: number;
                3: number;
                6: number;
                4: number;
            }>;
        }, "strip", z.ZodTypeAny, {
            type: "reduceIndividualDays";
            dailyTargets: {
                0: number;
                1: number;
                2: number;
                5: number;
                3: number;
                6: number;
                4: number;
            };
        }, {
            type: "reduceIndividualDays";
            dailyTargets: {
                0: number;
                1: number;
                2: number;
                5: number;
                3: number;
                6: number;
                4: number;
            };
        }>, z.ZodObject<{
            type: z.ZodLiteral<"contain">;
            allowedWindows: z.ZodArray<z.ZodObject<{
                dayOfWeek: z.ZodNumber;
                startTime: z.ZodString;
                endTime: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                dayOfWeek: number;
                startTime: string;
                endTime: string;
            }, {
                dayOfWeek: number;
                startTime: string;
                endTime: string;
            }>, "many">;
        }, "strip", z.ZodTypeAny, {
            type: "contain";
            allowedWindows: {
                dayOfWeek: number;
                startTime: string;
                endTime: string;
            }[];
        }, {
            type: "contain";
            allowedWindows: {
                dayOfWeek: number;
                startTime: string;
                endTime: string;
            }[];
        }>]>>;
        modality: z.ZodOptional<z.ZodObject<{
            kind: z.ZodEnum<["stop", "step_down", "contain"]>;
            destinationPerDay: z.ZodOptional<z.ZodNumber>;
            doctorLed: z.ZodOptional<z.ZodBoolean>;
            step: z.ZodOptional<z.ZodObject<{
                targetPerDay: z.ZodNumber;
                startDateString: z.ZodString;
                holdDays: z.ZodNumber;
                fromGoal: z.ZodOptional<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
                    type: z.ZodLiteral<"eliminate">;
                }, "strip", z.ZodTypeAny, {
                    type: "eliminate";
                }, {
                    type: "eliminate";
                }>, z.ZodObject<{
                    type: z.ZodLiteral<"reduceEveryDay">;
                    target: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    type: "reduceEveryDay";
                    target: number;
                }, {
                    type: "reduceEveryDay";
                    target: number;
                }>, z.ZodObject<{
                    type: z.ZodLiteral<"reduceIndividualDays">;
                    dailyTargets: z.ZodObject<{
                        0: z.ZodNumber;
                        1: z.ZodNumber;
                        2: z.ZodNumber;
                        3: z.ZodNumber;
                        4: z.ZodNumber;
                        5: z.ZodNumber;
                        6: z.ZodNumber;
                    }, "strip", z.ZodTypeAny, {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    }, {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    }>;
                }, "strip", z.ZodTypeAny, {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                }, {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                }>, z.ZodObject<{
                    type: z.ZodLiteral<"contain">;
                    allowedWindows: z.ZodArray<z.ZodObject<{
                        dayOfWeek: z.ZodNumber;
                        startTime: z.ZodString;
                        endTime: z.ZodString;
                    }, "strip", z.ZodTypeAny, {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }, {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }>, "many">;
                }, "strip", z.ZodTypeAny, {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                }, {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                }>]>>;
            }, "strip", z.ZodTypeAny, {
                targetPerDay: number;
                startDateString: string;
                holdDays: number;
                fromGoal?: {
                    type: "eliminate";
                } | {
                    type: "reduceEveryDay";
                    target: number;
                } | {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                } | {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                } | undefined;
            }, {
                targetPerDay: number;
                startDateString: string;
                holdDays: number;
                fromGoal?: {
                    type: "eliminate";
                } | {
                    type: "reduceEveryDay";
                    target: number;
                } | {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                } | {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                } | undefined;
            }>>;
            chosenAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
        }, "strip", z.ZodTypeAny, {
            kind: "contain" | "stop" | "step_down";
            chosenAt: import("../types").Timestamp;
            destinationPerDay?: number | undefined;
            doctorLed?: boolean | undefined;
            step?: {
                targetPerDay: number;
                startDateString: string;
                holdDays: number;
                fromGoal?: {
                    type: "eliminate";
                } | {
                    type: "reduceEveryDay";
                    target: number;
                } | {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                } | {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                } | undefined;
            } | undefined;
        }, {
            kind: "contain" | "stop" | "step_down";
            chosenAt: import("../types").Timestamp;
            destinationPerDay?: number | undefined;
            doctorLed?: boolean | undefined;
            step?: {
                targetPerDay: number;
                startDateString: string;
                holdDays: number;
                fromGoal?: {
                    type: "eliminate";
                } | {
                    type: "reduceEveryDay";
                    target: number;
                } | {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                } | {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                } | undefined;
            } | undefined;
        }>>;
        withdrawalCheck: z.ZodOptional<z.ZodObject<{
            seizure: z.ZodOptional<z.ZodBoolean>;
            sedatives: z.ZodOptional<z.ZodBoolean>;
            health: z.ZodOptional<z.ZodBoolean>;
            answeredAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        }, "strip", z.ZodTypeAny, {
            answeredAt?: import("../types").Timestamp | undefined;
            seizure?: boolean | undefined;
            sedatives?: boolean | undefined;
            health?: boolean | undefined;
        }, {
            answeredAt?: import("../types").Timestamp | undefined;
            seizure?: boolean | undefined;
            sedatives?: boolean | undefined;
            health?: boolean | undefined;
        }>>;
        lastTrackedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        agreement: z.ZodOptional<z.ZodObject<{
            tacticId: z.ZodString;
            tacticRefPath: z.ZodString;
            tacticTitle: z.ZodString;
            agreedAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
            agreedInSessionId: z.ZodOptional<z.ZodString>;
            lastHonouredAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            honouredCount: z.ZodOptional<z.ZodNumber>;
            lastPassedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            passedCount: z.ZodOptional<z.ZodNumber>;
            lastDeliveredAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            lastDeliveredSessionId: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        }, {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        }>>;
        lastUsedAgreement: z.ZodOptional<z.ZodObject<{
            tacticId: z.ZodString;
            tacticRefPath: z.ZodString;
            tacticTitle: z.ZodString;
            agreedAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
            agreedInSessionId: z.ZodOptional<z.ZodString>;
            lastHonouredAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            honouredCount: z.ZodOptional<z.ZodNumber>;
            lastPassedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            passedCount: z.ZodOptional<z.ZodNumber>;
            lastDeliveredAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            lastDeliveredSessionId: z.ZodOptional<z.ZodString>;
        } & {
            usedAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
        }, "strip", z.ZodTypeAny, {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            usedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        }, {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            usedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        }>>;
        tactics: z.ZodOptional<z.ZodArray<z.ZodType<import("..").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("..").DocumentReferenceLike<unknown>>, "many">>;
        tacticsAgreedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        suppressedTacticIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        initialUsage: z.ZodOptional<z.ZodObject<{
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
        }>>;
        importance: z.ZodOptional<z.ZodNumber>;
        masked: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
        behaviorTemplateId: z.ZodOptional<z.ZodString>;
        color: z.ZodOptional<z.ZodString>;
        behaviorTopicId: z.ZodOptional<z.ZodEnum<[string, ...string[]]>>;
        needsBaselineData: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
        askRecapFirstLast: z.ZodOptional<z.ZodBoolean>;
        timeEachLog: z.ZodOptional<z.ZodBoolean>;
        monitorOnly: z.ZodOptional<z.ZodBoolean>;
        weeklyCheckIn: z.ZodOptional<z.ZodBoolean>;
        changeStage: z.ZodOptional<z.ZodEnum<["precontemplation", "contemplation", "preparation", "action", "maintenance", "relapse"]>>;
        changeStageUpdatedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        changeStageSource: z.ZodOptional<z.ZodEnum<["onboarding", "user", "proposal", "auto"]>>;
        customMilestoneRungs: z.ZodOptional<z.ZodArray<z.ZodObject<{
            days: z.ZodNumber;
            label: z.ZodString;
            isCustom: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            days: number;
            label: string;
            isCustom?: boolean | undefined;
        }, {
            days: number;
            label: string;
            isCustom?: boolean | undefined;
        }>, "many">>;
        mergedIntoBehaviorId: z.ZodOptional<z.ZodString>;
        mergedFromBehaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        mergedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        archivedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        streakOverrideStartDate: z.ZodOptional<z.ZodString>;
        streakForgiveness: z.ZodOptional<z.ZodArray<z.ZodObject<{
            date: z.ZodString;
            reason: z.ZodOptional<z.ZodString>;
            byCoachId: z.ZodOptional<z.ZodString>;
            at: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
        }, "strip", z.ZodTypeAny, {
            at: import("../types").Timestamp;
            date: string;
            reason?: string | undefined;
            byCoachId?: string | undefined;
        }, {
            at: import("../types").Timestamp;
            date: string;
            reason?: string | undefined;
            byCoachId?: string | undefined;
        }>, "many">>;
        streakAttestations: z.ZodOptional<z.ZodArray<z.ZodObject<{
            date: z.ZodString;
            status: z.ZodEnum<["clean", "slipped", "unknown"]>;
            sessionId: z.ZodOptional<z.ZodString>;
            at: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
        }, "strip", z.ZodTypeAny, {
            at: import("../types").Timestamp;
            status: "unknown" | "clean" | "slipped";
            date: string;
            sessionId?: string | undefined;
        }, {
            at: import("../types").Timestamp;
            status: "unknown" | "clean" | "slipped";
            date: string;
            sessionId?: string | undefined;
        }>, "many">>;
        tolerance: z.ZodOptional<z.ZodNumber>;
        pendingTolerance: z.ZodOptional<z.ZodObject<{
            value: z.ZodNumber;
            effectiveDate: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            value: number;
            effectiveDate: string;
        }, {
            value: number;
            effectiveDate: string;
        }>>;
        state: z.ZodOptional<z.ZodObject<{
            behaviorId: z.ZodString;
            goal: z.ZodOptional<z.ZodObject<{
                goalLabel: z.ZodString;
                unit: z.ZodString;
                targetValue: z.ZodOptional<z.ZodNumber>;
                goalType: z.ZodEnum<["MAX_PER_DAY", "MIN_PER_DAY", "ELIMINATE", "CUSTOM"]>;
            }, "strip", z.ZodTypeAny, {
                goalLabel: string;
                unit: string;
                goalType: "MAX_PER_DAY" | "MIN_PER_DAY" | "ELIMINATE" | "CUSTOM";
                targetValue?: number | undefined;
            }, {
                goalLabel: string;
                unit: string;
                goalType: "MAX_PER_DAY" | "MIN_PER_DAY" | "ELIMINATE" | "CUSTOM";
                targetValue?: number | undefined;
            }>>;
            meaning: z.ZodOptional<z.ZodObject<{
                importance: z.ZodEnum<["LOW", "MEDIUM", "HIGH", "CORE"]>;
                emotionalTone: z.ZodObject<{
                    primary: z.ZodEnum<["NEUTRAL", "FRUSTRATED", "ASHAMED", "CONFLICTED", "MOTIVATED", "RESIGNED"]>;
                    confidence: z.ZodEnum<["LOW", "MEDIUM", "HIGH"]>;
                }, "strip", z.ZodTypeAny, {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                }, {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                }>;
                motivation: z.ZodObject<{
                    reasons: z.ZodArray<z.ZodString, "many">;
                    valuesLinked: z.ZodArray<z.ZodString, "many">;
                    avoidanceDriven: z.ZodBoolean;
                }, "strip", z.ZodTypeAny, {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                }, {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                }>;
                selfNarrative: z.ZodObject<{
                    identityStatement: z.ZodOptional<z.ZodString>;
                    perceivedControl: z.ZodEnum<["LOW", "MEDIUM", "HIGH"]>;
                }, "strip", z.ZodTypeAny, {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                }, {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                }>;
                friction: z.ZodOptional<z.ZodObject<{
                    commonTriggers: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
                    highRiskContexts: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
                }, "strip", z.ZodTypeAny, {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                }, {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                importance: "HIGH" | "MEDIUM" | "LOW" | "CORE";
                emotionalTone: {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                };
                motivation: {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                };
                selfNarrative: {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                };
                friction?: {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                } | undefined;
            }, {
                importance: "HIGH" | "MEDIUM" | "LOW" | "CORE";
                emotionalTone: {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                };
                motivation: {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                };
                selfNarrative: {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                };
                friction?: {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                } | undefined;
            }>>;
            struggle: z.ZodOptional<z.ZodObject<{
                impulseCount90d: z.ZodNumber;
                impulseCount7d: z.ZodNumber;
                lapseCount90d: z.ZodNumber;
                recencyWeighted: z.ZodNumber;
                weight: z.ZodNumber;
                lastImpulseAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            }, "strip", z.ZodTypeAny, {
                impulseCount90d: number;
                impulseCount7d: number;
                lapseCount90d: number;
                recencyWeighted: number;
                weight: number;
                lastImpulseAt?: import("../types").Timestamp | undefined;
            }, {
                impulseCount90d: number;
                impulseCount7d: number;
                lapseCount90d: number;
                recencyWeighted: number;
                weight: number;
                lastImpulseAt?: import("../types").Timestamp | undefined;
            }>>;
            globalStreaks: z.ZodOptional<z.ZodObject<{
                currentStreak: z.ZodNumber;
                longestStreak: z.ZodNumber;
                currentStreakStartDate: z.ZodOptional<z.ZodString>;
                longestStreakStartDate: z.ZodOptional<z.ZodString>;
            }, "strip", z.ZodTypeAny, {
                currentStreak: number;
                longestStreak: number;
                currentStreakStartDate?: string | undefined;
                longestStreakStartDate?: string | undefined;
            }, {
                currentStreak: number;
                longestStreak: number;
                currentStreakStartDate?: string | undefined;
                longestStreakStartDate?: string | undefined;
            }>>;
            stretches: z.ZodOptional<z.ZodObject<{
                longestMs: z.ZodNumber;
                longestStartAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
                longestEndAt: z.ZodOptional<z.ZodNullable<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>>;
                currentStartAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            }, "strip", z.ZodTypeAny, {
                longestMs: number;
                longestStartAt?: import("../types").Timestamp | undefined;
                longestEndAt?: import("../types").Timestamp | null | undefined;
                currentStartAt?: import("../types").Timestamp | undefined;
            }, {
                longestMs: number;
                longestStartAt?: import("../types").Timestamp | undefined;
                longestEndAt?: import("../types").Timestamp | null | undefined;
                currentStartAt?: import("../types").Timestamp | undefined;
            }>>;
            windows: z.ZodObject<{
                short: z.ZodObject<{
                    windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
                    adherenceRate: z.ZodNumber;
                    averageMeasured: z.ZodOptional<z.ZodNumber>;
                    trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
                    stability: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
                    streaks: z.ZodObject<{
                        longestMet: z.ZodNumber;
                        currentMet: z.ZodNumber;
                        currentFail: z.ZodNumber;
                    }, "strip", z.ZodTypeAny, {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    }, {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    }>;
                    recencyWeightedScore: z.ZodNumber;
                    sampleCount: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }, {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }>;
                medium: z.ZodObject<{
                    windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
                    adherenceRate: z.ZodNumber;
                    averageMeasured: z.ZodOptional<z.ZodNumber>;
                    trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
                    stability: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
                    streaks: z.ZodObject<{
                        longestMet: z.ZodNumber;
                        currentMet: z.ZodNumber;
                        currentFail: z.ZodNumber;
                    }, "strip", z.ZodTypeAny, {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    }, {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    }>;
                    recencyWeightedScore: z.ZodNumber;
                    sampleCount: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }, {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }>;
                long: z.ZodObject<{
                    windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
                    adherenceRate: z.ZodNumber;
                    averageMeasured: z.ZodOptional<z.ZodNumber>;
                    trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
                    stability: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
                    streaks: z.ZodObject<{
                        longestMet: z.ZodNumber;
                        currentMet: z.ZodNumber;
                        currentFail: z.ZodNumber;
                    }, "strip", z.ZodTypeAny, {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    }, {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    }>;
                    recencyWeightedScore: z.ZodNumber;
                    sampleCount: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }, {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }>;
            }, "strip", z.ZodTypeAny, {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            }, {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            }>;
            trackingWindows: z.ZodOptional<z.ZodObject<{
                short: z.ZodObject<{
                    windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
                    averageMeasured: z.ZodOptional<z.ZodNumber>;
                    trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
                    stability: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
                    sampleCount: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }, {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }>;
                medium: z.ZodObject<{
                    windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
                    averageMeasured: z.ZodOptional<z.ZodNumber>;
                    trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
                    stability: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
                    sampleCount: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }, {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }>;
                long: z.ZodObject<{
                    windowSizeDays: z.ZodUnion<[z.ZodLiteral<7>, z.ZodLiteral<30>, z.ZodLiteral<90>]>;
                    averageMeasured: z.ZodOptional<z.ZodNumber>;
                    trend: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
                    stability: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
                    sampleCount: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }, {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                }>;
            }, "strip", z.ZodTypeAny, {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            }, {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            }>>;
            recentSlice: z.ZodOptional<z.ZodObject<{
                days: z.ZodArray<z.ZodObject<{
                    offset: z.ZodNumber;
                    measured: z.ZodNumber;
                    status: z.ZodEnum<["MET", "NOT_MET_FAIL", "UNSPECIFIED_FOR_DAY"]>;
                    confirmed: z.ZodOptional<z.ZodBoolean>;
                }, "strip", z.ZodTypeAny, {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }, {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }>, "many">;
                direction: z.ZodEnum<["IMPROVING", "DECLINING", "FLAT", "MIXED"]>;
                contrast: z.ZodEnum<["LOW", "MODERATE", "STRONG"]>;
                salience: z.ZodEnum<["LOW", "MEDIUM", "HIGH"]>;
            }, "strip", z.ZodTypeAny, {
                days: {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }[];
                direction: "IMPROVING" | "DECLINING" | "FLAT" | "MIXED";
                contrast: "LOW" | "MODERATE" | "STRONG";
                salience: "HIGH" | "MEDIUM" | "LOW";
            }, {
                days: {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }[];
                direction: "IMPROVING" | "DECLINING" | "FLAT" | "MIXED";
                contrast: "LOW" | "MODERATE" | "STRONG";
                salience: "HIGH" | "MEDIUM" | "LOW";
            }>>;
            milestoneProgress: z.ZodOptional<z.ZodObject<{
                lastAchievedRung: z.ZodNullable<z.ZodObject<{
                    days: z.ZodNumber;
                    label: z.ZodString;
                    isCustom: z.ZodOptional<z.ZodBoolean>;
                }, "strip", z.ZodTypeAny, {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                }, {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                }>>;
                nextRung: z.ZodNullable<z.ZodObject<{
                    days: z.ZodNumber;
                    label: z.ZodString;
                    isCustom: z.ZodOptional<z.ZodBoolean>;
                }, "strip", z.ZodTypeAny, {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                }, {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                }>>;
                currentStreakDays: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                lastAchievedRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                nextRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                currentStreakDays: number;
            }, {
                lastAchievedRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                nextRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                currentStreakDays: number;
            }>>;
            meta: z.ZodObject<{
                lastUpdatedAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
                dataCompleteness: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
            }, "strip", z.ZodTypeAny, {
                lastUpdatedAt: import("../types").Timestamp;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            }, {
                lastUpdatedAt: import("../types").Timestamp;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            }>;
        }, "strip", z.ZodTypeAny, {
            behaviorId: string;
            windows: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            };
            meta: {
                lastUpdatedAt: import("../types").Timestamp;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            };
            goal?: {
                goalLabel: string;
                unit: string;
                goalType: "MAX_PER_DAY" | "MIN_PER_DAY" | "ELIMINATE" | "CUSTOM";
                targetValue?: number | undefined;
            } | undefined;
            meaning?: {
                importance: "HIGH" | "MEDIUM" | "LOW" | "CORE";
                emotionalTone: {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                };
                motivation: {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                };
                selfNarrative: {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                };
                friction?: {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                } | undefined;
            } | undefined;
            struggle?: {
                impulseCount90d: number;
                impulseCount7d: number;
                lapseCount90d: number;
                recencyWeighted: number;
                weight: number;
                lastImpulseAt?: import("../types").Timestamp | undefined;
            } | undefined;
            globalStreaks?: {
                currentStreak: number;
                longestStreak: number;
                currentStreakStartDate?: string | undefined;
                longestStreakStartDate?: string | undefined;
            } | undefined;
            stretches?: {
                longestMs: number;
                longestStartAt?: import("../types").Timestamp | undefined;
                longestEndAt?: import("../types").Timestamp | null | undefined;
                currentStartAt?: import("../types").Timestamp | undefined;
            } | undefined;
            trackingWindows?: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            } | undefined;
            recentSlice?: {
                days: {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }[];
                direction: "IMPROVING" | "DECLINING" | "FLAT" | "MIXED";
                contrast: "LOW" | "MODERATE" | "STRONG";
                salience: "HIGH" | "MEDIUM" | "LOW";
            } | undefined;
            milestoneProgress?: {
                lastAchievedRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                nextRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                currentStreakDays: number;
            } | undefined;
        }, {
            behaviorId: string;
            windows: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            };
            meta: {
                lastUpdatedAt: import("../types").Timestamp;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            };
            goal?: {
                goalLabel: string;
                unit: string;
                goalType: "MAX_PER_DAY" | "MIN_PER_DAY" | "ELIMINATE" | "CUSTOM";
                targetValue?: number | undefined;
            } | undefined;
            meaning?: {
                importance: "HIGH" | "MEDIUM" | "LOW" | "CORE";
                emotionalTone: {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                };
                motivation: {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                };
                selfNarrative: {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                };
                friction?: {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                } | undefined;
            } | undefined;
            struggle?: {
                impulseCount90d: number;
                impulseCount7d: number;
                lapseCount90d: number;
                recencyWeighted: number;
                weight: number;
                lastImpulseAt?: import("../types").Timestamp | undefined;
            } | undefined;
            globalStreaks?: {
                currentStreak: number;
                longestStreak: number;
                currentStreakStartDate?: string | undefined;
                longestStreakStartDate?: string | undefined;
            } | undefined;
            stretches?: {
                longestMs: number;
                longestStartAt?: import("../types").Timestamp | undefined;
                longestEndAt?: import("../types").Timestamp | null | undefined;
                currentStartAt?: import("../types").Timestamp | undefined;
            } | undefined;
            trackingWindows?: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            } | undefined;
            recentSlice?: {
                days: {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }[];
                direction: "IMPROVING" | "DECLINING" | "FLAT" | "MIXED";
                contrast: "LOW" | "MODERATE" | "STRONG";
                salience: "HIGH" | "MEDIUM" | "LOW";
            } | undefined;
            milestoneProgress?: {
                lastAchievedRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                nextRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                currentStreakDays: number;
            } | undefined;
        }>>;
        maxTrackedPerDay: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        trackingType: "counter" | "timer" | "scale" | "occurrence";
        description: string;
        ordinal: number;
        benefits: {
            text: string;
            need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
        }[];
        drawbacks: string[];
        masked: boolean;
        needsBaselineData: boolean;
        id?: string | undefined;
        createdAt?: import("../types").Timestamp | undefined;
        updatedAt?: import("../types").Timestamp | undefined;
        trackingUnit?: string | undefined;
        baselinePeriod?: "daily" | "weekly" | undefined;
        color?: string | undefined;
        synonyms?: string[] | undefined;
        streakLabel?: "clean" | "free" | "sober" | undefined;
        withdrawalRisk?: boolean | undefined;
        defaultTolerance?: number | undefined;
        recapQuestionSequence?: string[] | undefined;
        importance?: number | undefined;
        goal?: {
            type: "eliminate";
        } | {
            type: "reduceEveryDay";
            target: number;
        } | {
            type: "reduceIndividualDays";
            dailyTargets: {
                0: number;
                1: number;
                2: number;
                5: number;
                3: number;
                6: number;
                4: number;
            };
        } | {
            type: "contain";
            allowedWindows: {
                dayOfWeek: number;
                startTime: string;
                endTime: string;
            }[];
        } | undefined;
        modality?: {
            kind: "contain" | "stop" | "step_down";
            chosenAt: import("../types").Timestamp;
            destinationPerDay?: number | undefined;
            doctorLed?: boolean | undefined;
            step?: {
                targetPerDay: number;
                startDateString: string;
                holdDays: number;
                fromGoal?: {
                    type: "eliminate";
                } | {
                    type: "reduceEveryDay";
                    target: number;
                } | {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                } | {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                } | undefined;
            } | undefined;
        } | undefined;
        withdrawalCheck?: {
            answeredAt?: import("../types").Timestamp | undefined;
            seizure?: boolean | undefined;
            sedatives?: boolean | undefined;
            health?: boolean | undefined;
        } | undefined;
        lastTrackedAt?: import("../types").Timestamp | undefined;
        agreement?: {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        } | undefined;
        lastUsedAgreement?: {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            usedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        } | undefined;
        tactics?: import("..").DocumentReferenceLike<unknown>[] | undefined;
        tacticsAgreedAt?: import("../types").Timestamp | undefined;
        suppressedTacticIds?: string[] | undefined;
        initialUsage?: {
            value?: number | undefined;
            behaviorId?: string | undefined;
            behaviorName?: string | undefined;
            behaviorTrackingUnit?: string | undefined;
            trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
            formattedValue?: string | undefined;
            period?: "daily" | "weekly" | undefined;
        } | undefined;
        behaviorTemplateId?: string | undefined;
        behaviorTopicId?: string | undefined;
        askRecapFirstLast?: boolean | undefined;
        timeEachLog?: boolean | undefined;
        monitorOnly?: boolean | undefined;
        weeklyCheckIn?: boolean | undefined;
        changeStage?: "precontemplation" | "contemplation" | "preparation" | "action" | "maintenance" | "relapse" | undefined;
        changeStageUpdatedAt?: import("../types").Timestamp | undefined;
        changeStageSource?: "user" | "onboarding" | "proposal" | "auto" | undefined;
        customMilestoneRungs?: {
            days: number;
            label: string;
            isCustom?: boolean | undefined;
        }[] | undefined;
        mergedIntoBehaviorId?: string | undefined;
        mergedFromBehaviorIds?: string[] | undefined;
        mergedAt?: import("../types").Timestamp | undefined;
        archivedAt?: import("../types").Timestamp | undefined;
        streakOverrideStartDate?: string | undefined;
        streakForgiveness?: {
            at: import("../types").Timestamp;
            date: string;
            reason?: string | undefined;
            byCoachId?: string | undefined;
        }[] | undefined;
        streakAttestations?: {
            at: import("../types").Timestamp;
            status: "unknown" | "clean" | "slipped";
            date: string;
            sessionId?: string | undefined;
        }[] | undefined;
        tolerance?: number | undefined;
        pendingTolerance?: {
            value: number;
            effectiveDate: string;
        } | undefined;
        state?: {
            behaviorId: string;
            windows: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            };
            meta: {
                lastUpdatedAt: import("../types").Timestamp;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            };
            goal?: {
                goalLabel: string;
                unit: string;
                goalType: "MAX_PER_DAY" | "MIN_PER_DAY" | "ELIMINATE" | "CUSTOM";
                targetValue?: number | undefined;
            } | undefined;
            meaning?: {
                importance: "HIGH" | "MEDIUM" | "LOW" | "CORE";
                emotionalTone: {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                };
                motivation: {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                };
                selfNarrative: {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                };
                friction?: {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                } | undefined;
            } | undefined;
            struggle?: {
                impulseCount90d: number;
                impulseCount7d: number;
                lapseCount90d: number;
                recencyWeighted: number;
                weight: number;
                lastImpulseAt?: import("../types").Timestamp | undefined;
            } | undefined;
            globalStreaks?: {
                currentStreak: number;
                longestStreak: number;
                currentStreakStartDate?: string | undefined;
                longestStreakStartDate?: string | undefined;
            } | undefined;
            stretches?: {
                longestMs: number;
                longestStartAt?: import("../types").Timestamp | undefined;
                longestEndAt?: import("../types").Timestamp | null | undefined;
                currentStartAt?: import("../types").Timestamp | undefined;
            } | undefined;
            trackingWindows?: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            } | undefined;
            recentSlice?: {
                days: {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }[];
                direction: "IMPROVING" | "DECLINING" | "FLAT" | "MIXED";
                contrast: "LOW" | "MODERATE" | "STRONG";
                salience: "HIGH" | "MEDIUM" | "LOW";
            } | undefined;
            milestoneProgress?: {
                lastAchievedRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                nextRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                currentStreakDays: number;
            } | undefined;
        } | undefined;
        maxTrackedPerDay?: number | undefined;
    }, {
        name: string;
        trackingType: "counter" | "timer" | "scale" | "occurrence";
        description: string;
        id?: string | undefined;
        createdAt?: import("../types").Timestamp | undefined;
        updatedAt?: import("../types").Timestamp | undefined;
        trackingUnit?: string | undefined;
        baselinePeriod?: "daily" | "weekly" | undefined;
        color?: string | undefined;
        synonyms?: string[] | undefined;
        streakLabel?: "clean" | "free" | "sober" | undefined;
        withdrawalRisk?: boolean | undefined;
        defaultTolerance?: number | undefined;
        recapQuestionSequence?: string[] | undefined;
        importance?: number | undefined;
        goal?: {
            type: "eliminate";
        } | {
            type: "reduceEveryDay";
            target: number;
        } | {
            type: "reduceIndividualDays";
            dailyTargets: {
                0: number;
                1: number;
                2: number;
                5: number;
                3: number;
                6: number;
                4: number;
            };
        } | {
            type: "contain";
            allowedWindows: {
                dayOfWeek: number;
                startTime: string;
                endTime: string;
            }[];
        } | undefined;
        ordinal?: number | undefined;
        benefits?: (string | {
            text: string;
            need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
        })[] | undefined;
        drawbacks?: string[] | undefined;
        modality?: {
            kind: "contain" | "stop" | "step_down";
            chosenAt: import("../types").Timestamp;
            destinationPerDay?: number | undefined;
            doctorLed?: boolean | undefined;
            step?: {
                targetPerDay: number;
                startDateString: string;
                holdDays: number;
                fromGoal?: {
                    type: "eliminate";
                } | {
                    type: "reduceEveryDay";
                    target: number;
                } | {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                } | {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                } | undefined;
            } | undefined;
        } | undefined;
        withdrawalCheck?: {
            answeredAt?: import("../types").Timestamp | undefined;
            seizure?: boolean | undefined;
            sedatives?: boolean | undefined;
            health?: boolean | undefined;
        } | undefined;
        lastTrackedAt?: import("../types").Timestamp | undefined;
        agreement?: {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        } | undefined;
        lastUsedAgreement?: {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            usedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        } | undefined;
        tactics?: import("..").DocumentReferenceLike<unknown>[] | undefined;
        tacticsAgreedAt?: import("../types").Timestamp | undefined;
        suppressedTacticIds?: string[] | undefined;
        initialUsage?: {
            value?: number | undefined;
            behaviorId?: string | undefined;
            behaviorName?: string | undefined;
            behaviorTrackingUnit?: string | undefined;
            trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
            formattedValue?: string | undefined;
            period?: "daily" | "weekly" | undefined;
        } | undefined;
        masked?: boolean | undefined;
        behaviorTemplateId?: string | undefined;
        behaviorTopicId?: string | undefined;
        needsBaselineData?: boolean | undefined;
        askRecapFirstLast?: boolean | undefined;
        timeEachLog?: boolean | undefined;
        monitorOnly?: boolean | undefined;
        weeklyCheckIn?: boolean | undefined;
        changeStage?: "precontemplation" | "contemplation" | "preparation" | "action" | "maintenance" | "relapse" | undefined;
        changeStageUpdatedAt?: import("../types").Timestamp | undefined;
        changeStageSource?: "user" | "onboarding" | "proposal" | "auto" | undefined;
        customMilestoneRungs?: {
            days: number;
            label: string;
            isCustom?: boolean | undefined;
        }[] | undefined;
        mergedIntoBehaviorId?: string | undefined;
        mergedFromBehaviorIds?: string[] | undefined;
        mergedAt?: import("../types").Timestamp | undefined;
        archivedAt?: import("../types").Timestamp | undefined;
        streakOverrideStartDate?: string | undefined;
        streakForgiveness?: {
            at: import("../types").Timestamp;
            date: string;
            reason?: string | undefined;
            byCoachId?: string | undefined;
        }[] | undefined;
        streakAttestations?: {
            at: import("../types").Timestamp;
            status: "unknown" | "clean" | "slipped";
            date: string;
            sessionId?: string | undefined;
        }[] | undefined;
        tolerance?: number | undefined;
        pendingTolerance?: {
            value: number;
            effectiveDate: string;
        } | undefined;
        state?: {
            behaviorId: string;
            windows: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            };
            meta: {
                lastUpdatedAt: import("../types").Timestamp;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            };
            goal?: {
                goalLabel: string;
                unit: string;
                goalType: "MAX_PER_DAY" | "MIN_PER_DAY" | "ELIMINATE" | "CUSTOM";
                targetValue?: number | undefined;
            } | undefined;
            meaning?: {
                importance: "HIGH" | "MEDIUM" | "LOW" | "CORE";
                emotionalTone: {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                };
                motivation: {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                };
                selfNarrative: {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                };
                friction?: {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                } | undefined;
            } | undefined;
            struggle?: {
                impulseCount90d: number;
                impulseCount7d: number;
                lapseCount90d: number;
                recencyWeighted: number;
                weight: number;
                lastImpulseAt?: import("../types").Timestamp | undefined;
            } | undefined;
            globalStreaks?: {
                currentStreak: number;
                longestStreak: number;
                currentStreakStartDate?: string | undefined;
                longestStreakStartDate?: string | undefined;
            } | undefined;
            stretches?: {
                longestMs: number;
                longestStartAt?: import("../types").Timestamp | undefined;
                longestEndAt?: import("../types").Timestamp | null | undefined;
                currentStartAt?: import("../types").Timestamp | undefined;
            } | undefined;
            trackingWindows?: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            } | undefined;
            recentSlice?: {
                days: {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }[];
                direction: "IMPROVING" | "DECLINING" | "FLAT" | "MIXED";
                contrast: "LOW" | "MODERATE" | "STRONG";
                salience: "HIGH" | "MEDIUM" | "LOW";
            } | undefined;
            milestoneProgress?: {
                lastAchievedRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                nextRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                currentStreakDays: number;
            } | undefined;
        } | undefined;
        maxTrackedPerDay?: number | undefined;
    }>>>;
    tacticsUsed: z.ZodDefault<z.ZodArray<z.ZodAny, "many">>;
    summaryText: z.ZodNullable<z.ZodString>;
    supportGroupSummariesById: z.ZodRecord<z.ZodString, z.ZodObject<{
        summary: z.ZodString;
        outcome: z.ZodOptional<z.ZodEnum<["success", "partial", "setback"]>>;
    }, "strip", z.ZodTypeAny, {
        summary: string;
        outcome?: "success" | "partial" | "setback" | undefined;
    }, {
        summary: string;
        outcome?: "success" | "partial" | "setback" | undefined;
    }>>;
    supportGroupPermissionsById: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        dayOutcomes: z.ZodDefault<z.ZodBoolean>;
        impulseMoments: z.ZodDefault<z.ZodBoolean>;
        summary: z.ZodDefault<z.ZodBoolean>;
        sessions: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        summary: boolean;
        dayOutcomes: boolean;
        impulseMoments: boolean;
        sessions: boolean;
    }, {
        summary?: boolean | undefined;
        dayOutcomes?: boolean | undefined;
        impulseMoments?: boolean | undefined;
        sessions?: boolean | undefined;
    }>>>;
    sharedWithUserIds: z.ZodArray<z.ZodString, "many">;
    goalComparisonByBehaviorId: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        goalLabel: z.ZodString;
        unit: z.ZodString;
        measured: z.ZodNumber;
        targetValue: z.ZodOptional<z.ZodNumber>;
        status: z.ZodEnum<["MET", "NOT_MET_FAIL", "UNSPECIFIED_FOR_DAY", "NO_GOAL"]>;
    }, "strip", z.ZodTypeAny, {
        status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY" | "NO_GOAL";
        goalLabel: string;
        unit: string;
        measured: number;
        targetValue?: number | undefined;
    }, {
        status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY" | "NO_GOAL";
        goalLabel: string;
        unit: string;
        measured: number;
        targetValue?: number | undefined;
    }>>>;
    impulsesBySessionId: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        behaviorIds: z.ZodArray<z.ZodString, "many">;
        actedOnUrge: z.ZodBoolean;
    }, "strip", z.ZodTypeAny, {
        behaviorIds: string[];
        actedOnUrge: boolean;
    }, {
        behaviorIds: string[];
        actedOnUrge: boolean;
    }>>>;
    behaviorDayBoundsByBehaviorId: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        firstAt: z.ZodOptional<z.ZodNullable<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>>;
        lastAt: z.ZodOptional<z.ZodNullable<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>>;
        firstAtConfirmed: z.ZodOptional<z.ZodBoolean>;
        lastAtConfirmed: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        firstAt?: import("../types").Timestamp | null | undefined;
        lastAt?: import("../types").Timestamp | null | undefined;
        firstAtConfirmed?: boolean | undefined;
        lastAtConfirmed?: boolean | undefined;
    }, {
        firstAt?: import("../types").Timestamp | null | undefined;
        lastAt?: import("../types").Timestamp | null | undefined;
        firstAtConfirmed?: boolean | undefined;
        lastAtConfirmed?: boolean | undefined;
    }>>>;
    dayTotalsConfirmedAt: z.ZodNullable<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
    /** The conversation the day was confirmed in: what the journal opens for it. */
    recapSessionId: z.ZodOptional<z.ZodString>;
    recapStartedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
    recapCutoffTime: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
    supportGroupNotificationSentAtById: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>>;
    createdAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
    updatedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
}, "strip", z.ZodTypeAny, {
    userId: string;
    dayTotalsConfirmedAt: import("../types").Timestamp | null;
    summaryText: string | null;
    impulseSessionOutcomesById: Record<string, "success" | "partial" | "setback">;
    behaviorDataTotalByBehaviorId: Record<string, {
        value?: number | undefined;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        behaviorTrackingUnit?: string | undefined;
        trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
        formattedValue?: string | undefined;
        period?: "daily" | "weekly" | undefined;
    }>;
    tacticsUsed: any[];
    supportGroupSummariesById: Record<string, {
        summary: string;
        outcome?: "success" | "partial" | "setback" | undefined;
    }>;
    sharedWithUserIds: string[];
    id?: string | undefined;
    createdAt?: import("../types").Timestamp | undefined;
    updatedAt?: import("../types").Timestamp | undefined;
    goalComparisonByBehaviorId?: Record<string, {
        status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY" | "NO_GOAL";
        goalLabel: string;
        unit: string;
        measured: number;
        targetValue?: number | undefined;
    }> | undefined;
    behaviorsById?: Record<string, {
        name: string;
        trackingType: "counter" | "timer" | "scale" | "occurrence";
        description: string;
        ordinal: number;
        benefits: {
            text: string;
            need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
        }[];
        drawbacks: string[];
        masked: boolean;
        needsBaselineData: boolean;
        id?: string | undefined;
        createdAt?: import("../types").Timestamp | undefined;
        updatedAt?: import("../types").Timestamp | undefined;
        trackingUnit?: string | undefined;
        baselinePeriod?: "daily" | "weekly" | undefined;
        color?: string | undefined;
        synonyms?: string[] | undefined;
        streakLabel?: "clean" | "free" | "sober" | undefined;
        withdrawalRisk?: boolean | undefined;
        defaultTolerance?: number | undefined;
        recapQuestionSequence?: string[] | undefined;
        importance?: number | undefined;
        goal?: {
            type: "eliminate";
        } | {
            type: "reduceEveryDay";
            target: number;
        } | {
            type: "reduceIndividualDays";
            dailyTargets: {
                0: number;
                1: number;
                2: number;
                5: number;
                3: number;
                6: number;
                4: number;
            };
        } | {
            type: "contain";
            allowedWindows: {
                dayOfWeek: number;
                startTime: string;
                endTime: string;
            }[];
        } | undefined;
        modality?: {
            kind: "contain" | "stop" | "step_down";
            chosenAt: import("../types").Timestamp;
            destinationPerDay?: number | undefined;
            doctorLed?: boolean | undefined;
            step?: {
                targetPerDay: number;
                startDateString: string;
                holdDays: number;
                fromGoal?: {
                    type: "eliminate";
                } | {
                    type: "reduceEveryDay";
                    target: number;
                } | {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                } | {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                } | undefined;
            } | undefined;
        } | undefined;
        withdrawalCheck?: {
            answeredAt?: import("../types").Timestamp | undefined;
            seizure?: boolean | undefined;
            sedatives?: boolean | undefined;
            health?: boolean | undefined;
        } | undefined;
        lastTrackedAt?: import("../types").Timestamp | undefined;
        agreement?: {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        } | undefined;
        lastUsedAgreement?: {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            usedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        } | undefined;
        tactics?: import("..").DocumentReferenceLike<unknown>[] | undefined;
        tacticsAgreedAt?: import("../types").Timestamp | undefined;
        suppressedTacticIds?: string[] | undefined;
        initialUsage?: {
            value?: number | undefined;
            behaviorId?: string | undefined;
            behaviorName?: string | undefined;
            behaviorTrackingUnit?: string | undefined;
            trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
            formattedValue?: string | undefined;
            period?: "daily" | "weekly" | undefined;
        } | undefined;
        behaviorTemplateId?: string | undefined;
        behaviorTopicId?: string | undefined;
        askRecapFirstLast?: boolean | undefined;
        timeEachLog?: boolean | undefined;
        monitorOnly?: boolean | undefined;
        weeklyCheckIn?: boolean | undefined;
        changeStage?: "precontemplation" | "contemplation" | "preparation" | "action" | "maintenance" | "relapse" | undefined;
        changeStageUpdatedAt?: import("../types").Timestamp | undefined;
        changeStageSource?: "user" | "onboarding" | "proposal" | "auto" | undefined;
        customMilestoneRungs?: {
            days: number;
            label: string;
            isCustom?: boolean | undefined;
        }[] | undefined;
        mergedIntoBehaviorId?: string | undefined;
        mergedFromBehaviorIds?: string[] | undefined;
        mergedAt?: import("../types").Timestamp | undefined;
        archivedAt?: import("../types").Timestamp | undefined;
        streakOverrideStartDate?: string | undefined;
        streakForgiveness?: {
            at: import("../types").Timestamp;
            date: string;
            reason?: string | undefined;
            byCoachId?: string | undefined;
        }[] | undefined;
        streakAttestations?: {
            at: import("../types").Timestamp;
            status: "unknown" | "clean" | "slipped";
            date: string;
            sessionId?: string | undefined;
        }[] | undefined;
        tolerance?: number | undefined;
        pendingTolerance?: {
            value: number;
            effectiveDate: string;
        } | undefined;
        state?: {
            behaviorId: string;
            windows: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            };
            meta: {
                lastUpdatedAt: import("../types").Timestamp;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            };
            goal?: {
                goalLabel: string;
                unit: string;
                goalType: "MAX_PER_DAY" | "MIN_PER_DAY" | "ELIMINATE" | "CUSTOM";
                targetValue?: number | undefined;
            } | undefined;
            meaning?: {
                importance: "HIGH" | "MEDIUM" | "LOW" | "CORE";
                emotionalTone: {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                };
                motivation: {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                };
                selfNarrative: {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                };
                friction?: {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                } | undefined;
            } | undefined;
            struggle?: {
                impulseCount90d: number;
                impulseCount7d: number;
                lapseCount90d: number;
                recencyWeighted: number;
                weight: number;
                lastImpulseAt?: import("../types").Timestamp | undefined;
            } | undefined;
            globalStreaks?: {
                currentStreak: number;
                longestStreak: number;
                currentStreakStartDate?: string | undefined;
                longestStreakStartDate?: string | undefined;
            } | undefined;
            stretches?: {
                longestMs: number;
                longestStartAt?: import("../types").Timestamp | undefined;
                longestEndAt?: import("../types").Timestamp | null | undefined;
                currentStartAt?: import("../types").Timestamp | undefined;
            } | undefined;
            trackingWindows?: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            } | undefined;
            recentSlice?: {
                days: {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }[];
                direction: "IMPROVING" | "DECLINING" | "FLAT" | "MIXED";
                contrast: "LOW" | "MODERATE" | "STRONG";
                salience: "HIGH" | "MEDIUM" | "LOW";
            } | undefined;
            milestoneProgress?: {
                lastAchievedRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                nextRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                currentStreakDays: number;
            } | undefined;
        } | undefined;
        maxTrackedPerDay?: number | undefined;
    }> | undefined;
    supportGroupPermissionsById?: Record<string, {
        summary: boolean;
        dayOutcomes: boolean;
        impulseMoments: boolean;
        sessions: boolean;
    }> | undefined;
    impulsesBySessionId?: Record<string, {
        behaviorIds: string[];
        actedOnUrge: boolean;
    }> | undefined;
    behaviorDayBoundsByBehaviorId?: Record<string, {
        firstAt?: import("../types").Timestamp | null | undefined;
        lastAt?: import("../types").Timestamp | null | undefined;
        firstAtConfirmed?: boolean | undefined;
        lastAtConfirmed?: boolean | undefined;
    }> | undefined;
    recapSessionId?: string | undefined;
    recapStartedAt?: import("../types").Timestamp | undefined;
    recapCutoffTime?: import("../types").Timestamp | undefined;
    supportGroupNotificationSentAtById?: Record<string, import("../types").Timestamp> | undefined;
}, {
    userId: string;
    dayTotalsConfirmedAt: import("../types").Timestamp | null;
    summaryText: string | null;
    impulseSessionOutcomesById: Record<string, "success" | "partial" | "setback">;
    behaviorDataTotalByBehaviorId: Record<string, {
        value?: number | undefined;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        behaviorTrackingUnit?: string | undefined;
        trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
        formattedValue?: string | undefined;
        period?: "daily" | "weekly" | undefined;
    }>;
    supportGroupSummariesById: Record<string, {
        summary: string;
        outcome?: "success" | "partial" | "setback" | undefined;
    }>;
    sharedWithUserIds: string[];
    id?: string | undefined;
    createdAt?: import("../types").Timestamp | undefined;
    updatedAt?: import("../types").Timestamp | undefined;
    goalComparisonByBehaviorId?: Record<string, {
        status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY" | "NO_GOAL";
        goalLabel: string;
        unit: string;
        measured: number;
        targetValue?: number | undefined;
    }> | undefined;
    behaviorsById?: Record<string, {
        name: string;
        trackingType: "counter" | "timer" | "scale" | "occurrence";
        description: string;
        id?: string | undefined;
        createdAt?: import("../types").Timestamp | undefined;
        updatedAt?: import("../types").Timestamp | undefined;
        trackingUnit?: string | undefined;
        baselinePeriod?: "daily" | "weekly" | undefined;
        color?: string | undefined;
        synonyms?: string[] | undefined;
        streakLabel?: "clean" | "free" | "sober" | undefined;
        withdrawalRisk?: boolean | undefined;
        defaultTolerance?: number | undefined;
        recapQuestionSequence?: string[] | undefined;
        importance?: number | undefined;
        goal?: {
            type: "eliminate";
        } | {
            type: "reduceEveryDay";
            target: number;
        } | {
            type: "reduceIndividualDays";
            dailyTargets: {
                0: number;
                1: number;
                2: number;
                5: number;
                3: number;
                6: number;
                4: number;
            };
        } | {
            type: "contain";
            allowedWindows: {
                dayOfWeek: number;
                startTime: string;
                endTime: string;
            }[];
        } | undefined;
        ordinal?: number | undefined;
        benefits?: (string | {
            text: string;
            need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
        })[] | undefined;
        drawbacks?: string[] | undefined;
        modality?: {
            kind: "contain" | "stop" | "step_down";
            chosenAt: import("../types").Timestamp;
            destinationPerDay?: number | undefined;
            doctorLed?: boolean | undefined;
            step?: {
                targetPerDay: number;
                startDateString: string;
                holdDays: number;
                fromGoal?: {
                    type: "eliminate";
                } | {
                    type: "reduceEveryDay";
                    target: number;
                } | {
                    type: "reduceIndividualDays";
                    dailyTargets: {
                        0: number;
                        1: number;
                        2: number;
                        5: number;
                        3: number;
                        6: number;
                        4: number;
                    };
                } | {
                    type: "contain";
                    allowedWindows: {
                        dayOfWeek: number;
                        startTime: string;
                        endTime: string;
                    }[];
                } | undefined;
            } | undefined;
        } | undefined;
        withdrawalCheck?: {
            answeredAt?: import("../types").Timestamp | undefined;
            seizure?: boolean | undefined;
            sedatives?: boolean | undefined;
            health?: boolean | undefined;
        } | undefined;
        lastTrackedAt?: import("../types").Timestamp | undefined;
        agreement?: {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        } | undefined;
        lastUsedAgreement?: {
            tacticId: string;
            tacticRefPath: string;
            tacticTitle: string;
            agreedAt: import("../types").Timestamp;
            usedAt: import("../types").Timestamp;
            agreedInSessionId?: string | undefined;
            lastHonouredAt?: import("../types").Timestamp | undefined;
            honouredCount?: number | undefined;
            lastPassedAt?: import("../types").Timestamp | undefined;
            passedCount?: number | undefined;
            lastDeliveredAt?: import("../types").Timestamp | undefined;
            lastDeliveredSessionId?: string | undefined;
        } | undefined;
        tactics?: import("..").DocumentReferenceLike<unknown>[] | undefined;
        tacticsAgreedAt?: import("../types").Timestamp | undefined;
        suppressedTacticIds?: string[] | undefined;
        initialUsage?: {
            value?: number | undefined;
            behaviorId?: string | undefined;
            behaviorName?: string | undefined;
            behaviorTrackingUnit?: string | undefined;
            trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
            formattedValue?: string | undefined;
            period?: "daily" | "weekly" | undefined;
        } | undefined;
        masked?: boolean | undefined;
        behaviorTemplateId?: string | undefined;
        behaviorTopicId?: string | undefined;
        needsBaselineData?: boolean | undefined;
        askRecapFirstLast?: boolean | undefined;
        timeEachLog?: boolean | undefined;
        monitorOnly?: boolean | undefined;
        weeklyCheckIn?: boolean | undefined;
        changeStage?: "precontemplation" | "contemplation" | "preparation" | "action" | "maintenance" | "relapse" | undefined;
        changeStageUpdatedAt?: import("../types").Timestamp | undefined;
        changeStageSource?: "user" | "onboarding" | "proposal" | "auto" | undefined;
        customMilestoneRungs?: {
            days: number;
            label: string;
            isCustom?: boolean | undefined;
        }[] | undefined;
        mergedIntoBehaviorId?: string | undefined;
        mergedFromBehaviorIds?: string[] | undefined;
        mergedAt?: import("../types").Timestamp | undefined;
        archivedAt?: import("../types").Timestamp | undefined;
        streakOverrideStartDate?: string | undefined;
        streakForgiveness?: {
            at: import("../types").Timestamp;
            date: string;
            reason?: string | undefined;
            byCoachId?: string | undefined;
        }[] | undefined;
        streakAttestations?: {
            at: import("../types").Timestamp;
            status: "unknown" | "clean" | "slipped";
            date: string;
            sessionId?: string | undefined;
        }[] | undefined;
        tolerance?: number | undefined;
        pendingTolerance?: {
            value: number;
            effectiveDate: string;
        } | undefined;
        state?: {
            behaviorId: string;
            windows: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    adherenceRate: number;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    streaks: {
                        longestMet: number;
                        currentMet: number;
                        currentFail: number;
                    };
                    recencyWeightedScore: number;
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            };
            meta: {
                lastUpdatedAt: import("../types").Timestamp;
                dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
            };
            goal?: {
                goalLabel: string;
                unit: string;
                goalType: "MAX_PER_DAY" | "MIN_PER_DAY" | "ELIMINATE" | "CUSTOM";
                targetValue?: number | undefined;
            } | undefined;
            meaning?: {
                importance: "HIGH" | "MEDIUM" | "LOW" | "CORE";
                emotionalTone: {
                    primary: "NEUTRAL" | "FRUSTRATED" | "ASHAMED" | "CONFLICTED" | "MOTIVATED" | "RESIGNED";
                    confidence: "HIGH" | "MEDIUM" | "LOW";
                };
                motivation: {
                    reasons: string[];
                    valuesLinked: string[];
                    avoidanceDriven: boolean;
                };
                selfNarrative: {
                    perceivedControl: "HIGH" | "MEDIUM" | "LOW";
                    identityStatement?: string | undefined;
                };
                friction?: {
                    commonTriggers?: string[] | undefined;
                    highRiskContexts?: string[] | undefined;
                } | undefined;
            } | undefined;
            struggle?: {
                impulseCount90d: number;
                impulseCount7d: number;
                lapseCount90d: number;
                recencyWeighted: number;
                weight: number;
                lastImpulseAt?: import("../types").Timestamp | undefined;
            } | undefined;
            globalStreaks?: {
                currentStreak: number;
                longestStreak: number;
                currentStreakStartDate?: string | undefined;
                longestStreakStartDate?: string | undefined;
            } | undefined;
            stretches?: {
                longestMs: number;
                longestStartAt?: import("../types").Timestamp | undefined;
                longestEndAt?: import("../types").Timestamp | null | undefined;
                currentStartAt?: import("../types").Timestamp | undefined;
            } | undefined;
            trackingWindows?: {
                short: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                medium: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
                long: {
                    windowSizeDays: 7 | 30 | 90;
                    trend: "IMPROVING" | "DECLINING" | "STABLE" | "VOLATILE" | "INSUFFICIENT_DATA";
                    stability: "HIGH" | "MEDIUM" | "LOW";
                    sampleCount: number;
                    averageMeasured?: number | undefined;
                };
            } | undefined;
            recentSlice?: {
                days: {
                    status: "MET" | "NOT_MET_FAIL" | "UNSPECIFIED_FOR_DAY";
                    offset: number;
                    measured: number;
                    confirmed?: boolean | undefined;
                }[];
                direction: "IMPROVING" | "DECLINING" | "FLAT" | "MIXED";
                contrast: "LOW" | "MODERATE" | "STRONG";
                salience: "HIGH" | "MEDIUM" | "LOW";
            } | undefined;
            milestoneProgress?: {
                lastAchievedRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                nextRung: {
                    days: number;
                    label: string;
                    isCustom?: boolean | undefined;
                } | null;
                currentStreakDays: number;
            } | undefined;
        } | undefined;
        maxTrackedPerDay?: number | undefined;
    }> | undefined;
    tacticsUsed?: any[] | undefined;
    supportGroupPermissionsById?: Record<string, {
        summary?: boolean | undefined;
        dayOutcomes?: boolean | undefined;
        impulseMoments?: boolean | undefined;
        sessions?: boolean | undefined;
    }> | undefined;
    impulsesBySessionId?: Record<string, {
        behaviorIds: string[];
        actedOnUrge: boolean;
    }> | undefined;
    behaviorDayBoundsByBehaviorId?: Record<string, {
        firstAt?: import("../types").Timestamp | null | undefined;
        lastAt?: import("../types").Timestamp | null | undefined;
        firstAtConfirmed?: boolean | undefined;
        lastAtConfirmed?: boolean | undefined;
    }> | undefined;
    recapSessionId?: string | undefined;
    recapStartedAt?: import("../types").Timestamp | undefined;
    recapCutoffTime?: import("../types").Timestamp | undefined;
    supportGroupNotificationSentAtById?: Record<string, import("../types").Timestamp> | undefined;
}>;
export type DaySummary = z.infer<typeof daySummarySchema>;
export declare function isValidDaySummary(value: unknown): value is DaySummary;
