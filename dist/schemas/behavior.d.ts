import { z } from "zod";
export { trackingTypes, baselinePeriods, streakLabels } from "./behaviorTemplate";
export type { BehaviorTemplate, TrackingType, BaselinePeriod, StreakLabel, } from "./behaviorTemplate";
export { behaviorTemplateSchema } from "./behaviorTemplate";
export declare const trendSchema: z.ZodEnum<["IMPROVING", "DECLINING", "STABLE", "VOLATILE", "INSUFFICIENT_DATA"]>;
export type Trend = z.infer<typeof trendSchema>;
export declare const stabilitySchema: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
export type Stability = z.infer<typeof stabilitySchema>;
export declare const dataCompletenessSchema: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
export type DataCompleteness = z.infer<typeof dataCompletenessSchema>;
export declare const behaviorStateGoalTypeSchema: z.ZodEnum<["MAX_PER_DAY", "MIN_PER_DAY", "ELIMINATE", "CUSTOM"]>;
export type BehaviorStateGoalType = z.infer<typeof behaviorStateGoalTypeSchema>;
export declare const streaksSchema: z.ZodObject<{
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
export type Streaks = z.infer<typeof streaksSchema>;
export declare const changeStageSchema: z.ZodEnum<["precontemplation", "contemplation", "preparation", "action", "maintenance", "relapse"]>;
export type ChangeStage = z.infer<typeof changeStageSchema>;
/**
 * Who set a behavior's changeStage:
 * - `onboarding` — the AI's light first read when the behavior was created.
 * - `user`       — picked on the behavior screen.
 * - `proposal`   — the user accepted a proposed_change_stage card.
 * - `auto`       — the reconciliation moved it without asking (a setback
 *                  moves an active behavior to "relapse").
 */
export declare const changeStageSourceSchema: z.ZodEnum<["onboarding", "user", "proposal", "auto"]>;
export type ChangeStageSource = z.infer<typeof changeStageSourceSchema>;
export declare const globalStreaksSchema: z.ZodObject<{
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
}>;
export type GlobalStreaks = z.infer<typeof globalStreaksSchema>;
export declare const behaviorStretchesSchema: z.ZodObject<{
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
}>;
export type BehaviorStretches = z.infer<typeof behaviorStretchesSchema>;
export declare const behaviorMeaningSchema: z.ZodObject<{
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
}>;
export type BehaviorMeaning = z.infer<typeof behaviorMeaningSchema>;
export declare const behaviorWindowSchema: z.ZodObject<{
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
export type BehaviorWindow = z.infer<typeof behaviorWindowSchema>;
export declare const trackingWindowSchema: z.ZodObject<{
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
export type TrackingWindow = z.infer<typeof trackingWindowSchema>;
export declare const behaviorStateGoalSchema: z.ZodObject<{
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
}>;
export type BehaviorStateGoal = z.infer<typeof behaviorStateGoalSchema>;
export declare const behaviorStateMetaSchema: z.ZodObject<{
    lastUpdatedAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
    dataCompleteness: z.ZodEnum<["HIGH", "MEDIUM", "LOW"]>;
}, "strip", z.ZodTypeAny, {
    lastUpdatedAt: import("../types").Timestamp;
    dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
}, {
    lastUpdatedAt: import("../types").Timestamp;
    dataCompleteness: "HIGH" | "MEDIUM" | "LOW";
}>;
export type BehaviorStateMeta = z.infer<typeof behaviorStateMetaSchema>;
export declare const recentSliceSchema: z.ZodObject<{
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
}>;
export type RecentSlice = z.infer<typeof recentSliceSchema>;
export declare const WINDOW_SIZES: {
    readonly short: 7;
    readonly medium: 30;
    readonly long: 90;
};
export type WindowKey = keyof typeof WINDOW_SIZES;
export declare const behaviorStruggleSchema: z.ZodObject<{
    impulseCount90d: z.ZodNumber;
    impulseCount7d: z.ZodNumber;
    lapseCount90d: z.ZodNumber;
    /** Recency-weighted impulse mass the weight was normalized from. */
    recencyWeighted: z.ZodNumber;
    /** Normalized 0..1 struggle weight. */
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
}>;
export type BehaviorStruggle = z.infer<typeof behaviorStruggleSchema>;
export declare const behaviorStateSchema: z.ZodObject<{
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
        /** Recency-weighted impulse mass the weight was normalized from. */
        recencyWeighted: z.ZodNumber;
        /** Normalized 0..1 struggle weight. */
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
}>;
export type BehaviorState = z.infer<typeof behaviorStateSchema>;
export declare function isBehaviorState(value: unknown): value is BehaviorState;
export declare const benefitNeedSchema: z.ZodEnum<["relaxation", "stimulation", "escape", "connection", "control", "pleasure", "achievement", "boredom_relief", "comfort", "focus"]>;
export type BenefitNeed = z.infer<typeof benefitNeedSchema>;
export declare const behaviorBenefitSchema: z.ZodObject<{
    /** What the behavior gives them, in the user's own words. */
    text: z.ZodString;
    need: z.ZodOptional<z.ZodEnum<["relaxation", "stimulation", "escape", "connection", "control", "pleasure", "achievement", "boredom_relief", "comfort", "focus"]>>;
}, "strip", z.ZodTypeAny, {
    text: string;
    need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
}, {
    text: string;
    need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
}>;
export type BehaviorBenefit = z.infer<typeof behaviorBenefitSchema>;
export declare const behaviorBenefitElementSchema: z.ZodUnion<[z.ZodObject<{
    /** What the behavior gives them, in the user's own words. */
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
    /** What the behavior gives them, in the user's own words. */
    text: z.ZodString;
    need: z.ZodOptional<z.ZodEnum<["relaxation", "stimulation", "escape", "connection", "control", "pleasure", "achievement", "boredom_relief", "comfort", "focus"]>>;
}, "strip", z.ZodTypeAny, {
    text: string;
    need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
}, {
    text: string;
    need?: "relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus" | undefined;
}>>]>;
/**
 * Normalize a raw `benefits` value (possibly legacy `string[]`, possibly mixed)
 * into structured entries. Most readers cast Firestore data without zod
 * parsing, so anything consuming benefits should go through this.
 */
export declare const normalizeBehaviorBenefits: (raw: unknown) => BehaviorBenefit[];
/**
 * The one shared rendering of benefits/drawbacks for LLM prompts (used by
 * impulse-tools, impulse-functions and impulse-voice-agent so the framing
 * never drifts). Returns [] when there is nothing to say; callers join with
 * newlines at whatever indent suits their prompt.
 */
export declare const formatBenefitsForPrompt: (benefits: unknown, drawbacks: string[] | undefined) => string[];
export declare const streakForgivenessEntrySchema: z.ZodObject<{
    /** Local ISO date (YYYY-MM-DD) of the forgiven day. */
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
}>;
export type StreakForgivenessEntry = z.infer<typeof streakForgivenessEntrySchema>;
export declare const streakAttestationStatusSchema: z.ZodEnum<["clean", "slipped", "unknown"]>;
export type StreakAttestationStatus = z.infer<typeof streakAttestationStatusSchema>;
export declare const streakAttestationEntrySchema: z.ZodObject<{
    /** Local ISO date (YYYY-MM-DD) of the un-recapped day. */
    date: z.ZodString;
    status: z.ZodEnum<["clean", "slipped", "unknown"]>;
    /** The session the user said it in. */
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
}>;
export type StreakAttestationEntry = z.infer<typeof streakAttestationEntrySchema>;
export declare const behaviorSchema: z.ZodObject<{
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
        /** What the behavior gives them, in the user's own words. */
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
        /** What the behavior gives them, in the user's own words. */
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
    tactics: z.ZodOptional<z.ZodArray<z.ZodType<import("../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">>;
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
        /** Local ISO date (YYYY-MM-DD) of the forgiven day. */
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
        /** Local ISO date (YYYY-MM-DD) of the un-recapped day. */
        date: z.ZodString;
        status: z.ZodEnum<["clean", "slipped", "unknown"]>;
        /** The session the user said it in. */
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
            /** Recency-weighted impulse mass the weight was normalized from. */
            recencyWeighted: z.ZodNumber;
            /** Normalized 0..1 struggle weight. */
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
    tactics?: import("../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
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
    tactics?: import("../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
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
}>;
export type Behavior = z.infer<typeof behaviorSchema>;
export declare const isBehavior: (value: unknown) => value is Behavior;
/** Neither merged away nor archived: the set the app and assistant act on. */
export declare const behaviorIsActive: (behavior: Pick<Behavior, "mergedIntoBehaviorId" | "archivedAt">) => boolean;
