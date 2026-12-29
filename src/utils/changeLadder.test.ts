import { experimentIsOpen, firstExperiment, firstExperimentLabel, usualPerDay } from "./changeLadder";

const counter = (usual: number, extra: Record<string, unknown> = {}) => ({
  trackingType: "counter",
  state: { trackingWindows: { medium: { averageMeasured: usual, sampleCount: 18 } } },
  ...extra,
});

describe("usualPerDay", () => {
  it("reads the tracked month when it has enough days", () => {
    expect(usualPerDay(counter(1.06))).toBeCloseTo(1.06);
  });

  it("falls back to what they said at sign-up while tracking is thin", () => {
    const thin = { state: { trackingWindows: { medium: { averageMeasured: 3, sampleCount: 2 } } } };
    expect(usualPerDay({ ...thin, initialUsage: { value: 14, period: "weekly" } })).toBe(2);
    expect(usualPerDay({ ...thin, initialUsage: { value: 4, period: "daily" } })).toBe(4);
    expect(usualPerDay(thin)).toBeUndefined();
  });
});

describe("firstExperiment", () => {
  it("makes each one smaller for about one a day", () => {
    expect(firstExperiment([counter(1.03)], [])).toEqual({ kind: "smaller" });
  });

  it("takes one off the usual day for several a day", () => {
    expect(firstExperiment([counter(3.2)], [])).toEqual({ kind: "fewer", target: 2 });
    expect(firstExperiment([counter(1.6)], [])).toEqual({ kind: "fewer", target: 1 });
  });

  it("goes without once a smaller step has been run", () => {
    expect(firstExperiment([counter(1.03)], ["less"])).toEqual({ kind: "without" });
  });

  it("steps down again when going without is what was tried", () => {
    expect(firstExperiment([counter(1.03)], ["without"])).toEqual({ kind: "smaller" });
  });

  it("offers less when nothing is known yet about a counted habit", () => {
    // Day one: no tracking and no stated usage (coffee replay HCxdjtZqqln5gKxVzudp).
    expect(firstExperiment([{ trackingType: "counter" }], [])).toEqual({ kind: "smaller" });
  });

  it("goes without when there is no usual day to step down from", () => {
    expect(firstExperiment([counter(0.2)], [])).toEqual({ kind: "without" });
    expect(firstExperiment([{ ...counter(45), trackingType: "timer" }], [])).toEqual({ kind: "without" });
    expect(firstExperiment([counter(2), counter(3)], [])).toEqual({ kind: "without" });
  });

  it("offers the week without after a step down, from a low start only", () => {
    // Michael, 2026-12-21: from a high start, stopping is reached by steps.
    const beer = (n: number) => counter(n, { name: "Beer", withdrawalRisk: true, initialUsage: { value: n, period: "daily" } });
    expect(firstExperiment([beer(2)], ["later"])).toEqual({ kind: "without" });
    expect(firstExperiment([beer(2)], ["less"])).toEqual({ kind: "without" });
    expect(firstExperiment([beer(13)], ["later"])).toEqual({ kind: "later" });
  });

  it("starts a withdrawal-risk behavior later, whatever its usual day", () => {
    expect(firstExperiment([counter(13, { withdrawalRisk: true })], [])).toEqual({ kind: "later" });
    expect(firstExperiment([counter(13, { withdrawalRisk: true })], ["without"])).toEqual({ kind: "later" });
    expect(firstExperiment([counter(1), counter(13, { withdrawalRisk: true })], [])).toEqual({ kind: "later" });
  });
});

describe("experimentIsOpen", () => {
  const beer = (value?: number) => ({
    name: "Drinking beer", trackingType: "counter", withdrawalRisk: true,
    ...(value === undefined ? {} : { initialUsage: { value, period: "daily" } }),
  });

  it("is shut for alcohol from a high start, or one nobody has established", () => {
    // The 2026-12-26 beer simulation: sixteen a day, shaking until the first.
    expect(experimentIsOpen([beer(16)])).toBe(false);
    expect(experimentIsOpen([beer(3)])).toBe(false);
    expect(experimentIsOpen([beer()])).toBe(false);
  });

  it("is open for alcohol from a low start", () => {
    expect(experimentIsOpen([beer(2)])).toBe(true);
  });

  it("goes by what was tracked when that is higher than what they said", () => {
    const tracked = { state: { trackingWindows: { medium: { averageMeasured: 9, sampleCount: 18 } } } };
    expect(experimentIsOpen([{ ...beer(2), ...tracked }])).toBe(false);
  });

  it("is always shut for a dosed drug, and open for everything without the risk", () => {
    expect(experimentIsOpen([{ ...beer(1), name: "Xanax" }])).toBe(false);
    expect(experimentIsOpen([counter(20)])).toBe(true);
    expect(experimentIsOpen([])).toBe(true);
  });

  it("is shut when any behavior it covers is", () => {
    expect(experimentIsOpen([counter(1), beer(16)])).toBe(false);
  });
});

describe("firstExperimentLabel", () => {
  it("names the experiment on offer", () => {
    expect(firstExperimentLabel("primary", "coffee", "smaller")).toBe("Try a week of less coffee");
    expect(firstExperimentLabel("secondary", "coffee", "fewer")).toBe("Or try a week of less coffee");
    expect(firstExperimentLabel("quiet", "coffee", "smaller")).toBe("Curious how a week of less coffee would feel?");
    expect(firstExperimentLabel("primary", "coffee", "without")).toBe("Try a week without coffee");
    expect(firstExperimentLabel("quiet", "alcohol", "later")).toBe("Curious how starting alcohol later would feel?");
  });
});
