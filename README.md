# Trío: aprende coreano, chino, japonés y sueco

App web (instalable en el móvil) para aprender idiomas con tarjetas, audio y repaso espaciado.
Sin dependencias ni compilación: HTML, CSS y JavaScript.

## Arrancar

```bash
npm start          # o: python3 -m http.server 8080
```

Abre http://localhost:8080. Para instalarla como app hace falta servirla por HTTPS (GitHub Pages, Netlify…):
en Android/Chrome aparece el botón **Instalar app** (en el inicio y en Ajustes) y Chrome crea una app de Android
de verdad (WebAPK: icono en el cajón, pantalla completa, sin conexión, voz y micrófono). En iPhone/iPad, Ajustes
explica el paso de Safari: Compartir → Añadir a pantalla de inicio. Iconos PNG y adaptables (maskable) en `icons/`.

## Qué incluye

- **Cuatro idiomas con temario por niveles**, basado en estos libros:
  - **Coreano** (39 unidades, unas 380 palabras): Hangul y después las lecciones 1-25 de *Talk To Me In Korean, Level 1*
    (ser, partículas, tener/haber, querer, presente, pasado, negación, preguntas, números, lugares),
    y un nivel de vida diaria: horas, 을/를 y 하고, futuro, poder y transporte.
    Ampliación A2: unir frases (-고, -지만), describir, pedir (-아/어 주세요, -지 마세요), el tiempo y comparar,
    y dos unidades de frases de viaje (14 frases del pack *Viajar a Corea* de Coreano Cero: pedir ayuda, orientarse, wifi, mapas…).
    B1: experiencias (-아/어 보다, -(으)ㄴ 적이 있다), razones (-아서, -(으)니까), planes (-(으)려고, -기로), trabajo,
    honoríficos, condiciones y obligación (-(으)면, -아/어도, -아/어야), salud y cultura (설날, 추석).
  - **Chino** (45 unidades, unas 455 palabras): tonos (con el cambio de tono del 3.º y de 不), pinyin y radicales,
    y después las unidades 1-8 de *Chino A1.1* (UOC), con la gramática de *Basic Chinese*:
    al final, transporte, compras con 块 y 毛, el pasado con 了/没/过, 会/能/想 y el tiempo.
    Los dos últimos niveles (restaurante, universidad, orientarse, la hora, ropa, pagar, deportes, fiestas y médico)
    siguen los temas y el vocabulario del glosario español-chino de *学中文，做翻译* (lecciones 4-12).
    Ampliación A2 (≈ HSK 2-3): comparar con 比, la casa, 正在 y el complemento de grado 得.
    B1 (≈ HSK 3-4): experiencias con 过, complementos de resultado y de dirección, 把, conectores
    (如果…就, 虽然…但是, 不但…而且), trabajo, medio ambiente y la pasiva con 被.
  - **Sueco** (36 unidades, unas 345 palabras): el orden de *Teach Yourself Swedish*: sonidos, en/ett, artículo final,
    plurales, adjetivos, colores, presente, días, la hora y el verbo en segundo lugar;
    después verbos modales, el pasado, ropa y cuerpo, el tiempo y moverse por la ciudad.
    Ampliación A2: rutinas y reflexivos, la casa, comparativos, el perfecto (har + supino) y posesivos (sin/hans).
    B1: trabajo, subordinadas («inte» delante del verbo), futuro (ska, kommer att), opinar (tycka/tro),
    salud, la pasiva con -s, viajes y naturaleza (allemansrätten).
  - **Japonés** (22 unidades, unas 215 palabras, todo A1): hiragana y katakana (con tenten, maru, っ y ー),
    y después la progresión habitual de los manuales de iniciación: です y は, これ/それ/あれ y の, números,
    pedir en una tienda (をください, いくら), verbos en -ます (presente, negativo y pasado), で/に/へ, la familia
    (palabras humildes y respetuosas), adjetivos en -い y en -な, comida y frases útiles.
    Las palabras con kanji llevan **furigana** (la lectura en hiragana encima) y se puede responder en kanji, kana o rōmaji.
