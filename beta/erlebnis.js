/* Erlebnis (10.144): alles, was sich beim Spielen gut anfühlen soll – Ergebnis-Bühne, laufende Zahlen, fliegende Belohnungen,
   Serien-Meilensteine, Seitenwechsel. Regeln dazu (geprüft mit pruefung/erlebnis.mjs):
   – Knöpfe sind sofort bedienbar, keine Animation muss abgewartet werden.   – Es steht immer der echte Endwert im Dokument, die Zahl läuft nur zur Schau.
   – Nur transform/opacity bewegen, alles endet von selbst.   – „Weniger Bewegung“ (prefers-reduced-motion): alles steht sofort da. */

/* Zahl eines Elements hochzählen. Der Rest des Inhalts (Münze, „XP“) bleibt stehen. */
function zahlLaufen(el, ms = 700, warte = 0, ton = false) {
  if (reduced || !el) return;
  const t = [...el.childNodes].find(k => k.nodeType === 3 && /\d/.test(k.data)); if (!t) return;
  const ziel = t.data, m = ziel.match(/^(\D*)(\d[\d.]*)([\s\S]*)$/); if (!m) return;
  const bis = +m[2].replace(/\./g, ""); if (bis < 2) return;
  const ab = performance.now() + warte; let stufe = -1;
  el.style.minWidth = el.getBoundingClientRect().width + "px"; t.data = m[1] + 0 + m[3];
  const lauf = jetzt => {
    if (!el.isConnected) return;
    const p = Math.max(0, Math.min(1, (jetzt - ab) / ms)); if (p >= 1) { t.data = ziel; el.style.minWidth = ""; return; }
    t.data = m[1] + Math.round(bis * (1 - Math.pow(1 - p, 3))).toLocaleString("de-DE") + m[3];
    if (ton && p > 0) { const s = Math.floor(p * 8); if (s !== stufe) { stufe = s; SFX.zaehl(s); } }
    requestAnimationFrame(lauf);
  };
  requestAnimationFrame(lauf);
}

/* ---------- Ergebnis-Bühne für Blitz, Ketten, Themen-Ketten und Lückenquiz ----------
   o: {label, wert, von (Höchstwert), einheit [eins, viele], alt (bisheriger Rekord), rek, voll, text, xp, tal, extra, knoepfe, ziel} */
