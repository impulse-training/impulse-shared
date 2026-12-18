import { shouldRespondToLogWithAI } from "./shouldRespondToLogWithAI";
import { Log } from "../schemas/log";
import { Session } from "../schemas";
import { WithId } from "./withId";

const ts = (seconds: number) => ({ seconds, nanoseconds: 0 }) as any;

const impulseSession = {
  id: "session1",
  type: "impulse",
  phase: "debrief",
} as unknown as WithId<Session>;

const assistantLog = {
  type: "assistant_message",
  data: { message: { role: "assistant", content: "Just checking in—what happened with the urge you were feeling?" } },
} as unknown as Log;

describe("shouldRespondToLogWithAI — debrief outcome resolved", () => {
  it("responds when an 'acted' debrief resolves and the tracking sheet dropped the scheduled source", () => {
    // Scheduled placeholder created by taskProcessDebriefUrge
    const before = {
      type: "behavior",
      data: { source: "scheduled" },
    } as unknown as Log;

    // Resolved via BehaviorTrackingView, which replaces `data` wholesale —
    // note the scheduled `source` is gone.
    const after = {
      type: "behavior",
      data: {
        behaviorId: "j7zuaaICvRn4Z1FZJhYt",
        behaviorName: "Twitter and online videos",
        debriefOutcome: "acted",
        formattedValue: "10m",
        trackingType: "timer",
        value: 600,
        resolvedAt: ts(1780619864),
      },
    } as unknown as Log;

    expect(
      shouldRespondToLogWithAI(impulseSession, before, after, assistantLog),
    ).toBe(true);
  });

  it("responds when a 'resisted' debrief resolves in place (source 'manual')", () => {
    const before = {
      type: "behavior",
      data: { source: "scheduled" },
    } as unknown as Log;

    const after = {
      type: "behavior",
      data: {
        source: "manual",
        debriefOutcome: "resisted",
        value: 0,
        formattedValue: "Resisted",
        resolvedAt: ts(1780619864),
      },
    } as unknown as Log;

    expect(
      shouldRespondToLogWithAI(impulseSession, before, after, assistantLog),
    ).toBe(true);
  });

  it("does not respond to the empty scheduled placeholder before it is resolved", () => {
    const after = {
      type: "behavior",
      data: { source: "scheduled" },
    } as unknown as Log;

    // creation of the empty placeholder — no resolvedAt yet
    expect(
      shouldRespondToLogWithAI(impulseSession, undefined, after, assistantLog),
    ).toBe(false);
  });
});

describe("shouldRespondToLogWithAI — debrief question", () => {
  const debriefQuestionLog = (selectedResponseText?: string) =>
    ({
      type: "debrief_question",
      data: {
        debriefQuestionId: "q1",
        behaviorId: "b1",
        question: "Did this happen on the phone or your computer?",
        taskId: "debrief_q_q1_log1",
        options: [
          { id: "phone", label: "Phone", responseText: "It was on my phone." },
          { id: "computer", label: "Computer", responseText: "It was on my computer." },
        ],
        ...(selectedResponseText ? { selectedResponseText } : {}),
      },
    }) as unknown as Log;

  it("responds when the user selects an option (selectedResponseText set), even after an assistant message", () => {
    const before = debriefQuestionLog();
    const after = debriefQuestionLog("It was on my phone.");
    expect(
      shouldRespondToLogWithAI(impulseSession, before, after, assistantLog),
    ).toBe(true);
  });

  it("does not respond when the question is first posted (no selection yet)", () => {
    const after = debriefQuestionLog();
    expect(
      shouldRespondToLogWithAI(impulseSession, undefined, after, assistantLog),
    ).toBe(false);
  });

  // Regression: a tracked behavior auto-posts a structured debrief question
  // (quick-tap chips) that must stand on its own. Tapping "Discuss" on the card
  // flips shouldZaraRespond → true on the behavior log a beat later. By then the
  // debrief question is already the latest log and still unanswered; without a
  // guard the AI writes a free-text reply that lands on top of the question and
  // hides its chips in the UI. The reply must be deferred until the user answers
  // (the selection then fires the AI via isDebriefQuestionResponseSelected).
  describe("stands alone — unanswered question is the latest log", () => {
    const behaviorSession = {
      id: "session1",
      type: "behavior",
    } as unknown as WithId<Session>;

    const behaviorLog = (shouldZaraRespond?: boolean) =>
      ({
        type: "behavior",
        ...(shouldZaraRespond !== undefined ? { shouldZaraRespond } : {}),
        data: {
          behaviorId: "b1",
          behaviorName: "Social media & videos",
          value: 3600,
          formattedValue: "1h",
          trackingType: "timer",
        },
      }) as unknown as Log;

    it("does not respond to a 'Discuss' tap (shouldZaraRespond → true) while the debrief question is unanswered", () => {
      const before = behaviorLog();
      const after = behaviorLog(true);
      expect(
        shouldRespondToLogWithAI(
          behaviorSession,
          before,
          after,
          debriefQuestionLog(),
        ),
      ).toBe(false);
    });

    it("still responds to the Discuss tap once the question has been answered", () => {
      const before = behaviorLog();
      const after = behaviorLog(true);
      expect(
        shouldRespondToLogWithAI(
          behaviorSession,
          before,
          after,
          debriefQuestionLog("It was on my phone."),
        ),
      ).toBe(true);
    });

    it("still responds when the user answers the question (selection) even though that answered question is the latest log", () => {
      const before = debriefQuestionLog();
      const after = debriefQuestionLog("It was on my phone.");
      expect(
        shouldRespondToLogWithAI(behaviorSession, before, after, after),
      ).toBe(true);
    });
  });
});

