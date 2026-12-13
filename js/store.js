// Progreso guardado en localStorage, con repetición espaciada tipo Leitner.
// v2: cada palabra se identifica por idioma + texto ("ko:안녕하세요"), así reordenar unidades no borra nada.
import migrateV1 from './migrate-v1.js';
import { MAX_BOX as SRS_MAX, dueSorted, hardSorted, step } from './srs.js';
import { loadRegistry, keysFor, FIRST } from './profiles.js';

// Cada perfil (js/profiles.js) tiene sus propias claves; el primero usa las de siempre.
const registry = (() => { try { return loadRegistry(localStorage); } catch { return loadRegistry({ getItem: () => null }); } })();
export const profileId = registry.active;
export const profile = () => registry.list.find((p) => p.id === profileId);
const { progress: KEY, settings: SETTINGS_KEY } = keysFor(profileId);
// La v1 es anterior a los perfiles: solo puede ser del primero.
const OLD_KEY = profileId === FIRST ? 'idiomas-progreso-v1' : null;
// Días hasta el próximo repaso según la caja (0 = nueva o fallada): ver js/srs.js.
export const MAX_BOX = SRS_MAX;
export const DAILY_GOAL = 50;
export const DEFAULT_DAILY_WORDS = 10;
export const DEFAULT_NEW_LIMIT = 15;

const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento: dura la sesión */ } };

function load() {
  const v2 = read(KEY);
  if (v2) return v2;
  const v1 = OLD_KEY && read(OLD_KEY);
  if (!v1) return {};
  const items = {};
  for (const [k, v] of Object.entries(v1.items || {})) if (migrateV1[k]) items[migrateV1[k]] = v;
  return { ...v1, items };
}

// days: XP por día; wd: palabras distintas acertadas por día; act: respuestas por día e idioma;
// ch: retos diarios (por idioma y día); best: mejor racha.
const fresh = () => ({ xp: 0, streak: 0, best: 0, lastDay: null, items: {}, days: {}, wd: {}, act: {}, ch: {} });
const state = Object.assign(fresh(), load());
state.days ||= {};
state.wd ||= {};
state.act ||= {};
state.ch ||= {};
state.best = Math.max(state.best || 0, state.streak || 0);
const save = () => write(KEY, state);
save();

// Fecha local AAAA-MM-DD (no UTC), para que el día cambie a medianoche local.
const localDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => localDay(new Date());
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return localDay(d); };

export const itemKey = (lang, text) => `${lang}:${text}`;
export const getItem = (key) => state.items[key];

// Vista en una tarjeta: queda registrada como nueva de hoy, pero no suma dominio ni entra en el repaso.
export function markSeen(key) {
  if (state.items[key]) return;
  state.items[key] = { box: 0, due: null, first: today() };
  save();
}

// Respuesta en un ejercicio: esto sí mueve la palabra de caja (ver js/srs.js).
// Además cuenta la actividad del día por idioma y las palabras distintas acertadas hoy (meta diaria).
export function answer(key, correct) {
  const t = today();
  const it = step(state.items[key], correct, Date.now(), t);
  if (correct && it.okDay !== t) {
    it.okDay = t;
    if (!isStudyKey(key)) state.wd[t] = (state.wd[t] || 0) + 1;
  }
  state.items[key] = it;
  const lang = key.split(':')[0];
  const day = (state.act[t] ||= {});
  day[lang] = (day[lang] || 0) + 1;
  save();
}

export function addXp(n) {
  if (n <= 0) return;
  state.xp += n;
  const t = today();
  if (state.lastDay !== t) {
    state.streak = state.lastDay === yesterday() ? state.streak + 1 : 1;
    state.best = Math.max(state.best || 0, state.streak);
    state.lastDay = t;
  }
  state.days[t] = (state.days[t] || 0) + n;
  save();
}

// Semana de lunes a domingo: XP de cada día y cuántos días se ha practicado.
export const DEFAULT_WEEK_GOAL = 5;
export const weekGoal = () => Number(getSetting('weekGoal') || DEFAULT_WEEK_GOAL);
export function week() {
  const now = new Date();
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
  const t = today();
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = localDay(new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i));
    return { day: d, xp: state.days[d] || 0, today: d === t, future: d > t };
  });
  return { days, active: days.filter((d) => d.xp > 0).length, goal: weekGoal() };
}

