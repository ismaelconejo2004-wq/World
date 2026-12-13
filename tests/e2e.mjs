// Recorrido completo en un navegador real:  npm run test:e2e   (SHOTS=carpeta para guardar capturas)
// Necesita Playwright con Chromium (npm i -D playwright && npx playwright install chromium).
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg' };
const server = createServer(async (req, res) => {
  const file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404); res.end(); }
}).listen(0);
const U = `http://localhost:${server.address().port}/`;
const shots = process.env.SHOTS;
if (shots) await mkdir(shots, { recursive: true });

const launch = process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } } : {};
const browser = await chromium.launch(launch);
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, ignoreHTTPSErrors: true, serviceWorkers: 'block' });
const p = await ctx.newPage();
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
p.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g|Failed to load resource/.test(m.text())) errors.push(m.text()); });
const shot = async (name, full = false) => { if (shots) await p.screenshot({ path: path.join(shots, `${name}.png`), fullPage: full }); };
const go = async (hash) => { await p.goto(U + hash); await p.waitForTimeout(350); };
const progressOf = () => p.evaluate(() => JSON.parse(localStorage.getItem('idiomas-progreso-v2')));
const step = (name) => console.log(`- ${name}`);

// Responde a cualquier ejercicio y devuelve su tipo.
async function answerOne() {
  if (await p.isVisible('[data-next]')) { await p.click('[data-next]'); return null; }
  if (await p.$('.match')) {
    for (const l of await p.$$('.mtile[data-side=l]')) {
      for (const r of await p.$$('.mtile[data-side=r]:not([disabled])')) {
        await l.click(); await r.click(); await p.waitForTimeout(420);
        if (await l.isDisabled()) break;
      }
    }
    return 'match';
  }
  if (await p.$('.type-form')) { await p.fill('.type-input', 'xx'); await p.click('[data-check]'); return 'type'; }
  if (await p.$('.hz-box')) { await p.waitForSelector('.hz-box svg', { timeout: 8000 }); await p.click('[data-skip]'); return 'stroke'; }
  if (await p.$('.compose-preview')) {
    for (const t of await p.$$('.bank .tile')) { if (!(await p.isDisabled('[data-check]'))) break; await t.click(); }
    await p.click('[data-check]');
    return 'compose';
  }
  if (await p.$('.answer-line')) { for (const t of await p.$$('.bank .tile')) await t.click(); await p.click('[data-check]'); return 'build'; }
  if (await p.$('.chat-quiz')) { await p.keyboard.press('1'); return 'gap'; }
  const prompt = await p.textContent('.prompt');
  await p.keyboard.press('1');
  return prompt;
}
async function playSession(max = 50) {
  const seen = new Set();
  for (let n = 0; n < max && !(await p.$('.finish')); n++) {
    const k = await answerOne();
    if (k) seen.add(k);
    await p.waitForTimeout(90);
  }
  assert.ok(await p.$('.finish'), 'la sesión no terminó');
  return seen;
}
const setAllBoxes = (box) => p.evaluate((b) => {
  const s = JSON.parse(localStorage.getItem('idiomas-progreso-v2'));
  for (const v of Object.values(s.items)) { v.box = b; v.due = 0; }
  localStorage.setItem('idiomas-progreso-v2', JSON.stringify(s));
}, box).then(() => p.reload());

