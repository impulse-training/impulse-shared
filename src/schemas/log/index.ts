import { z } from "zod";
import { BehaviorLog, behaviorLogSchema } from "./behaviorLog";
import { BreathingLog, breathingLogSchema } from "./breathingLog";
import { CallLog, callLogSchema } from "./callLog";
import {
  EnableNotificationsCtaLog,
  enableNotificationsCtaLogSchema,
} from "./enableNotificationsCtaLog";
import {
  HumanSupportEscalationLog,
  humanSupportEscalationLogSchema,
} from "./humanSupportEscalationLog";
import {
  ResumeRecapRemindersCtaLog,
  resumeRecapRemindersCtaLogSchema,
} from "./resumeRecapRemindersCtaLog";
import { LinkLog, linkLogSchema } from "./linkLog";
import {
  ImpulseStartedLog,
  impulseStartedLogSchema,
} from "./impulseStartedLog";
import {
  ProposedExperimentLog,
  proposedExperimentLogSchema,
} from "./proposedExperimentLog";
import {
  ProposedStrategyModificationLog,
  proposedStrategyModificationLogSchema,
} from "./proposedStrategyModificationLog";
import {
  AssistantMessageLog,
  assistantMessageLogSchema,
  MessageLog,
  SystemMessageLog,
  systemMessageLogSchema,
  UserMessageLog,
  userMessageLogSchema,
} from "./messageLog";
import {
  NotifySupportGroupLog,
  notifySupportGroupLogSchema,
} from "./notifySupportGroupLog";
import { PlansLog, plansLogSchema } from "./plansLog";
import { SharedMomentLog, sharedMomentLogSchema } from "./sharedMomentLog";
import { SummaryLog, summaryLogSchema } from "./summaryLog";
import {
  SupportGroupDaySummaryLog,
  supportGroupDaySummaryLogSchema,
} from "./supportGroupDaySummaryLog";
import { TacticLog, tacticLogSchema } from "./tacticLog";
import {
  TacticChoiceLog,
  tacticChoiceLogSchema,
} from "./tacticChoiceLog";
import { ToolCallLog, toolCallLogSchema } from "./toolCallLog";
import { VideoLog, videoLogSchema } from "./videoLog";
import { MetricLog, metricLogSchema } from "./metricLog";
import {
  RecapTimePreferenceLog,
  recapTimePreferenceLogSchema,
} from "./recapTimePreferenceLog";
import {
  DayTotalsPromptLog,
  dayTotalsPromptLogSchema,
} from "./dayTotalsPromptLog";
import { StrategyCheckinLog, strategyCheckinLogSchema } from "./strategyCheckinLog";
import { StrategyOfferLog, strategyOfferLogSchema } from "./strategyOfferLog";
import { TrialVerdictLog, trialVerdictLogSchema } from "./trialVerdictLog";
import {
  WeekOverviewLog,
  weekOverviewLogSchema,
} from "./weekOverviewLog";
import {
  ProposedGoalChangeLog,
  proposedGoalChangeLogSchema,
} from "./proposedGoalChangeLog";
import {
  StrategyProposalLog,
  strategyProposalLogSchema,
} from "./strategyProposalLog";
import {
  ProposedChangeStageLog,
  proposedChangeStageLogSchema,
} from "./proposedChangeStageLog";
import {
  TriggerSelectionLog,
  triggerSelectionLogSchema,
} from "./triggerSelectionLog";
import { WidgetSetupLog, widgetSetupLogSchema } from "./widgetSetupLog";
import {
  RequestPermissionsLog,
  requestPermissionsLogSchema,
} from "./requestPermissionsLog";
import {
  TacticReviewLog,
  tacticReviewLogSchema,
} from "./tacticReviewLog";
import {
  SetupModeChoiceLog,
  setupModeChoiceLogSchema,
} from "./setupModeChoiceLog";
import {
  TagsUpdatedLog,
  tagsUpdatedLogSchema,
} from "./tagsUpdatedLog";
import {
  CrisisResourceLog,
  crisisResourceLogSchema,
} from "./crisisResourceLog";
import {
  RecoveryKeyLog,
  recoveryKeyLogSchema,
} from "./recoveryKeyLog";
import {
  ImageLog,
  imageLogSchema,
} from "./imageLog";
import {
  PhotoLog,
  photoLogSchema,
} from "./photoLog";
import {
  MergeBehaviorsProposalLog,
  mergeBehaviorsProposalLogSchema,
} from "./mergeBehaviorsProposalLog";
import {
  MaskBehaviorProposalLog,
  maskBehaviorProposalLogSchema,
} from "./maskBehaviorProposalLog";
import {
  BehaviorLogProposalLog,
  behaviorLogProposalLogSchema,
} from "./behaviorLogProposalLog";
import {
  ShortcutSetupIntroLog,
  shortcutSetupIntroLogSchema,
} from "./shortcutSetupIntroLog";
import { RingOfferLog, ringOfferLogSchema } from "./ringOfferLog";
import { ModalityChoiceLog, modalityChoiceLogSchema } from "./modalityChoiceLog";
import { RingAvailabilityLog, ringAvailabilityLogSchema } from "./ringAvailabilityLog";
import {
  TacticSuggestionsLog,
  tacticSuggestionsLogSchema,
} from "./tacticSuggestionsLog";
import {
  CoachBookingPromptLog,
  coachBookingPromptLogSchema,
} from "./coachBookingPromptLog";
import {
  DebriefQuestionLog,
  debriefQuestionLogSchema,
} from "./debriefQuestionLog";
import {
  PlanHistoryEntryLog,
  planHistoryEntryLogSchema,
} from "./planHistoryEntryLog";
import {
  ClosingReflectionLog,
  closingReflectionLogSchema,
} from "./closingReflectionLog";
import {
  ProtectNextWindowOutcomeLog,
  protectNextWindowOutcomeLogSchema,
} from "./protectNextWindowOutcomeLog";
import { VoiceOfferLog, voiceOfferLogSchema } from "./voiceOfferLog";
import {
  ScheduledCheckInLog,
  scheduledCheckInLogSchema,
} from "./scheduledCheckInLog";

