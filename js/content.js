// Temario: convierte los datos de js/data/*.js en unidades, palabras, frases y diálogos listos para usar.
import ko from './data/ko.js';
import zh from './data/zh.js';
import sv from './data/sv.js';
import ja from './data/ja.js';
import zhExtra from './data/zh-extra.js';
import koCulture from './data/ko-culture.js';
import zhCulture from './data/zh-culture.js';
import jaCulture from './data/ja-culture.js';
import svCulture from './data/sv-culture.js';
import * as store from './store.js';
import { charTones } from './tones.js';

export const UNLOCK_AT = 0.3; // dominio de la unidad anterior para abrir la siguiente
export const DONE_AT = 0.6;   // dominio para considerar una unidad dominada

// Misma escritura, significado distinto: cada sentido lleva su propia clave de progreso.
const HOMOGRAPHS = new Set(['ko:저', 'ko:이', 'ko:보다', 'zh:在', 'sv:hus', 'sv:barn', 'sv:var']);
const keyFor = (lang, t, es) => (HOMOGRAPHS.has(`${lang}:${t}`) ? `${lang}:${t}|${es}` : store.itemKey(lang, t));

function prepare(raw) {
  const units = [];
  raw.levels.forEach((lv, li) => lv.units.forEach((u) => {
    // kana: solo en japonés, la lectura (furigana) de las palabras con kanji.
    const items = u.items.map(([t, r, es, p = '', say = '', kana = '']) => ({ t, r, es, p, say, kana, key: keyFor(raw.id, t, es) }));
    const sents = (u.s || []).map(([tok, es]) => ({ tokens: tok.split('|'), es }));
    units.push({ ...u, items, sents, level: li, idx: units.length });
  }));
  const dialogs = raw.levels.map((lv, li) => (lv.dialog ? {
    ...lv.dialog, level: li,
    lines: lv.dialog.lines.map(([who, t, r, es, gap = '']) => ({ who, t, r, es, gap })),
  } : null));
  // Lecturas: la primera opción de cada pregunta es la correcta.
  const readings = (raw.readings || []).map((r, i) => ({
    ...r, idx: i,
    lines: r.lines.map(([t, rom, es]) => ({ t, r: rom, es })),
    questions: r.questions.map(([q, ...options]) => ({ q, answer: options[0], options })),
  }));
  return { ...raw, units, dialogs, readings };
}

export const LANGS = Object.fromEntries([ko, zh, ja, sv].map((l) => [l.id, prepare(l)]));
export const ALL = Object.values(LANGS);

// Cultura: temas de lectura por idioma, aparte del camino (no cuentan en el dominio de las unidades).
// Las preguntas falladas vuelven en el repaso con la clave lang:c:tema:pregunta.
const CULTURE = { ko: koCulture, zh: zhCulture, ja: jaCulture, sv: svCulture };
export const prepareCulture = (topics) => topics.map((tp, idx) => ({
  ...tp, idx,
  words: tp.words.map(([t, r, es, note = '', kana = '']) => ({ t, r, es, note, kana })),
  quiz: tp.quiz.map(([q, answer, wrong, why]) => ({ q, answer, options: [answer, ...wrong], why })),
}));
for (const l of ALL) l.culture = prepareCulture(CULTURE[l.id] || []);
export const cultureTopic = (lang, tid) => lang.culture.find((tp) => tp.id === tid);

export const BY_KEY = {};
const BY_TEXT = {};
for (const l of ALL) {
  BY_TEXT[l.id] = {};
  for (const u of l.units) for (const it of u.items) {
    BY_KEY[it.key] = { lang: l, unit: u, item: it };
    BY_TEXT[l.id][it.t] ||= it;
  }
}
export const wordByText = (lang, t) => BY_TEXT[lang.id][t];
// Furigana de una palabra japonesa del temario ('' si no lleva kanji o no está en el vocabulario).
export const furigana = (lang, t) => (lang.id === 'ja' && BY_TEXT.ja[t]?.kana) || '';

