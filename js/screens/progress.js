// Progreso por unidad, copia de seguridad y borrado.
import * as store from '../store.js';
import { ALL, keysOf, langKeys } from '../content.js';
import { view, esc, gl, setTheme, updateNav } from '../ui.js';

export function progress() {
  setTheme(null);
  updateNav('progress');
  const { xp, streak, todayXp } = store.stats();
  const learned = ALL.reduce((s, l) => s + store.learnedCount(langKeys(l)), 0);
  view.innerHTML = `
    <header class="top"><h1>Tu progreso</h1></header>
    <dl class="stats">
      <div><dt>Racha</dt><dd>🔥 ${streak}</dd></div>
      <div><dt>Hoy</dt><dd>${todayXp} XP</dd></div>
      <div><dt>Total</dt><dd>⭐ ${xp}</dd></div>
      <div><dt>Palabras</dt><dd>${learned}</dd></div>
    </dl>
    <a class="settings-link" href="#ajustes"><span>⚙️ Ajustes</span><span class="muted">Voz, velocidad, tonos en color, tema oscuro y palabras nuevas por día</span></a>
    ${ALL.map((l) => `
      <section class="prog-lang">
        <h2><span class="${gl(l)}" aria-hidden="true">${l.glyph}</span> ${l.name}</h2>
        <table class="prog-table">
          <caption class="sr-only">Dominio por unidad en ${l.name}</caption>
          <tbody>
          ${l.units.map((u) => {
            const m = store.mastery(keysOf(u));
            return `<tr>
              <th scope="row"><a href="#unit-${l.id}-${u.idx}">${esc(u.title)}</a></th>
              <td class="bar-cell"><span class="meter meter-${l.id}"><span style="width:${m * 100}%"></span></span></td>
              <td class="num">${Math.round(m * 100)}%</td>
            </tr>`;
          }).join('')}
          </tbody>
        </table>
      </section>`).join('')}
    <section class="backup">
      <h2>Copia de seguridad</h2>
      <p class="muted">Tu progreso se guarda solo en este navegador. Copia este código y pégalo en otro dispositivo (o guárdalo en una nota) para no perderlo.</p>
      <div class="backup-row">
        <button class="btn btn-small" data-copy>Copiar código</button>
        <span class="muted" data-copied aria-live="polite"></span>
      </div>
      <details>
        <summary>Restaurar una copia</summary>
        <label class="sr-only" for="restore">Código de la copia</label>
        <textarea id="restore" rows="3" placeholder="Pega aquí el código que empieza por TRIO1:"></textarea>
        <div class="backup-row">
          <button class="btn btn-small" data-restore>Restaurar</button>
          <label class="btn btn-small btn-ghost file-btn">Desde archivo<input type="file" accept=".txt,.json,text/plain,application/json" data-file></label>
        </div>
        <p class="backup-msg" aria-live="polite"></p>
      </details>
    </section>
    <p class="reset-row"><button class="link danger" data-reset>Borrar todo mi progreso</button></p>`;

  const copied = view.querySelector('[data-copied]');
  view.querySelector('[data-copy]').addEventListener('click', async () => {
    const code = store.exportCode();
    try {
      await navigator.clipboard.writeText(code);
      copied.textContent = 'Copiado. Pégalo donde quieras guardarlo.';
    } catch {
      const ta = view.querySelector('#restore');
      view.querySelector('.backup details').open = true;
      ta.value = code;
      ta.select();
      copied.textContent = 'No se pudo copiar solo: el código está seleccionado abajo, cópialo a mano.';
    }
  });
  const msg = view.querySelector('.backup-msg');
  const restore = (code) => {
    const err = store.importCode(code);
    if (err) { msg.textContent = err; msg.className = 'backup-msg is-ko'; return; }
    msg.textContent = 'Copia restaurada.';
    msg.className = 'backup-msg is-ok';
    setTimeout(() => location.reload(), 600);
  };
  view.querySelector('[data-restore]').addEventListener('click', () => restore(view.querySelector('#restore').value));
  view.querySelector('[data-file]').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    if (f) restore(await f.text());
  });

  const resetBtn = view.querySelector('[data-reset]');
  resetBtn.addEventListener('click', () => {
    if (resetBtn.dataset.armed) return store.reset();
    resetBtn.dataset.armed = '1';
    resetBtn.textContent = 'Pulsa otra vez para borrar racha, XP y palabras';
  });
}
