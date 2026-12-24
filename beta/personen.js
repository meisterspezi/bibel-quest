/* Bibelbuch-Quest – 10.153: Sammelkarten „Personen der Bibel“ (309 Karten, 23 Gruppen; Daten in personen-daten.js, Bilder in personen/)
   - Hier stehen Spielstand und Karte. Die gemeinsame Ansicht mit den Büchern und die gemischten Krüge stehen in album.js, das Regenbogen-Quiz in regenbogen.js.
   - Die Gruppen starten nach Plan (PK_GRUPPEN). Im Krug sind nur Karten gestarteter Gruppen; gestartete Gruppen bleiben offen.
   - Ab PK_START gilt für alle: neues Album, gemischte Krüge, Regenbogen-Quiz (pkFrei). Vorher bleibt Live beim bisherigen Bücher-Album. */
const PK_LIVE = true;
const PK_START = PK_GRUPPEN[0][2], PK_MAX = 4;
const PK_KEY = typeof BETA !== "undefined" && BETA ? "pkBeta" : "pk"; /* Beta-Album getrennt vom echten Album, wie bei den Büchern */
const PK_ST = ["", "b", "s", "g", "x"];
const PK_TEST = (typeof BETA !== "undefined" && BETA) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);

/* Heute als JJJJMMTT. Zum Testen gilt das Testdatum; ohne Testdatum ist beim Testen mindestens der Starttag */
function pkHeute() { const t = typeof testDatum === "function" ? testDatum() : ""; if (t) return smTagZahl(t); const h = smTagZahl(today()); return PK_TEST ? Math.max(h, PK_START) : h; }
function pkFrei() { return smFrei() && (PK_TEST || (PK_LIVE && smTagZahl(today()) >= PK_START)); }
const pkTagText = z => `${z % 100}. ${MONATE[Math.floor(z / 100) % 100 - 1]}`;
const pkGruppeOffen = g => PK_GRUPPEN[g][2] <= pkHeute();
const PK_IDX = PK_GRUPPEN.map((x, g) => PERSONEN.map((p, i) => p[4] === g ? i : -1).filter(i => i >= 0)); /* Karten je Gruppe */
const pkOffene = () => PERSONEN.map((p, i) => pkGruppeOffen(p[4]) ? i : -1).filter(i => i >= 0);

/* ---------- Spielstand: album = Stufe je Karte (4 = Regenbogen), be/ba = Säckchen (bekommen/ausgegeben), gs/gx = Goldsack je Karte (bekommen/ausgegeben),
   lohn = bezahlte Gruppen „Gruppe-Stufe“, ah = Erklärung gesehen, v = 2 (die Beta-Alben mit 150 Karten hatten eine andere Reihenfolge und beginnen neu) ---------- */
const pkZahl = x => Math.max(0, Math.floor(+x) || 0);
function pkInit() {
  if (!S[PK_KEY] || typeof S[PK_KEY] !== "object" || S[PK_KEY].v !== 2) S[PK_KEY] = { v: 2 };
  const m = S[PK_KEY];
  if (!Array.isArray(m.album)) m.album = [];
  while (m.album.length < PERSONEN.length) m.album.push(0);
  m.ah = pkZahl(m.ah);
  ["be", "ba"].forEach(k => { if (!m[k] || typeof m[k] !== "object") m[k] = { 1: 0, 2: 0 }; });
  ["gs", "gx"].forEach(k => { if (!m[k] || typeof m[k] !== "object" || Array.isArray(m[k])) m[k] = {}; });
  if (!Array.isArray(m.lohn)) m.lohn = [];
  return m;
}
/* Zwei Geräte zusammenführen: je Wert das Maximum (wie smMischen) */
function pkMischen(r) {
  const o = r && r[PK_KEY]; if (!o || typeof o !== "object" || o.v !== 2) return;
  const m = pkInit();
  if (Array.isArray(o.album)) o.album.forEach((s, i) => { if (i < PERSONEN.length) m.album[i] = Math.max(m.album[i], Math.min(PK_MAX, pkZahl(s))); });
  m.ah = Math.max(m.ah, pkZahl(o.ah));
  ["be", "ba"].forEach(k => [1, 2].forEach(x => { m[k][x] = Math.max(pkZahl(m[k][x]), pkZahl((o[k] || {})[x])); }));
  ["gs", "gx"].forEach(k => Object.entries(o[k] && typeof o[k] === "object" ? o[k] : {}).forEach(([i, n]) => { if (+i >= 0 && +i < PERSONEN.length && pkZahl(n)) m[k][i] = Math.max(pkZahl(m[k][i]), pkZahl(n)); }));
  m.lohn = [...new Set([...m.lohn, ...(Array.isArray(o.lohn) ? o.lohn : [])])];
}
const pkBeutel = r => { const m = pkInit(); return Math.max(0, pkZahl(m.be[r]) - pkZahl(m.ba[r])); };
/* Gruppe komplett in einer Stufe → Manna, einmal je Gruppe und Stufe */
function pkGruppenPruefen() {
  const m = pkInit(), neu = [];
  PK_IDX.forEach((idx, gi) => { const min = Math.min(...idx.map(i => m.album[i]));
    for (let s = 1; s <= Math.min(min, SM_MAX); s++) { const k = gi + "-" + s; if (!m.lohn.includes(k)) { m.lohn.push(k); neu.push([gi, s]); smGoldGeben(SM_GRUPPEN_LOHN[s]); } } });
  if (neu.length) save();
  neu.forEach(([gi, s], k) => setTimeout(() => { try { SFX.badge(); toast(`<b>${esc(PK_GRUPPEN[gi][0])} komplett in ${SM_STUFE[s]}!</b> +${SM_GRUPPEN_LOHN[s]} Manna`); } catch (e) {} }, 600 + k * 2800));
}

