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
