/* Bibelbuch-Quest – 10.173: Bibelleseplan 2027 der Gemeinde („5×5“: das Neue Testament, Montag bis Freitag je ein Kapitel)
   - 10.182 (MiDo): Karte „Zwei Felder“ (links lesen und abhaken, rechts Quiz), Übersicht nach Wochen, diese Woche zuerst.
   - Tageskarte auf der Startseite, Übersicht je Monat zum Abhaken, Kapitel lesen, danach Quiz mit 5 Fragen aus einem Pool von 10.
   - Bibeltext (Schlachter 2000): je Kapitel eine Datei bibel/<Nr im Plan, ab 1>.json = [["1", "Verstext"], ["", "Zwischenüberschrift"], ["+", "Vers geht nach der Überschrift weiter"], …].
     Quelle: nur der Bibeltext aus einer PDF von MiDo (neue Rechtschreibung, Textstand Mai 2003), ohne Fußnoten, Parallelstellen und Erklärungen.
     Solange LP_TEXT = false ist oder eine Datei fehlt, führt ein Link zum Kapitel auf schlachterbibel.de.
   - Bestanden ist ein Quiz erst, wenn alle 5 Antworten richtig sind. Bei einem Fehler nennt die App nur die Bibelstelle, nicht die Lösung.
   - Sichtbar vom 1.1. bis 31.12.2027 nach Serverzeit, in der Beta schon vorher.
   - Stand S.lp: ein Zeichen je Kapitel in der Reihenfolge des Plans. 0 = offen, ungerade = gelesen, gerade = Haken wieder entfernt, 9 = Quiz bestanden.
     Die Ziffern steigen nur, darum gewinnt beim Abgleich zweier Geräte einfach die größere (lpMischen).
   - Fragen in fragen-leseplan.js (laden erst beim Quiz). LP_FRAGEN_BIS = so viele Kapitel haben schon Fragen.
   Lädt vor spiel.js, damit die Tageskarte beim ersten Zeichnen der Startseite schon ihren Platz hat. */
const LP_JAHR = 2027, LP_FRAGEN_BIS = 260, LP_N = 5, LP_TEXT = true;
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
/* 10.287 (MiDo): ganz zurücksetzen (Testlabor). S.lpr zählt die Neustarts und steigt nur: Ein Stand mit weniger Neustarts ist veraltet und wird beim Abgleich nicht mehr eingemischt. */
function lpZuruecksetzen() { S.lp = ""; S.lpr = (S.lpr | 0) + 1; save(); cloudSync(true); }
function lpMischen(r) {
  if (!r || typeof r.lp !== "string" || !/^\d{0,260}$/.test(r.lp)) return;
  const neu = r.lpr | 0, alt = S.lpr | 0;
  if (neu < alt) return;
  if (neu > alt) { S.lpr = neu; S.lp = r.lp; return; }
  S.lp = Array.from({ length: Math.max(r.lp.length, (S.lp || "").length) }, (_, i) => Math.max(lpWert(i), +r.lp[i] || 0)).join("");
}
/* 10.183: das Kapitel auf schlachterbibel.de, z. B. …/bibel/1_korinther/3/ (MiDo: Quelle ist diese Seite). Einbetten geht nicht, die Seite lädt sich dann über die App. */
const lpLink = i => "https://www.schlachterbibel.de/de/bibel/" + LP_PLAN[i][0].toLowerCase().replace(/\. /, "_").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue") + `/${LP_PLAN[i][1]}/`;
const lpHatQuiz = i => i < LP_FRAGEN_BIS;
const lpRing = z => `<span class="lp-ring" style="--p:${(z / LP_PLAN.length * 100).toFixed(1)}" aria-hidden="true"><i>${svg("book")}</i></span>`;

