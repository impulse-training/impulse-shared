import {
  activeBoundaries,
  applyStrategyRevision,
  decideStrategyItems,
  boundaryBindingSchema,
  boundaryAppliesOn,
  boundaryStreak,
  describeBoundaryAnchor,
  strategyRequestSchema,
  strategiesOverlap,
  undecidedStrategyItems,
  logSchema,
  pendingSetupSteps,
  Strategy,
  StrategyItem,
  strategySchema,
  strategyExperimentBinding,
  isStarterStrategy,
  lastChangedItems,
  saveRequestedRevision,
  undoStrategyChange,
} from "../index";

const at = new Date("2026-10-04T19:00:00Z") as never;

// Shaped on the 2026-10-04 prototype run (Twitter, clean mornings).
const raw = {
  userId: "u1",
  title: "Clean mornings: change the device and the first hour",
  rationale: "Your phone fills every gap in the day, starting with waking up.",
  evidence: ["2026-09-29: 45 minutes of Facebook on the couch, then porn."],
  behaviorIds: ["social"],
  status: "draft",
  revision: 1,
  source: { authoredBy: "ai", prose: "## What's actually running ...", model: "claude-opus-5-5" },
  createdAt: at,
  updatedAt: at,
  items: [
    {
      id: "i1",
      text: "Charge your phone in the kitchen, not the bedroom, and use a cheap alarm clock.",
      kind: "setup",
      fidelity: "exact",
      textRevision: 1,
      userReview: "accepted",
      bindings: [
        {
          type: "setup",
          steps: [
            { id: "s1", text: "Move the charger to the kitchen", doneAt: at },
            { id: "s2", text: "Get a cheap alarm clock" },
          ],
        },
      ],
    },
    {
      id: "i2",
      text: "No feeds on the phone until you sit down to work at the café.",
      kind: "boundary",
      fidelity: "partial",
      lossNote: "Work start is an event; 08:30 is only the aim.",
      textRevision: 1,
      userReview: "accepted",
      bindings: [
        {
          type: "boundary",
          rule: "No feeds until work starts",
          recapQuestion: "Did the morning stay clean until you started work?",
          start: { kind: "event", event: "wake" },
          end: { kind: "event", event: "work_start", approxTime: "08:30" },
          behaviorIds: ["social"],
          tracksStreak: true,
        },
      ],
    },
    {
      id: "i3",
      text: "If you slip, phone down and change rooms within ten minutes.",
      kind: "moment",
      fidelity: "partial",
      textRevision: 1,
      bindings: [
        {
          type: "trigger_plan",
          existingTriggerId: "t-jumping-to-twitter",
          tacticIds: ["leave-the-room"],
          scopedSteps: [{ id: "x1", text: "Put the phone in your bag for 20 minutes", authoredBy: "ai" }],
        },
      ],
    },
    {
      id: "i4",
      text: "None of this is a willpower failure.",
      kind: "framing",
      fidelity: "exact",
      textRevision: 1,
      userReview: "accepted",
    },
  ],
};

const parse = () => strategySchema.parse(raw);

describe("strategySchema", () => {
  it("parses a prototype-shaped strategy with defaults filled", () => {
    const s = parse();
    expect(s.items[2].userReview).toBe("proposed");
    expect(s.items[3].bindings).toEqual([]);
    expect(s.rounds).toEqual([]);
  });

  it("rejects a boundary with no start, end, or context", () => {
    expect(
      boundaryBindingSchema.safeParse({ type: "boundary", rule: "r", recapQuestion: "q" }).success,
    ).toBe(false);
  });

  it("rejects a malformed clock time", () => {
    const bad = structuredClone(raw);
    (bad.items[1].bindings![0] as { end: unknown }).end = { kind: "clock", time: "8:30" };
    expect(strategySchema.safeParse(bad).success).toBe(false);
  });
});

describe("accepted-only helpers", () => {
  it("activeBoundaries ignores proposed items", () => {
    const s = parse();
    expect(activeBoundaries(s).map((b) => b.item.id)).toEqual(["i2"]);
    s.items[1].userReview = "proposed";
    expect(activeBoundaries(s)).toEqual([]);
  });

  it("pendingSetupSteps lists unconfirmed steps of accepted setups", () => {
    expect(pendingSetupSteps(parse()).map((p) => p.step.id)).toEqual(["s2"]);
  });

  it("pendingSetupSteps leaves out a step the user skipped", () => {
    const s = parse();
    const setup = s.items.flatMap((i) => i.bindings).find((b) => b.type === "setup");
    if (setup?.type !== "setup") throw new Error("fixture has no setup");
    setup.steps[1] = { ...setup.steps[1], skippedAt: at };
    expect(strategySchema.safeParse(s).success).toBe(true);
    expect(pendingSetupSteps(s)).toEqual([]);
  });
});

