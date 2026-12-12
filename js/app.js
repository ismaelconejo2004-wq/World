import ko from './data/ko.js';
import zh from './data/zh.js';
import sv from './data/sv.js';
import * as store from './store.js';
import { speak, canSpeak } from './speech.js';

const LANGS = { ko, zh, sv };
const view = document.getElementById('view');
const nav = document.getElementById('nav');

// ---------- utilidades ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const unitKeys = (lang, u) => lang.units[u].items.map((_, i) => store.itemKey(lang.id, u, i));
const langKeys = (lang) => lang.units.flatMap((_, u) => unitKeys(lang, u));
const total = (lang) => lang.units.reduce((s, u) => s + u.items.length, 0);
const resolve = (key) => {
  const [l, u, i] = key.split(':');
  const lang = LANGS[l];
  return { lang, unit: +u, item: lang.units[+u].items[+i], key };
};
const say = (lang, item, slow) => speak(item.say || item.t, lang.voice, slow);
const glyphClass = (lang) => `glyph glyph-${lang.id}`;

const speakerBtn = (lang, extra = '') =>
  `<button class="speak ${extra}" data-speak aria-label="Escuchar pronunciación"${canSpeak(lang.voice) ? '' : ' disabled title="Tu navegador no tiene voz para este idioma"'}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
  </button>`;

const ring = (value, lang, inner) =>
  `<span class="ring" style="--p:${Math.round(value * 100)};--c:var(--${lang.id})">${inner}</span>`;

function setTheme(lang) {
  document.body.dataset.lang = lang ? lang.id : '';
}

function updateNav(active) {
  const due = store.dueKeys().length;
  nav.hidden = active === null;
  nav.querySelectorAll('a').forEach((a) => a.toggleAttribute('aria-current', a.dataset.tab === active));
  const badge = nav.querySelector('.badge');
  badge.textContent = due;
  badge.hidden = due === 0;
}

// ---------- pantallas ----------
function home() {
  setTheme(null);
  updateNav('home');
  const { xp, streak } = store.stats();
  const due = store.dueKeys().length;
  view.innerHTML = `
    <header class="top">
      <div class="chips">
        <span class="chip" title="Días seguidos practicando"><b>🔥 ${streak}</b> ${streak === 1 ? 'día' : 'días'}</span>
        <span class="chip" title="Puntos de experiencia"><b>⭐ ${xp}</b> XP</span>
      </div>
      <h1>¿Qué idioma practicas hoy?</h1>
    </header>
    <ul class="lang-list">
      ${Object.values(LANGS).map((l) => {
        const keys = langKeys(l);
        const learned = store.learnedCount(keys);
        const m = store.mastery(keys);
        return `<li><a class="lang-tile tile-${l.id}" href="#lang-${l.id}">
          <span class="${glyphClass(l)} tile-glyph" aria-hidden="true">${l.glyph}</span>
          <span class="tile-body">
            <span class="tile-name">${l.name}</span>
            <span class="tile-native">${l.native}</span>
            <span class="meter" role="img" aria-label="Dominio ${Math.round(m * 100)}%"><span style="width:${m * 100}%"></span></span>
            <span class="tile-meta">${learned} de ${keys.length} palabras aprendidas</span>
          </span>
        </a></li>`;
      }).join('')}
    </ul>
    ${due ? `<a class="review-banner" href="#review">
      <span><b>${due} ${due === 1 ? 'palabra lista' : 'palabras listas'} para repasar</b></span>
      <span class="btn btn-small">Repasar</span>
    </a>` : ''}`;
}

