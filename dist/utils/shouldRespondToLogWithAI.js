"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shouldRespondToLogWithAI = shouldRespondToLogWithAI;
const schemas_1 = require("../schemas");
const clock_1 = require("./clock");
const dates_1 = require("./dates");
const log_1 = require("../schemas/log");
const phase_1 = require("../schemas/session/phase");
const fields_1 = require("./fields");
const tacticPhoneAway_1 = require("./tacticPhoneAway");
function hasNewlyCompletedPlan(beforeData, afterData) {
    if (!Array.isArray(afterData.data.plans))
        return false;
    const beforePlans = beforeData && (0, log_1.logIsPlansLog)(beforeData) ? beforeData.data.plans : [];
    for (const afterPlan of afterData.data.plans) {
        if (!afterPlan.completedAt)
            continue;
        const beforePlan = beforePlans.find((p) => p.planId === afterPlan.planId);
        if (!(beforePlan === null || beforePlan === void 0 ? void 0 : beforePlan.completedAt)) {
            return true;
        }
    }
    return false;
}
/**
 * Check if a timePlan session's plan is marked as completed in a plansLog
 */
function isTimePlanFullyCompleted(session, plansLog) {
    if (!(0, schemas_1.sessionIsTimePlanSession)(session))
        return false;
    // Check if this plan has completedAt set in the plansLog
    const planEntry = plansLog.data.plans.find((p) => p.planId === session.planId);
    return !!(planEntry === null || planEntry === void 0 ? void 0 : planEntry.completedAt);
}
/**
 * Check if we should respond to a log write event with AI
 *
 * @param beforeData The log data before the write (null for creation)
 * @param afterData The log data after the write
 * @returns True if we should respond with AI, false otherwise
 */
