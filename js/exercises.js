// Ejercicios y motor de las sesiones de práctica.
// Reconocer: meaning (¿qué significa?), reverse (¿cómo se dice?), listen (escucha), picture (dibujo), match (empareja).
// Producir: type (escribe), stroke (traza el carácter), compose (monta la palabra en Hangul), build (ordena la frase).
// Diálogo: gap (completa el hueco).
import * as store from './store.js';
import * as voice from './speech.js';
import { LANGS, BY_KEY, levelUnits, sentenceText, sentenceTones, furigana, cultureTopic } from './content.js';
import { compose, composable, decompose, lookalikes } from './hangul.js';
import { hasStrokes, practice, animate } from './hanzi.js';
import { lev, latin, checkTyped } from './answers.js';
import {
  view, esc, shuffle, plural, gl, word, rom, sentence, picture, say, speakerBtn, progressBar,
  finish, setTheme, setKeys, updateNav,
} from './ui.js';

// ---------- parecido entre palabras (para distractores) ----------
function similarity(a, b) {
  const ra = latin(a.r || a.t);
  const rb = latin(b.r || b.t);
  const romSim = 1 - lev(ra, rb) / Math.max(ra.length, rb.length, 1);
  const shared = [...new Set(a.t)].filter((c) => c.trim() && b.t.includes(c)).length;
  const sameLen = [...a.t].length === [...b.t].length ? 0.3 : 0;
  return romSim + shared * 0.4 + sameLen;
}

// Tres opciones falsas: parecidas a la correcta, de esta unidad o de las anteriores.
function distractors(lang, unit, item, n = 3) {
  // Las palabras del vocabulario ampliado compiten con las de su misma lección.
  const units = unit.extra ? [unit, ...lang.units] : lang.units.slice(0, unit.idx + 1);
  const pool = units.flatMap((u) => u.items.map((it) => ({ it, same: u === unit })))
    .filter(({ it }) => it.key !== item.key && it.t !== item.t && it.es !== item.es);
  const seen = new Set();
  const ranked = pool
    .map(({ it, same }) => ({ it, s: similarity(item, it) + (same ? 0.5 : 0) + Math.random() * 0.25 }))
    .sort((a, b) => b.s - a.s)
    .filter(({ it }) => !seen.has(it.es) && seen.add(it.es));
  return shuffle(ranked.slice(0, n + 3)).slice(0, n).map((x) => x.it);
}

// ---------- preguntas ----------
export function choiceQuestion(lang, unit, item) {
  const types = ['meaning', 'reverse'];
  if (voice.canSpeak(lang.voice, item.say || item.t)) types.push('listen');
  if (item.p) types.push('picture', 'picture');
  const type = types[Math.floor(Math.random() * types.length)];
  return { kind: 'choice', type, lang, unit, item, options: shuffle([item, ...distractors(lang, unit, item)]) };
}

const isHan = (t) => /^\p{Script=Han}+$/u.test(t);
// Pregunta de producción adecuada a la palabra (o null si no hay ninguna).
export function productionQuestion(lang, unit, item) {
  if (lang.id === 'zh' && isHan(item.t) && hasStrokes(item.t) && Math.random() < 0.5) return { kind: 'stroke', lang, unit, item };
  // Japonés: kana o kanji (palabras de hasta 3 caracteres con trazos), menos a menudo que escribir.
  if (lang.id === 'ja' && hasStrokes(item.t, 'ja') && Math.random() < 0.35) return { kind: 'stroke', lang, unit, item };
  if (lang.id === 'ko' && composable(item.t) && Math.random() < 0.5) return { kind: 'compose', lang, unit, item };
  return { kind: 'type', lang, unit, item };
}

