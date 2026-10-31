/* =======================================================================
   MUSIK-DATEN für ahmadziar.de
   -----------------------------------------------------------------------
   Das ist die einzige Datei, in der du deine Musik pflegst.
   Die Seite baut den Bereich „Musik“ automatisch aus dieser Datei auf.
   Am Aussehen der Seite musst du dafür nichts ändern.

   AUFBAU
   - Die Alben stehen in der Reihenfolge, in der sie auf der Seite
     erscheinen: oben das neueste (ER), dann WIR, dann DU.
   - Pro Album:  titel, cover, streaming, tracks
   - Pro Track:  nr, titel, youtube, lyrics  (bei Bonustracks zusätzlich
                 bonus: true)

   WAS PASSIERT AUTOMATISCH?
   - streaming leer ("")  -> Button „Überall streamen“ wird ausgeblendet.
   - youtube leer ("")    -> Button „Auf YouTube anhören“ wird ausgeblendet.
   - lyrics leer (``)     -> Button „Lyrics“ wird ausgeblendet.
   - Cover-Bild fehlt     -> Es erscheint eine farbige Kachel mit dem
                             Albumtitel.
   Alle Links öffnen sich in einem neuen Tab. Auf der Seite wird nichts
   von YouTube oder anderen Diensten eingebettet.

   YOUTUBE-LINK MIT ZEITSTEMPEL
   - Form: https://www.youtube.com/watch?v=XXXX&t=123s
     „t“ ist die Startzeit in Sekunden ab Videobeginn
     (Beispiel: Song beginnt bei 2:03 -> 2 x 60 + 3 = 123 -> &t=123s).
   - Am einfachsten: Album-Video am Computer an der Stelle anhalten, wo der
     Song beginnt, mit der rechten Maustaste ins Video klicken und
     „Video-URL zur aktuellen Zeit kopieren“ wählen. Auch ein Link der Form
     https://youtu.be/XXXX?t=123 funktioniert.

   SO BLEIBT DIE DATEI HEIL
   1. Normale Texte und Links stehen in "geraden Anführungszeichen".
   2. Lyrics stehen zwischen zwei Backticks: `  ...  `
      (Backtick = das Zeichen ` , auf der Mac-Tastatur mit
      Umschalt + der Taste rechts neben dem ß, danach Leertaste).
      Zeilenumbrüche und Leerzeilen zwischen Strophen bleiben erhalten.
   3. Innerhalb der Lyrics bitte keinen Backtick ` und nicht die
      Zeichenfolge ${ verwenden.
   4. Nach jedem } eines Tracks steht ein Komma, wie in den Beispielen.
   5. Datei im UTF-8-Format speichern (Standard bei den meisten Editoren),
      damit Umlaute richtig angezeigt werden.
   6. Danach die Seite neu laden. Steht dort „Die Musik konnte gerade
      nicht geladen werden“, fehlt meistens ein Komma oder ein
      Anführungszeichen.

   BEISPIEL für einen ausgefüllten Track:

        {
          nr: 1,
          titel: "Seele",
          youtube: "https://www.youtube.com/watch?v=XXXX&t=0s",
          lyrics: `
   Erste Zeile der ersten Strophe
   Zweite Zeile der ersten Strophe

   Erste Zeile des Refrains
   `
        },
   ======================================================================= */

