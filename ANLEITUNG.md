# Bibelbuch-Quest veröffentlichen

Teil A: App auf GitHub Pages bringen · Teil B: Gemeinde-Rangliste einrichten (einmalig, ca. 10 Minuten)

# Teil A – GitHub Pages

## 1. GitHub-Konto anlegen
1. Auf https://github.com/signup registrieren (kostenlos).
2. Der Benutzername wird Teil der Adresse: https://BENUTZERNAME.github.io/bibel-quest/

## 2. Neues Repository anlegen
1. Oben rechts auf **+** → **New repository**.
2. Name: `bibel-quest` · Sichtbarkeit: **Public** · auf **Create repository** klicken.

## 3. Dateien hochladen
Die App besteht aus vielen Dateien und Unterordnern. Am sichersten geht es mit Git:
1. Dieses Repository klonen oder als ZIP herunterladen und entpacken.
2. Den gesamten Inhalt in das neue Repository legen, auch alle Unterordner.
3. Committen und auf den Zweig `main` pushen.

## 4. GitHub Pages einschalten
1. Im Repository auf **Settings** → links **Pages**.
2. Bei **Source**: „Deploy from a branch“ · Branch **main** · Ordner **/ (root)** → **Save**.
3. Nach 1–3 Minuten erscheint oben die Adresse der App.

## 5. Testen und teilen
1. Die Adresse auf dem Handy öffnen (iPhone: Safari, Android: Chrome).
2. In der App auf **Teilen** tippen – dort steht der QR-Code mit der richtigen Adresse.
3. Zum Startbildschirm hinzufügen:
   - iPhone: Teilen-Symbol → „Zum Home-Bildschirm“
   - Android: Menü ⋮ → „App installieren“

## Später etwas ändern
1. Auf einem eigenen Zweig arbeiten, nie direkt auf `main`.
2. Nächste freie Versionsnummer setzen: `sh job/version.sh 10.xyz`. Das Skript trägt sie in `daten.js`, `sw.js`, `index.html` und `bedienung.js` ein.
   Alle vier müssen gleich sein. Ohne neue Nummer bekommt kein Handy die Änderung.
3. Neue Dateien in `index.html` und in die `APP`-Liste von `sw.js` eintragen.
4. Prüfen: Bei Gestaltung reichen `node --check` für geänderte Dateien und ein Blick auf die Seite im Handy-Format. Bei Änderungen an Spielstand, Datenbank, Service Worker oder mit neuen Dateien `node pruefung/pruefen.mjs` (einmal vorher `npm install` im Ordner `pruefung`).
5. Erst in die Beta: `sh job/beta-kopieren.sh <zweig>` kopiert den Stand nach `beta/`. Nach dem Testen den Zweig in `main` übernehmen.
6. GitHub Pages braucht 1 bis 15 Minuten. Die Geräte holen sich das Update danach von selbst.

Vorsicht: Enthält die Beta mehr als Live, `beta-kopieren.sh` nicht mit dem Live-Stand aufrufen. Sonst verschwindet das Neue aus der Beta.
Eine Änderung für beide dann im Hauptordner und zusätzlich in `beta/` einbauen. Jede Fassung bekommt ihre eigene Nummer (zum Beispiel 10.207 Live, 10.208 Beta).

## Gut zu wissen
- Jeder Spieler hat seinen eigenen Spielstand im Browser seines Geräts.
- Mit Spielernamen und Verbindung wird der Spielstand auch online gesichert. Ohne diese Sicherung beginnt von vorn, wer die Websitedaten löscht.
- Die App funktioniert nach dem ersten Öffnen auch offline.


# Teil B – Gemeinde-Rangliste mit Firebase (kostenlos)

Die App läuft auch ohne diesen Teil. Die Rangliste zeigt dann „Noch nicht eingerichtet“.

## 1. Firebase-Projekt anlegen
1. https://console.firebase.google.com öffnen und mit deinem Google-Konto anmelden.
2. **Projekt erstellen** → Name `bibel-quest` → Google Analytics **ausschalten** → **Projekt erstellen**.

## 2. Anonyme Anmeldung einschalten
1. Links **Entwickeln/Build → Authentication** → **Jetzt starten**.
2. Reiter **Anmeldemethode** → **Anonym** → **Aktivieren** → **Speichern**.
3. Reiter **Einstellungen** → **Autorisierte Domains** → **Domain hinzufügen** → `meisterspezi.github.io`.

## 3. Datenbank anlegen
1. Links **Build → Firestore Database** → **Datenbank erstellen**.
2. Standort: **eur3 (Europa)** · Modus: **Produktionsmodus** → **Erstellen**.
3. Reiter **Regeln** → alles löschen → den Inhalt der Datei `firestore-regeln.txt` einfügen → **Veröffentlichen**.

## 4. Web-App registrieren und Werte eintragen
1. Links oben auf das Zahnrad → **Projekteinstellungen** → unten **Meine Apps** → Symbol **</>** (Web).
2. Spitzname `Bibel-Quest` → **App registrieren** (Firebase Hosting NICHT anhaken).
3. Es erscheint ein Block `const firebaseConfig = { apiKey: "...", ... }`.
4. Diese Werte in die Datei `firebase-config.js` übertragen (statt `HIER_EINTRAGEN`)
   – oder den Block einfach an Claude schicken, dann wird die Datei fertig zurückgegeben.
5. Die geänderte `firebase-config.js` bei GitHub hochladen (ersetzt die alte).

## 5. Testen
1. App öffnen, einen Namen eingeben und eine Runde spielen.
2. In der Firebase-Konsole unter Firestore erscheint jetzt ein Eintrag in `spieler`.

## So funktioniert die Rangliste
- Kategorien: Erfahrung, Kette, Blitz, Biblionär, Arena, Ausdauer und Album, zum Teil für diese Woche und insgesamt. Die Woche beginnt am Montag neu.
- Andere Spieler sehen den Spielernamen, den Avatar, die Gemeinde und die Spielwerte, keine E-Mail-Adresse.
- Im Profil lässt sich das eigene Profil löschen. Details stehen in der App unter Datenschutz.

## Verwalten
- Unpassende Namen löschen: Firebase-Konsole → Firestore → `spieler` → Eintrag → **Dokument löschen**.
- Neue Sicherheitsregeln: Inhalt von `firestore-regeln.txt` in der Firebase-Konsole unter **Regeln** einfügen und veröffentlichen. Das geht nicht automatisch.
- Der Sammel-Job (`job/sammeln.mjs`) fasst die Ranglisten alle 30 Minuten zusammen. Das spart Lesezugriffe, damit der kostenlose Spark-Tarif reicht
  (50.000 Lesevorgänge am Tag).
- Job und Worker brauchen Zugangsdaten. Sie gehören nur in die Secrets von GitHub und Cloudflare, nie in dieses öffentliche Repository.
- Die Regeln verhindern unsinnige Werte, aber ein technisch versierter Spieler könnte seine Punkte fälschen.
  Für eine Gemeinde-Rangliste unter Freunden ist das vertretbar.
