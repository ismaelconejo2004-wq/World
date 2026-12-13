// Cultura de cada idioma: temas cortos (costumbres, fiestas, etiqueta, comida, historia) con palabras
// clave y preguntas de comprensión. Las preguntas falladas vuelven en el repaso.
import * as store from '../store.js';
import * as voice from '../speech.js';
import { LANGS, cultureTopic, wordByText } from '../content.js';
import { quiz, cultureQuestions, cultureMix } from '../exercises.js';
import { view, esc, word, rom, speakerBtn, setTheme, updateNav, toneLegend, plural } from '../ui.js';
import { reportButton, wireReport } from '../report.js';
import { page } from './study.js';
import { home } from './home.js';

export const topicRead = (lang, tp) => store.getSetting(`cultread:${lang.id}-${tp.id}`, false);
export const topicScore = (lang, tp) => store.getSetting(`cult:${lang.id}-${tp.id}`, 0);

// Lista de temas, agrupados por categoría en el orden en que aparecen.
export function culturePage(id) {
  const lang = page(id, 'cult', 'Cultura', 'Costumbres, fiestas, etiqueta y comida para entender cómo se usa el idioma. Cada tema trae palabras clave y unas preguntas.');
  if (!lang) return home();
  const topics = lang.culture;
  const read = topics.filter((tp) => topicRead(lang, tp));
  const cats = [...new Set(topics.map((tp) => tp.cat))];
  view.querySelector('.study-body').innerHTML = `
    <div class="culture-summary">
      <p><b>${read.length} de ${topics.length}</b> <span class="muted">temas leídos</span></p>
      ${read.length ? `<a class="btn btn-small" href="#cmix-${id}">Repasar lo leído</a>` : ''}
    </div>
    ${cats.map((cat) => `<section class="culture-cat">
      <h2>${esc(cat)}</h2>
      <ul class="read-list">
        ${topics.filter((tp) => tp.cat === cat).map((tp) => {
          const score = topicScore(lang, tp);
          return `<li><a class="read-item" href="#ctema-${id}-${tp.id}">
            <span class="read-icon" aria-hidden="true">${tp.icon}</span>
            <span><b>${esc(tp.title)}</b><br><span class="muted">${plural(tp.words.length, 'palabra clave', 'palabras clave')}</span></span>
            <span class="read-score">${score ? `${Math.round(score * 100)}%` : topicRead(lang, tp) ? '<span aria-label="Leído">✓</span>' : ''}</span>
          </a></li>`;
        }).join('')}
      </ul>
    </section>`).join('')}`;
}

export function topicPage(id, tid) {
  const lang = LANGS[id];
  const tp = lang && cultureTopic(lang, tid);
  if (!tp) return home();
  setTheme(lang);
  updateNav('home');
  store.setSetting(`cultread:${id}-${tid}`, true);
  const next = lang.culture[(tp.idx + 1) % lang.culture.length];
  view.innerHTML = `
    <header class="sub-head">
      <a class="back" href="#cult-${id}" aria-label="Volver a cultura">‹</a>
      <div><p class="muted">${lang.name}, cultura · ${esc(tp.cat)}</p><h1><span aria-hidden="true">${tp.icon}</span> ${esc(tp.title)}</h1></div>
    </header>
    <article class="culture-text">${tp.text.map((p) => `<p>${esc(p)}</p>`).join('')}</article>
    <section class="culture-words">
      <h2>Palabras clave</h2>
      ${toneLegend(lang)}
      <ul class="vocab-list">
        ${tp.words.map((w, k) => `<li class="culture-word">
          <span class="vocab-word">${word(lang, w.t, w.r, '', w.kana)} ${rom(lang, w.r)}</span>
          <span class="vocab-es">${esc(w.es)}${wordByText(lang, w.t) ? ' <span class="tag tag-ok">En el curso</span>' : ''}${w.note ? `<br><span class="culture-note">${esc(w.note)}</span>` : ''}</span>
          ${speakerBtn(lang, w.t).replace('data-speak', `data-cw="${k}"`)}
        </li>`).join('')}
      </ul>
    </section>
    <aside class="culture-tip"><b>💡 Consejo</b><p>${esc(tp.tip)}</p></aside>
    ${reportButton(`${lang.name}, cultura, «${tp.title}»`)}
    <div class="actions sticky">
      <a class="btn btn-ghost" href="#ctema-${id}-${next.id}">Siguiente tema</a>
      <a class="btn" href="#cquiz-${id}-${tp.id}">Preguntas (${tp.quiz.length})</a>
    </div>`;
  wireReport(view);
  view.querySelectorAll('[data-cw]').forEach((b) => b.addEventListener('click', () => voice.speak(tp.words[b.dataset.cw].t, lang.voice)));
}

export function cultureQuiz(id, tid) {
  const lang = LANGS[id];
  const tp = lang && cultureTopic(lang, tid);
  if (!tp) return home();
  quiz(cultureQuestions(lang, tp), {
    back: `#ctema-${id}-${tid}`, backLabel: 'Volver al tema',
    onEnd: (right, n) => store.setSetting(`cult:${id}-${tid}`, Math.max(topicScore(lang, tp), right / n)),
  });
}

// Preguntas mezcladas de los temas ya leídos (o de todos, si aún no has leído ninguno).
export function cultureMixQuiz(id) {
  const lang = LANGS[id];
  if (!lang?.culture.length) return home();
  const read = lang.culture.filter((tp) => topicRead(lang, tp));
  quiz(cultureMix(lang, read.length ? read : lang.culture), { back: `#cult-${id}`, backLabel: 'Volver a cultura' });
}
