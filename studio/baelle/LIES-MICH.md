# Satisfying Videos – Ball-Simulationen (Wunsch des Besitzers, 25.12.2026)

Eigene Kategorie im Video-Ordner („Satisfying Videos“). Vorbild war nur das **Prinzip** eines Beispielvideos; Mechanik, Bild und Töne sind eigene.

**Prinzip jeder Folge**
1. Ein Ball, eine Regel, in 1 Sekunde verstanden (kurzer goldener Satz oben).
2. Großer Zähler oben. Es wird immer mehr, immer schneller, immer enger.
3. Jeder Treffer macht einen Ton, die Tonhöhe erzählt den Stand mit.
4. Kurz vor dem Ende: Stille Spannung, dann der große Knall.
5. **Schluss, den keiner erwartet** (Krone, kaputter Bildschirm, der Punkt gewinnt, endlose Schleife).
6. Erstes Bild ist schon der Höhepunkt. Keine Stimme, keine Musik, kein fremdes Zeichen, 15–45 Sekunden, 60 Bilder/s.
7. **Echte Schwerkraft** (Wunsch des Besitzers): Flugbögen, weicher Aufprall mit Stauchung (`federn`, `ball`), Drehung, kleine Bälle stapeln sich.
8. Keine grellen Blitze über den ganzen Schirm (`raus_bild` begrenzt sie).

**Bauen:** `bash studio/baelle/film.sh laser|ringe|seiten|wachsen ZIEL.mp4 [SAAT]` (Bild `baelle.c`, Schrift `schrift.py`, Töne `klang.py`; alles selbst gerechnet). Andere Saat = anderer Ablauf.
Übersicht: `baelle FILM schrift.bin toene.txt 0 99999 60` gibt nur jedes 60. Bild aus.

**Folgen:** 147 Laser · 148 24 Ringe (Töne = Grieg, „Bergkönig“, gemeinfrei) · 149 Blau gegen Pink · 150 Ball wird größer.
**Ideen:** Wasserfall aus Murmeln mit ×2-Toren · Bälle fressen sich (der kleinste gewinnt) · Kettenreaktion · Pendelwelle · Ball malt ein Bild · 100 Bälle, ein Ausgang.

## Spannungskurve (Pflicht, Wunsch des Besitzers)
Jede Sekunde wird es knapper, und der Ball schafft es trotzdem – im allerletzten Moment.
- `film.sh` rechnet jeden Film zweimal: erst ohne Bild (wann schafft es der Ball? = `ERFOLG`), dann mit Uhr, die genau dort bei 0.04 stehen bleibt (`uhr`, `uhrbild`).
- Ticken, Herzschlag, roter Rand, Wackeln und der Aufbau-Ton steigen bis dahin ohne Pause. Danach reißt alles ab: Ruhe, grüne Uhr, Belohnung.
- Beinahe-Treffer einbauen (Ringe: Flug vorausrechnen, Lücke haarscharf daneben), letzte Lücke am engsten, letzter Flug in Zeitlupe.


## Musik, die mit jedem Ring lauter wird (Wunsch vom 25.12.)
- `python3 musik.py TOENE.txt DAUER ERFOLG ZIEL.wav` komponiert eigene 80er-Synthie-Musik: jeder Ring macht sie lauter, heller
  und bringt eine neue Stimme (Lauf, Bass, Trommel, Melodie); beim letzten Ring setzt der volle Takt ein.
- Ring-Videos Song für Song: Der Besitzer schickt eine Playlist. Jeder Song bekommt ein eigenes Video (Farben, Tempo, Idee).
  **Der Song selbst kommt nie in die Datei** (Urheberrecht); der Besitzer legt ihn in der YouTube-App darunter. Nur Tempo und
  Höhepunkte messen und das Bild danach schneiden, Ball-Töne in dieser Fassung leise.

## Film `fall` (153): im Takt eines Songs
- `BPM=155 bash film.sh fall ZIEL.mp4`: jeder Aufprall landet auf einem Achtel, der letzte Ring auf einem ganzen Takt. Für einen neuen
  Song nur BPM (Tempo im Netz nachschlagen, z. B. Tunebat), Farben, Welt und die eine besondere Idee ändern.
