// Caché sencilla para usar la app sin conexión (la voz depende del sistema).
const CACHE = 'trio-v15';
const FILES = [
  './', 'index.html', 'css/styles.css', 'icon.svg', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'audio/manifest.json',
  'js/app.js', 'js/store.js', 'js/speech.js', 'js/scenes.js', 'js/migrate-v1.js',
  'js/content.js', 'js/ui.js', 'js/reminder.js', 'js/srs.js', 'js/profiles.js', 'js/wordle.js', 'js/pitch.js', 'js/charts.js', 'js/report.js', 'js/pronunciation.js', 'js/themes.js', 'js/install.js', 'js/exercises.js', 'js/hangul.js', 'js/tones.js', 'js/hanzi.js', 'js/kana.js',
  'js/screens/home.js', 'js/screens/path.js', 'js/screens/unit.js', 'js/screens/learn.js',
  'js/screens/dialog.js', 'js/screens/review.js', 'js/screens/progress.js', 'js/screens/settings.js', 'js/screens/study.js', 'js/screens/exam.js',
  'js/screens/writing.js', 'js/screens/speak.js', 'js/screens/challenges.js', 'js/screens/culture.js', 'js/screens/profile.js',
  'js/data/ko.js', 'js/data/zh.js', 'js/data/sv.js', 'js/data/zh-extra.js', 'js/data/ko-more.js', 'js/data/zh-more.js', 'js/data/sv-more.js', 'js/data/ja.js',
  'js/data/ko-culture.js', 'js/data/zh-culture.js', 'js/data/ja-culture.js', 'js/data/sv-culture.js',
  'img/banners/ko.jpg', 'img/banners/zh.jpg', 'img/banners/ja.jpg', 'img/banners/sv.jpg',
  'vendor/hanzi-writer/hanzi-writer.esm.js', 'vendor/hanzi-data/chars.js', 'vendor/ja-data/chars.js', 'vendor/ja-data/p30.json',
];

self.addEventListener('install', (e) => {
  // cache: 'reload' salta la caché HTTP del navegador: si no, la copia sin conexión podía guardar ficheros viejos.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE && k !== REMINDER).map((k) => caches.delete(k)))));
  self.clients.claim();
});

// Red primero (para recibir cambios), caché si no hay conexión.
// Los ficheros propios se piden con cache: 'no-cache' (revalidar): sin eso, tras una actualización el navegador
// podía mezclar el index.html nuevo con módulos JS viejos de su caché HTTP (p. ej. la pestaña Perfil sin su ruta).
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const own = new URL(e.request.url).origin === location.origin && e.request.mode !== 'navigate';
  e.respondWith(
    fetch(own ? new Request(e.request, { cache: 'no-cache' }) : e.request)
      .then((res) => {
        if (res.ok && new URL(e.request.url).origin === location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request)),
  );
});

// Recordatorio diario (Chrome/Android con la app instalada): la página guarda en la caché la hora y si ya
// cumpliste la meta de hoy (js/reminder.js); aquí se avisa una vez al día si ya pasó la hora y no la cumpliste.
const REMINDER = 'trio-recordatorio';
const localDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
async function maybeRemind() {
  const c = await caches.open(REMINDER);
  const info = await (await c.match('estado.json'))?.json().catch(() => null);
  if (!info?.on) return;
  const now = new Date();
  const today = localDay(now);
  const shown = await (await c.match('avisado.json'))?.json().catch(() => null);
  const [h, m] = String(info.at || '19:00').split(':').map(Number);
  if (shown === today || (info.day === today && info.done) || now.getHours() * 60 + now.getMinutes() < h * 60 + m) return;
  await c.put('avisado.json', new Response(JSON.stringify(today)));
  await self.registration.showNotification('Hora de practicar idiomas', { body: 'Unos minutos al día: repasa lo pendiente y haz los retos de hoy.', icon: 'icons/icon-192.png', tag: 'recordatorio' });
}
self.addEventListener('periodicsync', (e) => { if (e.tag === 'recordatorio') e.waitUntil(maybeRemind()); });
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((list) => (list[0] ? list[0].focus() : self.clients.openWindow('./'))));
});
