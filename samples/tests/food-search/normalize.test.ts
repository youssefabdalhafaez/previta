/** T083 — normalizeQuery (spec P7-07, research P7-R5). */
import { normalizeQuery, isArabic, singular, tokenize } from '../../src/food-search/normalize';

describe('normalizeQuery', () => {
  test('removes tashkeel and tatweel', () => {
    expect(normalizeQuery('تُونَة')).toBe('تونه');
    expect(normalizeQuery('فـــراخ')).toBe('فراخ');
  });
  test('أ/إ/آ → ا, ة → ه, ى → ي', () => {
    expect(normalizeQuery('أرز')).toBe('ارز');
    expect(normalizeQuery('إناء')).toBe('اناء');
    expect(normalizeQuery('آيس')).toBe('ايس');
    expect(normalizeQuery('جبنة')).toBe('جبنه');
    expect(normalizeQuery('كمثرى')).toBe('كمثري');
  });
  test('Arabic-Indic and extended digits become Latin digits', () => {
    expect(normalizeQuery('لبن ٢٪')).toBe('لبن 2');
    expect(normalizeQuery('۱۲۳')).toBe('123');
  });
  test('lower-cases Latin and collapses spaces', () => {
    expect(normalizeQuery('  Tuna    SALAD  ')).toBe('tuna salad');
  });
  test('strips punctuation except "-", including Arabic punctuation', () => {
    expect(normalizeQuery('Fish, tuna (canned)!')).toBe('fish tuna canned');
    expect(normalizeQuery('low-fat milk')).toBe('low-fat milk');
    expect(normalizeQuery('فول، طعمية؟')).toBe('فول طعميه');
  });
  test('mixed Arabic and English', () => {
    expect(normalizeQuery('تونة Light')).toBe('تونه light');
  });
  test('empty and whitespace-only input', () => {
    expect(normalizeQuery('')).toBe('');
    expect(normalizeQuery('   \t ')).toBe('');
    expect(normalizeQuery(undefined as unknown as string)).toBe('');
  });
  test('helpers', () => {
    expect(isArabic('تونه')).toBe(true);
    expect(isArabic('tuna')).toBe(false);
    expect(tokenize('Eggs, Grade A')).toEqual(['eggs', 'grade', 'a']);
    expect(singular('eggs')).toBe('egg');
    expect(singular('tomatoes')).toBe('tomato');
    expect(singular('cherries')).toBe('cherry');
    expect(singular('glass')).toBe('glass');
    expect(singular('rice')).toBe('rice');
  });
});