// manageBehaviorLogs writes behavior logs from INSIDE a turn the assistant is
// already taking, and stamps shouldZaraRespond: false to say so. Without that
// opt-out being honoured, such a log starts a second, concurrent turn: `value`
// defaults to 0 when the model omits it on a timer behavior (and 0 is a real
// value — "Zero" — on a scale behavior), which lands squarely on the
// resisted-behavior branch. The only other thing in the way is the
// latest-log-is-assistant guard, and that is a race — the behavior log is
// written before the tool_call log that would trip it.
describe("shouldRespondToLogWithAI — assistant-written behavior log", () => {
  const session = {
    id: "session1",
    type: "general",
  } as unknown as WithId<Session>;

  const aiBehaviorLog = (value: number, shouldZaraRespond?: boolean) =>
    ({
      type: "behavior",
      isAdjustment: true,
      ...(shouldZaraRespond !== undefined ? { shouldZaraRespond } : {}),
      data: {
        behaviorId: "b1",
        behaviorName: "Social media & videos",
        trackingType: "timer",
        value,
        formattedValue: value === 0 ? "0m" : "30m",
      },
    }) as unknown as Log;

  it("does not start a second turn for a value-0 log the assistant wrote", () => {
    expect(
      shouldRespondToLogWithAI(session, undefined, aiBehaviorLog(0, false)),
    ).toBe(false);
  });

  it("still responds when the USER logs a resisted (value 0) behavior", () => {
    expect(shouldRespondToLogWithAI(session, undefined, aiBehaviorLog(0))).toBe(
      true,
    );
  });

  it("does not respond to an assistant-written log with a non-zero value", () => {
    expect(
      shouldRespondToLogWithAI(session, undefined, aiBehaviorLog(1800, false)),
    ).toBe(false);
  });
});

describe("shouldRespondToLogWithAI — impulse button re-press", () => {
  const repressLog = {
    type: "impulse_started",
    isDisplayable: true,
    data: { repress: true },
  } as unknown as Log;

  const initialImpulseStartedLog = {
    type: "impulse_started",
    isDisplayable: true,
    data: {},
  } as unknown as Log;

  it("responds to a repress log even when the latest log is assistant output", () => {
    expect(
      shouldRespondToLogWithAI(impulseSession, undefined, repressLog, assistantLog),
    ).toBe(true);
  });

  it("responds to a repress log when the latest log is a pending tactic card", () => {
    const pendingTacticLog = {
      type: "tactic",
      data: { tactic: { id: "talk-to-zara", title: "Talk it through" }, completed: false },
    } as unknown as Log;
    expect(
      shouldRespondToLogWithAI(
        impulseSession,
        undefined,
        repressLog,
        pendingTacticLog,
      ),
    ).toBe(true);
  });

  it("does not respond to the initial impulse_started (no repress flag)", () => {
    expect(
      shouldRespondToLogWithAI(
        impulseSession,
        undefined,
        initialImpulseStartedLog,
        assistantLog,
      ),
    ).toBe(false);
  });

  it("does not respond to a repress log outside an impulse session", () => {
    const recapSession = {
      id: "2026-07-02",
      type: "recap",
    } as unknown as WithId<Session>;
    expect(
      shouldRespondToLogWithAI(recapSession, undefined, repressLog, assistantLog),
    ).toBe(false);
  });
});

