import { z } from "zod";
import { timestampSchema } from "../utils/timestampSchema";

const dotStatusSchema = z.enum(["full", "pastel"]);

export const monthSummaryDayEntrySchema = z.object({
  /** Whether dayTotalsConfirmedAt is non-null (day recap is confirmed) */
  confirmed: z.boolean(),
  /** Per-behavior dot status: "full" (filled — goal not met / acted on urge) or "pastel" (ring — within goal / resisted) */
  dots: z.record(z.string(), dotStatusSchema),
  /**
   * Each behavior tracked that day and its total, in the daySummary's unit
   * (minutes for a timer, else a count or level). A tracked behavior with no
   * total is 0; one that wasn't tracked yet is absent. Absent altogether on
   * entries written before 2026-12-28 and not recomputed since.
   */
  totals: z.record(z.string(), z.number()).optional(),
});
export type MonthSummaryDayEntry = z.infer<typeof monthSummaryDayEntrySchema>;

export const monthSummarySchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  /** Month in "yyyy-MM" format */
  month: z.string(),
  /** Per-day entries keyed by 2-digit day string ("01" through "31") */
  days: z.record(z.string(), monthSummaryDayEntrySchema),
  updatedAt: timestampSchema.optional(),
});
export type MonthSummary = z.infer<typeof monthSummarySchema>;
