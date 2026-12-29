/**
 * Which management modalities are open to a person for a behavior, and the
 * numbers of a step down. Decided here, not by the coach: the model could not
 * hold it (live draws, 2026-12-21), and a dose is not its to invent.
 *
 * The rule (Michael, 2026-12-21): someone whose drinking starts high cannot
 * choose "stop" with Impulse; they step down, and none can be where the steps
 * lead. From a low or moderate start, stopping is open.
 *
 * STEP_DOWN_LIMITS are a draft for a physician to set, drawn from the UK
 * clinical guidelines for alcohol treatment, chapter 8 (cuts of about 10%,
 * slower above 25 units, which is 14 US drinks). Nothing may
 * offer a step down for a withdrawal-risk behavior to users until
 * `clinicallyApproved` is true.
 */
import type { BehaviorModality, BehaviorModalityKind, WithdrawalCheck } from "../schemas/behaviorModality";
import type { AllowedWindow, Goal } from "../schemas/goal";
import { hasWithdrawalRisk } from "./withdrawalRisk";

export const STEP_DOWN_LIMITS = {
  clinicallyApproved: false,
  /** Usual drinks a day, up to and including this, from which stopping is open. */
  lowStartPerDay: 2,
  /** Above this usual day a doctor comes before any cut. */
  doctorFirstAbovePerDay: 14,
  /** How many fewer a step is. */
  stepBy: 1,
  /** The fewest days a step is held before the next. */
  holdDays: 4,
} as const;

/** Why a modality is not open yet. */
export type ModalityBlock =
  /** The start is high, or not known: step down first. */
  | "step_down_first"
  /** The safety questions have not all been answered. */
  | "check_first"
  /** A doctor comes before any cut. */
  | "doctor_first";

export type ModalityOption = { kind: BehaviorModalityKind; open: true } | { kind: BehaviorModalityKind; open: false; block: ModalityBlock };

type ModalityBehavior = {
  name?: string | null;
  synonyms?: string[] | null;
  trackingType?: string | null;
  withdrawalRisk?: boolean | null;
  initialUsage?: { value?: number | null; period?: string | null } | null;
  modality?: BehaviorModality | null;
  state?: {
    trackingWindows?: { medium?: { averageMeasured?: number | null } | null } | null;
  } | null;
};

/** Only alcohol steps down with Impulse; a prescribed or opioid dose is a doctor's to change. */
const ALCOHOL = /\b(alcohol|booze|beers?|wine|liquor|spirits|vodka|whiske?y|nightcaps?)\b|\bdrinking\s*$/i;
const DOSED_DRUG =
  /\b(benzos?|benzodiazepines?|xanax|valium|klonopin|ativan|opioids?|opiates?|oxy|oxycodone|oxycontin|heroin|fentanyl|methadone)\b/i;

function isAlcohol(b: ModalityBehavior): boolean {
  const names = [b.name ?? "", ...(b.synonyms ?? [])].map((n) => n.trim());
  return names.some((n) => ALCOHOL.test(n)) && !names.some((n) => DOSED_DRUG.test(n));
}

/**
 * The start to judge safety by: the higher of what they said and what they
 * tracked. Logs run low (3 of 13 drinks on the 2026-11-11 simulation), so a
 * low tracked average never lowers what they told us, and tracking on its own
 * proves only a high start, never a low one. A step they are on counts too:
 * coming back to the screen with a smaller number does not skip the steps.
 * Undefined = not established.
 */
export function establishedStartPerDay(b: ModalityBehavior): number | undefined {
  const said = b.initialUsage;
  const saidPerDay =
    said && typeof said.value === "number" ? (said.period === "weekly" ? said.value / 7 : said.value) : undefined;
  const tracked = b.state?.trackingWindows?.medium?.averageMeasured;
  const onStep = b.modality?.kind === "step_down" ? b.modality.step?.targetPerDay : undefined;
  const high = Math.max(tracked ?? 0, onStep ?? 0);
  return (saidPerDay ?? STEP_DOWN_LIMITS.lowStartPerDay) < high ? high : saidPerDay;
}

