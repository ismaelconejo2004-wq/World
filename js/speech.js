// Pronunciación con la voz del propio navegador (Web Speech API).
const synth = window.speechSynthesis;
let voices = [];
const refresh = () => { voices = synth ? synth.getVoices() : []; };
if (synth) { refresh(); synth.addEventListener?.('voiceschanged', refresh); }

const findVoice = (lang) => {
  const base = lang.split('-')[0];
  return voices.find((v) => v.lang.replace('_', '-') === lang)
    || voices.find((v) => v.lang.toLowerCase().startsWith(base));
};

export const canSpeak = (lang) => Boolean(synth && findVoice(lang));

export function speak(text, lang, slow = false) {
  if (!synth) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  const v = findVoice(lang);
  if (v) u.voice = v;
  u.rate = slow ? 0.6 : 0.9;
  synth.speak(u);
}
