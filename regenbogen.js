/* Bibelbuch-Quest – 10.153: Regenbogen-Quiz, einmal am Tag für beide Alben
   - 10.158 (MiDo): Das Quiz erscheint erst, wenn im gewählten Album alle offenen Karten Gold sind. Kommt eine neue Gruppe Personen dazu, pausiert es dort, bis auch sie Gold ist.
   - Einsatz: 1 Goldkarte aus dem Goldsack. Sie ist damit ausgegeben, egal wie das Quiz ausgeht. Der Spieler wählt, welche Goldkarte im Album leuchten soll.
   - 3 Fragen mit je 4 Antworten, alle 3 müssen stimmen. Einmal je Quiz hilft der Bibel-Joker: Er nennt die Stelle und führt zum Nachlesen (Schlachter 2000).
   - Je Karte gibt es 6 Fragen (fragen-buecher.js, fragen-personen.js, laden erst beim Quiz). Nach einem Fehlversuch kommen beim nächsten Mal die anderen 3.
   - Der Stand liegt in smInit().rq: kt = Krug-Tag des letzten Quiz, n/e = begonnene/beendete Quiz, b = Bücher im Regenbogen-Glanz (Personen: Stufe 4 im Album),
     f = Fehlversuche je Karte, lauf = laufendes Quiz { nr, k: Karte, h: Hälfte, r: [1|0 je Frage], j: Frage mit Joker + 1 }. Wer die App schließt, macht dort weiter. */
function rqStand() {
  const m = smInit(); if (!m.rq || typeof m.rq !== "object") m.rq = {}; const q = m.rq;
  if (typeof q.kt !== "string") q.kt = ""; ["n", "e"].forEach(k => { q[k] = Math.max(0, q[k] | 0); });
  if (!Array.isArray(q.b)) q.b = []; if (!q.f || typeof q.f !== "object") q.f = {};
  if (q.lauf && (!Array.isArray(q.lauf.r) || !(q.lauf.nr > q.e))) q.lauf = null;
  return q;
}
function rqMischen(o) {
  if (!o || typeof o !== "object") return; const q = rqStand();
  if (smTagZahl(o.kt) > smTagZahl(q.kt)) q.kt = o.kt;
  q.e = Math.max(q.e, o.e | 0); if (o.lauf && Array.isArray(o.lauf.r) && o.lauf.nr > q.e && (!q.lauf || o.lauf.nr > q.lauf.nr || (o.lauf.nr === q.lauf.nr && o.lauf.r.length > q.lauf.r.length))) q.lauf = o.lauf;
  if (q.lauf && !(q.lauf.nr > q.e)) q.lauf = null; q.n = Math.max(q.n, o.n | 0);
  if (Array.isArray(o.b)) q.b = [...new Set([...q.b, ...o.b.filter(i => i >= 0 && i < 66)])];
  Object.entries(o.f && typeof o.f === "object" ? o.f : {}).forEach(([k, v]) => { q.f[k] = Math.max(q.f[k] | 0, v | 0); });
}
const rqLink = s => "https://www.bibleserver.com/SLT/" + encodeURIComponent(s.split(";")[0].replace("Hohelied", "Hoheslied").replace(/ /g, "").replace(/\./g, "").replace(/–/g, "-"));
/* frei = heute noch möglich, heute = schon gespielt, zeit = Krug-Tag nicht gesichert (offline) */
function rqTag() { const t = smKrugTag(); return !t ? "zeit" : smTagZahl(rqStand().kt) >= smTagZahl(t) ? "heute" : "frei"; }
const rqGold = k => saOffen(k).filter(i => saStufe(k, i) === SM_MAX);
/* Alle offenen Karten des Albums mindestens Gold? */
const rqVoll = k => saOffen(k).length > 0 && saOffen(k).every(i => saStufe(k, i) >= SM_MAX);
const rqName = k => SA[k[0]].titel(+k.slice(1));

