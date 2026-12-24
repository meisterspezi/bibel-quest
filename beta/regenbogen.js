/* Bibelbuch-Quest – 10.153: Regenbogen-Quiz, einmal am Tag für beide Alben
   - 10.160 (MiDo): Ein Abschnitt ganz in Gold genügt, also eine Buchgruppe oder eine Personengruppe. Das Quiz lost dort eine Goldkarte aus, man sucht sie nicht selbst aus. Der erste Versuch am Tag ist kostenlos.
   - 10.162 (MiDo): Der Goldsack hilft, je 1 Goldkarte: Der Gold-Joker streicht zwei falsche Antworten (einmal je Quiz), und nach einem verlorenen Quiz gibt es einmal am Tag
     einen zweiten Versuch mit derselben Karte und den anderen 3 Fragen. Ist der Sack leer, erscheinen beide Knöpfe nicht.
   - 3 Fragen mit je 4 Antworten, alle 3 müssen stimmen. Einmal je Quiz hilft der Bibel-Joker: Er nennt die Stelle und führt zum Nachlesen (Schlachter 2000).
   - Je Karte gibt es 6 Fragen (fragen-buecher.js, fragen-personen.js, laden erst beim Quiz). Nach einem Fehlversuch kommen beim nächsten Mal die anderen 3.
   - Der Stand liegt in smInit().rq: kt = Krug-Tag des letzten Quiz, n/e = begonnene/beendete Quiz, b = Bücher im Regenbogen-Glanz (Personen: Stufe 4 im Album),
     f = Fehlversuche je Karte, lauf = laufendes Quiz { nr, k: Karte, h: Hälfte, r: [1|0 je Frage], j: Frage mit Bibel-Joker + 1, g: Frage mit Gold-Joker + 1, w: gestrichene Antworten },
     v = zuletzt verlorenes Quiz { kt, k: Karte }, zt = Krug-Tag des letzten zweiten Versuchs. Wer die App schließt, macht dort weiter. */
function rqStand() {
  const m = smInit(); if (!m.rq || typeof m.rq !== "object") m.rq = {}; const q = m.rq;
  ["kt", "zt"].forEach(k => { if (typeof q[k] !== "string") q[k] = ""; }); ["n", "e"].forEach(k => { q[k] = Math.max(0, q[k] | 0); });
  if (!Array.isArray(q.b)) q.b = []; if (!q.f || typeof q.f !== "object") q.f = {};
  if (q.lauf && (!Array.isArray(q.lauf.r) || !(q.lauf.nr > q.e))) q.lauf = null;
  return q;
}
function rqMischen(o) {
  if (!o || typeof o !== "object") return; const q = rqStand();
  ["kt", "zt"].forEach(k => { if (smTagZahl(o[k]) > smTagZahl(q[k])) q[k] = o[k]; });
  if ((o.e | 0) > q.e) q.v = o.v;
  if (q.lauf && o.lauf && o.lauf.nr === q.lauf.nr && o.lauf.g && !q.lauf.g) { q.lauf.g = o.lauf.g; q.lauf.w = o.lauf.w; }
  q.e = Math.max(q.e, o.e | 0); if (o.lauf && Array.isArray(o.lauf.r) && o.lauf.nr > q.e && (!q.lauf || o.lauf.nr > q.lauf.nr || (o.lauf.nr === q.lauf.nr && o.lauf.r.length > q.lauf.r.length))) q.lauf = o.lauf;
  if (q.lauf && !(q.lauf.nr > q.e)) q.lauf = null; q.n = Math.max(q.n, o.n | 0);
  if (Array.isArray(o.b)) q.b = [...new Set([...q.b, ...o.b.filter(i => i >= 0 && i < 66)])];
  Object.entries(o.f && typeof o.f === "object" ? o.f : {}).forEach(([k, v]) => { q.f[k] = Math.max(q.f[k] | 0, v | 0); });
}
const rqLink = s => "https://www.bibleserver.com/SLT/" + encodeURIComponent(s.split(";")[0].replace("Hohelied", "Hoheslied").replace(/ /g, "").replace(/\./g, "").replace(/–/g, "-"));
/* frei = heute noch möglich, heute = schon gespielt, zeit = Krug-Tag nicht gesichert (offline) */
function rqTag() { const t = smKrugTag(); return !t ? "zeit" : smTagZahl(rqStand().kt) >= smTagZahl(t) ? "heute" : "frei"; }
/* Abschnitte ganz in Gold aus beiden Alben: { n: Name, frei: Goldkarten, die noch nicht leuchten } */
const rqAbschnitte = () => ["b", "p"].flatMap(k => SA[k].gruppen().filter(g => !g.ab && g.idx.every(i => saStufe(k, i) >= SM_MAX)).map(g => ({ n: g.n, frei: g.idx.filter(i => saStufe(k, i) === SM_MAX).map(i => k + i) })));
/* Erst den Abschnitt auslosen, dann die Karte darin */
function rqLosen() { const z = l => l[Math.floor(Math.random() * l.length)], a = z(rqAbschnitte().filter(x => x.frei.length)); return a ? z(a.frei) : ""; }
/* Karte für den zweiten Versuch heute oder leer */
function rqNochmal() {
  const q = rqStand(), t = smKrugTag(), v = q.v;
  return t && !q.lauf && v && v.kt === t && smTagZahl(q.zt) < smTagZahl(t) && saGoldsack() && saStufe(v.k[0], +v.k.slice(1)) === SM_MAX ? v.k : "";
}
const rqName = k => SA[k[0]].titel(+k.slice(1));

