// Banners de cada idioma: fotos en img/banners/<id>.jpg.
// Mantiene la interfaz anterior (scene[id]() devuelve HTML con la clase .scene) para no tocar las pantallas.
// `pos` encuadra la foto con object-position, porque cada banner se recorta distinto (tarjeta, cabecera, final).
const BANNERS = {
  ko: { pos: '50% 40%' },  // Bukchon Hanok y la torre de Namsan
  zh: { pos: '50% 55%' },  // pabellón Jiaxiu (Guiyang) de noche
  ja: { pos: '50% 30%' },  // monte Fuji sobre Yokohama
  sv: { pos: '50% 55%' },  // Riddarholmen, Estocolmo
};

const banner = (id) => () =>
  `<img class="scene" src="img/banners/${id}.jpg" alt="" decoding="async" style="object-position:${BANNERS[id].pos}">`;

export const scene = Object.fromEntries(Object.keys(BANNERS).map((id) => [id, banner(id)]));
