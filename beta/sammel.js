/* Bibelbuch-Quest – 9.84–9.92: Sammelalbum (Manna – früher „Goldstaub“/„Öl“ –, goldener Krug, Tauschbeutel) und Jahresrückblick.
   Lädt nach spiel.js. Alles liegt im Spielstand unter S[SM_KEY] – Live „sm2“, Beta „smBeta“ (9.93: getrennt, die Beta bringt in Live keine Vorteile):
   sm = { album:[66 Stufen 0–4], gv/ga: Goldstaub verdient/ausgegeben, gt/gn: Tag + heute verdient,
          be/ba: Tauschbeutel erhalten/ausgegeben je Stufe {1,2,3}, kz: Krüge insgesamt (Treue-Siegel), kt/kn: Tag + heute geöffnet,
          gs: Goldsack – doppelte Goldkarten je Buch { Buch-Nr.: Anzahl },
          kga: Geschenk-Krüge benutzt (9.85: Geschenke = 1 Startkrug + je 7 Schatztruhen einer), tz: Schatztruhen insgesamt (ab 9.85), lohn: erhaltene Gruppen-Belohnungen,
          ah: Ankündigung gesehen, tour: Album-Tour gesehen,
          rb: Rückblick {f: Fenster gesehen (Jahr), g: geteilt (Jahr), n: Name zeigen}, offen: Krug-Ergebnis, das noch aufgedeckt werden muss } */

/* ---------- Karten-Inhalte (Entwurf 17.11.2026 – von Michael zu prüfen) ----------
   k: Kapitel · v: Verfasser (überliefert) · t: Kernaussage in eigenen Worten · s: Schlüsselstelle · z: worum es dort geht (eigene Worte, kein Zitat) */
const ALBUM_TEXT = [
  { k: 50, v: "Mose", t: "Gott erschafft die Welt und beginnt mit Abraham die Geschichte seines Volkes.", s: "1. Mose 1,1", z: "Gott schafft Himmel und Erde." },
  { k: 40, v: "Mose", t: "Gott befreit Israel aus Ägypten und schließt am Sinai seinen Bund.", s: "2. Mose 20", z: "Die Zehn Gebote." },
  { k: 27, v: "Mose", t: "Gott zeigt, wie sein Volk heilig leben und ihm Opfer bringen soll.", s: "3. Mose 19,18", z: "Liebe deinen Nächsten wie dich selbst." },
  { k: 36, v: "Mose", t: "Israel wandert vierzig Jahre durch die Wüste und erlebt Gottes Treue.", s: "4. Mose 6,24-26", z: "Der Segen, mit dem Aaron das Volk segnet." },
  { k: 34, v: "Mose", t: "Mose erinnert Israel vor dem Einzug ins Land an Gottes Gebote.", s: "5. Mose 6,4-5", z: "Gott von ganzem Herzen lieben." },
  { k: 24, v: "Josua (überliefert)", t: "Israel zieht unter Josua in das verheißene Land ein.", s: "Josua 1,9", z: "Sei stark und mutig – Gott ist mit dir." },
  { k: 21, v: "unbekannt (überliefert: Samuel)", t: "Israel wendet sich immer wieder von Gott ab, und Gott rettet durch Richter.", s: "Richter 21,25", z: "Es gab keinen König, jeder tat, was er für richtig hielt." },
  { k: 4, v: "unbekannt (überliefert: Samuel)", t: "Die Moabiterin Ruth bleibt treu bei Noomi und wird die Urgroßmutter Davids.", s: "Ruth 1,16", z: "Ruth will mit Noomi gehen und ihren Gott annehmen." },
  { k: 31, v: "unbekannt (überliefert: Samuel u. a.)", t: "Samuel, König Saul und der junge David – Gott sucht sich seinen König aus.", s: "1. Samuel 16,7", z: "Der Mensch sieht auf das Äußere, Gott sieht das Herz an." },
  { k: 24, v: "unbekannt (überliefert: Nathan, Gad)", t: "David wird König, und Gott verheißt ihm ein ewiges Königtum.", s: "2. Samuel 7,16", z: "Davids Königtum soll für immer bestehen." },
  { k: 22, v: "unbekannt (überliefert: Jeremia)", t: "Salomo baut den Tempel, danach zerfällt das Reich; Elia tritt auf.", s: "1. Könige 18", z: "Elia und die Propheten Baals auf dem Karmel." },
  { k: 25, v: "unbekannt (überliefert: Jeremia)", t: "Die Könige Israels und Judas bis zur Wegführung nach Babylon.", s: "2. Könige 2,11", z: "Elia wird im Sturm in den Himmel aufgenommen." },
  { k: 29, v: "unbekannt (überliefert: Esra)", t: "Die Geschichte von Adam bis David, mit Blick auf Tempel und Gottesdienst.", s: "1. Chronik 16,34", z: "Dankt dem Herrn, denn er ist gut." },
  { k: 36, v: "unbekannt (überliefert: Esra)", t: "Von Salomo bis zum Ende Judas – Gott ruft immer wieder zur Umkehr.", s: "2. Chronik 7,14", z: "Wenn Gottes Volk sich demütigt und betet, will er hören und heilen." },
  { k: 10, v: "Esra", t: "Juden kehren aus Babylon zurück und bauen den Tempel wieder auf.", s: "Esra 7,10", z: "Esra will Gottes Gesetz erforschen, tun und lehren." },
  { k: 13, v: "Nehemia", t: "Nehemia baut die Mauern Jerusalems wieder auf.", s: "Nehemia 8,10", z: "Die Freude am Herrn ist eure Stärke." },
  { k: 10, v: "unbekannt", t: "Gott bewahrt sein Volk in Persien durch Königin Esther.", s: "Esther 4,14", z: "Vielleicht bist du gerade für diese Zeit Königin geworden." },
  { k: 42, v: "unbekannt", t: "Ein gerechter Mann verliert alles, ringt mit Gott und begegnet ihm.", s: "Hiob 19,25", z: "Ich weiß, dass mein Erlöser lebt." },
  { k: 150, v: "David und andere", t: "Lieder und Gebete Israels – Lob, Klage, Dank und Vertrauen.", s: "Psalm 23", z: "Der Herr ist mein Hirte." },
  { k: 31, v: "Salomo und andere", t: "Weisheit für das tägliche Leben.", s: "Sprüche 1,7", z: "Die Furcht des Herrn ist der Anfang der Erkenntnis." },
  { k: 12, v: "überliefert: Salomo", t: "Ohne Gott ist alles vergänglich – das Leben ist Gottes Gabe.", s: "Prediger 3,1", z: "Alles hat seine Zeit." },
  { k: 8, v: "überliefert: Salomo", t: "Ein Lied über die Liebe zwischen Braut und Bräutigam.", s: "Hohelied 8,6", z: "Die Liebe ist stark wie der Tod." },
  { k: 66, v: "Jesaja", t: "Gericht und Trost – Jesaja kündigt den kommenden Retter an.", s: "Jesaja 53,5", z: "Der Gottesknecht wird für unsere Schuld verwundet." },
  { k: 52, v: "Jeremia", t: "Jeremia warnt Juda vor dem Gericht und verheißt einen neuen Bund.", s: "Jeremia 29,11", z: "Gott hat Gedanken des Friedens und gibt Hoffnung." },
  { k: 5, v: "überliefert: Jeremia", t: "Trauer über das zerstörte Jerusalem – und Hoffnung auf Gottes Treue.", s: "Klagelieder 3,22-23", z: "Gottes Güte ist jeden Morgen neu." },
  { k: 48, v: "Hesekiel", t: "Hesekiel sieht im Exil Gottes Herrlichkeit und verkündet einen Neuanfang.", s: "Hesekiel 36,26", z: "Gott schenkt ein neues Herz und einen neuen Geist." },
  { k: 12, v: "Daniel", t: "Daniel bleibt in Babylon Gott treu und sieht Gottes Reich kommen.", s: "Daniel 6", z: "Daniel in der Löwengrube." },
  { k: 14, v: "Hosea", t: "Gott liebt sein untreues Volk trotz allem.", s: "Hosea 6,6", z: "Gott wünscht Liebe statt Opfer." },
  { k: 4, v: "Joel", t: "Der Tag des Herrn kommt – und Gott gießt seinen Geist aus.", s: "Joel 3,1", z: "Gott gießt seinen Geist über alle Menschen aus." },
  { k: 9, v: "Amos", t: "Gott fordert Gerechtigkeit, besonders für die Armen.", s: "Amos 5,24", z: "Das Recht soll fließen wie Wasser." },
  { k: 1, v: "Obadja", t: "Gericht über Edom, das sich über Israels Not freute.", s: "Obadja 1,15", z: "Wie du getan hast, so wird dir geschehen." },
  { k: 4, v: "überliefert: Jona", t: "Gottes Erbarmen gilt auch der feindlichen Stadt Ninive.", s: "Jona 2,1", z: "Ein großer Fisch verschluckt Jona." },
  { k: 7, v: "Micha", t: "Micha kündigt Gericht an und den Retter aus Bethlehem.", s: "Micha 6,8", z: "Recht tun, Güte lieben und demütig mit Gott gehen." },
  { k: 3, v: "Nahum", t: "Gericht über Ninive – Gott ist eine Zuflucht für alle, die ihm vertrauen.", s: "Nahum 1,7", z: "Der Herr ist gütig, eine Zuflucht in der Not." },
  { k: 3, v: "Habakuk", t: "Habakuk fragt Gott nach dem Warum und lernt, ihm zu vertrauen.", s: "Habakuk 2,4", z: "Der Gerechte wird durch seinen Glauben leben." },
  { k: 3, v: "Zephanja", t: "Der Tag des Herrn kommt – Gott freut sich über sein gerettetes Volk.", s: "Zephanja 3,17", z: "Gott freut sich über dich mit Jubel." },
  { k: 2, v: "Haggai", t: "Haggai ruft das Volk auf, den Tempel fertig zu bauen.", s: "Haggai 1,8", z: "Holt Holz und baut das Haus Gottes." },
  { k: 14, v: "Sacharja", t: "Visionen von Gottes Zukunft und dem kommenden König.", s: "Sacharja 9,9", z: "Dein König kommt zu dir, sanftmütig auf einem Esel." },
  { k: 3, v: "Maleachi", t: "Die letzte Mahnung des Alten Testaments und die Ankündigung des Boten.", s: "Maleachi 3,1", z: "Gott sendet seinen Boten, der den Weg bereitet." },
  { k: 28, v: "Matthäus", t: "Jesus ist der verheißene König und Messias.", s: "Matthäus 28,19-20", z: "Jesus sendet seine Jünger zu allen Völkern." },
  { k: 16, v: "Markus", t: "Jesus ist der Sohn Gottes, der gekommen ist, um zu dienen.", s: "Markus 10,45", z: "Jesus kam, um zu dienen und sein Leben zu geben." },
  { k: 24, v: "Lukas", t: "Jesus ist der Retter aller Menschen.", s: "Lukas 19,10", z: "Jesus sucht und rettet, was verloren ist." },
  { k: 21, v: "Johannes", t: "Jesus ist der Sohn Gottes – wer an ihn glaubt, hat das Leben.", s: "Johannes 3,16", z: "So sehr hat Gott die Welt geliebt." },
  { k: 28, v: "Lukas", t: "Das Evangelium breitet sich von Jerusalem bis nach Rom aus.", s: "Apostelgeschichte 1,8", z: "Ihr werdet meine Zeugen sein." },
  { k: 16, v: "Paulus", t: "Gerecht vor Gott wird man allein durch den Glauben an Jesus.", s: "Römer 1,16", z: "Das Evangelium ist eine Kraft Gottes zur Rettung." },
  { k: 16, v: "Paulus", t: "Paulus hilft einer Gemeinde mit vielen Problemen – der größte Weg ist die Liebe.", s: "1. Korinther 13", z: "Das Hohelied der Liebe." },
  { k: 13, v: "Paulus", t: "Gottes Kraft zeigt sich gerade in Schwachheit.", s: "2. Korinther 12,9", z: "Meine Gnade genügt dir." },
  { k: 6, v: "Paulus", t: "In Christus sind wir frei – nicht durch das Gesetz gerecht.", s: "Galater 5,22-23", z: "Die Frucht des Geistes." },
  { k: 6, v: "Paulus", t: "Aus Gnade gerettet – die Gemeinde ist der Leib Christi.", s: "Epheser 2,8-9", z: "Aus Gnade seid ihr gerettet durch den Glauben." },
  { k: 4, v: "Paulus", t: "Freude in Christus, auch im Gefängnis.", s: "Philipper 4,4", z: "Freut euch im Herrn allezeit." },
  { k: 4, v: "Paulus", t: "Christus steht über allem – in ihm haben wir alles.", s: "Kolosser 3,17", z: "Tut alles im Namen des Herrn Jesus." },
  { k: 5, v: "Paulus", t: "Hoffnung auf die Wiederkunft Jesu und ein Leben, das Gott gefällt.", s: "1. Thessalonicher 5,16-18", z: "Freut euch, betet und seid dankbar." },
  { k: 3, v: "Paulus", t: "Standhaft bleiben, bis Jesus wiederkommt.", s: "2. Thessalonicher 3,3", z: "Der Herr ist treu und bewahrt euch." },
  { k: 6, v: "Paulus", t: "Anweisungen an Timotheus für das Leben in der Gemeinde.", s: "1. Timotheus 4,12", z: "Niemand soll dich wegen deiner Jugend geringachten." },
  { k: 4, v: "Paulus", t: "Paulus' letzter Brief: Bleib treu beim Wort Gottes.", s: "2. Timotheus 3,16", z: "Die ganze Schrift ist von Gott eingegeben." },
  { k: 3, v: "Paulus", t: "Gesunde Lehre und gute Werke für die Gemeinden auf Kreta.", s: "Titus 2,11", z: "Gottes rettende Gnade ist erschienen." },
  { k: 1, v: "Paulus", t: "Paulus bittet Philemon, seinen entlaufenen Sklaven Onesimus als Bruder aufzunehmen.", s: "Philemon 1,16", z: "Nicht mehr als Sklaven, sondern als geliebten Bruder." },
  { k: 13, v: "unbekannt", t: "Jesus ist größer als alles im Alten Bund – haltet fest am Glauben.", s: "Hebräer 11,1", z: "Was Glaube ist." },
  { k: 5, v: "Jakobus", t: "Echter Glaube zeigt sich in Taten.", s: "Jakobus 2,17", z: "Glaube ohne Taten ist tot." },
  { k: 5, v: "Petrus", t: "Hoffnung und Halt für Christen, die leiden.", s: "1. Petrus 5,7", z: "Werft alle eure Sorgen auf Gott." },
  { k: 3, v: "Petrus", t: "Wachsam bleiben gegen Irrlehre und auf Jesu Wiederkunft warten.", s: "2. Petrus 3,9", z: "Gott ist geduldig und will, dass alle umkehren." },
  { k: 5, v: "Johannes", t: "Gott ist Liebe – wer ihn kennt, liebt auch seine Geschwister.", s: "1. Johannes 4,8", z: "Gott ist Liebe." },
  { k: 1, v: "Johannes", t: "In der Wahrheit und in der Liebe bleiben.", s: "2. Johannes 1,6", z: "Liebe heißt, nach Gottes Geboten zu leben." },
  { k: 1, v: "Johannes", t: "Lob für Gastfreundschaft gegenüber den Mitarbeitern im Evangelium.", s: "3. Johannes 1,4", z: "Die größte Freude: Kinder, die in der Wahrheit leben." },
  { k: 1, v: "Judas", t: "Kämpft für den Glauben, der den Christen ein für alle Mal anvertraut ist.", s: "Judas 1,3", z: "Für den Glauben kämpfen." },
  { k: 22, v: "Johannes", t: "Jesus siegt – Gott macht am Ende alles neu.", s: "Offenbarung 21,4", z: "Gott wischt alle Tränen ab." }
];

/* ---------- 10.0: Zeitschalter für den Live-Start ----------
   Das Sammelalbum erscheint in Live erst ab Mittwoch, 18.11.2026, 08:00 Uhr (deutsche Zeit = 07:00 UTC).
   Vorher: kein Manna, keine Anzeige, keine Ankündigung. In der Beta und auf localhost immer frei. */
const SM_START = Date.UTC(2026, 10, 18, 7, 0, 0);
const smFrei = () => (typeof BETA !== "undefined" && BETA) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || Date.now() >= SM_START;
/* ---------- Regeln ---------- */
const SM_KEY = typeof BETA !== "undefined" && BETA ? "smBeta" : "sm2"; /* 9.93: Beta-Album getrennt vom echten Album */
const SM_KRUG_PREIS = 10, SM_KRUG_KARTEN = 4, SM_KRUG_TAG = 3, SM_TREUE = 7, SM_MAX = 3; /* 9.92: nur Bronze/Silber/Gold, 4 Karten, jeder 7. Krug sicher Gold */
const SM_BEUTEL_MAX = 99; /* 10.34: ein Säckchen zeigt bis 99 Karten (gezählt wird ohne Grenze – es geht nie eine Karte verloren) */
const smSackZahl = n => n > SM_BEUTEL_MAX ? SM_BEUTEL_MAX + "+" : String(n);
const smSackText = (n, N) => n >= N ? smSackZahl(n) : n + "/" + N; /* unter der Tauschgrenze „2/4“, darüber die echte Zahl */
/* Goldsack: doppelte Goldkarten. SM_WEITER: Auch mit 66 × Gold gibt es weiter Krüge – neues Gold und 4 übrige Silberkarten landen im Goldsack */
const SM_WEITER = true;
const smVoll = () => smInit().album.every(s => s >= SM_MAX);
const smGoldsack = () => { const m = smInit(), z = o => Object.values(o).reduce((a, b) => a + b, 0); return Math.max(0, z(m.gs) - z(m.gx)); }; /* 10.153: gs bekommen, gx fürs Regenbogen-Quiz ausgegeben */
function smGoldsackDazu(i) { const m = smInit(); m.gs[i] = (m.gs[i] | 0) + 1; }
const SM_TAUSCH = { 1: 4, 2: 4 };                             /* 4 Bronze → Silber, 4 Silber → Gold */
const SM_W = { 1: 0.75, 2: 0.20, 3: 0.05 };         /* Seltenheit je Karte */
/* 10.14: drei Krug-Arten – normaler Krug Bronze, Geschenk-Krug Silber (doppelte Silber-Chance), Treue-Krug (jeder 7.) Gold (doppelte Gold-Chance + 1 Gold sicher) */
const SM_W_GESCHENK = { 1: 0.55, 2: 0.40, 3: 0.05 };
const SM_W_TREUE = { 1: 0.70, 2: 0.20, 3: 0.10 };
const SM_W_BEIDE = { 1: 0.50, 2: 0.40, 3: 0.10 }; /* Geschenk-Krug, der zugleich der 7. ist */
/* 10.16: Geschenk-Arten – "geschenk" = Silberkrug (Startkrug, 7. Schatztruhe, Platz 2), "ggold" = Goldkrug (Platz 1), "gbronze" = Bronzekrug (Platz 3) */
const smGewichte = (art, treue, r2) => art === "ggold" ? SM_W_TREUE : treue && r2 ? SM_W_GESCHENK : treue ? (art === "geschenk" ? SM_W_BEIDE : SM_W_TREUE) : art === "geschenk" ? SM_W_GESCHENK : SM_W;
const smKrugStil = (art, treue, r2) => art === "ggold" || (treue && !r2) ? "gold" : art === "geschenk" || treue ? "silber" : "bronze";
/* 10.22: Neue Regel ab Freitag, 20.11.2026, 08:00 Uhr (07:00 UTC): jeder 7. Krug ist ein Silberkrug (1 Silber sicher),
   jede 7. Schatztruhe schenkt einen Goldkrug (1 Gold sicher). Vorher umgekehrt. In der Beta und auf localhost sofort. */
const SM_REGEL2 = Date.UTC(2026, 10, 20, 7, 0, 0);
/* 10.41: ab Sa 21.11.2026 07:00 (06:00 UTC) ist die sichere Karte im Silberkrug immer genau Silber – nicht mehr „mindestens Silber“ (wurde sonst oft Gold) */
const SM_REGEL3 = Date.UTC(2026, 10, 21, 6, 0, 0);
const smRegel3 = () => (typeof BETA !== "undefined" && BETA) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || Date.now() >= SM_REGEL3;
const smRegel2 = () => (typeof BETA !== "undefined" && BETA) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || Date.now() >= SM_REGEL2;
/* Stil des Treue-Krugs (jeder 7.) */
const smSiebterStil = () => smRegel2() ? "silber" : "gold";
const SM_GESCH_ARTEN = ["ggold", "geschenk", "gbronze"]; /* Reihenfolge beim Öffnen: bester zuerst */
const SM_GESCH_STIL = { ggold: "gold", geschenk: "silber", gbronze: "bronze" };
const smProz = w => [1, 2, 3].map(r => Math.round(w[r] * 100) + " %");
const SM_STUFE = ["Grau", "Bronze", "Silber", "Gold", "Regenbogen"]; /* Regenbogen (10.153) nur durch das Quiz */
const SM_RC = { 1: "#d58b4f", 2: "#bfe3ff", 3: "#f2c14e", 4: "#ff9ee8" };
const SM_GC = { geschichte: "#f0b85a", lehre: "#7fc8ff", prophetie: "#c49bff" };
const SM_GRUPPEN_LOHN = { 1: 5, 2: 10, 3: 20 };   /* 10.5: Manna (statt Talente), wenn eine Buchreihe komplett ist; in Gold zusätzlich ein Avatar */
const SM_AV_REIHE = ["alb-gesetz", "alb-geschichte", "alb-weisheit", "alb-grossprop", "alb-kleinprop", "alb-evangelien", "alb-paulus", "alb-briefe"];
/* Freischaltung immer nach dem ECHTEN Album (sm2) – das Beta-Album bringt in Live keine Vorteile */
function smLohnFrei(need) {
  const a = (S.sm2 && Array.isArray(S.sm2.album)) ? S.sm2.album : [];
  if (need === "alb-wort") return a.length === 66 && a.every(x => (x | 0) >= SM_MAX);
  if (need === "alb-wort-s" || need === "alb-wort-b") { const st = need === "alb-wort-s" ? 2 : 1; return a.length === 66 && a.every(x => (x | 0) >= st); }
  const gi = SM_AV_REIHE.indexOf(need); if (gi < 0) return false;
  return ALL.every((b, i) => b.gi !== gi || (a[i] | 0) >= SM_MAX);
}
const SM_SPIEL_Q = ["vers", "lektion", "luecke", "blitz", "kette", "duell", "duelleigen", "bib"];
const smGc = i => SM_GC[gattungVon(i)] || "#f0b85a";
TAB_VON.album = ""; TAB_VON.rueckblick = "";

function smInit() {
  if ("sm" in S) delete S.sm; /* 9.93: Test-Alben der Betas 9.84–9.92 verwerfen */
  if (!S[SM_KEY] || typeof S[SM_KEY] !== "object") S[SM_KEY] = {};
  const m = S[SM_KEY];
  if (!Array.isArray(m.album) || m.album.length !== 66) m.album = Array(66).fill(0);
  if (m.album.some(x => x > SM_MAX)) m.album = m.album.map(x => Math.min(SM_MAX, x | 0)); /* 9.92: Glanz-Karten werden Gold */
  ["gv", "ga", "gn", "kz", "kn", "kga", "kgg", "kgb", "kgx", "kgt", "kgad", "tzg", "tz", "ah", "tour", "gls", "lr", "lg", "vr", "vg", "qr", "qg"].forEach(k => { m[k] = Math.max(0, +m[k] || 0); });
  ["gt", "kt"].forEach(k => { if (typeof m[k] !== "string") m[k] = ""; });
  /* 10.18: Bis 10.4 zählte der Startkrug als einer der 3 Tageskrüge. Wer ihn so geöffnet hat, erkennt man daran, dass am letzten Krug-Tag
     (bis 18.11.2026) mehr Tageskrüge gezählt sind als normale Krüge überhaupt geöffnet wurden → einmalig ein silberner Geschenk-Krug (kgx) */
  if (!m.kgx && m.kga > 0 && m.kt && m.kt <= "2026-11-18" && m.kn > m.kz - m.kga - m.kgg - m.kgb - m.kgt) {
    m.kgx = 1;
    setTimeout(() => { try { toast(`${smKrugIc("silber")}<div><b>Geschenk-Krug als Ausgleich</b><div class="small muted">Dein Startkrug hat einen Tageskrug verbraucht – hier ist er zurück.</div></div>`); } catch (e) {} }, 2500);
  }
  ["be", "ba"].forEach(k => { if (!m[k] || typeof m[k] !== "object") m[k] = { 1: 0, 2: 0, 3: 0 }; });
  ["gs", "gx"].forEach(k => { if (!m[k] || typeof m[k] !== "object" || Array.isArray(m[k])) m[k] = {};
    Object.keys(m[k]).forEach(i => { const n = Math.floor(+m[k][i]); if (+i >= 0 && +i < 66 && n > 0) m[k][i] = n; else delete m[k][i]; }); });
  if (!Array.isArray(m.lohn)) m.lohn = [];
  if (!m.rb || typeof m.rb !== "object") m.rb = {};
  if (m.offen && !Array.isArray(m.offen.z)) m.offen = null;
  return m;
}
const smGold = () => { const m = smInit(); return Math.max(0, m.gv - m.ga); };
const smBeutel = r => { if (r === SM_MAX) return smGoldsack(); const m = smInit(); return Math.max(0, (m.be[r] | 0) - (m.ba[r] | 0)); };
const SM_TRUHE_MANNA = 5; /* 10.1: Manna je Schatztruhe – auch sichtbar auf Truhe und Tagesaufgaben */
const SM_TRUHEN_GESCHENK = 7; /* jede 7. Schatztruhe (insgesamt) = ein Geschenk-Krug */
/* 10.12: Preis für den Biblionär der Woche = 1 Gratiskrug. Gezählt über die gewonnenen Wochen S.bwSiege (ab KW 47/2026) –
   beim Zusammenführen werden die Wochen vereinigt, so zählt kein Sieg doppelt und keiner geht verloren */
const BW_KRUG_AB = "2026-W47";
/* 10.16: Platz 1/2/3 bekommen Gold-/Silber-/Bronzekrug. Gemerkt in S.bwPreise ("2026-W47:2"), Sieger zusätzlich in S.bwSiege (beides wird beim Zusammenführen vereinigt) */
function smPreisZahl(platz) {
  const w = new Set((Array.isArray(S.bwPreise) ? S.bwPreise : []).filter(x => typeof x === "string" && x.endsWith(":" + platz) && x >= BW_KRUG_AB).map(x => x.split(":")[0]));
  if (platz === 1) (Array.isArray(S.bwSiege) ? S.bwSiege : []).forEach(x => { if (typeof x === "string" && x >= BW_KRUG_AB) w.add(x); });
  /* 10.52: Schätzfrage der Woche – Platz 1/2/3 (S.szPreise "2026-W50:1"), eigener Schlüssel „sz-…“ damit nichts mit dem Biblionär zusammenfällt */
  (Array.isArray(S.szPreise) ? S.szPreise : []).forEach(x => { if (typeof x === "string" && x.endsWith(":" + platz)) w.add("sz-" + x.split(":")[0]); });
  return w.size;
}
const smBibKruege = () => smPreisZahl(1);
/* Silberkrüge: 1 = Startkrug für alle; Schatztruhen nur bis 20.11.2026 (danach Goldkrug, gezählt in tzg) */
const smAdvKruege = art => (typeof adKruege === "function" && !(typeof BETA !== "undefined" && BETA) ? adKruege(art) : 0); /* 10.40: Adventskalender (Beta-Album bekommt keine) */
const smGeschenkeGesamt = () => { const m = smInit(); return 1 + m.kgx + Math.max(0, Math.floor(m.tz / SM_TRUHEN_GESCHENK) - m.tzg) + smPreisZahl(2) + smAdvKruege("silber"); };
/* 10.22: Goldkrüge aus Schatztruhen (tzg verdient, kgt geöffnet) */
const smTruhenGold = () => { const m = smInit(); return Math.max(0, m.tzg - m.kgt); };
function smGeschenkArten() { const m = smInit();
  return { ggold: Math.max(0, smPreisZahl(1) - m.kgg) + smTruhenGold() + Math.max(0, smAdvKruege("gold") - m.kgad), geschenk: Math.max(0, smGeschenkeGesamt() - m.kga), gbronze: Math.max(0, smPreisZahl(3) - m.kgb) }; }
const smGeschenke = () => { const a = smGeschenkArten(); return a.ggold + a.geschenk + a.gbronze; };
const smGeschenkBest = () => { const a = smGeschenkArten(); return SM_GESCH_ARTEN.find(k => a[k] > 0) || ""; };
/* 10.5: Neue Krüge gibt es jeden Morgen – der „Krug-Tag“ beginnt zur vollen Stunde SM_KRUG_STUNDE (Gerätezeit).
   10.25 (ab Sa 21.11.2026): 7 Uhr statt 8 Uhr. Der laufende Krug-Tag (Fr 20.11.) bleibt gleich, nur der nächste beginnt eine Stunde früher. */
const SM_KRUG_STUNDE = 7;
/* 10.26: Krug-Tag fälschungssicher – nur EINMAL am Tag neue Krüge, egal wie die Uhr des Handys steht.
   - Uhrzeit kommt vom Server (Date-Kopf von GitHub Pages, wie bei der Schatztruhe). Danach läuft sie mit performance.now() weiter –
     diese Uhr ist vom Umstellen der Handy-Uhr nicht betroffen. Bei jeder Rückkehr in die App wird neu abgeglichen.
   - Gerechnet wird immer in deutscher Zeit (Europe/Berlin), also auch bei Zeitzonen-Wechsel/Reise gleich.
   - Ohne Serverzeit (offline) gibt es keinen neuen Krug-Tag: nur die restlichen Krüge des zuletzt gespeicherten Tages.
   - Der Krug-Tag läuft nur vorwärts. Steht im Spielstand ein Tag in der Zukunft (alte Version + vorgestellte Uhr), zählt heute als verbraucht.
   - Tage werden als Zahl verglichen (dstr ist nicht mit Nullen aufgefüllt: "2026-12-9" > "2026-12-10" als Text!). */
const smUhrLokal = () => BQ_UHR.lokal; /* 10.27: Uhr kommt aus uhr.js (Serverzeit + Stoppuhr) */
function smJetzt() { return BQ_UHR.gesichert() || BQ_UHR.lokal ? BQ_UHR.jetzt() : null; }
const smTagZahl = t => { const a = String(t || "").split("-").map(Number); return a.length === 3 && a.every(x => x > 0) ? a[0] * 10000 + a[1] * 100 + a[2] : 0; };
function smBerlin(ms) { const p = {}; new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Berlin", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", hourCycle: "h23" }).formatToParts(new Date(ms)).forEach(x => { p[x.type] = +x.value; }); return p; }
/* Krug-Tag im Format von dstr ("2026-11-21"); null = Zeit nicht gesichert */
function smKrugTag() {
  const ms = smJetzt(); if (ms == null) return null;
  const p = smBerlin(ms), d = new Date(Date.UTC(p.year, p.month - 1, p.day - (p.hour < SM_KRUG_STUNDE ? 1 : 0)));
  return d.getUTCFullYear() + "-" + (d.getUTCMonth() + 1) + "-" + d.getUTCDate();
}
/* { t: gültiger Krug-Tag, n: davon schon geöffnet } */
function smKrugStand() {
  const m = smInit(), max = SM_KRUG_TAG, t = smKrugTag(), a = smTagZahl(t), b = smTagZahl(m.kt);
  if (!a) return b ? { t: m.kt, n: m.kn } : { t: null, n: max }; /* offline: nur Rest des gespeicherten Tages */
  if (a > b) return { t, n: 0 };
  if (a === b) return { t, n: m.kn };
  return { t, n: max, zukunft: 1 };
}
/* 10.153: Ab dem Start der Personenkarten sind Bücher und Personen in denselben Krügen (album.js). Funktion, weil smHud sie schon beim Laden nutzt */
function smGemischt() { return typeof pkFrei === "function" && pkFrei(); }
function smHeuteKruege() { return smKrugStand().n; } /* Funktion (nicht const): smHud nutzt sie schon beim Laden */
const smNeueKruegeText = () => { const ms = smJetzt(); return (ms != null && smBerlin(ms).hour < SM_KRUG_STUNDE ? "heute" : "morgen") + " um " + SM_KRUG_STUNDE + " Uhr"; };
function smUhrGeaendert(erstesMal) {
  try { smHud(0); } catch (e) {}
  try { if (erstesMal && current === "album" && !document.querySelector(".sm-ov, .modal")) VIEWS.album(); } catch (e) {}
}
BQ_UHR.beiNeu(smUhrGeaendert);
const smGefunden = () => smInit().album.filter(s => s > 0).length;
const smGlanz = () => smInit().album.filter(s => s >= SM_MAX).length; /* 9.92: Goldkarten (Name bleibt für die Rangliste/Sammlung album) */

/* Zwei Geräte zusammenführen: je Wert das Maximum (verdient und ausgegeben getrennt, damit nichts doppelt zählt) */
function smMischen(r) {
  if (typeof pkMischen === "function") pkMischen(r); /* 10.147: Personenkarten */
  if (!r || !r[SM_KEY] || typeof r[SM_KEY] !== "object") return;
  const m = smInit(), o = r[SM_KEY];
  if (Array.isArray(o.album)) o.album.forEach((s, i) => { if (i < 66) m.album[i] = Math.max(m.album[i] | 0, Math.min(SM_MAX, s | 0)); });
  ["gv", "ga", "kz", "kga", "kgg", "kgb", "kgx", "kgt", "kgad", "tzg", "tz", "ah", "tour", "lr", "lg", "vr", "vg", "qr", "qg"].forEach(k => { m[k] = Math.max(m[k] | 0, +o[k] || 0); });
  [["gt", "gn"], ["kt", "kn"]].forEach(([t, n]) => { const a = smTagZahl(o[t]), b = smTagZahl(m[t]); /* 10.26: als Zahl vergleichen */
    if (a > b) { m[t] = o[t]; m[n] = +o[n] || 0; } else if (a && a === b) m[n] = Math.max(m[n], +o[n] || 0); });
  ["be", "ba"].forEach(k => { [1, 2].forEach(x => { m[k][x] = Math.max(m[k][x] | 0, ((o[k] || {})[x]) | 0); }); });
  ["gs", "gx"].forEach(k => Object.entries(o[k] && typeof o[k] === "object" ? o[k] : {}).forEach(([i, n]) => { if (+i >= 0 && +i < 66 && +n > 0) m[k][i] = Math.max(m[k][i] | 0, Math.floor(+n)); }));
  if (typeof rqMischen === "function") rqMischen(o.rq); /* 10.153: Regenbogen-Quiz */
  m.lohn = [...new Set([...m.lohn, ...(Array.isArray(o.lohn) ? o.lohn : [])])];
  if (o.rb) Object.keys(o.rb).forEach(k => { if (m.rb[k] === undefined) m.rb[k] = o.rb[k]; });
}

/* ---------- Manna (intern weiter „gold“: smGold, gv/ga) ---------- */
function smGoldGeben(n) {
  const m = smInit(), t = today();
  if (m.gt !== t) { m.gt = t; m.gn = 0; }
  const x = Math.max(0, n | 0); if (x <= 0) return 0; /* 9.86: keine Tagesgrenze mehr – begrenzt sind nur die Krüge (3 am Tag) */
  m.gn += x; m.gv += x; save(); smHud(x); return x;
}
function smGeschenk(grund, st) {
  st = st || "silber"; save(); smHud(0);
  setTimeout(() => { try { toast(`${smKrugIc(st)}<b>Geschenk: ein ${st === "gold" ? "Goldkrug" : "Silberkrug"}!</b> ${esc(grund)}`); } catch (e) {} }, 900);
}
/* Wird von addXp nach jeder XP-Vergabe aufgerufen */
function sammelNachXp(n, quelle, info, vorher, nachher) {
  if (quelle === "vers") try { rbzZaehlen("vers"); } catch (e) {} /* 10.65: Jahreszähler */
  if (!smFrei()) return;
  const m = smInit(); let g = 0; info = info || {};
  if (quelle === "lektion") g += smLektionManna(info.lr || 0); /* 10.31: Lektionen nur 1 Manna je 10 richtig sortierte Bücher */
  else if (quelle === "vers") { /* 10.139: Lernvers – Manna gibt es schon während des Übens (smVersRichtig), keine Runden-Regel mehr */ }
  else if (info.tk && SM_SPIEL_Q.includes(quelle)) { const f = info.f | 0; if (f >= 3) g = 1; if (info.fm && f >= info.fm) g++; } /* 10.38: Themen-Ketten (kurz) – ab 3 richtigen +1, komplett +1, ohne 30-s-Grenze */
  else if (SM_SPIEL_Q.includes(quelle)) {
    const dauer = info.t0 ? Date.now() - info.t0 : 60000;
    if (dauer >= 30000) { g = 1; if (info.fm && info.f / info.fm >= (info.gs || 0.8) - 1e-9) g++; /* 10.30: Biblionär ab 10 von 15 */ if (quelle === "bib" && /^Wochenrunde/.test(info.d || "")) g += 2; }
  }
  if (quelle === "tagesbonus" && /Schatztruhe/.test(info.d || "")) {
    g += SM_TRUHE_MANNA;
    m.tz++;
    if (m.tz % SM_TRUHEN_GESCHENK === 0) { if (smRegel2()) { m.tzg++; smGeschenk(SM_TRUHEN_GESCHENK + " Schatztruhen gesammelt", "gold"); } else smGeschenk(SM_TRUHEN_GESCHENK + " Schatztruhen gesammelt"); } /* 10.22: ab 20.11. Goldkrug */
  }
  if (nachher > vorher) g += 3 * (nachher - vorher);
  if (g) smGoldGeben(g);
}
/* 10.31: Lektionen – je 10 richtig sortierte Bücher 1 Manna, der Rest zählt bei der nächsten Lektion weiter.
   lr = richtig sortierte Bücher gesamt, lg = davon schon in Manna bezahlt (beide nur steigend → beim Zusammenführen Maximum) */
const SM_LEKTION_JE = 10;
function smLektionManna(n) {
  const m = smInit(); m.lr += Math.max(0, n | 0);
  const x = Math.max(0, Math.floor(m.lr / SM_LEKTION_JE) - m.lg); m.lg += x; return x;
}
/* 10.139: Lernvers üben – je 10 richtige Antworten 1 Manna, sofort während des Übens; der Rest zählt bei der nächsten Runde weiter.
   vr = richtige Antworten gesamt, vg = davon schon in Manna bezahlt (beide nur steigend → beim Zusammenführen Maximum) */
const SM_VERS_JE = 10;
function smVersRichtig() {
  if (typeof gesperrt !== "undefined" && gesperrt) return 0;
  if (!smFrei()) return 0;
  const m = smInit(); m.vr++;
  const x = Math.max(0, Math.floor(m.vr / SM_VERS_JE) - m.vg); m.vg += x;
  return x ? smGoldGeben(x) : (save(), 0);
}
/* Quiz (MiDo 27.12.2026): Regenbogen-Quiz und Bibelleseplan zählen gemeinsam, je 10 richtige Antworten 1 Manna, fürs Bestehen 5 Manna.
   qr = richtige Antworten gesamt, qg = davon schon in Manna bezahlt (beide nur steigend → beim Zusammenführen Maximum).
   Bestehen zählt je Karte und je Kapitel nur einmal, das prüft der Aufrufer. Beide geben die gutgeschriebene Anzahl zurück. */
const SM_QUIZ_JE = 10, SM_QUIZ_MANNA = 5;
const smQuizFrei = () => smFrei() && !(typeof gesperrt !== "undefined" && gesperrt);
function smQuizRichtig() {
  if (!smQuizFrei()) return 0;
  const m = smInit(); m.qr++;
  const x = Math.max(0, Math.floor(m.qr / SM_QUIZ_JE) - m.qg); m.qg += x;
  return x ? smGoldGeben(x) : (save(), 0);
}
const smQuizBestanden = () => smQuizFrei() ? smGoldGeben(SM_QUIZ_MANNA) : 0;
function smLektionRest() { const m = smInit(); return SM_LEKTION_JE - (m.lr % SM_LEKTION_JE); }
/* 9.89/9.91: Duell-Herausforderung gesendet: +1 Manna, egal ob der andere annimmt – auch an Spieler vom eigenen Gerät */
function smHerausforderung(ziele) {
  if (!smFrei()) return;
  const x = smGoldGeben(1); if (x) setTimeout(() => toast(`Herausforderung gesendet: +${x} Manna`), 1200);
}
/* 10.30: Herausforderung angenommen (eigene Runde gespielt): +1 Manna */
function smAngenommen() {
  if (!smFrei()) return;
  const x = smGoldGeben(1); if (x) setTimeout(() => toast(`Herausforderung angenommen: +${x} Manna`), 1400);
}
/* 10.1: Manna der Schatztruhe sichtbar machen (Truhen-Fenster, Tagesaufgaben, Truhe von gestern) */
const smTruheManna = () => smFrei() ? SM_TRUHE_MANNA : 0;
function smTruheKarte() {
  if (!smFrei()) return "";
  const nach = smInit().tz + 1, rest = SM_TRUHEN_GESCHENK - (nach % SM_TRUHEN_GESCHENK);
  const zeile = nach % SM_TRUHEN_GESCHENK === 0
    ? `<div class="tf-krug">${smKrugIc("silber")} <b>+1 Silber-Geschenkkrug!</b></div>`
    : `<div class="tf-krug leise">${smKrugIc("silber")} Noch ${rest} ${rest === 1 ? "Truhe" : "Truhen"} bis zum Geschenk-Krug</div>`;
  return `<div class="tf-karte tf-tal tf-manna">${SM_GOLD_SVG}<b>+${SM_TRUHE_MANNA}</b><span>Manna</span></div>${zeile}`;
}
/* ---------- 10.5: Belohnungen des Sammelalbums – Avatare je Buchreihe in Gold, „Das ganze Wort“ (Avatar + Rahmen) für alle 66 in Gold ---------- */
Object.assign(ICONS, {"av-alb-gesetz": "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 64 64\" overflow=\"visible\" class=\"wr wr-avatar\"><circle cx=\"32\" cy=\"32\" r=\"22\" fill=\"#fff3b0\" opacity=\".16\"/><path d=\"M32 4c6 8 14 12 14 24 0 6-3 10-6 12 1-6-3-10-8-14-5 4-9 8-8 14-3-2-6-6-6-12 0-12 8-16 14-24z\" fill=\"url(#wrF)\" stroke=\"#1b2a55\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><path d=\"M14 26c0-5 3-8 8-8s8 3 8 8v30H14z\" fill=\"url(#wrSt)\" stroke=\"#1b2a55\" stroke-width=\"1.4\"/><path d=\"M34 26c0-5 3-8 8-8s8 3 8 8v30H34z\" fill=\"url(#wrSt)\" stroke=\"#1b2a55\" stroke-width=\"1.4\"/><path d=\"M18 30h8M18 35h8M18 40h8M18 45h6M38 30h8M38 35h8M38 40h8M38 45h6\" stroke=\"#6a5e4e\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M16 24c1-3 3-4 6-4\" stroke=\"#fff\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" opacity=\".8\"/><path d=\"M54 5l1.3 3.4 3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4-3.4-1.3 3.4-1.3z\" fill=\"#fff8dc\"/></svg>", "av-alb-geschichte": "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 64 64\" overflow=\"visible\" class=\"wr wr-avatar\"><circle cx=\"32\" cy=\"32\" r=\"22\" fill=\"#fff3b0\" opacity=\".16\"/><path d=\"M6 58V30h8v-6h6v6h6v-10h12v10h6v-6h6v6h8v28z\" fill=\"url(#wrSt)\" stroke=\"#1b2a55\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M26 58V44a6 6 0 0 1 12 0v14z\" fill=\"#3a2a18\" stroke=\"#1b2a55\" stroke-width=\"1.2\"/><path d=\"M6 30h52\" stroke=\"url(#wrG)\" stroke-width=\"3\"/><path d=\"M26 20h12\" stroke=\"url(#wrG)\" stroke-width=\"3\"/><path d=\"M10 38h8M46 38h8M10 46h8M46 46h8\" stroke=\"#7d7262\" stroke-width=\"1.4\"/><path d=\"M32 6v10M28 9l4-4 4 4\" stroke=\"url(#wrG)\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M54 5l1.3 3.4 3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4-3.4-1.3 3.4-1.3z\" fill=\"#fff8dc\"/></svg>", "av-alb-weisheit": "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 64 64\" overflow=\"visible\" class=\"wr wr-avatar\"><circle cx=\"32\" cy=\"32\" r=\"22\" fill=\"#fff3b0\" opacity=\".16\"/><path d=\"M20 12.3V50.6\" stroke=\"#fff8dc\" stroke-width=\"1.1\"/><path d=\"M24 12.6V45.2\" stroke=\"#fff8dc\" stroke-width=\"1.1\"/><path d=\"M28 13.0V39.8\" stroke=\"#fff8dc\" stroke-width=\"1.1\"/><path d=\"M32 13.3V34.4\" stroke=\"#fff8dc\" stroke-width=\"1.1\"/><path d=\"M36 13.6V29.0\" stroke=\"#fff8dc\" stroke-width=\"1.1\"/><path d=\"M40 13.9V23.6\" stroke=\"#fff8dc\" stroke-width=\"1.1\"/><path d=\"M44 14.2V18.2\" stroke=\"#fff8dc\" stroke-width=\"1.1\"/><path d=\"M15 57L46 15\" stroke=\"url(#wrG)\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M15 57L46 15\" stroke=\"#1b2a55\" stroke-width=\"1\" fill=\"none\"/><path d=\"M15 58C11 44 12 26 14 12\" stroke=\"url(#wrG)\" stroke-width=\"5.5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M15 58C11 44 12 26 14 12\" stroke=\"#1b2a55\" stroke-width=\"1\" fill=\"none\"/><path d=\"M13 13C20 4 28 15 36 10S45 9 47 15\" stroke=\"url(#wrG)\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M13 13C20 4 28 15 36 10S45 9 47 15\" stroke=\"#1b2a55\" stroke-width=\"1\" fill=\"none\"/><ellipse cx=\"15\" cy=\"59\" rx=\"6\" ry=\"2.4\" fill=\"url(#wrG)\" stroke=\"#1b2a55\" stroke-width=\"1\"/><path d=\"M7 9l2.2 3.6 2.8-3 2.8 3L17 9l-1 6H8z\" fill=\"url(#wrG)\" stroke=\"#1b2a55\" stroke-width=\"1\" stroke-linejoin=\"round\"/><circle cx=\"12.5\" cy=\"12.4\" r=\"1\" fill=\"#e8434a\"/><path d=\"M12.5 50C11.5 40 12 28 13.5 18\" stroke=\"#fff\" stroke-width=\"1.2\" fill=\"none\" opacity=\".7\" stroke-linecap=\"round\"/><path d=\"M54 5l1.3 3.4 3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4-3.4-1.3 3.4-1.3z\" fill=\"#fff8dc\"/></svg>", "av-alb-grossprop": "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 64 64\" overflow=\"visible\" class=\"wr wr-avatar\"><circle cx=\"32\" cy=\"32\" r=\"22\" fill=\"#fff3b0\" opacity=\".16\"/><path d=\"M32 4c5 6 11 9 11 18 0 5-3 8-5 9 1-5-2-8-6-11-4 3-7 6-6 11-2-1-5-4-5-9 0-9 6-12 11-18z\" fill=\"url(#wrF)\" stroke=\"#1b2a55\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"30\" width=\"36\" height=\"24\" rx=\"2\" fill=\"url(#wrP)\" stroke=\"#1b2a55\" stroke-width=\"1.3\"/><rect x=\"9\" y=\"27\" width=\"8\" height=\"30\" rx=\"4\" fill=\"url(#wrG)\" stroke=\"#1b2a55\" stroke-width=\"1.2\"/><rect x=\"47\" y=\"27\" width=\"8\" height=\"30\" rx=\"4\" fill=\"url(#wrG)\" stroke=\"#1b2a55\" stroke-width=\"1.2\"/><path d=\"M20 36h24M20 41h24M20 46h18\" stroke=\"#8fa6c8\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M54 5l1.3 3.4 3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4-3.4-1.3 3.4-1.3z\" fill=\"#fff8dc\"/></svg>", "av-alb-kleinprop": "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 64 64\" overflow=\"visible\" class=\"wr wr-avatar\"><circle cx=\"32\" cy=\"32\" r=\"22\" fill=\"#fff3b0\" opacity=\".16\"/><path d=\"M44 30l14-10c-2 6-2 14 0 20z\" fill=\"url(#wrJ_lernen)\" stroke=\"#1b2a55\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M24 19c3-6 10-8 14-6-2 2-3 4-3 7z\" fill=\"url(#wrJ_lernen)\" stroke=\"#1b2a55\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M6 30c4-9 14-13 24-13s16 6 18 13c-2 7-8 13-18 13S10 39 6 30z\" fill=\"url(#wrJ_lernen)\" stroke=\"#1b2a55\" stroke-width=\"1.4\"/><path d=\"M17 21c-2 6-2 12 0 18\" stroke=\"#1b2a55\" stroke-width=\"1.1\" fill=\"none\" opacity=\".7\"/><g fill=\"none\" stroke=\"#dff0ff\" stroke-width=\"1.1\" opacity=\".75\"><path d=\"M24 24c2 2 2 4 0 6M24 30c2 2 2 4 0 6M30 22c2 2 2 5 0 8M30 30c2 2 2 5 0 8M36 25c2 2 2 4 0 6M36 31c2 2 2 4 0 6\"/></g><circle cx=\"12\" cy=\"27\" r=\"2.6\" fill=\"#fff\" stroke=\"#1b2a55\" stroke-width=\".9\"/><circle cx=\"12.6\" cy=\"27\" r=\"1.2\" fill=\"#1b2a55\"/><path d=\"M7 32c1.5 1 3 1 4.5 0\" stroke=\"#1b2a55\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M10 22c5-4 12-5 18-4\" stroke=\"#fff\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" opacity=\".75\"/><path d=\"M4 53c5-4 9-4 14 0s9 4 14 0 9-4 14 0 9 4 14 0\" stroke=\"url(#wrB)\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M10 59c4-3 7-3 11 0s7 3 11 0 7-3 11 0\" stroke=\"url(#wrB)\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" opacity=\".7\"/><path d=\"M54 5l1.3 3.4 3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4-3.4-1.3 3.4-1.3z\" fill=\"#fff8dc\"/></svg>", "av-alb-evangelien": "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 64 64\" overflow=\"visible\" class=\"wr wr-avatar\"><circle cx=\"32\" cy=\"32\" r=\"22\" fill=\"#fff3b0\" opacity=\".16\"/><path d=\"M8 20l48 32M8 32l40 26M8 44l22 14M20 8l36 24M32 8l24 16M8 20l12-12M8 32l24-24M8 44l36-36M12 58l44-44M28 58l28-28M44 58l12-12\" stroke=\"#7fc8ff\" stroke-width=\"1\" opacity=\".45\"/><path d=\"M28 6h8v14h14v8H36v30h-8V28H14v-8h14z\" fill=\"url(#wrG)\" stroke=\"#1b2a55\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M30.5 9v46\" stroke=\"#fff\" stroke-width=\"1.6\" opacity=\".8\" stroke-linecap=\"round\"/><path d=\"M54 5l1.3 3.4 3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4-3.4-1.3 3.4-1.3z\" fill=\"#fff8dc\"/></svg>", "av-alb-paulus": "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 64 64\" overflow=\"visible\" class=\"wr wr-avatar\"><circle cx=\"32\" cy=\"32\" r=\"22\" fill=\"#fff3b0\" opacity=\".16\"/><path d=\"M8 18h40l8 8v32H8z\" fill=\"url(#wrP)\" stroke=\"#1b2a55\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M48 18v8h8\" fill=\"#dcecff\" stroke=\"#1b2a55\" stroke-width=\"1.1\"/><path d=\"M14 28h28M14 34h34M14 40h30M14 46h20\" stroke=\"#8fa6c8\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"44\" cy=\"50\" r=\"7\" fill=\"#d23a44\" stroke=\"#1b2a55\" stroke-width=\"1.2\"/><path d=\"M41 50l2 2 4-4\" stroke=\"#ffd7d9\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M50 4c-6 4-12 12-14 20l3 1c4-7 9-14 11-21z\" fill=\"url(#wrG)\" stroke=\"#1b2a55\" stroke-width=\"1\"/><path d=\"M54 5l1.3 3.4 3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4-3.4-1.3 3.4-1.3z\" fill=\"#fff8dc\"/></svg>", "av-alb-briefe": "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 64 64\" overflow=\"visible\" class=\"wr wr-avatar\"><circle cx=\"32\" cy=\"32\" r=\"22\" fill=\"#fff3b0\" opacity=\".16\"/><path d=\"M45 8v24\" stroke=\"url(#wrG)\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M45 9h12l-3 4 3 4H45z\" fill=\"#ffffff\" stroke=\"#1b2a55\" stroke-width=\"1\"/><path d=\"M50 10v6M47 12.5h6\" stroke=\"#c99c3e\" stroke-width=\"1.8\"/><path d=\"M24 47v10M29 48v10M38 48v10M43 47v10\" stroke=\"#1b2a55\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"22\" cy=\"38\" r=\"7\" fill=\"#ffffff\" stroke=\"#1b2a55\" stroke-width=\"1.1\"/><circle cx=\"29\" cy=\"34\" r=\"7.5\" fill=\"#ffffff\" stroke=\"#1b2a55\" stroke-width=\"1.1\"/><circle cx=\"37\" cy=\"34\" r=\"7.5\" fill=\"#ffffff\" stroke=\"#1b2a55\" stroke-width=\"1.1\"/><circle cx=\"44\" cy=\"38\" r=\"7\" fill=\"#ffffff\" stroke=\"#1b2a55\" stroke-width=\"1.1\"/><circle cx=\"26\" cy=\"43\" r=\"6.5\" fill=\"#ffffff\" stroke=\"#1b2a55\" stroke-width=\"1.1\"/><circle cx=\"34\" cy=\"44\" r=\"6.5\" fill=\"#ffffff\" stroke=\"#1b2a55\" stroke-width=\"1.1\"/><circle cx=\"41\" cy=\"43\" r=\"6.5\" fill=\"#ffffff\" stroke=\"#1b2a55\" stroke-width=\"1.1\"/><path d=\"M20 36c4-4 9-4 12-2M32 33c4-3 9-2 11 1\" stroke=\"#c9d6f2\" stroke-width=\"1.2\" fill=\"none\"/><circle cx=\"15\" cy=\"26\" r=\"9\" fill=\"none\" stroke=\"url(#wrG)\" stroke-width=\"2.2\"/><path d=\"M9 27c0-5 4-8 8-8s7 3 6 8l-2 4c-2 3-8 3-10 0z\" fill=\"#f6ead8\" stroke=\"#1b2a55\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><path d=\"M20 22c4-2 7-1 8 2-2 1-5 1-8 0z\" fill=\"#f6ead8\" stroke=\"#1b2a55\" stroke-width=\"1\"/><circle cx=\"14.5\" cy=\"26\" r=\"1.3\" fill=\"#1b2a55\"/><path d=\"M12 32c1.5 1 3 1 4 0\" stroke=\"#1b2a55\" stroke-width=\"1\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"13.5\" cy=\"19.5\" r=\"2.4\" fill=\"#ffffff\" stroke=\"#1b2a55\" stroke-width=\".9\"/><circle cx=\"17.5\" cy=\"19\" r=\"2.4\" fill=\"#ffffff\" stroke=\"#1b2a55\" stroke-width=\".9\"/><path d=\"M54 5l1.3 3.4 3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4-3.4-1.3 3.4-1.3z\" fill=\"#fff8dc\"/></svg>", "av-alb-wort": "<svg x=\"0\" y=\"0\" width=\"24\" height=\"24\" viewBox=\"0 0 64 64\" overflow=\"visible\" class=\"wr wr-avatar\"><circle cx=\"32\" cy=\"32\" r=\"22\" fill=\"#fff3b0\" opacity=\".16\"/><g stroke=\"#fff3b0\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".9\"><path d=\"M32 4v8M14 10l5 6M50 10l-5 6M6 24l7 3M58 24l-7 3\"/></g><path d=\"M6 30c8-4 18-4 26 2 8-6 18-6 26-2v24c-8-4-18-4-26 2-8-6-18-6-26-2z\" fill=\"url(#wrG)\" stroke=\"#1b2a55\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M10 33c6-2 14-2 20 2v18c-6-3-14-3-20-1zM54 33c-6-2-14-2-20 2v18c6-3 14-3 20-1z\" fill=\"#fffbe8\" stroke=\"#1b2a55\" stroke-width=\"1\"/><path d=\"M32 32v24\" stroke=\"#a07020\" stroke-width=\"1.6\"/><path d=\"M14 39h12M14 43h12M14 47h9M38 39h12M38 43h12M38 47h9\" stroke=\"#c9a85a\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><text x=\"32\" y=\"28\" text-anchor=\"middle\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"9\" fill=\"#a07020\">66</text><path d=\"M54 5l1.3 3.4 3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4-3.4-1.3 3.4-1.3z\" fill=\"#fff8dc\"/></svg>"});
if (window.RAHMEN_SVG) RAHMEN_SVG["alb-wort"] = "<svg class=\"av-fr\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><circle cx=\"50\" cy=\"50\" r=\"40.5\" fill=\"none\" stroke=\"#141a3a\" stroke-width=\"5\"/><circle cx=\"50\" cy=\"50\" r=\"40.5\" fill=\"none\" stroke=\"url(#wrR_gold)\" stroke-width=\"3.6\"/><circle cx=\"50.00\" cy=\"9.50\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"53.85\" cy=\"9.68\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"57.66\" cy=\"10.23\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"61.41\" cy=\"11.14\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"65.05\" cy=\"12.40\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"68.56\" cy=\"14.00\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"71.90\" cy=\"15.93\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"75.04\" cy=\"18.16\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"77.95\" cy=\"20.69\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"80.61\" cy=\"23.48\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"82.99\" cy=\"26.51\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"85.07\" cy=\"29.75\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"86.84\" cy=\"33.18\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"88.27\" cy=\"36.75\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"89.36\" cy=\"40.45\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"90.09\" cy=\"44.24\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"90.45\" cy=\"48.07\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"90.45\" cy=\"51.93\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"90.09\" cy=\"55.76\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"89.36\" cy=\"59.55\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"88.27\" cy=\"63.25\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"86.84\" cy=\"66.82\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"85.07\" cy=\"70.25\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"82.99\" cy=\"73.49\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"80.61\" cy=\"76.52\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"77.95\" cy=\"79.31\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"75.04\" cy=\"81.84\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"71.90\" cy=\"84.07\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"68.56\" cy=\"86.00\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"65.05\" cy=\"87.60\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"61.41\" cy=\"88.86\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"57.66\" cy=\"89.77\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"53.85\" cy=\"90.32\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"50.00\" cy=\"90.50\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"46.15\" cy=\"90.32\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"42.34\" cy=\"89.77\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"38.59\" cy=\"88.86\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"34.95\" cy=\"87.60\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"31.44\" cy=\"86.00\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"28.10\" cy=\"84.07\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"24.96\" cy=\"81.84\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"22.05\" cy=\"79.31\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"19.39\" cy=\"76.52\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"17.01\" cy=\"73.49\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"14.93\" cy=\"70.25\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"13.16\" cy=\"66.82\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"11.73\" cy=\"63.25\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"10.64\" cy=\"59.55\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"9.91\" cy=\"55.76\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"9.55\" cy=\"51.93\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"9.55\" cy=\"48.07\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"9.91\" cy=\"44.24\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"10.64\" cy=\"40.45\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"11.73\" cy=\"36.75\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"13.16\" cy=\"33.18\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"14.93\" cy=\"29.75\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"17.01\" cy=\"26.51\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"19.39\" cy=\"23.48\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"22.05\" cy=\"20.69\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"24.96\" cy=\"18.16\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"28.10\" cy=\"15.93\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"31.44\" cy=\"14.00\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"34.95\" cy=\"12.40\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"38.59\" cy=\"11.14\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"42.34\" cy=\"10.23\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"46.15\" cy=\"9.68\" r=\"1.25\" fill=\"#fff6c8\"/><circle cx=\"50\" cy=\"50\" r=\"35\" fill=\"none\" stroke=\"url(#wrR_gold)\" stroke-width=\"2.2\"/><path d=\"M50 3l2.2 5.4 5.6.8-4.2 3.8 1.2 5.6L50 15.8l-4.8 2.8 1.2-5.6-4.2-3.8 5.6-.8z\" fill=\"url(#wrR_gold)\" stroke=\"#5a3a08\" stroke-width=\".8\"/></svg>";
/* 10.10: „Das ganze Wort“ auch in Silber und Bronze */
if (window.RAHMEN_SVG) { RAHMEN_SVG["alb-wort-s"] = "<svg class=\"av-fr\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><circle cx=\"50\" cy=\"50\" r=\"40.5\" fill=\"none\" stroke=\"#141a3a\" stroke-width=\"5\"/><circle cx=\"50\" cy=\"50\" r=\"40.5\" fill=\"none\" stroke=\"url(#wrR_silber)\" stroke-width=\"3.6\"/><circle cx=\"50.00\" cy=\"9.50\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"53.85\" cy=\"9.68\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"57.66\" cy=\"10.23\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"61.41\" cy=\"11.14\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"65.05\" cy=\"12.40\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"68.56\" cy=\"14.00\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"71.90\" cy=\"15.93\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"75.04\" cy=\"18.16\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"77.95\" cy=\"20.69\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"80.61\" cy=\"23.48\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"82.99\" cy=\"26.51\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"85.07\" cy=\"29.75\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"86.84\" cy=\"33.18\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"88.27\" cy=\"36.75\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"89.36\" cy=\"40.45\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"90.09\" cy=\"44.24\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"90.45\" cy=\"48.07\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"90.45\" cy=\"51.93\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"90.09\" cy=\"55.76\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"89.36\" cy=\"59.55\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"88.27\" cy=\"63.25\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"86.84\" cy=\"66.82\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"85.07\" cy=\"70.25\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"82.99\" cy=\"73.49\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"80.61\" cy=\"76.52\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"77.95\" cy=\"79.31\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"75.04\" cy=\"81.84\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"71.90\" cy=\"84.07\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"68.56\" cy=\"86.00\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"65.05\" cy=\"87.60\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"61.41\" cy=\"88.86\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"57.66\" cy=\"89.77\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"53.85\" cy=\"90.32\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"50.00\" cy=\"90.50\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"46.15\" cy=\"90.32\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"42.34\" cy=\"89.77\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"38.59\" cy=\"88.86\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"34.95\" cy=\"87.60\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"31.44\" cy=\"86.00\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"28.10\" cy=\"84.07\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"24.96\" cy=\"81.84\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"22.05\" cy=\"79.31\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"19.39\" cy=\"76.52\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"17.01\" cy=\"73.49\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"14.93\" cy=\"70.25\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"13.16\" cy=\"66.82\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"11.73\" cy=\"63.25\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"10.64\" cy=\"59.55\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"9.91\" cy=\"55.76\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"9.55\" cy=\"51.93\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"9.55\" cy=\"48.07\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"9.91\" cy=\"44.24\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"10.64\" cy=\"40.45\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"11.73\" cy=\"36.75\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"13.16\" cy=\"33.18\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"14.93\" cy=\"29.75\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"17.01\" cy=\"26.51\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"19.39\" cy=\"23.48\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"22.05\" cy=\"20.69\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"24.96\" cy=\"18.16\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"28.10\" cy=\"15.93\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"31.44\" cy=\"14.00\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"34.95\" cy=\"12.40\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"38.59\" cy=\"11.14\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"42.34\" cy=\"10.23\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"46.15\" cy=\"9.68\" r=\"1.25\" fill=\"#f4f8ff\"/><circle cx=\"50\" cy=\"50\" r=\"35\" fill=\"none\" stroke=\"url(#wrR_silber)\" stroke-width=\"2.2\"/><path d=\"M50 3l2.2 5.4 5.6.8-4.2 3.8 1.2 5.6L50 15.8l-4.8 2.8 1.2-5.6-4.2-3.8 5.6-.8z\" fill=\"url(#wrR_silber)\" stroke=\"#3c4a5e\" stroke-width=\".8\"/></svg>"; RAHMEN_SVG["alb-wort-b"] = "<svg class=\"av-fr\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><circle cx=\"50\" cy=\"50\" r=\"40.5\" fill=\"none\" stroke=\"#141a3a\" stroke-width=\"5\"/><circle cx=\"50\" cy=\"50\" r=\"40.5\" fill=\"none\" stroke=\"url(#wrR_bronze)\" stroke-width=\"3.6\"/><circle cx=\"50.00\" cy=\"9.50\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"53.85\" cy=\"9.68\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"57.66\" cy=\"10.23\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"61.41\" cy=\"11.14\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"65.05\" cy=\"12.40\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"68.56\" cy=\"14.00\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"71.90\" cy=\"15.93\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"75.04\" cy=\"18.16\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"77.95\" cy=\"20.69\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"80.61\" cy=\"23.48\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"82.99\" cy=\"26.51\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"85.07\" cy=\"29.75\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"86.84\" cy=\"33.18\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"88.27\" cy=\"36.75\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"89.36\" cy=\"40.45\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"90.09\" cy=\"44.24\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"90.45\" cy=\"48.07\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"90.45\" cy=\"51.93\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"90.09\" cy=\"55.76\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"89.36\" cy=\"59.55\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"88.27\" cy=\"63.25\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"86.84\" cy=\"66.82\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"85.07\" cy=\"70.25\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"82.99\" cy=\"73.49\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"80.61\" cy=\"76.52\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"77.95\" cy=\"79.31\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"75.04\" cy=\"81.84\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"71.90\" cy=\"84.07\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"68.56\" cy=\"86.00\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"65.05\" cy=\"87.60\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"61.41\" cy=\"88.86\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"57.66\" cy=\"89.77\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"53.85\" cy=\"90.32\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"50.00\" cy=\"90.50\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"46.15\" cy=\"90.32\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"42.34\" cy=\"89.77\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"38.59\" cy=\"88.86\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"34.95\" cy=\"87.60\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"31.44\" cy=\"86.00\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"28.10\" cy=\"84.07\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"24.96\" cy=\"81.84\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"22.05\" cy=\"79.31\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"19.39\" cy=\"76.52\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"17.01\" cy=\"73.49\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"14.93\" cy=\"70.25\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"13.16\" cy=\"66.82\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"11.73\" cy=\"63.25\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"10.64\" cy=\"59.55\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"9.91\" cy=\"55.76\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"9.55\" cy=\"51.93\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"9.55\" cy=\"48.07\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"9.91\" cy=\"44.24\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"10.64\" cy=\"40.45\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"11.73\" cy=\"36.75\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"13.16\" cy=\"33.18\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"14.93\" cy=\"29.75\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"17.01\" cy=\"26.51\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"19.39\" cy=\"23.48\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"22.05\" cy=\"20.69\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"24.96\" cy=\"18.16\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"28.10\" cy=\"15.93\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"31.44\" cy=\"14.00\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"34.95\" cy=\"12.40\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"38.59\" cy=\"11.14\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"42.34\" cy=\"10.23\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"46.15\" cy=\"9.68\" r=\"1.25\" fill=\"#ffd8ae\"/><circle cx=\"50\" cy=\"50\" r=\"35\" fill=\"none\" stroke=\"url(#wrR_bronze)\" stroke-width=\"2.2\"/><path d=\"M50 3l2.2 5.4 5.6.8-4.2 3.8 1.2 5.6L50 15.8l-4.8 2.8 1.2-5.6-4.2-3.8 5.6-.8z\" fill=\"url(#wrR_bronze)\" stroke=\"#4a2410\" stroke-width=\".8\"/></svg>"; }
/* ---------- Kopfleiste: Manna neben den Talenten ---------- */
const SM_GOLD_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="#fffbe8" stroke="#c9a24a" stroke-width=".9"><circle cx="8" cy="9" r="3.4"/><circle cx="15.8" cy="7.4" r="2.7"/><circle cx="12" cy="15.4" r="3.8"/><circle cx="18.4" cy="14.6" r="2.3"/><circle cx="6.2" cy="16.8" r="2"/></g><path d="M6.6 7.6a1.7 1.7 0 0 1 1.7-1M10.4 13.6a2.1 2.1 0 0 1 2-1.1" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round"/></svg>`;
const SM_ALBUM_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="smAlbG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a9bff"/><stop offset="1" stop-color="#1d4bb0"/></linearGradient></defs><rect x="4.5" y="2.2" width="16" height="19.6" rx="2" fill="#fff4d6" stroke="#1b2a55" stroke-width="1.1"/><rect x="3.2" y="1.6" width="15.8" height="19.8" rx="2.2" fill="url(#smAlbG)" stroke="#f2c14e" stroke-width="1.5"/><path d="M5.2 1.8v19.4" stroke="#13306f" stroke-width="1.6"/><circle cx="12" cy="11.4" r="5" fill="#13306f" stroke="#f2c14e" stroke-width="1.2"/><text x="12" y="13.7" text-anchor="middle" font-size="6.4" font-weight="900" font-family="Lexend, Arial, sans-serif" fill="#f2c14e">66</text></svg>`;
const SM_KRUG_SVG = `<svg class="sm-kr-ic" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="smKgK" x1="0" x2="1"><stop offset="0" stop-color="#8a5a12"/><stop offset=".45" stop-color="#fff0b0"/><stop offset="1" stop-color="#9a6614"/></linearGradient></defs><path d="M9.5 6.5h5c.2 1 .7 1.6 1.6 2.3 1.9 1.4 2.9 3.6 2.9 6.2 0 4.3-3 7-7 7.3-4-.3-7-3-7-7.3 0-2.6 1-4.8 2.9-6.2.9-.7 1.4-1.3 1.6-2.3z" fill="url(#smKgK)" stroke="#5a3a08" stroke-width="1.1" stroke-linejoin="round"/><path d="M8.6 6.5c.4-1.9 1.9-2.9 3.4-2.9s3 1 3.4 2.9z" fill="url(#smKgK)" stroke="#5a3a08" stroke-width="1"/><circle cx="12" cy="2.6" r="1.1" fill="#ffe48a" stroke="#5a3a08" stroke-width=".7"/><path d="M6.4 14.2c3.7 1.2 7.5 1.2 11.2 0" fill="none" stroke="#fffbe8" stroke-width="1.2"/></svg>`;
/* 10.4: NEU-Fähnchen an der Album-Kapsel bis zum Start der Weihnachts-Ausgabe von Biblionär (1. Advent 2026 = 29.11.);
   das Funkeln bleibt dauerhaft. edTag() kennt das Testdatum (localhost/Beta, Testlabor). */
const SM_NEU_BIS = "2026-11-28"; /* 10.88: NEU-Fähnchen ab 28.11. aus (Michael) */
/* 10.19: Wird eine Karte durch einen Krug besser, wandert die alte (schlechtere) Karte in ihr Tauschsäckchen – ab Do 19.11.2026 08:00 (= Krug-Tag) */
const SM_ALT_AB = Date.UTC(2026, 10, 19, 7, 0, 0);
function smAltInBeutel() { try { const t = (typeof BETA !== "undefined" && BETA) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? sessionStorage.getItem("bq-alt-test") : null; if (t === "aus") return false; if (t === "an") return true; } catch (e) {} return Date.now() >= SM_ALT_AB; }
const smNeuZeigen = () => { try { return (typeof edTag === "function" ? edTag() : dayNum(today())) < dayNum(SM_NEU_BIS); } catch (e) { return false; } };
function smHud(neu) {
  const b = $("hGoldBtn"); if (!b) return;
  $("hGold").textContent = typeof hudZahl === "function" ? hudZahl(smGold()) : smGold(); b.title = smGold().toLocaleString("de-DE") + " Manna"; b.setAttribute("aria-label", b.title + " – zum Sammelalbum");
  const kann = smKrugMoeglich() === "gold" || smGeschenkBereit();
  const p = $("tbKrug"); if (p) p.hidden = !kann;
  const nf = $("smNeu"); if (nf) nf.hidden = !smNeuZeigen();
  if (neu > 0) { b.classList.remove("sm-plus"); void b.offsetWidth; b.classList.add("sm-plus"); try { const r = b.getBoundingClientRect(); floatText("+" + neu + " Manna", r.left + r.width / 2, r.top + r.height + 18); } catch (e) {} }
}
/* Passt der Name nicht mehr neben die beiden Währungen, werden Laden- und Album-Symbol ausgeblendet (die Anzeigen bleiben antippbar).
   hudNameAnpassen (spiel.js) wird dafür umhüllt – so greift es auch, wenn die Schrift später nachlädt. */
const smNameOrig = hudNameAnpassen;
hudNameAnpassen = function () {
  if (!window.BQ_STAND && document.readyState === "loading") return; /* 10.163: Solange die Dateien laden, nicht messen (jede Messung rechnet die ganze Startseite durch) – bedienung.js holt es einmal nach */
  const hud = document.querySelector(".hud"), t = $("hTitle");
  if (!hud || !t || !t.clientWidth) return smNameOrig();
  hud.classList.remove("eng"); t.classList.remove("zwei"); t.parentElement.classList.remove("zweizeilig"); t.style.fontSize = "";
  /* 9.90: Reihenfolge – 1. Name einzeilig bis 13 px verkleinern, 2. bei Leerzeichen/Bindestrich zweizeilig, 3. erst dann Laden-/Album-Symbol ausblenden */
  const start = parseFloat(getComputedStyle(t).fontSize) || 19;
  const passt = () => { const r = document.createRange(); r.selectNodeContents(t); return r.getBoundingClientRect().width <= t.getBoundingClientRect().width - 0.5; }; /* 9.100: genau messen (Bruchteile eines Pixels → sonst „…“) */
  for (let px = start; px >= 13; px -= 0.5) { t.style.fontSize = px.toFixed(1) + "px"; if (passt()) return; }
  t.style.fontSize = "";
  const mehrteilig = /[\s-]/.test(t.textContent.trim());
  if (mehrteilig) { smNameOrig(); if (t.scrollWidth <= t.clientWidth + 1 && t.scrollHeight <= t.clientHeight + 1) return; }
  hud.classList.add("eng");
  if (mehrteilig) { smNameOrig(); return; }
  /* 9.100: Einwortige Namen nie mitten im Wort trennen – einzeilig bis 11 px, sonst „…“ */
  t.classList.remove("zwei"); t.parentElement.classList.remove("zweizeilig");
  for (let px = start; px >= 11; px -= 0.5) { t.style.fontSize = px.toFixed(1) + "px"; if (passt()) return; }
};
const smHudPlatz = () => hudNameAnpassen();
addEventListener("resize", () => { try { smHudPlatz(); } catch (e) {} });
try { document.fonts.ready.then(() => { try { smHudPlatz(); } catch (e) {} }); document.fonts.addEventListener("loadingdone", () => { try { smHudPlatz(); } catch (e) {} }); } catch (e) {}
[1500, 4000].forEach(ms => setTimeout(() => { try { smHudPlatz(); } catch (e) {} }, ms));
(function smHudBauen() {
  if (!smFrei()) { setTimeout(() => { try { smHudBauen(); renderHud(); } catch (e) {} }, Math.min(2147000000, SM_START - Date.now() + 1500)); return; } /* 10.0: erscheint um 08:00 auch bei offener App */
  const tal = $("hTalBtn"); if (!tal || $("hGoldBtn")) return;
  const b = document.createElement("button"); b.className = "pill hud-gold"; b.id = "hGoldBtn"; b.setAttribute("aria-label", "Manna – zum Sammelalbum");
  b.innerHTML = `${SM_GOLD_SVG}<span id="hGold">0</span><span class="hud-album" aria-hidden="true">${SM_ALBUM_SVG}</span><span class="tb-punkt" id="tbKrug" hidden aria-label="Ein Krug kann geöffnet werden"></span>`
    + `<span class="sm-funk f1" aria-hidden="true">✦</span><span class="sm-funk f2" aria-hidden="true">✦</span><span class="sm-neu" id="smNeu" hidden>NEU</span>`; /* 10.4: Funkeln immer, NEU bis zum 1. Advent */
  tal.insertAdjacentElement("afterend", b); /* 9.90: nebeneinander in #hKasse */
  b.onclick = () => { SFX.tap(); go(smGemischt() && smVoll() ? "personen" : "album"); };
  smHud(0); setTimeout(() => { try { smHudPlatz(); } catch (e) {} }, 300);
})();

/* ---------- Krug ziehen: nie doppelt, fehlende zuerst ----------
   1. Seltenheit würfeln (Garantie seit 10.14: Silberkrug mind. 1 Silber, jeder 7. Krug 1 Gold, Bronze-Krug ohne Garantie – mit der letzten Karte).
   2. Gibt es Bücher unter dieser Stufe, wird eines aufgewertet (bevorzugt genau eine Stufe darunter → fehlende Bronze zuerst).
   3. Sonst eine doppelte Karte dieser Stufe → Tauschbeutel. 4. Jedes Buch höchstens einmal pro Krug. */
function smWuerfeln(min, w) { w = w || SM_W; const o = []; let t = 0; for (let r = Math.max(1, min); r <= SM_MAX; r++) { o.push(r); t += w[r]; } let x = Math.random() * t; for (const r of o) { x -= w[r]; if (x <= 0) return r; } return o[o.length - 1]; }
function smZiehen(album, nr, w, sicher, genau, weiter) { /* weiter: auch bei lauter Goldkarten weiterziehen (Goldsack) */
  const res = [], used = {}, min = sicher != null ? sicher : nr % SM_TREUE === 0 ? SM_MAX : 2, z = l => l[Math.floor(Math.random() * l.length)];
  for (let k = 0; k < SM_KRUG_KARTEN; k++) {
    if (!weiter && album.every(s => s >= SM_MAX)) break;
    /* genau (10.41): die sichere Karte ist exakt diese Stufe; eine zufällige Goldkarte ersetzt die sichere Silberkarte nicht */
    const fehlt = genau ? !res.some(c => c.s === min) : !res.some(c => c.s >= min);
    const r = (min > 1 && k === SM_KRUG_KARTEN - 1 && fehlt) ? (genau ? min : smWuerfeln(min, w)) : smWuerfeln(1, w);
    const idx = album.map((s, i) => i).filter(i => !used[i]), frei = idx.filter(i => album[i] < r);
    if (frei.length) { const g = frei.filter(i => album[i] === r - 1), i = z(g.length ? g : frei); used[i] = 1; res.push({ i, s: r, v: album[i] }); album[i] = r; }
    else { const d = idx.filter(i => album[i] >= r); if (!d.length) continue; const i = z(d); used[i] = 1; res.push({ i, s: r, v: album[i], d: 1 }); }
  }
  return res.sort((a, b) => a.s - b.s || (b.d | 0) - (a.d | 0));
}
/* 10.5: normaler Krug (3 am Tag) – der Geschenk-Krug ist zusätzlich und zählt nicht mit */
function smKrugMoeglich() { if (!SM_WEITER && smVoll()) return "fertig"; if (smHeuteKruege() >= SM_KRUG_TAG) return "tag"; if (smGold() >= SM_KRUG_PREIS) return "gold"; return "arm"; }
function smGeschenkBereit() { return smGeschenke() > 0 && (SM_WEITER || !smVoll()); } /* Funktion (nicht const): smHud nutzt sie schon beim Laden */
/* Geschenk-Krug als geöffnet zählen; Ergebnis = Herkunft */
function smGeschenkNehmen(art) {
  const m = smInit();
  if (art === "geschenk") m.kga++;
  else if (art === "gbronze") m.kgb++;
  else if (smPreisZahl(1) > m.kgg) { m.kgg++; return "platz1"; }
  else if (smAdvKruege("gold") > m.kgad) { m.kgad++; return "advent"; }
  else { m.kgt++; return "truhe"; }
  return "";
}
function smKrugKaufen(wahl) {
  const istG = wahl === "geschenk" || SM_GESCH_ARTEN.includes(wahl);
  const art = istG ? (!smGeschenkBereit() ? "" : wahl !== "geschenk" && smGeschenkArten()[wahl] > 0 ? wahl : smGeschenkBest()) : smKrugMoeglich();
  if (!SM_GESCH_ARTEN.includes(art) && art !== "gold") return null;
  const m = smInit(), st = smKrugStand();
  if (art === "gold") { if (!st.t || st.n >= SM_KRUG_TAG) return null; m.kt = st.t; m.kn = st.n; } /* 10.26: nur mit gesichertem Krug-Tag */
  let q = "";
  if (art !== "gold") q = smGeschenkNehmen(art); else { m.ga += SM_KRUG_PREIS; m.kn++; } /* 10.5: Geschenk-Krug zählt nicht zu den 3 am Tag */
  m.kz++;
  const r2 = smRegel2(), sieben = m.kz % SM_TREUE === 0;
  /* sicher: Goldkrug 1 Gold; alter 7. Krug 1 Gold; Silberkrug und (ab 10.22) 7. Krug 1 Silber; Bronze-Krug nichts */
  const sicher = art === "ggold" || (sieben && !r2) ? SM_MAX : art === "geschenk" || sieben ? 2 : 0;
  const mix = smGemischt(), vor = mix ? undefined : m.album.slice(), genau = sicher === 2 && smRegel3(); /* 10.14: nur der Silberkrug hat 1 Silber sicher */
  const zug = mix ? saZiehen(m.kz, smGewichte(art, sieben, r2), sicher, genau) : smZiehen(m.album, m.kz, smGewichte(art, sieben, r2), sicher, genau, SM_WEITER);
  if (!mix) {
    zug.forEach(c => { if (!c.d) return; if (c.s < SM_MAX) m.be[c.s] = (m.be[c.s] | 0) + 1; else smGoldsackDazu(c.i); });
    if (smAltInBeutel()) zug.forEach(c => { if (!c.d && c.v > 0 && c.v < SM_MAX) { m.be[c.v] = (m.be[c.v] | 0) + 1; c.a = 1; } }); /* 10.19: alte Karte → Säckchen */
  }
  m.offen = { z: zug, vor, nr: m.kz, art, r2: r2 ? 1 : 0, q, mix: mix ? 1 : undefined }; /* Ergebnis wird VOR der Animation gespeichert – Schließen der App würfelt nichts neu */
  save(); smHud(0); lbSync();
  return m.offen;
}

/* 9.92: kurze Buchnamen für das kleine Album beim Einsortieren */
const SM_KURZ = { "Klagelieder": "Klagel.", "Apostelgeschichte": "Apg.", "1. Thessalonicher": "1. Thess.", "2. Thessalonicher": "2. Thess.", "Offenbarung": "Offenb.",
  "1. Korinther": "1. Kor.", "2. Korinther": "2. Kor.", "1. Chronik": "1. Chron.", "2. Chronik": "2. Chron.", "1. Timotheus": "1. Tim.", "2. Timotheus": "2. Tim.",
  "Philipper": "Philipper", "Hoheslied": "Hoheslied", "1. Johannes": "1. Joh.", "2. Johannes": "2. Joh.", "3. Johannes": "3. Joh.", "Zephanja": "Zephanja", "Habakuk": "Habakuk" };
const smZugText = zug => { const neu = zug.filter(c => !c.d && !c.v).length, besser = zug.filter(c => !c.d && c.v).length, d = zug.filter(c => c.d).length;
  return [neu ? `<b>${neu} neu</b>` : "", besser ? `${besser} verbessert` : "", d ? `${d} doppelt` : "", zug.some(c => c.a) ? `${zug.filter(c => c.a).length} alte ins Säckchen` : ""].filter(Boolean).join(" · "); };
const smKurz = n => SM_KURZ[n] || (n.length > 10 ? n.replace(/^(\d\.\s?)?(.{4}).*$/, "$1$2.") : n);
/* ---------- Gruppen komplett → Talente (einmal je Gruppe und Stufe) ---------- */
function smGruppenPruefen() {
  const m = smInit(), neu = [];
  GROUPS.forEach((g, gi) => {
    const idx = ALL.map((b, i) => b.gi === gi ? i : -1).filter(i => i >= 0), minS = Math.min(...idx.map(i => m.album[i]));
    for (let s = 1; s <= minS; s++) { const key = gi + "-" + s; if (!m.lohn.includes(key)) { m.lohn.push(key); neu.push({ gi, s }); smGoldGeben(SM_GRUPPEN_LOHN[s] || 0); } } /* 10.5: Manna statt Talente */ /* 9.93: Beta – keine echten Talente */
  });
  if (neu.length) save();
  return neu;
}

/* ---------- Karten-HTML ---------- */
const SM_BUCH = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.5C6.5 3.6 9.5 3.6 12 5c2.5-1.4 5.5-1.4 8-.5V19c-2.5-.9-5.5-.9-8 .5-2.5-1.4-5.5-1.4-8-.5z" fill="#fff8e0" stroke="#1b2a55" stroke-width="1.3" stroke-linejoin="round"/><path d="M12 5v14.5" stroke="#1b2a55" stroke-width="1.3"/></svg>`;
/* 9.96: Stil 2 – Karte in der Gruppenfarbe, Motiv als Linienzeichnung im Metall der Stufe (karten-motive.js);
   Silber: Silberrahmen + Lichtschein, Gold: Goldrahmen + Lichtschein + Funkeln (Motiv nur leicht leuchtend, damit es erkennbar bleibt) */
const SM_GLAS = ["#ff9a52", "#ff5f4f", "#6fe05a", "#b48cff", "#e88cf0", "#5cb8ff", "#ff7fa8", "#3fdcc0"];
const smFenster = (i, s) => typeof KARTEN_MOTIV !== "undefined" && KARTEN_MOTIV[i]
  ? `<span class="smk-bild" aria-hidden="true"><svg viewBox="0 0 64 64">${KARTEN_MOTIV[i]}</svg></span>${s >= 2 ? `<span class="smk-glanz" aria-hidden="true"></span>` : ""}${s >= 3 ? `<span class="smk-fk f1" aria-hidden="true">✦</span><span class="smk-fk f2" aria-hidden="true">✦</span><span class="smk-fk f3" aria-hidden="true">✦</span>` : s === 2 ? `<span class="smk-fk f1" aria-hidden="true">✧</span>` : ""}`
  : `<span class="smk-band">${SM_BUCH}</span>`;
function smKarteHtml(i, s, extra) {
  const b = ALL[i], lang = b.b.length > 9 ? " lang" : "";
  if (!s) return `<span class="smk grau" data-i="${i}"><span class="smk-in"><span class="smk-fr">?</span><span class="smk-nm${lang}">${esc(b.b)}</span></span></span>`;
  return `<span class="smk" data-i="${i}" data-s="${s}" style="--rc:${SM_RC[s]};--gc:${smGc(i)};--gl:${SM_GLAS[b.gi] || "#7fc8ff"}"><span class="smk-in">${smFenster(i, s)}${extra || ""}<span class="smk-nm${lang}">${esc(b.b)}</span><span class="smk-gr">${esc(GROUPS[b.gi].name)}</span><span class="smk-st">${SM_STUFE[s]}</span></span></span>`;
}

/* ---------- Ansicht: Sammelalbum ---------- */
/* Krug-Bühne und Tauschen gelten für mehrere Alben. A beschreibt das Album (Vorgabe: die 66 Bücher, gemischte Krüge: SA_KRUG in album.js) */
const SM_BUECHER = { id: "album", goldsack: true, wahl: ".smk", ruecken: "<b>66</b>", init: () => smInit(), karte: (i, s, x) => smKarteHtml(i, s, x), name: i => ALL[i].b, beutel: r => smBeutel(r), danach: () => { smNeuBanner(smGruppenPruefen()); smHud(0); } };
let smWahl = 0; /* Tauschen: Stufe, deren Karte gerade gewählt wird */
const SM_SACK = `<svg class="sack" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="60" rx="19" ry="3" fill="#0006"/><path class="sk-k" d="M21 24C9 31 7 54 18 58.5h28C57 54 55 31 43 24z"/><path d="M17 33c-2 7-1 15 3 20" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".35"/><path class="sk-k2" d="M21 24l-4-9c5 2 9 3 15 3s10-1 15-3l-4 9c-7 3-15 3-22 0z"/><path d="M19.5 22.5c8 3.6 17 3.6 25 0" fill="none" stroke="#3a2410" stroke-width="3" stroke-linecap="round"/><path d="M19.5 22.5c8 3.6 17 3.6 25 0" fill="none" stroke="#e8c27a" stroke-width="1.4" stroke-linecap="round"/><path d="M33 25.5c3 4 6 6 9 6M33 25.5c-1 4-3 7-6 8" fill="none" stroke="#e8c27a" stroke-width="1.6" stroke-linecap="round"/><circle cx="33" cy="25.5" r="2.2" fill="#e8c27a" stroke="#3a2410" stroke-width="1"/><path class="sk-m" d="M32 37l2.6 5.3 5.8.8-4.2 4.1 1 5.8L32 50.3 26.8 53l1-5.8-4.2-4.1 5.8-.8z"/></svg>`;
/* Goldsack: goldener Sack mit Stern-Münze und Goldkarten, die oben herausschauen */
const SM_GOLDSACK = `<svg class="sack" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="60" rx="19" ry="3" fill="#0006"/><path d="M21 24C9 31 7 54 18 58.5h28C57 54 55 31 43 24z" fill="#ffc42e" stroke="#7a4a00" stroke-width="1.6" stroke-linejoin="round"/><path d="M44.5 27C54 35 54.5 52 45.5 57.7H30C44 55 48 42 44.5 27z" fill="#e58f00" opacity=".6"/><path d="M17 33c-2 7-1 15 3 20" fill="none" stroke="#fffbe0" stroke-width="3" stroke-linecap="round" opacity=".9"/><path d="M21 24l-4-9c5 2 9 3 15 3s10-1 15-3l-4 9c-7 3-15 3-22 0z" fill="#ffe36b" stroke="#7a4a00" stroke-width="1.6" stroke-linejoin="round"/><path d="M19.5 22.5c8 3.6 17 3.6 25 0" fill="none" stroke="#7a4a00" stroke-width="3.4" stroke-linecap="round"/><path d="M19.5 22.5c8 3.6 17 3.6 25 0M33 25.5c3 4 6 6 9 6M33 25.5c-1 4-3 7-6 8" fill="none" stroke="#fff6cf" stroke-width="1.6" stroke-linecap="round"/><circle cx="33" cy="25.5" r="2.2" fill="#fff6cf" stroke="#7a4a00" stroke-width="1"/><path d="M32 37l2.6 5.3 5.8.8-4.2 4.1 1 5.8L32 50.3 26.8 53l1-5.8-4.2-4.1 5.8-.8z" fill="#fffbe0" stroke="#7a4a00" stroke-width="1.3" stroke-linejoin="round"/></svg>`;
const SM_SIEGEL_SVG = `<svg class="smt-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#f2c14e" stroke="#7a4c0e" stroke-width="1.4"/><circle cx="12" cy="12" r="6.2" fill="none" stroke="#fff3b8" stroke-width="1" stroke-dasharray="1.6 1.4"/><path d="M12 7.6l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z" fill="#fff8d6" stroke="#a8781a" stroke-width=".6"/></svg>`;
/* 10.28: Farben passend zur Belohnung – Treue-Siegel silbern (jeder 7. Krug = Silberkrug), Geschenk golden (jede 7. Schatztruhe = Goldkrug) */
const SM_SIEGEL_SILBER_SVG = `<svg class="smt-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#d3dde8" stroke="#3e4a5a" stroke-width="1.4"/><circle cx="12" cy="12" r="6.2" fill="none" stroke="#ffffff" stroke-width="1" stroke-dasharray="1.6 1.4"/><path d="M12 7.6l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z" fill="#ffffff" stroke="#7d8a9c" stroke-width=".6"/></svg>`;
const SM_GESCHENK_GOLD_SVG = `<svg class="smt-ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="1.8" fill="#f2c14e" stroke="#7a4c0e" stroke-width="1.3"/><rect x="3" y="7" width="18" height="4" rx="1.4" fill="#ffe08a" stroke="#7a4c0e" stroke-width="1.3"/><path d="M12 7v13" stroke="#fff8d6" stroke-width="2.4"/><path d="M12 7c-2-3-6-3-5-.5 .6 1.4 3.4.8 5 .5zm0 0c2-3 6-3 5-.5-.6 1.4-3.4.8-5 .5z" fill="#fff8d6" stroke="#a8781a" stroke-width=".9"/></svg>`;
const SM_GESCHENK_SVG = `<svg class="smt-ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="1.8" fill="#c3cedb" stroke="#2f3642" stroke-width="1.3"/><rect x="3" y="7" width="18" height="4" rx="1.4" fill="#eef3f9" stroke="#2f3642" stroke-width="1.3"/><path d="M12 7v13" stroke="#f2c14e" stroke-width="2.4"/><path d="M12 7c-2-3-6-3-5-.5 .6 1.4 3.4.8 5 .5zm0 0c2-3 6-3 5-.5-.6 1.4-3.4.8-5 .5z" fill="#f2c14e" stroke="#7a4c0e" stroke-width=".9"/></svg>`;
function smBeutelHtml() {
  return `<div class="sm-beutel">${[1, 2].map(r => { const n = smBeutel(r), voll = n >= SM_TAUSCH[r];
    return `<button class="sm-bz${voll ? " voll" : ""}" data-tausch="${r}" style="--c:${SM_RC[r]}" aria-label="${SM_STUFE[r]}-Säckchen: ${n} von ${SM_TAUSCH[r]}${voll ? " – tauschen" : ""}">${SM_SACK}<span class="pk">${Array.from({ length: SM_TAUSCH[r] }, (_, k) => `<i class="${k < n ? "an" : ""}"></i>`).join("")}</span><span class="sm-bz-t"><b class="bz-n">${smSackZahl(n)}</b> ${SM_STUFE[r]}</span><small>${n >= 2 * SM_TAUSCH[r] ? `${Math.floor(n / SM_TAUSCH[r])}× tauschen` : `${SM_TAUSCH[r]} → 1 ${SM_STUFE[r + 1]}`}</small></button>`; }).join("")}</div>`;
}
VIEWS.album = () => {
  if (!smFrei()) { go("home"); return; }
  if (smGemischt()) { saAnsicht("b"); return; } /* 10.153: gemeinsames Album mit den Personen */
  const m = smInit();
  if (m.offen) { smKrugBuehne(m.offen, true); }
  const art = smKrugMoeglich(), gold = smGold(), heute = smHeuteKruege(), bisGold = SM_TREUE - (m.kz % SM_TREUE); /* der nächste Krug hat die Nummer kz+1; jeder 7. ist sicher Gold */
  const nochT = SM_TRUHEN_GESCHENK - (m.tz % SM_TRUHEN_GESCHENK);
  /* 10.5: Krug-Karte – drei Krüge des Tages, geöffnete mit Haken; bei 3/3 grün „Heute erledigt“ */
  const fertigTag = art === "tag";
  const gesch = smGeschenkBereit(), gN = smGeschenke();
  const kruege = [0, 1, 2].map(i => { const auf = i < heute, bereit = !auf && i === heute && art === "gold";
    const istTreue = !auf && (m.kz + 1 + (i - heute)) % SM_TREUE === 0;
    return `<span class="smt-krug${auf ? " auf" : bereit ? " bereit" : ""}${istTreue ? " treue" + (smRegel2() ? " s7" : "") : ""}">${smKrugIc(istTreue ? smSiebterStil() : "bronze")}<small>${auf ? "geöffnet" : bereit ? "bereit" : SM_KRUG_PREIS + " Manna"}</small></span>`; }).join("")
    + (gesch ? `<button class="smt-krug geschenk g-${SM_GESCH_STIL[smGeschenkBest()] || "silber"}" id="smGeschenkKn" aria-label="Geschenk-Krug öffnen">${smKrugIc(smGeschenkBest() === "ggold" || ((m.kz + 1) % SM_TREUE === 0 && !smRegel2()) ? "gold" : SM_GESCH_STIL[smGeschenkBest()] === "bronze" && (m.kz + 1) % SM_TREUE !== 0 ? "bronze" : "silber")}<small>Geschenk${gN > 1 ? " ×" + gN : ""}</small></button>` : "");
  const ohneZeit = fertigTag && !smKrugStand().t; /* 10.26: offline und noch kein Krug-Tag bekannt */
  const aktion = fertigTag ? `<p class="smt-fertig">${ohneZeit ? "Für neue Krüge kurz mit dem Internet verbinden" : "Neue Krüge " + smNeueKruegeText()}</p>`
    : art === "arm" ? `<button class="smt-los arm" id="smMannaLos">Noch ${SM_KRUG_PREIS - gold} Manna – spiel eine Runde</button>`
    : art === "fertig" ? "" : `<button class="smt-los" id="smKrugKn">${smKrugIc((m.kz + 1) % SM_TREUE === 0 ? smSiebterStil() : "bronze")}Krug öffnen · ${SM_KRUG_PREIS} Manna</button>`;
  const krugKarte = art === "fertig" ? `<p class="sm-hinw">Alle 66 Karten in Gold – dein Album ist vollendet!</p>`
    : `<div class="smt-karte${fertigTag ? " fertig" : ""}"><div class="smt-kopf"><b>${ohneZeit ? "Kein Internet" : fertigTag ? "Heute erledigt ✓" : "Krüge heute"}</b><button class="smt-manna" id="smMannaInfo" aria-label="Manna – was ist das?">${SM_GOLD_SVG}${gold}</button></div>
      <div class="smt-kruege${gesch ? " vier" : ""}">${kruege}</div>${aktion}${gesch ? `<p class="smt-gesch">${({ ggold: "Goldener", geschenk: "Silberner", gbronze: "Bronzener" })[smGeschenkBest()] || "Silberner"} Geschenk-Krug zusätzlich – antippen!</p>` : ""}</div>`;
  const punkte = (n, an) => `<span class="smt-pk">${Array.from({ length: n }, (_, i) => `<i class="${i < an ? "an" : ""}"></i>`).join("")}</span>`;
  const leiste = `<div class="smt-leiste fuenf">
    <button class="smt-ziel${smRegel2() ? " gr" : ""}" id="smTreueInfo" aria-label="Treue-Siegel: noch ${bisGold} Krüge bis zum ${smRegel2() ? "Silberkrug" : "Treue-Krug"}">${smRegel2() ? smKrugIc("silber") : SM_SIEGEL_SVG}${punkte(SM_TREUE, SM_TREUE - bisGold)}</button>
    <button class="smt-ziel${smRegel2() ? "" : " gr"}" id="smGeschenkInfo" aria-label="${smRegel2() ? "Goldkrug" : "Geschenk-Krug"}: noch ${nochT} Schatztruhen">${smRegel2() ? smKrugIc("gold") : SM_GESCHENK_SVG}${punkte(SM_TRUHEN_GESCHENK, SM_TRUHEN_GESCHENK - nochT)}</button>
    ${[1, 2].map(r => { const n = smBeutel(r), voll = n >= SM_TAUSCH[r];
      return `<button class="smt-sack${voll ? " voll" : ""}" data-tausch="${r}" style="--c:${SM_RC[r]}" aria-label="${SM_STUFE[r]}-Säckchen: ${n} Karten">${SM_SACK}<b class="bz-n" data-n="${SM_TAUSCH[r]}">${smSackText(n, SM_TAUSCH[r])}</b></button>`; }).join("")}
    <button class="smt-sack goldsack${smGoldsack() ? " da" : ""}" data-tausch="${SM_MAX}" style="--c:${SM_RC[SM_MAX]}" aria-label="Goldsack: ${smGoldsack()} doppelte Goldkarten">${SM_GOLDSACK}<b class="bz-n">${smSackZahl(smGoldsack())}</b></button></div>`;
  const knopf = "", treue = "", truhe = "";
  const knopfAlt = art === "fertig" ? `<p class="sm-hinw">Alle 66 Karten in Gold – dein Album ist vollendet!</p>`
    : `<button class="sm-krug-kn${art === "gold" || art === "geschenk" ? "" : " aus"}" id="smKrugKn">${smKrugIc(art === "geschenk" ? "silber" : (m.kz + 1) % SM_TREUE === 0 ? smSiebterStil() : "bronze")}<span><b>${art === "geschenk" ? "Geschenk-Krug öffnen" : "Krug öffnen"}</b><small>${art === "geschenk" ? `${smGeschenke()} ${smGeschenke() === 1 ? "Geschenk" : "Geschenke"} bereit` : art === "tag" ? "Heute schon 3 Krüge – morgen wieder" : art === "arm" ? `Noch ${SM_KRUG_PREIS - gold} Manna – spiel eine Runde!` : `${SM_KRUG_KARTEN} Karten · ${SM_KRUG_PREIS} Manna`}</small></span>${art === "gold" ? `<i class="sm-preis">${SM_GOLD_SVG}${SM_KRUG_PREIS}</i>` : ""}</button>`;
  const gruppen = GROUPS.map((g, gi) => { const idx = ALL.map((b, i) => b.gi === gi ? i : -1).filter(i => i >= 0), n = idx.filter(i => m.album[i] > 0).length;
    return `<section class="sm-gruppe"><div class="sm-gk"><b>${esc(g.name)}</b><span>${n} / ${idx.length}</span></div><div class="sm-raster">${idx.map(i => smKarteHtml(i, m.album[i])).join("")}</div></section>`; }).join("");
  screen.innerHTML = `${bereichKopf("home", { ic: "book", t: "Sammelalbum", sub: smKopfStufen() })}
    ${SM_WEITER && smVoll() ? `<p class="sm-hinw">Alle 66 Karten in Gold – dein Album ist vollendet! Neues Gold sammelst du im Goldsack.</p>` : ""}
    ${krugKarte}
    ${leiste}
    <p class="sm-hinw sm-wahl" id="smWahl" hidden></p>
    ${gruppen}
`; /* 10.4: Teilen-Knopf und Erklärtext entfernt */
  { const med = screen.querySelector(".bk-med"); if (med) med.innerHTML = SM_ALBUM_SVG; } /* 9.88: Album-Buch mit „66“ */
  wireGo();
  const kk = $("smKrugKn"); if (kk) kk.onclick = () => { if (kk.classList.contains("aus")) { SFX.tap(); return; } SFX.tap(); const o = smKrugKaufen(); if (o) smKrugBuehne(o, false); };
  const gk = $("smGeschenkKn"); if (gk) gk.onclick = () => { SFX.tap(); const o = smKrugKaufen("geschenk"); if (o) smKrugBuehne(o, false); };
  /* 10.5: Erklärungen erst beim Antippen */
  const info = (t, x) => { SFX.tap(); modal(`<div class="smt-info"><h2>${t}</h2>${x}</div><button class="btn primary" data-close>Verstanden</button>`).dataset.frei = "1"; };
  if ($("smMannaLos")) $("smMannaLos").onclick = () => { SFX.tap(); go("spielen"); };
  $("smMannaInfo") && ($("smMannaInfo").onclick = () => info(`${SM_GOLD_SVG} ${gold} Manna`, `<p>Mit ${SM_KRUG_PREIS} Manna öffnest du einen goldenen Krug mit ${SM_KRUG_KARTEN} Karten – bis zu ${SM_KRUG_TAG} Krüge am Tag. Neue Krüge gibt es jeden Morgen um ${SM_KRUG_STUNDE} Uhr.</p><div class="smt-manna-l">${[["+1", "Runde ab 30 Sek., +1 bei 80 % richtig (nicht Lektionen, Lernvers)"], ["+1", "je 10 richtig sortierte Bücher in Lektionen"], ["+1", "je 10 richtige Antworten beim Lernvers"], ["+1", "je 10 richtige Antworten im Quiz (Leseplan, Regenbogen)"], ["+1", "Duell gesendet oder angenommen"], ["+2", "Duell gewonnen (Remis: +1 für beide)"], ["+1", "Tagesaufgabe"], ["+" + SM_TRUHE_MANNA, "Schatztruhe"], ["+2", "Abzeichen, Siegel, Biblionär der Woche"], ["+3", "Treue Woche, Level-Aufstieg"], ["+" + SM_QUIZ_MANNA, "Quiz bestanden (Leseplan, Regenbogen)"], ["+5", "Lernvers gemeistert, Menschenfischer"]].map(([z, t]) => `<b>${z}</b><span>${t}</span>`).join("")}</div><p>Sparen geht ohne Grenze.</p>`));
  $("smTreueInfo").onclick = () => info(smRegel2() ? "Silberkrug" : "Treue-Siegel", (smRegel2() ? `<p class="smt-kurz">Jeder <b>${SM_TREUE}. Krug</b> wird ein <b>Silberkrug</b>:<br>1 Silberkarte sicher,<br>doppelte Silber-Chance (40 %).</p>` : `<p>Jeder <b>${SM_TREUE}. Krug</b> ist ein goldener Treue-Krug: eine Goldkarte ist sicher dabei, und die Chance auf weitere Goldkarten ist <b>doppelt so hoch</b> (Gold 10 %).</p>`) + `<p>${bisGold === 1 ? "Der <b>nächste Krug</b> ist es!" : `Noch <b>${bisGold} Krüge</b>.`}</p>`);
  $("smGeschenkInfo").onclick = () => info(smRegel2() ? "Goldkrug" : "Geschenk-Krug", smRegel2() ? `<p class="smt-kurz">Jede <b>${SM_TRUHEN_GESCHENK}. Truhe</b> schenkt einen <b>Goldkrug</b>:<br>1 Goldkarte sicher,<br>doppelte Gold-Chance (10 %).</p><p>${nochT === 1 ? "Die <b>nächste Truhe</b> ist es!" : `Noch <b>${nochT} Truhen</b>.`}</p>` : `<p>Jede <b>${SM_TRUHEN_GESCHENK}. Schatztruhe</b> (alle 3 Tagesaufgaben geschafft) schenkt dir einen silbernen Geschenk-Krug – ohne Manna und <b>zusätzlich</b> zu den 3 Krügen am Tag. Im Silberkrug ist <b>1 Silberkarte sicher</b>, und die Chance auf Silber ist <b>doppelt so hoch</b> (Silber 40 %). Normale Krüge sind aus Bronze, jeder ${SM_TREUE}. Krug ist ein goldener Treue-Krug.</p><p>Noch <b>${nochT} Schatztruhen</b> bis zum nächsten Geschenk.</p>`);
  screen.querySelectorAll("[data-tausch]").forEach(b => b.onclick = () => smTauschStart(+b.dataset.tausch));
  screen.querySelectorAll(".smk").forEach(k => k.onclick = () => { if (smWahl) return smTauschWahl(+k.dataset.i); smKarteZeigen(+k.dataset.i); });
  if ($("smTeilen")) $("smTeilen").onclick = () => { SFX.tap(); smTeilenAlbum(); };
  smWahl = 0;
  if (!m.tour && !m.offen) setTimeout(smTour, 450);
};
function smKarteZeigen(i) {
  const mix = smGemischt(), s = mix ? saStufe("b", i) : smInit().album[i], T = ALBUM_TEXT[i] || {}, b = ALL[i];
  /* 9.94: ab Bronze alle Infos (Gruppe, Kapitel, Kernaussage, Verfasser, Schlüsselstelle) */
  const info = !s ? `<p class="muted">Noch nicht gefunden – diese Karte steckt in einem der Krüge.</p>`
    : `<dl class="sm-info"><dt>Gruppe</dt><dd>${esc(GROUPS[b.gi].name)} · ${b.t === "AT" ? "Altes" : "Neues"} Testament</dd><dt>Kapitel</dt><dd>${T.k}</dd>
      <dt>Worum es geht</dt><dd>${esc(T.t)}</dd><dt>Verfasser</dt><dd>${esc(T.v)}</dd>
      <dt>Schlüsselstelle</dt><dd><b>${esc(T.s)}</b> – ${esc(T.z)}</dd></dl>
      ${s < SM_MAX ? `<p class="small muted" style="margin:6px 0 0">Nächste Stufe: ${SM_STUFE[s + 1]} – über Krüge oder den Tauschbeutel.</p>` : ""}`;
  modal(`<div class="sm-gross">${smKarteHtml(i, s)}</div>${info}<button class="btn primary" data-close="1">Schließen</button>`).dataset.frei = "1";
}

/* ---------- Tauschen ---------- */
/* Goldsack öffnen (10.176, MiDo): ein gemeinsamer Topf. Er zeigt eine neutrale Goldkarte mit der Anzahl, nicht die einzelnen Karten */
const smGoldTopf = n => n ? `<div class="gs-topf"><span class="gs-karte" role="img" aria-label="${n} ${n === 1 ? "Goldkarte" : "Goldkarten"}"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 8l7.2 14.8 16.3 2.3-11.8 11.4 2.8 16.2L32 45l-14.5 7.7 2.8-16.2L8.5 25.1l16.3-2.3z"/></svg></span><b>×${n}</b></div>` : "";
function smGoldsackZeigen() {
  const n = smGoldsack();
  const wie = smVoll() ? `Jede Goldkarte aus einem Krug kommt hier hinein. ${SM_TAUSCH[2]} Silberkarten aus dem Säckchen tauschst du gegen 1 Goldkarte.` : `Hier landet jede Goldkarte, die du schon hast. Krüge schenken dir zuerst fehlende Karten – richtig voll wird der Sack, wenn dein Album ganz in Gold ist.`;
  modal(`<div class="smt-info gs-info"><h2>${SM_GOLDSACK} Goldsack</h2><p><b>${n}</b> ${n === 1 ? "doppelte Goldkarte" : "doppelte Goldkarten"}</p>${smGoldTopf(n)}<p class="small muted">${wie}</p></div><button class="btn primary" data-close>Schließen</button>`).dataset.frei = "1";
}
function smTauschStart(r) {
  if (r === SM_MAX) { SFX.tap(); return smGoldsackZeigen(); }
  SFX.tap();
  const n = smBeutel(r), N = SM_TAUSCH[r];
  if (n < N) { modal(`<div class="smt-info"><h2>${SM_STUFE[r]}-Säckchen · ${n}/${N}</h2><p>Doppelte ${SM_STUFE[r]}karten landen hier – und deine alte ${SM_STUFE[r]}karte, wenn ein Krug dir dieselbe Karte besser schenkt. Mit <b>${N} doppelten</b> machst du eine deiner ${SM_STUFE[r]}karten zu <b>${SM_STUFE[r + 1]}</b> – welche, wählst du selbst.</p><p>Noch <b>${N - n}</b> bis zum Tausch.</p></div><button class="btn primary" data-close>Verstanden</button>`).dataset.frei = "1"; return; }
  const m = smInit(), inSack = SM_WEITER && r + 1 === SM_MAX && smVoll(); /* Album voll: die neue Goldkarte kommt in den Goldsack */
  const wahl = m.album.map((s, i) => s === r ? i : -1).filter(i => i >= 0);
  if (inSack) { m.ba[r] += N; smGoldsackDazu(0); save(); SFX.right(3); toast(`${SM_GOLDSACK}<b>${N} Silber → 1 Gold im Goldsack</b>`); go("album"); return; } /* 10.176: neutraler Topf, keine Karte auswählen */
  if (!wahl.length) { /* keine Karte genau dieser Stufe: in das nächste Säckchen */
    m.ba[r] += N; if (r + 1 < SM_MAX) m.be[r + 1] = (m.be[r + 1] | 0) + 1; else { m.ba[r] -= N; toast("Du hast gerade keine Silberkarte, die Gold werden kann."); save(); return; } save(); toast(`${N} ${SM_STUFE[r]} → 1 ${SM_STUFE[r + 1]} im Säckchen`); go("album"); return;
  }
  smWahl = r;
  screen.querySelectorAll(".smk").forEach(k => k.classList.toggle("waehlbar", wahl.includes(+k.dataset.i)));
  const h = $("smWahl"); h.hidden = false; h.innerHTML = `Tippe eine <b>${SM_STUFE[r]}karte</b> an – sie wird <b>${SM_STUFE[r + 1]}</b>. <button class="sm-abbr" id="smAbbr">Abbrechen</button>`;
  $("smAbbr").onclick = () => go("album");
  h.scrollIntoView({ behavior: "smooth", block: "center" });
}
function smTauschWahl(i) {
  const m = smInit(), r = smWahl; if (!r || m.album[i] !== r || smBeutel(r) < SM_TAUSCH[r]) return;
  smWahl = 0; m.ba[r] += SM_TAUSCH[r]; m.album[i] = r + 1; save();
  const neu = smGruppenPruefen();
  smVerschmelzen(r, i, () => { smNeuBanner(neu); go("album"); });
}

/* ---------- Krug-Bühne (Auspack-Animation) ---------- */
/* 10.13: Wachssiegel des Treue-Krugs (zwei Hälften, die beim Öffnen auseinanderfliegen) */
const SM_SIEGEL_HTML = `<div class="sm-siegel" aria-hidden="true"><svg viewBox="0 0 64 74"><defs><radialGradient id="smSgW" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".55" stop-color="#c21f2c"/><stop offset="1" stop-color="#6e0d15"/></radialGradient><linearGradient id="smSgG" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fff3b8"/><stop offset=".5" stop-color="#f2c14e"/><stop offset="1" stop-color="#8a5a12"/></linearGradient></defs>
  <g class="sg-band"><path d="M22 50l-8 22 9-5 5 7 4-22z" fill="#b01c28" stroke="#5a0a10" stroke-width="1"/><path d="M42 50l8 22-9-5-5 7-4-22z" fill="#b01c28" stroke="#5a0a10" stroke-width="1"/></g>
  <g class="sg-l"><path d="M32 6C18 6 6 17 6 31s12 25 26 25l-4-8 6-8-7-8 6-9-4-7z" fill="url(#smSgW)" stroke="url(#smSgG)" stroke-width="2.4" stroke-linejoin="round"/></g>
  <g class="sg-r"><path d="M32 6c14 0 26 11 26 25S46 56 32 56l-4-8 6-8-7-8 6-9-4-7z" fill="url(#smSgW)" stroke="url(#smSgG)" stroke-width="2.4" stroke-linejoin="round"/></g>
  <g class="sg-z"><circle cx="32" cy="31" r="17" fill="none" stroke="url(#smSgG)" stroke-width="1.6" stroke-dasharray="2 2.2"/><text x="32" y="40" text-anchor="middle" font-size="25" font-weight="900" font-family="Georgia,serif" fill="url(#smSgG)" stroke="#5a0a10" stroke-width=".6">7</text></g>
  <path d="M20 18c3-4 8-6 12-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".55"/></svg></div>`;
const SM_KRUG_GROSS = `<svg viewBox="0 0 120 150" aria-hidden="true"><defs><radialGradient id="smGlut" cx="50%" cy="55%" r="55%"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient><linearGradient id="smGk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5a12"/><stop offset=".22" stop-color="#e9b94a"/><stop offset=".42" stop-color="#fff0b0"/><stop offset=".6" stop-color="#f2c14e"/><stop offset="1" stop-color="#7a4c0e"/></linearGradient><linearGradient id="smGd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9a6614"/><stop offset=".45" stop-color="#fff2bf"/><stop offset="1" stop-color="#8a5a12"/></linearGradient></defs>
  <ellipse class="smj-glut" cx="60" cy="88" rx="64" ry="72" fill="url(#smGlut)"/>
  <path d="M44 34h32c1 5 3 8 8 12 10 8 16 20 16 36 0 30-18 52-40 54-22-2-40-24-40-54 0-16 6-28 16-36 5-4 7-7 8-12z" fill="url(#smGk)" stroke="#5a3a08" stroke-width="2" stroke-linejoin="round"/>
  <path d="M24 56c-12 2-14 22-2 28M96 56c12 2 14 22 2 28" fill="none" stroke="url(#smGk)" stroke-width="6" stroke-linecap="round"/>
  <path d="M22 78c24 7 52 7 76 0" fill="none" stroke="#7a4c0e" stroke-width="7" opacity=".55"/><path d="M22 78c24 7 52 7 76 0" fill="none" stroke="#ffe48a" stroke-width="2.2"/>
  <g fill="#fffbe8" stroke="#a8781a" stroke-width=".7"><circle cx="40" cy="82.5" r="2.4"/><circle cx="50" cy="84" r="2.4"/><circle cx="60" cy="84.5" r="2.6"/><circle cx="70" cy="84" r="2.4"/><circle cx="80" cy="82.5" r="2.4"/></g>
  <path d="M40 58c-8 10-10 26-6 42" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/>
  <rect x="42" y="27" width="36" height="9" rx="3" fill="url(#smGd)" stroke="#5a3a08" stroke-width="1.6"/>
  <g class="smj-deckel"><path d="M38 27c2-9 12-13 22-13s20 4 22 13z" fill="url(#smGd)" stroke="#5a3a08" stroke-width="1.8" stroke-linejoin="round"/><circle cx="60" cy="10" r="5" fill="url(#smGd)" stroke="#5a3a08" stroke-width="1.5"/><path d="M60 4.5l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z" fill="#fff"/></g></svg>`;
/* 10.14: Krug in Bronze / Silber / Gold – Farben und Verlaufs-IDs werden aus dem goldenen Krug umgesetzt */
const SM_KRUG_FARBEN = {
  silber: { "#8a5a12": "#4a5464", "#e9b94a": "#a9b5c5", "#fff0b0": "#eef3f9", "#f2c14e": "#bfcad8", "#7a4c0e": "#3a424f", "#9a6614": "#6f7a8b", "#fff2bf": "#f6faff", "#5a3a08": "#262c36", "#ffe48a": "#dcebff", "#fffbe8": "#9fd3ff", "#a8781a": "#2f5f99", "#ffe9a0": "#dcebff" },
  bronze: { "#8a5a12": "#6a3414", "#e9b94a": "#bd743a", "#fff0b0": "#f7cfa4", "#f2c14e": "#d6874a", "#7a4c0e": "#552710", "#9a6614": "#7c4119", "#fff2bf": "#f9d6b0", "#5a3a08": "#3b1b07", "#ffe48a": "#f2b37c", "#fffbe8": "#fff0e0", "#a8781a": "#8a5226", "#ffe9a0": "#ffcf9e" } };
const smUmfaerben = (svg, stil) => { const f = SM_KRUG_FARBEN[stil]; if (!f) return svg;
  return svg.replace(/#[0-9a-f]{6}/gi, c => f[c.toLowerCase()] || c).replace(/id="(sm\w+)"/g, `id="$1_${stil}"`).replace(/url\(#(sm\w+)\)/g, `url(#$1_${stil})`); };
const smKrugGrossCache = {}, smKrugIcCache = {};
/* 10.14: Silber-Medaillon (blaue Emaille mit Stern) – fliegt beim Öffnen nach oben weg */
const SM_SI_MEDAILLE = `<div class="sm-medaille" aria-hidden="true"><svg viewBox="0 0 64 64"><defs><radialGradient id="smMdE" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#8fd0ff"/><stop offset=".55" stop-color="#2f6fc0"/><stop offset="1" stop-color="#12305e"/></radialGradient><linearGradient id="smMdS" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#b9c4d3"/><stop offset="1" stop-color="#5b6575"/></linearGradient></defs>
  <circle cx="32" cy="32" r="27" fill="url(#smMdS)" stroke="#262c36" stroke-width="1.4"/><circle cx="32" cy="32" r="21" fill="url(#smMdE)" stroke="#e8eef6" stroke-width="1.6"/>
  <path d="M32 15l4.6 10.6 11.4 1-8.7 7.5 2.7 11.2L32 39.4l-10 5.9 2.7-11.2-8.7-7.5 11.4-1z" fill="url(#smMdS)" stroke="#262c36" stroke-width="1"/>
  <path d="M19 22c3-4 8-7 13-7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".7"/></svg></div>`;
const SM_SI_GLANZ = `<defs><clipPath id="smSiClipX"><path d="M44 34h32c1 5 3 8 8 12 10 8 16 20 16 36 0 30-18 52-40 54-22-2-40-24-40-54 0-16 6-28 16-36 5-4 7-7 8-12z"/></clipPath><linearGradient id="smSiShineX" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><g clip-path="url(#smSiClipX)"><rect class="smj-shine" x="0" y="-10" width="22" height="170" fill="url(#smSiShineX)"/></g><g class="smj-glint" fill="#fff"><path class="g1" d="M38 52l1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6 4.4-1.6z"/><path class="g2" d="M84 70l1.3 3.4 3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4-3.4-1.3 3.4-1.3z"/><path class="g3" d="M52 118l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z"/></g>`;
const smKrugGross = stil => smKrugGrossCache[stil] || (smKrugGrossCache[stil] = stil === "silber" ? smUmfaerben(SM_KRUG_GROSS, stil).replace('<g class="smj-deckel">', SM_SI_GLANZ + '<g class="smj-deckel">') : smUmfaerben(SM_KRUG_GROSS, stil));
const smKrugIc = stil => smKrugIcCache[stil] || (smKrugIcCache[stil] = smUmfaerben(SM_KRUG_SVG, stil).replace('class="sm-kr-ic"', `class="sm-kr-ic k-${stil}"`));
const smRm = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
function smVibr(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
function smKlang(art) {
  const f = { bruch: () => { tone(220, 0, .5, "sine", .25, 120); [523, 659, 784, 1046].forEach((x, i) => tone(x, .2 + i * .06, .4, "triangle", .08)); }, klopf: () => { tone(140, 0, .16, "sine", .3, 90); tone(900, .02, .04, "square", .04); },
    silber: () => [784, 988, 1175].forEach((x, i) => tone(x, i * .07, .3, "triangle", .1)), gold: () => [523, 659, 784, 1046, 1318].forEach((x, i) => tone(x, i * .08, .5, "triangle", .13)),
    glanz: () => [1046, 1318, 1568, 2093, 2637, 3136].forEach((x, i) => tone(x, i * .06, .5, "sine", .08)), auf: () => { [392, 494, 587, 784].forEach((x, i) => tone(x, i * .12, .8, "triangle", .07)); for (let k = 0; k < 12; k++) tone(1800 + Math.random() * 1600, .4 + k * .07, .08, "sine", .015); }, flip: () => { tone(660, 0, .1, "sine", .07); tone(880, .04, .1, "sine", .07); }, plopp: () => { tone(880, 0, .08, "sine", .07); tone(1320, .02, .08, "sine", .07); } };
  try { (f[art] || f.plopp)(); } catch (e) {}
}
/* kleine Partikel-Fläche für die Bühne */
function smStaub(cv) {
  const cx = cv.getContext("2d"); let teile = [], laeuft = false, zeit = 0;
  function groesse() { const r = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1); cv.width = r.width * d; cv.height = r.height * d; cx.setTransform(d, 0, 0, d, 0, 0); }
  groesse();
  function tick(t) { const z = zeit ? Math.min(3, (t - zeit) / 16.667) : 1; zeit = t; /* 10.144: nach Zeit, sonst auf 120-Hz-Handys doppelt so schnell */
    const r = cv.getBoundingClientRect(); cx.clearRect(0, 0, r.width, r.height); teile = teile.filter(p => p.a > 0);
    teile.forEach(p => { p.x += p.vx * z; p.y += p.vy * z; p.vy += .09 * z; p.vx *= Math.pow(.985, z); p.a -= p.d * z; cx.globalAlpha = Math.max(0, p.a); cx.fillStyle = p.f; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill(); });
    cx.globalAlpha = 1; if (teile.length) requestAnimationFrame(tick); else laeuft = false; }
  return (x, y, n, farben, kraft) => { if (smRm()) return; kraft = kraft || 4; for (let i = 0; i < n; i++) { const w = Math.random() * 6.283, v = (.6 + Math.random()) * kraft; teile.push({ x, y, vx: Math.cos(w) * v, vy: Math.sin(w) * v - kraft * .8, r: 1 + Math.random() * 2.6, a: 1, f: farben[i % farben.length], d: .008 + Math.random() * .012 }); } if (!laeuft) { laeuft = true; zeit = 0; requestAnimationFrame(tick); } };
}
function smKrugBuehne(offen, wieder, A = offen.mix ? SA_KRUG : SM_BUECHER) {
  if (document.querySelector(".sm-ov")) return;
  const rm = smRm(), zug = offen.z, ov = document.createElement("div");
  /* 10.13: Treue-Krug (jeder 7., sicher Gold) – eigener Auftritt: Wachssiegel mit „7“, goldene Strahlen, kreisende Funken; beim Antippen bricht das Siegel */
  const r2 = !!offen.r2, sieben = offen.nr % SM_TREUE === 0, treue = (sieben && !r2) || offen.art === "ggold", silber = !treue && (offen.art === "geschenk" || sieben), edel = treue || silber;
  const s7 = sieben && r2 && silber; /* 10.22: 7. Krug als Silberkrug */
  ov.className = "sm-ov a-" + A.id + (treue ? " treue" : silber ? " silber" : ""); ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", treue ? "Treue-Krug öffnen" : "Krug öffnen");
  ov.innerHTML = `<div class="sm-ov-in"><div class="sm-ov-kopf"><b>${offen.art === "ggold" ? (offen.q === "truhe" ? "Gold-Geschenk" : offen.q === "advent" ? "Advents-Geschenk" : "Gold-Preis") : s7 ? (offen.art === "geschenk" ? "Silber-Geschenk · Treue" : "Silberkrug") : treue ? (offen.art === "geschenk" ? "Geschenk · Treue" : "Treue-Krug") : offen.art === "geschenk" ? "Silber-Geschenk" : offen.art === "gbronze" ? "Bronze-Preis" : "Bronze-Krug"}</b><span>${wieder ? "Dein Krug wartet noch" : offen.art === "ggold" ? (offen.q === "truhe" ? SM_TRUHEN_GESCHENK + ". Schatztruhe · sicher Gold" : "Platz 1 · sicher Gold") : s7 ? SM_TREUE + ". Krug · 1 Silber sicher" : treue ? SM_TREUE + ". Krug · sicher Gold" : silber ? "1 Silber sicher" : offen.art === "gbronze" ? "Platz 3 · " + SM_KRUG_KARTEN + " Karten" : SM_KRUG_KARTEN + " Karten"}</span></div>
    <div class="sm-buehne">${edel ? `<div class="sm-tr-strahlen"></div><div class="sm-tr-halo"></div><div class="sm-tr-blitz"></div><div class="sm-tr-welle"></div>` : ""}<div class="sm-kegel"></div><div class="sm-beam"></div><div class="sm-sockel"></div>
      ${edel ? `<div class="sm-tr-orbit">${Array.from({ length: 10 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>` : ""}
      <div class="sm-jar ${rm ? "" : edel ? "treue-schweb" : zug.some(c => c.s >= 3) ? "stark" : "wackel"}${silber ? " geschenk" : ""}${treue ? " treue" : ""} k-${treue ? "gold" : silber ? "silber" : "bronze"}" role="button" tabindex="0" aria-label="Krug antippen">${smKrugGross(treue ? "gold" : silber ? "silber" : "bronze")}${treue ? (sieben || offen.q === "truhe" ? SM_SIEGEL_HTML : SM_SIEGEL_HTML.replace(">7</text>", ">1</text>")) : silber ? SM_SI_MEDAILLE : ""}</div>
      <p class="sm-tipp">${treue ? "Tippe auf das Siegel – es bricht auf" : `Tippe auf den ${offen.art === "geschenk" ? "silbernen Geschenk-Krug" : s7 ? "Silberkrug" : "Krug"}`}</p>
      ${(pz => `<div class="sm-selten${treue ? (offen.art === "geschenk" && sieben ? " treue beide" : " treue") : silber ? " geschenk" : ""}"><span style="--c:#d58b4f"><b>${pz[0]}</b>Bronze</span><span style="--c:#bfe3ff"><b>${pz[1]}</b>Silber</span><span style="--c:#f2c14e"><b>${pz[2]}</b>Gold</span></div>`)(smProz(smGewichte(offen.art, sieben, r2)))}
      <div class="sm-fan"></div><p class="sm-zus"></p><canvas class="sm-fx"></canvas></div>
    <div class="sm-ov-kn"><button class="btn" data-k="alle" hidden>Alle aufdecken</button><button class="btn primary" data-k="fertig" hidden>Ins Album</button></div></div>`;
  document.body.appendChild(ov); document.body.classList.add("spiel-laeuft");
  const q = s => ov.querySelector(s), buehne = q(".sm-buehne"), jar = q(".sm-jar"), fan = q(".sm-fan"), staub = smStaub(q(".sm-fx"));
  const mitte = el => { const r = buehne.getBoundingClientRect(), k = el.getBoundingClientRect(); return [k.left - r.left + k.width / 2, k.top - r.top + k.height / 2]; };
  let tipps = 0, offenN = 0, phase = "krug";
  function karten() {
    phase = "karten"; q(".sm-selten").classList.add("weg"); q(".sm-tipp").classList.add("weg");
    const n = zug.length, mi = (n - 1) / 2;
    zug.forEach((c, k) => {
      const el = document.createElement("div"); el.className = "sm-karte" + (c.d ? " doppelt" : "") + (rm ? " offen" : " wartet"); el.dataset.s = c.s; el.style.setProperty("--rc", SM_RC[c.s]);
      /* 9.98: Markierung NEU / BESSER / DOPPELT außerhalb des Motivs (sm-mark, Geschwister der Karte) */
      const typ = c.d ? "dup" : c.v > 0 ? "besser" : "neu", txt = { neu: "NEU", besser: "BESSER", dup: "DOPPELT" }[typ];
      const sub = c.d ? (c.s < SM_MAX ? "→ Beutel" : A.goldsack ? "→ Goldsack" : "schon da") : c.v > 0 ? (c.a ? `alte → Beutel` : `→ ${SM_STUFE[c.s]}`) : "";
      el.innerHTML = `<div class="sm-strahl"></div><div class="sm-innen"><div class="sm-seite sm-ruecken">${A.ruecken}</div><div class="sm-seite sm-vorne">${A.karte(c.i, c.s)}<span class="sm-mark ${typ}"><b>${typ === "besser" ? "▲ " : ""}${txt}</b>${sub ? `<small>${sub}</small>` : ""}</span></div></div>`;
      const [x, y, rot] = A.platz ? A.platz(k, n) : [(k - mi) * 80, (k - mi) * (k - mi) * 5, (k - mi) * 5]; /* 9.98: etwas weiter auseinander – Platz für die Markierungen */
      el.style.transform = `translate(${x}px,${y}px) rotate(${rot}deg)`;
      fan.appendChild(el);
      if (!rm) el.animate([{ transform: "translate(0,60px) scale(.2)", opacity: 0 }, { transform: `translate(${x * .4}px,${y - 50}px) scale(1.05) rotate(${rot}deg)`, opacity: 1, offset: .7 }, { transform: el.style.transform, opacity: 1 }], { duration: 700, delay: 150 * k, easing: "cubic-bezier(.2,.9,.3,1)", fill: "backwards" });
      el.onclick = () => aufdecken(el, c);
    });
    if (rm) { offenN = n; setTimeout(alleOffen, 200); } else setTimeout(() => { q('[data-k="alle"]').hidden = false; }, 150 * n + 400);
  }
  function aufdecken(el, c) {
    if (phase !== "karten" || el.classList.contains("offen")) return;
    el.classList.remove("wartet"); el.classList.add("offen"); smKlang("flip");
    const [x, y] = mitte(el);
    setTimeout(() => {
      if (c.d) return staub(x, y, 10, [SM_RC[c.s], "#fff"], 2);
      if (c.s === 1) staub(x, y, 14, ["#f0b07a", "#d58b4f"], 2);
      if (c.s === 2) { smKlang("silber"); staub(x, y, 30, ["#e6f4ff", "#bfe3ff", "#fff"], 3); }
      if (c.s === 3) { smKlang("gold"); smVibr([60, 40, 90]); staub(x, y, 80, ["#fff3b8", "#ffe08a", "#f2c14e"], 5); }
    }, 320);
    if (++offenN === zug.length) setTimeout(alleOffen, 650);
  }
  function alleOffen() {
    phase = "offen"; q('[data-k="alle"]').hidden = true; q('[data-k="fertig"]').hidden = false;
    q(".sm-zus").innerHTML = smZugText(zug);
  }
  q('[data-k="alle"]').onclick = () => { let t = 0; fan.querySelectorAll(".sm-karte").forEach((el, k) => { if (!el.classList.contains("offen")) { setTimeout(() => aufdecken(el, zug[k]), t); t += 260; } }); };
  /* 9.97: „Ins Album“ – das Krug-Fenster schließt sich, die Karten fliegen ins echte Sammelalbum (mit Scrollen) */
  q('[data-k="fertig"]').onclick = () => {
    if (phase !== "offen") return;
    phase = "sortieren";
    const m = smInit(), vor = (offen.vor || m.album).slice();
    m.offen = null; save();
    ov.remove(); document.body.classList.remove("spiel-laeuft");
    if (offen.mix) saEinsortieren(zug); else smEinfliegen(zug, vor, A.danach, A);
  };
  const tippen = () => { /* 9.92: goldener Krug – einmal tippen, Deckel hebt sich, Manna rieselt */
    if (phase !== "krug") return;
    phase = "weg";
    if (rm) { jar.style.opacity = 0; setTimeout(() => { jar.remove(); karten(); }, 300); return; }
    oeffnen();
  };
  jar.onclick = tippen; jar.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tippen(); } };
  function oeffnen() {
    if (treue && !jar.dataset.gebrochen) { /* 10.13: zuerst bricht das Siegel – Goldblitz, Druckwelle, Goldfunken */
      jar.dataset.gebrochen = "1"; jar.classList.remove("treue-schweb"); jar.classList.add("bricht");
      const [sx, sy] = mitte(jar.querySelector(".sm-siegel") || jar);
      smKlang("gold"); smVibr([50, 40, 120]);
      setTimeout(() => { buehne.classList.add("tr-auf"); staub(sx, sy, 90, ["#fff3b8", "#ffe08a", "#f2c14e", "#ffffff"], 6); smKlang("silber"); }, 260);
      setTimeout(() => staub(sx, sy - 40, 60, ["#fff3b8", "#f2c14e", "#d8323f"], 4), 620);
      setTimeout(oeffnen, 900); return;
    }
    if (silber && !jar.dataset.blitz) { /* 10.14: Silberkrug – Mondlicht-Blitz, Druckwelle, Silberfunken */
      jar.dataset.blitz = "1"; jar.classList.remove("treue-schweb"); jar.classList.add("medaille-weg");
      const [sx, sy] = mitte(jar); buehne.classList.add("tr-auf"); smKlang("silber"); smVibr([30, 30, 60]);
      staub(sx, sy, 70, ["#ffffff", "#e6f4ff", "#bfe3ff", "#dfe7f1"], 5);
      setTimeout(oeffnen, 420); return;
    }
    smKlang("klopf"); smVibr(30); jar.classList.remove("wackel", "stark", "treue-schweb"); jar.classList.add("glueht");
    const [mx, my] = mitte(jar), oben = my - 70, manna = treue ? ["#fff3b8", "#ffe08a", "#f2c14e", "#ffffff"] : silber ? ["#ffffff", "#e6f4ff", "#bfe3ff", "#f6faff"] : ["#fffbee", "#ffe2c4", "#ffffff", "#f7c79a"];
    setTimeout(() => { jar.classList.add("auf"); smKlang("auf"); q(".sm-beam").classList.add("an"); staub(mx, oben, 70, manna, 4.5); }, 380);
    setTimeout(() => staub(mx, oben, 50, manna, 3.5), 780);
    setTimeout(() => staub(mx, oben, 40, manna, 3), 1150);
    setTimeout(() => { jar.classList.add("weg"); q(".sm-sockel").style.opacity = .35; }, 1350);
    setTimeout(karten, 1450);
  }
  if (wieder && rm) { tippen(); }
}
function smVerschmelzen(r, i, fertig, A = SM_BUECHER) {
  const rm = smRm(), ov = document.createElement("div"), N = SM_TAUSCH[r];
  ov.className = "sm-ov a-" + A.id; ov.innerHTML = `<div class="sm-ov-in"><div class="sm-ov-kopf"><b>Tauschen</b><span>${N} ${SM_STUFE[r]} → 1 ${SM_STUFE[r + 1]}</span></div><div class="sm-buehne"><div class="sm-kegel"></div><div class="sm-fan"></div><canvas class="sm-fx"></canvas></div><div class="sm-ov-kn"><button class="btn primary" data-k="ok" hidden>Ins Album</button></div></div>`;
  document.body.appendChild(ov);
  const buehne = ov.querySelector(".sm-buehne"), fan = ov.querySelector(".sm-fan"), staub = smStaub(ov.querySelector(".sm-fx"));
  const W = buehne.getBoundingClientRect().width;
  for (let k = 0; k < N; k++) {
    const m = document.createElement("div"); m.className = "sm-mini"; m.style.setProperty("--rc", SM_RC[r]); fan.appendChild(m);
    const w = (k - (N - 1) / 2);
    m.animate([{ transform: `translate(${w * 60}px,180px) scale(.6)`, opacity: 0 }, { transform: `translate(${w * 70}px,40px) rotate(${w * 14}deg) scale(1.2)`, opacity: 1, offset: .5 }, { transform: "translate(0,60px) scale(.5)", opacity: 1 }], { duration: rm ? 300 : 1300, delay: k * 90, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" });
  }
  tone(300, 0, .2, "sine", .06); tone(600, .15, .2, "sine", .06); tone(900, .3, .25, "sine", .06);
  setTimeout(() => {
    fan.innerHTML = ""; smKlang(r + 1 === 4 ? "glanz" : r + 1 === 3 ? "gold" : "silber"); smVibr(60); staub(W / 2, 140, 110, [SM_RC[r + 1], "#fff", "#fff3b8"], 5);
    const el = document.createElement("div"); el.className = "sm-karte offen gross"; el.dataset.s = r + 1; el.style.setProperty("--rc", SM_RC[r + 1]);
    el.innerHTML = `<div class="sm-strahl"></div><div class="sm-innen"><div class="sm-seite sm-ruecken">${A.ruecken}</div><div class="sm-seite sm-vorne">${A.karte(i, r + 1, `<span class="smk-up">${SM_STUFE[r]} → ${SM_STUFE[r + 1]}</span>`)}</div></div>`;
    fan.appendChild(el); el.animate([{ transform: "scale(.2)", opacity: 0 }, { transform: "scale(1.15)", opacity: 1, offset: .6 }, { transform: "scale(1)" }], { duration: rm ? 200 : 700, easing: "cubic-bezier(.2,1.4,.5,1)" });
    const ok = ov.querySelector('[data-k="ok"]'); ok.hidden = false; ok.onclick = () => { ov.remove(); fertig(); };
  }, rm ? 400 : 1650);
}
/* 9.97: Karten fliegen nacheinander an ihren Platz im echten Album; vorher zeigt das Album noch den alten Stand */
let smFliegt = false;
function smEinfliegen(zug, vor, fertig, A = SM_BUECHER) {
  const rm = smRm();
  if (current !== A.id) go(A.id); else VIEWS[A.id]();
  smFliegt = true;
  const sackAb = A.goldsack ? SM_MAX + 1 : SM_MAX; /* bis zu dieser Stufe haben Doppelte ein Säckchen (Gold: Goldsack) */
  const platz = i => screen.querySelector(`.sm-raster ${A.wahl}[data-i="${i}"]`);
  zug.forEach(c => { const el = platz(c.i); if (el && !c.d) el.outerHTML = A.karte(c.i, vor[c.i]); }); /* alter Stand */
  const be = { 1: A.beutel(1), 2: A.beutel(2), 3: A.goldsack ? A.beutel(3) : 0 }; zug.forEach(c => { if (c.d && c.s < sackAb) be[c.s] = Math.max(0, be[c.s] - 1); if (c.a) be[c.v] = Math.max(0, be[c.v] - 1); });
  const beutelZeigen = r => { const b = screen.querySelector(`[data-tausch="${r}"]`); if (!b) return; const n = Math.min(be[r], SM_TAUSCH[r]);
    b.querySelectorAll(".pk i").forEach((x, k) => x.classList.toggle("an", k < n)); const z = b.querySelector(".bz-n"); if (z) z.textContent = z.dataset.n ? smSackText(be[r], +z.dataset.n) : smSackZahl(be[r]); b.classList.toggle("voll", be[r] >= SM_TAUSCH[r]); }; /* 10.34: Zahl zählt beim Einsortieren mit, auch über 4 */
  [1, 2, 3].forEach(beutelZeigen);
  const schicht = document.createElement("div"); schicht.className = "sm-flug";
  schicht.innerHTML = `<button class="btn ghost sm-flug-weg">Überspringen</button><p class="sm-flug-z"></p>`;
  document.body.appendChild(schicht);
  let ende = false, k = 0; zug = zug.slice().sort((a, b) => a.i - b.i); /* in Album-Reihenfolge, damit die Ansicht nicht springt */
  const abschluss = () => {
    if (ende) return; ende = true; smFliegt = false; schicht.remove();
    go(A.id); scrollTo({ top: 0, behavior: rm ? "auto" : "smooth" });
    toast(`${SM_ALBUM_SVG}<div><b>Ins Album sortiert</b><div class="small muted">${smZugText(zug)}</div></div>`);
    fertig && fertig();
  };
  schicht.querySelector(".sm-flug-weg").onclick = () => { SFX.tap(); abschluss(); };
  const naechste = () => {
    if (ende) return; if (k >= zug.length) return setTimeout(abschluss, rm ? 200 : 700);
    const c = zug[k++], ziel = c.d && c.s < sackAb ? screen.querySelector(`[data-tausch="${c.s}"]`) : platz(c.i);
    schicht.querySelector(".sm-flug-z").innerHTML = `${k} / ${zug.length} · <b>${esc(A.name(c.i))}</b> ${c.d ? c.s < SM_MAX ? "doppelt → Tauschbeutel" : A.goldsack ? "doppelt → Goldsack" : "doppelt" : c.v ? `${SM_STUFE[c.v]} → ${SM_STUFE[c.s]}${c.a ? ` · alte → Säckchen` : ""}` : "neu"}`;
    if (!ziel) return naechste();
    ziel.scrollIntoView({ block: "center", behavior: rm ? "auto" : "smooth" });
    /* 9.99: erst fliegen, wenn das Scrollen wirklich steht; Ziel in jedem Bild neu messen → landet genau einmal exakt auf dem Platz */
    const scrollFertig = cb => { let y = scrollY, ruhig = 0, n = 0; const t = () => { if (ende) return; n++; if (Math.abs(scrollY - y) < .5) ruhig++; else ruhig = 0; y = scrollY; if (ruhig >= 4 || n > 90) cb(); else requestAnimationFrame(t); }; requestAnimationFrame(t); };
    scrollFertig(() => {
      if (ende) return;
      const zielEl = () => c.d && c.s < sackAb ? screen.querySelector(`[data-tausch="${c.s}"]`) : platz(c.i);
      const r0 = zielEl().getBoundingClientRect(), w = c.d && c.s < sackAb ? Math.min(70, r0.width) : r0.width, h = c.d && c.s < sackAb ? w * 94 / 66 : r0.height;
      const fl = document.createElement("div"); fl.className = "sm-flieger"; fl.innerHTML = A.karte(c.i, c.s);
      Object.assign(fl.style, { width: w + "px", height: h + "px", left: "0px", top: "0px" });
      schicht.appendChild(fl);
      const gr = Math.min(2.4, 150 / w), dauer = rm ? 0 : 950, t0 = performance.now(), ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
      const landen = () => {
        const z = zielEl(); smKlang("flip");
        if (c.d && c.s < sackAb) { be[c.s]++; beutelZeigen(c.s); if (z) { z.classList.remove("sm-plopp"); void z.offsetWidth; z.classList.add("sm-plopp"); } fl.remove(); }
        else if (z) { const tmp = document.createElement("span"); tmp.innerHTML = A.karte(c.i, c.s); const el = tmp.firstElementChild; el.classList.add("sm-gelandet");
          z.replaceWith(el); fl.remove(); /* erst austauschen, dann Flieger weg – kein Flackern, kein zweites Einsetzen */
          if (c.s === 3) smKlang("gold"); else if (c.s === 2) smKlang("silber");
          if (c.a) return smAltFliegen(c, el, () => setTimeout(naechste, rm ? 80 : 300)); }
        else fl.remove();
        setTimeout(naechste, rm ? 80 : 420);
      };
      const bild = jetzt => {
        if (ende) { fl.remove(); return; }
        const z = zielEl(); if (!z) { fl.remove(); return naechste(); }
        const r = z.getBoundingClientRect(), zx = r.left + r.width / 2 - w / 2, zy = r.top + r.height / 2 - h / 2;
        const p = dauer ? Math.min(1, (jetzt - t0) / dauer) : 1, e = ease(p), sx = innerWidth / 2 - w / 2, sy = innerHeight / 2 - h / 2;
        const x = sx + (zx - sx) * e, y = sy + (zy - sy) * e, sc = gr + (1 - gr) * e, rot = -6 * (1 - e);
        fl.style.transform = `translate(${x}px,${y}px) scale(${sc}) rotate(${rot}deg)`; fl.style.opacity = Math.min(1, p * 5);
        if (p < 1) requestAnimationFrame(bild); else landen();
      };
      requestAnimationFrame(bild);
    });
  };
  setTimeout(naechste, rm ? 50 : 350);
  /* 10.19: die alte Karte löst sich vom Platz und fliegt klein in ihr Säckchen */
  function smAltFliegen(c, vonEl, weiter) {
    const zielB = () => screen.querySelector(`[data-tausch="${c.v}"]`);
    const zeigen = () => { be[c.v]++; beutelZeigen(c.v); const z = zielB(); if (z) { z.classList.remove("sm-plopp"); void z.offsetWidth; z.classList.add("sm-plopp"); } };
    if (rm || !zielB() || !vonEl) { zeigen(); return weiter(); }
    setTimeout(() => {
      if (ende) return;
      const a = vonEl.getBoundingClientRect(), w = a.width, h = a.height;
      const fl = document.createElement("div"); fl.className = "sm-flieger"; fl.innerHTML = A.karte(c.i, c.v);
      Object.assign(fl.style, { width: w + "px", height: h + "px", left: "0px", top: "0px" }); schicht.appendChild(fl);
      zielB().scrollIntoView({ block: "center", behavior: "smooth" });
      const t0 = performance.now(), dauer = 900, ease = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
      const bild = jetzt => {
        if (ende) { fl.remove(); return; }
        const z = zielB(), q = vonEl.isConnected ? vonEl.getBoundingClientRect() : a; if (!z) { fl.remove(); zeigen(); return weiter(); }
        const r = z.getBoundingClientRect(), p = Math.min(1, (jetzt - t0) / dauer), e = ease(p);
        const x = q.left + (r.left + r.width / 2 - w / 2 - q.left) * e, y = q.top + (r.top + r.height / 2 - h / 2 - q.top) * e - Math.sin(Math.PI * e) * 40, sc = 1 - .55 * e;
        fl.style.transform = `translate(${x}px,${y}px) scale(${sc}) rotate(${8 * e}deg)`; fl.style.opacity = String(1 - .3 * e);
        if (p < 1) requestAnimationFrame(bild); else { fl.remove(); smKlang("flip"); zeigen(); weiter(); }
      };
      requestAnimationFrame(bild);
    }, 350);
  }
}
function smNeuBanner(neu) {
  (neu || []).forEach((x, k) => setTimeout(() => { try { SFX.badge(); toast(`<b>${esc(GROUPS[x.gi].name)} komplett in ${SM_STUFE[x.s]}!</b> +${SM_GRUPPEN_LOHN[x.s]} Manna${x.s >= SM_MAX ? ` · neuer Avatar „${esc((AVATARE.find(a => a.id === SM_AV_REIHE[x.gi]) || {}).name || "")}“ im Laden` : ""}${x.s >= SM_MAX && smInit().album.every(v => v >= SM_MAX) ? " · und „Das ganze Wort“ (Avatar und Rahmen)!" : x.s < SM_MAX && smInit().album.every(v => v >= x.s) ? ` · und Rahmen „Das ganze Wort (${SM_STUFE[x.s]})“!` : ""}`); } catch (e) {} }, 600 + k * 2800));
}

/* ---------- Teilen-Bilder (Rückblick und Album) ---------- */
function smLink() { return APP_BASIS + (S.lbName && S.pid ? "?von=" + encodeURIComponent(S.pid) : ""); }
function smBild(src) { return new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; }); }
async function smQr(url) { try { const q = qrcode(0, "M"); q.addData(url); q.make(); return await smBild(q.createDataURL(10, 2)); } catch (e) { return null; } }
function smRund(cx, x, y, w, h, r) { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); }
function smUmbruch(cx, text, x, y, maxB, zeile) { const w = String(text).split(" "); let l = "", n = 0; for (const t of w) { const p = l ? l + " " + t : t; if (cx.measureText(p).width > maxB && l) { cx.fillText(l, x, y + n * zeile); l = t; n++; } else l = p; } if (l) cx.fillText(l, x, y + n * zeile); return n + 1; }
/* zeichnet Hintergrund, Kopf und Fuß (QR + Link) – inhalt(cx, W, y0, y1) füllt die Mitte */
async function smZeichnen(format, titel, unter, inhalt, link = smLink()) { /* 10.73: link für QR (Bibeljahr: kurzer Link) */
  try { await document.fonts.ready; } catch (e) {}
  const W = 1080, H = format === "quadrat" ? 1080 : 1920, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const cx = cv.getContext("2d");
  const g = cx.createRadialGradient(W / 2, 0, 50, W / 2, H * .4, H); g.addColorStop(0, "#26306e"); g.addColorStop(.55, "#121838"); g.addColorStop(1, "#070a1d"); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
  cx.strokeStyle = "#f2c14e66"; cx.lineWidth = 6; smRund(cx, 24, 24, W - 48, H - 48, 48); cx.stroke();
  const icon = await smBild("icons/icon-192.png"), q = format === "quadrat";
  const kopf = q ? 70 : 110, ic = q ? 110 : 150;
  if (icon) cx.drawImage(icon, 70, kopf, ic, ic);
  cx.textAlign = "left"; cx.fillStyle = "#f2c14e"; { const frei = W - 70 - (70 + ic + 30); let fs = q ? 58 : 74; do { cx.font = `800 ${fs}px Cinzel, Georgia, serif`; } while (cx.measureText(titel).width > frei && --fs > 30); } cx.fillText(titel, 70 + ic + 30, kopf + ic * .55); /* 9.86: Titel passt immer */
  cx.fillStyle = "#c9d1ff"; cx.font = `600 ${q ? 32 : 38}px Lexend, sans-serif`; cx.fillText(unter, 70 + ic + 30, kopf + ic * .55 + (q ? 46 : 58));
  const fuss = q ? 250 : 360, y0 = kopf + ic + (q ? 40 : 70), y1 = H - fuss - 30;
  await inhalt(cx, W, y0, y1, q);
  /* Fuß: QR-Code + Einladung */
  const qr = await smQr(link), qs = q ? 190 : 260, fy = H - fuss;
  cx.fillStyle = "#ffffff"; smRund(cx, 70, fy, qs + 24, qs + 24, 24); cx.fill(); if (qr) cx.drawImage(qr, 82, fy + 12, qs, qs);
  cx.fillStyle = "#fff1c2"; cx.font = `800 ${q ? 40 : 50}px Lexend, sans-serif`; cx.fillText("Lerne die 66 Bücher", 70 + qs + 60, fy + (q ? 70 : 90));
  cx.fillText("der Bibel – spiel mit!", 70 + qs + 60, fy + (q ? 120 : 155)); cx.fillStyle = "#a9b0d6"; cx.font = `600 ${q ? 28 : 34}px Lexend, sans-serif`; cx.fillText(String(link).replace(/^https?:\/\//, "").replace(/[?#].*$/, "").replace(/\/beta\/?$/, "").replace(/\/$/, ""), 70 + qs + 60, fy + (q ? 172 : 225)); /* 10.72: Link statt „QR-Code scannen“ */
  return cv;
}
async function smTeilen(cv, name, text) {
  const blob = await new Promise(r => cv.toBlob(r, "image/png"));
  const datei = blob ? new File([blob], name, { type: "image/png" }) : null;
  try { if (datei && navigator.canShare && navigator.canShare({ files: [datei] })) { await navigator.share({ files: [datei], text: text + "\n" + smLink() }); return true; } } catch (e) { if (e && e.name === "AbortError") return false; }
  try { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); } catch (e) {}
  try { await navigator.clipboard.writeText(text + "\n" + smLink()); toast("Bild gespeichert, Text mit Link kopiert – jetzt in WhatsApp einfügen."); } catch (e) { toast("Bild gespeichert."); }
  return true;
}
async function smTeilenAlbum() {
  const m = smInit();
  const cv = await smZeichnen("quadrat", "Mein Sammelalbum", `${smGefunden()} / 66 gefunden · ${smGlanz()} in Gold`, async (cx, W, y0, y1) => {
    const sp = 11, gap = 10, w = (W - 140 - gap * (sp - 1)) / sp, h = Math.min(w * 1.3, (y1 - y0 - gap * 5) / 6);
    m.album.forEach((s, i) => { const x = 70 + (i % sp) * (w + gap), y = y0 + Math.floor(i / sp) * (h + gap);
      if (s === 4) { const gr = cx.createLinearGradient(x, y, x + w, y + h); ["#ff8a8a", "#ffd95c", "#5fe0b0", "#7fc8ff", "#c49bff"].forEach((c, k) => gr.addColorStop(k / 4, c)); cx.fillStyle = gr; }
      else cx.fillStyle = s ? SM_RC[s] : "#1e2552";
      smRund(cx, x, y, w, h, 8); cx.fill(); cx.fillStyle = smGc(i); cx.fillRect(x + 4, y, w - 8, 6); });
  });
  smTeilen(cv, "mein-sammelalbum.png", `Mein Sammelalbum in Bibelbuch-Quest: ${smGefunden()} von 66 Bibelbüchern gefunden, ${smGlanz()} in Gold! Sammelst du mit?`);
}

/* ---------- 9.85/9.92: Goldkarten für die Rangliste (Feld gl, Sammlung album) ----------
   Eigene kleine Sammlung album/{pid} = { gl, updated } – die Ranglisten-Regel für „spieler“ ist an der Grenze von 1000 Rechenschritten.
   Geschrieben wird nur, wenn sich die Zahl ändert (höchstens 66-mal je Spieler). Der Sammel-Job trägt gl in die Rangliste ein. */
let smGlLaeuft = false, smStAlt = false, smPxAlt = false; /* …Alt = die Datenbank-Regeln kennen das Feld noch nicht */
/* 10.2: Album-Stand. Auf dem Gerät als 66 Ziffern (0 = fehlt, 1 Bronze, 2 Silber, 3 Gold), in der Datenbank kompakt als sk = 22 Zeichen
   (je Zeichen 3 Bücher à 2 Bit, Alphabet A–Z a–z 0–9 - _) – ein Drittel der Größe. */
const SM_SK_ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const smStText = () => smInit().album.map(x => Math.max(0, Math.min(SM_MAX, x | 0))).join("");
const smPack = st => { let o = ""; for (let i = 0; i < 66; i += 3) o += SM_SK_ABC[(+st[i] << 4) | (+st[i + 1] << 2) | +st[i + 2]]; return o; };
const smUnpack = sk => { if (typeof sk !== "string" || !/^[A-Za-z0-9_-]{22}$/.test(sk)) return ""; let o = ""; for (const c of sk) { const v = SM_SK_ABC.indexOf(c); o += ((v >> 4) & 3) + "" + ((v >> 2) & 3) + (v & 3); } return o; };
/* 10.2 Datenbank schonen: das Album geht gebündelt raus – sofort nur beim allerersten Mal, sonst höchstens alle 6 Stunden
   und beim Verlassen der App (sofortSenden). Andere sehen Änderungen deshalb mit Verzögerung – gewollt. */
const SM_SENDE_ABSTAND = 6 * 36e5;
function smGlanzSenden(L, jetzt) {
  if (!smFrei()) return;
  if (BETA) return; /* 9.93: Beta-Album nicht in die Rangliste */
  const m = smInit(), n = smGlanz(), st = smStText(), sk = smPack(st), leer = !/[1-3]/.test(st);
  const skNeu = !smStAlt && m.sts !== sk && !(leer && !m.sts), glNeu = (m.gls | 0) !== n && !(!n && !m.gls);
  const px = albumPx(), pxNeu = !smPxAlt && !!px && m.pxs !== px; /* 10.158: Personen und Regenbogen */
  if (!S.pid || !L || !L.albumSetzen || smGlLaeuft || (!skNeu && !glNeu && !pxNeu)) return;
  if (!jetzt && m.sz && Date.now() - m.sz < SM_SENDE_ABSTAND) return;
  smGlLaeuft = true;
  L.albumSetzen(S.pid, n, smStAlt ? null : sk, px).then(w => { m.gls = n; m.sz = Date.now(); if (w === "alt") smStAlt = true; else m.sts = sk; if (w === "px") m.pxs = px; else if (px) smPxAlt = true; save(); }).catch(() => {}).finally(() => { smGlLaeuft = false; });
}
/* ---------- 10.2: Album in der Rangliste (Kachel „Album“) und im Spielerprofil (Reiter „Album“) ----------
   Rangliste: Feld ab = "Gold.Silber.Bronze" in der Sammel-Rangliste (kein zusätzlicher Lesevorgang).
   Schaufenster: ganzes Album aus albumliste/alle (1 Lesevorgang, 12 Std. auf dem Gerät gemerkt) – erst, wenn jemand den Reiter öffnet. */
const smIch = r => r && r.id === S.pid && smFrei();
/* 10.122: Kopf im eigenen Album – Karten je höchste Stufe statt „66 / 66 gefunden“ */
function smKopfStufen() { const st = smStText(), z = [3, 2, 1].map(x => st.split("").filter(c => +c === x).length), f = 66 - z[0] - z[1] - z[2];
  return z[0] >= 66 ? "Alle 66 in Gold" : `Gold ${z[0]} · Silber ${z[1]} · Bronze ${z[2]}${f ? ` · ${f} fehlen` : ""}`; }
/* 10.158: Ab dem Start der Personenkarten zählt eine gemeinsame Rangliste beide Alben und die Stufe Regenbogen (4 Punkte).
   ab bleibt „Gold.Silber.Bronze“ der Bücher (Regenbogen zählt dort als Gold, damit ältere App-Versionen weiterlaufen),
   dazu kommt ax = „Regenbogen-Bücher . Personen Regenbogen . Gold . Silber . Bronze“. awb und awx sind dieselben Werte zu Wochenbeginn. */
const AX_RE = /^\d{1,2}(\.\d{1,3}){4}$/, albumMitPers = () => typeof pkFrei === "function" && pkFrei();
const albumGesamt = () => 66 + (albumMitPers() ? pkOffene().length : 0);
function albumPx() { /* eigener Stand für ax, "" = nichts zu melden */
  if (!albumMitPers()) return "";
  const a = pkInit().album, t = [rqStand().b.length, ...[4, 3, 2, 1].map(s => a.filter(x => x === s).length)];
  return t.some(x => x) ? t.join(".") : "";
}
const albumDazu = (ab, ax) => { const [g, s, b] = ab.split(".").map(Number), [rb, pr, pg, ps, pb] = albumMitPers() && AX_RE.test(ax || "") ? ax.split(".").map(Number) : [0, 0, 0, 0, 0], r = Math.min(rb, g); return [r + pr, g - r + pg, s + ps, b + pb]; };
function albumAx(r) { return smIch(r) ? albumPx() : r && r.ax; }
function albumZahlen(r) { /* [Regenbogen, Gold, Silber, Bronze] je höchste Stufe, beide Alben zusammen, oder null */
  if (smIch(r)) { const st = smStText(); return albumDazu([3, 2, 1].map(s => st.split("").filter(c => +c === s).length).join("."), albumPx()); }
  if (r && typeof r.ab === "string" && /^\d+\.\d+\.\d+$/.test(r.ab)) return albumDazu(r.ab, r.ax);
  if (albumMitPers() && r && AX_RE.test(r.ax || "")) return albumDazu("0.0.0", r.ax);
  return null;
}
function albumPunkte(r) {
  const z = albumZahlen(r); if (z) return z[0] * 4 + z[1] * 3 + z[2] * 2 + z[3];
  return r && +r.gl > 0 ? Math.min(66, r.gl | 0) * 3 : 0; /* ältere App-Version: Goldkarten × 3 als Untergrenze */
}
/* 10.20: In der Startwoche des Albums (KW 47/2026) begannen alle bei 0 – die Basis des Sammel-Jobs (aw beim ersten Sehen,
   awb erst ab 10.7 mitten in der Woche) war dort zu spät und passte nicht zusammen (z. B. 21 Punkte, aber nur 17 Karten aufgeschlüsselt). */
const SM_START_WOCHE = weekKey(SM_START);
const albumStartwoche = r => r && weekKey() === SM_START_WOCHE && (r.awk === SM_START_WOCHE || smIch(r));
function albumWoche(r) {
  if (albumStartwoche(r)) return albumPunkte(r);
  if (albumMitPers()) { const d = albumWocheStufen(r); if (d) return d.reduce((a, x) => a + x, 0); }
  if (!r || r.awk !== weekKey() || r.aw === "" || r.aw == null || !(+r.aw >= 0)) return 0;
  return Math.max(0, albumPunkte(r) - (r.aw | 0));
}
/* 10.21: Gleiche Darstellung in „Diese Woche“ und „Gesamt“ (Michaels Wahl „Vorschlag 1“): gezählt wird stufenweise
   Bronze = alle gefundenen Bücher, Silber = davon mindestens Silber, Gold = davon Gold. Die Summe der drei Zahlen
   ergibt die Album-Punkte (Bronze 1, Silber 2, Gold 3). Leiste über 66 Bücher, Gold liegt über Silber über Bronze.
   In „Diese Woche“ ist der Stand vom Montag blass, was dazukam leuchtet, dazu ein grünes +. */
/* 10.122 (Michaels Wahl 18.12.2026): In „Gesamt“ zählt jede Karte nur in ihrer HÖCHSTEN Stufe – viele haben alle 66,
   „Bronze 66“ sagte dann nichts mehr. Jetzt z. B. Gold 41 · Silber 18 · Bronze 7. Punkte bleiben Gold 3 / Silber 2 / Bronze 1.
   „Diese Woche“ zählt weiter stufenweise (neu gefunden / neu Silber / neu Gold) – so ergibt die Summe die Wochenpunkte. */
function albumStufen(r) { const z = albumZahlen(r); return z ? [z[3], z[2], z[1], z[0]] : null; } /* [Bronze, Silber, Gold, Regenbogen] je höchste Stufe */
function albumStufenKum(r) { const z = albumZahlen(r); return z ? [z[3] + z[2] + z[1] + z[0], z[2] + z[1] + z[0], z[1] + z[0], z[0]] : null; } /* stufenweise (für die Woche) */
/* Gleichstand in der Album-Rangliste: zuerst Regenbogen, dann Gold, dann Silber (Woche: neu dazu). > 0 = b vor a */
function albumRangVgl(a, b, woche) {
  const f = r => (woche ? albumWocheStufen(r) : albumStufen(r)) || [0, 0, 0, 0];
  const x = f(a), y = f(b); return (y[3] - x[3]) || (y[2] - x[2]) || (y[1] - x[1]);
}
function albumStufenVor(r) { /* Stand zu Wochenbeginn [Bronze, Silber, Gold, Regenbogen] stufenweise, oder null */
  if (albumStartwoche(r)) return [0, 0, 0, 0];
  if (!r || r.awk !== weekKey() || typeof r.awb !== "string" || !/^\d+\.\d+\.\d+$/.test(r.awb)) return null;
  const [x, g, s, b] = albumDazu(r.awb, r.awx); return [x + g + s + b, x + g + s, x + g, x];
}
const SM_STUFE_N = ["Bronze", "Silber", "Gold", "Regenbogen"], albumReihe = () => albumMitPers() ? [3, 2, 1, 0] : [2, 1, 0]; /* höchste Stufe links */
function albumBalken(r, woche) {
  const n = albumStufenKum(r); if (!n) return woche ? `<span class="alb-bar alb-st"></span>` : "";
  const w = (x, g) => (Math.min(g, x) / g * 100).toFixed(1) + "%";
  if (woche) { /* 10.22: „Diese Woche“ zeigt nur, was diese Woche dazukam – Gold · Silber · Bronze nebeneinander (wie in „Gesamt“ links Gold) */
    const d = albumWocheStufen(r); if (!d) return `<span class="alb-bar alb-st"></span>`;
    const g = Math.max(66, d.reduce((a, z) => a + z, 0)); let x = 0;
    const t = d.slice(0, albumReihe().length).map((z, i) => `${z} ${SM_STUFE_N[i]}`).join(" · ");
    return `<span class="alb-bar alb-st" title="Diese Woche: ${t}">${albumReihe().map(i => { const von = x; x += d[i]; return d[i] > 0 ? `<i class="b${i + 1}" style="left:${w(von, g)};width:${w(d[i], g)}"></i>` : ""; }).join("")}</span>`;
  }
  const h = albumStufen(r), ges = albumGesamt(), t = albumReihe().map(i => `${SM_STUFE_N[i]} ${h[i]}`).join(" · "); /* 10.122: Titel je höchste Stufe, Leiste unverändert */
  return `<span class="alb-bar alb-st" title="${t}">${albumReihe().reverse().map(i => n[i] > 0 ? `<i class="b${i + 1}" style="left:0;width:${w(n[i], ges)}"></i>` : "").join("")}</span>`;
}
/* 10.22: Zuwachs dieser Woche je Stufe [Bronze, Silber, Gold] (stufenweise wie albumStufen) oder null */
function albumWocheStufen(r) { const n = albumStufenKum(r), v = albumStufenVor(r); return n && v ? n.map((x, i) => Math.max(0, x - v[i])) : null; }
/* „Diese Woche“: Zuwachs je Stufe, höchste zuerst (für Texte), Summe = Wochenpunkte */
function albumWocheZahlen(r) {
  const n = albumStufenKum(r), v = albumStufenVor(r); if (!n || !v) return null;
  return albumReihe().map(i => Math.max(0, n[i] - v[i]));
}
let albWMax = 1; /* höchster Wochenwert der Liste (für ältere Aufrufer) */
function albumWocheBalken(r) { return albumBalken(r, true); }
/* Zahlen als Farbpunkte – Bronze · Silber · Gold (lang = mit Wörtern, fürs Podest Platz 1); Woche mit grünem + */
function albumPunkteHtml(r, woche, lang) {
  const n = woche ? albumWocheStufen(r) : albumStufen(r); /* 10.22: in „Diese Woche“ nur der Zuwachs der Woche – ohne grünes Plus */
  if (!n) return woche && albumWoche(r) ? `<span class="ap-z"><span>${albumWoche(r)} Punkte</span></span>` : "";
  return `<span class="ap-z">${albumReihe().map(i => `<span class="${n[i] ? "" : "aus"}"><i class="d${i + 1}"></i>${lang ? SM_STUFE_N[i] + " " : ""}<b class="n">${n[i]}</b></span>`).join("")}</span>`; /* 10.122: Gold · Silber · Bronze */
}
const albumAnzahl = r => { const z = albumZahlen(r); return z ? z.reduce((a, x) => a + x, 0) : 0; };
/* 10.122: statt „66 / 66 · 100 %“ die Goldzahl – „Gold 41 von 66“ bzw. „Alle in Gold“ (kurz = „Gold 41/66“) */
function albumGoldText(r, kurz) { const z = albumZahlen(r), g = z ? z[0] + z[1] : 0, n = albumGesamt(); /* Regenbogen ist mindestens Gold */
  return z && z[0] >= n ? "Alles Regenbogen" : g >= n ? "Alle in Gold" : kurz ? `Gold ${g}/${n}` : `Gold ${g} von ${n}`; }
/* 10.7: Podest der Album-Rangliste. Platz 1 groß (bis 3 nebeneinander), Platz 2/3 als Karten; geteilte Plätze als
   schmale Zeilen – mehr als 4 laufen langsam durch (albumRotieren). */
function albumPodest(g1, g2, g3, wert, me, woche) {
  const name = r => `${esc(r.name)}${glanzHtml(r)}${r.id === me ? '<span class="you">DU</span>' : ""}`; /* 10.16: Goldkarten nur hier */
  const neu = r => { const d = albumWocheStufen(r); return d ? d[0] : 0; };
  const zahl = r => woche ? `${neu(r)} neu` : albumGoldText(r, true); /* 10.22: Woche = neu gefundene Bücher */
  const zeile = (r, gross) => `<button class="ap-zl ${gross ? "gross" : ""} ${r.id === me ? "me" : ""}" data-pid="${esc(r.id)}">${gross ? avatarLv(r, 34) : avatarHtml(r, 24)}<span class="ap-zt"><span class="ap-nz"><b>${name(r)}</b></span><span class="ap-bz">${albumBalken(r, woche)}<small class="ap-zz">${albumPunkteHtml(r, woche) || zahl(r)}</small></span></span></button>`; /* 10.21: Bronze · Silber · Gold neben der Leiste */
  const liste = (g, gross) => `<div class="ap-rot ${gross ? "gross" : ""} ${g.length > 4 ? "laeuft" : ""}" style="--n:${g.length}"><div class="ap-rot-in">${g.map(r => zeile(r, gross)).join("")}</div></div>`;
  const mehr = g => g.length > 1 ? ` · ${g.length}×` : "";
  /* 10.85: im Raster je Spieler Mini-Leiste + Bronze · Silber · Gold (Woche: Zuwachs) */
  const miniAb = r => { const n = woche ? albumWocheStufen(r) : albumStufen(r);
    return `<span class="gk-ab">${albumBalken(r, woche)}${n ? `<small class="gk-az${albumMitPers() ? " vier" : ""}">${albumReihe().map(i => `<b class="z${i + 1}${n[i] ? "" : " aus"}">${n[i]}</b>`).join("<i>·</i>")}</small>` : `<small class="ap-gz">${zahl(r)}</small>`}</span>`; };
  let eins;
  if (g1.length === 1) { const r = g1[0], z = albumZahlen(r), n = albumAnzahl(r);
    eins = `<button class="ap-eins ${r.id === me ? "me" : ""}" data-pid="${esc(r.id)}">${avatarLv(r, 50)}<b class="ap-n1">${name(r)}</b>
      <span class="ap-lz"><span>${woche ? "Diese Woche" : "Album"}</span><span>${woche ? `${neu(r)} neu gefunden` : albumGoldText(r)}</span></span>
      <span class="ap-gb">${albumBalken(r, woche)}</span>${albumPunkteHtml(r, woche, true)}</button>`; }
  else eins = gkGitter(g1, me, { sz: 46, gross: true, sub: miniAb }); /* 10.85: kompaktes Raster statt Laufliste */
  const gold = `<div class="gk-gold ap-gold${g1.length === 1 ? " einzel" : ""}"><span class="pod-krone">${svg("crown")}</span>
    <div class="gk-t">Platz 1 · ${pkt(wert(g1[0]))} Punkte${g1.length > 1 ? `<small>${g1.length} Spieler teilen sich Platz 1</small>` : ""}</div>${eins}</div>`;
  const klein = (n, g) => { if (!g.length) return "";
    const kopf = `<div class="gk-h"><span class="gk-med">${n}</span><span>${pkt(wert(g[0]))} Punkte${mehr(g)}</span></div>`;
    if (g.length > 1) return `<div class="gk-k gk-k${n} gk-licht ap-k">${kopf}${liste(g)}</div>`;
    const r = g[0];
    return `<div class="gk-k gk-k${n} gk-licht ap-k einzel"><button class="ap-einzeln ${r.id === me ? "me" : ""}" data-pid="${esc(r.id)}">${kopf}${avatarLv(r, 42)}<b>${name(r)}</b>
      <span class="ap-lz"><span>${woche ? "Woche" : "Album"}</span><span>${zahl(r)}</span></span>${albumBalken(r, woche)}${albumPunkteHtml(r, woche)}</button></div>`; };
  /* 10.85: geteilte Plätze 2/3 als Raster über die volle Breite */
  const rasterK = (n, g) => g.length ? `<div class="gk-k gk-k${n} gk-licht gk-raster ap-k"><div class="gk-h"><span class="gk-med">${n}</span><span class="gk-rz"><b>${pkt(wert(g[0]))} Punkte</b>${g.length > 1 ? `<small>${g.length} Spieler</small>` : ""}</span></div>${gkGitter(g, me, { sub: miniAb })}</div>` : "";
  const zd = g2.length > 1 || g3.length > 1 ? `<div class="gk-zd gk-zd-r">${rasterK(2, g2)}${rasterK(3, g3)}</div>` : `<div class="gk-zd">${klein(2, g2)}${klein(3, g3)}</div>`;
  return `<div class="gk ap">${gold}${g2.length ? zd : ""}</div>`;
}
let albRotTimer = 0;
function albumRotieren(box) {
  clearInterval(albRotTimer); albRotTimer = 0;
  const listen = [...box.querySelectorAll(".ap-rot.laeuft")]; if (!listen.length) return;
  let ruhig = false; try { ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  albRotTimer = setInterval(() => {
    if (!document.body.contains(box)) { clearInterval(albRotTimer); albRotTimer = 0; return; }
    if (document.hidden) return;
    listen.forEach(l => { const inn = l.firstElementChild, erst = inn && inn.firstElementChild; if (!erst || inn.dataset.lauf) return;
      const h = erst.getBoundingClientRect().height + (parseFloat(getComputedStyle(erst).marginBottom) || 0);
      const fertig = () => { inn.style.transition = "none"; inn.appendChild(erst); inn.style.transform = ""; delete inn.dataset.lauf; };
      if (ruhig) { fertig(); return; }
      inn.dataset.lauf = "1"; inn.style.transition = "transform .7s ease"; inn.style.transform = `translateY(${-h}px)`;
      setTimeout(fertig, 750); });
  }, 3200);
}
/* Schaufenster: Mini-Album mit 66 Plätzen. st = 66 Ziffern (eigenes Album vom Gerät, sonst aus der Albumliste) */
/* 10.158: Personen im Spielerprofil, als Zahlen je Stufe (welche Karten jemand hat, steht nicht in der Rangliste) */
function albumPersonenHtml(r) {
  if (!albumMitPers()) return ""; const ax = albumAx(r); if (!AX_RE.test(ax || "")) return "";
  const [, x, g, s, b] = ax.split(".").map(Number), n = pkOffene().length, da = x + g + s + b, w = z => (Math.min(1, z / n) * 100).toFixed(1) + "%"; if (!da) return "";
  return `<div class="alb-pers"><p class="small" style="margin:10px 0 5px"><b>Personen der Bibel</b> <span class="muted">${da} von ${n}</span></p><span class="alb-bar alb-st">${[da, x + g + s, x + g, x].map((z, i) => z ? `<i class="b${i + 1}" style="left:0;width:${w(z)}"></i>` : "").join("")}</span>
    <div class="alb-zahl">${x ? `<span class="z4">${x} Regenbogen</span>` : ""}<span class="z3">${g} Gold</span><span class="z2">${s} Silber</span><span class="z1">${b} Bronze</span></div></div>`;
}
function albumSchaufenster(r, istIch, st) {
  if (smIch(r)) st = smStText();
  const pers = albumPersonenHtml(r), rb = smIch(r) && albumMitPers() ? rqStand().b : [], nR = albumMitPers() && AX_RE.test(albumAx(r) || "") ? parseInt(albumAx(r), 10) : 0;
  if (!st || !/[1-3]/.test(st)) return pers || `<p class="small muted" style="margin:8px 0 0">${istIch ? "Dein Album ist noch leer." : `${esc(r.name)} hat noch keine Karten im Album – oder sie sind noch nicht übertragen (bis zu ein paar Stunden).`}</p>`;
  const z = [3, 2, 1].map(s => st.split("").filter(c => +c === s).length), [g, s, b] = z, ich = istIch ? "" : smStText();
  const plaetze = st.split("").map((c, i) => `<i class="alb-p s${rb.includes(i) ? 4 : c}" style="--gl:${SM_GLAS[ALL[i].gi]}" title="${esc(ALL[i].b)} · ${rb.includes(i) ? "Regenbogen" : c > 0 ? SM_STUFE[c] : "fehlt"}"></i>`).join("");
  const meister = GROUPS.map((gr, gi) => ALL.map((x, i) => [x, i]).filter(([x]) => x.gi === gi).every(([, i]) => st[i] === "3") ? gr.name : "").filter(Boolean);
  const nurEr = ich ? st.split("").map((c, i) => c === "3" && ich[i] !== "3" ? ALL[i].b : "").filter(Boolean) : [];
  return `<div class="alb-sf">${pers ? `<p class="small" style="margin:0 0 5px"><b>Bücher</b></p>` : ""}<div class="alb-raster">${plaetze}</div>
    <div class="alb-zahl">${nR ? `<span class="z4">${nR} Regenbogen</span>` : ""}<span class="z3">${Math.max(0, g - nR)} Gold</span><span class="z2">${s} Silber</span><span class="z1">${b} Bronze</span><span>${66 - b - s - g} fehlen</span></div>
    ${meister.length ? `<p class="small" style="margin:6px 0 0"><b>Ganz in Gold:</b> ${esc(meister.join(", "))}</p>` : ""}
    ${nurEr.length ? `<p class="small muted" style="margin:4px 0 0">In Gold, was dir noch fehlt: ${esc(nurEr.slice(0, 6).join(", "))}${nurEr.length > 6 ? ` und ${nurEr.length - 6} weitere` : ""}</p>` : ""}${pers}</div>`;
}
async function albumVonSpieler(r) { /* 66 Ziffern oder "" */
  if (smIch(r)) return smStText();
  const L = window.LB; if (!L || !L.albumListe) return "";
  try {
    let m = await L.albumListe(), st = smUnpack(m && m[r.id]);
    /* 10.17: Rangliste kennt schon Karten, die gemerkte Albumliste aber noch nicht → einmal frisch holen (höchstens alle 30 Min.) */
    if (!/[1-3]/.test(st) && albumZahlen(r) && albumPunkte(r) > 0) { m = await L.albumListe(true); st = smUnpack(m && m[r.id]); }
    return st;
  } catch (e) { return ""; }
}

/* ---------- 9.85: Ankündigung (einmal) und kurze Tour beim ersten Öffnen ---------- */
function smAnkuendigen() {
  if (!smFrei()) return;
  const m = smInit(); if (m.ah || !S.lbName) return;
  setTimeout(() => {
    if (current !== "home" || document.querySelector(".modal, .sm-ov, .sm-tour") || m.ah) return;
    m.ah = 1; save();
    const karten = [[0, 1], [18, 2], [42, 3]].map(([i, st]) => `<span class="sm-ank-k">${smKarteHtml(i, st)}</span>`).join("");
    modal(`<div class="rb-fenster sm-ank"><div class="sm-ank-f">${karten}</div><small class="sm-ank-neu">NEU</small><h2>Das Sammelalbum</h2>
      <p>Sammle ${smGemischt() ? `66 Bibelbücher und ${PERSONEN.length} Personen der Bibel` : "alle 66 Bibelbücher"} als Karten – von Bronze bis Gold. Beim Spielen sammelst du <b>Manna</b>, damit öffnest du goldene Krüge mit je 4 Karten.</p>
      <p class="sm-ank-g">${smKrugIc("silber")}<span>Dein <b>erster Krug</b> ist ein Geschenk!</span></p>
      <button class="btn primary" data-close="los">Startkrug öffnen</button><button class="btn ghost" data-close="">Später</button></div>`,
      w => { if (w === "los") go("album"); }).dataset.frei = "1";
  }, 1500);
}
const SM_TOUR = [
  { sel: ".smt-karte", t: "Krüge und Manna", x: "Ein goldener Krug kostet 10 Manna und enthält 4 Karten – bis zu 3 am Tag, neue jeden Morgen um " + SM_KRUG_STUNDE + " Uhr. Manna gibt es fürs Spielen. Dein erster Krug ist ein Geschenk." },
  { sel: ".smt-leiste", t: "Ziele und Tauschbeutel", get x() { return smRegel2() ? "Treue-Siegel: jeder 7. Krug ist ein Silberkrug (1 Silber sicher). Geschenk: jede 7. Schatztruhe schenkt einen Goldkrug." + this.x2 : "Treue-Siegel: jeder 7. Krug hat sicher Gold. Geschenk: jede 7. Schatztruhe schenkt einen Krug." + this.x2; }, x2: " In den Säckchen sammeln sich doppelte Karten und alte Karten, die durch eine bessere ersetzt wurden – 4 davon machen eine Karte eine Stufe besser. Antippen erklärt alles." }
];
function smTour() {
  const m = smInit(); if (m.tour || current !== "album" || document.querySelector(".modal, .sm-ov, .sm-tour")) return;
  let k = 0; const ov = document.createElement("div"); ov.className = "sm-tour"; document.body.appendChild(ov);
  const ende = () => { ov.remove(); m.tour = 1; save(); removeEventListener("resize", zeigen); };
  function zeigen() {
    const T = SM_TOUR[k], el = document.querySelector(T.sel); if (!el) return ende();
    el.scrollIntoView({ block: "center" });
    const r = el.getBoundingClientRect(), pad = 6, unten = r.top + r.height / 2 < innerHeight / 2;
    ov.innerHTML = `<div class="sm-tour-loch" style="left:${r.left - pad}px;top:${r.top - pad}px;width:${r.width + 2 * pad}px;height:${r.height + 2 * pad}px"></div>
      <div class="sm-tour-bl" style="${unten ? `top:${r.bottom + 16}px` : `bottom:${innerHeight - r.top + 16}px`}"><small>${k + 1} / ${SM_TOUR.length}</small><b>${T.t}</b><p>${T.x}</p>
      <div class="sm-tour-kn"><button class="btn ghost mini" data-t="weg">Überspringen</button><button class="btn primary mini" data-t="vor">${k < SM_TOUR.length - 1 ? "Weiter" : "Los geht’s"}</button></div></div>`;
    ov.querySelector('[data-t="weg"]').onclick = () => { SFX.tap(); ende(); };
    ov.querySelector('[data-t="vor"]').onclick = () => { SFX.tap(); if (++k >= SM_TOUR.length) { ende(); scrollTo({ top: 0, behavior: "smooth" }); } else zeigen(); };
  }
  addEventListener("resize", zeigen); zeigen();
}

/* ---------- Jahresrückblick ---------- */
/* Sichtbar vom 26. bis 31.12. (10.179, MiDo; vorher bis 6.1.) (Datum zum Testen mit ?edDatum=… auf localhost). Ring und Profil-Knopf
   richten sich auch in der Beta nach dem Datum; die Ansicht selbst lässt sich dort übers Testlabor immer öffnen */
function rbJahr() {
  const t = edTag(), d = datumVon(t), y = d.getFullYear();
  return t >= dayNum(`${y}-12-26`) ? y : 0;
}
/* 10.170 (MiDo): Der Rückblick in der Beta zeigt das echte Live-Album (sm2) – nur lesen, nichts wird gespeichert */
const rbLiveAlbum = () => typeof BETA !== "undefined" && BETA && !!(S.sm2 && Array.isArray(S.sm2.album));
const rbSm = () => { if (!rbLiveAlbum()) return smInit(); const m = S.sm2; return { album: m.album.slice(0, 66).map(x => Math.max(0, Math.min(SM_MAX, x | 0))), gv: +m.gv || 0, ga: +m.ga || 0 }; };
const rbSichtbar = () => rbJahr() || (typeof BETA !== "undefined" && BETA ? datumVon(edTag()).getFullYear() : 0);
function rbDaten() {
  const q = (S.xq && S.xq.q) || {}, ber = {};
  Object.entries(q).forEach(([k, v]) => { const b = { vers: "Lernen", lektion: "Lernen", spickzettel: "Lernen", luecke: "Solo", blitz: "Solo", kette: "Solo", bib: "Biblionär", duell: "Arena", duelleigen: "Arena" }[k]; if (b) ber[b] = (ber[b] || 0) + (+v || 0); });
  const summe = Object.values(ber).reduce((a, b) => a + b, 0) || 1, liste = Object.entries(ber).sort((a, b) => b[1] - a[1]);
  const buecher = GROUPS.reduce((a, g, gi) => a + (S.stars[gi] ? g.books.length : 0), 0);
  const vk = VERS_DES_TAGES[hash("rb|" + (S.pid || S.lbName || "x")) % VERS_DES_TAGES.length];
  return { jahr: rbSichtbar(), right: S.right | 0, xp: Math.round(S.xp), level: levelOf(S.xp), serie: S.bestStreak | 0, buecher, ber: liste.map(([k, v]) => [k, Math.round(v / summe * 100)]), lieb: liste.length ? liste[0][0] : "",
    kette: S.bestChain | 0, blitz: S.bestBlitz | 0, bib: S.bibRekord | 0, siege: S.duSiege | 0, duelle: S.duSpiele | 0, vers: VERSE[vk] || ["Dein Wort ist meines Fußes Leuchte und ein Licht auf meinem Weg.", "Psalm 119,105"], album: rbSm().album.filter(v => v > 0).length, gold: Math.max(0, rbSm().gv - rbSm().ga), manna: Math.max(0, +rbSm().gv || 0), /* 10.126: insgesamt gesammeltes Manna */
    aSt: [3, 2, 1].map(x => rbSm().album.filter(v => v === x).length), adv: rbAdvent(), wo: rbWoche(rbSichtbar()) };
}
/* 10.123: Advent in Bethlehem – geöffnete Türchen (eigener Schmuck-Anteil wird seit 10.124 nicht gezeigt, nur die Gemeinde) (Werte aus advent.js, ohne Testmodus) */
function rbAdvent() {
  try { const tueren = typeof adEcht === "function" ? Object.keys(adEcht().o).length : 0, schmuck = typeof schEcht === "function" ? schEcht().g | 0 : 0;
    const gem = typeof schSumme === "function" ? schSumme() : 0, ziel = typeof SCH_ZIEL !== "undefined" ? SCH_ZIEL : 0, von = typeof AD_TAGE !== "undefined" ? AD_TAGE.length : 25;
    return { tueren, von, schmuck, gem, ziel, voll: !!ziel && gem >= ziel }; } catch (e) { return { tueren: 0, von: 25, schmuck: 0, gem: 0, ziel: 0, voll: false }; }
}
/* 10.123: Wochenspiele – Podestplätze beim Biblionär der Woche (S.bwPreise "2026-W47:2", Sieger auch in S.bwSiege) und bei der Schätzfrage (S.szPreise) */
function rbWoche(jahr) {
  const imJahr = x => typeof x === "string" && x.startsWith(String(jahr));
  const plaetze = (l, extra1) => [1, 2, 3].map(p => { const w = new Set((Array.isArray(l) ? l : []).filter(x => imJahr(x) && x.endsWith(":" + p)).map(x => x.split(":")[0]));
    if (p === 1 && Array.isArray(extra1)) extra1.filter(imJahr).forEach(x => w.add(x.split(":")[0])); return w.size; });
  const bw = plaetze(S.bwPreise, S.bwSiege), sz = plaetze(S.szPreise), szAnz = Object.keys(S.sz && typeof S.sz === "object" ? S.sz : {}).filter(imJahr).length;
  return { bw, sz, szAnz, summe: bw[0] + bw[1] + bw[2] + sz[0] + sz[1] + sz[2] };
}
/* 10.60: kleines Overlay unter der Kopfzeile – drei Zahlen, „Ansehen“ und „Teilen“ */
function rbPop(jahr) {
  const alt = document.querySelector(".rb-pop"); if (alt) { alt.remove(); return; }
  const kopf = screen.querySelector(".start-aufg"), btn = screen.querySelector('[data-ev="rb"]'); if (!kopf) { rbSeite = 0; go("rueckblick"); return; }
  const m = smInit(); if (m.rb.p !== jahr) { m.rb.p = jahr; save(); const n = btn && btn.querySelector(".ev-neu"); if (n) n.remove(); }
  const D = rbDaten(), p = document.createElement("div"); p.className = "rb-pop"; p.setAttribute("role", "dialog"); p.setAttribute("aria-label", "Dein Bibeljahr " + jahr);
  p.innerHTML = `<h3>${SM_ALBUM_SVG}Dein Bibeljahr ${jahr}</h3><p>Dein Rückblick ist da${rbJahr() ? " – bis 31. Dezember" : ""}.</p>
    <div class="st"><span><b>${pkt(D.right)}</b>richtig</span><span><b>${D.buecher}/66</b>Bücher</span><span><b>${D.level}</b>Level</span></div>
    <div class="bt"><button class="btn primary" data-a="los">Ansehen</button><button class="btn" data-a="teilen">Teilen</button></div>`;
  kopf.appendChild(p);
  if (btn) { const b = btn.getBoundingClientRect(), pr = p.getBoundingClientRect(); p.style.setProperty("--pfeil", Math.min(pr.width - 26, Math.max(12, pr.right - (b.left + b.width / 2) - 7)) + "px"); }
  const zu = () => { p.remove(); document.removeEventListener("click", weg, true); };
  const weg = e => { if (!p.contains(e.target) && !(btn && btn.contains(e.target))) zu(); };
  setTimeout(() => document.addEventListener("click", weg, true), 0);
  p.querySelector('[data-a="los"]').onclick = () => { SFX.tap(); zu(); rbSeite = 0; go("rueckblick"); };
  p.querySelector('[data-a="teilen"]').onclick = () => { SFX.tap(); zu(); rbSeite = 99; /* letzte Seite = Teilen */ go("rueckblick"); };
}
const RB_FARBE = { Lernen: "#7fc8ff", Solo: "#c49bff", Biblionär: "#7be04a", Arena: "#ff8a5c" };
/* ---------- 10.65: Jahreszähler (Runden je Spielart) – gezählt über spielWdh, Lernvers über die XP-Quelle ---------- */
const rbzJahr = () => { try { return datumVon(edTag()).getFullYear(); } catch (e) { return new Date().getFullYear(); } };
function rbz() { const j = rbzJahr(); if (!S.rbz || S.rbz.j !== j || typeof S.rbz.s !== "object") { if (S.rbz && typeof S.rbz.s === "object" && S.rbz.j < j) S.rbzAlt = { j: S.rbz.j, s: S.rbz.s }; S.rbz = { j, s: {} }; } return S.rbz; }
/* 10.123: Zähler des Rückblick-Jahres – ab 1.1. stehen die Runden des Vorjahres in S.rbzAlt (vorher war die Aufteilung der Ketten an Neujahr weg) */
function rbzFuer(j) { const z = rbz(); if (z.j === j) return z; return S.rbzAlt && S.rbzAlt.j === j && typeof S.rbzAlt.s === "object" ? S.rbzAlt : { j, s: {} }; }
function rbzZaehlen(key) { if (!key || typeof gesperrt !== "undefined" && gesperrt) return; const k = /^lektion-/.test(key) ? "lektion" : key, z = rbz(); z.s[k] = (z.s[k] | 0) + 1; }
function rbzMischen(r) { if (!r) return; const z = rbz(), misch = (q, ziel) => Object.entries(q.s).forEach(([k, v]) => { ziel.s[k] = Math.max(ziel.s[k] | 0, v | 0); });
  [r.rbz, r.rbzAlt].forEach(x => { if (!x || typeof x.s !== "object") return; if (x.j === z.j) { misch(x, z); return; }
    if (x.j < z.j && !(S.rbzAlt && S.rbzAlt.j > x.j)) { if (!S.rbzAlt || S.rbzAlt.j !== x.j || typeof S.rbzAlt.s !== "object") S.rbzAlt = { j: x.j, s: {} }; misch(x, S.rbzAlt); } }); }
if (typeof spielWdh === "function") { const rbzWdhOrig = spielWdh; spielWdh = function (key, stufen) { try { rbzZaehlen(key); } catch (e) {} return rbzWdhOrig(key, stufen); }; }

/* Spielarten mit Name, Symbol und Farbe (Solo-Schlüssel aus spielWdh, Duell-Schlüssel aus DU_TYPEN) */
const RB_ART = {
  lektion: ["Lektionen", "book", "#5c9dff"], vers: ["Lernvers", "scroll", "#7fc8ff"], luecke: ["Lückentext", "mikro", "#c49bff"], blitz: ["Blitz", "bolt", "#ff8a5c"],
  "kette-bibel": ["Kette Bibel", "kette-bibel", "#ffb54a"], "kette-at": ["Kette AT", "kette-at", "#ffd27a"], "kette-nt": ["Kette NT", "kette-nt", "#ff9f3a"], "kette-rueck": ["Rückwärts", "kette-rueck", "#e0a050"],
  "tk-gebote": ["Zehn Gebote", "tafeln", "#b38cff"], "tk-schoepfung": ["Schöpfung", "schoepfung", "#5fe0b0"], "tk-plagen": ["Plagen", "plagen", "#e8475f"],
  "kette-gebote": ["Zehn Gebote", "tafeln", "#b38cff"], "kette-schoepfung": ["Schöpfung", "schoepfung", "#5fe0b0"], "kette-plagen": ["Plagen", "plagen", "#e8475f"],
  "bib-solo": ["Biblionär", "biblionaer", "#7be04a"], quiz: ["Biblionär", "biblionaer", "#7be04a"]
};
let rbArtF = null; /* 10.161: Farb-Ersatz nur fürs Teilen-Bild */
const rbArt = k => rbArtF && rbArtF[k] ? rbArtF[k] : k === "__rest" ? ["Weitere", "star", "#6f78c0"] :  RB_ART[k] || [(typeof DU_TYPEN !== "undefined" && DU_TYPEN[k] && DU_TYPEN[k].name) || k, "star", "#9aa3d6"];
/* Solo: Runden je Spielart; zu wenig gezählt (Zähler erst seit 10.65) → Anteil nach XP-Quellen */
/* 10.74: Solo-Spiele zählen – Grundlage ist die Zahl der XP-Vergaben je Quelle (S.xq.n, seit 6.11.2026 ≈ gespielte Runden), die genaue Rundenzählung
   (S.rbz, seit 10.65) gilt, wo sie höher ist; die Ketten werden nach der genauen Zählung auf die einzelnen Ketten aufgeteilt. */
function rbSolo() {
  const s = rbzFuer(rbSichtbar()).s, n = (S.xq && S.xq.n) || {}, erg = {};
  [["lektion", "lektion"], ["vers", "vers"], ["luecke", "luecke"], ["blitz", "blitz"], ["bib-solo", "bib"]].forEach(([k, q]) => { erg[k] = Math.max(+n[q] || 0, s[k] | 0); });
  const ketten = Object.entries(s).filter(([k, v]) => /^(kette-|tk-)/.test(k) && v > 0 && RB_ART[k]), kSum = ketten.reduce((a, [, v]) => a + v, 0), kGes = Math.max(+n.kette || 0, kSum);
  if (kSum) ketten.forEach(([k, v]) => { erg[k] = Math.round(kGes * v / kSum); }); else if (kGes) erg.kette = kGes;
  const liste = Object.entries(erg).filter(([, v]) => v > 0), summe = liste.reduce((a, [, v]) => a + v, 0);
  return { nachXp: false, summe, liste: liste.sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, v, Math.round(v / (summe || 1) * 100)]) };
}
RB_ART.kette = ["Ketten", "kette-bibel", "#ffb54a"];
/* Duelle des Jahres: 1× am Tag aus der Datenbank (bis 400), sonst die Duelle auf dem Gerät */
let rbDu = null, rbDuLaedt = false, rbSpieler = null;
function rbDuLaden(jahr) {
  if (rbDu || rbDuLaedt) return;
  const key = "bq-rbdu:" + (S.pid || "x"), tag = today();
  try { const c = JSON.parse(localStorage.getItem(key) || "null"); if (c && c.t === tag && c.j === jahr && Array.isArray(c.d)) { rbDu = c.d; return; } } catch (e) {}
  const kurz = d => { const ich = S.pid, opp = (d.teil || []).find(p => p !== ich) || "", erg = d.ergebnisse || {}; return { t: duTypVon(d), a: d.art, e: d.erstellt, o: opp, n: (d.namen || {})[opp] || (d.von === ich ? d.anName : d.vonName) || "?", m: erg[ich] || null, g: erg[opp] || null }; };
  const lokal = () => (Array.isArray(duListe) ? duListe : []).map(kurz);
  const L = window.LB;
  if (!L || !L.ok || !L.duelleSeit || !S.pid) { rbDu = lokal(); return; }
  rbDuLaedt = true;
  L.duelleSeit(S.pid, Date.UTC(jahr, 0, 1) - 3600e3, 400).then(l => { rbDu = l.map(kurz); try { localStorage.setItem(key, JSON.stringify({ t: tag, j: jahr, d: rbDu })); } catch (e) {} })
    .catch(() => { rbDu = lokal(); }).finally(() => { rbDuLaedt = false; if (current === "rueckblick") VIEWS.rueckblick(); });
}
function rbDuStat(jahr) {
  const von = Date.UTC(jahr, 0, 1) - 3600e3, bis = Date.UTC(jahr + 1, 0, 1) - 3600e3;
  const l = (rbDu || []).filter(d => d.t && d.m && d.e >= von && d.e < bis);
  const art = {}, geg = {}; let s = 0, u = 0, n = 0;
  l.forEach(d => {
    art[d.t] = (art[d.t] | 0) + 1;
    const g = geg[d.o] || (geg[d.o] = { pid: d.o, name: d.n, n: 0, s: 0, u: 0, l: 0, zuletzt: 0 }); g.n++; g.zuletzt = Math.max(g.zuletzt, d.e); if (d.n && d.n !== "?") g.name = d.n;
    if (d.g) { const v = duVgl(d.m, d.g, d.a); if (v > 0) { s++; g.s++; } else if (v < 0) { n++; g.l++; } else { u++; g.u++; } }
  });
  const summe = l.length, arten = Object.entries(art).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, v, Math.round(v / (summe || 1) * 100)]);
  const gegner = Object.values(geg).filter(g => g.pid).sort((a, b) => b.n - a.n || b.zuletzt - a.zuletzt);
  return { summe, s, u, n, arten, gegner };
}
const RB_ZAHL = (z, txt = pkt(z)) => `<b class="rb-cnt" data-z="${+z || 0}">${txt}</b>`;
/* 10.128: Kachel mit Symbol-Medaillon und eigener Farbe */
const rbKachel = (z, t, ic, f, d) => `<span class="rb-an" style="--kc:${f};--d:${d}ms"><span class="rbx-kic">${svg(ic) || ""}</span>${RB_ZAHL(z)}<i>${t}</i></span>`;
function rbBalken(liste) {
  return `<div class="rbx-bars">${liste.slice(0, 7).map(([k, v, p], i) => { const [name, ic, farbe] = rbArt(k);
    return `<div class="rbx-bar rb-an" style="--c:${farbe};--d:${200 + i * 90}ms"><span class="rbx-ic">${svg(ic) || ""}</span><span class="rbx-bn">${esc(name)}</span><span class="rbx-track"><i style="--p:${Math.max(3, p)}%"></i></span><b>${p} %</b></div>`; }).join("")}
    ${liste.length > 7 ? `<div class="rbx-mehr rb-an" style="--d:900ms">+ ${liste.length - 7} weitere</div>` : ""}</div>`;
}
const rbAv = (pid, name, gr) => { const r = (rbSpieler || []).find(x => x.id === pid) || { name }; return avatarHtml(Object.assign({ name }, r), gr); };

let rbSeite = 0, rbFormat = "status", rbGemeinde = null, rbGegZeigen = true, rbBildNr = 0;
VIEWS.rueckblick = () => {
  const D = rbDaten(), m = smInit();
  if (!D.jahr) { go("home"); return; }
  if (rbGemeinde === null && window.LB && LB.alleSpieler) { rbGemeinde = 0; LB.alleSpieler().then(l => { rbSpieler = l || []; rbGemeinde = (l || []).reduce((a, r) => a + (+r.xp || 0), 0); if (current === "rueckblick") VIEWS.rueckblick(); }).catch(() => {}); }
  rbDuLaden(D.jahr);
  const name = S.lbName || "du", solo = rbSolo(), du = rbDuStat(D.jahr), fav = du.gegner[0];
  const seiten = [];
  const k = (id, farbe, html, kl = "") => seiten.push({ id, html: `<div class="rb-k rbx ${kl}" style="--rc:${farbe}"><span class="rbx-licht" aria-hidden="true"></span>${html}</div>` });
  /* 10.131: Startfolie hochwertiger – Gemeinde, Strahlenkranz, drei Vorgeschmack-Zahlen, Vers (MiDo) */
  { const gid = meineGem(), gi = gid === "gast" ? null : gemInfo(gid);
    k("intro", "#f2c14e", `<div class="rbx-gemchip rb-an" style="--d:60ms">${gemLogoHtml(gi, 26)}<b>${gi ? esc(gi.name) : "Bibelbuch-Quest"}</b></div>
    <span class="rbx-emblem rb-an" style="--d:160ms"><i class="rbx-kranz" aria-hidden="true"></i><img src="icons/icon-192.png" alt=""></span>
    <h2 class="rbx-titel rb-an" style="--d:320ms">Dein Bibeljahr<span>${D.jahr}</span></h2>
    <p class="rbx-hallo rb-an" style="--d:480ms">Schön, dass du dabei warst, <b>${esc(name)}</b>!</p>
    <div class="rbx-vorab rb-an" style="--d:620ms"><span style="--kc:#f2c14e"><b>${pkt(D.level)}</b>Level</span><span style="--kc:#5fe0b0"><b>${pkt(D.buecher)}</b>Bücher</span><span style="--kc:#ff9f5a"><b>${pkt(D.serie)}</b>${D.serie === 1 ? "Tag" : "Tage"} in Folge</span></div>
    <p class="rbx-introvers rb-an" style="--d:760ms">„Dein Wort ist meines Fußes Leuchte und ein Licht auf meinem Weg.“<i>Psalm 119,105</i></p>
    <em class="rbx-tipp rb-an" style="--d:1000ms">Tippe, um dein Jahr zu sehen ›</em>`, "rbx-intro"); }
  /* 10.128: Zahlen-Folie bunt mit Symbolen, Treue (längste Serie) gehört jetzt hierher (MiDo) */
  k("zahlen", "#7fc8ff", `<small class="rb-an">Dein Jahr in Zahlen</small><div class="rbx-kacheln bunt">
    ${[[D.right, "richtige Antworten", "target", "#7fc8ff"], [D.xp, "XP gesammelt", "star", "#b38cff"], [D.level, "Level erreicht", "crown", "#f2c14e"], [D.buecher, "von 66 Büchern gelernt", "book", "#5fe0b0"],
      [D.manna, "Manna gesammelt", "manna", "#ffd27a"], [D.serie, D.serie === 1 ? "Tag in Folge" : "Tage in Folge", "fire", "#ff9f5a"]].map(([z, t, ic, f], i) => rbKachel(z, t, ic, f, 150 + i * 100)).join("")}</div>`);
  /* 10.128: eigene Treue-Folie entfällt – Serie steht in den Zahlen */
  const sTop = solo.liste[0];
  k("solo", "#c49bff", `<small class="rb-an">Solo · Deine Spielarten</small>${sTop ? `<div class="rbx-top rb-an" style="--d:120ms;--c:${rbArt(sTop[0])[2]}"><span class="rbx-ic gross">${svg(rbArt(sTop[0])[1]) || ""}</span><span><i>Dein Lieblingsspiel</i><b>${esc(rbArt(sTop[0])[0])}</b></span></div>${rbBalken(solo.liste)}
    <p class="rbx-fuss rb-an" style="--d:1000ms">${solo.nachXp ? "Anteile nach gesammelten XP" : `${pkt(solo.summe)} Solo-Spiele gespielt`}</p>` : `<p class="rb-an">Noch keine Solo-Runden – ${D.jahr + 1} ist dein Jahr!</p>`}`);
  k("duell", "#ff8a5c", `<small class="rb-an">Duelle · Deine Spielarten</small>${rbDu === null || rbDuLaedt ? `<p class="rbx-laedt">Deine Duelle werden geladen …</p>` : du.summe ? `
    <div class="rbx-bilanz rb-an" style="--d:120ms"><span class="g">${RB_ZAHL(du.s)}<i>Siege</i></span><span class="u">${RB_ZAHL(du.u)}<i>Remis</i></span><span class="r">${RB_ZAHL(du.n)}<i>Niederlagen</i></span></div>
    ${rbBalken(du.arten)}<p class="rbx-fuss rb-an" style="--d:1000ms">${pkt(du.summe)} Duelle · ${S.duGesendet | 0} Herausforderungen gesendet · ${S.duAngenommen | 0} angenommen</p>` : `<p class="rb-an">Noch keine Duelle – fordere ${D.jahr + 1} jemanden heraus!</p>`}`);
  if (fav) {
    const partner = du.gegner.slice(1, 4);
    k("gegner", "#ff7fa8", `<small class="rb-an">Dein Lieblings-Gegner</small>
      <div class="rbx-fav rb-an" style="--d:150ms"><span class="rbx-fav-av">${rbAv(fav.pid, fav.name, 92)}</span><b class="rbx-fav-name">${esc(fav.name)}</b></div>
      <p class="rbx-fav-z rb-an" style="--d:380ms">${RB_ZAHL(fav.n)} ${fav.n === 1 ? "Duell" : "Duelle"} gegeneinander</p>
      <div class="rbx-mini rb-an" style="--d:520ms"><span class="g">${fav.s} Siege</span><span class="u">${fav.u} Remis</span><span class="r">${fav.l} Niederlagen</span></div>
      ${partner.length ? `<div class="rbx-partner rb-an" style="--d:700ms"><i>Weitere Duell-Partner</i>${partner.map(g => `<span>${rbAv(g.pid, g.name, 30)}<b>${esc(g.name)}</b><em>${g.n}×</em></span>`).join("")}</div>` : ""}
      <p class="rbx-fuss rb-an" style="--d:900ms">${du.gegner.length} verschiedene Gegner · „Eisen schärft Eisen“ (nach Sprüche 27,17)</p>`);
  } else k("gegner", "#ff7fa8", `<small class="rb-an">Dein Lieblings-Gegner</small>${rbDu === null || rbDuLaedt ? `<p class="rbx-laedt">Deine Duelle werden geladen …</p>`
    : `<p class="rb-an" style="--d:150ms">Noch kein Lieblings-Gegner – ${D.jahr + 1} wartet die Arena auf dich!</p><p class="rbx-fuss rb-an" style="--d:400ms">„Eisen schärft Eisen“ (nach Sprüche 27,17)</p>`}`); /* 10.66: Seite immer da, sonst verschieben sich die Seiten, wenn die Duelle nachladen */
  k("rekorde", "#66e0d0", `<small class="rb-an">Deine Rekorde</small><div class="rbx-kacheln bunt">
    ${[[D.kette, "Bücher in der Kette", "kette-bibel", "#ffb54a"], [D.blitz, "Blitz-Rekord", "bolt", "#ff8a5c"], [D.bib, "Biblionär-Punkte", "biblionaer", "#7be04a"], [D.siege, "Duell-Siege", "trophy", "#ff7fa8"]].map(([z, t, ic, f], i) => rbKachel(z, t, ic, f, 150 + i * 110)).join("")}</div>`); /* 10.128: bunt mit Symbolen */
  const med = (l, t) => `<div class="rbx-med">${l.map((n, i) => `<span class="p${i + 1}${n ? "" : " aus"}"><b>${n}×</b>Platz ${i + 1}</span>`).join("")}</div>`;
  k("woche", "#7be04a", `<small class="rb-an">Wochenspiele</small>
    <div class="rbx-wo rb-an" style="--d:150ms"><i>Biblionär der Woche</i>${med(D.wo.bw)}</div>
    <div class="rbx-wo rb-an" style="--d:380ms"><i>Schätzfrage der Woche</i>${med(D.wo.sz)}<em>${D.wo.szAnz === 1 ? "1 Woche" : D.wo.szAnz + " Wochen"} mitgeschätzt</em></div>
    <p class="rbx-fuss rb-an" style="--d:700ms">${D.wo.summe ? `${D.wo.summe}× auf dem Podest – stark!` : `Noch kein Podestplatz – ${D.jahr + 1} ist deine Chance!`}</p>`); /* 10.123 */
  /* 10.123: Album nach höchster Stufe (wie die Rangliste seit 10.122) */
  /* 10.125: Album schöner – Stufen-Leiste über 66 Bücher und drei Metall-Medaillons (MiDo) */
  const [ag, as, ab] = D.aSt, af = 66 - D.album;
  k("album", "#f2c14e", `<small class="rb-an">Sammelalbum</small>
    <div class="rbx-alb rb-an" style="--d:120ms"><div class="rbx-alb-bar" aria-hidden="true">${[["g", ag], ["s", as], ["b", ab], ["f", af]].filter(x => x[1] > 0).map(([c, n]) => `<i class="${c}" style="flex:${n}"></i>`).join("")}</div>
      <div class="rbx-alb-st">${[["g", ag, "Gold"], ["s", as, "Silber"], ["b", ab, "Bronze"]].map(([c, n, t], i) => `<span class="${c} rb-an" style="--d:${260 + i * 130}ms"><b class="rbx-alb-m">${RB_ZAHL(n)}</b><i>${t}</i></span>`).join("")}</div>
      <em class="rb-an" style="--d:700ms">${ag >= 66 ? "Alle 66 Karten in Gold – großartig!" : D.album >= 66 ? "Alle 66 Bücher gefunden" : `${D.album} von 66 Büchern gefunden`}</em></div>
`); /* 10.126: kein aktueller Manna-Stand mehr (MiDo) */
  /* 10.123: Advent in Bethlehem */
  const A = D.adv;
  /* 10.131: geschmückte Stadt als Bild, Zahlen als Kacheln (MiDo) */
  let stadt = ""; try { if (typeof bethlehem === "function") stadt = bethlehem({ heute: -1, offen: Object.keys(adEcht().o).map(Number), schmuck: typeof schStufe === "function" ? schStufe(A.gem) : undefined }); } catch (e) {}
  k("advent", "#ffd27a", `<small class="rb-an">Advent in Bethlehem</small>${stadt ? `<div class="rbx-stadt rb-an" style="--d:120ms">${stadt.replace(`viewBox="0 0 ${BL_W} ${BL_H}"`, `viewBox="0 150 ${BL_W} ${BL_H - 150}"`)}</div>` : ""}
    <div class="rbx-kacheln bunt rbx-adv-k">${rbKachel(A.tueren, `von ${A.von} Türchen geöffnet`, "star", "#ffd27a", 320)}${A.gem ? rbKachel(A.gem, "Schmuckstücke von der Gemeinde", "people", "#ff9f5a", 420) : ""}</div>
    <p class="rb-an" style="--d:650ms">${A.voll ? "Gemeinsam haben wir Bethlehem komplett geschmückt!" : A.gem ? "Gemeinsam haben wir Bethlehem für Weihnachten geschmückt." : "Schön, dass du den Advent mit uns gegangen bist!"}</p>`); /* 10.124: Gemeinde-Schmuck ja, eigener Anteil nein (MiDo) */
  /* 10.129: Gemeinsam = Gemeinde (Logo, Spieler, XP, dein Anteil) + deine Duell-Partner als Avatare (MiDo: Vorschlag 1+2) */
  { const gid = meineGem(), gast = gid === "gast", gi = gast ? null : gemInfo(gid), ab = Date.UTC(D.jahr, 0, 1) - 3600e3;
    const mit = (rbSpieler || []).filter(r => (gast || (r.g || GEM_STANDARD) === gid) && (!r.u || r.u >= ab));
    const gxp = mit.reduce((a, r) => a + (+r.xp || 0), 0), anteil = gxp ? Math.max(0.1, Math.round(S.xp / gxp * 1000) / 10) : 0;
    const zeig = du.gegner, avS = g => `<span title="${esc(g.name)}">${rbAv(g.pid, g.name, 34)}<em>${esc(g.name)}</em></span>`;
    /* 10.130: alle Partner; ab 11 laufen sie in zwei Reihen automatisch durch (MiDo: kein „+n“) */
    const reihen = zeig.length <= 10 ? `<div>${zeig.map(avS).join("")}</div>` : [0, 1].map(r => { const l = zeig.filter((g, i) => i % 2 === r), h = l.map(avS).join("");
      const dur = Math.max(24, l.length * 4); return `<div class="lauf" style="--dur:${dur}s"><div class="band" style="animation-delay:-${r ? dur / 2 : 0}s">${h}${h}</div></div>`; }).join(""); /* 10.131: beide Reihen gleiche Richtung, langsamer (MiDo) */
    k("gemeinsam", "#5fe0b0", `<small class="rb-an">Gemeinsam</small>
      <div class="rbx-gem rb-an" style="--d:120ms">${gemLogoHtml(gi, 44)}<b>${gast ? "Bibelbuch-Quest" : esc(gi ? gi.name : gemName(gid))}</b></div>
      ${rbSpieler === null ? `<p class="rbx-laedt">Gemeinde wird geladen …</p>` : `<div class="rbx-kacheln bunt drei">
        ${rbKachel(mit.length, gast ? "Spieler insgesamt" : "Spieler in deiner Gemeinde", "people", "#5fe0b0", 260)}${rbKachel(gxp, "XP alle zusammen", "star", "#b38cff", 360)}
        <span class="rb-an" style="--kc:#f2c14e;--d:460ms"><span class="rbx-kic">${svg("user") || ""}</span><b>${String(anteil).replace(".", ",")} %</b><i>davon von dir</i></span></div>`}
      ${zeig.length ? `<div class="rbx-mit rb-an" style="--d:620ms"><i>Mit diesen Menschen hast du gespielt</i>${reihen}</div>`
        : rbDu === null || rbDuLaedt ? "" : `<p class="rbx-fuss rb-an" style="--d:620ms">${D.jahr + 1} wartet die Arena – fordere jemanden heraus!</p>`}
      <p class="rbx-fuss rb-an" style="--d:900ms">„Ihr seid der Leib des Christus“ (nach 1. Korinther 12,27)</p>`); }
  k("vers", "#fff1c2", `<small class="rb-an">Dein Vers für ${D.jahr + 1}</small><blockquote class="rb-an" style="--d:200ms">${esc(D.vers[0])}</blockquote><cite class="rb-an" style="--d:600ms">${esc(D.vers[1])}</cite>`, "rb-vers");
  /* 10.66: letzte Seite hochwertiger – Bild im Rahmen, Schalter für den Lieblings-Gegner, Herausfordern, Menschenfischer-Hinweis */
  seiten.push({ id: "teilen", html: `<div class="rb-k rb-teil rbx rbx-teil" style="--rc:#f2c14e"><span class="rbx-licht" aria-hidden="true"></span>
      <small>Teilen</small><h3 class="rbx-teil-t">Teile dein Bibeljahr</h3>
      <p class="rbx-teilvers">„Erzählt unter den Völkern von seiner Herrlichkeit, unter allen Nationen von seinen Wundern!“<i>nach Psalm 96,3</i></p>
      <div class="rbx-rahmen"><div class="rb-vorschau" id="rbVorschau"><span class="muted small">Bild wird erstellt …</span></div></div>
      <button class="btn primary rbv-knopf" id="rbVideo"><i class="rbv-play" aria-hidden="true"></i> Als Video teilen${m.rb.g === D.jahr ? "" : " · +5 Manna"}</button>
      <button class="btn" id="rbTeilen">${svg("share") || ""} Als Bild teilen</button>
      <p class="rbx-fuss">Lade Freunde ein, mit dir die 66 Bücher zu entdecken.</p></div>` }); /* 10.131: Menschenfischer-Hinweis entfernt (MiDo) */
  rbSeite = Math.max(0, Math.min(seiten.length - 1, rbSeite));
  const neu = screen.dataset.rbs !== String(rbSeite); screen.dataset.rbs = rbSeite;
  screen.innerHTML = `<div class="rb${neu ? " rb-neu" : ""}"><div class="rb-balken">${seiten.map((_, i) => `<i class="${i <= rbSeite ? "an" : ""}"></i>`).join("")}</div>
    <button class="rb-zu" data-go="home" aria-label="Rückblick schließen">${svg("nein")}</button>
    <div class="rb-buehne" id="rbBuehne">${seiten[rbSeite].html}</div>
    <div class="rb-nav"><button class="btn" id="rbZur" ${rbSeite ? "" : "hidden"}>Zurück</button><button class="btn rb-teil-kurz" id="rbTeilKurz" ${rbSeite < seiten.length - 1 ? "" : "hidden"} aria-label="Rückblick als Video teilen">${svg("share") || ""} Teilen</button><button class="btn primary" id="rbWeiter" ${rbSeite < seiten.length - 1 ? "" : "hidden"}>Weiter</button></div></div>`;
  wireGo();
  const weiter = d => { const n = rbSeite + d; if (n < 0 || n >= seiten.length) return; rbSeite = n; SFX.tap(); VIEWS.rueckblick(); };
  $("rbWeiter").onclick = () => weiter(1); $("rbZur").onclick = () => weiter(-1);
  $("rbTeilKurz").onclick = () => { SFX.tap(); rbVideoStart(); }; /* 10.75: Teilen auf jeder Folie */
  $("rbBuehne").onclick = e => { if (e.target.closest("button,input,label")) return; const r = e.currentTarget.getBoundingClientRect(); weiter(e.clientX < r.left + r.width * .35 ? -1 : 1); }; /* 10.127: links tippen = zurück, sonst weiter (MiDo) */
  let x0 = null; $("rbBuehne").ontouchstart = e => { x0 = e.touches[0].clientX; }; $("rbBuehne").ontouchend = e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) weiter(dx < 0 ? 1 : -1); x0 = null; };
  rbAnimieren(neu);
  if (rbSeite === seiten.length - 1) rbTeilenSeite(D);
};
/* Zahlen zählen hoch (nur beim ersten Zeigen einer Seite, nicht bei reduzierter Bewegung) */
function rbAnimieren(neu) {
  const still = !neu || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  screen.querySelectorAll(".rb-cnt").forEach(el => { const z = +el.dataset.z || 0; if (still || z < 2) return; const t0 = performance.now(), dauer = 900;
    const schritt = t => { const p = Math.min(1, (t - t0) / dauer), w = Math.round(z * (1 - Math.pow(1 - p, 3))); el.textContent = pkt(w); if (p < 1 && el.isConnected) requestAnimationFrame(schritt); }; el.textContent = "0"; requestAnimationFrame(schritt); });
}
/* 10.68: Karte mit Ring (Anteile der Spielarten), Zahl in der Mitte und Legende – für Solo und Duelle gleich */
function rbRing(cx, mx, my, r, dicke, liste, p = 1) {
  const sl = liste.slice(0, 5), ges = sl.reduce((a, x) => a + x[2], 0), rest = Math.max(0, 100 - ges); let w0 = -Math.PI / 2;
  cx.beginPath(); cx.arc(mx, my, r, 0, Math.PI * 2); cx.strokeStyle = "#ffffff12"; cx.lineWidth = dicke; cx.stroke();
  [...sl.map(x => [x[2], rbArt(x[0])[2]]), [rest, "#3a4278"]].forEach(([q, f]) => { if (q <= 0) return; const w1 = w0 + Math.PI * 2 * q / 100 * p;
    if (w1 - w0 > 0.07) { cx.beginPath(); cx.arc(mx, my, r, w0 + 0.03, w1 - 0.03); cx.strokeStyle = f; cx.lineWidth = dicke; cx.lineCap = "butt"; cx.stroke(); } w0 = w1; });
}
function rbRingKarte(cx, F, karte, x, y, bw, bh, titel, farbe, liste, mitte, mitteT, leer) {
  karte(x, y, bw, bh, farbe); cx.textAlign = "left"; cx.fillStyle = farbe; F(800, 34); cx.fillText(titel, x + 30, y + 56);
  const sl = liste.slice(0, 5); if (!sl.length) { cx.fillStyle = "#c9d1ff"; F(600, 30); cx.textAlign = "center"; cx.fillText(leer, x + bw / 2, y + 220); return; }
  const rx = x + 135, ry = y + 230; rbRing(cx, rx, ry, 92, 34, sl);
  cx.textAlign = "center"; cx.fillStyle = "#fff"; F(900, 46); cx.fillText(mitte || "", rx, ry + 8); cx.fillStyle = "#c9d1ff"; F(600, 24); cx.fillText(mitteT || "", rx, ry + 40);
  cx.textAlign = "left"; sl.forEach((e, i) => { const [nm, , f] = rbArt(e[0]), ly = y + 118 + i * 58; cx.fillStyle = f; cx.beginPath(); cx.arc(x + 268, ly - 8, 9, 0, Math.PI * 2); cx.fill();
    cx.fillStyle = "#fff"; F(700, 24); cx.fillText(nm.length > 11 ? nm.slice(0, 10) + "…" : nm, x + 286, ly); cx.fillStyle = f; F(800, 24); cx.fillText(e[2] + " %", x + 286, ly + 26); });
}
/* 10.125: drei Album-Zahlen nebeneinander in Gold, Silber, Bronze (Teilen-Bild und Video) */
function rbStufenZahlen(cx, z, x, w, y, px) {
  const farbe = ["#f2c14e", "#dfe5f2", "#e0995e"]; cx.save(); cx.textAlign = "center"; cx.font = `900 ${px}px Lexend, sans-serif`;
  z.forEach((n, i) => { const mx = x + w * (i + .5) / 3; cx.fillStyle = farbe[i]; cx.shadowColor = farbe[i] + "88"; cx.shadowBlur = px * .35; cx.fillText(pkt(n), mx, y); });
  cx.shadowBlur = 0; cx.fillStyle = "#ffffff33"; [1, 2].forEach(i => cx.fillRect(x + w * i / 3 - 1, y - px * .75, 2, px * .8)); cx.restore();
}
/* 10.66: Teilen-Bild mit Grafiken – Zahlen-Kacheln, Solo-Ring (Spielarten), Duell-Bilanz-Balken, Lieblings-Gegner (abschaltbar), Vers */
/* 10.134: Teilen-Bild (Hochformat) im Stil des Videos – Hintergrund mit Strahlen, bunte Kacheln mit Glanz-Symbolen, Album-Medaillons, Ringe, Lieblings-Gegner, QR im Regenbogen-Rahmen (MiDo: Video ist die Referenz) */
async function rbBildNeu(D) { /* 10.161: Teilen-Bild so hochwertig wie das Video (MiDo 24.12.): gleiche Bausteine (vj*), mehr Luft, nichts berührt sich */
  try { await document.fonts.ready; } catch (e) {}
  const W = 1080, H = 1920, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const cx = cv.getContext("2d");
  const V = rbVideoDaten(); V.D = D; const R = await rbVideoRes(V), solo = V.solo, du = V.du, fav = V.fav, G = V.gem;
  vjK = 1; vjDauer = 40; vjHg(cx, 26, "#f2c14e", "#f2c14e", 0); /* Hintergrund wie gegen Ende des Videos: warm, Strahlen, Lichtpunkte */
  const L = 70, B = 940, F = (gew, px, fam = "Lexend, sans-serif") => { cx.font = `${gew} ${px}px ${fam}`; };
  const passtC = (tx, max, w) => { let fs = max; do { cx.font = `900 ${fs}px Cinzel, Georgia, serif`; } while (cx.measureText(tx).width > w && --fs > 30); return fs; };
  const passt = (tx, gew, max, w, min = 28) => { let fs = max; do { F(gew, fs); } while (cx.measureText(tx).width > w && --fs > min); return fs; };
  /* Kopf: App-Symbol, Titel, Name */
  if (R.icon) { vjGlow(cx, 140, 150, 110, 110, "#f2c14e", .5); cx.drawImage(R.icon, 76, 86, 128, 128); }
  cx.textAlign = "left"; { const g = cx.createLinearGradient(0, 100, 0, 175); g.addColorStop(0, "#fff6dc"); g.addColorStop(1, "#f2c14e"); cx.fillStyle = g; cx.font = "800 70px Cinzel, Georgia, serif"; cx.fillText(`Mein Bibeljahr ${D.jahr}`, 232, 158); }
  cx.fillStyle = "#c9d1ff"; F(600, 36); cx.fillText(`${S.lbName || ""}${S.lbName ? " · " : ""}Bibelbuch-Quest`, 234, 206);
  /* A: sechs Kacheln (Symbol, Zahl, Wort mit klarem Abstand) */
  vjTitel(cx, "Mein Jahr in Zahlen", "#f2c14e", 280, 38, 1);
  const kz = [[D.right, "richtige Antworten", "target", "#7fc8ff"], [D.xp, "XP gesammelt", "star", "#c9adff"], [D.level, "Level erreicht", "crown", "#f2c14e"], [D.buecher, "von 66 Büchern", "book", "#5fe0b0"],
    [D.serie, D.serie === 1 ? "Tag in Folge" : "Tage in Folge", "fire", "#ff9f5a"], [D.manna, "Manna gesammelt", "manna", "#ffd27a"]];
  const kw = 300, kh = 226, fsZ = Math.min(...kz.map(([z]) => passt(pkt(z), 900, 74, kw - 70, 40))), fsT = Math.min(...kz.map(([, t]) => passt(t, 700, 30, kw - 56, 26)));
  kz.forEach(([z, t, ic, f], k) => { const x = L + (k % 3) * 320, y = 312 + Math.floor(k / 3) * 252;
    vjKarte(cx, x, y, kw, kh, f, 32); vjMed(cx, x + kw / 2, y + 54, 34, f, ic, R); vjGlow(cx, x + kw / 2, y + 136, 120, 44, f, .45);
    cx.textAlign = "center"; cx.fillStyle = "#fff"; F(900, fsZ); cx.fillText(pkt(z), x + kw / 2, y + 160); cx.fillStyle = f; F(700, fsT); cx.fillText(t, x + kw / 2, y + 202); });
  let y = 312 + 2 * 252;
  /* B: Album mit beschrifteten Medaillen */
  { const F1 = "#f2c14e", h = 166; vjKarte(cx, L, y, B, h, F1, 34); cx.textAlign = "left"; cx.fillStyle = F1; F(800, 30); if ("letterSpacing" in cx) cx.letterSpacing = "2px"; cx.fillText("MEIN ALBUM", 110, y + 52); if ("letterSpacing" in cx) cx.letterSpacing = "0px";
    cx.fillStyle = "#fff"; F(900, 60); cx.fillText(`${D.album}`, 110, y + 118); const w0 = cx.measureText(`${D.album}`).width; cx.fillStyle = "#fff1c2"; F(700, 30); cx.fillText(D.album >= 66 ? "von 66 · komplett ✓" : "von 66 Karten", 120 + w0, y + 116);
    [[D.aSt[0], "Gold", ["#fff6c0", "#f2c14e", "#a8741a"]], [D.aSt[1], "Silber", ["#ffffff", "#c9d0dc", "#7a8496"]], [D.aSt[2], "Bronze", ["#ffd6b0", "#d08a4a", "#7a4a22"]]].forEach(([n, tx, [c1, c2, c3]], k) => { const mx = 600 + k * 150, my = y + 62;
      vjGlow(cx, mx, my, 80, 80, c2, .5); const g = cx.createRadialGradient(mx - 16, my - 20, 4, mx, my, 56); g.addColorStop(0, c1); g.addColorStop(.55, c2); g.addColorStop(1, c3); cx.fillStyle = g; cx.beginPath(); cx.arc(mx, my, 44, 0, Math.PI * 2); cx.fill();
      cx.strokeStyle = c1; cx.lineWidth = 3; cx.beginPath(); cx.arc(mx, my, 37, 0, Math.PI * 2); cx.stroke(); cx.textAlign = "center"; cx.fillStyle = "#1a1430"; F(900, 36); cx.fillText(pkt(n), mx, my + 13);
      cx.fillStyle = c2; F(700, 28); cx.fillText(tx, mx, y + 142); }); y += h + 26; }
  /* C: Solo (Ring + Liste) und Duelle (Ring + Siege/Remis/Niederlagen) */
  const ch = 290;
  const ringKarte = (x, titel, f, liste, zahl, zahlT, leer, rechts) => { vjKarte(cx, x, y, 455, ch, f, 32); cx.textAlign = "left"; cx.fillStyle = f; F(800, 30); if ("letterSpacing" in cx) cx.letterSpacing = "2px"; cx.fillText(titel, x + 34, y + 54); if ("letterSpacing" in cx) cx.letterSpacing = "0px";
    if (!liste.length) { cx.fillStyle = "#c9d1ff"; F(600, 30); cx.fillText(leer, x + 34, y + 180); return; }
    const rx = x + 100, ry = y + 172; vjGlow(cx, rx, ry, 110, 110, f, .4); rbRing(cx, rx, ry, 64, 22, liste); cx.textAlign = "center"; cx.fillStyle = "#fff"; F(900, passt(zahl, 900, 38, 78, 26)); cx.fillText(zahl, rx, ry + 5); cx.fillStyle = "#c9d1ff"; F(600, 22); cx.fillText(zahlT, rx, ry + 29);
    rechts(x + 192, x + 426); };
  const rest = (l, n) => l.length > n ? [...l.slice(0, n - 1), ["__rest", 0, 100 - l.slice(0, n - 1).reduce((a, e) => a + e[2], 0)]] : l;
  const sl = rest(solo.liste, 4);
  { rbArtF = {}; const ab = (a, b) => { const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); const [p, q] = [h(a), h(b)]; return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); }, ers = ["#5fe0b0", "#ff7fa8", "#7be04a", "#ffd27a", "#5c9dff"], frei = [];
    sl.forEach(e => { const a = rbArt(e[0]); let f = e[0] === "__rest" ? "#b8bee0" : a[2]; if (frei.some(g => ab(g, f) < 90)) f = ers.find(g => !frei.some(h => ab(h, g) < 90)) || f; frei.push(f); rbArtF[e[0]] = [a[0], a[1], f]; });
    rbArtF.__s = ["Siege", "star", "#ffd27a"]; rbArtF.__u = ["Remis", "star", "#c9d1ff"]; rbArtF.__n = ["Niederlagen", "star", "#ff8a8a"]; } F(800, 28); const pwS = Math.max(...sl.map(e => cx.measureText(e[2] + "\u202f%").width), 0); const fsS = Math.min(28, ...sl.map(e => passt(rbArt(e[0])[0], 700, 28, 234 - 24 - pwS - 16, 22))); /* eine Schriftgröße für alle Zeilen */
  ringKarte(L, "SOLO", "#c49bff", sl, pkt(solo.summe), solo.summe === 1 ? "Spiel" : "Spiele", "Noch keine Runden", (x0, x1) => sl.forEach((e, i) => { const [nm, , f] = rbArt(e[0]), yy = y + 106 + i * 52;
    cx.fillStyle = f; cx.beginPath(); cx.arc(x0 + 8, yy - 9, 8, 0, Math.PI * 2); cx.fill(); cx.textAlign = "left"; cx.fillStyle = "#fff"; F(700, fsS); cx.fillText(nm, x0 + 24, yy); cx.textAlign = "right"; cx.fillStyle = f; F(800, 28); cx.fillText(e[2] + "\u202f%", x1, yy); }));
  ringKarte(L + 485, "DUELLE", "#ff8a5c", (() => { const g = du.s + du.u + du.n; if (!g) return du.arten; const l = [["__s", du.s], ["__u", du.u], ["__n", du.n]].map(([k, z]) => [k, z, Math.round(z * 100 / g)]); l[0][2] += 100 - l.reduce((a, e) => a + e[2], 0); return l; })(), pkt(du.summe), du.summe === 1 ? "Duell" : "Duelle", "Noch keine Duelle", (x0, x1) => {
    { const zl = [[du.s, "Siege", "#ffd27a"], [du.u, "Remis", "#c9d1ff"], [du.n, "Niederlagen", "#ff8a8a"]]; F(900, 38); const zw = Math.max(...zl.map(([z]) => cx.measureText(pkt(z)).width)); const fw = Math.min(...zl.map(([, t]) => passt(t, 700, 28, x1 - x0 - zw - 12, 22))); /* Zahlen rechtsbündig in fester Spalte, Wörter gleich groß */
      zl.forEach(([z, t, f], i) => { const yy = y + 110 + i * 54; cx.textAlign = "right"; cx.fillStyle = "#fff"; F(900, 38); cx.fillText(pkt(z), x0 + zw, yy); cx.textAlign = "left"; cx.fillStyle = f; F(700, fw); cx.fillText(t, x0 + zw + 12, yy); }); }
    const top = du.arten[0] && rbArt(du.arten[0][0]); if (top) { cx.textAlign = "left"; cx.fillStyle = "#c9d1ff"; F(600, 24); cx.fillText("liebste Art:", x0, y + 262); const lw2 = cx.measureText("liebste Art: ").width; cx.fillStyle = top[2]; F(800, passt(top[0], 800, 26, x1 - x0 - lw2, 20)); cx.fillText(top[0], x0 + lw2, y + 262); } });
  y += ch + 26;
  /* D: Lieblings-Gegner als flache Zeile (ragt nie in den QR-Code) */
  if (fav) { const F1 = "#ff7fa8", h = 100; vjKarte(cx, L, y, B, h, F1, 30); vjAv(cx, 130, y + h / 2, 38, F1, fav, R);
    cx.textAlign = "left"; cx.fillStyle = F1; F(800, 26); cx.fillText("MEIN LIEBLINGS-GEGNER", 192, y + 38); cx.fillStyle = "#fff"; F(900, passt(fav.name, 900, 44, 430, 28)); cx.fillText(fav.name, 192, y + 80);
    const ct = `${fav.n} ${fav.n === 1 ? "Duell" : "Duelle"} · ${fav.s} Siege`; F(700, 28); const cw = cx.measureText(ct).width + 44; cx.fillStyle = F1 + "26"; smRund(cx, 980 - cw, y + 27, cw, 50, 25); cx.fill(); cx.strokeStyle = F1 + "99"; cx.lineWidth = 2; cx.stroke(); cx.textAlign = "center"; cx.fillStyle = "#ffd6e2"; cx.fillText(ct, 980 - cw / 2, y + 62);
    y += h + 28; }
  /* E: Einladung – großer QR mit weißer Ruhezone im Regenbogenrahmen, „Spiel mit mir!“, Link, Gemeinde-Logo */
  const fy = Math.max(y, 1430), qs = Math.min(420, 1860 - fy);
  vjGlow(cx, L + qs / 2, fy + qs / 2, qs * .75, qs * .75, "#f2c14e", .45);
  { const rg = cx.createLinearGradient(L, fy, L + qs, fy + qs); ["#f2c14e", "#fff6dc", "#ff7fa8", "#c49bff", "#7fc8ff", "#7acf5e", "#f2c14e"].forEach((f, i) => rg.addColorStop(i / 6, f)); cx.fillStyle = rg; smRund(cx, L, fy, qs, qs, 40); cx.fill(); }
  cx.fillStyle = "#fff"; smRund(cx, L + 10, fy + 10, qs - 20, qs - 20, 32); cx.fill(); if (R.qr) { cx.imageSmoothingEnabled = false; cx.drawImage(R.qr, L + 56, fy + 56, qs - 112, qs - 112); cx.imageSmoothingEnabled = true; } /* weiße Ruhezone ca. 4 Module */
  const tx = L + qs + 36, tw = 1010 - tx; cx.textAlign = "left";
  { const g = cx.createLinearGradient(0, fy + 20, 0, fy + 80); g.addColorStop(0, "#ffffff"); g.addColorStop(1, "#f2c14e"); cx.fillStyle = g; cx.font = `900 ${passtC("Spiel mit mir!", 60, tw)}px Cinzel, Georgia, serif`; cx.fillText("Spiel mit mir!", tx, fy + 50); }
  cx.fillStyle = "#fff1c2"; F(700, 32); cx.fillText("Lerne die 66 Bücher", tx, fy + 108); cx.fillText("der Bibel mit mir.", tx, fy + 150); const gy = fy + qs - 64; /* rechte Spalte bündig zur QR-Karte */
  { const lk = rbLinkKurz(), i = lk.indexOf("/"), z = i > 0 ? [lk.slice(0, i), lk.slice(i)] : [lk], lf = Math.min(...z.map(t => passt(t, 800, 30, tw - 64, 22))), ph = z.length > 1 ? 100 : 64, py = Math.round((fy + 162 + gy) / 2 - ph / 2);
    F(800, lf); const lw = tw;
    vjGlow(cx, tx + lw / 2, py + ph / 2, lw * .6, ph * .8, "#f2c14e", .4); const pg = cx.createLinearGradient(0, py, 0, py + ph); pg.addColorStop(0, "#ffe08a"); pg.addColorStop(1, "#e0a83a"); cx.fillStyle = pg; smRund(cx, tx, py, lw, ph, 32); cx.fill();
    cx.fillStyle = "#2a1a00"; cx.textAlign = "center"; z.forEach((t, k) => cx.fillText(t, tx + lw / 2, py + (z.length > 1 ? 42 + k * 38 : 43))); }
  { const nm = G.name; F(700, passt(nm, 700, 28, tw - 90, 22)); const gw = tw; cx.fillStyle = "#0e1230dd"; smRund(cx, tx, gy, gw, 64, 32); cx.fill(); cx.strokeStyle = "#f2c14e99"; cx.lineWidth = 2; cx.stroke();
    if (R.gem) { cx.save(); cx.beginPath(); cx.arc(tx + 32, gy + 32, 25, 0, Math.PI * 2); cx.fillStyle = "#fff"; cx.fill(); cx.clip(); cx.drawImage(R.gem, tx + 7, gy + 7, 50, 50); cx.restore(); } else vjMed(cx, tx + 32, gy + 32, 24, "#f2c14e", "people", R);
    cx.textAlign = "left"; cx.fillStyle = "#fff1c2"; cx.fillText(nm, tx + 68, gy + 42); }
  rbArtF = null; return cv;
}
async function rbBild(D, format) {
  if (format !== "quadrat") try { return await rbBildNeu(D); } catch (e) { rbArtF = null; console.warn("Teilen-Bild:", e); }
  const name = S.lbName || ""; /* 9.86: Name immer aufs Bild */
  const solo = rbSolo(), du = rbDuStat(D.jahr), fav = rbGegZeigen ? du.gegner[0] : null;
  return smZeichnen(format, `Mein Bibeljahr ${D.jahr}`, name ? `${name} · Bibelbuch-Quest` : "Bibelbuch-Quest", async (cx, W, y0, y1, q) => {
    const L = 70, B = W - 140, F = (gew, px, fam = "Lexend, sans-serif") => { cx.font = `${gew} ${px}px ${fam}`; };
    const karte = (x, y, w, h, farbe) => { cx.fillStyle = "#151b48"; smRund(cx, x, y, w, h, 30); cx.fill(); cx.strokeStyle = farbe + "88"; cx.lineWidth = 3; cx.stroke();
      const g = cx.createLinearGradient(x, y, x, y + 90); g.addColorStop(0, farbe + "33"); g.addColorStop(1, farbe + "00"); cx.fillStyle = g; smRund(cx, x, y, w, Math.min(h, 90), 30); cx.fill(); };
    /* A: vier Zahlen-Kacheln */
    const z = [[pkt(D.right), "richtige Antworten", "#7fc8ff"], [D.serie + " Tage", "längste Serie", "#ff9f5a"], [D.buecher + " / 66", "Bücher gelernt", "#5fe0b0"], [D.aSt, "Gold · Silber · Bronze", "#f2c14e"]]; /* 10.125: Album mit allen drei Stufen */
    const kw = (B - 30) / 2, kh = q ? 120 : 150;
    z.forEach(([w, t, f], k) => { const x = L + (k % 2) * (kw + 30), y = y0 + Math.floor(k / 2) * (kh + 24); karte(x, y, kw, kh, f);
      cx.textAlign = "center"; if (Array.isArray(w)) rbStufenZahlen(cx, w, x, kw, y + kh * .55, q ? 50 : 62); else { cx.fillStyle = "#fff"; F(900, q ? 60 : 74); cx.fillText(w, x + kw / 2, y + kh * .55); } cx.fillStyle = f; F(700, q ? 28 : 32); cx.fillText(t, x + kw / 2, y + kh * .55 + (q ? 40 : 50)); });
    let y = y0 + 2 * (kh + 24) + 16;
    if (!q) { cx.textAlign = "center"; F(800, 30); const zl = [[`Level ${D.level}`, "#f2c14e"], [`${pkt(D.xp)} XP`, "#7fc8ff"], [`${pkt(D.manna)} Manna`, "#ffd27a"]], tr = "   ·   ";
      const ges = zl.reduce((a, [t]) => a + cx.measureText(t).width, 0) + cx.measureText(tr).width * 2; let x0 = W / 2 - ges / 2; cx.textAlign = "left";
      zl.forEach(([t, f], i) => { cx.fillStyle = f; cx.fillText(t, x0, y + 30); x0 += cx.measureText(t).width; if (i < 2) { cx.fillStyle = "#ffffff55"; cx.fillText(tr, x0, y + 30); x0 += cx.measureText(tr).width; } });
      y += 48; } /* 10.126: Level, XP, Manna gesammelt als Zeile */
    if (q) return;
    /* B: Solo- und Duell-Ring nebeneinander (10.68: Duelle im gleichen Stil, ohne Siege/Niederlagen) */
    const bh = 390, bw = (B - 30) / 2; /* 10.126: etwas flacher, damit der Vers trotz Level-Zeile Platz hat */
    rbRingKarte(cx, F, karte, L, y, bw, bh, "SOLO", "#c49bff", solo.liste, pkt(solo.summe), solo.summe === 1 ? "Spiel" : "Spiele", "Noch keine Runden");
    rbRingKarte(cx, F, karte, L + bw + 30, y, bw, bh, "DUELLE", "#ff8a5c", du.arten, pkt(du.summe), du.summe === 1 ? "Duell" : "Duelle", "Noch keine Duelle");
    y += bh + 30;
    /* C: Lieblings-Gegner */
    if (fav) {
      const ch = 190; karte(L, y, B, ch, "#ff7fa8");
      const ax = L + 105, ay = y + ch / 2, g = cx.createLinearGradient(ax - 75, ay - 75, ax + 75, ay + 75); g.addColorStop(0, "#fff6dc"); g.addColorStop(.5, "#ff7fa8"); g.addColorStop(1, "#f2c14e");
      cx.fillStyle = g; cx.beginPath(); cx.arc(ax, ay, 72, 0, Math.PI * 2); cx.fill(); cx.fillStyle = "#1d2550"; cx.beginPath(); cx.arc(ax, ay, 62, 0, Math.PI * 2); cx.fill();
      cx.textAlign = "center"; cx.fillStyle = "#fff"; F(900, 66); cx.fillText(String(fav.name || "?").trim().charAt(0).toUpperCase(), ax, ay + 23);
      cx.textAlign = "left"; cx.fillStyle = "#ff7fa8"; F(800, 30); cx.fillText("MEIN LIEBLINGS-GEGNER", L + 210, y + 60);
      cx.fillStyle = "#fff"; let fs = 58; do { F(900, fs); } while (cx.measureText(fav.name).width > B - 240 && --fs > 30); cx.fillText(fav.name, L + 210, y + 122);
      cx.fillStyle = "#ffd6e2"; F(700, 32); cx.fillText(`${fav.n} ${fav.n === 1 ? "Duell" : "Duelle"} gegeneinander`, L + 210, y + 166);
      y += ch + 30;
    }
    /* D: Vers */
    const frei = y1 - y; if (frei > 120) { cx.textAlign = "left"; let fs = 44, n = 0; const hoehe = () => { cx.font = `italic 600 ${fs}px 'Source Serif 4', Georgia, serif`; const w = cx.measureText("„" + D.vers[0] + "“").width; return Math.ceil(w / B) * fs * 1.35 + 60; };
      while (hoehe() > frei && fs > 28) fs -= 2;
      y += Math.max(0, (frei - hoehe()) / 2); /* Vers mittig im freien Bereich */
      cx.fillStyle = "#fff8e0"; cx.font = `italic 600 ${fs}px 'Source Serif 4', Georgia, serif`; n = smUmbruch(cx, "„" + D.vers[0] + "“", L, y + fs, B, fs * 1.35);
      cx.fillStyle = "#f2c14e"; F(700, 32); cx.fillText(D.vers[1], L, y + fs + n * fs * 1.35 + 14); }
  }, rbLink());
}
async function rbTeilenSeite(D) {
  const m = smInit(), du = rbDuStat(D.jahr), fav = du.gegner[0];
  const zeichnen = async () => { const nr = ++rbBildNr, cv = await rbBild(D, rbFormat); if (current !== "rueckblick" || nr !== rbBildNr) return null; /* nur das zuletzt gestartete Bild zählt */
    const v = $("rbVorschau"); if (v) { v.innerHTML = ""; cv.className = "rb-bild " + rbFormat; v.appendChild(cv); } return cv; };
  let cv = await zeichnen(); if (!cv) return;
  if (rbDu === null || rbDuLaedt) return; /* Duelle laden noch – nach dem Laden wird die Seite neu gezeichnet */
  const h = $("rbHeraus"); if (h && fav) h.onclick = () => { SFX.tap(); const r = (rbSpieler || []).find(x => x.id === fav.pid) || { id: fav.pid, name: fav.name }; if (typeof duTypWahl === "function") duTypWahl(r); };
  const v = $("rbVideo"); if (v) v.onclick = () => { SFX.tap(); rbVideoStart(); };
  $("rbTeilen").onclick = async () => { SFX.tap();
    const duText = du.summe ? ` und ${du.summe} Duelle` : "";
    const b = await new Promise(r => cv.toBlob(r, "image/png")); if (!b) return; void duText;
    await rbTeilenDateien([new File([b], `mein-bibeljahr-${D.jahr}.png`, { type: "image/png" })], rbTeilText(D, du), D); };
}
/* ---------- 10.68: Bibeljahr als animiertes Video (MP4, ca. 16 s) – kann das Handy kein MP4, als Bilderserie (Story-Bilder) ----------
   Ablauf: „Als Video teilen“ → Fenster zeigt die Aufnahme live → danach „Video teilen“ (Teilen braucht einen frischen Tipp). */
const rbTeilText = (D, du) => `Mein Bibeljahr ${D.jahr} mit Bibelbuch-Quest: ${pkt(D.right)} richtige Antworten${du.summe ? ` und ${du.summe} Duelle` : ""} – und schon ${D.buecher} von 66 Bibelbüchern gelernt! Lern mit und spiel gegen mich!`;
const rbLinkKurz = () => String(smLink()).replace(/^https?:\/\//, "").replace(/[?#].*$/, "").replace(/\/beta\/?$/, "").replace(/\/$/, "");
/* 10.73: kurzer Bibeljahr-Link ?j=<Code>. Der Code (≤ 7 Zeichen) wird aus der Spieler-Kennung berechnet; die App des neuen Spielers findet daraus
   über die Spielerliste den Einlader (Menschenfischer). „j“ = Jahresrückblick → Herkunft wird gezählt (linkauf/herkunft, Auswertung im Postkasten). */
const rbCode = pid => hash("bq|" + pid).toString(36);
const rbLink = () => APP_BASIS + "?j=" + (S.lbName && S.pid ? rbCode(S.pid) : "x");
const rbTextMitLink = () => rbLink(); /* 10.72: nur der Link */
const RB_QUELLE = "bq-quelle";
(function rbQuelleMerken() {
  try { const sp = new URLSearchParams(location.search), j = sp.get("j"); if (!j || !/^[0-9a-z]{1,8}$/.test(j)) return;
    const jahr = rbSichtbar() || (new Date().getMonth() < 6 ? new Date().getFullYear() - 1 : new Date().getFullYear());
    localStorage.setItem(RB_QUELLE, JSON.stringify({ q: "bj" + jahr, c: j, t: Date.now(), neu: !S.lbName, auf: 0, her: 0 }));
    history.replaceState(null, "", location.pathname);
  } catch (e) {}
})();
let rbQuelleLaeuft = false;
async function rbQuelleSenden() {
  let st = null; try { st = JSON.parse(localStorage.getItem(RB_QUELLE) || "null"); } catch (e) {}
  const L = window.LB; if (!st || rbQuelleLaeuft || !L || !L.ok) return;
  if (Date.now() - (st.t || 0) > 30 * 864e5) { try { localStorage.removeItem(RB_QUELLE); } catch (e) {} return; }
  rbQuelleLaeuft = true; const merken = () => { try { localStorage.setItem(RB_QUELLE, JSON.stringify(st)); } catch (e) {} };
  try {
    if (!st.auf && L.linkAuf) { try { await L.linkAuf({ q: st.q, c: st.c, neu: st.neu }); st.auf = 1; } catch (e) { if (e && e.code === "permission-denied") st.auf = 1; } merken(); }
    if (st.neu && !st.von && st.c !== "x" && L.alleSpieler) { const l = await L.alleSpieler().catch(() => []); const r = (l || []).find(x => x && x.id && rbCode(x.id) === st.c && x.id !== S.pid);
      if (r) { st.von = r.id; merken(); if (!S.eingeladenVon) { S.eingeladenVon = r.id; save(); try { if (S.lbName) lbSync(true); } catch (e) {} } } }
    if (st.neu && !st.her && S.lbName && S.pid && L.herkunftSetzen) { try { await L.herkunftSetzen(S.pid, { q: st.q, c: st.c, von: st.von || "" }); st.her = 1; } catch (e) { if (e && e.code === "permission-denied") st.her = 1; } merken(); }
    if (st.auf && (!st.neu || st.her)) try { localStorage.removeItem(RB_QUELLE); } catch (e) {}
  } finally { rbQuelleLaeuft = false; }
}
addEventListener("lb-ready", () => setTimeout(rbQuelleSenden, 2500));
setInterval(() => { try { if (localStorage.getItem(RB_QUELLE)) rbQuelleSenden(); } catch (e) {} }, 60000);
/* ---------- 10.132: Video im Stil der Folien (MiDo: bunter, Kacheln mit Symbolen, Album, Advent mit Stadt, Gemeinsam, Schluss motiviert zum Teilen) ---------- */
function rbGemDaten(D, du) {
  const gid = meineGem(), gast = gid === "gast", gi = gast ? null : gemInfo(gid), ab = Date.UTC(D.jahr, 0, 1) - 3600e3;
  const mit = (rbSpieler || []).filter(r => (gast || (r.g || GEM_STANDARD) === gid) && (!r.u || r.u >= ab));
  const xp = mit.reduce((a, r) => a + (+r.xp || 0), 0);
  return { gast, gi, name: gast ? "Bibelbuch-Quest" : gi ? gi.name : gemName(gid), spieler: mit.length, xp, anteil: xp ? Math.max(0.1, Math.round(S.xp / xp * 1000) / 10) : 0, partner: du.gegner };
}
function rbVideoDaten() { const D = rbDaten(), du = rbDuStat(D.jahr); return { D, solo: rbSolo(), du, fav: rbGegZeigen ? du.gegner[0] : null, gem: rbGemDaten(D, du) }; }
function rbPlan(V) { /* 10.157: etwas mehr Zeit je Szene für Kamerafahrt und Übergänge */
  const p = [["intro", 3.6], ["zahlen", 4.2], ["solo", 3.8], ["duell", 3.8]];
  if (V.fav) p.push(["gegner", 3.9]);
  if (V.D.album) p.push(["album", 3.7]);
  if (V.D.adv && V.D.adv.tueren) p.push(["advent", 4]);
  if (V.gem.spieler > 1) p.push(["gemeinsam", 4.2]);
  p.push(["outro", 6.2]); return p; /* Schlussbild steht lange genug zum Scannen */
}
const rbEase = p => 1 - Math.pow(1 - Math.max(0, Math.min(1, p)), 3);
const rbFeder = p => { p = Math.max(0, Math.min(1, p)); return 1 + 2.7 * Math.pow(p - 1, 3) + 1.7 * Math.pow(p - 1, 2); };
const rbMp4Typ = () => { try { if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) return null; return ["video/mp4;codecs=avc1.42E01E", "video/mp4;codecs=avc1", "video/mp4"].find(t => MediaRecorder.isTypeSupported(t)) || null; } catch (e) { return null; } };
/* Farbe je Szene (wie --rc der Folien) */
const RB_VFARBE = { intro: "#f2c14e", zahlen: "#7fc8ff", solo: "#c49bff", duell: "#ff8a5c", gegner: "#ff7fa8", album: "#f2c14e", advent: "#ffd27a", gemeinsam: "#7acf5e", outro: "#f2c14e" };
/* Bilder für das Video: Glanz-Symbole, Gemeinde-Logo, Avatare, Bethlehem */
const rbSvgBild = (inhalt, vb = "0 0 24 24", px = 160) => smBild("data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${px}" height="${px * (vb.split(" ")[3] / vb.split(" ")[2])}" color="#ffffff">${inhalt}</svg>`));
async function rbVideoRes(V) {
  const defs = (document.getElementById("wr-defs") || {}).innerHTML || "";
  const ic = {}, namen = ["target", "star", "crown", "book", "manna", "fire", "people", "user", "trophy", "share"];
  await Promise.all(namen.map(async k => { if (ICONS[k]) ic[k] = await rbSvgBild(defs + ICONS[k]); }));
  const av = {}, leute = [V.fav, ...(V.gem.partner || []).slice(0, 40)].filter(Boolean); /* 10.157: alle Partner (Laufband) */
  await Promise.all(leute.map(async g => { if (av[g.pid] !== undefined) return; const r = (rbSpieler || []).find(x => x.id === g.pid) || {}; const k = r.avatar && r.avatar !== "initial" && ICONS["av-" + r.avatar];
    av[g.pid] = k ? await rbSvgBild(defs + k) : null; }));
  let gem = null; if (V.gem.gi && V.gem.gi.logo) gem = await smBild(V.gem.gi.logo);
  let stadt = null; try { if (V.D.adv && V.D.adv.tueren && typeof bethlehem === "function") {
    const s = bethlehem({ heute: -1, offen: Object.keys(adEcht().o).map(Number), schmuck: typeof schStufe === "function" ? schStufe(V.D.adv.gem) : undefined }).replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
    stadt = await rbSvgBild(s, `0 150 ${BL_W} ${BL_H - 150}`, 720); } } catch (e) {}
  let stadtC = null; if (stadt) { try { stadtC = document.createElement("canvas"); stadtC.width = 1100; stadtC.height = Math.round(1100 * stadt.height / stadt.width); stadtC.getContext("2d").drawImage(stadt, 0, 0, stadtC.width, stadtC.height); } catch (e) { stadtC = null; } } /* 10.157: einmal gerastert für die Kamerafahrt */
  return { icon: await smBild("icons/icon-192.png"), qr: await smQr(rbLink()), ic, av, gem, stadt, stadtC };
}
function rbHintergrund(cx, T, f = "#f2c14e") {
  const W = 1080, H = 1920, g = cx.createRadialGradient(W / 2, 0, 50, W / 2, H * .45, H); g.addColorStop(0, "#28327a"); g.addColorStop(.55, "#121838"); g.addColorStop(1, "#070a1d"); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
  const gl = cx.createRadialGradient(W / 2, 260, 20, W / 2, 260, 900); gl.addColorStop(0, f + "55"); gl.addColorStop(1, f + "00"); cx.fillStyle = gl; cx.fillRect(0, 0, W, H);
  cx.save(); cx.translate(W / 2, 300); cx.rotate(T * .06); cx.fillStyle = f + "14";
  for (let i = 0; i < 20; i++) { cx.rotate(Math.PI * 2 / 20); cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(-60, -1700); cx.lineTo(60, -1700); cx.closePath(); cx.fill(); } cx.restore();
  for (let i = 0; i < 52; i++) { const x = (i * 197 + 40) % W, y = (i * 331 + 90) % H, a = .16 + .24 * Math.sin(T * 2.2 + i * 1.7); cx.fillStyle = i % 4 ? `rgba(255,246,220,${Math.max(0, a)})` : f + Math.round(Math.max(0, a) * 255).toString(16).padStart(2, "0"); cx.beginPath(); cx.arc(x, y, 2 + i % 3, 0, Math.PI * 2); cx.fill(); }
  const rg = cx.createLinearGradient(0, 0, W, H); rg.addColorStop(0, f + "cc"); rg.addColorStop(.5, "#ffffff55"); rg.addColorStop(1, f + "cc"); cx.strokeStyle = rg; cx.lineWidth = 6; smRund(cx, 24, 24, W - 48, H - 48, 48); cx.stroke();
}
function rbKopfZ(cx, V, R) {
  if (R.icon) cx.drawImage(R.icon, 70, 80, 110, 110);
  cx.textAlign = "left"; const g = cx.createLinearGradient(0, 100, 0, 170); g.addColorStop(0, "#fff6dc"); g.addColorStop(1, "#f2c14e"); cx.fillStyle = g; cx.font = "800 60px Cinzel, Georgia, serif"; cx.fillText(`Mein Bibeljahr ${V.D.jahr}`, 205, 145);
  cx.fillStyle = "#c9d1ff"; cx.font = "600 34px Lexend, sans-serif"; cx.fillText(`${S.lbName || ""} · Bibelbuch-Quest`, 207, 190);
}
/* Szenen-Titel als Kapitälchen mit Leuchten */
function rbTitel(cx, txt, f, y = 330, px = 46) { cx.save(); cx.textAlign = "center"; cx.fillStyle = f; cx.shadowColor = f; cx.shadowBlur = 24; cx.font = `800 ${px}px Cinzel, Georgia, serif`; if ("letterSpacing" in cx) cx.letterSpacing = "6px"; cx.fillText(txt.toUpperCase(), 540, y); cx.restore(); }
/* Karte wie .rb-k (Verlauf in der Szenenfarbe, Rand, Schein) */
function rbKarte(cx, x, y, w, h, f, r = 40) {
  cx.save(); cx.shadowColor = f + "66"; cx.shadowBlur = 40; const g = cx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, f + "3a"); g.addColorStop(.65, "#121842"); g.addColorStop(1, "#0e1230"); cx.fillStyle = g; smRund(cx, x, y, w, h, r); cx.fill(); cx.restore();
  cx.strokeStyle = f + "aa"; cx.lineWidth = 4; smRund(cx, x, y, w, h, r); cx.stroke();
  cx.strokeStyle = "#ffffff22"; cx.lineWidth = 2; smRund(cx, x + 4, y + 4, w - 8, h - 8, r - 4); cx.stroke();
}
/* Symbol-Medaillon wie .rbx-kic */
function rbMedaillon(cx, mx, my, r, f, bild) {
  cx.save(); cx.shadowColor = f; cx.shadowBlur = 30; const g = cx.createRadialGradient(mx - r * .3, my - r * .4, 2, mx, my, r); g.addColorStop(0, "#ffffffcc"); g.addColorStop(.25, f); g.addColorStop(1, "#151b48"); cx.fillStyle = g; cx.beginPath(); cx.arc(mx, my, r, 0, Math.PI * 2); cx.fill(); cx.restore();
  cx.strokeStyle = f; cx.lineWidth = 5; cx.beginPath(); cx.arc(mx, my, r, 0, Math.PI * 2); cx.stroke();
  if (bild) cx.drawImage(bild, mx - r * .66, my - r * .66, r * 1.32, r * 1.32);
}
/* bunte Zahlen-Kachel (wie rbKachel der Folien), e = Einblenden, p = Hochzählen */
function rbKachelV(cx, x, y, w, h, f, bild, z, txt, e, p) {
  cx.save(); cx.globalAlpha *= e; cx.translate(0, (1 - e) * 60); rbKarte(cx, x, y, w, h, f, 34);
  const mr = Math.min(52, h * .17); rbMedaillon(cx, x + w / 2, y + 28 + mr, mr, f, bild);
  cx.textAlign = "center"; cx.fillStyle = "#fff"; cx.shadowColor = f; cx.shadowBlur = 22;
  if (Array.isArray(z)) { cx.shadowBlur = 0; rbStufenZahlen(cx, z.map(v => Math.round(v * p)), x, w, y + h * .66, 78); }
  else { const tx = typeof z === "string" ? z : pkt(Math.round((+z || 0) * p)); let fs = Math.min(96, h * .3); do { cx.font = `900 ${fs}px Lexend, sans-serif`; } while (cx.measureText(tx).width > w - 40 && --fs > 30); cx.fillText(tx, x + w / 2, y + h * .66); }
  cx.shadowBlur = 0; cx.fillStyle = f; let fs = 34; do { cx.font = `700 ${fs}px Lexend, sans-serif`; } while (cx.measureText(txt).width > w - 30 && --fs > 20); cx.fillText(txt, x + w / 2, y + h * .66 + 62); cx.restore();
}
/* Avatar-Kreis: Bild des Avatars oder Anfangsbuchstabe */
function rbAvKreis(cx, mx, my, r, f, name, bild) {
  cx.save(); cx.shadowColor = f; cx.shadowBlur = r * .4; const g = cx.createLinearGradient(mx - r, my - r, mx + r, my + r); g.addColorStop(0, "#fff6dc"); g.addColorStop(.5, f); g.addColorStop(1, "#f2c14e"); cx.fillStyle = g; cx.beginPath(); cx.arc(mx, my, r, 0, Math.PI * 2); cx.fill(); cx.restore();
  const g2 = cx.createRadialGradient(mx, my - r * .3, 2, mx, my, r); g2.addColorStop(0, "#2e3a86"); g2.addColorStop(1, "#151b48"); cx.fillStyle = g2; cx.beginPath(); cx.arc(mx, my, r * .87, 0, Math.PI * 2); cx.fill();
  if (bild) cx.drawImage(bild, mx - r * .72, my - r * .72, r * 1.44, r * 1.44);
  else { cx.textAlign = "center"; cx.fillStyle = "#fff"; cx.font = `900 ${Math.round(r * .95)}px Lexend, sans-serif`; cx.fillText(String(name || "?").trim().charAt(0).toUpperCase(), mx, my + r * .34); }
}
function rbVers(cx, txt, stelle, y, f, px = 44, B = 880) { cx.save(); cx.textAlign = "center"; cx.fillStyle = "#fff8e0"; cx.font = `italic 600 ${px}px 'Source Serif 4', Georgia, serif`;
  const w = String(txt).split(" "); const zeilen = []; let l = ""; for (const t of w) { const p = l ? l + " " + t : t; if (cx.measureText(p).width > B && l) { zeilen.push(l); l = t; } else l = p; } if (l) zeilen.push(l);
  zeilen.forEach((z, i) => cx.fillText(z, 540, y + i * px * 1.35)); cx.fillStyle = f; cx.font = "700 32px Lexend, sans-serif"; cx.fillText(stelle, 540, y + zeilen.length * px * 1.35 + 18); cx.restore(); return zeilen.length * px * 1.35 + 30; }
/* ---------- 10.157: Video hochwertig wie die Gemeinde-Countdowns, aber handytauglich (MiDo 24.12.2026) ----------
   Tiefe in Ebenen (Lichtpunkte in drei Ebenen, Strahlen, Wärme, die mit dem Video zunimmt), langsame Kamerafahrt je Szene,
   fließende Übergänge mit Lichtwisch, Text Wort für Wort, Hochzählen mit Glanz, Funkeln und Konfetti, starkes Finale.
   Für das Handy: alles mit Schein (shadowBlur) und Verläufen wird einmal in Zwischenbilder gezeichnet (vjCache) und danach nur noch kopiert. */
let vjK = 1, vjC = new Map(), vjL = new Map(), vjDauer = 36;
const VJ_TR = .7; /* Länge eines Übergangs (s) */
function vjCache(key, w, h, fn, pad = 0, q = 1) {
  const id = key + "|" + vjK + "|" + q; let c = vjC.get(id);
  if (!c) { const k = vjK * q; c = document.createElement("canvas"); c.width = Math.max(1, Math.ceil((w + pad * 2) * k)); c.height = Math.max(1, Math.ceil((h + pad * 2) * k));
    const x = c.getContext("2d"); x.scale(k, k); x.translate(pad, pad); fn(x, k); c.pad = pad; c.bw = w; c.bh = h; vjC.set(id, c); }
  return c;
}
const vjBild = (cx, c, x, y) => cx.drawImage(c, x - c.pad, y - c.pad, c.bw + c.pad * 2, c.bh + c.pad * 2);
const vjH = (s, k) => { const v = Math.sin(s * 91.7 + k * 12.9898) * 43758.5453; return v - Math.floor(v); };
const vjMix = (a, b, u) => { const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), x = h(a), y = h(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * Math.max(0, Math.min(1, u))).toString(16).padStart(2, "0")).join(""); };
const vjZw = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
/* weicher Lichtpunkt bzw. Schein in einer Farbe */
const vjPunkt = f => vjCache("pk" + f, 64, 64, x => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, f + "ff"); g.addColorStop(.35, f + "88"); g.addColorStop(1, f + "00"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }, 0, .5);
function vjGlow(cx, mx, my, rx, ry, f, a) { if (a <= .01) return; const ga = cx.globalAlpha; cx.globalAlpha = ga * Math.min(1, a); cx.drawImage(vjPunkt(f), mx - rx, my - ry, rx * 2, ry * 2); cx.globalAlpha = ga; }
/* vierzackiger Funke */
const vjFunkeBild = f => vjCache("fu" + f, 80, 80, x => { const g = x.createRadialGradient(40, 40, 0, 40, 40, 40); g.addColorStop(0, f + "cc"); g.addColorStop(1, f + "00"); x.fillStyle = g; x.fillRect(0, 0, 80, 80);
  x.fillStyle = "#ffffff"; x.beginPath(); x.moveTo(40, 2); x.quadraticCurveTo(44, 36, 78, 40); x.quadraticCurveTo(44, 44, 40, 78); x.quadraticCurveTo(36, 44, 2, 40); x.quadraticCurveTo(36, 36, 40, 2); x.fill(); }, 0, .6);
function vjFunke(cx, x, y, s, f, a, rot = 0) { if (a <= .01 || s <= 1) return; const ga = cx.globalAlpha; cx.globalAlpha = ga * Math.min(1, a); if (rot) { cx.save(); cx.translate(x, y); cx.rotate(rot); cx.drawImage(vjFunkeBild(f), -s / 2, -s / 2, s, s); cx.restore(); } else cx.drawImage(vjFunkeBild(f), x - s / 2, y - s / 2, s, s); cx.globalAlpha = ga; }
/* Lichtband für Wisch und Glanz */
const vjBand = () => vjCache("band", 200, 8, x => { const g = x.createLinearGradient(0, 0, 200, 0); g.addColorStop(0, "#fff6dc00"); g.addColorStop(.42, "#fff6dc55"); g.addColorStop(.5, "#ffffffdd"); g.addColorStop(.58, "#fff6dc55"); g.addColorStop(1, "#fff6dc00"); x.fillStyle = g; x.fillRect(0, 0, 200, 8); }, 0, 1);
function vjGlanz(cx, x, y, w, h, r, p, rund = false) { /* Glanzstreifen läuft über eine Karte (p 0…1) */
  if (p <= 0 || p >= 1) return; cx.save(); if (rund) { cx.beginPath(); cx.arc(x + w / 2, y + h / 2, w / 2, 0, Math.PI * 2); } else smRund(cx, x, y, w, h, r); cx.clip();
  cx.globalCompositeOperation = "lighter"; cx.globalAlpha *= .6 * Math.sin(Math.PI * p); cx.translate(x - w * .4 + w * 1.8 * p, y + h / 2); cx.rotate(.38); const bw = Math.max(90, w * .32); cx.drawImage(vjBand(), -bw / 2, -h, bw, h * 2); cx.restore();
}
/* Hintergrund: Grundverlauf, Szenenfarbe (überblendet), Strahlen, Wärme, Lichtpunkte in drei Tiefen, Rahmen */
function vjHg(cx, T, f1, f2, u) {
  vjBild(cx, vjCache("hg", 1080, 1920, x => { const g = x.createRadialGradient(540, 0, 50, 540, 860, 1920); g.addColorStop(0, "#28327a"); g.addColorStop(.55, "#121838"); g.addColorStop(1, "#070a1d"); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
    const v = x.createRadialGradient(540, 900, 500, 540, 960, 1300); v.addColorStop(0, "#00000000"); v.addColorStop(1, "#00000099"); x.fillStyle = v; x.fillRect(0, 0, 1080, 1920); }, 0, .25), 0, 0);
  const ga = cx.globalAlpha;
  [[f1, 1 - u], [f2, u]].forEach(([f, a]) => { if (!f || a < .01) return;
    cx.globalAlpha = ga * a; vjBild(cx, vjCache("gl" + f, 1080, 1400, x => { const g = x.createRadialGradient(540, 300, 20, 540, 300, 1000); g.addColorStop(0, f + "70"); g.addColorStop(.45, f + "20"); g.addColorStop(1, f + "00"); x.fillStyle = g; x.fillRect(0, 0, 1080, 1400); }, 0, .25), 0, 0);
    cx.save(); cx.translate(540, 300); cx.rotate(T * .045); cx.fillStyle = f + "13"; cx.beginPath();
    for (let i = 0; i < 18; i++) { const w = i * Math.PI / 9; cx.moveTo(0, 0); cx.lineTo(Math.sin(w - .04) * 1900, -Math.cos(w - .04) * 1900); cx.lineTo(Math.sin(w + .04) * 1900, -Math.cos(w + .04) * 1900); cx.closePath(); }
    cx.fill(); cx.restore(); });
  /* Wärme: wie beim Countdown wird das Bild mit jeder Szene wärmer */
  cx.globalAlpha = ga * (.1 + .75 * Math.min(1, T / vjDauer)); vjBild(cx, vjCache("warm", 1080, 1000, x => { const g = x.createLinearGradient(0, 1000, 0, 0); g.addColorStop(0, "#ff9a3c66"); g.addColorStop(.5, "#ff7fa81c"); g.addColorStop(1, "#ff7fa800"); x.fillStyle = g; x.fillRect(0, 0, 1080, 1000); }, 0, .25), 0, 920);
  /* Lichtpunkte: fern (klein, langsam), mittel, nah (groß, unscharf) */
  for (let i = 0; i < 57; i++) { const L = i % 3, sp = [12, 26, 52][L], sz = [5, 10, 58][L], al = [.55, .5, .2][L];
    const y = (((i * 331 + 90) % 2000 - T * sp) % 2000 + 2000) % 2000 - 40, x = (i * 197 + 40) % 1080 + Math.sin(T * .35 + i) * (8 + L * 16);
    cx.globalAlpha = ga * al * (.55 + .45 * Math.sin(T * 1.5 + i * 1.7)); cx.drawImage(vjPunkt(L === 2 || i % 4 === 0 ? (u > .5 ? f2 : f1) : "#fff6dc"), x - sz, y - sz, sz * 2, sz * 2); }
  cx.globalAlpha = ga;
  const f = vjMix(f1, f2, u), rg = cx.createLinearGradient(0, 0, 1080, 1920); rg.addColorStop(0, f + "cc"); rg.addColorStop(.5, "#ffffff44"); rg.addColorStop(1, f + "cc"); cx.strokeStyle = rg; cx.lineWidth = 6; smRund(cx, 24, 24, 1032, 1872, 48); cx.stroke();
}
/* bleibende Kopfzeile (App-Symbol, Titel, Name) und Link-Band */
const vjKopf = (cx, V, R) => vjBild(cx, vjCache("kopf" + S.lbName, 1000, 150, x => { if (R.icon) x.drawImage(R.icon, 0, 10, 110, 110);
  x.textAlign = "left"; const g = x.createLinearGradient(0, 30, 0, 100); g.addColorStop(0, "#fff6dc"); g.addColorStop(1, "#f2c14e"); x.fillStyle = g; x.font = "800 60px Cinzel, Georgia, serif"; x.fillText(`Mein Bibeljahr ${V.D.jahr}`, 135, 75);
  x.fillStyle = "#c9d1ff"; x.font = "600 34px Lexend, sans-serif"; x.fillText(`${S.lbName || ""} · Bibelbuch-Quest`, 137, 120); }), 70, 70);
const vjLinkBand = cx => vjBild(cx, vjCache("lband", 1080, 80, x => { const lk = rbLinkKurz(); x.textAlign = "center"; x.font = "700 36px Lexend, sans-serif"; const w = Math.min(960, x.measureText(lk).width + 70);
  x.fillStyle = "#0e1230e6"; smRund(x, 540 - w / 2, 7, w, 66, 33); x.fill(); x.strokeStyle = "#f2c14e99"; x.lineWidth = 3; x.stroke(); x.fillStyle = "#f2c14e"; x.fillText(lk, 540, 52); }), 0, 1763);
/* Szenen-Titel: leuchtende Kapitälchen, darunter eine wachsende Lichtlinie */
function vjTitel(cx, txt, f, y, px, e) { if (e <= 0) return; const ga = cx.globalAlpha;
  const c = vjCache("ti" + txt + f + px, 1000, px * 1.4, (x, k) => { x.textAlign = "center"; x.fillStyle = f; x.shadowColor = f; x.shadowBlur = 24 * k; x.font = `800 ${px}px Cinzel, Georgia, serif`; if ("letterSpacing" in x) x.letterSpacing = "6px"; x.fillText(txt.toUpperCase(), 500, px * 1.05); }, 30);
  cx.save(); cx.globalAlpha = ga * e; cx.translate(540, y); const s = .9 + .1 * rbFeder(e); cx.scale(s, s); vjBild(cx, c, -500, -px * 1.05 + (1 - e) * 20); cx.restore();
  const l = rbEase((e - .3) / .7) * 300; if (l > 2) { cx.globalAlpha = ga * .9; cx.drawImage(vjPunkt(f), 540 - l, y + 22, l * 2, 10); cx.globalAlpha = ga; }
}
/* Text Wort für Wort (Aufbau einmal berechnet) */
function vjWorte(cx, txt, mx, y, B, px, font, farbe, t, t0, dt = .07, lh = 1.35) {
  const key = txt + "|" + font + "|" + B; let L = vjL.get(key);
  if (!L) { cx.font = font; const sp = cx.measureText(" ").width, zeilen = []; let z = [], w = 0;
    for (const wort of String(txt).split(" ")) { const ww = cx.measureText(wort).width; if (z.length && w + sp + ww > B) { zeilen.push([z, w]); z = []; w = 0; } if (z.length) w += sp; z.push([wort, w]); w += ww; }
    if (z.length) zeilen.push([z, w]);
    if (zeilen.length > 1 && zeilen[zeilen.length - 1][0].length < 2 && B > 640) { const r = vjWorte(cx, txt, mx, y, B - 40, px, font, farbe, t, t0, dt, lh); vjL.set(key, vjL.get(txt + "|" + font + "|" + (B - 40))); return r; } /* kein einzelnes Wort allein in der letzten Zeile */
    L = zeilen; vjL.set(key, L); }
  const ga = cx.globalAlpha; let i = 0; cx.save(); cx.font = font; cx.fillStyle = farbe; cx.textAlign = "left";
  L.forEach(([z, lw], j) => { const x0 = mx - lw / 2, yy = y + j * px * lh; z.forEach(([wort, ox]) => { const a = rbEase((t - t0 - i * dt) / .45); i++; if (a <= 0) return; cx.globalAlpha = ga * a; cx.fillText(wort, x0 + ox, yy + (1 - a) * 24); }); });
  cx.restore(); return { h: L.length * px * lh, ende: t0 + i * dt + .45 };
}
function vjVers(cx, txt, stelle, y, f, px, t, t0, B = 880) {
  const r = vjWorte(cx, txt, 540, y, B, px, `italic 600 ${px}px 'Source Serif 4', Georgia, serif`, "#fff8e0", t, t0, .085);
  if (stelle) { const a = rbEase((t - r.ende + .1) / .5); if (a > 0) { cx.save(); cx.globalAlpha *= a; cx.textAlign = "center"; cx.fillStyle = f; cx.font = "700 32px Lexend, sans-serif"; cx.fillText(stelle, 540, y + r.h + 18 + (1 - a) * 14); cx.restore(); } }
  return r;
}
/* zwischengespeicherte Karten, Medaillons, Avatare */
const vjKarte = (cx, x, y, w, h, f, r = 40) => vjBild(cx, vjCache(`ka${w}x${h}${f}${r}`, w, h, x2 => rbKarte(x2, 0, 0, w, h, f, r), 50), x, y);
const vjMed = (cx, mx, my, r, f, icn, R) => vjBild(cx, vjCache(`me${r}${f}${icn}`, r * 2, r * 2, x => rbMedaillon(x, r, r, r, f, R.ic[icn]), 40), mx - r, my - r);
const vjAv = (cx, mx, my, r, f, g, R) => vjBild(cx, vjCache(`av${r}${f}${g.pid}`, r * 2, r * 2, x => rbAvKreis(x, r, r, r, f, g.name, R.av[g.pid]), Math.ceil(r * .6)), mx - r, my - r);
const vjFs = new Map();
function vjPasst(cx, tx, gew, max, B, min = 28) { const k = tx + gew + max + B; if (vjFs.has(k)) return vjFs.get(k); let fs = max; do { cx.font = `${gew} ${fs}px Lexend, sans-serif`; } while (cx.measureText(tx).width > B && --fs > min); vjFs.set(k, fs); return fs; }
/* bunte Zahlen-Kachel: federt herein, zählt hoch, „ploppt“ und bekommt einen Glanz */
function vjKachel(cx, x, y, w, h, f, icn, z, txt, t, t0, R, fsFix) {
  const a = rbEase((t - t0) / .4); if (a <= 0) return; const e = rbFeder((t - t0) / .75), p = rbEase((t - t0 - .15) / 1.25), q = (t - t0 - 1.4) / .35;
  const mx = x + w / 2, my = y + h / 2, s = .8 + .2 * e; cx.save(); cx.globalAlpha *= a; cx.translate(mx, my + (1 - e) * 60 + Math.sin(t * 1.3 + t0 * 9) * 4); /* sanftes Schweben */ cx.scale(s, s); cx.translate(-mx, -my);
  vjKarte(cx, x, y, w, h, f, 34); const mr = Math.min(52, h * .15); vjMed(cx, mx, y + 28 + mr, mr, f, icn, R);
  const ny = y + h * .66, pop = 1 + .08 * Math.sin(Math.PI * Math.max(0, Math.min(1, q)));
  vjGlow(cx, mx, ny - h * .1, w * .42, h * .2, f, .45 + .35 * Math.max(0, Math.min(1, q)));
  cx.textAlign = "center"; cx.fillStyle = "#fff";
  if (Array.isArray(z)) rbStufenZahlen(cx, z.map(v => Math.round(v * p)), x, w, ny, 78);
  else { const ziel = typeof z === "string" ? z : pkt(Math.round(+z || 0)), tx = typeof z === "string" ? z : pkt(Math.round((+z || 0) * p)); const fs = fsFix || vjPasst(cx, ziel, 900, Math.min(96, h * .3), w - 40);
    cx.save(); cx.translate(mx, ny); cx.scale(pop, pop); cx.font = `900 ${fs}px Lexend, sans-serif`; cx.fillText(tx, 0, 0); cx.restore(); }
  cx.fillStyle = f; const fl = vjPasst(cx, txt, 700, 34, w - 30, 24); cx.font = `700 ${fl}px Lexend, sans-serif`; cx.fillText(txt, mx, ny + 62);
  vjGlanz(cx, x, y, w, h, 34, (t - t0 - 1.5) / .75);
  if (q > 0 && q < 2.2) { const b = q / 2.2; vjFunke(cx, x + w - 4, y + 4, 54 * Math.sin(Math.PI * Math.min(1, b * 1.2)), "#fff6dc", 1, -t); } /* Funken nur an den Ecken, nie auf Schrift */
  cx.restore();
}
/* Konfetti: rein aus der Zeit berechnet (gleiches Bild bei jedem Durchlauf) */
const VJ_KF = ["#f2c14e", "#ff7fa8", "#7fc8ff", "#5fe0b0", "#c49bff", "#fff6dc", "#ff9f5a"];
function vjKonfetti(cx, tau, ox, oy, n, seed, richt = 0, weite = 1, kraft = 1, leben = 2.4, flach = 1) {
  if (tau <= 0 || tau > leben + 1) return; const ga = cx.globalAlpha, ab = Math.max(0, 1 - Math.max(0, tau - leben) / (leben < 2 ? .5 : 1)); const sp = (1 - Math.exp(-2.4 * tau)) / 2.4;
  for (let i = 0; i < n; i++) { const w = richt + (vjH(seed, i) - .5) * 1.7 * weite, v = (900 + vjH(seed, i + 99) * 1100) * kraft;
    const x = ox + Math.sin(w) * v * sp, y = oy - Math.cos(w) * v * sp * flach + 380 * tau * tau * (.6 + .4 * vjH(seed, i + 7)); if (y > 1960) continue;
    cx.save(); cx.globalAlpha = ga * ab; cx.translate(x, y); cx.rotate(vjH(seed, i + 3) * 6 + tau * (3 + vjH(seed, i + 4) * 6)); cx.scale(Math.cos(tau * 7 + i), 1);
    cx.fillStyle = VJ_KF[i % VJ_KF.length]; if (i % 5 === 0) { cx.beginPath(); cx.arc(0, 0, 9, 0, Math.PI * 2); cx.fill(); } else cx.fillRect(-12, -6, 24, 12); cx.restore(); }
}
function vjRingSzene(cx, V, t, R, d, titel, farbe, liste, zahl, zahlT, topT, leer, du) {
  vjTitel(cx, titel, farbe, 330, 60, rbEase(t / .55));
  if (!liste.length) { cx.save(); cx.globalAlpha *= rbEase((t - .2) / .5); cx.textAlign = "center"; cx.fillStyle = "#c9d1ff"; cx.font = "600 52px Lexend, sans-serif"; cx.fillText(leer, 540, 900); cx.restore(); return; }
  const top = rbArt(liste[0][0]), a0 = rbEase((t - .25) / .6); cx.save(); cx.globalAlpha *= a0; cx.textAlign = "center"; cx.fillStyle = "#c9d1ff"; cx.font = "600 38px Lexend, sans-serif"; cx.fillText(topT, 540, 410 + (1 - a0) * 16);
  vjGlow(cx, 540, 462, 300, 60, top[2], .5); cx.fillStyle = top[2]; cx.font = "800 60px Lexend, sans-serif"; cx.fillText(top[0], 540, 480 + (1 - a0) * 16); cx.restore();
  const p = rbEase((t - .2) / 1.5), s = .86 + .14 * rbFeder((t - .05) / .8);
  cx.save(); cx.globalAlpha *= rbEase(t / .4); cx.translate(540, 790); cx.scale(s, s);
  vjGlow(cx, 0, 0, 360, 360, farbe, .35 + .25 * p); rbRing(cx, 0, 0, 230, 86, liste.length > (du && du.summe ? 4 : 5) ? [...liste.slice(0, (du && du.summe ? 4 : 5) - 1), ["__rest", 0, 100 - liste.slice(0, (du && du.summe ? 4 : 5) - 1).reduce((a, x) => a + x[2], 0)]] : liste, p);
  if (p > .02 && p < .995) { const w = -Math.PI / 2 + Math.PI * 2 * p; vjFunke(cx, Math.cos(w) * 230, Math.sin(w) * 230, 90, "#fff6dc", 1, t * 3); }
  cx.textAlign = "center"; cx.fillStyle = "#fff"; cx.font = "900 140px Lexend, sans-serif"; cx.fillText(pkt(Math.round((+zahl || 0) * p)), 0, 25); cx.fillStyle = "#c9d1ff"; cx.font = "700 44px Lexend, sans-serif"; cx.fillText(zahlT, 0, 85); cx.restore();
  let y0 = 1100; if (du && du.summe) { y0 = 1250; [[du.s, "Siege", "#ffd27a"], [du.u, "Remis", "#c9d1ff"], [du.n, "Niederlagen", "#ff8a8a"]].forEach(([z, tx, ff], k) => { const x = 110 + k * 295, e = rbFeder((t - .7 - k * .1) / .6), a = rbEase((t - .7 - k * .1) / .4); if (a <= 0) return;
    cx.save(); cx.globalAlpha *= a; cx.translate(x + 135, 1150); cx.scale(.85 + .15 * e, .85 + .15 * e); cx.translate(-x - 135, -1150); vjKarte(cx, x, 1080, 270, 140, ff, 28);
    cx.textAlign = "center"; cx.fillStyle = "#fff"; cx.font = "900 62px Lexend, sans-serif"; cx.fillText(pkt(Math.round(z * p)), x + 135, 1158); cx.fillStyle = ff; cx.font = "700 30px Lexend, sans-serif"; cx.fillText(tx, x + 135, 1200); vjGlanz(cx, x, 1080, 270, 140, 28, (t - 1.8 - k * .1) / .7); cx.restore(); }); }
  const mx5 = du && du.summe ? 4 : 5, zeilen = liste.length > mx5 ? [...liste.slice(0, mx5 - 1), ["__rest", 0, 100 - liste.slice(0, mx5 - 1).reduce((a, x) => a + x[2], 0)]] : liste; /* Rest als „Weitere“, damit alles 100 % ergibt */
  zeilen.forEach((e, i) => { const [nm, , f] = rbArt(e[0]), a = rbEase((t - .9 - i * .14) / .55), y = y0 + i * 104; if (a <= 0) return;
    cx.save(); cx.globalAlpha *= a; cx.translate((1 - a) * 90, 0);
    vjBild(cx, vjCache("ze" + f, 860, 86, x => { const g = x.createLinearGradient(0, 0, 860, 0); g.addColorStop(0, f + "44"); g.addColorStop(1, "#151b48"); x.fillStyle = g; smRund(x, 0, 0, 860, 86, 43); x.fill(); x.strokeStyle = f + "88"; x.lineWidth = 3; x.stroke();
      x.fillStyle = f; x.shadowColor = f; x.shadowBlur = 16; x.beginPath(); x.arc(50, 43, 20, 0, Math.PI * 2); x.fill(); }, 20), 110, y);
    const b = rbEase((t - 1 - i * .14) / 1.1); cx.fillStyle = "#ffffff18"; smRund(cx, 300, y + 62, 520, 10, 5); cx.fill(); cx.fillStyle = f; smRund(cx, 300, y + 62, Math.max(10, 520 * e[2] / 100 * b), 10, 5); cx.fill();
    cx.textAlign = "left"; cx.fillStyle = "#fff"; cx.font = "700 40px Lexend, sans-serif"; cx.fillText(nm, 205, y + 50); cx.textAlign = "right"; cx.fillStyle = f; cx.font = "900 44px Lexend, sans-serif"; cx.fillText(Math.round(e[2] * b) + " %", 940, y + 52); cx.restore(); });
}
const RB_SZENE = {
  intro(cx, V, t, R, d) {
    if (V.vollIntro) t += 3.6; /* 10.157: auch der Vers ist im ersten Bild schon ganz da. 10.71: Video startet mit fertigem Intro (Vorschaubild in WhatsApp) */
    const D = V.D, G = V.gem;
    { const a = rbEase((t - .1) / .6); if (a > 0) { cx.save(); cx.globalAlpha *= a; vjBild(cx, vjCache("gchip" + G.name, 1080, 110, x => { x.font = "700 40px Lexend, sans-serif"; const w = Math.min(900, x.measureText(G.name).width + 150);
        x.fillStyle = "#0e1230dd"; smRund(x, 540 - w / 2, 7, w, 96, 48); x.fill(); x.strokeStyle = "#f2c14e99"; x.lineWidth = 3; x.stroke();
        if (R.gem) { x.save(); x.beginPath(); x.arc(540 - w / 2 + 50, 55, 38, 0, Math.PI * 2); x.fillStyle = "#fff"; x.fill(); x.clip(); x.drawImage(R.gem, 540 - w / 2 + 12, 17, 76, 76); x.restore(); } else rbMedaillon(x, 540 - w / 2 + 50, 55, 36, "#f2c14e", R.ic.people);
        x.textAlign = "left"; x.fillStyle = "#fff1c2"; x.fillText(G.name, 540 - w / 2 + 104, 69); }), 0, 143 - (1 - a) * 20); cx.restore(); } }
    /* Emblem: Strahlenkranz dreht sich, Schein atmet, Funken kreisen */
    const s = rbFeder(t / 1), ein = rbEase(t / .5); cx.save(); cx.globalAlpha *= ein; cx.translate(540, 640); cx.scale(s, s);
    vjGlow(cx, 0, 0, 430 + 25 * Math.sin(t * 1.8), 430 + 25 * Math.sin(t * 1.8), "#f2c14e", .55);
    cx.save(); cx.rotate(t * .22); vjBild(cx, vjCache("kranz", 560, 560, x => { x.translate(280, 280); x.fillStyle = "#f2c14e70"; for (let i = 0; i < 28; i++) { x.rotate(Math.PI * 2 / 28); x.fillRect(-5, -270, 10, 50); } }), -280, -280); cx.restore();
    vjBild(cx, vjCache("embl", 400, 400, (x, k) => { x.translate(200, 200); x.shadowColor = "#f2c14e"; x.shadowBlur = 90 * k; const g = x.createRadialGradient(0, -50, 20, 0, 0, 200); g.addColorStop(0, "#34408a"); g.addColorStop(1, "#10143a");
      x.fillStyle = g; x.beginPath(); x.arc(0, 0, 190, 0, Math.PI * 2); x.fill(); x.shadowBlur = 0; x.strokeStyle = "#f2c14e"; x.lineWidth = 14; x.stroke(); if (R.icon) x.drawImage(R.icon, -120, -120, 240, 240); }, 100), -200, -200);
    vjGlanz(cx, -190, -190, 380, 380, 190, ((t - 3.4) % 2.6) / .9, true);
    for (let k = 0; k < 5; k++) { const w = t * .5 + k * Math.PI * 2 / 5; vjFunke(cx, Math.cos(w) * 300, Math.sin(w) * 235, 40 + 18 * Math.sin(t * 2.6 + k * 2), "#fff6dc", .9); }
    cx.restore();
    const a1 = rbEase((t - .45) / .7), a2 = rbEase((t - .7) / .8), a5 = 1;
    cx.textAlign = "center"; cx.save(); cx.globalAlpha *= a1; cx.fillStyle = "#fff1c2"; cx.font = "800 84px Cinzel, Georgia, serif"; if ("letterSpacing" in cx) cx.letterSpacing = Math.round(22 * (1 - a1) + 2) + "px"; cx.fillText("MEIN BIBELJAHR", 540, 1020 + (1 - a1) * 40); if ("letterSpacing" in cx) cx.letterSpacing = "0px"; cx.restore();
    if (a2 > 0) { cx.save(); cx.globalAlpha *= a2; cx.translate(540, 1265); const sk = .8 + .2 * rbFeder(a2); cx.scale(sk, sk);
      vjBild(cx, vjCache("jahr" + D.jahr, 760, 260, (x, k) => { const gy = x.createLinearGradient(0, 30, 0, 250); gy.addColorStop(0, "#ffffff"); gy.addColorStop(.45, "#fff1c2"); gy.addColorStop(.8, "#f2c14e"); gy.addColorStop(1, "#c9902a");
        x.fillStyle = gy; x.shadowColor = "#f2c14e88"; x.shadowBlur = 40 * k; x.font = "900 240px Cinzel, Georgia, serif"; x.textAlign = "center"; x.fillText(String(D.jahr), 380, 225); }, 40), -380, -225);
      const gp = ((t - 2.7) % 2.6) / 1; if (gp > 0 && gp < 1) { cx.globalCompositeOperation = "lighter"; cx.globalAlpha *= .5 * Math.sin(Math.PI * gp); cx.translate(-380 + 760 * gp, -110); cx.rotate(.3); cx.drawImage(vjBand(), -60, -170, 120, 340); } cx.restore(); }
    vjWorte(cx, S.lbName ? `Schön, dass du dabei warst, ${S.lbName}!` : "Schön, dass du dabei warst!", 540, 1380, 980, 46, "600 46px Lexend, sans-serif", "#e6eaff", t, 1.1, .08);
    cx.save(); cx.globalAlpha *= a5 > 0 ? 1 : 0; vjVers(cx, "„Dein Wort ist meines Fußes Leuchte und ein Licht auf meinem Weg.“", "Psalm 119,105", 1560, "#f2c14e", 44, t, 1.8); cx.restore();
  },
  zahlen(cx, V, t, R) {
    const D = V.D; vjTitel(cx, "Mein Jahr in Zahlen", "#7fc8ff", 330, 46, rbEase(t / .55));
    [[D.right, "richtige Antworten", "target", "#7fc8ff"], [D.xp, "XP gesammelt", "star", "#b38cff"], [D.level, "Level erreicht", "crown", "#f2c14e"], [D.buecher, "von 66 Büchern", "book", "#5fe0b0"],
      [D.manna, "Manna gesammelt", "manna", "#ffd27a"], [D.serie, D.serie === 1 ? "Tag in Folge" : "Tage in Folge", "fire", "#ff9f5a"]].forEach(([z, tx, ic, f], k) =>
      vjKachel(cx, 80 + (k % 2) * 470, 400 + Math.floor(k / 2) * 420, 450, 390, f, ic, z, tx, t, .15 + k * .12, R));
    vjWorte(cx, "Jeder Tag mit Gottes Wort zählt!", 540, 1706, 900, 40, "italic 600 40px 'Source Serif 4', Georgia, serif", "#fff8e0", t, 2.1, .1);
  },
  solo(cx, V, t, R, d) { vjRingSzene(cx, V, t, R, d, "Solo", "#c49bff", V.solo.liste, V.solo.summe, V.solo.summe === 1 ? "Spiel" : "Spiele", "Mein Lieblingsspiel", "Noch keine Solo-Spiele"); },
  duell(cx, V, t, R, d) { vjRingSzene(cx, V, t, R, d, "Duelle", "#ff8a5c", V.du.arten, V.du.summe, V.du.summe === 1 ? "Duell" : "Duelle", "Meine liebste Duell-Art", "Noch keine Duelle", V.du); },
  gegner(cx, V, t, R) {
    const f = V.fav, F = "#ff7fa8"; vjTitel(cx, "Mein Lieblings-Gegner", F, 330, 46, rbEase(t / .55));
    { const a = rbEase(t / .5); cx.save(); cx.globalAlpha *= a; vjKarte(cx, 80, 400, 920, 1200, F); cx.restore(); }
    const s = rbFeder((t - .1) / .9), ein = rbEase((t - .1) / .4); cx.save(); cx.globalAlpha *= ein; cx.translate(540, 700); cx.scale(s, s);
    vjGlow(cx, 0, 0, 340 + 20 * Math.sin(t * 2.2), 340 + 20 * Math.sin(t * 2.2), F, .6);
    cx.save(); cx.rotate(t * .35); cx.setLineDash([20, 26]); cx.strokeStyle = "#fff6dcaa"; cx.lineWidth = 6; cx.beginPath(); cx.arc(0, 0, 250, 0, Math.PI * 2); cx.stroke(); cx.setLineDash([]); cx.restore();
    vjAv(cx, 0, 0, 210, F, f, R);
    { const wv = (t - .5) / 1.1; if (wv > 0 && wv < 1) { cx.save(); cx.globalAlpha *= (1 - wv) * .8; cx.strokeStyle = F; cx.lineWidth = 10 * (1 - wv) + 2; cx.beginPath(); cx.arc(0, 0, 215 + 100 * rbEase(wv), 0, Math.PI * 2); cx.stroke(); cx.restore(); } } /* Lichtwelle bei der Enthüllung */
    for (let k = 0; k < 6; k++) { const w = -t * .45 + k * Math.PI / 3; vjFunke(cx, Math.cos(w) * 292, Math.sin(w) * 245, 34 + 16 * Math.sin(t * 3 + k * 1.3), k % 2 ? "#fff6dc" : F, .95); }
    cx.restore();
    const a = rbEase((t - .6) / .7), b0 = .95, c0 = 1.55;
    cx.save(); cx.globalAlpha *= a; cx.textAlign = "center"; cx.fillStyle = "#fff"; const fs = vjPasst(cx, f.name, 900, 100, 820, 40); cx.font = `900 ${fs}px Lexend, sans-serif`; cx.translate(540, 1050 + (1 - a) * 30); const sk = .85 + .15 * rbFeder(a); cx.scale(sk, sk); cx.fillText(f.name, 0, 0); cx.restore();
    cx.save(); cx.globalAlpha *= rbEase((t - .8) / .6); cx.textAlign = "center"; cx.fillStyle = "#ffd6e2"; cx.font = "700 48px Lexend, sans-serif"; cx.fillText(`${f.n} ${f.n === 1 ? "Duell" : "Duelle"} gegeneinander`, 540, 1130); cx.restore();
    [[f.s, "Siege", "#ffd27a"], [f.u, "Remis", "#c9d1ff"], [f.l, "Niederlagen", "#ff8a8a"]].forEach(([z, tx, ff], k) => { const x = 130 + k * 280, e = rbFeder((t - b0 - k * .1) / .6), a2 = rbEase((t - b0 - k * .1) / .4); if (a2 <= 0) return;
      cx.save(); cx.globalAlpha *= a2; cx.translate(x + 130, 1275); cx.scale(.85 + .15 * e, .85 + .15 * e); cx.translate(-x - 130, -1275);
      vjBild(cx, vjCache("sk" + ff, 260, 170, x2 => { x2.fillStyle = ff + "22"; smRund(x2, 0, 0, 260, 170, 30); x2.fill(); x2.strokeStyle = ff + "99"; x2.lineWidth = 3; x2.stroke(); }, 4), x, 1190);
      cx.textAlign = "center"; cx.fillStyle = "#fff"; cx.font = "900 72px Lexend, sans-serif"; cx.fillText(pkt(Math.round(z * rbEase((t - b0 - k * .1) / .9))), x + 130, 1280); cx.fillStyle = ff; cx.font = "700 32px Lexend, sans-serif"; cx.fillText(tx, x + 130, 1330);
      vjGlanz(cx, x, 1190, 260, 170, 30, (t - 2.1 - k * .12) / .7); cx.restore(); });
    vjVers(cx, "„Eisen schärft Eisen“", "nach Sprüche 27,17", 1470, F, 44, t, c0);
  },
  album(cx, V, t, R) {
    const D = V.D, F = "#f2c14e", [ag, as, ab] = D.aSt; vjTitel(cx, "Mein Sammelalbum", F, 330, 46, rbEase(t / .55));
    { const a = rbEase(t / .5); cx.save(); cx.globalAlpha *= a; vjKarte(cx, 80, 400, 920, 1170, F); cx.restore(); }
    const p = rbEase((t - .25) / 1.3), pop = 1 + .06 * Math.sin(Math.PI * Math.max(0, Math.min(1, (t - 1.55) / .35)));
    cx.save(); cx.globalAlpha *= rbEase((t - .2) / .4); vjGlow(cx, 540, 620, 360, 130, F, .55); cx.textAlign = "center"; cx.fillStyle = "#fff"; cx.font = "900 200px Lexend, sans-serif"; cx.translate(540, 690); cx.scale(pop, pop); cx.fillText(pkt(Math.round(D.album * p)), 0, 0); cx.restore();
    cx.save(); cx.globalAlpha *= rbEase((t - .4) / .5); cx.textAlign = "center"; cx.fillStyle = F; cx.font = "700 46px Lexend, sans-serif"; cx.fillText("von 66 Karten gesammelt", 540, 770); cx.restore();
    const bw = 760, bx = 160, by = 830, e = rbEase((t - .5) / 1.2); cx.save(); cx.globalAlpha *= rbEase((t - .45) / .3); cx.fillStyle = "#ffffff14"; smRund(cx, bx, by, bw, 44, 22); cx.fill(); let x = bx;
    [[ag, "#f2c14e"], [as, "#d8dde8"], [ab, "#d08a4a"]].forEach(([n, f]) => { const w = bw * n / 66 * e; if (w > 1) { cx.fillStyle = f; smRund(cx, x, by, Math.max(w, 10), 44, 22); cx.fill(); } x += w; });
    if (e > .02 && e < .99) vjFunke(cx, x, by + 22, 80, "#fff6dc", 1, t * 3); cx.restore();
    [[ag, "Gold", ["#fff6c0", "#f2c14e", "#a8741a"]], [as, "Silber", ["#ffffff", "#c9d0dc", "#7a8496"]], [ab, "Bronze", ["#ffd6b0", "#d08a4a", "#7a4a22"]]].forEach(([n, tx, [c1, c2, c3]], k) => {
      const t0 = .75 + k * .16, fl = Math.max(0, Math.min(1, (t - t0) / .7)); if (fl <= 0) return; const sx = Math.max(.04, Math.abs(Math.sin(fl * Math.PI / 2 + (fl < 1 ? 0 : 0)))), sy = rbFeder(fl), mx = 250 + k * 290, my = 1120;
      cx.save(); cx.translate(mx, my); cx.scale(sx * (.9 + .1 * sy), .9 + .1 * sy);
      vjBild(cx, vjCache("st" + tx, 240, 240, (x2, kk) => { x2.translate(120, 120); x2.shadowColor = c2; x2.shadowBlur = 40 * kk; const g = x2.createRadialGradient(-30, -40, 5, 0, 0, 120); g.addColorStop(0, c1); g.addColorStop(.55, c2); g.addColorStop(1, c3); x2.fillStyle = g; x2.beginPath(); x2.arc(0, 0, 115, 0, Math.PI * 2); x2.fill(); x2.shadowBlur = 0;
        x2.strokeStyle = c1; x2.lineWidth = 5; x2.beginPath(); x2.arc(0, 0, 96, 0, Math.PI * 2); x2.stroke(); }, 50), -120, -120);
      cx.textAlign = "center"; cx.fillStyle = "#1a1430"; cx.font = "900 86px Lexend, sans-serif"; cx.fillText(pkt(Math.round(n * rbEase((t - t0) / 1))), 0, 30);
      vjGlanz(cx, -115, -115, 230, 230, 115, (t - 2 - k * .15) / .7, true); cx.restore();
      cx.save(); cx.globalAlpha *= rbEase((t - t0 - .2) / .5); cx.textAlign = "center"; cx.fillStyle = c2; cx.font = "800 42px Lexend, sans-serif"; cx.fillText(tx, mx, my + 180); cx.restore(); });
    vjWorte(cx, "Alle 66 Bücher – ein Wort Gottes", 540, 1480, 880, 42, "italic 600 42px 'Source Serif 4', Georgia, serif", "#fff8e0", t, 1.5, .1);
  },
  advent(cx, V, t, R, d) { /* geschmückte Stadt mit langsamer Kamerafahrt, funkelnde Sterne; Türchen + Gemeinde-Schmuck (nie der eigene Anteil) */
    const A = V.D.adv, F = "#ffd27a"; vjTitel(cx, "Advent in Bethlehem", F, 330, 46, rbEase(t / .55));
    const C = R.stadtC;
    if (C) { const w = 700, h = Math.round(w * C.height / C.width), x = 190, y = 380, e = rbEase(t / .6), s = .94 + .06 * rbEase(t / 1);
      cx.save(); cx.globalAlpha *= e; cx.translate(540, y + h / 2); cx.scale(s, s); cx.translate(-540, -(y + h / 2));
      vjBild(cx, vjCache(`sg${w}x${h}`, w, h, (x2, k) => { x2.shadowColor = "#ffb54a"; x2.shadowBlur = 60 * k; x2.fillStyle = "#000"; smRund(x2, 0, 0, w, h, 40); x2.fill(); }, 70), x, y);
      const z = 1 + .05 * rbEase(t / d), sw = C.width / z, sh = C.height / z, px = vjZw(.47, .53, t / d), py = 1 - .5 / z; /* unten verankert: Tür 24 bleibt ganz sichtbar */ /* ganze Stadt sichtbar, nur sanfte Fahrt */
      cx.save(); smRund(cx, x, y, w, h, 40); cx.clip(); cx.drawImage(C, Math.max(0, Math.min(C.width - sw, px * C.width - sw / 2)), Math.max(0, Math.min(C.height - sh, py * C.height - sh / 2)), sw, sh, x, y, w, h);
      for (let k = 0; k < 14; k++) vjFunke(cx, x + 30 + vjH(5, k) * (w - 60), y + 25 + vjH(9, k) * h * .32, 22 + 18 * vjH(3, k), "#fff6dc", .25 + .75 * Math.max(0, Math.sin(t * (1.6 + vjH(2, k)) + k * 2)));
      cx.restore(); cx.strokeStyle = F; cx.lineWidth = 6; smRund(cx, x, y, w, h, 40); cx.stroke(); cx.restore(); }
    const ky = C ? 1110 : 600, n = A.gem ? 2 : 1;
    vjKachel(cx, n === 2 ? 80 : 315, ky, 450, 300, F, "star", A.tueren, `von ${A.von} Türchen`, t, .6, R);
    if (A.gem) vjKachel(cx, 550, ky, 450, 300, "#ff9f5a", "people", A.gem, "Schmuckstücke der Gemeinde", t, .75, R);
    const z1 = A.gem ? "Gemeinsam haben wir Bethlehem" : "Mein Adventskalender", z2 = A.gem ? (A.voll ? "komplett geschmückt!" : "für Weihnachten geschmückt.") : "";
    const r = vjWorte(cx, z1, 540, ky + 390, 960, 46, "italic 600 46px 'Source Serif 4', Georgia, serif", "#fff1c2", t, 1.7, .09); if (z2) vjWorte(cx, z2, 540, ky + 450, 960, 46, "italic 600 46px 'Source Serif 4', Georgia, serif", "#fff1c2", t, r.ende - .3, .09);
  },
  gemeinsam(cx, V, t, R) {
    const G = V.gem, F = "#7acf5e"; vjTitel(cx, "Gemeinsam", F, 330, 46, rbEase(t / .55));
    const s = rbFeder(t / .9); cx.save(); cx.globalAlpha *= rbEase(t / .4); cx.translate(540, 500); cx.scale(s, s); vjGlow(cx, 0, 0, 190 + 10 * Math.sin(t * 2.4), 190 + 10 * Math.sin(t * 2.4), F, .6);
    if (R.gem) vjBild(cx, vjCache("glogo", 200, 200, (x, k) => { x.translate(100, 100); x.shadowColor = F; x.shadowBlur = 50 * k; x.fillStyle = "#fff"; x.beginPath(); x.arc(0, 0, 100, 0, Math.PI * 2); x.fill(); x.shadowBlur = 0; x.save(); x.beginPath(); x.arc(0, 0, 96, 0, Math.PI * 2); x.clip(); x.drawImage(R.gem, -96, -96, 192, 192); x.restore(); }, 50), -100, -100);
    else vjMed(cx, 0, 0, 100, F, "people", R);
    cx.restore();
    { const a = rbEase((t - .4) / .6); cx.save(); cx.globalAlpha *= a; cx.textAlign = "center"; cx.fillStyle = "#fff"; const fs = vjPasst(cx, G.name, 800, 58, 900, 30); cx.font = `800 ${fs}px Lexend, sans-serif`; cx.fillText(G.name, 540, 680 + (1 - a) * 20); cx.restore(); }
    { const kz = [[G.spieler, "Spieler", "people", F], [G.xp, "XP zusammen", "star", "#b38cff"], [String(G.anteil).replace(".", ",") + " %", "mein Anteil", "user", "#f2c14e"]];
      const fsG = Math.min(...kz.map(([z]) => vjPasst(cx, typeof z === "string" ? z : pkt(Math.round(+z || 0)), 900, 96, 220))); /* gleiche Zahlengröße in allen drei Kacheln */
      kz.forEach(([z, tx, ic, f], k) => vjKachel(cx, 80 + k * 312, 730, 296, 330, f, ic, z, tx, t, .55 + k * .12, R, fsG)); }
    const L = G.partner || []; if (!L.length) { vjVers(cx, "„Ihr seid der Leib des Christus“", "nach 1. Korinther 12,27", 1200, F, 40, t, 1.7); return; }
    const viele = L.length > 12, hoch = L.length > 6 ? 560 : 360, b = rbEase((t - 1.1) / .6); if (b <= 0) return;
    cx.save(); cx.globalAlpha *= b; cx.translate(0, (1 - b) * 40); vjKarte(cx, 80, 1110, 920, hoch, F, 36);
    cx.textAlign = "center"; cx.fillStyle = F; cx.font = "800 30px Lexend, sans-serif"; if ("letterSpacing" in cx) cx.letterSpacing = "2px"; cx.fillText("MIT DIESEN MENSCHEN HABE ICH GESPIELT", 540, 1175); if ("letterSpacing" in cx) cx.letterSpacing = "0px";
    const person = (g, mx, my, e) => { if (e <= .01) return; cx.save(); cx.translate(mx, my); cx.scale(e, e); vjAv(cx, 0, 0, 58, F, g, R); cx.restore();
      const na = cx.globalAlpha; cx.globalAlpha = na * Math.max(0, Math.min(1, e)); cx.fillStyle = "#e6eaff"; const f2 = vjPasst(cx, g.name, 600, 30, 144, 24); cx.font = `600 ${f2}px Lexend, sans-serif`; cx.fillText(g.name, mx, my + 95); cx.globalAlpha = na; };
    if (!viele) L.forEach((g, i) => person(g, 170 + (i % 6) * 148, 1270 + Math.floor(i / 6) * 200, rbFeder((t - 1.2 - i * .06) / .5)));
    else { /* mehr als 12: zwei Reihen laufen langsam in dieselbe Richtung durch (wie die Folie) – niemand fehlt */
      cx.save(); smRund(cx, 96, 1190, 888, hoch - 100, 20); cx.clip(); const reihen = [L.filter((_, i) => i % 2 === 0), L.filter((_, i) => i % 2 === 1)];
      reihen.forEach((r, j) => { const len = Math.max(r.length * 148, 888), off = (t * 70 + j * 74) % len; for (let i = 0; i < r.length; i++) { let mx = 170 + i * 148 - off; if (mx < 40) mx += len; if (mx > 1040) continue; const ga = cx.globalAlpha; cx.globalAlpha = ga * Math.max(0, Math.min(1, (mx - 110) / 120, (970 - mx) / 120)); /* weich am Rand */ person(r[i], mx, 1270 + j * 200, rbFeder((t - 1.2 - (i % 6) * .06) / .5)); cx.globalAlpha = ga; } });
      cx.restore(); }
    cx.restore();
    if (L.length <= 6) vjVers(cx, "„Ihr seid der Leib des Christus“", "nach 1. Korinther 12,27", 1560, F, 40, t, 1.7);
  },
  outro(cx, V, t, R) { /* Schluss motiviert zum Teilen: großer QR im Regenbogenrahmen, Konfetti, leuchtender Link */
    const F = "#f2c14e", a = rbEase(t / .6), q = rbFeder((t - .45) / .9), qa = rbEase((t - .45) / .35);
    cx.save(); cx.globalAlpha *= a; cx.translate(540, 350); const sk = .85 + .15 * rbFeder(a); cx.scale(sk, sk);
    vjBild(cx, vjCache("spiel", 1000, 130, (x, k) => { x.textAlign = "center"; const g = x.createLinearGradient(0, 20, 0, 120); g.addColorStop(0, "#ffffff"); g.addColorStop(.5, "#fff1c2"); g.addColorStop(1, "#f2c14e"); x.fillStyle = g; x.shadowColor = "#f2c14e88"; x.shadowBlur = 30 * k; x.font = "900 92px Cinzel, Georgia, serif"; x.fillText("Spiel mit mir!", 500, 95); }, 30), -500, -65);
    const gp = (t - 1.2) / .9; if (gp > 0 && gp < 1) { cx.globalCompositeOperation = "lighter"; cx.globalAlpha *= .5 * Math.sin(Math.PI * gp); cx.translate(-420 + 840 * gp, 0); cx.rotate(.3); cx.drawImage(vjBand(), -50, -110, 100, 220); }
    cx.restore();
    vjVers(cx, "„Erzählt unter den Völkern von seiner Herrlichkeit, unter allen Nationen von seinen Wundern!“", "nach Psalm 96,3", 480, F, 42, t, .3, 900);
    vjKonfetti(cx, t - .5, 540, 1040, 70, 31, 0, 3.7, .55, .8, .75); /* Konfetti hinter dem QR-Code, ist weg bevor der Text kommt */
    if (R.qr && qa > 0) { cx.save(); cx.globalAlpha *= qa; cx.translate(540, 1040); cx.scale(q, q); cx.rotate(Math.sin(t * 1.6) * .008);
      vjGlow(cx, 0, 0, 430 + 22 * Math.sin(t * 2.5), 430 + 22 * Math.sin(t * 2.5), F, .6);
      const w = t * .9, rg = cx.createLinearGradient(-Math.cos(w) * 380, -Math.sin(w) * 380, Math.cos(w) * 380, Math.sin(w) * 380); ["#f2c14e", "#fff6dc", "#ff7fa8", "#c49bff", "#7fc8ff", "#7acf5e", "#f2c14e"].forEach((f, i) => rg.addColorStop(i / 6, f));
      cx.fillStyle = rg; smRund(cx, -262, -262, 524, 524, 48); cx.fill();
      vjBild(cx, vjCache("qr", 488, 488, x => { x.fillStyle = "#fff"; smRund(x, 0, 0, 488, 488, 36); x.fill(); x.imageSmoothingEnabled = false; x.drawImage(R.qr, 24, 24, 440, 440); }), -244, -244);
      for (let k = 0; k < 4; k++) vjFunke(cx, (k % 2 ? 1 : -1) * 262, (k < 2 ? -1 : 1) * 262, 60 + 26 * Math.sin(t * 3 + k * 1.6), "#fff6dc", .95, t);
      cx.restore(); }
    const nm = S.lbName ? `– spiel mit ${S.lbName}!` : "– spiel mit mir!";
    vjWorte(cx, "Lerne die 66 Bücher der Bibel", 540, 1400, 980, 58, "800 58px Lexend, sans-serif", "#fff1c2", t, 1.9, .08);
    vjWorte(cx, nm, 540, 1474, 980, 58, "800 58px Lexend, sans-serif", "#ffffff", t, 2.2, .1);
    const c = rbEase((t - 2.45) / .6); if (c > 0) { cx.save(); cx.globalAlpha *= c; cx.translate(0, (1 - c) * 30);
      const pul = .5 + .5 * Math.sin(t * 3.2); vjGlow(cx, 540, 1586, 470, 90, F, .35 + .3 * pul);
      vjBild(cx, vjCache("lpill", 1000, 92, x => { const lk = rbLinkKurz(); x.textAlign = "center"; x.font = "800 44px Lexend, sans-serif"; const lw = Math.min(980, x.measureText(lk).width + 80);
        const pg = x.createLinearGradient(0, 0, 0, 92); pg.addColorStop(0, "#ffe08a"); pg.addColorStop(1, "#e0a83a"); x.fillStyle = pg; smRund(x, 500 - lw / 2, 0, lw, 92, 46); x.fill(); x.fillStyle = "#2a1a00"; x.fillText(lk, 500, 62); }), 40, 1540);
      { cx.font = "800 44px Lexend, sans-serif"; const lw = Math.min(980, cx.measureText(rbLinkKurz()).width + 80); vjGlanz(cx, 540 - lw / 2, 1540, lw, 92, 46, ((t - 3.3) % 1.6) / .9); } /* Glanz läuft immer wieder über den Link */
      cx.restore(); }
    const g = rbEase((t - 2.75) / .6), G = V.gem; if (g > 0) { cx.save(); cx.globalAlpha *= g; /* Gemeinde-Logo auch im Schlussbild */
      vjBild(cx, vjCache("gchipE" + G.name, 1080, 110, x => { x.font = "700 38px Lexend, sans-serif"; const w = Math.min(900, x.measureText(G.name).width + 140);
        x.fillStyle = "#0e1230dd"; smRund(x, 540 - w / 2, 7, w, 92, 46); x.fill(); x.strokeStyle = "#f2c14e99"; x.lineWidth = 3; x.stroke();
        if (R.gem) { x.save(); x.beginPath(); x.arc(540 - w / 2 + 48, 53, 36, 0, Math.PI * 2); x.fillStyle = "#fff"; x.fill(); x.clip(); x.drawImage(R.gem, 540 - w / 2 + 12, 17, 72, 72); x.restore(); } else rbMedaillon(x, 540 - w / 2 + 48, 53, 34, "#f2c14e", R.ic.people);
        x.textAlign = "left"; x.fillStyle = "#fff1c2"; x.fillText(G.name, 540 - w / 2 + 98, 66); }), 0, 1672 + (1 - g) * 20); cx.restore(); }
  }
};
/* Ein Bild des Videos: Hintergrund mit überblendeter Szenenfarbe, Szenen mit Kamerafahrt, beim Wechsel Lichtwisch */
function rbFrame(cx, Wpx, Hpx, plan, T, V, R) {
  if (Math.abs(vjK - Wpx / 1080) > .001) { vjK = Wpx / 1080; }
  vjDauer = plan.reduce((a, x) => a + x[1], 0);
  cx.setTransform(Wpx / 1080, 0, 0, Hpx / 1920, 0, 0); cx.globalAlpha = 1; cx.globalCompositeOperation = "source-over";
  const st = []; let s = 0; plan.forEach(([, d]) => { st.push(s); s += d; });
  let i = plan.length - 1; for (let k = 0; k < plan.length; k++) if (T < st[k] + plan[k][1]) { i = k; break; }
  const t = T - st[i], d = plan[i][1], h = VJ_TR / 2;
  /* Übergang zur nächsten (u > 0) bzw. von der vorigen Szene */
  let j = -1, u = 0; if (i < plan.length - 1 && t > d - h) { j = i + 1; u = (t - (d - h)) / VJ_TR; } else if (i > 0 && t < h) { j = i; i = i - 1; u = (t + h) / VJ_TR; }
  const fA = RB_VFARBE[plan[i][0]] || "#f2c14e", fB = j >= 0 ? RB_VFARBE[plan[j][0]] || "#f2c14e" : fA, uu = j >= 0 ? rbEase(u) : 0;
  vjHg(cx, T, fA, fB, uu);
  const kopf = id => id !== "intro", band = id => id !== "outro";
  const kA = kopf(plan[i][0]) ? 1 : 0, kB = j >= 0 ? (kopf(plan[j][0]) ? 1 : 0) : kA, ka = kA + (kB - kA) * rbEase(Math.max(0, (u - .5) / .5));
  if (ka > .01) { cx.globalAlpha = ka; vjKopf(cx, V, R); cx.globalAlpha = 1; }
  /* Übergang nacheinander (nie zwei Szenen deckend übereinander): erst gleitet die alte weg, dann kommt die neue – drei Arten im Wechsel */
  const art = j >= 0 ? j % 3 : 0;
  const szene = (k, tl, al, rein, v) => { if (al <= .01) return; const [id, dd] = plan[k], cam = 1 + .05 * Math.max(0, Math.min(1, tl / dd)), dy = -20 * Math.max(0, Math.min(1, tl / dd));
    cx.save(); cx.globalAlpha = al; let sc = 1, ox = 0, oy = dy;
    if (art === 0) sc = rein ? .94 + .06 * v : 1 + .07 * v; else if (art === 1) ox = rein ? 140 * (1 - v) : -140 * v; else oy += rein ? 110 * (1 - v) : 80 * v; /* nie nach oben in die Kopfzeile */
    cx.translate(540 + ox, 1000 + oy); cx.scale(cam * sc, cam * sc); cx.translate(-540, -1000); RB_SZENE[id](cx, V, tl + (k ? .25 : 0), R, dd); cx.restore(); }; /* neue Szene beginnt schon im Aufbau → kein leerer Moment */
  if (j < 0) szene(i, t, 1, false, 0);
  else { const tA = T - st[i], tB = T - st[j], sm = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, vo = sm(u / .45), vi = sm((u - .3) / .7); /* sanft anlaufen, kurze Überschneidung nur bei schwacher Deckkraft */ szene(i, tA, 1 - vo, false, vo); szene(j, tB, vi, true, vi); }
  const bA = band(plan[i][0]) ? 1 : 0, bB = j >= 0 ? (band(plan[j][0]) ? 1 : 0) : bA, ba = bB > bA ? bB * rbEase(Math.max(0, (u - .5) / .5)) : bA - (bA - bB) * rbEase(Math.min(1, u / .5));
  if (ba > .01) { cx.globalAlpha = ba; vjLinkBand(cx); cx.globalAlpha = 1; }
  if (j >= 0 && u > 0 && u < 1) { /* Lichtwisch quer übers Bild */
    cx.save(); cx.globalCompositeOperation = "lighter"; cx.globalAlpha = .3 * Math.sin(Math.PI * u); cx.translate(-500 + 2080 * rbEase(u), 960); cx.rotate(.35); cx.drawImage(vjBand(), -260, -1500, 520, 3000); cx.restore(); }
}
async function rbTeilenDateien(dateien, text, D) {
  let ok = false; rbTeilMerken(D.jahr); /* vor dem Teilen merken: beendet das Handy die App im Hintergrund, kommt das Manna beim nächsten Öffnen */
  try { if (navigator.canShare && navigator.canShare({ files: dateien })) { await navigator.share({ files: dateien, text: rbTextMitLink(text) }); ok = true; } } catch (e) { if (e && e.name === "AbortError") { rbTeilMerken(0); return false; } }
  if (!ok) { dateien.forEach(f => { try { const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); } catch (e) {} });
    try { await navigator.clipboard.writeText(rbTextMitLink(text)); toast(`${dateien.length > 1 ? "Bilder" : "Datei"} gespeichert, Link kopiert – jetzt in WhatsApp einfügen.`); } catch (e) { toast("Gespeichert."); } ok = true; }
  rbTeilMerken(0);
  if (ok && smInit().rb.g !== D.jahr) setTimeout(() => rbDank(D.jahr, "neu"), 350); /* Fenster statt kurzem Hinweis – der war weg, bevor man aus WhatsApp zurück war */
  return ok;
}
/* ---------- Dank fürs Teilen: 5 Manna einmal je Jahr, mit Fenster ----------
   Der frühere Hinweis lief ab, während WhatsApp offen war, und wurde die App im Hintergrund beendet, fehlte das Manna ganz.
   LS:rbteil = {j: Jahr, z: Zeit} nur auf diesem Gerät: Teilen begonnen, Ergebnis noch offen. m.rb.d = Dank-Fenster gezeigt (Jahr). */
const RB_TEIL_MANNA = 5;
function rbTeilMerken(jahr) { try { if (jahr) localStorage.setItem(LS + ":rbteil", JSON.stringify({ j: jahr, z: Date.now() })); else localStorage.removeItem(LS + ":rbteil"); } catch (e) {} }
function rbTeilOffen(jahr) { try { const o = JSON.parse(localStorage.getItem(LS + ":rbteil") || "null"); return !!(o && o.j === jahr && Date.now() - o.z > 15000); } catch (e) { return false; } }
/* art: "neu" gerade geteilt · "nach" nachgereicht · "da" war schon gutgeschrieben, nur der Hinweis fehlte */
function rbDank(jahr, art) {
  if (gesperrt) return;
  const m = smInit(), schon = m.rb.g === jahr;
  if (schon && art !== "da") return;
  if (!schon) { m.rb.g = jahr; smGoldGeben(RB_TEIL_MANNA); }
  m.rb.d = jahr; save(); rbTeilMerken(0);
  const n = RB_TEIL_MANNA, name = S.lbName ? `, ${esc(S.lbName)}` : "";
  const text = art === "nach" ? `Beim Teilen deines Bibeljahrs sind deine ${n} Manna wohl nicht angekommen. Das tut mir leid – hier sind sie!`
    : art === "da" ? `Du hast dein Bibeljahr geteilt. Deine ${n} Manna sind bereits auf deinem Konto – vielleicht hast du den kurzen Hinweis verpasst.`
    : "Schön, dass du dein Bibeljahr mit anderen teilst!";
  const md = modal(`<div class="rbi rbd"><div class="rbi-buehne" aria-hidden="true"><span class="rbi-strahlen"></span><span class="rbi-emblem">${SM_ALBUM_SVG}</span></div>
      <small class="rbi-ober">Danke fürs Teilen${name}!</small>
      <h2 class="rbi-titel"><span>${art === "da" ? "" : "+"}${n}</span>Manna</h2>
      <p class="rbi-text">${text}</p>
      <p class="rbi-text">Vielleicht entdeckt durch dich jemand Freude an Gottes Wort. Bleib dran – jede Runde bringt dich der Bibel ein Stück näher!</p>
      <button class="btn primary" data-close="">Weiter geht’s</button></div>`);
  md.dataset.frei = "1"; md.classList.add("rbi-modal");
  try { SFX.coin(); } catch (e) {}
}
/* Beim Öffnen der Startseite: fehlendes Manna nachreichen. Nachweis: offenes Teilen, in der Beta geteilt oder seit dem 26.12. hier erstelltes Video */
let rbDankLaeuft = false;
async function rbDankPruefen(jahr, versuch = 0) {
  if (!jahr || !S.lbName || gesperrt || (rbDankLaeuft && !versuch)) return;
  const m = smInit(); if (m.rb.d === jahr) return;
  rbDankLaeuft = true;
  let art = m.rb.g === jahr ? "da" : rbTeilOffen(jahr) ? "nach" : "";
  if (!art && SM_KEY === "sm2" && S.smBeta && S.smBeta.rb && S.smBeta.rb.g === jahr) art = "nach";
  if (!art) { const v = await rbVideoSeit(new Date(`${jahr}-12-26T00:00:00+01:00`).getTime()); if (v) art = "nach"; }
  if (!art) { rbDankLaeuft = false; return; }
  setTimeout(() => {
    if (current !== "home" || gesperrt || smInit().rb.d === jahr) { rbDankLaeuft = false; return; }
    if (document.querySelector(".modal, .sm-ov, .sm-tour, .truhe-fx, .rbv-ov") || document.body.classList.contains("spiel-laeuft")) { if (versuch < 90) rbDankPruefen(jahr, versuch + 1); else rbDankLaeuft = false; return; }
    rbDankLaeuft = false; rbDank(jahr, smInit().rb.g === jahr ? "da" : art);
  }, versuch ? 2000 : 2600);
}
/* Hat dieser Spieler seit „ab“ auf diesem Gerät ein Bibeljahr-Video erstellt? (Speicher von rbVideoMerken, Schlüssel beginnt mit der Spieler-Kennung) */
async function rbVideoSeit(ab) {
  if (!S.pid) return false;
  try { const db = await rbIdb(); return await new Promise(res => { let da = false; const q = db.transaction("v").objectStore("v").openCursor();
    q.onsuccess = () => { const c = q.result; if (!c) return res(da); if (String(c.key).startsWith(S.pid + "|") && c.value && c.value.z >= ab) da = true; c.continue(); }; q.onerror = () => res(false); }); } catch (e) { return false; }
}
/* ---------- 10.69: Ton fürs Bibeljahr-Video (Michaels Wahl: eigene festlich-warme Melodie, immer mit Ton) ----------
   Alles wird im Handy erzeugt (Web Audio, keine Rechte-Fragen): weiche Streicher-Akkorde, Glockenspiel, Bass, Hall;
   Effekte: Glanz-Klang bei jeder Szene, Ticken beim Hochzählen, Fanfare beim Lieblings-Gegner, Schlussakkord beim QR-Code. */
const rbMp4TonTyp = () => { try { return ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,opus"].find(t => MediaRecorder.isTypeSupported(t)) || null; } catch (e) { return null; } };
const rbHz = n => 440 * Math.pow(2, (n - 69) / 12);
function rbHall(ac) { const len = ac.sampleRate * 2.6, b = ac.createBuffer(2, len, ac.sampleRate);
  for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
  const c = ac.createConvolver(); c.buffer = b; return c; }
function rbTon(ac, ziel, { f, t, d, typ = "sine", v = .2, a = .01, r = null, filter = null }) {
  const o = ac.createOscillator(), g = ac.createGain(); o.type = typ; o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setTargetAtTime(0, t + (r === null ? a : Math.max(a, d - r)), r === null ? d / 4 : r / 3);
  let n = o; if (filter) { const fl = ac.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = filter; o.connect(fl); n = fl; }
  n.connect(g); g.connect(ziel); o.start(t); o.stop(t + d + 1.5);
}
function rbGlocke(ac, ziel, n, t, v = .12) { rbTon(ac, ziel, { f: rbHz(n), t, d: 1.6, v, a: .005 }); rbTon(ac, ziel, { f: rbHz(n) * 2.76, t, d: .6, v: v * .25, a: .003 }); rbTon(ac, ziel, { f: rbHz(n) * 5.4, t, d: .25, v: v * .1, a: .002 }); }
function rbMusik(ac, ausgang, plan, t0) {
  const dauer = plan.reduce((a, x) => a + x[1], 0), hall = rbHall(ac), hallG = ac.createGain(); hallG.gain.value = .45; hall.connect(hallG); hallG.connect(ausgang);
  const bus = ac.createGain(); bus.connect(ausgang); bus.connect(hall);
  bus.gain.setValueAtTime(0, t0); bus.gain.linearRampToValueAtTime(1, t0 + 1.2); bus.gain.setValueAtTime(1, t0 + dauer - 1.8); bus.gain.linearRampToValueAtTime(0, t0 + dauer - .05);
  /* Akkordfolge D – A – h – G (I–V–vi–IV), festlich-warm, ca. 72 bpm */
  const AK = [[62, 66, 69, 50], [61, 64, 69, 45], [62, 66, 71, 47], [62, 67, 71, 43]], lang = 2.2;
  for (let i = 0, t = 0; t < dauer - .5; i++, t += lang) {
    const [x, y, z, b] = AK[i % 4], ts = t0 + t, d = Math.min(lang + .6, dauer - t + .4);
    [x, y, z].forEach(n => { rbTon(ac, bus, { f: rbHz(n), t: ts, d, typ: "triangle", v: .045, a: .6, r: .9, filter: 1400 }); rbTon(ac, bus, { f: rbHz(n) * 1.003, t: ts, d, typ: "sawtooth", v: .012, a: .8, r: .9, filter: 900 }); });
    rbTon(ac, bus, { f: rbHz(b), t: ts, d, typ: "sine", v: .09, a: .3, r: .8 });
    const arp = [x + 12, y + 12, z + 12, y + 12]; arp.forEach((n, k) => { const tt = ts + k * (lang / 4); if (tt < t0 + dauer - .8) rbGlocke(ac, bus, n, tt, .05 + (k === 0 ? .02 : 0)); });
  }
  /* Effekte zu den Szenen */
  let s = 0;
  plan.forEach(([id, d], i) => { const ts = t0 + s;
    if (i) [74, 78, 81, 86, 90].forEach((n, k) => rbGlocke(ac, bus, n, ts + .05 + k * .045, .06)); /* Glanz-Klang */
    if (i) { const len = ac.sampleRate * .5, nb = ac.createBuffer(1, len, ac.sampleRate), dd = nb.getChannelData(0); for (let j = 0; j < len; j++) dd[j] = (Math.random() * 2 - 1) * (1 - j / len);
      const q = ac.createBufferSource(), hp = ac.createBiquadFilter(), g = ac.createGain(); q.buffer = nb; hp.type = "highpass"; hp.frequency.value = 6000; g.gain.value = .05; q.connect(hp); hp.connect(g); g.connect(bus); q.start(ts); }
    if (id === "zahlen" || id === "solo" || id === "duell") { const von = id === "zahlen" ? .3 : .2, bis = id === "zahlen" ? 2.1 : 1.6; /* Ticken beim Hochzählen, wird langsamer */
      for (let t = von, k = 0; t < bis; k++, t += .055 + k * .0016) rbTon(ac, bus, { f: 2600 + (k % 2) * 300, t: ts + t, d: .03, typ: "square", v: .018, a: .001, filter: 4000 }); }
    if (id === "gegner") [[62, 0], [66, .14], [69, .28], [74, .46]].forEach(([n, o]) => { /* Fanfare */
      rbTon(ac, bus, { f: rbHz(n), t: ts + .25 + o, d: o === .46 ? 1.4 : .5, typ: "sawtooth", v: .07, a: .02, r: .3, filter: 2200 }); rbTon(ac, bus, { f: rbHz(n - 12), t: ts + .25 + o, d: .5, typ: "triangle", v: .05, a: .02 }); });
    if (id === "outro") { const tt = ts + .55; [50, 57, 62, 66, 69, 74].forEach(n => rbTon(ac, bus, { f: rbHz(n), t: tt, d: 3.2, typ: "triangle", v: .06, a: .05, r: 2.2, filter: 1800 })); [74, 78, 81, 86].forEach((n, k) => rbGlocke(ac, bus, n, tt + k * .09, .08)); } /* Schlussakkord */
    s += d; });
}
/* 10.70: Video Bild für Bild über WebCodecs rechnen und mit mp4-muxer als normales MP4 schreiben (Gesamtlänge im Dateikopf).
   Die frühere Echtzeit-Aufnahme (MediaRecorder) lieferte ein fragmentiertes MP4 – WhatsApp auf Android las davon nur die ersten ~3 Sekunden. */
async function rbVideoCodec() {
  if (!window.VideoEncoder || !window.VideoFrame) return null;
  for (const codec of ["avc1.42001f", "avc1.4d0028", "avc1.640028"]) { try { const s = await VideoEncoder.isConfigSupported({ codec, width: 720, height: 1280, bitrate: 5e6, framerate: 30 }); if (s && s.supported) return codec; } catch (e) {} }
  return null;
}
async function rbAacOk() { if (!window.AudioEncoder || !window.AudioData || !window.OfflineAudioContext) return false; try { const s = await AudioEncoder.isConfigSupported({ codec: "mp4a.40.2", sampleRate: 48000, numberOfChannels: 2, bitrate: 128000 }); return !!(s && s.supported); } catch (e) { return false; } }
function rbMuxerLaden() { return window.Mp4Muxer ? Promise.resolve(true) : new Promise(res => { const s = document.createElement("script"); s.src = "mp4-muxer.js"; s.onload = () => res(!!window.Mp4Muxer); s.onerror = () => res(false); document.head.appendChild(s); }); }
async function rbVideoErzeugen(V, plan, dauer, R, cx, onProg, abgebrochen, vcodec, ton) {
  const FPS = 30, W = 720, H = 1280, N = Math.ceil(dauer * FPS);
  const muxer = new Mp4Muxer.Muxer({ target: new Mp4Muxer.ArrayBufferTarget(), video: { codec: "avc", width: W, height: H, frameRate: FPS },
    audio: ton ? { codec: "aac", numberOfChannels: 2, sampleRate: 48000 } : undefined, fastStart: "in-memory", firstTimestampBehavior: "offset" });
  let fehler = null;
  if (ton) {
    const oac = new OfflineAudioContext(2, Math.ceil(dauer * 48000), 48000), aus = oac.createGain(); aus.gain.value = 1.0; /* 10.157: lauter (ca. -15 LUFS), Begrenzer gegen Übersteuern */
    const lim = oac.createDynamicsCompressor(); lim.threshold.value = -7; lim.knee.value = 2; lim.ratio.value = 20; lim.attack.value = .002; lim.release.value = .15; aus.connect(lim); lim.connect(oac.destination);
    rbMusik(oac, aus, plan, .02); const buf = await oac.startRendering();
    const ae = new AudioEncoder({ output: (c, m) => muxer.addAudioChunk(c, m), error: e => { fehler = e; } });
    ae.configure({ codec: "mp4a.40.2", sampleRate: 48000, numberOfChannels: 2, bitrate: 128000 });
    const l = buf.getChannelData(0), r = buf.getChannelData(1), STEP = 4800;
    for (let i = 0; i < buf.length; i += STEP) { const n = Math.min(STEP, buf.length - i), d = new Float32Array(n * 2); d.set(l.subarray(i, i + n), 0); d.set(r.subarray(i, i + n), n);
      const ad = new AudioData({ format: "f32-planar", sampleRate: 48000, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(i / 48000 * 1e6), data: d }); ae.encode(ad); ad.close(); }
    await ae.flush(); ae.close();
  }
  const ve = new VideoEncoder({ output: (c, m) => muxer.addVideoChunk(c, m), error: e => { fehler = e; } });
  ve.configure({ codec: vcodec, width: W, height: H, bitrate: 5e6, framerate: FPS, avc: { format: "avc" } });
  for (let i = 0; i < N; i++) {
    if (abgebrochen() || fehler) break;
    rbFrame(cx, W, H, plan, Math.min(dauer - .01, i / FPS), V, R);
    const f = new VideoFrame(cx.canvas, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
    ve.encode(f, { keyFrame: i % 60 === 0 }); f.close();
    while (ve.encodeQueueSize > 6) await new Promise(res => setTimeout(res, 4));
    if (i % 3 === 0) { onProg(i / N); await new Promise(res => requestAnimationFrame(() => res())); }
  }
  await ve.flush(); ve.close();
  if (fehler) throw fehler; if (abgebrochen()) return null;
  muxer.finalize(); return new Blob([muxer.target.buffer], { type: "video/mp4" });
}
/* 10.75: fertiges Video für den Tag auf dem Gerät merken (IndexedDB; die Cache-Speicher räumt der Service Worker bei jedem Update ab) */
function rbIdb() { return new Promise((res, rej) => { try { const r = indexedDB.open("bq-rbvideo", 1); r.onupgradeneeded = () => r.result.createObjectStore("v"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }); }
async function rbVideoHolen(k) { try { const db = await rbIdb(); return await new Promise(res => { const q = db.transaction("v").objectStore("v").get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }); } catch (e) { return null; } }
async function rbVideoMerken(k, o) { try { const db = await rbIdb(); await new Promise(res => { const tx = db.transaction("v", "readwrite"), st = tx.objectStore("v"); st.clear(); st.put(o, k); tx.oncomplete = res; tx.onerror = res; tx.onabort = res; }); } catch (e) {} }
const rbVideoSchluessel = () => `${S.pid || "x"}|${today()}|${APP_VERSION}`; /* 10.125: Lieblings-Gegner immer drauf (kein Schalter), neue Version = neues Video */
async function rbVideoStart() {
  if (document.querySelector(".rbv-ov")) return;
  const V = rbVideoDaten(), plan = rbPlan(V), dauer = plan.reduce((a, x) => a + x[1], 0); V.vollIntro = true;
  const ov = document.createElement("div"); ov.className = "rbv-ov";
  ov.innerHTML = `<div class="rbv-box"><canvas class="rbv-cv" width="720" height="1280"></canvas><div class="rbv-bar"><i></i></div><p class="rbv-t">Dein Video wird erstellt …</p><div class="rbv-kn"><button class="btn" data-a="zu">Abbrechen</button></div></div>`;
  document.body.appendChild(ov);
  const cv = ov.querySelector("canvas"), cx = cv.getContext("2d"), bar = ov.querySelector(".rbv-bar i"), txt = ov.querySelector(".rbv-t"), kn = ov.querySelector(".rbv-kn");
  let ab = false, url = null; const zu = () => { ab = true; ov.remove(); if (url) URL.revokeObjectURL(url); };
  kn.querySelector('[data-a="zu"]').onclick = () => { SFX.tap(); zu(); };
  const knoepfe = (html, fn) => { kn.innerHTML = html + `<button class="btn" data-a="zu">Schließen</button>`; kn.querySelector('[data-a="zu"]').onclick = () => { SFX.tap(); zu(); }; fn(); };
  const fertig = (blob, ton, dauerS, alt) => {
    bar.style.width = "100%"; const datei = new File([blob], `mein-bibeljahr-${V.D.jahr}.mp4`, { type: "video/mp4" });
    rbVideoLetzt = { blob, groesse: blob.size, dauer: dauerS, ton, alt: !!alt };
    url = URL.createObjectURL(blob); const vid = document.createElement("video"); vid.className = "rbv-cv"; vid.src = url; vid.controls = true; vid.playsInline = true; vid.loop = true; cv.replaceWith(vid);
    txt.textContent = alt ? "Dein Video von heute ist schon fertig. Tippe aufs Video für die Vorschau." : `Dein Video ist fertig (${Math.round(dauerS)} Sekunden${ton ? ", mit Musik" : ""}). Tippe aufs Video für die Vorschau.`;
    knoepfe(`<button class="btn primary" data-a="teilen">${svg("share") || ""} Video teilen</button>`, () => { kn.querySelector('[data-a="teilen"]').onclick = async () => { SFX.tap(); try { vid.pause(); } catch (e) {} if (await rbTeilenDateien([datei], rbTeilText(V.D, V.du), V.D)) zu(); }; });
  };
  const schluessel = rbVideoSchluessel(), frueher = await rbVideoHolen(schluessel);
  if (ab) return;
  if (frueher && frueher.blob && frueher.blob.size > 1000) { fertig(frueher.blob, frueher.ton, frueher.dauer, true); return; } /* 10.75: heute schon erstellt → nicht nochmal */
  try { await document.fonts.ready; } catch (e) {}
  const R = await rbVideoRes(V); /* 10.132 */ vjC = new Map(); vjL = new Map(); vjFs.clear(); /* 10.157: Zwischenbilder neu */
  const vcodec = await rbVideoCodec(), muxOk = vcodec && await rbMuxerLaden(), ton = muxOk && await rbAacOk();
  rbFrame(cx, 720, 1280, plan, 1.6, V, R); if (ton) txt.textContent = "Musik wird erzeugt …"; /* sofort ein Bild statt schwarzer Fläche */
  if (muxOk) {
    let blob = null;
    try { blob = await rbVideoErzeugen(V, plan, dauer, R, cx, p => { bar.style.width = (p * 100).toFixed(1) + "%"; if (p > 0) txt.textContent = "Dein Video wird erstellt …"; }, () => ab, vcodec, ton); }
    catch (e) { console.warn("Video:", e); blob = null; }
    if (ab) return;
    if (blob) {
      rbVideoMerken(schluessel, { blob, ton, dauer, z: Date.now() });
      fertig(blob, ton, dauer, false);
      return;
    }
  }
  /* Ersatz: Bilderserie (Story-Bilder) */
  const dateien = []; let s = 0; txt.textContent = "Deine Bilderserie wird erstellt …";
  for (const [id, d] of plan) { if (ab) return; const c2 = document.createElement("canvas"); c2.width = 1080; c2.height = 1920; rbFrame(c2.getContext("2d"), 1080, 1920, plan, s + d - .5, V, R);
    rbFrame(cx, 720, 1280, plan, s + d - .5, V, R); const b = await new Promise(r => c2.toBlob(r, "image/png")); if (b) dateien.push(new File([b], `mein-bibeljahr-${V.D.jahr}-${dateien.length + 1}.png`, { type: "image/png" }));
    s += d; bar.style.width = (s / dauer * 100).toFixed(1) + "%"; await new Promise(r => setTimeout(r, 50)); }
  rbVideoLetzt = { serie: dateien.length };
  txt.textContent = `Dein Handy kann hier kein Video erzeugen – du teilst dein Jahr als Bilderserie (${dateien.length} Bilder). Im WhatsApp-Status laufen sie nacheinander ab.`;
  knoepfe(`<button class="btn primary" data-a="teilen">${svg("share") || ""} Bilder teilen</button>`, () => { kn.querySelector('[data-a="teilen"]').onclick = async () => { SFX.tap(); if (await rbTeilenDateien(dateien, rbTeilText(V.D, V.du), V.D)) zu(); }; });
}
let rbVideoLetzt = null;

/* ---------- 10.73: Verwalter-Ansicht „Bibeljahr-Link“ (Postkasten) – Öffnungen, neue Spieler, Einlader ---------- */
VIEWS.rblink = () => {
  const L = window.LB; if (!entwickler || !L || !L.ok || !L.linkStat) { go("home"); return; }
  screen.innerHTML = `${backBtn("postfach", "Postkasten")}<h1>Bibeljahr-Link</h1><p class="small muted" style="margin:0 0 8px">Wer den Jahresrückblick geteilt hat und wer darüber in die App kam. Neue Spieler zählen erst, wenn sie ein Profil anlegen.</p><div id="rlInhalt"><p class="small muted">Lade …</p></div>`;
  wireGo();
  Promise.all([L.linkStat(), L.alleSpieler().catch(() => [])]) /* 10.104: Namen reichen – Sammel-Rangliste statt aller vollen Profile */.then(([st, spieler]) => {
    if (current !== "rblink") return;
    const nameVon = pid => { const r = (spieler || []).find(x => x.id === pid); return r ? r.name : pid ? "(gelöscht)" : "–"; };
    const codeName = {}; (spieler || []).forEach(r => { if (r && r.id) codeName[rbCode(r.id)] = r.name; });
    const tag = 864e5, jetzt = Date.now(), auf = st.auf || [], her = (st.her || []).sort((a, b) => b.z - a.z);
    const n = (l, t) => l.filter(x => jetzt - x.z < t).length;
    const jeCode = {}; auf.forEach(a => { const k = a.c || "x"; (jeCode[k] = jeCode[k] || { auf: 0, neu: 0, her: 0 }).auf++; if (a.neu) jeCode[k].neu++; });
    her.forEach(h => { const k = h.c || "x"; (jeCode[k] = jeCode[k] || { auf: 0, neu: 0, her: 0 }).her++; });
    const zeilenCode = Object.entries(jeCode).sort((a, b) => b[1].her - a[1].her || b[1].auf - a[1].auf);
    const kachel = (z, t) => `<span><b>${pkt(z)}</b><i>${t}</i></span>`;
    $("rlInhalt").innerHTML = `<div class="rl-kacheln">${kachel(auf.length, "× geöffnet")}${kachel(auf.filter(a => a.neu).length, "davon ohne Profil")}${kachel(her.length, "neue Spieler")}${kachel(n(auf, tag), "geöffnet (24 Std.)")}${kachel(n(her, tag), "neu (24 Std.)")}${kachel(n(her, 7 * tag), "neu (7 Tage)")}</div>
      <div class="card"><h3 style="margin:0 0 6px">Neue Spieler über den Link</h3>${her.length ? her.map(h => `<div class="rl-z"><b>${esc(nameVon(h.pid))}</b><span class="small muted">${new Date(h.z).toLocaleDateString("de-DE")} · eingeladen von ${esc(h.von ? nameVon(h.von) : codeName[h.c] || "unbekannt")}</span></div>`).join("") : `<p class="small muted">Noch niemand.</p>`}</div>
      <div class="card" style="margin-top:10px"><h3 style="margin:0 0 6px">Je geteiltem Link</h3>${zeilenCode.length ? zeilenCode.map(([c, z]) => `<div class="rl-z"><b>${esc(c === "x" ? "ohne Profil geteilt" : codeName[c] || "Code " + c)}</b><span class="small muted">${z.auf}× geöffnet (${z.neu} ohne Profil) · ${z.her} neue Spieler</span></div>`).join("") : `<p class="small muted">Noch keine Öffnungen.</p>`}</div>`;
  }).catch(e => { if (current === "rblink") $("rlInhalt").innerHTML = `<p class="small muted">${e && e.code === "permission-denied" ? "Die neuen Firebase-Regeln (10.73) sind noch nicht veröffentlicht." : "Konnte nicht laden."}</p>`; });
};

/* Start: Banner und einmaliges Fenster */
/* 10.60: statt Banner ein Eintrag in der Info-Leiste der Kopfzeile; Antippen öffnet ein kleines Overlay. 10.63: eigene Funktion (Nachtrag beim ersten Start) */
function rbEv() {
  const jahr = rbJahr(); if (!jahr || !S.lbName || current !== "home") return 0;
  const m = smInit();
  const rest = dayNum(`${jahr}-12-31`) - edTag() + 1; /* 10.123, 10.179: ab 29.12. „noch 3 Tage“ als rote Bubble am Ring */
  if (typeof evSetzen === "function") evSetzen("rb", { ord: 0.5, farbe: "#b38cff", sym: SM_ALBUM_SVG, titel: "Bibeljahr", sub: rest > 0 && rest <= 3 ? `noch ${rest} ${rest === 1 ? "Tag" : "Tage"}` : String(jahr), neu: m.rb.p !== jahr && !(rest > 0 && rest <= 3), klick: () => { if (m.rb.p !== jahr) { m.rb.p = jahr; save(); } rbSeite = 0; go("rueckblick"); } }); /* 10.75: direkt in den Rückblick */
  return jahr;
}
/* ---------- 10.76: Start des Bibeljahrs (26.12. 0 Uhr) – einmalige Infografik beim ersten Öffnen, danach fliegt das Symbol in die Kopfzeile ---------- */
function rbAnkuendigen(jahr, versuch = 0) {
  setTimeout(() => {
    const m = smInit(); if (m.rb.f === jahr || current !== "home" || gesperrt) return;
    if (document.querySelector(".modal, .sm-ov, .sm-tour, .truhe-fx, .rbv-ov") || document.body.classList.contains("spiel-laeuft")) { if (versuch < 8) rbAnkuendigen(jahr, versuch + 1); return; }
    m.rb.f = jahr; save();
    const name = S.lbName ? esc(S.lbName) : "du";
    const md = modal(`<div class="rbi">
      <div class="rbi-buehne" aria-hidden="true"><span class="rbi-strahlen"></span><span class="rbi-funken"><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="rbi-emblem">${SM_ALBUM_SVG}</span></div>
      <small class="rbi-ober">Bis 31. Dezember</small>
      <h2 class="rbi-titel">Dein Bibeljahr<span>${jahr}</span></h2>
      <p class="rbi-text">Schön, dass du dabei warst, ${name}! Dein ganz persönlicher Rückblick ist fertig.</p>
      <div class="rbi-kacheln">
        <span style="--c:#7fc8ff"><b>${svg("star") || "★"}</b>Deine Zahlen</span>
        <span style="--c:#c49bff"><b>${svg("bolt") || "⚡"}</b>Solo &amp; Duelle</span>
        <span style="--c:#ff7fa8"><b>${svg("people") || "♥"}</b>Lieblings-Gegner</span>
        <span style="--c:#f2c14e"><b>${svg("share") || "↗"}</b>Als Video teilen</span>
      </div>
      <button class="btn primary" data-close="los">Rückblick ansehen</button><button class="btn ghost" data-close="">Später</button></div>`,
      w => { if (w === "los") { rbSeite = 0; go("rueckblick"); } else rbZumSymbol(); });
    md.dataset.frei = "1"; md.classList.add("rbi-modal");
    try { SFX.badge(); } catch (e) {}
  }, versuch ? 2000 : 1400);
}
/* Symbol fliegt aus der Bildmitte zum Bibeljahr-Eintrag in der Kopfzeile, der dann leuchtet und kurz „Hier startet dein Rückblick“ zeigt */
function rbZumSymbol() {
  const ziel = screen.querySelector('[data-ev="rb"] .ev-ring'); if (!ziel || current !== "home") return;
  const leuchten = () => { const e = ziel.closest(".ev-m"); if (!e) return; e.classList.add("rb-hier");
    const tip = document.createElement("div"); tip.className = "rb-hier-tipp"; tip.textContent = "Hier startet dein Rückblick"; document.body.appendChild(tip);
    const r = ziel.getBoundingClientRect(); tip.style.left = Math.max(8, Math.min(innerWidth - 8 - tip.offsetWidth, r.left + r.width / 2 - tip.offsetWidth / 2)) + "px"; tip.style.top = (r.bottom + 30 + scrollY) + "px";
    const fort = () => { tip.classList.add("weg"); e.classList.remove("rb-hier"); setTimeout(() => tip.remove(), 600); };
    const pruef = setInterval(() => { if (document.querySelector(".modal") || current !== "home") { clearInterval(pruef); fort(); } }, 200); /* kein Hinweis über anderen Fenstern */
    setTimeout(() => { clearInterval(pruef); fort(); }, 4200); };
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { leuchten(); return; }
  const r = ziel.getBoundingClientRect(), gr = 120, x0 = innerWidth / 2 - gr / 2, y0 = innerHeight / 2 - gr / 2;
  const f = document.createElement("div"); f.className = "rb-flug"; f.innerHTML = SM_ALBUM_SVG; f.style.left = x0 + "px"; f.style.top = y0 + "px"; document.body.appendChild(f);
  const dx = r.left + r.width / 2 - (x0 + gr / 2), dy = r.top + r.height / 2 - (y0 + gr / 2), sk = r.width / gr;
  const a = f.animate([{ transform: "translate(0,0) scale(1) rotate(0deg)", opacity: 1 }, { transform: `translate(${dx * .45}px,${dy * .2 - 60}px) scale(.8) rotate(-12deg)`, opacity: 1, offset: .45 },
    { transform: `translate(${dx}px,${dy}px) scale(${sk}) rotate(0deg)`, opacity: .9 }], { duration: 1100, easing: "cubic-bezier(.5,0,.3,1)" });
  a.onfinish = () => { f.remove(); try { SFX.tap(); } catch (e) {} leuchten(); };
}
(function rbStart() {
  const alt = VIEWS.home;
  VIEWS.home = function (a) {
    alt(a);
    smAnkuendigen(); if (typeof saAnkuendigen === "function") saAnkuendigen();
    const jahr = rbEv(); if (!jahr) return;
    const m = smInit();
    if (rbJahr() && m.rb.f !== jahr) rbAnkuendigen(jahr); else rbDankPruefen(rbJahr());
  };
  const altP = VIEWS.profil;
  if (altP) VIEWS.profil = function (a) { altP(a); const j = rbJahr(); if (!j) return; /* 10.3: Album steht im Profil-Reiter „Album“ */ const b = document.createElement("button"); b.className = "btn"; b.style.marginTop = "10px"; b.innerHTML = `${SM_ALBUM_SVG} ${j ? "Dein Bibeljahr " + j : "Sammelalbum"}`; b.onclick = () => { SFX.tap(); rbSeite = 0; go(j ? "rueckblick" : "album"); }; screen.appendChild(b); };
})();

/* ---------- 10.12: Preis „Biblionär der Woche“ – Gratiskrug zeigen und feierlich übergeben ---------- */
const bwPreisAn = () => typeof smFrei === "function" && smFrei();
/* klein: Marke im Biblionär-Reiter / auf dem Podest; gross: Kasten im Start-Fenster der Wochenrunde */
function bwPreisHtml(art) {
  if (!bwPreisAn()) return "";
  /* 10.16: Platz 1 Goldkrug, Platz 2 Silberkrug, Platz 3 Bronzekrug */
  if (art === "marke") return `<span class="bw-marke" title="Preise: Platz 1 Goldkrug, Platz 2 Silberkrug, Platz 3 Bronzekrug"><span class="bw-drei">${smKrugIc("silber")}${smKrugIc("gold")}${smKrugIc("bronze")}</span><small>Preise</small></span>`;
  /* 10.85: einheitliche Preis-Plakette (Metall-Medaillon mit Krug, Gold/Silber/Bronze) für alle drei Plätze */
  const plak = (st, lang) => { const t = { gold: "Goldkrug", silber: "Silberkrug", bronze: "Bronzekrug" }[st];
    return `<span class="bw-plak p-${st}${lang ? "" : " kurz"}" title="Preis: ${t}"><span class="bw-plak-m">${smKrugIc(st)}</span>${lang ? `<span class="bw-plak-t"><small>Preis</small>${t}</span>` : ""}</span>`; };
  if (art === "band") return plak("gold", true);
  if (art === "klein2" || art === "klein3") return plak(art === "klein2" ? "silber" : "bronze", false);
  if (art === "raster2" || art === "raster3") return plak(art === "raster2" ? "silber" : "bronze", true);
  const k = (st, pl, t) => `<div class="bw-pk p${pl}"><div class="bw-preis-krug">${smKrugGross(st)}${pl === 1 ? `<i class="bw-st s1"></i><i class="bw-st s2"></i><i class="bw-st s3"></i>` : ""}</div><span class="bw-pl">${pl}</span><b>${t}</b></div>`;
  return `<div class="bw-preis drei"><span class="bw-preis-kopf">Preise der Woche</span><div class="bw-podest">${k("silber", 2, "Silberkrug")}${k("gold", 1, "Goldkrug")}${k("bronze", 3, "Bronzekrug")}</div>
    <small>Gold: 1 Goldkarte sicher · Silber: 1 Silberkarte sicher · je ${SM_KRUG_KARTEN} Karten</small></div>`;
}
/* Übergabe: Vollbild mit Strahlen, Krone, einfliegendem Krug und Band „Dein Preis“. vorschau = Testlabor (kein Preis) */
function bibPreisUebergabe(vw, punkte, vorschau, versuch, platz) {
  platz = [1, 2, 3].includes(+platz) ? +platz : 1;
  if (document.querySelector(".bwp") && (versuch | 0) >= 40) return;
  if ((document.querySelector(".modal") || document.querySelector(".sm-ov") || document.querySelector(".rv-ov") || document.querySelector(".bwp")) && (versuch | 0) < 40) { /* 10.108: zweite Übergabe wartet, bis die erste zu ist */ setTimeout(() => bibPreisUebergabe(vw, punkte, vorschau, (versuch | 0) + 1, platz), 1500); return; }
  const rm = smRm(), kw = String(vw || weekKey()).split("-W")[1], ov = document.createElement("div");
  const ed = typeof edAusKurz === "function" ? edAusKurz(vw) : null; /* 10.108: Runde einer Sonderedition (z. B. w2026-1 = 1. Advent) */
  const kopf = ed ? `${EDITIONEN[ed.id].adj}-Biblionär der Woche` : "Biblionär der Woche", wann = ed ? `in der Runde „${edRundeName(ed.id, ed.r)}“` : `in der ${esc(kw)}. KW`;
  const st = ["gold", "silber", "bronze"][platz - 1], typ = ["ggold", "geschenk", "gbronze"][platz - 1], name = { gold: "Goldkrug", silber: "Silberkrug", bronze: "Bronzekrug" }[st];
  const vorteil = { gold: "1 Goldkarte sicher, doppelte Gold-Chance", silber: "1 Silberkarte sicher, doppelte Silber-Chance", bronze: "zusätzlich zu deinen Krügen am Tag" }[st];
  const kannAuf = !vorschau && smGeschenkBereit() && smGeschenkArten()[typ] > 0;
  ov.className = "bwp p" + platz + (rm ? " ruhig" : ""); ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", `${kopf} – Platz ${platz} – dein Preis`);
  ov.innerHTML = `<div class="bwp-strahlen"></div><div class="bwp-in">
    <div class="bwp-krone">${platz === 1 ? svg("crown") : `<span class="bwp-med">${platz}</span>`}</div>
    <div class="bwp-t">${esc(kopf)}</div>
    <div class="bwp-sub">Platz ${platz} ${esc(wann)}${punkte ? ` · ${pkt(punkte)} Punkte` : ""}</div>
    <div class="bwp-buehne"><div class="bwp-halo"></div><div class="bwp-krug">${smKrugGross(st)}</div>
      ${[1, 2, 3, 4, 5, 6].map(i => `<i class="bw-st s${i}"></i>`).join("")}<div class="bwp-band"><span>Dein Preis</span></div></div>
    <div class="bwp-tx"><b>Ein ${name} für dich!</b><span>${SM_KRUG_KARTEN} Karten für dein Sammelalbum – ${vorteil}. Herzlichen Glückwunsch – die ganze Gemeinde sieht dich auf dem Podest.</span></div>
    <div class="bwp-kn">${kannAuf ? `<button class="btn primary" data-bwp="auf">${smKrugIc(st)} Krug jetzt öffnen</button>` : ""}<button class="btn ${kannAuf ? "ghost" : "primary"}" data-bwp="zu">${kannAuf ? "Später öffnen" : vorschau ? "Schließen (Vorschau)" : "Danke!"}</button></div>
  </div>`;
  document.body.appendChild(ov);
  try { SFX.badge(); } catch (e) {}
  setTimeout(() => { try { SFX.win(); if (!rm) rain(platz === 1 ? 120 : 80); } catch (e) {} }, rm ? 0 : 1250);
  const zu = was => { ov.classList.add("weg"); setTimeout(() => ov.remove(), 350);
    if (was === "auf") { const o = smKrugKaufen(typ); if (o) setTimeout(() => smKrugBuehne(o, false), 380); }
    else if (!vorschau) setTimeout(() => { try { toast(`${smKrugIc(st)}<div><b>Dein ${name} wartet</b><div class="small muted">Öffne ihn im Sammelalbum</div></div>`); } catch (e) {} }, 400); };
  ov.querySelectorAll("[data-bwp]").forEach(b => b.onclick = () => { SFX.tap(); zu(b.dataset.bwp); });
}
