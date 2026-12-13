// Orden de trazos con Hanzi Writer (MIT). Chino: datos de Make Me a Hanzi; japonés (kana y kanji): datos de
// animCJK, con el mismo formato. Ambos con licencia Arphic, copiados en vendor/ para funcionar sin conexión.
// Ver tools/vendor-hanzi.mjs y tools/vendor-ja.mjs.
import ZH_CHARS from '../vendor/hanzi-data/chars.js';
import JA_CHARS from '../vendor/ja-data/chars.js';

// Cada idioma con sus datos: un mismo carácter (書, 何…) no se traza igual en chino y en japonés.
const SETS = { zh: { dir: 'hanzi-data', chars: ZH_CHARS }, ja: { dir: 'ja-data', chars: JA_CHARS } };
const setOf = (lang) => SETS[lang] || SETS.zh;

let lib = null;
const load = () => (lib ||= import('../vendor/hanzi-writer/hanzi-writer.esm.js').then((m) => m.default));
// Los trazos van agrupados por bloque Unicode (p4e.json = U+4E00–U+4EFF): pocos archivos, cada uno se baja una vez.
const packs = new Map();
const pack = (dir, ch) => {
  const id = `${dir}/p${(ch.codePointAt(0) >> 8).toString(16)}`;
  if (!packs.has(id)) packs.set(id, fetch(new URL(`../vendor/${id}.json`, import.meta.url)).then((r) => r.json()).catch((e) => { packs.delete(id); throw e; }));
  return packs.get(id);
};
const loaderFor = (lang) => (ch, onLoad, onError) => pack(setOf(lang).dir, ch).then((p) => { if (!p[ch]) throw new Error(`sin trazos: ${ch}`); onLoad(p[ch]); }).catch(onError);

// ¿Tenemos los trazos de todos los caracteres de esta palabra? (como mucho `max` caracteres)
export const hasStrokes = (text, lang = 'zh', max = 3) => {
  const chars = [...text];
  return chars.length > 0 && chars.length <= max && chars.every((c) => setOf(lang).chars.includes(c));
};
export const strokeChars = (lang) => setOf(lang).chars;

const colors = () => {
  const css = getComputedStyle(document.documentElement);
  return {
    strokeColor: css.getPropertyValue('--ink').trim() || '#17203A',
    outlineColor: css.getPropertyValue('--line').trim() || '#D9DEE7',
    radicalColor: css.getPropertyValue('--zh').trim() || '#C1392B',
    highlightColor: css.getPropertyValue('--zh').trim() || '#C1392B',
    drawingColor: css.getPropertyValue('--zh').trim() || '#C1392B',
  };
};

// Anima el orden de trazos de cada carácter, uno detrás de otro, dentro de `box`.
export async function animate(box, text, size = 180, lang = 'zh') {
  const HanziWriter = await load();
  box.innerHTML = '';
  const writers = [...text].map((ch) => {
    const el = document.createElement('div');
    el.className = 'hz-cell';
    box.append(el);
    return HanziWriter.create(el, ch, { width: size, height: size, padding: 8, charDataLoader: loaderFor(lang), showOutline: true, strokeAnimationSpeed: 1.2, delayBetweenStrokes: 180, ...colors() });
  });
  for (const w of writers) await w.animateCharacter();
  return writers;
}

// Ejercicio de escritura: el usuario traza cada carácter. Llama a done(fallos) al terminar.
export async function practice(box, text, { size = 260, lang = 'zh', outline = true, onChar, done }) {
  const HanziWriter = await load();
  const chars = [...text];
  let mistakes = 0;
  let i = 0;
  let writer = null;
  const next = () => {
    if (i >= chars.length) return done(mistakes);
    box.innerHTML = '';
    const el = document.createElement('div');
    el.className = 'hz-cell hz-quiz';
    box.append(el);
    writer = HanziWriter.create(el, chars[i], {
      width: size, height: size, padding: 10, charDataLoader: loaderFor(lang),
      showCharacter: false, showOutline: outline, showHintAfterMisses: outline ? 2 : 3, ...colors(),
    });
    writer.quiz({
      onComplete: (summary) => {
        mistakes += summary.totalMistakes;
        onChar?.(i, chars.length);
        i++;
        setTimeout(next, 450);
      },
    });
  };
  next();
  return { hint: () => writer?.animateCharacter(), get index() { return i; } };
}

// Ventana con la animación del orden de trazos.
export function openStrokes(text, label, lang = 'zh') {
  const dlg = document.createElement('dialog');
  dlg.className = 'hz-dialog';
  dlg.innerHTML = `<p class="hz-title"></p><div class="hz-demo"></div>
    <div class="actions"><button class="btn btn-ghost" data-again>Otra vez</button><button class="btn" data-close>Cerrar</button></div>`;
  dlg.querySelector('.hz-title').textContent = label;
  document.body.append(dlg);
  const box = dlg.querySelector('.hz-demo');
  const size = Math.min(160, Math.floor((window.innerWidth - 80) / [...text].length));
  const play = () => animate(box, text, size, lang).catch(() => { box.textContent = 'No se pudieron cargar los trazos.'; });
  dlg.querySelector('[data-again]').addEventListener('click', play);
  dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => dlg.remove());
  dlg.showModal();
  play();
}
