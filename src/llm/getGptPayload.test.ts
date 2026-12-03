import { getGptPayload } from "./getGptPayload";
import { Log } from "../schemas/log";

const ts = (seconds: number) => ({ seconds, nanoseconds: 0 }) as any;

const callLog = (data: Record<string, unknown>): Log =>
  ({
    type: "call",
    isDisplayable: true,
    data,
  }) as unknown as Log;

describe("getGptPayload — call logs", () => {
  it("returns nothing for a call that hasn't ended", () => {
    const log = callLog({ agentConnectedAt: ts(100) });
    expect(getGptPayload(log, false)).toEqual([]);
  });

  it("uses the summary when it has landed", () => {
    const log = callLog({
      endedAt: ts(200),
      summary: "You talked about the gym.",
    });
    const [message] = getGptPayload(log, false);
    expect(message.content).toBe(
      "<SYSTEM>Previous call summary: You talked about the gym.</SYSTEM>",
    );
  });

  it("falls back to the full transcript when the summary hasn't landed", () => {
    const log = callLog({
      endedAt: ts(200),
      transcriptItems: [
        { role: "assistant", text: "What's going on?", ts: ts(150), type: "final" },
        { role: "user", text: "Feeling an urge to scroll.", ts: ts(160), type: "final" },
        { role: "user", text: "Feeling an ur", ts: ts(155), type: "partial" },
        { role: "assistant", text: "   ", ts: ts(165), type: "final" },
      ],
    });
    const [message] = getGptPayload(log, false);
    expect(message.content).toBe(
      "<SYSTEM>The user had a voice call with the assistant. A summary isn't available yet — full transcript:\n" +
        "Assistant: What's going on?\n" +
        "User: Feeling an urge to scroll.</SYSTEM>",
    );
  });

  it("prefers the summary over a hydrated transcript", () => {
    const log = callLog({
      endedAt: ts(200),
      summary: "Short recap.",
      transcriptItems: [
        { role: "user", text: "Hello", ts: ts(150), type: "final" },
      ],
    });
    const [message] = getGptPayload(log, false);
    expect(message.content).toBe(
      "<SYSTEM>Previous call summary: Short recap.</SYSTEM>",
    );
  });

  it("renders only a boundary marker when the turns live in the session", () => {
    const log = callLog({
      endedAt: ts(200),
      transcriptInSession: true,
      summary: "Should not be rendered.",
      transcriptItems: [
        { role: "user", text: "Hello", ts: ts(150), type: "final" },
      ],
    });
    const messages = getGptPayload(log, false);
    expect(messages).toHaveLength(1);
    expect(messages[0].content).toBe(
      "<SYSTEM>The user had a voice call with the assistant. The turns spoken on that call follow as ordinary messages.</SYSTEM>",
    );
  });

  it("keeps the generic line when there's no summary and no transcript", () => {
    const log = callLog({ endedAt: ts(200) });
    const [message] = getGptPayload(log, false);
    expect(message.content).toBe(
      "<SYSTEM>User had a previous call with the assistant</SYSTEM>",
    );
  });
});

const weekOverviewLog = (
  behaviors: Array<Record<string, unknown>>,
  window?: { start?: string; end?: string },
): Log =>
  ({
    type: "week_overview",
    isDisplayable: true,
    data: {
      weekStartDateString: window?.start ?? "2026-05-04",
      weekEndDateString: window?.end ?? "2026-05-10",
      behaviors,
    },
  }) as unknown as Log;