export const logSchemas = {
  user: userMessageLogSchema,
  assistant_message: assistantMessageLogSchema,
  system_message: systemMessageLogSchema,
  call: callLogSchema,
  tool_call: toolCallLogSchema,
  tactic: tacticLogSchema,
  tactic_viewed: tacticLogSchema,
  tactic_choice: tacticChoiceLogSchema,
  behavior: behaviorLogSchema,
  breathing: breathingLogSchema,
  plans: plansLogSchema,
  summary: summaryLogSchema,
  widget_setup: widgetSetupLogSchema,
  link: linkLogSchema,
  notify_support_group: notifySupportGroupLogSchema,
  video: videoLogSchema,
  shared_moment: sharedMomentLogSchema,
  support_group_day_summary: supportGroupDaySummaryLogSchema,
  enable_notifications_cta: enableNotificationsCtaLogSchema,
  resume_recap_reminders_cta: resumeRecapRemindersCtaLogSchema,
  human_support_escalation: humanSupportEscalationLogSchema,
  proposed_experiment: proposedExperimentLogSchema,
  proposed_strategy_modification: proposedStrategyModificationLogSchema,
  impulse_started: impulseStartedLogSchema,
  metric: metricLogSchema,
  recap_time_preference: recapTimePreferenceLogSchema,
  day_totals_prompt: dayTotalsPromptLogSchema,
  strategy_checkin: strategyCheckinLogSchema,
  strategy_offer: strategyOfferLogSchema,
  trial_verdict: trialVerdictLogSchema,
  week_overview: weekOverviewLogSchema,
  proposed_goal_change: proposedGoalChangeLogSchema,
  strategy_proposal: strategyProposalLogSchema,
  proposed_change_stage: proposedChangeStageLogSchema,
  trigger_selection: triggerSelectionLogSchema,
  request_permissions: requestPermissionsLogSchema,
  tactic_review: tacticReviewLogSchema,
  setup_mode_choice: setupModeChoiceLogSchema,
  tags_updated: tagsUpdatedLogSchema,
  crisis_resource: crisisResourceLogSchema,
  recovery_key: recoveryKeyLogSchema,
  image: imageLogSchema,
  photo: photoLogSchema,
  merge_behaviors_proposal: mergeBehaviorsProposalLogSchema,
  mask_behavior_proposal: maskBehaviorProposalLogSchema,
  behavior_log_proposal: behaviorLogProposalLogSchema,
  shortcut_setup_intro: shortcutSetupIntroLogSchema,
  ring_offer: ringOfferLogSchema,
  modality_choice: modalityChoiceLogSchema,
  ring_availability: ringAvailabilityLogSchema,
  tactic_suggestions: tacticSuggestionsLogSchema,
  coach_booking_prompt: coachBookingPromptLogSchema,
  debrief_question: debriefQuestionLogSchema,
  plan_history_entry: planHistoryEntryLogSchema,
  closing_reflection: closingReflectionLogSchema,
  protect_next_window_outcome: protectNextWindowOutcomeLogSchema,
  voice_offer: voiceOfferLogSchema,
  scheduled_check_in: scheduledCheckInLogSchema,
};
export const logTypes = Object.keys(logSchemas);