export function unitQuestions(lang, unit) {
  const items = shuffle(unit.items).slice(0, 8);
  // Las palabras ya acertadas alguna vez pasan a producción (máx. 3): primero reconocer, luego producir.
  let prod = 0;
  const qs = items.map((it) => {
    const known = store.getItem(it.key)?.box > 0;
    const syllableUnit = lang.id === 'ko' && unit.level === 0 && composable(it.t);
    if ((known || syllableUnit) && prod < 3) {
      prod++;
      return syllableUnit ? { kind: 'compose', lang, unit, item: it } : productionQuestion(lang, unit, it);
    }
    return choiceQuestion(lang, unit, it);
  });
  // Intercalar 2 palabras ya aprendidas de unidades anteriores (repaso).
  const old = shuffle(lang.units.slice(0, unit.idx).flatMap((u) => u.items.filter((it) => store.getItem(it.key)?.box > 0).map((it) => [u, it]))).slice(0, 2);
  old.forEach(([u, it]) => qs.splice(Math.floor(Math.random() * qs.length), 0, choiceQuestion(lang, u, it)));
  if (unit.items.length >= 4) qs.splice(Math.min(3, qs.length), 0, { kind: 'match', lang, items: shuffle(unit.items).slice(0, 4) });
  shuffle(unit.sents).slice(0, 2).forEach((s) => qs.push({ kind: 'build', lang, s }));
  return qs;
}

export function reviewQuestions(keys) {
  return keys.map((k) => {
    if (!BY_KEY[k]) return studyQuestion(k);
    const { lang, unit, item } = BY_KEY[k];
    const box = store.getItem(item.key)?.box || 0;
    return box >= 2 && Math.random() < 0.4 ? productionQuestion(lang, unit, item) : choiceQuestion(lang, unit, item);
  }).filter(Boolean);
}

// Huecos de un diálogo: una pregunta por línea marcada.
export function gapQuestions(lang, dialog) {
  const vocab = levelUnits(lang, dialog.level).flatMap((u) => u.items.map((i) => i.t)).concat(dialog.lines.map((l) => l.gap));
  return dialog.lines.map((line, i) => ({ line, i })).filter(({ line }) => line.gap).map(({ line, i }) => {
    const pool = [...new Set(vocab)].filter((t) => t && t !== line.gap && !line.t.includes(t) && !/[?？]/.test(t))
      .map((t) => ({ t, s: 1 - Math.abs([...t].length - [...line.gap].length) / 6 + Math.random() * 0.6 }))
      .sort((a, b) => b.s - a.s).slice(0, 6);
    return { kind: 'gap', lang, dialog, i, options: shuffle([line.gap, ...shuffle(pool).slice(0, 3).map((x) => x.t)]) };
  });
}

// Comprensión lectora: una pregunta por pregunta del texto, con las opciones mezcladas.
// Cada pregunta tiene su clave de repaso (lang:q:texto:pregunta), así vuelve cuando toca.
const readingQuestion = (lang, reading, qi) => {
  const q = reading.questions[qi];
  return { kind: 'read', lang, reading, q, key: `${lang.id}:q:${reading.idx}:${qi}`, options: shuffle(q.options) };
};
export const readingQuestions = (lang, reading) => reading.questions.map((_, qi) => readingQuestion(lang, reading, qi));

// Cultura: preguntas de comprensión de un tema. La clave usa el id del tema (no su posición),
// así añadir o reordenar temas no mezcla el progreso: lang:c:tema:pregunta.
const cultureQuestion = (lang, topic, qi) => {
  const q = topic.quiz[qi];
  return { kind: 'culture', lang, topic, q, key: `${lang.id}:c:${topic.id}:${qi}`, options: shuffle(q.options) };
};
export const cultureQuestions = (lang, topic) => topic.quiz.map((_, qi) => cultureQuestion(lang, topic, qi));
// Repaso de cultura: preguntas mezcladas de varios temas.
export const cultureMix = (lang, topics, n = 8) => shuffle(topics.flatMap((tp) => cultureQuestions(lang, tp))).slice(0, n);

// Comprensión auditiva: frases y líneas de diálogo de un nivel; se elige el significado.
const hearPool = (lang, li) => [
  ...levelUnits(lang, li).flatMap((u) => u.sents.map((s) => ({ t: sentenceText(lang, s), r: '', es: s.es }))),
  ...(lang.dialogs[li]?.lines || []).map((l) => ({ t: l.t, r: l.r, es: l.es })),
].filter((x, i, a) => a.findIndex((y) => y.es === x.es) === i);
// Clave de repaso de una frase oída: lang:s:frase.
const hearQuestion = (lang, pool, x) => ({
  kind: 'hear', lang, item: x, key: `${lang.id}:s:${x.t}`,
  options: shuffle([x.es, ...shuffle(pool.filter((y) => y.es !== x.es)).slice(0, 3).map((y) => y.es)]),
});
export function hearQuestions(lang, li, n = 8) {
  const pool = hearPool(lang, li);
  return shuffle(pool).slice(0, n).map((x) => hearQuestion(lang, pool, x));
}