/* ---------- Tageskarte auf der Startseite ---------- */
/* Was ist dran? Heute lesen → Quiz von heute → älteste Lücke → fertig */
function lpDran() {
  const t = lpHeute(), h = LP_TAGE.indexOf(t);
  if (t < LP_START) return { k: "Ab 1. Januar", i: 0 };
  if (h >= 0 && !lpGelesen(h)) return { k: "Heute lesen", i: h };
  if (h >= 0 && lpHatQuiz(h) && !lpBestanden(h)) return { k: "Heute gelesen", i: h };
  const offen = LP_TAGE.findIndex((n, i) => n < t && !lpGelesen(i));
  if (offen >= 0) return { k: "Nachholen", i: offen };
  if (t === LP_ENDE) return { k: "Geschafft", t: "Freu dich!" };
  return h >= 0 ? { k: "Für heute geschafft", i: h } : { k: "Wochenende", t: "Reflektieren" };
}
/* 10.182: „Zwei Felder“ (MiDo 27.12.): links lesen, rechts das Quiz. Was dran ist, leuchtet golden.
   10.212 (MiDo 28.12.): kein Knopf „Ansehen Plan“ mehr, rechts steht immer das Quiz. Zum Plan führt „… von 260 ›“ oben.
   10.187 (MiDo): Hier wird nicht abgehakt. Ein Tipp öffnet das Kapitel, der Haken kommt nach dem Lesen am Ende des Textes.
   d = { k: Zeile oben, i: Kapitel } oder { k, t } an Tagen ohne Kapitel */
const LP_SCHLOSS = `<svg viewBox="0 0 20 22" aria-hidden="true"><rect x="2" y="9" width="16" height="12" rx="3" fill="#cfd6ff"/><path d="M5.5 9V6.500a4.500 4.500 0 0 1 9 0V9" fill="none" stroke="#cfd6ff" stroke-width="2.600"/></svg>`.replace(/(\.\d)00/g, "$1");
/* 10.211: eigenes Bild je Kapitel (MiDo 27.12.2026), lesebilder/k<Nr>.webp in der Reihenfolge des Plans. Seit 10.259 haben alle 260 eines, die übrigen
   zeigen das bisherige Bild. Es liegt auch darunter, falls das neue offline noch fehlt. Das Bild vom nächsten Kapitel wird schon geladen. */
