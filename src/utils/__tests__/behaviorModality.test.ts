import { shouldRespondToLogWithAI } from "../shouldRespondToLogWithAI";
import {
  afterHeldStep,
  decideModality,
  establishedStartPerDay,
  goalOnDay,
  modalityChoiceIsReady,
  modalityOptions,
  nextStepDown,
  STEP_DOWN_LIMITS,
  stepIsDue,
} from "../behaviorModality";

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

describe("choosing", () => {
  const today = "2026-12-21";

  it("sets the first step for tomorrow, one under the usual day", () => {
    expect(decideModality(beer(9), CLEAR, { kind: "step_down", today })).toEqual({
      ok: true,
      modality: { kind: "step_down", destinationPerDay: 0, step: { targetPerDay: 8, startDateString: "2026-12-22", holdDays: 4 } },
      goal: { type: "reduceEveryDay", target: 8 },
    });
  });

  it("refuses a shut choice whatever the app sent", () => {
    expect(decideModality(beer(9), CLEAR, { kind: "stop", today })).toEqual({ ok: false, block: "step_down_first" });
    expect(decideModality(beer(9), {}, { kind: "step_down", today })).toEqual({ ok: false, block: "check_first" });
  });

  it("steps time down in minutes", () => {
    const scrolling = { name: "Scrolling", trackingType: "timer", initialUsage: { value: 7200, period: "daily" } };
    expect(decideModality(scrolling, {}, { kind: "step_down", today, destinationPerDay: 30 })).toMatchObject({ goal: { target: 95 } });
  });

  it("is due on the last held day, and not once they have arrived", () => {
    const at = (targetPerDay: number) => ({ kind: "step_down" as const, destinationPerDay: 2, chosenAt: {} as never, step: { targetPerDay, startDateString: "2026-12-22", holdDays: 4 } });
    expect(stepIsDue(at(8), "2026-12-24")).toBe(false);
    expect(stepIsDue(at(8), "2026-12-25")).toBe(true);
    expect(stepIsDue(at(2), "2026-12-30")).toBe(false);
  });

  it("holds after symptoms, whatever they wanted, and steps on otherwise", () => {
    const m = { kind: "step_down" as const, destinationPerDay: 0, chosenAt: {} as never, step: { targetPerDay: 8, startDateString: "2026-12-22", holdDays: 4 } };
    expect(afterHeldStep(m, { symptoms: true }, "2026-12-25")).toMatchObject({ outcome: "held", goal: { target: 8 }, modality: { step: { startDateString: "2026-12-26" } } });
    expect(afterHeldStep(m, { symptoms: false }, "2026-12-25")).toMatchObject({ outcome: "stepped", goal: { target: 7 } });
  });

  it("shows alcohol's choice only once approved, or to someone previewing it", () => {
    expect(modalityChoiceIsReady(beer(9), {})).toBe(STEP_DOWN_LIMITS.clinicallyApproved);
    expect(modalityChoiceIsReady(beer(9), { stepDownPreview: true })).toBe(true);
    expect(modalityChoiceIsReady({}, {})).toBe(true);
  });
});

it("judges today by the goal it had when tomorrow's step was agreed", () => {
  const goal = { type: "reduceEveryDay" as const, target: 7 };
  const fromGoal = { type: "reduceEveryDay" as const, target: 8 };
  const modality = { kind: "step_down" as const, chosenAt: {} as never, step: { targetPerDay: 7, startDateString: "2026-12-26", holdDays: 4, fromGoal } };
  expect(goalOnDay({ goal, modality }, "2026-12-25")).toEqual(fromGoal);
  expect(goalOnDay({ goal, modality }, "2026-12-26")).toEqual(goal);
  expect(goalOnDay({ goal }, "2026-12-25")).toEqual(goal);
});

