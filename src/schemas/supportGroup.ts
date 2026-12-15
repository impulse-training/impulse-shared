import { z } from "zod";
import { objectOf } from "../utils/objectOf";
import { timestampSchema } from "../utils/timestampSchema";
import { attachmentSchema } from "./attachment";
import { behaviorTopicIdSchema } from "./behaviorTopic";
import { userMessageLogSchema } from "./log/messageLog/userMessageLog";
import { userProfileSchema } from "./userProfile";
import {
  supportGroupPermissionsSchema,
  supportGroupNotificationPreferencesSchema,
} from "./supportGroupPermissions";

// Re-export for backward compatibility
export type {
  SupportGroupPermissions,
  SupportGroupNotificationPreferences,
} from "./supportGroupPermissions";
export {
  supportGroupPermissionsSchema,
  supportGroupNotificationPreferencesSchema,
};

// Support Group Member Schema
export const supportGroupMemberSchema = z.object({
  userId: z.string(),
  userProfile: userProfileSchema,
  permissions: supportGroupPermissionsSchema.optional(),
  notificationPreferences: supportGroupNotificationPreferencesSchema.optional(),
  // TODO: add timezone
  // timezone: z.string().optional(),
  currentStreak: z
    .object({
      streakStart: timestampSchema.optional(),
      color: z.string(),
    })
    .optional(),
  joinedAt: timestampSchema.optional(),
  // In a "supporters" group: the person being supported, or one of their
  // supporters.
  role: z.enum(["supported", "supporter"]).optional(),
  // The name the others in the group see: what the person asked to be
  // called, or the name a supporter gave.
  displayName: z.string().max(40).optional(),
  // A supporter's prompts to leave a message of support (see supportMessage):
  // the one reminder when they have sent nothing, and the occasional nudge to
  // record a fresh one.
  messagePrompts: z
    .object({
      remindedAt: timestampSchema.optional(),
      freshPromptAt: timestampSchema.optional(),
    })
    .optional(),
});

// Support Group Type
export const supportGroupTypeSchema = z.enum([
  "system",
  "social",
  "coach",
  "onboarding",
  // One person (ownerId) and the people they invited to follow their recaps.
  "supporters",
  // TODO: Remove after 2026-05-26. Legacy support group type.
  "alignment",
]);
export type SupportGroupType = z.infer<typeof supportGroupTypeSchema>;

// Support Group Schema
export const supportGroupSchema = z.object({
  id: z.string().optional(), // IDS are never passed when creating
  type: supportGroupTypeSchema.default("social"),
  name: z.string(),
  description: z.string().optional(),
  ownerId: z.string(),
  coverPhoto: attachmentSchema.optional(), // Optional cover photo for the group
  membersById: objectOf(supportGroupMemberSchema),
  memberIds: z.array(z.string()).default([]), // For efficient array-contains queries
  unreadMessageCountsById: objectOf(z.number()),
  image: attachmentSchema.optional(),
  isPublic: z.boolean().optional(),
  isTemplate: z.boolean().optional().default(false),
  inviteCode: z.string().optional(),
  lastMessage: userMessageLogSchema.optional(),
  tacticCount: z.number().default(0),
  createdAt: timestampSchema.optional(),
  updatedAt: timestampSchema.optional(),
  archivedAt: timestampSchema.optional(),

  // References to behavior topics this group focuses on (for reference)
  behaviorTopicIds: z.array(behaviorTopicIdSchema).optional(),
  timezoneOffsets: z.array(z.number()).optional(),

  // "supporters" groups. What the person lets their supporters see.
  share: z
    .object({
      // Whether they recapped, and the run.
      recaps: z.boolean().default(true),
      // How each day went for their behaviors (green/red), with the recap.
      dayOutcomes: z.boolean().default(false),
    })
    .optional(),
  // The person's recap run, kept by the server as they recap (see recapRun).
  run: z
    .object({
      days: z.number(),
      best: z.number(),
      recentDates: z.array(z.string()),
      lastRecapDate: z.string().optional(),
      updatedAt: timestampSchema.optional(),
    })
    .optional(),
  // The last day (the person's yyyy-MM-dd) supporters were told no recap
  // had come in by recap time, so it is told once.
  lastMissNoticeDate: z.string().optional(),
  // "supporters" groups: messages of support (see supportMessage). Off as a
  // whole, or per supporter (senderIds, including WhatsApp "wa_" senders).
  supportMessages: z
    .object({
      enabled: z.boolean().default(true),
      offSenderIds: z.array(z.string()).default([]),
    })
    .optional(),
  // Whether this group is open for new members to join
  isOpen: z.boolean().optional(),
  // Maximum number of members for this group
  maxMembers: z.number().optional(),

  // Time slots the coach makes available for the user to choose from
  availableSlots: z
    .array(
      z.object({
        dayOfWeek: z.number().int().min(0).max(6),
        hour: z.number().int().min(0).max(23),
        minute: z.number().int().min(0).max(59),
      }),
    )
    .optional(),

  // Recurring coaching call slot claimed by the user
  scheduledCallSlot: z
    .object({
      dayOfWeek: z.number().int().min(0).max(6),
      startTime: z.string(),
      endTime: z.string(),
      timezone: z.string(),
    })
    .nullable()
    .optional(),
});

// Export types inferred from schemas
export type SupportGroupMember = z.infer<typeof supportGroupMemberSchema>;
export type SupportGroup = z.infer<typeof supportGroupSchema>;

// Type guard functions
export const isValidSupportGroupMember = (
  value: unknown,
): value is SupportGroupMember => {
  return supportGroupMemberSchema.safeParse(value).success;
};

export const isValidSupportGroup = (value: unknown): value is SupportGroup => {
  return supportGroupSchema.safeParse(value).success;
};
