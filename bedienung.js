/* 10.146 Diese Datei lädt als letzte App-Datei: Passt ihr Stand nicht zu index.html (data-v) und daten.js (APP_VERSION), sind alte und neue Dateien
   gemischt → neu laden (BQ_HEILEN in index.html; eine index.html vor 10.146 kennt das noch nicht, darum hier der einfache Ersatz).
   Version immer mit job/version.sh hochzählen. */
window.BQ_STAND = "10.168";
if (document.documentElement.dataset.v !== window.BQ_STAND && !window.BQ_HEILEN) try {
  const k = "bq-heil" + location.pathname, z = JSON.parse(sessionStorage.getItem(k) || "{}");
  if (navigator.onLine && !(Date.now() - z.t < 6e5)) { sessionStorage.setItem(k, JSON.stringify({ n: 1, t: Date.now() })); location.reload(); }
} catch (e) {}

/* Bedienung (10.143): Zurück-Taste, Escape und Fenster für Vorlesehilfen – gilt für die ganze App, die Ansichten müssen nichts dafür tun.
   Zurück-Taste (Android) und Wischgeste gehen immer genau einen Schritt zurück: Fenster zu → Spiel beenden (mit Rückfrage) → vorige Seite → Start.
   Erst auf der Startseite ohne offenes Fenster beendet ein zweites Zurück die App. */
