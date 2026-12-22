import { z } from "zod";
export declare const recommendedTacticSchema: z.ZodObject<{
    tacticId: z.ZodString;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    phase: z.ZodCatch<z.ZodOptional<z.ZodEnum<["regulate", "shift", "reengage"]>>>;
    modality: z.ZodCatch<z.ZodOptional<z.ZodEnum<["move", "still", "sense", "reflect", "connect", "environment"]>>>;
    effort: z.ZodCatch<z.ZodOptional<z.ZodEnum<["low", "medium", "high"]>>>;
    worksAnywhere: z.ZodOptional<z.ZodBoolean>;
    completionTrigger: z.ZodCatch<z.ZodOptional<z.ZodEnum<["device-restart"]>>>;
    firstStepText: z.ZodOptional<z.ZodString>;
    tacticRefPath: z.ZodOptional<z.ZodString>;
    /** One-line rendering of the tactic's per-user understanding (note +
     * avoidWhen), denormalised at extraction time for prompt display. */
    forUser: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    title: string;
    tacticId: string;
    tacticRefPath?: string | undefined;
    description?: string | undefined;
    modality?: "move" | "still" | "sense" | "reflect" | "connect" | "environment" | undefined;
    phase?: "shift" | "regulate" | "reengage" | undefined;
    completionTrigger?: "device-restart" | undefined;
    effort?: "medium" | "low" | "high" | undefined;
    worksAnywhere?: boolean | undefined;
    firstStepText?: string | undefined;
    forUser?: string | undefined;
}, {
    title: string;
    tacticId: string;
    tacticRefPath?: string | undefined;
    description?: string | undefined;
    modality?: unknown;
    phase?: unknown;
    completionTrigger?: unknown;
    effort?: unknown;
    worksAnywhere?: boolean | undefined;
    firstStepText?: string | undefined;
    forUser?: string | undefined;
}>;
export type RecommendedTactic = z.infer<typeof recommendedTacticSchema>;
/**
 * What the impulse moment will deliver when the conversation reaches the point
 * of doing something: the tactic the user already agreed to for this
 * situation, or a choice of two.
 *
 * Note what this is NOT: a decision to present. The conversation still owns
 * WHEN — that judgement is the model's and is read from the transcript after
 * the fact, never inferred from state. This only makes the answer ready.
 */
export declare const preparedNextSchema: z.ZodObject<{
    kind: z.ZodEnum<["agreement", "choice"]>;
    /** One entry for an agreement, exactly two for a choice. */
    options: z.ZodArray<z.ZodObject<{
        tacticId: z.ZodString;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        phase: z.ZodCatch<z.ZodOptional<z.ZodEnum<["regulate", "shift", "reengage"]>>>;
        modality: z.ZodCatch<z.ZodOptional<z.ZodEnum<["move", "still", "sense", "reflect", "connect", "environment"]>>>;
        effort: z.ZodCatch<z.ZodOptional<z.ZodEnum<["low", "medium", "high"]>>>;
        worksAnywhere: z.ZodOptional<z.ZodBoolean>;
        completionTrigger: z.ZodCatch<z.ZodOptional<z.ZodEnum<["device-restart"]>>>;
        firstStepText: z.ZodOptional<z.ZodString>;
        tacticRefPath: z.ZodOptional<z.ZodString>;
        /** One-line rendering of the tactic's per-user understanding (note +
         * avoidWhen), denormalised at extraction time for prompt display. */
        forUser: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        title: string;
        tacticId: string;
        tacticRefPath?: string | undefined;
        description?: string | undefined;
        modality?: "move" | "still" | "sense" | "reflect" | "connect" | "environment" | undefined;
        phase?: "shift" | "regulate" | "reengage" | undefined;
        completionTrigger?: "device-restart" | undefined;
        effort?: "medium" | "low" | "high" | undefined;
        worksAnywhere?: boolean | undefined;
        firstStepText?: string | undefined;
        forUser?: string | undefined;
    }, {
        title: string;
        tacticId: string;
        tacticRefPath?: string | undefined;
        description?: string | undefined;
        modality?: unknown;
        phase?: unknown;
        completionTrigger?: unknown;
        effort?: unknown;
        worksAnywhere?: boolean | undefined;
        firstStepText?: string | undefined;
        forUser?: string | undefined;
    }>, "many">;
    contrastAxis: z.ZodCatch<z.ZodOptional<z.ZodEnum<["modality", "phase", "effort", "ranking"]>>>;
    /** Set when the offer came from the user's own plan or agreement. */
    planId: z.ZodOptional<z.ZodString>;
    /** The situation the agreement was made for, for the coach's one-liner. */
    agreementSituation: z.ZodOptional<z.ZodString>;
    /** Where the agreement lives, so honouring it can be counted. */
    agreementSource: z.ZodOptional<z.ZodEnum<["trigger", "behavior"]>>;
    agreementSourceId: z.ZodOptional<z.ZodString>;
    /** What had been offered or completed when this was worked out. A mismatch
     * with the session's current spend is what marks it stale. */
    spentTacticIds: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    preparedAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
}, "strip", z.ZodTypeAny, {
    options: {
        title: string;
        tacticId: string;
        tacticRefPath?: string | undefined;
        description?: string | undefined;
        modality?: "move" | "still" | "sense" | "reflect" | "connect" | "environment" | undefined;
        phase?: "shift" | "regulate" | "reengage" | undefined;
        completionTrigger?: "device-restart" | undefined;
        effort?: "medium" | "low" | "high" | undefined;
        worksAnywhere?: boolean | undefined;
        firstStepText?: string | undefined;
        forUser?: string | undefined;
    }[];
    kind: "agreement" | "choice";
    spentTacticIds: string[];
    preparedAt: import("../../types").Timestamp;
    planId?: string | undefined;
    contrastAxis?: "modality" | "phase" | "effort" | "ranking" | undefined;
    agreementSituation?: string | undefined;
    agreementSource?: "behavior" | "trigger" | undefined;
    agreementSourceId?: string | undefined;
}, {
    options: {
        title: string;
        tacticId: string;
        tacticRefPath?: string | undefined;
        description?: string | undefined;
        modality?: unknown;
        phase?: unknown;
        completionTrigger?: unknown;
        effort?: unknown;
        worksAnywhere?: boolean | undefined;
        firstStepText?: string | undefined;
        forUser?: string | undefined;
    }[];
    kind: "agreement" | "choice";
    preparedAt: import("../../types").Timestamp;
    planId?: string | undefined;
    contrastAxis?: unknown;
    agreementSituation?: string | undefined;
    agreementSource?: "behavior" | "trigger" | undefined;
    agreementSourceId?: string | undefined;
    spentTacticIds?: string[] | undefined;
}>;
export type PreparedNext = z.infer<typeof preparedNextSchema>;
/**
 * An ENGINE-MATCHED plan for this session — the backend saying "this is a good
 * plan, guide the user through it". Invisible to the user: its tactics are
 * delivered inline one `suggestTactic` card at a time (see
 * `advanceToNextPlanTactic`), never through the plan sheet and never as a
 * "Plan assigned" card.
 *
 * Deliberately NOT a `plans` log — user-owned plans (source trigger/behavior)
 * are the only plans logs, and they are what the plan sheet renders. Keeping
 * the engine plan as session state is what makes it impossible to render it as
 * a committed plan. The plan is embedded (with its `tacticsByPath`) so readers
 * need no extra fetch, mirroring how plans logs denormalise.
 */
