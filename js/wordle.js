// Palabra del día al estilo Wordle, adaptada a cada escritura. Sin DOM: se prueba con Node (tests/).
//
// Por qué una «ficha» distinta en cada idioma: el Wordle original compara letras, y eso solo tiene sentido
// en sueco. En los demás, la unidad que se compara es la que el alumno está aprendiendo a distinguir:
//  - coreano: las letras (jamo) de cada sílaba Hangul (사과 → ㅅ ㅏ ㄱ ㅘ), que es como se escribe el Hangul;
//  - japonés: los kana de la lectura (がっこう → が っ こ う), con ー y los pequeños como fichas propias;
//  - chino: cada sílaba se parte en inicial, final y tono (你好 → n i 3 h ao 3), las tres cosas que se
//    confunden al aprender pinyin, así el tono cuenta tanto como los sonidos.
import { decompose, isSyllable } from './hangul.js';
import { syllables, toneOf, isPinyinSyllable } from './tones.js';
import { toHiragana, romajiToKana } from './kana.js';

export const TRIES = 6;

// ---------- chino: pinyin → [inicial, final, tono] por sílaba ----------
const PLAIN = { ā: 'a', á: 'a', ǎ: 'a', à: 'a', ē: 'e', é: 'e', ě: 'e', è: 'e', ī: 'i', í: 'i', ǐ: 'i', ì: 'i',
  ō: 'o', ó: 'o', ǒ: 'o', ò: 'o', ū: 'u', ú: 'u', ǔ: 'u', ù: 'u', ǖ: 'ü', ǘ: 'ü', ǚ: 'ü', ǜ: 'ü', v: 'ü' };
const plain = (s) => [...s.normalize('NFC').toLowerCase()].map((c) => PLAIN[c] || c).join('');
const INITIAL = /^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])/;
export const NO_INITIAL = '·';

export function pinyinTiles(input) {
  const out = [];
  const s = input.normalize('NFC').toLowerCase().replace(/u:/g, 'ü');
  for (const chunk of s.split(/[^\p{L}\d]+/u).filter(Boolean)) {
    for (const [, letters, digit] of chunk.matchAll(/(\p{L}+)(\d)?/gu)) {
      const syl = syllables(letters);
      if (!syl.length || !syl.every(isPinyinSyllable)) return null; // no es pinyin válido
      syl.forEach((x, i) => {
        let tone = toneOf(x);
        if (digit && i === syl.length - 1) tone = digit === '0' ? 5 : Number(digit);
        const base = plain(x);
        const ini = (base.match(INITIAL) || [''])[0];
        const fin = base.slice(ini.length);
        if (!fin) { out.push(null); return; }
        out.push(ini || NO_INITIAL, fin, String(Math.min(Math.max(tone, 1), 5)));
      });
    }
  }
  return out.length && !out.includes(null) ? out : null;
}

// ---------- fichas de cada idioma ----------
const SV_LETTERS = /^[a-zåäöé]+$/;

// Fichas de la solución a partir de una palabra del temario (o null si no sirve para el juego).
export function targetTiles(lang, item) {
  if (lang === 'ko') {
    const chars = [...item.t];
    if (chars.length < 2 || chars.length > 3 || !chars.every(isSyllable)) return null;
    const tiles = chars.flatMap(decompose);
    return tiles.length >= 4 && tiles.length <= 7 ? tiles : null;
  }
  if (lang === 'ja') {
    const reading = toHiragana(item.kana || item.t);
    if (!/^[\u3041-\u3096ー]+$/.test(reading)) return null;
    const tiles = [...reading];
    return tiles.length >= 3 && tiles.length <= 5 ? tiles : null;
  }
  if (lang === 'zh') {
    if ([...item.t].length !== 2 || !/^\p{Script=Han}+$/u.test(item.t)) return null;
    const tiles = pinyinTiles(item.r);
    return tiles?.length === 6 ? tiles : null;
  }
  if (lang === 'sv') {
    const w = item.t.toLowerCase();
    return SV_LETTERS.test(w) && w.length >= 4 && w.length <= 6 ? [...w] : null;
  }
  return null;
}

// Fichas de lo que escribe el alumno: { tiles } o { error }.
export function guessTiles(lang, input, length) {
  const s = input.trim().normalize('NFC');
  if (!s) return { error: 'Escribe una palabra.' };
  let tiles;
  if (lang === 'ko') {
    const chars = [...s.replace(/\s/g, '')];
    if (!chars.every((c) => isSyllable(c) || /[\u3131-\u3163]/.test(c))) return { error: 'Escríbela en Hangul.' };
    tiles = chars.flatMap((c) => (isSyllable(c) ? decompose(c) : [c]));
  } else if (lang === 'ja') {
    const kana = romajiToKana(s.replace(/\s/g, ''));
    if (!/^[\u3041-\u3096ー]+$/.test(kana)) return { error: 'Escríbela en kana o en rōmaji (gakkou, ko-hi-).' };
    tiles = [...kana];
  } else if (lang === 'zh') {
    tiles = pinyinTiles(s);
    if (!tiles) return { error: 'Escríbela en pinyin con tonos: ni3 hao3 o nǐ hǎo.' };
  } else {
    const w = s.toLowerCase().replace(/\s/g, '');
    if (!SV_LETTERS.test(w)) return { error: 'Solo letras (con å, ä, ö).' };
    tiles = [...w];
  }
  if (tiles.length !== length) {
    const unit = { ko: 'letras (jamo)', ja: 'kana', zh: 'fichas (2 sílabas: inicial, final y tono)', sv: 'letras' }[lang];
    return { error: `Tiene que tener ${length} ${unit}; la tuya tiene ${tiles.length}.` };
  }
  return { tiles };
}

// Colores de cada ficha, como en Wordle: 'ok' (en su sitio), 'near' (está, en otro sitio) o 'no'.
// Las repetidas se cuentan: si la solución tiene una sola ㄴ, solo una ㄴ del intento puede salir 'near'.
// En chino, cada ficha solo se compara con las de su mismo tipo (inicial con inicial, tono con tono…).
export function score(guess, target, lang = '') {
  const kindOf = (i) => (lang === 'zh' ? i % 3 : 0);
  const res = guess.map((g, i) => (g === target[i] ? 'ok' : null));
  const left = {};
  target.forEach((t, i) => { if (res[i] !== 'ok') { const k = `${kindOf(i)}|${t}`; left[k] = (left[k] || 0) + 1; } });
  return res.map((r, i) => {
    if (r) return r;
    const k = `${kindOf(i)}|${guess[i]}`;
    if (left[k]) { left[k]--; return 'near'; }
    return 'no';
  });
}

// Número estable a partir de un texto (FNV-1a): la misma palabra para todos el mismo día.
export function hash(s) {
  let h = 0x811c9dc5;
  for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return h;
}
export const pickDaily = (list, seed) => (list.length ? list[hash(seed) % list.length] : null);

// Cuadrícula para compartir (sin desvelar la palabra).
export const shareGrid = (rows) => rows.map((r) => r.map((x) => ({ ok: '🟩', near: '🟨', no: '⬜' }[x])).join('')).join('\n');

// Ficha del chino para mostrar: el tono con su marca.
export const TONE_MARK = { 1: 'ˉ', 2: 'ˊ', 3: 'ˇ', 4: 'ˋ', 5: '·' };
