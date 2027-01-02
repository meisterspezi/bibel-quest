/* Bibelbuch-Quest – 10.153: Regenbogen-Quiz für beide Alben
   - 10.160 (MiDo): Ein Abschnitt ganz in Gold genügt, also eine Buchgruppe oder eine Personengruppe. Das Quiz lost dort eine Goldkarte aus, man sucht sie nicht selbst aus.
   - 10.174 (MiDo 27.12.2026): Ein Quiz kostet 1 Goldkarte aus dem Goldsack. Wer nicht besteht, wiederholt es für dieselbe Karte beliebig oft ohne weitere Kosten.
   - 10.289 (MiDo 1.1.2027): Nur 1 neues Quiz am Tag, Bücher und Personen zusammen. Die Grenze gilt für eine neue Karte; ein offenes Quiz darf man jederzeit beliebig oft wiederholen.
   - 10.178 (MiDo 27.12.2026): Läuft in beiden Bereichen gleich, mit demselben Goldsack. Unter „Bücher“ wird ein Buch ausgelost, unter „Personen“ eine Person.
   - 10.190: Das Quiz liegt auf jedem Stapel, der ganz in Gold ist, und lost nur eine Karte aus diesem Stapel.
   - 5 Fragen mit je 4 Antworten, alle 5 müssen stimmen (MiDo 27.12.2026, vorher 3). Der Bibel-Joker hilft bei jeder Frage und verbraucht sich nicht (MiDo 29.12.2026, vorher einmal je Quiz): Er nennt die Stelle und führt zum Nachlesen (Schlachter 2000).
   - 10.294 (MiDo 1.1.2027: „Nur Falsches wiederholen“): Richtig beantwortete Fragen bleiben geschafft. Ein neuer Anlauf stellt nur noch die falschen, dieselben Fragen noch einmal. Ersetzt „nach jedem Fehlversuch die nächsten 5“.
   - 10.294 (MiDo 1.1.2027: „Eigene Zeile im Album“): rqZeile() steht immer über den Karten und nennt den nächsten Schritt.
   - Je Karte gibt es bis zu 10 Fragen (fragen-buecher.js, fragen-personen.js, laden erst beim Quiz).
   - Manna: je 10 richtige Antworten 1, fürs Bestehen 5 (smQuizRichtig, smQuizBestanden in sammel.js).
   - Der Stand liegt in smInit().rq: n/e = begonnene/beendete Durchgänge, b = Bücher im Regenbogen-Glanz (Personen: Stufe 4 im Album),
     f = Fehlversuche je Karte, lauf = laufender Durchgang { nr, k: Karte, h: Runde im Fragenvorrat, r: [1|0 je gestellter Frage], j: letzte Frage mit Joker + 1, g: in früheren Anläufen geschaffte Fragen (0–4) }, t = Tag, an dem zuletzt ein neues Quiz begann (JJJJMMTT). Nach einem Fehlversuch
     steht dort sofort der nächste, darum bleibt das bezahlte Quiz offen, bis es geschafft ist, auch wenn man die App schließt. */
