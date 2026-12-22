/* Test-Rangliste: ersetzt leaderboard.js während der Prüfungen. Keine Verbindung zu Firebase, nur erfundene Spieler. */
const NAMEN = ["Testerin Hannah", "Joel", "Maximilian-Alexander", "Ruth", "Silas", "Debora", "Timotheus", "Lydia", "Jona", "Priscilla", "Noah", "Mirjam", "Elias", "Tabea"];
const wk = weekKey(), tag = dayNum(today());
/* ?boese=1: Namen und Texte mit HTML-Code – darf nirgends ausgeführt werden */
const BOESE = new URLSearchParams(location.search).get("boese") ? `<img src=x onerror="window.__xss=1">"'><b>x` : "";
const boes = (s, n = 200) => (BOESE ? (BOESE + s).slice(0, n) : s);
const zeilen = NAMEN.map((n, i) => ({ id: "test-" + i, name: boes(n, 90), xp: 52000 - i * 3100, level: 40 - i * 2, bestChain: 65 - i * 4, chainAT: 38 - i, chainNT: 26 - i, chainRueck: 20 - i, stars: 24 - i, badges: 30 - i,
  badgeIds: ["erste"], streak: 20 - i, bestStreak: 30 - i, blitz: 60 - i * 2, combo: 40 - i, week: wk, weekXp: 3000 - i * 190, avatar: boes(i % 3 ? "initial" : "leaf"), frame: boes("none"), title: boes("none"), armor: i % 7, atP: 50, ntP: 40, sg: i % 8, bew: i % 4,
  duS: 12 - i % 9, duG: 20, bib: [1000000, 64000, 16000][i % 3], gl: 20 - i, ab: `${20 - i}.${20}.${20}`, aw: 30, awk: wk, awb: boes("5.10.15"), rs: boes("12"), g: BOESE && i % 2 ? BOESE : "fbg", tl: [tag, tag - 1, tag - 3], u: Date.now() }));
const jetzt = () => Date.now();
const duell = (i, o) => Object.assign({ id: "du" + i, v: 1, art: "blitz", k: "all", modus: "1v1", seed: 100 + i, status: "offen", erstellt: jetzt() - i * 36e5, ablauf: jetzt() + 2 * 864e5 }, o);
const paar = (von, an, vonErg, anErg) => ({ von, an, teil: [von, an], vonName: von === S.pid ? S.lbName : zeilen[1].name, anName: an === S.pid ? S.lbName : zeilen[1].name, namen: { [von]: zeilen[1].name, [an]: "Prüfer" }, vonErg, anErg, ergebnisse: { [von]: vonErg, ...(anErg ? { [an]: anErg } : {}) } });
const duelle = () => { const ich = S.pid, e = { p: 900, r: 9, n: 12 }, f = { p: 700, r: 7, n: 12 };
  return [duell(1, paar("test-1", ich, e)), duell(2, { art: "quiz", k: "leiter", ...paar("test-1", ich, { p: 16000, r: 10, n: 11 }) }), duell(3, paar(ich, "test-1", e)), duell(4, { status: "fertig", fertig: jetzt() - 36e5, am: "test-1", ...paar(ich, "test-1", e, f) })]; };
const aufrufe = window.__LB_AUFRUFE = [];
const def = {
  ok: true, configured: true, uid: "geraet-test", sammel: true,
  signIn: async () => "geraet-test", alleSpieler: async () => zeilen, alleSpielerVoll: async () => zeilen, gegnerListe: async () => zeilen,
  holeSpieler: async id => zeilen.find(z => z.id === id) || null, findeName: async () => [], nameTaken: async () => false,
  watch: (k, w, cb) => { const t = setTimeout(() => cb(zeilen.map(z => ({ ...z, bwK: w, bwP: z.bib, p: z.bib }))), 60); return () => clearTimeout(t); },
  meineDuelle: async () => duelle(), duelleSeit: async () => duelle(), duelleBeobachten: (pid, seit, cb) => { const t = setTimeout(() => cb(duelle()), 80); return () => clearTimeout(t); },
  duellAnlegen: async () => "neu", nachrichtenListe: async () => [{ id: "n1", art: "patch", titel: boes("Neue Version", 60), text: boes("Das ist neu."), zeit: jetzt() - 864e5 }],
  feedbackListe: async () => [{ id: "f1", art: "idee", text: boes("Eine Idee"), name: boes("Ruth", 60), pid: "test-3", zeit: jetzt() - 1e6, geraet: "Test", ver: "1" }],
  dialogHolen: async () => [{ id: "d1", pid: S.pid, von: "dev", name: "x", text: boes("Hallo!"), zeit: jetzt() - 5e5 }], dialogAlle: async () => [{ id: "d1", pid: "test-3", von: "spieler", name: boes("Ruth", 60), text: boes("Frage"), zeit: jetzt() - 5e5 }],
  gemListe: async () => [{ id: "fbg", name: boes("Freie Baptisten Eichstätt", 60), ord: 1 }], mitgliedListe: async () => [], antragListe: async () => [{ id: "test-2", pid: "test-2", name: boes("Silas", 60), g: "fbg", zeit: jetzt(), status: "offen" }],
  gemProtokoll: async () => [], xpListe: async () => [], xpProtokoll: async () => [], xpProtokollNeu: async () => [], albumListe: async () => ({}), betaHolen: async () => [], leseZaehler: () => ({}), invitees: async () => [],
  szListe: async () => [], szFragenAlle: async () => [], bibWoche: async () => [], truheBuchen: async () => "ok", linkStat: async () => [], schmuckListe: async () => [], bethListe: async () => [], eigenMerken: () => {}, zsLeeren: () => {}
};
window.LB = new Proxy(def, { get: (t, k) => (k in t ? (typeof t[k] === "function" ? (...a) => { aufrufe.push(k); return t[k](...a); } : t[k]) : typeof k === "string" && /^[a-z]/.test(k) && !/^(error|sammelAlt|albumAlt|duIndexFehlt|then)$/.test(k) ? async () => { aufrufe.push(k); return null; } : undefined), set: (t, k, v) => { t[k] = v; return true; } });
dispatchEvent(new Event("lb-ready"));
