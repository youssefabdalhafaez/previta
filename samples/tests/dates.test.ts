/**
 * Local-calendar date helpers (lib/dates.ts, audit H-11).
 * Dates are constructed in LOCAL time so the assertions hold in any time zone.
 */
import { localDateKey, localDateKeyFromIso, parseDateKey, addDaysToKey } from '../src/dates';

describe('localDateKey', () => {
  test('formats the local calendar date', () => {
    expect(localDateKey(new Date(2026, 10, 27, 0, 30))).toBe('2026-11-27');
    expect(localDateKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });

  test('a meal logged at 00:30 local time belongs to that local day', () => {
    const justAfterMidnight = new Date(2026, 10, 27, 0, 30);
    // Stored as UTC ISO text, read back as the local day (not the UTC day).
    expect(localDateKeyFromIso(justAfterMidnight.toISOString())).toBe('2026-11-27');
  });
});

describe('parseDateKey / addDaysToKey', () => {
  test('parses keys as local midnight (never UTC)', () => {
    const d = parseDateKey('2026-11-23');
    expect([d.getFullYear(), d.getMonth(), d.getDate(), d.getHours()]).toEqual([2026, 10, 23, 0]);
  });

  test('adds and subtracts whole days across month and year boundaries', () => {
    expect(addDaysToKey('2026-11-30', 1)).toBe('2026-12-01');
    expect(addDaysToKey('2026-01-01', -1)).toBe('2025-12-31');
    expect(addDaysToKey('2026-11-23', -7)).toBe('2026-11-16');
    expect(addDaysToKey('2028-02-28', 1)).toBe('2028-02-29');
  });

  test('round-trips', () => {
    expect(localDateKey(parseDateKey('2026-03-29'))).toBe('2026-03-29');
  });
});
