// Retos diarios de cada idioma: palabra del día (estilo Wordle), frase del día, contrarreloj y
// un reto propio del idioma (carácter del día en chino y japonés; pronunciar la frase del día en coreano y sueco).
// Todos cambian a medianoche (hora local) y son los mismos para cualquiera ese día.
// Rutas: #retos-ko, #wordle-ko, #frase-ko, #reloj-ko (y #wdaily-zh, #sdaily-ko en writing.js y speak.js).
import * as store from '../store.js';
import { LANGS, unlocked } from '../content.js';
import { quiz } from '../exercises.js';
import { TRIES, targetTiles, guessTiles, score, pickDaily, shareGrid, TONE_MARK, NO_INITIAL } from '../wordle.js';
import { view, esc, gl, word, rom, speakerBtn, say, shuffle, plural, setTheme, setKeys, finish } from '../ui.js';
import { page } from './study.js';
import { home } from './home.js';
import { dailyChar } from './writing.js';

const seed = (id, kind) => `${id}:${store.today()}:${kind}`;
const DAY_NAME = () => new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });

// ---------- portada ----------
export function retosPage(id) {
  const lang = page(id, 'retos', 'Retos diarios', `Retos de hoy, ${DAY_NAME()}. Cambian cada día a medianoche.`);
  if (!lang) return home();
  const st = (k) => store.getChallenge(id, k);
  const wordle = st('wordle');
  const frase = st('frase');
  const reloj = st('reloj');
  const extra = ['zh', 'ja'].includes(id)
    ? { k: 'char', href: `#wdaily-${id}`, icon: '✍️', title: 'Carácter del día', desc: `Traza ${esc(dailyChar(lang) || '')} en su orden de trazos.` }
    : { k: 'speak', href: `#sdaily-${id}`, icon: '🎙️', title: 'Pronuncia la frase del día', desc: 'Escucha al nativo, grábate y compara la entonación.' };
  const cards = [
    { k: 'wordle', href: `#wordle-${id}`, icon: '🟩', title: 'Palabra del día', desc: { ko: 'Adivina la palabra letra a letra (jamo).', zh: 'Adivina la palabra: inicial, final y tono de cada sílaba.', ja: 'Adivina la palabra kana a kana.', sv: 'Adivina la palabra letra a letra.' }[id],
      state: wordle?.done ? (wordle.won ? `✓ En ${wordle.guesses.length}/${TRIES}` : '✗ Mañana más') : wordle?.guesses?.length ? `${wordle.guesses.length}/${TRIES}` : '' },
    { k: 'frase', href: `#frase-${id}`, icon: '🧩', title: 'Frase del día', desc: 'Ordena las piezas de una frase del curso.', state: frase?.done ? (frase.ok ? '✓ Bien' : '✓ Hecha') : '' },
    { k: 'reloj', href: `#reloj-${id}`, icon: '⏱️', title: 'Contrarreloj', desc: '¿Cuántas palabras reconoces en 60 segundos?', state: reloj?.done ? `✓ ${reloj.best} aciertos` : '' },
    { ...extra, state: st(extra.k)?.done ? '✓ Hecho' : '' },
  ];
  const n = cards.filter((c) => c.state.startsWith('✓') || c.state.startsWith('✗')).length;
  const streak = store.challengeStreak(id);
  view.querySelector('.study-body').innerHTML = `
    <div class="retos-top">
      <p><b>${n} de ${cards.length}</b> hechos hoy</p>
      ${streak ? `<span class="chip" title="Días seguidos con algún reto">🔥 ${plural(streak, 'día', 'días')}</span>` : ''}
    </div>
    <ul class="retos">${cards.map((c) => `<li><a class="reto ${c.state ? 'is-done' : ''}" href="${c.href}">
      <span class="reto-icon" aria-hidden="true">${c.icon}</span>
      <span><b>${c.title}</b><br><span class="muted">${c.desc}</span></span>
      <span class="reto-state">${c.state || 'Jugar ›'}</span>
    </a></li>`).join('')}</ul>`;
}