/** Every modality for a behavior, in the order to offer them, open or not. */
export function modalityOptions(b: ModalityBehavior, check: WithdrawalCheck = {}): ModalityOption[] {
  const open = (kind: BehaviorModalityKind): ModalityOption => ({ kind, open: true });
  const shut = (kind: BehaviorModalityKind, block: ModalityBlock): ModalityOption => ({ kind, open: false, block });

  if (!hasWithdrawalRisk([b])) {
    // Nothing to count down for a rating or a yes/no behavior.
    const counts = b.trackingType === "counter" || b.trackingType === "timer";
    return counts ? [open("stop"), open("step_down"), open("contain")] : [open("stop"), open("contain")];
  }

  const start = b.trackingType === "counter" ? establishedStartPerDay(b) : undefined;
  const veryHigh = start !== undefined && start > STEP_DOWN_LIMITS.doctorFirstAbovePerDay;
  if (!isAlcohol(b) || veryHigh || check.seizure || check.sedatives || check.health) {
    return [shut("step_down", "doctor_first"), shut("stop", "doctor_first"), shut("contain", "doctor_first")];
  }
  if (start !== undefined && start <= STEP_DOWN_LIMITS.lowStartPerDay) {
    return [open("stop"), open("step_down"), open("contain")];
  }
  const checked = check.seizure === false && check.sedatives === false && check.health === false;
  return [
    checked ? open("step_down") : shut("step_down", "check_first"),
    shut("stop", "step_down_first"),
    // "Weekends only" from a high daily start is stopping suddenly every Monday.
    shut("contain", "step_down_first"),
  ];
}

/** A step's size: one fewer; for time, about a fifth, in whole fives. */
function stepSize(from: number, trackingType?: string | null): number {
  if (trackingType !== "timer") return STEP_DOWN_LIMITS.stepBy;
  return Math.max(5, Math.round((from * 0.2) / 5) * 5);
}

/**
 * The next step down from `fromPerDay` (their usual day, then the step just
 * held), never past the destination. Undefined when they are already there.
 * Counts for a counter, minutes for a timer, as in a goal.
 */
export function nextStepDown(
  fromPerDay: number,
  destinationPerDay = 0,
  trackingType?: string | null,
): { targetPerDay: number; holdDays: number } | undefined {
  // Up to a whole one: a weekly amount can average 8.6, and 8 is one fewer than 9.
  const from = Math.ceil(fromPerDay);
  if (from <= destinationPerDay) return undefined;
  return {
    targetPerDay: Math.max(destinationPerDay, from - stepSize(from, trackingType)),
    holdDays: STEP_DOWN_LIMITS.holdDays,
  };
}

/** Whether to show the choice to this person for this behavior. */
export function modalityChoiceIsReady(
  b: Pick<ModalityBehavior, "withdrawalRisk">,
  user: { stepDownPreview?: boolean } | null | undefined,
): boolean {
  return !hasWithdrawalRisk([b]) || STEP_DOWN_LIMITS.clinicallyApproved || user?.stepDownPreview === true;
}

