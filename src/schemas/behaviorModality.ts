import { z } from "zod";
import { timestampSchema } from "../utils/timestampSchema";
import { goalSchema } from "./goal";

/**
 * How a person has chosen to manage a behavior. The goal (`behavior.goal`) is
 * what today asks; the modality is the approach that goal belongs to, and it
 * outlives any one goal. Which ones are open to someone, and each step's
 * numbers, are worked out in utils/behaviorModality.
 *
 *   stop       none from now on                       (goal: eliminate)
 *   step_down  less in small held steps, towards an end (goal: reduceEveryDay)
 *   contain    only at certain times                  (goal: contain)
 */
export const behaviorModalityKindSchema = z.enum(["stop", "step_down", "contain"]);
export type BehaviorModalityKind = z.infer<typeof behaviorModalityKindSchema>;

/**
 * What they answered before a first cut in something with withdrawal risk.
 * Separate answers: "no seizures" says nothing about Xanax.
 */
export const withdrawalCheckSchema = z.object({
  /** A seizure, or seeing or hearing things, when going without. Epilepsy counts. */
  seizure: z.boolean().optional(),
  /** Takes a benzodiazepine, similar sedative or opioid. */
  sedatives: z.boolean().optional(),
  /** Pregnant, 65 or over, or a serious health condition. */
  health: z.boolean().optional(),
  answeredAt: timestampSchema.optional(),
});
export type WithdrawalCheck = z.infer<typeof withdrawalCheckSchema>;

export const behaviorModalitySchema = z.object({
  kind: behaviorModalityKindSchema,
  /** Where a step down is heading, per day. 0 = none. */
  destinationPerDay: z.number().min(0).optional(),
  /** A doctor sets the amounts: every step is what their plan says, never worked out here. */
  doctorLed: z.boolean().optional(),
  /** The step in force, for step_down. */
  step: z
    .object({
      targetPerDay: z.number().min(0),
      startDateString: z.string(),
      holdDays: z.number().int().positive(),
      /** The goal still in force until startDateString. */
      fromGoal: goalSchema.optional(),
    })
    .optional(),
  chosenAt: timestampSchema,
});
export type BehaviorModality = z.infer<typeof behaviorModalitySchema>;