describe("boundaryStreak", () => {
  const day = (dateString: string, outcome?: "kept" | "broken" | "na") => ({
    dateString,
    boundaries: (outcome ? { i2: outcome } : {}) as Record<string, "kept" | "broken" | "na">,
  });

  it("counts kept days back from the latest, skipping na and missing days", () => {
    expect(
      boundaryStreak(
        [day("2026-10-01", "broken"), day("2026-10-04", "kept"), day("2026-10-03", "na"), day("2026-10-02", "kept"), day("2026-10-05")],
        "i2",
      ),
    ).toBe(2);
  });

  it("is zero when the latest recorded day is broken", () => {
    expect(boundaryStreak([day("2026-10-03", "kept"), day("2026-10-04", "broken")], "i2")).toBe(0);
  });
});

describe("applyStrategyRevision", () => {
  const edited: Omit<StrategyItem, "id" | "userReview" | "userReviewedAt" | "textRevision"> = {
    text: "No feeds on the phone until you sit down to work, or 10:00 on days off.",
    kind: "boundary",
    fidelity: "partial",
    bindings: [],
  };

  const revise = (s: Strategy) =>
    applyStrategyRevision(
      s,
      {
        ops: [
          { op: "keep", itemId: "i1" },
          { op: "edit", itemId: "i2", item: edited },
          { op: "drop", itemId: "i3" },
          // i4 deliberately has no op
          { op: "add", item: { id: "n1", text: "Read AI news from a list, never For You.", kind: "boundary", fidelity: "partial", bindings: [] } },
        ],
        userFeedback: "I want to be working by 8:30.",
        coachReply: "Then the clean morning ends when you sit down to work.",
      },
      at,
    );

  it("leaves untouched items identical, review state included", () => {
    const s = parse();
    const next = revise(s);
    expect(next.items.find((i) => i.id === "i1")).toBe(s.items[0]);
    expect(next.items.find((i) => i.id === "i4")).toBe(s.items[3]);
  });

  it("returns edited and added items to proposed at the new revision", () => {
    const next = revise(parse());
    const i2 = next.items.find((i) => i.id === "i2")!;
    expect(i2).toMatchObject({ text: edited.text, userReview: "proposed", textRevision: 2 });
    expect(next.items.find((i) => i.id === "n1")).toMatchObject({ userReview: "proposed", textRevision: 2 });
  });

  it("drops, keeps order, bumps revision, records the round, keeps rationale", () => {
    const s = parse();
    const next = revise(s);
    expect(next.items.map((i) => i.id)).toEqual(["i1", "i2", "i4", "n1"]);
    expect(next.revision).toBe(2);
    expect(next.rationale).toBe(s.rationale);
    expect(next.rounds).toEqual([
      { revision: 2, userFeedback: "I want to be working by 8:30.", coachReply: expect.any(String), at },
    ]);
    expect(s.revision).toBe(1); // input not mutated
  });

  it("refuses ops on unknown items and adds that reuse an id", () => {
    const s = parse();
    const base = { userFeedback: "", coachReply: "" };
    expect(() => applyStrategyRevision(s, { ...base, ops: [{ op: "drop", itemId: "nope" }] }, at)).toThrow(/unknown item/);
    expect(() =>
      applyStrategyRevision(s, { ...base, ops: [{ op: "add", item: { ...edited, id: "i1" } }] }, at),
    ).toThrow(/already exists/);
  });
});

