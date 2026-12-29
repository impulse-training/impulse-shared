"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isUserData = exports.getActiveClosingReflectionPrompt = exports.userDataSchema = void 0;
const userPlan_1 = require("./userPlan");
const voiceEngine_1 = require("./voiceEngine");
const zod_1 = require("zod");
const ringWaitlist_1 = require("./ringWaitlist");
const timestampSchema_1 = require("../utils/timestampSchema");
const supportGroup_1 = require("./supportGroup");
const first_1 = require("./first");
const tacticPreferences_1 = require("./tacticPreferences");
const accountMergeRequest_1 = require("./accountMergeRequest");
// Inline recap trigger schema (time-based). Recaps are daily — they fire
// every day at this time (Sunday additionally runs the weekly review). There
// is no per-weekday cadence; any legacy `weekdays` on old docs is ignored.
const recapTriggerSchema = zod_1.z.object({
    hour: zod_1.z.number().min(0).max(23),
    minute: zod_1.z.number().min(0).max(59),
});
const recapReminderTimeSchema = zod_1.z.object({
    hour: zod_1.z.number().min(0).max(23),
    minute: zod_1.z.number().min(0).max(59),
});
/**
 * An optional user-authored reflection that closes the recap, asked AFTER the
 * night's behavior-anchored recap question has run its course.
 *
 * The recap is deliberately focused on the behavior the user is trying to
 * break, which makes it a fairly unsparing ritual by design. This is the one
 * place the user gets to point it somewhere of their own choosing — gratitude,
 * what went well, anything. It is a REFLECTION, not a tracked behavior: there
 * is no streak, goal, or adherence attached to it, which is what keeps it on
 * the right side of "Impulse only tracks behaviors you want to do less of".
 *
 * `prompt` is the user's own words and is handed to the assistant verbatim as
 * the beat's frame — the AI runs the conversation but never authors the
 * question.
 */
const recapClosingReflectionSchema = zod_1.z.object({
    enabled: zod_1.z.boolean().default(false),
    prompt: zod_1.z.string().max(300).optional(),
});
/**
 * The proactive morning check-in: at this local time each day the app RINGS
 * the user (a native incoming call from "Impulse") and the answer opens a voice
 * session with the coach. The session is yesterday's recap when yesterday's
 * totals are still unconfirmed, otherwise a general session seeded for the
 * morning; either way it covers how they're feeling and what they'll reach for
 * today (see processMorningCheckIns in impulse-functions).
 *
 * Time is :00/:30-slotted like the recap trigger — the scheduler ticks every
 * 30 minutes and matches via the local-slot engine, so a 7:50 setting fires at
 * the 7:30 slot. The settings screen only offers :00/:30 times.
 */
