/* Bibelbuch-Quest – 10.153: Regenbogen-Quiz für beide Alben
   - 10.174 (MiDo 27.12.2026): Ein Quiz kostet 1 Goldkarte aus dem Goldsack. Wer nicht besteht, wiederholt es für dieselbe Karte beliebig oft ohne weitere Kosten.
   - 10.289 (MiDo 1.1.2027): Nur 1 neues Quiz am Tag, Bücher und Personen zusammen. Die Grenze gilt für eine neue Karte; ein offenes Quiz darf man jederzeit beliebig oft wiederholen.
   - 10.178 (MiDo 27.12.2026): Läuft in beiden Bereichen gleich, mit demselben Goldsack.
   - 10.307 (MiDo 2.1.2027, ersetzt 10.160 und 10.190): Start am Goldsäckchen. Der Spieler sucht sich eine beliebige Goldkarte aus (Bücher oder Personen), es wird nichts mehr ausgelost und keine Gruppe muss ganz in Gold sein.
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
/* Goldkarten eines Albums, die noch nicht leuchten */
const rqFrei = k => saOffen(k).filter(i => saStufe(k, i) === SM_MAX);
const rqName = k => SA[k[0]].titel(+k.slice(1));

/* Der nächste Schritt zum Quiz, für das Goldsäckchen und die Zeile im Album:
   "weiter" = ein Quiz ist offen · "fehlt" = noch keine Goldkarte im Album · "fertig" = alles leuchtet · "morgen" = heute schon ein Quiz begonnen · "tausch" = Goldsack leer, Autotausch möglich · "leer" · "los" */
function rqWeg() {
  const l = rqStand().lauf, rest = l ? rqOffen(l).filter((_, i) => !l.r[i]).length : 0;
  if (l) return { a: "weiter", t: "Weiterspielen", u: esc(rqName(l.k)) + (rest ? `: noch ${rest} ${rest === 1 ? "Frage" : "Fragen"}` : ": geschafft!") };
  const n = rqFrei("b").length + rqFrei("p").length, pr = saGoldsack() ? null : saGoldPreis();
  if (!n) return ["b", "p"].every(k => saOffen(k).every(i => saStufe(k, i) > SM_MAX)) ? { a: "fertig", t: "Alles leuchtet", u: "Alle Karten sind Regenbogen" } : { a: "fehlt", t: "Dir fehlt eine Goldkarte", u: "Mit einer Goldkarte im Album geht es los" };
  if (pr && (!rqHeute() || !pr.hebt)) return { a: "tausch", t: "Goldkarte eintauschen", u: rqHeute() ? "Für das Quiz von morgen" : "Dann kannst du das Quiz starten" };
  if (rqHeute()) return { a: "morgen", t: "Morgen wieder", u: "Jeden Tag gibt es ein neues Quiz" };
  return saGoldsack() ? { a: "los", t: "Jetzt starten", u: "Such dir eine Goldkarte aus" } : { a: "leer", t: "Goldsack ist leer", u: "Eine doppelte Goldkarte startet das Quiz" };
}
function rqZeile() { const w = rqWeg(); return `<button class="rq-zeile${["los", "weiter", "tausch"].includes(w.a) ? " an" : ""}" id="rqZeile"><span class="rq-ic">?</span><span class="rq-zt"><small>Regenbogen-Quiz</small><b>${w.t}</b><em>${w.u}</em></span>${w.a === "los" ? rqPreis() : w.a === "fertig" || w.a === "morgen" ? "" : `<i aria-hidden="true">›</i>`}</button>`; }
/* Tipp auf das Goldsäckchen oder die Zeile. k = offenes Album, seine Karten stehen in der Auswahl oben */
function rqTippen(k) {
  const a = rqWeg().a;
  if (a === "weiter") rqFortsetzen(); else if (a === "tausch") saGoldFenster(); else if (a === "los") rqWaehlen(k); else saGoldsackZeigen(a);
}
function rqWaehlen(k) {
  saWaehler("Welche Karte soll leuchten?", "Such dir eine <b>Goldkarte</b> für das Regenbogen-Quiz aus.", [k, k === "b" ? "p" : "b"].map(x => ({ t: SA[x].name, k: x, idx: rqFrei(x), s: SM_MAX })), (x, i) => rqBereit(k, x + i));
}
/* Die gewählte Karte groß, erst der Knopf kostet die Goldkarte und das Quiz des Tages */
function rqBereit(album, k) {
  const m = modal(`<button class="pers-x rq-zu" data-close="x" aria-label="Schließen">×</button><div class="pers-gross klein">${rqKarte(k, SM_MAX)}</div><div class="smt-info rq-fenster rq-start"><h2>Bring sie zum Leuchten!</h2><p>Beantworte <b>${RQ_N} Fragen</b> zu <b>${esc(rqName(k))}</b>. Was falsch war, darfst du <b>gleich nochmal</b> versuchen.</p><p class="rq-lohn"><b>+${SM_QUIZ_MANNA} Manna</b></p></div><button class="btn rq-knopf" data-close="los">Quiz starten ${rqPreis()}</button><button class="btn ghost" data-close="andere">Andere Karte</button>`, x => { if (x === "los") rqStarten(k); else if (x === "andere") rqWaehlen(album); });
  m.dataset.frei = "1"; m.classList.add("rq-m");
}

