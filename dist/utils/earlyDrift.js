"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EARLY_DRIFT_MIN_SMALL_DAYS = exports.EARLY_DRIFT_WINDOW_DAYS = exports.EARLY_DRIFT_RULE_ID = void 0;
exports.findEarlyDrift = findEarlyDrift;
/**
 * Early drift: small amounts of a behavior the user is eliminating, close
 * together, each one small enough for its grace to absorb.
 *
 * Grace is right to keep a run going through a five-minute slip, and it also
 * makes that slip invisible: the day reads MET, so every rule that waits for
 * a missed day waits. In the first account this was measured on, a cluster of
 * these days came before three slides (2026-07-16, 2026-07-29, 2026-11-29),
 * and the app called each of the small days a clean one.
 *
 * Reads the day history only. Never changes a day's status or a run.
 */
/** The outreachRules doc that switches early drift on, and for whom. */
exports.EARLY_DRIFT_RULE_ID = "earlyDrift";
exports.EARLY_DRIFT_WINDOW_DAYS = 7;
exports.EARLY_DRIFT_MIN_SMALL_DAYS = 2;
function shift(dateString, days) {
    const d = new Date(`${dateString}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + days);
    return d.toISOString().slice(0, 10);
}
/**
 * The drift in the window ending on `today`, or null. The caller passes only
 * behaviors with an eliminate goal in play; the zero target is checked here
 * too, since a day under a reduce goal is met by design.
 */
function findEarlyDrift(days, today, options = {}) {
    var _a, _b, _c;
    const windowDays = (_a = options.windowDays) !== null && _a !== void 0 ? _a : exports.EARLY_DRIFT_WINDOW_DAYS;
    const minSmallDays = (_b = options.minSmallDays) !== null && _b !== void 0 ? _b : exports.EARLY_DRIFT_MIN_SMALL_DAYS;
    const smallDays = [];
    let hasMissedDay = false;
    for (let back = windowDays - 1; back >= 0; back--) {
        const dateString = shift(today, -back);
        const comparison = (_c = days[dateString]) === null || _c === void 0 ? void 0 : _c.goalComparison;
        if (!comparison)
            continue;
        if (comparison.status === "NOT_MET_FAIL")
            hasMissedDay = true;
        if (comparison.status !== "MET" || comparison.targetValue !== 0)
            continue;
        const amount = comparison.measured;
        if (typeof amount === "number" && amount > 0)
            smallDays.push({ dateString, amount, unit: comparison.unit });
    }
    return smallDays.length >= minSmallDays ? { smallDays, hasMissedDay } : null;
}
