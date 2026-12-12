import { describePlanRecord, planRecords } from "./planRecord";

const m = (did: "yes" | "partly" | "no" | "unknown", after: "held" | "acted" | "unknown" = "unknown", itemId = "cafe") => ({
  strategyId: "s1", itemId, did, after,
});

describe("a plan's record", () => {
  it("counts the times it came up, was done, and what came after, per plan", () => {
    const r = planRecords([m("yes", "held"), m("partly", "held"), m("yes", "acted"), m("no", "acted"), m("unknown"), m("yes", "held", "noon")]);
    expect(r["s1/cafe"]).toEqual({ cameUp: 5, did: 3, didNot: 1, heldAfter: 2, actedAfter: 1 });
    expect(r["s1/noon"].cameUp).toBe(1);
    expect(describePlanRecord(r["s1/cafe"])).toBe("Came up 5 times. You did it 3 times. After that you held off twice and went ahead once.");
  });

  it("says how many times it knows about when they didn't say what came after", () => {
    const r = planRecords([m("yes", "held"), m("yes"), m("yes")]);
    expect(describePlanRecord(r["s1/cafe"])).toBe("Came up 3 times. You did it 3 times. After that you held off once, and didn't say twice.");
  });

  it("claims nothing for a plan nobody has mentioned, or one not done", () => {
    expect(describePlanRecord(undefined)).toBe("Hasn't come up yet.");
    expect(describePlanRecord(planRecords([m("no", "acted")])["s1/cafe"])).toBe("Came up once. You didn't do it that time.");
    expect(describePlanRecord(planRecords([m("unknown")])["s1/cafe"])).toBe("Came up once.");
  });
});