const LP_BILDER_BIS = 260;
/* 10.258 (MiDo 29.12.): Bild auch in der Wochenliste und groß über dem Bibeltext, nur bei Kapiteln mit eigenem Bild */
const lpEigenBild = (i, kl) => i < LP_BILDER_BIS ? `<i class="${kl}" style="background-image:${lpBildCss(i)}" aria-hidden="true"></i>` : "";
function lpBildCss(i) {
  const n = (i || 0) + 1, alt = `url(lesebilder/${lpBild(i)}.webp)`;
  if (n < LP_BILDER_BIS) new Image().src = `lesebilder/k${n + 1}.webp`;
  return n <= LP_BILDER_BIS ? `url(lesebilder/k${n}.webp),${alt}` : alt;
}
/* 10.206: kleines Bild zum Kapitel (Ausschnitte aus der Bibelreise, lesebilder/<Name>.webp) */
function lpBild(i) {
  const [b, k] = LP_PLAN[i || 0], ev = { Matthäus: [26, 27, 28], Markus: [14, 15, 16], Lukas: [22, 23, 24], Johannes: [13, 19, 20] }[b];
  if (ev) return k >= ev[2] ? "grab" : k === ev[1] ? "kreuz" : k === ev[0] ? "mahl" : { Matthäus: "berg", Markus: "boot", Lukas: "baum", Johannes: "brunnen" }[b];
  if (b === "Apostelgeschichte") return k < 3 ? "pfingsten" : k < 9 ? "tempel" : k === 9 ? "licht" : k < 27 ? "paulus" : "schiff";
  if (b === "Offenbarung") return k === 1 ? "patmos" : k < 5 ? "tuer" : k < 21 ? "lamm" : "stadt";
  return /Hebräer|Jakobus|Petrus|Judas/.test(b) ? "haus" : /\. Johannes/.test(b) ? "tuer" : "paulus";
}
function lpFelder(d, bild) {
  const vb = bild ? `<i class="lp-vb" style="background-image:${lpBildCss(d.i)}" aria-hidden="true"></i>` : "";
  const kurz = x => x.replace(/&shy;/g, "").length;
  const feld = (kl, attr, klein, gross, rechts) => `<div class="lp-fe ${kl}"><button class="lp-ft" ${attr}><span><small>${klein}</small><b${kurz(gross) > 13 ? ' class="lang"' : kurz(gross) > 10 ? ' class="mit"' : ""}>${gross}</b></span>${rechts}</button></div>`;
  const quiz = (i, kl, klein, rechts, attr = `data-go="lesequiz" data-arg="${i}"`) => feld(kl, attr, klein, "Quiz", rechts), pfeil = '<i class="lp-pf" aria-hidden="true">›</i>', haken = '<span class="lp-c an" aria-hidden="true"><i>✓</i></span>';
  if (d.t) { /* Tage ohne Kapitel: rechts das älteste offene Quiz, sonst das zuletzt gelesene Kapitel als fertig */
    const l = LP_PLAN.map((_, i) => i).filter(i => lpGelesen(i) && lpHatQuiz(i)), offen = l.find(i => !lpBestanden(i));
    return `<div class="lp-felder${bild ? " mit-bild" : ""}">${vb}${feld("", 'data-go="leseplan"', d.k, d.t, "")}${offen !== undefined ? quiz(offen, "dran", "offen", pfeil) : l.length ? quiz(l[l.length - 1], "", "fertig", haken) : ""}</div>`;
  }
  const i = d.i, ok = lpGelesen(i), q = lpBestanden(i), hat = lpHatQuiz(i);
  return `<div class="lp-felder${bild ? " mit-bild" : ""}">${vb}${feld(ok ? "" : "dran", `data-go="lesetag" data-arg="${i}"`, ok ? "Gelesen" : d.k, lpNameH(i), ok ? haken : pfeil)}${
    quiz(i, ok && hat && !q ? "dran" : ok ? "" : "zu", q ? bild ? "fertig" : "Bestanden" : !hat ? bild ? "folgt" : "Folgt noch" : ok ? bild ? "starten" : "Jetzt starten" : bild ? "danach" : "5 Fragen", q ? haken : ok && hat ? pfeil : `<span class="lp-c" aria-hidden="true"><i>${LP_SCHLOSS}</i></span>`, hat && ok ? undefined : `data-lpzu="${hat ? "" : 1}"`)}</div>`;
}
/* Felder bedienen */
function lpFelderVerdrahten(el) {
  if (!el) return;
  el.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { SFX.tap(); go(b.dataset.go, b.dataset.arg); });
  el.querySelectorAll("[data-lpzu]").forEach(b => b.onclick = () => { SFX.tap(); toast(b.dataset.lpzu ? "Das Quiz zu diesem Kapitel folgt." : "Erst das Kapitel lesen und am Ende abhaken, dann kommt das Quiz."); });
}
/* 10.218 (MiDo 28.12.2026): Die Lämpchen der Woche kommen Tag für Tag dazu, montags eines, freitags alle fünf. So kann jeden Tag alles leuchten.
   An = Kapitel gelesen. Am Wochenende bleibt die Woche stehen, montags beginnt sie neu. */
function lpWoche() {
  const heute = Math.max(LP_START, lpHeute()), montag = heute - (lpWt(heute) + 6) % 7;
  return LP_TAGE.map((n, i) => [n, i]).filter(([n]) => n >= montag && n <= heute).map(([n, i]) => [["", "Mo", "Di", "Mi", "Do", "Fr"][lpWt(n)], lpGelesen(i)]);
}
/* 10.218 (MiDo 28.12.2026): Die Karte zählt nur die Kapitel, die bis heute dran waren („10 von 10“), jeden Lesetag eines mehr. Wer vorausliest, sieht
   nie mehr Gelesene als Gesamt. Das ganze Jahr (260) steht in der Übersicht. */
