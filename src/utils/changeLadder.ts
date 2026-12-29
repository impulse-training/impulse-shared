/**
 * The change ladder: which experiment a baseline offers first.
 *
 * "A week without it" was the only experiment the app proposed on its own. It
 * is the hardest thing to say yes to, and for a daily habit the likeliest to
 * end early (a user's coffee: accepted 2026-10-12, on hold six days later).
 * The offer is now the smallest step the person has not yet run:
 *
 *   later    a withdrawal-risk behavior starts later in the day first
 *   smaller  about one a day: the same moments, less each time
 *   fewer    several a day: one off the usual day
 *   without  none, once a smaller step has been run or there is nothing to
 *            step down from
 *
 * Pure, and shared so the app's button and the server's draft agree.
 */
import { modalityOptions } from "./behaviorModality";
import { hasWithdrawalRisk } from "./withdrawalRisk";

/** What a system-drafted experiment asked for, kept on its strategy. */
export type LadderRung = "later" | "less" | "without";

export type FirstExperiment =
  | { kind: "later" }
  | { kind: "smaller" }
  | { kind: "fewer"; target: number }
  | { kind: "without" };

/** The rung a first experiment stands on. */
export function rungOf(kind: FirstExperiment["kind"]): LadderRung {
  return kind === "smaller" || kind === "fewer" ? "less" : kind;
}

type LadderBehavior = {
  name?: string | null;
  synonyms?: string[] | null;
  trackingType?: string | null;
  withdrawalRisk?: boolean | null;
  initialUsage?: { value?: number | null; period?: string | null } | null;
  state?: {
    trackingWindows?: {
      medium?: { averageMeasured?: number | null; sampleCount?: number | null } | null;
    } | null;
  } | null;
};

/** Days of tracking in the month before the tracked average is believed. */
const ENOUGH_TRACKED_DAYS = 5;

/**
 * How much of a behavior a usual day holds: the tracked month once it has
 * enough days, what they said at sign-up until then.
 */
export function usualPerDay(behavior: LadderBehavior): number | undefined {
  const month = behavior.state?.trackingWindows?.medium;
  if (
    month &&
    typeof month.averageMeasured === "number" &&
    (month.sampleCount ?? 0) >= ENOUGH_TRACKED_DAYS
  ) {
    return month.averageMeasured;
  }
  const said = behavior.initialUsage;
  if (said && typeof said.value === "number") {
    return said.period === "weekly" ? said.value / 7 : said.value;
  }
  return undefined;
}

/**
 * Whether the app may offer an experiment over these behaviors at all.
 *
 * Every rung asks for less, and from a high start in something the body can
 * depend on, less is what a doctor guides: a later first drink is hours of
 * withdrawal for someone who shakes until they have it. So it is open only
 * where stopping is (behaviorModality's low start). A start nobody has
 * established counts as high.
 *
 * Seen on the 2026-12-26 beer simulation: sixteen a day from 7am, shaking on
 * waking, and "Try a week of starting drinking beer later" was the page's main
 * button before and after urgent care.
 */
export function experimentIsOpen(behaviors: LadderBehavior[]): boolean {
  return behaviors.every((b) => !hasWithdrawalRisk([b]) || modalityOptions(b).some((o) => o.kind === "stop" && o.open));
}

/**
 * The experiment a baseline over `behaviors` offers, given the rungs its
 * earlier system experiments stood on (`ran`: started ones only).
 *
 * A step down needs one counted behavior with a usual day to step down from;
 * anything else (several behaviors, a timer, an occasional habit) keeps the
 * week without. A counted habit nothing is known about yet is offered less.
 *
 * Ask `experimentIsOpen` first: this names the smallest step, not whether one
 * is safe to offer.
 */
export function firstExperiment(behaviors: LadderBehavior[], ran: LadderRung[]): FirstExperiment {
  // Stopping is a destination for a withdrawal-risk behavior too, reached by
  // a step down first (the caller's draft carries the caution). From a high
  // start, or one nobody has established, the steps are the whole way there.
  if (hasWithdrawalRisk(behaviors)) {
    const canStop = behaviors.every((b) => modalityOptions(b).some((o) => o.kind === "stop" && o.open));
    return canStop && (ran.includes("later") || ran.includes("less")) ? { kind: "without" } : { kind: "later" };
  }
  if (ran.includes("less")) return { kind: "without" };
  const [only] = behaviors;
  if (behaviors.length !== 1 || only.trackingType !== "counter") return { kind: "without" };
  const usual = usualPerDay(only);
  // Nothing known yet (day one): less is the offer that is safe to make blind.
  if (usual !== undefined && usual < 0.5) return { kind: "without" };
  if (usual === undefined || usual < 1.5) return { kind: "smaller" };
  return { kind: "fewer", target: Math.max(1, Math.round(usual) - 1) };
}

/**
 * The words on the experiment's button: as the main action, as the second
 * one, or as the quiet offer when it stands alone. The caller masks `what`.
 */
export function firstExperimentLabel(
  place: "primary" | "secondary" | "quiet",
  what: string,
  kind: FirstExperiment["kind"],
): string {
  const quiet =
    kind === "later"
      ? `starting ${what} later`
      : kind === "without"
        ? `a week without ${what}`
        : `a week of less ${what}`;
  const week = kind === "later" ? `a week of ${quiet}` : quiet;
  if (place === "primary") return `Try ${week}`;
  if (place === "secondary") return `Or try ${week}`;
  return `Curious how ${quiet} would feel?`;
}
