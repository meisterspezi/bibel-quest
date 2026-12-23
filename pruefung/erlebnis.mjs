// Prüft das Spielerlebnis (Grafik, Animation, Klang, Motivation) gegen die 20 Kriterien in README.md.
// Aufruf: node erlebnis.mjs [Ordner der App]   – läuft lokal mit erfundenen Spielern, knapp 2 Minuten. Nichts nebenher laufen lassen (misst Bildraten).
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { starten } from "./server.mjs";

const HIER = path.dirname(fileURLToPath(import.meta.url)), WURZEL = path.resolve(process.argv[2] || path.join(HIER, ".."));
const laden = name => { for (const ort of [import.meta.url, "/opt/node-tools/node_modules/"]) try { const r = createRequire(ort); return [r(name), r]; } catch (e) {} throw new Error(`„${name}“ fehlt – im Ordner pruefung einmal „npm install“ ausführen`); };
const { chromium } = laden("playwright")[0], AXE = readFileSync(laden("axe-core")[1].resolve("axe-core/axe.min.js"), "utf8");
const STAND = { xp: 23500, tal: 4669, lbName: "Prüfer", pid: "geraet-test", ownersSet: true, gem: "fbg", lvLohn: 99, appBonus: true, plAnk: 1, adv: { ank: 1 }, sm2: { ah: 1, tour: 1, rb: { f: 2026 } }, szAnk: 1, stars: { 0: 1 }, bestBlitz: 30, bestChain: 20, chainAT: 12, rev: 1 };
const server = await starten(WURZEL), browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
const erg = []; const melde = (nr, bereich, name, ok, wert) => { erg.push(ok); console.log(`${ok ? "✓" : "✗"} ${String(nr).padStart(2)} ${bereich.padEnd(10)} ${name.padEnd(34)} ${wert}`); };
const warte = ms => new Promise(r => setTimeout(r, ms));

async function app(o = {}) {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: "block", locale: "de-DE", timezoneId: "Europe/Berlin", ...o });
  await c.route(/googleapis|gstatic/, r => r.abort());
  await c.addInitScript(s => {
    if (!localStorage.getItem("bibelquest-v1")) localStorage.setItem("bibelquest-v1", JSON.stringify(s));
    /* Jede Klangquelle zählen (unabhängig davon, wie die App den Ton baut) */
    window.__toene = 0; for (const C of [window.AudioContext, window.OfflineAudioContext]) for (const f of ["createOscillator", "createBufferSource"]) { const P = Object.getPrototypeOf(C.prototype), alt = P[f]; if (alt && !alt.__z) { P[f] = function () { window.__toene++; const q = alt.apply(this, arguments); (window.__quellen = window.__quellen || []).push(q); return q; }; P[f].__z = 1; } }
  }, STAND);
  const p = await c.newPage(); p.fehler = []; p.on("pageerror", e => p.fehler.push(e.message));
  await p.goto(server.url); await warte(4000);
  await p.evaluate(() => {
    /* Hilfen: aufräumen und in jedem Spiel die richtige bzw. eine falsche Antwort finden */
    window.frei = () => { document.querySelectorAll(".modal,.toast,.sm-ov,.sm-tour,.sb-ov,.rv-ov,.bwp,#appHinweis").forEach(e => e.remove()); try { duAufloesQ = []; } catch (e) {} };
    window.antwort = (spiel, ok) => {
      const w = (sel, loesung) => [...document.querySelectorAll(sel)].filter(b => (b.textContent === loesung) === ok).map(b => b.closest("button")).find(b => !b.disabled);
      if (spiel === "blitz") return w("#bo .opt", ALL[ALL.findIndex(x => x.b === $("bq").textContent) + 1].b);
      if (spiel === "kette") { const q = $("cq").textContent; return w("#co .opt", q ? ALL[ALL.findIndex(x => x.b === q) + 1].b : ALL[0].b); }
      if (spiel === "thema") { const l = TKETTEN.schoepfung.items, i = l.findIndex(x => x.t === $("cq").textContent); return w("#co .opt", l[i + 1].t); }
      if (spiel === "luecke") { const n = +document.querySelector(".topline span").textContent.split("/")[0] - 1; return w("#go .opt", LIED[0].lines.flat().filter(s => typeof s !== "string")[n].t); }
      if (spiel === "lektion") return w("#pool .chip", GROUPS[0].books[document.querySelectorAll("#slots .slot").length]);
      if (spiel === "duell") return w(".vl-opt", duSpiel.fragen[duSpiel.i].loesung);
      if (spiel === "bib") return w(".bib-opt span", (window.__bf.find(f => screen.textContent.includes(f.f)) || {}).loesung);
    };
  });
  p.aus = () => c.close(); return p;
}
const START = {
  blitz: () => playBlitz("all"), kette: () => playChain("at"), thema: () => playThemenKette("schoepfung"), luecke: () => { S.gapSing = false; go("gap", 0); },
  lektion: () => { go("lektion", 0); for (let i = 0; i < 4; i++) $("weiter") && $("weiter").click(); },
  duell: () => duSpielStarten({ art: "blitz", k: "all", seed: 4242, neu: true, gegner: "Joel", ziele: [{ id: "test-1", name: "Joel" }], vonPid: S.pid }),
  bib: () => { const alt = bibFragen; if (!window.__bf) bibFragen = (...a) => (window.__bf = alt(...a)); bibSolo(); }
};
const starte = async (p, s) => { await p.evaluate(() => { frei(); go("spielen"); frei(); document.body.classList.add("spiel-laeuft"); }); await p.evaluate(START[s]); await warte(s === "duell" || s === "bib" ? 4300 : 500); await p.evaluate(() => frei()); };
const SPIELE = Object.keys(START);
const p = await app(); if (process.env.DBG) p.on("console", m => console.log("::", m.text().slice(0, 300)));

