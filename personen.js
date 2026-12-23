/* Bibelbuch-Quest – 10.147: Sammelkarten „Personen der Bibel“ (150 Karten, 14 Gruppen; Daten in personen-daten.js, Bilder in personen/)
   - Eigener Reiter im Sammelalbum. Krug, Einsortieren und Tauschen laufen über sammel.js (PK_ALBUM beschreibt dieses Album).
   - Bronze, Silber und Gold gibt es aus dem Personenkrug: 4 Karten für 10 Manna, ein Krug am Tag, jeder 7. ist ein Silberkrug.
     Geschenk-Krüge (Schatztruhen, Biblionär der Woche, Schätzfrage, Advent) sind dieselben wie bei den Büchern: Sie gelten für das Album, in dem man sie öffnet.
   - Regenbogen-Glanz (Stufe 4) gibt es nur durch das Personen-Rätsel. Es startet, sobald die Karte Gold ist: 3 Fragen mit je 4 Antworten.
     Alle richtig → Regenbogen, sonst am nächsten Tag ein neuer Versuch mit den anderen 3 Fragen (6 je Person, fragen-personen.js lädt erst beim ersten Rätsel).
   - Die Gruppen starten nach Plan (PK_GRUPPEN). Im Krug sind nur Karten gestarteter Gruppen; gestartete Gruppen bleiben offen. */
const PK_LIVE = false; /* erst nach Freigabe für Live auf true – dann erscheint der Reiter ab PK_START von selbst */
const PK_START = PK_GRUPPEN[0][2], PK_KRUG_TAG = 1, PK_MAX = 4;
const PK_KEY = typeof BETA !== "undefined" && BETA ? "pkBeta" : "pk"; /* Beta-Album getrennt vom echten Album, wie bei den Büchern */
const PK_STUFE = ["Grau", "Bronze", "Silber", "Gold", "Regenbogen"], PK_ST = ["", "b", "s", "g", "x"];
const PK_TEST = (typeof BETA !== "undefined" && BETA) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
TAB_VON.personen = "";

/* Heute als JJJJMMTT. Zum Testen gilt das Testdatum; ohne Testdatum ist beim Testen mindestens der Starttag */
function pkHeute() { const t = typeof testDatum === "function" ? testDatum() : ""; if (t) return smTagZahl(t); const h = smTagZahl(today()); return PK_TEST ? Math.max(h, PK_START) : h; }
function pkFrei() { return smFrei() && (PK_TEST || (PK_LIVE && smTagZahl(today()) >= PK_START)); }
const pkTagText = z => `${z % 100}. ${MONATE[Math.floor(z / 100) % 100 - 1]}`;
const pkGruppeOffen = g => PK_GRUPPEN[g][2] <= pkHeute();
const pkVon = g => PERSONEN.map((p, i) => p[4] === g ? i : -1).filter(i => i >= 0);
const pkOffene = () => PERSONEN.map((p, i) => pkGruppeOffen(p[4]) ? i : -1).filter(i => i >= 0);

/* ---------- Spielstand: album = Stufe je Karte, kt/kn = Krug-Tag und Krüge an diesem Tag, kz = Krüge gesamt, be/ba = Säckchen (bekommen/ausgegeben),
   lohn = bezahlte Gruppen „Gruppe-Stufe“, r = Rätsel { Karte: [Fehlversuche, Tag des letzten Fehlversuchs] }, ah = Erklärung gesehen ---------- */
