import ko from './data/ko.js';
import zh from './data/zh.js';
import sv from './data/sv.js';
import * as store from './store.js';
import * as voice from './speech.js';
import { scene } from './scenes.js';

const view = document.getElementById('view');
const nav = document.getElementById('nav');
const UNLOCK_AT = 0.3; // dominio de la unidad anterior para abrir la siguiente
const DONE_AT = 0.6;   // dominio para considerar una unidad dominada

// ---------- datos ----------
// Aplana niveles → unidades y convierte cada palabra en objeto.
function prepare(raw) {
  const units = [];
  raw.levels.forEach((lv, li) => lv.units.forEach((u) => {
    const items = u.items.map(([t, r, es, p = '', say = '']) => ({ t, r, es, p, say, key: store.itemKey(raw.id, t) }));
    const sents = (u.s || []).map(([tok, es]) => ({ tokens: tok.split('|'), es }));
    units.push({ ...u, items, sents, level: li, idx: units.length });
  }));
  return { ...raw, units };
}
const LANGS = Object.fromEntries([ko, zh, sv].map((l) => [l.id, prepare(l)]));
const BY_KEY = {};
for (const l of Object.values(LANGS)) for (const u of l.units) for (const it of u.items) BY_KEY[it.key] = { lang: l, unit: u, item: it };

// ---------- utilidades ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const keysOf = (unit) => unit.items.map((i) => i.key);
const langKeys = (lang) => lang.units.flatMap(keysOf);
const say = (lang, item, slow) => voice.speak(item.say || item.t, lang.voice, slow);
const sentenceText = (lang, s) => s.tokens.join(lang.join);
const gl = (lang) => `glyph glyph-${lang.id}`;
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const isColor = (p) => p.startsWith('#');
const isEmoji = (s) => /\p{Extended_Pictographic}/u.test(s);

function unlocked(lang, u) {
  if (u === 0) return true;
  const unit = lang.units[u];
  return store.mastery(keysOf(lang.units[u - 1])) >= UNLOCK_AT || store.learnedCount(keysOf(unit)) > 0;
}
const nextUnit = (lang) => {
  const i = lang.units.findIndex((u) => store.mastery(keysOf(u)) < DONE_AT);
  return i === -1 ? lang.units.length - 1 : i;
};

// Dibujo de una palabra: emoji, muestra de color o nada.
function picture(item, cls = '') {
  if (!item.p) return '';
  if (isColor(item.p)) return `<span class="pic swatch ${cls}" style="--sw:${item.p}" aria-hidden="true"></span>`;
  return `<span class="pic ${cls}" aria-hidden="true">${item.p}</span>`;
}
const unitIcon = (lang, u) => `<span class="node-icon ${isEmoji(u.icon) ? '' : gl(lang)}">${esc(u.icon)}</span>`;

const speakerBtn = (lang, text, extra = '') =>
  `<button class="speak ${extra}" data-speak aria-label="Escuchar"${voice.canSpeak(lang.voice, text) ? '' : ' disabled title="No hay voz para este idioma: mira Ajustes de voz"'}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
  </button>`;

const ring = (value, color, inner, size = '') =>
  `<span class="ring ${size}" style="--p:${Math.round(value * 100)};--c:${color}">${inner}</span>`;

function setTheme(lang) { document.body.dataset.lang = lang ? lang.id : ''; }

function updateNav(active) {
  const due = store.dueKeys().length;
  nav.hidden = active === null;
  nav.querySelectorAll('a').forEach((a) => a.toggleAttribute('aria-current', a.dataset.tab === active));
  const badge = nav.querySelector('.badge');
  badge.textContent = due;
  badge.hidden = due === 0;
}