// ---------- palabra del día ----------
export function wordlePool(lang) {
  const seen = new Set();
  return lang.units.flatMap((u) => u.items).filter((it) => !seen.has(it.t) && seen.add(it.t) && targetTiles(lang.id, it));
}
export const dailyWord = (lang) => pickDaily(wordlePool(lang), seed(lang.id, 'wordle'));

const tileText = (id, t, i) => (id === 'zh' && i % 3 === 2 ? `${t}${TONE_MARK[t]}` : t === NO_INITIAL ? '·' : t);
const KEYS = {
  sv: ['qwertyuiopå', 'asdfghjklöä', 'zxcvbnm'],
  ko: ['ㅂㅈㄷㄱㅅㅁㄴㅇㄹㅎ', 'ㅃㅉㄸㄲㅆㅋㅌㅊㅍ', 'ㅛㅕㅑㅐㅔㅗㅓㅏㅣ', 'ㅠㅜㅡㅒㅖㅘㅝㅚㅟㅢ'],
};
const UNIT = { ko: 'letras (jamo)', ja: 'kana', zh: 'fichas', sv: 'letras' };
const RULES = {
  ko: 'Escribe en Hangul (o con el teclado de abajo). Cada sílaba se separa en sus letras: 사과 = ㅅ ㅏ ㄱ ㅘ.',
  ja: 'Escribe en kana o en rōmaji (gakkou, ko-hi-). Cada ficha es un kana; っ y ー cuentan como uno.',
  zh: 'Escribe en pinyin con tonos (ni3 hao3 o nǐ hǎo). Cada sílaba son tres fichas: inicial, final y tono.',
  sv: 'Escribe la palabra en sueco (å, ä, ö en el teclado de abajo).',
};

