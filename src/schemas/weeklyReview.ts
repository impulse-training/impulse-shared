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
 * Below it, a running experiment on another behavior, with its own decision.
 */
const urgeCountsSchema = z.object({
  caught: z.number(),
  passed: z.number(),
  acted: z.number(),
});

/**
 * keep / adjust / next: the everyday choices ("Keep going", "Adjust it",
 * "Try the next idea" / "Pick something to try", "Not this week").
 * When the experiment's window has ended, keep / adjust / extend / drop are
 * its verdict (the same TrialDecision the verdict card records).
 * start: a baseline that has run its week drafts its first experiment.
 */
export const weeklyReviewDecisionIdSchema = z.enum(["keep", "adjust", "next", "drop", "extend", "start"]);
export type WeeklyReviewDecisionId = z.infer<typeof weeklyReviewDecisionIdSchema>;

const weeklyReviewDecisionSchema = z.object({
  id: weeklyReviewDecisionIdSchema,
  label: z.string(),
});

const weeklyReviewDecidedSchema = z.object({
  id: weeklyReviewDecisionIdSchema,
  at: timestampSchema,
});

/** An experiment as the review shows it. */
export const weeklyReviewExperimentSchema = z.object({
  strategyId: z.string(),
  // The running trial, when there is one.
  trialId: z.string().optional(),
  title: z.string(),
  // "Day 9 of 14", "Baseline, day 4 of 7", "Ended Dec 3".
  progress: z.string().optional(),
  // What it shows so far, in a sentence, when there is enough to say.
  soFar: z.string().optional(),
  // The trial's last day (yyyy-MM-dd), set when its verdict is due: the
  // decisions are then the verdict.
  endedOn: z.string().optional(),
});
export type WeeklyReviewExperiment = z.infer<typeof weeklyReviewExperimentSchema>;

export const weeklyReviewSchema = z.object({
  weekOf: z.string(),
  status: z.enum(["ready", "done"]),
  behaviorId: z.string(),
  behaviorName: z.string(),
  // Days of the week with a confirmed recap.
  recaps: z.object({ done: z.number(), of: z.number() }),
  // Urges the person reported this week (moments), and the week before.
  urges: urgeCountsSchema.extend({ previous: urgeCountsSchema.optional() }),
  // The behavior's total this week and last, in its own unit ("1h 20m", "3 cups"),
  // over days with a confirmed recap only. When the two weeks cover a different
  // number of recorded days, each string says so ("1h 5m in 2 days").
  totals: z
    .object({
      thisWeek: z.string(),
      lastWeek: z.string().optional(),
      // Recorded (confirmed) days behind each total.
      days: z.object({ thisWeek: z.number(), lastWeek: z.number().optional() }).optional(),
    })
    .optional(),
  // The experiment on this behavior, if one is running.
  experiment: weeklyReviewExperimentSchema.optional(),
  // A running experiment on another behavior (one the review is not about):
  // a secondary section with its own decision, so it never stands in for the
  // focus behavior's lines. Its decision does not close the review.
  otherExperiment: weeklyReviewExperimentSchema
    .extend({
      behaviorId: z.string(),
      behaviorName: z.string(),
      decisions: z.array(weeklyReviewDecisionSchema),
      decision: weeklyReviewDecidedSchema.optional(),
    })
    .optional(),
  // One or two sentences from the coach about the week.
  coachLine: z.string(),
  // The choices offered, in order (see weeklyReviewDecisionIdSchema).
  decisions: z.array(weeklyReviewDecisionSchema),
  decision: weeklyReviewDecidedSchema.optional(),
  createdAt: timestampSchema.optional(),
  updatedAt: timestampSchema.optional(),
});
export type WeeklyReview = z.infer<typeof weeklyReviewSchema>;
