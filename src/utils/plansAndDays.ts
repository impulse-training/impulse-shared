import {
  acceptedStrategyItems,
  DAILY_STRATEGY_KINDS,
  DateWindow,
  Strategy,
  strategyIsRunning,
} from "../schemas/strategy";
import {
  StrategyMoveChanges,
  StrategyMoveSnapshot,
  StrategyPlanSnapshot,
  StrategySnapshot,
} from "../schemas/strategySnapshot";
import { itemBehaviorIds } from "./plansInForce";

type StrategyForMoves = Pick<Strategy, "title" | "status" | "items" | "behaviorIds" | "onHold"> & { id: string };

/** The moves in force: accepted lines, routines and in-the-moment plans of every running strategy, in a stable order. */
export function runningMoves(strategies: StrategyForMoves[]): StrategyMoveSnapshot[] {
  return strategies
    .filter(strategyIsRunning)
    .flatMap((s) =>
      acceptedStrategyItems(s)
        .filter((i) => (DAILY_STRATEGY_KINDS as readonly string[]).includes(i.kind))
        .map((i) => ({
          strategyId: s.id,
          strategyTitle: s.title,
          itemId: i.id,
          kind: i.kind,
          text: i.text,
          behaviorIds: itemBehaviorIds(i, s.behaviorIds),
        })),
    )
    .sort((a, b) => moveKey(a).localeCompare(moveKey(b)));
}

const moveKey = (m: Pick<StrategyMoveSnapshot, "strategyId" | "itemId">) => `${m.strategyId}/${m.itemId}`;

export function diffMoves(before: StrategyMoveSnapshot[], after: StrategyMoveSnapshot[]): StrategyMoveChanges {
  const was = new Map(before.map((m) => [moveKey(m), m]));
  const is = new Set(after.map(moveKey));
  return {
    added: after.filter((m) => !was.has(moveKey(m))),
    removed: before.filter((m) => !is.has(moveKey(m))),
    reworded: after.flatMap((m) => {
      const prev = was.get(moveKey(m));
      return prev && prev.text !== m.text ? [{ before: prev.text, after: m }] : [];
    }),
  };
}

export const isEmptyMoveChanges = (c: StrategyMoveChanges): boolean =>
  !c.added.length && !c.removed.length && !c.reworded.length;

/** More than this many at once is a strategy starting or stopping, and reads better as a count. */
const MOVES_SPELLED_OUT = 3;

function moveSentences(verb: string, moves: StrategyMoveSnapshot[]): string[] {
  if (moves.length <= MOVES_SPELLED_OUT) return moves.map((m) => `${verb}: ${m.text.replace(/[.\s]+$/, "")}.`);
  const byStrategy = new Map<string, StrategyMoveSnapshot[]>();
  for (const m of moves) byStrategy.set(m.strategyId, [...(byStrategy.get(m.strategyId) ?? []), m]);
  return [...byStrategy.values()].map(
    (ms) => `${verb} ${ms.length} plan${ms.length === 1 ? "" : "s"} in "${ms[0].strategyTitle}".`,
  );
}

/** What changed among their moves, in plain words. Empty when nothing did. */
export function summarizeMoveChanges(c: StrategyMoveChanges): string {
  return [
    ...moveSentences("Added", c.added),
    ...moveSentences("Removed", c.removed),
    ...c.reworded.map((r) => `Changed to: ${r.after.text.replace(/[.\s]+$/, "")}.`),
  ].join(" ");
}

/** One day's confirmed totals, by behavior, in the daySummary's units. */
export interface RecordedDay {
  dateString: string;
  totals: Record<string, number>;
}

export interface CombinationTotals {
  /** Days with a total for this behavior. */
  days: number;
  average: number;
  lowest: number;
  highest: number;
}

/** The days lived with one set of plans, wherever they fall. */
export interface PlanCombination {
  moves: StrategyMoveSnapshot[];
  plans: StrategyPlanSnapshot[];
  /** Every stretch it was in place, oldest first. */
  spans: DateWindow[];
  daysInPlace: number;
  daysRecorded: number;
  totalsByBehaviorId: Record<string, CombinationTotals>;
  isCurrent: boolean;
}

const addDays = (dateString: string, n: number): string => {
  const d = new Date(`${dateString}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

const daysBetween = (from: string, to: string): number =>
  Math.round((Date.parse(`${to}T12:00:00Z`) - Date.parse(`${from}T12:00:00Z`)) / 86_400_000);

/**
 * How the days went under each set of plans they had, newest set first. It
 * describes; it says nothing about why. A day the plans changed was lived
 * partly under each set, so it counts for neither. Days before moves were
 * recorded are left out: what was in place then is unknown.
 */
export function plansAndDays(
  snapshots: Pick<StrategySnapshot, "dateString" | "plans" | "moves">[],
  recorded: RecordedDay[],
  throughDateString: string,
): PlanCombination[] {
  const ordered = [...snapshots].sort((a, b) => a.dateString.localeCompare(b.dateString));
  const byKey = new Map<string, PlanCombination & { values: Record<string, number[]> }>();
  ordered.forEach((snapshot, i) => {
    if (!snapshot.moves) return;
    const plans = snapshot.plans.filter((p) => p.isActive);
    const key = JSON.stringify([
      snapshot.moves.map((m) => [moveKey(m), m.text]).sort(),
      plans.map((p) => [p.planPath, p.tacticTitles]).sort(),
    ]);
    const entry = byKey.get(key) ?? {
      moves: snapshot.moves,
      plans,
      spans: [],
      daysInPlace: 0,
      daysRecorded: 0,
      totalsByBehaviorId: {},
      isCurrent: false,
      values: {},
    };
    // Re-inserted, so the map runs in order of when each set was last in place.
    byKey.delete(key);
    byKey.set(key, entry);
    entry.isCurrent = i === ordered.length - 1;
    const from = addDays(snapshot.dateString, 1);
    const next = ordered[i + 1];
    const to = next ? addDays(next.dateString, -1) : throughDateString;
    if (to < from) return;
    entry.spans.push({ fromDateString: from, toDateString: to });
    entry.daysInPlace += daysBetween(from, to) + 1;
    for (const day of recorded) {
      if (day.dateString < from || day.dateString > to) continue;
      entry.daysRecorded += 1;
      for (const [id, value] of Object.entries(day.totals)) (entry.values[id] ??= []).push(value);
    }
  });
  return [...byKey.values()].reverse().map(({ values, ...entry }) => ({
    ...entry,
    totalsByBehaviorId: Object.fromEntries(
      Object.entries(values).map(([id, v]) => [
        id,
        { days: v.length, average: v.reduce((a, b) => a + b, 0) / v.length, lowest: Math.min(...v), highest: Math.max(...v) },
      ]),
    ),
  }));
}