// ---------- inicio ----------
function home() {
  setTheme(null);
  updateNav('home');
  const { xp, streak, todayXp } = store.stats();
  const goal = Math.min(todayXp / store.DAILY_GOAL, 1);
  const due = store.dueKeys().length;
  const last = store.getSetting('last');
  const lastLang = last && LANGS[last.lang];
  const lastUnit = lastLang?.units[last.unit];
  view.innerHTML = `
    <header class="home-head">
      <div class="goal">
        ${ring(goal, 'var(--gold)', `<b>${todayXp}</b>`, 'ring-sm')}
        <p><b>${goal >= 1 ? '¡Meta de hoy cumplida!' : 'Meta de hoy'}</b><br><span class="muted">${Math.min(todayXp, store.DAILY_GOAL)} de ${store.DAILY_GOAL} XP</span></p>
      </div>
      <div class="chips">
        <span class="chip" title="Días seguidos practicando">🔥 <b>${streak}</b></span>
        <span class="chip" title="Experiencia total">⭐ <b>${xp}</b></span>
      </div>
    </header>
    ${lastUnit ? `<a class="continue" href="#learn-${lastLang.id}-${lastUnit.idx}">
      ${ring(store.mastery(keysOf(lastUnit)), `var(--${lastLang.id})`, unitIcon(lastLang, lastUnit), 'ring-sm')}
      <span><span class="muted">Continuar con ${lastLang.name.toLowerCase()}</span><br><b>${esc(lastUnit.title)}</b></span>
    </a>` : ''}
    <h1>¿Qué idioma practicas hoy?</h1>
    <ul class="lang-list">
      ${Object.values(LANGS).map((l) => {
        const keys = langKeys(l);
        const m = store.mastery(keys);
        return `<li><a class="lang-tile tile-${l.id}" href="#lang-${l.id}">
          ${scene[l.id]()}
          <span class="tile-body">
            <span class="${gl(l)} tile-glyph" aria-hidden="true">${l.glyph}</span>
            <span class="tile-name">${l.name}</span>
            <span class="tile-native">${l.native}</span>
            <span class="meter" role="img" aria-label="Dominio ${Math.round(m * 100)}%"><span style="width:${m * 100}%"></span></span>
            <span class="tile-meta">${store.learnedCount(keys)} de ${keys.length} palabras</span>
          </span>
        </a></li>`;
      }).join('')}
    </ul>
    ${due ? `<a class="review-banner" href="#review"><b>${plural(due, 'palabra lista', 'palabras listas')} para repasar</b><span class="btn btn-small">Repasar</span></a>` : ''}`;
}

// ---------- camino de un idioma ----------
// Posiciones horizontales del camino serpenteante (en % del ancho).
const WIND = [50, 72, 80, 68, 46, 26, 18, 30];
function langPage(id) {
  const lang = LANGS[id];
  if (!lang) return home();
  setTheme(lang);
  updateNav('home');
  const next = nextUnit(lang);
  const ROW = 118;
  view.innerHTML = `
    <header class="lang-hero">
      ${scene[id]()}
      <a class="back" href="#inicio" aria-label="Volver al inicio">‹</a>
      <div class="hero-text">
        <span class="${gl(lang)} hero-glyph" aria-hidden="true">${lang.glyph}</span>
        <div><h1>${lang.name}</h1><p>${lang.native}, ${store.learnedCount(langKeys(lang))} de ${langKeys(lang).length} palabras</p></div>
      </div>
    </header>
    ${lang.levels.map((lv, li) => {
      const units = lang.units.filter((u) => u.level === li);
      const pts = units.map((u, k) => [WIND[(u.idx) % WIND.length], k * ROW + 84]);
      const d = pts.map(([x, y], k) => (k === 0 ? `M${x} ${y}` : `C${pts[k - 1][0]} ${y - ROW / 2} ${x} ${pts[k - 1][1] + ROW / 2} ${x} ${y}`)).join(' ');
      return `<section class="level">
        <h2><span class="level-num">Nivel ${li + 1}</span> ${esc(lv.title)}</h2>
        <div class="trail" style="height:${units.length * ROW + 36}px">
          <svg class="trail-line" viewBox="0 0 100 ${units.length * ROW + 36}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>
          <ol>
          ${units.map((u, k) => {
            const m = store.mastery(keysOf(u));
            const open = unlocked(lang, u.idx);
            const state = m >= DONE_AT ? 'is-done' : u.idx === next ? 'is-next' : open ? '' : 'is-locked';
            return `<li class="node ${state}" style="left:${pts[k][0]}%;top:${pts[k][1]}px">
              <a href="#unit-${id}-${u.idx}" aria-label="${esc(u.title)}${open ? '' : ' (bloqueada)'}">
                ${u.idx === next ? '<span class="bubble">Sigue aquí</span>' : ''}
                ${ring(m, `var(--${id})`, open ? unitIcon(lang, u) : '<span class="node-icon lock">🔒</span>')}
                <span class="node-title">${esc(u.title)}</span>
              </a>
            </li>`;
          }).join('')}
          </ol>
        </div>
      </section>`;
    }).join('')}`;
}

