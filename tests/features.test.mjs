// Pruebas de las funciones nuevas sin navegador: repaso con prioridad, palabra del día, rōmaji→kana,
// curva de tono, gráficas y trazos del japonés.
import test from 'node:test';
import assert from 'node:assert/strict';
import ko from '../js/data/ko.js';
import zh from '../js/data/zh.js';
import sv from '../js/data/sv.js';
import ja from '../js/data/ja.js';
import JA_CHARS from '../vendor/ja-data/chars.js';
import { priority, dueSorted, hardSorted, step, DAY } from '../js/srs.js';
import { targetTiles, guessTiles, score, pinyinTiles, pickDaily, hash, shareGrid, TRIES } from '../js/wordle.js';
import { romajiToKana, toRomaji } from '../js/kana.js';
import { detect, track, normalize, downsample, toneShape } from '../js/pitch.js';
import { lastDays, learnedSeries, bars, line } from '../js/charts.js';
import { readFileSync, existsSync } from 'node:fs';
import { THEMES, resolveTheme, themeAttr, barColor, isDark } from '../js/themes.js';
import { platformOf } from '../js/install.js';

const NOW = Date.UTC(2026, 11, 13, 12);
const items = (l) => l.levels.flatMap((lv) => lv.units).flatMap((u) => u.items).map(([t, r, es, p, say, kana]) => ({ t, r, es, kana }));

test('srs: lo más vencido y lo más fallado va primero', () => {
  const its = {
    'ko:a': { box: 3, due: NOW - 1 * DAY, lapses: 0 },
    'ko:b': { box: 3, due: NOW - 5 * DAY, lapses: 0 },
    'ko:c': { box: 1, due: NOW - 1 * DAY, lapses: 4 },
    'ko:d': { box: 1, due: NOW + DAY, lapses: 9 }, // aún no toca
    'zh:e': { box: 0, due: NOW - 2 * DAY, lapses: 1 },
  };
  assert.deepEqual(dueSorted(its, 'ko:', NOW), ['ko:c', 'ko:b', 'ko:a']);
  assert.equal(dueSorted(its, '', NOW).length, 4);
  assert.ok(priority(its['ko:c'], NOW) > priority(its['ko:a'], NOW));
  assert.equal(priority({ box: 0, due: null }, NOW), -Infinity);
  assert.deepEqual(hardSorted(its), ['ko:d', 'ko:c']); // ≥2 fallos y caja ≤2, venza o no
});

test('srs: un acierto sube de caja y un fallo cuenta un lapso', () => {
  let it = step(undefined, true, NOW, '2026-12-13');
  assert.equal(it.box, 1);
  assert.equal(it.learned, '2026-12-13');
  assert.equal(it.due, NOW + DAY);
  it = step(it, false, NOW, '2026-12-14');
  assert.deepEqual([it.box, it.lapses, it.due, it.learned], [0, 1, NOW, '2026-12-13']);
  for (let i = 0; i < 9; i++) it = step(it, true, NOW);
  assert.equal(it.box, 5);
  assert.equal(it.due, NOW + 15 * DAY);
});

test('wordle: fichas de cada escritura', () => {
  assert.deepEqual(targetTiles('ko', { t: '사과' }), ['ㅅ', 'ㅏ', 'ㄱ', 'ㅘ']);
  assert.equal(targetTiles('ko', { t: '가' }), null); // una sílaba: demasiado corta
  assert.deepEqual(targetTiles('ja', { t: '学校', kana: 'がっこう' }), ['が', 'っ', 'こ', 'う']);
  assert.deepEqual(targetTiles('ja', { t: 'コーヒー' }), ['こ', 'ー', 'ひ', 'ー']);
  assert.deepEqual(targetTiles('zh', { t: '你好', r: 'nǐ hǎo' }), ['n', 'i', '3', 'h', 'ao', '3']);
  assert.deepEqual(targetTiles('sv', { t: 'Äpple' }), [...'äpple']);
  assert.equal(targetTiles('sv', { t: 'god morgon' }), null);
});

