// Bereitet den Inhalt der iPhone-App vor (Ordner www/) und schreibt capacitor.config.json.
// Aufruf: MODUS=live node www-bauen.mjs   (Standard)
//         MODUS=eingebaut node www-bauen.mjs
//
// live:      Die App lädt https://meisterspezi.github.io/bibel-quest/ – jede Veröffentlichung ist sofort auch in der
//            iPhone-App, ohne neue Store-Version. www/ enthält nur die Seite „offline.html“ für den Fall ohne Internet.
// eingebaut: Die App-Dateien (Liste wie im Service Worker sw.js) werden in die App kopiert. Läuft voll offline,
//            jede Änderung braucht aber einen neuen Build + Apple-Prüfung.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HIER = dirname(fileURLToPath(import.meta.url));
const REPO = join(HIER, "..");
const WWW = join(HIER, "www");
const MODUS = (process.env.MODUS || "live").trim();
const ADRESSE = "https://meisterspezi.github.io/bibel-quest/";
if (!["live", "eingebaut"].includes(MODUS)) { console.error(`Unbekannter MODUS „${MODUS}“ (live oder eingebaut)`); process.exit(1); }

rmSync(WWW, { recursive: true, force: true });
mkdirSync(WWW, { recursive: true });

const offline = `<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Bibelbuch-Quest</title>
<style>
html,body{margin:0;height:100%;background:#0e1226;color:#f3f1ff;font-family:-apple-system,system-ui,sans-serif}
main{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px;box-sizing:border-box;text-align:center;gap:14px}
h1{font-size:22px;margin:8px 0 0} p{margin:0;opacity:.8;line-height:1.45;max-width:320px}
button{margin-top:12px;font:inherit;font-weight:600;border:0;border-radius:14px;padding:14px 28px;background:#b38cff;color:#0e1226}
</style></head><body><main>
<div style="font-size:56px">📖</div>
<h1>Keine Verbindung</h1>
<p>Bibelbuch-Quest braucht beim Start kurz Internet. Prüfe WLAN oder mobile Daten und versuche es noch einmal.</p>
<button onclick="location.href='${ADRESSE}'">Nochmal versuchen</button>
</main></body></html>
`;
writeFileSync(join(WWW, "offline.html"), offline);

const config = {
  appId: "de.freiebaptisten.bibelquest",
  appName: "Bibelbuch-Quest",
  webDir: "www",
  backgroundColor: "#0e1226",
  // Damit die Web-App erkennen kann, dass sie in der iPhone-App läuft (z. B. „App installieren“-Hinweis ausblenden).
  appendUserAgent: "BibelQuestApp-iOS",
  ios: {
    contentInset: "never",
    backgroundColor: "#0e1226",
    scrollEnabled: true,
    allowsLinkPreview: false
  }
};

if (MODUS === "live") {
  writeFileSync(join(WWW, "index.html"), `<!DOCTYPE html><meta charset="utf-8"><script>location.replace("${ADRESSE}")</script>`);
  config.server = { url: ADRESSE, errorPath: "offline.html" };
} else {
  // Dateiliste aus sw.js übernehmen (dieselben Dateien, die auch offline gespeichert werden) + Ordner, die die App nachlädt.
  const sw = readFileSync(join(REPO, "sw.js"), "utf8");
  const m = sw.match(/const APP = \[([\s\S]*?)\];/);
  if (!m) { console.error("Dateiliste APP in sw.js nicht gefunden"); process.exit(1); }
  const dateien = [...m[1].matchAll(/"([^"]+)"/g)].map(x => x[1]);
  for (const d of [...dateien, "icons", "lied", "ci", "datenschutz.html"]) {
    const von = join(REPO, d);
    if (!existsSync(von)) { console.warn("fehlt, übersprungen:", d); continue; }
    cpSync(von, join(WWW, d), { recursive: true });
  }
  console.log(`${dateien.length} Dateien aus sw.js + icons/, lied/, ci/ kopiert`);
}

writeFileSync(join(HIER, "capacitor.config.json"), JSON.stringify(config, null, 2) + "\n");
console.log(`Modus: ${MODUS}${MODUS === "live" ? " → " + ADRESSE : ""}`);
