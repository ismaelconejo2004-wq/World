// Copia los trazos del japonés (kana y los kanji del temario) a vendor/ja-data/, para Hanzi Writer sin conexión.
//
// Los datos son de animCJK (François Mizessyn), en el mismo formato que Make Me a Hanzi (trazos y medianas
// en un cuadro de 1024): Hanzi Writer los usa tal cual. Los kanji japoneses no siempre se trazan igual que
// los hanzi simplificados (p. ej. 何, 書), por eso no se reutilizan los datos del chino.
//
// Uso:  curl -O https://raw.githubusercontent.com/parsimonhi/animCJK/master/graphicsJaKana.txt
//       curl -O https://raw.githubusercontent.com/parsimonhi/animCJK/master/graphicsJa.txt
//       node tools/vendor-ja.mjs <carpeta con los dos .txt> [carpeta con las licencias de animCJK]
import { mkdir, readFile, writeFile, rm, copyFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [src, licenses] = process.argv.slice(2);
if (!src) { console.error('Falta la carpeta con graphicsJaKana.txt y graphicsJa.txt.'); process.exit(1); }

const { default: ja } = await import(path.join(root, 'js', 'data', 'ja.js'));
const kanji = new Set([...JSON.stringify(ja)].filter((c) => /\p{Script=Han}/u.test(c)));
const isKana = (c) => /[ぁ-ゖァ-ヺ]/.test(c);

const out = path.join(root, 'vendor', 'ja-data');
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
const packs = {};
const have = [];
for (const file of ['graphicsJaKana.txt', 'graphicsJa.txt']) {
  for (const line of (await readFile(path.join(src, file), 'utf8')).split('\n')) {
    if (!line.trim()) continue;
    const { character: c, strokes, medians } = JSON.parse(line);
    if (!(isKana(c) || kanji.has(c)) || have.includes(c)) continue;
    const id = (c.codePointAt(0) >> 8).toString(16);
    (packs[id] ||= {})[c] = { strokes, medians, radStrokes: [] };
    have.push(c);
  }
}
for (const [id, data] of Object.entries(packs)) await writeFile(path.join(out, `p${id}.json`), JSON.stringify(data));
await writeFile(path.join(out, 'chars.js'), `// Kana y kanji con datos de trazos (generado por tools/vendor-ja.mjs, datos de animCJK).\nexport default ${JSON.stringify(have.sort().join(''))};\n`);
if (licenses) for (const f of ['ARPHICPL.TXT', 'COPYING.txt', 'LGPL.txt']) {
  const from = path.join(licenses, f);
  if (await access(from).then(() => true, () => false)) await copyFile(from, path.join(out, f));
}
const missing = [...kanji].filter((c) => !have.includes(c));
console.log(`${have.length} caracteres copiados.${missing.length ? ` Sin datos: ${missing.join(' ')}` : ''}`);