// ---------- unidad ----------
function noteBlock(lang, unit, open = false) {
  if (!unit.note) return '';
  return `<details class="note" ${open ? 'open' : ''}>
    <summary>Cómo funciona</summary>
    <p>${esc(unit.note.text)}</p>
    ${(unit.note.ex || []).map(([t, r, es]) => `<p class="ex"><span class="${gl(lang)}" lang="${lang.voice}">${esc(t)}</span> <span class="rom">${esc(r)}</span><br>${esc(es)}</p>`).join('')}
  </details>`;
}

function unitPage(id, u) {
  const lang = LANGS[id];
  const unit = lang?.units[u];
  if (!unit) return home();
  setTheme(lang);
  updateNav('home');
  const open = unlocked(lang, u);
  view.innerHTML = `
    <header class="sub-head">
      <a class="back" href="#lang-${id}" aria-label="Volver a ${lang.name}">‹</a>
      ${ring(store.mastery(keysOf(unit)), `var(--${id})`, unitIcon(lang, unit))}
      <div><p class="muted">${lang.name}, nivel ${unit.level + 1}</p><h1>${esc(unit.title)}</h1></div>
    </header>
    ${open ? '' : `<p class="notice">🔒 Te recomendamos terminar antes «${esc(lang.units[u - 1].title)}». Si ya sabes esto, puedes empezar igualmente.</p>`}
    ${unit.hint ? `<p class="hint">${esc(unit.hint)}</p>` : ''}
    ${noteBlock(lang, unit, !store.learnedCount(keysOf(unit)))}
    <ul class="cards">
      ${unit.items.map((it, i) => {
        const box = store.getItem(it.key)?.box || 0;
        return `<li class="wcard ${it.p ? 'has-pic' : ''}" data-i="${i}">
          ${picture(it)}
          <span class="${gl(lang)} wcard-t" lang="${lang.voice}">${esc(it.t)}</span>
          <span class="rom">${esc(it.r)}</span>
          <span class="wcard-es">${esc(it.es)}</span>
          <span class="pips" aria-label="Nivel ${box} de ${store.MAX_BOX}">${'<i class="on"></i>'.repeat(box)}${'<i></i>'.repeat(store.MAX_BOX - box)}</span>
          ${speakerBtn(lang, it.say || it.t)}
        </li>`;
      }).join('')}
    </ul>
    ${unit.sents.length ? `<h2 class="section-title">Frases</h2>
    <ul class="sentences">
      ${unit.sents.map((s, i) => `<li data-s="${i}">
        <span><span class="${gl(lang)}" lang="${lang.voice}">${esc(sentenceText(lang, s))}</span><br><span class="muted">${esc(s.es)}</span></span>
        ${speakerBtn(lang, sentenceText(lang, s))}
      </li>`).join('')}
    </ul>` : ''}
    <div class="actions sticky">
      <a class="btn btn-ghost" href="#learn-${id}-${u}">Lección</a>
      <a class="btn" href="#quiz-${id}-${u}">Practicar</a>
    </div>`;
  view.querySelectorAll('.wcard').forEach((c) => c.querySelector('[data-speak]').addEventListener('click', () => say(lang, unit.items[c.dataset.i])));
  view.querySelectorAll('.sentences li').forEach((li) => li.querySelector('[data-speak]').addEventListener('click', () => voice.speak(sentenceText(lang, unit.sents[li.dataset.s]), lang.voice)));
}