// Examen de un nivel MCER: vocabulario, producción, gramática (ordenar frases), diálogo, lectura y escucha,
// con preguntas de todos los temas del nivel. Cada pregunta lleva su sección para el resultado.
export function examQuestions(lang, band) {
  const units = band.levels.flatMap((li) => levelUnits(lang, li)).filter((u) => u.items.length >= 2);
  const pairs = shuffle(units.flatMap((u) => u.items.map((it) => [u, it])));
  const tag = (section) => (q) => ({ ...q, section });
  const vocab = pairs.slice(0, 8).map(([u, it]) => choiceQuestion(lang, u, it));
  const write = pairs.slice(8).filter(([, it]) => it.r || lang.id === 'sv').slice(0, 3).map(([u, it]) => ({ kind: 'type', lang, unit: u, item: it }));
  const build = shuffle(units.flatMap((u) => u.sents)).slice(0, 4).map((s) => ({ kind: 'build', lang, s }));
  const dialogs = band.levels.map((li) => lang.dialogs[li]).filter(Boolean);
  const gaps = dialogs.length ? shuffle(gapQuestions(lang, shuffle(dialogs)[0])).slice(0, 2) : [];
  const readings = lang.readings.filter((r) => band.levels.includes(r.level));
  const read = readings.length ? readingQuestions(lang, shuffle(readings)[0]).slice(0, 3) : [];
  const canHear = voice.canSpeak(lang.voice, lang.units[0].items[0].t);
  const hearLevels = band.levels.filter((li) => hearPool(lang, li).length >= 4);
  const hear = canHear && hearLevels.length ? hearQuestions(lang, shuffle(hearLevels)[0], 3) : [];
  return [
    ...vocab.map(tag('Vocabulario')), ...write.map(tag('Escritura')), ...build.map(tag('Gramática')),
    ...gaps.map(tag('Diálogo')), ...read.map(tag('Lectura')), ...hear.map(tag('Escucha')),
  ];
}

// Pregunta de repaso para una clave de lectura o de escucha (o null si ya no existe).
function studyQuestion(key) {
  const m = /^(\w+):([qsc]):(.*)$/.exec(key);
  const lang = m && LANGS[m[1]];
  if (!lang) return null;
  if (m[2] === 'c') {
    const [tid, qi] = m[3].split(':');
    const topic = cultureTopic(lang, tid);
    return topic?.quiz[qi] ? cultureQuestion(lang, topic, +qi) : null;
  }
  if (m[2] === 'q') {
    const [ri, qi] = m[3].split(':').map(Number);
    const reading = lang.readings[ri];
    return reading?.questions[qi] ? readingQuestion(lang, reading, qi) : null;
  }
  for (let li = 0; li < lang.levels.length; li++) {
    const pool = hearPool(lang, li);
    const x = pool.find((y) => y.t === m[3]);
    if (x) return hearQuestion(lang, pool, x);
  }
  return null;
}

