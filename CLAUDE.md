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
  Profile ("Én") moved from the tab bar to the round user button in page headers.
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