// ---------- lección: explicación + tarjetas ----------
function learn(id, u) {
  const lang = LANGS[id];
  const unit = lang?.units[u];
  if (!unit) return home();
  setTheme(lang);
  updateNav(null);
  store.setSetting('last', { lang: id, unit: u });
  const order = shuffle(unit.items.map((_, i) => i));
  let pos = unit.note ? -1 : 0; // -1 = pantalla de explicación
  let known = 0;

  const render = () => {
    if (pos === -1) {
      view.innerHTML = `
        ${progressBar(0, order.length, `#unit-${id}-${u}`)}
        <section class="intro">
          ${ring(0, `var(--${id})`, unitIcon(lang, unit), 'ring-lg')}
          <h1>${esc(unit.title)}</h1>
          <div class="intro-note">
            <p>${esc(unit.note.text)}</p>
            ${(unit.note.ex || []).map(([t, r, es], i) => `<p class="ex"><button class="link-say" data-ex="${i}"><span class="${gl(lang)}" lang="${lang.voice}">${esc(t)}</span></button> <span class="rom">${esc(r)}</span><br>${esc(es)}</p>`).join('')}
          </div>
          <button class="btn" data-go>Ver las ${order.length} tarjetas</button>
        </section>`;
      view.querySelector('[data-go]').addEventListener('click', () => { pos = 0; render(); });
      view.querySelectorAll('[data-ex]').forEach((b) => b.addEventListener('click', () => {
        const raw = unit.note.ex[b.dataset.ex][0];
        const t = (raw.includes('→') ? raw.split('→').pop() : raw.split('=')[0]).trim();
        voice.speak(t, lang.voice);
      }));
      keyHandler = (e) => { if (e.key === 'Enter') { pos = 0; render(); } };
      return;
    }
    if (pos >= order.length) {
      store.addXp(known * 5);
      return finish({
        lang, title: '¡Tarjetas completadas!', xp: known * 5,
        line: `Conocías ${known} de ${order.length}. Ahora practica para fijarlas.`,
        primary: [`#quiz-${id}-${u}`, 'Practicar'], secondary: [`#unit-${id}-${u}`, 'Volver a la unidad'],
      });
    }
    const it = unit.items[order[pos]];
    view.innerHTML = `
      ${progressBar(pos, order.length, `#unit-${id}-${u}`)}
      <div class="card-stage">
        <button class="flash" aria-label="Girar tarjeta">
          <span class="flash-inner">
            <span class="face face-front">
              ${picture(it, 'pic-lg')}
              <span class="${gl(lang)} big" lang="${lang.voice}">${esc(it.t)}</span>
              <span class="rom">${esc(it.r)}</span>
              <span class="muted tap">Toca para ver qué significa</span>
            </span>
            <span class="face face-back">
              ${picture(it, 'pic-md')}
              <span class="${gl(lang)} mid" lang="${lang.voice}">${esc(it.t)}</span>
              <span class="meaning">${esc(it.es)}</span>
              <span class="rom">${esc(it.r)}</span>
            </span>
          </span>
        </button>
        <div class="speak-row">${speakerBtn(lang, it.say || it.t, 'speak-lg')}<button class="link" data-slow>Más despacio</button></div>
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
      store.answer(it.key, ok);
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

// ---------- práctica ----------
// Tipos: meaning (¿qué significa?), reverse (¿cómo se dice?), listen (escucha), picture (dibujo),
// build (ordena la frase) y match (empareja).
function choiceQuestion(lang, unit, item) {
  const types = ['meaning', 'reverse'];
  if (voice.canSpeak(lang.voice, item.say || item.t)) types.push('listen');
  if (item.p) types.push('picture', 'picture');
  const type = types[Math.floor(Math.random() * types.length)];
  const pool = unit.items.filter((x) => x !== item && x.es !== item.es && x.t !== item.t);
  return { kind: 'choice', type, lang, item, options: shuffle([item, ...shuffle(pool).slice(0, 3)]) };
}

function unitQuestions(lang, unit) {
  const qs = shuffle(unit.items).slice(0, 8).map((it) => choiceQuestion(lang, unit, it));
  // Intercalar 2 palabras ya aprendidas de unidades anteriores (repaso).
  const old = shuffle(lang.units.slice(0, unit.idx).flatMap((u) => u.items.filter((it) => store.getItem(it.key)?.box > 0).map((it) => [u, it]))).slice(0, 2);
  old.forEach(([u, it]) => qs.splice(Math.floor(Math.random() * qs.length), 0, choiceQuestion(lang, u, it)));
  if (unit.items.length >= 4) qs.splice(Math.min(3, qs.length), 0, { kind: 'match', lang, items: shuffle(unit.items).slice(0, 4) });
  shuffle(unit.sents).slice(0, 2).forEach((s) => qs.push({ kind: 'build', lang, s }));
  return qs;
}

