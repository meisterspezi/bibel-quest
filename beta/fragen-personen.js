/* Regenbogen-Quiz: 2202 Fragen zu 309 Personen (Schlachter 2000). a[0] ist die richtige Antwort, die App mischt. */
const PERSONEN_FRAGEN = {
  adam: [
    { f: "Woraus bildete Gott der HERR Adam?", a: ["Aus Staub von der Erde","Aus Holz","Aus Wasser","Aus Licht"], ref: "1. Mose 2,7" },
    { f: "Was sollte Adam im Garten Eden tun?", a: ["Ihn bebauen und bewahren","Ihn mit einer Mauer umgeben","Dort eine Stadt bauen","Dort einen Altar bauen"], ref: "1. Mose 2,15" },
    { f: "Wem gab Adam Namen?", a: ["Den Tieren","Den Sternen","Den Bergen","Den Engeln"], ref: "1. Mose 2,19-20" },
    { f: "Was nahm Gott von Adam, um die Frau zu bilden?", a: ["Eine Rippe","Eine Hand","Eine Locke","Ein Stück Haut"], ref: "1. Mose 2,21-22" },
    { f: "Von welchem Baum durfte Adam nicht essen?", a: ["Vom Baum der Erkenntnis des Guten und des Bösen","Vom Feigenbaum","Vom Ölbaum","Von der Zeder"], ref: "1. Mose 2,17" },
    { f: "Wie alt wurde Adam?", a: ["930 Jahre","120 Jahre","175 Jahre","365 Jahre"], ref: "1. Mose 5,5" },
    { f: "Was blies Gott Adam in die Nase?", a: ["Den Odem des Lebens","Den Duft der Blumen","Warme Luft aus dem Süden","Den Rauch des Opfers"], ref: "1. Mose 2,7" },
    { f: "Was sagte Gott über das Alleinsein des Menschen?", a: ["Es ist nicht gut","Es ist sehr gut","Es macht ihn stark","Es macht ihn klug"], ref: "1. Mose 2,18" },
    { f: "Was tat Adam, als er Gottes Stimme im Garten hörte?", a: ["Er versteckte sich","Er sang ein Lied","Er lief ihm entgegen","Er baute einen Altar"], ref: "1. Mose 3,8-10" },
    { f: "Was kam nach dem Römerbrief durch einen Menschen in die Welt?", a: ["Die Sünde","Das Gesetz","Die Weisheit","Die Musik"], ref: "Römer 5,12" }
  ],
  eva: [
    { f: "Wer verführte Eva zum Essen der verbotenen Frucht?", a: ["Die Schlange","Der Löwe","Kain","Der Rabe"], ref: "1. Mose 3,1-6" },
    { f: "Wem gab Eva auch von der Frucht?", a: ["Ihrem Mann","Ihrem Sohn","Der Schlange","Einem Engel"], ref: "1. Mose 3,6" },
    { f: "Woraus machten Adam und Eva sich Schurze?", a: ["Aus Feigenblättern","Aus Palmzweigen","Aus Schafwolle","Aus Leinen"], ref: "1. Mose 3,7" },
    { f: "Woraus machte Gott Kleidung für Adam und Eva?", a: ["Aus Fell","Aus Leinen","Aus Seide","Aus Blättern"], ref: "1. Mose 3,21" },
    { f: "Wer gab Eva ihren Namen?", a: ["Adam","Seth","Ein Engel","Abel"], ref: "1. Mose 3,20" },
    { f: "Wie hieß Evas erster Sohn?", a: ["Kain","Abel","Seth","Henoch"], ref: "1. Mose 4,1" },
    { f: "Was sagte Adam, als Gott ihm die Frau brachte?", a: ["Das ist endlich Gebein von meinem Gebein","Das ist die Königin des Gartens","Das ist meine Schwester","Das ist ein Engel Gottes"], ref: "1. Mose 2,23" },
    { f: "Was versprach die Schlange Eva, wenn sie isst?", a: ["Ihr werdet sein wie Gott","Ihr werdet nie mehr arbeiten","Ihr werdet fliegen können","Ihr werdet reich sein"], ref: "1. Mose 3,5" },
    { f: "Was antwortete Eva, als Gott sie nach ihrer Tat fragte?", a: ["Die Schlange hat mich verführt","Ich weiß von nichts","Ich hatte großen Hunger","Der Engel hat es erlaubt"], ref: "1. Mose 3,13" },
    { f: "Was sagte Eva, als sie Kain geboren hatte?", a: ["Ich habe einen Mann erworben mit der Hilfe des HERRN","Er soll ein König werden","Er soll in Eden wohnen","Ich will ihn dem Tempel weihen"], ref: "1. Mose 4,1" }
  ],
  kain: [
    { f: "Welchen Beruf hatte Kain?", a: ["Ackerbauer","Schafhirte","Fischer","Zimmermann"], ref: "1. Mose 4,2" },
    { f: "Was brachte Kain dem HERRN als Opfer?", a: ["Früchte des Erdbodens","Ein Lamm","Zwei Tauben","Einen Stier"], ref: "1. Mose 4,3" },
    { f: "Was tat Kain seinem Bruder Abel an?", a: ["Er erschlug ihn","Er verkaufte ihn","Er warf ihn in eine Zisterne","Er sperrte ihn ein"], ref: "1. Mose 4,8" },
    { f: "Was antwortete Kain, als Gott nach Abel fragte?", a: ["Soll ich meines Bruders Hüter sein?","Er schläft im Zelt","Er ist bei seinen Schafen","Ich habe gesündigt"], ref: "1. Mose 4,9" },
    { f: "In welchem Land wohnte Kain später?", a: ["Nod","Gosen","Moab","Midian"], ref: "1. Mose 4,16" },
    { f: "Wie hieß Kains Sohn, nach dem er eine Stadt benannte?", a: ["Henoch","Seth","Noah","Lamech"], ref: "1. Mose 4,17" },
    { f: "Wie wurde Kain, als Gott sein Opfer nicht ansah?", a: ["Sehr wütend","Sehr müde","Sehr fröhlich","Sehr krank"], ref: "1. Mose 4,5" },
    { f: "Was lauert nach Gottes Warnung an Kain vor der Tür?", a: ["Die Sünde","Ein Löwe","Ein Dieb","Der Hunger"], ref: "1. Mose 4,7" },
    { f: "Was machte Gott an Kain, damit ihn niemand erschlug?", a: ["Ein Zeichen","Einen Schild","Einen goldenen Ring","Einen Mantel aus Fell"], ref: "1. Mose 4,15" },
    { f: "Was sollte Kain nach Gottes Urteil auf der Erde sein?", a: ["Ruhelos und flüchtig","Reich und angesehen","Ein Hirte ohne Herde","Ein Wächter des Gartens"], ref: "1. Mose 4,12" }
  ],
  abel: [
    { f: "Welchen Beruf hatte Abel?", a: ["Schafhirte","Ackerbauer","Schmied","Jäger"], ref: "1. Mose 4,2" },
    { f: "Was brachte Abel dem HERRN als Opfer?", a: ["Von den Erstlingen seiner Schafe","Von den Früchten des Feldes","Mehl und Öl","Gold und Silber"], ref: "1. Mose 4,4" },
    { f: "Wie hieß Abels älterer Bruder?", a: ["Kain","Seth","Noah","Ham"], ref: "1. Mose 4,1-2" },
    { f: "Wo wurde Abel getötet?", a: ["Auf dem Feld","Im Garten Eden","In einer Stadt","Am Fluss"], ref: "1. Mose 4,8" },
    { f: "Was schrie nach Gottes Worten von der Erde zu ihm?", a: ["Das Blut Abels","Die Schafe Abels","Die Mutter Abels","Der Wind"], ref: "1. Mose 4,10" },
    { f: "Wodurch brachte Abel laut Hebräerbrief ein besseres Opfer dar?", a: ["Durch Glauben","Durch Reichtum","Durch Stärke","Durch Klugheit"], ref: "Hebräer 11,4" },
    { f: "Wer waren die Eltern von Abel?", a: ["Adam und Eva","Noah und seine Frau","Abraham und Sarah","Lamech und Ada"], ref: "1. Mose 4,1-2" },
    { f: "Wie nannte Jesus Abel?", a: ["Den Gerechten","Den Kleinen","Den Starken","Den Propheten des Volkes"], ref: "Matthäus 23,35" },
    { f: "Was sah der HERR bei Abel an?", a: ["Ihn und sein Opfer","Nur seine Kleidung","Sein großes Haus","Seine schnellen Füße"], ref: "1. Mose 4,4" },
    { f: "Wessen Blut redet nach dem Hebräerbrief Besseres als das Blut Abels?", a: ["Das Blut Jesu","Das Blut der Stiere","Das Blut Kains","Das Blut der Böcke"], ref: "Hebräer 12,24" }
  ],
  seth: [
    { f: "Wer waren die Eltern von Seth?", a: ["Adam und Eva","Abraham und Sarah","Isaak und Rebekka","Noah und seine Frau"], ref: "1. Mose 4,25" },
    { f: "Für wen bekam Eva Seth als Ersatz?", a: ["Für Abel","Für Henoch","Für Noah","Für Lamech"], ref: "1. Mose 4,25" },
    { f: "Wie hieß der Sohn von Seth?", a: ["Enosch","Kain","Jared","Lamech"], ref: "1. Mose 4,26" },
    { f: "Was begann man zur Zeit von Seths Sohn zu tun?", a: ["Den Namen des HERRN anzurufen","Eine Arche zu bauen","Einen Turm zu bauen","Den Sabbat zu verbieten"], ref: "1. Mose 4,26" },
    { f: "Wie alt war Adam, als Seth geboren wurde?", a: ["130 Jahre","30 Jahre","65 Jahre","500 Jahre"], ref: "1. Mose 5,3" },
    { f: "Wie alt wurde Seth?", a: ["912 Jahre","120 Jahre","365 Jahre","600 Jahre"], ref: "1. Mose 5,8" },
    { f: "Wer gab Seth seinen Namen?", a: ["Eva","Noah","Abel","Henoch"], ref: "1. Mose 4,25" },
    { f: "Nach wessen Bild war Seth nach 1. Mose 5?", a: ["Nach Adams Bild","Nach Kains Bild","Nach dem Bild der Engel","Nach Noahs Bild"], ref: "1. Mose 5,3" },
    { f: "Wie alt war Seth, als sein Sohn Enosch geboren wurde?", a: ["105 Jahre","30 Jahre","65 Jahre","500 Jahre"], ref: "1. Mose 5,6" },
    { f: "In wessen Stammbaum nennt Lukas auch Seth?", a: ["Im Stammbaum Jesu","Im Stammbaum des Herodes","Im Stammbaum des Pilatus","Im Stammbaum des Mose"], ref: "Lukas 3,38" }
  ],
  henoch: [
    { f: "Wie hieß Henochs Vater?", a: ["Jared","Noah","Seth","Lamech"], ref: "1. Mose 5,18" },
    { f: "Wie hieß Henochs Sohn, der in seinem 65. Lebensjahr geboren wurde?", a: ["Methusalah","Abel","Sem","Jared"], ref: "1. Mose 5,21" },
    { f: "Wie viele Jahre lebte Henoch auf der Erde?", a: ["365 Jahre","969 Jahre","930 Jahre","120 Jahre"], ref: "1. Mose 5,23" },
    { f: "Was geschah am Ende mit Henoch?", a: ["Gott nahm ihn hinweg","Er ertrank in der Flut","Er zog nach Ägypten","Kain erschlug ihn"], ref: "1. Mose 5,24" },
    { f: "Welches Zeugnis hatte Henoch laut Hebräerbrief, bevor er entrückt wurde?", a: ["Dass er Gott wohlgefallen hatte","Dass er sehr reich war","Dass er viele Kriege gewann","Dass er eine Stadt baute"], ref: "Hebräer 11,5" },
    { f: "Was tat Henoch laut Judasbrief?", a: ["Er weissagte","Er baute einen Altar","Er schrieb Psalmen","Er heilte Kranke"], ref: "Judas 1,14" },
    { f: "Wie alt war Henochs Vater, als Henoch geboren wurde?", a: ["162 Jahre","65 Jahre","30 Jahre","500 Jahre"], ref: "1. Mose 5,18" },
    { f: "Wie lange wandelte Henoch nach der Geburt seines Sohnes mit Gott?", a: ["300 Jahre","40 Jahre","70 Jahre","12 Jahre"], ref: "1. Mose 5,22" },
    { f: "Was musste Henoch nach dem Hebräerbrief nicht sehen?", a: ["Den Tod","Die Sonne","Die Flut","Den Garten Eden"], ref: "Hebräer 11,5" },
    { f: "Mit wem kommt der Herr nach Henochs Weissagung?", a: ["Mit seinen heiligen Zehntausenden","Mit zwölf Königen","Mit einem einzigen Boten","Mit den Söhnen Noahs"], ref: "Judas 1,14" }
  ],
  methusalah: [
    { f: "Wer war der Vater von Methusalah?", a: ["Henoch","Noah","Adam","Jared"], ref: "1. Mose 5,21" },
    { f: "Wie hieß der Sohn von Methusalah?", a: ["Lamech","Ham","Seth","Enosch"], ref: "1. Mose 5,25" },
    { f: "Welcher bekannte Mann war Methusalahs Enkel?", a: ["Noah","Abraham","Mose","David"], ref: "1. Mose 5,25-29" },
    { f: "Wie alt war Methusalah, als Lamech geboren wurde?", a: ["187 Jahre","65 Jahre","30 Jahre","500 Jahre"], ref: "1. Mose 5,25" },
    { f: "Wie viele Jahre lebte Methusalah nach der Geburt Lamechs noch?", a: ["782 Jahre","300 Jahre","100 Jahre","40 Jahre"], ref: "1. Mose 5,26" },
    { f: "Zu wessen Stammbaum gehört Methusalah laut Lukas?", a: ["Zum Stammbaum Jesu","Zum Stammbaum des Pharao","Zum Stammbaum des Goliath","Zum Stammbaum des Herodes"], ref: "Lukas 3,23-37" },
    { f: "Wie hieß Methusalahs Großvater?", a: ["Jared","Noah","Kain","Abel"], ref: "1. Mose 5,18-21" },
    { f: "Wie alt war Henoch, als Methusalah geboren wurde?", a: ["65 Jahre","187 Jahre","20 Jahre","300 Jahre"], ref: "1. Mose 5,21" },
    { f: "Was tat Methusalahs Vater dreihundert Jahre lang?", a: ["Er wandelte mit Gott","Er baute einen Turm","Er zog durch die Wüste","Er herrschte als König"], ref: "1. Mose 5,22" },
    { f: "In welchem Geschichtsbuch steht Methusalah noch einmal im Stammbaum?", a: ["Im 1. Buch der Chronik","Im Buch Esra","Im Buch Esther","Im 2. Buch Samuel"], ref: "1. Chronik 1,3" }
  ],
  noah: [
    { f: "Wie hießen Noahs drei Söhne?", a: ["Sem, Ham und Japhet","Kain, Abel und Seth","Ruben, Simeon und Levi","Abraham, Nahor und Haran"], ref: "1. Mose 6,10" },
    { f: "Womit sollte Noah die Arche innen und außen überziehen?", a: ["Mit Pech","Mit Gold","Mit Lehm","Mit Fellen"], ref: "1. Mose 6,14" },
    { f: "Wie lange regnete es auf die Erde?", a: ["40 Tage und 40 Nächte","7 Tage und 7 Nächte","3 Tage und 3 Nächte","100 Tage und 100 Nächte"], ref: "1. Mose 7,12" },
    { f: "Auf welchem Gebirge ließ sich die Arche nieder?", a: ["Ararat","Sinai","Karmel","Libanon"], ref: "1. Mose 8,4" },
    { f: "Was brachte die Taube Noah im Schnabel mit?", a: ["Ein frisches Ölbaumblatt","Eine Feige","Eine Ähre","Einen Palmzweig"], ref: "1. Mose 8,11" },
    { f: "Was baute Noah nach der Flut für den HERRN?", a: ["Einen Altar","Einen Tempel","Einen Turm","Eine Mauer"], ref: "1. Mose 8,20" },
    { f: "Was fand Noah in den Augen des HERRN?", a: ["Gnade","Reichtum","Zorn","Strafe"], ref: "1. Mose 6,8" },
    { f: "Wie viele Stockwerke sollte die Arche haben?", a: ["Drei","Eines","Sieben","Zwölf"], ref: "1. Mose 6,16" },
    { f: "Wer schloss hinter Noah die Arche zu?", a: ["Der HERR","Sein Sohn Sem","Noahs Frau","Ein Engel"], ref: "1. Mose 7,16" },
    { f: "Welchen Vogel ließ Noah zuerst aus der Arche?", a: ["Einen Raben","Einen Adler","Einen Sperling","Einen Storch"], ref: "1. Mose 8,6-7" }
  ],
  noahssoehne: [
    { f: "Wer war der Vater von Sem, Ham und Japhet?", a: ["Noah","Abraham","Adam","Henoch"], ref: "1. Mose 6,10" },
    { f: "Wohin gingen Sem, Ham und Japhet mit Noah, bevor die Flut kam?", a: ["In die Arche","Auf einen Berg","In eine Höhle","Nach Ägypten"], ref: "1. Mose 7,13" },
    { f: "Was legten Sem und Japhet rücklings über ihren Vater?", a: ["Ein Gewand","Eine Zeltplane","Ein Fell","Zweige"], ref: "1. Mose 9,23" },
    { f: "Welcher Sohn sah die Blöße seines Vaters und erzählte es draußen?", a: ["Ham","Sem","Japhet","Kusch"], ref: "1. Mose 9,22" },
    { f: "Wie hieß ein Sohn von Ham?", a: ["Kanaan","Isaak","Seth","Laban"], ref: "1. Mose 9,18" },
    { f: "Wessen Gott pries Noah in seinem Segen?", a: ["Den Gott Sems","Den Gott Kains","Den Gott Lots","Den Gott Labans"], ref: "1. Mose 9,26" },
    { f: "Wen nahmen Sem, Ham und Japhet mit in die Arche?", a: ["Ihre Frauen","Ihre Lehrer","Ihre Nachbarn","Ihre Diener"], ref: "1. Mose 7,13" },
    { f: "Was ist von den drei Söhnen Noahs ausgegangen?", a: ["Die Bevölkerung der ganzen Erde","Nur ein kleines Volk","Die Priester von Jerusalem","Die zwölf Stämme Israels"], ref: "1. Mose 9,19" },
    { f: "Wer verfluchte Kanaan, den Sohn Hams?", a: ["Noah","Sem","Mose","Abraham"], ref: "1. Mose 9,24-25" },
    { f: "Wessen Vorfahre war Sem?", a: ["Abrams","Pharaos","Goliaths","Kains"], ref: "1. Mose 11,10-26" }
  ],
  nimrod: [
    { f: "Wer war Nimrods Vater?", a: ["Kusch","Sem","Noah","Abraham"], ref: "1. Mose 10,8" },
    { f: "Als was war Nimrod bekannt?", a: ["Als gewaltiger Jäger","Als guter Hirte","Als Sänger","Als Fischer"], ref: "1. Mose 10,9" },
    { f: "Mit welcher Stadt begann Nimrods Königreich?", a: ["Babel","Jerusalem","Jericho","Bethel"], ref: "1. Mose 10,10" },
    { f: "Welche große Stadt baute er in Assyrien?", a: ["Ninive","Damaskus","Hebron","Sodom"], ref: "1. Mose 10,11" },
    { f: "In welchem Land lagen Babel, Erek und Akkad?", a: ["Im Land Sinear","Im Land Gosen","Im Land Moab","Im Land Midian"], ref: "1. Mose 10,10" },
    { f: "Was war Nimrod auf der Erde?", a: ["Der erste Gewalthaber","Der erste Priester","Der erste Prophet","Der erste Seefahrer"], ref: "1. Mose 10,8" },
    { f: "Wer war Nimrods Großvater?", a: ["Ham","Sem","Japhet","Abraham"], ref: "1. Mose 10,6-8" },
    { f: "Vor wem war Nimrod ein gewaltiger Jäger?", a: ["Vor dem HERRN","Vor dem Pharao","Vor seinen Brüdern","Vor dem König von Salem"], ref: "1. Mose 10,9" },
    { f: "Welche Stadt gehörte neben Babel, Erek und Akkad zu seinem Reich?", a: ["Kalne","Jericho","Hebron","Damaskus"], ref: "1. Mose 10,10" },
    { f: "Welches Land nennt der Prophet Micha zusammen mit dem Land Nimrods?", a: ["Assyrien","Ägypten","Moab","Griechenland"], ref: "Micha 5,5" }
  ],
  abraham: [
    { f: "Aus welcher Stadt in Chaldäa kam Abraham?", a: ["Ur","Ninive","Babel","Jericho"], ref: "1. Mose 11,31" },
    { f: "Wie alt war Abraham, als er aus Haran auszog?", a: ["75 Jahre","40 Jahre","100 Jahre","120 Jahre"], ref: "1. Mose 12,4" },
    { f: "Was sollte Abraham zählen, um die Größe seiner Nachkommenschaft zu ahnen?", a: ["Die Sterne","Die Schafe","Die Tage","Die Bäume"], ref: "1. Mose 15,5" },
    { f: "Wie hieß Abraham, bevor Gott ihm einen neuen Namen gab?", a: ["Abram","Jakob","Saul","Simon"], ref: "1. Mose 17,5" },
    { f: "Wie alt war Abraham, als Isaak geboren wurde?", a: ["100 Jahre","50 Jahre","75 Jahre","130 Jahre"], ref: "1. Mose 21,5" },
    { f: "In welches Land sollte Abraham mit Isaak gehen, um zu opfern?", a: ["Morija","Gosen","Edom","Midian"], ref: "1. Mose 22,2" },
    { f: "Was versprach Gott, aus Abraham zu machen?", a: ["Ein großes Volk","Einen großen Krieger","Einen reichen Händler","Einen Baumeister"], ref: "1. Mose 12,2" },
    { f: "Was bedeutet der Name Abraham nach Gottes Worten?", a: ["Vater vieler Völker","Freund der Hirten","König der Wüste","Mann aus Ur"], ref: "1. Mose 17,5" },
    { f: "Worin verfing sich der Widder, den Abraham opferte?", a: ["Im Gestrüpp","In einem Netz","In einem Zaun","In einem Brunnen"], ref: "1. Mose 22,13" },
    { f: "Wie wird Abraham im Jakobusbrief genannt?", a: ["Freund Gottes","Knecht der Könige","Hirte Israels","Prophet der Heiden"], ref: "Jakobus 2,23" }
  ],
  lot: [
    { f: "Wie war Lot mit Abram verwandt?", a: ["Er war der Sohn seines Bruders","Er war sein Vater","Er war sein Sohn","Er war sein Schwiegervater"], ref: "1. Mose 12,5" },
    { f: "Welche Gegend wählte Lot, als er sich von Abram trennte?", a: ["Die Jordanaue","Das Bergland von Hebron","Das Land Ägypten","Die Küste am Meer"], ref: "1. Mose 13,11" },
    { f: "Wie viele Engel kamen am Abend nach Sodom zu Lot?", a: ["Zwei","Einer","Sieben","Zwölf"], ref: "1. Mose 19,1" },
    { f: "Was durften Lot und seine Familie auf der Flucht nicht tun?", a: ["Zurückschauen","Wasser trinken","Miteinander reden","Brot essen"], ref: "1. Mose 19,17" },
    { f: "Was geschah mit Lots Frau, als sie zurückschaute?", a: ["Sie wurde zu einer Salzsäule","Sie wurde blind","Sie wurde stumm","Sie wurde aussätzig"], ref: "1. Mose 19,26" },
    { f: "In welche kleine Stadt floh Lot?", a: ["Zoar","Bethel","Jericho","Haran"], ref: "1. Mose 19,22-23" },
    { f: "Warum trennten sich Abram und Lot?", a: ["Das Land konnte ihre Herden nicht gemeinsam tragen","Lot wollte zurück nach Ur","Sie glaubten nicht an denselben Gott","Der Pharao befahl es"], ref: "1. Mose 13,6-9" },
    { f: "Wer befreite Lot, als feindliche Könige ihn gefangen nahmen?", a: ["Abram","Melchisedek","Der König von Sodom","Ein Engel"], ref: "1. Mose 14,14-16" },
    { f: "Was backte Lot für die Engel, die ihn besuchten?", a: ["Ungesäuertes Brot","Honigkuchen","Feigenkuchen","Gerstenbrot mit Öl"], ref: "1. Mose 19,3" },
    { f: "Wie nennt der 2. Petrusbrief Lot?", a: ["Den Gerechten","Den Verlorenen","Den Reichen","Den Fremden aus Haran"], ref: "2. Petrus 2,7" }
  ],
  melchisedek: [
    { f: "Was brachte Melchisedek Abram entgegen?", a: ["Brot und Wein","Gold und Silber","Milch und Honig","Myrrhe und Weihrauch"], ref: "1. Mose 14,18" },
    { f: "Welches Amt hatte Melchisedek außer dem des Königs?", a: ["Priester Gottes, des Allerhöchsten","Heerführer des Pharao","Mundschenk","Richter in Sodom"], ref: "1. Mose 14,18" },
    { f: "Was tat Melchisedek mit Abram?", a: ["Er segnete ihn","Er nahm ihn gefangen","Er taufte ihn","Er verkaufte ihm Land"], ref: "1. Mose 14,19" },
    { f: "Was gab Abram dem Melchisedek?", a: ["Den Zehnten von allem","Zehn Kamele","Seinen Ring","Ein Stück Land"], ref: "1. Mose 14,20" },
    { f: "Was bedeutet Melchisedeks Titel „König von Salem“ laut Hebräerbrief?", a: ["König des Friedens","König des Meeres","König der Berge","König der Stärke"], ref: "Hebräer 7,2" },
    { f: "In welchem Psalm wird Melchisedek erwähnt?", a: ["Psalm 110","Psalm 23","Psalm 1","Psalm 150"], ref: "Psalm 110,4" },
    { f: "Von welcher Stadt war Melchisedek König?", a: ["Salem","Sodom","Gerar","Damaskus"], ref: "1. Mose 14,18" },
    { f: "Wer hatte nach Melchisedeks Worten Abrams Feinde in seine Hand gegeben?", a: ["Gott, der Allerhöchste","Der König von Sodom","Abrams Knechte","Die Engel"], ref: "1. Mose 14,20" },
    { f: "Wer ist nach dem Hebräerbrief Hoherpriester nach der Weise Melchisedeks?", a: ["Jesus","Aaron","Mose","Samuel"], ref: "Hebräer 6,20" },
    { f: "Was wird im Hebräerbrief über Melchisedeks Vorfahren gesagt?", a: ["Sein Geschlechtsregister wird nicht genannt","Er stammte von Levi ab","Er war ein Sohn Noahs","Sein Vater war Pharao"], ref: "Hebräer 7,3" }
  ],
  hagar: [
    { f: "Aus welchem Land stammte Hagar?", a: ["Aus Ägypten","Aus Moab","Aus Babel","Aus Midian"], ref: "1. Mose 16,1" },
    { f: "Wessen Magd war Hagar?", a: ["Sarais","Rebekkas","Leas","Rahels"], ref: "1. Mose 16,1" },
    { f: "Wo fand der Engel des HERRN Hagar in der Wüste?", a: ["Bei einer Wasserquelle","Unter einer Palme","In einer Höhle","Auf einem Berg"], ref: "1. Mose 16,7" },
    { f: "Wie hieß Hagars Sohn?", a: ["Ismael","Isaak","Esau","Joseph"], ref: "1. Mose 16,15" },
    { f: "Was sah Hagar, als Gott ihr die Augen öffnete?", a: ["Einen Wasserbrunnen","Eine Stadt","Einen Feigenbaum","Eine Karawane"], ref: "1. Mose 21,19" },
    { f: "In welcher Wüste irrte Hagar mit ihrem Sohn umher?", a: ["In der Wüste Beerscheba","In der Wüste Sin","In der Wüste Juda","In der Wüste Kadesch"], ref: "1. Mose 21,14" },
    { f: "Was sagte der Engel des HERRN der geflohenen Hagar?", a: ["Kehre wieder zurück zu deiner Herrin","Geh allein nach Ägypten","Bleib für immer in der Wüste","Baue hier ein Haus"], ref: "1. Mose 16,9" },
    { f: "Wie nannte Hagar den HERRN, der mit ihr geredet hatte?", a: ["Du bist der Gott, der mich sieht","Du bist der Gott der Berge","Du bist der ferne Gott","Du bist der Gott Ägyptens"], ref: "1. Mose 16,13" },
    { f: "Was gab Abraham Hagar mit, als er sie fortschickte?", a: ["Brot und einen Schlauch Wasser","Gold und Silber","Zehn Kamele","Ein Zelt und Decken"], ref: "1. Mose 21,14" },
    { f: "Wohin legte Hagar ihr Kind, als das Wasser zu Ende war?", a: ["Unter einen Strauch","In ein Kästlein","In eine Höhle","Auf einen Felsen"], ref: "1. Mose 21,15" }
  ],
  ismael: [
    { f: "Wer war Ismaels Mutter?", a: ["Hagar","Sarah","Rebekka","Ketura"], ref: "1. Mose 16,15" },
    { f: "Wie alt war Abraham, als Ismael geboren wurde?", a: ["86 Jahre","100 Jahre","75 Jahre","50 Jahre"], ref: "1. Mose 16,16" },
    { f: "Wer gab ihm den Namen Ismael vor der Geburt?", a: ["Der Engel des HERRN","Sarah","Der Pharao","Lot"], ref: "1. Mose 16,11" },
    { f: "Was ging in der Wüste von Beerscheba zu Ende?", a: ["Das Wasser im Schlauch","Das Öl im Krug","Das Holz für das Feuer","Das Mehl im Topf"], ref: "1. Mose 21,15" },
    { f: "Was wurde Ismael, als er in der Wüste aufwuchs?", a: ["Ein Bogenschütze","Ein Töpfer","Ein Seemann","Ein Schreiber"], ref: "1. Mose 21,20" },
    { f: "Wie viele Fürsten sollten von ihm abstammen?", a: ["Zwölf","Drei","Sieben","Zwanzig"], ref: "1. Mose 17,20" },
    { f: "Was bedeutet Ismaels Name nach den Worten des Engels?", a: ["Der HERR hat gehört","Der HERR ist mein Hirte","Der HERR baut","Der HERR kommt bald"], ref: "1. Mose 16,11" },
    { f: "Wie alt war Ismael, als er beschnitten wurde?", a: ["Dreizehn Jahre","Acht Tage","Vierzig Jahre","Drei Jahre"], ref: "1. Mose 17,25" },
    { f: "Woher kam die Frau, die Hagar für Ismael nahm?", a: ["Aus Ägypten","Aus Haran","Aus Sodom","Aus Moab"], ref: "1. Mose 21,21" },
    { f: "Mit wem zusammen begrub Ismael seinen Vater Abraham?", a: ["Mit Isaak","Mit Lot","Mit Esau","Mit Laban"], ref: "1. Mose 25,9" }
  ],
  abimelechg: [
    { f: "Von welcher Stadt war Abimelech König?", a: ["Gerar","Salem","Sodom","Babel"], ref: "1. Mose 20,2" },
    { f: "Was hatte Abraham ihm über Sarah gesagt?", a: ["Sie ist meine Schwester","Sie ist meine Tochter","Sie ist meine Magd","Sie ist eine Königin"], ref: "1. Mose 20,2" },
    { f: "Wie sprach Gott zu Abimelech?", a: ["In einem Traum in der Nacht","Aus einem Dornbusch","Durch einen Vogel","Aus einer Wolkensäule"], ref: "1. Mose 20,3" },
    { f: "Was gab Abimelech Abraham zurück?", a: ["Seine Frau Sarah","Seinen Sohn Isaak","Seinen Brunnen in Hebron","Sein Schwert"], ref: "1. Mose 20,14" },
    { f: "Wie viele Silberlinge gab er Abraham?", a: ["Tausend","Dreißig","Zwanzig","Zwölf"], ref: "1. Mose 20,16" },
    { f: "Was schlossen Abraham und Abimelech bei Beerscheba?", a: ["Einen Bund","Einen Brunnen","Eine Schule","Ein Tor"], ref: "1. Mose 21,32" },
    { f: "Wie hatte Abimelech nach seinen eigenen Worten gehandelt?", a: ["In der Einfalt seines Herzens","Im Zorn","Auf Befehl des Pharao","Aus Rache"], ref: "1. Mose 20,5" },
    { f: "Als was bezeichnete Gott Abraham gegenüber Abimelech?", a: ["Als einen Propheten","Als einen König","Als einen Dieb","Als einen Baumeister"], ref: "1. Mose 20,7" },
    { f: "Was tat Abraham für Abimelech, sodass Gott ihn heilte?", a: ["Er betete","Er gab ihm Kräuter","Er wusch ihn im Fluss","Er schickte ihm einen Arzt"], ref: "1. Mose 20,17" },
    { f: "Wie viele Lämmer gab Abraham Abimelech als Zeugnis für den Brunnen?", a: ["Sieben","Zwei","Zwölf","Vierzig"], ref: "1. Mose 21,28-30" }
  ],
  sarah: [
    { f: "Wie hieß Sarah, bevor Gott ihr einen neuen Namen gab?", a: ["Sarai","Naemi","Orpa","Mara"], ref: "1. Mose 17,15" },
    { f: "Was tat Sarah, als sie hörte, dass sie einen Sohn bekommen soll?", a: ["Sie lachte","Sie weinte","Sie tanzte","Sie lief davon"], ref: "1. Mose 18,12" },
    { f: "Wo stand Sarah, als sie die Verheißung mithörte?", a: ["Am Eingang des Zeltes","Am Brunnen","Auf dem Dach","Am Stadttor"], ref: "1. Mose 18,10" },
    { f: "Wie hieß Sarahs Sohn?", a: ["Isaak","Ismael","Jakob","Joseph"], ref: "1. Mose 21,3" },
    { f: "Wie alt wurde Sarah?", a: ["127 Jahre","90 Jahre","70 Jahre","175 Jahre"], ref: "1. Mose 23,1" },
    { f: "Wo begrub Abraham seine Frau Sarah?", a: ["In der Höhle Machpelah","Im Garten Gethsemane","Auf dem Berg Nebo","Unter einer Palme in Jericho"], ref: "1. Mose 23,19" },
    { f: "Warum gab Sarai ihre Magd Hagar dem Abram zur Frau?", a: ["Weil sie selbst keine Kinder hatte","Weil sie verreisen wollte","Weil Hagar reich war","Weil Pharao es verlangte"], ref: "1. Mose 16,1-3" },
    { f: "Wie alt war Sarah, als ihr ein Sohn verheißen wurde?", a: ["90 Jahre","40 Jahre","60 Jahre","120 Jahre"], ref: "1. Mose 17,17" },
    { f: "Was backte Sarah für die drei Besucher?", a: ["Brotfladen aus Feinmehl","Einen Kuchen aus Feigen","Gerstenbrot","Süßes Gebäck mit Honig"], ref: "1. Mose 18,6" },
    { f: "Wodurch empfing Sarah nach dem Hebräerbrief Kraft, Mutter zu werden?", a: ["Durch Glauben","Durch Kräuter","Durch lange Ruhe","Durch ein Opfer"], ref: "Hebräer 11,11" }
  ],
  isaak: [
    { f: "Wer waren Isaaks Eltern?", a: ["Abraham und Sarah","Jakob und Rahel","Adam und Eva","Boas und Ruth"], ref: "1. Mose 21,3" },
    { f: "Was trug Isaak selbst auf dem Weg zum Opferplatz?", a: ["Das Holz","Das Messer","Das Feuer","Ein Lamm"], ref: "1. Mose 22,6" },
    { f: "Wie alt war Isaak, als er Rebekka zur Frau nahm?", a: ["40 Jahre","18 Jahre","100 Jahre","75 Jahre"], ref: "1. Mose 25,20" },
    { f: "Wie hießen Isaaks Zwillingssöhne?", a: ["Esau und Jakob","Kain und Abel","Perez und Serach","Ephraim und Manasse"], ref: "1. Mose 25,24-26" },
    { f: "Was ließ Isaak wieder aufgraben, was die Philister verstopft hatten?", a: ["Die Brunnen seines Vaters","Die Gräber der Könige","Die Silberminen","Die Stadttore"], ref: "1. Mose 26,18" },
    { f: "Was konnte Isaak im Alter nicht mehr?", a: ["Sehen","Hören","Sprechen","Essen"], ref: "1. Mose 27,1" },
    { f: "Was fragte Isaak seinen Vater auf dem Weg zum Opfer?", a: ["Wo ist das Lamm zum Brandopfer?","Wann gehen wir nach Hause?","Warum weinst du?","Wie heißt dieser Berg?"], ref: "1. Mose 22,7" },
    { f: "Wo war Isaak, als Rebekka mit den Kamelen kam?", a: ["Auf dem Feld","Im Zelt","In Haran","Auf einem Berg"], ref: "1. Mose 24,63" },
    { f: "Was versprach Gott Isaak bei Beerscheba?", a: ["Fürchte dich nicht, denn ich bin mit dir","Du sollst König von Ägypten werden","Du sollst nie mehr reisen","Du sollst einen Tempel bauen"], ref: "1. Mose 26,24" },
    { f: "Wen segnete Isaak, weil er ihn nicht erkannte?", a: ["Jakob","Laban","Ismael","Joseph"], ref: "1. Mose 27,22-23" }
  ],
  knecht: [
    { f: "Für wen sollte der Knecht eine Frau suchen?", a: ["Für Isaak","Für Ismael","Für Lot","Für Jakob"], ref: "1. Mose 24,4" },
    { f: "Wie viele Kamele nahm er auf die Reise mit?", a: ["Zehn","Drei","Zwei","Vierzig"], ref: "1. Mose 24,10" },
    { f: "Wo wartete der Knecht am Abend vor der Stadt?", a: ["Am Wasserbrunnen","Am Hafen","Am Königspalast","Auf dem Markt"], ref: "1. Mose 24,11" },
    { f: "Um welches Zeichen bat er Gott?", a: ["Dass ein Mädchen auch seine Kamele tränkt","Dass es sofort regnet","Dass ein Stern fällt","Dass ein Baum blüht"], ref: "1. Mose 24,14" },
    { f: "Was gab er Rebekka am Brunnen?", a: ["Einen goldenen Ring und Armspangen","Ein Schwert","Einen Krug mit Öl","Eine Krone"], ref: "1. Mose 24,22" },
    { f: "Was tat der Knecht, als er merkte, dass Gott ihn geführt hatte?", a: ["Er betete den HERRN an","Er baute ein Haus","Er schlief ein","Er kehrte allein heim"], ref: "1. Mose 24,26" },
    { f: "Was durfte der Knecht für Isaak nicht nehmen?", a: ["Eine Frau von den Töchtern der Kanaaniter","Ein Pferd aus Ägypten","Gold aus Haran","Wasser aus fremden Brunnen"], ref: "1. Mose 24,3" },
    { f: "In die Stadt welches Mannes zog der Knecht?", a: ["In die Stadt Nahors","In die Stadt Davids","In die Stadt Lots","In die Stadt Pharaos"], ref: "1. Mose 24,10" },
    { f: "Was wollte der Knecht im Haus tun, bevor er aß?", a: ["Seine Botschaft ausrichten","Ein Bad nehmen","Schlafen","Die Kamele verkaufen"], ref: "1. Mose 24,33" },
    { f: "Wann kam Rebekka, als der Knecht betete?", a: ["Bevor er ausgeredet hatte","Drei Tage später","Am nächsten Morgen","Nach sieben Stunden"], ref: "1. Mose 24,15" }
  ],
  rebekka: [
    { f: "Wo traf Abrahams Knecht Rebekka?", a: ["Am Wasserbrunnen","Auf dem Markt","Im Tempel","Im Weinberg"], ref: "1. Mose 24,11-15" },
    { f: "Für wen schöpfte Rebekka außer für den Knecht noch Wasser?", a: ["Für seine Kamele","Für seine Schafe","Für seine Pferde","Für seine Hunde"], ref: "1. Mose 24,19" },
    { f: "Wie hieß Rebekkas Bruder?", a: ["Laban","Lot","Haran","Ismael"], ref: "1. Mose 24,29" },
    { f: "Wie hieß Rebekkas Vater?", a: ["Bethuel","Jethro","Laban","Terach"], ref: "1. Mose 24,15" },
    { f: "Was antwortete Rebekka auf die Frage, ob sie mit dem Mann ziehen will?", a: ["Ja, ich will mit ihm ziehen!","Nein, ich bleibe hier!","Fragt meinen Vater!","Erst in zehn Jahren!"], ref: "1. Mose 24,58" },
    { f: "Welchen ihrer Söhne hatte Rebekka lieb?", a: ["Jakob","Esau","Ismael","Joseph"], ref: "1. Mose 25,28" },
    { f: "Was trug Rebekka auf ihrer Schulter, als sie zum Brunnen kam?", a: ["Einen Krug","Ein Lamm","Ein Bündel Holz","Einen Korb Brot"], ref: "1. Mose 24,15" },
    { f: "Womit bedeckte sich Rebekka, als sie Isaak sah?", a: ["Mit dem Schleier","Mit einem Fell","Mit einem Schild","Mit Zweigen"], ref: "1. Mose 24,65" },
    { f: "Was sagte der HERR zu Rebekka über die Kinder in ihrem Leib?", a: ["Der Ältere wird dem Jüngeren dienen","Beide werden Könige sein","Der Jüngere wird bald sterben","Sie werden nie streiten"], ref: "1. Mose 25,23" },
    { f: "Was legte Rebekka Jakob um Hände und Hals?", a: ["Felle von Ziegenböcken","Goldene Ketten","Leinene Tücher","Blätter vom Feigenbaum"], ref: "1. Mose 27,16" }
  ],
  laban: [
    { f: "Wer war Labans Schwester?", a: ["Rebekka","Rahel","Sarah","Mirjam"], ref: "1. Mose 24,29" },
    { f: "Wie hießen Labans Töchter?", a: ["Lea und Rahel","Ada und Zilla","Naemi und Ruth","Hanna und Peninna"], ref: "1. Mose 29,16" },
    { f: "Wen gab Laban Jakob zuerst zur Frau?", a: ["Lea","Rahel","Dina","Bilha"], ref: "1. Mose 29,23-25" },
    { f: "Wie oft veränderte Laban nach Jakobs Worten den Lohn?", a: ["Zehnmal","Einmal","Dreimal","Nie"], ref: "1. Mose 31,7" },
    { f: "Was suchte Laban in den Zelten Jakobs?", a: ["Seine Götterfiguren","Sein Schwert","Seine Schuhe","Seinen Kelch"], ref: "1. Mose 31,30-33" },
    { f: "Was errichteten Jakob und Laban zum Zeichen ihres Bundes?", a: ["Einen Steinhaufen","Einen Turm","Ein Tor aus Holz","Einen Tempel"], ref: "1. Mose 31,45-46" },
    { f: "Wie viele Jahre sollte Jakob bei Laban für Rahel dienen?", a: ["Sieben","Drei","Zwölf","Vierzig"], ref: "1. Mose 29,18" },
    { f: "Woran merkte Laban, dass der HERR ihn segnete?", a: ["An dem, was er durch Jakob gewann","An einem Stern","An einem neuen Brunnen","An der Weinernte"], ref: "1. Mose 30,27" },
    { f: "Wie lange jagte Laban Jakob nach, bis er ihn einholte?", a: ["Sieben Tage","Einen Tag","Vierzig Tage","Ein Jahr"], ref: "1. Mose 31,23" },
    { f: "Wovor warnte Gott Laban im Traum?", a: ["Mit Jakob anders als freundlich zu reden","Nach Ägypten zu ziehen","Sein Haus zu verkaufen","Seine Töchter zu suchen"], ref: "1. Mose 31,24" }
  ],
  esau: [
    { f: "Wie sah Esau bei seiner Geburt aus?", a: ["Rötlich und ganz behaart","Klein und blass","Mit goldenen Locken","Mit einem Mal auf der Stirn"], ref: "1. Mose 25,25" },
    { f: "Was wurde Esau, als er groß war?", a: ["Ein Jäger","Ein Fischer","Ein Priester","Ein Weber"], ref: "1. Mose 25,27" },
    { f: "Wofür verkaufte Esau sein Erstgeburtsrecht?", a: ["Für Brot und ein Linsengericht","Für 30 Silberlinge","Für einen Esel","Für einen Weinberg"], ref: "1. Mose 25,34" },
    { f: "Welchen Beinamen bekam Esau?", a: ["Edom","Israel","Petrus","Boanerges"], ref: "1. Mose 25,30" },
    { f: "Was sollte Esau seinem Vater Isaak holen?", a: ["Ein Wildbret","Einen Krug Wasser","Einen Fisch","Eine Schriftrolle"], ref: "1. Mose 27,3" },
    { f: "Wie empfing Esau Jakob nach vielen Jahren?", a: ["Er lief ihm entgegen und umarmte ihn","Er nahm ihn gefangen","Er schickte ihn fort","Er erkannte ihn nicht"], ref: "1. Mose 33,4" },
    { f: "Wer war Esaus Zwillingsbruder?", a: ["Jakob","Laban","Ismael","Joseph"], ref: "1. Mose 25,24-26" },
    { f: "Wessen Liebling war Esau, weil er gern Wildbret aß?", a: ["Der Liebling Isaaks","Der Liebling Rebekkas","Der Liebling Abrahams","Der Liebling Labans"], ref: "1. Mose 25,28" },
    { f: "Mit wie vielen Männern zog Esau Jakob entgegen?", a: ["Mit 400","Mit 12","Mit 70","Mit 1000"], ref: "1. Mose 33,1" },
    { f: "In welchem Gebirge wohnte Esau später?", a: ["Im Bergland Seir","Im Gebirge Ararat","Auf dem Karmel","Auf dem Libanon"], ref: "1. Mose 36,8" }
  ],
  jakob: [
    { f: "Was hielt Jakob bei der Geburt fest?", a: ["Die Ferse Esaus","Einen Stein","Einen Stab","Die Hand seiner Mutter"], ref: "1. Mose 25,26" },
    { f: "Was nahm Jakob in Bethel als Kopfstütze?", a: ["Einen Stein","Ein Schaffell","Ein Bündel Stroh","Einen Sack Mehl"], ref: "1. Mose 28,11" },
    { f: "Wen sah Jakob im Traum auf der Leiter auf- und niedersteigen?", a: ["Die Engel Gottes","Seine Brüder","Die Könige Kanaans","Zwölf Hirten"], ref: "1. Mose 28,12" },
    { f: "Wie viele Jahre diente Jakob um Rahel, bevor die Hochzeit war?", a: ["Sieben","Drei","Zwölf","Vierzig"], ref: "1. Mose 29,20" },
    { f: "Welchen neuen Namen bekam Jakob?", a: ["Israel","Edom","Abraham","Juda"], ref: "1. Mose 32,29" },
    { f: "Wie viele Söhne hatte Jakob?", a: ["Zwölf","Sieben","Drei","Zehn"], ref: "1. Mose 35,22-26" },
    { f: "Wie nannte Jakob den Ort, an dem er von der Leiter träumte?", a: ["Bethel","Beerscheba","Pniel","Sichem"], ref: "1. Mose 28,19" },
    { f: "Bis wann rang ein Mann mit Jakob?", a: ["Bis die Morgenröte anbrach","Bis zum Mittag","Bis zum Sabbat","Bis der Mond aufging"], ref: "1. Mose 32,25" },
    { f: "Was sagte Jakob zu dem Mann, der mit ihm rang?", a: ["Ich lasse dich nicht, es sei denn, du segnest mich","Lass mich gehen, ich bin müde","Nimm meine Herden und geh","Ich will nach Ägypten ziehen"], ref: "1. Mose 32,27" },
    { f: "Wie alt war Jakob, als er vor dem Pharao stand?", a: ["130 Jahre","70 Jahre","100 Jahre","175 Jahre"], ref: "1. Mose 47,9" }
  ],
  lea: [
    { f: "Wie hieß Leas Vater?", a: ["Laban","Bethuel","Isaak","Jethro"], ref: "1. Mose 29,16" },
    { f: "Was sagt die Bibel über Leas Augen?", a: ["Sie waren matt","Sie waren blau","Sie waren blind","Sie leuchteten wie Feuer"], ref: "1. Mose 29,17" },
    { f: "Wie hieß Leas erster Sohn?", a: ["Ruben","Joseph","Benjamin","Dan"], ref: "1. Mose 29,32" },
    { f: "Welchen Sohn bekam Lea, als sie sagte, sie wolle den HERRN preisen?", a: ["Juda","Levi","Simeon","Issaschar"], ref: "1. Mose 29,35" },
    { f: "Wie hieß Leas Tochter?", a: ["Dina","Mirjam","Tamar","Debora"], ref: "1. Mose 30,21" },
    { f: "Wie viele Söhne hatte Lea?", a: ["Sechs","Zwei","Vier","Zwölf"], ref: "1. Mose 35,23" },
    { f: "Wie hieß Leas jüngere Schwester?", a: ["Rahel","Rebekka","Dina","Silpa"], ref: "1. Mose 29,16" },
    { f: "Wie hieß Leas zweiter Sohn?", a: ["Simeon","Joseph","Dan","Naphtali"], ref: "1. Mose 29,33" },
    { f: "Wie hieß die Magd, die Laban Lea gab?", a: ["Silpa","Bilha","Hagar","Debora"], ref: "1. Mose 29,24" },
    { f: "Wo wurde Lea begraben?", a: ["In der Höhle bei Machpelah","Am Weg nach Ephrata","In Haran","In Ägypten"], ref: "1. Mose 49,30-31" }
  ],
  rahel: [
    { f: "Was tat Rahel, als Jakob sie zum ersten Mal traf?", a: ["Sie kam mit den Schafen ihres Vaters","Sie buk Brot","Sie spielte die Harfe","Sie sammelte Ähren"], ref: "1. Mose 29,9" },
    { f: "Was tat Jakob für Rahel am Brunnen?", a: ["Er wälzte den Stein weg und tränkte die Schafe","Er baute ihr ein Zelt","Er fing einen Löwen","Er schenkte ihr einen Ring"], ref: "1. Mose 29,10" },
    { f: "Wie hieß Rahels ältere Schwester?", a: ["Lea","Dina","Rebekka","Milka"], ref: "1. Mose 29,16" },
    { f: "Wie hieß Rahels erster Sohn?", a: ["Joseph","Ruben","Juda","Gad"], ref: "1. Mose 30,24" },
    { f: "Was nahm Rahel heimlich ihrem Vater weg?", a: ["Die Götzenbilder (Teraphim)","Die Kamele","Das Silber","Die Zelte"], ref: "1. Mose 31,19" },
    { f: "Auf dem Weg wohin starb Rahel?", a: ["Nach Ephrata, das ist Bethlehem","Nach Ägypten","Nach Jericho","Nach Damaskus"], ref: "1. Mose 35,19" },
    { f: "Wie wird Rahels Aussehen beschrieben?", a: ["Schön von Gestalt","Rötlich und behaart","Klein und zart","Groß und stark"], ref: "1. Mose 29,17" },
    { f: "Wie hieß die Magd, die Laban Rahel gab?", a: ["Bilha","Silpa","Hagar","Mirjam"], ref: "1. Mose 29,29" },
    { f: "Wohin legte Rahel die Götzenbilder, die sie mitgenommen hatte?", a: ["In einen Kamelsattel","In einen Brunnen","Unter einen Baum","In einen Mehlkrug"], ref: "1. Mose 31,34" },
    { f: "Was stellte Jakob auf Rahels Grab?", a: ["Ein Denkmal","Einen Altar","Einen Leuchter","Ein Zelt"], ref: "1. Mose 35,20" }
  ],
  ruben: [
    { f: "Der wievielte Sohn Jakobs war Ruben?", a: ["Der erste","Der zweite","Der fünfte","Der zwölfte"], ref: "1. Mose 29,32" },
    { f: "Wer war seine Mutter?", a: ["Lea","Rahel","Bilha","Silpa"], ref: "1. Mose 29,32" },
    { f: "Wohin sollten die Brüder Joseph auf Rubens Rat werfen?", a: ["In eine Zisterne","In einen Fluss","In ein Gefängnis","In eine Löwengrube"], ref: "1. Mose 37,22" },
    { f: "Was wollte Ruben danach mit Joseph tun?", a: ["Ihn dem Vater zurückbringen","Ihn verkaufen","Ihn nach Sichem schicken","Ihn verstecken"], ref: "1. Mose 37,22" },
    { f: "Was tat Ruben, als die Zisterne leer war?", a: ["Er zerriss seine Kleider","Er lachte laut","Er grub weiter","Er schlief ein"], ref: "1. Mose 37,29" },
    { f: "Wen bot er seinem Vater als Pfand für Benjamin an?", a: ["Seine beiden Söhne","Seine Schafe","Seine Brüder","Seine Knechte"], ref: "1. Mose 42,37" },
    { f: "Was fand Ruben auf dem Feld und brachte es seiner Mutter?", a: ["Alraunen","Goldstücke","Honig","Ein Lamm"], ref: "1. Mose 30,14" },
    { f: "Was sagte Ruben, als seine Brüder Joseph töten wollten?", a: ["Vergießt kein Blut!","Holt den Vater!","Lasst uns fliehen!","Nehmt seinen Rock!"], ref: "1. Mose 37,22" },
    { f: "Womit vergleicht Jakob Ruben in seinem Segen?", a: ["Mit überwallendem Wasser","Mit einem starken Esel","Mit einer Schlange","Mit einem Wolf"], ref: "1. Mose 49,4" },
    { f: "Woran erinnerte Ruben seine Brüder in Ägypten?", a: ["Dass er sie vor der Sünde an Joseph gewarnt hatte","Dass sie kein Geld mehr hatten","Dass der Vater schon alt war","Dass die Esel müde waren"], ref: "1. Mose 42,22" }
  ],
  juda: [
    { f: "Wer waren Judas Eltern?", a: ["Jakob und Lea","Jakob und Rahel","Isaak und Rebekka","Abraham und Hagar"], ref: "1. Mose 29,35" },
    { f: "Was schlug Juda seinen Brüdern vor, mit Joseph zu tun?", a: ["Ihn zu verkaufen","Ihn zum König zu machen","Ihn zum Vater zu bringen","Ihn in der Wüste zu suchen"], ref: "1. Mose 37,26-27" },
    { f: "Was bot Juda an, um Benjamin zu retten?", a: ["Selbst als Knecht zu bleiben","Hundert Silberlinge","Alle Schafe","Ein Feld in Kanaan"], ref: "1. Mose 44,33" },
    { f: "Bei wem hatte sich Juda für Benjamin verbürgt?", a: ["Bei seinem Vater","Beim Pharao","Bei Potiphar","Bei Ruben"], ref: "1. Mose 44,32" },
    { f: "Mit welchem Tier vergleicht Jakob seinen Sohn Juda?", a: ["Mit einem jungen Löwen","Mit einem Wolf","Mit einem Esel","Mit einer Schlange"], ref: "1. Mose 49,9" },
    { f: "Was soll laut Jakobs Segen nicht von Juda weichen?", a: ["Das Zepter","Das Schwert","Der Weinstock","Der Pflug"], ref: "1. Mose 49,10" },
    { f: "Der wievielte Sohn Leas war Juda?", a: ["Der vierte","Der erste","Der siebte","Der zwölfte"], ref: "1. Mose 29,32-35" },
    { f: "Wen schickte Jakob voraus zu Joseph nach Gosen?", a: ["Juda","Ruben","Benjamin","Levi"], ref: "1. Mose 46,28" },
    { f: "Wie hießen die Zwillinge Judas?", a: ["Perez und Serach","Ephraim und Manasse","Esau und Jakob","Gersom und Elieser"], ref: "1. Mose 38,29-30" },
    { f: "Wer stammt nach dem Hebräerbrief aus dem Stamm Juda?", a: ["Unser Herr","Johannes der Täufer","Mose","Paulus"], ref: "Hebräer 7,14" }
  ],
  joseph: [
    { f: "Was verneigte sich in Josephs Traum vor seiner Garbe?", a: ["Die Garben seiner Brüder","Die Bäume des Waldes","Die Könige der Erde","Die Tiere des Feldes"], ref: "1. Mose 37,7" },
    { f: "Für wie viele Silberlinge wurde Joseph verkauft?", a: ["20","30","50","100"], ref: "1. Mose 37,28" },
    { f: "In wessen Haus diente Joseph in Ägypten zuerst?", a: ["Bei Potiphar","Beim Pharao","Beim Mundschenk","Beim Bäcker"], ref: "1. Mose 39,1" },
    { f: "Was sah der Pharao in dem Traum, den Joseph deutete?", a: ["Sieben fette und sieben magere Kühe","Drei weiße Pferde","Zwölf Löwen","Zwei Adler"], ref: "1. Mose 41,17-20" },
    { f: "Was sammelte Joseph in den sieben guten Jahren?", a: ["Getreide","Gold","Holz","Öl"], ref: "1. Mose 41,48-49" },
    { f: "Wie hießen Josephs Söhne?", a: ["Manasse und Ephraim","Esau und Jakob","Hophni und Pinehas","Gerschom und Elieser"], ref: "1. Mose 41,51-52" },
    { f: "Wie alt war Joseph, als er mit seinen Brüdern die Schafe hütete?", a: ["Siebzehn","Zwölf","Dreißig","Vierzig"], ref: "1. Mose 37,2" },
    { f: "Was verneigte sich in Josephs zweitem Traum vor ihm?", a: ["Sonne, Mond und elf Sterne","Zwölf Löwen","Sieben Berge","Elf Bäume"], ref: "1. Mose 37,9" },
    { f: "Wie alt war Joseph, als er vor dem Pharao stand?", a: ["Dreißig","Siebzehn","Fünfzig","Hundert"], ref: "1. Mose 41,46" },
    { f: "Was sagte Joseph, als er sich seinen Brüdern zu erkennen gab?", a: ["Ich bin Joseph! Lebt mein Vater noch?","Geht fort aus Ägypten!","Kennt ihr den Pharao?","Wo ist mein bunter Rock?"], ref: "1. Mose 45,3" }
  ],
  benjamin: [
    { f: "Wer war Benjamins Mutter?", a: ["Rahel","Lea","Bilha","Silpa"], ref: "1. Mose 35,16-18" },
    { f: "Wie wollte seine Mutter Benjamin nennen?", a: ["Benoni","Ruben","Simeon","Asser"], ref: "1. Mose 35,18" },
    { f: "Was wurde in Benjamins Sack gefunden?", a: ["Der silberne Becher Josephs","Eine goldene Kette","Ein Schwert","Der Ring des Pharao"], ref: "1. Mose 44,2-12" },
    { f: "Wie viele Silberlinge schenkte Joseph Benjamin?", a: ["300","30","20","1000"], ref: "1. Mose 45,22" },
    { f: "Wie groß war Benjamins Anteil am Essen bei Joseph?", a: ["Fünfmal so groß wie der der anderen","Halb so groß wie der der anderen","Genauso groß","Zehnmal so groß wie der der anderen"], ref: "1. Mose 43,34" },
    { f: "Mit welchem Tier vergleicht Jakob Benjamin?", a: ["Mit einem Wolf","Mit einem Löwen","Mit einer Hirschkuh","Mit einem Adler"], ref: "1. Mose 49,27" },
    { f: "Welcher Bruder hatte dieselbe Mutter wie Benjamin?", a: ["Joseph","Juda","Levi","Simeon"], ref: "1. Mose 35,24" },
    { f: "Warum ließ Jakob Benjamin zuerst nicht mit nach Ägypten?", a: ["Er fürchtete, ihm könnte ein Unfall zustoßen","Benjamin musste die Schafe hüten","Benjamin wollte nicht reisen","Benjamin war blind"], ref: "1. Mose 42,4" },
    { f: "Was tat Joseph, als er Benjamin umarmte?", a: ["Er weinte","Er lachte laut","Er schwieg","Er sang"], ref: "1. Mose 45,14" },
    { f: "Welcher König Israels stammte aus dem Stamm Benjamin?", a: ["Saul","David","Salomo","Hiskia"], ref: "1. Samuel 9,1-2" }
  ],
  potiphar: [
    { f: "Was war Potiphar von Beruf?", a: ["Oberster der Leibwache des Pharao","Baumeister der Pyramiden","Schreiber im Tempel","Kapitän auf dem Nil"], ref: "1. Mose 39,1" },
    { f: "Von wem kaufte Potiphar Joseph?", a: ["Von den Ismaelitern","Von den Philistern","Von Jakob","Von den Hethitern"], ref: "1. Mose 39,1" },
    { f: "Was merkte Potiphar an Joseph?", a: ["Dass der HERR mit ihm war","Dass er krank war","Dass er fliehen wollte","Dass er ein König war"], ref: "1. Mose 39,3" },
    { f: "Was vertraute er Joseph an?", a: ["Alles, was er hatte","Nur seine Pferde","Nur seine Waffen","Nur den Garten"], ref: "1. Mose 39,4" },
    { f: "Wer beschuldigte Joseph vor Potiphar zu Unrecht?", a: ["Potiphars Frau","Der Bäcker","Der Mundschenk","Ein Bruder Josephs"], ref: "1. Mose 39,17-19" },
    { f: "Wohin ließ Potiphar Joseph bringen?", a: ["Ins Gefängnis","In die Wüste","Zum Pharao","Nach Kanaan"], ref: "1. Mose 39,20" },
    { f: "Aus welchem Volk war Potiphar?", a: ["Er war ein Ägypter","Er war ein Philister","Er war ein Midianiter","Er war ein Syrer"], ref: "1. Mose 39,1" },
    { f: "Was gab der HERR Potiphars Haus um Josephs willen?", a: ["Segen","Eine Hungersnot","Krieg","Krankheit"], ref: "1. Mose 39,5" },
    { f: "Worum kümmerte sich Potiphar noch, als Joseph alles verwaltete?", a: ["Nur um das Brot, das er aß","Um seine Felder","Um seine Pferde","Um den Tempel"], ref: "1. Mose 39,6" },
    { f: "Was hielt Potiphars Frau als falschen Beweis in der Hand?", a: ["Josephs Gewand","Josephs Ring","Josephs Stab","Josephs Schuhe"], ref: "1. Mose 39,12-16" }
  ],
  mundschenk: [
    { f: "Wessen Mundschenk und Bäcker saßen im Gefängnis?", a: ["Die des Pharao","Die Potiphars","Die Jakobs","Die des Königs von Gerar"], ref: "1. Mose 40,1" },
    { f: "Was sah der Mundschenk in seinem Traum?", a: ["Einen Weinstock mit drei Reben","Drei Schiffe","Drei Löwen","Eine Leiter"], ref: "1. Mose 40,9-10" },
    { f: "Was trug der Bäcker im Traum auf dem Kopf?", a: ["Drei Körbe","Einen Krug","Eine Krone","Ein Brett"], ref: "1. Mose 40,16" },
    { f: "Was geschah mit dem Mundschenk nach drei Tagen?", a: ["Er kam wieder in sein Amt","Er floh aus Ägypten","Er blieb gefangen","Er wurde Priester"], ref: "1. Mose 40,21" },
    { f: "Worum bat Joseph den Mundschenk?", a: ["Beim Pharao an ihn zu denken","Ihm Wein zu bringen","Ihm das Lesen beizubringen","Die Tür zu öffnen"], ref: "1. Mose 40,14" },
    { f: "Was tat der Mundschenk danach?", a: ["Er vergaß Joseph","Er befreite Joseph sofort","Er schrieb an Jakob","Er kaufte Joseph frei"], ref: "1. Mose 40,23" },
    { f: "Was bedeuteten die drei Reben im Traum des Mundschenks?", a: ["Drei Tage","Drei Jahre","Drei Söhne","Drei Städte"], ref: "1. Mose 40,12" },
    { f: "Was fraßen die Vögel im Traum des Bäckers?", a: ["Gebäck aus dem obersten Korb","Trauben vom Weinstock","Fische aus dem Nil","Ähren vom Feld"], ref: "1. Mose 40,17" },
    { f: "Wem gehören nach Josephs Worten die Deutungen?", a: ["Gott","Dem Pharao","Den Weisen Ägyptens","Den Sternen"], ref: "1. Mose 40,8" },
    { f: "Was feierte der Pharao am dritten Tag?", a: ["Seinen Geburtstag","Einen Sieg","Die Ernte","Seine Hochzeit"], ref: "1. Mose 40,20" }
  ],
  pharaoj: [
    { f: "Woraus stiegen die Kühe im Traum des Pharao?", a: ["Aus dem Nil","Aus dem Meer","Aus einer Höhle","Aus einem Brunnen"], ref: "1. Mose 41,1-2" },
    { f: "Wie viele fette Kühe sah der Pharao?", a: ["Sieben","Drei","Zehn","Zwölf"], ref: "1. Mose 41,2" },
    { f: "Was sah er in seinem zweiten Traum?", a: ["Sieben Ähren an einem Halm","Sieben Sterne","Sieben Fische","Sieben Türme"], ref: "1. Mose 41,5" },
    { f: "Wer konnte die Träume deuten?", a: ["Joseph mit Gottes Hilfe","Die Wahrsager Ägyptens","Potiphar","Der Bäcker"], ref: "1. Mose 41,24-25" },
    { f: "Was steckte der Pharao Joseph an die Hand?", a: ["Seinen Siegelring","Ein Armband aus Leder","Einen Handschuh","Ein rotes Band"], ref: "1. Mose 41,42" },
    { f: "In welchem Land durfte Josephs Familie wohnen?", a: ["Gosen","Midian","Sinear","Moab"], ref: "1. Mose 47,6" },
    { f: "Was taten die mageren Kühe im Traum mit den fetten?", a: ["Sie fraßen sie","Sie flohen vor ihnen","Sie tränkten sie","Sie führten sie in den Stall"], ref: "1. Mose 41,4" },
    { f: "Was bedeuteten die sieben mageren Kühe?", a: ["Sieben Jahre Hungersnot","Sieben fremde Könige","Sieben Söhne","Sieben Kriege"], ref: "1. Mose 41,27" },
    { f: "Was sagte der Pharao über Joseph?", a: ["Können wir einen Mann finden wie diesen, in dem der Geist Gottes ist?","Dieser Mann ist zu jung","Er soll zurück ins Gefängnis","Er soll meine Schafe hüten"], ref: "1. Mose 41,38" },
    { f: "Was tat Jakob, als er vor dem Pharao stand?", a: ["Er segnete ihn","Er warnte ihn","Er verkaufte ihm Schafe","Er bat um Gold"], ref: "1. Mose 47,7" }
  ],
  ephraim: [
    { f: "Wer war der Vater von Ephraim und Manasse?", a: ["Joseph","Juda","Benjamin","Isaak"], ref: "1. Mose 41,50-52" },
    { f: "In welchem Land wurden sie geboren?", a: ["In Ägypten","In Kanaan","In Haran","In Midian"], ref: "1. Mose 46,20" },
    { f: "Wer von beiden war der Ältere?", a: ["Manasse","Ephraim","Sie waren Zwillinge","Die Bibel nennt es nicht"], ref: "1. Mose 41,51" },
    { f: "Auf wen legte Jakob seine rechte Hand?", a: ["Auf Ephraim","Auf Manasse","Auf Joseph","Auf Juda"], ref: "1. Mose 48,14" },
    { f: "Was sagte Joseph dazu, dass Jakob die Hände kreuzte?", a: ["Nicht so, mein Vater","Das ist gut so","Ich danke dir","Segne auch mich"], ref: "1. Mose 48,17-18" },
    { f: "Wie hieß ihre Mutter?", a: ["Asnath","Rahel","Zippora","Dina"], ref: "1. Mose 41,50" },
    { f: "Wessen Söhne sollten Ephraim und Manasse nach Jakobs Worten sein?", a: ["Seine eigenen","Die Söhne des Pharao","Die Söhne Rubens","Die Söhne Potiphars"], ref: "1. Mose 48,5" },
    { f: "Was sagte Jakob über den jüngeren Bruder Ephraim?", a: ["Er wird größer werden als sein Bruder","Er wird nach Haran ziehen","Er wird König von Ägypten","Er wird keine Kinder haben"], ref: "1. Mose 48,19" },
    { f: "Warum gab Joseph seinem ersten Sohn den Namen Manasse?", a: ["Gott hatte ihn seine Mühsal vergessen lassen","Der Pharao wünschte es","So hieß sein Großvater","Er wurde bei Nacht geboren"], ref: "1. Mose 41,51" },
    { f: "Was sagte Joseph beim Namen Ephraim über Gott?", a: ["Er hat mich fruchtbar gemacht","Er hat mich reich gemacht","Er hat mich stark gemacht","Er hat mich alt werden lassen"], ref: "1. Mose 41,52" }
  ],
  hebammen: [
    { f: "Welchen Beruf hatten Schiphra und Pua?", a: ["Sie waren Hebammen","Sie waren Weberinnen","Sie waren Hirtinnen","Sie waren Sängerinnen"], ref: "2. Mose 1,15" },
    { f: "Was befahl der König von Ägypten Schiphra und Pua?", a: ["Die neugeborenen Söhne zu töten","Alle Kinder zu zählen","Das Volk zu verlassen","Für ihn zu kochen"], ref: "2. Mose 1,16" },
    { f: "Warum gehorchten Schiphra und Pua dem König nicht?", a: ["Sie fürchteten Gott","Sie verstanden ihn nicht","Sie waren krank","Sie wollten mehr Lohn"], ref: "2. Mose 1,17" },
    { f: "Was taten Schiphra und Pua mit den neugeborenen Söhnen?", a: ["Sie ließen sie leben","Sie brachten sie zum Pharao","Sie brachten sie nach Kanaan","Sie gaben sie den Ägyptern"], ref: "2. Mose 1,17" },
    { f: "Wie begründeten Schiphra und Pua ihr Handeln vor dem Pharao?", a: ["Die hebräischen Frauen gebären, bevor die Hebamme kommt","Es werden nur Mädchen geboren","Sie finden die Häuser nicht","Die Kinder sind versteckt"], ref: "2. Mose 1,19" },
    { f: "Wie belohnte Gott Schiphra und Pua?", a: ["Er segnete ihre Häuser","Er gab ihnen Gold","Er machte sie zu Königinnen","Er gab ihnen Land in Ägypten"], ref: "2. Mose 1,20-21" },
    { f: "Wem halfen Schiphra und Pua bei der Geburt?", a: ["Den hebräischen Frauen","Den Frauen des Pharao","Den Midianiterinnen","Den Frauen der Philister"], ref: "2. Mose 1,15-16" },
    { f: "Wen sollten Schiphra und Pua nach dem Befehl des Königs leben lassen?", a: ["Die Töchter","Die Söhne","Die Erstgeborenen","Niemanden"], ref: "2. Mose 1,16" },
    { f: "Was geschah mit dem Volk, als Schiphra und Pua Gott mehr gehorchten?", a: ["Es vermehrte sich und wurde sehr stark","Es zog sofort aus Ägypten","Es wurde immer kleiner","Es baute eine Stadt für sich"], ref: "2. Mose 1,20" },
    { f: "Was befahl der Pharao danach seinem ganzen Volk?", a: ["Alle neugeborenen Söhne in den Nil zu werfen","Alle Hebräer freizulassen","Allen Hebräern Brot zu geben","Alle Häuser zu zählen"], ref: "2. Mose 1,22" }
  ],
  jochebed: [
    { f: "Wie lange verbarg Jochebed ihren Sohn Mose?", a: ["Drei Monate","Drei Tage","Ein Jahr","Sieben Wochen"], ref: "2. Mose 2,2" },
    { f: "Womit dichtete Jochebed das Kästchen ab?", a: ["Mit Asphalt und Pech","Mit Wachs","Mit Lehm und Stroh","Mit Leder"], ref: "2. Mose 2,3" },
    { f: "Wohin legte Jochebed das Kästchen mit dem Kind?", a: ["Ins Schilf am Ufer des Nils","In eine Höhle","Vor den Palast des Pharao","Unter eine Palme"], ref: "2. Mose 2,3" },
    { f: "Wer fand das Kind im Kästchen?", a: ["Die Tochter des Pharao","Eine Hirtin","Der Mundschenk","Eine Fischerin"], ref: "2. Mose 2,5-6" },
    { f: "Welche Aufgabe bekam Jochebed danach von der Tochter des Pharao?", a: ["Das Kind für Lohn zu stillen","Den Palast zu putzen","Kleider zu weben","Wasser zu holen"], ref: "2. Mose 2,9" },
    { f: "Wie hieß Jochebeds Mann?", a: ["Amram","Jethro","Aaron","Kaleb"], ref: "2. Mose 6,20" },
    { f: "Aus welchem Stamm kam Jochebed?", a: ["Levi","Juda","Benjamin","Ruben"], ref: "2. Mose 2,1" },
    { f: "Warum verbarg Jochebed ihren Sohn?", a: ["Sie sah, dass er schön war","Er war krank","Er schrie zu laut","Er sollte Priester werden"], ref: "2. Mose 2,2" },
    { f: "Woraus war das Kästchen, in das Jochebed ihr Kind legte?", a: ["Aus Schilfrohr","Aus Gold","Aus Stein","Aus Zedernholz"], ref: "2. Mose 2,3" },
    { f: "Wie hießen Jochebeds drei Kinder?", a: ["Aaron, Mose und Mirjam","Kain, Abel und Seth","Sem, Ham und Japhet","Ruben, Levi und Dina"], ref: "4. Mose 26,59" }
  ],
  pharaotochter: [
    { f: "Wozu ging die Tochter des Pharao an den Nil?", a: ["Um zu baden","Um zu fischen","Um Wasser zu schöpfen","Um ein Schiff zu nehmen"], ref: "2. Mose 2,5" },
    { f: "Wo sah sie das Kästchen?", a: ["Im Schilf","Auf einem Felsen","Unter einer Brücke","In einem Boot"], ref: "2. Mose 2,5" },
    { f: "Was tat das Kind, als sie das Kästchen öffnete?", a: ["Es weinte","Es schlief","Es lachte","Es aß"], ref: "2. Mose 2,6" },
    { f: "Was erkannte sie sofort?", a: ["Dass es ein hebräisches Kind war","Dass es ein Mädchen war","Dass es krank war","Dass es ihr Bruder war"], ref: "2. Mose 2,6" },
    { f: "Wen bezahlte sie, ohne es zu wissen, als Amme?", a: ["Die Mutter des Kindes","Eine Ägypterin","Zippora","Eine Hebamme"], ref: "2. Mose 2,8-9" },
    { f: "Warum nannte sie den Jungen Mose?", a: ["Weil sie ihn aus dem Wasser gezogen hatte","Weil er so klein war","Weil er im Haus geboren war","Weil ihr Vater so hieß"], ref: "2. Mose 2,10" },
    { f: "Wer holte das Kästchen für die Tochter des Pharao aus dem Schilf?", a: ["Ihre Magd","Ein Fischer","Ein Soldat","Ihr Bruder"], ref: "2. Mose 2,5" },
    { f: "Wer sprach die Tochter des Pharao wegen einer Amme an?", a: ["Die Schwester des Kindes","Die Mutter des Kindes","Eine Hebamme","Der Vater des Kindes"], ref: "2. Mose 2,7" },
    { f: "Was empfand die Tochter des Pharao, als sie das Kind sah?", a: ["Erbarmen","Zorn","Furcht","Langeweile"], ref: "2. Mose 2,6" },
    { f: "Was wurde Mose für die Tochter des Pharao?", a: ["Ihr Sohn","Ihr Diener","Ihr Lehrer","Ihr Hirte"], ref: "2. Mose 2,10" }
  ],
  mose: [
    { f: "Wohin floh Mose vor dem Pharao?", a: ["Nach Midian","Nach Babel","Nach Bethlehem","Nach Ninive"], ref: "2. Mose 2,15" },
    { f: "Was sollte Mose am brennenden Dornbusch ausziehen?", a: ["Seine Schuhe","Seinen Mantel","Seinen Gürtel","Seinen Ring"], ref: "2. Mose 3,5" },
    { f: "Was wurde aus dem Stab, den Mose auf die Erde warf?", a: ["Eine Schlange","Ein Baum","Ein Schwert","Ein Vogel"], ref: "2. Mose 4,3" },
    { f: "Auf welchem Berg gab Gott Mose die Tafeln des Zeugnisses?", a: ["Sinai","Karmel","Tabor","Zion"], ref: "2. Mose 31,18" },
    { f: "Wie lange war Mose auf dem Berg bei Gott?", a: ["40 Tage und 40 Nächte","3 Tage und 3 Nächte","7 Tage und 7 Nächte","12 Tage und 12 Nächte"], ref: "2. Mose 24,18" },
    { f: "Von welchem Berg aus sah Mose das verheißene Land?", a: ["Nebo","Sinai","Ararat","Morija"], ref: "5. Mose 34,1" },
    { f: "Was sagte Mose zu Gott über sein Reden?", a: ["Ich habe einen schwerfälligen Mund","Ich rede gern vor Königen","Ich kenne alle Sprachen","Ich rede nur im Traum"], ref: "2. Mose 4,10" },
    { f: "Was tat Mose am Meer, damit das Volk hindurchziehen konnte?", a: ["Er streckte seine Hand aus","Er baute eine Brücke","Er warf Steine hinein","Er rief nach Schiffen"], ref: "2. Mose 14,21" },
    { f: "Wie wird Mose in 4. Mose 12 beschrieben?", a: ["Als sehr demütig","Als sehr reich","Als sehr streng","Als sehr groß"], ref: "4. Mose 12,3" },
    { f: "Wie alt war Mose, als er starb?", a: ["120 Jahre","80 Jahre","100 Jahre","969 Jahre"], ref: "5. Mose 34,7" }
  ],
  zippora: [
    { f: "Wie hieß Zipporas Mann?", a: ["Mose","Aaron","Josua","Kaleb"], ref: "2. Mose 2,21" },
    { f: "Welches Amt hatte Zipporas Vater?", a: ["Priester in Midian","König von Moab","Richter in Israel","Heerführer in Ägypten"], ref: "2. Mose 2,16" },
    { f: "Wie viele Töchter hatte Zipporas Vater?", a: ["Sieben","Zwei","Vier","Zwölf"], ref: "2. Mose 2,16" },
    { f: "Wer half Zippora und ihren Schwestern am Brunnen gegen die Hirten?", a: ["Mose","Aaron","Der Pharao","Josua"], ref: "2. Mose 2,17" },
    { f: "Wie hieß Zipporas erster Sohn?", a: ["Gersom","Nadab","Eleasar","Isaak"], ref: "2. Mose 2,22" },
    { f: "Wie hieß Zipporas zweiter Sohn?", a: ["Elieser","Pinehas","Ithamar","Samuel"], ref: "2. Mose 18,3-4" },
    { f: "Was taten Zippora und ihre Schwestern am Brunnen?", a: ["Sie schöpften Wasser für die Schafe","Sie wuschen Kleider","Sie verkauften Krüge","Sie warteten auf den König"], ref: "2. Mose 2,16" },
    { f: "Für wen hielten Zippora und ihre Schwestern Mose zuerst?", a: ["Für einen Ägypter","Für einen Engel","Für einen König","Für einen Philister"], ref: "2. Mose 2,19" },
    { f: "Worauf reiste Zippora mit ihren Söhnen nach Ägypten?", a: ["Auf einem Esel","Auf einem Wagen","Auf einem Schiff","Auf einem Kamel"], ref: "2. Mose 4,20" },
    { f: "Was sagte Mose, als Zipporas erster Sohn seinen Namen bekam?", a: ["Ich bin ein Fremdling geworden in einem fremden Land","Ich bin wieder zu Hause","Ich habe einen König gezeugt","Ich will nie mehr fortgehen"], ref: "2. Mose 2,22" }
  ],
  aaron: [
    { f: "Wie war Aaron mit Mose verwandt?", a: ["Er war sein Bruder","Er war sein Vater","Er war sein Sohn","Er war sein Schwiegervater"], ref: "2. Mose 4,14" },
    { f: "Welche Aufgabe bekam Aaron, weil Mose nicht gut reden konnte?", a: ["Für Mose zum Volk zu reden","Das Zelt zu tragen","Die Schafe zu hüten","Den Weg zu zeigen"], ref: "2. Mose 4,16" },
    { f: "Welches Tier machte Aaron aus dem Gold des Volkes?", a: ["Ein Kalb","Einen Löwen","Einen Adler","Ein Lamm"], ref: "2. Mose 32,4" },
    { f: "Wer stützte zusammen mit Aaron die Hände von Mose?", a: ["Hur","Josua","Kaleb","Jethro"], ref: "2. Mose 17,12" },
    { f: "Was geschah mit Aarons Stab über Nacht?", a: ["Er grünte und trug Mandeln","Er zerbrach","Er wurde zu Gold","Er verbrannte"], ref: "4. Mose 17,23" },
    { f: "Auf welchem Berg starb Aaron?", a: ["Hor","Nebo","Sinai","Karmel"], ref: "4. Mose 20,27-28" },
    { f: "Wie alt war Aaron, als er mit Mose zum Pharao redete?", a: ["83 Jahre","40 Jahre","120 Jahre","65 Jahre"], ref: "2. Mose 7,7" },
    { f: "Was wurde aus Aarons Stab vor dem Pharao?", a: ["Eine Schlange","Ein Feuer","Ein Baum","Ein Schwert"], ref: "2. Mose 7,10" },
    { f: "Was tat Aarons Stab mit den Stäben der ägyptischen Zauberer?", a: ["Er verschlang sie","Er zerbrach sie","Er verbrannte sie","Er versteckte sie"], ref: "2. Mose 7,12" },
    { f: "Was stand auf dem goldenen Stirnblatt, das Aaron trug?", a: ["Heilig dem HERRN","Hirte des Volkes","Sohn Levis","Diener Moses"], ref: "2. Mose 28,36-38" }
  ],
  mirjam: [
    { f: "Wessen Schwester war Mirjam?", a: ["Aarons","Josuas","Kalebs","Jethros"], ref: "2. Mose 15,20" },
    { f: "Welches Instrument nahm Mirjam in die Hand?", a: ["Das Tamburin","Die Harfe","Die Posaune","Die Flöte"], ref: "2. Mose 15,20" },
    { f: "Was hatte Gott nach Mirjams Lied ins Meer gestürzt?", a: ["Ross und Reiter","Gold und Silber","Berge und Hügel","Schiffe und Segel"], ref: "2. Mose 15,21" },
    { f: "Gegen wen redete Mirjam zusammen mit Aaron?", a: ["Gegen Mose","Gegen Josua","Gegen den Pharao","Gegen Jethro"], ref: "4. Mose 12,1" },
    { f: "Welche Krankheit bekam Mirjam wegen ihrer Worte gegen Mose?", a: ["Aussatz","Blindheit","Fieber","Lähmung"], ref: "4. Mose 12,10" },
    { f: "Wie lange war Mirjam außerhalb des Lagers ausgeschlossen?", a: ["Sieben Tage","Drei Tage","Vierzig Tage","Ein Jahr"], ref: "4. Mose 12,15" },
    { f: "Was war Mirjam nach 2. Mose 15?", a: ["Prophetin","Königin","Richterin","Hebamme"], ref: "2. Mose 15,20" },
    { f: "Wer zog hinter Mirjam her, als sie sang?", a: ["Alle Frauen","Alle Priester","Alle Kinder","Alle Hirten"], ref: "2. Mose 15,20" },
    { f: "Wer betete für Mirjam, als sie krank wurde?", a: ["Mose","Josua","Kaleb","Bileam"], ref: "4. Mose 12,13" },
    { f: "Wo starb Mirjam?", a: ["In Kadesch","In Jericho","In Ägypten","Auf dem Berg Nebo"], ref: "4. Mose 20,1" }
  ],
  pharaoa: [
    { f: "Was antwortete der Pharao, als Mose im Namen Gottes kam?", a: ["Wer ist der HERR, dass ich auf ihn hören sollte?","Nehmt, was ihr braucht","Ich ziehe mit euch","Kommt in einem Jahr wieder"], ref: "2. Mose 5,2" },
    { f: "Was bekamen die Israeliten nicht mehr für die Ziegel?", a: ["Stroh","Wasser","Lehm","Feuer"], ref: "2. Mose 5,7" },
    { f: "Was wurde bei der ersten Plage zu Blut?", a: ["Das Wasser im Nil","Der Sand","Der Regen","Das Öl"], ref: "2. Mose 7,20" },
    { f: "Bei welcher Plage starb auch sein ältester Sohn?", a: ["Bei der letzten","Bei den Fröschen","Bei der Finsternis","Beim Hagel"], ref: "2. Mose 12,29" },
    { f: "Womit jagte er dem Volk nach?", a: ["Mit 600 auserlesenen Streitwagen","Mit Schiffen","Mit Elefanten","Zu Fuß"], ref: "2. Mose 14,7" },
    { f: "Was geschah mit seinem Heer im Meer?", a: ["Das Wasser bedeckte es","Es kam trocken hindurch","Es fuhr mit Schiffen weiter","Es kehrte rechtzeitig um"], ref: "2. Mose 14,28" },
    { f: "Welche Städte mussten die Israeliten für den Pharao bauen?", a: ["Pitom und Ramses","Sodom und Gomorra","Babel und Ninive","Tyrus und Sidon"], ref: "2. Mose 1,11" },
    { f: "Welche Tiere kamen bei der zweiten Plage über Ägypten?", a: ["Frösche","Löwen","Schlangen","Wölfe"], ref: "2. Mose 8,1-2" },
    { f: "Wie lange war es bei der neunten Plage finster?", a: ["Drei Tage","Sieben Wochen","Eine Stunde","Vierzig Tage"], ref: "2. Mose 10,22" },
    { f: "Wann rief der Pharao Mose und Aaron und ließ das Volk ziehen?", a: ["In der Nacht","Am Mittag","Am Sabbat","Nach einem Jahr"], ref: "2. Mose 12,31" }
  ],
  jethro: [
    { f: "Wie war Jethro mit Mose verwandt?", a: ["Er war sein Schwiegervater","Er war sein Bruder","Er war sein Vater","Er war sein Neffe"], ref: "2. Mose 18,1" },
    { f: "Welche Tätigkeit übte Mose für Jethro aus?", a: ["Er hütete seine Schafe","Er baute sein Haus","Er pflügte sein Feld","Er schrieb seine Briefe"], ref: "2. Mose 3,1" },
    { f: "Wen brachte Jethro zu Mose in die Wüste mit?", a: ["Seine Frau und seine zwei Söhne","Aaron und Mirjam","Zwölf Kundschafter","Den König von Midian"], ref: "2. Mose 18,5-6" },
    { f: "Was sah Jethro, das Mose vom Morgen bis zum Abend tat?", a: ["Er richtete das Volk","Er baute einen Altar","Er sammelte Manna","Er schrieb das Gesetz"], ref: "2. Mose 18,13-14" },
    { f: "Was sollte Mose nach Jethros Rat tun?", a: ["Tüchtige Männer als Oberste einsetzen","Nach Ägypten zurückkehren","Einen König wählen","Eine Stadt bauen"], ref: "2. Mose 18,21" },
    { f: "Was tat Mose mit Jethros Rat?", a: ["Er hörte auf ihn","Er lehnte ihn ab","Er fragte den Pharao","Er vergaß ihn"], ref: "2. Mose 18,24" },
    { f: "Mit welchem anderen Namen wird Jethro in 2. Mose 2 genannt?", a: ["Reguel","Laban","Eliab","Bethuel"], ref: "2. Mose 2,18" },
    { f: "Was sagte Jethro, als Mose nach Ägypten zurückkehren wollte?", a: ["Geh hin in Frieden!","Bleib bei mir!","Nimm meine Schafe mit!","Du kommst nie zurück!"], ref: "2. Mose 4,18" },
    { f: "Was erkannte Jethro über den HERRN?", a: ["Dass er größer ist als alle Götter","Dass er nur in Midian wohnt","Dass er weit weg ist","Dass er niemanden hört"], ref: "2. Mose 18,11" },
    { f: "Was sagte Jethro zu Moses Art, allein zu richten?", a: ["Es ist nicht gut, was du tust","So sollst du weitermachen","Du bist zu langsam","Lass Aaron alles tun"], ref: "2. Mose 18,17" }
  ],
  bezaleel: [
    { f: "Aus welchem Stamm kam Bezaleel?", a: ["Juda","Levi","Dan","Benjamin"], ref: "2. Mose 31,2" },
    { f: "Womit hatte Gott Bezaleel für seine Arbeit erfüllt?", a: ["Mit dem Geist Gottes","Mit Mut zum Kampf","Mit Reichtum","Mit großer Körperkraft"], ref: "2. Mose 31,3" },
    { f: "Wer wurde Bezaleel als Helfer zur Seite gestellt?", a: ["Oholiab","Josua","Hur","Nadab"], ref: "2. Mose 31,6" },
    { f: "Aus welchem Holz machte Bezaleel die Bundeslade?", a: ["Akazienholz","Zedernholz","Ölbaumholz","Eichenholz"], ref: "2. Mose 37,1" },
    { f: "Womit überzog Bezaleel die Bundeslade innen und außen?", a: ["Mit reinem Gold","Mit Silber","Mit Erz","Mit Pech"], ref: "2. Mose 37,2" },
    { f: "Welche Figuren machte Bezaleel für die Enden des Sühnedeckels?", a: ["Zwei Cherubim","Zwei Löwen","Zwei Stiere","Zwei Tauben"], ref: "2. Mose 37,7" },
    { f: "Wessen Enkel war Bezaleel?", a: ["Der Enkel Hurs","Der Enkel Aarons","Der Enkel Moses","Der Enkel Kalebs"], ref: "2. Mose 31,2" },
    { f: "Womit konnte Bezaleel arbeiten?", a: ["Mit Gold, Silber und Erz","Nur mit Lehm","Nur mit Wolle","Nur mit Glas"], ref: "2. Mose 31,4" },
    { f: "Woraus machte Bezaleel den Leuchter?", a: ["Aus reinem Gold","Aus Silber","Aus Akazienholz","Aus Erz"], ref: "2. Mose 37,17" },
    { f: "Was konnte Bezaleel außer seinem Handwerk noch, weil Gott es ihm gab?", a: ["Andere unterweisen","Träume deuten","Kranke heilen","Kriege führen"], ref: "2. Mose 35,34" }
  ],
  nadababihu: [
    { f: "Wer war der Vater von Nadab und Abihu?", a: ["Aaron","Mose","Korah","Kaleb"], ref: "3. Mose 10,1" },
    { f: "Mit wem durften sie auf den Berg Sinai steigen?", a: ["Mit Mose und siebzig Ältesten","Nur mit Josua","Mit Jethro","Mit Bileam"], ref: "2. Mose 24,9" },
    { f: "Was brachten sie vor den HERRN, ohne dass er es geboten hatte?", a: ["Fremdes Feuer","Ein lahmes Tier","Altes Brot","Bittere Kräuter"], ref: "3. Mose 10,1" },
    { f: "Was nahmen sie dafür in die Hand?", a: ["Ihre Räucherpfannen","Ihre Schwerter","Ihre Hörner","Ihre Krüge"], ref: "3. Mose 10,1" },
    { f: "Was ging daraufhin vom HERRN aus?", a: ["Feuer","Ein Sturm","Hagel","Ein Erdbeben"], ref: "3. Mose 10,2" },
    { f: "Wie verhielt sich Aaron, als Mose ihm Gottes Wort sagte?", a: ["Er schwieg still","Er lief davon","Er wurde wütend","Er sang"], ref: "3. Mose 10,3" },
    { f: "Wer war die Mutter von Nadab und Abihu?", a: ["Elischeba","Mirjam","Zippora","Jochebed"], ref: "2. Mose 6,23" },
    { f: "Wie hießen ihre zwei jüngeren Brüder?", a: ["Eleasar und Itamar","Gersom und Elieser","Hophni und Pinehas","Josua und Kaleb"], ref: "2. Mose 6,23" },
    { f: "In welcher Wüste starben Nadab und Abihu?", a: ["In der Wüste Sinai","In der Wüste Juda","In der Wüste Paran","In der Wüste Beerscheba"], ref: "4. Mose 3,4" },
    { f: "Zu welchem Dienst waren Nadab und Abihu geweiht worden?", a: ["Zum Priesterdienst","Zum Wachdienst","Zum Kriegsdienst","Zum Dienst als Schreiber"], ref: "2. Mose 28,1" }
  ],
  kaleb: [
    { f: "Welche Aufgabe gab Mose Kaleb und elf anderen Männern?", a: ["Das Land Kanaan auszukundschaften","Den Nil zu überqueren","Einen Tempel zu bauen","Den Pharao zu warnen"], ref: "4. Mose 13,17" },
    { f: "Aus welchem Stamm kam Kaleb?", a: ["Juda","Ephraim","Levi","Ruben"], ref: "4. Mose 13,6" },
    { f: "Was trugen die Kundschafter an einer Stange zurück?", a: ["Eine Weintraube","Einen Löwen","Ein goldenes Bild","Einen Krug Honig"], ref: "4. Mose 13,23" },
    { f: "Was sagte Kaleb über das Land, während andere Angst hatten?", a: ["Wir können es gewiss überwältigen","Wir kehren nach Ägypten um","Wir bleiben in der Wüste","Wir brauchen mehr Waffen"], ref: "4. Mose 13,30" },
    { f: "Wer hielt wie Kaleb an Gottes Zusage fest?", a: ["Josua","Korah","Aaron","Datan"], ref: "4. Mose 14,6-8" },
    { f: "Welche Stadt bekam Kaleb als Erbteil?", a: ["Hebron","Jericho","Sichem","Bethel"], ref: "Josua 14,13" },
    { f: "Wie hieß Kalebs Vater?", a: ["Jephunne","Nun","Hur","Korah"], ref: "4. Mose 13,6" },
    { f: "Was hatte Kaleb nach Gottes Worten?", a: ["Einen anderen Geist","Ein großes Heer","Ein schnelles Pferd","Eine laute Stimme"], ref: "4. Mose 14,24" },
    { f: "Wie alt war Kaleb, als er von Josua sein Erbteil erbat?", a: ["85 Jahre","40 Jahre","60 Jahre","110 Jahre"], ref: "Josua 14,10" },
    { f: "Wem versprach Kaleb seine Tochter Achsa?", a: ["Dem Eroberer von Kirjat-Sepher","Dem ältesten Priester","Dem König von Hebron","Dem Sohn Josuas"], ref: "Josua 15,16" }
  ],
  korah: [
    { f: "Aus welchem Stamm kam Korah?", a: ["Aus dem Stamm Levi","Aus dem Stamm Juda","Aus dem Stamm Dan","Aus dem Stamm Benjamin"], ref: "4. Mose 16,1" },
    { f: "Gegen wen erhob sich Korah?", a: ["Gegen Mose und Aaron","Gegen den Pharao","Gegen Josua und Kaleb","Gegen Balak"], ref: "4. Mose 16,3" },
    { f: "Wie viele Fürsten der Gemeinde machten mit?", a: ["250","12","70","600"], ref: "4. Mose 16,2" },
    { f: "Was sollten Korah und seine Leute vor den HERRN bringen?", a: ["Räucherpfannen","Schwerter","Schafe","Steintafeln"], ref: "4. Mose 16,6-7" },
    { f: "Was geschah mit Korahs Leuten und ihren Zelten?", a: ["Die Erde verschlang sie","Ein Sturm wehte sie fort","Ein Fluss überflutete sie","Sie zogen nach Ägypten"], ref: "4. Mose 16,31-33" },
    { f: "Was schrieben die Söhne Korahs später?", a: ["Psalmen","Briefe","Gesetze","Landkarten"], ref: "Psalm 42,1" },
    { f: "Wie hieß Korahs Vater?", a: ["Jizhar","Nun","Amram","Jephunne"], ref: "4. Mose 16,1" },
    { f: "Welche zwei Brüder lehnten sich mit Korah auf?", a: ["Datan und Abiram","Nadab und Abihu","Eldad und Medad","Hophni und Pinehas"], ref: "4. Mose 16,1" },
    { f: "Was tat Mose, als er Korahs Vorwürfe hörte?", a: ["Er fiel auf sein Angesicht","Er zog sein Schwert","Er verließ das Lager","Er lachte"], ref: "4. Mose 16,4" },
    { f: "Wer starb nicht, als Korah umkam?", a: ["Die Söhne Korahs","Datan","Abiram","Die 250 Männer"], ref: "4. Mose 26,11" }
  ],
  eleasar: [
    { f: "Wer war Eleasars Vater?", a: ["Aaron","Mose","Levi","Josua"], ref: "2. Mose 6,23" },
    { f: "Auf welchem Berg zog Mose Eleasar die Priesterkleider Aarons an?", a: ["Auf dem Berg Hor","Auf dem Berg Sinai","Auf dem Berg Karmel","Auf dem Berg Tabor"], ref: "4. Mose 20,25-28" },
    { f: "Wer sollte vor Eleasar treten, damit er den HERRN für ihn befragt?", a: ["Josua","Kaleb","Bileam","Korah"], ref: "4. Mose 27,21" },
    { f: "Was machte er aus den Räucherpfannen von Korahs Leuten?", a: ["Einen Überzug für den Altar","Schwerter","Neue Krüge","Ein Dach"], ref: "4. Mose 17,3-4" },
    { f: "Was teilte er mit Josua unter die Stämme aus?", a: ["Das Land Kanaan","Das Gold Ägyptens","Die Wagen des Pharao","Das Manna"], ref: "Josua 14,1" },
    { f: "Wie hieß sein Sohn, der auch Priester war?", a: ["Pinehas","Nadab","Eli","Samuel"], ref: "Josua 24,33" },
    { f: "Welchen Dienst übernahm Eleasar von seinem Vater?", a: ["Den Priesterdienst","Den Dienst als Feldherr","Den Dienst als Schreiber","Den Dienst als König"], ref: "5. Mose 10,6" },
    { f: "Wozu gehörte Eleasars Aufsicht in der Wüste?", a: ["Zum Heiligtum und seinen Geräten","Zu den Viehherden","Zu den Brunnen","Zu den Kriegern"], ref: "4. Mose 3,32" },
    { f: "Vor wen stellte Mose Josua, als er ihm die Hände auflegte?", a: ["Vor Eleasar und die ganze Gemeinde","Vor den Pharao","Vor Balak","Vor Jethro allein"], ref: "4. Mose 27,22-23" },
    { f: "Wo wurde Eleasar begraben?", a: ["In Gibea im Bergland Ephraim","Auf dem Berg Hor","In Hebron","Auf dem Berg Nebo"], ref: "Josua 24,33" }
  ],
  bileam: [
    { f: "Welcher König ließ Bileam rufen, um Israel zu verfluchen?", a: ["Balak","Og","Sihon","Nebukadnezar"], ref: "4. Mose 22,4-6" },
    { f: "Über welches Volk herrschte dieser König, der Bileam rief?", a: ["Moab","Ägypten","Edom","Assyrien"], ref: "4. Mose 22,4" },
    { f: "Wie oft schlug Bileam seine Eselin?", a: ["Dreimal","Einmal","Siebenmal","Zwölfmal"], ref: "4. Mose 22,28" },
    { f: "Was tat Bileams Eselin, als der HERR ihr den Mund öffnete?", a: ["Sie redete mit Bileam","Sie brüllte wie ein Löwe","Sie sang ein Lied","Sie schrie die ganze Nacht"], ref: "4. Mose 22,28" },
    { f: "Was hatte der Engel des HERRN in der Hand, der Bileam im Weg stand?", a: ["Ein gezücktes Schwert","Eine Posaune","Einen Stab","Eine Fackel"], ref: "4. Mose 22,31" },
    { f: "Was tat Bileam mit Israel, statt es zu verfluchen?", a: ["Er segnete es","Er griff es an","Er floh vor ihm","Er beschenkte es mit Gold"], ref: "4. Mose 24,10" },
    { f: "Wie hieß Bileams Vater?", a: ["Beor","Zippor","Nun","Boas"], ref: "4. Mose 22,5" },
    { f: "Wohin drückte die Eselin Bileams Fuß?", a: ["An die Wand","In den Bach","Unter einen Stein","In den Sand"], ref: "4. Mose 22,25" },
    { f: "Was geht nach Bileams Worten aus Jakob auf?", a: ["Ein Stern","Ein Feuer","Ein Sturm","Ein Baum"], ref: "4. Mose 24,17" },
    { f: "Was konnte Bileam nach eigenen Worten nur reden?", a: ["Was Gott ihm in den Mund legt","Was Balak ihm bezahlt","Was das Volk hören will","Was die Sterne sagen"], ref: "4. Mose 22,38" }
  ],
  balak: [
    { f: "Von welchem Volk war Balak König?", a: ["Von Moab","Von Edom","Von Ägypten","Von Assyrien"], ref: "4. Mose 22,4" },
    { f: "Warum hatte Balak Angst vor Israel?", a: ["Weil das Volk so zahlreich war","Weil Mose sein Bruder war","Weil es Pferde stahl","Weil es Schiffe baute"], ref: "4. Mose 22,3" },
    { f: "Wen ließ er holen, um Israel zu verfluchen?", a: ["Bileam","Korah","Jethro","Pinehas"], ref: "4. Mose 22,5-6" },
    { f: "Was baute Bileam auf den Höhen von Balak?", a: ["Sieben Altäre","Einen Turm","Ein Zelt","Eine Mauer"], ref: "4. Mose 23,1" },
    { f: "Was geschah statt des Fluches?", a: ["Bileam segnete Israel","Bileam schwieg","Bileam floh sofort","Bileam zog in den Krieg"], ref: "4. Mose 23,11" },
    { f: "Was tat Balak am Ende voller Zorn?", a: ["Er schlug die Hände zusammen","Er zerbrach sein Schwert","Er verbrannte sein Haus","Er warf Steine"], ref: "4. Mose 24,10" },
    { f: "Wie hieß Balaks Vater?", a: ["Zippor","Beor","Lot","Eglon"], ref: "4. Mose 22,2" },
    { f: "Was versprach Balak Bileam, wenn er kommt?", a: ["Große Ehre","Ein Königreich","Seine Tochter","Einen neuen Tempel"], ref: "4. Mose 22,17" },
    { f: "Was wurde auf jedem der sieben Altäre geopfert?", a: ["Ein Jungstier und ein Widder","Zwei Tauben","Ein Lamm und ein Bock","Mehl und Öl"], ref: "4. Mose 23,1-2" },
    { f: "Was sagte Bileam zu Balak über Gott?", a: ["Gott ist nicht ein Mensch, dass er lüge","Gott ist weit weg von Moab","Gott hört nur auf Könige","Gott ändert jeden Tag seinen Sinn"], ref: "4. Mose 23,18-19" }
  ],
  pinehas: [
    { f: "Wessen Enkel war Pinehas?", a: ["Aarons","Moses","Kalebs","Jethros"], ref: "4. Mose 25,11" },
    { f: "Was nahm Pinehas in die Hand, als Israel sich an Götzen hängte?", a: ["Einen Speer","Eine Fackel","Ein Horn","Einen Stab"], ref: "4. Mose 25,7" },
    { f: "Was hörte daraufhin auf?", a: ["Die Plage","Der Regen","Der Hunger","Der Sturm"], ref: "4. Mose 25,8" },
    { f: "Was gab Gott dem Pinehas?", a: ["Seinen Bund des Friedens","Ein Königreich","Ein langes Schwert","Eine goldene Krone"], ref: "4. Mose 25,12" },
    { f: "Was sollten er und seine Nachkommen immer haben?", a: ["Das Priestertum","Das Königtum","Das meiste Land","Die Schiffe"], ref: "4. Mose 25,13" },
    { f: "Wohin zog Pinehas wegen eines großen Altars am Jordan?", a: ["Ins Land Gilead","Nach Ägypten","Nach Jerusalem","Nach Babel"], ref: "Josua 22,13" },
    { f: "Wie hieß Pinehas' Vater?", a: ["Eleasar","Eli","Itamar","Josua"], ref: "4. Mose 25,7" },
    { f: "Was wurde Pinehas nach Psalm 106 angerechnet?", a: ["Gerechtigkeit","Reichtum","Weisheit","Schuld"], ref: "Psalm 106,30-31" },
    { f: "Was trug Pinehas in den Kampf gegen Midian?", a: ["Die heiligen Geräte und Lärmtrompeten","Die Tafeln des Gesetzes","Das goldene Kalb","Die Krone des Königs"], ref: "4. Mose 31,6" },
    { f: "Mit wie vielen Fürsten zog Pinehas zu den Stämmen jenseits des Jordan?", a: ["Mit zehn","Mit drei","Mit siebzig","Mit vierzig"], ref: "Josua 22,13-14" }
  ],
  zelophchad: [
    { f: "Wie viele Töchter hatte Zelophchad?", a: ["Fünf","Zwei","Drei","Sieben"], ref: "4. Mose 27,1" },
    { f: "Warum baten sie um ein Erbteil?", a: ["Weil ihr Vater keinen Sohn hatte","Weil sie Königinnen waren","Weil sie fortziehen wollten","Weil ihr Bruder krank war"], ref: "4. Mose 27,3-4" },
    { f: "Vor wen traten sie am Eingang der Stiftshütte?", a: ["Vor Mose und Eleasar","Vor den Pharao","Vor Balak","Vor Debora"], ref: "4. Mose 27,2" },
    { f: "Was tat Mose mit ihrer Bitte?", a: ["Er brachte sie vor den HERRN","Er lehnte sie sofort ab","Er lachte darüber","Er vergaß sie"], ref: "4. Mose 27,5" },
    { f: "Was antwortete Gott über die Töchter?", a: ["Sie haben recht geredet","Sie sollen schweigen","Sie sollen warten","Sie haben gelogen"], ref: "4. Mose 27,7" },
    { f: "Wo sollten sie später heiraten?", a: ["Im Stamm ihres Vaters","In Ägypten","Nur in Moab","Gar nicht"], ref: "4. Mose 36,6" },
    { f: "Aus welchem Stamm kam Zelophchads Familie?", a: ["Manasse","Juda","Levi","Benjamin"], ref: "4. Mose 27,1" },
    { f: "Welche der Schwestern gehörte zu den fünf Töchtern Zelophchads?", a: ["Tirza","Lea","Rahel","Dina"], ref: "4. Mose 27,1" },
    { f: "Wo war Zelophchad gestorben?", a: ["In der Wüste","In Ägypten","In Kanaan","Im Schilfmeer"], ref: "4. Mose 27,3" },
    { f: "Wer bekommt nach dem neuen Recht das Erbe, wenn ein Mann keinen Sohn hat?", a: ["Seine Tochter","Der König","Der älteste Nachbar","Der Priester"], ref: "4. Mose 27,8" }
  ],
  josua: [
    { f: "Wessen Diener war Josua?", a: ["Der Diener Moses","Der Diener Aarons","Der Diener des Pharao","Der Diener Elis"], ref: "Josua 1,1" },
    { f: "Welchen Fluss überquerte das Volk unter Josua trockenen Fußes?", a: ["Den Jordan","Den Nil","Den Euphrat","Den Kison"], ref: "Josua 3,17" },
    { f: "Wie viele Steine ließ Josua aus dem Fluss mitnehmen?", a: ["Zwölf","Fünf","Sieben","Vierzig"], ref: "Josua 4,2-3" },
    { f: "Welche Stadt umzog das Volk unter Josua sieben Tage lang?", a: ["Jericho","Ai","Gibeon","Jerusalem"], ref: "Josua 6,2-4" },
    { f: "Was stand still, als Josua in Gibeon zum HERRN redete?", a: ["Die Sonne","Der Fluss","Der Wind","Das Meer"], ref: "Josua 10,12-13" },
    { f: "Was sagte Josua über sich und sein Haus?", a: ["Wir wollen dem HERRN dienen","Wir wollen weiterziehen","Wir wollen Könige sein","Wir wollen ausruhen"], ref: "Josua 24,15" },
    { f: "Wie hieß Josuas Vater?", a: ["Nun","Kaleb","Karmi","Kenas"], ref: "Josua 1,1" },
    { f: "Wie hieß Josua, bevor Mose ihn umbenannte?", a: ["Hosea","Eleasar","Elisama","Pinehas"], ref: "4. Mose 13,16" },
    { f: "Worüber sollte Josua Tag und Nacht nachsinnen?", a: ["Über das Buch des Gesetzes","Über die Karte des Landes","Über die Zahl der Feinde","Über die Träume Josephs"], ref: "Josua 1,8" },
    { f: "Wie alt wurde Josua?", a: ["110 Jahre","120 Jahre","80 Jahre","175 Jahre"], ref: "Josua 24,29" }
  ],
  rahab: [
    { f: "In welcher Stadt wohnte Rahab?", a: ["Jericho","Ai","Hebron","Gaza"], ref: "Josua 2,1" },
    { f: "Wo versteckte Rahab die Kundschafter?", a: ["Unter Flachsstängeln auf dem Dach","Im Keller","In einem Brunnen","In einem Kornsack"], ref: "Josua 2,6" },
    { f: "Womit ließ Rahab die Kundschafter hinunter?", a: ["Mit einem Seil durchs Fenster","Mit einer Leiter am Tor","Mit einem Korb am Turm","Mit einem Teppich vom Dach"], ref: "Josua 2,15" },
    { f: "Was sollte Rahab als Zeichen ins Fenster binden?", a: ["Eine Schnur aus rotem Faden","Ein weißes Tuch","Einen Ölzweig","Eine Lampe"], ref: "Josua 2,18" },
    { f: "Wer wurde mit Rahab gerettet?", a: ["Ihr Vater und ihre ganze Familie","Der König der Stadt","Niemand außer ihr","Die Wächter am Tor"], ref: "Josua 6,23" },
    { f: "Wie hieß Rahabs Sohn laut Matthäus?", a: ["Boas","Obed","David","Salma"], ref: "Matthäus 1,5" },
    { f: "Wie viele Kundschafter kamen zu Rahab?", a: ["Zwei","Zwölf","Drei","Sieben"], ref: "Josua 2,1" },
    { f: "Wohin sollten die Kundschafter nach Rahabs Rat fliehen?", a: ["Auf das Gebirge","An das Meer","In die Wüste Sin","Nach Ägypten"], ref: "Josua 2,16" },
    { f: "Wie lange sollten sich die Kundschafter verbergen?", a: ["Drei Tage","Eine Nacht","Sieben Tage","Einen Monat"], ref: "Josua 2,16" },
    { f: "Welches Gewässer hatte Gott ausgetrocknet, wovon Rahab gehört hatte?", a: ["Das Schilfmeer","Den See Genezareth","Den Nil","Den Bach Kison"], ref: "Josua 2,10" }
  ],
  achan: [
    { f: "Nach der Eroberung welcher Stadt nahm Achan etwas an sich?", a: ["Jericho","Jerusalem","Hebron","Ninive"], ref: "Josua 7,1" },
    { f: "Was hatte Achan unter anderem genommen?", a: ["Einen schönen Mantel, Silber und Gold","Drei Pferde","Eine Harfe","Einen Sack Getreide"], ref: "Josua 7,21" },
    { f: "Wo hatte er es versteckt?", a: ["In der Erde unter seinem Zelt","In einem Brunnen","Auf einem Baum","In einer Höhle"], ref: "Josua 7,21" },
    { f: "Vor welcher Stadt wurde Israel deshalb geschlagen?", a: ["Vor Ai","Vor Gibeon","Vor Sichem","Vor Bethlehem"], ref: "Josua 7,4-5" },
    { f: "Aus welchem Stamm kam Achan?", a: ["Aus Juda","Aus Levi","Aus Dan","Aus Naphtali"], ref: "Josua 7,18" },
    { f: "Was sagte Achan, als Josua ihn fragte?", a: ["Ich habe mich versündigt","Ich weiß von nichts","Es war mein Bruder","Es gehörte mir"], ref: "Josua 7,20" },
    { f: "Wie hieß Achans Vater?", a: ["Karmi","Nun","Kenas","Gera"], ref: "Josua 7,1" },
    { f: "Wie viele Schekel Silber nahm Achan?", a: ["200","30","1000","70"], ref: "Josua 7,21" },
    { f: "Wie viele Männer Israels fielen vor Ai?", a: ["36","300","3000","12"], ref: "Josua 7,5" },
    { f: "Wie heißt das Tal, in dem Achans Geschichte endete?", a: ["Achor","Hinnom","Ajalon","Josaphat"], ref: "Josua 7,26" }
  ],
  gibeoniter: [
    { f: "Womit täuschten die Gibeoniter Josua?", a: ["Mit alten Kleidern und verschimmeltem Brot","Mit falschen Bärten","Mit einem großen Pferd","Mit leeren Krügen"], ref: "Josua 9,4-5" },
    { f: "Was behaupteten sie über ihr Land?", a: ["Es sei sehr weit entfernt","Es sei unter Wasser","Es gehöre Ägypten","Es habe keinen König"], ref: "Josua 9,6" },
    { f: "Was vergaßen die Männer Israels zu tun?", a: ["Den HERRN zu befragen","Ihnen Wasser zu geben","Einen Vertrag zu schreiben","Die Tore zu schließen"], ref: "Josua 9,14" },
    { f: "Nach wie vielen Tagen merkte Israel, dass sie Nachbarn waren?", a: ["Nach drei Tagen","Nach vierzig Tagen","Nach einem Jahr","Nach sieben Wochen"], ref: "Josua 9,16" },
    { f: "Warum ließ Josua sie trotzdem leben?", a: ["Weil es ihnen beim HERRN geschworen war","Weil sie Gold hatten","Weil sie Verwandte waren","Weil sie stärker waren"], ref: "Josua 9,19" },
    { f: "Welche Arbeit bekamen sie?", a: ["Holz hauen und Wasser schöpfen","Mauern bauen","Schafe scheren","Schiffe steuern"], ref: "Josua 9,27" },
    { f: "In welches Lager kamen die Gibeoniter zu Josua?", a: ["Nach Gilgal","Nach Silo","Nach Sichem","Nach Hebron"], ref: "Josua 9,6" },
    { f: "Was brachten sie neben alten Säcken auf ihren Eseln mit?", a: ["Geflickte Weinschläuche","Neue Zelte","Goldene Schalen","Frische Datteln"], ref: "Josua 9,4" },
    { f: "Wie viele Könige zogen später gegen Gibeon?", a: ["Fünf","Zwei","Zwölf","Einunddreißig"], ref: "Josua 10,5" },
    { f: "Was fiel vom Himmel auf die Feinde der Gibeoniter?", a: ["Große Hagelsteine","Heuschrecken","Schnee","Asche"], ref: "Josua 10,11" }
  ],
  othniel: [
    { f: "Mit wem war Otniel verwandt?", a: ["Mit Kaleb","Mit Gideon","Mit Simson","Mit Samuel"], ref: "Richter 3,9" },
    { f: "Welche Stadt eroberte Otniel?", a: ["Kirjat-Sepher","Jericho","Jerusalem","Gaza"], ref: "Richter 1,12-13" },
    { f: "Wen bekam er dafür zur Frau?", a: ["Achsa","Debora","Ruth","Michal"], ref: "Richter 1,13" },
    { f: "Was erbat Achsa von ihrem Vater zu ihrem Land dazu?", a: ["Wasserquellen","Pferde","Goldschmuck","Ein Haus"], ref: "Richter 1,15" },
    { f: "Was kam über Otniel, als er Israel richtete?", a: ["Der Geist des HERRN","Große Furcht","Eine schwere Krankheit","Ein tiefer Schlaf"], ref: "Richter 3,10" },
    { f: "Wie lange hatte das Land danach Ruhe?", a: ["Vierzig Jahre","Drei Jahre","Sieben Tage","Hundert Jahre"], ref: "Richter 3,11" },
    { f: "Wie hieß Otniels Vater?", a: ["Kenas","Nun","Gera","Joas"], ref: "Richter 1,13" },
    { f: "Aus welcher Not rettete Otniel Israel?", a: ["Aus der Hand des Königs von Mesopotamien","Aus der Hand des Pharao","Aus einer Hungersnot","Aus der Hand des Königs Eglon"], ref: "Richter 3,8-10" },
    { f: "Wie lange hatte Israel dem fremden König gedient, bevor Otniel kam?", a: ["Acht Jahre","Vierzig Jahre","Zwanzig Jahre","Ein Jahr"], ref: "Richter 3,8" },
    { f: "Von welchem Tier stieg Otniels Frau Achsa ab, um ihren Vater zu bitten?", a: ["Vom Esel","Vom Kamel","Vom Pferd","Vom Ochsen"], ref: "Richter 1,14" }
  ],
  ehud: [
    { f: "Was war an Ehud besonders?", a: ["Er war Linkshänder","Er war blind","Er war ein Riese","Er war stumm"], ref: "Richter 3,15" },
    { f: "Aus welchem Stamm kam er?", a: ["Aus Benjamin","Aus Juda","Aus Levi","Aus Ascher"], ref: "Richter 3,15" },
    { f: "Wie hieß der König von Moab, dem Israel diente?", a: ["Eglon","Balak","Sisera","Agag"], ref: "Richter 3,14" },
    { f: "Was brachte Ehud dem König?", a: ["Den Tribut","Einen Brief","Einen Löwen","Ein Lied"], ref: "Richter 3,17" },
    { f: "Wo trug Ehud sein Schwert verborgen?", a: ["An der rechten Hüfte","Auf dem Rücken","Im Stiefel","In einem Korb"], ref: "Richter 3,16" },
    { f: "Wie lange hatte das Land danach Ruhe?", a: ["Achtzig Jahre","Zehn Jahre","Zwölf Jahre","Zwei Jahre"], ref: "Richter 3,30" },
    { f: "Wie hieß Ehuds Vater?", a: ["Gera","Joas","Manoah","Kenas"], ref: "Richter 3,15" },
    { f: "Wie lange diente Israel dem König von Moab, bevor Ehud kam?", a: ["18 Jahre","40 Jahre","7 Jahre","3 Jahre"], ref: "Richter 3,14" },
    { f: "Womit rief Ehud Israel auf dem Gebirge Ephraim zusammen?", a: ["Mit der Posaune","Mit einem Feuer","Mit Briefen","Mit einer Glocke"], ref: "Richter 3,27" },
    { f: "Was besetzten die Israeliten unter Ehud?", a: ["Die Furten des Jordan","Die Mauern von Jericho","Den Berg Tabor","Die Tore von Gaza"], ref: "Richter 3,28" }
  ],
  debora: [
    { f: "Wo hielt Debora Gericht?", a: ["Unter einer Palme","Im Tempel","Am Stadttor von Jericho","In einer Höhle"], ref: "Richter 4,5" },
    { f: "Wie hieß Deboras Mann?", a: ["Lapidot","Heber","Barak","Elkana"], ref: "Richter 4,4" },
    { f: "Wen ließ Debora rufen, um gegen Sisera zu kämpfen?", a: ["Barak","Gideon","Simson","Jephtah"], ref: "Richter 4,6" },
    { f: "Was antwortete Debora auf die Bitte, mit in den Kampf zu ziehen?", a: ["Ich will freilich mit dir ziehen","Ich bleibe unter der Palme","Nimm meinen Mann mit","Frag einen anderen Propheten"], ref: "Richter 4,9" },
    { f: "Was tat Debora nach dem Sieg?", a: ["Sie sang ein Lied","Sie wurde Königin","Sie baute einen Tempel","Sie zog nach Ägypten"], ref: "Richter 5,1" },
    { f: "Wie nennt sich Debora in ihrem Lied?", a: ["Eine Mutter in Israel","Eine Tochter Judas","Eine Magd des Königs","Eine Hirtin des Volkes"], ref: "Richter 5,7" },
    { f: "Zwischen welchen Orten lag Deboras Palme?", a: ["Zwischen Rama und Bethel","Zwischen Gaza und Askalon","Zwischen Jericho und Ai","Zwischen Dan und Hazor"], ref: "Richter 4,5" },
    { f: "Welcher König unterdrückte Israel zur Zeit Deboras?", a: ["Jabin","Eglon","Nebukadnezar","Agag"], ref: "Richter 4,2" },
    { f: "In wessen Hand würde der HERR Sisera nach Deboras Worten geben?", a: ["In die Hand einer Frau","In die Hand eines Kindes","In die Hand eines Riesen","In die Hand Gideons"], ref: "Richter 4,9" },
    { f: "Wie lange hatte das Land nach Deboras Sieg Ruhe?", a: ["40 Jahre","80 Jahre","7 Jahre","20 Jahre"], ref: "Richter 5,31" }
  ],
  barak: [
    { f: "Wie hieß Baraks Vater?", a: ["Abinoam","Joas","Manoach","Nun"], ref: "Richter 4,6" },
    { f: "Wie viele Männer sollte Barak mitnehmen?", a: ["10 000","300","1 000","600"], ref: "Richter 4,6" },
    { f: "Auf welchen Berg zog Barak mit seinen Männern?", a: ["Tabor","Karmel","Sinai","Nebo"], ref: "Richter 4,12" },
    { f: "Unter welcher Bedingung wollte Barak in den Kampf ziehen?", a: ["Debora sollte mitgehen","Er sollte König werden","Er wollte Gold bekommen","Der Bruder sollte ihn begleiten"], ref: "Richter 4,8" },
    { f: "Wie viele eiserne Streitwagen hatte Baraks Feind Sisera?", a: ["900","300","50","7"], ref: "Richter 4,13" },
    { f: "Wie hieß die Frau, die Barak den toten Sisera zeigte?", a: ["Jael","Rahab","Delila","Ruth"], ref: "Richter 4,22" },
    { f: "Aus welcher Stadt ließ Debora Barak rufen?", a: ["Aus Kedesch in Naphtali","Aus Bethlehem in Juda","Aus Gibea in Benjamin","Aus Sichem"], ref: "Richter 4,6" },
    { f: "Aus welchen Stämmen sollte Barak seine Männer nehmen?", a: ["Naphtali und Sebulon","Juda und Simeon","Ruben und Gad","Dan und Asser"], ref: "Richter 4,6" },
    { f: "An welchem Bach sollte Baraks Feind Sisera ihm entgegenkommen?", a: ["Kison","Krit","Kidron","Jabbok"], ref: "Richter 4,7" },
    { f: "Was tat Sisera, als sein Heer vor Barak geschlagen war?", a: ["Er sprang vom Wagen und floh zu Fuß","Er ergab sich Barak","Er schwamm durch das Meer","Er versteckte sich in einem Brunnen"], ref: "Richter 4,15" }
  ],
  jael: [
    { f: "Mit wem war Jael verheiratet?", a: ["Mit Heber, dem Keniter","Mit Barak","Mit Gideon","Mit Kaleb"], ref: "Richter 4,17" },
    { f: "Vor wem floh Sisera zu Jaels Zelt?", a: ["Vor Barak","Vor Simson","Vor Saul","Vor Josua"], ref: "Richter 4,16-17" },
    { f: "Was gab Jael Sisera, als er um Wasser bat?", a: ["Milch","Wein","Honig","Öl"], ref: "Richter 4,19" },
    { f: "Womit deckte sie ihn zu?", a: ["Mit einer Decke","Mit Stroh","Mit Blättern","Mit einem Netz"], ref: "Richter 4,18" },
    { f: "Welche Werkzeuge nahm Jael in die Hand?", a: ["Zeltpflock und Hammer","Säge und Beil","Hacke und Spaten","Nadel und Faden"], ref: "Richter 4,21" },
    { f: "In wessen Lied wird Jael gepriesen?", a: ["Im Lied von Debora und Barak","Im Lied des Mose","Im Lied der Hanna","Im Lied der Maria"], ref: "Richter 5,24" },
    { f: "Was sagte Jael zu Sisera, als sie ihm entgegenging?", a: ["Fürchte dich nicht!","Geh weg von hier!","Wo ist dein Heer?","Bezahle zuerst!"], ref: "Richter 4,18" },
    { f: "Wo sollte Jael nach Siseras Wunsch stehen?", a: ["An der Tür des Zeltes","Auf dem Berg","Am Brunnen","Bei den Kamelen"], ref: "Richter 4,20" },
    { f: "Welcher König hatte Frieden mit dem Haus von Jaels Mann?", a: ["Jabin von Hazor","Eglon von Moab","Og von Baschan","Agag von Amalek"], ref: "Richter 4,17" },
    { f: "Was tat Jael, als Barak Sisera verfolgte?", a: ["Sie ging ihm entgegen","Sie floh in die Berge","Sie schwieg","Sie rief die Ältesten"], ref: "Richter 4,22" }
  ],
  gideon: [
    { f: "Was tat Gideon, als ihm der Engel des HERRN erschien?", a: ["Er drosch Weizen in der Kelter","Er pflügte ein Feld","Er hütete Schafe","Er baute eine Mauer"], ref: "Richter 6,11" },
    { f: "Was legte Gideon auf die Tenne, um ein Zeichen zu bekommen?", a: ["Ein Wollvlies","Einen Stab","Ein Schwert","Einen Mantel"], ref: "Richter 6,37" },
    { f: "Gegen welches Volk kämpfte Gideon?", a: ["Gegen die Midianiter","Gegen die Philister","Gegen die Ägypter","Gegen die Assyrer"], ref: "Richter 7,2" },
    { f: "Wie wählte Gott die Männer Gideons am Wasser aus?", a: ["Danach, wie sie tranken","Danach, wie schnell sie schwammen","Nach ihrer Größe","Nach ihrem Alter"], ref: "Richter 7,5-6" },
    { f: "Was war in den leeren Krügen von Gideons Männern?", a: ["Fackeln","Wein","Steine","Öl"], ref: "Richter 7,16" },
    { f: "Was antwortete Gideon, als das Volk ihn zum Herrscher machen wollte?", a: ["Der HERR soll über euch herrschen","Mein Bruder soll herrschen","Ich nehme die Krone an","Fragt mich im nächsten Jahr"], ref: "Richter 8,23" },
    { f: "Wie hieß Gideons Vater?", a: ["Joas","Manoah","Jerobeam","Abinoam"], ref: "Richter 6,11" },
    { f: "Mit welchen Worten grüßte der Engel Gideon?", a: ["Der HERR ist mit dir, du streitbarer Held!","Friede sei mit deinem Haus!","Fürchte dich nicht, du kleiner Hirte!","Steh auf und iss!"], ref: "Richter 6,12" },
    { f: "Wie viele Männer blieben, als die Furchtsamen nach Hause gingen?", a: ["10 000","300","1000","22 000"], ref: "Richter 7,3" },
    { f: "Welchen anderen Namen bekam Gideon?", a: ["Jerub-Baal","Israel","Barnabas","Beltsazar"], ref: "Richter 6,32" }
  ],
  abimelechr: [
    { f: "Wessen Sohn war Abimelech?", a: ["Gideons","Sauls","Josuas","Simsons"], ref: "Richter 9,1" },
    { f: "Wo machte man ihn zum König?", a: ["In Sichem","In Jerusalem","In Hebron","In Bethlehem"], ref: "Richter 9,6" },
    { f: "Welcher Bruder entkam ihm?", a: ["Jotam","Ruben","Jonathan","Benjamin"], ref: "Richter 9,5" },
    { f: "Wie lange herrschte er über Israel?", a: ["Drei Jahre","Vierzig Jahre","Sieben Monate","Zwanzig Jahre"], ref: "Richter 9,22" },
    { f: "Was streute er über die zerstörte Stadt Sichem?", a: ["Salz","Asche","Sand","Weizen"], ref: "Richter 9,45" },
    { f: "Was warf eine Frau vom Turm auf seinen Kopf?", a: ["Den oberen Stein einer Handmühle","Einen Krug","Einen Speer","Eine Fackel"], ref: "Richter 9,53" },
    { f: "Wie viele Silberlinge gab man Abimelech in Sichem?", a: ["70","30","1100","20"], ref: "Richter 9,4" },
    { f: "Aus welcher Stadt kam Abimelechs Mutter?", a: ["Aus Sichem","Aus Gaza","Aus Jericho","Aus Hebron"], ref: "Richter 8,31" },
    { f: "Vor welcher Stadt mit einem festen Turm fand Abimelech sein Ende?", a: ["Tebez","Babel","Jericho","Samaria"], ref: "Richter 9,50-53" },
    { f: "Wen rief Abimelech, als er am Kopf getroffen war?", a: ["Seinen Waffenträger","Seine Mutter","Seinen Bruder Jotam","Einen Arzt"], ref: "Richter 9,54" }
  ],
  jotham: [
    { f: "Wer war Jotams Vater?", a: ["Gideon, genannt Jerub-Baal","Samuel","David","Eli"], ref: "Richter 9,5" },
    { f: "Von welchem Berg rief Jotam den Leuten zu?", a: ["Vom Berg Garizim","Vom Berg Sinai","Vom Ölberg","Vom Berg Zion"], ref: "Richter 9,7" },
    { f: "Wen wollten die Bäume in seiner Geschichte haben?", a: ["Einen König","Einen Gärtner","Einen Vogel","Einen Regen"], ref: "Richter 9,8" },
    { f: "Welchen Baum fragten sie zuerst?", a: ["Den Ölbaum","Die Eiche","Die Palme","Die Zeder"], ref: "Richter 9,8" },
    { f: "Wer sagte am Ende zu, König zu werden?", a: ["Der Dornbusch","Der Weinstock","Der Feigenbaum","Die Zypresse"], ref: "Richter 9,14-15" },
    { f: "Vor wem floh Jotam danach?", a: ["Vor seinem Bruder Abimelech","Vor Saul","Vor den Philistern","Vor Goliath"], ref: "Richter 9,21" },
    { f: "Der wievielte unter Gideons Söhnen war Jotam?", a: ["Der jüngste","Der älteste","Der zweite","Der siebte"], ref: "Richter 9,5" },
    { f: "Was wollte der Feigenbaum in Jotams Geschichte nicht aufgeben?", a: ["Seine Süßigkeit und seine gute Frucht","Seinen Schatten","Seine tiefen Wurzeln","Seine großen Blätter"], ref: "Richter 9,11" },
    { f: "Was macht der Weinstock in Jotams Geschichte fröhlich?", a: ["Götter und Menschen","Hirten und Herden","Könige und Diener","Vögel und Bienen"], ref: "Richter 9,13" },
    { f: "In welchen Ort floh Jotam?", a: ["Nach Beer","Nach Bethel","Nach Gilgal","Nach Joppe"], ref: "Richter 9,21" }
  ],
  jephta: [
    { f: "Aus welcher Gegend kam Jephtah?", a: ["Aus Gilead","Aus Juda","Aus Galiläa","Aus Ägypten"], ref: "Richter 11,1" },
    { f: "Wer vertrieb Jephtah aus dem Haus seines Vaters?", a: ["Seine Brüder","Die Philister","Der König von Ammon","Seine Mutter"], ref: "Richter 11,2" },
    { f: "In welches Land floh Jephtah?", a: ["Tob","Gosen","Moab","Midian"], ref: "Richter 11,3" },
    { f: "Wer holte Jephtah zurück?", a: ["Die Ältesten von Gilead","Seine Schwester","Der Prophet Samuel","Die Könige von Juda"], ref: "Richter 11,5" },
    { f: "Gegen wen kämpfte Jephtah?", a: ["Gegen die Ammoniter","Gegen die Midianiter","Gegen die Ägypter","Gegen die Babylonier"], ref: "Richter 11,32" },
    { f: "Wie viele Jahre richtete Jephtah Israel?", a: ["Sechs","Zwanzig","Vierzig","Zwölf"], ref: "Richter 12,7" },
    { f: "Was schickte Jephtah zuerst zum König der Ammoniter?", a: ["Boten","Reiter","Geschenke","Seine Brüder"], ref: "Richter 11,12" },
    { f: "Was kam über Jephtah vor dem Kampf?", a: ["Der Geist des HERRN","Eine große Furcht","Ein tiefer Schlaf","Ein schwerer Regen"], ref: "Richter 11,29" },
    { f: "Wer kam Jephtah nach dem Sieg aus seinem Haus entgegen?", a: ["Seine Tochter","Sein Vater","Seine Brüder","Sein Knecht"], ref: "Richter 11,34" },
    { f: "Welches Wort mussten die Männer an den Furten des Jordan aussprechen?", a: ["Schibbolet","Halleluja","Hosianna","Ephata"], ref: "Richter 12,6" }
  ],
  manoah: [
    { f: "Wessen Eltern waren Manoah und seine Frau?", a: ["Simsons","Samuels","Gideons","Davids"], ref: "Richter 13,24" },
    { f: "Wer erschien der Frau zuerst?", a: ["Der Engel des HERRN","Ein König","Ein Prophet aus Juda","Eine Richterin"], ref: "Richter 13,3" },
    { f: "Was sollte die Frau nicht trinken?", a: ["Wein und starkes Getränk","Milch","Brunnenwasser","Saft von Feigen"], ref: "Richter 13,4" },
    { f: "Worum bat Manoah den HERRN?", a: ["Dass der Mann Gottes noch einmal kommt","Dass es regnet","Dass er reich wird","Dass er König wird"], ref: "Richter 13,8" },
    { f: "Worin stieg der Engel zum Himmel auf?", a: ["In der Flamme des Altars","In einer Wolke","Auf einem Pferd","Auf einer Leiter"], ref: "Richter 13,20" },
    { f: "Aus welchem Ort kam Manoah?", a: ["Aus Zorea","Aus Bethlehem","Aus Jericho","Aus Gaza"], ref: "Richter 13,2" },
    { f: "Aus welchem Stamm war Manoah?", a: ["Aus dem Stamm Dan","Aus dem Stamm Levi","Aus dem Stamm Juda","Aus dem Stamm Benjamin"], ref: "Richter 13,2" },
    { f: "Wo war Manoahs Frau, als der Engel zum zweiten Mal kam?", a: ["Auf dem Feld","Am Brunnen","Im Tempel","Auf dem Dach"], ref: "Richter 13,9" },
    { f: "Was wollte Manoah dem Engel zubereiten?", a: ["Ein Ziegenböcklein","Einen Fisch","Ein Kalb","Zwei Tauben"], ref: "Richter 13,15" },
    { f: "Was fürchtete Manoah, als der Engel fort war?", a: ["Dass sie sterben müssten","Dass die Philister kämen","Dass das Opfer verdorben sei","Dass niemand ihnen glaube"], ref: "Richter 13,22" }
  ],
  simson: [
    { f: "Wie hieß Simsons Vater?", a: ["Manoach","Elkana","Joas","Isai"], ref: "Richter 13,2-24" },
    { f: "Was durfte nicht auf Simsons Haupt kommen?", a: ["Ein Schermesser","Ein Helm","Öl","Eine Krone"], ref: "Richter 13,5" },
    { f: "Welches Tier zerriss Simson mit bloßen Händen?", a: ["Einen jungen Löwen","Einen Bären","Einen Wolf","Einen Stier"], ref: "Richter 14,5-6" },
    { f: "Was fand Simson später im Körper des toten Tieres?", a: ["Bienen und Honig","Eine Münze","Einen Ring","Einen Fisch"], ref: "Richter 14,8" },
    { f: "Was trug Simson nachts aus Gaza auf einen Berg?", a: ["Die Flügel des Stadttors","Den Götzen Dagon","Eine Säule des Tempels","Einen Mühlstein"], ref: "Richter 16,3" },
    { f: "Wer lockte Simson das Geheimnis seiner Kraft heraus?", a: ["Delila","Jael","Rahab","Isebel"], ref: "Richter 16,4-18" },
    { f: "Was gab Simson den Gästen bei seiner Hochzeit auf?", a: ["Ein Rätsel","Ein Lied","Ein Gebet","Einen Wettlauf"], ref: "Richter 14,12" },
    { f: "Wie viele Füchse fing Simson?", a: ["300","7","40","1000"], ref: "Richter 15,4" },
    { f: "Womit schlug Simson tausend Mann?", a: ["Mit einem Eselskinnbacken","Mit einer Schleuder","Mit einem Hirtenstab","Mit einem Bogen"], ref: "Richter 15,15" },
    { f: "Wie lange richtete Simson Israel?", a: ["Zwanzig Jahre","Vierzig Jahre","Sechs Jahre","Achtzig Jahre"], ref: "Richter 15,20" }
  ],
  delila: [
    { f: "Wer liebte Delila?", a: ["Simson","Gideon","Saul","Barak"], ref: "Richter 16,4" },
    { f: "Was boten die Fürsten der Philister ihr an?", a: ["Silber","Ein Schloss","Ein Kamel","Eine Krone"], ref: "Richter 16,5" },
    { f: "Was sollte sie herausfinden?", a: ["Woher Simsons große Kraft kommt","Wo Simson wohnt","Wie alt Simson ist","Wen Simson liebt"], ref: "Richter 16,5" },
    { f: "Womit band sie Simson beim ersten Mal?", a: ["Mit sieben frischen Sehnen","Mit Ketten aus Gold","Mit einem Fischernetz","Mit Dornen"], ref: "Richter 16,8" },
    { f: "Was wurde Simson im Schlaf abgeschnitten?", a: ["Sieben Haarflechten","Der Bart","Der Gürtel","Der Mantel"], ref: "Richter 16,19" },
    { f: "Wo wohnte Delila?", a: ["Am Bach Sorek","Am Bach Krit","Am Jordan","Am See Genezareth"], ref: "Richter 16,4" },
    { f: "Wie viel Silber versprach jeder Fürst Delila?", a: ["1100 Silberlinge","30 Silberlinge","70 Silberlinge","200 Silberlinge"], ref: "Richter 16,5" },
    { f: "Womit band Delila Simson beim zweiten Mal?", a: ["Mit neuen Stricken","Mit goldenen Ketten","Mit Weinranken","Mit einem Gürtel"], ref: "Richter 16,11-12" },
    { f: "Was rief Delila jedes Mal, wenn sie Simson gebunden hatte?", a: ["Philister über dir, Simson!","Wach auf, das Haus brennt!","Lauf, Simson, lauf!","Wo ist dein Gott?"], ref: "Richter 16,9" },
    { f: "Wo schlief Simson ein, bevor man ihm die Haare abschnitt?", a: ["Auf Delilas Knien","Unter einem Baum","Im Stadttor","Auf einem Strohlager"], ref: "Richter 16,19" }
  ],
  michagoetze: [
    { f: "Wem hatte Micha Silber weggenommen?", a: ["Seiner Mutter","Seinem König","Seinem Nachbarn","Einem Händler"], ref: "Richter 17,2" },
    { f: "Was ließ seine Mutter aus dem Silber machen?", a: ["Ein Götzenbild","Eine Krone","Einen Leuchter","Ein Schwert"], ref: "Richter 17,4" },
    { f: "Wen setzte Micha zuerst als Priester ein?", a: ["Einen seiner Söhne","Samuel","Eli","Seinen Vater"], ref: "Richter 17,5" },
    { f: "Woher kam der junge Levit, der sein Priester wurde?", a: ["Aus Bethlehem in Juda","Aus Jericho","Aus Damaskus","Aus Ägypten"], ref: "Richter 17,7-10" },
    { f: "Welcher Stamm nahm ihm die Götzen und den Priester weg?", a: ["Der Stamm Dan","Der Stamm Juda","Der Stamm Levi","Der Stamm Ruben"], ref: "Richter 18,2.18-20" },
    { f: "Was meinte Micha, weil er einen Leviten hatte?", a: ["Der HERR werde ihm wohltun","Er werde ewig leben","Er werde König","Er müsse fliehen"], ref: "Richter 17,13" },
    { f: "Wie viele Silberlinge hatte Micha weggenommen?", a: ["1100","30","200","70"], ref: "Richter 17,2" },
    { f: "Was tat jeder in jener Zeit, als es keinen König gab?", a: ["Was ihn recht dünkte","Was Mose geboten hatte","Was die Priester sagten","Was die Philister wollten"], ref: "Richter 17,6" },
    { f: "Wie viele Männer sandte der Stamm Dan als Kundschafter aus?", a: ["Fünf","Zwölf","Zwei","Siebzig"], ref: "Richter 18,2" },
    { f: "Wie viele Silberlinge versprach Micha dem Leviten im Jahr?", a: ["Zehn","Hundert","Dreißig","Fünfzig"], ref: "Richter 17,10" }
  ],
  ruth: [
    { f: "Aus welchem Volk kam Ruth?", a: ["Aus Moab","Aus Ägypten","Aus Edom","Aus Philistäa"], ref: "Ruth 1,4" },
    { f: "Was sagte Ruth zu Naemi über Gott?", a: ["Dein Gott ist mein Gott","Wo ist dein Gott?","Mein Gott wohnt in Moab","Gott hat uns vergessen"], ref: "Ruth 1,16" },
    { f: "Was sammelte Ruth auf dem Feld auf?", a: ["Ähren","Trauben","Oliven","Holz"], ref: "Ruth 2,2" },
    { f: "Auf wessen Feld kam Ruth zum Sammeln?", a: ["Auf das Feld des Boas","Auf das Feld des Isai","Auf das Feld des Elkana","Auf das Feld des Nabal"], ref: "Ruth 2,3" },
    { f: "Wie hieß Ruths Schwägerin?", a: ["Orpa","Mara","Lea","Hanna"], ref: "Ruth 1,4" },
    { f: "Welcher König war der Urenkel von Ruth?", a: ["David","Saul","Hiskia","Ahab"], ref: "Ruth 4,17" },
    { f: "Wie hieß Ruths erster Mann?", a: ["Machlon","Kiljon","Elimelech","Obed"], ref: "Ruth 4,10" },
    { f: "In was durfte Ruth beim Essen ihren Bissen eintunken?", a: ["In den Essig","In den Honig","In die Milch","In das Öl"], ref: "Ruth 2,14" },
    { f: "Was las Ruth am ersten Tag auf dem Feld zusammen?", a: ["Etwa ein Epha Gerste","Einen Korb Feigen","Zehn Schläuche Wein","Einen Krug Oliven"], ref: "Ruth 2,17" },
    { f: "Als wie viele Söhne war Ruth für Naemi besser?", a: ["Als sieben Söhne","Als zwei Söhne","Als zehn Söhne","Als zwölf Söhne"], ref: "Ruth 4,15" }
  ],
  naemi: [
    { f: "Aus welcher Stadt stammte Naemis Familie?", a: ["Bethlehem","Jerusalem","Nazareth","Hebron"], ref: "Ruth 1,1-2" },
    { f: "Warum zog Naemi mit ihrer Familie nach Moab?", a: ["Wegen einer Hungersnot","Wegen eines Krieges","Wegen eines Erdbebens","Wegen einer Hochzeit"], ref: "Ruth 1,1" },
    { f: "Wie hieß Naemis Mann?", a: ["Elimelech","Boas","Isai","Elkana"], ref: "Ruth 1,2" },
    { f: "Wie wollte Naemi nach ihrer Rückkehr genannt werden?", a: ["Mara","Sarah","Orpa","Hanna"], ref: "Ruth 1,20" },
    { f: "Zu welcher Zeit kam Naemi nach Bethlehem zurück?", a: ["Zu Beginn der Gerstenernte","Zur Weinlese","Im tiefen Winter","Am Passahfest"], ref: "Ruth 1,22" },
    { f: "Was tat Naemi mit dem Kind von Ruth?", a: ["Sie nahm es auf den Schoß und wurde seine Pflegerin","Sie brachte es in den Tempel","Sie nannte es Mara","Sie brachte es nach Moab"], ref: "Ruth 4,16" },
    { f: "Wie hießen Naemis Söhne?", a: ["Machlon und Kiljon","Hophni und Pinehas","Joel und Abija","Boas und Obed"], ref: "Ruth 1,2" },
    { f: "Etwa wie lange wohnte Naemis Familie in Moab?", a: ["Zehn Jahre","Ein Jahr","Vierzig Jahre","Sieben Jahre"], ref: "Ruth 1,4" },
    { f: "Wohin sollten Naemis Schwiegertöchter nach ihrem Rat umkehren?", a: ["In das Haus ihrer Mutter","Nach Ägypten","In den Tempel","Zu Boas"], ref: "Ruth 1,8" },
    { f: "Warum wollte Naemi Mara genannt werden?", a: ["Weil der Allmächtige sie sehr betrübt hatte","Weil ihre Mutter so hieß","Weil sie in Moab so genannt wurde","Weil Ruth es sich wünschte"], ref: "Ruth 1,20" }
  ],
  boas: [
    { f: "Mit wessen Familie war Boas verwandt?", a: ["Mit der Familie Elimelechs","Mit der Familie Elis","Mit der Familie Sauls","Mit der Familie Labans"], ref: "Ruth 2,1" },
    { f: "Mit welchen Worten grüßte Boas seine Schnitter?", a: ["Der HERR sei mit euch!","Beeilt euch!","Friede dem König!","Seid stark!"], ref: "Ruth 2,4" },
    { f: "Was befahl Boas seinen Knechten für Ruth?", a: ["Ähren für sie liegen zu lassen","Sie wegzuschicken","Sie nach Moab zu bringen","Ihr das Feld zu verkaufen"], ref: "Ruth 2,16" },
    { f: "Wo schlief Boas, als Ruth zu ihm kam?", a: ["Hinter einem Garbenhaufen","Im Zelt","Am Brunnen","Auf dem Dach"], ref: "Ruth 3,7" },
    { f: "Was zog man aus, um ein Geschäft wie das des Boas zu bestätigen?", a: ["Den Schuh","Den Ring","Den Mantel","Den Gürtel"], ref: "Ruth 4,7" },
    { f: "Wie hieß der Sohn von Boas und Ruth?", a: ["Obed","Isai","Perez","Salma"], ref: "Ruth 4,17" },
    { f: "Warum konnte Boas Ruth nicht sofort lösen?", a: ["Es gab einen näheren Löser","Er hatte kein Geld","Er war schon verheiratet","Die Ernte war noch nicht zu Ende"], ref: "Ruth 3,12" },
    { f: "Wo setzte sich Boas hin, um die Sache zu klären?", a: ["Im Tor","Auf der Tenne","Im Tempel","Am Brunnen"], ref: "Ruth 4,1" },
    { f: "Wie viele Älteste nahm Boas als Zeugen?", a: ["Zehn","Zwei","Sieben","Siebzig"], ref: "Ruth 4,2" },
    { f: "Wie viel Maß Gerste gab Boas Ruth in ihren Überwurf?", a: ["Sechs","Zwei","Zehn","Zwölf"], ref: "Ruth 3,15" }
  ],
  elkana: [
    { f: "Mit wem war Elkana verheiratet?", a: ["Mit Hanna und Peninna","Mit Lea und Rahel","Mit Abigail","Mit Michal"], ref: "1. Samuel 1,2" },
    { f: "Wohin ging er Jahr für Jahr, um den HERRN anzubeten?", a: ["Nach Silo","Nach Jerusalem","Nach Jericho","Nach Samaria"], ref: "1. Samuel 1,3" },
    { f: "Was gab er Hanna beim Opfermahl?", a: ["Ein doppeltes Teil","Nur Wasser","Einen Ring","Das kleinste Teil"], ref: "1. Samuel 1,5" },
    { f: "Womit wollte er Hanna trösten?", a: ["Bin ich dir nicht besser als zehn Söhne?","Morgen ziehen wir um","Ich kaufe dir ein Haus","Vergiss deine Bitte"], ref: "1. Samuel 1,8" },
    { f: "Welcher Prophet war sein Sohn?", a: ["Samuel","Nathan","Elia","Jesaja"], ref: "1. Samuel 1,19-20" },
    { f: "Wo stand sein Haus?", a: ["In Rama","In Bethlehem","In Gibea","In Hebron"], ref: "1. Samuel 1,19" },
    { f: "Auf welchem Gebirge wohnte Elkana?", a: ["Ephraim","Karmel","Sinai","Libanon"], ref: "1. Samuel 1,1" },
    { f: "Wie hieß Elkanas Vater?", a: ["Jeroham","Eli","Isai","Kis"], ref: "1. Samuel 1,1" },
    { f: "Was antwortete Elkana, als Hanna mit dem Kind noch daheim bleiben wollte?", a: ["Tue, was dir gefällt","Das geht auf keinen Fall","Frage zuerst Peninna","Dann bleibe ich auch"], ref: "1. Samuel 1,23" },
    { f: "Wer segnete Elkana und seine Frau in Silo?", a: ["Eli","Mose","Samuel","Saul"], ref: "1. Samuel 2,20" }
  ],
  hanna: [
    { f: "Wie hieß Hannas Mann?", a: ["Elkana","Eli","Boas","Manoach"], ref: "1. Samuel 1,1-2" },
    { f: "Wie hieß die andere Frau von Hannas Mann?", a: ["Peninna","Orpa","Bilha","Abigail"], ref: "1. Samuel 1,2" },
    { f: "Was dachte der Priester Eli zuerst, als Hanna betete?", a: ["Dass sie betrunken sei","Dass sie schlafe","Dass sie stumm sei","Dass sie krank sei"], ref: "1. Samuel 1,13" },
    { f: "Was versprach Hanna Gott, wenn er ihr einen Sohn gibt?", a: ["Ihn dem HERRN zu geben","Ihn zum König zu machen","Ihn Eli zu nennen","Ein Haus zu bauen"], ref: "1. Samuel 1,11" },
    { f: "Wie nannte Hanna ihren Sohn?", a: ["Samuel","Saul","David","Simson"], ref: "1. Samuel 1,20" },
    { f: "Was machte Hanna jedes Jahr für ihren Sohn?", a: ["Ein kleines Obergewand","Ein Paar Schuhe","Einen Honigkuchen","Eine Schriftrolle"], ref: "1. Samuel 2,19" },
    { f: "Was bewegte sich, als Hanna leise betete?", a: ["Nur ihre Lippen","Nur ihre Hände","Der Vorhang","Das Licht"], ref: "1. Samuel 1,13" },
    { f: "Was wünschte Eli Hanna nach ihrem Gebet?", a: ["Gehe hin in Frieden!","Komm morgen wieder!","Bringe ein größeres Opfer!","Bleibe hier im Tempel!"], ref: "1. Samuel 1,17" },
    { f: "Worüber war Hannas Herz in ihrem Lobgebet fröhlich?", a: ["Über den HERRN","Über ihr neues Haus","Über die Ernte","Über ihren Sieg im Krieg"], ref: "1. Samuel 2,1" },
    { f: "Wie viele Kinder bekam Hanna nach Samuel noch?", a: ["Drei Söhne und zwei Töchter","Zwei Söhne","Sieben Söhne","Einen Sohn und drei Töchter"], ref: "1. Samuel 2,21" }
  ],
  eli: [
    { f: "In welcher Stadt war Eli Priester?", a: ["In Silo","In Jericho","In Bethlehem","In Hebron"], ref: "1. Samuel 1,3" },
    { f: "Wie hießen Elis Söhne?", a: ["Hophni und Pinehas","Nadab und Abihu","Joel und Abija","Ephraim und Manasse"], ref: "1. Samuel 1,3" },
    { f: "Wie oft lief der junge Samuel nachts zu Eli?", a: ["Dreimal","Einmal","Siebenmal","Zehnmal"], ref: "1. Samuel 3,8" },
    { f: "Was sollte Samuel nach Elis Rat zu Gott sagen?", a: ["Rede, HERR, denn dein Knecht hört!","Hier bin ich, sende Eli!","HERR, lass mich schlafen!","HERR, wie lange noch?"], ref: "1. Samuel 3,9" },
    { f: "Wie alt war Eli, als er starb?", a: ["98 Jahre","70 Jahre","120 Jahre","40 Jahre"], ref: "1. Samuel 4,15" },
    { f: "Wovon fiel Eli, als er von der Bundeslade hörte?", a: ["Von seinem Stuhl","Von seinem Pferd","Von der Mauer","Von der Treppe"], ref: "1. Samuel 4,18" },
    { f: "Wie lange richtete Eli Israel?", a: ["Vierzig Jahre","Zwanzig Jahre","Acht Jahre","Achtzig Jahre"], ref: "1. Samuel 4,18" },
    { f: "Wo saß Eli, als Hanna betete?", a: ["Auf einem Stuhl am Türpfosten","Auf dem Boden","Unter einer Palme","Auf dem Stadttor"], ref: "1. Samuel 1,9" },
    { f: "Was war im Alter mit Elis Augen?", a: ["Sie waren dunkel geworden","Sie leuchteten hell","Sie waren entzündet","Sie sahen besonders scharf"], ref: "1. Samuel 3,2" },
    { f: "Was antwortete Eli, als Samuel ihm Gottes Botschaft sagte?", a: ["Er ist der HERR; er tue, was ihm gefällt","Das hast du nur geträumt","Sage es niemandem weiter","Frage ihn noch einmal"], ref: "1. Samuel 3,18" }
  ],
  hophni: [
    { f: "Wer war ihr Vater?", a: ["Eli","Samuel","Saul","Aaron"], ref: "1. Samuel 1,3" },
    { f: "Welche Aufgabe hatten sie in Silo?", a: ["Sie waren Priester","Sie waren Wächter","Sie waren Köche des Königs","Sie waren Hirten"], ref: "1. Samuel 1,3" },
    { f: "Was nahmen sie den Leuten beim Opfern weg?", a: ["Fleisch vom Opfer","Kleider","Schmuck","Pferde"], ref: "1. Samuel 2,13-16" },
    { f: "Was trugen sie mit in den Kampf gegen die Philister?", a: ["Die Bundeslade","Den goldenen Leuchter","Den Stab Aarons","Eine Krone"], ref: "1. Samuel 4,4" },
    { f: "Was geschah mit den beiden im Kampf?", a: ["Beide starben am selben Tag","Beide wurden Könige","Beide flohen nach Ägypten","Beide siegten"], ref: "1. Samuel 4,11" },
    { f: "Was sagte die Bibel über die Söhne Elis?", a: ["Sie erkannten den HERRN nicht","Sie waren treue Diener","Sie waren sehr klug","Sie liebten den Frieden"], ref: "1. Samuel 2,12" },
    { f: "Womit holte der Diener der Priester das Fleisch aus dem Topf?", a: ["Mit einer Gabel mit drei Zinken","Mit einem silbernen Löffel","Mit bloßen Händen","Mit einem Schwert"], ref: "1. Samuel 2,13" },
    { f: "Was geschah mit der Bundeslade, als Hophni und Pinehas starben?", a: ["Die Philister nahmen sie mit","Sie verbrannte","Sie blieb in Silo","Sie versank im Jordan"], ref: "1. Samuel 4,11" },
    { f: "Wie wurde der Sohn genannt, den Pinehas' Frau gebar?", a: ["Ikabod","Samuel","Eleasar","Obed"], ref: "1. Samuel 4,21" },
    { f: "Wie reagierten die beiden auf die Ermahnung ihres Vaters?", a: ["Sie hörten nicht auf ihn","Sie baten um Vergebung","Sie weinten","Sie verließen das Land"], ref: "1. Samuel 2,25" }
  ],
  samuel: [
    { f: "Wo diente Samuel schon als Kind?", a: ["Bei Eli in Silo","Am Hof Sauls","In Ägypten","In Bethlehem"], ref: "1. Samuel 1,24; 1. Samuel 3,1" },
    { f: "Was sagte Samuel, als Gott ihn rief?", a: ["Rede, denn dein Knecht hört!","Lass mich schlafen!","Sende einen anderen!","Wer bist du?"], ref: "1. Samuel 3,10" },
    { f: "Welchen Stein stellte Samuel auf?", a: ["Eben-Eser","Den Eckstein von Zion","Den Stein Bethel","Den Stein Gilgal"], ref: "1. Samuel 7,12" },
    { f: "Wen salbte Samuel zum ersten König Israels?", a: ["Saul","David","Salomo","Jonathan"], ref: "1. Samuel 9,27; 1. Samuel 10,1" },
    { f: "Wohin schickte Gott Samuel, um David zu salben?", a: ["Zu Isai nach Bethlehem","Zu Saul nach Gibea","Zu Eli nach Silo","Zu Boas nach Moab"], ref: "1. Samuel 16,1" },
    { f: "Worauf sieht der HERR nach seinen Worten an Samuel?", a: ["Auf das Herz","Auf die Größe","Auf die Kleidung","Auf den Reichtum"], ref: "1. Samuel 16,7" },
    { f: "Wo schlief der junge Samuel, als Gott ihn rief?", a: ["Im Tempel, wo die Lade Gottes war","Im Haus seiner Mutter","Auf dem Feld bei den Schafen","Auf dem Dach"], ref: "1. Samuel 3,3" },
    { f: "Was ließ Gott nicht auf die Erde fallen?", a: ["Keines von Samuels Worten","Kein Opfer","Keinen Stein des Altars","Kein Haar Elis"], ref: "1. Samuel 3,19" },
    { f: "Was ließ der HERR über die Philister kommen, als Samuel opferte?", a: ["Einen lauten Donner","Heuschrecken","Dichten Schnee","Eine Finsternis"], ref: "1. Samuel 7,10" },
    { f: "Wie hießen Samuels Söhne?", a: ["Joel und Abija","Hophni und Pinehas","Nadab und Abihu","Machlon und Kiljon"], ref: "1. Samuel 8,2" }
  ],
  saul: [
    { f: "Aus welchem Stamm kam Saul?", a: ["Benjamin","Juda","Levi","Dan"], ref: "1. Samuel 9,1-2" },
    { f: "Was suchte Saul, als er Samuel begegnete?", a: ["Die Eselinnen seines Vaters","Einen verlorenen Ring","Seinen Bruder","Ein entlaufenes Lamm"], ref: "1. Samuel 9,3" },
    { f: "Wo versteckte sich Saul, als er König werden sollte?", a: ["Bei den Geräten","In einem Brunnen","In einer Höhle","Auf einem Baum"], ref: "1. Samuel 10,22" },
    { f: "Woran erkannte man Saul unter dem Volk?", a: ["Er war einen Kopf größer als alle","Er hatte rotes Haar","Er trug eine Krone","Er ritt ein weißes Pferd"], ref: "1. Samuel 10,23" },
    { f: "Was sagte Samuel, sei besser als Schlachtopfer?", a: ["Gehorsam","Reichtum","Stärke","Weisheit"], ref: "1. Samuel 15,22" },
    { f: "Was tat David für Saul, wenn der böse Geist kam?", a: ["Er spielte auf der Harfe","Er kochte ihm Suppe","Er las ihm vor","Er tanzte"], ref: "1. Samuel 16,23" }
  ],
  isai: [
    { f: "In welcher Stadt wohnte Isai?", a: ["In Bethlehem","In Jerusalem","In Nazareth","In Hebron"], ref: "1. Samuel 16,1" },
    { f: "Welcher Sohn Isais wurde König?", a: ["David","Eliab","Abinadab","Samma"], ref: "1. Samuel 16,12-13" },
    { f: "Wie viele Söhne führte Isai an Samuel vorüber, bevor David kam?", a: ["Sieben","Drei","Zwölf","Zwei"], ref: "1. Samuel 16,10" },
    { f: "Wo war sein Jüngster, als Samuel kam?", a: ["Bei den Schafen","Auf dem Markt","Im Krieg","Im Tempel"], ref: "1. Samuel 16,11" },
    { f: "Wer war Isais Vater?", a: ["Obed","Boas","Kis","Eli"], ref: "Ruth 4,22" },
    { f: "Was sollte David seinen Brüdern ins Heerlager bringen?", a: ["Geröstetes Korn und Brote","Schwerter","Neue Schuhe","Einen Brief"], ref: "1. Samuel 17,17" }
  ],
  eliab: [
    { f: "Der wievielte Sohn Isais war Eliab?", a: ["Der erste","Der dritte","Der siebte","Der achte"], ref: "1. Samuel 17,13" },
    { f: "Wer dachte zuerst, Eliab sei der Gesalbte?", a: ["Samuel","Saul","David","Goliath"], ref: "1. Samuel 16,6" },
    { f: "Worauf sollte Samuel bei Eliab nicht schauen?", a: ["Auf Aussehen und hohen Wuchs","Auf seine Kleider","Auf sein Alter","Auf sein Pferd"], ref: "1. Samuel 16,7" },
    { f: "Mit wem zog Eliab in den Krieg?", a: ["Mit Saul","Mit Gideon","Mit Josua","Mit Absalom"], ref: "1. Samuel 17,13" },
    { f: "Wie reagierte er, als David im Heerlager nach Goliath fragte?", a: ["Er wurde zornig","Er freute sich","Er gab ihm sein Schwert","Er weinte"], ref: "1. Samuel 17,28" },
    { f: "Was warf Eliab David vor?", a: ["Vermessenheit und ein böses Herz","Faulheit","Diebstahl","Feigheit"], ref: "1. Samuel 17,28" }
  ],
  david: [
    { f: "Wie hieß Davids Vater?", a: ["Isai","Obed","Saul","Boas"], ref: "1. Samuel 16,1" },
    { f: "Welche Tiere hatte David als Hirte erschlagen?", a: ["Löwe und Bär","Wolf und Fuchs","Schlange und Adler","Stier und Eber"], ref: "1. Samuel 17,36" },
    { f: "Wie viele glatte Steine holte David aus dem Bach?", a: ["Fünf","Einen","Drei","Zwölf"], ref: "1. Samuel 17,40" },
    { f: "Was schnitt David Saul in der Höhle heimlich ab?", a: ["Den Zipfel des Obergewands","Eine Haarlocke","Den Gürtel","Den Schuhriemen"], ref: "1. Samuel 24,5" },
    { f: "Wie lange regierte David insgesamt?", a: ["40 Jahre","7 Jahre","20 Jahre","55 Jahre"], ref: "2. Samuel 5,4" },
    { f: "Was ließ David nach Jerusalem bringen?", a: ["Die Bundeslade","Den brennenden Dornbusch","Die Arche Noahs","Das goldene Kalb"], ref: "2. Samuel 6,12-17" }
  ],
  goliath: [
    { f: "Aus welcher Stadt kam Goliath?", a: ["Aus Gat","Aus Gaza","Aus Jericho","Aus Ninive"], ref: "1. Samuel 17,4" },
    { f: "Zu welchem Volk gehörte Goliath?", a: ["Zu den Philistern","Zu den Ägyptern","Zu den Moabitern","Zu den Midianitern"], ref: "1. Samuel 17,4" },
    { f: "Wie groß war Goliath?", a: ["Sechs Ellen und eine Spanne","Drei Ellen","Zehn Ellen","Vier Ellen und eine Spanne"], ref: "1. Samuel 17,4" },
    { f: "Wie viele Tage lang trat Goliath morgens und abends vor Israel hin?", a: ["40","3","7","12"], ref: "1. Samuel 17,16" },
    { f: "Womit besiegte David Goliath?", a: ["Mit Schleuder und Stein","Mit Pfeil und Bogen","Mit einem Speer","Mit einer Keule"], ref: "1. Samuel 17,50" },
    { f: "Wo traf der Stein Goliath?", a: ["An der Stirn","Am Knie","An der Schulter","Am Fuß"], ref: "1. Samuel 17,49" }
  ],
  jonathan: [
    { f: "Wer war Jonathans Vater?", a: ["Saul","David","Samuel","Isai"], ref: "1. Samuel 14,1" },
    { f: "Was schenkte Jonathan David zusammen mit seiner Rüstung?", a: ["Sein Obergewand","Seinen Ring","Sein Pferd","Seine Krone"], ref: "1. Samuel 18,4" },
    { f: "Wer begleitete Jonathan zum Posten der Philister?", a: ["Sein Waffenträger","David","Saul","Der Prophet Samuel"], ref: "1. Samuel 14,1" },
    { f: "Was aß Jonathan im Wald, obwohl sein Vater es verboten hatte?", a: ["Honig","Brot","Trauben","Käse"], ref: "1. Samuel 14,27" },
    { f: "Womit gab Jonathan David ein geheimes Zeichen?", a: ["Mit Pfeilen","Mit einer Posaune","Mit Rauch","Mit einer Lampe"], ref: "1. Samuel 20,20-22" },
    { f: "Wie sehr liebte Jonathan David?", a: ["Wie seine eigene Seele","Wie einen Vater","Wie einen Lehrer","Wie einen Sohn"], ref: "1. Samuel 18,1" }
  ],
  michal: [
    { f: "Wer war Michals Vater?", a: ["Saul","David","Samuel","Isai"], ref: "1. Samuel 18,20" },
    { f: "Wen liebte Michal?", a: ["David","Jonathan","Abner","Nabal"], ref: "1. Samuel 18,20" },
    { f: "Wie half sie David zu fliehen?", a: ["Sie ließ ihn durchs Fenster hinab","Sie versteckte ihn im Brunnen","Sie gab ihm ein Pferd","Sie öffnete das Stadttor"], ref: "1. Samuel 19,12" },
    { f: "Was legte sie an Davids Stelle ins Bett?", a: ["Einen Hausgötzen mit einem Geflecht aus Ziegenhaar","Einen Sack Stroh","Eine Rüstung","Einen Knecht"], ref: "1. Samuel 19,13" },
    { f: "Wofür verachtete sie David später?", a: ["Weil er vor dem HERRN tanzte","Weil er zu viel aß","Weil er nicht kämpfte","Weil er schlief"], ref: "2. Samuel 6,16" },
    { f: "Aus welchem Fenster schaute sie, als die Lade kam?", a: ["Aus dem Fenster in Jerusalem, in der Stadt Davids","Aus einem Fenster in Jericho","Aus einem Fenster in Gaza","Aus einem Fenster in Silo"], ref: "2. Samuel 6,16" }
  ],
  ahimelech: [
    { f: "Was war Ahimelech?", a: ["Priester in Nob","König von Gat","Feldherr Sauls","Prophet in Rama"], ref: "1. Samuel 21,2" },
    { f: "Was gab er dem hungrigen David?", a: ["Heiliges Schaubrot","Einen Korb Feigen","Gebratenen Fisch","Eine Schale Milch"], ref: "1. Samuel 21,7" },
    { f: "Welche Waffe gab er David?", a: ["Das Schwert Goliaths","Den Speer Sauls","Den Bogen Jonathans","Eine Schleuder"], ref: "1. Samuel 21,10" },
    { f: "Wer verriet ihn an Saul?", a: ["Doeg, der Edomiter","Abner","Michal","Nabal"], ref: "1. Samuel 22,9" },
    { f: "Welcher seiner Söhne entkam zu David?", a: ["Abjatar","Zadok","Pinehas","Hophni"], ref: "1. Samuel 22,20" },
    { f: "Wer erinnerte später an dieses Brot?", a: ["Jesus","Mose","Paulus","Gideon"], ref: "Matthäus 12,3-4" }
  ],
  doeg: [
    { f: "Aus welchem Volk kam Doeg?", a: ["Aus Edom","Aus Moab","Aus Ägypten","Aus Philistäa"], ref: "1. Samuel 21,8" },
    { f: "Was war er bei Saul?", a: ["Der Oberste der Hirten","Der Mundschenk","Der Waffenträger","Der Schreiber"], ref: "1. Samuel 21,8" },
    { f: "Wo sah Doeg David?", a: ["In Nob bei Ahimelech","In Jericho","In Gat","In Bethlehem"], ref: "1. Samuel 22,9" },
    { f: "Wem erzählte er davon?", a: ["Saul","Samuel","Jonathan","Goliath"], ref: "1. Samuel 22,9" },
    { f: "Wer weigerte sich vorher, die Priester zu töten?", a: ["Die Leibwächter Sauls","Die Philister","Die Söhne Isais","Die Ältesten von Nob"], ref: "1. Samuel 22,17" },
    { f: "In welchem Psalm klagt David über Doeg?", a: ["In Psalm 52","In Psalm 23","In Psalm 1","In Psalm 150"], ref: "Psalm 52,1-2" }
  ],
  abjathar: [
    { f: "Wer war Abjatars Vater?", a: ["Ahimelech","Eli","Zadok","Samuel"], ref: "1. Samuel 22,20" },
    { f: "Vor wem war er geflohen?", a: ["Vor Saul","Vor David","Vor Goliath","Vor Pharao"], ref: "1. Samuel 22,20-21" },
    { f: "Was brachte er mit zu David?", a: ["Das Ephod","Die Bundeslade","Das Schwert Goliaths","Eine Krone"], ref: "1. Samuel 23,6" },
    { f: "Was versprach David ihm?", a: ["Bei mir bist du sicher bewahrt","Du wirst König","Du bekommst ein Schiff","Du darfst heimgehen"], ref: "1. Samuel 22,23" },
    { f: "Wem half er, als David alt war?", a: ["Adonija","Salomo","Absalom","Rehabeam"], ref: "1. Könige 1,7" },
    { f: "Wohin schickte Salomo ihn?", a: ["Nach Anatot auf sein Feld","Nach Ägypten","Nach Tyrus","Nach Babel"], ref: "1. Könige 2,26" }
  ],
  achis: [
    { f: "Von welcher Stadt war Achis König?", a: ["Von Gat","Von Gaza","Von Jericho","Von Tyrus"], ref: "1. Samuel 21,11" },
    { f: "Wie verhielt sich David zuerst vor ihm?", a: ["Er stellte sich wahnsinnig","Er sang ein Lied","Er forderte ihn zum Kampf","Er schlief ein"], ref: "1. Samuel 21,14" },
    { f: "Was sagte Achis dazu?", a: ["Fehlt es mir etwa an Verrückten?","Bringt ihm eine Harfe","Er soll mein Sohn sein","Holt einen Arzt"], ref: "1. Samuel 21,16" },
    { f: "Welche Stadt gab er David später?", a: ["Ziklag","Hebron","Askalon","Bethel"], ref: "1. Samuel 27,6" },
    { f: "Welchem Volk gehörte Achis an?", a: ["Den Philistern","Den Moabitern","Den Ägyptern","Den Persern"], ref: "1. Samuel 27,1-2" },
    { f: "Wer wollte nicht, dass David mit in den Kampf zieht?", a: ["Die Fürsten der Philister","Die Söhne von Achis","Die Priester","Die Ältesten Israels"], ref: "1. Samuel 29,3-4" }
  ],
  nabal: [
    { f: "Wie hieß Nabals Frau?", a: ["Abigail","Michal","Bathseba","Rizpa"], ref: "1. Samuel 25,3" },
    { f: "Wie viele Schafe hatte Nabal?", a: ["Dreitausend","Hundert","Fünfzig","Siebentausend"], ref: "1. Samuel 25,2" },
    { f: "Was machte Nabal gerade, als Davids Männer kamen?", a: ["Er ließ seine Schafe scheren","Er baute ein Haus","Er fischte","Er ritt in den Krieg"], ref: "1. Samuel 25,4" },
    { f: "Was sagte Nabal zu Davids Boten?", a: ["Wer ist David?","Nehmt alles, was ihr wollt","Ich komme mit","Wartet bis morgen"], ref: "1. Samuel 25,10" },
    { f: "Was bedeutet sein Name?", a: ["Narr","Löwe","König","Frieden"], ref: "1. Samuel 25,25" },
    { f: "Was geschah, als Abigail ihm alles erzählte?", a: ["Sein Herz erstarb in ihm","Er lachte laut","Er dankte ihr","Er rief sein Heer"], ref: "1. Samuel 25,37" }
  ],
  abigail: [
    { f: "Wie hieß Abigails erster Mann?", a: ["Nabal","Uria","Boas","Elkana"], ref: "1. Samuel 25,3" },
    { f: "Worauf ritt Abigail David entgegen?", a: ["Auf einem Esel","Auf einem Kamel","Auf einem Pferd","Auf einem Wagen"], ref: "1. Samuel 25,20" },
    { f: "Wie viele Brote nahm Abigail für David mit?", a: ["200","5","12","50"], ref: "1. Samuel 25,18" },
    { f: "Was tat Abigail, als sie David sah?", a: ["Sie fiel vor ihm nieder","Sie lief weg","Sie rief die Wächter","Sie sang ein Lied"], ref: "1. Samuel 25,23" },
    { f: "Wovon hielt Abigail David ab?", a: ["Blut zu vergießen","Nach Ägypten zu gehen","König zu werden","Saul zu besuchen"], ref: "1. Samuel 25,33" },
    { f: "Was geschah mit Abigail nach dem Tod ihres Mannes?", a: ["Sie wurde Davids Frau","Sie zog nach Moab","Sie wurde Prophetin","Sie diente im Tempel"], ref: "1. Samuel 25,39-42" }
  ],
  endor: [
    { f: "Welcher König kam in der Nacht zu ihr?", a: ["Saul","David","Ahab","Salomo"], ref: "1. Samuel 28,8" },
    { f: "Wie kam er zu ihr?", a: ["Verkleidet","Mit einem großen Heer","Auf einem Kamel","Mit Musik"], ref: "1. Samuel 28,8" },
    { f: "Warum hatte die Frau Angst?", a: ["Weil Saul die Totenbeschwörer ausgerottet hatte","Weil ein Löwe kam","Weil sie kein Brot hatte","Weil es donnerte"], ref: "1. Samuel 28,9" },
    { f: "Nach wem verlangte Saul?", a: ["Nach Samuel","Nach Jonathan","Nach Mose","Nach Goliath"], ref: "1. Samuel 28,11" },
    { f: "Vor welchem Heer fürchtete sich Saul?", a: ["Vor dem der Philister","Vor dem der Assyrer","Vor dem der Ägypter","Vor dem der Moabiter"], ref: "1. Samuel 28,5" },
    { f: "Was gab sie Saul am Ende?", a: ["Kalbfleisch und ungesäuertes Brot","Eine Rüstung","Einen neuen Namen","Ein Pferd"], ref: "1. Samuel 28,24-25" }
  ],
  abner: [
    { f: "Wessen Heerführer war Abner?", a: ["Sauls","Davids","Salomos","Ahabs"], ref: "1. Samuel 14,50" },
    { f: "Was nahm David neben dem schlafenden Saul weg, während Abner schlief?", a: ["Speer und Wasserkrug","Krone und Ring","Schuhe und Gürtel","Schwert und Schild"], ref: "1. Samuel 26,12" },
    { f: "Wen machte Abner nach Sauls Tod zum König?", a: ["Ischboseth","Absalom","Mephiboseth","Adonija"], ref: "2. Samuel 2,8-9" },
    { f: "Mit wem wollte Abner später einen Bund schließen?", a: ["Mit David","Mit Goliath","Mit Achis","Mit Hiram"], ref: "2. Samuel 3,12" },
    { f: "Wer ermordete Abner?", a: ["Joab","David","Simei","Doeg"], ref: "2. Samuel 3,27" },
    { f: "Was tat David beim Begräbnis Abners?", a: ["Er ging hinter der Bahre her und weinte","Er feierte ein Fest","Er blieb zu Hause","Er ritt in den Krieg"], ref: "2. Samuel 3,31-32" }
  ],
  isboseth: [
    { f: "Wessen Sohn war Ischboseth?", a: ["Sauls","Davids","Jonathans","Samuels"], ref: "2. Samuel 2,8" },
    { f: "Wer machte ihn zum König?", a: ["Abner","Joab","Samuel","Nathan"], ref: "2. Samuel 2,8-9" },
    { f: "Wie alt war er, als er König wurde?", a: ["Vierzig Jahre","Sieben Jahre","Zwanzig Jahre","Siebzig Jahre"], ref: "2. Samuel 2,10" },
    { f: "Welcher Stamm folgte nicht ihm, sondern David?", a: ["Juda","Benjamin","Ephraim","Dan"], ref: "2. Samuel 2,10" },
    { f: "Was tat er, wenn Abner zornig redete?", a: ["Er konnte nichts antworten, denn er fürchtete ihn","Er lachte ihn aus","Er schlug ihn","Er lief zu David"], ref: "2. Samuel 3,11" },
    { f: "Wo wurde er ermordet?", a: ["In seinem Haus während der Mittagsruhe","Auf dem Schlachtfeld","Im Tempel","Auf einem Schiff"], ref: "2. Samuel 4,5-7" }
  ],
  joab: [
    { f: "Welches Amt hatte Joab bei David?", a: ["Er führte das Heer","Er war Priester","Er war Schatzmeister","Er war Sänger"], ref: "2. Samuel 8,16" },
    { f: "Wer war seine Mutter?", a: ["Zeruja, Davids Schwester","Abigail","Michal","Hanna"], ref: "1. Chronik 2,16" },
    { f: "Wodurch wurde Joab Oberster bei der Eroberung Jerusalems?", a: ["Er stieg als Erster hinauf","Er war der Älteste","Er hatte das beste Pferd","Er baute die Brücke"], ref: "1. Chronik 11,6" },
    { f: "Welchen Bruder verlor Joab durch Abner?", a: ["Asahel","Abisai","Amasa","Husai"], ref: "2. Samuel 2,23" },
    { f: "Wen tötete er gegen Davids Willen in der Eiche?", a: ["Absalom","Adonija","Uria","Nabal"], ref: "2. Samuel 18,14" },
    { f: "Woran hielt sich Joab am Ende seines Lebens fest?", a: ["An den Hörnern des Altars","An Davids Mantel","Am Stadttor","An seinem Speer"], ref: "1. Könige 2,28" }
  ],
  ussaf: [
    { f: "Was wurde auf Ussas Wagen gebracht?", a: ["Die Lade Gottes","Der goldene Leuchter","Das Zelt Davids","Die Krone Sauls"], ref: "2. Samuel 6,3" },
    { f: "Wessen Sohn war Ussa?", a: ["Abinadabs","Isais","Davids","Samuels"], ref: "2. Samuel 6,3" },
    { f: "Welche Tiere zogen den Wagen?", a: ["Rinder","Pferde","Esel","Kamele"], ref: "2. Samuel 6,6" },
    { f: "Warum griff Ussa nach der Lade?", a: ["Weil die Rinder ausgeglitten waren","Weil er sie stehlen wollte","Weil David es befahl","Weil es regnete"], ref: "2. Samuel 6,6" },
    { f: "Wo geschah das?", a: ["Bei der Tenne Nachons","Am Jordan","Auf dem Ölberg","In Hebron"], ref: "2. Samuel 6,6" },
    { f: "Wohin ließ David die Lade danach zuerst bringen?", a: ["In das Haus Obed-Edoms","Zurück nach Ägypten","Nach Bethlehem","In eine Höhle"], ref: "2. Samuel 6,10" }
  ],
  nathan: [
    { f: "Welchem König diente Nathan als Prophet?", a: ["David","Hiskia","Ahab","Josia"], ref: "2. Samuel 7,2-3" },
    { f: "Welches Tier nahm der reiche Mann in Nathans Gleichnis dem Armen weg?", a: ["Ein Lämmlein","Einen Esel","Eine Taube","Ein Kalb"], ref: "2. Samuel 12,3-4" },
    { f: "Was sagte Nathan zu David nach dem Gleichnis?", a: ["Du bist der Mann!","Du bist gerecht!","Du bist zu jung!","Du musst fliehen!"], ref: "2. Samuel 12,7" },
    { f: "Was antwortete David auf Nathans Worte?", a: ["Ich habe gegen den HERRN gesündigt!","Ich weiß von nichts!","Wer hat dich geschickt?","Geh weg von mir!"], ref: "2. Samuel 12,13" },
    { f: "Welchen Namen gab Nathan Salomo?", a: ["Jedidjah","Israel","Immanuel","Absalom"], ref: "2. Samuel 12,25" },
    { f: "Wen salbte Nathan zusammen mit dem Priester Zadok zum König?", a: ["Salomo","Absalom","Adonija","Saul"], ref: "1. Könige 1,34" }
  ],
  mephiboseth: [
    { f: "Wer war der Vater von Mephiboseth?", a: ["Jonathan","David","Absalom","Abner"], ref: "2. Samuel 4,4" },
    { f: "Woran litt Mephiboseth?", a: ["Er war lahm an beiden Füßen","Er war blind","Er war stumm","Er war aussätzig"], ref: "2. Samuel 9,3" },
    { f: "Wie alt war Mephiboseth, als seine Amme mit ihm floh?", a: ["Fünf Jahre","Ein Jahr","Zwölf Jahre","Zwanzig Jahre"], ref: "2. Samuel 4,4" },
    { f: "Was gab David Mephiboseth zurück?", a: ["Alle Felder Sauls","Die Krone Sauls","Das Schwert Goliaths","Den Tempelschatz"], ref: "2. Samuel 9,7" },
    { f: "Wie hieß der Knecht, der für Mephiboseth das Land bebauen sollte?", a: ["Ziba","Joab","Gehasi","Uria"], ref: "2. Samuel 9,9-10" },
    { f: "Um wessentwillen erwies David Mephiboseth Gnade?", a: ["Um Jonathans willen","Um Samuels willen","Um Salomos willen","Um Nathans willen"], ref: "2. Samuel 9,7" }
  ],
  ziba: [
    { f: "Wem hatte Ziba früher gedient?", a: ["Dem Haus Sauls","Dem Haus Goliaths","Dem Pharao","Dem König von Tyrus"], ref: "2. Samuel 9,2" },
    { f: "Von wem erzählte Ziba David?", a: ["Von Jonathans Sohn, der lahm war","Von einem Propheten","Von einem Schatz","Von einem Riesen"], ref: "2. Samuel 9,3" },
    { f: "Was sollte Ziba für Mephiboseth tun?", a: ["Sein Land bebauen","Ihn das Kämpfen lehren","Ihm Lieder vorsingen","Ein Schiff bauen"], ref: "2. Samuel 9,10" },
    { f: "Wie viele Söhne hatte Ziba?", a: ["Fünfzehn","Zwei","Sieben","Vier"], ref: "2. Samuel 9,10" },
    { f: "Was brachte er David auf der Flucht?", a: ["Zwei Esel mit Brot, Früchten und Wein","Ein Heer","Eine Krone","Ein Zelt aus Purpur"], ref: "2. Samuel 16,1" },
    { f: "Was warf Mephiboseth ihm später vor?", a: ["Er habe ihn betrogen und verleumdet","Er habe zu viel gegessen","Er habe geschlafen","Er habe sein Schwert gestohlen"], ref: "2. Samuel 19,27-28" }
  ],
  uria: [
    { f: "Mit wem war Uria verheiratet?", a: ["Mit Bathseba","Mit Abigail","Mit Michal","Mit Rizpa"], ref: "2. Samuel 11,3" },
    { f: "Aus welchem Volk stammte er?", a: ["Er war ein Hetiter","Er war ein Ägypter","Er war ein Perser","Er war ein Moabiter"], ref: "2. Samuel 11,3" },
    { f: "Wo schlief Uria, als David ihn nach Hause schickte?", a: ["Am Eingang des Königshauses","In seinem Haus","Im Heerlager","Auf einem Feld"], ref: "2. Samuel 11,9" },
    { f: "Warum ging er nicht in sein Haus?", a: ["Weil die Lade und das Heer in Zelten lagen","Weil es abgebrannt war","Weil er krank war","Weil er den Weg nicht kannte"], ref: "2. Samuel 11,11" },
    { f: "Was trug er selbst zu Joab, ohne es zu wissen?", a: ["Den Brief mit seinem Todesurteil","Einen Beutel Gold","Davids Krone","Eine Landkarte"], ref: "2. Samuel 11,14-15" },
    { f: "Zu welcher Gruppe gehörte Uria?", a: ["Zu den Helden Davids","Zu den Leviten","Zu den Propheten","Zu den Söhnen Sauls"], ref: "2. Samuel 23,39" }
  ],
  bathseba: [
    { f: "Welcher Sohn Bathsebas wurde König?", a: ["Salomo","Absalom","Adonija","Rehabeam"], ref: "2. Samuel 12,24" },
    { f: "Mit wem war sie verheiratet, bevor David sie nahm?", a: ["Mit Uria","Mit Joab","Mit Nabal","Mit Abner"], ref: "2. Samuel 11,3" },
    { f: "Welcher Prophet half ihr, als Adonija König werden wollte?", a: ["Nathan","Elia","Samuel","Gad"], ref: "1. Könige 1,11" },
    { f: "Woran erinnerte sie den alten David?", a: ["An seinen Schwur, dass Salomo König wird","An seinen Kampf gegen Goliath","An sein Haus in Bethlehem","An seine Harfe"], ref: "1. Könige 1,17" },
    { f: "Wo durfte sie bei König Salomo sitzen?", a: ["Zu seiner Rechten","Am Tor","Hinter dem Vorhang","Bei den Sängern"], ref: "1. Könige 2,19" },
    { f: "In welchem Buch steht sie im Stammbaum Jesu, als „die Frau des Uria“?", a: ["Matthäus","Markus","Johannes","Apostelgeschichte"], ref: "Matthäus 1,6" }
  ],
  tekoa: [
    { f: "Wer schickte die Frau zu David?", a: ["Joab","Nathan","Absalom","Abner"], ref: "2. Samuel 14,2-3" },
    { f: "Wie war sie gekleidet?", a: ["In Trauerkleidern","Wie eine Königin","Wie ein Soldat","Wie eine Braut"], ref: "2. Samuel 14,2" },
    { f: "Von wie vielen Söhnen erzählte sie?", a: ["Von zwei","Von sieben","Von drei","Von zwölf"], ref: "2. Samuel 14,6" },
    { f: "Wen sollte David nach ihrer Geschichte zurückholen?", a: ["Absalom","Uria","Mephiboseth","Jonathan"], ref: "2. Samuel 14,13.21" },
    { f: "Womit verglich sie unser Leben?", a: ["Mit Wasser, das auf die Erde gegossen wird","Mit einem Fels im Meer","Mit einem Stern","Mit einem Wagen"], ref: "2. Samuel 14,14" },
    { f: "Woran erkannte David, was dahintersteckte?", a: ["Er fragte, ob Joabs Hand im Spiel sei","Er sah ihren Ring","Er kannte ihre Stimme","Ein Brief verriet es"], ref: "2. Samuel 14,19" }
  ],
  absalom: [
    { f: "Wer war Absaloms Vater?", a: ["David","Saul","Salomo","Joab"], ref: "2. Samuel 3,3" },
    { f: "Wofür war er in ganz Israel berühmt?", a: ["Für seine Schönheit","Für seine Lieder","Für seine Weisheit","Für seine Armut"], ref: "2. Samuel 14,25" },
    { f: "Was tat er am Stadttor?", a: ["Er stahl das Herz der Männer Israels","Er verkaufte Schafe","Er lehrte das Gesetz","Er baute eine Mauer"], ref: "2. Samuel 15,2-6" },
    { f: "Wo ließ er sich zum König ausrufen?", a: ["In Hebron","In Jericho","In Samaria","In Bethlehem"], ref: "2. Samuel 15,10" },
    { f: "Worauf ritt er, als er in der Eiche hängen blieb?", a: ["Auf einem Maultier","Auf einem Kamel","Auf einem Schimmel","Auf einem Ochsen"], ref: "2. Samuel 18,9" },
    { f: "Was rief David, als er von seinem Tod hörte?", a: ["Wäre ich doch an deiner Stelle gestorben!","Endlich ist Frieden!","Bringt mir seine Krone!","Holt das Heer zurück!"], ref: "2. Samuel 19,1" }
  ],
  ahitophel: [
    { f: "Wessen Ratgeber war Ahitophel zuerst?", a: ["Davids","Sauls","Salomos","Ahabs"], ref: "2. Samuel 15,12" },
    { f: "Zu wem lief er über?", a: ["Zu Absalom","Zu Goliath","Zu Adonija","Zu Achis"], ref: "2. Samuel 15,31" },
    { f: "Worum betete David wegen Ahitophel?", a: ["Dass Gott seinen Rat zur Torheit macht","Dass er krank wird","Dass er zurückkommt","Dass er schläft"], ref: "2. Samuel 15,31" },
    { f: "Wie galt sein Rat in jenen Tagen?", a: ["Als hätte man das Wort Gottes befragt","Als wertlos","Als ein Scherz","Als ein Rätsel"], ref: "2. Samuel 16,23" },
    { f: "Wessen Rat wurde seinem vorgezogen?", a: ["Der Rat Husais","Der Rat Nathans","Der Rat Joabs","Der Rat Simeis"], ref: "2. Samuel 17,14" },
    { f: "Aus welcher Stadt kam Ahitophel?", a: ["Aus Gilo","Aus Gat","Aus Tekoa","Aus Rama"], ref: "2. Samuel 15,12" }
  ],
  husai: [
    { f: "Wie wird Husai genannt?", a: ["Davids Freund","Davids Bruder","Davids Schreiber","Davids Lehrer"], ref: "2. Samuel 15,37" },
    { f: "Wo begegnete er dem fliehenden David?", a: ["Auf der Höhe des Ölbergs","Am Jordan","In Jericho","Am Toten Meer"], ref: "2. Samuel 15,30-32" },
    { f: "Was schickte David ihn zu tun?", a: ["In die Stadt zurückzugehen und Ahitophels Rat zu vereiteln","Brot zu holen","Ein Schiff zu bauen","Den Tempel zu bewachen"], ref: "2. Samuel 15,34" },
    { f: "Womit verglich er David und seine Männer?", a: ["Mit einer Bärin, der man die Jungen geraubt hat","Mit müden Schafen","Mit Vögeln","Mit Ameisen"], ref: "2. Samuel 17,8" },
    { f: "Wem erzählte er von Absaloms Plänen?", a: ["Den Priestern Zadok und Abjatar","Den Philistern","Simei","Ziba"], ref: "2. Samuel 17,15" },
    { f: "Wie wurde sein Rat aufgenommen?", a: ["Besser als der Rat Ahitophels","Alle lachten darüber","Niemand hörte zu","Er wurde aufgeschrieben"], ref: "2. Samuel 17,14" }
  ],
  barsillai: [
    { f: "Wie alt war Barsillai?", a: ["Achtzig Jahre","Vierzig Jahre","Hundertzwanzig Jahre","Dreißig Jahre"], ref: "2. Samuel 19,33" },
    { f: "Wo versorgte er David?", a: ["In Mahanajim","In Bethlehem","In Jerusalem","In Hebron"], ref: "2. Samuel 19,33" },
    { f: "Was brachte er unter anderem?", a: ["Betten, Becken und Weizen","Schwerter und Schilde","Gold und Weihrauch","Pferde und Wagen"], ref: "2. Samuel 17,27-29" },
    { f: "Was bot David ihm an?", a: ["Mit nach Jerusalem zu kommen","König von Gilead zu werden","Ein Schiff","Eine Reise nach Ägypten"], ref: "2. Samuel 19,34" },
    { f: "Warum lehnte er ab?", a: ["Weil er schon so alt war","Weil er David nicht mochte","Weil er Angst vor Joab hatte","Weil er kein Pferd hatte"], ref: "2. Samuel 19,35-37" },
    { f: "Wen schickte er an seiner Stelle mit?", a: ["Kimham","Ziba","Simei","Husai"], ref: "2. Samuel 19,38" }
  ],
  simei: [
    { f: "Womit bewarf Simei David?", a: ["Mit Steinen","Mit Blumen","Mit Feigen","Mit Pfeilen"], ref: "2. Samuel 16,6" },
    { f: "Zu wessen Familie gehörte Simei?", a: ["Zum Haus Sauls","Zum Haus Isais","Zum Haus Elis","Zum Haus Aarons"], ref: "2. Samuel 16,5" },
    { f: "Wer wollte ihn dafür töten?", a: ["Abisai","Nathan","Salomo","Mephiboseth"], ref: "2. Samuel 16,9" },
    { f: "Was sagte David über den fluchenden Simei?", a: ["Lasst ihn fluchen, denn der HERR hat es ihm geboten","Nehmt ihn gefangen","Werft Steine zurück","Bringt ihn zu Absalom"], ref: "2. Samuel 16,11" },
    { f: "Was tat Simei, als David zurückkam?", a: ["Er fiel vor ihm nieder und bat um Vergebung","Er warf wieder Steine","Er versteckte sich","Er lief nach Ägypten"], ref: "2. Samuel 19,19-21" },
    { f: "Was durfte er unter Salomo nicht verlassen?", a: ["Jerusalem","Sein Zelt","Den Tempel","Ägypten"], ref: "1. Könige 2,36" }
  ],
  rizpa: [
    { f: "Wessen Nebenfrau war Rizpa gewesen?", a: ["Sauls","Davids","Salomos","Nabals"], ref: "2. Samuel 3,7" },
    { f: "Was breitete sie auf dem Felsen aus?", a: ["Sacktuch","Einen Teppich","Stroh","Ein Segel"], ref: "2. Samuel 21,10" },
    { f: "Was hielt sie Tag und Nacht von den Toten fern?", a: ["Vögel und wilde Tiere","Räuber","Regen und Wind","Neugierige Kinder"], ref: "2. Samuel 21,10" },
    { f: "Wie viele Söhne verlor sie?", a: ["Zwei","Einen","Fünf","Sieben"], ref: "2. Samuel 21,8" },
    { f: "Wann hatte ihre Wache begonnen?", a: ["Am Anfang der Ernte","Mitten im Winter","Am Passahfest","Beim Neumond"], ref: "2. Samuel 21,10" },
    { f: "Was tat David, als er davon hörte?", a: ["Er ließ die Gebeine Sauls und Jonathans begraben","Er baute ihr ein Haus","Er schickte sie fort","Er schrieb ein Lied"], ref: "2. Samuel 21,11-14" }
  ],
  gad: [
    { f: "Was war Gad?", a: ["Ein Prophet und Seher Davids","Ein König der Philister","Ein Waffenschmied","Ein Baumeister"], ref: "2. Samuel 24,11" },
    { f: "Welchen Rat gab er David, als er vor Saul floh?", a: ["Geh ins Land Juda","Bleib in Moab","Fahr über das Meer","Kämpfe gegen Saul"], ref: "1. Samuel 22,5" },
    { f: "Was hatte David getan, als Gad zu ihm kam?", a: ["Das Volk gezählt","Den Tempel gebaut","Goliath besiegt","Ein Fest gefeiert"], ref: "2. Samuel 24,10-11" },
    { f: "Wie viele Strafen legte Gad David zur Wahl vor?", a: ["Drei","Zwei","Sieben","Zehn"], ref: "2. Samuel 24,12" },
    { f: "In wessen Hand wollte David lieber fallen?", a: ["In die Hand des HERRN","In die Hand der Philister","In die Hand Joabs","In die Hand Sauls"], ref: "2. Samuel 24,14" },
    { f: "Was sollte David auf Gads Wort errichten?", a: ["Einen Altar auf der Tenne Arawnas","Einen Turm in Hebron","Eine Mauer um Gat","Ein Grab für Saul"], ref: "2. Samuel 24,18" }
  ],
  arauna: [
    { f: "Aus welchem Volk kam Arawna?", a: ["Er war ein Jebusiter","Er war ein Philister","Er war ein Moabiter","Er war ein Perser"], ref: "2. Samuel 24,16" },
    { f: "Was wollte David von ihm kaufen?", a: ["Seine Tenne","Sein Schiff","Sein Pferd","Seinen Weinberg"], ref: "2. Samuel 24,21" },
    { f: "Was bot Arawna David umsonst an?", a: ["Rinder und Brennholz","Ein Schwert","Seinen Sohn als Diener","Goldene Krüge"], ref: "2. Samuel 24,22-23" },
    { f: "Was antwortete David?", a: ["Ich will dem HERRN nichts opfern, was mich nichts kostet","Ich nehme dein Geschenk gern","Ich komme morgen wieder","Ich brauche nur das Holz"], ref: "2. Samuel 24,24" },
    { f: "Wie viel bezahlte David für Tenne und Rinder?", a: ["Fünfzig Schekel Silber","Dreißig Schekel Gold","Nichts","Tausend Schekel"], ref: "2. Samuel 24,24" },
    { f: "Was baute Salomo später an dieser Stelle?", a: ["Den Tempel","Seinen Palast","Einen Markt","Einen Hafen"], ref: "2. Chronik 3,1" }
  ],
  benaja: [
    { f: "Wo erschlug Benaja einen Löwen?", a: ["In einer Zisterne an einem Schneetag","Im Tempel","Auf einem Schiff","Im Wald von Ephraim"], ref: "2. Samuel 23,20" },
    { f: "Gegen wen kämpfte er nur mit einem Stab?", a: ["Gegen einen Ägypter mit einem Speer","Gegen einen Bären","Gegen Goliath","Gegen Joab"], ref: "2. Samuel 23,21" },
    { f: "Welche Aufgabe gab David ihm?", a: ["Er stand über der Leibwache","Er hütete die Schafe","Er führte den Chor","Er baute Schiffe"], ref: "2. Samuel 23,23" },
    { f: "Zu wem hielt er, als Adonija König werden wollte?", a: ["Zu Salomo","Zu Adonija","Zu Absalom","Zu Simei"], ref: "1. Könige 1,8" },
    { f: "Über was setzte Salomo ihn?", a: ["Über das Heer an Joabs Stelle","Über den Hafen","Über die Küche","Über die Schulen"], ref: "1. Könige 2,35" },
    { f: "Wer war sein Vater?", a: ["Jojada","Isai","Zadok","Husai"], ref: "2. Samuel 23,20" }
  ],
  zadok: [
    { f: "Welches Amt hatte Zadok?", a: ["Priester","Feldherr","Mundschenk","Schreiber"], ref: "2. Samuel 8,17" },
    { f: "Was trug er mit den Leviten aus Jerusalem, als David floh?", a: ["Die Bundeslade","Das Schwert Goliaths","Den Thron","Die Zelte"], ref: "2. Samuel 15,24" },
    { f: "Was sagte David ihm damals?", a: ["Bring die Lade Gottes in die Stadt zurück","Wirf sie in den Jordan","Bring sie nach Ägypten","Verstecke sie in einer Höhle"], ref: "2. Samuel 15,25" },
    { f: "Wen salbte er an der Quelle Gihon?", a: ["Salomo","Absalom","Adonija","Rehabeam"], ref: "1. Könige 1,38-39" },
    { f: "Woraus nahm er das Öl?", a: ["Aus einem Horn","Aus einem goldenen Becher","Aus einem Eimer","Aus einer Muschel"], ref: "1. Könige 1,39" },
    { f: "An wessen Stelle setzte Salomo ihn als Priester ein?", a: ["An die Stelle Abjatars","An die Stelle Elis","An die Stelle Nathans","An die Stelle Joabs"], ref: "1. Könige 2,35" }
  ],
  adonija: [
    { f: "Wer war Adonijas Vater?", a: ["David","Saul","Salomo","Joab"], ref: "1. Könige 1,5-6" },
    { f: "Was sagte Adonija, als David alt war?", a: ["Ich will König werden!","Ich will nach Ägypten ziehen!","Ich will Priester sein!","Ich will den Tempel bauen!"], ref: "1. Könige 1,5" },
    { f: "Wer unterstützte ihn?", a: ["Joab und Abjatar","Nathan und Zadok","Benaja und Simei","Hiram und Gad"], ref: "1. Könige 1,7" },
    { f: "Wer wurde stattdessen König?", a: ["Salomo","Absalom","Rehabeam","Mephiboseth"], ref: "1. Könige 1,39" },
    { f: "Woran hielt er sich aus Furcht vor Salomo fest?", a: ["An den Hörnern des Altars","An der Bundeslade","Am Thron","Am Stadttor"], ref: "1. Könige 1,50" },
    { f: "Wen wollte er später zur Frau haben?", a: ["Abischag, die Schunamitin","Die Königin von Saba","Michal","Rizpa"], ref: "1. Könige 2,17" }
  ],
  salomo: [
    { f: "Worum bat Salomo Gott im Traum?", a: ["Um ein verständiges Herz","Um ein langes Leben","Um Reichtum","Um den Tod seiner Feinde"], ref: "1. Könige 3,9" },
    { f: "Worüber stritten die zwei Frauen vor Salomo?", a: ["Über ein Kind","Über ein Haus","Über einen Acker","Über einen Ring"], ref: "1. Könige 3,16-27" },
    { f: "Wie lange baute Salomo am Tempel?", a: ["Sieben Jahre","Ein Jahr","Vierzig Jahre","Drei Jahre"], ref: "1. Könige 6,38" },
    { f: "Von wo ließ sich Salomo Zedernholz liefern?", a: ["Vom Libanon","Vom Sinai","Aus Ägypten","Vom Karmel"], ref: "1. Könige 5,20" },
    { f: "Wer war Salomos Mutter?", a: ["Bathseba","Abigail","Michal","Hanna"], ref: "2. Samuel 12,24" },
    { f: "Zu welchem Tier soll der Faule nach den Sprüchen Salomos gehen?", a: ["Zur Ameise","Zur Biene","Zum Löwen","Zum Adler"], ref: "Sprüche 6,6; Sprüche 1,1" }
  ],
  zweimuetter: [
    { f: "Worüber stritten die beiden Frauen vor Salomo?", a: ["Wem das lebende Kind gehört","Wem ein Haus gehört","Wer älter ist","Wer Brot gestohlen hat"], ref: "1. Könige 3,22" },
    { f: "Wo wohnten die beiden Frauen?", a: ["Im selben Haus","In zwei Städten","Im Tempel","In Zelten am Jordan"], ref: "1. Könige 3,17" },
    { f: "Was ließ Salomo holen?", a: ["Ein Schwert","Einen Arzt","Einen Brief","Eine Waage"], ref: "1. Könige 3,24" },
    { f: "Was sagte die richtige Mutter?", a: ["Gebt ihr das lebende Kind, tötet es nur nicht!","Teilt es ruhig!","Ich will lieber Gold!","Fragt den Priester!"], ref: "1. Könige 3,26" },
    { f: "Wer war bei ihnen im Haus, als es geschah?", a: ["Niemand sonst","Ihre Männer","Zwei Knechte","Ein Priester"], ref: "1. Könige 3,18" },
    { f: "Was sah ganz Israel nach diesem Urteil?", a: ["Dass Gottes Weisheit in Salomo war","Dass Salomo reich war","Dass der Tempel fertig war","Dass Krieg kommen würde"], ref: "1. Könige 3,28" }
  ],
  hiram: [
    { f: "Von welcher Stadt war Hiram König?", a: ["Von Tyrus","Von Gat","Von Ninive","Von Damaskus"], ref: "1. Könige 5,15" },
    { f: "Mit wem war er zeitlebens befreundet?", a: ["Mit David","Mit Saul","Mit Samuel","Mit Goliath"], ref: "1. Könige 5,15" },
    { f: "Welches Holz lieferte er Salomo?", a: ["Zedern und Zypressen","Eichen und Buchen","Palmen und Feigen","Birken und Tannen"], ref: "1. Könige 5,22" },
    { f: "Wie kam das Holz zu Salomo?", a: ["In Flößen über das Meer","Auf Kamelen","Auf dem Rücken von Eseln","In Wagen aus Eisen"], ref: "1. Könige 5,23" },
    { f: "Was gab Salomo ihm dafür?", a: ["Weizen und Öl","Schwerter","Pferde aus Ägypten","Edelsteine"], ref: "1. Könige 5,25" },
    { f: "Was gefiel Hiram an zwanzig Städten nicht, die Salomo ihm gab?", a: ["Die Städte selbst, er nannte sie Kabul","Ihre Mauern waren rot","Sie lagen im Meer","Sie waren voller Löwen"], ref: "1. Könige 9,11-13" }
  ],
  saba: [
    { f: "Womit wollte die Königin von Saba Salomo prüfen?", a: ["Mit Rätseln","Mit einem Kampf","Mit einem Rennen","Mit Musik"], ref: "1. Könige 10,1" },
    { f: "Welche Tiere trugen die Schätze der Königin von Saba?", a: ["Kamele","Elefanten","Esel","Pferde"], ref: "1. Könige 10,2" },
    { f: "Wie viele ihrer Fragen konnte Salomo beantworten?", a: ["Alle","Keine","Drei","Die Hälfte"], ref: "1. Könige 10,3" },
    { f: "Was sagte die Königin von Saba über Salomos Weisheit?", a: ["Nicht die Hälfte sei ihr berichtet worden","Sie habe mehr erwartet","Ihre eigene sei größer","Sie sei nur ein Gerücht"], ref: "1. Könige 10,7" },
    { f: "Wie viel Gold gab die Königin von Saba Salomo?", a: ["120 Talente","7 Talente","30 Silberlinge","12 Talente"], ref: "1. Könige 10,10" },
    { f: "Wen lobte die Königin von Saba für Salomos Königtum?", a: ["Den HERRN, seinen Gott","Den Pharao","Die Sonne","Salomos Vater"], ref: "1. Könige 10,9" }
  ],
  ahija: [
    { f: "Was tat Ahija mit seinem neuen Mantel?", a: ["Er zerriss ihn in zwölf Stücke","Er schenkte ihn dem König","Er verbrannte ihn","Er verkaufte ihn"], ref: "1. Könige 11,30" },
    { f: "Wie viele Stücke durfte Jerobeam nehmen?", a: ["Zehn","Eins","Zwölf","Sechs"], ref: "1. Könige 11,31" },
    { f: "Aus welchem Ort kam er?", a: ["Aus Silo","Aus Bethel","Aus Hebron","Aus Tekoa"], ref: "1. Könige 11,29" },
    { f: "Was konnte er im Alter nicht mehr?", a: ["Sehen","Gehen","Hören","Sprechen"], ref: "1. Könige 14,4" },
    { f: "Wer kam verkleidet zu ihm?", a: ["Die Frau Jerobeams","König Saul","Die Königin von Saba","Isebel"], ref: "1. Könige 14,2-6" },
    { f: "Woran merkte er, wer kam?", a: ["Der HERR hatte es ihm gesagt","Er erkannte ihre Kleider","Ein Knecht verriet es","Er kannte ihr Pferd"], ref: "1. Könige 14,5" }
  ],
  rehabeam: [
    { f: "Wer war Rehabeams Vater?", a: ["Salomo","David","Jerobeam","Asa"], ref: "1. Könige 11,43" },
    { f: "Worum bat ihn das Volk?", a: ["Das schwere Joch leichter zu machen","Einen neuen Tempel zu bauen","Krieg zu führen","Mehr Pferde zu kaufen"], ref: "1. Könige 12,4" },
    { f: "Auf wessen Rat hörte er?", a: ["Auf den der jungen Männer","Auf den der Ältesten","Auf den des Propheten Ahija","Auf den seiner Mutter"], ref: "1. Könige 12,8" },
    { f: "Wie lange sollte das Volk auf seine Antwort warten?", a: ["Drei Tage","Einen Monat","Sieben Jahre","Eine Stunde"], ref: "1. Könige 12,5" },
    { f: "Wie viele Stämme fielen von ihm ab?", a: ["Zehn","Zwei","Fünf","Sieben"], ref: "1. Könige 11,31" },
    { f: "Was nahm der König von Ägypten aus Jerusalem mit?", a: ["Die goldenen Schilde Salomos","Die Bundeslade","Den Ölberg","Die Tore"], ref: "1. Könige 14,25-26" }
  ],
  jerobeam: [
    { f: "Über welches Reich wurde Jerobeam König?", a: ["Über das Nordreich Israel","Über Juda","Über Edom","Über Tyrus"], ref: "1. Könige 12,20" },
    { f: "Was ließ er anfertigen, damit das Volk nicht nach Jerusalem zog?", a: ["Zwei goldene Kälber","Eine neue Bundeslade","Ein großes Schiff","Zwei silberne Löwen"], ref: "1. Könige 12,28" },
    { f: "Wo stellte er sie auf?", a: ["In Bethel und Dan","In Hebron und Gaza","In Jericho und Ai","In Silo und Rama"], ref: "1. Könige 12,29" },
    { f: "Was verdorrte, als er den Mann Gottes ergreifen lassen wollte?", a: ["Seine Hand","Sein Feld","Sein Weinstock","Sein Zepter"], ref: "1. Könige 13,4" },
    { f: "Wer sagte ihm vorher, dass er König wird?", a: ["Der Prophet Ahija","Der Prophet Elia","Die Königin von Saba","Der Priester Zadok"], ref: "1. Könige 11,29-31" },
    { f: "Wohin floh er vor Salomo?", a: ["Nach Ägypten","Nach Babel","Nach Tyrus","Nach Moab"], ref: "1. Könige 11,40" }
  ],
  manngottes: [
    { f: "Wogegen rief der Mann Gottes in Bethel?", a: ["Gegen den Altar","Gegen die Stadtmauer","Gegen den Fluss","Gegen die Hirten"], ref: "1. Könige 13,2" },
    { f: "Welchen künftigen König nannte er mit Namen?", a: ["Josia","Hiskia","Kyrus","Asa"], ref: "1. Könige 13,2" },
    { f: "Was geschah mit dem Altar?", a: ["Er riss auseinander","Er wurde zu Gold","Er schwebte","Er blühte"], ref: "1. Könige 13,5" },
    { f: "Was hatte Gott ihm in Bethel verboten?", a: ["Zu essen und zu trinken","Zu sprechen","Zu schlafen","Zu beten"], ref: "1. Könige 13,9" },
    { f: "Wer überredete ihn mit einer Lüge umzukehren?", a: ["Ein alter Prophet","Ein junger Soldat","Jerobeams Frau","Ein Händler"], ref: "1. Könige 13,11-18" },
    { f: "Welches Tier begegnete ihm auf dem Heimweg?", a: ["Ein Löwe","Ein Bär","Eine Schlange","Ein Wolf"], ref: "1. Könige 13,24" }
  ],
  asa: [
    { f: "Über welches Reich war Asa König?", a: ["Über Juda","Über das Nordreich","Über Syrien","Über Edom"], ref: "1. Könige 15,9" },
    { f: "Was schaffte Asa im Land ab?", a: ["Die Götzen","Die Pferde","Den Handel","Die Musik"], ref: "1. Könige 15,12" },
    { f: "Gegen wen kämpfte er mit Gottes Hilfe?", a: ["Gegen Serach, den Kuschiter","Gegen Goliath","Gegen Nebukadnezar","Gegen Sisera"], ref: "2. Chronik 14,8-11" },
    { f: "Was betete Asa vor der Schlacht?", a: ["Hilf uns, HERR, unser Gott, denn wir verlassen uns auf dich!","Gib uns mehr Pferde!","Lass es regnen!","Lass uns fliehen!"], ref: "2. Chronik 14,10" },
    { f: "Wen setzte er ab, weil sie ein Götzenbild gemacht hatte?", a: ["Maacha","Isebel","Athalja","Michal"], ref: "1. Könige 15,13" },
    { f: "Woran litt er im Alter?", a: ["An kranken Füßen","An Blindheit","An Fieber","An einer lahmen Hand"], ref: "2. Chronik 16,12" }
  ],
  elia: [
    { f: "Welche Vögel brachten Elia Brot und Fleisch?", a: ["Raben","Tauben","Adler","Sperlinge"], ref: "1. Könige 17,6" },
    { f: "An welchem Bach verbarg sich Elia?", a: ["Am Bach Krit","Am Bach Kidron","Am Bach Kison","Am Bach Jabbok"], ref: "1. Könige 17,5" },
    { f: "Auf welchem Berg trat Elia gegen die Propheten Baals an?", a: ["Karmel","Sinai","Tabor","Ararat"], ref: "1. Könige 18,19-20" },
    { f: "Unter welchem Strauch wünschte sich Elia den Tod?", a: ["Unter einem Ginsterstrauch","Unter einem Rosenstrauch","Unter einem Weinstock","Unter einem Feigenbaum"], ref: "1. Könige 19,4" },
    { f: "Worin redete Gott am Berg Horeb mit Elia?", a: ["In einem sanften Säuseln","Im Erdbeben","Im Sturm","Im Feuer"], ref: "1. Könige 19,11-12" },
    { f: "Wie kam Elia in den Himmel?", a: ["Im Sturmwind","Auf einer Leiter","Auf einer Wolke mit zwei Engeln","Auf einem Adler"], ref: "2. Könige 2,11" }
  ],
  zarpat: [
    { f: "Welcher Prophet kam zur Witwe von Zarpat?", a: ["Elia","Elisa","Jona","Samuel"], ref: "1. Könige 17,8-10" },
    { f: "Was tat die Witwe von Zarpat, als der Prophet sie traf?", a: ["Sie sammelte Holz","Sie mahlte Korn","Sie molk Ziegen","Sie wusch Kleider"], ref: "1. Könige 17,10" },
    { f: "Worum bat der Prophet die Witwe zuerst?", a: ["Um etwas Wasser","Um ein Bett","Um Geld","Um einen Esel"], ref: "1. Könige 17,10" },
    { f: "Was hatte die Witwe noch in ihrem Krug?", a: ["Ein wenig Öl","Ein wenig Wein","Ein wenig Honig","Ein wenig Milch"], ref: "1. Könige 17,12" },
    { f: "Was geschah später mit dem Sohn der Witwe?", a: ["Er starb und wurde wieder lebendig","Er wurde König","Er ging verloren","Er wurde Prophet"], ref: "1. Könige 17,17-22" },
    { f: "Zu welchem Gebiet gehörte Zarpat?", a: ["Zu Zidon","Zu Juda","Zu Moab","Zu Ägypten"], ref: "1. Könige 17,9" }
  ],
  ahab: [
    { f: "Wie hieß Ahabs Frau?", a: ["Isebel","Bathseba","Hulda","Athalja"], ref: "1. Könige 16,31" },
    { f: "Welchem Götzen diente Ahab?", a: ["Baal","Dagon","Artemis","Zeus"], ref: "1. Könige 16,31" },
    { f: "Was wollte Ahab aus Nabots Weinberg machen?", a: ["Einen Gemüsegarten","Einen Palast","Einen Friedhof","Einen Teich"], ref: "1. Könige 21,2" },
    { f: "Warum gab Nabot Ahab den Weinberg nicht?", a: ["Er war das Erbe seiner Väter","Er war schon verkauft","Er war zu klein","Er gehörte dem Tempel"], ref: "1. Könige 21,3" },
    { f: "Welcher Prophet stellte Ahab zur Rede?", a: ["Elia","Nathan","Jona","Haggai"], ref: "1. Könige 21,17-20" },
    { f: "Was tat Ahab, als er Gottes Urteil hörte?", a: ["Er zerriss seine Kleider und fastete","Er lachte laut","Er floh nach Ägypten","Er baute einen Turm"], ref: "1. Könige 21,27" }
  ],
  isebel: [
    { f: "Mit wem war Isebel verheiratet?", a: ["Mit Ahab","Mit Asa","Mit Jehu","Mit Omri"], ref: "1. Könige 16,31" },
    { f: "Woher kam sie?", a: ["Aus dem Land der Zidonier","Aus Ägypten","Aus Moab","Aus Persien"], ref: "1. Könige 16,31" },
    { f: "Wen wollte sie nach dem Tag am Karmel umbringen lassen?", a: ["Elia","Elisa","Obadja","Micha"], ref: "1. Könige 19,2" },
    { f: "Wessen Weinberg verschaffte sie ihrem Mann durch eine Lüge?", a: ["Den Weinberg Nabots","Den Weinberg Noahs","Den Weinberg Salomos","Den Weinberg Obadjas"], ref: "1. Könige 21,7-15" },
    { f: "Womit versiegelte sie ihre falschen Briefe?", a: ["Mit dem Siegel Ahabs","Mit Wachs und Blut","Mit einem Goldring aus Tyrus","Mit gar nichts"], ref: "1. Könige 21,8" },
    { f: "Wer von ihren Verfolgten versteckte sich in Höhlen?", a: ["Hundert Propheten des HERRN","Zehn Könige","Ihre Söhne","Vier Händler"], ref: "1. Könige 18,4" }
  ],
  obadjah: [
    { f: "Über was war Obadja gesetzt?", a: ["Über das Haus Ahabs","Über den Tempel","Über das Heer Judas","Über den Hafen"], ref: "1. Könige 18,3" },
    { f: "Wie viele Propheten versteckte er?", a: ["Hundert","Sieben","Zwölf","Vierzig"], ref: "1. Könige 18,4" },
    { f: "Wo versteckte er sie?", a: ["In zwei Höhlen","In einem Schiff","Im Palastkeller","Unter dem Altar"], ref: "1. Könige 18,4" },
    { f: "Womit versorgte er sie?", a: ["Mit Brot und Wasser","Mit Fleisch und Wein","Mit Honig und Milch","Mit Fisch und Öl"], ref: "1. Könige 18,4" },
    { f: "Was suchte er mit Ahab im Land?", a: ["Gras für Pferde und Maultiere","Gold","Entlaufene Schafe","Neue Soldaten"], ref: "1. Könige 18,5" },
    { f: "Wen traf er unterwegs?", a: ["Elia","Elisa","Jona","Naeman"], ref: "1. Könige 18,7" }
  ],
  naboth: [
    { f: "Was besaß Nabot?", a: ["Einen Weinberg","Ein Schiff","Eine Mühle","Eine Herde Kamele"], ref: "1. Könige 21,1" },
    { f: "In welcher Stadt lag sein Besitz?", a: ["In Jesreel","In Jerusalem","In Jericho","In Joppe"], ref: "1. Könige 21,1" },
    { f: "Was wollte Ahab daraus machen?", a: ["Einen Gemüsegarten","Einen Tempel","Einen Pferdestall","Einen Teich"], ref: "1. Könige 21,2" },
    { f: "Warum verkaufte Nabot nicht?", a: ["Es war das Erbe seiner Väter","Der Preis war zu niedrig","Er wollte ihn verschenken","Er hatte Angst vor Regen"], ref: "1. Könige 21,3" },
    { f: "Was tat Ahab nach Nabots Antwort?", a: ["Er legte sich aufs Bett und aß nichts","Er feierte ein Fest","Er ging auf die Jagd","Er weihte einen Altar"], ref: "1. Könige 21,4" },
    { f: "Wer sagte Ahab Gottes Gericht wegen Nabot an?", a: ["Elia","Jesaja","Samuel","Nathan"], ref: "1. Könige 21,17-19" }
  ],
  michajimla: [
    { f: "Wie viele Propheten sagten Ahab, was er hören wollte?", a: ["Etwa vierhundert","Vier","Zwölf","Siebzig"], ref: "1. Könige 22,6" },
    { f: "Warum hasste Ahab Micha?", a: ["Weil er ihm nichts Gutes weissagte","Weil er arm war","Weil er aus Juda kam","Weil er sang"], ref: "1. Könige 22,8" },
    { f: "Was sagte Micha, als er sich anpassen sollte?", a: ["Was der HERR mir sagt, das will ich reden","Ich sage lieber nichts","Ich frage erst den König","Ich habe es vergessen"], ref: "1. Könige 22,14" },
    { f: "Wie sah Micha das Volk Israel?", a: ["Wie Schafe, die keinen Hirten haben","Wie Löwen auf der Jagd","Wie Sterne am Himmel","Wie Bäume am Wasser"], ref: "1. Könige 22,17" },
    { f: "Was tat Zedekia mit Micha?", a: ["Er schlug ihn auf den Backen","Er schenkte ihm Gold","Er umarmte ihn","Er befreite ihn"], ref: "1. Könige 22,24" },
    { f: "Wohin ließ Ahab ihn bringen?", a: ["Ins Gefängnis bei Brot und Wasser","In den Tempel","Nach Ägypten","Auf ein Schiff"], ref: "1. Könige 22,27" }
  ],
  josaphat: [
    { f: "Über welches Reich herrschte Josaphat?", a: ["Juda","Moab","Ägypten","Aram"], ref: "2. Chronik 17,1-2; 2. Chronik 20,3" },
    { f: "Wozu rief Josaphat ganz Juda auf, als Feinde kamen?", a: ["Zu einem Fasten","Zu einem Fest","Zur Flucht","Zum Mauerbau"], ref: "2. Chronik 20,3" },
    { f: "Was betete Josaphat, als er nicht weiterwusste?", a: ["Unsere Augen sind auf dich gerichtet","Gib uns mehr Streitwagen","Mach uns unsichtbar","Schick uns nach Hause"], ref: "2. Chronik 20,12" },
    { f: "Wen stellte Josaphat vor die gerüsteten Männer?", a: ["Sänger","Reiter","Bogenschützen","Kinder"], ref: "2. Chronik 20,21" },
    { f: "Wie lange plünderte Josaphats Volk die Beute?", a: ["Drei Tage","Einen Tag","Sieben Tage","Einen Monat"], ref: "2. Chronik 20,25" },
    { f: "Wie nannte man das Tal, in dem Josaphats Volk Gott lobte?", a: ["Lobetal","Totental","Tränental","Eichental"], ref: "2. Chronik 20,26" }
  ],
  elisa: [
    { f: "Was tat Elisa, als Elia ihn fand?", a: ["Er pflügte mit Rindern","Er fischte","Er hütete Schafe","Er schrieb ein Buch"], ref: "1. Könige 19,19" },
    { f: "Worum bat Elisa, bevor Elia von ihm genommen wurde?", a: ["Um einen zweifachen Anteil an seinem Geist","Um seinen Stab","Um sein Haus","Um viel Gold"], ref: "2. Könige 2,9" },
    { f: "Womit bezahlte eine Witwe durch Elisas Hilfe ihre Schulden?", a: ["Mit Öl","Mit Mehl","Mit Wein","Mit Wolle"], ref: "2. Könige 4,2-7" },
    { f: "Was ließ Elisa im Jordan schwimmen?", a: ["Ein Eisen","Einen Stein","Ein Schwert","Einen goldenen Ring"], ref: "2. Könige 6,6" },
    { f: "Was sah der Diener Elisas auf dem Berg, als Gott ihm die Augen öffnete?", a: ["Feurige Rosse und Streitwagen","Eine goldene Stadt","Zwölf Löwen","Einen Regenbogen"], ref: "2. Könige 6,17" },
    { f: "Wie hieß der Diener Elisas?", a: ["Gehasi","Baruch","Ziba","Obadja"], ref: "2. Könige 4,12" }
  ],
  witweoel: [
    { f: "Bei wem suchte die Witwe Hilfe?", a: ["Bei Elisa","Bei Elia","Bei Ahab","Bei Jesaja"], ref: "2. Könige 4,1" },
    { f: "Wen wollte ihr Gläubiger mitnehmen?", a: ["Ihre zwei Söhne","Ihre Mutter","Ihren Esel","Ihre Tochter"], ref: "2. Könige 4,1" },
    { f: "Was hatte sie noch im Haus?", a: ["Einen Krug Öl","Einen Sack Mehl","Eine Schale Gold","Zwei Fische"], ref: "2. Könige 4,2" },
    { f: "Was sollte sie sich von den Nachbarn ausleihen?", a: ["Leere Gefäße","Decken","Geld","Eine Leiter"], ref: "2. Könige 4,3" },
    { f: "Wann hörte das Öl auf zu fließen?", a: ["Als kein Gefäß mehr da war","Als es Abend wurde","Als der Gläubiger kam","Nach einer Stunde"], ref: "2. Könige 4,6" },
    { f: "Was sollte sie mit dem Öl tun?", a: ["Es verkaufen und die Schuld bezahlen","Es ins Meer gießen","Es Elisa schenken","Es dem König bringen"], ref: "2. Könige 4,7" }
  ],
  sunem: [
    { f: "Welcher Prophet kehrte oft bei der Schunamitin ein?", a: ["Elisa","Elia","Jesaja","Nathan"], ref: "2. Könige 4,8" },
    { f: "Was richtete die Schunamitin mit ihrem Mann für den Propheten ein?", a: ["Ein Obergemach","Einen Garten","Einen Stall","Einen Altar"], ref: "2. Könige 4,10" },
    { f: "Was stellten sie dem Propheten außer Bett, Tisch und Stuhl hinein?", a: ["Einen Leuchter","Einen Spiegel","Eine Harfe","Eine Truhe"], ref: "2. Könige 4,10" },
    { f: "Was verhieß der Prophet der Schunamitin?", a: ["Einen Sohn","Viel Gold","Ein neues Haus","Einen Sieg"], ref: "2. Könige 4,16" },
    { f: "Worüber klagte ihr Sohn auf dem Feld?", a: ["Über seinen Kopf","Über seinen Fuß","Über seine Hand","Über seine Augen"], ref: "2. Könige 4,19" },
    { f: "Wie oft nieste der Junge, bevor er die Augen öffnete?", a: ["Siebenmal","Einmal","Dreimal","Zwölfmal"], ref: "2. Könige 4,35" }
  ],
  maedchen: [
    { f: "Wer hatte das Mädchen aus Israel weggeführt?", a: ["Streifscharen der Aramäer","Kaufleute aus Ägypten","Soldaten aus Babel","Hirten aus Midian"], ref: "2. Könige 5,2" },
    { f: "Bei wem diente das Mädchen?", a: ["Bei der Frau Naemans","Bei der Königin von Saba","Bei der Tochter des Pharao","Bei Isebel"], ref: "2. Könige 5,2" },
    { f: "Zu wem sollte Naeman nach dem Wunsch des Mädchens gehen?", a: ["Zu dem Propheten in Samaria","Zum König von Ägypten","Zu den Ärzten in Babel","Zum Priester in Silo"], ref: "2. Könige 5,3" },
    { f: "Wovon sollte Naeman nach dem Wunsch des Mädchens frei werden?", a: ["Von seinem Aussatz","Von seiner Blindheit","Von seinem Fieber","Von seinen Schulden"], ref: "2. Könige 5,3" },
    { f: "Wem erzählte Naeman, was das Mädchen gesagt hatte?", a: ["Seinem Herrn, dem König","Seinem Koch","Seinem Bruder","Dem Propheten Jona"], ref: "2. Könige 5,4" },
    { f: "Welche Stellung hatte der Mann, in dessen Haus das Mädchen diente?", a: ["Er war Heerführer","Er war König","Er war Mundschenk","Er war Priester"], ref: "2. Könige 5,1" }
  ],
  naeman: [
    { f: "Welche Stellung hatte Naeman?", a: ["Heerführer des Königs von Aram","König von Moab","Mundschenk des Pharao","Priester in Silo"], ref: "2. Könige 5,1" },
    { f: "An welcher Krankheit litt Naeman?", a: ["Aussatz","Blindheit","Lähmung","Fieber"], ref: "2. Könige 5,1" },
    { f: "Wer richtete Naeman Elisas Anweisung aus?", a: ["Ein Bote","Ein Engel","Der König","Ein Kind"], ref: "2. Könige 5,10" },
    { f: "Wie reagierte Naeman zuerst auf Elisas Anweisung?", a: ["Er wurde zornig","Er lachte","Er tanzte","Er weinte"], ref: "2. Könige 5,11" },
    { f: "Wer überredete Naeman, doch in den Fluss zu steigen?", a: ["Seine Knechte","Seine Frau","Der König","Elisas Mutter"], ref: "2. Könige 5,13" },
    { f: "Was wollte Naeman aus Israel mitnehmen?", a: ["Erde","Wasser","Wein","Steine"], ref: "2. Könige 5,17" }
  ],
  gehasi: [
    { f: "Wessen Diener war Gehasi?", a: ["Elisas","Elias","Naemans","Hiskias"], ref: "2. Könige 4,12" },
    { f: "Was sollte er auf das tote Kind der Schunamitin legen?", a: ["Elisas Stab","Elisas Mantel","Ein Buch","Einen Stein"], ref: "2. Könige 4,29" },
    { f: "Wem lief er heimlich nach, um Geschenke zu bekommen?", a: ["Naeman","Ahab","Jehu","Obadja"], ref: "2. Könige 5,20-21" },
    { f: "Was ließ er sich geben?", a: ["Zwei Talente Silber und zwei Festgewänder","Zehn Pferde","Eine Krone","Sieben Kamele"], ref: "2. Könige 5,22-23" },
    { f: "Was sagte er, als Elisa ihn fragte, woher er kommt?", a: ["Dein Knecht ist weder hierhin noch dorthin gegangen","Ich war bei Naeman","Ich war am Jordan","Ich war beten"], ref: "2. Könige 5,25" },
    { f: "Was bekam er zur Strafe?", a: ["Den Aussatz Naemans","Eine lahme Hand","Hausarrest","Blinde Augen"], ref: "2. Könige 5,27" }
  ],
  aussaetzige: [
    { f: "Wo saßen die vier Männer?", a: ["Vor dem Stadttor","Im Tempel","Auf einem Berg","Am Meer"], ref: "2. Könige 7,3" },
    { f: "Was herrschte in Samaria?", a: ["Eine Hungersnot","Ein großes Fest","Hochwasser","Schnee"], ref: "2. Könige 7,4" },
    { f: "In wessen Lager gingen sie?", a: ["In das der Aramäer","In das der Philister","In das der Ägypter","In das der Assyrer"], ref: "2. Könige 7,4-5" },
    { f: "Warum war das Lager leer?", a: ["Der HERR hatte das Heer ein Getöse hören lassen","Alle waren krank","Es war Sabbat","Ein Feuer hatte es zerstört"], ref: "2. Könige 7,6-7" },
    { f: "Was sagten sie zueinander, nachdem sie gegessen hatten?", a: ["Das ist ein Tag guter Botschaft, wir dürfen nicht schweigen","Wir erzählen es niemandem","Wir bleiben für immer hier","Wir gehen nach Ägypten"], ref: "2. Könige 7,9" },
    { f: "Wem brachten sie die Nachricht?", a: ["Den Torhütern der Stadt","Dem König von Aram","Naeman","Den Priestern in Bethel"], ref: "2. Könige 7,10" }
  ],
  jehu: [
    { f: "Was tat ein Prophetenjünger mit Jehu?", a: ["Er salbte ihn zum König","Er heilte ihn","Er taufte ihn","Er weckte ihn"], ref: "2. Könige 9,6" },
    { f: "Woran erkannte der Wächter Jehu schon von Weitem?", a: ["An seinem rasenden Fahren","An seiner Krone","An seinem Lied","An seinem weißen Pferd"], ref: "2. Könige 9,20" },
    { f: "Was legten seine Männer für ihn auf die Stufen?", a: ["Ihre Kleider","Blumen","Einen Teppich aus Purpur","Palmzweige"], ref: "2. Könige 9,13" },
    { f: "Wessen Haus sollte er richten?", a: ["Das Haus Ahabs","Das Haus Davids","Das Haus Elis","Das Haus Labans"], ref: "2. Könige 9,7" },
    { f: "Wessen Verehrung rottete er in Israel aus?", a: ["Die des Baal","Die der Sonne","Die der goldenen Kälber","Die der Schlange"], ref: "2. Könige 10,28" },
    { f: "Wovon ließ er trotzdem nicht ab?", a: ["Von den goldenen Kälbern in Bethel und Dan","Vom Krieg gegen Ägypten","Vom Bau eines Turmes","Vom Weintrinken"], ref: "2. Könige 10,29" }
  ],
  jonadab: [
    { f: "Was gebot Jonadab seinen Nachkommen?", a: ["Niemals Wein zu trinken","Niemals zu singen","Niemals Fleisch zu essen","Niemals zu reiten"], ref: "Jeremia 35,6" },
    { f: "Worin sollten sie wohnen?", a: ["In Zelten","In Türmen","In Höhlen","In Steinhäusern"], ref: "Jeremia 35,7" },
    { f: "Wer stellte ihnen Krüge voll Wein vor?", a: ["Jeremia","Jesaja","Jehu","Daniel"], ref: "Jeremia 35,5" },
    { f: "Was antworteten sie?", a: ["Wir trinken keinen Wein","Nur ein wenig","Morgen vielleicht","Zuerst das Brot"], ref: "Jeremia 35,6" },
    { f: "Zu wem stieg Jonadab einst auf den Wagen?", a: ["Zu Jehu","Zu Ahab","Zu Naeman","Zu Elia"], ref: "2. Könige 10,15-16" },
    { f: "Wofür stellte Gott die Rechabiter als Vorbild hin?", a: ["Dass sie dem Gebot ihres Vaters gehorchten","Dass sie reich waren","Dass sie Häuser bauten","Dass sie gut kämpften"], ref: "Jeremia 35,14-16" }
  ],
  athalja: [
    { f: "Wessen Mutter war Athalja?", a: ["Ahasjas","Josias","Salomos","Hiskias"], ref: "2. Könige 11,1" },
    { f: "Was tat sie, als ihr Sohn tot war?", a: ["Sie wollte alle königlichen Nachkommen umbringen","Sie floh nach Ägypten","Sie baute einen Tempel","Sie wurde Prophetin"], ref: "2. Könige 11,1" },
    { f: "Wer entging ihr?", a: ["Joas","Josia","Asa","Manasse"], ref: "2. Könige 11,2" },
    { f: "Wie lange herrschte sie, bevor Joas gekrönt wurde?", a: ["Sechs Jahre","Vierzig Jahre","Drei Monate","Zwölf Jahre"], ref: "2. Könige 11,3-4" },
    { f: "Was rief sie, als sie den neuen König sah?", a: ["Verrat! Verrat!","Es lebe der König!","Friede sei mit euch!","Helft mir auf!"], ref: "2. Könige 11,14" },
    { f: "Wo stand der junge König, als sie ihn sah?", a: ["An der Säule im Tempel","Am Stadttor","Auf der Mauer","Im Palastgarten"], ref: "2. Könige 11,14" }
  ],
  joscheba: [
    { f: "Wen rettete Joscheba vor dem Tod?", a: ["Den kleinen Joas","Den kleinen David","Den kleinen Mose","Den kleinen Josia"], ref: "2. Könige 11,2" },
    { f: "Wer wollte alle königlichen Nachkommen umbringen?", a: ["Athalja","Isebel","Herodes","Haman"], ref: "2. Könige 11,1" },
    { f: "Wie war Joscheba mit König Ahasja verwandt?", a: ["Sie war seine Schwester","Sie war seine Mutter","Sie war seine Tochter","Sie war seine Frau"], ref: "2. Könige 11,2" },
    { f: "Wen versteckte Joscheba zusammen mit dem Kind?", a: ["Seine Amme","Seinen Bruder","Seinen Lehrer","Seinen Hund"], ref: "2. Könige 11,2" },
    { f: "Wie lange blieb das Kind versteckt?", a: ["Sechs Jahre","Sechs Tage","Drei Monate","Zwanzig Jahre"], ref: "2. Könige 11,3" },
    { f: "Mit wem war Joscheba verheiratet?", a: ["Mit dem Priester Jojada","Mit dem Propheten Elisa","Mit König Ahab","Mit dem Schreiber Schaphan"], ref: "2. Chronik 22,11" }
  ],
  jojada: [
    { f: "Wen setzte Jojada zum König ein?", a: ["Joas","David","Hiskia","Rehabeam"], ref: "2. Könige 11,12" },
    { f: "Was war Jojadas Aufgabe?", a: ["Er war Priester","Er war Hauptmann","Er war Winzer","Er war Prophet in Bethel"], ref: "2. Könige 11,9" },
    { f: "Was setzte er dem Jungen auf?", a: ["Die Krone","Einen Helm","Einen Turban","Einen Kranz aus Blumen"], ref: "2. Könige 11,12" },
    { f: "Was stellte er für das Geld zum Tempelbau auf?", a: ["Eine Lade mit einem Loch im Deckel","Einen goldenen Krug","Einen Wagen","Einen Tisch"], ref: "2. Könige 12,10" },
    { f: "Mit wem war er verheiratet?", a: ["Mit Joscheba","Mit Athalja","Mit Hulda","Mit Isebel"], ref: "2. Chronik 22,11" },
    { f: "Wo wurde er begraben?", a: ["Bei den Königen in der Stadt Davids","In Ägypten","In Bethel","Auf dem Berg Karmel"], ref: "2. Chronik 24,16" }
  ],
  joas: [
    { f: "Wie alt war Joas, als er König wurde?", a: ["Sieben Jahre","Zwölf Jahre","Dreißig Jahre","Zwei Jahre"], ref: "2. Könige 12,1" },
    { f: "Wo wurde Joas als kleines Kind versteckt?", a: ["Im Haus des HERRN","In einer Höhle","In einem Schiff","In Ägypten"], ref: "2. Könige 11,3" },
    { f: "Welcher Priester machte Joas zum König?", a: ["Jojada","Eli","Aaron","Zacharias"], ref: "2. Könige 11,9-12" },
    { f: "Was rief das Volk, als Joas gekrönt wurde?", a: ["Es lebe der König!","Fort mit ihm!","Wo ist Athalja?","Friede sei mit uns!"], ref: "2. Könige 11,12" },
    { f: "Was ließ Joas ausbessern?", a: ["Das Haus des HERRN","Die Stadtmauer von Jericho","Die Streitwagen","Den Königsthron"], ref: "2. Könige 12,5-6" },
    { f: "Worin sammelte man unter Joas das Geld für die Arbeiten?", a: ["In einer Lade mit Loch im Deckel","In großen Krügen","In Säcken am Tor","In einem Brunnen"], ref: "2. Könige 12,10" }
  ],
  sacharjaj: [
    { f: "Wer war Sacharjas Vater?", a: ["Jojada, der Priester","Joas, der König","Amos, der Hirte","Iddo, der Seher"], ref: "2. Chronik 24,20" },
    { f: "Was kam über ihn, bevor er redete?", a: ["Der Geist Gottes","Große Angst","Ein Regen","Ein tiefer Schlaf"], ref: "2. Chronik 24,20" },
    { f: "Was warf er dem Volk vor?", a: ["Dass sie die Gebote des HERRN übertreten","Dass sie zu wenig arbeiten","Dass sie zu laut singen","Dass sie Ägypten lieben"], ref: "2. Chronik 24,20" },
    { f: "Welcher König ließ ihn töten?", a: ["Joas","David","Hiskia","Josia"], ref: "2. Chronik 24,21-22" },
    { f: "Wo geschah das?", a: ["Im Vorhof am Haus des HERRN","Am Jordan","Auf dem Ölberg","In Samaria"], ref: "2. Chronik 24,21" },
    { f: "Was hatte der König vergessen?", a: ["Die Güte, die Jojada ihm erwiesen hatte","Seinen eigenen Namen","Den Weg nach Jerusalem","Das Passahfest"], ref: "2. Chronik 24,22" }
  ],
  amazja: [
    { f: "Über welches Reich war Amazja König?", a: ["Über Juda","Über das Nordreich","Über Tyrus","Über Aram"], ref: "2. Könige 14,1" },
    { f: "Welches Volk besiegte er im Salztal?", a: ["Die Edomiter","Die Ägypter","Die Assyrer","Die Philister"], ref: "2. Könige 14,7" },
    { f: "Was brachte er nach dem Sieg mit und betete es an?", a: ["Die Götter der Söhne Seirs","Ein goldenes Kalb","Einen heiligen Baum","Einen schwarzen Stein"], ref: "2. Chronik 25,14" },
    { f: "Mit wem verglich Joas von Israel ihn?", a: ["Mit einem Dornstrauch","Mit einem Löwen","Mit einer Zeder","Mit einem Adler"], ref: "2. Könige 14,9" },
    { f: "Wen schickte er auf Rat eines Mannes Gottes wieder heim?", a: ["Die Kriegsleute aus Israel","Die Priester","Die Sänger","Die Baumeister"], ref: "2. Chronik 25,7-10" },
    { f: "Was sagte der Mann Gottes wegen des verlorenen Silbers?", a: ["Der HERR kann dir viel mehr geben als dies","Grabe danach","Verkaufe deine Krone","Nimm es den Priestern"], ref: "2. Chronik 25,9" }
  ],
  ussija: [
    { f: "Wie alt war Ussija, als er König wurde?", a: ["Sechzehn","Acht","Vierzig","Sieben"], ref: "2. Chronik 26,3" },
    { f: "Wie lange regierte er in Jerusalem?", a: ["52 Jahre","2 Jahre","7 Jahre","100 Tage"], ref: "2. Chronik 26,3" },
    { f: "Was liebte Ussija?", a: ["Den Ackerbau","Die Seefahrt","Das Schmieden","Die Musik"], ref: "2. Chronik 26,10" },
    { f: "Was ließ er auf Türmen und Mauerecken aufstellen?", a: ["Maschinen für Pfeile und große Steine","Goldene Löwen","Feuerkörbe","Glocken"], ref: "2. Chronik 26,15" },
    { f: "Was wollte er im Tempel tun, obwohl es nur Priester durften?", a: ["Räucherwerk anzünden","Das Volk zählen","Schlafen","Brot backen"], ref: "2. Chronik 26,16-18" },
    { f: "Was brach daraufhin an seiner Stirn aus?", a: ["Aussatz","Schweiß","Ein Mal aus Gold","Eine Wunde vom Schwert"], ref: "2. Chronik 26,19" }
  ],
  ahas: [
    { f: "Wer war der Sohn von König Ahas?", a: ["Hiskia","Josia","Asa","Ussija"], ref: "2. Könige 18,1" },
    { f: "Welcher Prophet sprach zu ihm?", a: ["Jesaja","Jeremia","Elia","Daniel"], ref: "Jesaja 7,3" },
    { f: "Womit wird das Zittern seines Herzens verglichen?", a: ["Mit Bäumen, die im Wind beben","Mit einer Trommel","Mit Wellen im Sturm","Mit einem Blatt im Feuer"], ref: "Jesaja 7,2" },
    { f: "Was sollte er sich vom HERRN erbitten?", a: ["Ein Zeichen","Ein Heer","Reichtum","Regen"], ref: "Jesaja 7,11" },
    { f: "Welchen Namen nannte Jesaja ihm für den verheißenen Sohn?", a: ["Immanuel","Salomo","Samuel","Johannes"], ref: "Jesaja 7,14" },
    { f: "Wen rief er lieber zu Hilfe als Gott?", a: ["Den König von Assyrien","Den König von Ägypten","Die Königin von Saba","Den König von Tyrus"], ref: "2. Könige 16,7" }
  ],
  hiskia: [
    { f: "Welcher König bedrohte Hiskia und Jerusalem?", a: ["Sanherib","Nebukadnezar","Kyrus","Herodes"], ref: "2. Könige 18,13" },
    { f: "Aus welchem Volk kam das Heer, das Hiskia belagerte?", a: ["Aus Assyrien","Aus Ägypten","Aus Persien","Aus Moab"], ref: "2. Könige 18,13-17" },
    { f: "Welcher Prophet half Hiskia mit Gottes Wort?", a: ["Jesaja","Elia","Daniel","Amos"], ref: "2. Könige 19,20" },
    { f: "Wie viele Jahre schenkte Gott Hiskia nach seiner Krankheit noch?", a: ["15","3","40","7"], ref: "2. Könige 20,6" },
    { f: "Welches Zeichen gab Gott Hiskia?", a: ["Der Schatten ging zehn Stufen zurück","Der Fluss stand still","Ein Stern fiel vom Himmel","Der Stab grünte"], ref: "2. Könige 20,11" },
    { f: "Was baute Hiskia, um Wasser in die Stadt zu leiten?", a: ["Den Teich und die Wasserleitung","Einen Staudamm am Jordan","Eine Brücke","Einen Hafen"], ref: "2. Könige 20,20" }
  ],
  sanherib: [
    { f: "Von welchem Reich war Sanherib König?", a: ["Von Assyrien","Von Ägypten","Von Persien","Von Rom"], ref: "2. Könige 18,13" },
    { f: "Gegen welchen König von Juda zog er?", a: ["Gegen Hiskia","Gegen Josia","Gegen David","Gegen Zedekia"], ref: "2. Könige 18,13" },
    { f: "Was breitete Hiskia im Tempel vor dem HERRN aus?", a: ["Den Brief der Boten Sanheribs","Eine Landkarte","Sein Schwert","Eine Decke"], ref: "2. Könige 19,14" },
    { f: "Wer schlug das Heer Sanheribs in einer Nacht?", a: ["Der Engel des HERRN","Das Heer Ägyptens","Ein Löwe","Ein Unwetter"], ref: "2. Könige 19,35" },
    { f: "Wohin kehrte er zurück?", a: ["Nach Ninive","Nach Babel","Nach Susa","Nach Damaskus"], ref: "2. Könige 19,36" },
    { f: "Wie viele fielen in seinem Lager?", a: ["185000","300","7000","12"], ref: "2. Könige 19,35" }
  ],
  rabschake: [
    { f: "Wessen Bote war der Rabschake?", a: ["Der des Königs von Assyrien","Der des Königs von Ägypten","Der des Propheten Jesaja","Der der Königin von Saba"], ref: "2. Könige 18,17" },
    { f: "Wo stellte er sich vor Jerusalem auf?", a: ["An der Wasserleitung des oberen Teiches","Auf dem Tempelberg","Im Palast","Am Ölberg"], ref: "2. Könige 18,17" },
    { f: "Womit verglich er Ägypten?", a: ["Mit einem geknickten Rohrstab","Mit einem starken Löwen","Mit einer Mauer","Mit einem alten Schiff"], ref: "2. Könige 18,21" },
    { f: "In welcher Sprache redete er laut zum Volk?", a: ["Auf Judäisch","Auf Griechisch","Auf Ägyptisch","Auf Lateinisch"], ref: "2. Könige 18,28" },
    { f: "Wie viele Pferde wollte er Hiskia spöttisch geben?", a: ["Zweitausend","Zwei","Hundert","Siebzig"], ref: "2. Könige 18,23" },
    { f: "Was antwortete ihm das Volk?", a: ["Es schwieg still","Es warf Steine","Es sang ein Lied","Es öffnete das Tor"], ref: "2. Könige 18,36" }
  ],
  manasse: [
    { f: "Wie alt war Manasse, als er König wurde?", a: ["Zwölf Jahre","Sieben Jahre","Vierzig Jahre","Zwanzig Jahre"], ref: "2. Chronik 33,1" },
    { f: "Wer war Manasses Vater?", a: ["Hiskia","Josia","David","Ahab"], ref: "2. Könige 20,21" },
    { f: "Wohin brachten die Assyrer Manasse in Ketten?", a: ["Nach Babel","Nach Ägypten","Nach Damaskus","Nach Tyrus"], ref: "2. Chronik 33,11" },
    { f: "Was tat Manasse in seiner Not?", a: ["Er demütigte sich vor Gott","Er schrieb dem Pharao","Er baute einen Götzen","Er floh in die Wüste"], ref: "2. Chronik 33,12" },
    { f: "Was tat Manasse nach seiner Rückkehr mit den Götzen?", a: ["Er schaffte sie weg","Er stellte neue auf","Er verkaufte sie","Er vergrub sie im Garten"], ref: "2. Chronik 33,15" },
    { f: "Wie lange regierte Manasse?", a: ["55 Jahre","2 Jahre","12 Jahre","31 Jahre"], ref: "2. Chronik 33,1" }
  ],
  josia: [
    { f: "Welches Buch wurde zur Zeit Josias im Tempel gefunden?", a: ["Das Buch des Gesetzes","Das Buch Hiob","Das Buch der Könige von Ägypten","Das Buch Esther"], ref: "2. Könige 22,8" },
    { f: "Was tat Josia, als er die Worte des Buches hörte?", a: ["Er zerriss seine Kleider","Er verbrannte das Buch","Er ging schlafen","Er lachte"], ref: "2. Könige 22,11" },
    { f: "Welcher Schreiber las Josia das Buch vor?", a: ["Schaphan","Baruch","Esra","Tertius"], ref: "2. Könige 22,10" },
    { f: "Welches Fest ließ Josia halten?", a: ["Das Passah","Das Purimfest","Das Laubhüttenfest","Das Neujahrsfest"], ref: "2. Könige 23,21" },
    { f: "Wie hieß Josias Mutter?", a: ["Jedida","Bathseba","Hephzi-Bah","Athalja"], ref: "2. Könige 22,1" },
    { f: "Wie lange regierte Josia?", a: ["31 Jahre","8 Jahre","55 Jahre","3 Monate"], ref: "2. Könige 22,1" }
  ],
  hulda: [
    { f: "In welcher Stadt wohnte Hulda?", a: ["Jerusalem","Samaria","Bethel","Jericho"], ref: "2. Könige 22,14" },
    { f: "Wie hieß Huldas Mann?", a: ["Schallum","Lapidot","Jojada","Elkana"], ref: "2. Könige 22,14" },
    { f: "Welche Aufgabe hatte ein Vorfahre von Huldas Mann?", a: ["Hüter der Kleider","Hüter der Schafe","Mundschenk","Bäcker des Königs"], ref: "2. Könige 22,14" },
    { f: "Welcher Priester kam mit anderen zu Hulda?", a: ["Hilkija","Eli","Zadok","Kajaphas"], ref: "2. Könige 22,14" },
    { f: "Welcher König ließ durch Hulda den HERRN befragen?", a: ["Josia","Saul","Ahab","Manasse"], ref: "2. Könige 22,12-14; 2. Könige 21,24" },
    { f: "Was sagte Gott durch Hulda über das Herz des Königs?", a: ["Es sei weich geworden","Es sei hart wie Stein","Es sei voller Angst","Es sei stolz geworden"], ref: "2. Könige 22,19" }
  ],
  schaphan: [
    { f: "Welchen Beruf hatte Schaphan?", a: ["Schreiber","Soldat","Hirte","Töpfer"], ref: "2. Könige 22,3" },
    { f: "Welchem König diente er?", a: ["Josia","Hiskia","Ahab","David"], ref: "2. Könige 22,3" },
    { f: "Wer gab ihm das gefundene Buch?", a: ["Der Hohepriester Hilkija","Der Prophet Jesaja","Ein Zimmermann","Die Prophetin Hulda"], ref: "2. Könige 22,8" },
    { f: "Was für ein Buch war es?", a: ["Das Buch des Gesetzes","Ein Buch der Lieder","Ein Buch über Schiffe","Ein Buch der Könige Ägyptens"], ref: "2. Könige 22,8" },
    { f: "Was tat Josia, als Schaphan ihm vorlas?", a: ["Er zerriss seine Kleider","Er schlief ein","Er warf es ins Feuer","Er lachte"], ref: "2. Könige 22,11" },
    { f: "Zu wem ging er danach mit anderen Männern?", a: ["Zur Prophetin Hulda","Zum Pharao","Zu Jeremia ins Gefängnis","Zu Naeman"], ref: "2. Könige 22,14" }
  ],
  jojakim: [
    { f: "Wer war Jojakims Vater?", a: ["Josia","Hiskia","Ahas","Zedekia"], ref: "Jeremia 36,1" },
    { f: "Wessen Worte standen in der Buchrolle?", a: ["Gottes Worte durch Jeremia","Die Worte Salomos","Die Worte des Pharao","Die Worte Daniels"], ref: "Jeremia 36,1-4" },
    { f: "Womit zerschnitt er die Rolle?", a: ["Mit einem Schreibermesser","Mit einem Schwert","Mit einer Schere","Mit den Zähnen"], ref: "Jeremia 36,23" },
    { f: "Wo saß er, als die Rolle vorgelesen wurde?", a: ["Im Winterhaus vor einem Kohlenbecken","Auf der Stadtmauer","Im Tempel","Am Jordan"], ref: "Jeremia 36,22" },
    { f: "Wer las ihm vor?", a: ["Jehudi","Baruch","Jeremia","Schaphan"], ref: "Jeremia 36,21" },
    { f: "Was tat Jeremia, nachdem die Rolle verbrannt war?", a: ["Er ließ alles noch einmal schreiben","Er gab auf","Er floh nach Ninive","Er verklagte den König"], ref: "Jeremia 36,32" }
  ],
  baruch: [
    { f: "Was tat Baruch für Jeremia?", a: ["Er schrieb seine Worte auf","Er kochte für ihn","Er baute ihm ein Haus","Er führte seine Schafe"], ref: "Jeremia 36,4" },
    { f: "Worauf schrieb er?", a: ["Auf eine Buchrolle","Auf Steintafeln","Auf Tonscherben","Auf eine Wand"], ref: "Jeremia 36,4" },
    { f: "Womit schrieb er nach eigenen Worten?", a: ["Mit Tinte","Mit einem Meißel","Mit Kohle","Mit Blut"], ref: "Jeremia 36,18" },
    { f: "Wo las er die Worte dem Volk vor?", a: ["Im Haus des HERRN","Auf dem Markt in Babel","Am Meer","Im Palast des Pharao"], ref: "Jeremia 36,10" },
    { f: "Was sollte er in ein Tongefäß legen?", a: ["Kaufbriefe über einen Acker","Goldmünzen","Weizenkörner","Heiliges Öl"], ref: "Jeremia 32,13-14" },
    { f: "Was versprach Gott ihm?", a: ["Sein Leben als Beute","Großen Reichtum","Den Thron","Einen neuen Tempel"], ref: "Jeremia 45,5" }
  ],
  jojachin: [
    { f: "Wie lange regierte Jojachin in Jerusalem?", a: ["Drei Monate","Zehn Jahre","Vierzig Jahre","Sieben Tage"], ref: "2. Könige 24,8" },
    { f: "Wie alt war er, als er König wurde?", a: ["Achtzehn","Acht","Dreißig","Fünfzig"], ref: "2. Könige 24,8" },
    { f: "Wohin wurde er weggeführt?", a: ["Nach Babel","Nach Ägypten","Nach Rom","Nach Tyrus"], ref: "2. Könige 24,15" },
    { f: "Nach wie vielen Jahren wurde er begnadigt?", a: ["Nach 37 Jahren","Nach 3 Jahren","Nach 70 Jahren","Nach 12 Jahren"], ref: "2. Könige 25,27" },
    { f: "Wo durfte er danach essen?", a: ["Beim König von Babel","Im Tempel","Bei den Soldaten","Allein im Gefängnis"], ref: "2. Könige 25,29" },
    { f: "Was legte er ab?", a: ["Seine Gefängniskleider","Seine Krone","Sein Schwert","Seinen Bart"], ref: "2. Könige 25,29" }
  ],
  hananja: [
    { f: "Was war Hananja?", a: ["Ein falscher Prophet","Ein treuer Priester","Ein König","Ein Baumeister"], ref: "Jeremia 28,1.15" },
    { f: "Was nahm er Jeremia vom Hals?", a: ["Ein hölzernes Joch","Eine Goldkette","Ein Tuch","Eine Schriftrolle"], ref: "Jeremia 28,10" },
    { f: "Was tat er damit?", a: ["Er zerbrach es","Er verkaufte es","Er vergrub es","Er trug es selbst"], ref: "Jeremia 28,10" },
    { f: "Nach wie vielen Jahren sollte nach seinen Worten alles zurückkommen?", a: ["Nach zwei Jahren","Nach siebzig Jahren","Nach zehn Jahren","Nach sieben Jahren"], ref: "Jeremia 28,3" },
    { f: "Was für ein Joch sollte nun an die Stelle des hölzernen kommen?", a: ["Ein eisernes","Ein goldenes","Ein steinernes","Gar keines"], ref: "Jeremia 28,13" },
    { f: "Was sagte Jeremia zu ihm?", a: ["Der HERR hat dich nicht gesandt","Du hast recht","Komm mit mir nach Babel","Du wirst Priester"], ref: "Jeremia 28,15" }
  ],
  zedekia: [
    { f: "Wer machte Zedekia zum König?", a: ["Nebukadnezar","Der Pharao","Jeremia","Kyrus"], ref: "2. Könige 24,17" },
    { f: "Wie hieß er vorher?", a: ["Mattanja","Eljakim","Jedidja","Asarja"], ref: "2. Könige 24,17" },
    { f: "Wen befragte er heimlich im Palast?", a: ["Jeremia","Jesaja","Daniel","Hulda"], ref: "Jeremia 37,17" },
    { f: "Was riet Jeremia ihm?", a: ["Sich dem König von Babel zu ergeben","Nach Ägypten zu fliehen","Die Mauer höher zu bauen","Ein Fest zu feiern"], ref: "Jeremia 38,17" },
    { f: "Vor wem hatte er Angst?", a: ["Vor den Juden, die schon übergelaufen waren","Vor den Löwen","Vor dem Pharao","Vor seinen Söhnen"], ref: "Jeremia 38,19" },
    { f: "Wo holte das Heer Babels ihn ein?", a: ["In den Ebenen von Jericho","Auf dem Meer","In Ägypten","In Bethlehem"], ref: "2. Könige 25,5" }
  ],
  ebedmelech: [
    { f: "Woher stammte Ebed-Melech?", a: ["Er war ein Kuschit","Er war ein Assyrer","Er war ein Philister","Er war ein Grieche"], ref: "Jeremia 38,7" },
    { f: "Wo steckte Jeremia, als er ihm half?", a: ["In einer Zisterne voller Schlamm","In einer Löwengrube","Auf einem Turm","In einem Schiff"], ref: "Jeremia 38,6" },
    { f: "Wen bat er um Hilfe für Jeremia?", a: ["König Zedekia","König Josia","Nebukadnezar","Den Pharao"], ref: "Jeremia 38,7-9" },
    { f: "Wie viele Männer durfte er mitnehmen?", a: ["Dreißig","Drei","Zwölf","Hundert"], ref: "Jeremia 38,10" },
    { f: "Was gab er Jeremia für unter die Achseln?", a: ["Alte Lappen und Lumpen","Weiche Felle","Heu","Blätter"], ref: "Jeremia 38,12" },
    { f: "Warum wollte Gott ihn retten?", a: ["Weil er auf den HERRN vertraut hatte","Weil er reich war","Weil er König wurde","Weil er schnell lief"], ref: "Jeremia 39,18" }
  ],
  gedalja: [
    { f: "Wer setzte Gedalja ein?", a: ["Der König von Babel","Der Pharao","Zedekia","Kyrus"], ref: "Jeremia 40,5" },
    { f: "Wo wohnte er?", a: ["In Mizpa","In Jerusalem","In Jericho","In Hebron"], ref: "Jeremia 40,8-10" },
    { f: "Welcher Prophet kam zu ihm?", a: ["Jeremia","Daniel","Jona","Hesekiel"], ref: "Jeremia 40,6" },
    { f: "Was riet er den Leuten?", a: ["Bleibt im Land und dient dem König von Babel","Flieht nach Ägypten","Baut den Tempel auf","Greift Babel an"], ref: "Jeremia 40,9" },
    { f: "Wer warnte ihn vor einem Anschlag?", a: ["Johanan","Baruch","Ebed-Melech","Pinehas"], ref: "Jeremia 40,13-14" },
    { f: "Wer ermordete ihn beim Essen?", a: ["Ismael, der Sohn Netanjas","Nebusaradan","Hananja","Haman"], ref: "Jeremia 41,1-2" }
  ],
  nebukadnezar: [
    { f: "Von welcher Stadt war Nebukadnezar König?", a: ["Von Babel","Von Ninive","Von Susa","Von Rom"], ref: "Daniel 1,1" },
    { f: "Was sah er im Traum mit einem Kopf aus Gold?", a: ["Ein großes Standbild","Einen Adler","Ein Schiff","Einen Engel"], ref: "Daniel 2,31-32" },
    { f: "Woraus waren die Füße des Bildes?", a: ["Aus Eisen und Ton","Aus Silber","Aus Holz","Aus Erz und Gold"], ref: "Daniel 2,33" },
    { f: "Was fraß er, als er von den Menschen verstoßen war?", a: ["Gras wie die Rinder","Nur Honig","Fische","Brot aus Asche"], ref: "Daniel 4,30" },
    { f: "Wovon träumte er noch?", a: ["Von einem hohen Baum, der umgehauen wird","Von sieben Kühen","Von einer Leiter","Von einem Brunnen"], ref: "Daniel 4,7-11" },
    { f: "Was tat er am Ende dieser Zeit?", a: ["Er lobte den Höchsten","Er floh nach Persien","Er baute eine Arche","Er zerstörte Babel"], ref: "Daniel 4,31" }
  ],
  freunde: [
    { f: "Welche babylonischen Namen bekamen Daniels Freunde?", a: ["Sadrach, Mesach und Abednego","Sem, Ham und Japhet","Hophni, Pinehas und Eli","Bildad, Zophar und Eliphas"], ref: "Daniel 1,7" },
    { f: "Was sollten die drei Freunde anbeten?", a: ["Ein goldenes Bild","Ein silbernes Kalb","Die Sonne","Eine Schlange"], ref: "Daniel 3,12" },
    { f: "Welcher König ließ Daniels Freunde ins Feuer werfen?", a: ["Nebukadnezar","Darius","Kyrus","Sanherib"], ref: "Daniel 3,19-20" },
    { f: "Wie viel heißer als sonst wurde der Ofen gemacht?", a: ["Siebenmal","Zweimal","Dreimal","Zwölfmal"], ref: "Daniel 3,19" },
    { f: "Wie viele Männer sah der König im Feuerofen?", a: ["Vier","Drei","Zwei","Sieben"], ref: "Daniel 3,25" },
    { f: "Was roch man an den Freunden, als sie herauskamen?", a: ["Keinen Brandgeruch","Rauch","Weihrauch","Schwefel"], ref: "Daniel 3,27" }
  ],
  belsazar: [
    { f: "Was feierte Belsazar?", a: ["Ein großes Festmahl für tausend Gewaltige","Das Passah","Seine Hochzeit","Den Bau eines Tempels"], ref: "Daniel 5,1" },
    { f: "Woraus tranken seine Gäste?", a: ["Aus den Gefäßen des Tempels in Jerusalem","Aus Tierhörnern","Aus Holzbechern","Aus Muscheln"], ref: "Daniel 5,2-3" },
    { f: "Was erschien an der Wand?", a: ["Finger einer Menschenhand, die schrieben","Ein Löwe","Ein helles Kreuz","Ein Riss"], ref: "Daniel 5,5" },
    { f: "Wer konnte die Schrift deuten?", a: ["Daniel","Die Sterndeuter","Jeremia","Die Königin"], ref: "Daniel 5,17" },
    { f: "Welche Worte standen dort?", a: ["Mene, mene, tekel, upharsin","Kyrie eleison","Eli, Eli","Maranatha"], ref: "Daniel 5,25" },
    { f: "Was bedeutete „Tekel“?", a: ["Gewogen und zu leicht befunden","Gesegnet und reich","Geboren und berufen","Gewonnen und gekrönt"], ref: "Daniel 5,27" }
  ],
  darius: [
    { f: "Welcher Mann diente Darius besonders treu?", a: ["Daniel","Haman","Nehemia","Joseph"], ref: "Daniel 6,4" },
    { f: "Was unterschrieb Darius, ohne die Folgen zu bedenken?", a: ["Ein Verbot, jemand anderen als ihn zu bitten","Einen Friedensvertrag","Einen Kaufbrief","Ein Bauverbot"], ref: "Daniel 6,8-10" },
    { f: "Wohin musste er Daniel deshalb werfen lassen?", a: ["In die Löwengrube","In den Feuerofen","In eine Zisterne","Ins Meer"], ref: "Daniel 6,17" },
    { f: "Wie verbrachte er die Nacht?", a: ["Fastend und ohne Schlaf","Mit einem Festmahl","Auf der Jagd","Auf Reisen"], ref: "Daniel 6,19" },
    { f: "Was rief er am Morgen an der Grube?", a: ["Daniel, hat dein Gott dich retten können?","Holt die Löwen heraus!","Wer hat gewonnen?","Schließt die Grube!"], ref: "Daniel 6,21" },
    { f: "Was ließ er danach allen Völkern schreiben?", a: ["Dass man den Gott Daniels fürchten soll","Dass Löwen verboten sind","Dass alle nach Babel ziehen sollen","Dass die Steuern steigen"], ref: "Daniel 6,26-27" }
  ],
  kyrus: [
    { f: "Über welches Reich herrschte Kyrus?", a: ["Persien","Ägypten","Assyrien","Moab"], ref: "Esra 1,1" },
    { f: "Was sollte nach dem Befehl des Kyrus in Jerusalem gebaut werden?", a: ["Das Haus des HERRN","Ein Palast","Ein Hafen","Ein Theater"], ref: "Esra 1,2-3" },
    { f: "Welcher Prophet hatte vorhergesagt, was sich unter Kyrus erfüllte?", a: ["Jeremia","Elia","Samuel","Nathan"], ref: "Esra 1,1" },
    { f: "Was gab Kyrus dem Volk zurück?", a: ["Die Geräte des Hauses des HERRN","Die Bundeslade","Die Streitwagen Salomos","Die Krone Davids"], ref: "Esra 1,7" },
    { f: "Wer hatte die Tempelgeräte weggenommen, die Kyrus zurückgab?", a: ["Nebukadnezar","Sanherib","Der Pharao","Goliath"], ref: "Esra 1,7" },
    { f: "Wie nennt Gott Kyrus beim Propheten Jesaja?", a: ["Mein Hirte","Mein Feind","Mein Priester","Mein Erstgeborener"], ref: "Jesaja 44,28" }
  ],
  serubbabel: [
    { f: "Aus welchem Land kehrte Serubbabel nach Jerusalem zurück?", a: ["Aus Babel","Aus Ägypten","Aus Moab","Aus Griechenland"], ref: "Esra 2,1-2" },
    { f: "Welcher Priester baute zusammen mit Serubbabel den Altar?", a: ["Jeschua","Eli","Jojada","Hilkija"], ref: "Esra 3,2" },
    { f: "Was taten viele Alte, als unter Serubbabel der Tempelgrund gelegt wurde?", a: ["Sie weinten laut","Sie schliefen ein","Sie liefen davon","Sie schwiegen"], ref: "Esra 3,12" },
    { f: "Wodurch soll es Serubbabel nach Gottes Wort gelingen?", a: ["Durch meinen Geist","Durch Heeresmacht","Durch Gold","Durch Klugheit"], ref: "Sacharja 4,6" },
    { f: "Welches Amt hatte Serubbabel in Juda?", a: ["Statthalter","Mundschenk","Hoherpriester","Schreiber"], ref: "Haggai 1,1" },
    { f: "Womit vergleicht Gott Serubbabel beim Propheten Haggai?", a: ["Mit einem Siegelring","Mit einem Löwen","Mit einer Säule","Mit einem Schwert"], ref: "Haggai 2,23" }
  ],
  jeschua: [
    { f: "Welches Amt hatte Jeschua?", a: ["Hoherpriester","Statthalter","Mundschenk","Feldherr"], ref: "Haggai 1,1" },
    { f: "Mit wem baute er den Altar in Jerusalem wieder auf?", a: ["Mit Serubbabel","Mit Nehemia","Mit Daniel","Mit Mordechai"], ref: "Esra 3,2" },
    { f: "Wie waren seine Kleider in Sacharjas Vision?", a: ["Unrein","Aus Gold","Zerrissen","Purpurrot"], ref: "Sacharja 3,3" },
    { f: "Was bekam er stattdessen?", a: ["Festgewänder","Eine Rüstung","Ein Fell","Einen Sack"], ref: "Sacharja 3,4" },
    { f: "Wer stand da, um ihn anzuklagen?", a: ["Der Satan","Der König von Persien","Sanballat","Ein falscher Prophet"], ref: "Sacharja 3,1" },
    { f: "Was sollte man auf sein Haupt setzen?", a: ["Kronen aus Silber und Gold","Einen Helm","Einen Kranz aus Ölzweigen","Einen Korb"], ref: "Sacharja 6,11" }
  ],
  ahasveros: [
    { f: "Über wie viele Provinzen regierte Ahasveros?", a: ["127","12","66","300"], ref: "Esther 1,1" },
    { f: "In welcher Burg stand sein Thron?", a: ["In Susan","In Babel","In Ninive","In Zion"], ref: "Esther 1,2" },
    { f: "Wie lange dauerte sein großes Gastmahl zuerst?", a: ["180 Tage","7 Stunden","3 Tage","40 Tage"], ref: "Esther 1,4" },
    { f: "Was ließ er sich in einer schlaflosen Nacht vorlesen?", a: ["Das Buch der Denkwürdigkeiten","Die Psalmen","Das Gesetz des Mose","Ein Rätselbuch"], ref: "Esther 6,1" },
    { f: "Was streckte er Esther entgegen?", a: ["Das goldene Zepter","Seine Krone","Einen Becher","Ein Schwert"], ref: "Esther 5,2" },
    { f: "Bis zu welchem Teil des Königreichs wollte er ihr jede Bitte erfüllen?", a: ["Bis zur Hälfte","Bis zu einem Zehntel","Bis zu einem Dorf","Bis zum ganzen Reich"], ref: "Esther 5,3" }
  ],
  vasti: [
    { f: "Mit wem war Vasti verheiratet?", a: ["Mit Ahasveros","Mit Nebukadnezar","Mit Haman","Mit Kyrus"], ref: "Esther 1,9" },
    { f: "Was veranstaltete sie im Palast?", a: ["Ein Festmahl für die Frauen","Ein Wettrennen","Eine Gerichtsverhandlung","Einen Markt"], ref: "Esther 1,9" },
    { f: "Was sollte sie dem Volk und den Fürsten zeigen?", a: ["Ihre Schönheit","Ihre Klugheit","Ihr Gold","Ihren Tanz"], ref: "Esther 1,11" },
    { f: "Was tat sie, als der König sie rief?", a: ["Sie weigerte sich zu kommen","Sie kam sofort","Sie floh aus der Stadt","Sie schickte Esther"], ref: "Esther 1,12" },
    { f: "Was sollte Vasti danach verlieren?", a: ["Ihre königliche Würde","Ihr Haar","Ihren Schmuck","Ihre Freiheit"], ref: "Esther 1,19" },
    { f: "Wer wurde an ihrer Stelle Königin?", a: ["Esther","Isebel","Athalja","Bathseba"], ref: "Esther 2,17" }
  ],
  mordechai: [
    { f: "Wie war Mordechai mit Esther verwandt?", a: ["Sie war die Tochter seines Onkels","Sie war seine Schwester","Sie war seine Tochter","Sie war seine Mutter"], ref: "Esther 2,7" },
    { f: "Vor wem wollte sich Mordechai nicht niederwerfen?", a: ["Vor Haman","Vor Esther","Vor Vasti","Vor Nehemia"], ref: "Esther 3,2" },
    { f: "Was deckte Mordechai am Tor des Königs auf?", a: ["Einen Anschlag auf den König","Einen Diebstahl","Einen Brand","Einen Streit um Land"], ref: "Esther 2,21-22" },
    { f: "Was zog Mordechai an, als er vom Befehl gegen die Juden hörte?", a: ["Sack und Asche","Eine Rüstung","Königliche Kleider","Ein weißes Leinenkleid"], ref: "Esther 4,1" },
    { f: "Wie ehrte der König Mordechai?", a: ["Er ließ ihn auf dem Pferd des Königs durch die Stadt führen","Er gab ihm ein Schiff","Er baute ihm einen Tempel","Er schenkte ihm zehn Kamele"], ref: "Esther 6,10-11" },
    { f: "Was gab der König Mordechai nach Hamans Tod?", a: ["Seinen Siegelring","Sein Schwert","Seinen Thron","Seine Tochter"], ref: "Esther 8,2" }
  ],
  esther: [
    { f: "Wie hieß Esther noch?", a: ["Hadassa","Vasti","Mara","Seresch"], ref: "Esther 2,7" },
    { f: "Wessen Frau wurde Esther?", a: ["Die Frau des Königs Ahasveros","Die Frau Hamans","Die Frau des Königs Kyrus","Die Frau Nehemias"], ref: "Esther 2,16-17" },
    { f: "Wie lange ließ Esther für sich fasten?", a: ["Drei Tage","Einen Tag","Sieben Tage","Vierzig Tage"], ref: "Esther 4,16" },
    { f: "Was streckte der König Esther entgegen?", a: ["Das goldene Zepter","Einen Ring","Einen Becher","Ein Schwert"], ref: "Esther 5,2" },
    { f: "Wozu lud Esther den König und Haman ein?", a: ["Zu einem Mahl","Zu einer Jagd","Zu einem Ausritt","Zu einem Konzert"], ref: "Esther 5,4" },
    { f: "Welches Fest erinnert an die Rettung zur Zeit Esthers?", a: ["Purim","Passah","Pfingsten","Laubhüttenfest"], ref: "Esther 9,26-28" }
  ],
  haman: [
    { f: "Vor wem ärgerte sich Haman, weil er sich nicht verneigte?", a: ["Vor Mordechai","Vor Daniel","Vor Nehemia","Vor Esra"], ref: "Esther 3,5" },
    { f: "Was warf man vor Haman, um den Tag zu bestimmen?", a: ["Das Pur, das ist das Los","Einen Speer","Eine Münze","Einen Ring"], ref: "Esther 3,7" },
    { f: "Was hatte der König ihm gegeben?", a: ["Seinen Siegelring","Seine Krone","Sein Pferd","Seinen Garten"], ref: "Esther 3,10" },
    { f: "Wo führte er Mordechai auf dem Pferd herum?", a: ["Auf den Straßen der Stadt","Im Garten des Palastes","Am Ufer des Flusses","Auf der Stadtmauer"], ref: "Esther 6,11" },
    { f: "Wer lud ihn zweimal zum Mahl ein?", a: ["Königin Esther","Vasti","Mordechai","Seine Söhne"], ref: "Esther 5,8" },
    { f: "Welches Fest erinnert an die Rettung vor Haman?", a: ["Das Purimfest","Das Passah","Das Laubhüttenfest","Pfingsten"], ref: "Esther 9,26" }
  ],
  esra: [
    { f: "Welchen Beruf hatte Esra außer Priester?", a: ["Schriftgelehrter","Mundschenk","Zimmermann","Heerführer"], ref: "Esra 7,11-12" },
    { f: "Von wo zog Esra nach Jerusalem hinauf?", a: ["Von Babel","Von Ninive","Von Ägypten","Von Damaskus"], ref: "Esra 7,6" },
    { f: "Worauf hatte Esra sein Herz gerichtet?", a: ["Das Gesetz des HERRN zu erforschen und zu tun","Reich zu werden","König zu werden","Eine Mauer zu bauen"], ref: "Esra 7,10" },
    { f: "Worauf stand Esra, als er dem Volk vorlas?", a: ["Auf einer hölzernen Kanzel","Auf der Stadtmauer","Auf einem Wagen","Auf einem Stein"], ref: "Nehemia 8,4" },
    { f: "Wie lange las Esra aus dem Gesetz vor?", a: ["Vom Morgen bis zum Mittag","Eine Stunde","Die ganze Nacht","Vierzig Tage"], ref: "Nehemia 8,3" },
    { f: "Was tat das Volk, als Esra das Buch öffnete?", a: ["Es stand auf","Es setzte sich","Es lief weg","Es fing an zu tanzen"], ref: "Nehemia 8,5" }
  ],
  nehemia: [
    { f: "Welche Aufgabe hatte Nehemia am Königshof?", a: ["Mundschenk","Schreiber","Koch","Torwächter"], ref: "Nehemia 1,11" },
    { f: "Welchem König diente Nehemia?", a: ["Artasasta","Nebukadnezar","Herodes","Hiskia"], ref: "Nehemia 2,1" },
    { f: "Wann besichtigte Nehemia heimlich die zerstörten Mauern?", a: ["In der Nacht","Am Mittag","Am Sabbat","Beim Passahfest"], ref: "Nehemia 2,12-13" },
    { f: "Wer verspottete Nehemia beim Mauerbau?", a: ["Sanballat und Tobija","Hophni und Pinehas","Haman und Seresch","Hiram und Joab"], ref: "Nehemia 3,33-35" },
    { f: "Wie arbeiteten Nehemias Bauleute wegen der Feinde?", a: ["Mit einer Hand am Werk, mit der anderen an der Waffe","Nur bei Nebel","Hinter einem Vorhang","Mit verbundenen Augen"], ref: "Nehemia 4,11" },
    { f: "In wie vielen Tagen wurde die Mauer unter Nehemia fertig?", a: ["52","7","40","120"], ref: "Nehemia 6,15" }
  ],
  sanballat: [
    { f: "Wen wollten Sanballat und Tobija aufhalten?", a: ["Nehemia","Daniel","Esther","Salomo"], ref: "Nehemia 2,19" },
    { f: "Was wurde gerade gebaut?", a: ["Die Mauer Jerusalems","Die Arche","Der Turm zu Babel","Ein Hafen"], ref: "Nehemia 3,33" },
    { f: "Was spottete Tobija über die Mauer?", a: ["Wenn ein Fuchs hinaufspringt, reißt er sie ein","Sie sei zu hoch","Sie sei aus Stroh","Sie sehe aus wie ein Schiff"], ref: "Nehemia 3,35" },
    { f: "Was antwortete Nehemia auf Sanballats Einladungen?", a: ["Ich habe ein großes Werk zu tun und kann nicht kommen","Ich komme morgen","Bring Geschenke mit","Ich habe Angst"], ref: "Nehemia 6,3" },
    { f: "Wie oft schickten sie ihm dieselbe Botschaft?", a: ["Viermal","Einmal","Siebenmal","Zehnmal"], ref: "Nehemia 6,4" },
    { f: "Was ließ Nehemia aus Tobijas Kammer im Tempel werfen?", a: ["Alle seine Geräte","Seine Schafe","Seine Bücher","Sein Gold"], ref: "Nehemia 13,8" }
  ],
  hiob: [
    { f: "In welchem Land lebte Hiob?", a: ["Uz","Nod","Gosen","Midian"], ref: "Hiob 1,1" },
    { f: "Wie viele Söhne und Töchter hatte Hiob am Anfang?", a: ["Sieben Söhne und drei Töchter","Zwölf Söhne und eine Tochter","Drei Söhne und sieben Töchter","Zwei Söhne und zwei Töchter"], ref: "Hiob 1,2" },
    { f: "Womit schabte sich Hiob, als er krank war?", a: ["Mit einer Tonscherbe","Mit einem Messer","Mit einem Stein","Mit einer Muschel"], ref: "Hiob 2,8" },
    { f: "Wie viele Freunde kamen, um Hiob zu trösten?", a: ["Drei","Zwei","Sieben","Zehn"], ref: "Hiob 2,11" },
    { f: "Was sagte Hiob über seinen Erlöser?", a: ["Ich weiß, dass mein Erlöser lebt","Ich habe keinen Erlöser","Mein Erlöser schläft","Ich suche meinen Erlöser"], ref: "Hiob 19,25" },
    { f: "Wie viel gab Gott Hiob am Ende zurück?", a: ["Doppelt so viel, wie er gehabt hatte","Die Hälfte","Genauso viel","Nichts"], ref: "Hiob 42,10" }
  ],
  hiobsfreunde: [
    { f: "Wie hießen die drei Freunde?", a: ["Eliphas, Bildad und Zophar","Sem, Ham und Japhet","Sadrach, Mesach und Abednego","Petrus, Jakobus und Johannes"], ref: "Hiob 2,11" },
    { f: "Warum kamen sie zu Hiob?", a: ["Um ihm ihr Beileid zu bezeugen und ihn zu trösten","Um sein Land zu kaufen","Um ein Fest zu feiern","Um ihn zu warnen"], ref: "Hiob 2,11" },
    { f: "Wie lange saßen sie schweigend bei ihm?", a: ["Sieben Tage und sieben Nächte","Eine Stunde","Vierzig Tage","Drei Wochen"], ref: "Hiob 2,13" },
    { f: "Was sprengten sie auf ihre Häupter?", a: ["Staub","Öl","Wasser","Salz"], ref: "Hiob 2,12" },
    { f: "Was sagte Gott am Ende über ihre Reden?", a: ["Sie haben nicht recht von mir geredet","Sie haben alles richtig gesagt","Sie haben zu wenig geredet","Sie reden wie Kinder"], ref: "Hiob 42,7" },
    { f: "Wer betete danach für sie?", a: ["Hiob","Elihu","Hiobs Frau","Mose"], ref: "Hiob 42,8-10" }
  ],
  elihu: [
    { f: "Warum hatte Elihu so lange gewartet?", a: ["Weil die anderen älter waren","Weil er schlief","Weil er stumm war","Weil er unterwegs war"], ref: "Hiob 32,4" },
    { f: "Was erregte seinen Zorn über Hiob?", a: ["Dass er sich selbst für gerechter hielt als Gott","Dass er arm geworden war","Dass er schwieg","Dass er nicht essen wollte"], ref: "Hiob 32,2" },
    { f: "Wer war sein Vater?", a: ["Baracheel, der Busiter","Eliphas","Hiob","Abraham"], ref: "Hiob 32,2" },
    { f: "Womit verglich er seinen Bauch voller Worte?", a: ["Mit Wein, der keine Öffnung hat","Mit einem leeren Fass","Mit einem Vulkan","Mit einem Brunnen"], ref: "Hiob 32,19" },
    { f: "Was macht nach Elihu den Menschen verständig?", a: ["Der Odem des Allmächtigen","Das hohe Alter","Viele Bücher","Weite Reisen"], ref: "Hiob 32,8" },
    { f: "Worüber sprach er bei Gottes Größe?", a: ["Über Wolken, Donner und Schnee","Über Schiffe","Über Könige von Ägypten","Über den Tempel"], ref: "Hiob 37,1-6" }
  ],
  jesaja: [
    { f: "Wie hieß Jesajas Vater?", a: ["Amoz","Hilkija","Beeri","Buzi"], ref: "Jesaja 1,1" },
    { f: "In welchem Jahr sah Jesaja den Herrn auf dem Thron?", a: ["Im Todesjahr des Königs Ussija","Im ersten Jahr des Kyrus","Im Krönungsjahr Davids","Im Todesjahr Sauls"], ref: "Jesaja 6,1" },
    { f: "Wie viele Flügel hatten die Seraphim, die Jesaja sah?", a: ["Sechs","Zwei","Vier","Zwölf"], ref: "Jesaja 6,2" },
    { f: "Womit berührte ein Seraph Jesajas Mund?", a: ["Mit einer glühenden Kohle","Mit einem Ölzweig","Mit Wasser","Mit einer Feder"], ref: "Jesaja 6,6-7" },
    { f: "Welchen Namen kündigte Jesaja für den Sohn der Jungfrau an?", a: ["Immanuel","Samuel","Salomo","Johannes"], ref: "Jesaja 7,14" },
    { f: "Was riefen die Seraphim, die Jesaja hörte?", a: ["Heilig, heilig, heilig","Hosianna, Hosianna","Friede auf Erden","Fürchtet euch nicht"], ref: "Jesaja 6,3" }
  ],
  jeremia: [
    { f: "Was wandte Jeremia ein, als Gott ihn berief?", a: ["Ich bin noch zu jung","Ich bin zu alt","Ich bin krank","Ich habe Familie"], ref: "Jeremia 1,6" },
    { f: "Was für einen Zweig sah Jeremia bei seiner Berufung?", a: ["Den Zweig eines Wächterbaumes","Den Zweig eines Ölbaumes","Den Zweig einer Palme","Den Zweig eines Weinstocks"], ref: "Jeremia 1,11" },
    { f: "Bei welchem Handwerker sollte Jeremia zusehen?", a: ["Beim Töpfer","Beim Schmied","Beim Zimmermann","Beim Weber"], ref: "Jeremia 18,2-3" },
    { f: "Wer schrieb Jeremias Worte auf eine Buchrolle?", a: ["Baruch","Schaphan","Esra","Lukas"], ref: "Jeremia 36,4" },
    { f: "Wohin warf man Jeremia?", a: ["In eine Zisterne","In eine Löwengrube","In einen Feuerofen","Ins Meer"], ref: "Jeremia 38,6" },
    { f: "Womit zog Ebed-Melech Jeremia wieder heraus?", a: ["Mit Stricken und alten Lumpen","Mit einer goldenen Kette","Mit einer Leiter","Mit einem Netz"], ref: "Jeremia 38,11-13" }
  ],
  hesekiel: [
    { f: "An welchem Fluss lebte Hesekiel bei den Weggeführten?", a: ["Am Fluss Kebar","Am Jordan","Am Nil","Am Kison"], ref: "Hesekiel 1,1" },
    { f: "Welches Amt hatte Hesekiel?", a: ["Priester","Mundschenk","Statthalter","Heerführer"], ref: "Hesekiel 1,3" },
    { f: "Was sollte Hesekiel in einem Gesicht essen?", a: ["Eine Buchrolle","Einen Honigkuchen","Einen Fisch","Bittere Kräuter"], ref: "Hesekiel 3,1-3" },
    { f: "Wie schmeckte Hesekiel, was er essen sollte?", a: ["Süß wie Honig","Bitter wie Galle","Salzig wie das Meer","Sauer wie Essig"], ref: "Hesekiel 3,3" },
    { f: "Wozu setzte Gott Hesekiel für das Haus Israel ein?", a: ["Zum Wächter","Zum König","Zum Richter","Zum Baumeister"], ref: "Hesekiel 3,17" },
    { f: "Was will Gott nach Hesekiels Worten statt des steinernen Herzens geben?", a: ["Ein fleischernes Herz","Ein goldenes Herz","Ein eisernes Herz","Ein gläsernes Herz"], ref: "Hesekiel 36,26" }
  ],
  daniel: [
    { f: "Welchen babylonischen Namen bekam Daniel?", a: ["Beltsazar","Sadrach","Mesach","Abednego"], ref: "Daniel 1,7" },
    { f: "Was wollte Daniel statt der Speise des Königs essen?", a: ["Gemüse","Fisch","Brot und Honig","Trauben"], ref: "Daniel 1,12" },
    { f: "Wie oft am Tag kniete Daniel zum Gebet nieder?", a: ["Dreimal","Einmal","Siebenmal","Zwölfmal"], ref: "Daniel 6,11" },
    { f: "Welcher König ließ Daniel in die Löwengrube werfen?", a: ["Darius","Nebukadnezar","Ahab","Saul"], ref: "Daniel 6,1-17" },
    { f: "Wer verschloss den Löwen den Rachen?", a: ["Gottes Engel","Der König","Die Wächter","Daniels Freunde"], ref: "Daniel 6,23" },
    { f: "Wo erschien die Schrift, die Daniel deutete?", a: ["An der Wand","Am Himmel","Auf einem Stein","Im Sand"], ref: "Daniel 5,5" }
  ],
  hosea: [
    { f: "Wie hieß Hoseas Vater?", a: ["Beeri","Amoz","Buzi","Hilkija"], ref: "Hosea 1,1" },
    { f: "Wie hieß Hoseas Frau?", a: ["Gomer","Hulda","Peninna","Abigail"], ref: "Hosea 1,3" },
    { f: "Wie hieß Hoseas erster Sohn?", a: ["Jesreel","Joel","Samuel","Immanuel"], ref: "Hosea 1,4" },
    { f: "Was bedeutet der Name von Hoseas Sohn Lo-Ammi?", a: ["Nicht mein Volk","Gott mit uns","Mein Freund","Der Starke"], ref: "Hosea 1,9" },
    { f: "Woran hat Gott laut Hosea Wohlgefallen und nicht am Opfer?", a: ["An Liebe","An Gold","An Stärke","An Liedern"], ref: "Hosea 6,6" },
    { f: "Wie teuer erwarb Hosea seine Frau zurück?", a: ["Für 15 Silberlinge und Gerste","Für 30 Silberlinge und Wein","Für 100 Goldstücke","Für zehn Kamele"], ref: "Hosea 3,2" }
  ],
  joel: [
    { f: "Wie hieß Joels Vater?", a: ["Petuel","Beeri","Amittai","Kusi"], ref: "Joel 1,1" },
    { f: "Welche Tiere fraßen das Land kahl, von denen Joel schreibt?", a: ["Heuschrecken","Mäuse","Ziegen","Schnecken"], ref: "Joel 1,4" },
    { f: "Was soll das Volk laut Joel statt der Kleider zerreißen?", a: ["Das Herz","Die Zelte","Die Schriftrollen","Die Netze"], ref: "Joel 2,13" },
    { f: "Über wen will Gott laut Joel seinen Geist ausgießen?", a: ["Über alles Fleisch","Nur über Könige","Nur über Priester","Nur über Propheten"], ref: "Joel 3,1" },
    { f: "Was werden die Ältesten laut Joel haben?", a: ["Träume","Angst","Reichtümer","Schwerter"], ref: "Joel 3,1" },
    { f: "Welcher Apostel zitierte Joel an Pfingsten?", a: ["Petrus","Thomas","Andreas","Philippus"], ref: "Apostelgeschichte 2,14-16" }
  ],
  amos: [
    { f: "Aus welchem Ort kam Amos?", a: ["Tekoa","Bethlehem","Nazareth","Moreschet"], ref: "Amos 1,1" },
    { f: "Welche Früchte züchtete Amos?", a: ["Maulbeerfeigen","Trauben","Granatäpfel","Datteln"], ref: "Amos 7,14" },
    { f: "Welches Werkzeug sah Amos in der Hand des Herrn?", a: ["Ein Senkblei","Einen Hammer","Eine Säge","Eine Schaufel"], ref: "Amos 7,7" },
    { f: "Was für einen Korb sah Amos?", a: ["Einen Korb mit reifem Obst","Einen Korb mit Fischen","Einen Korb mit Brot","Einen leeren Korb"], ref: "Amos 8,1" },
    { f: "Welcher Priester wollte Amos aus Bethel wegschicken?", a: ["Amazja","Eli","Hilkija","Jojada"], ref: "Amos 7,10-13" },
    { f: "Was soll laut Amos wie Wasser einherfluten?", a: ["Das Recht","Der Reichtum","Der Wein","Der Zorn"], ref: "Amos 5,24" }
  ],
  obadja: [
    { f: "Was für ein Buch hat Obadja im Alten Testament geschrieben?", a: ["Das kürzeste mit nur einem Kapitel","Das längste mit 150 Kapiteln","Eines mit 66 Kapiteln","Eines mit 12 Kapiteln"], ref: "Obadja 1,1" },
    { f: "Mit welchem Volk ist Edom laut Obadja verwandt?", a: ["Mit Jakob, seinem Bruder","Mit den Philistern","Mit den Ägyptern","Mit den Persern"], ref: "Obadja 1,10" },
    { f: "Wo wohnte Edom laut Obadja?", a: ["An Felshängen","Auf Schiffen","In Zelten am Nil","In einem Wald"], ref: "Obadja 1,3" },
    { f: "Mit welchem Vogel vergleicht Obadja das stolze Edom?", a: ["Mit einem Adler","Mit einem Raben","Mit einer Taube","Mit einem Storch"], ref: "Obadja 1,4" },
    { f: "Was hat Edom laut Obadja verführt?", a: ["Der Hochmut seines Herzens","Ein falscher Prophet","Eine Landkarte","Ein Händler"], ref: "Obadja 1,3" },
    { f: "Wem wird laut Obadja am Ende das Königreich gehören?", a: ["Dem HERRN","Edom","Babel","Ägypten"], ref: "Obadja 1,21" }
  ],
  jona: [
    { f: "In welche Stadt sollte Jona gehen?", a: ["Ninive","Babel","Jerusalem","Damaskus"], ref: "Jona 1,2" },
    { f: "Wohin wollte Jona stattdessen fliehen?", a: ["Nach Tarsis","Nach Ägypten","Nach Rom","Nach Kreta"], ref: "Jona 1,3" },
    { f: "Was tat Jona im Schiff, während der Sturm tobte?", a: ["Er schlief","Er ruderte","Er sang","Er fischte"], ref: "Jona 1,5" },
    { f: "Was tat die Stadt, als Jona dort predigte?", a: ["Sie glaubte Gott und fastete","Sie jagte ihn fort","Sie lachte ihn aus","Sie machte ihn zum König"], ref: "Jona 3,5" },
    { f: "Was gab Jona Schatten?", a: ["Eine Rizinusstaude","Ein Segel","Ein Feigenbaum","Eine Wolke"], ref: "Jona 4,6" },
    { f: "Was ließ Gott kommen, das Jonas Schattenspender stach?", a: ["Einen Wurm","Eine Schlange","Einen Skorpion","Eine Biene"], ref: "Jona 4,7" }
  ],
  micha: [
    { f: "Aus welchem Ort kam Micha?", a: ["Aus Moreschet","Aus Tekoa","Aus Anatot","Aus Elkosch"], ref: "Micha 1,1" },
    { f: "Wozu werden laut Micha die Schwerter umgeschmiedet?", a: ["Zu Pflugscharen","Zu Kronen","Zu Glocken","Zu Münzen"], ref: "Micha 4,3" },
    { f: "Worunter wird laut Micha jeder ohne Schrecken sitzen?", a: ["Unter seinem Weinstock und Feigenbaum","Unter einer Palme am Nil","Unter dem Stadttor","Unter einem Zeltdach"], ref: "Micha 4,4" },
    { f: "Was fordert der HERR laut Micha vom Menschen?", a: ["Recht tun, Liebe üben und demütig wandeln","Viel Gold opfern","Einen Turm bauen","Jeden Tag fasten"], ref: "Micha 6,8" },
    { f: "Wie beschreibt Micha den Ort, aus dem der Herrscher kommt?", a: ["Als klein unter den Hauptorten von Juda","Als größte Stadt der Welt","Als Stadt am Meer","Als Festung auf einem Berg"], ref: "Micha 5,1" },
    { f: "Wohin wirft Gott laut Micha die Sünden?", a: ["In die Tiefe des Meeres","In die Wüste","Ins Feuer","In einen Brunnen"], ref: "Micha 7,19" }
  ],
  nahum: [
    { f: "Woher kam Nahum?", a: ["Aus Elkosch","Aus Tekoa","Aus Nazareth","Aus Babel"], ref: "Nahum 1,1" },
    { f: "Über welche Stadt sprach Nahum?", a: ["Ninive","Jericho","Rom","Jerusalem"], ref: "Nahum 1,1" },
    { f: "Was ist der HERR laut Nahum am Tag der Not?", a: ["Eine Zuflucht","Ein Fremder","Ein Schläfer","Ein Wanderer"], ref: "Nahum 1,7" },
    { f: "Wie beschreibt Nahum den HERRN in seinem Zorn?", a: ["Er ist langsam zum Zorn und von großer Kraft","Er ist schnell zornig","Er ist nie zornig","Er vergisst alles"], ref: "Nahum 1,3" },
    { f: "Was sind laut Nahum die Wolken?", a: ["Der Staub seiner Füße","Die Schafe des Himmels","Der Rauch der Berge","Die Segel der Schiffe"], ref: "Nahum 1,3" },
    { f: "Wessen Füße sieht Nahum auf den Bergen?", a: ["Die eines Freudenboten, der Frieden verkündet","Die eines Königs auf der Flucht","Die eines Löwen","Die eines Hirten"], ref: "Nahum 2,1" }
  ],
  habakuk: [
    { f: "Womit beginnt Habakuk sein Gespräch mit Gott?", a: ["Mit der Frage: Wie lange?","Mit einem Danklied","Mit einem Traum","Mit einer Bitte um Regen"], ref: "Habakuk 1,2" },
    { f: "Welches Volk kündigte Gott Habakuk an?", a: ["Die Chaldäer","Die Ägypter","Die Philister","Die Römer"], ref: "Habakuk 1,6" },
    { f: "Wohin stellte sich Habakuk, um Gottes Antwort zu erwarten?", a: ["Auf seine Warte","Ans Ufer des Meeres","In den Tempelhof","Unter einen Baum"], ref: "Habakuk 2,1" },
    { f: "Worauf sollte Habakuk die Offenbarung schreiben?", a: ["Auf Tafeln","Auf Leder","In den Sand","An die Stadtmauer"], ref: "Habakuk 2,2" },
    { f: "Wodurch wird der Gerechte laut Habakuk leben?", a: ["Durch seinen Glauben","Durch sein Geld","Durch seine Kraft","Durch sein Schwert"], ref: "Habakuk 2,4" },
    { f: "Mit welchem Tier vergleicht Habakuk seine Füße?", a: ["Mit den Hirschen","Mit den Löwen","Mit den Pferden","Mit den Ziegen"], ref: "Habakuk 3,19" }
  ],
  zephanja: [
    { f: "Unter welchem König wirkte Zephanja?", a: ["Josia","Saul","Salomo","Ahab"], ref: "Zephanja 1,1" },
    { f: "Wie hieß Zephanjas Vater?", a: ["Kuschi","Beeri","Petuel","Amoz"], ref: "Zephanja 1,1" },
    { f: "Was ist laut Zephanja nahe?", a: ["Der große Tag des HERRN","Das Ende des Winters","Die Hochzeit des Königs","Der Bau der Mauer"], ref: "Zephanja 1,14" },
    { f: "Was sollen die Demütigen laut Zephanja suchen?", a: ["Den HERRN","Gold","Eine neue Stadt","Den König"], ref: "Zephanja 2,3" },
    { f: "Was ist der HERR laut Zephanja in der Mitte Jerusalems?", a: ["Ein Held, der rettet","Ein Gast auf der Reise","Ein Fremder","Ein Wächter, der schläft"], ref: "Zephanja 3,17" },
    { f: "Wozu ruft Zephanja die Tochter Zion auf?", a: ["Zum Jubeln","Zum Schweigen","Zum Fliehen","Zum Kämpfen"], ref: "Zephanja 3,14" }
  ],
  haggai: [
    { f: "Unter welchem Perserkönig redete Haggai?", a: ["Darius","Nebukadnezar","Sanherib","Herodes"], ref: "Haggai 1,1" },
    { f: "Was lag noch wüst da, während das Volk in getäfelten Häusern wohnte?", a: ["Das Haus des HERRN","Der Marktplatz","Die Straße nach Babel","Der Hafen"], ref: "Haggai 1,4" },
    { f: "Wohin legte der Lohnarbeiter laut Haggai seinen Lohn?", a: ["In einen löchrigen Beutel","In eine Truhe aus Gold","In die Erde","In den Fluss"], ref: "Haggai 1,6" },
    { f: "Was sollte das Volk vom Bergland holen?", a: ["Holz","Schafe","Wasser","Gold"], ref: "Haggai 1,8" },
    { f: "Zu welchem Statthalter sprach Haggai?", a: ["Zu Serubbabel","Zu Pilatus","Zu Nehemia","Zu Joseph"], ref: "Haggai 1,1" },
    { f: "Was sagte Gott dem Volk durch Haggai zu?", a: ["Ich bin mit euch","Ich vergesse euch","Ich gebe euch einen König","Ich schicke euch nach Babel"], ref: "Haggai 1,13" }
  ],
  sacharja: [
    { f: "Wie hieß Sacharjas Vater?", a: ["Berechja","Amoz","Beeri","Petuel"], ref: "Sacharja 1,1" },
    { f: "Auf welchem Tier kommt der König laut Sacharja?", a: ["Auf einem Esel","Auf einem Kamel","Auf einem Löwen","Auf einem Elefanten"], ref: "Sacharja 9,9" },
    { f: "Was für einen Leuchter sah Sacharja?", a: ["Einen ganz aus Gold","Einen aus Holz","Einen aus Ton","Einen zerbrochenen"], ref: "Sacharja 4,2" },
    { f: "Welche Bäume standen neben dem Leuchter, den Sacharja sah?", a: ["Zwei Ölbäume","Zwei Palmen","Zwei Zedern","Zwei Feigenbäume"], ref: "Sacharja 4,3" },
    { f: "Wie beschreibt Sacharja die Schriftrolle, die er sah?", a: ["Sie flog","Sie brannte","Sie war versiegelt","Sie schwamm"], ref: "Sacharja 5,1-2" },
    { f: "Wie viele Silberlinge nennt Sacharja als Lohn?", a: ["30","20","12","100"], ref: "Sacharja 11,12" }
  ],
  maleachi: [
    { f: "Wo steht das Buch Maleachi im Alten Testament?", a: ["Ganz am Ende","Ganz am Anfang","In der Mitte","Direkt nach den Psalmen"], ref: "Maleachi 1,1" },
    { f: "Was sagte der HERR durch Maleachi zu Israel?", a: ["Ich habe euch geliebt","Ich kenne euch nicht","Ich bin müde","Ich schweige"], ref: "Maleachi 1,2" },
    { f: "Wen will Gott laut Maleachi vor dem großen Tag senden?", a: ["Den Propheten Elia","Den König Saul","Den Richter Gideon","Den Hohenpriester Eli"], ref: "Maleachi 3,23" },
    { f: "Was sollte das Volk laut Maleachi ganz in das Vorratshaus bringen?", a: ["Den Zehnten","Die Waffen","Die Schriftrollen","Den Wein"], ref: "Maleachi 3,10" },
    { f: "Was will Gott laut Maleachi öffnen, um Segen auszuschütten?", a: ["Die Fenster des Himmels","Die Tore der Stadt","Die Türen des Tempels","Die Brunnen der Tiefe"], ref: "Maleachi 3,10" },
    { f: "Womit vergleicht Maleachi den Boten, der reinigt?", a: ["Mit dem Feuer des Schmelzers","Mit einem Sommerregen","Mit einem Besen","Mit einem Hirten"], ref: "Maleachi 3,2" }
  ],
  zacharias: [
    { f: "Wo erschien Zacharias der Engel?", a: ["Am Räucheraltar im Tempel","Auf dem Feld","In seinem Haus","Am Jordan"], ref: "Lukas 1,9-11" },
    { f: "Wie hieß der Engel, der zu Zacharias sprach?", a: ["Gabriel","Michael","Raphael","Uriel"], ref: "Lukas 1,19" },
    { f: "Warum wurde Zacharias stumm?", a: ["Er glaubte den Worten des Engels nicht","Er hatte gelogen","Er war krank","Er hatte ein Gelübde abgelegt"], ref: "Lukas 1,20" },
    { f: "Worauf schrieb Zacharias den Namen seines Sohnes?", a: ["Auf ein Täfelchen","In den Sand","Auf eine Schriftrolle","An die Wand"], ref: "Lukas 1,63" },
    { f: "Welchen Namen schrieb Zacharias auf?", a: ["Johannes","Zacharias","Jakobus","Simon"], ref: "Lukas 1,63" },
    { f: "Was tat Zacharias als Erstes, als er wieder reden konnte?", a: ["Er lobte Gott","Er rief nach seiner Frau","Er beschwerte sich","Er bat um Wein"], ref: "Lukas 1,64" }
  ],
  elisabeth: [
    { f: "Wie hieß Elisabeths Mann?", a: ["Zacharias","Joseph","Simeon","Kleopas"], ref: "Lukas 1,5" },
    { f: "Aus wessen Familie stammte Elisabeth?", a: ["Von den Töchtern Aarons","Von den Töchtern Lots","Von den Töchtern Hiobs","Von den Töchtern Labans"], ref: "Lukas 1,5" },
    { f: "Wie hieß Elisabeths Sohn?", a: ["Johannes","Jesus","Jakobus","Judas"], ref: "Lukas 1,57-60" },
    { f: "Was geschah, als Elisabeth Marias Gruß hörte?", a: ["Das Kind hüpfte in ihrem Leib","Ein Stern erschien","Die Erde bebte","Sie wurde stumm"], ref: "Lukas 1,41" },
    { f: "Wie nannte Elisabeth Maria?", a: ["Gesegnet unter den Frauen","Königin von Saba","Tochter Aarons","Mutter in Israel"], ref: "Lukas 1,42" },
    { f: "Wie lange blieb Maria etwa bei Elisabeth?", a: ["Drei Monate","Drei Tage","Ein Jahr","Sieben Wochen"], ref: "Lukas 1,56" }
  ],
  maria: [
    { f: "In welcher Stadt wohnte Maria, als der Engel kam?", a: ["In Nazareth","In Bethlehem","In Jerusalem","In Kapernaum"], ref: "Lukas 1,26-27" },
    { f: "Was antwortete Maria dem Engel?", a: ["Mir geschehe nach deinem Wort!","Lass mir ein Jahr Zeit!","Sende eine andere!","Ich fürchte mich vor Herodes!"], ref: "Lukas 1,38" },
    { f: "Zu wem ging Maria danach ins Bergland?", a: ["Zu Elisabeth","Zu Hanna","Zu Martha","Zu Priscilla"], ref: "Lukas 1,39-40" },
    { f: "Wo legte Maria ihr neugeborenes Kind hin?", a: ["In eine Krippe","In ein Kästchen","In eine Wiege aus Gold","In ein Boot"], ref: "Lukas 2,7" },
    { f: "Was tat Maria mit den Worten der Hirten?", a: ["Sie behielt sie und bewegte sie in ihrem Herzen","Sie schrieb sie auf","Sie erzählte sie Herodes","Sie glaubte sie nicht"], ref: "Lukas 2,19" },
    { f: "Wo stand Maria, als Jesus starb?", a: ["Beim Kreuz","Am Stadttor","Im Tempel","Am Jordan"], ref: "Johannes 19,25" }
  ],
  josephm: [
    { f: "Welchen Beruf hatte Joseph, der Mann Marias?", a: ["Zimmermann","Fischer","Zöllner","Hirte"], ref: "Matthäus 13,55" },
    { f: "Wie redete der Engel des Herrn mit Joseph?", a: ["Im Traum","Durch einen Brief","Auf dem Marktplatz","Durch einen Propheten"], ref: "Matthäus 1,20" },
    { f: "Wie nannte Joseph den Sohn Marias?", a: ["Jesus","Johannes","David","Jakob"], ref: "Matthäus 1,25" },
    { f: "Wohin floh Joseph mit Maria und dem Kind?", a: ["Nach Ägypten","Nach Rom","Nach Babel","Nach Syrien"], ref: "Matthäus 2,14" },
    { f: "Vor wem floh Joseph mit der Familie?", a: ["Vor Herodes","Vor Pilatus","Vor dem Pharao","Vor dem Kaiser Augustus"], ref: "Matthäus 2,13" },
    { f: "In welcher Stadt wohnte Joseph nach der Rückkehr?", a: ["In Nazareth","In Jerusalem","In Jericho","In Damaskus"], ref: "Matthäus 2,23" }
  ],
  hirten: [
    { f: "Was taten die Hirten in der Nacht auf dem Feld?", a: ["Sie bewachten ihre Herde","Sie feierten ein Fest","Sie bauten einen Zaun","Sie suchten ein Schaf"], ref: "Lukas 2,8" },
    { f: "Was sagte der Engel den Hirten zuerst?", a: ["Fürchtet euch nicht!","Kehrt um!","Steht auf!","Seid still!"], ref: "Lukas 2,10" },
    { f: "Welches Zeichen nannte der Engel den Hirten?", a: ["Ein Kind in Windeln in einer Krippe","Einen Regenbogen über dem Stall","Ein Lamm am Stadttor","Einen brennenden Busch"], ref: "Lukas 2,12" },
    { f: "Was lobte Gott plötzlich zusammen mit dem Engel?", a: ["Die Menge der himmlischen Heerscharen","Ein Chor aus Jerusalem","Die Weisen","Die Priester im Tempel"], ref: "Lukas 2,13" },
    { f: "Wie gingen die Hirten nach Bethlehem?", a: ["Eilends","Heimlich","Zögernd","Erst nach einer Woche"], ref: "Lukas 2,15-16" },
    { f: "Was taten die Hirten, nachdem sie das Kind gesehen hatten?", a: ["Sie machten das Wort überall bekannt","Sie schwiegen darüber","Sie zogen nach Ägypten","Sie gingen zu Herodes"], ref: "Lukas 2,17" }
  ],
  simeon: [
    { f: "In welcher Stadt lebte Simeon?", a: ["In Jerusalem","In Nazareth","In Jericho","In Bethlehem"], ref: "Lukas 2,25" },
    { f: "Was hatte der Heilige Geist Simeon verheißen?", a: ["Er werde vor seinem Tod den Gesalbten des Herrn sehen","Er werde Hoherpriester","Er werde hundert Jahre alt","Er werde einen Sohn bekommen"], ref: "Lukas 2,26" },
    { f: "Wo traf Simeon Jesus und seine Eltern?", a: ["Im Tempel","Auf dem Feld","Am Brunnen","In der Herberge"], ref: "Lukas 2,27" },
    { f: "Was tat Simeon mit dem Kind?", a: ["Er nahm es auf die Arme","Er taufte es","Er schenkte ihm Gold","Er gab ihm einen Namen"], ref: "Lukas 2,28" },
    { f: "Wofür ist Jesus nach Simeons Worten ein Licht?", a: ["Zur Offenbarung für die Heiden","Für die Schiffe auf dem Meer","Nur für die Priester","Für den König Herodes"], ref: "Lukas 2,32" },
    { f: "Was wird nach Simeons Worten durch Marias Seele dringen?", a: ["Ein Schwert","Ein Lied","Ein Pfeil","Ein Dorn"], ref: "Lukas 2,35" }
  ],
  hannap: [
    { f: "Wie hieß Hannas Vater?", a: ["Phanuel","Elkana","Simeon","Zacharias"], ref: "Lukas 2,36" },
    { f: "Aus welchem Stamm kam Hanna, die Prophetin?", a: ["Asser","Juda","Levi","Benjamin"], ref: "Lukas 2,36" },
    { f: "Wie viele Jahre hatte Hanna mit ihrem Mann gelebt?", a: ["Sieben","Zwei","Zwanzig","Vierzig"], ref: "Lukas 2,36" },
    { f: "Welche Zahl nennt die Bibel bei Hannas Witwenjahren?", a: ["84","40","60","100"], ref: "Lukas 2,37" },
    { f: "Womit diente Hanna Gott Tag und Nacht?", a: ["Mit Fasten und Beten","Mit Weben und Nähen","Mit Kochen und Backen","Mit Harfe und Flöte"], ref: "Lukas 2,37" },
    { f: "Zu wem redete Hanna über das Kind?", a: ["Zu allen, die auf die Erlösung warteten","Nur zu Herodes","Nur zu ihrer Familie","Zu niemandem"], ref: "Lukas 2,38" }
  ],
  weise: [
    { f: "Woher kamen die Weisen?", a: ["Aus dem Morgenland","Aus Rom","Aus Ägypten","Aus Galiläa"], ref: "Matthäus 2,1" },
    { f: "Wen fragten die Weisen nach dem neugeborenen König?", a: ["Die Leute in Jerusalem","Die Hirten auf dem Feld","Den Kaiser in Rom","Die Fischer am See"], ref: "Matthäus 2,1-2" },
    { f: "Welche Geschenke brachten die Weisen?", a: ["Gold, Weihrauch und Myrrhe","Silber, Öl und Wein","Brot, Milch und Honig","Perlen, Seide und Salz"], ref: "Matthäus 2,11" },
    { f: "Was taten die Weisen, als sie das Kind sahen?", a: ["Sie fielen nieder und beteten es an","Sie sangen ein Lied","Sie schrieben alles auf","Sie nahmen es mit"], ref: "Matthäus 2,11" },
    { f: "Wer schickte die Weisen nach Bethlehem?", a: ["Herodes","Pilatus","Johannes der Täufer","Zacharias"], ref: "Matthäus 2,8" },
    { f: "Warum kehrten die Weisen auf einem anderen Weg heim?", a: ["Sie wurden im Traum gewarnt","Der Weg war überflutet","Sie hatten sich verirrt","Ihre Kamele waren müde"], ref: "Matthäus 2,12" }
  ],
  herodesgross: [
    { f: "Wer kam zu Herodes und fragte nach dem König der Juden?", a: ["Weise aus dem Morgenland","Hirten vom Feld","Römische Soldaten","Priester aus Ägypten"], ref: "Matthäus 2,1-2" },
    { f: "Wie reagierte Herodes auf ihre Frage?", a: ["Er erschrak","Er freute sich","Er schlief weiter","Er lachte"], ref: "Matthäus 2,3" },
    { f: "Wen fragte er, wo der Christus geboren werden soll?", a: ["Die obersten Priester und Schriftgelehrten","Seine Söhne","Den Kaiser","Die Hirten"], ref: "Matthäus 2,4" },
    { f: "Was behauptete er, tun zu wollen?", a: ["Das Kind anbeten","Dem Kind Gold bringen","Das Kind segnen","Dem Kind einen Palast bauen"], ref: "Matthäus 2,8" },
    { f: "In welches Land floh Joseph mit Maria und dem Kind vor ihm?", a: ["Nach Ägypten","Nach Syrien","Nach Rom","Nach Persien"], ref: "Matthäus 2,13-14" },
    { f: "Wann konnte die Familie zurückkehren?", a: ["Als Herodes gestorben war","Nach dem Passahfest","Als Herodes sie einlud","Nach drei Tagen"], ref: "Matthäus 2,19-20" }
  ],
  taeufer: [
    { f: "Woraus war das Gewand von Johannes dem Täufer?", a: ["Aus Kamelhaaren","Aus Seide","Aus Schaffell","Aus Purpur"], ref: "Matthäus 3,4" },
    { f: "Was aß Johannes der Täufer?", a: ["Heuschrecken und wilden Honig","Brot und Fisch","Feigen und Käse","Manna und Wachteln"], ref: "Matthäus 3,4" },
    { f: "In welchem Fluss taufte Johannes?", a: ["Im Jordan","Im Nil","Im Euphrat","Im Kison"], ref: "Matthäus 3,6" },
    { f: "Wie sah der Geist Gottes aus, als Johannes Jesus taufte?", a: ["Wie eine Taube","Wie ein Adler","Wie eine Wolke","Wie ein Stern"], ref: "Matthäus 3,16" },
    { f: "Wie nannte Johannes der Täufer Jesus?", a: ["Das Lamm Gottes","Der Löwe von Edom","Der Prophet Elia","Der Sohn des Zebedäus"], ref: "Johannes 1,29" },
    { f: "Wer ließ Johannes den Täufer ins Gefängnis werfen?", a: ["Herodes","Pilatus","Kajaphas","Saulus"], ref: "Matthäus 14,3" }
  ],
  petrus: [
    { f: "Welchen Beruf hatte Petrus?", a: ["Fischer","Zöllner","Zeltmacher","Arzt"], ref: "Matthäus 4,18" },
    { f: "Was bedeutet der Name, den Jesus Simon gab: Kephas?", a: ["Stein","Donner","Licht","Hirte"], ref: "Johannes 1,42" },
    { f: "Worauf ging Petrus Jesus entgegen?", a: ["Auf dem Wasser","Auf glühenden Kohlen","Auf einem Seil","Auf einer Brücke"], ref: "Matthäus 14,29" },
    { f: "Wie oft verleugnete Petrus Jesus, bevor der Hahn krähte?", a: ["Dreimal","Einmal","Siebenmal","Zehnmal"], ref: "Matthäus 26,75" },
    { f: "Was sollte Petrus nach Jesu Worten weiden?", a: ["Seine Schafe","Seine Rinder","Seine Kamele","Seine Tauben"], ref: "Johannes 21,17" },
    { f: "Wie viele Menschen kamen am Tag der Pfingstpredigt des Petrus hinzu?", a: ["Etwa 3 000","Etwa 120","Etwa 500","Etwa 40"], ref: "Apostelgeschichte 2,41" }
  ],
  andreas: [
    { f: "Wie war Andreas mit Simon Petrus verwandt?", a: ["Er war sein Bruder","Er war sein Vater","Er war sein Sohn","Er war sein Schwager"], ref: "Johannes 1,40" },
    { f: "Wessen Jünger war Andreas, bevor er Jesus nachfolgte?", a: ["Johannes des Täufers","Des Paulus","Des Gamaliel","Des Nikodemus"], ref: "Johannes 1,35-40" },
    { f: "Was sagte Andreas zu seinem Bruder?", a: ["Wir haben den Messias gefunden","Wir haben viele Fische gefangen","Wir müssen fliehen","Wir gehen nach Rom"], ref: "Johannes 1,41" },
    { f: "Aus welcher Stadt kam Andreas?", a: ["Bethsaida","Nazareth","Jericho","Bethanien"], ref: "Johannes 1,44" },
    { f: "Von wem erzählte Andreas Jesus, als viele Menschen hungrig waren?", a: ["Von einem Knaben mit Broten und Fischen","Von einem reichen Bäcker","Von einer Witwe mit Mehl","Von einem Hirten mit Käse"], ref: "Johannes 6,8-9" },
    { f: "Was tat Andreas gerade, als Jesus ihn am See berief?", a: ["Er warf das Netz ins Meer","Er schlief im Boot","Er verkaufte Fische","Er baute ein Haus"], ref: "Matthäus 4,18" }
  ],
  jakobusz: [
    { f: "Wie hieß der Bruder von Jakobus, dem Sohn des Zebedäus?", a: ["Johannes","Andreas","Philippus","Thomas"], ref: "Markus 1,19" },
    { f: "Was tat Jakobus gerade, als Jesus ihn berief?", a: ["Er flickte die Netze","Er saß am Zoll","Er schlief","Er pflügte"], ref: "Markus 1,19" },
    { f: "Wen ließ Jakobus im Boot zurück, als er Jesus folgte?", a: ["Seinen Vater und die Tagelöhner","Seine Mutter","Seine Kinder","Petrus und Andreas"], ref: "Markus 1,20" },
    { f: "Welchen Beinamen gab Jesus Jakobus und seinem Bruder?", a: ["Söhne des Donners","Söhne des Trostes","Söhne des Lichts","Söhne des Meeres"], ref: "Markus 3,17" },
    { f: "Was sah Jakobus auf dem Berg zusammen mit Petrus und Johannes?", a: ["Wie Jesus verklärt wurde","Wie die Sonne stillstand","Eine Leiter zum Himmel","Einen brennenden Dornbusch"], ref: "Markus 9,2" },
    { f: "Wer ließ Jakobus mit dem Schwert töten?", a: ["König Herodes","Pilatus","Kaiser Augustus","Felix"], ref: "Apostelgeschichte 12,1-2" }
  ],
  johannes: [
    { f: "Wie hieß der Vater des Johannes?", a: ["Zebedäus","Alphäus","Jona","Zacharias"], ref: "Matthäus 4,21" },
    { f: "Wo war der Jünger, den Jesus lieb hatte, beim letzten Mahl?", a: ["An der Seite Jesu","An der Tür","Draußen im Hof","Auf dem Dach"], ref: "Johannes 13,23" },
    { f: "Wen vertraute Jesus diesem Jünger am Kreuz an?", a: ["Seine Mutter","Petrus","Maria Magdalena","Lazarus"], ref: "Johannes 19,26-27" },
    { f: "Wer lief schneller zum Grab: Petrus oder der andere Jünger?", a: ["Der andere Jünger","Petrus","Beide gleich schnell","Keiner von beiden lief"], ref: "Johannes 20,4" },
    { f: "Mit wem ging Johannes zum Tempel, als ein Gelähmter geheilt wurde?", a: ["Mit Petrus","Mit Paulus","Mit Thomas","Mit Barnabas"], ref: "Apostelgeschichte 3,1-7" },
    { f: "Auf welcher Insel war Johannes, als er die Offenbarung empfing?", a: ["Patmos","Kreta","Zypern","Malta"], ref: "Offenbarung 1,9" }
  ],
  philippus: [
    { f: "Aus welcher Stadt kam Philippus?", a: ["Bethsaida","Kapernaum","Nazareth","Jerusalem"], ref: "Johannes 1,44" },
    { f: "Was sagte Jesus zu Philippus, als er ihn fand?", a: ["Folge mir nach!","Geh nach Hause!","Fürchte dich nicht!","Schweig still!"], ref: "Johannes 1,43" },
    { f: "Wem erzählte Philippus, dass sie den Messias gefunden haben?", a: ["Nathanael","Nikodemus","Zachäus","Thomas"], ref: "Johannes 1,45" },
    { f: "Welche Summe reichte nach Philippus nicht für Brot für alle?", a: ["200 Denare","30 Silberlinge","10 Talente","50 Denare"], ref: "Johannes 6,7" },
    { f: "Wer bat Philippus, Jesus sehen zu dürfen?", a: ["Einige Griechen","Die Pharisäer","Römische Soldaten","Die Weisen"], ref: "Johannes 12,20-21" },
    { f: "Worum bat Philippus Jesus?", a: ["Zeige uns den Vater!","Gib uns Regen!","Lass Feuer fallen!","Mach uns reich!"], ref: "Johannes 14,8" }
  ],
  bartholomaeus: [
    { f: "Wen sollten Bartholomäus und die anderen fürchten, nicht aber die Menschen?", a: ["Gott","Den Kaiser","Die Pharisäer","Den Sturm"], ref: "Matthäus 10,28" },
    { f: "Mit wem zusammen wird Bartholomäus in der Liste der Apostel genannt?", a: ["Mit Philippus","Mit Judas Ischariot","Mit Paulus","Mit Barnabas"], ref: "Matthäus 10,3" },
    { f: "Worüber gab Jesus Bartholomäus und den anderen Vollmacht?", a: ["Über die unreinen Geister","Über die Römer","Über das Wetter","Über die Könige"], ref: "Matthäus 10,1" },
    { f: "Zu wem sollten Bartholomäus und die anderen zuerst gehen?", a: ["Zu den verlorenen Schafen des Hauses Israel","Zum Kaiser nach Rom","Zu den Griechen","Zu den Ägyptern"], ref: "Matthäus 10,6" },
    { f: "Was tat Jesus, bevor er Bartholomäus und die anderen erwählte?", a: ["Er betete die ganze Nacht","Er fastete 40 Tage","Er taufte im Jordan","Er predigte im Tempel"], ref: "Lukas 6,12-14" },
    { f: "Wo war Bartholomäus nach der Himmelfahrt Jesu mit den anderen?", a: ["Im Obergemach in Jerusalem","Auf dem See Genezareth","In Damaskus","In Rom"], ref: "Apostelgeschichte 1,12-13" }
  ],
  thomas: [
    { f: "Was bedeutet der Beiname des Thomas: Didymus?", a: ["Zwilling","Zweifler","Fischer","Fels"], ref: "Johannes 11,16" },
    { f: "Wohin wollte Thomas mitgehen, sogar um mit Jesus zu sterben?", a: ["Zu Lazarus nach Judäa","Nach Rom","Auf den Berg Sinai","Nach Ägypten"], ref: "Johannes 11,14-16" },
    { f: "Was fragte Thomas Jesus vor dessen Tod?", a: ["Wie können wir den Weg kennen?","Wer ist der Größte?","Was bekommen wir dafür?","Wann essen wir?"], ref: "Johannes 14,5" },
    { f: "Was wollte Thomas sehen, um zu glauben?", a: ["Die Nägelmale an den Händen Jesu","Einen Engel","Das leere Grab","Den Stein vor dem Grab"], ref: "Johannes 20,25" },
    { f: "Wie viele Tage später kam Jesus wieder, als Thomas dabei war?", a: ["Acht","Einen","Drei","Vierzig"], ref: "Johannes 20,26" },
    { f: "Wen nannte Jesus gegenüber Thomas glückselig?", a: ["Die nicht sehen und doch glauben","Die alles verstehen","Die viel besitzen","Die immer stark sind"], ref: "Johannes 20,29" }
  ],
  matthaeus: [
    { f: "Welchen Beruf hatte Matthäus?", a: ["Zöllner","Fischer","Arzt","Hirte"], ref: "Matthäus 10,3" },
    { f: "Wo saß Matthäus, als Jesus ihn sah?", a: ["An der Zollstätte","Im Boot","Auf einem Baum","Im Tempel"], ref: "Matthäus 9,9" },
    { f: "Wie heißt Matthäus im Lukasevangelium?", a: ["Levi","Simon","Nathanael","Kephas"], ref: "Lukas 5,27" },
    { f: "Was tat Matthäus, als Jesus sagte: „Folge mir nach“?", a: ["Er stand auf und folgte ihm","Er bat um Bedenkzeit","Er lief davon","Er zählte weiter sein Geld"], ref: "Matthäus 9,9" },
    { f: "Was bereitete Matthäus (Levi) für Jesus in seinem Haus?", a: ["Ein großes Mahl","Ein Bett","Ein Bad","Ein Konzert"], ref: "Lukas 5,29" },
    { f: "Wer braucht nach Jesu Worten im Haus des Matthäus den Arzt?", a: ["Die Kranken","Die Starken","Die Reichen","Die Pharisäer"], ref: "Matthäus 9,12" }
  ],
  jakobusa: [
    { f: "Wie hieß der Vater dieses Jakobus?", a: ["Alphäus","Zebedäus","Jona","Joseph"], ref: "Matthäus 10,3" },
    { f: "Wen nimmt laut Jesus auf, wer Jakobus und die anderen aufnimmt?", a: ["Jesus selbst","Den Hohenpriester","Den Kaiser","Einen Engel"], ref: "Matthäus 10,40" },
    { f: "Was sollten Jakobus und die anderen Apostel verkündigen?", a: ["Das Reich der Himmel ist nahe","Der Kaiser kommt","Der Tempel ist fertig","Die Steuern steigen"], ref: "Matthäus 10,7" },
    { f: "Was sollte Jakobus nach Jesu Auftrag nicht mitnehmen?", a: ["Gold und Silber","Sein Gebet","Seinen Namen","Seinen Glauben"], ref: "Matthäus 10,9" },
    { f: "Wo berief Jesus Jakobus und die anderen zu Aposteln?", a: ["Auf einem Berg","In einem Boot","Im Tempel","In einem Weinberg"], ref: "Markus 3,13-18" },
    { f: "Was tat Jakobus mit den anderen nach der Himmelfahrt Jesu?", a: ["Sie blieben einmütig im Gebet","Sie gingen wieder fischen","Sie flohen nach Ägypten","Sie bauten eine Stadt"], ref: "Apostelgeschichte 1,13-14" }
  ],
  thaddaeus: [
    { f: "Mit welchem anderen Namen nennt Matthäus Thaddäus?", a: ["Lebbäus","Levi","Didymus","Barsabas"], ref: "Matthäus 10,3" },
    { f: "Von wo sollten Thaddäus und die anderen verkündigen, was sie gehört hatten?", a: ["Von den Dächern","Von den Schiffen","Von den Bergen","Von der Stadtmauer"], ref: "Matthäus 10,27" },
    { f: "Womit vergleicht Jesus Thaddäus und die anderen, als er sie aussandte?", a: ["Mit Schafen mitten unter Wölfen","Mit Löwen in der Wüste","Mit Adlern am Himmel","Mit Fischen im Netz"], ref: "Matthäus 10,16" },
    { f: "Wie klug sollten Thaddäus und die anderen sein?", a: ["Wie die Schlangen","Wie die Eulen","Wie die Füchse","Wie die Ameisen"], ref: "Matthäus 10,16" },
    { f: "Wie ohne Falsch sollten Thaddäus und die anderen sein?", a: ["Wie die Tauben","Wie die Lämmer","Wie die Hirsche","Wie die Esel"], ref: "Matthäus 10,16" },
    { f: "Wie sandte Jesus Thaddäus und die anderen aus?", a: ["Je zwei und zwei","Jeden allein","Alle zwölf zusammen","In drei Schiffen"], ref: "Markus 6,7" }
  ],
  simonk: [
    { f: "Welchen Beinamen hat dieser Simon im Lukasevangelium?", a: ["Zelot","Petrus","Kyrene","Donnersohn"], ref: "Lukas 6,15" },
    { f: "Was ist laut Jesus bei Simon und den anderen alles gezählt?", a: ["Die Haare auf ihrem Haupt","Die Schritte auf dem Weg","Die Münzen im Gürtel","Die Tage der Reise"], ref: "Matthäus 10,30" },
    { f: "Welcher andere Apostel hieß auch Simon?", a: ["Petrus","Johannes","Thomas","Matthäus"], ref: "Matthäus 10,2" },
    { f: "Was sollten Simon und die anderen tun, wenn sie ein Haus betraten?", a: ["Es grüßen","Es kaufen","Es fegen","Es bewachen"], ref: "Matthäus 10,12" },
    { f: "Welche Vollmacht gab Jesus Simon und den anderen?", a: ["Jede Krankheit zu heilen","Könige abzusetzen","Steuern einzunehmen","Soldaten zu befehlen"], ref: "Matthäus 10,1" },
    { f: "Was sollten Simon und die anderen umsonst geben?", a: ["Was sie umsonst empfangen hatten","Ihre Häuser","Ihre Boote","Ihren Lohn"], ref: "Matthäus 10,8" }
  ],
  judas: [
    { f: "Für wie viele Silberlinge verriet Judas Jesus?", a: ["30","20","10","100"], ref: "Matthäus 26,15" },
    { f: "Mit welchem Zeichen verriet Judas Jesus?", a: ["Mit einem Kuss","Mit einem Pfiff","Mit einer Fackel","Mit einem Lied"], ref: "Matthäus 26,48-49" },
    { f: "Welche Aufgabe hatte Judas unter den Jüngern?", a: ["Er verwaltete den Beutel mit dem Geld","Er kochte für alle","Er steuerte das Boot","Er schrieb alles auf"], ref: "Johannes 12,6" },
    { f: "Was tat Judas mit dem Geld, als es ihn reute?", a: ["Er warf es im Tempel hin","Er schenkte es den Armen","Er vergrub es","Er kaufte ein Boot"], ref: "Matthäus 27,3-5" },
    { f: "Was sagte Judas zu den obersten Priestern, als es ihn reute?", a: ["Ich habe unschuldiges Blut verraten","Ich will mehr Geld","Ich kenne ihn nicht","Ich war es nicht"], ref: "Matthäus 27,4" },
    { f: "Was kauften die obersten Priester von dem Geld des Judas?", a: ["Den Acker des Töpfers","Einen Weinberg","Zehn Lämmer","Einen neuen Vorhang"], ref: "Matthäus 27,7" }
  ],
  koenigbeamter: [
    { f: "Wer war krank?", a: ["Sein Sohn","Seine Frau","Sein Knecht","Sein Vater"], ref: "Johannes 4,46" },
    { f: "In welcher Stadt lag der Kranke?", a: ["In Kapernaum","In Jerusalem","In Jericho","In Nain"], ref: "Johannes 4,46" },
    { f: "In welchem Ort war Jesus, als der Beamte kam?", a: ["In Kana","In Nazareth","In Bethanien","In Sichar"], ref: "Johannes 4,46" },
    { f: "Was sagte Jesus zu ihm?", a: ["Geh hin, dein Sohn lebt!","Ich komme morgen!","Bring ihn her!","Bete drei Tage!"], ref: "Johannes 4,50" },
    { f: "Zu welcher Stunde verließ das Fieber den Kranken?", a: ["Zur siebten Stunde","Zur dritten Stunde","Um Mitternacht","Zur elften Stunde"], ref: "Johannes 4,52" },
    { f: "Wer glaubte danach mit ihm?", a: ["Sein ganzes Haus","Niemand","Nur sein Bruder","Das ganze Heer"], ref: "Johannes 4,53" }
  ],
  gelaehmter: [
    { f: "Wie viele Männer trugen den Gelähmten?", a: ["Vier","Zwei","Sechs","Zwölf"], ref: "Markus 2,3" },
    { f: "Warum kamen sie nicht zu Jesus hinein?", a: ["Wegen der Menge","Weil die Tür zerbrochen war","Weil es Nacht war","Weil Petrus sie wegschickte"], ref: "Markus 2,4" },
    { f: "Wie brachten sie ihn zu Jesus?", a: ["Durch das geöffnete Dach","Durch ein Fenster","Durch den Keller","Über den See"], ref: "Markus 2,4" },
    { f: "Was sagte Jesus zuerst zu ihm?", a: ["Deine Sünden sind dir vergeben","Steh auf","Wo wohnst du?","Hast du Hunger?"], ref: "Markus 2,5" },
    { f: "Was dachten die Schriftgelehrten?", a: ["Wer kann Sünden vergeben als nur Gott allein?","Der Mann ist gar nicht krank","Das Dach ist teuer","Das ist ein guter Lehrer"], ref: "Markus 2,7" },
    { f: "Was nahm der Geheilte mit nach Hause?", a: ["Seine Liegematte","Einen Korb Brot","Ein neues Kleid","Einen Stock"], ref: "Markus 2,12" }
  ],
  verdorrtehand: [
    { f: "Wo war der Mann, als Jesus ihn sah?", a: ["In der Synagoge","Am See","Im Tempel","Auf einem Berg"], ref: "Markus 3,1" },
    { f: "An welchem Tag heilte Jesus ihn?", a: ["Am Sabbat","Am Passah","Am ersten Tag der Woche","Am Neujahrstag"], ref: "Markus 3,2" },
    { f: "Wohin sollte sich der Mann stellen?", a: ["In die Mitte","Vor die Tür","Hinter Jesus","Auf die Treppe"], ref: "Markus 3,3" },
    { f: "Was sollte er ausstrecken?", a: ["Seine Hand","Seinen Fuß","Seinen Stab","Seinen Mantel"], ref: "Markus 3,5" },
    { f: "Welche Hand war es nach Lukas?", a: ["Die rechte","Die linke","Beide","Lukas nennt es nicht"], ref: "Lukas 6,6" },
    { f: "Von welchem Tier sprach Jesus dabei?", a: ["Von einem Schaf, das in eine Grube fällt","Von einem Kamel am Brunnen","Von einem Löwen im Käfig","Von einem Vogel im Nest"], ref: "Matthäus 12,11" }
  ],
  hauptmann: [
    { f: "In welcher Stadt traf Jesus den Hauptmann?", a: ["In Kapernaum","In Jericho","In Nazareth","In Bethlehem"], ref: "Matthäus 8,5" },
    { f: "Für wen bat der Hauptmann Jesus um Hilfe?", a: ["Für seinen Knecht","Für seine Tochter","Für seinen Vater","Für sich selbst"], ref: "Matthäus 8,6" },
    { f: "Was fehlte dem Kranken im Haus des Hauptmanns?", a: ["Er war gelähmt","Er war blind","Er war stumm","Er war aussätzig"], ref: "Matthäus 8,6" },
    { f: "Wofür hielt sich der Hauptmann nicht wert?", a: ["Dass Jesus unter sein Dach kommt","Dass Jesus mit ihm isst","Dass er Soldaten führt","Dass er in Israel wohnt"], ref: "Matthäus 8,8" },
    { f: "Worüber staunte Jesus beim Hauptmann?", a: ["Über seinen großen Glauben","Über sein großes Haus","Über seine Rüstung","Über seine Soldaten"], ref: "Matthäus 8,10" },
    { f: "Wann wurde der Kranke gesund?", a: ["In derselben Stunde","Nach drei Tagen","Am nächsten Sabbat","Nach einem Jahr"], ref: "Matthäus 8,13" }
  ],
  witwenain: [
    { f: "Wen trug man aus der Stadt Nain hinaus?", a: ["Den einzigen Sohn der Witwe","Ihren Mann","Ihren Bruder","Ihren Vater"], ref: "Lukas 7,12" },
    { f: "Was empfand Jesus, als er die Frau sah?", a: ["Erbarmen","Zorn","Angst","Freude"], ref: "Lukas 7,13" },
    { f: "Was sagte er zu ihr?", a: ["Weine nicht!","Lauf schnell!","Folge mir nach!","Sei still!"], ref: "Lukas 7,13" },
    { f: "Was rührte Jesus an?", a: ["Den Sarg","Das Stadttor","Den Stab","Den Brunnen"], ref: "Lukas 7,14" },
    { f: "Was tat der junge Mann, als Jesus ihn rief?", a: ["Er setzte sich auf und fing an zu reden","Er lief davon","Er bat um Wasser","Er sang"], ref: "Lukas 7,15" },
    { f: "Was sagten die Leute?", a: ["Ein großer Prophet ist unter uns aufgestanden","Das ist ein Zauberer","Wir müssen fliehen","Holt den Hauptmann"], ref: "Lukas 7,16" }
  ],
  legion: [
    { f: "Wo hauste der Mann?", a: ["In den Gräbern","In einem Palast","In einem Boot","Auf dem Markt"], ref: "Markus 5,3" },
    { f: "Was zerriss er immer wieder?", a: ["Ketten","Bücher","Netze","Zelte"], ref: "Markus 5,4" },
    { f: "Wie nannte sich der unreine Geist?", a: ["Legion","Baal","Goliath","Nimrod"], ref: "Markus 5,9" },
    { f: "In welche Tiere fuhren die unreinen Geister?", a: ["In Schweine","In Ziegen","In Hunde","In Raben"], ref: "Markus 5,12-13" },
    { f: "Wie fanden die Leute den Mann danach?", a: ["Bekleidet und vernünftig dasitzend","Schlafend im Boot","Weinend am Grab","Auf der Flucht"], ref: "Markus 5,15" },
    { f: "Was sollte er zu Hause erzählen?", a: ["Welch große Dinge der Herr an ihm getan hat","Nichts","Wie die Schweine starben","Wo Jesus wohnt"], ref: "Markus 5,19" }
  ],
  jairus: [
    { f: "Welches Amt hatte Jairus?", a: ["Oberster der Synagoge","Hauptmann","Zöllner","Hoherpriester"], ref: "Markus 5,22" },
    { f: "Was tat Jairus, als er Jesus sah?", a: ["Er fiel ihm zu Füßen","Er stieg auf einen Baum","Er schickte einen Boten","Er lief davon"], ref: "Markus 5,22" },
    { f: "Wie alt war die Tochter des Jairus?", a: ["Zwölf Jahre","Drei Jahre","Sieben Jahre","Zwanzig Jahre"], ref: "Markus 5,42" },
    { f: "Was sagte Jesus zu Jairus, als die Todesnachricht kam?", a: ["Fürchte dich nicht, glaube nur!","Komm morgen wieder!","Es ist zu spät!","Weine nicht so laut!"], ref: "Markus 5,36" },
    { f: "Welche Jünger nahm Jesus mit ins Haus des Jairus?", a: ["Petrus, Jakobus und Johannes","Thomas, Matthäus und Judas","Andreas und Philippus","Alle zwölf"], ref: "Markus 5,37" },
    { f: "Was bedeutet „Talita kumi“, das Jesus zur Tochter des Jairus sagte?", a: ["Mädchen, steh auf","Friede sei mit dir","Weine nicht","Du bist geheilt"], ref: "Markus 5,41" }
  ],
  blutfluessige: [
    { f: "Wie lange war die Frau schon krank?", a: ["Zwölf Jahre","Drei Tage","Ein Jahr","Vierzig Jahre"], ref: "Markus 5,25" },
    { f: "Bei wem hatte sie ihr ganzes Vermögen ausgegeben?", a: ["Bei vielen Ärzten","Bei Händlern","Bei Zöllnern","Bei den Priestern"], ref: "Markus 5,26" },
    { f: "Was wollte sie nur anrühren?", a: ["Das Gewand Jesu","Die Hand des Petrus","Den Tempelvorhang","Das Wasser im See"], ref: "Markus 5,28" },
    { f: "Was fragte Jesus sofort?", a: ["Wer hat mein Gewand angerührt?","Wer hat mich gerufen?","Wo ist Jairus?","Wer hat Hunger?"], ref: "Markus 5,30" },
    { f: "Wie kam sie dann zu Jesus?", a: ["Mit Furcht und Zittern","Lachend","Singend","Auf einer Trage"], ref: "Markus 5,33" },
    { f: "Was sagte Jesus zu ihr?", a: ["Dein Glaube hat dich gerettet","Komm morgen wieder","Bring ein Opfer","Schweig und geh"], ref: "Markus 5,34" }
  ],
  bethesda: [
    { f: "Wie lange war der Mann schon krank?", a: ["38 Jahre","12 Jahre","18 Jahre","5 Jahre"], ref: "Johannes 5,5" },
    { f: "Wo lag er?", a: ["An einem Teich mit fünf Säulenhallen","Im Vorhof des Tempels","Am Jordan","Vor einem Palast"], ref: "Johannes 5,2-3" },
    { f: "Was fragte Jesus ihn?", a: ["Willst du gesund werden?","Wie heißt du?","Hast du Hunger?","Wo sind deine Eltern?"], ref: "Johannes 5,6" },
    { f: "Warum kam er nie rechtzeitig in den Teich?", a: ["Er hatte niemanden, der ihm half","Er hatte Angst vor Wasser","Das Tor war zu","Er schlief immer"], ref: "Johannes 5,7" },
    { f: "Was trug er nach der Heilung?", a: ["Seine Liegematte","Einen Wasserkrug","Einen Korb","Eine Fackel"], ref: "Johannes 5,9" },
    { f: "Wo fand Jesus ihn später wieder?", a: ["Im Tempel","Am See","In Kapernaum","Auf dem Ölberg"], ref: "Johannes 5,14" }
  ],
  syrophoenizierin: [
    { f: "Für wen bat die Frau?", a: ["Für ihre Tochter","Für ihren Sohn","Für ihren Mann","Für ihren Knecht"], ref: "Markus 7,26" },
    { f: "In welcher Gegend traf sie Jesus?", a: ["Bei Tyrus und Zidon","Bei Jericho","Bei Bethlehem","Bei Damaskus"], ref: "Markus 7,24" },
    { f: "Was tat sie vor Jesus?", a: ["Sie fiel ihm zu Füßen","Sie sang ein Lied","Sie brachte ihm Brot","Sie schrieb einen Brief"], ref: "Markus 7,25" },
    { f: "Was essen die Hunde in ihrer Antwort?", a: ["Die Brosamen der Kinder unter dem Tisch","Fleisch vom Markt","Fisch vom See","Gar nichts"], ref: "Markus 7,28" },
    { f: "Was sagte Jesus nach Matthäus über sie?", a: ["O Frau, dein Glaube ist groß!","Du bist zu laut!","Geh zu den Priestern!","Komm in einem Jahr!"], ref: "Matthäus 15,28" },
    { f: "Wie fand sie ihre Tochter zu Hause?", a: ["Auf dem Bett liegend und frei","Beim Spielen im Hof","Weinend am Tor","Beim Brotbacken"], ref: "Markus 7,30" }
  ],
  taubstumm: [
    { f: "Was konnte der Mann nicht?", a: ["Hören und richtig reden","Sehen","Gehen","Schreiben"], ref: "Markus 7,32" },
    { f: "Wohin legte Jesus seine Finger?", a: ["In seine Ohren","Auf seine Augen","Auf seine Füße","Auf seine Schulter"], ref: "Markus 7,33" },
    { f: "Was bedeutet „Hephata“?", a: ["Tu dich auf!","Steh auf!","Komm heraus!","Sei still!"], ref: "Markus 7,34" },
    { f: "Wohin blickte Jesus dabei?", a: ["Zum Himmel","Zum See","Zum Tempel","Zur Erde"], ref: "Markus 7,34" },
    { f: "Was geschah mit der Zunge des Mannes?", a: ["Ihre Fessel wurde gelöst","Sie wurde schwer","Sie brannte","Sie blieb stumm"], ref: "Markus 7,35" },
    { f: "Was sagten die Leute über Jesus?", a: ["Er hat alles wohl gemacht!","Er ist zu streng!","Er soll gehen!","Er ist ein Arzt aus Rom!"], ref: "Markus 7,37" }
  ],
  knabenvater: [
    { f: "Wer hatte dem Jungen vorher nicht helfen können?", a: ["Die Jünger","Die Ärzte aus Rom","Die Priester","Seine Mutter"], ref: "Markus 9,18" },
    { f: "Seit wann litt der Junge?", a: ["Von Kindheit an","Seit einem Tag","Seit einem Jahr","Seit dem Passah"], ref: "Markus 9,21" },
    { f: "Wohin hatte ihn der Geist oft geworfen?", a: ["Ins Feuer und ins Wasser","In Brunnen und Gruben","Auf Dächer","In die Wüste"], ref: "Markus 9,22" },
    { f: "Was rief der Vater mit Tränen?", a: ["Ich glaube, Herr; hilf mir, loszukommen von meinem Unglauben!","Ich habe alles versucht!","Warum kommst du so spät?","Lass uns nach Hause gehen!"], ref: "Markus 9,24" },
    { f: "Was ist nach Jesu Worten dem Glaubenden möglich?", a: ["Alles","Vieles","Fast nichts","Nur Gutes"], ref: "Markus 9,23" },
    { f: "Was sagte Jesus den Jüngern, wodurch solches nur geschehen kann?", a: ["Durch Gebet und Fasten","Durch viel Geld","Durch laute Worte","Durch lange Reisen"], ref: "Markus 9,29" }
  ],
  blindgeboren: [
    { f: "Seit wann war der Mann blind?", a: ["Von Geburt an","Seit einem Unfall","Seit zwölf Jahren","Seit seiner Jugend"], ref: "Johannes 9,1" },
    { f: "Was strich Jesus auf seine Augen?", a: ["Einen Brei aus Erde und Speichel","Öl","Honig","Wein"], ref: "Johannes 9,6" },
    { f: "In welchem Teich sollte er sich waschen?", a: ["Siloah","Bethesda","Im Jordan","Im See Genezareth"], ref: "Johannes 9,7" },
    { f: "Was sagte er zu den Pharisäern?", a: ["Eines weiß ich: dass ich blind war und jetzt sehend bin","Ich war nie blind","Fragt den Kaiser","Ich sage nichts"], ref: "Johannes 9,25" },
    { f: "Wen befragten sie außer ihm?", a: ["Seine Eltern","Petrus","Pilatus","Den Arzt"], ref: "Johannes 9,18" },
    { f: "Was tat er, als er Jesus als Sohn Gottes erkannte?", a: ["Er fiel anbetend vor ihm nieder","Er lief davon","Er schwieg","Er holte seine Eltern"], ref: "Johannes 9,35-38" }
  ],
  gekruemmt: [
    { f: "Wie lange war die Frau verkrümmt?", a: ["Achtzehn Jahre","Zwölf Jahre","Drei Jahre","Achtunddreißig Jahre"], ref: "Lukas 13,11" },
    { f: "Wo traf sie Jesus?", a: ["In einer Synagoge","Am See","Auf dem Ölberg","Am Brunnen"], ref: "Lukas 13,10" },
    { f: "An welchem Tag war das?", a: ["Am Sabbat","An Pfingsten","Am Rüsttag","Am ersten Tag der Woche"], ref: "Lukas 13,10" },
    { f: "Wer war darüber entrüstet?", a: ["Der Synagogenvorsteher","Petrus","Der Hauptmann","Ihr Mann"], ref: "Lukas 13,14" },
    { f: "Von welchen Tieren sprach Jesus?", a: ["Von Ochse und Esel, die man zur Tränke führt","Von Kamel und Pferd","Von Löwe und Lamm","Von Fuchs und Vogel"], ref: "Lukas 13,15" },
    { f: "Was tat sie, als sie wieder aufrecht stand?", a: ["Sie pries Gott","Sie lief nach Hause","Sie weinte vor Angst","Sie kochte ein Essen"], ref: "Lukas 13,13" }
  ],
  samariter: [
    { f: "Wie viele Aussätzige begegneten Jesus?", a: ["Zehn","Vier","Sieben","Zwei"], ref: "Lukas 17,12" },
    { f: "Wie viele kamen zurück, um zu danken?", a: ["Einer","Zwei","Fünf","Alle"], ref: "Lukas 17,15" },
    { f: "Zu wem schickte Jesus die Aussätzigen?", a: ["Zu den Priestern","Zu den Ärzten","Nach Samaria","Zum Hauptmann"], ref: "Lukas 17,14" },
    { f: "Wann wurden sie rein?", a: ["Während sie hingingen","Nach sieben Tagen","Am nächsten Morgen","Als sie gebadet hatten"], ref: "Lukas 17,14" },
    { f: "Was fragte Jesus?", a: ["Wo sind aber die neun?","Warum schreist du so?","Wer hat dich geschickt?","Wohin gehst du?"], ref: "Lukas 17,17" },
    { f: "Woher stammte der Mann, der dankte?", a: ["Aus Samaria","Aus Judäa","Aus Rom","Aus Ägypten"], ref: "Lukas 17,16" }
  ],
  bartimaeus: [
    { f: "Bei welcher Stadt saß Bartimäus?", a: ["Bei Jericho","Bei Nazareth","Bei Kapernaum","Bei Bethlehem"], ref: "Markus 10,46" },
    { f: "Was tat Bartimäus am Weg?", a: ["Er bettelte","Er verkaufte Obst","Er hütete Schafe","Er sang Psalmen"], ref: "Markus 10,46" },
    { f: "Wie rief Bartimäus Jesus an?", a: ["Sohn Davids, erbarme dich über mich!","König Herodes, hilf mir!","Prophet Elia, komm her!","Lehrer, gib mir Geld!"], ref: "Markus 10,47" },
    { f: "Was warf Bartimäus ab, als Jesus ihn rief?", a: ["Seinen Mantel","Seinen Stab","Seine Schuhe","Seine Bettelschale"], ref: "Markus 10,50" },
    { f: "Was fragte Jesus Bartimäus?", a: ["Was willst du, dass ich dir tun soll?","Wie heißt du?","Wie lange bist du blind?","Wo wohnst du?"], ref: "Markus 10,51" },
    { f: "Was tat Bartimäus nach seiner Heilung?", a: ["Er folgte Jesus auf dem Weg","Er ging nach Rom","Er wurde Zöllner","Er setzte sich wieder hin"], ref: "Markus 10,52" }
  ],
  nikodemus: [
    { f: "Zu welcher Gruppe gehörte Nikodemus?", a: ["Zu den Pharisäern","Zu den Fischern","Zu den Zöllnern","Zu den Römern"], ref: "Johannes 3,1" },
    { f: "Was muss nach Jesu Worten an Nikodemus geschehen, um das Reich Gottes zu sehen?", a: ["Man muss von Neuem geboren werden","Man muss viel wissen","Man muss reich sein","Man muss nach Rom reisen"], ref: "Johannes 3,3" },
    { f: "Womit verglich Jesus im Gespräch mit Nikodemus den Geist?", a: ["Mit dem Wind","Mit einem Berg","Mit einem Stein","Mit einem Baum"], ref: "Johannes 3,8" },
    { f: "Was erhöhte Mose in der Wüste, wie Jesus Nikodemus sagte?", a: ["Die Schlange","Den Stab Aarons","Das goldene Kalb","Eine Fackel"], ref: "Johannes 3,14" },
    { f: "Wofür trat Nikodemus später bei den Pharisäern ein?", a: ["Dass man Jesus erst anhören soll","Dass man den Tempel verkauft","Dass man Petrus freilässt","Dass man das Fest absagt"], ref: "Johannes 7,50-51" },
    { f: "Was brachte Nikodemus zur Bestattung Jesu mit?", a: ["Myrrhe und Aloe","Brot und Wein","Gold und Silber","Öl und Mehl"], ref: "Johannes 19,39" }
  ],
  jakobsbrunnen: [
    { f: "Aus welchem Gebiet kam die Frau am Jakobsbrunnen?", a: ["Aus Samaria","Aus Ägypten","Aus Galiläa","Aus Griechenland"], ref: "Johannes 4,7" },
    { f: "Worum bat Jesus die Frau am Brunnen?", a: ["Um Wasser zum Trinken","Um Brot","Um Geld","Um einen Mantel"], ref: "Johannes 4,7" },
    { f: "Was für ein Wasser bot Jesus der Frau an?", a: ["Lebendiges Wasser","Wasser vom Jordan","Heißes Wasser","Regenwasser"], ref: "Johannes 4,10" },
    { f: "Wie viele Männer hatte die Frau gehabt?", a: ["Fünf","Zwei","Drei","Sieben"], ref: "Johannes 4,18" },
    { f: "Was ließ die Frau am Brunnen stehen?", a: ["Ihren Wasserkrug","Ihre Schuhe","Ihren Esel","Ihren Korb"], ref: "Johannes 4,28" },
    { f: "Wie lange blieb Jesus danach in ihrer Stadt?", a: ["Zwei Tage","Eine Stunde","Eine Woche","Vierzig Tage"], ref: "Johannes 4,40" }
  ],
  simonpharisaeer: [
    { f: "Wozu lud Simon Jesus ein?", a: ["Zum Essen","Zu einer Reise","Zum Fischfang","Zum Gericht"], ref: "Lukas 7,36" },
    { f: "Was dachte er über Jesus?", a: ["Wenn dieser ein Prophet wäre, so wüsste er, wer die Frau ist","Er ist sicher müde","Er spricht zu leise","Er kommt aus Rom"], ref: "Lukas 7,39" },
    { f: "Von wie vielen Schuldnern erzählte Jesus ihm?", a: ["Von zwei","Von drei","Von zehn","Von einem"], ref: "Lukas 7,41" },
    { f: "Wie viel schuldeten die beiden?", a: ["500 und 50 Denare","10 und 5 Talente","100 und 1 Drachme","30 und 20 Silberlinge"], ref: "Lukas 7,41" },
    { f: "Was hatte Simon Jesus nicht gegeben?", a: ["Wasser für die Füße","Einen Platz","Brot","Einen Becher"], ref: "Lukas 7,44" },
    { f: "Wer liebt nach Simons Antwort mehr?", a: ["Der, dem am meisten geschenkt wurde","Der Reichere","Der Jüngere","Der, der zuerst kam"], ref: "Lukas 7,43" }
  ],
  suenderin: [
    { f: "In wessen Haus kam die Frau zu Jesus?", a: ["In das eines Pharisäers","In das des Zachäus","In das des Petrus","In das des Jairus"], ref: "Lukas 7,36-37" },
    { f: "Womit benetzte sie seine Füße?", a: ["Mit ihren Tränen","Mit Wein","Mit Regenwasser","Mit Milch"], ref: "Lukas 7,38" },
    { f: "Womit trocknete sie sie ab?", a: ["Mit ihren Haaren","Mit einem Handtuch","Mit ihrem Mantel","Mit Blättern"], ref: "Lukas 7,38" },
    { f: "Was brachte sie mit?", a: ["Eine Alabasterflasche voll Salböl","Einen Korb Brot","Eine Goldmünze","Einen Strauß Blumen"], ref: "Lukas 7,37" },
    { f: "Was sagte Jesus zu ihr?", a: ["Dein Glaube hat dich gerettet; geh hin in Frieden!","Folge mir nach Rom!","Bring mehr Öl!","Schweig davon!"], ref: "Lukas 7,50" },
    { f: "Warum sind ihr viele Sünden vergeben, wie Jesus sagte?", a: ["Sie hat viel Liebe erwiesen","Sie war reich","Sie war sehr klug","Sie hat lange gefastet"], ref: "Lukas 7,47" }
  ],
  herodias: [
    { f: "Was hatte Johannes über ihre Ehe gesagt?", a: ["Es ist dir nicht erlaubt, die Frau deines Bruders zu haben","Es ist eine gute Ehe","Ihr sollt nach Rom ziehen","Ihr sollt mehr feiern"], ref: "Markus 6,18" },
    { f: "Was wollte Herodias mit Johannes tun?", a: ["Ihn töten","Ihn anhören","Ihn freilassen","Ihn beschenken"], ref: "Markus 6,19" },
    { f: "Wer schützte Johannes zuerst vor ihr?", a: ["Herodes","Pilatus","Ihre Tochter","Petrus"], ref: "Markus 6,20" },
    { f: "Wen schickte sie mit ihrer Bitte zu Herodes?", a: ["Ihre Tochter","Einen Soldaten","Ihren Bruder","Eine Magd"], ref: "Markus 6,24-25" },
    { f: "Wie war Herodes über die Bitte?", a: ["Sehr betrübt","Hocherfreut","Belustigt","Stolz"], ref: "Markus 6,26" },
    { f: "Warum erfüllte er sie trotzdem?", a: ["Wegen des Schwurs und der Gäste","Wegen des Geldes","Wegen des Kaisers","Wegen eines Traums"], ref: "Markus 6,26" }
  ],
  antipas: [
    { f: "Wen ließ Herodes ins Gefängnis werfen?", a: ["Johannes den Täufer","Petrus","Paulus","Barabbas"], ref: "Markus 6,17" },
    { f: "Wessen Frau hatte er sich genommen?", a: ["Die seines Bruders Philippus","Die des Pilatus","Die eines Hauptmanns","Die des Kaisers"], ref: "Markus 6,17" },
    { f: "Bei welchem Anlass tanzte Herodias' Tochter?", a: ["An seinem Geburtstag","Am Passahfest","Bei einer Hochzeit","Am Neujahrstag"], ref: "Markus 6,21-22" },
    { f: "Wie viel bot er ihr höchstens an?", a: ["Die Hälfte seines Königreichs","Ein Schiff","Hundert Talente","Seinen Palast"], ref: "Markus 6,23" },
    { f: "Womit verglich Jesus ihn?", a: ["Mit einem Fuchs","Mit einem Wolf","Mit einem Löwen","Mit einer Schlange"], ref: "Lukas 13,31-32" },
    { f: "Was wollte er von Jesus sehen, als Pilatus ihn schickte?", a: ["Ein Zeichen","Seine Wunden","Seine Jünger","Ein Buch"], ref: "Lukas 23,8" }
  ],
  knabe: [
    { f: "Aus welchem Getreide waren die Brote des Knaben?", a: ["Aus Gerste","Aus Weizen","Aus Hafer","Aus Hirse"], ref: "Johannes 6,9" },
    { f: "Welcher Jünger machte auf den Knaben aufmerksam?", a: ["Andreas","Thomas","Judas","Johannes"], ref: "Johannes 6,8-9" },
    { f: "Wie viele Männer lagerten sich dort, wo der Knabe war?", a: ["Etwa 5 000","Etwa 120","Etwa 500","Etwa 12 000"], ref: "Johannes 6,10" },
    { f: "Was tat Jesus mit den Broten des Knaben, bevor er sie austeilen ließ?", a: ["Er dankte","Er wog sie","Er verkaufte sie","Er versteckte sie"], ref: "Johannes 6,11" },
    { f: "Wie viele Körbe wurden mit den übrigen Brocken gefüllt?", a: ["Zwölf","Zwei","Fünf","Vierzig"], ref: "Johannes 6,13" },
    { f: "Welches Fest war nahe, als der Knabe sein Essen dabeihatte?", a: ["Das Passah","Das Laubhüttenfest","Das Purimfest","Das Neujahrsfest"], ref: "Johannes 6,4" }
  ],
  ehebrecherin: [
    { f: "Wo brachte man die Frau zu Jesus?", a: ["Im Tempel","Am See","In Kana","Auf einem Feld"], ref: "Johannes 8,2-3" },
    { f: "Was tat Jesus, als man ihn fragte?", a: ["Er schrieb mit dem Finger auf die Erde","Er ging weg","Er rief Petrus","Er sang einen Psalm"], ref: "Johannes 8,6" },
    { f: "Wer sollte den ersten Stein werfen?", a: ["Wer ohne Sünde ist","Der Älteste","Der Hohepriester","Ihr Mann"], ref: "Johannes 8,7" },
    { f: "Wer ging als Erster weg?", a: ["Die Ältesten","Die Jüngsten","Die Jünger","Die Soldaten"], ref: "Johannes 8,9" },
    { f: "Was fragte Jesus die Frau?", a: ["Hat dich niemand verurteilt?","Wie heißt du?","Wo ist dein Mann?","Warum weinst du?"], ref: "Johannes 8,10" },
    { f: "Was sagte Jesus am Ende?", a: ["Geh hin und sündige nicht mehr!","Bring ein Lamm!","Komm nie wieder!","Erzähl es allen!"], ref: "Johannes 8,11" }
  ],
  martha: [
    { f: "Wie hieß Marthas Schwester?", a: ["Maria","Elisabeth","Hanna","Salome"], ref: "Lukas 10,38-39" },
    { f: "Wie hieß Marthas Bruder?", a: ["Lazarus","Nikodemus","Simon","Kleopas"], ref: "Johannes 11,1-5" },
    { f: "Womit war Martha beschäftigt, als Jesus zu Besuch war?", a: ["Mit der Bedienung","Mit Nähen","Mit Schlafen","Mit dem Schreiben eines Briefes"], ref: "Lukas 10,40" },
    { f: "Worüber beschwerte sich Martha bei Jesus?", a: ["Ihre Schwester ließ sie allein dienen","Das Haus war zu klein","Es gab keinen Wein","Die Jünger kamen zu spät"], ref: "Lukas 10,40" },
    { f: "In welchem Dorf wohnte Martha?", a: ["In Bethanien","In Emmaus","In Kana","In Nazareth"], ref: "Johannes 11,1" },
    { f: "Was bekannte Martha über Jesus?", a: ["Du bist der Christus, der Sohn Gottes","Du bist ein großer Arzt","Du bist der Prophet Elia","Du bist ein weiser Lehrer"], ref: "Johannes 11,27" }
  ],
  mariab: [
    { f: "Wo saß Maria von Bethanien, als Jesus zu Besuch war?", a: ["Zu den Füßen Jesu","Am Fenster","Vor der Tür","In der Küche"], ref: "Lukas 10,39" },
    { f: "Was tat Maria von Bethanien, während ihre Schwester diente?", a: ["Sie hörte Jesus zu","Sie schlief","Sie spielte Harfe","Sie kaufte ein"], ref: "Lukas 10,39" },
    { f: "Was hat Maria von Bethanien nach Jesu Worten erwählt?", a: ["Das gute Teil","Den leichten Weg","Den letzten Platz","Das schönste Kleid"], ref: "Lukas 10,42" },
    { f: "Womit salbte Maria die Füße Jesu?", a: ["Mit echtem, köstlichem Nardensalböl","Mit Olivenöl aus der Küche","Mit Honig","Mit Wasser aus dem Jordan"], ref: "Johannes 12,3" },
    { f: "Womit trocknete Maria die Füße Jesu?", a: ["Mit ihren Haaren","Mit einem Leinentuch","Mit ihrem Mantel","Mit einem Schaffell"], ref: "Johannes 12,3" },
    { f: "Wer kritisierte, dass Maria das teure Öl nicht verkauft hatte?", a: ["Judas Ischariot","Petrus","Lazarus","Martha"], ref: "Johannes 12,4-5" }
  ],
  lazarus: [
    { f: "Wie hießen die Schwestern des Lazarus?", a: ["Maria und Martha","Lea und Rahel","Hanna und Elisabeth","Salome und Johanna"], ref: "Johannes 11,1-3" },
    { f: "In welchem Ort wohnte Lazarus?", a: ["In Bethanien","In Nazareth","In Jericho","In Kana"], ref: "Johannes 11,1" },
    { f: "Wie lange lag Lazarus schon im Grab, als Jesus kam?", a: ["Vier Tage","Einen Tag","Zwei Wochen","Vierzig Tage"], ref: "Johannes 11,17" },
    { f: "Was tat Jesus am Grab des Lazarus?", a: ["Er weinte","Er lachte","Er schwieg den ganzen Tag","Er schrieb auf die Erde"], ref: "Johannes 11,35" },
    { f: "Was rief Jesus am Grab?", a: ["Lazarus, komm heraus!","Lazarus, schlafe weiter!","Lazarus, warte auf mich!","Lazarus, wo bist du?"], ref: "Johannes 11,43" },
    { f: "Womit war Lazarus umwickelt, als er herauskam?", a: ["Mit Grabtüchern","Mit einem Schaffell","Mit Seilen","Mit Palmblättern"], ref: "Johannes 11,44" }
  ],
  juengling: [
    { f: "Was fragte der Mann Jesus?", a: ["Was soll ich tun, um das ewige Leben zu erben?","Wie werde ich König?","Wo wohnst du?","Wer ist mein Nächster?"], ref: "Markus 10,17" },
    { f: "Was hatte er nach eigenen Worten gehalten?", a: ["Die Gebote von Jugend an","Ein Fasten von 40 Tagen","Ein Schweigen","Eine Wache"], ref: "Markus 10,20" },
    { f: "Wie blickte Jesus ihn an?", a: ["Er gewann ihn lieb","Er war zornig","Er lachte","Er schaute weg"], ref: "Markus 10,21" },
    { f: "Was sollte er verkaufen?", a: ["Alles, was er hatte","Nur sein Haus","Seine Kamele","Seinen Ring"], ref: "Markus 10,21" },
    { f: "Warum ging er traurig weg?", a: ["Weil er viele Güter hatte","Weil er krank war","Weil es Nacht wurde","Weil er allein war"], ref: "Markus 10,22" },
    { f: "Was geht nach Jesu Worten leichter durch ein Nadelöhr?", a: ["Ein Kamel","Ein Faden aus Gold","Ein Elefant","Ein Esel"], ref: "Markus 10,25" }
  ],
  zachaeus: [
    { f: "In welcher Stadt wohnte Zachäus?", a: ["In Jericho","In Bethanien","In Kapernaum","In Damaskus"], ref: "Lukas 19,1-2" },
    { f: "Welchen Beruf hatte Zachäus?", a: ["Oberzöllner","Fischer","Schriftgelehrter","Hauptmann"], ref: "Lukas 19,2" },
    { f: "Warum konnte Zachäus Jesus nicht sehen?", a: ["Er war klein von Gestalt","Er war blind","Es war Nacht","Er kam zu spät"], ref: "Lukas 19,3" },
    { f: "Auf welchen Baum stieg Zachäus?", a: ["Auf einen Maulbeerbaum","Auf eine Palme","Auf eine Zeder","Auf einen Ölbaum"], ref: "Lukas 19,4" },
    { f: "Wie viel seines Besitzes gab Zachäus den Armen?", a: ["Die Hälfte","Den Zehnten","Alles","Nichts"], ref: "Lukas 19,8" },
    { f: "Wie viel wollte Zachäus denen zurückgeben, die er betrogen hatte?", a: ["Das Vierfache","Das Doppelte","Genauso viel","Das Zehnfache"], ref: "Lukas 19,8" }
  ],
  witwe: [
    { f: "Wo saß Jesus, als er die arme Witwe sah?", a: ["Dem Opferkasten gegenüber","In einem Boot","Auf dem Ölberg","Am Brunnen"], ref: "Markus 12,41" },
    { f: "Wie viele Scherflein legte die arme Witwe ein?", a: ["Zwei","Drei","Sieben","Zehn"], ref: "Markus 12,42" },
    { f: "Wer legte vor der armen Witwe viel ein?", a: ["Viele Reiche","Die Jünger","Die Hirten","Römische Soldaten"], ref: "Markus 12,41" },
    { f: "Wen rief Jesus, um von der Witwe zu erzählen?", a: ["Seine Jünger","Die Pharisäer","Die Reichen","Den Hohenpriester"], ref: "Markus 12,43" },
    { f: "Was sagte Jesus über die Gabe der armen Witwe?", a: ["Sie hat mehr eingelegt als alle","Sie hat zu wenig gegeben","Sie soll es zurücknehmen","Sie soll morgen mehr bringen"], ref: "Markus 12,43" },
    { f: "Wovon gaben die anderen nach Jesu Worten?", a: ["Von ihrem Überfluss","Von ihren Schulden","Vom Geld des Tempels","Von ihrer Ernte"], ref: "Markus 12,44" }
  ],
  malchus: [
    { f: "Wessen Knecht war Malchus?", a: ["Der des Hohenpriesters","Der des Pilatus","Der des Herodes","Der des Hauptmanns"], ref: "Johannes 18,10" },
    { f: "Was geschah ihm im Garten?", a: ["Petrus hieb ihm das rechte Ohr ab","Er verlor sein Schwert","Er fiel in den Bach","Er schlief ein"], ref: "Johannes 18,10" },
    { f: "Was tat Jesus?", a: ["Er rührte sein Ohr an und heilte ihn","Er schickte ihn fort","Er weinte","Er rief den Hauptmann"], ref: "Lukas 22,51" },
    { f: "Was sollte Petrus mit seinem Schwert tun?", a: ["Es in die Scheide stecken","Es Malchus geben","Es zerbrechen","Es verkaufen"], ref: "Johannes 18,11" },
    { f: "In welchem Buch steht der Name Malchus?", a: ["Im Johannesevangelium","Im Markusevangelium","In der Apostelgeschichte","Im Römerbrief"], ref: "Johannes 18,10" },
    { f: "Wer fragte Petrus später: Sah ich dich nicht im Garten?", a: ["Ein Verwandter des Malchus","Malchus selbst","Pilatus","Ein Hirte"], ref: "Johannes 18,26" },
    { f: "Womit wurde Malchus am Ohr verletzt?", a: ["Mit einem Schwert","Mit einem Stein","Mit einem Stock","Mit einer Fackel"], ref: "Johannes 18,10" },
    { f: "Jenseits welches Baches lag der Garten, in dem Malchus verletzt wurde?", a: ["Kidron","Kison","Krit","Jabbok"], ref: "Johannes 18,1" },
    { f: "Welcher Jünger führte die Schar an, bei der Malchus war?", a: ["Judas","Thomas","Andreas","Philippus"], ref: "Johannes 18,3" },
    { f: "Was trug die Schar im Garten außer Waffen bei sich?", a: ["Fackeln und Lampen","Posaunen und Fahnen","Brot und Wein","Palmzweige"], ref: "Johannes 18,3" }
  ],
  hannas: [
    { f: "Mit wem war Hannas verwandt?", a: ["Er war der Schwiegervater des Kajaphas","Er war der Bruder des Pilatus","Er war der Sohn des Herodes","Er war der Vater des Petrus"], ref: "Johannes 18,13" },
    { f: "Wen führte man in der Nacht zuerst zu ihm?", a: ["Jesus","Petrus","Barabbas","Johannes"], ref: "Johannes 18,12-13" },
    { f: "Worüber wurde Jesus dort befragt?", a: ["Über seine Jünger und seine Lehre","Über seine Mutter","Über den Kaiser","Über das Wetter"], ref: "Johannes 18,19" },
    { f: "Was antwortete Jesus?", a: ["Ich habe öffentlich zu der Welt geredet","Ich sage euch nichts","Fragt meine Mutter","Ich komme aus Rom"], ref: "Johannes 18,20" },
    { f: "Zu wem schickte er Jesus gebunden weiter?", a: ["Zu Kajaphas","Zu Pilatus","Zu Herodes","Zum Kaiser"], ref: "Johannes 18,24" },
    { f: "Wen verhörte Hannas später mit anderen?", a: ["Petrus und Johannes","Paulus und Silas","Stephanus","Philippus"], ref: "Apostelgeschichte 4,6-7" },
    { f: "Wer schlug Jesus beim Verhör vor Hannas ins Gesicht?", a: ["Einer der Diener","Hannas selbst","Petrus","Ein römischer Hauptmann"], ref: "Johannes 18,22" },
    { f: "Wo hatte Jesus nach seiner Antwort an Hannas immer gelehrt?", a: ["In der Synagoge und im Tempel","Nur in den Häusern","Heimlich in der Nacht","Nur in Galiläa"], ref: "Johannes 18,20" },
    { f: "Wen sollte Hannas nach den Worten Jesu befragen?", a: ["Die, welche ihn gehört hatten","Die Römer","Die Engel","Die Propheten"], ref: "Johannes 18,21" },
    { f: "Zu wem kam das Wort Gottes in der Wüste, als Hannas im Amt war?", a: ["Zu Johannes, dem Sohn des Zacharias","Zu Elia","Zu Paulus","Zu Nathanael"], ref: "Lukas 3,2" }
  ],
  kajaphas: [
    { f: "Welches Amt hatte Kajaphas?", a: ["Hoherpriester","Statthalter","Hauptmann","Zöllner"], ref: "Johannes 11,49" },
    { f: "Was riet er dem Hohen Rat?", a: ["Es ist besser, dass ein Mensch für das Volk stirbt","Wir lassen Jesus ziehen","Wir fragen den Kaiser","Wir warten ein Jahr"], ref: "Johannes 11,50" },
    { f: "Was tat er mit seinen Kleidern, als Jesus antwortete?", a: ["Er zerriss sie","Er zog sie aus","Er schenkte sie her","Er wusch sie"], ref: "Matthäus 26,65" },
    { f: "Was wollte er von Jesus wissen?", a: ["Ob er der Christus sei, der Sohn Gottes","Wo er wohnt","Wie alt er ist","Wo seine Jünger sind"], ref: "Matthäus 26,63" },
    { f: "Wer saß während des Verhörs draußen im Hof?", a: ["Petrus","Thomas","Nikodemus","Judas"], ref: "Matthäus 26,69" },
    { f: "Mit welcher List wollten die Priester Jesus ergreifen, aber nicht wann?", a: ["Nicht am Fest","Nicht am Morgen","Nicht im Winter","Nicht am Sabbat"], ref: "Matthäus 26,3-5" },
    { f: "Wer war der Schwiegervater von Kajaphas?", a: ["Hannas","Pilatus","Gamaliel","Nikodemus"], ref: "Johannes 18,13" },
    { f: "Was warf Kajaphas Jesus wegen seiner Antwort vor?", a: ["Gelästert zu haben","Gestohlen zu haben","Den Sabbat vergessen zu haben","Steuern verweigert zu haben"], ref: "Matthäus 26,65" },
    { f: "Wohin führte man Jesus von Kajaphas aus?", a: ["In das Prätorium","In den Tempel","Nach Bethanien","An den Jordan"], ref: "Johannes 18,28" },
    { f: "Wen sollte Jesus nach Johannes auch in eins zusammenbringen?", a: ["Die zerstreuten Kinder Gottes","Die Könige der Erde","Die Hohenpriester","Die Soldaten Roms"], ref: "Johannes 11,52" }
  ],
  pilatus: [
    { f: "Was war Pilatus?", a: ["Statthalter","Hoherpriester","König","Zöllner"], ref: "Matthäus 27,2" },
    { f: "Was tat er vor der Volksmenge?", a: ["Er wusch seine Hände","Er zerriss sein Kleid","Er betete","Er zerbrach einen Stab"], ref: "Matthäus 27,24" },
    { f: "Wer warnte ihn wegen eines Traums?", a: ["Seine Frau","Sein Hauptmann","Kajaphas","Herodes"], ref: "Matthäus 27,19" },
    { f: "Was fragte er Jesus?", a: ["Was ist Wahrheit?","Was ist Liebe?","Was ist Zeit?","Was ist Gold?"], ref: "Johannes 18,38" },
    { f: "Was ließ er an das Kreuz schreiben?", a: ["Jesus, der Nazarener, der König der Juden","Der Prophet aus Galiläa","Der Zimmermann","Der Freund der Zöllner"], ref: "Johannes 19,19" },
    { f: "Was antwortete er, als man die Aufschrift ändern wollte?", a: ["Was ich geschrieben habe, das habe ich geschrieben","Schreibt es neu","Fragt den Kaiser","Nehmt sie ab"], ref: "Johannes 19,22" },
    { f: "Zu wem schickte Pilatus Jesus, als er von Galiläa hörte?", a: ["Zu Herodes","Zum Kaiser","Zu Nikodemus","Zu Felix"], ref: "Lukas 23,7" },
    { f: "Wie hieß der Ort, an dem Pilatus auf dem Richterstuhl saß, auf Hebräisch?", a: ["Gabbatha","Golgatha","Bethesda","Gethsemane"], ref: "Johannes 19,13" },
    { f: "Was sagte Pilatus, als Jesus mit der Dornenkrone herauskam?", a: ["Seht, welch ein Mensch!","Seht, das Lamm Gottes!","Bringt ihn weg!","Wer ist mein Nächster?"], ref: "Johannes 19,5" },
    { f: "In welchen Sprachen stand die Aufschrift am Kreuz?", a: ["Hebräisch, Griechisch und Lateinisch","Nur Lateinisch","Ägyptisch und Hebräisch","Persisch, Hebräisch und Griechisch"], ref: "Johannes 19,20" }
  ],
  barabbas: [
    { f: "Warum saß Barabbas im Gefängnis?", a: ["Wegen Aufruhr und Mord","Wegen Schulden","Wegen einer Lüge","Wegen seines Glaubens"], ref: "Lukas 23,19" },
    { f: "Wann gab der Statthalter dem Volk einen Gefangenen frei?", a: ["Zum Fest","Jeden Sabbat","Bei Neumond","Am Geburtstag des Kaisers"], ref: "Markus 15,6" },
    { f: "Wer überredete die Menge, Barabbas zu fordern?", a: ["Die obersten Priester","Die Jünger","Die Soldaten","Die Zöllner"], ref: "Markus 15,11" },
    { f: "Wer wurde an seiner Stelle gekreuzigt?", a: ["Jesus","Petrus","Stephanus","Simon"], ref: "Markus 15,15" },
    { f: "Was rief die Menge?", a: ["Weg mit diesem! Gib uns aber Barabbas frei!","Lass beide frei!","Wir wollen keinen!","Fragt Herodes!"], ref: "Lukas 23,18" },
    { f: "Wie nennt Johannes ihn?", a: ["Einen Räuber","Einen Hirten","Einen Zöllner","Einen Richter"], ref: "Johannes 18,40" },
    { f: "Wen stellte Pilatus neben Barabbas zur Wahl?", a: ["Jesus","Petrus","Johannes den Täufer","Judas"], ref: "Matthäus 27,17" },
    { f: "Warum hatten die obersten Priester Jesus ausgeliefert, wie Pilatus erkannte?", a: ["Aus Neid","Aus Versehen","Aus Mitleid","Aus Armut"], ref: "Markus 15,10" },
    { f: "Was rief die Menge über Jesus, als sie Barabbas gewählt hatte?", a: ["Kreuzige ihn!","Hosianna!","Lasst ihn gehen!","Bringt ihn zum Kaiser!"], ref: "Markus 15,13" },
    { f: "Wie nennt Matthäus den Gefangenen Barabbas?", a: ["Berüchtigt","Unschuldig","Reich","Blind"], ref: "Matthäus 27,16" }
  ],
  simonkyrene: [
    { f: "Wie hießen die Söhne von Simon von Kyrene?", a: ["Alexander und Rufus","Jakobus und Johannes","Hophni und Pinehas","Philippus und Andreas"], ref: "Markus 15,21" },
    { f: "Woher kam Simon von Kyrene gerade?", a: ["Vom Feld","Aus dem Tempel","Vom Markt","Vom See"], ref: "Markus 15,21" },
    { f: "Trug Simon das Kreuz freiwillig?", a: ["Nein, man zwang ihn dazu","Ja, er bot sich an","Ja, er bekam Geld dafür","Nein, er hatte es verloren"], ref: "Markus 15,21" },
    { f: "Wo ging Simon mit dem Kreuz?", a: ["Hinter Jesus her","Weit vor Jesus","Auf einem anderen Weg","Allein in der Nacht"], ref: "Lukas 23,26" },
    { f: "Zu welchem Ort wurde das Kreuz gebracht, das Simon trug?", a: ["Golgatha","Bethanien","Gethsemane","Emmaus"], ref: "Markus 15,21-22" },
    { f: "Was bedeutet der Name des Ortes, zu dem Simon das Kreuz trug?", a: ["Schädelstätte","Haus des Brotes","Stadt des Friedens","Ölgarten"], ref: "Markus 15,22" },
    { f: "Welchen Sohnesnamen Simons nennt auch Paulus in seinen Grüßen nach Rom?", a: ["Rufus","Titus","Silas","Gajus"], ref: "Römer 16,13" },
    { f: "Wer folgte Jesus auf dem Weg, als Simon das Kreuz trug?", a: ["Eine große Volksmenge und klagende Frauen","Nur die zwölf Jünger","Niemand","Eine Schar Kinder mit Palmzweigen"], ref: "Lukas 23,26-27" },
    { f: "Was sagte Jesus auf diesem Weg zu den Töchtern Jerusalems?", a: ["Weint nicht über mich","Geht nach Hause","Bringt mir Wasser","Folgt mir nach"], ref: "Lukas 23,28" },
    { f: "Was bot man Jesus an, als Simon und die Soldaten Golgatha erreicht hatten?", a: ["Wein mit Myrrhe","Milch mit Honig","Brot und Fisch","Frisches Quellwasser"], ref: "Markus 15,23" }
  ],
  schaecher: [
    { f: "Wie viele Übeltäter wurden mit Jesus gekreuzigt?", a: ["Zwei","Einer","Drei","Sieben"], ref: "Lukas 23,32" },
    { f: "Was sagte er zu dem anderen Übeltäter?", a: ["Fürchtest auch du Gott nicht?","Sei still und schlaf","Wir kommen bald frei","Ruf die Soldaten"], ref: "Lukas 23,40" },
    { f: "Was sagte er über Jesus?", a: ["Dieser hat nichts Unrechtes getan","Er ist ein Räuber wie wir","Ich kenne ihn nicht","Er kommt aus Rom"], ref: "Lukas 23,41" },
    { f: "Worum bat er Jesus?", a: ["Herr, gedenke an mich","Hol mich herunter","Gib mir Wasser","Verzeih den Soldaten"], ref: "Lukas 23,42" },
    { f: "Wo würde er nach Jesu Worten noch an diesem Tag sein?", a: ["Im Paradies","In Galiläa","Im Tempel","Im Gefängnis"], ref: "Lukas 23,43" },
    { f: "Was sagte er über seine eigene Strafe?", a: ["Wir empfangen, was unsere Taten wert sind","Sie ist ungerecht","Sie ist ein Irrtum","Er schwieg dazu"], ref: "Lukas 23,41" },
    { f: "Wo hingen die beiden Übeltäter?", a: ["Zur Rechten und zur Linken Jesu","Beide hinter Jesus","Vor dem Stadttor","Beide links von Jesus"], ref: "Lukas 23,33" },
    { f: "Was forderte der andere Übeltäter von Jesus?", a: ["Sich selbst und sie beide zu retten","Ihm Wasser zu geben","Ihm zu vergeben","Seine Mutter zu rufen"], ref: "Lukas 23,39" },
    { f: "Worum bat Jesus seinen Vater, als man ihn und die Übeltäter kreuzigte?", a: ["Vater, vergib ihnen","Vater, strafe sie","Vater, sende Regen","Vater, gib ihnen Brot"], ref: "Lukas 23,34" },
    { f: "Wann sollte Jesus an den Übeltäter denken?", a: ["Wenn er in seiner Königsherrschaft kommt","Am nächsten Sabbat","Beim Passahfest","Wenn er wieder in Galiläa ist"], ref: "Lukas 23,42" }
  ],
  hauptmannkreuz: [
    { f: "Was sagte der Hauptmann, als Jesus starb?", a: ["Wahrhaftig, dieser Mensch war Gottes Sohn!","Endlich ist es vorbei!","Holt die Leiter!","Er war ein Dichter!"], ref: "Markus 15,39" },
    { f: "Wo stand er?", a: ["Jesus gegenüber","Am Stadttor","Im Tempel","Auf der Mauer"], ref: "Markus 15,39" },
    { f: "Was erschreckte ihn und seine Leute nach Matthäus?", a: ["Das Erdbeben und was geschah","Ein Löwe","Ein lauter Chor","Ein Feuer im Lager"], ref: "Matthäus 27,54" },
    { f: "Was tat der Hauptmann nach Lukas?", a: ["Er pries Gott","Er lief davon","Er weinte laut","Er zerbrach seinen Speer"], ref: "Lukas 23,47" },
    { f: "Wer befragte ihn, ob Jesus schon gestorben sei?", a: ["Pilatus","Herodes","Kajaphas","Joseph von Arimathia"], ref: "Markus 15,44" },
    { f: "Was wurde zur gleichen Zeit im Tempel zerrissen?", a: ["Der Vorhang","Die Schriftrolle","Der Teppich","Das Priesterkleid"], ref: "Markus 15,38" },
    { f: "Wie nannte der Hauptmann Jesus nach Lukas?", a: ["Gerecht","Mutig","Weise","Arm"], ref: "Lukas 23,47" },
    { f: "Was tat die Volksmenge, die alles gesehen hatte?", a: ["Sie schlug sich an die Brust und kehrte um","Sie klatschte","Sie sang ein Lied","Sie stürmte den Tempel"], ref: "Lukas 23,48" },
    { f: "Wie lange lag vor dem Tod Jesu Finsternis über dem Land?", a: ["Von der sechsten bis zur neunten Stunde","Nur einen Augenblick","Drei Tage","Eine ganze Nacht"], ref: "Markus 15,33" },
    { f: "Wem überließ Pilatus den Leib Jesu, nachdem er den Hauptmann befragt hatte?", a: ["Joseph von Arimathia","Simon von Kyrene","Nikodemus","Kajaphas"], ref: "Markus 15,45" }
  ],
  josepha: [
    { f: "Zu wem ging Joseph von Arimathia, um den Leib Jesu zu erbitten?", a: ["Zu Pilatus","Zu Herodes","Zu Kajaphas","Zum Kaiser"], ref: "Matthäus 27,57-58" },
    { f: "Worin wickelte Joseph von Arimathia den Leib Jesu?", a: ["In reine Leinwand","In einen Purpurmantel","In ein Schaffell","In ein Segeltuch"], ref: "Matthäus 27,59" },
    { f: "Woraus war das Grab, das Joseph von Arimathia gab?", a: ["Es war in den Felsen gehauen","Es war aus Holz gebaut","Es war aus Ziegeln gemauert","Es war in die Erde gegraben"], ref: "Matthäus 27,60" },
    { f: "Was wälzte Joseph von Arimathia vor den Eingang des Grabes?", a: ["Einen großen Stein","Einen Baumstamm","Ein Eisentor","Einen Wagen"], ref: "Matthäus 27,60" },
    { f: "Was war Joseph von Arimathia im Verborgenen?", a: ["Ein Jünger Jesu","Ein Zöllner","Ein Soldat","Ein Zauberer"], ref: "Johannes 19,38" },
    { f: "Wer half Joseph von Arimathia bei der Bestattung Jesu?", a: ["Nikodemus","Petrus","Lazarus","Simon von Kyrene"], ref: "Johannes 19,39-40" },
    { f: "Welche Stellung hatte Joseph von Arimathia?", a: ["Er war ein angesehener Ratsherr","Er war Zöllner","Er war Hauptmann","Er war Fischer"], ref: "Markus 15,43" },
    { f: "Worauf wartete Joseph von Arimathia?", a: ["Auf das Reich Gottes","Auf ein Erbe","Auf den Kaiser","Auf ein Schiff"], ref: "Markus 15,43" },
    { f: "Warum war Joseph von Arimathia nur heimlich ein Jünger?", a: ["Aus Furcht vor den Juden","Aus Furcht vor seiner Familie","Weil Jesus es so wollte","Weil er weit weg wohnte"], ref: "Johannes 19,38" },
    { f: "Was hatte Joseph von Arimathia im Hohen Rat nicht getan?", a: ["Dem Plan gegen Jesus zugestimmt","Seinen Namen genannt","Am Sabbat gefehlt","Mit Nikodemus gesprochen"], ref: "Lukas 23,51" }
  ],
  magdalena: [
    { f: "Wann kam Maria Magdalena zum Grab?", a: ["Früh, als es noch finster war","Am Mittag","Am späten Nachmittag","Um Mitternacht"], ref: "Johannes 20,1" },
    { f: "Was sah Maria Magdalena am Grab?", a: ["Der Stein war weggenommen","Das Grab war versiegelt","Soldaten schliefen darin","Blumen lagen davor"], ref: "Johannes 20,1" },
    { f: "Wie viele Engel sah Maria Magdalena im Grab sitzen?", a: ["Zwei","Einen","Drei","Zwölf"], ref: "Johannes 20,12" },
    { f: "Für wen hielt Maria Magdalena den auferstandenen Jesus zuerst?", a: ["Für den Gärtner","Für Petrus","Für einen Soldaten","Für einen Engel"], ref: "Johannes 20,15" },
    { f: "Woran erkannte Maria Magdalena Jesus?", a: ["Er sprach sie mit ihrem Namen an","Er zeigte ihr einen Brief","Er brach das Brot","Er trug eine Krone"], ref: "Johannes 20,16" },
    { f: "Wie redete Maria Magdalena Jesus an, als sie ihn erkannte?", a: ["Rabbuni","Messias","König","Prophet"], ref: "Johannes 20,16" },
    { f: "Wovon hatte Jesus Maria Magdalena befreit?", a: ["Von sieben Dämonen","Vom Aussatz","Von Blindheit","Von hohem Fieber"], ref: "Lukas 8,2" },
    { f: "Zu wem lief Maria Magdalena, als sie das offene Grab sah?", a: ["Zu Petrus und einem anderen Jünger","Zu Pilatus","Zu den Hohenpriestern","Zu Zachäus"], ref: "Johannes 20,2" },
    { f: "Was tat Maria Magdalena draußen vor dem Grab?", a: ["Sie weinte","Sie sang","Sie schlief","Sie salbte den Stein"], ref: "Johannes 20,11" },
    { f: "Bei wem stand Maria Magdalena unter dem Kreuz?", a: ["Bei der Mutter Jesu","Bei der Frau des Pilatus","Bei Martha","Bei Petrus"], ref: "Johannes 19,25" }
  ],
  kleopas: [
    { f: "Wohin war Kleopas mit einem anderen Jünger unterwegs?", a: ["Nach Emmaus","Nach Damaskus","Nach Jericho","Nach Gaza"], ref: "Lukas 24,13-18" },
    { f: "Wer ging unerkannt mit Kleopas mit?", a: ["Jesus","Petrus","Ein Engel","Nikodemus"], ref: "Lukas 24,15-16" },
    { f: "Wie sah Kleopas aus, als Jesus ihn ansprach?", a: ["Traurig","Fröhlich","Zornig","Müde"], ref: "Lukas 24,17" },
    { f: "Was legte Jesus Kleopas unterwegs aus?", a: ["Die Schriften, angefangen bei Mose","Die Sterne am Himmel","Seine Träume","Das römische Gesetz"], ref: "Lukas 24,27" },
    { f: "Woran erkannten Kleopas und sein Begleiter Jesus?", a: ["Am Brechen des Brotes","An seinem Mantel","An seinem Stab","An einem Lied"], ref: "Lukas 24,30-35" },
    { f: "Was taten Kleopas und sein Begleiter noch in derselben Stunde?", a: ["Sie kehrten nach Jerusalem zurück","Sie legten sich schlafen","Sie gingen fischen","Sie schrieben einen Brief"], ref: "Lukas 24,33" },
    { f: "Wie weit war Emmaus von Jerusalem entfernt?", a: ["60 Stadien","Eine Tagereise","300 Stadien","Drei Tagereisen"], ref: "Lukas 24,13" },
    { f: "Was hatten Kleopas und sein Begleiter von Jesus gehofft?", a: ["Dass er Israel erlösen werde","Dass er nach Rom gehe","Dass er sie reich mache","Dass er den Tempel vergrößere"], ref: "Lukas 24,21" },
    { f: "Worum baten Kleopas und sein Begleiter Jesus am Abend?", a: ["Bei ihnen zu bleiben","Ihnen den Weg zu zeigen","Ein Wunder zu tun","Mit ihnen umzukehren"], ref: "Lukas 24,29" },
    { f: "Was geschah, als Kleopas und sein Begleiter Jesus erkannten?", a: ["Er wurde vor ihnen unsichtbar","Er schlief ein","Es begann zu regnen","Die Tür sprang auf"], ref: "Lukas 24,31" }
  ],
  matthias: [
    { f: "Wessen Platz nahm Matthias unter den Aposteln ein?", a: ["Den Platz von Judas","Den Platz von Petrus","Den Platz von Thomas","Den Platz von Jakobus"], ref: "Apostelgeschichte 1,25-26" },
    { f: "Wie wurde Matthias ausgewählt?", a: ["Durch das Los","Durch einen Wettkampf","Durch einen Brief","Durch den Kaiser"], ref: "Apostelgeschichte 1,26" },
    { f: "Wer wurde außer Matthias noch vorgeschlagen?", a: ["Joseph Barsabas","Barnabas","Stephanus","Silas"], ref: "Apostelgeschichte 1,23" },
    { f: "Was taten die Jünger, bevor Matthias gewählt wurde?", a: ["Sie beteten","Sie fischten","Sie stritten","Sie schliefen"], ref: "Apostelgeschichte 1,24" },
    { f: "Wofür sollte der neue Apostel zusammen mit den anderen Zeuge sein?", a: ["Für die Auferstehung Jesu","Für den Bau des Tempels","Für das Gesetz der Römer","Für die Reise nach Rom"], ref: "Apostelgeschichte 1,22" },
    { f: "Seit welchem Ereignis musste der neue Apostel dabei gewesen sein?", a: ["Seit der Taufe durch Johannes","Seit der Geburt Jesu","Seit dem letzten Mahl","Seit dem Einzug in Jerusalem"], ref: "Apostelgeschichte 1,21-22" }
  ],
  schoenepforte: [
    { f: "Seit wann war der Mann gelähmt?", a: ["Von Mutterleib an","Seit zwölf Jahren","Seit einem Sturz","Seit einem Krieg"], ref: "Apostelgeschichte 3,2" },
    { f: "Was wollte er von Petrus und Johannes?", a: ["Ein Almosen","Eine Liegematte","Ein Buch","Einen Rat"], ref: "Apostelgeschichte 3,3" },
    { f: "Was sagte Petrus zu ihm?", a: ["Silber und Gold habe ich nicht","Komm morgen wieder","Geh zu den Priestern","Wer bist du?"], ref: "Apostelgeschichte 3,6" },
    { f: "In wessen Namen sollte er aufstehen?", a: ["Im Namen Jesu Christi","Im Namen des Kaisers","Im Namen des Mose","Im Namen des Petrus"], ref: "Apostelgeschichte 3,6" },
    { f: "Was tat er im Tempel?", a: ["Er lief und sprang und lobte Gott","Er schlief ein","Er zählte Geld","Er schwieg"], ref: "Apostelgeschichte 3,8" },
    { f: "Wie alt war er?", a: ["Über vierzig Jahre","Zwölf Jahre","Achtzig Jahre","Zwanzig Jahre"], ref: "Apostelgeschichte 4,22" }
  ],
  barnabas: [
    { f: "Wie hieß Barnabas eigentlich?", a: ["Joses","Saulus","Simon","Levi"], ref: "Apostelgeschichte 4,36" },
    { f: "Von welcher Insel stammte Barnabas?", a: ["Zypern","Kreta","Malta","Patmos"], ref: "Apostelgeschichte 4,36" },
    { f: "Was verkaufte Barnabas, um den Erlös den Aposteln zu bringen?", a: ["Einen Acker","Ein Schiff","Ein Haus in Rom","Eine Schafherde"], ref: "Apostelgeschichte 4,37" },
    { f: "Wen brachte Barnabas zu den Aposteln, als alle ihn fürchteten?", a: ["Saulus","Kornelius","Silas","Timotheus"], ref: "Apostelgeschichte 9,26-27" },
    { f: "In welcher Stadt wirkte Barnabas ein ganzes Jahr mit Saulus?", a: ["Antiochia","Athen","Rom","Korinth"], ref: "Apostelgeschichte 11,25-26" },
    { f: "Wen wollte Barnabas auf die zweite Reise wieder mitnehmen?", a: ["Johannes Markus","Lukas","Titus","Apollos"], ref: "Apostelgeschichte 15,37" }
  ],
  ananiassaphira: [
    { f: "Was hatten Ananias und Saphira verkauft?", a: ["Ein Grundstück","Ein Schiff","Eine Herde","Ein Schmuckstück"], ref: "Apostelgeschichte 5,1.3" },
    { f: "Was verschwiegen sie?", a: ["Dass sie einen Teil des Geldes behielten","Dass sie krank waren","Dass sie wegziehen wollten","Dass sie Römer waren"], ref: "Apostelgeschichte 5,2" },
    { f: "Wen hatte Ananias nach Petrus belogen?", a: ["Gott","Nur Petrus","Den Käufer","Den Kaiser"], ref: "Apostelgeschichte 5,4" },
    { f: "Wie viel später kam Saphira herein?", a: ["Etwa drei Stunden","Drei Tage","Eine Woche","Wenige Minuten"], ref: "Apostelgeschichte 5,7" },
    { f: "Was fragte Petrus Saphira?", a: ["Ob sie das Grundstück um so viel verkauft hätten","Wo ihr Mann sei","Wie es ihr gehe","Warum sie weine"], ref: "Apostelgeschichte 5,8" },
    { f: "Was kam danach über die ganze Gemeinde?", a: ["Große Furcht","Große Freude","Große Müdigkeit","Großer Hunger"], ref: "Apostelgeschichte 5,11" }
  ],
  gamaliel: [
    { f: "Was war Gamaliel?", a: ["Ein angesehener Gesetzeslehrer","Ein römischer Hauptmann","Ein Fischer","Ein Zeltmacher"], ref: "Apostelgeschichte 5,34" },
    { f: "Vor welchem Rat sprach er?", a: ["Vor dem Hohen Rat","Vor dem Rat in Athen","Vor dem Kaiser","Vor den Ältesten von Ephesus"], ref: "Apostelgeschichte 5,34" },
    { f: "Was riet er über die Apostel?", a: ["Lasst sie gehen","Schickt sie nach Rom","Bestraft sie hart","Gebt ihnen Geld"], ref: "Apostelgeschichte 5,38" },
    { f: "Was sagte er, wenn das Werk aus Gott ist?", a: ["So vermögt ihr es nicht zu vernichten","So hört es bald auf","So müssen wir zahlen","So kommt der Kaiser"], ref: "Apostelgeschichte 5,39" },
    { f: "Wessen Lehrer war er?", a: ["Der des Paulus","Der des Petrus","Der des Lukas","Der des Timotheus"], ref: "Apostelgeschichte 22,3" },
    { f: "Welche zwei Aufrührer nannte er?", a: ["Theudas und Judas den Galiläer","Barabbas und Malchus","Simon und Elymas","Demetrius und Alexander"], ref: "Apostelgeschichte 5,36-37" }
  ],
  stephanus: [
    { f: "Welche Aufgabe bekam Stephanus zusammen mit sechs anderen?", a: ["Für den Dienst an den Tischen","Für den Bau des Tempels","Für die Kasse des Königs","Für die Bewachung der Stadt"], ref: "Apostelgeschichte 6,2-5" },
    { f: "Wovon war Stephanus erfüllt?", a: ["Von Glauben und Heiligem Geist","Von Angst und Sorge","Von Zorn und Neid","Von Stolz und Ruhm"], ref: "Apostelgeschichte 6,5" },
    { f: "Wie sah das Gesicht des Stephanus vor dem Hohen Rat aus?", a: ["Wie das eines Engels","Wie das eines Löwen","Wie Schnee","Wie Feuer"], ref: "Apostelgeschichte 6,15" },
    { f: "Mit welchem Mann begann Stephanus seine Rede über Israels Geschichte?", a: ["Mit Abraham","Mit Adam","Mit David","Mit Noah"], ref: "Apostelgeschichte 7,2" },
    { f: "Wen sah Stephanus zur Rechten Gottes stehen?", a: ["Jesus","Mose","Elia","Einen Engel"], ref: "Apostelgeschichte 7,55-56" },
    { f: "Was betete Stephanus für seine Feinde?", a: ["Herr, rechne ihnen diese Sünde nicht an!","Herr, bestrafe sie!","Herr, mach sie blind!","Herr, vertreibe sie!"], ref: "Apostelgeschichte 7,60" }
  ],
  philippuse: [
    { f: "In welchem Gebiet verkündigte Philippus Christus nach der Verfolgung?", a: ["In Samaria","In Ägypten","In Griechenland","In Spanien"], ref: "Apostelgeschichte 8,5" },
    { f: "Welcher Zauberer hörte Philippus zu?", a: ["Simon","Elymas","Demetrius","Jannes"], ref: "Apostelgeschichte 8,9-13" },
    { f: "Wer sagte Philippus, er solle nach Süden gehen?", a: ["Ein Engel des Herrn","Petrus","Der Kaiser","Barnabas"], ref: "Apostelgeschichte 8,26" },
    { f: "Welches Prophetenbuch erklärte Philippus auf dem Wagen?", a: ["Jesaja","Jona","Daniel","Amos"], ref: "Apostelgeschichte 8,30-35" },
    { f: "Wo fand man Philippus danach wieder?", a: ["In Asdod","In Damaskus","In Jericho","In Rom"], ref: "Apostelgeschichte 8,40" },
    { f: "Wie viele Töchter hatte Philippus, die weissagten?", a: ["Vier","Zwei","Sieben","Zehn"], ref: "Apostelgeschichte 21,8-9" }
  ],
  simonzauberer: [
    { f: "In welchem Gebiet lebte Simon?", a: ["In Samaria","In Rom","In Ägypten","In Galatien"], ref: "Apostelgeschichte 8,9" },
    { f: "Wer taufte ihn?", a: ["Philippus","Petrus","Paulus","Johannes der Täufer"], ref: "Apostelgeschichte 8,12-13" },
    { f: "Was bot er den Aposteln an?", a: ["Geld","Sein Haus","Ein Zauberbuch","Ein Schiff"], ref: "Apostelgeschichte 8,18" },
    { f: "Was wollte er dafür bekommen?", a: ["Dass durch seine Hände der Heilige Geist kommt","Dass er Priester wird","Dass er nach Rom darf","Dass er gesund bleibt"], ref: "Apostelgeschichte 8,19" },
    { f: "Was sagte Petrus zu ihm?", a: ["Dein Herz ist nicht aufrichtig vor Gott","Wie viel gibst du?","Komm mit uns","Das ist ein guter Preis"], ref: "Apostelgeschichte 8,21" },
    { f: "Worum bat Simon am Ende?", a: ["Dass sie für ihn zum Herrn beten","Dass sie sein Geld zählen","Dass sie schnell gehen","Dass sie schweigen"], ref: "Apostelgeschichte 8,24" }
  ],
  kaemmerer: [
    { f: "Wem diente der Äthiopier?", a: ["Der Königin Kandake","Dem König Herodes","Dem Kaiser","Der Königin von Saba"], ref: "Apostelgeschichte 8,27" },
    { f: "Was verwaltete der Äthiopier?", a: ["Den ganzen Schatz der Königin","Die Pferde der Königin","Die Schiffe der Königin","Die Weinberge der Königin"], ref: "Apostelgeschichte 8,27" },
    { f: "Warum war der Äthiopier nach Jerusalem gekommen?", a: ["Um anzubeten","Um zu handeln","Um zu kämpfen","Um einen Arzt zu suchen"], ref: "Apostelgeschichte 8,27" },
    { f: "Was tat der Äthiopier auf seinem Wagen?", a: ["Er las im Propheten Jesaja","Er schlief","Er zählte Geld","Er sang ein Lied"], ref: "Apostelgeschichte 8,28" },
    { f: "Was antwortete der Äthiopier auf die Frage, ob er verstehe, was er liest?", a: ["Wie kann ich denn, wenn mich nicht jemand anleitet?","Ja, ich verstehe alles!","Lass mich in Ruhe!","Ich kann nicht lesen!"], ref: "Apostelgeschichte 8,31" },
    { f: "Was geschah, als der Äthiopier an ein Wasser kam?", a: ["Er wurde getauft","Er fischte","Er tränkte nur die Pferde","Er verlor seine Schriftrolle"], ref: "Apostelgeschichte 8,36-38" }
  ],
  ananias: [
    { f: "In welcher Stadt lebte dieser Ananias?", a: ["In Damaskus","In Jerusalem","In Antiochia","In Rom"], ref: "Apostelgeschichte 9,10" },
    { f: "Wie hieß die Gasse, in die Ananias gehen sollte?", a: ["Die Gerade","Die Lange","Die Goldene","Die Königliche"], ref: "Apostelgeschichte 9,11" },
    { f: "In wessen Haus fand Ananias Saulus?", a: ["Im Haus des Judas","Im Haus des Simon","Im Haus des Kornelius","Im Haus des Philemon"], ref: "Apostelgeschichte 9,11" },
    { f: "Warum zögerte Ananias, zu Saulus zu gehen?", a: ["Er hatte viel Böses über ihn gehört","Er war krank","Er kannte den Weg nicht","Er hatte keine Zeit"], ref: "Apostelgeschichte 9,13" },
    { f: "Wie sprach Ananias Saulus an?", a: ["Bruder Saul","König Saul","Fremder","Meister"], ref: "Apostelgeschichte 9,17" },
    { f: "Was fiel Saulus von den Augen, als Ananias bei ihm war?", a: ["Etwas wie Schuppen","Etwas wie Sand","Etwas wie Tränen","Etwas wie Blätter"], ref: "Apostelgeschichte 9,18" }
  ],
  aeneas: [
    { f: "Wie lange lag Äneas schon im Bett?", a: ["Acht Jahre","Drei Wochen","Achtunddreißig Jahre","Ein Jahr"], ref: "Apostelgeschichte 9,33" },
    { f: "In welcher Stadt lebte er?", a: ["In Lydda","In Joppe","In Cäsarea","In Antiochia"], ref: "Apostelgeschichte 9,32-33" },
    { f: "Wer kam zu ihm?", a: ["Petrus","Paulus","Philippus","Barnabas"], ref: "Apostelgeschichte 9,32-33" },
    { f: "Was war seine Krankheit?", a: ["Er war gelähmt","Er war blind","Er war taub","Er hatte Fieber"], ref: "Apostelgeschichte 9,33" },
    { f: "Was sagte Petrus zu ihm?", a: ["Jesus, der Christus, macht dich gesund!","Trink dieses Wasser!","Warte bis zum Sabbat!","Geh in den Tempel!"], ref: "Apostelgeschichte 9,34" },
    { f: "Was taten die Leute von Lydda und Saron?", a: ["Sie bekehrten sich zum Herrn","Sie jagten Petrus fort","Sie bauten einen Altar","Sie sagten es dem Kaiser"], ref: "Apostelgeschichte 9,35" }
  ],
  tabitha: [
    { f: "In welcher Stadt lebte Tabitha?", a: ["In Joppe","In Cäsarea","In Korinth","In Philippi"], ref: "Apostelgeschichte 9,36" },
    { f: "Was bedeutet der Name Tabitha (griechisch Dorkas)?", a: ["Gazelle","Taube","Lilie","Perle"], ref: "Apostelgeschichte 9,36" },
    { f: "Wofür war Tabitha bekannt?", a: ["Für gute Werke und Wohltätigkeit","Für ihren Gesang","Für ihren Reichtum","Für ihre Reisen"], ref: "Apostelgeschichte 9,36" },
    { f: "Wer wurde geholt, als Tabitha gestorben war?", a: ["Petrus","Paulus","Philippus","Barnabas"], ref: "Apostelgeschichte 9,38-39" },
    { f: "Was zeigten die Witwen, als sie um Tabitha weinten?", a: ["Röcke und Kleider, die sie gemacht hatte","Briefe, die sie geschrieben hatte","Krüge, die sie bemalt hatte","Brote, die sie gebacken hatte"], ref: "Apostelgeschichte 9,39" },
    { f: "Was geschah, nachdem Petrus gebetet und „Tabitha, steh auf!“ gesagt hatte?", a: ["Sie öffnete die Augen und setzte sich auf","Sie begann zu singen","Sie schlief weiter","Sie wurde ins Haus des Petrus getragen"], ref: "Apostelgeschichte 9,40" }
  ],
  kornelius: [
    { f: "In welcher Stadt wohnte Kornelius?", a: ["In Cäsarea","In Joppe","In Rom","In Athen"], ref: "Apostelgeschichte 10,1" },
    { f: "Wen sah Kornelius in einem Gesicht?", a: ["Einen Engel Gottes","Den Kaiser","Mose und Elia","Einen Hirten"], ref: "Apostelgeschichte 10,3" },
    { f: "Wen sollte Kornelius holen lassen?", a: ["Simon Petrus","Paulus","Philippus","Johannes Markus"], ref: "Apostelgeschichte 10,5" },
    { f: "Bei welchem Handwerker wohnte der Mann, den Kornelius holen ließ?", a: ["Bei einem Gerber","Bei einem Schmied","Bei einem Töpfer","Bei einem Bäcker"], ref: "Apostelgeschichte 10,6" },
    { f: "Was sagte Petrus, als Kornelius vor ihm niederfiel?", a: ["Steh auf! Auch ich bin ein Mensch","Bleib knien!","Wer bist du?","Bring mir Wasser!"], ref: "Apostelgeschichte 10,25-26" },
    { f: "Was geschah, während Petrus im Haus des Kornelius noch redete?", a: ["Der Heilige Geist fiel auf alle Zuhörer","Die Erde bebte","Das Licht ging aus","Soldaten kamen herein"], ref: "Apostelgeschichte 10,44" }
  ],
  rhode: [
    { f: "Wer klopfte in der Nacht an die Tür?", a: ["Petrus","Paulus","Ein Engel","Herodes"], ref: "Apostelgeschichte 12,13" },
    { f: "Was war Rhode?", a: ["Eine Magd","Eine Königin","Eine Händlerin","Eine Prophetin"], ref: "Apostelgeschichte 12,13" },
    { f: "Woran erkannte sie Petrus?", a: ["An seiner Stimme","An seinem Klopfen","An seinem Mantel","An einem Licht"], ref: "Apostelgeschichte 12,14" },
    { f: "Was tat sie vor Freude?", a: ["Sie lief hinein, ohne zu öffnen","Sie sang laut","Sie weinte am Tor","Sie weckte die Nachbarn"], ref: "Apostelgeschichte 12,14" },
    { f: "Was sagten die anderen zu ihr?", a: ["Du bist von Sinnen!","Mach schnell auf!","Das ist Paulus!","Lösch das Licht!"], ref: "Apostelgeschichte 12,15" },
    { f: "In wessen Haus betete die Gemeinde?", a: ["Im Haus der Maria, der Mutter des Markus","Im Haus des Kornelius","Im Haus der Lydia","Im Haus Simons des Gerbers"], ref: "Apostelgeschichte 12,12" }
  ],
  agrippa1: [
    { f: "Welchen Apostel ließ dieser Herodes mit dem Schwert töten?", a: ["Jakobus, den Bruder des Johannes","Andreas","Thomas","Matthias"], ref: "Apostelgeschichte 12,2" },
    { f: "Wen ließ er danach verhaften?", a: ["Petrus","Paulus","Barnabas","Stephanus"], ref: "Apostelgeschichte 12,3" },
    { f: "Wie viele Vierergruppen von Soldaten bewachten den Gefangenen?", a: ["Vier","Eine","Zwei","Zehn"], ref: "Apostelgeschichte 12,4" },
    { f: "Was trug er, als er zum Volk redete?", a: ["Ein königliches Gewand","Eine Rüstung","Ein Sacktuch","Ein Priesterkleid"], ref: "Apostelgeschichte 12,21" },
    { f: "Was rief das Volk ihm zu?", a: ["Das ist die Stimme eines Gottes!","Gib uns Brot!","Lass Petrus frei!","Es lebe der Kaiser!"], ref: "Apostelgeschichte 12,22" },
    { f: "Warum schlug ihn der Engel des Herrn?", a: ["Weil er Gott nicht die Ehre gab","Weil er zu leise sprach","Weil er fliehen wollte","Weil er Petrus freiließ"], ref: "Apostelgeschichte 12,23" }
  ],
  jakobush: [
    { f: "Welcher andere Bruder Jesu wird mit Jakobus genannt?", a: ["Judas","Andreas","Philippus","Thomas"], ref: "Matthäus 13,55" },
    { f: "Wem erschien der auferstandene Jesus laut Paulus auch?", a: ["Jakobus","Herodes","Pilatus","Nikodemus"], ref: "1. Korinther 15,7" },
    { f: "Wie nennt Paulus Jakobus, Kephas und Johannes?", a: ["Säulen","Hirten","Felsen","Könige"], ref: "Galater 2,9" },
    { f: "Was sollte man nach dem Rat des Jakobus den Heiden nicht machen?", a: ["Schwierigkeiten","Geschenke","Vorwürfe über ihre Sprache","Hoffnung"], ref: "Apostelgeschichte 15,19" },
    { f: "Was fehlt dem Glauben laut Jakobusbrief, wenn er tot ist?", a: ["Die Werke","Die Lieder","Das Geld","Die Worte"], ref: "Jakobus 2,17" },
    { f: "Worum soll man Gott laut Jakobusbrief bitten, wenn sie einem fehlt?", a: ["Um Weisheit","Um Schönheit","Um Stärke im Kampf","Um Berühmtheit"], ref: "Jakobus 1,5" }
  ],
  paulus: [
    { f: "In welcher Stadt wurde Paulus geboren?", a: ["In Tarsus","In Rom","In Damaskus","In Antiochia"], ref: "Apostelgeschichte 22,3" },
    { f: "Wohin war Paulus unterwegs, als ihn ein Licht vom Himmel umstrahlte?", a: ["Nach Damaskus","Nach Jericho","Nach Athen","Nach Emmaus"], ref: "Apostelgeschichte 9,3" },
    { f: "Wie lange konnte Paulus danach nicht sehen?", a: ["Drei Tage","Einen Tag","Sieben Tage","Vierzig Tage"], ref: "Apostelgeschichte 9,9" },
    { f: "Wie entkam Paulus aus Damaskus?", a: ["In einem Korb über die Mauer","Verkleidet durch das Tor","Auf einem Kamel","Mit einem Schiff"], ref: "Apostelgeschichte 9,25" },
    { f: "Welchen Beruf hatte Paulus?", a: ["Zeltmacher","Fischer","Töpfer","Arzt"], ref: "Apostelgeschichte 18,1-3" },
    { f: "Auf welcher Insel, in der Bibel „Melite“ genannt, strandete Paulus?", a: ["Malta","Zypern","Patmos","Kreta"], ref: "Apostelgeschichte 28,1" }
  ],
  sergius: [
    { f: "Auf welcher Insel war Sergius Paulus Statthalter?", a: ["Auf Zypern","Auf Malta","Auf Kreta","Auf Patmos"], ref: "Apostelgeschichte 13,4.7" },
    { f: "Wie beschreibt die Bibel ihn?", a: ["Als verständigen Mann","Als harten Mann","Als ängstlichen Mann","Als armen Mann"], ref: "Apostelgeschichte 13,7" },
    { f: "Was wollte er hören?", a: ["Das Wort Gottes","Musik","Neues aus Rom","Eine Weissagung über sich"], ref: "Apostelgeschichte 13,7" },
    { f: "Wer wollte ihn vom Glauben abhalten?", a: ["Der Zauberer Elymas","Der Silberschmied Demetrius","Seine Frau","Ein Hauptmann"], ref: "Apostelgeschichte 13,8" },
    { f: "Was geschah mit dem Zauberer?", a: ["Er wurde eine Zeit lang blind","Er wurde stumm","Er wurde reich","Er floh aufs Meer"], ref: "Apostelgeschichte 13,11" },
    { f: "Worüber staunte der Statthalter?", a: ["Über die Lehre des Herrn","Über das Schiff","Über die Reisekosten","Über das Wetter"], ref: "Apostelgeschichte 13,12" }
  ],
  lystra: [
    { f: "Was konnte der Mann noch nie?", a: ["Gehen","Sehen","Reden","Hören"], ref: "Apostelgeschichte 14,8" },
    { f: "Was sah Paulus an ihm?", a: ["Dass er Glauben hatte","Dass er schlief","Dass er reich war","Dass er log"], ref: "Apostelgeschichte 14,9" },
    { f: "Was rief Paulus ihm zu?", a: ["Steh aufrecht auf deine Füße!","Bleib ruhig sitzen!","Wasch dich im Fluss!","Bring ein Opfer!"], ref: "Apostelgeschichte 14,10" },
    { f: "Für welchen Gott hielten die Leute Paulus?", a: ["Für Hermes","Für Zeus","Für Artemis","Für Baal"], ref: "Apostelgeschichte 14,12" },
    { f: "Was wollte der Priester des Zeus den Aposteln bringen?", a: ["Stiere und Kränze","Gold und Silber","Brot und Wein","Pferde und Wagen"], ref: "Apostelgeschichte 14,13" },
    { f: "Was taten Barnabas und Paulus darauf?", a: ["Sie zerrissen ihre Kleider","Sie nahmen das Opfer an","Sie versteckten sich","Sie lachten"], ref: "Apostelgeschichte 14,14" }
  ],
  silas: [
    { f: "Wen begleitete Silas auf dessen zweiter Reise?", a: ["Paulus","Petrus","Barnabas","Philippus"], ref: "Apostelgeschichte 15,40" },
    { f: "In welcher Stadt kam Silas ins Gefängnis?", a: ["In Philippi","In Rom","In Athen","In Jerusalem"], ref: "Apostelgeschichte 16,12-23" },
    { f: "Was wurde Silas im Gefängnis angelegt?", a: ["Der Stock um die Füße","Ein Seil um den Hals","Ein Joch auf die Schultern","Ein Tuch um die Augen"], ref: "Apostelgeschichte 16,24" },
    { f: "Wann lobten Silas und Paulus Gott im Gefängnis?", a: ["Um Mitternacht","Bei Sonnenaufgang","Am Mittag","Am Abend"], ref: "Apostelgeschichte 16,25" },
    { f: "Was geschah, während Silas und Paulus Gott lobten?", a: ["Ein Erdbeben öffnete alle Türen","Es begann zu regnen","Die Wächter sangen mit","Ein Engel brachte Brot"], ref: "Apostelgeschichte 16,26" },
    { f: "Welches Bürgerrecht hatten Paulus und Silas?", a: ["Das römische","Das griechische","Das ägyptische","Das persische"], ref: "Apostelgeschichte 16,37" }
  ],
  lydia: [
    { f: "Womit handelte Lydia?", a: ["Mit Purpur","Mit Gewürzen","Mit Fischen","Mit Schmuck"], ref: "Apostelgeschichte 16,14" },
    { f: "Aus welcher Stadt stammte Lydia?", a: ["Thyatira","Korinth","Antiochia","Tarsus"], ref: "Apostelgeschichte 16,14" },
    { f: "In welcher Stadt traf Paulus Lydia?", a: ["In Philippi","In Athen","In Ephesus","In Rom"], ref: "Apostelgeschichte 16,12-14" },
    { f: "Wo hörte Lydia Paulus reden?", a: ["An einem Fluss vor der Stadt","In einem Theater","Auf einem Schiff","Im Gefängnis"], ref: "Apostelgeschichte 16,13-14" },
    { f: "Wer ließ sich mit Lydia taufen?", a: ["Ihr Haus","Der Kerkermeister","Der Statthalter","Eine Königin"], ref: "Apostelgeschichte 16,15" },
    { f: "Was bot Lydia Paulus und seinen Begleitern an?", a: ["In ihrem Haus zu bleiben","Ein Schiff nach Rom","Neue Kleider","Geld für die Reise"], ref: "Apostelgeschichte 16,15" }
  ],
  magdphilippi: [
    { f: "In welcher Stadt begegnete sie Paulus?", a: ["In Philippi","In Athen","In Ephesus","In Rom"], ref: "Apostelgeschichte 16,12.16" },
    { f: "Womit verdienten ihre Herren Geld?", a: ["Mit ihrem Wahrsagen","Mit ihrem Gesang","Mit ihrem Brot","Mit ihren Netzen"], ref: "Apostelgeschichte 16,16" },
    { f: "Was rief sie hinter Paulus her?", a: ["Diese Männer sind Knechte des höchsten Gottes","Haltet sie auf!","Sie sind Diebe!","Sie kommen vom Kaiser!"], ref: "Apostelgeschichte 16,17" },
    { f: "Wem gebot Paulus auszufahren?", a: ["Dem Geist in ihr","Dem Wind","Den Soldaten","Ihren Herren"], ref: "Apostelgeschichte 16,18" },
    { f: "Was war für ihre Herren verloren?", a: ["Die Hoffnung auf Gewinn","Ihr Schiff","Ihr Haus","Ihr Bürgerrecht"], ref: "Apostelgeschichte 16,19" },
    { f: "Was geschah danach mit Paulus und Silas?", a: ["Sie wurden ins Gefängnis geworfen","Sie wurden geehrt","Sie bekamen Geld","Sie reisten sofort ab"], ref: "Apostelgeschichte 16,23" }
  ],
  kerkermeister: [
    { f: "In welcher Stadt arbeitete der Kerkermeister?", a: ["In Philippi","In Korinth","In Rom","In Jerusalem"], ref: "Apostelgeschichte 16,12-23" },
    { f: "Wovon wachte der Kerkermeister auf?", a: ["Von einem Erdbeben","Von einem Hahnenschrei","Von einem Lied","Von einer Posaune"], ref: "Apostelgeschichte 16,26-27" },
    { f: "Was dachte der Kerkermeister, als die Türen offen standen?", a: ["Die Gefangenen seien geflohen","Der Kaiser sei gekommen","Er träume noch","Es sei schon Morgen"], ref: "Apostelgeschichte 16,27" },
    { f: "Was rief Paulus dem Kerkermeister zu?", a: ["Tu dir kein Leid an, wir sind alle hier!","Lauf weg!","Schließ die Türen!","Bring uns Essen!"], ref: "Apostelgeschichte 16,28" },
    { f: "Was fragte der Kerkermeister Paulus und Silas?", a: ["Was muss ich tun, dass ich gerettet werde?","Woher kommt ihr?","Wer hat die Türen geöffnet?","Wie heißt euer König?"], ref: "Apostelgeschichte 16,30" },
    { f: "Was tat der Kerkermeister noch in jener Nacht für Paulus und Silas?", a: ["Er wusch ihnen die Striemen","Er kaufte ihnen Pferde","Er schrieb einen Brief","Er sperrte sie wieder ein"], ref: "Apostelgeschichte 16,33" }
  ],
  jason: [
    { f: "In welcher Stadt lebte Jason?", a: ["In Thessalonich","In Korinth","In Rom","In Philippi"], ref: "Apostelgeschichte 17,1.5" },
    { f: "Wen hatte er in seinem Haus aufgenommen?", a: ["Paulus und Silas","Petrus und Johannes","Lukas und Titus","Zwei Kaufleute"], ref: "Apostelgeschichte 17,7" },
    { f: "Was geschah mit seinem Haus?", a: ["Eine aufgebrachte Menge stürmte es","Es brannte ab","Es wurde zum Tempel","Es wurde verkauft"], ref: "Apostelgeschichte 17,5" },
    { f: "Was sagten die Ankläger über die Apostel?", a: ["Diese Leute bringen die ganze Welt in Aufruhr","Diese Leute sind arm","Diese Leute singen zu laut","Diese Leute sind krank"], ref: "Apostelgeschichte 17,6" },
    { f: "Welchen anderen König verkündeten sie nach der Anklage?", a: ["Jesus","Herodes","David","Agrippa"], ref: "Apostelgeschichte 17,7" },
    { f: "Was musste Jason leisten, um freizukommen?", a: ["Eine Bürgschaft","Einen Schwur vor Zeus","Harte Arbeit","Einen Dienst im Heer"], ref: "Apostelgeschichte 17,9" }
  ],
  dionysius: [
    { f: "In welcher Stadt lebte Dionysius?", a: ["In Athen","In Rom","In Korinth","In Jerusalem"], ref: "Apostelgeschichte 17,22.34" },
    { f: "Zu welchem Rat gehörte er?", a: ["Zum Areopag","Zum Hohen Rat","Zum Senat","Zu den Zwölfen"], ref: "Apostelgeschichte 17,34" },
    { f: "Welche Aufschrift hatte Paulus auf einem Altar gelesen?", a: ["Dem unbekannten Gott","Dem höchsten Zeus","Der Göttin Artemis","Dem Kaiser"], ref: "Apostelgeschichte 17,23" },
    { f: "Welche Frau kam mit ihm zum Glauben?", a: ["Damaris","Lydia","Phöbe","Drusilla"], ref: "Apostelgeschichte 17,34" },
    { f: "Worüber spotteten manche bei der Rede des Paulus?", a: ["Über die Auferstehung der Toten","Über seine Kleidung","Über seine Stimme","Über das Wetter"], ref: "Apostelgeschichte 17,32" },
    { f: "Was hatte Paulus in der Stadt gesehen, das ihn ergrimmte?", a: ["Dass sie voller Götzenbilder war","Dass sie leer war","Dass sie schmutzig war","Dass sie keine Mauer hatte"], ref: "Apostelgeschichte 17,16" }
  ],
  priscilla: [
    { f: "Welchen Beruf hatten Priscilla und Aquila?", a: ["Zeltmacher","Fischer","Purpurhändler","Töpfer"], ref: "Apostelgeschichte 18,2-3" },
    { f: "In welcher Stadt trafen Priscilla und Aquila Paulus?", a: ["In Korinth","In Athen","In Jerusalem","In Damaskus"], ref: "Apostelgeschichte 18,1-2" },
    { f: "Woher waren Priscilla und Aquila gekommen?", a: ["Aus Italien","Aus Ägypten","Aus Zypern","Aus Babel"], ref: "Apostelgeschichte 18,2" },
    { f: "Welcher Kaiser hatte die Juden aus Rom ausgewiesen?", a: ["Claudius","Augustus","Tiberius","Nebukadnezar"], ref: "Apostelgeschichte 18,2" },
    { f: "Wem erklärten Priscilla und Aquila den Weg Gottes genauer?", a: ["Apollos","Timotheus","Lukas","Barnabas"], ref: "Apostelgeschichte 18,24-26" },
    { f: "Was traf sich im Haus von Priscilla und Aquila?", a: ["Die Gemeinde","Der Hohe Rat","Die römische Wache","Der Rat der Händler"], ref: "Römer 16,3-5" }
  ],
  gallio: [
    { f: "Wo war Gallio Statthalter?", a: ["In Achaja","In Judäa","In Ägypten","Auf Zypern"], ref: "Apostelgeschichte 18,12" },
    { f: "Wen brachte man vor seinen Richterstuhl?", a: ["Paulus","Petrus","Apollos","Jesus"], ref: "Apostelgeschichte 18,12" },
    { f: "In welcher Stadt war Paulus damals?", a: ["In Korinth","In Rom","In Athen","In Jerusalem"], ref: "Apostelgeschichte 18,8-12" },
    { f: "Warum wollte Gallio nicht richten?", a: ["Es ging um Streitfragen über das jüdische Gesetz","Es war zu spät","Er war krank","Er kannte Paulus"], ref: "Apostelgeschichte 18,15" },
    { f: "Was tat er mit den Klägern?", a: ["Er wies sie vom Richterstuhl weg","Er gab ihnen recht","Er lud sie zum Essen ein","Er sperrte sie ein"], ref: "Apostelgeschichte 18,16" },
    { f: "Wer wurde danach vor dem Richterstuhl geschlagen?", a: ["Der Synagogenvorsteher Sosthenes","Paulus","Aquila","Titus"], ref: "Apostelgeschichte 18,17" }
  ],
  apollos: [
    { f: "Aus welcher Stadt stammte Apollos?", a: ["Aus Alexandria","Aus Rom","Aus Tarsus","Aus Jerusalem"], ref: "Apostelgeschichte 18,24" },
    { f: "Worin war Apollos mächtig?", a: ["In den Schriften","Im Kampf","Im Handel","Im Schwimmen"], ref: "Apostelgeschichte 18,24" },
    { f: "Welche Taufe kannte Apollos zuerst nur?", a: ["Die Taufe des Johannes","Die Taufe des Petrus","Die Taufe des Paulus","Die Taufe des Philippus"], ref: "Apostelgeschichte 18,25" },
    { f: "In welche Stadt kam Apollos, bevor er nach Achaja reiste?", a: ["Nach Ephesus","Nach Damaskus","Nach Jericho","Nach Philippi"], ref: "Apostelgeschichte 18,24-27" },
    { f: "Was bewies Apollos aus den Schriften?", a: ["Dass Jesus der Christus ist","Dass die Erde rund ist","Dass der Tempel bleibt","Dass Paulus König ist"], ref: "Apostelgeschichte 18,28" },
    { f: "Was tat Apollos laut Paulus, nachdem Paulus gepflanzt hatte?", a: ["Er hat begossen","Er hat geerntet","Er hat gepflügt","Er hat gedroschen"], ref: "1. Korinther 3,6" }
  ],
  demetrius: [
    { f: "Welchen Beruf hatte Demetrius?", a: ["Silberschmied","Zeltmacher","Purpurhändler","Fischer"], ref: "Apostelgeschichte 19,24" },
    { f: "Was stellte er her?", a: ["Silberne Tempel der Artemis","Goldene Kronen","Schwerter","Münzen des Kaisers"], ref: "Apostelgeschichte 19,24" },
    { f: "In welcher Stadt lebte er?", a: ["In Ephesus","In Rom","In Korinth","In Damaskus"], ref: "Apostelgeschichte 19,26" },
    { f: "Warum war er gegen Paulus?", a: ["Weil sein Geschäft in Gefahr war","Weil Paulus ihm Geld schuldete","Weil Paulus sein Bruder war","Weil Paulus zu laut war"], ref: "Apostelgeschichte 19,25-27" },
    { f: "Was riefen seine Leute etwa zwei Stunden lang?", a: ["Groß ist die Artemis der Epheser!","Lang lebe der Kaiser!","Gebt uns Silber!","Fort mit Rom!"], ref: "Apostelgeschichte 19,34" },
    { f: "Wohin stürmte die Menge?", a: ["Ins Theater","In den Hafen","In die Synagoge","Auf den Berg"], ref: "Apostelgeschichte 19,29" }
  ],
  eutychus: [
    { f: "Wo saß Eutychus, als Paulus redete?", a: ["Im Fenster","Auf dem Dach","Auf einer Treppe","Auf einem Baum"], ref: "Apostelgeschichte 20,9" },
    { f: "Wie lange redete Paulus an diesem Abend?", a: ["Bis Mitternacht","Eine Stunde","Bis Sonnenuntergang","Drei Tage"], ref: "Apostelgeschichte 20,7" },
    { f: "Aus welchem Stockwerk fiel er?", a: ["Aus dem dritten","Aus dem ersten","Aus dem zweiten","Aus dem zehnten"], ref: "Apostelgeschichte 20,9" },
    { f: "In welcher Stadt geschah das?", a: ["In Troas","In Philippi","In Milet","In Antiochia"], ref: "Apostelgeschichte 20,6-9" },
    { f: "Was sagte Paulus?", a: ["Seine Seele ist in ihm","Holt einen Arzt","Es ist zu spät","Wir reisen ab"], ref: "Apostelgeschichte 20,10" },
    { f: "Was gab es im Obergemach viele?", a: ["Lampen","Stühle","Bücher","Kinder"], ref: "Apostelgeschichte 20,8" }
  ],
  agabus: [
    { f: "Was war Agabus?", a: ["Ein Prophet","Ein Soldat","Ein Arzt","Ein Zöllner"], ref: "Apostelgeschichte 21,10" },
    { f: "Was sagte er zuerst voraus?", a: ["Eine große Hungersnot","Einen Krieg","Ein Erdbeben","Eine Flut"], ref: "Apostelgeschichte 11,28" },
    { f: "Wessen Gürtel nahm er?", a: ["Den des Paulus","Den des Petrus","Den des Philippus","Den des Lukas"], ref: "Apostelgeschichte 21,11" },
    { f: "Was band er sich damit?", a: ["Hände und Füße","Den Kopf","Den Mantel","Die Augen"], ref: "Apostelgeschichte 21,11" },
    { f: "Vor welcher Reise warnte er Paulus?", a: ["Vor der Reise nach Jerusalem","Vor der Reise nach Rom","Vor der Reise nach Zypern","Vor der Reise nach Spanien"], ref: "Apostelgeschichte 21,11-12" },
    { f: "Was antwortete Paulus auf die Bitten der Freunde?", a: ["Ich bin bereit, für den Namen des Herrn Jesus auch zu sterben","Dann bleibe ich hier","Ich frage erst Petrus","Ich habe Angst"], ref: "Apostelgeschichte 21,13" }
  ],
  neffe: [
    { f: "Mit wem war der junge Mann verwandt?", a: ["Er war der Sohn von Paulus' Schwester","Er war der Bruder des Timotheus","Er war der Sohn des Petrus","Er war der Neffe des Felix"], ref: "Apostelgeschichte 23,16" },
    { f: "Wovon hatte er gehört?", a: ["Von einem Anschlag auf Paulus","Von einem Schiff nach Rom","Von einem Fest","Von einem Erdbeben"], ref: "Apostelgeschichte 23,16" },
    { f: "Wie viele Männer hatten sich verschworen?", a: ["Mehr als vierzig","Zwölf","Drei","Zweihundert"], ref: "Apostelgeschichte 23,13" },
    { f: "Was hatten sie geschworen, bis Paulus tot ist?", a: ["Nichts zu essen und zu trinken","Nicht zu schlafen","Nicht zu reden","Nicht nach Hause zu gehen"], ref: "Apostelgeschichte 23,12" },
    { f: "Zu wem wurde er geführt?", a: ["Zum römischen Befehlshaber","Zum Hohenpriester","Zum Kaiser","Zu Petrus"], ref: "Apostelgeschichte 23,17-18" },
    { f: "Was tat der Befehlshaber, um allein mit ihm zu reden?", a: ["Er nahm ihn bei der Hand und ging zur Seite","Er schickte ihn nach Hause","Er schloss das Tor","Er schrieb ihm einen Brief"], ref: "Apostelgeschichte 23,19" }
  ],
  lysias: [
    { f: "Was war Claudius Lysias?", a: ["Befehlshaber der römischen Schar","Hoherpriester","Statthalter in Cäsarea","Kapitän"], ref: "Apostelgeschichte 21,31" },
    { f: "Wovor rettete er Paulus?", a: ["Vor einer wütenden Volksmenge","Vor einem Schiffbruch","Vor einem Löwen","Vor einem Feuer"], ref: "Apostelgeschichte 21,31-32" },
    { f: "Wie war er zum römischen Bürgerrecht gekommen?", a: ["Für eine große Summe Geld","Durch Geburt","Durch einen Sieg","Durch Heirat"], ref: "Apostelgeschichte 22,28" },
    { f: "Warum bekam er Angst, als er Paulus gebunden hatte?", a: ["Weil Paulus Römer war","Weil Paulus krank war","Weil es donnerte","Weil Paulus schwieg"], ref: "Apostelgeschichte 22,29" },
    { f: "An wen schrieb er einen Brief?", a: ["An Felix","An den Kaiser","An Agrippa","An Petrus"], ref: "Apostelgeschichte 23,25-26" },
    { f: "Wie viele Kriegsknechte schickte er unter anderem mit Paulus?", a: ["Zweihundert","Zwei","Zwölf","Tausend"], ref: "Apostelgeschichte 23,23" }
  ],
  felix: [
    { f: "Was war Felix?", a: ["Statthalter","Kaiser","Hoherpriester","Schiffsherr"], ref: "Apostelgeschichte 23,24" },
    { f: "Wie hieß seine Frau?", a: ["Drusilla","Bernice","Herodias","Lydia"], ref: "Apostelgeschichte 24,24" },
    { f: "Worüber redete Paulus mit ihm?", a: ["Über Gerechtigkeit, Enthaltsamkeit und das künftige Gericht","Über Schiffe und Handel","Über Rom und den Kaiser","Über Zelte"], ref: "Apostelgeschichte 24,25" },
    { f: "Wie reagierte er?", a: ["Er erschrak und schickte Paulus vorerst weg","Er ließ sich taufen","Er schlief ein","Er sang"], ref: "Apostelgeschichte 24,25" },
    { f: "Was erhoffte er sich von Paulus?", a: ["Geld","Einen Brief","Ein Wunder","Ein Zelt"], ref: "Apostelgeschichte 24,26" },
    { f: "Wie lange ließ er Paulus gefangen?", a: ["Zwei Jahre","Drei Tage","Zehn Jahre","Einen Monat"], ref: "Apostelgeschichte 24,27" }
  ],
  festus: [
    { f: "Wessen Nachfolger war Festus?", a: ["Der des Felix","Der des Pilatus","Der des Gallio","Der des Herodes"], ref: "Apostelgeschichte 24,27" },
    { f: "Auf wen berief sich Paulus vor ihm?", a: ["Auf den Kaiser","Auf den Hohenpriester","Auf Petrus","Auf Agrippa"], ref: "Apostelgeschichte 25,11" },
    { f: "Wem erzählte er vom Fall des Paulus?", a: ["König Agrippa","Dem Kaiser","Pilatus","Gamaliel"], ref: "Apostelgeschichte 25,13-14" },
    { f: "Was rief er während der Rede des Paulus?", a: ["Paulus, du bist von Sinnen!","Paulus, du bist frei!","Bringt ihm Wasser!","Das glaube ich auch!"], ref: "Apostelgeschichte 26,24" },
    { f: "Was meinte er, habe Paulus um den Verstand gebracht?", a: ["Das viele Studieren","Die lange Haft","Das Meer","Das Fasten"], ref: "Apostelgeschichte 26,24" },
    { f: "Was fand er an Paulus?", a: ["Nichts, was den Tod verdient","Viele Verbrechen","Gestohlenes Gold","Ein Schwert"], ref: "Apostelgeschichte 25,25" }
  ],
  agrippa2: [
    { f: "Wer kam mit Agrippa in den Gerichtssaal?", a: ["Bernice","Drusilla","Herodias","Lydia"], ref: "Apostelgeschichte 25,23" },
    { f: "Wen wollte er selbst hören?", a: ["Paulus","Petrus","Felix","Apollos"], ref: "Apostelgeschichte 25,22" },
    { f: "Womit kannte er sich nach Paulus besonders gut aus?", a: ["Mit den Sitten und Streitfragen der Juden","Mit Schiffen","Mit Zelten","Mit Sternen"], ref: "Apostelgeschichte 26,3" },
    { f: "Was fragte Paulus ihn?", a: ["Glaubst du den Propheten?","Kennst du den Kaiser?","Willst du mein Zelt?","Hast du Angst?"], ref: "Apostelgeschichte 26,27" },
    { f: "Was antwortete er?", a: ["Es fehlt nicht viel, und du überredest mich, ein Christ zu werden","Ich bin schon getauft","Ich höre nicht mehr zu","Bringt ihn weg"], ref: "Apostelgeschichte 26,28" },
    { f: "Was sagte er am Ende zu Festus?", a: ["Dieser Mensch könnte freigelassen werden, wenn er sich nicht auf den Kaiser berufen hätte","Er muss sterben","Er soll mein Diener werden","Er soll hierbleiben"], ref: "Apostelgeschichte 26,32" }
  ],
  julius: [
    { f: "Was war Julius?", a: ["Ein Hauptmann","Ein Steuermann","Ein Statthalter","Ein Arzt"], ref: "Apostelgeschichte 27,1" },
    { f: "Wen sollte er nach Italien bringen?", a: ["Paulus und andere Gefangene","Getreide","Den Kaiser","Agrippa"], ref: "Apostelgeschichte 27,1" },
    { f: "Wie behandelte er Paulus in Zidon?", a: ["Freundlich, er durfte zu seinen Freunden","Hart, er legte ihn in Ketten","Er ließ ihn hungern","Er sprach nicht mit ihm"], ref: "Apostelgeschichte 27,3" },
    { f: "Wem glaubte er mehr als Paulus?", a: ["Dem Steuermann und dem Schiffsherrn","Den Sternen","Dem Kaiser","Lukas"], ref: "Apostelgeschichte 27,11" },
    { f: "Was hieben seine Soldaten ab, damit niemand floh?", a: ["Die Taue des Beibootes","Den Mast","Die Ruder","Den Anker am Bug"], ref: "Apostelgeschichte 27,30-32" },
    { f: "Warum hinderte er die Soldaten, die Gefangenen zu töten?", a: ["Er wollte Paulus retten","Er hatte Angst vor Gewitter","Es war Sabbat","Er brauchte Ruderer"], ref: "Apostelgeschichte 27,42-43" }
  ],
  publius: [
    { f: "Auf welcher Insel lebte Publius?", a: ["Auf Malta","Auf Zypern","Auf Kreta","Auf Patmos"], ref: "Apostelgeschichte 28,1.7" },
    { f: "Wie viele Tage beherbergte er Paulus und die anderen?", a: ["Drei Tage","Einen Tag","Vierzig Tage","Sieben Wochen"], ref: "Apostelgeschichte 28,7" },
    { f: "Wer lag bei ihm krank?", a: ["Sein Vater","Seine Frau","Sein Sohn","Sein Koch"], ref: "Apostelgeschichte 28,8" },
    { f: "Was hatte der Kranke?", a: ["Fieber und die Ruhr","Aussatz","Eine lahme Hand","Blinde Augen"], ref: "Apostelgeschichte 28,8" },
    { f: "Was tat Paulus?", a: ["Er betete und legte ihm die Hände auf","Er gab ihm Wein","Er rief einen Arzt","Er schrieb einen Brief"], ref: "Apostelgeschichte 28,8" },
    { f: "Was geschah danach mit den anderen Kranken der Insel?", a: ["Sie kamen und wurden geheilt","Sie flohen","Sie wurden nach Rom gebracht","Sie blieben zu Hause"], ref: "Apostelgeschichte 28,9" }
  ],
  timotheus: [
    { f: "Wie hieß die Mutter von Timotheus?", a: ["Eunike","Lois","Lydia","Phöbe"], ref: "2. Timotheus 1,5" },
    { f: "Wie hieß die Großmutter von Timotheus?", a: ["Lois","Eunike","Tabitha","Hanna"], ref: "2. Timotheus 1,5" },
    { f: "In welcher Stadt lernte Paulus Timotheus kennen?", a: ["In Lystra","In Rom","In Athen","In Jerusalem"], ref: "Apostelgeschichte 16,1-2" },
    { f: "Was war der Vater des Timotheus?", a: ["Ein Grieche","Ein Römer","Ein Ägypter","Ein Perser"], ref: "Apostelgeschichte 16,1" },
    { f: "Weswegen sollte niemand Timotheus verachten?", a: ["Wegen seiner Jugend","Wegen seines Berufs","Wegen seiner Herkunft","Wegen seiner Krankheit"], ref: "1. Timotheus 4,12" },
    { f: "Was sollte Timotheus Paulus aus Troas mitbringen?", a: ["Den Mantel und die Bücher","Brot und Wein","Gold und Silber","Ein Zelt und Seile"], ref: "2. Timotheus 4,13" }
  ],
  eunike: [
    { f: "Wessen Mutter war Eunike?", a: ["Die des Timotheus","Die des Titus","Die des Markus","Die des Paulus"], ref: "2. Timotheus 1,5" },
    { f: "Wer war Lois?", a: ["Die Großmutter des Timotheus","Die Schwester des Paulus","Die Tochter des Philippus","Die Frau des Aquila"], ref: "2. Timotheus 1,5" },
    { f: "Wie nennt Paulus ihren Glauben?", a: ["Ungeheuchelt","Schwach","Neu","Verborgen"], ref: "2. Timotheus 1,5" },
    { f: "Was kannte Timotheus von Kindheit an?", a: ["Die heiligen Schriften","Die Gesetze Roms","Das Meer","Die griechischen Götter"], ref: "2. Timotheus 3,15" },
    { f: "Was war sein Vater?", a: ["Ein Grieche","Ein Römer","Ein Ägypter","Ein Levit"], ref: "Apostelgeschichte 16,1" },
    { f: "In welchem Ort traf Paulus den Sohn dieser Frauen?", a: ["In Lystra","In Rom","In Jericho","In Korinth"], ref: "Apostelgeschichte 16,1-2" }
  ],
  titus: [
    { f: "Auf welcher Insel ließ Paulus Titus zurück?", a: ["Auf Kreta","Auf Zypern","Auf Malta","Auf Patmos"], ref: "Titus 1,5" },
    { f: "Wen sollte Titus in jeder Stadt einsetzen?", a: ["Älteste","Könige","Soldaten","Händler"], ref: "Titus 1,5" },
    { f: "Wie nennt Paulus Titus?", a: ["Sein echtes Kind nach dem Glauben","Seinen Vater","Seinen Schwager","Seinen Hauptmann"], ref: "Titus 1,4" },
    { f: "Aus welchem Volk stammte Titus?", a: ["Er war Grieche","Er war Ägypter","Er war Römer","Er war Perser"], ref: "Galater 2,3" },
    { f: "Womit tröstete Titus Paulus, als er zu ihm kam?", a: ["Mit guten Nachrichten aus Korinth","Mit einem Lied","Mit neuen Kleidern","Mit einem Festmahl"], ref: "2. Korinther 7,6-7" },
    { f: "Worin sollte Titus selbst ein Vorbild sein?", a: ["In guten Werken","Im Wettlauf","Im Handel","Im Schwimmen"], ref: "Titus 2,7" }
  ],
  lukas: [
    { f: "Welchen Beruf hatte Lukas?", a: ["Arzt","Fischer","Zöllner","Zeltmacher"], ref: "Kolosser 4,14" },
    { f: "Wem widmete Lukas sein Evangelium?", a: ["Theophilus","Timotheus","Philemon","Titus"], ref: "Lukas 1,3" },
    { f: "Welches zweite Buch richtete Lukas an denselben Empfänger?", a: ["Die Apostelgeschichte","Den Römerbrief","Die Offenbarung","Den Jakobusbrief"], ref: "Apostelgeschichte 1,1" },
    { f: "Wie war Lukas nach eigenen Worten vorgegangen, bevor er schrieb?", a: ["Er war allem von Anfang an genau nachgegangen","Er hatte alles geträumt","Er hatte nur Petrus gefragt","Er hatte alles in Rom gekauft"], ref: "Lukas 1,3" },
    { f: "Was schrieb Paulus über Lukas, als er im Gefängnis war?", a: ["Nur Lukas ist bei mir","Lukas ist nach Rom gegangen","Lukas hat mich verlassen","Lukas ist krank"], ref: "2. Timotheus 4,11" },
    { f: "Wie nennt Paulus Lukas im Brief an Philemon?", a: ["Mitarbeiter","Bruder des Herrn","Hoherpriester","Hauptmann"], ref: "Philemon 1,24" }
  ],
  markus: [
    { f: "Wie hieß Markus mit seinem anderen Namen?", a: ["Johannes","Simon","Levi","Joseph"], ref: "Apostelgeschichte 12,12" },
    { f: "Wie hieß die Mutter von Markus?", a: ["Maria","Eunike","Elisabeth","Martha"], ref: "Apostelgeschichte 12,12" },
    { f: "Wer kam nach der Befreiung aus dem Gefängnis zum Haus der Mutter von Markus?", a: ["Petrus","Paulus","Silas","Stephanus"], ref: "Apostelgeschichte 12,11-13" },
    { f: "Was tat Johannes Markus in Pamphylien?", a: ["Er trennte sich von Paulus und kehrte zurück","Er baute eine Gemeinde","Er wurde gefangen genommen","Er schrieb einen Brief"], ref: "Apostelgeschichte 13,13" },
    { f: "Mit wem segelte Markus später nach Zypern?", a: ["Mit Barnabas","Mit Paulus","Mit Petrus","Mit Lukas"], ref: "Apostelgeschichte 15,39" },
    { f: "Wie nennt Petrus Markus in seinem Brief?", a: ["Mein Sohn","Mein Vater","Mein Lehrer","Mein Knecht"], ref: "1. Petrus 5,13" }
  ],
  phoebe: [
    { f: "In welchem Ort diente Phöbe der Gemeinde?", a: ["In Kenchreä","In Bethanien","In Joppe","In Smyrna"], ref: "Römer 16,1" },
    { f: "Wie nennt Paulus Phöbe?", a: ["Unsere Schwester","Unsere Mutter","Unsere Königin","Unsere Magd"], ref: "Römer 16,1" },
    { f: "An welche Gemeinde schrieb Paulus die Empfehlung für Phöbe?", a: ["An die in Rom","An die in Korinth","An die in Ephesus","An die in Philippi"], ref: "Römer 1,7; Römer 16,1" },
    { f: "Wie sollte die Gemeinde Phöbe aufnehmen?", a: ["Wie es Heiligen geziemt","Wie eine Fremde","Wie eine Königin","Wie eine Schülerin"], ref: "Römer 16,2" },
    { f: "Was war Phöbe für viele gewesen, auch für Paulus?", a: ["Ein Beistand","Eine Lehrmeisterin im Handel","Eine Sängerin","Eine Richterin"], ref: "Römer 16,2" },
    { f: "Was sollte die Gemeinde für Phöbe tun?", a: ["Ihr in allem beistehen, was sie braucht","Ihr ein Schiff bauen","Ihr einen Mann suchen","Sie nach Hause schicken"], ref: "Römer 16,2" }
  ],
  epaphroditus: [
    { f: "Welche Gemeinde schickte Epaphroditus zu Paulus?", a: ["Philippi","Rom","Korinth","Ephesus"], ref: "Philipper 1,1 und 2,25" },
    { f: "Was brachte er Paulus?", a: ["Die Gaben der Gemeinde","Eine Kette","Ein Schiff","Eine Karte"], ref: "Philipper 4,18" },
    { f: "Was war mit ihm geschehen?", a: ["Er war todkrank gewesen","Er war ins Meer gefallen","Er war verhaftet worden","Er hatte sich verlaufen"], ref: "Philipper 2,27" },
    { f: "Worüber war er bekümmert?", a: ["Dass die Gemeinde von seiner Krankheit gehört hatte","Dass er kein Geld hatte","Dass es regnete","Dass Paulus schwieg"], ref: "Philipper 2,26" },
    { f: "Wie nennt Paulus ihn?", a: ["Bruder, Mitarbeiter und Mitstreiter","Vater und König","Hauptmann und Held","Lehrer und Dichter"], ref: "Philipper 2,25" },
    { f: "Wie sollte die Gemeinde ihn aufnehmen?", a: ["Im Herrn mit aller Freude","Mit Strenge","Ohne ein Wort","Nur für einen Tag"], ref: "Philipper 2,29" }
  ],
  epaphras: [
    { f: "Aus welcher Gemeinde kam Epaphras?", a: ["Aus Kolossä","Aus Rom","Aus Korinth","Aus Athen"], ref: "Kolosser 4,12" },
    { f: "Was tat er allezeit für die Gemeinde?", a: ["Er kämpfte im Gebet für sie","Er sammelte Geld","Er baute ein Haus","Er schrieb Lieder"], ref: "Kolosser 4,12" },
    { f: "Wie nennt Paulus ihn?", a: ["Unseren geliebten Mitknecht","Meinen Bruder nach dem Fleisch","Den Hauptmann","Den Arzt"], ref: "Kolosser 1,7" },
    { f: "Wovon berichtete er Paulus?", a: ["Von der Liebe der Kolosser im Geist","Von einem Krieg","Von einem Sturm","Von einer Hungersnot"], ref: "Kolosser 1,8" },
    { f: "Um welche weiteren Städte mühte er sich?", a: ["Laodizea und Hierapolis","Rom und Athen","Jericho und Bethel","Tyrus und Zidon"], ref: "Kolosser 4,13" },
    { f: "Wie bezeichnet ihn der Brief an Philemon?", a: ["Als Mitgefangenen in Christus Jesus","Als König","Als Sklaven des Philemon","Als Zöllner"], ref: "Philemon 1,23" }
  ],
  tychikus: [
    { f: "Wohin brachte Tychikus Nachrichten von Paulus?", a: ["Nach Ephesus und Kolossä","Nach Ägypten und Babel","Nach Athen und Malta","Nach Jericho und Joppe"], ref: "Epheser 6,21 und Kolosser 4,7" },
    { f: "Wie nennt Paulus ihn?", a: ["Geliebter Bruder und treuer Diener","Starker Held","Weiser König","Großer Prophet"], ref: "Epheser 6,21" },
    { f: "Was sollte er in den Herzen bewirken?", a: ["Trost","Furcht","Traurigkeit","Zorn"], ref: "Epheser 6,22" },
    { f: "Wer reiste mit ihm nach Kolossä?", a: ["Onesimus","Petrus","Markus","Silas"], ref: "Kolosser 4,7-9" },
    { f: "Aus welcher Provinz stammte er?", a: ["Aus Asia","Aus Ägypten","Aus Spanien","Aus Judäa"], ref: "Apostelgeschichte 20,4" },
    { f: "Was schreibt Paulus im 2. Timotheusbrief über ihn?", a: ["Tychikus habe ich nach Ephesus gesandt","Tychikus ist krank","Tychikus hat mich verlassen","Tychikus ist gestorben"], ref: "2. Timotheus 4,12" }
  ],
  aristarchus: [
    { f: "Woher kam Aristarchus?", a: ["Aus Thessalonich in Mazedonien","Aus Rom in Italien","Aus Jerusalem","Aus Ägypten"], ref: "Apostelgeschichte 27,2" },
    { f: "Wohin zerrte ihn die Menge in Ephesus?", a: ["Ins Theater","In den Hafen","Ins Gefängnis","In den Tempel"], ref: "Apostelgeschichte 19,29" },
    { f: "Wer wurde mit ihm ergriffen?", a: ["Gajus","Titus","Silas","Petrus"], ref: "Apostelgeschichte 19,29" },
    { f: "Wohin fuhr er mit Paulus im Schiff?", a: ["Richtung Italien","Richtung Spanien","Richtung Ägypten","Richtung Zypern allein"], ref: "Apostelgeschichte 27,1-2" },
    { f: "Wie nennt Paulus ihn im Kolosserbrief?", a: ["Meinen Mitgefangenen","Meinen Vater","Meinen Schüler","Meinen Arzt"], ref: "Kolosser 4,10" },
    { f: "Wie nennt Paulus ihn im Brief an Philemon?", a: ["Einen Mitarbeiter","Einen Fremden","Einen Soldaten","Einen Sklaven"], ref: "Philemon 1,24" }
  ],
  philemon: [
    { f: "Wer schrieb den Brief an Philemon?", a: ["Paulus","Petrus","Jakobus","Lukas"], ref: "Philemon 1,1" },
    { f: "Wo befand sich Paulus, als er an Philemon schrieb?", a: ["In Gefangenschaft","Auf einem Schiff","Im Tempel","Auf einem Berg"], ref: "Philemon 1,1" },
    { f: "Wie nennt Paulus Philemon?", a: ["Unseren geliebten Mitarbeiter","Den König von Kolossä","Den Hauptmann","Den Statthalter"], ref: "Philemon 1,1" },
    { f: "Wen sollte Philemon wieder aufnehmen?", a: ["Onesimus","Markus","Demas","Timotheus"], ref: "Philemon 1,10-17" },
    { f: "Was sollte Philemon mit der Schuld seines Sklaven tun?", a: ["Sie Paulus anrechnen","Sie verdoppeln","Sie dem Kaiser melden","Sie von der Gemeinde fordern"], ref: "Philemon 1,18" },
    { f: "Was sollte Philemon für Paulus bereithalten?", a: ["Eine Herberge","Ein Schiff","Ein Pferd","Einen Mantel"], ref: "Philemon 1,22" }
  ],
  onesimus: [
    { f: "Wessen Sklave war Onesimus?", a: ["Philemons","Lydias","Kornelius'","Jairus'"], ref: "Philemon 1,1; Philemon 1,10-16" },
    { f: "Wie nennt Paulus Onesimus?", a: ["Mein Kind","Mein Vater","Mein Lehrer","Mein Hauptmann"], ref: "Philemon 1,10" },
    { f: "Was war Onesimus früher für seinen Herrn?", a: ["Unnütz","Der beste Knecht","Der Verwalter","Sein Bruder"], ref: "Philemon 1,11" },
    { f: "Wohin schickte Paulus Onesimus?", a: ["Zurück zu seinem Herrn","Nach Rom","Zum Kaiser","Nach Ägypten"], ref: "Philemon 1,12" },
    { f: "Mit wem wurde Onesimus nach Kolossä geschickt?", a: ["Mit Tychikus","Mit Barnabas","Mit Silas","Mit Petrus"], ref: "Kolosser 4,7-9" },
    { f: "Wie sollte Onesimus aufgenommen werden?", a: ["Als geliebter Bruder","Als Gefangener","Als Gast für eine Nacht","Als Fremder"], ref: "Philemon 1,16" }
  ],
  onesiphorus: [
    { f: "Wofür schämte er sich nicht?", a: ["Für die Ketten des Paulus","Für seine Armut","Für seine Sprache","Für seine Reise"], ref: "2. Timotheus 1,16" },
    { f: "In welcher Stadt suchte er Paulus?", a: ["In Rom","In Athen","In Jerusalem","In Philippi"], ref: "2. Timotheus 1,17" },
    { f: "Was hatte er oft getan?", a: ["Paulus erquickt","Paulus getadelt","Paulus gerudert","Paulus bewacht"], ref: "2. Timotheus 1,16" },
    { f: "Wie suchte er nach ihm?", a: ["Umso eifriger, bis er ihn fand","Nur einen Tag","Mit Soldaten","Durch einen Brief"], ref: "2. Timotheus 1,17" },
    { f: "In welcher Stadt hatte er schon viele Dienste geleistet?", a: ["In Ephesus","In Korinth","In Damaskus","In Joppe"], ref: "2. Timotheus 1,18" },
    { f: "Was wünschte Paulus seinem Haus?", a: ["Barmherzigkeit","Reichtum","Ein langes Leben","Einen Sohn"], ref: "2. Timotheus 1,16" }
  ],
  demas: [
    { f: "Was tat Demas mit Paulus?", a: ["Er verließ ihn","Er befreite ihn","Er taufte ihn","Er verklagte ihn"], ref: "2. Timotheus 4,10" },
    { f: "Was hatte er lieb gewonnen?", a: ["Die jetzige Weltzeit","Das Meer","Die Musik","Seine Bücher"], ref: "2. Timotheus 4,10" },
    { f: "Wohin zog er?", a: ["Nach Thessalonich","Nach Rom","Nach Jerusalem","Nach Galatien"], ref: "2. Timotheus 4,10" },
    { f: "Mit wem zusammen grüßte er die Kolosser?", a: ["Mit Lukas, dem Arzt","Mit Petrus","Mit Barnabas","Mit Apollos"], ref: "Kolosser 4,14" },
    { f: "Wie nennt Paulus ihn im Brief an Philemon?", a: ["Einen Mitarbeiter","Einen Feind","Einen Bruder des Philemon","Einen Hauptmann"], ref: "Philemon 1,24" },
    { f: "Wer war später allein noch bei Paulus?", a: ["Lukas","Titus","Markus","Demas"], ref: "2. Timotheus 4,11" }
  ],
  gajus: [
    { f: "Wer schrieb Gajus einen Brief?", a: ["Der Älteste, der ihn in Wahrheit liebt","Der Kaiser","Pilatus","Barnabas"], ref: "3. Johannes 1,1" },
    { f: "Was wünschte ihm der Schreiber?", a: ["Dass es ihm wohl geht und er gesund ist","Dass er reich wird","Dass er nach Rom zieht","Dass er König wird"], ref: "3. Johannes 1,2" },
    { f: "Worüber freute sich der Schreiber sehr?", a: ["Dass Gajus in der Wahrheit wandelt","Dass Gajus ein Haus baute","Dass Gajus heiratete","Dass Gajus Gold fand"], ref: "3. Johannes 1,3" },
    { f: "Wem half Gajus treu?", a: ["Den Brüdern, auch den fremden","Nur seiner Familie","Den Soldaten","Den Zöllnern"], ref: "3. Johannes 1,5" },
    { f: "Wer wollte in der Gemeinde der Erste sein?", a: ["Diotrephes","Demetrius","Gajus","Timotheus"], ref: "3. Johannes 1,9" },
    { f: "Was sollte Gajus nachahmen?", a: ["Das Gute, nicht das Böse","Die Reichen","Die Philosophen","Die Kaiser"], ref: "3. Johannes 1,11" }
  ]
};
