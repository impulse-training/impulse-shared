import { weeklyReviewDecisionIdSchema, weeklyReviewSchema } from "../weeklyReview";

const base = {
  weekOf: "2026-12-13",
  status: "ready",
  behaviorId: "phone",
  behaviorName: "Phone in bed",
  recaps: { done: 2, of: 7 },
  urges: { caught: 0, passed: 0, acted: 0 },
  coachLine: "Two recorded days this week.",
  decisions: [{ id: "keep", label: "Keep going" }],
};

describe("weeklyReviewSchema", () => {
  it("offers the trial verdict and a first experiment as decisions", () => {
    for (const id of ["keep", "adjust", "next", "drop", "extend", "start"]) {
      expect(weeklyReviewDecisionIdSchema.safeParse(id).success).toBe(true);
    }
  });

  it("holds how many recorded days each week's total covers", () => {
    const parsed = weeklyReviewSchema.parse({
      ...base,
      totals: { thisWeek: "1h 5m in 2 days", lastWeek: "9h 15m in 7 days", days: { thisWeek: 2, lastWeek: 7 } },
    });
    expect(parsed.totals?.days).toEqual({ thisWeek: 2, lastWeek: 7 });
  });

  it("names the experiment's trial and the day it ended, when its verdict is due", () => {
    const parsed = weeklyReviewSchema.parse({
      ...base,
      experiment: { strategyId: "s1", trialId: "t1", title: "Phone in the kitchen", progress: "Ended Dec 3", endedOn: "2026-12-03" },
      decisions: [
        { id: "keep", label: "Keep it" },
        { id: "adjust", label: "Adjust it" },
        { id: "extend", label: "Run 7 more days" },
        { id: "drop", label: "Drop it" },
      ],
    });
    expect(parsed.experiment).toMatchObject({ trialId: "t1", endedOn: "2026-12-03" });
  });
});

const review = { ...base, recaps: { done: 7, of: 7 }, decisions: [{ id: "next", label: "Pick something to try" }] };

const other = {
  strategyId: "kitchen",
  trialId: "t1",
  title: "Brush teeth after dinner",
  progress: "Day 6 of 14",
  behaviorId: "snacks",
  behaviorName: "Late snacks",
  decisions: [
    { id: "keep", label: "Keep going" },
    { id: "adjust", label: "Adjust it" },
    { id: "drop", label: "Drop it" },
  ],
};

describe("weeklyReviewSchema otherExperiment", () => {
  it("keeps a running experiment on another behavior, with its own decisions", () => {
    const parsed = weeklyReviewSchema.parse({ ...review, otherExperiment: other });
    expect(parsed.otherExperiment).toEqual(other);
  });

  it("records its own decision apart from the review's", () => {
    const at = new Date(0);
    const parsed = weeklyReviewSchema.parse({ ...review, otherExperiment: { ...other, decision: { id: "drop", at } } });
    expect(parsed.otherExperiment?.decision?.id).toBe("drop");
    expect(parsed.decision).toBeUndefined();
  });

  it("names the behavior it is on", () => {
    const { behaviorName: _omit, ...unnamed } = other;
    expect(weeklyReviewSchema.safeParse({ ...review, otherExperiment: unnamed }).success).toBe(false);
  });
});