test('wordle: pinyin con números, marcas, tono neutro y sin inicial', () => {
  assert.deepEqual(pinyinTiles('xie4xie'), ['x', 'ie', '4', 'x', 'ie', '5']);
  assert.deepEqual(pinyinTiles('lǜchá'), ['l', 'ü', '4', 'ch', 'a', '2']);
  assert.deepEqual(pinyinTiles('lv4 cha2'), ['l', 'ü', '4', 'ch', 'a', '2']);
  assert.deepEqual(pinyinTiles('er4'), ['·', 'er', '4']);
  assert.equal(pinyinTiles('qqq'), null);
});

test('wordle: intentos válidos e inválidos', () => {
  assert.deepEqual(guessTiles('ko', 'ㅅㅏ과', 4).tiles, ['ㅅ', 'ㅏ', 'ㄱ', 'ㅘ']);
  assert.match(guessTiles('ko', 'apple', 4).error, /Hangul/);
  assert.deepEqual(guessTiles('ja', 'gakkou', 4).tiles, ['が', 'っ', 'こ', 'う']);
  assert.deepEqual(guessTiles('ja', 'ガッコウ', 4).tiles, ['が', 'っ', 'こ', 'う']);
  assert.match(guessTiles('ja', 'sakura', 4).error, /4 kana/);
  assert.deepEqual(guessTiles('zh', 'nǐ hǎo', 6).tiles, ['n', 'i', '3', 'h', 'ao', '3']);
  assert.match(guessTiles('sv', 'katt1', 5).error, /letras/);
  assert.match(guessTiles('sv', '', 5).error, /Escribe/);
});

test('wordle: colores con letras repetidas, como el original', () => {
  assert.deepEqual(score([...'lalla'], [...'llama']), ['ok', 'near', 'near', 'no', 'ok']);
  assert.deepEqual(score([...'abcde'], [...'abcde']), Array(5).fill('ok'));
  // Chino: el tono solo se compara con tonos (un 3 de tono no es «near» por una inicial «3»).
  const t = ['n', 'i', '3', 'h', 'ao', '3'];
  assert.deepEqual(score(['h', 'ao', '3', 'n', 'i', '4'], t, 'zh'), ['near', 'near', 'ok', 'near', 'near', 'no']);
  assert.equal(shareGrid([['ok', 'near', 'no']]), '🟩🟨⬜');
  assert.equal(TRIES, 6);
});

test('wordle: cada idioma tiene palabras de sobra y la del día es estable', () => {
  for (const l of [ko, zh, ja, sv]) {
    const pool = items(l).filter((it) => targetTiles(l.id, it));
    assert.ok(pool.length >= 50, `${l.id}: solo ${pool.length} palabras para el juego`);
    assert.equal(pickDaily(pool, `${l.id}:2026-12-13:wordle`), pickDaily(pool, `${l.id}:2026-12-13:wordle`));
  }
  assert.notEqual(hash('ko:2026-12-13'), hash('ko:2026-12-14'));
});

test('rōmaji → kana como un teclado japonés', () => {
  const cases = { konnichiha: 'こんにちは', kitte: 'きって', 'ko-hi-': 'こーひー', shinbun: 'しんぶん', "kon'ya": 'こんや',
    onna: 'おんな', matcha: 'まっちゃ', tsukue: 'つくえ', si: 'し', jyuu: 'じゅう', 'ten\'in': 'てんいん', 'kōhī': 'こーひー' };
  for (const [r, k] of Object.entries(cases)) assert.equal(romajiToKana(r), k, r);
  // ida y vuelta con el vocabulario japonés
  for (const it of items(ja)) {
    const kana = it.kana || it.t;
    // を, ぢ, づ se leen como o, ji, zu: no tienen vuelta única
    if (/^[ぁ-ゖ]+$/.test(kana) && !/[をぢづ]/.test(kana)) assert.equal(romajiToKana(toRomaji(kana)), kana, kana);
  }
});