/* ---------- Grafik und Rückmeldung je Spiel ---------- */
const tasten = [], zeichen = [], sprung = [], tempo = [], feste = [], kontrast = [], dauer = [];
const kontrastPruefen = async wo => { const r = await p.evaluate(async () => (await axe.run(document.querySelector(".modal") || document.body, { runOnly: ["color-contrast"] })).violations.flatMap(v => v.nodes.map(n => n.target[0]))); if (r.length) kontrast.push(`${wo}: ${r.slice(0, 3).join(", ")}`); };
const dauerPruefen = async wo => { const r = await p.evaluate(() => document.getAnimations().filter(a => a.effect && a.effect.getComputedTiming().endTime === Infinity && a.effect.target).flatMap(a => a.effect.getKeyframes().flatMap(k => Object.keys(k)).filter(k => !["offset", "easing", "composite", "computedOffset", "transform", "opacity", "translate", "rotate", "scale"].includes(k)).map(k => a.animationName + ":" + k))); if (r.length) dauer.push(`${wo}: ${[...new Set(r)].join(", ")}`); };
await p.evaluate(AXE);
for (const s of SPIELE) {
  await starte(p, s);
  const vor = await p.evaluate(s => { const b = antwort(s, true); if (!b) return null; const c = getComputedStyle(b), r = b.getBoundingClientRect(); return { flach: c.backgroundImage === "none", h: r.height, karte: getComputedStyle(b.closest(".spielkarte,.vl,.card") || b).backgroundImage !== "none" || !!b.closest(".vl") }; }, s);
  if (!vor) { tasten.push(s + ": keine Antwort gefunden"); continue; }
  if (vor.flach || vor.h < 43.5 || !vor.karte) tasten.push(`${s}${vor.flach ? " flach" : ""}${vor.h < 43.5 ? " " + Math.round(vor.h) + " px" : ""}${vor.karte ? "" : " graue Karte"}`);
  if (s === "lektion") continue; /* dort verschwindet die richtige Antwort und erscheint im Feld */
  await kontrastPruefen(s); await dauerPruefen(s);
  for (const ok of [true, false]) {
    if (!ok && (s === "duell" || s === "luecke")) await warte(900); if (!ok && s === "bib") await starte(p, "bib");
    const r = await p.evaluate(async ([s, ok]) => {
      const lage = () => [...document.querySelectorAll(".opt,.vl-opt,.bib-opt")].map((b, i, l) => (b.offsetTop - l[0].offsetTop) + "/" + b.offsetHeight).join() + "|" + screen.offsetHeight;
      const b = antwort(s, ok); if (!b) return { fehlt: 1 }; const v = lage(), t = performance.now(), wahl = /right|wrong|richtig|falsch|eingeloggt/; b.click();
      while (!wahl.test(b.className) && performance.now() - t < 900) await new Promise(requestAnimationFrame); await new Promise(requestAnimationFrame); const ms = performance.now() - t;
      while (!/right|wrong|richtig|falsch/.test(b.className) && performance.now() - t < 2500) await new Promise(requestAnimationFrame);
      const z = getComputedStyle(b, "::after").content; return { ms, z: z !== "none" && z !== "normal" && z.length > 2, gleich: lage() === v };
    }, [s, ok]);
    if (r.fehlt) { zeichen.push(s + ": keine Antwort"); continue; }
    if (!r.z) zeichen.push(s + (ok ? " richtig" : " falsch")); if (!r.gleich) sprung.push(s); tempo.push(r.ms);
    if (ok) await kontrastPruefen(s + " richtig"); await warte(s === "bib" ? 200 : ok ? 400 : 1400);
  }
}
/* ---------- Ergebnis-Seiten ---------- */
const ziel = [], nullen = [], schroff = [], sofort = [], medaille = [], ende = [];
const spielen = async (s, richtige) => { /* spielt n richtige und beendet die Runde */
  await starte(p, s); await p.evaluate(() => { timers.length; });
  for (let i = 0; i < richtige; i++) { await p.evaluate(s => antwort(s, true).click(), s); await warte(s === "luecke" ? 520 : 400); }
  if (s === "blitz") await p.evaluate(() => $("bstop").click()); else if (s === "kette" || s === "thema") { if (await p.evaluate(s => { const b = antwort(s, false); if (b && $("co")) { b.click(); return 1; } }, s)) await warte(1320); }
};
const ergebnisse = { "blitz 0": ["blitz", 0], "blitz 2": ["blitz", 2], "kette 1": ["kette", 1], "thema Rekord": ["thema", 6], "thema 0": ["thema", 0], "lücke": ["luecke", 5], "lektion": ["lektion", 5] };
for (const [wo, [s, n]] of Object.entries(ergebnisse)) {
  await spielen(s, n); await warte(s === "lektion" ? 700 : 60);
  const r = await p.evaluate(() => { const w = document.querySelector(".modal .card") || document.querySelector(".result") || screen, b = w.querySelector(".btn.primary"), c = b.getBoundingClientRect(), o = document.elementFromPoint(c.x + c.width / 2, Math.min(innerHeight - 5, c.y + c.height / 2));
    return { text: w.innerText, bild: !!w.querySelector(".erg-med,.vle-ic,.stars svg,.lvlbig"), frei: c.bottom < innerHeight && !!(o && o.closest(".btn")), ziel: !!w.querySelector(".erg-ziel") || /Nächste Lektion/.test(w.innerText) }; });
  if (!r.ziel) ziel.push(wo); if (/gerissen|leider|verloren|versagt|schade|zurückfall|fällst/i.test(r.text)) schroff.push(wo); if (!r.bild) medaille.push(wo); if (!r.frei) sofort.push(wo);
  await warte(300); await dauerPruefen("Ergebnis " + wo); await warte(1700); if (await p.evaluate(() => /\+0\b/.test((document.querySelector(".modal .card") || document.querySelector(".result") || screen).innerText))) nullen.push(wo); await p.evaluate(() => document.querySelectorAll(".toast").forEach(t => t.remove())); await kontrastPruefen("Ergebnis " + wo);
  if (wo === "blitz 2") { await warte(4500); const rest = await p.evaluate(() => ({ teile: parts.length, el: document.querySelectorAll(".lohn-flug,.serie-banner,.float").length, tal: $("hTal").textContent === hudZahl(S.tal), big: document.querySelector(".result .big").textContent })); if (rest.teile || rest.el || !rest.tal || rest.big !== "2") ende.push(JSON.stringify(rest)); }
}
await p.evaluate(() => { frei(); go("home"); frei(); }); await starte(p, "bib");
await p.evaluate(() => { const b = antwort("bib", false) || document.querySelector(".bib-opt"); b.click(); }); await warte(3600);
{ const t = await p.evaluate(() => ({ t: screen.innerText, z: !!screen.querySelector(".erg-ziel") })); if (!t.z) ziel.push("biblionär"); if (/leider|fällst/i.test(t.t)) schroff.push("biblionär"); if (/\+0\b/.test(t.t)) nullen.push("biblionär"); await kontrastPruefen("Ergebnis biblionär"); }

