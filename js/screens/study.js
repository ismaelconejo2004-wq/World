// Secciones de estudio de cada idioma: gramática, vocabulario, lectura y escucha (la cultura está en culture.js).
import * as store from '../store.js';
import * as voice from '../speech.js';
import { LANGS, EXTRA, levelUnits, unlocked, readingOpen, levelTag } from '../content.js';
import { quiz, readingQuestions, hearQuestions, choiceQuestion } from '../exercises.js';
import { view, esc, shuffle, word, rom, unitIcon, speakerBtn, say, setTheme, updateNav, toneLegend, plural } from '../ui.js';
import { noteExamples, exampleSpeech } from './unit.js';
import { home } from './home.js';
import { GUIDE } from '../pronunciation.js';
import { reportButton, wireReport } from '../report.js';

// Escritura solo donde hay trazos que aprender (chino y japonés).
const TABS = [
  ['lang', '🗺️', 'Ruta'],
  ['retos', '🎯', 'Retos'],
  ['gram', '📘', 'Gramática'],
  ['vocab', '🔤', 'Palabras'],
  ['write', '✍️', 'Escritura', ['zh', 'ja']],
  ['read', '📖', 'Lectura'],
  ['listen', '🎧', 'Escucha'],
  ['speak', '🎙️', 'Hablar'],
  ['cult', '🏮', 'Cultura'],
];

// Barra de secciones, también en la página del camino.
export const studyTabs = (lang, active) => `<nav class="study-tabs" aria-label="Secciones de ${lang.name.toLowerCase()}">
  ${TABS.filter(([, , , only]) => !only || only.includes(lang.id)).map(([r, icon, label]) => `<a href="#${r}-${lang.id}" ${r === active ? 'aria-current="page"' : ''}><span aria-hidden="true">${icon}</span>${label}</a>`).join('')}
</nav>`;

// Guía plegable: cómo leer la pronunciación de la app.
function pronGuide(lang) {
  const g = GUIDE[lang.id];
  if (!g) return '';
  return `<details class="pron-guide" ${store.getSetting(`pron:${lang.id}`, false) ? 'open' : ''}>
    <summary>🗣️ Cómo leer la pronunciación</summary>
    <p>${esc(g.intro)}</p>
    <table class="pron-table">
      <thead><tr><th scope="col">Ves</th><th scope="col">Suena</th><th scope="col">Ejemplo</th></tr></thead>
      <tbody>${g.rows.map(([sym, how, t, r, es], k) => `<tr>
        <th scope="row">${esc(sym)}</th>
        <td>${esc(how)}</td>
        <td><span class="pron-ex">${word(lang, t, r)} ${rom(lang, r)} <span class="muted">${esc(es)}</span></span>${speakerBtn(lang, t).replace('data-speak', `data-pron="${k}"`)}</td>
      </tr>`).join('')}</tbody>
    </table>
  </details>`;
}
function wirePron(lang) {
  const d = view.querySelector('.pron-guide');
  if (!d) return;
  d.addEventListener('toggle', () => store.setSetting(`pron:${lang.id}`, d.open));
  d.querySelectorAll('[data-pron]').forEach((b) => b.addEventListener('click', () => voice.speak(GUIDE[lang.id].rows[b.dataset.pron][2], lang.voice)));
}

export function page(id, active, title, sub) {
  const lang = LANGS[id];
  if (!lang) return null;
  setTheme(lang);
  updateNav('home');
  view.innerHTML = `
    <header class="sub-head">
      <a class="back" href="#lang-${id}" aria-label="Volver a ${lang.name}">‹</a>
      <div><p class="muted">${lang.name}</p><h1>${title}</h1></div>
    </header>
    ${studyTabs(lang, active)}
    ${sub ? `<p class="hint">${sub}</p>` : ''}
    <div class="study-body"></div>`;
  return lang;
}

