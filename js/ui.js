// Piezas de interfaz compartidas por todas las pantallas.
import * as store from './store.js';
import * as voice from './speech.js';
import { scene } from './scenes.js';
import { DONE_AT, furigana } from './content.js';
import { charTones, hanHtml, pinyinHtml } from './tones.js';
import { themeAttr, barColor } from './themes.js';

export const view = document.getElementById('view');
const nav = document.getElementById('nav');

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
export const gl = (lang) => `glyph glyph-${lang.id}`;
const isColor = (p) => p.startsWith('#');
const isEmoji = (s) => /\p{Extended_Pictographic}/u.test(s);
export { DONE_AT };

// ---------- teclado: cada pantalla puede registrar su atajo ----------
let keyHandler = null;
export const setKeys = (f) => { keyHandler = f; };
export const hasKeys = () => Boolean(keyHandler);
document.addEventListener('keydown', (e) => {
  if (keyHandler && !e.metaKey && !e.ctrlKey && !e.altKey && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) keyHandler(e);
});

// ---------- tema ----------
// El tema es un ajuste del perfil activo. Además del atributo para el CSS, pinta las barras del sistema
// (estado arriba y, en Android, la de navegación) del color del fondo para que no quede una franja de otro color.
const darkQuery = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;
export function applyTheme() {
  const t = store.getSetting('theme', 'auto');
  const attr = themeAttr(t);
  if (attr) document.documentElement.dataset.theme = attr;
  else delete document.documentElement.dataset.theme;
  const meta = document.querySelector('meta[name=theme-color]');
  if (meta) meta.content = barColor(t, Boolean(darkQuery?.matches));
}
darkQuery?.addEventListener?.('change', applyTheme);
export function setTheme(lang) { document.body.dataset.lang = lang ? lang.id : ''; }

export function updateNav(active) {
  const due = store.dueKeys().length;
  nav.hidden = active === null;
  nav.querySelectorAll('a').forEach((a) => a.toggleAttribute('aria-current', a.dataset.tab === active));
  const badge = nav.querySelector('.badge');
  badge.textContent = due;
  badge.hidden = due === 0;
}

// ---------- texto en el idioma ----------
const tonesOn = (lang) => lang.id === 'zh' && store.getSetting('tones', true);

// Furigana solo sobre la parte con kanji: el kana que coincide al principio y al final queda fuera
// (行きます / いきます → <ruby>行<rt>い</rt></ruby>きます).
const isKanaCh = (c) => /[\u3040-\u30FF]/.test(c);
function rubyHtml(text, kana) {
  const t = [...text];
  const k = [...kana];
  let a = 0;
  while (a < t.length - 1 && a < k.length - 1 && isKanaCh(t[a]) && t[a] === k[a]) a++;
  let z = 0;
  while (z < t.length - a - 1 && z < k.length - a - 1 && isKanaCh(t[t.length - 1 - z]) && t[t.length - 1 - z] === k[k.length - 1 - z]) z++;
  const mid = t.slice(a, t.length - z).join('');
  const rt = k.slice(a, k.length - z).join('');
  return `${esc(t.slice(0, a).join(''))}<ruby>${esc(mid)}<rt>${esc(rt)}</rt></ruby>${esc(t.slice(t.length - z).join(''))}`;
}

