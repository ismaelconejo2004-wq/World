// Examen al final de cada nivel MCER (A1, A2…): portada con lo que entra y, después, la prueba.
import * as store from '../store.js';
import { LANGS, EXAM_PASS, bandById, keysOf, levelUnits, examScore } from '../content.js';
import { quiz, examQuestions } from '../exercises.js';
import { view, esc, ring, setTheme, updateNav } from '../ui.js';
import { home } from './home.js';

const SECTIONS = [
  ['Vocabulario', '🔤', 'elegir el significado o la palabra'],
  ['Escritura', '✍️', 'escribir palabras'],
  ['Gramática', '🧩', 'ordenar frases'],
  ['Diálogo', '💬', 'completar un diálogo'],
  ['Lectura', '📖', 'entender un texto'],
  ['Escucha', '🎧', 'entender frases oídas (si tu dispositivo tiene voz)'],
];

const bandKeys = (lang, band) => band.levels.flatMap((li) => levelUnits(lang, li)).flatMap(keysOf);
const pct = (x) => `${Math.round(x * 100)} %`;

export function examPage(id, bandId) {
  const lang = LANGS[id];
  const band = lang && bandById(lang, bandId);
  if (!band) return home();
  setTheme(lang);
  updateNav('home');
  const ready = store.mastery(bandKeys(lang, band));
  const best = examScore(lang, band);
  const last = store.getSetting(`examLast:${id}-${band.id}`, null);
  view.innerHTML = `
    <header class="sub-head">
      <a class="back" href="#lang-${id}" aria-label="Volver a ${lang.name}">‹</a>
      <div><p class="muted">${lang.name}</p><h1>Examen ${band.id} · ${esc(band.name)}</h1></div>
    </header>
    <section class="exam-hero">
      ${ring(best, `var(--${id})`, `<span class="exam-badge">${band.id}</span>`)}
      <div>
        <p class="exam-status ${best >= EXAM_PASS ? 'ok' : ''}">${best >= EXAM_PASS ? `🎓 Aprobado con un ${pct(best)}` : best ? `Mejor nota: ${pct(best)}` : 'Aún sin hacer'}</p>
        <p>${esc(band.desc)}</p>
        <p class="muted">Entran ${band.levels.length > 1 ? `los temas ${band.levels[0] + 1} a ${band.levels.at(-1) + 1}` : `el tema ${band.levels[0] + 1}`}: ${band.levels.map((li) => esc(lang.levels[li].title)).join(', ')}.</p>
      </div>
    </section>
    ${ready < 0.5 ? `<p class="notice">Llevas un ${pct(ready)} de las palabras de este nivel. Puedes hacer el examen cuando quieras, pero te irá mejor al terminar sus unidades.</p>` : ''}
    <h2 class="section-title">Qué entra</h2>
    <ul class="exam-sections">
      ${SECTIONS.map(([name, icon, what]) => `<li><span aria-hidden="true">${icon}</span><b>${name}</b><span class="muted">${what}</span>${last?.[name] ? `<span class="exam-sec-score">${last[name][0]}/${last[name][1]}</span>` : ''}</li>`).join('')}
    </ul>
    <p class="hint">Unas 20 preguntas. Para aprobar hace falta un ${pct(EXAM_PASS)}. Puedes repetirlo: se guarda tu mejor nota, y lo que falles vuelve a tu repaso.</p>
    <div class="actions sticky">
      <a class="btn btn-ghost" href="#lang-${id}">Volver</a>
      <a class="btn" href="#examgo-${id}-${band.id}">${best ? 'Repetir el examen' : 'Empezar el examen'}</a>
    </div>`;
}

export function examRun(id, bandId) {
  const lang = LANGS[id];
  const band = lang && bandById(lang, bandId);
  if (!band) return home();
  const key = `${id}-${band.id}`;
  quiz(examQuestions(lang, band), {
    back: `#exam-${key}`, backLabel: 'Volver al examen',
    result: (right, n, marks) => {
      const score = right / n;
      const pass = score >= EXAM_PASS;
      const bySection = {};
      for (const [q, ok] of marks) {
        bySection[q.section] ||= [0, 0];
        bySection[q.section][1]++;
        if (ok) bySection[q.section][0]++;
      }
      store.setSetting(`examLast:${key}`, bySection);
      store.setSetting(`exam:${key}`, Math.max(store.getSetting(`exam:${key}`, 0), score));
      const weak = Object.entries(bySection).filter(([, [a, t]]) => a / t < 0.6).map(([s]) => s.toLowerCase());
      return {
        title: pass ? `🎓 ¡Aprobado el ${band.id}!` : 'Todavía no',
        line: `Nota: ${pct(score)} (${right} de ${n}). ${pass ? '¡Enhorabuena!' : `Para aprobar hace falta un ${pct(EXAM_PASS)}.`}${weak.length ? ` Repasa: ${weak.join(', ')}.` : ''}`,
        extra: `<ul class="exam-result">${Object.entries(bySection).map(([s, [a, t]]) => `<li class="${a / t >= 0.6 ? 'ok' : 'ko'}"><span>${s}</span><b>${a}/${t}</b></li>`).join('')}</ul>`,
        celebrate: pass,
        primary: [`#lang-${id}`, `Volver a ${lang.name.toLowerCase()}`],
        secondary: [`#exam-${key}`, 'Ver el examen'],
      };
    },
  });
}
