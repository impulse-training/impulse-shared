/**
 * A person's recap run, as their supporters see it: consecutive days with a
 * confirmed recap. Today still open does not break it (the run counts back
 * from yesterday until today is recapped); a day missed before that does.
 *
 * Dates are the person's local yyyy-MM-dd days.
 */
export type RecapRun = {
  days: number;
  best: number;
  /** Recapped days within the last 14, oldest first: the week dots. */
  recentDates: string[];
  lastRecapDate?: string;
};

const DAY_MS = 24 * 60 * 60 * 1000;
const RECENT_DAYS = 14;

function shift(date: string, days: number): string {
  const t = Date.parse(`${date}T00:00:00Z`) + days * DAY_MS;
  return new Date(t).toISOString().slice(0, 10);
}

export function recapRun(confirmedDates: string[], today: string): RecapRun {
  const dates = new Set(confirmedDates.filter((d) => d <= today));
  const sorted = [...dates].sort();

  let days = 0;
  let cursor = dates.has(today) ? today : shift(today, -1);
  while (dates.has(cursor)) {
    days++;
    cursor = shift(cursor, -1);
  }

  let best = 0;
  let current = 0;
  let previous: string | undefined;
  for (const d of sorted) {
    current = previous && shift(previous, 1) === d ? current + 1 : 1;
    best = Math.max(best, current);
    previous = d;
  }

  const since = shift(today, -(RECENT_DAYS - 1));
  return {
    days,
    best,
    recentDates: sorted.filter((d) => d >= since),
    lastRecapDate: sorted[sorted.length - 1],
  };
}