melde(1, "Grafik", "Spielfelder aus einem Guss", !tasten.length, tasten.join("; ") || `${SPIELE.length} Spiele: plastische Tasten ≥ 44 px auf farbiger Bühne`);
melde(2, "Grafik", "Richtig/falsch auch als Zeichen", !zeichen.length, zeichen.join(", ") || "✓ und ✕ in allen Spielen");
melde(3, "Grafik", "Ergebnis als Bühne", !medaille.length, medaille.join(", ") || "alle Ergebnis-Seiten mit Medaille oder Sternen");
melde(4, "Grafik", "Lesbar in Spiel und Ergebnis", !kontrast.length, kontrast.slice(0, 5).join(" · ") || "Kontrast überall mindestens WCAG AA");
const langsam = Math.round(Math.max(...tempo)); melde(5, "Animation", "Rückmeldung ≤ 100 ms", langsam <= 100, `langsamste ${langsam} ms`);
melde(6, "Animation", "Antworten bleiben stehen", !sprung.length, sprung.join(", ") || "keine Verschiebung nach dem Tippen");
melde(7, "Animation", "Dauer-Bewegung akkuschonend", !dauer.length, [...new Set(dauer)].slice(0, 4).join(" · ") || "nur transform und opacity");

/* 60- und 120-Hz-Bildschirm: Funken müssen gleich lange fliegen */
const hz = await p.evaluate(() => { const alt = window.requestAnimationFrame, zr = Math.random; const lauf = f => { let cb = null, t = 1000, n = 0, sd = 7; Math.random = () => (sd = sd * 16807 % 2147483647) / 2147483647; parts = []; raf = 0; window.requestAnimationFrame = x => { cb = x; return 1; }; burst(200, 300, 30); while (parts.length && n < 5000) { const c = cb; cb = null; t += 1000 / f; n++; c(t); } return n / f * 1000; }; try { return [lauf(60), lauf(120)]; } finally { window.requestAnimationFrame = alt; Math.random = zr; raf = 0; } });
melde(8, "Animation", "Gleiches Tempo bei 60/120 Hz", Math.abs(hz[0] - hz[1]) / hz[0] < .06, `${Math.round(hz[0])} / ${Math.round(hz[1])} ms`);
melde(9, "Animation", "Alles kommt zur Ruhe", !ende.length, ende.join() || "nach 7 s keine Funken, Endwerte stimmen");