test('curva de tono: detecta la frecuencia y la forma', () => {
  const rate = 16000;
  const tone = (f, n = 1024) => Float32Array.from({ length: n }, (_, i) => 0.5 * Math.sin((2 * Math.PI * f * i) / rate) + 0.3 * Math.sin((4 * Math.PI * f * i) / rate));
  for (const f of [100, 180, 260, 400]) assert.ok(Math.abs(detect(tone(f), rate) - f) < 2, `${f} Hz`);
  assert.equal(detect(new Float32Array(1024), rate), null);
  // Glissando 150 → 300 Hz: la curva normalizada sube una octava (≈ 12 semitonos).
  let ph = 0;
  const glide = Float32Array.from({ length: rate }, (_, i) => { ph += (2 * Math.PI * (150 + (150 * i) / rate)) / rate; return 0.5 * Math.sin(ph); });
  const c = normalize(track(glide, rate)).filter((x) => x != null);
  assert.ok(c.at(-1) - c[0] > 9 && c.at(-1) - c[0] < 13);
  const ds = downsample(new Float32Array(44100), 44100);
  assert.equal(ds.rate, 11025);
  assert.deepEqual(toneShape(1), [1, 1, 1]);
  assert.ok(toneShape(4)[0] > toneShape(4).at(-1));
});

test('gráficas: días, palabras acumuladas y SVG', () => {
  const days = lastDays(3, new Date(2026, 0, 2));
  assert.deepEqual(days, ['2025-12-31', '2026-01-01', '2026-01-02']);
  const its = { 'ko:a': { box: 1, learned: '2025-12-31' }, 'ko:b': { box: 2, first: '2026-01-02' }, 'ko:c': { box: 0, first: '2026-01-01' }, 'ko:s:x': { box: 1, learned: '2026-01-01' }, 'zh:d': { box: 1, learned: '2026-01-01' } };
  assert.deepEqual(learnedSeries(its, 'ko', days), [1, 1, 2]);
  assert.match(bars([{ label: 'A1', value: 80 }], { color: 'red', caption: 'x', max: 100, threshold: 70 }), /<svg[^]*class="ref"[^]*<table/);
  assert.match(line([0, 1, 3], days, { color: 'red', caption: 'y' }), />3</);
});

test('japonés: hay trazos de todos los kana básicos y de todos los kanji del temario', () => {
  const kanji = [...new Set([...JSON.stringify(ja)].filter((c) => /\p{Script=Han}/u.test(c)))];
  const missing = kanji.filter((c) => !JA_CHARS.includes(c));
  assert.deepEqual(missing, [], `sin trazos: ${missing.join(' ')}`);
  for (const c of 'あいうえおかきくけこんアイウエオカキクケコン') assert.ok(JA_CHARS.includes(c), c);
});

// ---------- perfiles ----------
import * as P from '../js/profiles.js';

test('perfiles: el primero usa las claves de siempre y los demás las suyas', () => {
  assert.deepEqual(P.keysFor('p1'), { progress: 'idiomas-progreso-v2', settings: 'idiomas-ajustes' });
  assert.deepEqual(P.keysFor('p3'), { progress: 'idiomas-progreso-v2@p3', settings: 'idiomas-ajustes@p3' });
});

test('perfiles: el registro se repara si falta o está roto', () => {
  const mem = (v) => ({ getItem: () => v });
  assert.equal(P.loadRegistry(mem(null)).active, 'p1');
  assert.equal(P.loadRegistry(mem('{no es json')).list.length, 1);
  const r = P.loadRegistry(mem(JSON.stringify({ active: 'p9', list: [{ id: 'p2', name: 'Ana' }] })));
  assert.equal(r.active, 'p2', 'si el activo no existe, pasa al primero');
});