/* Knopf im Album, sobald es einen Abschnitt ganz in Gold gibt */
function rqLeiste() {
  const l = rqStand().lauf, gold = rqAbschnitte(); if (!l && !gold.length) return "";
  const tag = rqTag(), nochmal = rqNochmal(), an = l || nochmal || (tag === "frei" && gold.some(x => x.frei.length));
  const t = l ? `Regenbogen-Quiz fortsetzen, Frage ${Math.min(3, l.r.length + 1)} von 3` : nochmal ? "Regenbogen-Quiz, zweiter Versuch möglich" : an ? "Regenbogen-Quiz starten" : tag === "heute" ? "Regenbogen-Quiz, heute gespielt" : "Regenbogen-Quiz, so geht es";
  return `<button class="rq-kn${an ? " an" : ""}" id="rqLeiste" aria-label="${t}"><span class="rq-ic" aria-hidden="true">?</span>${l ? "<i>!</i>" : tag === "heute" && !nochmal ? `<i class="ok">✓</i>` : ""}</button>`;
}
const RQ_REGELN = `<p>Ist ein Abschnitt ganz in Gold, bringst du dort einmal am Tag eine Karte zum Leuchten. Welche, entscheidet das Los.</p><p><b>3 Fragen</b>, alle müssen stimmen. Einmal hilft dir der <b>Bibel-Joker</b>: Er zeigt die Stelle, und du liest nach.</p><p>Goldkarten aus dem <b>Goldsack</b> helfen dir im Quiz.</p>`;
function rqTippen() {
  if (rqStand().lauf) { rqFortsetzen(); return; }
  const n = rqNochmal(); if (n) { modal(`<div class="smt-info"><h2>Noch ein Versuch?</h2><p><b>${esc(rqName(n))}</b> mit 3 neuen Fragen.</p></div>${rqNochmalKnopf(`data-close="los"`)}<button class="btn ghost" data-close="">Lieber morgen</button>`, a => { if (a === "los") rqNochmalStarten(); }).dataset.frei = "1"; return; }
  const tag = rqTag(), frei = rqAbschnitte().some(x => x.frei.length);
  if (tag === "frei" && frei) { rqStarten(); return; }
  saInfo("Regenbogen-Quiz", RQ_REGELN + (!frei ? "<p><b>In deinen goldenen Abschnitten leuchten schon alle Karten.</b></p>" : tag === "heute" ? `<p>Heute hast du schon gespielt. Das nächste Quiz gibt es ${smNeueKruegeText()}.</p>` : "<p>Für das Quiz bitte kurz mit dem Internet verbinden.</p>"));
}