const lpBisHeute = () => { const heute = Math.max(LP_START, lpHeute()); return Math.max(lpZahl(), LP_TAGE.filter(n => n <= heute).length); };
function lpKarteHtml() {
  if (!lpAn()) return "";
  const z = lpZahl(), g = lpBisHeute();
  return `<section class="lp-karte" aria-label="Bibelleseplan"><button class="lp-auf" data-go="leseplan" aria-label="Bibelleseplan öffnen, ${z} von ${g} Kapiteln gelesen"><span class="lp-md">${svg("kette-bibel")}</span><span class="lp-bd">Leseplan</span>${lampen("Gelesen", lpWoche())}<span class="lp-za"><b>${z}</b> von ${g} ›</span></button>${lpFelder(lpDran(), true)}</section>`;
}
const lpKarteVerdrahten = () => lpFelderVerdrahten(screen.querySelector(".lp-karte"));

/* ---------- Übersicht je Monat ---------- */
const lpMonat = n => +datumVon(n).getUTCMonth();
const lpKopf = (t, s, zu, arg) => `<button class="back" data-go="${zu}"${arg === undefined ? "" : ` data-arg="${arg}"`}>${svg("back")}<span>${zu === "home" ? "Start" : "Leseplan"}</span></button><header class="lp-kopf">${lpRing(lpZahl())}<div><h1>${t}</h1><small>${s}</small></div></header>`;
function lpAnsichtPlan(arg) {
  const t = lpHeute(), gewaehlt = arg !== undefined && arg !== "", jetzt = t < LP_START ? 0 : t > LP_ENDE ? 11 : lpMonat(t), m = gewaehlt ? Math.max(0, Math.min(11, +arg | 0)) : jetzt;
  const von = lpNr(`${LP_JAHR}-${m + 1}-1`), bis = m === 11 ? LP_ENDE : lpNr(`${LP_JAHR}-${m + 2}-1`) - 1, mo = n => n - (lpWt(n) + 6) % 7;
  const zeile = n => {
    const i = LP_TAGE.indexOf(n), tag = datumVon(n).getUTCDate(), w = lpWt(n);
    if (i < 0) return n === LP_ENDE ? `<div class="lp-z ruhe"><span class="lp-d">Fr<b>31</b></span><span class="lp-n">Freu dich!</span></div>`
      : w === 6 || n === von ? `<div class="lp-z ruhe"><span class="lp-d">${w === 6 ? n < bis ? "Sa/So" : "Sa" : "So"}</span><span class="lp-n">Reflektieren</span></div>` : "";
    const ok = lpGelesen(i), q = lpBestanden(i);
    return `<div class="lp-z${n === t ? " lp-hz" : ""}"><button class="lp-zl" data-go="lesetag" data-arg="${i}"><span class="lp-d">${["", "Mo", "Di", "Mi", "Do", "Fr"][w]}<b>${tag}</b></span>${lpEigenBild(i, "lp-zb")}<span class="lp-n">${lpNameH(i)}</span></button>${ok && lpHatQuiz(i) ? `<button class="lp-q${q ? " ok" : ""}" data-go="lesequiz" data-arg="${i}" aria-label="Quiz zu ${esc(lpName(i))}${q ? ", bestanden" : ""}"><span>Quiz ${q ? "✓" : "›"}</span></button>` : ""}<button class="lp-c" data-lph="${i}" role="checkbox" aria-checked="${ok}" aria-label="${esc(lpName(i))} gelesen"><i>✓</i></button></div>`;
  };
  const wochen = []; for (let n = von; n <= bis; n++) { const w = wochen[wochen.length - 1]; if (w && w.mo === mo(n)) w.tage.push(n); else wochen.push({ mo: mo(n), tage: [n] }); }
  const block = w => {
    const kap = w.tage.map(n => LP_TAGE.indexOf(n)).filter(i => i >= 0), z = kap.filter(lpGelesen).length, a = w.tage.filter(n => LP_TAGE.includes(n)), l = a.length ? a : w.tage, e = l[l.length - 1];
    const name = w.mo === mo(t) ? "Diese Woche" : (l[0] === e ? "" : `${datumVon(l[0]).getUTCDate()}. bis `) + lpDatum(e, { day: "numeric", month: "long" });
    return `<section class="lp-w"><header><b>${name}</b>${kap.length ? `<span${z === kap.length ? ' class="ok"' : ""}>${z} von ${kap.length}${z === kap.length ? " ✓" : ""}</span>` : ""}</header><div class="lp-liste">${w.tage.map(zeile).join("")}</div></section>`;
  };
  /* Im laufenden Monat steht diese Woche oben, dann die vergangenen zum Nachholen, dann die kommenden */
  const da = m === jetzt && t >= LP_START && t <= LP_ENDE, k = mo(t), teil = (titel, l) => l.length ? (titel ? `<h2 class="lp-zw">${titel}</h2>` : "") + l.map(block).join("") : "";
  const h = da ? teil("", wochen.filter(w => w.mo === k)) + teil("Frühere Wochen", wochen.filter(w => w.mo < k).reverse()) + teil("Kommende Wochen", wochen.filter(w => w.mo > k)) : teil("", wochen);
  const z = lpZahl(), d = lpDran();
  screen.innerHTML = `<div class="stack lp-seite">${lpKopf("Bibelleseplan", `${z} von ${LP_PLAN.length} Kapiteln gelesen`, "home")}
    ${da && !d.t ? `<section class="lp-karte nur" aria-label="Heute">${lpFelder(d.k === "Heute lesen" ? Object.assign({}, d, { k: "Heute, " + lpDatum(t, { day: "numeric", month: "short" }) }) : d)}</section>` : ""}
    <div class="lp-mon"><button data-go="leseplan" data-arg="${m - 1}" aria-label="Voriger Monat"${m ? "" : " disabled"}>‹</button><b>${lpDatum(von, { month: "long", year: "numeric" })}</b><button data-go="leseplan" data-arg="${m + 1}" aria-label="Nächster Monat"${m < 11 ? "" : " disabled"}>›</button></div>
    ${h}</div>`;
  wireGo();
  lpKarteVerdrahten();
  screen.querySelectorAll(".lp-z [data-lph]").forEach(b => b.onclick = () => {
    const i = +b.dataset.lph; SFX.tap();
    if (lpBestanden(i)) { toast("Das Quiz ist bestanden, das Kapitel bleibt abgehakt."); return; }
    lpHaken(i); const y = scrollY; lpAnsichtPlan(m); scrollTo(0, y); screen.querySelector(`.lp-z [data-lph="${i}"]`).focus({ preventScroll: true });
  });
}

