// Camino de un idioma por niveles MCER (A1…C2): en cada uno, sus temas con unidades y diálogo, y al final el examen.
import * as store from '../store.js';
import { scene } from '../scenes.js';
import { LANGS, DONE_AT, EXAM_PASS, keysOf, langKeys, levelUnits, nextUnit, unlocked, dialogOpen, examScore } from '../content.js';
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
    ${lang.bands.map((band) => {
      if (!band.levels.length) {
        return `<section class="band band-soon" aria-label="Nivel ${band.id}, en preparación">
          <header class="band-head"><span class="band-id">${band.id}</span><div><h2>${esc(band.name)}</h2><p class="muted">${esc(band.desc)}</p></div><span class="tag">Próximamente</span></header>
        </section>`;
      }
      const bandKeys = band.levels.flatMap((li) => levelUnits(lang, li)).flatMap(keysOf);
      const m = store.mastery(bandKeys);
      const score = examScore(lang, band);
      return `<section class="band" id="band-${band.id}">
        <header class="band-head"><span class="band-id">${band.id}</span><div><h2>${esc(band.name)}</h2><p class="muted">${esc(band.desc)}</p></div>
          ${score >= EXAM_PASS ? '<span class="tag tag-ok">🎓 Aprobado</span>' : `<span class="tag">${Math.round(m * 100)} %</span>`}</header>
        ${band.levels.map((li) => levelTrail(lang, li, next)).join('')}
        <a class="exam-card ${score >= EXAM_PASS ? 'is-done' : ''}" href="#exam-${id}-${band.id}">
          <span class="exam-icon" aria-hidden="true">🎓</span>
          <span><b>Examen ${band.id}</b><br><span class="muted">${score ? `Mejor nota: ${Math.round(score * 100)} %` : `Vocabulario, gramática, lectura y escucha de todo el ${band.id}`}</span></span>
          <span class="btn btn-small">${score >= EXAM_PASS ? 'Repetir' : 'Hacer'}</span>
        </a>
      </section>`;
    }).join('')}`;
}

function levelTrail(lang, li, next) {
  const { id } = lang;
  const lv = lang.levels[li];
  const units = levelUnits(lang, li);
  const dialog = lang.dialogs[li];
  const stops = units.length + (dialog ? 1 : 0);
  const pts = Array.from({ length: stops }, (_, k) => [WIND[((units[0].idx) + k) % WIND.length], k * ROW + 84]);
  const d = pts.map(([x, y], k) => (k === 0 ? `M${x} ${y}` : `C${pts[k - 1][0]} ${y - ROW / 2} ${x} ${pts[k - 1][1] + ROW / 2} ${x} ${y}`)).join(' ');
  const h = stops * ROW + 36;
  return `<section class="level">
    <h2><span class="level-num">Tema ${li + 1}</span> ${esc(lv.title)}</h2>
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
}
