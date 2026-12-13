/**
 * A weekly board's standings: places by recaps on time this week (ties share
 * a place), and who is in the promotion zone. The top PROMOTION_PLACES places
 * move up a level when the week ends, ties at the line included, if they
 * recapped on time at least PROMOTION_MIN days. Nobody moves down.
 */
export const PROMOTION_PLACES = 3;
export const PROMOTION_MIN = 5;

export type BoardStanding<T extends { userId: string; onTime: number }> = T & {
  place: number;
  promoted: boolean;
};

export function boardStandings<T extends { userId: string; onTime: number }>(members: T[]): BoardStanding<T>[] {
  const sorted = [...members].sort((a, b) => b.onTime - a.onTime || a.userId.localeCompare(b.userId));
  let place = 0;
  return sorted.map((member, i) => {
    if (i === 0 || member.onTime !== sorted[i - 1].onTime) place = i + 1;
    return { ...member, place, promoted: place <= PROMOTION_PLACES && member.onTime >= PROMOTION_MIN };
  });
}
