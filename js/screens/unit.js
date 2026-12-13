// Página de una unidad: explicación, palabras con audio y frases.
import * as store from '../store.js';
import * as voice from '../speech.js';
import { LANGS, keysOf, unlocked, sentenceText, sentenceTones, levelTag } from '../content.js';
import { hasStrokes, openStrokes } from '../hanzi.js';
import { view, esc, gl, word, rom, sentence, picture, ring, unitIcon, speakerBtn, say, setTheme, updateNav, toneLegend } from '../ui.js';
import { home } from './home.js';
import { reportButton, wireReport } from '../report.js';

// Ejemplo de una nota: "好 = 女 + 子" → se pronuncia lo de antes de "="; "가다 → 가요" lo de después de "→".
export const exampleSpeech = (raw) => (raw.includes('→') ? raw.split('→').pop() : raw.split('=')[0]).trim();

export function noteExamples(lang, ex = [], clickable = false) {
  return ex.map(([t, r, es], i) => `<p class="ex">${clickable ? `<button class="link-say" data-ex="${i}">` : ''}${word(lang, t, r)}${clickable ? '</button>' : ''} ${rom(lang, r)}<br>${esc(es)}</p>`).join('');
}

function noteBlock(lang, unit, open = false) {
  if (!unit.note) return '';
  return `<details class="note" ${open ? 'open' : ''}>
    <summary>Cómo funciona</summary>
    <p>${esc(unit.note.text)}</p>
    ${noteExamples(lang, unit.note.ex, true)}
  </details>`;
}

export function unitPage(id, u) {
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
      <div><p class="muted">${lang.name}, ${levelTag(lang, unit.level)}</p><h1>${esc(unit.title)}</h1></div>
    </header>
    ${open ? '' : `<p class="notice">🔒 Te recomendamos terminar antes «${esc(lang.units[u - 1].title)}». Si ya sabes esto, puedes empezar igualmente.</p>`}
    ${unit.hint ? `<p class="hint">${esc(unit.hint)}</p>` : ''}
    ${noteBlock(lang, unit, !store.learnedCount(keysOf(unit)))}
    ${toneLegend(lang)}
    <ul class="cards">
      ${unit.items.map((it, i) => {
        const box = store.getItem(it.key)?.box || 0;
        const strokes = (lang.id === 'zh' || lang.id === 'ja') && hasStrokes(it.t, lang.id);
        return `<li class="wcard ${it.p ? 'has-pic' : ''}" data-i="${i}">
          ${picture(it)}
          ${word(lang, it.t, it.r, 'wcard-t')}
          ${rom(lang, it.r)}
          <span class="wcard-es">${esc(it.es)}</span>
          <span class="pips" aria-label="Memoria ${box} de ${store.MAX_BOX}">${'<i class="on"></i>'.repeat(box)}${'<i></i>'.repeat(store.MAX_BOX - box)}</span>
          <span class="wcard-tools">
            ${strokes ? `<button class="speak" data-strokes aria-label="Ver el orden de trazos de ${esc(it.t)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>` : ''}
            ${speakerBtn(lang, it.say || it.t)}
          </span>
        </li>`;
      }).join('')}
    </ul>
    ${unit.sents.length ? `<h2 class="section-title">Frases</h2>
    <ul class="sentences">
      ${unit.sents.map((s, i) => `<li data-s="${i}">
        <span>${sentence(lang, s, sentenceTones(lang, s))}<br><span class="muted">${esc(s.es)}</span></span>
        ${speakerBtn(lang, sentenceText(lang, s))}
      </li>`).join('')}
    </ul>` : ''}
    ${reportButton(`${lang.name}, ${levelTag(lang, unit.level)}, unidad «${unit.title}»`)}
    <div class="actions sticky">
      <a class="btn btn-ghost" href="#learn-${id}-${u}">Lección</a>
      <a class="btn" href="#quiz-${id}-${u}">Practicar</a>
    </div>`;
  wireReport(view);
  view.querySelectorAll('.wcard').forEach((c) => {
    const it = unit.items[c.dataset.i];
    c.querySelector('[data-speak]').addEventListener('click', () => say(lang, it));
    c.querySelector('[data-strokes]')?.addEventListener('click', () => openStrokes(it.t, `${it.t} ${it.r}: ${it.es}`, lang.id));
  });
  view.querySelectorAll('.sentences li').forEach((li) => li.querySelector('[data-speak]').addEventListener('click', () => voice.speak(sentenceText(lang, unit.sents[li.dataset.s]), lang.voice)));
  view.querySelectorAll('.note [data-ex]').forEach((b) => b.addEventListener('click', () => voice.speak(exampleSpeech(unit.note.ex[b.dataset.ex][0]), lang.voice)));
}
