import { z } from "zod";
export declare const dayTotalsPromptLogSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    createdAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
    updatedAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
    userId: z.ZodString;
    timestamp: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
    dateString: z.ZodString;
    sessionId: z.ZodString;
    tacticId: z.ZodOptional<z.ZodString>;
    behaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    impulseId: z.ZodOptional<z.ZodString>;
    respondingToLogId: z.ZodOptional<z.ZodString>;
} & {
    type: z.ZodLiteral<"day_totals_prompt">;
    isDisplayable: z.ZodLiteral<true>;
    data: z.ZodObject<{
        /** The dateString this prompt is for (typically the current day) */
        targetDateString: z.ZodString;
        /** Set when the user confirms their day totals */
        confirmedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        /**
         * What was confirmed, snapshotted at the moment of confirming.
         *
         * The card could say THAT the day was locked in but never WHAT was locked
         * in, so a recap read back later — or a voice call where the user never
         * saw a screen — leaves no record of the numbers they actually agreed to.
         * Re-deriving them from the day summary is not the same fact: behaviour
         * logs keep changing afterwards, and the question this answers is what
         * the user said yes to.
         *
         * Absent on logs confirmed before this existed.
         */
        confirmedTotals: z.ZodOptional<z.ZodArray<z.ZodObject<{
            behaviorId: z.ZodString;
            /** Masked behaviours are stored by id; the name is for display. */
            behaviorName: z.ZodOptional<z.ZodString>;
            value: z.ZodNumber;
            formattedValue: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            value: number;
            behaviorId: string;
            behaviorName?: string | undefined;
            formattedValue?: string | undefined;
        }, {
            value: number;
            behaviorId: string;
            behaviorName?: string | undefined;
            formattedValue?: string | undefined;
        }>, "many">>;
        /**
         * Behaviours whose total the user has confirmed, one at a time, on a call.
         * The card ticks each row as it lands; once every tracked behaviour is in
         * it, the day is confirmed (confirmedAt) without a separate read-back.
         */
        confirmedBehaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        /**
         * The conversation the day was confirmed in, when it was not this one: the
         * day's recap session is settled to match, and has nothing to say about it.
         */
        confirmedInSessionId: z.ZodOptional<z.ZodString>;
        /** Set when the user requests a late-recap discussion with the AI */
        discussRequestedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    }, "strip", z.ZodTypeAny, {
        targetDateString: string;
        confirmedAt?: import("../../types").Timestamp | undefined;
        confirmedTotals?: {
            value: number;
            behaviorId: string;
            behaviorName?: string | undefined;
            formattedValue?: string | undefined;
        }[] | undefined;
        confirmedBehaviorIds?: string[] | undefined;
        confirmedInSessionId?: string | undefined;
        discussRequestedAt?: import("../../types").Timestamp | undefined;
    }, {
        targetDateString: string;
        confirmedAt?: import("../../types").Timestamp | undefined;
        confirmedTotals?: {
            value: number;
            behaviorId: string;
            behaviorName?: string | undefined;
            formattedValue?: string | undefined;
        }[] | undefined;
        confirmedBehaviorIds?: string[] | undefined;
        confirmedInSessionId?: string | undefined;
        discussRequestedAt?: import("../../types").Timestamp | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    createdAt: import("../../types").Timestamp;
    updatedAt: import("../../types").Timestamp;
    type: "day_totals_prompt";
    userId: string;
    sessionId: string;
    dateString: string;
    timestamp: import("../../types").Timestamp;
    isDisplayable: true;
    data: {
        targetDateString: string;
        confirmedAt?: import("../../types").Timestamp | undefined;
        confirmedTotals?: {
            value: number;
            behaviorId: string;
            behaviorName?: string | undefined;
            formattedValue?: string | undefined;
        }[] | undefined;
        confirmedBehaviorIds?: string[] | undefined;
        confirmedInSessionId?: string | undefined;
        discussRequestedAt?: import("../../types").Timestamp | undefined;
    };
    id?: string | undefined;
    behaviorIds?: string[] | undefined;
    tacticId?: string | undefined;
    impulseId?: string | undefined;
    respondingToLogId?: string | undefined;
}, {
    createdAt: import("../../types").Timestamp;
    updatedAt: import("../../types").Timestamp;
    type: "day_totals_prompt";
    userId: string;
    sessionId: string;
    dateString: string;
    timestamp: import("../../types").Timestamp;
    isDisplayable: true;
    data: {
        targetDateString: string;
        confirmedAt?: import("../../types").Timestamp | undefined;
        confirmedTotals?: {
            value: number;
            behaviorId: string;
            behaviorName?: string | undefined;
            formattedValue?: string | undefined;
        }[] | undefined;
        confirmedBehaviorIds?: string[] | undefined;
        confirmedInSessionId?: string | undefined;
        discussRequestedAt?: import("../../types").Timestamp | undefined;
    };
    id?: string | undefined;
    behaviorIds?: string[] | undefined;
    tacticId?: string | undefined;
    impulseId?: string | undefined;
    respondingToLogId?: string | undefined;
}>;
export type DayTotalsPromptLog = z.infer<typeof dayTotalsPromptLogSchema>;
