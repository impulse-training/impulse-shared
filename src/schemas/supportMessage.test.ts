import {
  SUPPORT_MESSAGE_LIMITS,
  SupportMessageCandidate,
  isPlayableSupportMessage,
  nextScheduledDelivery,
  pickSupportMessage,
  reachedWhen,
  supportMessageSchema,
  whatsappSupporterSchema,
} from "./supportMessage";

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.parse("2026-12-13T20:00:00Z");

type Candidate = SupportMessageCandidate;

function msg(id: string, over: Partial<Candidate> = {}): Candidate {
  return {
    id,
    senderId: "ana",
    status: "kept",
    lastPlayedAtMs: null,
    helpedCount: 0,
    createdAtMs: NOW - 30 * DAY,
    ...over,
  };
}

describe("supportMessageSchema", () => {
  const base = {
    senderId: "u1",
    senderName: "Ana",
    groupId: "g1",
    source: "app",
    status: "new",
    screening: { state: "pending" },
    createdAt: { seconds: 1, nanoseconds: 0 },
  };

  it("accepts a voice message with a transcript", () => {
    const parsed = supportMessageSchema.parse({
      ...base,
      format: "voice",
      storagePath: "supportMessages/o/m.m4a",
      mediaUrl: "https://example.test/m.m4a",
      durationSec: 12,
      transcript: "You've got this.",
    });
    expect(parsed.helpedCount).toBe(0);
    expect(parsed.playCount).toBe(0);
    expect(parsed.lastPlayedAt).toBeNull();
  });

  it("rejects a note longer than the limit", () => {
    const r = supportMessageSchema.safeParse({
      ...base,
      format: "text",
      text: "x".repeat(SUPPORT_MESSAGE_LIMITS.textChars + 1),
    });
    expect(r.success).toBe(false);
  });

  it("rejects a voice message longer than the limit", () => {
    const r = supportMessageSchema.safeParse({
      ...base,
      format: "voice",
      storagePath: "p",
      durationSec: SUPPORT_MESSAGE_LIMITS.voiceSeconds + 5,
    });
    expect(r.success).toBe(false);
  });

  it("defaults old docs to a supporter and requires their group", () => {
    const parsed = supportMessageSchema.parse({ ...base, format: "text", text: "hi" });
    expect(parsed.senderKind).toBe("supporter");
    const { groupId: _g, ...noGroup } = base;
    expect(supportMessageSchema.safeParse({ ...noGroup, format: "text", text: "hi" }).success).toBe(false);
  });

  it("accepts a peer with a label and topic, and no group", () => {
    const { groupId: _g, ...noGroup } = base;
    const peer = { label: "Someone 8 months free from vaping", behaviorTopicId: "substances" };
    expect(
      supportMessageSchema.safeParse({ ...noGroup, senderKind: "peer", senderName: peer.label, peer, format: "text", text: "hi" })
        .success,
    ).toBe(true);
    expect(
      supportMessageSchema.safeParse({ ...noGroup, senderKind: "peer", format: "text", text: "hi" }).success,
    ).toBe(false);
  });

  it("accepts a video and a weekly schedule", () => {
    const r = supportMessageSchema.safeParse({
      ...base,
      format: "video",
      storagePath: "p",
      durationSec: 40,
      schedule: { kind: "weekly", weekday: 5, hour: 21, minute: 0 },
    });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.schedule?.off).toBe(false);
  });

  it("rejects a one-off schedule without a date", () => {
    const r = supportMessageSchema.safeParse({
      ...base,
      format: "text",
      text: "hi",
      schedule: { kind: "once", hour: 21, minute: 0 },
    });
    expect(r.success).toBe(false);
  });

  it("rejects an unknown status", () => {
    const r = supportMessageSchema.safeParse({ ...base, format: "text", text: "hi", status: "deleted" });
    expect(r.success).toBe(false);
  });

  it("models a WhatsApp supporter link", () => {
    const r = whatsappSupporterSchema.safeParse({
      groupId: "g1",
      ownerId: "o1",
      senderId: "wa_abc",
      displayName: "Ana",
      createdAt: { seconds: 1, nanoseconds: 0 },
    });
    expect(r.success).toBe(true);
  });
});

describe("isPlayableSupportMessage", () => {
  it("only plays kept messages from senders who are on", () => {
    expect(isPlayableSupportMessage(msg("a"), new Set())).toBe(true);
    expect(isPlayableSupportMessage(msg("a", { status: "new" }), new Set())).toBe(false);
    expect(isPlayableSupportMessage(msg("a", { status: "off" }), new Set())).toBe(false);
    expect(isPlayableSupportMessage(msg("a"), new Set(["ana"]))).toBe(false);
  });
});

