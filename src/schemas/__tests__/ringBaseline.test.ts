import { logSchema } from "../log";
import { ringWaitlistEntrySchema } from "../ringWaitlist";
import { userDataSchema } from "../userData";

const stamp = new Date();
const base = {
  isDisplayable: true,
  userId: "u",
  sessionId: "onboarding",
  dateString: "2026-12-21",
  timestamp: stamp,
  createdAt: stamp,
  updatedAt: stamp,
};

describe("the ring as the way in", () => {
  it("records each answer to the offer, and the one push back", () => {
    for (const choice of ["order", "pair", "later"]) {
      const log = { ...base, id: "r", type: "ring_offer", data: { choice, pushback: true, canOrder: false } };
      expect(logSchema.safeParse(log).success).toBe(true);
    }
  });

  it("has a card for someone who can't get one yet", () => {
    const log = { ...base, id: "a", type: "ring_availability", data: { reason: "android", choice: "waitlist", respondedAt: stamp } };
    expect(logSchema.safeParse(log).success).toBe(true);
    expect(logSchema.safeParse({ ...log, data: { reason: "moon" } }).success).toBe(false);
  });

  it("keeps a waitlist entry", () => {
    const entry = { userId: "u", reason: "region", region: "GB", platform: "ios", createdAt: stamp, updatedAt: stamp };
    expect(ringWaitlistEntrySchema.safeParse(entry).success).toBe(true);
  });

  it("marks on the user that they are waiting for a ring", () => {
    const shape = userDataSchema.shape;
    for (const key of ["awaitingRing", "ringPairedAt", "ringExempt", "ringTestPending", "ringUnavailable"]) {
      expect(Object.keys(shape)).toContain(key);
    }
  });
});
