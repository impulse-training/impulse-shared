"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.insightSchema = exports.insightFindingSchema = void 0;
const zod_1 = require("zod");
const documentReferenceSchema_1 = require("../utils/documentReferenceSchema");
const timestampSchema_1 = require("../utils/timestampSchema");
/**
 * What a "finding" insight is about, for a reader that renders or acts on it
 * by kind. `text` and `evidence` carry the words.
 *
 *   streak    a day without the behavior makes the next one likelier
 *   weekend   the behavior gathers at weekends
 *   progress  how far they have come since cutting back, with the feelings
 *             that moved the way they would want
 */
exports.insightFindingSchema = zod_1.z.object({
    kind: zod_1.z.enum(["streak", "weekend", "progress"]),
    behaviorId: zod_1.z.string(),
    metricIds: zod_1.z.array(zod_1.z.string()).optional(),
});
exports.insightSchema = zod_1.z.object({
    id: zod_1.z.string().optional(),
    userId: zod_1.z.string().optional(),
    emotion: zod_1.z.string().optional(),
    associatedBehaviorDocs: documentReferenceSchema_1.documentReferenceSchema.array().optional(),
    sourceSessionDoc: documentReferenceSchema_1.documentReferenceSchema.optional(),
    sourceLogDoc: documentReferenceSchema_1.documentReferenceSchema.optional(),
    text: zod_1.z.string(),
    // Coach-review lifecycle (experiment-driven insights).
    // System creates insights with status "pending"; coaches post or dismiss
    // from the dashboard. Only "posted" insights surface to users.
    status: zod_1.z.enum(["pending", "posted", "dismissed"]).optional(),
    // ID of the experiment this insight belongs to (currently always "current")
    experimentId: zod_1.z.string().optional(),
    // Denormalized coach UID for efficient collection-group queries.
    // Authorization uses isCoachFor(userId) in rules (checks the user doc),
    // not this field — it is for query scoping only.
    coachId: zod_1.z.string().nullable().optional(),
    postedAt: timestampSchema_1.timestampSchema.optional(),
    postedBy: zod_1.z.string().optional(), // coach UID who posted
    // User-review lifecycle. Anything the system (or a coach) writes about the
    // user is a PROPOSAL until the user says it rings true: it renders under
    // "Proposed" on the Me tab with accept / decline, and only "accepted"
    // insights sit in their list as things they know about themselves.
    // User-authored insights are born "accepted". Absent on legacy docs: the
    // client treats a system-origin doc (one carrying `status`) as proposed and
    // anything else as accepted, so old pending brain insights become proposals
    // rather than facts. Declined insights are kept, not deleted, so the same
    // brain thought is not re-proposed.
    userReview: zod_1.z.enum(["proposed", "accepted", "declined"]).optional(),
    userReviewedAt: timestampSchema_1.timestampSchema.optional(),
    // Why it was raised: short observations drawn from the user's own activity
    // (dated log lines, things they said, experiment stats), in second person.
    // The show screen renders these above the accept / decline decision so the
    // user judges the insight against its grounds, not on the statement alone.
    evidence: zod_1.z.array(zod_1.z.string()).optional(),
    // Where this insight came from: "experiment" = auto-generated from experiment
    // results, "brain" = promoted from the impulse-brain knowledge graph,
    // "coach" = authored by a coach, "user" = user-authored, "finding" = noticed
    // in their own tracking (see `finding`). Absent on legacy docs.
    source: zod_1.z.enum(["experiment", "brain", "coach", "user", "finding"]).optional(),
    finding: exports.insightFindingSchema.optional(),
    // Carried over when source === "brain" (for coach context + traceability).
    category: zod_1.z.string().optional(),
    confidence: zod_1.z.number().optional(),
    behavior: zod_1.z.string().optional(),
    brainThoughtId: zod_1.z.string().optional(), // id of the source thought in the brain
    /**
     * Sharing lifecycle (user-created qualitative insights):
     * - Created private
     * - Eligibility evaluated async (null -> eligible | ineligible)
     * - Some eligible insights are surfaced later for sharing UI
     * - Sharing is always user-initiated
     * - Public insights are copies, never live documents
     */
    contentEligibilityStatus: zod_1.z
        .enum(["eligible", "ineligible"])
        .nullable()
        .optional(),
    contentEligibilityEvaluatedAt: timestampSchema_1.timestampSchema.optional(),
    surfacedForSharingAt: timestampSchema_1.timestampSchema.optional(),
    sharedAt: timestampSchema_1.timestampSchema.optional(),
    createdAt: timestampSchema_1.timestampSchema.optional(),
    updatedAt: timestampSchema_1.timestampSchema.optional(),
});
