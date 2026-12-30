# Bibelbuch-Quest

Lernspiel für die 66 Bücher der Bibel in der Reihenfolge der Schlachter 2000.
Läuft als installierbare Web-App (PWA) auf Android, iPhone und PC, auch offline.

**App:** https://meisterspezi.github.io/bibel-quest/

## Was drin ist
- **Lektionen** mit Sternen, **Solo-Spiele** (Blitz-Runde, Kette, Lernverse) und „Wer wird Biblionär?“ mit Sondereditionen zu Weihnachten, Ostern, Pfingsten und Reformation
- **Arena** mit Duellen gegen andere Spieler, **Rangliste** und Gemeinden
- **Bibelleseplan 2027** (ab 1.1.2027): von Montag bis Freitag je ein Kapitel des Neuen Testaments lesen, abhaken und im Quiz prüfen
- **Sammelalbum** mit Manna und Krügen (ab 1.1.2027 auch mit 309 Personen der Bibel), Schätzfrage der Woche, Adventskalender

## Aufbau
Statische Dateien ohne Build-Schritt. GitHub Pages liefert den Zweig `main` aus.

| Ort | Inhalt |
|---|---|
| Hauptordner | die Live-App (`index.html` mit dem gesamten CSS, `spiel.js` als Kern, `leaderboard.js` als einzige Datenbank-Schicht) |
| `beta/` | vollständige Kopie der App für den Beta-Kanal, kann neuer sein als Live |
| `bibel/`, `lesebilder/`, `personen/`, `bau/` | Kapitel des Leseplans und ihre Bilder, Bilder der Personenkarten und der Bibelreise (Start 1.7.2027). Sie laden erst beim Ansehen. |
| `job/` | `version.sh`, `beta-kopieren.sh` und der Sammel-Job für die Ranglisten |
| `worker/` | Cloudflare-Worker „Slack-Brücke“, stößt auch den Sammel-Job an |
| `pruefung/` | Prüfprogramme, siehe [pruefung/README.md](pruefung/README.md) |
| `ci/` | Farben, Schriften und Bausteine, siehe [ci/README.md](ci/README.md) |
| `firestore-regeln.txt` | Sicherheitsregeln der Datenbank |

Einrichten, ändern und veröffentlichen: [ANLEITUNG.md](ANLEITUNG.md)

Bibeltext: Schlachter 2000, © Genfer Bibelgesellschaft.