function pkInit() {
  if (!S[PK_KEY] || typeof S[PK_KEY] !== "object") S[PK_KEY] = {};
  const m = S[PK_KEY];
  if (!Array.isArray(m.album)) m.album = [];
  while (m.album.length < PERSONEN.length) m.album.push(0);
  ["kz", "kn", "ah"].forEach(k => { m[k] = Math.max(0, +m[k] || 0); });
  if (typeof m.kt !== "string") m.kt = "";
  ["be", "ba"].forEach(k => { if (!m[k] || typeof m[k] !== "object") m[k] = { 1: 0, 2: 0 }; });
  if (!Array.isArray(m.lohn)) m.lohn = [];
  if (!m.r || typeof m.r !== "object") m.r = {};
  if (m.offen && !Array.isArray(m.offen.z)) m.offen = null;
  return m;
}
/* Zwei Geräte zusammenführen: je Wert das Maximum (wie smMischen) */
function pkMischen(r) {
  const o = r && r[PK_KEY]; if (!o || typeof o !== "object") return;
  const m = pkInit(), zahl = x => Math.max(0, +x || 0);
  if (Array.isArray(o.album)) o.album.forEach((s, i) => { if (i < PERSONEN.length) m.album[i] = Math.max(m.album[i], Math.min(PK_MAX, zahl(s))); });
  ["kz", "ah"].forEach(k => { m[k] = Math.max(m[k], zahl(o[k])); });
  const a = smTagZahl(o.kt), b = smTagZahl(m.kt);
  if (a > b) { m.kt = o.kt; m.kn = zahl(o.kn); } else if (a && a === b) m.kn = Math.max(m.kn, zahl(o.kn));
  ["be", "ba"].forEach(k => [1, 2].forEach(x => { m[k][x] = Math.max(zahl(m[k][x]), zahl((o[k] || {})[x])); }));
  m.lohn = [...new Set([...m.lohn, ...(Array.isArray(o.lohn) ? o.lohn : [])])];
  Object.entries(o.r && typeof o.r === "object" ? o.r : {}).forEach(([i, v]) => { if (!Array.isArray(v)) return; const x = m.r[i] || [0, 0]; m.r[i] = [Math.max(x[0], zahl(v[0])), Math.max(x[1], zahl(v[1]))]; });
  Object.keys(m.r).forEach(i => { if (m.album[i] >= PK_MAX) delete m.r[i]; });
}
const pkBeutel = r => { const m = pkInit(); return Math.max(0, (m.be[r] | 0) - (m.ba[r] | 0)); };

/* ---------- Krug ---------- */
const pkAllesGold = () => { const a = pkInit().album; return pkOffene().every(i => a[i] >= SM_MAX); };
function pkKrugMoeglich() { if (pkAllesGold()) return "fertig"; if (smKrugStand(pkInit(), PK_KRUG_TAG).n >= PK_KRUG_TAG) return "tag"; return smGold() >= SM_KRUG_PREIS ? "gold" : "arm"; }
function pkGeschenkBereit() { return pkFrei() && smGeschenke() > 0 && !pkAllesGold(); }
/* roter Punkt an der Manna-Anzeige und am Reiter */
function pkBereit() { return pkFrei() && (pkKrugMoeglich() === "gold" || pkGeschenkBereit() || pkRaetselListe().length > 0); }
/* Sind alle Bücher in Gold, führt die Manna-Anzeige gleich zu den Personen */
function pkZuerst() { return pkFrei() && smKrugMoeglich() === "fertig"; }
function pkKrugKaufen(wahl) {
  const m = pkInit(), geschenk = !!wahl, st = smKrugStand(m, PK_KRUG_TAG);
  if (geschenk ? !pkGeschenkBereit() : pkKrugMoeglich() !== "gold" || !st.t) return null;
  const art = !geschenk ? "gold" : smGeschenkArten()[wahl] > 0 ? wahl : smGeschenkBest();
  let q = "";
  if (geschenk) q = smGeschenkNehmen(art); else { m.kt = st.t; m.kn = st.n + 1; smInit().ga += SM_KRUG_PREIS; }
  m.kz++;
  const sieben = m.kz % SM_TREUE === 0, sicher = art === "ggold" ? SM_MAX : art === "geschenk" || sieben ? 2 : 0;
  const vor = m.album.slice(), idx = pkOffene(), teil = idx.map(i => m.album[i]);
  const zug = smZiehen(teil, m.kz, smGewichte(art, sieben, true), sicher, sicher === 2);
  zug.forEach(c => { c.i = idx[c.i]; if (!c.d) m.album[c.i] = c.s;
    if (c.d && c.s < SM_MAX) m.be[c.s]++; else if (!c.d && c.v > 0) { m.be[c.v]++; c.a = 1; } }); /* Doppelte und abgelöste Karten kommen ins Säckchen */
  m.offen = { z: zug, vor, nr: m.kz, art, r2: 1, q }; /* gespeichert VOR der Animation – Schließen der App würfelt nichts neu */
  save(); smHud(0);
  return m.offen;
}
function pkGruppenPruefen() {
  const m = pkInit(), neu = [];
  PK_GRUPPEN.forEach((g, gi) => { const min = Math.min(...pkVon(gi).map(i => m.album[i]));
    for (let s = 1; s <= Math.min(min, SM_MAX); s++) { const k = gi + "-" + s; if (!m.lohn.includes(k)) { m.lohn.push(k); neu.push([gi, s]); smGoldGeben(SM_GRUPPEN_LOHN[s]); } } });
  if (neu.length) save();
  neu.forEach(([gi, s], k) => setTimeout(() => { try { SFX.badge(); toast(`<b>${esc(PK_GRUPPEN[gi][0])} komplett in ${PK_STUFE[s]}!</b> +${SM_GRUPPEN_LOHN[s]} Manna`); } catch (e) {} }, 600 + k * 2800));
}
/* Beschreibung für Krug-Bühne, Einsortieren und Tauschen in sammel.js. Vier Karten liegen als 2 × 2, damit man die Bilder erkennt */
const PK_ALBUM = { id: "personen", wahl: ".pkk", ruecken: `<span class="pers-rueck"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.4" r="4.1"/><path d="M4.2 20.6c.5-4.6 3.6-7.2 7.8-7.2s7.3 2.6 7.8 7.2z"/></svg></span>`, init: pkInit, karte: (i, s) => pkKarteHtml(i, s), name: i => PERSONEN[i][1], beutel: pkBeutel,
  platz: (k, n) => n > 2 ? [(k % 2 ? 1 : -1) * 66 * (n === 3 && k === 2 ? 0 : 1), k < 2 ? -120 : 80, 0] : [(k - (n - 1) / 2) * 132, -20, 0],
  danach: () => { pkGruppenPruefen(); smHud(0); const l = pkRaetselListe(); if (l.length && current === "personen") setTimeout(() => pkRaetselAngebot(l), 900); } };

