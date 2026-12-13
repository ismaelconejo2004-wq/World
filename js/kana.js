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