describe("getGptPayload — week overview cards", () => {
  // The card is what the user has on screen. Before this branch existed the log
  // fell through to the unsupported-type return, so the weekly prompt's "name
  // the week's shape from the card" pointed at numbers the model never saw.
  it("puts the card's figures in front of the model", () => {
    const log = weekOverviewLog([
      {
        behaviorId: "online-videos",
        name: "Online videos",
        weeklyTotal: 120,
        weeklyTotalFormatted: "2 hrs tracked",
        pctChangeFromLastWeek: -0.43,
        trend: "IMPROVING",
      },
    ]);
    const [message] = getGptPayload(log, false);
    expect(message.content).toContain("2026-05-04 to 2026-05-10");
    expect(message.content).toContain(
      "- Online videos: 2 hrs tracked; down 43% vs last week",
    );
    // The trend enum is never rendered: it is the within-week adherence slope,
    // a different fact from the change beside it, and "declining" next to a
    // drop read as the week getting worse.
    expect(message.content).not.toMatch(/improving|declining|trend/i);
  });

  it("renders an increase as up, and keeps every card", () => {
    const log = weekOverviewLog([
      {
        behaviorId: "a",
        name: "Scrolling",
        weeklyTotal: 10,
        weeklyTotalFormatted: "10 times",
        pctChangeFromLastWeek: 0.25,
      },
      {
        behaviorId: "b",
        name: "Coffee",
        weeklyTotal: 4,
        weeklyTotalFormatted: "4 cups",
      },
    ]);
    const [message] = getGptPayload(log, false);
    expect(message.content).toContain("- Scrolling: 10 times; up 25% vs last week");
    expect(message.content).toContain("- Coffee: 4 cups");
  });

  // A comparison is only present when a prior week exists, so 0 is genuinely
  // level rather than "no data" — saying "down 0%" would misread as a decline.
  it("calls a zero change level rather than a direction", () => {
    const log = weekOverviewLog([
      {
        behaviorId: "a",
        name: "Coffee",
        weeklyTotal: 4,
        weeklyTotalFormatted: "4 cups",
        pctChangeFromLastWeek: 0,
      },
    ]);
    const [message] = getGptPayload(log, false);
    expect(message.content).toContain("- Coffee: 4 cups; level with last week");
    expect(message.content).not.toContain("down 0%");
  });

  it("omits a trend the card itself treats as no signal", () => {
    const log = weekOverviewLog([
      {
        behaviorId: "a",
        name: "Coffee",
        weeklyTotal: 4,
        weeklyTotalFormatted: "4 cups",
        trend: "INSUFFICIENT_DATA",
      },
    ]);
    const [message] = getGptPayload(log, false);
    expect(message.content).not.toContain("insufficient");
  });

  it("includes the card's trigger tags when it shows them", () => {
    const log = weekOverviewLog([
      {
        behaviorId: "a",
        name: "Stress eating",
        weeklyTotal: 3,
        weeklyTotalFormatted: "3 times",
        mainTriggers: ["Stressed", "Bored"],
      },
    ]);
    const [message] = getGptPayload(log, false);
    expect(message.content).toContain("most-tagged triggers: Stressed, Bored");
  });

  it("stays out of summarization and out of empty cards", () => {
    const log = weekOverviewLog([
      {
        behaviorId: "a",
        name: "Coffee",
        weeklyTotal: 4,
        weeklyTotalFormatted: "4 cups",
      },
    ]);
    expect(getGptPayload(log, false, { forSummarization: true })).toEqual([]);
    expect(getGptPayload(weekOverviewLog([]), false)).toEqual([]);
  });
});