/* 10.301: Roter Punkt am Album, wenn nur noch der Tausch in 1 Goldkarte fehlt, um heute ein neues Quiz zu starten. Nicht, solange Silber im Album noch Karten heben kann */
function rqTauschHinweis() { return smGemischt() && !rqHeute() && rqWeg().a === "tausch" && !saGoldPreis().hebt; }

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
async function rqStarten(k) {
  if (rqLaedt) return; rqLaedt = true;
  try { await rqLaden(k[0]); } catch (e) { rqNetz(); return; } finally { rqLaedt = false; }
  if (!rqFrei(k[0]).includes(+k.slice(1)) || rqStand().lauf || rqHeute() || document.querySelector(".pers-ov") || !saGoldNehmen()) return;
  rqStand().t = smTagZahl(today()); rqBeginnen(k); smHud(0); rqSpielen();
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
    inn.querySelector("[data-k=zu]").onclick = () => { SFX.tap(); if (["album", "personen"].includes(current) && current !== SA[k[0]].ansicht) go(SA[k[0]].ansicht); zu(); }; /* zum Album der gewählten Karte */
  }
  if (lauf().r.length < N) frage(); else ende();
}
/* ---------- 10.303 Belohnungen für ganze Gruppen (MiDo 2.1.2027: „Belohnungen für das Regenbogenlevel“ und „motivierende Belohnungen für die Personen in Silber, Gold und Regenbogen“) ----------
   - Bronze, Silber, Gold zahlen wie bisher Manna (smGruppenPruefen, pkGruppenPruefen). Neu dazu:
   - Personengruppe: Silber = 1 Silberkrug, Gold = Avatar mit dem Kartenbild (PK_GRUPPEN[3]), Regenbogen = derselbe Avatar im Regenbogen-Ring, 1 Goldkrug, 40 Manna.
   - Buchgruppe in Regenbogen: Titel, 1 Goldkrug, 40 Manna. Alle 66 Bücher: Rahmen, Titel, 100 Manna. Alle Personen: in Gold Titel, in Regenbogen Rahmen, je 100 Manna.
   - Bezahlt wird einmal, gemerkt in lohn: Bücher „<Gruppe>-4“, „a-4“; Personen „<Gruppe>-2k“, „<Gruppe>-3a“ (nur Hinweis), „<Gruppe>-4“, „a-3“, „a-4“. Krüge zählen aus lohn, geöffnete Goldkrüge stehen in smInit().kgr.
   - Avatare, Titel und Rahmen schaltet immer das echte Album frei (S.sm2, S.pk), nicht das der Beta. */
