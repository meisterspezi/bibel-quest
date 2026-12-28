/* 10.52: Schätzfrage der Woche (Michaels Plan vom 23.11.2026)
   - Jeden Montag 7 Uhr eine Frage (Zahl aus der Bibel oder mit klarem Bibelbezug), schätzen bis Sonntag 20 Uhr – einmal, nicht änderbar.
   - Bis zur Auflösung sieht man nur, WIE VIELE geschätzt haben. Die Antwort steht nicht im Code, sondern in schaetzantwort/{wk}
     (die Firebase-Regel gibt sie erst nach dem Ende frei). Ausgewertet wird vom Sammel-Job (job/sammeln.mjs, szWertung) bzw. vom Verwalter.
   - Auflösung: Podest (gleicher Abstand = gleicher Platz, alle gewinnen), Gemeinde-Schätzung (Median), Liste aller Schätzungen mit Namen.
   - Preise: Platz 1/2/3 Gold-/Silber-/Bronzekrug (S.szPreise → smPreisZahl) + 30/20/10 Talente, Platz 1 eine Woche Titel „Schätzmeister“;
     +2 Manna fürs Mitmachen, +3 Manna innerhalb von 10 %. Testfragen (Beta) ohne Preise.
   - 10.106: 20-Sekunden-Uhr ab dem Aufdecken der Frage (ein Versuch, ohne Abgabe ungültig); Statusseite „abgegeben · Auflösung in …“.
   - 10.107: Eingetippte Zahl (S.szEntwurf) zählt bei Zeitablauf automatisch, auch wenn die App zwischendurch verlassen wurde.
   - 10.116: Auflösung der Vorwoche bleibt sichtbar, wenn montags schon die neue Frage läuft (Karte „Letzte Woche“ unter der neuen Frage,
     Animation + Preise beim ersten Öffnen, „!“ am Event-Ring). Vorher sah man sie nur So 20 Uhr bis Mo 7 Uhr.
   - Live ab Mo 7.12.2026 07:00 (SZ_START), Beta sofort. Ankündigung „Infografik“ einmal je Spieler, NEU an der Kachel bis 20.12. */
const SZ_START = Date.UTC(2026, 11, 7, 6, 0, 0), SZ_NEU_BIS = Date.UTC(2026, 11, 20, 19, 0, 0);
const SZ_TALENTE = [0, 30, 20, 10], SZ_MANNA_DABEI = 2, SZ_MANNA_NAH = 3, SZ_NAH = 0.1;
const szLokal = () => typeof BQ_UHR !== "undefined" && BQ_UHR.lokal;
const szFrei = () => (typeof BETA !== "undefined" && BETA) || szLokal() || Date.now() >= SZ_START;
const szTestErlaubt = () => (typeof BETA !== "undefined" && BETA) || szLokal();
/* Fragen der nächsten Wochen – nur Frage und Einheit (die Antworten trägt der Verwalter im Postkasten ein, sie stehen nie im Code) */
const SZ_FRAGEN = {
  "2026-W50": { f: "Wie alt wurde Methusalah?", e: "Jahre" },
  "2026-W51": { f: "Wie viele Menschen waren mit Paulus auf dem Schiff, das vor Malta Schiffbruch erlitt?", e: "Personen" },
  "2026-W52": { f: "Wie weit ist es von Nazareth nach Bethlehem – den Weg gingen Josef und Maria? (Luftlinie)", e: "km" },
  "2026-W53": { f: "In wie vielen Tagen wurde die Mauer Jerusalems unter Nehemia fertig gebaut?", e: "Tage" },
  "2027-W01": { f: "Wie weit ist Rom von Jerusalem entfernt? Paulus kam als Gefangener nach Rom. (Luftlinie)", e: "km" },
  "2027-W02": { f: "Wie viele Lieder dichtete König Salomo?", e: "Lieder" },
  "2027-W03": { f: "Wie viele große Fische zogen die Jünger nach der Auferstehung ans Ufer?", e: "Fische" },
  "2027-W04": { f: "Über wie viele Provinzen herrschte König Ahasveros zur Zeit von Ester?", e: "Provinzen" }
};
/* 10.209: „Schätzglas“ statt Zielscheibe (MiDo 27.12.2026) – Glas mit Kugeln auf violettem Emaille-Medaillon, überall dasselbe Symbol */
const SZ_KUGELN = [[13.5, 33, "#ff7a6b"], [20.5, 34, "#ffd257"], [27.5, 33.5, "#5fdcab"], [33, 30.5, "#6cb8ff"], [16.5, 27, "#6cb8ff"], [23.6, 27.4, "#ff9fcb"], [30, 24.6, "#ffd257"], [13.8, 21.4, "#ffd257"], [20.2, 20.8, "#5fdcab"], [26.4, 20.6, "#ff7a6b"]]
  .map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3.7" fill="${c}" stroke="#14204a"/><circle cx="${x - 1.1}" cy="${y - 1.2}" r="1" fill="#fff" opacity=".85"/>`).join("");
