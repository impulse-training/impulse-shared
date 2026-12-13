"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.goTosFor = goTosFor;
/** One time could be luck. */
const MIN_HELPED = 2;
const MAX_GO_TOS = 4;
const helped = (o) => o.rating !== "not_helpful" && (o.rating === "helpful" || (o.completed && o.actedOnUrge === false));
const didNotHelp = (o) => o.rating === "not_helpful" || (o.rating !== "helpful" && o.completed && o.actedOnUrge === true);
const at = (o) => { var _a, _b, _c; return (_c = (_b = (_a = o.sessionDate) === null || _a === void 0 ? void 0 : _a.toMillis) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : 0; };
/**
 * Their go-tos for one urge or situation, best first. `matches` picks the
 * uses that were about it. The plan they last used comes first whatever its
 * count, unless that use is known not to have helped. The plan that stands
 * for next time is left out: it has its own place.
 */
function goTosFor({ effectiveness, matches, lastUsedAgreement, nextTimeTacticId, excludedTacticIds = [], }) {
    var _a;
    const left = new Set([...excludedTacticIds, ...(nextTimeTacticId ? [nextTimeTacticId] : [])]);
    const rows = effectiveness.map(({ tacticId, outcomesBySession }) => {
        const uses = Object.values(outcomesBySession !== null && outcomesBySession !== void 0 ? outcomesBySession : {}).filter(matches).sort((a, b) => at(b) - at(a));
        const wins = uses.filter(helped).length;
        return {
            tacticId,
            helped: wins,
            earned: wins >= MIN_HELPED && wins > uses.filter(didNotHelp).length,
            lastFailed: !!uses[0] && didNotHelp(uses[0]),
        };
    });
    const lastId = lastUsedAgreement === null || lastUsedAgreement === void 0 ? void 0 : lastUsedAgreement.tacticId;
    const last = rows.find((r) => r.tacticId === lastId);
    const showLast = !!lastId && !(last === null || last === void 0 ? void 0 : last.lastFailed);
    const earned = rows
        .filter((r) => r.earned && !(showLast && r.tacticId === lastId))
        .sort((a, b) => b.helped - a.helped)
        .map(({ tacticId, helped }) => ({ tacticId, helped, lastUsed: tacticId === lastId }));
    return [
        ...(showLast && lastId ? [{ tacticId: lastId, helped: (_a = last === null || last === void 0 ? void 0 : last.helped) !== null && _a !== void 0 ? _a : 0, lastUsed: true }] : []),
        ...earned,
    ]
        .filter((g) => !left.has(g.tacticId))
        .slice(0, MAX_GO_TOS);
}
