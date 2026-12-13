// Genera audios MP3 con voces neuronales de Google Cloud Text-to-Speech para todo el contenido
// (palabras, frases y ejemplos) y escribe audio/manifest.json, que la app usa antes que la voz del sistema.
//
// Uso:  GOOGLE_TTS_API_KEY=tu_clave node tools/generate-audio.mjs [ko|zh|ja|sv ...]
// Solo genera lo que falta: puedes volver a ejecutarlo tras añadir palabras.
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KEY = process.env.GOOGLE_TTS_API_KEY;
// Voces elegidas por naturalidad; cámbialas si prefieres otras (lista: cloud.google.com/text-to-speech/docs/voices).
const VOICES = {
  ko: { languageCode: 'ko-KR', name: process.env.TTS_VOICE_KO || 'ko-KR-Neural2-A' },
  zh: { languageCode: 'cmn-CN', name: process.env.TTS_VOICE_ZH || 'cmn-CN-Wavenet-A' },
  ja: { languageCode: 'ja-JP', name: process.env.TTS_VOICE_JA || 'ja-JP-Neural2-B' },
  sv: { languageCode: 'sv-SE', name: process.env.TTS_VOICE_SV || 'sv-SE-Wavenet-A' },
};

const langs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(VOICES);
const manifestPath = path.join(root, 'audio', 'manifest.json');
const manifest = JSON.parse(await readFile(manifestPath, 'utf8').catch(() => '{}'));
const exists = (f) => access(f).then(() => true, () => false);

function texts(data) {
  const out = new Set();
  for (const lv of data.levels) for (const [, t] of lv.dialog?.lines || []) out.add(t);
  for (const r of data.readings || []) for (const [t] of r.lines) out.add(t);
  for (const lv of data.levels) for (const u of lv.units) {
    for (const [t, , , , sayText] of u.items) out.add(sayText || t);
    for (const [tok] of u.s || []) out.add(tok.split('|').join(data.join));
    for (const [t] of u.note?.ex || []) out.add((t.includes('→') ? t.split('→').pop() : t.split('=')[0]).trim());
  }
  return [...out];
}

async function synth(lang, text) {
  // Sin GOOGLE_TTS_API_KEY, la clave la añade el proxy del entorno (cabecera X-Goog-Api-Key).
  const res = await fetch('https://texttospeech.googleapis.com/v1/text:synthesize', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(KEY ? { 'X-Goog-Api-Key': KEY } : {}) },
    body: JSON.stringify({ input: { text }, voice: VOICES[lang], audioConfig: { audioEncoding: 'MP3', speakingRate: 0.9 } }),
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return Buffer.from((await res.json()).audioContent, 'base64');
}

let made = 0;
for (const lang of langs) {
  const { default: data } = await import(path.join(root, 'js', 'data', `${lang}.js`));
  const dir = path.join(root, 'audio', lang);
  await mkdir(dir, { recursive: true });
  const list = texts(data);
  console.log(`${lang}: ${list.length} textos`);
  for (let i = 0; i < list.length; i += 4) {
    await Promise.all(list.slice(i, i + 4).map(async (text) => {
      const file = `audio/${lang}/${createHash('sha1').update(text).digest('hex').slice(0, 12)}.mp3`;
      if (!(await exists(path.join(root, file)))) {
        await writeFile(path.join(root, file), await synth(lang, text));
        made++;
      }
      manifest[`${lang}:${text}`] = file;
    }));
  }
}
await writeFile(manifestPath, `${JSON.stringify(manifest, null, 0)}\n`);
console.log(`Listo: ${made} audios nuevos, ${Object.keys(manifest).length} en el manifiesto.`);
