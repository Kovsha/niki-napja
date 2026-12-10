(() => {
'use strict';
const D = window.APPDATA;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const r0 = n => Math.round(+n || 0), r1 = n => Math.round((+n || 0) * 10) / 10;
const fmt = n => r0(n).toLocaleString('hu-HU'), fmt1 = n => r1(n).toLocaleString('hu-HU');
const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const keyOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const todayKey = () => keyOf(new Date());
const addDays = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return keyOf(d); };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pick = a => a[Math.floor(Math.random() * a.length)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- icons ---------- */
const ICON = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  bowl: '<path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7c0-1.5 1-2 1-3.5M12 7c0-1.5 1-2 1-3.5M16 7c0-1.5 1-2 1-3.5"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  apple: '<path d="M12 7c-2-1.5-6-1-6 4 0 4 3 9 6 7 3 2 6-3 6-7 0-5-4-5.5-6-4z"/><path d="M12 7c0-2 1-3.5 3-4"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  flame: '<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 0 2 1 3 2 3 0-3-1-5.5.5-8z"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  dumbbell: '<path d="M6 8v8M3.5 10v4M18 8v8M20.5 10v4M6 12h12"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 9v6M10 9v6M13 9v6M17 9v6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  scale: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 10a3 3 0 0 1 6 0M12 10l1.5-1.5"/>',
  book: '<path d="M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4z"/><path d="M5 16a4 4 0 0 1 4-4h10"/>',
  bolt: '<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>',
  left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>', down: '<path d="M5 9l7 7 7-7"/>',
  play: '<path d="M7 4l13 8-13 8z"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  camera: '<path d="M4 8.5h3.2L9 6h6l1.8 2.5H20V19H4z"/><circle cx="12" cy="13.2" r="3.4"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0"/>',
  paw: '<circle cx="6.5" cy="10.5" r="1.7"/><circle cx="10" cy="6.5" r="1.7"/><circle cx="14" cy="6.5" r="1.7"/><circle cx="17.5" cy="10.5" r="1.7"/><path d="M12 12.5c-2.8 0-5 3.2-5 5.2 0 1.5 1.1 2.3 2.4 2.3 1.1 0 1.6-.6 2.6-.6s1.5.6 2.6.6c1.3 0 2.4-.8 2.4-2.3 0-2-2.2-5.2-5-5.2z"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-3.8 4-5.5 7.5-5.5s6.3 1.7 7.5 5.5"/>',
  share: '<path d="M12 15V4M8 8l4-4 4 4M5 12v7h14v-7"/>',
  litter: '<path d="M3 13h18l-2 7H5z"/><path d="M7 13c0-2 1-3 2.5-3M12 13c0-2.5 1.5-4 3.5-4"/><path d="M16 4l-3 6"/>',
  list: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="M3.5 6l1.2 1.2L7 5M3.5 12l1.2 1.2L7 11M3.5 18l1.2 1.2L7 17"/>',
  cart: '<path d="M3 4h2l2.2 10.5a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6.2"/><circle cx="9.5" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
  broom: '<path d="M15 3l-4.2 8.6"/><path d="M7.2 10.2l7 3.4-1.9 7.4c-3.4-.4-7.2-2.7-8.8-5.8z"/><path d="M8.6 17.6l1.2-2.2M6 15.6l1.6-1.6"/>',
  gift: '<rect x="3.5" y="8" width="17" height="5" rx="1"/><path d="M5 13v7h14v-7M12 8v12M12 8c-1-3-5-4.5-5.5-2S10 8 12 8zM12 8c1-3 5-4.5 5.5-2S14 8 12 8z"/>',
  carrot: '<path d="M5 19c3-1 8-4.5 10.5-8a2.6 2.6 0 0 0-3.6-3.6C8.5 10 6 16 5 19z"/><path d="M14.5 8.8c1-2 3-3 5.2-2.8M14.6 8.6c1.7-1.4 2.5-3.4 2.2-5.6"/><path d="M8.5 14.5l1.5 1.2M10.6 11.4l1.4 1.1"/>',
  wheel: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6L6 18"/><circle cx="12" cy="12" r="2" fill="currentColor"/>',
  chat: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-4 3.5V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M12 13.2s-2.6-1.5-2.6-3c0-1.4 1.9-1.8 2.6-.6.7-1.2 2.6-.8 2.6.6 0 1.5-2.6 3-2.6 3z"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5v.7M12 17h.01"/>',
  game: '<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4M15.5 11.5h.01M18 13.5h.01"/>',
  compare: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M12 3v18"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
};
const PLUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>', MINUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14"/></svg>';
const ic = (n, a = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${a}>${ICON[n]}</svg>`;
const MEALS = [['reggeli', 'Reggeli', 'sun', '#c99a5c'], ['ebed', 'Ebéd', 'bowl', '#5f8f77'], ['vacsora', 'Vacsora', 'moon', '#6f93c7'], ['nasi', 'Nasi', 'apple', '#9b3553']];
const mealName = id => (MEALS.find(m => m[0] === id) || MEALS[0])[1];
const GCOL = { 'Láb': '#c97b63', 'Popsi': '#9b3553', 'Has, core': '#c99a5c', 'Hát': '#5f8f77', 'Mell': '#6f93c7', 'Váll': '#8c6b9e', 'Kar': '#6f93c7', 'Teljes test': '#b0476a' };
const EX = Object.fromEntries(D.exercises.map(e => [e.id, e]));

/* ---------- state ---------- */
const KEY = 'niki-app:v1';
const DEF = { name: 'Niki', sex: 'f', age: 28, h: 165, w: 62, targetW: 58, act: 1.375, goal: -300, sp: 30, sc: 40, sf: 30, water: 2000, kcalOverride: 0, addBurn: true, onboarded: false };
function loadState() {
  let s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  s = s && typeof s === 'object' ? s : {};
  return { profile: Object.assign({}, DEF, s.profile), days: s.days || {}, weights: s.weights || [], sessions: s.sessions || [], custom: s.custom || [], products: s.products || {}, recent: s.recent || [], favs: s.favs || [], active: s.active || null, inbox: s.inbox || [], pushAsked: !!s.pushAsked, eggs: s.eggs || {}, wsum: !!s.wsum, games: s.games || {}, wheel: s.wheel || null, home: Object.assign({ me: 'n' }, s.home) };
}
let S = loadState();
let saveT;
function save(now) {
  clearTimeout(saveT);
  const w = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Nem sikerült menteni, betelt a tárhely?'); } };
  if (now) w(); else saveT = setTimeout(w, 120);
  if (S.wsum) pushSum();
}
addEventListener('pagehide', () => save(true));
document.addEventListener('visibilitychange', () => { if (document.hidden) save(true); });
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}

let sel = todayKey();
const EMPTY = () => ({ entries: [], water: 0, burn: [] });
const day = (k = sel) => S.days[k] || (S.days[k] = EMPTY());
const peek = k => S.days[k] || EMPTY();
const sum = list => list.reduce((a, e) => ({ kcal: a.kcal + e.kcal, p: a.p + e.p, c: a.c + e.c, f: a.f + e.f }), { kcal: 0, p: 0, c: 0, f: 0 });
function targets(k = sel) {
  const p = S.profile, bmr = 10 * p.w + 6.25 * p.h - 5 * p.age + (p.sex === 'm' ? 5 : -161), tdee = bmr * p.act;
  const goal = p.kcalOverride > 0 ? +p.kcalOverride : Math.max(1200, Math.round((tdee + +p.goal) / 10) * 10);
  const burned = peek(k).burn.reduce((a, b) => a + b.kcal, 0), budget = goal + (p.addBurn ? burned : 0);
  return { bmr, tdee, goal, burned, budget, p: budget * p.sp / 400, c: budget * p.sc / 400, f: budget * p.sf / 900 };
}
const say = a => pick(a).replaceAll('{n}', S.profile.name);
const defMeal = () => { const h = new Date().getHours(); return h < 10 ? 'reggeli' : h < 15 ? 'ebed' : h < 21 ? 'vacsora' : 'nasi'; };

/* ---------- mascot ---------- */
let mId = 0;
function mascot(mood = 'happy', extra = '') {
  const g = 'pg' + (++mId), ink = '#3c1628';
  const eyes = {
    happy: `<ellipse cx="39" cy="54" rx="3.6" ry="4.6" fill="${ink}"/><ellipse cx="61" cy="54" rx="3.6" ry="4.6" fill="${ink}"/><circle cx="40.2" cy="52.4" r="1.3" fill="#fff"/><circle cx="62.2" cy="52.4" r="1.3" fill="#fff"/>`,
    wow: `<circle cx="39" cy="53" r="5.5" fill="${ink}"/><circle cx="61" cy="53" r="5.5" fill="${ink}"/><circle cx="41" cy="51" r="2" fill="#fff"/><circle cx="63" cy="51" r="2" fill="#fff"/>`,
    sleepy: `<path d="M34 55q5 4 10 0M56 55q5 4 10 0" stroke="${ink}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
    wink: `<ellipse cx="39" cy="54" rx="3.6" ry="4.6" fill="${ink}"/><path d="M56 55q5-4 10 0" stroke="${ink}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
  }[mood === 'thirsty' ? 'happy' : mood];
  const mouth = {
    happy: `<path d="M43 63q7 7 14 0" stroke="${ink}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
    wow: `<ellipse cx="50" cy="66" rx="4.5" ry="5.5" fill="${ink}"/><ellipse cx="50" cy="68" rx="2.6" ry="2" fill="#ff7f86"/>`,
    sleepy: `<path d="M46 65h8" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/><text x="72" y="34" font-size="12" font-weight="800" fill="#fff" font-family="sans-serif">z</text><text x="80" y="24" font-size="9" font-weight="800" fill="#fff" font-family="sans-serif">z</text>`,
    wink: `<path d="M43 63q7 8 14 0z" fill="${ink}"/>`,
    thirsty: `<ellipse cx="50" cy="66" rx="3.5" ry="3" fill="${ink}"/><path d="M76 44q4 6 0 9q-4-3 0-9z" fill="#6f93c7"/>`,
  }[mood];
  // Nyuszi: soft cream bunny with long ears
  return `<svg class="mascot" viewBox="0 0 100 100" role="img" aria-label="Nyuszi, a kabala" ${extra}><defs><radialGradient id="${g}" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#fffaf6"/><stop offset=".6" stop-color="#f6e4de"/><stop offset="1" stop-color="#e6c3bd"/></radialGradient></defs>
  <g transform="rotate(-13 37 30)"><ellipse cx="37" cy="22" rx="9" ry="21" fill="url(#${g})"/><ellipse cx="37" cy="23" rx="4.4" ry="15" fill="#f4a9b8" opacity=".75"/></g>
  <g transform="rotate(13 63 30)"><ellipse cx="63" cy="22" rx="9" ry="21" fill="url(#${g})"/><ellipse cx="63" cy="23" rx="4.4" ry="15" fill="#f4a9b8" opacity=".75"/></g>
  <ellipse cx="50" cy="61" rx="33" ry="30" fill="url(#${g})"/>
  <ellipse cx="31" cy="64" rx="5.5" ry="3.6" fill="#ff5f8a" opacity=".35"/><ellipse cx="69" cy="64" rx="5.5" ry="3.6" fill="#ff5f8a" opacity=".35"/>
  <path d="M47.4 58.6h5.2q.6 0 .2.6l-2.2 2.4q-.6.6-1.2 0l-2.2-2.4q-.4-.6 .2-.6z" fill="#e27f95"/>${eyes}${mouth}${new Date().getMonth() === 11 ? '<path d="M33 38Q44 12 72 15q4 1 2 4-7 2-8 19z" fill="#c8323f"/><path d="M60 20q8-3 12-1" stroke="#e05a66" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="30" y="34" width="40" height="8" rx="4" fill="#fffaf6"/><circle cx="74" cy="17" r="5" fill="#fffaf6"/>' : ''}</svg>`;
}
function moodNow() {
  const h = new Date().getHours(), t = targets(), d = peek(sel), s = sum(d.entries);
  if (h >= 23 || h < 5) return 'sleepy';
  if (s.kcal > t.budget) return 'wink';
  if (s.kcal > t.budget * 0.9) return 'wow';
  if (h >= 14 && d.water < S.profile.water * 0.4 && sel === todayKey()) return 'thirsty';
  return 'happy';
}

/* ---------- toast & confetti ---------- */
let tT;
function toast(msg, btn, fn) {
  const t = $('#toast'), b = $('#tBtn');
  $('#tMsg').textContent = msg; b.textContent = btn || ''; b.style.display = btn ? '' : 'none';
  b.onclick = () => { if (fn) fn(); t.classList.remove('on'); };
  t.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('on'), btn ? 5000 : 3200);
}
function confetti(hearts) {
  if (reduced) return;
  const c = $('#confetti'), x = c.getContext('2d'), dpr = devicePixelRatio || 1;
  c.width = innerWidth * dpr; c.height = innerHeight * dpr; x.scale(dpr, dpr);
  const cols = ['#9b3553', '#c97b63', '#c99a5c', '#5f8f77', '#6f93c7', '#f2d6d3'];
  const P = Array.from({ length: 140 }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 80, y: innerHeight * .35, vx: (Math.random() - .5) * 13, vy: -Math.random() * 13 - 4, r: Math.random() * 6 + 4, a: Math.random() * 6, va: (Math.random() - .5) * .3, c: pick(hearts ? ['#9b3553', '#d07a93', '#f2a5b8', '#e05a66', '#f2d6d3'] : cols), h: hearts || Math.random() < .3 }));
  const t0 = performance.now();
  (function f(t) {
    x.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of P) {
      p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va;
      x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c;
      if (p.h) { x.beginPath(); x.arc(-p.r / 4, 0, p.r / 3, 0, 7); x.arc(p.r / 4, 0, p.r / 3, 0, 7); x.moveTo(-p.r / 1.6, p.r / 8); x.lineTo(0, p.r / 1.4); x.lineTo(p.r / 1.6, p.r / 8); x.fill(); }
      else x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
      x.restore();
    }
    if (t - t0 < 2600) requestAnimationFrame(f); else x.clearRect(0, 0, innerWidth, innerHeight);
  })(t0);
}
let actx = null;
function beep() {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    [0, .18, .36].forEach((d, i) => { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = i === 2 ? 1046 : 784; o.connect(g); g.connect(actx.destination); const t = actx.currentTime + d; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.25, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .16); o.start(t); o.stop(t + .17); });
  } catch (e) {}
  try { navigator.vibrate && navigator.vibrate([120, 60, 120]); } catch (e) {}
}

/* ---------- router ---------- */
const VIEWS = { naplo: () => renderJournal(), ma: () => renderToday(), edzes: () => renderTrain(), haladas: () => renderProgress(), en: () => renderMe(), otthon: () => renderHome() };
const meBtn = () => `<a class="mebtn" href="#en" aria-label="Profil és beállítások">${ic('user')}</a>`;
let cur = 'ma';
function route() {
  let v = location.hash.slice(1); if (!VIEWS[v]) v = 'ma';
  const changed = v !== cur; cur = v;
  $$('.tab').forEach(t => t.classList.toggle('on', t.dataset.tab === v));
  VIEWS[v](); if (changed) scrollTo(0, 0);
}
const refresh = () => VIEWS[cur]();
addEventListener('hashchange', route);

/* ---------- TODAY ---------- */
let lastFrac = 0, lastNum = null;
function animNum(el, from, to) {
  if (!el) return;
  if (reduced || from == null || from === to) { el.textContent = fmt(to); return; }
  const t0 = performance.now();
  (function f(t) { const k = Math.min(1, (t - t0) / 650), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(from + (to - from) * e); if (k < 1) requestAnimationFrame(f); })(t0);
}
function greeting() {
  const h = new Date().getHours();
  if (sel !== todayKey()) return parseKey(sel).toLocaleDateString('hu-HU', { weekday: 'long', month: 'long', day: 'numeric' });
  return h < 5 ? say(D.msg.night) : h < 10 ? say(D.msg.morning) : h < 18 ? say(D.msg.day) : h < 23 ? say(D.msg.evening) : say(D.msg.night);
}
function miniRing(frac, on) {
  const C = 2 * Math.PI * 11;
  return `<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="11" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="3"/><circle cx="15" cy="15" r="11" fill="none" stroke="${on ? '#e8c79a' : 'rgba(255,255,255,.85)'}" stroke-width="3" stroke-linecap="round" stroke-dasharray="${Math.min(1, frac) * C} 99" transform="rotate(-90 15 15)"/></svg>`;
}
function recommend(t, s, d) {
  const left = t.budget - s.kcal, h = new Date().getHours(), isToday = sel === todayKey();
  const foods = D.foods, find = n => foods.find(f => f.name === n);
  if (!d.entries.length && isToday && h < 11) { const i = Math.random() < .5 ? 0 : 1; return { text: `Kezdjük egy finom reggelivel? Ajánlom: <b>${esc(D.recipes[i].name)}</b>, ${fmt(D.recipes[i].kcal)} kcal, ${D.recipes[i].p} g fehérje.`, a: 'recipe', v: i, btn: 'Megnézem' }; }
  if (left < 0) return { text: esc(say(D.msg.over)), a: null };
  const needP = t.p - s.p;
  if (needP > 25 && left > 120) {
    const cand = ['Skyr', 'Görög joghurt (2%)', 'Túró (félzsíros)', 'Cottage cheese', 'Tonhalkonzerv (sós lé)', 'Csirkemell (sütve)', 'Fehérjepor', 'Tojás'].map(find).filter(Boolean)
      .map(f => { const g = f.u || 150; return { f, g, kcal: f.kcal * g / 100, p: f.p * g / 100 }; }).filter(x => x.kcal <= left).sort((a, b) => b.p / b.kcal - a.p / a.kcal);
    const c = cand[Math.floor(Math.random() * Math.min(3, cand.length))];
    if (c) return { text: `Még <b>${r0(needP)} g fehérje</b> hiányzik a mai célból. Mit szólnál ehhez: <b>${esc(c.f.name)}</b> (${c.g} g · ${fmt(c.kcal)} kcal · ${fmt1(c.p)} g fehérje)?`, a: 'food', v: c.f.name, btn: 'Hozzáadom' };
  }
  if (left < 220 && left >= 40) {
    const fr = ['Alma', 'Mandarin', 'Kiwi', 'Eper', 'Görögdinnye', 'Uborka'].map(find).filter(Boolean).filter(f => f.kcal * (f.u || 150) / 100 <= left);
    const f = pick(fr.length ? fr : [find('Uborka')]);
    return { text: `Szinte célban vagy! Még belefér egy kis <b>${esc(f.name.toLowerCase())}</b>, könnyű és édes, mint te.`, a: 'food', v: f.name, btn: 'Hozzáadom' };
  }
  if (isToday && d.water < S.profile.water / 2 && h >= 12) return { text: `${esc(say(D.msg.water))} Ma még csak ${fmt1(d.water / 1000)} liter fogyott.`, a: 'water', btn: '+1 pohár' };
  return { text: esc(pick(D.msg.jokes)), a: 'joke', btn: 'Még egyet!' };
}
function renderToday() {
  const t = targets(), d = peek(sel), s = sum(d.entries), left = t.budget - s.kcal, today = todayKey();
  const base = parseKey(sel), dow = (base.getDay() + 6) % 7, mon = addDays(sel, -dow);
  const wk = Array.from({ length: 7 }, (_, i) => addDays(mon, i));
  const C = 2 * Math.PI * 86, frac = Math.min(1, s.kcal / t.budget), over = Math.max(0, Math.min(1, (s.kcal - t.budget) / t.budget));
  const rec = recommend(t, s, d);
  $('#view').innerHTML = `
  <section class="hero">${new Date().getMonth() === 11 && !reduced ? '<div class="snow" aria-hidden="true"></div>' : ''}
    <div class="hello"><button data-a="poke" aria-label="Nyuszi">${mascot(moodNow(), 'id="masc"')}</button>
      <div style="flex:1"><p class="hi">${esc(greeting())}</p><p class="bubble" id="bubble">${sel === today ? esc(bubbleText()) : `<button data-a="goToday" style="color:#fff;font-weight:800">Vissza a mai naphoz →</button>`}</p></div>${meBtn()}</div>
    <div class="week"><button data-a="wk" data-v="-7" aria-label="Előző hét" style="color:#fff;width:22px">${ic('left', 'width="18"')}</button>
      ${wk.map(k => { const dd = parseKey(k), ss = sum(peek(k).entries); return `<button class="wd ${k === sel ? 'on' : ''}" data-a="day" data-k="${k}" ${k > today ? 'style="opacity:.5"' : ''}><span>${['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'][(dd.getDay() + 6) % 7]}</span>${miniRing(ss.kcal / targets(k).budget, k === sel)}<span>${dd.getDate()}</span></button>`; }).join('')}
      <button data-a="wk" data-v="7" aria-label="Következő hét" style="color:#fff;width:22px">${ic('right', 'width="18"')}</button></div>
    <div class="ringrow">
      <div class="side"><b>${fmt(s.kcal)}</b><span>evett</span></div>
      <div class="ring"><svg viewBox="0 0 200 200"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8c79a"/><stop offset="1" stop-color="#f6e1dc"/></linearGradient></defs>
        <circle cx="100" cy="100" r="86" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="15"/>
        <circle id="arc" cx="100" cy="100" r="86" fill="none" stroke="url(#rg)" stroke-width="15" stroke-linecap="round" stroke-dasharray="${lastFrac * C} 999" style="transition:stroke-dasharray .9s cubic-bezier(.2,.8,.2,1)"/>
        ${over ? `<circle cx="100" cy="100" r="86" fill="none" stroke="#d98a7a" stroke-width="15" stroke-linecap="round" stroke-dasharray="${over * C} 999"/>` : ''}</svg>
        <div class="mid"><span class="num" id="num">${fmt(lastNum ?? Math.abs(left))}</span><span class="lab">${left < 0 ? 'kcal-lal több' : 'kcal maradt'}</span></div></div>
      <div class="side"><b>${fmt(t.burned)}</b><span>égetett</span></div></div>
    <div class="macros">${[['Fehérje', 'p'], ['Szénhidrát', 'c'], ['Zsír', 'f']].map(([n, k]) => `<div class="mac"><span>${n}</span><div class="mbar"><i style="width:${Math.min(100, s[k] / t[k] * 100)}%"></i></div><small>${r0(s[k])} / ${r0(t[k])} g</small></div>`).join('')}</div>
  </section>
  <div class="pad">
    ${notesCard()}${inboxCard()}${dailyCard(d)}${pushPrompt()}${homeCard()}
    <div class="card reco">${mascot(rec.a === 'water' ? 'thirsty' : 'wink')}<div style="flex:1"><p id="recoT">${rec.text}</p>${rec.btn ? `<button class="link" data-a="reco" data-t="${rec.a}" data-v="${esc(rec.v ?? '')}" style="margin-top:6px;font-size:14px">${rec.btn} →</button>` : ''}</div></div>
    ${MEALS.map(([id, n, icon, col]) => { const es = d.entries.filter(e => e.meal === id), ms = sum(es); return `
    <div class="card"><div class="ch"><span class="mi" style="background:${col}22;color:${col}">${ic(icon)}</span><h2>${n}</h2><span class="k">${fmt(ms.kcal)} kcal</span><button class="plus" data-a="food" data-m="${id}" aria-label="${n}: étel hozzáadása">${PLUS}</button></div>
      ${es.length ? `<ul class="items">${es.map(e => `<li>${thumb(e)}<button class="nm" data-a="editE" data-id="${e.id}">${esc(e.name)}<small>${e.food && e.food.recipe ? fmt1(e.g / 100) + ' adag' : fmt(e.g) + ' g'}${e.brand ? ' · ' + esc(e.brand) : ''} · F ${r0(e.p)} · Sz ${r0(e.c)} · Zs ${r0(e.f)}</small></button><span class="kc">${fmt(e.kcal)}</span></li>`).join('')}</ul>` : `<p class="empty">${id === 'nasi' ? 'Egy kis nasi belefér? A boldogság is számít.' : 'Még üres, koppints a + gombra.'}</p>`}</div>`; }).join('')}
    <div class="card"><div class="ch"><span class="mi" style="background:#6f93c722;color:#6f93c7">${ic('drop')}</span><h2>Víz</h2><span class="k">${fmt1(d.water / 1000)} / ${fmt1(S.profile.water / 1000)} l</span></div>
      <div class="glasses">${Array.from({ length: Math.max(8, Math.ceil(S.profile.water / 250)) }, (_, i) => `<button class="glass ${i < Math.round(d.water / 250) ? 'on' : ''}" data-a="glass" data-i="${i}" aria-label="${(i + 1) * 2.5} dl"><i></i></button>`).join('')}</div>
      <p class="note" style="margin:8px 0 0">Koppints egy pohárra, 2,5 dl-enként számol.</p></div>
    <div class="card"><div class="ch"><span class="mi" style="background:#c97b6322;color:#c97b63">${ic('flame')}</span><h2>Mozgás</h2><span class="k">${fmt(t.burned)} kcal</span><button class="plus" data-a="activity" aria-label="Mozgás hozzáadása">${PLUS}</button></div>
      ${d.burn.length ? `<ul class="items">${d.burn.map(b => `<li><span class="thumb" style="color:var(--coral)">${ic(b.session ? 'dumbbell' : 'flame', 'width="20"')}</span><span class="nm" style="padding-top:8px">${esc(b.name)}<small>${fmt(b.min)} perc</small></span><span class="kc">${fmt(b.kcal)}</span><button class="x" data-a="delBurn" data-id="${b.id}" aria-label="Törlés">×</button></li>`).join('')}</ul>` : `<p class="empty">Séta, edzés, tánc a konyhában, minden számít.</p>`}
      ${S.profile.addBurn ? '' : '<p class="note">Az égetett kalória most nem növeli a napi keretet (Én → beállítások).</p>'}</div>
    <div><p class="sec" style="padding-left:4px">Ötletek mára</p><div class="scroller">${D.recipes.map((r, i) => `<button class="rcard" data-a="recipe" data-i="${i}" style="background:linear-gradient(150deg,${['#5a1830', '#8a4a37', '#36604c', '#8a683d', '#41587f'][i % 5]},${['#8a2c4b', '#b06a52', '#55826b', '#b08a58', '#5f7aa6'][i % 5]})"><small>${esc(r.tag)} · ${esc(r.time)}</small><h3>${esc(r.name)}</h3><small>${fmt(r.kcal)} kcal · ${r.p} g fehérje</small></button>`).join('')}</div></div>
  </div>`;
  if (sel === today) { const sp = specialDay(today); if (sp && !S.eggs['sd' + today]) { S.eggs['sd' + today] = 1; save(); setTimeout(() => confetti(true), 500); } }
  requestAnimationFrame(() => { const a = $('#arc'); if (!a) return; a.setAttribute('stroke-dasharray', `${frac * C} 999`); animNum($('#num'), lastNum, Math.abs(left)); lastFrac = frac; lastNum = Math.abs(left); });
}
/* ---------- daily note, mood, inbox ---------- */
function dailyMsg(k) { const n = Math.floor(parseKey(k).getTime() / 864e5), L = D.msg.daily || D.msg.cheers; return L[((n * 37) % L.length + L.length) % L.length]; }
function easterKey(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), x = h + l - 7 * m + 114;
  return keyOf(new Date(y, Math.floor(x / 31) - 1, (x % 31) + 1, 12));
}
const DATES0 = { anniv: '2023-12-18', engage: '2026-04-18', bday: '2001-02-18', pbday: '2000-07-31' };
const dateOf = k => ((H.dates || {})[k] || DATES0[k] || '');
const togetherDays = (k = todayKey()) => { const a = dateOf('anniv'); return a.length === 10 && k >= a ? Math.round((parseKey(k) - parseKey(a)) / 864e5) : 0; };
function upcoming(k = todayKey()) {
  const me = meK(), L = [['anniv', 'az évfordulótokig'], ['engage', 'az eljegyzésetek évfordulójáig'], me === 'p' ? ['bday', `${who('n')} {a}szülinapjáig`] : ['pbday', `${who('p')} {a}szülinapjáig`]], y = +k.slice(0, 4), out = [];
  for (const [id, txt] of L) { const md = dateOf(id).slice(-5); if (!md) continue; let t = `${y}-${md}`; if (t < k) t = `${y + 1}-${md}`; const n = Math.round((parseKey(t) - parseKey(k)) / 864e5); const fy = dateOf(id).length === 10 ? +t.slice(0, 4) - +dateOf(id).slice(0, 4) : 0; if (n > 0 && n <= 10) out.push({ id, n, txt: txt.replace('{a}', fy ? fy + '. ' : '') }); }
  return out.sort((a, b) => a.n - b.n);
}
function specialDay(k = todayKey()) {
  const M = D.msg.special; if (!M) return null;
  const md = k.slice(5), y = +k.slice(0, 4), sub = s => s.replaceAll('{n}', S.profile.name).replaceAll('{p}', who('p'));
  const an = dateOf('anniv'), bd = dateOf('bday'), pb = dateOf('pbday');
  const age = v => v.length === 10 ? y - +v.slice(0, 4) : '';
  if (bd && bd.slice(-5) === md) return { id: 'bday', text: sub((age(bd) ? M.bdayA || M.bday : M.bday).replace('{a}', age(bd))) };
  if (pb && pb.slice(-5) === md && M.pbday) return { id: 'pbday', text: sub((age(pb) ? M.pbdayA || M.pbday : M.pbday).replace('{a}', age(pb))) };
  if (an && an.slice(-5) === md && (an.length < 10 || k > an)) return { id: 'anniv', text: sub(an.length === 10 ? M.anniv.replace('{y}', y - +an.slice(0, 4)) : M.annivNoY || M.anniv) };
  const en = dateOf('engage'); if (en && en.slice(-5) === md && k > en && M.engage) return { id: 'engage', text: sub(M.engage.replace('{y}', y - +en.slice(0, 4))) };
  { const n = togetherDays(k); if (n > 0 && n % 100 === 0) return { id: 'd' + n, text: sub(M.annivDays.replace('{d}', n)) }; }
  const e = easterKey(y); if (k === e || k === addDays(e, 1)) return { id: 'husvet', text: sub(M.husvet) };
  const T = { '12-06': 'mikulas', '12-24': 'karacsony', '12-25': 'karacsony', '12-26': 'karacsony', '12-31': 'szilveszter', '01-01': 'ujev', '02-14': 'valentin', '03-08': 'nonap', '10-31': 'halloween' }[md];
  return T ? { id: T, text: sub(M[T]) } : null;
}
function bubbleText() {
  const n = new Date(), h = n.getHours(), m = n.getMinutes();
  if (h === m && D.msg.wish) return pick(D.msg.wish).replace('{t}', `${h}:${String(m).padStart(2, '0')}`);
  return say(D.msg.cheers);
}
function secretWord(q) {
  const k = norm(q).trim(), w = D.msg.words && D.msg.words[k]; if (!w || secretWord[k]) return;
  secretWord[k] = 1; confetti(true); toast(w);
}
function dailyCard(d) {
  if (!D.msg.moods) return '';
  const reply = d.mood ? D.msg.moodReply[d.mood][d.moodR || 0] : '';
  const sp = specialDay(sel);
  return `<div class="card daily"><span class="lbl">${sp ? `${ic('gift', 'width="14" style="vertical-align:-2px"')} Különleges nap` : 'A nap üzenete'} · ${parseKey(sel).toLocaleDateString('hu-HU', { month: 'long', day: 'numeric' })}</span>
    <q>${esc(sp ? sp.text : dailyMsg(sel))}</q>
    ${FACEDEFS}<div class="jfaces" role="group" aria-label="Hogy vagy ma?" style="margin-top:12px">${MOODS.map(([id, n]) => `<button data-a="mood" data-m="${id}" class="${d.mood === id ? 'on' : ''}" aria-pressed="${d.mood === id}">${face(id, 38)}<span>${n}</span></button>`).join('')}</div>
    <p class="note" style="margin:10px 0 0">${reply ? esc(reply) : 'Hogy vagy ma? Koppints, ha van kedved.'}</p>
    <button class="link" data-a="goJournal" style="margin-top:8px;font-weight:700;font-size:14px">${hasJ(sel) && (jOf(sel).txt || jOf(sel).best) ? 'Napló megnyitása' : 'Írnál pár sort a napodról?'} →</button></div>`;
}
function inboxCard() {
  const m = S.inbox.find(x => !x.read); if (!m) return '';
  return `<div class="card inbox"><span class="lbl">${ic('heart', 'width="14" fill="currentColor" style="vertical-align:-2px"')} Neked szól · ${new Date(m.t).toLocaleString('hu-HU', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
    ${m.title ? `<p style="margin:6px 0 0;font-weight:700">${esc(m.title)}</p>` : ''}<q>${esc(m.body)}</q>
    <button class="btn" data-a="readMsg" data-id="${esc(m.id)}" style="background:rgba(255,255,255,.14);color:#fff;min-height:40px;margin-top:6px">Elolvastam ${ic('heart', 'width="16"')}</button></div>`;
}

/* ---------- push (OneSignal) ---------- */
const PUSH_ID = String((window.APPCONFIG || {}).oneSignalAppId || '').trim();
let OS = null;
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = () => /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function pushState() {
  if (!PUSH_ID) return 'off';
  if (isIOS() && !isStandalone()) return 'install';
  if (!('Notification' in window)) return 'unsupported';
  if (Notification.permission === 'denied') return 'denied';
  if (Notification.permission === 'granted' && OS && OS.User.PushSubscription.optedIn !== false) return 'on';
  return 'ask';
}
function pushPrompt() {
  if (S.pushAsked || pushState() !== 'ask' || sel !== todayKey()) return '';
  return `<div class="card reco"><span class="mi">${ic('bell')}</span><div style="flex:1"><p><b>Kérsz üzeneteket?</b> Kapcsold be az értesítéseket, és néha érkezik majd egy kedves üzenet, akkor is, ha az app zárva van.</p>
    <div class="row" style="margin-top:8px"><button class="link" data-a="pushOn">Bekapcsolom →</button><button class="note" data-a="pushLater" style="margin-left:auto">Később</button></div></div></div>`;
}
function keepMsg(n) {
  if (!n || !(n.body || n.title)) return;
  const id = String(n.notificationId || n.id || uid());
  if (S.inbox.some(m => m.id === id)) return;
  S.inbox.unshift({ id, t: Date.now(), title: String(n.title || '').slice(0, 120), body: String(n.body || '').slice(0, 1000), read: false });
  S.inbox = S.inbox.slice(0, 200); save(); if (cur === 'ma') renderToday();
}
function initPush() {
  if (!PUSH_ID) return;
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  window.OneSignalDeferred.push(async OneSignal => {
    const base = location.pathname.replace(/[^/]*$/, '');
    try {
      await OneSignal.init({ appId: PUSH_ID, serviceWorkerPath: base.slice(1) + 'sw.js', serviceWorkerParam: { scope: base }, allowLocalhostAsSecureOrigin: true });
      OS = OneSignal;
      OneSignal.Notifications.addEventListener('click', e => keepMsg(e.notification));
      OneSignal.Notifications.addEventListener('foregroundWillDisplay', e => keepMsg(e.notification));
      OneSignal.Notifications.addEventListener('permissionChange', () => { if (cur === 'en') renderMe(); if (cur === 'ma') renderToday(); });
      if (cur === 'en') renderMe();
    } catch (e) { console.warn('push init', e); }
  });
  loadScript('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js').catch(() => {});
}
async function pushOn() {
  const st = pushState();
  if (st === 'install') { toast('Előbb add hozzá a főképernyőhöz (Megosztás → Főképernyőhöz adás), és onnan nyisd meg.'); return; }
  if (st === 'denied') { toast('Az értesítések tiltva vannak, a Beállítások → Értesítések alatt engedélyezheted.'); return; }
  if (!OS) { toast('Még töltődik, próbáld újra pár másodperc múlva.'); return; }
  try { await OS.Notifications.requestPermission(); if (OS.User.PushSubscription.optedIn === false) await OS.User.PushSubscription.optIn(); } catch (e) {}
  S.pushAsked = true; save(); refresh();
  if (Notification.permission === 'granted') { confetti(); toast('Értesítések bekapcsolva. Figyeld a telefonod!'); }
}