/* ---------- Klang ---------- */
await p.evaluate(() => { frei(); go("home"); frei(); S.mute = false; });
const klang = await p.evaluate(async () => {
  const neu = typeof KLANG !== "undefined", R = 44100, D = 3, NAMEN = { richtig: () => SFX.right(1), "richtig 7": () => SFX.right(7), falsch: () => SFX.wrong(), tippen: () => SFX.tap(), talente: () => SFX.coin(), sieg: () => SFX.win(), level: () => SFX.level(), abzeichen: () => SFX.badge(), ticken: () => SFX.tick(), siegel: () => SFX.siegel(), treffer: () => SFX.prall(), knapp: () => SFX.knapp(), remis: () => SFX.remis(),
    menü: () => SFX.tab(2), zurück: () => SFX.zurueck(), rekord: () => SFX.rekord(), serie: () => SFX.serie(10), stern: () => SFX.stern(1), start: () => SFX.start(), "3-2-1": () => SFX.zaehler(2), eilig: () => SFX.eng(3), spannung: () => SFX.wahl(1.1), landen: () => SFX.landen(1), "karte silber": () => smKlang("silber"), "karte gold": () => smKlang("gold") };
  const aufnehmen = async f => { const a = new OfflineAudioContext(1, R * D, R); window.__quellen = []; if (neu) { KLANG.pruefen = 1; KLANG.noten.length = 0; KLANG.in(a, f); } else { AC = a; f(); } return (await a.startRendering()).getChannelData(0); };
  const aus = {};
  for (const [n, f] of Object.entries(NAMEN)) {
    let d; try { d = await aufnehmen(f); } catch (e) { aus[n] = null; continue; }
    let spitze = 0, e = 0, hoch = 0, laut = 0, ende = 0; for (let i = 1; i < d.length; i++) { const x = Math.abs(d[i]); if (x > spitze) spitze = x; e += d[i] * d[i]; hoch += (d[i] - d[i - 1]) ** 2; if (x > .0015) ende = i; }
    for (let i = 0; i + 2205 < d.length; i += 1102) { let s = 0; for (let k = 0; k < 2205; k++) s += d[i + k] ** 2; laut = Math.max(laut, Math.sqrt(s / 2205)); }
    /* Knacken: harter Sprung am Anfang oder am Ende */
    let an = 0; const i0 = d.findIndex(x => Math.abs(x) > .0005); for (let i = i0; i < i0 + 22 && i < d.length; i++) an = Math.max(an, Math.abs(d[i] - d[i - 1] || 0));
    aus[n] = { spitze, laut, scharf: Math.sqrt(hoch / (e || 1)), an, ms: Math.round(ende / R * 1000), ab: neu ? KLANG.noten.filter(x => x.grund).map(x => x.f) : window.__quellen.filter(q => q.frequency).map(q => q.frequency.value) };
  }
  const melodie = []; if (neu) { KLANG.pruefen = 1; for (let c = 1; c <= 14; c++) { KLANG.noten.length = 0; await aufnehmen(() => SFX.right(c)); melodie.push(Math.round(12 * Math.log2(KLANG.noten[0].f / 261.63))); } KLANG.pruefen = 0; }
  /* Mischung: alles gleichzeitig darf nicht übersteuern */
  const d = await aufnehmen(() => { SFX.right(9); SFX.coin(); SFX.badge(); SFX.level(); SFX.win(); if (SFX.serie) SFX.serie(20); }); let voll = 0; for (const x of d) voll = Math.max(voll, Math.abs(x));
  if (!neu) AC = null; const t = performance.now(); for (let i = 0; i < 20; i++) SFX.right(i); const cpu = (performance.now() - t) / 20;
  return { aus, melodie, voll, cpu, neu };
});
const K = Object.entries(klang.aus), da = K.filter(([, x]) => x && x.spitze > .01), db = x => 20 * Math.log10(x);
melde(10, "Klang", "Eigener Klang je Ereignis", da.length === K.length, da.length === K.length ? `${da.length} Ereignisse` : `${da.length} von ${K.length}, es fehlen: ${K.filter(([, x]) => !x || x.spitze <= .01).map(x => x[0]).join(", ")}`);
const spitze = Math.max(klang.voll, ...da.map(([, x]) => x.spitze)); melde(11, "Klang", "Übersteuert nie (≤ −1 dB)", db(spitze) <= -1, `lauteste Spitze ${db(spitze).toFixed(1)} dB, auch wenn 6 Klänge zugleich kommen`);
const knack = da.filter(([, x]) => x.an > .035); melde(12, "Klang", "Weicher Einsatz, kein Knacken", !knack.length, knack.map(([n, x]) => `${n} ${x.an.toFixed(3)}`).join(", ") || "alle Klänge");
const laut = da.filter(([n]) => !["tippen", "zurück", "ticken", "menü", "landen"].includes(n)).map(([n, x]) => [n, db(x.laut)]).sort((a, b) => a[1] - b[1]), spanne = laut.at(-1)[1] - laut[0][1]; melde(13, "Klang", "Ausgewogene Lautstärke (≤ 12 dB)", spanne <= 12, `Spanne ${spanne.toFixed(1)} dB (${laut[0][0]} … ${laut.at(-1)[0]})`);
const w = klang.aus.falsch, ri = klang.aus.richtig; melde(14, "Klang", "Fehler sanfter als Erfolg", w.laut <= ri.laut * 1.05 && w.scharf <= ri.scharf, `Lautstärke ${(w.laut / ri.laut * 100).toFixed(0)} %, Schärfe ${(w.scharf / ri.scharf * 100).toFixed(0)} % von „richtig“`);
const CDUR = [0, 2, 4, 5, 7, 9, 11], schief = da.filter(([, x]) => x.ab.some(f => { const h = 12 * Math.log2(f / 261.6256), r = Math.round(h); return Math.abs(h - r) > .12 || !CDUR.includes(((r % 12) + 12) % 12); })).map(x => x[0]);
melde(15, "Klang", "Alles in einer Tonart, Melodie", !schief.length && new Set(klang.melodie).size >= 6, schief.length ? `außerhalb: ${schief.join(", ")}` : `C-Dur, 14 richtige Antworten = „Lobe den Herren“ (${klang.melodie.join(" ")})`);