function quiz(questions, { back, backLabel }) {
  updateNav(null);
  let pos = 0;
  let right = 0;

  const done = (ok, fbHtml, after) => {
    if (ok) right++;
    const fb = view.querySelector('.feedback');
    fb.className = `feedback ${ok ? 'ok' : 'ko'}`;
    fb.innerHTML = `<div><p class="fb-title">${ok ? '✓ ¡Correcto!' : '✗ Casi'}</p>${fbHtml}</div><button class="btn" data-next>Continuar</button>`;
    fb.hidden = false;
    const next = fb.querySelector('[data-next]');
    next.focus();
    next.addEventListener('click', () => { pos++; render(); });
    keyHandler = (e) => { if (e.key === 'Enter') { e.preventDefault(); next.click(); } };
    after?.();
  };
  const wordFb = (lang, it) => `<p class="fb-word"><span class="${gl(lang)}" lang="${lang.voice}">${esc(it.t)}</span> <span class="rom">${esc(it.r)}</span></p><p>${esc(it.es)}</p>`;

  const render = () => {
    if (pos >= questions.length) {
      const xp = right * 10;
      store.addXp(xp);
      return finish({
        lang: questions[0].lang, xp,
        title: right === questions.length ? '¡Perfecto!' : right >= questions.length / 2 ? '¡Bien hecho!' : 'Buen intento',
        line: `Acertaste ${right} de ${questions.length}.${right < questions.length ? ' Lo que fallaste volverá en tu repaso.' : ''}`,
        primary: [back, backLabel], secondary: ['#inicio', 'Ir al inicio'],
      });
    }
    const q = questions[pos];
    const { lang } = q;
    setTheme(lang);
    keyHandler = null;
    const head = progressBar(pos, questions.length, back);

    if (q.kind === 'match') return renderMatch(q, head, done);
    if (q.kind === 'build') return renderBuild(q, head, done);

    const { item, type } = q;
    const prompt = { meaning: '¿Qué significa?', reverse: '¿Cómo se dice?', listen: 'Escucha y elige lo que oyes', picture: '¿Qué es?' }[type];
    const showEs = type === 'meaning';
    view.innerHTML = `${head}
      <section class="question">
        <p class="prompt">${prompt}</p>
        ${type === 'listen' ? `<div class="listen">${speakerBtn(lang, item.say || item.t, 'speak-xl')}<button class="link" data-slow>Más despacio</button></div>`
          : type === 'meaning' ? `<div class="${gl(lang)} big" lang="${lang.voice}">${esc(item.t)}</div>`
          : type === 'picture' ? picture(item, 'pic-xl')
          : `<div class="es-prompt">${esc(item.es)}</div>`}
      </section>
      <ol class="options ${showEs ? '' : 'options-target'}">
        ${q.options.map((o, i) => `<li><button class="option" data-i="${i}"><kbd>${i + 1}</kbd>
          ${showEs ? `<span>${esc(o.es)}</span>` : `<span class="${gl(lang)}" lang="${lang.voice}">${esc(o.t)}</span>`}
        </button></li>`).join('')}
      </ol>
      <div class="feedback" hidden></div>`;
    if (type === 'listen') {
      view.querySelector('[data-speak]').addEventListener('click', () => say(lang, item));
      view.querySelector('[data-slow]').addEventListener('click', () => say(lang, item, true));
      say(lang, item);
    }
    const buttons = [...view.querySelectorAll('.option')];
    let answered = false;
    const choose = (i) => {
      if (answered) return;
      answered = true;
      const ok = q.options[i] === item;
      store.answer(item.key, ok);
      buttons.forEach((b, j) => {
        b.disabled = true;
        if (q.options[j] === item) b.classList.add('correct');
        else if (j === i) b.classList.add('wrong');
      });
      done(ok, wordFb(lang, item), () => { if (type !== 'listen') say(lang, item); });
    };
    buttons.forEach((b) => b.addEventListener('click', () => choose(+b.dataset.i)));
    keyHandler = (e) => { const n = parseInt(e.key, 10); if (n >= 1 && n <= buttons.length) choose(n - 1); };
  };

  function renderBuild(q, head, finishQ) {
    const { lang, s } = q;
    const tokens = shuffle(s.tokens.map((t, i) => ({ t, i })));
    const picked = [];
    view.innerHTML = `${head}
      <section class="question">
        <p class="prompt">Ordena la frase</p>
        <div class="es-prompt">${esc(s.es)}</div>
      </section>
      <div class="answer-line" aria-live="polite"></div>
      <div class="bank">${tokens.map((k, j) => `<button class="tile ${gl(lang)}" data-j="${j}" lang="${lang.voice}">${esc(k.t)}</button>`).join('')}</div>
      <div class="actions"><button class="btn btn-ghost" data-clear>Borrar</button><button class="btn" data-check disabled>Comprobar</button></div>
      <div class="feedback" hidden></div>`;
    const line = view.querySelector('.answer-line');
    const check = view.querySelector('[data-check]');
    const draw = () => {
      line.innerHTML = picked.map((j, n) => `<button class="tile ${gl(lang)} placed" data-n="${n}" lang="${lang.voice}">${esc(tokens[j].t)}</button>`).join('');
      view.querySelectorAll('.bank .tile').forEach((b) => { b.disabled = picked.includes(+b.dataset.j); });
      line.querySelectorAll('.placed').forEach((b) => b.addEventListener('click', () => { picked.splice(+b.dataset.n, 1); draw(); }));
      check.disabled = picked.length !== tokens.length;
    };
    view.querySelectorAll('.bank .tile').forEach((b) => b.addEventListener('click', () => { picked.push(+b.dataset.j); draw(); }));
    view.querySelector('[data-clear]').addEventListener('click', () => { picked.length = 0; draw(); });
    check.addEventListener('click', () => {
      const answer = picked.map((j) => tokens[j].t).join(lang.join);
      const ok = answer === sentenceText(lang, s);
      view.querySelectorAll('.tile, [data-clear], [data-check]').forEach((b) => { b.disabled = true; });
      line.classList.add(ok ? 'is-ok' : 'is-ko');
      finishQ(ok, `<p class="fb-word"><span class="${gl(lang)}" lang="${lang.voice}">${esc(sentenceText(lang, s))}</span></p><p>${esc(s.es)}</p>`,
        () => voice.speak(sentenceText(lang, s), lang.voice));
    });
    draw();
  }

  function renderMatch(q, head, finishQ) {
    const { lang, items } = q;
    const left = shuffle(items);
    const right = shuffle(items);
    let sel = null;
    let matched = 0;
    const missed = new Set();
    view.innerHTML = `${head}
      <section class="question"><p class="prompt">Empareja cada palabra con su significado</p></section>
      <div class="match">
        <div class="col">${left.map((it, i) => `<button class="mtile ${gl(lang)}" data-side="l" data-i="${i}" lang="${lang.voice}">${esc(it.t)}</button>`).join('')}</div>
        <div class="col">${right.map((it, i) => `<button class="mtile" data-side="r" data-i="${i}">${it.p ? `${picture(it)} ` : ''}${esc(it.es)}</button>`).join('')}</div>
      </div>
      <div class="feedback" hidden></div>`;
    view.querySelectorAll('.mtile').forEach((b) => b.addEventListener('click', () => {
      const side = b.dataset.side;
      const it = (side === 'l' ? left : right)[b.dataset.i];
      if (side === 'l') say(lang, it);
      if (!sel || sel.side === side) {
        view.querySelectorAll(`.mtile[data-side="${side}"]`).forEach((x) => x.classList.remove('sel'));
        b.classList.add('sel');
        sel = { side, it, b };
        return;
      }
      if (sel.it === it) {
        [sel.b, b].forEach((x) => { x.classList.remove('sel'); x.classList.add('paired'); x.disabled = true; });
        store.answer(it.key, !missed.has(it));
        matched++;
        if (matched === items.length) finishQ(missed.size === 0, missed.size ? `<p>Fallaste ${plural(missed.size, 'pareja', 'parejas')}; volverán en el repaso.</p>` : '<p>Todas las parejas a la primera.</p>');
      } else {
        missed.add(sel.it); missed.add(it);
        [sel.b, b].forEach((x) => { x.classList.remove('sel'); x.classList.add('shake'); setTimeout(() => x.classList.remove('shake'), 400); });
      }
      sel = null;
    }));
  }

  render();
}