describe("the coach after the card", () => {
  const log = (data: object) =>
    ({ type: "modality_choice", data: { behaviorId: "b", purpose: "choose", ...data } }) as never;
  const session = (type: string) => ({ id: "s", type }) as never;
  const answered = (outcome: string, type = "general") =>
    shouldRespondToLogWithAI(session(type), log({}), log({ respondedAt: {}, outcome }), undefined as never, "UTC");

  it("picks up a settled choice, and leaves the app's own words to stand", () => {
    expect(answered("chosen")).toBe(true);
    expect(answered("stepped")).toBe(true);
    expect(answered("doctor")).toBe(false);
    expect(answered("later")).toBe(false);
    // Setup has to go on.
    expect(answered("later", "onboarding")).toBe(true);
  });
});

describe("on a doctor's plan", () => {
  const beer = { name: "Beer", trackingType: "counter", withdrawalRisk: true, initialUsage: { value: 9, period: "daily" } };
  const seizure = { seizure: true, sedatives: false, health: false };
  const ask = (doctorPerDay?: number) =>
    decideModality(beer, seizure, { kind: "step_down", today: "2026-12-21", ...(doctorPerDay === undefined ? {} : { doctorPerDay }) });

  it("opens with the doctor's number, and only down", () => {
    expect(ask()).toEqual({ ok: false, block: "doctor_first" });
    expect(ask(7)).toMatchObject({ ok: true, goal: { target: 7 }, modality: { doctorLed: true, step: { targetPerDay: 7 } } });
    expect(ask(12)).toEqual({ ok: false, block: "invalid" });
  });

  it("never lets a number skip the steps when no doctor is needed", () => {
    const clear = { seizure: false, sedatives: false, health: false };
    expect(decideModality(beer, clear, { kind: "step_down", today: "2026-12-21", doctorPerDay: 2 })).toMatchObject({ goal: { target: 8 } });
  });

  it("steps by the doctor's number, and stays without one or with symptoms", () => {
    const decided = ask(7);
    if (!decided.ok) throw new Error("open");
    const m = { ...decided.modality, chosenAt: {} as never };
    expect(afterHeldStep(m, { symptoms: false, doctorPerDay: 5 }, "2026-12-26")).toMatchObject({ outcome: "stepped", goal: { target: 5 } });
    expect(afterHeldStep(m, { symptoms: false }, "2026-12-26")).toMatchObject({ outcome: "held", goal: { target: 7 } });
    expect(afterHeldStep(m, { symptoms: true, doctorPerDay: 5 }, "2026-12-26")).toMatchObject({ outcome: "held", goal: { target: 7 } });
  });
});

describe("choosing again part way through a step", () => {
  const clear = { seizure: false, sedatives: false, health: false };
  const step = { targetPerDay: 8, startDateString: "2026-12-20", holdDays: 4 };
  const beer = (said: number) => ({
    name: "Beer", trackingType: "counter", withdrawalRisk: true, initialUsage: { value: said, period: "daily" },
    modality: { kind: "step_down" as const, destinationPerDay: 0, step, chosenAt: {} as never },
  });
  const again = (said: number, today: string, kind: "step_down" | "stop" = "step_down") =>
    decideModality(beer(said), clear, { kind, today });

  it("keeps the step and its dates until the hold is over", () => {
    expect(again(8, "2026-12-21")).toMatchObject({ ok: true, goal: { target: 8 }, modality: { step } });
    expect(again(3, "2026-12-21")).toMatchObject({ goal: { target: 8 }, modality: { step } });
    expect(again(8, "2026-12-23")).toMatchObject({ goal: { target: 7 } });
  });

  it("does not open stopping to a smaller number typed mid-step", () => {
    expect(again(2, "2026-12-21", "stop")).toEqual({ ok: false, block: "step_down_first" });
  });

  it("starts from where they are when it has gone back up", () => {
    expect(again(11, "2026-12-21")).toMatchObject({ goal: { target: 10 } });
  });
});
