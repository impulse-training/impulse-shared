import { z } from "zod";
import { timestampSchema } from "../utils/timestampSchema";

/**
 * One row of the journal: users/{uid}/entries/{id}.
 *
 * The journal is this collection in time order, and nothing else. A day is not
 * a list of sessions: it is what happened, each thing at the time it happened.
 * A conversation is one row, a behavior logged an hour later is another, and
 * what the user said they would do is a third, even when all three belong to
 * the same urge (`momentId`) or none does.
 *
 * TWO SORTS OF ROW
 *
 * A `derived` row is a copy of something stored elsewhere (a session, a
 * behavior log). The server writes it under an id made from its source, so
 * writing it twice lands on the same doc and the whole set can be rebuilt.
 *
 * An `original` row exists only here: a decision, the answer to "did you do
 * it?", a note. A rebuild must leave these alone. Each kind's origin is fixed
 * in its schema, so a row can never claim the wrong one.
 */
const entryBaseSchema = z.object({
  id: z.string().optional(),
  userId: z.string(),
  /** When it happened, which is where it sits in the journal. */
  at: timestampSchema,
  /** The user's local day (YYYY-MM-DD) of `at`. */
  dateString: z.string(),
  /** The urge this belongs to (users/{uid}/moments/{id}), when it belongs to one. */
  momentId: z.string().optional(),
  /** The conversation it came from or is (users/{uid}/sessions/{id}). */
  conversationId: z.string().optional(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
});

const derived = { origin: z.literal("derived") };
const original = { origin: z.literal("original") };

/** A bounded conversation with the coach, typed or spoken. Shown as one row, whatever its length. */
export const conversationEntrySchema = entryBaseSchema.extend({
  kind: z.literal("conversation"),
  ...derived,
  conversationId: z.string(),
  data: z.object({
    /** The session's type ("impulse", "recap", "general"...), for the row's icon and label. */
    sessionType: z.string(),
    mode: z.enum(["text", "voice"]),
    title: z.string(),
    /** Null until the conversation has been summarised. */
    summary: z.string().nullable(),
    /** A call's length. Absent for a typed conversation. */
    durationSeconds: z.number().nonnegative().optional(),
  }),
});

/** A behavior the user logged. */
export const behaviorEntrySchema = entryBaseSchema.extend({
  kind: z.literal("behavior"),
  ...derived,
  data: z.object({
    logId: z.string(),
    behaviorId: z.string(),
    /** Denormalised: the row reads as it was logged. */
    behaviorName: z.string(),
    formattedValue: z.string(),
  }),
});

/** A tactic the user started in the moment. */
export const tacticEntrySchema = entryBaseSchema.extend({
  kind: z.literal("tactic"),
  ...derived,
  data: z.object({
    logId: z.string(),
    tacticId: z.string(),
    tacticTitle: z.string(),
    completed: z.boolean(),
  }),
});

/** A milestone reached on this day. */
export const milestoneEntrySchema = entryBaseSchema.extend({
  kind: z.literal("milestone"),
  ...derived,
  data: z.object({
    milestoneId: z.string(),
    title: z.string(),
    behaviorId: z.string().optional(),
  }),
});

/** Something the user wrote or said that is not a conversation, such as a thought spoken to the ring. */
export const noteEntrySchema = entryBaseSchema.extend({
  kind: z.literal("note"),
  ...original,
  data: z.object({
    /** Their words. */
    text: z.string().min(1),
    spoken: z.boolean().optional(),
  }),
});

export const decisionStatusSchema = z.enum(["open", "kept", "not_kept", "dropped"]);
export type DecisionStatus = z.infer<typeof decisionStatusSchema>;

/**
 * What the user said they would do, close to their words.
 *
 * This row is the decision: there is no other record of it. It is read out of
 * the transcript after the conversation, never written by a tool the model
 * calls. It may belong to an urge ("a five-minute walk without my phone") or
 * to none ("see the GP on Monday before stopping").
 *
 * It outlives the conversation it was made in. It stays `open` until the user
 * says how it went, which may be minutes later or at the recap of its day. The
 * answer sets `status` here and adds a follow-up row at the time they answered,
 * so the journal shows both when it was made and when it was settled.
 */
export const decisionEntrySchema = entryBaseSchema.extend({
  kind: z.literal("decision"),
  ...original,
  data: z.object({
    text: z.string().min(1),
    status: decisionStatusSchema,
    /** Its day (YYYY-MM-DD, their local date), when they named one. */
    dueDateString: z.string().optional(),
    /**
     * The situation it waits for, in their words ("when I get home late"),
     * when it is for whenever that comes up and not for a day. Nobody asks how
     * it went until `cameUpOn` says the situation did come up.
     */
    when: z.string().optional(),
    /** The last day (YYYY-MM-DD) they told of that situation coming up. */
    cameUpOn: z.string().optional(),
    resolvedAt: timestampSchema.optional(),
    /** The follow-up row that settled it. */
    followUpEntryId: z.string().optional(),
  }),
});

/** How a decision went, at the time the user said so. */
export const followUpEntrySchema = entryBaseSchema.extend({
  kind: z.literal("follow_up"),
  ...original,
  data: z.object({
    decisionId: z.string(),
    /** Denormalised: the row says what it is an answer to without a second read. */
    decisionText: z.string(),
    status: decisionStatusSchema.exclude(["open"]),
    /** What they said about it, close to their words. */
    note: z.string().optional(),
  }),
});

export const journalEntrySchema = z.discriminatedUnion("kind", [
  conversationEntrySchema,
  behaviorEntrySchema,
  tacticEntrySchema,
  milestoneEntrySchema,
  noteEntrySchema,
  decisionEntrySchema,
  followUpEntrySchema,
]);

export type ConversationEntry = z.infer<typeof conversationEntrySchema>;
export type BehaviorEntry = z.infer<typeof behaviorEntrySchema>;
export type TacticEntry = z.infer<typeof tacticEntrySchema>;
export type MilestoneEntry = z.infer<typeof milestoneEntrySchema>;
export type NoteEntry = z.infer<typeof noteEntrySchema>;
export type DecisionEntry = z.infer<typeof decisionEntrySchema>;
export type FollowUpEntry = z.infer<typeof followUpEntrySchema>;
export type JournalEntry = z.infer<typeof journalEntrySchema>;
export type JournalEntryKind = JournalEntry["kind"];
export type JournalEntryOrigin = JournalEntry["origin"];

/** Still waiting for its situation to come up, so there is nothing to ask about yet. */
export const decisionAwaitsItsMoment = (d: Pick<DecisionEntry["data"], "when" | "cameUpOn">): boolean =>
  Boolean(d.when && !d.cameUpOn);

/** Which kinds a rebuild may rewrite ("derived") and which it must leave alone ("original"). */
export const journalEntryOrigins: Record<JournalEntryKind, JournalEntryOrigin> = {
  conversation: "derived",
  behavior: "derived",
  tactic: "derived",
  milestone: "derived",
  note: "original",
  decision: "original",
  follow_up: "original",
};

export const journalEntryIsConversation = (e: JournalEntry): e is ConversationEntry =>
  e.kind === "conversation";
export const journalEntryIsBehavior = (e: JournalEntry): e is BehaviorEntry => e.kind === "behavior";
export const journalEntryIsDecision = (e: JournalEntry): e is DecisionEntry => e.kind === "decision";
export const journalEntryIsFollowUp = (e: JournalEntry): e is FollowUpEntry => e.kind === "follow_up";

/** Ids for derived rows, made from the source so a second write lands on the same doc. */
export const conversationEntryId = (sessionId: string) => `conversation_${sessionId}`;
export const behaviorEntryId = (logId: string) => `behavior_${logId}`;
export const tacticEntryId = (logId: string) => `tactic_${logId}`;
export const milestoneEntryId = (milestoneId: string) => `milestone_${milestoneId}`;