- **Niveles del MCER (A1-C2)**: el camino de cada idioma se divide en A1, A2, B1, B2, C1 y C2, y cada nivel en temas.
  Hoy hay contenido de A1, A2 y B1 en coreano, chino y sueco, y de A1 en japonés (temas 1-4) (coreano: temas 1-4 A1, 5-6 A2 y 7-8 B1;
  chino: 1-3 A1, 4-7 A2 y 8-9 B1; sueco: 1-3 A1, 4-5 A2 y 6-7 B1); B2 a C2 aparecen como «próximamente».
  Los temas añadidos están en `js/data/*-more.js`. El nivel de cada tema se marca con `cefr` en `js/data/*.js`.
- **Examen al final de cada nivel** (unas 20 preguntas): vocabulario, escritura, gramática (ordenar frases), diálogo,
  lectura y escucha de todos los temas del nivel. Se aprueba con un 70 %; se guarda la mejor nota, se ve el resultado
  por secciones y lo fallado vuelve al repaso. En Progreso aparecen los exámenes de cada idioma.
- **Diálogos** al final de cada tema (7 en coreano, 8 en chino, 3 en japonés, 6 en sueco): se leen como un chat con audio
  y traducción que se puede ocultar, y luego se practican completando huecos.
- **Secciones de estudio** en cada idioma (pestañas bajo la foto del idioma):
  - **Gramática**: todas las explicaciones del curso por nivel, con ejemplos que se oyen, y práctica de ordenar las frases de cada nivel.
    Arriba, una **guía de pronunciación** plegable: cómo leer la pronunciación aproximada del sueco (vocal doble = larga,
    tilde = sílaba fuerte, œ, æ, sh, ch…), la romanización del coreano y el pinyin con sus tonos, con ejemplos que se oyen.
  - **Palabras**: el vocabulario completo con buscador (sin tildes, en el idioma o en español) y filtro de aprendidas o nuevas.
    En chino, además, el **vocabulario ampliado**: unas 1.000 palabras más del glosario de *学中文，做翻译*
    (Helena Casas, Sara Rovira y Anne-Hélène Suárez, UAB), por lecciones 1-12, con la primera acepción abreviada,
    audio y práctica por lección; lo practicado entra en el repaso.
  - **Lectura**: un texto corto por tema (7 en coreano, 8 en chino, 3 en japonés, 6 en sueco) con audio, romanización y traducción
    que se pueden ocultar, y preguntas de comprensión.
  - **Escucha**: frases y diálogos del nivel que se oyen sin verlos; hay que elegir qué significan.
- **Curva de aprendizaje**: cada unidad se abre al dominar un 30 % de la anterior (se puede saltar);
  cada lección empieza con una explicación corta y las prácticas mezclan palabras de unidades anteriores.
  Primero se reconoce y, cuando ya aciertas una palabra, pasa a producirla.
- **Ejercicios**:
  - reconocer: «¿Qué significa?», «¿Cómo se dice?», «¿Qué es?» (dibujo), «Escucha y elige», emparejar;
  - producir: **escribir la respuesta** (coreano en Hangul o romanización; japonés en kanji, kana o rōmaji, con «shi»/«si» o «gakkō»/«gakkou» como válidos; chino en caracteres o pinyin, con tonos
    como `ni3 hao3` o `nǐ hǎo`; sueco con teclas å ä ö), **trazar caracteres chinos** en el orden correcto,
    **montar palabras en Hangul** letra a letra y **ordenar frases**.
  - Las opciones falsas se eligen por parecido (sonido y escritura), para que no se pueda acertar por descarte.
- **Tonos en color** (chino): cada carácter y su sílaba de pinyin llevan el color de su tono; se puede desactivar.
- **Repaso espaciado honesto**: las tarjetas solo presentan palabras; una palabra sube de nivel al acertarla en un
  ejercicio, y entonces vuelve a los 1, 2, 4, 7 y 15 días. Límite configurable de palabras nuevas al día (aviso, no bloqueo).
  Las preguntas de lectura y las frases de escucha también vuelven al repaso cuando toca.
  «Repasar» abre un resumen por idioma y empieza por **lo más urgente**: días de retraso, fallos acumulados y caja baja
  (`js/srs.js`). Las **palabras difíciles** (falladas 2 o más veces y aún sin afianzar) se pueden practicar aparte.
