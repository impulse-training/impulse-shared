
import { tacticCandidateSchema } from "../tacticCandidate";

const now = new Date();
const base = {
  userId: "u",
  title: "Duolingo lesson",
  said: "did my duolingo and the pull just went",
  saidOn: "2026-12-16",
  sourceSessionId: "s",
  status: "spotted",
  createdAt: now,
  updatedAt: now,
};

describe("tacticCandidateSchema", () => {
  it("holds what they said does not help", () => {
    expect(tacticCandidateSchema.safeParse({ ...base, status: "unhelpful" }).success).toBe(true);
  });

  it("accepts a spotted candidate", () => {
    expect(tacticCandidateSchema.safeParse(base).success).toBe(true);
  });
  it("rejects an unknown status and an empty title", () => {
    expect(tacticCandidateSchema.safeParse({ ...base, status: "maybe" }).success).toBe(false);
    expect(tacticCandidateSchema.safeParse({ ...base, title: "" }).success).toBe(false);
  });
});

describe("tacticLogSchema transcript recording", () => {
  const { tacticLogSchema } = require("../log/tacticLog");
  const ts = { toDate: () => new Date(), toMillis: () => 0, seconds: 0, nanoseconds: 0 };
  const base = {
    type: "tactic",
    isDisplayable: false,
    createdAt: ts,
    updatedAt: ts,
    timestamp: ts,
    userId: "u",
    sessionId: "s",
    dateString: "2026-12-17",
  };
  const tactic = { title: "Put phone outside room", steps: [{ mode: "default", text: "Phone off at the entrance" }] };

  it("accepts a use recorded from the transcript", () => {
    const r = tacticLogSchema.safeParse({
      ...base,
      data: { tactic, tacticRefPath: "users/u/tactics/t", recordedFrom: "transcript", recordedSaid: "Yeah, I can do that." },
    });
    expect(r.success).toBe(true);
  });

  it("rejects any other recordedFrom", () => {
    const r = tacticLogSchema.safeParse({
      ...base,
      data: { tactic, tacticRefPath: "users/u/tactics/t", recordedFrom: "guess" },
    });
    expect(r.success).toBe(false);
  });
});
