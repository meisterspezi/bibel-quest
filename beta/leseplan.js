/* Bibelbuch-Quest – 10.173: Bibelleseplan 2027 der Gemeinde („5×5“: das Neue Testament, Montag bis Freitag je ein Kapitel)
   - Tageskarte auf der Startseite, Übersicht je Monat zum Abhaken, Kapitel lesen, danach Quiz mit 5 Fragen.
   - Bibeltext (Schlachter 2000): je Kapitel eine Datei bibel/<Nr im Plan, ab 1>.json = [["1", "Verstext"], ["", "Zwischenüberschrift"], …].
     Solange LP_TEXT = false ist oder eine Datei fehlt, führt ein Link zum Kapitel auf bibleserver.com.
   - Bestanden ist ein Quiz erst, wenn alle 5 Antworten richtig sind. Bei einem Fehler nennt die App nur die Bibelstelle, nicht die Lösung.
   - Sichtbar vom 1.1. bis 31.12.2027 nach Serverzeit, in der Beta schon vorher.
   - Stand S.lp: ein Zeichen je Kapitel in der Reihenfolge des Plans. 0 = offen, ungerade = gelesen, gerade = Haken wieder entfernt, 9 = Quiz bestanden.
     Die Ziffern steigen nur, darum gewinnt beim Abgleich zweier Geräte einfach die größere (lpMischen).
   - Fragen in fragen-leseplan.js (laden erst beim Quiz). LP_FRAGEN_BIS = so viele Kapitel haben schon Fragen.
   Lädt vor spiel.js, damit die Tageskarte beim ersten Zeichnen der Startseite schon ihren Platz hat. */
const LP_JAHR = 2027, LP_FRAGEN_BIS = 21, LP_N = 5, LP_TEXT = false;
/* Reihenfolge wie im Plan der Gemeinde. „Phil 1“ am 28. Juni ist dort Philemon. */
const LP_PLAN = "Markus 1-16,Apostelgeschichte 1-28,Hebräer 1-13,Galater 1-6,Jakobus 1-5,Matthäus 1-28,Römer 1-16,Epheser 1-6,Philipper 1-4,Kolosser 1-4,Philemon 1-1,Lukas 1-24,1. Korinther 1-16,2. Korinther 1-13,1. Timotheus 1-6,2. Timotheus 1-4,Titus 1-3,1. Johannes 1-5,2. Johannes 1-1,3. Johannes 1-1,1. Petrus 1-5,Johannes 1-21,1. Thessalonicher 1-5,Offenbarung 1-22,2. Thessalonicher 1-3,2. Petrus 1-3,Judas 1-1"
  .split(",").flatMap(t => { const m = t.match(/^(.*) (\d+)-(\d+)$/), l = []; for (let k = +m[2]; k <= +m[3]; k++) l.push([m[1], k]); return l; });
