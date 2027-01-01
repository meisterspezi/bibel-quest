/* Bibelbuch-Quest – 9.93: Testlabor (nur in der Beta)
   Zum Ausprobieren neuer Events und des Sammelalbums ohne Vorteile für Live:
   - Testdatum (sessionStorage „bq-ed-datum“, gilt bis die App geschlossen wird): Editionen, Rückblick und (10.133) Lernvers des Monats nach diesem Datum.
     Mit Testdatum sind Biblionär-Runden der Editionen Vorschau-Runden (keine XP, keine Zähler, keine Ranglisten-Einträge).
   - Sammelalbum der Beta liegt getrennt unter S.smBeta (Live nutzt S.sm2) – Manna, Karten und Krüge hier zählen nur in der Beta,
     Gruppen-Talente werden in der Beta nicht gutgeschrieben, die Goldkarten-Zahl geht nicht in die Rangliste. */
const TL_DATUM_KEY = "bq-ed-datum";
function testDatum() { try { return BETA ? sessionStorage.getItem(TL_DATUM_KEY) || "" : ""; } catch (e) { return ""; } }
function testDatumAktiv() { return !!testDatum(); }
function testDatumSetzen(t) { try { if (t) sessionStorage.setItem(TL_DATUM_KEY, t); else sessionStorage.removeItem(TL_DATUM_KEY); } catch (e) {} tlMarke(); }
function tlMarke() { const b = document.getElementById("betaMarke"); if (b) b.textContent = testDatumAktiv() ? "BETA · " + testDatum().slice(8, 10) + "." + testDatum().slice(5, 7) + "." : "BETA"; }
if (typeof BETA !== "undefined" && BETA) addEventListener("DOMContentLoaded", () => setTimeout(tlMarke, 50));

