// Niki napja widgetek a Scriptable apphoz (iPhone főképernyő).
// Az app (Otthon > Widgetek a főképernyőre) kitölti a kódot és a módot, csak be kell másolni.
// Módok: szerelem (nem kell hozzá semmi), napom (Niki mai számai), otthon (közös napló).
// Kis és közepes méretben is működik.

const MODE = '__MODE__';
const CODE = '__CODE__';
const DB = '__DB__';
const APP = 'https://kovsha.github.io/niki-napja/';
const DATES0 = { anniv: '2023-12-18', engage: '2026-04-18', bday: '2001-02-18', pbday: '2000-07-31' };

const pad = n => String(n).padStart(2, '0');
const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const dayDiff = (a, b) => Math.round((parseKey(b) - parseKey(a)) / 864e5);
const today = keyOf(new Date());

const FM = FileManager.local();
async function load() {
  const fm = FM, cache = fm.joinPath(fm.documentsDirectory(), 'niki-napja-widget.json');
  if (!CODE || !DB || CODE.startsWith('__')) { try { return JSON.parse(fm.readString(cache)); } catch (e) { return {}; } }
  try {
    const r = new Request(`${DB}/h/${CODE}.json`); r.timeoutInterval = 10;
    const h = await r.loadJSON();
    if (h && typeof h === 'object') { fm.writeString(cache, JSON.stringify(h)); return h; }
  } catch (e) {}
  try { return JSON.parse(fm.readString(cache)); } catch (e) { return {}; }
}

function compute(H) {
  const names = Object.assign({ n: 'Niki', p: 'Laci' }, H.names || {});
  if (!names.p || names.p === 'Párom') names.p = 'Laci';
  const who = k => k === 'b' ? 'együtt' : names[k] || '';
  const dates = Object.assign({}, DATES0, H.dates || {});
  const together = dates.anniv && dates.anniv.length === 10 ? dayDiff(dates.anniv, today) : 0;
  // next special day
  const y = +today.slice(0, 4), ev = [];
  for (const [id, label] of [['anniv', 'Évforduló'], ['engage', 'Eljegyzés évfordulója'], ['bday', `${names.n} szülinapja`], ['pbday', `${names.p} szülinapja`]]) {
    const v = dates[id] || '', md = v.slice(-5); if (!md) continue;
    let t = `${y}-${md}`; if (t < today) t = `${y + 1}-${md}`;
    const age = v.length === 10 && (id === 'bday' || id === 'pbday') ? +t.slice(0, 4) - +v.slice(0, 4) : 0;
    ev.push({ label: age ? label.replace('szülinapja', `${age}. szülinapja`) : label, n: dayDiff(today, t) });
  }
  ev.sort((a, b) => a.n - b.n);
  // shift today
  let shift = null; const s = (H.shifts || {})[today];
  if (s) { const t = (H.types || {})[s.tp] || {}; shift = { name: s.tp === 'x' ? 'Egyedi' : t.name || 'Műszak', from: s.from != null ? s.from : t.from || '', to: s.to != null ? s.to : t.to || '' }; }
  // cats
  const cats = Object.entries(H.cats || {}).filter(([, c]) => c && c.name);
  const slots = [['reggel', 'Reggel'], ['del', 'Dél'], ['este', 'Este']].map(([id, n]) => {
    const fed = cats.filter(([cid]) => Object.values(H.feed || {}).some(f => f && f.d === today && f.slot === id && f.cat === cid)).length;
    return { n, ok: cats.length && fed === cats.length };
  });
  const lit = Object.values(H.litter || {}).filter(Boolean).sort((a, b) => b.t - a.t)[0];
  const todos = Object.values(H.todos || {}).filter(x => x && x.txt && !x.done);
  const openT = todos.filter(x => (x.l || 't') === 't').length, openS = todos.filter(x => x.l === 's').length;
  // due chores
  const due = Object.entries(H.chores || {}).filter(([, c]) => c && c.name).map(([id, c]) => {
    let last = null; for (const l of Object.values(H.choreLog || {})) if (l && l.c === id && (!last || l.t > last.t)) last = l;
    if (!last) return null; const days = dayDiff(keyOf(new Date(last.t)), today), e = Math.max(1, +c.every || 7);
    return days >= e ? { name: c.name, r: days / e } : null;
  }).filter(Boolean).sort((a, b) => b.r - a.r);
  return { names, who, together, ev, shift, slots, lit, openT, openS, due, sum: (H.sum || {}).n || null };
}

function ago(t) {
  const m = Math.round((Date.now() - t) / 6e4); if (m < 60) return `${Math.max(1, m)} perce`;
  const h = Math.round(m / 60); if (h < 24) return `${h} órája`; const d = Math.round(h / 24); return d === 1 ? 'tegnap' : `${d} napja`;
}

