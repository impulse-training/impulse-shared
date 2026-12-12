import { strategyItemSchema, type StrategyItem } from "../schemas/strategy";
import { planInputSchema, planToMove } from "./planEdit";

const names = { b1: "Videos" };
const saved = (over: Record<string, unknown>): StrategyItem =>
  strategyItemSchema.parse({ id: "i1", text: "t", kind: "moment", fidelity: "exact", userReview: "accepted", textRevision: 1, ...over });
const valid = (move: ReturnType<typeof planToMove>) => saved({ ...move });

describe("planToMove", () => {
  it("carries a plan for an urge in the user's own words", () => {
    const item = valid(planToMove({ when: { kind: "urge", behaviorId: "b1" }, what: "Stand up" }, names));
    expect(item).toMatchObject({ when: "When the urge for Videos comes", what: "Stand up", kind: "moment" });
    expect(item.bindings).toMatchObject([
      { type: "trigger_plan", urgeOf: "b1", tacticIds: [], scopedSteps: [{ text: "Stand up", authoredBy: "user" }] },
    ]);
  });

  it.each(["I'm stuck in bed", "when I'm stuck in bed,", "When I'm stuck in bed"])("reads a moment typed as %p", (text) => {
    const item = valid(planToMove({ when: { kind: "moment", text }, what: "Stand up" }, names));
    expect(item.when).toBe("When I'm stuck in bed");
    expect(item.bindings).toMatchObject([{ triggerText: "I'm stuck in bed" }]);
  });

  it("opens the tactic when the what came from one", () => {
    const [b] = planToMove({ when: { kind: "urge", behaviorId: "b1" }, what: "Box breathing", tacticId: "t1" }, names).bindings;
    expect(b).toMatchObject({ tacticIds: ["t1"], scopedSteps: [] });
  });

  it("brings a plan for a time up at that time", () => {
    const item = valid(planToMove({ when: { kind: "time", time: "21:30", weekdays: [5, 1, 2, 3, 4] }, what: "Phone in the kitchen" }, names));
    expect(item.when).toBe("Weekdays at 21:30");
    expect(item.bindings).toMatchObject([
      { type: "boundary", rule: "Phone in the kitchen", weekdays: [1, 2, 3, 4, 5], reminder: { time: "21:30" } },
    ]);
  });

  it("keeps the when, and what it hangs on, when only the what changes", () => {
    const current = saved({
      when: "Until I start work",
      kind: "boundary",
      bindings: [
        { type: "boundary", rule: "No feeds", recapQuestion: "Kept it?", end: { kind: "event", event: "work_start" } },
        { type: "goal", behaviorId: "b1", goal: { type: "eliminate" } },
      ],
    });
    const item = valid(planToMove({ when: { kind: "same" }, what: "Phone stays in the drawer" }, names, current));
    expect(item.when).toBe("Until I start work");
    expect(item.bindings).toMatchObject([
      { rule: "Phone stays in the drawer", recapQuestion: "Did you do this: Phone stays in the drawer?", end: { event: "work_start" } },
      { type: "goal", behaviorId: "b1" },
    ]);
  });

  it("makes a linked plan the user's own once they change it", () => {
    const current = saved({ bindings: [{ type: "trigger_plan", existingTriggerId: "tr", linked: true, tacticIds: ["old"] }] });
    const [b] = planToMove({ when: { kind: "same" }, what: "Walk" }, names, current).bindings;
    expect(b).toMatchObject({ existingTriggerId: "tr", tacticIds: [], scopedSteps: [{ text: "Walk" }] });
    expect(b).not.toHaveProperty("linked");
  });

  it("needs a when and a what", () => {
    expect(planInputSchema.safeParse({ when: { kind: "urge", behaviorId: "b1" }, what: "  " }).success).toBe(false);
    expect(planInputSchema.safeParse({ when: { kind: "moment", text: " " }, what: "Walk" }).success).toBe(false);
    expect(() => planToMove({ when: { kind: "same" }, what: "Walk" }, names)).toThrow();
  });
});