const SZ_SYM = (g = 54) => `<svg class="sz-sym" viewBox="0 0 64 64" width="${g}" height="${g}" aria-hidden="true"><defs><linearGradient id="szR${g}" x1="0" y1="0" x2="1" y2="1"><stop offset=".12" stop-color="#fff3c4"/><stop offset=".48" stop-color="#f2c14e"/><stop offset=".9" stop-color="#9a6a1c"/></linearGradient><radialGradient id="szE${g}" cx=".38" cy=".28" r=".95"><stop offset="0" stop-color="#7a6be0"/><stop offset="1" stop-color="#2a1c6e"/></radialGradient></defs><circle cx="32" cy="32" r="32" fill="url(#szR${g})"/><circle cx="32" cy="32" r="28" fill="url(#szE${g})"/><path d="M11 25C13 15 23 9 34 12" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".45"/><g transform="translate(8 8.500) scale(1.043)" stroke-linejoin="round" stroke-linecap="round"><path d="M12 11h22c-.6 2.600 3 4 3 8v15c0 3-2 5-5 5H14c-3 0-5-2-5-5V19c0-4 3.600-5.400 3-8z" fill="#dff1ff" fill-opacity=".34" stroke="#14204a" stroke-width="1.5"/>${SZ_KUGELN}<rect x="10.5" y="5.5" width="25" height="6" rx="2.5" fill="url(#szR${g})" stroke="#14204a" stroke-width="1.5"/><path d="M12.6 17v9" stroke="#fff" stroke-width="1.8" opacity=".75"/></g></svg>`;
const szZahl = n => (n == null || !Number.isFinite(+n) ? "–" : Math.round(+n).toLocaleString("de-DE"));
const szIni = n => String(n || "?").replace(/[^\p{L}\p{N}\s]/gu, "").trim().split(/\s+/).map(w => Array.from(w)[0] || "").join("").slice(0, 2).toUpperCase() || "?";  /* 10.117: Emojis im Namen nicht als halbes Zeichen („�“) */
const SZ_FARBEN = ["#7a5cc8", "#3c8ac8", "#c85c7a", "#4ab08a", "#c8a24a", "#4ab0c8", "#8a7ac8", "#c87a4a", "#5c8ac8", "#a85cc8"];
const szFarbe = id => SZ_FARBEN[Math.abs(typeof hash === "function" ? hash(String(id)) : String(id).length) % SZ_FARBEN.length];
const SZ_TAGE = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
function szZeitText(ms0) { try { const d = BQ_UHR.wand(ms0); return `${SZ_TAGE[d.getDay()]} ${d.getDate()}.${d.getMonth() + 1}., ${d.getHours()}${d.getMinutes() ? ":" + String(d.getMinutes()).padStart(2, "0") : ""} Uhr`; } catch (e) { return ""; } }
/* Resttage bis zum Ende der Frage, der heutige Tag zählt mit (wie bibWocheTage) */
const szResttage = ende => { try { const d = new Date(ende).toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" }).split("-"); return Math.max(1, Math.round(Date.UTC(d[0], d[1] - 1, d[2]) / 864e5) - edTag() + 1); } catch (e) { return Math.max(1, Math.ceil((ende - Date.now()) / 864e5)); } };
function szRestText(ende) { const t = ende - Date.now(); if (t <= 0) return "beendet"; const h = t / 36e5; return h >= 24 ? `noch ${szResttage(ende)} Tage` : h >= 1 ? `noch ${Math.floor(h)} Std.` : `noch ${Math.max(1, Math.ceil(t / 60000))} Min.`; }
/* deutsche Uhrzeit → UTC-Millisekunden (Winter-/Sommerzeit über Intl) */
function szBerlin(y, mo, d, h) {
  const g = Date.UTC(y, mo - 1, d, h, 0, 0);
  const t = +new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", hour: "numeric", hourCycle: "h23" }).formatToParts(new Date(g)).find(x => x.type === "hour").value;
  let off = (t - h); if (off < -12) off += 24; if (off > 12) off -= 24; return g - off * 36e5;
}
/* Start (Mo 7 Uhr) und Ende (So 20 Uhr) einer Kalenderwoche „2026-W50“ */
function szWocheZeiten(wk) {
  const m = /^(\d{4})-W(\d{2})$/.exec(wk); if (!m) return null;
  const y = +m[1], w = +m[2], j4 = new Date(Date.UTC(y, 0, 4)), mo = new Date(j4.getTime() - ((j4.getUTCDay() + 6) % 7) * 864e5 + (w - 1) * 7 * 864e5), so = new Date(mo.getTime() + 6 * 864e5);
  return { start: szBerlin(mo.getUTCFullYear(), mo.getUTCMonth() + 1, mo.getUTCDate(), 7), ende: szBerlin(so.getUTCFullYear(), so.getUTCMonth() + 1, so.getUTCDate(), 20) };
}
/* dieselbe Wertung wie im Sammel-Job (job/sammeln.mjs) */
function szWertung(f, a, liste) {
  const A = Math.round(+a.a || 0);
  const l = (liste || []).filter(x => x && typeof x.pid === "string" && Number.isFinite(+x.w))
    .map(x => ({ pid: x.pid, name: String(x.name || "?").slice(0, 20), w: Math.round(+x.w), z: +x.z || 0 })).map(x => ({ ...x, d: Math.abs(x.w - A) }))
    .sort((p, q) => p.d - q.d || p.z - q.z);
  let pl = 0, vor = -1; l.forEach(x => { if (x.d !== vor) { pl++; vor = x.d; } x.pl = pl; });
  const ws = l.map(x => x.w).sort((p, q) => p - q), n = ws.length;
  const med = n ? (n % 2 ? ws[(n - 1) / 2] : Math.round((ws[n / 2 - 1] + ws[n / 2]) / 2)) : null;
  return { f: f.f || "", e: f.e || "", t: !!f.t, a: A, s: a.s || "", i: a.i || "", n, med, l: JSON.stringify(l.map(x => [x.pid, x.name, x.w, x.d, x.pl])) };
}

/* ---------- Zustand: aktuelle Frage, eigene Schätzung, Anzahl, Ergebnis (sparsam zwischengespeichert) ---------- */
const SZ_LS = "bq-sz";
function szLs(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(SZ_LS + k) || "null"); localStorage.setItem(SZ_LS + k, JSON.stringify(v)); } catch (e) { return null; } }
function szS() { if (!S.sz || typeof S.sz !== "object") S.sz = {}; return S.sz; }  /* S.sz = { wk: Schätzung } */
let szLaedt = null;
const SZ_VOR_TAGE = 9;  /* 10.116: so lange bleibt die Auflösung der Vorwoche erreichbar (Ende So 20 Uhr + ganze neue Woche) */
async function szListeHolen(frisch) {
  const c = szLs("-liste"); if (!frisch && c && Date.now() - c.t < (c.l && c.l.length ? 20 : 2) * 60000) return c.l;  /* 10.247: eine leere Liste nur 2 Minuten merken */
  const L = window.LB; if (!L || !L.ok || !L.szListe) return c ? c.l : [];
  if (szLaedt) return szLaedt;
  szLaedt = L.szListe(Date.now() - SZ_VOR_TAGE * 864e5).then(l => { szLs("-liste", { t: Date.now(), l }); return l; }).catch(() => (c ? c.l : [])).finally(() => { szLaedt = null; });
  return szLaedt;
}
/* aktuelle Frage (läuft) bzw. zuletzt beendete – Testfragen nur in der Beta */
function szWahl(l) {
  const j = Date.now(), ok = (l || []).filter(f => f && (!f.t || szTestErlaubt()) && (f.t || f.start >= SZ_START || szTestErlaubt()));
  const lauf = ok.filter(f => f.start <= j && j < f.ende).sort((a, b) => a.ende - b.ende)[0];
  const fertig = ok.filter(f => f.ende <= j).sort((a, b) => b.ende - a.ende)[0];
  /* 10.116: läuft schon die neue Frage, bleibt die zuletzt beendete als „vor“ erreichbar (Testfragen nur, wenn die laufende auch eine ist) */
  if (lauf) { const v = ok.filter(f => f.ende <= j && j - f.ende < SZ_VOR_TAGE * 864e5 && !!f.t === !!lauf.t).sort((a, b) => b.ende - a.ende)[0]; return { f: lauf, lauf: true, vor: v || null }; }
  return fertig ? { f: fertig, lauf: false } : null;
}
async function szAnzahlHolen(wk, frisch) {
  const c = szLs("-n-" + wk); if (!frisch && c && Date.now() - c.t < 10 * 60000) return c.n;
  try { const n = await window.LB.szAnzahl(wk); szLs("-n-" + wk, { t: Date.now(), n }); return n; } catch (e) { return c ? c.n : null; }
}
async function szMeineHolen(wk) {
  const s = szS(); if (s[wk] != null) return s[wk];
  const gefragt = szLs("-m-" + wk + "-" + S.pid); if (gefragt) return null;
  try { const w = await window.LB.szMeine(wk, S.pid); szLs("-m-" + wk + "-" + S.pid, 1); if (w != null) { s[wk] = w; save(); } return w; } catch (e) { return null; }
}
async function szErgebnisHolen(wk) {
  const c = szLs("-e-" + wk); if (c && c.e) return c.e;
  if (c && Date.now() - c.t < 5 * 60000) return null;
  try { const e = await window.LB.szErgebnis(wk); szLs("-e-" + wk, { t: Date.now(), e }); return e; } catch (e) { return null; }
}
const szListe = e => { try { return JSON.parse(e.l || "[]").map(([pid, name, w, d, pl]) => ({ pid, name, w, d, pl })); } catch (x) { return []; } };

/* ---------- Preise ---------- */
function szLohnPruefen(wk, e) {
  if (!e || e.t || !S.pid || gesperrt) return;
  if (!Array.isArray(S.szLohn)) S.szLohn = [];
  if (S.szLohn.includes(wk)) return;
  const ich = szListe(e).find(x => x.pid === S.pid); if (!ich) { S.szLohn = [...S.szLohn, wk].slice(-60); save(); return; }
  S.szLohn = [...S.szLohn, wk].slice(-60);
  const teile = [];
  if (ich.pl <= 3) {
    S.szPreise = [...new Set([...(S.szPreise || []), wk + ":" + ich.pl])].slice(-60);
    addTal(SZ_TALENTE[ich.pl]); teile.push(["Gold", "Silber", "Bronze"][ich.pl - 1] + "krug", SZ_TALENTE[ich.pl] + " Talente");
    if (ich.pl === 1) { const fr = szLs("-liste"), f = fr && (fr.l || []).find(x => x.wk === wk); S.szTitelBis = Math.max(+S.szTitelBis || 0, ((f && f.ende) || Date.now()) + 7 * 864e5); teile.push("Titel „Schätzmeister“"); }
  }
  let m = mannaPlus(SZ_MANNA_DABEI); if (e.a > 0 && ich.d <= e.a * SZ_NAH) m += mannaPlus(SZ_MANNA_NAH);
  if (m) teile.push(m + " Manna");
  save(); renderHud(); try { if (typeof smHud === "function") smHud(0); lbSync(); } catch (x) {}
  const titel = ich.pl === 1 ? "Platz 1 – Schätzmeister!" : ich.pl <= 3 ? `Platz ${ich.pl}!` : "Danke fürs Mitschätzen!";
  setTimeout(() => {
    if (ich.pl <= 3) { try { SFX.badge(); rain(ich.pl === 1 ? 90 : 40); } catch (x) {} }
    toast(`${SZ_SYM(34)}<div><b>${titel}</b><div class="small muted">${teile.join(" · ") || "Schätzfrage der Woche"}</div></div>`);
  }, 600);
}
function szTitelPruefen() {
  if (S.title === "schaetzmeister" && Date.now() >= (+S.szTitelBis || 0)) { S.title = "none"; save(); try { renderHud(); lbSync(true); } catch (e) {} }
}
const szTitelFrei = () => Date.now() < (+S.szTitelBis || 0);
if (typeof TITEL !== "undefined" && !TITEL.some(t => t.id === "schaetzmeister"))
  TITEL.push({ id: "schaetzmeister", name: "Schätzmeister", price: -1, need: "sz-meister", bezug: "Wer einen Turm bauen will, setzt sich zuerst hin und überschlägt die Kosten (Lukas 14,28 sinngemäß). Platz 1 der Schätzfrage der Woche – gilt eine Woche." });

/* ---------- 10.206: Karte „Events“ auf der Startseite (davor: Medaillon-Reihe in der Kopfzeile, 10.53–10.114) ----------
   Feste (Advent, Ostern …), Wochenspiele (Schätzfrage, Biblionär der Woche) und Sonderthemen (Bibeljahr). Nur was laut Termin gerade läuft.
   Bis zu 4 Einträge zu zweit nebeneinander, bei ungerader Zahl der erste über die ganze Breite.
   Reihenfolge: Offenes zuerst, dann nach ord, Erledigtes (grüner Haken) am Ende. */
