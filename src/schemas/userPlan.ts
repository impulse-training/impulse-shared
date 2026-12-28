import { z } from "zod";
import { timestampSchema } from "../utils/timestampSchema";

/**
 * A member's subscription plan (`users/{uid}.plan`) and the settings every plan
 * is read against (`config/plans`).
 *
 * Nothing to do with `planSchema` (./plan), which is a set of tactics.
 *
 * Never read `status` off the doc to decide what a member gets: a trial ends by
 * the clock, with nothing written. `effectivePlan` (utils/effectivePlan) is the
 * one reader.
 */
export const userPlanStatusSchema = z.enum([
  "trial",
  /** A paid subscription in good standing. */
  "active",
  /** Paid, but the last renewal failed and the store is retrying. */
  "grace",
  /** A paid subscription that lapsed. */
  "expired",
  /** Everything, free of charge. */
  "comped",
  /** The trial ended with no purchase. */
  "free",
]);
export type UserPlanStatus = z.infer<typeof userPlanStatusSchema>;
export const userPlanSchema = z
  .object({
  status: userPlanStatusSchema,
  source: z.enum(["apple", "comp", "trial"]),
  trialStartedAt: timestampSchema.optional(),
  /** Set by hand to give one member a different end; wins over `trialDays`. */
  trialEndsAt: timestampSchema.optional(),
  renewsAt: timestampSchema.optional(),
  productId: z.string().optional(),
})
  .superRefine((plan, ctx) => {
  if (plan.status === "trial" && !plan.trialStartedAt && !plan.trialEndsAt) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["trialStartedAt"],
      message: "A trial needs the time it started",
    });
  }
});
export type UserPlan = z.infer<typeof userPlanSchema>;
/** What a plan allows. `null` is unlimited. */
export const planLimitsSchema = z.object({
  voiceMinutesPerMonth: z.number().nonnegative().nullable().default(null),
  coachConversationsPerWeek: z.number().nonnegative().nullable().default(null),
});
export type PlanLimits = z.infer<typeof planLimitsSchema>;
export const DEFAULT_TRIAL_DAYS = 14;
export const DEFAULT_NUDGE_DAYS_BEFORE_END = [3, 1];
/** `config/plans`. A field left out reads as its default. */
export const plansConfigSchema = z.object({
  trialDays: z.number().nonnegative().default(DEFAULT_TRIAL_DAYS),
  nudges: z
    .object({
    daysBeforeEnd: z
      .array(z.number().nonnegative())
      .default(() => [...DEFAULT_NUDGE_DAYS_BEFORE_END]),
  })
    .default({}),
  limits: z
    .object({
    free: planLimitsSchema.default({}),
    trial: planLimitsSchema.default({}),
    paid: planLimitsSchema.default({}),
  })
    .default({}),
});
export type PlansConfig = z.infer<typeof plansConfigSchema>;
export const PLANS_CONFIG_DOC_PATH = "config/plans";
export const DEFAULT_PLANS_CONFIG: PlansConfig = plansConfigSchema.parse({});
/** `config/plans` as read. Missing or unreadable gives the defaults (fail open). */
export function readPlansConfig(data: unknown): PlansConfig {
  const parsed = plansConfigSchema.safeParse(data);
  return parsed.success ? parsed.data : DEFAULT_PLANS_CONFIG;
}