const RW_MANNA = 40, RW_ALLE = 100;
const RW_TITEL = [["rb-gesetz", "Freund des Gesetzes", "Wie habe ich dein Gesetz so lieb! Ich sinne darüber nach den ganzen Tag (Psalm 119,97)."],
  ["rb-geschichte", "Erzähler großer Taten", "Israel wollte den Ruhm des HERRN, seine Macht und seine Wunder den Kindern weitererzählen (Psalm 78,4)."],
  ["rb-weisheit", "Weise wie Salomo", "Gott gab Salomo ein weises und verständiges Herz (1. Könige 3,12)."],
  ["rb-grossprop", "Gesandt wie Jesaja", "Jesaja antwortete Gott: Hier bin ich, sende mich! (Jesaja 6,8)"],
  ["rb-kleinprop", "Beter wie Habakuk", "Auch wenn die ganze Ernte ausbleibt, will Habakuk sich freuen in dem HERRN (Habakuk 3,17-18)."],
  ["rb-evangelien", "Menschenfischer", "Folgt mir nach, und ich will euch zu Menschenfischern machen! (Matthäus 4,19)"],
  ["rb-paulus", "Läufer zum Ziel", "Paulus jagte auf das Ziel zu, den Kampfpreis der himmlischen Berufung Gottes (Philipper 3,14)."],
  ["rb-briefe", "Überwinder", "Wer überwindet, der wird mit weißen Kleidern bekleidet werden (Offenbarung 3,5)."]];