const morningCheckInSchema = zod_1.z.object({
    enabled: zod_1.z.boolean().default(false),
    hour: zod_1.z.number().min(0).max(23),
    minute: zod_1.z.number().min(0).max(59),
    // The day (YYYY-MM-DD) a morning call last suggested a later check-in time,
    // because the user kept missing the ring. Keeps the suggestion to once a
    // week when they would rather keep their time.
    timeSuggestedOn: zod_1.z.string().optional(),
});
const latestSupportGroupMessageSchema = zod_1.z.object({
    senderId: zod_1.z.string(),
    message: zod_1.z.string(),
    sentAt: timestampSchema_1.timestampSchema,
});
exports.userDataSchema = zod_1.z.object({
    id: zod_1.z.string().optional(),
    createdAt: timestampSchema_1.timestampSchema.optional(),
    updatedAt: timestampSchema_1.timestampSchema.optional(),
    // Last-activity signals. `lastActive` is refreshed on app open + hourly by
    // scheduled_updateLastActive; `lastLogin` is the legacy fallback. These drive
    // the derived engagement level (see getEngagementLevel in impulse-shared).
    lastActive: timestampSchema_1.timestampSchema.optional(),
    lastLogin: timestampSchema_1.timestampSchema.optional(),
    // The true "opened the app" signal: written client-side (deferred) on every
    // app foreground. Unlike `lastActive` (recomputed from genuine logs), this
    // moves even on a pure browse-and-close with no logging.
    lastVisit: timestampSchema_1.timestampSchema.optional(),
    // Set true the first time we respond to one of the user's messages. Marks a
    // user as having genuinely engaged (had a conversation) even if they never
    // created a behavior — gates markInactiveUsersForDeletion so such accounts
    // are never treated as dead signups.
    hasEverEngaged: zod_1.z.boolean().optional(),
    // They passed on keeping an eye on how they feel (the Journal's invitation
    // to someone tracking no feelings). It isn't offered again.
    feelingsInviteDismissedAt: timestampSchema_1.timestampSchema.optional(),
    // Authentication
    recoveryKeyHash: zod_1.z.string().optional(),
    // Account merge (see accountMergeRequest.ts). On the account in use: the
    // request an admin started for it, for the app to show. On an abandoned
    // account merged into another: where it went (it is read-only from then on,
    // and its recovery key signs in to that account).
    accountMergeRequest: accountMergeRequest_1.userAccountMergePointerSchema.optional(),
    mergedInto: accountMergeRequest_1.userMergedIntoSchema.optional(),
    defaultSessionMode: zod_1.z.enum(["text", "voice"]).default("text"),
    llmProvider: zod_1.z.enum(["openai", "anthropic"]).optional(),
    // Subscription plan. Written by the server only (the rules refuse an owner's
    // write) and read through effectivePlan, never directly.
    plan: userPlan_1.userPlanSchema.optional(),
    // The ring (see impulse-functions utils/ringOffer). Absent on members from
    // before it was required. `awaitingRing`: in their baseline until it pairs.
    awaitingRing: zod_1.z.boolean().optional(),
    ringPairedAt: timestampSchema_1.timestampSchema.optional(),
    /** Set by us: through the whole app without a ring or the region gate. */
    ringExempt: zod_1.z.boolean().optional(),
    /**
     * Set by us: sees the step down for alcohol before its numbers are approved
     * (STEP_DOWN_LIMITS.clinicallyApproved).
     */
    stepDownPreview: zod_1.z.boolean().optional(),
    /** Paired, and the first press (their test call) is still to come. */
    ringTestPending: zod_1.z.boolean().optional(),
    /** Why one can't be offered to them yet, as the app reported at signup. */
    ringUnavailable: ringWaitlist_1.ringUnavailableReasonSchema.optional(),
    // Account creation metadata
    createdViaSimulator: zod_1.z.boolean().optional(),
    // User role
    role: zod_1.z.enum(["user", "coach", "support"]).default("user"),
    // "supporter": signed up only to follow someone's recaps. No behaviors,
    // coach or experiment; left out of user metrics, outreach and the jobs
    // that act on a user's day. Absent means a full account; "Start your own"
    // removes it.
    accountType: zod_1.z.enum(["full", "supporter"]).optional(),
    // Weekly boards (see board.ts): whether they joined, and where they are.
    board: zod_1.z
        .object({
        optedIn: zod_1.z.boolean(),
        boardId: zod_1.z.string().optional(),
        level: zod_1.z.number().optional(),
    })
        .optional(),
    // Notification settings
    notificationsEnabled: zod_1.z.boolean().default(true),
    notifyOnSignUp: zod_1.z.boolean().optional(),
    notifyOnCoachingApplication: zod_1.z.boolean().optional(),
    expoPushToken: zod_1.z.string().nullable().default(null),
    // User-level tactic controls (suppression/pins/hidden mixes) - see
    // tacticPreferences.ts. Written by the user and by coaches via the
    // dashboard; previously present on docs but untyped here.
    tacticPreferences: tacticPreferences_1.tacticPreferencesSchema.optional(),
    // Device-specific tokens for native incoming-call pushes (coach "call now").
    // Distinct from expoPushToken because VoIP/CallKit and Android full-screen
    // call notifications cannot be delivered through Expo's push service.
    // voipPushToken: iOS PushKit token (sent direct to APNs, .voip topic).
    // voipBundleId: the bundle id of the build that issued voipPushToken. A
    //   PushKit token is only valid for the topic "<bundle id>.voip", and the dev
    //   build installs alongside the App Store one under a DIFFERENT bundle id
    //   (see impulse-native app.config.js), so a hardcoded topic makes APNs
    //   reject every dev-build token with DeviceTokenNotForTopic. Null on docs
    //   written before the app started reporting it.
    // fcmCallToken: Android raw FCM token (high-priority data message).
    voipPushToken: zod_1.z.string().nullable().default(null),
    voipBundleId: zod_1.z.string().nullable().default(null),
    fcmCallToken: zod_1.z.string().nullable().default(null),
    notificationSettings: zod_1.z
        .object({
        debriefReminders: zod_1.z.boolean().default(true),
    })
        .default({
        debriefReminders: true,
    }),
    appVersion: zod_1.z.string().optional(),
    device: zod_1.z
        .object({
        osName: zod_1.z.string().optional(),
        osVersion: zod_1.z.string().optional(),
        brand: zod_1.z.string().optional(),
        manufacturer: zod_1.z.string().optional(),
        modelName: zod_1.z.string().optional(),
        modelId: zod_1.z.string().optional(),
        deviceName: zod_1.z.string().optional(),
        isDevice: zod_1.z.boolean().optional(),
        // Marketing version of the binary this real device last booted.
        // Written only from real hardware (useUserMetadataSync's isDevice
        // guard); the OTA release gate reads it to decide a binary is live.
        nativeVersion: zod_1.z.string().optional(),
        // How that binary was installed (InstallSource native module; absent on
        // binaries that predate it). The OTA gate only counts "appstore" boots.
        installSource: zod_1.z
            .enum(["appstore", "testflight", "development", "simulator"])
            .optional(),
        // The native runtime of that binary (expo-updates). An OTA reaches this
        // phone only when its own runtime is equal, so impulse-native's release
        // reads it to learn of a binary nobody recorded.
        runtimeVersion: zod_1.z.string().optional(),
    })
        .optional(),
    isAppEnabled: zod_1.z.boolean().optional(),
    // Account deletion metadata
    deletionRequestedAt: timestampSchema_1.timestampSchema.optional(),
    // "system" = auto-flagged by a scheduled job (e.g. inactive signups with no
    // behaviors), as opposed to a user- or admin-initiated request.
    deletionRequestedBy: zod_1.z.enum(["user", "admin", "system"]).optional(),
    // User preferences
    theme: zod_1.z.enum(["light", "dark", "system"]).default("system"),
    // Calendar preferences
    weekStartsOn: zod_1.z.union([zod_1.z.literal(0), zod_1.z.literal(1)]).default(1), // 0 = Sunday, 1 = Monday
    // Morning check-in call. See morningCheckInSchema.
    morningCheckIn: morningCheckInSchema.optional(),
    // Recap configuration
    recap: zod_1.z
        .object({
        trigger: recapTriggerSchema,
        reminderTime: recapReminderTimeSchema.optional(),
        // Pauses all scheduled recap notifications (prompt, follow-up,
        // reminder) without touching the trigger config. Silent journal
        // drafts and on-demand recaps still work. Cleared by the
        // resume_recap_reminders card (or manually).
        paused: zod_1.z.boolean().optional(),
        // Optional user-authored beat that closes the recap on a note of their
        // choosing. See recapClosingReflectionSchema.
        closingReflection: recapClosingReflectionSchema.optional(),
    })
        .optional(),
    /**
     * protect_next_window — resisted-path containment (see
     * protectNextWindowTaskSchema): once a resisted urge is debriefed and
     * settled, the session turns to protecting the next vulnerable window
     * instead of just closing. The acted path's containment is contain_lapse;
     * this flag governs only the resisted path. Opt-in (default off) while it's
     * dogfooded.
     *
     * `lastOfferedDateString` is the once-per-local-day cap: stamped when the
     * protect_next_window task is actually injected, checked before injecting
     * another. Cap on OFFERS, not completions — a user who said "not now" this
     * morning shouldn't be re-asked tonight.
     */
    protectNextWindow: zod_1.z
        .object({
        enabled: zod_1.z.boolean().default(false),
        lastOfferedDateString: zod_1.z.string().optional(),
    })
        .optional(),
    /**
     * Check-ins the coach sets on its own: the evening check-in after a morning
     * slip, or one to anchor the rest of a hard day. The coach sets these without
     * asking, so this is the user's way to say no to all of them. Absent = on.
     * A check-in the user asks for ("check on me at 3") is always set.
     */
    coachCheckIns: zod_1.z
        .object({
        enabled: zod_1.z.boolean(),
    })
        .optional(),
    // If true, this user will be added to the tech support group for all new signups
    isImpulseTeam: zod_1.z.boolean().optional(),
    // If true, this user will be auto-added as a default member of new accountability support groups
    addToAccountabilitySupportGroups: zod_1.z.boolean().optional(),
    // Tracks whether user has previously set up an experiment (to skip intro screen)
    hasSetupExperiment: zod_1.z.boolean().optional(),
    // Support group signup wizard completion
    supportGroupSignupCompletedAt: timestampSchema_1.timestampSchema.optional(),
    // Coach approved user as eligible to join the experiment
    markedAsEligibleAt: timestampSchema_1.timestampSchema.optional(),
    calendarBehaviorIds: zod_1.z.array(zod_1.z.string()).optional(),
    // Coach flag - set when user is approved as a coach
    isCoach: zod_1.z.boolean().optional(),
    // Coach "notify me when they come back" one-shot. When armed, the next
    // lastActive bump on this (client) user doc pushes the coach and then the
    // whole object is deleted (one-shot; re-arming is a deliberate coach action).
    // A silent app open counts, since auth alone bumps lastActive.
    coachWatch: zod_1.z
        .object({
        notifyOnReturn: zod_1.z.boolean(),
        // The coach uid to notify (denormalized so the trigger doesn't have to
        // resolve coachId, and so it keeps working if the assignment changes).
        coachId: zod_1.z.string(),
        armedAt: timestampSchema_1.timestampSchema,
    })
        .optional(),
    latestSupportGroupMessages: zod_1.z
        .record(supportGroup_1.supportGroupTypeSchema, latestSupportGroupMessageSchema)
        .optional(),
    // User location (ISO 3166-1 alpha-2 country code)
    country: zod_1.z.string().optional(),
    // Recovery key saved status
    recoveryKeySaved: zod_1.z.boolean().optional(),
    // Disclaimer acceptance
    disclaimerAcceptedAt: timestampSchema_1.timestampSchema.optional(),
    // Which voice engine this user's calls run on, per kind, when it differs
    // from config/voiceEngine. See voiceEngineOverridesSchema.
    voiceEngineOverrides: voiceEngine_1.voiceEngineOverridesSchema.optional(),
    // Consent to send session content to the third-party AI provider (OpenAI).
    // Absent means never asked or declined; either way the AI coach is gated off
    // both in the app and on the server. `version` is AI_DATA_CONSENT_VERSION at
    // the time of acceptance, so a material change to what we send can re-ask.
    aiDataConsent: zod_1.z
        .object({
        acceptedAt: timestampSchema_1.timestampSchema,
        version: zod_1.z.number(),
    })
        .optional(),
    // One-time migration flags
    migrations: zod_1.z
        .object({
        recommendedLibraryDone: zod_1.z.boolean().optional(),
        // Pre-seeds the curated starter tactics + their collections into the
        // user's library (replaces the old in-library "Suggested" sections).
        starterLibraryDone: zod_1.z.boolean().optional(),
    })
        .optional(),
    // "Firsts" — one-time achievements (e.g. first impulse button press)
    firsts: first_1.firstsSchema.optional(),
    // Roadmap / "What we're building" seen tracker
    seenRoadmapItemIds: zod_1.z.array(zod_1.z.string()).optional(),
    roadmapNotificationsEnabled: zod_1.z.boolean().optional(),
    // Voice preference for coach check-in calls
    zaraVoiceId: zod_1.z.enum(["alloy", "shimmer", "echo"]).optional(),
    // Coaching opt-in, toggled by a coach from the dashboard. Gates the
    // client-facing coaching surfaces (e.g. the Home "Coaching" card that shows
    // upcoming coach sessions). Absent/false = the user sees no coaching UI.
    coachingEnabled: zod_1.z.boolean().optional(),
    // Coach check-in configuration — which coach and which weekly slot the user has claimed
    zaraCoachId: zod_1.z.string().optional(),
    zaraSlot: zod_1.z
        .object({
        dayOfWeek: zod_1.z.number().int().min(0).max(6),
        hour: zod_1.z.number().int().min(0).max(23),
        minute: zod_1.z.number().int().min(0).max(59),
    })
        .nullable()
        .optional(),
    // Slots this user offers as a coach (HH:MM string format matches existing Firestore data)
    coachAvailability: zod_1.z
        .array(zod_1.z.object({
        dayOfWeek: zod_1.z.number().int().min(0).max(6),
        startTime: zod_1.z.string(), // "HH:MM"
        endTime: zod_1.z.string(), // "HH:MM"
    }))
        .optional(),
    concurrentUserAccountIds: zod_1.z.array(zod_1.z.string()).optional(),
    // Generated fake name for admin display
    pseudonym: zod_1.z.string().optional(),
    // Emoji avatar chosen by user (synced from userProfile)
    emojiId: zod_1.z.object({ emoji: zod_1.z.string() }).optional(),
    // Denormalized from auth custom claims so admin can query without auth lookup
    onboardingCompleted: zod_1.z.boolean().optional(),
    // Denormalized behavior names for admin list display
    behaviorNames: zod_1.z.array(zod_1.z.string()).optional(),
    // Coach-authored guidance shown to the user between calls
    coachInstructions: zod_1.z.string().optional(),
    // Ongoing support request — the user asks (from the native app, after their
    // first coach check-in) to be taken on for ongoing coaching. A coach reviews
    // and approves/declines it from the coach dashboard. Placeholder for the
    // premium coaching upgrade.
    ongoingSupport: zod_1.z
        .object({
        status: zod_1.z.enum(["requested", "approved", "declined"]).default("requested"),
        requestedAt: timestampSchema_1.timestampSchema,
        resolvedAt: timestampSchema_1.timestampSchema.optional(),
        resolvedByCoachId: zod_1.z.string().optional(),
    })
        .optional(),
});
/**
 * The closing reflection is live only when the user turned it on AND wrote a
 * prompt — an enabled-but-blank config has nothing to ask, so every caller
 * (task writer, close guard, prompt builder) must agree it is off. Returns the
 * trimmed prompt so callers don't each re-trim.
 */
const getActiveClosingReflectionPrompt = (userData) => {
    var _a, _b;
    const config = (_a = userData === null || userData === void 0 ? void 0 : userData.recap) === null || _a === void 0 ? void 0 : _a.closingReflection;
    if (!(config === null || config === void 0 ? void 0 : config.enabled))
        return null;
    const prompt = (_b = config.prompt) === null || _b === void 0 ? void 0 : _b.trim();
    return prompt ? prompt : null;
};
exports.getActiveClosingReflectionPrompt = getActiveClosingReflectionPrompt;
// Type guard for User
const isUserData = (value) => exports.userDataSchema.safeParse(value).success;
exports.isUserData = isUserData;