/* ---------- progress photos (IndexedDB, never leave the phone) ---------- */
const PDB = (() => {
  let dbp = null;
  const open = () => dbp || (dbp = new Promise((ok, no) => { const r = indexedDB.open('niki-photos', 1); r.onupgradeneeded = () => r.result.createObjectStore('photos', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
  const run = async (mode, fn) => { const db = await open(); return new Promise((ok, no) => { const t = db.transaction('photos', mode), req = fn(t.objectStore('photos')); t.oncomplete = () => ok(req && req.result); t.onerror = () => no(t.error); t.onabort = () => no(t.error); }); };
  return { all: () => run('readonly', s => s.getAll()), put: p => run('readwrite', s => s.put(p)), del: id => run('readwrite', s => s.delete(id)), clear: () => run('readwrite', s => s.clear()) };
})();
let photos = [], photoUrls = {};
async function loadPhotos() {
  try { photos = (await PDB.all() || []).sort((a, b) => (b.d + b.t) < (a.d + a.t) ? -1 : 1); } catch (e) { photos = []; }
  if (cur === 'haladas') renderProgress();
}
const purl = (p, big) => { const k = p.id + (big ? 'b' : 's'); return photoUrls[k] || (photoUrls[k] = URL.createObjectURL(big ? p.blob : p.thumb)); };
async function shrink(file, max, q) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
    const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return await new Promise(ok => c.toBlob(ok, 'image/jpeg', q));
  } finally { URL.revokeObjectURL(url); }
}
const POSES = ['Elöl', 'Oldalt', 'Hátul'];
const kgOn = d => { let w = null; for (const x of S.weights) if (x.d <= d) w = x.kg; return w; };
async function addPhoto(file) {
  if (!file) return;
  toast('Fotó feldolgozása…');
  let blob, thumb;
  try { blob = await shrink(file, 1600, .85); thumb = await shrink(file, 420, .8); } catch (e) { toast('Ezt a képet nem sikerült beolvasni.'); return; }
  const prev = URL.createObjectURL(blob); let pose = 'Elöl';
  sheet(`${head('Új formafotó')}<img class="pbig" src="${prev}" alt="Előnézet">
    <div class="seg" id="pose" style="margin-top:12px">${POSES.map(p => `<button data-p="${p}" class="${p === pose ? 'on' : ''}">${p}</button>`).join('')}</div>
    <div class="grid2" style="margin-top:12px"><label>Dátum<input type="date" id="phD" value="${todayKey()}" max="${todayKey()}"></label><label>Megjegyzés<input id="phN" maxlength="80" placeholder="pl. 4. hét"></label></div>
    <button class="btn pri block" style="margin-top:14px" id="phSave">Mentés</button><p class="note">A fotó csak ezen a telefonon tárolódik, sehova nem töltődik fel.</p>`, () => {
    $('#pose').onclick = e => { const b = e.target.closest('button'); if (!b) return; pose = b.dataset.p; $$('#pose button').forEach(x => x.classList.toggle('on', x === b)); };
    $('#phSave').onclick = async () => {
      const p = { id: uid(), d: $('#phD').value || todayKey(), t: Date.now(), pose, note: $('#phN').value.trim(), blob, thumb };
      try { await PDB.put(p); } catch (e) { toast('Nem sikerült menteni, betelt a tárhely?'); return; }
      photos.unshift(p); photos.sort((a, b) => (b.d + b.t) < (a.d + a.t) ? -1 : 1);
      closeSheet(); location.hash = 'haladas'; renderProgress(); toast(photos.length > 1 ? 'Elmentve. Nézd meg az összehasonlítást!' : 'Az első formafotó megvan. Büszke vagyok rád!');
    };
  }, () => URL.revokeObjectURL(prev));
}
function openPhoto(id) {
  const p = photos.find(x => x.id === id); if (!p) return; const kg = kgOn(p.d);
  sheet(`${head(parseKey(p.d).toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' }))}<img class="pbig" src="${purl(p, true)}" alt="Formafotó">
    <div class="chips" style="margin-top:12px"><span class="chip">${esc(p.pose)}</span>${kg ? `<span class="chip">${fmt1(kg)} kg</span>` : ''}${p.note ? `<span class="chip">${esc(p.note)}</span>` : ''}</div>
    ${photos.length > 1 ? `<button class="btn pri block" style="margin-top:14px" data-a="cmpPick" data-id="${p.id}">${ic('compare')} Összehasonlítás egy másikkal</button>` : ''}
    <button class="btn ghost block" style="margin-top:6px" data-a="delPhoto" data-id="${p.id}">${ic('trash')} Törlés</button>`);
}
function cmpPick(id) {
  sheet(`${head('Mivel hasonlítsuk össze?', '')}<p class="note" style="margin-top:0">Válassz egy másik fotót.</p><div class="pgrid">${photos.filter(x => x.id !== id).map(x => `<button data-a="cmp" data-a1="${id}" data-a2="${x.id}"><img src="${purl(x)}" alt=""><span>${parseKey(x.d).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' })}</span></button>`).join('')}</div>`);
}
function openCompare(a, b) {
  let A = photos.find(x => x.id === a), B = photos.find(x => x.id === b); if (!A || !B) return;
  if (A.d > B.d) [A, B] = [B, A];
  const lab = p => parseKey(p.d).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' }), ka = kgOn(A.d), kb = kgOn(B.d);
  sheet(`${head('Előtte és most')}<div class="cmp" id="cmp"><img src="${purl(B, true)}" alt="Most"><img class="top" id="cmpTop" src="${purl(A, true)}" alt="Előtte"><div class="bar" id="cmpBar"></div><span class="tag" style="left:10px">${lab(A)}</span><span class="tag" style="right:10px">${lab(B)}</span></div>
    <input type="range" id="cmpR" min="0" max="100" value="50" aria-label="Összehasonlító csúszka" style="width:100%;margin-top:12px">
    ${ka && kb ? `<p style="text-align:center;margin:8px 0 0;font-family:Fraunces,serif;font-size:20px">${fmt1(ka)} kg → ${fmt1(kb)} kg <span class="note">(${kb - ka > 0 ? '+' : ''}${fmt1(kb - ka)} kg)</span></p>` : ''}
    <p class="note" style="text-align:center">${Math.round((parseKey(B.d) - parseKey(A.d)) / 864e5)} nap különbség. Húzd a képen vagy a csúszkán.</p>`, () => {
    const set = v => { v = Math.max(0, Math.min(100, v)); $('#cmpTop').style.clipPath = `inset(0 ${100 - v}% 0 0)`; $('#cmpBar').style.left = v + '%'; $('#cmpR').value = v; };
    $('#cmpR').oninput = e => set(+e.target.value);
    const box = $('#cmp'), mv = e => { const r = box.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); };
    box.onpointerdown = e => { box.setPointerCapture(e.pointerId); mv(e); box.onpointermove = mv; };
    box.onpointerup = box.onpointercancel = () => { box.onpointermove = null; };
  });
}
function photoCard() {
  return `<div class="card"><div class="ch"><span class="mi">${ic('camera')}</span><h2>Formafotók</h2><label class="plus" aria-label="Fotó hozzáadása" style="cursor:pointer">${ic('camera', 'width="19"')}<input type="file" accept="image/*" id="phIn" hidden></label></div>
    ${photos.length ? `<div class="pgrid">${photos.slice(0, 12).map(p => `<button data-a="photo" data-id="${p.id}"><img src="${purl(p)}" alt="Formafotó ${esc(p.d)}" loading="lazy"><span>${parseKey(p.d).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' })}</span></button>`).join('')}</div>
      ${photos.length > 12 ? `<p class="note">+${photos.length - 12} régebbi fotó</p>` : ''}
      ${photos.length > 1 ? `<button class="btn block" style="margin-top:12px" data-a="cmp" data-a1="${photos[photos.length - 1].id}" data-a2="${photos[0].id}">${ic('compare')} Első és legutóbbi összehasonlítása</button>` : ''}`
      : `<p class="empty">Egy fotó havonta, ugyanott, ugyanabban a fényben, a tükör néha becsap, a fotók nem.</p>`}
    <p class="note" style="margin:10px 0 0">A fotók csak ezen a telefonon vannak, sehova nem töltődnek fel.</p></div>`;
}

function thumb(f) {
  const ini = esc((f.name || '?').trim().charAt(0).toUpperCase());
  if (f.img) return `<span class="thumb" style="position:relative">${ini}<img src="${esc(f.img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#fff"></span>`;
  return `<span class="thumb">${ini}</span>`;
}

/* ---------- sheets ---------- */
let onSheetClose = null;
function sheet(html, mount, onClose) {
  stopScanner();
  if (onSheetClose) { const f = onSheetClose; onSheetClose = null; f(); }
  const w = $('#sheetWrap'), s = $('#sheet'); s.classList.remove('glassy');
  s.innerHTML = '<div class="grab"></div>' + html; w.classList.add('on'); document.body.style.overflow = 'hidden'; s.scrollTop = 0;
  onSheetClose = onClose || null; if (mount) mount(s);
}
function closeSheet() {
  stopScanner(); $('#sheetWrap').classList.remove('on'); $('#sheet').innerHTML = ''; document.body.style.overflow = $('#session').classList.contains('on') ? 'hidden' : '';
  if (onSheetClose) { const f = onSheetClose; onSheetClose = null; f(); }
}
$('#sheetWrap').addEventListener('click', e => { if (e.target.id === 'sheetWrap') closeSheet(); });
addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('#timer').classList.contains('on')) return; closeSheet(); } });
const head = (title, back) => `<div class="sh">${back ? `<button class="x" data-a="${back}" aria-label="Vissza">${ic('left', 'width="20"')}</button>` : ''}<h2>${title}</h2><button class="x" data-a="close" aria-label="Bezárás">×</button></div>`;

function quickAdd() {
  $('#fab').classList.add('open');
  sheet(`${head('Mit rögzítünk?')}
    <div class="qa">${MEALS.map(([id, n, icon, col]) => `<button data-a="food" data-m="${id}"><span class="mi" style="background:${col}22;color:${col}">${ic(icon)}</span>${n}</button>`).join('')}
      <button data-a="scan"><span class="mi" style="background:#2b162211;color:var(--ink)">${ic('scan')}</span>Vonalkód</button>
      <button data-a="water1"><span class="mi" style="background:#6f93c722;color:#6f93c7">${ic('drop')}</span>+1 pohár víz</button>
      <button data-a="activity"><span class="mi" style="background:#c97b6322;color:#c97b63">${ic('flame')}</span>Mozgás</button>
      <button data-a="weighIn"><span class="mi" style="background:#5f8f7722;color:#5f8f77">${ic('scale')}</span>Súly</button>
      <button data-a="goTrain"><span class="mi" style="background:#9b355322;color:#9b3553">${ic('dumbbell')}</span>Edzés</button>
      <button data-a="goHome"><span class="mi" style="background:#c99a5c22;color:#c99a5c">${ic('paw')}</span>Cicák etetése</button>
      <button data-a="litter"><span class="mi" style="background:#8a683d22;color:#8a683d">${ic('litter')}</span>Alom kész</button>
      <button data-a="goTodo"><span class="mi" style="background:#5f8f7722;color:#5f8f77">${ic('list')}</span>Teendők</button>
      <button data-a="goPlay"><span class="mi" style="background:#6f93c722;color:#6f93c7">${ic('game')}</span>Játszótér</button></div>`,
    null, () => $('#fab').classList.remove('open'));
}

/* ---------- food search / barcode ---------- */
const OFF = 'https://world.openfoodfacts.org';
const OFF_FIELDS = 'code,product_name,product_name_hu,generic_name,brands,nutriments,serving_quantity,serving_size,image_front_small_url,nutriscore_grade,nova_group,allergens_tags';
function offMap(p) {
  const n = p.nutriments || {}; let kcal = n['energy-kcal_100g'];
  if (kcal == null && n.energy_100g != null) kcal = n.energy_100g / 4.184;
  const name = String(p.product_name_hu || p.product_name || p.generic_name || '').trim();
  if (kcal == null || !name) return null;
  const sq = +p.serving_quantity || 0;
  const brand = (Array.isArray(p.brands) ? p.brands[0] || '' : String(p.brands || '').split(',')[0]).replace(/^[a-z]{2}:/, '').trim().slice(0, 40);
  return { src: 'off', code: String(p.code || ''), name: name.slice(0, 80), brand, kcal: +kcal || 0, p: +n.proteins_100g || 0, c: +n.carbohydrates_100g || 0, f: +n.fat_100g || 0,
    sugar: n.sugars_100g, fiber: n.fiber_100g, salt: n.salt_100g, u: sq > 0 && sq < 2000 ? sq : 0, uName: sq > 0 && p.serving_size ? '1 adag' : '',
    img: /^https:\/\//.test(p.image_front_small_url || '') ? p.image_front_small_url : '', ns: /^[a-e]$/.test(p.nutriscore_grade || '') ? p.nutriscore_grade : '', nova: +p.nova_group || 0,
    allergens: (p.allergens_tags || []).map(a => String(a).replace(/^[a-z]{2}:/, '').replace(/-/g, ' ')).slice(0, 8) };
}
let offAbort = null;
async function offSearch(q) {
  if (offAbort) offAbort.abort(); offAbort = new AbortController();
  const sig = offAbort.signal, qq = encodeURIComponent(q);
  // 1) products sold in Hungary (classic API, country filter)  2) worldwide, relevance-ranked (search-a-licious)
  const hu = fetch(`${OFF}/cgi/search.pl?search_terms=${qq}&search_simple=1&action=process&json=1&page_size=16&sort_by=unique_scans_n&tagtype_0=countries&tag_contains_0=contains&tag_0=hungary&fields=${OFF_FIELDS}`, { signal: sig }).then(r => r.ok ? r.json() : { products: [] }).then(j => j.products || []).catch(e => { if (e.name === 'AbortError') throw e; return null; });
  const world = fetch(`https://search.openfoodfacts.org/search?q=${qq}&langs=hu,en&page_size=20&fields=${OFF_FIELDS}`, { signal: sig }).then(r => r.ok ? r.json() : { hits: [] }).then(j => j.hits || []).catch(e => { if (e.name === 'AbortError') throw e; return null; });
  const [a, b] = await Promise.all([hu, world]);
  if (a === null && b === null) throw new Error('offline');
  const seen = new Set(), out = [];
  for (const p of (a || []).concat(b || [])) { const f = offMap(p); if (f && !seen.has(f.code || f.name)) { seen.add(f.code || f.name); out.push(f); } }
  return out.slice(0, 30);
}
async function offProduct(code) {
  const r = await fetch(`${OFF}/api/v2/product/${encodeURIComponent(code)}.json?fields=${OFF_FIELDS}`);
  if (r.status === 404) return null; if (!r.ok) throw new Error('http ' + r.status);
  const j = await r.json(); return j.status === 1 && j.product ? offMap(Object.assign({ code }, j.product)) : null;
}
const slim = f => { const o = {}; for (const k of ['src', 'code', 'name', 'brand', 'kcal', 'p', 'c', 'f', 'sugar', 'fiber', 'salt', 'u', 'uName', 'img', 'ns', 'nova', 'allergens', 'recipe']) if (f[k] != null && f[k] !== '') o[k] = f[k]; return o; };
const fkey = f => norm((f.code || '') + '|' + f.name + '|' + (f.brand || ''));
function cacheProduct(f) { if (!f.code) return; S.products[f.code] = slim(f); const ks = Object.keys(S.products); if (ks.length > 400) delete S.products[ks[0]]; save(); }

let fx = {};
function openFood(meal, tab) { fx = { meal: meal || defMeal(), tab: tab || 'keres', q: '', online: null, loading: false, err: '', onlineQ: '' }; renderFood(); }
function renderFood() {
  sheet(`${head(mealName(fx.meal))}<div class="seg">${[['keres', 'Keresés'], ['kod', 'Vonalkód'], ['kedv', 'Kedvencek'], ['sajat', 'Saját']].map(([k, n]) => `<button class="${fx.tab === k ? 'on' : ''}" data-a="ftab" data-t="${k}">${n}</button>`).join('')}</div><div id="fbody" style="margin-top:14px"></div>`, foodBody);
}
let qT;
function foodBody() {
  const b = $('#fbody'); if (!b) return;
  if (fx.tab === 'keres') {
    b.innerHTML = `<div class="row" style="flex-wrap:nowrap"><input id="fq" type="search" enterkeyhint="search" placeholder="Pl. skyr, csirkemell, Milka…" value="${esc(fx.q)}" autocomplete="off" style="flex:1"></div><div id="fres"></div>`;
    const i = $('#fq'); i.oninput = () => { fx.q = i.value; secretWord(fx.q); listResults(); clearTimeout(qT); if (fx.q.trim().length >= 3) qT = setTimeout(() => searchOnline(), 900); };
    i.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); clearTimeout(qT); searchOnline(); i.blur(); } };
    listResults(); if (!fx.q) setTimeout(() => i.focus(), 250);
  } else if (fx.tab === 'kod') {
    b.innerHTML = `<div id="reader" style="border-radius:20px;overflow:hidden;background:#000;min-height:60px"></div><p class="note" id="scanMsg">Kamera indítása… Tartsd a vonalkódot a keretbe.</p>
      <div class="row" style="flex-wrap:nowrap"><input id="code" inputmode="numeric" placeholder="Vagy írd be a számot" autocomplete="off" style="flex:1"><button class="btn pri" data-a="codeGo">Keresés</button></div><div id="codeRes"></div>`;
    startScanner();
  } else if (fx.tab === 'kedv') {
    b.innerHTML = S.favs.length ? `<ul class="rows">${S.favs.map((f, i) => row(f, 'fav', i)).join('')}</ul>` : `<p class="empty">Még nincs kedvenc. Egy ételnél koppints a szívre, és itt lesz kéznél.</p>`;
  } else customForm(b, {});
}
function row(f, src, i, extra = '') {
  return `<li><button data-a="pickF" data-s="${src}" data-i="${i}">${thumb(f)}<span class="t">${esc(f.name)}<small>${f.brand ? esc(f.brand) + ' · ' : ''}${f.recipe ? 'recept' : fmt(f.kcal) + ' kcal / 100 g'}${extra}</small></span><span class="r">${f.ns ? `<span class="ns ns-${f.ns}">${f.ns.toUpperCase()}</span>` : ''}</span></button></li>`;
}
let listRef = {};
function listResults() {
  const box = $('#fres'); if (!box) return;
  const q = norm(fx.q.trim()); let h = '';
  const local = S.custom.map(f => Object.assign({ mine: 1 }, f)).concat(Object.values(S.products), D.foods);
  listRef = { recent: S.recent.map(r => r.food), local: [], online: fx.online || [] };
  if (!q) {
    if (S.recent.length) h += `<p class="sec">Legutóbbiak</p><ul class="rows">${S.recent.slice(0, 8).map((r, i) => `<li><button data-a="pickF" data-s="recent" data-i="${i}">${thumb(r.food)}<span class="t">${esc(r.food.name)}<small>${r.food.recipe ? '1 adag' : fmt(r.g) + ' g'} · ${fmt(r.food.kcal * r.g / 100)} kcal</small></span><span class="r" style="color:var(--rose)" data-a="quick" data-i="${i}" role="button" aria-label="Gyors hozzáadás">${ic('check', 'width="22"')}</span></button></li>`).join('')}</ul>`;
    listRef.local = D.foods.slice(0, 40);
    h += `<p class="sec">Népszerű alapanyagok</p><ul class="rows">${listRef.local.map((f, i) => row(f, 'local', i)).join('')}</ul>`;
  } else {
    const seen = new Set();
    listRef.local = local.filter(f => norm(f.name + ' ' + (f.brand || '')).includes(q) && !seen.has(fkey(f)) && seen.add(fkey(f))).slice(0, 15);
    if (listRef.local.length) h += `<p class="sec">Saját és beépített</p><ul class="rows">${listRef.local.map((f, i) => row(f, 'local', i, f.mine ? ' · saját' : '')).join('')}</ul>`;
    h += `<p class="sec">Online adatbázis (Open Food Facts)</p>`;
    if (fx.loading) h += '<div class="shimmer"></div><div class="shimmer"></div><div class="shimmer"></div>';
    else if (fx.err) h += `<p class="empty">${esc(fx.err)}</p>`;
    else if (fx.online && fx.onlineQ === fx.q.trim()) h += fx.online.length ? `<ul class="rows">${fx.online.map((f, i) => row(f, 'online', i)).join('')}</ul>` : '<p class="empty">Nincs online találat. Próbáld másképp, vagy vedd fel „Saját” ételként.</p>';
    else h += `<button class="btn block" data-a="online">${ic('search', 'width="18"')} Keresés a neten: „${esc(fx.q.trim())}”</button>`;
  }
  box.innerHTML = h;
}
async function searchOnline() {
  const q = fx.q.trim(); if (q.length < 2) return;
  if (!navigator.onLine) { fx.err = 'Nincs internet, most csak a beépített ételek között keresek.'; listResults(); return; }
  fx.loading = true; fx.err = ''; listResults();
  try { const res = await offSearch(q); if (fx.q.trim() !== q) return; fx.online = res; fx.onlineQ = q; }
  catch (e) { if (e.name === 'AbortError') return; fx.err = 'Az online adatbázis most nem válaszol. Próbáld újra kicsit később.'; }
  fx.loading = false; listResults();
}

/* barcode scanner (html5-qrcode, loaded on demand) */
let scanner = null, scanLib = null;
const loadScript = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
async function startScanner() {
  try {
    scanLib = scanLib || loadScript('https://cdn.jsdelivr.net/npm/html5-qrcode@2.3.8/html5-qrcode.min.js');
    await scanLib; if (!$('#reader') || scanner) return;
    const F = window.Html5QrcodeSupportedFormats;
    scanner = new window.Html5Qrcode('reader', { formatsToSupport: [F.EAN_13, F.EAN_8, F.UPC_A, F.UPC_E, F.CODE_128], verbose: false });
    await scanner.start({ facingMode: 'environment' }, { fps: 12, qrbox: (w, h) => ({ width: Math.floor(Math.min(w * .86, 320)), height: Math.floor(Math.min(h * .5, 150)) }), aspectRatio: 1.333 }, code => onCode(code), () => {});
    const m = $('#scanMsg'); if (m) m.textContent = 'Tartsd a vonalkódot a keretbe, magától felismeri.';
  } catch (e) {
    scanner = null; const m = $('#scanMsg');
    if (m) m.textContent = 'A kamera nem indult el (engedély vagy kapcsolat hiányzik). Írd be a vonalkód számát.';
    const r = $('#reader'); if (r) r.style.display = 'none';
  }
}
function stopScanner() { if (scanner) { const s = scanner; scanner = null; s.stop().then(() => s.clear()).catch(() => {}); } }
async function onCode(raw) {
  const code = String(raw || '').replace(/\D/g, ''); if (code.length < 6) { toast('Ez nem tűnik vonalkódnak.'); return; }
  stopScanner(); try { navigator.vibrate && navigator.vibrate(60); } catch (e) {}
  const known = S.products[code] || S.custom.find(f => f.code === code);
  if (known) { openPortion(known, { meal: fx.meal, back: 'backFood' }); return; }
  const box = $('#codeRes'); if (box) box.innerHTML = '<div class="shimmer"></div>';
  const m = $('#scanMsg'); if (m) m.textContent = `Vonalkód: ${code}, keresem az adatbázisban…`;
  try {
    const f = await offProduct(code);
    if (f) { cacheProduct(f); openPortion(f, { meal: fx.meal, back: 'backFood' }); return; }
    fx.tab = 'sajat'; renderFood(); customForm($('#fbody'), { code }, 'Ezt a terméket még nem ismeri az adatbázis. Írd be a címkéről (100 g-ra), legközelebb már magától felismerem.');
  } catch (e) { if (box) box.innerHTML = '<p class="empty">Nem érem el az online adatbázist. Ellenőrizd a netet, vagy vedd fel saját ételként.</p>'; }
}
function customForm(b, pre, msg) {
  b.innerHTML = `${msg ? `<div class="tip" style="margin:0 0 12px">${esc(msg)}</div>` : ''}<form id="cf" class="grid2">
    <label style="grid-column:1/-1">Név<input name="name" required maxlength="80" value="${esc(pre.name || '')}"></label>
    <label style="grid-column:1/-1">Márka (nem kötelező)<input name="brand" maxlength="40"></label>
    <label>kcal / 100 g<input name="kcal" type="number" inputmode="decimal" step="0.1" min="0" required></label>
    <label>Fehérje (g)<input name="p" type="number" inputmode="decimal" step="0.1" min="0" value="0"></label>
    <label>Szénhidrát (g)<input name="c" type="number" inputmode="decimal" step="0.1" min="0" value="0"></label>
    <label>Zsír (g)<input name="f" type="number" inputmode="decimal" step="0.1" min="0" value="0"></label>
    <label>1 adag (g)<input name="u" type="number" inputmode="decimal" step="1" min="0" value="0"></label>
    <label>Vonalkód<input name="code" inputmode="numeric" value="${esc(pre.code || '')}"></label>
    <button class="btn pri block" style="grid-column:1/-1">Mentés és adag megadása</button></form>`;
  $('#cf').onsubmit = e => {
    e.preventDefault(); const x = Object.fromEntries(new FormData(e.target));
    const f = { src: 'custom', name: x.name.trim(), brand: x.brand.trim(), kcal: +x.kcal, p: +x.p, c: +x.c, f: +x.f, u: +x.u || 0, uName: +x.u ? '1 adag' : '', code: String(x.code || '').replace(/\D/g, '') };
    S.custom = [slim(f)].concat(S.custom.filter(y => fkey(y) !== fkey(f))).slice(0, 200); save();
    openPortion(f, { meal: fx.meal, back: 'backFood' });
  };
}

/* portion picker */
let px = null;
function openPortion(food, opt = {}) {
  const e = opt.entry, unitMode = !e && food.u ? 'u' : 'g';
  px = { food, e, meal: e ? e.meal : opt.meal || fx.meal || defMeal(), back: opt.back, mode: unitMode, g: e ? e.g : (food.u || 100) };
  const isFav = S.favs.some(f => fkey(f) === fkey(food));
  sheet(`${head('', px.back)}
    <div class="phead">${thumb(food)}<div style="flex:1"><h2 style="font-size:22px">${esc(food.name)}</h2><p class="note" style="margin:2px 0 0">${food.brand ? esc(food.brand) + ' · ' : ''}${food.recipe ? 'recept · 1 adag' : fmt(food.kcal) + ' kcal / 100 g'}</p>
      <div class="chips" style="margin-top:6px">${food.ns ? `<span class="ns ns-${food.ns}" title="Nutri-Score">${food.ns.toUpperCase()}</span>` : ''}${food.nova ? `<span class="chip" style="min-height:24px;font-size:12px">NOVA ${food.nova}</span>` : ''}</div></div>
      <button class="x" data-a="fav" aria-label="Kedvenc" style="color:var(--rose)">${ic('heart', isFav ? 'fill="currentColor"' : '')}</button></div>
    <div style="margin-top:16px">${food.u && !food.recipe ? `<div class="seg" style="margin-bottom:10px"><button data-a="pmode" data-m="u" class="${px.mode === 'u' ? 'on' : ''}">${esc(food.uName || '1 adag')} (${fmt(food.u)} g)</button><button data-a="pmode" data-m="g" class="${px.mode === 'g' ? 'on' : ''}">gramm</button></div>` : ''}
      <div class="stepper"><button data-a="pstep" data-d="-1" aria-label="Kevesebb">${MINUS}</button><input id="pg" type="number" inputmode="decimal" min="0" step="any"><button data-a="pstep" data-d="1" aria-label="Több">${PLUS}</button></div>
      <div class="chips" id="pchips" style="margin-top:10px"></div></div>
    <div class="pv"><div class="donut"><svg viewBox="0 0 110 110" id="pdon"></svg><div><span id="pk">0</span><small>kcal</small></div></div><div class="mlist" id="pm"></div></div>
    <div class="seg" style="margin-bottom:12px">${MEALS.map(([id, n]) => `<button data-a="pmeal" data-m="${id}" class="${px.meal === id ? 'on' : ''}">${n}</button>`).join('')}</div>
    <button class="btn pri block" data-a="psave" id="psave">${e ? 'Módosítás mentése' : 'Hozzáadás'}</button>
    ${e ? `<button class="btn block" data-a="pdel" style="margin-top:8px;color:var(--rose)">${ic('trash', 'width="18"')} Törlés</button>` : ''}
    ${food.recipe ? '' : `<p class="sec">Tápérték 100 g-ban</p><table class="nut"><tr><td>Energia</td><td>${fmt(food.kcal)} kcal</td></tr><tr><td>Fehérje</td><td>${fmt1(food.p)} g</td></tr><tr><td>Szénhidrát</td><td>${fmt1(food.c)} g</td></tr>${food.sugar != null ? `<tr><td>&nbsp;&nbsp;ebből cukor</td><td>${fmt1(food.sugar)} g</td></tr>` : ''}<tr><td>Zsír</td><td>${fmt1(food.f)} g</td></tr>${food.fiber != null ? `<tr><td>Rost</td><td>${fmt1(food.fiber)} g</td></tr>` : ''}${food.salt != null ? `<tr><td>Só</td><td>${fmt1(food.salt)} g</td></tr>` : ''}</table>`}
    ${food.allergens && food.allergens.length ? `<div class="warn"><b>Allergének:</b> ${food.allergens.map(esc).join(', ')}</div>` : ''}
    <p class="note" style="margin-top:12px">${food.src === 'off' ? `Forrás: <a class="link" href="https://world.openfoodfacts.org/product/${encodeURIComponent(food.code || '')}" target="_blank" rel="noopener">Open Food Facts</a> (ODbL), a gyártói adatok eltérhetnek.` : food.src === 'custom' ? 'Saját étel.' : 'Hozzávetőleges, átlagos tápértékek.'}</p>`, () => {
    const i = $('#pg'); i.oninput = () => { const v = parseFloat(String(i.value).replace(',', '.')) || 0; px.g = px.mode === 'u' ? v * food.u : v; pUpd(false); };
    pUpd(true);
  });
}
function pUpd(setInput) {
  const f = px.food, k = px.g / 100, kcal = f.kcal * k, P = f.p * k, Cc = f.c * k, Fz = f.f * k;
  if (setInput) $('#pg').value = px.mode === 'u' ? r1(px.g / f.u) : r0(px.g);
  const chips = px.mode === 'u' ? [.5, 1, 1.5, 2, 3].map(n => [n * f.u, `${fmt1(n)} adag`]) : (f.recipe ? [[50, '½ adag'], [100, '1 adag'], [150, '1½ adag'], [200, '2 adag']] : [50, 100, 150, 200, 250].map(g => [g, g + ' g']));
  $('#pchips').innerHTML = chips.map(([g, l]) => `<button class="chip ${Math.abs(g - px.g) < .5 ? 'on' : ''}" data-a="pset" data-g="${g}">${l}</button>`).join('');
  $('#pk').textContent = fmt(kcal);
  const e = [P * 4, Cc * 4, Fz * 9], tot = e.reduce((a, b) => a + b, 0) || 1, C = 2 * Math.PI * 44; let off = 0;
  $('#pdon').innerHTML = `<circle cx="55" cy="55" r="44" fill="none" stroke="var(--line)" stroke-width="12"/>` + e.map((v, i) => { const len = v / tot * C, s = `<circle cx="55" cy="55" r="44" fill="none" style="stroke:${['var(--P)', 'var(--C)', 'var(--F)'][i]}" stroke-width="12" stroke-dasharray="${Math.max(0, len - 2)} ${C}" stroke-dashoffset="${-off}"/>`; off += len; return v > 0 ? s : ''; }).join('');
  $('#pm').innerHTML = [['Fehérje', P, 'P'], ['Szénhidrát', Cc, 'C'], ['Zsír', Fz, 'F']].map(([n, v, c]) => `<div><i style="background:var(--${c})"></i>${n}<b>${fmt1(v)} g</b></div>`).join('');
  $('#psave').textContent = px.e ? 'Módosítás mentése' : `Hozzáadás: ${mealName(px.meal).toLowerCase()}`;
}
function addFood(food, g, meal) {
  const k = g / 100, e = { id: uid(), meal, name: food.name, brand: food.brand || '', g, kcal: food.kcal * k, p: food.p * k, c: food.c * k, f: food.f * k, img: food.img || '', food: slim(food), t: Date.now() };
  day().entries.push(e);
  S.recent = [{ food: slim(food), g }].concat(S.recent.filter(r => fkey(r.food) !== fkey(food))).slice(0, 15);
  if (food.code) cacheProduct(food);
  save(); return e;
}
function afterAdd(name, kcal) {
  closeSheet(); if (cur !== 'ma') location.hash = 'ma'; else renderToday();
  const t = targets(), s = sum(peek(sel).entries);
  if (Math.abs(t.budget - s.kcal) < t.budget * .05 && s.kcal > 0) { confetti(); toast(say(D.msg.goal)); }
  else toast(`${name}: ${fmt(kcal)} kcal. ${say(D.msg.cheers)}`);
}

/* recipes */
function openRecipe(i) {
  const r = D.recipes[i]; let meal = defMeal();
  sheet(`${head(esc(r.name))}<div class="chips" style="margin-bottom:12px"><span class="chip">${esc(r.tag)}</span><span class="chip">${ic('clock', 'width="14" style="vertical-align:-2px"')} ${esc(r.time)}</span></div>
    <div class="stats3"><div class="stat"><b>${fmt(r.kcal)}</b><span>kcal / adag</span></div><div class="stat"><b>${r.p} g</b><span>fehérje</span></div><div class="stat"><b>${r.c}/${r.f}</b><span>szénh./zsír g</span></div></div>
    <p class="sec">Hozzávalók</p><ul style="margin:0;padding-left:20px">${r.ing.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <p class="sec">Elkészítés</p><ol class="steps">${r.steps.map(x => `<li><span>${esc(x)}</span></li>`).join('')}</ol>
    <p class="sec">Melyik étkezéshez?</p><div class="seg" id="rmeal">${MEALS.map(([id, n]) => `<button data-m="${id}" class="${id === meal ? 'on' : ''}">${n}</button>`).join('')}</div>
    <button class="btn pri block" style="margin-top:14px" id="rlog">Megettem, naplózom</button><p class="note">A tápértékek hozzávetőlegesek.</p>`, s => {
    $('#rmeal').onclick = e => { const b = e.target.closest('button'); if (!b) return; meal = b.dataset.m; $$('#rmeal button').forEach(x => x.classList.toggle('on', x === b)); };
    $('#rlog').onclick = () => { const f = { src: 'recipe', recipe: true, name: r.name, kcal: r.kcal, p: r.p, c: r.c, f: r.f, u: 100, uName: '1 adag' }; addFood(f, 100, meal); afterAdd(r.name, r.kcal); };
  });
}