const evReihe = () => screen.querySelector(".evk .ev-reihe");
function evFertig(ende) {
  const r = evReihe(); if (!r || current !== "home") return;
  if (ende === true) r.querySelectorAll("[data-alt]").forEach(x => x.remove());  /* 10.114: gemerkte Einträge, die es heute nicht mehr gibt */
  const w = x => x.classList.contains("grau") ? 1 : 0;
  [...r.children].sort((a, c) => (w(a) - w(c)) || (+a.dataset.ord - +c.dataset.ord)).forEach((x, i) => { if (r.children[i] !== x) r.insertBefore(x, r.children[i]); });
  evZaehlen(r); evStandMerken(r);
}
/* o = { ord, farbe, sym, titel, sub, oben: kleine Zeile über dem Titel, grau: erledigt, neu, klick } */
function evSetzen(id, o) {
  const r = evReihe(); if (current !== "home" || !r) return;
  let b = r.querySelector(`[data-ev="${id}"]`);
  const sub = o.grau ? (o.sub || "").replace(/ ✓$/, "") : o.sub || ""; /* den Haken zeigt schon die Ecke */
  if (!b) { b = document.createElement("button"); b.dataset.ev = id; r.appendChild(b); }
  delete b.dataset.alt;  /* 10.114: Platzhalter aus dem gemerkten Stand ist jetzt aktuell */
  b.className = "ev-m" + (o.grau ? " grau" : ""); b.style.setProperty("--c", o.farbe || "#f2c14e"); b.dataset.ord = o.ord || 9;
  b.innerHTML = `<span class="ev-ring"><span class="ev-in">${o.sym}</span></span><span class="ev-tx">${o.oben ? `<em>${esc(o.oben)}</em>` : o.neu && !o.grau ? `<em class="ev-neu">NEU</em>` : ""}<b${o.titel.length > 10 && !o.oben ? ' class="lg"' : ""}>${esc(o.titel)}</b><small>${esc(sub)}</small></span>${o.grau ? `<i class="ev-ok" aria-hidden="true">✓</i>` : ""}`;
  b.setAttribute("aria-label", `${o.oben ? o.oben + " " : ""}${o.titel}: ${sub}${o.grau ? ", erledigt" : ""}`);
  b.onclick = () => { SFX.tap(); o.klick(); };
  if (!r.querySelector("[data-alt]")) evFertig(); else evZaehlen(r);
}
/* 10.206 (MiDo): Schätzfrage und Biblionär heißen sichtbar „Wochenaufgabe“ und zeigen beide die Resttage, auch wenn man schon fertig ist.
   Gezählt wird bei beiden gleich: der heutige Tag zählt mit, am Sonntag „letzter Tag“. */
const EV_WOCHE = "Wochenaufgabe";
const evRest = n => n <= 1 ? "letzter Tag" : `noch ${n} Tage`;
function bibEv() {
  if (!S.lbName || S.offlineOnly || current !== "home" || typeof bibWocheGespielt !== "function") return;
  const pause = typeof bwPause === "function" && bwPause(), neuAufl = pause && bibAufloesungFaellig();
  const fertig = !neuAufl && (pause || bibWocheGespielt()), n = bibWocheTage();
  /* 10.54: offen → direkt zur Wochenrunde; Sonntag 20 Uhr bis Montag 7 Uhr: Auflösung (Animation) bzw. die Sieger */
  evSetzen("bib", { ord: 3, farbe: "#66e0d0", sym: `<img src="icons/biblionaer-logo.webp" alt="" width="48" height="46">`, titel: "Biblionär", oben: EV_WOCHE,
    sub: neuAufl ? "Auflösung!" : pause ? "Sieger ansehen" : evRest(n), grau: fertig,
    klick: () => neuAufl ? bibAufloesungPruefen(true).catch(() => {}) : (typeof bibWocheStarten === "function" ? bibWocheStarten() : go("bib")) });
}

/* ---------- Startseite: Kachel ---------- */
async function szKachel() {
  if (!szFrei() || !S.lbName || S.offlineOnly || current !== "home") return;
  const w = szWahl(await szListeHolen()); if (!w || current !== "home") return;
  const f = w.f, meine = await szMeineHolen(f.wk);
  let e = null; if (!w.lauf) { e = await szErgebnisHolen(f.wk); if (e) szLohnPruefen(f.wk, e); }
  if (!w.lauf && Date.now() - f.ende > 3 * 864e5) return;  /* alte Auflösung nur 3 Tage zeigen */
  const n = w.lauf ? await szAnzahlHolen(f.wk) : null;
  if (current !== "home") return;
  /* 10.116: Auflösung der Vorwoche – Preise auch dann vergeben, wenn die neue Frage schon läuft, und „!“ zeigen, solange sie ungesehen ist */
  let vorNeu = false;
  if (w.lauf && w.vor) { const ev = await szErgebnisHolen(w.vor.wk); if (ev) { szLohnPruefen(w.vor.wk, ev); vorNeu = !(S.szGesehen || []).includes(w.vor.wk); } }
  if (current !== "home") return;
  const ich = e ? szListe(e).find(x => x.pid === S.pid) : null, neu = Date.now() < SZ_NEU_BIS;
  /* 10.53: als Medaillon */
  { const verpasst = w.lauf && meine == null && szVerpasst(f.wk), offen = w.lauf && meine == null && !verpasst, wartet = w.lauf ? offen || vorNeu : !!(e && !(S.szGesehen || []).includes(f.wk));
    evSetzen("sz", { ord: 2, farbe: "#ff9f5a", sym: SZ_SYM(46), titel: "Schätzfrage",
      oben: EV_WOCHE, sub: vorNeu && !offen ? "Auflösung!" : w.lauf ? evRest(szResttage(f.ende)) : e ? (wartet ? "Auflösung!" : ich ? `Platz ${ich.pl}` : "Ergebnis ansehen") : "wird ausgewertet",
      grau: !wartet, neu, klick: () => go("schaetz") });
  }
}

