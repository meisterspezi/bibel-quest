// Gemeinde-Rangliste für Bibelbuch-Quest (Firebase: anonyme Anmeldung + Firestore).
// Stellt window.LB bereit und meldet sich mit dem Ereignis "lb-ready".
// Die Test-Rangliste (dev/leaderboard-mock.js) hat dieselbe Schnittstelle.
const CFG = window.FIREBASE_CONFIG || {};
const configured = !!(CFG.apiKey && CFG.projectId && !String(CFG.apiKey).includes("HIER"));

const LB = { configured, ok: false, uid: null, error: "" };
window.LB = LB;

if (!configured) {
  LB.error = "nicht eingerichtet";
  dispatchEvent(new Event("lb-ready"));
} else {
  try {
    const V = "10.12.2";
    const { initializeApp, deleteApp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
    const { getAuth, initializeAuth, signInAnonymously, browserLocalPersistence, browserSessionPersistence, indexedDBLocalPersistence } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
    const fs0 = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
    // 10.84 Lese-Zähler: zählt nur auf diesem Gerät mit (localStorage, 7 Tage), wie viele Dokumente welche Sammlung gelesen/geschrieben hat.
    //       Kostet selbst keinen Datenbank-Zugriff und wird nirgends hingeschickt. Ansicht für den Verwalter: Postkasten → Lese-Zähler.
    //       Nicht zählbar: Lesezugriffe der Sicherheitsregeln (get/exists beim Schreiben) – meist +1 je Schreibzugriff.
    const LZ_KEY = "bq-lesez"; let lz = null, lzT = 0;
    const lzTag = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
    const lzLaden = () => { if (!lz) try { lz = JSON.parse(localStorage.getItem(LZ_KEY) || "{}") || {}; } catch (e) { lz = {}; } return lz; };
    const lzSpeichern = () => { lzT = 0; try { const o = {}; Object.keys(lzLaden()).sort().slice(-7).forEach(k => (o[k] = lz[k])); lz = o; localStorage.setItem(LZ_KEY, JSON.stringify(o)); } catch (e) {} };
    const lzPlus = (art, name, n) => { try { const t = lzTag(), z = lzLaden(), tg = (z[t] = z[t] || {}), k = art + ":" + name; tg[k] = (tg[k] || 0) + n; if (!lzT) lzT = setTimeout(lzSpeichern, 3000); } catch (e) {} };
    const lzName = x => { try { let p = x && x.path; if (!p && x && x._query && x._query.path) p = x._query.path.canonicalString ? x._query.path.canonicalString() : (x._query.path.segments || []).join("/");
      const t = String(p || "?").split("/").filter(Boolean); return t[0] === "einstellungen" || t[0] === "rangliste" || t[0] === "albumliste" ? t.slice(0, 2).join("/") : (t[0] || "?"); } catch (e) { return "?"; } };
    const lzSchreiben = (f, nm) => async (r, ...a) => { const e = await f(r, ...a); lzPlus("S", nm || lzName(r), 1); return e; };
    const fs = Object.assign({}, fs0, {
      getDocs: async q => { const s = await fs0.getDocs(q); lzPlus("L", lzName(q), Math.max(1, s.size)); return s; },
      getDoc: async r => { const s = await fs0.getDoc(r); lzPlus("L", lzName(r), 1); return s; },
      getCountFromServer: async q => { const s = await fs0.getCountFromServer(q); lzPlus("L", lzName(q) + " (Anzahl)", 1); return s; },
      onSnapshot: (q, ...rest) => {
        const nm = "live " + lzName(q); let erst = true; const i = rest.findIndex(x => typeof x === "function");
        if (i >= 0) { const f = rest[i]; rest[i] = snap => { try { if (!snap.metadata.hasPendingWrites && !snap.metadata.fromCache) {
          const n = erst ? Math.max(1, snap.size) : snap.docChanges().filter(c => c.type !== "removed").length; erst = false; if (n) lzPlus("L", nm, n); } } catch (e) {} return f(snap); }; }
        return fs0.onSnapshot(q, ...rest);
      },
      setDoc: lzSchreiben(fs0.setDoc), updateDoc: lzSchreiben(fs0.updateDoc), addDoc: lzSchreiben(fs0.addDoc), deleteDoc: lzSchreiben(fs0.deleteDoc),
      writeBatch: d => { const b = fs0.writeBatch(d), c = b.commit.bind(b); b.commit = async () => { const r = await c(); lzPlus("S", "Paket", 1); return r; }; return b; }
    });
    LB.leseZaehler = () => { if (lzT) { clearTimeout(lzT); lzSpeichern(); } return JSON.parse(JSON.stringify(lzLaden())); };
    LB.leseZaehlerLeeren = () => { lz = {}; try { localStorage.removeItem(LZ_KEY); } catch (e) {} };
    const app = initializeApp(CFG);
    /* 10.266: Die Anmeldung (Gerätekennung) liegt jetzt im selben Speicher wie der Spielstand (localStorage). Bisher lag sie getrennt in der IndexedDB.
       Ging nur diese verloren, bekam das Gerät eine neue Kennung („Gerät automatisch neu verbunden“) und verlor die Freigabe für Pastor Willi.
       Bestehende Anmeldungen zieht Firebase beim ersten Start von selbst um. LB.kennGrund sagt dem Verwalter, warum eine Kennung neu ist. */
    const KENN_KEY = "bq-kennung", kennLies = k => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } };
    const kennAlt = kennLies(KENN_KEY), KENN_ANM = `firebase:authUser:${CFG.apiKey}:`, KENN_SICHER = "bq-anmeldung";
    /* 10.297: Firebase verwirft beim Start die gespeicherte Anmeldung bei JEDER Absage des Servers, auch bei einem abgelaufenen Ausweis wegen falsch gehender Uhr
       oder einer kurzen Störung. Darum vorher merken und mit dem Dauerschlüssel (refreshToken) erneuern. Eine neue Kennung gibt es nur noch, wenn der Server
       die alte ausdrücklich nicht mehr kennt. Ist der Server gerade nicht erreichbar, bleibt die Anmeldung unter KENN_SICHER liegen und wird später erneuert. */
    /* 10.298: Ist der Speicher voll (Maria Eggert, 1.1.2027, im Test nachgestellt), ließ sich die Anmeldung nicht sichern: jeder Start brachte eine neue Kennung.
       Darum vorher Platz prüfen, notfalls Zwischenspeicher freigeben (lädt die App neu) und sonst die IndexedDB nehmen. Dazu liegt immer eine zweite Kopie
       der Anmeldung in einer eigenen IndexedDB, falls nur der localStorage verloren geht. */
    const kennPlatz = () => { const k = "bq-platz"; try { localStorage.setItem(k, "x".repeat(4000)); return true; } catch (e) { return false; } finally { try { localStorage.removeItem(k); } catch (e) {} } };
    let kennVoll = !kennPlatz(); const kennWarVoll = kennVoll;
    if (kennVoll) { ["bq-albumliste", "bq-nachliste", "bq-fbliste", "bq-dlgliste", "bq-sammel-extra"].forEach(k => { try { localStorage.removeItem(k); } catch (e) {} }); kennVoll = !kennPlatz(); }
    let kennZweit = "?";
    const kennDb = wert => Promise.race([new Promise(ok => setTimeout(() => ok(""), 1500)), new Promise(ok => { try { /* wert: undefined = lesen, null = löschen, sonst speichern */
      const o = indexedDB.open("bq-sicher", 1); o.onupgradeneeded = () => o.result.createObjectStore("s"); o.onerror = () => { kennZweit = "nein"; ok(""); };
      o.onsuccess = () => { try { const d = o.result, t = d.transaction("s", wert === undefined ? "readonly" : "readwrite"), st = t.objectStore("s"), q = wert === undefined ? st.get("anmeldung") : wert === null ? st.delete("anmeldung") : st.put(wert, "anmeldung");
        t.oncomplete = () => { kennZweit = "ja"; d.close(); ok(wert === undefined ? q.result || "" : ""); }; t.onabort = t.onerror = () => { kennZweit = "nein"; d.close(); ok(""); }; } catch (e) { kennZweit = "nein"; ok(""); } };
    } catch (e) { kennZweit = "nein"; ok(""); } })]);
    let kennRoh = kennLies(KENN_ANM + "[DEFAULT]") || kennLies(KENN_SICHER), kennLauf = null, kennZuletzt = 0, kennNr = 0, kennCode = "";
    let kennDa = !!kennRoh; const KENN_WEG = /^(USER_NOT_FOUND|USER_DISABLED|INVALID_REFRESH_TOKEN|TOKEN_EXPIRED|MISSING_REFRESH_TOKEN)/;
    const kennFertig = () => { kennRoh = ""; try { localStorage.removeItem(KENN_SICHER); } catch (e) {} };
    const kennErneuern = () => kennLauf || (kennLauf = (async () => {
      kennZuletzt = performance.now(); let app2 = null, key2 = ""; const kennAblage = kennVoll ? sessionStorage : localStorage;
      try {
        try { localStorage.setItem(KENN_SICHER, kennRoh); } catch (e) {}
        let o; try { o = JSON.parse(kennRoh); } catch (e) { o = null; }
        const rt = o && o.stsTokenManager && o.stsTokenManager.refreshToken; if (!rt) { kennCode = "unlesbar"; kennFertig(); return; }
        const ab = new AbortController(), zu = setTimeout(() => ab.abort(), 6000); let a, j;
        try { a = await fetch("https://securetoken.googleapis.com/v1/token?key=" + encodeURIComponent(CFG.apiKey), { method: "POST", signal: ab.signal, headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: rt }) }); j = await a.json(); } finally { clearTimeout(zu); }
        if (!a.ok || !j.id_token) { kennCode = String((j && j.error && j.error.message) || a.status).slice(0, 60); if (KENN_WEG.test(kennCode)) { kennFertig(); await kennDb(null); } return; }
        o.stsTokenManager = { refreshToken: j.refresh_token || rt, accessToken: j.id_token, expirationTime: Date.now() + (+j.expires_in || 3600) * 1000 };
        const nm = "heil" + (++kennNr); key2 = KENN_ANM + nm; kennAblage.setItem(key2, JSON.stringify(o));
        app2 = initializeApp(CFG, nm); const a2 = initializeAuth(app2, { persistence: [kennVoll ? browserSessionPersistence : browserLocalPersistence] }); await a2.authStateReady();
        if (a2.currentUser) { await auth.updateCurrentUser(a2.currentUser); kennFertig(); }
      } catch (e) { kennCode = String((e && (e.code || e.name)) || "Netz").slice(0, 60); }
      finally { try { if (app2) await deleteApp(app2); } catch (e) {} try { if (key2) kennAblage.removeItem(key2); } catch (e) {} }
    })().finally(() => { kennLauf = null; }));
    const kennMerken = () => { try { if (LB.uid && kennLies(KENN_KEY) !== LB.uid) localStorage.setItem(KENN_KEY, LB.uid); } catch (e) {}
      if (auth.currentUser && kennGesichert !== LB.uid) { kennGesichert = LB.uid; kennDb(JSON.stringify(auth.currentUser.toJSON())); } };
    let kennGesichert = "";
    /* Für die Meldung an den Verwalter: Lage des Speichers auf diesem Gerät (keine Inhalte) */
    LB.kennLage = async () => { let n = 0, z = 0; try { for (; z < localStorage.length; z++) { const k = localStorage.key(z); n += k.length + (localStorage.getItem(k) || "").length; } } catch (e) {}
      let blieb = false; try { blieb = !!LB.uid && localStorage.getItem(KENN_KEY) === LB.uid; } catch (e) {} if (kennZweit === "?") await kennDb();
      return `Speicher ${Math.round(n / 1000)} Tsd. Zeichen in ${z} Einträgen, ${kennVoll ? "voll" : kennWarVoll ? "war voll, Platz geschaffen" : "Platz frei"}, Kennung gespeichert: ${blieb ? "ja" : "nein"}, zweiter Speicher: ${kennZweit}`; };
    let auth; try { auth = initializeAuth(app, { persistence: kennVoll ? [indexedDBLocalPersistence, browserLocalPersistence] : [browserLocalPersistence, indexedDBLocalPersistence] }); } catch (e) { auth = getAuth(app); }
    const db = fs.getFirestore(app);
    const spieler = fs.collection(db, "spieler");
    const ref = (c, id) => fs.doc(db, c, id);

    // Bereits angemeldete Geräte sofort erkennen; neue erst beim Beitreten anmelden
    await auth.authStateReady();
    if (!auth.currentUser && !kennRoh) { kennRoh = await kennDb(); kennDa = !!kennRoh; }
    if (auth.currentUser) kennFertig(); else if (kennRoh) await kennErneuern();
    LB.uid = auth.currentUser ? auth.currentUser.uid : null;
    LB.kennGrund = LB.uid ? "" : !kennAlt && !kennDa ? "Weder Anmeldung noch frühere Kennung auf dem Gerät gefunden" : kennDa ? `Anmeldung war gespeichert, wurde aber vom Server nicht mehr angenommen (${kennCode || "?"})` : "gespeicherte Anmeldung fehlte auf dem Gerät";
    kennMerken();
    LB.signIn = async () => {
      if (!auth.currentUser && kennRoh) { /* 10.297: alte Anmeldung noch nicht erneuert – höchstens alle 30 s versuchen, bis dahin wie „ohne Verbindung“ */
        if (kennLauf || performance.now() - kennZuletzt > 30000) await kennErneuern();
        if (!auth.currentUser && kennRoh) throw Object.assign(new Error("offline"), { code: "unavailable" });
      }
      if (!auth.currentUser) try { await signInAnonymously(auth); } catch (e) { if (!auth.currentUser) throw e; } /* 10.298: angemeldet, nur das Speichern schlug fehl */
      LB.uid = auth.currentUser.uid; kennMerken();
      return LB.uid;
    };

    // Eigenen Ranglisten-Eintrag schreiben (zusammenführend, Besitzer bleiben erhalten)
    LB.push = async (pid, data, opts = {}) => {
      await LB.signIn();
      const d = { ...data, updated: fs.serverTimestamp() };
      if (opts.owners) d.owners = fs.arrayUnion(...opts.owners);
      await fs.setDoc(ref("spieler", pid), d, { merge: true });
    };

    // 9.85 Sammelalbum: Anzahl der Glanz-Karten (eigene kleine Sammlung – die Regel für „spieler“ ist an ihrer Rechengrenze)
    /* 10.2: zusätzlich sk = Album-Stand kompakt (22 Zeichen) für Album-Rangliste und Schaufenster.
       Lehnen die Regeln sk noch ab (alte Regeln), wird nur gl gespeichert und "alt" zurückgegeben. */
    /* 10.158: px = Regenbogen-Bücher und Personen je Stufe („2.1.4.5.3“). Kennen die Regeln px noch nicht, geht es ohne weiter ("neu" statt "px"). */
    LB.albumSetzen = async (pid, gl, sk, px) => {
      await LB.signIn();
      const d = { gl: Math.max(0, Math.min(66, gl | 0)), updated: fs.serverTimestamp() };
      if (typeof sk === "string" && /^[A-Za-z0-9_-]{22}$/.test(sk)) {
        if (typeof px === "string" && /^[0-9]{1,2}(\.[0-9]{1,3}){4}$/.test(px)) {
          try { await fs.setDoc(ref("album", pid), Object.assign({ sk, px }, d)); return "px"; }
          catch (e) { if (!/permission/i.test(String(e && (e.code || e.message)))) throw e; }
        }
        try { await fs.setDoc(ref("album", pid), Object.assign({ sk }, d)); return "neu"; }
        catch (e) { if (!/permission/i.test(String(e && (e.code || e.message)))) throw e; }
        await fs.setDoc(ref("album", pid), d); return "alt";
      }
      await fs.setDoc(ref("album", pid), d); return "alt";
    };
    /* 10.96: Veredelung der Waffenrüstung (rs = "210000" o. ä., Nullen am Ende weggelassen) – der Sammel-Job trägt sie in die Rangliste ein */
    LB.ruestungSetzen = async (pid, rs) => { await LB.signIn(); await fs.setDoc(ref("ruestung", pid), { rs: String(rs || "").replace(/[^0-2]/g, "").slice(0, 6), updated: fs.serverTimestamp() }); };
    /* 10.44: eigene Anzahl gespendeter Schmuckstücke (Bethlehem schmücken) */
    LB.schmuckSetzen = async (pid, n) => { await LB.signIn(); await fs.setDoc(ref("schmuck", pid), { n: Math.max(1, Math.min(300, n | 0)), updated: fs.serverTimestamp() }); };
    /* 10.2: alle Alben (vom Sammel-Job) für das Schaufenster – 1 Lesevorgang, 12 Std. auf dem Gerät gemerkt, nur auf Abruf */
    const ALB_KEY = "bq-albumliste", ALB_TTL = 12 * 36e5;
    /* 10.17: Neu geladen wird, sobald die Rangliste eine neuere Albumliste meldet (bq-albumstand > gemerkter Stand s) –
       so passen Punkte und Karten zusammen, ohne Lesezugriff, wenn sich nichts geändert hat.
       frisch = true (Spieler mit Punkten fehlt in der Liste) lädt außerdem neu, wenn die gemerkte Liste älter als 30 Min. ist. */
    LB.albumListe = async (frisch) => {
      try { const c = JSON.parse(localStorage.getItem(ALB_KEY) || "null"), neuSt = +localStorage.getItem("bq-albumstand") || 0;
        if (c && c.d && Date.now() - c.t < (frisch ? 30 * 6e4 : ALB_TTL) && !(neuSt && (+c.s || 0) < neuSt)) return c.d; } catch (e) {}
      const d = await fs.getDoc(ref("albumliste", "alle")); let m = {}, st = 0;
      try { m = d.exists() ? JSON.parse(d.data().daten || "{}") : {}; st = d.exists() ? zeitMs(d.data().stand) : 0; } catch (e) { m = {}; }
      try { localStorage.setItem(ALB_KEY, JSON.stringify({ t: Date.now(), s: st, d: m })); } catch (e) {}
      return m;
    };

    // Dieses Gerät einem bestehenden Profil zuordnen (per Kopplungscode oder Zusammenführung)
    LB.join = async (pid, opts = {}) => {
      await LB.signIn();
      const upd = { owners: fs.arrayUnion(pid, LB.uid), updated: fs.serverTimestamp() };
      if (opts.code) upd.code = opts.code;
      await fs.updateDoc(ref("spieler", pid), upd);
      const s = await fs.getDoc(ref("spieler", pid));
      return s.exists() ? s.data() : null;
    };

    // Vom Verwalter angelegte Zusammenführung für dieses Gerät?
    LB.getMergeTarget = async () => {
      if (!LB.uid) return null;
      try { const s = await fs.getDoc(ref("zusammenfuehren", LB.uid)); return s.exists() ? s.data().zu || null : null; }
      catch (e) { return null; }
    };

    // Kompletter Spielstand (nur für die Geräte des Spielers lesbar)
    LB.loadState = async (pid) => {
      const s = await fs.getDoc(ref("spielstand", pid));
      if (!s.exists()) return null;
      try { return JSON.parse(s.data().daten); } catch (e) { return null; }
    };
    LB.saveState = async (pid, obj) => {
      await fs.setDoc(ref("spielstand", pid), { daten: JSON.stringify(obj), updated: fs.serverTimestamp() });
    };

    // Kopplungscodes (6 Zeichen, 20 Minuten gültig)
    LB.createLinkCode = async (pid) => {
      const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      for (let versuch = 0; versuch < 3; versuch++) {
        let c = ""; crypto.getRandomValues(new Uint32Array(6)).forEach(n => (c += A[n % A.length]));
        try { await fs.setDoc(ref("kopplung", c), { pid, exp: fs.Timestamp.fromMillis(Date.now() + 20 * 60000) }); return c; }
        catch (e) { if (versuch === 2) throw e; }
      }
    };
    LB.resolveLinkCode = async (code) => {
      await LB.signIn();
      const s = await fs.getDoc(ref("kopplung", code));
      if (!s.exists()) return null;
      const d = s.data();
      if (d.exp && d.exp.toMillis() < Date.now()) return null;
      return d.pid || null;
    };

    // Aus der Rangliste entfernen
    LB.remove = async (pid) => {
      try { await fs.deleteDoc(ref("spielstand", pid)); } catch (e) {}
      await fs.deleteDoc(ref("spieler", pid));
    };

    // Wer hat sich über meinen Einladungslink angemeldet?
    LB.invitees = async (pid) => {
      const s = await fs.getDocs(fs.query(spieler, fs.where("von", "==", pid), fs.limit(50)));
      return s.docs.map(d => ({ id: d.id, ...d.data() }));
    };

    // Feedback an den Entwickler (nur anlegen – lesen kann es nur der Entwickler in der Firebase-Konsole)
    // 9.58 Slack-Brücke (worker/worker.mjs): nach dem Speichern kurz anstupsen, damit Feedback und Dialog-Nachrichten sofort in Slack ankommen.
    // Gesendet wird nur die Dokument-ID – den Inhalt liest die Brücke selbst aus der Datenbank. Ohne Adresse (BRUECKE_URL in daten.js)
    // oder bei einem Fehler passiert nichts; die Brücke holt Liegengebliebenes alle 15 Minuten selbst ab.
    const anstupsen = (art, id) => { try { const u = typeof BRUECKE_URL === "string" ? BRUECKE_URL.replace(/\/+$/, "") : ""; if (!u || !id) return;
      fetch(u + "/neu", { method: "POST", headers: { "content-type": "text/plain" }, body: JSON.stringify({ art, id }), keepalive: true }).catch(() => {}); } catch (e) {} };
    // 10.113 „Profil und Daten löschen“: Wunsch hinterlegen (Regel prüft den Besitz), Slack-Brücke anstupsen – sie löscht alles mit dem
    // Dienstkonto. Danach löscht das Gerät selbst, was es darf (Ranglisten-Eintrag, Spielstand), damit das Profil sofort verschwindet.
    // Wirft, wenn der Wunsch nicht gespeichert werden konnte (z. B. alte Regeln, kein Netz) – dann bleibt alles, wie es ist.
    LB.loeschAntrag = async (pid, name) => {
      await LB.signIn();
      await fs.setDoc(ref("loeschung", pid), { pid, name: String(name || "").slice(0, 20), z: fs.serverTimestamp() });
      anstupsen("loeschung", pid);
      try { await fs.deleteDoc(ref("spielstand", pid)); } catch (e) {}
      try { await fs.deleteDoc(ref("spieler", pid)); } catch (e) {}
      return true;
    };
    LB.feedback = async (f) => {
      await LB.signIn();
      const d = { text: String(f.text).slice(0, 2000), art: f.art, ver: f.ver, geraet: f.geraet, uid: LB.uid, zeit: fs.serverTimestamp() };
      if (f.name) { d.name = f.name; if (f.pid) d.pid = f.pid; }
      if (f.wann) d.geschrieben = f.wann;
      const r = await fs.addDoc(fs.collection(db, "feedback"), d);
      anstupsen("feedback", r.id);
    };

    // Feedback-Postfach (nur für den Entwickler – die Regeln prüfen das)
    // 10.84: höchstens 1× am Tag lesen (ändert sich praktisch nie) – auf dem Gerät gemerkt
    LB.entwicklerPid = async (frisch) => {
      try { const c = JSON.parse(localStorage.getItem("bq-entw") || "null"); if (!frisch && c && Date.now() - c.t < 864e5) return c.pid || null; } catch (e) {}
      try { const d = await fs.getDoc(ref("einstellungen", "entwickler")), pid = d.exists() ? d.data().pid || null : null;
        try { localStorage.setItem("bq-entw", JSON.stringify({ t: Date.now(), pid })); } catch (e) {} return pid; } catch (e) { return null; }
    };
    // 9.60 Beta-Kanal: einstellungen/beta = {pids: [Profile, die die Beta-Version nutzen dürfen]} – lesen jeder Angemeldete (einzeln), schreiben nur der Verwalter
    // 10.52: Schätzfrage der Woche
    const szFr = d => { const x = d.data(); return { wk: d.id, f: x.f || "", e: x.e || "", t: !!x.t, start: zeitMs(x.start), ende: zeitMs(x.ende), fertig: zeitMs(x.fertig) }; };
    LB.szListe = async (abMs) => { const s = await fs.getDocs(fs.query(fs.collection(db, "schaetzfrage"), fs.where("ende", ">", fs.Timestamp.fromMillis(abMs)), fs.where("ende", "<", fs.Timestamp.fromMillis(Date.now() + 8 * 864e5)), fs.orderBy("ende"), fs.limit(16))); if (s.empty && s.metadata.fromCache) throw new Error("offline"); return s.docs.map(szFr); };  /* 10.247: ohne Verbindung liefert Firestore eine leere Liste statt eines Fehlers */   // 10.116: 16 statt 8, die Vorwoche bleibt 9 Tage in der Liste; 10.283: nur bis 8 Tage voraus, sonst liest jedes Gerät die Fragen des ganzen Jahres mit
    LB.szAbgeben = async (wk, pid, name, w) => { await LB.signIn(); const b = fs.writeBatch(db); b.set(ref("schaetzung", wk + "_" + pid), { wk, pid, name, w, z: fs.serverTimestamp() }); b.set(ref("schaetzteil", wk + "_" + pid), { wk, name }); await b.commit(); };
    LB.szMeine = async (wk, pid) => { await LB.signIn(); try { const d = await fs.getDoc(ref("schaetzung", wk + "_" + pid)); return d.exists() ? d.data().w : null; } catch (e) { if (e && e.code === "permission-denied") return null; throw e; } };
    LB.szAnzahl = async wk => (await fs.getCountFromServer(fs.query(fs.collection(db, "schaetzteil"), fs.where("wk", "==", wk)))).data().count;
    LB.szErgebnis = async wk => { const d = await fs.getDoc(ref("schaetzergebnis", wk)); return d.exists() ? d.data() : null; };
    // nur Verwalter
    LB.szFragenAlle = async () => (await fs.getDocs(fs.collection(db, "schaetzfrage"))).docs.map(szFr);
    LB.szFrageSetzen = async (wk, f) => { await LB.signIn(); await fs.setDoc(ref("schaetzfrage", wk), { f: f.f, e: f.e, t: !!f.t, start: fs.Timestamp.fromMillis(f.start), ende: fs.Timestamp.fromMillis(f.ende) }); };
    LB.szEndeSetzen = async (wk, ende) => { await LB.signIn(); await fs.setDoc(ref("schaetzfrage", wk), { ende: fs.Timestamp.fromMillis(ende) }, { merge: true }); };
    LB.szAntwortSetzen = async (wk, a) => { await LB.signIn(); await fs.setDoc(ref("schaetzantwort", wk), { a: a.a | 0, s: a.s || "", i: a.i || "" }); };
    LB.szAntwortHolen = async wk => { await LB.signIn(); const d = await fs.getDoc(ref("schaetzantwort", wk)); return d.exists() ? d.data() : null; };
    LB.szAlle = async wk => { await LB.signIn(); return (await fs.getDocs(fs.query(fs.collection(db, "schaetzung"), fs.where("wk", "==", wk)))).docs.map(d => ({ ...d.data(), z: zeitMs(d.data().z) })); };
    LB.szErgebnisSetzen = async (wk, e) => { await LB.signIn(); const b = fs.writeBatch(db); b.set(ref("schaetzergebnis", wk), { ...e, z: fs.serverTimestamp() }); b.set(ref("schaetzfrage", wk), { fertig: fs.serverTimestamp() }, { merge: true }); await b.commit(); };
    LB.betaHolen = async () => { const d = await fs.getDoc(ref("einstellungen", "beta")); return d.exists() && Array.isArray(d.data().pids) ? d.data().pids : []; };
    LB.betaSetzen = async (pids) => { await LB.signIn(); await fs.setDoc(ref("einstellungen", "beta"), { pids: [...new Set(pids)].slice(0, 300), updated: fs.serverTimestamp() }); };
    // 10.104: Listen auf dem Gerät merken und nur Neues nachladen („inkrementell“). Ohne Neuigkeit kostet ein Abruf 1 Lesezugriff statt bis zu 200/400.
    //   Neues = zeit > (neueste bekannte − 2 Min.; Überlappung, weil Server-Zeitstempel gleichzeitiger Schreibvorgänge nicht streng geordnet sind), doppelte IDs fallen weg.
    //   Ganz neu geholt wird nur alle 7 Tage oder mit frisch = true (dann verschwinden z. B. auf einem anderen Gerät gelöschte Einträge).
    //   Eigene Änderungen (erledigt, löschen) ändern nur die gemerkte Liste – kein neuer Abruf.
    const INK_VOLL = 7 * 864e5, INK_UEBER = 2 * 60000;
    const inkListe = (key, lade, max) => {
      const lesen = () => { try { const c = JSON.parse(localStorage.getItem(key) || "null"); return c && Array.isArray(c.d) ? c : null; } catch (e) { return null; } };
      const merken = (c) => { try { localStorage.setItem(key, JSON.stringify(c)); } catch (e) {} };
      const f = async (frisch) => {
        const c = lesen(), voll = frisch || !c || Date.now() - (c.v || 0) > INK_VOLL;
        let d;
        if (voll) d = await lade(0);
        else {
          const seit = Math.max(0, Math.max(0, ...c.d.map(x => x.zeit || 0)) - INK_UEBER), neu = await lade(seit), ids = new Set(neu.map(x => x.id));
          d = neu.concat(c.d.filter(x => !ids.has(x.id)));
        }
        d = d.sort((a, b) => (b.zeit || 0) - (a.zeit || 0)).slice(0, max);
        merken({ v: voll ? Date.now() : c.v, d });
        return d;
      };
      f.aendern = (fn) => { const c = lesen(); if (c) { c.d = fn(c.d); merken(c); } };
      f.leeren = () => { try { localStorage.removeItem(key); } catch (e) {} };
      return f;
    };
    const fbZeile = d => { const x = d.data(); return { id: d.id, ...x, zeit: x.zeit && x.zeit.toMillis ? x.zeit.toMillis() : Date.parse(x.geschrieben || "") || 0 }; };
    const fbInk = inkListe("bq-fbliste", async (seit) => {
      const q = seit ? fs.query(fs.collection(db, "feedback"), fs.where("zeit", ">", fs.Timestamp.fromMillis(seit)), fs.orderBy("zeit", "desc"), fs.limit(200))
                     : fs.query(fs.collection(db, "feedback"), fs.orderBy("zeit", "desc"), fs.limit(200));
      return (await fs.getDocs(q)).docs.map(fbZeile);
    }, 200);
    LB.feedbackListe = fbInk;
    LB.feedbackErledigt = async (id, wert) => { await fs.updateDoc(ref("feedback", id), { erledigt: !!wert }); fbInk.aendern(l => l.map(f => f.id === id ? { ...f, erledigt: !!wert } : f)); };
    LB.feedbackLoeschen = async (id) => { await fs.deleteDoc(ref("feedback", id)); fbInk.aendern(l => l.filter(f => f.id !== id)); };

    /* 10.309: Eintrag sicher vom Server. getDoc (auch getDocFromServer) liefert kurz nach dem eigenen Senden manchmal nur die eben gesendeten Felder ohne
       „owners“ – das Gerät hielt sich dann für nicht eingetragen und meldete nach jeder Anmeldung mit Namen fälschlich „neu verbunden“.
       Ein Lesen in einer Transaktion umgeht den Zwischenspeicher. Ohne Verbindung: Fehler. */
    LB.holeSpielerServer = async (pid) => { const d = await fs.runTransaction(db, t => t.get(ref("spieler", pid))); return d.exists() ? { id: d.id, ...d.data() } : null; };
    LB.holeSpieler = async (pid) => { const d = await fs.getDoc(ref("spieler", pid)); return d.exists() ? { id: d.id, ...d.data() } : null; };

    // Einträge mit „zu“ wurden zusammengeführt und werden nirgends mehr angezeigt
    const aktiv = docs => docs.map(d => ({ id: d.id, ...d.data() })).filter(r => !r.zu);
    LB.findeName = async (name) => {
      const s = await fs.getDocs(fs.query(spieler, fs.where("name", "==", name), fs.limit(10)));
      return aktiv(s.docs).slice(0, 5);
    };

    LB.nameTaken = async (name) => {
      const s = await fs.getDocs(fs.query(spieler, fs.where("name", "==", name), fs.limit(10)));
      return aktiv(s.docs).length > 0;
    };

    // Für den Verwalter: alle Einträge (zum Finden doppelter Namen) und Zusammenführen in einem Schritt
    // 9.56: Die vollständige Liste (alle Felder, z. B. Geräte und Abzeichen-Listen) braucht nur noch der Verwalter – ohne die frühere Grenze von 500.
    /* 10.267: alte Gerätekennungen aus einem Profil nehmen (nur Verwalter). arrayRemove statt neuer Liste: Ein Gerät, das sich gleichzeitig einträgt, geht nicht verloren */
    LB.geraeteEntfernen = async (pid, uids) => { await LB.signIn(); if (uids.length) await fs.updateDoc(ref("spieler", pid), { owners: fs.arrayRemove(...uids) }); };
    /* 10.304: Anlegedatum je Profil ({pid: ms}) für den Wochenbericht des Verwalters. Es steht in keinem Feld, aber Firestore merkt es sich
       je Dokument selbst (createTime) – nur die REST-Schnittstelle gibt es heraus. Kostet einmal je Woche einen Lesezugriff je Spieler. */
    LB.angelegtListe = async () => {
      const c = window.FIREBASE_CONFIG, aus = {}; let seite = "";
      for (let i = 0; i < 20; i++) {
        const r = await fetch(`https://firestore.googleapis.com/v1/projects/${c.projectId}/databases/(default)/documents/spieler?pageSize=300&mask.fieldPaths=name&key=${c.apiKey}${seite ? "&pageToken=" + encodeURIComponent(seite) : ""}`);
        if (!r.ok) throw new Error("angelegtListe " + r.status);
        const j = await r.json(); (j.documents || []).forEach(d => { const t = Date.parse(d.createTime); if (t) aus[d.name.split("/").pop()] = t; });
        seite = j.nextPageToken; if (!seite) return aus;
      }
      throw new Error("angelegtListe: zu viele Seiten");
    };
    LB.alleSpielerVoll = async () => aktiv((await fs.getDocs(spieler)).docs);
    // 9.56 Sammel-Rangliste: Ein Job (job/sammeln.mjs, GitHub Actions) fasst alle Spieler in wenigen Dokumenten rangliste/spieler-<n> zusammen.
    //      Die App liest nur diese (1–2 Lesezugriffe statt eines je Spieler). Fehlt die Sammlung oder ist sie älter als 3 Stunden
    //      (Job steht, Regeln noch nicht veröffentlicht), wird wie bisher direkt gelesen. Die Gemeinde (g) steht gleich mit in der Zeile.
    const SAMMEL_ALT = 3 * 3600e3;
    // 10.6 Notlösung: Ist die Sammel-Rangliste zu alt, bleiben ihre Album-Werte trotzdem nutzbar (bis 14 Tage) – sonst hätten
    //      beim direkten Lesen alle anderen 0 Album-Punkte (die Album-Werte stehen nur in der Sammel-Rangliste). Kein Lesezugriff mehr.
    const SAMMEL_ALBUM_ALT = 14 * 864e5, ALBUM_FELDER = ["gl", "ab", "aw", "awk", "awb", "rs", "ax", "awx"];
    let sammelAltAlbum = null;
    const EX_KEY = "bq-sammel-extra";
    /* Zusatzdaten der Sammel-Rangliste (Biblionär, Abgleich): nur, wenn frisch genug – sonst null (dann direkt lesen wie früher) */
    const sammelExtra = async () => {
      const lies = () => { try { const x = JSON.parse(localStorage.getItem(EX_KEY) || "null"); return x && x.st ? x : null; } catch (e) { return null; } };
      let x = lies(); if (!x) { try { await LB.alleSpieler(); } catch (e) {} x = lies(); }
      if (!x) return null;
      const alter = Date.now() - x.st, verwalter = typeof entwickler !== "undefined" && !!entwickler;
      return alter <= SAMMEL_ALT || (!verwalter && alter <= SAMMEL_ALBUM_ALT) ? x : null;
    };
    LB.sammelExtra = sammelExtra;
    const sammelLesen = async () => {
      sammelAltAlbum = null;
      const teile = (await fs.getDocs(fs.collection(db, "rangliste"))).docs.filter(d => d.id.startsWith("spieler-")).map(d => d.data());
      if (!teile.length || teile.length < (teile[0].teile | 0)) return null;
      /* 10.17: Wann wurde die Albumliste zuletzt geändert? (vom Job in jedes Teil geschrieben) – gemerkt auch für zwischengespeicherte Listen */
      const alSt = Math.max(0, ...teile.map(t => +t.alStand || 0)); if (alSt) try { localStorage.setItem("bq-albumstand", String(alSt)); } catch (e) {}
      /* 10.44: Bethlehem schmücken – Summe aller Schmuckstücke (vom Job in jedes Teil geschrieben) */
      try { const st = teile.find(t => t.schmuck != null); if (st) localStorage.setItem("bq-schmuck", JSON.stringify({ s: +st.schmuck || 0, sp: +st.schmuckSp || 0, t: zeitMs(st.stand), h: +st.schmuckHeute || 0, d: +st.schmuckTag || 0, hg: +st.schmuckGestern || 0 })); } catch (e) {}
      const alter = Math.max(...teile.map(t => Date.now() - zeitMs(t.stand)));
      /* 10.84: Biblionär-Ranglisten und Abgleich-Anforderungen stehen im Teil 0 (vom Job) – auf dem Gerät merken, damit sie auch bei
         zwischengespeicherter Spielerliste ohne Lesezugriff verfügbar sind */
      try { const t0 = teile.find(t => typeof t.bib === "string"); localStorage.setItem(EX_KEY, JSON.stringify(t0 ? { st: zeitMs(t0.stand), bib: JSON.parse(t0.bib || "{}"), abg: JSON.parse(t0.abg || "{}") } : { st: 0 })); } catch (e) {}
      /* 10.84 Notbremse: Ist die Sammel-Rangliste veraltet (Worker/Job hakt), nutzen Spieler sie trotzdem weiter (bis 14 Tage) – sonst läse
         jedes Gerät alle 30 Min. alle Spieler einzeln (bei 500 Spielern 500 Lesezugriffe). Nur der Verwalter liest dann direkt. */
      const verwalter = typeof entwickler !== "undefined" && !!entwickler;
      LB.sammelAlt = alter > SAMMEL_ALT ? alter : 0;
      if (alter > SAMMEL_ALT && (verwalter || alter > SAMMEL_ALBUM_ALT)) {
        if (alter <= SAMMEL_ALBUM_ALT) try { sammelAltAlbum = new Map();
          for (const t of teile) { const p = JSON.parse(t.daten), ix = ALBUM_FELDER.map(k => p.f.indexOf(k));
            p.z.forEach(z => { const a = {}; ALBUM_FELDER.forEach((k, j) => { if (ix[j] >= 0 && z[ix[j]] !== "") a[k] = z[ix[j]]; }); if (Object.keys(a).length) sammelAltAlbum.set(z[0], a); }); }
        } catch (e) { sammelAltAlbum = null; }
        return null;
      }
      const aus = [];
      for (const t of teile) { const p = JSON.parse(t.daten), f = p.f;
        p.z.forEach(z => { const r = {}; f.forEach((k, i) => { if (z[i] !== "") r[k] = z[i]; });
          if (r.u) r.updated = { toMillis: () => r.u };
          if (r.tb) { r.tl = []; for (let i = 30; i >= 0; i--) if (Math.floor(r.tm / 2 ** i) % 2) r.tl.push(r.tb - i); }
          aus.push(r); }); }
      return aus;
    };
    LB.sammel = false;
    LB.alleSpieler = async () => {
      try { const r = await sammelLesen(); if (r) { LB.sammel = true; return r; } } catch (e) {}
      LB.sammel = false;
      const direkt = aktiv((await fs.getDocs(fs.query(spieler, fs.limit(1000)))).docs);
      if (sammelAltAlbum && sammelAltAlbum.size) { LB.albumAlt = true; return direkt.map(r => sammelAltAlbum.has(r.id) ? Object.assign({}, r, sammelAltAlbum.get(r.id)) : r); }
      LB.albumAlt = false;
      return direkt;
    };
    LB.verwalterZusammenfuehren = async (ziel, dups, werte) => {
      await LB.signIn();
      const b = fs.writeBatch(db);
      b.update(ref("spieler", ziel), { ...werte, updated: fs.serverTimestamp() });
      dups.forEach(id => { b.set(ref("zusammenfuehren", id), { zu: ziel }); b.update(ref("spieler", id), { zu: ziel }); });
      await b.commit();
    };

    // Duelle – allgemeines Modell (siehe firestore-regeln.txt): teil = Teilnehmer, ergebnisse = {pid: {p, r, n}}.
    // Für die App wird jedes Dokument zusätzlich in die einfache Eins-gegen-eins-Form gebracht (an, vonName, anName, vonErg, anErg).
    const duelle = fs.collection(db, "duelle");
    const zeitMs = t => (t && t.toMillis ? t.toMillis() : 0);
    const duDaten = d => {
      const x = d.data(), teil = x.teil || [], an = teil.find(p => p !== x.von) || "", namen = x.namen || {}, erg = x.ergebnisse || {};
      return { ...x, id: d.id, an, vonName: namen[x.von] || "", anName: namen[an] || "", vonErg: erg[x.von] || null, anErg: erg[an] || null,
        erstellt: zeitMs(x.erstellt) || Date.now(), ablauf: zeitMs(x.ablauf), fertig: zeitMs(x.fertig) };
    };
    // 10.83 Vorbereitung „Kombi“: gz = geändert am (Serverzeit) bei Anlegen, Ergebnis und Ablehnen. Später lädt die App bei einer Änderung
    //       nur Duelle mit gz > letzter Abruf (Index teil + gz). Solange die Regeln 10.83 nicht veröffentlicht sind, wird ohne gz gespeichert.
    let duGz = true;
    const mitGz = async (fn) => {
      if (duGz) try { return await fn({ gz: fs.serverTimestamp() }); } catch (e) { if (!e || e.code !== "permission-denied") throw e;
        const r = await fn({}); duGz = false; return r; }   // klappt es ohne gz, sind nur die Regeln noch alt
      return fn({});
    };
    LB.duellAnlegen = async (d) => {
      await LB.signIn();
      const r = await mitGz(gz => fs.addDoc(duelle, { v: 1, art: d.art || "vers", modus: d.modus || "1v1", von: d.von, teil: [d.von, d.an],
        namen: { [d.von]: d.vonName, [d.an]: d.anName }, k: d.k, seed: d.seed, ergebnisse: { [d.von]: d.vonErg },
        ...(d.ed ? { opt: d.ed === "weihnachten" ? { w: 1 } : { e: d.ed } } : {}), /* 9.63: Sonderedition (Weihnachten weiter als w: 1) */
        status: "offen", erstellt: fs.serverTimestamp(), ablauf: fs.Timestamp.fromMillis(Date.now() + 3 * 864e5), ...gz }));
      return r.id;
    };
    /* eigenes Ergebnis eintragen; fertig = alle Teilnehmer haben gespielt (beim Eins-gegen-eins immer) */
    LB.duellErgebnis = async (id, erg, pid, fertig = true) => {
      await LB.signIn();
      const felder = [new fs.FieldPath("ergebnisse", pid), erg, "am", pid, "status", fertig ? "fertig" : "offen"];
      if (fertig) felder.push("fertig", fs.serverTimestamp());
      await mitGz(gz => fs.updateDoc(ref("duelle", id), ...felder, ...(gz.gz ? ["gz", gz.gz] : [])));
    };
    // 7.3: Weg nach Bethlehem – Gaben je Spieler {pid, name, s: {"1".."8": Talente}, g: {"1".."8": Wegzehrung}}
    // 6.73: XP-Quellen je Spieler {pid, name, alt, q:{Quelle:XP}, n:{Quelle:Anzahl}, m:{Quelle:größte Vergabe}, tag:{Tag:XP}, std:{"Tag-Std":XP}, bel:[{z:Zeit(ms), x:XP, t:Talente, a:truhe|gestern, d:Truhen-Tag}]}
    LB.xpListe = async () => { const q = await fs.getDocs(fs.collection(db, "xpquellen")); return q.docs.map(d => ({ pid: d.id, ...d.data() })); };
    LB.xpHolen = async (pid) => { await LB.signIn(); const s = await fs.getDoc(ref("xpquellen", pid)); return s.exists() ? s.data() : null; };  // 6.81
    LB.abgleichAnfordern = async (id) => { await LB.signIn(); await fs.setDoc(ref("abgleich", id), { ts: Date.now() }); };  // 6.88 (nur Verwalter)
    LB.abgleichHolen = async (pid) => {  // 6.88; 10.84: zuerst aus der Sammel-Rangliste (0 Lesezugriffe), sonst direkt (2)
      try { const ex = await sammelExtra(); if (ex && ex.abg) return Math.max(+ex.abg[pid] || 0, +ex.abg._alle || 0); } catch (e) {}
      await LB.signIn(); let t = 0; for (const id of [pid, "_alle"]) { try { const d = await fs.getDoc(ref("abgleich", id)); if (d.exists()) t = Math.max(t, +d.data().ts || 0); } catch (e) {} } return t; };
    LB.xpSetzen = async (pid, name, x) => { await LB.signIn(); await fs.setDoc(ref("xpquellen", pid), { pid, name, alt: x.alt | 0, q: x.q || {}, n: x.n || {}, m: x.m || {}, tag: x.tag || {}, std: x.std || {}, bel: Array.isArray(x.bel) ? x.bel.slice(-100) : [], updated: fs.serverTimestamp() }); };
    // 6.75: XP-Protokoll – je XP-Vergabe ein Dokument (nur anlegen, nie ändern): {pid, name, z:Zeit(ms, Uhr des Geräts), q:Quelle, x:XP, v:XP-Stand vorher,
    //       s:Spielzeit(Sek.), f:Fortschritt, fm:möglicher Höchstwert, d:Kurztext, ver:App-Version, gebucht:Serverzeit}. Dokument-ID: <pid>_<z>_<n>
    // 9.55: Paket – bis zu 25 Vergaben in EINEM Dokument <pid>_<z>_<n>p = {pid, name, z (erste Vergabe), ev: [{z, n, q, x, v, s, f, fm, d, ver}], gebucht}.
    //       Solange die neuen Regeln nicht veröffentlicht sind („permission-denied“), wird wie bisher einzeln gespeichert.
    let xpPaket = true;
    const xpFeld = e => { const d = { z: e.z, n: e.n | 0, q: e.q, x: e.x, v: e.v, ver: e.ver || "" }; ["s", "f", "fm"].forEach(k => { if (Number.isFinite(e[k])) d[k] = e[k] | 0; }); if (e.d) d.d = String(e.d).slice(0, 60); return d; };
    LB.xpEreignisse = async (pid, name, liste) => {
      await LB.signIn(); const fertig = [];
      liste = (liste || []).slice(0, 25); if (!liste.length) return fertig;
      if (xpPaket) {
        try { await fs.setDoc(ref("xpprotokoll", pid + "_" + liste[0].z + "_" + (liste[0].n | 0) + "p"), { pid, name, z: liste[0].z, ev: liste.map(xpFeld), gebucht: fs.serverTimestamp() }); return liste; }
        catch (err) { if (!err || err.code !== "permission-denied") return fertig; xpPaket = false; }
      }
      for (const e of liste) {
        const id = pid + "_" + e.z + "_" + (e.n | 0), d = { pid, name, z: e.z, q: e.q, x: e.x, v: e.v, ver: e.ver || "", gebucht: fs.serverTimestamp() };
        ["s", "f", "fm"].forEach(k => { if (Number.isFinite(e[k])) d[k] = e[k] | 0; }); if (e.d) d.d = String(e.d).slice(0, 60);
        try { await fs.setDoc(ref("xpprotokoll", id), d); fertig.push(e); }
        catch (err) { try { const g = await fs.getDoc(ref("xpprotokoll", id)); if (g.exists()) { fertig.push(e); continue; } } catch (e2) {} break; }  // schon da = fertig, sonst später nochmal
      }
      return fertig;
    };
    // 9.55: Pakete beim Lesen wieder in einzelne Vergaben auflösen (gleiche Form wie die alten Einzel-Dokumente); doppelte (Paket + einzeln) nur einmal
    const xpFlach = docs => { const aus = [], da = new Set();
      docs.forEach(d => { const x = d.data();
        (Array.isArray(x.ev) ? x.ev.map((e, i) => { const { n, ...r } = e; return { k: x.pid + "_" + e.z + "_" + (n | 0), e: { id: d.id + "#" + i, pid: x.pid, name: x.name, gebucht: x.gebucht, ...r } }; }) : [{ k: d.id, e: { id: d.id, ...x } }])
          .forEach(o => { if (!da.has(o.k)) { da.add(o.k); aus.push(o.e); } }); });
      return aus; };
    // Verwalter: alle Einträge der letzten Zeit (seitMs) bzw. die letzten n Einträge eines Spielers (Dokument-ID beginnt mit der Spieler-ID)
    LB.xpProtokollNeu = async (seitMs, n = 3000) => { const q = await fs.getDocs(fs.query(fs.collection(db, "xpprotokoll"), fs.where("z", ">", seitMs), fs.orderBy("z", "desc"), fs.limit(n))); return xpFlach(q.docs).sort((x, y) => y.z - x.z); };
    // 6.82: aufsteigend nach Dokument-ID (<pid>_<Zeit>_<Nr>, Zeit hat 13 Ziffern → zeitlich sortiert). Absteigend brauchte einen Index,
    //       den es nicht gibt („failed-precondition“). seitMs grenzt auf neuere Einträge ein; Ergebnis neueste zuerst.
    LB.xpProtokoll = async (pid, n = 200, seitMs = 0) => { const q = await fs.getDocs(fs.query(fs.collection(db, "xpprotokoll"), fs.where(fs.documentId(), ">=", pid + "_" + (seitMs > 0 ? String(Math.floor(seitMs)) : "")), fs.where(fs.documentId(), "<", pid + "`"), fs.orderBy(fs.documentId()), fs.limit(n))); return xpFlach(q.docs).sort((x, y) => y.z - x.z); };
    // 6.78: Schatztruhe – höchstens einmal je Spieler und Serverdatum (Dokument-ID <pid>_<JJJJMMTT>, nur anlegen)
    LB.truheBuchen = async (pid, name, tag, ver) => {
      await LB.signIn(); const id = pid + "_" + tag;
      try { const g = await fs.getDoc(ref("tagestruhe", id)); if (g.exists()) return "schon"; }
      catch (e) { return e && e.code === "permission-denied" ? "regeln" : "netz"; }
      try { await fs.setDoc(ref("tagestruhe", id), { pid, name, tag, z: Date.now(), ver: String(ver || "").slice(0, 12), gebucht: fs.serverTimestamp() }); return "ok"; }
      catch (e) { return e && e.code === "permission-denied" ? "tag" : "netz"; }
    };
    // 6.80: Wochen-Sicherung Biblionär – je Spieler und Serverwoche ein Dokument bibversuch/<pid>_<Wochennummer> (nur anlegen)
    LB.bibVersuch = async (pid, name, w, wk, ver) => {
      await LB.signIn(); const id = pid + "_" + w;
      try { const g = await fs.getDoc(ref("bibversuch", id)); if (g.exists()) return "schon"; }
      catch (e) { return e && e.code === "permission-denied" ? "regeln" : "netz"; }
      try { await fs.setDoc(ref("bibversuch", id), { pid, name, w, wk: String(wk || "").slice(0, 10), z: Date.now(), ver: String(ver || "").slice(0, 12), gebucht: fs.serverTimestamp() }); return "ok"; }
      catch (e) { return e && e.code === "permission-denied" ? "tag" : "netz"; }
    };
    LB.duellAblehnen = async (id, pid) => { await LB.signIn(); await mitGz(gz => fs.updateDoc(ref("duelle", id), { status: "abgelehnt", am: pid, ...gz })); };
    LB.duellLoeschen = async (id) => { await LB.signIn(); await fs.deleteDoc(ref("duelle", id)); };
    // 9.54: Bisher „limit(60)“ ohne Sortierung – Firestore lieferte dann 60 BELIEBIGE Duelle (nach zufälliger Dokument-ID), nicht die neuesten.
    //       Wer mehr als 60 Duelle hatte, sah neue Herausforderungen, Annahmen und Ergebnisse nur noch zufällig.
    //       Jetzt: die neuesten 100 (Index duelle: teil [Arrays] + erstellt [absteigend]). Fehlt der Index noch („failed-precondition“),
    //       werden alle Duelle des Spielers geladen und hier sortiert – vollständig, kostet aber mehr Lesezugriffe.
    const DU_MAX = 100; let duIndex = true;
    // 9.57: seitMs = nur Duelle, die seitdem angelegt wurden (die App fragt normalerweise die letzten 8 Tage ab – offene Duelle sind nie älter;
    //       ältere Ergebnisse merkt sie sich selbst). Nutzt denselben Index (teil + erstellt).
    LB.meineDuelle = async (pid, seitMs) => {
      const meine = fs.where("teil", "array-contains", pid); let s = null;
      const neu = seitMs > 0 ? [fs.where("erstellt", ">", fs.Timestamp.fromMillis(seitMs))] : [];
      if (duIndex) try { s = await fs.getDocs(fs.query(duelle, meine, ...neu, fs.orderBy("erstellt", "desc"), fs.limit(DU_MAX))); }
        catch (e) { if (!e || e.code !== "failed-precondition") throw e; duIndex = false; LB.duIndexFehlt = true; console.warn("Duelle: Index fehlt – lade alle.", e.message); }
      if (!s) s = await fs.getDocs(fs.query(duelle, meine));
      return s.docs.map(duDaten).sort((x, y) => y.erstellt - x.erstellt).slice(0, DU_MAX);
    };
    // 10.83 Live-Duelle: dieselbe Abfrage wie meineDuelle, aber dauerhaft beobachtet (onSnapshot). Kosten: beim Start wie ein Abruf,
    //       danach 1 Lesezugriff je geändertem Duell. Rückgabe = Funktion zum Beenden. Ohne Index (failed-precondition) wie meineDuelle alle laden.
    LB.duelleBeobachten = (pid, seitMs, cb, fehler) => {
      const meine = fs.where("teil", "array-contains", pid), neu = seitMs > 0 ? [fs.where("erstellt", ">", fs.Timestamp.fromMillis(seitMs))] : [];
      let stop = null, aus = false;
      const start = () => {
        const mitIndex = duIndex, q = mitIndex ? fs.query(duelle, meine, ...neu, fs.orderBy("erstellt", "desc"), fs.limit(DU_MAX)) : fs.query(duelle, meine);
        stop = fs.onSnapshot(q, snap => { if (!aus) cb(snap.docs.map(duDaten).sort((x, y) => y.erstellt - x.erstellt).slice(0, DU_MAX)); }, e => {
          if (mitIndex && e && e.code === "failed-precondition") { duIndex = false; LB.duIndexFehlt = true; if (!aus) start(); return; }
          if (!aus && fehler) fehler(e);
        });
      };
      LB.signIn().then(() => { if (!aus) start(); }, e => { if (!aus && fehler) fehler(e); });
      return () => { aus = true; if (stop) stop(); };
    };
    // 10.83 Vorbereitung „Kombi“ (noch ungenutzt): nur Duelle, die seit seitMs geändert wurden – braucht den Index duelle: teil (Arrays) + gz (aufsteigend)
    LB.duelleGeaendert = async (pid, seitMs) => (await fs.getDocs(fs.query(duelle, fs.where("teil", "array-contains", pid),
      fs.where("gz", ">", fs.Timestamp.fromMillis(seitMs)), fs.orderBy("gz"), fs.limit(DU_MAX)))).docs.map(duDaten);
    // 10.73: Bibeljahr-Link – Öffnung zählen (linkauf), Herkunft eines neuen Spielers (herkunft/{pid}), Auswertung nur für den Verwalter
    LB.linkAuf = async (o) => { await LB.signIn(); await fs.addDoc(fs.collection(db, "linkauf"), { q: String(o.q || "").slice(0, 12), c: String(o.c || "").slice(0, 8), neu: !!o.neu, z: fs.serverTimestamp() }); };
    LB.herkunftSetzen = async (pid, o) => { await LB.signIn(); await fs.setDoc(ref("herkunft", pid), { q: String(o.q || "").slice(0, 12), c: String(o.c || "").slice(0, 8), von: String(o.von || "").slice(0, 64), z: fs.serverTimestamp() }); };
    LB.linkStat = async () => {
      const [a, h] = await Promise.all([fs.getDocs(fs.collection(db, "linkauf")), fs.getDocs(fs.collection(db, "herkunft"))]);
      return { auf: a.docs.map(d => ({ id: d.id, ...d.data(), z: zeitMs(d.data().z) })), her: h.docs.map(d => ({ pid: d.id, ...d.data(), z: zeitMs(d.data().z) })) };
    };
    // 10.65: Duelle seit einem Zeitpunkt für den Jahresrückblick (die App fragt höchstens 1× am Tag, Ergebnis wird auf dem Gerät gemerkt)
    LB.duelleSeit = async (pid, seitMs, max = 400) => {
      const meine = fs.where("teil", "array-contains", pid); let s = null;
      if (duIndex) try { s = await fs.getDocs(fs.query(duelle, meine, fs.where("erstellt", ">", fs.Timestamp.fromMillis(seitMs)), fs.orderBy("erstellt", "desc"), fs.limit(max))); }
        catch (e) { if (!e || e.code !== "failed-precondition") throw e; duIndex = false; LB.duIndexFehlt = true; }
      if (!s) s = await fs.getDocs(fs.query(duelle, meine));
      return s.docs.map(duDaten).filter(d => d.erstellt > seitMs).sort((x, y) => y.erstellt - x.erstellt).slice(0, max);
    };
    // „Biblionär der Woche“ (6.40): eigene Sammlung biblionaer/{Woche}_{pid} = { pid, wk, p, name, av, fr, lv }
    // (nicht im Ranglisten-Eintrag, weil dessen Regel an der Grenze von 1000 Rechenschritten ist)
    const bibliothek = fs.collection(db, "biblionaer");
    const bibZeile = d => { const x = d.data(); return { id: x.pid, name: x.name, avatar: x.av, frame: x.fr, level: x.lv || 1, bwK: x.wk, bwP: x.p || 0, p: x.p || 0 }; };
    LB.bibWocheSetzen = async (e) => {
      await LB.signIn();
      const d = { pid: e.pid, wk: e.wk, p: e.p | 0, name: String(e.name || "").slice(0, 20), lv: Math.min(e.lv | 0 || 1, 1000), updated: fs.serverTimestamp() };
      if (e.av) d.av = String(e.av).slice(0, 20); if (e.fr) d.fr = String(e.fr).slice(0, 20);
      await fs.setDoc(ref("biblionaer", e.wk + "_" + e.pid), d);
    };
    LB.bibWoche = async (week) => (await fs.getDocs(fs.query(bibliothek, fs.where("wk", "==", week), fs.limit(200)))).docs.map(bibZeile);
    LB.gegnerListe = async () => aktiv((await fs.getDocs(fs.query(spieler, fs.orderBy("xp", "desc"), fs.limit(150)))).docs);

    // 9.0 Gemeinden: Liste legt nur der Verwalter an (Sammlung gemeinden); jeder Spieler ordnet sich über mitglied/{pid} einer Gemeinde zu
    LB.gemListe = async () => (await fs.getDocs(fs.collection(db, "gemeinden"))).docs.map(d => ({ id: d.id, ...d.data() }));
    const mitgliedDirekt = async () => (await fs.getDocs(fs.collection(db, "mitglied"))).docs.map(d => ({ id: d.id, g: d.data().g }));
    LB.mitgliedListe = mitgliedDirekt;
    LB.gemSetzen = async (pid, name, g, durch) => {
      await LB.signIn();
      let vorher = null; try { const d = await fs.getDoc(ref("mitglied", pid)); if (d.exists()) vorher = String(d.data().g || ""); } catch (e) {}
      await fs.setDoc(ref("mitglied", pid), { pid, name, g, updated: fs.serverTimestamp() });
      /* 9.28 Protokoll: jede Änderung der Zuordnung mit Server-Zeitstempel (Sammlung gemlog, nur der Verwalter liest) */
      if (vorher !== g) { try { await fs.addDoc(fs.collection(db, "gemlog"), { pid, name: String(name || "").slice(0, 20), von: vorher || "", nach: g, durch: durch === "verwalter" ? "verwalter" : "spieler", zeit: fs.serverTimestamp() }); } catch (e) {} }
    };
    /* 10.46: Gemeinde-Zuordnung eines einzelnen Spielers (1 Lesezugriff) – null, wenn es keine gibt */
    LB.mitgliedHolen = async (pid) => { const d = await fs.getDoc(ref("mitglied", pid)); return d.exists() ? String(d.data().g || "") || null : null; };
    LB.gemProtokoll = async (n) => (await fs.getDocs(fs.query(fs.collection(db, "gemlog"), fs.orderBy("zeit", "desc"), fs.limit(n || 300)))).docs.map(d => { const x = d.data(); return { id: d.id, pid: x.pid, name: x.name || "", von: x.von || "", nach: x.nach || "", durch: x.durch || "spieler", zeit: x.zeit && x.zeit.toMillis ? x.zeit.toMillis() : 0 }; });
    LB.gemAnlegen = async (id, name, ord, extra) => { await LB.signIn(); const d = { name, ord: ord | 0 }; if (extra && extra.pw) d.pw = String(extra.pw).slice(0, 30); if (extra && extra.logo) d.logo = String(extra.logo).slice(0, 30000); if (extra && extra.pruef) d.pruef = true; await fs.setDoc(ref("gemeinden", id), d); };
    // 9.11 Freischaltung: Anträge (antraege/{pid}), Freigaben je Gerät (freigabe/{uid}) und der Joker-Schlüssel (geheim/joker)
    LB.antragSenden = async (pid, name, g) => { await LB.signIn(); await fs.setDoc(ref("antraege", pid), { pid, name: String(name || "").slice(0, 20), g, status: "offen", zeit: fs.serverTimestamp() }); };
    LB.antragHolen = async (pid) => { const d = await fs.getDoc(ref("antraege", pid)); return d.exists() ? { id: d.id, ...d.data() } : null; };
    LB.antragListe = async () => (await fs.getDocs(fs.query(fs.collection(db, "antraege"), fs.limit(200)))).docs.map(d => { const x = d.data(); return { id: d.id, pid: x.pid, name: x.name || "", g: x.g || "", status: x.status || "offen", zeit: x.zeit && x.zeit.toMillis ? x.zeit.toMillis() : 0 }; });
    LB.antragAblehnen = async (pid) => { await LB.signIn(); await fs.updateDoc(ref("antraege", pid), { status: "abgelehnt" }); };
    LB.antragLoeschen = async (pid) => { await LB.signIn(); await fs.deleteDoc(ref("antraege", pid)); };
    LB.freigabeSetzen = async (uids, g, pid) => { await LB.signIn(); for (const u of uids) await fs.setDoc(ref("freigabe", u), { g, pid, zeit: fs.serverTimestamp() }); };
    /* 10.266: Ein Gerät im Profil eines bestätigten Mitglieds trägt seine Freigabe selbst ein (prüft die Regel „freigabe“; mit alten Regeln: permission-denied) */
    LB.freigabeSelbst = async (g, pid) => { await LB.signIn(); await fs.setDoc(ref("freigabe", LB.uid), { g, pid, zeit: fs.serverTimestamp() }); };
    LB.freigabeEntfernen = async (uids) => { await LB.signIn(); for (const u of uids) await fs.deleteDoc(ref("freigabe", u)); };
    LB.jokerSchluessel = async () => { await LB.signIn(); const d = await fs.getDoc(ref("geheim", "joker")); return d.exists() ? String(d.data().k || "") : ""; };
    LB.jokerSchluesselSetzen = async (k) => { await LB.signIn(); await fs.setDoc(ref("geheim", "joker"), { k: String(k).slice(0, 120) }); };
    // 9.11 Gespräche zwischen Verwalter und einzelnen Spielern (Sammlung dialoge): von = "dev" (Verwalter) oder "spieler"
    const dlgZeile = d => { const x = d.data(); return { id: d.id, pid: x.pid, name: x.name || "", von: x.von, text: x.text || "", zeit: x.zeit && x.zeit.toMillis ? x.zeit.toMillis() : 0 }; };
    LB.dialogHolen = async (pid) => (await fs.getDocs(fs.query(fs.collection(db, "dialoge"), fs.where("pid", "==", pid), fs.limit(200)))).docs.map(dlgZeile).sort((a, b) => a.zeit - b.zeit);
    // 10.104: alle Gespräche (nur Verwalter) inkrementell wie das Feedback – vorher bis zu 400 Lesezugriffe bei jedem Start
    const dlgInk = inkListe("bq-dlgliste", async (seit) => {
      const q = seit ? fs.query(fs.collection(db, "dialoge"), fs.where("zeit", ">", fs.Timestamp.fromMillis(seit)), fs.orderBy("zeit", "desc"), fs.limit(400))
                     : fs.query(fs.collection(db, "dialoge"), fs.limit(400));
      return (await fs.getDocs(q)).docs.map(dlgZeile);
    }, 400);
    LB.dialogAlle = async (frisch) => (await dlgInk(frisch)).slice().sort((a, b) => a.zeit - b.zeit);
    LB.dialogSenden = async (pid, name, von, text) => { await LB.signIn(); const r = await fs.addDoc(fs.collection(db, "dialoge"), { pid, name: String(name || "").slice(0, 20), von, text: String(text).slice(0, 1000), zeit: fs.serverTimestamp() }); if (von === "spieler") anstupsen("dialog", r.id); };
    // 10.36 Live-Beobachtung des eigenen Gesprächs: kostet beim Öffnen so viel wie ein Abruf, danach nur 1 Lesezugriff je neuer Nachricht
    LB.dialogBeobachten = (pid, cb, fehler) => fs.onSnapshot(fs.query(fs.collection(db, "dialoge"), fs.where("pid", "==", pid), fs.limit(200)),
      snap => cb(snap.docs.map(dlgZeile).sort((a, b) => a.zeit - b.zeit)), e => { if (fehler) fehler(e); });
    LB.dialogLoeschen = async (id) => { await LB.signIn(); await fs.deleteDoc(ref("dialoge", id)); dlgInk.aendern(l => l.filter(m => m.id !== id)); };
    LB.gemLoeschen = async (id) => { await LB.signIn(); await fs.deleteDoc(ref("gemeinden", id)); };

    // 9.7 Nachrichten des Entwicklers an die Spieler (Patchnotes u. Ä.): nur der Verwalter schreibt, angemeldete Spieler lesen
    const nachZeile = d => { const x = d.data(); return { id: d.id, art: x.art || "info", titel: x.titel || "", text: x.text || "", g: x.g || "alle", ver: x.ver || "", zeit: x.zeit && x.zeit.toMillis ? x.zeit.toMillis() : 0 }; };
    // 10.84: Nachrichten auf dem Gerät merken und nur neuere nachladen (ohne Neuigkeit 1 Lesezugriff statt bis zu 30).
    //        Einmal am Tag (oder frisch = true) wird die ganze Liste geholt – so verschwinden vom Verwalter gelöschte Nachrichten.
    const NACH_KEY = "bq-nachliste", NACH_VOLL = 24 * 36e5;
    LB.nachrichtenListe = async (frisch) => {
      let c = null; try { c = JSON.parse(localStorage.getItem(NACH_KEY) || "null"); } catch (e) {}
      const voll = frisch || !c || !Array.isArray(c.d) || Date.now() - (c.v || 0) > NACH_VOLL;
      let d;
      if (voll) d = (await fs.getDocs(fs.query(fs.collection(db, "nachrichten"), fs.orderBy("zeit", "desc"), fs.limit(30)))).docs.map(nachZeile);
      else {
        const max = Math.max(0, ...c.d.map(n => n.zeit || 0));
        const neu = (await fs.getDocs(fs.query(fs.collection(db, "nachrichten"), fs.where("zeit", ">", fs.Timestamp.fromMillis(max)), fs.orderBy("zeit", "desc"), fs.limit(30)))).docs.map(nachZeile);
        const ids = new Set(neu.map(n => n.id)); d = neu.concat(c.d.filter(n => !ids.has(n.id))).sort((a, b) => b.zeit - a.zeit).slice(0, 30);
      }
      try { localStorage.setItem(NACH_KEY, JSON.stringify({ v: voll ? Date.now() : c.v, d })); } catch (e) {}
      return d;
    };
    LB.nachrichtSenden = async (n) => { await LB.signIn(); const d = { art: n.art === "patch" ? "patch" : "info", titel: String(n.titel).slice(0, 60), text: String(n.text).slice(0, 2000), g: String(n.g || "alle").slice(0, 30), zeit: fs.serverTimestamp() }; if (n.ver) d.ver = String(n.ver).slice(0, 20); await fs.addDoc(fs.collection(db, "nachrichten"), d); };
    LB.nachrichtLoeschen = async (id) => { await LB.signIn(); await fs.deleteDoc(ref("nachrichten", id)); };

    // 9.52 Zwischenspeicher (localStorage, übersteht Neuladen): große Listen nur in Abständen vom Server holen.
    // Firestore-Zeitstempel werden als {__ts} gespeichert und beim Lesen wieder mit toMillis() versehen.
    const zsAus = v => Array.isArray(v) ? v.map(zsAus) : v && typeof v === "object" ? (v.toMillis ? { __ts: v.toMillis() } : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, zsAus(x)]))) : v;
    const zsEin = v => Array.isArray(v) ? v.map(zsEin) : v && typeof v === "object" ? ("__ts" in v ? { toMillis: () => v.__ts, seconds: Math.floor(v.__ts / 1000) } : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, zsEin(x)]))) : v;
    const ZS = "bq-zs2:";
    const zsHolen = (k, ttl) => { try { const c = JSON.parse(localStorage.getItem(ZS + k) || "null"); if (c && Date.now() - c.t < ttl && Array.isArray(c.d)) return zsEin(c.d); } catch (e) {} return null; };
    const zsMerken = (k, d) => { try { localStorage.setItem(ZS + k, JSON.stringify({ t: Date.now(), d: zsAus(d) })); } catch (e) { zsLeeren(); } };
    const zsWeg = (...namen) => { try { Object.keys(localStorage).filter(k => k.startsWith(ZS) && (!namen.length || namen.some(n => k.slice(ZS.length).startsWith(n)))).forEach(k => localStorage.removeItem(k)); } catch (e) {} };
    const zsLeeren = () => zsWeg();
    try { Object.keys(localStorage).filter(k => k.startsWith("bq-zs:")).forEach(k => localStorage.removeItem(k)); } catch (e) {} // alter Speicher (9.52-Entwurf)
    LB.zsLeeren = zsLeeren;
    const MIN = 60000;
    const zwischen = (name, ttl) => {
      const f = LB[name]; if (!f) return;
      LB[name] = async (frisch) => {
        if (!frisch) { const c = zsHolen(name, ttl); if (c) return c; }
        const d = await f(frisch); zsMerken(name, d); return d;
      };
    };
    // Spielerliste 30 Min. (9.53; daraus auch Gegnerliste und alle Ranglisten), Gemeinden/Mitglieder/Nachrichten 60 Min., Advent 15 Min., Verwalter-Listen 30 Min. (nicht zeitkritisch)
    Object.entries({ alleSpieler: 30, alleSpielerVoll: 30, mitgliedListe: 60, gemListe: 60, nachrichtenListe: 60, bethListe: 15,
      antragListe: 30, xpListe: 30 }) /* 10.104: feedbackListe/dialogAlle laden selbst nur Neues (inkListe) */.forEach(([n, m]) => zwischen(n, m * MIN));
    // Nach eigenen Änderungen die betroffene Liste neu holen, damit man sie sofort sieht
    const nachher = (name, ...listen) => { const f = LB[name]; if (!f) return; LB[name] = async (...a) => { const r = await f(...a); zsWeg(...listen); return r; }; };
    nachher("antragSenden", "antragListe"); nachher("antragAblehnen", "antragListe"); nachher("antragLoeschen", "antragListe");
    nachher("freigabeSetzen", "antragListe", "mitgliedListe"); nachher("freigabeEntfernen", "mitgliedListe");
    nachher("geraeteEntfernen", "alleSpieler");
    nachher("gemSetzen", "mitgliedListe"); nachher("gemAnlegen", "gemListe"); nachher("gemLoeschen", "gemListe", "mitgliedListe");
    nachher("nachrichtSenden", "nachrichtenListe"); nachher("nachrichtLoeschen", "nachrichtenListe"); ["nachrichtSenden", "nachrichtLoeschen"].forEach(n => { const f = LB[n]; LB[n] = async (...x) => { const r = await f(...x); try { localStorage.removeItem(NACH_KEY); } catch (e) {} return r; }; });
    nachher("bibWocheSetzen", "rl:bibWoche"); nachher("verwalterZusammenfuehren", "alleSpieler", "rl:"); /* „alleSpieler“ trifft auch alleSpielerVoll (gleicher Anfang) */
    // 9.56: Gemeinde-Zuordnungen kommen aus der Sammel-Rangliste (kein eigener Abruf); „frisch“ (Verwalter) und ohne Sammel-Rangliste direkt
    // 10.104: Auch der Verwalter nimmt die Zuordnungen aus der Sammel-Rangliste (vorher las jede Verwalter-Seite die ganze Sammlung mitglied).
    //   Damit eigene Zuordnungen sofort sichtbar sind, obwohl die Sammel-Rangliste bis ~1 Std. alt ist, merkt sich das Gerät sie 3 Std. (bq-gemlokal)
    //   und legt sie über die Liste.
    const GEM_LOKAL = "bq-gemlokal", GEM_LOKAL_MS = 3 * 36e5;
    const gemLokal = () => { try { const o = JSON.parse(localStorage.getItem(GEM_LOKAL) || "{}") || {}; Object.keys(o).forEach(k => { if (!(Date.now() - (o[k].t || 0) < GEM_LOKAL_MS)) delete o[k]; }); return o; } catch (e) { return {}; } };
    const gemSetzen0 = LB.gemSetzen;
    LB.gemSetzen = async (pid, name, g, durch) => { const r = await gemSetzen0(pid, name, g, durch); try { const o = gemLokal(); o[pid] = { g, t: Date.now() }; localStorage.setItem(GEM_LOKAL, JSON.stringify(o)); } catch (e) {} return r; };
    const mitglied0 = LB.mitgliedListe;
    LB.mitgliedListe = async (frisch) => {
      let l = null;
      if (!frisch) { try { const alle = await LB.alleSpieler(); if (LB.sammel) l = alle.filter(r => r.g).map(r => ({ id: r.id, g: r.g })); } catch (e) {} }
      if (!l) return mitglied0(frisch);
      const o = gemLokal(), ids = Object.keys(o); if (!ids.length) return l;
      return l.filter(x => !o[x.id]).concat(ids.map(id => ({ id, g: o[id].g })));
    };
    // Gegnerliste = die 150 Spieler mit den meisten XP aus der gemeinsamen Spielerliste (keine eigene Abfrage mehr)
    LB.gegnerListe = async (frisch) => (await LB.alleSpieler(frisch)).slice().sort((a, b) => (b.xp || 0) - (a.xp || 0)).slice(0, 150);

    // Ranglisten (bis 9.51 Live-Listen mit onSnapshot – jeder Wechsel der Rangliste las bis zu 500 Dokumente neu, jede Änderung
    // eines Spielers ging an alle offenen Listen). Jetzt: einmal lesen, 5 Minuten merken; der eigene Eintrag wird mit dem
    // zuletzt gesendeten Stand überlagert, damit man den eigenen Fortschritt sofort sieht.
    const FELD = { gesamt: "xp", kette_bibel: "bestChain", kette_at: "chainAT", kette_nt: "chainNT", kette_rueck: "chainRueck", treue: "t28", bewaehrt: "bew", abzeichen: "badges", blitz: "blitz", combo: "combo", duSiege: "duS", duSpiele: "duG", bibRekord: "bib" };
    let eigen = null;
    const push0 = LB.push; LB.push = async (pid, data, opts) => { const r = await push0(pid, data, opts); eigen = { pid, d: data }; return r; };
    LB.eigenMerken = (pid, data) => { eigen = { pid, d: data }; };  // 9.55: eigener Fortschritt in den Ranglisten, auch wenn seltener gespeichert wird
    const RL_TTL = 15 * MIN; /* 9.53: Biblionär-Woche */
    LB.watch = (kind, week, cb, onErr) => {
      let weg = false;
      const k = "rl:" + kind + ":" + (kind === "woche" || kind === "bibWoche" ? week : "");
      const geben = rows => {
        if (weg) return;
        if (eigen && kind !== "bibWoche") {
          const e = eigen, mitDabei = kind !== "woche" || e.d.week === week;
          rows = rows.map(r => r.id === e.pid ? Object.assign({}, r, e.d) : r);
          if (mitDabei && !rows.some(r => r.id === e.pid)) rows = rows.concat([Object.assign({ id: e.pid }, e.d)]);
        }
        cb(rows);
      };
      const c = kind === "bibWoche" ? zsHolen(k, RL_TTL) : null;
      if (c) setTimeout(() => geben(c), 0);
      else (async () => {
        try {
          let rows;
          if (kind === "bibWoche") {
            /* 10.84: aus der Sammel-Rangliste (0 Lesezugriffe), eigener neuester Stand aus dem Spielstand; ohne frische Daten direkt wie früher */
            const ex = await sammelExtra(), w = ex && ex.bib && ex.bib[week];
            if (w) {
              const alle = await LB.alleSpieler(), nach = new Map(alle.map(r => [r.id, r]));
              rows = Object.entries(w).map(([pid, p]) => { const r = nach.get(pid) || {}; return { id: pid, name: r.name || "?", avatar: r.avatar, frame: r.frame, level: r.level || 1, bwK: week, bwP: p, p }; });
              try { const ich = typeof S !== "undefined" && S.pid && S.lbName ? S : null;
                const p = ich ? (week === "gesamt" ? ich.bibSpiele | 0 : week === ich.bwK ? ich.bwP | 0 : 0) : 0;
                if (p > 0) { const e = rows.find(r => r.id === ich.pid); if (e) { e.p = e.bwP = Math.max(e.p, p); } else rows.push({ id: ich.pid, name: ich.lbName, avatar: ich.avatar, frame: ich.frame, level: (nach.get(ich.pid) || {}).level || 1, bwK: week, bwP: p, p }); } } catch (e) {}
            } else rows = (await fs.getDocs(fs.query(bibliothek, fs.where("wk", "==", week), fs.limit(200)))).docs.map(bibZeile);
          }
          else { /* aus der gemeinsamen Spielerliste (eine Abfrage für alle Ranglisten) – wie die Datenbank-Sortierung: nur Einträge mit dem Feld */
            const f = FELD[kind] || "xp", alle = await LB.alleSpieler();
            rows = kind === "woche" ? alle.filter(r => r.week === week) : kind === "album" || kind === "albumWoche" ? alle.filter(r => r.ab || r.gl || r.ax) /* 10.2: sortiert die App */ : alle.filter(r => r[f] !== undefined).sort((a, b) => (b[f] || 0) - (a[f] || 0)).slice(0, 100);
          }
          if (kind === "bibWoche") zsMerken(k, rows); geben(rows);
        } catch (e) { if (!weg && onErr) onErr(e); }
      })();
      return () => { weg = true; };
    };

    LB.ok = true;
    dispatchEvent(new Event("lb-ready"));
  } catch (e) {
    LB.error = "offline";
    dispatchEvent(new Event("lb-ready"));
  }
}
