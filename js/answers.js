// Comprobación de respuestas escritas y parecido entre palabras. Sin DOM: se prueba con Node (tests/).
import { numbered } from './tones.js';
import { isKana, romajiKey } from './kana.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Distancia de edición (Levenshtein) por caracteres.
export function lev(a, b) {
  const m = [...a];
  const n = [...b];
  let prev = Array.from({ length: n.length + 1 }, (_, j) => j);
  for (let i = 1; i <= m.length; i++) {
    const cur = [i];
    for (let j = 1; j <= n.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (m[i - 1] === n[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n.length];
}
export const latin = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');


const clean = (s) => s.normalize('NFC').toLowerCase().replace(/\(.*?\)/g, '').replace(/[\s'’\-.,!?¡¿…。，？！~、・「」]/g, '');
const toneless = (s) => latin(s).replace(/[0-9]/g, '');
const userNumbered = (s) => (/[1-5]/.test(s) ? latin(s).replace(/5/g, '').replace(/v/g, 'u') : numbered(s.normalize('NFC')));

// Devuelve { ok, note, retry }.
export function checkTyped(lang, unit, item, input) {
  const a = clean(input);
  if (!a) return { retry: 'Escribe algo antes de comprobar.' };
  if (a === clean(item.t)) return { ok: true };
  if (lang.id === 'ko') {
    const alts = item.r.split('/').map(clean);
    if (alts.includes(a)) return { ok: true, note: 'Bien en romanización. Prueba también con el teclado coreano.' };
    if (alts.some((r) => r.length >= 5 && lev(r, a) === 1)) return { ok: true, note: 'Casi perfecto: revisa una letra.' };
    return { ok: false };
  }
  if (lang.id === 'ja') {
    // Vale la escritura exacta, la lectura en kana (de la palabra o de su furigana) o el rōmaji.
    const key = romajiKey(input);
    if (!key || key !== romajiKey(item.r)) return { ok: false };
    if (isKana(input)) return { ok: true, note: item.kana ? `Bien en kana. Con kanji se escribe ${esc(item.t)}.` : '' };
    return { ok: true, note: 'Bien en rōmaji. Prueba también con el teclado japonés (kana).' };
  }
  if (lang.id === 'zh') {
    const hasTone = /[1-5]/.test(input) || latin(input) !== input.normalize('NFC').toLowerCase().replace(/[^a-zü]/g, '').replace(/ü/g, 'u');
    if (hasTone) return { ok: userNumbered(input) === numbered(item.r) };
    if (toneless(input) !== toneless(item.r)) return { ok: false };
    const ambiguous = unit.items.some((o) => o !== item && toneless(o.r) === toneless(item.r));
    if (ambiguous) return { retry: 'Aquí hay varias palabras con el mismo sonido: añade el tono (ma1 o mā).' };
    return { ok: true, note: 'Correcto sin tonos. La próxima vez prueba a añadirlos (ni3 hao3).' };
  }
  const t = clean(item.t);
  if (latin(a) === latin(t)) return { ok: true, note: `Ojo con las letras especiales: ${esc(item.t)}` };
  if (t.length >= 5 && lev(a, t) === 1) return { ok: true, note: `Casi perfecto: ${esc(item.t)}` };
  return { ok: false };
}

