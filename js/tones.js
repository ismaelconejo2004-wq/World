// Tonos del chino: separa el pinyin en sílabas y colorea cada sílaba y su carácter.
// Clases t1..t4 para los cuatro tonos y t5 para el neutro (ver css/styles.css).
const MARKS = {
  ā: 1, á: 2, ǎ: 3, à: 4, ē: 1, é: 2, ě: 3, è: 4, ī: 1, í: 2, ǐ: 3, ì: 4,
  ō: 1, ó: 2, ǒ: 3, ò: 4, ū: 1, ú: 2, ǔ: 3, ù: 4, ǖ: 1, ǘ: 2, ǚ: 3, ǜ: 4,
};
const VOW = 'aeiouüvāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ';
// Inicial opcional + vocales + final opcional (n o ng) + r de erhua; la consonante final solo si no empieza otra sílaba.
const SYL = new RegExp(`(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[${VOW}]+(?:ng(?![${VOW}])|n(?![${VOW}]))?(?:r(?![${VOW}]))?`, 'gi');
const HAN = /\p{Script=Han}/u;

export function toneOf(syl) {
  for (const ch of syl.normalize('NFC').toLowerCase()) if (MARKS[ch]) return MARKS[ch];
  return 5;
}

export const syllables = (pinyin) => (pinyin.normalize('NFC').match(SYL) || []);

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Pinyin con cada sílaba coloreada.
export function pinyinHtml(pinyin) {
  let out = '';
  let last = 0;
  const s = pinyin.normalize('NFC');
  for (const m of s.matchAll(SYL)) {
    out += esc(s.slice(last, m.index)) + `<span class="t${toneOf(m[0])}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + esc(s.slice(last));
}

// Lista de tonos por carácter, o null si no cuadra el número de sílabas con el de caracteres.
export function charTones(text, pinyin) {
  const han = [...text].filter((c) => HAN.test(c));
  const syl = syllables(pinyin || '');
  if (!han.length) return null;
  if (han.length === syl.length) return syl.map(toneOf);
  // Erhua: "nǎr" se escribe 哪儿 (dos caracteres, una sílaba); el 儿 va en tono neutro.
  if (han.includes('儿')) {
    const tones = syl.flatMap((s) => (/[^e]r$/i.test(s) ? [toneOf(s), 5] : [toneOf(s)]));
    if (tones.length === han.length) return tones;
  }
  return null;
}

// Caracteres coloreados según el tono; el resto (puntuación, letras) se deja igual.
export function hanHtml(text, tones) {
  let i = 0;
  return [...text].map((c) => (HAN.test(c) && tones ? `<span class="t${tones[i++]}">${esc(c)}</span>` : esc(c))).join('');
}

// Sustituye las marcas por números y quita espacios: "nǐ hǎo" → "ni3hao3"
export function numbered(pinyin) {
  return syllables(pinyin).map((s) => {
    const t = toneOf(s);
    const base = s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ü|v/g, 'u');
    return t === 5 ? base : base + t;
  }).join('');
}
