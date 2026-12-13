import { goTosFor } from "../goTos";

const use = (over: Record<string, unknown> = {}) =>
  ({ started: true, completed: true, actedOnUrge: false, behaviorIds: ["b"], ...over }) as never;
const tactic = (tacticId: string, ...uses: never[]) => ({
  tacticId,
  outcomesBySession: Object.fromEntries(uses.map((u, i) => [`${tacticId}${i}`, u])),
});
const day = (n: number) => ({ sessionDate: { toMillis: () => n } });
const run = (effectiveness: ReturnType<typeof tactic>[], over = {}) =>
  goTosFor({ effectiveness, matches: (o) => !!o.behaviorIds?.includes("b"), ...over }).map((g) => g.tacticId);

describe("goTosFor", () => {
  it("is earned by helping more than once, and more often than not", () => {
    expect(
      run([
        tactic("once", use()),
        tactic("walk", use(), use(), use({ actedOnUrge: true })),
        tactic("even", use(), use(), use({ actedOnUrge: true }), use({ actedOnUrge: true })),
        tactic("grounding", use(), use(), use()),
      ]),
    ).toEqual(["grounding", "walk"]);
  });

  it("counts only finished uses about this urge, and takes their word over the outcome", () => {
    expect(
      run([
        tactic("elsewhere", use({ behaviorIds: ["x"] }), use({ behaviorIds: ["x"] })),
        tactic("unfinished", use({ completed: false }), use({ completed: false })),
        tactic("said", use({ rating: "helpful", actedOnUrge: null }), use({ rating: "helpful", actedOnUrge: true })),
        tactic("saidNot", use({ rating: "not_helpful" }), use({ rating: "not_helpful" })),
      ]),
    ).toEqual(["said"]);
  });

  it("puts the plan they just used first, until it is known not to have helped", () => {
    const walk = tactic("walk", use(), use());
    const lastUsedAgreement = { tacticId: "water" };
    expect(run([walk], { lastUsedAgreement })).toEqual(["water", "walk"]);
    expect(run([walk, tactic("water", use({ actedOnUrge: null }))], { lastUsedAgreement })).toEqual(["water", "walk"]);
    expect(run([walk, tactic("water", use(day(1)), use({ ...day(2), actedOnUrge: true }))], { lastUsedAgreement })).toEqual(["walk"]);
  });

  it("leaves out the one standing for next time and the ones they ruled out", () => {
    const all = ["a", "b1", "c"].map((id) => tactic(id, use(), use()));
    expect(run(all, { nextTimeTacticId: "a", excludedTacticIds: ["c"] })).toEqual(["b1"]);
  });
});