- Lange Filme (über 45 s) brauchen Überraschungen: Schwerkraft kippt · Licht aus · „+5 RINGS?!“ kurz vor Schluss.
- Shorts über 60 s mit geschütztem Song können gesperrt werden → immer zusätzlich eine kurze Fassung (unter 60 s) für den Song.
- `TOENE=datei` sichert die Tonliste für `musik.py` (letztes Argument `36.4-45.6` = Musik dumpf, solange das Licht aus ist).

## Song-Videos: immer STUMM (Wunsch vom 25.12.)
- Jedes Ring-/Ball-Video zu einem Song geht **ganz ohne Tonspur** an den Besitzer (`STUMM=1 bash film.sh …`), er schneidet selbst.
  Schrift und Uhr bleiben im Bild. Beim Schicken das Tempo (BPM) und die Sekunde des Höhepunkts dazuschreiben. Keine eigene Musik mehr dafür.
- Jeder Song bekommt eine eigene Welt und eine eigene verrückte Idee zum Titel; Aufprälle im Takt des Songs.
- **Titel im Ordner = Titel des Songs** („Song – Künstler“, Wunsch vom 25.12.). Die spannende Zeile kommt in den kleinen Text darunter.

## Regel des Besitzers (25.12.2026): wenige Ringe, jeder Ring ein Knall

- Wenige Ringe: 8 (lange Filme 10), langsamer. Nie wieder 24 bis 50 Ringe.
- Jeder Ring ist ein großer Moment: Blitz, Wackeln, Druckwelle, Wasserfall stärker, Pegel-Balken eine Stufe höher.
- Der Wasserfall kommt in jedem Song-Video vor, in den Farben der Welt.
- Song-Videos gehen stumm raus, der Titel ist der Name des Songs. Auch keine eigene Ersatz-Musik dazu.
- Stück für Stück: ein Video schicken, Meinung des Besitzers abwarten, erst dann das nächste.

## Figuren im Ring: `figur/` (25.12.2026)
- `kern.js` = Welt, Schwerkraft, Ring, Kugeln, Zähler, Augen. Eine Figur je Datei: `dauer`, `max`, `neu()`, `schritt(w, dt)`, `male(c, w)`.
- `node render.cjs --film NAME --bogen BILD.jpg --zeiten 0,1,2 --klein 0.2 --spalten 9` = Übersicht in Sekunden. `bash film.sh NAME ZIEL.mp4` = Bild + Ton, rund 1 Minute.
- `ton.py` macht aus den Ereignissen (`w.laut(typ, …)`) den Ton; begrenzt selbst.
- Folgen: 286 Frosch · 287 Samurai-Zwiebel · 288 Monster · 289 Lichtpunkt malt ein Herz (Kardioide).

## Beiß-Filme nach dem 1. Beispiel (figur/biss.js)
- `gebiss.js` (295): Treffer = aus einem Ball werden drei. `zahnlos.js` (304): jeder Treffer kostet zusätzlich einen Zahn, der als Ball mithüpft; bei 0 Zähnen schnappt das Maul weich, saugt alle Zähne im Tonleiter-Takt zurück, dann platzen die bunten Bälle der Reihe nach.
- Startwurf würfeln: `FEHL=3-5 ZEIG=1 node suche.mjs FILM SAAT 9000` (nichts wird gelenkt). Danach `START` und `dauer` (Vielfaches von 1,1) in den Film eintragen.
- Ton für Treffer: `treffer` (Zähne + Akkord, steigt). Achtung: `mampf` ist nur das Schmatzen vom Frosch; im 295 ist bei Treffern deshalb kein Akkord zu hören.

