// Temas de color. Los colores de verdad viven en css/styles.css (:root[data-theme="…"]);
// aquí está la lista para Ajustes (con una muestra para dibujar la vista previa) y el color de las barras del
// sistema (<meta name="theme-color">), que tiene que coincidir con el fondo de cada tema.
// Añadir un tema: una entrada aquí + un bloque :root[data-theme="id"] en el CSS (el test lo comprueba).

export const THEMES = [
  { id: 'auto', label: 'Como el sistema', desc: 'Claro u oscuro según tu móvil.' },
  { id: 'light', label: 'Claro', desc: 'El de siempre.', dark: false, paper: '#F2F4F7', surface: '#FFFFFF', ink: '#17203A', accent: '#0E9479' },
  { id: 'dark', label: 'Oscuro', desc: 'Índigo profundo para la noche.', dark: true, paper: '#141B2E', surface: '#1C2540', ink: '#E8ECF5', accent: '#2EB394' },
  { id: 'black', label: 'Negro', desc: 'Negro puro: gasta menos batería en pantallas OLED.', dark: true, paper: '#000000', surface: '#121419', ink: '#ECEEF3', accent: '#2EB394' },
  { id: 'sepia', label: 'Sepia', desc: 'Papel cálido, cansa menos al leer.', dark: false, paper: '#F4ECDD', surface: '#FBF6EC', ink: '#3B2F22', accent: '#0B7F68' },
  { id: 'contrast', label: 'Alto contraste', desc: 'Negro sobre blanco y bordes marcados.', dark: false, paper: '#FFFFFF', surface: '#FFFFFF', ink: '#000000', accent: '#006B55' },
];

const BY_ID = Object.fromEntries(THEMES.map((t) => [t.id, t]));

// Tema elegido → tema concreto. 'auto' (o un valor desconocido de una copia vieja) sigue al sistema.
export function resolveTheme(setting, prefersDark) {
  const t = BY_ID[setting];
  if (t && t.id !== 'auto') return t.id;
  return prefersDark ? 'dark' : 'light';
}

// Valor para el atributo data-theme de <html>: sin atributo en 'auto' (lo resuelve el CSS con prefers-color-scheme).
export const themeAttr = (setting) => (BY_ID[setting] && setting !== 'auto' ? setting : null);

// Color de la barra de estado / navegación del sistema: el fondo del tema.
export const barColor = (setting, prefersDark) => BY_ID[resolveTheme(setting, prefersDark)].paper;
export const isDark = (setting, prefersDark) => BY_ID[resolveTheme(setting, prefersDark)].dark;
