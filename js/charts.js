// Gráficas pequeñas en SVG para Progreso. Sin dependencias ni DOM (devuelven HTML), se prueban con Node.
// Una serie por gráfica (una por idioma, con su color): así nunca hay que distinguir dos colores parecidos.
// Cada barra lleva un área invisible más alta con <title> (tooltip al pasar el ratón o mantener pulsado)
// y cada gráfica una tabla oculta para lectores de pantalla.
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
export const dayStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// Los últimos n días (fechas locales), del más antiguo a hoy.
export function lastDays(n, now = new Date()) {
  return Array.from({ length: n }, (_, i) => dayStr(new Date(now.getFullYear(), now.getMonth(), now.getDate() - (n - 1 - i))));
}
export const shortDay = (d) => `${Number(d.slice(8))}/${Number(d.slice(5, 7))}`;

// Palabras aprendidas acumuladas de un idioma al final de cada día.
// Fecha de aprendizaje: «learned» (primer acierto); en progreso antiguo, «first» (primera vez vista).
export function learnedSeries(items, lang, days) {
  const dates = Object.entries(items)
    .filter(([k, v]) => k.startsWith(`${lang}:`) && !/^\w+:[qsc]:/.test(k) && v.box > 0)
    .map(([, v]) => v.learned || v.first || days[0])
    .sort();
  let i = 0;
  return days.map((d) => { while (i < dates.length && dates[i] <= d) i++; return i; });
}

const table = (caption, rows) => `<table class="sr-only"><caption>${esc(caption)}</caption><tbody>${rows.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table>`;

// Barras verticales. data: [{ label, value, title }]; threshold: línea de referencia (p. ej. aprobado).
export function bars(data, { color, caption, max, threshold, h = 90, fmt = (v) => v } = {}) {
  const w = 300;
  const top = Math.max(max ?? 0, ...data.map((d) => d.value), 1);
  const step = w / data.length;
  const bw = Math.max(4, Math.min(28, step - 4)); // 2px de aire a cada lado
  const y = (v) => h - (v / top) * (h - 14);
  return `<figure class="chart">
    <svg viewBox="0 0 ${w} ${h + 16}" role="img" aria-label="${esc(caption)}">
      <line class="axis" x1="0" x2="${w}" y1="${h}" y2="${h}"/>
      ${threshold != null ? `<line class="ref" x1="0" x2="${w}" y1="${y(threshold)}" y2="${y(threshold)}"/>` : ''}
      ${data.map((d, i) => {
        const x = i * step + (step - bw) / 2;
        const bh = h - y(d.value);
        return `<g><title>${esc(d.title || `${d.label}: ${fmt(d.value)}`)}</title>
          <rect class="hit" x="${i * step}" y="0" width="${step}" height="${h + 16}"/>
          ${d.value > 0 ? `<path fill="${color}" d="M${x} ${h}V${h - bh + Math.min(4, bh)}q0 -${Math.min(4, bh)} ${Math.min(4, bh)} -${Math.min(4, bh)}h${bw - 2 * Math.min(4, bh)}q${Math.min(4, bh)} 0 ${Math.min(4, bh)} ${Math.min(4, bh)}V${h}z"/>` : ''}
          ${data.length <= 8 || i === 0 || i === data.length - 1 ? `<text x="${data.length > 8 && i === 0 ? 0 : data.length > 8 && i === data.length - 1 ? w : i * step + step / 2}" y="${h + 12}" text-anchor="${data.length > 8 && i === 0 ? 'start' : data.length > 8 && i === data.length - 1 ? 'end' : 'middle'}">${esc(d.label)}</text>` : ''}
        </g>`;
      }).join('')}
    </svg>
    ${table(caption, data.map((d) => [d.label, fmt(d.value)]))}
  </figure>`;
}

// Línea con área suave y el último valor rotulado.
export function line(values, labels, { color, caption, h = 90 } = {}) {
  const w = 300;
  const top = Math.max(...values, 1);
  const x = (i) => (i / Math.max(1, values.length - 1)) * (w - 30);
  const y = (v) => h - (v / top) * (h - 14);
  const pts = values.map((v, i) => `${x(i).toFixed(1)} ${y(v).toFixed(1)}`);
  const last = values.length - 1;
  return `<figure class="chart">
    <svg viewBox="0 0 ${w} ${h + 16}" role="img" aria-label="${esc(caption)}">
      <line class="axis" x1="0" x2="${w - 30}" y1="${h}" y2="${h}"/>
      <path d="M0 ${h}L${pts.join('L')}L${x(last)} ${h}z" fill="${color}" opacity=".12"/>
      <path d="M${pts.join('L')}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="${x(last)}" cy="${y(values[last])}" r="4" fill="${color}" stroke="var(--surface)" stroke-width="2"/>
      <text class="val" x="${x(last) + 8}" y="${y(values[last]) + 4}">${values[last]}</text>
      ${values.map((v, i) => `<g><title>${esc(`${labels[i]}: ${v}`)}</title><rect class="hit" x="${x(i) - (w - 30) / values.length / 2}" y="0" width="${(w - 30) / values.length}" height="${h}"/></g>`).join('')}
      <text x="0" y="${h + 12}">${esc(labels[0])}</text><text x="${w - 30}" y="${h + 12}" text-anchor="end">${esc(labels[last])}</text>
    </svg>
    ${table(caption, values.map((v, i) => [labels[i], v]).filter((_, i) => i % 5 === 0 || i === last))}
  </figure>`;
}
