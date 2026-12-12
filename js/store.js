// Progreso guardado en localStorage, con repetición espaciada tipo Leitner.
const KEY = 'idiomas-progreso-v1';
const DAY = 86400000;
// Días hasta el próximo repaso según la caja (0 = nueva o fallada).
const INTERVALS = [0, 1, 2, 4, 7, 15];
export const MAX_BOX = INTERVALS.length - 1;

const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
};
const state = Object.assign({ xp: 0, streak: 0, lastDay: null, items: {} }, load());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* sin almacenamiento: el progreso dura la sesión */ } };

// Fecha local AAAA-MM-DD (no UTC), para que el día cambie a medianoche local.
const localDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => localDay(new Date());
const yesterdayStr = () => { const d = new Date(); d.setDate(d.getDate() - 1); return localDay(d); };

export const itemKey = (lang, unit, i) => `${lang}:${unit}:${i}`;
export const getItem = (key) => state.items[key];

export function answer(key, correct) {
  const it = state.items[key] || { box: 0, due: 0 };
  it.box = correct ? Math.min(it.box + 1, MAX_BOX) : 0;
  it.due = Date.now() + INTERVALS[it.box] * DAY;
  state.items[key] = it;
  save();
}

export function addXp(n) {
  state.xp += n;
  const t = today();
  if (state.lastDay !== t) {
    state.streak = state.lastDay === yesterdayStr() ? state.streak + 1 : 1;
    state.lastDay = t;
  }
  save();
}

export function stats() {
  const t = today();
  const streak = state.lastDay === t || state.lastDay === yesterdayStr() ? state.streak : 0;
  return { xp: state.xp, streak, doneToday: state.lastDay === t };
}

// Dominio de una lista de claves: 0..1
export function mastery(keys) {
  if (!keys.length) return 0;
  const sum = keys.reduce((s, k) => s + (state.items[k]?.box || 0), 0);
  return sum / (keys.length * MAX_BOX);
}

export const learnedCount = (keys) => keys.filter((k) => state.items[k]?.box > 0).length;

// Claves vistas alguna vez cuyo repaso ya toca.
export function dueKeys(prefix = '') {
  const now = Date.now();
  return Object.entries(state.items)
    .filter(([k, v]) => k.startsWith(prefix) && v.due <= now)
    .map(([k]) => k);
}

export function reset() {
  try { localStorage.removeItem(KEY); } catch { /* nada que borrar */ }
  location.reload();
}