export type LogType = (typeof logTypes)[number];

// Union type of all logs
export type Log =
  | TacticLog
  | TacticChoiceLog
  | BehaviorLog
  | BreathingLog
  | PlansLog
  | ToolCallLog
  | MessageLog
  | SummaryLog
  | CallLog
  | WidgetSetupLog
  | LinkLog
  | NotifySupportGroupLog
  | SharedMomentLog
  | VideoLog
  | SupportGroupDaySummaryLog
  | EnableNotificationsCtaLog
  | ResumeRecapRemindersCtaLog
  | HumanSupportEscalationLog
  | ProposedExperimentLog
  | ProposedStrategyModificationLog
  | ImpulseStartedLog
  | MetricLog
  | RecapTimePreferenceLog
  | DayTotalsPromptLog
  | StrategyCheckinLog
  | StrategyOfferLog
  | TrialVerdictLog
  | WeekOverviewLog
  | ProposedGoalChangeLog
  | StrategyProposalLog
  | ProposedChangeStageLog
  | TriggerSelectionLog
  | RequestPermissionsLog
  | TacticReviewLog
  | SetupModeChoiceLog
  | TagsUpdatedLog
  | CrisisResourceLog
  | RecoveryKeyLog
  | ImageLog
  | PhotoLog
  | MergeBehaviorsProposalLog
  | MaskBehaviorProposalLog
  | BehaviorLogProposalLog
  | ShortcutSetupIntroLog
  | RingOfferLog
  | ModalityChoiceLog
  | RingAvailabilityLog
  | TacticSuggestionsLog
  | CoachBookingPromptLog
  | DebriefQuestionLog
  | PlanHistoryEntryLog
  | ClosingReflectionLog
  | ProtectNextWindowOutcomeLog
  | VoiceOfferLog
  | ScheduledCheckInLog;