(() => {
  /* ---------- Fenster: Name, Fokus, Hintergrund sperren ---------- */
  const FENSTER = ".modal, .rv-ov, .bwp, .sb-ov, .sm-ov, .pers-ov, .truhe-fx";
  let vorher = null, nr = 0; const bekannt = new WeakSet();
  document.addEventListener("focusin", e => { if (!e.target.closest(FENSTER)) vorher = e.target; });
  new MutationObserver(() => {
    const offen = [...document.body.children].filter(e => e.matches(FENSTER)), oben = offen[offen.length - 1];
    ["app", "tabbar"].forEach(id => { const e = $(id); if (e && e.inert !== !!oben) e.inert = !!oben; if (e) e.classList.toggle("ruht", offen.some(o => o.matches(".sb-ov"))); }); /* 10.163: deckt das Duell-Ergebnis alles zu, ruhen die Animationen dahinter */
    if (!oben) { if (vorher && vorher.isConnected && document.activeElement === document.body) vorher.focus({ preventScroll: true }); vorher = null; return; }
    if (bekannt.has(oben)) return; bekannt.add(oben);
    const d = oben.matches("[role=dialog]") ? oben : oben.querySelector("[role=dialog]") || oben, h = d.querySelector("h1, h2, h3, .label");
    if (!d.hasAttribute("aria-label") && !d.hasAttribute("aria-labelledby")) { if (h) { h.id = h.id || "fensterName" + ++nr; d.setAttribute("aria-labelledby", h.id); } else d.setAttribute("aria-label", "Hinweis"); }
    if (!d.contains(document.activeElement)) { d.tabIndex = -1; d.focus({ preventScroll: true }); }
  }).observe(document.body, { childList: true });

  /* ---------- Ein Schritt zurück ---------- */
  const sichtbar = e => !!e && !e.hidden && !e.disabled && e.getClientRects().length > 0;
  const druecken = (wurzel, wahl) => { const b = [...wurzel.querySelectorAll(wahl)].find(sichtbar); if (b) b.click(); };
  /* Nur Knöpfe, die nichts auslösen. Eine Frage ohne solchen Knopf (z. B. „Spielt noch …?“) bleibt stehen. */
  const HARMLOS = ["", "nein", "bleib", "weiter", "zu", "x"], HARMLOS_TEXT = /^(Abbrechen|Schließen|Später|Nein|Behalten)\b/;
  function modalZu(m) {
    const kn = [...m.querySelectorAll("button")].filter(sichtbar);
    const b = kn.find(k => HARMLOS_TEXT.test(k.textContent.trim())) || kn.find(k => k.dataset.close !== undefined && HARMLOS.includes(k.dataset.close))
      || (kn.length === 1 && !m.querySelector("input, textarea, select") && !m.classList.contains("frage") ? kn[0] : null);
    if (b) b.click(); else if (m.dataset.frei) m.click();
  }
  const SCHLIESSEN = [[".modal", modalZu], [".rv-ov", e => druecken(e, ".rv-skip, [data-rv-zu]")], [".bwp", e => druecken(e, "[data-bwp=zu]")], [".rbv-ov", e => druecken(e, "[data-a=zu]")],
    [".sb-ov", e => druecken(e, "#sbWeiter")], [".truhe-fx", e => druecken(e, ".tf-ok")], [".sm-ov", e => druecken(e, "[data-k=fertig], [data-k=ok]")], [".pers-ov", e => druecken(e, "[data-k=zu]")], [".sm-tour", e => druecken(e, "[data-t=weg]")],
    [".sm-flug", () => {}], [".rb-pop", e => e.remove()]];
  function fensterZu() {
    for (const e of [...document.body.children].reverse()) { const s = SCHLIESSEN.find(([w]) => e.matches(w)); if (s) { s[1](e); return true; } }
    const p = document.querySelector(".rb-pop"); if (p) { p.remove(); return true; }
    return false;
  }
  function spielBeenden() {
    if ($("cdB")) return; /* Countdown läuft: kurz abwarten */
    const x = $("bibX") || $("duX") || $("vlX"); if (x) { x.click(); return; } /* fragen selbst nach */
    const stopp = $("bstop"), ab = stopp || [...screen.querySelectorAll(".topline .btn[data-go]")].find(sichtbar);
    if (!ab) { druecken(screen, "#duFertig, #vlFertig, .back, .btn.ghost[data-go]"); return; } /* Ergebnis steht schon da */
    modal(`<div class="label">Spiel beenden?</div><h2>Runde beenden</h2><p class="muted">${stopp ? "Deine bisherigen Antworten zählen." : "Diese Runde wird dann nicht gewertet."}</p>
      <button class="btn primary" data-close="weiter">Weiterspielen</button><button class="btn ghost" data-close="ende">Beenden</button>`, a => { if (a === "ende" && ab.isConnected) ab.click(); });
  }
  const amStart = () => (current === "home" || current === "name") && !document.querySelector(SCHLIESSEN.map(x => x[0]).join(", "));
  /* true = es gab etwas zu tun; false = Startseite, die App darf zu */
  function schrittZurueck() {
    if (fensterZu()) return true;
    if (document.body.classList.contains("spiel-laeuft")) { spielBeenden(); return true; }
    if (current === "home" || current === "name") return false;
    const b = [...screen.querySelectorAll(".back")].find(sichtbar); if (b) b.click(); else go("home");
    return true;
  }
  addEventListener("keydown", e => { if (e.key === "Escape" && !e.defaultPrevented && fensterZu()) e.preventDefault(); });

  /* ---------- Verlauf: Jeder Tipp legt höchstens einen Eintrag an (Browser überspringen Einträge, die ohne Tipp entstanden sind) ---------- */
  const MAX = 6, stand = () => (history.state && history.state.bqTiefe) | 0;
  let tiefe = stand(), eigen = false;
  try { history.scrollRestoration = "manual"; } catch (e) {}
  addEventListener("click", e => { if (!e.isTrusted || tiefe >= MAX) return; try { history.pushState({ bqTiefe: tiefe + 1 }, ""); tiefe++; } catch (x) {} }, true);
  addEventListener("popstate", () => {
    const alt = tiefe; tiefe = stand();
    if (eigen) { eigen = false; return; }
    if (tiefe >= alt) return; /* Vorwärts */
    if (schrittZurueck()) { /* Vorrat leer, aber noch nicht am Start: nachlegen (der nächste Tipp macht den Eintrag für alle Browser gültig) */
      if (!tiefe && !amStart()) try { history.pushState({ bqTiefe: 1 }, ""); tiefe = 1; } catch (x) {}
      return;
    }
    if (tiefe > 0) { eigen = true; history.go(-tiefe); }
    document.querySelectorAll(".toast").forEach(t => t.remove()); /* sofort zeigen, nicht hinter anderen Hinweisen anstellen */
    const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.innerHTML = `${svg("back")}<div><b>Nochmal Zurück beendet die App</b></div>`;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
  });
})();

/* 10.163: Alle Dateien sind da – den Namen in der Kopfzeile jetzt einmal einpassen (während des Ladens übersprungen, siehe hudNameAnpassen) */
try { hudNameAnpassen(); } catch (e) {}