/* Ton aus und App im Hintergrund */
const still = await p.evaluate(async () => { S.mute = true; const v = __toene; SFX.level(); SFX.right(3); try { serieFeiern(5); } catch (e) {} const aus = __toene === v; S.mute = false; SFX.tap(); await new Promise(r => setTimeout(r, 300));
  Object.defineProperty(document, "visibilityState", { value: "hidden", configurable: true }); document.dispatchEvent(new Event("visibilitychange")); await new Promise(r => setTimeout(r, 400)); const z = typeof KLANG !== "undefined" ? KLANG.zustand() : AC ? AC.state : "aus"; delete document.visibilityState; document.dispatchEvent(new Event("visibilitychange")); return { aus, z }; });
/* Jeder Knopf klingt: echte Tipps in den Hauptansichten */
const stumm = []; let getippt = 0;
for (const v of ["home", "lernen", "spielen", "bib", "duelle", "rank", "shop", "profil"]) {
  const n = await p.evaluate(v => { frei(); go(v); frei(); return [...document.querySelectorAll("#screen button, .tabbar button, #screen summary")].filter(b => b.offsetParent && !b.disabled).length; }, v);
  for (let i = 0; i < Math.min(n, 14); i++) {
    const r = await p.evaluate(([v, i]) => { frei(); if (current !== v) go(v); frei(); const b = [...document.querySelectorAll("#screen button, .tabbar button, #screen summary")].filter(b => b.offsetParent && !b.disabled)[i]; if (!b || b.closest("[data-play]")) return null; b.scrollIntoView({ block: "center" }); const c = b.getBoundingClientRect(), x = c.x + c.width / 2, y = c.y + c.height / 2, o = document.elementFromPoint(x, y); if (!o || !b.contains(o)) return null; window.__toene = 0; return { x, y, n: (b.getAttribute("aria-label") || b.innerText || b.id).slice(0, 24).replace(/\s+/g, " ") }; }, [v, i]);
    if (!r) continue; getippt++; await p.mouse.click(r.x, r.y); await warte(40); if (!await p.evaluate(() => __toene)) stumm.push(`${v}: ${r.n}`);
  }
}
melde(16, "Klang", "Jeder Tipp klingt, Stumm ist stumm", !stumm.length && still.aus && still.z !== "running", `${getippt} Knöpfe getippt, stumm: ${stumm.length ? stumm.length + " (" + stumm.slice(0, 5).join(", ") + ")" : "keiner"}; Ton aus: ${still.aus ? "still" : "klingt!"}; im Hintergrund: ${still.z}; Rechenzeit ${klang.cpu.toFixed(1)} ms`);

