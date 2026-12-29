"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.monthSummarySchema = exports.monthSummaryDayEntrySchema = void 0;
const zod_1 = require("zod");
const timestampSchema_1 = require("../utils/timestampSchema");
const dotStatusSchema = zod_1.z.enum(["full", "pastel"]);
exports.monthSummaryDayEntrySchema = zod_1.z.object({
    /** Whether dayTotalsConfirmedAt is non-null (day recap is confirmed) */
    confirmed: zod_1.z.boolean(),
    /** Per-behavior dot status: "full" (filled — goal not met / acted on urge) or "pastel" (ring — within goal / resisted) */
    dots: zod_1.z.record(zod_1.z.string(), dotStatusSchema),
    /**
     * Each behavior tracked that day and its total, in the daySummary's unit
     * (minutes for a timer, else a count or level). A tracked behavior with no
     * total is 0; one that wasn't tracked yet is absent. Absent altogether on
     * entries written before 2026-12-28 and not recomputed since.
     */
    totals: zod_1.z.record(zod_1.z.string(), zod_1.z.number()).optional(),
});
exports.monthSummarySchema = zod_1.z.object({
    id: zod_1.z.string().optional(),
    userId: zod_1.z.string(),
    /** Month in "yyyy-MM" format */
    month: zod_1.z.string(),
    /** Per-day entries keyed by 2-digit day string ("01" through "31") */
    days: zod_1.z.record(zod_1.z.string(), exports.monthSummaryDayEntrySchema),
    updatedAt: timestampSchema_1.timestampSchema.optional(),
});
