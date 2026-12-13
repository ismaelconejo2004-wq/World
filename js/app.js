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
import { examPage, examRun } from './screens/exam.js';
import { settings } from './screens/settings.js';
import { grammarPage, grammarQuiz, vocabPage, readingList, readingPage, readingQuiz, listenPage, hearQuiz, extraVocabPage, extraQuiz } from './screens/study.js';

// Rutas: #lang-ko, #unit-ko-2, #learn-ko-2, #quiz-ko-2, #dialog-ko-1, #gaps-ko-1, #review, #progress, #ajustes
// Exámenes MCER: #exam-ko-A1 (portada), #examgo-ko-A1 (la prueba)
// Estudio: #gram-ko, #gquiz-ko-1, #vocab-ko, #xvocab-zh, #xquiz-zh-3, #read-ko, #text-ko-0, #rquiz-ko-0, #listen-ko, #hear-ko-1
const ROUTES = {
  lang: (p) => langPage(p[1]),
  unit: (p) => unitPage(p[1], +p[2]),
  learn: (p) => learn(p[1], +p[2]),
  quiz: (p) => unitQuiz(p[1], +p[2]),
  dialog: (p) => dialogPage(p[1], +p[2]),
  gaps: (p) => gapsPage(p[1], +p[2]),
  gram: (p) => grammarPage(p[1]),
  gquiz: (p) => grammarQuiz(p[1], +p[2]),
  vocab: (p) => vocabPage(p[1]),
  xvocab: (p) => extraVocabPage(p[1]),
  xquiz: (p) => extraQuiz(p[1], +p[2]),
  read: (p) => readingList(p[1]),
  text: (p) => readingPage(p[1], +p[2]),
  rquiz: (p) => readingQuiz(p[1], +p[2]),
  listen: (p) => listenPage(p[1]),
  hear: (p) => hearQuiz(p[1], +p[2]),
  exam: (p) => examPage(p[1], p[2]),
  examgo: (p) => examRun(p[1], p[2]),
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