// Escritura de una palabra; en chino, cada carácter con el color de su tono; en japonés, con furigana
// (la del vocabulario del curso o la que se pase, p. ej. en las palabras de cultura).
export function word(lang, text, rom, cls = '', reading = '') {
  const tones = tonesOn(lang) ? charTones(text, rom) : null;
  const kana = lang.id === 'ja' ? reading || furigana(lang, text) : '';
  const body = tones ? hanHtml(text, tones) : kana ? rubyHtml(text, kana) : esc(text);
  return `<span class="${gl(lang)} ${tones ? 'toned' : ''} ${cls}" lang="${lang.voice}">${body}</span>`;
}
export function rom(lang, r, cls = '') {
  if (!r) return '';
  return `<span class="rom ${cls}">${tonesOn(lang) ? pinyinHtml(r) : esc(r)}</span>`;
}
// Frase troceada: colorea los trozos que están en el vocabulario.
export function sentence(lang, s, tones) {
  const parts = s.tokens.map((tok, i) => (tonesOn(lang) && tones?.[i] ? hanHtml(tok, tones[i]) : esc(tok)));
  return `<span class="${gl(lang)} ${tonesOn(lang) && tones?.some(Boolean) ? 'toned' : ''}" lang="${lang.voice}">${parts.join(esc(lang.join))}</span>`;
}

export const toneLegend = (lang) => (tonesOn(lang) ? `<p class="tone-legend" aria-label="Colores de los tonos">
  <span class="t1">1 ā</span><span class="t2">2 á</span><span class="t3">3 ǎ</span><span class="t4">4 à</span><span class="t5">neutro</span>
</p>` : '');

export const say = (lang, item, slow) => voice.speak(item.say || item.t, lang.voice, slow);

// Dibujo de una palabra: emoji, muestra de color o nada.
export function picture(item, cls = '') {
  if (!item.p) return '';
  if (isColor(item.p)) return `<span class="pic swatch ${cls}" style="--sw:${item.p}" aria-hidden="true"></span>`;
  return `<span class="pic ${cls}" aria-hidden="true">${item.p}</span>`;
}
export const unitIcon = (lang, u) => `<span class="node-icon ${isEmoji(u.icon) ? '' : gl(lang)}">${esc(u.icon)}</span>`;

export const speakerBtn = (lang, text, extra = '') =>
  `<button class="speak ${extra}" data-speak aria-label="Escuchar"${voice.canSpeak(lang.voice, text) ? '' : ' disabled title="No hay voz para este idioma: mira Ajustes"'}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
  </button>`;

// Tira de la semana: un punto por día (L a D), relleno si se practicó.
export function weekStrip() {
  const { days, active, goal } = store.week();
  const done = active >= goal;
  return `<div class="week ${done ? 'is-done' : ''}">
    <p><b>${done ? '¡Meta semanal cumplida!' : 'Esta semana'}</b> <span class="muted">${active} de ${goal} días</span></p>
    <ol class="week-days" aria-label="Días practicados esta semana">
      ${days.map((d, i) => `<li class="${d.xp ? 'on' : ''} ${d.today ? 'today' : ''} ${d.future ? 'future' : ''}" title="${d.day}: ${d.xp} XP"><span aria-hidden="true">${'LMXJVSD'[i]}</span><span class="sr-only">${['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'][i]}: ${d.xp ? 'practicado' : 'sin practicar'}</span></li>`).join('')}
    </ol>
  </div>`;
}

export const ring = (value, color, inner, size = '') =>
  `<span class="ring ${size}" style="--p:${Math.round(value * 100)};--c:${color}">${inner}</span>`;

export function progressBar(pos, n, closeHref) {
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

export function finish({ lang, title, line, xp, primary, secondary, extra = '', celebrate = xp > 0 }) {
  setTheme(lang);
  setKeys(null);
  view.innerHTML = `
    <section class="finish">
      <div class="finish-scene">${scene[lang.id]()}<span class="${gl(lang)} finish-glyph" aria-hidden="true">${lang.glyph}</span></div>
      <h1>${title}</h1>
      <p>${line}</p>
      ${xp > 0 ? `<p class="xp-gain">+${xp} XP</p>` : ''}
      ${extra}
      <div class="actions stack">
        <a class="btn" href="${primary[0]}">${primary[1]}</a>
        <a class="btn btn-ghost" href="${secondary[0]}">${secondary[1]}</a>
      </div>
    </section>`;
  if (celebrate) confetti(lang);
  view.querySelector('.btn').focus();
}
