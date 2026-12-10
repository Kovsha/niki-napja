# Niki napja – telepítés és folytatás

**Élő cím:** https://kovsha.github.io/niki-napja/
**Kód (GitHub):** https://github.com/Kovsha/niki-napja

## Telepítés Niki iPhone-jára

1. Nyisd meg a fenti címet **Safariban** (fontos: Safari, nem Chrome).
2. Alul a **Megosztás** gomb (négyzet felfelé nyíllal) → **Főképernyőhöz adás** → **Hozzáadás**.
3. Megjelenik a nyuszis ikon. Innen indítva teljes képernyős appként fut, offline is.
4. Első vonalkód-beolvasáskor engedélyezni kell a kamerát.

## Push-üzenetek küldése Nikinek (OneSignal, ingyenes)

Egyszer kell beállítani:

1. Regisztrálj: https://onesignal.com (Google-fiókkal is lehet). Az ingyenes csomag elég.
2. **New App/Website** → név: `Niki napja` → platform: **Web**.
3. Integráció: **Custom Code**.
   - Site Name: `Niki napja`
   - Site URL: `https://kovsha.github.io`
   - (Ikonnak feltöltheted az `icons/icon-192.png` fájlt.)
   - Mentés.
4. Másold ki az **App ID**-t (Settings → Keys & IDs), és add meg Claude-nak – ő beírja a
   `config.js` fájlba és feltölti. (Az App ID nem titkos, nyugodtan a kódba kerülhet.)
5. Niki iPhone-ján (iOS 16.4 vagy újabb): az appot a **főképernyőről** nyissa meg →
   a Ma oldalon „Kérsz üzeneteket? → Bekapcsolom” → **Engedélyezés**.

Üzenet küldése: OneSignal → **Messages → Push → New Push** → írd meg a címet és az üzenetet →
Audience: *Subscribed Users* → **Send** (vagy *Schedule*, ha későbbre időzítenéd – így előre
beütemezhetsz akár egy hétnyi reggeli üzenetet). Launch URL: `https://kovsha.github.io/niki-napja/`.
Ha Niki rákoppint, az app megnyílik, és az üzenet a Ma oldal tetején, valamint az Én → Üzenetek alatt is megmarad.

## Közös cicanapló és beosztás (Firebase, ingyenes)

Az Otthon fül (cicák etetése, alom, Niki beosztása) Firebase nélkül is működik, de akkor csak
azon a telefonon látszik, ahol beírták. A két telefon összekapcsolásához egyszer kell beállítani:

1. https://console.firebase.google.com → **Create a project** → név: `niki-napja` →
   a Google Analytics-et nyugodtan kapcsold ki → **Create project**.
2. Bal oldalt **Build → Realtime Database** → **Create Database** →
   helyszín: **Belgium (europe-west1)** → **Start in locked mode** → **Enable**.
3. Fent a **Rules** fülön cseréld le a teljes szöveget erre, majd **Publish**:

   ```json
   {
     "rules": {
       ".read": false,
       ".write": false,
       "h": {
         "$code": {
           ".read": "$code.length >= 20",
           ".write": "$code.length >= 20"
         }
       }
     }
   }
   ```

4. A **Data** fülön fent látszik az adatbázis címe (pl.
   `https://niki-napja-default-rtdb.europe-west1.firebasedatabase.app`). Ezt add meg Claude-nak,
   ő beírja a `config.js` fájlba (`firebaseDbUrl`), és feltölti.
5. Niki telefonján: Otthon → Beállítások → **Összekapcsolás** → **Kód megosztása** (pl. iMessage-ben).
6. A te telefonodon: nyisd meg az appot Safariban, add hozzá a főképernyőhöz, nyisd meg onnan →
   az üdvözlő képernyő alján **„Nem Niki vagyok – csak a közös cicanaplóhoz csatlakozom”** →
   illeszd be a kódot, válaszd „A párja vagyok”, írd be a neved → **Csatlakozás**.

Az adatok a Firebase-ben egy hosszú, véletlen kód alatt vannak; aki nem ismeri a kódot, nem látja.
Niki kalória-, edzés- és fotóadatai továbbra is csak az ő telefonján maradnak.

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

- Niki adatai (napló, edzések, súly, formafotók) csak az ő telefonján vannak, a GitHubra nem kerülnek fel.
- A formafotók a „Mentés fotókkal” gombbal kerülnek a biztonsági mentésbe.
- **Én → Mentés fájlba**: biztonsági mentés JSON-fájlba (iCloud Drive-ra menthető).
  **Visszatöltés**: új telefonon vagy törlés után ebből állítható vissza.
- Online termékadatok: Open Food Facts (ODbL licenc).

## Helyi kipróbálás

```powershell
python -m http.server 5173
```

A projekt mappájában futtasd, utána: http://localhost:5173
