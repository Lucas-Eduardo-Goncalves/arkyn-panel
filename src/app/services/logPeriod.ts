// Log searches are always bounded by a period of whole days in the user's
// timezone (`utc`, the offset in hours saved on the user, e.g. -3).
//
// The period is inclusive on both ends: it starts at 00:00:00.000 of the
// first day and ends at 23:59:59.999 of the last day, so every log written
// on any of the selected days is returned (no minute is left out at the
// edges).

const DEFAULT_PERIOD_DAYS = 3;
const DAY_IN_MS = 24 * 60 * 60 * 1000;
const HOUR_IN_MS = 60 * 60 * 1000;
const DATE_REGEX = /^(\d{4})-(\d{2})-(\d{2})$/;

type LogPeriod = {
  /** First day of the period, `YYYY-MM-DD` in the user's timezone. */
  startDate: string;
  /** Last day of the period, `YYYY-MM-DD` in the user's timezone. */
  endDate: string;
  /** ISO instant of 00:00:00.000 of `startDate` in the user's timezone. */
  startInstant: string;
  /** ISO instant of 23:59:59.999 of `endDate` in the user's timezone. */
  endInstant: string;
};

// Calendar days are handled as UTC midnights so the arithmetic never depends
// on the timezone of the server running the panel.
function parseDay(value: string | undefined): number | null {
  const match = value ? DATE_REGEX.exec(value) : null;
  if (!match) return null;

  const [, year, month, day] = match.map(Number);
  const time = Date.UTC(year, month - 1, day);
  const date = new Date(time);

  const isRealDate =
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;

  return isRealDate ? time : null;
}

function formatDay(time: number) {
  return new Date(time).toISOString().slice(0, 10);
}

function todayInTimezone(utc: number) {
  const now = new Date(Date.now() + utc * HOUR_IN_MS);
  return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
}

function resolveLogPeriod(
  input: { startDate?: string; endDate?: string },
  utc: number,
): LogPeriod {
  let start = parseDay(input.startDate);
  let end = parseDay(input.endDate);

  if (start === null || end === null) {
    end = todayInTimezone(utc);
    start = end - (DEFAULT_PERIOD_DAYS - 1) * DAY_IN_MS;
  }

  if (start > end) [start, end] = [end, start];

  const offset = utc * HOUR_IN_MS;

  return {
    startDate: formatDay(start),
    endDate: formatDay(end),
    startInstant: new Date(start - offset).toISOString(),
    endInstant: new Date(end + DAY_IN_MS - 1 - offset).toISOString(),
  };
}

export { DEFAULT_PERIOD_DAYS, resolveLogPeriod, type LogPeriod };
