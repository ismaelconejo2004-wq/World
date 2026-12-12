# Trío: aprende coreano, chino y sueco

App web (instalable en el móvil) para aprender idiomas con tarjetas, audio y repaso espaciado.
Sin dependencias ni compilación: HTML, CSS y JavaScript.

## Arrancar

```bash
npm start          # o: python3 -m http.server 8080
```

Abre http://localhost:8080. En el móvil, "Añadir a pantalla de inicio" la instala como app.

## Qué incluye

- **Tres idiomas**: coreano (한), chino mandarín (中) y sueco (Å), con 7, 6 y 6 unidades.
  Empiezan por la escritura/sonidos (Hangul, tonos, å ä ö) y siguen con saludos,
  números, comida, familia y frases útiles.
- **Tarjetas**: ves el carácter, lo escuchas, giras la tarjeta y dices si lo sabías.
- **Pruebas**: preguntas de "¿qué significa?", "¿cómo se dice?" y "escucha y elige".
  Se responden también con las teclas 1–4.
- **Repaso espaciado**: cada palabra vuelve a los 1, 2, 4, 7 y 15 días; si fallas, vuelve a empezar.
- **Progreso**: racha diaria, XP y dominio por unidad. Se guarda en el navegador (localStorage).
- **Audio** con la voz del propio sistema (Web Speech API). Si el dispositivo no tiene voz
  coreana/china/sueca, el botón aparece desactivado y la prueba de escucha no se usa.

## Añadir contenido

Cada idioma es un archivo en `js/data/` (`ko.js`, `zh.js`, `sv.js`). Una unidad es:

```js
{ title: 'Comida', icon: '🍚', hint: 'opcional', items: [
  { t: '물', r: 'mul', es: 'Agua' },          // t = escritura, r = pronunciación, es = significado
  { t: 'ㄱ', r: 'g / k', es: 'g / k', say: '가' }, // say = lo que pronuncia la voz (opcional)
]}
```

Cada unidad necesita al menos 4 elementos (la prueba da 4 opciones).
Para añadir otro idioma, crea su archivo y regístralo en `LANGS` dentro de `js/app.js`.

## Estructura

```
index.html            esqueleto y barra inferior
css/styles.css        diseño (tokens de color al principio)
js/app.js             pantallas y navegación (#/lang/ko, #/quiz/zh/2, #/review…)
js/store.js           progreso y repetición espaciada
js/speech.js          pronunciación
js/data/*.js          contenido de cada idioma
sw.js, manifest       funcionamiento sin conexión e instalación
```