const rwBild = gi => PK_GRUPPEN[gi][3], rwWer = gi => PERSONEN.find(p => p[0] === rwBild(gi));
/* Kopf im Kartenbild: Mitte x, y in Prozent der Breite (Bild 300 × 420) */
const RW_KOPF = [[43, 55], [43, 55], [40, 54], [58, 57], [39, 52], [58, 55], [64, 65], [38, 53], [42, 53], [37, 54], [42, 56], [37, 53], [39, 50], [34, 52], [36, 56], [42, 51], [40, 53], [40, 54], [64, 60], [60, 58], [39, 53], [41, 55], [72, 62]];
{
  const defs = document.querySelector("#wr-defs defs");
  if (defs) defs.insertAdjacentHTML("beforeend", `<clipPath id="rwKreis"><circle cx="12" cy="12" r="12"/></clipPath><linearGradient id="rwBogen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a7a"/><stop offset=".25" stop-color="#ffd95c"/><stop offset=".5" stop-color="#5fe0b0"/><stop offset=".75" stop-color="#7fc8ff"/><stop offset="1" stop-color="#c49bff"/></linearGradient>`);
  PK_GRUPPEN.forEach((g, gi) => {
    const id = g[3], [, n, sub, stelle] = rwWer(gi), [x, y] = RW_KOPF[gi], d = 64, f = 24 / d;
    const bild = `<g clip-path="url(#rwKreis)"><rect width="24" height="24" fill="${g[1]}"/><image href="personen/klein/${id}.webp" x="${-(x - d / 2) * f}" y="${-(y - d / 2) * f}" width="${100 * f}" height="${140 * f}"/></g>`;
    ICONS["av-pers-" + id] = bild; ICONS[`av-pers-${id}-x`] = bild + `<circle cx="12" cy="12" r="11.1" fill="none" stroke="#141a3a" stroke-width="2.6"/><circle cx="12" cy="12" r="11.1" fill="none" stroke="url(#rwBogen)" stroke-width="1.9"/>`;
    AVATARE.push({ id: "pers-" + id, name: n, price: -1, need: "alb-p3-" + gi, bezug: `${sub} (${stelle}).` }, { id: `pers-${id}-x`, name: n + " im Regenbogen", price: -1, need: "alb-p4-" + gi, bezug: `${sub} (${stelle}).` });
  });
  RW_TITEL.forEach(([id, name, bezug], gi) => TITEL.push({ id, name, price: -1, need: "alb-r-" + gi, bezug }));
  TITEL.push({ id: "rb-wort", name: "Bewahrer des Wortes", price: -1, need: "alb-r-alle", bezug: "Du hast eine kleine Kraft und hast mein Wort bewahrt, schreibt Jesus der Gemeinde in Philadelphia (Offenbarung 3,8)." },
    { id: "pers-alle", name: "Wolke von Zeugen", price: -1, need: "alb-p3-alle", bezug: "Da wir nun eine solche Wolke von Zeugen um uns haben … lasst uns mit Ausdauer laufen (Hebräer 12,1)." });
  RAHMEN.push({ id: "alb-wort-r", name: "Das ganze Wort (Regenbogen)", price: -1, need: "alb-r-alle", bezug: "Das Gras ist verdorrt, die Blume ist abgefallen; aber das Wort unseres Gottes bleibt in Ewigkeit! (Jesaja 40,8)" },
    { id: "pers-alle", name: "Wolke von Zeugen", price: -1, need: "alb-p4-alle", bezug: "Da wir nun eine solche Wolke von Zeugen um uns haben … lasst uns mit Ausdauer laufen (Hebräer 12,1)." });
  if (window.RAHMEN_SVG) {
    /* 10.306: volles Album = das Profilbild wird selbst zur Regenbogenkarte (MiDos Wahl „Meine Sammelkarte“), Kartenform als Bild */
    const karte = b => `<svg class="av-fr av-karte" viewBox="0 0 100 100" aria-hidden="true"><image href="icons/rahmen-karte-${b}.webp" x="-6" y="-6" width="112" height="112"/></svg>`;
    RAHMEN_SVG["alb-wort-r"] = karte("buecher");
    RAHMEN_SVG["pers-alle"] = karte("personen");
  }
}
/* Freigeschaltet? need: alb-r-<Buchgruppe>, alb-r-alle, alb-p3-/alb-p4-<Personengruppe>, alb-p3-alle, alb-p4-alle */
function rwFrei(need) {
  const [, art, g] = need.split("-"), b = S.sm2 && S.sm2.rq && Array.isArray(S.sm2.rq.b) ? S.sm2.rq.b : [], p = S.pk && Array.isArray(S.pk.album) ? S.pk.album : [];
  if (art === "r") return (g === "alle" ? ALL.map((x, i) => i) : SA_BUCH_IDX[+g] || [-1]).every(i => b.includes(i));
  return (g === "alle" ? PERSONEN.map((x, i) => i) : PK_IDX[+g] || [-1]).every(i => (p[i] | 0) >= +art.slice(1));
}
function rwText(need) {
  const [, art, g] = need.split("-"), st = SM_STUFE[art === "r" ? 4 : +art.slice(1)];
  return "Sammelalbum: " + (g === "alle" ? (art === "r" ? "alle 66 Bücher" : "alle Personen") : art === "r" ? GROUPS[+g].name : PK_GRUPPEN[+g][0]) + " ganz in " + st;
}
/* Im Laden zeigen: Personen-Avatare erst, wenn ihre Gruppe offen ist, den Regenbogen-Avatar erst nach dem goldenen */
function rwSichtbar(it) { const m = /^alb-p([34])-(\d+)$/.exec(it.need || ""); return !m || needOk(it.need) || (pkFrei() && pkGruppeOffen(+m[2]) && (m[1] === "3" || needOk("alb-p3-" + m[2]))); }
/* Verdiente Geschenk-Krüge aus Gruppen */
function rwKruege(art) { const z = (l, re) => l.filter(x => re.test(x)).length; return art === "silber" ? z(pkInit().lohn, /^\d+-2k$/) : z(smInit().lohn, /^\d+-4$/) + z(pkInit().lohn, /^\d+-4$/); }

