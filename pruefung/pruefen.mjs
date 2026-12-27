// Prüft Bibelbuch-Quest gegen die 10 Zielkriterien (siehe README.md). Aufruf: node pruefen.mjs [Ordner der App]
// Läuft komplett lokal mit erfundenen Spielern – die echte Datenbank wird nie berührt.
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { starten } from "./server.mjs";

const HIER = path.dirname(fileURLToPath(import.meta.url));
const WURZEL = path.resolve(process.argv[2] || path.join(HIER, ".."));
const laden = name => { for (const ort of [import.meta.url, "/opt/node-tools/node_modules/"]) try { const r = createRequire(ort); return [r(name), r]; } catch (e) {} throw new Error(`„${name}“ fehlt – im Ordner pruefung einmal „npm install“ ausführen.`); };
const { chromium } = laden("playwright")[0];
const AXE = readFileSync(laden("axe-core")[1].resolve("axe-core/axe.min.js"), "utf8");

const LS = "bibelquest-v1";
const STAND = { xp: 23500, tal: 4669, lbName: "Prüfer", pid: "geraet-test", ownersSet: true, gem: "fbg", lvLohn: 99, appBonus: true, plAnk: 1, adv: { ank: 1 }, sm2: { ah: 1, tour: 1, rb: { f: 2026 } }, szAnk: 1, pk: { v: 2, ah: 1 }, stars: { 0: 3, 1: 2 }, bestBlitz: 30, bestChain: 20, rev: 1 };
const ANSICHTEN = "home leseplan lesetag:0 lesequiz:0 lernen lektion:0 lied gap:0 lernverse verslektion learn spielen blitz bib duelle gegner zusammen rank album personen albumgruppe:b1 albumgruppe:p0 shop profil badges errung stat share wer recht advent schaetz neuigkeiten dialog name postfach dialoge nachrichten gemverwaltung gemprotokoll antraege betatester lesezaehler xppruefung szverwaltung rblink testlabor".split(" ");
const VERWALTER = ["postfach", "dialoge", "nachrichten", "gemverwaltung", "gemprotokoll", "antraege", "betatester", "lesezaehler", "xppruefung", "szverwaltung", "rblink"];
const HAUPT = ["home", "lernen", "spielen", "bib", "duelle", "rank", "album", "personen", "albumgruppe", "shop", "profil", "advent"];
/* Kleine Knöpfe, die oft gebraucht werden: hier muss die wirksame Tippfläche mindestens 44 px hoch sein */
const HAEUFIG = ".back, .iconbtn, .ar-rev, .ar-antreten, .bq2-x, .bq2-an, .zus-alle, .recht-link, .lv-btn.rund, #gemWeg, #rename";

const server = await starten(WURZEL), browser = await chromium.launch();
const ergebnis = []; const melde = (nr, name, ok, wert) => ergebnis.push({ nr, name, ok, wert });
const warte = ms => new Promise(r => setTimeout(r, ms));

async function seite({ stand = STAND, breite = 390, hoehe = 844, init, gross, sw = "block", ...o } = {}) {
  const c = await browser.newContext({ viewport: { width: breite, height: hoehe }, isMobile: true, hasTouch: true, serviceWorkers: sw, locale: "de-DE", timezoneId: "Europe/Berlin", ...o });
  await c.route(/googleapis|gstatic/, r => r.abort());
  if (stand) await c.addInitScript(([k, s]) => { if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(s)); }, [LS, stand]);
  if (gross) await c.addInitScript(() => localStorage.setItem("bq-gross3", "1"));
  if (init) await c.addInitScript(init);
  const p = await c.newPage(); p.fehler = []; p.on("pageerror", e => p.fehler.push(e.message));
  return p;
}
/* Fenster und Ergebnis-Einblendungen wegräumen, damit wirklich die Ansicht geprüft wird */
const frei = p => p.evaluate(() => { document.querySelectorAll(".modal, .toast, .sm-ov, .sm-tour, .sb-ov, .rv-ov, .bwp, #appHinweis").forEach(e => e.remove()); try { duAufloesQ = []; } catch (e) {} });
const oeffnen = async (p, ms = 3000, zusatz = "") => { await p.goto(server.url + zusatz); await warte(ms); };