describe("shouldRespondToLogWithAI — day totals confirmed", () => {
  const recapSession = {
    id: "2026-07-02",
    type: "recap",
  } as unknown as WithId<Session>;

  const promptLog = (targetDateString: string, confirmed: boolean) =>
    ({
      type: "day_totals_prompt",
      data: {
        targetDateString,
        ...(confirmed ? { confirmedAt: ts(1783083799) } : {}),
      },
    }) as unknown as Log;

  const todayUTC = new Date().toISOString().slice(0, 10);

  it("responds when totals are confirmed even if the latest session log is an assistant message (pending-task recap intro)", () => {
    expect(
      shouldRespondToLogWithAI(
        recapSession,
        promptLog(todayUTC, false),
        promptLog(todayUTC, true),
        assistantLog,
        "UTC",
      ),
    ).toBe(true);
  });

  it("does not respond to a plain updatedAt bump on the prompt log when the latest log is an assistant message", () => {
    expect(
      shouldRespondToLogWithAI(
        recapSession,
        promptLog(todayUTC, false),
        promptLog(todayUTC, false),
        assistantLog,
        "UTC",
      ),
    ).toBe(false);
  });

  it("still does not respond when totals are confirmed past the recap deadline", () => {
    expect(
      shouldRespondToLogWithAI(
        recapSession,
        promptLog("2020-01-01", false),
        promptLog("2020-01-01", true),
        assistantLog,
        "UTC",
      ),
    ).toBe(false);
  });
});

describe("shouldRespondToLogWithAI — resume recap reminders card", () => {
  const recapSession = {
    id: "2026-07-12",
    type: "recap",
  } as unknown as WithId<Session>;

  const cta = (data: Record<string, unknown>) =>
    ({
      type: "resume_recap_reminders_cta",
      data: { triggeredByTaskId: "resume_recap_reminders", ...data },
    }) as unknown as Log;

  it("responds when the card is answered, even with an assistant log latest", () => {
    expect(
      shouldRespondToLogWithAI(
        recapSession,
        cta({}),
        cta({ respondedAt: ts(1783900000), resumed: true }),
        assistantLog,
      ),
    ).toBe(true);
  });

  it("responds when the user declines (not now)", () => {
    expect(
      shouldRespondToLogWithAI(
        recapSession,
        cta({}),
        cta({ respondedAt: ts(1783900000), resumed: false }),
        assistantLog,
      ),
    ).toBe(true);
  });

  it("does not respond on the unanswered card write itself", () => {
    expect(
      shouldRespondToLogWithAI(recapSession, undefined, cta({}), assistantLog),
    ).toBe(false);
  });

  it("does not re-respond when a later patch touches an already-answered card", () => {
    expect(
      shouldRespondToLogWithAI(
        recapSession,
        cta({ respondedAt: ts(1783900000), resumed: true }),
        cta({ respondedAt: ts(1783900000), resumed: true, extra: 1 }),
        assistantLog,
      ),
    ).toBe(false);
  });
});