export declare const suggestedPlanSchema: z.ZodObject<{
    planId: z.ZodString;
    plan: z.ZodUnion<[z.ZodIntersection<z.ZodObject<{
        id: z.ZodString;
        _ref: z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
    }, {
        id: string;
        _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
    }>, z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        type: z.ZodType<"trigger", z.ZodTypeDef, "trigger">;
        ordinal: z.ZodOptional<z.ZodNumber>;
        isTemplate: z.ZodOptional<z.ZodBoolean>;
        summary: z.ZodOptional<z.ZodString>;
        notificationBodyMode: z.ZodOptional<z.ZodEnum<["default", "firstTactic", "custom"]>>;
        notificationBodyCustomText: z.ZodOptional<z.ZodString>;
        tactics: z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">;
        tacticsByPath: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        questions: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">>>;
        tags: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>>;
        indications: z.ZodOptional<z.ZodObject<{
            tags: z.ZodOptional<z.ZodArray<z.ZodObject<{
                tagGroupName: z.ZodString;
                optionLabels: z.ZodArray<z.ZodString, "many">;
                weight: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }, {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }>, "many">>;
            behaviorTemplateNames: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        }, {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        }>>;
        isGenerated: z.ZodOptional<z.ZodBoolean>;
        generationSource: z.ZodOptional<z.ZodEnum<["impulse_debrief"]>>;
        generationSignature: z.ZodOptional<z.ZodString>;
        generatedFromTacticIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        generatedFromSessionCount: z.ZodOptional<z.ZodNumber>;
        planSteps: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
            type: z.ZodLiteral<"fixedTactic">;
            tacticRef: z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>;
        }, "strip", z.ZodTypeAny, {
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        }, {
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        }>, z.ZodObject<{
            type: z.ZodLiteral<"collectionPick">;
            collectionId: z.ZodString;
            label: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        }, {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        }>]>, "many">>;
        behaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        numberOfUses: z.ZodOptional<z.ZodNumber>;
        numberOfSuccesses: z.ZodOptional<z.ZodNumber>;
        numberOfSetbacks: z.ZodOptional<z.ZodNumber>;
        lastUsedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        affirmedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        deletedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    } & {
        isActive: z.ZodOptional<z.ZodBoolean>;
    }, z.UnknownKeysParam, z.ZodTypeAny, {
        type: "trigger";
        name: string;
        tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        id?: string | undefined;
        createdAt?: import("../../types").Timestamp | undefined;
        updatedAt?: import("../../types").Timestamp | undefined;
        behaviorIds?: string[] | undefined;
        description?: string | undefined;
        ordinal?: number | undefined;
        tags?: Record<string, Record<string, number>> | undefined;
        indications?: {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        } | undefined;
        summary?: string | undefined;
        isTemplate?: boolean | undefined;
        notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
        notificationBodyCustomText?: string | undefined;
        tacticsByPath?: Record<string, any> | undefined;
        isGenerated?: boolean | undefined;
        generationSource?: "impulse_debrief" | undefined;
        generationSignature?: string | undefined;
        generatedFromTacticIds?: string[] | undefined;
        generatedFromSessionCount?: number | undefined;
        planSteps?: ({
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } | {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        })[] | undefined;
        numberOfUses?: number | undefined;
        numberOfSuccesses?: number | undefined;
        numberOfSetbacks?: number | undefined;
        lastUsedAt?: import("../../types").Timestamp | undefined;
        affirmedAt?: import("../../types").Timestamp | undefined;
        deletedAt?: import("../../types").Timestamp | undefined;
        isActive?: boolean | undefined;
    }, {
        type: "trigger";
        name: string;
        tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        id?: string | undefined;
        createdAt?: import("../../types").Timestamp | undefined;
        updatedAt?: import("../../types").Timestamp | undefined;
        behaviorIds?: string[] | undefined;
        description?: string | undefined;
        ordinal?: number | undefined;
        tags?: Record<string, Record<string, number>> | undefined;
        indications?: {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        } | undefined;
        summary?: string | undefined;
        isTemplate?: boolean | undefined;
        notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
        notificationBodyCustomText?: string | undefined;
        tacticsByPath?: Record<string, any> | undefined;
        questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
        isGenerated?: boolean | undefined;
        generationSource?: "impulse_debrief" | undefined;
        generationSignature?: string | undefined;
        generatedFromTacticIds?: string[] | undefined;
        generatedFromSessionCount?: number | undefined;
        planSteps?: ({
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } | {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        })[] | undefined;
        numberOfUses?: number | undefined;
        numberOfSuccesses?: number | undefined;
        numberOfSetbacks?: number | undefined;
        lastUsedAt?: import("../../types").Timestamp | undefined;
        affirmedAt?: import("../../types").Timestamp | undefined;
        deletedAt?: import("../../types").Timestamp | undefined;
        isActive?: boolean | undefined;
    }>>, z.ZodIntersection<z.ZodObject<{
        id: z.ZodString;
        _ref: z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
    }, {
        id: string;
        _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
    }>, z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        type: z.ZodType<"scheduled", z.ZodTypeDef, "scheduled">;
        ordinal: z.ZodOptional<z.ZodNumber>;
        isTemplate: z.ZodOptional<z.ZodBoolean>;
        summary: z.ZodOptional<z.ZodString>;
        notificationBodyMode: z.ZodOptional<z.ZodEnum<["default", "firstTactic", "custom"]>>;
        notificationBodyCustomText: z.ZodOptional<z.ZodString>;
        tactics: z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">;
        tacticsByPath: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        questions: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">>>;
        tags: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>>;
        indications: z.ZodOptional<z.ZodObject<{
            tags: z.ZodOptional<z.ZodArray<z.ZodObject<{
                tagGroupName: z.ZodString;
                optionLabels: z.ZodArray<z.ZodString, "many">;
                weight: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }, {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }>, "many">>;
            behaviorTemplateNames: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        }, {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        }>>;
        isGenerated: z.ZodOptional<z.ZodBoolean>;
        generationSource: z.ZodOptional<z.ZodEnum<["impulse_debrief"]>>;
        generationSignature: z.ZodOptional<z.ZodString>;
        generatedFromTacticIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        generatedFromSessionCount: z.ZodOptional<z.ZodNumber>;
        planSteps: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
            type: z.ZodLiteral<"fixedTactic">;
            tacticRef: z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>;
        }, "strip", z.ZodTypeAny, {
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        }, {
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        }>, z.ZodObject<{
            type: z.ZodLiteral<"collectionPick">;
            collectionId: z.ZodString;
            label: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        }, {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        }>]>, "many">>;
        behaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        numberOfUses: z.ZodOptional<z.ZodNumber>;
        numberOfSuccesses: z.ZodOptional<z.ZodNumber>;
        numberOfSetbacks: z.ZodOptional<z.ZodNumber>;
        lastUsedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        affirmedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        deletedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    } & {
        hour: z.ZodNumber;
        minute: z.ZodNumber;
        weekdays: z.ZodArray<z.ZodNumber, "many">;
        enabled: z.ZodOptional<z.ZodBoolean>;
    }, z.UnknownKeysParam, z.ZodTypeAny, {
        type: "scheduled";
        name: string;
        tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        hour: number;
        minute: number;
        weekdays: number[];
        questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        id?: string | undefined;
        createdAt?: import("../../types").Timestamp | undefined;
        updatedAt?: import("../../types").Timestamp | undefined;
        behaviorIds?: string[] | undefined;
        description?: string | undefined;
        ordinal?: number | undefined;
        tags?: Record<string, Record<string, number>> | undefined;
        indications?: {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        } | undefined;
        summary?: string | undefined;
        enabled?: boolean | undefined;
        isTemplate?: boolean | undefined;
        notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
        notificationBodyCustomText?: string | undefined;
        tacticsByPath?: Record<string, any> | undefined;
        isGenerated?: boolean | undefined;
        generationSource?: "impulse_debrief" | undefined;
        generationSignature?: string | undefined;
        generatedFromTacticIds?: string[] | undefined;
        generatedFromSessionCount?: number | undefined;
        planSteps?: ({
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } | {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        })[] | undefined;
        numberOfUses?: number | undefined;
        numberOfSuccesses?: number | undefined;
        numberOfSetbacks?: number | undefined;
        lastUsedAt?: import("../../types").Timestamp | undefined;
        affirmedAt?: import("../../types").Timestamp | undefined;
        deletedAt?: import("../../types").Timestamp | undefined;
    }, {
        type: "scheduled";
        name: string;
        tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        hour: number;
        minute: number;
        weekdays: number[];
        id?: string | undefined;
        createdAt?: import("../../types").Timestamp | undefined;
        updatedAt?: import("../../types").Timestamp | undefined;
        behaviorIds?: string[] | undefined;
        description?: string | undefined;
        ordinal?: number | undefined;
        tags?: Record<string, Record<string, number>> | undefined;
        indications?: {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        } | undefined;
        summary?: string | undefined;
        enabled?: boolean | undefined;
        isTemplate?: boolean | undefined;
        notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
        notificationBodyCustomText?: string | undefined;
        tacticsByPath?: Record<string, any> | undefined;
        questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
        isGenerated?: boolean | undefined;
        generationSource?: "impulse_debrief" | undefined;
        generationSignature?: string | undefined;
        generatedFromTacticIds?: string[] | undefined;
        generatedFromSessionCount?: number | undefined;
        planSteps?: ({
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } | {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        })[] | undefined;
        numberOfUses?: number | undefined;
        numberOfSuccesses?: number | undefined;
        numberOfSetbacks?: number | undefined;
        lastUsedAt?: import("../../types").Timestamp | undefined;
        affirmedAt?: import("../../types").Timestamp | undefined;
        deletedAt?: import("../../types").Timestamp | undefined;
    }>>, z.ZodIntersection<z.ZodObject<{
        id: z.ZodString;
        _ref: z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
    }, {
        id: string;
        _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
    }>, z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        type: z.ZodType<"default", z.ZodTypeDef, "default">;
        ordinal: z.ZodOptional<z.ZodNumber>;
        isTemplate: z.ZodOptional<z.ZodBoolean>;
        summary: z.ZodOptional<z.ZodString>;
        notificationBodyMode: z.ZodOptional<z.ZodEnum<["default", "firstTactic", "custom"]>>;
        notificationBodyCustomText: z.ZodOptional<z.ZodString>;
        tactics: z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">;
        tacticsByPath: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        questions: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">>>;
        tags: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>>;
        indications: z.ZodOptional<z.ZodObject<{
            tags: z.ZodOptional<z.ZodArray<z.ZodObject<{
                tagGroupName: z.ZodString;
                optionLabels: z.ZodArray<z.ZodString, "many">;
                weight: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }, {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }>, "many">>;
            behaviorTemplateNames: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        }, {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        }>>;
        isGenerated: z.ZodOptional<z.ZodBoolean>;
        generationSource: z.ZodOptional<z.ZodEnum<["impulse_debrief"]>>;
        generationSignature: z.ZodOptional<z.ZodString>;
        generatedFromTacticIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        generatedFromSessionCount: z.ZodOptional<z.ZodNumber>;
        planSteps: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
            type: z.ZodLiteral<"fixedTactic">;
            tacticRef: z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>;
        }, "strip", z.ZodTypeAny, {
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        }, {
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        }>, z.ZodObject<{
            type: z.ZodLiteral<"collectionPick">;
            collectionId: z.ZodString;
            label: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        }, {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        }>]>, "many">>;
        behaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        affirmedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        deletedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    } & {
        lastUsedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        numberOfUses: z.ZodDefault<z.ZodNumber>;
        numberOfSuccesses: z.ZodDefault<z.ZodNumber>;
        numberOfSetbacks: z.ZodDefault<z.ZodNumber>;
        isActive: z.ZodOptional<z.ZodBoolean>;
    }, z.UnknownKeysParam, z.ZodTypeAny, {
        type: "default";
        name: string;
        tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        numberOfUses: number;
        numberOfSuccesses: number;
        numberOfSetbacks: number;
        id?: string | undefined;
        createdAt?: import("../../types").Timestamp | undefined;
        updatedAt?: import("../../types").Timestamp | undefined;
        behaviorIds?: string[] | undefined;
        description?: string | undefined;
        ordinal?: number | undefined;
        tags?: Record<string, Record<string, number>> | undefined;
        indications?: {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        } | undefined;
        summary?: string | undefined;
        isTemplate?: boolean | undefined;
        notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
        notificationBodyCustomText?: string | undefined;
        tacticsByPath?: Record<string, any> | undefined;
        isGenerated?: boolean | undefined;
        generationSource?: "impulse_debrief" | undefined;
        generationSignature?: string | undefined;
        generatedFromTacticIds?: string[] | undefined;
        generatedFromSessionCount?: number | undefined;
        planSteps?: ({
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } | {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        })[] | undefined;
        lastUsedAt?: import("../../types").Timestamp | undefined;
        affirmedAt?: import("../../types").Timestamp | undefined;
        deletedAt?: import("../../types").Timestamp | undefined;
        isActive?: boolean | undefined;
    }, {
        type: "default";
        name: string;
        tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        id?: string | undefined;
        createdAt?: import("../../types").Timestamp | undefined;
        updatedAt?: import("../../types").Timestamp | undefined;
        behaviorIds?: string[] | undefined;
        description?: string | undefined;
        ordinal?: number | undefined;
        tags?: Record<string, Record<string, number>> | undefined;
        indications?: {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        } | undefined;
        summary?: string | undefined;
        isTemplate?: boolean | undefined;
        notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
        notificationBodyCustomText?: string | undefined;
        tacticsByPath?: Record<string, any> | undefined;
        questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
        isGenerated?: boolean | undefined;
        generationSource?: "impulse_debrief" | undefined;
        generationSignature?: string | undefined;
        generatedFromTacticIds?: string[] | undefined;
        generatedFromSessionCount?: number | undefined;
        planSteps?: ({
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } | {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        })[] | undefined;
        numberOfUses?: number | undefined;
        numberOfSuccesses?: number | undefined;
        numberOfSetbacks?: number | undefined;
        lastUsedAt?: import("../../types").Timestamp | undefined;
        affirmedAt?: import("../../types").Timestamp | undefined;
        deletedAt?: import("../../types").Timestamp | undefined;
        isActive?: boolean | undefined;
    }>>, z.ZodIntersection<z.ZodObject<{
        id: z.ZodString;
        _ref: z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
    }, {
        id: string;
        _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
    }>, z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        type: z.ZodType<"behavior", z.ZodTypeDef, "behavior">;
        ordinal: z.ZodOptional<z.ZodNumber>;
        isTemplate: z.ZodOptional<z.ZodBoolean>;
        summary: z.ZodOptional<z.ZodString>;
        notificationBodyMode: z.ZodOptional<z.ZodEnum<["default", "firstTactic", "custom"]>>;
        notificationBodyCustomText: z.ZodOptional<z.ZodString>;
        tactics: z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">;
        tacticsByPath: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        questions: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">>>;
        tags: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>>;
        indications: z.ZodOptional<z.ZodObject<{
            tags: z.ZodOptional<z.ZodArray<z.ZodObject<{
                tagGroupName: z.ZodString;
                optionLabels: z.ZodArray<z.ZodString, "many">;
                weight: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }, {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }>, "many">>;
            behaviorTemplateNames: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        }, {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        }>>;
        isGenerated: z.ZodOptional<z.ZodBoolean>;
        generationSource: z.ZodOptional<z.ZodEnum<["impulse_debrief"]>>;
        generationSignature: z.ZodOptional<z.ZodString>;
        generatedFromTacticIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        generatedFromSessionCount: z.ZodOptional<z.ZodNumber>;
        planSteps: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
            type: z.ZodLiteral<"fixedTactic">;
            tacticRef: z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>;
        }, "strip", z.ZodTypeAny, {
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        }, {
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        }>, z.ZodObject<{
            type: z.ZodLiteral<"collectionPick">;
            collectionId: z.ZodString;
            label: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        }, {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        }>]>, "many">>;
        behaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        numberOfUses: z.ZodOptional<z.ZodNumber>;
        numberOfSuccesses: z.ZodOptional<z.ZodNumber>;
        numberOfSetbacks: z.ZodOptional<z.ZodNumber>;
        lastUsedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        affirmedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        deletedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    } & {
        isActive: z.ZodOptional<z.ZodBoolean>;
    }, z.UnknownKeysParam, z.ZodTypeAny, {
        type: "behavior";
        name: string;
        tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        id?: string | undefined;
        createdAt?: import("../../types").Timestamp | undefined;
        updatedAt?: import("../../types").Timestamp | undefined;
        behaviorIds?: string[] | undefined;
        description?: string | undefined;
        ordinal?: number | undefined;
        tags?: Record<string, Record<string, number>> | undefined;
        indications?: {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        } | undefined;
        summary?: string | undefined;
        isTemplate?: boolean | undefined;
        notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
        notificationBodyCustomText?: string | undefined;
        tacticsByPath?: Record<string, any> | undefined;
        isGenerated?: boolean | undefined;
        generationSource?: "impulse_debrief" | undefined;
        generationSignature?: string | undefined;
        generatedFromTacticIds?: string[] | undefined;
        generatedFromSessionCount?: number | undefined;
        planSteps?: ({
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } | {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        })[] | undefined;
        numberOfUses?: number | undefined;
        numberOfSuccesses?: number | undefined;
        numberOfSetbacks?: number | undefined;
        lastUsedAt?: import("../../types").Timestamp | undefined;
        affirmedAt?: import("../../types").Timestamp | undefined;
        deletedAt?: import("../../types").Timestamp | undefined;
        isActive?: boolean | undefined;
    }, {
        type: "behavior";
        name: string;
        tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        id?: string | undefined;
        createdAt?: import("../../types").Timestamp | undefined;
        updatedAt?: import("../../types").Timestamp | undefined;
        behaviorIds?: string[] | undefined;
        description?: string | undefined;
        ordinal?: number | undefined;
        tags?: Record<string, Record<string, number>> | undefined;
        indications?: {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        } | undefined;
        summary?: string | undefined;
        isTemplate?: boolean | undefined;
        notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
        notificationBodyCustomText?: string | undefined;
        tacticsByPath?: Record<string, any> | undefined;
        questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
        isGenerated?: boolean | undefined;
        generationSource?: "impulse_debrief" | undefined;
        generationSignature?: string | undefined;
        generatedFromTacticIds?: string[] | undefined;
        generatedFromSessionCount?: number | undefined;
        planSteps?: ({
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } | {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        })[] | undefined;
        numberOfUses?: number | undefined;
        numberOfSuccesses?: number | undefined;
        numberOfSetbacks?: number | undefined;
        lastUsedAt?: import("../../types").Timestamp | undefined;
        affirmedAt?: import("../../types").Timestamp | undefined;
        deletedAt?: import("../../types").Timestamp | undefined;
        isActive?: boolean | undefined;
    }>>]>;
    source: z.ZodEnum<["tags", "improvised"]>;
    matchedAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
}, "strip", z.ZodTypeAny, {
    source: "tags" | "improvised";
    plan: ({
        id: string;
        _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
    } & {
        type: "trigger";
        name: string;
        tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        id?: string | undefined;
        createdAt?: import("../../types").Timestamp | undefined;
        updatedAt?: import("../../types").Timestamp | undefined;
        behaviorIds?: string[] | undefined;
        description?: string | undefined;
        ordinal?: number | undefined;
        tags?: Record<string, Record<string, number>> | undefined;
        indications?: {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        } | undefined;
        summary?: string | undefined;
        isTemplate?: boolean | undefined;
        notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
        notificationBodyCustomText?: string | undefined;
        tacticsByPath?: Record<string, any> | undefined;
        isGenerated?: boolean | undefined;
        generationSource?: "impulse_debrief" | undefined;
        generationSignature?: string | undefined;
        generatedFromTacticIds?: string[] | undefined;
        generatedFromSessionCount?: number | undefined;
        planSteps?: ({
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } | {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        })[] | undefined;
        numberOfUses?: number | undefined;
        numberOfSuccesses?: number | undefined;
        numberOfSetbacks?: number | undefined;
        lastUsedAt?: import("../../types").Timestamp | undefined;
        affirmedAt?: import("../../types").Timestamp | undefined;
        deletedAt?: import("../../types").Timestamp | undefined;
        isActive?: boolean | undefined;
    }) | ({
        id: string;
        _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
    } & {
        type: "scheduled";
        name: string;
        tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        hour: number;
        minute: number;
        weekdays: number[];
        questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        id?: string | undefined;
        createdAt?: import("../../types").Timestamp | undefined;
        updatedAt?: import("../../types").Timestamp | undefined;
        behaviorIds?: string[] | undefined;
        description?: string | undefined;
        ordinal?: number | undefined;
        tags?: Record<string, Record<string, number>> | undefined;
        indications?: {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        } | undefined;
        summary?: string | undefined;
        enabled?: boolean | undefined;
        isTemplate?: boolean | undefined;
        notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
        notificationBodyCustomText?: string | undefined;
        tacticsByPath?: Record<string, any> | undefined;
        isGenerated?: boolean | undefined;
        generationSource?: "impulse_debrief" | undefined;
        generationSignature?: string | undefined;
        generatedFromTacticIds?: string[] | undefined;
        generatedFromSessionCount?: number | undefined;
        planSteps?: ({
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } | {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        })[] | undefined;
        numberOfUses?: number | undefined;
        numberOfSuccesses?: number | undefined;
        numberOfSetbacks?: number | undefined;
        lastUsedAt?: import("../../types").Timestamp | undefined;
        affirmedAt?: import("../../types").Timestamp | undefined;
        deletedAt?: import("../../types").Timestamp | undefined;
    }) | ({
        id: string;
        _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
    } & {
        type: "default";
        name: string;
        tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        numberOfUses: number;
        numberOfSuccesses: number;
        numberOfSetbacks: number;
        id?: string | undefined;
        createdAt?: import("../../types").Timestamp | undefined;
        updatedAt?: import("../../types").Timestamp | undefined;
        behaviorIds?: string[] | undefined;
        description?: string | undefined;
        ordinal?: number | undefined;
        tags?: Record<string, Record<string, number>> | undefined;
        indications?: {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        } | undefined;
        summary?: string | undefined;
        isTemplate?: boolean | undefined;
        notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
        notificationBodyCustomText?: string | undefined;
        tacticsByPath?: Record<string, any> | undefined;
        isGenerated?: boolean | undefined;
        generationSource?: "impulse_debrief" | undefined;
        generationSignature?: string | undefined;
        generatedFromTacticIds?: string[] | undefined;
        generatedFromSessionCount?: number | undefined;
        planSteps?: ({
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } | {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        })[] | undefined;
        lastUsedAt?: import("../../types").Timestamp | undefined;
        affirmedAt?: import("../../types").Timestamp | undefined;
        deletedAt?: import("../../types").Timestamp | undefined;
        isActive?: boolean | undefined;
    }) | ({
        id: string;
        _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
    } & {
        type: "behavior";
        name: string;
        tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        id?: string | undefined;
        createdAt?: import("../../types").Timestamp | undefined;
        updatedAt?: import("../../types").Timestamp | undefined;
        behaviorIds?: string[] | undefined;
        description?: string | undefined;
        ordinal?: number | undefined;
        tags?: Record<string, Record<string, number>> | undefined;
        indications?: {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        } | undefined;
        summary?: string | undefined;
        isTemplate?: boolean | undefined;
        notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
        notificationBodyCustomText?: string | undefined;
        tacticsByPath?: Record<string, any> | undefined;
        isGenerated?: boolean | undefined;
        generationSource?: "impulse_debrief" | undefined;
        generationSignature?: string | undefined;
        generatedFromTacticIds?: string[] | undefined;
        generatedFromSessionCount?: number | undefined;
        planSteps?: ({
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } | {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        })[] | undefined;
        numberOfUses?: number | undefined;
        numberOfSuccesses?: number | undefined;
        numberOfSetbacks?: number | undefined;
        lastUsedAt?: import("../../types").Timestamp | undefined;
        affirmedAt?: import("../../types").Timestamp | undefined;
        deletedAt?: import("../../types").Timestamp | undefined;
        isActive?: boolean | undefined;
    });
    planId: string;
    matchedAt: import("../../types").Timestamp;
}, {
    source: "tags" | "improvised";
    plan: ({
        id: string;
        _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
    } & {
        type: "trigger";
        name: string;
        tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        id?: string | undefined;
        createdAt?: import("../../types").Timestamp | undefined;
        updatedAt?: import("../../types").Timestamp | undefined;
        behaviorIds?: string[] | undefined;
        description?: string | undefined;
        ordinal?: number | undefined;
        tags?: Record<string, Record<string, number>> | undefined;
        indications?: {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        } | undefined;
        summary?: string | undefined;
        isTemplate?: boolean | undefined;
        notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
        notificationBodyCustomText?: string | undefined;
        tacticsByPath?: Record<string, any> | undefined;
        questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
        isGenerated?: boolean | undefined;
        generationSource?: "impulse_debrief" | undefined;
        generationSignature?: string | undefined;
        generatedFromTacticIds?: string[] | undefined;
        generatedFromSessionCount?: number | undefined;
        planSteps?: ({
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } | {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        })[] | undefined;
        numberOfUses?: number | undefined;
        numberOfSuccesses?: number | undefined;
        numberOfSetbacks?: number | undefined;
        lastUsedAt?: import("../../types").Timestamp | undefined;
        affirmedAt?: import("../../types").Timestamp | undefined;
        deletedAt?: import("../../types").Timestamp | undefined;
        isActive?: boolean | undefined;
    }) | ({
        id: string;
        _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
    } & {
        type: "scheduled";
        name: string;
        tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        hour: number;
        minute: number;
        weekdays: number[];
        id?: string | undefined;
        createdAt?: import("../../types").Timestamp | undefined;
        updatedAt?: import("../../types").Timestamp | undefined;
        behaviorIds?: string[] | undefined;
        description?: string | undefined;
        ordinal?: number | undefined;
        tags?: Record<string, Record<string, number>> | undefined;
        indications?: {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        } | undefined;
        summary?: string | undefined;
        enabled?: boolean | undefined;
        isTemplate?: boolean | undefined;
        notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
        notificationBodyCustomText?: string | undefined;
        tacticsByPath?: Record<string, any> | undefined;
        questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
        isGenerated?: boolean | undefined;
        generationSource?: "impulse_debrief" | undefined;
        generationSignature?: string | undefined;
        generatedFromTacticIds?: string[] | undefined;
        generatedFromSessionCount?: number | undefined;
        planSteps?: ({
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } | {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        })[] | undefined;
        numberOfUses?: number | undefined;
        numberOfSuccesses?: number | undefined;
        numberOfSetbacks?: number | undefined;
        lastUsedAt?: import("../../types").Timestamp | undefined;
        affirmedAt?: import("../../types").Timestamp | undefined;
        deletedAt?: import("../../types").Timestamp | undefined;
    }) | ({
        id: string;
        _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
    } & {
        type: "default";
        name: string;
        tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        id?: string | undefined;
        createdAt?: import("../../types").Timestamp | undefined;
        updatedAt?: import("../../types").Timestamp | undefined;
        behaviorIds?: string[] | undefined;
        description?: string | undefined;
        ordinal?: number | undefined;
        tags?: Record<string, Record<string, number>> | undefined;
        indications?: {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        } | undefined;
        summary?: string | undefined;
        isTemplate?: boolean | undefined;
        notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
        notificationBodyCustomText?: string | undefined;
        tacticsByPath?: Record<string, any> | undefined;
        questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
        isGenerated?: boolean | undefined;
        generationSource?: "impulse_debrief" | undefined;
        generationSignature?: string | undefined;
        generatedFromTacticIds?: string[] | undefined;
        generatedFromSessionCount?: number | undefined;
        planSteps?: ({
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } | {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        })[] | undefined;
        numberOfUses?: number | undefined;
        numberOfSuccesses?: number | undefined;
        numberOfSetbacks?: number | undefined;
        lastUsedAt?: import("../../types").Timestamp | undefined;
        affirmedAt?: import("../../types").Timestamp | undefined;
        deletedAt?: import("../../types").Timestamp | undefined;
        isActive?: boolean | undefined;
    }) | ({
        id: string;
        _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
    } & {
        type: "behavior";
        name: string;
        tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
        id?: string | undefined;
        createdAt?: import("../../types").Timestamp | undefined;
        updatedAt?: import("../../types").Timestamp | undefined;
        behaviorIds?: string[] | undefined;
        description?: string | undefined;
        ordinal?: number | undefined;
        tags?: Record<string, Record<string, number>> | undefined;
        indications?: {
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTemplateNames?: string[] | undefined;
        } | undefined;
        summary?: string | undefined;
        isTemplate?: boolean | undefined;
        notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
        notificationBodyCustomText?: string | undefined;
        tacticsByPath?: Record<string, any> | undefined;
        questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
        isGenerated?: boolean | undefined;
        generationSource?: "impulse_debrief" | undefined;
        generationSignature?: string | undefined;
        generatedFromTacticIds?: string[] | undefined;
        generatedFromSessionCount?: number | undefined;
        planSteps?: ({
            type: "fixedTactic";
            tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } | {
            type: "collectionPick";
            collectionId: string;
            label?: string | undefined;
        })[] | undefined;
        numberOfUses?: number | undefined;
        numberOfSuccesses?: number | undefined;
        numberOfSetbacks?: number | undefined;
        lastUsedAt?: import("../../types").Timestamp | undefined;
        affirmedAt?: import("../../types").Timestamp | undefined;
        deletedAt?: import("../../types").Timestamp | undefined;
        isActive?: boolean | undefined;
    });
    planId: string;
    matchedAt: import("../../types").Timestamp;
}>;
export type SuggestedPlan = z.infer<typeof suggestedPlanSchema>;
export declare const impulseSessionSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    title: z.ZodString;
    behaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    momentId: z.ZodOptional<z.ZodString>;
    date: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
    dateString: z.ZodString;
    userId: z.ZodString;
    mode: z.ZodDefault<z.ZodEnum<["text", "voice"]>>;
    voiceEnabled: z.ZodOptional<z.ZodBoolean>;
    currentTactic: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        links: z.ZodOptional<z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            title: z.ZodOptional<z.ZodString>;
            imageUrl: z.ZodOptional<z.ZodString>;
            domain: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            url: string;
            title?: string | undefined;
            imageUrl?: string | undefined;
            domain?: string | undefined;
        }, {
            url: string;
            title?: string | undefined;
            imageUrl?: string | undefined;
            domain?: string | undefined;
        }>, "many">>;
        notes: z.ZodOptional<z.ZodArray<z.ZodObject<{
            text: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            text: string;
        }, {
            text: string;
        }>, "many">>;
        aiInstructions: z.ZodOptional<z.ZodString>;
        understanding: z.ZodOptional<z.ZodObject<{
            satisfies: z.ZodOptional<z.ZodArray<z.ZodEnum<["relaxation", "stimulation", "escape", "connection", "control", "pleasure", "achievement", "boredom_relief", "comfort", "focus"]>, "many">>;
            note: z.ZodOptional<z.ZodString>;
            avoidWhen: z.ZodOptional<z.ZodString>;
            updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        }, "strip", z.ZodTypeAny, {
            updatedAt?: import("../../types").Timestamp | undefined;
            note?: string | undefined;
            satisfies?: ("relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus")[] | undefined;
            avoidWhen?: string | undefined;
        }, {
            updatedAt?: import("../../types").Timestamp | undefined;
            note?: string | undefined;
            satisfies?: ("relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus")[] | undefined;
            avoidWhen?: string | undefined;
        }>>;
        createdByUid: z.ZodOptional<z.ZodString>;
        recommended: z.ZodOptional<z.ZodBoolean>;
        phase: z.ZodOptional<z.ZodEnum<["regulate", "shift", "reengage"]>>;
        modality: z.ZodCatch<z.ZodOptional<z.ZodEnum<["move", "still", "sense", "reflect", "connect", "environment"]>>>;
        steps: z.ZodArray<z.ZodEffects<z.ZodDiscriminatedUnion<"mode", [z.ZodObject<{
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodOptional<z.ZodLiteral<"default">>;
            text: z.ZodString;
            durationSeconds: z.ZodOptional<z.ZodNumber>;
            requiresPhotoVerification: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            text: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            mode?: "default" | undefined;
            durationSeconds?: number | undefined;
            requiresPhotoVerification?: boolean | undefined;
        }, {
            text: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            mode?: "default" | undefined;
            durationSeconds?: number | undefined;
            requiresPhotoVerification?: boolean | undefined;
        }>, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"breathing">;
            breathingPattern: z.ZodObject<{
                inhale: z.ZodNumber;
                hold: z.ZodOptional<z.ZodNumber>;
                exhale: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                inhale: number;
                exhale: number;
                hold?: number | undefined;
            }, {
                inhale: number;
                exhale: number;
                hold?: number | undefined;
            }>;
            cycles: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            mode: "breathing";
            breathingPattern: {
                inhale: number;
                exhale: number;
                hold?: number | undefined;
            };
            text?: string | undefined;
            cycles?: number | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, {
            mode: "breathing";
            breathingPattern: {
                inhale: number;
                exhale: number;
                hold?: number | undefined;
            };
            text?: string | undefined;
            cycles?: number | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }>, z.ZodObject<{
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"capture">;
            id: z.ZodOptional<z.ZodString>;
            createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            text: z.ZodString;
            placeholder: z.ZodOptional<z.ZodString>;
            behaviorId: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            text: string;
            mode: "capture";
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorId?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            placeholder?: string | undefined;
        }, {
            text: string;
            mode: "capture";
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorId?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            placeholder?: string | undefined;
        }>, z.ZodObject<{
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"notifySupport">;
            groupId: z.ZodString;
            text: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            text: string;
            mode: "notifySupport";
            groupId: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, {
            text: string;
            mode: "notifySupport";
            groupId: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }>, z.ZodObject<{
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"question">;
            id: z.ZodOptional<z.ZodString>;
            createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            text: z.ZodString;
            answerSpec: z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
                type: z.ZodLiteral<"text">;
                suggestedResponses: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            }, "strip", z.ZodTypeAny, {
                type: "text";
                suggestedResponses?: string[] | undefined;
            }, {
                type: "text";
                suggestedResponses?: string[] | undefined;
            }>, z.ZodObject<{
                type: z.ZodLiteral<"choice">;
                options: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    label: z.ZodString;
                }, "strip", z.ZodTypeAny, {
                    id: string;
                    label: string;
                }, {
                    id: string;
                    label: string;
                }>, "many">;
            }, "strip", z.ZodTypeAny, {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "choice";
            }, {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "choice";
            }>, z.ZodObject<{
                type: z.ZodLiteral<"multiChoice">;
                options: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    label: z.ZodString;
                }, "strip", z.ZodTypeAny, {
                    id: string;
                    label: string;
                }, {
                    id: string;
                    label: string;
                }>, "many">;
            }, "strip", z.ZodTypeAny, {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "multiChoice";
            }, {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "multiChoice";
            }>, z.ZodObject<{
                type: z.ZodLiteral<"slider1To10">;
                sliderConfig: z.ZodDefault<z.ZodObject<{
                    minLabel: z.ZodOptional<z.ZodString>;
                    maxLabel: z.ZodOptional<z.ZodString>;
                }, "strip", z.ZodTypeAny, {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                }, {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                type: "slider1To10";
                sliderConfig: {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                };
            }, {
                type: "slider1To10";
                sliderConfig?: {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                } | undefined;
            }>]>;
        }, "strip", z.ZodTypeAny, {
            text: string;
            mode: "question";
            answerSpec: {
                type: "text";
                suggestedResponses?: string[] | undefined;
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "choice";
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "multiChoice";
            } | {
                type: "slider1To10";
                sliderConfig: {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                };
            };
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, {
            text: string;
            mode: "question";
            answerSpec: {
                type: "text";
                suggestedResponses?: string[] | undefined;
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "choice";
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "multiChoice";
            } | {
                type: "slider1To10";
                sliderConfig?: {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                } | undefined;
            };
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }>, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"media">;
            media: z.ZodArray<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>, "many">;
        }, "strip", z.ZodTypeAny, {
            mode: "media";
            media: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }[];
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, {
            mode: "media";
            media: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }[];
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }>, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"audio">;
            audio: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            generationJobId: z.ZodOptional<z.ZodString>;
            autoplay: z.ZodOptional<z.ZodBoolean>;
            loopCount: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            mode: "audio";
            audio?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            generationJobId?: string | undefined;
            autoplay?: boolean | undefined;
            loopCount?: number | undefined;
        }, {
            mode: "audio";
            audio?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            generationJobId?: string | undefined;
            autoplay?: boolean | undefined;
            loopCount?: number | undefined;
        }>, z.ZodObject<{
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"affirmation">;
            text: z.ZodDefault<z.ZodString>;
            affirmationText: z.ZodString;
            repeatCount: z.ZodDefault<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            text: string;
            mode: "affirmation";
            affirmationText: string;
            repeatCount: number;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, {
            mode: "affirmation";
            affirmationText: string;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            repeatCount?: number | undefined;
        }>, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"pedometer">;
            targetSteps: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            mode: "pedometer";
            targetSteps: number;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, {
            mode: "pedometer";
            targetSteps: number;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }>, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"phoneCall">;
            contactName: z.ZodString;
            phoneNumber: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            mode: "phoneCall";
            contactName: string;
            phoneNumber: string;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, {
            mode: "phoneCall";
            contactName: string;
            phoneNumber: string;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }>, z.ZodObject<{
            text: z.ZodOptional<z.ZodString>;
            backgroundImage: z.ZodOptional<z.ZodObject<{
                createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
                uri: z.ZodString;
                storagePath: z.ZodString;
                contentType: z.ZodString;
                title: z.ZodOptional<z.ZodString>;
                sizeBytes: z.ZodOptional<z.ZodNumber>;
                metadata: z.ZodOptional<z.ZodObject<{
                    width: z.ZodOptional<z.ZodNumber>;
                    height: z.ZodOptional<z.ZodNumber>;
                    durationMs: z.ZodOptional<z.ZodNumber>;
                    transcript: z.ZodOptional<z.ZodString>;
                    lyrics: z.ZodOptional<z.ZodString>;
                    lyricsAlignment: z.ZodOptional<z.ZodObject<{
                        words: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                        }>, "many">;
                        lines: z.ZodArray<z.ZodObject<{
                            text: z.ZodString;
                            startS: z.ZodNumber;
                            endS: z.ZodNumber;
                            wordStart: z.ZodNumber;
                            wordEnd: z.ZodNumber;
                        }, "strip", z.ZodTypeAny, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }, {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }>, "many">;
                    }, "strip", z.ZodTypeAny, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }, {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    }>>;
                    meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        db: z.ZodNumber;
                        timestampMs: z.ZodOptional<z.ZodNumber>;
                    }, "strip", z.ZodTypeAny, {
                        db: number;
                        timestampMs?: number | undefined;
                    }, {
                        db: number;
                        timestampMs?: number | undefined;
                    }>, "many">>;
                }, "strip", z.ZodTypeAny, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }, {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                }>>;
            }, "strip", z.ZodTypeAny, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }, {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        } & {
            mode: z.ZodLiteral<"zara">;
            direction: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            mode: "zara";
            text?: string | undefined;
            direction?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, {
            mode: "zara";
            text?: string | undefined;
            direction?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }>]>, {
            text: string;
            mode: "affirmation";
            affirmationText: string;
            repeatCount: number;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "audio";
            audio?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            generationJobId?: string | undefined;
            autoplay?: boolean | undefined;
            loopCount?: number | undefined;
        } | {
            mode: "breathing";
            breathingPattern: {
                inhale: number;
                exhale: number;
                hold?: number | undefined;
            };
            text?: string | undefined;
            cycles?: number | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "capture";
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorId?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            placeholder?: string | undefined;
        } | {
            text: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            mode?: "default" | undefined;
            durationSeconds?: number | undefined;
            requiresPhotoVerification?: boolean | undefined;
        } | {
            mode: "media";
            media: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }[];
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "pedometer";
            targetSteps: number;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "notifySupport";
            groupId: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "phoneCall";
            contactName: string;
            phoneNumber: string;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "question";
            answerSpec: {
                type: "text";
                suggestedResponses?: string[] | undefined;
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "choice";
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "multiChoice";
            } | {
                type: "slider1To10";
                sliderConfig: {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                };
            };
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "zara";
            text?: string | undefined;
            direction?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        }, unknown>, "many">;
        tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        isMultiStep: z.ZodOptional<z.ZodBoolean>;
        autoplay: z.ZodOptional<z.ZodBoolean>;
        indications: z.ZodOptional<z.ZodObject<{
            behaviors: z.ZodOptional<z.ZodArray<z.ZodObject<{
                behaviorId: z.ZodString;
                behaviorName: z.ZodString;
                weight: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }, {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }>, "many">>;
            behaviorTopics: z.ZodOptional<z.ZodArray<z.ZodObject<{
                behaviorTopicId: z.ZodString;
                weight: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                weight: number;
                behaviorTopicId: string;
            }, {
                weight: number;
                behaviorTopicId: string;
            }>, "many">>;
            tags: z.ZodOptional<z.ZodArray<z.ZodObject<{
                tagGroupName: z.ZodString;
                optionLabels: z.ZodArray<z.ZodString, "many">;
                weight: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }, {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }>, "many">>;
        }, "strip", z.ZodTypeAny, {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        }, {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        }>>;
        contraindications: z.ZodOptional<z.ZodObject<{
            behaviors: z.ZodOptional<z.ZodArray<z.ZodObject<{
                behaviorId: z.ZodString;
                behaviorName: z.ZodString;
                weight: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }, {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }>, "many">>;
            behaviorTopics: z.ZodOptional<z.ZodArray<z.ZodObject<{
                behaviorTopicId: z.ZodString;
                weight: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                weight: number;
                behaviorTopicId: string;
            }, {
                weight: number;
                behaviorTopicId: string;
            }>, "many">>;
            tags: z.ZodOptional<z.ZodArray<z.ZodObject<{
                tagGroupName: z.ZodString;
                optionLabels: z.ZodArray<z.ZodString, "many">;
                weight: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }, {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }>, "many">>;
        }, "strip", z.ZodTypeAny, {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        }, {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        }>>;
        completionTrigger: z.ZodOptional<z.ZodEnum<["device-restart"]>>;
        effectiveness: z.ZodOptional<z.ZodEnum<["low", "medium", "high"]>>;
        timeToComplete: z.ZodOptional<z.ZodEnum<["quick", "medium", "long"]>>;
        effort: z.ZodOptional<z.ZodEnum<["low", "medium", "high"]>>;
        worksAnywhere: z.ZodOptional<z.ZodBoolean>;
        presumesState: z.ZodOptional<z.ZodString>;
        excludeModes: z.ZodOptional<z.ZodArray<z.ZodEnum<["voice", "text"]>, "many">>;
        aiConfiguration: z.ZodOptional<z.ZodObject<{
            defaultConversationMode: z.ZodOptional<z.ZodEnum<["voice", "text"]>>;
            goal: z.ZodString;
            prompt: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            goal: string;
            defaultConversationMode?: "text" | "voice" | undefined;
            prompt?: string | undefined;
        }, {
            goal: string;
            defaultConversationMode?: "text" | "voice" | undefined;
            prompt?: string | undefined;
        }>>;
        generationStatus: z.ZodOptional<z.ZodEnum<["pending", "processing", "completed", "failed"]>>;
        generationError: z.ZodOptional<z.ZodString>;
        generationProvider: z.ZodOptional<z.ZodString>;
        generationProviderJobId: z.ZodOptional<z.ZodString>;
        generationPrompt: z.ZodOptional<z.ZodString>;
        generationVoice: z.ZodOptional<z.ZodNullable<z.ZodEnum<["m", "f"]>>>;
        collectionTemplateIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        sourceRefPath: z.ZodOptional<z.ZodString>;
        keptAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        createdAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
        updatedAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
    }, "strip", z.ZodTypeAny, {
        createdAt: import("../../types").Timestamp;
        updatedAt: import("../../types").Timestamp;
        steps: ({
            text: string;
            mode: "affirmation";
            affirmationText: string;
            repeatCount: number;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "audio";
            audio?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            generationJobId?: string | undefined;
            autoplay?: boolean | undefined;
            loopCount?: number | undefined;
        } | {
            mode: "breathing";
            breathingPattern: {
                inhale: number;
                exhale: number;
                hold?: number | undefined;
            };
            text?: string | undefined;
            cycles?: number | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "capture";
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorId?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            placeholder?: string | undefined;
        } | {
            text: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            mode?: "default" | undefined;
            durationSeconds?: number | undefined;
            requiresPhotoVerification?: boolean | undefined;
        } | {
            mode: "media";
            media: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }[];
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "pedometer";
            targetSteps: number;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "notifySupport";
            groupId: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "phoneCall";
            contactName: string;
            phoneNumber: string;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "question";
            answerSpec: {
                type: "text";
                suggestedResponses?: string[] | undefined;
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "choice";
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "multiChoice";
            } | {
                type: "slider1To10";
                sliderConfig: {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                };
            };
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "zara";
            text?: string | undefined;
            direction?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        })[];
        id?: string | undefined;
        title?: string | undefined;
        description?: string | undefined;
        modality?: "move" | "still" | "sense" | "reflect" | "connect" | "environment" | undefined;
        tags?: string[] | undefined;
        autoplay?: boolean | undefined;
        links?: {
            url: string;
            title?: string | undefined;
            imageUrl?: string | undefined;
            domain?: string | undefined;
        }[] | undefined;
        notes?: {
            text: string;
        }[] | undefined;
        aiInstructions?: string | undefined;
        understanding?: {
            updatedAt?: import("../../types").Timestamp | undefined;
            note?: string | undefined;
            satisfies?: ("relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus")[] | undefined;
            avoidWhen?: string | undefined;
        } | undefined;
        createdByUid?: string | undefined;
        recommended?: boolean | undefined;
        phase?: "shift" | "regulate" | "reengage" | undefined;
        isMultiStep?: boolean | undefined;
        indications?: {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        } | undefined;
        contraindications?: {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        } | undefined;
        completionTrigger?: "device-restart" | undefined;
        effectiveness?: "medium" | "low" | "high" | undefined;
        timeToComplete?: "medium" | "long" | "quick" | undefined;
        effort?: "medium" | "low" | "high" | undefined;
        worksAnywhere?: boolean | undefined;
        presumesState?: string | undefined;
        excludeModes?: ("text" | "voice")[] | undefined;
        aiConfiguration?: {
            goal: string;
            defaultConversationMode?: "text" | "voice" | undefined;
            prompt?: string | undefined;
        } | undefined;
        generationStatus?: "pending" | "completed" | "failed" | "processing" | undefined;
        generationError?: string | undefined;
        generationProvider?: string | undefined;
        generationProviderJobId?: string | undefined;
        generationPrompt?: string | undefined;
        generationVoice?: "m" | "f" | null | undefined;
        collectionTemplateIds?: string[] | undefined;
        sourceRefPath?: string | undefined;
        keptAt?: import("../../types").Timestamp | undefined;
    }, {
        createdAt: import("../../types").Timestamp;
        updatedAt: import("../../types").Timestamp;
        steps: unknown[];
        id?: string | undefined;
        title?: string | undefined;
        description?: string | undefined;
        modality?: unknown;
        tags?: string[] | undefined;
        autoplay?: boolean | undefined;
        links?: {
            url: string;
            title?: string | undefined;
            imageUrl?: string | undefined;
            domain?: string | undefined;
        }[] | undefined;
        notes?: {
            text: string;
        }[] | undefined;
        aiInstructions?: string | undefined;
        understanding?: {
            updatedAt?: import("../../types").Timestamp | undefined;
            note?: string | undefined;
            satisfies?: ("relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus")[] | undefined;
            avoidWhen?: string | undefined;
        } | undefined;
        createdByUid?: string | undefined;
        recommended?: boolean | undefined;
        phase?: "shift" | "regulate" | "reengage" | undefined;
        isMultiStep?: boolean | undefined;
        indications?: {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        } | undefined;
        contraindications?: {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        } | undefined;
        completionTrigger?: "device-restart" | undefined;
        effectiveness?: "medium" | "low" | "high" | undefined;
        timeToComplete?: "medium" | "long" | "quick" | undefined;
        effort?: "medium" | "low" | "high" | undefined;
        worksAnywhere?: boolean | undefined;
        presumesState?: string | undefined;
        excludeModes?: ("text" | "voice")[] | undefined;
        aiConfiguration?: {
            goal: string;
            defaultConversationMode?: "text" | "voice" | undefined;
            prompt?: string | undefined;
        } | undefined;
        generationStatus?: "pending" | "completed" | "failed" | "processing" | undefined;
        generationError?: string | undefined;
        generationProvider?: string | undefined;
        generationProviderJobId?: string | undefined;
        generationPrompt?: string | undefined;
        generationVoice?: "m" | "f" | null | undefined;
        collectionTemplateIds?: string[] | undefined;
        sourceRefPath?: string | undefined;
        keptAt?: import("../../types").Timestamp | undefined;
    }>>;
    currentTacticStepIndex: z.ZodOptional<z.ZodNumber>;
    isDraft: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    showTactics: z.ZodOptional<z.ZodBoolean>;
    summaryData: z.ZodOptional<z.ZodObject<{
        type: z.ZodOptional<z.ZodEnum<["impulse", "general", "onboarding", "recap", "behavior", "dayRecap", "timePlan", "locationPlan", "adjustment"]>>;
        tacticsByTitle: z.ZodRecord<z.ZodString, z.ZodArray<z.ZodAny, "many">>;
        behaviorsByName: z.ZodRecord<z.ZodString, z.ZodArray<z.ZodAny, "many">>;
        outcomeLogs: z.ZodArray<z.ZodAny, "many">;
        plansLogs: z.ZodArray<z.ZodAny, "many">;
        metricLogs: z.ZodOptional<z.ZodArray<z.ZodAny, "many">>;
        firstMessageLog: z.ZodOptional<z.ZodAny>;
        firstCallLog: z.ZodOptional<z.ZodAny>;
        hasContent: z.ZodBoolean;
    }, "strip", z.ZodTypeAny, {
        tacticsByTitle: Record<string, any[]>;
        behaviorsByName: Record<string, any[]>;
        outcomeLogs: any[];
        plansLogs: any[];
        hasContent: boolean;
        type?: "onboarding" | "behavior" | "impulse" | "general" | "recap" | "dayRecap" | "timePlan" | "locationPlan" | "adjustment" | undefined;
        metricLogs?: any[] | undefined;
        firstMessageLog?: any;
        firstCallLog?: any;
    }, {
        tacticsByTitle: Record<string, any[]>;
        behaviorsByName: Record<string, any[]>;
        outcomeLogs: any[];
        plansLogs: any[];
        hasContent: boolean;
        type?: "onboarding" | "behavior" | "impulse" | "general" | "recap" | "dayRecap" | "timePlan" | "locationPlan" | "adjustment" | undefined;
        metricLogs?: any[] | undefined;
        firstMessageLog?: any;
        firstCallLog?: any;
    }>>;
    behaviorDataTotals: z.ZodOptional<z.ZodArray<z.ZodObject<{
        behaviorId: z.ZodOptional<z.ZodString>;
        behaviorName: z.ZodOptional<z.ZodString>;
        behaviorTrackingUnit: z.ZodOptional<z.ZodString>;
        trackingType: z.ZodOptional<z.ZodEnum<["counter", "timer", "scale", "occurrence"]>>;
        value: z.ZodOptional<z.ZodNumber>;
        formattedValue: z.ZodOptional<z.ZodString>;
        period: z.ZodOptional<z.ZodEnum<["daily", "weekly"]>>;
    }, "strip", z.ZodTypeAny, {
        value?: number | undefined;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        behaviorTrackingUnit?: string | undefined;
        trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
        formattedValue?: string | undefined;
        period?: "daily" | "weekly" | undefined;
    }, {
        value?: number | undefined;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        behaviorTrackingUnit?: string | undefined;
        trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
        formattedValue?: string | undefined;
        period?: "daily" | "weekly" | undefined;
    }>, "many">>;
    seededInstructions: z.ZodOptional<z.ZodString>;
    strategyId: z.ZodOptional<z.ZodString>;
    defaultSystemPrompt: z.ZodOptional<z.ZodString>;
    summary: z.ZodOptional<z.ZodString>;
    aiSummary: z.ZodOptional<z.ZodString>;
    summaryRequestedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    summarizedAt: z.ZodNullable<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    summarizeClaimedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    sweepsOwed: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    reflectRequestedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    followUpPending: z.ZodOptional<z.ZodBoolean>;
    followUpSentAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    debriefCombinedIntoSessionId: z.ZodOptional<z.ZodString>;
    origin: z.ZodOptional<z.ZodEnum<["native", "mac", "ring"]>>;
    source: z.ZodOptional<z.ZodEnum<["adjustment", "morningCheckIn"]>>;
    morningCheckIn: z.ZodOptional<z.ZodObject<{
        deliveredAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
        deliveredAs: z.ZodEnum<["call", "push"]>;
        dateString: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        dateString: string;
        deliveredAt: import("../../types").Timestamp;
        deliveredAs: "push" | "call";
    }, {
        dateString: string;
        deliveredAt: import("../../types").Timestamp;
        deliveredAs: "push" | "call";
    }>>;
    timeUnspecified: z.ZodOptional<z.ZodBoolean>;
    triggerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    agentConnectedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    sharingMessage: z.ZodOptional<z.ZodString>;
    sharedWithUserIds: z.ZodArray<z.ZodString, "many">;
    sharedWithSupportGroups: z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">;
    openAfter: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    firstOpenedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    lastReadAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    unreadSince: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    lastMessageAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    lastMessagePreview: z.ZodOptional<z.ZodString>;
    hiddenFromHomeAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    responseStartedProcessingAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    responseRequestId: z.ZodOptional<z.ZodString>;
    responseError: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    planStartedProcessingAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    startedPlanIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    completedPlanIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    activeCallLogId: z.ZodOptional<z.ZodString>;
    supportMessageId: z.ZodOptional<z.ZodString>;
    coachGuidanceItems: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        text: z.ZodString;
        sentAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        text: string;
        sentAt: import("../../types").Timestamp;
    }, {
        id: string;
        text: string;
        sentAt: import("../../types").Timestamp;
    }>, "many">>;
    liveCallContextUpdates: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        text: z.ZodString;
        createdAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
        respond: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        createdAt: import("../../types").Timestamp;
        text: string;
        respond?: boolean | undefined;
    }, {
        id: string;
        createdAt: import("../../types").Timestamp;
        text: string;
        respond?: boolean | undefined;
    }>, "many">>;
    tags: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodString, "many">>>;
    aiFinalizedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    closeDecidedBy: z.ZodOptional<z.ZodEnum<["ai", "reviewer"]>>;
    startedDeletingAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    deletingError: z.ZodOptional<z.ZodString>;
} & {
    type: z.ZodLiteral<"impulse">;
    behaviorDocs: z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">;
    debriefAfter: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    debriefBefore: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
    debriefUrgeLogInsertedAt: z.ZodOptional<z.ZodNullable<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>>;
    actedOnUrge: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    inferredOutcome: z.ZodOptional<z.ZodObject<{
        actedOnUrge: z.ZodBoolean;
        confidence: z.ZodNumber;
        evidence: z.ZodArray<z.ZodString, "many">;
        inferredAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
    }, "strip", z.ZodTypeAny, {
        confidence: number;
        evidence: string[];
        actedOnUrge: boolean;
        inferredAt: import("../../types").Timestamp;
    }, {
        confidence: number;
        evidence: string[];
        actedOnUrge: boolean;
        inferredAt: import("../../types").Timestamp;
    }>>;
    mostHelpfulTacticId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    debriefNote: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    generatedPlanId: z.ZodOptional<z.ZodString>;
    phase: z.ZodOptional<z.ZodEnum<["regulate", "debrief", "contain"]>>;
    hasScheduledCheckIn: z.ZodOptional<z.ZodBoolean>;
    planStale: z.ZodOptional<z.ZodBoolean>;
    resolvedPlanId: z.ZodOptional<z.ZodString>;
    recommendedTactics: z.ZodOptional<z.ZodArray<z.ZodObject<{
        tacticId: z.ZodString;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        phase: z.ZodCatch<z.ZodOptional<z.ZodEnum<["regulate", "shift", "reengage"]>>>;
        modality: z.ZodCatch<z.ZodOptional<z.ZodEnum<["move", "still", "sense", "reflect", "connect", "environment"]>>>;
        effort: z.ZodCatch<z.ZodOptional<z.ZodEnum<["low", "medium", "high"]>>>;
        worksAnywhere: z.ZodOptional<z.ZodBoolean>;
        completionTrigger: z.ZodCatch<z.ZodOptional<z.ZodEnum<["device-restart"]>>>;
        firstStepText: z.ZodOptional<z.ZodString>;
        tacticRefPath: z.ZodOptional<z.ZodString>;
        /** One-line rendering of the tactic's per-user understanding (note +
         * avoidWhen), denormalised at extraction time for prompt display. */
        forUser: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        title: string;
        tacticId: string;
        tacticRefPath?: string | undefined;
        description?: string | undefined;
        modality?: "move" | "still" | "sense" | "reflect" | "connect" | "environment" | undefined;
        phase?: "shift" | "regulate" | "reengage" | undefined;
        completionTrigger?: "device-restart" | undefined;
        effort?: "medium" | "low" | "high" | undefined;
        worksAnywhere?: boolean | undefined;
        firstStepText?: string | undefined;
        forUser?: string | undefined;
    }, {
        title: string;
        tacticId: string;
        tacticRefPath?: string | undefined;
        description?: string | undefined;
        modality?: unknown;
        phase?: unknown;
        completionTrigger?: unknown;
        effort?: unknown;
        worksAnywhere?: boolean | undefined;
        firstStepText?: string | undefined;
        forUser?: string | undefined;
    }>, "many">>;
    preparedNext: z.ZodOptional<z.ZodObject<{
        kind: z.ZodEnum<["agreement", "choice"]>;
        /** One entry for an agreement, exactly two for a choice. */
        options: z.ZodArray<z.ZodObject<{
            tacticId: z.ZodString;
            title: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            phase: z.ZodCatch<z.ZodOptional<z.ZodEnum<["regulate", "shift", "reengage"]>>>;
            modality: z.ZodCatch<z.ZodOptional<z.ZodEnum<["move", "still", "sense", "reflect", "connect", "environment"]>>>;
            effort: z.ZodCatch<z.ZodOptional<z.ZodEnum<["low", "medium", "high"]>>>;
            worksAnywhere: z.ZodOptional<z.ZodBoolean>;
            completionTrigger: z.ZodCatch<z.ZodOptional<z.ZodEnum<["device-restart"]>>>;
            firstStepText: z.ZodOptional<z.ZodString>;
            tacticRefPath: z.ZodOptional<z.ZodString>;
            /** One-line rendering of the tactic's per-user understanding (note +
             * avoidWhen), denormalised at extraction time for prompt display. */
            forUser: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            title: string;
            tacticId: string;
            tacticRefPath?: string | undefined;
            description?: string | undefined;
            modality?: "move" | "still" | "sense" | "reflect" | "connect" | "environment" | undefined;
            phase?: "shift" | "regulate" | "reengage" | undefined;
            completionTrigger?: "device-restart" | undefined;
            effort?: "medium" | "low" | "high" | undefined;
            worksAnywhere?: boolean | undefined;
            firstStepText?: string | undefined;
            forUser?: string | undefined;
        }, {
            title: string;
            tacticId: string;
            tacticRefPath?: string | undefined;
            description?: string | undefined;
            modality?: unknown;
            phase?: unknown;
            completionTrigger?: unknown;
            effort?: unknown;
            worksAnywhere?: boolean | undefined;
            firstStepText?: string | undefined;
            forUser?: string | undefined;
        }>, "many">;
        contrastAxis: z.ZodCatch<z.ZodOptional<z.ZodEnum<["modality", "phase", "effort", "ranking"]>>>;
        /** Set when the offer came from the user's own plan or agreement. */
        planId: z.ZodOptional<z.ZodString>;
        /** The situation the agreement was made for, for the coach's one-liner. */
        agreementSituation: z.ZodOptional<z.ZodString>;
        /** Where the agreement lives, so honouring it can be counted. */
        agreementSource: z.ZodOptional<z.ZodEnum<["trigger", "behavior"]>>;
        agreementSourceId: z.ZodOptional<z.ZodString>;
        /** What had been offered or completed when this was worked out. A mismatch
         * with the session's current spend is what marks it stale. */
        spentTacticIds: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        preparedAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
    }, "strip", z.ZodTypeAny, {
        options: {
            title: string;
            tacticId: string;
            tacticRefPath?: string | undefined;
            description?: string | undefined;
            modality?: "move" | "still" | "sense" | "reflect" | "connect" | "environment" | undefined;
            phase?: "shift" | "regulate" | "reengage" | undefined;
            completionTrigger?: "device-restart" | undefined;
            effort?: "medium" | "low" | "high" | undefined;
            worksAnywhere?: boolean | undefined;
            firstStepText?: string | undefined;
            forUser?: string | undefined;
        }[];
        kind: "agreement" | "choice";
        spentTacticIds: string[];
        preparedAt: import("../../types").Timestamp;
        planId?: string | undefined;
        contrastAxis?: "modality" | "phase" | "effort" | "ranking" | undefined;
        agreementSituation?: string | undefined;
        agreementSource?: "behavior" | "trigger" | undefined;
        agreementSourceId?: string | undefined;
    }, {
        options: {
            title: string;
            tacticId: string;
            tacticRefPath?: string | undefined;
            description?: string | undefined;
            modality?: unknown;
            phase?: unknown;
            completionTrigger?: unknown;
            effort?: unknown;
            worksAnywhere?: boolean | undefined;
            firstStepText?: string | undefined;
            forUser?: string | undefined;
        }[];
        kind: "agreement" | "choice";
        preparedAt: import("../../types").Timestamp;
        planId?: string | undefined;
        contrastAxis?: unknown;
        agreementSituation?: string | undefined;
        agreementSource?: "behavior" | "trigger" | undefined;
        agreementSourceId?: string | undefined;
        spentTacticIds?: string[] | undefined;
    }>>;
    suggestedPlan: z.ZodOptional<z.ZodObject<{
        planId: z.ZodString;
        plan: z.ZodUnion<[z.ZodIntersection<z.ZodObject<{
            id: z.ZodString;
            _ref: z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>;
        }, "strip", z.ZodTypeAny, {
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        }, {
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        }>, z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            type: z.ZodType<"trigger", z.ZodTypeDef, "trigger">;
            ordinal: z.ZodOptional<z.ZodNumber>;
            isTemplate: z.ZodOptional<z.ZodBoolean>;
            summary: z.ZodOptional<z.ZodString>;
            notificationBodyMode: z.ZodOptional<z.ZodEnum<["default", "firstTactic", "custom"]>>;
            notificationBodyCustomText: z.ZodOptional<z.ZodString>;
            tactics: z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">;
            tacticsByPath: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
            questions: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">>>;
            tags: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>>;
            indications: z.ZodOptional<z.ZodObject<{
                tags: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    tagGroupName: z.ZodString;
                    optionLabels: z.ZodArray<z.ZodString, "many">;
                    weight: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }, {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }>, "many">>;
                behaviorTemplateNames: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            }, "strip", z.ZodTypeAny, {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            }, {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            }>>;
            isGenerated: z.ZodOptional<z.ZodBoolean>;
            generationSource: z.ZodOptional<z.ZodEnum<["impulse_debrief"]>>;
            generationSignature: z.ZodOptional<z.ZodString>;
            generatedFromTacticIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            generatedFromSessionCount: z.ZodOptional<z.ZodNumber>;
            planSteps: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
                type: z.ZodLiteral<"fixedTactic">;
                tacticRef: z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>;
            }, "strip", z.ZodTypeAny, {
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            }, {
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            }>, z.ZodObject<{
                type: z.ZodLiteral<"collectionPick">;
                collectionId: z.ZodString;
                label: z.ZodOptional<z.ZodString>;
            }, "strip", z.ZodTypeAny, {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            }, {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            }>]>, "many">>;
            behaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            numberOfUses: z.ZodOptional<z.ZodNumber>;
            numberOfSuccesses: z.ZodOptional<z.ZodNumber>;
            numberOfSetbacks: z.ZodOptional<z.ZodNumber>;
            lastUsedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            affirmedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            deletedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        } & {
            isActive: z.ZodOptional<z.ZodBoolean>;
        }, z.UnknownKeysParam, z.ZodTypeAny, {
            type: "trigger";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        }, {
            type: "trigger";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        }>>, z.ZodIntersection<z.ZodObject<{
            id: z.ZodString;
            _ref: z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>;
        }, "strip", z.ZodTypeAny, {
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        }, {
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        }>, z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            type: z.ZodType<"scheduled", z.ZodTypeDef, "scheduled">;
            ordinal: z.ZodOptional<z.ZodNumber>;
            isTemplate: z.ZodOptional<z.ZodBoolean>;
            summary: z.ZodOptional<z.ZodString>;
            notificationBodyMode: z.ZodOptional<z.ZodEnum<["default", "firstTactic", "custom"]>>;
            notificationBodyCustomText: z.ZodOptional<z.ZodString>;
            tactics: z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">;
            tacticsByPath: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
            questions: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">>>;
            tags: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>>;
            indications: z.ZodOptional<z.ZodObject<{
                tags: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    tagGroupName: z.ZodString;
                    optionLabels: z.ZodArray<z.ZodString, "many">;
                    weight: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }, {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }>, "many">>;
                behaviorTemplateNames: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            }, "strip", z.ZodTypeAny, {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            }, {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            }>>;
            isGenerated: z.ZodOptional<z.ZodBoolean>;
            generationSource: z.ZodOptional<z.ZodEnum<["impulse_debrief"]>>;
            generationSignature: z.ZodOptional<z.ZodString>;
            generatedFromTacticIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            generatedFromSessionCount: z.ZodOptional<z.ZodNumber>;
            planSteps: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
                type: z.ZodLiteral<"fixedTactic">;
                tacticRef: z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>;
            }, "strip", z.ZodTypeAny, {
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            }, {
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            }>, z.ZodObject<{
                type: z.ZodLiteral<"collectionPick">;
                collectionId: z.ZodString;
                label: z.ZodOptional<z.ZodString>;
            }, "strip", z.ZodTypeAny, {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            }, {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            }>]>, "many">>;
            behaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            numberOfUses: z.ZodOptional<z.ZodNumber>;
            numberOfSuccesses: z.ZodOptional<z.ZodNumber>;
            numberOfSetbacks: z.ZodOptional<z.ZodNumber>;
            lastUsedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            affirmedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            deletedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        } & {
            hour: z.ZodNumber;
            minute: z.ZodNumber;
            weekdays: z.ZodArray<z.ZodNumber, "many">;
            enabled: z.ZodOptional<z.ZodBoolean>;
        }, z.UnknownKeysParam, z.ZodTypeAny, {
            type: "scheduled";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            hour: number;
            minute: number;
            weekdays: number[];
            questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            enabled?: boolean | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
        }, {
            type: "scheduled";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            hour: number;
            minute: number;
            weekdays: number[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            enabled?: boolean | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
        }>>, z.ZodIntersection<z.ZodObject<{
            id: z.ZodString;
            _ref: z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>;
        }, "strip", z.ZodTypeAny, {
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        }, {
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        }>, z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            type: z.ZodType<"default", z.ZodTypeDef, "default">;
            ordinal: z.ZodOptional<z.ZodNumber>;
            isTemplate: z.ZodOptional<z.ZodBoolean>;
            summary: z.ZodOptional<z.ZodString>;
            notificationBodyMode: z.ZodOptional<z.ZodEnum<["default", "firstTactic", "custom"]>>;
            notificationBodyCustomText: z.ZodOptional<z.ZodString>;
            tactics: z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">;
            tacticsByPath: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
            questions: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">>>;
            tags: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>>;
            indications: z.ZodOptional<z.ZodObject<{
                tags: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    tagGroupName: z.ZodString;
                    optionLabels: z.ZodArray<z.ZodString, "many">;
                    weight: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }, {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }>, "many">>;
                behaviorTemplateNames: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            }, "strip", z.ZodTypeAny, {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            }, {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            }>>;
            isGenerated: z.ZodOptional<z.ZodBoolean>;
            generationSource: z.ZodOptional<z.ZodEnum<["impulse_debrief"]>>;
            generationSignature: z.ZodOptional<z.ZodString>;
            generatedFromTacticIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            generatedFromSessionCount: z.ZodOptional<z.ZodNumber>;
            planSteps: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
                type: z.ZodLiteral<"fixedTactic">;
                tacticRef: z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>;
            }, "strip", z.ZodTypeAny, {
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            }, {
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            }>, z.ZodObject<{
                type: z.ZodLiteral<"collectionPick">;
                collectionId: z.ZodString;
                label: z.ZodOptional<z.ZodString>;
            }, "strip", z.ZodTypeAny, {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            }, {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            }>]>, "many">>;
            behaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            affirmedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            deletedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        } & {
            lastUsedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            numberOfUses: z.ZodDefault<z.ZodNumber>;
            numberOfSuccesses: z.ZodDefault<z.ZodNumber>;
            numberOfSetbacks: z.ZodDefault<z.ZodNumber>;
            isActive: z.ZodOptional<z.ZodBoolean>;
        }, z.UnknownKeysParam, z.ZodTypeAny, {
            type: "default";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            numberOfUses: number;
            numberOfSuccesses: number;
            numberOfSetbacks: number;
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        }, {
            type: "default";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        }>>, z.ZodIntersection<z.ZodObject<{
            id: z.ZodString;
            _ref: z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>;
        }, "strip", z.ZodTypeAny, {
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        }, {
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        }>, z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            type: z.ZodType<"behavior", z.ZodTypeDef, "behavior">;
            ordinal: z.ZodOptional<z.ZodNumber>;
            isTemplate: z.ZodOptional<z.ZodBoolean>;
            summary: z.ZodOptional<z.ZodString>;
            notificationBodyMode: z.ZodOptional<z.ZodEnum<["default", "firstTactic", "custom"]>>;
            notificationBodyCustomText: z.ZodOptional<z.ZodString>;
            tactics: z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">;
            tacticsByPath: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
            questions: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>, "many">>>;
            tags: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>>;
            indications: z.ZodOptional<z.ZodObject<{
                tags: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    tagGroupName: z.ZodString;
                    optionLabels: z.ZodArray<z.ZodString, "many">;
                    weight: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }, {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }>, "many">>;
                behaviorTemplateNames: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            }, "strip", z.ZodTypeAny, {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            }, {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            }>>;
            isGenerated: z.ZodOptional<z.ZodBoolean>;
            generationSource: z.ZodOptional<z.ZodEnum<["impulse_debrief"]>>;
            generationSignature: z.ZodOptional<z.ZodString>;
            generatedFromTacticIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            generatedFromSessionCount: z.ZodOptional<z.ZodNumber>;
            planSteps: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<"type", [z.ZodObject<{
                type: z.ZodLiteral<"fixedTactic">;
                tacticRef: z.ZodType<import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>, z.ZodTypeDef, import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>>;
            }, "strip", z.ZodTypeAny, {
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            }, {
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            }>, z.ZodObject<{
                type: z.ZodLiteral<"collectionPick">;
                collectionId: z.ZodString;
                label: z.ZodOptional<z.ZodString>;
            }, "strip", z.ZodTypeAny, {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            }, {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            }>]>, "many">>;
            behaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            numberOfUses: z.ZodOptional<z.ZodNumber>;
            numberOfSuccesses: z.ZodOptional<z.ZodNumber>;
            numberOfSetbacks: z.ZodOptional<z.ZodNumber>;
            lastUsedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            affirmedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            createdAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            updatedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
            deletedAt: z.ZodOptional<z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>>;
        } & {
            isActive: z.ZodOptional<z.ZodBoolean>;
        }, z.UnknownKeysParam, z.ZodTypeAny, {
            type: "behavior";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        }, {
            type: "behavior";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        }>>]>;
        source: z.ZodEnum<["tags", "improvised"]>;
        matchedAt: z.ZodType<import("../../types").Timestamp, z.ZodTypeDef, import("../../types").Timestamp>;
    }, "strip", z.ZodTypeAny, {
        source: "tags" | "improvised";
        plan: ({
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } & {
            type: "trigger";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        }) | ({
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } & {
            type: "scheduled";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            hour: number;
            minute: number;
            weekdays: number[];
            questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            enabled?: boolean | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
        }) | ({
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } & {
            type: "default";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            numberOfUses: number;
            numberOfSuccesses: number;
            numberOfSetbacks: number;
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        }) | ({
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } & {
            type: "behavior";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        });
        planId: string;
        matchedAt: import("../../types").Timestamp;
    }, {
        source: "tags" | "improvised";
        plan: ({
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } & {
            type: "trigger";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        }) | ({
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } & {
            type: "scheduled";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            hour: number;
            minute: number;
            weekdays: number[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            enabled?: boolean | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
        }) | ({
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } & {
            type: "default";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        }) | ({
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } & {
            type: "behavior";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        });
        planId: string;
        matchedAt: import("../../types").Timestamp;
    }>>;
    protectNextWindowEligible: z.ZodOptional<z.ZodBoolean>;
    planPresentation: z.ZodOptional<z.ZodEnum<["pending", "presented"]>>;
    supersededBySessionId: z.ZodOptional<z.ZodString>;
    retrospective: z.ZodOptional<z.ZodBoolean>;
    callStyle: z.ZodOptional<z.ZodEnum<["accompany"]>>;
    sourceLogId: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    type: "impulse";
    date: import("../../types").Timestamp;
    userId: string;
    dateString: string;
    title: string;
    mode: "text" | "voice";
    sharedWithUserIds: string[];
    isDraft: boolean;
    summarizedAt: import("../../types").Timestamp | null;
    sharedWithSupportGroups: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
    behaviorDocs: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
    id?: string | undefined;
    createdAt?: import("../../types").Timestamp | undefined;
    updatedAt?: import("../../types").Timestamp | undefined;
    source?: "morningCheckIn" | "adjustment" | undefined;
    behaviorIds?: string[] | undefined;
    tags?: Record<string, string[]> | undefined;
    phase?: "contain" | "regulate" | "debrief" | undefined;
    morningCheckIn?: {
        dateString: string;
        deliveredAt: import("../../types").Timestamp;
        deliveredAs: "push" | "call";
    } | undefined;
    agentConnectedAt?: import("../../types").Timestamp | undefined;
    summary?: string | undefined;
    startedDeletingAt?: import("../../types").Timestamp | undefined;
    triggerId?: string | null | undefined;
    strategyId?: string | undefined;
    actedOnUrge?: boolean | null | undefined;
    momentId?: string | undefined;
    origin?: "native" | "mac" | "ring" | undefined;
    voiceEnabled?: boolean | undefined;
    currentTactic?: {
        createdAt: import("../../types").Timestamp;
        updatedAt: import("../../types").Timestamp;
        steps: ({
            text: string;
            mode: "affirmation";
            affirmationText: string;
            repeatCount: number;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "audio";
            audio?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            generationJobId?: string | undefined;
            autoplay?: boolean | undefined;
            loopCount?: number | undefined;
        } | {
            mode: "breathing";
            breathingPattern: {
                inhale: number;
                exhale: number;
                hold?: number | undefined;
            };
            text?: string | undefined;
            cycles?: number | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "capture";
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorId?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            placeholder?: string | undefined;
        } | {
            text: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
            mode?: "default" | undefined;
            durationSeconds?: number | undefined;
            requiresPhotoVerification?: boolean | undefined;
        } | {
            mode: "media";
            media: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            }[];
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "pedometer";
            targetSteps: number;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "notifySupport";
            groupId: string;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "phoneCall";
            contactName: string;
            phoneNumber: string;
            text?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            text: string;
            mode: "question";
            answerSpec: {
                type: "text";
                suggestedResponses?: string[] | undefined;
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "choice";
            } | {
                options: {
                    id: string;
                    label: string;
                }[];
                type: "multiChoice";
            } | {
                type: "slider1To10";
                sliderConfig: {
                    minLabel?: string | undefined;
                    maxLabel?: string | undefined;
                };
            };
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        } | {
            mode: "zara";
            text?: string | undefined;
            direction?: string | undefined;
            backgroundImage?: {
                uri: string;
                storagePath: string;
                contentType: string;
                createdAt?: import("../../types").Timestamp | undefined;
                updatedAt?: import("../../types").Timestamp | undefined;
                title?: string | undefined;
                sizeBytes?: number | undefined;
                metadata?: {
                    width?: number | undefined;
                    height?: number | undefined;
                    durationMs?: number | undefined;
                    transcript?: string | undefined;
                    lyrics?: string | undefined;
                    lyricsAlignment?: {
                        words: {
                            text: string;
                            startS: number;
                            endS: number;
                        }[];
                        lines: {
                            text: string;
                            startS: number;
                            endS: number;
                            wordStart: number;
                            wordEnd: number;
                        }[];
                    } | undefined;
                    meterings?: {
                        db: number;
                        timestampMs?: number | undefined;
                    }[] | undefined;
                } | undefined;
            } | undefined;
            tags?: string[] | undefined;
        })[];
        id?: string | undefined;
        title?: string | undefined;
        description?: string | undefined;
        modality?: "move" | "still" | "sense" | "reflect" | "connect" | "environment" | undefined;
        tags?: string[] | undefined;
        autoplay?: boolean | undefined;
        links?: {
            url: string;
            title?: string | undefined;
            imageUrl?: string | undefined;
            domain?: string | undefined;
        }[] | undefined;
        notes?: {
            text: string;
        }[] | undefined;
        aiInstructions?: string | undefined;
        understanding?: {
            updatedAt?: import("../../types").Timestamp | undefined;
            note?: string | undefined;
            satisfies?: ("relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus")[] | undefined;
            avoidWhen?: string | undefined;
        } | undefined;
        createdByUid?: string | undefined;
        recommended?: boolean | undefined;
        phase?: "shift" | "regulate" | "reengage" | undefined;
        isMultiStep?: boolean | undefined;
        indications?: {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        } | undefined;
        contraindications?: {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        } | undefined;
        completionTrigger?: "device-restart" | undefined;
        effectiveness?: "medium" | "low" | "high" | undefined;
        timeToComplete?: "medium" | "long" | "quick" | undefined;
        effort?: "medium" | "low" | "high" | undefined;
        worksAnywhere?: boolean | undefined;
        presumesState?: string | undefined;
        excludeModes?: ("text" | "voice")[] | undefined;
        aiConfiguration?: {
            goal: string;
            defaultConversationMode?: "text" | "voice" | undefined;
            prompt?: string | undefined;
        } | undefined;
        generationStatus?: "pending" | "completed" | "failed" | "processing" | undefined;
        generationError?: string | undefined;
        generationProvider?: string | undefined;
        generationProviderJobId?: string | undefined;
        generationPrompt?: string | undefined;
        generationVoice?: "m" | "f" | null | undefined;
        collectionTemplateIds?: string[] | undefined;
        sourceRefPath?: string | undefined;
        keptAt?: import("../../types").Timestamp | undefined;
    } | undefined;
    currentTacticStepIndex?: number | undefined;
    showTactics?: boolean | undefined;
    summaryData?: {
        tacticsByTitle: Record<string, any[]>;
        behaviorsByName: Record<string, any[]>;
        outcomeLogs: any[];
        plansLogs: any[];
        hasContent: boolean;
        type?: "onboarding" | "behavior" | "impulse" | "general" | "recap" | "dayRecap" | "timePlan" | "locationPlan" | "adjustment" | undefined;
        metricLogs?: any[] | undefined;
        firstMessageLog?: any;
        firstCallLog?: any;
    } | undefined;
    behaviorDataTotals?: {
        value?: number | undefined;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        behaviorTrackingUnit?: string | undefined;
        trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
        formattedValue?: string | undefined;
        period?: "daily" | "weekly" | undefined;
    }[] | undefined;
    seededInstructions?: string | undefined;
    defaultSystemPrompt?: string | undefined;
    aiSummary?: string | undefined;
    summaryRequestedAt?: import("../../types").Timestamp | undefined;
    summarizeClaimedAt?: import("../../types").Timestamp | undefined;
    sweepsOwed?: string[] | undefined;
    reflectRequestedAt?: import("../../types").Timestamp | undefined;
    debriefAfter?: import("../../types").Timestamp | undefined;
    followUpPending?: boolean | undefined;
    followUpSentAt?: import("../../types").Timestamp | undefined;
    debriefCombinedIntoSessionId?: string | undefined;
    timeUnspecified?: boolean | undefined;
    sharingMessage?: string | undefined;
    openAfter?: import("../../types").Timestamp | undefined;
    firstOpenedAt?: import("../../types").Timestamp | undefined;
    lastReadAt?: import("../../types").Timestamp | undefined;
    unreadSince?: import("../../types").Timestamp | undefined;
    lastMessageAt?: import("../../types").Timestamp | undefined;
    lastMessagePreview?: string | undefined;
    hiddenFromHomeAt?: import("../../types").Timestamp | undefined;
    responseStartedProcessingAt?: import("../../types").Timestamp | undefined;
    responseRequestId?: string | undefined;
    responseError?: string | null | undefined;
    planStartedProcessingAt?: import("../../types").Timestamp | undefined;
    startedPlanIds?: string[] | undefined;
    completedPlanIds?: string[] | undefined;
    activeCallLogId?: string | undefined;
    supportMessageId?: string | undefined;
    coachGuidanceItems?: {
        id: string;
        text: string;
        sentAt: import("../../types").Timestamp;
    }[] | undefined;
    liveCallContextUpdates?: {
        id: string;
        createdAt: import("../../types").Timestamp;
        text: string;
        respond?: boolean | undefined;
    }[] | undefined;
    aiFinalizedAt?: import("../../types").Timestamp | undefined;
    closeDecidedBy?: "ai" | "reviewer" | undefined;
    deletingError?: string | undefined;
    debriefBefore?: import("../../types").Timestamp | undefined;
    debriefUrgeLogInsertedAt?: import("../../types").Timestamp | null | undefined;
    inferredOutcome?: {
        confidence: number;
        evidence: string[];
        actedOnUrge: boolean;
        inferredAt: import("../../types").Timestamp;
    } | undefined;
    mostHelpfulTacticId?: string | null | undefined;
    debriefNote?: string | null | undefined;
    generatedPlanId?: string | undefined;
    hasScheduledCheckIn?: boolean | undefined;
    planStale?: boolean | undefined;
    resolvedPlanId?: string | undefined;
    recommendedTactics?: {
        title: string;
        tacticId: string;
        tacticRefPath?: string | undefined;
        description?: string | undefined;
        modality?: "move" | "still" | "sense" | "reflect" | "connect" | "environment" | undefined;
        phase?: "shift" | "regulate" | "reengage" | undefined;
        completionTrigger?: "device-restart" | undefined;
        effort?: "medium" | "low" | "high" | undefined;
        worksAnywhere?: boolean | undefined;
        firstStepText?: string | undefined;
        forUser?: string | undefined;
    }[] | undefined;
    preparedNext?: {
        options: {
            title: string;
            tacticId: string;
            tacticRefPath?: string | undefined;
            description?: string | undefined;
            modality?: "move" | "still" | "sense" | "reflect" | "connect" | "environment" | undefined;
            phase?: "shift" | "regulate" | "reengage" | undefined;
            completionTrigger?: "device-restart" | undefined;
            effort?: "medium" | "low" | "high" | undefined;
            worksAnywhere?: boolean | undefined;
            firstStepText?: string | undefined;
            forUser?: string | undefined;
        }[];
        kind: "agreement" | "choice";
        spentTacticIds: string[];
        preparedAt: import("../../types").Timestamp;
        planId?: string | undefined;
        contrastAxis?: "modality" | "phase" | "effort" | "ranking" | undefined;
        agreementSituation?: string | undefined;
        agreementSource?: "behavior" | "trigger" | undefined;
        agreementSourceId?: string | undefined;
    } | undefined;
    suggestedPlan?: {
        source: "tags" | "improvised";
        plan: ({
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } & {
            type: "trigger";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        }) | ({
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } & {
            type: "scheduled";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            hour: number;
            minute: number;
            weekdays: number[];
            questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            enabled?: boolean | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
        }) | ({
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } & {
            type: "default";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            numberOfUses: number;
            numberOfSuccesses: number;
            numberOfSetbacks: number;
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        }) | ({
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } & {
            type: "behavior";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            questions: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        });
        planId: string;
        matchedAt: import("../../types").Timestamp;
    } | undefined;
    protectNextWindowEligible?: boolean | undefined;
    planPresentation?: "pending" | "presented" | undefined;
    supersededBySessionId?: string | undefined;
    retrospective?: boolean | undefined;
    callStyle?: "accompany" | undefined;
    sourceLogId?: string | undefined;
}, {
    type: "impulse";
    date: import("../../types").Timestamp;
    userId: string;
    dateString: string;
    title: string;
    sharedWithUserIds: string[];
    summarizedAt: import("../../types").Timestamp | null;
    sharedWithSupportGroups: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
    behaviorDocs: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
    id?: string | undefined;
    createdAt?: import("../../types").Timestamp | undefined;
    updatedAt?: import("../../types").Timestamp | undefined;
    source?: "morningCheckIn" | "adjustment" | undefined;
    behaviorIds?: string[] | undefined;
    tags?: Record<string, string[]> | undefined;
    mode?: "text" | "voice" | undefined;
    phase?: "contain" | "regulate" | "debrief" | undefined;
    morningCheckIn?: {
        dateString: string;
        deliveredAt: import("../../types").Timestamp;
        deliveredAs: "push" | "call";
    } | undefined;
    agentConnectedAt?: import("../../types").Timestamp | undefined;
    summary?: string | undefined;
    startedDeletingAt?: import("../../types").Timestamp | undefined;
    triggerId?: string | null | undefined;
    strategyId?: string | undefined;
    actedOnUrge?: boolean | null | undefined;
    momentId?: string | undefined;
    origin?: "native" | "mac" | "ring" | undefined;
    voiceEnabled?: boolean | undefined;
    currentTactic?: {
        createdAt: import("../../types").Timestamp;
        updatedAt: import("../../types").Timestamp;
        steps: unknown[];
        id?: string | undefined;
        title?: string | undefined;
        description?: string | undefined;
        modality?: unknown;
        tags?: string[] | undefined;
        autoplay?: boolean | undefined;
        links?: {
            url: string;
            title?: string | undefined;
            imageUrl?: string | undefined;
            domain?: string | undefined;
        }[] | undefined;
        notes?: {
            text: string;
        }[] | undefined;
        aiInstructions?: string | undefined;
        understanding?: {
            updatedAt?: import("../../types").Timestamp | undefined;
            note?: string | undefined;
            satisfies?: ("relaxation" | "stimulation" | "escape" | "connection" | "control" | "pleasure" | "achievement" | "boredom_relief" | "comfort" | "focus")[] | undefined;
            avoidWhen?: string | undefined;
        } | undefined;
        createdByUid?: string | undefined;
        recommended?: boolean | undefined;
        phase?: "shift" | "regulate" | "reengage" | undefined;
        isMultiStep?: boolean | undefined;
        indications?: {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        } | undefined;
        contraindications?: {
            behaviors?: {
                behaviorId: string;
                behaviorName: string;
                weight: number;
            }[] | undefined;
            tags?: {
                weight: number;
                tagGroupName: string;
                optionLabels: string[];
            }[] | undefined;
            behaviorTopics?: {
                weight: number;
                behaviorTopicId: string;
            }[] | undefined;
        } | undefined;
        completionTrigger?: "device-restart" | undefined;
        effectiveness?: "medium" | "low" | "high" | undefined;
        timeToComplete?: "medium" | "long" | "quick" | undefined;
        effort?: "medium" | "low" | "high" | undefined;
        worksAnywhere?: boolean | undefined;
        presumesState?: string | undefined;
        excludeModes?: ("text" | "voice")[] | undefined;
        aiConfiguration?: {
            goal: string;
            defaultConversationMode?: "text" | "voice" | undefined;
            prompt?: string | undefined;
        } | undefined;
        generationStatus?: "pending" | "completed" | "failed" | "processing" | undefined;
        generationError?: string | undefined;
        generationProvider?: string | undefined;
        generationProviderJobId?: string | undefined;
        generationPrompt?: string | undefined;
        generationVoice?: "m" | "f" | null | undefined;
        collectionTemplateIds?: string[] | undefined;
        sourceRefPath?: string | undefined;
        keptAt?: import("../../types").Timestamp | undefined;
    } | undefined;
    currentTacticStepIndex?: number | undefined;
    isDraft?: boolean | undefined;
    showTactics?: boolean | undefined;
    summaryData?: {
        tacticsByTitle: Record<string, any[]>;
        behaviorsByName: Record<string, any[]>;
        outcomeLogs: any[];
        plansLogs: any[];
        hasContent: boolean;
        type?: "onboarding" | "behavior" | "impulse" | "general" | "recap" | "dayRecap" | "timePlan" | "locationPlan" | "adjustment" | undefined;
        metricLogs?: any[] | undefined;
        firstMessageLog?: any;
        firstCallLog?: any;
    } | undefined;
    behaviorDataTotals?: {
        value?: number | undefined;
        behaviorId?: string | undefined;
        behaviorName?: string | undefined;
        behaviorTrackingUnit?: string | undefined;
        trackingType?: "counter" | "timer" | "scale" | "occurrence" | undefined;
        formattedValue?: string | undefined;
        period?: "daily" | "weekly" | undefined;
    }[] | undefined;
    seededInstructions?: string | undefined;
    defaultSystemPrompt?: string | undefined;
    aiSummary?: string | undefined;
    summaryRequestedAt?: import("../../types").Timestamp | undefined;
    summarizeClaimedAt?: import("../../types").Timestamp | undefined;
    sweepsOwed?: string[] | undefined;
    reflectRequestedAt?: import("../../types").Timestamp | undefined;
    debriefAfter?: import("../../types").Timestamp | undefined;
    followUpPending?: boolean | undefined;
    followUpSentAt?: import("../../types").Timestamp | undefined;
    debriefCombinedIntoSessionId?: string | undefined;
    timeUnspecified?: boolean | undefined;
    sharingMessage?: string | undefined;
    openAfter?: import("../../types").Timestamp | undefined;
    firstOpenedAt?: import("../../types").Timestamp | undefined;
    lastReadAt?: import("../../types").Timestamp | undefined;
    unreadSince?: import("../../types").Timestamp | undefined;
    lastMessageAt?: import("../../types").Timestamp | undefined;
    lastMessagePreview?: string | undefined;
    hiddenFromHomeAt?: import("../../types").Timestamp | undefined;
    responseStartedProcessingAt?: import("../../types").Timestamp | undefined;
    responseRequestId?: string | undefined;
    responseError?: string | null | undefined;
    planStartedProcessingAt?: import("../../types").Timestamp | undefined;
    startedPlanIds?: string[] | undefined;
    completedPlanIds?: string[] | undefined;
    activeCallLogId?: string | undefined;
    supportMessageId?: string | undefined;
    coachGuidanceItems?: {
        id: string;
        text: string;
        sentAt: import("../../types").Timestamp;
    }[] | undefined;
    liveCallContextUpdates?: {
        id: string;
        createdAt: import("../../types").Timestamp;
        text: string;
        respond?: boolean | undefined;
    }[] | undefined;
    aiFinalizedAt?: import("../../types").Timestamp | undefined;
    closeDecidedBy?: "ai" | "reviewer" | undefined;
    deletingError?: string | undefined;
    debriefBefore?: import("../../types").Timestamp | undefined;
    debriefUrgeLogInsertedAt?: import("../../types").Timestamp | null | undefined;
    inferredOutcome?: {
        confidence: number;
        evidence: string[];
        actedOnUrge: boolean;
        inferredAt: import("../../types").Timestamp;
    } | undefined;
    mostHelpfulTacticId?: string | null | undefined;
    debriefNote?: string | null | undefined;
    generatedPlanId?: string | undefined;
    hasScheduledCheckIn?: boolean | undefined;
    planStale?: boolean | undefined;
    resolvedPlanId?: string | undefined;
    recommendedTactics?: {
        title: string;
        tacticId: string;
        tacticRefPath?: string | undefined;
        description?: string | undefined;
        modality?: unknown;
        phase?: unknown;
        completionTrigger?: unknown;
        effort?: unknown;
        worksAnywhere?: boolean | undefined;
        firstStepText?: string | undefined;
        forUser?: string | undefined;
    }[] | undefined;
    preparedNext?: {
        options: {
            title: string;
            tacticId: string;
            tacticRefPath?: string | undefined;
            description?: string | undefined;
            modality?: unknown;
            phase?: unknown;
            completionTrigger?: unknown;
            effort?: unknown;
            worksAnywhere?: boolean | undefined;
            firstStepText?: string | undefined;
            forUser?: string | undefined;
        }[];
        kind: "agreement" | "choice";
        preparedAt: import("../../types").Timestamp;
        planId?: string | undefined;
        contrastAxis?: unknown;
        agreementSituation?: string | undefined;
        agreementSource?: "behavior" | "trigger" | undefined;
        agreementSourceId?: string | undefined;
        spentTacticIds?: string[] | undefined;
    } | undefined;
    suggestedPlan?: {
        source: "tags" | "improvised";
        plan: ({
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } & {
            type: "trigger";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        }) | ({
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } & {
            type: "scheduled";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            hour: number;
            minute: number;
            weekdays: number[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            enabled?: boolean | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
        }) | ({
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } & {
            type: "default";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        }) | ({
            id: string;
            _ref: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
        } & {
            type: "behavior";
            name: string;
            tactics: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[];
            id?: string | undefined;
            createdAt?: import("../../types").Timestamp | undefined;
            updatedAt?: import("../../types").Timestamp | undefined;
            behaviorIds?: string[] | undefined;
            description?: string | undefined;
            ordinal?: number | undefined;
            tags?: Record<string, Record<string, number>> | undefined;
            indications?: {
                tags?: {
                    weight: number;
                    tagGroupName: string;
                    optionLabels: string[];
                }[] | undefined;
                behaviorTemplateNames?: string[] | undefined;
            } | undefined;
            summary?: string | undefined;
            isTemplate?: boolean | undefined;
            notificationBodyMode?: "custom" | "default" | "firstTactic" | undefined;
            notificationBodyCustomText?: string | undefined;
            tacticsByPath?: Record<string, any> | undefined;
            questions?: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>[] | undefined;
            isGenerated?: boolean | undefined;
            generationSource?: "impulse_debrief" | undefined;
            generationSignature?: string | undefined;
            generatedFromTacticIds?: string[] | undefined;
            generatedFromSessionCount?: number | undefined;
            planSteps?: ({
                type: "fixedTactic";
                tacticRef: import("../../utils/documentReferenceSchema").DocumentReferenceLike<unknown>;
            } | {
                type: "collectionPick";
                collectionId: string;
                label?: string | undefined;
            })[] | undefined;
            numberOfUses?: number | undefined;
            numberOfSuccesses?: number | undefined;
            numberOfSetbacks?: number | undefined;
            lastUsedAt?: import("../../types").Timestamp | undefined;
            affirmedAt?: import("../../types").Timestamp | undefined;
            deletedAt?: import("../../types").Timestamp | undefined;
            isActive?: boolean | undefined;
        });
        planId: string;
        matchedAt: import("../../types").Timestamp;
    } | undefined;
    protectNextWindowEligible?: boolean | undefined;
    planPresentation?: "pending" | "presented" | undefined;
    supersededBySessionId?: string | undefined;
    retrospective?: boolean | undefined;
    callStyle?: "accompany" | undefined;
    sourceLogId?: string | undefined;
}>;
/** True for a moment recorded after the fact (see `retrospective`). */
export declare function impulseSessionIsRetrospective(session: unknown): boolean;
export type ImpulseSession = z.infer<typeof impulseSessionSchema>;