// ---------- gramática: todas las explicaciones, por nivel ----------
export function grammarPage(id) {
  const lang = page(id, 'gram', 'Gramática', 'Todas las explicaciones del curso, ordenadas por nivel (A1, A2…) y tema. Toca un ejemplo para oírlo.');
  if (!lang) return home();
  const body = view.querySelector('.study-body');
  body.innerHTML = `${pronGuide(lang)}${toneLegend(lang)}${lang.levels.map((lv, li) => {
    const units = levelUnits(lang, li).filter((u) => u.note);
    if (!units.length) return '';
    const sents = levelUnits(lang, li).reduce((n, u) => n + u.sents.length, 0);
    return `<section class="gram-level">
      <h2><span class="level-num">${levelTag(lang, li)}</span> ${esc(lv.title)}</h2>
      ${units.map((u) => `<article class="gram-card" data-u="${u.idx}">
        <header>${unitIcon(lang, u)}<h3>${esc(u.title)}</h3>${unlocked(lang, u.idx) ? '' : '<span class="tag">🔒 más adelante</span>'}</header>
        <p>${esc(u.note.text)}</p>
        ${noteExamples(lang, u.note.ex, true)}
        <a class="link" href="#unit-${id}-${u.idx}">Ver la unidad ›</a>
      </article>`).join('')}
      ${sents ? `<a class="btn btn-small btn-ghost" href="#gquiz-${id}-${li}">Practicar las frases del tema ${li + 1}</a>` : ''}
    </section>`;
  }).join('')}`;
  wirePron(lang);
  body.querySelectorAll('.gram-card').forEach((card) => {
    const u = lang.units[card.dataset.u];
    card.querySelectorAll('[data-ex]').forEach((b) => b.addEventListener('click', () => voice.speak(exampleSpeech(u.note.ex[b.dataset.ex][0]), lang.voice)));
  });
}

export function grammarQuiz(id, li) {
  const lang = LANGS[id];
  if (!lang?.levels[li]) return home();
  const sents = shuffle(levelUnits(lang, li).flatMap((u) => u.sents)).slice(0, 8);
  quiz(sents.map((s) => ({ kind: 'build', lang, s })), { back: `#gram-${id}`, backLabel: 'Volver a gramática' });
}

// ---------- vocabulario: lista completa con buscador ----------
// Sin acentos ni mayúsculas; el hangul y los caracteres chinos se dejan (NFD es igual en ambos lados).
const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function vocabPage(id) {
  const lang = page(id, 'vocab', 'Vocabulario');
  if (!lang) return home();
  const total = lang.units.reduce((n, u) => n + u.items.length, 0);
  const body = view.querySelector('.study-body');
  const filter = store.getSetting('vocabFilter', 'all');
  body.innerHTML = `
    <div class="vocab-tools">
      <label class="sr-only" for="vq">Buscar</label>
      <input id="vq" class="type-input search" type="search" placeholder="Buscar en ${lang.name.toLowerCase()} o en español" autocomplete="off" spellcheck="false">
      <fieldset class="seg"><legend class="sr-only">Mostrar</legend>
        ${[['all', 'Todas'], ['known', 'Aprendidas'], ['new', 'Nuevas']].map(([v, l]) => `<label><input type="radio" name="vf" value="${v}" ${v === filter ? 'checked' : ''}> ${l}</label>`).join('')}
      </fieldset>
      <p class="muted vocab-count" aria-live="polite"></p>
    </div>
    ${EXTRA[lang.id]?.length ? `<a class="read-item extra-link" href="#xvocab-${id}">
      <span class="read-icon" aria-hidden="true">📚</span>
      <span><b>Vocabulario ampliado</b><br><span class="muted">${plural(EXTRA[lang.id].reduce((n, u) => n + u.items.length, 0), 'palabra', 'palabras')} más del glosario de <i>学中文，做翻译</i>, por lecciones</span></span>
      <span class="read-score">›</span>
    </a>` : ''}
    ${toneLegend(lang)}
    ${lang.levels.map((lv, li) => `<section class="vocab-level" data-li="${li}">
      <h2><span class="level-num">${levelTag(lang, li)}</span> ${esc(lv.title)}</h2>
      ${levelUnits(lang, li).map((u) => `<div class="vocab-unit">
        <h3>${unitIcon(lang, u)} ${esc(u.title)}</h3>
        <ul class="vocab-list">
          ${u.items.map((it, i) => {
            const box = store.getItem(it.key)?.box || 0;
            return `<li data-u="${u.idx}" data-i="${i}" data-box="${box}" data-q="${esc(norm(`${it.t} ${it.r} ${it.es}`))}">
              <span class="vocab-word">${it.p && !it.p.startsWith('#') ? `<span class="vocab-pic" aria-hidden="true">${it.p}</span>` : ''}${word(lang, it.t, it.r)} ${rom(lang, it.r)}</span>
              <span class="vocab-es">${esc(it.es)}</span>
              <span class="vocab-box ${box ? 'on' : ''}" title="Memoria ${box} de ${store.MAX_BOX}">${box ? '✓' : ''}</span>
              ${speakerBtn(lang, it.say || it.t)}
            </li>`;
          }).join('')}
        </ul>
      </div>`).join('')}
    </section>`).join('')}`;
  const rows = [...body.querySelectorAll('.vocab-list li')];
  const input = body.querySelector('#vq');
  const count = body.querySelector('.vocab-count');
  const apply = () => {
    const q = norm(input.value).trim();
    const f = body.querySelector('[name=vf]:checked').value;
    let shown = 0;
    rows.forEach((li) => {
      const known = +li.dataset.box > 0;
      const ok = (!q || li.dataset.q.includes(q)) && (f === 'all' || (f === 'known') === known);
      li.hidden = !ok;
      if (ok) shown++;
    });
    body.querySelectorAll('.vocab-unit').forEach((u) => { u.hidden = ![...u.querySelectorAll('li')].some((li) => !li.hidden); });
    body.querySelectorAll('.vocab-level').forEach((s) => { s.hidden = ![...s.querySelectorAll('.vocab-unit')].some((u) => !u.hidden); });
    count.textContent = `${shown} de ${plural(total, 'palabra', 'palabras')}`;
  };
  input.addEventListener('input', apply);
  body.querySelectorAll('[name=vf]').forEach((r) => r.addEventListener('change', () => { store.setSetting('vocabFilter', r.value); apply(); }));
  rows.forEach((li) => li.querySelector('[data-speak]').addEventListener('click', () => say(lang, lang.units[li.dataset.u].items[li.dataset.i])));
  apply();
}