test('perfiles: crear, validar nombre y PIN', () => {
  let reg = P.loadRegistry({ getItem: () => null });
  assert.match(P.createProfile(reg, { name: '   ' }).error, /nombre/);
  assert.match(P.createProfile(reg, { name: 'x'.repeat(25) }).error, /24/);
  assert.match(P.createProfile(reg, { name: 'Ana', pin: '12a4' }).error, /PIN/);
  const a = P.createProfile(reg, { name: '  José   Luis ', avatar: '🐼', pin: '1234' }, 'T');
  assert.equal(a.id, 'p2');
  reg = a.reg;
  const jose = reg.list.find((p) => p.id === 'p2');
  assert.equal(jose.name, 'José Luis');
  assert.notEqual(jose.pin, '1234', 'el PIN no se guarda tal cual');
  assert.ok(P.checkPin(jose, '1234'));
  assert.ok(!P.checkPin(jose, '4321'));
  // «José» con tilde combinada (NFD) es el mismo nombre; mayúsculas y tildes tampoco distinguen.
  assert.match(P.createProfile(reg, { name: 'José luis' }).error, /Ya hay/);
  assert.match(P.createProfile(reg, { name: 'jose luis' }).error, /Ya hay/);
  assert.equal(P.createProfile(reg, { name: '민수' }).id, 'p3');
});

test('perfiles: editar, cambiar, borrar y cuándo pedir quién estudia', () => {
  let reg = P.createProfile(P.loadRegistry({ getItem: () => null }), { name: 'Ana' }).reg;
  assert.ok(P.needsPicker(reg, null), 'con dos perfiles se pregunta al abrir');
  assert.ok(!P.needsPicker(reg, 'p1'), 'una vez elegido, no');
  reg = P.updateProfile(reg, 'p1', { name: 'Ismael', pin: '0000' }).reg;
  assert.ok(P.checkPin(reg.list[0], '0000'));
  assert.match(P.updateProfile(reg, 'p1', { name: 'ana' }).error, /Ya hay/);
  reg = P.updateProfile(reg, 'p1', { pin: '' }).reg;
  assert.equal(reg.list[0].pin, null, 'PIN vacío lo quita');
  reg = P.setActive(reg, 'p2').reg;
  const del = P.deleteProfile(reg, 'p2');
  assert.deepEqual(del.removeKeys, ['idiomas-progreso-v2@p2', 'idiomas-ajustes@p2']);
  assert.equal(del.reg.active, 'p1', 'al borrar el activo pasa a otro');
  assert.match(P.deleteProfile(del.reg, 'p1').error, /al menos/);
  // Un solo perfil: solo se pregunta si tiene PIN.
  assert.ok(!P.needsPicker(del.reg, null));
  assert.ok(P.needsPicker(P.updateProfile(del.reg, 'p1', { pin: '1111' }).reg, null));
});

test('perfiles: resumen sin contar frases ni preguntas', () => {
  const s = P.summary({ xp: 30, streak: 4, lastDay: '2026-12-12', items: { 'ko:한': { box: 2 }, 'ko:s:x': { box: 3 }, 'sv:hej': { box: 0 } } }, '2026-12-13', '2026-12-12');
  assert.deepEqual(s, { xp: 30, streak: 4, words: 1, lastDay: '2026-12-12' });
  assert.equal(P.summary({ streak: 4, lastDay: '2026-12-01' }, '2026-12-13', '2026-12-12').streak, 0, 'racha caducada');
  assert.equal(P.summary(null, 'a', 'b').xp, 0);
});

test('perfiles: el progreso de cada perfil va por separado', async () => {
  const mem = new Map([
    ['idiomas-perfiles', JSON.stringify({ active: 'p2', list: [{ id: 'p1', name: 'Yo' }, { id: 'p2', name: 'Ana' }] })],
    ['idiomas-progreso-v2', JSON.stringify({ xp: 99, items: {} })],
    ['idiomas-progreso-v1', JSON.stringify({ xp: 7, items: {} })],
  ]);
  globalThis.localStorage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
  const store = await import('../js/store.js?perfil-p2');
  assert.equal(store.profileId, 'p2');
  assert.equal(store.stats().xp, 0, 'Ana empieza de cero, sin heredar la v1 ni el progreso del primero');
  store.addXp(5);
  store.setSetting('theme', 'dark');
  assert.equal(JSON.parse(mem.get('idiomas-progreso-v2@p2')).xp, 5);
  assert.equal(JSON.parse(mem.get('idiomas-progreso-v2')).xp, 99, 'el primero no cambia');
  assert.equal(JSON.parse(mem.get('idiomas-ajustes@p2')).theme, 'dark');
  assert.ok(!mem.has('idiomas-ajustes'));
  const { data } = store.parseCode(store.exportCode());
  assert.equal(data.profile.name, 'Ana', 'la copia lleva el nombre para crear el perfil en otro dispositivo');
  assert.equal(data.progress.xp, 5);
});