function shouldRespondToLogWithAI(session, beforeData, afterData, latestSessionLog, timezone) {
    var _a, _b, _c, _d, _e;
    // Skip the "latest is assistant" guard for inline interactions
    // where the user acts without sending a message
    const isMetricRating = beforeData &&
        afterData &&
        (0, log_1.logIsMetricLog)(afterData) &&
        afterData.data.value !== null &&
        (0, log_1.logIsMetricLog)(beforeData) &&
        beforeData.data.value === null;
    // A behavior log on an impulse session gained resolvedAt — the debrief urge
    // outcome was just resolved. Key off resolvedAt (not source) so this fires for
    // every outcome: "resisted"/"still_there" resolve the scheduled log in place,
    // while "acted" goes through the tracking sheet, which replaces the log's
    // `data` wholesale and drops the scheduled `source`.
    const isDebriefOutcomeResolved = beforeData &&
        afterData &&
        (0, log_1.logIsBehaviorLog)(afterData) &&
        !!session &&
        (0, schemas_1.sessionIsImpulseSession)(session) &&
        afterData.data.resolvedAt != null &&
        (0, fields_1.fieldChanged)(beforeData, afterData, "data.resolvedAt");
    const isDayTotalsDiscussRequested = beforeData &&
        afterData &&
        (0, log_1.logIsDayTotalsPromptLog)(afterData) &&
        !!afterData.data.discussRequestedAt &&
        (!(0, log_1.logIsDayTotalsPromptLog)(beforeData) ||
            !beforeData.data.discussRequestedAt);
    // Day totals confirmed via the totals card — no user message is sent, so
    // this must bypass the "latest is assistant" guard. In pending-task recaps
    // the intro assistant message ("I have a couple of things to look at...")
    // is the latest session log at confirm time; without this exclusion the
    // confirmation is swallowed and the recap AI never responds.
    const isDayTotalsConfirmed = beforeData &&
        afterData &&
        (0, log_1.logIsDayTotalsPromptLog)(afterData) &&
        !!afterData.data.confirmedAt &&
        (!(0, log_1.logIsDayTotalsPromptLog)(beforeData) || !beforeData.data.confirmedAt);
    const isSetupModeTextChoice = beforeData &&
        afterData &&
        (0, log_1.logIsSetupModeChoiceLog)(afterData) &&
        afterData.data.choice === "text" &&
        (0, fields_1.fieldChanged)(beforeData, afterData, "data.choice");
    const isShortcutSetupTextChoice = beforeData &&
        afterData &&
        (0, log_1.logIsShortcutSetupIntroLog)(afterData) &&
        afterData.data.choice === "text" &&
        (0, fields_1.fieldChanged)(beforeData, afterData, "data.choice");
    // The user re-scoped which behaviors this moment is about (the tag bar's
    // behavior picker writes `behaviorIds` only when the selection changed).
    // That brings new plans and tactics into play, so it warrants a response
    // even during debrief — unlike the retrospective feeling/activity edits the
    // debrief skip below exists to stay quiet about. It also bypasses the
    // "latest is assistant" guard: the user acts here without sending a
    // message, and the assistant has almost always spoken last, so without the
    // exclusion the update is silently swallowed.
    const isSessionBehaviorsChanged = !beforeData &&
        afterData &&
        (0, log_1.logIsTagsUpdatedLog)(afterData) &&
        ((_b = (_a = afterData.data.behaviorIds) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0) > 0;
    const isTagsUpdated = !beforeData &&
        afterData &&
        (0, log_1.logIsTagsUpdatedLog)(afterData) &&
        (isSessionBehaviorsChanged ||
            !(session &&
                (0, schemas_1.sessionIsImpulseSession)(session) &&
                (0, phase_1.isPostDebriefPhase)(session.phase)));
    // Completed on update (an inline card's checkbox), OR created already
    // completed — the plan sheet writes a fresh completed tactic log when the
    // tactic never had an inline card, and that completion still needs an AI
    // acknowledgment.
    const isTacticCompleted = afterData &&
        (0, log_1.logIsTacticLog)(afterData) &&
        afterData.data.completed === true &&
        (!beforeData ||
            !(0, log_1.logIsTacticLog)(beforeData) ||
            beforeData.data.completed !== true);
    // A tactic that has the user put the phone away counts as done once started,
    // and they are away from the screen: no acknowledgement and no question now.
    // The scheduled debrief is what follows it up, later. The same goes for a
    // plan that ended on one: its plans log is stamped complete by the same tap.
    const completedPlans = afterData && (0, log_1.logIsPlansLog)(afterData) && Array.isArray(afterData.data.plans)
        ? afterData.data.plans.filter((p) => p.completedAt)
        : [];
    const isPhoneAwayDone = (isTacticCompleted && (0, tacticPhoneAway_1.tacticPutsPhoneAway)(afterData.data.tactic)) ||
        (completedPlans.length > 0 &&
            completedPlans.every((p) => (0, tacticPhoneAway_1.planEndsPhoneAway)(p.plan)));
    if (isPhoneAwayDone) {
        console.log("Phone-away tactic started. Not responding with AI.");
        return false;
    }
    // The user accepted/declined a proposed goal change card — an inline
    // interaction with no user message, so it must bypass the "latest is
    // assistant" guard. Keyed on the pending → accepted/declined transition so
    // the server-side apply patch (appliedAt/previousGoal, status unchanged)
    // doesn't re-trigger a second response.
    const isGoalChangeResponded = beforeData &&
        afterData &&
        (0, log_1.logIsProposedGoalChangeLog)(afterData) &&
        (afterData.data.status === "accepted" ||
            afterData.data.status === "declined") &&
        (0, log_1.logIsProposedGoalChangeLog)(beforeData) &&
        beforeData.data.status === "pending";
    // Same contract for the stage-of-change card: respond once, on the
    // pending → accepted/declined transition (not on the server's appliedAt patch).
    const isChangeStageResponded = beforeData &&
        afterData &&
        (0, log_1.logIsProposedChangeStageLog)(afterData) &&
        (afterData.data.status === "accepted" ||
            afterData.data.status === "declined") &&
        (0, log_1.logIsProposedChangeStageLog)(beforeData) &&
        beforeData.data.status === "pending";
    // The user accepted/declined a weekly-review strategy proposal card (or its
    // full-screen view) — inline interaction, no user message. Scoped to queue
    // cards (data.sourceTaskId) OR any card inside a weekly recap — v2 review
    // beats create generative cards with no source task (gap offers), and
    // without this the accept is swallowed and the review stalls. Accepting a
    // coach-dashboard proposal elsewhere keeps its existing behavior. Keyed on
    // the status transition.
    const isStrategyCardResponded = beforeData &&
        afterData &&
        (0, log_1.logIsProposedStrategyModificationLog)(afterData) &&
        (!!afterData.data.sourceTaskId ||
            ((session === null || session === void 0 ? void 0 : session.type) === "recap" &&
                session.recapMode === "weekly")) &&
        (afterData.data.status === "accepted" ||
            afterData.data.status === "declined") &&
        (0, log_1.logIsProposedStrategyModificationLog)(beforeData) &&
        beforeData.data.status === "pending";
    // The user answered the resume-reminders card (yes/not now) — an inline
    // interaction with no user message, so it must bypass the "latest is
    // assistant" guard or the response is silently swallowed. Keyed on the
    // respondedAt transition so the server-side pause-clearing patch doesn't
    // re-trigger a second response.
    const isResumeRemindersResponded = beforeData &&
        afterData &&
        (0, log_1.logIsResumeRecapRemindersCtaLog)(afterData) &&
        !!afterData.data.respondedAt &&
        (!(0, log_1.logIsResumeRecapRemindersCtaLog)(beforeData) ||
            !beforeData.data.respondedAt);
    // They settled something on the card, so the coach picks up from there. Not
    // after "a doctor first" or symptoms, where the app has said the words itself
    // and waits for theirs; "not now" only needs an answer where setup goes on.
    const isModalityAnswered = beforeData &&
        afterData &&
        (0, log_1.logIsModalityChoiceLog)(afterData) &&
        !!afterData.data.respondedAt &&
        !((0, log_1.logIsModalityChoiceLog)(beforeData) && beforeData.data.respondedAt) &&
        (["chosen", "stepped"].includes((_c = afterData.data.outcome) !== null && _c !== void 0 ? _c : "") ||
            (afterData.data.outcome === "later" && (session === null || session === void 0 ? void 0 : session.type) === "onboarding"));
    const isMergeBehaviorsResponseSelected = beforeData &&
        afterData &&
        (0, log_1.logIsMergeBehaviorsProposalLog)(afterData) &&
        !!afterData.data.selectedResponseText &&
        (0, fields_1.fieldChanged)(beforeData, afterData, "data.selectedResponseText");
    const isMaskBehaviorResponseSelected = beforeData &&
        afterData &&
        (0, log_1.logIsMaskBehaviorProposalLog)(afterData) &&
        !!afterData.data.selectedResponseText &&
        (0, fields_1.fieldChanged)(beforeData, afterData, "data.selectedResponseText");
    const isDebriefQuestionResponseSelected = beforeData &&
        afterData &&
        (0, log_1.logIsDebriefQuestionLog)(afterData) &&
        !!afterData.data.selectedResponseText &&
        (0, fields_1.fieldChanged)(beforeData, afterData, "data.selectedResponseText");
    const isImpulseStartedDuringOnboarding = !beforeData &&
        afterData &&
        (0, log_1.logIsImpulseStartedLog)(afterData) &&
        session &&
        (0, schemas_1.sessionIsOnboardingSession)(session);
    // The user pressed the impulse button again while a recent impulse session
    // was reused. The latest log is almost always assistant output at that
    // point, so this must bypass the "latest is assistant" guard or the
    // response is silently swallowed. (Even a contextless re-press gets a
    // response — the repress payload message steers the model to gently
    // re-engage rather than pretend it has a plan or tactics to point at.)
    const isImpulseRepress = !beforeData &&
        afterData &&
        (0, log_1.logIsImpulseStartedLog)(afterData) &&
        afterData.data.repress === true &&
        !!session &&
        (0, schemas_1.sessionIsImpulseSession)(session);
    const latestIsAssistantOutput = latestSessionLog &&
        ((0, log_1.logIsAssistantMessageLog)(latestSessionLog) ||
            (0, log_1.logIsToolCallLog)(latestSessionLog) ||
            ((0, log_1.logIsTacticLog)(latestSessionLog) &&
                !latestSessionLog.data.completed));
    if (!isMetricRating &&
        !isDebriefOutcomeResolved &&
        !isDayTotalsDiscussRequested &&
        !isDayTotalsConfirmed &&
        !isSetupModeTextChoice &&
        !isShortcutSetupTextChoice &&
        !isTacticCompleted &&
        !isGoalChangeResponded &&
        !isChangeStageResponded &&
        !isStrategyCardResponded &&
        !isResumeRemindersResponded &&
        !isModalityAnswered &&
        !isMergeBehaviorsResponseSelected &&
        !isMaskBehaviorResponseSelected &&
        !isDebriefQuestionResponseSelected &&
        !isImpulseStartedDuringOnboarding &&
        !isImpulseRepress &&
        !isSessionBehaviorsChanged &&
        latestIsAssistantOutput) {
        console.log("Latest log is assistant output. Not responding with AI.");
        return false;
    }
    // A structured debrief question was posted (quick-tap chips) and is still
    // unanswered — it is the latest log in the session. It stands on its own; any
    // AI free-text reply layered on top of it hides the chips in the UI. This
    // blocks the redundant reply that arises when a tracked behavior auto-posts
    // the question and, a beat later, the user taps "Discuss" on the card (which
    // flips shouldZaraRespond → true on the behavior log). Answering the question
    // sets `selectedResponseText` (no longer "unanswered") and produces a newer
    // log, so the deferred reply still fires then via isDebriefQuestionResponseSelected.
    const latestIsUnansweredDebriefQuestion = !!latestSessionLog &&
        (0, log_1.logIsDebriefQuestionLog)(latestSessionLog) &&
        !latestSessionLog.data.selectedResponseText;
    if (latestIsUnansweredDebriefQuestion) {
        console.log("Latest log is an unanswered debrief question. Not responding with AI.");
        return false;
    }
    const isCreating = !beforeData && afterData;
    const isUpdating = beforeData && afterData;
    const isNotDeleting = !!afterData;
    // Spoken turns are persisted as message logs by the voice agent while the
    // call is live. The voice agent is already answering them; a text reply here
    // would put a second coach in the same conversation. Mechanical check on the
    // log itself, not on session state, so a late-arriving turn after hangup is
    // equally silent.
    if (isCreating && (0, log_1.logIsVoiceTurn)(afterData)) {
        console.log("Voice call turn. Not responding with AI.");
        return false;
    }
    // Case: New message logs (creation event, no before data)
    if (isCreating && (0, log_1.logIsUserMessageLog)(afterData)) {
        console.log("New message log. Responding with AI.");
        return true;
    }
    // Case: Weekly strategy proposal responded to (accept/decline tapped)
    if (isStrategyCardResponded) {
        console.log("Strategy proposal card responded to. Responding with AI.");
        return true;
    }
    // Case: Proposed goal change responded to (accept/decline card tapped)
    if (isGoalChangeResponded) {
        console.log("Goal change proposal responded to. Responding with AI.");
        return true;
    }
    if (isChangeStageResponded) {
        console.log("Change stage proposal responded to. Responding with AI.");
        return true;
    }
    // Case: Resume-reminders card responded to (yes/not now tapped)
    if (isModalityAnswered) {
        console.log("Modality card answered. Responding with AI.");
        return true;
    }
    if (isResumeRemindersResponded) {
        console.log("Resume reminders card responded to. Responding with AI.");
        return true;
    }
    // Case: Tags updated from UI — user set/changed session tags manually
    if (isTagsUpdated) {
        console.log("Tags updated from UI. Responding with AI.");
        return true;
    }
    // Case: A plan was completed (plansLog gains completedAt on a plan entry)
    if (isNotDeleting &&
        (0, log_1.logIsPlansLog)(afterData) &&
        (0, fields_1.fieldChanged)(beforeData, afterData, "data.plans") &&
        hasNewlyCompletedPlan(beforeData, afterData)) {
        console.log("Plan was completed. Responding with AI.");
        return true;
    }
    // Case: Impulse can respond when the user logs a behavior with value=0 (resisted)
    if (isCreating &&
        (0, log_1.logIsBehaviorLog)(afterData) &&
        afterData.data.value === 0 &&
        afterData.shouldZaraRespond !== false) {
        console.log("User logged a behavior with value=0. Responding with AI.");
        return true;
    }
    // Case: A trigger plan is added to the session.
    // `shouldZaraRespond: false` opts a writer out — background writers (the
    // impulse assessor) match plans alongside a turn the assistant is already
    // taking, and a second turn for one user message is the double-invocation
    // class that has the model acting on state it never saw.
    if (isCreating &&
        (0, log_1.logIsPlansLog)(afterData) &&
        afterData.shouldZaraRespond !== false &&
        ((_d = afterData.data.plans[0]) === null || _d === void 0 ? void 0 : _d.plan.type) === "trigger") {
        console.log("Trigger plan was added. Responding with AI.");
        return true;
    }
    // Case: User selected "something else" in trigger selection
    if (isUpdating &&
        (0, log_1.logIsTriggerSelectionLog)(afterData) &&
        (0, fields_1.fieldChanged)(beforeData, afterData, "data.selectedTriggerId") &&
        afterData.data.selectedTriggerId === null) {
        console.log('Trigger selection "something else" selected. Responding with AI.');
        return true;
    }
    // Case: Widget setup log with changed response field
    if (isNotDeleting && (0, log_1.logIsWidgetSetupLog)(afterData)) {
        console.log("Widget setup log with changed response field. Responding with AI.");
        return true;
    }
    // Case: Setup mode text choice was made
    if (isSetupModeTextChoice) {
        console.log("Setup mode text choice made. Responding with AI.");
        return true;
    }
    // Case: Shortcut setup intro — user chose text instructions
    if (isShortcutSetupTextChoice) {
        console.log("Shortcut setup text choice made. Responding with AI.");
        return true;
    }
    // Case: impulse_started during onboarding — user tested their shortcut
    if (isImpulseStartedDuringOnboarding) {
        console.log("Impulse started during onboarding. Responding with AI.");
        return true;
    }
    // Case: impulse button re-pressed while an existing session was reused —
    // the urge is back (or never left), so the AI should re-engage.
    if (isImpulseRepress) {
        console.log("Impulse button re-pressed. Responding with AI.");
        return true;
    }
    // Case: Debrief urge outcome was resolved (resisted/still_there)
    if (isDebriefOutcomeResolved) {
        console.log("Debrief urge outcome resolved. Responding with AI.");
        return true;
    }
    // Case: A behavior log was explicitly marked for the assistant to respond, or has debrief system prompt set
    if (isNotDeleting && (0, log_1.logIsBehaviorLog)(afterData)) {
        // Respond if shouldZaraRespond was set
        if ((0, fields_1.fieldChanged)(beforeData, afterData, "shouldZaraRespond") &&
            afterData.shouldZaraRespond) {
            console.log("Behavior log was explicitly marked for the assistant to respond. Responding with AI.");
            return true;
        }
    }
    // Case: A metric log was explicitly marked for the assistant to respond (e.g. feeling discussion requested)
    if (isNotDeleting && (0, log_1.logIsMetricLog)(afterData)) {
        if ((0, fields_1.fieldChanged)(beforeData, afterData, "shouldZaraRespond") &&
            afterData.shouldZaraRespond) {
            console.log("Metric log marked for the assistant to respond. Responding with AI.");
            return true;
        }
    }
    // Case: A plansLog was updated with completedAt for a timePlan session
    if (isNotDeleting &&
        (0, log_1.logIsPlansLog)(afterData) &&
        session &&
        (0, schemas_1.sessionIsTimePlanSession)(session) &&
        isTimePlanFullyCompleted(session, afterData)) {
        console.log("Time plan was fully completed. Responding with AI.");
        return true;
    }
    // Case: Day totals confirmed — the day_totals_prompt log is updated with confirmedAt.
    // Trigger experiment reflection. Only respond if within the recap deadline (10am next day).
    if (isDayTotalsConfirmed && (0, log_1.logIsDayTotalsPromptLog)(afterData)) {
        // Confirmed in another conversation, which is the one that answers.
        if (afterData.data.confirmedInSessionId)
            return false;
        const dateStr = afterData.data.targetDateString;
        // testNowMs (session tests only) pins "now" to the scenario's own clock, the
        // same way the recap system prompt does — a scenario seeded on a past recap
        // day is "today" from its own point of view. Only the scenario runner ever
        // writes it, so production keeps real wall-clock behavior.
        const now = new Date((_e = session === null || session === void 0 ? void 0 : session.testNowMs) !== null && _e !== void 0 ? _e : (0, clock_1.nowMs)());
        const todayStr = timezone
            ? (0, dates_1.getDateString)(now, timezone)
            : `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
        if (dateStr === todayStr) {
            console.log("Day totals confirmed for today. Responding with AI.");
            return true;
        }
        if (dateStr < todayStr) {
            // Past day: check if within recap deadline (midnight at end of day after target, in user's timezone).
            const deadline = (0, dates_1.getRecapDeadline)(dateStr, timezone);
            if (now < deadline) {
                console.log("Day totals confirmed within recap deadline. Responding with AI.");
                return true;
            }
            console.log("Day totals confirmed past recap deadline. Not responding with AI.");
            return false;
        }
        // Future date — shouldn't happen, but don't respond
        console.log("Day totals confirmed for future date. Not responding with AI.");
        return false;
    }
    // Case: Late recap discussion requested — user tapped "Discuss" on a late-recapped day
    if (isUpdating &&
        afterData &&
        (0, log_1.logIsDayTotalsPromptLog)(afterData) &&
        afterData.data.discussRequestedAt &&
        (!beforeData ||
            !(0, log_1.logIsDayTotalsPromptLog)(beforeData) ||
            !beforeData.data.discussRequestedAt)) {
        console.log("Late recap discussion requested. Responding with AI.");
        return true;
    }
    // Case: Metric log was rated (value changed from null to a number)
    if (isUpdating &&
        (0, log_1.logIsMetricLog)(afterData) &&
        afterData.data.value !== null &&
        (!beforeData ||
            !(0, log_1.logIsMetricLog)(beforeData) ||
            beforeData.data.value === null)) {
        console.log("Metric log was rated. Responding with AI.");
        return true;
    }
    // Case: Tactic log was completed — user finished a suggested tactic
    if (isTacticCompleted) {
        console.log("Tactic was completed. Responding with AI.");
        return true;
    }
    if (isMergeBehaviorsResponseSelected) {
        console.log("Merge behaviors response selected. Responding with AI.");
        return true;
    }
    if (isMaskBehaviorResponseSelected) {
        console.log("Mask behavior response selected. Responding with AI.");
        return true;
    }
    if (isDebriefQuestionResponseSelected) {
        console.log("Debrief question response selected. Responding with AI.");
        return true;
    }
    // Case: Tactic review completed — user finished reviewing tactics in the recap
    if (isUpdating &&
        afterData &&
        (0, log_1.logIsTacticReviewLog)(afterData) &&
        afterData.data.completedAt &&
        (!beforeData ||
            !(0, log_1.logIsTacticReviewLog)(beforeData) ||
            !beforeData.data.completedAt)) {
        console.log("Tactic review completed. Responding with AI.");
        return true;
    }
    console.log("No conditions met. Not responding with AI.");
    return false;
}
