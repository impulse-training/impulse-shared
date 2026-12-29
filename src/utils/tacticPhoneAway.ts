import type { Plan, Tactic } from "../schemas";

const PHONE = String.raw`(?:(?:your|the|my|this)\s+)?(?:mobile\s+|cell\s+|smart)?(?:i?phone|device)\b`;
const PLACE = String.raw`(?:room|bedroom|bathroom|hall|hallway|kitchen|basement|garage|office|drawer|cupboard|closet|cabinet|wardrobe|box|bag|backpack|car|locker|safe|charger|dock)`;
const OUT_OF_REACH = String.raw`\b(?:away|down|across|outside|upstairs|downstairs|behind|out\s+of|(?:in|into|on|to)\s+(?:\w+\s+){0,3}?${PLACE})\b`;
/** The rest of the same instruction: not past a comma, an "and" or a "then". */
const SAME_CLAUSE = String.raw`(?:(?!\b(?:and|then|while|before|after)\b)[^.,;:!?\n]){0,40}?`;

const PHONE_AWAY = new RegExp(
  [
    // "Put your phone on the charger across the room", "Dock the phone in the hall"
    String.raw`\b(?:put|place|set|dock|move|drop|stash|lock|hide|plug|keep|charge)\s+${PHONE}${SAME_CLAUSE}${OUT_OF_REACH}`,
    // "Put away your phone", "Put down the phone"
    String.raw`\b(?:put|set)\s+(?:away|down)\s+${PHONE}`,
    // "Leave your phone in the kitchen", "Leave your phone and go outside"
    String.raw`\bleave\s+${PHONE}(?!\s+on\b(?!\s+(?:\w+\s+){0,3}?${PLACE}\b))`,
    // "Walk away from your phone"
    String.raw`\b(?:walk|step|move|get|go|stay)\s+away\s+from\s+${PHONE}`,
    String.raw`\bwithout\s+${PHONE}`,
  ].join("|"),
  "gi",
);
/** A title that names the state: "Phone across the room". */
const PHONE_AWAY_TITLE = new RegExp(
  String.raw`^\W*${PHONE}${SAME_CLAUSE}${OUT_OF_REACH}`,
  "i",
);
const NEGATED = /\b(?:don['’]?t|do\s+not|never|instead\s+of|avoid)\s+(?:\w+\s+)?$/i;

function tellsPhoneAway(text: string | undefined): boolean {
  if (!text) return false;
  for (const match of text.matchAll(PHONE_AWAY)) {
    if (!NEGATED.test(text.slice(0, match.index))) return true;
  }
  return false;
}

/**
 * Whether doing this tactic means leaving the phone: "Dock the phone across
 * the room". Nobody can tap "Mark completed" or answer a question on a phone
 * they have just put away, so such a tactic counts as done once it is started
 * and the debrief comes later (decided 2026-12-14).
 *
 * Read from the tactic's own words rather than stored, so it holds for the
 * tactics members and the coach have already written. A tactic any of whose
 * steps needs the phone (a timer, audio, a photo) is not one, and neither is a
 * device-restart tactic, which completes itself when the phone comes back on.
 */
export function tacticPutsPhoneAway(
  tactic:
    | Partial<Pick<Tactic, "title" | "description" | "steps" | "completionTrigger">>
    | null
    | undefined,
): boolean {
  if (!tactic || tactic.completionTrigger) return false;
  const steps = tactic.steps ?? [];
  if (steps.length === 0) return false;
  const needsPhone = steps.some(
    (step) =>
      (step.mode ?? "default") !== "default" ||
      !!(step as { durationSeconds?: number }).durationSeconds ||
      !!(step as { requiresPhotoVerification?: boolean })
        .requiresPhotoVerification,
  );
  if (needsPhone) return false;
  return (
    PHONE_AWAY_TITLE.test(tactic.title ?? "") ||
    [tactic.title, tactic.description, ...steps.map((s) => s.text)].some(
      tellsPhoneAway,
    )
  );
}

/** Whether the last thing a plan asks for is to put the phone away. */
export function planEndsPhoneAway(
  plan:
    | { tactics?: unknown; tacticsByPath?: unknown }
    | Plan
    | null
    | undefined,
): boolean {
  const refs = ((plan as { tactics?: unknown } | undefined)?.tactics ??
    []) as { path?: string }[];
  const byPath = ((plan as { tacticsByPath?: unknown } | undefined)
    ?.tacticsByPath ?? {}) as Record<string, Tactic | undefined>;
  const lastPath = Array.isArray(refs) ? refs[refs.length - 1]?.path : undefined;
  return tacticPutsPhoneAway(lastPath ? byPath[lastPath] : undefined);
}