function bg(w) {
  const g = new LinearGradient(); g.colors = [new Color('#4a1428'), new Color('#7d2a47')]; g.locations = [0, 1]; g.startPoint = new Point(0, 0); g.endPoint = new Point(1, 1);
  w.backgroundGradient = g; w.setPadding(14, 16, 14, 16);
}
const line = (stack, txt, size, col, bold, italic) => { const t = stack.addText(txt); t.font = italic ? Font.italicSystemFont(size) : bold ? Font.boldRoundedSystemFont(size) : Font.mediumRoundedSystemFont(size); t.textColor = col; t.lineLimit = italic ? 4 : 1; t.minimumScaleFactor = 0.7; return t; };

function buildHome(X, family) {
  const w = new ListWidget();
  bg(w); w.url = APP + '#otthon';
  const white = Color.white(), soft = new Color('#ffffff', 0.72), gold = new Color('#e8c79a');

  if (family === 'small') {
    line(w, '♥ együtt', 12, soft, true);
    line(w, X.together ? `${X.together} nap` : 'Niki napja', 26, white, true);
    w.addSpacer(4);
    if (X.ev[0]) line(w, X.ev[0].n === 0 ? `Ma: ${X.ev[0].label}!` : `${X.ev[0].label}: ${X.ev[0].n} nap`, 11, gold, true);
    w.addSpacer();
    line(w, 'Cicák  ' + X.slots.map(s => s.ok ? '●' : '○').join(' '), 13, white, true);
    if (X.shift) line(w, `${X.names.n}: ${X.shift.name}`, 11, soft);
    return w;
  }

  const top = w.addStack(); top.centerAlignContent();
  const l = top.addStack(); l.layoutVertically();
  line(l, X.together ? `♥ ${X.together} napja együtt` : '♥ Niki napja', 16, white, true);
  if (X.ev[0]) line(l, X.ev[0].n === 0 ? `Ma: ${X.ev[0].label}!` : `${X.ev[0].label}: még ${X.ev[0].n} nap`, 11, gold, true);
  top.addSpacer();
  if (X.shift) { const r = top.addStack(); r.layoutVertically(); line(r, `${X.names.n} ma`, 10, soft); line(r, X.shift.name, 13, white, true); if (X.shift.from) line(r, `${X.shift.from}-${X.shift.to}`, 10, soft); }
  w.addSpacer(8);
  const cats = w.addStack(); cats.spacing = 8;
  for (const s of X.slots) {
    const c = cats.addStack(); c.setPadding(4, 8, 4, 8); c.cornerRadius = 10;
    c.backgroundColor = s.ok ? new Color('#e8c79a', 0.9) : new Color('#ffffff', 0.14);
    line(c, (s.ok ? '✓ ' : '') + s.n, 11, s.ok ? new Color('#4a1428') : white, true);
  }
  w.addSpacer(6);
  line(w, `Alom: ${X.lit ? `${ago(X.lit.t)}, ${X.who(X.lit.by)}` : 'nincs még bejegyzés'}`, 11, soft);
  const parts = [X.openT ? `${X.openT} teendő` : '', X.openS ? `${X.openS} a bevásárlólistán` : '', X.due[0] ? `esedékes: ${X.due.slice(0, 2).map(c => c.name.toLowerCase()).join(', ')}` : ''].filter(Boolean);
  line(w, parts.length ? parts.join(' · ') : 'Minden kész, irány a kanapé!', 11, soft);
  return w;
}

async function dailyText() {
  // the same "message of the day" as the app, read from the app's data.js (cached for offline)
  const cache = FM.joinPath(FM.documentsDirectory(), 'niki-napja-data.js');
  let txt = null;
  try { const r = new Request(APP + 'data.js'); r.timeoutInterval = 10; txt = await r.loadString(); if (txt && txt.includes('APPDATA')) FM.writeString(cache, txt); else txt = null; } catch (e) {}
  if (!txt) try { txt = FM.readString(cache); } catch (e) {}
  if (!txt) return 'Ma is jó, hogy vagy.';
  try {
    const window = {}; eval(txt); const L = window.APPDATA.msg.daily;
    const n = Math.floor(parseKey(today).getTime() / 864e5); return L[((n * 37) % L.length + L.length) % L.length];
  } catch (e) { return 'Ma is jó, hogy vagy.'; }
}

function ring(frac, over, size) {
  const c = new DrawContext(); c.size = new Size(size, size); c.opaque = false; c.respectScreenScale = true;
  const lw = size * 0.1, r = (size - lw) / 2, cx = size / 2;
  c.setStrokeColor(new Color('#ffffff', 0.2)); c.setLineWidth(lw); c.strokeEllipse(new Rect(lw / 2, lw / 2, size - lw, size - lw));
  const arc = (f, col) => { if (f <= 0) return; const p = new Path(), pts = []; const n = Math.max(2, Math.round(80 * f));
    for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + 2 * Math.PI * f * i / n; pts.push(new Point(cx + r * Math.cos(a), cx + r * Math.sin(a))); }
    p.addLines(pts); c.addPath(p); c.setStrokeColor(col); c.setLineWidth(lw); c.strokePath(); };
  arc(Math.min(1, frac), new Color('#e8c79a')); arc(Math.min(1, over), new Color('#d98a7a'));
  return c.getImage();
}