const RQ_N = 5;
function rqStand() {
  const m = smInit(); if (!m.rq || typeof m.rq !== "object") m.rq = {}; const q = m.rq;
  ["n", "e", "t"].forEach(k => { q[k] = Math.max(0, q[k] | 0); });
  if (!Array.isArray(q.b)) q.b = []; if (!q.f || typeof q.f !== "object") q.f = {};
  if (q.lauf && (!Array.isArray(q.lauf.r) || !(q.lauf.nr > q.e))) q.lauf = null;
  return q;
}
function rqMischen(o) {
  if (!o || typeof o !== "object") return; const q = rqStand();
  q.t = Math.max(q.t, o.t | 0); q.e = Math.max(q.e, o.e | 0); if (o.lauf && Array.isArray(o.lauf.r) && o.lauf.nr > q.e && (!q.lauf || o.lauf.nr > q.lauf.nr || (o.lauf.nr === q.lauf.nr && o.lauf.r.length > q.lauf.r.length))) q.lauf = o.lauf;
  if (q.lauf && !(q.lauf.nr > q.e)) q.lauf = null; q.n = Math.max(q.n, o.n | 0);
  if (Array.isArray(o.b)) q.b = [...new Set([...q.b, ...o.b.filter(i => i >= 0 && i < 66)])];
  Object.entries(o.f && typeof o.f === "object" ? o.f : {}).forEach(([k, v]) => { q.f[k] = Math.max(q.f[k] | 0, v | 0); });
}
/* Heute schon ein neues Quiz begonnen? */
/* Noch offene Fragen des laufenden Anlaufs, als Nummern 0–4 */
const rqOffen = l => { const g = Array.isArray(l.g) ? l.g : []; return Array.from({ length: RQ_N }, (_, i) => i).filter(i => !g.includes(i)); };
const rqHeute = () => rqStand().t === smTagZahl(today());
const rqLink = s => "https://www.bibleserver.com/SLT/" + encodeURIComponent(s.split(";")[0].replace("Hohelied", "Hoheslied").replace(/ /g, "").replace(/\./g, "").replace(/–/g, "-"));
/* Goldkarten eines Stapels (Buch- oder Personengruppe), die noch nicht leuchten. Leer, solange der Stapel nicht ganz in Gold ist */
const rqFrei = (k, g) => !g.ab && g.idx.every(i => saStufe(k, i) >= SM_MAX) ? g.idx.filter(i => saStufe(k, i) === SM_MAX) : [];
const rqName = k => SA[k[0]].titel(+k.slice(1));

/* 10.190 (MiDo: „Ganzer Stapel leuchtet“, mit Anzahl): Das Quiz liegt auf jedem Stapel, der ganz in Gold ist, und lost eine Karte aus diesem Stapel.
   "bereit" · "leer" = Goldsack leer · "weiter" = hier ist ein Quiz offen · "wartet" = woanders ist eins offen · "morgen" = heute schon ein Quiz begonnen · "" = kein Quiz auf diesem Stapel */
function rqStapel(k, g) {
  const l = rqStand().lauf; if (l && l.k[0] === k && g.idx.includes(+l.k.slice(1))) return "weiter";
  return !rqFrei(k, g).length ? "" : l ? "wartet" : !saGoldsack() ? "leer" : rqHeute() ? "morgen" : "bereit";
}
const RQ_SAGT = { bereit: "starten", leer: "Goldsack ist leer", weiter: "weiterspielen", wartet: "erst das offene beenden", morgen: "morgen wieder" };
const rqSchild = (q, id, g) => `<button class="rq-tip" data-rq="${id}" aria-label="Regenbogen-Quiz ${g.n}: ${RQ_SAGT[q]}"><span class="rq-sch">${q === "weiter" ? "Weiter" : `<span class="rq-ic">?</span>Quiz`}</span></button>`;
/* Tippen auf das Schild. Ein offenes Quiz geht sofort weiter, sonst kommt ein kurzes Fenster. Zurück: Kreuz, Tipp daneben oder Zurück-Taste */
function rqTippen(k, g) {
  const q = rqStapel(k, g), l = rqStand().lauf; if (!q) return; if (q === "weiter") { rqFortsetzen(); return; }
  const [t, x, kn] = q === "bereit" ? ["Bring dein Gold zum Leuchten!", `<p>Beantworte <b>${RQ_N} Fragen</b>, dann strahlt eine Karte im Regenbogen. Was falsch war, darfst du <b>gleich nochmal</b> versuchen.</p><p class="rq-lohn"><b>+${SM_QUIZ_MANNA} Manna</b></p>`, `<button class="btn rq-knopf" data-close="los">Quiz starten ${rqPreis()}</button>`]
    : q === "leer" && saSackBereit(2) ? ["Hol dir eine Goldkarte", `<p>Tausche <b>${SM_TAUSCH[2]} Silberkarten</b> gegen <b>1 Goldkarte</b>. Damit startest du das Quiz${rqHeute() ? " von morgen" : ""}.</p>`, `<button class="btn rq-knopf" data-close="tausch">Silber tauschen</button>`]
    : q === "leer" ? ["Dein Goldsack ist leer", "<p>Eine <b>doppelte Goldkarte</b> aus den Krügen startet das Quiz.</p>", `<button class="btn primary" data-close="x">Verstanden</button>`]
    : q === "morgen" ? ["Morgen geht es weiter", `<p>Dein Quiz für heute hast du geschafft. Jeden Tag gibt es ein neues.</p>`, `<button class="btn primary" data-close="x">Verstanden</button>`]
    : ["Ein Quiz ist noch offen", `<p><b>${esc(rqName(l.k))}</b> wartet auf dich.</p>`, `<button class="btn rq-knopf" data-close="offen">Weiterspielen</button>`];
  const m = modal(`<button class="pers-x rq-zu" data-close="x" aria-label="Schließen">×</button><div class="smt-info rq-fenster"><h2>${t}</h2>${x}</div>${kn}`, x => { if (x === "los") rqStarten(k, g); else if (x === "offen") rqFortsetzen(); else if (x === "tausch") { saSackTausch(2, 1); rqTippen(k, g); } });
  m.dataset.frei = "1"; m.classList.add("rq-m");
}