/* activity */
function openActivity() {
  let a = D.cardio[0], min = 30;
  sheet(`${head('Mozgás rögzítése')}<div class="chips" id="acts">${D.cardio.map((c, i) => `<button class="chip ${i === 0 ? 'on' : ''}" data-i="${i}">${esc(c.name)}</button>`).join('')}</div>
    <label style="margin-top:14px">Időtartam (perc)<div class="stepper"><button type="button" id="am" aria-label="Kevesebb">${MINUS}</button><input id="amin" type="number" inputmode="numeric" value="30" min="1"><button type="button" id="ap" aria-label="Több">${PLUS}</button></div></label>
    <div class="card" style="margin-top:14px;text-align:center"><span class="note">Becsült égetés</span><div class="disp" style="font-size:40px" id="akcal">0</div><span class="note">kcal · ${fmt1(S.profile.w)} kg testsúllyal számolva</span></div>
    <button class="btn pri block" style="margin-top:14px" id="asave">Hozzáadás</button>
    <button class="btn block" style="margin-top:8px" data-a="goTrain">${ic('dumbbell', 'width="18"')} Inkább edzést indítok</button>`, () => {
    const upd = () => { min = +$('#amin').value || 0; $('#akcal').textContent = fmt(a.met * S.profile.w * min / 60); };
    $('#acts').onclick = e => { const b = e.target.closest('button'); if (!b) return; a = D.cardio[+b.dataset.i]; $$('#acts .chip').forEach(x => x.classList.toggle('on', x === b)); upd(); };
    $('#amin').oninput = upd; $('#am').onclick = () => { $('#amin').value = Math.max(5, (+$('#amin').value || 0) - 5); upd(); }; $('#ap').onclick = () => { $('#amin').value = (+$('#amin').value || 0) + 5; upd(); };
    $('#asave').onclick = () => { if (min <= 0) return; day().burn.push({ id: uid(), name: a.name, min, kcal: r0(a.met * S.profile.w * min / 60) }); save(); closeSheet(); location.hash = 'ma'; renderToday(); toast(`${a.name}: ${fmt(a.met * S.profile.w * min / 60)} kcal. ${say(D.msg.cheers)}`); };
    upd();
  });
}

/* weigh-in */
function openWeigh() {
  const last = S.weights.length ? S.weights[S.weights.length - 1].kg : S.profile.w;
  sheet(`${head('Mérlegelés')}<p class="note" style="margin-top:0">Csak egy szám, nem mondja meg, mennyire vagy csodás. Azt én mondom meg: nagyon.</p>
    <div class="stepper"><button data-a="wstep" data-d="-0.1" aria-label="Kevesebb">${MINUS}</button><input id="wkg" type="number" inputmode="decimal" step="0.1" value="${r1(last)}"><button data-a="wstep" data-d="0.1" aria-label="Több">${PLUS}</button></div>
    <label style="margin-top:12px">Dátum<input id="wdate" type="date" value="${todayKey()}" max="${todayKey()}"></label>
    <button class="btn pri block" style="margin-top:14px" data-a="wsave">Mentés</button>`);
}
function saveWeight(kg, d) {
  if (!(kg > 20 && kg < 400)) { toast('Ez a súly furcsának tűnik.'); return false; }
  S.weights = S.weights.filter(w => w.d !== d).concat({ d, kg: r1(kg) }).sort((a, b) => a.d < b.d ? -1 : 1);
  if (S.weights[S.weights.length - 1].d === d) S.profile.w = r1(kg);
  save(); return true;
}

/* ---------- TRAIN ---------- */
let exFilter = 'Mind';
function weekStart() { const k = todayKey(); return addDays(k, -((parseKey(k).getDay() + 6) % 7)); }
function renderTrain() {
  const ws = weekStart(), wk = S.sessions.filter(s => keyOf(new Date(s.start)) >= ws), A = S.active;
  const list = D.exercises.filter(e => exFilter === 'Mind' || e.group === exFilter);
  $('#view').innerHTML = `
  <div class="ptitle"><h1>Edzés</h1>${mascot(A ? 'wow' : 'happy', 'style="width:56px;height:56px"')}${meBtn()}</div>
  <div class="pad">
    ${A ? `<button class="card" data-a="resume" style="text-align:left;background:linear-gradient(135deg,var(--rose),var(--coral));color:#fff;border:0"><div class="ch"><span class="mi" style="background:rgba(255,255,255,.2)">${ic('play')}</span><div style="flex:1"><b style="font-size:18px">${esc(A.name)}</b><br><small>Folyamatban · ${Math.floor((Date.now() - A.start) / 60000)} perce, folytatod?</small></div>${ic('right', 'width="22"')}</div></button>` : ''}
    <div class="stats3"><div class="stat"><b>${wk.length}</b><span>edzés a héten</span></div><div class="stat"><b>${fmt(wk.reduce((a, s) => a + s.min, 0))}</b><span>perc a héten</span></div><div class="stat"><b>${S.sessions.length}</b><span>edzés összesen</span></div></div>
    <div><p class="sec" style="padding-left:4px">Edzéstervek</p><div class="scroller">${D.plans.map(p => `<button class="pcard" data-a="plan" data-id="${p.id}" style="background:linear-gradient(150deg,${p.color},${p.color}bb)"><small style="font-weight:800;opacity:.9">${esc(p.level)}</small><h3>${esc(p.name)}</h3><p style="margin:0;font-size:13.5px;opacity:.92">${esc(p.desc.split('.')[0])}.</p><div class="tags"><span>${esc(p.days)}</span><span>${esc(p.dur)}</span></div></button>`).join('')}</div></div>
    <div class="grid2"><button class="card" data-a="freeStart" style="text-align:left"><span class="mi" style="background:#9b355322;color:#9b3553">${ic('dumbbell')}</span><b style="display:block;margin-top:8px">Saját edzés</b><small class="note">Te válogatod a gyakorlatokat</small></button>
      <button class="card" data-a="activity" style="text-align:left"><span class="mi" style="background:#c97b6322;color:#c97b63">${ic('flame')}</span><b style="display:block;margin-top:8px">Kardió, séta</b><small class="note">Gyors rögzítés percre</small></button></div>
    <div class="card"><div class="ch"><span class="mi" style="background:#5f8f7722;color:#5f8f77">${ic('book')}</span><h2>Gyakorlattár</h2><span class="k">${D.exercises.length} gyakorlat</span></div>
      <div class="scroller" style="padding-top:12px;padding-bottom:4px">${['Mind'].concat(D.groups).map(g => `<button class="chip ${g === exFilter ? 'on' : ''}" data-a="exf" data-g="${esc(g)}" style="flex:none">${esc(g)}</button>`).join('')}</div>
      <ul class="rows">${list.map(e => `<li><button data-a="ex" data-id="${e.id}">${exIco(e)}<span class="t">${esc(e.name)}<small>${esc(e.group)} · ${esc(e.equip)}</small></span>${ic('right', 'width="18" style="color:var(--mut)"')}</button></li>`).join('')}</ul></div>
    <div class="card"><div class="ch"><span class="mi" style="background:#c99a5c22;color:#c99a5c">${ic('trophy')}</span><h2>Előzmények</h2></div>
      ${S.sessions.length ? `<ul class="rows">${S.sessions.slice().reverse().slice(0, 12).map(s => `<li><button data-a="sess" data-id="${s.id}"><span class="t">${esc(s.name)}<small>${new Date(s.start).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric', weekday: 'short' })} · ${fmt(s.min)} perc · ${s.sets} sorozat</small></span><span class="r">${fmt(s.kcal)}<small>kcal</small></span></button></li>`).join('')}</ul>` : `<p class="empty">Az első edzés mindig a legnehezebb, utána már csak a büszkeség marad.</p>`}</div>
  </div>`;
}
const exIco = e => `<span class="exico" style="background:${GCOL[e.group] || '#9b3553'}">${esc(e.group.replace(/,.*/, '').slice(0, 3))}</span>`;
function openPlan(id) {
  const p = D.plans.find(x => x.id === id);
  sheet(`${head(esc(p.name))}<div class="card" style="background:linear-gradient(150deg,${p.color},${p.color}bb);color:#fff;border:0"><p style="margin:0">${esc(p.desc)}</p><div class="chips" style="margin-top:10px">${[p.level, p.days, p.dur].map(x => `<span class="chip" style="background:rgba(255,255,255,.22);color:#fff;min-height:28px">${esc(x)}</span>`).join('')}</div></div>
    ${p.workouts.map((w, wi) => `<p class="sec">${esc(w.name)}</p><ul class="rows">${w.items.map(([ex, sets, reps]) => `<li><button data-a="ex" data-id="${ex}" data-back="${id}">${exIco(EX[ex])}<span class="t">${esc(EX[ex].name)}<small>${sets} × ${esc(reps)}</small></span>${ic('right', 'width="18" style="color:var(--mut)"')}</button></li>`).join('')}</ul>
      <button class="btn pri block" style="margin-top:10px" data-a="startPlan" data-id="${id}" data-w="${wi}">${ic('play', 'width="16"')} ${esc(w.name)} indítása</button>`).join('')}`);
}
function bestOf(exId) {
  let best = null;
  for (const s of S.sessions) for (const it of s.items || []) if (it.ex === exId) for (const st of it.sets) if (st.done && +st.kg) { if (!best || +st.kg > best.kg || (+st.kg === best.kg && +st.reps > best.reps)) best = { kg: +st.kg, reps: +st.reps }; }
  return best;
}
function openEx(id, backPlan) {
  const e = EX[id], best = bestOf(id);
  sheet(`${head(esc(e.name), backPlan ? 'backPlan' : '')}<div class="chips">${exIco(e)}<span class="chip">${esc(e.group)}</span><span class="chip">${esc(e.equip)}</span></div>
    ${best ? `<div class="tip">${ic('trophy', 'width="16" style="vertical-align:-3px"')} Egyéni csúcs: <b>${fmt1(best.kg)} kg × ${best.reps}</b></div>` : ''}
    <p class="sec">Így csináld</p><ol class="steps">${e.steps.map(s => `<li><span>${esc(s)}</span></li>`).join('')}</ol>
    <div class="tip"><b>Tipp:</b> ${esc(e.tips)}</div>
    <div class="warn"><b>Gyakori hibák:</b> ${e.mistakes.map(esc).join(' · ')}</div>
    <a class="btn block" style="margin-top:14px;text-decoration:none" href="https://www.youtube.com/results?search_query=${encodeURIComponent(e.name + ' helyes kivitelezés')}" target="_blank" rel="noopener">${ic('play', 'width="16"')} Videók a helyes technikáról</a>
    ${S.active ? `<button class="btn pri block" style="margin-top:8px" data-a="addToSess" data-id="${id}">Hozzáadás a mostani edzéshez</button>` : ''}`, null);
  sheetBackPlan = backPlan;
}
let sheetBackPlan = null;

