// Prüft, dass die App auch dann startet, wenn alte und neue Dateien zusammentreffen oder eine Datei fehlt (Absturz „spielFarbe“, 23.12.2026).
// Aufruf: node aktualisierung.mjs <Ordner mit älterer Version> [Ordner der App]   Älteren Stand holen: git archive <commit> | tar -x -C <Ordner>
import { createRequire } from "node:module";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const HIER = path.dirname(fileURLToPath(import.meta.url)), ALT = path.resolve(process.argv[2]), NEU = path.resolve(process.argv[3] || path.join(HIER, ".."));
const laden = n => { for (const ort of [import.meta.url, "/opt/node-tools/node_modules/"]) try { return createRequire(ort)(n); } catch (e) {} return createRequire(import.meta.url)("playwright"); };
const { chromium } = laden("playwright"), warte = ms => new Promise(r => setTimeout(r, ms));
const TYP = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };
const browser = await chromium.launch(), version = o => fs.readFileSync(path.join(o, "daten.js"), "utf8").match(/APP_VERSION = "([^"]+)"/)[1];
const NEUE_V = version(NEU), ALTE_V = version(ALT); let schlecht = 0;
/* Jeder Fall hat eigenen Server und Browser-Speicher, darum laufen alle gleichzeitig. T.quelle(datei, wievielter Abruf) → Ordner oder null (= Datei fehlt) */
async function fall(name, sw, ablauf) {
  const T = { quelle: () => NEU, bremse: 0 }, zaehler = {};
  const srv = http.createServer(async (req, res) => {
    const p = new URL(req.url, "http://x").pathname.slice(1) || "index.html";
    if (p === "lied/bremse.js") { await warte(T.bremse); res.writeHead(200, { "content-type": TYP[".js"], "cache-control": "no-store" }); return res.end(""); }
    const o = T.quelle(p, zaehler[p] = (zaehler[p] || 0) + 1), d = o && (p === "leaderboard.js" ? path.join(HIER, "test-rangliste.js") : path.join(o, p));
    if (!d || !fs.existsSync(d)) { res.writeHead(404); return res.end(); }
    let b = fs.readFileSync(d);
    if (p === "spiel.js") b = b.toString().replace('"serviceWorker" in navigator && location.protocol === "https:"', '"serviceWorker" in navigator');
    if (p === "index.html") b = b.toString().replace('<script src="spiel.js">', '<script src="lied/bremse.js"></script><script src="spiel.js">');
    res.writeHead(200, { "content-type": TYP[path.extname(d)] || "application/octet-stream", "cache-control": "no-cache" }); res.end(b);
  });
  await new Promise(r => srv.listen(0, r)); const url = `http://localhost:${srv.address().port}/`;
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: sw, locale: "de-DE", timezoneId: "Europe/Berlin" });
  await c.route(/googleapis|gstatic/, r => r.abort());
  await c.addInitScript(() => { if (!localStorage.getItem("bibelquest-v1")) localStorage.setItem("bibelquest-v1", JSON.stringify({ xp: 23500, tal: 4669, lbName: "Prüfer", pid: "geraet-test", ownersSet: true, gem: "fbg", lvLohn: 99, appBonus: true })); });
  T.oeffnen = async ms => { const p = await c.newPage(); p.fehler = []; p.starts = 0; p.on("pageerror", e => p.fehler.push(e.message)); p.on("framenavigated", () => { p.starts++; }); await p.goto(url).catch(() => {}); await warte(ms); return p; };
  T.update = p => p.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update()).then(() => 1).catch(() => 0));
  T.urteil = async (text, p, maxStarts, soll = NEUE_V) => {
    const r = await p.evaluate(() => ({ v: typeof APP_VERSION === "string" ? APP_VERSION : "?", voll: document.querySelectorAll("#screen *").length > 20 && document.querySelectorAll("#tabbar button").length > 3, stand: window.BQ_STAND, xp: (JSON.parse(localStorage.getItem("bibelquest-v1")) || {}).xp }));
    const ok = r.voll && [].concat(soll).includes(r.v) && (r.v !== NEUE_V || r.stand === NEUE_V) && r.xp >= 23500 && p.starts <= maxStarts; if (!ok) schlecht++;
    console.log(`${ok ? "✓" : "✗"} ${text} – Version ${r.v}, Startseite ${r.voll ? "da" : "LEER"}, ${p.starts}× geladen${p.fehler.length ? ", Fehler unterwegs: " + [...new Set(p.fehler)].join(" / ") : ""}`);
  };
  try { await ablauf(T, name); } catch (e) { schlecht++; console.log(`✗ ${name} – Abbruch: ${e.message}`); }
  await c.close(); srv.close();
}
const erst = f => (d, n) => f(d) && n === 1;
await Promise.all([
  fall("Normaler Start", "block", async (T, n) => T.urteil(n, await T.oeffnen(7000), 1)),
  fall("Alte Startseite trifft neue Dateien", "block", async (T, n) => { const x = erst(d => d === "index.html"); T.quelle = (d, k) => x(d, k) ? ALT : NEU; await T.urteil(n, await T.oeffnen(9000), 2); }),
  fall("Neue Startseite trifft alte Dateien", "block", async (T, n) => { const x = erst(d => d !== "index.html" && d !== "leaderboard.js"); T.quelle = (d, k) => x(d, k) ? ALT : NEU; await T.urteil(n, await T.oeffnen(9000), 2); }),
  fall("Eine Datei kam nicht an", "block", async (T, n) => { const x = erst(d => d === "erlebnis.js"); T.quelle = (d, k) => x(d, k) ? null : NEU; await T.urteil(n, await T.oeffnen(9000), 2); }),
  fall("Eine Datei fehlt dauerhaft: kein endloses Neuladen", "block", async (T, n) => { T.quelle = d => d === "advent.js" ? null : NEU; await T.urteil(n, await T.oeffnen(14000), 3); }),
  fall("Offline-Speicher wechselt mitten im Laden", "allow", async (T, n) => {
    T.quelle = () => ALT; const a = await T.oeffnen(5000); T.quelle = () => NEU; T.bremse = 6000;
    const p = T.oeffnen(9000); await warte(700); await T.update(a); await p.then(p => T.urteil(n, p, 3, [ALTE_V, NEUE_V])); }),
  fall("Schon gemischt gespeicherte Version heilt", "allow", async (T, n) => { /* so steckten Geräte vor 10.146 fest */
    const a = await T.oeffnen(5000);
    await a.evaluate(async alt => { for (const k of await caches.keys()) await (await caches.open(k)).put("index.html", new Response(alt, { headers: { "content-type": "text/html" } })); }, fs.readFileSync(path.join(NEU, "index.html"), "utf8").replace(/data-v="[^"]+"/, 'data-v="1.0"'));
    await T.urteil(n, await T.oeffnen(12000), 3); }),
  fall("Halb veröffentlichte Version", "allow", async T => {
    T.quelle = () => ALT; const a = await T.oeffnen(5000);
    T.quelle = d => d === "index.html" ? ALT : NEU; await T.update(a); await warte(4000); await T.urteil("Halb veröffentlichte Version wird nicht übernommen", await T.oeffnen(5000), 1, ALTE_V);
    T.quelle = () => NEU; await T.update(a); await warte(5000); await T.urteil("… und danach kommt die neue Version an", await T.oeffnen(5000), 2); }),
]);
await browser.close(); console.log(schlecht ? `${schlecht} nicht bestanden` : "Alle bestanden"); process.exit(schlecht ? 1 : 0);
