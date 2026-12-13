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
    'SUMMARY:Practicar idiomas (coreano\\, chino\\, sueco)',
    'DESCRIPTION:Unos minutos al día: repasa lo pendiente y aprende algo nuevo.',
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Hora de practicar idiomas', 'TRIGGER:PT0M', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n');
}