/* ---------- Ein Kapitel ---------- */
const lpLinkKnopf = i => `<a class="lp-lesen" href="${lpLink(i)}" target="_blank" rel="noopener">${svg("scroll")}<span><b>Kapitel lesen</b><small>Schlachter 2000 auf schlachterbibel.de</small></span><i aria-hidden="true">›</i></a>`;
async function lpTextZeigen(i, el) {
  try {
    const a = await fetch(`bibel/${i + 1}.json`); if (!a.ok) throw 0; const v = await a.json();
    el.innerHTML = `<article class="lp-text"><h2>${esc(lpName(i))}</h2>${v.map(([nr, t]) => nr ? `<p>${nr === "+" ? "" : `<sup>${esc(nr)}</sup>`}${esc(t)}</p>` : `<h3>${esc(t)}</h3>`).join("")}<footer>Bibeltext: Schlachter 2000, © Genfer Bibelgesellschaft.</footer></article>`;
  } catch (e) { el.innerHTML = lpLinkKnopf(i); }
}
function lpAnsichtTag(arg, text) { /* text = schon geladenes Kapitel beim Abhaken, damit nichts springt */
  const i = Math.max(0, Math.min(LP_PLAN.length - 1, +arg | 0)), ok = lpGelesen(i), q = lpBestanden(i), n = LP_TAGE[i];
  screen.innerHTML = `<div class="stack lp-seite">${lpKopf(lpNameH(i), lpDatum(n, { weekday: "long", day: "numeric", month: "long" }), "leseplan", lpMonat(n))}
    ${lpEigenBild(i, "lp-gb")}<div id="lpText">${LP_TEXT ? `<p class="lp-hin">Das Kapitel wird geladen …</p>` : lpLinkKnopf(i)}</div>
    <button class="lp-b voll${ok ? " ok" : ""}" id="lpOk" aria-pressed="${ok}"${LP_TEXT && !text ? " disabled" : ""}>${ok ? "✓ Gelesen" : "Als gelesen abhaken"}</button>
    ${lpHatQuiz(i) ? `<button class="lp-sek" data-go="lesequiz" data-arg="${i}"${ok ? "" : " disabled"}>${q ? "Quiz bestanden ✓ Noch einmal spielen" : ok ? "Zum Quiz: 5 Fragen" : "Quiz: erst nach dem Lesen"}</button>` : `<p class="lp-hin">Das Quiz zu diesem Kapitel folgt.</p>`}</div>`;
  wireGo();
  if (text) $("lpText").replaceWith(text); else if (LP_TEXT) { const b = $("lpOk"); lpTextZeigen(i, $("lpText")).then(() => b.disabled = false); } /* 10.187: abhaken erst, wenn der Text da ist – der Knopf steht am Ende des Kapitels */
  $("lpOk").onclick = () => { SFX.tap(); if (q) { toast("Das Quiz ist bestanden, das Kapitel bleibt abgehakt."); return; } lpHaken(i); const h = $("lpText"), y = scrollY; lpAnsichtTag(i, h); scrollTo(0, y); $("lpOk").focus({ preventScroll: true }); };
}

