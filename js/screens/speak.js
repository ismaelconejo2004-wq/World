// Hablar: escucha al nativo, grábate y compara las dos versiones y la curva de entonación.
// Rutas: #speak-ko (empieza por la primera), #speak-ko-12 (la número 12), #sdaily-ko (frase del día: cuenta como reto).
import * as store from '../store.js';
import * as voice from '../speech.js';
import { LANGS, unlocked, dialogOpen } from '../content.js';
import { charTones } from '../tones.js';
import { track, normalize, downsample, toneShape } from '../pitch.js';
import { pickDaily } from '../wordle.js';
import { view, esc, word, rom } from '../ui.js';
import { page } from './study.js';
import { home } from './home.js';

const MAX_MS = 6000;
const TIP = {
  zh: 'Cada sílaba tiene su tono. La línea discontinua es la forma ideal de los tonos de esta palabra: tu curva debería parecerse.',
  ko: 'El coreano no tiene tonos, pero las sílabas se unen y cambian de sonido (la romanización ya lo refleja). Compara el ritmo con el nativo.',
  ja: 'El japonés marca la altura, no la fuerza: cada mora va alta o baja. Escucha dónde baja la voz y compáralo con tu curva.',
  sv: 'El sueco tiene acento tonal: «anden» (el pato) y «anden» (el espíritu) solo se distinguen por la melodía. Fíjate en la forma de la curva.',
};

// Palabras de las unidades abiertas y frases de los diálogos abiertos, en el orden del curso.
export function speakPool(lang) {
  const words = lang.units.filter((u) => unlocked(lang, u.idx)).flatMap((u) => u.items)
    .filter((it) => !/^[ㄱ-ㆎ]$/.test(it.t)) // letras sueltas de Hangul: mejor en la guía
    .map((it) => ({ t: it.t, r: it.r, es: it.es, say: it.say || it.t }));
  const lines = lang.dialogs.filter((d, li) => d && dialogOpen(lang, li)).flatMap((d) => d.lines)
    .map((l) => ({ t: l.t, r: l.r, es: l.es, say: l.t }));
  return [...words, ...lines];
}

// Curva de entonación de un audio (Blob o URL); [] si no se oye voz.
async function curveOf(src) {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const ctx = new Ctx();
  try {
    const data = src instanceof Blob ? await src.arrayBuffer() : await (await fetch(src)).arrayBuffer();
    const buf = await ctx.decodeAudioData(data);
    const ds = downsample(buf.getChannelData(0), buf.sampleRate);
    return normalize(track(ds.samples, ds.rate, { frame: 512, hop: 128 }));
  } finally { ctx.close?.(); }
}

// Gráfica: eje x = tiempo (normalizado), eje y = semitonos respecto a tu tono medio.
const W = 320;
const H = 140;
const Y = 8; // ±8 semitonos
const yOf = (st) => H / 2 - (Math.max(-Y, Math.min(Y, st)) / Y) * (H / 2 - 8);
function pathOf(curve) {
  let d = '';
  let pen = false;
  curve.forEach((v, i) => {
    if (v == null) { pen = false; return; }
    const x = (i / Math.max(1, curve.length - 1)) * W;
    d += `${pen ? 'L' : 'M'}${x.toFixed(1)} ${yOf(v).toFixed(1)} `;
    pen = true;
  });
  return d;
}
function tonePath(tones) {
  const seg = W / tones.length;
  return tones.map((t, k) => {
    const pts = toneShape(t);
    return pts.map((v, j) => `${j ? 'L' : 'M'}${(k * seg + 6 + (j / (pts.length - 1)) * (seg - 12)).toFixed(1)} ${yOf(v * 6).toFixed(1)}`).join(' ');
  }).join(' ');
}
function chart(lang, item, mine, native) {
  const tones = lang.id === 'zh' ? charTones(item.t, item.r) : null;
  const series = [
    tones && ['ref', 'Forma de los tonos'],
    native?.length && ['native', 'Nativo'],
    mine?.length && ['mine', 'Tú'],
  ].filter(Boolean);
  return `<figure class="pitch">
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Curva de entonación: ${series.map((s) => s[1]).join(', ') || 'sin datos'}">
      <line class="pitch-mid" x1="0" x2="${W}" y1="${H / 2}" y2="${H / 2}"/>
      ${tones ? `<path class="pitch-ref" d="${tonePath(tones)}"/>` : ''}
      ${native?.length ? `<path class="pitch-native" d="${pathOf(native)}"/>` : ''}
      ${mine?.length ? `<path class="pitch-mine" d="${pathOf(mine)}"/>` : ''}
    </svg>
    <figcaption>${series.length ? series.map(([c, l]) => `<span class="key key-${c}">${l}</span>`).join('') : '<span class="muted">Grábate para ver tu curva de entonación.</span>'}
      <span class="muted">Arriba = más agudo; centro = tu tono medio.</span></figcaption>
  </figure>`;
}

