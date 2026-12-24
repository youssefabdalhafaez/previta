// Adapted for this showcase: imports point to small extracted helpers (./window, ./types).
/**
 * Symptom timeline (spec P8-11, P8-12; data-model §8.4). Pure.
 *
 * Shows check-ins as entered over the same 14 local days. No score, no label, no rule. Days without
 * a check-in are `checkedIn: false` with null values (unknown, not "none"). Rows saved with a Bristol
 * type show it; their derived legacy stool value is never shown. Old rows show their legacy answer.
 */
import { addDays, eachDate, WINDOW_LENGTH_DAYS } from './window';
import type { BristolType, GutCheckin, SymptomDay, SymptomId, SymptomTimeline } from './types';

const SEVERITY_IDS = ['bloating', 'gas', 'reflux', 'pain'] as const;

function toDay(date: string, c: GutCheckin | undefined): SymptomDay {
  if (!c) {
    return { date, checkedIn: false, bloating: null, gas: null, reflux: null, pain: null, stool: null, notes: null };
  }
  const bristol = (c.bristolType ?? null) as BristolType | null;
  return {
    date,
    checkedIn: true,
    bloating: c.bloating,
    gas: c.gas,
    reflux: c.reflux,
    pain: c.pain,
    stool: bristol !== null ? { bristolType: bristol, legacy: null } : { bristolType: null, legacy: c.stool ?? null },
    notes: c.notes ?? null,
  };
}

export function buildSymptomTimeline(checkins: readonly GutCheckin[], today: string): SymptomTimeline {
  const start = addDays(today, -(WINDOW_LENGTH_DAYS - 1));
  const byDate = new Map<string, GutCheckin>();
  for (const c of checkins) if (c.date >= start && c.date <= today) byDate.set(c.date, c);

  const days = eachDate(start, today).map((d) => toDay(d, byDate.get(d)));
  const checked = days.filter((d) => d.checkedIn);

  const frequency = {} as SymptomTimeline['frequency'];
  for (const id of SEVERITY_IDS) {
    frequency[id] = { daysReported: checked.filter((d) => d[id] !== null && d[id] !== 'none').length, daysCheckedIn: checked.length };
  }
  frequency.stool = {
    daysReported: checked.filter((d) => d.stool !== null && (d.stool.bristolType !== null || d.stool.legacy !== null)).length,
    daysCheckedIn: checked.length,
  };

  return { window: { start, end: today }, days, daysCheckedIn: checked.length, frequency: frequency as Record<SymptomId, { daysReported: number; daysCheckedIn: number }> };
}