export function wordlePage(id) {
  const lang = LANGS[id];
  if (!lang) return home();
  const item = dailyWord(lang);
  if (!item) return home();
  setTheme(lang);
  const target = targetTiles(id, item);
  let st = store.getChallenge(id, 'wordle');
  if (!st || st.t !== item.t) st = { t: item.t, guesses: [], done: false, won: false, hint: false };
  const save = () => store.setChallenge(id, 'wordle', st);
  const sylls = id === 'zh' ? 2 : id === 'ko' ? [...item.t].length : 0;

  const render = () => {
    const rows = st.guesses.map((g) => ({ g, s: score(g, target, id) }));
    const keyState = {};
    const rank = { ok: 3, near: 2, no: 1 };
    rows.forEach(({ g, s }) => g.forEach((t, i) => { if ((rank[s[i]] || 0) > (rank[keyState[t]] || 0)) keyState[t] = s[i]; }));
    view.innerHTML = `
      <header class="sub-head">
        <a class="back" href="#retos-${id}" aria-label="Volver a los retos">‹</a>
        <div><p class="muted">${lang.name} · ${DAY_NAME()}</p><h1>Palabra del día</h1></div>
      </header>
      <p class="hint">${target.length} ${UNIT[id]}${sylls ? `, ${sylls} sílabas` : ''}. ${RULES[id]} 🟩 en su sitio, 🟨 está en otro sitio${id === 'zh' ? ' (del mismo tipo)' : ''}, ⬜ no está.</p>
      <div class="wordle wordle-${id}" style="--n:${target.length}">
        ${id === 'zh' ? `<div class="wrow wlabels" aria-hidden="true">${target.map((_, i) => `<span>${['inicial', 'final', 'tono'][i % 3]}</span>`).join('')}</div>` : ''}
        ${Array.from({ length: TRIES }, (_, r) => {
          const row = rows[r];
          return `<div class="wrow" ${row ? `aria-label="Intento ${r + 1}: ${row.g.map((t, i) => `${t} ${{ ok: 'en su sitio', near: 'en otro sitio', no: 'no está' }[row.s[i]]}`).join(', ')}"` : 'aria-hidden="true"'}>
            ${target.map((_, i) => `<span class="wtile ${row ? row.s[i] : ''} ${id === 'zh' && i % 3 === 2 ? 'wtone' : ''}" lang="${lang.voice}">${row ? esc(tileText(id, row.g[i], i)) : ''}</span>`).join('')}
          </div>`;
        }).join('')}
      </div>
      ${st.done ? `<section class="wordle-end ${st.won ? 'is-ok' : 'is-ko'}">
        <p class="fb-title">${st.won ? `¡La adivinaste en ${st.guesses.length}!` : 'Esta vez no ha podido ser'}</p>
        <p class="fb-word">${word(lang, item.t, item.r)} ${rom(lang, item.r)} ${speakerBtn(lang, item.say || item.t)}</p>
        <p>${esc(item.es)}</p>
        <p class="muted">La palabra entra en tu repaso. Mañana, otra.</p>
        <div class="actions"><button class="btn btn-ghost" data-share>Copiar resultado</button><a class="btn" href="#retos-${id}">Más retos</a></div>
        <p class="muted" data-shared aria-live="polite"></p>
      </section>` : `<form class="type-form wordle-form" autocomplete="off">
        <label class="sr-only" for="wguess">Tu intento</label>
        <input id="wguess" class="type-input" lang="${lang.voice}" placeholder="${{ ko: '사과', ja: 'gakkou / がっこう', zh: 'ni3 hao3', sv: 'äpple' }[id]}" autocapitalize="off" autocorrect="off" spellcheck="false">
        <p class="type-retry" aria-live="polite" hidden></p>
        ${KEYS[id] ? `<div class="wkeys">${KEYS[id].map((r) => `<div>${[...r].map((k) => `<button type="button" class="wkey ${keyState[k] || ''}" data-k="${k}">${k}</button>`).join('')}</div>`).join('')}
          <div><button type="button" class="wkey wide" data-back aria-label="Borrar">⌫</button></div></div>` : ''}
        <div class="actions">
          <button type="button" class="btn btn-ghost" data-hint ${st.hint ? 'disabled' : ''}>${st.hint ? `Pista: ${esc(item.es)}` : 'Pista (significado)'}</button>
          <button class="btn">Probar</button>
        </div>
      </form>`}`;
    if (st.done) {
      view.querySelector('[data-speak]').addEventListener('click', () => say(lang, item));
      view.querySelector('[data-share]').addEventListener('click', async () => {
        const text = `Trío · ${lang.name} · ${store.today()} · ${st.won ? st.guesses.length : 'X'}/${TRIES}${st.hint ? ' (con pista)' : ''}\n${shareGrid(rows.map((r) => r.s))}`;
        const out = view.querySelector('[data-shared]');
        try { await navigator.clipboard.writeText(text); out.textContent = 'Copiado.'; } catch { out.textContent = text; }
      });
      return;
    }
    const form = view.querySelector('form');
    const input = form.querySelector('input');
    const err = form.querySelector('.type-retry');
    input.focus();
    form.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => { input.value += b.dataset.k; input.focus(); }));
    form.querySelector('[data-back]')?.addEventListener('click', () => { input.value = [...input.value].slice(0, -1).join(''); input.focus(); });
    form.querySelector('[data-hint]').addEventListener('click', () => { st.hint = true; save(); render(); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const res = guessTiles(id, input.value, target.length);
      if (res.error) { err.textContent = res.error; err.hidden = false; return; }
      st.guesses.push(res.tiles);
      st.won = res.tiles.every((t, i) => t === target[i]);
      st.done = st.won || st.guesses.length >= TRIES;
      if (st.done) {
        store.answer(item.key, st.won);
        store.addXp(st.won ? 20 : 5);
        say(lang, item);
      }
      save();
      render();
    });
  };
  render();
}

// ---------- frase del día ----------
export function frasePage(id) {
  const lang = LANGS[id];
  if (!lang) return home();
  const all = lang.units.flatMap((u) => u.sents);
  const s = pickDaily(all, seed(id, 'frase'));
  if (!s) return home();
  quiz([{ kind: 'build', lang, s }], {
    back: `#retos-${id}`, backLabel: 'Volver a los retos',
    onEnd: (right, n) => { if (!store.getChallenge(id, 'frase')?.done) store.setChallenge(id, 'frase', { done: true, ok: right === n }); },
  });
}

