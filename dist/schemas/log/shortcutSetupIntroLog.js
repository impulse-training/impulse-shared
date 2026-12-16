"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shortcutSetupIntroLogSchema = void 0;
const zod_1 = require("zod");
const timestampSchema_1 = require("../../utils/timestampSchema");
const base_1 = require("./base");
exports.shortcutSetupIntroLogSchema = base_1.logBaseSchema.extend({
    type: zod_1.z.literal("shortcut_setup_intro"),
    isDisplayable: zod_1.z.literal(true),
    data: zod_1.z.object({
        shortcutType: zod_1.z.enum(["back_tap", "lock_screen_widget"]),
        message: zod_1.z.string(),
        respondedAt: timestampSchema_1.timestampSchema.optional(),
        // "index-ring": the member said they have an Index ring and went to set
        // it up (the server opens a setup_index_ring task for it).
        choice: zod_1.z.enum(["voice", "text", "skip", "index-ring"]).optional(),
        // Set when this card is a returning nudge (resurfaced in a later recap
        // after the user tapped "Set up later" during onboarding) rather than the
        // first-time onboarding card. Lets the native UI tailor its copy.
        returning: zod_1.z.boolean().optional(),
        // Offer the Index ring alongside the widget/back tap. Set for everyone;
        // the app hides the ring choices where it has no ring module.
        offersIndexRing: zod_1.z.boolean().optional(),
    }),
});
