// Ajustes: voz y velocidad por idioma, tonos en color, tema y palabras nuevas por día.
import * as store from '../store.js';
import * as voice from '../speech.js';
import { ALL, LANGS } from '../content.js';
import { view, esc, gl, setTheme, updateNav, applyTheme } from '../ui.js';
import { reminderIcs, enableNotifications, notifySupported } from '../reminder.js';
import { THEMES } from '../themes.js';
import { installSection, bindInstall } from '../install.js';

const SAMPLE = { ko: '안녕하세요, 만나서 반갑습니다', zh: '你好，认识你很高兴', ja: 'はじめまして、よろしくお願いします', sv: 'Hej, trevligt att träffas' };

// Muestra de un tema: fondo, tarjeta, texto y acento. 'auto' se dibuja mitad claro, mitad oscuro.
function swatch(t) {
  const [a, b] = t.id === 'auto' ? [THEMES[1], THEMES[2]] : [t, t];
  return `<span class="theme-swatch" aria-hidden="true" style="--sw-paper:${a.paper};--sw-paper2:${b.paper};--sw-surface:${a.surface};--sw-ink:${a.ink};--sw-accent:${a.accent}">
    <span class="sw-card"><span class="sw-line"></span><span class="sw-line short"></span><span class="sw-dot"></span></span></span>`;
}