describe("shouldRespondToLogWithAI — strategy proposal card responded", () => {
  const weeklyRecap = {
    id: "2026-07-19",
    type: "recap",
    recapMode: "weekly",
  } as unknown as WithId<Session>;

  const dailyRecap = {
    id: "2026-07-15",
    type: "recap",
    recapMode: "daily",
  } as unknown as WithId<Session>;

  const card = (status: string, sourceTaskId?: string) =>
    ({
      type: "proposed_strategy_modification",
      data: {
        title: "Add a stress plan",
        summary: "Plan for stressed moments",
        status,
        operations: [],
        ...(sourceTaskId ? { sourceTaskId } : {}),
      },
    }) as unknown as Log;

  it("responds when a prepared (sourceTaskId) card is accepted", () => {
    expect(
      shouldRespondToLogWithAI(
        weeklyRecap,
        card("pending", "task1"),
        card("accepted", "task1"),
        assistantLog,
      ),
    ).toBe(true);
  });

  it("responds when a generative card (no sourceTaskId) is accepted in a weekly recap", () => {
    expect(
      shouldRespondToLogWithAI(
        weeklyRecap,
        card("pending"),
        card("accepted"),
        assistantLog,
      ),
    ).toBe(true);
  });

  it("responds when a generative card is declined in a weekly recap", () => {
    expect(
      shouldRespondToLogWithAI(
        weeklyRecap,
        card("pending"),
        card("declined"),
        assistantLog,
      ),
    ).toBe(true);
  });

  it("does not respond to a sourceless card outside a weekly recap", () => {
    expect(
      shouldRespondToLogWithAI(
        dailyRecap,
        card("pending"),
        card("accepted"),
        assistantLog,
      ),
    ).toBe(false);
  });

  it("does not respond on the pending card write itself", () => {
    expect(
      shouldRespondToLogWithAI(weeklyRecap, undefined, card("pending"), assistantLog),
    ).toBe(false);
  });
});

describe("shouldRespondToLogWithAI — tactic completion", () => {
  const activeImpulseSession = {
    id: "session1",
    type: "impulse",
  } as unknown as WithId<Session>;

  const tacticLog = (completed: boolean) =>
    ({
      type: "tactic",
      data: {
        tactic: { id: "take-50-steps", title: "Take 50 Steps" },
        tacticRefPath: "tactics/take-50-steps",
        stepCount: 1,
        completedStepIndexes: completed ? [0] : [],
        completed,
      },
    }) as unknown as Log;

  it("responds when an inline card's tactic log transitions to completed", () => {
    expect(
      shouldRespondToLogWithAI(
        activeImpulseSession,
        tacticLog(false),
        tacticLog(true),
        assistantLog,
      ),
    ).toBe(true);
  });

  // Plan tactics have no inline card: completing one from the plan sheet
  // CREATES an already-completed tactic log, and that completion still needs
  // an AI acknowledgment (it must not be swallowed by the creation path).
  it("responds when a completed tactic log is created outright (plan-sheet completion)", () => {
    expect(
      shouldRespondToLogWithAI(
        activeImpulseSession,
        undefined,
        tacticLog(true),
        assistantLog,
      ),
    ).toBe(true);
  });

  // Decided 2026-12-14: a phone-away tactic is done once started, and the
  // debrief comes later. A reply now is one they can only read by picking the
  // phone back up.
  it("stays quiet when a phone-away tactic completes", () => {
    const phoneAway = (completed: boolean) =>
      ({
        type: "tactic",
        data: {
          tactic: {
            id: "dock",
            title: "Dock the phone across the room",
            steps: [{ text: "Dock the phone across the room" }],
          },
          tacticRefPath: "tactics/dock",
          completed,
        },
      }) as unknown as Log;
    for (const before of [undefined, phoneAway(false)]) {
      expect(
        shouldRespondToLogWithAI(activeImpulseSession, before, phoneAway(true), assistantLog),
      ).toBe(false);
    }
  });

  it("stays quiet when a plan ending on a phone-away tactic completes", () => {
    const plansLog = (title: string, completedAt?: unknown) =>
      ({
        type: "plans",
        data: {
          plans: [
            {
              planId: "p1",
              ...(completedAt ? { completedAt } : {}),
              plan: {
                type: "time",
                tactics: [{ path: "tactics/t" }],
                tacticsByPath: { "tactics/t": { id: "t", title, steps: [{ text: title }] } },
              },
            },
          ],
        },
      }) as unknown as Log;
    const routine = { id: "s", type: "timePlan", planId: "p1" } as unknown as WithId<Session>;
    const answers = (title: string) =>
      shouldRespondToLogWithAI(routine, plansLog(title), plansLog(title, {}), undefined);
    expect(answers("Leave your phone in the kitchen")).toBe(false);
    expect(answers("Take 50 Steps")).toBe(true);
  });

  it("does not respond when an incomplete tactic card is created (AI suggestion)", () => {
    expect(
      shouldRespondToLogWithAI(
        activeImpulseSession,
        undefined,
        tacticLog(false),
        assistantLog,
      ),
    ).toBe(false);
  });
});