describe("getGptPayload — pending proposal cards", () => {
  const strategyCard = (status: string): Log =>
    ({
      type: "proposed_strategy_modification",
      isDisplayable: true,
      data: { title: "Morning craving plan", summary: "A response for mornings", status },
    }) as unknown as Log;
  const goalCard = (status: string): Log =>
    ({
      type: "proposed_goal_change",
      isDisplayable: true,
      data: { title: "Afternoons only", behaviorName: "Vaping", status },
    }) as unknown as Log;

  // A pending card used to render as [] — so a card surfaced outside a
  // reconcile call (the queue advancing on a goal acceptance) was invisible,
  // and the coach would ask an unrelated question while the user sat in front
  // of an unexplained card.
  it("renders a pending strategy card as visible state", () => {
    const [message] = getGptPayload(strategyCard("pending"), false);
    expect(message.content).toContain("Morning craving plan");
    expect(message.content).toContain("awaiting their accept/decline");
  });

  it("renders a pending goal card as visible state", () => {
    const [message] = getGptPayload(goalCard("pending"), false);
    expect(message.content).toContain('"Afternoons only" (Vaping)');
    expect(message.content).toContain("awaiting their accept/decline");
  });

  it("keeps the resolved renderings unchanged", () => {
    expect(getGptPayload(strategyCard("accepted"), false)[0].content).toContain("accepted a suggested strategy");
    expect(getGptPayload(strategyCard("declined"), false)[0].content).toContain("DECLINED");
    expect(getGptPayload(goalCard("accepted"), false)[0].content).toContain("ACCEPTED");
    expect(getGptPayload(goalCard("declined"), false)[0].content).toContain("DECLINED");
  });
});

describe("getGptPayload — change stage card", () => {
  const card = (status: string): Log =>
    ({
      type: "proposed_change_stage",
      isDisplayable: true,
      data: {
        behaviorId: "b1",
        behaviorName: "Social media & videos",
        fromStage: "preparation",
        toStage: "action",
        title: "Update where you're at?",
        evidence: "You're at 3 days free.",
        status,
      },
    }) as unknown as Log;

  it("renders a pending card with its evidence and the stage labels", () => {
    const [message] = getGptPayload(card("pending"), false);
    expect(message.content).toContain('"Actively changing"');
    expect(message.content).toContain('currently "Getting ready"');
    expect(message.content).toContain("You're at 3 days free.");
    expect(message.content).toContain("then wait");
  });

  it("renders the resolutions", () => {
    expect(getGptPayload(card("accepted"), false)[0].content).toContain("CONFIRMED");
    expect(getGptPayload(card("declined"), false)[0].content).toContain("NOT");
  });
});

