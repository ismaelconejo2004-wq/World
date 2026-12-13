// Prioridad del repaso espaciado. Sin DOM ni localStorage: se prueba con Node (tests/).
//
// Por qué una prioridad y no un orden al azar: cuando hay más repasos pendientes que hueco en la sesión (15),
// conviene empezar por lo que más se está olvidando. Pesan tres cosas:
//  - los días de retraso (cuanto más vencida, más probable que se haya olvidado),
//  - los fallos acumulados (lapsos: las palabras «difíciles» de cada alumno),
//  - la caja baja (una palabra recién aprendida es más frágil que una de 15 días).
export const DAY = 86400000;
export const INTERVALS = [0, 1, 2, 4, 7, 15];
export const MAX_BOX = INTERVALS.length - 1;
export const HARD_LAPSES = 2; // fallos para considerar difícil una palabra

export function priority(it, now = Date.now()) {
  if (!it || it.due == null) return -Infinity;
  const overdue = Math.max(0, (now - it.due) / DAY);
  return Math.min(overdue, 30) + (it.lapses || 0) * 1.5 + (MAX_BOX - (it.box || 0)) * 0.5;
}

// Claves vencidas ordenadas de más a menos urgente.
export function dueSorted(items, prefix = '', now = Date.now()) {
  return Object.entries(items)
    .filter(([k, v]) => k.startsWith(prefix) && v.due != null && v.due <= now)
    .sort(([ka, a], [kb, b]) => priority(b, now) - priority(a, now) || ka.localeCompare(kb))
    .map(([k]) => k);
}

// Palabras difíciles: falladas varias veces y aún sin afianzar (caja ≤ 2), vencidas o no.
export function hardSorted(items, prefix = '') {
  return Object.entries(items)
    .filter(([k, v]) => k.startsWith(prefix) && (v.lapses || 0) >= HARD_LAPSES && (v.box || 0) <= 2)
    .sort(([ka, a], [kb, b]) => (b.lapses || 0) - (a.lapses || 0) || (a.box || 0) - (b.box || 0) || ka.localeCompare(kb))
    .map(([k]) => k);
}

// Nuevo estado de una palabra tras responder. `day` es la fecha local AAAA-MM-DD.
export function step(it, correct, now = Date.now(), day = '') {
  const next = { box: 0, due: null, first: day, ...it };
  if (correct) {
    next.box = Math.min((next.box || 0) + 1, MAX_BOX);
    next.learned ||= day;
  } else {
    next.box = 0;
    next.lapses = (next.lapses || 0) + 1;
  }
  next.due = now + INTERVALS[next.box] * DAY;
  return next;
}
