// Lección: explicación de la unidad y tarjetas que se giran.
// Las tarjetas solo presentan palabras: no suben de nivel hasta acertarlas en un ejercicio.
import * as store from '../store.js';
import * as voice from '../speech.js';
import { LANGS } from '../content.js';
import { hasStrokes, openStrokes } from '../hanzi.js';
import { view, esc, plural, word, rom, picture, ring, unitIcon, speakerBtn, say, setTheme, setKeys, updateNav, progressBar, finish, shuffle, toneLegend } from '../ui.js';
import { noteExamples, exampleSpeech } from './unit.js';
import { home } from './home.js';

export function learn(id, u) {
  const lang = LANGS[id];
  const unit = lang?.units[u];
  if (!unit) return home();
  setTheme(lang);
  updateNav(null);
  store.setSetting('last', { lang: id, unit: u });
  const queue = shuffle(unit.items.map((_, i) => i));
  const total = queue.length;
  const unseen = unit.items.filter((it) => !store.getItem(it.key)).length;
  const overLimit = unseen > 0 && store.newToday() >= store.newLimit();
  let pos = unit.note || overLimit ? -1 : 0; // -1 = pantalla de explicación
  const again = new Set(); // tarjetas marcadas "aún no": vuelven una vez al final

  const limitNotice = () => (overLimit ? `<p class="notice">Hoy ya has visto ${plural(store.newToday(), 'palabra nueva', 'palabras nuevas')} (tu límite es ${store.newLimit()}). Puedes seguir, pero lo fijarás mejor si repasas primero.
    <a class="btn btn-small" href="#review">Repasar</a></p>` : '');

  const render = () => {
    if (pos === -1) {
      view.innerHTML = `
        ${progressBar(0, total, `#unit-${id}-${u}`)}
        <section class="intro">
          ${ring(0, `var(--${id})`, unitIcon(lang, unit), 'ring-lg')}
          <h1>${esc(unit.title)}</h1>
          ${limitNotice()}
          ${unit.note ? `<div class="intro-note">
            <p>${esc(unit.note.text)}</p>
            ${noteExamples(lang, unit.note.ex, true)}
          </div>` : ''}
          ${toneLegend(lang)}
          <button class="btn" data-go>Ver las ${total} tarjetas</button>
        </section>`;
      view.querySelector('[data-go]').addEventListener('click', () => { pos = 0; render(); });
      view.querySelectorAll('[data-ex]').forEach((b) => b.addEventListener('click', () => voice.speak(exampleSpeech(unit.note.ex[b.dataset.ex][0]), lang.voice)));
      setKeys((e) => { if (e.key === 'Enter') { pos = 0; render(); } });
      return;
    }
    if (pos >= queue.length) {
      const xp = total * 2;
      store.addXp(xp);
      return finish({
        lang, title: '¡Tarjetas vistas!', xp,
        line: again.size ? `Marcaste ${plural(again.size, 'palabra', 'palabras')} para repasar. Ahora practica: así es como suben de nivel.` : 'Ahora practica: las palabras suben de nivel cuando las aciertas en los ejercicios.',
        primary: [`#quiz-${id}-${u}`, 'Practicar'], secondary: [`#unit-${id}-${u}`, 'Volver a la unidad'],
      });
    }
    const it = unit.items[queue[pos]];
    store.markSeen(it.key);
    const strokes = (lang.id === 'zh' || lang.id === 'ja') && hasStrokes(it.t, lang.id);
    view.innerHTML = `
      ${progressBar(Math.min(pos, total - 1), total, `#unit-${id}-${u}`)}
      <div class="card-stage">
        <button class="flash" aria-label="Girar tarjeta">
          <span class="flash-inner">
            <span class="face face-front">
              ${picture(it, 'pic-lg')}
              ${word(lang, it.t, it.r, 'big')}
              ${rom(lang, it.r)}
              <span class="muted tap">Toca para ver qué significa</span>
            </span>
            <span class="face face-back">
              ${picture(it, 'pic-md')}
              ${word(lang, it.t, it.r, 'mid')}
              <span class="meaning">${esc(it.es)}</span>
              ${rom(lang, it.r)}
            </span>
          </span>
        </button>
        <div class="speak-row">${speakerBtn(lang, it.say || it.t, 'speak-lg')}<button class="link" data-slow>Más despacio</button>${strokes ? '<button class="link" data-strokes>Ver trazos</button>' : ''}</div>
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
    view.querySelector('[data-strokes]')?.addEventListener('click', () => openStrokes(it.t, `${it.t} ${it.r}`, lang.id));
    row.querySelectorAll('[data-know]').forEach((b) => b.addEventListener('click', () => {
      // "Aún no": la tarjeta vuelve al final del mazo (una sola vez).
      if (b.dataset.know === '0' && !again.has(queue[pos])) { again.add(queue[pos]); queue.push(queue[pos]); }
      pos++;
      render();
    }));
    setKeys((e) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (row.hidden) flip(); }
      else if (!row.hidden && (e.key === '1' || e.key === 'ArrowLeft')) row.querySelector('[data-know="0"]').click();
      else if (!row.hidden && (e.key === '2' || e.key === 'ArrowRight')) row.querySelector('[data-know="1"]').click();
    });
    say(lang, it);
  };
  render();
}