// ---------- motor de la sesión ----------
export function quiz(questions, { back, backLabel, onEnd, result }) {
  updateNav(null);
  let pos = 0;
  let right = 0;
  const marks = [];
  if (!questions.length) { location.hash = back; return; }

  const done = (ok, fbHtml, after) => {
    if (ok) right++;
    marks[pos] = ok;
    const fb = view.querySelector('.feedback');
    fb.className = `feedback ${ok ? 'ok' : 'ko'}`;
    fb.innerHTML = `<div><p class="fb-title">${ok ? '✓ ¡Correcto!' : '✗ Casi'}</p>${fbHtml}</div><button class="btn" data-next>Continuar</button>`;
    fb.hidden = false;
    const next = fb.querySelector('[data-next]');
    next.focus();
    next.addEventListener('click', () => { pos++; render(); });
    setKeys((e) => { if (e.key === 'Enter') { e.preventDefault(); next.click(); } });
    after?.();
  };
  const wordFb = (lang, it, note = '') => `<p class="fb-word">${word(lang, it.t, it.r)} ${rom(lang, it.r)}</p><p>${esc(it.es)}</p>${note ? `<p class="fb-note">${note}</p>` : ''}`;

  const render = () => {
    if (pos >= questions.length) {
      const xp = right * 10;
      store.addXp(xp);
      onEnd?.(right, questions.length);
      if (result) return finish({ lang: questions[0].lang, xp, ...result(right, questions.length, questions.map((q, i) => [q, Boolean(marks[i])])) });
      return finish({
        lang: questions[0].lang, xp,
        title: right === questions.length ? '¡Perfecto!' : right >= questions.length / 2 ? '¡Bien hecho!' : 'Buen intento',
        line: `Acertaste ${right} de ${questions.length}.${right < questions.length ? ' Lo que fallaste volverá en tu repaso.' : ''}`,
        primary: [back, backLabel], secondary: ['#inicio', 'Ir al inicio'],
      });
    }
    const q = questions[pos];
    setTheme(q.lang);
    setKeys(null);
    const head = progressBar(pos, questions.length, back);
    const R = { choice: renderChoice, match: renderMatch, build: renderBuild, type: renderType, stroke: renderStroke, compose: renderCompose, gap: renderGap, read: renderRead, hear: renderHear, culture: renderCulture };
    R[q.kind](q, head, done, wordFb);
  };
  render();
}

function renderChoice(q, head, done, wordFb) {
  const { lang, item, type } = q;
  const prompt = { meaning: '¿Qué significa?', reverse: '¿Cómo se dice?', listen: 'Escucha y elige lo que oyes', picture: '¿Qué es?' }[type];
  const showEs = type === 'meaning';
  view.innerHTML = `${head}
    <section class="question">
      <p class="prompt">${prompt}</p>
      ${type === 'listen' ? `<div class="listen">${speakerBtn(lang, item.say || item.t, 'speak-xl')}<button class="link" data-slow>Más despacio</button></div>`
        : type === 'meaning' ? word(lang, item.t, item.r, 'big')
        : type === 'picture' ? picture(item, 'pic-xl')
        : `<div class="es-prompt">${esc(item.es)}</div>`}
    </section>
    <ol class="options ${showEs ? '' : 'options-target'}">
      ${q.options.map((o, i) => `<li><button class="option" data-i="${i}"><kbd>${i + 1}</kbd>
        ${showEs ? `<span>${esc(o.es)}</span>` : word(lang, o.t, o.r)}
      </button></li>`).join('')}
    </ol>
    <div class="feedback" hidden></div>`;
  if (type === 'listen') {
    view.querySelector('[data-speak]').addEventListener('click', () => say(lang, item));
    view.querySelector('[data-slow]').addEventListener('click', () => say(lang, item, true));
    say(lang, item);
  }
  const buttons = [...view.querySelectorAll('.option')];
  let answered = false;
  const choose = (i) => {
    if (answered) return;
    answered = true;
    const ok = q.options[i] === item;
    store.answer(item.key, ok);
    buttons.forEach((b, j) => {
      b.disabled = true;
      if (q.options[j] === item) b.classList.add('correct');
      else if (j === i) b.classList.add('wrong');
    });
    done(ok, wordFb(lang, item), () => { if (type !== 'listen') say(lang, item); });
  };
  buttons.forEach((b) => b.addEventListener('click', () => choose(+b.dataset.i)));
  setKeys((e) => { const n = parseInt(e.key, 10); if (n >= 1 && n <= buttons.length) choose(n - 1); });
}

