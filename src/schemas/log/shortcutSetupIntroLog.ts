import { z } from "zod";
import { timestampSchema } from "../../utils/timestampSchema";
import { logBaseSchema } from "./base";

export const shortcutSetupIntroLogSchema = logBaseSchema.extend({
  type: z.literal("shortcut_setup_intro"),
  isDisplayable: z.literal(true),
  data: z.object({
    shortcutType: z.enum(["back_tap", "lock_screen_widget"]),
    message: z.string(),
    respondedAt: timestampSchema.optional(),
    // "index-ring": the member said they have an Index ring and went to set
    // it up (the server opens a setup_index_ring task for it).
    choice: z.enum(["voice", "text", "skip", "index-ring"]).optional(),
    // Set when this card is a returning nudge (resurfaced in a later recap
    // after the user tapped "Set up later" during onboarding) rather than the
    // first-time onboarding card. Lets the native UI tailor its copy.
    returning: z.boolean().optional(),
    // Offer the Index ring alongside the widget/back tap. Set for everyone;
    // the app hides the ring choices where it has no ring module.
    offersIndexRing: z.boolean().optional(),
  }),
});

export type ShortcutSetupIntroLog = z.infer<
  typeof shortcutSetupIntroLogSchema
>;
