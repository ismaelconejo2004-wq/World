// Copia Hanzi Writer y los trazos de los caracteres que usa la app a vendor/, para funcionar sin CDN.
//
// Uso:  npm pack hanzi-writer hanzi-writer-data   (en una carpeta temporal, y descomprimir los .tgz)
//       node tools/vendor-hanzi.mjs <carpeta de hanzi-writer/package> <carpeta de hanzi-writer-data/package>
import { copyFile, mkdir, readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [libDir, dataDir] = process.argv.slice(2);
if (!libDir || !dataDir) { console.error('Faltan las carpetas de hanzi-writer y hanzi-writer-data.'); process.exit(1); }

const { default: zh } = await import(path.join(root, 'js', 'data', 'zh.js'));
const text = JSON.stringify(zh);
const chars = [...new Set([...text].filter((c) => /\p{Script=Han}/u.test(c)))].sort();

const outLib = path.join(root, 'vendor', 'hanzi-writer');
const outData = path.join(root, 'vendor', 'hanzi-data');
await mkdir(outLib, { recursive: true });
await mkdir(outData, { recursive: true });
// Sin la línea del sourcemap: el .map no se copia y el navegador daría un 404.
const lib = (await readFile(path.join(libDir, 'dist', 'index.esm.js'), 'utf8')).replace(/\n?\/\/# sourceMappingURL=.*\s*$/, '\n');
await writeFile(path.join(outLib, 'hanzi-writer.esm.js'), lib);
await copyFile(path.join(libDir, 'LICENSE'), path.join(outLib, 'LICENSE'));
await copyFile(path.join(dataDir, 'ARPHICPL.TXT'), path.join(outData, 'ARPHICPL.TXT'));
const version = JSON.parse(await readFile(path.join(libDir, 'package.json'), 'utf8')).version;
const dataVersion = JSON.parse(await readFile(path.join(dataDir, 'package.json'), 'utf8')).version;

const have = [];
const missing = [];
for (const c of chars) {
  const src = path.join(dataDir, `${c}.json`);
  if (await access(src).then(() => true, () => false)) {
    await copyFile(src, path.join(outData, `${c.codePointAt(0).toString(16)}.json`));
    have.push(c);
  } else missing.push(c);
}
await writeFile(path.join(outData, 'chars.js'),
  `// Caracteres con datos de trazos (generado por tools/vendor-hanzi.mjs; hanzi-writer-data ${dataVersion}).\nexport default ${JSON.stringify(have.join(''))};\n`);
await writeFile(path.join(root, 'vendor', 'README.md'), `# Terceros

- \`hanzi-writer/\`: [Hanzi Writer](https://github.com/chanind/hanzi-writer) ${version}, de David Chanin. Licencia MIT (\`hanzi-writer/LICENSE\`).
- \`hanzi-data/\`: trazos de [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data) ${dataVersion}, derivados de
  [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) y de las fuentes de Arphic Technology.
  Licencia Arphic Public License (\`hanzi-data/ARPHICPL.TXT\`). Cada archivo se llama como el código Unicode del carácter.

Se regeneran con \`node tools/vendor-hanzi.mjs\` (ver el comentario del script).
`);
console.log(`${have.length} caracteres copiados.${missing.length ? ` Sin datos: ${missing.join(' ')}` : ''}`);