describe("pickSupportMessage", () => {
  it("returns null with nothing kept", () => {
    expect(pickSupportMessage([msg("a", { status: "new" })], { nowMs: NOW })).toBeNull();
    expect(pickSupportMessage([], { nowMs: NOW })).toBeNull();
  });

  it("skips anything played in the last 7 days", () => {
    const picked = pickSupportMessage(
      [msg("recent", { lastPlayedAtMs: NOW - 6 * DAY }), msg("older", { lastPlayedAtMs: NOW - 8 * DAY })],
      { nowMs: NOW },
    );
    expect(picked?.id).toBe("older");
    expect(pickSupportMessage([msg("recent", { lastPlayedAtMs: NOW - DAY })], { nowMs: NOW })).toBeNull();
  });

  it("skips senders who were turned off", () => {
    const picked = pickSupportMessage(
      [msg("a", { senderId: "ana" }), msg("b", { senderId: "ben" })],
      { nowMs: NOW, offSenderIds: ["ana"] },
    );
    expect(picked?.id).toBe("b");
  });

  it("favours the supporter not heard from recently", () => {
    const picked = pickSupportMessage(
      [
        msg("ana-old", { senderId: "ana", lastPlayedAtMs: NOW - 40 * DAY }),
        // Ana was heard 8 days ago through another message.
        msg("ana-recent", { senderId: "ana", lastPlayedAtMs: NOW - 8 * DAY }),
        msg("ben", { senderId: "ben", lastPlayedAtMs: NOW - 20 * DAY }),
      ],
      { nowMs: NOW },
    );
    expect(picked?.id).toBe("ben");
  });

  it("favours a supporter never heard over one heard long ago", () => {
    const picked = pickSupportMessage(
      [msg("ana", { senderId: "ana", lastPlayedAtMs: NOW - 60 * DAY }), msg("ben", { senderId: "ben" })],
      { nowMs: NOW },
    );
    expect(picked?.id).toBe("ben");
  });

  it("within one supporter, favours messages marked helped", () => {
    const picked = pickSupportMessage(
      [msg("plain", { helpedCount: 0 }), msg("helped", { helpedCount: 2, lastPlayedAtMs: NOW - 10 * DAY })],
      { nowMs: NOW },
    );
    expect(picked?.id).toBe("helped");
  });
});

describe("pickSupportMessage across sources", () => {
  it("takes several lists and puts supporters before peers", () => {
    const own = [msg("ana", { senderId: "ana", lastPlayedAtMs: NOW - 30 * DAY })];
    const peers = [msg("peer", { senderId: "p1", senderKind: "peer" })];
    expect(pickSupportMessage([peers, own], { nowMs: NOW })?.id).toBe("ana");
    expect(pickSupportMessage([peers, []], { nowMs: NOW })?.id).toBe("peer");
  });
});

describe("reachedWhen", () => {
  it("names the part of the person's day", () => {
    expect(reachedWhen(8)).toBe("this morning");
    expect(reachedWhen(14)).toBe("this afternoon");
    expect(reachedWhen(19)).toBe("this evening");
    expect(reachedWhen(23)).toBe("tonight");
    expect(reachedWhen(2)).toBe("tonight");
  });
});

describe("nextScheduledDelivery", () => {
  const tz = "America/Mexico_City"; // UTC-6, no DST
  // Saturday 2026-12-12 15:00 local
  const now = Date.parse("2026-12-12T21:00:00Z");

  it("finds the next weekly slot in the person's timezone", () => {
    // Friday 21:00 local → Fri 2026-12-18 03:00Z next day
    expect(new Date(nextScheduledDelivery({ kind: "weekly", weekday: 5, hour: 21, minute: 0 }, tz, now)!).toISOString()).toBe(
      "2026-12-19T03:00:00.000Z",
    );
    // Saturday later today
    expect(new Date(nextScheduledDelivery({ kind: "weekly", weekday: 6, hour: 18, minute: 30 }, tz, now)!).toISOString()).toBe(
      "2026-12-13T00:30:00.000Z",
    );
    // Saturday earlier today → next week
    expect(new Date(nextScheduledDelivery({ kind: "weekly", weekday: 6, hour: 9, minute: 0 }, tz, now)!).toISOString()).toBe(
      "2026-12-19T15:00:00.000Z",
    );
  });

  it("gives a one-off its time, or null once it has passed", () => {
    expect(new Date(nextScheduledDelivery({ kind: "once", date: "2026-12-14", hour: 8, minute: 0 }, tz, now)!).toISOString()).toBe(
      "2026-12-14T14:00:00.000Z",
    );
    expect(nextScheduledDelivery({ kind: "once", date: "2026-12-12", hour: 8, minute: 0 }, tz, now)).toBeNull();
  });
});

describe("a session that opened with a message of support", () => {
  it("records which message played", () => {
    const { sessionSchema } = require("./session");
    const shape = (sessionSchema.options ?? [])[0]?.shape ?? sessionSchema.shape;
    expect(Object.keys(shape)).toContain("supportMessageId");
  });
});
