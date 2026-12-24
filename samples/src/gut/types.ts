/** Minimal types extracted from the private project so this sample compiles on its own. */
export type SymptomSeverity = 'none' | 'mild' | 'moderate' | 'severe';
export type StoolType = 'normal' | 'constipation' | 'diarrhea';
export type BristolType = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type SymptomId = 'bloating' | 'gas' | 'reflux' | 'pain' | 'stool';

export interface GutCheckin {
  id: number;
  profileId: string;
  date: string; // YYYY-MM-DD
  bloating: SymptomSeverity;
  gas: SymptomSeverity;
  reflux: SymptomSeverity;
  pain: SymptomSeverity;
  stool: StoolType;
  bristolType?: BristolType | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SymptomDay {
  date: string;
  checkedIn: boolean;
  bloating: SymptomSeverity | null;
  gas: SymptomSeverity | null;
  reflux: SymptomSeverity | null;
  pain: SymptomSeverity | null;
  stool: { bristolType: BristolType | null; legacy: StoolType | null } | null;
  notes: string | null;
}

export interface SymptomTimeline {
  window: { start: string; end: string };
  days: SymptomDay[];
  daysCheckedIn: number;
  frequency: Record<SymptomId, { daysReported: number; daysCheckedIn: number }>;
}
