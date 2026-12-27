/* Bibelbuch-Quest – 10.153: Regenbogen-Quiz für beide Alben
   - 10.160 (MiDo): Ein Abschnitt ganz in Gold genügt, also eine Buchgruppe oder eine Personengruppe. Das Quiz lost dort eine Goldkarte aus, man sucht sie nicht selbst aus.
   - 10.174 (MiDo 27.12.2026): Ein Quiz kostet 1 Goldkarte aus dem Goldsack. Wer nicht besteht, wiederholt es für dieselbe Karte beliebig oft ohne weitere Kosten.
     Keine Grenze pro Tag: Solange eine Goldkarte im Sack ist, geht auch das nächste Quiz.
   - 10.178 (MiDo 27.12.2026): Läuft in beiden Bereichen gleich, mit demselben Goldsack. Unter „Bücher“ wird ein Buch ausgelost, unter „Personen“ eine Person.
   - 10.191: Der Knopf „Quiz“ steht auf der Kachel des Abschnitts, sobald er dort bereit ist. Was noch fehlt, sagt das Fenster hinter dem Goldsack.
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
/* Abschnitte ganz in Gold in einem Album (k = "b" Bücher, "p" Personen): { n: Name, gi: Nummer, frei: Goldkarten, die noch nicht leuchten } */
const rqAbschnitte = k => SA[k].gruppen().map((g, gi) => ({ ...g, gi })).filter(g => !g.ab && g.idx.every(i => saStufe(k, i) >= SM_MAX)).map(g => ({ n: g.n, gi: g.gi, frei: g.idx.filter(i => saStufe(k, i) === SM_MAX).map(i => k + i) }));
/* Eine Goldkarte im angetippten Abschnitt auslosen */
function rqLosen(k, gi) { const a = rqAbschnitte(k).find(x => x.gi === gi); return a && a.frei.length ? a.frei[Math.floor(Math.random() * a.frei.length)] : ""; }
const rqName = k => SA[k[0]].titel(+k.slice(1));

/* Der offene Abschnitt, dem am wenigsten Goldkarten fehlen: { n: Name, da, von }, oder null */
function rqNaechster(k) {
  const l = SA[k].gruppen().filter(g => !g.ab).map(g => ({ n: g.n, da: g.idx.filter(i => saStufe(k, i) >= SM_MAX).length, von: g.idx.length })).filter(x => x.da < x.von);
  return l.sort((a, b) => (a.von - a.da) - (b.von - b.da) || b.da - a.da)[0] || null;
}
/* 10.191 (MiDo): Der Quiz-Knopf erscheint als rundes Siegel direkt auf der Kachel, sobald das Quiz dort bereit ist, und lost nur in diesem Abschnitt.
   Ein begonnenes Quiz steht als „Weiter“ auf seiner Kachel, bis es geschafft ist. So lange zeigen andere Kacheln keinen Knopf. */
const rqGruppe = c => c[0] === "b" ? ALL[+c.slice(1)].gi : PERSONEN[+c.slice(1)][4];
function rqKachelArt(k, gi) {
  if (saFliegt) return ""; const l = rqStand().lauf; if (l) return l.k[0] === k && rqGruppe(l.k) === gi ? "weiter" : "";
  return saGoldsack() && rqAbschnitte(k).some(x => x.gi === gi && x.frei.length) ? "neu" : "";
}
const rqBereit = k => SA[k].gruppen().some((g, gi) => rqKachelArt(k, gi));
function rqKachel(k, gi) {
  const art = rqKachelArt(k, gi); if (!art) return "";
  return `<button class="rq-ka${art === "weiter" ? " weiter" : ""}" data-rq="${k + gi}" aria-label="Regenbogen-Quiz in „${SA[k].gruppen()[gi].n}“ ${art === "weiter" ? "fortsetzen" : "starten, kostet 1 Goldkarte"}"><i aria-hidden="true">?</i><b>${art === "weiter" ? "Weiter" : "Quiz"}</b></button>`;
}
function rqVerdrahten(wo) {
  wo.querySelectorAll("[data-rq]").forEach(b => b.onclick = () => { if (saFliegt) return; SFX.tap(); if (rqStand().lauf) rqFortsetzen(); else rqStarten(b.dataset.rq[0], +b.dataset.rq.slice(1)); });
}
/* Ein Satz im Goldsack-Fenster: wo das Quiz bereit ist oder was noch fehlt */
function rqHinweis(k) {
  const l = rqStand().lauf, frei = rqAbschnitte(k).filter(x => x.frei.length), z = rqNaechster(k);
  const t = l ? `<b>Dein Quiz läuft noch.</b> Tippe unter „${SA[l.k[0]].name}“ auf „Weiter“.`
    : frei.length ? saGoldsack() ? "<b>Quiz bereit!</b> Tippe auf der Kachel auf „Quiz“." : "<b>Dein Goldsack ist noch leer.</b> Mit der nächsten doppelten Goldkarte geht es los."
    : z ? `Das Quiz erscheint auf der Kachel, sobald dort alles Gold ist. In „${z.n}“ fehl${z.von - z.da === 1 ? "t noch <b>1 Goldkarte</b>" : `en noch <b>${z.von - z.da} Goldkarten</b>`}.` : "<b>Hier leuchten schon alle Karten.</b>";
  return `<p>${t}</p>`;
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
async function rqStarten(a, gi) {
  const k = rqLosen(a, gi), geht = () => !rqLaedt && !document.querySelector(".pers-ov") && !rqStand().lauf && saGoldsack() > 0 && k && saStufe(k[0], +k.slice(1)) === SM_MAX;
  if (!geht()) return; rqLaedt = true;
  try { await rqLaden(k[0]); } catch (e) { rqNetz(); return; } finally { rqLaedt = false; }
  if (!geht()) return;
  /* Die ausgeloste Karte bleibt bis zum Start geheim, sonst könnte man durch Schließen neu losen */
  modal(`<div class="smt-info"><h2>Regenbogen-Quiz</h2><p>Das Los wählt ${a === "b" ? "ein Buch" : "eine Person"} aus:<br><b>${SA[a].gruppen()[gi].n}</b></p><p><b>3 Fragen</b>, alle müssen stimmen. Wiederholen kostet nichts.</p></div><button class="btn rq-knopf" data-close="los">Quiz starten ${rqPreis()}</button><button class="btn ghost" data-close="">Lieber später</button>`, x => {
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