function renderType(q, head, done, wordFb) {
  const { lang, unit, item } = q;
  const hint = { ko: 'En coreano o en romanización', zh: 'En pinyin (ni3 hao3 o nǐ hǎo) o en caracteres', ja: 'En kana, kanji o rōmaji', sv: 'En sueco' }[lang.id];
  view.innerHTML = `${head}
    <section class="question">
      <p class="prompt">Escríbelo en ${lang.name.toLowerCase()}</p>
      ${picture(item, 'pic-lg')}
      <div class="es-prompt">${esc(item.es)}</div>
    </section>
    <form class="type-form" autocomplete="off">
      <label class="sr-only" for="answer">${hint}</label>
      <input id="answer" class="type-input" lang="${lang.voice}" placeholder="${hint}" autocapitalize="off" autocorrect="off" spellcheck="false">
      <p class="type-retry" aria-live="polite" hidden></p>
      ${lang.id === 'sv' ? '<div class="special-keys">' + ['å', 'ä', 'ö'].map((c) => `<button type="button" class="tile key" data-ch="${c}">${c}</button>`).join('') + '</div>' : ''}
      <div class="actions"><button type="button" class="btn btn-ghost" data-skip>No lo sé</button><button class="btn" data-check>Comprobar</button></div>
    </form>
    <div class="feedback" hidden></div>`;
  const form = view.querySelector('form');
  const input = form.querySelector('input');
  const retry = form.querySelector('.type-retry');
  input.focus();
  form.querySelectorAll('[data-ch]').forEach((b) => b.addEventListener('click', () => { input.setRangeText(b.dataset.ch, input.selectionStart, input.selectionEnd, 'end'); input.focus(); }));
  const end = (ok, note) => {
    store.answer(item.key, ok);
    form.querySelectorAll('input, button').forEach((el) => { el.disabled = true; });
    input.classList.add(ok ? 'is-ok' : 'is-ko');
    done(ok, wordFb(lang, item, note), () => say(lang, item));
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = checkTyped(lang, unit, item, input.value);
    if (res.retry) { retry.textContent = res.retry; retry.hidden = false; input.focus(); return; }
    end(res.ok, res.note || (res.ok ? '' : `Escribiste «${esc(input.value.trim())}».`));
  });
  form.querySelector('[data-skip]').addEventListener('click', () => end(false));
}

function renderStroke(q, head, done, wordFb) {
  const { lang, item } = q;
  view.innerHTML = `${head}
    <section class="question">
      <p class="prompt">${[...item.t].length > 1 ? 'Traza la palabra' : 'Traza el carácter'}</p>
      <div class="es-prompt">${esc(item.es)}</div>
      ${rom(lang, item.r, 'rom-lg')}${furigana(lang, item.t) ? ` <span class="muted" lang="ja">${esc(furigana(lang, item.t))}</span>` : ''}
    </section>
    <div class="hz-stage"><div class="hz-box" aria-label="Zona para trazar"></div><p class="muted hz-step" aria-live="polite"></p></div>
    <div class="hz-demo" hidden></div>
    <div class="actions"><button class="btn btn-ghost" data-demo>Ver cómo se escribe</button><button class="btn btn-ghost" data-skip>No lo sé</button></div>
    <div class="feedback" hidden></div>`;
  const step = view.querySelector('.hz-step');
  const chars = [...item.t];
  let finished = false;
  let usedDemo = false;
  const end = (ok, note) => {
    if (finished) return;
    finished = true;
    store.answer(item.key, ok);
    view.querySelectorAll('[data-demo], [data-skip]').forEach((b) => { b.disabled = true; });
    done(ok, wordFb(lang, item, note), () => say(lang, item));
  };
  step.textContent = chars.length > 1 ? `Carácter 1 de ${chars.length}. Traza siguiendo el orden de los trazos.` : 'Traza siguiendo el orden de los trazos.';
  practice(view.querySelector('.hz-box'), item.t, {
    size: Math.min(280, view.clientWidth - 40), lang: lang.id,
    onChar: (i, n) => { if (i + 1 < n) step.textContent = `Carácter ${i + 2} de ${n}.`; },
    done: (mistakes) => {
      const ok = mistakes <= 3 * chars.length && !usedDemo;
      end(ok, usedDemo ? 'Has mirado la animación: volverá en el repaso para que lo hagas de memoria.' : mistakes ? `Con ${plural(mistakes, 'trazo fallado', 'trazos fallados')}.` : 'Sin un solo fallo.');
    },
  }).catch(() => end(false, 'No se pudieron cargar los trazos.'));
  view.querySelector('[data-demo]').addEventListener('click', () => {
    usedDemo = true;
    const demo = view.querySelector('.hz-demo');
    demo.hidden = false;
    animate(demo, item.t, 120, lang.id);
  });
  view.querySelector('[data-skip]').addEventListener('click', () => end(false));
}