- **Retos diarios** en cada idioma (pestaña 🎯 y resumen en el inicio), iguales para todos el mismo día:
  - **Palabra del día** al estilo Wordle, adaptada a cada escritura (`js/wordle.js`): sueco por letras; coreano por
    letras Hangul (사과 = ㅅ ㅏ ㄱ ㅘ, con teclado de jamo); japonés por kana (se escribe en kana o rōmaji);
    chino con tres fichas por sílaba, **inicial, final y tono** (ni3 hao3 = n · i · 3 · h · ao · 3). 6 intentos,
    pista opcional, resultado para compartir; la palabra entra en el repaso.
  - **Frase del día** (ordenar piezas), **contrarreloj** de 60 s con las palabras aprendidas (con récord), y
    **carácter del día** para trazar (chino y japonés) o **frase para pronunciar** (coreano y sueco).
- **Escritura** (chino y japonés, pestaña ✍️): tabla de hiragana, katakana y kanji del curso, o de los hanzi por tema;
  trazado con guía, animación del orden de trazos y práctica **de memoria** sin guía. En las lecciones de japonés
  también aparece el ejercicio de trazar kana y kanji. Los kanji usan datos japoneses (no los del chino: 書, 何… se trazan distinto).
- **Hablar** (pestaña 🎙️): escucha al nativo, **grábate** y compara (tu voz, la nativa y las dos seguidas) con la
  **curva de entonación** (`js/pitch.js`, autocorrelación tipo YIN). En chino se dibuja la forma ideal de los tonos de la palabra;
  si hay audio grabado del nativo, también su curva. Autoevaluación por palabra.
- **Progreso**: **meta diaria en palabras** acertadas (de 5 a 50, en Ajustes), **meta semanal** (días por semana, de 3 a 7,
  con un punto por día), racha y mejor racha, XP y dominio por unidad, **gráficas** (palabras al día frente a la meta, y por
  idioma: palabras aprendidas en 30 días, actividad de 14 días y nota de cada examen), guardado en el navegador, con **copia de seguridad** (código para copiar y pegar en otro dispositivo).
- **Perfiles** (pestaña Perfil): varias personas en el mismo dispositivo, cada una con su nombre, avatar y PIN
  opcional, y su propio progreso y ajustes. Con más de un perfil (o con PIN) la app pregunta «¿Quién estudia hoy?»
  al abrirse. Un perfil se puede crear a partir del código de copia de otro dispositivo. El progreso que ya existía
  pasa al primer perfil sin migrar nada (usa las claves de siempre; los demás, `@p2`, `@p3`…).
- **Recordatorio diario**: en Ajustes se elige la hora y se descarga un evento de calendario (.ics) que avisa cada día.
  Además, se pueden activar **avisos del navegador**: con la app abierta, o instalada en Chrome/Android (sincronización
  periódica del service worker), avisa a esa hora si aún no has cumplido la meta. Pasada la hora, el inicio también lo recuerda.
- **Señalar un error**: en unidades, diálogos y lecturas se puede dejar una nota; en Progreso se copian o descargan
  todas para pasárselas a un profesor o a un nativo.
- **Pinyin bien separado**: las sílabas se separan con la tabla de sílabas válidas del mandarín (Xī'ān, xiān,
  yìdiǎnr…), así cada carácter lleva el color de su tono.
- **Móvil, tablet y escritorio**: probado a 390, 768 y 1280 px.
- **Temas** en Ajustes, guardados en cada perfil: como el sistema, claro, oscuro, negro (OLED), sepia y alto contraste
  (lista en `js/themes.js`, colores en `css/styles.css`). Las barras del sistema toman el color del fondo del tema.
- **Zonas seguras**: la barra inferior y los botones fijos quedan siempre por encima de los botones de navegación
  del móvil y del notch (`viewport-fit=cover` + `env(safe-area-inset-*)`).
- **Voz**: si existen audios en `audio/`, se usan siempre; si no, la voz de más calidad del dispositivo.