/* Knopf im Album: nur in einem Album ganz in Gold, ein angefangenes Quiz bleibt überall erreichbar */
function rqLeiste(k) {
  const l = rqStand().lauf; if (!l && !rqVoll(k)) return "";
  const tag = rqTag(), an = l || (tag === "frei" && saGoldsack() && rqGold(k).length);
  const t = l ? `Regenbogen-Quiz fortsetzen, Frage ${Math.min(3, l.r.length + 1)} von 3` : an ? "Regenbogen-Quiz starten" : tag === "heute" ? "Regenbogen-Quiz, heute gespielt" : "Regenbogen-Quiz, so geht es";
  return `<button class="rq-kn${an ? " an" : ""}" id="rqLeiste" aria-label="${t}"><span class="rq-ic" aria-hidden="true">?</span>${l ? "<i>!</i>" : tag === "heute" ? `<i class="ok">✓</i>` : ""}</button>`;
}
const RQ_REGELN = `<p>Dein Album ist ganz in Gold. Einmal am Tag kannst du hier eine Karte zum Leuchten bringen:</p><p><b>3 Fragen</b>, alle müssen stimmen. Einmal hilft dir der <b>Bibel-Joker</b>: Er zeigt die Stelle, und du liest nach.</p><p>Der Einsatz ist <b>1 Goldkarte aus dem Goldsack</b>. Dort landen doppelte Goldkarten, und in einem Album ganz in Gold machst du aus ${SM_TAUSCH[2]} Silberkarten im Säckchen 1 Goldkarte.</p>`;
function rqTippen() {
  if (rqStand().lauf) { rqFortsetzen(); return; }
  const k = current === "personen" ? "p" : "b", tag = rqTag(), album = rqGold(k); if (!rqVoll(k)) return;
  if (tag !== "frei" || !saGoldsack() || !album.length) { saInfo("Regenbogen-Quiz", RQ_REGELN + (!album.length ? "<p><b>Alle Karten hier leuchten schon.</b></p>" : tag === "heute" ? `<p>Heute hast du schon gespielt. Das nächste Quiz gibt es ${smNeueKruegeText()}.</p>` : tag === "zeit" ? "<p>Für das Quiz bitte kurz mit dem Internet verbinden.</p>" : "<p>Dir fehlt noch <b>1 Goldkarte im Goldsack</b>.</p>")); return; }
  saWaehler("Welche Karte soll leuchten?", "3 Fragen zu dieser Karte. Einsatz: 1 Goldkarte aus dem Goldsack.", [{ t: "", k, idx: album, s: SM_MAX }], (x, i) => rqStarten(x + i));
}
/* Knopf im Fenster einer Goldkarte */
function rqKartenKnopf(k) {
  if (saStufe(k[0], +k.slice(1)) !== SM_MAX || rqStand().lauf || !rqVoll(k[0])) return "";
  const tag = rqTag(); if (tag === "zeit") return "";
  return tag === "heute" ? `<p class="small muted">Das nächste Regenbogen-Quiz gibt es ${smNeueKruegeText()}.</p>` : saGoldsack() ? `<button class="btn rq-knopf" data-close="quiz">Regenbogen-Quiz starten</button>` : `<p class="small muted">Für das Regenbogen-Quiz brauchst du 1 Goldkarte im Goldsack.</p>`;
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
async function rqStarten(k) {
  const geht = () => !rqLaedt && !document.querySelector(".pers-ov") && !rqStand().lauf && rqTag() === "frei" && saGoldsack() > 0 && rqVoll(k[0]) && saStufe(k[0], +k.slice(1)) === SM_MAX;
  if (!geht()) return; rqLaedt = true;
  try { await rqLaden(k[0]); } catch (e) { rqNetz(); return; } finally { rqLaedt = false; }
  if (!geht()) return;
  modal(`<div class="label">Regenbogen-Quiz</div><div class="pers-gross klein">${rqKarte(k, 3)}</div><h2>${esc(rqName(k))}</h2><p>3 Fragen, alle müssen stimmen. Dein Einsatz von <b>1 Goldkarte</b> aus dem Goldsack ist dann ausgegeben. Du hast noch ${saGoldsack()}.</p><button class="btn rq-knopf" data-close="los">Quiz starten</button><button class="btn ghost" data-close="">Lieber später</button>`, a => {
    if (a !== "los" || !geht()) return;
    const q = rqStand(); if (!saGoldNehmen()) return; q.kt = smKrugTag(); q.n = Math.max(q.n, q.e) + 1; q.lauf = { nr: q.n, k, h: (q.f[k] | 0) % 2, r: [], j: 0 }; save(); smHud(0); rqSpielen();
  }).classList.add("pers-modal");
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
    const joker = () => { const j = lauf().j;
      u.innerHTML = j === x + 1 ? `<p><b>Bibel-Joker:</b> Die Antwort steht hier.</p>${lesen}` : j ? `<p>Der Bibel-Joker ist schon eingesetzt.</p>` : `<button class="rq-joker" data-k="joker">${svg("book")}<span><b>Bibel-Joker</b><small>Stelle zeigen und nachlesen, einmal je Quiz</small></span></button>`;
      const b = u.querySelector(".rq-joker"); if (b) b.onclick = () => { SFX.tap(); lauf().j = x + 1; save(); joker(); }; };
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
      q.f[k] = (q.f[k] | 0) + 1; save();
      inn.innerHTML = `<div class="pers-ende"><div class="pers-gross klein">${rqKarte(k, 3)}</div><h2>${richtig} von 3 richtig</h2><p>${esc(n)} bleibt Gold. Das nächste Quiz gibt es ${smNeueKruegeText()}, dann mit anderen Fragen.</p>${k[0] === "p" ? `<p>Zum Nachlesen:</p><a class="ad-link" href="${rqLink(PERSONEN[i][3])}" target="_blank" rel="noopener">${esc(PERSONEN[i][3])} lesen ›</a>` : ""}</div><button class="btn primary" data-k="zu">Zurück zum Album</button>`;
    } else {
      if (k[0] === "b") { if (!q.b.includes(i)) q.b.push(i); } else pkInit().album[i] = PK_MAX; delete q.f[k]; save();
      inn.innerHTML = `<div class="pers-ende gewonnen"><div class="pers-dreh"><div class="pers-dreh-in"><div>${rqKarte(k, 3)}</div><div>${rqKarte(k, 4)}</div></div><canvas class="sm-fx"></canvas></div><h2>Regenbogen-Glanz!</h2><p>Alle 3 Fragen richtig. ${esc(n)} leuchtet jetzt in allen Farben.</p></div><button class="btn primary" data-k="zu">Zurück zum Album</button>`;
      const staub = smStaub(inn.querySelector("canvas")), dreh = inn.querySelector(".pers-dreh-in"), rm = smRm();
      setTimeout(() => { dreh.classList.add("um"); smKlang("glanz"); smVibr([40, 40, 80]); }, rm ? 0 : 500);
      setTimeout(() => { const r = inn.querySelector(".pers-dreh"); if (r) staub(r.clientWidth / 2, r.clientHeight / 2, 110, ["#ff8a8a", "#ffd95c", "#5fe0b0", "#7fc8ff", "#c49bff"], 5); }, rm ? 0 : 950);
    }
    inn.querySelector("[data-k=zu]").onclick = () => { SFX.tap(); zu(); };
  }
  if (lauf().r.length < 3) frage(); else ende();
}
