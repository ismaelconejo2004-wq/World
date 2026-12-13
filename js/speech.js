// Pronunciación. Orden de preferencia:
// 1) audios grabados/generados en audio/manifest.json (si existen),
// 2) la mejor voz del sistema (neural/natural/premium antes que las básicas),
// 3) la voz que el usuario elija en Ajustes.
import * as store from './store.js';

const synth = window.speechSynthesis;
let voices = [];
let manifest = {};
const listeners = new Set();

const refresh = () => { voices = synth ? synth.getVoices() : []; listeners.forEach((f) => f()); };
if (synth) { refresh(); synth.addEventListener?.('voiceschanged', refresh); }
fetch('audio/manifest.json').then((r) => (r.ok ? r.json() : {})).then((m) => { manifest = m || {}; }).catch(() => {});

export const onVoicesChanged = (f) => listeners.add(f);

const short = (lang) => lang.slice(0, 2);

// Puntuación de calidad: las voces neuronales suenan mucho más naturales.
function quality(v) {
  const n = v.name.toLowerCase();
  let s = 0;
  if (/natural|neural|online/.test(n)) s += 6;
  if (/premium|enhanced|mejorada|siri/.test(n)) s += 5;
  if (/google/.test(n)) s += 3;
  if (!v.localService) s += 1;
  if (/compact|espeak|e-speak/.test(n)) s -= 6;
  return s;
}

export function listVoices(lang) {
  const base = short(lang);
  return voices
    .filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(base))
    .sort((a, b) => quality(b) - quality(a) || a.name.localeCompare(b.name));
}

function pickVoice(lang) {
  const list = listVoices(lang);
  const chosen = store.getSetting(`voice:${short(lang)}`);
  return list.find((v) => v.voiceURI === chosen) || list[0];
}

export const voiceName = (lang) => pickVoice(lang)?.name || '';
export const rate = (lang) => Number(store.getSetting(`rate:${short(lang)}`) || 1);
export const hasRecording = (text, lang) => Boolean(manifest[`${short(lang)}:${text}`]);
export const recordingUrl = (text, lang) => manifest[`${short(lang)}:${text}`] || null;
export const canSpeak = (lang, text) => Boolean((synth && pickVoice(lang)) || (text && hasRecording(text, lang)));

let audio = null;
let current = null; // resolver de la reproducción en curso
const finish = () => { const r = current; current = null; r?.(); };

// Devuelve una promesa que se cumple al terminar (o al interrumpirse) la reproducción.
export function speak(text, lang, slow = false) {
  const speed = rate(lang) * (slow ? 0.7 : 1);
  stop();
  return new Promise((resolve) => {
    current = resolve;
    const file = manifest[`${short(lang)}:${text}`];
    if (file) {
      audio = new Audio(file);
      audio.playbackRate = speed;
      audio.onended = finish;
      audio.onerror = finish;
      audio.play().catch(finish);
      return;
    }
    if (!synth || !pickVoice(lang)) return finish();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.voice = pickVoice(lang);
    u.rate = 0.9 * speed;
    u.onend = finish;
    u.onerror = finish;
    synth.speak(u);
  });
}

export function stop() { synth?.cancel(); audio?.pause(); finish(); }