describe("getGptPayload — behavior logs", () => {
  const NOW = Date.parse("2026-10-02T14:30:00Z");
  const behaviorLog = (over: {
    msAgo: number;
    isAdjustment?: boolean;
    dateString?: string;
    debriefOutcome?: string;
    sessionId?: string;
  }): Log =>
    ({
      type: "behavior",
      isDisplayable: true,
      isAdjustment: over.isAdjustment ?? false,
      dateString: over.dateString ?? "2026-10-02",
      // Day-total adjustments live in the day's adjustment session.
      sessionId:
        over.sessionId ??
        (over.isAdjustment
          ? `${over.dateString ?? "2026-10-02"}-adjustment-b1`
          : "s1"),
      timestamp: { toMillis: () => NOW - over.msAgo },
      data: {
        behaviorId: "b1",
        behaviorName: "Picking nose",
        formattedValue: "Low",
        ...(over.debriefOutcome ? { debriefOutcome: over.debriefOutcome } : {}),
      },
    }) as unknown as Log;

  let saved: string | undefined;
  beforeEach(() => {
    saved = process.env.TEST_NOW_MS;
    process.env.TEST_NOW_MS = String(NOW);
  });
  afterEach(() => {
    if (saved === undefined) delete process.env.TEST_NOW_MS;
    else process.env.TEST_NOW_MS = saved;
  });

  it("stamps a real tracked behavior with how long ago it was", () => {
    const [message] = getGptPayload(behaviorLog({ msAgo: 15 * 60_000 }), false);
    expect(message.content).toBe(
      "<CONTEXT>Behavior tracked: Picking nose - Low (15 minutes ago).</CONTEXT>",
    );
  });

  it("renders an adjustment as a day total with no relative time", () => {
    // The sentinel end-of-day timestamp on an adjustment for yesterday, read
    // the next morning, used to come out as "8 hours ago".
    const [message] = getGptPayload(
      behaviorLog({
        msAgo: 8 * 60 * 60_000,
        isAdjustment: true,
        dateString: "2026-10-01",
      }),
      false,
    );
    expect(message.content).toBe(
      "<CONTEXT>Adjusted total for 2026-10-01: Picking nose - Low.</CONTEXT>",
    );
  });

  it("does not call a future-dated adjustment 'just now'", () => {
    const [message] = getGptPayload(
      behaviorLog({ msAgo: -9 * 60 * 60_000, isAdjustment: true }),
      false,
    );
    expect(message.content).toBe(
      "<CONTEXT>Adjusted total for 2026-10-02: Picking nose - Low.</CONTEXT>",
    );
  });

  it("keeps the time on an app-written occurrence outside the adjustment session", () => {
    // recordJudge writes isAdjustment: true with a real timestamp (now) into
    // the conversation's own session when the user says what they did.
    const [message] = getGptPayload(
      behaviorLog({ msAgo: 5 * 60_000, isAdjustment: true, sessionId: "s1" }),
      false,
    );
    expect(message.content).toBe(
      "<CONTEXT>Behavior tracked: Picking nose - Low (5 minutes ago).</CONTEXT>",
    );
  });

  it("omits relative times when building a persisted summary", () => {
    const [message] = getGptPayload(behaviorLog({ msAgo: 15 * 60_000 }), false, {
      forSummarization: true,
    });
    expect(message.content).toBe(
      "<CONTEXT>Behavior tracked: Picking nose - Low.</CONTEXT>",
    );
  });

  it("renders an adjustment as a day total when summarizing too", () => {
    const [message] = getGptPayload(
      behaviorLog({ msAgo: 8 * 60 * 60_000, isAdjustment: true, dateString: "2026-10-01" }),
      false,
      { forSummarization: true },
    );
    expect(message.content).toBe(
      "<CONTEXT>Adjusted total for 2026-10-01: Picking nose - Low.</CONTEXT>",
    );
  });
});

describe("getGptPayload — a message asking for a strategy", () => {
  const userMessage = (extra: Record<string, unknown>): Log =>
    ({
      type: "user_message",
      isDisplayable: true,
      data: { message: { role: "user", content: "Help me build a strategy for Coffee" } },
      ...extra,
    }) as unknown as Log;

  it("names the behaviors it is for, by id", () => {
    const [message] = getGptPayload(
      userMessage({ strategyFor: { behaviorIds: ["coffee"], behaviorNames: ["Coffee"] } }),
      true,
    );
    expect(message.content).toContain("Help me build a strategy for Coffee");
    expect(message.content).toContain("Coffee (behaviorId: coffee)");
    expect(message.content).toContain("Talk it through briefly");
  });

  it("is a plain message without one", () => {
    expect(getGptPayload(userMessage({}), true)).toEqual([
      { role: "user", content: "Help me build a strategy for Coffee" },
    ]);
  });
});

describe("getGptPayload — a tactic improvised for the moment", () => {
  const tacticLog = (tacticRefPath: string): Log =>
    ({
      type: "tactic",
      isDisplayable: true,
      data: {
        tactic: { id: "idea1", title: "Close the lid and get food quietly", steps: [] },
        tacticRefPath,
        completed: true,
        stepCount: 1,
        completedStepIndexes: [0],
      },
    }) as unknown as Log;

  it("tells the coach it can offer to keep it, once it helped", () => {
    const [message] = getGptPayload(tacticLog("users/u1/improvisedTactics/idea1"), true);
    expect(message.content).toContain("made up for this moment (id idea1)");
    expect(message.content).toContain("keepImprovisedTactic");
  });

  it("says nothing of the kind for one of their saved tactics", () => {
    const [message] = getGptPayload(tacticLog("users/u1/tactics/idea1"), true);
    expect(message.content).not.toContain("keepImprovisedTactic");
  });
});