/* ---------- Karte ---------- */
/* lange Namen kleiner: grobe Breite in Cinzel, damit nichts abgeschnitten wird */
function pkNameGroesse(n, max) { let w = 0; for (const c of n.toUpperCase()) w += "MW".includes(c) ? 1.25 : "IJ. ".includes(c) ? .5 : "OQGDHNÖ".includes(c) ? 1.05 : .88; return w * max > 92 ? Math.max(5, 92 / w).toFixed(2) : max; }
function pkKarteHtml(i, s, gross) {
  const [id, n, sub, stelle, g] = PERSONEN[i], c = `--gc:${PK_GRUPPEN[g][1]}`;
  if (!s) return `<span class="pkk grau" data-i="${i}" style="${c}"><span class="pkk-rm"><span class="pkk-fr">?</span><span class="pkk-gn" style="--g:${pkNameGroesse(n, 11)}">${esc(n)}</span></span></span>`;
  const raetsel = !gross && s === SM_MAX && pkRaetselFrei(i);
  return `<span class="pkk pkk-${PK_ST[s]}${gross ? " gross" : ""}" data-i="${i}" data-s="${s}" style="${c}"><span class="pkk-rm"><span class="pkk-in"><img src="personen/${gross ? "" : "klein/"}${id}.webp" alt="" ${gross ? "" : 'loading="lazy" '}decoding="async" width="300" height="420"><i class="pkk-sl"></i><i class="pkk-ek"></i><span class="pkk-nr"><i>${i + 1}</i></span>`
    + `<span class="pkk-t"><b style="--g:${pkNameGroesse(n, gross ? 12 : 14)}">${esc(n)}</b>${gross ? `<small>${esc(sub)}</small><em>${esc(stelle)}</em>` : ""}</span>${s === 4 ? `<i class="pkk-f1"></i><i class="pkk-f2"></i>` : s === 3 ? `<i class="pkk-gl"></i>` : ""}</span></span>${raetsel ? `<span class="pkk-rz" aria-hidden="true">Rätsel</span>` : ""}</span>`;
}