const lpNr = s => { const p = s.split("-").map(Number); return Math.round(Date.UTC(p[0], p[1] - 1, p[2]) / 864e5); }; /* wie dayNum */
const LP_START = lpNr(LP_JAHR + "-1-1"), LP_ENDE = lpNr(LP_JAHR + "-12-31");
const lpWt = n => new Date(n * 864e5).getUTCDay(); /* 0 = Sonntag */
const LP_TAGE = (() => { const l = []; for (let n = LP_START; l.length < LP_PLAN.length; n++) if (lpWt(n) % 6) l.push(n); return l; })(); /* Tag je Kapitel */
const lpHeute = () => edTag();
const lpAn = () => { const t = lpHeute(); return t <= LP_ENDE && (t >= LP_START || BETA); };
const lpName = i => LP_PLAN[i][0] + " " + LP_PLAN[i][1];
const lpNameH = i => esc(lpName(i)).replace("Apostelg", "Apostel&shy;g").replace("Thessalon", "Thessa&shy;lon"); /* mit Trennstellen */
const lpDatum = (n, o) => datumVon(n).toLocaleDateString("de-DE", Object.assign({ timeZone: "UTC" }, o));
const lpWert = i => +(S.lp || "")[i] || 0;
const lpGelesen = i => lpWert(i) % 2 === 1, lpBestanden = i => lpWert(i) === 9;
const lpZahl = () => LP_PLAN.reduce((a, _, i) => a + lpGelesen(i), 0);
function lpSetzen(i, w) { S.lp = Array.from({ length: Math.max(i + 1, (S.lp || "").length) }, (_, k) => k === i ? w : lpWert(k)).join(""); save(); }
/* Haken setzen oder entfernen. Bei 7 ist Schluss, ein bestandenes Quiz (9) bleibt immer. */
function lpHaken(i, an = !lpGelesen(i)) { if (an !== lpGelesen(i) && lpWert(i) < 7) lpSetzen(i, lpWert(i) + 1); }
function lpMischen(r) {
  if (!r || typeof r.lp !== "string" || !/^\d{1,260}$/.test(r.lp)) return;
  S.lp = Array.from({ length: Math.max(r.lp.length, (S.lp || "").length) }, (_, i) => Math.max(lpWert(i), +r.lp[i] || 0)).join("");
}
const lpLink = i => "https://www.bibleserver.com/SLT/" + encodeURIComponent(lpName(i).replace(/ /g, ""));
const lpHatQuiz = i => i < LP_FRAGEN_BIS;
const lpRing = z => `<span class="lp-ring" style="--p:${(z / LP_PLAN.length * 100).toFixed(1)}" aria-hidden="true">${svg("book")}</span>`;

/* ---------- Tageskarte auf der Startseite ---------- */
/* Was ist dran? Heute lesen → Quiz von heute → älteste Lücke → fertig */
function lpDran() {
  const t = lpHeute(), h = LP_TAGE.indexOf(t);
  if (t < LP_START) return { k: "Ab 1. Januar", i: 0, kn: "Ansehen", plan: true };
  if (h >= 0 && !lpGelesen(h)) return { k: "Heute lesen", i: h, kn: "Lesen" };
  if (h >= 0 && lpHatQuiz(h) && !lpBestanden(h)) return { k: "Heute gelesen", i: h, kn: "Quiz", quiz: true };
  const offen = LP_TAGE.findIndex((n, i) => n < t && !lpGelesen(i));
  if (offen >= 0) return { k: "Nachholen", i: offen, kn: "Lesen" };
  if (t === LP_ENDE) return { k: "Geschafft", t: "Freu dich!", kn: "Ansehen", plan: true };
  return h >= 0 ? { k: "Für heute geschafft", i: h, kn: "Plan", plan: true } : { k: "Wochenende", t: "Reflektieren", kn: "Plan", plan: true };
}
function lpKarteHtml() {
  if (!lpAn()) return "";
  const d = lpDran(), t = Math.max(LP_START, lpHeute()), mo = t - (lpWt(t) + 6) % 7, titel = d.t || lpName(d.i);
  const woche = [0, 1, 2, 3, 4].map(x => { const n = mo + x, i = LP_TAGE.indexOf(n), ok = i >= 0 && lpGelesen(i);
    return `<span class="${ok ? "ok" : ""}${n === lpHeute() ? " h" : ""}${i < 0 ? " leer" : ""}">${["Mo", "Di", "Mi", "Do", "Fr"][x]}${ok ? " ✓" : ""}</span>`; }).join("");
  return `<section class="lp-karte" aria-label="Bibelleseplan"><button class="lp-auf" data-go="leseplan" aria-label="Bibelleseplan öffnen. ${d.k}: ${esc(titel)}">${lpRing(lpZahl())}<span class="lp-tx"><small>${d.k}</small><b>${d.t ? esc(d.t) : lpNameH(d.i)}</b></span></button>
    <button class="lp-b" data-go="${d.plan ? "leseplan" : d.quiz ? "lesequiz" : "lesetag"}"${d.plan ? "" : ` data-arg="${d.i}"`}>${d.kn}</button>
    <div class="lp-woche" aria-hidden="true">${woche}</div></section>`;
}