/* ---------- Quiz ---------- */
let lpLader = null;
function lpFragenLaden() {
  if (typeof LESEPLAN_FRAGEN !== "undefined") return Promise.resolve();
  return lpLader || (lpLader = new Promise((ok, fehler) => { const s = document.createElement("script"); s.src = "fragen-leseplan.js"; s.onload = ok; s.onerror = () => { lpLader = null; s.remove(); fehler(); }; document.head.appendChild(s); }));
}
/* 10 Fragen je Kapitel, bei jedem Versuch werden 5 neu gezogen (MiDo 27.12.) */
const lpZiehen = pool => shuffle(pool).slice(0, LP_N);
async function lpAnsichtQuiz(arg) {
  const i = +arg | 0; if (!lpGelesen(i) || !lpHatQuiz(i)) { go("lesetag", i); return; }
  screen.innerHTML = `<div class="stack lp-seite">${lpKopf("Quiz", esc(lpName(i)), "leseplan", lpMonat(LP_TAGE[i]))}<p class="lp-hin">Die Fragen werden geladen …</p></div>`; wireGo();
  const hier = screen.firstElementChild;
  try { await lpFragenLaden(); } catch (e) { if (hier.isConnected) hier.querySelector(".lp-hin").textContent = "Das Quiz lädt gerade nicht. Bitte kurz mit dem Internet verbinden."; return; }
  if (!hier.isConnected) return; /* Seite inzwischen verlassen */
  const pool = LESEPLAN_FRAGEN[lpName(i)], r = []; let fragen = lpZiehen(pool), mass = null;
  const kopf = s => lpKopf("Quiz", `${esc(lpName(i))} · ${s}`, "leseplan", lpMonat(LP_TAGE[i]));
  const frage = () => {
    const x = r.length, f = fragen[x];
    screen.innerHTML = `<div class="stack lp-seite">${kopf(`Frage ${x + 1} von ${LP_N}`)}
      <div class="lp-punkte" aria-hidden="true">${fragen.map((_, k) => `<i class="${k < x ? r[k] ? "r" : "f" : k === x ? "j" : ""}"></i>`).join("")}</div>
      <h2 class="lp-f">${esc(f.f)}</h2><div class="lp-a">${shuffle([0, 1, 2, 3]).map((o, k) => `<button class="bib-opt" data-o="${o}"><i>${"ABCD"[k]}</i><span>${esc(f.a[o])}</span></button>`).join("")}</div>
      <p class="lp-ant" aria-live="polite"></p><button class="lp-b voll" id="lpWeiter" disabled>${x < LP_N - 1 ? "Nächste Frage" : "Zum Ergebnis"}</button></div>`;
    wireGo(); scrollTo(0, 0);
    /* 10.293: Frage und Antworten in allen fünf Fragen gleich hoch und ohne Scrollen zu sehen */
    const fest = () => { screen.querySelector(".lp-f").style.minHeight = mass.f + "px"; screen.querySelector(".lp-a").style.setProperty("--oh", mass.a + "px"); };
    if (mass) fest(); else quizPassen(() => {
      const el = screen.querySelector(".lp-f"), k = screen.querySelector(".bib-opt").cloneNode(true), sp = k.querySelector("span"); mass = { f: hoeheFest(el, fragen.map(y => y.f)), a: 0 };
      k.style.cssText = "position:absolute;visibility:hidden;min-height:0;width:" + screen.querySelector(".bib-opt").getBoundingClientRect().width + "px"; screen.querySelector(".lp-a").appendChild(k);
      fragen.forEach(y => y.a.forEach(t => { sp.textContent = t; mass.a = Math.max(mass.a, Math.ceil(k.getBoundingClientRect().height)); })); k.remove(); fest();
    });
    const kn = [...screen.querySelectorAll(".bib-opt")], w = $("lpWeiter");
    kn.forEach(b => b.onclick = () => {
      if (r.length !== x) return; const ok = b.dataset.o === "0"; r.push(ok); kn.forEach(y => { y.disabled = true; }); b.classList.add(ok ? "richtig" : "falsch");
      if (ok) SFX.right(x); else SFX.wrong();
      if (ok && typeof smQuizRichtig === "function") smQuizRichtig(); /* je 10 richtige Antworten 1 Manna, gemeinsam mit dem Regenbogen-Quiz (sammel.js) */
      screen.querySelector(".lp-ant").innerHTML = ok ? "<b>Richtig!</b>" : `<b>Leider nicht richtig.</b> Lies nach in ${esc(f.ref)}.`;
      w.disabled = false; w.focus({ preventScroll: true });
    });
    w.onclick = () => { SFX.tap(); if (r.length < LP_N) frage(); else ende(); };
  };
  const ende = () => {
    quizEng(0); mass = null;
    const n = r.filter(Boolean).length, voll = n === LP_N; let manna = 0;
    if (voll && !lpBestanden(i)) { lpSetzen(i, 9); if (typeof smQuizBestanden === "function") manna = smQuizBestanden() | 0; } /* 5 Manna, je Kapitel nur beim ersten Bestehen */
    screen.innerHTML = `<div class="stack lp-seite">${kopf("Ergebnis")}<section class="lp-ende${voll ? " ok" : ""}"><span class="lp-gr">${n}/${LP_N}</span><h2>${voll ? "Bestanden!" : n >= 3 ? "Fast geschafft" : "Lies noch einmal nach"}</h2>
      <p>${voll ? "Alle fünf Fragen richtig beantwortet." + (manna ? `<br><b>+${manna} Manna</b>` : "") : `Zum Bestehen müssen alle fünf Antworten richtig sein.<br>Lies nach: ${fragen.filter((_, k) => !r[k]).map(f => esc(f.ref)).join(", ")}`}</p>
      ${voll ? `<button class="lp-b voll" data-go="leseplan" data-arg="${lpMonat(LP_TAGE[i])}">Zum Leseplan</button>` : `<button class="lp-b voll" id="lpNeu">Noch einmal versuchen</button><button class="lp-sek" data-go="lesetag" data-arg="${i}">Kapitel noch einmal lesen</button>`}</section></div>`;
    wireGo(); scrollTo(0, 0); if (voll) SFX.win();
    const neu = $("lpNeu"); if (neu) neu.onclick = () => { SFX.tap(); r.length = 0; fragen = lpZiehen(pool); frage(); };
  };
  frage();
}
