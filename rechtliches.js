/* 10.113 Datenschutz und Impressum – EIN Text für zwei Stellen:
   in der App (Profil → „Datenschutz · Impressum“, Ansicht VIEWS.recht in spiel.js) und als eigene Seite datenschutz.html
   (diese Adresse kommt in den Store-Eintrag bei Google Play / Apple).
   Angaben in RECHT ändern, wenn sich Anschrift oder Kontakt ändern. Platzhalter in [eckigen Klammern] werden gelb markiert. */
const RECHT = {
  name: "Freie Baptistengemeinde Eichstätt e. V.",
  register: "Registergericht: Amtsgericht Ingolstadt, Registernummer: VR 200959",
  vertreten: "Vertreten durch: Michael Kauselmann",
  strasse: "Sollnau 23",
  ort: "85072 Eichstätt",
  mail: "datenschutz@freie-baptisten-eichstaett.de",
  stand: "12. Dezember 2026"
};

function rechtHtml() {
  const e = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const w = t => /^\[.*\]$/.test(t) ? `<mark class="re-platz">${e(t)}</mark>` : e(t);
  const mail = /^\[.*\]$/.test(RECHT.mail) ? w(RECHT.mail) : `<a href="mailto:${e(RECHT.mail)}">${e(RECHT.mail)}</a>`;
  const adr = `${w(RECHT.name)}<br>${w(RECHT.strasse)}<br>${w(RECHT.ort)}<br>E-Mail: ${mail}`;
  const vertr = RECHT.vertreten ? `<br>${w(RECHT.vertreten)}` : "", reg = RECHT.register ? `<br>${w(RECHT.register)}` : "";
  return `<section class="re-teil" id="impressum">
  <h2>Impressum</h2>
  <p>Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG):</p>
  <p>${adr}${vertr}${reg}</p>
  <p>Verantwortlich für den Inhalt nach § 18 Abs. 2 Medienstaatsvertrag: ${w((RECHT.vertreten || RECHT.name).replace(/^Vertreten durch:\s*/, ""))}, Anschrift wie oben.</p>
  <p>Bibelbuch-Quest ist ein kostenloses Lernspiel der Freien Baptisten Eichstätt für die Gemeinde und befreundete Gemeinden – ohne Werbung und ohne Verkäufe.</p>
  <p>Bibelverse: Schlachter 2000 © Genfer Bibelgesellschaft. Das Lied „In des Alten Bundes Schriften“ ist gemeinfrei.</p>
</section>
<section class="re-teil" id="datenschutz">
  <h2>Datenschutzerklärung</h2>
  <p class="re-stand">Stand: ${e(RECHT.stand)}</p>

  <h3>1. Wer ist verantwortlich?</h3>
  <p>${adr}${vertr}</p>

  <h3>2. Das Wichtigste in Kürze</h3>
  <ul>
    <li>Du brauchst kein Konto mit E-Mail oder Passwort. Die App kennt dich nur unter deinem selbst gewählten Spitznamen.</li>
    <li>Es gibt keine Werbung, keine Werbe-Cookies und keine Analyse-Dienste.</li>
    <li>Dein Spitzname und deine Spielwerte sind in den Ranglisten für andere Spieler sichtbar. Wähle deshalb einen Spitznamen, der nicht deinen vollen Namen verrät, wenn du das nicht möchtest.</li>
    <li>Du kannst dein Profil mit allen Daten jederzeit selbst löschen: Profil → „Profil und Daten löschen“.</li>
  </ul>

  <h3>3. Welche Daten werden verarbeitet?</h3>
  <ul>
    <li><b>Auf deinem Gerät</b> (Browser-Speicher): dein Spielstand, Einstellungen und ein Offline-Speicher der App. Diese Daten verlassen dein Gerät nur so, wie unten beschrieben.</li>
    <li><b>Anonyme Gerätekennung:</b> Sobald du in der Rangliste mitspielst, meldet sich die App anonym bei Google Firebase an. Dabei entsteht eine zufällige Kennung ohne Namen, E-Mail oder Telefonnummer.</li>
    <li><b>Ranglisten-Eintrag</b> (für alle Spieler sichtbar): Spitzname, Avatar und Rahmen, Level, XP, Abzeichen, Rekorde, Spieltage, Sammelalbum-Stand, Biblionär-Punkte und – falls du beitrittst – deine Gemeinde.</li>
    <li><b>Online-Sicherung deines Spielstands</b> (nur für deine Geräte lesbar), damit du auf mehreren Geräten weiterspielen kannst und nach einem Gerätewechsel nichts verlierst.</li>
    <li><b>Duelle:</b> Spitznamen und Ergebnisse beider Spieler – sichtbar für die Beteiligten.</li>
    <li><b>Schutz vor Missbrauch:</b> ein Protokoll, wofür es XP gab (Spielart, Zeit, App-Version), und Einmal-Merker (z. B. „Schatztruhe heute geöffnet“). Lesen darf das nur der Verantwortliche.</li>
    <li><b>Feedback, Nachrichten und Meldungen</b>, die du in der App schreibst – mit Spitzname, App-Version und einer kurzen Gerätebeschreibung (z. B. „Android · Chrome“). Dazu zählen auch automatische Fehlerberichte bei Abstürzen und gemeldete Spitznamen.</li>
    <li><b>Einladungs-Links:</b> Öffnet jemand deinen geteilten Link, wird ein Kürzel deines Profils gezählt – ohne IP-Adresse.</li>
    <li><b>Technische Zugriffsdaten:</b> Beim Laden der App und bei jeder Verbindung verarbeiten die unten genannten Anbieter technisch nötig deine IP-Adresse, Uhrzeit und Browser-Kennung.</li>
  </ul>

  <h3>4. Wofür und auf welcher Grundlage?</h3>
  <p>Damit die App mit Ranglisten, Duellen und Spielstand-Sicherung funktioniert (Art. 6 Abs. 1 lit. b DSGVO – Nutzung der App, die du gewählt hast) und damit sie sicher, fair und fehlerfrei läuft (Art. 6 Abs. 1 lit. f DSGVO – berechtigtes Interesse an Betrieb, Fehlersuche und Schutz vor Missbrauch). Daten im Browser-Speicher deines Geräts sind für die App technisch nötig (§ 25 Abs. 2 TDDDG).</p>

  <h3>5. Welche Dienste helfen dabei?</h3>
  <ul>
    <li><b>GitHub Pages</b> (GitHub Inc., USA) liefert die App-Dateien aus. Dabei fallen technische Zugriffsdaten an.</li>
    <li><b>Google Firebase</b> (Google Ireland Ltd., Irland): anonyme Anmeldung und Datenbank. Die Datenbank liegt in Rechenzentren in Europa. Die Programmbibliothek wird von Servern von Google geladen.</li>
    <li><b>Cloudflare Workers</b> (Cloudflare Inc., USA): ein kleiner Vermittler, der neue Meldungen weitergibt und Ranglisten zusammenfasst. Er bekommt von der App nur eine Dokument-Nummer.</li>
    <li><b>Slack</b> (Slack Technologies, USA): Feedback, Nachrichten an den Entwickler, Fehlerberichte und gemeldete Spitznamen kommen dort beim Verantwortlichen an, damit er antworten kann.</li>
    <li><b>GitHub Actions</b> (GitHub Inc., USA) fasst die Ranglisten regelmäßig zusammen.</li>
  </ul>
  <p>Bei Anbietern in den USA kann es sein, dass Daten in die USA übertragen werden. Diese Anbieter stützen sich auf das EU-US Data Privacy Framework bzw. auf EU-Standardvertragsklauseln.</p>

  <h3>6. Wie lange werden Daten gespeichert?</h3>
  <p>Bis du dein Profil löschst. Danach entfernt die App deine Daten auf dem Server, in der Regel innerhalb einer Stunde; aus der zusammengefassten Rangliste spätestens nach 24 Stunden. In Duellen anderer Spieler erscheinst du danach nur noch als „Gelöschter Spieler“. Daten im Browser-Speicher deines Geräts löscht die App dabei sofort; du kannst sie auch selbst über die Browser-Einstellungen löschen.</p>

  <h3>7. Kinder</h3>
  <p>Bibelbuch-Quest ist für die ganze Gemeinde gedacht. Kinder unter 16 Jahren sollten die App nur mit Erlaubnis ihrer Eltern nutzen. Eltern können das Profil ihres Kindes jederzeit in der App löschen oder sich an den Verantwortlichen wenden.</p>

  <h3>8. Deine Rechte</h3>
  <p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO). Schreib dazu einfach an die oben genannte Adresse – gib dabei deinen Spitznamen an. Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Bayerischen Landesamt für Datenschutzaufsicht (Promenade 18, 91522 Ansbach, www.lda.bayern.de).</p>

  <h3>9. Spitznamen melden</h3>
  <p>Ist dir ein Spitzname anstößig oder verletzend, kannst du ihn im Profil des Spielers melden. Die Meldung geht an den Verantwortlichen, der den Namen ändern oder das Profil entfernen kann.</p>
</section>`;
}