## Linien-Filme (herz.js 289, stern.js 293, takt.js 309)
- `takt.js`: 12 Bälle auf 12 geraden Linien durch die Mitte, jeder immer gleich schnell, 8, 10 … 30 Wege in 48 s. Bei 24 s sind alle am Ring, aber jeder zweite auf der falschen Seite; erst bei 48 s sind alle zu Hause. Ende = Anfang.
- **waechst.js (311):** wie gebiss.js, aber das Maul wächst mit jedem Treffer (Größe 1–12), frisst dann alles leer und schrumpft. Runder Kopf, Augen und Füße sind hart, damit kein Ball senkrecht hängen bleibt. Startwurf mit `node suche2.cjs waechst 170 11 222 3333` suchen (im Browser! Node rechnet minimal anders, der Verlauf wäre ein anderer).
- **enger.js (318):** Zähler läuft rückwärts, jeder Treffer macht den Kreis enger (Radius 452 → 330), +1 Ball bis höchstens 7; bei 0 zittert der Kreis einen Takt und platzt. Maul muss groß genug sein (M ≥ 0,7), sonst trifft es fast nie. Suche: `node suche2.cjs enger 80 11 222 3333`.
- **malt.js (320):** Zähler 18 → 0, jeder Treffer malt ein Stück des grauen Rings in der Farbe des gefressenen Balls; ganz bunt = einen Takt drehen, dann fliegt der Ring in Stücken weg. Kreis bleibt gleich groß, Maul M = 0,8, höchstens 7 Bälle. Suche: `node suche2.cjs malt 110 3 77`.
- **ringe.js (322):** 18 Regenbogen-Ringe ineinander, Zähler 18 → 0 „RINGS LEFT“; jeder Treffer zerbricht den innersten, der Platz wächst (R 292 → 452), das Treffen wird von selbst schwerer; am Schluss zittert der weiße Ring einen Takt und platzt (Schleife). WURF [1,-10,223,338], 44 s.
- **zugross.js (324):** ein einziger Ball, Maul rosa (M .74), Zähler 12 → 0 „BITES LEFT“; jeder Treffer schluckt den Ball und spuckt ihn größer wieder aus (R 20 → 78); beim letzten klemmt das Maul offen, zittert einen Takt, der Ball platzt in 44 kleine (Schleife). WURF [-1,11,-387,-102], 42,9 s.
- **faden.js (326):** ein Ball zieht einen geraden Faden, der bei jedem Abprall am Kreis hängen bleibt; Maul gelb, Zähler 10 → 0 „BITES LEFT“, nach jedem Treffer neue Farbe; am Ende schlürft das Maul alle Fäden wie Nudeln ein (Schleife). WURF [1,11,313,42] (im Browser gesucht), 44 s.
- `kipp.js` (328): jeder Treffer dreht die Schwerkraft um, der zerbissene Ball wird zu Krümeln, die auf die andere Seite rieseln; am Ende saugt das Maul alles ein. `suche2.cjs` sucht ohne Krümel (schneller, gleicher Verlauf).
- `fuellt.js` (330): jeder Biss macht aus dem Ball eine Schicht Saft, der Kreis füllt sich bis zum Rand; Auftrieb trägt den Ball; am Schluss Strudel ins Maul.
- `blume.js` (332): der Kreis ist die Mitte einer Blume mit 17 Blättern; jeder Biss reißt ein Blatt ab („loves me“ / „loves me not“); beim letzten Blatt fliegen Herzen, die Blume wächst neu.
- `uhr.js` (334): der Kreis ist eine Uhr mit 12 geraden Strichen; jeder Biss rückt den Zeiger eine Stunde weiter; bei 12 gerades Linien-Feuerwerk und „HAPPY NEW YEAR!“, dann läuft der Zeiger zurück (Schleife).
- `ecken.js` (336): statt des Kreises ein Vieleck aus geraden Linien; jeder Biss gibt eine Seite mehr (Dreieck bis Fünfzehneck, Name steht oben), am Ende wird ein Kreis daraus. Der Ball prallt an den geraden Seiten ab (`wand`).
- `schwerelos.js` (338): jeder Biss nimmt 10 % der Schwerkraft weg (`w.g`); gerade senkrechte Linien im Kreis fallen so schnell, wie es noch zieht. Bei 0 % schweben bunte Bälle, dann geht die Schwerkraft mit einem Schlag wieder an und alles fällt aus dem Bild.
- `bruch.js` (340): Kreis aus 14 Stücken; jeder Biss bricht eins heraus, bis zu 3 Bälle fliegen frei und können durch die Lücken entkommen; am Ende fällt das Maul selbst herunter.
- `mund.js` (342): jeder Biss lässt außen am Kreis ein weiteres hungriges kleines Maul aufploppen (bis 11); am Ende tut das große unschuldig und rülpst.
- `akku.js` (344): das Maul ist grau und müde; jeder Biss lädt den geraden Akku-Balken um 10 % (rot, gelb, grün); bei 100 % gerade Blitze, dann ist er sofort wieder leer.
- `lampe.js` (346): es ist dunkel; jeder Biss macht eine Lampe am Kreis an und zieht eine gerade Lichtlinie; nach zehn Lampen steht der ganze Stern, dann fliegt die Sicherung raus und nur die Augen blinzeln.
- `liebe.js` (348): jeder Biss zieht 14 schnurgerade Linien; aus 140 Tangenten entsteht ein ganzes Herz ohne einen einzigen Bogen, es schlägt zweimal, dann saugt das Maul alle Linien ein.
- `figur/wuerfel.js` (350): jeder Biss baut eine Schicht eines Gitterwürfels aus geraden Linien; Würfel dreht sich ruhig, vordere Linien liegen über dem Maul. Wurf [1,-8,304,66], 42,9 s.
- `flocke.js` (352): sechs Lichter gehen im Sechseck-Gitter gleich lange, gerade Schritte (0,75 s), alle 3,00 s ein Akkord; nach 36 s trifft jedes Licht den Startpunkt des Nachbarn, die Schneeflocke leuchtet auf und dreht sich um einen Arm weiter (= Anfang).
- `saiten.js` (354): jeder Biss in den Ball spannt eine gerade, senkrechte Saite (links tief, rechts hoch); der freie Ball zupft jede Saite, durch die er fliegt; nach zehn Bissen klingt die ganze Harfe, dann schlürft das Maul die Saiten wie Spaghetti (= Anfang).
- **halb.js (315):** eine große Kugel, jeder Treffer schneidet sie in zwei Hälften (je kleiner, desto andere Farbe; `schwer: 1` = Masse nach Größe). Ab 100 Stücken saugt das Maul alles ein und klebt die große Kugel wieder zusammen. Suche: `node suche2.cjs halb 140 11 222`.
- `domino.js` (356): jeder Biss stellt zehn Dominosteine außen auf den Kreis; prallt der freie Ball an, wackeln sie dort; bei 100 kippen sie einmal rundherum um, dann saugt das Maul alle ein (= Anfang). Wurf [-1,-9,-323,-28], 45,1 s.
- `planeten.js` (358): jeder Biss schickt einen Planeten auf eine eigene Bahn um den Kreis (jeder anders schnell, klingt oben an); nach zehn Bissen werden sie schneller und stehen genau in einer Linie, dann saugt das Maul sie wie einen Spieß ein (= Anfang). Wurf [-1,-7,-336,-62], 40,7 s.
- `pendel.js` (360): Pendelwelle – 12 Lichter an geraden Fäden, 20 bis 31 Schwünge in genau 45 s; bilden von selbst 4, 3, 2 Linien und kommen in einer Linie zurück (= Anfang).
- `spange.js` (362): 16 schiefe Zähne; jeder Biss stellt zwei gerade und klebt bunte Plättchen mit geradem Draht darauf; nach acht Bissen springt die Spange ab, das Lächeln ist perfekt, dann beißt das Maul zu fest zu und alles ist wieder schief (Schleife). Wurf [1,-2,389,118], 45,1 s.
- `kurve.js` (364): nur gerade Fäden – zwei Lichter laufen auf dem Kreis (eins doppelt so schnell), alle 0,1 s bleibt ein Faden liegen (120 Stück = 1 Blatt); danach wandern nur die Fadenenden, 2 bis 6 Blätter gehen auf (alle 6 s eins); Ende = Anfang.
- `augen.js` (366): das Maul hat ein Auge; jeder Biss in den Ball lässt ein neues buntes Auge wachsen (auch die Augen sind Hindernisse), alle schauen dem Ball nach; bei neun zwinkern sie der Reihe nach, starren in die Kamera, dann niest das Maul und acht fliegen davon (= Anfang). Wurf [1,15,395,262], 40,7 s. `mindest` = kürzeste erlaubte Länge für `suche2.cjs`.
- `gerade.js` (368): 24 Kugeln, jede läuft nur auf ihrer eigenen geraden Linie hin und her (alle 4,8 s); alle 0,5 s kommt eine dazu, dann rollt von selbst ein Kreis. Danach ändert sich nur der Zeitversatz: Kleeblatt, Stern, alle gemeinsam zum Rand und zur Mitte, zurück; Ende = Anfang.
- `figur/klavier.js` (370): die oberen Zähne sind acht Klaviertasten; jeder Biss lässt eine weitere leuchten, die Tonleiter läuft bis dorthin (Ton `taste`, echte Dur-Tonleiter). Bei acht spielt das Maul sein eigenes kleines Lied, klappt zu und ist wieder leer (Schleife, 45,1 s).
- `dreh.js` (372): 24 Quadrate ineinander, jedes dreht sich immer gleich schnell (24, 23 … 1 Vierteldrehungen in 48 s); von selbst entstehen Strudel und Sterne aus 6, 4, 3 und 2 Winkeln, bei 44 s liegen alle genau gerade; Ende = Anfang.
- `figur/groesser.js` (374): jeder Biss macht den Ball genau eine Größe größer (XS, S, M … 4XL, Farbe und Maul wechseln mit). 4XL passt nicht mehr: dreimal drücken im Takt, dann platzt er in 44 kleine; drei Schnapper, der Rest wird eingesaugt, zurück auf XS (Schleife, 41,8 s). Halb erwischte Bälle flutschen seitlich heraus.
- `figur/huepfer.js` (376): zwölf Bälle hüpfen auf geraden Bahnen, gleiche Schwerkraft, verschiedene Höhen; in 45 s 14- bis 25-mal, landen erst am Ende wieder gemeinsam.
- `figur/dreht.js` (378): jeder Biss dreht die Schwerkraft um eine Achtel-Drehung (`w.gx`, `w.g`); gerade Linien und ein Pfeil zeigen, wohin es fällt. Nach acht Bissen spuckt das Maul 40 Bälle, Waschgang mit drei Runden, dann saugt es alles ein (= Anfang). Wurf [-1,-2,-325,78], 42,9 s.
- `figur/formen.js` (380): sechs Formen mit gemeinsamer Grundlinie, sechs Lichter gleich schnell, Treffen erst nach 60 Seiten = 45 s.
- `figur/zacken.js` (382): jeder Biss zieht eine gerade Linie von Punkt zu Punkt (immer drei weiter), nach acht Bissen ist es ein Stern mit acht Zacken; er dreht sich einmal, 40 Bälle fliegen, dann wird alles eingesaugt (= Anfang). Wurf [1,13,312,-67], 40,7 s.
- `figur/rennen.js` (384): Rennen – fünf Lichter, fünf Wege aus geraden Linien, alle genau 155 Schritte lang und gleich schnell. `plan()` rechnet jeden Weg so aus, dass jede Farbe einmal vorne liegt (Gelb, Blau, Pink, Rot, Grün); ins Ziel kommen alle im selben Augenblick, dann Schleife.
- `figur/klang.js` (386): Klang – jeder Biss in den Ball schaltet einen Klang dazu (Kick, Klatschen, Hi-Hat, Bass, Akkorde, Glocken, Plopp, Melodie), am Kreis leuchtet dafür ein Achtel auf und zuckt im Takt. `spiel(i, s)` = Noten je Klang, 8 Schritte je Biss, vier Takte im Kreis. Danach tanzen 40 Bälle, am Ende werden alle eingesaugt und es ist wieder still.
- `figur/teilt.js` (388): Ein Licht wird 512 – jeder Takt (2,4 s) teilt jedes Licht in zwei, abwechselnd senkrecht und waagrecht; nach neun Takten ein Gitter aus 512 Lichtern, dann genau rückwärts zu einem einzigen (nahtlose Schleife).
- `figur/regenbogen.js` (390): jeder Biss schiebt ein neues Farbband aus dem Kreis; nach acht Bissen ist der ganze Bildschirm ein Regenbogen, er strömt nach außen und wird wieder eingesaugt.
- `figur/schloss.js` (392): acht Ringe mit Lücken rasten in jedem Takt ein wie ein Schloss; ein Licht springt genau durch die Lücken, dann 2, dann 4, am Schluss laufen 8 gleichzeitig hinaus (Schleife).
- `figur/kaugummi.js` (394): jeder Biss in den Ball bläst eine rosa Kaugummiblase größer; nach acht Bissen füllt sie den Kreis und platzt, 40 Kugeln tanzen, Kleckse tropfen, dann wird alles eingesaugt (Schleife).
- `figur/spiegel.js` (396): ein Licht läuft jeden Takt gerade zum nächsten Spiegel (Spirale von innen nach außen, Regenbogen), bis zur Lampe; dann eins mehr, dann zwei gleichzeitig: 40 Spiegel, 4 Lampen, dann alles zurück (Schleife).
- `figur/feuerwerk.js` (398, Silvester): jeder Biss zündet ein Feuerwerk mehr mit eigenem Ton; nach acht Bissen läuft die Zündschnur um den Kreis, dann knallt alles im Takt, 40 Kugeln tanzen, alles wird eingesaugt (Schleife).
- `figur/boeden.js` (400): ein Ball gegen zwölf Böden von Papier bis Diamant, jeder Aufprall doppelt so stark, der letzte behält 1 HP, dann freier Fall durch zwanzig Regenbogen-Böden (Schleife). **Erster Film nach der neuen Ansage: keine Biss-Videos mehr.**
- `figur/glas.js` (402): ein Ball füllt ein Glas, jeder Aufprall +3 Bälle, echte Kreis-Physik vorab gerechnet; der Ball ist verlustfrei, darum wird der Takt von allein schneller; bei 100 klappt der Boden auf (= Anfang, Schleife). Heller Bonbon-Look.
- `figur/countdown.js` (404, Neujahr): Bälle zerschlagen die Zahlen 10 bis 1 aus Klötzen, jede Zahl bringt einen Ball mehr; Trümmer sammeln sich als Regenbogen-Schichten und bauen „2027“, die Bälle werden Feuerwerk. Kreis gegen Rechteck, Samen-Suche (`suche`) für passende Länge und steigendes Tempo. Jahreszahl steht in `JAHR` – nächstes Jahr leicht neu zu rechnen.
- `figur/heiss.js` (406): 1000-Grad-Kugel schmilzt durch 7 Schichten (Eis, Schokolade, Marshmallow, Popcorn, Wackelpudding, Käse, Butter). Jede Schicht kostet Hitze, unten Glut, Schuss nach oben, Schleife.
- `figur/weich.js` (408): echter Weichkörper (90 Punkte, Fläche bleibt gleich) quetscht sich durch sechs immer engere Lücken (72 % bis 4 %). Kleinere Reibung/Haut = schneller; als EINE Fläche zeichnen (Rand zuerst), sonst sieht man Falten.
- `figur/bild.js` (410): 1500 Bälle regnen durch Stifte (reine Schwerkraft); jede Farbe wird vorab aus dem Endplatz gelesen, so wächst von unten ein geheimes Bild (Herz? Melone? Erdbeere!). Anderes Bild = nur `farbe(x, y)` ändern.
- `figur/gross.js` (412): Ball wird bei jedem Aufprall doppelt so groß (1 cm bis größer als die Sonne), die Kamera zieht mit; daneben 25 Dinge in echter Größe, die wegfliegen. Schluss: Das All steckt in der Murmel vom Anfang. Neue Dinge = Zeile in `D` (Name, Größe, Breite, Höhe, Zeichnung).
- `figur/welten.js` (414): derselbe Ball fällt 200 m tief auf acht Welten (Sonne bis Komet), echte Schwerkraft, echte Uhr, jede Landung ein Ton; nahtlos.
- `figur/berg.js` (416): Lied-Rätsel; `bergweg.mjs` legt 152 Platten so, dass der Ball mit echter Schwerkraft genau auf jeder Note von „In der Halle des Bergkönigs“ (Grieg, 1875, gemeinfrei) aufprallt; immer schneller, nahtlos.
- `figur/kurven.js` (418): Kurven-Rennen mit echten Fahrzeiten: die längere Zykloide schlägt die Gerade, dann fünf Bahnen, dann Gleichstand aus jeder Höhe, am Ende 96 Bälle in einer Rinne, die sich bei jedem Durchgang auf einer Linie treffen.
