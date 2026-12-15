import { z } from "zod";
import type { StrategyBinding, StrategyItem } from "../schemas/strategy";
import { describeDays, planOfItem } from "./plansInForce";

/**
 * The WHEN of a plan as the user sets it: the urge for a behavior, a moment in
 * their words, or a time of day. "same" keeps the plan's own (an edit of the
 * what only).
 */
export const planWhenSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("urge"), behaviorId: z.string().min(1) }),
  z.object({ kind: z.literal("moment"), text: z.string().trim().min(1).max(120) }),
  z.object({
    kind: z.literal("time"),
    time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
    /** 0 = Sunday. */
    weekdays: z.array(z.number().int().min(0).max(6)).min(1),
  }),
  z.object({ kind: z.literal("same") }),
]);
export type PlanWhen = z.infer<typeof planWhenSchema>;

export const planInputSchema = z.object({
  when: planWhenSchema,
  what: z.string().trim().min(1).max(200),
  /** The library tactic the what came from, when they picked an idea. */
  tacticId: z.string().min(1).optional(),
});
export type PlanInput = z.infer<typeof planInputSchema>;

type PlanMove = Omit<StrategyItem, "id" | "userReview" | "userReviewedAt" | "textRevision">;

const asWhen = (text: string) => `When ${text.replace(/^when(ever)?\s+/i, "").replace(/[\s,.:]+$/, "")}`;
const recapQuestionFor = (what: string) => `Did you do this: ${what.replace(/[.?!]+$/, "")}?`;

function whenAndBinding(
  when: Exclude<PlanWhen, { kind: "same" }>,
  what: string,
  tacticId: string | undefined,
  behaviorNames: Record<string, string>,
): { when: string; kind: StrategyItem["kind"]; binding: StrategyBinding } {
  // Their own words are a step of the plan; a tactic is opened as itself.
  const action = {
    tacticIds: tacticId ? [tacticId] : [],
    scopedSteps: tacticId ? [] : [{ id: "what", text: what, authoredBy: "user" as const }],
  };
  switch (when.kind) {
    case "urge": {
      const name = behaviorNames[when.behaviorId];
      return {
        when: name ? `When the urge for ${name} comes` : "When the urge comes",
        kind: "moment",
        binding: { type: "trigger_plan", urgeOf: when.behaviorId, behaviorIds: [when.behaviorId], ...action },
      };
    }
    case "moment": {
      const text = asWhen(when.text);
      return {
        when: text,
        kind: "moment",
        binding: { type: "trigger_plan", triggerText: text.slice("When ".length), behaviorIds: [], ...action },
      };
    }
    case "time": {
      const everyDay = new Set(when.weekdays).size === 7;
      return {
        when: `${describeDays(when.weekdays)} at ${when.time}`,
        kind: "boundary",
        // Carried as a line with a reminder: the app brings it up then, and the
        // evening recap asks about it. A scheduled plan needs a library tactic.
        binding: {
          type: "boundary",
          rule: what,
          recapQuestion: recapQuestionFor(what),
          start: { kind: "clock", time: when.time },
          ...(everyDay ? {} : { weekdays: [...new Set(when.weekdays)].sort((a, b) => a - b) }),
          behaviorIds: [],
          tracksStreak: false,
          reminder: { time: when.time },
        },
      };
    }
  }
}

/** The plan's bindings saying the new what, with the when left as it was. */
function withWhat(b: StrategyBinding, what: string, tacticId: string | undefined): StrategyBinding {
  if (b.type === "boundary") return { ...b, rule: what, recapQuestion: recapQuestionFor(what) };
  if (b.type !== "trigger_plan") return b;
  // What they change here is theirs from now on, not the plan it was linked to.
  const { linked: _l, ...rest } = b;
  return {
    ...rest,
    tacticIds: tacticId ? [tacticId] : [],
    scopedSteps: tacticId ? [] : [{ id: "what", text: what, authoredBy: "user" }],
  };
}

/**
 * The move that carries a plan the user wrote or edited. No model is involved:
 * what they typed is what is saved. `current` is the plan being edited.
 */
export function planToMove(
  input: PlanInput,
  behaviorNames: Record<string, string>,
  current?: StrategyItem,
): PlanMove {
  const what = input.what.trim();
  if (input.when.kind === "same") {
    if (!current) throw new Error("a new plan needs a when");
    const when = planOfItem(current, behaviorNames).when;
    return {
      text: `${when}: ${what}`,
      when,
      what,
      kind: current.kind,
      fidelity: "exact",
      bindings: current.bindings.map((b) => withWhat(b, what, input.tacticId)),
    };
  }
  const { when, kind, binding } = whenAndBinding(input.when, what, input.tacticId, behaviorNames);
  // Setting up once, and a behavior's goal, are not the when: they stay.
  const kept = (current?.bindings ?? []).filter((b) => b.type === "setup" || b.type === "goal");
  return { text: `${when}: ${what}`, when, what, kind, fidelity: "exact", bindings: [binding, ...kept] };
}

/**
 * A suggested plan as it goes in when the user says yes, in the words they
 * read. A time with no library tactic would compile to nothing (a scheduled
 * plan needs one to open), so it is carried as a line with a reminder, like a
 * time they set themselves.
 */
export function ideaToMove(
  item: StrategyItem,
  behaviorNames: Record<string, string>,
  tacticTitles: Record<string, string> = {},
): PlanMove {
  const { when, what } = planOfItem(item, behaviorNames, tacticTitles);
  const timed = item.bindings.find((b) => b.type === "scheduled_plan");
  if (timed?.type === "scheduled_plan" && !timed.existingPlanId && timed.tacticIds.length === 0) {
    const pad = (n: number) => String(n).padStart(2, "0");
    const move = planToMove(
      { when: { kind: "time", time: `${pad(timed.hour)}:${pad(timed.minute)}`, weekdays: timed.weekdays }, what },
      behaviorNames,
      item,
    );
    return { ...move, ...(item.why ? { why: item.why } : {}) };
  }
  const { id: _i, userReview: _r, userReviewedAt: _at, textRevision: _t, replaces: _p, ...move } = item;
  return { ...move, when, what };
}