/* ---------- Übersicht je Monat ---------- */
const lpMonat = n => +datumVon(n).getUTCMonth();
const lpKopf = (t, s, zu, arg) => `<button class="back" data-go="${zu}"${arg === undefined ? "" : ` data-arg="${arg}"`}>${svg("back")}<span>${zu === "home" ? "Start" : "Leseplan"}</span></button><header class="lp-kopf">${lpRing(lpZahl())}<div><h1>${t}</h1><small>${s}</small></div></header>`;
function lpAnsichtPlan(arg) {
  const t = lpHeute(), gewaehlt = arg !== undefined && arg !== "", m = gewaehlt ? Math.max(0, Math.min(11, +arg | 0)) : t < LP_START ? 0 : t > LP_ENDE ? 11 : lpMonat(t);
  const von = lpNr(`${LP_JAHR}-${m + 1}-1`), bis = m === 11 ? LP_ENDE : lpNr(`${LP_JAHR}-${m + 2}-1`) - 1;
  let h = "";
  for (let n = von; n <= bis; n++) {
    const i = LP_TAGE.indexOf(n), tag = datumVon(n).getUTCDate(), w = lpWt(n);
    if (i < 0) {
      if (n === LP_ENDE) h += `<div class="lp-z ruhe"><span class="lp-d">Fr<b>31</b></span><span class="lp-n">Freu dich!</span></div>`;
      else if (w === 6 || n === von) h += `<div class="lp-z ruhe"><span class="lp-d">${w === 6 ? n < bis ? "Sa/So" : "Sa" : "So"}</span><span class="lp-n">Reflektieren</span></div>`;
      continue;
    }
    const ok = lpGelesen(i), q = lpBestanden(i);
    h += `<div class="lp-z${n === t ? " lp-hz" : ""}"><button class="lp-zl" data-go="lesetag" data-arg="${i}"><span class="lp-d">${["", "Mo", "Di", "Mi", "Do", "Fr"][w]}<b>${tag}</b></span><span class="lp-n">${lpNameH(i)}${n === t ? "<small>Heute</small>" : ""}</span></button>${ok && lpHatQuiz(i) ? `<button class="lp-q${q ? " ok" : ""}" data-go="lesequiz" data-arg="${i}" aria-label="Quiz zu ${esc(lpName(i))}${q ? ", bestanden" : ""}">Quiz ${q ? "✓" : "›"}</button>` : ""}<button class="lp-c" data-lph="${i}" role="checkbox" aria-checked="${ok}" aria-label="${esc(lpName(i))} gelesen"><i>✓</i></button></div>`;
  }
  const z = lpZahl();
  screen.innerHTML = `<div class="stack lp-seite">${lpKopf("Bibelleseplan", `${z} von ${LP_PLAN.length} Kapiteln gelesen`, "home")}
    <div class="lp-mon"><button data-go="leseplan" data-arg="${m - 1}" aria-label="Voriger Monat"${m ? "" : " disabled"}>‹</button><b>${lpDatum(von, { month: "long", year: "numeric" })}</b><button data-go="leseplan" data-arg="${m + 1}" aria-label="Nächster Monat"${m < 11 ? "" : " disabled"}>›</button></div>
    <div class="lp-liste">${h}</div></div>`;
  wireGo();
  screen.querySelectorAll("[data-lph]").forEach(b => b.onclick = () => {
    const i = +b.dataset.lph; SFX.tap();
    if (lpBestanden(i)) { toast("Das Quiz ist bestanden, das Kapitel bleibt abgehakt."); return; }
    lpHaken(i); const y = scrollY; lpAnsichtPlan(m); scrollTo(0, y);
    const neu = screen.querySelector(`[data-lph="${i}"]`); if (neu) neu.focus({ preventScroll: true });
  });
  /* Beim Öffnen steht der heutige Tag im Bild */
  if (!gewaehlt) requestAnimationFrame(() => { const e = screen.querySelector(".lp-hz"); if (e && e.getBoundingClientRect().bottom > innerHeight - 110) e.scrollIntoView({ block: "center" }); });
}

