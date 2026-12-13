// Perfiles: quién estudia en este dispositivo. Cada perfil guarda su propio progreso y sus ajustes.
// La lógica (crear, borrar, PIN…) está en js/profiles.js; aquí solo la pantalla y el almacenamiento.
import * as store from '../store.js';
import * as P from '../profiles.js';
import { view, esc, plural, setTheme, updateNav } from '../ui.js';

const OPEN_KEY = 'idiomas-perfil-abierto';
const opened = () => { try { return sessionStorage.getItem(OPEN_KEY); } catch { return null; } };
const markOpened = (id) => { try { sessionStorage.setItem(OPEN_KEY, id); } catch { /* sin sessionStorage: se pedirá otra vez */ } };

const reg = () => P.loadRegistry(localStorage);
const save = (r) => P.saveRegistry(localStorage, r);
const readJson = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };

// ¿Hay que enseñar «¿Quién estudia hoy?» antes de nada?
export const locked = () => P.needsPicker(reg(), opened());

function yesterday() { const d = new Date(); d.setDate(d.getDate() - 1); return store.localDay(d); }
// El progreso se guarda en cada cambio, así que también el del perfil activo está al día en localStorage.
const summaryOf = (p) => P.summary(readJson(P.keysFor(p.id).progress), store.today(), yesterday());
const avatar = (p, cls = '') => `<span class="pf-avatar ${cls}" aria-hidden="true">${esc(p.avatar || '🙂')}</span>`;
const statsLine = (s) => `🔥 ${s.streak} · ⭐ ${s.xp} · ${plural(s.words, 'palabra', 'palabras')}`;
const avatarPicker = (name, current) => `<fieldset class="pf-avatars"><legend>Avatar</legend>
  ${P.AVATARS.map((a) => `<label><input type="radio" name="${name}" value="${a}" ${a === current ? 'checked' : ''}><span>${a}</span></label>`).join('')}
</fieldset>`;
const pinField = (label, attrs = '') => `<label>${label}
  <input type="password" inputmode="numeric" pattern="\\d{4}" maxlength="4" autocomplete="off" ${attrs}></label>`;

// Cambia de perfil: la app carga el progreso al arrancar, así que se recarga.
function switchTo(id) {
  const r = P.setActive(reg(), id);
  if (r.error) return r.error;
  save(r.reg);
  markOpened(id);
  if (id === store.profileId) { location.hash = '#inicio'; return null; }
  location.replace(`${location.pathname}${location.search}#inicio`);
  location.reload();
  return null;
}

// Pide el PIN si el perfil lo tiene; si no, entra directamente.
function askPin(box, p, onOk) {
  if (!p.pin) return onOk();
  box.innerHTML = `<form class="pf-pin" data-pin-form>
    ${pinField(`PIN de ${esc(p.name)}`, 'data-pin required autofocus')}
    <button class="btn btn-small">Entrar</button>
    <p class="pf-msg is-ko" aria-live="polite"></p></form>`;
  const form = box.querySelector('form');
  form.querySelector('[data-pin]').focus();
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (P.checkPin(p, form.querySelector('[data-pin]').value)) return onOk();
    form.querySelector('.pf-msg').textContent = 'PIN incorrecto.';
    form.querySelector('[data-pin]').select();
  });
}

// ---------- «¿Quién estudia hoy?» al abrir la app ----------
export function pickerPage(done) {
  setTheme(null);
  updateNav(null);
  const r = reg();
  view.innerHTML = `
    <header class="top pf-pick-head"><h1>¿Quién estudia hoy?</h1></header>
    <ul class="pf-pick">${r.list.map((p) => `<li><button class="pf-pick-btn" data-id="${esc(p.id)}">
      ${avatar(p, 'pf-avatar-lg')}<b>${esc(p.name)}</b>${p.pin ? '<span class="muted">🔒 con PIN</span>' : ''}
    </button></li>`).join('')}</ul>
    <div class="pf-pin-box" aria-live="polite"></div>`;
  const box = view.querySelector('.pf-pin-box');
  view.querySelectorAll('[data-id]').forEach((b) => b.addEventListener('click', () => {
    const p = r.list.find((x) => x.id === b.dataset.id);
    view.querySelectorAll('[data-id]').forEach((x) => x.toggleAttribute('aria-pressed', x === b));
    askPin(box, p, () => {
      if (p.id === store.profileId) { markOpened(p.id); done(); } else switchTo(p.id);
    });
  }));
}

