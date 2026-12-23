# Prüfung der App

`node pruefung/pruefen.mjs` prüft den aktuellen Stand gegen zehn feste Zielkriterien (knapp zwei Minuten). Jede neue Version sollte sie vor dem Veröffentlichen alle erfüllen.
Beim ersten Mal im Ordner `pruefung` einmal `npm install` (und bei Bedarf `npx playwright install chromium`) ausführen.
Ein anderer Stand lässt sich mitprüfen: `node pruefung/pruefen.mjs /pfad/zur/app`.

| Nr. | Kriterium | Ziel |
|---|---|---|
| 1 | Stabil | kein Skriptfehler in allen Ansichten (320, 360, 390, 820 px; 320 px mit großer Schrift) und bei 1.200 Zufallsklicks |
| 2 | Fortschritt sicher | beschädigter, unvollständiger oder voller Gerätespeicher kostet keinen Fortschritt |
| 3 | Schnell | bei 4-fach gebremstem Prozessor: erster Start ≤ 2,5 s, weitere ≤ 1 s, Seitenwechsel ≤ 0,2 s (ohne Netzverzögerung gemessen) |
| 4 | Sparsam | Ruhelast ≤ 10 %, auch bei offenem Duell-Ergebnis (Dauer-Animationen nur mit transform/opacity) |
| 5 | Kein Springen | Verschiebung beim Start ≤ 0,1; Lesestelle bleibt nach langer Pause |
| 6 | Zurück-Taste und Fenster | immer ein Schritt zurück, Rückfrage im Spiel, Escape schließt, Fokus stimmt |
| 7 | Tippflächen | alle ≥ 24 px, häufige kleine Knöpfe ≥ 44 px wirksame Höhe |
| 8 | Barrierefrei | keine Verstöße gegen WCAG 2.2 A/AA (axe; ohne die Versuchs-Regel „label-content-name-mismatch“) |
| 9 | Passt überall, auch offline | kein seitlicher Überstand; Offline-Start mit richtiger Schrift |
| 10 | Sicher und datensparsam | eingeschleuster HTML-Code wird nirgends ausgeführt; keine fremden Dienste außer Firebase |

Geprüft wird in einem nachgestellten Handy-Browser (Chromium) mit erfundenen Spielern (`test-rangliste.js`). Die echte Datenbank wird nicht berührt.
Nicht abgedeckt: echte Handys, Safari/iPhone, Firebase-Regeln, Sammel-Job und Slack-Brücke. Der Ordner gehört nicht zur App und wird nicht nach `beta/` kopiert.

## Erlebnis: Grafik, Animation, Klang, Motivation (seit 10.144)

`node pruefung/erlebnis.mjs [Ordner der App]` – knapp 2 Minuten, allein laufen lassen (misst Bildraten). Vor jeder Änderung an Spielen, Effekten oder Tönen.

| Nr. | Bereich | Kriterium | Ziel | 10.143 | 10.144 |
|---|---|---|---|---|---|
| 1 | Grafik | Spielfelder aus einem Guss | alle 7 Spiele: plastische Tasten ≥ 44 px auf farbiger Bühne | ✗ | ✓ |
| 2 | Grafik | Richtig/falsch auch als Zeichen | ✓ und ✕ zusätzlich zur Farbe | ✗ | ✓ |
| 3 | Grafik | Ergebnis als Bühne | Medaille, Ring oder Sterne auf jeder Ergebnis-Seite | ✗ | ✓ |
| 4 | Grafik | Lesbar | Kontrast WCAG AA in jedem Spiel und Ergebnis | ✓ | ✓ |
| 5 | Animation | Rückmeldung | ≤ 100 ms nach dem Tippen | ✓ | ✓ |
| 6 | Animation | Antworten bleiben stehen | keine Verschiebung | ✓ | ✓ |
| 7 | Animation | Akkuschonend | Dauer-Bewegung nur mit transform/opacity | ✓ | ✓ |
| 8 | Animation | Gleiches Tempo | 60 und 120 Hz gleich lang | ✗ | ✓ |
| 9 | Animation | Kommt zur Ruhe | nach 7 s nichts mehr in Bewegung, Endwerte stimmen | ✓ | ✓ |
| 10 | Klang | Eigener Klang je Ereignis | 25 Ereignisse | ✗ | ✓ |
| 11 | Klang | Übersteuert nie | ≤ −1 dB, auch bei 6 Klängen zugleich | ✓ | ✓ |
| 12 | Klang | Kein Knacken | weicher Einsatz | ✓ | ✓ |
| 13 | Klang | Ausgewogen | Lautstärken höchstens 12 dB auseinander | ✗ | ✓ |
| 14 | Klang | Fehler sanfter als Erfolg | leiser und weniger scharf | ✗ | ✓ |
| 15 | Klang | Eine Tonart, eine Melodie | C-Dur; richtige Antworten spielen „Lobe den Herren“ | ✗ | ✓ |
| 16 | Klang | Jeder Tipp klingt, Stumm ist stumm | auch still, sobald die App im Hintergrund ist | ✗ | ✓ |
| 17 | Motivation | Nächstes Ziel | auf jeder Ergebnis-Seite | ✗ | ✓ |
| 18 | Motivation | Serien und Belohnung sichtbar | Serien-Feier ab 5, Belohnung fliegt, Zahlen laufen | ✗ | ✓ |
| 19 | Motivation | Freundlich | nichts mit „+0“, keine schroffen Worte, „Nochmal“ sofort bedienbar | ✗ | ✓ |
| 20 | Animation | Flüssig | ≥ 30 Bilder/s bei 4-fach gebremstem Prozessor, „Weniger Bewegung“ geachtet | ✓ | ✓ |

Nicht messbar: ob es wirklich gefällt, und wie es auf echten Handy-Lautsprechern klingt. Das entscheidet immer ein Mensch.
