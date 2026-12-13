// Orden de trazos de los caracteres chinos con Hanzi Writer (MIT) y los datos de Make Me a Hanzi
// (licencia Arphic), copiados en vendor/ para que funcione sin conexión. Ver tools/vendor-hanzi.mjs.
import CHARS from '../vendor/hanzi-data/chars.js';

let lib = null;
const load = () => (lib ||= import('../vendor/hanzi-writer/hanzi-writer.esm.js').then((m) => m.default));
// Los trazos van agrupados por bloque Unicode (p4e.json = U+4E00–U+4EFF): pocos archivos, cada uno se baja una vez.
const packs = new Map();
const pack = (ch) => {
  const id = (ch.codePointAt(0) >> 8).toString(16);
  if (!packs.has(id)) packs.set(id, fetch(new URL(`../vendor/hanzi-data/p${id}.json`, import.meta.url)).then((r) => r.json()).catch((e) => { packs.delete(id); throw e; }));
  return packs.get(id);
};
const loader = (ch, onLoad, onError) => pack(ch).then((p) => { if (!p[ch]) throw new Error(`sin trazos: ${ch}`); onLoad(p[ch]); }).catch(onError);

// ¿Tenemos los trazos de todos los caracteres de esta palabra?
export const hasStrokes = (text) => {
  const chars = [...text];
  return chars.length > 0 && chars.length <= 3 && chars.every((c) => CHARS.includes(c));
};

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
export async function animate(box, text, size = 180) {
  const HanziWriter = await load();
  box.innerHTML = '';
  const writers = [...text].map((ch) => {
    const el = document.createElement('div');
    el.className = 'hz-cell';
    box.append(el);
    return HanziWriter.create(el, ch, { width: size, height: size, padding: 8, charDataLoader: loader, showOutline: true, strokeAnimationSpeed: 1.2, delayBetweenStrokes: 180, ...colors() });
  });
  for (const w of writers) await w.animateCharacter();
  return writers;
}

// Ejercicio de escritura: el usuario traza cada carácter. Llama a done(fallos) al terminar.
export async function practice(box, text, { size = 260, onChar, done }) {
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
      width: size, height: size, padding: 10, charDataLoader: loader,
      showCharacter: false, showOutline: true, showHintAfterMisses: 2, ...colors(),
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
export function openStrokes(text, label) {
  const dlg = document.createElement('dialog');
  dlg.className = 'hz-dialog';
  dlg.innerHTML = `<p class="hz-title"></p><div class="hz-demo"></div>
    <div class="actions"><button class="btn btn-ghost" data-again>Otra vez</button><button class="btn" data-close>Cerrar</button></div>`;
  dlg.querySelector('.hz-title').textContent = label;
  document.body.append(dlg);
  const box = dlg.querySelector('.hz-demo');
  const size = Math.min(160, Math.floor((window.innerWidth - 80) / [...text].length));
  const play = () => animate(box, text, size).catch(() => { box.textContent = 'No se pudieron cargar los trazos.'; });
  dlg.querySelector('[data-again]').addEventListener('click', play);
  dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => dlg.remove());
  dlg.showModal();
  play();
}
