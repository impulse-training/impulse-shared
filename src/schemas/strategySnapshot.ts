import { z } from "zod";
import { timestampSchema } from "../utils/timestampSchema";
import { strategyItemKindSchema } from "./strategy";

/**
 * One plan's state inside a strategy snapshot — display-oriented and
 * self-contained, so a past strategy renders without fetching live plan docs
 * (which may since have been renamed, re-tacticked, or deleted).
 */
export const strategyPlanSnapshotSchema = z.object({
  /** Full doc path relative to users/{uid}/, e.g. "triggers/abc/plans/xyz". */
  planPath: z.string().min(1),
  planId: z.string().min(1),
  name: z.string(),
  /** Which plan family this instance lives under. */
  parentType: z.enum(["trigger", "behavior"]),
  parentId: z.string().min(1),
  /** Trigger title / behavior name at snapshot time. */
  parentLabel: z.string().optional(),
  isActive: z.boolean(),
  behaviorIds: z.array(z.string()).optional(),
  /** Tactic titles at snapshot time (falls back to ids when unhydrated). */
  tacticTitles: z.array(z.string()),
});
export type StrategyPlanSnapshot = z.infer<typeof strategyPlanSnapshotSchema>;

/** One move in force that day, from a strategy they were running. */
export const strategyMoveSnapshotSchema = z.object({
  strategyId: z.string().min(1),
  strategyTitle: z.string(),
  itemId: z.string().min(1),
  kind: strategyItemKindSchema,
  text: z.string(),
  behaviorIds: z.array(z.string()),
});
export type StrategyMoveSnapshot = z.infer<typeof strategyMoveSnapshotSchema>;

/** What changed among the moves since the previous snapshot. */
export const strategyMoveChangesSchema = z.object({
  added: z.array(strategyMoveSnapshotSchema),
  removed: z.array(strategyMoveSnapshotSchema),
  reworded: z.array(z.object({ before: z.string(), after: strategyMoveSnapshotSchema })),
});
export type StrategyMoveChanges = z.infer<typeof strategyMoveChangesSchema>;

export const strategyFieldChangeSchema = z.object({
  field: z.string(),
  before: z.string().optional(),
  after: z.string().optional(),
});

export const strategyPlanChangeSchema = z.object({
  planPath: z.string(),
  name: z.string(),
  /**
   * Parent identity, carried so the change prose can name the plan by what it
   * belongs to (plans are rarely named). Optional: snapshots written before
   * this field existed don't have it.
   */
  parentType: z.enum(["trigger", "behavior"]).optional(),
  parentId: z.string().optional(),
  parentLabel: z.string().optional(),
  changes: z.array(strategyFieldChangeSchema).min(1),
});

/** Structured diff vs the previous strategy snapshot, keyed by planPath. */
export const strategyChangesSchema = z.object({
  added: z.array(strategyPlanSnapshotSchema),
  removed: z.array(strategyPlanSnapshotSchema),
  changed: z.array(strategyPlanChangeSchema),
});
export type StrategyChanges = z.infer<typeof strategyChangesSchema>;

/**
 * An immutable-ish snapshot of the user's full plan state at a point in time,
 * debounced to one doc per local day: users/{uid}/planHistory/{dateString}.
 * Same-day edits overwrite the day's doc (re-snapshotting and re-diffing
 * against the last PRIOR day's strategy); the first edit on a later day
 * creates a new doc. The newest doc is "the current strategy" until then.
 */
export const strategySnapshotSchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  /** Local ISO date (YYYY-MM-DD); also the doc ID. */
  dateString: z.string(),
  plans: z.array(strategyPlanSnapshotSchema),
  activePlanCount: z.number().int().nonnegative(),
  /**
   * The moves of every strategy running that day. Absent on snapshots from
   * before moves were recorded (2026-12-12): those days' moves are unknown,
   * which is not the same as having none.
   */
  moves: z.array(strategyMoveSnapshotSchema).optional(),
  /** Absent when the previous snapshot's moves are unknown. */
  moveChanges: strategyMoveChangesSchema.optional(),
  /** dateString of the snapshot this doc's changes are diffed against. */
  previousStrategyDate: z.string().optional(),
  changes: strategyChangesSchema,
  /** Deterministic human-friendly "what changed" prose. */
  changeSummary: z.string(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
});
export type StrategySnapshot = z.infer<typeof strategySnapshotSchema>;

export const isStrategySnapshot = (value: unknown): value is StrategySnapshot =>
  strategySnapshotSchema.safeParse(value).success;
