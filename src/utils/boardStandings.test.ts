import { boardStandings, PROMOTION_PLACES, PROMOTION_MIN } from "./boardStandings";

const m = (id: string, onTime: number) => ({ userId: id, onTime });

describe("boardStandings", () => {
  it("ranks by recaps on time; ties share a place", () => {
    const s = boardStandings([m("a", 5), m("b", 7), m("c", 5), m("d", 2)]);
    expect(s.map((x) => [x.userId, x.place])).toEqual([["b", 1], ["a", 2], ["c", 2], ["d", 4]]);
  });
  it("promotes the top places, ties at the line included, above the minimum", () => {
    const s = boardStandings([m("a", 7), m("b", 6), m("c", 6), m("d", 6), m("e", 5), m("f", 1)]);
    expect(s.filter((x) => x.promoted).map((x) => x.userId)).toEqual(["a", "b", "c", "d"]);
    expect(PROMOTION_PLACES).toBe(3);
  });
  it("never promotes below the minimum", () => {
    const s = boardStandings([m("a", PROMOTION_MIN - 1), m("b", 1)]);
    expect(s.some((x) => x.promoted)).toBe(false);
  });
});
