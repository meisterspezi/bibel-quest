/* Bibelbuch-Quest – 10.153: Regenbogen-Quiz für beide Alben
   - 10.160 (MiDo): Ein Abschnitt ganz in Gold genügt, also eine Buchgruppe oder eine Personengruppe. Das Quiz lost dort eine Goldkarte aus, man sucht sie nicht selbst aus.
   - 10.174 (MiDo 27.12.2026): Ein Quiz kostet 1 Goldkarte aus dem Goldsack. Wer nicht besteht, wiederholt es für dieselbe Karte beliebig oft ohne weitere Kosten.
     Keine Grenze pro Tag: Solange eine Goldkarte im Sack ist, geht auch das nächste Quiz.
   - 10.178 (MiDo 27.12.2026): Läuft in beiden Bereichen gleich, mit demselben Goldsack. Unter „Bücher“ wird ein Buch ausgelost, unter „Personen“ eine Person.
   - 10.188: Der Knopf „Quiz“ steht immer neben dem Goldsack und zeigt, was noch fehlt.
   - 3 Fragen mit je 4 Antworten, alle 3 müssen stimmen. Einmal je Quiz hilft der Bibel-Joker: Er nennt die Stelle und führt zum Nachlesen (Schlachter 2000).
   - Je Karte gibt es 6 Fragen (fragen-buecher.js, fragen-personen.js, laden erst beim Quiz). Nach jedem Fehlversuch wechseln sie zu den anderen 3.
   - Der Stand liegt in smInit().rq: n/e = begonnene/beendete Durchgänge, b = Bücher im Regenbogen-Glanz (Personen: Stufe 4 im Album),
     f = Fehlversuche je Karte, lauf = laufender Durchgang { nr, k: Karte, h: Hälfte, r: [1|0 je Frage], j: Frage mit Joker + 1 }. Nach einem Fehlversuch
     steht dort sofort der nächste, darum bleibt das bezahlte Quiz offen, bis es geschafft ist, auch wenn man die App schließt. */
function rqStand() {
  const m = smInit(); if (!m.rq || typeof m.rq !== "object") m.rq = {}; const q = m.rq;
  ["n", "e"].forEach(k => { q[k] = Math.max(0, q[k] | 0); });
  if (!Array.isArray(q.b)) q.b = []; if (!q.f || typeof q.f !== "object") q.f = {};
  if (q.lauf && (!Array.isArray(q.lauf.r) || !(q.lauf.nr > q.e))) q.lauf = null;
  return q;
}
function rqMischen(o) {
  if (!o || typeof o !== "object") return; const q = rqStand();
  q.e = Math.max(q.e, o.e | 0); if (o.lauf && Array.isArray(o.lauf.r) && o.lauf.nr > q.e && (!q.lauf || o.lauf.nr > q.lauf.nr || (o.lauf.nr === q.lauf.nr && o.lauf.r.length > q.lauf.r.length))) q.lauf = o.lauf;
  if (q.lauf && !(q.lauf.nr > q.e)) q.lauf = null; q.n = Math.max(q.n, o.n | 0);
  if (Array.isArray(o.b)) q.b = [...new Set([...q.b, ...o.b.filter(i => i >= 0 && i < 66)])];
  Object.entries(o.f && typeof o.f === "object" ? o.f : {}).forEach(([k, v]) => { q.f[k] = Math.max(q.f[k] | 0, v | 0); });
}
const rqLink = s => "https://www.bibleserver.com/SLT/" + encodeURIComponent(s.split(";")[0].replace("Hohelied", "Hoheslied").replace(/ /g, "").replace(/\./g, "").replace(/–/g, "-"));
/* Abschnitte ganz in Gold in einem Album (k = "b" Bücher, "p" Personen): { n: Name, frei: Goldkarten, die noch nicht leuchten } */
const rqAbschnitte = k => SA[k].gruppen().filter(g => !g.ab && g.idx.every(i => saStufe(k, i) >= SM_MAX)).map(g => ({ n: g.n, frei: g.idx.filter(i => saStufe(k, i) === SM_MAX).map(i => k + i) }));
/* Erst den Abschnitt auslosen, dann die Karte darin */
function rqLosen(k) { const z = l => l[Math.floor(Math.random() * l.length)], a = z(rqAbschnitte(k).filter(x => x.frei.length)); return a ? z(a.frei) : ""; }
const rqName = k => SA[k[0]].titel(+k.slice(1));