function unitQuiz(id, u) {
  const lang = LANGS[id];
  const unit = lang?.units[u];
  if (!unit) return home();
  store.setSetting('last', { lang: id, unit: u });
  quiz(unitQuestions(lang, unit), { back: `#unit-${id}-${u}`, backLabel: 'Volver a la unidad' });
}

function review() {
  setTheme(null);
  const due = shuffle(store.dueKeys()).map((k) => BY_KEY[k]).filter(Boolean).slice(0, 15);
  if (!due.length) {
    updateNav('review');
    view.innerHTML = `
      <header class="top"><h1>Repasar</h1></header>
      <div class="empty">
        <p class="empty-glyph" aria-hidden="true"><span class="glyph glyph-ko">한</span><span class="glyph glyph-zh">中</span><span class="glyph glyph-sv">Å</span></p>
        <p><b>No tienes nada pendiente.</b></p>
        <p class="muted">Cada palabra que aprendas volverá aquí justo cuando estés a punto de olvidarla: al día siguiente, y luego a los 2, 4, 7 y 15 días.</p>
        <a class="btn" href="#inicio">Aprender palabras nuevas</a>
      </div>`;
    return;
  }
  quiz(due.map(({ lang, unit, item }) => choiceQuestion(lang, unit, item)), { back: '#review', backLabel: 'Seguir repasando' });
}

