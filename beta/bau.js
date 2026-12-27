/* ---------- 10.147 Bibelreise 2027: 37 Bibel-Bauprojekte, ein Bautag mit Bild jeden Tag (Plan: Claude Doc „Bibel-Bauprojekte 2027“) ----------
   Fr–So 1.–3.1.2027 Auftakt, ab Mo 4.1. Station 1, bis So 21.11.2027 Station 37.
   Stand je Spieler in S.bau = { g: { "<Station>": "0120…" }, a: { "<Station>": "02" } }
     g: je Bautag ein Zeichen – 0 offen, 1 nachgeholt, 2 pünktlich (am Tag selbst gelesen)
     a: je Woche der Station die Bauabnahme – 0 offen, 1 beantwortet, 2 richtig
   Zusammenführen: je Zeichen das Maximum (nie Fortschritt verlieren). Keine neue Sammlung, keine neuen Lese-/Schreibzugriffe.
   Belohnung: die Sammelkarte der Station – pünktliche Bautage 1/3/5/7 (zweiwöchig 2/6/10/14) = Bronze/Silber/Gold/Vollendet.
   Testdatum (Testlabor, nur Beta/localhost): dann zählt ein eigener Stand nur in dieser Sitzung, der echte Spielstand bleibt unberührt.
   Inhalte: bau-daten.js (wird erst beim Öffnen geladen), Tagesbilder: bau/bild/<Station>-<Tag>.svg (werden beim Ansehen geladen und gemerkt). */
const BAU_PLAN = [[1,"Die Schöpfung",20822,7],[2,"Der Garten Eden",20829,7],[3,"Abels Altar",20836,7],[4,"Arche Noah",20843,14],[5,"Abrahams Zelt und Altar",20857,14],[6,"Jakobs Stein in Bethel",20871,7],[7,"Josefs Kornspeicher",20878,14],[8,"Moses Körbchen",20892,7],[9,"Das Passah-Haus",20899,7],[10,"Die Gesetzestafeln",20906,7],[11,"Die Stiftshütte",20913,14],[12,"Rahabs Haus an der Mauer",20927,7],[13,"Die zwölf Steine aus dem Jordan",20934,7],[14,"Gideons Altar",20941,7],[15,"Ruth auf dem Feld des Boas",20948,7],[16,"Davids Zelt für die Lade",20955,7],[17,"Salomos Tempel",20962,14],[18,"Elias Altar auf dem Karmel",20976,7],[19,"Elisas Dachkammer",20983,7],[20,"Jonas Hütte vor Ninive",20990,7],[21,"Hiskias Tunnel",20997,7],[22,"Daniels offenes Fenster",21004,7],[23,"Serubbabels Altar und Tempel",21011,7],[24,"Esthers Festsaal",21018,7],[25,"Nehemias Mauer",21025,7],[26,"Die Zimmermannswerkstatt in Nazareth",21032,7],[27,"Das Haus auf dem Felsen",21039,14],[28,"Der Jakobsbrunnen bei Sichar",21053,7],[29,"Petrus’ Boot",21060,7],[30,"Das Haus in Kapernaum",21067,7],[31,"Zachäus’ Haus",21074,7],[32,"Der Abendmahlssaal",21081,7],[33,"Der Eckstein",21088,14],[34,"Die Gemeinde aus lebendigen Steinen",21102,14],[35,"Der Korb an der Mauer",21116,7],[36,"Das Schiff vor Malta",21123,7],[37,"Das neue Jerusalem",21130,14]];
const BAU_AUFTAKT = dayNum("2027-1-1");
const BAU_ENDE = BAU_PLAN[BAU_PLAN.length - 1][2] + BAU_PLAN[BAU_PLAN.length - 1][3] - 1;
const BAU_STUFEN = ["", "Bronze", "Silber", "Gold", "Vollendet"];
const BAU_WT = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
const bauLokal = () => /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
/* Start 1.7.2027 (MiDo 24.12.2026). In Live aus, bis BAU_LIVE wieder true ist.
   10.210: auch die Beta zeigt sie erst ab dem Start (MiDo 27.12.2026: „Blende es aus“). Zum Testen: localhost oder im Testlabor ein Testdatum ab 1.7.2027.
   Vor dem Start BAU_PLAN, BAU_AUFTAKT, BAU_ENDE und die Texte auf den neuen Zeitplan umstellen, hier stehen noch die alten Tage ab Januar. */
