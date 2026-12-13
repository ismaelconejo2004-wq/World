// Recordatorio diario como evento de calendario (.ics) que se repite cada día y avisa a su hora.
const pad = (n) => String(n).padStart(2, '0');
const stamp = (d) => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;

export function reminderIcs(time = '19:00', now = new Date()) {
  const [h, m] = (/^\d{1,2}:\d{2}$/.test(time) ? time : '19:00').split(':').map(Number);
  const start = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}T${pad(h)}${pad(m)}00`;
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Trio//Recordatorio//ES', 'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:recordatorio-${now.getTime()}@trio`,
    `DTSTAMP:${stamp(now)}`,
    `DTSTART:${start}`,
    'DURATION:PT15M',
    'RRULE:FREQ=DAILY',
    'SUMMARY:Practicar idiomas (coreano\\, chino\\, japonés y sueco)',
    'DESCRIPTION:Unos minutos al día: repasa lo pendiente y aprende algo nuevo.',
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Hora de practicar idiomas', 'TRIGGER:PT0M', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n');
}

// ---------- avisos del navegador ----------
// Sin servidor no hay notificaciones push. Se usan dos vías:
//  1) con la app abierta (o en segundo plano), un temporizador avisa a la hora elegida si aún no has cumplido la meta;
//  2) con la app instalada en Chrome/Android, la sincronización periódica despierta al service worker de vez en
//     cuando, y este avisa si ya pasó la hora y hoy no has practicado (lee el estado guardado en la caché).
// El .ics de arriba sigue siendo la vía más fiable en iPhone.
const CACHE = 'trio-recordatorio';
let timer = null;

export const notifySupported = () => typeof window !== 'undefined' && 'Notification' in window;

export async function enableNotifications() {
  if (!notifySupported()) return 'unsupported';
  const perm = await Notification.requestPermission();
  if (perm === 'granted') {
    try {
      const reg = await navigator.serviceWorker?.ready;
      await reg?.periodicSync?.register('recordatorio', { minInterval: 6 * 3600 * 1000 });
    } catch { /* sin sincronización periódica: queda el aviso con la app abierta */ }
  }
  return perm;
}

// Guarda lo que el service worker necesita y programa el aviso de hoy. info = { on, at, done, day }
export function syncReminder(info) {
  if (typeof caches !== 'undefined') caches.open(CACHE).then((c) => c.put('estado.json', new Response(JSON.stringify(info)))).catch(() => {});
  clearTimeout(timer);
  if (!info.on || info.done || !notifySupported() || Notification.permission !== 'granted') return;
  const [h, m] = info.at.split(':').map(Number);
  const when = new Date();
  when.setHours(h, m, 0, 0);
  const ms = when - Date.now();
  if (ms < 0) return;
  timer = setTimeout(() => show(), ms);
}

async function show() {
  const opts = { body: 'Unos minutos al día: repasa lo pendiente y haz los retos de hoy.', icon: 'icon.svg', tag: 'recordatorio' };
  try {
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg) await reg.showNotification('Hora de practicar idiomas', opts);
    else new Notification('Hora de practicar idiomas', opts);
  } catch { /* el navegador no deja mostrarla */ }
}