// ---------- progreso y ajustes ----------
function progress() {
  setTheme(null);
  updateNav('progress');
  const { xp, streak, todayXp } = store.stats();
  const all = Object.values(LANGS);
  const learned = all.reduce((s, l) => s + store.learnedCount(langKeys(l)), 0);
  view.innerHTML = `
    <header class="top"><h1>Tu progreso</h1></header>
    <dl class="stats">
      <div><dt>Racha</dt><dd>🔥 ${streak}</dd></div>
      <div><dt>Hoy</dt><dd>${todayXp} XP</dd></div>
      <div><dt>Total</dt><dd>⭐ ${xp}</dd></div>
      <div><dt>Palabras</dt><dd>${learned}</dd></div>
    </dl>
    <a class="settings-link" href="#ajustes"><span>🔊 Ajustes de voz</span><span class="muted">Elige la voz y la velocidad de cada idioma</span></a>
    ${all.map((l) => `
      <section class="prog-lang">
        <h2><span class="${gl(l)}" aria-hidden="true">${l.glyph}</span> ${l.name}</h2>
        <table class="prog-table">
          <caption class="sr-only">Dominio por unidad en ${l.name}</caption>
          <tbody>
          ${l.units.map((u) => {
            const m = store.mastery(keysOf(u));
            return `<tr>
              <th scope="row"><a href="#unit-${l.id}-${u.idx}">${esc(u.title)}</a></th>
              <td class="bar-cell"><span class="meter meter-${l.id}"><span style="width:${m * 100}%"></span></span></td>
              <td class="num">${Math.round(m * 100)}%</td>
            </tr>`;
          }).join('')}
          </tbody>
        </table>
      </section>`).join('')}
    <p class="reset-row"><button class="link danger" data-reset>Borrar todo mi progreso</button></p>`;
  const resetBtn = view.querySelector('[data-reset]');
  resetBtn.addEventListener('click', () => {
    if (resetBtn.dataset.armed) return store.reset();
    resetBtn.dataset.armed = '1';
    resetBtn.textContent = 'Pulsa otra vez para borrar racha, XP y palabras';
  });
}

