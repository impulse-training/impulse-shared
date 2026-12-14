import { z } from "zod";
import { timestampSchema } from "../utils/timestampSchema";
import { behaviorTopicIdSchema } from "./behaviorTopic";

/**
 * Messages of support: a voice message, a note or a photo that someone in the
 * person's support group (a "supporters" supportGroup) left for a hard moment.
 * When the person presses the Impulse button or answers an Impulse call, one
 * kept message plays before the coach connects.
 *
 * users/{ownerId}/supportMessages/{id}: written only by the server. The person
 * reads all of theirs; a supporter reads only the ones they sent.
 *
 * senderKind leaves room for vetted messages from peers: strangers working on
 * a similar behavior, or who have overcome it. A peer belongs to no group; the
 * person sees only an anonymous label. Nothing writes peer messages yet, and
 * they need not live in this collection: the picker takes several sources.
 */
export const SUPPORT_MESSAGE_LIMITS = {
  voiceSeconds: 60,
  textChars: 500,
  captionChars: 200,
} as const;

/** How long a message rests after it plays. */
export const SUPPORT_MESSAGE_REST_DAYS = 7;

export const supportMessageFormatSchema = z.enum(["voice", "text", "photo"]);
export type SupportMessageFormat = z.infer<typeof supportMessageFormatSchema>;

// new: waiting in Support until the person listens and keeps it.
// kept: may play in an impulse moment. off: turned off by the person.
export const supportMessageStatusSchema = z.enum(["new", "kept", "off"]);
export type SupportMessageStatus = z.infer<typeof supportMessageStatusSchema>;

// The light check for abusive or explicit content. "skipped": the person has
// not consented to AI processing, so the message waits for them to review it.
// "flagged" is held behind "This one might be hard to hear".
export const supportMessageScreeningSchema = z.object({
  state: z.enum(["pending", "clear", "flagged", "skipped", "failed"]),
  // Moderation categories that fired, for the record; never shown as such.
  categories: z.array(z.string()).optional(),
  checkedAt: timestampSchema.optional(),
});
export type SupportMessageScreening = z.infer<typeof supportMessageScreeningSchema>;

// supporter: someone in the person's support group. peer: a vetted stranger.
export const supportMessageSenderKindSchema = z.enum(["supporter", "peer"]);
export type SupportMessageSenderKind = z.infer<typeof supportMessageSenderKindSchema>;

export const supportMessagePeerSchema = z.object({
  // What the person sees in place of a name, e.g. "Someone 8 months free
  // from vaping".
  label: z.string().max(80),
  behaviorTopicId: behaviorTopicIdSchema,
});
export type SupportMessagePeer = z.infer<typeof supportMessagePeerSchema>;

const supportMessageObjectSchema = z.object({
  id: z.string().optional(),
  senderKind: supportMessageSenderKindSchema.default("supporter"),
  // Supporter's uid, or "wa_<hash>" for someone who sent it by WhatsApp; a
  // peer's own id.
  senderId: z.string(),
  // The name the person knows them by, at the time they sent it. For a peer,
  // the same as peer.label.
  senderName: z.string().max(80),
  // The "supporters" group it came through (supporters only).
  groupId: z.string().optional(),
  // Peers only.
  peer: supportMessagePeerSchema.optional(),
  source: z.enum(["app", "whatsapp"]),
  format: supportMessageFormatSchema,
  // Voice and photo: the file (server-only prefix) and a download URL for it.
  storagePath: z.string().optional(),
  mediaUrl: z.string().optional(),
  contentType: z.string().optional(),
  durationSec: z.number().min(0).max(SUPPORT_MESSAGE_LIMITS.voiceSeconds + 1).optional(),
  // Voice: what was said, when it could be transcribed (needs AI consent).
  transcript: z.string().nullable().optional(),
  // A note's words, or a photo's caption.
  text: z.string().max(SUPPORT_MESSAGE_LIMITS.textChars).optional(),
  status: supportMessageStatusSchema,
  screening: supportMessageScreeningSchema,
  // When the person first opened it to review.
  reviewedAt: timestampSchema.nullable().optional(),
  lastPlayedAt: timestampSchema.nullable().default(null),
  playCount: z.number().int().min(0).default(0),
  helpedCount: z.number().int().min(0).default(0),
  createdAt: timestampSchema,
  updatedAt: timestampSchema.optional(),
});

