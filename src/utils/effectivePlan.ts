import { readPlansConfig, type PlansConfig, type UserPlan, type UserPlanStatus } from "../schemas/userPlan";

/** Which of `config/plans`' limits apply; "unlimited" is none of them. */
export type PlanLimitsTier = "trial" | "paid" | "free" | "unlimited";
export interface EffectivePlan {
  /** null when the member has no plan yet (nothing to show, nothing limited). */
  status: UserPlanStatus | null;
  /** When the trial ends, or ended. null for anyone who isn't or wasn't on one. */
  trialEndsAt: Date | null;
  /** Whole days until the trial ends, never below 1 while it runs; else null. */
  daysLeft: number | null;
  limitsTier: PlanLimitsTier;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const TIER_BY_STATUS: Record<UserPlanStatus, PlanLimitsTier> = {
  trial: "trial",
  active: "paid",
  grace: "paid",
  expired: "free",
  free: "free",
  comped: "unlimited",
};
function toMs(value: unknown): number | null {
  if (value instanceof Date)
    return value.getTime();
  if (!value || typeof value !== "object")
    return null;
  const ts = value as { toDate?: () => Date; seconds?: number | string };
  if (typeof ts.toDate === "function")
    return ts.toDate().getTime();
  return ts.seconds === undefined ? null : Number(ts.seconds) * 1000;
}
/**
 * The plan a member is on right now: the one reader of `users/{uid}.plan`,
 * shared by the app, the functions and the admin.
 *
 * A trial's end is worked out here, never stored, so changing
 * `config/plans.trialDays` moves the trials already running. `plan.trialEndsAt`
 * is only ever set by hand, and wins. A trial past its end reads as "free".
 *
 * Fails open: no plan is unlimited, and a missing or unreadable config is the
 * defaults.
 */
export function effectivePlan(
  plan: UserPlan | null | undefined,
  config: PlansConfig | null | undefined,
  now: Date | number,
): EffectivePlan {
  const tier = plan ? TIER_BY_STATUS[plan.status] : undefined;
  if (!plan || !tier) {
    return { status: null, trialEndsAt: null, daysLeft: null, limitsTier: "unlimited" };
  }
  if (plan.status !== "trial") {
    return { status: plan.status, trialEndsAt: null, daysLeft: null, limitsTier: tier };
  }
  const { trialDays } = readPlansConfig(config);
  const setByHand = toMs(plan.trialEndsAt);
  const startedAt = toMs(plan.trialStartedAt);
  const endsAt = setByHand ?? (startedAt === null ? null : startedAt + trialDays * DAY_MS);
  if (endsAt === null) {
    return { status: "trial", trialEndsAt: null, daysLeft: null, limitsTier: "trial" };
  }
  const trialEndsAt = new Date(endsAt);
  const msLeft = endsAt - Number(now);
  if (msLeft <= 0) {
    return { status: "free", trialEndsAt, daysLeft: null, limitsTier: "free" };
  }
  const days = Math.ceil(msLeft / DAY_MS);
  return {
    status: "trial",
    trialEndsAt,
    // A phone's clock a second behind the server's must not read "15 days left"
    // on a 14-day trial that has just started.
    daysLeft: setByHand === null ? Math.min(days, Math.ceil(trialDays)) : days,
    limitsTier: "trial",
  };
}
