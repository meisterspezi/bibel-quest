/* Bibelbuch-Quest – 10.153: gemeinsames Sammelalbum für die 66 Bücher und die Personen der Bibel (ab PK_START, vorher bleibt die Ansicht aus sammel.js)
   - Ein Krug für beide Alben: 3 am Tag, darin Bücher und Personen gemischt, fehlende Karten zuerst. Ist ein Album ganz in Gold, kommen nur noch Karten des anderen.
   - Beide Alben sehen gleich aus: Reiter, Stufen-Balken, Säckchen, Bildkacheln je Gruppe. Tippen öffnet die Gruppe mit großen Karten.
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
function saReiter(an) {
  return ["b", "p"].map(k => { const n = SA[k].zahl(), da = saOffen(k).filter(i => saStufe(k, i)).length;
    return `<button role="tab" aria-selected="${k === an}" aria-label="${SA[k].name}: ${da} von ${n}" data-album="${k}"><span>${SA[k].name}</span><em>${da}/${n}</em></button>`; }).join("");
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

/* ---------- Ansichten: Album mit Bildkacheln, Gruppe mit großen Karten ---------- */
const saRoll = {}; /* Scroll-Stand der Kacheln, damit man nach einer Gruppe an derselben Stelle weitersieht */
let saGr = "b0", saVon = "";
function saAnsicht(k) {
  saAutoTausch(); const m = smInit(), gr = SA[k].gruppen();
  /* 10.221 (MiDo 28.12.2026): Schild und Tafeln wie Laden, Rangliste und Arena. arcTafeln() macht aus den Zwischentiteln die Tafeln. */
  screen.innerHTML = `${bereichKopf("home", { sym: albumSym("ba"), t: "Sammelalbum", sub: saKopfText() })}
    ${bkLabelSym(smKrugIc("bronze"), "Krüge")}
    ${saKrugKarte(k)}
    <div class="sa-saecke" id="saLeiste">${saLeiste()}</div>
    ${bkLabelSym(SM_ALBUM_SVG, "Karten")}
    <div class="um text" id="saReiter" role="tablist" aria-label="Alben">${saReiter(k)}</div>
    ${saKacheln(k, gr)}`;
  wireGo(); saVerdrahten(k);
  if (saVon === SA[k].ansicht) scrollTo(0, saRoll[k] | 0); saVon = "";
  if (saFliegt) return;
  if (m.offen) { smKrugBuehne(m.offen, true); return; }
  if (!pkInit().ah) setTimeout(() => { if (["album", "personen"].includes(current) && !document.querySelector(".modal, .sm-ov, .pers-ov")) saErklaerung(); }, 450);
}
VIEWS.personen = () => { if (!pkFrei()) { go("album"); return; } saAnsicht("p"); };
VIEWS.albumgruppe = arg => {
  if (!pkFrei()) { go("album"); return; }
  if (/^[bp]\d+$/.test(arg || "")) saGr = arg;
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
  klick("saKrugKn", () => oeffnen()); klick("saGeschenkKn", () => saKrugFenster(() => oeffnen("geschenk"))); klick("saSpielen", () => go("spielen"));
  screen.querySelectorAll("[data-album]").forEach(b => b.onclick = () => { if (saFliegt || b.dataset.album === k) return; SFX.tap(); go(SA[b.dataset.album].ansicht); });
  saKachelnVerdrahten(screen);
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
function saErklaerung(zu) {
  pkInit().ah = 1; smInit().tour = 1; save();
  modal(`<div class="smt-info pers-neu"><div class="label">Neu ab 1. Januar</div><h2>Personen der Bibel</h2><div class="pers-neu-k">${[7, 8, 3].map((i, j) => pkKarteHtml(i, [2, 4, 3][j])).join("")}</div>
    <p><b>Zwei Alben, ein Krug:</b> In jedem Krug stecken jetzt Bücher und Personen. Fehlende Karten kommen zuerst.</p><p><b>Das ganze Jahr:</b> Alle zwei Wochen startet eine neue Gruppe, bis alle ${PERSONEN.length} Personen da sind.</p><p><b>Regenbogen-Quiz:</b> Ist ein Stapel ganz in Gold, bringst du dort für 1 Goldkarte aus dem Goldsack mit 5 Fragen eine Karte zum Leuchten.</p></div><button class="btn primary" data-close="los">${zu ? "Zum Album" : "Los geht’s"}</button>${zu ? `<button class="btn ghost" data-close="">Später</button>` : ""}`, a => { if (zu && a === "los") go("personen"); }).dataset.frei = "1";
}
/* Einmaliger Hinweis auf der Startseite, sobald die Personenkarten da sind */
function saAnkuendigen() {
  if (!pkFrei() || !S.lbName || !smInit().ah || pkInit().ah) return;
  setTimeout(() => { if (current === "home" && !pkInit().ah && !document.querySelector(".modal, .sm-ov, .sm-tour, .bwp, .rv-ov")) saErklaerung(true); }, 1500);
}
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
  modal(`<div class="smt-info gs-info"><h2>${SM_GOLDSACK} Goldsack</h2><p>Für das Regenbogen-Quiz auf Stapeln, die ganz in Gold sind</p><div class="rq-hilfe"><span><b>Quiz starten</b><small>Wiederholen kostet nichts</small></span>${rqPreis()}</div>${smGoldTopf(n)}<p class="small muted">Hier landen deine doppelten Goldkarten. Jede zählt gleich.</p></div><button class="btn primary" data-close>Schließen</button>`).dataset.frei = "1";
}

