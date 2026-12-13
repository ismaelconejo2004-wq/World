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
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg', '.png': 'image/png' };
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

// Micrófono falso de Chromium (un pitido), para probar la grabación de «Hablar».
const launch = { args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'], ...(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } } : {}) };
const browser = await chromium.launch(launch);
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, ignoreHTTPSErrors: true, serviceWorkers: 'block', permissions: ['microphone'] });
const p = await ctx.newPage();
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
p.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g|Failed to load resource/.test(m.text())) errors.push(m.text()); });
const shot = async (name, full = false) => { if (shots) await p.screenshot({ path: path.join(shots, `${name}.png`), fullPage: full }); };
const go = async (hash) => { await p.goto(U + hash); await p.waitForTimeout(350); };
const progressOf = () => p.evaluate(() => JSON.parse(localStorage.getItem('idiomas-progreso-v2')));
const step = (name) => console.log(`- ${name}`);
// Elige un tema en Ajustes como lo haría una persona: tocando su tarjeta (centrada, lejos de la barra inferior).
const pickTheme = async (v) => {
  const opt = `.theme-opt:has(input[value=${v}])`;
  await p.$eval(opt, (el) => el.scrollIntoView({ block: 'center' }));
  await p.click(`${opt} b`);
};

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
    await go('#'); // misma URL que la sesión terminada: sin pasar por otra, no habría hashchange ni sesión nueva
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

  step('repaso: resumen, lo más urgente primero y palabras difíciles');
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('idiomas-progreso-v2'));
    const [k] = Object.keys(s.items).filter((x) => x.startsWith('ko:') && !/:[qs]:/.test(x));
    Object.assign(s.items[k], { lapses: 3, box: 1, due: 0 });
    localStorage.setItem('idiomas-progreso-v2', JSON.stringify(s));
  });
  await p.reload();
  await go('#review');
  assert.ok(await p.$('.review-langs li'), 'el repaso no resume por idioma');
  assert.ok((await p.$$('.hard-list li')).length >= 1, 'no aparecen las palabras difíciles');
  await shot('20-repaso');
  await go('#hard-all');
  await playSession();
  await go('#revgo-all');
  await playSession();

  step('secciones de estudio');
  await go('#lang-ko');
  assert.equal(await p.$$eval('.study-tabs a', (a) => a.length), 8, 'faltan pestañas');
  await go('#lang-ja');
  assert.equal(await p.$$eval('.study-tabs a', (a) => a.length), 9, 'falta la pestaña de escritura');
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
  await go('#revgo-all');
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

  step('cultura: temas, palabras clave, preguntas y repaso');
  for (const id of ['ko', 'zh', 'ja', 'sv']) {
    await go(`#cult-${id}`);
    assert.ok((await p.$$('.culture-cat .read-item')).length >= 6, `${id}: faltan temas de cultura`);
  }
  await go('#lang-ja');
  await p.click('.study-tabs a[href="#cult-ja"]');
  await p.waitForTimeout(300);
  await shot('17-cultura');
  await p.click('.culture-cat .read-item');
  await p.waitForTimeout(300);
  assert.ok((await p.$$('.culture-text p')).length >= 2, 'el tema no muestra el texto');
  assert.ok(await p.$('.culture-word ruby'), 'las palabras con kanji no llevan furigana');
  assert.ok(await p.$('.culture-tip'), 'falta el consejo');
  await shot('18-tema-cultura', true);
  await p.click('.actions a.btn:not(.btn-ghost)');
  await p.waitForTimeout(300);
  assert.ok(await p.$('.culture-q-topic'), 'la pregunta no dice de qué tema es');
  await shot('19-pregunta-cultura');
  await playSession();
  const set = () => p.evaluate(() => JSON.parse(localStorage.getItem('idiomas-ajustes')));
  assert.ok((await set())['cultread:ja-ojigi'], 'no se marcó el tema como leído');
  assert.ok((await set())['cult:ja-ojigi'] >= 0, 'no se guardó la nota del tema');
  assert.ok((await studyKeys()).some((k) => k.startsWith('ja:c:ojigi:')), 'las preguntas de cultura no entran en el repaso');
  await go('#cult-ja');
  assert.match(await p.textContent('.culture-summary'), /1 de 8/);
  await p.click('.culture-summary .btn');
  await p.waitForTimeout(300);
  await playSession();
  await go('#ctema-zh-numeros');
  assert.ok(await p.$('.culture-word .toned'), 'el chino de cultura no colorea los tonos');
  await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('idiomas-progreso-v2'));
    for (const [k, v] of Object.entries(s.items)) v.due = /:c:/.test(k) ? 0 : Date.now() + 9e9;
    localStorage.setItem('idiomas-progreso-v2', JSON.stringify(s));
  });
  await p.reload();
  await go('#revgo-ja');
  await p.waitForSelector('.culture-q-topic');
  await playSession();

  step('retos diarios: palabra del día en los cuatro idiomas');
  const guesses = { ko: ['바다', '나무', '모자'], zh: ['ni3 hao3', 'xie4xie', 'lao3shi1'], ja: ['sakana', 'kitte', 'sakura'], sv: ['glad', 'kyrka', 'äpple'] };
  for (const id of ['ko', 'zh', 'ja', 'sv']) {
    await go(`#wordle-${id}`);
    assert.equal((await p.$$('.wordle .wrow:not(.wlabels)')).length, 6, `${id}: falta el tablero`);
    await p.fill('#wguess', '1');
    await p.press('#wguess', 'Enter');
    assert.ok(!(await p.isHidden('.type-retry')), `${id}: no avisa de un intento inválido`);
    const sol = await p.evaluate(async (lid) => {
      const { LANGS } = await import('./js/content.js');
      const { dailyWord } = await import('./js/screens/challenges.js');
      const it = dailyWord(LANGS[lid]);
      return lid === 'zh' ? it.r : lid === 'ja' ? (it.kana || it.t) : it.t;
    }, id);
    // Unos intentos fallidos (los de otra longitud no cuentan) y después la solución.
    for (const g of guesses[id]) {
      if (!(await p.$('#wguess'))) break;
      await p.fill('#wguess', g);
      await p.press('#wguess', 'Enter');
      await p.waitForTimeout(100);
    }
    if (await p.$('#wguess')) { await p.fill('#wguess', sol); await p.press('#wguess', 'Enter'); await p.waitForTimeout(150); }
    assert.ok(await p.$('.wordle-end'), `${id}: la partida no terminó`);
    if (id === 'zh') await shot('21-wordle-zh');
    await p.reload();
    await p.waitForTimeout(300);
    assert.ok(await p.$('.wordle-end'), `${id}: no se guardó la partida del día`);
  }
  await go('#retos-ko');
  assert.equal((await p.$$('.reto')).length, 4, 'faltan retos');
  assert.ok(await p.$('.reto.is-done'), 'el reto de la palabra no se marca');
  await shot('22-retos');
  await go('#frase-sv');
  await playSession(5);
  await go('#retos-sv');
  assert.ok((await p.$$('.reto.is-done')).length >= 2, 'la frase del día no se marca');
  await go('#reloj-zh');
  await p.click('[data-go]');
  await p.keyboard.press('1');
  await p.waitForTimeout(800);
  assert.ok(await p.$('.clock'), 'el contrarreloj no empieza');
  await go('#');
  assert.equal((await p.$$('.retos-home li')).length, 4, 'faltan los retos en el inicio');

  step('escritura: kana, kanji y carácter del día');
  await go('#write-ja');
  assert.ok((await p.$$('.char-grid a')).length > 120, 'faltan kana o kanji en la tabla');
  await p.click('.char-grid a');
  await p.waitForSelector('.hz-box svg', { timeout: 8000 });
  await shot('23-trazar-kana');
  await go('#wdaily-zh');
  await p.waitForSelector('.hz-box svg', { timeout: 8000 });
  await go('#wdrill-ja');
  await p.waitForSelector('.hz-box svg', { timeout: 8000 });

  step('hablar: grabarse y ver la curva');
  await go('#speak-zh-2');
  await p.click('[data-rec]');
  await p.waitForTimeout(1500);
  await p.click('[data-rec]');
  await p.waitForFunction(() => /Escucha|oído/.test(document.querySelector('.speak-msg').textContent), null, { timeout: 8000 });
  assert.ok(!(await p.isDisabled('[data-mine]')), 'no se puede escuchar la grabación');
  assert.ok(await p.$('.pitch-ref'), 'falta la forma de los tonos');
  await shot('24-hablar');
  await go('#sdaily-ko');
  assert.ok(await p.$('.speak-card'), 'falta la frase del día para pronunciar');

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
  assert.ok((await p.$$('.lang-charts svg')).length >= 12, 'faltan las gráficas por idioma');
  assert.ok(await p.$('.chart-card svg rect.hit'), 'falta la gráfica de palabras al día');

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
  await p.fill('[data-daily]', '20');
  assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('idiomas-ajustes')).dailyWords), 20, 'no se guarda la meta diaria');
  await go('#');
  assert.match(await p.textContent('.goal'), /de 20 palabras/, 'el inicio no usa la meta diaria');
  await go('#ajustes');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-ics]')]);
  assert.equal(dl.suggestedFilename(), 'recordatorio-idiomas.ics');
  await pickTheme('dark');
  assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), 'dark');
  await go('#lang-sv');
  await shot('08-oscuro');
  await go('#unit-zh-4');
  await shot('09-oscuro-zh');
  await go('#ajustes');
  assert.equal(await p.$$eval('input[name=theme]', (l) => l.length), 6, 'faltan temas en Ajustes');
  await pickTheme('black');
  assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), 'black');
  assert.equal(await p.getAttribute('meta[name=theme-color]', 'content'), '#000000', 'la barra del sistema no sigue al tema');
  await pickTheme('sepia');
  assert.equal(await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--paper').trim()), '#F4ECDD');
  await shot('08b-sepia');
  await p.reload(); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), 'sepia', 'el tema no se guarda');
  await pickTheme('light');

  step('instalar la app y barra inferior sobre los botones del móvil');
  assert.ok(await p.$('[data-install-section]'), 'falta la sección para instalar la app');
  const manifest = await p.evaluate(() => fetch('manifest.webmanifest').then((r) => r.json()));
  for (const ic of manifest.icons) assert.equal((await p.request.get(U + ic.src)).status(), 200, `no carga ${ic.src}`);
  // Simula que el navegador ofrece instalar: aparece el aviso en el inicio y el botón llama a prompt().
  await go('#');
  await p.evaluate(() => {
    const e = new Event('beforeinstallprompt', { cancelable: true });
    e.prompt = () => { window.prompted = true; };
    e.userChoice = Promise.resolve({ outcome: 'accepted' });
    window.dispatchEvent(e);
  });
  await p.click('.install-card [data-install]');
  assert.ok(await p.evaluate(() => window.prompted), 'el botón no abre el diálogo de instalar');
  assert.equal(await p.$('.install-card'), null);
  // Barra de navegación de 3 botones (48 px abajo): los iconos de la barra quedan por encima y el contenido no se tapa.
  const cdp = await ctx.newCDPSession(p);
  const insetOk = await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 24, bottom: 48, left: 0, right: 0 } }).then(() => true, () => false);
  if (insetOk) {
    await p.reload(); await p.waitForTimeout(300);
    const r = await p.evaluate(() => {
      scrollTo(0, 1e6);
      const nav = document.getElementById('nav').getBoundingClientRect();
      const link = document.querySelector('#nav a').getBoundingClientRect();
      const last = [...document.querySelectorAll('.lang-list li')].pop().getBoundingClientRect();
      return { linkBottom: link.bottom, navTop: nav.top, lastBottom: last.bottom, vh: innerHeight };
    });
    assert.ok(r.linkBottom <= r.vh - 48, `los botones de la barra pisan la zona del sistema: ${JSON.stringify(r)}`);
    assert.ok(r.lastBottom <= r.navTop, `la barra tapa el final de la página: ${JSON.stringify(r)}`);
    await shot('08c-zona-segura');
    await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: {} }).catch(() => {});
  }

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

  step('perfiles: crear, cambiar con PIN, traer progreso y borrar');
  const xpYo = (await progressOf()).xp;
  await go('#perfil');
  assert.equal(await p.$$eval('#nav a[aria-current]', (a) => a.map((x) => x.dataset.tab).join()), 'perfil');
  await p.click('.pf-edit summary');
  await p.fill('[data-edit] [name=name]', 'Ismael');
  await p.click('[data-edit] > .btn');
  await p.waitForTimeout(200);
  assert.match(await p.textContent('.pf-me h2'), /Ismael/);
  await p.fill('[data-new] [name=name]', 'Ana');
  await p.click('[data-new] [name=navatar][value="🐼"] + span');
  await p.fill('[data-new] [name=pin]', '1234');
  await p.click('[data-new] > .btn');
  await p.waitForURL(/#inicio$/);
  await p.waitForTimeout(400);
  assert.equal(await p.textContent('.chip-me'), '🐼', 'no entró en el perfil nuevo');
  assert.match(await p.textContent('.chips'), /⭐ 0/, 'el perfil nuevo no empieza de cero');
  assert.equal((await progressOf()).xp, xpYo, 'el progreso del primero cambió');
  // Al volver a abrir la app (sesión nueva) se pregunta quién estudia; Ana pide PIN.
  await p.evaluate(() => sessionStorage.clear());
  await p.reload();
  await p.waitForSelector('.pf-pick');
  assert.equal(await p.isHidden('#nav'), true, 'la barra se ve antes de elegir perfil');
  await shot('18-quien-estudia');
  await p.click('.pf-pick-btn:has-text("Ana")');
  await p.fill('[data-pin]', '9999');
  await p.click('[data-pin-form] .btn');
  assert.match(await p.textContent('.pf-msg'), /incorrecto/);
  await p.fill('[data-pin]', '1234');
  await p.click('[data-pin-form] .btn');
  await p.waitForSelector('.home-head');
  await go('#perfil');
  assert.equal(await p.$$eval('.pf-list li', (l) => l.length), 1);
  assert.match(await p.textContent('.pf-list'), new RegExp(`⭐ ${xpYo}`), 'no se ve el resumen del otro perfil');
  await shot('19-perfil', true);
  // Volver al primero (sin PIN) y traer su copia como un perfil nuevo, como en otro dispositivo.
  await p.click('[data-use=p1]');
  await p.waitForURL(/#inicio$/);
  await p.waitForSelector('.home-head');
  assert.equal((await progressOf()).xp, xpYo);
  await go('#perfil');
  await p.click('.pf-new summary');
  await p.click('.pf-import summary');
  await p.fill('[name=code]', code);
  await p.dispatchEvent('[name=code]', 'change');
  await p.fill('[data-new] [name=name]', 'Copia');
  await p.click('[data-new] > .btn');
  await p.waitForURL(/#inicio$/);
  await p.waitForSelector('.home-head');
  assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('idiomas-progreso-v2@p3')).xp), xpBefore, 'no se trajo la copia');
  // Borrar a Ana: dos pulsaciones, y desaparecen sus datos.
  await go('#perfil');
  await p.click('[data-del=p2]');
  await p.click('[data-del=p2]');
  await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => localStorage.getItem('idiomas-progreso-v2@p2')), null, 'quedaron datos del perfil borrado');
  assert.ok(!(await p.textContent('.pf-list')).includes('Ana'));

  assert.deepEqual(errors, [], 'errores en la consola');
  console.log('Todo bien.');
} finally {
  await browser.close();
  server.close();
}