/* ---------- Ansicht „schaetz“: schätzen · warten · Auflösung ---------- */
VIEWS.schaetz = () => {
  if (!szFrei()) { go("home"); return; }
  screen.innerHTML = `${backBtn("home", "Start")}<div class="sz-seite"><div class="sz-kopf">${SZ_SYM(52)}<div><h1 class="sz-h">Schätzfrage der Woche</h1><div class="sz-sub" id="szSub">wird geladen …</div></div></div><div id="szInhalt"><div class="card small muted">Einen Moment …</div></div></div>`;
  wireGo();
  szSeiteFuellen().catch(() => { const x = $("szInhalt"); if (x) x.innerHTML = `<div class="card small muted">Die Schätzfrage konnte nicht geladen werden – bitte kurz mit dem Internet verbinden.</div>`; });
};
async function szSeiteFuellen() {
  if (!S.lbName || S.offlineOnly) { $("szInhalt").innerHTML = `<div class="card small muted">Mitschätzen geht nur mit Eintrag in der Rangliste.</div>`; $("szSub").textContent = ""; return; }
  const w = szWahl(await szListeHolen(true)); if (current !== "schaetz") return;
  if (!w) { $("szSub").textContent = "Jeden Montag ab 7 Uhr eine neue Frage"; $("szInhalt").innerHTML = `<div class="card sz-leer">${SZ_SYM(64)}<p>Gerade läuft keine Schätzfrage.<br>Die nächste kommt am <b>Montag um 7 Uhr</b>.</p></div>`; return; }
  const f = w.f, kw = f.t ? "Testfrage" : "KW " + (+f.wk.slice(6) || "");
  if (w.lauf) {
    $("szSub").textContent = `${kw} · Auflösung ${szZeitText(f.ende)}`;
    const meine = await szMeineHolen(f.wk), n = await szAnzahlHolen(f.wk, true); if (current !== "schaetz") return;
    const uhr = szLaufZeigen(f, meine, n);
    if (w.vor && !uhr) szVorwocheZeigen(w.vor).catch(() => {});
    return;
  }
  $("szSub").textContent = `${kw} · aufgelöst ${szZeitText(f.ende)}`;
  const e = await szErgebnisHolen(f.wk); if (current !== "schaetz") return;
  if (!e) { $("szInhalt").innerHTML = `<div class="card sz-leer">${SZ_SYM(64)}<p>Die Schätzungen werden gerade ausgewertet.<br><span class="small muted">Spätestens in einer halben Stunde ist die Auflösung da.</span></p></div>`; return; }
  const ersteMal = !(S.szGesehen || []).includes(f.wk);
  if (ersteMal) { S.szGesehen = [...(S.szGesehen || []), f.wk].slice(-30); save(); rvSchaetz(f, e, () => szLohnPruefen(f.wk, e)); }
  else szLohnPruefen(f.wk, e);
  $("szSub").textContent = `${kw} · aufgelöst ${szZeitText(f.ende)} · ${e.n} ${e.n === 1 ? "Schätzung" : "Schätzungen"}`;
  $("szInhalt").innerHTML = szAufloesungHtml(e);
}
/* laufende Frage: richtige Stufe zeigen; true = die 20-Sekunden-Uhr läuft gerade (dann nichts ablenkendes darunter) */
function szLaufZeigen(f, meine, n) {
  if (meine != null) { szWartenZeigen(f, meine, n); return false; }
  const off = szOffen(f.wk); if (off) { szNachsendenZeigen(f, off, n); return false; }
  const st = szVersuch(f.wk);
  if (st && Date.now() > st + SZ_SEK * 1000 + SZ_GNADE) { const o = szEntwurfNehmen(f); if (o) { szNachsendenZeigen(f, o, n); szAbgeben(f, o.v); return true; } szUngueltigZeigen(f, n); return false; }
  if (st) { szFrageZeigen(f, n, st); return true; }
  szBereitZeigen(f, n); return false;
}
/* 10.116: Auflösung der Vorwoche unter der neuen Frage (aufklappbar); beim ersten Mal mit Animation und Preisen */
async function szVorwocheZeigen(vf) {
  const e = await szErgebnisHolen(vf.wk), box = $("szInhalt");
  if (current !== "schaetz" || !box || $("szLauf") || box.querySelector(".sz-vw")) return;
  const kw = vf.t ? "Testfrage" : "KW " + (+String(vf.wk).slice(6) || ""), ersteMal = !!e && !(S.szGesehen || []).includes(vf.wk);
  const ich = e ? szListe(e).find(x => x.pid === S.pid) : null;
  const unter = !e ? "" : ich ? `Du: Platz ${ich.pl}${ich.pl <= 3 ? " " + ["🥇", "🥈", "🥉"][ich.pl - 1] : ""} · ${szZahl(ich.w)} geschätzt` : `${e.n} ${e.n === 1 ? "Schätzung" : "Schätzungen"} · du warst nicht dabei`;
  box.insertAdjacentHTML("beforeend", `<div class="sz-vw"><div class="sz-lt">Letzte Woche · ${kw}</div>${e
    ? `<details class="sz-vw-k"${ersteMal ? " open" : ""}><summary><span class="sz-vw-ic">🏆</span><span class="sz-vw-t"><small>${esc(e.f)}</small><b>Antwort: ${szZahl(e.a)} ${esc(e.e)}</b><small>${unter}</small></span><span class="sz-vw-pf" aria-hidden="true">›</span></summary><div class="sz-vw-in">${szAufloesungHtml(e)}</div></details>`
    : `<div class="card small muted">Die Auflösung von ${kw} wird gerade ausgewertet – spätestens in einer halben Stunde ist sie da.</div>`}</div>`);
  if (!e) return;
  if (ersteMal && !document.querySelector(".modal, .sm-ov, .rv-ov")) { S.szGesehen = [...(S.szGesehen || []), vf.wk].slice(-30); save(); rvSchaetz(vf, e, () => szLohnPruefen(vf.wk, e)); }
  else szLohnPruefen(vf.wk, e);
}
/* ---------- 10.106: 20-Sekunden-Uhr (Michaels Vorgabe 7.12.2026) ----------
   „Frage aufdecken“ startet die Uhr (S.szV[wk] = Startzeit, wird sofort in den Spielstand geschrieben). In 20 Sekunden muss die Zahl
   abgegeben sein – sonst ist die Runde ungültig, es wird nichts abgegeben, kein zweiter Versuch in dieser Woche.
   Wer rechtzeitig auf „Abgeben“ tippt, aber kein Netz hat, behält die Zahl (S.szOffen) und kann sie ohne Uhr nachsenden. */
const SZ_SEK = 20, SZ_GNADE = 400;
let szUhrT = null;
const szUhrStopp = () => { if (szUhrT) { clearInterval(szUhrT); szUhrT = null; } };
function szVersuch(wk) { return +((S.szV || {})[wk]) || 0; }
function szVerpasst(wk) { const st = szVersuch(wk); return !!st && !szOffen(wk) && !szEntwurf(wk) && (szS()[wk] == null) && Date.now() > st + SZ_SEK * 1000 + SZ_GNADE; }
function szOffen(wk) { return S.szOffen && S.szOffen.wk === wk ? S.szOffen : null; }
/* 10.107: eingetippte Zahl (Entwurf) zählt auch ohne „Abgeben“ – gilt, wenn sie innerhalb der 20 Sekunden getippt wurde */
function szEntwurf(wk) { const e = S.szEntwurf, st = szVersuch(wk); return e && e.wk === wk && Number.isFinite(+e.v) && st && +e.z <= st + SZ_SEK * 1000 + SZ_GNADE ? e : null; }
function szEntwurfNehmen(f) { const e = szEntwurf(f.wk); if (!e) return null; S.szOffen = { wk: f.wk, v: +e.v, z: +e.z, auto: true }; S.szEntwurf = null; save(); return S.szOffen; }
async function szAbgeben(f, v) {
  const L = window.LB; if (!L || !L.ok || !L.szAbgeben || gesperrt) { if (current === "schaetz") szSeiteFuellen().catch(() => {}); return; }
  if (Date.now() >= f.ende) { S.szOffen = null; save(); toast(`<div>Die Schätzfrage ist schon beendet.</div>`); go("schaetz"); return; }
  try { await L.szAbgeben(f.wk, S.pid, S.lbName, v); }
  catch (e) {
    if (e && e.code === "permission-denied") { const m = await L.szMeine(f.wk, S.pid).catch(() => null); if (m != null) { szS()[f.wk] = m; S.szOffen = null; save(); go("schaetz"); return; } }
    toast(`${svg("nein")}<div><b>Senden hat nicht geklappt.</b><div class="small muted">${Date.now() >= f.ende ? "Die Zeit ist abgelaufen." : "Deine Zahl ist gemerkt – bitte gleich noch einmal senden."}</div></div>`);
    if (current === "schaetz") szSeiteFuellen().catch(() => {}); return;
  }
  szS()[f.wk] = v; S.szZ = Object.assign({}, S.szZ || {}, { [f.wk]: (S.szOffen && S.szOffen.z) || Date.now() });
  const ks = Object.keys(S.szZ).sort(); if (ks.length > 30) ks.slice(0, ks.length - 30).forEach(k => delete S.szZ[k]);
  S.szOffen = null; save(); szLs("-n-" + f.wk, null);
  try { SFX.coin(); rain(40); } catch (e) {}
  toast(`${SZ_SYM(34)}<div><b>Schätzung abgegeben!</b><div class="small muted">${szZahl(v)} ${esc(f.e)} · Auflösung ${szZeitText(f.ende)}</div></div>`);
  go("schaetz");
}
const szWer = (n, f) => `<p class="sz-wer">👥 ${n != null ? `${n} ${n === 1 ? "hat" : "haben"} schon geschätzt` : "Die anderen schätzen noch"} – was, bleibt bis zur Auflösung ${f.t ? "" : "am Sonntag "}geheim.</p>`;

