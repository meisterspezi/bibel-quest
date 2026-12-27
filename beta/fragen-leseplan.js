/* Quiz zum Bibelleseplan (leseplan.js), Schlachter 2000. Je Kapitel 5 Fragen, a[0] ist die richtige Antwort, die App mischt.
   Weitere Kapitel in der Reihenfolge des Plans ergänzen und LP_FRAGEN_BIS in leseplan.js erhöhen. */
const LESEPLAN_FRAGEN = {
  "Markus 1": [
    { f: "Womit war Johannes der Täufer bekleidet?", a: ["Mit Kamelhaaren", "Mit Schafwolle", "Mit feinem Leinen", "Mit Purpur"], ref: "Markus 1,6" },
    { f: "Was geschah, als Jesus nach der Taufe aus dem Wasser stieg?", a: ["Der Geist kam wie eine Taube auf ihn herab", "Die Sonne wurde finster", "Ein Regenbogen erschien", "Die Erde bebte"], ref: "Markus 1,10" },
    { f: "Was taten Simon und Andreas, als Jesus sie rief?", a: ["Sie verließen ihre Netze und folgten ihm nach", "Sie baten um einen Tag Bedenkzeit", "Sie holten zuerst ihren Vater", "Sie fuhren auf den See hinaus"], ref: "Markus 1,18" },
    { f: "Warum staunten die Leute in Kapernaum über die Lehre Jesu?", a: ["Er lehrte wie einer, der Vollmacht hat", "Er sprach in fremden Sprachen", "Er las sehr lange aus der Schrift vor", "Er lehrte genau wie die Schriftgelehrten"], ref: "Markus 1,22" },
    { f: "Was tat Jesus am Morgen, als es noch sehr dunkel war?", a: ["Er ging an einen einsamen Ort und betete", "Er ging fischen", "Er ging in die Synagoge", "Er zog nach Jerusalem"], ref: "Markus 1,35" }
  ],
  "Markus 2": [
    { f: "Wie kam der Gelähmte zu Jesus?", a: ["Durch das geöffnete Dach", "Durch ein Fenster", "Auf einem Esel", "In einem Boot"], ref: "Markus 2,4" },
    { f: "Was sagte Jesus zuerst zu dem Gelähmten?", a: ["Deine Sünden sind dir vergeben", "Steh auf und geh heim", "Zeige dich dem Priester", "Wasche dich im Teich"], ref: "Markus 2,5" },
    { f: "Wo saß Levi, als Jesus ihn rief?", a: ["An der Zollstätte", "In der Synagoge", "Unter einem Feigenbaum", "In einem Boot"], ref: "Markus 2,14" },
    { f: "Wen zu berufen ist Jesus nach seinen eigenen Worten gekommen?", a: ["Sünder zur Buße", "Gerechte", "Schriftgelehrte", "Könige"], ref: "Markus 2,17" },
    { f: "Was taten die Jünger am Sabbat, als sie durch die Kornfelder gingen?", a: ["Sie streiften Ähren ab", "Sie säten Weizen", "Sie banden Garben", "Sie zertraten das Korn"], ref: "Markus 2,23" }
  ],
  "Markus 3": [
    { f: "Was heilte Jesus am Sabbat in der Synagoge?", a: ["Eine verdorrte Hand", "Blinde Augen", "Ein taubes Ohr", "Einen lahmen Fuß"], ref: "Markus 3,1–5" },
    { f: "Wie viele Jünger bestimmte Jesus, damit sie bei ihm seien?", a: ["Zwölf", "Sieben", "Zehn", "Siebzig"], ref: "Markus 3,14" },
    { f: "Welchen Beinamen gab Jesus dem Simon?", a: ["Petrus", "Boanerges", "Barnabas", "Kananäus"], ref: "Markus 3,16" },
    { f: "Durch wen trieb Jesus nach der Behauptung der Schriftgelehrten die Dämonen aus?", a: ["Durch den Obersten der Dämonen", "Durch Elia", "Durch einen Engel", "Durch Johannes den Täufer"], ref: "Markus 3,22" },
    { f: "Wer ist nach den Worten Jesu sein Bruder, seine Schwester und seine Mutter?", a: ["Wer den Willen Gottes tut", "Wer aus Nazareth stammt", "Wer viel Geld spendet", "Wer das Gesetz auswendig kennt"], ref: "Markus 3,35" }
  ],
  "Markus 4": [
    { f: "Was geschah mit dem Samen, der an den Weg fiel?", a: ["Die Vögel fraßen ihn auf", "Die Dornen erstickten ihn", "Das Wasser spülte ihn fort", "Er brachte dreißigfach Frucht"], ref: "Markus 4,4" },
    { f: "Wofür steht der Same im Gleichnis vom Sämann?", a: ["Für das Wort", "Für das Geld", "Für die Engel", "Für das Gesetz des Kaisers"], ref: "Markus 4,14" },
    { f: "Womit vergleicht Jesus das Reich Gottes?", a: ["Mit einem Senfkorn", "Mit einem Weinstock", "Mit einem Feigenblatt", "Mit einem Palmzweig"], ref: "Markus 4,30–31" },
    { f: "Was tat Jesus während des Sturms auf dem See?", a: ["Er schlief", "Er ruderte", "Er sang", "Er fischte"], ref: "Markus 4,38" },
    { f: "Was fragte Jesus die Jünger, nachdem es still geworden war?", a: ["Was seid ihr so furchtsam?", "Wo sind eure Netze?", "Warum habt ihr nicht gerudert?", "Wollt ihr umkehren?"], ref: "Markus 4,40" }
  ],
  "Markus 5": [
    { f: "Wo hatte der Besessene im Gebiet der Gadarener seine Wohnung?", a: ["In den Gräbern", "In einer Synagoge", "In einem Boot", "In einem Weinberg"], ref: "Markus 5,3" },
    { f: "Welchen Namen nannte der unreine Geist?", a: ["Legion", "Beelzebul", "Barabbas", "Bartimäus"], ref: "Markus 5,9" },
    { f: "In welche Tiere fuhren die unreinen Geister?", a: ["In Schweine", "In Schafe", "In Esel", "In Hunde"], ref: "Markus 5,13" },
    { f: "Was berührte die Frau, die seit zwölf Jahren Blutfluss hatte?", a: ["Das Gewand Jesu", "Die Hand Jesu", "Den Stab des Petrus", "Den Vorhang im Tempel"], ref: "Markus 5,25–27" },
    { f: "Wer war Jairus?", a: ["Ein Oberster der Synagoge", "Ein römischer Hauptmann", "Ein Zöllner", "Ein Fischer"], ref: "Markus 5,22" }
  ],
  "Markus 6": [
    { f: "Welchen Beruf hatte Jesus nach den Worten der Leute in seiner Vaterstadt?", a: ["Zimmermann", "Fischer", "Zeltmacher", "Hirte"], ref: "Markus 6,3" },
    { f: "Wie sandte Jesus die Zwölf aus?", a: ["Je zwei und zwei", "Alle zusammen", "Jeden allein", "In drei Gruppen"], ref: "Markus 6,7" },
    { f: "Was forderte die Tochter der Herodias von König Herodes?", a: ["Das Haupt Johannes des Täufers", "Die Hälfte des Königreichs", "Ein goldenes Kleid", "Die Freilassung eines Gefangenen"], ref: "Markus 6,24–25" },
    { f: "Wie viele Körbe mit Brocken blieben bei der Speisung der Fünftausend übrig?", a: ["Zwölf", "Fünf", "Sieben", "Zwei"], ref: "Markus 6,43" },
    { f: "Wofür hielten die Jünger Jesus, als er auf dem See ging?", a: ["Für ein Gespenst", "Für einen Engel", "Für Elia", "Für einen Fischer"], ref: "Markus 6,49" }
  ],
  "Markus 7": [
    { f: "Was bemängelten die Pharisäer an den Jüngern Jesu?", a: ["Sie aßen mit ungewaschenen Händen", "Sie fasteten zu oft", "Sie beteten zu laut", "Sie zahlten keine Steuern"], ref: "Markus 7,2–5" },
    { f: "Welches Gebot umgingen die Pharisäer mit dem „Korban“?", a: ["Vater und Mutter zu ehren", "Den Sabbat zu heiligen", "Nicht zu stehlen", "Kein falsches Zeugnis zu reden"], ref: "Markus 7,10–13" },
    { f: "Was verunreinigt den Menschen nach den Worten Jesu?", a: ["Was aus dem Menschen herauskommt", "Was er isst", "Was er anfasst", "Was er trinkt"], ref: "Markus 7,15" },
    { f: "Woher stammte die Frau, die für ihre Tochter bat?", a: ["Aus Syrophönizien", "Aus Judäa", "Aus Rom", "Aus Ägypten"], ref: "Markus 7,26" },
    { f: "Was bedeutet das Wort „Ephata“?", a: ["Tu dich auf!", "Steh auf!", "Sei still!", "Folge mir nach!"], ref: "Markus 7,34" }
  ],
  "Markus 8": [
    { f: "Wie viele Brote hatten die Jünger bei der Speisung der Viertausend?", a: ["Sieben", "Fünf", "Zwei", "Zwölf"], ref: "Markus 8,5" },
    { f: "Vor welchem Sauerteig warnte Jesus die Jünger?", a: ["Vor dem der Pharisäer und des Herodes", "Vor dem der Römer", "Vor dem der Fischer", "Vor dem der Samariter"], ref: "Markus 8,15" },
    { f: "Was sah der Blinde von Bethsaida zuerst, als er wieder sehen konnte?", a: ["Leute, als sähe er wandelnde Bäume", "Ein helles Licht am Himmel", "Nur das Gesicht Jesu", "Den Tempel in Jerusalem"], ref: "Markus 8,24" },
    { f: "Was antwortete Petrus auf die Frage, wer Jesus sei?", a: ["Du bist der Christus!", "Du bist Elia!", "Du bist Johannes der Täufer!", "Du bist ein Schriftgelehrter!"], ref: "Markus 8,29" },
    { f: "Was soll tun, wer Jesus nachkommen will?", a: ["Sich selbst verleugnen und sein Kreuz auf sich nehmen", "Nach Jerusalem ziehen", "Vierzig Tage fasten", "Alle Schriften auswendig lernen"], ref: "Markus 8,34" }
  ],
  "Markus 9": [
    { f: "Welche beiden Männer erschienen auf dem Berg und redeten mit Jesus?", a: ["Elia und Mose", "David und Salomo", "Abraham und Isaak", "Jesaja und Jeremia"], ref: "Markus 9,4" },
    { f: "Was sagte die Stimme aus der Wolke?", a: ["Dies ist mein geliebter Sohn; auf ihn sollt ihr hören!", "Baut mir hier drei Hütten!", "Fürchtet euch nicht!", "Geht hin in alle Welt!"], ref: "Markus 9,7" },
    { f: "Was rief der Vater des kranken Jungen?", a: ["Ich glaube, Herr; hilf mir, loszukommen von meinem Unglauben!", "Herr, lehre uns beten!", "Herr, wohin sollen wir gehen?", "Herr, ich habe gesündigt!"], ref: "Markus 9,24" },
    { f: "Worüber hatten die Jünger auf dem Weg gesprochen?", a: ["Wer der Größte sei", "Wer das Essen kauft", "Wohin sie gehen sollten", "Wer Jesus verraten werde"], ref: "Markus 9,34" },
    { f: "Wen stellte Jesus mitten unter die Jünger?", a: ["Ein Kind", "Einen Schriftgelehrten", "Eine Witwe", "Einen Hirten"], ref: "Markus 9,36" }
  ],
  "Markus 10": [
    { f: "Worüber wollten die Pharisäer Jesus mit einer Frage versuchen?", a: ["Über die Ehescheidung", "Über die Steuer", "Über das Fasten", "Über den Zehnten"], ref: "Markus 10,2" },
    { f: "Warum ging der reiche Mann traurig davon?", a: ["Er hatte viele Güter", "Er war krank", "Er hatte seine Familie verloren", "Er hatte sich verlaufen"], ref: "Markus 10,22" },
    { f: "Was baten Jakobus und Johannes von Jesus?", a: ["Neben ihm in seiner Herrlichkeit zu sitzen", "Feuer vom Himmel fallen zu lassen", "Auf dem Wasser zu gehen", "Nach Hause gehen zu dürfen"], ref: "Markus 10,37" },
    { f: "Wozu ist der Sohn des Menschen gekommen?", a: ["Um zu dienen und sein Leben zu geben", "Um sich dienen zu lassen", "Um ein irdischer König zu werden", "Um den Tempel zu bauen"], ref: "Markus 10,45" },
    { f: "Wie hieß der blinde Bettler bei Jericho?", a: ["Bartimäus", "Jairus", "Zachäus", "Malchus"], ref: "Markus 10,46" }
  ],
  "Markus 11": [
    { f: "Worauf ritt Jesus nach Jerusalem hinein?", a: ["Auf einem Füllen", "Auf einem Kamel", "Auf einem Pferd", "Auf einem Ochsen"], ref: "Markus 11,7" },
    { f: "Was riefen die Leute beim Einzug?", a: ["Hosianna!", "Kreuzige ihn!", "Maranatha!", "Ephata!"], ref: "Markus 11,9" },
    { f: "Was fand Jesus an dem Feigenbaum?", a: ["Nur Blätter", "Reife Feigen", "Einen Vogel", "Dornen"], ref: "Markus 11,13" },
    { f: "Was soll das Haus Gottes nach den Worten Jesu heißen?", a: ["Ein Bethaus für alle Völker", "Ein Haus des Handels", "Ein Palast der Könige", "Ein Haus der Schriftgelehrten"], ref: "Markus 11,17" },
    { f: "Welche Gegenfrage stellte Jesus den obersten Priestern?", a: ["Ob die Taufe des Johannes vom Himmel war", "Ob der Tempel alt sei", "Ob David König war", "Ob man am Sabbat heilen dürfe"], ref: "Markus 11,30" }
  ],
  "Markus 12": [
    { f: "Wen sandte der Besitzer des Weinbergs zuletzt?", a: ["Seinen geliebten Sohn", "Seinen Verwalter", "Einen Hauptmann", "Seinen Bruder"], ref: "Markus 12,6" },
    { f: "Wessen Bild war auf dem Denar, den Jesus sich zeigen ließ?", a: ["Das des Kaisers", "Das des Herodes", "Das des Mose", "Das des Hohenpriesters"], ref: "Markus 12,16" },
    { f: "Welche Gruppe sagt, es gebe keine Auferstehung?", a: ["Die Sadduzäer", "Die Pharisäer", "Die Schriftgelehrten", "Die Jünger des Johannes"], ref: "Markus 12,18" },
    { f: "Welches ist das zweite Gebot, das Jesus nennt?", a: ["Du sollst deinen Nächsten lieben wie dich selbst", "Du sollst nicht stehlen", "Du sollst den Sabbat halten", "Du sollst nicht lügen"], ref: "Markus 12,31" },
    { f: "Was warf die arme Witwe in den Opferkasten?", a: ["Zwei Scherflein", "Einen Denar", "Dreißig Silberlinge", "Eine goldene Münze"], ref: "Markus 12,42" }
  ],
  "Markus 13": [
    { f: "Was kündigte Jesus über die Gebäude des Tempels an?", a: ["Kein Stein wird auf dem anderen bleiben", "Sie werden vergoldet", "Sie bleiben ewig stehen", "Sie werden vergrößert"], ref: "Markus 13,2" },
    { f: "An welchem Berg saß Jesus, als die Jünger ihn fragten?", a: ["Am Ölberg", "Am Sinai", "Am Karmel", "Am Tabor"], ref: "Markus 13,3" },
    { f: "Was muss zuvor allen Heidenvölkern verkündigt werden?", a: ["Das Evangelium", "Das Gesetz des Kaisers", "Die Zerstörung Roms", "Der Stammbaum Davids"], ref: "Markus 13,10" },
    { f: "Was wird nicht vergehen, wenn Himmel und Erde vergehen?", a: ["Die Worte Jesu", "Der Tempel", "Die Sterne", "Die Stadt Jerusalem"], ref: "Markus 13,31" },
    { f: "Wozu fordert Jesus am Ende des Kapitels alle auf?", a: ["Wacht!", "Flieht!", "Schweigt!", "Kämpft!"], ref: "Markus 13,37" }
  ],
  "Markus 14": [
    { f: "Was goss die Frau in Bethanien auf das Haupt Jesu?", a: ["Salböl aus echter, kostbarer Narde", "Wasser aus dem Jordan", "Neuen Wein", "Milch und Honig"], ref: "Markus 14,3" },
    { f: "In wessen Haus war Jesus in Bethanien zu Gast?", a: ["Im Haus Simons des Aussätzigen", "Im Haus des Zachäus", "Im Haus des Jairus", "Im Haus des Pilatus"], ref: "Markus 14,3" },
    { f: "Wie hieß das Grundstück, auf dem Jesus betete?", a: ["Gethsemane", "Golgatha", "Bethesda", "Emmaus"], ref: "Markus 14,32" },
    { f: "Woran sollte man Jesus bei der Gefangennahme erkennen?", a: ["An einem Kuss des Judas", "An seinem Mantel", "An seiner Stimme", "An einer Fackel"], ref: "Markus 14,44–45" },
    { f: "Was geschah, unmittelbar nachdem Petrus Jesus zum dritten Mal verleugnet hatte?", a: ["Der Hahn krähte zum zweiten Mal", "Die Erde bebte", "Der Vorhang zerriss", "Ein Engel erschien"], ref: "Markus 14,71–72" }
  ],
  "Markus 15": [
    { f: "Wen ließ Pilatus für die Volksmenge frei?", a: ["Barabbas", "Barnabas", "Bartimäus", "Simon von Kyrene"], ref: "Markus 15,15" },
    { f: "Wer wurde gezwungen, das Kreuz Jesu zu tragen?", a: ["Simon von Kyrene", "Joseph von Arimathia", "Simon Petrus", "Johannes"], ref: "Markus 15,21" },
    { f: "Was geschah im Tempel, als Jesus starb?", a: ["Der Vorhang riss entzwei", "Der Altar stürzte um", "Der Leuchter erlosch", "Die Türen fielen zu"], ref: "Markus 15,38" },
    { f: "Was sagte der Hauptmann, der Jesus gegenüberstand?", a: ["Wahrhaftig, dieser Mensch war Gottes Sohn!", "Nehmt ihn vom Kreuz ab!", "Seht, er ruft den Elia!", "Ich wasche meine Hände in Unschuld!"], ref: "Markus 15,39" },
    { f: "Wer bat Pilatus um den Leib Jesu?", a: ["Joseph von Arimathia", "Simon von Kyrene", "Petrus", "Maria Magdalena"], ref: "Markus 15,43" }
  ],
  "Markus 16": [
    { f: "Worüber sorgten sich die Frauen auf dem Weg zum Grab?", a: ["Wer ihnen den Stein wegwälzt", "Ob die Tore der Stadt offen sind", "Wo sie Salben kaufen können", "Ob es regnen wird"], ref: "Markus 16,3" },
    { f: "Was trug der junge Mann im Grab?", a: ["Ein langes, weißes Gewand", "Eine Rüstung", "Einen Purpurmantel", "Ein Kleid aus Kamelhaaren"], ref: "Markus 16,5" },
    { f: "Wohin ging Jesus den Jüngern voraus?", a: ["Nach Galiläa", "Nach Ägypten", "Nach Damaskus", "Nach Rom"], ref: "Markus 16,7" },
    { f: "Wem erschien der auferstandene Jesus nach Vers 9 zuerst?", a: ["Maria Magdalena", "Petrus", "Thomas", "Pilatus"], ref: "Markus 16,9" },
    { f: "Was sollen die Jünger der ganzen Schöpfung verkündigen?", a: ["Das Evangelium", "Das Gesetz Moses", "Den Zorn des Kaisers", "Den Untergang Roms"], ref: "Markus 16,15" }
  ],
  "Apostelgeschichte 1": [
    { f: "Wie lange erschien Jesus den Aposteln nach seinem Leiden?", a: ["40 Tage", "3 Tage", "7 Tage", "50 Tage"], ref: "Apostelgeschichte 1,3" },
    { f: "Was sollten die Jünger in Jerusalem abwarten?", a: ["Die Verheißung des Vaters", "Das Ende des Winters", "Die Ankunft des Kaisers", "Das Laubhüttenfest"], ref: "Apostelgeschichte 1,4" },
    { f: "Was nahm Jesus vor den Augen der Jünger weg?", a: ["Eine Wolke", "Ein feuriger Wagen", "Ein Sturmwind", "Ein Boot"], ref: "Apostelgeschichte 1,9" },
    { f: "Wessen Platz unter den Aposteln musste neu besetzt werden?", a: ["Der des Judas", "Der des Thomas", "Der des Jakobus", "Der des Andreas"], ref: "Apostelgeschichte 1,16–20" },
    { f: "Auf wen fiel das Los?", a: ["Auf Matthias", "Auf Barnabas", "Auf Stephanus", "Auf Silas"], ref: "Apostelgeschichte 1,26" }
  ],
  "Apostelgeschichte 2": [
    { f: "Womit wird das Brausen vom Himmel verglichen?", a: ["Mit einem daherfahrenden gewaltigen Wind", "Mit einer Posaune", "Mit einem Wasserfall", "Mit brüllenden Löwen"], ref: "Apostelgeschichte 2,2" },
    { f: "Was erschien den Versammelten am Pfingsttag?", a: ["Zungen wie von Feuer", "Ein Regenbogen", "Ein heller Stern", "Tauben"], ref: "Apostelgeschichte 2,3" },
    { f: "Welchen Propheten zitierte Petrus zuerst in seiner Predigt?", a: ["Joel", "Jona", "Amos", "Micha"], ref: "Apostelgeschichte 2,16–17" },
    { f: "Wie viele Seelen wurden an diesem Tag hinzugetan?", a: ["Etwa dreitausend", "Etwa zwölf", "Etwa fünfhundert", "Etwa siebzig"], ref: "Apostelgeschichte 2,41" },
    { f: "Worin blieben die Gläubigen beständig?", a: ["In der Lehre der Apostel, in der Gemeinschaft, im Brotbrechen und in den Gebeten", "Im Handel und im Reisen", "Im Fasten und im Schweigen", "Im Bau eines neuen Tempels"], ref: "Apostelgeschichte 2,42" }
  ],
  "Apostelgeschichte 3": [
    { f: "Zu welcher Zeit gingen Petrus und Johannes in den Tempel?", a: ["Um die neunte Stunde, da man zu beten pflegte", "Um Mitternacht, als alle schliefen", "Bei Sonnenaufgang, vor der Arbeit", "Um die dritte Stunde, beim Opfer"], ref: "Apostelgeschichte 3,1" },
    { f: "Wie hieß die Pforte, an der der Lahme saß?", a: ["Die „Schöne“", "Die „Enge“", "Die „Goldene“", "Die „Alte“"], ref: "Apostelgeschichte 3,2" },
    { f: "Was hatte Petrus nach eigenen Worten nicht?", a: ["Silber und Gold", "Brot und Wein", "Zeit und Kraft", "Stab und Mantel"], ref: "Apostelgeschichte 3,6" },
    { f: "Was tat der Geheilte im Tempel?", a: ["Er lief und sprang umher und lobte Gott", "Er schlief vor Müdigkeit ein", "Er kaufte ein Opfertier", "Er versteckte sich"], ref: "Apostelgeschichte 3,8" },
    { f: "Wodurch wurde der Mann nach den Worten des Petrus stark gemacht?", a: ["Durch den Glauben an den Namen Jesu", "Durch die Kraft des Petrus", "Durch eine besondere Salbe", "Durch das Wasser im Tempel"], ref: "Apostelgeschichte 3,12–16" }
  ],
  "Apostelgeschichte 4": [
    { f: "Warum waren die Priester und Sadduzäer aufgebracht?", a: ["Die Apostel verkündigten in Jesus die Auferstehung aus den Toten", "Die Apostel hatten Geld gestohlen", "Die Apostel aßen am Sabbat", "Die Apostel hatten den Tempel beschädigt"], ref: "Apostelgeschichte 4,2" },
    { f: "Was ist aus dem Stein geworden, den die Bauleute verworfen haben?", a: ["Der Eckstein", "Ein Altar", "Eine Stufe", "Ein Mühlstein"], ref: "Apostelgeschichte 4,11" },
    { f: "Was verbot der Hohe Rat Petrus und Johannes?", a: ["Im Namen Jesu zu reden und zu lehren", "Die Stadt zu verlassen", "Im Tempel zu beten", "Mit Fischern zu sprechen"], ref: "Apostelgeschichte 4,18" },
    { f: "Was geschah nach dem Gebet der Gemeinde?", a: ["Die Stätte erbebte", "Es begann zu regnen", "Das Licht erlosch", "Die Türen öffneten sich"], ref: "Apostelgeschichte 4,31" },
    { f: "Was bedeutet der Name Barnabas?", a: ["Sohn des Trostes", "Sohn des Donners", "Fels", "Der Kleine"], ref: "Apostelgeschichte 4,36" }
  ],
  "Apostelgeschichte 5": [
    { f: "Was hielten Ananias und Saphira heimlich zurück?", a: ["Etwas vom Erlös ihres Gutes", "Ein Stück Land", "Einen Brief des Paulus", "Vorräte an Korn"], ref: "Apostelgeschichte 5,1–2" },
    { f: "Wen hatte Ananias nach den Worten des Petrus belogen?", a: ["Gott", "Den Kaiser", "Den Hohenpriester", "Seine Nachbarn"], ref: "Apostelgeschichte 5,4" },
    { f: "Wer öffnete den Aposteln die Türen des Gefängnisses?", a: ["Ein Engel des Herrn", "Der Kerkermeister", "Ein römischer Hauptmann", "Gamaliel"], ref: "Apostelgeschichte 5,19" },
    { f: "Was antworteten Petrus und die Apostel dem Hohen Rat?", a: ["Man muss Gott mehr gehorchen als den Menschen!", "Wir werden von nun an schweigen!", "Wir berufen uns auf den Kaiser!", "Wir wissen nichts von Jesus!"], ref: "Apostelgeschichte 5,29" },
    { f: "Was riet Gamaliel dem Hohen Rat?", a: ["Lasst ab von diesen Menschen", "Bringt sie nach Rom", "Werft sie den Löwen vor", "Schickt sie in die Wüste"], ref: "Apostelgeschichte 5,34–38" }
  ],
  "Apostelgeschichte 6": [
    { f: "Wer wurde bei der täglichen Hilfeleistung übersehen?", a: ["Die Witwen der Hellenisten", "Die Kinder der Priester", "Die Kranken aus Galiläa", "Die Knechte der Leviten"], ref: "Apostelgeschichte 6,1" },
    { f: "Wie viele Männer sollten für diesen Dienst ausgewählt werden?", a: ["Sieben", "Drei", "Zehn", "Zwölf"], ref: "Apostelgeschichte 6,3" },
    { f: "Worin wollten die Apostel selbst beständig bleiben?", a: ["Im Gebet und im Dienst des Wortes", "Im Fasten und im Schweigen", "Im Dienst an den Tischen", "Im Sammeln von Spenden"], ref: "Apostelgeschichte 6,4" },
    { f: "Wie wird Stephanus beschrieben?", a: ["Voll Glaubens und Heiligen Geistes", "Reich und angesehen", "Schüchtern und still", "Ein Schüler des Gamaliel"], ref: "Apostelgeschichte 6,5" },
    { f: "Wie sah das Angesicht des Stephanus vor dem Hohen Rat aus?", a: ["Wie das Angesicht eines Engels", "Wie von Tränen nass", "Wie das eines alten Mannes", "Bleich vor Angst"], ref: "Apostelgeschichte 6,15" }
  ],
  "Apostelgeschichte 7": [
    { f: "Wem erschien der Gott der Herrlichkeit in Mesopotamien?", a: ["Abraham", "Mose", "Jakob", "David"], ref: "Apostelgeschichte 7,2" },
    { f: "Wen verkauften die Patriarchen aus Neid nach Ägypten?", a: ["Joseph", "Benjamin", "Isaak", "Aaron"], ref: "Apostelgeschichte 7,9" },
    { f: "Wer zog Mose als ihren Sohn auf?", a: ["Die Tochter des Pharao", "Die Frau des Potiphar", "Eine Schwester Aarons", "Die Königin von Saba"], ref: "Apostelgeschichte 7,21" },
    { f: "Wen sah Stephanus zur Rechten Gottes stehen?", a: ["Jesus", "Mose", "Abraham", "Elia"], ref: "Apostelgeschichte 7,55–56" },
    { f: "Worum bat Stephanus, als er gesteinigt wurde?", a: ["Herr, rechne ihnen diese Sünde nicht an!", "Herr, räche mein Blut!", "Herr, lass Feuer vom Himmel fallen!", "Herr, rette mich aus ihrer Hand!"], ref: "Apostelgeschichte 7,60" }
  ],
  "Apostelgeschichte 8": [
    { f: "Wer verkündigte in Samaria Christus?", a: ["Philippus", "Matthias", "Barnabas", "Thomas"], ref: "Apostelgeschichte 8,5" },
    { f: "Was wollte Simon mit Geld bekommen?", a: ["Die Vollmacht, den Heiligen Geist durch Handauflegung zu geben", "Einen Platz im Hohen Rat", "Das Grab Jesu in Jerusalem", "Die Freiheit eines Gefangenen"], ref: "Apostelgeschichte 8,18–19" },
    { f: "Wem diente der Kämmerer aus Äthiopien?", a: ["Der Königin Kandake", "Dem König Herodes", "Dem Kaiser Claudius", "Der Königin von Saba"], ref: "Apostelgeschichte 8,27" },
    { f: "Welchen Propheten las der Kämmerer auf seinem Wagen?", a: ["Jesaja", "Jeremia", "Daniel", "Joel"], ref: "Apostelgeschichte 8,28" },
    { f: "Was geschah mit dem Kämmerer, nachdem er zum Glauben gekommen war?", a: ["Er wurde getauft", "Er kehrte nach Jerusalem um", "Er wurde blind", "Er verkaufte seinen Wagen"], ref: "Apostelgeschichte 8,36–38" }
  ],
  "Apostelgeschichte 9": [
    { f: "Wohin war Saulus unterwegs, als ihn ein Licht umstrahlte?", a: ["Nach Damaskus", "Nach Antiochia", "Nach Tarsus", "Nach Cäsarea"], ref: "Apostelgeschichte 9,3" },
    { f: "Was fragte die Stimme vom Himmel?", a: ["Saul! Saul! Warum verfolgst du mich?", "Saul, wo ist dein Bruder?", "Saul, hast du mich lieb?", "Saul, warum schläfst du?"], ref: "Apostelgeschichte 9,4" },
    { f: "Wie lange konnte Saulus nicht sehen?", a: ["Drei Tage", "Sieben Tage", "Eine Stunde", "Vierzig Tage"], ref: "Apostelgeschichte 9,9" },
    { f: "Wie entkam Saulus aus der Stadt Damaskus?", a: ["In einem Korb über die Mauer hinab", "Verkleidet als Hirte", "Auf einem Handelsschiff", "Durch einen Tunnel"], ref: "Apostelgeschichte 9,25" },
    { f: "Welche Jüngerin erweckte Petrus in Joppe vom Tod?", a: ["Tabitha", "Lydia", "Rhode", "Priscilla"], ref: "Apostelgeschichte 9,36–41" }
  ],
  "Apostelgeschichte 10": [
    { f: "Welchen Beruf hatte Kornelius?", a: ["Hauptmann", "Zöllner", "Zeltmacher", "Fischer"], ref: "Apostelgeschichte 10,1" },
    { f: "Bei wem war Petrus in Joppe zu Gast?", a: ["Bei Simon, einem Gerber", "Bei Lydia, einer Händlerin", "Bei Philippus, dem Evangelisten", "Bei Jason, einem Verwandten"], ref: "Apostelgeschichte 10,5–6" },
    { f: "Was sah Petrus aus dem Himmel herabkommen?", a: ["Ein großes, leinenes Tuch", "Eine Leiter mit Engeln", "Eine goldene Schale", "Ein Buch mit sieben Siegeln"], ref: "Apostelgeschichte 10,11" },
    { f: "Was erkannte Petrus im Haus des Kornelius?", a: ["Dass Gott die Person nicht ansieht", "Dass nur Juden gerettet werden", "Dass er nach Rom gehen muss", "Dass der Tempel zerstört wird"], ref: "Apostelgeschichte 10,34–35" },
    { f: "Was geschah, während Petrus noch redete?", a: ["Der Heilige Geist fiel auf alle, die das Wort hörten", "Die Erde bebte", "Soldaten verhafteten ihn", "Kornelius verließ das Haus"], ref: "Apostelgeschichte 10,44" }
  ],
  "Apostelgeschichte 11": [
    { f: "Was warfen manche in Jerusalem dem Petrus vor?", a: ["Er habe mit Unbeschnittenen gegessen", "Er habe am Sabbat gefischt", "Er habe Geld veruntreut", "Er habe den Kaiser beleidigt"], ref: "Apostelgeschichte 11,2–3" },
    { f: "Was hat Gott nach den Worten der Zuhörer auch den Heiden gegeben?", a: ["Die Buße zum Leben", "Das Land Kanaan", "Die Gesetzestafeln", "Einen eigenen Tempel"], ref: "Apostelgeschichte 11,18" },
    { f: "Wen suchte Barnabas in Tarsus auf?", a: ["Saulus", "Petrus", "Silas", "Timotheus"], ref: "Apostelgeschichte 11,25" },
    { f: "Wo wurden die Jünger zuerst Christen genannt?", a: ["In Antiochia", "In Jerusalem", "In Rom", "In Korinth"], ref: "Apostelgeschichte 11,26" },
    { f: "Was sagte der Prophet Agabus voraus?", a: ["Eine große Hungersnot", "Einen Krieg gegen Rom", "Eine Sonnenfinsternis", "Den Tod des Petrus"], ref: "Apostelgeschichte 11,28" }
  ],
  "Apostelgeschichte 12": [
    { f: "Wen ließ Herodes mit dem Schwert töten?", a: ["Jakobus, den Bruder des Johannes", "Andreas, den Bruder des Petrus", "Philippus, den Evangelisten", "Barnabas, den Leviten"], ref: "Apostelgeschichte 12,2" },
    { f: "Was tat die Gemeinde, während Petrus im Gefängnis war?", a: ["Sie betete unablässig für ihn", "Sie sammelte Lösegeld", "Sie floh aus der Stadt", "Sie wählte einen Nachfolger"], ref: "Apostelgeschichte 12,5" },
    { f: "Womit war Petrus gebunden, als er schlief?", a: ["Mit zwei Ketten", "Mit einem Strick", "Mit einem Holzblock an den Füßen", "Mit sieben Seilen"], ref: "Apostelgeschichte 12,6" },
    { f: "Wie hieß die Magd, die Petrus an der Stimme erkannte?", a: ["Rhode", "Lydia", "Martha", "Tabitha"], ref: "Apostelgeschichte 12,13–14" },
    { f: "Warum schlug ein Engel den Herodes?", a: ["Weil er nicht Gott die Ehre gab", "Weil er den Tempel beraubte", "Weil er am Sabbat reiste", "Weil er seinen Bruder verriet"], ref: "Apostelgeschichte 12,23" }
  ],
  "Apostelgeschichte 13": [
    { f: "Wen sollte die Gemeinde in Antiochia für das Werk aussondern?", a: ["Barnabas und Saulus", "Petrus und Johannes", "Silas und Timotheus", "Aquila und Priscilla"], ref: "Apostelgeschichte 13,2" },
    { f: "Was geschah mit dem Zauberer Elymas?", a: ["Er wurde eine Zeit lang blind", "Er wurde stumm", "Er wurde aussätzig", "Er wurde ins Meer geworfen"], ref: "Apostelgeschichte 13,11" },
    { f: "Wer trennte sich von Paulus und kehrte nach Jerusalem zurück?", a: ["Johannes", "Timotheus", "Silas", "Lukas"], ref: "Apostelgeschichte 13,13" },
    { f: "Was wird nach der Predigt des Paulus durch Jesus verkündigt?", a: ["Vergebung der Sünden", "Reichtum und Erfolg", "Sieg über die Römer", "Ein neues Speisegesetz"], ref: "Apostelgeschichte 13,38" },
    { f: "Was taten die Jünger trotz der Verfolgung?", a: ["Sie wurden voll Freude und Heiligen Geistes", "Sie gaben ihren Glauben auf", "Sie griffen zu den Waffen", "Sie versteckten sich in Höhlen"], ref: "Apostelgeschichte 13,52" }
  ],
  "Apostelgeschichte 14": [
    { f: "Was konnte der Mann in Lystra von Geburt an nicht?", a: ["Gehen", "Sehen", "Hören", "Sprechen"], ref: "Apostelgeschichte 14,8" },
    { f: "Wofür hielt die Volksmenge Barnabas und Paulus?", a: ["Für Götter in Menschengestalt", "Für römische Spione", "Für entlaufene Sklaven", "Für reiche Kaufleute"], ref: "Apostelgeschichte 14,11–12" },
    { f: "Was taten die Apostel, als man ihnen opfern wollte?", a: ["Sie zerrissen ihre Kleider", "Sie nahmen das Opfer an", "Sie flohen auf ein Schiff", "Sie schwiegen dazu"], ref: "Apostelgeschichte 14,14" },
    { f: "Was geschah in Lystra später mit Paulus?", a: ["Er wurde gesteinigt", "Er wurde zum König gekrönt", "Er wurde als Sklave verkauft", "Er wurde schwer krank"], ref: "Apostelgeschichte 14,19" },
    { f: "Wodurch müssen wir in das Reich Gottes eingehen?", a: ["Durch viele Bedrängnisse", "Durch viele Reisen", "Durch große Opfergaben", "Durch strenges Fasten"], ref: "Apostelgeschichte 14,22" }
  ],
  "Apostelgeschichte 15": [
    { f: "Worüber gab es unter den Brüdern Streit?", a: ["Ob die Beschneidung zur Errettung nötig ist", "Wer der größte Apostel ist", "Wo der Tempel stehen soll", "Wann das Passah gefeiert wird"], ref: "Apostelgeschichte 15,1–2" },
    { f: "Wodurch wird nach den Worten des Petrus jeder gerettet?", a: ["Durch die Gnade des Herrn Jesus Christus", "Durch das Halten des Gesetzes", "Durch viele gute Werke", "Durch die Beschneidung"], ref: "Apostelgeschichte 15,11" },
    { f: "Welche Männer wurden mit dem Brief nach Antiochia gesandt?", a: ["Judas und Silas", "Petrus und Johannes", "Timotheus und Titus", "Aquila und Apollos"], ref: "Apostelgeschichte 15,22" },
    { f: "Wovon sollten sich die Gläubigen aus den Heiden unter anderem enthalten?", a: ["Von Götzenopfern", "Von Brot und Wein", "Vom Reisen", "Von Fischen"], ref: "Apostelgeschichte 15,29" },
    { f: "Worüber stritten Paulus und Barnabas?", a: ["Ob sie Johannes Markus mitnehmen", "Ob sie nach Rom reisen", "Wer predigen darf", "Wie viel Geld sie brauchen"], ref: "Apostelgeschichte 15,37–39" }
  ],
  "Apostelgeschichte 16": [
    { f: "Wen sah Paulus nachts in einem Gesicht?", a: ["Einen mazedonischen Mann", "Einen Engel mit einem Schwert", "Den Kaiser von Rom", "Den Propheten Elia"], ref: "Apostelgeschichte 16,9" },
    { f: "Womit handelte Lydia?", a: ["Mit Purpur", "Mit Gewürzen", "Mit Töpferwaren", "Mit Zelten"], ref: "Apostelgeschichte 16,14" },
    { f: "Was taten Paulus und Silas um Mitternacht im Gefängnis?", a: ["Sie beteten und lobten Gott mit Gesang", "Sie planten ihre Flucht", "Sie schrieben Briefe", "Sie klagten über ihr Leid"], ref: "Apostelgeschichte 16,25" },
    { f: "Was wollte der Kerkermeister tun, als er die Türen offen sah?", a: ["Sich selbst töten", "Die Gefangenen verfolgen", "Den Hauptmann rufen", "Die Stadt verlassen"], ref: "Apostelgeschichte 16,27" },
    { f: "Was sollte der Kerkermeister tun, um gerettet zu werden?", a: ["An den Herrn Jesus Christus glauben", "Nach Jerusalem pilgern", "Seinen Besitz verkaufen", "Sieben Tage fasten"], ref: "Apostelgeschichte 16,31" }
  ],
  "Apostelgeschichte 17": [
    { f: "Wessen Haus wurde in Thessalonich gestürmt?", a: ["Das Haus Jasons", "Das Haus Lydias", "Das Haus des Titus", "Das Haus des Krispus"], ref: "Apostelgeschichte 17,5–6" },
    { f: "Was taten die Juden in Beröa täglich?", a: ["Sie forschten in der Schrift", "Sie brachten Opfer dar", "Sie stritten auf dem Markt", "Sie fasteten bis zum Abend"], ref: "Apostelgeschichte 17,11" },
    { f: "Welche Aufschrift fand Paulus auf einem Altar in Athen?", a: ["Dem unbekannten Gott", "Dem König der Juden", "Dem Gott des Meeres", "Dem großen Kaiser"], ref: "Apostelgeschichte 17,23" },
    { f: "Was sagt Paulus darüber, wie nahe Gott uns ist?", a: ["Er ist jedem Einzelnen von uns nicht ferne", "Er wohnt nur im Tempel", "Er ist nur den Weisen nahe", "Er hat sich von uns abgewandt"], ref: "Apostelgeschichte 17,27" },
    { f: "Worüber spotteten einige Zuhörer auf dem Areopag?", a: ["Über die Auferstehung der Toten", "Über die Kleidung des Paulus", "Über die Herkunft des Paulus", "Über das Gebet vor dem Essen"], ref: "Apostelgeschichte 17,32" }
  ],
  "Apostelgeschichte 18": [
    { f: "Welches Handwerk hatten Paulus und Aquila gemeinsam?", a: ["Zeltmacher", "Fischer", "Zimmermann", "Töpfer"], ref: "Apostelgeschichte 18,3" },
    { f: "Was sagte der Herr nachts zu Paulus in Korinth?", a: ["Fürchte dich nicht, sondern rede und schweige nicht!", "Steh auf und verlass die Stadt!", "Geh hin und baue einen Altar!", "Kehre um nach Tarsus!"], ref: "Apostelgeschichte 18,9" },
    { f: "Wie lange blieb Paulus in Korinth und lehrte?", a: ["Ein Jahr und sechs Monate", "Drei Sabbate", "Vierzig Tage", "Sieben Jahre"], ref: "Apostelgeschichte 18,11" },
    { f: "Wie reagierte Gallion auf die Klage gegen Paulus?", a: ["Er wollte nicht Richter darüber sein", "Er ließ Paulus auspeitschen", "Er schickte Paulus nach Rom", "Er ließ die Synagoge schließen"], ref: "Apostelgeschichte 18,14–16" },
    { f: "Was taten Aquila und Priscilla mit Apollos?", a: ["Sie legten ihm den Weg Gottes genauer aus", "Sie verboten ihm das Predigen", "Sie kauften ihm ein Haus", "Sie nahmen ihn gefangen"], ref: "Apostelgeschichte 18,26" }
  ],
  "Apostelgeschichte 19": [
    { f: "Auf welche Taufe waren die Jünger in Ephesus zuerst getauft?", a: ["Auf die Taufe des Johannes", "Auf die Taufe des Petrus", "Auf die Taufe des Apollos", "Auf die Taufe des Philippus"], ref: "Apostelgeschichte 19,3" },
    { f: "Was antwortete der böse Geist den Söhnen des Skevas?", a: ["Jesus kenne ich, und von Paulus weiß ich; wer aber seid ihr?", "Lasst uns in Ruhe, wir gehen freiwillig!", "Ihr seid Diener des höchsten Gottes!", "Wir fürchten nur den Kaiser!"], ref: "Apostelgeschichte 19,15" },
    { f: "Was taten viele, die Zauberkünste getrieben hatten?", a: ["Sie verbrannten ihre Bücher", "Sie verkauften ihre Bücher", "Sie vergruben ihre Bücher", "Sie schenkten Paulus ihre Bücher"], ref: "Apostelgeschichte 19,19" },
    { f: "Was stellte Demetrius her?", a: ["Silberne Tempel der Diana", "Goldene Kronen", "Zelte aus Leder", "Statuen des Kaisers"], ref: "Apostelgeschichte 19,24" },
    { f: "Was schrie die Menge im Theater etwa zwei Stunden lang?", a: ["Groß ist die Diana der Epheser!", "Es lebe der Kaiser!", "Kreuzige ihn!", "Gebt uns Brot!"], ref: "Apostelgeschichte 19,34" }
  ],
  "Apostelgeschichte 20": [
    { f: "Was geschah mit Eutychus während der langen Rede des Paulus?", a: ["Er schlief ein und fiel vom dritten Stock hinab", "Er lief weinend aus dem Haus", "Er begann laut zu singen", "Er wurde von Soldaten verhaftet"], ref: "Apostelgeschichte 20,9" },
    { f: "Wen ließ Paulus nach Milet rufen?", a: ["Die Ältesten der Gemeinde von Ephesus", "Die Priester aus Jerusalem", "Die Obersten der Stadt Korinth", "Die Brüder aus Rom"], ref: "Apostelgeschichte 20,17" },
    { f: "Was wartete nach dem Zeugnis des Heiligen Geistes auf Paulus?", a: ["Fesseln und Bedrängnisse", "Reichtum und Ehre", "Ruhe und Frieden", "Ein Amt am Hof des Kaisers"], ref: "Apostelgeschichte 20,23" },
    { f: "Wovor warnte Paulus die Ältesten?", a: ["Vor räuberischen Wölfen, die die Herde nicht schonen", "Vor einer großen Hungersnot", "Vor einem Sturm auf dem Meer", "Vor hohen Steuern"], ref: "Apostelgeschichte 20,29" },
    { f: "Welches Wort des Herrn Jesus nannte Paulus?", a: ["Geben ist glückseliger als Nehmen", "Wer sucht, der findet", "Ihr seid das Licht der Welt", "Selig sind die Friedfertigen"], ref: "Apostelgeschichte 20,35" }
  ],
  "Apostelgeschichte 21": [
    { f: "Was hatten die vier Töchter des Philippus gemeinsam?", a: ["Sie weissagten", "Sie handelten mit Purpur", "Sie waren blind", "Sie waren mit Priestern verheiratet"], ref: "Apostelgeschichte 21,9" },
    { f: "Womit band sich Agabus Hände und Füße?", a: ["Mit dem Gürtel des Paulus", "Mit einer eisernen Kette", "Mit dem Seil eines Schiffes", "Mit seinem eigenen Mantel"], ref: "Apostelgeschichte 21,11" },
    { f: "Wozu war Paulus in Jerusalem bereit?", a: ["Sich binden zu lassen und sogar zu sterben", "Sich zu verstecken", "Den Hohenpriester abzusetzen", "Eine Schule zu gründen"], ref: "Apostelgeschichte 21,13" },
    { f: "Was warfen die Juden aus Asia Paulus vor?", a: ["Er habe Griechen in den Tempel geführt", "Er habe den Tempelschatz gestohlen", "Er habe den Vorhang zerrissen", "Er habe Opfertiere freigelassen"], ref: "Apostelgeschichte 21,28" },
    { f: "Wer rettete Paulus vor der Menge?", a: ["Der Befehlshaber mit seinen Soldaten", "Der Hohepriester Ananias", "Der König Agrippa", "Die Söhne des Skevas"], ref: "Apostelgeschichte 21,31–32" }
  ],
  "Apostelgeschichte 22": [
    { f: "In welcher Sprache redete Paulus zum Volk?", a: ["In hebräischer Sprache", "In lateinischer Sprache", "In ägyptischer Sprache", "In persischer Sprache"], ref: "Apostelgeschichte 22,2" },
    { f: "Zu wessen Füßen war Paulus unterwiesen worden?", a: ["Zu den Füßen Gamaliels", "Zu den Füßen des Hannas", "Zu den Füßen des Nikodemus", "Zu den Füßen des Kajaphas"], ref: "Apostelgeschichte 22,3" },
    { f: "Wer kam in Damaskus zu Paulus, damit er wieder sehend wurde?", a: ["Ananias", "Barnabas", "Philippus", "Silas"], ref: "Apostelgeschichte 22,12–13" },
    { f: "Zu wem wollte der Herr Paulus senden?", a: ["In die Ferne zu den Heiden", "Zurück nach Tarsus zu seiner Familie", "Zu den Priestern in Samaria", "Zum König von Äthiopien"], ref: "Apostelgeschichte 22,21" },
    { f: "Was bewahrte Paulus vor der Geißelung?", a: ["Er war römischer Bürger", "Er war krank", "Er zahlte ein Lösegeld", "Er war ein Verwandter des Hauptmanns"], ref: "Apostelgeschichte 22,25–29" }
  ],
  "Apostelgeschichte 23": [
    { f: "Was befahl der Hohepriester Ananias, als Paulus zu reden begann?", a: ["Ihn auf den Mund zu schlagen", "Ihn freizulassen", "Ihm Wasser zu geben", "Ihn nach Rom zu bringen"], ref: "Apostelgeschichte 23,2" },
    { f: "Worüber gerieten Pharisäer und Sadduzäer in Streit?", a: ["Über die Auferstehung", "Über den Sabbat", "Über die Steuern", "Über das Passahlamm"], ref: "Apostelgeschichte 23,6–8" },
    { f: "Was schworen mehr als vierzig Männer?", a: ["Weder zu essen noch zu trinken, bis sie Paulus umgebracht hätten", "Paulus bis nach Rom zu begleiten", "Den Tempel Tag und Nacht zu bewachen", "Nie wieder nach Jerusalem zu kommen"], ref: "Apostelgeschichte 23,12–13" },
    { f: "Wer hörte von dem Anschlag und berichtete Paulus davon?", a: ["Der Sohn seiner Schwester", "Sein Bruder", "Der Arzt Lukas", "Ein Diener des Hohenpriesters"], ref: "Apostelgeschichte 23,16" },
    { f: "Zu wem sollten die Soldaten Paulus sicher bringen?", a: ["Zum Statthalter Felix", "Zum Kaiser", "Zu König Agrippa", "Zu Pilatus"], ref: "Apostelgeschichte 23,23–24" }
  ],
  "Apostelgeschichte 24": [
    { f: "Wer trug vor Felix die Anklage gegen Paulus vor?", a: ["Der Anwalt Tertullus", "Der Silberschmied Demetrius", "Der Hauptmann Kornelius", "Der Prophet Agabus"], ref: "Apostelgeschichte 24,1–2" },
    { f: "Als Anführer welcher Gruppe wurde Paulus angeklagt?", a: ["Der Sekte der Nazarener", "Der Partei der Zeloten", "Der Schule der Stoiker", "Der Partei der Herodianer"], ref: "Apostelgeschichte 24,5" },
    { f: "Worin übte sich Paulus?", a: ["Allezeit ein unverletztes Gewissen zu haben", "Jeden Tag zwölf Stunden zu fasten", "Alle Menschen im Streit zu besiegen", "Kein Wort mehr zu reden"], ref: "Apostelgeschichte 24,16" },
    { f: "Was hoffte Felix von Paulus zu bekommen?", a: ["Geld", "Einen Brief", "Ein Zelt", "Eine Heilung"], ref: "Apostelgeschichte 24,26" },
    { f: "Wer folgte Felix im Amt nach?", a: ["Porcius Festus", "Claudius Lysias", "Pontius Pilatus", "Sergius Paulus"], ref: "Apostelgeschichte 24,27" }
  ],
  "Apostelgeschichte 25": [
    { f: "Was planten die Gegner des Paulus auf dem Weg nach Jerusalem?", a: ["Ihn umzubringen", "Ihn zu befreien", "Ihn zu verkaufen", "Ihn zu bestechen"], ref: "Apostelgeschichte 25,3" },
    { f: "Auf wen berief sich Paulus?", a: ["Auf den Kaiser", "Auf den Hohenpriester", "Auf König Agrippa", "Auf den Hohen Rat"], ref: "Apostelgeschichte 25,11" },
    { f: "Wer kam mit König Agrippa nach Cäsarea?", a: ["Bernice", "Drusilla", "Herodias", "Salome"], ref: "Apostelgeschichte 25,13" },
    { f: "Was behauptete Paulus nach den Worten des Festus von Jesus?", a: ["Dass er lebe", "Dass er geflohen sei", "Dass er König von Rom sei", "Dass er ein Prophet wie Elia sei"], ref: "Apostelgeschichte 25,19" },
    { f: "Was hatte Festus über Paulus erkannt?", a: ["Dass er nichts getan hatte, was den Tod verdient", "Dass er den Kaiser stürzen wollte", "Dass er aus dem Gefängnis fliehen wollte", "Dass er den Tempel entweiht hatte"], ref: "Apostelgeschichte 25,25" }
  ]
};