export function settings() {
  setTheme(null);
  updateNav('progress');
  const theme = store.getSetting('theme', 'auto');
  view.innerHTML = `
    <header class="sub-head"><a class="back" href="#progress" aria-label="Volver a progreso">‹</a><h1>Ajustes</h1></header>
    <section class="voice-card">
      <h2>Aprendizaje</h2>
      <label>Meta diaria <span class="muted" data-daily-label>${store.dailyWords()} palabras</span>
        <input type="range" min="5" max="50" step="5" value="${store.dailyWords()}" data-daily>
      </label>
      <p class="muted">Palabras distintas que aciertas en ejercicios cada día. Cumplirla mantiene tu racha bien alimentada.</p>
      <label>Palabras nuevas por día <span class="muted" data-limit-label>${store.newLimit()}</span>
        <input type="range" min="5" max="40" step="5" value="${store.newLimit()}" data-limit>
      </label>
      <p class="muted">Es un aviso, no un bloqueo: al llegar al límite la app te sugiere repasar antes de seguir.</p>
      <label>Meta semanal <span class="muted" data-week-label>${store.weekGoal()} días</span>
        <input type="range" min="3" max="7" step="1" value="${store.weekGoal()}" data-week>
      </label>
      <label class="switch"><input type="checkbox" data-tones ${store.getSetting('tones', true) ? 'checked' : ''}> Colorear los tonos del chino</label>
      <p class="tone-legend"><span class="t1">1 ā</span><span class="t2">2 á</span><span class="t3">3 ǎ</span><span class="t4">4 à</span><span class="t5">neutro</span></p>
    </section>
    <section class="voice-card">
      <h2>Tema</h2>
      <fieldset class="theme-grid"><legend class="sr-only">Tema de la app</legend>
        ${THEMES.map((t) => `<label class="theme-opt">
          <input type="radio" name="theme" value="${t.id}" ${theme === t.id ? 'checked' : ''}>
          ${swatch(t)}
          <span><b>${t.label}</b><br><span class="muted">${t.desc}</span></span>
        </label>`).join('')}
      </fieldset>
      <p class="muted">Se guarda en tu perfil: cada persona puede tener el suyo.</p>
    </section>
    ${installSection()}
    <section class="voice-card">
      <h2>Recordatorio diario</h2>
      <p class="muted">Descarga un evento diario para tu calendario (Google, Apple u Outlook) con aviso a la hora que elijas. Ábrelo en el móvil para añadirlo.</p>
      <div class="backup-row">
        <label>Hora <input type="time" value="${esc(store.getSetting('remindAt', '19:00'))}" data-remind></label>
        <button class="btn btn-small" data-ics>Descargar recordatorio (.ics)</button>
      </div>
      ${notifySupported() ? `<label class="switch"><input type="checkbox" data-notify ${store.getSetting('notify', false) && Notification.permission === 'granted' ? 'checked' : ''}> Avisarme también en este dispositivo si a esa hora no he cumplido la meta</label>
      <p class="muted" data-notify-msg aria-live="polite">Funciona con la app abierta o instalada (Chrome y Android). En iPhone, usa el evento de calendario.</p>` : ''}
    </section>
    ${ALL.map((l) => {
      const list = voice.listVoices(l.voice);
      const cur = voice.voiceName(l.voice);
      return `<section class="voice-card" data-lang="${l.id}">
        <h2><span class="${gl(l)}" aria-hidden="true">${l.glyph}</span> Voz en ${l.name.toLowerCase()}</h2>
        ${list.length ? `<label>Voz
          <select data-voice>${list.map((v) => `<option value="${esc(v.voiceURI)}" ${v.name === cur ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select>
        </label>` : `<p class="notice">Este dispositivo no tiene ninguna voz en ${l.name.toLowerCase()}. Mira abajo cómo instalarla.</p>`}
        <label>Velocidad <span class="muted" data-rate-label>${voice.rate(l.voice).toFixed(1)}×</span>
          <input type="range" min="0.5" max="1.3" step="0.1" value="${voice.rate(l.voice)}" data-rate>
        </label>
        <button class="btn btn-ghost btn-small" data-test ${list.length ? '' : 'disabled'}>Probar voz</button>
      </section>`;
    }).join('')}
    <p class="muted app-version">Versión de la app: <b data-version>…</b></p>
    <section class="tips">
      <h2>Cómo conseguir voces más naturales</h2>
      <p>Si la app trae audios grabados, se usan siempre. Si no, usa las voces instaladas en tu dispositivo y elige la de mejor calidad. Para que suene mejor:</p>
      <ul>
        <li><b>Android:</b> Ajustes, Sistema, Idioma, Salida de texto a voz, Google. Descarga los idiomas coreano, chino y sueco.</li>
        <li><b>iPhone / iPad:</b> Ajustes, Accesibilidad, Contenido leído, Voces. Descarga las voces «mejoradas» o «premium».</li>
        <li><b>Ordenador:</b> en Microsoft Edge aparecen voces «Natural» de gran calidad (por ejemplo «SunHi», «Xiaoxiao» o «Sofie»).</li>
      </ul>
    </section>`;
  const limit = view.querySelector('[data-limit]');
  limit.addEventListener('input', () => { store.setSetting('newLimit', Number(limit.value)); view.querySelector('[data-limit-label]').textContent = limit.value; });
  const week = view.querySelector('[data-week]');
  week.addEventListener('input', () => { store.setSetting('weekGoal', Number(week.value)); view.querySelector('[data-week-label]').textContent = `${week.value} días`; });
  const daily = view.querySelector('[data-daily]');
  daily.addEventListener('input', () => { store.setSetting('dailyWords', Number(daily.value)); view.querySelector('[data-daily-label]').textContent = `${daily.value} palabras`; });
  view.querySelector('[data-notify]')?.addEventListener('change', async (e) => {
    const msg = view.querySelector('[data-notify-msg]');
    if (!e.target.checked) { store.setSetting('notify', false); msg.textContent = 'Avisos desactivados.'; return; }
    const perm = await enableNotifications();
    const ok = perm === 'granted';
    store.setSetting('notify', ok);
    e.target.checked = ok;
    msg.textContent = ok ? 'Listo: te avisaré a esa hora si aún no has cumplido la meta.' : 'El navegador no ha dado permiso para avisos.';
  });
  const remind = view.querySelector('[data-remind]');
  remind.addEventListener('change', () => store.setSetting('remindAt', remind.value || '19:00'));
  view.querySelector('[data-ics]').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([reminderIcs(remind.value || '19:00')], { type: 'text/calendar' }));
    a.download = 'recordatorio-idiomas.ics';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  view.querySelector('[data-tones]').addEventListener('change', (e) => store.setSetting('tones', e.target.checked));
  bindInstall(view);
  // Versión = nombre de la caché del service worker: sirve para comprobar que el móvil tiene la última.
  window.caches?.keys?.().then((k) => { const v = k.find((n) => /^trio-v\d+$/.test(n)); view.querySelector('[data-version]').textContent = v ? v.slice(6) : 'sin caché'; }).catch(() => {});
  view.querySelectorAll('input[name=theme]').forEach((r) => r.addEventListener('change', () => { store.setSetting('theme', r.value); applyTheme(); }));
  view.querySelectorAll('.voice-card[data-lang]').forEach((card) => {
    const l = LANGS[card.dataset.lang];
    const short = l.voice.slice(0, 2);
    card.querySelector('[data-voice]')?.addEventListener('change', (e) => { store.setSetting(`voice:${short}`, e.target.value); voice.speak(SAMPLE[l.id], l.voice); });
    card.querySelector('[data-rate]').addEventListener('input', (e) => {
      store.setSetting(`rate:${short}`, e.target.value);
      card.querySelector('[data-rate-label]').textContent = `${Number(e.target.value).toFixed(1)}×`;
    });
    card.querySelector('[data-test]').addEventListener('click', () => voice.speak(SAMPLE[l.id], l.voice));
  });
}