/* ---------- Fragen ---------- */
const rqLader = {};
function rqLaden(k) {
  const datei = k === "b" ? "fragen-buecher.js" : "fragen-personen.js";
  if (k === "b" ? typeof BUECHER_FRAGEN !== "undefined" : typeof PERSONEN_FRAGEN !== "undefined") return Promise.resolve();
  return rqLader[k] || (rqLader[k] = new Promise((ok, fehler) => { const s = document.createElement("script"); s.src = datei; s.onload = ok; s.onerror = () => { rqLader[k] = null; s.remove(); fehler(); }; document.head.appendChild(s); }));
}
/* Die 6 Fragen einer Karte sind je Spieler fest gemischt und in zwei Hälften geteilt */
function rqFragen(k, h) {
  const i = +k.slice(1), id = k[0] === "b" ? ALL[i].b : PERSONEN[i][0], alle = k[0] === "b" ? BUECHER_FRAGEN[id] : PERSONEN_FRAGEN[id], z = rngVon(hash("rq" + S.pid + id));
  return alle.map(f => [z(), f]).sort((a, b) => a[0] - b[0]).map(x => x[1]).slice(h * 3, h * 3 + 3);
}
const rqNetz = () => toast("Das Quiz lädt gerade nicht. Bitte kurz mit dem Internet verbinden.");
let rqLaedt = false;
const rqPreis = () => `<span class="rq-preis" role="img" aria-label="kostet 1 Goldkarte">1${SM_GOLDSACK}</span>`;
const rqNochmalKnopf = x => `<button class="btn rq-knopf" ${x}>Noch ein Versuch ${rqPreis()}</button>`;
const rqBeginnen = k => { const q = rqStand(); q.n = Math.max(q.n, q.e) + 1; q.lauf = { nr: q.n, k, h: (q.f[k] | 0) % 2, r: [], j: 0 }; save(); smHud(0); rqSpielen(); };
/* Zweiter Versuch: dieselbe Karte, wegen des Fehlversuchs jetzt die anderen 3 Fragen */
async function rqNochmalStarten() {
  const k = rqNochmal(); if (!k || rqLaedt) return; rqLaedt = true;
  try { await rqLaden(k[0]); } catch (e) { rqNetz(); return; } finally { rqLaedt = false; }
  if (rqNochmal() !== k || document.querySelector(".pers-ov") || !saGoldNehmen()) return;
  rqStand().zt = smKrugTag(); rqBeginnen(k);
}
async function rqStarten() {
  const k = rqLosen(), geht = () => !rqLaedt && !document.querySelector(".pers-ov") && !rqStand().lauf && rqTag() === "frei" && k && saStufe(k[0], +k.slice(1)) === SM_MAX;
  if (!geht()) return; rqLaedt = true;
  try { await rqLaden(k[0]); } catch (e) { rqNetz(); return; } finally { rqLaedt = false; }
  if (!geht()) return;
  const l = rqAbschnitte().filter(x => x.frei.length).map(x => x.n), mehr = l.length - 3;
  /* Die ausgeloste Karte bleibt bis zum Start geheim, sonst könnte man durch Schließen neu losen */
  modal(`<div class="smt-info"><h2>Regenbogen-Quiz</h2><p>Das Los wählt eine Goldkarte aus:<br><b>${l.slice(0, 3).join(", ")}</b>${mehr > 0 ? ` und ${mehr} ${mehr > 1 ? "weiteren Abschnitten" : "weiterem Abschnitt"}` : ""}</p><p><b>3 Fragen</b>, alle müssen stimmen. Du hast heute einen Versuch.</p></div><button class="btn rq-knopf" data-close="los">Karte auslosen und starten</button><button class="btn ghost" data-close="">Lieber später</button>`, a => {
    if (a !== "los" || !geht()) return;
    rqStand().kt = smKrugTag(); rqBeginnen(k);
  }).dataset.frei = "1";
}
async function rqFortsetzen() {
  const l = rqStand().lauf; if (!l || rqLaedt) return; rqLaedt = true;
  try { await rqLaden(l.k[0]); } catch (e) { rqNetz(); return; } finally { rqLaedt = false; }
  if (!document.querySelector(".pers-ov")) rqSpielen();
}
const rqKarte = (k, s) => k[0] === "b" ? smKarteHtml(+k.slice(1), s) : pkKarteHtml(+k.slice(1), s, true);