/* Schritt 1: Bereit? – Frage noch verdeckt */
function szBereitZeigen(f, n) {
  szUhrStopp();
  $("szInhalt").innerHTML = `<div class="card sz-bereit">
      <div class="sz-b-uhr" aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" class="bg"/><circle cx="50" cy="50" r="44" class="fg"/></svg><b>${SZ_SEK}</b><small>Sek.</small></div>
      <h2>Bereit für die Frage?</h2>
      <div class="sz-regeln">
        <div style="--c:#ff9f5a"><span>⏱</span><p><b>${SZ_SEK} Sekunden</b> für deine Zahl – die Uhr startet, sobald die Frage aufgedeckt ist.</p></div>
        <div style="--c:#7fc8ff"><span>1×</span><p><b>Ein Versuch</b> pro Woche. Deine Zahl kannst du danach nicht mehr ändern.</p></div>
        <div style="--c:#ff6b7a"><span>✕</span><p><b>Eingetippt zählt!</b> Auch ohne „Abgeben“ gilt deine Zahl, wenn die Zeit um ist. Ohne Zahl ist die Runde ungültig.</p></div>
      </div>
      <button class="btn primary sz-los sz-aufdecken" id="szAuf">Frage aufdecken · Uhr startet</button>
    </div>${szWer(n, f)}`;
  $("szAuf").onclick = () => {
    if (szVersuch(f.wk)) { szSeiteFuellen().catch(() => {}); return; }
    try { SFX.tap(); } catch (e) {}
    const st = Date.now(); S.szV = Object.assign({}, S.szV || {}, { [f.wk]: st });
    const ks = Object.keys(S.szV).sort(); if (ks.length > 30) ks.slice(0, ks.length - 30).forEach(k => delete S.szV[k]);
    save(); try { cloudSync(true); } catch (e) {}
    szFrageZeigen(f, n, st);
  };
}
/* Schritt 2: Frage mit laufender Uhr */
function szFrageZeigen(f, n, st) {
  szUhrStopp();
  const bis = st + SZ_SEK * 1000;
  $("szInhalt").innerHTML = `<div class="card sz-karte sz-lauf" id="szLauf">
      <div class="sz-tz"><span class="sz-tz-p" id="szTzP">⏱ <b id="szSek">${SZ_SEK}</b> Sek.</span><span class="sz-tz-bar"><i id="szTzBar"></i></span></div>
      <div class="sz-frage">${esc(f.f)}</div><span class="sz-einh">in ${esc(f.e)}</span>
      <label class="sz-feld"><input id="szWert" inputmode="numeric" autocomplete="off" placeholder="0" aria-label="Deine Schätzung in ${esc(f.e)}"><i>${esc(f.e)}</i></label>
      <button class="btn primary sz-los" id="szLos" disabled>Schätzung abgeben</button><p class="sz-hinw">Bei Zeitablauf zählt die eingetippte Zahl automatisch.</p></div>`;
  const inp = $("szWert"), los = $("szLos"), karte = $("szLauf");
  const lesen = () => { const z = String(inp.value).replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 10); return z ? Math.min(1e9, +z) : null; };
  inp.oninput = () => { const v = lesen(); inp.value = v == null ? "" : szZahl(v); los.disabled = v == null;
    if (!fertig && Date.now() <= bis + SZ_GNADE) { S.szEntwurf = v == null ? null : { wk: f.wk, v, z: Date.now() }; save(); } };
  inp.onkeydown = ev => { if (ev.key === "Enter" && !los.disabled) los.click(); };
  let fertig = false, zuletzt = -1;
  const alt = szEntwurf(f.wk); if (alt) { inp.value = szZahl(alt.v); los.disabled = false; }
  const ablauf = () => {
    if (fertig) return; fertig = true; szUhrStopp(); try { inp.blur(); } catch (e) {}
    const o = szEntwurfNehmen(f);
    if (o) { inp.disabled = true; los.disabled = true; los.textContent = "Zeit um – deine Zahl wird gesendet …"; szAbgeben(f, o.v); return; }
    try { SFX.wrong(); } catch (e) {}
    szUngueltigZeigen(f, n, true);
  };
  los.onclick = () => {
    const v = lesen(); if (v == null || fertig) return;
    if (Date.now() > bis + SZ_GNADE) { ablauf(); return; }
    fertig = true; szUhrStopp(); los.disabled = true; los.textContent = "Wird gesendet …"; inp.disabled = true;
    S.szOffen = { wk: f.wk, v, z: Date.now() }; S.szEntwurf = null; save();
    szAbgeben(f, v);
  };
  const tick = () => {
    if (fertig) return;
    if (current !== "schaetz" || !document.body.contains(karte)) { szUhrStopp(); return; }
    const rest = bis - Date.now(), sek = Math.max(0, Math.ceil(rest / 1000)), anteil = Math.max(0, Math.min(1, rest / (SZ_SEK * 1000)));
    $("szSek").textContent = sek; $("szTzBar").style.width = (anteil * 100).toFixed(1) + "%";
    karte.classList.toggle("knapp", sek <= 10 && sek > 5); karte.classList.toggle("eng", sek <= 5);
    if (sek !== zuletzt) { if (sek <= 5 && sek > 0 && zuletzt !== -1) { try { SFX.tick(); } catch (e) {} } zuletzt = sek; }
    if (rest <= 0) setTimeout(() => { if (!fertig && Date.now() > bis + SZ_GNADE) ablauf(); }, SZ_GNADE + 20);
  };
  tick(); szUhrT = setInterval(tick, 100);
  setTimeout(() => { try { inp.focus(); } catch (e) {} }, 60);
}
/* Rechtzeitig getippt, aber nicht angekommen → ohne Uhr nachsenden */
function szNachsendenZeigen(f, off, n) {
  szUhrStopp();
  $("szInhalt").innerHTML = `<div class="card sz-karte"><div class="sz-frage">${esc(f.f)}</div>
      <div class="sz-deine"><small>Deine Schätzung (rechtzeitig getippt${off.auto ? " · zählt automatisch" : ""})</small><b>${szZahl(off.v)}</b><i>${esc(f.e)}</i></div>
      <button class="btn primary sz-los" id="szNach">Jetzt senden</button><p class="sz-hinw">Sie ist noch nicht angekommen – bitte mit dem Internet verbinden.</p></div>${szWer(n, f)}`;
  $("szNach").onclick = () => { const b = $("szNach"); b.disabled = true; b.textContent = "Wird gesendet …"; szAbgeben(f, off.v); };
}
/* Uhr abgelaufen → Runde ungültig */
function szUngueltigZeigen(f, n, eben) {
  szUhrStopp();
  $("szInhalt").innerHTML = `<div class="sz-band aus${eben ? " frisch" : ""}"><span class="sz-band-ic">⏱</span><div><b>Zeit abgelaufen</b><small>Runde ungültig – diese Woche keine Schätzung</small></div></div>
    <div class="card sz-karte sz-ung"><div class="sz-frage">${esc(f.f)}</div><p class="sz-hinw">Es wurde keine Zahl eingetippt. Ein neuer Versuch ist erst mit der nächsten Frage möglich.</p></div>
    ${szUhrKarte(f, "Die Auflösung kannst du trotzdem ansehen")}${szWer(n, f)}`;
  szCountdownStarten(f);
}
/* Schätzung abgegeben → klare Statusseite mit Countdown zur Auflösung */
function szWartenZeigen(f, meine, n) {
  szUhrStopp();
  const z = (S.szZ || {})[f.wk];
  $("szInhalt").innerHTML = `<div class="sz-band ja"><span class="sz-band-ic">✓</span><div><b>Du hast schon geschätzt</b><small>Diese Woche bist du dabei – viel Glück!</small></div></div>
    <div class="card sz-karte sz-warten"><div class="sz-frage">${esc(f.f)}</div>
      <div class="sz-deine"><small>Deine Schätzung</small><b>${szZahl(meine)}</b><i>${esc(f.e)}</i></div>
      <p class="sz-hinw">🔒 Festgelegt${z ? " · abgegeben " + szZeitText(z) : ""}</p></div>
    ${szUhrKarte(f, "Dann siehst du Antwort, Podest und alle Schätzungen")}
    <div class="sz-weg"><span class="ok">✓<small>Geschätzt</small></span><i></i><span class="jetzt">⏳<small>Warten</small></span><i></i><span>🏆<small>Auflösung</small></span>${f.t ? "" : `<i></i><span>📅<small>Neue Frage Mo</small></span>`}</div>
    ${szWer(n, f)}`;
  szCountdownStarten(f);
}
function szUhrKarte(f, unter) {
  return `<div class="sz-auf"><div class="sz-auf-k"><span class="sz-auf-ic">🏆</span><div><small>Auflösung</small><b>${szZeitText(f.ende)}</b></div></div>
    <div class="sz-cd" id="szCd" role="timer" aria-live="off"></div>
    <div class="sz-wb"><i id="szWb"></i></div><div class="sz-wb-l"><span>${f.t ? "Start" : "Mo 7 Uhr"}</span><span>${f.t ? "Ende" : "So 20 Uhr"}</span></div>
    <p class="sz-auf-u">${unter}</p></div>`;
}
function szCountdownStarten(f) {
  const z = () => {
    const el = $("szCd"); if (!el || current !== "schaetz") { szUhrStopp(); return; }
    const t = Math.max(0, f.ende - Date.now()), T = Math.floor(t / 864e5), H = Math.floor(t / 36e5) % 24, M = Math.floor(t / 6e4) % 60, Sk = Math.floor(t / 1e3) % 60;
    const teile = T > 0 ? [[T, T === 1 ? "Tag" : "Tage"], [H, "Std."], [M, "Min."]] : [[H, "Std."], [M, "Min."], [Sk, "Sek."]];
    el.innerHTML = teile.map(([v, l]) => `<span><b>${String(v).padStart(2, "0")}</b><small>${l}</small></span>`).join("");
    const g = Math.max(1, f.ende - f.start), w = $("szWb"); if (w) w.style.width = Math.max(2, Math.min(100, (Date.now() - f.start) / g * 100)).toFixed(1) + "%";
    if (t <= 0) { szUhrStopp(); setTimeout(() => { if (current === "schaetz") szSeiteFuellen().catch(() => {}); }, 1500); }
  };
  szUhrStopp(); z(); szUhrT = setInterval(z, 1000);
}
function szAufloesungHtml(e) {
  const l = szListe(e), ich = l.find(x => x.pid === S.pid), plN = p => l.filter(x => x.pl === p);
  const av = (x, gr) => `<span class="sz-av${x.pid === S.pid ? " ich" : ""}" style="--c:${szFarbe(x.pid)}${gr ? ";width:" + gr + "px;height:" + gr + "px" : ""}">${esc(szIni(x.name))}</span>`;
  const preis = p => e.t ? "Test – ohne Preise" : p === 1 ? `Goldkrug · ${SZ_TALENTE[1]} T<br>Titel „Schätzmeister“` : p === 2 ? `Silberkrug · ${SZ_TALENTE[2]} T` : `Bronzekrug · ${SZ_TALENTE[3]} T`;
  const platz = p => { const g = plN(p); if (!g.length) return `<div class="sz-p sz-p${p} leer"><div class="sz-r">${p}</div><div class="sz-w">–</div></div>`;
    /* 10.117 (Michaels Vorgabe): bei Gleichstand ALLE Namen auf dem Podest, kein „u. 3 weitere“ */
    const namen = g.map(x => `<span${x.pid === S.pid ? ' class="ich"' : ""}>${esc(x.name)}</span>`).join("");
    const werte = [...new Set(g.map(x => x.w))].map(szZahl).join(" / ");
    return `<div class="sz-p sz-p${p}"><div class="sz-avs${g.length > 3 ? " viele" : ""}">${g.map(x => av(x, g.length > 3 ? 24 : g.length > 1 ? 30 : 34)).join("")}</div><div class="sz-r">${p}</div><div class="sz-n">${namen}</div>
      <div class="sz-w">${werte} · ${g.length > 1 ? "je " : ""}± ${szZahl(g[0].d)}</div><div class="sz-krug">${preis(p)}</div></div>`; };
  const dG = e.med == null ? null : Math.abs(e.med - e.a);
  const zeilen = l.map(x => { const med = x.pl <= 3 ? ["🥇", "🥈", "🥉"][x.pl - 1] : x.pl, bw = Math.max(4, 100 - (e.a ? Math.min(100, x.d / Math.max(1, e.a) * 100) : x.d ? 100 : 0));
    return `<div class="sz-li${x.pid === S.pid ? " ich" : ""}"><span class="sz-pl">${med}</span><span><b>${esc(x.name)}</b><span class="sz-bar"><i style="width:${bw}%${x.pl <= 3 ? ";background:#f2c14e" : ""}"></i></span></span><span class="sz-wt">${szZahl(x.w)}</span><span class="sz-ab">${x.d ? "± " + szZahl(x.d) : "genau!"}</span></div>`; });
  if (dG != null) { const i = l.findIndex(x => x.d > dG); const g = `<div class="sz-li sz-gem"><span class="sz-pl">◆</span><span><b>Gemeinde</b><small>Mitte aller Schätzungen</small></span><span class="sz-wt">${szZahl(e.med)}</span><span class="sz-ab">${dG ? "± " + szZahl(dG) : "genau!"}</span></div>`; zeilen.splice(i < 0 ? zeilen.length : i, 0, g); }
  const gemText = dG == null ? "" : dG === 0 ? "Die Mitte aller Schätzungen lag genau richtig!" : l.length && dG <= l[0].d ? `Die Mitte aller Schätzungen lag nur ${szZahl(dG)} ${esc(e.e)} daneben – so gut wie Platz 1!` : `Die Mitte aller Schätzungen lag ${szZahl(dG)} ${esc(e.e)} daneben.`;
  const meinGewinn = ich ? (e.t ? `Du: Platz ${ich.pl} · Testfrage ohne Preise` : `Du: Platz ${ich.pl}${ich.pl <= 3 ? " · " + ["Goldkrug", "Silberkrug", "Bronzekrug"][ich.pl - 1] + ", " + SZ_TALENTE[ich.pl] + " Talente" : ""}, +${SZ_MANNA_DABEI}${e.a > 0 && ich.d <= e.a * SZ_NAH ? "+" + SZ_MANNA_NAH : ""} Manna`) : "Du hast diesmal nicht mitgeschätzt.";
  return `<div class="sz-antw"><small>${esc(e.f)}</small><div class="sz-z">${szZahl(e.a)} <i>${esc(e.e)}</i></div>${e.s ? `<div class="sz-st">${esc(e.s)}</div>` : ""}${e.i ? `<p>${esc(e.i)}</p>` : ""}</div>
    ${l.length ? `<div class="sz-pod">${platz(2)}${platz(1)}${platz(3)}</div>` : `<div class="card small muted">Diesmal hat niemand geschätzt.</div>`}
    ${dG != null ? `<div class="sz-gemz"><span class="sz-d"></span><div><b>Gemeinde-Schätzung: ${szZahl(e.med)}</b><small>${gemText}</small></div></div>` : ""}
    <p class="sz-ich">${meinGewinn}</p>
    ${l.length ? `<div class="sz-lt">Alle Schätzungen</div><div class="sz-liste">${zeilen.join("")}</div>` : ""}`;
}