/* ---------- Motivation ---------- */
melde(17, "Motivation", "Nächstes Ziel auf jedem Ergebnis", !ziel.length, ziel.length ? "fehlt: " + ziel.join(", ") : "Abstand zum Rekord oder nächster Schritt überall");
await starte(p, "blitz"); let banner = 0, talVor = await p.evaluate(() => S.tal); for (let i = 0; i < 5; i++) { await p.evaluate(() => antwort("blitz", true).click()); await warte(120); if (i === 4) banner = await p.evaluate(() => document.querySelectorAll(".serie-banner").length); await warte(280); }
await p.evaluate(() => $("bstop").click()); let flug = 0, zahlen = new Set(); for (let i = 0; i < 40; i++) { const r = await p.evaluate(() => [document.querySelectorAll(".lohn-flug").length, document.querySelector(".result .big") && document.querySelector(".result .big").textContent]); flug = Math.max(flug, r[0]); zahlen.add(r[1]); await warte(30); }
melde(18, "Motivation", "Serien und Belohnung sichtbar", banner > 0 && flug > 0 && zahlen.size > 2, `Serie ab 5: ${banner ? "ja" : "nein"}, Belohnung fliegt: ${flug ? "ja" : "nein"}, Ergebnis zählt hoch: ${zahlen.size > 2 ? "ja" : "nein"}`);
melde(19, "Motivation", "Freundlich, nichts mit „+0“", !nullen.length && !schroff.length && !sofort.length, [nullen.length && "+0 bei " + nullen.join(", "), schroff.length && "schroff: " + schroff.join(", "), sofort.length && "Knopf nicht sofort sichtbar: " + sofort.join(", ")].filter(Boolean).join("; ") || "ermutigende Titel, „Nochmal“ sofort bedienbar");
const fehler = p.fehler.slice(); await p.aus();

