// Repaso espaciado: las palabras cuyo día ha llegado, mezclando reconocer y producir.
import * as store from '../store.js';
import { LANGS } from '../content.js';
import { quiz, reviewQuestions, unitQuestions } from '../exercises.js';
import { view, setTheme, updateNav, shuffle } from '../ui.js';
import { home } from './home.js';

export function review() {
  setTheme(null);
  const due = shuffle(store.dueKeys()).slice(0, 15);
  if (!due.length) {
    updateNav('review');
    view.innerHTML = `
      <header class="top"><h1>Repasar</h1></header>
      <div class="empty">
        <p class="empty-glyph" aria-hidden="true"><span class="glyph glyph-ko">한</span><span class="glyph glyph-zh">中</span><span class="glyph glyph-ja">あ</span><span class="glyph glyph-sv">Å</span></p>
        <p><b>No tienes nada pendiente.</b></p>
        <p class="muted">Cada palabra que aciertes en un ejercicio volverá aquí justo cuando estés a punto de olvidarla: al día siguiente, y luego a los 2, 4, 7 y 15 días. Las que solo has visto en tarjetas aún no cuentan.</p>
        <a class="btn" href="#inicio">Aprender palabras nuevas</a>
      </div>`;
    return;
  }
  quiz(reviewQuestions(due), { back: '#review', backLabel: 'Seguir repasando' });
}

export function unitQuiz(id, u) {
  const lang = LANGS[id];
  const unit = lang?.units[u];
  if (!unit) return home();
  store.setSetting('last', { lang: id, unit: u });
  quiz(unitQuestions(lang, unit), { back: `#unit-${id}-${u}`, backLabel: 'Volver a la unidad' });
}