/* session */
let clockI = null;
function lastSets(exId) { for (let i = S.sessions.length - 1; i >= 0; i--) { const it = (S.sessions[i].items || []).find(x => x.ex === exId); if (it) return it.sets.filter(s => s.done); } return []; }
function mkItem(ex, sets, target, rest) { return { ex, target, rest, sets: Array.from({ length: sets }, () => ({ kg: '', reps: '', done: false })) }; }
function startSession(plan, wi) {
  if (S.active) { openSession(); toast('Már fut egy edzés, itt folytathatod.'); return; }
  const w = plan ? plan.workouts[wi] : null;
  S.active = { id: uid(), name: plan ? `${plan.name} · ${w.name}` : 'Saját edzés', planId: plan ? plan.id : '', start: Date.now(), items: w ? w.items.map(([ex, sets, reps, rest]) => mkItem(ex, sets, reps, rest)) : [] };
  save(); closeSheet(); openSession(); if (!w) pickExercise();
}
function openSession() { $('#session').classList.add('on'); document.body.style.overflow = 'hidden'; renderSession(); clearInterval(clockI); clockI = setInterval(tickClock, 1000); tickClock(); }
function hideSession() { $('#session').classList.remove('on'); document.body.style.overflow = ''; clearInterval(clockI); refresh(); }
function tickClock() { const A = S.active, c = $('#clock'); if (!A || !c) return; const s = Math.floor((Date.now() - A.start) / 1000); c.textContent = `${Math.floor(s / 3600) ? Math.floor(s / 3600) + ':' : ''}${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }
function renderSession() {
  const A = S.active; if (!A) { hideSession(); return; }
  $('#session').innerHTML = `<div class="stop"><button class="x" data-a="sHide" aria-label="Kis méret">${ic('down', 'width="20"')}</button><div class="clock" id="clock">00:00</div><button class="btn pri" data-a="sFinish" style="min-height:42px">Befejezés</button></div>
  <div class="pad"><div><h1 style="font-size:26px">${esc(A.name)}</h1><p class="note" style="margin:4px 0 0">A szürke számok a múltkori eredményeid, ha ugyanannyi, csak pipáld ki.</p></div>
  ${A.items.map((it, i) => { const e = EX[it.ex], prev = lastSets(it.ex), timed = /mp/.test(it.target); return `<div class="card exblock"><div class="ch">${exIco(e)}<button style="flex:1;text-align:left" data-a="exInfo" data-id="${it.ex}"><h3>${esc(e.name)}</h3><small class="note">Cél: ${it.sets.length} × ${esc(it.target)} · pihenő ${it.rest} mp · <span class="link">hogyan?</span></small></button><button class="x" data-a="rmItem" data-i="${i}" aria-label="Gyakorlat eltávolítása">×</button></div>
    <table class="sets"><tr><th>#</th><th>Előző</th><th>kg</th><th>${timed ? 'mp' : 'Ism.'}</th><th></th></tr>
    ${it.sets.map((s, j) => { const p = prev[j] || prev[prev.length - 1]; return `<tr class="${s.done ? 'done' : ''}"><td><b>${j + 1}</b></td><td class="prev">${p ? `${p.kg ? fmt1(p.kg) + '×' : ''}${p.reps || '-'}` : '-'}</td><td><input inputmode="decimal" data-i="${i}" data-j="${j}" data-f="kg" value="${esc(s.kg)}" placeholder="${p && p.kg ? esc(p.kg) : '-'}" aria-label="kg"></td><td><input inputmode="numeric" data-i="${i}" data-j="${j}" data-f="reps" value="${esc(s.reps)}" placeholder="${esc(p && p.reps ? p.reps : (String(it.target).match(/\d+/) || [''])[0])}" aria-label="ismétlés"></td><td><button class="ck" data-a="setDone" data-i="${i}" data-j="${j}" aria-label="Sorozat kész">${ic('check')}</button></td></tr>`; }).join('')}</table>
    <div class="row" style="margin-top:8px"><button class="chip" data-a="addSet" data-i="${i}">+ sorozat</button>${timed ? `<button class="chip" data-a="workT" data-i="${i}">${ic('clock', 'width="14" style="vertical-align:-2px"')} ${esc(it.target)} időzítő</button>` : ''}</div></div>`; }).join('')}
  <button class="btn block" data-a="pickEx">+ Gyakorlat hozzáadása</button>
  <button class="btn block" data-a="sDiscard" style="color:var(--rose);background:none">Edzés elvetése</button></div>`;
  tickClock();
}
$('#session').addEventListener('input', e => {
  const t = e.target; if (!t.dataset.f || !S.active) return;
  S.active.items[+t.dataset.i].sets[+t.dataset.j][t.dataset.f] = t.value.replace(',', '.'); save();
});
function pickExercise() {
  let g = 'Mind';
  const draw = () => { $('#pxl').innerHTML = D.exercises.filter(e => g === 'Mind' || e.group === g).map(e => `<li><button data-a="addToSess" data-id="${e.id}">${exIco(e)}<span class="t">${esc(e.name)}<small>${esc(e.group)} · ${esc(e.equip)}</small></span><span class="r" style="color:var(--rose);display:flex">${PLUS}</span></button></li>`).join(''); };
  sheet(`${head('Gyakorlat hozzáadása')}<div class="scroller" style="padding-top:0" id="pxg">${['Mind'].concat(D.groups).map(x => `<button class="chip ${x === 'Mind' ? 'on' : ''}" data-g="${esc(x)}" style="flex:none">${esc(x)}</button>`).join('')}</div><ul class="rows" id="pxl"></ul>`, () => {
    $('#pxg').onclick = e => { const b = e.target.closest('button'); if (!b) return; g = b.dataset.g; $$('#pxg .chip').forEach(x => x.classList.toggle('on', x === b)); draw(); }; draw();
  });
}

/* timer overlay */
let tm = null;
function runTimer(sec, label, color, onEnd) {
  clearInterval(tm && tm.i); const C = 2 * Math.PI * 88;
  tm = { end: Date.now() + sec * 1000, total: sec, onEnd };
  const o = $('#timer'); o.classList.add('on');
  o.innerHTML = `<div style="padding:20px"><div class="tr"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="88" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="12"/><circle id="tArc" cx="100" cy="100" r="88" fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C} 999"/></svg><div class="tn" id="tNum">${sec}</div></div>
    <p>${esc(label)}</p><div class="row" style="justify-content:center"><button class="btn" data-a="tPlus" style="background:rgba(255,255,255,.18);color:#fff">+15 mp</button><button class="btn pri" data-a="tSkip">Tovább</button></div></div>`;
  const tick = () => { const left = Math.max(0, (tm.end - Date.now()) / 1000); $('#tNum').textContent = Math.ceil(left); $('#tArc').setAttribute('stroke-dasharray', `${left / tm.total * C} 999`); if (left <= 0) endTimer(true); };
  tm.i = setInterval(tick, 200); tick();
}
function endTimer(done) { if (!tm) return; clearInterval(tm.i); const f = tm.onEnd; tm = null; $('#timer').classList.remove('on'); if (done) beep(); if (f) f(); }

function finishSession() {
  const A = S.active; if (!A) return;
  const items = A.items.map(it => ({ ex: it.ex, target: it.target, sets: it.sets.filter(s => s.done) })).filter(it => it.sets.length);
  if (!items.length) { sheet(`${head('Még nincs kész sorozat')}<p>Egyetlen sorozatot sem pipáltál ki. Elvessük az edzést, vagy folytatod?</p><button class="btn pri block" data-a="close">Folytatom</button><button class="btn block" style="margin-top:8px;color:var(--rose)" data-a="sDiscardYes">Elvetem</button>`); return; }
  const min = Math.max(1, Math.min(180, Math.round((Date.now() - A.start) / 60000)));
  const met = items.reduce((a, it) => a + (EX[it.ex].met || 5), 0) / items.length;
  const kcal = r0(met * S.profile.w * min / 60), sets = items.reduce((a, it) => a + it.sets.length, 0), vol = items.reduce((a, it) => a + it.sets.reduce((b, s) => b + (+s.kg || 0) * (+s.reps || 0), 0), 0);
  const sess = { id: A.id, name: A.name, planId: A.planId, start: A.start, min, kcal, sets, vol, items };
  S.sessions.push(sess); day(keyOf(new Date(A.start))).burn.push({ id: uid(), name: A.name, min, kcal, session: A.id });
  S.active = null; save(true); clearInterval(clockI); $('#session').classList.remove('on'); document.body.style.overflow = '';
  confetti(); refresh();
  sheet(`<div style="text-align:center">${mascot('wow', 'style="width:110px;height:110px;margin:6px auto"')}<h2 style="font-size:28px">${esc(say(D.msg.workout))}</h2></div>
    <div class="stats3" style="margin-top:16px"><div class="stat"><b>${min}</b><span>perc</span></div><div class="stat"><b>${sets}</b><span>sorozat</span></div><div class="stat"><b>${fmt(kcal)}</b><span>kcal (becsült)</span></div></div>
    ${vol ? `<p class="note" style="text-align:center">Összesen ${fmt(vol)} kg-ot mozgattál meg${vol >= 1000 ? `, ez kb. ${fmt1(vol / 1000)} kisautó` : vol >= 100 ? `, ez kb. ${fmt(vol / 4)} kiscica` : ''}.</p>` : ''}
    <button class="btn pri block" style="margin-top:12px" data-a="close">Szuper!</button>`);
}
function openSess(id) {
  const s = S.sessions.find(x => x.id === id); if (!s) return;
  sheet(`${head(esc(s.name))}<p class="note" style="margin-top:0">${new Date(s.start).toLocaleString('hu-HU', { dateStyle: 'medium', timeStyle: 'short' })}</p>
    <div class="stats3"><div class="stat"><b>${s.min}</b><span>perc</span></div><div class="stat"><b>${s.sets}</b><span>sorozat</span></div><div class="stat"><b>${fmt(s.kcal)}</b><span>kcal</span></div></div>
    ${s.items.map(it => `<p class="sec">${esc(EX[it.ex] ? EX[it.ex].name : it.ex)}</p><div class="chips">${it.sets.map(st => `<span class="chip">${st.kg ? fmt1(st.kg) + ' kg × ' : ''}${esc(st.reps || '✓')}</span>`).join('')}</div>`).join('')}
    <button class="btn block" style="margin-top:16px;color:var(--rose)" data-a="delSess" data-id="${id}">${ic('trash', 'width="18"')} Edzés törlése</button>`);
}

/* ---------- PROGRESS ---------- */
let statN = 7;
function streakOf(pred) { let best = 0, curS = 0; const keys = Object.keys(S.days).sort(); if (!keys.length) return [0, 0]; let k = keys[0]; const end = todayKey(); while (k <= end) { if (pred(peek(k), k)) { curS++; best = Math.max(best, curS); } else if (k !== end) curS = 0; k = addDays(k, 1); } return [curS, best]; }
function badges() {
  const daysArr = Object.entries(S.days), logged = d => d.entries.length > 0;
  const [, bestLog] = streakOf(logged);
  const waterDays = daysArr.filter(([, d]) => d.water >= S.profile.water).length;
  const protDays = daysArr.filter(([k, d]) => d.entries.length && sum(d.entries).p >= targets(k).p).length;
  const w = S.weights, drop = w.length > 1 ? w[0].kg - w[w.length - 1].kg : 0;
  const any = (f) => daysArr.some(([, d]) => d.entries.some(f));
  return [
    ['Első lépés', 'star', daysArr.some(([, d]) => logged(d))], ['3 napos sorozat', 'flame', bestLog >= 3], ['7 napos sorozat', 'bolt', bestLog >= 7],
    ['Vízimádó', 'drop', waterDays >= 5], ['Fehérjebajnok', 'heart', protDays >= 3], ['Első edzés', 'dumbbell', S.sessions.length >= 1],
    ['10 edzés', 'trophy', S.sessions.length >= 10], ['Szkenner', 'scan', any(e => e.food && e.food.code)], ['−1 kg', 'scale', drop >= 1],
  ];
}
function renderProgress() {
  const t = targets(todayKey()), W = S.weights, curW = W.length ? W[W.length - 1].kg : S.profile.w, startW = W.length ? W[0].kg : S.profile.w, tw = +S.profile.targetW || 0;
  const span = startW - tw, done = span ? Math.max(0, Math.min(1, (startW - curW) / span)) : 0;
  const days = Array.from({ length: statN }, (_, i) => addDays(todayKey(), i - statN + 1));
  const rows = days.map(k => { const d = peek(k), s = sum(d.entries); return Object.assign({ k, logged: d.entries.length > 0, water: d.water, budget: targets(k).budget }, s); });
  const L = rows.filter(r => r.logged), n = L.length || 1, avg = f => L.reduce((a, r) => a + r[f], 0) / n;
  const mx = Math.max(t.budget * 1.25, ...rows.map(r => r.kcal));
  const weeks = Array.from({ length: 8 }, (_, i) => { const ws = addDays(weekStart(), -7 * (7 - i)), we = addDays(ws, 7); return { ws, n: S.sessions.filter(s => { const k = keyOf(new Date(s.start)); return k >= ws && k < we; }).length }; });
  const wmx = Math.max(3, ...weeks.map(w => w.n)), B = badges();
  $('#view').innerHTML = `<div class="ptitle"><h1>Haladás</h1>${mascot('happy', 'style="width:56px;height:56px"')}${meBtn()}</div><div class="pad">
    <div class="card"><div class="ch"><span class="mi" style="background:#5f8f7722;color:#5f8f77">${ic('scale')}</span><h2>Testsúly</h2><button class="plus" data-a="weighIn" aria-label="Súly rögzítése">${PLUS}</button></div>
      <div class="row" style="margin-top:10px;align-items:baseline"><span class="disp" style="font-size:44px">${fmt1(curW)}</span><span class="note">kg</span><span style="margin-left:auto;font-weight:800;color:${curW <= startW ? 'var(--mint)' : 'var(--coral)'}">${W.length > 1 ? (curW - startW > 0 ? '+' : '') + fmt1(curW - startW) + ' kg' : ''}</span></div>
      ${tw ? `<div class="mbar" style="background:var(--card2);height:10px"><i style="width:${done * 100}%;background:linear-gradient(90deg,var(--mint),#84ae97)"></i></div><p class="note" style="margin:6px 0 0">${Math.abs(curW - tw) < .15 ? 'Célba értél! Ünneplés kötelező.' : `Cél: ${fmt1(tw)} kg · még ${fmt1(Math.abs(curW - tw))} kg`}</p>` : ''}
      <div class="fig" style="margin-top:12px"><svg id="wch"></svg></div></div>
    ${photoCard()}
    <div class="card"><div class="ch"><span class="mi" style="background:#9b355322;color:#9b3553">${ic('flame')}</span><h2>Kalória</h2><div class="seg" style="padding:3px"><button data-a="statN" data-n="7" class="${statN === 7 ? 'on' : ''}" style="min-height:32px;padding:0 10px">7 nap</button><button data-a="statN" data-n="30" class="${statN === 30 ? 'on' : ''}" style="min-height:32px;padding:0 10px">30 nap</button></div></div>
      <div class="bars">${rows.map((r, i) => `<div class="b ${!r.logged ? 'none' : r.kcal > r.budget ? 'over' : ''}" title="${esc(r.k)}: ${fmt(r.kcal)} kcal"><i style="height:${r.logged ? r.kcal / mx * 100 : 1.5}%"></i><span>${statN === 7 ? ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'][(parseKey(r.k).getDay() + 6) % 7] : (i % 5 === 0 || i === rows.length - 1 ? parseKey(r.k).getDate() : '')}</span></div>`).join('')}<div class="goal-line" style="bottom:calc(20px + ${t.budget / mx} * (100% - 20px))"><em>cél ${fmt(t.goal)}</em></div></div>
      <div class="stats3" style="margin-top:14px"><div class="stat"><b>${L.length ? fmt(avg('kcal')) : '-'}</b><span>átlag kcal/nap</span></div><div class="stat"><b>${L.filter(r => r.kcal <= r.budget).length}/${L.length}</b><span>nap célon belül</span></div><div class="stat"><b>${L.length ? r0(avg('p')) + ' g' : '-'}</b><span>átlag fehérje</span></div></div>
      ${L.length ? (() => { const e = { p: avg('p') * 4, c: avg('c') * 4, f: avg('f') * 9 }, et = e.p + e.c + e.f || 1; return `<p class="sec">Makró-eloszlás (cél: ${S.profile.sp}/${S.profile.sc}/${S.profile.sf}%)</p><div style="display:flex;height:14px;border-radius:8px;overflow:hidden">${['p', 'c', 'f'].map(k => `<i style="width:${e[k] / et * 100}%;background:var(--${k.toUpperCase()})"></i>`).join('')}</div><div class="row note" style="margin-top:6px;justify-content:space-between"><span>Fehérje ${r0(e.p / et * 100)}%</span><span>Szénhidrát ${r0(e.c / et * 100)}%</span><span>Zsír ${r0(e.f / et * 100)}%</span></div>`; })() : ''}</div>
    <div class="card"><div class="ch"><span class="mi" style="background:#6f93c722;color:#6f93c7">${ic('dumbbell')}</span><h2>Edzések hetente</h2></div>
      <div class="bars" style="height:120px">${weeks.map(w => `<div class="b ${w.n ? '' : 'none'}"><i style="height:${w.n ? w.n / wmx * 100 : 2}%;background:linear-gradient(180deg,#93afd6,var(--F))"></i><span>${parseKey(w.ws).getMonth() + 1}.${parseKey(w.ws).getDate()}.</span></div>`).join('')}</div></div>
    <div class="card"><div class="ch"><span class="mi" style="background:#c99a5c22;color:#c99a5c">${ic('trophy')}</span><h2>Kitüntetések</h2><span class="k">${B.filter(b => b[2]).length}/${B.length}</span></div>
      <div class="badges" style="margin-top:12px">${B.map(([n, icon, got]) => `<div class="badge ${got ? 'got' : ''}"><div class="bi">${ic(icon)}</div>${esc(n)}</div>`).join('')}</div></div>
    ${W.length ? `<div class="card"><div class="ch"><h2>Mérések</h2></div><ul class="items">${W.slice().reverse().slice(0, 12).map(w => `<li><span class="nm" style="padding-top:8px">${parseKey(w.d).toLocaleDateString('hu-HU', { year: 'numeric', month: 'short', day: 'numeric' })}</span><span class="kc">${fmt1(w.kg)} kg</span><button class="x" data-a="delW" data-d="${w.d}" aria-label="Törlés">×</button></li>`).join('')}</ul></div>` : ''}
  </div>`;
  drawWeight();
  const pi = $('#phIn'); if (pi) pi.onchange = e => { const f = e.target.files[0]; e.target.value = ''; addPhoto(f); };
}
const wro = new ResizeObserver(() => drawWeight());
function drawWeight() {
  const s = $('#wch'); if (!s) return; wro.observe(s);
  const W = s.clientWidth, H = s.clientHeight, L = S.weights.slice(-90); if (!W) return;
  if (L.length < 2) { s.innerHTML = `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="currentColor" opacity=".5" font-size="14">Két mérés után itt rajzolódik ki a görbe</text>`; return; }
  const v = L.map(x => x.kg).concat(S.profile.targetW ? [+S.profile.targetW] : []), mn = Math.min(...v) - .6, mx = Math.max(...v) + .6, pl = 38, pr = 10, pt = 10, pb = 24;
  const t0 = parseKey(L[0].d).getTime(), t1 = parseKey(L[L.length - 1].d).getTime() || t0 + 1;
  const X = d => pl + (parseKey(d).getTime() - t0) / Math.max(1, t1 - t0) * (W - pl - pr), Y = k => pt + (mx - k) * (H - pt - pb) / (mx - mn);
  const pts = L.map(w => `${X(w.d).toFixed(1)},${Y(w.kg).toFixed(1)}`), tw = +S.profile.targetW;
  s.innerHTML = `<defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f8f77" stop-opacity=".35"/><stop offset="1" stop-color="#5f8f77" stop-opacity="0"/></linearGradient></defs>
    <g font-size="11" fill="currentColor" opacity=".55">${[mx - .6, (mx + mn) / 2, mn + .6].map(k => `<text x="${pl - 6}" y="${Y(k) + 4}" text-anchor="end">${fmt1(k)}</text>`).join('')}
    <text x="${pl}" y="${H - 5}">${parseKey(L[0].d).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' })}</text><text x="${W - pr}" y="${H - 5}" text-anchor="end">${parseKey(L[L.length - 1].d).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' })}</text></g>
    ${tw ? `<line x1="${pl}" x2="${W - pr}" y1="${Y(tw)}" y2="${Y(tw)}" stroke="#9b3553" stroke-dasharray="5 5" opacity=".6"/><text x="${W - pr}" y="${Y(tw) - 5}" text-anchor="end" font-size="11" fill="#9b3553" font-weight="700">cél</text>` : ''}
    <path d="M${pts[0]} L${pts.join(' L')} L${X(L[L.length - 1].d)},${H - pb} L${pl},${H - pb}Z" fill="url(#wg)"/>
    <polyline points="${pts.join(' ')}" fill="none" stroke="#5f8f77" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    ${W > 360 || L.length < 20 ? L.map(w => `<circle cx="${X(w.d)}" cy="${Y(w.kg)}" r="3.5" fill="#fff" stroke="#5f8f77" stroke-width="2"/>`).join('') : ''}`;
}

/* ---------- ME ---------- */
/* ---------- JOURNAL (Napló) ---------- */
const MOODS = [['szuper', 'Szuper', 5, '#d9963a'], ['jol', 'Jól', 4, '#5f8f77'], ['meg', 'Megvagyok', 3, '#6f93c7'], ['faradt', 'Fáradt', 2, '#8c6b9e'], ['nehez', 'Nehéz nap', 1, '#9b3553']];
const MOOD = Object.fromEntries(MOODS.map(m => [m[0], m]));
const JTAGS = ['Munka', 'Edzés', 'Pihenés', 'Randi', 'Család', 'Barátok', 'Cicázás', 'Sorozat', 'Séta', 'Kirándulás', 'Finom kaja', 'Tanulás', 'Takarítás', 'Rossz alvás', 'Stressz', 'Fejfájás', 'Beteg', 'Menstruáció', 'Ünnep', 'Utazás'];
function face(id, sz = 40) {
  const m = MOOD[id] || MOODS[2], c = m[3], k = '#2a1420';
  const eyes = id === 'faradt' ? `<path d="M13 19q3 2.4 6 0M27 19q3 2.4 6 0" stroke="${k}" stroke-width="2.2" fill="none" stroke-linecap="round"/>` : `<circle cx="16" cy="18.5" r="2.4" fill="${k}"/><circle cx="30" cy="18.5" r="2.4" fill="${k}"/>`;
  const mouth = { szuper: `<path d="M14 26q9 10 18 0z" fill="${k}"/>`, jol: `<path d="M15 27q8 6.5 16 0" stroke="${k}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`, meg: `<path d="M16 29h14" stroke="${k}" stroke-width="2.4" stroke-linecap="round"/>`,
    faradt: `<path d="M17 30q6-3.5 12 0" stroke="${k}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`, nehez: `<path d="M15 31q8-7 16 0" stroke="${k}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M33 20q2 4 0 6q-2-2 0-6z" fill="#8fb4e0"/>` }[m[0]];
  return `<svg viewBox="0 0 46 46" width="${sz}" height="${sz}" aria-hidden="true"><circle cx="23" cy="23" r="21" fill="${c}"/><circle cx="23" cy="23" r="21" fill="url(#fg)" opacity=".55"/><ellipse cx="11" cy="25" rx="3.4" ry="2.2" fill="#fff" opacity=".28"/><ellipse cx="35" cy="25" rx="3.4" ry="2.2" fill="#fff" opacity=".28"/>${eyes}${mouth}</svg>`;
}
const FACEDEFS = '<svg width="0" height="0" style="position:absolute"><defs><radialGradient id="fg" cx="35%" cy="25%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></radialGradient></defs></svg>';
const jOf = k => { const d = S.days[k]; return d && d.j ? d.j : {}; };
const hasJ = k => { const d = S.days[k]; return !!(d && (d.mood || (d.j && (d.j.txt || d.j.gr || d.j.best || (d.j.tags || []).length || d.j.e || d.j.sl)))); };
let jDay = todayKey(), jMon = todayKey().slice(0, 7), jMore = 8, jT = null;
function jSet(f, v) { const d = day(jDay); d.j = d.j || {}; if (v == null || v === '' || (Array.isArray(v) && !v.length)) delete d.j[f]; else d.j[f] = v; if (!Object.keys(d.j).length) delete d.j; save(); }
function dots(f, val, n, lab) {
  return `<div class="jrow"><span>${lab}</span><div class="jdots" role="group" aria-label="${lab}">${Array.from({ length: n }, (_, i) => `<button data-a="jDot" data-f="${f}" data-v="${i + 1}" class="${val >= i + 1 ? 'on' : ''}" aria-label="${lab}: ${i + 1}"></button>`).join('')}</div></div>`;
}
function moodChart(days) {
  const W = 320, Hh = 120, pl = 8, pr = 8, pt = 10, pb = 18, xs = i => pl + i * (W - pl - pr) / (days.length - 1), ys = v => pt + (5 - v) * (Hh - pt - pb) / 4;
  const ln = (f, col) => { let p = '', open = false; days.forEach((k, i) => { const d = S.days[k], v = f === 'm' ? (d && d.mood ? MOOD[d.mood][2] : 0) : (d && d.j && d.j.e) || 0; if (v) { p += `${open ? 'L' : 'M'}${xs(i).toFixed(1)} ${ys(v).toFixed(1)}`; open = true; } }); return p ? `<path d="${p}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` : ''; };
  const pts = days.map((k, i) => { const d = S.days[k]; return d && d.mood ? `<circle cx="${xs(i).toFixed(1)}" cy="${ys(MOOD[d.mood][2]).toFixed(1)}" r="3.6" fill="${MOOD[d.mood][3]}" stroke="var(--card)" stroke-width="1.5"/>` : ''; }).join('');
  return `<svg viewBox="0 0 ${W} ${Hh}" class="jchart" role="img" aria-label="Hangulat és energia az elmúlt 30 napban">${[1, 2, 3, 4, 5].map(v => `<line x1="${pl}" x2="${W - pr}" y1="${ys(v)}" y2="${ys(v)}" stroke="var(--line)" stroke-dasharray="${v === 3 ? '0' : '3 4'}"/>`).join('')}
    ${ln('e', 'rgba(201,154,92,.75)')}${ln('m', 'var(--rose)')}${pts}<text x="${pl}" y="${Hh - 3}" font-size="10" fill="var(--mut)">${parseKey(days[0]).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' })}</text><text x="${W - pr}" y="${Hh - 3}" font-size="10" fill="var(--mut)" text-anchor="end">ma</text></svg>`;
}
function renderJournal() {
  const k0 = todayKey(); if (jDay > k0) jDay = k0;
  const d = peek(jDay), j = jOf(jDay), isT = jDay === k0, m = d.mood ? MOOD[d.mood] : null;
  const dl = isT ? 'Ma' : jDay === addDays(k0, -1) ? 'Tegnap' : parseKey(jDay).toLocaleDateString('hu-HU', { month: 'long', day: 'numeric', weekday: 'short' });
  const reply = d.mood ? D.msg.moodReply[d.mood][d.moodR || 0] : '';
  // review data
  const last30 = Array.from({ length: 30 }, (_, i) => addDays(k0, i - 29)), withM = last30.filter(k => peek(k).mood);
  const cnt = {}; withM.forEach(k => cnt[peek(k).mood] = (cnt[peek(k).mood] || 0) + 1); const top = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0];
  const sl = last30.map(k => jOf(k).sl).filter(Boolean), en = last30.map(k => jOf(k).e).filter(Boolean), avg = L => L.length ? L.reduce((a, b) => a + b, 0) / L.length : 0;
  const tg = {}; last30.forEach(k => (jOf(k).tags || []).forEach(t => tg[t] = (tg[t] || 0) + 1)); const topT = Object.entries(tg).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const [y, mo] = jMon.split('-').map(Number), first = new Date(y, mo - 1, 1, 12), start = addDays(keyOf(first), -((first.getDay() + 6) % 7));
  const cal = Array.from({ length: 42 }, (_, i) => addDays(start, i)).filter((k, i) => i < 35 || addDays(start, 35).startsWith(jMon));
  const ago1 = [[addDays(k0, -365), 'Egy éve ma'], [addDays(k0, -30), 'Egy hónapja ma'], [addDays(k0, -7), 'Egy hete ma']].find(([k]) => hasJ(k) && (jOf(k).txt || jOf(k).best || jOf(k).gr));
  const entries = Object.keys(S.days).filter(k => k <= k0 && hasJ(k)).sort().reverse();
  const snip = k => { const jj = jOf(k); return jj.txt || jj.best || jj.gr || ''; };
  $('#view').innerHTML = `<div class="jbg" aria-hidden="true"><i></i><i></i><i></i></div>${FACEDEFS}<div class="ptitle"><h1>Napló</h1>${mascot(m && m[2] <= 2 ? 'sleepy' : 'happy', 'style="width:52px;height:52px"')}</div><div class="pad">
    <div class="gl jnav"><button class="x" data-a="jDay" data-v="-1" aria-label="Előző nap">${ic('left', 'width="18"')}</button><b>${dl}</b><button class="x" data-a="jDay" data-v="1" aria-label="Következő nap" ${isT ? 'disabled style="opacity:.3"' : ''}>${ic('right', 'width="18"')}</button></div>
    <div class="gl"><h2 class="jh">${isT ? 'Hogy érzed magad ma?' : 'Hogy érezted magad?'}</h2>
      <div class="jfaces">${MOODS.map(([id, n]) => `<button data-a="jMood" data-m="${id}" class="${d.mood === id ? 'on' : ''}" aria-pressed="${d.mood === id}">${face(id, 46)}<span>${n}</span></button>`).join('')}</div>
      ${reply ? `<p class="jreply">${mascot('wink', 'style="width:34px;height:34px;flex:none"')}<span>${esc(reply)}</span></p>` : ''}</div>
    <div class="gl">${dots('e', j.e || 0, 5, 'Energia')}${dots('st', j.st || 0, 5, 'Stressz')}
      <div class="jrow"><span>Alvás</span><div class="stepper sm"><button data-a="jSleep" data-d="-0.5" aria-label="Kevesebb alvás">${MINUS}</button><b>${j.sl ? fmt1(j.sl) + ' óra' : 'nincs megadva'}</b><button data-a="jSleep" data-d="0.5" aria-label="Több alvás">${PLUS}</button></div></div></div>
    <div class="gl"><h2 class="jh">Mi volt ma?</h2><div class="chips">${JTAGS.map(t => `<button class="chip ${(j.tags || []).includes(t) ? 'on' : ''}" data-a="jTag" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div></div>
    <div class="gl"><label>Milyen napod volt?<textarea data-jf="txt" rows="4" maxlength="2000" placeholder="Írd le pár mondatban, csak neked szól.">${esc(j.txt || '')}</textarea></label>
      <label style="margin-top:12px">A nap legjobb pillanata<input data-jf="best" maxlength="140" value="${esc(j.best || '')}" placeholder="pl. a reggeli kávé Yukival az ölemben"></label>
      <label style="margin-top:12px">Ma hálás vagyok…<input data-jf="gr" maxlength="140" value="${esc(j.gr || '')}" placeholder="egy dolog is elég"></label>
      <p class="note" style="margin:10px 0 0">${ic('check', 'width="14" style="vertical-align:-2px"')} Magától mentődik. A napló csak ezen a telefonon van.</p></div>
    <p class="sec" style="padding-left:4px;margin-top:22px">Visszanézés</p>
    ${ago1 ? `<button class="gl jago" data-a="jGo" data-k="${ago1[0]}"><span class="lbl">${ago1[1]}</span>${peek(ago1[0]).mood ? face(peek(ago1[0]).mood, 30) : ''}<q>${esc(snip(ago1[0]).slice(0, 160))}</q></button>` : ''}
    <div class="gl"><div class="ch"><button class="x" data-a="jMon" data-v="-1" aria-label="Előző hónap">${ic('left', 'width="18"')}</button><h2 style="text-align:center;font-size:18px">${first.toLocaleDateString('hu-HU', { year: 'numeric', month: 'long' })}</h2><button class="x" data-a="jMon" data-v="1" aria-label="Következő hónap">${ic('right', 'width="18"')}</button></div>
      <div class="jcal">${['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'].map(x => `<span class="wd">${x}</span>`).join('')}${cal.map(k => { const dd = peek(k), mm = dd.mood ? MOOD[dd.mood] : null, fut = k > k0; return `<button data-a="jGo" data-k="${k}" class="${k.startsWith(jMon) ? '' : 'out'} ${k === jDay ? 'sel' : ''}" ${fut ? 'disabled' : ''} aria-label="${parseKey(k).toLocaleDateString('hu-HU', { month: 'long', day: 'numeric' })}${mm ? ': ' + mm[1] : ''}">${mm ? face(mm[0], 26) : `<i>${parseKey(k).getDate()}</i>`}${!mm && hasJ(k) ? '<b></b>' : ''}</button>`; }).join('')}</div></div>
    <div class="gl"><h2 class="jh">Az elmúlt 30 nap</h2>
      ${withM.length >= 2 ? `${moodChart(last30)}<div class="row note" style="gap:14px;margin-top:4px"><span><i class="lg" style="background:var(--rose)"></i>Hangulat</span><span><i class="lg" style="background:#c99a5c"></i>Energia</span></div>` : '<p class="note">Pár nap után itt látod majd, hogyan alakul a hangulatod.</p>'}
      <div class="stats3" style="margin-top:12px"><div class="stat">${top ? face(top[0], 30) : '<b>-</b>'}<span>${top ? `leggyakrabban: ${MOOD[top[0]][1].toLowerCase()}` : 'hangulat'}</span></div><div class="stat"><b>${sl.length ? fmt1(avg(sl)) : '-'}</b><span>óra alvás átlag</span></div><div class="stat"><b>${en.length ? fmt1(avg(en)) : '-'}</b><span>energia (1-5)</span></div></div>
      ${topT.length ? `<p class="note" style="margin:12px 0 0">Leggyakrabban: ${topT.map(([t, n]) => `<b>${esc(t)}</b> (${n})`).join(', ')}</p>` : ''}</div>
    <div class="gl"><h2 class="jh">Bejegyzések</h2>${entries.length ? `<ul class="jlist">${entries.slice(0, jMore).map(k => { const dd = peek(k), jj = jOf(k); return `<li><button data-a="jGo" data-k="${k}">${dd.mood ? face(dd.mood, 34) : `<span class="jnf">${ic('pen', 'width="16"')}</span>`}<span class="t"><b>${parseKey(k).toLocaleDateString('hu-HU', { month: 'long', day: 'numeric', weekday: 'long' })}</b><small>${esc(snip(k).slice(0, 90) || (jj.tags || []).join(', ') || (dd.mood ? MOOD[dd.mood][1] : ''))}</small></span></button></li>`; }).join('')}</ul>${entries.length > jMore ? '<button class="btn ghost block" data-a="jMoreB">Régebbiek</button>' : ''}` : '<p class="note">Még nincs bejegyzés. Az első mindig a legszebb.</p>'}</div>
  </div>`;
  $$('[data-jf]').forEach(el => el.oninput = () => { clearTimeout(jT); const f = el.dataset.jf, v = el.value.trim(); jT = setTimeout(() => jSet(f, v), 400); });
  $$('[data-jf]').forEach(el => el.onblur = () => { clearTimeout(jT); jSet(el.dataset.jf, el.value.trim()); });
}
const JA = {
  jDay: el => { jDay = addDays(jDay, +el.dataset.v); if (jDay > todayKey()) jDay = todayKey(); jMon = jDay.slice(0, 7); renderJournal(); },
  jGo: el => { jDay = el.dataset.k; jMon = jDay.slice(0, 7); renderJournal(); scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); },
  jMon: el => { const [y, m] = jMon.split('-').map(Number); jMon = keyOf(new Date(y, m - 1 + +el.dataset.v, 1, 12)).slice(0, 7); renderJournal(); },
  jMood: el => { const d = day(jDay), m = el.dataset.m; if (d.mood === m) { delete d.mood; delete d.moodR; } else { d.mood = m; d.moodR = Math.floor(Math.random() * D.msg.moodReply[m].length); } save(); renderJournal(); },
  jDot: el => { const f = el.dataset.f, v = +el.dataset.v; jSet(f, jOf(jDay)[f] === v ? null : v); renderJournal(); },
  jSleep: el => { const v = jOf(jDay).sl || 7.5, n = Math.max(0, Math.min(14, (jOf(jDay).sl ? v + +el.dataset.d : 7.5))); jSet('sl', n || null); renderJournal(); },
  jTag: el => { const t = el.dataset.t, L = (jOf(jDay).tags || []).slice(), i = L.indexOf(t); if (i >= 0) L.splice(i, 1); else L.push(t); jSet('tags', L); renderJournal(); },
  jMoreB: () => { jMore += 20; renderJournal(); },
  goJournal: () => { jDay = sel; jMon = jDay.slice(0, 7); location.hash = 'naplo'; },
};

function renderMe() {
  const p = S.profile, t = targets(todayKey());
  const opt = (v, list) => list.map(([val, n]) => `<option value="${val}" ${String(v) === String(val) ? 'selected' : ''}>${n}</option>`).join('');
  $('#view').innerHTML = `<div class="ptitle"><h1>${esc(p.name)}</h1>${mascot('wink', 'style="width:60px;height:60px"')}</div><div class="pad">
    <div class="stats3"><div class="stat"><b>${fmt(t.goal)}</b><span>kcal napi cél</span></div><div class="stat"><b>${fmt(t.tdee)}</b><span>kcal energiaigény</span></div><div class="stat"><b>${r0(t.goal * p.sp / 400)} g</b><span>fehérje cél</span></div></div>
    <div class="card"><div class="ch"><h2>Adatok és célok</h2></div><form id="pf" class="grid2" style="margin-top:12px">
      <label style="grid-column:1/-1">Név<input name="name" value="${esc(p.name)}" maxlength="30"></label>
      <label>Nem<select name="sex">${opt(p.sex, [['f', 'Nő'], ['m', 'Férfi']])}</select></label>
      <label>Életkor<input name="age" type="number" inputmode="numeric" value="${p.age}"></label>
      <label>Magasság (cm)<input name="h" type="number" inputmode="numeric" value="${p.h}"></label>
      <label>Testsúly (kg)<input name="w" type="number" inputmode="decimal" step="0.1" value="${p.w}"></label>
      <label>Célsúly (kg)<input name="targetW" type="number" inputmode="decimal" step="0.1" value="${p.targetW}"></label>
      <label>Napi víz (ml)<input name="water" type="number" inputmode="numeric" step="250" value="${p.water}"></label>
      <label style="grid-column:1/-1">Aktivitás<select name="act">${opt(p.act, [[1.2, 'Főleg ülő munka'], [1.375, 'Enyhén aktív (heti 1-3 mozgás)'], [1.55, 'Aktív (heti 3-5 edzés)'], [1.725, 'Nagyon aktív']])}</select></label>
      <label style="grid-column:1/-1">Cél<select name="goal">${opt(p.goal, [[-500, 'Fogyás (kb. −0,5 kg/hét)'], [-300, 'Kíméletes fogyás (kb. −0,3 kg/hét)'], [0, 'Súlytartás'], [250, 'Izomépítés']])}</select></label>
      <label>Fehérje %<input name="sp" type="number" inputmode="numeric" value="${p.sp}"></label>
      <label>Szénhidrát %<input name="sc" type="number" inputmode="numeric" value="${p.sc}"></label>
      <label>Zsír %<input name="sf" type="number" inputmode="numeric" value="${p.sf}"></label>
      <label>Saját kcal-cél<input name="kcalOverride" type="number" inputmode="numeric" step="10" value="${p.kcalOverride || ''}" placeholder="automatikus"></label>
      <label style="grid-column:1/-1;display:flex;align-items:center;gap:10px;color:var(--ink)"><input type="checkbox" name="addBurn" ${p.addBurn ? 'checked' : ''} style="width:24px;min-height:24px;accent-color:var(--rose)"> A mozgással égetett kalória növelje a napi keretet</label>
    </form><p class="note" id="pnote">${+p.sp + +p.sc + +p.sf === 100 ? 'Minden módosítás azonnal mentődik.' : 'A makró-százalékok összege legyen 100.'}</p></div>
    ${PUSH_ID || S.inbox.length ? `<div class="card"><div class="ch"><span class="mi">${ic('bell')}</span><h2>Üzenetek</h2></div>
      ${PUSH_ID ? (() => { const st = pushState(); return `<p class="note">${{ on: 'Értesítések bekapcsolva, az üzenetek akkor is megérkeznek, ha az app zárva van.', ask: 'Kapcsold be, és értesítésként kapod a kedves üzeneteket.', install: 'Az értesítésekhez előbb add hozzá az appot a főképernyőhöz (Safari: Megosztás → Főképernyőhöz adás), és onnan nyisd meg.', denied: 'Az értesítések tiltva vannak. iPhone: Beállítások → Értesítések → ❤️.', unsupported: 'Ez a böngésző nem támogatja az értesítéseket.' }[st] || ''}</p>${st === 'ask' ? '<button class="btn pri" data-a="pushOn">Értesítések bekapcsolása</button>' : ''}`; })() : ''}
      ${S.inbox.length ? `<ul class="items">${S.inbox.slice(0, 20).map(m => `<li><span class="nm" style="padding:6px 0">${m.title ? `<b>${esc(m.title)}</b><br>` : ''}${esc(m.body)}<small>${new Date(m.t).toLocaleString('hu-HU', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</small></span></li>`).join('')}</ul>` : ''}</div>` : ''}
    <div class="card"><div class="ch"><h2>Biztonsági mentés</h2></div><p class="note">Minden adat csak ezen a telefonon tárolódik. Havonta egyszer érdemes elmenteni egy fájlba (pl. iCloud Drive-ra). A fotókkal együtt nagyobb lesz a fájl.</p>
      <div class="row"><button class="btn pri" data-a="export">Mentés fájlba</button><button class="btn" data-a="exportP">Mentés fotókkal</button><label class="btn" style="color:var(--ink);font-size:16px">Visszatöltés<input type="file" accept="application/json,.json" id="imp" hidden></label></div></div>
    <div class="card" style="text-align:center">${mascot('happy', 'style="width:70px;height:70px;margin:0 auto"')}<p style="margin:6px 0 0;font-family:Fraunces,serif;font-size:19px">Készült szeretettel, csak neked.</p>
      <p class="note">Nyuszi, a kabala minden nap drukkol. Koppints rá a főoldalon egy viccért.<br>Online termékadatok: <a class="link" href="https://world.openfoodfacts.org" target="_blank" rel="noopener">Open Food Facts</a> (ODbL).</p>
      <button class="btn" style="color:var(--rose);background:none;margin-top:4px" data-a="wipe">Minden adat törlése</button></div>
  </div>`;
  $('#pf').addEventListener('input', e => {
    const el = e.target, k = el.name; if (!k) return;
    S.profile[k] = el.type === 'checkbox' ? el.checked : ['name', 'sex'].includes(k) ? el.value : (el.value === '' ? 0 : +el.value);
    save(); const ok = +S.profile.sp + +S.profile.sc + +S.profile.sf === 100; $('#pnote').textContent = ok ? 'Mentve.' : 'A makró-százalékok összege legyen 100.';
    if (k === 'name') $('.ptitle h1').textContent = S.profile.name;
  });
  $('#pf').addEventListener('change', () => {
    const t2 = targets(todayKey()), b = $$('.ptitle + .pad .stats3 .stat b');
    if (b.length === 3) { b[0].textContent = fmt(t2.goal); b[1].textContent = fmt(t2.tdee); b[2].textContent = r0(t2.goal * S.profile.sp / 400) + ' g'; }
  });
  $('#imp').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const j = JSON.parse(await f.text()); if (!j || !j.profile || !j.days) throw 0;
      const ph = Array.isArray(j.photos) ? j.photos : []; delete j.photos;
      if (j.homeData) { disconnectH(); H = normH(j.homeData); saveH(); delete j.homeData; }
      localStorage.setItem(KEY, JSON.stringify(j)); S = loadState(); save(true);
      let n = 0;
      for (const p of ph) { if (!/^data:image\/jpeg;base64,/.test(p.img || '') || !/^data:image\/jpeg;base64,/.test(p.th || '')) continue; const blob = await (await fetch(p.img)).blob(), thumb = await (await fetch(p.th)).blob(); await PDB.put({ id: String(p.id), d: String(p.d), t: +p.t || 0, pose: String(p.pose || ''), note: String(p.note || ''), blob, thumb }); n++; }
      if (n) await loadPhotos();
      connectH(); toast(n ? `Visszatöltve, ${n} fotóval!` : 'Visszatöltve!'); route();
    } catch (err) { toast('Ez nem egy érvényes mentésfájl.'); }
  };
}

/* ---------- onboarding ---------- */
function onboarding() {
  const o = document.createElement('div'); o.className = 'onb';
  o.innerHTML = `<div class="in">${mascot('wow')}<h1>Szia, ${esc(S.profile.name)}!</h1><p>Ez az app csak a tiéd. Én Nyuszi vagyok, és ezentúl drukkolok neked minden falatnál, minden pohár víznél és minden guggolásnál.</p>
    <p style="font-size:15px;opacity:.85">Mondj magadról pár dolgot, hogy kiszámolhassam a napi célodat:</p>
    <form id="ob" class="grid2"><label style="grid-column:1/-1">Hogy szólítsalak?<input name="name" value="${esc(S.profile.name)}" maxlength="30"></label>
      <label>Életkor<input name="age" type="number" inputmode="numeric" value="${S.profile.age}" required></label><label>Magasság (cm)<input name="h" type="number" inputmode="numeric" value="${S.profile.h}" required></label>
      <label>Testsúly (kg)<input name="w" type="number" inputmode="decimal" step="0.1" value="${S.profile.w}" required></label><label>Célsúly (kg)<input name="targetW" type="number" inputmode="decimal" step="0.1" value="${S.profile.targetW}"></label>
      <label style="grid-column:1/-1">Mennyit mozogsz?<select name="act"><option value="1.2">Főleg ülök</option><option value="1.375" selected>Hetente 1-3× mozgok</option><option value="1.55">Hetente 3-5× edzek</option><option value="1.725">Nagyon aktív vagyok</option></select></label>
      <label style="grid-column:1/-1">Mi a cél?<select name="goal"><option value="-500">Fogyás</option><option value="-300" selected>Kíméletes fogyás</option><option value="0">Formában maradni</option><option value="250">Izomépítés</option></select></label>
      <button class="btn block" style="grid-column:1/-1;margin-top:6px">Kezdjük!</button></form>
    <p style="font-size:13px;opacity:.8">Az adataid csak ezen a telefonon tárolódnak.</p>
    ${DB_URL ? '<button type="button" id="obJoin" style="color:#fff;font-weight:700;text-decoration:underline;margin-top:6px">Nem Niki vagyok, csak a közös cicanaplóhoz csatlakozom</button>' : ''}</div>`;
  document.body.appendChild(o);
  const oj = $('#obJoin', o); if (oj) oj.onclick = () => { o.remove(); openJoin(true); };
  $('#ob', o).onsubmit = e => {
    e.preventDefault(); const x = Object.fromEntries(new FormData(e.target));
    Object.assign(S.profile, { name: x.name.trim() || 'Niki', age: +x.age, h: +x.h, w: +x.w, targetW: +x.targetW || 0, act: +x.act, goal: +x.goal, onboarded: true });
    if (!S.weights.length) S.weights.push({ d: todayKey(), kg: r1(+x.w) });
    save(true); o.remove(); route(); confetti(); toast(`Üdv itthon, ${S.profile.name}!`);
  };
}

/* ---------- OTTHON: cat feeding, litter, work schedule ----------
   Shared between two phones through Firebase Realtime Database (REST + EventSource stream).
   Data lives under /h/<household code>; the code is long and random, never stored in the repo. */
const DB_URL = String((window.APPCONFIG || {}).firebaseDbUrl || '').trim().replace(/\/+$/, '');
const HKEY = 'niki-app:home', HQKEY = 'niki-app:homeq';
const SLOTS = [['reggel', 'Reggel', 'sun'], ['del', 'Dél', 'bowl'], ['este', 'Este', 'moon']];
const SHIFT_COL = ['#c99a5c', '#9b3553', '#41587f', '#5f8f77', '#8c6b9e', '#c97b63', '#6f93c7'];
function homeDefaults() {
  return { names: { n: 'Niki', p: 'Laci' },
    cats: { yuki: { name: 'Yuki', o: 1 }, hina: { name: 'Hina', o: 2 } },
    types: { de: { name: 'Délelőtt', ab: 'DE', from: '06:00', to: '14:00', col: 0, o: 1 }, du: { name: 'Délután', ab: 'DU', from: '14:00', to: '22:00', col: 1, o: 2 },
      ej: { name: 'Éjszaka', ab: 'ÉJ', from: '22:00', to: '06:00', col: 2, o: 3 }, sz: { name: 'Szabadnap', ab: 'SZ', from: '', to: '', col: 3, o: 4 }, ev: { name: 'Szabadság', ab: 'SZB', from: '', to: '', col: 4, o: 5 } },
    feed: {}, litter: {}, shifts: {}, todos: {}, chores: choreDefaults(), choreLog: {}, cs: 1, dates: {} };
}
const CHORE_DEF = [['mosogatas', 'Mosogatás', 1], ['konyha', 'Konyhapult, tűzhely', 3], ['szemet', 'Szemét levitele', 2], ['mosas', 'Mosás', 4], ['porszivo', 'Porszívózás', 7],
  ['felmosas', 'Felmosás', 7], ['furdo', 'Fürdőszoba', 7], ['agynemu', 'Ágyneműcsere', 14], ['viragok', 'Virágok locsolása', 4], ['bevasarlas', 'Nagybevásárlás', 7]];
function choreDefaults() { return Object.fromEntries(CHORE_DEF.map(([id, name, every], i) => [id, { name, every, o: i + 1 }])); }
function normH(d) {
  d = d && typeof d === 'object' ? d : {};
  return { names: (x => (x.p === 'Párom' && (x.p = 'Laci'), x))(Object.assign({ n: 'Niki', p: 'Laci' }, d.names)), cats: d.cats || {}, types: d.types || {}, feed: d.feed || {}, litter: d.litter || {}, shifts: d.shifts || {}, coupons: d.coupons || {}, cpool: d.cpool || {}, quiz: d.quiz || {}, notes: d.notes || {}, bucket: d.bucket || {}, todos: d.todos || {}, chores: d.chores || (d.cs ? {} : choreDefaults()), choreLog: d.choreLog || {}, cs: d.cs || 0, dates: d.dates || {} };
}
let H = (() => { try { const x = JSON.parse(localStorage.getItem(HKEY)); if (x) return normH(x); } catch (e) {} return homeDefaults(); })();
let HQ = (() => { try { return JSON.parse(localStorage.getItem(HQKEY)) || {}; } catch (e) { return {}; } })();
const saveH = () => { try { localStorage.setItem(HKEY, JSON.stringify(H)); } catch (e) {} };
const saveHQ = () => { try { localStorage.setItem(HQKEY, JSON.stringify(HQ)); } catch (e) {} };
const homeOn = () => !!(DB_URL && S.home && S.home.code);
let sumT = null, sumLast = '';
function pushSum(now) {
  if (!S.wsum || !homeOn() || meK() !== 'n') return;
  clearTimeout(sumT); sumT = setTimeout(async () => {
    const k = todayKey(), t = targets(k), d = peek(k), s = sum(d.entries);
    const v = { d: k, kcal: r0(s.kcal), budget: r0(t.budget), burned: r0(t.burned), p: r0(s.p), pt: r0(t.p), water: d.water || 0, wg: S.profile.water, mood: d.mood || null };
    const js = JSON.stringify(v); if (js === sumLast) return; sumLast = js;
    try { const r = await fetch(`${DB_URL}/h/${S.home.code}/sum/n.json`, { method: 'PUT', body: JSON.stringify(Object.assign(v, { t: Date.now() })) }); if (!r.ok) throw 0; } catch (e) { sumLast = ''; }
  }, now ? 50 : 2500);
}
const getPath = (o, p) => p.split('/').filter(Boolean).reduce((x, k) => x == null ? undefined : x[k], o);
function setPath(o, p, v) {
  const ks = p.split('/').filter(Boolean); let x = o;
  for (let i = 0; i < ks.length - 1; i++) { if (!x[ks[i]] || typeof x[ks[i]] !== 'object') x[ks[i]] = {}; x = x[ks[i]]; }
  const k = ks[ks.length - 1]; if (v == null) delete x[k]; else x[k] = v;
}
// queue a change; Firebase rejects a multi-path update whose paths overlap, so merge them here
function qAdd(p, v) {
  for (const k of Object.keys(HQ)) if (k.startsWith(p + '/')) delete HQ[k];
  const anc = Object.keys(HQ).find(k => p.startsWith(k + '/'));
  if (anc) HQ[anc] = JSON.parse(JSON.stringify(getPath(H, anc) ?? null)); else HQ[p] = v;
}
function hput(map) {
  for (const [p, v] of Object.entries(map)) { setPath(H, p, v); if (homeOn()) qAdd(p, v); }
  saveH(); if (homeOn()) { saveHQ(); flushH(); }
  homeChanged();
}
const hset = (p, v) => hput({ [p]: v });
let flushing = false, syncSt = '', es = null;
function setSync(s) { if (s === syncSt) return; syncSt = s; const el = $('#syncLine'); if (el) el.outerHTML = syncLine(); }
async function flushH() {
  if (!homeOn() || flushing || !Object.keys(HQ).length) return;
  flushing = true; const batch = HQ; HQ = {}; saveHQ();
  try { const r = await fetch(`${DB_URL}/h/${S.home.code}.json`, { method: 'PATCH', body: JSON.stringify(batch) }); if (!r.ok) throw r.status; }
  catch (e) { for (const [p, v] of Object.entries(batch)) if (!(p in HQ) && !Object.keys(HQ).some(k => k.startsWith(p + '/') || p.startsWith(k + '/'))) HQ[p] = v; saveHQ(); setSync('off'); }
  flushing = false;
  if (Object.keys(HQ).length && syncSt !== 'off') flushH();
}
function applyRemote(type, path, data) {
  if (type === 'put') {
    if (path === '/') { H = normH(data); for (const [p, v] of Object.entries(HQ)) setPath(H, p, v); }
    else setPath(H, path, data);
  } else if (type === 'patch') for (const [k, v] of Object.entries(data || {})) setPath(H, path.replace(/\/$/, '') + '/' + k, v);
  saveH(); homeChanged();
}
function connectH() {
  if (!homeOn() || es) return;
  try { es = new EventSource(`${DB_URL}/h/${S.home.code}.json`); } catch (e) { es = null; return; }
  const on = ev => { try { const m = JSON.parse(ev.data); if (m) { applyRemote(ev.type, m.path, m.data); setSync('ok'); } } catch (e) {} };
  es.addEventListener('put', on); es.addEventListener('patch', on);
  es.addEventListener('cancel', () => { setSync('off'); if (es) { es.close(); es = null; } });
  es.onopen = () => { setSync('ok'); flushH(); };
  setTimeout(() => { if (homeOn() && H.names && H.names.p === 'Laci' && !HQ['names/p']) { /* make sure the shared copy says Laci too */ qAdd('names/p', 'Laci'); saveHQ(); flushH(); } }, 4000);
  es.onerror = () => setSync('off');
}
function disconnectH() { if (es) { es.close(); es = null; } }
document.addEventListener('visibilitychange', () => { if (!document.hidden && homeOn()) { disconnectH(); connectH(); flushH(); } });
addEventListener('online', () => { if (homeOn()) { disconnectH(); connectH(); flushH(); } });

let hPend = false;
function homeChanged() {
  if (cur === 'otthon') { const a = document.activeElement; if (a && a.matches && a.matches('#view input')) { hPend = true; return; } renderHome(); }
  else if (cur === 'ma') { const hc = $('#homeCard'); if (hc) hc.outerHTML = homeCard(); const nc = $('#notesCard'); if (nc) nc.outerHTML = notesCard(); }
  updateGrab();
}
document.addEventListener('focusout', () => setTimeout(() => { if (hPend && cur === 'otthon' && !(document.activeElement && document.activeElement.matches('#view input'))) { hPend = false; renderHome(); } }, 60));

const meK = () => (S.home && S.home.me) || 'n';
const otherK = k => k === 'n' ? 'p' : 'n';
const who = k => { if (k === 'b') return 'Együtt'; const v = H.names && H.names[k]; return k === 'p' ? (!v || v === 'Párom' ? 'Laci' : v) : v || 'Niki'; };
const catsL = () => Object.entries(H.cats || {}).map(([id, c]) => Object.assign({ id }, c)).sort((a, b) => (a.o || 0) - (b.o || 0));
const typesL = () => Object.entries(H.types || {}).map(([id, t]) => Object.assign({ id }, t)).sort((a, b) => (a.o || 0) - (b.o || 0));
const catNames = () => { const n = catsL().map(c => c.name); return n.length > 1 ? n.slice(0, -1).join(', ') + ' és ' + n[n.length - 1] : n[0] || 'a cicák'; };
const hm = t => new Date(t).toLocaleTimeString('hu-HU', { hour: '2-digit', minute: '2-digit' });
function ago(t) { const m = Math.round((Date.now() - t) / 6e4); if (m < 2) return 'épp most'; if (m < 60) return m + ' perce'; const h = Math.round(m / 60); if (h < 24) return h + ' órája'; const d = Math.round(h / 24); return d === 1 ? 'tegnap' : d + ' napja'; }
const fedOf = (d, slot, cat) => Object.entries(H.feed || {}).find(([, f]) => f && f.d === d && f.slot === slot && f.cat === cat);
function shiftOf(k) {
  const s = (H.shifts || {})[k]; if (!s) return null; const t = (H.types || {})[s.tp] || null;
  return Object.assign({}, s, { name: s.tp === 'x' ? 'Egyedi' : t ? t.name : 'Műszak', ab: t ? (t.ab || t.name.slice(0, 2)) : 'EGY', col: SHIFT_COL[t ? (t.col || 0) % SHIFT_COL.length : 6], from: s.from != null ? s.from : (t && t.from) || '', to: s.to != null ? s.to : (t && t.to) || '' });
}
const span = s => s && s.from ? `${s.from}-${s.to}` : '';
const shortT = t => String(t || '').replace(/^0(\d)/, '$1').replace(/:00$/, '');
const syncLine = () => !DB_URL ? '' : `<p class="sync" id="syncLine"><i class="${homeOn() ? (syncSt === 'off' ? 'off' : 'ok') : ''}"></i>${homeOn() ? (syncSt === 'off' ? 'Nincs kapcsolat, amint lesz net, szinkronizál.' : 'Közös napló, mindkét telefonon ugyanez látszik.') : 'Még csak ezen a telefonon, lent összekapcsolhatod.'}</p>`;

const todosL = l => Object.entries(H.todos || {}).filter(([, x]) => x && x.txt).map(([id, x]) => Object.assign({ id }, x)).filter(x => (x.l || 't') === l);
const choresL = () => Object.entries(H.chores || {}).filter(([, c]) => c && c.name).map(([id, c]) => Object.assign({ id }, c));
const everyTxt = v => ({ 1: 'naponta', 7: 'hetente', 14: 'kéthetente', 30: 'havonta' })[v] || `${v} naponta`;
function ensureChores() { if (!H.cs) hput({ cs: 1, chores: H.chores || {} }); }
function choreLast(id) { let b = null; for (const [lid, l] of Object.entries(H.choreLog || {})) if (l && l.c === id && (!b || l.t > b.t)) b = Object.assign({ id: lid }, l); return b; }
function choreState(c) {
  const l = choreLast(c.id), ev = Math.max(1, +c.every || 7);
  if (!l) return { last: null, days: null, ratio: .5, st: 'new', txt: 'még nem volt bejelölve' };
  const days = Math.round((parseKey(todayKey()) - parseKey(keyOf(new Date(l.t)))) / 864e5), left = ev - days;
  const st = days >= ev && days - ev >= Math.max(2, ev / 2) ? 'late' : days >= ev ? 'due' : 'ok';
  const txt = st === 'ok' ? (left === 1 ? 'holnap esedékes' : `${left} nap múlva esedékes`) : days === ev ? 'ma esedékes' : `${days - ev} napja esedékes`;
  return { last: l, days, ratio: days / ev, st, txt };
}
const dueChores = () => choresL().map(c => Object.assign(c, choreState(c))).filter(c => c.st === 'due' || c.st === 'late').sort((a, b) => b.ratio - a.ratio);
function addTodo(txt, l) {
  const T = todosL(l); if (T.some(x => !x.done && norm(x.txt) === norm(txt))) { toast('Ez már rajta van a listán.'); return; }
  hset('todos/' + uid(), { txt: txt.slice(0, 80), l, by: meK(), t: Date.now() });
}
function homeCard() {
  const k = todayKey(), sh = shiftOf(k), cats = catsL(), lit = Object.values(H.litter || {}).sort((a, b) => b.t - a.t)[0];
  return `<div class="card" id="homeCard"><div class="ch"><span class="mi">${ic('paw')}</span><h2>Otthon</h2><a class="link" href="#otthon" style="font-size:14px">Megnyitás →</a></div>
    ${sh ? `<p style="margin:10px 0 0"><span class="sdot" style="background:${sh.col}"></span>${esc(who('n'))} ma: <b>${esc(sh.name)}</b> ${span(sh)}</p>` : ''}
    ${cats.length ? `<div class="chips" style="margin-top:10px">${SLOTS.map(([id, n]) => { const c = cats.filter(x => fedOf(k, id, x.id)).length; return `<button class="chip ${c === cats.length ? 'on' : ''}" data-a="feedAll" data-slot="${id}" data-day="${k}" aria-label="${n}: mindenki megkapta">${n} ${c === cats.length ? ic('check', 'width="15" style="vertical-align:-3px"') : `${c}/${cats.length}`}</button>`; }).join('')}</div>` : ''}
    <p class="note" style="margin:8px 0 0">Alom: ${lit ? `${ago(lit.t)} · ${esc(who(lit.by))}` : 'még nincs bejegyzés'}</p>
    ${(() => { const ot = todosL('t').filter(x => !x.done).length, os = todosL('s').filter(x => !x.done).length, du = dueChores(); const parts = [ot ? `<b>${ot}</b> teendő` : '', os ? `<b>${os}</b> tétel a bevásárlólistán` : '', du.length ? `esedékes: ${du.slice(0, 2).map(c => esc(c.name.toLowerCase())).join(', ')}${du.length > 2 ? ` +${du.length - 2}` : ''}` : ''].filter(Boolean);
      return parts.length ? `<button class="hline" data-a="goTodo">${ic('list', 'width="16"')}<span>${parts.join(' · ')}</span>${ic('right', 'width="16"')}</button>` : ''; })()}</div>`;
}

let doer = null, todoList = 't', doneOpen = false, homeTab = 'cicak', feedDay = todayKey(), calM = todayKey().slice(0, 7), brush = null;
function renderHome() {
  hPend = false;
  const cats = catsL(), me = meK(), k0 = todayKey();
  if (feedDay > k0) feedDay = k0;
  let body;
  if (homeTab === 'cicak') {
    const isT = feedDay === k0;
    const dl = isT ? 'Ma' : feedDay === addDays(k0, -1) ? 'Tegnap' : parseKey(feedDay).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric', weekday: 'short' });
    const lits = Object.entries(H.litter || {}).map(([id, l]) => Object.assign({ id }, l)).sort((a, b) => b.t - a.t);
    const last = lits[0], late = last && Date.now() - last.t > 864e5;
    const mon = k0.slice(0, 7), cnt = { n: [0, 0], p: [0, 0] };
    for (const f of Object.values(H.feed || {})) if (f && f.d && f.d.startsWith(mon) && cnt[f.by]) cnt[f.by][0]++;
    for (const l of lits) if (keyOf(new Date(l.t)).startsWith(mon) && cnt[l.by]) cnt[l.by][1]++;
    const tot = k => cnt[k][0] + cnt[k][1], lead = tot('n') === tot('p') ? '' : tot('n') > tot('p') ? 'n' : 'p';
    body = `
    <div class="card"><div class="ch"><span class="mi">${ic('user')}</span><h2 style="font-size:16px">Ki csinálja most?</h2></div>
      <div class="seg" style="margin-top:10px">${['n', 'p'].map(k => `<button data-a="hme" data-k="${k}" class="${me === k ? 'on' : ''}">${esc(who(k))}</button>`).join('')}</div></div>
    <div class="card"><div class="ch"><span class="mi">${ic('bowl')}</span><h2>Etetés</h2>
      <div class="dnav"><button class="x" data-a="fday" data-v="-1" aria-label="Előző nap">${ic('left', 'width="18"')}</button><b>${dl}</b><button class="x" data-a="fday" data-v="1" aria-label="Következő nap" ${isT ? 'disabled style="opacity:.3"' : ''}>${ic('right', 'width="18"')}</button></div></div>
      ${cats.length ? `<div class="fgrid" style="grid-template-columns:76px repeat(${cats.length},minmax(0,1fr))"><span></span>${cats.map(c => `<b class="fcat">${esc(c.name)}</b>`).join('')}
        ${SLOTS.map(([id, n, icon]) => `<button class="fslot" data-a="feedAll" data-slot="${id}" data-day="${feedDay}" aria-label="${n}: mindenki megkapta">${ic(icon)}${n}</button>${cats.map(c => { const e = fedOf(feedDay, id, c.id); return e
          ? `<button class="fcell on" data-a="feedInfo" data-id="${e[0]}" aria-label="${esc(c.name)}, ${n}: ${esc(who(e[1].by))} adta">${ic('check')}<small>${esc(who(e[1].by))} · ${hm(e[1].t)}</small></button>`
          : `<button class="fcell" data-a="feed" data-slot="${id}" data-cat="${c.id}" aria-label="${esc(c.name)}, ${n}: megkapta">adni</button>`; }).join('')}`).join('')}</div>
        <p class="note" style="margin:10px 0 0">Koppints a cellára, ha megkapta. A napszak nevére koppintva mindenki egyszerre.</p>` : '<p class="empty">Még nincs cica felvéve, lent a Beállításoknál adhatod hozzá.</p>'}</div>
    <div class="card"><div class="ch"><span class="mi">${ic('litter')}</span><h2>Alom</h2>${last ? `<span class="k">${ago(last.t)}</span>` : ''}</div>
      <p style="margin:10px 0 12px">${last ? `Utoljára <b>${esc(who(last.by))}</b> takarította, ${new Date(last.t).toLocaleString('hu-HU', { weekday: 'long', hour: '2-digit', minute: '2-digit' })}.${late ? ' <b style="color:var(--rose)">Ideje lenne újra!</b>' : ''}` : 'Még nincs bejegyzés.'}</p>
      <button class="btn pri block" data-a="litter">${ic('check')} Kitakarítva, most</button>
      ${lits.length ? `<p class="sec">Előzmények</p><ul class="items" style="margin:0">${lits.slice(0, 6).map(l => `<li><span class="nm" style="padding-top:8px">${esc(who(l.by))}<small>${new Date(l.t).toLocaleString('hu-HU', { month: 'short', day: 'numeric', weekday: 'short', hour: '2-digit', minute: '2-digit' })}</small></span><button class="x" data-a="delLitter" data-id="${l.id}" aria-label="Bejegyzés törlése">×</button></li>`).join('')}</ul>` : ''}</div>
    <div class="card"><div class="ch"><span class="mi">${ic('trophy')}</span><h2>Ebben a hónapban</h2></div>
      <div class="stats3" style="grid-template-columns:1fr 1fr;margin-top:12px">${['n', 'p'].map(k => `<div class="stat"><b>${tot(k)}</b><span>${esc(who(k))}<br>${cnt[k][0]} etetés · ${cnt[k][1]} alom</span></div>`).join('')}</div>
      <p class="note" style="margin:10px 0 0">${lead ? `${esc(who(lead))} vezet, ${esc(catNames())} hálásak!` : tot('n') ? 'Fej-fej mellett, igazi csapat vagytok.' : 'A hónap még tiszta lap.'}</p></div>`;
  } else if (homeTab === 'teendo') {
    const L = todosL(todoList), open = L.filter(x => !x.done).sort((a, b) => a.t - b.t), done = L.filter(x => x.done).sort((a, b) => b.done.t - a.done.t);
    const nOpen = l => todosL(l).filter(x => !x.done).length, isS = todoList === 's';
    const sug = isS ? ['Tej', 'Kenyér', 'Tojás', 'Banán', 'Skyr', 'Csirkemell', 'Zöldség', 'Gyümölcs', 'Macskaeledel', 'Macskaalom', 'Kávé', 'WC-papír', 'Mosogatószer'].filter(s => !open.some(x => norm(x.txt) === norm(s))).slice(0, 8) : [];
    const ch = choresL().map(c => Object.assign(c, choreState(c))).sort((a, b) => b.ratio - a.ratio || (a.o || 0) - (b.o || 0));
    const mon = k0.slice(0, 7), sc = { n: [0, 0], p: [0, 0] }; let both = 0;
    const addSc = (by, i) => { if (by === 'b') { sc.n[i]++; sc.p[i]++; both++; } else if (sc[by]) sc[by][i]++; };
    for (const l of Object.values(H.choreLog || {})) if (l && keyOf(new Date(l.t)).startsWith(mon)) addSc(l.by, 0);
    for (const x of Object.values(H.todos || {})) if (x && x.done && keyOf(new Date(x.done.t)).startsWith(mon)) addSc(x.done.by, 1);
    const tot = k => sc[k][0] + sc[k][1], lead = tot('n') === tot('p') ? '' : tot('n') > tot('p') ? 'n' : 'p';
    const item = x => `<li class="${x.done ? 'on' : ''}"><button class="tck" data-a="tToggle" data-id="${x.id}" aria-label="${x.done ? 'Visszaállítás' : 'Kész'}: ${esc(x.txt)}">${x.done ? ic('check') : ''}</button><span class="tt">${esc(x.txt)}<small>${x.done ? `${esc(who(x.done.by))} · ${ago(x.done.t)}` : `${esc(who(x.by))} írta · ${ago(x.t)}`}</small></span><button class="x" data-a="tDel" data-id="${x.id}" aria-label="Törlés: ${esc(x.txt)}">×</button></li>`;
    const dr = doer || meK();
    body = `
    <div class="card"><div class="ch"><span class="mi">${ic('user')}</span><h2 style="font-size:16px">Ki csinálja?</h2></div>
      <div class="seg" style="margin-top:10px">${['n', 'p', 'b'].map(k => `<button data-a="doer" data-k="${k}" class="${dr === k ? 'on' : ''}">${k === 'b' ? `${ic('heart', 'width="14" style="vertical-align:-2px"')} Együtt` : esc(who(k))}</button>`).join('')}</div></div>
    <div class="card"><div class="ch"><span class="mi">${ic(isS ? 'cart' : 'list')}</span><h2>${isS ? 'Bevásárlólista' : 'Teendők'}</h2>${open.length ? `<span class="k">${open.length} nyitott</span>` : ''}</div>
      <div class="seg" style="margin-top:10px">${[['t', 'Teendők'], ['s', 'Bevásárlás']].map(([k, n]) => `<button data-a="tlist" data-k="${k}" class="${todoList === k ? 'on' : ''}">${n}${nOpen(k) ? ` · ${nOpen(k)}` : ''}</button>`).join('')}</div>
      <form class="tadd" id="tAdd"><input id="tIn" maxlength="80" autocomplete="off" enterkeyhint="done" placeholder="${isS ? 'pl. zabpehely, macskakaja…' : 'pl. állatorvos időpont, számlák…'}" aria-label="Új tétel"><button class="plus" aria-label="Hozzáadás">${PLUS}</button></form>
      ${sug.length ? `<div class="chips" style="margin-top:10px">${sug.map(s => `<button class="chip" data-a="tSug" data-v="${esc(s)}">+ ${esc(s)}</button>`).join('')}</div>` : ''}
      ${open.length ? `<ul class="todo">${open.map(item).join('')}</ul>` : `<p class="empty">${isS ? 'Üres a lista, a hűtő büszke rátok.' : 'Nincs nyitott teendő. Irány a kanapé!'}</p>`}
      ${done.length ? `<button class="tdone" data-a="tDoneT">${doneOpen ? 'Kész tételek elrejtése' : `Kész (${done.length})`}${ic('right', `width="15" style="transform:rotate(${doneOpen ? -90 : 90}deg)"`)}</button>
        ${doneOpen ? `<ul class="todo">${done.slice(0, 30).map(item).join('')}</ul><button class="btn ghost block" style="margin-top:6px" data-a="tClear">${ic('trash')} Kész tételek törlése</button>` : ''}` : ''}</div>
    <div class="card"><div class="ch"><span class="mi">${ic('broom')}</span><h2>Házimunka</h2><button class="plus" data-a="choreAdd" aria-label="Új házimunka">${PLUS}</button></div>
      ${ch.length ? `<ul class="chores">${ch.map(c => `<li class="chore ${c.st}"><button class="cinfo" data-a="choreInfo" data-id="${c.id}"><b>${esc(c.name)}</b><small>${c.last ? `${esc(who(c.last.by))} · ${ago(c.last.t)} · ` : ''}<span class="cst">${c.txt}</span> · ${everyTxt(+c.every || 7)}</small><i class="cbar"><i style="width:${c.last ? Math.min(100, Math.max(4, c.ratio * 100)) : 0}%"></i></i></button><button class="cdo" data-a="choreDo" data-id="${c.id}" aria-label="${esc(c.name)}: kész">${ic('check')}</button></li>`).join('')}</ul>
        <p class="note" style="margin:10px 0 0">A pipa a fenti „Ki csinálja?” szerint jelöl (Együtt is lehet). A névre koppintva szerkesztheted, és ott azt is választhatod, ki csinálta.</p>` : '<p class="empty">Nincs házimunka felvéve. A + gombbal adhatsz hozzá.</p>'}</div>
    <div class="card"><div class="ch"><span class="mi">${ic('trophy')}</span><h2>Ki a házi bajnok?</h2></div>
      <div class="stats3" style="grid-template-columns:1fr 1fr;margin-top:12px">${['n', 'p'].map(k => `<div class="stat"><b>${tot(k)}</b><span>${esc(who(k))}<br>${sc[k][0]} házimunka · ${sc[k][1]} teendő</span></div>`).join('')}</div>
      ${both ? `<p class="note" style="margin:10px 0 0">${ic('heart', 'width="14" fill="currentColor" style="vertical-align:-2px;color:var(--rose)"')} Ebből <b>${both}</b> közös munka, ez mindkettőtöknek pont.</p>` : ''}
      <p class="note" style="margin:10px 0 0">${lead ? `Ebben a hónapban ${esc(who(lead))} vezet. ${lead === 'n' ? 'A jutalom: egy masszázs. Nem alku tárgya.' : 'A jutalom: egy közös vacsora, amit Niki választ.'}` : tot('n') ? 'Döntetlen, igazi csapatmunka.' : 'A hónap még tiszta lap. Ki kezdi?'}</p></div>`;
  } else {
    const sh = shiftOf(k0), next = Array.from({ length: 6 }, (_, i) => addDays(k0, i + 1));
    const [y, m] = calM.split('-').map(Number), first = new Date(y, m - 1, 1, 12), start = addDays(keyOf(first), -((first.getDay() + 6) % 7));
    const days = Array.from({ length: 42 }, (_, i) => addDays(start, i)).filter((k, i) => i < 35 || k.startsWith(calM) || days6(start, calM));
    body = `
    <div class="card shiftnow"><span class="mi" style="width:54px;height:54px;border-radius:17px;${sh ? `background:${sh.col};color:#fff` : ''}">${ic('cal')}</span>
      <div style="flex:1"><span class="note">${esc(who('n'))} ma, ${parseKey(k0).toLocaleDateString('hu-HU', { weekday: 'long' })}</span><div class="big">${sh ? esc(sh.name) : 'Nincs beírva'}</div>
      ${sh && (sh.from || sh.note) ? `<span class="note">${span(sh)}${sh.from && sh.note ? ' · ' : ''}${esc(sh.note || '')}</span>` : ''}</div>
      <button class="x" data-a="calDay" data-k="${k0}" aria-label="Mai nap szerkesztése">${ic('pen', 'width="17"')}</button></div>
    <div class="card"><div class="ch"><h2 style="font-size:16px">A következő napok</h2></div><ul class="items">${next.map(k => { const s = shiftOf(k); return `<li><button class="nm srow" data-a="calDay" data-k="${k}"><span style="flex:1">${parseKey(k).toLocaleDateString('hu-HU', { weekday: 'long' })}<small>${parseKey(k).toLocaleDateString('hu-HU', { month: 'long', day: 'numeric' })}</small></span>${s ? `<span style="text-align:right"><span class="sdot" style="background:${s.col}"></span>${esc(s.name)}<small>${span(s)}${s.note ? (s.from ? ' · ' : '') + esc(s.note) : ''}</small></span>` : '<small>-</small>'}</button></li>`; }).join('')}</ul></div>
    <div class="card"><div class="ch"><button class="x" data-a="calM" data-v="-1" aria-label="Előző hónap">${ic('left', 'width="18"')}</button><h2 style="text-align:center">${first.toLocaleDateString('hu-HU', { year: 'numeric', month: 'long' })}</h2><button class="x" data-a="calM" data-v="1" aria-label="Következő hónap">${ic('right', 'width="18"')}</button></div>
      <div class="brush">${typesL().map(t => `<button data-a="brush" data-t="${t.id}" class="${brush === t.id ? 'on' : ''}"><i style="background:${SHIFT_COL[(t.col || 0) % SHIFT_COL.length]}"></i>${esc(t.name)}</button>`).join('')}<button data-a="brush" data-t="del" class="${brush === 'del' ? 'on' : ''}">${ic('trash', 'width="14"')}Radír</button></div>
      <p class="note" style="margin:8px 0 0">${brush ? (brush === 'del' ? 'Koppints a törlendő napokra. A Radírra újra koppintva kikapcsolod.' : 'Koppints a napokra a beíráshoz. A gombra újra koppintva kikapcsolod.') : 'Válassz fent egy műszakot, és koppints a napokra, vagy koppints egy napra az egyedi időhöz és megjegyzéshez.'}</p>
      <div class="cal">${['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'].map(d => `<span class="wd">${d}</span>`).join('')}${days.map(k => { const s = shiftOf(k); return `<button class="cd ${k.startsWith(calM) ? '' : 'out'} ${k === k0 ? 'today' : ''}" data-a="calDay" data-k="${k}"${s ? ` style="background:color-mix(in srgb,${s.col} 18%,var(--card))"` : ''} aria-label="${parseKey(k).toLocaleDateString('hu-HU', { month: 'long', day: 'numeric' })}${s ? ': ' + esc(s.name) : ''}">${parseKey(k).getDate()}${s ? `<i style="background:${s.col}">${esc(s.ab)}</i>${s.from ? `<small>${shortT(s.from)}-${shortT(s.to)}</small>` : ''}` : ''}</button>`; }).join('')}</div>
      <button class="btn ghost block" style="margin-top:8px" data-a="editTypes">${ic('pen')} Műszakok szerkesztése</button></div>`;
  }
  $('#view').innerHTML = `<div class="ptitle"><h1>Otthon</h1>${mascot(homeTab === 'cicak' ? 'happy' : 'wink', 'style="width:56px;height:56px"')}${meBtn()}</div><div class="pad">
    <div class="seg">${[['cicak', 'Cicák'], ['teendo', 'Teendők'], ['beo', 'Beosztás']].map(([k, n]) => `<button data-a="htab" data-k="${k}" class="${homeTab === k ? 'on' : ''}">${n}</button>`).join('')}</div>
    ${syncLine()}${upcoming().map(u => `<p class="soon">${ic('gift', 'width="16"')}<span>Még <b>${u.n} nap</b> ${esc(u.txt)}${u.id === 'anniv' || u.id === 'engage' || u.id === (meK() === 'p' ? 'bday' : 'pbday') ? '. Megvan már az ajándék?' : ''}</span></p>`).join('')}${body}
    <button class="card wcard" data-a="widgetHelp"><span class="mi">${ic('star')}</span><span class="t"><b>Widgetek a főképernyőre</b><small>Szerelmes számláló, ${esc(who('n'))} napja és az Otthon az iPhone kezdőképernyőjén</small></span>${ic('right', 'width="18"')}</button>
    <div class="card"><div class="ch"><span class="mi">${ic('pen')}</span><h2>Beállítások</h2></div>
      <div class="grid2" style="margin-top:12px"><label>Niki neve<input data-hname="n" value="${esc(who('n'))}" maxlength="20"></label><label>Vőlegény neve<input data-hname="p" value="${esc(who('p'))}" maxlength="20"></label></div>
      <p class="sec">Különleges napok</p>
      <div class="grid2">${[['anniv', 'Évfordulótok'], ['engage', 'Eljegyzés'], ['bday', `${esc(who('n'))} szülinapja`], ['pbday', `${esc(who('p'))} szülinapja`]].map(([k, n]) => { const v = dateOf(k); return `<label>${n}<input type="date" data-hdate="${k}" value="${v.length === 10 ? esc(v) : ''}">${v.length < 10 && v ? `<small class="note" style="font-weight:600">${parseKey('2000-' + v).toLocaleDateString('hu-HU', { month: 'long', day: 'numeric' })} (az év még nincs megadva)</small>` : ''}</label>`; }).join('')}</div>
      <p class="note" style="margin:8px 0 0">${togetherDays() ? `${ic('heart', 'width="14" fill="currentColor" style="vertical-align:-2px;color:var(--rose)"')} Ma ${togetherDays()} napja vagytok együtt.` : 'Ezeken a napokon az app is ünnepel. Az évforduló évével azt is kiírja, hány napja vagytok együtt.'}</p>
      <p class="sec">Cicák</p>
      ${cats.map(c => `<div class="row" style="margin-bottom:8px;align-items:center;flex-wrap:nowrap"><input data-cat="${c.id}" value="${esc(c.name)}" maxlength="20" aria-label="Cica neve" style="flex:1"><button class="x" data-a="delCat" data-id="${c.id}" aria-label="${esc(c.name)} törlése">×</button></div>`).join('')}
      <button class="btn" data-a="addCat">+ Új cica</button>
      ${DB_URL ? `<p class="sec">Közös használat</p>${homeOn()
        ? `<p class="note" style="margin-top:0">Ez a telefon össze van kapcsolva. A másik telefont ugyanezzel a kóddal lehet csatlakoztatni.</p><div class="row"><button class="btn pri" data-a="shareHome">${ic('share')} Kód megosztása</button><button class="btn ghost" data-a="leaveHome">Leválasztás</button></div>`
        : `<p class="note" style="margin-top:0">Kapcsold össze a két telefont, és mindketten ugyanazt a cicanaplót és beosztást látjátok.</p><div class="row"><button class="btn pri" data-a="newHome">Összekapcsolás</button><button class="btn" data-a="joinHome">Van már kódom</button></div>`}` : ''}
    </div>
  </div>`;
  $$('[data-hname]').forEach(i => i.onchange = () => { const v = i.value.trim(); if (v) hset('names/' + i.dataset.hname, v); });
  $$('input[data-cat]').forEach(i => i.onchange = () => { const v = i.value.trim(); if (v) hset(`cats/${i.dataset.cat}/name`, v); });
  $$('input[data-hdate]').forEach(i => i.onchange = () => hset('dates/' + i.dataset.hdate, i.value || null));
  const f = $('#tAdd'); if (f) f.onsubmit = e => { e.preventDefault(); const i = $('#tIn'), v = i.value.trim(); if (!v) return; addTodo(v, todoList); renderHome(); const j = $('#tIn'); if (j) j.focus(); };
}
// show a 6th calendar row only when the month needs it
function days6(start, m) { return addDays(start, 35).startsWith(m); }

function openShift(k) {
  const s = (H.shifts || {})[k] || null, tt = id => (H.types || {})[id];
  let tp = s ? s.tp : null; const T = typesL(), eff = shiftOf(k);
  sheet(`${head(parseKey(k).toLocaleDateString('hu-HU', { weekday: 'long', month: 'long', day: 'numeric' }))}
    <div class="chips" id="stp">${T.map(t => `<button class="chip ${tp === t.id ? 'on' : ''}" data-t="${t.id}">${esc(t.name)}</button>`).join('')}<button class="chip ${tp === 'x' ? 'on' : ''}" data-t="x">Egyedi</button></div>
    <div class="grid2" style="margin-top:12px"><label>Kezdés<input type="time" id="sFrom" value="${esc(eff ? eff.from : '')}"></label><label>Vége<input type="time" id="sTo" value="${esc(eff ? eff.to : '')}"></label>
      <label style="grid-column:1/-1">Megjegyzés<input id="sNote" maxlength="60" value="${esc(s && s.note || '')}" placeholder="pl. csere, túlóra, oktatás"></label></div>
    <button class="btn pri block" style="margin-top:14px" id="sSave">Mentés</button>${s ? `<button class="btn ghost block" style="margin-top:6px" id="sDel">${ic('trash')} Nap törlése</button>` : ''}`, () => {
    $('#stp').onclick = e => { const b = e.target.closest('button'); if (!b) return; tp = b.dataset.t; $$('#stp .chip').forEach(x => x.classList.toggle('on', x === b)); const t = tt(tp); if (t) { $('#sFrom').value = t.from || ''; $('#sTo').value = t.to || ''; } };
    $('#sSave').onclick = () => {
      if (!tp) { toast('Válassz egy műszakot vagy az Egyedit.'); return; }
      const t = tt(tp) || {}, f = $('#sFrom').value, to = $('#sTo').value, n = $('#sNote').value.trim(), v = { tp };
      if (tp === 'x' || f !== (t.from || '')) v.from = f; if (tp === 'x' || to !== (t.to || '')) v.to = to; if (n) v.note = n;
      hset('shifts/' + k, v); closeSheet(); toast('Beosztás mentve.');
    };
    if (s) $('#sDel').onclick = () => { hset('shifts/' + k, null); closeSheet(); };
  });
}
function openTypes() {
  sheet(`${head('Műszakok')}<p class="note" style="margin-top:0">Név, rövidítés (ez látszik a naptárban) és időpont. A módosítás azonnal mentődik.</p>
    ${typesL().map(t => `<div class="tyrow" data-id="${t.id}"><span class="sdot" style="background:${SHIFT_COL[(t.col || 0) % SHIFT_COL.length]}"></span><input data-f="name" value="${esc(t.name)}" maxlength="20" aria-label="Név"><input data-f="ab" value="${esc(t.ab || '')}" maxlength="3" aria-label="Rövidítés"><button class="x" data-a="delType" data-id="${t.id}" aria-label="${esc(t.name)} törlése">×</button><input type="time" data-f="from" value="${esc(t.from || '')}" aria-label="Kezdés" style="grid-column:2"><input type="time" data-f="to" value="${esc(t.to || '')}" aria-label="Vége" style="grid-column:3"></div>`).join('')}
    <button class="btn block" style="margin-top:12px" data-a="addType">+ Új műszak</button>`, sh => {
    sh.onchange = e => { const i = e.target, r = i.closest('.tyrow'); if (!r || !i.dataset.f) return; const v = i.value.trim(); if (i.dataset.f === 'name' && !v) return; hset(`types/${r.dataset.id}/${i.dataset.f}`, i.dataset.f === 'ab' ? v.toUpperCase() : v); };
  });
}
function openChore(id) {
  const c = id ? (H.chores || {})[id] : null, EV = [1, 2, 3, 4, 5, 7, 10, 14, 21, 30];
  const logs = id ? Object.entries(H.choreLog || {}).filter(([, l]) => l && l.c === id).map(([lid, l]) => Object.assign({ id: lid }, l)).sort((a, b) => b.t - a.t) : [];
  let ev = c ? +c.every || 7 : 7;
  sheet(`${head(c ? esc(c.name) : 'Új házimunka')}
    <label>Megnevezés<input id="cName" maxlength="30" value="${esc(c ? c.name : '')}" placeholder="pl. Ablakpucolás"></label>
    <p class="sec">Milyen gyakran?</p><div class="chips" id="cEv">${EV.map(v => `<button class="chip ${ev === v ? 'on' : ''}" data-v="${v}">${everyTxt(v)}</button>`).join('')}</div>
    <button class="btn pri block" style="margin-top:14px" id="cSave">Mentés</button>
    ${c ? `<p class="sec">Most lett kész</p><div class="row" style="gap:6px">${['n', 'p', 'b'].map(k => `<button class="btn ${k === 'b' ? 'pri' : ''}" style="flex:1;padding:0 8px" data-a="choreDo" data-id="${id}" data-by="${k}">${k === 'b' ? 'Együtt' : esc(who(k))}</button>`).join('')}</div>` : ''}
    ${logs.length ? `<p class="sec">Előzmények</p><ul class="items" style="margin:0">${logs.slice(0, 8).map(l => `<li><span class="nm" style="padding-top:8px">${esc(who(l.by))}<small>${new Date(l.t).toLocaleString('hu-HU', { month: 'short', day: 'numeric', weekday: 'short', hour: '2-digit', minute: '2-digit' })}</small></span><button class="x" data-a="choreDelLog" data-id="${l.id}" data-c="${id}" aria-label="Bejegyzés törlése">×</button></li>`).join('')}</ul>` : ''}
    ${c ? `<button class="btn ghost block" style="margin-top:10px" data-a="choreDel" data-id="${id}">${ic('trash')} Házimunka törlése</button>` : ''}`, () => {
    $('#cEv').onclick = e => { const b = e.target.closest('button'); if (!b) return; ev = +b.dataset.v; $$('#cEv .chip').forEach(x => x.classList.toggle('on', x === b)); };
    $('#cSave').onclick = () => {
      const n = $('#cName').value.trim(); if (!n) { toast('Adj neki egy nevet.'); return; }
      ensureChores();
      if (c) hput({ [`chores/${id}/name`]: n, [`chores/${id}/every`]: ev });
      else { const C = choresL(); hset('chores/' + uid(), { name: n, every: ev, o: C.reduce((a, x) => Math.max(a, x.o || 0), 0) + 1 }); }
      closeSheet(); toast('Mentve.');
    };
  });
}
function newCode() { const al = 'abcdefghjkmnpqrstuvwxyz23456789', a = new Uint8Array(24); crypto.getRandomValues(a); return Array.from(a, b => al[b % al.length]).join(''); }
const fmtCode = c => String(c).match(/.{1,4}/g).join('-');
async function createHome() {
  const code = newCode();
  try { const r = await fetch(`${DB_URL}/h/${code}.json`, { method: 'PUT', body: JSON.stringify(H) }); if (!r.ok) throw r.status; }
  catch (e) { toast('Nem sikerült kapcsolódni. Van internet?'); return; }
  S.home = { code, me: meK() }; save(true); HQ = {}; saveHQ(); connectH(); renderHome(); A.shareHome();
}
async function joinHome(raw, me, name) {
  const code = String(raw || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (code.length < 20) { toast('Ez a kód túl rövid, ellenőrizd.'); return false; }
  let data;
  try { const r = await fetch(`${DB_URL}/h/${code}.json`); if (!r.ok) throw r.status; data = await r.json(); }
  catch (e) { toast('Nem sikerült kapcsolódni. Van internet?'); return false; }
  if (!data) { toast('Nincs ilyen kód. Ellenőrizd, és próbáld újra.'); return false; }
  disconnectH(); H = normH(data); saveH(); HQ = {}; saveHQ(); S.home = { code, me }; save(true);
  if (name) hset('names/' + me, name);
  connectH(); return true;
}
function openJoin(fromOnb) {
  let me = fromOnb ? 'p' : meK(), done = false;
  sheet(`${head('Csatlakozás kóddal')}<p class="note" style="margin-top:0">Illeszd be a kódot, amit a másik telefonon az Otthon → Beállítások → Kód megosztása mutat.</p>
    <label>Kód<input id="jCode" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="xxxx-xxxx-xxxx-xxxx-xxxx-xxxx"></label>
    <p class="sec">Ki vagy?</p><div class="seg" id="jMe">${['n', 'p'].map(k => `<button data-k="${k}" class="${me === k ? 'on' : ''}">${k === 'n' ? 'Niki vagyok' : 'A párja vagyok'}</button>`).join('')}</div>
    <label id="jNameL" style="display:block;margin-top:12px">A neved<input id="jName" maxlength="20" value="${me === 'p' ? esc(who('p')) : ''}"></label>
    <button class="btn pri block" style="margin-top:14px" id="jGo">Csatlakozás</button>`, () => {
    const upd = () => { $('#jNameL').style.display = me === 'p' ? '' : 'none'; };
    $('#jMe').onclick = e => { const b = e.target.closest('button'); if (!b) return; me = b.dataset.k; $$('#jMe button').forEach(x => x.classList.toggle('on', x === b)); upd(); }; upd();
    $('#jGo').onclick = async () => {
      const b = $('#jGo'), name = me === 'p' ? $('#jName').value.trim() : ''; b.disabled = true;
      const ok = await joinHome($('#jCode').value, me, name); b.disabled = false; if (!ok) return;
      done = true;
      if (fromOnb) { S.profile.onboarded = true; if (name) S.profile.name = name; save(true); }
      closeSheet(); homeTab = 'cicak'; location.hash = 'otthon'; route(); confetti(); toast('Összekapcsolva! Mostantól közös a napló.');
    };
  }, () => { if (fromOnb && !done && !S.profile.onboarded) onboarding(); });
}
function feedNow(d, slot, list) {
  if (!list.length) { toast('Ebben a napszakban már mindenki kapott.'); return; }
  const map = {}, ids = [], by = meK(), t = Date.now();
  for (const c of list) { const id = uid() + c.id.slice(0, 4); ids.push(id); map['feed/' + id] = { d, slot, cat: c.id, by, t }; }
  hput(map);
  toast(`${list.map(c => c.name).join(' és ')} megkapta${list.length > 1 ? 'k' : ''}, köszi, ${who(by)}!`, 'Visszavonás', () => hput(Object.fromEntries(ids.map(id => ['feed/' + id, null]))));
}
const HA = {
  goHome: () => { closeSheet(); homeTab = 'cicak'; location.hash = 'otthon'; },
  htab: el => { homeTab = el.dataset.k; brush = null; renderHome(); },
  hme: el => { S.home.me = el.dataset.k; save(); renderHome(); },
  fday: el => { feedDay = addDays(feedDay, +el.dataset.v); renderHome(); },
  feed: el => { const c = (H.cats || {})[el.dataset.cat]; if (c) feedNow(feedDay, el.dataset.slot, [Object.assign({ id: el.dataset.cat }, c)]); },
  feedAll: el => { const d = el.dataset.day || feedDay, slot = el.dataset.slot; feedNow(d, slot, catsL().filter(c => !fedOf(d, slot, c.id))); },
  feedInfo: el => {
    const id = el.dataset.id, f = (H.feed || {})[id]; if (!f) return; const c = (H.cats || {})[f.cat], sl = SLOTS.find(s => s[0] === f.slot);
    sheet(`${head(`${esc(c ? c.name : 'Cica')} · ${sl ? sl[1] : ''}`)}<p style="margin-top:0">${esc(who(f.by))} adta, ${new Date(f.t).toLocaleString('hu-HU', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}.</p>
      <button class="btn block" data-a="feedWho" data-id="${id}">Inkább ${esc(who(otherK(f.by)))} adta</button><button class="btn ghost block" style="margin-top:6px" data-a="feedDel" data-id="${id}">${ic('trash')} Mégsem kapott, törlés</button>`);
  },
  feedWho: el => { const f = (H.feed || {})[el.dataset.id]; if (f) hset(`feed/${el.dataset.id}/by`, otherK(f.by)); closeSheet(); },
  feedDel: el => { hset('feed/' + el.dataset.id, null); closeSheet(); },
  litter: () => {
    if ($('#sheetWrap').classList.contains('on')) closeSheet();
    const id = uid(), by = meK(); hset('litter/' + id, { t: Date.now(), by });
    toast(`Alom kész! ${who(by)}, hős vagy!`, 'Visszavonás', () => hset('litter/' + id, null));
  },
  delLitter: el => { const id = el.dataset.id, l = (H.litter || {})[id]; if (!l) return; hset('litter/' + id, null); toast('Bejegyzés törölve.', 'Visszavonás', () => hset('litter/' + id, l)); },
  calM: el => { const [y, m] = calM.split('-').map(Number); calM = keyOf(new Date(y, m - 1 + +el.dataset.v, 1, 12)).slice(0, 7); renderHome(); },
  brush: el => { brush = brush === el.dataset.t ? null : el.dataset.t; renderHome(); },
  calDay: el => {
    const k = el.dataset.k;
    if (brush && el.closest('.cal')) { const s = (H.shifts || {})[k]; hset('shifts/' + k, brush === 'del' || (s && s.tp === brush) ? null : { tp: brush }); return; }
    openShift(k);
  },
  editTypes: () => openTypes(),
  addType: () => { const T = typesL(); hset('types/' + uid(), { name: 'Új műszak', ab: 'ÚJ', from: '08:00', to: '16:00', col: (T.length + 5) % SHIFT_COL.length, o: T.reduce((a, t) => Math.max(a, t.o || 0), 0) + 1 }); openTypes(); },
  delType: el => { const id = el.dataset.id, t = (H.types || {})[id]; if (!t) return; hset('types/' + id, null); openTypes(); toast(`${t.name} törölve. A már beírt napok megmaradnak.`, 'Visszavonás', () => { hset('types/' + id, t); openTypes(); }); },
  addCat: () => { const C = catsL(); hset('cats/' + uid(), { name: 'Új cica', o: C.reduce((a, c) => Math.max(a, c.o || 0), 0) + 1 }); },
  delCat: el => { const id = el.dataset.id, c = (H.cats || {})[id]; if (!c) return; hset('cats/' + id, null); toast(`${c.name} kivéve a listából.`, 'Visszavonás', () => hset('cats/' + id, c)); },
  goTodo: () => { closeSheet(); homeTab = 'teendo'; if (location.hash === '#otthon') { renderHome(); scrollTo(0, 0); } else location.hash = 'otthon'; },
  doer: el => { doer = el.dataset.k; renderHome(); },
  tlist: el => { todoList = el.dataset.k; doneOpen = false; renderHome(); },
  tSug: el => addTodo(el.dataset.v, todoList),
  tDoneT: () => { doneOpen = !doneOpen; renderHome(); },
  tToggle: el => {
    const id = el.dataset.id, x = (H.todos || {})[id]; if (!x) return;
    if (x.done) { hset(`todos/${id}/done`, null); return; }
    const by = doer || meK(); hset(`todos/${id}/done`, { by, t: Date.now() });
    if ((x.l || 't') === 't' && D.msg.todoDone) toast(pick(D.msg.todoDone).replaceAll('{w}', by === 'b' ? 'csapat' : who(by)), 'Visszavonás', () => hset(`todos/${id}/done`, null));
    else if (!todosL(x.l || 't').some(y => !y.done)) { confetti(); toast('Minden megvan! Mehettek haza.'); }
  },
  tDel: el => { const id = el.dataset.id, x = (H.todos || {})[id]; if (!x) return; hset('todos/' + id, null); toast('Törölve.', 'Visszavonás', () => hset('todos/' + id, x)); },
  tClear: () => {
    const D0 = todosL(todoList).filter(x => x.done); if (!D0.length) return;
    const back = Object.fromEntries(D0.map(x => { const { id, ...v } = x; return ['todos/' + id, v]; }));
    hput(Object.fromEntries(D0.map(x => ['todos/' + x.id, null]))); doneOpen = false; renderHome();
    toast(`${D0.length} kész tétel törölve.`, 'Visszavonás', () => hput(back));
  },
  choreInfo: el => openChore(el.dataset.id),
  choreAdd: () => openChore(null),
  choreDo: el => {
    const cid = el.dataset.id, c = (H.chores || {})[cid]; if (!c) return;
    const l = choreLast(cid); if (l && Date.now() - l.t < 6e4) { toast('Ez épp most lett bejelölve.'); return; }
    ensureChores(); const id = uid(), by = el.dataset.by || doer || meK(); hset('choreLog/' + id, { c: cid, by, t: Date.now() });
    if ($('#sheetWrap').classList.contains('on')) closeSheet();
    toast(by === 'b' ? `${c.name}: kész, együtt! ${pick(D.msg.together || ['Csapatmunka, imádom.'])}` : `${c.name}: kész! ${pick(D.msg.chore || D.msg.cheers).replaceAll('{w}', who(by))}`, 'Visszavonás', () => hset('choreLog/' + id, null));
  },
  choreDelLog: el => { hset('choreLog/' + el.dataset.id, null); openChore(el.dataset.c); },
  choreDel: el => { const id = el.dataset.id, c = (H.chores || {})[id]; if (!c) return; ensureChores(); hset('chores/' + id, null); closeSheet(); toast(`${c.name} törölve.`, 'Visszavonás', () => hset('chores/' + id, c)); },
  widgetHelp: () => {
    let src = null; const linked = homeOn(), isN = meK() === 'n';
    fetch('widget.js', { cache: 'no-cache' }).then(r => r.text()).then(t => { src = t; $$('[data-w]').forEach(b => b.disabled = false); }).catch(() => toast('Nincs internet, a widget-kódot most nem tudom betölteni.'));
    const W = [['szerelem', 'Szerelmes', 'Hány napja vagytok együtt, visszaszámláló a következő különleges napig, és a nap üzenete. Nem kell hozzá semmi.', true],
      ['napom', `${esc(who('n'))} napja`, 'A mai kalória (mennyi maradt még), víz, fehérje és hangulat.', linked],
      ['otthon', 'Otthon', `Cicák etetése, alom, ${esc(who('n'))} beosztása, teendők, esedékes házimunka.`, linked]];
    sheet(`${head('Widgetek a főképernyőre')}<p style="margin-top:0">Az iPhone főképernyőjére az ingyenes <b>Scriptable</b> appal tehetsz widgetet. Háromféle van, akár mindet felteheted, kis vagy közepes méretben.</p>
      ${W.map(([id, n, desc, ok]) => `<div class="wopt"><b>${n}</b><p class="note" style="margin:2px 0 10px">${desc}</p>${ok ? `<button class="btn ${id === 'szerelem' ? 'pri' : ''} block" data-w="${id}" disabled>${ic('share')} Kód másolása</button>` : '<p class="note" style="margin:0"><b>Ehhez előbb össze kell kapcsolni a telefont</b> (Otthon, Beállítások, Összekapcsolás). Egy telefon is elég hozzá.</p>'}</div>`).join('')}
      ${linked ? '' : '<button class="btn block" data-a="newHome" style="margin-bottom:10px">Összekapcsolás most</button>'}
      ${linked ? `<label class="tgl"><input type="checkbox" id="wSum" ${S.wsum ? 'checked' : ''} ${isN ? '' : 'disabled'}><span>${esc(who('n'))} napi összefoglalójának küldése a widgetnek${isN ? '' : ` (${esc(who('n'))} telefonján kapcsolható be)`}</span></label>
        <p class="note" style="margin-top:4px">Csak a mai számok mennek ki (kalória, víz, fehérje, hangulat). A napló szövege és a fotók soha. A közös kóddal ${esc(who('p'))} widgetje is látja.</p>` : ''}
      <p class="sec">Így teszed fel</p>
      <ol class="wsteps"><li>Töltsd le az ingyenes <b>Scriptable</b> appot az App Store-ból.</li><li>Fent koppints a kívánt widget <b>Kód másolása</b> gombjára.</li><li>Scriptable: jobb felül <b>+</b>, illeszd be, fent adj neki nevet (pl. <b>Szerelmes</b>), majd <b>Done</b>.</li>
        <li>Főképernyő: nyomd hosszan az üres részt, bal felül <b>Szerkesztés</b> vagy <b>+</b>, <b>Widget hozzáadása</b>, keresd meg a <b>Scriptable</b>-t, válassz méretet.</li><li>Nyomd hosszan az új widgetet, <b>Widget szerkesztése</b>, a Script legyen az előbb elnevezett.</li></ol>
      <p class="note">A widgetek kb. 15 percenként frissülnek, koppintva megnyitják az appot.</p>`, () => {
      $$('[data-w]').forEach(b => b.onclick = async () => {
        if (!src) return; const id = b.dataset.w;
        const code = src.replace('__CODE__', linked ? S.home.code : '').replace('__DB__', DB_URL || '').replace('__MODE__', id);
        let ok = false; try { await navigator.clipboard.writeText(code); ok = true; } catch (e) { const t = document.createElement('textarea'); t.value = code; document.body.appendChild(t); t.select(); try { ok = document.execCommand('copy'); } catch (e2) {} t.remove(); }
        toast(!ok ? 'Nem sikerült másolni.' : id === 'napom' && !S.wsum && isN ? 'Kimásolva. Kapcsold be lent az összefoglaló küldését is!' : 'Kimásolva. Irány a Scriptable!');
      });
      const ws = $('#wSum'); if (ws) ws.onchange = () => { S.wsum = ws.checked; save(); if (S.wsum) { pushSum(true); toast('Bekapcsolva. A widget mostantól látja a mai számokat.'); } };
    });
  },
  newHome: () => createHome(),
  joinHome: () => openJoin(false),
  shareHome: () => {
    if (!homeOn()) return;
    sheet(`${head('Összekapcsolás')}<p style="margin-top:0">A másik telefonon nyisd meg az appot (<b>${esc(location.host + location.pathname)}</b>), és add hozzá a főképernyőhöz. Utána: <b>Otthon</b> → Beállítások → <b>Van már kódom</b>, és illeszd be ezt a kódot:</p>
      <div class="code">${fmtCode(S.home.code)}</div>
      <div class="row" style="margin-top:12px"><button class="btn pri" data-a="copyCode">Kód másolása</button>${navigator.share ? `<button class="btn" data-a="sysShare">${ic('share')} Küldés…</button>` : ''}</div>
      <p class="note">A kódot csak ketten ismerjétek: aki tudja, látja és szerkesztheti a cicanaplót és a beosztást.</p>`);
  },
  copyCode: async () => { try { await navigator.clipboard.writeText(fmtCode(S.home.code)); toast('Kód kimásolva.'); } catch (e) { toast('Jelöld ki a kódot, és másold ki kézzel.'); } },
  sysShare: () => navigator.share({ text: `Csatlakozz a közös cicanaplóhoz! Nyisd meg: ${location.origin + location.pathname} → Otthon → Beállítások → Van már kódom, és add meg ezt a kódot: ${fmtCode(S.home.code)}` }).catch(() => {}),
  leaveHome: () => sheet(`${head('Leválasztod a telefont?')}<p>Ez a telefon nem kap több frissítést a közös naplóból. Az eddigi bejegyzések itt is megmaradnak, és a kóddal bármikor újra csatlakozhatsz.</p><button class="btn block" data-a="close">Mégse</button><button class="btn pri block" style="margin-top:8px" data-a="leaveYes">Leválasztás</button>`),
  leaveYes: () => { disconnectH(); S.home = { me: meK() }; save(true); HQ = {}; saveHQ(); closeSheet(); renderHome(); toast('Leválasztva.'); },
};

/* ---------- actions ---------- */
/* ---------- PLAYGROUND (Játszótér) ---------- */
const GS = () => (S.games = S.games || {});
const backV = n => /[aáoóuú]/i.test(String(n));
const dat = n => n + (backV(n) ? 'nak' : 'nek'), abl = n => n + (backV(n) ? 'tól' : 'től');
const notesL = () => Object.entries(H.notes || {}).filter(([, x]) => x && x.txt).map(([id, x]) => Object.assign({ id }, x)).sort((a, b) => a.t - b.t);
const unreadNotes = () => notesL().filter(x => x.to === meK() && !x.read);
const quizL = () => Object.entries(H.quiz || {}).filter(([, x]) => x && x.q && Array.isArray(x.a)).map(([id, x]) => Object.assign({ id }, x)).sort((a, b) => a.t - b.t);
const quizOpen = () => quizL().filter(x => x.by !== meK() && !x.ans);
const playBadge = () => unreadNotes().length + quizOpen().length;
function updateGrab() { const b = $('#pbadge'); if (!b) return; const n = playBadge(); b.textContent = n || ''; b.style.display = n ? '' : 'none'; }
const glassy = f => s => { s.classList.add('glassy'); if (f) f(s); };

function openPlay() {
  { const t = $('#toast'); if (t) t.classList.remove('on'); }
  const me = meK(), ot = otherK(me), qn = quizOpen().length, un = unreadNotes().length, cpT = couponOfDay();
  const tile = (g, name, icon, sub, col, badge) => `<button class="ptile" data-a="pl" data-g="${g}"><span class="mi" style="background:${col}24;color:${col}">${ic(icon)}</span><b>${name}</b><small>${sub}</small>${badge ? `<i class="pb">${badge}</i>` : ''}</button>`;
  sheet(`${head('Játszótér')}
    <p class="sec" style="margin-top:0">Játékok</p><div class="plgrid">
      ${tile('jump', 'Nyuszi-ugróka', 'carrot', `Rekord: ${GS().jump || 0}`, '#c97b63')}
      ${tile('cats', 'Cica-etetés', 'paw', `Rekord: ${GS().cats || 0}`, '#c99a5c')}
      ${tile('kcal', 'Melyik a több?', 'flame', `Rekord: ${(GS().kq || {}).kcal || 0}`, '#9b3553')}
      ${tile('mem', 'Memória', 'game', GS().mem && GS().mem.e ? `Legjobb: ${Math.round(GS().mem.e / 1000)} mp` : 'Keresd a párokat', '#6f93c7')}</div>
    <p class="sec">Kettőnknek</p><div class="plgrid">
      ${tile('note', `Üzenet ${esc(dat(who(ot)))}`, 'chat', un ? `${un} új üzeneted van` : 'Pár kedves szó', '#b0476a', un)}
      ${tile('quiz', 'Mennyire ismersz?', 'quiz', qn ? `${qn} kérdés vár rád` : 'Kvíz kettőtöknek', '#6f93c7', qn)}
      ${tile('coupon', 'Szerelmes kuponok', 'gift', me === 'n' ? (cpT ? 'A mai kupon megvan' : 'Ma még kaparhatsz!') : `${esc(who('n'))} kuponjai`, '#9b3553', me === 'n' && !cpT ? '!' : 0)}
      ${tile('wheel', 'Döntés-kerék', 'wheel', 'Mit együnk? Mit csináljunk?', '#5f8f77')}
      ${tile('bucket', 'Közös bakancslista', 'star', (() => { const L = bucketL(); return L.length ? `${L.filter(x => x.done).length}/${L.length} teljesítve` : 'Amit egyszer együtt megcsinálunk'; })(), '#c99a5c').replace('class="ptile"', 'class="ptile wide"')}</div>`, glassy());
}

/* ---------- full-screen game shell ---------- */
const PAUSE_I = '<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>';
const HEART_F = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.9 1.2 5.3 3 1.4-1.8 3.2-3 5.3-3 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg>';
let GAME = null;
const bumpPlay = k => { const g = GS(); g.plays = g.plays || {}; g.plays[k] = (g.plays[k] || 0) + 1; save(); };
const hearts = (n, max = 3) => `<span class="ghearts" aria-label="${n} élet">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'on' : ''}">${HEART_F}</i>`).join('')}</span>`;
function openGame(title, html, setup) {
  closeSheet(); closeGame();
  const g = document.createElement('div'); g.className = 'game'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-label', title);
  g.innerHTML = `<div class="ghud"><button class="gbtn" data-gx="exit" aria-label="Vissza a Játszótérre">${ic('left', 'width="22"')}</button><div class="gstats" id="gStats"><b class="gtitle">${title}</b></div><button class="gbtn gpause" data-gx="pause" aria-label="Szünet">${PAUSE_I}</button></div><div class="gstage" id="gStage">${html}</div><div class="gpanel" id="gPanel" hidden></div>`;
  document.body.appendChild(g); document.body.classList.add('gaming');
  let lastStats = '';
  const G = {
    g, stage: $('#gStage', g), alive: true, paused: false, running: false, onPause: null, onResume: null, onExit: null, onStart: null,
    stats(h) { if (h !== lastStats) { lastStats = h; $('#gStats', g).innerHTML = h; } },
    panel(h) { const p = $('#gPanel', g); p.innerHTML = `<div class="gcard">${h}</div>`; p.hidden = false; },
    hide() { $('#gPanel', g).hidden = true; },
    run(b) { G.running = b; g.classList.toggle('run', b); },
  };
  GAME = G;
  g.addEventListener('click', e => {
    const b = e.target.closest('[data-gx]'); if (!b) return; const k = b.dataset.gx;
    if (k === 'exit') closeGame(true);
    else if (k === 'pause') pauseGame();
    else if (k === 'resume') resumeGame();
    else if (k === 'start' && G.onStart) { G.hide(); G.onStart(b.dataset.v); }
  });
  g.addEventListener('contextmenu', e => e.preventDefault());
  setup(G);
  return G;
}
function pauseGame() {
  const G = GAME; if (!G || !G.running || G.paused) return; G.paused = true; if (G.onPause) G.onPause();
  G.panel(`<b class="gt">Szünet</b><p>Pihenj egy kicsit, utána ott folytatod, ahol abbahagytad.</p><div class="gbtns"><button class="btn pri" data-gx="resume">Folytatás</button><button class="btn" data-gx="exit">Kilépés</button></div>`);
}
function resumeGame() { const G = GAME; if (!G || !G.paused) return; G.paused = false; G.hide(); if (G.onResume) G.onResume(); }
function closeGame(toPlay) {
  const G = GAME; if (!G) return; G.alive = false; GAME = null; try { if (G.onExit) G.onExit(); } catch (e) {}
  G.g.remove(); document.body.classList.remove('gaming'); if (toPlay) openPlay();
}
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseGame(); });
addEventListener('keydown', e => { if (GAME && e.key === 'Escape') { if (GAME.running && !GAME.paused) pauseGame(); else if (!GAME.running) closeGame(true); } });
function endPanel(G, o) {
  G.run(false);
  G.panel(`${o.rec ? '<span class="grec">Új rekord!</span>' : ''}<b class="gt">${o.title}</b>${o.sub ? `<p>${o.sub}</p>` : ''}
    <div class="gst">${o.stats.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>${o.extra || ''}
    <div class="gbtns">${o.again || '<button class="btn pri" data-gx="start">Még egyszer</button>'}<button class="btn" data-gx="exit">Vissza a Játszótérre</button></div>`);
  if (o.rec) confetti(true);
}
const legend = items => `<ul class="glegend">${items.map(([i, t]) => `<li><span>${i}</span>${t}</li>`).join('')}</ul>`;
const svgImg = (svg, w = 120) => { const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${w}" `)); return im; };
const lerp = (a, b, t) => a + (b - a) * t;
const hex2 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mixC = (a, b, t) => { const A = hex2(a), B = hex2(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(',')})`; };
const vib = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

/* --- Game 1: Nyuszi-ugróka --- */
const SKY = [['#bfe3f5', '#fdf0e6', '#a9d39a', '#8cc47f'], ['#f6a98f', '#fde0cc', '#c9a67f', '#a98a64'], ['#272049', '#5b4a7a', '#4a5a6e', '#3a4858'], ['#c7b6e6', '#fde6dc', '#a5c79a', '#88b37d']];
function gameJump() {
  openGame('Nyuszi-ugróka', '<canvas class="gcv" id="gc"></canvas>', G => {
    const cv = $('#gc', G.g), x = cv.getContext('2d');
    const imgs = { happy: svgImg(mascot('happy')), wow: svgImg(mascot('wow')) };
    let W = 0, Hh = 0, GR = 0, s = 1, st = null, raf = 0, hold = false;
    function size() {
      const r = G.stage.getBoundingClientRect(), dpr = Math.min(3, devicePixelRatio || 1); W = r.width; Hh = r.height;
      cv.width = W * dpr; cv.height = Hh * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
      s = Math.max(.8, Math.min(1.3, Hh / 680)); GR = Hh - 96 * s; if (st) { st.y = Math.min(st.y, GR - BZ()); draw(); }
    }
    const BZ = () => 66 * s, BX = () => Math.max(40, W * .16);
    const fresh = () => ({ y: GR - BZ(), vy: 0, jumps: 0, holdT: 0, sp: 300 * s, dist: 0, car: 0, gold: 0, bonus: 0, lives: 3, inv: 0, shield: 0, shake: 0, obs: [], parts: [], pops: [], next: 520 * s, t: null, alive: true, lvl: 1, msg: null, land: 0, air: false, time: 0,
      clouds: Array.from({ length: 5 }, (_, i) => [i * W / 4 + Math.random() * 60, 40 + Math.random() * Hh * .25, .6 + Math.random() * .6]),
      stars: Array.from({ length: 40 }, () => [Math.random() * W, Math.random() * Hh * .55, Math.random() * 1.6 + .4]) });
    const score = () => Math.floor(st.dist / (22 * s)) + st.car * 10 + st.gold * 50 + st.bonus;
    function pal() {
      const c = (st ? st.dist : 0) / (5200 * s), i = Math.floor(c) % 4, t = c - Math.floor(c), a = SKY[i], b = SKY[(i + 1) % 4], k = t < .7 ? 0 : (t - .7) / .3;
      return [0, 1, 2, 3].map(j => mixC(a[j], b[j], k)).concat([i === 2 ? 1 - k : i === 1 ? k : 0]);
    }
    function hill(off, amp, base, col, par) {
      x.fillStyle = col; x.beginPath(); x.moveTo(0, Hh);
      for (let px = 0; px <= W + 12; px += 12) { const w = px + off * par; x.lineTo(px, base - (Math.sin(w / (170 * s)) * .6 + Math.sin(w / (77 * s) + 1.3) * .4) * amp - amp); }
      x.lineTo(W, Hh); x.closePath(); x.fill();
    }
    function star5(cx, cy, r, col) { x.fillStyle = col; x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); x.fill(); }
    function heartP(cx, cy, r, col) { x.fillStyle = col; x.beginPath(); x.moveTo(cx, cy + r * .9); x.bezierCurveTo(cx - r * 1.6, cy - r * .2, cx - r * .6, cy - r * 1.3, cx, cy - r * .4); x.bezierCurveTo(cx + r * .6, cy - r * 1.3, cx + r * 1.6, cy - r * .2, cx, cy + r * .9); x.fill(); }
    function drawObj(o) {
      const T = st.time;
      if (o.k === 'b') {
        const h = o.h, w = o.w; x.fillStyle = '#7da35f'; x.fillRect(o.x + w * .38, o.y + h * .45, w * .24, h * .55);
        x.fillStyle = '#3f7a3a'; [[.25, .42, .3], [.72, .38, .32], [.5, .22, .3], [.3, .2, .22], [.7, .16, .2]].forEach(([dx, dy, r]) => { x.beginPath(); x.arc(o.x + w * dx, o.y + h * dy, w * r, 0, 7); x.fill(); });
        x.fillStyle = '#5a9a4e'; [[.4, .3, .1], [.62, .24, .08]].forEach(([dx, dy, r]) => { x.beginPath(); x.arc(o.x + w * dx, o.y + h * dy, w * r, 0, 7); x.fill(); });
        x.fillStyle = '#2c1a20'; x.beginPath(); x.arc(o.x + w * .4, o.y + h * .5, 2, 0, 7); x.arc(o.x + w * .62, o.y + h * .5, 2, 0, 7); x.fill();
      } else if (o.k === 'bee') {
        const cy = o.y + Math.sin(T * 5 + o.ph) * 12 * s, cx = o.x + o.w / 2; o.cy = cy;
        x.fillStyle = 'rgba(255,255,255,.75)'; const fl = Math.sin(T * 40) * .4;
        x.beginPath(); x.ellipse(cx - 4 * s, cy - 13 * s, 9 * s, 6 * s, -.5 + fl, 0, 7); x.ellipse(cx + 6 * s, cy - 13 * s, 9 * s, 6 * s, .5 - fl, 0, 7); x.fill();
        x.fillStyle = '#f2c14e'; x.beginPath(); x.ellipse(cx, cy, 17 * s, 12 * s, 0, 0, 7); x.fill();
        x.save(); x.clip(); x.fillStyle = '#3c1628'; for (let i = -1; i <= 1; i++) x.fillRect(cx + i * 9 * s - 2.5 * s, cy - 14 * s, 5 * s, 28 * s); x.restore();
        x.fillStyle = '#3c1628'; x.beginPath(); x.arc(cx - 11 * s, cy - 3 * s, 2.2 * s, 0, 7); x.fill();
      } else if (o.k === 'c' || o.k === 'g') {
        const bob = Math.sin(T * 4 + o.x / 50) * 3; x.save(); x.translate(o.x + o.w / 2, o.y + o.h / 2 + bob); x.rotate(.45); const k = s * 1.15;
        if (o.k === 'g') { x.shadowColor = '#ffd76a'; x.shadowBlur = 16; }
        x.fillStyle = o.k === 'g' ? '#f3c24a' : '#ee8a3c'; x.beginPath(); x.moveTo(-7 * k, -10 * k); x.quadraticCurveTo(0, -13 * k, 7 * k, -10 * k); x.lineTo(0, 15 * k); x.closePath(); x.fill(); x.shadowBlur = 0;
        x.strokeStyle = 'rgba(0,0,0,.15)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(-4 * k, -3 * k); x.lineTo(1 * k, -2 * k); x.moveTo(-2 * k, 4 * k); x.lineTo(2 * k, 4.5 * k); x.stroke();
        x.fillStyle = '#5f9a4c'; x.fillRect(-5 * k, -17 * k, 3 * k, 8 * k); x.fillRect(1 * k, -18 * k, 3 * k, 9 * k); x.restore();
      } else if (o.k === 'h') { const p = 1 + Math.sin(T * 6) * .08; heartP(o.x + o.w / 2, o.y + o.h / 2, 11 * s * p, '#e0476b'); }
      else if (o.k === 's') { x.save(); x.shadowColor = '#ffe27a'; x.shadowBlur = 18; star5(o.x + o.w / 2, o.y + o.h / 2, 14 * s * (1 + Math.sin(T * 7) * .1), '#f5c842'); x.restore(); }
    }
    function draw() {
      if (!st) return; const [s0, s1, h1, h2, night] = pal(), T = st.time;
      x.save(); if (st.shake > 0) x.translate((Math.random() - .5) * 10 * st.shake, (Math.random() - .5) * 10 * st.shake);
      const g = x.createLinearGradient(0, 0, 0, GR); g.addColorStop(0, s0); g.addColorStop(1, s1); x.fillStyle = g; x.fillRect(-10, -10, W + 20, Hh + 20);
      if (night > .05) { x.fillStyle = `rgba(255,255,255,${night * .9})`; for (const [sx, sy, r] of st.stars) { x.globalAlpha = night * (.5 + .5 * Math.sin(T * 2 + sx)); x.beginPath(); x.arc(sx, sy, r, 0, 7); x.fill(); } x.globalAlpha = 1; }
      const c = st.dist / (5200 * s) % 4, sunY = GR * .18 + (c % 1) * GR * .5;
      if (c < 2) { x.fillStyle = c < 1 ? 'rgba(255,230,150,.95)' : 'rgba(255,180,120,.95)'; x.beginPath(); x.arc(W * .78, c < 1 ? GR * .2 : sunY, 30 * s, 0, 7); x.fill(); }
      else if (c < 3) { x.fillStyle = 'rgba(250,245,230,.95)'; x.beginPath(); x.arc(W * .78, GR * .18, 24 * s, 0, 7); x.fill(); x.fillStyle = s0; x.beginPath(); x.arc(W * .78 + 10 * s, GR * .18 - 6 * s, 20 * s, 0, 7); x.fill(); }
      x.fillStyle = `rgba(255,255,255,${.85 - night * .55})`;
      for (const [cx2, cy2, k] of st.clouds) { x.beginPath(); x.arc(cx2, cy2, 16 * k * s, 0, 7); x.arc(cx2 + 20 * k * s, cy2 - 7 * k * s, 21 * k * s, 0, 7); x.arc(cx2 + 42 * k * s, cy2, 16 * k * s, 0, 7); x.fill(); }
      hill(st.dist, 46 * s, GR - 40 * s, h1, .2); hill(st.dist + 999, 26 * s, GR - 6 * s, h2, .5);
      x.fillStyle = night > .5 ? '#3d5a3a' : '#9bcf86'; x.fillRect(0, GR, W, 14 * s); x.fillStyle = night > .5 ? '#3a2f2a' : '#c9a27a'; x.fillRect(0, GR + 14 * s, W, Hh - GR);
      x.fillStyle = night > .5 ? '#4c6d48' : '#7fbf6b'; const off = st.dist % (26 * s); for (let i = -off; i < W; i += 26 * s) { x.beginPath(); x.moveTo(i, GR); x.lineTo(i + 5 * s, GR - 8 * s); x.lineTo(i + 10 * s, GR); x.fill(); }
      x.fillStyle = 'rgba(0,0,0,.07)'; const off2 = (st.dist * 1.1) % (70 * s); for (let i = -off2; i < W; i += 70 * s) x.fillRect(i, GR + 30 * s, 26 * s, 6 * s);
      for (const o of st.obs) drawObj(o);
      for (const p of st.parts) { x.globalAlpha = Math.max(0, p.l); x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); } x.globalAlpha = 1;
      const bz = BZ(), bx = BX(), sh = Math.max(0, 1 - (GR - bz - st.y) / (220 * s));
      x.fillStyle = `rgba(40,20,30,${.18 * sh})`; x.beginPath(); x.ellipse(bx + bz / 2, GR + 2, bz * .36 * sh + 4, 5 * s, 0, 0, 7); x.fill();
      if (!(st.inv > 0 && Math.floor(st.inv * 12) % 2)) {
        x.save(); x.translate(bx + bz / 2, st.y + bz / 2); x.rotate(st.air ? Math.max(-.35, Math.min(.3, st.vy / 2400)) : Math.sin(st.dist / (14 * s)) * .05);
        const sq = st.land > 0 ? st.land / .12 : 0; x.scale(1 + sq * .12, 1 - sq * .14);
        const im = st.alive ? imgs.happy : imgs.wow; if (im.complete) x.drawImage(im, -bz / 2, -bz / 2, bz, bz);
        x.restore();
        if (st.shield > 0) { x.save(); x.strokeStyle = `hsla(${(T * 300) % 360},90%,65%,${st.shield < 1.5 ? .4 + .4 * Math.sin(T * 20) : .85})`; x.lineWidth = 4; x.beginPath(); x.arc(bx + bz / 2, st.y + bz / 2, bz * .62, 0, 7); x.stroke(); x.restore(); }
      }
      x.textAlign = 'center';
      for (const p of st.pops) { x.globalAlpha = Math.max(0, p.l); x.fillStyle = p.c || '#6e1f3a'; x.font = `800 ${Math.round(17 * s)}px "Plus Jakarta Sans",sans-serif`; x.fillText(p.t, p.x, p.y); } x.globalAlpha = 1;
      if (st.msg && st.msg.l > 0) { x.globalAlpha = Math.min(1, st.msg.l); x.fillStyle = night > .5 ? '#fff' : '#6e1f3a'; x.font = `600 ${Math.round(34 * s)}px Fraunces,serif`; x.fillText(st.msg.t, W / 2, Hh * .3); x.globalAlpha = 1; }
      x.restore();
    }
    function burst(px, py, col, n = 10, sp = 160) { for (let i = 0; i < n; i++) { const a = Math.random() * 7, v = sp * (.4 + Math.random()) * s; st.parts.push({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60 * s, l: .7 + Math.random() * .4, r: (2 + Math.random() * 3) * s, c: col }); } }
    const pop = (t, px, py, c) => st.pops.push({ t, x: px, y: py, l: 1, c });
    function spawn() {
      const lv = st.lvl, r = Math.random(), sx = W + 30;
      const carrots = (n, y0, arc) => { for (let i = 0; i < n; i++) st.obs.push({ k: 'c', x: sx + i * 34 * s, y: y0 - (arc ? Math.sin(i / (n - 1 || 1) * Math.PI) * 60 * s : 0), w: 24 * s, h: 30 * s }); };
      if (r < .06 + lv * .004) st.obs.push({ k: 'g', x: sx, y: GR - (110 + Math.random() * 90) * s, w: 26 * s, h: 32 * s });
      else if (r < .1 && st.lives < 3) st.obs.push({ k: 'h', x: sx, y: GR - (120 + Math.random() * 70) * s, w: 26 * s, h: 26 * s });
      else if (r < .13 && st.shield <= 0) st.obs.push({ k: 's', x: sx, y: GR - (130 + Math.random() * 60) * s, w: 30 * s, h: 30 * s });
      else if (r < .38) carrots(3 + Math.floor(Math.random() * 3), GR - (50 + Math.random() * 70) * s, Math.random() < .5);
      else if (r < .52 && lv >= 2) st.obs.push({ k: 'bee', x: sx, y: GR - (95 + Math.random() * 55) * s, w: 34 * s, h: 26 * s, ph: Math.random() * 6 });
      else {
        const big = Math.random() < .3 + lv * .05, w = (big ? 48 : 36) * s, h = (big ? 58 : 42) * s;
        st.obs.push({ k: 'b', x: sx, y: GR - h, w, h });
        if (lv >= 3 && Math.random() < .3) st.obs.push({ k: 'b', x: sx + w - 4 * s, y: GR - 42 * s, w: 36 * s, h: 42 * s });
        if (Math.random() < .45) carrots(3, GR - h - 70 * s, true);
      }
      st.next = (250 + Math.random() * 280) * s + st.sp * .42;
    }
    function hit(o) {
      if (st.shield > 0) { o.gone = true; burst(o.x + o.w / 2, o.y + o.h / 2, '#7da35f', 14, 220); st.bonus += 15; pop('+15', o.x, o.y, '#5f8f77'); vib(15); return; }
      if (st.inv > 0) return;
      st.lives--; st.inv = 1.4; st.shake = .5; vib(80); burst(BX() + BZ() / 2, st.y + BZ() / 2, '#e0476b', 12);
      if (st.lives <= 0) over();
    }
    function step(t) {
      raf = 0; if (!G.alive || !st || !st.alive || G.paused) return;
      const dt = Math.min(.034, st.t == null ? 0 : (t - st.t) / 1000); st.t = t; st.time += dt;
      st.sp = Math.min(800 * s, 300 * s + st.dist * .011); const dx = st.sp * dt; st.dist += dx;
      let gr = 2900 * s; if (hold && st.vy < 0 && st.holdT < .2) { gr *= .42; st.holdT += dt; }
      st.vy += gr * dt; st.y += st.vy * dt;
      if (st.y >= GR - BZ()) { if (st.air) { st.land = .12; burst(BX() + BZ() / 2, GR, 'rgba(160,120,90,.6)', 6, 90); } st.y = GR - BZ(); st.vy = 0; st.jumps = 0; st.air = false; }
      st.land = Math.max(0, st.land - dt); st.inv = Math.max(0, st.inv - dt); st.shake = Math.max(0, st.shake - dt * 1.6);
      if (st.shield > 0) st.shield -= dt;
      for (const c of st.clouds) { c[0] -= dx * .15 * c[2]; if (c[0] < -90 * s) { c[0] = W + 20 + Math.random() * 80; c[1] = 40 + Math.random() * Hh * .25; } }
      st.next -= dx; if (st.next <= 0) spawn();
      for (const o of st.obs) o.x -= dx * (o.k === 'bee' ? 1.18 : 1);
      const bx = BX() + 12 * s, by = st.y + 10 * s, bw = BZ() - 24 * s, bh = BZ() - 14 * s;
      for (const o of st.obs) {
        if (o.gone) continue; const oy = o.k === 'bee' ? (o.cy || o.y) - o.h / 2 : o.y;
        if (bx < o.x + o.w - 5 * s && bx + bw > o.x + 5 * s && by < oy + o.h - 4 * s && by + bh > oy + 4 * s) {
          if (o.k === 'c') { o.gone = true; st.car++; burst(o.x + 10, o.y + 10, '#ee8a3c', 6, 100); pop('+10', o.x + 10, o.y); }
          else if (o.k === 'g') { o.gone = true; st.gold++; burst(o.x + 10, o.y + 10, '#f3c24a', 16, 180); pop('+50', o.x + 10, o.y, '#b8860b'); vib(20); }
          else if (o.k === 'h') { o.gone = true; st.lives = Math.min(3, st.lives + 1); burst(o.x + 10, o.y + 10, '#e0476b', 12); pop('+1 élet', o.x + 10, o.y, '#e0476b'); }
          else if (o.k === 's') { o.gone = true; st.shield = 6; burst(o.x + 10, o.y + 10, '#f5c842', 18, 200); pop('Pajzs!', o.x + 10, o.y, '#b8860b'); }
          else hit(o);
          if (!st.alive) return;
        }
      }
      st.obs = st.obs.filter(o => o.x > -80 && !o.gone);
      for (const p of st.parts) { p.x += (p.vx - dx * 30) * dt; p.y += p.vy * dt; p.vy += 500 * s * dt; p.l -= dt * 1.4; }
      st.parts = st.parts.filter(p => p.l > 0);
      for (const p of st.pops) { p.y -= 50 * dt; p.x -= dx * .3; p.l -= dt * 1.2; } st.pops = st.pops.filter(p => p.l > 0);
      const sc = score(), lv = 1 + Math.floor(sc / 600); if (lv > st.lvl) { st.lvl = lv; st.msg = { t: `${lv}. szint!`, l: 1.6 }; vib(20); }
      if (st.msg) st.msg.l -= dt;
      G.stats(`<span class="gs"><b>${sc}</b><small>pont</small></span><span class="gs">${ic('carrot', 'width="16"')}<b>${st.car + st.gold}</b></span>${hearts(st.lives)}`);
      draw(); raf = requestAnimationFrame(step);
    }
    function over() {
      st.alive = false; G.run(false); draw(); const sc = score(), best = GS().jump || 0, rec = sc > best && sc > 0;
      if (rec) GS().jump = sc; GS().jumpCar = (GS().jumpCar || 0) + st.car + st.gold; bumpPlay('jump'); save();
      setTimeout(() => G.alive && endPanel(G, { rec, title: rec ? 'Szuper futás!' : pick(['Hoppá, brokkoli!', 'Ez fájt egy kicsit…', 'Nyuszi elfáradt']), sub: `${st.lvl}. szintig jutottál.`,
        stats: [[sc, 'pont'], [st.car + st.gold, 'répa'], [Math.floor(st.dist / (40 * s)) + ' m', 'táv'], [GS().jump || 0, 'rekord']],
        extra: `<p class="gsmall">Eddig összesen ${GS().jumpCar} répát gyűjtöttél.</p>` }), 500);
    }
    function start() { st = fresh(); st.y = GR - BZ(); G.run(true); G.paused = false; hold = false; cancelAnimationFrame(raf); raf = requestAnimationFrame(step); }
    G.onStart = start; G.onPause = () => { cancelAnimationFrame(raf); raf = 0; }; G.onResume = () => { st.t = null; raf = requestAnimationFrame(step); };
    G.onExit = () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('keydown', key); removeEventListener('keyup', keyU); };
    const jump = () => { if (!st || !st.alive || !G.running || G.paused) return; hold = true; if (st.jumps < 2) { st.vy = (st.jumps ? -820 : -900) * s; st.holdT = 0; st.jumps++; st.air = true; if (st.jumps === 2) burst(BX() + BZ() / 2, st.y + BZ(), 'rgba(255,255,255,.9)', 8, 120); } };
    G.stage.addEventListener('pointerdown', e => { e.preventDefault(); jump(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => G.stage.addEventListener(ev, () => { hold = false; }));
    const key = e => { if (e.code === 'Space' || e.key === 'ArrowUp') { e.preventDefault(); if (!e.repeat) jump(); } };
    const keyU = e => { if (e.code === 'Space' || e.key === 'ArrowUp') hold = false; };
    addEventListener('keydown', key); addEventListener('keyup', keyU);
    addEventListener('resize', size); size(); st = fresh(); imgs.happy.onload = draw; draw();
    G.panel(`<b class="gt">Nyuszi-ugróka</b><p>Koppints az ugráshoz, tartsd nyomva, hogy magasabbra ugorjon. A levegőben még egyszer ugorhat.</p>
      ${legend([[ic('carrot', 'width="18" style="color:#ee8a3c"'), 'Répa: +10 pont'], [ic('carrot', 'width="18" style="color:#d9a520"'), 'Aranyrépa: +50 pont'], [HEART_F.replace('width="16" height="16"', 'width="18" height="18" style="color:#e0476b"'), 'Szív: +1 élet (max 3)'], [ic('star', 'width="18" style="color:#d9a520"'), 'Csillag: 6 mp pajzs, mindenen átrohansz'], ['🥦', 'Brokkoli és méhecske: kerüld el!']])}
      <p class="gsmall">Rekord: ${GS().jump || 0} pont. Minél tovább futsz, annál gyorsabb, és jön az este is.</p>
      <div class="gbtns"><button class="btn pri" data-gx="start">Indulás</button></div>`);
  });
}

/* --- Game 2: Cica-etetés --- */
function catFace(col, ink = '#3c1628', mood = 'n') {
  const eyes = mood === 'h' ? `<path d="M18.5 31q3.5-4 7 0M34.5 31q3.5-4 7 0" stroke="${ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
    : `<ellipse cx="22" cy="31" rx="3" ry="4" fill="${ink}"/><ellipse cx="38" cy="31" rx="3" ry="4" fill="${ink}"/><circle cx="23" cy="29.6" r="1" fill="#fff"/><circle cx="39" cy="29.6" r="1" fill="#fff"/>`;
  const mouth = mood === 'h' ? `<path d="M25 39q5 6 10 0z" fill="#e27f95"/>` : `<path d="M30 40.5q-2.5 3-5 1M30 40.5q2.5 3 5 1" stroke="${ink}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M12 22L10 6l14 9M48 22l2-16-14 9" fill="${col}"/><path d="M14 18l-1-8 7 5M46 18l1-8-7 5" fill="#f4a9b8"/><ellipse cx="30" cy="34" rx="21" ry="19" fill="${col}"/>${eyes}
    <path d="M28 38h4l-2 2.2z" fill="#e27f95"/>${mouth}<path d="M8 36h9M8 40l9-1.5M52 36h-9M52 40l-9-1.5" stroke="${ink}" stroke-width=".9" opacity=".5"/>${mood === 'h' ? '<circle cx="17" cy="38" r="3" fill="#f4a9b8" opacity=".7"/><circle cx="43" cy="38" r="3" fill="#f4a9b8" opacity=".7"/>' : ''}</svg>`;
}
const CUKE = '<svg viewBox="0 0 60 60" aria-hidden="true"><g transform="rotate(-35 30 30)"><rect x="9" y="22" width="42" height="16" rx="8" fill="#5f9a4c"/><rect x="12" y="25" width="36" height="5" rx="2.5" fill="#86bf6c"/><circle cx="20" cy="33" r="1.2" fill="#2f5d2a"/><circle cx="32" cy="34" r="1.2" fill="#2f5d2a"/><circle cx="42" cy="32" r="1.2" fill="#2f5d2a"/></g></svg>';
const FISH = '<svg viewBox="0 0 40 24" aria-hidden="true"><path d="M4 12q12-12 26 0q-14 12-26 0z" fill="#f3c24a"/><path d="M28 12l9-7v14z" fill="#e0a83a"/><circle cx="11" cy="10" r="1.8" fill="#3c1628"/></svg>';
const CLOCK = `<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="32" r="20" fill="#fff" stroke="#6f93c7" stroke-width="5"/><path d="M30 20v12l8 5" stroke="#3c1628" stroke-width="3.5" stroke-linecap="round" fill="none"/><rect x="25" y="5" width="10" height="6" rx="2" fill="#6f93c7"/></svg>`;
function gameCats() {
  const cats = catsL().length ? catsL() : [{ id: 'yuki', name: 'Yuki' }, { id: 'hina', name: 'Hina' }];
  const COL = ['#f3ece4', '#b9aeb4', '#e9b27a', '#8b7a74'], DUR = 45000;
  openGame('Cica-etetés', `<div class="ctime"><i id="cT"></i><span id="cL"></span></div><div class="cgrid2" id="cg">${Array.from({ length: 12 }, (_, i) => `<button class="hole2" data-i="${i}" aria-label="Kosár ${i + 1}"><span class="mound"></span><span class="bask"></span></button>`).join('')}</div><div class="ccombo" id="cC"></div>`, G => {
    const holes = $$('.hole2', G.g); let st = null, raf = 0;
    const fresh = () => ({ sc: 0, lives: 3, combo: 0, best: 0, hits: 0, miss: 0, bad: 0, fed: {}, clock: 0, left: DUR, nextPop: 600, t: null, on: true });
    const mult = () => Math.min(5, 1 + Math.floor(st.combo / 5));
    function hud() { G.stats(`<span class="gs"><b>${st.sc}</b><small>pont</small></span><span class="gs gmult ${mult() > 1 ? 'hot' : ''}">×${mult()}</span>${hearts(st.lives)}`); }
    function show(h, k, extra) {
      const c = pick(cats), ci = cats.indexOf(c), p = st.clock / DUR;
      const stay = k === 'u' ? 1500 - p * 300 : k === 't' ? 1300 : (k === 'h' ? 800 : 1250) - p * 520;
      h.dataset.k = k; h.dataset.cat = c.name; h._exp = st.clock + stay;
      const art = k === 'u' ? CUKE : k === 't' ? CLOCK : catFace(COL[ci % COL.length]);
      h.insertAdjacentHTML('afterbegin', `<span class="pop2 ${k}">${art}${k === 'c' || k === 'h' ? `<small>${esc(c.name)}</small>` : ''}${k === 'h' ? `<span class="bubble">${FISH}</span>` : ''}</span>`);
    }
    function hide(h, eaten) {
      const p = $('.pop2', h); if (p) { if (eaten) { p.classList.add('eat'); setTimeout(() => p.remove(), 260); } else { p.classList.add('down'); setTimeout(() => p.remove(), 160); } }
      delete h.dataset.k; h._exp = 0;
    }
    function fx(h, t, bad) { h.insertAdjacentHTML('beforeend', `<em class="fx ${bad ? 'bad' : ''}">${t}</em>`); const f = h.lastElementChild; setTimeout(() => f.remove(), 650); }
    function tick(t) {
      raf = 0; if (!G.alive || !st || !st.on || G.paused) return;
      const dt = st.t == null ? 0 : Math.min(60, t - st.t); st.t = t; st.clock += dt; st.left -= dt;
      for (const h of holes) if (h.dataset.k && st.clock > h._exp) { if (h.dataset.k === 'c' || h.dataset.k === 'h') { st.miss++; if (st.combo >= 5) fx(h, 'kombó vége', true); st.combo = 0; } hide(h); }
      if (st.clock >= st.nextPop) {
        const p = st.clock / DUR, free = holes.filter(h => !h.dataset.k && !$('.pop2', h)), n = Math.random() < .15 + p * .4 ? 2 : 1;
        for (let i = 0; i < n && free.length; i++) {
          const h = free.splice(Math.floor(Math.random() * free.length), 1)[0], r = Math.random();
          show(h, r < .1 + p * .12 ? 'u' : r < .2 + p * .12 ? 'h' : (r < .24 + p * .12 && st.left < 25000) ? 't' : 'c');
        }
        st.nextPop = st.clock + (620 - p * 330) * (.7 + Math.random() * .6);
      }
      const lt = Math.max(0, st.left); $('#cT', G.g).style.width = (lt / DUR * 100) + '%'; $('#cL', G.g).textContent = Math.ceil(lt / 1000) + ' mp';
      $('#cT', G.g).classList.toggle('low', lt < 8000);
      hud(); if (lt <= 0) return finish(); raf = requestAnimationFrame(tick);
    }
    function finish() {
      st.on = false; cancelAnimationFrame(raf); holes.forEach(h => hide(h)); G.run(false);
      const best = GS().cats || 0, rec = st.sc > best && st.sc > 0; if (rec) GS().cats = st.sc; GS().catsFed = (GS().catsFed || 0) + st.hits; bumpPlay('cats'); save();
      const acc = st.hits + st.miss + st.bad ? Math.round(st.hits / (st.hits + st.miss + st.bad) * 100) : 0, fed = Object.entries(st.fed);
      setTimeout(() => G.alive && endPanel(G, { rec, title: st.lives <= 0 ? 'Túl sok uborka!' : st.sc >= 600 ? 'Cicamester!' : 'Jóllaktak!', sub: fed.length ? fed.map(([n, v]) => `${esc(n)}: ${v} falat`).join(' · ') : 'Most senki nem kapott enni, legközelebb jobban megy!',
        stats: [[st.sc, 'pont'], [st.hits, 'etetés'], ['×' + Math.min(5, 1 + Math.floor(st.best / 5)) + ' / ' + st.best, 'legjobb kombó'], [acc + '%', 'pontosság']],
        extra: `<p class="gsmall">Rekord: ${GS().cats || 0} pont. Összesen ${GS().catsFed} falatot adtál már.</p>` }), 400);
    }
    function start() { holes.forEach(h => { hide(h); $$('.pop2', h).forEach(p => p.remove()); }); st = fresh(); G.run(true); G.paused = false; hud(); raf = requestAnimationFrame(tick); }
    G.onStart = start; G.onPause = () => { cancelAnimationFrame(raf); raf = 0; }; G.onResume = () => { st.t = null; raf = requestAnimationFrame(tick); }; G.onExit = () => cancelAnimationFrame(raf);
    $('#cg', G.g).addEventListener('pointerdown', e => {
      const h = e.target.closest('.hole2'); if (!h || !st || !st.on || G.paused || !h.dataset.k) return; e.preventDefault(); const k = h.dataset.k;
      if (k === 'c' || k === 'h') {
        st.combo++; st.best = Math.max(st.best, st.combo); st.hits++; const pts = (k === 'h' ? 30 : 10) * mult(); st.sc += pts; st.fed[h.dataset.cat] = (st.fed[h.dataset.cat] || 0) + 1;
        const p = $('.pop2', h), ci = cats.findIndex(c => c.name === h.dataset.cat); if (p) p.innerHTML = catFace(COL[ci % COL.length], '#3c1628', 'h') + '<b class="nyam">nyam!</b>';
        fx(h, '+' + pts); if (st.combo % 5 === 0) { const cc = $('#cC', G.g); cc.textContent = `Kombó ×${mult()}!`; cc.classList.remove('on'); void cc.offsetWidth; cc.classList.add('on'); vib(25); } hide(h, true);
      } else if (k === 'u') { st.lives--; st.combo = 0; st.bad++; fx(h, '-1 élet', true); vib(90); G.stage.classList.remove('shake'); void G.stage.offsetWidth; G.stage.classList.add('shake'); hide(h); if (st.lives <= 0) { hud(); return finish(); } }
      else if (k === 't') { st.left = Math.min(DUR, st.left + 5000); fx(h, '+5 mp'); hide(h, true); }
      hud();
    });
    G.panel(`<b class="gt">Cica-etetés</b><p>${esc(cats.map(c => c.name).join(' és '))} éhes! Koppints a cicára, amikor kikukucskál a kosárból. 45 másodperced van.</p>
      ${legend([[catFace(COL[0]), 'Cica: +10 pont'], [FISH, 'Halat kér: +30 pont, de gyorsan bújik'], [CLOCK, 'Óra: +5 másodperc'], [CUKE, 'Uborka: ijesztő, -1 élet!']])}
      <p class="gsmall">Minden 5. egymás utáni etetés növeli a szorzót (max ×5). Ha egy cica éhesen bújik vissza, a kombó elvész. Rekord: ${GS().cats || 0}</p>
      <div class="gbtns"><button class="btn pri" data-gx="start">Indulás</button></div>`);
  });
}

