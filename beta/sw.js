// Offline-Speicher für Bibelbuch-Quest. Bei Änderungen an der App die Versionsnummer erhöhen.
// 9.60 Beta-Kanal: Dieselbe Datei liegt auch unter beta/ – dort bekommt sie einen eigenen Speicher („bibel-quest-beta-v…“),
// damit sich Live und Beta nicht gegenseitig die Offline-Kopien löschen.
const BETA = self.location.pathname.includes("/beta/");
const VERSION = "bibel-quest-v10-120".replace("-v", BETA ? "-beta-v" : "-v");
const APP = ["index.html", "uhr.js", "daten.js", "rechtliches.js", "bibelquiz.js", "symbole.js", "editionen-daten.js", "editionen.js", "tk-bilder.js", "spiel.js", "karten-motive.js", "sammel.js", "advent-daten.js", "advent.js", "schaetz.js", "testlabor.js", "mp4-muxer.js", "logo.png", "qrcode.js", "firebase-config.js", "leaderboard.js", "joker.enc", "manifest.webmanifest",
  "icons/icon-192.png", "icons/splash.webp", "icons/icon-180.png", "icons/favicon-32.png", "icons/biblionaer-logo.webp", "icons/gem-fbg.png", "ci/ci.css"];
// Fremde Dateien, die offline mitgespeichert werden dürfen (Schriften, Firebase-Bibliothek).
// Die Ranglisten-Daten selbst (googleapis.com) werden NIE zwischengespeichert.
const CACHE_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com", "www.gstatic.com"];

// 10.112 Schneller Start: Die App-Dateien kommen sofort aus dem Offline-Speicher („erst Speicher, dann Netz“).
// Vorher wurde bei jedem Start jede Datei (~25 Stück) erst beim Server nachgefragt – auf dem Handy 1–3 Sekunden Wartezeit.
// Neue Versionen kommen trotzdem: Der Browser prüft sw.js bei jedem Start, und die App vergleicht die Version (Auto-Update 10.27).
// Darum gilt weiter: Bei JEDER Veröffentlichung die VERSION oben hochzählen – sonst bekommen die Geräte die neuen Dateien nicht.
self.addEventListener("install", e => {
  // cache: "reload" = am Browser-Zwischenspeicher vorbei, damit die neue Version nie alte Dateien einpackt
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(APP.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k.startsWith("bibel-quest-beta-") === BETA).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
function holenUndMerken(req, key) {
  return fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then(r => {
    if (r.ok && r.type === "basic") { const c = r.clone(); caches.open(VERSION).then(x => x.put(key, c)); }
    return r;
  });
}
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  if (!same && !CACHE_HOSTS.includes(url.hostname)) return; // Rangliste & Anmeldung immer live
  if (req.headers.has("range") || url.pathname.includes("/lied/")) return; // Lieder (Audio, PDF) direkt laden
  if (same && !BETA && url.pathname.includes("/beta/")) return; // Beta-Seiten gehören dem Beta-Speicher (eigener Service Worker unter beta/)

  if (same) {
    if (url.pathname.endsWith("/sw.js") || req.cache === "no-store") return; // Versions-Prüfung (Auto-Update) immer live
    const nav = req.mode === "navigate", key = nav ? "index.html" : req;
    e.respondWith(caches.open(VERSION).then(c => c.match(key, { ignoreSearch: true })).then(hit => hit || holenUndMerken(req, key))
      .catch(() => holenUndMerken(req, key)));
    return;
  }
  // Schriften und Firebase-Bibliothek: erst Speicher, dann Netz
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === "opaque") { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); }
    return r;
  })));
});