/* ---------- Ansicht ---------- */
let pkWahl = 0; /* Tauschen: Stufe, deren Karte gerade gewählt wird */
function pkKopfStufen() { const a = pkInit().album, off = pkOffene(), z = [4, 3, 2, 1].map(s => off.filter(i => a[i] === s).length), da = z.reduce((x, y) => x + y, 0);
  return !da ? `${PERSONEN.length} Personen der Bibel` : z[0] === PERSONEN.length ? `Alle ${PERSONEN.length} im Regenbogen-Glanz`
    : `<span class="pers-zahl" role="img" aria-label="${[4, 3, 2, 1].map((s, k) => z[k] + " " + PK_STUFE[s]).join(", ")}, ${off.length - da} fehlen">${[4, 3, 2, 1].map((s, k) => `<i class="z${s}"></i>${z[k]}`).join("")}${off.length > da ? `<small>${off.length - da} fehlen</small>` : ""}</span>`; } /* vier Stufen passen als Wörter nicht in eine Zeile */
VIEWS.personen = () => {
  if (!pkFrei()) { go("album"); return; }
  const m = pkInit(); pkWahl = 0;
  if (m.offen) smKrugBuehne(m.offen, true, PK_ALBUM);
  const art = pkKrugMoeglich(), gold = smGold(), gesch = pkGeschenkBereit(), stand = smKrugStand(m, PK_KRUG_TAG), offline = art === "tag" && !stand.t;
  const treue = (m.kz + 1) % SM_TREUE === 0, stil = treue ? "silber" : "bronze", bis = SM_TREUE - m.kz % SM_TREUE;
  const naechste = PK_GRUPPEN.find(g => g[2] > pkHeute()), best = SM_GESCH_STIL[smGeschenkBest()] || "silber", gN = smGeschenke();
  const punkte = (n, an) => `<span class="smt-pk">${Array.from({ length: n }, (_, i) => `<i class="${i < an ? "an" : ""}"></i>`).join("")}</span>`;
  const krug = art === "fertig" ? `<p class="sm-hinw pers-fertig">${pkOffene().length ? "Alle Personen, die schon da sind, hast du in Gold." : "Noch keine Gruppe gestartet."}${naechste ? ` Am ${pkTagText(naechste[2])} geht es weiter.` : ""}</p>`
    : `<div class="smt-karte pers-krug${art === "tag" ? " fertig" : ""}"><div class="smt-kopf"><b>${offline ? "Kein Internet" : art === "tag" ? "Heute erledigt ✓" : "Personenkrug"}</b><button class="smt-manna" id="pkManna" aria-label="Manna – was ist das?">${SM_GOLD_SVG}${gold}</button></div>
      ${art === "tag" ? `<p class="smt-fertig">${offline ? "Für den nächsten Krug kurz mit dem Internet verbinden" : "Neuer Personenkrug " + smNeueKruegeText()}</p>`
      : art === "arm" ? `<button class="smt-los arm" id="pkSpielen">Noch ${SM_KRUG_PREIS - gold} Manna – spiel eine Runde</button>`
      : `<button class="smt-los" id="pkKrugKn">${smKrugIc(stil)}Krug öffnen · ${SM_KRUG_PREIS} Manna</button>`}
      ${gesch ? `<button class="smt-los pers-gesch g-${best}" id="pkGeschenkKn">${smKrugIc(best)}Geschenk-Krug öffnen${gN > 1 ? " · " + gN : ""}</button>` : ""}</div>`;
  const rl = pkRaetselListe();
  const raetsel = rl.length ? `<button class="pers-raetsel" id="pkRaetselKn"><span class="pers-rz-ic" aria-hidden="true">?</span><span><b>Rätsel: ${esc(PERSONEN[rl[0]][1])}</b><small>${rl.length > 1 ? `und ${rl.length - 1} weitere` : "3 Fragen für den Regenbogen-Glanz"}</small></span>${svg("bolt")}</button>` : "";
  const leiste = `<div class="smt-leiste drei"><button class="smt-ziel gr" id="pkTreue" aria-label="Noch ${bis} ${bis === 1 ? "Krug" : "Krüge"} bis zum Silberkrug">${smKrugIc("silber")}${punkte(SM_TREUE, SM_TREUE - bis)}</button>
    ${[1, 2].map(r => { const n = pkBeutel(r); return `<button class="smt-sack${n >= SM_TAUSCH[r] ? " voll" : ""}" data-tausch="${r}" style="--c:${SM_RC[r]}" aria-label="${SM_STUFE[r]}-Säckchen: ${n} Karten">${SM_SACK}<b class="bz-n" data-n="${SM_TAUSCH[r]}">${smSackText(n, SM_TAUSCH[r])}</b></button>`; }).join("")}</div>`;
  const gruppen = PK_GRUPPEN.map((g, gi) => { if (!pkGruppeOffen(gi)) return ""; const idx = pkVon(gi);
    return `<section class="sm-gruppe"><div class="sm-gk"><b>${esc(g[0])}</b><span>${idx.filter(i => m.album[i]).length} / ${idx.length}</span></div><div class="sm-raster pers-raster">${idx.map(i => pkKarteHtml(i, m.album[i])).join("")}</div></section>`; }).join("");
  const spaeter = PK_GRUPPEN.filter(g => g[2] > pkHeute());
  screen.innerHTML = `${bereichKopf("home", { ic: "book", t: "Sammelalbum", sub: pkKopfStufen() })}
    ${smReiterHtml("personen")}${krug}${raetsel}${leiste}
    <p class="sm-hinw sm-wahl" id="smWahl" hidden></p>${gruppen}
    ${spaeter.length ? `<div class="pers-bald"><b>${esc(spaeter[0][0])}</b><span>ab ${pkTagText(spaeter[0][2])}</span>${spaeter.length > 1 ? `<small>Danach ${spaeter.length === 2 ? "folgt noch 1 Gruppe" : `folgen noch ${spaeter.length - 1} Gruppen`}.</small>` : ""}</div>` : ""}`;
  { const med = screen.querySelector(".bk-med"); if (med) med.innerHTML = SM_ALBUM_SVG; }
  wireGo();
  const klick = (id, f) => { const e = $(id); if (e) e.onclick = () => { SFX.tap(); f(); }; };
  const info = (t, x) => { modal(`<div class="smt-info"><h2>${t}</h2>${x}</div><button class="btn primary" data-close>Verstanden</button>`).dataset.frei = "1"; };
  const oeffnen = w => { const o = pkKrugKaufen(w); if (o) smKrugBuehne(o, false, PK_ALBUM); };
  klick("pkKrugKn", () => oeffnen()); klick("pkGeschenkKn", () => oeffnen(smGeschenkBest())); klick("pkSpielen", () => go("spielen"));
  klick("pkRaetselKn", () => pkRaetselStarten(rl[0]));
  klick("pkManna", () => info(`${SM_GOLD_SVG} ${gold} Manna`, `<p>Ein Personenkrug kostet ${SM_KRUG_PREIS} Manna und enthält ${SM_KRUG_KARTEN} Karten. Du kannst jeden Tag einen öffnen, zusätzlich zu den Krügen für die 66 Bücher.</p><p>Geschenk-Krüge gelten für beide Alben: Die Karten kommen in das Album, in dem du den Krug öffnest.</p>`));
  klick("pkTreue", () => info("Silberkrug", `<p class="smt-kurz">Jeder <b>${SM_TREUE}. Personenkrug</b> wird ein <b>Silberkrug</b>:<br>1 Silberkarte sicher,<br>doppelte Silber-Chance (40 %).</p><p>${bis === 1 ? "Der <b>nächste Krug</b> ist es!" : `Noch <b>${bis} Krüge</b>.`}</p>`));
  screen.querySelectorAll("[data-tausch]").forEach(b => b.onclick = () => pkTauschStart(+b.dataset.tausch));
  screen.querySelectorAll(".pkk").forEach(k => { k.tabIndex = 0; k.setAttribute("role", "button"); k.setAttribute("aria-label", `${PERSONEN[+k.dataset.i][1]}, ${m.album[+k.dataset.i] ? PK_STUFE[m.album[+k.dataset.i]] : "noch nicht gefunden"}`); });
  const tippen = e => { const k = e.target.closest(".pkk"); if (!k || smFliegt) return; const i = +k.dataset.i; if (pkWahl) pkTauschWahl(i); else { SFX.tap(); pkKarteZeigen(i); } };
  screen.querySelectorAll(".pers-raster").forEach(g => { g.onclick = tippen; g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tippen(e); } }; });
  if (!m.ah && !m.offen) setTimeout(() => { if (current === "personen" && !document.querySelector(".modal, .sm-ov")) pkErklaerung(); }, 450);
};
function pkErklaerung() {
  pkInit().ah = 1; save();
  modal(`<div class="smt-info pers-neu"><div class="label">Neu im Sammelalbum</div><h2>Personen der Bibel</h2><div class="pers-neu-k">${[7, 8, 9].map((i, k) => pkKarteHtml(i, [2, 4, 3][k])).join("")}</div>
    <p><b>Sammeln:</b> Jeden Tag ein Personenkrug mit ${SM_KRUG_KARTEN} Karten in Bronze, Silber oder Gold.</p><p><b>Rätsel lösen:</b> Ist eine Karte Gold, warten 3 Fragen zu dieser Person. Alle richtig, und die Karte bekommt den Regenbogen-Glanz.</p><p><b>Das ganze Jahr:</b> Nach und nach kommen neue Gruppen dazu.</p></div><button class="btn primary" data-close>Los geht’s</button>`).dataset.frei = "1";
  document.querySelectorAll(".pers-neu .pkk-rz").forEach(e => e.remove());
}
function pkKarteZeigen(i) {
  const s = pkInit().album[i], [, n, , stelle, g] = PERSONEN[i], frei = pkRaetselFrei(i);
  const text = !s ? `<p class="muted">${esc(n)} steckt noch in einem der Krüge.</p>`
    : s === 4 ? `<p class="pers-glanz">Rätsel gelöst: Regenbogen-Glanz!</p>`
    : s === 3 ? (frei ? "" : `<p class="muted">Morgen gibt es einen neuen Versuch mit anderen Fragen. Lies bis dahin nach: <b>${esc(stelle)}</b>.</p>`)
    : `<p class="small muted">Nächste Stufe: ${PK_STUFE[s + 1]}, über Krüge oder das Säckchen.</p>`;
  const d = modal(`<div class="pers-gross">${pkKarteHtml(i, s, true)}</div><p class="pers-gr">${esc(PK_GRUPPEN[g][0])}</p>${text}${s === 3 && frei ? `<button class="btn primary" data-close="raetsel">Rätsel starten</button>` : ""}<button class="btn${s === 3 && frei ? " ghost" : " primary"}" data-close="zu">Schließen</button>`, a => { if (a === "raetsel") pkRaetselStarten(i); });
  d.dataset.frei = "1"; d.classList.add("pers-modal");
}

