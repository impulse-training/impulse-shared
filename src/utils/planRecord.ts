import type { PlanMoment } from "../schemas/planMoment";
import type { PlanInForce } from "./plansInForce";

/** How often a plan came up, whether they did it, and what came after. Counts, never a score. */
export interface PlanRecord {
  cameUp: number;
  /** Did the WHAT, in full or in part. */
  did: number;
  didNot: number;
  /** Of the times they did it: what came after, where they said. */
  heldAfter: number;
  actedAfter: number;
}

/** A plan in place now with how it has gone, as the looking-back screen reads it. */
export type PlanWithRecord = PlanInForce & { record?: PlanRecord };

/** Plans are told apart by strategy and move. */
export const planKey = (p: { strategyId: string; itemId: string }) => `${p.strategyId}/${p.itemId}`;

export function planRecords(
  moments: Array<Pick<PlanMoment, "strategyId" | "itemId" | "did" | "after">>,
): Record<string, PlanRecord> {
  const out: Record<string, PlanRecord> = {};
  for (const m of moments) {
    const r = (out[planKey(m)] ??= { cameUp: 0, did: 0, didNot: 0, heldAfter: 0, actedAfter: 0 });
    r.cameUp++;
    if (m.did === "no") r.didNot++;
    if (m.did !== "yes" && m.did !== "partly") continue;
    r.did++;
    if (m.after === "held") r.heldAfter++;
    if (m.after === "acted") r.actedAfter++;
  }
  return out;
}

const times = (n: number) => (n === 1 ? "once" : n === 2 ? "twice" : `${n} times`);

/**
 * A plan's record in plain words. What came after is said only for the times
 * they told us, and the rest are named as not known, so a gap never reads as
 * a result.
 */
export function describePlanRecord(record: PlanRecord | undefined): string {
  if (!record?.cameUp) return "Hasn't come up yet.";
  const parts = [`Came up ${times(record.cameUp)}.`];
  if (record.did) parts.push(`You did it ${times(record.did)}.`);
  else if (record.didNot) parts.push(`You didn't do it ${record.didNot === 1 ? "that time" : times(record.didNot)}.`);
  const after = [
    record.heldAfter && `held off ${times(record.heldAfter)}`,
    record.actedAfter && `went ahead ${times(record.actedAfter)}`,
  ].filter(Boolean);
  if (after.length) {
    const unsaid = record.did - record.heldAfter - record.actedAfter;
    parts.push(`After that you ${after.join(" and ")}${unsaid ? `, and didn't say ${times(unsaid)}` : ""}.`);
  }
  return parts.join(" ");
}