// ---------- contrarreloj: 60 segundos reconociendo palabras ----------
const SECONDS = 60;
export function relojPage(id) {
  const lang = LANGS[id];
  if (!lang) return home();
  setTheme(lang);
  const open = lang.units.filter((u) => unlocked(lang, u.idx)).flatMap((u) => u.items);
  const known = open.filter((it) => store.getItem(it.key)?.box > 0);
  const pool = known.length >= 12 ? known : open;
  const best = store.getSetting(`reloj:${id}`, 0);
  view.innerHTML = `
    <header class="sub-head"><a class="back" href="#retos-${id}" aria-label="Volver a los retos">‹</a><div><p class="muted">${lang.name}</p><h1>Contrarreloj</h1></div></header>
    <section class="empty">
      <p class="empty-glyph" aria-hidden="true">⏱️</p>
      <p><b>${SECONDS} segundos.</b> Elige el significado de cada palabra lo más rápido que puedas (teclas 1-4).</p>
      <p class="muted">${known.length >= 12 ? `Con las ${known.length} palabras que ya has aprendido.` : 'Con las palabras de las unidades abiertas.'}${best ? ` Tu récord: ${best}.` : ''}</p>
      <button class="btn" data-go>Empezar</button>
    </section>`;
  view.querySelector('[data-go]').addEventListener('click', () => run(lang, pool, best));
}

function run(lang, pool, best) {
  const id = lang.id;
  const end = Date.now() + SECONDS * 1000;
  let right = 0;
  let wrong = 0;
  let timer = null;
  const order = shuffle(pool);
  let k = 0;
  let over = false;
  const stop = () => {
    if (over) return;
    over = true;
    clearInterval(timer);
    setKeys(null);
    const prev = store.getChallenge(id, 'reloj');
    store.setChallenge(id, 'reloj', { done: true, best: Math.max(prev?.best || 0, right) });
    const record = right > best;
    if (record) store.setSetting(`reloj:${id}`, right);
    store.addXp(right * 2);
    finish({ lang, xp: right * 2, title: record ? '¡Nuevo récord!' : `${right} aciertos`, line: `${right} aciertos y ${wrong} fallos en ${SECONDS} segundos.${record || !best ? '' : ` Tu récord: ${best}.`}`, primary: [`#reloj-${id}`, 'Otra vez'], secondary: [`#retos-${id}`, 'Volver a los retos'] });
  };
  const next = () => {
    if (over || !view.querySelector('.clock, [data-go]')) return; // terminó o salió de la pantalla
    if (Date.now() >= end) return stop();
    const item = order[k++ % order.length];
    const others = shuffle(pool.filter((x) => x.es !== item.es)).slice(0, 3);
    const options = shuffle([item, ...others]);
    view.innerHTML = `
      <div class="session-top">
        <a class="close" href="#retos-${id}" aria-label="Salir">✕</a>
        <span class="meter session-meter clock" role="timer"><span style="width:${((end - Date.now()) / (SECONDS * 1000)) * 100}%"></span></span>
        <span class="muted count">✓ ${right}</span>
      </div>
      <section class="question"><p class="prompt">¿Qué significa?</p>${word(lang, item.t, item.r, 'big')}</section>
      <ol class="options">${options.map((o, i) => `<li><button class="option" data-i="${i}"><kbd>${i + 1}</kbd><span>${esc(o.es)}</span></button></li>`).join('')}</ol>`;
    let answered = false;
    const pick = (i) => {
      if (answered) return;
      answered = true;
      const ok = options[i] === item;
      if (ok) right++; else wrong++;
      const btns = view.querySelectorAll('.option');
      btns[i].classList.add(ok ? 'correct' : 'wrong');
      if (!ok) btns[options.indexOf(item)].classList.add('correct');
      setTimeout(next, ok ? 180 : 650);
    };
    view.querySelectorAll('.option').forEach((b) => b.addEventListener('click', () => pick(+b.dataset.i)));
    setKeys((e) => { const n = parseInt(e.key, 10); if (n >= 1 && n <= 4) pick(n - 1); });
  };
  timer = setInterval(() => {
    const bar = view.querySelector('.clock span');
    if (!bar) { clearInterval(timer); return; } // salió de la pantalla
    const left = end - Date.now();
    bar.style.width = `${Math.max(0, left / (SECONDS * 1000)) * 100}%`;
    if (left <= 0) stop();
  }, 250);
  next();
}

