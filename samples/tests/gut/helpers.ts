import type { GutCheckin, StoolType, SymptomSeverity } from '../../src/gut/types';

let nextId = 1;

/** The 14 local dates ending `today`, oldest first. */
export function windowDates(today: string): string[] {
  const [y, m, d] = today.split('-').map(Number);
  const out: string[] = [];
  for (let i = 13; i >= 0; i--) {
    const dt = new Date(y, m - 1, d - i);
    out.push(`${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`);
  }
  return out;
}

export function makeCheckin(p: {
  date: string;
  stool?: StoolType;
  bristolType?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | null;
  bloating?: SymptomSeverity;
  gas?: SymptomSeverity;
  reflux?: SymptomSeverity;
  pain?: SymptomSeverity;
  notes?: string | null;
}): GutCheckin {
  return {
    id: nextId++,
    profileId: 'demo',
    date: p.date,
    bloating: p.bloating ?? 'none',
    gas: p.gas ?? 'none',
    reflux: p.reflux ?? 'none',
    pain: p.pain ?? 'none',
    stool: p.stool ?? 'normal',
    bristolType: p.bristolType ?? null,
    notes: p.notes ?? null,
    createdAt: `${p.date}T08:00:00.000Z`,
    updatedAt: `${p.date}T08:00:00.000Z`,
  };
}
