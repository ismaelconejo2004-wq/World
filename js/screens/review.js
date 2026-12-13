// Repaso espaciado. #review es un resumen: lo pendiente por idioma y las palabras que más fallas.
// #revgo-all / #revgo-ko empiezan la sesión (lo más urgente primero); #hard-all / #hard-ko practican las difíciles.
import * as store from '../store.js';
import { LANGS, ALL, BY_KEY } from '../content.js';
import { quiz, reviewQuestions, unitQuestions } from '../exercises.js';
import { view, esc, gl, word, rom, plural, setTheme, updateNav, shuffle } from '../ui.js';
import { home } from './home.js';

const SESSION = 15;
const prefixOf = (id) => (LANGS[id] ? `${id}:` : '');

export function review() {
  setTheme(null);
  updateNav('review');
  const due = store.dueKeys();
  const hard = store.hardKeys().filter((k) => BY_KEY[k]);
  if (!due.length && !hard.length) {
    view.innerHTML = `
      <header class="top"><h1>Repasar</h1></header>
      <div class="empty">
        <p class="empty-glyph" aria-hidden="true"><span class="glyph glyph-ko">한</span><span class="glyph glyph-zh">中</span><span class="glyph glyph-ja">あ</span><span class="glyph glyph-sv">Å</span></p>
        <p><b>No tienes nada pendiente.</b></p>
        <p class="muted">Cada palabra que aciertes en un ejercicio volverá aquí justo cuando estés a punto de olvidarla: al día siguiente, y luego a los 2, 4, 7 y 15 días. Las que solo has visto en tarjetas aún no cuentan.</p>
        <a class="btn" href="#inicio">Aprender palabras nuevas</a>
      </div>`;
    return;
  }
  const rows = ALL.map((l) => ({ l, due: store.dueKeys(`${l.id}:`).length, hard: store.hardKeys(`${l.id}:`).filter((k) => BY_KEY[k]).length }))
    .filter((r) => r.due || r.hard);
  view.innerHTML = `
    <header class="top"><h1>Repasar</h1></header>
    <section class="review-hero">
      <p><b>${due.length ? plural(due.length, 'repaso pendiente', 'repasos pendientes') : 'Nada vence hoy'}</b></p>
      <p class="muted">${due.length ? `Empiezas por lo más urgente: lo que lleva más días esperando y lo que más fallas. Sesiones de ${SESSION}.` : 'Puedes practicar tus palabras difíciles.'}</p>
      ${due.length ? '<a class="btn" href="#revgo-all">Empezar repaso</a>' : ''}
    </section>
    <ul class="review-langs">
      ${rows.map(({ l, due: d, hard: h }) => `<li>
        <span class="${gl(l)} rl-glyph" aria-hidden="true">${l.glyph}</span>
        <span class="rl-name"><b>${l.name}</b><br><span class="muted">${d} pendientes · ${h} difíciles</span></span>
        ${d ? `<a class="btn btn-small" href="#revgo-${l.id}">Repasar</a>` : ''}
        ${h ? `<a class="btn btn-small btn-ghost" href="#hard-${l.id}">Difíciles</a>` : ''}
      </li>`).join('')}
    </ul>
    ${hard.length ? `<section class="hard-list">
      <h2>Las que más te cuestan</h2>
      <ol>${hard.slice(0, 8).map((k) => {
        const { lang, item } = BY_KEY[k];
        const it = store.getItem(k);
        return `<li>${word(lang, item.t, item.r)} ${rom(lang, item.r)} <span class="muted">${esc(item.es)}</span> <span class="tag">✗ ${it.lapses}</span></li>`;
      }).join('')}</ol>
      <a class="btn btn-ghost" href="#hard-all">Practicar las difíciles</a>
    </section>` : ''}`;
}

// Las más urgentes, y dentro de esas, en orden variado para no memorizar la secuencia.
export function reviewRun(id) {
  const due = shuffle(store.dueKeys(prefixOf(id)).slice(0, SESSION));
  if (!due.length) { location.hash = '#review'; return; }
  quiz(reviewQuestions(due), { back: '#review', backLabel: 'Seguir repasando' });
}

export function hardRun(id) {
  const keys = shuffle(store.hardKeys(prefixOf(id)).filter((k) => BY_KEY[k]).slice(0, 10));
  if (!keys.length) { location.hash = '#review'; return; }
  quiz(reviewQuestions(keys), { back: '#review', backLabel: 'Volver al repaso' });
}

export function unitQuiz(id, u) {
  const lang = LANGS[id];
  const unit = lang?.units[u];
  if (!unit) return home();
  store.setSetting('last', { lang: id, unit: u });
  quiz(unitQuestions(lang, unit), { back: `#unit-${id}-${u}`, backLabel: 'Volver a la unidad' });
}
