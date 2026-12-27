# iPhone-App – Anleitung

Die iPhone-App ist eine Capacitor-Hülle um Bibelbuch-Quest. Gebaut, signiert und zu Apple hochgeladen wird sie
auf einem Mac von GitHub (Workflow `.github/workflows/ios.yml`). Ein eigener Mac ist nicht nötig.

## Was wo liegt
| Datei | Zweck |
|---|---|
| `ios-app/www-bauen.mjs` | bereitet den App-Inhalt vor: **live** (lädt `https://meisterspezi.github.io/bibel-quest/`) oder **eingebaut** (Dateien aus `sw.js` in der App) |
| `ios-app/ios/` | Xcode-Projekt (von `npx cap add ios`, angepasst: iPhone (Hochformat) und iPad (alle Ausrichtungen, die Web-App vergrößert sich dort seit 9.77), Icon/Startbild, Deutsch) |
| `ios-app/ANLEITUNG-IOS.md` | diese Anleitung |
| `.github/workflows/ios.yml` | baut auf `macos-26`; ohne Apple-Secrets nur Probe-Build für den Simulator |

App-Kennung (Bundle ID): **`de.freiebaptisten.bibelquest`**. Sie lässt sich bis zum ersten Upload noch ändern
(`www-bauen.mjs` und `PRODUCT_BUNDLE_IDENTIFIER` im Xcode-Projekt), danach nicht mehr.

## Einmalig: Was nur Michael erledigen kann

### 1. Apple-Entwicklerprogramm als Verein beitreten (99 €/Jahr)
Entscheidung 12.12.2026: Anmeldung als **Organisation** – im Store steht dann „Freie Baptistengemeinde Eichstätt e. V.“
als Anbieter, passend zum Impressum.

**a) D-U-N-S-Nummer des Vereins (kostenlos)**
1. <https://developer.apple.com/enroll/duns-lookup/> öffnen, mit deiner Apple-ID anmelden.
2. Vereinsdaten genau wie im Vereinsregister eintragen: „Freie Baptistengemeinde Eichstätt e. V.“, Sollnau 23,
   85072 Eichstätt, Deutschland; Ansprechpartner du.
3. Hat der Verein schon eine Nummer, zeigt Apple sie an. Sonst „Neue Nummer beantragen“ – Dun & Bradstreet meldet
   sich ggf. per E-Mail oder Telefon. Dauer meist bis zu 5 Werktage, danach noch bis zu 2 Werktage, bis Apple sie kennt.
4. Die Nummer gut aufheben – sie hilft später auch bei Google Play (Organisationskonto ohne Pflicht-Test mit 12 Testern).

**b) Beitreten**
1. Apple-ID mit **Zwei-Faktor-Authentifizierung**; am besten eine Vereins-Adresse, z. B. `…@freie-baptisten-eichstaett.de`
   (Apple will eine E-Mail mit der Domain des Vereins sehen).
2. <https://developer.apple.com/programs/enroll/> oder App **„Apple Developer“** → „Jetzt registrieren“ → **Organisation**.
3. Rechtlicher Name, D-U-N-S-Nummer, Webseite des Vereins angeben. Du musst den Verein vertreten dürfen
   (laut Impressum vertrittst du ihn). Apple ruft oft kurz an, um das zu bestätigen.
4. Bezahlen. Nach der Prüfung (meist wenige Tage) kommt eine E-Mail.

### 2. Team-ID notieren
<https://developer.apple.com/account> → **Mitgliedschaftsdetails** → „Team-ID“ (10 Zeichen, z. B. `AB12CD34EF`).

### 3. App-Kennung registrieren und App anlegen
1. <https://developer.apple.com/account/resources/identifiers/list> → **+** → „App IDs“ → „App“ → Weiter.
   Beschreibung `Bibelbuch-Quest`, „Explicit“, Bundle ID **`de.freiebaptisten.bibelquest`** → Weiter → Registrieren.
2. <https://appstoreconnect.apple.com> → **Apps** → **+** → „Neue App“:
   Plattform **iOS**, Name **Bibelbuch-Quest** (muss im Store frei sein, sonst z. B. „Bibelbuch-Quest FBG“),
   Primärsprache **Deutsch**, Bundle-ID aus der Liste wählen, SKU `bibelquest`, Zugriff „Voller Zugriff“ → Erstellen.

### 4. API-Schlüssel für GitHub erzeugen
1. App Store Connect → **Benutzer und Zugriff** → Reiter **Integrationen** → **App Store Connect API** →
   „Teamschlüssel“ → **+** (beim ersten Mal „Zugriff anfordern“ bestätigen).
