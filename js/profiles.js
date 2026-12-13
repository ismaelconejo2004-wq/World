// Perfiles locales: varias personas en el mismo dispositivo, cada una con su progreso y sus ajustes.
// Sin DOM: la lógica recibe el registro y devuelve uno nuevo, así se prueba con Node (tests/).
//
// Decisión: el primer perfil («p1») sigue usando las claves de siempre (idiomas-progreso-v2 / idiomas-ajustes).
// Así el progreso que ya existe pasa a ser suyo sin migrar nada ni arriesgar datos. Los demás añaden «@<id>».
// Cada perfil tiene un id estable que no depende del nombre: si algún día se sincroniza en la nube,
// ese id se puede asociar a una cuenta sin rehacer las claves.

export const REG_KEY = 'idiomas-perfiles';
export const FIRST = 'p1';
export const MAX_PROFILES = 8;
export const NAME_MAX = 24;
export const AVATARS = ['🦊', '🐼', '🐯', '🦉', '🐧', '🐨', '🐸', '🦄', '🐙', '🦋', '🌸', '🚀'];

export function keysFor(id) {
  const sfx = id === FIRST ? '' : `@${id}`;
  return { progress: `idiomas-progreso-v2${sfx}`, settings: `idiomas-ajustes${sfx}` };
}

const defaultRegistry = () => ({ active: FIRST, list: [{ id: FIRST, name: 'Yo', avatar: AVATARS[0], pin: null, created: null }] });

// Lee el registro y lo repara si está roto (sin lista, activo inexistente…): nunca se queda sin perfil.
export function loadRegistry(storage) {
  let reg = null;
  try { reg = JSON.parse(storage.getItem(REG_KEY)); } catch { /* corrupto: se rehace */ }
  if (!reg || !Array.isArray(reg.list) || !reg.list.length) return defaultRegistry();
  const list = reg.list.filter((p) => p && typeof p.id === 'string' && typeof p.name === 'string');
  if (!list.length) return defaultRegistry();
  const active = list.some((p) => p.id === reg.active) ? reg.active : list[0].id;
  return { active, list };
}
export function saveRegistry(storage, reg) {
  try { storage.setItem(REG_KEY, JSON.stringify(reg)); } catch { /* sin almacenamiento */ }
}

// Nombre: NFC (para que «José» escrito con tilde combinada y precompuesta sea el mismo), sin espacios de más.
export function cleanName(raw) {
  const name = String(raw ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
  if (!name) return { error: 'Escribe un nombre.' };
  if ([...name].length > NAME_MAX) return { error: `El nombre puede tener hasta ${NAME_MAX} caracteres.` };
  return { name };
}
const sameName = (a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' }) === 0;

// PIN opcional de 4 cifras. No es seguridad real (los datos siguen en el navegador sin cifrar):
// solo evita que otra persona del mismo dispositivo entre en tu perfil por error.
export const validPin = (pin) => pin === '' || pin == null || /^\d{4}$/.test(pin);
export function pinHash(id, pin) {
  let h = 0x811c9dc5;
  for (const c of `trio:${id}:${pin}`) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
export const checkPin = (profile, pin) => !profile.pin || profile.pin === pinHash(profile.id, String(pin ?? ''));

const nextId = (list) => `p${Math.max(0, ...list.map((p) => Number(p.id.slice(1)) || 0)) + 1}`;

// Devuelve { reg, id } o { error }.
export function createProfile(reg, { name, avatar, pin } = {}, now = new Date().toISOString()) {
  if (reg.list.length >= MAX_PROFILES) return { error: `Como mucho ${MAX_PROFILES} perfiles por dispositivo.` };
  const n = cleanName(name);
  if (n.error) return n;
  if (reg.list.some((p) => sameName(p.name, n.name))) return { error: 'Ya hay un perfil con ese nombre.' };
  if (!validPin(pin)) return { error: 'El PIN debe tener 4 cifras.' };
  const id = nextId(reg.list);
  const profile = { id, name: n.name, avatar: AVATARS.includes(avatar) ? avatar : AVATARS[reg.list.length % AVATARS.length], pin: pin ? pinHash(id, pin) : null, created: now };
  return { reg: { ...reg, list: [...reg.list, profile] }, id };
}

// changes: { name?, avatar?, pin? } — pin '' lo quita, pin '1234' lo pone, undefined lo deja igual.
export function updateProfile(reg, id, changes) {
  const cur = reg.list.find((p) => p.id === id);
  if (!cur) return { error: 'Ese perfil ya no existe.' };
  const next = { ...cur };
  if (changes.name !== undefined) {
    const n = cleanName(changes.name);
    if (n.error) return n;
    if (reg.list.some((p) => p.id !== id && sameName(p.name, n.name))) return { error: 'Ya hay un perfil con ese nombre.' };
    next.name = n.name;
  }
  if (changes.avatar !== undefined && AVATARS.includes(changes.avatar)) next.avatar = changes.avatar;
  if (changes.pin !== undefined) {
    if (!validPin(changes.pin)) return { error: 'El PIN debe tener 4 cifras.' };
    next.pin = changes.pin ? pinHash(id, changes.pin) : null;
  }
  return { reg: { ...reg, list: reg.list.map((p) => (p.id === id ? next : p)) } };
}

// Devuelve { reg, removeKeys } o { error }. Si se borra el perfil activo, pasa a estar activo el primero que quede.
export function deleteProfile(reg, id) {
  if (!reg.list.some((p) => p.id === id)) return { error: 'Ese perfil ya no existe.' };
  if (reg.list.length === 1) return { error: 'Tiene que quedar al menos un perfil.' };
  const list = reg.list.filter((p) => p.id !== id);
  const k = keysFor(id);
  const removeKeys = [k.progress, k.settings, ...(id === FIRST ? ['idiomas-progreso-v1'] : [])];
  return { reg: { active: reg.active === id ? list[0].id : reg.active, list }, removeKeys };
}

export function setActive(reg, id) {
  if (!reg.list.some((p) => p.id === id)) return { error: 'Ese perfil ya no existe.' };
  return { reg: { ...reg, active: id } };
}

// Al abrir la app hay que elegir perfil si hay varias personas o si el perfil activo tiene PIN.
export const needsPicker = (reg, unlockedId) => unlockedId !== reg.active && (reg.list.length > 1 || Boolean(reg.list.find((p) => p.id === reg.active)?.pin));

// Resumen para la lista de perfiles, leído del progreso guardado de cada uno (sin cargarlo en la app).
export function summary(progress, today, yesterday) {
  const p = progress || {};
  const items = Object.entries(p.items || {});
  return {
    xp: p.xp || 0,
    streak: p.lastDay === today || p.lastDay === yesterday ? p.streak || 0 : 0,
    words: items.filter(([k, v]) => v?.box > 0 && !/^\w+:[qsc]:/.test(k)).length,
    lastDay: p.lastDay || null,
  };
}
