/**
 * Local-calendar date helpers (audit H-11).
 *
 * A PreVita "day" is the user's LOCAL calendar day (device time zone). A day must never be
 * derived from `toISOString()`, which is UTC: in Egypt (UTC+2/+3) that files meals eaten after
 * midnight under the previous day and shifts week boundaries (a local Monday 00:00 is Sunday in UTC).
 *
 * Date keys are 'YYYY-MM-DD' strings; they compare correctly as plain strings.
 */

/** Local calendar date of `date` as 'YYYY-MM-DD'. */
export function localDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Local calendar date of a stored ISO-8601 timestamp (e.g. a food log entry). */
export function localDateKeyFromIso(iso: string): string {
  return localDateKey(new Date(iso));
}

/** Local midnight of a 'YYYY-MM-DD' key (never parsed as UTC). */
export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

/** Adds (or subtracts) whole local calendar days to a date key. */
export function addDaysToKey(key: string, days: number): string {
  const date = parseDateKey(key);
  date.setDate(date.getDate() + days);
  return localDateKey(date);
}
