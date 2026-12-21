import { z } from "zod";
import { timestampSchema } from "../../utils/timestampSchema";
import { logBaseSchema } from "./base";

/** The coach's offer of the Impulse ring during onboarding. */
export const ringOfferLogSchema = logBaseSchema.extend({
  type: z.literal("ring_offer"),
  isDisplayable: z.literal(true),
  data: z.object({
    respondedAt: timestampSchema.optional(),
    choice: z.enum(["order", "later"]).optional(),
  }),
});

export type RingOfferLog = z.infer<typeof ringOfferLogSchema>;