export * from "./behaviorLog";
export * from "./breathingLog";
export * from "./callLog";
export * from "./enableNotificationsCtaLog";
export * from "./resumeRecapRemindersCtaLog";
export * from "./humanSupportEscalationLog";
export * from "./linkLog";
export * from "./messageLog";
export * from "./notifySupportGroupLog";
export * from "./plansLog";
export * from "./sharedMomentLog";
export * from "./tourStep";
export * from "./summaryLog";
export * from "./supportGroupDaySummaryLog";
export * from "./tacticLog";
export * from "./tacticChoiceLog";
export * from "./toolCallLog";
export * from "./videoLog";
export * from "./widgetSetupLog";
export * from "./proposedExperimentLog";
export * from "./proposedStrategyModificationLog";
export * from "./impulseStartedLog";
export * from "./metricLog";
export * from "./recapTimePreferenceLog";
export * from "./dayTotalsPromptLog";
export * from "./strategyCheckinLog";
export * from "./strategyOfferLog";
export * from "./trialVerdictLog";
export * from "./weekOverviewLog";
export * from "./proposedGoalChangeLog";
export * from "./strategyProposalLog";
export * from "./proposedChangeStageLog";
export * from "./triggerSelectionLog";
export * from "./requestPermissionsLog";
export * from "./tacticReviewLog";
export * from "./setupModeChoiceLog";
export * from "./tagsUpdatedLog";
export * from "./crisisResourceLog";
export * from "./recoveryKeyLog";
export * from "./imageLog";
export * from "./photoLog";
export * from "./mergeBehaviorsProposalLog";
export * from "./maskBehaviorProposalLog";
export * from "./behaviorLogProposalLog";
export * from "./shortcutSetupIntroLog";
export * from "./ringOfferLog";
export * from "./modalityChoiceLog";
export * from "./ringAvailabilityLog";
export * from "./tacticSuggestionsLog";
export * from "./coachBookingPromptLog";
export * from "./debriefQuestionLog";
export * from "./planHistoryEntryLog";
export * from "./closingReflectionLog";
export * from "./protectNextWindowOutcomeLog";
export * from "./voiceOfferLog";
export * from "./scheduledCheckInLog";

// Discriminated union schema across all log variants
export const logSchema = z.discriminatedUnion("type", [
  userMessageLogSchema,
  assistantMessageLogSchema,
  systemMessageLogSchema,
  callLogSchema,
  toolCallLogSchema,
  tacticLogSchema,
  tacticChoiceLogSchema,
  behaviorLogSchema,
  breathingLogSchema,
  plansLogSchema,
  summaryLogSchema,
  widgetSetupLogSchema,
  linkLogSchema,
  notifySupportGroupLogSchema,
  sharedMomentLogSchema,
  videoLogSchema,
  supportGroupDaySummaryLogSchema,
  enableNotificationsCtaLogSchema,
  resumeRecapRemindersCtaLogSchema,
  humanSupportEscalationLogSchema,
  proposedExperimentLogSchema,
  proposedStrategyModificationLogSchema,
  impulseStartedLogSchema,
  metricLogSchema,
  recapTimePreferenceLogSchema,
  dayTotalsPromptLogSchema,
  strategyCheckinLogSchema,
  strategyOfferLogSchema,
  trialVerdictLogSchema,
  weekOverviewLogSchema,
  proposedGoalChangeLogSchema,
  strategyProposalLogSchema,
  proposedChangeStageLogSchema,
  triggerSelectionLogSchema,
  requestPermissionsLogSchema,
  tacticReviewLogSchema,
  tagsUpdatedLogSchema,
  crisisResourceLogSchema,
  recoveryKeyLogSchema,
  imageLogSchema,
  photoLogSchema,
  mergeBehaviorsProposalLogSchema,
  maskBehaviorProposalLogSchema,
  behaviorLogProposalLogSchema,
  shortcutSetupIntroLogSchema,
  ringOfferLogSchema,
  modalityChoiceLogSchema,
  ringAvailabilityLogSchema,
  tacticSuggestionsLogSchema,
  coachBookingPromptLogSchema,
  debriefQuestionLogSchema,
  planHistoryEntryLogSchema,
  closingReflectionLogSchema,
  protectNextWindowOutcomeLogSchema,
  voiceOfferLogSchema,
  scheduledCheckInLogSchema,
]);

// Export log type guards

export const logIsScheduledCheckInLog = (
  value: Omit<Log, "id">,
): value is ScheduledCheckInLog => value.type === "scheduled_check_in";
export const isValidScheduledCheckInLog = (
  value: unknown,
): value is ScheduledCheckInLog => {
  return scheduledCheckInLogSchema.safeParse(value).success;
};

export const logIsVoiceOfferLog = (
  value: Omit<Log, "id">,
): value is VoiceOfferLog => value.type === "voice_offer";
export const isValidVoiceOfferLog = (
  value: unknown,
): value is VoiceOfferLog => {
  return voiceOfferLogSchema.safeParse(value).success;
};