## Audios de alta calidad

`npm run audio` genera MP3 con voces neuronales de Google Cloud Text-to-Speech para todo el contenido
(unos 750 textos, ~3.500 caracteres: dentro de la capa gratuita) y los registra en `audio/manifest.json`.
Necesita una clave de la API: `GOOGLE_TTS_API_KEY=… npm run audio`, o configurada en el entorno como
cabecera `X-Goog-Api-Key` para `texttospeech.googleapis.com`. Solo genera lo que falta.

## Tests

```bash
npm test           # temario, tonos, Hangul, respuestas, repaso, Wordle, rōmaji, tono de voz y gráficas (Node, sin navegador)
npm run test:e2e   # recorrido completo en Chromium con Playwright (SHOTS=carpeta guarda capturas)
```

## Añadir contenido

Cada idioma es un archivo en `js/data/` (`ko.js`, `zh.js`, `sv.js`), organizado en `levels` (temas, cada uno con `cefr: 'A1'`…) → `units`. Para abrir B1, añade temas con `cefr: 'B1'` y una lectura: el examen se crea solo. Una unidad es:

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

Un nivel puede tener un diálogo:

```js
dialog: { title: 'En la cafetería', intro: '…', people: { A: 'Minsu', B: 'Mina' },
  lines: [['A', '커피 주세요.', 'keopi juseyo.', 'Un café, por favor.', '주세요']] },  // último campo: el hueco
```

Cada unidad necesita al menos 4 elementos (la prueba da 4 opciones); `npm test` lo comprueba.
Si una misma escritura tiene dos significados en unidades distintas, añádela a `HOMOGRAPHS` en `js/content.js`.
Tras añadir caracteres chinos, `npm run vendor:hanzi -- <hanzi-writer> <hanzi-writer-data>` copia sus trazos.

## Estructura

```
index.html               esqueleto y barra inferior
css/styles.css           diseño (tokens de color y temas al principio)
js/themes.js, install.js lista de temas; botón e instrucciones para instalar la app
js/app.js                enrutador (#lang-ko, #unit-zh-2, #dialog-ko-1, #review…)
js/screens/*.js          pantallas: inicio, camino, unidad, lección, diálogo, examen, repaso, progreso, ajustes
js/exercises.js          ejercicios y motor de las sesiones
js/content.js            temario preparado (unidades, claves de progreso, diálogos)
js/answers.js            comprobación de respuestas escritas
js/tones.js, hangul.js   tonos del pinyin; composición de sílabas coreanas
js/hanzi.js              orden de trazos (Hanzi Writer, en vendor/), en chino y en japonés
js/srs.js                prioridad del repaso y cajas (sin DOM, con pruebas)
js/wordle.js             palabra del día: fichas de cada escritura y colores
js/pitch.js              curva de tono de una grabación
js/charts.js             gráficas SVG de Progreso
js/screens/challenges.js retos diarios; writing.js escritura; speak.js hablar
js/store.js              progreso, repetición espaciada, ajustes y copia de seguridad (del perfil activo)
js/profiles.js           perfiles locales: registro, claves de cada perfil, PIN (sin DOM, con tests)
js/speech.js             pronunciación (audios, mejor voz, ajustes)
js/scenes.js             banner (foto) de cada idioma; las fotos están en img/banners/
js/kana.js               japonés: kana → rōmaji y comparación de lecturas
js/data/*.js             contenido de cada idioma
js/data/zh-extra.js      vocabulario ampliado del glosario (generado; palabra, pinyin, sentido, lección)
js/pronunciation.js      guía de pronunciación de cada idioma
js/report.js             notas de «Señalar un error»
js/reminder.js           recordatorio diario en formato de calendario (.ics)
vendor/                  Hanzi Writer (MIT) y datos de trazos (Arphic Public License), ver vendor/README.md
vendor/ja-data/          trazos de kana y kanji de animCJK (tools/vendor-ja.mjs)
tools/                   generador de audios y copia de los trazos
tests/                   pruebas
sw.js, manifest          funcionamiento sin conexión e instalación
```
