// Instalar la app (PWA). En Android/Chrome, Edge y Chrome de escritorio el navegador ofrece instalarla
// (evento beforeinstallprompt, capturado en index.html para no perderlo si llega antes que este módulo):
// Chrome crea una app de Android de verdad (WebAPK), con icono en el cajón, sin barra del navegador.
// En iPhone/iPad no hay botón posible: se explica el paso «Compartir → Añadir a pantalla de inicio».

const HIDE_KEY = 'idiomas-instalar-oculto'; // del dispositivo, no del perfil: quien lo cierra es quien tiene el móvil

export const isStandalone = () =>
  (typeof matchMedia === 'function' && (matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches))
  || navigator.standalone === true;

// Plataforma a partir del user agent (iPadOS se presenta como Mac con pantalla táctil).
export function platformOf(ua, touchPoints = 0) {
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && touchPoints > 1)) return 'ios';
  if (/Android/.test(ua)) return 'android';
  return 'desktop';
}
const platform = () => platformOf(navigator.userAgent, navigator.maxTouchPoints);

// 'installed' (ya abierta como app), 'prompt' (el navegador deja instalar con un botón), 'ios' o 'manual'.
export function installState() {
  if (isStandalone()) return 'installed';
  if (window.trioInstall) return 'prompt';
  return platform() === 'ios' ? 'ios' : 'manual';
}

const IOS_STEPS = `<ol class="install-steps">
  <li>Abre esta página en <b>Safari</b>.</li>
  <li>Toca <b>Compartir</b> <span aria-hidden="true">(el cuadrado con la flecha ↑)</span>.</li>
  <li>Elige <b>Añadir a pantalla de inicio</b> y pulsa <b>Añadir</b>.</li>
</ol>`;
const MANUAL_STEPS = {
  android: `<ol class="install-steps">
    <li>Abre esta página en <b>Chrome</b>.</li>
    <li>Toca el menú <b>⋮</b> (arriba a la derecha).</li>
    <li>Elige <b>Instalar app</b> (o <b>Añadir a pantalla de inicio</b> → <b>Instalar</b>).</li>
  </ol><p class="muted">En Samsung Internet: menú <b>≡</b> → <b>Añadir página a</b> → <b>Pantalla de inicio</b>.</p>`,
  desktop: `<p class="muted">En Chrome o Edge, pulsa el icono de instalar en la barra de direcciones (una pantalla con una flecha) o el menú → <b>Instalar Trío</b>.</p>`,
};

// Sección de Ajustes: siempre visible, con el botón o los pasos según el dispositivo.
export function installSection() {
  const st = installState();
  const body = {
    installed: '<p class="ok-text">✓ Ya la estás usando como app instalada.</p>',
    prompt: '<p class="muted">Se instala como cualquier app: icono en tu móvil, pantalla completa y funciona sin conexión.</p><button class="btn btn-small" data-install>Instalar app</button>',
    ios: `<p class="muted">En iPhone y iPad se instala desde Safari:</p>${IOS_STEPS}`,
    manual: `<p class="muted">Se instala como cualquier app: icono en tu móvil, pantalla completa y funciona sin conexión.</p>${MANUAL_STEPS[platform()] || MANUAL_STEPS.desktop}`,
  }[st];
  return `<section class="voice-card" data-install-section><h2>📲 Instalar la app</h2>${body}<p class="muted" data-install-msg aria-live="polite"></p></section>`;
}

// Tarjeta del inicio: solo si se puede instalar con un toque (o en iPhone) y no la has cerrado.
export function installCard() {
  const st = installState();
  if ((st !== 'prompt' && st !== 'ios') || localStorage.getItem(HIDE_KEY)) return '';
  return `<aside class="install-card" aria-label="Instalar la app">
    <img src="icons/icon-192.png" alt="" width="48" height="48">
    <p><b>Instala Trío en tu móvil</b><br><span class="muted">${st === 'ios' ? 'Safari: Compartir → Añadir a pantalla de inicio.' : 'Con icono propio y sin conexión.'}</span></p>
    ${st === 'prompt' ? '<button class="btn btn-small" data-install>Instalar</button>' : ''}
    <button class="link install-x" data-install-hide aria-label="No mostrar más">✕</button>
  </aside>`;
}

async function promptInstall(root) {
  const e = window.trioInstall;
  if (!e) return;
  window.trioInstall = null; // el evento solo se puede usar una vez
  e.prompt();
  const { outcome } = await e.userChoice.catch(() => ({ outcome: 'dismissed' }));
  const msg = root.querySelector('[data-install-msg]');
  if (msg) msg.textContent = outcome === 'accepted' ? 'Instalando… La encontrarás con el resto de tus apps.' : 'Sin problema: puedes instalarla más tarde desde aquí.';
  root.querySelector('.install-card')?.remove();
  root.querySelectorAll('[data-install]').forEach((b) => b.remove());
}

export function bindInstall(root) {
  root.querySelectorAll('[data-install]').forEach((b) => b.addEventListener('click', () => promptInstall(root)));
  root.querySelector('[data-install-hide]')?.addEventListener('click', () => {
    localStorage.setItem(HIDE_KEY, '1');
    root.querySelector('.install-card')?.remove();
  });
}

// Si el navegador avisa de que se puede instalar cuando la pantalla ya está pintada, la actualiza en su sitio.
if (typeof window !== 'undefined') {
  window.addEventListener('trio-installable', () => {
    const slot = document.querySelector('[data-install-slot]');
    if (slot && !slot.firstElementChild) { slot.innerHTML = installCard(); bindInstall(slot); }
    const sec = document.querySelector('[data-install-section]');
    if (sec) { sec.outerHTML = installSection(); bindInstall(document.querySelector('[data-install-section]')); }
  });
  window.addEventListener('appinstalled', () => { window.trioInstall = null; document.querySelector('.install-card')?.remove(); });
}