// ---------- vocabulario ampliado (glosario), por lecciones ----------
export function extraVocabPage(id) {
  const units = EXTRA[id];
  if (!units?.length) return home();
  const lang = page(id, 'vocab', 'Vocabulario ampliado', 'Palabras del glosario de <i>学中文，做翻译</i> (UAB), por lecciones. Lo que practiques entra en tus repasos.');
  const body = view.querySelector('.study-body');
  const total = units.reduce((n, u) => n + u.items.length, 0);
  body.innerHTML = `
    <a class="link" href="#vocab-${id}">‹ Vocabulario del curso</a>
    <div class="vocab-tools">
      <label class="sr-only" for="vq">Buscar</label>
      <input id="vq" class="type-input search" type="search" placeholder="Buscar en chino, pinyin o español" autocomplete="off" spellcheck="false">
      <p class="muted vocab-count" aria-live="polite"></p>
    </div>
    ${toneLegend(lang)}
    ${units.map((u, ui) => {
      const learned = u.items.filter((it) => store.getItem(it.key)?.box > 0).length;
      return `<details class="vocab-level xlesson" data-ui="${ui}" ${ui === 0 ? 'open' : ''}>
      <summary><span class="level-num">Lección ${u.lesson}</span> ${plural(u.items.length, 'palabra', 'palabras')}<span class="muted"> · ${learned} aprendidas</span></summary>
      <a class="btn btn-small" href="#xquiz-${id}-${u.lesson}">Practicar la lección ${u.lesson}</a>
      <ul class="vocab-list">
        ${u.items.map((it, i) => {
          const box = store.getItem(it.key)?.box || 0;
          return `<li data-i="${i}" data-box="${box}" data-q="${esc(norm(`${it.t} ${it.r} ${it.es}`))}">
            <span class="vocab-word">${word(lang, it.t, it.r)} ${rom(lang, it.r)}</span>
            <span class="vocab-es">${esc(it.es)}${it.more ? ' <span class="tag">ampliación</span>' : ''}</span>
            <span class="vocab-box ${box ? 'on' : ''}" title="Memoria ${box} de ${store.MAX_BOX}">${box ? '✓' : ''}</span>
            ${speakerBtn(lang, it.t)}
          </li>`;
        }).join('')}
      </ul>
    </details>`;
    }).join('')}
    <p class="muted credit">Fuente: Helena Casas, Sara Rovira y Anne-Hélène Suárez, <i>Glosario chino-español de 学中文，做翻译</i>, Universitat Autònoma de Barcelona. Se muestra solo la primera acepción, abreviada.</p>`;
  const input = body.querySelector('#vq');
  const count = body.querySelector('.vocab-count');
  const sections = [...body.querySelectorAll('.xlesson')];
  const apply = () => {
    const q = norm(input.value).trim();
    let shown = 0;
    sections.forEach((sec) => {
      let n = 0;
      sec.querySelectorAll('li').forEach((li) => { li.hidden = Boolean(q) && !li.dataset.q.includes(q); if (!li.hidden) n++; });
      sec.hidden = !n;
      if (q && n) sec.open = true;
      shown += n;
    });
    count.textContent = `${shown} de ${plural(total, 'palabra', 'palabras')}`;
  };
  input.addEventListener('input', apply);
  sections.forEach((sec) => {
    const u = units[sec.dataset.ui];
    sec.querySelectorAll('[data-speak]').forEach((b) => b.addEventListener('click', () => say(lang, u.items[b.closest('li').dataset.i])));
  });
  apply();
}