/* ---------- Ein Kapitel ---------- */
const lpLinkKnopf = i => `<a class="lp-lesen" href="${lpLink(i)}" target="_blank" rel="noopener">${svg("scroll")}<span><b>Kapitel lesen</b><small>Schlachter 2000 auf bibleserver.com</small></span><i aria-hidden="true">›</i></a>`;
async function lpTextZeigen(i, el) {
  try {
    const a = await fetch(`bibel/${i + 1}.json`); if (!a.ok) throw 0; const v = await a.json();
    el.innerHTML = `<article class="lp-text"><h2>${esc(lpName(i))}</h2>${v.map(([nr, t]) => nr ? `<p><sup>${esc(nr)}</sup>${esc(t)}</p>` : `<h3>${esc(t)}</h3>`).join("")}<footer>Bibeltext: Schlachter 2000, © Genfer Bibelgesellschaft.</footer></article>`;
  } catch (e) { el.innerHTML = lpLinkKnopf(i); }
}
function lpAnsichtTag(arg, text) { /* text = schon geladenes Kapitel beim Abhaken, damit nichts springt */
  const i = Math.max(0, Math.min(LP_PLAN.length - 1, +arg | 0)), ok = lpGelesen(i), q = lpBestanden(i), n = LP_TAGE[i];
  screen.innerHTML = `<div class="stack lp-seite">${lpKopf(lpNameH(i), lpDatum(n, { weekday: "long", day: "numeric", month: "long" }), "leseplan", lpMonat(n))}
    <div id="lpText">${LP_TEXT ? `<p class="lp-hin">Das Kapitel wird geladen …</p>` : lpLinkKnopf(i)}</div>
    <button class="lp-b voll${ok ? " ok" : ""}" id="lpOk" aria-pressed="${ok}">${ok ? "✓ Gelesen" : "Als gelesen abhaken"}</button>
    ${lpHatQuiz(i) ? `<button class="lp-sek" data-go="lesequiz" data-arg="${i}"${ok ? "" : " disabled"}>${q ? "Quiz bestanden ✓ Noch einmal spielen" : ok ? "Zum Quiz: 5 Fragen" : "Quiz: erst nach dem Lesen"}</button>` : `<p class="lp-hin">Das Quiz zu diesem Kapitel folgt.</p>`}</div>`;
  wireGo();
  if (text) $("lpText").replaceWith(text); else if (LP_TEXT) lpTextZeigen(i, $("lpText"));
  $("lpOk").onclick = () => { SFX.tap(); if (q) { toast("Das Quiz ist bestanden, das Kapitel bleibt abgehakt."); return; } lpHaken(i); const h = $("lpText"), y = scrollY; lpAnsichtTag(i, h); scrollTo(0, y); $("lpOk").focus({ preventScroll: true }); };
}

