import { recapRun } from "./recapRun";

describe("recapRun", () => {
  it("counts back from today when today is recapped", () => {
    expect(recapRun(["2026-12-11", "2026-12-12", "2026-12-13"], "2026-12-13").days).toBe(3);
  });
  it("does not break the run while today is still open", () => {
    expect(recapRun(["2026-12-11", "2026-12-12"], "2026-12-13").days).toBe(2);
  });
  it("is broken by a missed day before yesterday", () => {
    expect(recapRun(["2026-12-09", "2026-12-10", "2026-12-12"], "2026-12-13").days).toBe(1);
  });
  it("is zero when neither today nor yesterday is recapped", () => {
    expect(recapRun(["2026-12-10"], "2026-12-13").days).toBe(0);
  });
  it("keeps the best run, ignores duplicates and order, and lists the last 14 days", () => {
    const r = recapRun(["2026-12-13", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-03", "2026-11-20"], "2026-12-13");
    expect(r.best).toBe(3);
    expect(r.recentDates).toEqual(["2026-12-01", "2026-12-02", "2026-12-03", "2026-12-13"]);
    expect(r.lastRecapDate).toBe("2026-12-13");
  });
});