// Vocabulario ampliado (solo chino): una "unidad" por lección del manual 学中文，做翻译.
// Va aparte del camino: no cuenta en el dominio de las unidades, pero sí en el repaso.
export const EXTRA = { zh: [] };
for (const [t, r, es, lesson, more] of zhExtra) {
  let u = EXTRA.zh.find((x) => x.lesson === lesson);
  if (!u) {
    u = { title: `Lección ${lesson}`, lesson, extra: true, idx: LANGS.zh.units.length - 1, items: [], sents: [] };
    EXTRA.zh.push(u);
  }
  const item = { t, r, es, p: '', say: '', more: Boolean(more), key: `zh:x:${t}|${r}` };
  u.items.push(item);
  BY_KEY[item.key] = { lang: LANGS.zh, unit: u, item };
}
EXTRA.zh.sort((a, b) => a.lesson - b.lesson);

// Niveles del Marco Común Europeo (MCER). Cada nivel interno del temario ("tema") pertenece a uno.
export const CEFR = [
  { id: 'A1', name: 'Acceso', desc: 'Te presentas, pides cosas sencillas y entiendes frases muy básicas.' },
  { id: 'A2', name: 'Plataforma', desc: 'Hablas de tu día a día, compras, te orientas y cuentas lo que hiciste.' },
  { id: 'B1', name: 'Umbral', desc: 'Te desenvuelves de viaje, cuentas experiencias y das opiniones sencillas.' },
  { id: 'B2', name: 'Avanzado', desc: 'Conversas con nativos con fluidez y entiendes textos complejos.' },
  { id: 'C1', name: 'Dominio operativo eficaz', desc: 'Usas el idioma con soltura en el trabajo y en los estudios.' },
  { id: 'C2', name: 'Maestría', desc: 'Entiendes prácticamente todo y te expresas con precisión y matices.' },
];
export const EXAM_PASS = 0.7; // nota para aprobar el examen de un nivel
for (const l of ALL) {
  l.bands = CEFR.map((c) => ({ ...c, levels: l.levels.map((_, li) => li).filter((li) => l.levels[li].cefr === c.id) }));
}
export const bandOf = (lang, li) => lang.bands.find((b) => b.levels.includes(li));
export const bandById = (lang, id) => lang.bands.find((b) => b.id === id && b.levels.length);
// «A1 · Tema 2»: el nivel MCER y el tema del temario.
export const levelTag = (lang, li) => `${lang.levels[li].cefr} · Tema ${li + 1}`;
export const examScore = (lang, band) => store.getSetting(`exam:${lang.id}-${band.id}`, 0);
export const examPassed = (lang, band) => examScore(lang, band) >= EXAM_PASS;

export const keysOf = (unit) => unit.items.map((i) => i.key);
export const langKeys = (lang) => lang.units.flatMap(keysOf);
export const levelUnits = (lang, li) => lang.units.filter((u) => u.level === li);
export const sentenceText = (lang, s) => s.tokens.join(lang.join);

export function unlocked(lang, u) {
  if (u === 0) return true;
  return store.mastery(keysOf(lang.units[u - 1])) >= UNLOCK_AT || store.learnedCount(keysOf(lang.units[u])) > 0;
}

export function nextUnit(lang) {
  const i = lang.units.findIndex((u) => store.mastery(keysOf(u)) < DONE_AT);
  return i === -1 ? lang.units.length - 1 : i;
}

// Un diálogo se abre al empezar la última unidad de su nivel.
export function dialogOpen(lang, li) {
  const units = levelUnits(lang, li);
  return unlocked(lang, units[units.length - 1].idx);
}

// Una lectura se abre como el diálogo de su nivel.
export const readingOpen = (lang, r) => dialogOpen(lang, r.level);

// Tonos de una frase troceada: cada trozo se busca en el vocabulario.
export function sentenceTones(lang, s) {
  if (lang.id !== 'zh') return null;
  return s.tokens.map((tok) => {
    const w = wordByText(lang, tok) || wordByText(lang, tok.replace(/[？?！!。，,]/g, ''));
    return w ? charTones(tok, w.r) : null;
  });
}
