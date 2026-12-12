# Trío: aprende coreano, chino y sueco

App web (instalable en el móvil) para aprender idiomas con tarjetas, audio y repaso espaciado.
Sin dependencias ni compilación: HTML, CSS y JavaScript.

## Arrancar

```bash
npm start          # o: python3 -m http.server 8080
```

Abre http://localhost:8080. En el móvil, "Añadir a pantalla de inicio" la instala como app.

## Qué incluye

- **Tres idiomas con temario por niveles**, basado en estos libros:
  - **Coreano** (21 unidades, unas 200 palabras): Hangul y después las lecciones 1-25 de *Talk To Me In Korean, Level 1*
    (ser, partículas, tener/haber, querer, presente, pasado, negación, preguntas, números, lugares).
  - **Chino** (18 unidades, unas 190 palabras): tonos, pinyin y radicales, y después las unidades 1-8 de *Chino A1.1* (UOC),
    con la gramática de *Basic Chinese* (很 + adjetivo, 吗, clasificadores, orden cuándo-dónde-acción).
  - **Sueco** (18 unidades, unas 165 palabras): el orden de *Teach Yourself Swedish*: sonidos, en/ett, artículo final,
    plurales, adjetivos, colores, presente, días, la hora y el verbo en segundo lugar.
- **Curva de aprendizaje**: cada unidad se abre al dominar un 30 % de la anterior (se puede saltar si ya lo sabes);
  cada lección empieza con una explicación corta («Cómo funciona») y las prácticas mezclan palabras de unidades anteriores.
- **Ejercicios**: tarjetas con dibujo y audio; «¿Qué significa?», «¿Cómo se dice?», «¿Qué es?» (con dibujo),
  «Escucha y elige», **ordenar la frase** con fichas y **emparejar**.
- **Repaso espaciado**: cada palabra vuelve a los 1, 2, 4, 7 y 15 días; si fallas, vuelve a empezar.
- **Progreso**: meta diaria (50 XP), racha, XP y dominio por unidad, guardado en el navegador.
- **Voz**: elige automáticamente la voz de más calidad del dispositivo; en *Progreso → Ajustes de voz*
  puedes elegir voz y velocidad. Si existen audios en `audio/`, se usan antes que la voz del sistema.

## Audios de alta calidad (opcional)

`npm run audio` genera MP3 con voces neuronales de Google Cloud Text-to-Speech para todo el contenido
(unos 690 textos, ~3.200 caracteres: dentro de la capa gratuita) y los registra en `audio/manifest.json`.
Necesita una clave: `GOOGLE_TTS_API_KEY=… npm run audio`.

## Añadir contenido

Cada idioma es un archivo en `js/data/` (`ko.js`, `zh.js`, `sv.js`), organizado en `levels` → `units`. Una unidad es:

```js
{ title: 'Comida', icon: '🍚',
  note: { text: 'Explicación corta', ex: [['물이에요', 'mul-ieyo', 'Es agua']] },   // opcional
  items: [
    ['물', 'mul', 'Agua', '💧'],            // escritura, pronunciación, significado, dibujo (emoji o '#color')
    ['ㄱ', 'g / k', 'g / k', '', '가'],      // 5.º campo opcional: lo que pronuncia la voz
  ],
  s: [['물|주세요', 'Agua, por favor']],    // frases para ordenar: fichas separadas por |
}
```

Cada unidad necesita al menos 4 elementos (la prueba da 4 opciones).
Para añadir otro idioma, crea su archivo y regístralo en `LANGS` dentro de `js/app.js`.

## Estructura

```
index.html            esqueleto y barra inferior
css/styles.css        diseño (tokens de color al principio)
js/app.js             pantallas y navegación (#lang-ko, #quiz-zh-2, #review…)
js/store.js           progreso y repetición espaciada
js/speech.js          pronunciación (audios, mejor voz, ajustes)
js/scenes.js          paisajes ilustrados de cada idioma
tools/generate-audio.mjs  generador de audios neuronales
js/data/*.js          contenido de cada idioma
sw.js, manifest       funcionamiento sin conexión e instalación
```