const SAMPLE = { ko: '안녕하세요, 만나서 반갑습니다', zh: '你好，认识你很高兴', sv: 'Hej, trevligt att träffas' };
function settings() {
  setTheme(null);
  updateNav('progress');
  view.innerHTML = `
    <header class="sub-head"><a class="back" href="#progress" aria-label="Volver a progreso">‹</a><h1>Ajustes de voz</h1></header>
    ${Object.values(LANGS).map((l) => {
      const list = voice.listVoices(l.voice);
      const cur = voice.voiceName(l.voice);
      return `<section class="voice-card" data-lang="${l.id}">
        <h2><span class="${gl(l)}" aria-hidden="true">${l.glyph}</span> ${l.name}</h2>
        ${list.length ? `<label>Voz
          <select data-voice>${list.map((v) => `<option value="${esc(v.voiceURI)}" ${v.name === cur ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select>
        </label>` : `<p class="notice">Este dispositivo no tiene ninguna voz en ${l.name.toLowerCase()}. Mira abajo cómo instalarla.</p>`}
        <label>Velocidad <span class="muted" data-rate-label>${voice.rate(l.voice).toFixed(1)}×</span>
          <input type="range" min="0.5" max="1.3" step="0.1" value="${voice.rate(l.voice)}" data-rate>
        </label>
        <button class="btn btn-ghost btn-small" data-test ${list.length ? '' : 'disabled'}>Probar voz</button>
      </section>`;
    }).join('')}
    <section class="tips">
      <h2>Cómo conseguir voces más naturales</h2>
      <p>La app usa las voces instaladas en tu dispositivo y elige automáticamente la de mejor calidad. Para que suene mejor:</p>
      <ul>
        <li><b>Android:</b> Ajustes → Sistema → Idioma → Salida de texto a voz → Google. Descarga los idiomas coreano, chino y sueco.</li>
        <li><b>iPhone / iPad:</b> Ajustes → Accesibilidad → Contenido leído → Voces. Descarga las voces «mejoradas» o «premium».</li>
        <li><b>Ordenador:</b> en Microsoft Edge aparecen voces «Natural» de gran calidad (por ejemplo «SunHi», «Xiaoxiao» o «Sofie»).</li>
      </ul>
    </section>`;
  view.querySelectorAll('.voice-card').forEach((card) => {
    const l = LANGS[card.dataset.lang];
    const short = l.voice.slice(0, 2);
    card.querySelector('[data-voice]')?.addEventListener('change', (e) => { store.setSetting(`voice:${short}`, e.target.value); voice.speak(SAMPLE[l.id], l.voice); });
    card.querySelector('[data-rate]').addEventListener('input', (e) => {
      store.setSetting(`rate:${short}`, e.target.value);
      card.querySelector('[data-rate-label]').textContent = `${Number(e.target.value).toFixed(1)}×`;
    });
    card.querySelector('[data-test]').addEventListener('click', () => voice.speak(SAMPLE[l.id], l.voice));
  });
}

// ---------- piezas compartidas ----------
function progressBar(pos, n, closeHref) {
  return `<div class="session-top">
    <a class="close" href="${closeHref}" aria-label="Salir">✕</a>
    <span class="meter session-meter" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${pos}"><span style="width:${(pos / n) * 100}%"></span></span>
    <span class="muted count">${Math.min(pos + 1, n)}/${n}</span>
  </div>`;
}

function confetti(lang) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div');
  box.className = 'confetti';
  box.setAttribute('aria-hidden', 'true');
  const colors = [`var(--${lang.id})`, 'var(--gold)', 'var(--ink)'];
  box.innerHTML = Array.from({ length: 36 }, (_, i) =>
    `<i style="--x:${Math.random() * 100}%;--d:${(Math.random() * 0.5).toFixed(2)}s;--r:${Math.round(Math.random() * 360)}deg;--c:${colors[i % 3]}"></i>`).join('');
  document.body.append(box);
  setTimeout(() => box.remove(), 2200);
}

function finish({ lang, title, line, xp, primary, secondary }) {
  setTheme(lang);
  keyHandler = null;
  view.innerHTML = `
    <section class="finish">
      <div class="finish-scene">${scene[lang.id]()}<span class="${gl(lang)} finish-glyph" aria-hidden="true">${lang.glyph}</span></div>
      <h1>${title}</h1>
      <p>${line}</p>
      <p class="xp-gain">+${xp} XP</p>
      <div class="actions stack">
        <a class="btn" href="${primary[0]}">${primary[1]}</a>
        <a class="btn btn-ghost" href="${secondary[0]}">${secondary[1]}</a>
      </div>
    </section>`;
  if (xp > 0) confetti(lang);
  view.querySelector('.btn').focus();
}

// ---------- navegación ----------
let keyHandler = null;
document.addEventListener('keydown', (e) => {
  if (keyHandler && !e.metaKey && !e.ctrlKey && !e.altKey && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) keyHandler(e);
});

function route() {
  keyHandler = null;
  voice.stop();
  document.querySelectorAll('.confetti').forEach((c) => c.remove());
  // Rutas: #lang-ko, #unit-ko-2, #learn-ko-2, #quiz-ko-2, #review, #progress, #ajustes
  const p = location.hash.slice(1).split('-');
  if (p[0] === 'unit') unitPage(p[1], +p[2]);
  else if (p[0] === 'lang') langPage(p[1]);
  else if (p[0] === 'learn') learn(p[1], +p[2]);
  else if (p[0] === 'quiz') unitQuiz(p[1], +p[2]);
  else if (p[0] === 'review') review();
  else if (p[0] === 'progress') progress();
  else if (p[0] === 'ajustes') settings();
  else home();
  window.scrollTo(0, 0);
  const h = view.querySelector('h1');
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}

window.addEventListener('hashchange', route);
// Las voces cargan de forma asíncrona: repinta una vez cuando lleguen (solo fuera de una sesión).
let repainted = false;
voice.onVoicesChanged(() => { if (!repainted && !keyHandler) { repainted = true; route(); } });
route();

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