/* Zeile im Album, immer sichtbar und für beide Alben gleich: der nächste Schritt zum Quiz. Mehrere goldene Stapel: kurz auswählen, zuerst die des offenen Albums */
function rqWeg(k) {
  const l = rqStand().lauf, rest = l ? rqOffen(l).filter((_, i) => !l.r[i]).length : 0;
  if (l) return { a: "weiter", t: "Weiterspielen", u: esc(rqName(l.k)) + (rest ? `: noch ${rest} ${rest === 1 ? "Frage" : "Fragen"}` : ": geschafft!") };
  const alle = [k, k === "b" ? "p" : "b"].flatMap(a => SA[a].gruppen().map((g, i) => ({ k: a, g, id: a + i }))).filter(x => !x.g.ab), st = alle.filter(x => rqFrei(x.k, x.g).length);
  if (st.length) return !saGoldsack() && saSackBereit(2) ? { a: "tausch", st, t: "Silber gegen Gold tauschen", u: rqHeute() ? "Für das Quiz von morgen" : "Dann kannst du das Quiz starten" } : !saGoldsack() ? { a: "leer", st, t: "Goldsack ist leer", u: "Eine doppelte Goldkarte startet das Quiz" } : rqHeute() ? { a: "morgen", st, t: "Morgen wieder", u: "Jeden Tag gibt es ein neues Quiz" }
    : { a: "los", st, t: "Jetzt starten", u: st.length === 1 ? `Stapel „${st[0].g.n}“ ist ganz Gold` : `${st.length} Stapel sind ganz Gold` };
  const f = alle.map(x => ({ ...x, n: x.g.idx.filter(i => saStufe(x.k, i) < SM_MAX).length })).filter(x => x.n).sort((a, b) => a.n - b.n)[0];
  return f ? { a: "fehlt", f, t: f.n === 1 ? "Noch 1 Goldkarte" : `Noch ${f.n} Goldkarten`, u: `Dann startet das Quiz bei „${f.g.n}“` } : { a: "fertig", t: "Alles leuchtet", u: "Alle Karten sind Regenbogen" };
}
function rqZeile(k) { const w = rqWeg(k); return `<button class="rq-zeile${["los", "weiter", "tausch"].includes(w.a) ? " an" : ""}" id="rqZeile"><span class="rq-ic">?</span><span class="rq-zt"><small>Regenbogen-Quiz</small><b>${w.t}</b><em>${w.u}</em></span>${w.a === "los" ? rqPreis() : w.a === "fertig" || w.a === "morgen" ? "" : `<i aria-hidden="true">›</i>`}</button>`; }
function rqZeileTippen(k) {
  const w = rqWeg(k); if (w.a === "weiter") { rqFortsetzen(); return; }
  if (w.a === "tausch") { saSackFenster(2, () => { if (!rqHeute()) rqZeileTippen(k); }); return; }
  if (w.a === "fertig") return; if (w.a === "fehlt") { if (w.f.id[0] === k && current === SA[k].ansicht) { saZuGruppe(w.f.id); return; } go("albumgruppe", w.f.id); return; }
  if (w.a !== "los" || w.st.length === 1) { rqTippen(w.st[0].k, w.st[0].g); return; }
  const m = modal(`<button class="pers-x rq-zu" data-close="x" aria-label="Schließen">×</button><div class="smt-info rq-fenster"><h2>Welcher Stapel?</h2><p>Eine Karte daraus wird ausgelost.</p></div><div class="rq-wahl">${w.st.map(x => `<button class="btn ghost" data-close="${x.id}">${x.g.n}</button>`).join("")}</div>`, id => { const x = w.st.find(y => y.id === id); if (x) rqTippen(x.k, x.g); });
  m.dataset.frei = "1"; m.classList.add("rq-m");
}

