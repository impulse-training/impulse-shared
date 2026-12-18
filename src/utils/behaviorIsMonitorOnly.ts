import { Behavior } from "../schemas";

/**
 * Monitored, not reduced: no goal, no streak, and left out of the daily recap
 * unless it was logged. See `monitorOnly` on the behavior schema.
 */
export function behaviorIsMonitorOnly(behavior: Pick<Behavior, "monitorOnly"> | undefined | null): boolean {
  return behavior?.monitorOnly === true;
}

/** A monitored behavior the user wants asked about in the weekly review. */
export function behaviorWantsWeeklyCheckIn(
  behavior: Pick<Behavior, "monitorOnly" | "weeklyCheckIn"> | undefined | null,
): boolean {
  return behaviorIsMonitorOnly(behavior) && behavior?.weeklyCheckIn === true;
}
