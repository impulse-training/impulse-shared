import { z } from "zod";
import { timestampSchema } from "../utils/timestampSchema";

/** Why the Impulse ring can't be offered to someone yet. */
export const ringUnavailableReasonSchema = z.enum(["region", "android"]);
export type RingUnavailableReason = z.infer<typeof ringUnavailableReasonSchema>;

/**
 * Someone waiting for Impulse to reach them (ringWaitlist/{userId}). Accounts
 * are anonymous, so the contact is a push notification to that user.
 */
export const ringWaitlistEntrySchema = z.object({
  userId: z.string(),
  reason: ringUnavailableReasonSchema,
  region: z.string().nullable(),
  platform: z.string(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
});
export type RingWaitlistEntry = z.infer<typeof ringWaitlistEntrySchema>;
