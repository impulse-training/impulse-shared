"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logIsRecapTimePreferenceLog = exports.isValidMetricLog = exports.logIsMetricLog = exports.isValidHumanSupportEscalationLog = exports.logIsHumanSupportEscalationLog = exports.isValidResumeRecapRemindersCtaLog = exports.logIsResumeRecapRemindersCtaLog = exports.isValidEnableNotificationsCtaLog = exports.logIsEnableNotificationsCtaLog = exports.isValidSupportGroupDaySummaryLog = exports.logIsSupportGroupDaySummaryLog = exports.isValidBreathingLog = exports.logIsBreathingLog = exports.isValidLinkLog = exports.logIsLinkLog = exports.isValidSummaryLog = exports.logIsSummaryLog = exports.isValidPlansLog = exports.logIsPlansLog = exports.isValidUserMessageLog = exports.logIsVoiceTurn = exports.logIsUserMessageLog = exports.tacticChoiceIsOpen = exports.isValidTacticChoiceLog = exports.logIsTacticChoiceLog = exports.isValidTacticLog = exports.logIsTacticLog = exports.isValidWidgetSetupLog = exports.logIsWidgetSetupLog = exports.isValidToolCallLog = exports.logIsToolCallLog = exports.isValidCallLog = exports.logIsCallLog = exports.isValidBehaviorLog = exports.logIsBehaviorLog = exports.isValidSharedMomentLog = exports.logIsSharedMomentLog = exports.isValidNotifySupportGroupLog = exports.logIsNotifySupportGroupLog = exports.isValidSystemMessageLog = exports.logIsSystemMessageLog = exports.isValidAssistantMessageLog = exports.logIsAssistantMessageLog = exports.isValidVoiceOfferLog = exports.logIsVoiceOfferLog = exports.isValidScheduledCheckInLog = exports.logIsScheduledCheckInLog = exports.logSchema = exports.logTypes = exports.logSchemas = void 0;
exports.logIsRingAvailabilityLog = exports.logIsRingOfferLog = exports.logIsModalityChoiceLog = exports.logIsPlanHistoryEntryLog = exports.logIsDebriefQuestionLog = exports.logIsCoachBookingPromptLog = exports.logIsTacticSuggestionsLog = exports.logIsShortcutSetupIntroLog = exports.logIsBehaviorLogProposalLog = exports.logIsMaskBehaviorProposalLog = exports.logIsMergeBehaviorsProposalLog = exports.logIsPhotoLog = exports.logIsImageLog = exports.logIsRecoveryKeyLog = exports.logIsCrisisResourceLog = exports.logIsTagsUpdatedLog = exports.logIsProposedStrategyModificationLog = exports.logIsSetupModeChoiceLog = exports.isValidTacticReviewLog = exports.logIsTacticReviewLog = exports.isValidTriggerSelectionLog = exports.logIsTriggerSelectionLog = exports.isValidRequestPermissionsLog = exports.logIsRequestPermissionsLog = exports.isValidImpulseStartedLog = exports.logIsImpulseStartedLog = exports.logIsProposedChangeStageLog = exports.logIsStrategyProposalLog = exports.isValidProposedGoalChangeLog = exports.logIsProposedGoalChangeLog = exports.isValidWeekOverviewLog = exports.logIsWeekOverviewLog = exports.isValidDayTotalsPromptLog = exports.logIsDayTotalsPromptLog = exports.isValidRecapTimePreferenceLog = void 0;
const zod_1 = require("zod");
const behaviorLog_1 = require("./behaviorLog");
const breathingLog_1 = require("./breathingLog");
const callLog_1 = require("./callLog");
const enableNotificationsCtaLog_1 = require("./enableNotificationsCtaLog");
const humanSupportEscalationLog_1 = require("./humanSupportEscalationLog");
const resumeRecapRemindersCtaLog_1 = require("./resumeRecapRemindersCtaLog");
const linkLog_1 = require("./linkLog");
const impulseStartedLog_1 = require("./impulseStartedLog");
const proposedExperimentLog_1 = require("./proposedExperimentLog");
const proposedStrategyModificationLog_1 = require("./proposedStrategyModificationLog");
const messageLog_1 = require("./messageLog");
const notifySupportGroupLog_1 = require("./notifySupportGroupLog");
const plansLog_1 = require("./plansLog");
const sharedMomentLog_1 = require("./sharedMomentLog");
const summaryLog_1 = require("./summaryLog");
const supportGroupDaySummaryLog_1 = require("./supportGroupDaySummaryLog");
const tacticLog_1 = require("./tacticLog");
const tacticChoiceLog_1 = require("./tacticChoiceLog");
const toolCallLog_1 = require("./toolCallLog");
const videoLog_1 = require("./videoLog");
const metricLog_1 = require("./metricLog");
const recapTimePreferenceLog_1 = require("./recapTimePreferenceLog");
const dayTotalsPromptLog_1 = require("./dayTotalsPromptLog");
const strategyCheckinLog_1 = require("./strategyCheckinLog");
const strategyOfferLog_1 = require("./strategyOfferLog");
const trialVerdictLog_1 = require("./trialVerdictLog");
const weekOverviewLog_1 = require("./weekOverviewLog");
const proposedGoalChangeLog_1 = require("./proposedGoalChangeLog");
const strategyProposalLog_1 = require("./strategyProposalLog");
const proposedChangeStageLog_1 = require("./proposedChangeStageLog");
const triggerSelectionLog_1 = require("./triggerSelectionLog");
const widgetSetupLog_1 = require("./widgetSetupLog");
const requestPermissionsLog_1 = require("./requestPermissionsLog");
const tacticReviewLog_1 = require("./tacticReviewLog");
const setupModeChoiceLog_1 = require("./setupModeChoiceLog");
const tagsUpdatedLog_1 = require("./tagsUpdatedLog");
const crisisResourceLog_1 = require("./crisisResourceLog");
const recoveryKeyLog_1 = require("./recoveryKeyLog");
const imageLog_1 = require("./imageLog");
const photoLog_1 = require("./photoLog");
const mergeBehaviorsProposalLog_1 = require("./mergeBehaviorsProposalLog");
const maskBehaviorProposalLog_1 = require("./maskBehaviorProposalLog");
const behaviorLogProposalLog_1 = require("./behaviorLogProposalLog");
const shortcutSetupIntroLog_1 = require("./shortcutSetupIntroLog");
const ringOfferLog_1 = require("./ringOfferLog");
const modalityChoiceLog_1 = require("./modalityChoiceLog");
const ringAvailabilityLog_1 = require("./ringAvailabilityLog");
const tacticSuggestionsLog_1 = require("./tacticSuggestionsLog");
const coachBookingPromptLog_1 = require("./coachBookingPromptLog");
const debriefQuestionLog_1 = require("./debriefQuestionLog");
const planHistoryEntryLog_1 = require("./planHistoryEntryLog");
const closingReflectionLog_1 = require("./closingReflectionLog");
const protectNextWindowOutcomeLog_1 = require("./protectNextWindowOutcomeLog");
const voiceOfferLog_1 = require("./voiceOfferLog");
const scheduledCheckInLog_1 = require("./scheduledCheckInLog");
exports.logSchemas = {
    user: messageLog_1.userMessageLogSchema,
    assistant_message: messageLog_1.assistantMessageLogSchema,
    system_message: messageLog_1.systemMessageLogSchema,
    call: callLog_1.callLogSchema,
    tool_call: toolCallLog_1.toolCallLogSchema,
    tactic: tacticLog_1.tacticLogSchema,
    tactic_viewed: tacticLog_1.tacticLogSchema,
    tactic_choice: tacticChoiceLog_1.tacticChoiceLogSchema,
    behavior: behaviorLog_1.behaviorLogSchema,
    breathing: breathingLog_1.breathingLogSchema,
    plans: plansLog_1.plansLogSchema,
    summary: summaryLog_1.summaryLogSchema,
    widget_setup: widgetSetupLog_1.widgetSetupLogSchema,
    link: linkLog_1.linkLogSchema,
    notify_support_group: notifySupportGroupLog_1.notifySupportGroupLogSchema,
    video: videoLog_1.videoLogSchema,
    shared_moment: sharedMomentLog_1.sharedMomentLogSchema,
    support_group_day_summary: supportGroupDaySummaryLog_1.supportGroupDaySummaryLogSchema,
    enable_notifications_cta: enableNotificationsCtaLog_1.enableNotificationsCtaLogSchema,
    resume_recap_reminders_cta: resumeRecapRemindersCtaLog_1.resumeRecapRemindersCtaLogSchema,
    human_support_escalation: humanSupportEscalationLog_1.humanSupportEscalationLogSchema,
    proposed_experiment: proposedExperimentLog_1.proposedExperimentLogSchema,
    proposed_strategy_modification: proposedStrategyModificationLog_1.proposedStrategyModificationLogSchema,
    impulse_started: impulseStartedLog_1.impulseStartedLogSchema,
    metric: metricLog_1.metricLogSchema,
    recap_time_preference: recapTimePreferenceLog_1.recapTimePreferenceLogSchema,
    day_totals_prompt: dayTotalsPromptLog_1.dayTotalsPromptLogSchema,
    strategy_checkin: strategyCheckinLog_1.strategyCheckinLogSchema,
    strategy_offer: strategyOfferLog_1.strategyOfferLogSchema,
    trial_verdict: trialVerdictLog_1.trialVerdictLogSchema,
    week_overview: weekOverviewLog_1.weekOverviewLogSchema,
    proposed_goal_change: proposedGoalChangeLog_1.proposedGoalChangeLogSchema,
    strategy_proposal: strategyProposalLog_1.strategyProposalLogSchema,
    proposed_change_stage: proposedChangeStageLog_1.proposedChangeStageLogSchema,
    trigger_selection: triggerSelectionLog_1.triggerSelectionLogSchema,
    request_permissions: requestPermissionsLog_1.requestPermissionsLogSchema,
    tactic_review: tacticReviewLog_1.tacticReviewLogSchema,
    setup_mode_choice: setupModeChoiceLog_1.setupModeChoiceLogSchema,
    tags_updated: tagsUpdatedLog_1.tagsUpdatedLogSchema,
    crisis_resource: crisisResourceLog_1.crisisResourceLogSchema,
    recovery_key: recoveryKeyLog_1.recoveryKeyLogSchema,
    image: imageLog_1.imageLogSchema,
    photo: photoLog_1.photoLogSchema,
    merge_behaviors_proposal: mergeBehaviorsProposalLog_1.mergeBehaviorsProposalLogSchema,
    mask_behavior_proposal: maskBehaviorProposalLog_1.maskBehaviorProposalLogSchema,
    behavior_log_proposal: behaviorLogProposalLog_1.behaviorLogProposalLogSchema,
    shortcut_setup_intro: shortcutSetupIntroLog_1.shortcutSetupIntroLogSchema,
    ring_offer: ringOfferLog_1.ringOfferLogSchema,
    modality_choice: modalityChoiceLog_1.modalityChoiceLogSchema,
    ring_availability: ringAvailabilityLog_1.ringAvailabilityLogSchema,
    tactic_suggestions: tacticSuggestionsLog_1.tacticSuggestionsLogSchema,
    coach_booking_prompt: coachBookingPromptLog_1.coachBookingPromptLogSchema,
    debrief_question: debriefQuestionLog_1.debriefQuestionLogSchema,
    plan_history_entry: planHistoryEntryLog_1.planHistoryEntryLogSchema,
    closing_reflection: closingReflectionLog_1.closingReflectionLogSchema,
    protect_next_window_outcome: protectNextWindowOutcomeLog_1.protectNextWindowOutcomeLogSchema,
    voice_offer: voiceOfferLog_1.voiceOfferLogSchema,
    scheduled_check_in: scheduledCheckInLog_1.scheduledCheckInLogSchema,
};
exports.logTypes = Object.keys(exports.logSchemas);
__exportStar(require("./behaviorLog"), exports);
__exportStar(require("./breathingLog"), exports);
__exportStar(require("./callLog"), exports);
__exportStar(require("./enableNotificationsCtaLog"), exports);
__exportStar(require("./resumeRecapRemindersCtaLog"), exports);
__exportStar(require("./humanSupportEscalationLog"), exports);
__exportStar(require("./linkLog"), exports);
__exportStar(require("./messageLog"), exports);
__exportStar(require("./notifySupportGroupLog"), exports);
__exportStar(require("./plansLog"), exports);
__exportStar(require("./sharedMomentLog"), exports);
__exportStar(require("./tourStep"), exports);
__exportStar(require("./summaryLog"), exports);
__exportStar(require("./supportGroupDaySummaryLog"), exports);
__exportStar(require("./tacticLog"), exports);
__exportStar(require("./tacticChoiceLog"), exports);
__exportStar(require("./toolCallLog"), exports);
__exportStar(require("./videoLog"), exports);
__exportStar(require("./widgetSetupLog"), exports);
__exportStar(require("./proposedExperimentLog"), exports);
__exportStar(require("./proposedStrategyModificationLog"), exports);
__exportStar(require("./impulseStartedLog"), exports);
__exportStar(require("./metricLog"), exports);
__exportStar(require("./recapTimePreferenceLog"), exports);
__exportStar(require("./dayTotalsPromptLog"), exports);
__exportStar(require("./strategyCheckinLog"), exports);
__exportStar(require("./strategyOfferLog"), exports);
__exportStar(require("./trialVerdictLog"), exports);
__exportStar(require("./weekOverviewLog"), exports);
__exportStar(require("./proposedGoalChangeLog"), exports);
__exportStar(require("./strategyProposalLog"), exports);
__exportStar(require("./proposedChangeStageLog"), exports);
__exportStar(require("./triggerSelectionLog"), exports);
__exportStar(require("./requestPermissionsLog"), exports);
__exportStar(require("./tacticReviewLog"), exports);
__exportStar(require("./setupModeChoiceLog"), exports);
__exportStar(require("./tagsUpdatedLog"), exports);
__exportStar(require("./crisisResourceLog"), exports);
__exportStar(require("./recoveryKeyLog"), exports);
__exportStar(require("./imageLog"), exports);
__exportStar(require("./photoLog"), exports);
__exportStar(require("./mergeBehaviorsProposalLog"), exports);
__exportStar(require("./maskBehaviorProposalLog"), exports);
__exportStar(require("./behaviorLogProposalLog"), exports);
__exportStar(require("./shortcutSetupIntroLog"), exports);
__exportStar(require("./ringOfferLog"), exports);
__exportStar(require("./modalityChoiceLog"), exports);
__exportStar(require("./ringAvailabilityLog"), exports);
__exportStar(require("./tacticSuggestionsLog"), exports);
__exportStar(require("./coachBookingPromptLog"), exports);
__exportStar(require("./debriefQuestionLog"), exports);
__exportStar(require("./planHistoryEntryLog"), exports);
__exportStar(require("./closingReflectionLog"), exports);
__exportStar(require("./protectNextWindowOutcomeLog"), exports);
__exportStar(require("./voiceOfferLog"), exports);
__exportStar(require("./scheduledCheckInLog"), exports);
// Discriminated union schema across all log variants
exports.logSchema = zod_1.z.discriminatedUnion("type", [
    messageLog_1.userMessageLogSchema,
    messageLog_1.assistantMessageLogSchema,
    messageLog_1.systemMessageLogSchema,
    callLog_1.callLogSchema,
    toolCallLog_1.toolCallLogSchema,
    tacticLog_1.tacticLogSchema,
    tacticChoiceLog_1.tacticChoiceLogSchema,
    behaviorLog_1.behaviorLogSchema,
    breathingLog_1.breathingLogSchema,
    plansLog_1.plansLogSchema,
    summaryLog_1.summaryLogSchema,
    widgetSetupLog_1.widgetSetupLogSchema,
    linkLog_1.linkLogSchema,
    notifySupportGroupLog_1.notifySupportGroupLogSchema,
    sharedMomentLog_1.sharedMomentLogSchema,
    videoLog_1.videoLogSchema,
    supportGroupDaySummaryLog_1.supportGroupDaySummaryLogSchema,
    enableNotificationsCtaLog_1.enableNotificationsCtaLogSchema,
    resumeRecapRemindersCtaLog_1.resumeRecapRemindersCtaLogSchema,
    humanSupportEscalationLog_1.humanSupportEscalationLogSchema,
    proposedExperimentLog_1.proposedExperimentLogSchema,
    proposedStrategyModificationLog_1.proposedStrategyModificationLogSchema,
    impulseStartedLog_1.impulseStartedLogSchema,
    metricLog_1.metricLogSchema,
    recapTimePreferenceLog_1.recapTimePreferenceLogSchema,
    dayTotalsPromptLog_1.dayTotalsPromptLogSchema,
    strategyCheckinLog_1.strategyCheckinLogSchema,
    strategyOfferLog_1.strategyOfferLogSchema,
    trialVerdictLog_1.trialVerdictLogSchema,
    weekOverviewLog_1.weekOverviewLogSchema,
    proposedGoalChangeLog_1.proposedGoalChangeLogSchema,
    strategyProposalLog_1.strategyProposalLogSchema,
    proposedChangeStageLog_1.proposedChangeStageLogSchema,
    triggerSelectionLog_1.triggerSelectionLogSchema,
    requestPermissionsLog_1.requestPermissionsLogSchema,
    tacticReviewLog_1.tacticReviewLogSchema,
    tagsUpdatedLog_1.tagsUpdatedLogSchema,
    crisisResourceLog_1.crisisResourceLogSchema,
    recoveryKeyLog_1.recoveryKeyLogSchema,
    imageLog_1.imageLogSchema,
    photoLog_1.photoLogSchema,
    mergeBehaviorsProposalLog_1.mergeBehaviorsProposalLogSchema,
    maskBehaviorProposalLog_1.maskBehaviorProposalLogSchema,
    behaviorLogProposalLog_1.behaviorLogProposalLogSchema,
    shortcutSetupIntroLog_1.shortcutSetupIntroLogSchema,
    ringOfferLog_1.ringOfferLogSchema,
    modalityChoiceLog_1.modalityChoiceLogSchema,
    ringAvailabilityLog_1.ringAvailabilityLogSchema,
    tacticSuggestionsLog_1.tacticSuggestionsLogSchema,
    coachBookingPromptLog_1.coachBookingPromptLogSchema,
    debriefQuestionLog_1.debriefQuestionLogSchema,
    planHistoryEntryLog_1.planHistoryEntryLogSchema,
    closingReflectionLog_1.closingReflectionLogSchema,
    protectNextWindowOutcomeLog_1.protectNextWindowOutcomeLogSchema,
    voiceOfferLog_1.voiceOfferLogSchema,
    scheduledCheckInLog_1.scheduledCheckInLogSchema,
]);
// Export log type guards
const logIsScheduledCheckInLog = (value) => value.type === "scheduled_check_in";
exports.logIsScheduledCheckInLog = logIsScheduledCheckInLog;
const isValidScheduledCheckInLog = (value) => {
    return scheduledCheckInLog_1.scheduledCheckInLogSchema.safeParse(value).success;
};
exports.isValidScheduledCheckInLog = isValidScheduledCheckInLog;
const logIsVoiceOfferLog = (value) => value.type === "voice_offer";
exports.logIsVoiceOfferLog = logIsVoiceOfferLog;
const isValidVoiceOfferLog = (value) => {
    return voiceOfferLog_1.voiceOfferLogSchema.safeParse(value).success;
};
exports.isValidVoiceOfferLog = isValidVoiceOfferLog;
const logIsAssistantMessageLog = (value) => value.type === "assistant_message";
exports.logIsAssistantMessageLog = logIsAssistantMessageLog;
const isValidAssistantMessageLog = (value) => {
    return messageLog_1.assistantMessageLogSchema.safeParse(value).success;
};
exports.isValidAssistantMessageLog = isValidAssistantMessageLog;
const logIsSystemMessageLog = (value) => value.type === "system_message";
exports.logIsSystemMessageLog = logIsSystemMessageLog;
const isValidSystemMessageLog = (value) => {
    return messageLog_1.systemMessageLogSchema.safeParse(value).success;
};
exports.isValidSystemMessageLog = isValidSystemMessageLog;
const logIsNotifySupportGroupLog = (value) => value.type === "notify_support_group";
exports.logIsNotifySupportGroupLog = logIsNotifySupportGroupLog;
const isValidNotifySupportGroupLog = (value) => {
    return notifySupportGroupLog_1.notifySupportGroupLogSchema.safeParse(value).success;
};
exports.isValidNotifySupportGroupLog = isValidNotifySupportGroupLog;
const logIsSharedMomentLog = (value) => value.type === "shared_moment";
exports.logIsSharedMomentLog = logIsSharedMomentLog;
const isValidSharedMomentLog = (value) => {
    return sharedMomentLog_1.sharedMomentLogSchema.safeParse(value).success;
};
exports.isValidSharedMomentLog = isValidSharedMomentLog;
const logIsBehaviorLog = (value) => value.type === "behavior";
exports.logIsBehaviorLog = logIsBehaviorLog;
const isValidBehaviorLog = (value) => {
    return behaviorLog_1.behaviorLogSchema.safeParse(value).success;
};
exports.isValidBehaviorLog = isValidBehaviorLog;
const logIsCallLog = (value) => value.type === "call";
exports.logIsCallLog = logIsCallLog;
const isValidCallLog = (value) => {
    return callLog_1.callLogSchema.safeParse(value).success;
};
exports.isValidCallLog = isValidCallLog;
const logIsToolCallLog = (value) => value.type === "tool_call";
exports.logIsToolCallLog = logIsToolCallLog;
const isValidToolCallLog = (value) => {
    return toolCallLog_1.toolCallLogSchema.safeParse(value).success;
};
exports.isValidToolCallLog = isValidToolCallLog;
const logIsWidgetSetupLog = (value) => value.type === "widget_setup";
exports.logIsWidgetSetupLog = logIsWidgetSetupLog;
const isValidWidgetSetupLog = (value) => {
    return widgetSetupLog_1.widgetSetupLogSchema.safeParse(value).success;
};
exports.isValidWidgetSetupLog = isValidWidgetSetupLog;
const logIsTacticLog = (value) => value.type === "tactic";
exports.logIsTacticLog = logIsTacticLog;
const isValidTacticLog = (value) => {
    return tacticLog_1.tacticLogSchema.safeParse(value).success;
};
exports.isValidTacticLog = isValidTacticLog;
const logIsTacticChoiceLog = (value) => value.type === "tactic_choice";
exports.logIsTacticChoiceLog = logIsTacticChoiceLog;
const isValidTacticChoiceLog = (value) => {
    return tacticChoiceLog_1.tacticChoiceLogSchema.safeParse(value).success;
};
exports.isValidTacticChoiceLog = isValidTacticChoiceLog;
/** A choice the user has not answered yet: still the live offer on screen. */
const tacticChoiceIsOpen = (log) => !log.data.chosenTacticId && !log.data.declinedBoth;
exports.tacticChoiceIsOpen = tacticChoiceIsOpen;
const logIsUserMessageLog = (value) => value.type === "user_message";
exports.logIsUserMessageLog = logIsUserMessageLog;
/** A user/assistant message that was spoken on a voice call, not typed. */
const logIsVoiceTurn = (value) => {
    var _a;
    return (value.type === "user_message" || value.type === "assistant_message") &&
        !!((_a = value.voice) === null || _a === void 0 ? void 0 : _a.callLogId);
};
exports.logIsVoiceTurn = logIsVoiceTurn;
const isValidUserMessageLog = (value) => {
    return messageLog_1.userMessageLogSchema.safeParse(value).success;
};
exports.isValidUserMessageLog = isValidUserMessageLog;
const logIsPlansLog = (value) => value.type === "plans";
exports.logIsPlansLog = logIsPlansLog;
const isValidPlansLog = (value) => {
    return plansLog_1.plansLogSchema.safeParse(value).success;
};
exports.isValidPlansLog = isValidPlansLog;
const logIsSummaryLog = (value) => value.type === "summary";
exports.logIsSummaryLog = logIsSummaryLog;
const isValidSummaryLog = (value) => {
    return summaryLog_1.summaryLogSchema.safeParse(value).success;
};
exports.isValidSummaryLog = isValidSummaryLog;
const logIsLinkLog = (value) => value.type === "link";
exports.logIsLinkLog = logIsLinkLog;
const isValidLinkLog = (value) => {
    return linkLog_1.linkLogSchema.safeParse(value).success;
};
exports.isValidLinkLog = isValidLinkLog;
const logIsBreathingLog = (value) => value.type === "breathing";
exports.logIsBreathingLog = logIsBreathingLog;
const isValidBreathingLog = (value) => {
    return breathingLog_1.breathingLogSchema.safeParse(value).success;
};
exports.isValidBreathingLog = isValidBreathingLog;
const logIsSupportGroupDaySummaryLog = (value) => value.type === "support_group_day_summary";
exports.logIsSupportGroupDaySummaryLog = logIsSupportGroupDaySummaryLog;
const isValidSupportGroupDaySummaryLog = (value) => {
    return supportGroupDaySummaryLog_1.supportGroupDaySummaryLogSchema.safeParse(value).success;
};
exports.isValidSupportGroupDaySummaryLog = isValidSupportGroupDaySummaryLog;
const logIsEnableNotificationsCtaLog = (value) => value.type === "enable_notifications_cta";
exports.logIsEnableNotificationsCtaLog = logIsEnableNotificationsCtaLog;
const isValidEnableNotificationsCtaLog = (value) => {
    return enableNotificationsCtaLog_1.enableNotificationsCtaLogSchema.safeParse(value).success;
};
exports.isValidEnableNotificationsCtaLog = isValidEnableNotificationsCtaLog;
const logIsResumeRecapRemindersCtaLog = (value) => value.type === "resume_recap_reminders_cta";
exports.logIsResumeRecapRemindersCtaLog = logIsResumeRecapRemindersCtaLog;
const isValidResumeRecapRemindersCtaLog = (value) => {
    return resumeRecapRemindersCtaLog_1.resumeRecapRemindersCtaLogSchema.safeParse(value).success;
};
exports.isValidResumeRecapRemindersCtaLog = isValidResumeRecapRemindersCtaLog;
const logIsHumanSupportEscalationLog = (value) => value.type === "human_support_escalation";
exports.logIsHumanSupportEscalationLog = logIsHumanSupportEscalationLog;
const isValidHumanSupportEscalationLog = (value) => {
    return humanSupportEscalationLog_1.humanSupportEscalationLogSchema.safeParse(value).success;
};
exports.isValidHumanSupportEscalationLog = isValidHumanSupportEscalationLog;
const logIsMetricLog = (value) => value.type === "metric";
exports.logIsMetricLog = logIsMetricLog;
const isValidMetricLog = (value) => {
    return metricLog_1.metricLogSchema.safeParse(value).success;
};
exports.isValidMetricLog = isValidMetricLog;
const logIsRecapTimePreferenceLog = (value) => value.type === "recap_time_preference";
exports.logIsRecapTimePreferenceLog = logIsRecapTimePreferenceLog;
const isValidRecapTimePreferenceLog = (value) => {
    return recapTimePreferenceLog_1.recapTimePreferenceLogSchema.safeParse(value).success;
};
exports.isValidRecapTimePreferenceLog = isValidRecapTimePreferenceLog;
const logIsDayTotalsPromptLog = (value) => value.type === "day_totals_prompt";
exports.logIsDayTotalsPromptLog = logIsDayTotalsPromptLog;
const isValidDayTotalsPromptLog = (value) => {
    return dayTotalsPromptLog_1.dayTotalsPromptLogSchema.safeParse(value).success;
};
exports.isValidDayTotalsPromptLog = isValidDayTotalsPromptLog;
const logIsWeekOverviewLog = (value) => value.type === "week_overview";
exports.logIsWeekOverviewLog = logIsWeekOverviewLog;
const isValidWeekOverviewLog = (value) => {
    return weekOverviewLog_1.weekOverviewLogSchema.safeParse(value).success;
};
exports.isValidWeekOverviewLog = isValidWeekOverviewLog;
const logIsProposedGoalChangeLog = (value) => value.type === "proposed_goal_change";
exports.logIsProposedGoalChangeLog = logIsProposedGoalChangeLog;
const isValidProposedGoalChangeLog = (value) => {
    return proposedGoalChangeLog_1.proposedGoalChangeLogSchema.safeParse(value).success;
};
exports.isValidProposedGoalChangeLog = isValidProposedGoalChangeLog;
const logIsStrategyProposalLog = (value) => value.type === "strategy_proposal";
exports.logIsStrategyProposalLog = logIsStrategyProposalLog;
const logIsProposedChangeStageLog = (value) => value.type === "proposed_change_stage";
exports.logIsProposedChangeStageLog = logIsProposedChangeStageLog;
const logIsImpulseStartedLog = (value) => value.type === "impulse_started";
exports.logIsImpulseStartedLog = logIsImpulseStartedLog;
const isValidImpulseStartedLog = (value) => {
    return impulseStartedLog_1.impulseStartedLogSchema.safeParse(value).success;
};
exports.isValidImpulseStartedLog = isValidImpulseStartedLog;
const logIsRequestPermissionsLog = (value) => value.type === "request_permissions";
exports.logIsRequestPermissionsLog = logIsRequestPermissionsLog;
const isValidRequestPermissionsLog = (value) => {
    return requestPermissionsLog_1.requestPermissionsLogSchema.safeParse(value).success;
};
exports.isValidRequestPermissionsLog = isValidRequestPermissionsLog;
const logIsTriggerSelectionLog = (value) => value.type === "trigger_selection";
exports.logIsTriggerSelectionLog = logIsTriggerSelectionLog;
const isValidTriggerSelectionLog = (value) => {
    return triggerSelectionLog_1.triggerSelectionLogSchema.safeParse(value).success;
};
exports.isValidTriggerSelectionLog = isValidTriggerSelectionLog;
const logIsTacticReviewLog = (value) => value.type === "tactic_review";
exports.logIsTacticReviewLog = logIsTacticReviewLog;
const isValidTacticReviewLog = (value) => {
    return tacticReviewLog_1.tacticReviewLogSchema.safeParse(value).success;
};
exports.isValidTacticReviewLog = isValidTacticReviewLog;
const logIsSetupModeChoiceLog = (value) => value.type === "setup_mode_choice";
exports.logIsSetupModeChoiceLog = logIsSetupModeChoiceLog;
const logIsProposedStrategyModificationLog = (value) => value.type === "proposed_strategy_modification";
exports.logIsProposedStrategyModificationLog = logIsProposedStrategyModificationLog;
const logIsTagsUpdatedLog = (value) => value.type === "tags_updated";
exports.logIsTagsUpdatedLog = logIsTagsUpdatedLog;
const logIsCrisisResourceLog = (value) => value.type === "crisis_resource";
exports.logIsCrisisResourceLog = logIsCrisisResourceLog;
const logIsRecoveryKeyLog = (value) => value.type === "recovery_key";
exports.logIsRecoveryKeyLog = logIsRecoveryKeyLog;
const logIsImageLog = (value) => value.type === "image";
exports.logIsImageLog = logIsImageLog;
const logIsPhotoLog = (value) => value.type === "photo";
exports.logIsPhotoLog = logIsPhotoLog;
const logIsMergeBehaviorsProposalLog = (value) => value.type === "merge_behaviors_proposal";
exports.logIsMergeBehaviorsProposalLog = logIsMergeBehaviorsProposalLog;
const logIsMaskBehaviorProposalLog = (value) => value.type === "mask_behavior_proposal";
exports.logIsMaskBehaviorProposalLog = logIsMaskBehaviorProposalLog;
const logIsBehaviorLogProposalLog = (value) => value.type === "behavior_log_proposal";
exports.logIsBehaviorLogProposalLog = logIsBehaviorLogProposalLog;
const logIsShortcutSetupIntroLog = (value) => value.type === "shortcut_setup_intro";
exports.logIsShortcutSetupIntroLog = logIsShortcutSetupIntroLog;
const logIsTacticSuggestionsLog = (value) => value.type === "tactic_suggestions";
exports.logIsTacticSuggestionsLog = logIsTacticSuggestionsLog;
const logIsCoachBookingPromptLog = (value) => value.type === "coach_booking_prompt";
exports.logIsCoachBookingPromptLog = logIsCoachBookingPromptLog;
const logIsDebriefQuestionLog = (value) => value.type === "debrief_question";
exports.logIsDebriefQuestionLog = logIsDebriefQuestionLog;
const logIsPlanHistoryEntryLog = (value) => value.type === "plan_history_entry";
exports.logIsPlanHistoryEntryLog = logIsPlanHistoryEntryLog;
const logIsModalityChoiceLog = (value) => value.type === "modality_choice";
exports.logIsModalityChoiceLog = logIsModalityChoiceLog;
const logIsRingOfferLog = (value) => value.type === "ring_offer";
exports.logIsRingOfferLog = logIsRingOfferLog;
const logIsRingAvailabilityLog = (value) => value.type === "ring_availability";
exports.logIsRingAvailabilityLog = logIsRingAvailabilityLog;