/* ---------- Quiz ---------- */
let lpLader = null;
function lpFragenLaden() {
  if (typeof LESEPLAN_FRAGEN !== "undefined") return Promise.resolve();
  return lpLader || (lpLader = new Promise((ok, fehler) => { const s = document.createElement("script"); s.src = "fragen-leseplan.js"; s.onload = ok; s.onerror = () => { lpLader = null; s.remove(); fehler(); }; document.head.appendChild(s); }));
}
async function lpAnsichtQuiz(arg) {
  const i = +arg | 0; if (!lpGelesen(i) || !lpHatQuiz(i)) { go("lesetag", i); return; }
  screen.innerHTML = `<div class="stack lp-seite">${lpKopf("Quiz", esc(lpName(i)), "leseplan", lpMonat(LP_TAGE[i]))}<p class="lp-hin">Die Fragen werden geladen …</p></div>`; wireGo();
  const hier = screen.firstElementChild;
  try { await lpFragenLaden(); } catch (e) { if (hier.isConnected) hier.querySelector(".lp-hin").textContent = "Das Quiz lädt gerade nicht. Bitte kurz mit dem Internet verbinden."; return; }
  if (!hier.isConnected) return; /* Seite inzwischen verlassen */
  const fragen = LESEPLAN_FRAGEN[lpName(i)], r = [];
  const kopf = s => lpKopf("Quiz", `${esc(lpName(i))} · ${s}`, "leseplan", lpMonat(LP_TAGE[i]));
  const frage = () => {
    const x = r.length, f = fragen[x];
    screen.innerHTML = `<div class="stack lp-seite">${kopf(`Frage ${x + 1} von ${LP_N}`)}
      <div class="lp-punkte" aria-hidden="true">${fragen.map((_, k) => `<i class="${k < x ? r[k] ? "r" : "f" : k === x ? "j" : ""}"></i>`).join("")}</div>
      <h2 class="lp-f">${esc(f.f)}</h2><div class="lp-a">${shuffle([0, 1, 2, 3]).map((o, k) => `<button class="bib-opt" data-o="${o}"><i>${"ABCD"[k]}</i><span>${esc(f.a[o])}</span></button>`).join("")}</div>
      <p class="lp-ant" aria-live="polite"></p><button class="lp-b voll" id="lpWeiter" disabled>${x < LP_N - 1 ? "Nächste Frage" : "Zum Ergebnis"}</button></div>`;
    wireGo(); scrollTo(0, 0);
    const kn = [...screen.querySelectorAll(".bib-opt")], w = $("lpWeiter");
    kn.forEach(b => b.onclick = () => {
      if (r.length !== x) return; const ok = b.dataset.o === "0"; r.push(ok); kn.forEach(y => { y.disabled = true; }); b.classList.add(ok ? "richtig" : "falsch");
      if (ok) SFX.right(x); else SFX.wrong();
      screen.querySelector(".lp-ant").innerHTML = ok ? "<b>Richtig!</b>" : `<b>Leider nicht richtig.</b> Lies nach in ${esc(f.ref)}.`;
      w.disabled = false; w.focus({ preventScroll: true });
    });
    w.onclick = () => { SFX.tap(); if (r.length < LP_N) frage(); else ende(); };
  };
  const ende = () => {
    const n = r.filter(Boolean).length, voll = n === LP_N; if (voll && !lpBestanden(i)) lpSetzen(i, 9);
    screen.innerHTML = `<div class="stack lp-seite">${kopf("Ergebnis")}<section class="lp-ende${voll ? " ok" : ""}"><span class="lp-gr">${n}/${LP_N}</span><h2>${voll ? "Bestanden!" : n >= 3 ? "Fast geschafft" : "Lies noch einmal nach"}</h2>
      <p>${voll ? "Alle fünf Fragen richtig beantwortet." : `Zum Bestehen müssen alle fünf Antworten richtig sein.<br>Lies nach: ${fragen.filter((_, k) => !r[k]).map(f => esc(f.ref)).join(", ")}`}</p>
      ${voll ? `<button class="lp-b voll" data-go="leseplan" data-arg="${lpMonat(LP_TAGE[i])}">Zum Leseplan</button>` : `<button class="lp-b voll" id="lpNeu">Noch einmal versuchen</button><a class="lp-sek" href="${lpLink(i)}" target="_blank" rel="noopener">Kapitel noch einmal lesen</a>`}</section></div>`;
    wireGo(); scrollTo(0, 0); if (voll) SFX.win();
    const neu = $("lpNeu"); if (neu) neu.onclick = () => { SFX.tap(); r.length = 0; frage(); };
  };
  frage();
}