function buildNapom(X, family) {
  const w = new ListWidget(); bg(w); w.url = APP + '#ma';
  const white = Color.white(), soft = new Color('#ffffff', 0.72), gold = new Color('#e8c79a');
  const s = X.sum && X.sum.d === today ? X.sum : null;
  const MOOD = { szuper: 'Szuper', jol: 'Jól', meg: 'Megvagyok', faradt: 'Fáradt', nehez: 'Nehéz nap' };
  const eaten = s ? s.kcal : 0, budget = s ? s.budget : (X.sum && X.sum.budget) || 0, left = budget - eaten;
  if (!budget) { line(w, `${X.names.n} napja`, 15, white, true); w.addSpacer(6); line(w, 'Még nincs adat. Kapcsold be az appban: Otthon, Widgetek, összefoglaló küldése.', 11, soft, false, true); return w; }
  const img = ring(eaten / budget, Math.max(0, (eaten - budget) / budget), family === 'small' ? 70 : 96);
  if (family === 'small') {
    const top = w.addStack(); top.centerAlignContent(); const im = top.addImage(img); im.imageSize = new Size(58, 58); top.addSpacer();
    w.addSpacer(6);
    line(w, `${Math.abs(left)} kcal`, 20, white, true);
    line(w, left >= 0 ? 'maradt mára' : 'a keret felett', 11, soft);
    line(w, `Víz ${((s ? s.water : 0) / 1000).toFixed(1).replace('.', ',')} / ${((X.sum.wg || 2000) / 1000).toFixed(1).replace('.', ',')} l`, 11, gold, true);
    return w;
  }
  const row = w.addStack(); row.centerAlignContent();
  const im = row.addImage(img); im.imageSize = new Size(92, 92); row.addSpacer(14);
  const col = row.addStack(); col.layoutVertically();
  line(col, `${X.names.n} napja · ma`, 12, soft, true);
  line(col, `${Math.abs(left)} kcal ${left >= 0 ? 'maradt' : 'felett'}`, 20, white, true);
  line(col, `${eaten} / ${budget} kcal${s && s.burned ? ` · ${s.burned} égetett` : ''}`, 11, soft);
  col.addSpacer(4);
  line(col, `Víz: ${((s ? s.water : 0) / 1000).toFixed(1).replace('.', ',')} / ${((X.sum.wg || 2000) / 1000).toFixed(1).replace('.', ',')} l`, 12, gold, true);
  line(col, `Fehérje: ${s ? s.p : 0} / ${X.sum.pt || 0} g`, 11, soft);
  if (s && s.mood) line(col, `Hangulat: ${MOOD[s.mood] || ''}`, 11, soft);
  row.addSpacer();
  return w;
}

async function buildLove(X, family) {
  const w = new ListWidget(); bg(w); w.url = APP + '#naplo';
  const white = Color.white(), soft = new Color('#ffffff', 0.75), gold = new Color('#e8c79a');
  const ev = X.ev[0];
  const evTxt = ev ? (ev.n === 0 ? `Ma: ${ev.label}!` : `${ev.label}: még ${ev.n} nap`) : '';
  if (family === 'small') {
    line(w, '♥ együtt', 12, gold, true);
    line(w, `${X.together} nap`, 28, white, true);
    line(w, `${X.names.n} és ${X.names.p}`, 11, soft);
    w.addSpacer();
    if (ev) line(w, evTxt, 11, gold, true);
    return w;
  }
  const top = w.addStack(); top.bottomAlignContent();
  line(top, `${X.together}`, 30, white, true); top.addSpacer(6);
  const l = top.addStack(); l.layoutVertically(); line(l, 'napja együtt ♥', 13, gold, true); line(l, `${X.names.n} és ${X.names.p}`, 11, soft);
  top.addSpacer();
  if (ev) { const r = top.addStack(); r.layoutVertically(); line(r, ev.n === 0 ? 'Ma!' : `még ${ev.n} nap`, 13, white, true); line(r, ev.label, 10, soft); }
  w.addSpacer(10);
  line(w, await dailyText(), 13, white, false, true);
  return w;
}

const X = compute(await load());
const fam = config.widgetFamily || 'medium';
const mode = MODE.startsWith('__') ? 'otthon' : MODE;
const widget = mode === 'szerelem' ? await buildLove(X, fam) : mode === 'napom' ? buildNapom(X, fam) : buildHome(X, fam);
widget.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
if (config.runsInWidget) Script.setWidget(widget);
else if (fam === 'small') await widget.presentSmall(); else await widget.presentMedium();
Script.complete();