/* 1, 6, 7, 8, 9: jede Ansicht in mehreren Breiten */
async function ansichten(breite, gross) {
  const p = await seite({ breite, gross, reducedMotion: "reduce" }), o = { ueber: [], klein: [], haeufig: [], axe: [], fehler: p.fehler };
  await oeffnen(p, 3500); await p.addScriptTag({ content: AXE }); await p.addStyleTag({ content: ".toast{display:none!important}" }); /* Hinweise würden Knöpfe verdecken */
  for (const a of ANSICHTEN) {
    const [n, arg] = a.split(":"); await frei(p);
    await p.evaluate(([n, arg, v]) => { if (v) entwickler = true; go(n, arg); }, [n, arg, VERWALTER.includes(n)]); await warte(400); await frei(p); await warte(30);
    const r = await p.evaluate(async haeufig => {
      const B = document.documentElement.clientWidth, name = e => e.id ? "#" + e.id : e.tagName.toLowerCase() + "." + String(e.className).trim().replace(/ +/g, ".");
      const ueber = [...document.querySelectorAll("#screen *")].filter(e => { const r = e.getBoundingClientRect(); if (!r.width || r.right <= B + 1 || e.closest("svg")) return false; for (let q = e.parentElement; q && q !== document.body; q = q.parentElement) if (getComputedStyle(q).overflowX !== "visible") return false; return true; }).map(name);
      /* wirksame Tippfläche: so weit reicht ein Tipp vom Mittelpunkt aus */
      const flaeche = (e, max) => { e.scrollIntoView({ block: "center" }); const r = e.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, hier = (dx, dy) => { const t = document.elementFromPoint(x + dx, y + dy); return !!t && (t === e || e.contains(t)); };
        const weite = hoch => { let n = 1; for (const d of [-1, 1]) for (let k = 1; k < 50 && hier(hoch ? 0 : d * k, hoch ? d * k : 0); k++) n++; return n; }; return [r.width > max ? r.width : Math.max(r.width, weite(false)), r.height > max ? r.height : Math.max(r.height, weite(true))]; };
      const klein = [], oft = [];
      for (const e of document.querySelectorAll("button, a[href], input, select, summary, [role=button]")) { const r = e.getBoundingClientRect(); if (!r.width || getComputedStyle(e).visibility === "hidden") continue;
        const l = e.closest("label"); if (l && l.getBoundingClientRect().height >= 24) continue;
        const h = e.matches(haeufig); if (!h && r.width >= 24 && r.height >= 24) continue; const [w, hh] = flaeche(e, h ? 44 : 24);
        if (w < 23 || hh < 23) klein.push(name(e)); if (h && hh < 42) oft.push(name(e) + " " + Math.round(hh)); }
      const fest = [document.querySelector(".hud"), document.getElementById("tabbar")]; fest.forEach(e => e.style.position = "static"); /* sonst zählt axe Verdecktes am Bildschirmrand als zu klein */
      const x = await axe.run(document, { resultTypes: ["violations"], runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"], rules: { "label-content-name-mismatch": { enabled: false } } }); /* Versuchs-Regel von axe */
      fest.forEach(e => e.style.position = "");
      return { ueber, klein, oft, axe: x.violations.map(v => `${v.id} ×${v.nodes.length}`) };
    }, HAEUFIG);
    const mit = l => l.map(x => `${a}: ${x}`); o.ueber.push(...mit(r.ueber)); o.klein.push(...mit(r.klein)); o.haeufig.push(...mit(r.oft)); o.axe.push(...mit(r.axe));
  }
  await p.context().close(); return o;
}

/* 1: Zufallsklicks */
async function zufall(start) {
  const p = await seite(); await oeffnen(p);
  await p.evaluate(async s => { let x = s * 7919; const z = () => (x = (x * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff; window.open = () => null; HTMLAnchorElement.prototype.click = () => {}; navigator.share = async () => {};
    for (let i = 0; i < 300; i++) { const m = [...document.querySelectorAll(".modal")].pop(), l = [...(m || document).querySelectorAll("button:not([disabled]), summary, [data-go]")].filter(e => e.getBoundingClientRect().width && !/Spielerwechsel|wNeu|Profil löschen|Hier weiter/.test(e.id + e.textContent) && !e.dataset.key);
      if (!l.length || (!m && i % 25 === 24)) go(["home", "spielen", "bib", "duelle", "lernen", "rank", "album", "profil", "shop", "advent"][Math.floor(z() * 10)]); else l[Math.floor(z() * l.length)].click();
      await new Promise(r => setTimeout(r, 60 + z() * 50)); } }, start).catch(e => p.fehler.push("Abbruch: " + e.message.slice(0, 120)));
  await p.context().close(); return p.fehler;
}

/* 2: Fortschritt */
async function fortschritt() {
  const faelle = { abgeschnitten: '{"xp":23500,"lbName":"Prüf', "leere Felder": { ...STAND, dq: null, meister: null, badges: null, owned: null, stars: null, sm2: null }, "falsche Werte": { ...STAND, xp: "abc", badges: "x", stars: [], dq: {}, tage: null } };
  const aus = await Promise.all(Object.entries(faelle).map(async ([n, k]) => {
    const p = await seite(); await oeffnen(p, 2500);
    await p.evaluate(([ls, t]) => { gesperrt = true; localStorage.setItem(ls, t); }, [LS, typeof k === "string" ? k : JSON.stringify(k)]); p.fehler.length = 0; await p.reload(); await warte(3000);
    const xp = await p.evaluate(() => { try { return current === "home" && document.querySelector("#screen").textContent.length > 200 ? S.xp : `Ansicht ${current}, ${S.xp} XP`; } catch (e) { return "App startet nicht"; } });
    await p.context().close(); return xp >= 23500 && !p.fehler.length ? null : `${n}: ${xp}${p.fehler.length ? " + Fehler" : ""}`;
  }));
  const p = await seite({ init: () => { const o = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { let n = String(v).length; for (const x of Object.keys(this)) if (x !== k) n += this.getItem(x).length; if (window.__grenze !== undefined && n > window.__grenze) throw new DOMException("voll", "QuotaExceededError"); return o.call(this, k, v); }; } });
  await oeffnen(p, 2500);
  const voll = await p.evaluate(async ls => { document.querySelectorAll(".toast").forEach(t => t.remove()); localStorage.setItem("bq-albumliste", "x".repeat(50000)); let n = 0; for (const k of Object.keys(localStorage)) n += localStorage.getItem(k).length;
    window.__grenze = n - 20000; addXp(50, null, "blitz", {}); save(); await new Promise(r => setTimeout(r, 300)); const a = JSON.parse(localStorage.getItem(ls)).xp === S.xp;
    window.__grenze = 0; addXp(50, null, "blitz", {}); save(); let hinweis = false; for (let i = 0; i < 175 && !hinweis; i++) { await new Promise(r => setTimeout(r, 200)); hinweis = [...document.querySelectorAll(".toast")].some(t => /Speichern/.test(t.textContent)); } return [a, hinweis]; }, LS);
  await p.context().close();
  if (!voll[0]) aus.push("Speicher voll: letzter Stand nicht gespeichert"); if (!voll[1]) aus.push("Speicher ganz voll: kein Hinweis");
  return aus.filter(Boolean);
}

/* 5, 6: Rückkehr, Zurück-Taste, Fenster */
async function bedienung() {
  const p = await seite({ hoehe: 640 }); await oeffnen(p); await frei(p); const mangel = [];
  const zurueck = async () => { await p.evaluate(() => { setTimeout(() => history.back(), 0); }); await warte(500); }, wo = () => p.evaluate(() => { try { return current; } catch (e) { return "App verlassen"; } }).catch(() => "App verlassen");
  const sprung = await p.evaluate(async () => { LB.loadState = async () => JSON.parse(JSON.stringify(S)); scrollTo(0, 180); const v = scrollY; letzterAbgleich = 0; document.dispatchEvent(new Event("visibilitychange")); await new Promise(r => setTimeout(r, 1500)); return Math.abs(v - scrollY); });
  await frei(p); await p.evaluate(() => scrollTo(0, 0));
  const f = await p.evaluate(async () => { const t = document.querySelector("#tabbar button"), w = () => new Promise(r => setTimeout(r, 80)); t.focus(); modal('<h2>Prüfung</h2><button data-close="">Schließen</button>'); await w(); const m = document.querySelector(".modal"), d = m.querySelector("[role=dialog]"), o = [];
    if (!m.contains(document.activeElement)) o.push("Fokus nicht im Fenster"); if (!d.getAttribute("aria-labelledby") && !d.getAttribute("aria-label")) o.push("Fenster ohne Namen");
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); await w(); if (document.querySelector(".modal")) o.push("Escape schließt nicht"); else if (document.activeElement !== t) o.push("Fokus nicht zurück"); document.querySelectorAll(".modal").forEach(x => x.remove()); return o; });
  mangel.push(...f);
  await p.locator("#tabbar button").nth(2).tap(); await warte(500); await frei(p); await zurueck(); let w = await wo(); if (w !== "home") mangel.push("Zurück aus Solo: " + w);
  if (w !== "App verlassen") {
    await p.locator("#tabbar button").nth(2).tap(); await warte(400); await frei(p); await p.evaluate(() => countdown(() => playBlitz("all"), {})); await warte(4000);
    await p.locator("#bq").tap(); await zurueck(); if (!await p.evaluate(() => !!document.querySelector(".modal") && !!document.getElementById("bstop"))) mangel.push("Zurück im Spiel ohne Rückfrage");
    await frei(p); await p.evaluate(() => go("home")); await warte(400); await zurueck(); if (await wo() !== "home") mangel.push("Zurück am Start ohne Hinweis");
  }
  await p.context().close(); return { sprung, mangel };
}

/* 3, 4, 9: Tempo mit 4-fach gebremstem Prozessor, Ruhelast, Offline – läuft allein, damit nichts die Messung stört */
async function tempo() {
  const p0 = await seite({ sw: "allow", deviceScaleFactor: 2, init: () => { window.__cls = 0; try { new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: "layout-shift", buffered: true }); } catch (e) {}
    new MutationObserver(() => { const e = document.getElementById("splash"); if (e && e.classList.contains("weg") && !window.__weg) window.__weg = performance.now(); }).observe(document, { subtree: true, attributes: true, childList: true, attributeFilter: ["class"] }); } });
  const c = p0.context(), o = { warm: [], cls: 0, wechsel: 0, last: {} }; await p0.close(); let p, cd;
  for (let i = 0; i < 4; i++) { if (p) await p.close(); p = await c.newPage(); p.fehler = []; p.on("pageerror", e => p.fehler.push(e.message)); cd = await c.newCDPSession(p); await cd.send("Performance.enable"); await cd.send("Emulation.setCPUThrottlingRate", { rate: 4 }); await p.goto(server.url); await p.waitForFunction(() => window.__weg, { timeout: 20000 });
    const t = Math.round(await p.evaluate(() => window.__weg)); if (i) o.warm.push(t); else o.kalt = t; await warte(i ? 1200 : 4500); o.cls = Math.max(o.cls, await p.evaluate(() => window.__cls)); }
  const mess = async () => Object.fromEntries((await cd.send("Performance.getMetrics")).metrics.map(m => [m.name, m.value]));
  const last = async () => { const a = await mess(); await warte(1500); const b = await mess(); return Math.round((b.TaskDuration - a.TaskDuration) / (b.Timestamp - a.Timestamp) * 100); };
  for (const v of HAUPT) { await frei(p); const t = await p.evaluate(async v => { const a = performance.now(); go(v); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); return performance.now() - a; }, v); o.wechsel = Math.max(o.wechsel, Math.round(t)); await warte(v === "duelle" ? 6000 : 1200); await frei(p); o.last[v] = await last(); } /* Arena: neue Herausforderungen leuchten kurz auf */
  await p.close();
  /* Duell-Ergebnis: Das Fenster bleibt offen, bis der Spieler tippt – nach der Feier muss Ruhe sein */
  const d = await seite({ deviceScaleFactor: 2 }); cd = await d.context().newCDPSession(d); await cd.send("Performance.enable"); await cd.send("Emulation.setCPUThrottlingRate", { rate: 4 }); await oeffnen(d);
  await d.evaluate(() => { document.querySelectorAll(".modal").forEach(m => m.remove()); go("duelle"); }); await d.waitForSelector(".sb-ov", { timeout: 10000 }); await warte(12000); o.last["offenes Duell-Ergebnis"] = await last(); await d.context().close();
  server.sperren(true); const q = await c.newPage(); await q.goto(server.url).catch(() => {}); await warte(3000);
  o.offline = await q.evaluate(() => current === "home" && [...document.fonts].some(f => f.family.includes("Lexend") && f.status === "loaded")).catch(() => false); server.sperren(false);
  await c.close(); return o;
}

