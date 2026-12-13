import * as store from '../store.js';
import { scene } from '../scenes.js';
import { LANGS, ALL, keysOf, langKeys } from '../content.js';
import { view, esc, plural, gl, ring, unitIcon, setTheme, updateNav, weekStrip } from '../ui.js';
import { installCard, bindInstall } from '../install.js';

// Retos que cuentan en el resumen (el cuarto, carácter o pronunciación, según el idioma).
const RETOS = (id) => ['wordle', 'frase', 'reloj', ['zh', 'ja'].includes(id) ? 'char' : 'speak'];

// Aviso dentro de la app: pasada la hora del recordatorio, si aún no has cumplido la meta de hoy.
function reminderBanner(goal) {
  const at = store.getSetting('remindAt', '19:00');
  const now = new Date();
  const [h, m] = at.split(':').map(Number);
  if (goal >= 1 || now.getHours() * 60 + now.getMinutes() < h * 60 + m) return '';
  return `<p class="notice remind-banner">⏰ Son más de las ${esc(at)} y aún no has llegado a tu meta de hoy. ¡Unos minutos bastan!</p>`;
}

export function home() {
  setTheme(null);
  updateNav('home');
  const { xp, streak, best, todayWords } = store.stats();
  const target = store.dailyWords();
  const goal = Math.min(todayWords / target, 1);
  const due = store.dueKeys().length;
  const fresh = store.newToday();
  const limit = store.newLimit();
  const last = store.getSetting('last');
  const lastLang = last && LANGS[last.lang];
  const lastUnit = lastLang?.units[last.unit];
  view.innerHTML = `
    <header class="home-head">
      <div class="goal">
        ${ring(goal, 'var(--gold)', `<b>${todayWords}</b>`, 'ring-sm')}
        <p><b>${goal >= 1 ? '¡Meta de hoy cumplida!' : 'Meta de hoy'}</b><br><span class="muted">${Math.min(todayWords, target)} de ${plural(target, 'palabra', 'palabras')}</span></p>
      </div>
      <div class="chips">
        <a class="chip chip-set" href="#ajustes" title="Ajustes: tema e instalar la app" aria-label="Ajustes">⚙️</a>
        ${store.profile() ? `<a class="chip chip-me" href="#perfil" title="Perfil: ${esc(store.profile().name)}" aria-label="Perfil: ${esc(store.profile().name)}">${esc(store.profile().avatar)}</a>` : ''}
        <span class="chip" title="Días seguidos practicando (mejor racha: ${best})">🔥 <b>${streak}</b></span>
        <span class="chip" title="Experiencia total">⭐ <b>${xp}</b></span>
        <span class="chip ${fresh >= limit ? 'chip-full' : ''}" title="Palabras nuevas hoy (límite ${limit})">🌱 <b>${fresh}</b>/${limit}</span>
      </div>
    </header>
    ${reminderBanner(goal)}
    <div data-install-slot>${installCard()}</div>
    ${weekStrip()}
    ${lastUnit ? `<a class="continue" href="#learn-${lastLang.id}-${lastUnit.idx}">
      ${ring(store.mastery(keysOf(lastUnit)), `var(--${lastLang.id})`, unitIcon(lastLang, lastUnit), 'ring-sm')}
      <span><span class="muted">Continuar con ${lastLang.name.toLowerCase()}</span><br><b>${esc(lastUnit.title)}</b></span>
    </a>` : ''}
    <section class="retos-home" aria-label="Retos de hoy">
      <h2>🎯 Retos de hoy</h2>
      <ul>${ALL.map((l) => {
        const n = RETOS(l.id).filter((k) => store.getChallenge(l.id, k)?.done).length;
        return `<li><a href="#retos-${l.id}" class="${n === 4 ? 'is-done' : ''}"><span class="${gl(l)}" aria-hidden="true">${l.glyph}</span> ${l.name}<span class="muted">${n}/4</span></a></li>`;
      }).join('')}</ul>
    </section>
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
  bindInstall(view);
}
