# Niki napja – telepítés és folytatás

**Élő cím:** https://kovsha.github.io/niki-napja/
**Kód (GitHub):** https://github.com/Kovsha/niki-napja

## Telepítés Niki iPhone-jára

1. Nyisd meg a fenti címet **Safariban** (fontos: Safari, nem Chrome).
2. Alul a **Megosztás** gomb (négyzet felfelé nyíllal) → **Főképernyőhöz adás** → **Hozzáadás**.
3. Megjelenik a barackos ikon. Innen indítva teljes képernyős appként fut, offline is.
4. Első vonalkód-beolvasáskor engedélyezni kell a kamerát.

## Folytatás az otthoni gépen (egyszer kell beállítani)

PowerShellben, egymás után:

```powershell
winget install --id Git.Git -e --source winget
```

```powershell
winget install --id GitHub.cli -e --source winget
```

Zárd be és nyisd meg újra a PowerShellt (vagy a Claude appot), majd:

```powershell
gh auth login --hostname github.com --git-protocol https --web
```

```powershell
gh repo clone Kovsha/niki-napja "$HOME\Desktop\niki-napja"
```

Ezután a Claude appban nyiss új munkamenetet a `Desktop\niki-napja` mappában. A projektben
lévő `CLAUDE.md` alapján Claude tudni fogja, hogy mi ez és hogyan kell frissíteni.

## Napi munkamenet két gép között

- **Munka kezdetén** (mindig, hogy a másik gépen végzett módosítások megjöjjenek):

```powershell
git pull
```

- **Munka végén** (Claude meg is csinálja, ha megkéred: „commitold és töltsd fel”):

```powershell
git add -A; git commit -m "Leírás"; git push
```

A `git push` után a GitHub Pages 1–2 percen belül automatikusan frissíti az élő oldalt.
Niki telefonja a következő megnyitáskor tölti le az új verziót (néha kétszer kell megnyitni).
Ehhez minden kiadásnál emelni kell a `sw.js` elején a `VERSION` értékét (pl. `niki-v2`).

## Adatok

- Niki adatai (napló, edzések, súly) csak az ő telefonján vannak, a GitHubra nem kerülnek fel.
- **Én → Mentés fájlba**: biztonsági mentés JSON-fájlba (iCloud Drive-ra menthető).
  **Visszatöltés**: új telefonon vagy törlés után ebből állítható vissza.
- Online termékadatok: Open Food Facts (ODbL licenc).

## Helyi kipróbálás

```powershell
python -m http.server 5173
```

A projekt mappájában futtasd, utána: http://localhost:5173
