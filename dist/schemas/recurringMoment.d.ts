import { z } from "zod";
/**
 * A kind of moment that pulls at the user and that they have no plan for yet:
 * where they are, on what screen, doing what.
 *
 * planMoments records the moments of plans the user already has. Nothing held
 * on to the others: in December 2026 one user told the coach about the laptop
 * in seven conversations, and every plan offered back was about the phone.
 *
 * Lives at users/{uid}/recurringMoments/{id}, read from finished transcripts
 * (impulse-functions sessionSweeps/recurringMoments). Once the user asks for a
 * plan, or the moment comes up on a second day, one is drafted as a suggestion
 * on a strategy (`strategyId`, `itemId`) and the next conversation offers it.
 */
export declare const momentSightingSchema: z.ZodObject<{
    sessionId: z.ZodString;
    /** The user's local day it happened, not the day they told it. */
    dateString: z.ZodString;
    /** Their words, quoted from the transcript. */
    said: z.ZodString;
    askedForPlan: z.ZodBoolean;
}, "strip", z.ZodTypeAny, {
    sessionId: string;
    dateString: string;
    said: string;
    askedForPlan: boolean;
}, {
    sessionId: string;
    dateString: string;
    said: string;
    askedForPlan: boolean;
}>;
export type MomentSighting = z.infer<typeof momentSightingSchema>;
export declare const recurringMomentSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    userId: z.ZodString;
    /** "when working on the laptop at a desk or café" */
    when: z.ZodString;
    behaviorIds: z.ZodArray<z.ZodString, "many">;
    sightings: z.ZodArray<z.ZodObject<{
        sessionId: z.ZodString;
        /** The user's local day it happened, not the day they told it. */
        dateString: z.ZodString;
        /** Their words, quoted from the transcript. */
        said: z.ZodString;
        askedForPlan: z.ZodBoolean;
    }, "strip", z.ZodTypeAny, {
        sessionId: string;
        dateString: string;
        said: string;
        askedForPlan: boolean;
    }, {
        sessionId: string;
        dateString: string;
        said: string;
        askedForPlan: boolean;
    }>, "many">;
    /**
     * watching: no plan yet. drafting: one is being written. drafted: a
     * suggestion is ready. covered: a plan they have is for this moment.
     */
    status: z.ZodEnum<["watching", "drafting", "drafted", "covered"]>;
    strategyId: z.ZodOptional<z.ZodString>;
    itemId: z.ZodOptional<z.ZodString>;
    /** When a conversation put the suggestion to them. It is offered once. */
    offeredAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
    createdAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
    updatedAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
}, "strip", z.ZodTypeAny, {
    createdAt: import("../types").Timestamp;
    updatedAt: import("../types").Timestamp;
    status: "watching" | "drafting" | "drafted" | "covered";
    behaviorIds: string[];
    userId: string;
    when: string;
    sightings: {
        sessionId: string;
        dateString: string;
        said: string;
        askedForPlan: boolean;
    }[];
    id?: string | undefined;
    strategyId?: string | undefined;
    itemId?: string | undefined;
    offeredAt?: import("../types").Timestamp | undefined;
}, {
    createdAt: import("../types").Timestamp;
    updatedAt: import("../types").Timestamp;
    status: "watching" | "drafting" | "drafted" | "covered";
    behaviorIds: string[];
    userId: string;
    when: string;
    sightings: {
        sessionId: string;
        dateString: string;
        said: string;
        askedForPlan: boolean;
    }[];
    id?: string | undefined;
    strategyId?: string | undefined;
    itemId?: string | undefined;
    offeredAt?: import("../types").Timestamp | undefined;
}>;
export type RecurringMoment = z.infer<typeof recurringMomentSchema>;
/** Days a moment has to come up on before a plan is drafted unasked. */
export declare const RECURRING_MOMENT_MIN_DAYS = 2;
/** How far back a sighting still counts towards a moment coming back. */
export declare const RECURRING_MOMENT_WINDOW_DAYS = 30;
/** Whether a moment with no plan has earned one: they asked, or it came back on another day. */
export declare function momentWantsPlan(moment: Pick<RecurringMoment, "status" | "sightings">): boolean;