/* Der offene Abschnitt, dem am wenigsten Goldkarten fehlen: { n: Name, da, von }, oder null */
function rqNaechster(k) {
  const l = SA[k].gruppen().filter(g => !g.ab).map(g => ({ n: g.n, da: g.idx.filter(i => saStufe(k, i) >= SM_MAX).length, von: g.idx.length })).filter(x => x.da < x.von);
  return l.sort((a, b) => (a.von - a.da) - (b.von - b.da) || b.da - a.da)[0] || null;
}
/* 10.188 Knopf neben dem Goldsack (MiDo: „Quiz direkt am Goldsack“): immer zu sehen, bunt = bereit, dunkel = er zeigt, was noch fehlt */
function rqLeiste(k) {
  const l = rqStand().lauf, frei = rqAbschnitte(k).some(x => x.frei.length), an = l || (frei && saGoldsack()), z = !an && !frei && rqNaechster(k);
  const text = l ? "Weiter" : an ? "" : frei ? "Sack leer" : z ? `${z.da}/${z.von} Gold` : "Geschafft";
  const sagt = l ? "fortsetzen: " + esc(rqName(l.k)) : an ? "starten, kostet 1 Goldkarte" : frei ? "Goldsack ist leer" : z ? `${z.da} von ${z.von} Goldkarten in „${z.n}“` : "alle Karten leuchten";
  return `<button class="rq-kn${an ? " an" : ""}" id="rqLeiste" aria-label="Regenbogen-Quiz, ${sagt}"><span class="rq-ic" aria-hidden="true">?</span><span><b>Quiz</b>${text ? `<small>${text}</small>` : ""}</span>${l ? "<i>!</i>" : ""}</button>`;
}
const RQ_REGELN = `<p>Eine Goldkarte aus dem <b>Goldsack</b> startet das Quiz. Das Los wählt dafür eine Karte aus einem Abschnitt, der ganz in Gold ist: unter „Bücher“ ein Buch, unter „Personen“ eine Person.</p><p><b>3 Fragen</b>, alle müssen stimmen, dann leuchtet die Karte im Regenbogen-Glanz. Nicht geschafft? Wiederhole es kostenlos, so oft du willst.</p>`;
function rqTippen(k) {
  if (rqStand().lauf) { rqFortsetzen(); return; }
  const frei = rqAbschnitte(k).some(x => x.frei.length), z = rqNaechster(k);
  if (frei && saGoldsack()) { rqStarten(k); return; }
  saInfo("Regenbogen-Quiz", RQ_REGELN + (frei ? "<p><b>Dein Goldsack ist noch leer.</b> Dort landen doppelte Goldkarten.</p>" : z ? `<p><b>${z.von - z.da === 1 ? "Es fehlt noch 1 Goldkarte" : `Es fehlen noch ${z.von - z.da} Goldkarten`} in „${z.n}“.</b></p>` : "<p><b>Hier leuchten schon alle Karten.</b></p>"));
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
/* Nächster Durchgang: nach jedem Fehlversuch die anderen 3 Fragen */
const rqBeginnen = k => { const q = rqStand(); q.n = Math.max(q.n, q.e) + 1; q.lauf = { nr: q.n, k, h: (q.f[k] | 0) % 2, r: [], j: 0 }; save(); };
async function rqStarten(a) {
  const k = rqLosen(a), geht = () => !rqLaedt && !document.querySelector(".pers-ov") && !rqStand().lauf && saGoldsack() > 0 && k && saStufe(k[0], +k.slice(1)) === SM_MAX;
  if (!geht()) return; rqLaedt = true;
  try { await rqLaden(k[0]); } catch (e) { rqNetz(); return; } finally { rqLaedt = false; }
  if (!geht()) return;
  const l = rqAbschnitte(a).filter(x => x.frei.length).map(x => x.n), mehr = l.length - 3;
  /* Die ausgeloste Karte bleibt bis zum Start geheim, sonst könnte man durch Schließen neu losen */
  modal(`<div class="smt-info"><h2>Regenbogen-Quiz</h2><p>Das Los wählt ${a === "b" ? "ein Buch" : "eine Person"} aus:<br><b>${l.slice(0, 3).join(", ")}</b>${mehr > 0 ? ` und ${mehr} ${mehr > 1 ? "weiteren Abschnitten" : "weiterem Abschnitt"}` : ""}</p><p><b>3 Fragen</b>, alle müssen stimmen. Wiederholen kostet nichts.</p></div><button class="btn rq-knopf" data-close="los">Quiz starten ${rqPreis()}</button><button class="btn ghost" data-close="">Lieber später</button>`, x => {
    if (x !== "los" || !geht() || !saGoldNehmen()) return;
    rqBeginnen(k); smHud(0); rqSpielen();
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
    const joker = () => { const j = lauf().j; if (j === x + 1) u.innerHTML = `<p><b>Bibel-Joker:</b> Die Antwort steht hier.</p>${lesen}`;
      else if (j) u.innerHTML = ""; else { u.innerHTML = `<button class="rq-joker" data-k="joker">${svg("book")}<span><b>Bibel-Joker</b><small>Stelle nachlesen</small></span></button>`; u.firstElementChild.onclick = () => { SFX.tap(); lauf().j = x + 1; save(); joker(); }; } };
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
      q.f[k] = (q.f[k] | 0) + 1; rqBeginnen(k);
      inn.innerHTML = `<div class="pers-ende"><div class="pers-gross klein">${rqKarte(k, 3)}</div><h2>${richtig} von 3 richtig</h2><p>Gleich nochmal? Das kostet nichts.</p>${k[0] === "p" ? `<p>Zum Nachlesen:</p><a class="ad-link" href="${rqLink(PERSONEN[i][3])}" target="_blank" rel="noopener">${esc(PERSONEN[i][3])} lesen ›</a>` : ""}</div><button class="btn rq-knopf" data-k="nochmal">Nochmal versuchen</button><button class="btn ghost" data-k="zu">Zurück zum Album</button>`;
      inn.querySelector("[data-k=nochmal]").onclick = () => { SFX.tap(); zu(); rqSpielen(); };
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
