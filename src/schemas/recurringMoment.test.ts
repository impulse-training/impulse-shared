import { momentWantsPlan } from "./recurringMoment";

const at = (dateString: string, askedForPlan = false) => ({ sessionId: dateString, dateString, said: "on my laptop", askedForPlan });

describe("momentWantsPlan", () => {
  it("waits for a second day", () => {
    expect(momentWantsPlan({ status: "watching", sightings: [at("2026-12-12"), at("2026-12-12")] })).toBe(false);
    expect(momentWantsPlan({ status: "watching", sightings: [at("2026-12-12"), at("2026-12-16")] })).toBe(true);
  });
  it("acts the first time they ask for one", () => {
    expect(momentWantsPlan({ status: "watching", sightings: [at("2026-12-18", true)] })).toBe(true);
  });
  it("drafts nothing twice, or for a moment a plan covers", () => {
    for (const status of ["drafting", "drafted", "covered"] as const) {
      expect(momentWantsPlan({ status, sightings: [at("2026-12-12", true), at("2026-12-16")] })).toBe(false);
    }
  });
});