export const logIsAssistantMessageLog = (
  value: Omit<Log, "id">,
): value is AssistantMessageLog => value.type === "assistant_message";
export const isValidAssistantMessageLog = (
  value: unknown,
): value is AssistantMessageLog => {
  return assistantMessageLogSchema.safeParse(value).success;
};

export const logIsSystemMessageLog = (
  value: Omit<Log, "id">,
): value is SystemMessageLog => value.type === "system_message";
export const isValidSystemMessageLog = (
  value: unknown,
): value is SystemMessageLog => {
  return systemMessageLogSchema.safeParse(value).success;
};

export const logIsNotifySupportGroupLog = (
  value: Omit<Log, "id">,
): value is NotifySupportGroupLog => value.type === "notify_support_group";
export const isValidNotifySupportGroupLog = (
  value: unknown,
): value is NotifySupportGroupLog => {
  return notifySupportGroupLogSchema.safeParse(value).success;
};

export const logIsSharedMomentLog = (
  value: Omit<Log, "id">,
): value is SharedMomentLog => value.type === "shared_moment";
export const isValidSharedMomentLog = (
  value: unknown,
): value is SharedMomentLog => {
  return sharedMomentLogSchema.safeParse(value).success;
};

export const logIsBehaviorLog = (
  value: Omit<Log, "id">,
): value is BehaviorLog => value.type === "behavior";
export const isValidBehaviorLog = (value: unknown): value is BehaviorLog => {
  return behaviorLogSchema.safeParse(value).success;
};

export const logIsCallLog = (value: Omit<Log, "id">): value is CallLog =>
  value.type === "call";
export const isValidCallLog = (value: unknown): value is CallLog => {
  return callLogSchema.safeParse(value).success;
};

export const logIsToolCallLog = (
  value: Omit<Log, "id">,
): value is ToolCallLog => value.type === "tool_call";
export const isValidToolCallLog = (value: unknown): value is ToolCallLog => {
  return toolCallLogSchema.safeParse(value).success;
};

export const logIsWidgetSetupLog = (
  value: Omit<Log, "id">,
): value is WidgetSetupLog => value.type === "widget_setup";
export const isValidWidgetSetupLog = (
  value: unknown,
): value is WidgetSetupLog => {
  return widgetSetupLogSchema.safeParse(value).success;
};

export const logIsTacticLog = (value: Omit<Log, "id">): value is TacticLog =>
  value.type === "tactic";
export const isValidTacticLog = (value: unknown): value is TacticLog => {
  return tacticLogSchema.safeParse(value).success;
};

export const logIsTacticChoiceLog = (
  value: Omit<Log, "id">,
): value is TacticChoiceLog => value.type === "tactic_choice";
export const isValidTacticChoiceLog = (
  value: unknown,
): value is TacticChoiceLog => {
  return tacticChoiceLogSchema.safeParse(value).success;
};

/** A choice the user has not answered yet: still the live offer on screen. */
export const tacticChoiceIsOpen = (log: TacticChoiceLog): boolean =>
  !log.data.chosenTacticId && !log.data.declinedBoth;

export const logIsUserMessageLog = (
  value: Omit<Log, "id">,
): value is UserMessageLog => value.type === "user_message";
/** A user/assistant message that was spoken on a voice call, not typed. */
export const logIsVoiceTurn = (value: Omit<Log, "id">): boolean =>
  (value.type === "user_message" || value.type === "assistant_message") &&
  !!(value as { voice?: { callLogId?: string } }).voice?.callLogId;
export const isValidUserMessageLog = (
  value: unknown,
): value is UserMessageLog => {
  return userMessageLogSchema.safeParse(value).success;
};

export const logIsPlansLog = (value: Omit<Log, "id">): value is PlansLog =>
  value.type === "plans";

export const isValidPlansLog = (value: unknown): value is PlansLog => {
  return plansLogSchema.safeParse(value).success;
};

export const logIsSummaryLog = (value: Omit<Log, "id">): value is SummaryLog =>
  value.type === "summary";
