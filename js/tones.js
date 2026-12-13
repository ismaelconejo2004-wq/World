// Tonos del chino: separa el pinyin en sílabas y colorea cada sílaba y su carácter.
// Clases t1..t4 para los cuatro tonos y t5 para el neutro (ver css/styles.css).
const MARKS = {
  ā: 1, á: 2, ǎ: 3, à: 4, ē: 1, é: 2, ě: 3, è: 4, ī: 1, í: 2, ǐ: 3, ì: 4,
  ō: 1, ó: 2, ǒ: 3, ò: 4, ū: 1, ú: 2, ǔ: 3, ù: 4, ǖ: 1, ǘ: 2, ǚ: 3, ǜ: 4,
};
// Todas las sílabas del mandarín (sin tono; ü se escribe ü). Separar con esta lista evita los errores
// de una expresión regular: "Xī'ān" frente a "xiān", "yìdiǎnr", "Ānnà"...
const SYLLABLES = new Set(`a ai an ang ao ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu
ca cai can cang cao ce cen ceng cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo
ci cong cou cu cuan cui cun cuo da dai dan dang dao de dei den deng di dia dian diao die ding diu dong dou du duan dui dun duo
e ei en eng er fa fan fang fei fen feng fo fou fu ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo
ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo ji jia jian jiang jiao jie jin jing jiong jiu
ju juan jue jun ka kai kan kang kao ke kei ken keng kong kou ku kua kuai kuan kuang kui kun kuo la lai lan lang lao le lei leng
li lia lian liang liao lie lin ling liu lo long lou lu luan lun luo lü lüe ma mai man mang mao me mei men meng mi mian miao mie
min ming miu mo mou mu na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nuan nuo nü nüe o ou
pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun
ran rang rao re ren reng ri rong rou ru rua ruan rui run ruo sa sai san sang sao se sen seng sha shai shan shang shao she shei
shen sheng shi shou shu shua shuai shuan shuang shui shun shuo si song sou su suan sui sun suo ta tai tan tang tao te teng ti
tian tiao tie ting tong tou tu tuan tui tun tuo wa wai wan wang wei wen weng wo wu xi xia xian xiang xiao xie xin xing xiong xiu
xu xuan xue xun ya yan yang yao ye yi yin ying yo yong you yu yuan yue yun za zai zan zang zao ze zei zen zeng zha zhai zhan
zhang zhao zhe zhei zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo zi zong zou zu zuan zui zun zuo`.split(/\s+/));
const LONGEST = 6;
const BASE = { ǖ: 'ü', ǘ: 'ü', ǚ: 'ü', ǜ: 'ü', v: 'ü' };
for (const [ch] of Object.entries(MARKS)) BASE[ch] ||= ch.normalize('NFD')[0];
const WORD = /[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüv]+/giu; // ya en NFC: cada letra es un solo carácter
const HAN = /\p{Script=Han}/u;
const VOWELS = new Set(['a', 'e', 'o']);

// Separa una palabra sin espacios en sílabas. Prueba primero las más largas y retrocede si no encaja;
// una sílaba que empieza por a, e u o solo puede ir al principio (si no, el pinyin pone un apóstrofo).
// La r final de erhua (diǎnr, nàr) se une a la sílaba anterior.
function split(base, strict, erhua) {
  const out = [];
  const go = (i) => {
    if (i === base.length) return true;
    for (let len = Math.min(LONGEST, base.length - i); len >= 1; len--) {
      const syl = base.slice(i, i + len);
      if (!SYLLABLES.has(syl) || (strict && i > 0 && VOWELS.has(syl[0]))) continue;
      const r = erhua && syl !== 'er' && base[i + len] === 'r' && (i + len + 1 === base.length || !/[aeiouü]/.test(base[i + len + 1])) ? 1 : 0;
      for (const extra of r ? [1, 0] : [0]) {
        out.push([i, i + len + extra]);
        if (go(i + len + extra)) return true;
        out.pop();
      }
    }
    return false;
  };
  return go(0) ? out : null;
}
// Primero sin erhua y respetando los apóstrofos; si no encaja, se relaja ("xīngqīèr" sin apóstrofo, "diǎnr").
const segment = (base) => split(base, true, false) || split(base, false, false) || split(base, true, true) || split(base, false, true);

// Trozos [inicio, fin] de cada sílaba dentro del texto (en NFC). Lo que no es pinyin válido queda como un trozo.
function spans(pinyin) {
  const s = pinyin.normalize('NFC');
  const res = [];
  for (const m of s.matchAll(WORD)) {
    const base = [...m[0]].map((c) => { const l = c.toLowerCase(); return BASE[l] || l; }).join('');
    const parts = segment(base);
    if (parts) parts.forEach(([a, b]) => res.push([m.index + a, m.index + b]));
    else res.push([m.index, m.index + m[0].length]);
  }
  return { s, res };
}

export function toneOf(syl) {
  for (const ch of syl.normalize('NFC').toLowerCase()) if (MARKS[ch]) return MARKS[ch];
  return 5;
}

export function syllables(pinyin) {
  const { s, res } = spans(pinyin);
  return res.map(([a, b]) => s.slice(a, b));
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Pinyin con cada sílaba coloreada.
export function pinyinHtml(pinyin) {
  const { s, res } = spans(pinyin);
  let out = '';
  let last = 0;
  for (const [a, b] of res) {
    out += esc(s.slice(last, a)) + `<span class="t${toneOf(s.slice(a, b))}">${esc(s.slice(a, b))}</span>`;
    last = b;
  }
  return out + esc(s.slice(last));
}

// Lista de tonos por carácter, o null si no cuadra el número de sílabas con el de caracteres.
export function charTones(text, pinyin) {
  const han = [...text].filter((c) => HAN.test(c));
  const syl = syllables(pinyin || '');
  if (!han.length) return null;
  if (han.length === syl.length) return syl.map(toneOf);
  // Erhua: "nǎr" se escribe 哪儿 (dos caracteres, una sílaba); el 儿 va en tono neutro.
  if (han.includes('儿')) {
    const tones = syl.flatMap((s) => (/[^e]r$/i.test(s) ? [toneOf(s), 5] : [toneOf(s)]));
    if (tones.length === han.length) return tones;
  }
  return null;
}

// Caracteres coloreados según el tono; el resto (puntuación, letras) se deja igual.
export function hanHtml(text, tones) {
  let i = 0;
  return [...text].map((c) => (HAN.test(c) && tones ? `<span class="t${tones[i++]}">${esc(c)}</span>` : esc(c))).join('');
}

// Sustituye las marcas por números y quita espacios: "nǐ hǎo" → "ni3hao3"
export function numbered(pinyin) {
  return syllables(pinyin).map((s) => {
    const t = toneOf(s);
    const base = s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ü|v/g, 'u');
    return t === 5 ? base : base + t;
  }).join('');
}

// ¿Es una sílaba válida del mandarín? (con o sin marca de tono)
export const isPinyinSyllable = (syl) => SYLLABLES.has([...syl.normalize('NFC').toLowerCase()].map((c) => BASE[c] || c).join(''));
