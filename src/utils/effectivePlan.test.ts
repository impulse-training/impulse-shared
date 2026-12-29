import { DEFAULT_PLANS_CONFIG, readPlansConfig, userPlanSchema, plansConfigSchema, type PlansConfig, type UserPlan } from "../schemas/userPlan";
import { effectivePlan } from "./effectivePlan";

const DAY = 24 * 60 * 60 * 1000;
const START = new Date("2026-12-01T09:00:00Z");
const after = (days: number) => new Date(START.getTime() + days * DAY);
const trial = (extra: object = {}) => ({ status: "trial", source: "trial", trialStartedAt: START, ...extra }) as unknown as UserPlan;
const config = (trialDays: number) => ({ ...DEFAULT_PLANS_CONFIG, trialDays });
describe("effectivePlan", () => {
  it("counts a trial down from trialStartedAt + trialDays", () => {
    expect(effectivePlan(trial(), config(14), START)).toEqual({
      status: "trial",
      trialEndsAt: after(14),
      daysLeft: 14,
      limitsTier: "trial",
    });
    expect(effectivePlan(trial(), config(14), after(11.5)).daysLeft).toBe(3);
    expect(effectivePlan(trial(), config(14), after(13.9)).daysLeft).toBe(1);
  });
  it("reads a trial at or past its end as free", () => {
    for (const days of [14, 30]) {
      expect(effectivePlan(trial(), config(14), after(days))).toEqual({
        status: "free",
        trialEndsAt: after(14),
        daysLeft: null,
        limitsTier: "free",
      });
    }
  });
  it("moves a running trial when trialDays changes, either way", () => {
    expect(effectivePlan(trial(), config(14), after(10))).toMatchObject({ status: "trial", daysLeft: 4 });
    expect(effectivePlan(trial(), config(30), after(10))).toMatchObject({ daysLeft: 20, trialEndsAt: after(30) });
    expect(effectivePlan(trial(), config(7), after(10))).toMatchObject({ status: "free", trialEndsAt: after(7) });
  });
  it("lets an end date set by hand win over trialDays", () => {
    const extended = trial({ trialEndsAt: after(60) });
    expect(effectivePlan(extended, config(14), after(30))).toMatchObject({
      status: "trial",
      trialEndsAt: after(60),
      daysLeft: 30,
    });
  });
  it("never shows more days than the trial has when the phone's clock runs behind", () => {
    expect(effectivePlan(trial(), config(14), START.getTime() - 5000).daysLeft).toBe(14);
  });
  it.each([
    ["active", "paid"],
    ["grace", "paid"],
    ["expired", "free"],
    ["free", "free"],
    ["comped", "unlimited"],
  ])("gives %s the %s limits and no trial", (status, limitsTier) => {
    const plan = { status, source: "apple", trialStartedAt: START };
    expect(effectivePlan(plan as unknown as UserPlan, config(14), START)).toEqual({
      status,
      trialEndsAt: null,
      daysLeft: null,
      limitsTier,
    });
  });
  it("limits nobody who has no plan, or one this version doesn't know", () => {
    const open = { status: null, trialEndsAt: null, daysLeft: null, limitsTier: "unlimited" };
    expect(effectivePlan(undefined, config(14), START)).toEqual(open);
    expect(effectivePlan({ status: "lifetime" } as unknown as UserPlan, config(14), START)).toEqual(open);
  });
  it("falls back to the defaults when config/plans is missing or unreadable", () => {
    for (const bad of [undefined, null, { trialDays: "lots" }, { trialDays: NaN }]) {
      expect(effectivePlan(trial(), bad as unknown as PlansConfig, START)).toMatchObject({ daysLeft: 14, trialEndsAt: after(14) });
    }
  });
  it("reads Firestore timestamps, live or serialised", () => {
    const seconds = START.getTime() / 1000;
    for (const trialStartedAt of [{ toDate: () => START }, { seconds, nanoseconds: 0 }]) {
      expect(effectivePlan(trial({ trialStartedAt }), config(14), START).trialEndsAt).toEqual(after(14));
    }
  });
});
describe("config/plans", () => {
  it("has the agreed defaults", () => {
    const unlimited = { voiceMinutesPerMonth: null, coachConversationsPerWeek: null };
    expect(readPlansConfig(undefined)).toEqual({
      trialDays: 14,
      nudges: { daysBeforeEnd: [3, 1] },
      limits: { free: unlimited, trial: unlimited, paid: unlimited },
    });
  });
  it("keeps what is set and fills in what isn't", () => {
    const read = readPlansConfig({ trialDays: 21, limits: { free: { voiceMinutesPerMonth: 10 } } });
    expect(read.trialDays).toBe(21);
    expect(read.limits.free).toEqual({ voiceMinutesPerMonth: 10, coachConversationsPerWeek: null });
    expect(read.nudges.daysBeforeEnd).toEqual([3, 1]);
  });
  it("refuses a negative allowance", () => {
    expect(plansConfigSchema.safeParse({ trialDays: -1 }).success).toBe(false);
  });
});
describe("userPlanSchema", () => {
  it("accepts a comped plan with no trial, and refuses a trial with no start", () => {
    expect(userPlanSchema.safeParse({ status: "comped", source: "comp" }).success).toBe(true);
    expect(userPlanSchema.safeParse({ status: "trial", source: "trial" }).success).toBe(false);
    expect(userPlanSchema.safeParse(trial()).success).toBe(true);
  });
});