/* ---------- Karte ---------- */
/* lange Namen kleiner: grobe Breite in Cinzel, damit nichts abgeschnitten wird */
function pkNameGroesse(n, max) { let w = 0; for (const c of n.toUpperCase()) w += "MW".includes(c) ? 1.25 : "IJ. ".includes(c) ? .5 : "OQGDHNÖ".includes(c) ? 1.05 : .88; return w * max > 92 ? Math.max(5, 92 / w).toFixed(2) : max; }
/* Vier Karten je Reihe (10.155): Der Name darf umbrechen, die Größe richtet sich nach dem längsten Teil. Trennstellen sehr langer Namen mit weichem Trennstrich */
const PK_TRENN = [["Melchisedek", 6], ["Zelophchads", 6], ["Mephiboseth", 6], ["Schunamitin", 6], ["Nebukadnezar", 5], ["Serubbabel", 5], ["Bartholomäus", 6], ["Blutflüssige", 4], ["Syrophönizierin", 5], ["Taubstumme", 4], ["Blindgeborene", 5], ["Jakobsbrunnen", 6], ["Kerkermeister", 6], ["Epaphroditus", 6], ["Aristarchus", 6], ["Onesiphorus", 5], ["Mundschenk", 4], ["Hofmeister", 3], ["Ischboseth", 4], ["Methusalah", 5], ["Gibeoniter", 4], ["Verbrecher", 3], ["Königlicher", 5], ["Aussätzige", 3]];
const pkTrennen = n => PK_TRENN.reduce((t, [w, i]) => t.replace(w, w.slice(0, i) + "\u00ad" + w.slice(i)), n);
const pkTeilGroesse = t => Math.min(...t.split(/[ \u00ad]/).map(x => pkNameGroesse(x + (t.includes(x + "\u00ad") ? "." : ""), 13)));
function pkKarteHtml(i, s, gross) {
  const [id, n, sub, stelle, g] = PERSONEN[i], t = gross ? n : pkTrennen(n), w = gross ? "" : `;--w:${pkTeilGroesse(t)}`, c = `--gc:${PK_GRUPPEN[g][1]}`;
  if (!s) return `<span class="pkk grau" data-i="${i}" style="${c}"><span class="pkk-rm"><span class="pkk-fr">?</span><span class="pkk-gn" style="--g:${pkNameGroesse(n, 11)}${w}">${esc(t)}</span></span></span>`;
  return `<span class="pkk pkk-${PK_ST[s]}${gross ? " gross" : ""}" data-i="${i}" data-s="${s}" style="${c}"><span class="pkk-rm"><span class="pkk-in"><img src="personen/${gross ? "" : "klein/"}${id}.webp" alt="" ${gross ? "" : 'loading="lazy" '}decoding="async" width="300" height="420"><i class="pkk-sl"></i><i class="pkk-ek"></i><span class="pkk-nr"><i>${i + 1}</i></span>`
    + `<span class="pkk-t"><b style="--g:${pkNameGroesse(n, gross ? 12 : 14)}${w}">${esc(t)}</b>${gross ? `<small>${esc(sub)}</small><em>${esc(stelle)}</em>` : ""}</span>${s === 4 ? `<i class="pkk-f1"></i><i class="pkk-f2"></i>` : s === 3 ? `<i class="pkk-gl"></i>` : ""}</span></span></span>`;
}
