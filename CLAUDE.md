# Niki napja

Personal calorie / water / workout tracker PWA (Yazio-like) that the owner built for their partner, Niki.
UI language: Hungarian. Tone: premium look, warm and playful copy (cute messages, jokes, "Nyuszi" the bunny mascot).
Target device: Niki's iPhone, installed from Safari via "Add to Home Screen".

## Stack
- Plain HTML/CSS/JS, no build step, no dependencies to install.
- `index.html` shell + bottom tab bar; `app.css` styles (light/dark via `light-dark()`); `app.js` all logic;
  `data.js` built-in content (foods per 100 g, recipes, exercises with how-to, workout plans, cardio METs, messages);
  `sw.js` offline cache; `manifest.webmanifest` + `icons/`.
- All user data lives in `localStorage` key `niki-app:v1` (one JSON object `S`). Keep that key and the shape
  backward compatible: Niki's existing data must still load after an update. Export/import JSON is in the "Én" tab.
- Progress photos: IndexedDB `niki-photos` / store `photos` ({id, d, t, pose, note, blob, thumb}), JPEG-compressed on device,
  never uploaded. "Mentés fotókkal" exports them as data URLs inside the backup JSON; import restores them.
- Push: OneSignal Web SDK v16, App ID in `config.js` (empty = feature hidden). OneSignal's worker is imported at the top
  of our own `sw.js` (one service worker per scope); init passes serviceWorkerPath/scope derived from location.
  Received notifications are kept in `S.inbox` (shown on Today and under Én → Üzenetek).
- Design: "elegant, warm" – wine #6e1f3a hero, powder blush, champagne accents, Fraunces + Plus Jakarta Sans.
  Daily note (`D.msg.daily`, one per date) and mood check-in (`day.mood`) on the Today screen.
- "Otthon" tab (cats Yuki & Hina: 3 meals/day with who fed whom, litter log, Niki's work schedule with shift
  templates + custom times). Shared between Niki's and her partner's phone via Firebase Realtime Database REST
  (`firebaseDbUrl` in config.js; empty = local only). Data under `/h/<24-char random household code>`; rules allow
  read/write only on paths with code length >= 20. Local cache `niki-app:home`, offline write queue `niki-app:homeq`,
  live updates via EventSource (`put`/`patch` events). `S.home = {code, me: 'n'|'p'}` per device.
  Otthon has 3 sub-tabs: Cicák, Teendők (shared to-do + shopping list `todos/{id}: {txt, l:'t'|'s', by, t, done:{by,t}}`,
  chores `chores/{id}: {name, every(days), o}` + `choreLog/{id}: {c, by, t}`, monthly score), Beosztás. Default chores use fixed ids and are
  written to the DB on the first chore change (`ensureChores`, flag `cs`). Shared special dates `dates: {anniv, bday, pbday}` (YYYY-MM-DD); built-in fallbacks DATES0 (anniv 2023-12-18, engagement 2026-04-18, Niki 2001-02-18, Laci 2000-07-31; birthday messages show the age). Partner's name: Laci.
- Easter eggs: December snow + Santa hat on Nyuszi, special-day messages (`D.msg.special`, Easter computed, anniversary/birthday,
  every 100th day together) with one-time confetti (`S.eggs`), 5 quick taps on Nyuszi, long-press on the centre + button,
  secret words in food search (`D.msg.words`), h:h times (11:11) in the bubble.
- Tab bar (floating glass pill): Ma, Edzés, Napló, [+], Haladás, Otthon, Én. The header user button (.mebtn) is hidden.
- Napló (#naplo): per-day journal in `S.days[k].j = {e: energy 1-5, st: stress 1-5, sl: sleep hours, tags[], txt, best, gr}`; mood stays in
  `day.mood` (shared with the Today card). Review: month calendar with mood faces, 30-day mood/energy chart, stats, "egy éve/hónapja ma",
  entry list. Glass cards use class `.gl` (NOT `.glass`, that is the water glass).
- Chores/to-dos can be done "Együtt" (`by: 'b'`), counted for both in the monthly score.
- `widget.js`: Scriptable (iOS) home-screen widgets, 3 modes (`__MODE__`): `szerelem` (days together, countdown, daily message read from
  data.js; needs no link), `napom` (Niki's today numbers from `/h/<code>/sum/n`, pushed by `pushSum()` only when Niki opts in, `S.wsum`),
  `otthon` (shared data). Otthon > "Widgetek a főképernyőre" card copies it with `__CODE__`/`__DB__`/`__MODE__` filled in.
  Real WidgetKit widgets are impossible for a PWA.
- Játszótér (playground): glass handle `#pgrab` above the tab bar (tap, or swipe up on the tab bar) opens `openPlay()`; badge = unread notes + open quiz questions.
  Games run full screen in a `.game` overlay (`openGame(title, html, setup)`: HUD with stats, pause, start/pause/end panels via `data-gx`, auto-pause when the app is hidden).
  Records in `S.games`: Nyuszi-ugróka (canvas runner: lives, levels, day/night, golden carrot, heart, star shield, bees), Cica-etetés (45 s, combo multiplier,
  cucumber -1 life, clock +5 s), Melyik a több? (kcal/protein/carb modes, timer, lives, `kq` records per mode), Memória (3 levels, best times in `mem`).
  Shared extras in H: `coupons/{id}: {txt, d, t, used}` (Niki scratches one per day from `cpool`, Laci edits the pool; defaults COUPONS0, written on first edit),
  `quiz/{id}: {by, q, a:[correct, wrong1, wrong2], t, ans:{i, ok, t}}`, `notes/{id}: {from, to, txt, t, read}` (unread note card on Today), `bucket/{id}: {txt, by, t, done:{t, by}}` (shared bucket list). Döntés-kerék presets + own list `S.wheel`.
  `#sheet` is reused between sheets, so game loops check their own element's `isConnected`, never `s.isConnected`. Glass sheets: `sheet(html, glassy(fn))`.
- Copy style: no long dashes (– or —) in UI text; use commas/colons, hyphen for ranges.
- Online food data: Open Food Facts (Hungary-filtered classic search + search.openfoodfacts.org, product API by barcode).
- Barcode camera: html5-qrcode 2.3.8 loaded on demand from jsdelivr.
- No AI features (would need a paid API key on a server).

## Deploy
- Hosted on GitHub Pages from `main` / root: https://kovsha.github.io/niki-napja/ (repo Kovsha/niki-napja, public).
- Every release: bump `VERSION` in `sw.js` (e.g. `niki-v2`), commit, `git push`. Pages redeploys in 1–2 minutes.
- The owner works on two Windows PCs (work and home): always `git pull` before starting and push when done.

## Testing
- Local: `python -m http.server 5173` in this folder, open http://localhost:5173 at a mobile viewport (375×812).
- Camera can't be tested in the desktop preview; verify scanning on the phone.