/* 10.301: Roter Punkt am Album, wenn nur noch der Tausch Silber gegen Gold fehlt, um heute ein neues Quiz zu starten */
function rqTauschHinweis() { return smGemischt() && !rqStand().lauf && !rqHeute() && !saGoldsack() && rqWeg("b").a === "tausch"; }

/* ---------- Fragen ---------- */
const rqLader = {};
function rqLaden(k) {
  const datei = k === "b" ? "fragen-buecher.js" : "fragen-personen.js";
  if (k === "b" ? typeof BUECHER_FRAGEN !== "undefined" : typeof PERSONEN_FRAGEN !== "undefined") return Promise.resolve();
  return rqLader[k] || (rqLader[k] = new Promise((ok, fehler) => { const s = document.createElement("script"); s.src = datei; s.onload = ok; s.onerror = () => { rqLader[k] = null; s.remove(); fehler(); }; document.head.appendChild(s); }));
}
/* Die Fragen einer Karte sind je Spieler fest gemischt. Jede Runde nimmt die nächsten 5, am Ende geht es vorn weiter */
function rqFragen(k, h) {
  const i = +k.slice(1), id = k[0] === "b" ? ALL[i].b : PERSONEN[i][0], alle = k[0] === "b" ? BUECHER_FRAGEN[id] : PERSONEN_FRAGEN[id], z = rngVon(hash("rq" + S.pid + id));
  const m = alle.map(f => [z(), f]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  return Array.from({ length: RQ_N }, (_, j) => m[((h | 0) * RQ_N + j) % m.length]);
}
const rqNetz = () => toast("Das Quiz lädt gerade nicht. Bitte kurz mit dem Internet verbinden.");
let rqLaedt = false;
const rqPreis = () => `<span class="rq-preis" role="img" aria-label="kostet 1 Goldkarte">1${SM_GOLDSACK}</span>`;
/* Nächster Durchgang. Nach einem Fehlversuch mit derselben Runde h und den schon geschafften Fragen g */
const rqBeginnen = (k, h, g) => { const q = rqStand(); q.n = Math.max(q.n, q.e) + 1; q.lauf = { nr: q.n, k, h: h === undefined ? q.f[k] | 0 : h, r: [], j: 0, g: g || [] }; save(); };
async function rqStarten(k, g) {
  if (rqLaedt) return; rqLaedt = true;
  try { await rqLaden(k); } catch (e) { rqNetz(); return; } finally { rqLaedt = false; }
  const l = rqFrei(k, g); if (!l.length || rqStand().lauf || rqHeute() || document.querySelector(".pers-ov") || !saGoldNehmen()) return;
  rqStand().t = smTagZahl(today()); rqBeginnen(k + l[Math.floor(Math.random() * l.length)]); smHud(0); rqSpielen();
}
async function rqFortsetzen() {
  const l = rqStand().lauf; if (!l || rqLaedt) return; rqLaedt = true;
  try { await rqLaden(l.k[0]); } catch (e) { rqNetz(); return; } finally { rqLaedt = false; }
  if (!document.querySelector(".pers-ov")) rqSpielen();
}
const rqKarte = (k, s) => k[0] === "b" ? smKarteHtml(+k.slice(1), s) : pkKarteHtml(+k.slice(1), s, true);

/* ---------- Spielfläche ---------- */
function rqSpielen() {
  const k = rqStand().lauf.k, n = rqName(k), fragen = rqFragen(k, rqStand().lauf.h), offen = rqOffen(rqStand().lauf), N = offen.length, ov = document.createElement("div");
  ov.className = "pers-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Regenbogen-Quiz: " + n); ov.innerHTML = `<div class="pers-ov-in"></div>`;
  document.body.appendChild(ov); document.body.classList.add("spiel-laeuft");
  const inn = ov.firstElementChild, lauf = () => rqStand().lauf;
  const zu = () => { ov.remove(); document.body.classList.remove("spiel-laeuft"); if (["album", "personen", "albumgruppe"].includes(current)) frisch(); smHud(0); };
  const kopf = x => `<div class="pers-rk"><span class="pers-rk-k">${k[0] === "b" ? smKarteHtml(+k.slice(1), 3) : pkKarteHtml(+k.slice(1), 3)}</span><span class="pers-rk-t"><small>Regenbogen-Quiz</small><b>${esc(n)}</b><span class="pers-rk-p" role="img" aria-label="Frage ${x + 1} von ${N}${N < RQ_N ? `, ${RQ_N - N} schon geschafft` : ""}">${fragen.map((_, i) => { const p = offen.indexOf(i); return `<i class="${p < 0 ? "r" : p < lauf().r.length ? (lauf().r[p] ? "r" : "f") : p === x ? "j" : ""}"></i>`; }).join("")}</span></span><button class="pers-x" data-k="zu" aria-label="Quiz schließen, später weitermachen">×</button></div>`;
  function frage() {
    const x = lauf().r.length, f = fragen[offen[x]], opt = shuffle([0, 1, 2, 3]);
    inn.innerHTML = `${kopf(x)}<h2 class="pers-f">${esc(f.f)}</h2><div class="pers-a">${opt.map((o, i) => `<button class="bib-opt" data-o="${o}"><i>${"ABCD"[i]}</i><span>${esc(f.a[o])}</span></button>`).join("")}</div><div class="rq-unten" aria-live="polite"></div><button class="btn primary pers-w" data-k="weiter" disabled>${x < N - 1 ? "Nächste Frage" : "Zum Ergebnis"}</button>`;
    inn.querySelector("[data-k=zu]").onclick = () => { SFX.tap(); zu(); };
    const kn = [...inn.querySelectorAll(".bib-opt")], w = inn.querySelector("[data-k=weiter]"), u = inn.querySelector(".rq-unten");
    const lesen = `<a class="ad-link" href="${rqLink(f.ref)}" target="_blank" rel="noopener">${esc(f.ref)} lesen ›</a>`;
    const joker = () => { if (lauf().j === x + 1) u.innerHTML = `<p><b>Bibel-Joker:</b> Die Antwort steht hier.</p>${lesen}`;
      else { u.innerHTML = `<button class="rq-joker" data-k="joker">${svg("book")}<span><b>Bibel-Joker</b><small>Bei jeder Frage die Stelle nachlesen</small></span></button>`; u.firstElementChild.onclick = () => { SFX.tap(); lauf().j = x + 1; save(); joker(); }; } };
    joker();
    kn.forEach(b => b.onclick = () => {
      const ok = b.dataset.o === "0", l = lauf(); if (!l || l.r.length !== x) return;
      kn.forEach(y => { y.disabled = true; }); kn.find(y => y.dataset.o === "0").classList.add("richtig");
      if (ok) SFX.right(x * 4); else { b.classList.add("falsch"); SFX.wrong(); smVibr(60); }
      l.r.push(ok ? 1 : 0); save(); const mn = ok ? smQuizRichtig() : 0; inn.querySelectorAll(".pers-rk-p i")[offen[x]].className = ok ? "r" : "f";
      u.innerHTML = `<p>${ok ? `<b>Richtig!</b>${mn ? ` <b class="rq-mn">+${mn} Manna</b>` : ""} Nachzulesen hier:` : "<b>Leider falsch.</b> So steht es in der Bibel:"}</p>${lesen}`;
      w.disabled = false; w.focus({ preventScroll: true });
    });
    w.onclick = () => { SFX.tap(); if (lauf().r.length < N) frage(); else ende(); };
  }
  function ende() {
    const q = rqStand(), l = q.lauf, falsch = offen.filter((_, p) => !l.r[p]), richtig = RQ_N - falsch.length, i = +k.slice(1); q.e = l.nr; q.lauf = null;
    if (richtig < RQ_N) {
      rqBeginnen(k, l.h, fragen.map((_, y) => y).filter(y => !falsch.includes(y))); const nf = falsch.length;
      inn.innerHTML = `<div class="pers-ende"><div class="pers-gross klein">${rqKarte(k, 3)}</div><h2>${richtig} von ${RQ_N} richtig</h2><p>${richtig ? `${richtig === 1 ? "Eine Frage hast" : richtig + " Fragen hast"} du sicher. ` : ""}<b>Nur noch ${nf === 1 ? "eine Frage" : nf + " Fragen"}</b>, das kostet nichts.</p>${k[0] === "p" ? `<p>Zum Nachlesen:</p><a class="ad-link" href="${rqLink(PERSONEN[i][3])}" target="_blank" rel="noopener">${esc(PERSONEN[i][3])} lesen ›</a>` : ""}</div><button class="btn rq-knopf" data-k="nochmal">${nf === 1 ? "Die Frage nochmal" : `Die ${nf} Fragen nochmal`}</button><button class="btn ghost" data-k="zu">Zurück zum Album</button>`;
      inn.querySelector("[data-k=nochmal]").onclick = () => { SFX.tap(); zu(); rqSpielen(); };
    } else {
      if (k[0] === "b") { if (!q.b.includes(i)) q.b.push(i); } else pkInit().album[i] = PK_MAX; delete q.f[k]; save(); const mn = smQuizBestanden();
      inn.innerHTML = `<div class="pers-ende gewonnen"><div class="pers-dreh"><div class="pers-dreh-in"><div>${rqKarte(k, 3)}</div><div>${rqKarte(k, 4)}</div></div><canvas class="sm-fx"></canvas></div><h2>Regenbogen-Glanz!</h2><p>Alle ${RQ_N} Fragen geschafft. ${esc(n)} leuchtet jetzt in allen Farben.${rqHeute() ? " Morgen gibt es das nächste Quiz." : ""}</p>${mn ? `<p class="rq-lohn"><b>+${mn} Manna</b></p>` : ""}</div><button class="btn primary" data-k="zu">Zurück zum Album</button>`;
      const staub = smStaub(inn.querySelector("canvas")), dreh = inn.querySelector(".pers-dreh-in"), rm = smRm();
      setTimeout(() => { dreh.classList.add("um"); smKlang("glanz"); smVibr([40, 40, 80]); }, rm ? 0 : 500);
      setTimeout(() => { const r = inn.querySelector(".pers-dreh"); if (r) staub(r.clientWidth / 2, r.clientHeight / 2, 110, ["#ff8a8a", "#ffd95c", "#5fe0b0", "#7fc8ff", "#c49bff"], 5); }, rm ? 0 : 950);
    }
    inn.querySelector("[data-k=zu]").onclick = () => { SFX.tap(); if (["album", "personen"].includes(current) && current !== SA[k[0]].ansicht) go(SA[k[0]].ansicht); zu(); }; /* zum Album der ausgelosten Karte */
  }
  if (lauf().r.length < N) frage(); else ende();
}
try { smHud(0); } catch (e) {} /* roter Punkt: Tausch für das Quiz */