// 10 preguntas de una lección: primero lo no aprendido, luego lo más flojo.
export function extraQuiz(id, lesson) {
  const lang = LANGS[id];
  const unit = EXTRA[id]?.find((u) => u.lesson === lesson);
  if (!unit) return home();
  const ranked = shuffle(unit.items).sort((a, b) => (store.getItem(a.key)?.box || 0) - (store.getItem(b.key)?.box || 0));
  quiz(ranked.slice(0, 10).map((it) => choiceQuestion(lang, unit, it)), { back: `#xvocab-${id}`, backLabel: 'Volver al vocabulario' });
}

// ---------- lectura ----------
const readScore = (lang, r) => store.getSetting(`read:${lang.id}-${r.idx}`, 0);

export function readingList(id) {
  const lang = page(id, 'read', 'Comprensión lectora', 'Textos cortos con las palabras de cada nivel. Léelos, escúchalos y responde a las preguntas.');
  if (!lang) return home();
  view.querySelector('.study-body').innerHTML = `<ul class="read-list">
    ${lang.readings.map((r) => {
      const score = readScore(lang, r);
      const open = readingOpen(lang, r);
      return `<li><a class="read-item ${open ? '' : 'is-locked'}" href="#text-${id}-${r.idx}">
        <span class="read-icon" aria-hidden="true">${open ? r.icon : '🔒'}</span>
        <span><span class="muted">${levelTag(lang, r.level)}</span><br><b>${esc(r.title)}</b></span>
        <span class="read-score">${score ? `${Math.round(score * 100)}%` : ''}</span>
      </a></li>`;
    }).join('')}
  </ul>`;
}

