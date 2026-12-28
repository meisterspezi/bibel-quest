// Offline-Speicher für Bibelbuch-Quest. Bei Änderungen an der App die Versionsnummer erhöhen.
// 9.60 Beta-Kanal: Dieselbe Datei liegt auch unter beta/ – dort bekommt sie einen eigenen Speicher („bibel-quest-beta-v…“),
// damit sich Live und Beta nicht gegenseitig die Offline-Kopien löschen.
const BETA = self.location.pathname.includes("/beta/");
const VERSION = "bibel-quest-v10-244".replace("-v", BETA ? "-beta-v" : "-v");
const APP = ["index.html", "uhr.js", "daten.js", "rechtliches.js", "bibelquiz.js", "symbole.js", "editionen-daten.js", "editionen.js", "tk-bilder.js", "erlebnis.js", "leseplan.js", "lernvers-symbole.js", "spiel.js", "karten-motive.js", "sammel.js", "personen-daten.js", "personen.js", "album.js", "regenbogen.js", "advent-daten.js", "advent.js", "schaetz.js", "bau.js", "testlabor.js", "bedienung.js", "mp4-muxer.js", "logo.png", "qrcode.js", "firebase-config.js", "leaderboard.js", "joker.enc", "manifest.webmanifest",
  "icons/icon-192.png", "icons/splash.webp", "icons/icon-180.png", "icons/favicon-32.png", "icons/biblionaer-logo.webp", "icons/gem-fbg.png", "symbole/tab-lektionen.webp", "symbole/tab-solo2.webp", "ci/ci.css", "schrift/schrift.css",
  ...["baum", "berg", "boot", "brunnen", "grab", "haus", "kreuz", "lamm", "licht", "mahl", "patmos", "paulus", "pfingsten", "schiff", "stadt", "tempel", "tuer"].map(b => `lesebilder/${b}.webp`)]; // 10.206: Bilder der Lesekarte (35 KB)
// 10.143 Schriften liegen in der App. Sie ändern sich nicht: Beim Update kommen sie aus dem alten Speicher, statt jedes Mal neu geladen zu werden.
// Ändert sich doch einmal eine Schrift, bekommt die Datei einen neuen Namen.
const SCHRIFTEN = ["lexend.woff2", "cinzel.woff2", "source-serif.woff2", "source-serif-kursiv.woff2", "dancing-script.woff2", "lexend-ext.woff2"].map(f => "schrift/" + f);
const schriftMerken = (c, u) => caches.match(u).then(alt => alt || fetch(new Request(u, { cache: "reload" }))).then(r => { if (!r.ok) throw new Error(u); return c.put(u, r); });
// Die Quizfragen (fragen-*.js, rund 370 KB) laden erst beim ersten Quiz.
// 10.147 Bilder der Personenkarten (rund 10 MB): nicht vorab laden, sondern erst beim Ansehen merken. Eigener Speicher, der neue Versionen übersteht.
// Ändert sich ein Bild, bekommt der Speicher eine neue Nummer.
const BILDER = BETA ? "bibel-quest-beta-personen-2" : "bibel-quest-personen-2";
// 10.211 Eigene Bilder je Kapitel im Bibelleseplan (lesebilder/k1.webp …): ebenso erst beim Ansehen merken. Ändert sich ein Bild, neue Nummer.
const LESEBILDER = BETA ? "bibel-quest-beta-lesebilder-1" : "bibel-quest-lesebilder-1";
// Avatar-Bilder (avatare/, rund 500 KB): ebenso erst beim Ansehen merken. Ändert sich ein Bild, neue Nummer.
const AVATARE = BETA ? "bibel-quest-beta-avatare-5" : "bibel-quest-avatare-5";
// Fremde Dateien, die offline mitgespeichert werden dürfen (Firebase-Bibliothek).
// Die Ranglisten-Daten selbst (googleapis.com) werden NIE zwischengespeichert.
const CACHE_HOSTS = ["www.gstatic.com"];

// 10.112 Schneller Start: Die App-Dateien kommen sofort aus dem Offline-Speicher („erst Speicher, dann Netz“).
// Vorher wurde bei jedem Start jede Datei (~25 Stück) erst beim Server nachgefragt – auf dem Handy 1–3 Sekunden Wartezeit.
// Neue Versionen kommen trotzdem: Der Browser prüft sw.js bei jedem Start, und die App vergleicht die Version (Auto-Update 10.27).
// Darum gilt weiter: Bei JEDER Veröffentlichung die VERSION oben hochzählen – sonst bekommen die Geräte die neuen Dateien nicht.
// 10.146: Während einer Veröffentlichung kann der Server kurz alte und neue Dateien gemischt liefern. Dann die neue Version nicht übernehmen
// (die alte läuft unverändert weiter) – der Browser versucht es beim nächsten Start erneut.
const standPruefen = () => caches.open(VERSION).then(c => Promise.all(["index.html", "daten.js", "bedienung.js"].map(u => c.match(u).then(r => r.text())))
  .then(l => { const v = '"' + VERSION.match(/v(\d+(?:-\d+)+)$/)[1].replace(/-/g, ".") + '"'; if (!l.every(t => t.includes(v))) return caches.delete(VERSION).then(() => { throw new Error("Dateien gemischt"); }); }));
self.addEventListener("install", e => {
  // cache: "reload" = am Browser-Zwischenspeicher vorbei, damit die neue Version nie alte Dateien einpackt
  e.waitUntil(caches.open(VERSION).then(c => Promise.all([c.addAll(APP.map(u => new Request(u, { cache: "reload" }))), ...SCHRIFTEN.map(u => schriftMerken(c, u))]))
    .then(() => standPruefen()).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== BILDER && k !== LESEBILDER && k !== AVATARE && k.startsWith("bibel-quest-beta-") === BETA).map(k => caches.delete(k))))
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
    const bilder = /\/personen\/.*\.webp$/.test(url.pathname) ? BILDER : /\/lesebilder\/k\d+\.webp$/.test(url.pathname) ? LESEBILDER : /\/avatare\/.*\.webp$/.test(url.pathname) ? AVATARE : "";
    if (bilder) {
      e.respondWith(caches.open(bilder).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()).catch(() => {}); return r; }))));
      return;
    }
    const nav = req.mode === "navigate", key = nav ? "index.html" : req;
    e.respondWith(caches.open(VERSION).then(c => c.match(key, { ignoreSearch: true })).then(hit => hit || holenUndMerken(req, key))
      .catch(() => holenUndMerken(req, key)));
    return;
  }
  // Firebase-Bibliothek: erst Speicher, dann Netz
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === "opaque") { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); }
    return r;
  })));
});
