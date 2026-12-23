// Kleiner Testserver: liefert die App aus dem Projektordner, ersetzt aber die echte Rangliste durch die Test-Rangliste.
// So berührt keine Prüfung echte Spielerdaten.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
const HIER = path.dirname(fileURLToPath(import.meta.url));
const TYP = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".webmanifest": "application/manifest+json", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".mp3": "audio/mpeg", ".json": "application/json", ".svg": "image/svg+xml" };
export function starten(wurzel = path.join(HIER, "..")) {
  let zu = false; /* Offline-Prüfung */
  const srv = http.createServer((req, res) => {
    if (zu) return req.socket.destroy();
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname); if (p.endsWith("/")) p += "index.html";
    let datei = path.join(wurzel, p);
    if (p === "/leaderboard.js") datei = path.join(HIER, "test-rangliste.js");
    if (!(datei.startsWith(path.resolve(wurzel)) || p === "/leaderboard.js") || !fs.existsSync(datei) || fs.statSync(datei).isDirectory()) { res.writeHead(404); return res.end(); }
    let b = fs.readFileSync(datei);
    /* Der Service Worker meldet sich sonst nur bei https an – im Test auch auf localhost */
    if (p === "/spiel.js") b = Buffer.from(b.toString().replace('"serviceWorker" in navigator && location.protocol === "https:"', '"serviceWorker" in navigator'));
    const kopf = { "content-type": TYP[path.extname(datei)] || "application/octet-stream", "cache-control": "no-cache" };
    if (/text|manifest|json/.test(kopf["content-type"])) { b = zlib.gzipSync(b); kopf["content-encoding"] = "gzip"; }
    res.writeHead(200, kopf); res.end(req.method === "HEAD" ? undefined : b);
  });
  return new Promise(r => srv.listen(0, "127.0.0.1", () => r({ url: `http://localhost:${srv.address().port}/`, stop: () => srv.close(), sperren: an => { zu = an; } })));
}
