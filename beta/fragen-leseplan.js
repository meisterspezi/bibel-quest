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
  ]
};
