import { behaviorTemplateSchema } from "../../schemas/behaviorTemplate";
import {
  WITHDRAWAL_CAUTION,
  hasWithdrawalRisk,
  nameSuggestsWithdrawalRisk,
  withdrawalSafetyNote,
} from "../withdrawalRisk";

describe("withdrawalRisk", () => {
  it("is a flag a behavior template can carry", () => {
    const parsed = behaviorTemplateSchema.parse({
      name: "Alcohol",
      trackingType: "counter",
      trackingUnit: "drinks",
      withdrawalRisk: true,
    });
    expect(parsed.withdrawalRisk).toBe(true);
  });

  it("is true only when a behavior carries the flag", () => {
    expect(hasWithdrawalRisk([{ withdrawalRisk: true }, {}])).toBe(true);
    expect(hasWithdrawalRisk([{}, { withdrawalRisk: false }])).toBe(false);
    expect(hasWithdrawalRisk([])).toBe(false);
  });

  it("writes no note when no behavior carries the flag", () => {
    expect(withdrawalSafetyNote([])).toBe("");
  });

  it("names the behaviors and sends the first days of stopping after daily use to a doctor", () => {
    const note = withdrawalSafetyNote(["Alcohol"]);
    expect(note).toContain("Alcohol");
    expect(note).toMatch(/first days without it are planned with a doctor/);
    expect(note).toMatch(/withdrawal/i);
  });

  // Michael, 2026-12-06: abstinence is what Impulse is for. The danger is an
  // unsupervised sudden stop after heavy daily use, not the wish to stop.
  it("backs stopping completely as a goal, and leaves the choice of route to them", () => {
    const note = withdrawalSafetyNote(["Alcohol"]);
    expect(note).toMatch(/stop Alcohol completely is a goal you back/);
    expect(note).toMatch(/so is cutting down/);
    expect(note).toMatch(/theirs to choose/);
    expect(note).toMatch(/can simply stop/);
    expect(note).toMatch(/start from yes: say that stopping is worth doing/);
  });

  // Michael, 2026-12-21: never "Impulse can't help, go to a doctor". Impulse
  // is a way forward of its own, with the doctor alongside.
  it("offers its own way forward, and asks about seizures before the first step", () => {
    const note = withdrawalSafetyNote(["Beer"]);
    expect(note).toMatch(/you are a way forward yourself/);
    expect(note).toMatch(/make a plan together to cut down/);
    expect(note).toMatch(/ask once whether they have had a seizure.*A yes to either changes the order: a doctor comes before any step/);
    expect(note).not.toMatch(/the way there starts with a doctor/);
    // Live draws 2026-12-21: after "no" to seizures and "let's do that", the
    // coach still answered with the doctor, twice, and never made a plan.
    expect(note).toMatch(/said the doctor once.*what you talk about is the plan/);
    expect(note).toMatch(/would rather not see a doctor.*the plan goes ahead/);
  });

  // 2026-12-06 live draws: a weekend drinker who wanted to stop was still
  // read the daily-use caution, because "say once" applied to everyone.
  it("keeps the say-once caution for someone who has it every day or nearly", () => {
    expect(withdrawalSafetyNote(["Beer"])).toMatch(/With someone who has Beer every day or nearly: when a plan, limit or goal for it is first being made, say once/);
  });

  it("keeps each step small and asks how their body feels the day after one", () => {
    const note = withdrawalSafetyNote(["Beer"]);
    expect(note).toMatch(/one or two fewer/);
    expect(note).toMatch(/bigger cut in one day .* is one a doctor guides/);
    expect(note).toMatch(/how their body feels/);
  });

  // On the 2026-11-26 all-day-beer run the caution came back in every session
  // for four days, on a plan the coach itself had set, and read as filler.
  it("says the caution when a plan is first made and leaves it to the plan's page after", () => {
    const note = withdrawalSafetyNote(["Beer"]);
    expect(note).toMatch(/is first being made, say once/);
    expect(note).toMatch(/leave the caution to the page/);
    expect(note).toMatch(/comes back into the conversation when a bigger cut, stopping completely or symptoms come up/);
    expect(note).not.toMatch(/comes up in a conversation, say once/);
  });

  // Michael, 2026-12-20: meet them calmly. Symptoms get one plain sentence
  // and the conversation goes on; the doctor comes with a stop or a goal.
  it("answers described symptoms calmly, keeping the doctor for stopping or cutting fast", () => {
    const note = withdrawalSafetyNote(["Beer"]);
    expect(note).toMatch(/one plain sentence, once, that this can be withdrawal and not to stop suddenly/);
    expect(note).toMatch(/carry on with what they came to talk about/);
    expect(note).toMatch(/ask about stopping completely or cutting down fast.*a doctor can make stopping safe/);
  });

  // Michael, 2026-12-21: the coach never suggests having some; continuing
  // comes up only as cutting down under a doctor. What sets an emergency is
  // having stopped or cut sharply, not the shaking itself (NHS alcohol-use
  // disorder page: visible shaking after stopping is a 999 sign).
  it("separates symptoms while still drinking from symptoms after stopping", () => {
    const note = withdrawalSafetyNote(["Beer"]);
    expect(note).not.toMatch(/usual amount/);
    expect(note).toMatch(/still drinking or using as they usually do.*you can cut down together, gradually/);
    expect(note).toMatch(/stopped or cut sharply.*shaking visibly or much worse than usual.*call emergency services now/);
    expect(note).toMatch(/confusion, seeing or hearing things that are not there, a seizure or passing out is an emergency either way/i);
  });

  it("has a short caution for the screen, with no em dash", () => {
    expect(WITHDRAWAL_CAUTION).toMatch(/doctor/i);
    expect(WITHDRAWAL_CAUTION).not.toContain("—");
  });

  it("recognises a withdrawal-risk substance from what the behavior is called", () => {
    for (const name of ["Alcohol", "Drinking", "Beer", "wine at night", "Day drinking", "Binge drinking", "drinking alcohol", "Xanax", "Benzos", "Opioids", "Oxycodone"]) {
      expect([name, nameSuggestsWithdrawalRisk(name)]).toEqual([name, true]);
    }
    // 2026-12-07 backfill dry run: a Coffee behavior with the synonym
    // "drinking coffee" matched on "drinking".
    for (const name of ["Coffee", "drinking coffee", "Drinking soda", "drinking energy drinks", "Vaping", "Energy drinks", "Soft drinks", "Cannabis", "Smoking cigarettes", "Doom scrolling", ""]) {
      expect([name, nameSuggestsWithdrawalRisk(name)]).toEqual([name, false]);
    }
  });
});