export function speakPage(id, n = 0, daily = false) {
  const lang = page(id, 'speak', daily ? 'Pronuncia la frase del día' : 'Hablar', TIP[id]);
  if (!lang) return home();
  const pool = speakPool(lang);
  if (!pool.length) return home();
  const i = Math.max(0, Math.min(pool.length - 1, Number(n) || 0));
  const item = pool[i];
  const ratings = store.getSetting(`spk:${id}`, {});
  const body = view.querySelector('.study-body');
  const canRecord = Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
  let mine = null;
  let native = null;
  let myUrl = null;

  body.innerHTML = `
    <section class="speak-card">
      <p class="muted speak-count">${daily ? 'Hoy' : `${i + 1} de ${pool.length}`}</p>
      <div class="speak-word">${word(lang, item.t, item.r, 'big')}</div>
      ${rom(lang, item.r, 'rom-lg')}
      <p>${esc(item.es)}</p>
      <div class="speak-actions">
        <button class="btn btn-ghost" data-native>🔊 Nativo</button>
        <button class="btn btn-ghost" data-slow>🐢 Lento</button>
        <button class="btn" data-rec ${canRecord ? '' : 'disabled'}>● Grabarme</button>
        <button class="btn btn-ghost" data-mine disabled>▶ Mi voz</button>
        <button class="btn btn-ghost" data-both disabled>⇄ Comparar</button>
      </div>
      <p class="speak-msg muted" aria-live="polite">${canRecord ? `Pulsa «Grabarme», di la ${item.t.includes(' ') ? 'frase' : 'palabra'} y vuelve a pulsar (máximo ${MAX_MS / 1000} s).` : 'Este navegador no permite grabar: escucha y repite en voz alta.'}</p>
      <div class="pitch-box">${chart(lang, item, null, null)}</div>
      <fieldset class="seg rate-self"><legend>¿Cómo te ha salido?</legend>
        ${[['good', '😊 Bien'], ['ok', '😐 Regular'], ['bad', '😕 A mejorar']].map(([v, l]) => `<label><input type="radio" name="self" value="${v}" ${ratings[item.t] === v ? 'checked' : ''}> ${l}</label>`).join('')}
      </fieldset>
    </section>
    ${daily ? `<a class="btn btn-ghost" href="#retos-${id}">Volver a los retos</a>` : `<nav class="trace-nav">
      ${i > 0 ? `<a class="btn btn-small btn-ghost" href="#speak-${id}-${i - 1}">‹ Anterior</a>` : '<span></span>'}
      <a class="btn btn-small btn-ghost" href="#speak-${id}-${Math.floor(Math.random() * pool.length)}">Al azar</a>
      ${i < pool.length - 1 ? `<a class="btn btn-small btn-ghost" href="#speak-${id}-${i + 1}">Siguiente ›</a>` : '<span></span>'}
    </nav>`}`;

  const msg = body.querySelector('.speak-msg');
  const redraw = () => { body.querySelector('.pitch-box').innerHTML = chart(lang, item, mine, native); };
  const playMine = () => new Promise((res) => { const a = new Audio(myUrl); a.onended = res; a.onerror = res; a.play().catch(res); });
  body.querySelector('[data-native]').addEventListener('click', () => voice.speak(item.say, lang.voice));
  body.querySelector('[data-slow]').addEventListener('click', () => voice.speak(item.say, lang.voice, true));
  body.querySelector('[data-mine]').addEventListener('click', playMine);
  body.querySelector('[data-both]').addEventListener('click', async () => { await voice.speak(item.say, lang.voice); await playMine(); });
  body.querySelectorAll('[name=self]').forEach((r) => r.addEventListener('change', () => { ratings[item.t] = r.value; store.setSetting(`spk:${id}`, ratings); }));

  // Si hay audio grabado del nativo, también se dibuja su curva.
  const file = voice.recordingUrl(item.say, lang.voice);
  if (file) curveOf(file).then((c) => { native = c; redraw(); }).catch(() => {});

  const rec = body.querySelector('[data-rec]');
  let recorder = null;
  let timer = null;
  rec.addEventListener('click', async () => {
    if (recorder) { recorder.stop(); return; }
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch {
      msg.textContent = 'No hay permiso para usar el micrófono. Actívalo en los ajustes del navegador.';
      return;
    }
    voice.stop();
    const chunks = [];
    recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (e) => chunks.push(e.data);
    recorder.onstop = async () => {
      clearTimeout(timer);
      stream.getTracks().forEach((t) => t.stop());
      recorder = null;
      rec.textContent = '● Grabarme otra vez';
      rec.classList.remove('is-rec');
      const blob = new Blob(chunks, { type: chunks[0]?.type || 'audio/webm' });
      if (myUrl) URL.revokeObjectURL(myUrl);
      myUrl = URL.createObjectURL(blob);
      body.querySelector('[data-mine]').disabled = false;
      body.querySelector('[data-both]').disabled = false;
      msg.textContent = 'Analizando…';
      try { mine = await curveOf(blob); } catch { mine = []; }
      msg.textContent = mine.length ? 'Escucha las dos versiones y compara las curvas.' : 'Casi no te he oído: acércate al micrófono y prueba otra vez.';
      redraw();
      if (daily && mine.length && !store.getChallenge(id, 'speak')?.done) {
        store.setChallenge(id, 'speak', { done: true, t: item.t });
        store.addXp(10);
        msg.textContent += ' Reto del día completado: +10 XP.';
      }
    };
    recorder.start();
    rec.textContent = '■ Parar';
    rec.classList.add('is-rec');
    msg.textContent = 'Grabando… habla ahora.';
    timer = setTimeout(() => recorder?.stop(), MAX_MS);
  });
}

export function dailySpeak(id) {
  const lang = LANGS[id];
  if (!lang) return home();
  const pool = speakPool(lang);
  // Frases (con espacio o puntuación) si hay; si no, palabras.
  const phrases = pool.filter((x) => /[\s。？！?!]/.test(x.t));
  const pick = pickDaily(phrases.length ? phrases : pool, `${id}:${store.today()}:speak`);
  speakPage(id, pool.indexOf(pick), true);
}
