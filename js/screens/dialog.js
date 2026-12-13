// Diálogo de final de nivel: lectura con audio y después ejercicio de huecos.
import * as store from '../store.js';
import * as voice from '../speech.js';
import { LANGS, dialogOpen, levelTag } from '../content.js';
import { gapQuestions, quiz } from '../exercises.js';
import { view, esc, word, rom, speakerBtn, setTheme, updateNav, toneLegend } from '../ui.js';
import { home } from './home.js';
import { reportButton, wireReport } from '../report.js';
import { dialogScore } from './path.js';

let playing = 0; // cada "Escuchar todo" lleva un número; si cambia, la reproducción anterior se detiene

export function dialogPage(id, li) {
  const lang = LANGS[id];
  const dialog = lang?.dialogs[li];
  if (!dialog) return home();
  setTheme(lang);
  updateNav('home');
  const first = dialog.lines[0].who;
  const showEs = store.getSetting('dlgEs', true);
  const score = dialogScore(lang, li);
  view.innerHTML = `
    <header class="sub-head">
      <a class="back" href="#lang-${id}" aria-label="Volver a ${lang.name}">‹</a>
      <div><p class="muted">${lang.name}, diálogo de ${levelTag(lang, li)}</p><h1>${esc(dialog.title)}</h1></div>
    </header>
    ${dialogOpen(lang, li) ? '' : '<p class="notice">🔒 Este diálogo usa las palabras de todo el nivel. Puedes leerlo ya, pero será más fácil al terminar las unidades.</p>'}
    ${dialog.intro ? `<p class="hint">${esc(dialog.intro)}</p>` : ''}
    <div class="chat-tools">
      <button class="btn btn-small" data-all>▶ Escuchar todo</button>
      <label class="switch"><input type="checkbox" data-es ${showEs ? 'checked' : ''}> Traducción</label>
    </div>
    ${toneLegend(lang)}
    <div class="chat ${showEs ? '' : 'hide-es'}">
      ${dialog.lines.map((l, i) => `<div class="msg ${l.who === first ? 'left' : 'right'}" data-l="${i}">
        <span class="who">${esc(dialog.people[l.who])}</span>
        <div class="bubble-msg">
          ${word(lang, l.t, l.r)}
          ${rom(lang, l.r)}
          <span class="msg-es">${esc(l.es)}</span>
        </div>
        ${speakerBtn(lang, l.t)}
      </div>`).join('')}
    </div>
    ${reportButton(`${lang.name}, diálogo de ${levelTag(lang, li)}, «${dialog.title}»`)}
    <div class="actions sticky">
      <a class="btn btn-ghost" href="#lang-${id}">Volver</a>
      <a class="btn" href="#gaps-${id}-${li}">${score ? `Practicar (${Math.round(score * 100)}%)` : 'Practicar huecos'}</a>
    </div>`;
  wireReport(view);
  const chat = view.querySelector('.chat');
  const lines = [...chat.querySelectorAll('.msg')];
  const speakLine = (i) => {
    lines.forEach((m) => m.classList.toggle('speaking', m === lines[i]));
    return voice.speak(dialog.lines[i].t, lang.voice).then(() => lines[i].classList.remove('speaking'));
  };
  lines.forEach((m, i) => m.querySelector('[data-speak]').addEventListener('click', () => { playing++; speakLine(i); }));
  view.querySelector('[data-es]').addEventListener('change', (e) => {
    store.setSetting('dlgEs', e.target.checked);
    chat.classList.toggle('hide-es', !e.target.checked);
  });
  const all = view.querySelector('[data-all]');
  all.disabled = !voice.canSpeak(lang.voice, dialog.lines[0].t);
  all.addEventListener('click', async () => {
    const me = ++playing;
    for (let i = 0; i < lines.length && me === playing; i++) {
      lines[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      await speakLine(i);
      await new Promise((r) => setTimeout(r, 350));
    }
  });
}

export function gapsPage(id, li) {
  const lang = LANGS[id];
  const dialog = lang?.dialogs[li];
  if (!dialog) return home();
  quiz(gapQuestions(lang, dialog), {
    back: `#dialog-${id}-${li}`, backLabel: 'Volver al diálogo',
    onEnd: (right, n) => store.setSetting(`dlg:${id}-${li}`, Math.max(dialogScore(lang, li), right / n)),
  });
}
