// Progreso guardado en localStorage, con repetición espaciada tipo Leitner.
// v2: cada palabra se identifica por idioma + texto ("ko:안녕하세요"), así reordenar unidades no borra nada.
import migrateV1 from './migrate-v1.js';

const KEY = 'idiomas-progreso-v2';
const OLD_KEY = 'idiomas-progreso-v1';
const SETTINGS_KEY = 'idiomas-ajustes';
const DAY = 86400000;
// Días hasta el próximo repaso según la caja (0 = nueva o fallada).
const INTERVALS = [0, 1, 2, 4, 7, 15];
export const MAX_BOX = INTERVALS.length - 1;
export const DAILY_GOAL = 50;
export const DEFAULT_NEW_LIMIT = 15;

const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento: dura la sesión */ } };

function load() {
  const v2 = read(KEY);
  if (v2) return v2;
  const v1 = read(OLD_KEY);
  if (!v1) return {};
  const items = {};
  for (const [k, v] of Object.entries(v1.items || {})) if (migrateV1[k]) items[migrateV1[k]] = v;
  return { ...v1, items };
}

const fresh = () => ({ xp: 0, streak: 0, lastDay: null, items: {}, days: {} });
const state = Object.assign(fresh(), load());
state.days ||= {};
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

// Respuesta en un ejercicio: esto sí mueve la palabra de caja.
export function answer(key, correct) {
  const it = state.items[key] || { box: 0, due: null, first: today() };
  it.box = correct ? Math.min(it.box + 1, MAX_BOX) : 0;
  it.due = Date.now() + INTERVALS[it.box] * DAY;
  state.items[key] = it;
  save();
}

export function addXp(n) {
  if (n <= 0) return;
  state.xp += n;
  const t = today();
  if (state.lastDay !== t) {
    state.streak = state.lastDay === yesterday() ? state.streak + 1 : 1;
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
  return { xp: state.xp, streak, todayXp: state.days[t] || 0 };
}

// Dominio de una lista de claves: 0..1
export function mastery(keys) {
  if (!keys.length) return 0;
  const sum = keys.reduce((s, k) => s + (state.items[k]?.box || 0), 0);
  return sum / (keys.length * MAX_BOX);
}

export const learnedCount = (keys) => keys.filter((k) => state.items[k]?.box > 0).length;

// Palabras que hoy se han visto por primera vez.
// Solo palabras: las frases oídas (:s:) y las preguntas de lectura (:q:) no gastan el cupo de nuevas.
const isStudyKey = (k) => /^\w+:[qs]:/.test(k);
export const newToday = () => Object.entries(state.items).filter(([k, v]) => v.first === today() && !isStudyKey(k)).length;
export const newLimit = () => Number(getSetting('newLimit') || DEFAULT_NEW_LIMIT);

// Claves ya practicadas cuyo repaso toca.
export function dueKeys(prefix = '') {
  const now = Date.now();
  return Object.entries(state.items)
    .filter(([k, v]) => k.startsWith(prefix) && v.due != null && v.due <= now)
    .map(([k]) => k);
}

export function reset() {
  try { localStorage.removeItem(KEY); localStorage.removeItem(OLD_KEY); } catch { /* nada que borrar */ }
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
  return `TRIO1:${toB64(JSON.stringify({ progress: state, settings }))}`;
}

// Devuelve un mensaje de error o null si todo fue bien.
export function importCode(code) {
  let data;
  try {
    const raw = code.trim().replace(/^TRIO1:/, '').replace(/\s+/g, '');
    data = JSON.parse(raw.startsWith('{') ? raw : fromB64(raw));
  } catch {
    return 'Ese texto no es una copia de Trío.';
  }
  const p = data?.progress;
  if (!p || typeof p !== 'object' || typeof p.items !== 'object' || typeof p.xp !== 'number') return 'A la copia le faltan datos.';
  write(KEY, { ...fresh(), ...p });
  if (data.settings && typeof data.settings === 'object') write(SETTINGS_KEY, data.settings);
  return null;
}