/* ---------- Spielfläche ---------- */
function rqSpielen() {
  const k = rqStand().lauf.k, n = rqName(k), fragen = rqFragen(k, rqStand().lauf.h), ov = document.createElement("div");
  ov.className = "pers-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Regenbogen-Quiz: " + n); ov.innerHTML = `<div class="pers-ov-in"></div>`;
  document.body.appendChild(ov); document.body.classList.add("spiel-laeuft");
  const inn = ov.firstElementChild, lauf = () => rqStand().lauf;
  const zu = () => { ov.remove(); document.body.classList.remove("spiel-laeuft"); if (["album", "personen", "albumgruppe"].includes(current)) frisch(); smHud(0); };
  const kopf = x => `<div class="pers-rk"><span class="pers-rk-k">${k[0] === "b" ? smKarteHtml(+k.slice(1), 3) : pkKarteHtml(+k.slice(1), 3)}</span><span class="pers-rk-t"><small>Regenbogen-Quiz</small><b>${esc(n)}</b><span class="pers-rk-p" role="img" aria-label="Frage ${x + 1} von 3">${[0, 1, 2].map(i => `<i class="${i < lauf().r.length ? (lauf().r[i] ? "r" : "f") : i === x ? "j" : ""}"></i>`).join("")}</span></span><button class="pers-x" data-k="zu" aria-label="Quiz schließen, später weitermachen">×</button></div>`;
  function frage() {
    const x = lauf().r.length, f = fragen[x], opt = shuffle([0, 1, 2, 3]);
    inn.innerHTML = `${kopf(x)}<h2 class="pers-f">${esc(f.f)}</h2><div class="pers-a">${opt.map((o, i) => `<button class="bib-opt" data-o="${o}"><i>${"ABCD"[i]}</i><span>${esc(f.a[o])}</span></button>`).join("")}</div><div class="rq-unten" aria-live="polite"></div><button class="btn primary pers-w" data-k="weiter" disabled>${x < 2 ? "Nächste Frage" : "Zum Ergebnis"}</button>`;
    inn.querySelector("[data-k=zu]").onclick = () => { SFX.tap(); zu(); };
    const kn = [...inn.querySelectorAll(".bib-opt")], w = inn.querySelector("[data-k=weiter]"), u = inn.querySelector(".rq-unten");
    const lesen = `<a class="ad-link" href="${rqLink(f.ref)}" target="_blank" rel="noopener">${esc(f.ref)} lesen ›</a>`;
    const streichen = () => { if (lauf().g === x + 1) kn.forEach(y => { if (lauf().w.includes(+y.dataset.o)) { y.disabled = true; y.classList.add("weg"); } }); };
    const joker = () => { const j = lauf().j, bibel = j === x + 1, frei = !j, gold = !lauf().g && saGoldsack() > 0;
      u.innerHTML = (bibel ? `<p><b>Bibel-Joker:</b> Die Antwort steht hier.</p>${lesen}` : "") + (frei || gold ? `<div class="rq-jk">${frei ? `<button class="rq-joker" data-k="joker">${svg("book")}<span><b>Bibel-Joker</b><small>Stelle nachlesen</small></span></button>` : ""}${gold ? `<button class="rq-joker" data-k="gold">${rqPreis()}<span><b>Gold-Joker</b><small>2 falsche weg</small></span></button>` : ""}</div>` : "");
      const b = u.querySelector("[data-k=joker]"), g = u.querySelector("[data-k=gold]");
      if (b) b.onclick = () => { SFX.tap(); lauf().j = x + 1; save(); joker(); };
      if (g) g.onclick = () => { if (lauf().g || !saGoldNehmen()) return; smKlang("gold"); lauf().g = x + 1; lauf().w = shuffle([1, 2, 3]).slice(0, 2); save(); streichen(); joker(); }; };
    streichen();
    joker();
    kn.forEach(b => b.onclick = () => {
      const ok = b.dataset.o === "0", l = lauf(); if (!l || l.r.length !== x) return;
      kn.forEach(y => { y.disabled = true; }); kn.find(y => y.dataset.o === "0").classList.add("richtig");
      if (ok) SFX.right(x * 4); else { b.classList.add("falsch"); SFX.wrong(); smVibr(60); }
      l.r.push(ok ? 1 : 0); save(); inn.querySelectorAll(".pers-rk-p i")[x].className = ok ? "r" : "f";
      u.innerHTML = `<p>${ok ? "<b>Richtig!</b> Nachzulesen hier:" : "<b>Leider falsch.</b> So steht es in der Bibel:"}</p>${lesen}`;
      w.disabled = false; w.focus({ preventScroll: true });
    });
    w.onclick = () => { SFX.tap(); if (lauf().r.length < 3) frage(); else ende(); };
  }
  function ende() {
    const q = rqStand(), l = q.lauf, richtig = l.r.reduce((a, b) => a + b, 0), i = +k.slice(1); q.e = l.nr; q.lauf = null;
    if (richtig < 3) {
      q.f[k] = (q.f[k] | 0) + 1; q.v = { kt: smKrugTag() || q.kt, k }; save(); const nochmal = rqNochmal() === k;
      inn.innerHTML = `<div class="pers-ende"><div class="pers-gross klein">${rqKarte(k, 3)}</div><h2>${richtig} von 3 richtig</h2><p>${esc(n)} bleibt Gold.${nochmal ? "" : ` Das nächste Quiz gibt es ${smNeueKruegeText()}.`}</p>${k[0] === "p" ? `<p>Zum Nachlesen:</p><a class="ad-link" href="${rqLink(PERSONEN[i][3])}" target="_blank" rel="noopener">${esc(PERSONEN[i][3])} lesen ›</a>` : ""}</div>${nochmal ? rqNochmalKnopf(`data-k="nochmal"`) : ""}<button class="btn ${nochmal ? "ghost" : "primary"}" data-k="zu">Zurück zum Album</button>`;
      const nk = inn.querySelector("[data-k=nochmal]"); if (nk) nk.onclick = () => { SFX.tap(); zu(); rqNochmalStarten(); };
    } else {
      if (k[0] === "b") { if (!q.b.includes(i)) q.b.push(i); } else pkInit().album[i] = PK_MAX; delete q.f[k]; save();
      inn.innerHTML = `<div class="pers-ende gewonnen"><div class="pers-dreh"><div class="pers-dreh-in"><div>${rqKarte(k, 3)}</div><div>${rqKarte(k, 4)}</div></div><canvas class="sm-fx"></canvas></div><h2>Regenbogen-Glanz!</h2><p>Alle 3 Fragen richtig. ${esc(n)} leuchtet jetzt in allen Farben.</p></div><button class="btn primary" data-k="zu">Zurück zum Album</button>`;
      const staub = smStaub(inn.querySelector("canvas")), dreh = inn.querySelector(".pers-dreh-in"), rm = smRm();
      setTimeout(() => { dreh.classList.add("um"); smKlang("glanz"); smVibr([40, 40, 80]); }, rm ? 0 : 500);
      setTimeout(() => { const r = inn.querySelector(".pers-dreh"); if (r) staub(r.clientWidth / 2, r.clientHeight / 2, 110, ["#ff8a8a", "#ffd95c", "#5fe0b0", "#7fc8ff", "#c49bff"], 5); }, rm ? 0 : 950);
    }
    inn.querySelector("[data-k=zu]").onclick = () => { SFX.tap(); if (["album", "personen"].includes(current) && current !== SA[k[0]].ansicht) go(SA[k[0]].ansicht); zu(); }; /* zum Album der ausgelosten Karte */
  }
  if (lauf().r.length < 3) frage(); else ende();
}