window.MUSIK = {

  alben: [
    /* ALBUM ER */
    {
      titel: "ER",
      cover: "bilder/cover-er.jpg",
      streaming: "https://distrokid.com/hyperfollow/ahmadziarsamimi/er",
      tracks: [
        {
          nr: 1,
          titel: "Seele",
          youtube: "https://www.youtube.com/watch?v=D_Uy0ITvm6M&t=0s",
          lyrics: `
Es kommt der Tag, wo Gottes Zorn erstarkt
In einer Dimension so groß wie nie zuvor und danach
Die gesamte Menschheit vor Angst erstarrt und von Schuld geplagt
Sucht nach dem Fürsprecher, der für uns bittet sanft und stark

Und wir alle gehen
Du und Du und Du und ich
Bis wir unseren Vater Adam sehen
Und ihn bitten für uns zu flehen
Doch er spricht
Nafsi, Nafsi, o meine Seele
Geht zu Noha, damit er für euch flehe

Und wir alle gehen
Du und Du und Du und ich
Bis wir den ersten Gesandten Noha sehen
Und ihn bitten für uns zu flehen
Doch er spricht
Nafsi, Nafsi, o meine Seele
Geht zu Abraham, damit er für euch flehe

Und wir alle gehen
Du und Du und Du und ich
Bis wir den Freund Gottes Abraham sehen
Und ihn bitten für uns zu flehen
Doch er spricht
Nafsi, Nafsi, o meine Seele
Geht zu Moses, damit er für euch flehe

Und wir alle gehen
Du und Du und Du und ich
Bis wir Gottes Gesprächspartner Moses sehen
Und ihn bitten für uns zu flehen
Doch er spricht
Nafsi, Nafsi, o meine Seele
Geht zu Jesus, damit er für euch flehe

Und wir alle gehen
Du und Du und Du und ich
Bis wir das Wort Gottes Jesus sehen
Und ihn bitten für uns zu flehen
Doch er spricht
Nafsi, Nafsi, o meine Seele
Geht zu Muhammad, damit er für euch flehe

Und wir alle gehen
Du und Du und Du und ich
Bis wir das Siegel der Propheten Muhammad sehen
Und ihn bitten für uns zu flehen
Und nur er spricht

Ana Laha: das ist mir bestimmt
Und wirft sich unter Deinen Thron nieder wo er mit der Fürsprache für die gesamte Schöpfung beginnt.
`
        },
        {
          nr: 2,
          titel: "Barmherzig",
          youtube: "https://www.youtube.com/watch?v=D_Uy0ITvm6M&t=241s",
          lyrics: `
Oooooooh Muhammad
Oooooooh gesandte Barmherzigkeit
Oooooooh Muhammad
Reine Liebe Reine Barmherzigkeit

Ich will ihn nicht belasten an dem Tage
Wo er für mich einsteht und ich ihn mit meinen Sünden belade
Er verteidigt mich warum mach ich es ihm nur so schwer
Bitte Gott reinige mein Herz durch DEINE Barmherzigkeit von Sünden leer!
Damit dein Liebling sich an dem Tage freut wenn er mich sieht
Und nicht erschlagen durch meine Sünden für mich bittend vor dir kniet

Oooooooh Muhammad
Oooooooh gesandte Barmherzigkeit
Oooooooh Muhammad
Reine Liebe Reine Barmherzigkeit
`
        },
        {
          nr: 3,
          titel: "Lächeln",
          youtube: "https://www.youtube.com/watch?v=D_Uy0ITvm6M&t=355s",
          lyrics: `
Ich höre in den News was sie über dich behaupten
Über Terror Über Gewalt Über Köpfe zu enthaupten
Ich sehe wie gerade Frauen sich nie und nimmer trauen
Den Islam ihnen so versauen dass sie zügig abhauen
Andere gehen studieren Wo sie ihnen eingravieren
Gott im Herz zu platzieren Würde die Bildung torpedieren
Und sie denken fromme Menschen Würden sie nur eingrenzen
Mit verbitterter Miene Nur den Zeigefinger schwenken

Doch denke ich an dich
Denke ich an dein lächelndes Gesicht

Und wie es wäre würden sie dich kennen
Sie würden wie kleine Kinder zu dir rennen
Du würdest sie alle umarmen
Gleich was sie über dich sagten oder dachten
Sie würden sich erleichtert in deine Arme fallen lassen
Und du würdest wie ein Vater auf sie achten

Wüssten Sie was ich über dich kenne
Sie würden alles fallen lassen zu dir rennen
Denn jede Seele sehnt sich vom Anbeginn der Zeit
Nach dieser von Gott gesandten Barmherzigkeit

Ich kenne die Berichte Kam ein Kind dir zu Gesichte
Hast du dich hingekniet Augenlicht auf Augenlichte
Zogst deine Hand erst weg wenn das Kind los ließ
So liebevoll nicht mies so viele Geschichten los lies!

Und ich weiß mit welch sanfter Stimme du mit den Frauen sprachst
Wie oft mir mit meiner groben Art dies feine edle Gefäß zerbrach

Würden sie dich kennen
Sie würden wie kleine Kinder zu dir rennen
Du würdest sie alle umarmen
Gleich was sie über dich sagten oder dachten
Sie würden sich erleichtert in deine Arme fallen lassen
Und du würdest wie ein Vater auf sie achten

اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ النَّبِيِّ، وَأَزْوَاجِهِ أُمَّهَاتِ الْمُؤْمِنِينَ، وَذُرِّيَّتِهِ، وَأَهْلِ بَيْتِهِ، كَمَا صَلَّيْتَ عَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ

اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ النَّبِيِّ، وَأَزْوَاجِهِ أُمَّهَاتِ الْمُؤْمِنِينَ، وَذُرِّيَّتِهِ، وَأَهْلِ بَيْتِهِ، كَمَا صَلَّيْتَ عَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ
`
        },
        {
          nr: 4,
          titel: "Stark",
          youtube: "https://www.youtube.com/watch?v=D_Uy0ITvm6M&t=498s",
          lyrics: `
Ich habe in meinem Umfeld starke Frauen und Männer
Wissende und Kenner
Zum höchsten Gipfel Renner
Sie reden nicht nur gescheit, nein sie handeln entsprechend
Mauern einbrechend
Nicht nur Leeres versprechend

Sie sind so stark und erscheinen mir autark
Doch wenn Sie von ihm sprechen bleiben Tränen nicht erspart

Menschen, die ich liebe, lieben dich
Fromme, die ich verehre, verehren dich
Vorbilder, die ich bewundere, bewundern dich
Mutige, nach dehnen ich mich sehne, sehnen sich nach dir
Oooooooohh Muhammad
Gottes Segen und Frieden seien auf dir
`
        },
        {
          nr: 5,
          titel: "Verbunden",
          youtube: "https://www.youtube.com/watch?v=D_Uy0ITvm6M&t=582s",
          lyrics: `
Sicheren Schrittes hast du neue Wege aufgenommen.
Sicher bist du nicht mit dem Status quo der Mächtigen geschwommen.
Du hast uns alle getragen.
Uns unseren Schöpfer vorgestellt.
Beantwortest all unsere Fragen.
Sinn und Sein in dieser Welt.

Die Welt war dunkel doch dann kamst du zu uns gesandt.
Nahmst uns an die Hand.
Der Eine, der alle Menschen verband.
In alter Tradition, von dem einen Gott gesandt.
Eine Menschheit - gemeinsam - Hand in Hand!

Egal welcher Stamm und welcher Rang und welch Geschlecht.
Du vereinst uns in Liebe so rein und einfach echt.
Egal welcher Stamm und welcher Rang und welch Geschlecht.
Deine Liebe kommt von Gott und nur diese Liebe ist einzig und echt!

Sohn von Abdallah.
Sohn von Abu al-Muttalib.
Sohn von Haschim.
Sohn von Abu Manaf ibn Qusaiy.
Sohn von Qusaiy ibn Kilab.

Bruder von Adam.
Bruder von Idris.
Bruder von Noha.
Bruder von Hud.
Bruder von Salih.
Bruder von Abraham.
Bruder von Lut.
Bruder von Ismael.
Bruder von Isaak.
Bruder von Jakob.
Bruder von Josef.
Bruder von Hiob.
Bruder von Schu'ayb.
Bruder von Moses.
Bruder von Aaron.
Bruder von David.
Bruder von Salomon.
Bruder von Ilyas.
Bruder von al-Yasa.
Bruder von Zacharia.
Bruder von Yahya - Johannes dem Täufer.
Bruder von Jesus - der dein Kommen Bezeuger.
Gottes Segen und Frieden sei auf euch allen!
`
        },
        {
          nr: 6,
          titel: "Grüße",
          youtube: "https://www.youtube.com/watch?v=D_Uy0ITvm6M&t=819s",
          lyrics: `
Was hast du nicht alles aus Liebe erlebt auf deinen Reisen.
So hörte man Steine in deinen Händen sehnsüchtig Gott preisen.
Selbst Bäume verspürten diese Liebe und den Drang dich zu grüßen.
Berge erbebten.
Berührtest du sie mit deinen Füßen.

Ja die gesamte Schöpfung sehnt sich nach Gottes Barmherzigkeit.
Und nichts anderes bist du.
Von IHM gesandt.
Für alle Geschöpfe.
Für jede Zeit.

يا نبي سلام عليك
يا رسول سلام عليك
يا حبيب سلام عليك
صلوات الله عليك

Doch nicht nur die Geschöpfe der Erde.
Auch die Engel grüßen dich.
Und selbst der Erhabene erwähnt:
Ja sogar ER persönlich grüßt auch dich.
Und dann befiehlt ER in Seiner Gnade uns allen.
Dich auch zu grüßen und für dich zu beten.
Damit wir möglichst alle Schulter an Schulter mit dir ins Paradies eintreten.

يا نبي سلام عليك
يا رسول سلام عليك
يا حبيب سلام عليك
صلوات الله عليك
`
        },
        {
          nr: 7,
          titel: "Verschieden",
          youtube: "https://www.youtube.com/watch?v=D_Uy0ITvm6M&t=914s",
          lyrics: `
So viele verschiedene Ansichten
Wie sie gegenseitig übereinander richten
Ihr Leben verschieden ausrichten
Im Alltag kaum von Gemeinsamkeiten berichten
Äußerlich sich unterscheiden
Der eine Tapfer der andere bescheiden
Kulturell so verschieden
Bei Meinungsdebatten unentschieden
Die einen asketisch
Die anderen politisch
Die einen alle liebend
Wieder andere kritisch
Die einen philosophisch
Manche erfolgreich
Manche bettelarm
Manche stinkreich
Doch selbst heut nach etlichen Jahrhunderten
Schafft er
Worüber sich schon damals alle wunderten
Er vereint Herzen einzigartig in der Geschichte
Wie sie alle vereint von ihm strahlend berichten
Mit einer Stimme Gott bitten ihn zu segnen

Diese Liebe: O Muhammad (Gottes Segen und Frieden auf dir)
Auf dass wir dir freudig begegnen!

طَلَعَ الْبَدْرُ عَلَيْنَا مِنْ ثَنِيَّاتِ الْوَدَاعِ
وَجَبَ الشُّكْرُ عَلَيْنَا مَا دَعَىٰ لِلّٰهِ دَاعِ

أَيُّهَا الْمَبْعُوثُ فِينَا جِئْتَ بِالْأَمْرِ الْمُطَاعِ
جِئْتَ شَرَّفْتَ الْمَدِينَةْ مَرْحَبًا يَا خَيْرَ دَاعِ

طَلَعَ الْبَدْرُ عَلَيْنَا مِنْ ثَنِيَّاتِ الْوَدَاعِ
وَجَبَ الشُّكْرُ عَلَيْنَا مَا دَعَىٰ لِلّٰهِ دَاعِ

أَيُّهَا الْمَبْعُوثُ فِينَا جِئْتَ بِالْأَمْرِ الْمُطَاعِ
جِئْتَ شَرَّفْتَ الْمَدِينَةْ مَرْحَبًا يَا خَيْرَ دَاعِ
`
        },
        {
          nr: 8,
          titel: "Gemeinde",
          youtube: "https://www.youtube.com/watch?v=D_Uy0ITvm6M&t=1031s",
          lyrics: `
Manchmal habe ich das Gefühl, das keiner an mich denkt
Geschweige denn mir irgendwie Aufmerksamkeit schenkt
Ich fühl mich unverstanden, allein mit meinen Gedanken
Diese Unsicherheit bringt mich viel zu oft ins schwanken

Umso erstaunlicher ist es dann
Dass du schon von Beginn an
An mich denkst und dich um mich sorgst
Und mich mit deinen Bittgebeten versorgst

Meine Ummah (Gemeinde), meine Ummah
Wirst du suchend und beschützend rufen
So viel Segen, Teil Deiner Gemeinde zu sein
Das selbst Propheten wünschten, sie wären Teil
Deiner Ummah, Deiner Ummah

Deine Sorge und dein Mitgefühl für uns alle ist
Ein Beweis dass Gottes Barmherzigkeit wahrhaftig ist
Wir fühlen uns nicht mehr allein, sind wie ein Körper sagst du
Erst wenn es uns allen gut geht, legst du dich zur Ruh

Es ist erstaunlich, dass du erst dann
Im Paradies dich ausruhst wenn jedermann
Dem Gott bestimmt hat durch dein Bittgebet
Errettet zu werden, ins Paradies eingeht

Meine Ummah (Gemeinde), meine Ummah
Wirst du suchend und beschützend rufen
So viel Segen, Teil Deiner Gemeinde zu sein
Das selbst Propheten wünschten, sie wären Teil
Deiner Ummah, Deiner Ummah.
`
        },
        {
          nr: 9,
          titel: "Schulter",
          youtube: "https://www.youtube.com/watch?v=D_Uy0ITvm6M&t=1237s",
          lyrics: `
Schulter an Schulter
Mit dir
Ins Paradies eintreten
Das du uns dies überhaupt anbietest ist Grund genug
Für dich zu beten
Aus deinen Händen
Zu trinken
Aus deiner paradiesischen Quelle
Zeig mir eine bedeutende historische Persönlichkeit
Die derart mir zu Diensten ist an Ort und Stelle
Schulter an Schulter
Dir nah zu sein
Mit deiner gesamten Familie mich einzureihen

Und dann sitzen wir
Nebeneinander
Fangen an den Namen Gottes zu loben
Und versinken im Betrachten der Schönheit des Antlitz Gottes hoch oben

Und wir loben und dann loben wir und loben und betrachten hoch oben diese Schönheit, die wir loben und wir sitzen gemeinsam nebeneinander und betrachten hoch hoben diese Schönheit die wir loben und loben und loben
`
        },
        {
          nr: 10,
          titel: "Hafen",
          youtube: "https://www.youtube.com/watch?v=D_Uy0ITvm6M&t=1380s",
          lyrics: `
Du warst der Hafen, in dessen Schoß er Trost suchend sich versteckte
Spendetest ihm Kraft während du ihn liebevoll bedecktest
Während alle an ihm zweifelten, warst du der erste Mensch, der an ihn glaubte
Du warst seine Quelle an Kraft und Hoffnung, während seine Aufgabe ihm sonst alles raubte

Ja Umuna Khadija
Tag und Nacht für den Propheten da
Während alle von ihm forderten und baten
Hast du ihm Trost gespendet und stets beraten
Ja Umuna Khadija

Du warst eine starke Geschäftsfrau und zeitgleich zuhause liebevoll
Neben deinen eigenen Kindern war dein Haus mit Waisenkindern voll
Du warst vermögend, eine hochangesehene Persönlichkeit der Gesellschaft
Und starbst an Hunger, ausgestoßen, im Dienste der prophetischen Botschaft

Ja Umuna Khadija

Und nun seid ihr in Al Firdaous wieder vereint
Und der Prophet, ein Mensch, der auch aus Barmherzigkeit und Sehnsucht weint
Der als Barmherzigkeit für uns alle gesandt
Hält nun endlich wieder seine von Gott persönliche gesandte Barmherzigkeit Hand in Hand

Ja Umuna Khadija
`
        },
        {
          nr: 11,
          titel: "Mond",
          youtube: "https://www.youtube.com/watch?v=D_Uy0ITvm6M&t=1468s",
          lyrics: `
Ich kann den Moment nicht vergessen
Meine Gedanken sind davon besessen
Es war mein schönster Tag
Hat er mich auch in zwei Teile gerissen.

Doch ich war dir nah.
Zwischen deiner Schulter.
Habe dich berührt.
Ich war dir nah.
Für die Menschen ein Wunder.
Doch ich zutiefst berührt.

قَمَرٌ قَمَرٌ قَمَرٌ سِيدْنَا النَّبِي قَمَرٌ
وَجَمِيلْ وَجَمِيلْ وَجَمِيلْ سِيدْنَا النَّبِي وَجَمِيلْ

Ich bin erschaffen als Licht in der Nacht
Eine Manifestation Gottes Macht
Seiner Barmherzigkeit so nah an diesem Tag.
Wie ich es nie wieder vollbrachte.

Denn ich war dir nah.
Zwischen deiner Schulter.
Habe deine Schönheit gesehen.
Ich war dir nah.
Für die Menschen nachts hell und klar.
Doch dein Licht überstrahlt mein Ansehen.

قَمَرٌ قَمَرٌ قَمَرٌ سِيدْنَا النَّبِي قَمَرٌ
وَجَمِيلْ وَجَمِيلْ وَجَمِيلْ سِيدْنَا النَّبِي وَجَمِيلْ
`
        },
        {
          nr: 12,
          titel: "Fein",
          youtube: "https://www.youtube.com/watch?v=D_Uy0ITvm6M&t=1620s",
          lyrics: `
Oooooh diese Liebe
So umfassend und so fein
Sie beginnt schon vor unserer Geburt
Und hört nicht auf mit unserem Tod
Nein
Oooooh diese Liebe
Bedingungslos hast nichts davon
Denn schon lange steht dein Palast neben Gottes Thron

Dir wurden deine vergangenen und deine zukünftigen Sünden bereits vergeben
Dein Platz im Paradies stand fest warum warst du dann noch fleißig im Leben
Du warst Tag und Nacht im Einsatz nicht um deinen Rang zu erhöhen
Sondern aus reiner Barmherzigkeit und Fürsorge damit auch wir zu den Glücklichen gehören

Oooooh diese Liebe
So umfassend und so fein
Sie beginnt schon vor unserer Geburt
Und hört nicht auf mit unserem Tod
Nein
Oooooh diese Liebe
Bedingungslos hast nichts davon
Denn schon lange steht dein Palast neben Gottes Thron

نور العينين يا حبيبي يا محمد
يا شفيعي يا رسول الله

نور العينين يا حبيبي يا محمد
يا شفيعي يا رسول الله

Du bist so sehr interessiert dass es uns gut ergeht
So leistest du jeden Donnerstag für uns ein besonderes Gebet
Was in unseren Taten an Gutem dafür preist du unseren Herrn
Und du sagst: "Was in ihnen außer diesem ist" dafür soll Er uns Vergebung bescheren

Wie fein ist diese Liebe und dein Respekt?
Du bringst es nicht über deine Lippen auszusprechen was aneckt
So erwähnst du als Gegenteil vom Guten nicht das Wort "Schlecht"
Denn dies würde deinem feinen Umgang mit uns nicht gerecht!

نور العينين يا حبيبي يا محمد
يا شفيعي يا رسول الله

نور العينين يا حبيبي يا محمد
يا شفيعي يا رسول الله
`
        },
        {
          nr: 13,
          titel: "Besuch",
          youtube: "https://www.youtube.com/watch?v=D_Uy0ITvm6M&t=1824s",
          lyrics: `
Stell dir vor es wäre möglich, und der Prophet hat sich zum Besuch angekündigt
Zu mir, der so sündigt
Was für eine große Ehre, die ich mir sicher nicht verwehre
Da ich trotz meiner Unzulänglichkeiten seine Nähe begehre
Also heißt es nun zunächst die Wohnung auf Vordermann zu bringen
Und das mag nun witzig klingen. Nicht dabei zu singen
Denn ich muss ringen mit dem engen Zeitpensum
Das ich zur Verfügung habe, arbeite also fleißig und stumm

Alles muss genauesten sitzen
Gerate dabei ins schwitzen
Muss ins Bad
Stutz mein Bart
Zupf die Nasenhaare, die mich kitzeln
Das beste Parfüm wird aufgetragen
Der schönste Anzug aus alten Tagen
Lade nur die edelsten Personen um mich herum ein
Denn den besten ersten Eindruck fange ich nur so ein

Nun ist es soweit und es klopft an meiner Türe
Noch lauter klopft mein Herz, das ich über deutlich spüre
Es ist so weit, der Moment meines Lebens
Stell dir vor ich mach nicht auf, er klopft vergebens

Jede Nacht wendet sich der Schöpfer des Propheten und sucht nach mir
Er möchte mir geben. Er klopft und fragt nach mir vergebens
Ich wende mich viel zu oft ab, als ob der Prophet klopft und ich mich verstecke
Das letzte Drittel der Nacht, dein Besuch, doch ich verkrieche mich müde unter meiner Decke
`
        },
      ]
    },

    /* ALBUM WIR */
    {
      titel: "WIR",
      cover: "bilder/cover-wir.jpg",
      streaming: "https://distrokid.com/hyperfollow/ahmadziarsamimi/wir",
      tracks: [
        {
          nr: 1,
          titel: "Allein",
          youtube: "https://www.youtube.com/watch?v=RAPocAmFTt8&t=0s",
          lyrics: `
Es gibt keinen Vers, in dem DU mich individuell ansprichst.
Einzig ist das, was nur  DU  bist.
DU sprichst mich als Teil einer Gemeinschaft an.
Weil man DEINE Nähe nur gemeinsam erreichen kann.

Nehmen ohne zu geben ist wie atmen ohne zu leben.
Mich nach DIR zu sehnen, dabei meine Ellbogen aus lehnen.
DICH zu erwähnen aber mich nicht um meinen Nachbarn zu sorgen.
Da kann ich noch so fleißig sein, das Licht bleibt mir so verborgen.

Will ich DIR dienen muss ich DEINER Schöpfung zu Diensten sein.
Mich nur um mich selbst zu kümmern lässt kein Frieden in mein Herz hinein.
Nur DU
Bist einzig und allein

Es gibt keinen Vers, in dem DU mich individuell ansprichst.
Einzig ist das, was nur DU bist.
DU sprichst mich als Teil einer Gemeinschaft an.
Weil man DEINE Nähe nur gemeinsam erreichen kann.

Was ich nicht spende vergeht.
Nur was ich teile besteht.
Sei es Geld, Sei es Wissen, sei es Spiritualität.
DEINE Worte zu rezitieren ohne das Gelesene in meinem Charakter zu etablieren.
Ist wie endlos zu studieren ohne auch auch nur ein Wort zu kapieren.

Will ich DIR dienen muss sich DEINE Schöpfung bei meinem Anblicke erfreuen.
Sollte ich sie be- statt zu entlasten, werde ich das sehr bereuen.
Nur DU
Lässt auf uns gemeinsam DEINE Barmherzigkeit verstreuen.

Es gibt keinen Vers, in dem DU mich individuell ansprichst.
Einzig ist das, was nur DU bist.
DU sprichst mich als Teil einer Gemeinschaft an.
Weil man DEINE Nähe nur gemeinsam erreichen kann.

DU nur DU bist einzig und allein.
DU
Nur DU
`
        },
        {
          nr: 2,
          titel: "Vielfalt",
          youtube: "https://www.youtube.com/watch?v=RAPocAmFTt8&t=206s",
          lyrics: `
Der eine spricht deutsch, der andere spanisch.
Der andere polnisch oder marokkanisch.
Ein anderer englisch oder gar afghanisch.
Oder russisch oder versteht garnichts.

Wie kommt es, dass wir uns gegenseitig ausgrenzen?
Statt uns gemeinsam gegenseitig zu ergänzen?
Wir kommen doch alle von DIR und zu DIR ist unser aller Rückkehr.
Warum machen wir uns das Leben unnötig schwer?

Es gibt verschiedene Völker und Stämme.
So viele, dass ich nicht mal alle kenne.
So von DIR erschaffen, damit wir voneinander lernen.
Und im Idealfall gemeinsam von DIR schwärmen.

Der eine ist gebildet, der Andere Analphabet.
Einer pünktlich da, der Andere immer zu spät.
Einer ist vage, der Andere ganz konkret.
Einer Gutverdiener, während der Andere vorm Jobcenter steht.

Wie kommt es, dass wir uns gegenseitig ausgrenzen?
Statt uns gemeinsam gegenseitig zu ergänzen?
Wir kommen doch alle von DIR und zu DIR ist unser aller Rückkehr.
Warum machen wir uns das Leben unnötig schwer?

Es gibt verschiedene Völker und Stämme.
So viele, dass ich nicht mal alle kenne.
So von DIR erschaffen, damit wir voneinander lernen.
Und im Idealfall gemeinsam von DIR schwärmen.

In der Vielfalt entdeckt man deine wahre Macht.
Nur schwarzweiß entspricht nicht annähernd deiner Pracht.
Das Vogelgezwitscher so verschieden, nicht nur monoton.
Dass wir nicht alle gleich sind offenbart die Herrlichkeit deines Thron.

Es gibt verschiedene Völker und Stämme.
So viele, dass ich nicht mal alle kenne.
So von DIR erschaffen, damit wir voneinander lernen.
Und im Idealfall gemeinsam von DIR schwärmen.

Es gibt verschiedene Völker und Stämme.
So viele, dass ich nicht mal alle kenne.
So von DIR erschaffen, damit wir DEINE Schönheit erkennen.
Und uns ab sofort nur Mensch oder gar Geschöpf nennen.
`
        },
        {
          nr: 3,
          titel: "Das kleine Insekt",
          youtube: "https://www.youtube.com/watch?v=RAPocAmFTt8&t=423s",
          lyrics: `
Ich betrachte das Insekt an meiner Fensterscheibe
Ein Bruchteil meiner Größe, doch wie ich es beneide
Ich will sein Sein nicht
Nein nein!

Aus der Menschheit gesandt wurde die Barmherzigkeit allein
Fein und rein

Diese Würde ist mir bewusst
Und ich bin dankbar und fühle mich geehrt
Doch bleibt mir durch meine Schwäche
Absoluter Gehorsam verwehrt

Während das Insekt seinen Schöpfer preist
In der Nacht und am Tag
Bin ich viel zu oft
Mit mir selbst beschäftigt und dem was mich plagt

Nur ER im Fokus macht einzig Sinn
Mein eigenes Handeln ist mir suspekt

Trotz all der verliehenen Würde beneide ich
In diesem Aspekt
Dies kleine
Unscheinbar erscheinende
Insekt.
`
        },
        {
          nr: 4,
          titel: "Freiheit",
          youtube: "https://www.youtube.com/watch?v=RAPocAmFTt8&t=556s",
          lyrics: `
Freiheit Rufen sie auf den Strassen.
Viele weil sie das Unrecht hassen.
Ja die Menschen sollen befreit werden von einem ungerechten System.
Freiheit für alle, doch lebe mein Leben zu bequem.

Bitte befrei mein Herz.
Von diesen weltlichen Belangen.
Ich wünschte ich wäre nicht länger.
Von meinen Begierden gefangen.
Bitte befrei mein Herz.
Es soll nur für DEINE Befehle empfänglich sein.
Ich möchte fliegen.
Nur zu DIR allein.

Ist mein Herz erst so befreit.
Von all der Gier, des Hochmut, des Neid.
Dann erkennt es auch das Leid.
Der Menschen und ist ihnen zu dienen bereit.

So viele Menschen werden von Tyrannen unterdrückt.
Oder die Wahrheit ist so verdeckt, dass sie nicht wissen, was sie bedrückt.
Sieht man das Unrecht und will sich wehren gegen all das Leid.
Dann ist der erste Schritt, dass man sein eigenes Herz befreit.

Bitte befrei mein Herz.
Von diesen weltlichen Belangen.
Ich wünschte ich wäre nicht länger.
Von meinen Begierden gefangen.
Bitte befrei mein Herz.
Es soll nur für DEINE Befehle empfänglich sein.
Ich möchte fliegen.
Nur zu DIR allein.

Selbst Tiere und sogar Bäume und die ganze Natur.
Leiden unter der auf Profit ausgerichteten Industriekultur.
Ständig nach immer mehr zu jagen scheint einzig wahr nur.
Da bleibt keine Zeit für Andere in dieser egozentrischen Diktatur.

Die ganze Erde wird von Egomanen unterdrückt.
Die Wahrheit ist so verdeckt, dass man nicht weiß, was einen bedrückt.
Sieht man das Unrecht und will sich wehren gegen all das Leid.
Dann ist der erste Schritt, dass man sein eigenes Herz befreit.

Ist dein Herz dir schwer und voller Gram.
Auf Grund von Sünden vollbefleckt mit Scham.
Dann reiß die Ketten los, die dir flüsternd Ablenkungen einreden.
Nur auf Gott zu hören wird dich zu den:
Das Unrecht bekämpfenden!
erheben

Bitte befrei mein Herz.
Von diesen weltlichen Belangen.
Ich wünschte ich wäre nicht länger.
Von meinen Begierden gefangen.
Bitte befrei mein Herz.
Es soll nur für DEINE Befehle empfänglich sein.
Ich möchte fliegen.
Nur zu DIR allein.
`
        },
        {
          nr: 5,
          titel: "Kraft",
          youtube: "https://www.youtube.com/watch?v=RAPocAmFTt8&t=794s",
          lyrics: `
Komme kaum aus dem Bett.
Spüre meine Kraftlosigkeit.
Mein Traum war so nett.
Doch der Wecker sagt es ist Zeit.

Habe keine Power für den Alltag.
Glaube nicht, dass ich noch was ertrag.
Wag meinem Chef nicht zu widersprechen.
Sollte ich an meinen Aufgaben auch zerbrechen.

Ich bin kraftlos, habe keine Power.
Bin weder gut drauf, noch sauer.
Alles kostet unnötig Energie.
Ja der Alltag zwingt mich in die Knie.

Ich habe keine Kraft aber
DU bist die Kraft!
Es gibt keine andere, nichts,
Was man ohne DICH schafft.
Ich habe keine Kraft aber
DU bist die Kraft!
Wenn man sich DIR ergibt, gibt es nichts,
Was man nicht schafft.

Ich bin so schwach, kann nichts bewegen.
Würde mich am liebsten, nur hinlegen.
Kein Segen, wenn ich nur auf mich baue.
Mich nicht der einzigen Kraft und Macht anvertraue.

Ich bin kraftlos, habe keine Power.
Bin weder gut drauf, noch sauer.
Alles kostet unnötig Energie.
Ja der Alltag zwingt mich in die Knie.

Ich habe keine Kraft aber
DU bist die Kraft!
Es gibt keine andere, nichts,
Was man ohne DICH schafft.
Ich habe keine Kraft aber
DU bist die Kraft!
Wenn man sich DIR ergibt, gibt es nichts,
Was man nicht schafft.

Wenn ein einfacher Mann an meine Tür klopft.
Mir befiehlt und auf mein Folgen hofft.
Ist nicht zu vergleichen mit dem, der einkehrt.
Und im Namen des Gesetzes mich einsperrt.
Also handle ich in Zukunft im Namen der Macht.
Die mit all SEINER Kraft über uns alle wacht.

Ich habe keine Kraft aber
DU bist die Kraft!
Es gibt keine andere, nichts,
Was man ohne DICH schafft.
Ich habe keine Kraft aber
DU bist die Kraft!
Wenn man sich DIR ergibt, gibt es nichts,
Was man nicht schafft.
`
        },
        {
          nr: 6,
          titel: "Atem",
          youtube: "https://www.youtube.com/watch?v=RAPocAmFTt8&t=1005s",
          lyrics: `
Meine To Do
Liste
Schnürt mir mein Atem zu
Je mehr Zeit ich mir für mich selbst nehme
Desto mehr nimmt diese Liste noch zu!
Schnürt mir immer mehr
Und mehr
Von meinem Atem zu

Bitte mach es mir leicht
Und nicht kompliziert
Was wenn man all seine Sorgen
Zu einer einzigen reduziert
Deine Zufriedenheit im Fokus
Alles andere dem unterstellt
Lässt mein Berg voller Sorgen so schrumpfen
Dass nun Licht in mein Innerstes fällt

Nicht mehr zu versuchen
Es allen zu Recht zu biegen
Sondern nur DIR dienend
Einfach alles hin kriegen
Kein Dank zu erwarten
Nimmt mir so viel Druck
Gleichzeitig ist mein zufriedenes Lächeln, was mein Umfeld entzückt

Bitte mach es mir leicht
Und nicht kompliziert
Was wenn man all seine Sorgen
Zu einer einzigen reduziert
Deine Zufriedenheit im Fokus
Alles andere dem unterstellt
Lässt mein Berg voller Sorgen so schrumpfen
Dass nun Licht in mein Innerstes fällt

DU nur DU allein
In meinem Herzen
Sorgst dafür, dass ich für Andere da sein kann
DU nur DU allein
In meinem Fokus
Verdrängt mein Ego und lässt Raum für meine Nächsten

Bitte mach es mir leicht
Und nicht kompliziert
Was wenn man all seine Sorgen
Zu einer einzigen reduziert
Deine Zufriedenheit im Fokus
Alles andere dem unterstellt
Lässt mein Berg voller Sorgen so schrumpfen
Dass nun Licht in mein Innerstes fällt.
`
        },
        {
          nr: 7,
          titel: "Fromm",
          youtube: "https://www.youtube.com/watch?v=RAPocAmFTt8&t=1213s",
          lyrics: `
Wie selbstherrlich sie sich als moralische Instanzen inszenieren
Um uns dadurch irgendwie zu imponieren
Indem sie uns mit ihrer ach so schönen Moral faszinieren?
Ach Fassaden, die bröckeln, sollte ein leichter Windhauch sie passieren
Da sie diese Moral nicht an sich selbst manifestieren
Sondern mit erhobenem Zeigefinger das Volk terrorisieren!

Der Fromme lächelt dich an und seine demütige Art
Beschämt und bewegt dich zum Guten sanft und zart

Wie die ganzen sich moralisch überlegen fühlenden
Auf den Gefühlen tanzend
Harmlose Menschen aufwühlend
Ihre raue Art zum Klo runter spülend
Doch bei Kritik so zart, sich beleidigt fühlend
Doch selbst ständig und alles am kritisieren
Als wären Menschen Maschinen, die es gilt zu frisieren
Wollen nicht kapieren, das nie und niemals Herzen durch Zwang
Erreichten irgendeinen hohen Rang

Ach komm
Meinst du andere maßregeln mache dich fromm?

Der Fromme lächelt dich an und seine demütige Art
Beschämt und bewegt dich zum Guten sanft und zart

Nicht durch Angst, nur durch Liebe
Nicht durch Strafen, Seitenhiebe
Nur durch ein offenes Ohr und einer helfenden Hand
Gelangst zu zumindest an den Rand
Eines frommen Verstand

Der Fromme lächelt dich an und seine demütige Art
Beschämt und bewegt dich zum Guten sanft und zart.
`
        },
        {
          nr: 8,
          titel: "Brücke",
          youtube: "https://www.youtube.com/watch?v=RAPocAmFTt8&t=1382s",
          lyrics: `
Mich zu erheben
Über Andere
Und ich kenne nicht mal ihr Leben
Doch bin fix im Urteil zu vergeben

Mich zu erheben
Über Andere
Und ich kenne nicht mal ihr Leben
Doch bin fix im Urteil zu vergeben
Doch den Menschen, die mir gegenüber den Zeigefinger heben
Entgegne ich
Ihr wisst nichts von meinem Leben

Oh mein Herr lass mich eine Brücke sein
Nicht durch meine Sünden für sie eine Mauer sein!
Oh mein Herr lass mich eine Brücke für sie sein
Nicht ein Stolperstein, nicht streng und gemein

Mich zu versetzen
In die Lage des Anderen
Hilft mir dabei
Mein Gegenüber nicht zu verletzen
Flapsige Bemerkungen in Sätzen
Kann man einmal ausgesprochen schwer etwas entgegen setzen

Oh mein Herr lass mich eine Brücke sein
Nicht durch meine Sünden für sie eine Mauer sein!
Oh mein Herr lass mich eine Brücke für sie sein
Nicht ein Stolperstein, nicht streng und gemein

Ich bin schwach, bitte mach DU mich stark
Ich bin hart, bitte mach mich weich
Ich will keine Gerechtigkeit oder etwas anderes dafür
Ich will nur keine Mauer sein, sondern zu DIR eine Tür

Oh mein Herr lass mich eine Brücke sein
Nicht durch meine Sünden für sie eine Mauer sein!
Oh mein Herr lass mich eine Brücke für sie sein
Nicht ein Stolperstein, nicht streng und gemein

Bitte mach DU mich stark
Ich bin hart, bitte mach mich weich
Ich bin schwach, bitte mach DU mich stark
Ich bin hart, bitte mach mich weich
Ich bin schwach, bitte mach DU mich stark
Ich bin hart, bitte mach mich weich
`
        },
        {
          nr: 9,
          titel: "Königscinderella",
          youtube: "https://www.youtube.com/watch?v=RAPocAmFTt8&t=1596s",
          lyrics: `
Du willst mich glücklich sehen und nicht belasten
Trägst allein die Lasten
Dabei gibt es nichts, was mich mehr quält, als dich zu belasten
Würde dich gerne entlasten

Bitte

Nimm es doch an
Du kannst nicht nur geben
Lass doch mal los
Leb dein eigenes Leben
Ich weiß es fällt dir schwer
Bist nichts anderes gewohnt
Doch es ist Zeit, dass du auf deinem verdienten Throne thronst!

Du bist meine Königin
Doch ständig nur am geben
Du bist meine Queen
Leb endlich dein Dream!
Du bist meine Königin
Doch Fleißig am arbeiten, dabei süß wie Honig und Baklava auf einem Teller
Du bist einzigartig
Meine Königscinderella

Möchte dich auf immer und ewig lieben
Leider oft vom Ego getrieben
Trete ich zu oft auf dir rum
Nicht absichtlich, bin einfach dumm
Du erträgst zu viel stumm - es reicht
Es wird Zeit für dein Königreich

Nimm es doch an
Du kannst nicht nur geben
Lass doch mal los
Leb dein eigenes Leben
Ich weiß es fällt dir schwer
Bist nichts anderes gewohnt
Doch es ist Zeit, dass du auf deinem verdienten Throne thronst!

Du bist meine Königin
Doch ständig nur am geben
Du bist meine Queen
Leb endlich dein Dream!
Du bist meine Königin
Doch Fleißig am arbeiten, dabei süß wie Honig und Baklava auf einem Teller
Du bist einzigartig
Meine Königscinderella

Für deine Kinder liegt dir zu Füßen das Paradies
Für deinen Mann wäre alles ohne dich einfach düster und mies
Für die gesamte Menschheit liegt Ihre Existenz darin, dass du sie in dir trägst
Es ist Zeit, dass du dich einmal bequem bettest und hinlegst!

Du bist meine Königin
Doch Fleißig am arbeiten, dabei süß wie Honig und Baklava auf einem Teller
Du bist einzigartig
Meine Königscinderella.
`
        },
        {
          nr: 10,
          titel: "Dornen",
          youtube: "https://www.youtube.com/watch?v=RAPocAmFTt8&t=1838s",
          lyrics: `
Du verlierst ständig.
Fühlst dich nicht lebendig.
Du wirst auch nicht gewinnen.
Ich schreib es wie es ist:
Du wirst nie gewinnen.

Nie, wenn du versuchst alles alleine zu tragen.
Da würde jeder versagen.
Nie, wenn du meinst du solltest keine Fehler begehen.
Der, der keine Fehler begeht, den würde ich gerne mal sehen.

Fehler gehören zu JEDEM Handeln.
Wie die Dornen einer Rose ihre Schönheit nicht verschandeln.
Sie beschützen ihre Blüte vor den Feinden jederzeit.
Und der größte Feind unserer Tat ist unsere Eitelkeit.

Unsere Schwächen helfen uns unsere Absicht rein zu halten.
Wir machen was wir können, was auch immer wir erhalten.
Das Ergebnis liegt nicht in unserer Hand, nur die Tat.
Verloren hat nur der, der nicht handelt und nicht bat.
Unsere Schwächen helfen uns unsere Absicht rein zu halten.
Wir machen was wir können, was auch immer wir erhalten.

Das Ergebnis liegt nicht in unserer Hand, nur die Tat.
Verloren hat nur der, der nicht handelt und nicht bat.

Fehler gehören zu JEDEM Handeln.
Wie die Dornen einer Rose ihre Schönheit nicht verschandeln.
Sie beschützen ihre Blüte vor den Feinden jederzeit.
Und der größte Feind unserer Tat ist unsere Eitelkeit.

Wer aus Fehlern nichts lernt,
Ist verdammt, sie zu wiederholen.
Sprich: Wem Fehler liegen fern,
Dem wird die Chance sich zu entwickeln gestohlen.

Fehler gehören zu JEDEM Handeln.
Wie die Dornen einer Rose ihre Schönheit nicht verschandeln.
Sie beschützen ihre Blüte vor den Feinden jederzeit.
Und der größte Feind unserer Tat ist unsere Eitelkeit.

Fehler gehören zu JEDEM Handeln.
Wie die Dornen einer Rose ihre Schönheit nicht verschandeln.
Sie beschützen ihre Blüte vor den Feinden jederzeit.
Und der größte Feind unserer Tat ist unsere Eitelkeit
`
        },
        {
          nr: 11,
          titel: "Sandmann",
          youtube: "https://www.youtube.com/watch?v=RAPocAmFTt8&t=2035s",
          lyrics: `
Wach auf!
Bevor du wach wirst.
Denn dein Wirken endet.
Sobald du stirbst.
Wach auf! Damit du tust.
Solange du noch kannst.
Und bevor du ruhst.

Ach morgen ist auch noch ein Tag.
Weil ich einfach heute keine Lust zum erledigen hab.

Ich bin zwar wach
Doch fühle mich betäubt
Als hätte der Sandmann mich von oben bis unten bestäubt.

Höre Menschen reden
Doch alles ist verschwommen
Was sie mir sagen wollen ist bei mir nie angekommen.

Wach auf!
Bevor du wach wirst.
Denn dein Wirken endet.
Sobald du stirbst.
Wach auf! Damit du tust.
Solange du noch kannst.
Und bevor du ruhst.

Ach morgen ist auch noch ein Tag.
Weil ich einfach heute keine Lust zum erledigen hab.

Trab durch den Tag
Von Montag bis Sonntag
Von Januar bis Dezember ob ich will oder nicht mag.

Wo ist mein Wecker
Der mich aus diesem Traum reißt
Damit ich bewusst verstehe was zu Leben heißt.

Wach auf!
Bevor du wach wirst.
Denn die wahre Welt erscheint.
Sobald du stirbst.
Doch dann kannst du an deinem Schicksal nichts mehr wenden.
Weil dann die Möglichkeiten zu säen endgültig enden.

Wach auf!
Bevor du wach wirst.
Denn dein Wirken endet.
Sobald du stirbst.
Wach auf!
Damit du tust.
Solange du noch kannst.
Und bevor du  ruhst.
`
        },
        {
          nr: 12,
          titel: "ER",
          youtube: "https://www.youtube.com/watch?v=RAPocAmFTt8&t=2261s",
          lyrics: `
Stille
Denn dies ist der Tag
An dem keiner zu sprechen vermag
Man hört kein Laut, kein Wind weht
Da die gesamte Schöpfung vor Furcht reglos steht

Kein Gebet und kein Winseln und Jammern und Flehen
Können jetzt noch an der bevorstehenden Entscheidung etwas drehen
Wenn wir mit der Gewissheit unseres Herzens unseren Bestimmungsort sehen
Und in unserem Angstschweiße bis zu den Knöcheln, den Knien oder dem Halse stehen
Was mag mit uns geschehen?

Pssst
Kein Ton zu hören
Diesen Tag kann keiner von uns mit seiner Rhetorik betören
Unsere Zungen schweigen, doch unsere Hände sprechen
O manch einen von uns wird ihr Zeugnis zerbrechen

In Reih und Glied stehen die unzähligen Heerscharen
Alle versammelt, die sind, die sein werden, die waren
Welch Anblick und doch hat jeder mit sich selbst genug zu tun
Keine Zeit zum ruhen,
Angespanntes Bangen
Die Sonne nah, diese Hitze mehrt nach Schatten das Verlangen

Und dann ist es soweit, man sieht die edlen Acht
Groß und stark erschaffen mit unmöglicher Macht
Tragen sie den Thron,
Der Schatten spendet
Für die Auserwählten Sieben, die das Diesseits nicht blendet
Um den Thron sitzen Liebende auf aus Licht erschaffenden Stühlen
Dieser Anblick wird selbst Propheten und Märtyrer aufwühlen
Und man spürt es ist wahr, aufeinmal ist alles so klar
War ein Leben lang ein Narr und jetzt steh ich gespannt stramm und starr

Krieg ich das Buch hinterm Rücken in meine Linke
Seh ich wie ich schamlos ins Verderben versinke
Oder erhalte ich das Buch in meiner Rechten
Oder gehöre ich zu den Vordersten, den absolut Gerechten

Dies ist nun der Moment, nun wird es sich entscheiden
Und ich bitte meinen Herrn, darum nicht einen Moment zu leiden
Ohne Abrechnung eilig über die Brücke zu schweben
Oh mein Herr lass mich nicht einen Moment im Djahanam erleben
Lass mich streben, all meine Taten in die eine Richtung zu lenken
Damit durch Eure Gnade ich nur Eurem Angesicht Aufmerksamkeit schenke, auf ewig!

Wenn der Tag eintritt und die Menschen in Massen,
Begreifen, was sie im Diesseits nicht fassen.
Dann suchen sie verzweifelt nach dem, der für sie spricht.
Denn am Tage des Gericht, hilft sonst nichts.
Uns es wird zu ihm gesagt, dass Er sein Haupt erhebe.
Da sein Bitten erhört wird, damit Er seine Hände hebe.
Und Er legt Fürsprache ein, und die Fürsprache wird gewährt.
Dies weil er zeitlebens nur Seinen Herren vollkommen ehrt.
Und durch sein barmherziges Herz, wird Er solange für uns flehen.
Bis wir durch die Gnade Seines Herrn alle ins Paradies eingehen.
Erst dann ist er beruhigt und nimmt sein Platz neben seinem Herren ein.
Er ist wahrlich gesandt von IHM als Barmherzigkeit allein.

O Muhammad, Gottes Segen und Frieden auf dir
`
        },
      ]
    },

    /* ALBUM DU */
    {
      titel: "DU",
      cover: "bilder/cover-du.jpg",
      streaming: "https://distrokid.com/hyperfollow/ahmadziarsamimi/du-2",
      tracks: [
        {
          nr: 1,
          titel: "Staub",
          youtube: "https://www.youtube.com/watch?v=sq9a6MKt_Lg&t=0s",
          lyrics: `
Wer bin ich?
Wo fange ich an?
Wo ende ich?
Letzendlich im Grabe zerfallen zu

- Staub
Wieder blind und taub
So wie einst als Fötus im Leibe hilflos auf die Welt gesandt
Konnte weder sprechen noch gehen hilflos blickend nach oben gewandt
Schreiend vor Hilflosigkeit man möge mich nähren
Bettelnd man möge mir die Welt erklären
Zitternd man solle mich einkleiden
Nach Luft zum atmen schnappend  nicht bescheiden
Fordernd in der Jugend nach Freiheiten
Kraft erhaltend auf den vorbereiteten Wegen schreitend
Im hohen Alter wieder zitternd bittend
Bis die Erde mich zurück erhält - Staub letzend!

Wenn dem nun so ist  dass ich so hilflos bin und von mir aus keine Kraft besitze 
dann ist es leicht für jemand mit etwas Kraft mit mir zu machen  was immer er auch will 
Wie ist es nun  wenn das Schwächste und Hilfloseste auf die Majestät allen Seins trifft?

Nun kann ER doch mit mir machen was ER will
ER kann von mir fordern was ER will
Und ich muss geben was ER will
Da ich nichts bin und kann  bleibe einfach still

Und was macht ER?

ER fordert nicht sondern gibt
Zu allererst dass er mich liebt
Obwohl es nichts über IHN gibt
Hat ER sich selbst Barmherzigkeit auferlegt
Dann überhäuft ER mich mit Gnaden
Schickt mir Propheten auf meinen Pfaden
Gibt mir SEINE Worte zur Ruhe meines Herzens
Ist da bei Freude  steht mir bei  bei Schmerzen
Bestimmt Engel nur um meinetwegen
Die aufschreiben und mich begleiten auf meinen Wegen
Sagt sag dies  damit ICH dir vergebe
Sagt sag das  damit ICH dir noch mehr gebe
Sagt mach dies  damit du glücklich wirst
Sagt mach das  damit du in MEINER Obhut stirbst 

So viel Ehre für ein wenig Staub? Und ich - bin ich dankbar?
Nicht ich bin es  sondern DU  DER im letzten Drittel der Nacht kommt - ganz nah 
DU kommst auf mich zu  suchst mich auf  rufst nach mir  während ich verschlafe 
Weckst mich auf  bittest mich DICH zu bitten  zur Errettung vor der Strafe 

So viel Liebe und Barmherzigkeit spendest DU immer
Und immer wieder mir?
Und ich bin ungehorsam immer und immer wieder gegenüber DIR 
Trotzdem wendest DU DICH immer wieder jede Nacht zu mir 
O mein Herr  Ich danke DIR!
Bitte 
Vergebe mir!
`
        },
        {
          nr: 2,
          titel: "DU",
          youtube: "https://www.youtube.com/watch?v=sq9a6MKt_Lg&t=312s",
          lyrics: `
DU bist
Ich bin nur wenn DU willst
DU bist der Lebendige
Der ewig Beständige
Der mir Leben spendende
Mir entgegen rennende
Obwohl ICH doch deiner bedarf
Rufst DU nach mir
Sehnst DICH nach mir

Vergibst mir
Das ist nicht gerecht
Doch du vergibst mir
Das ist nicht fair
Doch du vergibst mir
Das ist soooo unverdient
Doch du vergibst mir
Warum danke ich nicht nur DIR?

Ich müsste dir danken
Beim einatmen
Ich müsste dir danken
Beim ausatmen
Ich müsste dir danken
Dazwischen
Ich müsste dir danken pausenlos
Doch stattdessen fordere ich dies und das so rigoros

DU gibst
Ich bin nur am nehmen
DU liebst
Ich bin mich nur am schämen
DU bist feinfühlig und sanft
Und majestätisch und stolz
DER alles hört und sieht und weiß
Und doch alle meine Schwächen bedeckt
Mir vergibt mein Herz wieder perlweiß
Die ich durch Sünden wieder schwarz befleck

Doch DU

Vergibst mir
Das ist nicht gerecht
Doch du vergibst mir
Das ist nicht fair
Doch du vergibst mir
Das ist soooo unverdient
Doch du vergibst mir
Warum danke ich nicht nur DIR?

Ich müsste dir danken
Beim einatmen
Ich müsste dir danken
Beim ausatmen
Ich müsste dir danken
Dazwischen
Ich müsste dir danken pausenlos
Doch stattdessen fordere ich dies und das so rigoros

Sprich Gott ist nur einer
Ein ewig Reiner
Hat nicht gezeugt
Und IHN gezeugt hat keiner

Ich müsste dir danken
Beim einatmen
Ich müsste dir danken
Beim ausatmen
Ich müsste dir danken
Dazwischen
Ich müsste dir danken pausenlos
Doch stattdessen fordere ich dies und das so rigoros
`
        },
        {
          nr: 3,
          titel: "Liebe",
          youtube: "https://www.youtube.com/watch?v=sq9a6MKt_Lg&t=536s",
          lyrics: `
Ich sag
Ich liebe dich
Doch ich mache nichts dafür
Hab Tränen im Gesicht
Verzehre mich nach deinem Licht
Doch bin nicht dankbar dafür

Du zeigst mir den Weg und auch alle Fallen
Doch ich lass mich trotzdem in sie fallen
Du schickst deinen Geliebten
Um mich vorm fallen abzuhalten
Doch ich weiche ihm aus
Als könnte mich nichts aufhalten

Springe in mein Verderben
Obwohl ich die Wahrheit kenne
Alsbald werden wir sterben
Warum ich trotzdem weiter aufs Abgrund zu renne?

Ich sag
Ich liebe dich
Doch ich mache nichts dafür
Hab Tränen im Gesicht
Verzehre mich nach deinem Licht
Doch bin nicht dankbar dafür

Was ich sage ist ehrlich gemeint
Nicht nur daher gesprochen
Ich fühle es auch wenn man weint
Doch habe so viele Versprechen gebrochen

Springe in mein Verderben
Obwohl ich die Wahrheit kenne
Alsbald werden wir sterben
Warum ich trotzdem weiter aufs Abgrund zu renne?

Ich sag
Ich liebe dich
Doch ich mache nichts dafür
Hab Tränen im Gesicht
Verzehre mich nach deinem Licht
Doch bin nicht dankbar dafür

Ich könnte einen Marathon lauf nie absolvieren
Ohne einen einzigen Tag zu trainieren
Wie will ich diese Liebe empfangen
Ohne meinen Ego erzieherisch einzufangen?

Ich sag
Ich liebe dich
Doch ich mache nichts dafür
Hab Tränen im Gesicht
Verzehre mich nach deinem Licht
Doch bin nicht dankbar dafür

Ich sag
Ich liebe dich
Dann musst du in meinen Fokus
Mein Ego lass ich hinter mir
Erziehe mein inneres Tier.
`
        },
        {
          nr: 4,
          titel: "Leben",
          youtube: "https://www.youtube.com/watch?v=sq9a6MKt_Lg&t=758s",
          lyrics: `
Nur DU bist lebendig
DU bist von nichts abhängig
DU brauchst niemanden
DU bist beständig
Alles andere
Ist endlich

Wenn ich pausenlos arbeite und die Karriere wäre mein Sinn.
Und meine Gedanken drehen sich nur um den höchstmöglichen Gewinn.
Oder wenn ich mein Leben für meine Kinder widme: ALLES FÜR DIE FAMILY.
Doch werden sie das Haus verlassen, eines Tages, irgendwie.

Und dann sitze ich alleine mit meinen  Gedanken.
Alles stabile fängt an zu wanken.
Ich habe alles auf eine Karte gesetzt.
Alles vergeht nur DU bleibst bis zuletzt!

Nur DU bist lebendig
DU bist von nichts abhängig
DU brauchst niemanden
DU bist beständig
Alles andere
Ist endlich

Nur DU bist lebendig
DU bist von nichts abhängig
DU brauchst niemanden
DU bist beständig
Alles andere
Ist endlich

Um DIR nah zu sein setze ich mich für deine Schöpfung ein.
Versuche so gut wie möglich Ihnen zu Diensten zu sein.
Um sie so vom Alltagsstress und das Grübeln zu befreien.
Damit Sie ihr Leben DIR widmen können, DIR allein.

Doch wenn ich erwarte, dass sie mir danken.
Fängt mein Inneres an zu wanken.
Denn wenn ich meine Aufmerksamkeit auf andere setz.
Dann weiß ich, Alles vergeht nur DU bleibst bis zu letzt!

Nur DU bist lebendig
DU bist von nichts abhängig
DU brauchst niemanden
DU bist beständig
Alles andere ist endlich.

DU bist das Leben.
Ohne DICH würde es
nichts geben.
Macht Sinn mich völlig nur
DIR hinzugeben.

Nur DU bist lebendig
DU bist von nichts abhängig
DU brauchst niemanden
DU bist beständig
Alles andere
Ist endlich
`
        },
        {
          nr: 5,
          titel: "Halsschlagader",
          youtube: "https://www.youtube.com/watch?v=sq9a6MKt_Lg&t=964s",
          lyrics: `
Du bist mir nah
So nah
Näher als meine Halsschlagader
Wer bin ich
Und wer bist DU
Trotzdem bringst du mein Herz zur Ruh

Wenn ich beim Amte beim Amtsleiter um einen Termin bitte
Reicht ein Blick auf seinen Terminkalender, so dass ich einknicke
Wenn ich zum Kanzleramt fahre um den Kanzler was zu fragen
Werden mir alle belächelnd sagen"DU?"
Das kannst du dir sparen

Ich würde es nie wagen
Beim König eine Audienz zu erfragen
Doch der König aller Könige steht bereit
Für ein Gespräch mit ihm, jederzeit!

Du bist mir nah
So nah
Näher als meine Halsschlagader
Wer bin ich
Und wer bist DU
Trotzdem bringst du mein Herz zur Ruh

Ich liebe meine Eltern und ich liebe meine Familie
Doch wäre ich ein Blumenstrauß, kennen Sie nur meine Lilie
Sie kennen meine Dornen und meine düsteren Gedanken nicht
Weil es einfach Dinge gibt, die man nicht mit allen bespricht

Ich würde es nie wagen
Wirklich alles über mich zu sagen
Doch der Allwissende und Allhörende weiß Bescheid
Lädt mich gar ein Ihm zu erzählen von all meinem Leid

Du bist mir nah
So nah
Näher als meine Halsschlagader
Wer bin ich
Und wer bist DU
Trotzdem bringst du mein Herz zur Ruh

Wie kannst du nur so barmherzig sein?
Wie kannst du mir noch immer verzeihen?
Wieso bist du noch immer für mich da?
Nach allem was ich tat kommst du mir nah?

Du bist mir nah
So nah
Näher als meine Halsschlagader
Wer bin ich
Und wer bist DU
Trotzdem bringst du mein Herz zur Ruh.
`
        },
        {
          nr: 6,
          titel: "Befehl",
          youtube: "https://www.youtube.com/watch?v=sq9a6MKt_Lg&t=1204s",
          lyrics: `
DU bist mein Herr  kannst mir befehlen was du auch magst 
Muss mein Bestes geben  zu erfüllen  wonach du fragst 
DEIN Befehl lautet "Sei!" und es ist!
So ist es DIR gehorsam zu sein unser aller Pflicht 

Doch DEIN Befehl ist Barmherzigkeit 

DIR zu dienen  bringt DIR nichts ein 
Würde kein Mensch DIR dienen  dein Königreich würde nicht klein 
Würden alle DIR gehorchen  würde dies DEIN Ruhm nicht mehren 
Es erfüllt uns nur selbst  wenn wir DICH verehren 
DEIN Befehl ist Barmherzigkeit 

DU forderst von uns nur um zu geben 
Erklärst Dinge zur Pflicht  damit wir gut leben 
Erklärst für verboten  was uns sowieso schadet 
Hast nichts davon  dass DU uns in DEINER Barmherzigkeit badest 

Doch DEIN Befehl ist Barmherzigkeit 

DIR zu dienen  bringt DIR nichts ein 
Würde kein Mensch DIR dienen  dein Königreich würde nicht klein 
Würden alle DIR gehorchen  würde dies DEIN Ruhm nicht mehren 
Es erfüllt uns nur selbst  wenn wir DICH verehren 
DEIN Befehl ist Barmherzigkeit 

DEIN Befehl ist Barmherzigkeit 

DEIN Befehl ist Barmherzigkeit
`
        },
        {
          nr: 7,
          titel: "Stolz",
          youtube: "https://www.youtube.com/watch?v=sq9a6MKt_Lg&t=1402s",
          lyrics: `
Wie kann es sein  dass ich mich manchmal über andere erhebe 
Obwohl ich es ohne Deine Erlaubnis nichtmal schaffe 
dass ich meinen kleinen Finger hebe 

Wie kann es sein  dass ich manchmal andere als dumm degradiere 
Obwohl DU mir alles beigebracht hast und ich ohne DEINE Gnade 
Rein gar nichts von der Welt kapiere 

Wie kann es sein  dass ich mir viel zu oft anmaße stolz zu sein 
Dabei ist alles Gute was ich habe von DIR  und sollte nur DIR zu Diensten sein 

DU bist einzig Erhaben und Groß
Und der Stolz ist DEIN Gewand
Ich werfe mich hilflos nieder zu Boden 
Wohl aufgehoben in deiner Hand 

Wie kann es sein  dass ich über andere Menschen belehrend richte 
Dabei bin ich selbst angewiesen darauf dass DU meine Schwächen bedeckst 
Sie nicht aufdeckst offen im Lichte 

Wie kann es sein  dass ich denke alles dreht sich nur um mich 
Dabei bist DU im Zentrum allen Seins  ich unendlich klein 
Und ohne DICH nichts 

Wie kann es sein  dass ich mir viel zu oft anmaße stolz zu sein 
Dabei ist alles Gute was ich habe von DIR  und sollte nur DIR zu Diensten sein 
DU bist einzig Erhaben und Groß
Und der Stolz ist DEIN Gewand
Ich werfe mich hilflos nieder zu Boden 
Wohl aufgehoben in deiner Hand 

Wie kann es sein  dass ich  ich der so nichtig klein 
Sich in deine Obhut fallen lassen darf  sanft und fein 
Du tröstest mich  nimmst dir Zeit für mich  ganz allein 
Dabei bist du der Herr aller Heerscharen  wie kann das sein?

DU bist einzig Erhaben und Groß
Und der Stolz ist DEIN Gewand
Ich werfe mich hilflos nieder zu Boden 
Wohl aufgehoben in deiner Hand 

DU bist einzig Erhaben und Groß
Und der Stolz ist DEIN Gewand
Ich werfe mich hilflos nieder zu Boden 
Wohl aufgehoben in deiner Hand
`
        },
        {
          nr: 8,
          titel: "Scham",
          youtube: "https://www.youtube.com/watch?v=sq9a6MKt_Lg&t=1655s",
          lyrics: `
Ich sehne mich nach DIR
Doch ich schäme mich vor DIR
Ich will DICH unbedingt sehen
Doch fürchte diesen Moment wegen meiner Vergehen
Doch sehne ich mich nach DIR

Ich liebe meine Mama denn sie war immer für mich da
Ich liebe meinen Papa hat mir Vieles beigebracht ganz klar
Ich liebe meine Frau ohne ihr Lächeln wäre alles nichts
Ich liebe meine Kinder vor allem wenn ihr lacht über Bobas Witz

Es gibt so viele Gründe euch zu lieben
Doch der Grund aller Liebe bist nur DU
DU hast die Liebe erschaffen und verteilt
Während der größte Anteil zum weiteren Spenden bei DIR verweilt

Ich sehne mich nach DIR
Doch ich schäme mich vor DIR
Ich will DICH unbedingt sehen
Doch fürchte diesen Moment wegen meiner Vergehen
Doch sehne ich mich nach DIR

Ich liebe meine Schwestern habe so viel von ihnen gelernt
Ich liebe meine Brüder weil ihr so sehr von IHM schwärmt
Ich liebe meinen Retter da ich sonst ertrunken wäre
Ich liebe meinen Vetter stand mir bei bei all der Schwere

Es gibt so viele Gründe euch zu lieben
Doch der Grund aller Liebe bist nur DU
DU hast die Liebe erschaffen und verteilt
Während der größte Anteil zum weiteren Spenden bei DIR verweilt

Ich sehne mich nach DIR
Doch ich schäme mich vor DIR
Ich will DICH unbedingt sehen
Doch fürchte diesen Moment wegen meiner Vergehen
Doch sehne ich mich nach DIR

Es mag der Tag kommen da stehe ich da
Zusammen mit einer unendlichen Schar
Und der Schleier wird enthüllt und ich werde starr
Denn was ich sehe ist wunderschöner als wunderbar

Ich sehne mich nach DIR
Doch ich schäme mich vor DIR
Ich will DICH unbedingt sehen
Doch fürchte diesen Moment wegen meiner Vergehen
Doch sehne ich mich nach DIR
`
        },
        {
          nr: 9,
          titel: "Schön",
          youtube: "https://www.youtube.com/watch?v=sq9a6MKt_Lg&t=1868s",
          lyrics: `
Morgens früh aufstehen, um zur Arbeit zu gehen
Ohne meinen Kaffee würde ich dies nicht überstehen
Durch den Regen zu laufen, macht kein Spaß
Nicht am ersaufen, aber von oben bis unten naß

Doch ein Blick aus meinem Fenster in aller Ruhe auf den Weg
Den ich gerade entlang ging offenbart mir ganz konkret
Wie die bunten Blumenblüten am verzierten Wegesrand
Durch das Regenwasser erblühen zu einem Schauspiel voller Glanz

DU bist sooooo schön
DU hast alles perfekt gestaltet
DU liebst die Schönheit
Wie DU alles perfekt verwaltest
Bin ich mies drauf
Dann schärfe ich meinen Blick
Denn dein Wirken in allen Dingen
Macht selbst kleinste Sachen schick

Surfe ich online durch die News erfasst mich das Grauen
Soviel Leid und Elend auf der Welt, keinem kann man trauen
Wie soll man die nächsten Jahre bloß überstehen?
Früher war doch alles besser, was ist bloß geschehen?

Früher war alles besser, sagt jede neue Generation zum Ende
Schalte einfach dein Smartphone aus und verlasse deine vier Wände
Allein die verschiedenen roten Töne des Sonnenunterganges ein Gedicht
Auch die meisten Menschen wirst du lieben, wenn du erstmal mit ihnen sprichst

Wird man nicht geblendet und schaut sich alles an in Ruhe
Entdeckt man verborgene Schönheiten in der Schatztruhe

DU bist sooooo schön
DU hast alles perfekt gestaltet
DU liebst die Schönheit
Wie DU alles perfekt verwaltest
Bin ich mies drauf
Dann schärfe ich meinen Blick
Denn dein Wirken in allen Dingen
Macht selbst kleinste Sachen schick

DU bist sooooo schön
DU hast alles perfekt gestaltet
DU liebst die Schönheit
Wie DU alles perfekt verwaltest
Bin ich mies drauf
Dann schärfe ich meinen Blick
Denn dein Wirken in allen Dingen
Macht selbst kleinste Sachen schick.
`
        },
        {
          nr: 10,
          titel: "Wir",
          youtube: "https://www.youtube.com/watch?v=sq9a6MKt_Lg&t=2068s",
          lyrics: `
Der Banker in der Bank
Der Liebhaber im Schrank
Der Makler und das Haus
Die Katze und die Maus
Der Ehemann im Büro
Das Model und die Show
Der Sohn vorm PC
Der Künstler ohne Idee
Der Student ohne Schlaf
Der Hirte ohne Schaf
Der Obdachlose und sein Hund
Die Kündigung ohne Grund
Die Frisur ohne Abitur
Den Whiskey einfach pur
Der Pfarrer und die Beichte
Das Glück, das Unerreichte
Der Imam und das Gebet
Das Date, der Mann zu spät
Der Chef und die Bilanzen
Die Partymaus am tanzen
Die Tochter vor dem Spiegel
Der Brief ohne Siegel
Der Bäcker und das Brot
Der Bestatter und der Tod
Das Internet und die Weiten
Der Cowboy und das Reiten
Der Polizist und die Tat
Der Sünder um Vergebung bat
Der Richter und sein Henker
Der Bus und sein Lenker
Der Sänger ohne Gesang
Das Klavier ohne Klang
Der Promi und sein Ruf
Gott, der uns alle schuf!

Alle Geschwister einer Menschheit
Bin das gegenseitige verurteilen derart leid

Alle Geschwister einer Menschheit
Bin das gegenseitige verurteilen derart leid
`
        },
        {
          nr: 11,
          titel: "Ein klitzekleiner Stein (Cover)",
          youtube: "",
          bonus: true,
          lyrics: `

`
        },
        {
          nr: 12,
          titel: "So einfach! (Cover)",
          youtube: "",
          bonus: true,
          lyrics: `

`
        },
        {
          nr: 13,
          titel: "Deine Gnaden (Cover)",
          youtube: "",
          bonus: true,
          lyrics: `

`
        },
      ]
    },

  ]
};
