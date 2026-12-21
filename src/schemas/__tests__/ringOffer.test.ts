import { logSchema } from "../log";
import { taskSchema } from "../task";

const stamp = new Date();

describe("the onboarding ring offer", () => {
  it("is a displayable log that records the answer", () => {
    const log = {
      id: "ring_offer",
      type: "ring_offer",
      isDisplayable: true,
      userId: "u",
      sessionId: "onboarding",
      dateString: "2026-12-20",
      timestamp: stamp,
      createdAt: stamp,
      updatedAt: stamp,
      data: { respondedAt: stamp, choice: "later" },
    };
    expect(logSchema.safeParse(log).success).toBe(true);
    expect(logSchema.safeParse({ ...log, data: { choice: "maybe" } }).success).toBe(false);
  });

  it("is a task", () => {
    const task = {
      id: "offer_ring",
      type: "offer_ring",
      title: "Offer the ring",
      instructions: "Offer the Impulse ring and wait for the answer.",
      userId: "u",
      category: "deterministic",
      status: "open",
      ordinal: 40,
      createdAt: stamp,
      updatedAt: stamp,
    };
    expect(taskSchema.safeParse(task).success).toBe(true);
  });
});