let playing = 0;
export function readingPage(id, i) {
  const lang = LANGS[id];
  const r = lang?.readings[i];
  if (!r) return home();
  setTheme(lang);
  updateNav('home');
  const showEs = store.getSetting('readEs', false);
  const showRom = store.getSetting('readRom', true);
  view.innerHTML = `
    <header class="sub-head">
      <a class="back" href="#read-${id}" aria-label="Volver a las lecturas">‹</a>
      <div><p class="muted">${lang.name}, lectura de ${levelTag(lang, r.level)}</p><h1>${esc(r.title)}</h1></div>
    </header>
    ${readingOpen(lang, r) ? '' : '<p class="notice">🔒 Este texto usa palabras de todo el nivel. Puedes leerlo ya, pero será más fácil al terminar sus unidades.</p>'}
    <div class="chat-tools">
      <button class="btn btn-small" data-all>▶ Escuchar</button>
      ${lang.id === 'sv' ? '' : `<label class="switch"><input type="checkbox" data-rom ${showRom ? 'checked' : ''}> ${{ zh: 'Pinyin', ja: 'Rōmaji' }[lang.id] || 'Romanización'}</label>`}
      <label class="switch"><input type="checkbox" data-es ${showEs ? 'checked' : ''}> Traducción</label>
    </div>
    ${toneLegend(lang)}
    <article class="reading ${showEs ? '' : 'hide-es'} ${showRom ? '' : 'hide-rom'}">
      ${r.lines.map((l, k) => `<p class="read-line" data-k="${k}">
        <button class="link-say" data-k="${k}">${word(lang, l.t, l.r)}</button>
        ${rom(lang, l.r)}
        <span class="msg-es">${esc(l.es)}</span>
      </p>`).join('')}
    </article>
    ${reportButton(`${lang.name}, lectura de ${levelTag(lang, r.level)}, «${r.title}»`)}
    <div class="actions sticky">
      <a class="btn btn-ghost" href="#read-${id}">Volver</a>
      <a class="btn" href="#rquiz-${id}-${i}">Preguntas (${r.questions.length})</a>
    </div>`;
  wireReport(view);
  const article = view.querySelector('.reading');
  const lines = [...article.querySelectorAll('.read-line')];
  const speakLine = (k) => {
    lines.forEach((p) => p.classList.toggle('speaking', p === lines[k]));
    return voice.speak(r.lines[k].t, lang.voice).then(() => lines[k].classList.remove('speaking'));
  };
  article.querySelectorAll('button[data-k]').forEach((b) => b.addEventListener('click', () => { playing++; speakLine(+b.dataset.k); }));
  view.querySelector('[data-es]').addEventListener('change', (e) => { store.setSetting('readEs', e.target.checked); article.classList.toggle('hide-es', !e.target.checked); });
  view.querySelector('[data-rom]')?.addEventListener('change', (e) => { store.setSetting('readRom', e.target.checked); article.classList.toggle('hide-rom', !e.target.checked); });
  const all = view.querySelector('[data-all]');
  all.disabled = !voice.canSpeak(lang.voice, r.lines[0].t);
  all.addEventListener('click', async () => {
    const me = ++playing;
    for (let k = 0; k < lines.length && me === playing; k++) {
      await speakLine(k);
      await new Promise((res) => setTimeout(res, 250));
    }
  });
}

export function readingQuiz(id, i) {
  const lang = LANGS[id];
  const r = lang?.readings[i];
  if (!r) return home();
  quiz(readingQuestions(lang, r), {
    back: `#text-${id}-${i}`, backLabel: 'Volver al texto',
    onEnd: (right, n) => store.setSetting(`read:${id}-${i}`, Math.max(readScore(lang, r), right / n)),
  });
}

// ---------- escucha ----------
export function listenPage(id) {
  const lang = page(id, 'listen', 'Comprensión auditiva', 'Escucha frases y diálogos del nivel y elige qué significan. Puedes repetirlas o oírlas más despacio.');
  if (!lang) return home();
  const can = voice.canSpeak(lang.voice, lang.units[0].items[0].t);
  view.querySelector('.study-body').innerHTML = `
    ${can ? '' : '<p class="notice">Este navegador no tiene voz para este idioma. Mira <a href="#ajustes">Ajustes</a>.</p>'}
    <ul class="read-list">
      ${lang.levels.map((lv, li) => {
        const n = levelUnits(lang, li).reduce((s, u) => s + u.sents.length, 0) + (lang.dialogs[li]?.lines.length || 0);
        if (n < 4) return '';
        const best = store.getSetting(`hear:${id}-${li}`, 0);
        const open = unlocked(lang, levelUnits(lang, li)[0].idx);
        return `<li><a class="read-item ${open ? '' : 'is-locked'}" href="#hear-${id}-${li}">
          <span class="read-icon" aria-hidden="true">${open ? '🎧' : '🔒'}</span>
          <span><span class="muted">${levelTag(lang, li)}, ${plural(n, 'frase', 'frases')}</span><br><b>${esc(lv.title)}</b></span>
          <span class="read-score">${best ? `${Math.round(best * 100)}%` : ''}</span>
        </a></li>`;
      }).join('')}
    </ul>`;
}

export function hearQuiz(id, li) {
  const lang = LANGS[id];
  if (!lang?.levels[li]) return home();
  quiz(hearQuestions(lang, li), {
    back: `#listen-${id}`, backLabel: 'Volver a escucha',
    onEnd: (right, n) => store.setSetting(`hear:${id}-${li}`, Math.max(store.getSetting(`hear:${id}-${li}`, 0), right / n)),
  });
}

