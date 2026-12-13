import { z } from "zod";
import { timestampSchema } from "../utils/timestampSchema";

/**
 * The weekly review: one short screen, separate from the daily recap.
 * users/{uid}/weeklyReviews/{weekOf} (weekOf = the Sunday that ends the week,
 * yyyy-MM-dd). Written by the server when the week ends; the user reads it
 * and makes one decision about their experiment.
 *
 * 1. Their week for the behavior they're working on, against the week before.
 * 2. One line from the coach.
 * 3. One decision.
 */
const urgeCountsSchema = z.object({
  caught: z.number(),
  passed: z.number(),
  acted: z.number(),
});

export const weeklyReviewDecisionIdSchema = z.enum(["keep", "adjust", "next"]);
export type WeeklyReviewDecisionId = z.infer<typeof weeklyReviewDecisionIdSchema>;

export const weeklyReviewSchema = z.object({
  weekOf: z.string(),
  status: z.enum(["ready", "done"]),
  behaviorId: z.string(),
  behaviorName: z.string(),
  // Days of the week with a confirmed recap.
  recaps: z.object({ done: z.number(), of: z.number() }),
  // Urges the person reported this week (moments), and the week before.
  urges: urgeCountsSchema.extend({ previous: urgeCountsSchema.optional() }),
  // The behavior's total this week and last, in its own unit ("1h 20m", "3 cups").
  totals: z
    .object({
      thisWeek: z.string(),
      lastWeek: z.string().optional(),
    })
    .optional(),
  // The experiment on this behavior, if one is running.
  experiment: z
    .object({
      strategyId: z.string(),
      title: z.string(),
      // "Day 9 of 14", "Baseline, day 4 of 7".
      progress: z.string().optional(),
      // What it shows so far, in a sentence, when there is enough to say.
      soFar: z.string().optional(),
    })
    .optional(),
  // One or two sentences from the coach about the week.
  coachLine: z.string(),
  // The choices offered (keep going, adjust, try the next idea), in order.
  decisions: z.array(
    z.object({
      id: weeklyReviewDecisionIdSchema,
      label: z.string(),
    }),
  ),
  decision: z
    .object({
      id: weeklyReviewDecisionIdSchema,
      at: timestampSchema,
    })
    .optional(),
  createdAt: timestampSchema.optional(),
  updatedAt: timestampSchema.optional(),
});
export type WeeklyReview = z.infer<typeof weeklyReviewSchema>;
