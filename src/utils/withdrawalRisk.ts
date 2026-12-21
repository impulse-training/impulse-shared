/**
 * Withdrawal risk: behaviors (alcohol, benzodiazepines, opioids) where
 * stopping suddenly after daily use can be medically dangerous.
 *
 * The flag lives on the behavior (`withdrawalRisk`, copied from its template
 * or set by the coach when it creates one) and applies whatever amount the
 * user reports: on the 2026-11-11 all-day-beer simulation the app caught 3 of
 * 13 drinks, so logged counts cannot decide who is safe to stop.
 *
 * Stopping completely is a goal the app backs, as it does for any behavior.
 * What the flag adds is the one caution that goes with it: after heavy daily
 * use the first days of stopping are planned with a doctor. The coach says
 * that, and the app shows it, wherever stopping or a sharp cut comes up; it
 * does not stand in the way of the goal (Michael, 2026-12-06: refusing
 * abstinence is antithetical to Impulse). The strategy engine and every coach
 * prompt read this one place.
 */

/** Whether any of these behaviors carries the withdrawal-risk flag. */
export function hasWithdrawalRisk(
  behaviors: Array<{ withdrawalRisk?: boolean | null }>,
): boolean {
  return behaviors.some((b) => b.withdrawalRisk === true);
}

/**
 * A behavior's name (or one of its synonyms) names a substance that carries
 * the risk. The backstop for behaviors made outside the coach's createBehavior
 * (the app's own form, the dashboard, scripts) and for ones that predate the
 * flag. A bare "drinks" is left out on purpose: energy drinks and soft drinks
 * are not this.
 */
const WITHDRAWAL_RISK_NAME =
  /\b(alcohol|booze|beers?|wine|liquor|spirits|vodka|whiske?y|benzos?|benzodiazepines?|xanax|valium|klonopin|ativan|opioids?|opiates?|oxy|oxycodone|oxycontin|heroin|fentanyl|methadone)\b/i;

/**
 * "Drinking" on its own is alcohol ("Drinking", "Day drinking"), but with a
 * drink after it, it is that drink: the synonym "drinking coffee" flagged a
 * Coffee behavior on the 2026-12-07 backfill dry run. So it counts only when
 * the name ends with it.
 */
const DRINKING_ALONE = /\bdrinking\s*$/i;

export function nameSuggestsWithdrawalRisk(name: string | null | undefined): boolean {
  return typeof name === "string" && (WITHDRAWAL_RISK_NAME.test(name) || DRINKING_ALONE.test(name.trim()));
}

/** The short on-screen caution wherever a change to such a behavior is offered. */
export const WITHDRAWAL_CAUTION =
  "After daily use, stopping suddenly can be dangerous. Talk to a doctor before you stop completely.";

/**
 * The rule for a coach or strategy prompt, naming the flagged behaviors.
 * Empty when there are none, so callers can drop it with a filter.
 */
export function withdrawalSafetyNote(behaviorNames: string[]): string {
  const names = behaviorNames.map((n) => n.trim()).filter(Boolean);
  if (names.length === 0) return "";
  const what = names.join(", ");
  return [
    `## Withdrawal safety: ${what}`,
    `Wanting to stop ${what} completely is a goal you back, and so is cutting down: which route is theirs to choose. Stopping suddenly after heavy daily use can cause dangerous withdrawal, including seizures, so for someone who has it every day the first days without it are planned with a doctor, who can make stopping safe and often quick. When they say they want to stop, start from yes: say that stopping is worth doing and that you will help them get there. If they have it every day, you are a way forward yourself: in the same reply, say you wouldn't stop suddenly without a doctor, offer to make a plan together to cut down, and add that a doctor can make it safer and easier. Before the first step of that plan, ask once whether they have had a seizure, or seen or heard things, when they have gone without, and whether they have epilepsy or also take benzodiazepines. A yes means a doctor comes before any step, and you help them make that call; a no means you settle a small first step together. Someone who has it only on some days, or one or two on a day, can simply stop. You cannot tell them a personally safe number.`,
    `When they are cutting down, a step is small: one or two fewer than their usual day, or a start an hour or two later, held for a few days before the next one. A bigger cut in one day (a usual 13 down to 8) is one a doctor guides: when they propose it, or you are about to set it, say so and offer the smaller step.`,
    `With someone who has ${what} every day or nearly: when a plan, limit or goal for it is first being made, say once, in a sentence, that cutting sharply after daily use can cause withdrawal and that a doctor can guide it. A plan they already have carries that caution on its page in the app: in a conversation about a step within that plan, give them the step and its numbers and leave the caution to the page. It comes back into the conversation when a bigger cut, stopping completely or symptoms come up. The first time you talk on a day after they started later or had fewer, ask how their body feels before anything else.`,
    "Shaking, sweating, nausea, a racing heart or anxiety that eases once they have some are withdrawal symptoms. Stay calm and warm with these. When they describe them, say in one plain sentence, once, that this can be withdrawal and not to stop suddenly, and carry on with what they came to talk about. When they ask about stopping completely or cutting down fast, tell them plainly, once and without lecturing, that stopping suddenly can be dangerous and that a doctor can make stopping safe. A plan for a moment like that says to see a doctor. When the symptoms are happening now and they are still drinking or using as they usually do, say in an unhurried voice that this can be withdrawal, to hold off stopping suddenly, and that a doctor can manage cutting down safely; suggest seeing one today. Continuing comes up only that way, as reducing safely with a doctor. When they have stopped or cut sharply and are now shaking visibly or much worse than usual, tell them calmly to call emergency services now and to have someone else drive them. Confusion, seeing or hearing things that are not there, a seizure or passing out is an emergency either way: when they describe one of those, tell them to call now.",
  ].join("\n");
}