function langPage(id) {
  const lang = LANGS[id];
  if (!lang) return home();
  setTheme(lang);
  updateNav('home');
  const next = lang.units.findIndex((_, u) => store.mastery(unitKeys(lang, u)) < 0.6);
  view.innerHTML = `
    <header class="lang-head">
      <a class="back" href="#inicio" aria-label="Volver al inicio">‹</a>
      <span class="${glyphClass(lang)} head-glyph" aria-hidden="true">${lang.glyph}</span>
      <h1>${lang.name} <span class="native">${lang.native}</span></h1>
      <p class="muted">${store.learnedCount(langKeys(lang))} de ${total(lang)} palabras aprendidas</p>
    </header>
    <ol class="path">
      ${lang.units.map((u, i) => {
        const keys = unitKeys(lang, i);
        const m = store.mastery(keys);
        const done = m >= 0.6;
        return `<li class="step ${i === next ? 'is-next' : ''} ${done ? 'is-done' : ''}">
          <a href="#unit-${id}-${i}">
            ${ring(m, lang, `<span class="step-icon ${/^\p{Emoji_Presentation}/u.test(u.icon) ? '' : glyphClass(lang)}">${u.icon}</span>`)}
            <span class="step-text">
              <span class="step-title">${esc(u.title)}</span>
              <span class="muted">${done ? '✓ Dominada' : i === next ? 'Sigue por aquí' : `${store.learnedCount(keys)} de ${keys.length} aprendidas`}</span>
            </span>
          </a>
        </li>`;
      }).join('')}
    </ol>`;
}

function unitPage(id, u) {
  const lang = LANGS[id];
  const unit = lang?.units[u];
  if (!unit) return home();
  setTheme(lang);
  updateNav('home');
  view.innerHTML = `
    <header class="sub-head">
      <a class="back" href="#lang-${id}" aria-label="Volver a ${lang.name}">‹</a>
      <div>
        <p class="muted">${lang.name}</p>
        <h1>${esc(unit.title)}</h1>
      </div>
    </header>
    ${unit.hint ? `<p class="hint">💡 ${esc(unit.hint)}</p>` : ''}
    <ul class="words">
      ${unit.items.map((it, i) => {
        const box = store.getItem(store.itemKey(id, u, i))?.box || 0;
        return `<li class="word" data-i="${i}">
          <span class="${glyphClass(lang)} word-t" lang="${lang.voice}">${esc(it.t)}</span>
          <span class="word-meta"><span class="rom">${esc(it.r)}</span><span>${esc(it.es)}</span></span>
          <span class="pips" title="Nivel ${box} de ${store.MAX_BOX}" aria-label="Nivel ${box} de ${store.MAX_BOX}">${'<i class="on"></i>'.repeat(box)}${'<i></i>'.repeat(store.MAX_BOX - box)}</span>
          ${speakerBtn(lang)}
        </li>`;
      }).join('')}
    </ul>
    <div class="actions sticky">
      <a class="btn btn-ghost" href="#learn-${id}-${u}">Ver tarjetas</a>
      <a class="btn" href="#quiz-${id}-${u}">Hacer la prueba</a>
    </div>`;
  view.querySelectorAll('.word').forEach((row) => {
    row.querySelector('[data-speak]').addEventListener('click', () => say(lang, unit.items[row.dataset.i]));
  });
}