(function () {
  if (typeof BETA === "undefined" || !BETA) return;
  TAB_VON.testlabor = "";
  const jahr = () => { const d = new Date(); return d.getMonth() >= 9 ? d.getFullYear() : d.getFullYear() - 1; }; /* Advent des laufenden Kirchenjahres */
  const advent1 = j => { const w = new Date(j, 11, 24), so = new Date(j, 11, 24 - w.getDay()); so.setDate(so.getDate() - 21); return so; }; /* 4. Advent = Sonntag am/vor 24.12. */
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  function daten() { const j = jahr(), a = advent1(j), vor = new Date(a); vor.setDate(a.getDate() - 1);
    return [["", "Echtes Datum"], [iso(vor), "Tag vor dem 1. Advent"], [iso(a), "1. Advent – Start Weihnachts-Ausgabe"], [`${j}-12-24`, "Heiligabend"],
      [`${j}-12-27`, "27.12. – Jahresrückblick"], [`${j}-12-28`, "28.12. – letzter Tag Advent"], [`${j}-12-31`, "31.12. – letzter Tag Rückblick und Weihnachts-Ausgabe"], [`${j + 1}-01-01`, "1.1. – Ringe und Weihnachts-Ausgabe weg"], [`${j + 1}-01-07`, "7.1. – auch Weihnachts-Rahmen weg"],
      ["2027-01-12", "Bibelleseplan: Dienstag, Markus 8"], ["2027-01-16", "Bibelleseplan: Wochenende"], ["2027-01-10", "Lernvers Januar 2027 (MITeinander)"], ["2027-05-10", "Lernvers Mai 2027"], ["2027-12-10", "Lernvers Dezember 2027"], ["2027-02-07", "Personenkarten: Tag vor dem Start"], ["2027-03-15", "Personenkarten: Gruppe 3 startet"], ["2027-07-19", "Personenkarten: Gruppe 9 startet"], ["2027-10-25", "Personenkarten: alle 14 Gruppen"]]; } /* 10.133 */
  const ALBUM_STAND = {
    leer: () => Array(66).fill(0),
    anfang: () => Array.from({ length: 66 }, (_, i) => (i * 37 % 66) < 12 ? 1 : 0),
    mitte: () => Array.from({ length: 66 }, (_, i) => { const x = (i * 37 % 66) / 66; return x < .2 ? 0 : x < .7 ? 1 : x < .92 ? 2 : 3; }),
    fastsilber: () => Array.from({ length: 66 }, (_, i) => i === 40 ? 1 : (i * 37 % 66) / 66 < .25 ? 3 : 2),
    fastgold: () => Array.from({ length: 66 }, (_, i) => i === 42 ? 2 : 3),
    gold: () => Array(66).fill(3)
  };
  VIEWS.testlabor = () => {
    const m = smInit(), td = testDatum();
    const knopf = (id, txt, klein) => `<button class="btn${klein ? "" : " tl-k"}" data-tl="${id}">${txt}</button>`;
    screen.innerHTML = `${backBtn("home", "Start")}
      <h1 class="tl-t">Testlabor <small>nur in der Beta</small></h1>
      <p class="tl-hinw">Alles hier dient nur zum Testen. Das <b>Sammelalbum der Beta ist getrennt</b> von deinem echten Spielstand – Manna, Karten und Krüge zählen nicht für Live, Gruppen-Talente werden nicht gutgeschrieben und nichts davon erscheint in der Rangliste.</p>
      <section class="tl-box"><h2>Datum für Events</h2>
        <p class="tl-ist">Jetzt: <b>${td ? datumVon(dayNum(td)).toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "long", year: "numeric" }) : "echtes Datum"}</b></p>
        <div class="tl-liste">${daten().map(([d, t]) => `<button class="tl-z${d === td ? " an" : ""}" data-datum="${d}"><span>${t}</span><small>${d ? datumVon(dayNum(d)).toLocaleDateString("de-DE", { day: "numeric", month: "short" }) : "–"}</small></button>`).join("")}</div>
        <p class="small muted">Gilt, bis du die App schließt. Biblionär-Runden der Weihnachts-Ausgabe sind mit Testdatum Vorschau-Runden: keine XP, keine Talente, kein Ranglisten-Eintrag.</p>
        <div class="tl-reihe">${knopf("adank", "Advents-Ankündigung zeigen", 1)}${knopf("edneu", "Weihnachts-Hinweise neu zeigen", 1)}${knopf("rbneu", "Rückblick-Fenster neu zeigen", 1)}</div>
      </section>
      <section class="tl-box"><h2>Sammelalbum (Beta)</h2>
        <p class="tl-ist">${smGefunden()} / 66 gefunden · ${smGlanz()} in Gold · <b>${smGold()} Manna</b> · Krüge heute ${smHeuteKruege()}/${SM_KRUG_TAG} · Geschenke ${smGeschenke()}</p>
        <div class="tl-reihe">${knopf("m10", "+10 Manna")}${knopf("m50", "+50 Manna")}${knopf("m0", "Manna auf 0")}</div>
        <div class="tl-reihe">${knopf("tag", "Krüge heute auf 0")}${knopf("geschenk", "+1 Silberkrug (Geschenk)")}${knopf("treue", smRegel2() ? "Nächster Krug: Silberkrug (7.)" : "Nächster Krug: sicher Gold")}${knopf("tgold", "+1 Goldkrug (Schatztruhe)")}${knopf("bwpreis", "Preisübergabe Platz 1", 1)}${knopf("bwpreis2", "Platz 2", 1)}${knopf("bwpreis3", "Platz 3", 1)}${knopf("ggold", "+1 Goldkrug (Preis)")}${knopf("gbronze", "+1 Bronzekrug (Preis)")}</div>
        <div class="tl-reihe">${knopf("beutel", "Tauschbeutel füllen")}${knopf("beutel0", "Tauschbeutel leeren")}${knopf("gsack", "Goldsack füllen")}${knopf("gsack0", "Goldsack leeren")}</div>
        <p class="tl-ist" style="margin-top:6px">Album-Stand setzen:</p>
        <div class="tl-reihe">${knopf("a:leer", "Leer", 1)}${knopf("a:anfang", "Anfang", 1)}${knopf("a:mitte", "Mitte", 1)}${knopf("a:fastsilber", "Fast alles Silber", 1)}${knopf("a:fastgold", "1 fehlt bis Gold", 1)}${knopf("a:gold", "Alles Gold", 1)}</div>
        <div class="tl-reihe">${knopf("einf", "Ankündigung + Tour neu", 1)}${knopf("reset", "Beta-Album ganz zurücksetzen", 1)}</div>
        <div class="tl-reihe">${knopf("album", "Sammelalbum öffnen")}${knopf("rb", "Rückblick öffnen")}</div>
      </section>
      <section class="tl-box"><h2>Personenkarten (Beta)</h2>
        <p class="tl-ist">${pkInit().album.filter(x => x).length} / ${PERSONEN.length} gefunden · Goldsack ${saGoldsack()} · Regenbogen-Quiz ${rqStand().lauf ? "läuft" : "frei"}</p>
        <div class="tl-reihe">${knopf("p:auf", "Personen öffnen")}${knopf("p:ank", "Ankündigung neu")}</div>
        <div class="tl-reihe">${knopf("p:gold3", "3 Personen auf Gold")}${knopf("p:sperre", "Laufendes Quiz abbrechen")}${knopf("p:beutel", "Säckchen füllen")}${knopf("p:gsack", "+3 Goldkarten in den Goldsack")}</div>
        <div class="tl-reihe">${knopf("p:mix", "Album gemischt", 1)}${knopf("p:s3", "Alle offenen Gold", 1)}${knopf("p:s4", "Alle offenen Regenbogen", 1)}${knopf("p:null", "Personen ganz zurücksetzen", 1)}</div>
      </section>
      <section class="tl-box"><h2>Bibelleseplan (echter Stand)</h2>
        <p class="tl-ist">${lpZahl()} von ${LP_PLAN.length} Kapiteln gelesen · ${LP_PLAN.filter((_, i) => lpBestanden(i)).length} Quiz bestanden</p>
        <p class="small muted">Löscht alle Haken und bestandenen Quiz, auch in Live und auf deinen anderen Geräten. Manna und XP bleiben.</p>
        <div class="tl-reihe">${knopf("lp0", "Meinen Leseplan zurücksetzen", 1)}</div>
      </section>
      <section class="tl-box"><h2>Version</h2><p class="tl-ist">${typeof VERSION_TEXT !== "undefined" ? VERSION_TEXT : APP_VERSION}</p>${knopf("kanal", "Zur Live-Version wechseln …", 1)}</section>`;
    wireGo();
    screen.querySelectorAll("[data-datum]").forEach(b => b.onclick = () => { SFX.tap(); testDatumSetzen(b.dataset.datum); toast(b.dataset.datum ? "Testdatum gesetzt" : "Echtes Datum"); try { tabbarSetzen(); } catch (e) {} VIEWS.testlabor(); });
    screen.querySelectorAll("[data-tl]").forEach(b => b.onclick = () => {
      SFX.tap(); const a = b.dataset.tl, m = smInit(); let msg = "";
      if (a === "m10" || a === "m50") { m.gv += a === "m10" ? 10 : 50; msg = "Manna gutgeschrieben (nur Beta)"; }
      if (a === "m0") { m.ga = m.gv; msg = "Manna auf 0"; }
      if (a === "tag") { m.kn = 0; msg = "Heute wieder 3 Krüge"; }
      if (a === "bwpreis" || a === "bwpreis2" || a === "bwpreis3") { bibPreisUebergabe(weekKey(), 900000, true, 0, a === "bwpreis" ? 1 : +a.slice(-1)); return; }
      if (a === "ggold") { m.kgg = Math.min(m.kgg, smPreisZahl(1)) - 1; msg = "Goldkrug bereit (nur Beta)"; }
      if (a === "gbronze") { m.kgb = Math.min(m.kgb, smPreisZahl(3)) - 1; msg = "Bronzekrug bereit (nur Beta)"; }
      if (a === "geschenk") { m.kga = Math.min(m.kga, smGeschenkeGesamt()) - 1; msg = "Geschenk-Krug bereit"; }
      if (a === "tgold") { m.tz += SM_TRUHEN_GESCHENK; m.tzg++; msg = "Goldkrug aus Schatztruhe bereit"; }
      if (a === "treue") { m.kz = Math.ceil((m.kz + 1) / SM_TREUE) * SM_TREUE - 1; msg = "Der nächste Krug hat sicher Gold"; }
      if (a === "beutel") { [1, 2].forEach(r => { m.be[r] = smBeutel(r) + m.ba[r] + SM_TAUSCH[r]; }); msg = "Tauschbeutel voll"; }
      if (a === "gsack") { for (let k = 0; k < 12; k++) smGoldsackDazu(Math.floor(Math.random() * 66)); msg = "12 Goldkarten in den Goldsack (nur Beta)"; }
      if (a === "gsack0") { m.gs = {}; msg = "Goldsack leer"; }
      if (a === "beutel0") { [1, 2].forEach(r => { m.ba[r] = m.be[r]; }); msg = "Tauschbeutel leer"; }
      if (a.startsWith("a:")) { m.album = ALBUM_STAND[a.slice(2)](); m.lohn = []; m.offen = null; msg = "Album-Stand gesetzt"; }
      if (a === "einf") { m.ah = 0; m.tour = 0; save(); go("home"); return; }
      if (a === "reset") { delete S[SM_KEY]; smInit(); msg = "Beta-Album zurückgesetzt (mit Startkrug)"; }
      if (a.startsWith("p:")) { /* 10.147 */
        const p = pkInit(), w = a.slice(2), offen = pkOffene();
        if (w === "auf") { go("personen"); return; }
        if (w === "ank") { p.ah = 0; save(); go("home"); return; }
        if (w === "gsack") { for (let k = 0; k < 3; k++) saGoldDazu("p", offen[k]); msg = "3 Goldkarten im Goldsack"; }
        if (w === "gold3") { offen.filter(i => p.album[i] < 3).slice(0, 3).forEach(i => { p.album[i] = 3; }); msg = "3 Personen sind jetzt Gold"; }
        if (w === "sperre") { const q = rqStand(); if (q.lauf) q.e = q.lauf.nr; q.lauf = null; q.t = 0; msg = "Kein Quiz offen, heute wieder frei"; }
        if (w === "beutel") { [1, 2].forEach(r => { p.be[r] += SM_TAUSCH[r]; }); msg = "Säckchen voll"; }
        if (w === "mix") { offen.forEach((i, k) => { p.album[i] = [3, 1, 2, 4, 0, 1, 2][k % 7]; }); msg = "Album gemischt"; }
        if (w === "s3" || w === "s4") { offen.forEach(i => { p.album[i] = +w[1]; }); msg = "Album-Stand gesetzt"; }
        if (w === "null") { delete S[PK_KEY]; m.rq = null; msg = "Personen zurückgesetzt"; }
      }
      if (a === "lp0") { /* 10.287: zweiter Tipp bestätigt, betrifft den echten Stand */
        if (!b.dataset.sicher) { b.dataset.sicher = "1"; b.textContent = "Wirklich? Noch einmal tippen"; return; }
        lpZuruecksetzen(); msg = "Dein Leseplan ist wieder leer";
      }
      if (a === "adank") { if (typeof adAnkFenster === "function") adAnkFenster(); return; }
      if (a === "edneu") { try { localStorage.removeItem(LS + ":edneu"); } catch (e) {} save(); go("home"); return; }
      if (a === "rbneu") { m.rb = {}; save(); go("home"); return; }
      if (a === "album") { go("album"); return; }
      if (a === "rb") { rbSeite = 0; go("rueckblick"); return; }
      if (a === "kanal") { kanalFrage(); return; }
      save(); smHud(0); if (msg) toast(msg); VIEWS.testlabor();
    });
  };
})();
