// Pruebas del temario y de la lógica sin navegador:  node --test tests/
import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import ko from '../js/data/ko.js';
import zh from '../js/data/zh.js';
import sv from '../js/data/sv.js';
import ja from '../js/data/ja.js';
import zhExtra from '../js/data/zh-extra.js';
import CHARS from '../vendor/hanzi-data/chars.js';
import { charTones, numbered, syllables } from '../js/tones.js';
import { compose, decompose, isSyllable } from '../js/hangul.js';
import { checkTyped, lev } from '../js/answers.js';
import { toRomaji, romajiKey, hasKanji } from '../js/kana.js';

const LANGS = [ko, zh, ja, sv];
const units = (l) => l.levels.flatMap((lv) => lv.units);

for (const l of LANGS) {
  test(`${l.id}: cada unidad está completa`, () => {
    for (const u of units(l)) {
      assert.ok(u.title && u.icon, `unidad sin título o icono en ${l.id}`);
      assert.ok(u.items.length >= 4, `${l.id} «${u.title}»: menos de 4 palabras`);
      const ts = u.items.map((i) => i[0]);
      assert.equal(new Set(ts).size, ts.length, `${l.id} «${u.title}»: palabra repetida`);
      const es = u.items.map((i) => i[2]);
      assert.equal(new Set(es).size, es.length, `${l.id} «${u.title}»: significado repetido`);
      for (const it of u.items) assert.ok(it[0] && it[1] && it[2], `${l.id}: palabra incompleta ${JSON.stringify(it)}`);
      for (const [tok, es2] of u.s || []) {
        assert.ok(tok.split('|').length >= 2, `${l.id}: frase de un solo trozo «${tok}»`);
        assert.ok(es2, `${l.id}: frase sin traducción «${tok}»`);
      }
    }
  });

  test(`${l.id}: los diálogos tienen hablantes y huecos válidos`, () => {
    const dialogs = l.levels.map((lv) => lv.dialog).filter(Boolean);
    assert.ok(dialogs.length >= 2, `${l.id}: faltan diálogos`);
    for (const d of dialogs) {
      assert.ok(d.title && d.people, `${l.id}: diálogo sin título o personas`);
      const gaps = d.lines.filter((line) => line[4]);
      assert.ok(gaps.length >= 4, `${l.id} «${d.title}»: menos de 4 huecos`);
      for (const [who, t, , es, gap] of d.lines) {
        assert.ok(d.people[who], `${l.id} «${d.title}»: hablante desconocido ${who}`);
        assert.ok(t && es, `${l.id} «${d.title}»: línea incompleta`);
        if (gap) assert.ok(t.includes(gap), `${l.id} «${d.title}»: el hueco «${gap}» no está en «${t}»`);
      }
    }
  });
}

for (const l of LANGS) {
  test(`${l.id}: las lecturas tienen texto y preguntas válidas`, () => {
    assert.ok(l.readings?.length >= 3, `${l.id}: faltan lecturas`);
    for (const r of l.readings) {
      assert.ok(r.title && r.icon && l.levels[r.level], `${l.id}: lectura sin título, icono o nivel válido`);
      assert.ok(r.lines.length >= 4, `${l.id} «${r.title}»: texto demasiado corto`);
      for (const [t, rom, es] of r.lines) assert.ok(t && es && (l.id === 'sv' || rom), `${l.id} «${r.title}»: línea incompleta`);
      assert.ok(r.questions.length >= 3, `${l.id} «${r.title}»: pocas preguntas`);
      for (const [q, ...opts] of r.questions) {
        assert.ok(q && opts.length === 4, `${l.id} «${r.title}»: la pregunta «${q}» necesita 4 opciones`);
        assert.equal(new Set(opts).size, 4, `${l.id} «${r.title}»: opciones repetidas en «${q}»`);
      }
    }
  });
}

test('los trazos agrupados por bloque tienen todos los caracteres de chars.js', () => {
  for (const c of CHARS) {
    const id = (c.codePointAt(0) >> 8).toString(16);
    const pack = JSON.parse(readFileSync(new URL(`../vendor/hanzi-data/p${id}.json`, import.meta.url), 'utf8'));
    assert.ok(pack[c]?.strokes?.length, `sin trazos en p${id}.json: ${c}`);
  }
});

