import { establishedStartPerDay, modalityOptions, nextStepDown, STEP_DOWN_LIMITS } from "../behaviorModality";

const beer = (value?: number, period = "daily", tracked?: number) => ({
  name: "Beer",
  trackingType: "counter",
  withdrawalRisk: true,
  ...(value === undefined ? {} : { initialUsage: { value, period } }),
  ...(tracked === undefined ? {} : { state: { trackingWindows: { medium: { averageMeasured: tracked } } } }),
});
const CLEAR = { seizure: false, sedatives: false, health: false };
const openKinds = (...args: Parameters<typeof modalityOptions>) =>
  modalityOptions(...args).filter((o) => o.open).map((o) => o.kind);
const blockOf = (kind: string, ...args: Parameters<typeof modalityOptions>) => {
  const o = modalityOptions(...args).find((x) => x.kind === kind)!;
  return o.open ? undefined : o.block;
};

describe("modalityOptions", () => {
  it("opens everything for a behavior without withdrawal risk, whatever the amount", () => {
    expect(openKinds({ name: "Gambling", trackingType: "counter", initialUsage: { value: 20, period: "daily" } })).toEqual(["stop", "step_down", "contain"]);
  });

  it("keeps stop shut from a high start, and opens the step down once every answer is no", () => {
    expect(openKinds(beer(9), CLEAR)).toEqual(["step_down"]);
    expect(blockOf("stop", beer(9), CLEAR)).toBe("step_down_first");
  });

  it("keeps weekends-only shut from a high start: it is a sudden stop every Monday", () => {
    expect(blockOf("contain", beer(9), CLEAR)).toBe("step_down_first");
  });

  it("opens stop from a low or moderate start", () => {
    expect(openKinds(beer(2))).toEqual(["stop", "step_down", "contain"]);
    expect(openKinds(beer(6, "weekly"))).toContain("stop");
  });

  it("needs every answer: no seizures says nothing about sedatives", () => {
    expect(blockOf("step_down", beer(9))).toBe("check_first");
    expect(blockOf("step_down", beer(9), { seizure: false })).toBe("check_first");
    expect(blockOf("step_down", beer(9), { seizure: false, sedatives: false })).toBe("check_first");
  });

  it("puts a doctor first after a seizure or with sedatives, at any amount", () => {
    for (const b of [beer(1), beer(9)]) {
      expect(openKinds(b, { seizure: true, sedatives: false })).toEqual([]);
      expect(blockOf("stop", b, { seizure: false, sedatives: true })).toBe("doctor_first");
      expect(openKinds(b, { ...CLEAR, health: true })).toEqual([]);
    }
  });

  it("puts a doctor first above 14 a day, whatever they answer", () => {
    expect(openKinds(beer(14), CLEAR)).toEqual(["step_down"]);
    expect(blockOf("step_down", beer(15), CLEAR)).toBe("doctor_first");
  });

  it("leaves benzodiazepines and opioids to a doctor, alone or beside alcohol", () => {
    for (const b of [{ name: "Xanax" }, { name: "Oxy" }, { name: "Wine", synonyms: ["wine and xanax"] }]) {
      expect(openKinds({ trackingType: "counter", withdrawalRisk: true, initialUsage: { value: 1, period: "daily" }, ...b }, CLEAR)).toEqual([]);
    }
  });

  it("treats an unknown start as high", () => {
    expect(blockOf("stop", beer(), CLEAR)).toBe("step_down_first");
    expect(blockOf("stop", { ...beer(1), trackingType: "timer" }, CLEAR)).toBe("step_down_first");
  });
});

describe("establishedStartPerDay", () => {
  it("takes the higher of said and tracked: logs run low", () => {
    expect(establishedStartPerDay(beer(9, "daily", 2))).toBe(9);
    expect(establishedStartPerDay(beer(1, "daily", 6))).toBe(6);
  });

  it("does not take tracking alone as proof of a low start", () => {
    expect(establishedStartPerDay(beer(undefined, "daily", 1))).toBeUndefined();
    expect(establishedStartPerDay(beer(undefined, "daily", 6))).toBe(6);
  });
});

describe("nextStepDown", () => {
  it("takes one off, from any day", () => {
    expect(nextStepDown(9)?.targetPerDay).toBe(8);
    expect(nextStepDown(13)?.targetPerDay).toBe(12);
  });

  it("reaches the destination and no further, in held steps", () => {
    const steps: number[] = [];
    for (let s = nextStepDown(12); s; s = nextStepDown(s.targetPerDay)) steps.push(s.targetPerDay);
    expect(steps).toEqual([11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0]);
    expect(nextStepDown(3, 2)?.targetPerDay).toBe(2);
    expect(nextStepDown(2, 2)).toBeUndefined();
  });
});

it("stays off until a doctor has approved the numbers", () => {
  expect(STEP_DOWN_LIMITS.clinicallyApproved).toBe(false);
});