/* ---------- Ankündigung (Infografik), einmal je Spieler ---------- */
function szAnkuendigen(versuch = 0) {
  const k = BETA ? "szAnkB" : "szAnk";
  if (!szFrei() || S[k] || !S.lbName || S.offlineOnly || gesperrt) return;
  setTimeout(async () => {
    if (S[k] || current !== "home") return;
    if (document.querySelector(".modal, .sm-ov, .sm-tour, .truhe-fx") || document.body.classList.contains("spiel-laeuft")) { if (versuch < 6) szAnkuendigen(versuch + 1); return; }
    const w = szWahl(await szListeHolen()); if (!w || !w.lauf || current !== "home" || document.querySelector(".modal")) return;
    S[k] = 1; save();
    const z = (c, ic, t, p) => `<div class="sz-iz" style="--c:${c}"><span class="sz-iic">${ic}</span><div><b>${t}</b><p>${p}</p></div></div>`;
    const m = modal(`<div class="sz-info"><small class="sz-i-neu">NEU · jede Woche</small>${SZ_SYM(92)}<h2>Schätzfrage der Woche</h2>
      <div class="sz-izl">${z("#ff9f5a", "📅", "Jeden Montag eine Frage", "Eine Zahl aus der Bibel oder mit Bibelbezug – nur schätzen, nicht nachschlagen.")}
      ${z("#7fc8ff", "🔒", "20 Sekunden – ein Versuch", "Wenn du die Frage aufdeckst, läuft die Uhr. Eingetippt zählt auch ohne „Abgeben“. Bis Sonntag 20 Uhr.")}
      ${z("#f2c14e", "🏆", "Auflösung mit Preisen", "Platz 1–3: Gold-, Silber- und Bronzekrug plus Talente, Platz 1 wird <em>Schätzmeister</em>. Mitmachen bringt Manna.")}
      ${z("#5fe0b0", "◆", "Gemeinde-Schätzung", "Wie nah liegt die Mitte aller Schätzungen? Oft erstaunlich nah – zusammen sind wir gut!")}</div>
      <p class="sz-i-vers">„Wer von euch, der einen Turm bauen will, setzt sich nicht zuvor hin und überschlägt die Kosten?“<small>Lukas 14,28</small></p>
      <button class="btn primary" data-close="los">Jetzt schätzen</button><button class="btn ghost" data-close="">Später</button></div>`, a => { if (a === "los") go("schaetz"); });
    m.dataset.frei = "1"; m.classList.add("sz-info-m");
  }, versuch ? 2500 : 4200);
}
/* 10.63: Beim ersten Start zeichnet spiel.js die Startseite, BEVOR sammel.js/advent.js/schaetz.js geladen sind – deren Einträge fehlten dann,
   bis man erneut auf „Start“ tippte (das Neuzeichnen nach dem Datenbank-Start entfällt, solange ein Fenster offen ist). Hier ohne Neuzeichnen nachtragen. */
function evNachtragen() {
  const vr = evReihe();
  if (current !== "home" || !vr || vr.children.length && !vr.querySelector("[data-alt]")) return;
  try { if (typeof rbEv === "function") rbEv(); } catch (e) {}
  try { if (typeof adBanner === "function") adBanner(); } catch (e) {}
  try { bibEv(); szKachel().catch(() => {}).finally(() => setTimeout(() => evFertig(true), 0)); } catch (e) {}
}
setTimeout(evNachtragen, 0);
(function szStart() { const alt = VIEWS.home; VIEWS.home = function (a) { alt(a); try { bibEv(); szTitelPruefen(); szKachel().catch(() => {}).finally(() => setTimeout(() => evFertig(true), 0)); szAnkuendigen(); setTimeout(() => bibAufloesungPruefen().catch(() => {}), 1800); } catch (e) {} }; })();
if (typeof TAB_VON !== "undefined") Object.assign(TAB_VON, { schaetz: "home", szverwaltung: "" });