function renderCompose(q, head, done, wordFb) {
  const { lang, item } = q;
  const syl = [...item.t.replace(/\s/g, '')];
  const parts = syl.map(decompose);
  const target = parts.flat();
  const extra = shuffle([...new Set(target.flatMap(lookalikes))].filter((j) => !target.includes(j))).slice(0, Math.max(3, Math.min(5, target.length)));
  const tiles = shuffle([...target, ...extra]);
  const picked = [];
  view.innerHTML = `${head}
    <section class="question">
      <p class="prompt">Monta la palabra letra a letra</p>
      <div class="es-prompt">${esc(item.es)}</div>
      <div class="listen-inline">${rom(lang, item.r, 'rom-lg')} ${speakerBtn(lang, item.say || item.t)}</div>
    </section>
    <div class="compose-preview ${gl(lang)}" aria-live="polite"></div>
    <div class="bank">${tiles.map((j, k) => `<button class="tile jamo ${gl(lang)}" data-k="${k}">${j}</button>`).join('')}</div>
    <div class="actions"><button class="btn btn-ghost" data-undo>Borrar</button><button class="btn" data-check disabled>Comprobar</button></div>
    <div class="feedback" hidden></div>`;
  const preview = view.querySelector('.compose-preview');
  const check = view.querySelector('[data-check]');
  const draw = () => {
    let i = 0;
    const blocks = parts.map((p) => {
      const chunk = picked.slice(i, i + p.length).map((k) => tiles[k]);
      i += p.length;
      if (!chunk.length) return '<span class="slot empty"></span>';
      return `<span class="slot">${esc(compose(chunk))}</span>`;
    });
    preview.innerHTML = blocks.join('');
    view.querySelectorAll('.bank .tile').forEach((b) => { b.disabled = picked.includes(+b.dataset.k); });
    check.disabled = picked.length !== target.length;
  };
  view.querySelectorAll('.bank .tile').forEach((b) => b.addEventListener('click', () => { if (picked.length < target.length) { picked.push(+b.dataset.k); draw(); } }));
  view.querySelector('[data-undo]').addEventListener('click', () => { picked.pop(); draw(); });
  view.querySelector('[data-speak]').addEventListener('click', () => say(lang, item));
  check.addEventListener('click', () => {
    const ok = picked.map((k) => tiles[k]).join('') === target.join('');
    store.answer(item.key, ok);
    view.querySelectorAll('.tile, [data-undo], [data-check]').forEach((b) => { b.disabled = true; });
    preview.classList.add(ok ? 'is-ok' : 'is-ko');
    done(ok, wordFb(lang, item, `Se escribe ${parts.map((p) => p.join(' + ')).join(' · ')}`), () => say(lang, item));
  });
  setKeys((e) => { if (e.key === 'Backspace') { picked.pop(); draw(); } });
  draw();
}

function renderBuild(q, head, done) {
  const { lang, s } = q;
  const tokens = shuffle(s.tokens.map((t, i) => ({ t, i })));
  const picked = [];
  view.innerHTML = `${head}
    <section class="question">
      <p class="prompt">Ordena la frase</p>
      <div class="es-prompt">${esc(s.es)}</div>
    </section>
    <div class="answer-line" aria-live="polite"></div>
    <div class="bank">${tokens.map((k, j) => `<button class="tile ${gl(lang)}" data-j="${j}" lang="${lang.voice}">${esc(k.t)}</button>`).join('')}</div>
    <div class="actions"><button class="btn btn-ghost" data-clear>Borrar</button><button class="btn" data-check disabled>Comprobar</button></div>
    <div class="feedback" hidden></div>`;
  const line = view.querySelector('.answer-line');
  const check = view.querySelector('[data-check]');
  const draw = () => {
    line.innerHTML = picked.map((j, n) => `<button class="tile ${gl(lang)} placed" data-n="${n}" lang="${lang.voice}">${esc(tokens[j].t)}</button>`).join('');
    view.querySelectorAll('.bank .tile').forEach((b) => { b.disabled = picked.includes(+b.dataset.j); });
    line.querySelectorAll('.placed').forEach((b) => b.addEventListener('click', () => { picked.splice(+b.dataset.n, 1); draw(); }));
    check.disabled = picked.length !== tokens.length;
  };
  view.querySelectorAll('.bank .tile').forEach((b) => b.addEventListener('click', () => { picked.push(+b.dataset.j); draw(); }));
  view.querySelector('[data-clear]').addEventListener('click', () => { picked.length = 0; draw(); });
  check.addEventListener('click', () => {
    const answer = picked.map((j) => tokens[j].t).join(lang.join);
    const ok = answer === sentenceText(lang, s);
    view.querySelectorAll('.tile, [data-clear], [data-check]').forEach((b) => { b.disabled = true; });
    line.classList.add(ok ? 'is-ok' : 'is-ko');
    done(ok, `<p class="fb-word">${sentence(lang, s, sentenceTones(lang, s))}</p><p>${esc(s.es)}</p>`,
      () => voice.speak(sentenceText(lang, s), lang.voice));
  });
  draw();
}

