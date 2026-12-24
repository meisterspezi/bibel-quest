/* Regenbogen-Quiz: 396 Fragen zu den 66 Büchern (Schlachter 2000). a[0] ist die richtige Antwort, die App mischt. */
const BUECHER_FRAGEN = {
  "1. Mose": [
    { f: "Was erschuf Gott am ersten Tag?", a: ["Das Licht","Die Tiere","Die Bäume","Die Sterne"], ref: "1. Mose 1,3-5" },
    { f: "Welches Zeichen setzte Gott nach der Flut in die Wolken?", a: ["Den Bogen","Einen Stern","Eine Feuersäule","Eine Taube"], ref: "1. Mose 9,13" },
    { f: "Wo verwirrte Gott die Sprache der Menschen?", a: ["In Babel","In Sodom","In Bethel","In Ägypten"], ref: "1. Mose 11,9" },
    { f: "Woher rief Gott Abram in ein neues Land?", a: ["Aus Haran","Aus Ninive","Aus Jericho","Aus Damaskus"], ref: "1. Mose 12,1-4" },
    { f: "Wie viele Söhne hatte Jakob?", a: ["Zwölf","Sieben","Zehn","Vierzehn"], ref: "1. Mose 35,22" },
    { f: "Was sagte Joseph zu seinen Brüdern über ihr böses Tun?", a: ["Gott gedachte es gut zu machen","Ich werde es euch vergelten","Der Vater soll euch richten","Ihr müsst das Land verlassen"], ref: "1. Mose 50,20" }
  ],
  "2. Mose": [
    { f: "Woraus rief Gott Mose am Berg Horeb?", a: ["Aus einem brennenden Dornbusch","Aus einer Wolke über dem Meer","Aus einem Zelt","Aus einem tiefen Brunnen"], ref: "2. Mose 3,2-4" },
    { f: "Wie viele Plagen kamen über Ägypten?", a: ["Zehn","Sieben","Drei","Zwölf"], ref: "2. Mose 7-12" },
    { f: "Was strichen die Israeliten beim Passah an die Türpfosten?", a: ["Das Blut eines Lammes","Öl aus Oliven","Rote Farbe","Asche"], ref: "2. Mose 12,7" },
    { f: "Durch welches Meer führte Gott sein Volk trockenen Fußes?", a: ["Durch das Schilfmeer","Durch das Salzmeer","Durch das große Meer","Durch den See Genezareth"], ref: "2. Mose 14,21-22" },
    { f: "Wie nannte das Volk das Brot vom Himmel?", a: ["Manna","Schaubrot","Mazzen","Gerste"], ref: "2. Mose 16,31" },
    { f: "Was machte das Volk, als Mose lange auf dem Berg blieb?", a: ["Ein goldenes Kalb","Eine bronzene Schlange","Einen Turm","Ein neues Zelt"], ref: "2. Mose 32,1-4" }
  ],
  "3. Mose": [
    { f: "Was verlangt Gott im 3. Buch Mose, weil er selbst so ist?", a: ["Heilig zu sein","Reich zu sein","Stark zu sein","Allein zu leben"], ref: "3. Mose 19,2" },
    { f: "Welches Gebot über den Nächsten steht im 3. Buch Mose?", a: ["Du sollst deinen Nächsten lieben wie dich selbst","Du sollst deinem Nächsten alles leihen","Du sollst deinen Nächsten täglich besuchen","Du sollst deinem Nächsten nichts verkaufen"], ref: "3. Mose 19,18" },
    { f: "Wohin wurde am Versöhnungstag ein Ziegenbock geschickt?", a: ["In die Wüste","In den Jordan","Nach Ägypten","Auf den Berg Sinai"], ref: "3. Mose 16,21-22" },
    { f: "Wer durfte am Versöhnungstag in das Innerste des Heiligtums gehen?", a: ["Der Hohepriester Aaron","Jeder Israelit","Die Ältesten","Die Söhne Korahs"], ref: "3. Mose 16,2-3" },
    { f: "Das wievielte Jahr war das Halljahr?", a: ["Das fünfzigste","Das siebte","Das zehnte","Das hundertste"], ref: "3. Mose 25,10" },
    { f: "Was sollte man bei der Ernte am Rand des Feldes tun?", a: ["Etwas für die Armen stehen lassen","Eine Mauer bauen","Alles bis zum Rand abernten","Einen Altar errichten"], ref: "3. Mose 19,9-10" }
  ],
  "4. Mose": [
    { f: "Womit beginnt das 4. Buch Mose?", a: ["Mit der Zählung des Volkes","Mit dem Bau der Arche","Mit dem Auszug aus Ägypten","Mit dem Tod von Mose"], ref: "4. Mose 1,2" },
    { f: "Wie viele Kundschafter schickte Mose nach Kanaan?", a: ["Zwölf","Zwei","Sieben","Zwanzig"], ref: "4. Mose 13,2-16" },
    { f: "Was brachten die Kundschafter an einer Stange getragen mit?", a: ["Eine Weinrebe mit einer Traube","Einen Krug mit Honig","Einen Sack Weizen","Einen Ölbaumzweig"], ref: "4. Mose 13,23" },
    { f: "Wie viele Jahre musste das Volk in der Wüste bleiben?", a: ["Vierzig Jahre","Sieben Jahre","Zwölf Jahre","Siebzig Jahre"], ref: "4. Mose 14,33-34" },
    { f: "Was stellte Mose auf, damit Gebissene am Leben blieben?", a: ["Eine eherne Schlange","Einen goldenen Leuchter","Einen Stein mit Namen","Eine Säule aus Holz"], ref: "4. Mose 21,8-9" },
    { f: "Wie beginnt der Segen, den Aaron sprechen sollte?", a: ["Der HERR segne dich und behüte dich","Der HERR ist mein Hirte","Der HERR gebe dir viel Reichtum","Der HERR ist unser Schild"], ref: "4. Mose 6,24" }
  ],
  "5. Mose": [
    { f: "Wie beginnt das bekannte Bekenntnis „Höre Israel“?", a: ["Höre Israel, der HERR ist unser Gott, der HERR allein!","Höre Israel, das Land ist weit und schön!","Höre Israel, heute beginnt der Kampf!","Höre Israel, baue mir ein Haus!"], ref: "5. Mose 6,4" },
    { f: "Wie soll das Volk den HERRN lieben?", a: ["Mit ganzem Herzen, ganzer Seele und ganzer Kraft","Nur am Sabbat","Mit vielen Worten","Mit Gold und Silber"], ref: "5. Mose 6,5" },
    { f: "Wovon lebt der Mensch nicht allein?", a: ["Vom Brot","Vom Wasser","Vom Fleisch","Vom Honig"], ref: "5. Mose 8,3" },
    { f: "Was legte Mose dem Volk vor, damit es wählt?", a: ["Leben und Tod, Segen und Fluch","Ägypten oder Kanaan","Krieg oder Frieden","Gold oder Silber"], ref: "5. Mose 30,19" },
    { f: "Von welchem Berg aus sah Mose das verheißene Land?", a: ["Vom Berg Nebo","Vom Berg Karmel","Vom Berg Zion","Vom Berg Tabor"], ref: "5. Mose 34,1" },
    { f: "Wer wurde Moses Nachfolger?", a: ["Josua","Aaron","Kaleb","Gideon"], ref: "5. Mose 34,9" }
  ],
  "Josua": [
    { f: "Was sagte Gott zu Josua, bevor er ins Land zog?", a: ["Sei stark und mutig","Bleib am Jordan","Baue eine Stadt","Kehre nach Ägypten um"], ref: "Josua 1,9" },
    { f: "Welche Frau versteckte die Kundschafter in Jericho?", a: ["Rahab","Debora","Ruth","Hanna"], ref: "Josua 2,1-4" },
    { f: "Welchen Fluss durchquerte das Volk trocken?", a: ["Den Jordan","Den Nil","Den Euphrat","Den Kison"], ref: "Josua 3,17" },
    { f: "Wie viele Tage zog das Volk um Jericho?", a: ["Sieben","Drei","Zwölf","Vierzig"], ref: "Josua 6,3-4" },
    { f: "Welchen Himmelskörper ließ Gott auf Josuas Gebet stillstehen?", a: ["Die Sonne","Den Morgenstern","Den Abendstern","Das Siebengestirn"], ref: "Josua 10,12-13" },
    { f: "Was sagte Josua am Ende über sich und sein Haus?", a: ["Wir wollen dem HERRN dienen","Wir wollen nach Ägypten ziehen","Wir wollen einen König","Wir wollen in Zelten bleiben"], ref: "Josua 24,15" }
  ],
  "Richter": [
    { f: "Welche Prophetin war Richterin in Israel?", a: ["Debora","Mirjam","Hulda","Esther"], ref: "Richter 4,4" },
    { f: "Mit wie vielen Männern besiegte Gideon die Midianiter?", a: ["Mit dreihundert","Mit zehn","Mit dreitausend","Mit zehntausend"], ref: "Richter 7,7" },
    { f: "Worauf legte Gideon Wolle, um ein Zeichen von Gott zu bekommen?", a: ["Auf die Tenne","Auf den Altar","Auf das Dach","Auf einen Baum"], ref: "Richter 6,37" },
    { f: "Was durfte bei Simson nicht geschnitten werden?", a: ["Sein Haar","Sein Bart","Sein Gewand","Seine Fingernägel"], ref: "Richter 13,5" },
    { f: "Wem verriet Simson das Geheimnis seiner Kraft?", a: ["Delila","Jael","Debora","Abigail"], ref: "Richter 16,17-18" },
    { f: "Was sagt das Buch Richter über die Zeit ohne König?", a: ["Jeder tat, was recht war in seinen Augen","Alle lebten in Frieden","Jeder diente dem HERRN","Alle zogen nach Ägypten"], ref: "Richter 21,25" }
  ],
  "Ruth": [
    { f: "Warum zog die Familie Naemis aus Bethlehem weg?", a: ["Wegen einer Hungersnot","Wegen eines Krieges","Wegen eines Erdbebens","Wegen einer Hochzeit"], ref: "Ruth 1,1" },
    { f: "Was sagte Ruth zu Naemi?", a: ["Dein Volk ist mein Volk, und dein Gott ist mein Gott","Ich kehre nach Moab zurück","Ich gehe allein weiter","Du sollst mit mir nach Moab"], ref: "Ruth 1,16" },
    { f: "Wie hieß die andere Schwiegertochter Naemis?", a: ["Orpa","Hanna","Peninna","Lea"], ref: "Ruth 1,4" },
    { f: "Was sammelte Ruth auf den Feldern auf?", a: ["Ähren","Trauben","Oliven","Feigen"], ref: "Ruth 2,2" },
    { f: "Wer heiratete Ruth?", a: ["Boas","Obed","Elimelech","Isai"], ref: "Ruth 4,13" },
    { f: "Von welchem König war Ruth die Urgroßmutter?", a: ["Von David","Von Saul","Von Ahab","Von Jerobeam"], ref: "Ruth 4,17" }
  ],
  "1. Samuel": [
    { f: "Wer betete um einen Sohn und brachte Samuel ins Heiligtum?", a: ["Hanna","Peninna","Naemi","Michal"], ref: "1. Samuel 1,27-28" },
    { f: "Was antwortete Samuel, als Gott ihn in der Nacht rief?", a: ["Rede, denn dein Knecht hört","Hier bin ich nicht","Schick einen anderen","Ich fürchte mich"], ref: "1. Samuel 3,10" },
    { f: "Wer wurde der erste König Israels?", a: ["Saul","David","Salomo","Samuel"], ref: "1. Samuel 10,24" },
    { f: "Worauf sieht der HERR, wenn der Mensch auf das Äußere sieht?", a: ["Auf das Herz","Auf die Hände","Auf den Besitz","Auf die Herkunft"], ref: "1. Samuel 16,7" },
    { f: "Womit besiegte David den Philister Goliath?", a: ["Mit Schleuder und Stein","Mit Pfeil und Bogen","Mit einem Speer","Mit einer Keule"], ref: "1. Samuel 17,50" },
    { f: "Welcher Sohn Sauls war Davids treuer Freund?", a: ["Jonathan","Abner","Absalom","Ischboseth"], ref: "1. Samuel 18,1-3" }
  ],
  "2. Samuel": [
    { f: "Um wen trauerte David am Anfang des Buches mit einem Lied?", a: ["Um Saul und Jonathan","Um Samuel und Eli","Um Goliath","Um Absalom"], ref: "2. Samuel 1,17" },
    { f: "Welche Stadt eroberte David und machte sie zu seiner Stadt?", a: ["Jerusalem","Bethlehem","Samaria","Jericho"], ref: "2. Samuel 5,6-7" },
    { f: "Was brachte David mit Jubel nach Jerusalem?", a: ["Die Lade Gottes","Das goldene Kalb","Den Stab Aarons","Das Schwert Goliaths"], ref: "2. Samuel 6,15" },
    { f: "Wen lud David um Jonathans willen an seinen Tisch?", a: ["Mephiboseth","Ziba","Joab","Uria"], ref: "2. Samuel 9,7" },
    { f: "Welcher Prophet sagte David seine Sünde auf den Kopf zu?", a: ["Nathan","Elia","Jesaja","Jona"], ref: "2. Samuel 12,7" },
    { f: "Welcher Sohn Davids wollte ihm das Königreich nehmen?", a: ["Absalom","Salomo","Rehabeam","Jonathan"], ref: "2. Samuel 15,10" }
  ],
  "1. Könige": [
    { f: "Worum bat Salomo Gott?", a: ["Um ein verständiges Herz","Um ein langes Leben","Um großen Reichtum","Um den Tod seiner Feinde"], ref: "1. Könige 3,9" },
    { f: "Welches große Bauwerk baute Salomo für den HERRN?", a: ["Den Tempel","Die Stiftshütte","Die Mauer von Jericho","Den Turm von Babel"], ref: "1. Könige 6,1" },
    { f: "Welche Königin besuchte Salomo?", a: ["Die Königin von Saba","Die Königin von Persien","Isebel","Esther"], ref: "1. Könige 10,1" },
    { f: "Welche Vögel brachten Elia am Bach Krit Brot und Fleisch?", a: ["Raben","Tauben","Adler","Sperlinge"], ref: "1. Könige 17,4-6" },
    { f: "Auf welchem Berg trat Elia gegen die Propheten Baals an?", a: ["Auf dem Karmel","Auf dem Sinai","Auf dem Nebo","Auf dem Ölberg"], ref: "1. Könige 18,19-20" },
    { f: "Was geschah nach Salomos Tod mit dem Königreich?", a: ["Es wurde geteilt","Es wurde sofort zerstört","Es zog nach Ägypten","Es blieb ohne König"], ref: "1. Könige 12,19-20" }
  ],
  "2. Könige": [
    { f: "Wie kam Elia in den Himmel?", a: ["Im Sturmwind","Auf einer Leiter","In einer Wolke mit Mose","Auf einem Schiff"], ref: "2. Könige 2,11" },
    { f: "Was vermehrte sich im Haus der Witwe, der Elisa half?", a: ["Das Öl","Der Wein","Das Mehl","Das Silber"], ref: "2. Könige 4,2-6" },
    { f: "Wie oft tauchte Naeman im Jordan unter?", a: ["Siebenmal","Einmal","Dreimal","Zwölfmal"], ref: "2. Könige 5,14" },
    { f: "Welches Volk führte das Nordreich Israel gefangen weg?", a: ["Die Assyrer","Die Ägypter","Die Perser","Die Römer"], ref: "2. Könige 17,6" },
    { f: "Was fand man unter König Josia im Haus des HERRN?", a: ["Das Buch des Gesetzes","Die Krone Davids","Einen Schatz aus Ophir","Die Arche Noahs"], ref: "2. Könige 22,8" },
    { f: "Welcher König von Babel eroberte Jerusalem?", a: ["Nebukadnezar","Kyrus","Sanherib","Darius"], ref: "2. Könige 25,1" }
  ],
  "1. Chronik": [
    { f: "Womit beginnt das 1. Buch der Chronik?", a: ["Mit Adam und einem Geschlechtsregister","Mit Davids Krönung","Mit dem Tempelbau","Mit dem Auszug aus Ägypten"], ref: "1. Chronik 1,1" },
    { f: "Was erbat Jabez von Gott?", a: ["Dass er ihn segne und sein Gebiet erweitere","Dass er König werde","Dass er lange schlafe","Dass er einen Tempel baue"], ref: "1. Chronik 4,10" },
    { f: "Wen setzte David ein, um dem HERRN zu singen und zu danken?", a: ["Asaph und seine Brüder","Joab und seine Männer","Die Philister","Die Söhne Sauls"], ref: "1. Chronik 16,7" },
    { f: "Wer durfte den Tempel nicht bauen, obwohl er es wollte?", a: ["David","Salomo","Hiskia","Josia"], ref: "1. Chronik 22,7-8" },
    { f: "Wem übergab David den Plan für den Tempel?", a: ["Seinem Sohn Salomo","Dem Propheten Nathan","Dem Feldherrn Joab","Seinem Sohn Absalom"], ref: "1. Chronik 28,11" },
    { f: "Was sagte David, als das Volk für den Tempel gab?", a: ["Von dir kommt alles, und aus deiner Hand haben wir dir gegeben","Es ist noch lange nicht genug","Gebt lieber alles mir","Behaltet euer Gold"], ref: "1. Chronik 29,14" }
  ],
  "2. Chronik": [
    { f: "Was erfüllte das Haus des HERRN, als Salomo fertig gebetet hatte?", a: ["Die Herrlichkeit des HERRN","Ein großer Regen","Der Duft von Brot","Ein Schwarm Vögel"], ref: "2. Chronik 7,1" },
    { f: "Was verspricht Gott, wenn sein Volk sich demütigt und betet?", a: ["Ihre Sünden zu vergeben und ihr Land zu heilen","Ihnen viele Pferde zu geben","Sie nach Ägypten zu führen","Ihnen nie mehr Arbeit zu geben"], ref: "2. Chronik 7,14" },
    { f: "Wen stellte Josaphat vor das Heer?", a: ["Sänger, die den HERRN lobten","Die stärksten Reiter","Bogenschützen","Kriegswagen"], ref: "2. Chronik 20,21" },
    { f: "Wie alt war Joas, als er König wurde?", a: ["Sieben Jahre","Zwanzig Jahre","Vierzig Jahre","Dreißig Jahre"], ref: "2. Chronik 24,1" },
    { f: "Welches Fest ließ König Hiskia wieder für das ganze Volk feiern?", a: ["Das Passah","Das Purimfest","Das Halljahr","Die Tempelweihe"], ref: "2. Chronik 30,1" },
    { f: "Welcher König erlaubte am Ende den Wiederaufbau des Tempels?", a: ["Kyrus von Persien","Nebukadnezar von Babel","Der Pharao Necho","Sanherib von Assyrien"], ref: "2. Chronik 36,22-23" }
  ],
  "Esra": [
    { f: "Wozu rief König Kyrus die Juden auf?", a: ["Das Haus des HERRN in Jerusalem zu bauen","Nach Ägypten zu ziehen","Persien zu verteidigen","Eine Mauer um Babel zu bauen"], ref: "Esra 1,2-3" },
    { f: "Wer leitete mit Jeschua den Wiederaufbau des Tempels?", a: ["Serubbabel","Mordechai","Daniel","Hiskia"], ref: "Esra 3,8" },
    { f: "Was hörte man, als der Grund des Tempels gelegt wurde?", a: ["Freudengeschrei und lautes Weinen","Nur Stille","Den Klang von Schwertern","Ein Erdbeben"], ref: "Esra 3,12-13" },
    { f: "Welche Propheten ermutigten die Juden beim Bau?", a: ["Haggai und Sacharja","Elia und Elisa","Jona und Nahum","Amos und Hosea"], ref: "Esra 5,1" },
    { f: "Worauf hatte Esra sein Herz gerichtet?", a: ["Das Gesetz des HERRN zu erforschen und zu lehren","Ein großes Haus zu bauen","König zu werden","Schätze zu sammeln"], ref: "Esra 7,10" },
    { f: "Was rief Esra am Fluss Ahava aus?", a: ["Ein Fasten","Einen Krieg","Eine Hochzeit","Eine Volkszählung"], ref: "Esra 8,21" }
  ],
  "Nehemia": [
    { f: "Welche Aufgabe hatte Nehemia am Königshof?", a: ["Er war Mundschenk","Er war Feldherr","Er war Schreiber","Er war Baumeister"], ref: "Nehemia 1,11" },
    { f: "Was wollte Nehemia in Jerusalem wieder aufbauen?", a: ["Die Mauer","Den Palast Davids","Den Hafen","Den Garten des Königs"], ref: "Nehemia 2,17" },
    { f: "Wer spottete über den Bau der Mauer?", a: ["Sanballat und Tobija","Haman und Seresch","Goliath und Achis","Ahab und Isebel"], ref: "Nehemia 4,1-3" },
    { f: "Was hielten die Bauleute neben der Arbeit bereit?", a: ["Ihre Waffen","Ihre Instrumente","Ihre Netze","Ihre Kronen"], ref: "Nehemia 4,11" },
    { f: "In wie vielen Tagen wurde die Mauer fertig?", a: ["In zweiundfünfzig","In sieben","In hundertzwanzig","In dreihundert"], ref: "Nehemia 6,15" },
    { f: "Was ist nach Nehemia 8 die Stärke des Volkes?", a: ["Die Freude am HERRN","Die hohe Mauer","Das große Heer","Das viele Gold"], ref: "Nehemia 8,10" }
  ],
  "Esther": [
    { f: "Über welches Reich herrschte König Ahasveros?", a: ["Über Persien und Medien","Über Ägypten","Über Rom","Über Assyrien"], ref: "Esther 1,3" },
    { f: "Wer hatte Esther als Pflegetochter aufgezogen?", a: ["Mordechai","Haman","Nehemia","Hegai"], ref: "Esther 2,7" },
    { f: "Wer wollte alle Juden vernichten?", a: ["Haman","Mordechai","Memuchan","Hatach"], ref: "Esther 3,5-6" },
    { f: "Was sagte Esther, bevor sie zum König ging?", a: ["Komme ich um, so komme ich um!","Ich gehe nie zum König","Schickt einen anderen","Der König muss zu mir kommen"], ref: "Esther 4,16" },
    { f: "Wen musste Haman auf einem Pferd durch die Stadt führen?", a: ["Mordechai","Esther","Den König","Seinen Sohn"], ref: "Esther 6,10-11" },
    { f: "Welches Fest erinnert an die Rettung der Juden?", a: ["Purim","Passah","Pfingsten","Das Laubhüttenfest"], ref: "Esther 9,26-28" }
  ],
  "Hiob": [
    { f: "Aus welchem Land kam Hiob?", a: ["Aus dem Land Uz","Aus Ägypten","Aus Moab","Aus Persien"], ref: "Hiob 1,1" },
    { f: "Was sagte Hiob, als er alles verloren hatte?", a: ["Der HERR hat gegeben, der HERR hat genommen","Ich will nie mehr beten","Meine Freunde sind schuld","Gott hat mich nie gekannt"], ref: "Hiob 1,21" },
    { f: "Wie viele Freunde kamen zuerst, um Hiob zu trösten?", a: ["Drei","Sieben","Zwei","Zwölf"], ref: "Hiob 2,11" },
    { f: "Was weiß Hiob mitten im Leid?", a: ["Dass sein Erlöser lebt","Dass seine Freunde recht haben","Dass er reich wird","Dass Gott ihn vergessen hat"], ref: "Hiob 19,25" },
    { f: "Woraus antwortete der HERR dem Hiob?", a: ["Aus dem Gewittersturm","Aus dem Dornbusch","Aus dem Meer","Aus dem Tempel"], ref: "Hiob 38,1" },
    { f: "Wie viel gab der HERR Hiob am Ende?", a: ["Doppelt so viel, wie er gehabt hatte","Halb so viel wie vorher","Nur das Haus zurück","Gar nichts mehr"], ref: "Hiob 42,10" }
  ],
  "Psalmen": [
    { f: "Wie beginnt Psalm 23?", a: ["Der HERR ist mein Hirte","Lobe den HERRN, meine Seele","Aus der Tiefe rufe ich","Der HERR ist König"], ref: "Psalm 23,1" },
    { f: "Wie viele Psalmen enthält das Buch?", a: ["150","66","100","176"], ref: "Psalm 150" },
    { f: "Womit wird der Mann verglichen, der Lust hat am Gesetz des HERRN?", a: ["Mit einem Baum an Wasserbächen","Mit einem Schiff im Sturm","Mit einem Löwen","Mit einem Haus auf Sand"], ref: "Psalm 1,2-3" },
    { f: "Was erzählen die Himmel?", a: ["Die Ehre Gottes","Das Wetter","Die Zahl der Menschen","Die Taten der Könige"], ref: "Psalm 19,2" },
    { f: "Was ist Gottes Wort nach Psalm 119?", a: ["Eine Leuchte für den Fuß","Ein Stein im Weg","Ein Schiff auf dem Meer","Ein Schleier vor dem Gesicht"], ref: "Psalm 119,105" },
    { f: "Worum bat David in Psalm 51?", a: ["Um ein reines Herz","Um ein großes Heer","Um eine neue Krone","Um reiche Ernte"], ref: "Psalm 51,12" }
  ],
  "Sprüche": [
    { f: "Was ist der Anfang der Erkenntnis?", a: ["Die Furcht des HERRN","Das Alter","Der Reichtum","Das Reisen"], ref: "Sprüche 1,7" },
    { f: "Von welchem Tier soll der Faule lernen?", a: ["Von der Ameise","Vom Löwen","Vom Adler","Vom Esel"], ref: "Sprüche 6,6" },
    { f: "Worauf soll man sich nicht verlassen?", a: ["Auf seinen Verstand","Auf den HERRN","Auf den Rat der Weisen","Auf Gottes Wort"], ref: "Sprüche 3,5" },
    { f: "Was wendet eine sanfte Antwort ab?", a: ["Den Grimm","Den Hunger","Den Regen","Die Müdigkeit"], ref: "Sprüche 15,1" },
    { f: "Was kommt vor dem Fall?", a: ["Hochmut","Demut","Freude","Weisheit"], ref: "Sprüche 16,18" },
    { f: "Wen beschreibt das letzte Kapitel der Sprüche?", a: ["Eine tugendhafte Frau","Einen reichen König","Einen jungen Hirten","Einen fremden Händler"], ref: "Sprüche 31,10" }
  ],
  "Prediger": [
    { f: "Welches Wort steht gleich am Anfang des Buches immer wieder?", a: ["Nichtigkeit","Hoffnung","Freiheit","Gnade"], ref: "Prediger 1,2" },
    { f: "Was gibt es nach dem Prediger nicht unter der Sonne?", a: ["Etwas Neues","Etwas Altes","Etwas Schweres","Etwas Schönes"], ref: "Prediger 1,9" },
    { f: "Was hat alles nach Prediger 3?", a: ["Seine bestimmte Stunde","Seinen Preis","Seinen König","Sein Gewicht"], ref: "Prediger 3,1" },
    { f: "Was hat Gott den Menschen ins Herz gelegt?", a: ["Die Ewigkeit","Die Angst","Den Reichtum","Den Schlaf"], ref: "Prediger 3,11" },
    { f: "Welche Schnur zerreißt nicht so schnell?", a: ["Eine dreifache","Eine goldene","Eine kurze","Eine nasse"], ref: "Prediger 4,12" },
    { f: "Was ist am Ende die Hauptsumme?", a: ["Fürchte Gott und halte seine Gebote","Sammle so viel du kannst","Reise in ferne Länder","Vertraue nur dir selbst"], ref: "Prediger 12,13" }
  ],
  "Hohelied": [
    { f: "Von wem ist das Hohelied nach dem ersten Vers?", a: ["Von Salomo","Von David","Von Mose","Von Asaph"], ref: "Hoheslied 1,1" },
    { f: "Wovon handelt das Hohelied?", a: ["Von der Liebe zwischen Braut und Bräutigam","Vom Bau des Tempels","Von einer Wanderung durch die Wüste","Von einem großen Krieg"], ref: "Hoheslied 4,9-10" },
    { f: "Mit welcher Blume unter Dornen wird die Freundin verglichen?", a: ["Mit einer Lilie","Mit einer Distel","Mit einem Mohn","Mit einer Tulpe"], ref: "Hoheslied 2,2" },
    { f: "Welche kleinen Tiere verderben die Weinberge?", a: ["Füchse","Mäuse","Hasen","Raben"], ref: "Hoheslied 2,15" },
    { f: "So stark wie was ist die Liebe?", a: ["Wie der Tod","Wie ein Stier","Wie der Wind","Wie ein Turm"], ref: "Hoheslied 8,6" },
    { f: "Was kann die Liebe nicht auslöschen?", a: ["Große Wasser","Ein kleiner Funke","Ein langer Weg","Der Schnee"], ref: "Hoheslied 8,7" }
  ],
  "Jesaja": [
    { f: "Was antwortete Jesaja, als Gott fragte, wen er senden soll?", a: ["Hier bin ich, sende mich!","Ich bin zu jung","Sende meinen Bruder","Ich fliehe nach Tarsis"], ref: "Jesaja 6,8" },
    { f: "Was riefen die Seraphim einander zu?", a: ["Heilig, heilig, heilig","Friede auf Erden","Fürchtet euch nicht","Wehe der Stadt"], ref: "Jesaja 6,3" },
    { f: "Welchen Namen soll der Sohn der Jungfrau bekommen?", a: ["Immanuel","Samuel","Daniel","Benjamin"], ref: "Jesaja 7,14" },
    { f: "Wie heißt das verheißene Kind in Jesaja 9?", a: ["Friedefürst","Kriegsheld von Babel","Richter der Wüste","Hüter der Schafe"], ref: "Jesaja 9,5" },
    { f: "Was bekommen die, die auf den HERRN harren?", a: ["Neue Kraft","Viel Silber","Ein großes Haus","Neue Kleider"], ref: "Jesaja 40,31" },
    { f: "Womit wird der leidende Knecht in Jesaja 53 verglichen?", a: ["Mit einem Lamm, das zur Schlachtbank geführt wird","Mit einem brüllenden Löwen","Mit einem Adler in der Höhe","Mit einem starken Turm"], ref: "Jesaja 53,7" }
  ],
  "Jeremia": [
    { f: "Was wandte Jeremia ein, als Gott ihn berief?", a: ["Ich bin noch zu jung","Ich bin schon zu alt","Ich habe kein Pferd","Ich kenne den Weg nicht"], ref: "Jeremia 1,6" },
    { f: "Wessen Arbeit sah Jeremia, als Gott zu ihm sprach?", a: ["Die eines Töpfers","Die eines Fischers","Die eines Schmieds","Die eines Hirten"], ref: "Jeremia 18,2-4" },
    { f: "Wohin warf man Jeremia, sodass er im Schlamm versank?", a: ["In eine Zisterne","In den Jordan","In eine Löwengrube","In einen Ofen"], ref: "Jeremia 38,6" },
    { f: "Wie viele Jahre sollte die Gefangenschaft in Babel dauern?", a: ["Siebzig","Sieben","Vierzig","Hundert"], ref: "Jeremia 25,11" },
    { f: "Welche Gedanken hat Gott über sein Volk?", a: ["Gedanken des Friedens","Gedanken der Rache","Gedanken des Vergessens","Gedanken des Krieges"], ref: "Jeremia 29,11" },
    { f: "Was verheißt Gott in Jeremia 31?", a: ["Einen neuen Bund","Einen neuen Krieg","Eine neue Flut","Ein neues Meer"], ref: "Jeremia 31,31" }
  ],
  "Klagelieder": [
    { f: "Worüber klagen die Klagelieder?", a: ["Über das zerstörte Jerusalem","Über den Tod Goliaths","Über die Flut","Über den Turm von Babel"], ref: "Klagelieder 1,1" },
    { f: "Womit wird die Stadt am Anfang verglichen?", a: ["Mit einer Witwe","Mit einer Braut","Mit einem Löwen","Mit einem Garten"], ref: "Klagelieder 1,1" },
    { f: "Was ist jeden Morgen neu?", a: ["Gottes Barmherzigkeit","Die Sorge der Menschen","Der Zorn der Feinde","Die Mauer der Stadt"], ref: "Klagelieder 3,22-23" },
    { f: "Was sagt der Beter in Kapitel 3 über den HERRN?", a: ["Der HERR ist mein Teil","Der HERR ist fern","Der HERR ist verstummt","Der HERR ist mein Feind für immer"], ref: "Klagelieder 3,24" },
    { f: "Was ist gut für den Menschen?", a: ["Schweigend auf die Rettung des HERRN zu hoffen","Schnell zu fliehen","Laut zu streiten","Viel Gold zu sammeln"], ref: "Klagelieder 3,26" },
    { f: "Worum bittet das Volk am Ende des Buches?", a: ["Bringe uns zu dir zurück, HERR","Gib uns einen neuen Turm","Lass uns nach Ägypten ziehen","Gib uns viele Pferde"], ref: "Klagelieder 5,21" }
  ],
  "Hesekiel": [
    { f: "Was sollte Hesekiel in einer Vision essen?", a: ["Eine Buchrolle","Einen Honigkuchen","Eine Feige","Ein Stück Fisch"], ref: "Hesekiel 3,1-3" },
    { f: "Wozu setzte Gott Hesekiel für das Haus Israel ein?", a: ["Als Wächter","Als König","Als Feldherrn","Als Fischer"], ref: "Hesekiel 3,17" },
    { f: "Womit war die Ebene in der Vision von Kapitel 37 gefüllt?", a: ["Mit Totengebeinen","Mit Schafen","Mit Weizen","Mit Zelten"], ref: "Hesekiel 37,1" },
    { f: "Was will Gott statt des steinernen Herzens geben?", a: ["Ein fleischernes Herz","Ein goldenes Herz","Ein tapferes Herz","Ein stummes Herz"], ref: "Hesekiel 36,26" },
    { f: "Gegen wen redet Hesekiel in Kapitel 34, weil sie sich selbst weiden?", a: ["Gegen die Hirten Israels","Gegen die Fischer","Gegen die Töpfer","Gegen die Sänger"], ref: "Hesekiel 34,2" },
    { f: "Was floss in der Vision unter der Schwelle des Tempels hervor?", a: ["Wasser","Öl","Wein","Honig"], ref: "Hesekiel 47,1" }
  ],
  "Daniel": [
    { f: "Welche Speise wollten Daniel und seine Freunde statt der Königsspeise?", a: ["Gemüse und Wasser","Fleisch und Wein","Fisch und Honig","Brot und Milch"], ref: "Daniel 1,12" },
    { f: "Was deutete Daniel dem König Nebukadnezar?", a: ["Einen Traum von einem großen Bild","Ein Lied der Sänger","Eine Landkarte","Den Flug der Vögel"], ref: "Daniel 2,31" },
    { f: "Wie viele Männer sah der König im Feuerofen?", a: ["Vier","Drei","Zwei","Sieben"], ref: "Daniel 3,25" },
    { f: "Was erschien bei Belsazars Fest an der Wand?", a: ["Finger einer Menschenhand, die schrieben","Ein helles Licht","Ein Bild des Königs","Eine Schlange"], ref: "Daniel 5,5" },
    { f: "Warum wurde Daniel in die Löwengrube geworfen?", a: ["Weil er zu seinem Gott betete","Weil er gestohlen hatte","Weil er geflohen war","Weil er den König verletzt hatte"], ref: "Daniel 6,12-17" },
    { f: "Wie oft am Tag betete Daniel?", a: ["Dreimal","Einmal","Siebenmal","Zwölfmal"], ref: "Daniel 6,11" }
  ],
  "Hosea": [
    { f: "Wie hieß die Frau Hoseas?", a: ["Gomer","Isebel","Hulda","Abigail"], ref: "Hosea 1,3" },
    { f: "Wofür ist Hoseas Ehe ein Bild?", a: ["Für Gottes Liebe zu seinem untreuen Volk","Für den Krieg gegen Babel","Für den Bau des Tempels","Für eine reiche Ernte"], ref: "Hosea 3,1" },
    { f: "Woran hat Gott Wohlgefallen und nicht am Opfer?", a: ["An Liebe","An Gold","An Musik","An Feiertagen"], ref: "Hosea 6,6" },
    { f: "Was ernten die, die Wind säen?", a: ["Sturm","Regen","Weizen","Frieden"], ref: "Hosea 8,7" },
    { f: "Woher rief Gott seinen Sohn, als Israel jung war?", a: ["Aus Ägypten","Aus Babel","Aus Ninive","Aus Edom"], ref: "Hosea 11,1" },
    { f: "Woran geht das Volk nach Hosea 4 zugrunde?", a: ["Aus Mangel an Erkenntnis","Aus Mangel an Pferden","Aus Mangel an Gold","Aus Mangel an Regen"], ref: "Hosea 4,6" }
  ],
  "Joel": [
    { f: "Welche Tiere fraßen das Land kahl?", a: ["Heuschrecken","Mäuse","Löwen","Schafe"], ref: "Joel 1,4" },
    { f: "Was sollen die Menschen zerreißen?", a: ["Ihre Herzen und nicht ihre Kleider","Ihre Zelte","Ihre Briefe","Ihre Netze"], ref: "Joel 2,13" },
    { f: "Was will Gott über alles Fleisch ausgießen?", a: ["Seinen Geist","Feines Öl","Starken Wein","Kaltes Wasser"], ref: "Joel 3,1" },
    { f: "Wer wird gerettet werden?", a: ["Wer den Namen des HERRN anruft","Wer schnell läuft","Wer viel besitzt","Wer weit weg wohnt"], ref: "Joel 3,5" },
    { f: "Welcher Tag ist nach Joel nahe?", a: ["Der Tag des HERRN","Der Tag der Ernte","Der Tag des Königs","Der Tag der Hochzeit"], ref: "Joel 1,15" },
    { f: "Was will Gott seinem Volk erstatten?", a: ["Die Jahre, die die Heuschrecken fraßen","Den Zehnten","Die verlorenen Schiffe","Die alten Kronen"], ref: "Joel 2,25" }
  ],
  "Amos": [
    { f: "Was war Amos von Beruf, bevor er Prophet wurde?", a: ["Hirte","Fischer","Zeltmacher","Arzt"], ref: "Amos 7,14" },
    { f: "Aus welchem Ort kam Amos?", a: ["Aus Tekoa","Aus Nazareth","Aus Jericho","Aus Ninive"], ref: "Amos 1,1" },
    { f: "Wie soll das Recht einherfluten?", a: ["Wie Wasser","Wie Honig","Wie Sand","Wie Feuer"], ref: "Amos 5,24" },
    { f: "Was hielt der Herr in einer Vision in der Hand?", a: ["Ein Senkblei","Eine Harfe","Ein Schwert","Einen Krug"], ref: "Amos 7,7" },
    { f: "Was sah Amos in der Vision von Kapitel 8?", a: ["Einen Korb mit reifem Obst","Ein leeres Boot","Eine goldene Krone","Einen brennenden Busch"], ref: "Amos 8,1" },
    { f: "Wonach werden die Menschen einmal hungern?", a: ["Nach den Worten des HERRN","Nach Fleisch","Nach Gold","Nach Honig"], ref: "Amos 8,11" }
  ],
  "Obadja": [
    { f: "Gegen welches Volk richtet sich das Buch Obadja?", a: ["Gegen Edom","Gegen Ägypten","Gegen Babel","Gegen Rom"], ref: "Obadja 1,1" },
    { f: "Wo wohnte dieses Volk und fühlte sich sicher?", a: ["In Felsklüften","Auf dem Meer","In der Ebene am Jordan","Im Wald"], ref: "Obadja 1,3" },
    { f: "Welche Haltung hatte Edom betrogen?", a: ["Der Übermut seines Herzens","Die Müdigkeit","Die Traurigkeit","Die Freundlichkeit"], ref: "Obadja 1,3" },
    { f: "Gegen welchen Bruder hatte Edom gefrevelt?", a: ["Gegen Jakob","Gegen Isaak","Gegen Lot","Gegen Ismael"], ref: "Obadja 1,10" },
    { f: "Mit welchem Vogel vergleicht Obadja das hohe Nest Edoms?", a: ["Mit dem Adler","Mit der Taube","Mit dem Raben","Mit dem Sperling"], ref: "Obadja 1,4" },
    { f: "Wem wird am Ende die Königsherrschaft gehören?", a: ["Dem HERRN","Dem König von Edom","Dem Pharao","Dem König von Babel"], ref: "Obadja 1,21" }
  ],
  "Jona": [
    { f: "In welche Stadt schickte Gott Jona?", a: ["Nach Ninive","Nach Tarsis","Nach Damaskus","Nach Jericho"], ref: "Jona 1,2" },
    { f: "Wohin wollte Jona stattdessen fliehen?", a: ["Nach Tarsis","Nach Bethlehem","Nach Babel","Nach Moab"], ref: "Jona 1,3" },
    { f: "Wie lange war Jona im Bauch des Fisches?", a: ["Drei Tage und drei Nächte","Einen Tag","Sieben Tage","Vierzig Tage"], ref: "Jona 2,1" },
    { f: "Was taten die Leute von Ninive nach der Predigt?", a: ["Sie glaubten Gott und fasteten","Sie lachten über Jona","Sie warfen Jona hinaus","Sie flohen aus der Stadt"], ref: "Jona 3,5" },
    { f: "Was ließ Gott über Jona wachsen, um ihm Schatten zu geben?", a: ["Eine Rizinusstaude","Einen Weinstock","Eine Zeder","Einen Feigenbaum"], ref: "Jona 4,6" },
    { f: "Was zerstörte die Pflanze am nächsten Morgen?", a: ["Ein Wurm","Ein Löwe","Ein Hagel","Ein Feuer"], ref: "Jona 4,7" }
  ],
  "Micha": [
    { f: "Aus welcher kleinen Stadt soll der Herrscher über Israel kommen?", a: ["Aus Bethlehem-Ephrata","Aus Samaria","Aus Jericho","Aus Kapernaum"], ref: "Micha 5,1" },
    { f: "Wozu werden die Völker ihre Schwerter umschmieden?", a: ["Zu Pflugscharen","Zu Kronen","Zu Glocken","Zu Ketten"], ref: "Micha 4,3" },
    { f: "Was fordert der HERR nach Micha 6?", a: ["Recht tun, Güte lieben und demütig wandeln mit Gott","Viele Opfer und lange Reisen","Schwere Rüstung und Mut","Gold für den Tempel"], ref: "Micha 6,8" },
    { f: "Wohin wirft Gott die Sünden seines Volkes?", a: ["In die Tiefen des Meeres","In den Ofen","In die Wüste","In den Jordan"], ref: "Micha 7,19" },
    { f: "Unter welchem Baum wird jeder sicher sitzen?", a: ["Unter seinem Feigenbaum","Unter seiner Zeder","Unter seiner Palme","Unter seiner Eiche"], ref: "Micha 4,4" },
    { f: "Aus welchem Ort stammte Micha?", a: ["Aus Moreschet","Aus Tekoa","Aus Anatot","Aus Elkosch"], ref: "Micha 1,1" }
  ],
  "Nahum": [
    { f: "Gegen welche Stadt richtet sich das Buch Nahum?", a: ["Gegen Ninive","Gegen Jerusalem","Gegen Jericho","Gegen Korinth"], ref: "Nahum 1,1" },
    { f: "Woher kam Nahum?", a: ["Aus Elkosch","Aus Tekoa","Aus Bethlehem","Aus Tarsus"], ref: "Nahum 1,1" },
    { f: "Was ist der HERR am Tag der Not?", a: ["Eine Zuflucht","Ein Fremder","Ein Wanderer","Ein Schatten"], ref: "Nahum 1,7" },
    { f: "Was wird über den Zorn des HERRN gesagt?", a: ["Er ist langsam zum Zorn und von großer Kraft","Er zürnt jeden Morgen","Er kennt keinen Zorn","Er zürnt nur den Tieren"], ref: "Nahum 1,3" },
    { f: "Wessen Füße sieht man auf den Bergen?", a: ["Die eines Freudenboten","Die eines Diebes","Die eines Jägers","Die eines Königs"], ref: "Nahum 2,1" },
    { f: "Wie nennt Nahum die Stadt in Kapitel 3?", a: ["Blutstadt","Friedensstadt","Goldene Stadt","Palmenstadt"], ref: "Nahum 3,1" }
  ],
  "Habakuk": [
    { f: "Was fragte Habakuk den HERRN gleich am Anfang?", a: ["Wie lange rufe ich schon, ohne dass du hörst?","Wo ist mein Haus?","Wann beginnt die Ernte?","Wer baut den Tempel?"], ref: "Habakuk 1,2" },
    { f: "Welches Volk ließ Gott zur Strafe kommen?", a: ["Die Chaldäer","Die Philister","Die Römer","Die Ägypter"], ref: "Habakuk 1,6" },
    { f: "Wohin stellte sich Habakuk, um Gottes Antwort zu erwarten?", a: ["Auf seine Warte","In eine Höhle","An den Jordan","Auf ein Schiff"], ref: "Habakuk 2,1" },
    { f: "Wodurch wird der Gerechte leben?", a: ["Durch seinen Glauben","Durch seine Kraft","Durch sein Gold","Durch seine Klugheit"], ref: "Habakuk 2,4" },
    { f: "Was soll vor dem HERRN in seinem heiligen Tempel sein?", a: ["Die ganze Erde soll stille sein","Lauter Streit","Ein großer Markt","Ein Festmahl"], ref: "Habakuk 2,20" },
    { f: "Worüber will Habakuk sich auch ohne Ernte freuen?", a: ["Über den HERRN","Über sein Vieh","Über seinen Wein","Über seine Feinde"], ref: "Habakuk 3,17-18" }
  ],
  "Zephanja": [
    { f: "Welcher Tag steht im Mittelpunkt des Buches?", a: ["Der große Tag des HERRN","Der Tag der Tempelweihe","Der Tag der Hochzeit","Der Tag des Auszugs"], ref: "Zephanja 1,14" },
    { f: "Unter welchem König redete Gott zu Zephanja?", a: ["Unter Josia","Unter David","Unter Ahab","Unter Salomo"], ref: "Zephanja 1,1" },
    { f: "Womit durchsucht Gott Jerusalem?", a: ["Mit Leuchten","Mit Hunden","Mit Netzen","Mit Pferden"], ref: "Zephanja 1,12" },
    { f: "Was sollen die Demütigen im Land suchen?", a: ["Den HERRN","Das Gold","Den Krieg","Das Meer"], ref: "Zephanja 2,3" },
    { f: "Was tut Gott über sein Volk nach Zephanja 3?", a: ["Er freut sich mit Jubel","Er schweigt für immer","Er klagt ohne Ende","Er wendet sich ab"], ref: "Zephanja 3,17" },
    { f: "Welche stolze Stadt soll zur Wüste werden?", a: ["Ninive","Jerusalem","Bethlehem","Hebron"], ref: "Zephanja 2,13" }
  ],
  "Haggai": [
    { f: "Wozu forderte Haggai das Volk auf?", a: ["Das Haus des HERRN zu bauen","In den Krieg zu ziehen","Nach Babel zurückzukehren","Eine Flotte zu bauen"], ref: "Haggai 1,8" },
    { f: "Worin wohnten die Leute, während das Haus Gottes in Trümmern lag?", a: ["In getäfelten Häusern","In Zelten","In Höhlen","In Schiffen"], ref: "Haggai 1,4" },
    { f: "Wohin steckte der Lohnarbeiter seinen Lohn?", a: ["In einen durchlöcherten Beutel","In eine goldene Kiste","In einen Tonkrug","In die Erde"], ref: "Haggai 1,6" },
    { f: "Wer war damals Statthalter von Juda?", a: ["Serubbabel","Nehemia","Daniel","Mordechai"], ref: "Haggai 1,1" },
    { f: "Wie soll die Herrlichkeit des neuen Hauses sein?", a: ["Größer als die des früheren","Kleiner als die des früheren","Genau gleich","Ganz verborgen"], ref: "Haggai 2,9" },
    { f: "Was gehört nach Haggai dem HERRN?", a: ["Das Silber und das Gold","Nur das Meer","Nur der Himmel","Nur das Vieh"], ref: "Haggai 2,8" }
  ],
  "Sacharja": [
    { f: "Wodurch soll es geschehen, nicht durch Macht und nicht durch Kraft?", a: ["Durch Gottes Geist","Durch ein großes Heer","Durch kluge Pläne","Durch viel Geld"], ref: "Sacharja 4,6" },
    { f: "Worauf reitet der König, der zu Zion kommt?", a: ["Auf einem Esel","Auf einem Kamel","Auf einem Elefanten","Auf einem Löwen"], ref: "Sacharja 9,9" },
    { f: "Was sah Sacharja in Kapitel 4?", a: ["Einen goldenen Leuchter und zwei Ölbäume","Ein Schiff und zwei Anker","Einen Ofen und zwei Löwen","Einen Turm und zwei Tore"], ref: "Sacharja 4,2-3" },
    { f: "Wie hieß der Hohepriester mit den unreinen Kleidern?", a: ["Jeschua","Aaron","Eli","Kajaphas"], ref: "Sacharja 3,1-3" },
    { f: "Wie viele Silberlinge wurden als Lohn abgewogen?", a: ["Dreißig","Zehn","Zwanzig","Hundert"], ref: "Sacharja 11,12" },
    { f: "Was verspricht Gott, wenn das Volk zu ihm umkehrt?", a: ["Dass er sich zu ihm kehrt","Dass er sich ausruht","Dass er die Erde flutet","Dass er schweigt"], ref: "Sacharja 1,3" }
  ],
  "Maleachi": [
    { f: "Was sagt Gott am Anfang des Buches zu seinem Volk?", a: ["Ich habe euch geliebt","Ich habe euch vergessen","Ich kenne euch nicht","Ich ziehe fort"], ref: "Maleachi 1,2" },
    { f: "Was für Tiere brachten die Leute Gott als Opfer?", a: ["Blinde und lahme","Die allerbesten","Goldene","Nur junge Löwen"], ref: "Maleachi 1,8" },
    { f: "Was soll das Volk ganz in das Vorratshaus bringen?", a: ["Den Zehnten","Die Waffen","Die Briefe","Die Netze"], ref: "Maleachi 3,10" },
    { f: "Was wird über denen aufgehen, die Gottes Namen fürchten?", a: ["Die Sonne der Gerechtigkeit","Der Mond von Babel","Ein dunkler Nebel","Ein Stern aus Ägypten"], ref: "Maleachi 3,20" },
    { f: "Welchen Propheten will Gott vor dem Tag des HERRN senden?", a: ["Elia","Mose","Jona","Samuel"], ref: "Maleachi 3,23" },
    { f: "Was sagt Gott über sich selbst in Maleachi 3?", a: ["Ich, der HERR, verändere mich nicht","Ich werde müde","Ich habe keinen Namen","Ich wohne nur auf dem Berg"], ref: "Maleachi 3,6" }
  ],
  "Matthäus": [
    { f: "Wer kam aus dem Osten, um den neugeborenen König anzubeten?", a: ["Weise","Hirten","Soldaten","Fischer"], ref: "Matthäus 2,1-2" },
    { f: "Wo hielt Jesus die Rede mit den Seligpreisungen?", a: ["Auf einem Berg","In einem Boot","Im Tempel","In einem Haus"], ref: "Matthäus 5,1-2" },
    { f: "Wer ist glückselig, weil ihm das Reich der Himmel gehört?", a: ["Die geistlich Armen","Die Reichen","Die Mächtigen","Die Gelehrten"], ref: "Matthäus 5,3" },
    { f: "Worauf baute der kluge Mann sein Haus?", a: ["Auf den Felsen","Auf den Sand","Auf einen Baum","Auf ein Schiff"], ref: "Matthäus 7,24" },
    { f: "Mit welchem kleinen Samen vergleicht Jesus das Reich der Himmel?", a: ["Mit einem Senfkorn","Mit einem Apfelkern","Mit einem Gerstenkorn","Mit einem Feigenkern"], ref: "Matthäus 13,31" },
    { f: "Was befiehlt Jesus seinen Jüngern am Ende?", a: ["Geht hin und macht zu Jüngern alle Völker","Bleibt für immer in Galiläa","Baut einen neuen Tempel","Erzählt niemandem davon"], ref: "Matthäus 28,19" }
  ],
  "Markus": [
    { f: "Wer taufte Jesus im Jordan?", a: ["Johannes","Petrus","Philippus","Jakobus"], ref: "Markus 1,9" },
    { f: "Wie kam der Gelähmte zu Jesus?", a: ["Durch das abgedeckte Dach","Mit einem Boot","Auf einem Esel","Durch ein Fenster in der Stadtmauer"], ref: "Markus 2,4" },
    { f: "Was tat Jesus im Boot, als der Sturm kam?", a: ["Er schlief","Er ruderte","Er sang","Er fischte"], ref: "Markus 4,38" },
    { f: "Wie hieß der blinde Bettler bei Jericho?", a: ["Bartimäus","Zachäus","Lazarus","Nikodemus"], ref: "Markus 10,46" },
    { f: "Wie viel legte die arme Witwe in den Opferkasten?", a: ["Zwei Scherflein","Dreißig Silberlinge","Einen Beutel Gold","Zehn Talente"], ref: "Markus 12,42" },
    { f: "Wozu ist der Sohn des Menschen gekommen?", a: ["Um zu dienen und sein Leben zu geben","Um sich bedienen zu lassen","Um ein Heer zu führen","Um Reichtum zu sammeln"], ref: "Markus 10,45" }
  ],
  "Lukas": [
    { f: "Wohin legte Maria das neugeborene Kind?", a: ["In eine Krippe","In ein Körbchen auf dem Fluss","In ein Königsbett","In ein Boot"], ref: "Lukas 2,7" },
    { f: "Wer half dem Mann, der unter die Räuber gefallen war?", a: ["Ein Samariter","Ein Priester","Ein Levit","Ein Soldat"], ref: "Lukas 10,33-34" },
    { f: "Was tat der Vater, als der verlorene Sohn heimkam?", a: ["Er lief ihm entgegen und umarmte ihn","Er schloss die Tür","Er schickte ihn aufs Feld","Er verlangte das Geld zurück"], ref: "Lukas 15,20" },
    { f: "Wie viele Schafe ließ der Hirte zurück, um das eine zu suchen?", a: ["Neunundneunzig","Zwölf","Fünfzig","Neun"], ref: "Lukas 15,4" },
    { f: "Wie viele Aussätzige kehrten nach der Heilung um und dankten?", a: ["Einer von zehn","Alle zehn","Drei von zehn","Keiner"], ref: "Lukas 17,15-17" },
    { f: "Wohin gingen die zwei Jünger, als Jesus zu ihnen trat?", a: ["Nach Emmaus","Nach Damaskus","Nach Tyrus","Nach Kana"], ref: "Lukas 24,13" }
  ],
  "Johannes": [
    { f: "Wie beginnt das Johannesevangelium?", a: ["Im Anfang war das Wort","Es war einmal ein König","Dies ist das Buch der Kriege","Im fünften Jahr des Kaisers"], ref: "Johannes 1,1" },
    { f: "Was machte Jesus auf der Hochzeit in Kana?", a: ["Wasser zu Wein","Steine zu Brot","Wasser zu Öl","Sand zu Mehl"], ref: "Johannes 2,9" },
    { f: "Wer kam bei Nacht zu Jesus?", a: ["Nikodemus","Pilatus","Zachäus","Barabbas"], ref: "Johannes 3,1-2" },
    { f: "Wie lange war Lazarus schon im Grab?", a: ["Vier Tage","Einen Tag","Zwei Tage","Sieben Tage"], ref: "Johannes 11,17" },
    { f: "Was tat Jesus vor dem Passahfest für seine Jünger?", a: ["Er wusch ihnen die Füße","Er schenkte ihnen Boote","Er baute ihnen ein Haus","Er gab ihnen Geld"], ref: "Johannes 13,5" },
    { f: "Was sagte Jesus über sich selbst?", a: ["Ich bin der Weg und die Wahrheit und das Leben","Ich bin nur ein Bote","Ich bin ein König von Rom","Ich bin der letzte Prophet Baals"], ref: "Johannes 14,6" }
  ],
  "Apostelgeschichte": [
    { f: "Was geschah mit Jesus vor den Augen der Jünger?", a: ["Er wurde emporgehoben, und eine Wolke nahm ihn auf","Er ging in den Tempel","Er stieg in ein Boot","Er wanderte nach Rom"], ref: "Apostelgeschichte 1,9" },
    { f: "An welchem Fest wurden die Jünger mit dem Heiligen Geist erfüllt?", a: ["An Pfingsten","Am Purimfest","Am Laubhüttenfest","Am Neujahrsfest"], ref: "Apostelgeschichte 2,1-4" },
    { f: "Wer wurde gesteinigt und sah den Himmel offen?", a: ["Stephanus","Barnabas","Silas","Timotheus"], ref: "Apostelgeschichte 7,56-59" },
    { f: "Wem begegnete Saulus auf dem Weg nach Damaskus?", a: ["Jesus","Petrus","Philippus","Kornelius"], ref: "Apostelgeschichte 9,3-5" },
    { f: "Was taten Paulus und Silas um Mitternacht im Gefängnis?", a: ["Sie beteten und lobten Gott mit Gesang","Sie gruben einen Tunnel","Sie schrieben einen Brief","Sie schliefen fest"], ref: "Apostelgeschichte 16,25" },
    { f: "In welcher Stadt endet die Apostelgeschichte?", a: ["In Rom","In Athen","In Jerusalem","In Ephesus"], ref: "Apostelgeschichte 28,16" }
  ],
  "Römer": [
    { f: "Was ist das Evangelium nach Römer 1?", a: ["Gottes Kraft zur Errettung für jeden, der glaubt","Eine Sammlung von Liedern","Ein Gesetz der Römer","Ein Geheimnis für wenige"], ref: "Römer 1,16" },
    { f: "Was ist der Lohn der Sünde?", a: ["Der Tod","Eine Reise","Die Weisheit","Die Freiheit"], ref: "Römer 6,23" },
    { f: "Wann ist Christus für uns gestorben?", a: ["Als wir noch Sünder waren","Als wir alles gut machten","Als wir schon gerecht waren","Als wir ihn darum baten"], ref: "Römer 5,8" },
    { f: "Wem dienen alle Dinge zum Besten?", a: ["Denen, die Gott lieben","Denen, die reich sind","Denen, die stark sind","Denen, die klug reden"], ref: "Römer 8,28" },
    { f: "Womit soll man das Böse überwinden?", a: ["Mit dem Guten","Mit Gewalt","Mit Spott","Mit Schweigen"], ref: "Römer 12,21" },
    { f: "Woraus kommt der Glaube?", a: ["Aus der Verkündigung","Aus dem Reichtum","Aus dem Schlaf","Aus der Stärke"], ref: "Römer 10,17" }
  ],
  "1. Korinther": [
    { f: "Welches Bild benutzt Paulus für die Gemeinde?", a: ["Ein Leib mit vielen Gliedern","Ein Schiff mit vielen Segeln","Ein Heer mit vielen Pferden","Ein Berg mit vielen Höhlen"], ref: "1. Korinther 12,12" },
    { f: "Welches ist das Größte von Glaube, Hoffnung und Liebe?", a: ["Die Liebe","Der Glaube","Die Hoffnung","Alle gleich groß"], ref: "1. Korinther 13,13" },
    { f: "Was gab es in der Gemeinde in Korinth, über das Paulus klagte?", a: ["Streitigkeiten","Hungersnot","Zu wenige Häuser","Zu viele Könige"], ref: "1. Korinther 1,11" },
    { f: "Wer gab beim Pflanzen und Begießen das Gedeihen?", a: ["Gott","Paulus","Apollos","Petrus"], ref: "1. Korinther 3,6" },
    { f: "Wovon handelt das große Kapitel 15?", a: ["Von der Auferstehung","Vom Tempelbau","Von der Seefahrt","Von der Arche"], ref: "1. Korinther 15,20" },
    { f: "Was verkündigt man, sooft man das Brot isst und den Kelch trinkt?", a: ["Den Tod des Herrn, bis er kommt","Den Geburtstag des Kaisers","Den Auszug aus Babel","Das Ende der Ernte"], ref: "1. Korinther 11,26" }
  ],
  "2. Korinther": [
    { f: "Was ist jemand, der in Christus ist?", a: ["Eine neue Schöpfung","Ein alter Diener","Ein fremder Gast","Ein reicher Mann"], ref: "2. Korinther 5,17" },
    { f: "Worin haben wir den Schatz?", a: ["In irdenen Gefäßen","In goldenen Kisten","In tiefen Brunnen","In hohen Türmen"], ref: "2. Korinther 4,7" },
    { f: "Was wurde Paulus ins Fleisch gegeben?", a: ["Ein Pfahl","Ein Ring","Ein Siegel","Ein Pfeil aus Gold"], ref: "2. Korinther 12,7" },
    { f: "Was antwortete der Herr auf Paulus’ Bitte?", a: ["Lass dir an meiner Gnade genügen","Du sollst reich werden","Kehre nach Tarsus zurück","Frage die Ältesten"], ref: "2. Korinther 12,9" },
    { f: "Was für einen Geber hat Gott lieb?", a: ["Einen fröhlichen","Einen reichen","Einen heimlichen","Einen zögernden"], ref: "2. Korinther 9,7" },
    { f: "Wessen Botschafter sind die Gläubigen?", a: ["Botschafter für Christus","Botschafter für den Kaiser","Botschafter für Korinth","Botschafter für die Könige"], ref: "2. Korinther 5,20" }
  ],
  "Galater": [
    { f: "Wodurch wird der Mensch gerechtfertigt?", a: ["Durch den Glauben an Jesus Christus","Durch Werke des Gesetzes","Durch viel Geld","Durch weite Reisen"], ref: "Galater 2,16" },
    { f: "Wozu hat uns Christus frei gemacht?", a: ["Zur Freiheit","Zum Reichtum","Zum Krieg","Zur Einsamkeit"], ref: "Galater 5,1" },
    { f: "Welche Eigenschaft gehört zur Frucht des Geistes?", a: ["Geduld","Neid","Stolz","Zorn"], ref: "Galater 5,22" },
    { f: "Was soll einer dem anderen tragen?", a: ["Die Last","Die Krone","Das Schwert","Das Zelt"], ref: "Galater 6,2" },
    { f: "Was wird der Mensch ernten?", a: ["Was er sät","Was er sich wünscht","Was er verliert","Was andere besitzen"], ref: "Galater 6,7" },
    { f: "Wer lebt nun in Paulus?", a: ["Christus","Mose","Abraham","Petrus"], ref: "Galater 2,20" }
  ],
  "Epheser": [
    { f: "Wodurch sind wir errettet?", a: ["Aus Gnade durch den Glauben","Aus eigener Kraft","Durch gute Werke","Durch unsere Herkunft"], ref: "Epheser 2,8-9" },
    { f: "Was sollen Christen anziehen, um standzuhalten?", a: ["Die ganze Waffenrüstung Gottes","Einen königlichen Mantel","Goldene Schuhe","Ein Kleid aus Kamelhaar"], ref: "Epheser 6,11" },
    { f: "Was ist das Schwert des Geistes?", a: ["Das Wort Gottes","Das Gebot des Kaisers","Der eigene Mut","Das Gold des Tempels"], ref: "Epheser 6,17" },
    { f: "Was soll nicht über dem Zorn untergehen?", a: ["Die Sonne","Der Mond","Das Schiff","Der Stern"], ref: "Epheser 4,26" },
    { f: "Wer ist der Eckstein des Hauses?", a: ["Jesus Christus","Petrus","Paulus","Johannes"], ref: "Epheser 2,20" },
    { f: "Was verheißt das Gebot, Vater und Mutter zu ehren?", a: ["Dass es dir gut geht und du lange lebst","Dass du König wirst","Dass du viele Schafe hast","Dass du nie arbeiten musst"], ref: "Epheser 6,2-3" }
  ],
  "Philipper": [
    { f: "Wo war Paulus, als er den Brief schrieb?", a: ["In Fesseln","Auf einem Schiff","In Jerusalem auf einer Hochzeit","In der Wüste"], ref: "Philipper 1,13" },
    { f: "Was sollen die Philipper allezeit tun?", a: ["Sich im Herrn freuen","Schweigen","Reisen","Fasten"], ref: "Philipper 4,4" },
    { f: "Was bedeutet Sterben für Paulus?", a: ["Gewinn","Verlust","Strafe","Schande"], ref: "Philipper 1,21" },
    { f: "Wie weit erniedrigte sich Christus selbst?", a: ["Bis zum Tod am Kreuz","Bis zum Dienst im Palast","Bis zur Reise nach Rom","Bis zur Arbeit im Weinberg"], ref: "Philipper 2,8" },
    { f: "Was bewahrt die Herzen und Gedanken?", a: ["Der Friede Gottes","Die Klugheit der Menschen","Die Mauer der Stadt","Das Gesetz der Römer"], ref: "Philipper 4,7" },
    { f: "Was vermag Paulus durch den, der ihn stark macht?", a: ["Alles","Wenig","Nichts","Nur das Reden"], ref: "Philipper 4,13" }
  ],
  "Kolosser": [
    { f: "Wessen Ebenbild ist der Sohn?", a: ["Des unsichtbaren Gottes","Des Kaisers","Des ersten Königs","Des Engels Gabriel"], ref: "Kolosser 1,15" },
    { f: "Worauf sollen die Gläubigen sinnen?", a: ["Auf das, was droben ist","Auf das, was vergeht","Auf Streit","Auf Reichtum"], ref: "Kolosser 3,2" },
    { f: "Was liegt in Christus verborgen?", a: ["Alle Schätze der Weisheit und der Erkenntnis","Alles Gold der Erde","Alle Pläne der Könige","Alle Lieder Davids"], ref: "Kolosser 2,3" },
    { f: "Was ist das Band der Vollkommenheit?", a: ["Die Liebe","Der Gehorsam","Die Klugheit","Die Tapferkeit"], ref: "Kolosser 3,14" },
    { f: "Wie sollen wir alles tun, was wir tun?", a: ["Von Herzen, als für den Herrn","Schnell und laut","Nur wenn es bezahlt wird","Heimlich"], ref: "Kolosser 3,23" },
    { f: "Welcher geliebte Arzt grüßt die Kolosser?", a: ["Lukas","Demas","Markus","Tychikus"], ref: "Kolosser 4,14" }
  ],
  "1. Thessalonicher": [
    { f: "Was sollen die Thessalonicher ohne Unterlass tun?", a: ["Beten","Arbeiten","Reisen","Fasten"], ref: "1. Thessalonicher 5,17" },
    { f: "In welcher Lage sollen sie dankbar sein?", a: ["In allem","Nur im Erfolg","Nur am Sonntag","Nur im Alter"], ref: "1. Thessalonicher 5,18" },
    { f: "Wie kommt der Tag des Herrn?", a: ["Wie ein Dieb in der Nacht","Wie ein Fest am Mittag","Wie ein langer Winter","Wie ein leiser Regen"], ref: "1. Thessalonicher 5,2" },
    { f: "Wer wird zuerst auferstehen, wenn der Herr kommt?", a: ["Die Toten in Christus","Die Könige","Die Engel","Die Propheten Baals"], ref: "1. Thessalonicher 4,16" },
    { f: "Wovon hatten sich die Thessalonicher zu Gott bekehrt?", a: ["Von den Götzen","Von ihren Familien","Von der Arbeit","Von den Aposteln"], ref: "1. Thessalonicher 1,9" },
    { f: "Was sollen sie tun, wenn sie alles geprüft haben?", a: ["Das Gute behalten","Alles vergessen","Alles verkaufen","Das Neue verbieten"], ref: "1. Thessalonicher 5,21" }
  ],
  "2. Thessalonicher": [
    { f: "Was soll der nicht, der nicht arbeiten will?", a: ["Essen","Schlafen","Singen","Reisen"], ref: "2. Thessalonicher 3,10" },
    { f: "Worin wuchsen die Thessalonicher sehr?", a: ["Im Glauben","Im Reichtum","Im Streit","In der Zahl der Schiffe"], ref: "2. Thessalonicher 1,3" },
    { f: "Was muss vor dem Tag des Christus zuerst kommen?", a: ["Der Abfall","Die Ernte","Eine Hungersnot","Ein neuer Kaiser"], ref: "2. Thessalonicher 2,3" },
    { f: "Wovor wird der treue Herr sie bewahren?", a: ["Vor dem Bösen","Vor der Arbeit","Vor dem Regen","Vor jeder Reise"], ref: "2. Thessalonicher 3,3" },
    { f: "Worin sollen sie nicht müde werden?", a: ["Gutes zu tun","Zu wandern","Zu handeln","Zu reden"], ref: "2. Thessalonicher 3,13" },
    { f: "Woran erkennt man jeden Brief von Paulus?", a: ["Am Gruß mit seiner eigenen Hand","An einem goldenen Rand","An einem roten Siegel","An der Länge"], ref: "2. Thessalonicher 3,17" }
  ],
  "1. Timotheus": [
    { f: "Wozu ist Christus Jesus in die Welt gekommen?", a: ["Um Sünder zu retten","Um Könige zu krönen","Um Städte zu bauen","Um Reiche zu belohnen"], ref: "1. Timotheus 1,15" },
    { f: "Wer ist der eine Mittler zwischen Gott und den Menschen?", a: ["Christus Jesus","Mose","Der Hohepriester Aaron","Der Engel Michael"], ref: "1. Timotheus 2,5" },
    { f: "Weswegen soll niemand Timotheus verachten?", a: ["Wegen seiner Jugend","Wegen seiner Herkunft","Wegen seiner Sprache","Wegen seiner Armut"], ref: "1. Timotheus 4,12" },
    { f: "Was ist eine Wurzel alles Bösen?", a: ["Die Geldgier","Der Hunger","Die Müdigkeit","Die Traurigkeit"], ref: "1. Timotheus 6,10" },
    { f: "Was für einen Kampf soll Timotheus kämpfen?", a: ["Den guten Kampf des Glaubens","Den Kampf um Rom","Den Kampf um Gold","Den Kampf gegen Paulus"], ref: "1. Timotheus 6,12" },
    { f: "Womit ist die Gottesfurcht eine große Bereicherung?", a: ["Mit Genügsamkeit","Mit Reichtum","Mit Ruhm","Mit Schönheit"], ref: "1. Timotheus 6,6" }
  ],
  "2. Timotheus": [
    { f: "Wie hieß die Großmutter von Timotheus?", a: ["Lois","Eunike","Hanna","Lydia"], ref: "2. Timotheus 1,5" },
    { f: "Woher kommt die ganze Schrift?", a: ["Sie ist von Gott eingegeben","Sie ist von Königen befohlen","Sie ist aus Rom gebracht","Sie ist erst später erfunden"], ref: "2. Timotheus 3,16" },
    { f: "Was für einen Geist hat Gott uns gegeben?", a: ["Einen Geist der Kraft, der Liebe und der Zucht","Einen Geist der Furcht","Einen Geist des Schlafes","Einen Geist des Streits"], ref: "2. Timotheus 1,7" },
    { f: "Was liegt für Paulus bereit?", a: ["Die Krone der Gerechtigkeit","Ein Haus in Tarsus","Ein Schiff nach Spanien","Ein Schatz aus Gold"], ref: "2. Timotheus 4,8" },
    { f: "Was sollte Timotheus aus Troas mitbringen?", a: ["Den Mantel und die Bücher","Wein und Brot","Ein Netz und ein Boot","Schwert und Schild"], ref: "2. Timotheus 4,13" },
    { f: "Mit wem vergleicht Paulus Timotheus im Leiden?", a: ["Mit einem guten Streiter Christi","Mit einem müden Wanderer","Mit einem reichen Händler","Mit einem stummen Fisch"], ref: "2. Timotheus 2,3" }
  ],
  "Titus": [
    { f: "Auf welcher Insel ließ Paulus Titus zurück?", a: ["Auf Kreta","Auf Zypern","Auf Malta","Auf Patmos"], ref: "Titus 1,5" },
    { f: "Wen sollte Titus in jeder Stadt einsetzen?", a: ["Älteste","Könige","Soldaten","Händler"], ref: "Titus 1,5" },
    { f: "Was ist allen Menschen heilbringend erschienen?", a: ["Die Gnade Gottes","Der Stern von Bethlehem","Das Gesetz der Römer","Der Reichtum Kretas"], ref: "Titus 2,11" },
    { f: "Weshalb hat Gott uns errettet?", a: ["Aufgrund seiner Barmherzigkeit","Wegen unserer guten Werke","Wegen unserer Herkunft","Wegen unseres Reichtums"], ref: "Titus 3,5" },
    { f: "Wie nennt Paulus Titus?", a: ["Echtes Kind im Glauben","Bruder aus Tarsus","König der Kreter","Lehrer der Römer"], ref: "Titus 1,4" },
    { f: "Welche Fragen soll Titus meiden?", a: ["Törichte Streitfragen","Fragen nach Gott","Fragen der Kinder","Fragen nach dem Weg"], ref: "Titus 3,9" }
  ],
  "Philemon": [
    { f: "Für wen bittet Paulus in diesem Brief?", a: ["Für Onesimus","Für Timotheus","Für Titus","Für Lukas"], ref: "Philemon 1,10" },
    { f: "Was war dieser Mann vorher bei Philemon?", a: ["Ein Sklave","Ein Arzt","Ein Richter","Ein Soldat"], ref: "Philemon 1,16" },
    { f: "Wie soll Philemon ihn aufnehmen?", a: ["Als geliebten Bruder","Als Gefangenen","Als Fremden","Als König"], ref: "Philemon 1,16" },
    { f: "Was will Paulus tun, wenn der Mann etwas schuldig ist?", a: ["Er will es bezahlen","Er will ihn verkaufen","Er will es vergessen","Er will ihn bestrafen"], ref: "Philemon 1,18-19" },
    { f: "Wo war Paulus, als er den Brief schrieb?", a: ["In Gefangenschaft","Auf einem Schiff","In seinem Elternhaus","In der Wüste"], ref: "Philemon 1,1" },
    { f: "Was soll Philemon für Paulus vorbereiten?", a: ["Eine Herberge","Ein Pferd","Ein Schiff","Einen Mantel"], ref: "Philemon 1,22" }
  ],
  "Hebräer": [
    { f: "Durch wen hat Gott zuletzt zu uns geredet?", a: ["Durch den Sohn","Durch einen König","Durch einen Stern","Durch das Meer"], ref: "Hebräer 1,1-2" },
    { f: "Schärfer als was ist das Wort Gottes?", a: ["Als jedes zweischneidige Schwert","Als jeder Pfeil","Als jeder Dorn","Als jede Sichel"], ref: "Hebräer 4,12" },
    { f: "Was ist der Glaube?", a: ["Eine feste Zuversicht auf das, was man hofft","Ein Wissen über alle Dinge","Ein Gefühl der Freude","Eine Regel für den Sabbat"], ref: "Hebräer 11,1" },
    { f: "Wer ist unser großer Hoherpriester?", a: ["Jesus, der Sohn Gottes","Aaron","Melchisedek, König von Salem","Eli"], ref: "Hebräer 4,14" },
    { f: "Wer baute durch Glauben eine Arche?", a: ["Noah","Abraham","Mose","Henoch"], ref: "Hebräer 11,7" },
    { f: "Wie ist Jesus Christus gestern, heute und in Ewigkeit?", a: ["Derselbe","Jedes Mal anders","Verborgen","Weit entfernt"], ref: "Hebräer 13,8" }
  ],
  "Jakobus": [
    { f: "Was sollen wir außer Hörer des Wortes sein?", a: ["Täter","Schreiber","Richter","Sänger"], ref: "Jakobus 1,22" },
    { f: "Was ist der Glaube ohne Werke?", a: ["Tot","Stark","Schön","Selten"], ref: "Jakobus 2,26" },
    { f: "Welches kleine Glied kann viel anrichten?", a: ["Die Zunge","Das Ohr","Der Finger","Die Nase"], ref: "Jakobus 3,5" },
    { f: "Was soll tun, wem es an Weisheit mangelt?", a: ["Sie von Gott erbitten","Sie kaufen","Weit reisen","Still aufgeben"], ref: "Jakobus 1,5" },
    { f: "Welcher Prophet betete, und es regnete dreieinhalb Jahre nicht?", a: ["Elia","Jona","Samuel","Daniel"], ref: "Jakobus 5,17" },
    { f: "Was tut Gott mit den Hochmütigen?", a: ["Er widersteht ihnen","Er belohnt sie","Er bewundert sie","Er folgt ihnen"], ref: "Jakobus 4,6" }
  ],
  "1. Petrus": [
    { f: "Worauf sollen wir alle unsere Sorge werfen?", a: ["Auf Gott","Auf die Freunde","Auf den Kaiser","Auf die Engel"], ref: "1. Petrus 5,7" },
    { f: "Mit welchem Tier wird der Teufel verglichen?", a: ["Mit einem brüllenden Löwen","Mit einem stillen Schaf","Mit einem Esel","Mit einem Raben"], ref: "1. Petrus 5,8" },
    { f: "Womit sind die Gläubigen losgekauft?", a: ["Mit dem kostbaren Blut des Christus","Mit Silber und Gold","Mit vielen Opfertieren","Mit guten Taten"], ref: "1. Petrus 1,18-19" },
    { f: "Als was sollen sich die Gläubigen aufbauen lassen?", a: ["Als lebendige Steine","Als hohe Türme","Als stille Brunnen","Als starke Bäume"], ref: "1. Petrus 2,5" },
    { f: "Wozu sollen die Gläubigen allezeit bereit sein?", a: ["Von ihrer Hoffnung Rechenschaft zu geben","In den Krieg zu ziehen","Ihr Haus zu verkaufen","Nach Rom zu reisen"], ref: "1. Petrus 3,15" },
    { f: "Was deckt die Liebe zu?", a: ["Eine Menge von Sünden","Das Meer","Die Armut","Den Himmel"], ref: "1. Petrus 4,8" }
  ],
  "2. Petrus": [
    { f: "Wie sind tausend Jahre beim Herrn?", a: ["Wie ein Tag","Wie ein Jahr","Wie eine Woche","Wie eine Ewigkeit"], ref: "2. Petrus 3,8" },
    { f: "Was sah Petrus als Augenzeuge?", a: ["Die herrliche Majestät Jesu","Den Bau des Tempels","Den Untergang Ninives","Die Arche Noahs"], ref: "2. Petrus 1,16" },
    { f: "Wie redeten die heiligen Menschen Gottes?", a: ["Getrieben vom Heiligen Geist","Aus eigener Fantasie","Auf Befehl des Kaisers","Für viel Geld"], ref: "2. Petrus 1,21" },
    { f: "Vor wem warnt Petrus in Kapitel 2?", a: ["Vor falschen Lehrern","Vor wilden Tieren","Vor Händlern","Vor Seeleuten"], ref: "2. Petrus 2,1" },
    { f: "Worin sollen die Gläubigen wachsen?", a: ["In der Gnade und Erkenntnis Jesu Christi","In Macht und Ruhm","In Reichtum","In der Kunst der Rede"], ref: "2. Petrus 3,18" },
    { f: "Was erwarten wir nach Gottes Verheißung?", a: ["Neue Himmel und eine neue Erde","Eine zweite Flut","Einen neuen Kaiser","Ein größeres Rom"], ref: "2. Petrus 3,13" }
  ],
  "1. Johannes": [
    { f: "Was ist Gott, und in ihm ist keine Finsternis?", a: ["Licht","Wind","Feuer","Wasser"], ref: "1. Johannes 1,5" },
    { f: "Was geschieht, wenn wir unsere Sünden bekennen?", a: ["Gott ist treu und gerecht und vergibt uns","Gott vergisst uns","Gott schickt uns fort","Gott schweigt"], ref: "1. Johannes 1,9" },
    { f: "Was ist Gott nach 1. Johannes 4?", a: ["Liebe","Zorn","Müde","Einsam"], ref: "1. Johannes 4,8" },
    { f: "Was treibt die vollkommene Liebe aus?", a: ["Die Furcht","Die Freude","Den Hunger","Den Schlaf"], ref: "1. Johannes 4,18" },
    { f: "Wie dürfen wir uns nennen, weil der Vater uns liebt?", a: ["Kinder Gottes","Könige von Israel","Engel","Propheten"], ref: "1. Johannes 3,1" },
    { f: "Wer hat das ewige Leben?", a: ["Wer den Sohn hat","Wer reich ist","Wer das Gesetz schreibt","Wer lange lebt"], ref: "1. Johannes 5,12" }
  ],
  "2. Johannes": [
    { f: "An wen ist der 2. Johannesbrief gerichtet?", a: ["An die auserwählte Frau und ihre Kinder","An die Gemeinde in Rom","An König Agrippa","An Timotheus"], ref: "2. Johannes 1,1" },
    { f: "Wie nennt sich der Schreiber?", a: ["Der Älteste","Der Jüngste","Der König","Der Hirte"], ref: "2. Johannes 1,1" },
    { f: "Worüber hatte er sich sehr gefreut?", a: ["Dass einige ihrer Kinder in der Wahrheit wandeln","Dass sie viel Gold hatten","Dass sie ein Haus bauten","Dass sie nach Rom reisten"], ref: "2. Johannes 1,4" },
    { f: "An welches Gebot erinnert der Brief?", a: ["Dass wir einander lieben sollen","Dass wir Steine sammeln sollen","Dass wir fasten sollen","Dass wir schweigen sollen"], ref: "2. Johannes 1,5" },
    { f: "Was bekennen die Verführer nicht?", a: ["Dass Jesus Christus im Fleisch gekommen ist","Dass David König war","Dass Mose am Sinai war","Dass Rom groß ist"], ref: "2. Johannes 1,7" },
    { f: "Warum schreibt er nicht alles auf?", a: ["Er hofft, zu ihnen zu kommen und mündlich zu reden","Er hat kein Papier","Er hat alles vergessen","Er darf nicht schreiben"], ref: "2. Johannes 1,12" }
  ],
  "3. Johannes": [
    { f: "An wen ist der 3. Johannesbrief gerichtet?", a: ["An Gajus","An Titus","An Philemon","An Theophilus"], ref: "3. Johannes 1,1" },
    { f: "Was wünscht der Schreiber dem Empfänger?", a: ["Wohlergehen und Gesundheit","Reichtum und Ruhm","Eine lange Reise","Ein großes Haus"], ref: "3. Johannes 1,2" },
    { f: "Wer wollte in der Gemeinde der Erste sein?", a: ["Diotrephes","Demetrius","Onesimus","Apollos"], ref: "3. Johannes 1,9" },
    { f: "Wer bekam von allen ein gutes Zeugnis?", a: ["Demetrius","Diotrephes","Demas","Hermogenes"], ref: "3. Johannes 1,12" },
    { f: "Wen soll man aufnehmen und unterstützen?", a: ["Brüder, die für den Namen des Herrn ausziehen","Händler auf dem Weg nach Rom","Soldaten des Kaisers","Nur Verwandte"], ref: "3. Johannes 1,7-8" },
    { f: "Was soll man nachahmen?", a: ["Das Gute","Das Böse","Das Neue","Das Fremde"], ref: "3. Johannes 1,11" }
  ],
  "Judas": [
    { f: "Wessen Bruder war Judas, der Schreiber des Briefes?", a: ["Der Bruder des Jakobus","Der Bruder des Petrus","Der Bruder des Paulus","Der Bruder des Lukas"], ref: "Judas 1,1" },
    { f: "Wofür sollen die Gläubigen kämpfen?", a: ["Für den überlieferten Glauben","Für die Stadt Rom","Für das Gold des Tempels","Für ihr Land"], ref: "Judas 1,3" },
    { f: "Welcher Erzengel stritt mit dem Teufel?", a: ["Michael","Gabriel","Raphael","Uriel"], ref: "Judas 1,9" },
    { f: "Wer weissagte als siebter nach Adam?", a: ["Henoch","Noah","Methusalah","Seth"], ref: "Judas 1,14" },
    { f: "Worin sollen sich die Gläubigen bewahren?", a: ["In der Liebe Gottes","In großen Häusern","In der Einsamkeit","Im Reichtum"], ref: "Judas 1,21" },
    { f: "Wovor kann Gott die Gläubigen bewahren?", a: ["Vor dem Straucheln","Vor der Arbeit","Vor dem Alter","Vor dem Reisen"], ref: "Judas 1,24" }
  ],
  "Offenbarung": [
    { f: "Auf welcher Insel war Johannes?", a: ["Auf Patmos","Auf Kreta","Auf Zypern","Auf Malta"], ref: "Offenbarung 1,9" },
    { f: "An wie viele Gemeinden soll Johannes schreiben?", a: ["An sieben","An drei","An zwölf","An vierzig"], ref: "Offenbarung 1,11" },
    { f: "Was sagt Jesus an der Tür?", a: ["Ich stehe vor der Tür und klopfe an","Ich schließe die Tür für immer","Niemand darf hinein","Ich suche den Schlüssel"], ref: "Offenbarung 3,20" },
    { f: "Wer ist würdig, das Buch mit den sieben Siegeln zu öffnen?", a: ["Das Lamm","Ein starker Engel","Der Drache","Johannes"], ref: "Offenbarung 5,9" },
    { f: "Was wird Gott im neuen Jerusalem abwischen?", a: ["Alle Tränen","Allen Staub","Alle Namen","Alle Farben"], ref: "Offenbarung 21,4" },
    { f: "Woraus sind die zwölf Tore der Stadt?", a: ["Aus Perlen","Aus Holz","Aus Eisen","Aus Ton"], ref: "Offenbarung 21,21" }
  ]
};
