"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isValidSupportGroup = exports.isValidSupportGroupMember = exports.supportGroupSchema = exports.supportGroupTypeSchema = exports.supportGroupMemberSchema = exports.supportGroupNotificationPreferencesSchema = exports.supportGroupPermissionsSchema = void 0;
const zod_1 = require("zod");
const objectOf_1 = require("../utils/objectOf");
const timestampSchema_1 = require("../utils/timestampSchema");
const attachment_1 = require("./attachment");
const behaviorTopic_1 = require("./behaviorTopic");
const userMessageLog_1 = require("./log/messageLog/userMessageLog");
const userProfile_1 = require("./userProfile");
const supportGroupPermissions_1 = require("./supportGroupPermissions");
Object.defineProperty(exports, "supportGroupPermissionsSchema", { enumerable: true, get: function () { return supportGroupPermissions_1.supportGroupPermissionsSchema; } });
Object.defineProperty(exports, "supportGroupNotificationPreferencesSchema", { enumerable: true, get: function () { return supportGroupPermissions_1.supportGroupNotificationPreferencesSchema; } });
// Support Group Member Schema
exports.supportGroupMemberSchema = zod_1.z.object({
    userId: zod_1.z.string(),
    userProfile: userProfile_1.userProfileSchema,
    permissions: supportGroupPermissions_1.supportGroupPermissionsSchema.optional(),
    notificationPreferences: supportGroupPermissions_1.supportGroupNotificationPreferencesSchema.optional(),
    // TODO: add timezone
    // timezone: z.string().optional(),
    currentStreak: zod_1.z
        .object({
        streakStart: timestampSchema_1.timestampSchema.optional(),
        color: zod_1.z.string(),
    })
        .optional(),
    joinedAt: timestampSchema_1.timestampSchema.optional(),
    // In a "supporters" group: the person being supported, or one of their
    // supporters.
    role: zod_1.z.enum(["supported", "supporter"]).optional(),
    // The name the others in the group see: what the person asked to be
    // called, or the name a supporter gave.
    displayName: zod_1.z.string().max(40).optional(),
    // A supporter's prompts to leave a message of support (see supportMessage):
    // the one reminder when they have sent nothing, and the occasional nudge to
    // record a fresh one.
    messagePrompts: zod_1.z
        .object({
        remindedAt: timestampSchema_1.timestampSchema.optional(),
        freshPromptAt: timestampSchema_1.timestampSchema.optional(),
    })
        .optional(),
});
// Support Group Type
exports.supportGroupTypeSchema = zod_1.z.enum([
    "system",
    "social",
    "coach",
    "onboarding",
    // One person (ownerId) and the people they invited to follow their recaps.
    "supporters",
    // TODO: Remove after 2026-05-26. Legacy support group type.
    "alignment",
]);
// Support Group Schema
exports.supportGroupSchema = zod_1.z.object({
    id: zod_1.z.string().optional(), // IDS are never passed when creating
    type: exports.supportGroupTypeSchema.default("social"),
    name: zod_1.z.string(),
    description: zod_1.z.string().optional(),
    ownerId: zod_1.z.string(),
    coverPhoto: attachment_1.attachmentSchema.optional(), // Optional cover photo for the group
    membersById: (0, objectOf_1.objectOf)(exports.supportGroupMemberSchema),
    memberIds: zod_1.z.array(zod_1.z.string()).default([]), // For efficient array-contains queries
    unreadMessageCountsById: (0, objectOf_1.objectOf)(zod_1.z.number()),
    image: attachment_1.attachmentSchema.optional(),
    isPublic: zod_1.z.boolean().optional(),
    isTemplate: zod_1.z.boolean().optional().default(false),
    inviteCode: zod_1.z.string().optional(),
    lastMessage: userMessageLog_1.userMessageLogSchema.optional(),
    tacticCount: zod_1.z.number().default(0),
    createdAt: timestampSchema_1.timestampSchema.optional(),
    updatedAt: timestampSchema_1.timestampSchema.optional(),
    archivedAt: timestampSchema_1.timestampSchema.optional(),
    // References to behavior topics this group focuses on (for reference)
    behaviorTopicIds: zod_1.z.array(behaviorTopic_1.behaviorTopicIdSchema).optional(),
    timezoneOffsets: zod_1.z.array(zod_1.z.number()).optional(),
    // "supporters" groups. What the person lets their supporters see.
    share: zod_1.z
        .object({
        // Whether they recapped, and the run.
        recaps: zod_1.z.boolean().default(true),
        // How each day went for their behaviors (green/red), with the recap.
        dayOutcomes: zod_1.z.boolean().default(false),
    })
        .optional(),
    // The person's recap run, kept by the server as they recap (see recapRun).
    run: zod_1.z
        .object({
        days: zod_1.z.number(),
        best: zod_1.z.number(),
        recentDates: zod_1.z.array(zod_1.z.string()),
        lastRecapDate: zod_1.z.string().optional(),
        updatedAt: timestampSchema_1.timestampSchema.optional(),
    })
        .optional(),
    // The last day (the person's yyyy-MM-dd) supporters were told no recap
    // had come in by recap time, so it is told once.
    lastMissNoticeDate: zod_1.z.string().optional(),
    // "supporters" groups: messages of support (see supportMessage). Off as a
    // whole, or per supporter (senderIds, including WhatsApp "wa_" senders).
    supportMessages: zod_1.z
        .object({
        enabled: zod_1.z.boolean().default(true),
        offSenderIds: zod_1.z.array(zod_1.z.string()).default([]),
    })
        .optional(),
    // Whether this group is open for new members to join
    isOpen: zod_1.z.boolean().optional(),
    // Maximum number of members for this group
    maxMembers: zod_1.z.number().optional(),
    // Time slots the coach makes available for the user to choose from
    availableSlots: zod_1.z
        .array(zod_1.z.object({
        dayOfWeek: zod_1.z.number().int().min(0).max(6),
        hour: zod_1.z.number().int().min(0).max(23),
        minute: zod_1.z.number().int().min(0).max(59),
    }))
        .optional(),
    // Recurring coaching call slot claimed by the user
    scheduledCallSlot: zod_1.z
        .object({
        dayOfWeek: zod_1.z.number().int().min(0).max(6),
        startTime: zod_1.z.string(),
        endTime: zod_1.z.string(),
        timezone: zod_1.z.string(),
    })
        .nullable()
        .optional(),
});
// Type guard functions
const isValidSupportGroupMember = (value) => {
    return exports.supportGroupMemberSchema.safeParse(value).success;
};
exports.isValidSupportGroupMember = isValidSupportGroupMember;
const isValidSupportGroup = (value) => {
    return exports.supportGroupSchema.safeParse(value).success;
};
exports.isValidSupportGroup = isValidSupportGroup;