/* ---------- Tauschen: 4 Bronze → 1 Silber, 4 Silber → 1 Gold ---------- */
function pkTauschStart(r) {
  SFX.tap();
  const m = pkInit(), n = pkBeutel(r), N = SM_TAUSCH[r], wahl = pkOffene().filter(i => m.album[i] === r);
  if (n < N || !wahl.length) { modal(`<div class="smt-info"><h2>${SM_STUFE[r]}-Säckchen · ${smSackText(n, N)}</h2>${n < N ? `<p>Doppelte ${SM_STUFE[r]}karten von Personen landen hier. Mit <b>${N}</b> davon machst du eine deiner ${SM_STUFE[r]}karten zu <b>${SM_STUFE[r + 1]}</b>. Welche, wählst du selbst.</p>` : `<p>Du hast gerade keine Person in ${SM_STUFE[r]}, die du verbessern kannst. Die Karten im Säckchen bleiben dir erhalten.</p>`}</div><button class="btn primary" data-close>Verstanden</button>`).dataset.frei = "1"; return; }
  pkWahl = r;
  screen.querySelectorAll(".pkk").forEach(k => k.classList.toggle("waehlbar", m.album[+k.dataset.i] === r));
  const h = $("smWahl"); h.hidden = false; h.innerHTML = `Tippe eine <b>${SM_STUFE[r]}karte</b> an, sie wird <b>${SM_STUFE[r + 1]}</b>. <button class="sm-abbr" id="smAbbr">Abbrechen</button>`;
  $("smAbbr").onclick = () => go("personen");
  h.scrollIntoView({ behavior: smRm() ? "auto" : "smooth", block: "center" });
}
function pkTauschWahl(i) {
  const m = pkInit(), r = pkWahl; if (!r || m.album[i] !== r) return;
  pkWahl = 0; m.ba[r] += SM_TAUSCH[r]; m.album[i] = r + 1; save();
  smVerschmelzen(r, i, () => { go("personen"); PK_ALBUM.danach(); }, PK_ALBUM);
}