// ---------- gestión de perfiles ----------
export function profilePage() {
  setTheme(null);
  updateNav('perfil');
  const r = reg();
  const me = r.list.find((p) => p.id === store.profileId) || r.list[0];
  const others = r.list.filter((p) => p.id !== me.id);
  const mine = summaryOf(me);
  view.innerHTML = `
    <header class="top"><h1>Perfil</h1></header>
    <section class="pf-card pf-me">
      ${avatar(me, 'pf-avatar-lg')}
      <div><h2>${esc(me.name)}</h2><p class="muted">${statsLine(mine)}</p>${me.pin ? '<p class="muted">🔒 Protegido con PIN</p>' : ''}</div>
    </section>
    <a class="settings-link" href="#ajustes"><span>⚙️ Ajustes</span><span class="muted">Tema (claro, oscuro…), instalar la app, voz, metas y recordatorio</span></a>
    <details class="pf-card pf-edit">
      <summary>Editar mi perfil</summary>
      <form data-edit>
        <label>Nombre <input name="name" value="${esc(me.name)}" maxlength="${P.NAME_MAX}" required></label>
        ${avatarPicker('avatar', me.avatar)}
        ${pinField(me.pin ? 'Nuevo PIN (déjalo vacío para no cambiarlo)' : 'PIN de 4 cifras (opcional)', 'name="pin"')}
        ${me.pin ? '<label class="switch"><input type="checkbox" name="nopin"> Quitar el PIN</label>' : ''}
        <button class="btn btn-small">Guardar</button>
        <p class="pf-msg" aria-live="polite"></p>
      </form>
    </details>
    <h2 class="pf-h">${others.length ? 'Otros perfiles en este dispositivo' : 'Nadie más estudia aquí todavía'}</h2>
    ${others.length ? `<ul class="pf-list">${others.map((p) => `<li class="pf-card" data-row="${esc(p.id)}">
      ${avatar(p)}
      <div class="pf-info"><b>${esc(p.name)}</b>${p.pin ? ' 🔒' : ''}<span class="muted">${statsLine(summaryOf(p))}</span></div>
      <div class="pf-actions">
        <button class="btn btn-small" data-use="${esc(p.id)}">Cambiar</button>
        <button class="link danger" data-del="${esc(p.id)}">Borrar</button>
      </div>
      <div class="pf-pin-box"></div>
    </li>`).join('')}</ul>` : ''}
    ${r.list.length < P.MAX_PROFILES ? `<details class="pf-card pf-new" ${others.length ? '' : 'open'}>
      <summary>➕ Añadir perfil</summary>
      <form data-new>
        <label>Nombre <input name="name" maxlength="${P.NAME_MAX}" required autocomplete="off"></label>
        ${avatarPicker('navatar', P.AVATARS[r.list.length % P.AVATARS.length])}
        ${pinField('PIN de 4 cifras (opcional)', 'name="pin"')}
        <details class="pf-import"><summary>Traer el progreso de otro dispositivo</summary>
          <p class="muted">En el otro dispositivo: Progreso, Copia de seguridad, Copiar código. Pégalo aquí.</p>
          <textarea name="code" rows="3" placeholder="TRIO1:…"></textarea>
        </details>
        <button class="btn btn-small">Crear y empezar</button>
        <p class="pf-msg" aria-live="polite"></p>
      </form>
    </details>` : `<p class="muted">Has llegado al máximo de ${P.MAX_PROFILES} perfiles.</p>`}
    <p class="muted pf-note">Cada perfil guarda su propio progreso (racha, XP, palabras, repasos, exámenes y ajustes) en este dispositivo.
    Para llevarlo a otro, usa la copia de seguridad en <a href="#progress">Progreso</a>.
    El PIN solo evita entrar por error: no cifra los datos.</p>`;

  // Editar el perfil actual.
  const edit = view.querySelector('[data-edit]');
  edit.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(edit);
    const pin = f.get('nopin') ? '' : f.get('pin') || undefined;
    const res = P.updateProfile(reg(), me.id, { name: f.get('name'), avatar: f.get('avatar'), pin });
    const msg = edit.querySelector('.pf-msg');
    if (res.error) { msg.textContent = res.error; msg.className = 'pf-msg is-ko'; return; }
    save(res.reg);
    profilePage();
  });

  // Cambiar a otro perfil (con PIN si lo tiene) y borrar (dos pulsaciones, sin diálogos del navegador).
  view.querySelectorAll('[data-use]').forEach((b) => b.addEventListener('click', () => {
    const p = r.list.find((x) => x.id === b.dataset.use);
    askPin(b.closest('li').querySelector('.pf-pin-box'), p, () => switchTo(p.id));
  }));
  view.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
    const p = r.list.find((x) => x.id === b.dataset.del);
    if (!b.dataset.armed) {
      b.dataset.armed = '1';
      b.textContent = `Pulsa otra vez para borrar a ${p.name} y todo su progreso`;
      return;
    }
    const res = P.deleteProfile(reg(), p.id);
    if (res.error) { b.textContent = res.error; return; }
    for (const k of res.removeKeys) try { localStorage.removeItem(k); } catch { /* nada */ }
    save(res.reg);
    profilePage();
  }));

  // Crear un perfil nuevo (opcionalmente con el progreso de una copia) y entrar en él.
  const form = view.querySelector('[data-new]');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const msg = form.querySelector('.pf-msg');
    const fail = (t) => { msg.textContent = t; msg.className = 'pf-msg is-ko'; };
    const code = String(f.get('code') || '').trim();
    const copy = code ? store.parseCode(code) : null;
    if (copy?.error) return fail(copy.error);
    const res = P.createProfile(reg(), { name: f.get('name'), avatar: f.get('navatar'), pin: f.get('pin') || '' });
    if (res.error) return fail(res.error);
    if (copy) {
      const k = P.keysFor(res.id);
      try {
        localStorage.setItem(k.progress, JSON.stringify(copy.data.progress));
        if (copy.data.settings) localStorage.setItem(k.settings, JSON.stringify(copy.data.settings));
      } catch { return fail('No hay espacio para guardar la copia en este dispositivo.'); }
    }
    save(res.reg);
    switchTo(res.id);
  });
  // Si la copia trae nombre y avatar, se proponen.
  form?.querySelector('[name=code]').addEventListener('change', (e) => {
    const prof = store.parseCode(e.target.value).data?.profile;
    const name = form.querySelector('[name=name]');
    if (prof?.name && !name.value) name.value = prof.name;
    const av = prof?.avatar && form.querySelector(`[name=navatar][value="${CSS.escape(prof.avatar)}"]`);
    if (av) av.checked = true;
  });
}
