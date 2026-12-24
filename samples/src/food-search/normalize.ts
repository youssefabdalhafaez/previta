/**
 * Query normalisation (spec P7-07, contracts/food-search.md `normalizeQuery`, research P7-R5).
 * Pure. Applied to the user's query and to every Arabic alias variant, so both sides compare equal.
 */

const TASHKEEL = /[\u064B-\u0652\u0670\u0610-\u061A\u06D6-\u06ED]/g; // harakat, superscript alef, Quranic marks
const TATWEEL = /\u0640/g;
const ALEF_VARIANTS = /[\u0623\u0625\u0622\u0671]/g; // hamza/madda/wasla alef forms -> bare alef
const TEH_MARBUTA = /\u0629/g; // teh marbuta -> heh
const ALEF_MAKSURA = /\u0649/g; // alef maksura -> yeh
const ARABIC_INDIC_DIGITS = /[\u0660-\u0669]/g;
const EXTENDED_ARABIC_DIGITS = /[\u06F0-\u06F9]/g;
/** Arabic comma, semicolon, question mark, percent/decimal/thousands signs, full stop. */
const ARABIC_PUNCTUATION = /[\u060C\u061B\u061F\u066A-\u066D\u06D4]/g;
/**
 * Anything that is not a Latin letter (incl. accented), a digit, an Arabic letter, a space or
 * '-' becomes a space. (Explicit ranges instead of \p{L}, to stay safe on every JS engine.)
 */
const PUNCTUATION = /[^0-9a-z\u00C0-\u024F\u0600-\u06FF\s-]/g;

export function normalizeQuery(raw: string): string {
  if (typeof raw !== 'string') return '';
  return raw
    .normalize('NFC')
    .replace(TASHKEEL, '')
    .replace(TATWEEL, '')
    .replace(ALEF_VARIANTS, '\u0627')
    .replace(TEH_MARBUTA, '\u0647')
    .replace(ALEF_MAKSURA, '\u064A')
    .replace(ARABIC_INDIC_DIGITS, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(EXTENDED_ARABIC_DIGITS, (d) => String(d.charCodeAt(0) - 0x06f0))
    .toLowerCase()
    .replace(ARABIC_PUNCTUATION, ' ')
    .replace(PUNCTUATION, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** True when the token contains an Arabic letter. */
export function isArabic(token: string): boolean {
  return /[\u0600-\u06FF]/.test(token);
}

/** Lower-case word tokens of a description or query (for matching, not display). */
export function tokenize(text: string): string[] {
  return normalizeQuery(text)
    .split(/[\s-]+/)
    .filter(Boolean);
}

/** Simple English singular form, enough to match "eggs" with "egg" and "tomatoes" with "tomato". */
export function singular(token: string): string {
  if (token.length > 4 && token.endsWith('ies')) return `${token.slice(0, -3)}y`;
  if (token.length > 4 && /(sh|ch|ss|x|o)es$/.test(token)) return token.slice(0, -2);
  if (token.length > 3 && token.endsWith('s') && !token.endsWith('ss')) return token.slice(0, -1);
  return token;
}