test('zh: el pinyin cuadra con los caracteres y hay trazos para todos', () => {
  for (const u of units(zh)) for (const [t, r] of u.items) {
    assert.ok(charTones(t, r), `sin tonos para ${t} ${r} (${syllables(r).join('/')})`);
    for (const c of t) if (/\p{Script=Han}/u.test(c)) assert.ok(CHARS.includes(c), `faltan los trazos de ${c}`);
  }
  for (const lv of zh.levels) for (const [, t, r] of lv.dialog?.lines || []) assert.ok(charTones(t, r), `diálogo sin tonos: ${t}`);
  for (const rd of zh.readings) for (const [t, r] of rd.lines) assert.ok(charTones(t, r), `lectura sin tonos: ${t}`);
  for (const u of units(zh)) for (const [t, r] of u.note?.ex || []) if (!t.includes('=')) assert.ok(charTones(t, r), `ejemplo sin tonos: ${t}`);
});

test('zh: vocabulario ampliado del glosario', () => {
  assert.ok(zhExtra.length > 900);
  const course = new Set(units(zh).flatMap((u) => u.items.map((it) => it[0])));
  const seen = new Set();
  for (const [t, r, es, lesson, more] of zhExtra) {
    assert.ok(/^\p{Script=Han}+$/u.test(t), t);
    assert.ok(es && r, t);
    assert.ok(lesson >= 1 && lesson <= 12 && (more === 0 || more === 1), t);
    assert.ok(!course.has(t), `${t} ya está en el curso`);
    assert.ok(!seen.has(t + r), `${t} repetida`);
    seen.add(t + r);
    assert.ok(charTones(t, r), `${t} ${r}: el pinyin no cuadra`);
  }
});

test('tonos: sílabas y números', () => {
  assert.deepEqual(syllables('Xībānyá rén'), ['Xī', 'bān', 'yá', 'rén']);
  assert.deepEqual(syllables("Xī'ān"), ['Xī', 'ān']);
  assert.deepEqual(syllables('xiān'), ['xiān']);
  assert.deepEqual(syllables('Ānnà'), ['Ān', 'nà']);
  assert.deepEqual(syllables('xīngqīèr'), ['xīng', 'qī', 'èr']);
  assert.deepEqual(syllables('yìdiǎnr hǎowánr'), ['yì', 'diǎnr', 'hǎo', 'wánr']);
  assert.deepEqual(syllables('gōnggòng qìchē'), ['gōng', 'gòng', 'qì', 'chē']);
  assert.deepEqual(charTones('哪儿', 'nǎr'), [3, 5]);
  assert.deepEqual(charTones('一点儿', 'yìdiǎnr'), [4, 3, 5]);
  assert.equal(numbered('nǐ hǎo ma?'), 'ni3hao3ma');
});

test('hangul: componer y descomponer todas las sílabas del temario', () => {
  for (const u of units(ko)) for (const [t] of u.items) for (const ch of t) {
    if (isSyllable(ch)) assert.equal(compose(decompose(ch)), ch);
  }
  assert.deepEqual(decompose('한'), ['ㅎ', 'ㅏ', 'ㄴ']);
});

test('respuestas escritas', () => {
  const zhItem = { t: '你好', r: 'nǐ hǎo', es: 'Hola' };
  const zhUnit = { items: [zhItem] };
  assert.equal(checkTyped({ id: 'zh' }, zhUnit, zhItem, 'ni3 hao3').ok, true);
  assert.equal(checkTyped({ id: 'zh' }, zhUnit, zhItem, 'nǐhǎo').ok, true);
  assert.equal(checkTyped({ id: 'zh' }, zhUnit, zhItem, 'ni2 hao3').ok, false);
  assert.equal(checkTyped({ id: 'zh' }, zhUnit, zhItem, '你好').ok, true);
  const ma = [{ t: '妈', r: 'mā' }, { t: '马', r: 'mǎ' }];
  assert.ok(checkTyped({ id: 'zh' }, { items: ma }, ma[0], 'ma').retry, 'debe pedir el tono si hay homófonos');
  const k = { t: '안녕하세요', r: 'annyeonghaseyo' };
  assert.equal(checkTyped({ id: 'ko' }, { items: [k] }, k, '안녕하세요').ok, true);
  assert.equal(checkTyped({ id: 'ko' }, { items: [k] }, k, 'annyeonghaseyo').ok, true);
  assert.equal(checkTyped({ id: 'ko' }, { items: [k] }, k, 'gamsahamnida').ok, false);
  const s = { t: 'äpple', r: '' };
  const r = checkTyped({ id: 'sv' }, { items: [s] }, s, 'apple');
  assert.equal(r.ok, true);
  assert.ok(r.note, 'sin tildes: correcto con aviso');
  assert.equal(lev('kitten', 'sitting'), 3);
});

