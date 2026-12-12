import { StrategyMoveSnapshot } from "../schemas/strategySnapshot";
import { diffMoves, isEmptyMoveChanges, plansAndDays, runningMoves, summarizeMoveChanges } from "./plansAndDays";

const move = (itemId: string, text = `Move ${itemId}`, strategyId = "s"): StrategyMoveSnapshot => ({
  strategyId, strategyTitle: "A later first beer", itemId, kind: "boundary", text, behaviorIds: ["beer"],
});
const item = (id: string, over = {}) => ({
  id, kind: "boundary", text: `Move ${id}`, bindings: [], fidelity: "exact", userReview: "accepted", textRevision: 1, ...over,
});
const strategy = (id: string, items: unknown[], over = {}) =>
  ({ id, title: "A later first beer", status: "active", behaviorIds: ["beer"], items, ...over }) as never;
const day = (dateString: string, beer: number) => ({ dateString, totals: { beer } });

describe("runningMoves", () => {
  it("takes accepted daily moves of running strategies only", () => {
    const moves = runningMoves([
      strategy("a", [item("1"), item("idea", { userReview: "proposed" }), item("no", { userReview: "declined" }), item("buy", { kind: "setup" })]),
      strategy("held", [item("2")], { onHold: { sinceDateString: "2026-12-01" } }),
      strategy("draft", [item("3")], { status: "draft" }),
      strategy("old", [item("4")], { status: "retired" }),
    ]);
    expect(moves.map((m) => `${m.strategyId}/${m.itemId}`)).toEqual(["a/1"]);
  });
  it("takes a plan's behaviors from the plan, where its strategy names none", () => {
    const own = item("1", { bindings: [{ type: "boundary", behaviorIds: ["coffee"] }] });
    expect(runningMoves([strategy("my-plans", [own], { behaviorIds: [] })])[0].behaviorIds).toEqual(["coffee"]);
  });
});

describe("move changes", () => {
  it("names what was added, removed and reworded", () => {
    const changes = diffMoves([move("1", "First beer at 11."), move("2", "Walk after lunch.")], [move("1", "First beer at noon."), move("3", "Eat breakfast.")]);
    expect(summarizeMoveChanges(changes)).toBe("Added: Eat breakfast. Removed: Walk after lunch. Changed to: First beer at noon.");
  });
  it("counts a whole strategy starting", () => {
    const changes = diffMoves([], ["1", "2", "3", "4"].map((id) => move(id)));
    expect(summarizeMoveChanges(changes)).toBe('Added 4 plans in "A later first beer".');
  });
  it("is empty when only the order differs", () => {
    expect(isEmptyMoveChanges(diffMoves([move("1"), move("2")], [move("2"), move("1")]))).toBe(true);
  });
});

describe("plansAndDays", () => {
  const A = [move("1")];
  const B = [move("1"), move("2")];
  it("gives each set of plans its days, leaving out the day of the change", () => {
    const out = plansAndDays(
      [
        { dateString: "2026-12-01", plans: [], moves: A },
        { dateString: "2026-12-05", plans: [], moves: B },
      ],
      [day("2026-12-01", 20), day("2026-12-02", 12), day("2026-12-04", 10), day("2026-12-05", 30), day("2026-12-06", 8)],
      "2026-12-07",
    );
    expect(out.map((c) => [c.moves.length, c.isCurrent, c.daysInPlace, c.daysRecorded, c.totalsByBehaviorId.beer])).toEqual([
      [2, true, 2, 1, { days: 1, average: 8, lowest: 8, highest: 8 }],
      [1, false, 3, 2, { days: 2, average: 11, lowest: 10, highest: 12 }],
    ]);
  });
  it("joins the stretches of a set they came back to", () => {
    const out = plansAndDays(
      [
        { dateString: "2026-12-01", plans: [], moves: A },
        { dateString: "2026-12-03", plans: [], moves: B },
        { dateString: "2026-12-05", plans: [], moves: A },
      ],
      [],
      "2026-12-07",
    );
    expect(out).toHaveLength(2);
    expect(out[0]).toMatchObject({
      isCurrent: true,
      daysInPlace: 3,
      spans: [
        { fromDateString: "2026-12-02", toDateString: "2026-12-02" },
        { fromDateString: "2026-12-06", toDateString: "2026-12-07" },
      ],
    });
    expect(out[1].isCurrent).toBe(false);
  });
  it("treats a reworded line as a different set", () => {
    const out = plansAndDays(
      [
        { dateString: "2026-12-01", plans: [], moves: [move("1", "First beer at 11.")] },
        { dateString: "2026-12-03", plans: [], moves: [move("1", "First beer at noon.")] },
      ],
      [], "2026-12-07",
    );
    expect(out).toHaveLength(2);
  });
  it("leaves out days whose moves were never recorded, and keeps a day with none", () => {
    const out = plansAndDays(
      [
        { dateString: "2026-09-01", plans: [] },
        { dateString: "2026-12-01", plans: [], moves: [] },
      ],
      [day("2026-09-10", 14), day("2026-12-02", 9)],
      "2026-12-02",
    );
    expect(out).toHaveLength(1);
    expect(out[0]).toMatchObject({ moves: [], daysRecorded: 1 });
  });
});
