/**
 * Which management modalities are open to a person for a behavior, and the
 * numbers of a step down. Decided here, not by the coach: the model could not
 * hold it (live draws, 2026-12-21), and a dose is not its to invent.
 *
 * The rule (Michael, 2026-12-21): someone whose drinking starts high cannot
 * choose "stop" with Impulse; they step down, and none can be where the steps
 * lead. From a low or moderate start, stopping is open.
 *
 * STEP_DOWN_LIMITS are a draft for an addiction doctor to set. Nothing may
 * offer a step down for a withdrawal-risk behavior to users until
 * `clinicallyApproved` is true.
 */
import type { BehaviorModalityKind, WithdrawalCheck } from "../schemas/behaviorModality";
import { hasWithdrawalRisk } from "./withdrawalRisk";

export const STEP_DOWN_LIMITS = {
  clinicallyApproved: false,
  /** Usual drinks a day, up to and including this, from which stopping is open. */
  lowStartPerDay: 2,
  /** From this usual day a step is two fewer; below it, one. */
  twoFewerFromPerDay: 10,
  /** Days a step is held before the next. */
  holdDays: 4,
} as const;

/** Why a modality is not open yet. */
export type ModalityBlock =
  /** The start is high, or not known: step down first. */
  | "step_down_first"
  /** The seizure and sedative questions have not both been answered. */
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
 * proves only a high start, never a low one. Undefined = not established.
 */
export function establishedStartPerDay(b: ModalityBehavior): number | undefined {
  const said = b.initialUsage;
  const saidPerDay =
    said && typeof said.value === "number" ? (said.period === "weekly" ? said.value / 7 : said.value) : undefined;
  const tracked = b.state?.trackingWindows?.medium?.averageMeasured;
  if (typeof tracked === "number" && (saidPerDay ?? STEP_DOWN_LIMITS.lowStartPerDay) < tracked) return tracked;
  return saidPerDay;
}

/** Every modality for a behavior, in the order to offer them, open or not. */
export function modalityOptions(b: ModalityBehavior, check: WithdrawalCheck = {}): ModalityOption[] {
  const open = (kind: BehaviorModalityKind): ModalityOption => ({ kind, open: true });
  const shut = (kind: BehaviorModalityKind, block: ModalityBlock): ModalityOption => ({ kind, open: false, block });

  if (!hasWithdrawalRisk([b])) return [open("stop"), open("step_down"), open("contain")];

  if (!isAlcohol(b) || check.seizure || check.sedatives) {
    return [shut("step_down", "doctor_first"), shut("stop", "doctor_first"), shut("contain", "doctor_first")];
  }
  const start = b.trackingType === "counter" ? establishedStartPerDay(b) : undefined;
  if (start !== undefined && start <= STEP_DOWN_LIMITS.lowStartPerDay) {
    return [open("stop"), open("step_down"), open("contain")];
  }
  const checked = check.seizure === false && check.sedatives === false;
  return [
    checked ? open("step_down") : shut("step_down", "check_first"),
    shut("stop", "step_down_first"),
    // "Weekends only" from a high daily start is stopping suddenly every Monday.
    shut("contain", "step_down_first"),
  ];
}

/**
 * The next step down from `fromPerDay` (their usual day, then the step just
 * held): one fewer, or two from a high day, never past the destination.
 * Undefined when they are already there.
 */
export function nextStepDown(fromPerDay: number, destinationPerDay = 0): { targetPerDay: number; holdDays: number } | undefined {
  const from = Math.round(fromPerDay);
  if (from <= destinationPerDay) return undefined;
  const by = from >= STEP_DOWN_LIMITS.twoFewerFromPerDay ? 2 : 1;
  return { targetPerDay: Math.max(destinationPerDay, from - by), holdDays: STEP_DOWN_LIMITS.holdDays };
}