const RW_KRUG = { silber: "1 Silberkrug", gold: "1 Goldkrug" };
const rwAv = id => avatarHtml({ avatar: id, frame: "none", name: "?" }, 38), rwRa = id => avatarHtml({ avatar: S.avatar, frame: id, name: S.lbName || "?" }, 30), rwTi = svg("scroll"), rwName = (l, id) => esc((l.find(x => x.id === id) || {}).name || "");
/* Was gibt es für eine Gruppe? [Stufe, erreicht, Text, Bild] */
function rwStufen(k, gi) {
  const g = SA[k].gruppen()[gi], min = Math.min(...g.idx.map(i => saStufe(k, i))), L = SM_GRUPPEN_LOHN, id = k === "p" ? "pers-" + rwBild(gi) : "";
  const x = [[1, `${L[1]} Manna`, ""], [2, `${L[2]} Manna${k === "p" ? " und " + RW_KRUG.silber : ""}`, k === "p" ? smKrugIc("silber") : ""],
    [3, `${L[3]} Manna und Avatar „${k === "p" ? rwName(AVATARE, id) : rwName(AVATARE, SM_AV_REIHE[gi])}“`, rwAv(k === "p" ? id : SM_AV_REIHE[gi])],
    [4, `${RW_MANNA} Manna, ${RW_KRUG.gold} und ${k === "p" ? "Avatar im Regenbogen-Ring" : `Titel „${RW_TITEL[gi][1]}“`}`, k === "p" ? rwAv(id + "-x") : smKrugIc("gold")]];
  return x.map(([s, t, b]) => [s, min >= s, t, b]);
}
function rwFenster(k, gi) {
  const zeile = ([s, da, t, b]) => `<div class="rw-z${da ? " da" : ""}" style="--c:${SA_F[s] && s < 4 ? SA_F[s] : "#ff9ee8"}"><span class="rw-b">${b || MANNA_SYM}</span><span><b>${SM_STUFE[s]}</b><small>${t}</small></span>${da ? `<i role="img" aria-label="geschafft">${svg("check")}</i>` : ""}</div>`;
  const min = (l, k2) => Math.min(...l.map(i => saStufe(k2, i))), alle = k === "b"
    ? [[3, min(SA_BUCH_IDX.flat(), "b") >= 3, "Avatar und Rahmen „Das ganze Wort“", rwRa("alb-wort")], [4, min(SA_BUCH_IDX.flat(), "b") >= 4, `${RW_ALLE} Manna, Rahmen als Regenbogenkarte und Titel „Bewahrer des Wortes“`, rwRa("alb-wort-r")]]
    : [[3, min(PERSONEN.map((p, i) => i), "p") >= 3, `${RW_ALLE} Manna und Titel „Wolke von Zeugen“`, rwTi], [4, min(PERSONEN.map((p, i) => i), "p") >= 4, `${RW_ALLE} Manna und Rahmen „Wolke von Zeugen“`, rwRa("pers-alle")]];
  const m = modal(`<button class="pers-x rq-zu" data-close="" aria-label="Schließen">×</button><div class="rw-f"><h2>Belohnungen</h2><p>${k === "b" ? esc(GROUPS[gi].name) : SA.p.gruppen()[gi].n}: alle Karten in</p>${rwStufen(k, gi).map(zeile).join("")}<p>${k === "b" ? "Alle 66 Bücher in" : "Alle Personen der Bibel in"}</p>${alle.map(zeile).join("")}</div>`);
  m.dataset.frei = "1"; m.classList.add("rq-m");
}
const RW_IC = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11h16v9.5H4z" fill="#8f5bd8"/><path d="M3 7.5h18V12H3z" fill="#b98cff"/><path d="M10.4 7.5h3.2v13h-3.2z" fill="#ffd45e"/><path d="M12 7.2C9 7.6 6.4 6.6 6.6 4.6 6.9 2.600 10.600 3 12 7.200zM12 7.200c3 .4 5.600-.6 5.400-2.600C17.100 2.600 13.400 3 12 7.200z" fill="none" stroke="#ffd45e" stroke-width="1.700"/></svg>`;
const rwKnopf = (k, gi) => `<button class="rw-kn" data-rw="${k + gi}" aria-label="Belohnungen ansehen">${RW_IC}</button>`;

