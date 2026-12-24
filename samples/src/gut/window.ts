/** Date helpers extracted from the private project's observation-window module. Pure. */
export const WINDOW_LENGTH_DAYS = 14;

const pad = (n: number): string => String(n).padStart(2, '0');

function formatLocalDate(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function parseLocalDate(date: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return formatLocalDate(d) === date ? d : null;
}

export function addDays(date: string, days: number): string {
  const d = parseLocalDate(date);
  if (!d) throw new Error(`Invalid local date: ${date}`);
  d.setDate(d.getDate() + days);
  return formatLocalDate(d);
}

/** Every local date from `start` to `end`, inclusive (empty when end is before start). */
export function eachDate(start: string, end: string): string[] {
  const out: string[] = [];
  if (!parseLocalDate(start) || !parseLocalDate(end)) return out;
  for (let d = start; d <= end; d = addDays(d, 1)) out.push(d);
  return out;
}