// 2026-12-11 all-day-beer replay: "until 11, coffee first" was accepted and
// running; asking for a café walk reworded it, and the rule left the Strategy
// tab until the new wording got a yes.
describe("revising a running strategy", () => {
  const rule = (id: string, text: string, over: Partial<StrategyItem> = {}): StrategyItem => ({
    id, text, kind: "boundary", fidelity: "exact", bindings: [], userReview: "accepted", userReviewedAt: at, textRevision: 1, ...over,
  });
  const running = (items: StrategyItem[]): Strategy => ({ ...parse(), status: "active", items });
  const body = (text: string) => ({ text, kind: "boundary" as const, fidelity: "exact" as const, bindings: [] });
  const round = { userFeedback: "", coachReply: "" };
  const texts = (items: StrategyItem[]) => items.map((i) => `${i.id}:${i.text}:${i.userReview}`);

  const edited = () =>
    applyStrategyRevision(
      running([rule("a", "Coffee until 11."), rule("b", "Water between beers.")]),
      { ...round, ops: [{ op: "edit", itemId: "a", item: body("Coffee until 11, café walk after meetings.") }] },
      at,
    );

  it("keeps the accepted move running and puts the new wording beside it", () => {
    const s = edited();
    expect(s.items.slice(0, 2)).toEqual([rule("a", "Coffee until 11."), rule("b", "Water between beers.")]);
    const [waiting] = undecidedStrategyItems(s.items);
    expect(waiting).toMatchObject({
      text: "Coffee until 11, café walk after meetings.",
      replaces: { itemId: "a", as: "edit" },
      textRevision: 2,
    });
    expect(() => strategySchema.parse(s)).not.toThrow();
  });

  it("a yes puts the new wording in the old move's place, under its id", () => {
    const s = edited();
    const [waiting] = undecidedStrategyItems(s.items);
    const items = decideStrategyItems(s.items, [waiting.id], "accepted", at);
    expect(texts(items)).toEqual(["a:Coffee until 11, café walk after meetings.:accepted", "b:Water between beers.:accepted"]);
    expect(items[0]).toMatchObject({ textRevision: 2, userReviewedAt: at });
    expect(items[0].replaces).toBeUndefined();
  });

  it("a no leaves the move as it was", () => {
    const s = edited();
    const [waiting] = undecidedStrategyItems(s.items);
    expect(decideStrategyItems(s.items, [waiting.id], "declined", at)).toEqual(s.items.slice(0, 2));
  });

  it("a second rewording replaces the one still waiting", () => {
    const once = edited();
    const twice = applyStrategyRevision(once, { ...round, ops: [{ op: "edit", itemId: "a", item: body("Coffee until noon.") }] }, at);
    expect(undecidedStrategyItems(twice.items).map((i) => i.text)).toEqual(["Coffee until noon."]);
    const [waiting] = undecidedStrategyItems(once.items);
    const again = applyStrategyRevision(once, { ...round, ops: [{ op: "edit", itemId: waiting.id, item: body("Coffee until ten.") }] }, at);
    expect(undecidedStrategyItems(again.items)).toEqual([
      expect.objectContaining({ text: "Coffee until ten.", replaces: { itemId: "a", as: "edit" } }),
    ]);
  });

  it("a new move that takes another's place waits while the other runs", () => {
    const s = applyStrategyRevision(
      running([rule("a", "Coffee until 11."), rule("b", "Water between beers.")]),
      { ...round, ops: [{ op: "drop", itemId: "b" }, { op: "add", item: { id: "n", ...body("Walk to the café.") }, replacesItemId: "b" }] },
      at,
    );
    expect(texts(s.items)).toEqual(["a:Coffee until 11.:accepted", "b:Water between beers.:accepted", "n:Walk to the café.:proposed"]);
    expect(texts(decideStrategyItems(s.items, ["n"], "accepted", at))).toEqual(["a:Coffee until 11.:accepted", "n:Walk to the café.:accepted"]);
    expect(texts(decideStrategyItems(s.items, ["n"], "declined", at))).toEqual(["a:Coffee until 11.:accepted", "b:Water between beers.:accepted"]);
  });

  it("a move dropped on its own goes, with any rewording waiting for it", () => {
    const s = applyStrategyRevision(edited(), { ...round, ops: [{ op: "drop", itemId: "a" }] }, at);
    expect(texts(s.items)).toEqual(["b:Water between beers.:accepted"]);
  });

  it("moves with nothing to replace are decided in place", () => {
    const items = [rule("a", "x", { userReview: "proposed" }), rule("b", "y")];
    expect(decideStrategyItems(items, ["a", "b"], "declined", at).map((i) => i.userReview)).toEqual(["declined", "declined"]);
  });
});

describe("a change they asked for", () => {
  const rule = (id: string, text: string): StrategyItem => ({
    id, text, kind: "boundary", fidelity: "exact", bindings: [], userReview: "accepted", userReviewedAt: at, textRevision: 1,
  });
  const body = (text: string) => ({ text, kind: "boundary" as const, fidelity: "exact" as const, bindings: [] });
  const before: Strategy = {
    ...strategySchema.parse(raw),
    status: "active",
    items: [rule("a", "Coffee until 11."), rule("b", "No spirits."), rule("c", "Water at lunch.")],
  };
  const changed = saveRequestedRevision(
    before,
    applyStrategyRevision(
      before,
      {
        ops: [
          { op: "edit", itemId: "a", item: body("Coffee until noon.") },
          { op: "drop", itemId: "b" },
          { op: "add", item: { ...body("Walk to the café."), id: "r2.1" } },
        ],
        userFeedback: "f",
        coachReply: "c",
      },
      at,
    ),
    at,
  );

  it("is in straight away, and everything else is untouched", () => {
    expect(changed.items.map((i) => [i.id, i.text, i.userReview])).toEqual([
      ["a", "Coffee until noon.", "accepted"],
      ["c", "Water at lunch.", "accepted"],
      ["r2.1", "Walk to the café.", "accepted"],
    ]);
    expect(changed.items[1]).toBe(before.items[2]);
    expect(lastChangedItems(changed).map((i) => i.id)).toEqual(["a", "r2.1"]);
    expect(() => strategySchema.parse(changed)).not.toThrow();
  });

  it("undo puts back what it replaced, in order, as a new revision", () => {
    const undone = undoStrategyChange(changed)!;
    expect(undone.items.map((i) => [i.id, i.text, i.textRevision])).toEqual([
      ["a", "Coffee until 11.", 3],
      ["b", "No spirits.", 3],
      ["c", "Water at lunch.", 1],
    ]);
    expect(undone.revision).toBe(3);
    expect(undoStrategyChange(undone)).toBeUndefined();
  });

  it("has nothing to undo once the strategy has moved on", () => {
    expect(undoStrategyChange({ ...changed, revision: 5 })).toBeUndefined();
  });
});