export const supportMessageSchema = supportMessageObjectSchema.superRefine((m, ctx) => {
  if (m.senderKind === "supporter" && !m.groupId) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["groupId"], message: "A supporter's message names its group" });
  }
  if (m.senderKind === "peer" && !m.peer) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["peer"], message: "A peer's message carries its label" });
  }
});
export type SupportMessage = z.infer<typeof supportMessageSchema>;

/**
 * A WhatsApp number tied to a supporters group by its invite code. Later
 * messages from that number need no code.
 *
 * whatsappSupporters/{sha256 of the E.164 number}: server only.
 */
export const whatsappSupporterSchema = z.object({
  groupId: z.string(),
  ownerId: z.string(),
  // The senderId their messages carry ("wa_<hash>").
  senderId: z.string(),
  displayName: z.string().max(40),
  createdAt: timestampSchema,
  updatedAt: timestampSchema.optional(),
});
export type WhatsappSupporter = z.infer<typeof whatsappSupporterSchema>;

/** What the picker needs of a message. Times in epoch ms. */
export type SupportMessageCandidate = {
  id: string;
  // Absent means supporter (every message written so far).
  senderKind?: SupportMessageSenderKind;
  senderId: string;
  status: SupportMessageStatus;
  lastPlayedAtMs: number | null;
  helpedCount: number;
  createdAtMs: number;
};

const DAY_MS = 24 * 60 * 60 * 1000;

export function isPlayableSupportMessage(
  m: Pick<SupportMessageCandidate, "status" | "senderId">,
  offSenderIds: Set<string>,
): boolean {
  return m.status === "kept" && !offSenderIds.has(m.senderId);
}

/**
 * The message for an impulse moment: a kept message not played in the last
 * week, from the sender heard from longest ago (never first), then the one
 * marked helped most, then the one rested longest. The people who matter to
 * the person come before peers.
 *
 * Takes one list or several (one per source, e.g. the person's own
 * supportMessages and, later, vetted peer messages); a candidate's type
 * carries whatever the caller needs to find it again.
 */
export function pickSupportMessage<T extends SupportMessageCandidate>(
  sources: T[] | T[][],
  opts: { nowMs: number; offSenderIds?: string[] },
): T | null {
  const messages: T[] = (sources as (T | T[])[]).flatMap((s) => (Array.isArray(s) ? s : [s]));
  const off = new Set(opts.offSenderIds ?? []);
  const peerRank = (m: T) => (m.senderKind === "peer" ? 1 : 0);
  const restCutoff = opts.nowMs - SUPPORT_MESSAGE_REST_DAYS * DAY_MS;

  // When each supporter was last heard, across all their messages.
  const lastHeard = new Map<string, number>();
  for (const m of messages) {
    if (m.lastPlayedAtMs == null) continue;
    lastHeard.set(m.senderId, Math.max(lastHeard.get(m.senderId) ?? 0, m.lastPlayedAtMs));
  }

  const eligible = messages.filter(
    (m) => isPlayableSupportMessage(m, off) && (m.lastPlayedAtMs == null || m.lastPlayedAtMs <= restCutoff),
  );
  if (eligible.length === 0) return null;

  return [...eligible].sort(
    (a, b) =>
      peerRank(a) - peerRank(b) ||
      (lastHeard.get(a.senderId) ?? 0) - (lastHeard.get(b.senderId) ?? 0) ||
      b.helpedCount - a.helpedCount ||
      (a.lastPlayedAtMs ?? 0) - (b.lastPlayedAtMs ?? 0) ||
      b.createdAtMs - a.createdAtMs,
  )[0];
}

/** "Your message reached Sam <when>.", from the person's local hour. */
export function reachedWhen(localHour: number): string {
  if (localHour >= 5 && localHour < 12) return "this morning";
  if (localHour >= 12 && localHour < 17) return "this afternoon";
  if (localHour >= 17 && localHour < 21) return "this evening";
  return "tonight";
}