// Regression: mid-debrief the user opens the tag bar's behavior picker and
// marks a second behavior as also relevant ("this one's in play too"). The
// assistant has just spoken, and the session is in the debrief phase — the two
// conditions that each suppress a tags_updated response — so the update was
// silently swallowed and the user got nothing back.
describe("shouldRespondToLogWithAI — tags updated", () => {
  const debriefImpulseSession = {
    id: "session1",
    type: "impulse",
    phase: "debrief",
  } as unknown as WithId<Session>;

  const tagsUpdatedLog = (behaviorIds?: string[]) =>
    ({
      type: "tags_updated",
      isDisplayable: false,
      data: {
        tags: { emotion: ["anxious"] },
        ...(behaviorIds ? { behaviorIds } : {}),
      },
    }) as unknown as Log;

  it("responds when the behavior selection changed during debrief, after an assistant message", () => {
    expect(
      shouldRespondToLogWithAI(
        debriefImpulseSession,
        undefined,
        tagsUpdatedLog(["social-media", "pornography"]),
        assistantLog,
      ),
    ).toBe(true);
  });

  it("responds when the behavior selection changed mid-moment (no debrief yet)", () => {
    expect(
      shouldRespondToLogWithAI(
        { id: "session1", type: "impulse" } as unknown as WithId<Session>,
        undefined,
        tagsUpdatedLog(["pornography"]),
        assistantLog,
      ),
    ).toBe(true);
  });

  // A tags-only edit stays quiet: retrospectively labelling the feeling that
  // led to a resolved urge is bookkeeping, not a new prompt to respond to.
  it("stays quiet for a tags-only edit during debrief", () => {
    expect(
      shouldRespondToLogWithAI(
        debriefImpulseSession,
        undefined,
        tagsUpdatedLog(),
        assistantLog,
      ),
    ).toBe(false);
  });

  it("responds to a tags-only edit when the assistant did not just speak", () => {
    expect(
      shouldRespondToLogWithAI(
        { id: "session1", type: "impulse" } as unknown as WithId<Session>,
        undefined,
        tagsUpdatedLog(),
        undefined,
      ),
    ).toBe(true);
  });
});

describe("shouldRespondToLogWithAI — voice call turns", () => {
  const typedUserMessage = {
    type: "user_message",
    data: { message: { role: "user", content: "hey" } },
  } as unknown as Log;

  it("responds to a typed user message", () => {
    expect(
      shouldRespondToLogWithAI(impulseSession, undefined, typedUserMessage, typedUserMessage),
    ).toBe(true);
  });

  it("stays silent for a user turn spoken on a call", () => {
    const spoken = {
      ...typedUserMessage,
      voice: { callLogId: "call1" },
    } as unknown as Log;
    expect(
      shouldRespondToLogWithAI(impulseSession, undefined, spoken, spoken),
    ).toBe(false);
  });

  it("stays silent for an assistant turn spoken on a call", () => {
    const spoken = {
      type: "assistant_message",
      voice: { callLogId: "call1", interrupted: true },
      data: { message: { role: "assistant", content: "Let's try" } },
    } as unknown as Log;
    expect(
      shouldRespondToLogWithAI(impulseSession, undefined, spoken, spoken),
    ).toBe(false);
  });
});

describe("shouldRespondToLogWithAI — change stage card responded", () => {
  const recapSession = {
    id: "2026-09-17",
    type: "recap",
  } as unknown as WithId<Session>;

  const card = (data: Record<string, unknown>) =>
    ({
      type: "proposed_change_stage",
      data: {
        behaviorId: "b1",
        toStage: "action",
        title: "Update where you're at?",
        evidence: "3 days free",
        status: "pending",
        ...data,
      },
    }) as unknown as Log;

  it("responds on accept, even with an assistant log latest", () => {
    expect(
      shouldRespondToLogWithAI(recapSession, card({}), card({ status: "accepted" }), assistantLog),
    ).toBe(true);
  });

  it("responds on decline", () => {
    expect(
      shouldRespondToLogWithAI(recapSession, card({}), card({ status: "declined" }), assistantLog),
    ).toBe(true);
  });

  it("does not respond to the server's appliedAt patch", () => {
    expect(
      shouldRespondToLogWithAI(
        recapSession,
        card({ status: "accepted" }),
        card({ status: "accepted", appliedAt: ts(1789600000) }),
        assistantLog,
      ),
    ).toBe(false);
  });
});