test('copia de seguridad: exportar e importar', async () => {
  const mem = new Map();
  globalThis.localStorage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
  const store = await import('../js/store.js');
  store.answer('ko:한', true);
  store.addXp(20);
  store.setSetting('theme', 'dark');
  const code = store.exportCode();
  mem.clear();
  assert.equal(store.importCode('basura'), 'Ese texto no es una copia de Trío.');
  assert.equal(store.importCode(code), null);
  const saved = JSON.parse(mem.get('idiomas-progreso-v2'));
  assert.equal(saved.items['ko:한'].box, 1);
  assert.equal(saved.xp, 20);
  assert.equal(JSON.parse(mem.get('idiomas-ajustes')).theme, 'dark');
  store.markSeen('sv:hej');
  assert.equal(store.learnedCount(['sv:hej']), 0, 'ver una tarjeta no cuenta como aprendida');
  assert.ok(!store.dueKeys().includes('sv:hej'), 'una palabra solo vista no entra en el repaso');
});

test('recordatorio diario (.ics)', async () => {
  const { reminderIcs } = await import('../js/reminder.js');
  const ics = reminderIcs('08:30', new Date(2026, 0, 5, 12));
  assert.match(ics, /^BEGIN:VCALENDAR\r\n/);
  assert.match(ics, /\r\nDTSTART:20260105T083000\r\n/);
  assert.match(ics, /\r\nRRULE:FREQ=DAILY\r\n/);
  assert.match(ics, /BEGIN:VALARM[\s\S]*END:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n$/);
  assert.match(reminderIcs('xx'), /T190000\r\n/);
});

test('guía de pronunciación: ejemplos coherentes', async () => {
  const { GUIDE } = await import('../js/pronunciation.js');
  for (const id of ['ko', 'zh', 'ja', 'sv']) {
    assert.ok(GUIDE[id].rows.length >= 8, id);
    for (const row of GUIDE[id].rows) assert.equal(row.length, 5, row[0]);
  }
  for (const [, , t, r] of GUIDE.zh.rows) assert.ok(charTones(t, r), `${t} ${r}`);
  for (const [, , t] of GUIDE.ko.rows) assert.ok(/^[가-힣]+$/.test(t), t);
  for (const [, , t, r] of GUIDE.ja.rows) assert.equal(romajiKey(t), romajiKey(r), `${t} ${r}`);
});

test('niveles MCER: cada tema tiene su nivel, en orden', () => {
  const ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  for (const l of LANGS) {
    const idx = l.levels.map((lv) => ORDER.indexOf(lv.cefr));
    assert.ok(idx.every((i) => i >= 0), `${l.id}: tema sin nivel MCER`);
    assert.deepEqual(idx, [...idx].sort((a, b) => a - b), `${l.id}: niveles desordenados`);
    // Cada nivel con contenido tiene material para su examen: frases y al menos una lectura.
    for (const c of new Set(l.levels.map((lv) => lv.cefr))) {
      const lis = l.levels.map((lv, i) => (lv.cefr === c ? i : -1)).filter((i) => i >= 0);
      assert.ok(lis.flatMap((i) => l.levels[i].units).some((u) => (u.s || []).length), `${l.id} ${c}: sin frases`);
      assert.ok((l.readings || []).some((r) => lis.includes(r.level)), `${l.id} ${c}: sin lectura`);
    }
  }
});

test('kana: rōmaji de hiragana, katakana, っ, ー y combinaciones', () => {
  assert.equal(toRomaji('ありがとう'), 'arigatou');
  assert.equal(toRomaji('がっこう'), 'gakkou');
  assert.equal(toRomaji('コーヒー'), 'koohii');
  assert.equal(toRomaji('きょう'), 'kyou');
  assert.equal(toRomaji('ちょっと'), 'chotto');
  assert.equal(toRomaji('まっちゃ'), 'matcha');
  assert.equal(toRomaji('しんぶん'), 'shinbun');
  assert.equal(toRomaji('パーティー'), 'paatii');
  // Distintas romanizaciones de la misma lectura dan la misma clave.
  for (const [a, b] of [['gakkō', 'gakkou'], ['kōhī', 'koohii'], ['shi', 'si'], ['tsukue', 'tukue'], ['fuji', 'huzi'], ['konnichiwa', 'こんにちは'], ['shimbun', 'shinbun']]) {
    assert.equal(romajiKey(a), romajiKey(b), `${a} = ${b}`);
  }
});

