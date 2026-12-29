"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const earlyDrift_1 = require("./earlyDrift");
const day = (measured, status = "MET", targetValue = 0) => ({
    goalComparison: { goalLabel: "Eliminate", unit: "minutes", measured, targetValue, status },
});
describe("findEarlyDrift", () => {
    it("sees two small days in a week that both read as met", () => {
        const days = { "2026-12-19": day(1), "2026-12-20": day(0), "2026-12-22": day(10) };
        expect((0, earlyDrift_1.findEarlyDrift)(days, "2026-12-23")).toEqual({
            smallDays: [
                { dateString: "2026-12-19", amount: 1, unit: "minutes" },
                { dateString: "2026-12-22", amount: 10, unit: "minutes" },
            ],
            hasMissedDay: false,
        });
    });
    it("leaves a single small slip alone", () => {
        expect((0, earlyDrift_1.findEarlyDrift)({ "2026-12-19": day(1), "2026-12-20": day(0) }, "2026-12-20")).toBeNull();
    });
    it("forgets small days older than the window", () => {
        expect((0, earlyDrift_1.findEarlyDrift)({ "2026-12-10": day(5), "2026-12-19": day(1) }, "2026-12-19")).toBeNull();
    });
    it("does not count a day over the goal as small, and says the window holds one", () => {
        const days = { "2026-12-22": day(10), "2026-12-26": day(10), "2026-12-27": day(20, "NOT_MET_FAIL") };
        const drift = (0, earlyDrift_1.findEarlyDrift)(days, "2026-12-28");
        expect(drift === null || drift === void 0 ? void 0 : drift.smallDays).toHaveLength(2);
        expect(drift === null || drift === void 0 ? void 0 : drift.hasMissedDay).toBe(true);
    });
    it("ignores amounts under a goal that allows some", () => {
        const days = { "2026-12-22": day(10, "MET", 30), "2026-12-23": day(10, "MET", 30) };
        expect((0, earlyDrift_1.findEarlyDrift)(days, "2026-12-23")).toBeNull();
    });
});
