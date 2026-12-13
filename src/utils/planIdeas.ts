import type { Strategy, StrategyItem } from "../schemas/strategy";
import { itemBehaviorIds, PLAN_KINDS, PlanInForce, planOfItem, plansInForce } from "./plansInForce";

/**
 * An idea is one suggested plan: a when, a what, and why. It is never stored
 * as such: it is a move someone suggested that the user has not answered, in a
 * proposal or in a strategy that is running, read the same way by the Plans tab
 * and the recap.
 */
export interface PlanIdea {
  strategyId: string;
  itemId: string;
  when: string;
  what: string;
  why?: string;
  behaviorIds: string[];
  /** The plan it would change, when it is about one they already have. */
  changes?: { strategyId: string; itemId: string };
}

/** How many ideas wait at once, and for how long. Older ones stay saved, unlisted. */
export const MAX_PLAN_IDEAS = 3;
export const PLAN_IDEA_DAYS = 14;

type IdeaStrategy = Pick<Strategy, "status" | "onHold" | "items" | "behaviorIds" | "ordinal" | "rounds" | "createdAt" | "source"> & {
  id: string;
};

/** When the move's current words were written: its revision's round, or the first draft. */
export const suggestedAtMillis = (
  strategy: Pick<Strategy, "rounds" | "createdAt">,
  item: Pick<StrategyItem, "textRevision">,
): number => (strategy.rounds.find((r) => r.revision === item.textRevision)?.at ?? strategy.createdAt).toMillis();

const FILLER = new Set(
  "a about after all an and any are as at be before but by can do don every for from get go going have i if in into is it its keep my no not of off on one or out put so that the then there they this to up use what when whenever where wherever while with you your".split(
    " ",
  ),
);
/** "Charge", "charges" and "charging" are one word here. */
const stem = (word: string) => word.replace(/(ing|ed|es|s|e)$/, "");
const contentWords = (text: string): Set<string> =>
  new Set(
    (text.toLowerCase().replace(/['’]/g, "").match(/[\p{L}\p{N}]+/gu) ?? [])
      .filter((w) => w.length > 1 && !FILLER.has(w))
      .map(stem),
  );

/**
 * Two plans say the same thing when they share every word, or most of the
 * shorter one's (three at least, so a word in common is not a repeat).
 */
function saysTheSame(a: string, b: string): boolean {
  const [short, long] = [contentWords(a), contentWords(b)].sort((x, y) => x.size - y.size);
  const shared = [...short].filter((w) => long.has(w)).length;
  return (shared > 0 && shared === long.size) || (shared >= 3 && shared / short.size >= 0.6);
}

/** Is every word of the plan in the idea? ("Vaseline": "Put the Vaseline on with your first drink".) */
const isAbout = (plan: string, idea: string): boolean => {
  const words = contentWords(plan);
  const said = contentWords(idea);
  return words.size > 0 && [...words].every((w) => said.has(w));
};

/**
 * The plan a suggestion would change: the one it was written to replace, or the
 * one in the same strategy it is plainly about. A plan linked to the tactic the
 * user keeps for next time is changed there, never guessed at here.
 */
export function ideaTarget(
  strategy: Pick<Strategy, "items"> & { id: string },
  item: StrategyItem,
  plans: PlanInForce[],
): PlanInForce | undefined {
  const here = plans.filter((p) => p.strategyId === strategy.id);
  if (item.replaces) return here.find((p) => p.itemId === item.replaces!.itemId);
  const linked = new Set(
    strategy.items.filter((i) => i.bindings.some((b) => b.type === "trigger_plan" && b.linked)).map((i) => i.id),
  );
  return here.find((p) => !linked.has(p.itemId) && isAbout(p.what, planOfItem(item).what));
}

/** One suggestion still open, whatever its age, with the plan it would change. */
export function planIdea(
  strategy: Pick<Strategy, "status" | "onHold" | "items" | "behaviorIds" | "ordinal"> & { id: string },
  itemId: string,
  { behaviorNames = {}, tacticTitles = {} }: { behaviorNames?: Record<string, string>; tacticTitles?: Record<string, string> } = {},
): { idea: PlanIdea; target?: PlanInForce } | undefined {
  const item = strategy.items.find((i) => i.id === itemId && i.userReview === "proposed");
  if (!item || strategy.status === "retired") return undefined;
  const target = ideaTarget(strategy, item, plansInForce([strategy], behaviorNames, tacticTitles));
  return {
    idea: {
      strategyId: strategy.id,
      itemId,
      ...planOfItem(item, behaviorNames, tacticTitles),
      ...(item.why?.trim() ? { why: item.why.trim() } : {}),
      behaviorIds: itemBehaviorIds(item, strategy.behaviorIds),
      ...(target ? { changes: { strategyId: target.strategyId, itemId: target.itemId } } : {}),
    },
    target,
  };
}

/**
 * The ideas to show now, newest first: at most `MAX_PLAN_IDEAS`, none older
 * than `PLAN_IDEA_DAYS`, and none that repeats a plan in place or another idea.
 * An experiment the app put together ("A week without coffee") is one thing to
 * start or not, so its lines are not ideas.
 */
export function planIdeas(
  strategies: IdeaStrategy[],
  {
    now,
    behaviorNames = {},
    tacticTitles = {},
  }: { now: Date; behaviorNames?: Record<string, string>; tacticTitles?: Record<string, string> },
): PlanIdea[] {
  const oldest = now.getTime() - PLAN_IDEA_DAYS * 86_400_000;
  const plans = plansInForce(strategies, behaviorNames, tacticTitles);

  const waiting = strategies
    .filter((s) => (s.status === "draft" && s.source.authoredBy !== "system") || (s.status === "active" && !s.onHold))
    .flatMap((s) =>
      s.items
        .filter((i) => i.userReview === "proposed" && PLAN_KINDS.has(i.kind) && suggestedAtMillis(s, i) >= oldest)
        .map((item) => ({ idea: planIdea(s, item.id, { behaviorNames, tacticTitles })!.idea, at: suggestedAtMillis(s, item) })),
    )
    .sort((a, b) => b.at - a.at)
    .map(({ idea }) => idea);

  const shown: PlanIdea[] = [];
  for (const idea of waiting) {
    if (shown.length === MAX_PLAN_IDEAS) break;
    // A change reads like the plan it changes; only the other plans count.
    const others = plans.filter((p) => p.itemId !== idea.changes?.itemId || p.strategyId !== idea.changes?.strategyId);
    if ([...others, ...shown].some((p) => saysTheSame(p.what, idea.what))) continue;
    shown.push(idea);
  }
  return shown;
}
