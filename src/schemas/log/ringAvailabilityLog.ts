import { z } from "zod";
import { timestampSchema } from "../../utils/timestampSchema";
import { ringUnavailableReasonSchema } from "../ringWaitlist";
import { logBaseSchema } from "./base";

/** Shown at the start of onboarding to someone who can't get a ring yet. */
export const ringAvailabilityLogSchema = logBaseSchema.extend({
  type: z.literal("ring_availability"),
  isDisplayable: z.literal(true),
  data: z.object({
    reason: ringUnavailableReasonSchema,
    /** As the app reported at signup, for the waitlist entry. */
    region: z.string().nullable().optional(),
    platform: z.string().optional(),
    respondedAt: timestampSchema.optional(),
    choice: z.enum(["waitlist", "have_ring"]).optional(),
  }),
});

export type RingAvailabilityLog = z.infer<typeof ringAvailabilityLogSchema>;