const BAU_LIVE = false, BAU_START = dayNum("2027-7-1");
function bauFrei() { return bauLokal() || (typeof BETA !== "undefined" && BETA ? bauHeute() >= BAU_START : BAU_LIVE && dayNum(today()) >= BAU_START); }
const bauHeuteStr = () => typeof edHeute === "function" ? edHeute() : today();
const bauHeute = () => dayNum(bauHeuteStr());
const bauTest = () => bauHeuteStr() !== today();
const bauWt = d => BAU_WT[datumVon(d).getUTCDay()];
const bauDatum = d => { const x = datumVon(d); return x.getUTCDate() + "." + (x.getUTCMonth() + 1) + "."; };
const bauBild = (n, k) => `bau/bild/${n}-${k}.svg`;
/* Wo stehen wir? → {art: "vor"|"auftakt"|"station"|"ende", p (Plan-Zeile), k (Bautag 1…)} */
function bauPos(d) {
  if (d < BAU_AUFTAKT) return { art: "vor" };
  if (d > BAU_ENDE) return { art: "ende" };
  const p = BAU_PLAN.find(x => d >= x[2] && d < x[2] + x[3]);
  return p ? { art: "station", p, k: d - p[2] + 1 } : { art: "auftakt" };
}
/* ---------- Stand ---------- */
function bauStand() {
  let b;
  if (bauTest()) { try { b = JSON.parse(sessionStorage.getItem("bq-bau-test") || "{}"); } catch (e) { b = {}; } }
  else b = S.bau && typeof S.bau === "object" ? S.bau : {};
  if (!b.g || typeof b.g !== "object") b.g = {}; if (!b.a || typeof b.a !== "object") b.a = {};
  return b;
}
function bauMerken(b) {
  if (bauTest()) { try { sessionStorage.setItem("bq-bau-test", JSON.stringify(b)); } catch (e) {} return; }
  S.bau = b; save();
}
const bauZ = (s, i) => +((s || "")[i] || 0);
function bauSetz(s, i, v) { s = (s || "").padEnd(i + 1, "0"); return bauZ(s, i) >= v ? s : s.slice(0, i) + v + s.slice(i + 1); }
const bauTagStand = (b, n, k) => bauZ(b.g[n], k - 1);
function bauPuenktlich(b, n) { let z = 0; for (const c of (b.g[n] || "")) if (c === "2") z++; return z; }
function bauKarte(b, p) { const z = bauPuenktlich(b, p[0]), g = p[3] === 14 ? [2, 6, 10, 14] : [1, 3, 5, 7]; let s = 0; g.forEach((x, i) => { if (z >= x) s = i + 1; }); return s; }
const bauGrenzen = p => p[3] === 14 ? [2, 6, 10, 14] : [1, 3, 5, 7];
function bauMischen(r) {
  if (!r || !r.bau || typeof r.bau !== "object") return;
  if (!S.bau || typeof S.bau !== "object") S.bau = {};
  ["g", "a"].forEach(f => { const x = r.bau[f] || {}, y = S.bau[f] = S.bau[f] || {};
    for (const k in x) { const a = String(y[k] || ""), c = String(x[k] || ""); let o = ""; for (let i = 0; i < Math.max(a.length, c.length); i++) o += Math.max(+a[i] || 0, +c[i] || 0); y[k] = o; } });
}
(function () { const alt = zusammenfuehren; zusammenfuehren = function (r) { const e = alt.apply(this, arguments); try { bauMischen(r); lsSchreiben(); } catch (x) {} return e; }; })();
/* ---------- Inhalte nachladen ---------- */
let bauDatenP = null;
function bauDaten() {
  if (window.BAU_DATEN) return Promise.resolve(window.BAU_DATEN);
  return bauDatenP || (bauDatenP = new Promise((ok, no) => {
    const s = document.createElement("script"); s.src = "bau-daten.js";
    s.onload = () => window.BAU_DATEN ? ok(window.BAU_DATEN) : (bauDatenP = null, no(new Error("leer")));
    s.onerror = () => { bauDatenP = null; s.remove(); no(new Error("laden")); };
    document.head.appendChild(s);
  }));
}
/* ---------- Ring in der Event-Leiste der Startseite ---------- */
const BAU_SYM = `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><defs><linearGradient id="bauSymG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d0"/><stop offset="1" stop-color="#e8b84a"/></linearGradient></defs><path d="M8,40 V22 L24,10 L40,22 V40Z" fill="url(#bauSymG)" stroke="#1b2a55" stroke-width="2" stroke-linejoin="round"/><path d="M19,40 V29 C19,25 29,25 29,29 V40Z" fill="#1b2a55"/><path d="M8,30 H19 M29,30 H40 M14,22 V30 M34,22 V30 M8,35 H19 M29,35 H40" stroke="#1b2a55" stroke-width="1.4" opacity=".55"/><path d="M24,4 V9 M21.5,6.5 H26.5" stroke="#fff6d0" stroke-width="2" stroke-linecap="round"/></svg>`;
const bauRundBild = src => `<img src="${src}" alt="" width="46" height="46" style="width:46px;height:46px;border-radius:50%;object-fit:cover">`;
function bauEv() {
  if (current !== "home" || !bauFrei() || typeof evSetzen !== "function") return;
  const d = bauHeute(), pos = bauPos(d), b = bauStand();
  let o = { ord: 1, farbe: "#f2c14e", titel: "Bibelreise", sym: BAU_SYM, klick: () => go("bau") };
  if (pos.art === "vor") o = Object.assign(o, { sub: "ab 1. Januar", neu: true });
  else if (pos.art === "auftakt") o = Object.assign(o, { sub: "ab Montag", zahl: "!", neu: true });
  else if (pos.art === "ende") o = Object.assign(o, { sub: "geschafft ✓", grau: true });
  else { const n = pos.p[0], heute = bauTagStand(b, n, pos.k) > 0, nach = [...Array(pos.k - 1).keys()].reverse().find(i => bauTagStand(b, n, i + 1) > 0);
    if (heute) o.sym = bauRundBild(bauBild(n, pos.k)); else if (nach != null) o.sym = bauRundBild(bauBild(n, nach + 1));
    o = Object.assign(o, { sub: heute ? `Tag ${pos.k} ✓` : `Tag ${pos.k}`, zahl: heute ? "" : "1", grau: heute, neu: !heute && pos.k === 1 }); }
  evSetzen("bau", o);
}
(function () { const alt = VIEWS.home; VIEWS.home = function (a) { alt(a); try { bauEv(); } catch (e) {} }; })();
setTimeout(() => { try { bauEv(); } catch (e) {} }, 0);
if (typeof TAB_VON !== "undefined") Object.assign(TAB_VON, { bau: "home", bautag: "home" });
/* ---------- Gestaltung ---------- */
(function () {
  const st = document.createElement("style"); st.id = "bauCss";
  st.textContent = `
.bau-bild{position:relative;border-radius:14px;overflow:hidden;aspect-ratio:300/190;background:#141a3a;border:1px solid #2a3170}
.bau-bild img{display:block;width:100%;height:100%;object-fit:cover}
.bau-heute{padding:12px;margin-top:10px}
.bau-heute h2{margin:10px 0 2px;font-size:1.05rem}
.bau-heute .bau-st{color:var(--muted,#a3abd8);font-size:.85rem;margin:0 0 10px}
.bau-zu img{filter:brightness(.18) saturate(.4) blur(2px);transform:scale(1.06)}
.bau-zu::after{content:"?";position:absolute;inset:0;display:grid;place-items:center;font:800 3.2rem var(--display,serif);color:#f2c14e;text-shadow:0 0 18px #f2c14e88;pointer-events:none;z-index:1}
.bau-tage{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;margin:12px 0 4px}
.bau-t{min-height:48px;border-radius:10px;border:1px solid #2a3170;background:#1b2146;color:#eef0ff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:600 .72rem var(--body,system-ui);padding:2px;position:relative}
.bau-t b{font-size:.95rem}
.bau-t.p2{background:linear-gradient(#f6d77a,#d9a336);color:#2a1a00;border-color:#f2c14e}
.bau-t.p1{background:linear-gradient(#e6e9f2,#a9b0c6);color:#1b2146;border-color:#c8cde0}
.bau-t.jetzt{border:2px dashed #f2c14e}
.bau-t.weg{opacity:.75;border-style:dashed}
.bau-t.zu{opacity:.38}
.bau-t:disabled{cursor:default}
.bau-legende{display:flex;gap:10px;flex-wrap:wrap;color:var(--muted,#a3abd8);font-size:.72rem;margin:2px 0 0}
.bau-legende i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px;vertical-align:-1px}
.bau-kartenreihe{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:8px}
.bau-ks{border-radius:10px;padding:8px 4px;text-align:center;font-size:.72rem;border:1px solid #2a3170;background:#141a3a;color:#a3abd8}
.bau-ks b{display:block;font-size:.85rem;color:#eef0ff}
.bau-ks.an.s1{background:linear-gradient(#e0a070,#9a5a2a);color:#2a1206;border-color:#e0a070}.bau-ks.an.s2{background:linear-gradient(#f2f4fa,#a9b0c6);color:#1b2146}
.bau-ks.an.s3{background:linear-gradient(#ffe7a0,#d9a336);color:#2a1a00}.bau-ks.an.s4{background:linear-gradient(120deg,#ff9a9a,#ffe08a,#9af0a0,#8ad0ff,#c8a0ff);color:#1b2146}
.bau-ks.an b{color:inherit}
.bau-liste{display:flex;flex-direction:column;gap:6px;margin-top:8px}
.bau-zeile{display:flex;align-items:center;gap:10px;min-height:52px;padding:6px 10px;border-radius:12px;border:1px solid #2a3170;background:#1b2146;color:#eef0ff;text-align:left;font:inherit;width:100%}
.bau-zeile img{width:58px;height:38px;border-radius:7px;object-fit:cover;flex:none}
.bau-zeile span{flex:1;min-width:0}.bau-zeile b{display:block;font-size:.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bau-zeile small{color:#a3abd8}
.bau-zeile.jetzt{border-color:#f2c14e}
.bau-marke{font-size:.7rem;font-weight:700;padding:3px 7px;border-radius:99px;flex:none}
.bau-marke.s1{background:#c07a44;color:#fff}.bau-marke.s2{background:#c8cde0;color:#1b2146}.bau-marke.s3{background:#f2c14e;color:#2a1a00}.bau-marke.s4{background:linear-gradient(120deg,#ff9a9a,#ffe08a,#9af0a0,#8ad0ff);color:#1b2146}.bau-marke.s0{background:#2a3170;color:#a3abd8}
.bau-text p{margin:0 0 9px;line-height:1.55}
.bau-gott{background:#2a2a1a;border-left:3px solid #f2c14e;padding:8px 10px;border-radius:8px;margin:0 0 9px}
.bau-gott b{color:#f2c14e}
.bau-vers{font-family:"Source Serif 4",Georgia,serif;font-style:italic;color:#f5e6b8;font-size:1.05rem;line-height:1.5;margin:4px 0 12px}
.bau-zeit{color:#9fd0ff;font-size:.85rem;margin:0 0 8px}
.bau-mit{position:absolute;left:0;right:0;bottom:0;padding:10px 12px;background:linear-gradient(transparent,#0e1226ee);color:#fff;font-size:.92rem;text-align:center;z-index:3;pointer-events:none}
.bau-tipp{position:absolute;inset:0;z-index:2;width:100%;border:0;background:transparent;cursor:pointer}
.bau-tipp::before{content:"";position:absolute;left:50%;top:44%;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;border:3px solid #f2c14e;box-shadow:0 0 24px #f2c14eaa}
@media (prefers-reduced-motion:no-preference){.bau-tipp::before{animation:bauPuls 1.6s ease-in-out infinite}
 .bau-auf img{animation:bauAuf 1.3s ease-out both}.bau-licht.an{animation:bauLicht 1.3s ease-out both}
 .bau-neu-karte{animation:bauKarte .9s cubic-bezier(.2,1.4,.4,1) both}}
@keyframes bauPuls{0%,100%{transform:scale(.9);opacity:.65}50%{transform:scale(1.08);opacity:1}}
@keyframes bauAuf{from{opacity:.05;transform:scale(1.12)}to{opacity:1;transform:none}}
@keyframes bauLicht{0%{opacity:0;transform:scale(.2)}35%{opacity:1}100%{opacity:0;transform:scale(2.4)}}
@keyframes bauKarte{from{opacity:0;transform:scale(.6) rotate(-6deg)}to{opacity:1;transform:none}}
.bau-licht{position:absolute;left:50%;top:45%;width:160px;height:160px;margin:-80px 0 0 -80px;border-radius:50%;background:radial-gradient(#fff8d8,#f2c14e66 40%,transparent 70%);pointer-events:none;opacity:0}
.bau-frage{margin-top:12px}.bau-frage .btn{display:block;width:100%;margin-top:6px;text-align:left;min-height:44px}
.bau-frage .btn.richtig{background:#2e8f68;color:#fff}.bau-frage .btn.falsch{background:#8a2a3a;color:#fff}
.bau-karte{width:170px;margin:10px auto 4px;border-radius:14px;padding:7px;text-align:center;background:linear-gradient(#e0a070,#8a4e22)}
.bau-karte.s2{background:linear-gradient(#ffffff,#9aa2ba)}.bau-karte.s3{background:linear-gradient(#fff0b8,#c8902a)}.bau-karte.s4{background:linear-gradient(120deg,#ff9a9a,#ffe08a,#9af0a0,#8ad0ff,#c8a0ff)}
.bau-karte img{display:block;width:100%;border-radius:9px;aspect-ratio:300/190;object-fit:cover}
.bau-karte b{display:block;color:#1b1206;font-size:.82rem;margin-top:5px}.bau-karte small{color:#1b1206;font-weight:700;letter-spacing:.06em;text-transform:uppercase;font-size:.66rem}
.bau-test{margin-top:14px;font-size:.8rem;color:#a3abd8}.bau-test input{font:inherit;padding:8px;border-radius:8px;border:1px solid #2a3170;background:#141a3a;color:#eef0ff;min-height:40px}
.bau-nav{display:flex;gap:8px;margin-top:10px}.bau-nav .btn{flex:1}
`;
  document.head.appendChild(st);
})();
/* ---------- Ansicht „bau“: Baustelle der laufenden (oder gewählten) Station ---------- */
VIEWS.bau = arg => {
  if (!bauFrei()) { go("home"); return; }
  screen.innerHTML = `${backBtn(arg ? "bau" : "home", arg ? "Bibelreise" : "Start")}<div id="bauS"><div class="card small muted">Einen Moment …</div></div>`;
  wireGo();
  bauDaten().then(D => { if (current === "bau") bauZeichnen(D, arg); })
    .catch(() => { const x = $("bauS"); if (x) x.innerHTML = `<div class="card small muted">Die Bibelreise konnte nicht geladen werden – bitte kurz mit dem Internet verbinden.</div>`; });
};
function bauTestHtml() {
  if (!((typeof BETA !== "undefined" && BETA) || bauLokal())) return "";
  return `<label class="bau-test" style="display:block">Testdatum (nur Beta, zählt nicht im Spielstand): <input type="date" id="bauTestD" min="2027-01-01" max="2027-11-21" value="${(() => { const p = bauHeuteStr().split("-"); return p[0] + "-" + p[1].padStart(2, "0") + "-" + p[2].padStart(2, "0"); })()}"></label>`;
}
function bauTestVerdrahten() {
  const i = $("bauTestD"); if (!i) return;
  i.onchange = () => { const v = i.value; if (!/^\d{4}-\d\d-\d\d$/.test(v)) return; const [y, m, d] = v.split("-").map(Number); const t = y + "-" + m + "-" + d;
    try { if (t === today()) sessionStorage.removeItem("bq-ed-datum"); else sessionStorage.setItem("bq-ed-datum", t); } catch (e) {} go("bau"); };
}
function bauZeichnen(D, arg) {
  const d = bauHeute(), pos = bauPos(d), b = bauStand(), box = $("bauS");
  const wahl = arg ? BAU_PLAN.find(p => p[0] === +arg) : null;
  if (!wahl && pos.art !== "station") {
    const s1 = D[0], erst = pos.art === "vor" || pos.art === "auftakt";
    const rest = BAU_PLAN[0][2] - d;
    box.innerHTML = bereichKopf("home", { ic: "book", t: "Bibelreise", sub: erst ? "37 Bauwerke der Bibel" : "Alle 37 Stationen geschafft", ring: erst ? [Math.max(0, rest), rest === 1 ? "Tag" : "Tage"] : ["37", "Stationen"] })
      + (erst ? `<div class="card bau-heute"><div class="bau-bild bau-zu"><img src="${bauBild(1, 1)}" alt=""></div><h2>${pos.art === "vor" ? "Ab 1. Januar 2027" : "Auftakt"}</h2>
        <div class="bau-text">${(s1.auf ? s1.auf.x : []).map(x => `<p>${esc(x)}</p>`).join("")}<p>Jeden Tag ein Bautag: ein Stück der Geschichte, ein Vers und ein Bild. Wer am Tag selbst dabei ist, sammelt die Karte der Station.</p></div>
        ${s1.auf && s1.auf.v ? `<p class="bau-vers">${esc(s1.auf.v)}</p>` : ""}<p class="bau-st">Station 1 · Die Schöpfung beginnt am Montag, 4. Januar.</p></div>` : "")
      + bauListeHtml(D, b, d) + bauTestHtml();
    bauListeVerdrahten(); bauTestVerdrahten(); return;
  }
  const p = wahl || pos.p, n = p[0], S0 = D[n - 1], laeuft = pos.art === "station" && pos.p[0] === n;
  const kHeute = laeuft ? pos.k : d > p[2] + p[3] - 1 ? p[3] : 0;
  const punkt = bauPuenktlich(b, n), karte = bauKarte(b, p), gr = bauGrenzen(p);
  let html = bereichKopf("home", { ic: "book", t: "Bibelreise", sub: `Station ${n} von 37 · ${esc(p[1])}`, ring: [punkt, "pünktlich"] });
  const zeigeK = laeuft ? pos.k : Math.max(1, kHeute);
  const T = S0.tage[zeigeK - 1], gelesen = bauTagStand(b, n, zeigeK) > 0, offenBar = T.d <= d;
  html += `<div class="card bau-heute"><div class="bau-bild${gelesen ? "" : " bau-zu"}"><img src="${bauBild(n, zeigeK)}" alt="${esc(T.n || "")}"></div>
    <h2>${laeuft ? "Heute · " : ""}Tag ${zeigeK} · ${esc(T.t)}</h2><p class="bau-st">${esc(T.s || "")} · ${bauWt(T.d)} ${bauDatum(T.d)}</p>
    ${offenBar ? `<button class="btn primary" id="bauLos">${gelesen ? "Nochmal lesen" : laeuft ? "Weiterbauen" : "Nachholen"}</button>` : `<p class="bau-st">Dieser Bautag öffnet am ${bauDatum(T.d)}</p>`}</div>`;
  /* Bautage */
  const tag = k => { const t = S0.tage[k - 1], st = bauTagStand(b, n, k), zu = t.d > d;
    return `<button class="bau-t${st === 2 ? " p2" : st === 1 ? " p1" : ""}${t.d === d ? " jetzt" : ""}${!st && !zu && t.d < d ? " weg" : ""}${zu ? " zu" : ""}" data-bt="${k}" ${zu ? "disabled" : ""} aria-label="Tag ${k}${st === 2 ? ", pünktlich" : st === 1 ? ", nachgeholt" : zu ? ", noch zu" : ""}">${bauWt(t.d)}<b>${k}</b></button>`; };
  html += `<div class="card" style="margin-top:10px">${bkLabel("star", "Bautage")}<div class="bau-tage">${S0.tage.map((_, i) => tag(i + 1)).join("")}</div>
    <div class="bau-legende"><span><i style="background:#e8b84a"></i>pünktlich</span><span><i style="background:#b8bed0"></i>nachgeholt</span><span><i style="border:1px dashed #f2c14e"></i>heute</span></div>
    ${bkLabel("crown", "Sammelkarte")}<div class="bau-kartenreihe">${[1, 2, 3, 4].map(s => `<div class="bau-ks s${s}${karte >= s ? " an" : ""}"><b>${BAU_STUFEN[s]}</b>${gr[s - 1]} pünktlich</div>`).join("")}</div>
    <p class="bau-st" style="margin-top:8px">Nur Bautage, die du am Tag selbst liest, zählen für die Karte. Verpasste Tage kannst du nachholen.</p></div>`;
  html += bauListeHtml(D, b, d) + bauTestHtml();
  box.innerHTML = html;
  const los = $("bauLos"); if (los) los.onclick = () => { SFX.tap(); go("bautag", n + ":" + zeigeK); };
  box.querySelectorAll("[data-bt]").forEach(x => x.onclick = () => { SFX.tap(); go("bautag", n + ":" + x.dataset.bt); });
  bauListeVerdrahten(); bauTestVerdrahten();
}
function bauListeHtml(D, b, d) {
  const bis = BAU_PLAN.filter(p => p[2] <= d), rest = BAU_PLAN.length - bis.length;
  if (!bis.length) return "";
  return `<div class="card" style="margin-top:10px">${bkLabel("scroll", "Stationen")}<div class="bau-liste">${bis.slice().reverse().map(p => {
    const k = bauKarte(b, p), z = (b.g[p[0]] || "").replace(/0/g, "").length, jetzt = d < p[2] + p[3];
    const letzt = [...Array(p[3]).keys()].reverse().find(i => bauTagStand(b, p[0], i + 1) > 0);
    return `<button class="bau-zeile${jetzt ? " jetzt" : ""}" data-bst="${p[0]}"><img src="${bauBild(p[0], letzt != null ? letzt + 1 : 1)}" alt="" loading="lazy"${letzt == null ? ` style="filter:brightness(.3)"` : ""}><span><b>${p[0]} · ${esc(p[1])}</b><small>${z} von ${p[3]} Bautagen${jetzt ? " · läuft" : ""}</small></span><i class="bau-marke s${k}">${k ? BAU_STUFEN[k] : "–"}</i></button>`; }).join("")}</div>
    ${rest ? `<p class="bau-st" style="margin-top:8px">Noch ${rest} Stationen bis zum neuen Jerusalem.</p>` : ""}</div>`;
}
function bauListeVerdrahten() { screen.querySelectorAll("[data-bst]").forEach(x => x.onclick = () => { SFX.tap(); go("bau", x.dataset.bst); }); }
/* ---------- Ansicht „bautag“: ein Bautag mit Mitbau-Moment, Text, Vers, Bauabnahme ---------- */
VIEWS.bautag = arg => {
  if (!bauFrei()) { go("home"); return; }
  const [n, k] = String(arg || "").split(":").map(Number);
  const p = BAU_PLAN.find(x => x[0] === n); if (!p || !(k >= 1 && k <= p[3])) { go("bau"); return; }
  screen.innerHTML = `${backBtn("bau", "Bibelreise")}<div id="bauT"><div class="card small muted">Einen Moment …</div></div>`;
  wireGo();
  bauDaten().then(D => { if (current === "bautag") bauTagZeichnen(D, p, k); }).catch(() => { const x = $("bauT"); if (x) x.innerHTML = `<div class="card small muted">Bitte kurz mit dem Internet verbinden.</div>`; });
};
function bauHash(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function bauTagZeichnen(D, p, k) {
  const n = p[0], S0 = D[n - 1], T = S0.tage[k - 1], d = bauHeute(), b = bauStand();
  if (T.d > d) { go("bau", n); return; }
  const schon = bauTagStand(b, n, k) > 0, box = $("bauT");
  const gott = T.g.map(g => `<p class="bau-gott">${esc(g).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")}</p>`).join("");
  box.innerHTML = `<div class="card bau-heute"><p class="bau-st" style="margin:0 0 6px">Station ${n} · ${esc(p[1])} · Tag ${k} von ${p[3]}</p>
    <div class="bau-bild${schon ? "" : " bau-zu"}" id="bauBild"><img src="${bauBild(n, k)}" alt="${esc(T.n || "")}"><span class="bau-licht" id="bauLicht"></span>
      ${schon ? "" : `<button class="bau-tipp" id="bauTipp" aria-label="${esc(T.m || "Bauteil einsetzen")}"></button><div class="bau-mit" id="bauMit">${esc(T.m || "Tippe, um das Bauteil einzusetzen.")}</div>`}</div>
    <h2>${esc(T.t)}</h2><p class="bau-st">${esc(T.s || "")} · ${bauWt(T.d)} ${bauDatum(T.d)}</p>
    <div id="bauInhalt" ${schon ? "" : "hidden"}>${T.z ? `<p class="bau-zeit">Zeit: ${esc(T.z)}</p>` : ""}<div class="bau-text">${T.x.map(x => `<p>${esc(x)}</p>`).join("")}</div>${gott}
      <p class="bau-vers">${esc(T.v || "")}</p>${T.n ? `<p class="bau-st">${esc(T.n)}</p>` : ""}<div id="bauEnde"></div>
      <div class="bau-nav">${k > 1 ? `<button class="btn ghost" id="bauVor">‹ Tag ${k - 1}</button>` : ""}${k < p[3] && S0.tage[k].d <= d ? `<button class="btn ghost" id="bauNach">Tag ${k + 1} ›</button>` : ""}<button class="btn primary" data-go="bau">Fertig</button></div></div></div>`;
  wireGo();
  const vor = $("bauVor"), nach = $("bauNach");
  if (vor) vor.onclick = () => { SFX.tap(); go("bautag", n + ":" + (k - 1)); };
  if (nach) nach.onclick = () => { SFX.tap(); go("bautag", n + ":" + (k + 1)); };
  const ende = () => bauEndeZeichnen(D, p, k);
  if (schon) { ende(); return; }
  const tipp = $("bauTipp");
  tipp.onclick = () => {
    const b2 = bauStand(), punkt = T.d === d;
    b2.g[n] = bauSetz(b2.g[n], k - 1, punkt ? 2 : 1); bauMerken(b2);
    SFX.coin(); if (T.g.length) setTimeout(() => SFX.level(), 380); else setTimeout(() => SFX.badge(), 300);
    tipp.remove(); const m = $("bauMit"); if (m) m.remove();
    const bild = $("bauBild"); bild.classList.remove("bau-zu"); bild.classList.add("bau-auf");
    $("bauLicht").classList.add("an");
    if (!punkt) toast(`<div>Nachgeholt – das Bild ist da. Für die Karte zählen nur Bautage am Tag selbst.</div>`);
    setTimeout(() => { const i = $("bauInhalt"); if (i) { i.hidden = false; ende(); } }, 700);
  };
}
/* Bauabnahme am Wochenende der Station, am letzten Bautag Rückblick, Überleitung und Sammelkarte */
function bauEndeZeichnen(D, p, k) {
  const n = p[0], S0 = D[n - 1], box = $("bauEnde"); if (!box) return;
  const b = bauStand(); let h = "";
  const woche = k % 7 === 0 ? k / 7 : 0;
  if (woche) {
    const pool = S0.fr.filter(f => f.w === woche).length ? S0.fr.filter(f => f.w === woche) : S0.fr;
    const f = pool[bauHash(n + "|" + woche + "|" + (S.pid || S.lbName || "")) % pool.length];
    const opts = f.a.map((t, i) => ({ t, i })).sort((x, y) => bauHash(n + x.t) - bauHash(n + y.t));
    const st = bauZ(b.a[n], woche - 1);
    h += `<div class="bau-frage">${bkLabel("check", "Bauabnahme")}<p style="margin:6px 0">${esc(f.f)}</p>${opts.map(o => `<button class="btn${st ? o.i === 0 ? " richtig" : "" : ""}" data-ba="${o.i}" ${st ? "disabled" : ""}>${esc(o.t)}</button>`).join("")}
      <p class="bau-st" id="bauAbErg" style="margin-top:6px">${st === 2 ? "Bestanden ✓" : st === 1 ? "Die richtige Antwort ist grün markiert." : ""}</p></div>`;
  }
  if (k === p[3]) {
    const karte = bauKarte(b, p);
    h += `${S0.rb ? `${bkLabel("star", "Rückblick")}<p>${esc(S0.rb)}</p>` : ""}
      ${karte ? `<div class="bau-karte s${karte} bau-neu-karte"><img src="${bauBild(n, p[3])}" alt=""><b>${esc(p[1])}</b><small>${BAU_STUFEN[karte]}</small></div><p class="bau-st" style="text-align:center">Deine Sammelkarte: ${bauPuenktlich(b, n)} von ${p[3]} Bautagen pünktlich</p>`
        : `<p class="bau-st">Für die Sammelkarte fehlt noch ein pünktlicher Bautag.</p>`}
      ${S0.ub ? `<p class="bau-st">${esc(S0.ub)}</p>` : ""}`;
    if (karte) setTimeout(() => { if (current === "bautag") SFX.win(); }, 500);
  }
  box.innerHTML = h;
  box.querySelectorAll("[data-ba]").forEach(x => x.onclick = () => {
    const i = +x.dataset.ba, b2 = bauStand();
    b2.a[n] = bauSetz(b2.a[n], woche - 1, i === 0 ? 2 : 1); bauMerken(b2);
    box.querySelectorAll("[data-ba]").forEach(y => { y.disabled = true; if (+y.dataset.ba === 0) y.classList.add("richtig"); });
    if (i === 0) { SFX.win(); $("bauAbErg").textContent = "Richtig – Bauabnahme bestanden ✓"; } else { x.classList.add("falsch"); SFX.wrong(); $("bauAbErg").textContent = "Nicht ganz – die richtige Antwort ist grün."; }
  });
}