/* Neue Belohnungen auszahlen und in einem Fenster zeigen. Läuft beim Zeichnen des Albums, auch für Gruppen, die schon vorher fertig waren */
function rwPruefen() {
  if (saFliegt || smInit().offen || !["album", "personen"].includes(current) || document.querySelector(".modal, .pers-ov, .sm-ov, .sm-flug, .sm-tour")) return;
  const m = smInit(), p = pkInit(), z = [], held = []; let manna = 0, regen = false;
  const neu = (l, key) => !l.includes(key) && l.push(key), b = rqStand().b, minP = idx => Math.min(...idx.map(i => p.album[i])), dazu = (bild, t, u) => z.push(`<div class="rw-z da" style="--c:#ffd45e"><span class="rw-b">${bild}</span><span><b>${t}</b><small>${u}</small></span></div>`);
  SA_BUCH_IDX.forEach((idx, gi) => { if (idx.every(i => b.includes(i)) && neu(m.lohn, gi + "-4")) { manna += RW_MANNA; regen = true; const g = esc(GROUPS[gi].name) + " in Regenbogen"; dazu(rwTi, `Titel „${RW_TITEL[gi][1]}“`, g); dazu(smKrugIc("gold"), RW_KRUG.gold, g); } });
  if (b.length >= 66 && neu(m.lohn, "a-4")) { manna += RW_ALLE; regen = true; held.push(["alb-wort-r", "Das ganze Wort", "Alle 66 Bücher in Regenbogen"]); dazu(rwTi, "Titel „Bewahrer des Wortes“", "Alle 66 Bücher in Regenbogen"); }
  PK_IDX.forEach((idx, gi) => { const s = minP(idx), n = esc(PK_GRUPPEN[gi][0]), id = "pers-" + rwBild(gi);
    if (s >= 2 && neu(p.lohn, gi + "-2k")) dazu(smKrugIc("silber"), RW_KRUG.silber, n + " in Silber");
    if (s >= 3 && neu(p.lohn, gi + "-3a")) dazu(rwAv(id), `Avatar „${rwName(AVATARE, id)}“`, n + " in Gold");
    if (s >= 4 && neu(p.lohn, gi + "-4")) { manna += RW_MANNA; regen = true; dazu(rwAv(id + "-x"), `Avatar „${rwName(AVATARE, id + "-x")}“`, n + " in Regenbogen"); dazu(smKrugIc("gold"), RW_KRUG.gold, n + " in Regenbogen"); } });
  const alleP = minP(PERSONEN.map((x, i) => i));
  if (alleP >= 3 && neu(p.lohn, "a-3")) { manna += RW_ALLE; dazu(rwTi, "Titel „Wolke von Zeugen“", "Alle Personen in Gold"); }
  if (alleP >= 4 && neu(p.lohn, "a-4")) { manna += RW_ALLE; regen = true; held.push(["pers-alle", "Wolke von Zeugen", "Alle Personen in Regenbogen"]); }
  if (!z.length && !held.length) return;
  if (manna) { smGoldGeben(manna); dazu(MANNA_SYM, `${manna} Manna`, held.length ? "für dein volles Album" : "für deine Gruppen"); } save(); smHud(0);
  try { SFX.badge(); if (regen && !smRm()) rain(90); } catch (e) {}
  const aussehen = z.some(x => /Avatar|Titel/.test(x)) || held.length, gross = held.map(([id, n, u]) => `<div class="rw-held"><span class="rw-held-b"><i></i>${avatarHtml({ avatar: S.avatar, frame: id, name: S.lbName || "?" }, 104)}</span><b>Rahmen „${n}“</b><small>${u}</small></div>`).join(""), f = modal(`<div class="rw-f"><h2>${held.length ? "Album vollendet!" : "Gruppe geschafft!"}</h2>${gross}<p>${held.length ? "Dazu bekommst du:" : `Deine Belohnung${z.length > 1 ? "en" : ""}:`}</p>${z.join("")}</div><button class="btn primary" data-close="">Super!</button>${aussehen && !BETA ? `<button class="btn ghost" data-close="an">Gleich anlegen</button>` : ""}`, x => { if (x === "an") go("aussehen", held.length ? "rahmen" : "avatar"); else if (["album", "personen"].includes(current)) frisch(); });
  f.dataset.frei = "1";
}
try { smHud(0); } catch (e) {} /* roter Punkt: Tausch für das Quiz */
