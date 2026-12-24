/**
 * T128 — symptom timeline (spec P8-11, P8-12; data-model §8.4).
 */
import { buildSymptomTimeline } from '../../src/gut/symptoms';
import { makeCheckin, windowDates } from './helpers';

const TODAY = '2026-12-16';
const D = windowDates(TODAY);

test('14 days; days without a check-in are checkedIn:false with null values (not "none")', () => {
  const t = buildSymptomTimeline([makeCheckin({ date: D[13], bloating: 'mild' })], TODAY);
  expect(t.days).toHaveLength(14);
  expect(t.window).toEqual({ start: D[0], end: TODAY });
  expect(t.days[0]).toMatchObject({ checkedIn: false, bloating: null, gas: null, reflux: null, pain: null, stool: null });
  expect(t.days[13]).toMatchObject({ checkedIn: true, bloating: 'mild', gas: 'none' });
});

test('frequency = days reported over days checked in', () => {
  const t = buildSymptomTimeline(
    [
      makeCheckin({ date: D[10], bloating: 'mild', bristolType: 4 }),
      makeCheckin({ date: D[11], bloating: 'none', gas: 'severe', bristolType: 6 }),
      makeCheckin({ date: D[12], bloating: 'moderate' }),
    ],
    TODAY,
  );
  expect(t.daysCheckedIn).toBe(3);
  expect(t.frequency.bloating).toEqual({ daysReported: 2, daysCheckedIn: 3 });
  expect(t.frequency.gas).toEqual({ daysReported: 1, daysCheckedIn: 3 });
  expect(t.frequency.reflux).toEqual({ daysReported: 0, daysCheckedIn: 3 });
  expect(t.frequency.stool).toEqual({ daysReported: 3, daysCheckedIn: 3 });
});

test('old rows show their legacy stool answer; new rows show the Bristol type only', () => {
  const t = buildSymptomTimeline([makeCheckin({ date: D[1], stool: 'diarrhea' }), makeCheckin({ date: D[2], stool: 'diarrhea', bristolType: 7 })], TODAY);
  expect(t.days[1].stool).toEqual({ bristolType: null, legacy: 'diarrhea' });
  expect(t.days[2].stool).toEqual({ bristolType: 7, legacy: null });
});

test('an edited check-in replaces that day; a deleted one makes the day unchecked', () => {
  const before = buildSymptomTimeline([makeCheckin({ date: D[5], bloating: 'severe' })], TODAY);
  const edited = buildSymptomTimeline([makeCheckin({ date: D[5], bloating: 'none' })], TODAY);
  const deleted = buildSymptomTimeline([], TODAY);
  expect(before.days[5].bloating).toBe('severe');
  expect(edited.days[5].bloating).toBe('none');
  expect(deleted.days[5].checkedIn).toBe(false);
});

test('check-ins outside the window are ignored; no score or label field', () => {
  const t = buildSymptomTimeline([makeCheckin({ date: '2026-11-01', pain: 'severe' })], TODAY);
  expect(t.daysCheckedIn).toBe(0);
  expect(JSON.stringify(t)).not.toMatch(/score|label|status/i);
});