try {
  step('inicio');
  await go('#inicio');
  await p.evaluate(() => localStorage.clear());
  await p.reload();
  assert.equal(await p.$$eval('.lang-tile', (a) => a.length), 4);
  await p.waitForFunction(() => [...document.querySelectorAll('.lang-tile img.scene')].every((i) => i.complete && i.naturalWidth > 0));
  await shot('01-inicio');

  step('camino con diálogos');
  await go('#lang-ko');
  assert.ok(await p.$('.node-dialog'), 'falta el nodo de diálogo');
  await shot('02-camino', true);

  step('las tarjetas no cuentan como aprendidas');
  await go('#learn-ko-5');
  await p.click('[data-go]');
  for (let i = 0; i < 30 && !(await p.$('.finish')); i++) {
    await p.click('.flash');
    await p.click('[data-know="1"]');
    await p.waitForTimeout(30);
  }
  const afterCards = await progressOf();
  assert.ok(Object.keys(afterCards.items).length > 0, 'las tarjetas no se registraron');
  assert.ok(Object.values(afterCards.items).every((v) => v.box === 0 && v.due === null), 'una tarjeta subió de nivel');

  step('práctica y producción');
  await go('#quiz-ko-5');
  const first = await playSession();
  await setAllBoxes(2);
  await go('#quiz-ko-5');
  const second = await playSession();
  console.log('  tipos:', [...new Set([...first, ...second])].join(' | '));
  assert.ok(second.has('type') || second.has('compose'), 'no apareció ningún ejercicio de producción');

  step('montar sílabas en el alfabeto');
  await go('#quiz-ko-4');
  const kinds = await playSession();
  assert.ok(kinds.has('compose'), 'no apareció el ejercicio de montar sílabas');

  step('japonés: furigana, kana y examen');
  await go('#lang-ja');
  await shot('20-ja-camino', true);
  await go('#unit-ja-14');
  assert.ok(await p.$('.glyph-ja ruby rt'), 'falta la furigana');
  await shot('21-ja-unidad', true);
  await go('#learn-ja-0');
  await p.click('[data-go]');
  for (let i = 0; i < 30 && !(await p.$('.finish')); i++) { await p.click('.flash'); await p.click('[data-know="1"]'); await p.waitForTimeout(30); }
  await go('#quiz-ja-0');
  await playSession();
  await go('#dialog-ja-1');
  await shot('22-ja-dialogo', true);
  await go('#exam-ja-A1');
  await p.click('.actions a.btn:not(.btn-ghost)');
  await p.waitForTimeout(300);
  await playSession(40);
  await go('#gram-ja');
  await p.click('.pron-guide summary');
  assert.ok((await p.$$('.pron-table tbody tr')).length >= 8, 'falta la guía de pronunciación del japonés');

  step('chino: tonos y trazos');
  await go('#unit-zh-3');
  assert.ok(await p.$('.wcard .t1, .wcard .t2, .wcard .t3, .wcard .t4'), 'sin colores de tono');
  assert.ok(await p.$('.tone-legend'), 'sin leyenda de tonos');
  await shot('03-zh-unidad', true);
  await p.click('.wcard [data-strokes]');
  await p.waitForSelector('dialog .hz-demo svg', { timeout: 8000 });
  await p.waitForTimeout(1500);
  await shot('04-trazos');
  await p.click('dialog [data-close]');

  step('ejercicio de trazar');
  await go('#learn-zh-3');
  await p.click('[data-go]');
  for (let i = 0; i < 30 && !(await p.$('.finish')); i++) { await p.click('.flash'); await p.click('[data-know="1"]'); await p.waitForTimeout(30); }
  await go('#quiz-zh-3');
  await playSession();
  await setAllBoxes(1);
  let sawStroke = false;
  for (let tries = 0; tries < 4 && !sawStroke; tries++) {
    await go('#quiz-zh-3');
    for (let n = 0; n < 50 && !(await p.$('.finish')); n++) {
      if (!sawStroke && (await p.$('.hz-box'))) {
        await p.waitForSelector('.hz-box svg', { timeout: 8000 });
        await shot('05-trazar');
        sawStroke = true;
      }
      await answerOne();
      await p.waitForTimeout(90);
    }
  }
  assert.ok(sawStroke, 'no apareció el ejercicio de trazar');

  step('diálogo y huecos');
  await go('#dialog-zh-1');
  assert.ok((await p.$$('.msg')).length >= 6);
  await shot('06-dialogo', true);
  await p.click('[data-es]');
  assert.ok(await p.$('.chat.hide-es'));
  await p.click('[data-es]');
  await go('#gaps-zh-1');
  await shot('07-hueco');
  const g = await playSession();
  assert.ok(g.has('gap'));

  step('repaso');
  await go('#review');
  await playSession();

  step('secciones de estudio');
  await go('#lang-ko');
  assert.equal(await p.$$eval('.study-tabs a', (a) => a.length), 5, 'faltan pestañas');
  await go('#gram-zh');
  assert.ok((await p.$$('.gram-card')).length > 20, 'faltan explicaciones de gramática');
  await shot('11-gramatica');
  await go('#gquiz-zh-1');
  assert.ok((await playSession()).has('build'), 'la práctica de gramática no ordena frases');
  await go('#vocab-sv');
  const all = (await p.$$('.vocab-list li')).length;
  await p.fill('#vq', 'katt');
  const found = await p.$$eval('.vocab-list li', (l) => l.filter((x) => !x.hidden).length);
  assert.ok(found >= 1 && found < all, `el buscador no filtra (${found} de ${all})`);
  await p.fill('#vq', 'cafe');
  assert.ok(await p.$$eval('.vocab-list li', (l) => l.some((x) => !x.hidden && x.textContent.includes('kaffe'))), 'buscar sin tilde no encuentra «café»');
  await p.fill('#vq', '');
  await shot('12-vocabulario');
  await go('#read-zh');
  await p.click('.read-item');
  await p.waitForTimeout(300);
  assert.ok((await p.$$('.read-line')).length >= 4, 'el texto no se muestra');
  await shot('13-lectura', true);
  await p.click('.actions a.btn:not(.btn-ghost)');
  await p.waitForTimeout(300);
  assert.ok(await p.$('.read-box'), 'la pregunta no muestra el texto');
  await shot('14-pregunta-lectura');
  await playSession();
  assert.ok(await p.evaluate(() => JSON.parse(localStorage.getItem('idiomas-ajustes'))['read:zh-0'] >= 0), 'no se guardó la nota de la lectura');
  const studyKeys = () => p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('idiomas-progreso-v2')).items));
  assert.ok((await studyKeys()).some((k) => k.startsWith('zh:q:0:')), 'las preguntas de lectura no entran en el repaso');
  await go('#listen-ko');
  await p.click('.read-item');
  await p.waitForTimeout(300);
  assert.ok(await p.$('.listen'), 'la escucha no muestra el altavoz');
  await shot('15-escucha');
  await playSession();
  assert.ok((await studyKeys()).some((k) => k.startsWith('ko:s:')), 'las frases oídas no entran en el repaso');
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('idiomas-progreso-v2'));
    for (const [k, v] of Object.entries(s.items)) v.due = /:[qs]:/.test(k) ? 0 : Date.now() + 9e9;
    localStorage.setItem('idiomas-progreso-v2', JSON.stringify(s));
  });
  await p.reload();
  await go('#review');
  const reviewKinds = await playSession();
  assert.ok(reviewKinds.size >= 1, 'el repaso de lecturas y escucha no pregunta nada');
  await go('#vocab-zh');
  await p.click('.extra-link');
  await p.waitForTimeout(300);
  assert.ok((await p.$$('.xlesson li')).length > 900, 'falta el vocabulario ampliado');
  await p.fill('#vq', 'flor');
  assert.ok(await p.$$eval('.xlesson li', (l) => l.filter((x) => !x.hidden).length) >= 1, 'el buscador del ampliado no encuentra nada');
  await shot('16-ampliado');
  await go('#xquiz-zh-3');
  await playSession();
  assert.ok(await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('idiomas-progreso-v2')).items).some((k) => k.startsWith('zh:x:'))), 'lo practicado no entra en el repaso');

  step('niveles MCER y examen');
  await go('#lang-sv');
  assert.equal((await p.$$('.band')).length, 6, 'faltan los niveles A1-C2');
  assert.equal((await p.$$('.exam-card')).length, 3, 'falta el examen de A1, A2 o B1');
  await go('#exam-sv-A1');
  await shot('18-examen');
  await p.click('.actions a.btn:not(.btn-ghost)');
  await p.waitForTimeout(300);
  const examKinds = await playSession(40);
  assert.ok(examKinds.has('build') && examKinds.has('type'), 'el examen no mezcla tipos de pregunta');
  assert.ok((await p.$$('.exam-result li')).length >= 4, 'el resultado no muestra las secciones');
  await shot('19-resultado-examen');
  assert.ok(await p.evaluate(() => JSON.parse(localStorage.getItem('idiomas-ajustes'))['exam:sv-A1'] >= 0), 'no se guardó la nota del examen');
  await go('#progress');
  assert.ok((await p.textContent('.band-chips')).includes('A1'), 'Progreso no muestra los exámenes');

  step('señalar un error');
  await go('#unit-sv-0');
  await p.click('[data-report]');
  await p.fill('.report-dlg textarea', 'Prueba de nota');
  await p.click('.report-dlg button[value=save]');
  await p.waitForTimeout(200);
  await go('#progress');
  assert.ok((await p.textContent('.report-list')).includes('Prueba de nota'), 'la nota no aparece en Progreso');
  await go('#gram-sv');
  await p.click('.pron-guide summary');
  assert.ok((await p.$$('.pron-table tbody tr')).length >= 8, 'falta la guía de pronunciación');
  await shot('17-pronunciacion');

  step('ajustes: tema oscuro, meta semanal y recordatorio');
  await go('#');
  assert.ok(await p.$$eval('.week-days li.on', (l) => l.length >= 1), 'la semana no marca el día de hoy');
  await go('#ajustes');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-ics]')]);
  assert.equal(dl.suggestedFilename(), 'recordatorio-idiomas.ics');
  await p.check('input[name=theme][value=dark]');
  assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), 'dark');
  await go('#lang-sv');
  await shot('08-oscuro');
  await go('#unit-zh-4');
  await shot('09-oscuro-zh');
  await go('#ajustes');
  await p.check('input[name=theme][value=light]');

  step('copia de seguridad');
  await go('#progress');
  const code = await p.evaluate(() => import('./js/store.js').then((s) => s.exportCode()));
  const xpBefore = (await progressOf()).xp;
  await p.evaluate(() => { localStorage.setItem('idiomas-progreso-v2', '{}'); });
  await p.reload();
  assert.equal((await progressOf()).xp, 0);
  await p.click('.backup summary');
  await p.fill('#restore', code);
  await p.click('[data-restore]');
  await p.waitForTimeout(1200);
  assert.equal((await progressOf()).xp, xpBefore, 'la copia no restauró la experiencia');
  await shot('10-progreso', true);

  assert.deepEqual(errors, [], 'errores en la consola');
  console.log('Todo bien.');
} finally {
  await browser.close();
  server.close();
}
