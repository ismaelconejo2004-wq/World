// Escritura (chino y japonés): tabla de caracteres del curso, trazado con guía y práctica de memoria.
// Rutas: #write-ja (tabla), #wtrace-ja-3042 (trazar あ, código en hexadecimal), #wdrill-ja (de memoria), #wdaily-ja (carácter del día).
import * as store from '../store.js';
import { LANGS } from '../content.js';
import { hasStrokes, practice, animate } from '../hanzi.js';
import { toRomaji } from '../kana.js';
import { syllables } from '../tones.js';
import { pickDaily } from '../wordle.js';
import { view, esc, gl, word, rom, plural, shuffle, setTheme, finish } from '../ui.js';
import { page } from './study.js';
import { home } from './home.js';

const HIRAGANA = [...'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん'];
const KATAKANA = HIRAGANA.map((c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
const isHan = (c) => /\p{Script=Han}/u.test(c);
const isKana = (c) => /[ぁ-ヺ]/.test(c);
const hex = (c) => c.codePointAt(0).toString(16);

// Grupos de caracteres que se pueden trazar, en el orden del curso.
export function groups(lang) {
  const seen = new Set();
  const fromUnits = (units) => units.flatMap((u) => u.items.flatMap((it) => [...it.t]))
    .filter((c) => isHan(c) && !seen.has(c) && hasStrokes(c, lang.id) && seen.add(c));
  if (lang.id === 'ja') {
    return [
      { title: 'Hiragana', chars: HIRAGANA.filter((c) => hasStrokes(c, 'ja')) },
      { title: 'Katakana', chars: KATAKANA.filter((c) => hasStrokes(c, 'ja')) },
      { title: 'Kanji del curso', chars: fromUnits(lang.units) },
    ];
  }
  return lang.levels.map((lv, li) => ({ title: lv.title, chars: fromUnits(lang.units.filter((u) => u.level === li)) }))
    .filter((g) => g.chars.length);
}
const allChars = (lang) => groups(lang).flatMap((g) => g.chars);

// Lectura y palabras de ejemplo de un carácter.
export function charInfo(lang, ch) {
  const examples = lang.units.flatMap((u) => u.items).filter((it) => it.t.includes(ch)).slice(0, 3);
  let reading = '';
  if (isKana(ch)) reading = toRomaji(ch);
  else if (lang.id === 'zh' && examples[0]) {
    const han = [...examples[0].t].filter(isHan);
    reading = syllables(examples[0].r)[han.indexOf(ch)] || '';
  }
  return { reading, examples };
}

const done = (lang) => store.getSetting(`wr:${lang.id}`, {});
function saveTrace(lang, ch, mistakes) {
  const all = done(lang);
  all[ch] = Math.min(all[ch] ?? Infinity, mistakes);
  store.setSetting(`wr:${lang.id}`, all);
}

export function writePage(id) {
  const lang = page(id, 'write', 'Escritura', id === 'ja'
    ? 'Traza los kana y los kanji en su orden de trazos. Toca uno para practicarlo.'
    : 'Traza los caracteres del curso en su orden de trazos. Toca uno para practicarlo.');
  if (!lang || !['zh', 'ja'].includes(id)) return home();
  const traced = done(lang);
  const gs = groups(lang);
  const total = gs.reduce((n, g) => n + g.chars.length, 0);
  view.querySelector('.study-body').innerHTML = `
    <div class="write-top">
      <p><b>${Object.keys(traced).length}</b> de ${total} trazados</p>
      <a class="btn btn-small" href="#wdrill-${id}">Practicar de memoria</a>
    </div>
    ${gs.map((g, gi) => `<details class="write-group" ${gi === 0 || (id === 'ja' && gi < 2) ? 'open' : ''}>
      <summary>${esc(g.title)} <span class="muted">${g.chars.filter((c) => c in traced).length}/${g.chars.length}</span></summary>
      <ul class="char-grid">${g.chars.map((c) => `<li><a class="${gl(lang)} ${c in traced ? 'is-done' : ''}" href="#wtrace-${id}-${hex(c)}" lang="${lang.voice}" title="${esc(charInfo(lang, c).reading)}">${esc(c)}</a></li>`).join('')}</ul>
    </details>`).join('')}`;
}

// Trazar un carácter con su guía. daily: es el carácter del día (marca el reto al terminar).
export function tracePage(id, code, daily = false) {
  const lang = LANGS[id];
  const ch = code && String.fromCodePoint(parseInt(code, 16));
  if (!lang || !ch || !hasStrokes(ch, id)) return home();
  setTheme(lang);
  const list = allChars(lang);
  const i = list.indexOf(ch);
  const { reading, examples } = charInfo(lang, ch);
  const back = daily ? `#retos-${id}` : `#write-${id}`;
  view.innerHTML = `
    <header class="sub-head">
      <a class="back" href="${back}" aria-label="Volver">‹</a>
      <div><p class="muted">${daily ? 'Carácter del día' : 'Escritura'}</p><h1><span class="${gl(lang)}" lang="${lang.voice}">${esc(ch)}</span> ${reading ? `<span class="rom">${esc(reading)}</span>` : ''}</h1></div>
    </header>
    ${examples.length ? `<ul class="char-examples">${examples.map((it) => `<li>${word(lang, it.t, it.r)} ${rom(lang, it.r)} <span class="muted">${esc(it.es)}</span></li>`).join('')}</ul>` : ''}
    <div class="hz-stage"><div class="hz-box" aria-label="Zona para trazar"></div><p class="muted hz-step" aria-live="polite">Traza siguiendo el orden de los trazos. Si fallas dos veces, te marca el siguiente.</p></div>
    <div class="hz-demo" hidden></div>
    <div class="actions">
      <button class="btn btn-ghost" data-demo>Ver trazos</button>
      <button class="btn btn-ghost" data-again>Otra vez</button>
    </div>
    <nav class="trace-nav">
      ${!daily && i > 0 ? `<a class="btn btn-small btn-ghost" href="#wtrace-${id}-${hex(list[i - 1])}">‹ ${esc(list[i - 1])}</a>` : '<span></span>'}
      ${!daily && i < list.length - 1 ? `<a class="btn btn-small btn-ghost" href="#wtrace-${id}-${hex(list[i + 1])}">${esc(list[i + 1])} ›</a>` : ''}
    </nav>`;
  const box = view.querySelector('.hz-box');
  const step = view.querySelector('.hz-step');
  const start = () => practice(box, ch, {
    size: Math.min(300, view.clientWidth - 40), lang: id,
    done: (mistakes) => {
      saveTrace(lang, ch, mistakes);
      step.textContent = mistakes ? `¡Hecho! Con ${plural(mistakes, 'trazo fallado', 'trazos fallados')}.` : '¡Perfecto, sin un fallo!';
      if (daily && !store.getChallenge(id, 'char')?.done) {
        store.setChallenge(id, 'char', { done: true, ch, mistakes });
        store.addXp(10);
        step.textContent += ' Reto del día completado: +10 XP.';
      }
    },
  }).catch(() => { step.textContent = 'No se pudieron cargar los trazos.'; });
  start();
  view.querySelector('[data-again]').addEventListener('click', start);
  view.querySelector('[data-demo]').addEventListener('click', () => {
    const demo = view.querySelector('.hz-demo');
    demo.hidden = false;
    animate(demo, ch, 120, id).catch(() => {});
  });
}

export const dailyChar = (lang) => pickDaily(lang.id === 'ja' ? allChars(lang).filter(isHan).concat(HIRAGANA, KATAKANA).filter((c) => hasStrokes(c, 'ja')) : allChars(lang), `${lang.id}:${store.today()}:char`);
export function dailyTrace(id) {
  const lang = LANGS[id];
  if (!lang || !['zh', 'ja'].includes(id)) return home();
  tracePage(id, hex(dailyChar(lang)), true);
}

// De memoria: sin guía, solo la lectura y una palabra de ejemplo. 8 caracteres ya trazados (o del principio).
export function drillPage(id) {
  const lang = LANGS[id];
  if (!lang || !['zh', 'ja'].includes(id)) return home();
  const traced = Object.keys(done(lang));
  const pool = traced.length >= 4 ? traced : allChars(lang).slice(0, 12);
  const chars = shuffle(pool).slice(0, 8);
  let pos = 0;
  let clean = 0;
  setTheme(lang);
  const next = () => {
    if (pos >= chars.length) {
      store.addXp(clean * 5);
      return finish({ lang, xp: clean * 5, title: clean === chars.length ? '¡Perfecto!' : '¡Bien hecho!', line: `Escribiste ${clean} de ${chars.length} con dos fallos o menos.`, primary: [`#wdrill-${id}`, 'Otra ronda'], secondary: [`#write-${id}`, 'Volver a la tabla'] });
    }
    const ch = chars[pos];
    const { reading, examples } = charInfo(lang, ch);
    const ex = examples[0];
    view.innerHTML = `
      <div class="session-top">
        <a class="close" href="#write-${id}" aria-label="Salir">✕</a>
        <span class="meter session-meter"><span style="width:${(pos / chars.length) * 100}%"></span></span>
        <span class="muted count">${pos + 1}/${chars.length}</span>
      </div>
      <section class="question">
        <p class="prompt">Escríbelo de memoria</p>
        <div class="es-prompt">${reading ? `<span class="rom rom-lg">${esc(reading)}</span>` : ''}</div>
        ${ex ? `<p class="muted">como en ${esc(ex.es.toLowerCase())} (${esc(ex.r)})</p>` : ''}
      </section>
      <div class="hz-stage"><div class="hz-box"></div><p class="muted hz-step" aria-live="polite">Sin guía: tras tres fallos te marca el trazo.</p></div>
      <div class="actions"><button class="btn btn-ghost" data-skip>Saltar</button></div>`;
    view.querySelector('[data-skip]').addEventListener('click', () => { pos++; next(); });
    practice(view.querySelector('.hz-box'), ch, {
      size: Math.min(280, view.clientWidth - 40), lang: id, outline: false,
      done: (m) => { saveTrace(lang, ch, m); if (m <= 2) clean++; setTimeout(() => { pos++; next(); }, 700); },
    }).catch(() => { pos++; next(); });
  };
  next();
}