const lohnPillen = (xp, tal, manna) => `<div class="rewards">${xp ? `<span class="pill lohn" data-lohn="xp">${svg("star")}<b>+${xp}</b> XP</span>` : ""}${tal ? `<span class="pill lohn" data-lohn="tal">${TAL_MUENZE}<b>+${tal}</b> ${tal === 1 ? "Talent" : "Talente"}</span>` : ""}${manna > 0 ? `<span class="pill lohn"><b>+${manna}</b> Manna</span>` : ""}</div>`;
function ergZiel(o) {
  if (o.ziel) return o.ziel;
  const [eins, viele] = o.einheit, w = n => `${n} ${n === 1 ? eins : viele}`;
  if (o.voll) return "Komplett geschafft – mehr geht nicht!";
  if (o.rek) return o.alt ? `+${w(o.wert - o.alt)} mehr als dein alter Rekord (${o.alt})` : "Dein erster Rekord – beim nächsten Mal knackst du ihn!";
  if (o.wert === o.alt && o.alt) return `Rekord eingestellt! Noch ${w(1)} mehr, dann ist es ein neuer.`;
  return o.alt ? `Noch ${w(o.alt - o.wert + 1)} bis zum neuen Rekord (bisher ${o.alt})` : "Schon die nächste richtige Antwort ist dein erster Rekord.";
}
function ergTitel(o) {
  if (o.titel) return o.titel;
  if (o.voll) return "Großartig!"; if (o.rek) return "Neuer Rekord!";
  const q = o.alt ? o.wert / o.alt : 0;
  return q >= .8 ? "Ganz nah dran!" : q >= .4 ? "Stark gespielt!" : o.wert ? "Guter Anfang!" : "Gleich nochmal!";
}
function ergebnisBuehne(o) {
  const teil = Math.max(.03, Math.min(1, o.wert / Math.max(1, o.von || Math.max(o.alt, o.wert)))), feier = o.rek || o.voll;
  return `<div class="card result stack erg${feier ? " feier" : ""}">
    <div class="label">${o.label}</div>
    <div class="erg-med"><i class="erg-strahl" aria-hidden="true"></i>
      <svg viewBox="0 0 120 120" aria-hidden="true"><circle class="erg-rb" cx="60" cy="60" r="52"/><circle class="erg-rf" cx="60" cy="60" r="52" pathLength="100" style="--teil:${(teil * 100).toFixed(1)}"/></svg>
      <div class="erg-zahl"><b class="big">${o.wert}</b><small>${o.von ? "von " + o.von : o.einheit[1]}</small></div>
      ${feier ? `<span class="erg-krone" aria-hidden="true">${svg("crown")}</span>` : ""}</div>
    <h2 class="erg-titel">${ergTitel(o)}</h2>
    ${o.text ? `<div class="muted">${o.text}</div>` : ""}
    <div class="erg-ziel">${svg("target")}<span>${ergZiel(o)}</span></div>
    ${lohnPillen(o.xp, o.tal)}${o.nach || ""}</div>`;
}
/* Nach dem Zeichnen: Zahl läuft, dann Klang und Funken passend zum Ergebnis */
function ergebnisFeiern(o) {
  const med = screen.querySelector(".erg-med"); if (!med) return;
  const feier = o.rek || o.voll, ms = reduced || o.wert < 2 ? 0 : 650;
  zahlLaufen(med.querySelector(".big"), ms, 120, true);
  screen.querySelectorAll(".erg .lohn b").forEach((b, k) => zahlLaufen(b, 500, 250 + k * 120));
  timers.push(setTimeout(() => {
    if (!med.isConnected) return;
    if (o.voll) SFX.level(); else if (o.rek) SFX.rekord(); else if (o.wert) SFX.win(); else SFX.remis();
    if (feier) { const [x, y] = centerOf(med); lichtRing(x, y, "#ffe39a", 150); burst(x, y, 40, { speed: 7, up: 4 }); rain(o.voll ? 140 : 80); vibrate([20, 30, 20, 30, 60]); }
  }, ms ? ms + 160 : 60));
}
/* Übrige Ergebnisseiten (Vers, Duell, Biblionär): Werte laufen hoch */
function werteLaufen(wurzel) { (wurzel || screen).querySelectorAll(".vle-werte b,.bib-gross b,.modal .lohn b").forEach((b, k) => zahlLaufen(b, 600, 150 + k * 120)); }

/* ---------- Belohnungen fliegen nach oben in die Leiste ---------- */
let flugBis = 0; /* so lange wartet die Zahl oben in der Leiste */
function lohnFlug(art, n) {
  if (reduced || document.visibilityState !== "visible" || n <= 0) return false;
  const von = [...document.querySelectorAll(art === "tal" ? '[data-lohn="tal"]' : '[data-lohn="xp"]')].pop(), zu = $(art === "tal" ? "hTalBtn" : "hRing"); if (!von || !zu || !von.animate) return false;
  const [x, y] = centerOf(von), [zx, zy] = centerOf(zu); if (y < 0 || y > innerHeight || zy < 0) return false;
  const warte = art === "tal" ? 500 : 250, zahl = Math.min(5, Math.max(2, Math.ceil(n / 4)));
  for (let k = 0; k < zahl; k++) {
    const e = document.createElement("i"); e.className = "lohn-flug " + art; e.setAttribute("aria-hidden", "true"); e.innerHTML = art === "tal" ? TAL_MUENZE : svg("star"); document.body.appendChild(e);
    const dx = (k - (zahl - 1) / 2) * 26, an = e.animate([
      { transform: `translate(${x}px,${y}px) scale(.3)`, opacity: 0, easing: "ease-out" },
      { transform: `translate(${x + dx}px,${y - 34}px) scale(1.15)`, opacity: 1, offset: .32, easing: "cubic-bezier(.5,0,.8,.5)" },
      { transform: `translate(${zx}px,${zy}px) scale(.55)`, opacity: 1 }], { duration: 760, delay: warte + k * 70, fill: "backwards" });
    an.onfinish = () => { e.remove(); if (art === "tal") SFX.landen(k); if (k === 0 || k === zahl - 1) zu.animate([{ transform: "scale(1)" }, { transform: "scale(1.14)" }, { transform: "scale(1)" }], 220); };
    an.oncancel = () => e.remove();
  }
  flugBis = Math.max(flugBis, performance.now() + warte + 760);
  return true;
}
/* Talente in der Leiste zählen hoch, statt zu springen (beim Ausgeben sofort) */
let hudTalAlt = null, hudTalNr = 0;
function hudTalente() {
  const el = $("hTal"), neu = +S.tal || 0, alt = hudTalAlt; el.textContent = hudZahl(neu);
  if (alt === neu) { if (hudTalNr < 0) hudTalNr = 0; return; }
  hudTalAlt = neu; const nr = ++hudTalNr;
  if (alt == null || neu < alt || reduced || document.visibilityState !== "visible") return;
  setTimeout(() => { /* gleich nach dem Aufruf, damit ein Flug (addTal) schon bekannt ist */
    const ab = Math.max(performance.now(), flugBis);
    const lauf = t => { if (nr !== hudTalNr) return; const p = Math.max(0, Math.min(1, (t - ab) / 500)); el.textContent = hudZahl(Math.round(alt + (neu - alt) * p)); if (p < 1) requestAnimationFrame(lauf); };
    requestAnimationFrame(lauf);
  }, 0);
}