export function stats() {
  const t = today();
  const streak = state.lastDay === t || state.lastDay === yesterday() ? state.streak : 0;
  return { xp: state.xp, streak, best: state.best || 0, todayXp: state.days[t] || 0, todayWords: state.wd[t] || 0, practicedToday: state.lastDay === t };
}

// Meta diaria en palabras: cuántas palabras distintas hay que acertar cada día.
export const dailyWords = () => Number(getSetting('dailyWords') || DEFAULT_DAILY_WORDS);

// Historial para las gráficas de Progreso (fechas locales AAAA-MM-DD).
export const history = () => ({ days: state.days, wd: state.wd, act: state.act, items: state.items });
export { today, localDay };

// Dominio de una lista de claves: 0..1
export function mastery(keys) {
  if (!keys.length) return 0;
  const sum = keys.reduce((s, k) => s + (state.items[k]?.box || 0), 0);
  return sum / (keys.length * MAX_BOX);
}

export const learnedCount = (keys) => keys.filter((k) => state.items[k]?.box > 0).length;

// Palabras que hoy se han visto por primera vez.
// Solo palabras: las frases oídas (:s:) y las preguntas de lectura (:q:) y de cultura (:c:) no gastan el cupo de nuevas.
const isStudyKey = (k) => /^\w+:[qsc]:/.test(k);
export const newToday = () => Object.entries(state.items).filter(([k, v]) => v.first === today() && !isStudyKey(k)).length;
export const newLimit = () => Number(getSetting('newLimit') || DEFAULT_NEW_LIMIT);

// Claves ya practicadas cuyo repaso toca, de la más urgente a la menos (vencidas hace más, más falladas…).
export const dueKeys = (prefix = '') => dueSorted(state.items, prefix);
// Palabras que más fallas (aunque aún no toque repasarlas).
export const hardKeys = (prefix = '') => hardSorted(state.items, prefix);

// ---------- retos diarios: estado de cada reto, por idioma y día ----------
export const getChallenge = (lang, kind, day = today()) => state.ch[`${lang}:${day}`]?.[kind];
export function setChallenge(lang, kind, value, day = today()) {
  (state.ch[`${lang}:${day}`] ||= {})[kind] = value;
  save();
}
// Días seguidos (hasta hoy o ayer) con algún reto terminado en ese idioma.
export function challengeStreak(lang) {
  const done = (d) => Object.values(state.ch[`${lang}:${d}`] || {}).some((c) => c?.done);
  const d = new Date();
  if (!done(today())) d.setDate(d.getDate() - 1);
  let n = 0;
  while (done(localDay(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export function reset() {
  try { localStorage.removeItem(KEY); if (OLD_KEY) localStorage.removeItem(OLD_KEY); } catch { /* nada que borrar */ }
  location.reload();
}

// ---------- ajustes (voz, velocidad, tema, última unidad…) ----------
const settings = read(SETTINGS_KEY) || {};
export const getSetting = (k, fallback) => (k in settings ? settings[k] : fallback);
export function setSetting(k, v) { settings[k] = v; write(SETTINGS_KEY, settings); }

// ---------- copia de seguridad ----------
// Un texto que se puede copiar y pegar en otro dispositivo: JSON en base64 (UTF-8).
const toB64 = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const fromB64 = (s) => new TextDecoder().decode(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)));

export function exportCode() {
  const me = profile();
  return `TRIO1:${toB64(JSON.stringify({ progress: state, settings, profile: me && { name: me.name, avatar: me.avatar } }))}`;
}

// Lee un código de copia sin guardarlo: { data } o { error }. Lo usa también «Traer un perfil» (js/screens/profile.js).
export function parseCode(code) {
  let data;
  try {
    const raw = String(code).trim().replace(/^TRIO1:/, '').replace(/\s+/g, '');
    data = JSON.parse(raw.startsWith('{') ? raw : fromB64(raw));
  } catch {
    return { error: 'Ese texto no es una copia de Trío.' };
  }
  const p = data?.progress;
  if (!p || typeof p !== 'object' || typeof p.items !== 'object' || typeof p.xp !== 'number') return { error: 'A la copia le faltan datos.' };
  return { data: { progress: { ...fresh(), ...p }, settings: data.settings && typeof data.settings === 'object' ? data.settings : null, profile: data.profile || null } };
}

// Restaura una copia en el perfil activo. Devuelve un mensaje de error o null si todo fue bien.
export function importCode(code) {
  const { data, error } = parseCode(code);
  if (error) return error;
  write(KEY, data.progress);
  if (data.settings) write(SETTINGS_KEY, data.settings);
  return null;
}
