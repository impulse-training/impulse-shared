"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RECURRING_MOMENT_WINDOW_DAYS = exports.RECURRING_MOMENT_MIN_DAYS = exports.recurringMomentSchema = exports.momentSightingSchema = void 0;
exports.momentWantsPlan = momentWantsPlan;
const zod_1 = require("zod");
const timestampSchema_1 = require("../utils/timestampSchema");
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
exports.momentSightingSchema = zod_1.z.object({
    sessionId: zod_1.z.string(),
    /** The user's local day it happened, not the day they told it. */
    dateString: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    /** Their words, quoted from the transcript. */
    said: zod_1.z.string().min(1),
    askedForPlan: zod_1.z.boolean(),
});
exports.recurringMomentSchema = zod_1.z.object({
    id: zod_1.z.string().optional(),
    userId: zod_1.z.string(),
    /** "when working on the laptop at a desk or café" */
    when: zod_1.z.string().min(1),
    behaviorIds: zod_1.z.array(zod_1.z.string()),
    sightings: zod_1.z.array(exports.momentSightingSchema).min(1),
    /**
     * watching: no plan yet. drafting: one is being written. drafted: a
     * suggestion is ready. covered: a plan they have is for this moment.
     */
    status: zod_1.z.enum(["watching", "drafting", "drafted", "covered"]),
    strategyId: zod_1.z.string().optional(),
    itemId: zod_1.z.string().optional(),
    /** When a conversation put the suggestion to them. It is offered once. */
    offeredAt: timestampSchema_1.timestampSchema.optional(),
    createdAt: timestampSchema_1.timestampSchema,
    updatedAt: timestampSchema_1.timestampSchema,
});
/** Days a moment has to come up on before a plan is drafted unasked. */
exports.RECURRING_MOMENT_MIN_DAYS = 2;
/** How far back a sighting still counts towards a moment coming back. */
exports.RECURRING_MOMENT_WINDOW_DAYS = 30;
/** Whether a moment with no plan has earned one: they asked, or it came back on another day. */
function momentWantsPlan(moment) {
    if (moment.status !== "watching")
        return false;
    return (moment.sightings.some((s) => s.askedForPlan) ||
        new Set(moment.sightings.map((s) => s.dateString)).size >= exports.RECURRING_MOMENT_MIN_DAYS);
}
