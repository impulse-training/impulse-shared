import type { BehaviorDayHistoryEntry } from "../schemas/behaviorDayHistory";
/**
 * Early drift: small amounts of a behavior the user is eliminating, close
 * together, each one small enough for its grace to absorb.
 *
 * Grace is right to keep a run going through a five-minute slip, and it also
 * makes that slip invisible: the day reads MET, so every rule that waits for
 * a missed day waits. In the first account this was measured on, a cluster of
 * these days came before three slides (2026-07-16, 2026-07-29, 2026-11-29),
 * and the app called each of the small days a clean one.
 *
 * Reads the day history only. Never changes a day's status or a run.
 */
/** The outreachRules doc that switches early drift on, and for whom. */
export declare const EARLY_DRIFT_RULE_ID = "earlyDrift";
export declare const EARLY_DRIFT_WINDOW_DAYS = 7;
export declare const EARLY_DRIFT_MIN_SMALL_DAYS = 2;
export interface EarlyDrift {
    /** The small days in the window, oldest first, in the behavior's own unit. */
    smallDays: Array<{
        dateString: string;
        amount: number;
        unit: string;
    }>;
    /** The window also holds a day that went over the goal. */
    hasMissedDay: boolean;
}
/**
 * The drift in the window ending on `today`, or null. The caller passes only
 * behaviors with an eliminate goal in play; the zero target is checked here
 * too, since a day under a reduce goal is met by design.
 */
export declare function findEarlyDrift(days: Record<string, BehaviorDayHistoryEntry>, today: string, options?: {
    windowDays?: number;
    minSmallDays?: number;
}): EarlyDrift | null;
