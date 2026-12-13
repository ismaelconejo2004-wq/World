# Terceros

- `hanzi-writer/`: [Hanzi Writer](https://github.com/chanind/hanzi-writer) 3.7.3, de David Chanin. Licencia MIT (`hanzi-writer/LICENSE`).
- `hanzi-data/`: trazos de [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data) 2.0.1, derivados de
  [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) y de las fuentes de Arphic Technology.
  Licencia Arphic Public License (`hanzi-data/ARPHICPL.TXT`). Cada archivo `pXX.json` agrupa los caracteres del bloque Unicode U+XX00–U+XXFF.

- `ja-data/`: trazos de kana y de los kanji del temario japonés, de [animCJK](https://github.com/parsimonhi/animCJK)
  (François Mizessyn), mismo formato que Make Me a Hanzi. Archivos «graphics» bajo Arphic Public License; los kana,
  también bajo LGPL (`ja-data/ARPHICPL.TXT`, `ja-data/LGPL.txt`, `ja-data/COPYING.txt`). Se regeneran con `node tools/vendor-ja.mjs`.

Se regeneran con `node tools/vendor-hanzi.mjs` (ver el comentario del script).
