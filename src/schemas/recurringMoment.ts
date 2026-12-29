import { z } from "zod";
import { timestampSchema } from "../utils/timestampSchema";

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
export const momentSightingSchema = z.object({
  sessionId: z.string(),
  /** The user's local day it happened, not the day they told it. */
  dateString: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  /** Their words, quoted from the transcript. */
  said: z.string().min(1),
  askedForPlan: z.boolean(),
});
export type MomentSighting = z.infer<typeof momentSightingSchema>;

export const recurringMomentSchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  /** "when working on the laptop at a desk or café" */
  when: z.string().min(1),
  behaviorIds: z.array(z.string()),
  sightings: z.array(momentSightingSchema).min(1),
  /**
   * watching: no plan yet. drafting: one is being written. drafted: a
   * suggestion is ready. covered: a plan they have is for this moment.
   */
  status: z.enum(["watching", "drafting", "drafted", "covered"]),
  strategyId: z.string().optional(),
  itemId: z.string().optional(),
  /** When a conversation put the suggestion to them. It is offered once. */
  offeredAt: timestampSchema.optional(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
});
export type RecurringMoment = z.infer<typeof recurringMomentSchema>;

/** Days a moment has to come up on before a plan is drafted unasked. */
export const RECURRING_MOMENT_MIN_DAYS = 2;

/** How far back a sighting still counts towards a moment coming back. */
export const RECURRING_MOMENT_WINDOW_DAYS = 30;

/** Whether a moment with no plan has earned one: they asked, or it came back on another day. */
export function momentWantsPlan(moment: Pick<RecurringMoment, "status" | "sightings">): boolean {
  if (moment.status !== "watching") return false;
  return (
    moment.sightings.some((s) => s.askedForPlan) ||
    new Set(moment.sightings.map((s) => s.dateString)).size >= RECURRING_MOMENT_MIN_DAYS
  );
}
