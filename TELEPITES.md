# Niki napja – telepítés iPhone-ra

Az app egy telepíthető web-app (PWA). Ahhoz, hogy Niki telefonján működjön (kamera, offline mód,
kezdőképernyő-ikon), **HTTPS-címen** kell elérhetőnek lennie. A legegyszerűbb ingyenes megoldás
a GitHub Pages: nem kell hozzá programozni, minden böngészőből megy.

## 1. Feltöltés GitHub Pages-re (egyszer, kb. 10 perc)

1. Regisztrálj vagy lépj be: https://github.com
2. Jobb felül **+ → New repository**. Név pl. `niki-napja`, legyen **Public**, majd **Create repository**.
3. A következő oldalon kattints az **uploading an existing file** linkre.
4. Húzd be a `niki-app` mappa **tartalmát** (nem magát a mappát):
   `index.html`, `app.js`, `app.css`, `data.js`, `sw.js`, `manifest.webmanifest` és az `icons` mappát.
5. Alul **Commit changes**.
6. **Settings → Pages**: a *Branch* legyen `main` és `/ (root)`, majd **Save**.
7. 1–2 perc múlva megjelenik a cím, pl. `https://felhasznalonev.github.io/niki-napja/`.

> Ha nem szeretnéd, hogy a cím nyilvánosan kereshető legyen: a GitHub Pages nyilvános,
> de a címet csak az találja meg, akinek elküldöd. Személyes adat nincs a fájlokban –
> Niki adatai csak a saját telefonján tárolódnak.

## 2. Telepítés Niki iPhone-jára

1. Nyisd meg a címet **Safariban** (fontos: Safari, nem Chrome).
2. Alul a **Megosztás** gomb (négyzet felfelé nyíllal) → **Főképernyőhöz adás**.
3. Megjelenik a barackos ikon. Innen indítva teljes képernyős appként fut.
4. Első vonalkód-beolvasáskor engedélyezni kell a kamerát.

## Frissítés később

Töltsd fel újra a módosított fájlokat ugyanoda (Add file → Upload files). Ha az `app.js`
vagy más fájl változik, a `sw.js` első soraiban a `VERSION` értékét is emeld meg
(pl. `niki-v2`), így a telefon biztosan letölti az új verziót. Az app a következő
megnyitásnál frissül (néha kétszer kell megnyitni).

## Adatok

- Minden adat (napló, edzések, súly) csak Niki telefonján, a böngésző tárhelyén van.
- **Én → Mentés fájlba**: biztonsági mentés JSON-fájlba (iCloud Drive-ra menthető).
  **Visszatöltés**: új telefonon vagy törlés után ebből állítható vissza.
- Online termékadatok: Open Food Facts (ODbL licenc). Vonalkódra és névre keres,
  a magyar piacon kapható termékeket előre sorolja.

## Helyi kipróbálás a gépen

```powershell
python -m http.server 5173 --directory niki-app
```

Utána: http://localhost:5173 (a kamera csak HTTPS-en vagy localhoston működik).
