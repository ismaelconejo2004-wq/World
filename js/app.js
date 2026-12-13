// Trío: enrutador. Cada pantalla vive en js/screens/.
import * as voice from './speech.js';
import * as store from './store.js';
import { syncReminder } from './reminder.js';
import { view, setKeys, hasKeys, applyTheme } from './ui.js';
import { home } from './screens/home.js';
import { langPage } from './screens/path.js';
import { unitPage } from './screens/unit.js';
import { learn } from './screens/learn.js';
import { review, reviewRun, hardRun, unitQuiz } from './screens/review.js';
import { writePage, tracePage, drillPage, dailyTrace } from './screens/writing.js';
import { speakPage, dailySpeak } from './screens/speak.js';
import { retosPage, wordlePage, frasePage, relojPage } from './screens/challenges.js';
import { dialogPage, gapsPage } from './screens/dialog.js';
import { culturePage, topicPage, cultureQuiz, cultureMixQuiz } from './screens/culture.js';
import { progress } from './screens/progress.js';
import { profilePage, pickerPage, locked } from './screens/profile.js';
import { examPage, examRun } from './screens/exam.js';
import { settings } from './screens/settings.js';
import { grammarPage, grammarQuiz, vocabPage, readingList, readingPage, readingQuiz, listenPage, hearQuiz, extraVocabPage, extraQuiz } from './screens/study.js';

// Rutas: #lang-ko, #unit-ko-2, #learn-ko-2, #quiz-ko-2, #dialog-ko-1, #gaps-ko-1, #review, #progress, #ajustes
// Exámenes MCER: #exam-ko-A1 (portada), #examgo-ko-A1 (la prueba)
// Repaso: #review (resumen), #revgo-all / #revgo-ko (sesión), #hard-all / #hard-ko (palabras difíciles)
// Escritura (zh, ja): #write-ja, #wtrace-ja-3042, #wdrill-ja, #wdaily-ja · Hablar: #speak-ko, #speak-ko-12, #sdaily-ko
// Retos diarios: #retos-ko, #wordle-ko, #frase-ko, #reloj-ko
// Cultura: #cult-ko (temas), #ctema-ko-mesa (un tema), #cquiz-ko-mesa (sus preguntas), #cmix-ko (repaso mezclado)
// Perfil: #perfil (al abrir, «¿Quién estudia hoy?» si hay varios perfiles o PIN)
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
  revgo: (p) => reviewRun(p[1]),
  hard: (p) => hardRun(p[1]),
  write: (p) => writePage(p[1]),
  wtrace: (p) => tracePage(p[1], p[2]),
  wdrill: (p) => drillPage(p[1]),
  wdaily: (p) => dailyTrace(p[1]),
  speak: (p) => speakPage(p[1], p[2]),
  sdaily: (p) => dailySpeak(p[1]),
  retos: (p) => retosPage(p[1]),
  wordle: (p) => wordlePage(p[1]),
  frase: (p) => frasePage(p[1]),
  reloj: (p) => relojPage(p[1]),
  cult: (p) => culturePage(p[1]),
  ctema: (p) => topicPage(p[1], p[2]),
  cquiz: (p) => cultureQuiz(p[1], p[2]),
  cmix: (p) => cultureMixQuiz(p[1]),
  progress,
  perfil: profilePage,
  ajustes: settings,
};

function route() {
  setKeys(null);
  voice.stop();
  document.querySelectorAll('.confetti, dialog').forEach((c) => c.remove());
  // Con varios perfiles (o PIN), nada se muestra hasta elegir quién estudia.
  if (locked()) { pickerPage(route); return; }
  const p = location.hash.slice(1).split('-');
  (ROUTES[p[0]] || home)(p);
  const { todayWords } = store.stats();
  syncReminder({ on: store.getSetting('notify', false), at: store.getSetting('remindAt', '19:00'), done: todayWords >= store.dailyWords(), day: store.today() });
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
  // La recarga al llegar una versión nueva está en index.html: tiene que funcionar aunque este fichero sea viejo.
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
}