/* 10: Eingeschleuster HTML-Code, fremde Dienste, Fragenpool */
async function sicherheit() {
  const fremd = new Set(), p = await seite(), luecken = []; p.on("request", r => { const h = new URL(r.url()).hostname; if (h !== "localhost" && !r.url().startsWith("data:") && !r.url().startsWith("blob:")) fremd.add(h); });
  await oeffnen(p, 3500, "?boese=1");
  for (const a of ANSICHTEN) { const [n, arg] = a.split(":"); await frei(p); await p.evaluate(([n, arg, v]) => { if (v) entwickler = true; window.__xss = 0; go(n, arg); }, [n, arg, VERWALTER.includes(n)]); await warte(350);
    if (await p.evaluate(() => { if (current === "rank") document.querySelector("#rbody [data-pid]")?.click(); return new Promise(r => setTimeout(() => r(!!window.__xss || !!document.querySelector('img[src="x"]')), current === "rank" ? 500 : 0)); })) luecken.push(n); }
  await p.context().close(); return { luecken, fremd: [...fremd] };
}

const breiten = [[390], [360], [820], [320, true]];
const t0 = Date.now(), T = await tempo();
const [A, F, B, X, Z] = await Promise.all([Promise.all(breiten.map(b => ansichten(...b))), fortschritt(), bedienung(), sicherheit(), (async () => (await Promise.all([1, 2, 3, 4].map(zufall))).flat())()]);
const alle = k => [...new Set(A.flatMap((o, i) => o[k].map(x => `${breiten[i][0]}px ${x}`)))], kurz = l => l.length ? `${l.length} Fundstellen, z. B. ${l.slice(0, 4).join(" | ")}` : "0 Fundstellen";
const err = [...alle("fehler"), ...Z], maxLast = Math.max(...Object.values(T.last)), warm = T.warm.sort((a, b) => a - b)[1];
melde(1, "Stabil", !err.length, `${err.length} Fehler in ${ANSICHTEN.length} Ansichten × ${breiten.length} Größen und 1.200 Zufallsklicks${err.length ? ": " + err.slice(0, 3).join(" | ") : ""}`);
melde(2, "Fortschritt sicher", !F.length, F.length ? F.join(" | ") : "beschädigter Speicher und voller Speicher ohne Verlust überstanden");
melde(3, "Schnell", T.kalt <= 2500 && warm <= 1000 && T.wechsel <= 200, `erster Start ${T.kalt} ms, weitere Starts ${warm} ms, Seitenwechsel höchstens ${T.wechsel} ms (4-fach gebremst)`);
melde(4, "Sparsam", maxLast <= 10, `Ruhelast höchstens ${maxLast} % (${Object.entries(T.last).sort((a, b) => b[1] - a[1])[0][0]})`);
melde(5, "Kein Springen", T.cls <= .1 && B.sprung <= 1, `Verschiebung beim Start ${T.cls.toFixed(3)} (Ziel höchstens 0,1), Sprung nach Pause ${Math.round(B.sprung)} px`);
melde(6, "Zurück-Taste und Fenster", !B.mangel.length, B.mangel.length ? B.mangel.join(" | ") : "ein Schritt zurück, Rückfrage im Spiel, Escape und Fokus stimmen");
melde(7, "Tippflächen", !alle("klein").length && !alle("haeufig").length, `unter 24 px: ${kurz(alle("klein"))}; häufige Knöpfe unter 44 px: ${kurz(alle("haeufig"))}`);
melde(8, "Barrierefrei", !alle("axe").length, `WCAG 2.2 A/AA: ${kurz(alle("axe"))}`);
melde(9, "Passt überall, auch offline", !alle("ueber").length && T.offline, `seitlicher Überstand: ${kurz(alle("ueber"))}; Offline-Start mit richtiger Schrift: ${T.offline ? "ja" : "nein"}`);
melde(10, "Sicher und datensparsam", !X.luecken.length && X.fremd.every(h => h === "www.gstatic.com"), `eingeschleuster Code: ${X.luecken.length ? X.luecken.join(", ") : "nirgends ausgeführt"}; fremde Dienste: ${X.fremd.join(", ") || "keine"}`);
for (const e of ergebnis) console.log(`${e.ok ? "✓" : "✗"} ${e.nr}. ${e.name}: ${e.wert}`);
console.log(`\n${ergebnis.filter(e => e.ok).length} von ${ergebnis.length} Kriterien erfüllt (${Math.round((Date.now() - t0) / 1000)} s)`);
await browser.close(); server.stop(); process.exitCode = ergebnis.every(e => e.ok) ? 0 : 1;