/* ---------- Rätsel für den Regenbogen-Glanz ---------- */
function pkRaetselFrei(i) { const m = pkInit(), r = m.r[i]; return m.album[i] === SM_MAX && !(r && r[1] >= smTagZahl(today())); }
function pkRaetselListe() { return pkInit().album.map((s, i) => s === SM_MAX && pkRaetselFrei(i) ? i : -1).filter(i => i >= 0); }
/* Die 6 Fragen einer Person sind je Spieler fest gemischt und in zwei Hälften geteilt; nach einem Fehlversuch ist die andere Hälfte dran */
function pkFragen(i) {
  const alle = PERSONEN_FRAGEN[PERSONEN[i][0]], z = rngVon(hash("pk" + S.pid + PERSONEN[i][0])), l = alle.map(f => [z(), f]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  return l.slice(((pkInit().r[i] || [0])[0] % 2) * 3).slice(0, 3);
}
let pkFragenLaden = null;
function pkFragenHolen() {
  if (typeof PERSONEN_FRAGEN !== "undefined") return Promise.resolve();
  return pkFragenLaden || (pkFragenLaden = new Promise((ok, fehler) => { const s = document.createElement("script"); s.src = "fragen-personen.js"; s.onload = ok; s.onerror = () => { pkFragenLaden = null; s.remove(); fehler(); }; document.head.appendChild(s); }));
}
function pkRaetselAngebot(l) {
  if (document.querySelector(".modal, .pers-ov, .sm-ov")) return;
  const n = PERSONEN[l[0]][1];
  modal(`<div class="label">Regenbogen-Glanz</div><h2>${esc(n)} ist Gold!</h2><div class="pers-gross klein">${pkKarteHtml(l[0], 3, true)}</div><p>Beantworte 3 Fragen zu ${esc(n)}, dann bekommt die Karte den Regenbogen-Glanz.${l.length > 1 ? ` Danach ${l.length === 2 ? "wartet noch 1 Rätsel" : `warten noch ${l.length - 1} Rätsel`}.` : ""}</p>
    <button class="btn primary" data-close="los">Rätsel starten</button><button class="btn ghost" data-close="zu">Später</button>`, a => { if (a === "los") pkRaetselStarten(l[0]); }).classList.add("pers-modal");
}
async function pkRaetselStarten(i) {
  if (document.querySelector(".pers-ov") || !pkRaetselFrei(i)) return;
  try { await pkFragenHolen(); } catch (e) { toast("Das Rätsel lädt gerade nicht. Bitte kurz mit dem Internet verbinden."); return; }
  if (document.querySelector(".pers-ov")) return;
  const [, n, , stelle] = PERSONEN[i], fragen = pkFragen(i), falsch = [], ov = document.createElement("div");
  ov.className = "pers-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Rätsel: " + n);
  ov.innerHTML = `<div class="pers-ov-in"></div>`;
  document.body.appendChild(ov); document.body.classList.add("spiel-laeuft");
  const inn = ov.firstElementChild;
  const zu = () => { ov.remove(); document.body.classList.remove("spiel-laeuft"); if (current === "personen") frisch(); smHud(0); };
  const kopf = k => `<div class="pers-rk"><span class="pers-rk-k">${pkKarteHtml(i, 3, false).replace(/<span class="pkk-rz".*?<\/span>/, "")}</span><span class="pers-rk-t"><small>Rätsel</small><b>${esc(n)}</b><span class="pers-rk-p" role="img" aria-label="Frage ${k + 1} von 3">${fragen.map((f, x) => `<i class="${x < k ? (falsch.includes(f) ? "f" : "r") : x === k ? "j" : ""}"></i>`).join("")}</span></span><button class="pers-x" data-k="zu" aria-label="Rätsel schließen">×</button></div>`;
  function frage(k) {
    const f = fragen[k], opt = shuffle([0, 1, 2, 3]);
    inn.innerHTML = `${kopf(k)}<h2 class="pers-f">${esc(f.f)}</h2><div class="pers-a">${opt.map((o, x) => `<button class="bib-opt" data-o="${o}"><i>${"ABCD"[x]}</i><span>${esc(f.a[o])}</span></button>`).join("")}</div><p class="pers-ref" aria-live="polite"></p><button class="btn primary pers-w" data-k="weiter" disabled>${k < 2 ? "Nächste Frage" : "Zum Ergebnis"}</button>`;
    inn.querySelector("[data-k=zu]").onclick = () => { SFX.tap(); zu(); };
    const kn = [...inn.querySelectorAll(".bib-opt")], w = inn.querySelector("[data-k=weiter]");
    kn.forEach(b => b.onclick = () => {
      const ok = b.dataset.o === "0"; kn.forEach(x => { x.disabled = true; });
      kn.find(x => x.dataset.o === "0").classList.add("richtig");
      if (ok) SFX.right(k * 4); else { b.classList.add("falsch"); SFX.wrong(); smVibr(60); falsch.push(f);
        if (falsch.length === 1) { const m = pkInit(); m.r[i] = [((m.r[i] || [0])[0] | 0) + 1, smTagZahl(today())]; save(); } } /* der Versuch zählt ab dem ersten Fehler – auch wenn man jetzt abbricht */
      inn.querySelectorAll(".pers-rk-p i")[k].className = ok ? "r" : "f";
      inn.querySelector(".pers-ref").innerHTML = `${ok ? "Richtig!" : "Leider falsch."} Nachzulesen in <b>${esc(f.ref)}</b>`;
      w.disabled = false; w.focus({ preventScroll: true });
    });
    w.onclick = () => { SFX.tap(); if (k < 2) frage(k + 1); else ende(); };
  }
  function ende() {
    if (falsch.length) {
      inn.innerHTML = `<div class="pers-ende"><div class="pers-gross klein">${pkKarteHtml(i, 3, true)}</div><h2>${3 - falsch.length} von 3 richtig</h2><p>Morgen gibt es einen neuen Versuch mit anderen Fragen. Lies bis dahin nach, was die Bibel über ${esc(n)} erzählt:</p><p class="pers-lies"><b>${esc(stelle)}</b></p></div><button class="btn primary" data-k="zu">Zurück zum Album</button>`;
    } else {
      const m = pkInit(); m.album[i] = PK_MAX; delete m.r[i]; save(); smHud(0);
      const weiter = pkRaetselListe();
      inn.innerHTML = `<div class="pers-ende gewonnen"><div class="pers-dreh"><div class="pers-dreh-in"><div>${pkKarteHtml(i, 3, true)}</div><div>${pkKarteHtml(i, 4, true)}</div></div><canvas class="sm-fx"></canvas></div><h2>Regenbogen-Glanz!</h2><p>Alle 3 Fragen richtig. ${esc(n)} leuchtet jetzt in allen Farben.</p></div>${weiter.length ? `<button class="btn primary" data-k="naechstes">Nächstes Rätsel: ${esc(PERSONEN[weiter[0]][1])}</button>` : ""}<button class="btn${weiter.length ? " ghost" : " primary"}" data-k="zu">Zurück zum Album</button>`;
      const staub = smStaub(inn.querySelector("canvas")), dreh = inn.querySelector(".pers-dreh-in"), rm = smRm();
      setTimeout(() => { dreh.classList.add("um"); smKlang("glanz"); smVibr([40, 40, 80]); }, rm ? 0 : 500);
      setTimeout(() => { const r = inn.querySelector(".pers-dreh"); if (r) staub(r.clientWidth / 2, r.clientHeight / 2, 110, ["#ff8a8a", "#ffd95c", "#5fe0b0", "#7fc8ff", "#c49bff"], 5); }, rm ? 0 : 950);
      const nk = inn.querySelector("[data-k=naechstes]"); if (nk) nk.onclick = () => { SFX.tap(); zu(); pkRaetselStarten(weiter[0]); };
    }
    inn.querySelector("[data-k=zu]").onclick = () => { SFX.tap(); zu(); };
  }
  frage(0);
}

SM_REITER.push({ id: "personen", t: "Personen", frei: pkFrei, punkt: pkBereit });
try { smHud(0); } catch (e) {} /* der rote Punkt kennt jetzt auch die Personen */
