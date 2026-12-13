import { StrategyItem, strategyItemSchema } from "../schemas/strategy";
import { planOfItem, plansInForce } from "./plansInForce";

const item = (over: Record<string, unknown> = {}): StrategyItem =>
  strategyItemSchema.parse({
    id: "i1",
    text: "When Twitter pulls, stand up and get water.",
    kind: "moment",
    fidelity: "exact",
    userReview: "accepted",
    textRevision: 1,
    ...over,
  });
const strategy = (over: Record<string, unknown> = {}) =>
  ({ id: "s1", status: "active", behaviorIds: ["b1"], items: [item()], ...over }) as never;

describe("planOfItem", () => {
  it("is the when and what as written", () => {
    expect(planOfItem(item({ when: "I wake up", what: "Phone stays in the kitchen" }))).toEqual({
      when: "I wake up",
      what: "Phone stays in the kitchen",
    });
  });

  it.each([
    ["an urge", { bindings: [{ type: "trigger_plan", urgeOf: "b1" }] }, "When the urge for Videos comes"],
    ["a situation", { bindings: [{ type: "trigger_plan", triggerText: "stuck in bed" }] }, "Stuck in bed"],
    ["a set time", { kind: "routine", bindings: [{ type: "scheduled_plan", hour: 7, minute: 5, weekdays: [1, 2, 3, 4, 5] }] }, "Weekdays at 07:05"],
    [
      "a rule with an end",
      { kind: "boundary", bindings: [{ type: "boundary", rule: "r", recapQuestion: "q", end: { kind: "event", event: "work_start" } }] },
      "Until starting work",
    ],
    ["nothing to go on", { kind: "fallback" }, "If it falls through"],
  ])("works out the when of an older move from %s, and keeps its words as the what", (_, over, when) => {
    expect(planOfItem(item(over), { b1: "Videos" })).toEqual({ when, what: "When Twitter pulls, stand up and get water." });
  });

  it("does not need the behavior's name", () => {
    expect(planOfItem(item({ bindings: [{ type: "trigger_plan", urgeOf: "gone" }] })).when).toBe("When the urge comes");
  });
});

describe("a plan carried over from before strategies", () => {
  const linked = (over: Record<string, unknown>) => ({ type: "trigger_plan", linked: true, tacticIds: ["t1"], ...over });

  it("keeps its situation as the when, and its tactic as the what", () => {
    const it = item({ text: "When working too hard", bindings: [linked({ existingTriggerId: "x" })] });
    expect(planOfItem(it, {}, { t1: "Walk around the block" })).toEqual({
      when: "When working too hard",
      what: "Walk around the block",
    });
  });

  it("reads an urge by the behavior's current name", () => {
    const it = item({ text: "When the urge for Feeds comes", bindings: [linked({ urgeOf: "b1" })] });
    expect(planOfItem(it, { b1: "Videos" }, { t1: "Grounding" })).toEqual({
      when: "When the urge for Videos comes",
      what: "Grounding",
    });
  });
});

it("sets a rule's context apart from its hours", () => {
  const b = { type: "boundary", rule: "r", recapQuestion: "q", end: { kind: "event", event: "work_start" }, context: "at home" };
  expect(planOfItem(item({ kind: "boundary", bindings: [b] })).when).toBe("Until starting work, at home");
});

describe("plansInForce", () => {
  it("is what they said yes to, in what is running now", () => {
    const plans = plansInForce([
      strategy({ id: "later", ordinal: 2, items: [item({ id: "c" })] }),
      strategy({
        id: "first",
        ordinal: 1,
        items: [
          item({ id: "a" }),
          item({ id: "waiting", userReview: "proposed" }),
          item({ id: "no", userReview: "declined" }),
          item({ id: "view", kind: "framing" }),
        ],
      }),
      strategy({ id: "draft", status: "draft" }),
      strategy({ id: "old", status: "retired" }),
      strategy({ id: "paused", onHold: { sinceDateString: "2026-12-01" } }),
    ]);
    expect(plans.map((p) => `${p.strategyId}/${p.itemId}`)).toEqual(["first/a", "later/c"]);
  });
});