/* ---------- Einsortieren: Die Karten fliegen auf ihre Kachel oder in ihr Säckchen, zuerst die Bücher, dann die Personen ---------- */
function saEinsortieren(zug) {
  const rm = smRm(), l = zug.slice().sort((a, b) => a.i - b.i).map(c => { const [k, i] = saTeil(c.i); return { ...c, k, i, c0: c.i }; });
  if (!l.length) { go("album"); return; }
  saVor = {}; saFehlt = {}; saFliegt = true;
  const sack = c => c.s === SM_MAX ? "g" : c.k + c.s;
  l.forEach(c => { if (c.d) saFehlt[sack(c)] = (saFehlt[sack(c)] | 0) + 1; else { saVor[c.k + c.i] = c.v | 0; if (c.a) saFehlt[c.k + c.v] = (saFehlt[c.k + c.v] | 0) + 1; } });
  const schicht = document.createElement("div"); schicht.className = "sm-flug"; schicht.innerHTML = `<button class="btn ghost sm-flug-weg">Überspringen</button><p class="sm-flug-z"></p>`; document.body.appendChild(schicht);
  let ende = false, n = 0, an = "";
  const zeigen = k => { if (an !== k) { an = k; go(SA[k].ansicht); } };
  const abschluss = () => { if (ende) return; ende = true; saFliegt = false; saVor = {}; saFehlt = {}; schicht.remove(); if (["album", "personen"].includes(current)) frisch(); scrollTo({ top: 0, behavior: rm ? "auto" : "smooth" });
    toast(`${SM_ALBUM_SVG}<div><b>Ins Album sortiert</b><div class="small muted">${smZugText(zug)}</div></div>`); saGruppenPruefen(); smHud(0); };
  schicht.querySelector(".sm-flug-weg").onclick = () => { SFX.tap(); abschluss(); };
  const ploppen = e => { if (!e) return; e.classList.remove("sm-plopp"); void e.offsetWidth; e.classList.add("sm-plopp"); };
  const gi = c => c.k === "b" ? ALL[c.i].gi : PERSONEN[c.i][4];
  const ziel = c => screen.querySelector(c.d ? `#saLeiste [data-sack="${c.s}"]` : `[data-gr="${c.k + gi(c)}"]`);
  const landen = c => { smKlang("flip"); const lst = () => { $("saLeiste").innerHTML = saLeiste(); saLeisteVerdrahten(c.k); };
    if (c.d) { saFehlt[sack(c)]--; lst(); ploppen(ziel(c)); return; }
    delete saVor[c.k + c.i]; if (c.a) { saFehlt[c.k + c.v]--; lst(); ploppen(screen.querySelector(`#saLeiste [data-sack="${c.v}"]`)); }
    const alt = ziel(c).closest(".sa-kw"), t = document.createElement("div"); t.innerHTML = saKachel(c.k, SA[c.k].gruppen()[gi(c)], gi(c)); const neu = t.firstElementChild, bild = alt.querySelector("img");
    neu.querySelector("img").replaceWith(bild); /* dasselbe Bild behalten, sonst flackert die Kachel */ alt.replaceWith(neu); saKachelnVerdrahten(neu); ploppen(neu);
    $("saReiter").innerHTML = saReiter(c.k); { const u = screen.querySelector(".bk-t span"); if (u) u.textContent = saKopfText(); } screen.querySelectorAll("[data-album]").forEach(b => b.onclick = () => { if (!saFliegt && b.dataset.album !== c.k) { SFX.tap(); go(SA[b.dataset.album].ansicht); } });
    if (c.s === 3) smKlang("gold"); else if (c.s === 2) smKlang("silber"); };
  const naechste = () => {
    if (ende) return; if (n >= l.length) { setTimeout(abschluss, rm ? 200 : 700); return; }
    const c = l[n++]; zeigen(c.k); const z = ziel(c);
    schicht.querySelector(".sm-flug-z").innerHTML = `${n} / ${l.length} · <b>${esc(SA[c.k].titel(c.i))}</b> ${c.d ? c.s < SM_MAX ? "doppelt → Säckchen" : "doppelt → Goldsack" : c.v ? `${SM_STUFE[c.v]} → ${SM_STUFE[c.s]}` : "neu"}`;
    if (!z) { naechste(); return; }
    z.scrollIntoView({ block: "center", behavior: rm ? "auto" : "smooth" });
    let y = scrollY, ruhig = 0, mal = 0; const warten = () => { if (ende) return; ruhig = Math.abs(scrollY - y) < .5 ? ruhig + 1 : 0; y = scrollY; if (ruhig >= 4 || ++mal > 90) fliegen(c); else requestAnimationFrame(warten); }; requestAnimationFrame(warten);
  };
  const fliegen = c => {
    const w = 132, h = c.k === "b" ? 188 : 185, fl = document.createElement("div"); fl.className = "sm-flieger"; fl.innerHTML = SA_KRUG.karte(c.c0, c.s); Object.assign(fl.style, { width: w + "px", height: h + "px", left: "0px", top: "0px" }); schicht.appendChild(fl);
    const t0 = performance.now(), dauer = rm ? 0 : 950, ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const bild = jetzt => {
      if (ende) return; const z = ziel(c); if (!z) { fl.remove(); naechste(); return; }
      const r = z.getBoundingClientRect(), p = dauer ? Math.min(1, Math.max(0, (jetzt - t0) / dauer)) : 1, e = ease(p), sx = innerWidth / 2, sy = innerHeight / 2;
      const x = sx + (r.left + r.width / 2 - sx) * e - w / 2, y = sy + (r.top + r.height / 2 - sy) * e - h / 2, sc = 1.1 + ((c.d ? .28 : .5) - 1.1) * e;
      fl.style.transform = `translate(${x}px,${y}px) scale(${sc}) rotate(${-6 * (1 - e)}deg)`; fl.style.opacity = Math.min(1, p * 5) * (p > .85 ? (1 - p) / .15 * .6 + .4 : 1);
      if (p < 1) { requestAnimationFrame(bild); return; } fl.remove(); landen(c); setTimeout(naechste, rm ? 80 : 420);
    };
    requestAnimationFrame(bild);
  };
  zeigen(l[0].k); setTimeout(naechste, rm ? 50 : 350);
}
try { smHud(0); } catch (e) {} /* der rote Punkt und der Weg zum Album kennen jetzt die gemischten Krüge */
