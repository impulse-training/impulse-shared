import { strategyItemSchema, StrategyItem } from "../schemas/strategy";
import { ideaToMove } from "./planEdit";
import { planIdeas } from "./planIdeas";

const NOW = new Date("2026-12-12T18:00:00Z");
const daysAgo = (n: number) => ({ toMillis: () => NOW.getTime() - n * 86_400_000 }) as never;

const item = (id: string, what: string, over: Record<string, unknown> = {}): StrategyItem =>
  strategyItemSchema.parse({ id, text: what, when: "When it comes", what, kind: "moment", fidelity: "exact", textRevision: 1, ...over });
const strategy = (id: string, items: StrategyItem[], over: Record<string, unknown> = {}) =>
  ({ id, status: "active", behaviorIds: ["b1"], items, rounds: [], source: { authoredBy: "ai" }, createdAt: daysAgo(1), ...over }) as never;
const whats = (...strategies: never[]) => planIdeas(strategies, { now: NOW }).map((i) => i.what);
const inPlace = { userReview: "accepted" };

describe("planIdeas", () => {
  it("is each suggested plan on its own, from a proposal or a running strategy", () => {
    const ideas = planIdeas(
      [
        strategy("draft", [item("a", "Take the notebook", { why: "Nights are hard." }), item("b", "Stand by the door")], { status: "draft" }),
        strategy("s", [item("c", "Drink some water"), item("d", "Already in", inPlace)]),
      ],
      { now: NOW },
    );
    expect(ideas.map((i) => `${i.strategyId}/${i.itemId}`)).toEqual(["draft/a", "draft/b", "s/c"]);
    expect(ideas[0]).toEqual({
      strategyId: "draft", itemId: "a", when: "When it comes", what: "Take the notebook", why: "Nights are hard.", behaviorIds: ["b1"],
    });
  });

  it("leaves out what is not a plan, what was turned down, and what is set aside", () => {
    expect(
      whats(
        strategy("s", [item("a", "Question", { kind: "experiment" }), item("b", "View", { kind: "framing" }), item("c", "No", { userReview: "declined" })]),
        strategy("held", [item("d", "On hold")], { onHold: { sinceDateString: "2026-12-01" } }),
        strategy("without", [item("f", "No coffee")], { status: "draft", source: { authoredBy: "system" } }),
        strategy("old", [item("e", "Retired")], { status: "retired" }),
      ),
    ).toEqual([]);
  });

  it("drops off after two weeks, counted from when its words were written", () => {
    const rounds = [{ revision: 2, at: daysAgo(3), userFeedback: "", coachReply: "" }];
    expect(
      whats(strategy("s", [item("a", "Old words"), item("b", "New words", { textRevision: 2 })], { createdAt: daysAgo(50), rounds })),
    ).toEqual(["New words"]);
    expect(whats(strategy("s", [item("a", "Edge")], { createdAt: daysAgo(14) }))).toEqual(["Edge"]);
  });

  it("shows three at most, the newest first", () => {
    const one = (id: string, what: string, age: number) => strategy(id, [item("a", what)], { status: "draft", createdAt: daysAgo(age) });
    expect(whats(one("1", "Walk", 4), one("2", "Read", 1), one("3", "Sing", 3), one("4", "Cook", 2))).toEqual(["Read", "Cook", "Sing"]);
  });

  it("does not repeat a plan in place, however it is worded, or another idea", () => {
    expect(
      whats(
        strategy("s", [item("a", "Charge the phone in the kitchen or hallway. It sleeps there until you're dressed.", inPlace)]),
        strategy("draft", [item("b", "Keep the phone charging in the kitchen overnight."), item("c", "Walk"), item("d", "Walk.")], { status: "draft" }),
      ),
    ).toEqual(["Walk"]);
  });

  it("keeps an idea that only shares a word or two with a plan", () => {
    expect(
      whats(strategy("s", [item("a", "Phone goes in the bag before you order", inPlace), item("b", "Leave the phone by the front door")])),
    ).toEqual(["Leave the phone by the front door"]);
  });

  it("says which plan it would change", () => {
    const [reworded] = planIdeas(
      [strategy("s", [item("a", "Phone in the drawer", inPlace), item("a~r2", "Phone in the drawer by nine", { replaces: { itemId: "a", as: "edit" } })])],
      { now: NOW },
    );
    expect(reworded).toMatchObject({ itemId: "a~r2", changes: { strategyId: "s", itemId: "a" } });
    const [about] = planIdeas(
      [strategy("s", [item("r", "💨 Vaseline", { ...inPlace, kind: "routine" }), item("n", "Put the Vaseline on with your first drink of the morning")])],
      { now: NOW },
    );
    expect(about).toMatchObject({ itemId: "n", changes: { strategyId: "s", itemId: "r" } });
  });
});

describe("ideaToMove", () => {
  it("keeps the suggestion as it was read, without its review or place", () => {
    const move = ideaToMove(
      item("a", "x", { when: undefined, what: undefined, text: "Take the notebook.", why: "w", replaces: { itemId: "z", as: "edit" }, bindings: [{ type: "trigger_plan", triggerText: "I can't sleep" }] }),
      {},
    );
    expect(move).toMatchObject({ when: "I can't sleep", what: "Take the notebook.", why: "w", kind: "moment" });
    expect(move).not.toHaveProperty("id");
    expect(move).not.toHaveProperty("userReview");
    expect(move).not.toHaveProperty("replaces");
  });

  it("carries a time with no tactic as a line with a reminder, which the app can bring up", () => {
    const move = ideaToMove(
      item("a", "Write three tasks", { kind: "routine", why: "w", bindings: [{ type: "scheduled_plan", hour: 12, minute: 5, weekdays: [1, 2] }] }),
      {},
    );
    expect(move).toMatchObject({ kind: "boundary", when: "Monday, Tuesday at 12:05", what: "Write three tasks", why: "w" });
    expect(move.bindings).toEqual([expect.objectContaining({ type: "boundary", weekdays: [1, 2], reminder: { time: "12:05" } })]);
  });
});
