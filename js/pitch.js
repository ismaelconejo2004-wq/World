// Curva de tono (F0) de una grabación, para comparar tu pronunciación con la nativa.
// Sin DOM: se prueba con Node (tests/).
//
// Por qué autocorrelación y no FFT: la voz tiene armónicos más fuertes que la fundamental, y un pico de FFT
// confunde a menudo la octava. La autocorrelación normalizada (como YIN, simplificada) busca el periodo que
// más se repite, que es lo que el oído percibe como «altura». Para una gráfica de entonación basta.

export const MIN_HZ = 70;
export const MAX_HZ = 450;

// Frecuencia de un trozo de señal, o null si no es voz (silencio o ruido).
export function detect(frame, rate) {
  const n = frame.length;
  let energy = 0;
  for (let i = 0; i < n; i++) energy += frame[i] * frame[i];
  if (energy / n < 1e-5) return null; // silencio
  const minLag = Math.floor(rate / MAX_HZ);
  const maxLag = Math.min(Math.floor(rate / MIN_HZ), n - 1);
  // Diferencia normalizada acumulada (YIN): d'(τ) baja cerca de 0 en el periodo.
  const d = new Float64Array(maxLag + 1);
  for (let lag = 1; lag <= maxLag; lag++) {
    let sum = 0;
    for (let i = 0; i + lag < n; i++) { const x = frame[i] - frame[i + lag]; sum += x * x; }
    d[lag] = sum;
  }
  let running = 0;
  const cmnd = new Float64Array(maxLag + 1);
  cmnd[0] = 1;
  for (let lag = 1; lag <= maxLag; lag++) { running += d[lag]; cmnd[lag] = running ? (d[lag] * lag) / running : 1; }
  let best = -1;
  for (let lag = minLag; lag <= maxLag; lag++) {
    if (cmnd[lag] < 0.15) { // primer mínimo por debajo del umbral
      while (lag + 1 <= maxLag && cmnd[lag + 1] < cmnd[lag]) lag++;
      best = lag;
      break;
    }
  }
  if (best < 0) return null;
  // Interpolación parabólica para afinar entre muestras.
  const a = cmnd[best - 1] ?? cmnd[best];
  const b = cmnd[best];
  const c = cmnd[best + 1] ?? cmnd[best];
  const shift = (a - c) / (2 * (a - 2 * b + c) || 1);
  return rate / (best + (Number.isFinite(shift) ? shift : 0));
}

// Baja la frecuencia de muestreo (media de cada bloque): la voz cabe de sobra en 11 kHz y así se calcula
// unas 16 veces más rápido que a 44,1 kHz.
export function downsample(samples, rate, target = 11025) {
  const k = Math.max(1, Math.floor(rate / target));
  if (k === 1) return { samples, rate };
  const out = new Float32Array(Math.floor(samples.length / k));
  for (let i = 0; i < out.length; i++) { let s = 0; for (let j = 0; j < k; j++) s += samples[i * k + j]; out[i] = s / k; }
  return { samples: out, rate: rate / k };
}

// Curva completa: una frecuencia (o null) cada `hop` muestras.
export function track(samples, rate, { frame = 1024, hop = 256 } = {}) {
  const out = [];
  for (let i = 0; i + frame <= samples.length; i += hop) out.push(detect(samples.subarray(i, i + frame), rate));
  return smooth(out);
}

// Quita saltos sueltos (errores de octava de un solo trozo) con una mediana de 3.
export function smooth(f) {
  return f.map((x, i) => {
    if (x == null) return null;
    const w = [f[i - 1], x, f[i + 1]].filter((v) => v != null).sort((p, q) => p - q);
    return w[Math.floor(w.length / 2)];
  });
}

// Recorta silencios al principio y al final, y pasa a semitonos respecto a la mediana del hablante:
// así una voz grave y una aguda se comparan por la forma de la curva, no por la altura absoluta.
export function normalize(f) {
  let a = 0;
  let z = f.length - 1;
  while (a <= z && f[a] == null) a++;
  while (z >= a && f[z] == null) z--;
  const part = f.slice(a, z + 1);
  const voiced = part.filter((x) => x != null).sort((p, q) => p - q);
  if (voiced.length < 3) return [];
  const med = voiced[Math.floor(voiced.length / 2)];
  return part.map((x) => (x == null ? null : 12 * Math.log2(x / med)));
}

// Forma ideal de cada tono del mandarín (escala de Chao 1-5, pasada a -1..1): 1 alto y llano (55),
// 2 subiendo (35), 3 bajando y subiendo (214, en la práctica casi siempre bajo, 21), 4 cayendo (51), neutro corto (3).
export const TONE_SHAPES = {
  1: [5, 5, 5], 2: [3, 4, 5], 3: [2, 1, 1.5, 4], 4: [5, 3, 1], 5: [3, 2.5],
};
export const toneShape = (t) => (TONE_SHAPES[t] || TONE_SHAPES[5]).map((x) => (x - 3) / 2);
