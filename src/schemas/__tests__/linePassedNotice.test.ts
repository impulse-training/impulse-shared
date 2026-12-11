import { linePassedNoticeTime } from "../strategy";

describe("linePassedNoticeTime", () => {
  it("is the clock time a line holds off until", () => {
    expect(linePassedNoticeTime({ end: { kind: "clock", time: "11:00" } })).toBe("11:00");
  });

  it("is nothing for an event end, which has no exact moment", () => {
    expect(
      linePassedNoticeTime({ end: { kind: "event", event: "work_start", approxTime: "09:00" } }),
    ).toBeNull();
  });

  it("is nothing for a line with no end", () => {
    expect(linePassedNoticeTime({})).toBeNull();
  });

  it("is nothing in the night", () => {
    expect(linePassedNoticeTime({ end: { kind: "clock", time: "22:00" } })).toBeNull();
    expect(linePassedNoticeTime({ end: { kind: "clock", time: "06:30" } })).toBeNull();
    expect(linePassedNoticeTime({ end: { kind: "clock", time: "07:00" } })).toBe("07:00");
  });

  it("is nothing when the move's reminders are off", () => {
    expect(
      linePassedNoticeTime({ end: { kind: "clock", time: "11:00" }, reminder: { time: "10:30", off: true } }),
    ).toBeNull();
  });
});
