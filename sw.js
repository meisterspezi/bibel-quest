// Offline-Speicher für Bibelbuch-Quest. Bei Änderungen an der App die Versionsnummer erhöhen.
// 9.60 Beta-Kanal: Dieselbe Datei liegt auch unter beta/ – dort bekommt sie einen eigenen Speicher („bibel-quest-beta-v…“),
// damit sich Live und Beta nicht gegenseitig die Offline-Kopien löschen.
const BETA = self.location.pathname.includes("/beta/");
const VERSION = "bibel-quest-v10-107".replace("-v", BETA ? "-beta-v" : "-v");
const APP = ["./", "index.html", "uhr.js", "daten.js", "bibelquiz.js", "symbole.js", "editionen-daten.js", "editionen.js", "tk-bilder.js", "spiel.js", "karten-motive.js", "sammel.js", "advent-daten.js", "advent.js", "schaetz.js", "testlabor.js", "mp4-muxer.js", "logo.png", "qrcode.js", "firebase-config.js", "leaderboard.js", "joker.enc", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-512-maskable.png", "icons/icon-180.png", "icons/favicon-32.png", "icons/biblionaer-logo.webp", "icons/gem-fbg.png", "ci/ci.css"];
// Fremde Dateien, die offline mitgespeichert werden dürfen (Schriften, Firebase-Bibliothek).
// Die Ranglisten-Daten selbst (googleapis.com) werden NIE zwischengespeichert.
const CACHE_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com", "www.gstatic.com"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(APP)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k.startsWith("bibel-quest-beta-") === BETA).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  if (!same && !CACHE_HOSTS.includes(url.hostname)) return; // Rangliste & Anmeldung immer live
  if (req.headers.has("range") || url.pathname.includes("/lied/")) return; // Lieder (Audio, PDF) direkt laden
  if (same && !BETA && url.pathname.includes("/beta/")) return; // Beta-Seiten gehören dem Beta-Speicher (eigener Service Worker unter beta/)

  // Seite und eigene Skripte: erst Netz (für Updates), sonst Offline-Kopie
  if (same) {
    // „no-cache“: beim Server nachfragen, ob es eine neuere Datei gibt (sonst hält der Browser bis zu 10 Min. die alte)
    e.respondWith(fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then(r => {
      if (r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put(req.mode === "navigate" ? "index.html" : req, c)); }
      return r;
    }).catch(() => caches.match(req.mode === "navigate" ? "index.html" : req, { ignoreSearch: true })));
    return;
  }
  // Schriften und Firebase-Bibliothek: erst Speicher, dann Netz
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === "opaque") { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); }
    return r;
  })));
});
