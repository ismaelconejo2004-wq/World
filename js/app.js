// Trío: enrutador. Cada pantalla vive en js/screens/.
import * as voice from './speech.js';
import { view, setKeys, hasKeys, applyTheme } from './ui.js';
import { home } from './screens/home.js';
import { langPage } from './screens/path.js';
import { unitPage } from './screens/unit.js';
import { learn } from './screens/learn.js';
import { review, unitQuiz } from './screens/review.js';
import { dialogPage, gapsPage } from './screens/dialog.js';
import { progress } from './screens/progress.js';
import { settings } from './screens/settings.js';

// Rutas: #lang-ko, #unit-ko-2, #learn-ko-2, #quiz-ko-2, #dialog-ko-1, #gaps-ko-1, #review, #progress, #ajustes
const ROUTES = {
  lang: (p) => langPage(p[1]),
  unit: (p) => unitPage(p[1], +p[2]),
  learn: (p) => learn(p[1], +p[2]),
  quiz: (p) => unitQuiz(p[1], +p[2]),
  dialog: (p) => dialogPage(p[1], +p[2]),
  gaps: (p) => gapsPage(p[1], +p[2]),
  review,
  progress,
  ajustes: settings,
};

function route() {
  setKeys(null);
  voice.stop();
  document.querySelectorAll('.confetti, dialog').forEach((c) => c.remove());
  const p = location.hash.slice(1).split('-');
  (ROUTES[p[0]] || home)(p);
  window.scrollTo(0, 0);
  const h = view.querySelector('h1');
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}

applyTheme();
window.addEventListener('hashchange', route);
// Las voces cargan de forma asíncrona: repinta una vez cuando lleguen (solo fuera de una sesión).
let repainted = false;
voice.onVoicesChanged(() => { if (!repainted && !hasKeys()) { repainted = true; route(); } });
route();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