/** The first whole day a step can be judged from: the day after `dateString`. */
export function addDays(dateString: string, days: number): string {
  const d = new Date(`${dateString}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/**
 * The step a step-down choice puts someone on. Choosing again part way through
 * a step keeps that step and its dates: a hold is never cut short this way.
 */
export function plannedStep(
  b: ModalityBehavior,
  destinationPerDay: number,
  today: string,
): (NonNullable<BehaviorModality["step"]> & { kept: boolean }) | undefined {
  const start = usualForSteps(b);
  const next = start === undefined ? undefined : nextStepDown(start, destinationPerDay, b.trackingType);
  const now = b.modality?.kind === "step_down" ? b.modality.step : undefined;
  const running = now && today < addDays(now.startDateString, now.holdDays - 1);
  if (running && destinationPerDay <= now.targetPerDay && (!next || next.targetPerDay < now.targetPerDay)) {
    return { ...now, kept: true };
  }
  return next && { ...next, startDateString: addDays(today, 1), kept: false };
}

/** What someone picked, before it is allowed. */
export interface ModalityRequest {
  kind: BehaviorModalityKind;
  destinationPerDay?: number;
  allowedWindows?: AllowedWindow[];
  /** The most a day in the plan their doctor gave them. */
  doctorPerDay?: number;
  /** Today where they are; a step starts tomorrow. */
  today: string;
}

export type ModalityDecision =
  | { ok: false; block: ModalityBlock }
  | { ok: false; block: "invalid" }
  | { ok: true; modality: Omit<BehaviorModality, "chosenAt">; goal: Goal };

/** Applies a pick: the modality and the goal it sets, or why it is not open. */
export function decideModality(b: ModalityBehavior, check: WithdrawalCheck, req: ModalityRequest): ModalityDecision {
  const option = modalityOptions(b, check).find((o) => o.kind === req.kind);
  if (!option) return { ok: false, block: "invalid" };
  // They have seen one, and this is that doctor's number: never more than now.
  if (!option.open && option.block === "doctor_first" && req.kind === "step_down" && req.doctorPerDay !== undefined) {
    const now = b.trackingType === "counter" ? establishedStartPerDay(b) : undefined;
    if (req.doctorPerDay < 0 || (now !== undefined && req.doctorPerDay > now)) return { ok: false, block: "invalid" };
    return {
      ok: true,
      modality: {
        kind: "step_down",
        doctorLed: true,
        destinationPerDay: Math.min(req.destinationPerDay ?? 0, req.doctorPerDay),
        step: { targetPerDay: req.doctorPerDay, holdDays: STEP_DOWN_LIMITS.holdDays, startDateString: addDays(req.today, 1) },
      },
      goal: { type: "reduceEveryDay", target: req.doctorPerDay },
    };
  }
  if (!option.open) return { ok: false, block: option.block };

  if (req.kind === "stop") return { ok: true, modality: { kind: "stop" }, goal: { type: "eliminate" } };
  if (req.kind === "contain") {
    if (!req.allowedWindows?.length) return { ok: false, block: "invalid" };
    return { ok: true, modality: { kind: "contain" }, goal: { type: "contain", allowedWindows: req.allowedWindows } };
  }
  const destinationPerDay = Math.max(0, req.destinationPerDay ?? 0);
  const planned = plannedStep(b, destinationPerDay, req.today);
  if (!planned) return { ok: false, block: "invalid" };
  const { kept: _kept, ...step } = planned;
  return {
    ok: true,
    modality: { kind: "step_down", destinationPerDay, step },
    goal: { type: "reduceEveryDay", target: step.targetPerDay },
  };
}

/** The usual day the steps start from, in goal units (minutes for a timer). */
export function usualForSteps(b: ModalityBehavior): number | undefined {
  if (hasWithdrawalRisk([b])) return establishedStartPerDay(b);
  const said = b.initialUsage;
  if (said && typeof said.value === "number") {
    const perDay = said.period === "weekly" ? said.value / 7 : said.value;
    return b.trackingType === "timer" ? perDay / 60 : perDay;
  }
  return b.state?.trackingWindows?.medium?.averageMeasured ?? undefined;
}

/** A held step has run its days and there is further to go. */
export function stepIsDue(modality: BehaviorModality | null | undefined, today: string): boolean {
  if (modality?.kind !== "step_down" || !modality.step) return false;
  const { targetPerDay, startDateString, holdDays } = modality.step;
  return targetPerDay > (modality.destinationPerDay ?? 0) && today >= addDays(startDateString, holdDays - 1);
}

/**
 * After a held step: symptoms, or their own wish, keep them where they are for
 * another hold; otherwise one step further. On a doctor's plan the step is the
 * number that plan gives, and without one they stay.
 */
export function afterHeldStep(
  modality: BehaviorModality,
  answer: { symptoms: boolean; stay?: boolean; doctorPerDay?: number },
  today: string,
  trackingType?: string | null,
): { outcome: "stepped" | "held"; modality: BehaviorModality; goal: Goal } | undefined {
  if (modality.kind !== "step_down" || !modality.step) return undefined;
  const current = modality.step.targetPerDay;
  const said = answer.doctorPerDay;
  const next = modality.doctorLed
    ? said !== undefined && said >= 0 && said < current
      ? { targetPerDay: said }
      : undefined
    : nextStepDown(current, modality.destinationPerDay, trackingType);
  const held = answer.symptoms || answer.stay || !next;
  const targetPerDay = held ? modality.step.targetPerDay : next.targetPerDay;
  return {
    outcome: held ? "held" : "stepped",
    modality: {
      ...modality,
      step: { targetPerDay, holdDays: STEP_DOWN_LIMITS.holdDays, startDateString: addDays(today, 1) },
    },
    goal: { type: "reduceEveryDay", target: targetPerDay },
  };
}

/**
 * The goal a day is judged by. A step starts tomorrow, so today keeps the goal
 * it had: agreeing to 7 in the evening must not fail a day that held 8.
 */
export function goalOnDay(
  b: { goal?: Goal | null; modality?: BehaviorModality | null },
  dateString: string,
): Goal | undefined {
  const step = b.modality?.kind === "step_down" ? b.modality.step : undefined;
  if (step && dateString < step.startDateString) return step.fromGoal;
  return b.goal ?? undefined;
}
