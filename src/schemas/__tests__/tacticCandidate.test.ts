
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
  it("accepts a spotted candidate", () => {
    expect(tacticCandidateSchema.safeParse(base).success).toBe(true);
  });
  it("rejects an unknown status and an empty title", () => {
    expect(tacticCandidateSchema.safeParse({ ...base, status: "maybe" }).success).toBe(false);
    expect(tacticCandidateSchema.safeParse({ ...base, title: "" }).success).toBe(false);
  });
});
