// «Señalar un error»: notas sobre el contenido (una traducción rara, un audio mal…) guardadas en este
// navegador. En Progreso se pueden copiar o descargar para pasárselas a un profesor o nativo.
import * as store from './store.js';
import { esc } from './ui.js';

export const reports = () => store.getSetting('reports', []);

export const reportButton = (where) =>
  `<p class="report-row"><button class="link" data-report="${esc(where)}">⚑ Señalar un error</button></p>`;

export function wireReport(root = document) {
  const btn = root.querySelector('[data-report]');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const dlg = document.createElement('dialog');
    dlg.className = 'report-dlg';
    dlg.innerHTML = `<form method="dialog">
      <h2>Señalar un error</h2>
      <p class="muted">${esc(btn.dataset.report)}</p>
      <label for="report-text">¿Qué está mal? Copia la palabra o la frase si puedes.</label>
      <textarea id="report-text" rows="4" required placeholder="Por ejemplo: «gogi» no es «pescado», es «carne»."></textarea>
      <div class="backup-row">
        <button class="btn btn-small btn-ghost" value="cancel" formnovalidate>Cancelar</button>
        <button class="btn btn-small" value="save">Guardar</button>
      </div>
    </form>`;
    document.body.append(dlg);
    dlg.addEventListener('close', () => {
      const text = dlg.querySelector('textarea').value.trim();
      if (dlg.returnValue === 'save' && text) {
        store.setSetting('reports', [...reports(), { at: new Date().toISOString().slice(0, 10), where: btn.dataset.report, link: location.hash, text }]);
        btn.textContent = '✓ Guardado. Lo verás en Progreso.';
      }
      dlg.remove();
    });
    dlg.showModal();
    dlg.querySelector('textarea').focus();
  });
}

export const reportsText = () =>
  reports().map((r, i) => `${i + 1}. [${r.at}] ${r.where} (${r.link})\n   ${r.text}`).join('\n\n');
