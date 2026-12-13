// Camino serpenteante de unidades de un idioma; al final de cada nivel, su diálogo.
import * as store from '../store.js';
import { scene } from '../scenes.js';
import { LANGS, DONE_AT, keysOf, langKeys, levelUnits, nextUnit, unlocked, dialogOpen } from '../content.js';
import { view, esc, gl, ring, unitIcon, setTheme, updateNav } from '../ui.js';
import { home } from './home.js';
import { studyTabs } from './study.js';

// Posiciones horizontales del camino (en % del ancho).
const WIND = [50, 72, 80, 68, 46, 26, 18, 30];
const ROW = 118;

export const dialogScore = (lang, li) => store.getSetting(`dlg:${lang.id}-${li}`, 0);

export function langPage(id) {
  const lang = LANGS[id];
  if (!lang) return home();
  setTheme(lang);
  updateNav('home');
  const next = nextUnit(lang);
  view.innerHTML = `
    <header class="lang-hero">
      ${scene[id]()}
      <a class="back" href="#inicio" aria-label="Volver al inicio">‹</a>
      <div class="hero-text">
        <span class="${gl(lang)} hero-glyph" aria-hidden="true">${lang.glyph}</span>
        <div><h1>${lang.name}</h1><p>${lang.native}, ${store.learnedCount(langKeys(lang))} de ${langKeys(lang).length} palabras</p></div>
      </div>
    </header>
    ${studyTabs(lang, 'lang')}
    ${lang.levels.map((lv, li) => {
      const units = levelUnits(lang, li);
      const dialog = lang.dialogs[li];
      const stops = units.length + (dialog ? 1 : 0);
      const pts = Array.from({ length: stops }, (_, k) => [WIND[((units[0].idx) + k) % WIND.length], k * ROW + 84]);
      const d = pts.map(([x, y], k) => (k === 0 ? `M${x} ${y}` : `C${pts[k - 1][0]} ${y - ROW / 2} ${x} ${pts[k - 1][1] + ROW / 2} ${x} ${y}`)).join(' ');
      const h = stops * ROW + 36;
      return `<section class="level">
        <h2><span class="level-num">Nivel ${li + 1}</span> ${esc(lv.title)}</h2>
        <div class="trail" style="height:${h}px">
          <svg class="trail-line" viewBox="0 0 100 ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>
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
          ${dialog ? (() => {
            const [x, y] = pts[units.length];
            const open = dialogOpen(lang, li);
            const score = dialogScore(lang, li);
            return `<li class="node node-dialog ${score >= 0.8 ? 'is-done' : open ? '' : 'is-locked'}" style="left:${x}%;top:${y}px">
              <a href="#dialog-${id}-${li}" aria-label="Diálogo: ${esc(dialog.title)}${open ? '' : ' (bloqueado)'}">
                ${ring(score, `var(--${id})`, `<span class="node-icon">${open ? '💬' : '🔒'}</span>`)}
                <span class="node-title">Diálogo: ${esc(dialog.title)}</span>
              </a>
            </li>`;
          })() : ''}
          </ol>
        </div>
      </section>`;
    }).join('')}`;
}
