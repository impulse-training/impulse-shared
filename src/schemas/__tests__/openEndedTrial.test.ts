import {
  openEndedReviewDate,
  runsOpenEnded,
  strategySchema,
  strategyTrialSchema,
  trialCanExtend,
  trialDayOutcomes,
  trialVerdictLogSchema,
} from "../index";

const at = new Date("2026-12-14T01:00:00Z") as never;

const base = {
  userId: "u1",
  strategyId: "s1",
  title: "Make alone stop meaning unobserved",
  question: "How do these rules hold when it comes up?",
  items: [],
  source: { authoredBy: "ai" },
  createdAt: at,
  updatedAt: at,
};

describe("open-ended trials", () => {
  it("runs with no window when open-ended", () => {
    const running = { ...base, status: "running", openEnded: true, startedAt: at, startDateString: "2026-12-14" };
    expect(strategyTrialSchema.safeParse(running).success).toBe(true);
  });

  it("still needs a window when not open-ended", () => {
    const running = { ...base, status: "running", startedAt: at, startDateString: "2026-12-14" };
    expect(strategyTrialSchema.safeParse(running).success).toBe(false);
  });

  it("lets an open-ended idea go without a proposed window, but not a windowed one", () => {
    expect(strategyTrialSchema.safeParse({ ...base, status: "idea", openEnded: true }).success).toBe(true);
    expect(strategyTrialSchema.safeParse({ ...base, status: "idea" }).success).toBe(false);
  });

  it("can always ask again next time", () => {
    expect(trialCanExtend({ openEnded: true })).toBe(true);
    expect(trialCanExtend({ openEnded: true, extendedDays: 99 })).toBe(true);
  });

  it("marks a strategy open-ended", () => {
    const parsed = strategySchema.shape.openEnded.safeParse(true);
    expect(parsed.success).toBe(true);
  });

  it("carries the occurrence on the verdict card", () => {
    const shape = trialVerdictLogSchema.shape.data.shape;
    expect(shape.openEnded.safeParse(true).success).toBe(true);
    expect(shape.occurredOn.safeParse("2026-12-20").success).toBe(true);
  });
});

describe("openEndedReviewDate", () => {
  const clock = { startDateString: "2026-12-14", openEnded: true as const };

  it("is null with no occurrence", () => {
    expect(openEndedReviewDate(clock, [], "2026-12-30")).toBeNull();
  });

  it("is the first occurrence on or after the start", () => {
    expect(openEndedReviewDate(clock, ["2026-12-10", "2026-12-20", "2026-12-25"], "2026-12-30")).toBe("2026-12-20");
  });

  it("counts the start day itself", () => {
    expect(openEndedReviewDate(clock, ["2026-12-14"], "2026-12-14")).toBe("2026-12-14");
  });

  it("skips what is already reviewed", () => {
    const reviewed = { ...clock, reviewedThroughDateString: "2026-12-20" };
    expect(openEndedReviewDate(reviewed, ["2026-12-20"], "2026-12-30")).toBeNull();
    expect(openEndedReviewDate(reviewed, ["2026-12-20", "2026-12-25"], "2026-12-30")).toBe("2026-12-25");
  });

  it("ignores days after today", () => {
    expect(openEndedReviewDate(clock, ["2026-12-31"], "2026-12-30")).toBeNull();
  });
});

describe("runsOpenEnded", () => {
  it("is true when every behavior is held steady", () => {
    expect(runsOpenEnded([{ changeStage: "maintenance" }])).toBe(true);
  });

  it("is true for a behavior rarer than weekly with enough history", () => {
    expect(runsOpenEnded([{ occurrenceDays: 2, trackedDays: 56 }])).toBe(true);
  });

  it("is false for a frequent behavior, even beside a steady one", () => {
    expect(runsOpenEnded([{ changeStage: "maintenance" }, { occurrenceDays: 30, trackedDays: 56 }])).toBe(false);
  });

  it("is false with too little history to call it rare", () => {
    expect(runsOpenEnded([{ occurrenceDays: 0, trackedDays: 10 }])).toBe(false);
  });

  it("is false with no behaviors", () => {
    expect(runsOpenEnded([])).toBe(false);
  });
});

describe("trialDayOutcomes for an open-ended trial", () => {
  it("starts after what is already reviewed and runs to today", () => {
    const out = trialDayOutcomes({
      trial: { startDateString: "2026-12-14", openEnded: true, reviewedThroughDateString: "2026-12-20" },
      boundaries: [{ item: { id: "b1" }, binding: { type: "boundary", behaviorIds: ["alc"] } as never }],
      days: [],
      loggedBehaviorIds: {},
      todayDateString: "2026-12-23",
    });
    expect(out?.map((d) => d.dateString)).toEqual(["2026-12-21", "2026-12-22"]);
  });
});