/* ---------- Serien: bei 5, 10, 15, 20, 30 … richtigen Antworten in Folge ----------
   Nur Freude und Klang – keine zusätzlichen XP (Entscheidung 9.75). */
const SERIE_WORT = { 5: "Super!", 10: "Klasse!", 15: "Stark!", 20: "Wahnsinn!", 30: "Unglaublich!" };
function serieFeiern(n) {
  if (!(n === 5 || n === 15 || (n >= 10 && n % 10 === 0))) return;
  SFX.serie(n); document.querySelectorAll(".serie-banner").forEach(x => x.remove());
  const b = document.createElement("div"); b.className = "serie-banner"; b.setAttribute("role", "status"); b.innerHTML = `${svg("fire")}<b>${n} in Folge</b><span>${SERIE_WORT[n] || "Unglaublich!"}</span>`;
  document.body.appendChild(b); setTimeout(() => b.remove(), 1300);
  burst(innerWidth / 2, 110, 14 + Math.min(n, 30), { speed: 5, up: 1 });
}
/* Richtige Antwort: überall dieselbe Rückmeldung – Klang, Lichtring, Funken, kleines Zittern */
function richtigGefuehl(el, folge, text) {
  SFX.right(folge); vibrate(10); if (!el) return;
  const [x, y] = centerOf(el); lichtRing(x, y, "#46d39a", 60); burst(x, y, 12, { speed: 4 }); if (text) floatText(text, x, y);
  serieFeiern(folge);
}

/* ---------- Seitenwechsel: Inhalt gleitet kurz ein (nur beim Wechseln, nie beim Auffrischen) ---------- */
function seiteRein() {
  if (reduced || !screen.animate) return;
  [...screen.children].slice(0, 5).forEach((e, k) => { if (e.id === "rme" || e.querySelector("#rme")) return;
    e.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 200, delay: k * 25, easing: "cubic-bezier(.2,.8,.3,1)", fill: "backwards" }); });
}
/* Farbe des Bereichs bzw. der Spielart für die Spielfelder (--sp) */
function spielFarbe(f) { document.body.style.setProperty("--sp", f || "#f2c14e"); }

/* ---------- Jeder Knopf klingt ---------- Hat ein Knopf keinen eigenen Klang, kommt der leise Tipp-Ton. */
(() => {
  let ab = 0;
  addEventListener("pointerdown", () => { if (!S.mute) KLANG.kontext(); }, { capture: true, passive: true }); /* weckt den Ton, bevor der Tipp zählt – sonst käme der erste zu spät */
  addEventListener("click", () => { ab = performance.now(); }, true);
  addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("button,summary,[role=button],label.schalter"); if (!b || b.closest("[data-play]") || b.id === "muteBtn" || !e.isTrusted) return;
    if (!KLANG.seit(ab)) SFX.tap();
  });
})();
