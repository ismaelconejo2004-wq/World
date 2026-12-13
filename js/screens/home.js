import * as store from '../store.js';
import { scene } from '../scenes.js';
import { LANGS, ALL, keysOf, langKeys } from '../content.js';
import { view, esc, plural, gl, ring, unitIcon, setTheme, updateNav, weekStrip } from '../ui.js';

export function home() {
  setTheme(null);
  updateNav('home');
  const { xp, streak, todayXp } = store.stats();
  const goal = Math.min(todayXp / store.DAILY_GOAL, 1);
  const due = store.dueKeys().length;
  const fresh = store.newToday();
  const limit = store.newLimit();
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
        <span class="chip ${fresh >= limit ? 'chip-full' : ''}" title="Palabras nuevas hoy (límite ${limit})">🌱 <b>${fresh}</b>/${limit}</span>
      </div>
    </header>
    ${weekStrip()}
    ${lastUnit ? `<a class="continue" href="#learn-${lastLang.id}-${lastUnit.idx}">
      ${ring(store.mastery(keysOf(lastUnit)), `var(--${lastLang.id})`, unitIcon(lastLang, lastUnit), 'ring-sm')}
      <span><span class="muted">Continuar con ${lastLang.name.toLowerCase()}</span><br><b>${esc(lastUnit.title)}</b></span>
    </a>` : ''}
    <h1>¿Qué idioma practicas hoy?</h1>
    <ul class="lang-list">
      ${ALL.map((l) => {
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
    ${due ? `<a class="review-banner" href="#review"><b>${plural(due, 'repaso pendiente', 'repasos pendientes')} para repasar</b><span class="btn btn-small">Repasar</span></a>` : ''}`;
}
