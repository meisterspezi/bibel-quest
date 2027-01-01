/* Bibelbuch-Quest – 10.153: gemeinsames Sammelalbum für die 66 Bücher und die Personen der Bibel (ab PK_START, vorher bleibt die Ansicht aus sammel.js)
   - Ein Krug für beide Alben: 3 am Tag, darin Bücher und Personen gemischt, fehlende Karten zuerst. Ist ein Album ganz in Gold, kommen nur noch Karten des anderen.
   - Gleicher Kopf mit Reiter, Krügen und Säckchen. Bücher: alle 66 Karten auf einer Seite (10.296). Personen: Bildkacheln je Gruppe, Tippen öffnet die Gruppe mit großen Karten.
   - Eine Karte heißt überall „b12“ (Buch) oder „p5“ (Person). Im Krug zählen die Karten durch: 0–65 Bücher, ab 66 Personen.
   - Zähler für Krüge und Manna stehen wie bisher im Bücher-Stand (smInit), Stufen und Säckchen-Zähler führt jedes Album selbst.
   - 10.158: Bronze-, Silber- und Goldsäckchen gelten für beide Alben zusammen, gerechnet wird mit der Summe beider Zähler. */
TAB_VON.album = ""; TAB_VON.personen = ""; TAB_VON.albumgruppe = "";
const SA_BILD = ["gesetz", "geschichte", "weisheit", "gross", "klein", "evang", "paulus", "offb"], SA_FARBE = ["#a8602c", "#a03448", "#2f8a50", "#6a4ab0", "#4a5ac8", "#a03448", "#2f8a50", "#7a4ab0"];
const SA_NAME = ["Gesetz", "Geschichts­bücher", "Weisheits­bücher", "Große Propheten", "Kleine Propheten", "Evangelien & Apostel&shy;geschichte", "Paulus­briefe", "Briefe & Offenbarung"];
const SA_BUCH_IDX = GROUPS.map((g, gi) => ALL.map((b, i) => b.gi === gi ? i : -1).filter(i => i >= 0));
const SA = {
  b: { ansicht: "album", name: "Bücher", init: () => smInit(), zahl: () => 66, karte: (i, s, x) => smKarteHtml(i, s, x), titel: i => ALL[i].b, zeigen: i => smKarteZeigen(i),
    gruppen: () => GROUPS.map((g, gi) => ({ n: SA_NAME[gi], farbe: SA_FARBE[gi], bild: "buch-" + SA_BILD[gi], ab: 0, idx: SA_BUCH_IDX[gi] })) },
  p: { ansicht: "personen", name: "Personen", init: () => pkInit(), zahl: () => pkOffene().length, karte: (i, s) => pkKarteHtml(i, s), titel: i => PERSONEN[i][1], zeigen: i => pkKarteZeigen(i),
    gruppen: () => PK_GRUPPEN.map((g, gi) => ({ n: esc(g[0]), farbe: g[1], bild: g[3], ab: pkGruppeOffen(gi) ? 0 : g[2], idx: PK_IDX[gi] })) }
};
const saTeil = c => c < 66 ? ["b", c] : ["p", c - 66];

/* ---------- Stand: Stufe einer Karte und Inhalt der Säckchen. Beim Einsortieren zeigt das Album noch den alten Stand (saVor, saFehlt) ---------- */
let saVor = {}, saFehlt = {}, saFliegt = false;
function saStufe(k, i) { if (k + i in saVor) return saVor[k + i]; return k === "b" ? (rqStand().b.includes(i) ? 4 : smInit().album[i]) : pkInit().album[i]; }
const saSackTeil = (k, r) => k === "b" ? Math.max(0, (smInit().be[r] | 0) - (smInit().ba[r] | 0)) : pkBeutel(r), saSackEcht = r => saSackTeil("b", r) + saSackTeil("p", r);
const saSack = r => Math.max(0, r === SM_MAX ? saGoldsack() - (saFehlt.g | 0) : saSackEcht(r) - (saFehlt["b" + r] | 0) - (saFehlt["p" + r] | 0));
/* n Karten aus dem gemeinsamen Säckchen nehmen, zuerst die der Bücher */
function saSackNehmen(r, n) { ["b", "p"].forEach(k => { const x = Math.min(n, saSackTeil(k, r)), m = SA[k].init(); m.ba[r] = (m.ba[r] | 0) + x; n -= x; }); }
/* Goldsack: die doppelten Goldkarten beider Alben zusammen (gs bekommen, gx im Regenbogen-Quiz ausgegeben) */
const saGoldRest = k => { const m = SA[k].init(); return Object.keys(m.gs).map(i => [+i, m.gs[i] - (m.gx[i] | 0)]).filter(x => x[1] > 0); };
const saGoldsack = () => ["b", "p"].reduce((n, k) => n + saGoldRest(k).reduce((a, x) => a + x[1], 0), 0);
function saGoldDazu(k, i) { const m = SA[k].init(); m.gs[i] = (m.gs[i] | 0) + 1; }

/* ---------- Gemischter Krug ---------- */
function saZiehen(nr, w, sicher, genau) {
  const pOff = pkOffene(), bVoll = smVoll(), pVoll = pOff.every(i => pkInit().album[i] >= SM_MAX), topf = [];
  if (!bVoll || pVoll) for (let i = 0; i < 66; i++) topf.push(i);
  if (!pVoll || bVoll) pOff.forEach(i => topf.push(66 + i));
  const zug = smZiehen(topf.map(c => { const [k, i] = saTeil(c); return Math.min(SM_MAX, SA[k].init().album[i]); }), nr, w, sicher, genau, true);
  zug.forEach(c => { c.i = topf[c.i]; const [k, i] = saTeil(c.i), m = SA[k].init();
    if (!c.d) { m.album[i] = c.s; if (c.v > 0) { m.be[c.v] = (m.be[c.v] | 0) + 1; c.a = 1; } } /* abgelöste Karte → Säckchen */
    else if (c.s < SM_MAX) m.be[c.s] = (m.be[c.s] | 0) + 1; else saGoldDazu(k, i); });
  return zug;
}
/* Beschreibung für die Krug-Bühne: vier Karten als 2 × 2, damit man die Bilder erkennt, mit gleicher Rückseite für beide Alben */
const SA_KRUG = { id: "beide", goldsack: true, ruecken: `<span class="sa-rueck"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2l2.3 7.5 7.5 2.3-7.5 2.3L12 21.8l-2.3-7.5L2.2 12l7.5-2.3z"/></svg></span>`,
  karte: (c, s, x) => { const [k, i] = saTeil(c); return SA[k].karte(i, s, x); }, name: c => { const [k, i] = saTeil(c); return SA[k].titel(i); },
  platz: (k, n) => n > 2 ? [(k % 2 ? 1 : -1) * 66 * (n === 3 && k === 2 ? 0 : 1), k < 2 ? -120 : 80, 0] : [(k - (n - 1) / 2) * 132, -20, 0] };