/* --- Game 3: Melyik a több? --- */
const KMODES = { kcal: ['Kalória', 'kcal', 'kcal'], p: ['Fehérje', 'p', 'g fehérje'], c: ['Szénhidrát', 'c', 'g szénhidrát'] };
const KCOL = ['#9b3553', '#c97b63', '#c99a5c', '#5f8f77', '#6f93c7', '#8c6b9e', '#b0476a'];
function gameKcal() {
  openGame('Melyik a több?', `<div class="ktimer"><i id="kT"></i></div><div class="kq2" id="kq"></div>`, G => {
    let st = null, raf = 0, mode = 'kcal';
    const F = () => D.foods.filter(f => f.name && f.kcal > 0 && typeof f[KMODES[mode][1]] === 'number');
    const val = f => +f[KMODES[mode][1]] || 0, unit = () => KMODES[mode][2];
    const fresh = () => ({ q: 0, sc: 0, lives: 3, streak: 0, best: 0, ok: 0, recent: [], misses: [], lock: false, tl: 8000, t: null });
    const QT = () => Math.max(4500, 8000 - st.q * 120);
    function hud() { G.stats(`<span class="gs"><b>${st.sc}</b><small>pont</small></span><span class="gs">${ic('flame', 'width="16"')}<b>${st.streak}</b></span>${hearts(st.lives)}`); }
    function pair() {
      const L = F(), thr = Math.max(.1, .55 - st.q * .03); let a, b, n = 0;
      do { a = pick(L); b = pick(L); n++; const va = val(a), vb = val(b), m = Math.max(va, vb), rd = m ? Math.abs(va - vb) / m : 0; if (a !== b && rd >= thr && rd < thr + .4 && !st.recent.includes(a.name) && !st.recent.includes(b.name)) break; } while (n < 400);
      st.recent = st.recent.concat([a.name, b.name]).slice(-24); return [a, b];
    }
    const card = (f, i) => { const h = [...f.name].reduce((s2, ch) => s2 + ch.charCodeAt(0), 0), col = KCOL[h % KCOL.length];
      return `<button class="kc" data-i="${i}"><span class="kmono" style="background:${col}1f;color:${col}">${esc(f.name.trim()[0].toUpperCase())}</span><b>${esc(f.name)}</b><small>100 grammban</small><span class="kval">?</span></button>`; };
    function round() {
      if (!G.alive) return; st.cur = pair(); st.lock = false; st.tl = QT(); st.t = null;
      $('#kq', G.g).innerHTML = `${card(st.cur[0], 0)}<span class="kvs2">vagy</span>${card(st.cur[1], 1)}<p class="kask">Melyikben van több <b>${KMODES[mode][0].toLowerCase()}</b>?</p>`;
      $$('.kc', G.g).forEach(b => b.onclick = () => answer(+b.dataset.i)); hud(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
    }
    function tick(t) {
      raf = 0; if (!G.alive || !st || st.lock || G.paused) return; const dt = st.t == null ? 0 : Math.min(60, t - st.t); st.t = t; st.tl -= dt;
      const tb = $('#kT', G.g); tb.style.width = Math.max(0, st.tl / QT() * 100) + '%'; tb.classList.toggle('low', st.tl < 2500);
      if (st.tl <= 0) return answer(-1); raf = requestAnimationFrame(tick);
    }
    function countUp(el, v) { const t0 = performance.now(), d = reduced ? 0 : 600; (function f(t) { const k = d ? Math.min(1, (t - t0) / d) : 1; el.textContent = `${fmt(Math.round(v * (1 - Math.pow(1 - k, 3)) * 10) / 10)} ${unit()}`; if (k < 1 && el.isConnected) requestAnimationFrame(f); })(t0); }
    function answer(i) {
      if (st.lock) return; st.lock = true; cancelAnimationFrame(raf); const [a, b] = st.cur, va = val(a), vb = val(b), win = va >= vb ? 0 : 1, ok = i === win;
      const cs = $$('.kc', G.g); cs.forEach((c, j) => { countUp($('.kval', c), j ? vb : va); c.classList.add(j === win ? 'win' : 'lose'); }); st.q++;
      if (ok) { const bonus = Math.round(Math.max(0, st.tl) / QT() * 100), m = 1 + Math.floor(st.streak / 5) * .5, pts = Math.round((100 + bonus) * m); st.sc += pts; st.ok++; st.streak++; st.best = Math.max(st.best, st.streak); cs[i].classList.add('right'); cs[i].insertAdjacentHTML('beforeend', `<em class="kpts">+${pts}</em>`); if (st.streak % 5 === 0) { confetti(); vib(25); } }
      else { st.lives--; st.streak = 0; if (i >= 0) cs[i].classList.add('wrong'); else $('#kq', G.g).insertAdjacentHTML('beforeend', '<em class="ktout">Lejárt az idő!</em>'); vib(70); st.misses.push([a, b]); }
      hud(); setTimeout(() => { if (!G.alive) return; if (st.lives <= 0) finish(); else round(); }, ok ? 1100 : 1900);
    }
    function finish() {
      G.run(false); const g = GS(); g.kq = g.kq || {}; const best = g.kq[mode] || 0, rec = st.sc > best && st.sc > 0; if (rec) g.kq[mode] = st.sc; g.kcal = Math.max(g.kcal || 0, st.best); bumpPlay('kcal'); save();
      const tips = st.misses.slice(-3).map(([a, b]) => `<li>${esc(a.name)}: <b>${fmt(val(a))}</b> · ${esc(b.name)}: <b>${fmt(val(b))}</b> ${unit()}</li>`).join('');
      endPanel(G, { rec, title: st.ok >= 15 ? 'Igazi táplálkozási zseni!' : st.ok >= 7 ? 'Szép munka!' : 'Gyakorlás teszi a mestert', sub: `${KMODES[mode][0]} mód`,
        stats: [[st.sc, 'pont'], [st.ok, 'helyes'], [st.best, 'legjobb sorozat'], [g.kq[mode] || 0, 'rekord']],
        extra: tips ? `<p class="gsmall" style="margin-bottom:4px">Ezeken csúsztál el:</p><ul class="gtips">${tips}</ul>` : '', again: modeBtns() });
    }
    const modeBtns = () => `<div class="gmodes">${Object.entries(KMODES).map(([k, [n]]) => `<button class="btn ${k === mode ? 'pri' : ''}" data-gx="start" data-v="${k}">${n}</button>`).join('')}</div>`;
    G.onStart = v => { if (v) mode = v; st = fresh(); G.run(true); G.paused = false; round(); };
    G.onPause = () => { cancelAnimationFrame(raf); raf = 0; }; G.onResume = () => { st.t = null; if (!st.lock) raf = requestAnimationFrame(tick); }; G.onExit = () => cancelAnimationFrame(raf);
    const g = GS().kq || {};
    G.panel(`<b class="gt">Melyik a több?</b><p>Két étel, 100 grammban. Koppints arra, amelyikben több van. Minél gyorsabb vagy, annál több a pont, és minden 5 helyes után nő a szorzó.</p>
      ${legend([[HEART_F.replace('width="16" height="16"', 'width="18" height="18" style="color:#e0476b"'), '3 életed van, rossz tipp vagy lejárt idő -1'], [ic('flame', 'width="18" style="color:#c97b63"'), 'Egyre nehezebb párok, egyre kevesebb idő']])}
      <p class="gsmall">Válassz módot:${Object.entries(KMODES).map(([k, [n]]) => ` ${n} rekord: ${g[k] || 0}`).join(',')}</p>${modeBtns()}`);
  });
}

/* --- Game 4: Memória --- */
const MEMLV = { e: ['Könnyű', 6, 3], m: ['Közepes', 8, 4], h: ['Nehéz', 10, 4] };
function memFaces() {
  const icn = (n, c) => `<span class="mico" style="color:${c}">${ic(n)}</span>`;
  return [catFace('#f3ece4'), catFace('#b9aeb4'), mascot('happy'), icn('heart', '#e0476b'), icn('carrot', '#ee8a3c'), icn('gift', '#b0476a'), icn('star', '#d9a520'), icn('sun', '#d9963a'), icn('moon', '#6f93c7'), icn('apple', '#5f8f77'), icn('drop', '#6f93c7'), icn('bolt', '#c99a5c'), icn('trophy', '#c99a5c'), icn('book', '#8c6b9e'), icn('paw', '#8a683d')];
}
function gameMem() {
  openGame('Memória', '<div class="mgrid" id="mg"></div>', G => {
    let lv = 'e', st = null, iv = 0;
    const fmtT = ms => { const s2 = Math.floor(ms / 1000); return `${Math.floor(s2 / 60)}:${String(s2 % 60).padStart(2, '0')}`; };
    function hud() { G.stats(`<span class="gs">${ic('cal', 'width="16"')}<b>${fmtT(st.ms)}</b></span><span class="gs"><b>${st.moves}</b><small>lépés</small></span><span class="gs"><b>${st.pairs}/${MEMLV[lv][1]}</b><small>pár</small></span>`); }
    function start(v) {
      if (v) lv = v; const [, n, cols] = MEMLV[lv], F = memFaces(), pickF = [0, 1, 2].concat(F.slice(3).map((_, i) => i + 3).sort(() => Math.random() - .5)).slice(0, n);
      const deck = pickF.concat(pickF).map(i => ({ i, r: Math.random() })).sort((a, b) => a.r - b.r);
      st = { ms: 0, moves: 0, pairs: 0, open: [], lock: false, started: false, last: null };
      const mg = $('#mg', G.g); mg.style.setProperty('--cols', cols); mg.style.setProperty('--rows', Math.ceil(deck.length / cols));
      mg.innerHTML = deck.map((d, k) => `<button class="mc" data-f="${d.i}" data-k="${k}" aria-label="Kártya ${k + 1}"><span class="mci"><span class="mb">${ic('heart', 'width="26"')}</span><span class="mf">${F[d.i]}</span></span></button>`).join('');
      G.run(true); G.paused = false; hud(); clearInterval(iv);
      iv = setInterval(() => { if (!G.alive || G.paused || !st.started || !G.running) return; const now = performance.now(); st.ms += now - (st.last || now); st.last = now; hud(); }, 200);
    }
    $('#mg', G.g).addEventListener('click', e => {
      const c = e.target.closest('.mc'); if (!c || !st || st.lock || G.paused || c.classList.contains('on') || c.classList.contains('ok')) return;
      if (!st.started) { st.started = true; st.last = performance.now(); }
      c.classList.add('on'); st.open.push(c); vib(8);
      if (st.open.length < 2) return; st.moves++; const [a, b] = st.open; st.open = [];
      if (a.dataset.f === b.dataset.f) { setTimeout(() => { a.classList.add('ok'); b.classList.add('ok'); }, 250); st.pairs++; vib(20); if (st.pairs === MEMLV[lv][1]) setTimeout(win, 700); }
      else { st.lock = true; setTimeout(() => { a.classList.remove('on'); b.classList.remove('on'); st.lock = false; }, 800); }
      hud();
    });
    function win() {
      if (!G.alive) return; clearInterval(iv); const n = MEMLV[lv][1], stars = st.moves <= n * 1.4 ? 3 : st.moves <= n * 2 ? 2 : 1;
      const g = GS(); g.mem = g.mem || {}; const best = g.mem[lv], rec = !best || st.ms < best; if (rec) g.mem[lv] = Math.round(st.ms); bumpPlay('mem'); save(); confetti(!rec);
      endPanel(G, { rec, title: ['', 'Megvan mind!', 'Ügyes!', 'Tökéletes memória!'][stars], sub: `<span class="gstars">${[1, 2, 3].map(i => ic('star', `width="30" class="${i <= stars ? 'on' : ''}"`)).join('')}</span>`,
        stats: [[fmtT(st.ms), 'idő'], [st.moves, 'lépés'], [fmtT(g.mem[lv]), 'legjobb idő']], again: lvBtns() });
    }
    const lvBtns = () => `<div class="gmodes">${Object.entries(MEMLV).map(([k, [nm, n]]) => `<button class="btn ${k === lv ? 'pri' : ''}" data-gx="start" data-v="${k}">${nm}<small>${n} pár</small></button>`).join('')}</div>`;
    G.onStart = start; G.onPause = () => { st.last = null; }; G.onResume = () => { st.last = performance.now(); }; G.onExit = () => clearInterval(iv);
    const g = GS().mem || {};
    G.panel(`<b class="gt">Memória</b><p>Fordítsd fel a kártyákat kettesével, és keresd meg a párokat. Yuki, Hina és Nyuszi is elbújt köztük!</p>
      <p class="gsmall">${Object.entries(MEMLV).map(([k, [nm]]) => `${nm}: ${g[k] ? fmtT(g[k]) : 'még nincs'}`).join(' · ')}</p>${lvBtns()}`);
  });
}

/* --- Közös bakancslista --- */
const BSUG = ['Napfelkelte együtt a hegyen', 'Hőlégballonozás', 'Főzőkurzus kettesben', 'Esküvői tánc betanulása', 'Nászút megtervezése', 'Csillagnézés egy réten', 'Balaton körbebiciklizése', 'Közös fotóalbum', 'Hétvége egy faházban', 'Karácsonyi vásár Bécsben', 'Pizzát sütni otthon', 'Egy nap telefon nélkül'];
const bucketL = () => Object.entries(H.bucket || {}).filter(([, x]) => x && x.txt).map(([id, x]) => Object.assign({ id }, x)).sort((a, b) => a.t - b.t);
function openBucket() {
  const L = bucketL(), open = L.filter(x => !x.done), done = L.filter(x => x.done).sort((a, b) => b.done.t - a.done.t), pct = L.length ? Math.round(done.length / L.length * 100) : 0;
  sheet(`${head('Közös bakancslista', 'play')}
    <div class="bprog"><div><b>${done.length}/${L.length}</b><span>teljesítve</span></div><i><b style="width:${pct}%"></b></i></div>
    <p class="note" style="margin-top:6px">Amit egyszer együtt meg szeretnétek csinálni. Bármelyikőtök hozzáadhat, és együtt pipáljátok ki.</p>
    <form class="tadd" id="bAdd"><input id="bIn" maxlength="80" placeholder="pl. Párizs tavasszal" autocomplete="off"><button class="plus" aria-label="Hozzáadás">${PLUS}</button></form>
    <div class="chips" style="margin:10px 0 4px">${BSUG.filter(t => !L.some(x => x.txt === t)).slice(0, 6).map(t => `<button class="chip" data-a="bSug" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>
    ${open.length ? `<p class="sec">Egyszer együtt</p><ul class="clist">${open.map(x => `<li><button class="tck" data-a="bDone" data-id="${x.id}" aria-label="Teljesítve"></button><span class="ct"><b>${esc(x.txt)}</b><small>${esc(who(x.by))} ötlete</small></span><button class="x" data-a="bDel" data-id="${x.id}" aria-label="Törlés">×</button></li>`).join('')}</ul>` : ''}
    ${done.length ? `<p class="sec">Megcsináltuk</p><ul class="clist">${done.map(x => `<li class="bdone"><button class="tck on" data-a="bUndo" data-id="${x.id}" aria-label="Visszavonás">${ic('check', 'width="16"')}</button><span class="ct"><b>${esc(x.txt)}</b><small>${new Date(x.done.t).toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' })}</small></span></li>`).join('')}</ul>` : ''}
    ${homeOn() ? '' : '<p class="note">Ha összekapcsoljátok a telefonokat, közös lesz a lista.</p>'}`, glassy(s => {
    $('#bAdd', s).onsubmit = e => { e.preventDefault(); const v = $('#bIn', s).value.trim(); if (!v) return; hset('bucket/' + uid(), { txt: v, by: meK(), t: Date.now() }); openBucket(); };
  }));
}
const BA = {
  bSug: el => { hset('bucket/' + uid(), { txt: el.dataset.t, by: meK(), t: Date.now() }); openBucket(); },
  bDone: el => { hset(`bucket/${el.dataset.id}/done`, { t: Date.now(), by: meK() }); confetti(true); toast(pick(['Kipipálva! Erre emlékezni fogtok.', 'Egy álommal kevesebb, egy emlékkel több.', 'Szuper csapat vagytok!'])); openBucket(); },
  bUndo: el => { hset(`bucket/${el.dataset.id}/done`, null); openBucket(); },
  bDel: el => { const id = el.dataset.id, x = (H.bucket || {})[id]; if (!x) return; hset('bucket/' + id, null); openBucket(); toast('Törölve.', 'Visszavonás', () => { hset('bucket/' + id, x); openBucket(); }); },
};

/* --- Szerelmes kuponok --- */
const COUPONS0 = ['Egy hosszú hátmasszázs', 'Ma {p} főz vacsorát', 'Filmes este, te választasz filmet', 'Reggeli ágyba', 'Ma {p} mosogat', 'Egy hosszú ölelés, bármikor beváltható',
  'Fagyi- vagy sütirandi', 'Házimunka-mentes este', '{p} elmegy helyetted a boltba', 'Lábmasszázs', 'Közös habfürdő', 'Egy kívánság teljesítése (kicsi, de szívből)', 'Te választod a hétvégi programot', 'Egy nap, amikor nem mondhat nemet a kérésedre'];
const cpoolL = () => { const P = Object.entries(H.cpool || {}).filter(([, x]) => x && x.txt).map(([id, x]) => Object.assign({ id }, x)); return P.length ? P : COUPONS0.map((txt, i) => ({ id: 'd' + i, txt })); };
const couponsL = () => Object.entries(H.coupons || {}).filter(([, x]) => x && x.txt).map(([id, x]) => Object.assign({ id }, x)).sort((a, b) => b.t - a.t);
const couponOfDay = () => couponsL().find(c => c.d === todayKey());
const cTxt = t => String(t).replaceAll('{p}', who('p')).replaceAll('{n}', who('n'));
function openCoupons() {
  const me = meK(), L = couponsL(), today = couponOfDay(), open = L.filter(c => !c.used), used = L.filter(c => c.used);
  const list = (arr, act) => arr.length ? `<ul class="clist">${arr.map(c => `<li class="${c.used ? 'used' : ''}"><span class="ct"><b>${esc(cTxt(c.txt))}</b><small>${parseKey(c.d).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' })}${c.used ? ` · beváltva ${new Date(c.used).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' })}` : ''}</small></span>${act && !c.used ? `<button class="btn pri" style="min-height:38px;padding:0 14px" data-a="cUse" data-id="${c.id}">Beváltom</button>` : c.used ? ic('check', 'width="18" style="color:var(--mint)"') : ''}</li>`).join('')}</ul>` : '';
  let body;
  if (me === 'n') {
    const pickT = today ? today.txt : pick(cpoolL()).txt;
    body = `<p class="note" style="margin-top:0">Minden nap egy kaparós kupon ${esc(abl(who('p')))}. Kapard le az ujjaddal!</p>
      <div class="scratch ${today ? 'done' : ''}" id="scr"><div class="sc-in"><span class="lbl">${ic('heart', 'width="14" fill="currentColor" style="vertical-align:-2px"')} Mai kuponod</span><b>${esc(cTxt(pickT))}</b><small>Beváltható bármikor, ${esc(who('p'))} állja.</small></div>${today ? '' : '<canvas id="scv"></canvas>'}</div>
      ${open.length ? `<p class="sec">Beváltható kuponjaid</p>${list(open, true)}` : ''}${used.length ? `<p class="sec">Már beváltva</p>${list(used.slice(0, 10))}` : ''}`;
    sheet(`${head('Szerelmes kuponok', 'play')}${body}`, glassy(s => { if (!today) setupScratch(s, pickT); }));
  } else {
    const P = cpoolL();
    body = `<p class="note" style="margin-top:0">${esc(who('n'))} minden nap kaparhat egy kupont ebből a listából. Te írhatod a kuponokat.</p>
      ${open.length ? `<p class="sec">${esc(who('n'))} beváltható kuponjai</p>${list(open)}` : `<p class="note">${esc(who('n'))}nál most nincs beváltatlan kupon.</p>`}${used.length ? `<p class="sec">Beváltva</p>${list(used.slice(0, 10))}` : ''}
      <p class="sec">A kuponok listája (${P.length})</p><ul class="clist">${P.map(c => `<li><span class="ct">${esc(cTxt(c.txt))}</span><button class="x" data-a="cpDel" data-id="${c.id}" aria-label="Törlés">×</button></li>`).join('')}</ul>
      <form class="tadd" id="cpAdd"><input id="cpIn" maxlength="80" placeholder="Új kupon, pl. Pizza-este" autocomplete="off"><button class="plus" aria-label="Hozzáadás">${PLUS}</button></form>`;
    sheet(`${head('Szerelmes kuponok', 'play')}${body}`, glassy(s => {
      $('#cpAdd', s).onsubmit = e => { e.preventDefault(); const v = $('#cpIn', s).value.trim(); if (!v) return; ensurePool(); hset('cpool/' + uid(), { txt: v }); openCoupons(); };
    }));
  }
}
function ensurePool() { if (!Object.keys(H.cpool || {}).length) hput({ cpool: Object.fromEntries(COUPONS0.map((txt, i) => ['d' + i, { txt }])) }); }
function setupScratch(s, txt) {
  const box = $('#scr', s), cv = $('#scv', s); if (!cv) return; const x = cv.getContext('2d'), dpr = devicePixelRatio || 1, W = box.clientWidth, Hh = box.clientHeight;
  cv.width = W * dpr; cv.height = Hh * dpr; x.scale(dpr, dpr);
  const g = x.createLinearGradient(0, 0, W, Hh); g.addColorStop(0, '#d9b98a'); g.addColorStop(.5, '#f3e2c4'); g.addColorStop(1, '#c99a5c'); x.fillStyle = g; x.fillRect(0, 0, W, Hh);
  x.fillStyle = 'rgba(110,31,58,.75)'; x.font = '700 17px "Plus Jakarta Sans",sans-serif'; x.textAlign = 'center'; x.fillText('Kapard le!', W / 2, Hh / 2 - 4);
  x.font = '600 12px "Plus Jakarta Sans",sans-serif'; x.fillText('♥  ♥  ♥', W / 2, Hh / 2 + 18);
  x.globalCompositeOperation = 'destination-out'; x.lineCap = 'round'; x.lineJoin = 'round'; x.lineWidth = 38;
  let down = false, last = null, done = false, n = 0;
  const pt = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const check = () => { const d = x.getImageData(0, 0, cv.width, cv.height).data; let c = 0, t = 0; for (let i = 3; i < d.length; i += 64) { t++; if (d[i] === 0) c++; } return c / t; };
  cv.addEventListener('pointerdown', e => { down = true; last = pt(e); cv.setPointerCapture(e.pointerId); e.preventDefault(); });
  cv.addEventListener('pointermove', e => {
    if (!down || done) return; const p = pt(e); x.beginPath(); x.moveTo(last[0], last[1]); x.lineTo(p[0], p[1]); x.stroke(); last = p;
    if (++n % 8 === 0 && check() > .5) {
      done = true; cv.style.transition = 'opacity .5s'; cv.style.opacity = 0; setTimeout(() => cv.remove(), 500);
      if (!couponOfDay()) { hset('coupons/' + uid(), { txt, d: todayKey(), t: Date.now() }); }
      confetti(true); toast('Kupon megszerezve! Bármikor beválthatod.');
      setTimeout(() => { if (box.isConnected) openCoupons(); }, 1400);
    }
  });
  ['pointerup', 'pointercancel'].forEach(ev => cv.addEventListener(ev, () => { down = false; }));
}

/* --- Döntés-kerék --- */
function wheelSets() {
  return {
    kaja: ['Mit együnk?', ['Pizza', 'Sushi', 'Gyros', 'Lecsó', 'Rántott csirke', 'Tészta', 'Hamburger', 'Leves', 'Saláta', 'Palacsinta']],
    program: ['Mit csináljunk?', ['Film este', 'Séta', 'Társasjáték', 'Főzzünk együtt', 'Habfürdő', 'Korai alvás', 'Sorozat maraton', 'Randi egy kávézóban']],
    ki: ['Ki csinálja?', [who('n'), who('p'), 'Együtt', 'Kő-papír-olló']],
    sajat: ['Saját', S.wheel && S.wheel.length >= 2 ? S.wheel : ['Igen', 'Nem', 'Talán', 'Holnap']],
  };
}
let wheelK = 'kaja';
function openWheel() {
  const W = wheelSets(), [title, items] = W[wheelK];
  sheet(`${head('Döntés-kerék', 'play')}<div class="chips" style="justify-content:center">${Object.entries(W).map(([k, [n]]) => `<button class="chip ${k === wheelK ? 'on' : ''}" data-a="wSet" data-k="${k}">${esc(n)}</button>`).join('')}</div>
    <div class="wheel"><canvas id="wc" width="560" height="560"></canvas><i class="wptr"></i><button class="wspin" id="wSpin">Pörgess!</button></div>
    <p class="wres" id="wRes">${esc(title)}</p>
    ${wheelK === 'sajat' ? `<label>Saját lehetőségek (soronként egy)<textarea id="wTxt" rows="5" placeholder="Igen\nNem\nTalán">${esc((S.wheel || []).join('\n'))}</textarea></label><button class="btn block" style="margin-top:8px" id="wSave">Mentés</button>` : ''}`, glassy(s => {
    const cv = $('#wc', s), x = cv.getContext('2d'), n = items.length, R = 280, PAL = ['#9b3553', '#c97b63', '#c99a5c', '#5f8f77', '#6f93c7', '#8c6b9e', '#b0476a', '#41587f'];
    let ang = 0, spinning = false;
    function draw() {
      x.clearRect(0, 0, 560, 560); x.save(); x.translate(R, R); x.rotate(ang);
      for (let i = 0; i < n; i++) {
        const a0 = i / n * 2 * Math.PI, a1 = (i + 1) / n * 2 * Math.PI;
        x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, R - 6, a0, a1); x.closePath(); x.fillStyle = PAL[i % PAL.length]; x.globalAlpha = i % 2 ? .9 : 1; x.fill(); x.globalAlpha = 1;
        x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 3; x.stroke();
        x.save(); x.rotate((a0 + a1) / 2); x.fillStyle = '#fff'; x.font = `700 ${n > 8 ? 24 : 28}px "Plus Jakarta Sans",sans-serif`; x.textAlign = 'right'; x.textBaseline = 'middle';
        let t = String(items[i]); while (x.measureText(t).width > R - 80 && t.length > 3) t = t.slice(0, -2) + '…'; x.fillText(t, R - 28, 0); x.restore();
      }
      x.restore(); x.beginPath(); x.arc(R, R, R - 4, 0, 7); x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 8; x.stroke();
    }
    draw();
    $('#wSpin', s).onclick = () => {
      if (spinning) return; spinning = true; const from = ang, to = ang + 2 * Math.PI * (5 + Math.random() * 2) + Math.random() * 2 * Math.PI, t0 = performance.now(), dur = reduced ? 300 : 3800;
      $('#wRes', s).textContent = '…';
      (function f(t) {
        if (!cv.isConnected) return; const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4); ang = from + (to - from) * e; draw();
        if (k < 1) return requestAnimationFrame(f);
        spinning = false; const a = ((-Math.PI / 2 - ang) % (2 * Math.PI) + 4 * Math.PI) % (2 * Math.PI), i = Math.floor(a / (2 * Math.PI) * n);
        $('#wRes', s).innerHTML = `<b>${esc(items[i])}</b>`; confetti(); try { navigator.vibrate && navigator.vibrate(40); } catch (e2) {}
      })(t0);
    };
    const sv = $('#wSave', s); if (sv) sv.onclick = () => { const L = $('#wTxt', s).value.split('\n').map(v => v.trim()).filter(Boolean).slice(0, 16); if (L.length < 2) { toast('Legalább két lehetőség kell.'); return; } S.wheel = L; save(); openWheel(); toast('Mentve.'); };
  }));
}

/* --- Mennyire ismersz? kvíz --- */
const QSUG = ['Mi a kedvenc kajám?', 'Hol volt az első randink?', 'Mi a kedvenc színem?', 'Melyik cica a lustább?', 'Hova utaznék legszívesebben?', 'Mi a kedvenc filmem?', 'Mit iszom reggel először?', 'Mitől leszek azonnal jókedvű?', 'Mi volt az első közös nyaralásunk?', 'Melyik a kedvenc évszakom?'];
function qOrder(id, n) { let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const o = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [o[i], o[j]] = [o[j], o[i]]; } return o; }
function openQuiz() {
  const me = meK(), ot = otherK(me), L = quizL(), mine = L.filter(q => q.by === me), forMe = L.filter(q => q.by !== me && !q.ans), done = L.filter(q => q.ans).slice(-12).reverse();
  const sc = k => { const A = L.filter(q => q.ans && q.by !== k); return [A.filter(q => q.ans.ok).length, A.length]; };
  sheet(`${head('Mennyire ismersz?', 'play')}
    <div class="stats3" style="grid-template-columns:1fr 1fr">${['n', 'p'].map(k => { const [o, t] = sc(k); return `<div class="stat"><b>${o}/${t}</b><span>${esc(who(k))} talált</span></div>`; }).join('')}</div>
    ${forMe.length ? `<p class="sec">${esc(who(ot))} kérdezi</p>${forMe.map(q => `<div class="qcard"><b>${esc(q.q)}</b><div class="qopts">${qOrder(q.id, q.a.length).map(i => `<button class="btn" data-a="qAns" data-id="${q.id}" data-i="${i}">${esc(q.a[i])}</button>`).join('')}</div></div>`).join('')}` : `<p class="note" style="margin-top:12px">Most nincs megválaszolatlan kérdésed. Írj te egyet ${esc(dat(who(ot)))}!</p>`}
    <p class="sec">Új kérdés ${esc(dat(who(ot)))}</p>
    <div class="chips" style="margin-bottom:10px">${QSUG.filter(t => !mine.some(q => q.q === t)).slice(0, 5).map(t => `<button class="chip" data-a="qSug" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>
    <form id="qForm" class="qform"><input id="qQ" maxlength="100" placeholder="Kérdés" required><input id="qA0" maxlength="40" placeholder="A helyes válasz" required><div class="grid2"><input id="qA1" maxlength="40" placeholder="Rossz válasz 1" required><input id="qA2" maxlength="40" placeholder="Rossz válasz 2" required></div>
      <button class="btn pri block">Kérdés küldése</button></form>
    ${mine.filter(q => !q.ans).length ? `<p class="note">${mine.filter(q => !q.ans).length} kérdésed vár ${esc(who(ot))} válaszára.</p>` : ''}
    ${done.length ? `<p class="sec">Eddigi válaszok</p><ul class="clist">${done.map(q => `<li><span class="ct"><b>${esc(q.q)}</b><small>${esc(who(q.by))} kérdezte · helyes: ${esc(q.a[0])}${q.ans.ok ? '' : ` · tipp: ${esc(q.a[q.ans.i] || '')}`}</small></span>${q.ans.ok ? ic('check', 'width="20" style="color:var(--mint)"') : '<span style="color:var(--rose);font-weight:800">×</span>'}</li>`).join('')}</ul>` : ''}`, glassy(s => {
    $('#qForm', s).onsubmit = e => {
      e.preventDefault(); const v = ['qQ', 'qA0', 'qA1', 'qA2'].map(id => $('#' + id, s).value.trim());
      if (v.some(x => !x)) return; if (new Set(v.slice(1).map(norm)).size < 3) { toast('A három válasz legyen különböző.'); return; }
      hset('quiz/' + uid(), { by: me, q: v[0], a: v.slice(1), t: Date.now() }); toast(`Elküldve! ${who(ot)} legközelebb látja.`); openQuiz();
    };
  }));
}

/* --- Üzenet a másiknak --- */
const NSUG = ['Szeretlek ♥', 'Gondolok rád', 'Hiányzol', 'Büszke vagyok rád', 'Hazafelé jövök', 'Mit eszünk ma?', 'Ölelés jár!', 'Jó éjt, szép álmokat'];
function openNotes() {
  const me = meK(), ot = otherK(me), L = notesL().slice(-30);
  const unread = L.filter(x => x.to === me && !x.read); if (unread.length) hput(Object.fromEntries(unread.map(x => [`notes/${x.id}/read`, Date.now()])));
  sheet(`${head(`Üzenet ${esc(dat(who(ot)))}`, 'play')}
    <div class="chat" id="chat">${L.length ? L.map(x => `<div class="msg ${x.from === me ? 'me' : ''}"><span>${esc(x.txt)}</span><small>${new Date(x.t).toLocaleString('hu-HU', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}${x.from === me && x.read ? ' · látta' : ''}</small></div>`).join('') : `<p class="note" style="text-align:center">Még nincs üzenet. Írj valami kedveset!</p>`}</div>
    <div class="chips" style="margin:10px 0">${NSUG.map(t => `<button class="chip" data-a="nSug" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>
    <form class="tadd" id="nForm" style="margin-top:0"><input id="nIn" maxlength="300" placeholder="Írj ${esc(dat(who(ot)))}…" autocomplete="off" enterkeyhint="send"><button class="plus" aria-label="Küldés">${ic('right')}</button></form>
    <p class="note">Az üzenet ${esc(who(ot))} appjában jelenik meg, a Ma oldal tetején. ${homeOn() ? '' : '<b>Ehhez össze kell kapcsolni a két telefont.</b>'}</p>`, glassy(s => {
    const c = $('#chat', s); c.scrollTop = c.scrollHeight;
    $('#nForm', s).onsubmit = e => { e.preventDefault(); const v = $('#nIn', s).value.trim(); if (v) sendNote(v); };
  }));
}
function sendNote(txt) { const me = meK(); hset('notes/' + uid(), { from: me, to: otherK(me), txt: txt.slice(0, 300), t: Date.now() }); openNotes(); toast(`Elküldve ${dat(who(otherK(me)))}!`); }
function notesCard() {
  const m = unreadNotes().slice(-1)[0]; if (!m) return '<div id="notesCard"></div>';
  return `<div class="card inbox" id="notesCard"><span class="lbl">${ic('heart', 'width="14" fill="currentColor" style="vertical-align:-2px"')} Üzenet ${esc(abl(who(m.from)))} · ${new Date(m.t).toLocaleString('hu-HU', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
    <q>${esc(m.txt)}</q><div class="row" style="gap:8px;margin-top:6px"><button class="btn" data-a="noteRead" data-id="${m.id}" style="background:rgba(255,255,255,.14);color:#fff;min-height:40px">Elolvastam ${ic('heart', 'width="16"')}</button><button class="btn" data-a="pl" data-g="note" style="background:#fff;color:var(--wine);min-height:40px">Válaszolok</button></div></div>`;
}

const PA = {
  play: () => openPlay(),
  pl: el => ({ jump: gameJump, cats: gameCats, kcal: gameKcal, mem: gameMem, coupon: openCoupons, wheel: openWheel, quiz: openQuiz, note: openNotes, bucket: openBucket })[el.dataset.g](),
  cUse: el => { const c = (H.coupons || {})[el.dataset.id]; if (!c) return; hset(`coupons/${el.dataset.id}/used`, Date.now()); if (meK() === 'n') hset('notes/' + uid(), { from: 'n', to: 'p', txt: `Beváltom a kupont: ${cTxt(c.txt)} ♥`, t: Date.now() }); confetti(true); toast(`Beváltva! ${who('p')} üzenetet kapott róla.`); openCoupons(); },
  cpDel: el => { ensurePool(); hset('cpool/' + el.dataset.id, null); openCoupons(); },
  wSet: el => { wheelK = el.dataset.k; openWheel(); },
  qSug: el => { const i = $('#qQ'); if (i) { i.value = el.dataset.t; $('#qA0').focus(); } },
  qAns: el => {
    const q = (H.quiz || {})[el.dataset.id]; if (!q || q.ans) return; const i = +el.dataset.i, ok = i === 0;
    hset(`quiz/${el.dataset.id}/ans`, { i, ok, t: Date.now() });
    if (ok) { confetti(true); toast(pick(['Telitalálat! Ismered, mint a tenyered.', 'Pontosan! Ez szerelem.', 'Talált! Jár egy puszi.'])); } else toast(`Nem talált… a helyes: ${q.a[0]}. Majd legközelebb!`);
    openQuiz();
  },
  nSug: el => { const i = $('#nIn'); if (i) { i.value = el.dataset.t; i.focus(); } },
  noteRead: el => { hset(`notes/${el.dataset.id}/read`, Date.now()); const c = $('#notesCard'); if (c) c.outerHTML = notesCard(); updateGrab(); },
  goPlay: () => { closeSheet(); openPlay(); },
};

let pokes = [];
const A = {
  close: closeSheet,
  poke: () => {
    const m = $('#masc'); if (m) { m.classList.remove('bounce'); void m.getBoundingClientRect(); m.classList.add('bounce'); }
    const b = $('#bubble'), now = Date.now(); pokes = pokes.filter(t => now - t < 2500); pokes.push(now);
    if (pokes.length >= 5 && D.msg.secret) {
      pokes = []; confetti(true); if (b) b.textContent = pick(D.msg.secret);
      S.eggs.poke = (S.eggs.poke || 0) + 1; save(); if (S.eggs.poke === 1) toast('Titok felfedezve! Nyomd meg hosszan a középső + gombot is…');
    } else if (b) b.textContent = pick(D.msg.jokes);
  },
  goToday: () => { sel = todayKey(); renderToday(); },
  day: el => { sel = el.dataset.k; lastNum = null; renderToday(); },
  wk: el => { sel = addDays(sel, +el.dataset.v); if (sel > todayKey()) sel = todayKey(); lastNum = null; renderToday(); },
  food: el => openFood(el.dataset.m),
  scan: () => openFood(defMeal(), 'kod'),
  ftab: el => { fx.tab = el.dataset.t; stopScanner(); $$('.seg button[data-a="ftab"]').forEach(b => b.classList.toggle('on', b === el)); foodBody(); },
  online: () => searchOnline(),
  codeGo: () => onCode($('#code').value),
  pickF: (el, e) => {
    if (e.target.closest('[data-a="quick"]')) return;
    const src = el.dataset.s, i = +el.dataset.i;
    const f = src === 'recent' ? S.recent[i].food : src === 'fav' ? S.favs[i] : (listRef[src] || [])[i];
    if (!f) return;
    openPortion(f, { meal: fx.meal, back: 'backFood' }); if (src === 'recent' && !f.u) { px.g = S.recent[i].g; pUpd(true); }
  },
  quick: el => { const r = S.recent[+el.dataset.i]; if (!r) return; addFood(r.food, r.g, fx.meal); afterAdd(r.food.name, r.food.kcal * r.g / 100); },
  backFood: () => renderFood(),
  backPlan: () => { if (sheetBackPlan) openPlan(sheetBackPlan); },
  fav: el => { const f = px.food, k = fkey(f), has = S.favs.some(x => fkey(x) === k); S.favs = has ? S.favs.filter(x => fkey(x) !== k) : [slim(f)].concat(S.favs).slice(0, 100); save(); el.innerHTML = ic('heart', has ? '' : 'fill="currentColor"'); toast(has ? 'Kivéve a kedvencekből.' : 'Kedvenc lett!'); },
  pmode: el => { px.mode = el.dataset.m; $$('[data-a="pmode"]').forEach(b => b.classList.toggle('on', b === el)); pUpd(true); },
  pstep: el => { const d = +el.dataset.d; px.g = Math.max(0, px.mode === 'u' ? px.g + d * px.food.u * .5 : (px.food.recipe ? px.g + d * 25 : px.g + d * 10)); pUpd(true); },
  pset: el => { px.g = +el.dataset.g; pUpd(true); },
  pmeal: el => { px.meal = el.dataset.m; $$('[data-a="pmeal"]').forEach(b => b.classList.toggle('on', b === el)); pUpd(false); },
  psave: () => {
    if (!(px.g > 0)) { toast('Adj meg egy mennyiséget.'); return; }
    if (px.e) { const f = px.food, k = px.g / 100; Object.assign(px.e, { meal: px.meal, g: px.g, kcal: f.kcal * k, p: f.p * k, c: f.c * k, f: f.f * k }); save(); closeSheet(); renderToday(); toast('Módosítva.'); return; }
    addFood(px.food, px.g, px.meal); afterAdd(px.food.name, px.food.kcal * px.g / 100);
  },
  pdel: () => { const d = day(), i = d.entries.indexOf(px.e); if (i < 0) return; const [e] = d.entries.splice(i, 1), k = sel; save(); closeSheet(); renderToday(); toast(`${e.name} törölve.`, 'Visszavonás', () => { day(k).entries.splice(i, 0, e); save(); renderToday(); }); },
  editE: el => { const e = day().entries.find(x => x.id === el.dataset.id); if (!e) return; const f = e.food || { name: e.name, kcal: e.kcal / e.g * 100, p: e.p / e.g * 100, c: e.c / e.g * 100, f: e.f / e.g * 100 }; openPortion(f, { entry: e }); },
  glass: el => {
    const d = day(), i = +el.dataset.i, before = d.water, nv = (i + 1) * 250;
    d.water = before === nv ? i * 250 : nv; save(); renderToday();
    if (before < S.profile.water && d.water >= S.profile.water) { confetti(); toast(say(D.msg.waterDone)); } else if (d.water > before) toast(say(D.msg.water));
  },
  water1: () => { closeSheet(); const d = day(todayKey()), b = d.water; d.water += 250; save(); sel = todayKey(); location.hash = 'ma'; renderToday(); if (b < S.profile.water && d.water >= S.profile.water) { confetti(); toast(say(D.msg.waterDone)); } else toast(say(D.msg.water)); },
  activity: () => openActivity(),
  delBurn: el => { const d = day(), i = d.burn.findIndex(b => b.id === el.dataset.id); if (i < 0) return; const [b] = d.burn.splice(i, 1), k = sel; save(); renderToday(); toast(`${b.name} törölve.`, 'Visszavonás', () => { day(k).burn.splice(i, 0, b); save(); renderToday(); }); },
  recipe: el => openRecipe(+el.dataset.i),
  reco: el => {
    const t = el.dataset.t, v = el.dataset.v;
    if (t === 'recipe') openRecipe(+v);
    else if (t === 'food') { const f = D.foods.find(x => x.name === v); if (f) { fx.meal = defMeal(); openPortion(f, { meal: defMeal() }); } }
    else if (t === 'water') A.water1();
    else { $('#recoT').textContent = pick(D.msg.jokes); }
  },
  weighIn: () => openWeigh(),
  wstep: el => { const i = $('#wkg'); i.value = r1((+i.value || 0) + +el.dataset.d); },
  wsave: () => { if (saveWeight(+$('#wkg').value, $('#wdate').value || todayKey())) { closeSheet(); toast('Elmentve. Te ennél sokkal többet érsz!'); refresh(); } },
  delW: el => { const i = S.weights.findIndex(w => w.d === el.dataset.d); if (i < 0) return; const [w] = S.weights.splice(i, 1); save(); renderProgress(); toast('Mérés törölve.', 'Visszavonás', () => { S.weights.splice(i, 0, w); save(); renderProgress(); }); },
  goTrain: () => { closeSheet(); location.hash = 'edzes'; },
  plan: el => openPlan(el.dataset.id),
  ex: el => openEx(el.dataset.id, el.dataset.back),
  exf: el => { exFilter = el.dataset.g; renderTrain(); },
  startPlan: el => startSession(D.plans.find(p => p.id === el.dataset.id), +el.dataset.w),
  freeStart: () => startSession(null),
  resume: () => openSession(),
  sHide: () => hideSession(),
  exInfo: el => openEx(el.dataset.id),
  rmItem: el => { const i = +el.dataset.i, [it] = S.active.items.splice(i, 1); save(); renderSession(); toast(`${EX[it.ex].name} eltávolítva.`, 'Visszavonás', () => { S.active.items.splice(i, 0, it); save(); renderSession(); }); },
  addSet: el => { const it = S.active.items[+el.dataset.i], l = it.sets[it.sets.length - 1]; it.sets.push({ kg: l ? l.kg : '', reps: l ? l.reps : '', done: false }); save(); renderSession(); },
  setDone: (el) => {
    const i = +el.dataset.i, j = +el.dataset.j, it = S.active.items[i], s = it.sets[j], tr = el.closest('tr');
    s.done = !s.done;
    if (s.done) { const ins = $$('input', tr); ins.forEach(inp => { if (!inp.value && inp.placeholder && inp.placeholder !== '-') { inp.value = inp.placeholder; s[inp.dataset.f] = inp.placeholder; } }); }
    tr.classList.toggle('done', s.done); save();
    const last = i === S.active.items.length - 1 && S.active.items[i].sets.every(x => x.done);
    if (s.done && !last && it.rest) runTimer(it.rest, say(D.msg.rest), '#f2d6d3', null);
    if (s.done && last) toast('Az utolsó sorozat is kész! Nyomd meg a Befejezést.');
  },
  workT: el => { const i = +el.dataset.i, it = S.active.items[i], sec = +(String(it.target).match(/\d+/) || [30])[0], j = it.sets.findIndex(s => !s.done);
    runTimer(sec, 'Hajrá! ' + EX[it.ex].name, '#c97b63', () => { if (j >= 0) { it.sets[j].done = true; it.sets[j].reps = String(sec); save(); renderSession(); if (it.rest && it.sets.some(s => !s.done)) runTimer(it.rest, say(D.msg.rest), '#f2d6d3', null); } }); },
  pickEx: () => pickExercise(),
  addToSess: el => { if (!S.active) return; S.active.items.push(mkItem(el.dataset.id, 3, '10', 60)); save(); closeSheet(); renderSession(); toast(`${EX[el.dataset.id].name} hozzáadva.`); if (!$('#session').classList.contains('on')) openSession(); },
  tPlus: () => { if (tm) { tm.end += 15000; tm.total += 15; } },
  tSkip: () => endTimer(false),
  sFinish: () => finishSession(),
  sDiscard: () => sheet(`${head('Elveted az edzést?')}<p>A mostani edzés adatai elvesznek.</p><button class="btn block" data-a="close">Mégse</button><button class="btn pri block" style="margin-top:8px" data-a="sDiscardYes">Igen, elvetem</button>`),
  sDiscardYes: () => { S.active = null; save(); closeSheet(); clearInterval(clockI); $('#session').classList.remove('on'); document.body.style.overflow = ''; refresh(); },
  sess: el => openSess(el.dataset.id),
  delSess: el => { const id = el.dataset.id, i = S.sessions.findIndex(s => s.id === id); if (i < 0) return; const [s] = S.sessions.splice(i, 1); const dk = keyOf(new Date(s.start)), d = day(dk), bi = d.burn.findIndex(b => b.session === id), b = bi >= 0 ? d.burn.splice(bi, 1)[0] : null; save(); closeSheet(); refresh();
    toast('Edzés törölve.', 'Visszavonás', () => { S.sessions.splice(i, 0, s); if (b) day(dk).burn.push(b); save(); refresh(); }); },
  statN: el => { statN = +el.dataset.n; renderProgress(); },
  export: () => download(Object.assign({}, S, { homeData: H }), ''),
  exportP: async () => {
    toast('Fotók csomagolása…');
    const toURL = b => new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); });
    const ph = []; for (const p of photos) ph.push({ id: p.id, d: p.d, t: p.t, pose: p.pose, note: p.note, img: await toURL(p.blob), th: await toURL(p.thumb) });
    download(Object.assign({}, S, { homeData: H, photos: ph }), '-fotokkal');
  },
  wipe: () => sheet(`${head('Minden adat törlése?')}<p>Ez véglegesen töröl minden naplót, edzést, fotót és beállítást erről a telefonról. Előtte érdemes egy mentést készíteni.</p><button class="btn block" data-a="close">Mégse</button><button class="btn pri block" style="margin-top:8px" data-a="wipeYes">Igen, mindent törlök</button>`),
  wipeYes: async () => { localStorage.removeItem(KEY); disconnectH(); localStorage.removeItem(HKEY); localStorage.removeItem(HQKEY); H = homeDefaults(); HQ = {}; try { await PDB.clear(); } catch (e) {} photos = []; S = loadState(); closeSheet(); location.hash = 'ma'; onboarding(); },
  mood: el => { const d = day(), m = el.dataset.m; if (d.mood === m) { delete d.mood; } else { d.mood = m; d.moodR = Math.floor(Math.random() * D.msg.moodReply[m].length); } save(); renderToday(); },
  readMsg: el => { const m = S.inbox.find(x => x.id === el.dataset.id); if (m) m.read = true; save(); renderToday(); },
  pushOn: () => pushOn(),
  pushLater: () => { S.pushAsked = true; save(); renderToday(); },
  photo: el => openPhoto(el.dataset.id),
  cmpPick: el => cmpPick(el.dataset.id),
  cmp: el => openCompare(el.dataset.a1, el.dataset.a2),
  delPhoto: el => sheet(`${head('Törlöd a fotót?')}<p>A fotó végleg törlődik erről a telefonról.</p><button class="btn block" data-a="close">Mégse</button><button class="btn pri block" style="margin-top:8px" data-a="delPhotoYes" data-id="${esc(el.dataset.id)}">Igen, törlöm</button>`),
  delPhotoYes: async el => { const id = el.dataset.id; try { await PDB.del(id); } catch (e) {} photos = photos.filter(p => p.id !== id); closeSheet(); renderProgress(); toast('Fotó törölve.'); },
};
Object.assign(A, HA, JA, PA, BA);
$('#pgrab').addEventListener('click', () => openPlay());
{ let y0 = null; const tb = $('.tabbar'), g = $('#pgrab');
  [tb, g].forEach(el => {
    el.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener('touchmove', e => { if (y0 != null && e.touches[0].clientY - y0 < -30) { y0 = null; if (!$('#sheetWrap').classList.contains('on')) openPlay(); } }, { passive: true });
    el.addEventListener('touchend', () => { y0 = null; }, { passive: true });
  }); }
updateGrab();

document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const f = A[el.dataset.a]; if (!f) return;
  if (el.dataset.a === 'quick') { e.stopPropagation(); }
  f(el, e);
});
let fabT = null, fabLong = false;
$('#fab').addEventListener('pointerdown', () => { fabLong = false; clearTimeout(fabT); fabT = setTimeout(() => { fabLong = true; confetti(true); toast(pick(D.msg.love || D.msg.cheers)); try { navigator.vibrate && navigator.vibrate(30); } catch (e) {} }, 650); });
['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => $('#fab').addEventListener(ev, () => clearTimeout(fabT)));
$('#fab').addEventListener('contextmenu', e => e.preventDefault());
$('#fab').addEventListener('click', () => { if (fabLong) { fabLong = false; return; } if ($('#sheetWrap').classList.contains('on')) closeSheet(); else quickAdd(); });

/* ---------- init ---------- */
function download(obj, suffix) {
  save(true); const blob = new Blob([JSON.stringify(obj)], { type: 'application/json' }), a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = `niki-napja-mentes${suffix}-${todayKey()}.json`; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); toast('Mentés elkészült.');
}
route();
loadPhotos();
initPush();
connectH(); flushH(); pushSum(true);
if (!S.profile.onboarded) onboarding();
else if (!(S.eggs || {}).playHint) setTimeout(() => { if ($('#sheetWrap').classList.contains('on')) return; S.eggs = S.eggs || {}; S.eggs.playHint = 1; save(); toast('Újdonság: húzd fel a kis üveg fület a menü fölött, ott a Játszótér!', 'Mutasd', () => openPlay()); }, 2500);
if (S.active) toast('Folyamatban van egy edzés.', 'Folytatás', () => openSession());
// refresh the "today" view when the date changes while the app stays open
let lastDay = todayKey();
setInterval(() => { const k = todayKey(); if (k !== lastDay) { if (sel === lastDay) sel = k; lastDay = k; if (cur === 'ma') renderToday(); } }, 60000);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