describe("strategy_proposal log", () => {
  it("is part of the log union", () => {
    const log = {
      type: "strategy_proposal",
      isDisplayable: true,
      userId: "u1",
      sessionId: "sess",
      dateString: "2026-10-04",
      createdAt: at,
      updatedAt: at,
      timestamp: at,
      data: { strategyId: "st1", revision: 2, title: "Clean mornings", itemCount: 4, changedItemCount: 2 },
    };
    const parsed = logSchema.parse(log);
    expect(parsed.type === "strategy_proposal" && parsed.data.status).toBe("open");
  });
});

describe("boundary wording and weekdays", () => {
  it("describes event anchors with their approximate time", () => {
    expect(describeBoundaryAnchor({ kind: "event", event: "work_start", approxTime: "08:30" })).toBe("starting work (~08:30)");
    expect(describeBoundaryAnchor({ kind: "clock", time: "21:00" })).toBe("21:00");
  });

  it("applies every day unless weekdays are given", () => {
    expect(boundaryAppliesOn({}, 0)).toBe(true);
    expect(boundaryAppliesOn({ weekdays: [1, 2, 3, 4, 5] }, 0)).toBe(false);
  });
});

describe("strategyRequestSchema", () => {
  it("parses a build request with defaults", () => {
    const r = strategyRequestSchema.parse({ userId: "u1", sessionId: "s1", kind: "build", status: "pending", createdAt: at, updatedAt: at });
    expect(r.behaviorIds).toEqual([]);
  });
});

describe("several strategies", () => {
  it("overlap only when they share a behavior", () => {
    expect(strategiesOverlap({ behaviorIds: ["social", "porn"] }, { behaviorIds: ["porn"] })).toBe(true);
    expect(strategiesOverlap({ behaviorIds: ["social", "porn"] }, { behaviorIds: ["coffee"] })).toBe(false);
  });

  it("undecided moves exclude framing and decided ones", () => {
    const items = [
      { id: "a", kind: "boundary", userReview: "proposed" },
      { id: "b", kind: "framing", userReview: "proposed" },
      { id: "c", kind: "setup", userReview: "accepted" },
    ] as never[];
    expect(undecidedStrategyItems(items).map((i: { id: string }) => i.id)).toEqual(["a"]);
  });
});

describe("experiments in strategies", () => {
  const base = {
    userId: "u", title: "t", rationale: "r", status: "active", revision: 1,
    source: { authoredBy: "system" }, createdAt: new Date() as never, updatedAt: new Date() as never,
  };
  it("defaults an experiment binding to the intervene stage", () => {
    const s = strategySchema.parse({
      ...base,
      items: [{ id: "e", text: "x", kind: "experiment", fidelity: "exact", textRevision: 1, userReview: "accepted",
        bindings: [{ type: "experiment", targetDays: 7 }] }],
    });
    expect(strategyExperimentBinding(s)).toMatchObject({ stage: "intervene", targetDays: 7 });
  });
  it("reads the binding from accepted moves only", () => {
    const s = strategySchema.parse({
      ...base,
      items: [{ id: "e", text: "x", kind: "experiment", fidelity: "exact", textRevision: 1, userReview: "proposed",
        bindings: [{ type: "experiment", targetDays: 7, stage: "observe" }] }],
    });
    expect(strategyExperimentBinding(s)).toBeUndefined();
  });
  it("tells the starter strategy apart", () => {
    expect(isStarterStrategy({ source: { authoredBy: "system" } })).toBe(true);
    expect(isStarterStrategy({ source: { authoredBy: "ai" } })).toBe(false);
    // An experiment the app wrote ("a week without coffee") is not the starter once it runs.
    expect(isStarterStrategy({ source: { authoredBy: "system" }, phase: "baseline" })).toBe(true);
    expect(isStarterStrategy({ source: { authoredBy: "system" }, phase: "trial" })).toBe(false);
    expect(isStarterStrategy({ source: { authoredBy: "system" }, phase: "kept" })).toBe(false);
  });
});
