import { z } from "zod";
import { timestampSchema } from "../../utils/timestampSchema";
import { logBaseSchema } from "./base";

/** The coach's offer of the Impulse ring during onboarding. */
export const ringOfferLogSchema = logBaseSchema.extend({
  type: z.literal("ring_offer"),
  isDisplayable: z.literal(true),
  data: z.object({
    respondedAt: timestampSchema.optional(),
    /** "pair": they already have one. */
    choice: z.enum(["order", "pair", "later"]).optional(),
    /** The second showing, after "Later". */
    pushback: z.boolean().optional(),
    /** False where the ring doesn't ship: no order button. */
    canOrder: z.boolean().optional(),
  }),
});

export type RingOfferLog = z.infer<typeof ringOfferLogSchema>;
