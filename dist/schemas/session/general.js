"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generalSessionSchema = void 0;
const zod_1 = require("zod");
const base_1 = require("./base");
const recap_1 = require("./recap");
exports.generalSessionSchema = base_1.sessionBaseSchema.extend({
    type: zod_1.z.literal("general"),
    intensity: zod_1.z.number().optional(),
    /**
     * The day still waiting to be recapped that this conversation may pick up
     * (YYYY-MM-DD), kept current by the server before each reply. Absent when
     * nothing is open. The prompt and showDayTotals both read it.
     */
    openRecapDateString: zod_1.z.string().optional(),
    /**
     * The day this conversation recapped, or is recapping: set when the coach
     * puts its totals card up (showDayTotals). Unlike `dateString`, which is the
     * day the conversation happened.
     */
    recapDateString: zod_1.z.string().optional(),
    /** What happened that day, pinned when its totals are confirmed here. */
    recapDayFacts: zod_1.z.array(recap_1.recapDayFactSchema).optional(),
});
