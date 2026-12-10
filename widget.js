// Niki napja widget a Scriptable apphoz (iPhone főképernyő).
// Az app (Otthon > Beállítások > Widget a főképernyőre) kitölti a kódot, csak be kell másolni.
// Kis és közepes méretben is működik. A közös adatbázisból olvas: együtt töltött napok,
// visszaszámláló, Niki beosztása, cicák etetése, alom, teendők, esedékes házimunka.

const CODE = '__CODE__';
const DB = '__DB__';
const APP = 'https://kovsha.github.io/niki-napja/';
const DATES0 = { anniv: '2023-12-18', engage: '2026-04-18', bday: '02-18', pbday: '07-31' };

const pad = n => String(n).padStart(2, '0');
const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const dayDiff = (a, b) => Math.round((parseKey(b) - parseKey(a)) / 864e5);
const today = keyOf(new Date());

async function load() {
  const fm = FileManager.local(), cache = fm.joinPath(fm.documentsDirectory(), 'niki-napja-widget.json');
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
    const md = (dates[id] || '').slice(-5); if (!md) continue;
    let t = `${y}-${md}`; if (t < today) t = `${y + 1}-${md}`;
    ev.push({ label, n: dayDiff(today, t) });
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
  return { names, who, together, ev, shift, slots, lit, openT, openS, due };
}

function ago(t) {
  const m = Math.round((Date.now() - t) / 6e4); if (m < 60) return `${Math.max(1, m)} perce`;
  const h = Math.round(m / 60); if (h < 24) return `${h} órája`; const d = Math.round(h / 24); return d === 1 ? 'tegnap' : `${d} napja`;
}

function build(X, family) {
  const w = new ListWidget();
  const g = new LinearGradient(); g.colors = [new Color('#4a1428'), new Color('#7d2a47')]; g.locations = [0, 1]; g.startPoint = new Point(0, 0); g.endPoint = new Point(1, 1);
  w.backgroundGradient = g; w.url = APP + '#otthon'; w.setPadding(14, 16, 14, 16);
  const white = Color.white(), soft = new Color('#ffffff', 0.72), gold = new Color('#e8c79a');
  const line = (stack, txt, size, col, bold) => { const t = stack.addText(txt); t.font = bold ? Font.boldRoundedSystemFont(size) : Font.mediumRoundedSystemFont(size); t.textColor = col; t.lineLimit = 1; t.minimumScaleFactor = 0.7; return t; };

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

const X = compute(await load());
const fam = config.widgetFamily || 'medium';
const widget = build(X, fam);
widget.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
if (config.runsInWidget) Script.setWidget(widget);
else if (fam === 'small') await widget.presentSmall(); else await widget.presentMedium();
Script.complete();
