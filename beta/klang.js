/* Klang (10.144): alle Töne der App, live erzeugt – keine Dateien, keine Lizenzen, offline.
   Weg jedes Tons: Instrument → Summe (dazu etwas Hall) → Begrenzer → Lautsprecher. So übersteuert nichts, auch wenn viel gleichzeitig klingt.
   Alles steht in C-Dur, damit nie zwei Töne gegeneinander reiben. Richtige Antworten spielen Ton für Ton die erste Zeile von
   „Lobe den Herren“ (Melodie von 1665, gemeinfrei); nach einem Fehler beginnt sie von vorn.
   Neue Töne: in SFX ergänzen, nur Instrumente aus K benutzen. Geprüft wird mit pruefung/erlebnis.mjs. */
const KLANG = (() => {
  let ctx = null, netz = null, ruhe = 0, letzter = 0, fremd = null;
  const noten = []; /* Protokoll für die Prüfung: nur, wenn KLANG.pruefen gesetzt ist */
  function aufbauen(a) {
    const summe = a.createGain(), hall = a.createConvolver(), hallAn = a.createGain(), grenze = a.createDynamicsCompressor();
    grenze.threshold.value = -14; grenze.knee.value = 10; grenze.ratio.value = 8; grenze.attack.value = .003; grenze.release.value = .16;
    summe.gain.value = .8; hallAn.gain.value = 1;
    /* kleiner, warmer Raum: 0,9 s Nachhall, nach hinten dumpfer */
    const n = Math.floor(a.sampleRate * .9), b = a.createBuffer(2, n, a.sampleRate);
    for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let l = 0; for (let i = 0; i < n; i++) { const t = i / n; l += ((Math.random() * 2 - 1) - l) * (.6 - .45 * t); d[i] = l * Math.pow(1 - t, 2.6); } }
    hall.buffer = b; hallAn.connect(hall); hall.connect(summe); summe.connect(grenze); grenze.connect(a.destination);
    return { a, summe, hall: hallAn };
  }
  /* AudioContext für die App: null, wenn der Ton aus ist */
  function kontext() {
    if (fremd) return fremd.a;
    if (typeof S !== "undefined" && S.mute) return null;
    try {
      if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: "interactive" }); netz = aufbauen(ctx); }
      if (ctx.state !== "running") ctx.resume().catch(() => {});
      clearTimeout(ruhe); ruhe = setTimeout(schlafen, 25000); /* ein laufender Kontext kostet Akku, auch wenn nichts klingt */
      return ctx;
    } catch (e) { return null; }
  }
  function schlafen() { try { if (ctx && ctx.state === "running") ctx.suspend(); } catch (e) {} }
  const N = () => fremd || netz;
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") schlafen(); });

  /* Ein Ton mit weichem Anfang und Ende (nie ein Knacken). o: {art, an = Anschwellen, hall, zu = Zielhöhe, tief = Tiefpass} */
  function ton(f, t0, dauer, vol, o = {}) {
    const a = kontext(); if (!a) return; const n = N(), t = a.currentTime + .004 + Math.max(0, t0), an = Math.min(o.an || .008, dauer / 2);
    const q = a.createOscillator(), g = a.createGain(); q.type = o.art || "sine"; q.frequency.setValueAtTime(f, t); if (o.zu) q.frequency.exponentialRampToValueAtTime(o.zu, t + dauer);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(.0002, vol), t + an); g.gain.exponentialRampToValueAtTime(.0001, t + dauer); g.gain.linearRampToValueAtTime(0, t + dauer + .01);
    let raus = q;
    if (o.tief) { const l = a.createBiquadFilter(); l.type = "lowpass"; l.Q.value = .4; l.frequency.setValueAtTime(o.tief, t); l.frequency.exponentialRampToValueAtTime(Math.max(200, f * 1.1), t + dauer); q.connect(l); raus = l; }
    raus.connect(g); g.connect(n.summe); if (o.hall) { const h = a.createGain(); h.gain.value = o.hall; g.connect(h); h.connect(n.hall); }
    q.start(t); q.stop(t + dauer + .03); letzter = performance.now();
    if (KLANG.pruefen) noten.push({ f, zu: o.zu || 0, t: t0, vol, grund: !o.oben });
  }
  let rausch = null;
  function hauch(t0, dauer, von, bis, vol, o = {}) {
    const a = kontext(); if (!a) return; const n = N(), t = a.currentTime + .004 + t0;
    if (!rausch || rausch.sampleRate !== a.sampleRate) { rausch = a.createBuffer(1, a.sampleRate, a.sampleRate); const d = rausch.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const q = a.createBufferSource(), l = a.createBiquadFilter(), g = a.createGain(); q.buffer = rausch; q.loop = true; l.type = "bandpass"; l.Q.value = o.q || .9; l.frequency.setValueAtTime(von, t); l.frequency.exponentialRampToValueAtTime(bis, t + dauer);
    const an = o.an || dauer * .45; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + an); g.gain.exponentialRampToValueAtTime(.0001, t + dauer); g.gain.linearRampToValueAtTime(0, t + dauer + .01);
    q.connect(l); l.connect(g); g.connect(n.summe); q.start(t); q.stop(t + dauer + .03); letzter = performance.now();
  }
  /* Instrumente */
  const K = {
    ton, hauch,
    glocke(f, t, v = .12, d = .9, h = .3) { ton(f, t, d, v, { an: .004, hall: h }); ton(f * 2, t, d * .6, v * .3, { an: .004, oben: 1 }); ton(f * 3, t, d * .35, v * .13, { an: .003, oben: 1 }); ton(f * 5.4, t, .07, v * .07, { an: .002, oben: 1 }); },
    harfe(f, t, v = .14, d = .55, h = .25) { ton(f, t, d, v, { art: "triangle", an: .004, tief: Math.min(9000, f * 6), hall: h }); ton(f * 2, t, d * .4, v * .16, { an: .003, oben: 1 }); },
    holz(f, t, v = .14, d = .16) { ton(f, t, d, v, { an: .003 }); ton(f * 4, t, .035, v * .22, { an: .002, oben: 1 }); },
    flaeche(fs, t, d, v = .035) { fs.forEach(f => { ton(f, t, d, v, { art: "triangle", an: d * .3, tief: f * 4, hall: .4 }); }); },
    pauke(f, t, v = .3) { ton(f, t, .42, v, { an: .004, zu: f * .6, oben: 1 }); hauch(t, .05, 1200, 500, v * .12, { an: .004 }); },
    funkeln(t, n = 6, v = .025, abstand = .055) { const r = [2093, 2637, 3136, 2349, 3520, 2637, 4186, 3136]; for (let i = 0; i < n; i++) ton(r[i % r.length], t + i * abstand, .22, v, { an: .003, hall: .5 }); }
  };
  return Object.assign(K, {
    kontext, noten,
    /* Hat seit „ab“ (performance.now) etwas geklungen? */
    seit: ab => letzter >= ab,
    zustand: () => (ctx ? ctx.state : "aus"),
    /* Prüfung: Töne in einen eigenen (Offline-)Kontext spielen */
    in(a, fn) { const alt = fremd, r = rausch; fremd = aufbauen(a); rausch = null; try { fn(); } finally { fremd = alt; rausch = r; } }
  });
})();
const ac = () => KLANG.kontext();
/* Freier Ton für Bühnen (Truhe, Krug …). Früher „tone“ direkt an den Lautsprecher – jetzt über Summe und Begrenzer, harte Wellenformen klingen weicher */
function tone(f, t0, dur, type, vol, slide) { KLANG.ton(f, t0, dur, vol || .18, { art: type === "sine" ? "sine" : "triangle", an: .012, zu: slide, hall: .15, oben: 1 }); }

