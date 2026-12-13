// Caché sencilla para usar la app sin conexión (la voz depende del sistema).
const CACHE = 'trio-v8';
const FILES = [
  './', 'index.html', 'css/styles.css', 'icon.svg', 'manifest.webmanifest', 'audio/manifest.json',
  'js/app.js', 'js/store.js', 'js/speech.js', 'js/scenes.js', 'js/migrate-v1.js',
  'js/content.js', 'js/ui.js', 'js/reminder.js', 'js/report.js', 'js/pronunciation.js', 'js/exercises.js', 'js/hangul.js', 'js/tones.js', 'js/hanzi.js', 'js/kana.js',
  'js/screens/home.js', 'js/screens/path.js', 'js/screens/unit.js', 'js/screens/learn.js',
  'js/screens/dialog.js', 'js/screens/review.js', 'js/screens/progress.js', 'js/screens/settings.js', 'js/screens/study.js', 'js/screens/exam.js',
  'js/data/ko.js', 'js/data/zh.js', 'js/data/sv.js', 'js/data/zh-extra.js', 'js/data/ko-more.js', 'js/data/zh-more.js', 'js/data/sv-more.js', 'js/data/ja.js',
  'img/banners/ko.jpg', 'img/banners/zh.jpg', 'img/banners/ja.jpg', 'img/banners/sv.jpg',
  'vendor/hanzi-writer/hanzi-writer.esm.js', 'vendor/hanzi-data/chars.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

// Red primero (para recibir cambios), caché si no hay conexión.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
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
