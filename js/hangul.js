// Composición de sílabas Hangul a partir de sus letras (jamo) y al revés.
// Una sílaba = inicial (19) × vocal (21) × final opcional (28): 0xAC00 + (L·21 + V)·28 + T.
export const L = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
export const V = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'];
export const T = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
const BASE = 0xac00;

export const isSyllable = (ch) => { const c = ch.codePointAt(0); return c >= BASE && c <= 0xd7a3; };

// '한' → ['ㅎ', 'ㅏ', 'ㄴ']
export function decompose(ch) {
  const n = ch.codePointAt(0) - BASE;
  const t = n % 28;
  const v = ((n - t) / 28) % 21;
  const l = Math.floor(n / 28 / 21);
  return t ? [L[l], V[v], T[t]] : [L[l], V[v]];
}

// ['ㅎ', 'ㅏ', 'ㄴ'] → '한'; si las piezas no forman sílaba, las devuelve tal cual.
export function compose(parts) {
  const [l, v, t = ''] = parts;
  const li = L.indexOf(l);
  const vi = V.indexOf(v);
  const ti = T.indexOf(t);
  if (li < 0 || vi < 0 || ti < 0 || parts.length > 3) return parts.join('');
  return String.fromCodePoint(BASE + (li * 21 + vi) * 28 + ti);
}

// Letras que se confunden fácilmente: sirven de distractores.
const LOOKALIKE = [
  'ㄱㅋㄲ', 'ㄷㅌㄸ', 'ㅂㅍㅃ', 'ㅅㅆㅈㅊㅉ', 'ㄴㄹㅁ', 'ㅇㅎ',
  'ㅏㅓㅑㅕ', 'ㅗㅜㅛㅠㅡ', 'ㅐㅔㅒㅖ', 'ㅘㅝㅙㅞ', 'ㅣㅢㅟㅚ',
];
export function lookalikes(j) {
  const g = LOOKALIKE.find((s) => s.includes(j));
  return g ? [...g].filter((x) => x !== j) : [];
}

// ¿Se puede montar esta palabra letra a letra? (solo Hangul, 1-3 sílabas)
export function composable(word) {
  const chars = [...word.replace(/\s/g, '')];
  return chars.length >= 1 && chars.length <= 3 && chars.every(isSyllable);
}