export const isValidSummaryLog = (value: unknown): value is SummaryLog => {
  return summaryLogSchema.safeParse(value).success;
};

export const logIsLinkLog = (value: Omit<Log, "id">): value is LinkLog =>
  value.type === "link";
export const isValidLinkLog = (value: unknown): value is LinkLog => {
  return linkLogSchema.safeParse(value).success;
};

export const logIsBreathingLog = (
  value: Omit<Log, "id">,
): value is BreathingLog => value.type === "breathing";
export const isValidBreathingLog = (value: unknown): value is BreathingLog => {
  return breathingLogSchema.safeParse(value).success;
};

export const logIsSupportGroupDaySummaryLog = (
  value: Omit<Log, "id">,
): value is SupportGroupDaySummaryLog =>
  value.type === "support_group_day_summary";
export const isValidSupportGroupDaySummaryLog = (
  value: unknown,
): value is SupportGroupDaySummaryLog => {
  return supportGroupDaySummaryLogSchema.safeParse(value).success;
};

export const logIsEnableNotificationsCtaLog = (
  value: Omit<Log, "id">,
): value is EnableNotificationsCtaLog =>
  value.type === "enable_notifications_cta";
export const isValidEnableNotificationsCtaLog = (
  value: unknown,
): value is EnableNotificationsCtaLog => {
  return enableNotificationsCtaLogSchema.safeParse(value).success;
};

export const logIsResumeRecapRemindersCtaLog = (
  value: Omit<Log, "id">,
): value is ResumeRecapRemindersCtaLog =>
  value.type === "resume_recap_reminders_cta";
export const isValidResumeRecapRemindersCtaLog = (
  value: unknown,
): value is ResumeRecapRemindersCtaLog => {
  return resumeRecapRemindersCtaLogSchema.safeParse(value).success;
};

export const logIsHumanSupportEscalationLog = (
  value: Omit<Log, "id">,
): value is HumanSupportEscalationLog =>
  value.type === "human_support_escalation";
export const isValidHumanSupportEscalationLog = (
  value: unknown,
): value is HumanSupportEscalationLog => {
  return humanSupportEscalationLogSchema.safeParse(value).success;
};

export const logIsMetricLog = (value: Omit<Log, "id">): value is MetricLog =>
  value.type === "metric";
export const isValidMetricLog = (value: unknown): value is MetricLog => {
  return metricLogSchema.safeParse(value).success;
};

export const logIsRecapTimePreferenceLog = (
  value: Omit<Log, "id">,
): value is RecapTimePreferenceLog => value.type === "recap_time_preference";
export const isValidRecapTimePreferenceLog = (
  value: unknown,
): value is RecapTimePreferenceLog => {
  return recapTimePreferenceLogSchema.safeParse(value).success;
};

export const logIsDayTotalsPromptLog = (
  value: Omit<Log, "id">,
): value is DayTotalsPromptLog => value.type === "day_totals_prompt";
export const isValidDayTotalsPromptLog = (
  value: unknown,
): value is DayTotalsPromptLog => {
  return dayTotalsPromptLogSchema.safeParse(value).success;
};

export const logIsWeekOverviewLog = (
  value: Omit<Log, "id">,
): value is WeekOverviewLog => value.type === "week_overview";
export const isValidWeekOverviewLog = (
  value: unknown,
): value is WeekOverviewLog => {
  return weekOverviewLogSchema.safeParse(value).success;
};

export const logIsProposedGoalChangeLog = (
  value: Omit<Log, "id">,
): value is ProposedGoalChangeLog => value.type === "proposed_goal_change";
export const isValidProposedGoalChangeLog = (
  value: unknown,
): value is ProposedGoalChangeLog => {
  return proposedGoalChangeLogSchema.safeParse(value).success;
};

export const logIsStrategyProposalLog = (
  value: Omit<Log, "id">,
): value is StrategyProposalLog => value.type === "strategy_proposal";

export const logIsProposedChangeStageLog = (
  value: Omit<Log, "id">,
): value is ProposedChangeStageLog => value.type === "proposed_change_stage";