function renderMatch(q, head, done) {
  const { lang, items } = q;
  const left = shuffle(items);
  const right = shuffle(items);
  let sel = null;
  let matched = 0;
  const missed = new Set();
  view.innerHTML = `${head}
    <section class="question"><p class="prompt">Empareja cada palabra con su significado</p></section>
    <div class="match">
      <div class="col">${left.map((it, i) => `<button class="mtile mtile-t" data-side="l" data-i="${i}">${word(lang, it.t, it.r)}</button>`).join('')}</div>
      <div class="col">${right.map((it, i) => `<button class="mtile" data-side="r" data-i="${i}">${it.p ? `${picture(it)} ` : ''}${esc(it.es)}</button>`).join('')}</div>
    </div>
    <div class="feedback" hidden></div>`;
  view.querySelectorAll('.mtile').forEach((b) => b.addEventListener('click', () => {
    const side = b.dataset.side;
    const it = (side === 'l' ? left : right)[b.dataset.i];
    if (side === 'l') say(lang, it);
    if (!sel || sel.side === side) {
      view.querySelectorAll(`.mtile[data-side="${side}"]`).forEach((x) => x.classList.remove('sel'));
      b.classList.add('sel');
      sel = { side, it, b };
      return;
    }
    if (sel.it === it) {
      [sel.b, b].forEach((x) => { x.classList.remove('sel'); x.classList.add('paired'); x.disabled = true; });
      store.answer(it.key, !missed.has(it));
      matched++;
      if (matched === items.length) done(missed.size === 0, missed.size ? `<p>Fallaste ${plural(missed.size, 'pareja', 'parejas')}; volverán en el repaso.</p>` : '<p>Todas las parejas a la primera.</p>');
    } else {
      missed.add(sel.it); missed.add(it);
      [sel.b, b].forEach((x) => { x.classList.remove('sel'); x.classList.add('shake'); setTimeout(() => x.classList.remove('shake'), 400); });
    }
    sel = null;
  }));
}

function renderGap(q, head, done) {
  const { lang, dialog, i } = q;
  const line = dialog.lines[i];
  const prev = dialog.lines[i - 1];
  const [before, ...rest] = line.t.split(line.gap);
  const after = rest.join(line.gap);
  const side = (l) => (l.who === dialog.lines[0].who ? 'left' : 'right');
  view.innerHTML = `${head}
    <section class="question"><p class="prompt">Completa el diálogo</p></section>
    <div class="chat chat-quiz">
      ${prev ? `<div class="msg ${side(prev)}"><span class="who">${esc(dialog.people[prev.who])}</span><p class="bubble-msg">${word(lang, prev.t, prev.r)}<span class="msg-es">${esc(prev.es)}</span></p></div>` : ''}
      <div class="msg ${side(line)}"><span class="who">${esc(dialog.people[line.who])}</span>
        <p class="bubble-msg"><span class="${gl(lang)}" lang="${lang.voice}">${esc(before)}<span class="gap" aria-label="hueco">____</span>${esc(after)}</span><span class="msg-es">${esc(line.es)}</span></p>
      </div>
    </div>
    <ol class="options options-target">
      ${q.options.map((o, k) => `<li><button class="option" data-k="${k}"><kbd>${k + 1}</kbd><span class="${gl(lang)}" lang="${lang.voice}">${esc(o)}</span></button></li>`).join('')}
    </ol>
    <div class="feedback" hidden></div>`;
  const buttons = [...view.querySelectorAll('.option')];
  let answered = false;
  const choose = (k) => {
    if (answered) return;
    answered = true;
    const ok = q.options[k] === line.gap;
    buttons.forEach((b, j) => {
      b.disabled = true;
      if (q.options[j] === line.gap) b.classList.add('correct');
      else if (j === k) b.classList.add('wrong');
    });
    view.querySelector('.gap').textContent = line.gap;
    view.querySelector('.gap').classList.add(ok ? 'is-ok' : 'is-ko');
    done(ok, `<p class="fb-word">${word(lang, line.t, line.r)}</p>${rom(lang, line.r)}<p>${esc(line.es)}</p>`, () => voice.speak(line.t, lang.voice));
  };
  buttons.forEach((b) => b.addEventListener('click', () => choose(+b.dataset.k)));
  setKeys((e) => { const n = parseInt(e.key, 10); if (n >= 1 && n <= buttons.length) choose(n - 1); });
}

