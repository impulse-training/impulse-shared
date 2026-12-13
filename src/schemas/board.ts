import { z } from "zod";
import { objectOf } from "../utils/objectOf";
import { timestampSchema } from "../utils/timestampSchema";

/**
 * Weekly boards: small groups of strangers (about 12) ranked by recaps on
 * time this week. Persistent: you stay with the same people; when the week
 * ends the promotion zone (see boardStandings) moves up a level. Anonymous
 * (pseudonym and emoji), no chat: members can only cheer each other on.
 * Boards share a UTC offset, so the week and "on time" line up.
 *
 * boards/{boardId}, cheers in boards/{boardId}/cheers/{from_to_date}.
 */
export const boardMemberSchema = z.object({
  userId: z.string(),
  pseudonym: z.string(),
  emoji: z.string().optional(),
  joinedAt: timestampSchema.optional(),
  // The member's days recapped on time in the board's current week
  // (yyyy-MM-dd). Reset when the week rolls over.
  onTimeDates: z.array(z.string()).default([]),
  cheersThisWeek: z.number().default(0),
});
export type BoardMember = z.infer<typeof boardMemberSchema>;

export const boardSchema = z.object({
  level: z.number().int().min(1),
  utcOffsetMinutes: z.number(),
  // Monday of the current week, in the board's offset.
  weekStart: z.string(),
  membersById: objectOf(boardMemberSchema),
  memberIds: z.array(z.string()).default([]),
  maxMembers: z.number().default(12),
  // How the last week ended, for the Monday "you moved up" moment.
  lastWeek: z
    .object({
      weekStart: z.string(),
      promotedIds: z.array(z.string()),
      // userId → place
      placesById: objectOf(z.number()).optional(),
    })
    .optional(),
  createdAt: timestampSchema.optional(),
  updatedAt: timestampSchema.optional(),
});
export type Board = z.infer<typeof boardSchema>;

export const boardCheerKindSchema = z.enum(["keep_going", "nice_run", "got_this"]);
export type BoardCheerKind = z.infer<typeof boardCheerKindSchema>;

/** The words each cheer shows; the same on the board and in the push. */
export const BOARD_CHEER_TEXT: Record<BoardCheerKind, { emoji: string; text: string }> = {
  keep_going: { emoji: "👏", text: "Keep going" },
  nice_run: { emoji: "🔥", text: "Nice run" },
  got_this: { emoji: "💪", text: "You've got this" },
};

export const boardCheerSchema = z.object({
  fromUserId: z.string(),
  toUserId: z.string(),
  kind: boardCheerKindSchema,
  date: z.string(),
  createdAt: timestampSchema.optional(),
});
export type BoardCheer = z.infer<typeof boardCheerSchema>;
