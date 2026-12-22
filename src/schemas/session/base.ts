import { z } from "zod";
import { documentReferenceSchema } from "../../utils/documentReferenceSchema";
import { timestampSchema } from "../../utils/timestampSchema";
import { behaviorTrackingDataSchema } from "../behaviorTrackingData";
import { tacticSchema } from "../tactic/tactic";
import { sessionSummarySchema } from "../sessionSummary";

const sessionTypeSchema = z.enum([
  "impulse",
  "general",
  "onboarding",
  "recap",
  "behavior",
  "dayRecap",
  "timePlan",
  "locationPlan",
  "adjustment",
  "alignment", // TODO: Remove after 2026-05-26 — legacy value, replaced by "onboarding"
  "welcome",
  "tactic",
  "recoveryKey", // TODO: Remove after 2026-07-05 — replaced by "tasks" session type
  "tasks",
  "demo",
  "milestone",
  "toolkitPlanning",
  "zaraCheckIn", // Weekly voice check-in with a coach — excluded from the journal
]);

// Session schema
export const sessionBaseSchema = z.object({
  id: z.string().optional(),
  type: sessionTypeSchema.default("general"),
  title: z.string(),
  behaviorIds: z.array(z.string()).optional(),
  /**
   * The urge this conversation is about (users/{uid}/moments/{id}), set by the
   * server once it has found or opened one. A conversation is not the moment:
   * several can share one, and most have none.
   */
  momentId: z.string().optional(),
  date: timestampSchema,
  dateString: z.string(),
  userId: z.string(),

  mode: z.enum(["text", "voice"]).default("text"),
  voiceEnabled: z.boolean().optional(),

  currentTactic: tacticSchema.optional(),
  currentTacticStepIndex: z.number().optional(),

  // Whether this session is a draft (created before any logs exist)
  // Draft sessions should be hidden in UI until a log is added
  isDraft: z.boolean().optional().default(false),

  // Whether to show the tactics sheet in this session (defaults to true for impulse/general)
  showTactics: z.boolean().optional(),

  // Pre-computed summary data for session cards - updated when session is closed
  summaryData: sessionSummarySchema.optional(),
  behaviorDataTotals: z.array(behaviorTrackingDataSchema).optional(),
  // Context the server stamped on the session when opening it (proactive
  // outreach, scheduled check-ins). Prepended to the per-type system prompt
  // on every respond turn — it augments the prompt, it does not replace it.
  seededInstructions: z.string().optional(),
  // The strategy this conversation is about (users/{uid}/strategies/{id}):
  // set on the chat opened from a strategy's screen. The prompt shows that
  // strategy and reviseStrategy revises it.
  strategyId: z.string().optional(),
  // Deprecated pre-2026-08 name for seededInstructions. Old session docs
  // still carry it and readers fall back to it; never write it.
  defaultSystemPrompt: z.string().optional(),
  summary: z.string().optional(),
  aiSummary: z.string().optional(),
  summaryRequestedAt: timestampSchema.optional(),
  summarizedAt: timestampSchema.nullable(),
  /**
   * Held by whichever taskSummarizeSession dispatch is currently doing the
   * work, so the others stand down.
   *
   * `summarizedAt` says the work is DONE; this says it is UNDERWAY, which is
   * the state that was missing. Summarization is enqueued per log write, so a
   * chatty session dispatches many tasks at once and they all used to read
   * "no summary yet" before any of them had written one — each then paying
   * for a summary and a full-transcript tactic extraction.
   *
   * Never written alongside `updatedAt`: that field is what the cooldown and
   * sessionNeedsSummary both read, and stamping it here would make the
   * session look freshly active and re-enqueue itself forever.
   */
  summarizeClaimedAt: timestampSchema.optional(),
  /**
   * The after-session sweeps (functions `sessionSweeps`) still to run against
   * the current summary. Set to every sweep that applies when a summary is
   * written; each one removes its name when it finishes, so a retried task
   * runs only the sweeps that failed. Never written alongside `updatedAt`.
   */
  sweepsOwed: z.array(z.string()).optional(),
  reflectRequestedAt: timestampSchema.optional(),

  // The follow-up a conversation gets once the user goes quiet
  // (impulse-functions taskProcessDebriefUrge). Any conversation the user
  // took part in can get one, not only an impulse moment; the impulse-only
  // parts (the urge question, actedOnUrge) stay on impulse sessions.
  //
  // When it is due: the last interaction plus a quiet period. Pushed forward
  // by each interaction; the task re-arms itself off it.
  debriefAfter: timestampSchema.optional(),
  // Waiting on a follow-up. Set when the first one is scheduled, cleared when
  // a follow-up is sent (or the conversation is past following up). The
  // pass that sends one gathers every waiting conversation by this flag.
  followUpPending: z.boolean().optional(),
  // When the follow-up covering this conversation was sent. Written to every
  // conversation the follow-up combined, in one transaction before it is
  // written, so two firings can never both send.
  followUpSentAt: timestampSchema.optional(),
  // A follow-up that combined several conversations is posted in one of them
  // (the newest impulse moment, else the newest). The others point to it.
  debriefCombinedIntoSessionId: z.string().optional(),

  // Where the session was created from. "ring": a press on a wearable button
  // (Pebble Index 01 via its app's webhook), handled by callbacks/ringButton.
  origin: z.enum(["native", "mac", "ring"]).optional(),

  // Which app feature/flow created this session (as opposed to `origin`,
  // which is about the client device). Currently only set on "behavior"
  // sessions created by the recap "adjust totals" flow.
  // "morningCheckIn": opened by the scheduled morning check-in (a recap for
  // yesterday, or a general session when yesterday was already confirmed).
  // The prompt builders read it to add the morning-call beats.
  source: z.enum(["adjustment", "morningCheckIn"]).optional(),

  // Stamped by processMorningCheckIns when it delivers the morning check-in
  // into this session. Idempotency marker for the scheduler (one delivery per
  // session) and a record of how the user was reached.
  morningCheckIn: z
    .object({
      deliveredAt: timestampSchema,
      // "call": the phone rang (VoIP/FCM push accepted). "push": no call
      // token or the ring failed, so a regular notification went instead.
      deliveredAs: z.enum(["call", "push"]),
      // The local date the check-in was for (the morning it fired).
      dateString: z.string(),
    })
    .optional(),

  // True when this session represents a behavior total that wasn't tied to a
  // specific time of day (e.g. a recap adjustment with no time picked).
  // `date` still holds a real end-of-day timestamp so the session sorts last
  // among the day's journal entries and range queries still match it — the
  // UI uses this flag to hide the (meaningless) clock-time label.
  timeUnspecified: z.boolean().optional(),

  triggerId: z.string().nullable().optional(),

  agentConnectedAt: timestampSchema.optional(),

  // Allow for sharing with users
  sharingMessage: z.string().optional(),
  sharedWithUserIds: z.array(z.string()),
  sharedWithSupportGroups: z.array(documentReferenceSchema),

  openAfter: timestampSchema.optional(),
  firstOpenedAt: timestampSchema.optional(),
  updatedAt: timestampSchema.optional(),
  createdAt: timestampSchema.optional(),
  lastReadAt: timestampSchema.optional(),
  unreadSince: timestampSchema.optional(),

  // Denormalized from the newest user/assistant message log by the
  // afterUserLogWrite trigger. Recency signal for the chats list —
  // deliberately NOT updatedAt, which any session mutation bumps and which
  // the summarize cooldown compares against.
  lastMessageAt: timestampSchema.optional(),
  lastMessagePreview: z.string().optional(),

  // "Hide from home" watermark, set client-side from the chats rail. The rail
  // shows a thread only while `lastMessageAt > hiddenFromHomeAt`, so hiding
  // retires the thread AS IT STANDS rather than flagging it forever: the next
  // message moves lastMessageAt past the mark and the thread returns on its
  // own. A boolean would suppress a conversation the user had gone back to.
  // Home-rail only — the all-chats screen ignores it.
  hiddenFromHomeAt: timestampSchema.optional(),

  responseStartedProcessingAt: timestampSchema.optional(),
  responseRequestId: z.string().optional(),
  responseError: z.string().nullable().optional(),
  planStartedProcessingAt: timestampSchema.optional(),

  startedPlanIds: z.array(z.string()).optional(),
  completedPlanIds: z.array(z.string()).optional(),

  // ID of the active call log document (in users/{userId}/logs)
  activeCallLogId: z.string().optional(),

  // A message of support that played before this text chat opened
  // (users/{userId}/supportMessages). Only which one: never its words.
  supportMessageId: z.string().optional(),

  // Coach guidance injected in real-time into a live voice session
  coachGuidanceItems: z
    .array(z.object({ id: z.string(), text: z.string(), sentAt: timestampSchema }))
    .optional(),

  // Context the server learned mid-call, for an ElevenLabs call to hear. Its
  // prompt is fixed when the call is prepared and there is no server API into a
  // live conversation, so the app (which holds it) relays each new item.
  //
  // `respond` picks how. Without it the item is background (sendContextualUpdate),
  // which ElevenLabs never answers. With it the app sends it as a typed message
  // (sendUserMessage), the only client event that makes the agent speak: for
  // something done on screen the call must react to now (a tactic completed or
  // opened, the day's totals confirmed on the card). Its text says it is not the
  // user speaking, and its echoed user turn ("...") is never logged as one.
  liveCallContextUpdates: z
    .array(
      z.object({
        id: z.string(),
        text: z.string(),
        createdAt: timestampSchema,
        respond: z.boolean().optional(),
      }),
    )
    .optional(),

  // Multi-select tags: tagGroupId → array of selected optionIds
  tags: z.record(z.string(), z.array(z.string())).optional(),

  // Set when the AI calls showCloseButton — indicates the conversation has reached a natural end.
  // Cleared again if the assistant's next turn asks a question, so the close stays an offer.
  aiFinalizedAt: timestampSchema.optional(),

  // Which stage decided the close. Recaps withhold showCloseButton from the session
  // AI and route the decision through judgeRecapClose ("reviewer"); every other
  // session type has the AI call the tool itself ("ai"). Recorded so the agreement
  // rate between the cheap prefilter and the reviewer stays auditable in Firestore
  // rather than only for as long as logs are retained.
  closeDecidedBy: z.enum(["ai", "reviewer"]).optional(),

  // Deletion state - set when the user initiates deletion from the UI
  startedDeletingAt: timestampSchema.optional(),
  deletingError: z.string().optional(),
});