const ROOT = new URL('../', import.meta.url);
const readText = (f) => readFileSync(new URL(f, ROOT), 'utf8');

test('temas: «sistema» sigue al móvil y un valor desconocido no rompe nada', () => {
  assert.equal(resolveTheme('auto', true), 'dark');
  assert.equal(resolveTheme('auto', false), 'light');
  assert.equal(resolveTheme('sepia', true), 'sepia', 'un tema elegido no depende del sistema');
  assert.equal(resolveTheme('lila', false), 'light', 'valor viejo o roto → como el sistema');
  assert.equal(themeAttr('auto'), null);
  assert.equal(themeAttr('lila'), null);
  assert.equal(themeAttr('black'), 'black');
  assert.equal(barColor('black', false), '#000000', 'las barras del sistema van del color del fondo');
  assert.equal(barColor('auto', true), '#141B2E');
  assert.ok(isDark('black', false) && !isDark('contrast', true));
});

test('temas: cada tema tiene su bloque en el CSS con el mismo fondo que su muestra', () => {
  const css = readText('css/styles.css');
  assert.ok(THEMES.length >= 5 && THEMES[0].id === 'auto');
  for (const t of THEMES.slice(1)) {
    if (t.id === 'light') { assert.match(css, new RegExp(`--paper: ${t.paper};`)); continue; }
    const blocks = [...css.matchAll(new RegExp(`:root\\[data-theme="${t.id}"\\][^{]*\\{([^}]*)\\}`, 'g'))].map((m) => m[1]).join('');
    assert.ok(blocks.includes('--paper'), `falta el bloque CSS del tema ${t.id}`);
    assert.ok(css.includes(`--paper: ${t.paper}`), `el fondo de ${t.id} no coincide con su muestra (${t.paper})`);
  }
});

test('instalar: detecta iPhone, iPad (que se hace pasar por Mac), Android y escritorio', () => {
  assert.equal(platformOf('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)'), 'ios');
  assert.equal(platformOf('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 5), 'ios');
  assert.equal(platformOf('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 0), 'desktop');
  assert.equal(platformOf('Mozilla/5.0 (Linux; Android 14; SM-A266B) Chrome/131'), 'android');
});

test('instalar: el manifiesto tiene lo que Chrome pide para instalar y sus ficheros existen', () => {
  const m = JSON.parse(readText('manifest.webmanifest'));
  assert.ok(m.name && m.short_name && m.start_url && m.id);
  assert.ok(['standalone', 'fullscreen', 'minimal-ui'].includes(m.display));
  const sizes = (purpose) => m.icons.filter((i) => i.purpose.split(' ').includes(purpose)).map((i) => i.sizes);
  assert.ok(sizes('any').includes('192x192') && sizes('any').includes('512x512'), 'faltan los iconos PNG 192 y 512');
  assert.ok(sizes('maskable').includes('512x512'), 'falta el icono adaptable (maskable) para Android');
  for (const f of [...m.icons, ...m.screenshots].map((i) => i.src)) assert.ok(existsSync(new URL(f, ROOT)), `no existe ${f}`);
  const sw = readText('sw.js');
  for (const f of ['js/themes.js', 'js/install.js', 'icons/icon-192.png']) assert.ok(sw.includes(`'${f}'`), `sw.js no guarda ${f} para usarla sin conexión`);
});