// Tarjetas: ver, escuchar, girar, autoevaluarse.
function learn(id, u) {
  const lang = LANGS[id];
  const unit = lang?.units[u];
  if (!unit) return home();
  setTheme(lang);
  updateNav(null);
  const order = shuffle(unit.items.map((_, i) => i));
  let pos = 0;
  let known = 0;

  const render = () => {
    if (pos >= order.length) {
      store.addXp(known * 5);
      return finish({
        lang, title: '¡Tarjetas completadas!',
        line: `Conocías ${known} de ${order.length}. Ahora ponte a prueba para fijarlas.`,
        xp: known * 5,
        primary: [`#quiz-${id}-${u}`, 'Hacer la prueba'],
        secondary: [`#unit-${id}-${u}`, 'Volver a la unidad'],
      });
    }
    const i = order[pos];
    const it = unit.items[i];
    view.innerHTML = `
      ${progressBar(pos, order.length, `#unit-${id}-${u}`)}
      <div class="card-stage">
        <button class="flash" aria-label="Girar tarjeta">
          <span class="flash-inner">
            <span class="face face-front">
              <span class="${glyphClass(lang)} big" lang="${lang.voice}">${esc(it.t)}</span>
              <span class="rom">${esc(it.r)}</span>
              <span class="muted tap">Toca para ver qué significa</span>
            </span>
            <span class="face face-back">
              <span class="${glyphClass(lang)} mid" lang="${lang.voice}">${esc(it.t)}</span>
              <span class="meaning">${esc(it.es)}</span>
              <span class="rom">${esc(it.r)}</span>
            </span>
          </span>
        </button>
        <div class="speak-row">${speakerBtn(lang, 'speak-lg')}<button class="link" data-slow ${canSpeak(lang.voice) ? '' : 'hidden'}>Más despacio</button></div>
      </div>
      <div class="actions answer-row" hidden>
        <button class="btn btn-ghost" data-know="0">Aún no</button>
        <button class="btn" data-know="1">Lo sé</button>
      </div>`;
    const flash = view.querySelector('.flash');
    const row = view.querySelector('.answer-row');
    const flip = () => { flash.classList.toggle('flipped'); row.hidden = false; };
    flash.addEventListener('click', flip);
    view.querySelector('[data-speak]').addEventListener('click', () => say(lang, it));
    view.querySelector('[data-slow]').addEventListener('click', () => say(lang, it, true));
    row.querySelectorAll('[data-know]').forEach((b) => b.addEventListener('click', () => {
      const ok = b.dataset.know === '1';
      store.answer(store.itemKey(id, u, i), ok);
      if (ok) known++;
      pos++;
      render();
    }));
    keyHandler = (e) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (row.hidden) flip(); }
      else if (!row.hidden && (e.key === '1' || e.key === 'ArrowLeft')) row.querySelector('[data-know="0"]').click();
      else if (!row.hidden && (e.key === '2' || e.key === 'ArrowRight')) row.querySelector('[data-know="1"]').click();
    };
    say(lang, it);
  };
  render();
}

// Preguntas de opción múltiple. `entries` = [{lang, unit, item, key}]
function quiz(entries, { back, title }) {
  updateNav(null);
  const questions = entries.map((e) => {
    const pool = e.lang.units[e.unit].items.filter((x) => x !== e.item);
    const types = ['meaning', 'reverse'];
    if (canSpeak(e.lang.voice)) types.push('listen');
    const type = types[Math.floor(Math.random() * types.length)];
    const options = shuffle([e.item, ...shuffle(pool).slice(0, 3)]);
    return { ...e, type, options };
  });
  let pos = 0;
  let right = 0;

  const render = () => {
    if (pos >= questions.length) {
      const xp = right * 10;
      store.addXp(xp);
      return finish({
        lang: questions[0].lang,
        title: right === questions.length ? '¡Perfecto!' : right >= questions.length / 2 ? '¡Bien hecho!' : 'Buen intento',
        line: `Acertaste ${right} de ${questions.length}.${right < questions.length ? ' Las que fallaste volverán pronto en tu repaso.' : ''}`,
        xp,
        primary: [back, title],
        secondary: ['#inicio', 'Ir al inicio'],
      });
    }
    const q = questions[pos];
    setTheme(q.lang);
    const showTarget = q.type !== 'reverse';
    const prompt = {
      meaning: '¿Qué significa?',
      reverse: '¿Cómo se dice?',
      listen: 'Escucha y elige lo que oyes',
    }[q.type];
    view.innerHTML = `
      ${progressBar(pos, questions.length, back)}
      <section class="question">
        <p class="prompt">${prompt}</p>
        ${q.type === 'listen'
          ? `<div class="listen">${speakerBtn(q.lang, 'speak-xl')}<button class="link" data-slow>Más despacio</button></div>`
          : q.type === 'meaning'
            ? `<div class="${glyphClass(q.lang)} big" lang="${q.lang.voice}">${esc(q.item.t)}</div>`
            : `<div class="es-prompt">${esc(q.item.es)}</div>`}
      </section>
      <ol class="options ${showTarget && q.type === 'meaning' ? '' : 'options-target'}">
        ${q.options.map((o, i) => `<li><button class="option" data-i="${i}">
          <kbd>${i + 1}</kbd>
          ${q.type === 'meaning'
            ? `<span>${esc(o.es)}</span>`
            : `<span class="${glyphClass(q.lang)}" lang="${q.lang.voice}">${esc(o.t)}</span>`}
        </button></li>`).join('')}
      </ol>
      <div class="feedback" hidden></div>`;

    if (q.type === 'listen') {
      view.querySelector('[data-speak]').addEventListener('click', () => say(q.lang, q.item));
      view.querySelector('[data-slow]').addEventListener('click', () => say(q.lang, q.item, true));
      say(q.lang, q.item);
    }
    const buttons = [...view.querySelectorAll('.option')];
    let answered = false;
    const choose = (i) => {
      if (answered) return;
      answered = true;
      const ok = q.options[i] === q.item;
      if (ok) right++;
      store.answer(q.key, ok);
      buttons.forEach((b, j) => {
        b.disabled = true;
        if (q.options[j] === q.item) b.classList.add('correct');
        else if (j === i) b.classList.add('wrong');
      });
      const fb = view.querySelector('.feedback');
      fb.className = `feedback ${ok ? 'ok' : 'ko'}`;
      fb.innerHTML = `
        <div>
          <p class="fb-title">${ok ? '✓ ¡Correcto!' : '✗ No es esa'}</p>
          <p class="fb-word"><span class="${glyphClass(q.lang)}" lang="${q.lang.voice}">${esc(q.item.t)}</span> <span class="rom">${esc(q.item.r)}</span></p>
          <p>${esc(q.item.es)}</p>
        </div>
        <button class="btn" data-next>Continuar</button>`;
      fb.hidden = false;
      fb.querySelector('[data-next]').focus();
      fb.querySelector('[data-next]').addEventListener('click', () => { pos++; render(); });
      if (q.type !== 'listen') say(q.lang, q.item);
    };
    buttons.forEach((b) => b.addEventListener('click', () => choose(+b.dataset.i)));
    keyHandler = (e) => {
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= buttons.length) choose(n - 1);
    };
  };
  render();
}

function unitQuiz(id, u) {
  const lang = LANGS[id];
  if (!lang?.units[u]) return home();
  const entries = shuffle(unitKeys(lang, +u)).map(resolve);
  quiz(entries, { back: `#unit-${id}-${u}`, title: 'Volver a la unidad' });
}

function review() {
  setTheme(null);
  const due = shuffle(store.dueKeys()).slice(0, 15);
  if (!due.length) {
    updateNav('review');
    view.innerHTML = `
      <header class="top"><h1>Repasar</h1></header>
      <div class="empty">
        <p class="empty-glyph" aria-hidden="true"><span class="glyph glyph-ko">한</span><span class="glyph glyph-zh">中</span><span class="glyph glyph-sv">Å</span></p>
        <p><b>No tienes nada pendiente.</b></p>
        <p class="muted">Cada palabra que aprendas volverá aquí justo cuando estés a punto de olvidarla: primero al día siguiente, luego a los 2, 4, 7 y 15 días.</p>
        <a class="btn" href="#inicio">Aprender palabras nuevas</a>
      </div>`;
    return;
  }
  quiz(due.map(resolve), { back: '#review', title: 'Seguir repasando' });
}

function progress() {
  setTheme(null);
  updateNav('progress');
  const { xp, streak } = store.stats();
  const all = Object.values(LANGS);
  const learned = all.reduce((s, l) => s + store.learnedCount(langKeys(l)), 0);
  view.innerHTML = `
    <header class="top"><h1>Tu progreso</h1></header>
    <dl class="stats">
      <div><dt>Racha</dt><dd>🔥 ${streak}</dd></div>
      <div><dt>Experiencia</dt><dd>⭐ ${xp}</dd></div>
      <div><dt>Palabras</dt><dd>${learned}</dd></div>
    </dl>
    ${all.map((l) => `
      <section class="prog-lang">
        <h2><span class="${glyphClass(l)}" aria-hidden="true">${l.glyph}</span> ${l.name}</h2>
        <table class="prog-table">
          <caption class="sr-only">Dominio por unidad en ${l.name}</caption>
          <tbody>
          ${l.units.map((u, i) => {
            const keys = unitKeys(l, i);
            const m = store.mastery(keys);
            return `<tr>
              <th scope="row"><a href="#unit-${l.id}-${i}">${esc(u.title)}</a></th>
              <td class="bar-cell"><span class="meter meter-${l.id}" title="${Math.round(m * 100)}% dominado"><span style="width:${m * 100}%"></span></span></td>
              <td class="num">${Math.round(m * 100)}%</td>
            </tr>`;
          }).join('')}
          </tbody>
        </table>
      </section>`).join('')}
    <p class="reset-row"><button class="link danger" data-reset>Borrar todo mi progreso</button></p>`;
  // Confirmación en dos pasos (sin confirm(), que algunos visores bloquean).
  const resetBtn = view.querySelector('[data-reset]');
  resetBtn.addEventListener('click', () => {
    if (resetBtn.dataset.armed) return store.reset();
    resetBtn.dataset.armed = '1';
    resetBtn.textContent = 'Pulsa otra vez para borrar racha, XP y palabras';
  });
}

// ---------- piezas compartidas ----------
function progressBar(pos, n, closeHref) {
  return `<div class="session-top">
    <a class="close" href="${closeHref}" aria-label="Salir">✕</a>
    <span class="meter session-meter" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${pos}"><span style="width:${(pos / n) * 100}%"></span></span>
    <span class="muted count">${pos + 1}/${n}</span>
  </div>`;
}

function finish({ lang, title, line, xp, primary, secondary }) {
  setTheme(lang);
  keyHandler = null;
  view.innerHTML = `
    <section class="finish">
      <span class="${glyphClass(lang)} finish-glyph" aria-hidden="true">${lang.glyph}</span>
      <h1>${title}</h1>
      <p>${line}</p>
      <p class="xp-gain">+${xp} XP</p>
      <div class="actions stack">
        <a class="btn" href="${primary[0]}">${primary[1]}</a>
        <a class="btn btn-ghost" href="${secondary[0]}">${secondary[1]}</a>
      </div>
    </section>`;
  view.querySelector('.btn').focus();
}

// ---------- router ----------
let keyHandler = null;
document.addEventListener('keydown', (e) => {
  if (keyHandler && !e.metaKey && !e.ctrlKey && !e.altKey) keyHandler(e);
});

function route() {
  keyHandler = null;
  window.speechSynthesis?.cancel();
  // Rutas: #lang-ko, #unit-ko-2, #learn-ko-2, #quiz-ko-2, #review, #progress
  const p = location.hash.slice(1).split('-');
  if (p[0] === 'unit') unitPage(p[1], +p[2]);
  else if (p[0] === 'lang') langPage(p[1]);
  else if (p[0] === 'learn') learn(p[1], +p[2]);
  else if (p[0] === 'quiz') unitQuiz(p[1], +p[2]);
  else if (p[0] === 'review') review();
  else if (p[0] === 'progress') progress();
  else home();
  window.scrollTo(0, 0);
  const h = view.querySelector('h1');
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}

window.addEventListener('hashchange', route);
// Las voces cargan de forma asíncrona: repinta una vez cuando lleguen.
window.speechSynthesis?.addEventListener?.('voiceschanged', () => { if (!keyHandler) route(); }, { once: true });
route();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