test('ja: la furigana y el rōmaji cuadran con la escritura', () => {
  for (const u of units(ja)) for (const [t, r, es, , , kana] of u.items) {
    if (hasKanji(t)) assert.ok(kana && !hasKanji(kana), `${t}: falta la furigana`);
    else assert.ok(!kana, `${t}: furigana sin kanji`);
    assert.equal(romajiKey(kana || t), romajiKey(r), `${t} (${kana || t}) no se lee «${r}» (${es})`);
  }
});

test('ja: respuestas escritas en kana, kanji o rōmaji', () => {
  const lang = { id: 'ja' };
  const unit = { items: [] };
  const gakko = { t: '学校', r: 'gakkō', kana: 'がっこう' };
  assert.equal(checkTyped(lang, unit, gakko, '学校').ok, true);
  assert.equal(checkTyped(lang, unit, gakko, 'がっこう').ok, true);
  assert.equal(checkTyped(lang, unit, gakko, 'ガッコウ').ok, true);
  assert.equal(checkTyped(lang, unit, gakko, 'gakkou').ok, true);
  assert.equal(checkTyped(lang, unit, gakko, 'gakko').ok, true);
  assert.equal(checkTyped(lang, unit, gakko, 'がこう').ok, false);
  assert.equal(checkTyped(lang, unit, gakko, '学生').ok, false);
  const tsu = { t: 'つ', r: 'tsu', kana: '' };
  assert.equal(checkTyped(lang, unit, tsu, 'tu').ok, true);
  assert.equal(checkTyped(lang, unit, tsu, 'su').ok, false);
});

// ---------- cultura ----------
import koCulture from '../js/data/ko-culture.js';
import zhCulture from '../js/data/zh-culture.js';
import jaCulture from '../js/data/ja-culture.js';
import svCulture from '../js/data/sv-culture.js';

const CULTURE = { ko: koCulture, zh: zhCulture, ja: jaCulture, sv: svCulture };
for (const [id, topics] of Object.entries(CULTURE)) {
  test(`${id}: los temas de cultura están completos`, () => {
    assert.ok(topics.length >= 6, `${id}: pocos temas de cultura`);
    const ids = new Set();
    for (const tp of topics) {
      // El id va en la ruta (#ctema-ko-mesa, separada por guiones) y en la clave de repaso (lang:c:id:n).
      assert.match(tp.id, /^[a-z]+$/, `${id}: id de tema no válido «${tp.id}»`);
      assert.ok(!ids.has(tp.id), `${id}: tema repetido ${tp.id}`);
      ids.add(tp.id);
      for (const f of ['cat', 'icon', 'title', 'tip']) assert.ok(tp[f]?.trim(), `${id}/${tp.id}: falta ${f}`);
      assert.ok(tp.text.length >= 2 && tp.text.every((p) => p.length > 40), `${id}/${tp.id}: texto demasiado corto`);
      assert.ok(tp.words.length >= 3, `${id}/${tp.id}: faltan palabras clave`);
      for (const [t, r, es] of tp.words) {
        assert.ok(t && es, `${id}/${tp.id}: palabra incompleta`);
        assert.ok(r, `${id}/${tp.id}: ${t} sin lectura`);
        assert.equal(t, t.normalize('NFC'), `${id}/${tp.id}: ${t} no está en NFC`);
      }
      assert.ok(tp.quiz.length >= 2, `${id}/${tp.id}: faltan preguntas`);
      for (const [q, answer, wrong, why] of tp.quiz) {
        assert.ok(q && answer && why, `${id}/${tp.id}: pregunta incompleta`);
        assert.equal(wrong.length, 3, `${id}/${tp.id}: «${q}» necesita 3 opciones falsas`);
        assert.equal(new Set([answer, ...wrong]).size, 4, `${id}/${tp.id}: opciones repetidas en «${q}»`);
      }
    }
  });
}

test('zh: el pinyin de las palabras de cultura cuadra con los caracteres', () => {
  for (const tp of zhCulture) for (const [t, r] of tp.words) assert.ok(charTones(t, r), `${tp.id}: ${t} / ${r}`);
});

test('ja: la furigana y el rōmaji de las palabras de cultura cuadran', () => {
  for (const tp of jaCulture) for (const [t, r, , , kana] of tp.words) {
    if (hasKanji(t)) assert.ok(kana && !hasKanji(kana), `${t}: falta la furigana`);
    else assert.ok(!kana, `${t}: furigana sin kanji`);
    assert.equal(romajiKey(kana || t), romajiKey(r), `${t} (${kana || t}) no se lee «${r}»`);
  }
});

test('ko: las palabras de cultura están en hangul', () => {
  for (const tp of koCulture) for (const [t] of tp.words) assert.ok(/^[가-힣 ]+$/.test(t), `${tp.id}: ${t}`);
});