/* Weniger Bewegung */
const r = await app({ reducedMotion: "reduce" }); await starte(r, "blitz"); await r.evaluate(() => antwort("blitz", true).click()); await warte(400); await r.evaluate(() => antwort("blitz", true).click()); await warte(400); await r.evaluate(() => $("bstop").click()); await warte(120);
const ruhig = await r.evaluate(() => ({ zahl: document.querySelector(".result .big").textContent, flug: document.querySelectorAll(".lohn-flug").length, anim: document.getAnimations().filter(a => a.playState === "running").length })); await r.aus();
/* Flüssig: 4-fach gebremst, Antworten und Ergebnis */
const f = await app(); await starte(f, "blitz"); const cdp = await f.context().newCDPSession(f); await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
const bilder = await f.evaluate(async () => { const d = []; let an = true, alt = performance.now(); const l = t => { d.push(t - alt); alt = t; if (an) requestAnimationFrame(l); }; requestAnimationFrame(l); for (let i = 0; i < 6; i++) { antwort("blitz", true).click(); await new Promise(r => setTimeout(r, 420)); } $("bstop").click(); await new Promise(r => setTimeout(r, 2000)); an = false; d.shift(); d.sort((a, b) => a - b); return { mitte: d[d.length >> 1], p95: d[Math.floor(d.length * .95)] }; });
await f.aus();
melde(20, "Animation", "Flüssig, „Weniger Bewegung“ geachtet", bilder.mitte <= 34 && bilder.p95 <= 100 && ruhig.zahl === "2" && !ruhig.flug && !ruhig.anim, `4-fach gebremst ${Math.round(1000 / bilder.mitte)} Bilder/s, langsamste 5 %: ${Math.round(bilder.p95)} ms; reduziert: ${ruhig.anim} Bewegungen, Endwert sofort`);
if (fehler.length) console.log("Skriptfehler:", [...new Set(fehler)].slice(0, 5).join(" | "));
console.log(`\n${erg.filter(Boolean).length} von ${erg.length} Kriterien erfüllt`);
await browser.close(); server.stop(); process.exit(erg.every(Boolean) && !fehler.length ? 0 : 1);