/* „Lobe den Herren, den mächtigen König der Ehren“ – 14 Silben, 14 Töne */
const LOB = [523.25, 523.25, 783.99, 659.26, 587.33, 523.25, 493.88, 440, 392, 440, 493.88, 523.25, 587.33, 523.25];
/* zweite Stimme beim Wiederholen (Terzen und Sexten darunter) */
const LOB2 = [329.63, 329.63, 493.88, 392, 349.23, 329.63, 293.66, 261.63, 246.94, 261.63, 293.66, 329.63, 349.23, 329.63];
const SFX = {
  /* c = wievielte richtige Antwort in Folge (1, 2, 3 …) */
  right(c = 1) {
    const n = Math.max(1, Math.round(c)) - 1, i = n % LOB.length, runde = Math.floor(n / LOB.length);
    KLANG.glocke(LOB[i], 0, .17, .55, .25); KLANG.harfe(LOB[i], 0, .07, .3, 0);
    if (runde) KLANG.harfe(LOB2[i], .012, .08, .45, .2);
    if (n >= 4) KLANG.ton(LOB[i] * 4, .05, .16, Math.min(.03, .008 + n * .0012), { an: .004, hall: .5 }); /* je länger die Serie, desto mehr Glanz */
  },
  wrong() { KLANG.holz(261.63, 0, .11, .16); KLANG.holz(196, .11, .12, .24); KLANG.ton(392, 0, .16, .02, { art: "triangle", tief: 900 }); },
  tap() { KLANG.holz(783.99, 0, .06, .06); },
  tab(i = 0) { KLANG.holz([523.25, 587.33, 659.26, 783.99, 880, 1046.5][i] || 659.26, 0, .085, .12); },
  zurueck() { KLANG.holz(659.26, 0, .06, .07); KLANG.holz(523.25, .055, .06, .09); },
  auf() { KLANG.hauch(0, .22, 500, 2600, .035); KLANG.ton(1046.5, .08, .22, .03, { hall: .4 }); },
  coin() { KLANG.glocke(1318.5, 0, .08, .16, .1); KLANG.glocke(1760, .07, .1, .4, .25); },
  /* Belohnung landet oben in der Leiste, k = 0, 1, 2 … */
  landen(k = 0) { KLANG.glocke([1046.5, 1174.7, 1318.5, 1568, 1760][k % 5], 0, .06, .22, .2); },
  zaehl(k = 0) { KLANG.holz([392, 440, 523.25, 587.33, 659.26, 783.99, 880, 1046.5][Math.min(7, k)], 0, .07, .07); },
  win() { [523.25, 659.26, 783.99, 1046.5].forEach((f, i) => KLANG.harfe(f, i * .085, .15, .6)); KLANG.flaeche([261.63, 329.63, 392], .3, 1.1); KLANG.glocke(1568, .36, .09, 1); },
  rekord() { KLANG.pauke(130.81, 0, .28); [392, 523.25, 659.26, 783.99].forEach((f, i) => KLANG.harfe(f, i * .07, .14, .5)); KLANG.flaeche([349.23, 440, 523.25], .3, .55, .045); KLANG.pauke(130.81, .72, .3); KLANG.flaeche([261.63, 392, 523.25, 659.26], .72, 1.3, .045); [1046.5, 1318.5, 1568].forEach((f, i) => KLANG.glocke(f, .72 + i * .06, .1, 1.1)); KLANG.funkeln(.95, 8); },
  level() { KLANG.pauke(98, 0, .24); [392, 493.88, 587.33, 783.99].forEach((f, i) => KLANG.harfe(f, i * .075, .13, .5)); KLANG.flaeche([293.66, 392, 493.88], .02, .75, .045); KLANG.hauch(.2, .5, 500, 4200, .03, { an: .42 });
    KLANG.pauke(130.81, .68, .26); KLANG.flaeche([261.63, 329.63, 392, 523.25], .68, 1.7, .05); [1046.5, 1318.5, 1568, 2093].forEach((f, i) => KLANG.glocke(f, .68 + i * .075, .11, 1.3)); KLANG.funkeln(1.05, 10); },
  badge() { [783.99, 1046.5, 1318.5].forEach((f, i) => KLANG.glocke(f, i * .09, .11, .8)); KLANG.funkeln(.3, 4, .018); },
  /* Sterne einer Lektion: 0, 1, 2 */
  stern(i = 0) { KLANG.glocke([1046.5, 1318.5, 1568][i] || 1568, 0, .13, .8); KLANG.funkeln(.05, 2 + i, .018); },
  /* Meilenstein einer Serie: 5, 10, 15, 20 … */
  serie(n = 5) { const h = n >= 20 ? 2 : n >= 10 ? 1 : 0; [523.25, 659.26, 783.99, 1046.5, 1318.5, 1568].slice(h, h + 4).forEach((f, i) => KLANG.harfe(f, .1 + i * .05, .11, .4)); KLANG.funkeln(.32, 4 + h * 2, .02); },
  /* „LOS!“ nach dem Countdown */
  start() { KLANG.hauch(0, .28, 700, 3800, .045, { an: .1 }); KLANG.pauke(130.81, 0, .3); [523.25, 783.99, 1046.5].forEach(f => KLANG.glocke(f, .02, .1, .6)); },
  /* Countdown 3, 2, 1: tiefer Schlag und steigender Ton */
  zaehler(n = 3) { KLANG.pauke(98, 0, .2); KLANG.glocke({ 3: 392, 2: 440, 1: 493.88 }[n] || 392, 0, .12, .5); },
  tick() { KLANG.holz(1046.5, 0, .055, .05); },
  /* letzte Sekunden: wird mit jeder Sekunde etwas dringlicher */
  eng(rest = 5) { KLANG.holz(rest <= 3 ? 880 : 659.26, 0, .13, .09); KLANG.pauke(98, 0, rest <= 3 ? .2 : .11); },
  /* Antwort eingeloggt (Biblionär): Spannung bis zur Auflösung */
  wahl(d = 1) { KLANG.holz(392, 0, .1, .1); KLANG.flaeche([146.83, 220, 293.66], .05, d + .25, .05); },
  beat(n) { KLANG.pauke(n % 2 ? 98 : 82.41, 0, .1); },
  siegel() { KLANG.pauke(110, 0, .26); KLANG.hauch(.01, .06, 2600, 900, .05, { an: .004 }); KLANG.holz(196, .06, .1, .12); },
  /* 10.82 Wappen-Duell */
  prall() { KLANG.pauke(98, 0, .42); KLANG.hauch(0, .16, 3200, 600, .08, { an: .004 }); KLANG.glocke(392, .01, .07, .5); },
  knapp() { KLANG.harfe(440, .05, .13, .45); KLANG.harfe(392, .28, .13, .5); KLANG.harfe(329.63, .52, .13, .9); KLANG.flaeche([164.81, 220], .5, 1, .04); },
  remis() { KLANG.harfe(523.25, .05, .14, .4); KLANG.harfe(523.25, .32, .14, .7); KLANG.glocke(783.99, .32, .07, .9); KLANG.flaeche([261.63, 392], .32, 1); }
};