export const logIsImpulseStartedLog = (
  value: Omit<Log, "id">,
): value is ImpulseStartedLog => value.type === "impulse_started";
export const isValidImpulseStartedLog = (
  value: unknown,
): value is ImpulseStartedLog => {
  return impulseStartedLogSchema.safeParse(value).success;
};

export const logIsRequestPermissionsLog = (
  value: Omit<Log, "id">,
): value is RequestPermissionsLog => value.type === "request_permissions";
export const isValidRequestPermissionsLog = (
  value: unknown,
): value is RequestPermissionsLog => {
  return requestPermissionsLogSchema.safeParse(value).success;
};

export const logIsTriggerSelectionLog = (
  value: Omit<Log, "id">,
): value is TriggerSelectionLog => value.type === "trigger_selection";
export const isValidTriggerSelectionLog = (
  value: unknown,
): value is TriggerSelectionLog => {
  return triggerSelectionLogSchema.safeParse(value).success;
};

export const logIsTacticReviewLog = (
  value: Omit<Log, "id">,
): value is TacticReviewLog => value.type === "tactic_review";
export const isValidTacticReviewLog = (
  value: unknown,
): value is TacticReviewLog => {
  return tacticReviewLogSchema.safeParse(value).success;
};

export const logIsSetupModeChoiceLog = (
  value: Omit<Log, "id">,
): value is SetupModeChoiceLog => value.type === "setup_mode_choice";

export const logIsProposedStrategyModificationLog = (
  value: Omit<Log, "id">,
): value is ProposedStrategyModificationLog =>
  value.type === "proposed_strategy_modification";

export const logIsTagsUpdatedLog = (
  value: Omit<Log, "id">,
): value is TagsUpdatedLog => value.type === "tags_updated";

export const logIsCrisisResourceLog = (
  value: Omit<Log, "id">,
): value is CrisisResourceLog => value.type === "crisis_resource";

export const logIsRecoveryKeyLog = (
  value: Omit<Log, "id">,
): value is RecoveryKeyLog => value.type === "recovery_key";

export const logIsImageLog = (
  value: Omit<Log, "id">,
): value is ImageLog => value.type === "image";

export const logIsPhotoLog = (
  value: Omit<Log, "id">,
): value is PhotoLog => value.type === "photo";

export const logIsMergeBehaviorsProposalLog = (
  value: Omit<Log, "id">,
): value is MergeBehaviorsProposalLog =>
  value.type === "merge_behaviors_proposal";

export const logIsMaskBehaviorProposalLog = (
  value: Omit<Log, "id">,
): value is MaskBehaviorProposalLog =>
  value.type === "mask_behavior_proposal";

export const logIsBehaviorLogProposalLog = (
  value: Omit<Log, "id">,
): value is BehaviorLogProposalLog =>
  value.type === "behavior_log_proposal";

export const logIsShortcutSetupIntroLog = (
  value: Omit<Log, "id">,
): value is ShortcutSetupIntroLog =>
  value.type === "shortcut_setup_intro";

export const logIsTacticSuggestionsLog = (
  value: Omit<Log, "id">,
): value is TacticSuggestionsLog =>
  value.type === "tactic_suggestions";

export const logIsCoachBookingPromptLog = (
  value: Omit<Log, "id">,
): value is CoachBookingPromptLog =>
  value.type === "coach_booking_prompt";

export const logIsDebriefQuestionLog = (
  value: Omit<Log, "id">,
): value is DebriefQuestionLog => value.type === "debrief_question";

export const logIsPlanHistoryEntryLog = (
  value: Omit<Log, "id">,
): value is PlanHistoryEntryLog => value.type === "plan_history_entry";

export const logIsModalityChoiceLog = (value: Log): value is ModalityChoiceLog =>
  value.type === "modality_choice";
export const logIsRingOfferLog = (value: Log): value is RingOfferLog =>
  value.type === "ring_offer";

export const logIsRingAvailabilityLog = (value: Log): value is RingAvailabilityLog =>
  value.type === "ring_availability";