2. Name `GitHub`, Zugriff **Admin** (nötig, damit Apple das Verteilungszertifikat selbst verwaltet) → Erstellen.
3. **„API-Schlüssel laden“** → Datei `AuthKey_XXXXXXXXXX.p8`. Sie lässt sich **nur einmal** herunterladen – gut aufheben
   (z. B. im Passwort-Manager), nicht weitergeben.
4. Auf derselben Seite stehen **Schlüssel-ID** (10 Zeichen) und oben **Aussteller-ID** (lange Kennung mit Bindestrichen).

### 5. Vier Secrets in GitHub eintragen
<https://github.com/meisterspezi/bibel-quest/settings/secrets/actions> → **New repository secret**, je einmal:

| Name | Inhalt |
|---|---|
| `APPLE_TEAM_ID` | Team-ID aus Schritt 2 |
| `ASC_KEY_ID` | Schlüssel-ID aus Schritt 4 |
| `ASC_ISSUER_ID` | Aussteller-ID aus Schritt 4 |
| `ASC_KEY_P8` | die `.p8`-Datei mit dem Windows-Editor öffnen und **alles** kopieren, inkl. `-----BEGIN PRIVATE KEY-----` und `-----END PRIVATE KEY-----` |

## App bauen und hochladen
1. <https://github.com/meisterspezi/bibel-quest/actions/workflows/ios.yml> → **Run workflow**.
2. Modus `live` (Standard), Version `1.0.0`, „hochladen“ an → **Run workflow**. Dauer ca. 10–15 Minuten.
3. Grüner Haken = hochgeladen. Nach 5–30 Minuten steht der Build in App Store Connect unter **TestFlight**.
   Beim ersten Mal ggf. „Fehlende Exportkonformität“: Die App nutzt keine eigene Verschlüsselung – ist in der App schon
   hinterlegt, sonst „Keine“ wählen.

Jeder weitere Lauf bekommt automatisch eine höhere Build-Nummer. Die **Version** nur erhöhen (z. B. `1.0.1`), wenn eine
neue Store-Version eingereicht wird. Im Modus `live` braucht eine normale App-Änderung (Beta → Live wie bisher) **keinen** neuen Build.

## Auf dem iPhone testen (TestFlight)
1. App Store Connect → App → **TestFlight** → „Interne Tests“ → Gruppe anlegen → dich (und bis zu 100 Personen mit Rolle im
   Team) hinzufügen.
2. Auf dem iPhone die App **TestFlight** aus dem App Store laden, Einladung annehmen, Bibelbuch-Quest installieren.
3. Externe Tester (Gemeinde, bis 10.000, per Link) gehen auch – der erste Build braucht dafür eine kurze Beta-Prüfung von Apple.

Hinweis: Die iPhone-App hat ihren eigenen Speicher, wie ein neues Gerät. Wer die App bisher über Safari auf dem
Home-Bildschirm hatte, meldet sich dort wie auf einem neuen Gerät an.

## Später: Einreichen im App Store
- Screenshots iPhone 6,9" (1320 × 2868) und iPad 13" (2064 × 2752) – je mind. 3, besser echte vom Gerät.
- Beschreibung, Stichwörter, Support-URL, **Datenschutz-URL** `https://meisterspezi.github.io/bibel-quest/datenschutz.html`.
- Altersfreigabe-Fragebogen, „App-Datenschutz“-Angaben (wie bei Google: anonyme Anmeldung, Spielername, Spielstand, Feedback).
- Prüfnotiz für Apple: kurz erklären, was die App kann (Lernpfad, Duelle, Rangliste, Profil löschen unter Profil, Spitznamen melden).
- Risiko Regel 4.2 (reine Web-Hülle): Lehnt Apple ab, Modus `eingebaut` nehmen und/oder Push-Mitteilungen ergänzen.

## Offene Punkte in der Web-App (eigene Version, erst Beta)
- In der iPhone-App erkennt die Seite sich nicht als „App“ (`display-mode: standalone` ist in der Hülle falsch) → Hinweis
  „App installieren“ ausblenden und App-Bonus vergeben, wenn `navigator.userAgent` `BibelQuestApp-iOS` enthält (`alsApp()` in spiel.js).
- Nur Modus `eingebaut`: `uhr.js` holt die Serverzeit per HEAD von der eigenen Adresse; in der App liefert das keinen Date-Kopf
  → dort über `Capacitor.Plugins.CapacitorHttp` von `APP_BASIS` holen.