/* ---------- Verwalter: Postkasten → Schätzfragen ---------- */
(function szPostfach() { const alt = VIEWS.postfach; if (!alt) return; VIEWS.postfach = function (a) { alt(a); try { const b = $("pkBeta"); if (b && !$("pkSz")) b.insertAdjacentHTML("afterend", `<button class="pk-pin" id="pkSz" data-go="szverwaltung"><span class="pk-pt"><b>${SZ_SYM(18)} Schätzfragen</b><span class="small muted">Antworten eintragen, Testfrage, auswerten</span></span><span class="pk-pfeil" aria-hidden="true">›</span></button>`); wireGo(); } catch (e) {} }; })();
VIEWS.szverwaltung = () => {
  const L = window.LB; if (!entwickler || !L || !L.ok || !L.szFragenAlle) { go("home"); return; }
  const vorlage = Object.entries(SZ_FRAGEN).map(([wk]) => `${wk} | Antwort | Bibelstelle | kurze Erklärung`).join("\n");
  screen.innerHTML = `${backBtn("postfach", "Postkasten")}<h1>Schätzfragen</h1>
    <div class="card"><b>Fragen der nächsten Wochen</b><div id="szvListe" class="small muted" style="margin-top:6px">wird geladen …</div></div>
    <div class="card"><b>Antworten eintragen</b><p class="small muted" style="margin:4px 0 8px">Je Zeile: <code>Woche | Antwort (nur Zahl) | Bibelstelle | Erklärung</code>. Frage und Einheit kommen aus der App. Start Mo 7 Uhr, Ende So 20 Uhr werden automatisch gesetzt.</p>
      <textarea id="szvText" rows="7" style="width:100%;box-sizing:border-box;font:13px monospace" placeholder="${esc(vorlage)}"></textarea><button class="btn primary" id="szvImport">Übernehmen</button><p class="small" id="szvErg"></p></div>
    <div class="card"><b>Testfrage (nur Beta, ohne Preise)</b>
      <input id="szvTF" placeholder="Frage" style="width:100%;box-sizing:border-box;margin-top:6px" value="Wie viele Bücher hat die Bibel?"><div style="display:flex;gap:6px;margin-top:6px"><input id="szvTE" placeholder="Einheit" value="Bücher" style="flex:1;min-width:0"><input id="szvTA" inputmode="numeric" placeholder="Antwort" value="66" style="flex:1;min-width:0"><input id="szvTM" inputmode="numeric" placeholder="Min." value="15" style="width:60px;min-width:0"></div>
      <input id="szvTS" placeholder="Bibelstelle / Hinweis" style="width:100%;box-sizing:border-box;margin-top:6px" value="Schlachter 2000: 39 + 27 Bücher"><button class="btn" id="szvTest" style="margin-top:6px">Testfrage starten</button><p class="small" id="szvTErg"></p></div>`;
  wireGo();
  const liste = async () => {
    const alle = await L.szFragenAlle().catch(() => []); if (current !== "szverwaltung") return;
    const db = new Map(alle.map(f => [f.wk, f])), j = Date.now();
    const zeilen = [...new Set([...Object.keys(SZ_FRAGEN), ...alle.map(f => f.wk)])].sort().reverse().slice(0, 24).map(wk => { const f = db.get(wk), v = SZ_FRAGEN[wk] || f || {};
      const st = !f ? "⚪ noch nicht eingerichtet" : f.fertig ? "✅ ausgewertet" : f.ende <= j ? `🟠 beendet – <button class="btn mini" data-szausw="${esc(wk)}">Jetzt auswerten</button>` : f.start <= j ? `🟢 läuft bis ${szZeitText(f.ende)} <button class="btn mini ghost" data-szende="${esc(wk)}">Beenden</button>` : `🔵 startet ${szZeitText(f.start)}`;
      return `<div class="sz-vz"><b>${esc(wk)}</b>${f && f.t ? " · Test" : ""} – ${esc(v.f || "")}<br>${st}</div>`; });
    $("szvListe").innerHTML = zeilen.join("") || "Noch keine Fragen.";
    $("szvListe").querySelectorAll("[data-szausw]").forEach(b => b.onclick = async () => { b.disabled = true; try { const t = await szAuswerten(db.get(b.dataset.szausw)); toast(`<div>${esc(t)}</div>`); } catch (e) { toast(`${svg("nein")}<div>${esc(String(e.message || e).slice(0, 120))}</div>`); } liste(); });
    $("szvListe").querySelectorAll("[data-szende]").forEach(b => b.onclick = async () => { b.disabled = true; try { await L.szEndeSetzen(b.dataset.szende, Date.now() + 1000); szLs("-liste", null); } catch (e) { toast(`${svg("nein")}<div>Beenden ging nicht – Firebase-Regeln 10.52 veröffentlicht?</div>`); } setTimeout(liste, 1500); });
  };
  liste();
  $("szvImport").onclick = async () => {
    const aus = [];
    for (const z of $("szvText").value.split(/\n/).map(x => x.trim()).filter(Boolean)) {
      const [wk, a, s, ...i] = z.split("|").map(x => x.trim()), fr = SZ_FRAGEN[wk], zt = szWocheZeiten(wk || ""), zahl = Math.round(+String(a || "").replace(/\./g, "").replace(",", "."));
      if (!fr || !zt) { aus.push(`❌ ${wk}: unbekannte Woche`); continue; }
      if (!Number.isFinite(zahl) || zahl < 0) { aus.push(`❌ ${wk}: Antwort ist keine Zahl`); continue; }
      try { await L.szFrageSetzen(wk, { f: fr.f, e: fr.e, start: zt.start, ende: zt.ende }); await L.szAntwortSetzen(wk, { a: zahl, s: s || "", i: i.join("|") }); aus.push(`✅ ${wk}: ${szZahl(zahl)} ${fr.e}`); }
      catch (e) { aus.push(`❌ ${wk}: ${e.code || e.message} – Firebase-Regeln 10.52 veröffentlicht?`); }
    }
    $("szvErg").innerHTML = aus.join("<br>"); szLs("-liste", null); liste();
  };
  $("szvTest").onclick = async () => {
    const f = $("szvTF").value.trim(), e = $("szvTE").value.trim(), a = Math.round(+$("szvTA").value), min = Math.max(2, Math.min(600, +$("szvTM").value || 15));
    if (!f || !e || !Number.isFinite(a)) { $("szvTErg").textContent = "Frage, Einheit und Antwort ausfüllen."; return; }
    const d = BQ_UHR.wand(Date.now()), wk = `test-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${String(d.getHours()).padStart(2, "0")}${String(d.getMinutes()).padStart(2, "0")}`;
    try { await L.szFrageSetzen(wk, { f, e, t: true, start: Date.now() - 60000, ende: Date.now() + min * 60000 }); await L.szAntwortSetzen(wk, { a, s: $("szvTS").value.trim(), i: "" });
      $("szvTErg").textContent = `✅ Testfrage läuft ${min} Minuten (bis ${szZeitText(Date.now() + min * 60000)}). In der Beta auf der Startseite oder unter „Schätzfrage“.`; szLs("-liste", null); liste(); }
    catch (x) { $("szvTErg").textContent = `❌ ${x.code || x.message} – Firebase-Regeln 10.52 veröffentlicht?`; }
  };
};
/* Verwalter wertet selbst aus (wenn der Sammel-Job noch nicht gelaufen ist) */
async function szAuswerten(f) {
  const L = window.LB, a = await L.szAntwortHolen(f.wk); if (!a) throw new Error("Für " + f.wk + " fehlt die Antwort.");
  const g = await L.szAlle(f.wk), e = szWertung(f, a, g);
  await L.szErgebnisSetzen(f.wk, e); szLs("-e-" + f.wk, null); szLs("-liste", null);
  return `${f.wk}: ${e.n} Schätzungen ausgewertet`;
}

/* ---------- 10.54: Auflösungs-Animation am Ende der Woche (Schätzfrage der Woche · Biblionär der Woche) ----------
   Vollbild, einmal je Woche und Spieler, jederzeit „Überspringen“. Bei reduzierter Bewegung sofort das Endbild.
   Ablauf: Titel → Antwort/Logo → (Schätzungen fallen auf den Zahlenstrahl) → Podest wächst 3 · 2 · 1 → Krone/Konfetti → eigener Platz. */
