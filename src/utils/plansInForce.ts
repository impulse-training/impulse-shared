import {
  Strategy,
  StrategyItem,
  acceptedStrategyItems,
  describeBoundaryAnchor,
} from "../schemas/strategy";

/**
 * The user's plans: a WHEN and a WHAT each. Nothing here is stored. A plan is
 * a move the user said yes to in a strategy that is running, so "my plans" is
 * always exactly what is in place now, and the daily record (planHistory
 * `moves`) and the recap keep reading the same moves.
 */
export interface PlanInForce {
  strategyId: string;
  itemId: string;
  when: string;
  what: string;
  kind: StrategyItem["kind"];
  behaviorIds: string[];
}

/** Moves that are something to do at some moment; the rest are background or a one-off. */
export const PLAN_KINDS: ReadonlySet<StrategyItem["kind"]> = new Set(["moment", "fallback", "boundary", "routine"]);

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function describeDays(weekdays: number[] | undefined): string {
  const days = [...new Set(weekdays ?? [])].sort((a, b) => a - b);
  if (days.length === 0 || days.length === 7) return "Every day";
  if (days.join() === "1,2,3,4,5") return "Weekdays";
  if (days.join() === "0,6") return "Weekends";
  return days.map((d) => DAY_NAMES[d]).join(", ");
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const clock = (hour: number, minute: number) =>
  `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;

/** The WHEN of a move written before it carried one, from how the app carries the move. */
function whenFromBindings(item: StrategyItem, behaviorNames: Record<string, string>): string {
  for (const b of item.bindings) {
    if (b.type === "trigger_plan") {
      if (b.triggerText?.trim()) return capitalize(b.triggerText.trim());
      if (b.urgeOf) {
        const name = behaviorNames[b.urgeOf];
        return name ? `When the urge for ${name} comes` : "When the urge comes";
      }
      // A plan they already had is carried under its situation: its words are the when.
      if (b.linked && b.tacticIds.length) return item.text;
    }
    if (b.type === "scheduled_plan") return `${describeDays(b.weekdays)} at ${clock(b.hour, b.minute)}`;
    if (b.type === "boundary") {
      const span = [
        b.start && `from ${describeBoundaryAnchor(b.start)}`,
        b.end && `until ${describeBoundaryAnchor(b.end)}`,
      ]
        .filter(Boolean)
        .join(" ");
      const days = b.weekdays?.length ? describeDays(b.weekdays) : "";
      return capitalize([days, span, b.context?.trim()].filter(Boolean).join(", ") || "Every day");
    }
  }
  return item.kind === "moment" ? "When the urge comes" : item.kind === "fallback" ? "If it falls through" : "Every day";
}

/** The behaviors a move is about: the ones it names, or else its strategy's. */
export function itemBehaviorIds(item: StrategyItem, strategyBehaviorIds: string[]): string[] {
  const ids = item.bindings.flatMap((b) =>
    b.type === "goal" ? [b.behaviorId] : b.type === "trigger_plan" && b.urgeOf ? [b.urgeOf] : "behaviorIds" in b ? b.behaviorIds : [],
  );
  return ids.length ? [...new Set(ids)] : strategyBehaviorIds;
}

/** The tactic a carried-over plan is done with; its own words only say when. */
export function linkedTacticId(item: StrategyItem): string | undefined {
  if (item.what?.trim()) return undefined;
  return item.bindings.flatMap((b) => (b.type === "trigger_plan" && b.linked ? b.tacticIds : []))[0];
}

/** A move's WHEN and WHAT: as written, or worked out for moves that predate them. */
export function planOfItem(
  item: StrategyItem,
  behaviorNames: Record<string, string> = {},
  tacticTitles: Record<string, string> = {},
): { when: string; what: string } {
  return {
    when: item.when?.trim() || whenFromBindings(item, behaviorNames),
    what: item.what?.trim() || tacticTitles[linkedTacticId(item) ?? ""]?.trim() || item.text,
  };
}

/** Every plan in place now, across all the user's running strategies, in their order. */
export function plansInForce(
  strategies: Array<Pick<Strategy, "status" | "onHold" | "items" | "behaviorIds" | "ordinal"> & { id: string }>,
  behaviorNames: Record<string, string> = {},
  tacticTitles: Record<string, string> = {},
): PlanInForce[] {
  return strategies
    .filter((s) => s.status === "active" && !s.onHold)
    .sort((a, b) => (a.ordinal ?? Infinity) - (b.ordinal ?? Infinity))
    .flatMap((s) =>
      acceptedStrategyItems(s)
        .filter((item) => PLAN_KINDS.has(item.kind))
        .map((item) => ({
          strategyId: s.id,
          itemId: item.id,
          ...planOfItem(item, behaviorNames, tacticTitles),
          kind: item.kind,
          behaviorIds: itemBehaviorIds(item, s.behaviorIds),
        })),
    );
}