/* ---------- Bausteine der Ansicht ---------- */
const SA_F = { 4: "conic-gradient(#ff8a8a,#ffd95c,#5fe0b0,#7fc8ff,#c49bff,#ff8a8a)", 3: "#f2c14e", 2: "#cfe0f0", 1: "#d58b4f" }, SA_BAND = "linear-gradient(90deg,#ff8a8a,#ffd95c,#5fe0b0,#7fc8ff,#c49bff)";
const SA_SCHLOSS = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="#ffd97a" stroke-width="2.4"/><rect x="4.5" y="10" width="15" height="11" rx="2.6" fill="#f2c14e"/><circle cx="12" cy="15" r="1.8" fill="#3a2410"/></svg>`;
const SA_IC = { b: `<path d="M11.5 11h11a2 2 0 0 1 2 2v12h-12a2 2 0 0 1-2-2V12z" fill="#7fb0ff"/><path d="M13 14h8M13 17h8" stroke="#112" stroke-width="1.4"/>`, p: `<circle cx="18" cy="14.5" r="3.6" fill="#ffcf9a"/><path d="M11 26c.4-4.4 3-6.6 7-6.6s6.6 2.2 7 6.6z" fill="#ffcf9a"/>` };
const saZaehlen = (k, idx) => [4, 3, 2, 1].map(s => idx.filter(i => saStufe(k, i) === s).length);
const saOffen = k => k === "b" ? ALL.map((b, i) => i) : pkOffene();
const saBand = (z, n) => z.map((x, j) => x ? `<i style="width:${x / n * 100}%;background:${j ? SA_F[4 - j] : SA_BAND}"></i>` : "").join("");
const saInfo = (t, x) => { modal(`<div class="smt-info"><h2>${t}</h2>${x}</div><button class="btn primary" data-close>Verstanden</button>`).dataset.frei = "1"; };
const bkLabelSym = (sym, t) => `<div class="bk-label">${sym}<span>${t}</span></div>`;
function saKopfText() { const z = ["b", "p"].map(k => [SA[k].zahl(), saOffen(k).filter(i => saStufe(k, i)).length]); return `${z[0][1] + z[1][1]} von ${z[0][0] + z[1][0]} Karten gefunden`; }
/* 10.290 (MiDo 1.1.2027): kleines Schild „NEU“ über dem Umschalter „Personen“, den ganzen Januar 2027 */
const saPersNeu = () => pkHeute() < smTagZahl("2027-2-1");
function saReiter(an) {
  return ["b", "p"].map(k => { const n = SA[k].zahl(), da = saOffen(k).filter(i => saStufe(k, i)).length;
    return `<button role="tab" aria-selected="${k === an}" aria-label="${SA[k].name}${k === "p" && saPersNeu() ? " (neu)" : ""}: ${da} von ${n}" data-album="${k}"><span>${SA[k].name}</span><em>${da}/${n}</em>${k === "p" && saPersNeu() ? `<i class="um-neu">NEU</i>` : ""}</button>`; }).join("");
}
function saBalken(k, idx = saOffen(k)) {
  const z = saZaehlen(k, idx);
  return `<div class="sa-band" aria-hidden="true">${saBand(z, idx.length)}</div><div class="sa-leg">${z.map((x, j) => `<span><i style="background:${SA_F[4 - j]}"></i>${SM_STUFE[4 - j]} ${x}</span>`).join("")}</div>`;
}
const saTagKurz = z => { const [t, m] = pkTagText(z).split(" "); return `${t} ${m.length > 4 ? m.slice(0, 3) + "." : m}`; }; /* „12. Feb.“ */
/* Der Rahmen zeigt die niedrigste Stufe im Stapel: Bronze, Silber, Gold oder Regenbogen, neutral bei fehlenden Karten (MiDo 27.12.2026).
   Das Quiz-Schild ist ein eigener Knopf, ein Tipp auf den übrigen Stapel zeigt die Karten. */
function saKachel(k, g, gi) {
  const n = g.idx.length, bild = `<img src="personen/klein/${g.bild}.webp" alt="" loading="lazy" decoding="async" width="300" height="420">`;
  if (g.ab) return `<div class="sa-kw"><button class="sa-k zu" data-gr="${k + gi}" aria-label="${g.n}, kommt am ${pkTagText(g.ab)}">${bild}<span class="sa-sl">${SA_SCHLOSS}ab ${saTagKurz(g.ab)}</span><span class="sa-u"><b>${g.n.replace("Auferstehung", "Aufer\u00adstehung")}</b></span></button></div>`;
  const z = saZaehlen(k, g.idx), da = n - g.idx.filter(i => !saStufe(k, i)).length, voll = z[0] + z[1] === n, q = rqStapel(k, g), stufe = Math.min(...g.idx.map(i => saStufe(k, i)));
  return `<div class="sa-kw${q ? " rq-st" + (q === "bereit" || q === "weiter" ? " an" : "") : ""}"><button class="sa-k f${stufe}" data-gr="${k + gi}" style="--rb:${g.farbe}" aria-label="${g.n}, ${da} von ${n} gefunden${stufe ? ", mindestens " + SM_STUFE[stufe] : ""}">${bild}<span class="sa-z">${voll && !q ? "✓ " : ""}${da}/${n}</span><span class="sa-u"><b>${g.n}</b><span class="sa-b">${saBand(z, n)}</span></span></button>${q ? rqSchild(q, k + gi, g) : ""}</div>`;
}
function saLeiste() {
  const g = saSack(SM_MAX);
  return `${[1, 2].map(r => { const n = saSack(r); return `<button class="smt-sack${n >= SM_TAUSCH[r] && saHebbar(r).length ? " voll" : ""}" data-sack="${r}" style="--c:${SM_RC[r]}" aria-label="${SM_STUFE[r]}-Säckchen: ${n} Karten">${SM_SACK}<b>${smSackText(n, SM_TAUSCH[r])}</b></button>`; }).join("")}
    <button class="smt-sack goldsack${g ? " da" : ""}" data-sack="3" style="--c:${SM_RC[SM_MAX]}" aria-label="Goldsack: ${g} Goldkarten">${SM_GOLDSACK}<b>${smSackZahl(g)}</b></button>`;
}
/* Eine Zeile: Krug öffnen und Geschenk-Krüge (mit dem Weg zum Silber- und Goldkrug) */
function saKrugKarte(k) {
  const m = smInit(), art = smKrugMoeglich(), gold = smGold(), st = smKrugStand(), heute = Math.min(SM_KRUG_TAG, st.n), offline = art === "tag" && !st.t, gN = smGeschenke(), best = SM_GESCH_STIL[smGeschenkBest()] || "silber";
  const siebter = (m.kz + 1) % SM_TREUE === 0, ic = smKrugIc(siebter ? "silber" : "bronze");
  const knopf = art === "tag" ? `<p class="sa-fertig"><b>${offline ? "Kein Internet" : "Heute erledigt ✓"}</b><small>${offline ? "Für neue Krüge kurz verbinden" : "Neue Krüge " + smNeueKruegeText()}</small></p>`
    : art === "arm" ? `<button class="sa-los arm" id="saSpielen">${ic}<span>Spiel eine Runde<small>Noch ${SM_KRUG_PREIS - gold} Manna bis zum Krug</small></span></button>`
    : `<button class="sa-los" id="saKrugKn">${ic}<span>${siebter ? "Silberkrug" : "Krug"} öffnen<small>${SM_KRUG_PREIS} Manna · noch ${SM_KRUG_TAG - heute} heute</small></span></button>`;
  return `<div class="sa-krug">${knopf}<button class="sa-ge g-${best}${gN ? "" : " leer"}" id="saGeschenkKn" aria-label="${gN ? `Geschenk-Krüge: ${gN} bereit` : "Geschenk-Krüge, wie bekomme ich sie?"}">${smKrugIc(best)}${gN ? `<i>${gN}</i>` : ""}</button></div>`;
}
/* Fenster hinter dem Geschenk-Krug: öffnen, der Weg zum nächsten Silber- und Goldkrug, kurze Regeln */
function saKrugFenster(oeffnen) {
  const m = smInit(), gN = smGeschenke(), an = m.kz % SM_TREUE, tr = m.tz % SM_TRUHEN_GESCHENK;
  const weg = (stil, n, da, t, u) => `<div class="sa-weg ${stil}">${smKrugIc(stil)}<div><b>${t}</b><small>${u}</small><span class="smt-pk" role="img" aria-label="${da} von ${n}">${Array.from({ length: n }, (_, i) => `<i class="${i < da ? "an" : ""}"></i>`).join("")}</span></div></div>`;
  modal(`<div class="smt-info"><h2>Geschenk-Krüge</h2>${weg("silber", SM_TREUE, an, `Jeder ${SM_TREUE}. Krug: Silberkrug`, "1 Silberkarte sicher, doppelte Silber-Chance")}${weg("gold", SM_TRUHEN_GESCHENK, tr, `Jede ${SM_TRUHEN_GESCHENK}. Truhe: Goldkrug`, "1 Goldkarte sicher, doppelte Gold-Chance")}
    <p class="small muted">In jedem Krug sind ${SM_KRUG_KARTEN} Karten, Bücher und Personen gemischt, fehlende zuerst. Bis zu ${SM_KRUG_TAG} Krüge am Tag für je ${SM_KRUG_PREIS} Manna, neue jeden Morgen um ${SM_KRUG_STUNDE} Uhr. Geschenk-Krüge kosten nichts.</p></div>${gN ? `<button class="btn primary" data-close="auf">Geschenk-Krug öffnen${gN > 1 ? ` (${gN})` : ""}</button><button class="btn ghost" data-close="">Später</button>` : `<button class="btn primary" data-close="">Verstanden</button>`}`, w => { if (w === "auf") oeffnen(); }).dataset.frei = "1";
}

/* Gesperrte Gruppen: Live zeigt nur die nächste, damit man nicht erschlagen wird; die Beta zeigt darunter auch alle späteren */
function saKacheln(k, gr) {
  const naechste = Math.min(...gr.filter(g => g.ab).map(g => g.ab)), feld = l => `<div class="sa-kacheln">${l.map(gi => saKachel(k, gr[gi], gi)).join("")}</div>`, alle = gr.map((g, gi) => gi), spaeter = alle.filter(gi => gr[gi].ab > naechste);
  return feld(alle.filter(gi => !spaeter.includes(gi))) + (BETA && spaeter.length ? `<h2 class="sa-spaeter">Spätere Gruppen<small>Nur in der Beta sichtbar</small></h2>${feld(spaeter)}` : "");
}

/* 10.296 (MiDo 1.1.2027: „das alte Album in der alten Sicht wieder einbauen“): Alle 66 Bücher stehen wieder zusammen auf einer Seite zum Durchscrollen, nach Gruppen sortiert.
   Das Quiz-Schild sitzt neben dem Namen der Gruppe. Die Personen behalten ihre Bildkacheln. */
const saZahl = (k, g) => { const da = g.idx.filter(i => saStufe(k, i)).length; return `${da} / ${g.idx.length}`; };
function saBuecher() {
  return SA.b.gruppen().map((g, gi) => { const q = rqStapel("b", g);
    return `<section class="sm-gruppe${q ? " rq-st" + (q === "bereit" || q === "weiter" ? " an" : "") : ""}" id="saGr-b${gi}"><div class="sm-gk"><b>${esc(GROUPS[gi].name)}</b>${q ? rqSchild(q, "b" + gi, g) : ""}<span>${saZahl("b", g)}</span></div><div class="sm-raster sa-alle">${g.idx.map(i => smKarteHtml(i, saStufe("b", i))).join("")}</div></section>`; }).join("");
}
const saInhalt = k => k === "b" ? saBuecher() : saKacheln(k, SA[k].gruppen());
function saZuGruppe(id) { const e = $("saGr-" + id), hud = document.querySelector(".hud"); if (e) scrollTo({ top: scrollY + e.getBoundingClientRect().top - (hud ? hud.getBoundingClientRect().bottom : 0) - 10, behavior: smRm() ? "auto" : "smooth" }); }

/* ---------- Ansichten: Bücher alle zusammen, Personen mit Bildkacheln, Gruppe mit großen Karten ---------- */
const saRoll = {}; /* Scroll-Stand der Kacheln, damit man nach einer Gruppe an derselben Stelle weitersieht */
let saGr = "p0", saVon = "";
function saAnsicht(k) {
  saAutoTausch(); const m = smInit();
  /* 10.221 (MiDo 28.12.2026): Schild und Tafeln wie Laden, Rangliste und Arena. arcTafeln() macht aus den Zwischentiteln die Tafeln. */
  screen.innerHTML = `${bereichKopf("home", { sym: albumSym("ba"), t: "Sammelalbum", sub: saKopfText() })}
    ${bkLabelSym(smKrugIc("bronze"), "Krüge")}
    ${saKrugKarte(k)}
    <div class="sa-saecke" id="saLeiste">${saLeiste()}</div>
    ${bkLabelSym(SM_ALBUM_SVG, "Karten")}
    ${rqZeile(k)}
    <div class="um text" id="saReiter" role="tablist" aria-label="Alben">${saReiter(k)}</div>
    ${saInhalt(k)}`;
  wireGo(); saVerdrahten(k);
  if (saVon === SA[k].ansicht) scrollTo(0, saRoll[k] | 0); saVon = "";
  saAnkuendigen();
  if (saFliegt) return;
  if (m.offen) { smKrugBuehne(m.offen, true); return; }
}
VIEWS.personen = () => { if (!pkFrei()) { go("album"); return; } saAnsicht("p"); };
VIEWS.albumgruppe = arg => {
  if (!pkFrei()) { go("album"); return; }
  if (/^[bp]\d+$/.test(arg || "")) saGr = arg;
  if (saGr[0] === "b") { const id = saGr; saGr = "p0"; go("album"); saZuGruppe(id); return; } /* Bücher haben keine eigene Seite je Gruppe mehr */
  const k = saGr[0], g = SA[k].gruppen()[+saGr.slice(1)]; if (!g || g.ab) { go(SA[k].ansicht); return; }
  const da = g.idx.filter(i => saStufe(k, i)).length;
  screen.innerHTML = `<div class="sa-kopf">${backBtn(SA[k].ansicht).replace("<button", `<button aria-label="Zurück zum Album"`)}<h1>${g.n}</h1><span>${da} von ${g.idx.length}</span></div>${saBalken(k, g.idx)}
    <div class="sm-raster sa-raster" style="--gc:${g.farbe}">${g.idx.map(i => SA[k].karte(i, saStufe(k, i))).join("")}</div>`;
  wireGo(); saVon = SA[k].ansicht;
  saKartenWaehlen(screen.querySelector(".sa-raster"), k, i => { SFX.tap(); SA[k].zeigen(i); });
};
/* Karten in einem Raster antippbar machen, auch mit der Tastatur */
function saKartenWaehlen(raster, k, f) {
  raster.querySelectorAll("[data-i]").forEach(e => { const i = +e.dataset.i, s = saStufe(k, i); e.tabIndex = 0; e.setAttribute("role", "button"); e.setAttribute("aria-label", `${SA[k].titel(i)}, ${s ? SM_STUFE[s] : "noch nicht gefunden"}`); });
  const tippen = e => { const c = e.target.closest("[data-i]"); if (c) f(+c.dataset.i); };
  raster.onclick = tippen; raster.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tippen(e); } };
}
function saVerdrahten(k) {
  const klick = (id, f) => { const e = $(id); if (e) e.onclick = () => { if (saFliegt) return; SFX.tap(); f(); }; }, oeffnen = w => { const o = smKrugKaufen(w); if (o) smKrugBuehne(o, false); };
  klick("saKrugKn", () => oeffnen()); klick("saGeschenkKn", () => saKrugFenster(() => oeffnen("geschenk"))); klick("saSpielen", () => go("spielen")); klick("rqZeile", () => rqZeileTippen(k));
  screen.querySelectorAll("[data-album]").forEach(b => b.onclick = () => { if (saFliegt || b.dataset.album === k) return; SFX.tap(); go(SA[b.dataset.album].ansicht); });
  saKachelnVerdrahten(screen);
  screen.querySelectorAll(".sa-alle").forEach(r => saKartenWaehlen(r, "b", i => { if (saFliegt) return; SFX.tap(); smKarteZeigen(i); }));
  saLeisteVerdrahten(k);
}
function saKachelnVerdrahten(w) {
  w.querySelectorAll("[data-gr]").forEach(b => b.onclick = () => saKachelTipp(b));
  w.querySelectorAll("[data-rq]").forEach(b => b.onclick = () => { if (saFliegt) return; SFX.tap(); rqTippen(b.dataset.rq[0], SA[b.dataset.rq[0]].gruppen()[+b.dataset.rq.slice(1)]); });
}
function saKachelTipp(b) {
  if (saFliegt) return; SFX.tap(); const k = b.dataset.gr[0], g = SA[k].gruppen()[+b.dataset.gr.slice(1)];
  if (g.ab) { saInfo(g.n, `<p>Diese Gruppe mit ${g.idx.length} Personen kommt am <b>${pkTagText(g.ab)}</b> in die Krüge.</p>`); return; }
  saRoll[k] = scrollY; go("albumgruppe", b.dataset.gr);
}
function saLeisteVerdrahten(k) {
  screen.querySelectorAll("#saLeiste [data-sack]").forEach(b => b.onclick = () => { if (saFliegt) return; SFX.tap(); if (+b.dataset.sack === SM_MAX) saGoldsackZeigen(); else saTauschen(k, +b.dataset.sack); });
}
/* ---------- 10.280 Album-Premiere (MiDo 31.12.2026): Beim ersten Start ab dem 1. Januar läuft einmal ein kurzer Film (rund 18 Sekunden, nichts zum Durchklicken):
   das bekannte Album der Bücher, daneben das neue der Personen, ein paar Karten, dann der Weg dorthin (Startseite → Album → Personen) in einer Kopie der eigenen App.
   Keine Gesamtzahl der Personen nennen (MiDo). Wer schon im Album ist, sieht den Film ohne den Weg. Gesehen: pkInit().ah = 3 (1 = altes Fenster vor 10.280, 2 = Film ohne Gestaltung: 10.281 bis 10.294 fehlte das CSS .pf-* in index.html).
   Die Klasse sm-ov hält alle anderen Ankündigungen zurück, die Zurück-Taste drückt data-k="fertig". Bewegt werden nur transform und opacity. ---------- */
const PF_GESEHEN = 3, PF_WEG = 11200, PF_AB = 3.7, PF_TAKT = .72;
const PF_KARTEN = [["noah", 3], ["mose", 3], ["esther", 4], ["david", 3], ["daniel", 4], ["maria", 3], ["petrus", 4]].map(([id, s]) => [PERSONEN.findIndex(p => p[0] === id), s]).filter(x => x[0] >= 0);
const pfNeu = () => pkInit().ah < PF_GESEHEN;
/* Bilder vorher laden, damit keine leere Karte erscheint; ohne Netz false */
function pfBilder() {
  return Promise.race([Promise.all(PF_KARTEN.map(([i]) => new Promise((ja, nein) => { const b = new Image(); b.onload = ja; b.onerror = nein; b.src = `personen/klein/${PERSONEN[i][0]}.webp`; }))).then(() => true, () => false), new Promise(r => setTimeout(() => r(false), 8000))]);
}
/* Kopie der App für den Weg zum Album: Startseite, darüber das Album mit „Bücher“ und mit „Personen“ */
function pfHandy() {
  const w = Math.min(innerWidth, 460), app = $("app"), leiste = $("tabbar"), tafel = (sym, t, x) => `<section class="tafel"><div class="bk-label t-kopf">${sym}<span>${t}</span></div>${x}</section>`;
  const seite = (kl, html) => { const e = document.createElement("div"), a = app.cloneNode(true), l = leiste.cloneNode(true); e.className = "pf-app " + kl; e.append(a, l); a.inert = l.inert = false;
    if (html) { a.querySelector("#screen").innerHTML = html; l.querySelectorAll("[aria-current],.on,.an").forEach(x => { x.removeAttribute("aria-current"); x.classList.remove("on", "an"); }); } return e; };
  const album = k => `${bereichKopf("home", { sym: albumSym("pf" + k), t: "Sammelalbum", sub: saKopfText() })}${tafel(smKrugIc("bronze"), "Krüge", saKrugKarte(k) + `<div class="sa-saecke">${saLeiste()}</div>`)}${tafel(SM_ALBUM_SVG, "Karten", `<div class="um text">${saReiter(k)}</div>${saInhalt(k)}`)}`;
  const h = document.createElement("div"); h.className = "pf-handy"; h.style.setProperty("--b", w + "px"); h.style.setProperty("--p", (250 / w).toFixed(4));
  h.append(seite("p1"), seite("p2 album", album("b")), seite("p3 album", album("p"))); return h;
}
const PF_HAND = `<svg viewBox="0 0 48 60" aria-hidden="true"><path d="M17 6a5 5 0 0 1 10 0v19l12 3.4c4 1.2 6 4.4 5.400 8.600L42 50c-1 5-4.500 8-9.500 8H23c-4 0-7-1.600-9.200-5L4.800 39.500c-1.700-2.600-1-5.300 1.200-6.600 2.300-1.300 5-.7 6.700 1.400L17 39z" fill="#fff" stroke="#1b2a55" stroke-width="2.600" stroke-linejoin="round"/></svg>`;
function saPremiere(zu) {
  if (document.querySelector(".pf-ov")) return;
  smInit().tour = 1;
  const gesehen = () => { if (pfNeu()) { pkInit().ah = PF_GESEHEN; save(); } }; /* 10.288: zählt erst nach 6 Sekunden oder beim Schließen, ein abgebrochener Film kommt wieder */
  const rm = smRm(), ov = document.createElement("div"), mi = (PF_KARTEN.length - 1) / 2, uhren = [], weg = zu && !rm && current === "home", schluss = weg ? 17400 : 9500;
  const buch = (art, sym, t) => `<div class="pf-buch ${art}"><i class="pf-seiten"></i><div class="pf-deckel"><svg viewBox="6 6 24 24" aria-hidden="true">${sym}</svg><b>${t}</b></div></div>`;
  ov.className = "sm-ov pf-ov" + (rm ? " ruhig" : "") + (weg ? " weg" : ""); ov.style.setProperty("--e", schluss / 1000 + "s"); ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Neu: das Sammelalbum der Personen");
  ov.innerHTML = `<div class="pf-sterne" aria-hidden="true"></div><button class="pf-weg" data-k="fertig">Überspringen</button>
    <div class="pf-platz" aria-hidden="true"><div class="pf-buehne"><div class="pf-teil"><div class="pf-strahlen"></div><div class="pf-alben">${buch("alt", SA_IC.b, "Bücher")}${buch("neu", SA_IC.p, "Personen")}<em class="pf-neu">NEU</em></div>
      ${PF_KARTEN.map(([i, s], k) => { const a = k - mi; return `<div class="pf-karte" style="--x:${a * 37}px;--y:${a * a * 7 - 8}px;--w:${a * 7}deg;--von:${k % 2 ? 1 : -1};--d:${PF_AB + k * PF_TAKT}s">${pkKarteHtml(i, s)}</div>`; }).join("")}</div></div></div>
    <div class="pf-text"><div class="t1"><h2>Dein Sammelalbum</h2><p>Die 66 Bücher der Bibel</p></div><div class="t2"><small>Jetzt neu</small><h2>Personen der Bibel</h2><p>Ein zweites Album zum Sammeln</p></div><div class="t3"><small>Personen der Bibel</small><h2>Entdecke sie alle</h2><p>Das ganze Jahr kommen neue dazu${rm ? ". Du findest sie oben beim Album" : ""}.</p></div>${weg ? `<div class="t4"><small>So findest du es</small><h2>Oben aufs Album tippen</h2></div><div class="t5"><small>So findest du es</small><h2>Dann auf „Personen“</h2></div><div class="t6"><small>Fertig</small><h2>Viel Freude beim Sammeln!</h2></div>` : ""}</div>
    <button class="btn primary pf-los">Album ansehen</button><canvas class="sm-fx" aria-hidden="true"></canvas>`;
  document.body.appendChild(ov); document.body.classList.add("spiel-laeuft");
  const q = s => ov.querySelector(s), platz = q(".pf-platz"), buehne = q(".pf-buehne"), staub = smStaub(q(":scope>.sm-fx"));
  if (weg) buehne.append(pfHandy());
  const passen = () => { const r = platz.getBoundingClientRect(); buehne.style.setProperty("--z", Math.min(1.25, r.width / 360, r.height / 400).toFixed(3)); };
  uhren.push(setTimeout(gesehen, 6000));
  const ende = w => { gesehen(); uhren.forEach(clearTimeout); removeEventListener("resize", passen); ov.remove(); document.body.classList.remove("spiel-laeuft"); if (zu && w) go("personen"); };
  const f = (ms, tun) => { if (!rm) uhren.push(setTimeout(() => { if (document.visibilityState === "visible") try { tun(); } catch (e) {} }, ms)); };
  const funken = (x, y, n, kraft, farben) => { const r = buehne.getBoundingClientRect(), z = r.width / 360; staub(r.left + x * z, r.top + y * z, n, farben || ["#fff3b8", "#ffe08a", "#f2c14e", "#fff"], kraft); };
  addEventListener("resize", passen); passen();
  f(200, () => smKlang("flip")); f(2050, () => { smKlang("gold"); funken(270, 200, 70, 6); });
  PF_KARTEN.forEach(([, s], k) => f((PF_AB + k * PF_TAKT) * 1000 + 180, () => { smKlang("flip"); funken(180, 170, 16, 4, s === 4 ? ["#ff8a8a", "#ffd95c", "#5fe0b0", "#7fc8ff", "#c49bff"] : null); }));
  f(9000, () => { smKlang("glanz"); funken(180, 140, 110, 7, ["#ff8a8a", "#ffd95c", "#5fe0b0", "#7fc8ff", "#c49bff", "#fff"]); });
  uhren.push(setTimeout(() => { q(".pf-weg").textContent = "Schließen"; }, rm ? 0 : schluss));
  if (weg) {
    /* Die Hand tippt genau dorthin, wo die Knöpfe in der Kopie stehen */
    const hand = document.createElement("div"); hand.className = "pf-hand"; hand.innerHTML = `<i></i><i></i>${PF_HAND}`; buehne.append(hand);
    f(PF_WEG + 900, () => {
      const r = buehne.getBoundingClientRect(), z = r.width / 360, ort = s => { const e = q(s).getBoundingClientRect(); return `translate(${((e.left + e.width / 2 - r.left) / z).toFixed(1)}px,${((e.top + e.height / 2 - r.top) / z).toFixed(1)}px)`; };
      const A = ort(".p1 #hGoldBtn .mr"), B = ort(".p2 [data-album=p]"), D = 4900, t = x => x / D;
      hand.animate([{ transform: "translate(300px,330px)", opacity: 0, offset: 0 }, { transform: "translate(300px,330px)", opacity: 1, offset: t(250) }, { transform: A, opacity: 1, offset: t(1100) }, { transform: A, opacity: 1, offset: t(2500) }, { transform: B, opacity: 1, offset: t(3300) }, { transform: B, opacity: 1, offset: t(4300) }, { transform: B, opacity: 0, offset: 1 }], { duration: D, easing: "ease-in-out", fill: "both" });
    });
    f(PF_WEG + 2250, () => { SFX.tap(); hand.classList.add("t1"); }); f(PF_WEG + 2500, () => { smKlang("flip"); q(".p2").classList.add("da"); });
    f(PF_WEG + 4450, () => { SFX.tap(); hand.classList.add("t2"); }); f(PF_WEG + 4700, () => { smKlang("silber"); q(".p3").classList.add("da"); });
  }
  q(".pf-weg").onclick = () => { SFX.tap(); ende(false); }; q(".pf-los").onclick = () => { SFX.tap(); ende(true); };
}
/* Startseite und Album: warten, bis andere Fenster weg sind, auf kleine Hinweise höchstens 5 Sekunden (die übrigen kommen nach dem Film, siehe toast).
   Ohne Netz (Bilder fehlen) kommt der Film auf der Startseite beim nächsten Mal. 10.288: im Album wartet er auch, bis ein Krug fertig geöffnet ist. */
let pfWartet = false;
const pfOrt = () => current === "home" ? !!smInit().ah : ["album", "personen"].includes(current);
function saAnkuendigen() {
  if (pfWartet || !pkFrei() || !S.lbName || !pfOrt() || !pfNeu()) return;
  pfWartet = true; const bilder = pfBilder(); let n = 0;
  const belegt = x => saFliegt || document.querySelector(".modal, .sm-ov, .sm-flug, .sm-tour, .truhe-fx, .bwp, .rv-ov, .sb-ov, .pers-ov" + (x || "")) || document.body.classList.contains("spiel-laeuft") || document.visibilityState !== "visible";
  const pruefen = () => {
    if (!pfOrt() || !pfNeu() || gesperrt || ++n > 90) { pfWartet = false; return; }
    if (belegt(n < 5 ? ", .toast" : "")) { setTimeout(pruefen, 800); return; }
    bilder.then(ok => { const home = current === "home"; pfWartet = false; if (home && !ok) return; if (pfOrt() && pfNeu() && !belegt()) saPremiere(home); else saAnkuendigen(); });
  };
  setTimeout(pruefen, current === "home" ? 1500 : 450);
}
/* 10.288 (MiDo 1.1.2027: „Video nicht gesehen“): Beim ersten Öffnen an einem neuen Tag ist die Startseite gezeichnet, bevor die Serverzeit da ist, und zeigt noch den Vortag.
   Kommt die Serverzeit mit einem neuen Tag, die ruhige Startseite einmal neu zeichnen (neue Aufgaben, Ankündigungen, Film). */
function tagNeu() {
  if (current !== "home" || gesperrt || homeTag === today()) return;
  if (document.querySelector(".modal, .sm-ov, .sm-tour, .truhe-fx, .bwp, .rv-ov, .sb-ov, .rbv-ov") || document.body.classList.contains("spiel-laeuft")) { setTimeout(tagNeu, 1500); return; }
  frisch();
}
BQ_UHR.beiNeu(tagNeu); setTimeout(tagNeu, 1000);
function pkKarteZeigen(i) {
  const s = saStufe("p", i), [, n, , stelle, g] = PERSONEN[i];
  const text = !s ? `<p class="muted">${esc(n)} steckt noch in einem der Krüge.</p>` : s === 4 ? `<p class="pers-glanz">Quiz gelöst: Regenbogen-Glanz!</p>`
    : s === 3 ? "" : `<p class="small muted">Nächste Stufe: ${SM_STUFE[s + 1]}, über Krüge oder das Säckchen.</p>`;
  const lesen = `<a class="ad-link sa-lesen" href="${rqLink(stelle)}" target="_blank" rel="noopener">${esc(stelle)} lesen ›</a>`;
  const d = modal(`<div class="pers-gross">${pkKarteHtml(i, s, true)}</div><p class="pers-gr">${esc(PK_GRUPPEN[g][0])}</p>${text}${s ? lesen : ""}<button class="btn primary" data-close="zu">Schließen</button>`);
  d.dataset.frei = "1"; d.classList.add("pers-modal");
}

/* ---------- Säckchen: tauschen und Goldsack ---------- */
/* Auswahl mit großen Karten über den ganzen Bildschirm. teile = [{ t: Überschrift, k: Album, idx: Karten, s: Stufe }] */
function saWaehler(titel, text, teile, f) {
  const ov = document.createElement("div"); ov.className = "pers-ov sa-wahl"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", titel);
  ov.innerHTML = `<div class="pers-ov-in"><div class="sa-wk"><div><h2>${titel}</h2><p>${text}</p></div><button class="pers-x" data-k="zu" aria-label="Schließen">×</button></div>${teile.filter(x => x.idx.length).map(x => `${x.t ? `<b class="sa-wt">${x.t}</b>` : ""}<div class="sm-raster sa-raster" data-k0="${x.k}">${x.idx.map(i => SA[x.k].karte(i, x.s)).join("")}</div>`).join("")}</div>`;
  document.body.appendChild(ov); document.body.classList.add("spiel-laeuft");
  const zu = () => { ov.remove(); document.body.classList.remove("spiel-laeuft"); };
  ov.querySelector("[data-k=zu]").onclick = () => { SFX.tap(); zu(); };
  ov.querySelectorAll(".sa-raster").forEach(r => saKartenWaehlen(r, r.dataset.k0, i => { SFX.tap(); zu(); f(r.dataset.k0, i); }));
}
/* 10.158 (MiDo): Ein Tausch hebt immer zuerst eine Karte im Album, ohne Rückfrage. Erst wenn alle offenen Karten beider Alben die nächste Stufe haben,
   wandert das Ergebnis von selbst ins nächste Säckchen: 4 Bronze → 1 Silber, 4 Silber → 1 Goldkarte im Goldsack */
const saHebbar = r => ["b", "p"].flatMap(k => saOffen(k).filter(i => saStufe(k, i) === r).map(i => [k, i]));
const saAlleUeber = r => ["b", "p"].every(k => saOffen(k).every(i => saStufe(k, i) > r));
/* Welche Goldkarte in den Sack kommt, hängt nur an den Zählern: Zwei Geräte wählen dieselbe, beim Zusammenführen zählt sie einmal */
function saSackKarte() {
  const l = ["b", "p"].flatMap(k => saOffen(k).map(i => [k, i])), nr = ["b", "p"].reduce((x, k) => x + (SA[k].init().ba[2] | 0), 0) / SM_TAUSCH[2], c = l[Math.floor(nr) * 7 % l.length];
  saGoldDazu(...c);
}
function saAutoTausch() {
  if (saFliegt || smInit().offen) return;
  const n = [0, 0, 0];
  [1, 2].forEach(r => { while (saSackEcht(r) >= SM_TAUSCH[r] && saAlleUeber(r)) {
    saSackNehmen(r, SM_TAUSCH[r]); n[r]++;
    if (r === 1) { const m = smInit(); m.be[2] = (m.be[2] | 0) + 1; }
    else saSackKarte();
  } });
  if (!n[1] && !n[2]) return;
  save(); toast(n[2] ? `${SM_GOLDSACK}<b>${n[2] * SM_TAUSCH[2]} Silber → ${n[2]} Gold im Goldsack</b>` : `<b>${n[1] * SM_TAUSCH[1]} Bronze → ${n[1]} Silber im Säckchen</b>`);
}
function saTauschen(k, r) {
  const n = saSackEcht(r), N = SM_TAUSCH[r], wahl = saHebbar(r), S1 = SM_STUFE[r], S2 = SM_STUFE[r + 1];
  if (n < N || !wahl.length) { saInfo(`${S1}-Säckchen · ${n < N ? `${n}/${N}` : smSackZahl(n)}`, `<p>Hier landen doppelte ${S1}karten aus beiden Alben und alte ${S1}karten, wenn eine bessere kommt.</p>${n < N ? `<p>Mit <b>${N}</b> davon machst du eine ${S1}karte im Album zu <b>${S2}</b>.</p>` : `<p>Im Album ist gerade keine ${S1}karte, die <b>${S2}</b> werden kann. Deine Karten warten hier auf die nächste.</p>`}<p>Sind alle Karten mindestens ${S2}, werden aus ${N} ${S1} von selbst <b>${r === 2 ? "1 Goldkarte im Goldsack" : "1 Silberkarte im Säckchen"}</b>.</p>`); return; }
  if (wahl.length === 1) { saTauschTun(wahl[0][0], r, wahl[0][1]); return; }
  saWaehler(`${N} ${S1} → 1 ${S2}`, `Welche Karte soll <b>${S2}</b> werden?`, (k === "p" ? ["p", "b"] : ["b", "p"]).map(x => ({ t: SA[x].name, k: x, idx: wahl.filter(y => y[0] === x).map(y => y[1]), s: r })), (k2, i) => saTauschTun(k2, r, i));
}
function saTauschTun(k, r, i) {
  const m = SA[k].init(); if (saSackEcht(r) < SM_TAUSCH[r] || m.album[i] !== r) return;
  saSackNehmen(r, SM_TAUSCH[r]); m.album[i] = r + 1; save();
  smVerschmelzen(r, k === "b" ? i : 66 + i, () => { if (["album", "personen"].includes(current)) frisch(); saGruppenPruefen(); smHud(0); }, SA_KRUG);
}
/* Eine Goldkarte aus dem Sack ausgeben, die mit den meisten Doppelten. Ergebnis: Karte („b12“) oder leer */
function saGoldNehmen() {
  const l = ["b", "p"].flatMap(k => saGoldRest(k).map(([i, n]) => [k, i, n])).sort((a, b) => b[2] - a[2]); if (!l.length) return "";
  const [k, i] = l[0], m = SA[k].init(); m.gx[i] = (m.gx[i] | 0) + 1; return k + i;
}
function saGruppenPruefen() { smNeuBanner(smGruppenPruefen()); pkGruppenPruefen(); }
function saGoldsackZeigen() {
  const n = saGoldsack();
  modal(`<div class="smt-info gs-info"><h2>${SM_GOLDSACK} Goldsack</h2><p>Für das Regenbogen-Quiz auf Stapeln, die ganz in Gold sind</p><div class="rq-hilfe"><span><b>Quiz starten</b><small>1 neues am Tag, Wiederholen kostet nichts</small></span>${rqPreis()}</div>${smGoldTopf(n)}<p class="small muted">Hier landen deine doppelten Goldkarten. Jede zählt gleich.</p></div><button class="btn primary" data-close>Schließen</button>`).dataset.frei = "1";
}

/* ---------- Einsortieren (10.261, MiDos Wahl „Kachel öffnet sich“): Die Karte schwebt über den Kacheln, ihre Kachel leuchtet und wird zur Seite der Gruppe,
   dann landet die Karte genau auf ihrem Platz. Die abgelöste Karte rutscht hervor und wandert ins Säckchen. Zuerst die Bücher, dann die Personen.
   Doppelte tippen ihren Platz an, wenn die Gruppe gerade offen ist, sonst fliegen sie direkt ins Säckchen. Plätze werden in jedem Bild neu gemessen.
   10.291 (MiDo 1.1.2027): Mit „Bewegung reduzieren“ (rm) sprang die Karte sofort auf ihren Platz, die Seite der Gruppe war nur 0,2 Sekunden zu sehen. Jetzt gleitet sie auch dort
   in Ruhe bis auf ihren Platz, nur ohne Drehen, Zoom der Kachel, Ringe und Wackeln. ---------- */
const SA_KB = 122, SA_KH = 171; /* Grundmaß der fliegenden Karte */
const saMix = (a, b, x) => a + (b - a) * x, saGrenze = (x, a, b) => Math.min(b, Math.max(a, x)), saTeilZeit = (x, a, b) => saGrenze((x - a) / (b - a), 0, 1);
const saSanft = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, saRaus = x => 1 - Math.pow(1 - x, 3), saWelle = x => .5 - Math.cos(Math.PI * x) / 2;
const saFeder = x => x >= 1 ? 1 : 1 - Math.exp(-6 * x) * Math.cos(9 * x) * (1 - x); /* schwingt kurz über und steht dann */
function saEinsortieren(zug) {
  const rm = smRm(), l = zug.slice().sort((a, b) => a.i - b.i).map(c => { const [k, i] = saTeil(c.i); return { ...c, k, i, c0: c.i, gi: k === "b" ? ALL[i].gi : PERSONEN[i][4] }; });
  if (!l.length) { go("album"); return; }
  saVor = {}; saFehlt = {}; saFliegt = true;
  const sack = c => c.s === SM_MAX ? "g" : c.k + c.s;
  l.forEach(c => { if (c.d) saFehlt[sack(c)] = (saFehlt[sack(c)] | 0) + 1; else { saVor[c.k + c.i] = c.v | 0; if (c.a) saFehlt[c.k + c.v] = (saFehlt[c.k + c.v] | 0) + 1; } });
  const ov = document.createElement("div"); ov.className = "sm-flug sa-flug";
  ov.innerHTML = `<div class="saf-dim"></div><div class="saf-strahl"></div><div class="saf-schein"></div><div class="saf-spur"></div><div class="saf-spur"></div><div class="saf-spur"></div><div class="saf-ring"></div><div class="saf-glanz"><i></i></div><canvas class="saf-fx"></canvas>
    <div class="saf-zeile"><p class="saf-text" aria-live="polite"></p><button class="btn ghost saf-weg">Überspringen</button></div><div class="saf-ablage" aria-hidden="true"><div class="sa-saecke"></div></div>`;
  const tor = document.createElement("div"); tor.className = "saf-tor"; tor.innerHTML = `<img alt="" decoding="async">`; /* liegt unter Fußleiste und Karten, darum neben der Schicht */
  document.body.append(tor, ov); document.body.classList.add("sa-fliegt");
  const q = s => ov.querySelector(s), torB = tor.firstChild, strahl = q(".saf-strahl"), schein = q(".saf-schein"), spur = [...ov.querySelectorAll(".saf-spur")], ring = q(".saf-ring"), glanz = q(".saf-glanz"), text = q(".saf-text"), ablage = q(".saf-ablage"), saecke = q(".saf-ablage .sa-saecke");
  let ende = false, offen = ""; /* offen = Gruppe, deren Seite gerade zu sehen ist („b0“) */
  const abschluss = () => { if (ende) return; ende = true; saFliegt = false; saVor = {}; saFehlt = {}; tor.remove(); document.body.classList.remove("sa-fliegt"); screen.getAnimations().forEach(a => a.cancel()); screen.style.opacity = "";
    const hier = ["album", "personen", "albumgruppe"].includes(current); if (current === "albumgruppe") { saRoll[saGr[0]] = 0; go(SA[saGr[0]].ansicht); } else if (hier) { frisch(); scrollTo({ top: 0, behavior: rm ? "auto" : "smooth" }); }
    if (rm) ov.remove(); else { ov.style.pointerEvents = "none"; ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: "forwards" }).onfinish = () => ov.remove(); setTimeout(() => ov.remove(), 400); }
    toast(`${SM_ALBUM_SVG}<div><b>Ins Album sortiert</b><div class="small muted">${smZugText(zug)}</div></div>`); saGruppenPruefen(); smHud(0); };
  q(".saf-weg").onclick = () => { SFX.tap(); abschluss(); };
  /* Bewegung über ms, f bekommt 0–1. Nach „Überspringen“ endet jede Bewegung sofort, der Ablauf geht dann nicht weiter */
  const lauf = (ms, f) => new Promise(fertig => { if (ms <= 0) { f(1); fertig(); return; } let t0 = 0;
    const bild = t => { if (ende) return; if (!["album", "personen", "albumgruppe"].includes(current)) { abschluss(); return; } t0 = t0 || t; const p = Math.min(1, (t - t0) / ms); f(p); if (p < 1) requestAnimationFrame(bild); else fertig(); }; requestAnimationFrame(bild); });
  const pause = ms => new Promise(f => setTimeout(() => { if (!ende) f(); }, ms));

  /* Freie Fläche zwischen Kopfzeile und Ablage, W und H des Bildschirms */
  const W = innerWidth, H = innerHeight, leiste = $("tabbar") && $("tabbar").getBoundingClientRect(), fuss = leiste && leiste.height ? leiste.top : H - 8;
  ov.style.setProperty("--fuss", H - fuss + "px");
  const hud = document.querySelector(".hud"), oben = hud ? Math.max(0, hud.getBoundingClientRect().bottom) : 0, aR = (() => { ablage.style.transform = "none"; const r = ablage.getBoundingClientRect(); ablage.style.transform = ""; return r; })(), unten = q(".saf-zeile").getBoundingClientRect().top - 6, mitteX = W / 2;
  const S1 = Math.min(1.12, (unten - oben) * .42 / SA_KH), haltU = () => [mitteX, unten - SA_KH * S1 / 2 - 4, S1]; /* Haltepunkt auf der Gruppenseite */
  const fx = q(".saf-fx"), staub = smStaub(fx), farben = c => c.s === 3 ? ["#fff7cf", "#ffd45e", "#f2a92e"] : c.s === 2 ? ["#ffffff", "#dcebff", "#9fc4ff"] : ["#ffe0bd", "#f0a868", "#ffffff"];
  tor.style.top = oben + "px"; tor.style.height = H - oben + "px";

  const setze = (e, x, y, s, rz = 0, ry = 0, rx = 0) => { e.style.transform = `translate3d(${x - SA_KB / 2}px,${y - SA_KH / 2}px,0) scale(${s}) rotateZ(${rz}deg) rotateX(${rx}deg) rotateY(${ry}deg)`; };
  const mitte = e => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height }; };
  const lage = (c, x, y, s, rz, ry, rx, hoehe) => { if (rm) rz = ry = rx = 0; c.x = x; c.y = y; c.sc = s; setze(c.fl, x, y, s, rz, ry, rx); setze(c.sch, x + hoehe * 8, y + 5 + hoehe * 28, s, rz); c.sch.style.opacity = .5 - hoehe * .15; };
  const karte = (k, i, s, rueck) => { const e = document.createElement("div"); e.className = "saf-k"; e.innerHTML = `<div>${SA[k].karte(i, s)}</div>${rueck ? `<div class="saf-rueck">${SA_KRUG.ruecken}</div>` : ""}`; e.querySelectorAll("img").forEach(b => b.loading = "eager"); return e; };
  const zeigeSaecke = () => { saecke.innerHTML = saLeiste(); const e = $("saLeiste"); if (e) e.innerHTML = saLeiste(); const z = $("rqZeile"); if (z) { z.outerHTML = rqZeile(SA.b.ansicht === current ? "b" : "p"); $("rqZeile").onclick = () => { if (saFliegt) return; SFX.tap(); rqZeileTippen(SA.b.ansicht === current ? "b" : "p"); }; } };
  const sackZiel = r => { const e = saecke.querySelector(`[data-sack="${r}"]`), m = mitte(e); return { e, x: m.x - m.w * .25, y: m.y }; };
  const hops = (e, von = 1.18) => { if (e && !rm) e.animate([{ transform: `scale(${von})` }, { transform: "scale(1)" }], { duration: 420, easing: "cubic-bezier(.3,1.6,.5,1)" }); };
  const kachel = c => screen.querySelector(`[data-gr="${c.k + c.gi}"]`), platz = c => screen.querySelector(`:is(.sa-raster,.sa-alle) [data-i="${c.i}"]`), gruppe = c => SA[c.k].gruppen()[c.gi];
  const rolle = y => scrollTo({ top: y, behavior: "instant" });
  /* Seite so rollen, dass e auf der Höhe zielY steht; Ergebnis: Funktion für den Verlauf 0–1 */
  const rollen = (e, zielY) => { const von = scrollY, r = mitte(e), max = document.documentElement.scrollHeight - innerHeight, bis = saGrenze(von + r.y - zielY, 0, Math.max(0, max)); return p => { if (Math.abs(bis - von) > 1) rolle(saMix(von, bis, p)); }; };

  /* Anfang: Karten liegen wie nach dem Krug, dann auf dem Stapel links in der Ablage */
  l.forEach((c, n) => { c.sch = document.createElement("div"); c.sch.className = "saf-sch"; c.fl = karte(c.k, c.i, c.s, true); ov.append(c.sch, c.fl); c.fl.style.zIndex = 30 - n; c.sch.style.zIndex = 9; const [x, y] = SA_KRUG.platz(zug.findIndex(z => z.i === c.c0), l.length); c.start = [mitteX + x, H * .47 + y]; lage(c, c.start[0], c.start[1], .97, 0, 0, 0, 0); });
  const stapel = pl => [aR.left + 36 + pl * 9, aR.top + aR.height / 2, .27, -8 + pl * 7];
  zeigeSaecke();
  const anfang = () => { const kn = q(".saf-dim"); return lauf(760, p => { kn.style.opacity = .8 * (1 - saTeilZeit(p, .2, 1)); ablage.style.transform = `translateY(${(1 - saRaus(saTeilZeit(p, 0, .6))) * 190}px)`;
    l.forEach((c, n) => { const e = saSanft(saTeilZeit(p, n * .08, .7 + n * .08)), z = stapel(n), b = Math.sin(e * Math.PI); lage(c, saMix(c.start[0], z[0], e), saMix(c.start[1], z[1], e) - b * 40, saMix(.97, z[2], e), z[3] * e, 0, 0, b * .5); }); }); };
  const nachruecken = n => { l.slice(n).forEach((c, pl) => { const z = stapel(pl), v = [c.x, c.y]; lauf(260, p => { const e = saRaus(p); lage(c, saMix(v[0], z[0], e), saMix(v[1], z[1], e), z[2], z[3], 0, 0, 0); }); }); };

  const beschriften = c => { const g = gruppe(c); text.style.setProperty("--c", SM_RC[c.s]); text.innerHTML = `<b>${esc(SA[c.k].titel(c.i))}</b><small>${c.d ? `doppelt, ab in${c.s < SM_MAX ? "s Säckchen" : " den Goldsack"}` : `${g.n} · ${c.v ? `${SM_STUFE[c.v]} wird ${SM_STUFE[c.s]}` : `neu in ${SM_STUFE[c.s]}`}`}</small>`; if (!rm) text.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "ease-out" }); };
  const leuchten = (c, x, y, an) => { schein.style.background = `radial-gradient(circle,${SM_RC[c.s]}b8,${SM_RC[c.s]}30 42%,#0000 68%)`; schein.style.transform = `translate3d(${x - 170}px,${y - 170}px,0)`; schein.style.opacity = an * (c.s === 3 ? .95 : .6);
    if (c.s === 3 && !rm) { strahl.classList.remove("frei"); strahl.style.opacity = an * .8; strahl.style.transform = `translate3d(${x - 240}px,${y - 240}px,0) rotate(${performance.now() / 45 % 360}deg)`; } };
  /* Karte vom Stapel hochheben und dabei umdrehen */
  const heben = (c, ziel, rollF) => { const [zx, zy, zs] = ziel, v = [c.x, c.y, c.sc]; c.fl.style.zIndex = 40; c.sch.style.zIndex = 29; smKlang("flip");
    return lauf(620, p => { const e = saRaus(p); if (rollF) rollF(saSanft(p)); lage(c, saMix(v[0], zx, e), saMix(v[1], zy, e) - Math.sin(e * Math.PI) * 26, saMix(v[2], zs, rm ? e : saFeder(p)), -8 * (1 - e), -200 * (1 - e), 0, e); leuchten(c, c.x, c.y, saTeilZeit(p, .3, 1)); }); };

  /* Das Tor: das Bild der Kachel wächst von ihrem Platz über die ganze Fläche (t = 0–1) */
  const torSetzen = (r, t) => { const gr = Math.max(W, H - oben) * 1.12, s = saMix(r.w / gr, 1, t), x = saMix(r.x, mitteX, t), y = saMix(r.y, oben + (H - oben) / 2, t) - oben; torB.style.width = torB.style.height = gr + "px"; torB.style.borderRadius = 13 / (r.w / gr) * (1 - t * .75) + "px"; torB.style.transform = `translate3d(${x - gr / 2}px,${y - gr / 2}px,0) scale(${s})`; };
  const oeffnen = async c => {
    const key = c.k + c.gi, k = kachel(c), h = haltU(); let r = mitte(k); torB.src = k.querySelector("img").src;
    const v = [c.x, c.y, c.sc]; tor.style.opacity = rm ? 0 : 1; smKlang("plopp");
    const mit = p => { const e = saSanft(p); lage(c, saMix(v[0], h[0], e), saMix(v[1], h[1], e), saMix(v[2], h[2], e), 0, Math.sin(e * Math.PI) * -14, 0, 1); leuchten(c, c.x, c.y, 1); };
    await lauf(430, p => { if (!rm) torSetzen(r, saSanft(p)); screen.style.opacity = 1 - saTeilZeit(p, .25, .8); mit(p * .6); });
    go("albumgruppe", key); offen = key; const z = platz(c); if (z) rollen(z, zielY())(1); if (!rm) screen.animate([{ transform: "scale(.94)" }, { transform: "none" }], { duration: 340, easing: "cubic-bezier(.2,.8,.3,1)" });
    if (!rm) screen.style.opacity = ""; await lauf(300, p => { if (rm) screen.style.opacity = p; else tor.style.opacity = 1 - saWelle(p); mit(.6 + p * .4); }); tor.style.opacity = 0; screen.style.opacity = "";
  };
  const schliessen = async () => {
    const c = l.find(x => x.k + x.gi === offen); if (!c) return; const g = gruppe(c); torB.src = `personen/klein/${g.bild}.webp`; try { await Promise.race([torB.decode(), new Promise(f => setTimeout(f, 300))]); } catch (e) {} if (ende) return;
    torSetzen({ x: 0, y: 0, w: 100, h: 100 }, 1); await lauf(170, p => { if (rm) screen.style.opacity = 1 - p; else tor.style.opacity = p; });
    go(SA[c.k].ansicht); offen = ""; const k = kachel(c); rollen(k, kachelY())(1);
    { screen.style.opacity = 0; await lauf(400, p => { if (!rm) torSetzen(mitte(k), 1 - saSanft(p)); screen.style.opacity = saTeilZeit(p, .3, .8); }); } screen.style.opacity = ""; tor.style.opacity = 0; hops(k.closest(".sa-kw"), 1.1);
  };
  const kachelY = () => oben + (unten - oben) * .74, zielY = () => oben + (unten - oben) * .36;

  /* Flug im Bogen auf den Platz: Anlauf, Schweben, zuletzt drückt sich die Karte hinein */
  const flug = async (c, zielF, ms) => {
    const v = [c.x, c.y, c.sc]; let z = zielF(), qx = v[0], qy = v[1]; if (!z) return; const seite = rm ? 0 : z.x < W / 2 ? 60 : -60, spurAn = !rm;
    spur.forEach(e => { e.style.background = `radial-gradient(circle,${SM_RC[c.s]}cc,${SM_RC[c.s]}00 70%)`; }); const weg = [];
    await lauf(ms, p => { z = zielF() || z; const t = saWelle(p), u = 1 - t, cx = saMix(v[0], z.x, .35) + seite, cy = rm ? saMix(v[1], z.y, .5) : Math.max(oben + 40, Math.min(v[1], z.y) - 95), x = u * u * v[0] + 2 * u * t * cx + t * t * z.x, y = u * u * v[1] + 2 * u * t * cy + t * t * z.y, w = z.w / SA_KB, druck = saTeilZeit(p, .82, 1);
      const s = saMix(saMix(v[2], w * 1.2, saRaus(saTeilZeit(p, 0, .85))), w, druck * druck * druck), rz = saGrenze((x - qx) * 2.2, -16, 16) * (1 - druck), rx = saGrenze((qy - y) * 2.4, -24, 24) * (1 - druck); qx = x; qy = y;
      lage(c, x, y, s, rz, Math.sin(t * Math.PI) * 18, rx, 1 - t * t * t); leuchten(c, x, y, 1 - saTeilZeit(p, .4, 1));
      if (spurAn) { weg.unshift([x, y, s]); spur.forEach((e, n) => { const a = weg[Math.min(weg.length - 1, 4 + n * 4)]; e.style.opacity = Math.sin(p * Math.PI) * (.55 - n * .13); e.style.transform = `translate3d(${a[0] - 70}px,${a[1] - 70}px,0) scale(${a[2] * (1 - n * .2)})`; }); if (p > .08 && p < .9) staub(x + (Math.random() - .5) * 70 * s, y + (Math.random() - .5) * 90 * s, 1, farben(c), .7); }
    });
    spur.forEach(e => e.style.opacity = 0); schein.style.opacity = 0; strahl.style.opacity = 0;
  };
  const rahmen = (c, z) => { if (rm) return; const B = z.w, Hh = z.h, set = e => Object.assign(e.style, { left: z.x - B / 2 + "px", top: z.y - Hh / 2 + "px", width: B + "px", height: Hh + "px" });
    const welle = (d, a) => { const e = ring.cloneNode(); set(e); e.style.borderColor = SM_RC[c.s]; ov.appendChild(e); e.animate([{ transform: "scale(1)", opacity: a }, { transform: `scale(${1 + 150 / B},${1 + 150 / Hh})`, opacity: 0 }], { duration: 620, delay: d, easing: "cubic-bezier(.2,.7,.3,1)", fill: "both" }).onfinish = () => e.remove(); }; welle(0, .95); if (c.s === 3) welle(150, .7);
    set(glanz); glanz.style.boxShadow = `0 0 0 3px ${SM_RC[c.s]},0 0 24px 5px ${SM_RC[c.s]}`; glanz.animate([{ opacity: 1 }, { opacity: 1, offset: .5 }, { opacity: 0 }], { duration: 1100 }); glanz.firstChild.animate([{ transform: "translateX(-130%) skewX(-14deg)" }, { transform: "translateX(330%) skewX(-14deg)" }], { duration: 620, delay: 160, easing: "ease-in-out", fill: "backwards" });
    if (c.s === 3) { strahl.classList.add("frei"); strahl.style.opacity = 0; strahl.animate([{ opacity: .9, transform: `translate3d(${z.x - 240}px,${z.y - 240}px,0) scale(.5)` }, { opacity: .8, transform: `translate3d(${z.x - 240}px,${z.y - 240}px,0) scale(1) rotate(14deg)`, offset: .4 }, { opacity: 0, transform: `translate3d(${z.x - 240}px,${z.y - 240}px,0) scale(1.05) rotate(30deg)` }], { duration: 1200 }); } };
  const nachbarn = (c, z, kraft) => { if (rm) return; screen.querySelectorAll(":is(.sa-raster,.sa-alle) [data-i]").forEach(e => { if (+e.dataset.i === c.i) return; const m = mitte(e), dx = m.x - z.x, dy = m.y - z.y, d = Math.hypot(dx, dy); if (d > 270 || !d) return; const f = kraft * 110 / d; e.animate([{ transform: "none" }, { transform: `translate(${dx / d * f}px,${dy / d * f}px)`, offset: .3 }, { transform: "none" }], { duration: 520, easing: "ease-out" }); }); };
  const insSaeckchen = async (c, e, r, v, key) => { /* e fliegt klein ins Säckchen r, der Zähler steigt bei der Ankunft */
    await lauf(700, p => { const z = sackZiel(r), t = saSanft(p), b = Math.sin(p * Math.PI); setze(e, saMix(v[0], z.x, t) + b * 20, saMix(v[1], z.y, t) - b * (c.d ? 60 : 8), saMix(v[2], .13, t), rm ? 0 : b * 20); });
    e.remove(); saFehlt[key]--; zeigeSaecke(); const z = sackZiel(r); hops(z.e); staub(z.x, z.y, 12, [SM_RC[r], "#ffffff"], 1.6);
  };
  const landen = async c => {
    let p0 = platz(c); if (!p0) { c.fl.remove(); c.sch.remove(); delete saVor[c.k + c.i]; return; }
    if (c.d) { const z = mitte(p0); nachbarn(c, z, 3); hops(p0, .95); smKlang("flip"); c.sch.remove(); await insSaeckchen(c, c.fl, c.s, [z.x, z.y, z.w / SA_KB], sack(c)); return; }
    delete saVor[c.k + c.i]; const t = document.createElement("div"); t.innerHTML = SA[c.k].karte(c.i, c.s); const neu = t.firstElementChild; neu.querySelectorAll("img").forEach(b => b.loading = "eager"); p0.replaceWith(neu);
    const g = gruppe(c), da = g.idx.filter(i => saStufe(c.k, i)).length, b = document.createElement("div"); b.innerHTML = saBalken(c.k, g.idx); [".sa-band", ".sa-leg"].forEach(s => { const e = screen.querySelector(s); if (e) e.replaceWith(b.querySelector(s)); }); const zahl = screen.querySelector(".sa-kopf>span"); if (zahl) { zahl.textContent = `${da} von ${g.idx.length}`; if (!c.v) hops(zahl, 1.25); }
    if (c.k === "b") { const e = screen.querySelector(`#saGr-b${c.gi} .sm-gk>span`); if (e) { e.textContent = saZahl("b", g); if (!c.v) hops(e, 1.25); } }
    const z = mitte(neu); c.sch.remove(); smKlang("flip"); smVibr(c.s === 3 ? [40, 30, 70] : 20); if (c.s === 3) smKlang("gold"); else if (c.s === 2) smKlang("silber");
    rahmen(c, z); nachbarn(c, z, 10); staub(z.x, z.y, c.s === 3 ? 80 : c.s === 2 ? 44 : 24, farben(c), c.s === 3 ? 4.6 : 3); if (!rm) neu.animate([{ transform: "scale(1)" }, { transform: "scale(.93)", offset: .25 }, { transform: "scale(1.035)", offset: .6 }, { transform: "scale(1)" }], { duration: 360, easing: "ease-out" });
    if (c.a) { /* die alte Karte liegt unter der neuen und rutscht hervor */ const alt = karte(c.k, c.i, c.v); alt.style.zIndex = 35; ov.appendChild(alt); setze(alt, z.x, z.y, z.w / SA_KB); setTimeout(() => c.fl.remove(), 420); await pause(140); await insSaeckchen(c, alt, c.v, [z.x, z.y, z.w / SA_KB], c.k + c.v); }
    else { c.fl.remove(); await pause(c.s === 3 ? 900 : 650); }
  };

  (async () => {
    go(SA[l[0].k].ansicht); await anfang();
    for (let n = 0; n < l.length; n++) {
      const c = l[n], key = c.k + c.gi; if (ende) return;
      if (c.d && key !== offen) { /* doppelt und die Gruppe ist zu: kurz zeigen, dann ins Säckchen */ beschriften(c); nachruecken(n + 1); await heben(c, haltU()); await pause(180); schein.style.opacity = strahl.style.opacity = 0; c.sch.remove(); smKlang("flip"); await insSaeckchen(c, c.fl, c.s, [c.x, c.y, c.sc], sack(c)); continue; }
      if (c.k === "b") { /* 10.296: Bücher liegen alle auf einer Seite, die Karte fliegt ohne Zwischenseite auf ihren Platz */
        if (current !== "album") go("album"); beschriften(c); nachruecken(n + 1); const z = platz(c); await heben(c, haltU(), z ? rollen(z, zielY()) : null); await pause(200);
      } else if (key !== offen) {
        if (offen) await schliessen(); if (current !== SA[c.k].ansicht) { go(SA[c.k].ansicht); if (!rm) screen.animate([{ transform: "translateX(40px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 260, easing: "ease-out" }); }
        const k = kachel(c); beschriften(c); nachruecken(n + 1); if (!k) { c.fl.remove(); c.sch.remove(); delete saVor[c.k + c.i]; continue; }
        const rf = rollen(k, kachelY()), kr = mitte(k), nachher = saGrenze(scrollY + kr.y - kachelY(), 0, Math.max(0, document.documentElement.scrollHeight - innerHeight)), ky = kr.y - (nachher - scrollY), s0 = Math.min(S1, 1.1), y0 = Math.max(oben + SA_KH * s0 / 2 + 2, ky - kr.h / 2 - 12 - SA_KH * s0 / 2);
        await heben(c, [mitteX, y0, s0], rf); k.classList.add("sa-ziel"); await pause(420); await oeffnen(c);
      } else { beschriften(c); nachruecken(n + 1); await heben(c, haltU(), rollen(platz(c), zielY())); }
      const ziel = platz(c); if (ziel) { ziel.classList.add("sa-platz"); ziel.style.setProperty("--zc", SM_RC[c.s]); } await pause(200);
      await flug(c, () => { const e = platz(c); return e ? mitte(e) : null; }, 820); if (ziel) ziel.classList.remove("sa-platz"); await landen(c);
    }
    await pause(260); if (offen) await schliessen(); await pause(350); abschluss();
  })().catch(e => { abschluss(); throw e; });
}
try { smHud(0); } catch (e) {} /* der rote Punkt und der Weg zum Album kennen jetzt die gemischten Krüge */