const rvRuhig = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
function rvPodest(gruppen, wert) {
  /* gruppen[0..2] = Spieler auf Platz 1..3 (je Liste) */
  const sp = p => { const g = gruppen[p - 1] || []; if (!g.length) return `<div class="rv-p rv-p${p} leer"><div class="rv-sockel"><b>${p}</b></div></div>`;
    /* 10.117: alle Namen bei Gleichstand (auch Biblionär der Woche) */
    const namen = g.map(x => `<span${x.pid === S.pid ? ' class="ich"' : ""}>${esc(x.name)}</span>`).join("");
    const gr = g.length > 3 ? ";width:24px;height:24px;font-size:10px" : "";
    return `<div class="rv-p rv-p${p}"><div class="rv-wer">${p === 1 ? `<span class="rv-krone">👑</span>` : ""}<div class="rv-avs">${g.map(x => `<span class="sz-av${x.pid === S.pid ? " ich" : ""}" style="--c:${szFarbe(x.pid)}${gr}">${esc(szIni(x.name))}</span>`).join("")}</div><b class="rv-namen">${namen}</b><small>${wert(g[0])}</small></div><div class="rv-sockel"><b>${p}</b></div></div>`; };
  return `<div class="rv-pod">${sp(2)}${sp(1)}${sp(3)}</div>`;
}
function rvZeigen(html, fertig, ablauf) {
  if (document.querySelector(".rv-ov")) return;
  const ov = document.createElement("div"); ov.className = "rv-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Auflösung");
  ov.innerHTML = `<div class="rv-sterne" aria-hidden="true">${Array.from({ length: 36 }, (_, i) => `<i style="left:${(i * 37) % 100}%;top:${(i * 53) % 100}%;animation-delay:${(i % 7) * .4}s"></i>`).join("")}</div>
    <div class="rv-box">${html}</div><button class="rv-skip" type="button">Überspringen ›</button>`;
  document.body.appendChild(ov);
  const box = ov.querySelector(".rv-box"), uhren = [];
  let zu = false;
  const ende = () => { if (zu) return; zu = true; uhren.forEach(clearTimeout); ov.classList.add("weg"); setTimeout(() => { ov.remove(); try { fertig && fertig(); } catch (e) {} }, 350); };
  const alles = () => { uhren.forEach(clearTimeout); box.classList.add("s1", "s2", "s3", "s4", "s5", "s6"); ov.querySelector(".rv-skip").hidden = true; ablauf.sofort && ablauf.sofort(box); };
  ov.querySelector(".rv-skip").onclick = () => { try { SFX.tap(); } catch (e) {} alles(); };
  box.querySelectorAll("[data-rv-zu]").forEach(b => b.onclick = () => { try { SFX.tap(); } catch (e) {} ende(); });
  if (rvRuhig()) { alles(); return; }
  (ablauf.schritte || []).forEach(([t, fn]) => uhren.push(setTimeout(() => { try { fn(box); } catch (e) {} }, t)));
}
/* Zahl hochzählen (weich abbremsend) */
function rvZaehlen(el, ziel, dauer) {
  if (!el) return; const t0 = performance.now();
  const f = t => { const x = Math.min(1, (t - t0) / dauer), y = 1 - Math.pow(1 - x, 3); el.textContent = szZahl(ziel * y); if (x < 1 && document.body.contains(el)) requestAnimationFrame(f); else el.textContent = szZahl(ziel); };
  requestAnimationFrame(f);
}
function rvSchaetz(f, e, fertig) {
  const l = szListe(e), ich = l.find(x => x.pid === S.pid), gr = [1, 2, 3].map(p => l.filter(x => x.pl === p));
  const werte = [...l.map(x => x.w), e.a, e.med == null ? e.a : e.med], lo = Math.min(...werte), hi = Math.max(...werte), sp = Math.max(1, hi - lo) * 0.08;
  const x = v => ((v - (lo - sp)) / ((hi + sp) - (lo - sp)) * 100).toFixed(1) + "%";
  const punkte = l.map((p, i) => `<i class="rv-pt${p.pid === S.pid ? " ich" : ""}${p.pl <= 3 ? " top" : ""}" style="left:${x(p.w)};--d:${(i * 0.09).toFixed(2)}s"></i>`).join("");
  const kw = f.t ? "Testfrage" : "KW " + (+String(f.wk).slice(6) || "");
  const html = `<small class="rv-kw">${SZ_SYM(30)} Schätzfrage der Woche · ${kw}</small><h2 class="rv-t">Auflösung</h2>
    <p class="rv-f">${esc(e.f)}</p>
    <div class="rv-zahl"><b id="rvZ">0</b> <i>${esc(e.e)}</i></div><div class="rv-st">${esc(e.s || "")}</div>
    ${l.length ? `<div class="rv-strahl"><span class="rv-linie"></span>${punkte}<span class="rv-ziel" style="left:${x(e.a)}"></span>${e.med != null ? `<span class="rv-gem" style="left:${x(e.med)}" title="Gemeinde"></span>` : ""}</div>
    <div class="rv-leg"><span class="a">Antwort</span><span class="g">Gemeinde ${szZahl(e.med)}</span>${ich ? `<span class="d">Du ${szZahl(ich.w)}</span>` : ""}</div>` : ""}
    ${l.length ? rvPodest(gr, g => "± " + szZahl(g.d)) : `<p class="rv-f">Diesmal hat niemand geschätzt.</p>`}
    <p class="rv-ich">${ich ? (ich.pl <= 3 ? `Du bist auf <b>Platz ${ich.pl}</b> ${["🥇", "🥈", "🥉"][ich.pl - 1]}` : `Du bist auf Platz ${ich.pl} – ${szZahl(ich.d)} daneben`) : `${l.length} ${l.length === 1 ? "Spieler hat" : "Spieler haben"} geschätzt`}</p>
    <button class="btn primary rv-los" data-rv-zu>Zur Auflösung</button>`;
  rvZeigen(html, fertig, {
    sofort: b => { const z = b.querySelector("#rvZ"); if (z) z.textContent = szZahl(e.a); },
    schritte: [[100, b => b.classList.add("s1")], [900, b => { b.classList.add("s2"); rvZaehlen(b.querySelector("#rvZ"), e.a, 1700); }],
      [2700, b => { b.classList.add("s3"); try { SFX.level(); } catch (x) {} }], [3500, b => b.classList.add("s4")],
      [4300, b => b.classList.add("s5")], [5100, b => { b.classList.add("s6"); b.closest(".rv-ov").querySelector(".rv-skip").hidden = true; try { SFX.badge(); rain(ich && ich.pl <= 3 ? 110 : 60); } catch (x) {} }]]
  });
}
/* Biblionär der Woche: einmal je Woche für ALLE (wer mitgespielt hat oder nicht), sobald die Vorwoche fertig ist. Danach folgt
   für Platz 1–3 wie bisher die Preisübergabe (bibPreisUebergabe wartet, solange .rv-ov offen ist). */
const bibAufloesungFaellig = () => !!(S.lbName && !S.offlineOnly && typeof bwAufloesWoche === "function" && S.bwRv !== bwAufloesWoche());
async function bibAufloesungPruefen(klick) {
  if (!S.lbName || S.offlineOnly || (current !== "home" && !klick) || gesperrt || typeof bwAufloesWoche !== "function") return;
  const vw = bwAufloesWoche(); if (S.bwRv === vw) return;
  const v = bibVorwocheListe && bibVorwocheListe.wk === vw ? bibVorwocheListe : await bibVorwocheLaden(); if (!v || (current !== "home" && !klick)) return;
  if (!v.rows.length) { S.bwRv = vw; save(); bibSiegerPruefen().catch(() => {}); return; }
  if (document.querySelector(".modal, .sm-ov, .sm-tour, .truhe-fx, .rv-ov, .bwp") || document.body.classList.contains("spiel-laeuft")) { setTimeout(() => bibAufloesungPruefen().catch(() => {}), 4000); return; }
  S.bwRv = vw; save();
  const rows = v.rows.map(r => ({ pid: r.id, name: r.name || "?", p: +r.p || 0 })), stufen = [...new Set(rows.map(r => r.p))];
  rows.forEach(r => { r.pl = stufen.indexOf(r.p) + 1; });
  const gr = [1, 2, 3].map(p => rows.filter(r => r.pl === p)), ich = rows.find(r => r.pid === S.pid), kw = +String(vw).split("-W")[1] || "";
  const html = `<small class="rv-kw">Biblionär der Woche · KW ${kw}</small><div class="rv-logo"><img src="icons/biblionaer-logo.webp" alt="" width="150" height="142"></div>
    <h2 class="rv-t">Die Sieger der Woche</h2><p class="rv-f">${rows.length} ${rows.length === 1 ? "Spieler hat" : "Spieler haben"} mitgespielt – gleiche Fragen für alle.</p>
    ${rvPodest(gr, g => pkt(g.p) + " Punkte")}
    ${rows.length < 3 ? `<p class="rv-hinw">Preise gibt es ab 3 Teilnehmern.</p>` : `<p class="rv-hinw">Preise: Gold-, Silber- und Bronzekrug</p>`}
    <p class="rv-ich">${ich ? (ich.pl <= 3 ? `Du bist auf <b>Platz ${ich.pl}</b> ${["🥇", "🥈", "🥉"][ich.pl - 1]}` : `Du bist auf Platz ${ich.pl} mit ${pkt(ich.p)} Punkten`) : "Diese Woche wieder mitspielen?"}</p>
    <button class="btn primary rv-los" data-rv-zu>${ich && ich.pl <= 3 && rows.length >= 3 ? "Weiter zum Preis" : "Weiter"}</button>`;
  rvZeigen(html, () => { try { bibSiegerPruefen(); if (current === "home") frisch(); } catch (e) {} }, {
    schritte: [[100, b => b.classList.add("s1")], [800, b => { b.classList.add("s2"); try { SFX.level(); } catch (x) {} }], [1900, b => b.classList.add("s3")],
      [2400, b => b.classList.add("s4")], [3200, b => b.classList.add("s5")], [4000, b => { b.classList.add("s6"); b.closest(".rv-ov").querySelector(".rv-skip").hidden = true; try { SFX.badge(); rain(ich && ich.pl <= 3 ? 110 : 60); } catch (x) {} }]]
  });
}
