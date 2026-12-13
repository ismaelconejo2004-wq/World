// Progreso por unidad, copia de seguridad y borrado.
import * as store from '../store.js';
import { ALL, keysOf, langKeys, examScore, EXAM_PASS } from '../content.js';
import { view, esc, gl, setTheme, updateNav, weekStrip } from '../ui.js';
import { reports, reportsText } from '../report.js';
import { bars, line, lastDays, shortDay, learnedSeries } from '../charts.js';

export function progress() {
  setTheme(null);
  updateNav('progress');
  const { xp, streak, best, todayWords } = store.stats();
  const learned = ALL.reduce((s, l) => s + store.learnedCount(langKeys(l)), 0);
  const hist = store.history();
  const d14 = lastDays(14);
  const d30 = lastDays(30);
  const goalW = store.dailyWords();
  view.innerHTML = `
    <header class="top"><h1>Tu progreso</h1></header>
    <dl class="stats">
      <div><dt>Racha</dt><dd>🔥 ${streak}</dd><dd class="muted stat-sub">mejor: ${best}</dd></div>
      <div><dt>Hoy</dt><dd>${todayWords}/${goalW}</dd><dd class="muted stat-sub">palabras</dd></div>
      <div><dt>Total</dt><dd>⭐ ${xp}</dd></div>
      <div><dt>Palabras</dt><dd>${learned}</dd></div>
    </dl>
    ${weekStrip()}
    <section class="chart-card">
      <h2>Palabras acertadas al día</h2>
      ${bars(d14.map((d) => ({ label: shortDay(d), value: hist.wd[d] || 0, title: `${shortDay(d)}: ${hist.wd[d] || 0} palabras${(hist.wd[d] || 0) >= goalW ? ' (meta cumplida)' : ''}` })), { color: 'var(--ink)', caption: 'Palabras acertadas cada día, últimos 14 días', threshold: goalW, max: goalW })}
      <p class="muted chart-note">Últimos 14 días. La línea es tu meta diaria (${goalW}).</p>
    </section>
    <a class="settings-link" href="#ajustes"><span>⚙️ Ajustes</span><span class="muted">Tema (claro, oscuro…), instalar la app, voz, metas y recordatorio</span></a>
    ${ALL.map((l) => `
      <section class="prog-lang">
        <h2><span class="${gl(l)}" aria-hidden="true">${l.glyph}</span> ${l.name}</h2>
        <div class="lang-charts">
          <div><h3>Palabras aprendidas</h3>${line(learnedSeries(hist.items, l.id, d30), d30.map(shortDay), { color: `var(--${l.id})`, caption: `Palabras aprendidas en ${l.name.toLowerCase()}, acumuladas, últimos 30 días` })}</div>
          <div><h3>Actividad</h3>${bars(d14.map((d) => ({ label: shortDay(d), value: hist.act[d]?.[l.id] || 0, title: `${shortDay(d)}: ${hist.act[d]?.[l.id] || 0} respuestas` })), { color: `var(--${l.id})`, caption: `Respuestas al día en ${l.name.toLowerCase()}, últimos 14 días` })}</div>
          <div><h3>Exámenes</h3>${bars(l.bands.map((b) => ({ label: b.id, value: Math.round(examScore(l, b) * 100), title: b.levels.length ? `${b.id}: ${examScore(l, b) ? `${Math.round(examScore(l, b) * 100)} %` : 'sin hacer'}` : `${b.id}: pronto` })), { color: `var(--${l.id})`, caption: `Mejor nota de cada examen de ${l.name.toLowerCase()}`, max: 100, threshold: EXAM_PASS * 100, fmt: (v) => `${v} %` })}</div>
        </div>
        <ul class="band-chips" aria-label="Exámenes de ${l.name.toLowerCase()}">
          ${l.bands.map((b) => {
            const sc = examScore(l, b);
            const cls = !b.levels.length ? 'soon' : sc >= EXAM_PASS ? 'ok' : '';
            const txt = !b.levels.length ? 'pronto' : sc >= EXAM_PASS ? `🎓 ${Math.round(sc * 100)} %` : sc ? `${Math.round(sc * 100)} %` : 'sin hacer';
            return `<li class="${cls}">${b.levels.length ? `<a href="#exam-${l.id}-${b.id}">` : '<span>'}<b>${b.id}</b> ${txt}${b.levels.length ? '</a>' : '</span>'}</li>`;
          }).join('')}
        </ul>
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
    ${reports().length ? `<section class="backup reports">
      <h2>Errores señalados (${reports().length})</h2>
      <p class="muted">Tus notas sobre el contenido. Cópialas o descárgalas para pasárselas a un profesor o a un nativo.</p>
      <ol class="report-list">${reports().map((r) => `<li><a href="${esc(r.link)}">${esc(r.where)}</a> <span class="muted">${esc(r.at)}</span><br>${esc(r.text)}</li>`).join('')}</ol>
      <div class="backup-row">
        <button class="btn btn-small" data-rcopy>Copiar</button>
        <button class="btn btn-small btn-ghost" data-rsave>Descargar</button>
        <button class="link danger" data-rclear>Borrar las notas</button>
        <span class="muted" data-rmsg aria-live="polite"></span>
      </div>
    </section>` : ''}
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

  view.querySelector('[data-rcopy]')?.addEventListener('click', async () => {
    const msg = view.querySelector('[data-rmsg]');
    try { await navigator.clipboard.writeText(reportsText()); msg.textContent = 'Copiado.'; } catch { msg.textContent = 'No se pudo copiar: usa «Descargar».'; }
  });
  view.querySelector('[data-rsave]')?.addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([reportsText()], { type: 'text/plain' }));
    a.download = 'errores-señalados.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  view.querySelector('[data-rclear]')?.addEventListener('click', () => {
    if (confirm('¿Borrar todas las notas de errores?')) { store.setSetting('reports', []); progress(); }
  });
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