// Opciones en español con una respuesta correcta (lectura y escucha).
function chooseEs(q, correct, done, fbHtml, after) {
  const buttons = [...view.querySelectorAll('.option')];
  let answered = false;
  const choose = (k) => {
    if (answered) return;
    answered = true;
    const ok = q.options[k] === correct;
    if (q.key) store.answer(q.key, ok);
    buttons.forEach((b, j) => {
      b.disabled = true;
      if (q.options[j] === correct) b.classList.add('correct');
      else if (j === k) b.classList.add('wrong');
    });
    done(ok, fbHtml, after);
  };
  buttons.forEach((b) => b.addEventListener('click', () => choose(+b.dataset.k)));
  setKeys((e) => { const n = parseInt(e.key, 10); if (n >= 1 && n <= buttons.length) choose(n - 1); });
}
const esOptions = (q) => `<ol class="options">
  ${q.options.map((o, k) => `<li><button class="option" data-k="${k}"><kbd>${k + 1}</kbd><span>${esc(o)}</span></button></li>`).join('')}
</ol>`;

function renderRead(q, head, done) {
  const { lang, reading } = q;
  view.innerHTML = `${head}
    <details class="read-box" open>
      <summary>${esc(reading.title)}</summary>
      <div class="read-text">${reading.lines.map((l) => word(lang, l.t, l.r)).join(' ')}</div>
    </details>
    <section class="question"><p class="prompt">${esc(q.q.q)}</p></section>
    ${esOptions(q)}
    <div class="feedback" hidden></div>`;
  chooseEs(q, q.q.answer, done, `<p>${esc(q.q.answer)}</p>`);
}

function renderCulture(q, head, done) {
  const { topic } = q;
  view.innerHTML = `${head}
    <section class="question">
      <p class="muted culture-q-topic"><span aria-hidden="true">${topic.icon}</span> Cultura: ${esc(topic.title)}</p>
      <p class="prompt">${esc(q.q.q)}</p>
    </section>
    ${esOptions(q)}
    <div class="feedback" hidden></div>`;
  chooseEs(q, q.q.answer, done, `<p>${esc(q.q.answer)}</p><p class="fb-note">${esc(q.q.why)}</p>`);
}

function renderHear(q, head, done) {
  const { lang, item } = q;
  view.innerHTML = `${head}
    <section class="question">
      <p class="prompt">Escucha: ¿qué significa?</p>
      <div class="listen">${speakerBtn(lang, item.t, 'speak-xl')}<button class="link" data-slow>Más despacio</button></div>
    </section>
    ${esOptions(q)}
    <div class="feedback" hidden></div>`;
  view.querySelector('[data-speak]').addEventListener('click', () => voice.speak(item.t, lang.voice));
  view.querySelector('[data-slow]').addEventListener('click', () => voice.speak(item.t, lang.voice, true));
  voice.speak(item.t, lang.voice);
  chooseEs(q, item.es, done, `<p class="fb-word">${word(lang, item.t, item.r)}</p>${rom(lang, item.r)}<p>${esc(item.es)}</p>`);
}
