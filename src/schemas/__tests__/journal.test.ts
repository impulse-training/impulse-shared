import {
  behaviorEntryId,
  conversationEntryId,
  journalEntryIsDecision,
  journalEntryOrigins,
  journalEntrySchema,
  momentSchema,
} from "../index";

const base = {
  userId: "u1",
  at: new Date("2026-12-12T10:42:00Z"),
  dateString: "2026-12-12",
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe("journalEntrySchema", () => {
  it("takes a conversation as a derived row", () => {
    const parsed = journalEntrySchema.parse({
      ...base,
      kind: "conversation",
      origin: "derived",
      conversationId: "s1",
      momentId: "m1",
      data: { sessionType: "impulse", mode: "voice", title: "Impulse call", summary: null, durationSeconds: 180 },
    });
    expect(parsed.kind).toBe("conversation");
  });

  it("takes a logged behavior as a derived row", () => {
    const parsed = journalEntrySchema.parse({
      ...base,
      kind: "behavior",
      origin: "derived",
      data: { logId: "l1", behaviorId: "b1", behaviorName: "Twitter", formattedValue: "20 minutes" },
    });
    expect(parsed.kind).toBe("behavior");
  });

  it("takes a decision with no moment and a due day", () => {
    const parsed = journalEntrySchema.parse({
      ...base,
      kind: "decision",
      origin: "original",
      conversationId: "s1",
      data: { text: "See the GP on Monday before stopping", status: "open", dueDateString: "2026-12-14" },
    });
    expect(journalEntryIsDecision(parsed)).toBe(true);
    expect(parsed.momentId).toBeUndefined();
  });

  it("takes a follow-up that points at its decision", () => {
    const parsed = journalEntrySchema.parse({
      ...base,
      kind: "follow_up",
      origin: "original",
      data: { decisionId: "d1", decisionText: "A five-minute walk", status: "kept", note: "Went for the walk." },
    });
    expect(parsed.kind).toBe("follow_up");
  });

  it("takes a note", () => {
    expect(
      journalEntrySchema.safeParse({
        ...base,
        kind: "note",
        origin: "original",
        data: { text: "I think I'm avoiding one task.", spoken: true },
      }).success,
    ).toBe(true);
  });

  it("refuses a decision marked derived, so a rebuild can never own one", () => {
    expect(
      journalEntrySchema.safeParse({
        ...base,
        kind: "decision",
        origin: "derived",
        data: { text: "Walk", status: "open" },
      }).success,
    ).toBe(false);
  });

  it("refuses a follow-up that leaves the decision open", () => {
    expect(
      journalEntrySchema.safeParse({
        ...base,
        kind: "follow_up",
        origin: "original",
        data: { decisionId: "d1", decisionText: "A five-minute walk", status: "open" },
      }).success,
    ).toBe(false);
  });

  it("names an origin for every kind", () => {
    expect(journalEntryOrigins).toEqual({
      conversation: "derived",
      behavior: "derived",
      tactic: "derived",
      milestone: "derived",
      note: "original",
      decision: "original",
      follow_up: "original",
    });
  });

  it("gives derived rows ids a rebuild lands on again", () => {
    expect(conversationEntryId("s1")).toBe("conversation_s1");
    expect(behaviorEntryId("l1")).toBe("behavior_l1");
  });
});

describe("momentSchema", () => {
  const moment = {
    userId: "u1",
    startedAt: new Date("2026-12-12T10:42:00Z"),
    endedAt: null,
    dateString: "2026-12-12",
    source: "ring",
    behaviorIds: [],
    conversationIds: ["s1"],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  it("takes a moment with nothing known yet", () => {
    expect(momentSchema.parse(moment).outcome).toBeUndefined();
  });

  it("keeps a reported outcome apart from an inferred one", () => {
    const reported = momentSchema.parse({
      ...moment,
      outcome: { actedOnUrge: false, source: "reported", at: new Date() },
    });
    expect(reported.outcome?.source).toBe("reported");
    expect(
      momentSchema.safeParse({
        ...moment,
        outcome: { actedOnUrge: true, source: "inferred", at: new Date() },
      }).success,
    ).toBe(false);
  });
});
