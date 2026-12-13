// Japonés: kana → rōmaji y una «clave» para comparar lecturas sin depender del sistema de romanización.
// Sin DOM: se prueba con Node (tests/).
//
// Por qué una clave y no una comparación exacta: el alumno puede escribir «gakkō», «gakkou» o «gakko»,
// «shi» o «si», «tsu» o «tu», y la partícula は como «wa» o «ha». Todas son lecturas razonables; la clave
// las reduce a la misma forma aplicando las mismas reglas a la respuesta y a la solución.

const BASE = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko', が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so', ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to', だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho', ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo', や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro', わ: 'wa', を: 'o', ん: 'n', ゔ: 'vu',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o',
};
// Combinaciones con ゃ/ゅ/ょ y las de préstamos en katakana (ティ, ファ…), ya pasadas a hiragana.
const DIGRAPHS = {
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho', ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho', じゃ: 'ja', じゅ: 'ju', じょ: 'jo',
  てぃ: 'ti', でぃ: 'di', とぅ: 'tu', ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo', うぃ: 'wi', うぇ: 'we', うぉ: 'wo',
  しぇ: 'she', ちぇ: 'che', じぇ: 'je',
};
for (const [c, r] of Object.entries({ き: 'k', ぎ: 'g', に: 'n', ひ: 'h', び: 'b', ぴ: 'p', み: 'm', り: 'r' })) {
  DIGRAPHS[`${c}ゃ`] = `${r}ya`; DIGRAPHS[`${c}ゅ`] = `${r}yu`; DIGRAPHS[`${c}ょ`] = `${r}yo`;
}

// Katakana → hiragana: los dos bloques Unicode están a 0x60 de distancia.
export const toHiragana = (s) => s.normalize('NFC').replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
export const isKana = (s) => /^[぀-ゟ゠-ヿ\s、。・ー？！?!]+$/u.test(s);
export const hasKanji = (s) => /\p{Script=Han}/u.test(s);

// Rōmaji tipo «wāpuro» (gakkou, koohii): fácil de comparar; la app muestra el Hepburn con macrones de los datos.
export function toRomaji(input) {
  const s = toHiragana(input);
  let out = '';
  let geminate = false; // っ: dobla la consonante siguiente
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === 'っ') { geminate = true; continue; }
    if (c === 'ー') { const v = out.match(/[aeiou]$/); if (v) out += v[0]; continue; }
    let r = DIGRAPHS[c + (s[i + 1] || '')];
    if (r) i++;
    else r = BASE[c];
    if (r === undefined) { out += c; geminate = false; continue; }
    if (geminate) { out += r.startsWith('ch') ? 't' : r[0]; geminate = false; }
    out += r;
  }
  return out;
}

// Clave de comparación (ver arriba). Se aplica igual a la respuesta y a la solución.
export function romajiKey(s) {
  return toRomaji(s)
    .normalize('NFD').replace(/[̀-ͯ]/g, '') // ō → o
    .toLowerCase().replace(/[^a-z]/g, '')
    .replace(/ou/g, 'o').replace(/([aeiou])\1+/g, '$1') // vocales largas
    .replace(/tch/g, 'cch')
    .replace(/sh/g, 'sy').replace(/ch/g, 'ty').replace(/j/g, 'zy').replace(/ts/g, 't').replace(/f/g, 'h') // Hepburn = Kunrei
    .replace(/sy(?=[i])/g, 's').replace(/ty(?=[i])/g, 't').replace(/zy(?=[i])/g, 'z')
    .replace(/wa/g, 'ha').replace(/wo/g, 'o').replace(/he/g, 'e') // partículas は, を, へ
    .replace(/m(?=[bmp])/g, 'n'); // shimbun = shinbun
}

// Rōmaji → hiragana, como un teclado japonés (IME): «konnichiha» → こんにちは, «kitte» → きって, «ko-hi-» → こーひー.
// Acepta Hepburn y Kunrei (shi/si, chi/ti, tsu/tu, fu/hu, ji/zi), «nn» o «n'» para ん y kana ya escritos.
const TO_KANA = {};
for (const [k, r] of Object.entries(BASE)) if (!/[ぁぃぅぇぉゔ]/.test(k)) TO_KANA[r] ??= k;
for (const [k, r] of Object.entries(DIGRAPHS)) TO_KANA[r] ??= k;
Object.assign(TO_KANA, {
  o: 'お', wo: 'を', n: 'ん', si: 'し', ti: 'ち', tu: 'つ', hu: 'ふ', zi: 'じ', di: 'ぢ', du: 'づ', ji: 'じ',
  sya: 'しゃ', syu: 'しゅ', syo: 'しょ', tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ', zya: 'じゃ', zyu: 'じゅ', zyo: 'じょ',
  jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ', cya: 'ちゃ', cyu: 'ちゅ', cyo: 'ちょ',
  xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ', xtu: 'っ', xtsu: 'っ', xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ',
  la: 'ぁ', li: 'ぃ', lu: 'ぅ', le: 'ぇ', lo: 'ぉ', ltu: 'っ', lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ',
});
export function romajiToKana(input) {
  const s = toHiragana(input).toLowerCase().replace(/[āīūēō]/g, (c) => `${c.normalize('NFD')[0]}-`);
  let out = '';
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (!/[a-z'-]/.test(c)) { out += c; i++; continue; }
    if (c === '-') { out += 'ー'; i++; continue; }
    if (c === "'") { i++; continue; }
    // n: ん si va al final, ante consonante (no y) o doble (nn)
    if (c === 'n') {
      const n1 = s[i + 1];
      if (n1 === 'n') { out += 'ん'; i += /[aeiouy]/.test(s[i + 2] || '') ? 1 : 2; continue; }
      if (n1 === undefined || n1 === "'" || (!/[aeiouy]/.test(n1))) { out += 'ん'; i += n1 === "'" ? 2 : 1; continue; }
    }
    // consonante doble: っ (tch también: matcha)
    if (/[bcdfghjklmpqrstvwxyz]/.test(c) && (s[i + 1] === c || (c === 't' && s[i + 1] === 'c'))) { out += 'っ'; i++; continue; }
    let hit = '';
    for (let len = 4; len >= 1; len--) { const k = s.slice(i, i + len); if (TO_KANA[k]) { hit = k; break; } }
    if (!hit) { out += c; i++; continue; }
    out += TO_KANA[hit];
    i += hit.length;
  }
  return out;
}
