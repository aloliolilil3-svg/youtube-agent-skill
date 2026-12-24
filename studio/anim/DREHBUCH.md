# DREHBUCH – so schreibst du einen Klötzchen-Film

Diese Anleitung ist für den Autor eines Drehbuchs (in der Regel Claude). Ein Drehbuch ist eine
JSON-Datei, aus der die Engine vollautomatisch ein Hochformat-Video macht: Klötzchen-Figuren mit
ausdrucksstarken Gesichtern in einer gemütlichen Spielzeugstadt, filmische Kamera, warmes Licht.
Ton und Untertitel kommen später dazu (Stimme + Ein-Wort-Untertitel) – das Video selbst ist stumm.

- **Alle Namen** (Orte mit Spots, Requisiten, Effekte, Aktionen, Ausdrücke, Figur-Optionen,
  Kamera-Presets, Lichtstimmungen, Übergänge) mit allen Parametern stehen in **`KATALOG.md`** –
  automatisch aus dem Code erzeugt, also immer aktuell. Diese Anleitung erklärt, *wie* man sie benutzt.
- Datei: `studio/drehbuecher/NNN-slug.json` – `NNN-slug` = Name der Geschichte in `studio/stories/`.
- Abschnitt [Für Entwickler](#für-entwickler-erweitern) erklärt, wie man neue Orte, Requisiten,
  Effekte, Aktionen, Ausdrücke und Figur-Optionen hinzufügt.

---

## 1. Arbeitsablauf

1. Geschichte lesen (`studio/stories/NNN-slug.json`, Feld `text`) und in Sätze teilen – genau wie
   `studio/queue.py`: nach `.` `!` `?` `:` plus Leerzeichen. Satz 1 = `S01`, Satz 2 = `S02` …
2. Pro Satz überlegen: **Was sieht man, während dieser Satz gesprochen wird?** Jeder Satz wird
   wörtlich bebildert (sagt der Erzähler „Die Oma geht mit ihrer Stehlampe Gassi“, sieht man genau das).
3. Orte wählen (KATALOG → Orte), Figuren besetzen, Einstellungen (Kamera) und Aktionen an die
   Sätze hängen – mit Satz-Ankern statt Sekunden, dann passt alles zu jeder Stimme.
4. Prüfen und ansehen:
   ```bash
   node studio/anim/render.cjs --drehbuch studio/drehbuecher/NNN-slug.json --pruefen
   node studio/anim/render.cjs --drehbuch studio/drehbuecher/NNN-slug.json --vorschau /tmp/bogen.jpg
   node studio/anim/render.cjs --drehbuch studio/drehbuecher/NNN-slug.json --bild S04+0.5 /tmp/s04.jpg
   ```
   Ohne `--zeiten` werden die Satzzeiten aus dem Text geschätzt (Hinweis in der Ausgabe) – gut für
   Entwürfe. Der Kontaktbogen zeigt je Einstellung ein Bild aus der Mitte mit Nummer, Zeit und Satz:
   **immer ansehen** und verdeckte, leere oder langweilige Bilder verbessern.
5. Rendern mit den echten Zeiten der Stimme:
   ```bash
   node studio/anim/render.cjs --drehbuch studio/drehbuecher/NNN-slug.json \
        --zeiten work/NNN-slug.zeiten.json --out work/NNN-slug.mp4
   ```
   Video: 1080 × 1920, 30 fps, H.264 (yuv420p), ohne Ton. Länge = Sprechdauer + Nachlauf
   (Standard 0.6 s, `--nachlauf`), auf ganze Bilder aufgerundet – nie kürzer als die Stimme.
   Ein 60-s-Film braucht hier etwa 7–9 Minuten (4 Browser parallel, ≈ 240–300 ms pro Bild).

Exit-Code 0 = alles gut, 1 = Fehler. Fehlermeldungen nennen Zeile, Szene, Einstellung/Aktion und
machen Vorschläge („Meintest du „winken“?“).

---

## 2. Aufbau der Datei

```json
{
  "format": "rryum-drehbuch/1",
  "titel": "Mein Haustier ist ein Kühlschrank",
  "figuren": { "mia": { … }, "opa": { … } },
  "szenen": [ { … }, { … } ],
  "ende": { "uebergang": "schwarzblende", "dauer": 0.6 }
}
```

| Feld | Pflicht | Bedeutung |
|---|---|---|
| `format` | empfohlen | immer `"rryum-drehbuch/1"` |
| `titel` | empfohlen | Titel (auch Startwert des Zufalls, falls `zufall` fehlt) |
| `figuren` | ja | Besetzung: ID → Aussehen (Abschnitt 4) |
| `szenen` | ja | Liste der Szenen in zeitlicher Reihenfolge (Abschnitt 5) |
| `ende` | nein | Abblende am Filmende: `{"uebergang": "schwarzblende", "dauer": 0.6}` |
| `geschichte` | nein | Name der Geschichte (`"008-moebel-haustier"`), falls der Dateiname abweicht – für geschätzte Zeiten |
| `sprechtext` | nein | Sprechtext, falls es keine Geschichte gibt (nur für geschätzte Zeiten) |
| `zufall` | nein | ganze Zahl; gleicher Wert → gleiches Video (Blinzeln, Partikel …) |
| `notizen` | nein | freier Platz für Notizen (wird ignoriert); fast jedes Objekt erlaubt außerdem `"notiz": "…"` |

IDs (Figuren, Requisiten): Kleinbuchstaben, Ziffern, `_`, beginnend mit einem Buchstaben, höchstens
24 Zeichen (`"mia"`, `"opa_otto"`, `"kuchen2"`). Umlaute in Namen als `ae`, `oe`, `ue`, `ss`.
Texte, die man im Bild sieht (Schilder, Bildschirme), sind Deutsch und dürfen Umlaute haben.

---

## 3. Zeit: Satz-Anker

Jeder Zeitpunkt (`von`, `bis`, Lichtwechsel …) ist entweder eine Zahl (Sekunden ab Filmanfang)
oder ein **Anker** auf die Sätze der Stimme. Anker sind besser: die Stimme kann schneller oder
langsamer sprechen, das Drehbuch passt trotzdem.

| Anker | Bedeutung |
|---|---|
| `"S03"` | Beginn von Satz 3 (`"S3"` geht auch) |
| `"S03+0.5"` / `"S03-0.3"` | 0.5 s nach / 0.3 s vor dem Beginn von Satz 3 |
| `"S03.ende"` | Ende von Satz 3 (`"S03.ende+0.2"`) |
| `"S03.mitte"` | Mitte von Satz 3 |
| `"S03~Kuchen"` | Zeitpunkt des Worts „Kuchen“ in Satz 3 (Wortanfang reicht; Umlaute dürfen als ae/oe/ue/ss geschrieben werden): **gemessen**, wenn die Zeiten-Datei `"woerter"` hat (`python3 studio/wortzeiten.py`, englische Stimme – die Untertitel nehmen dieselben Zeiten), sonst geschätzt (anteilig nach Buchstaben; bei Piper gut genug) |
| `"start"`, `"start+1"` | Filmanfang (0 s) |
| `"ende"`, `"ende-1"` | Ende der Sprache (nicht des Videos – danach kommt noch der Nachlauf) |
| `3.5` oder `"3.5"` | Sekunden ab Filmanfang |

Regeln:
- **Schnitte auf Satzanfänge legen** (`"von": "S04"`) – das Vorbild schneidet zu 60 % am Satzende,
  der Rest an Kommas oder auf einem Schlüsselwort (`"S03~Fenster"`).
- Ein Anker auf einen Satz, den es nicht gibt, ist ein Fehler („Satz 9 gibt es nicht – der Text hat 7 Sätze“).

---

## 4. Besetzung (`figuren`)

```json
"figuren": {
  "mia": { "name": "Mia", "alter": "kind", "haut": "mittel", "haare": "zoepfe", "haarfarbe": "dunkelbraun",
           "oberteil": "gelb", "motiv": "stern", "motivfarbe": "rot", "hose": "blau", "schuhe": "rot" },
  "opa": { "alter": "erwachsen", "haare": "haarkranz", "haarfarbe": "hellgrau", "oberteil": "#5b8c5a",
           "aermel": "lang", "hose": "braun", "extras": ["brille", "schnurrbart"] }
}
```

| Feld | Werte (vollständig in KATALOG.md → Figuren) |
|---|---|
| `alter` | `erwachsen` (1.95 m), `teen` (≈ 1.7 m), `kind` (≈ 1.38 m, großer Kopf), `kleinkind` (≈ 1.1 m – kleine Geschwister), `senior` (≈ 1.85 m, ohne `haarfarbe` automatisch grau – Oma, Opa) |
| `groesse` | Faktor 0.5–1.6 (1 = normal) – Riesen, Zwerge |
| `haut` | `hell`, `mittel`, `gebraeunt`, `dunkel`, `sehr_dunkel`, `gelb` oder `#rrggbb` |
| `haare` | Frisur: `kurz`, `seitenscheitel`, `lang`, `wellen`, `bob`, `topfschnitt`, `zopf`, `hochzopf`, `seitenzopf`, `zoepfe`, `flechtzopf`, `dutt`, `zwei_dutts`, `locken`, `afro`, `dauerwelle`, `stachel`, `tolle`, `irokese`, `stoppeln`, `haarkranz`, `glatze` |
| `haarfarbe`, `oberteil`, `hose`, `schuhe`, `augenfarbe` | Farbe (Name oder `#rrggbb`) |
| `unterteil` | `hose` (Standard), `shorts`, `rock` (Farbe `hose`), `kleid` (Farbe `oberteil`), `latzhose`, `badehose` (Oberkörper frei, barfuß), `badeanzug` (Farbe `oberteil`, barfuß) |
| `beine` | Farbe der Beine unter Rock/Shorts (Standard Hautfarbe; `"weiss"` = Strumpfhose) |
| `aermel` | `kurz`, `lang` oder `keine` (ärmellos) |
| `motiv`, `motivfarbe`, `motiv_text` | Aufdruck vorne: `stern`, `herz`, `blitz`, `streifen`, `schraeg`, `punkte`, `karo`, `kreis`, `smiley`, `buchstabe`/`zahl` (+ `motiv_text` „M“/„10“), `regenbogen`, `blume`, `sonne`, `mond`, `note`, `dino`, `katze`, `pfote`, `eis`, `rakete`, `fussball` |
| `extras`, `extra_farbe` | Accessoires als Liste – Kopf: `brille`, `sonnenbrille`, `schwimmbrille`, `schwimmbrille_stirn`, `muetze`, `kappe`, `kappe_rueckwaerts`, `hut`, `sonnenhut`, `zauberhut`, `partyhut`, `kochmuetze`, `badekappe`, `helm`, `stirnband`, `krone`, `schleife`, `katzenohren`, `kopfhoerer`, `heiligenschein`, `bart`; Gesicht: `schnurrbart`, `sommersprossen`, `pflaster`; Körper: `schal`, `fliege`, `krawatte`, `schuerze`, `laborkittel`, `umhang`, `rucksack`, `schwimmring`, `schwimmfluegel` |
| `name` | Anzeigename (nur zur Lesbarkeit) |

Tipps: Hauptfigur mit einer kräftigen Signalfarbe (gelb, pink, rot) und einem Motiv – man erkennt sie
in jeder Totale. Nebenfiguren gedeckter. Jede Figur braucht ein klares Merkmal (Brille, Zöpfe, Krone).
Typische Besetzungen: Oma `{"alter": "senior", "haare": "dauerwelle", "unterteil": "rock", "extras": ["brille", "schal"]}`,
Opa `{"alter": "senior", "haare": "haarkranz", "extras": ["brille", "bart"]}`, Lehrerin `{"haare": "dutt", "unterteil": "kleid", "extras": ["brille"]}`,
Forscher `{"extras": ["laborkittel", "brille"]}`, Bäcker `{"extras": ["schuerze", "kochmuetze"], "extra_farbe": "weiss"}`,
im Freibad `{"unterteil": "badehose", "extras": ["schwimmbrille_stirn"]}` bzw. `{"unterteil": "badeanzug", "extras": ["badekappe", "schwimmfluegel"]}`.

### Tiere und Möbel-Haustiere (`"koerper"`)

Ein anderer Körper wird mit `"koerper"` gewählt; jeder hat eigene Felder (KATALOG → Figuren):

```json
"bello":  { "koerper": "hund", "fell": "braun", "muster": "flecken", "halsbandfarbe": "rot" },
"mieze":  { "koerper": "katze", "fell": "orange", "muster": "streifen" },
"brummi": { "koerper": "kuehlschrank", "farbe": "#bfe6dd", "inhalt": "eis" },
"lumi":   { "koerper": "stehlampe" }
```

| Körper | Was | eigene Felder |
|---|---|---|
| `hund`, `katze` | Vierbeiner (Trab; sitzen = auf den Hinterläufen, liegen = auf dem Bauch; Schwanz wedelt mehr, wenn sie sich freuen; Ohren hängen bei Traurigkeit) | `fell`, `fell2`, `muster` (`einfarbig`, `flecken`, `streifen`), `halsband`, `halsbandfarbe`, `groesse` |
| `hamster` | steht aufrecht, Pfötchen wie Arme | `fell`, `fell2`, `groesse` |
| `vogel`, `ente` | aufrecht, Flügel = Arme (flattern), Schnabel öffnet sich beim Reden; die Ente watschelt | `gefieder`, `bauch`/`schnabel`, `groesse` |
| `kuehlschrank` | Gesicht auf der Gefrierfachtür, wedelt mit der großen Tür (innen Eis/Essen, beleuchtet) | `farbe`, `akzent`, `inhalt` (`eis`, `essen`, `leer`), `tuer` (Grad offen), `magnete` |
| `sofa` | Gesicht auf der Rückenlehne, schnurrt (`brummen`), Quaste als Schwanz | `farbe`, `kissen` |
| `stehlampe` | Gesicht auf dem leuchtenden Schirm, der Schirm schaut sich um; Kabel als Schwanz | `farbe`, `mast` |
| `toaster` | Toast springt bei Freude heraus (Arme hoch, Sprünge) | `farbe` |
| `wuerfelgott` | freundlicher, etwa 4 m großer Gott aus Würfeln mit leuchtendem Kern (Standard: Feuergott; Eisgöttin: `"haar": "kristalle"`, `"bart": false`, `"gewand": true`, `"glas": 0.3`, blaue Farben) | `stein`, `glut`, `leuchten`, `glas`, `gesicht`, `haar` (`flammen`, `kristalle`, `wolken`, `keins`), `bart`, `gewand`, `krone` (`schnee`, `eis`, `gold`), `groesse` |
| `himmelswuerfel` | Old Moon, der Gott der Nacht: großer schwebender Würfel mit Gesicht, Kratern, Schlafmütze, Juckfleck am Rücken (Standard 3 m, `groesse` 2 = Riese am Himmel; goldene Sonne: Werte im Dateikopf); keine Arme – Abschnitt 9c | `farbe`, `akzent`, `leuchten`, `schein`, `scheinfarbe`, `augenfarbe`, `krater`, `muetze`, `fleck`, `stueck`, `stueck_seite` |

- Alle Aktionen funktionieren: `gehen_zu` (Möbel hüpfen dabei wie ein Hund), `rennen_zu`, `jagen`,
  `springen`, `hinsetzen`, `hinlegen`, `umfallen` (Möbel kippen um), `winken`/`jubeln` (Tiere heben die
  Pfote, der Kühlschrank öffnet die Tür, der Toast springt), `wedeln`, `brummen`, `schnappen`, `bellen` …
- Gesichter wie bei Menschen: alle Ausdrücke, Blinzeln, Mund beim Reden, Symbole (Herzchen, Zzz, „!“).
- Was ein Tier „in der Hand“ hält (`halten`, `aufheben`, `geben` an den Hund), trägt es im Maul/Schnabel.
- Ein Tier/Möbel an der Leine: Effekt `leine` (`"an": "oma.hand_rechts", "zu": "lumi"`) plus Geste
  `leine_fuehren` bei der Person, beide mit `gehen_zu` nebeneinander laufen lassen.
- Breite Möbel (Sofa, Toaster) rahmt die Kamera breiter; in `nah`/`amerikanisch` sitzen sie oben im Bild –
  mit `"bild_y": 0.4` rücken sie in die Mitte.

### Statisten: Menschenmenge (Requisit `menge`)

Für Zuschauer, Fans, volle Plätze: `{"id": "fans", "typ": "menge", "pos": [0, 0, -6], "anzahl": 20,
"breite": 8, "tiefe": 2, "stil": "jubeln"}` – viele einfache Klötzchen-Leute auf einmal (`stil`:
`gemischt`, `jubeln`, `klatschen`, `winken`, `stehen`; `kinder` = Anteil Kinder; `farben` = Oberteile).
Kostet kaum Renderzeit, hat aber feste Gesichter und spielt nichts – Figuren mit Handlung immer einzeln besetzen.

---

## 5. Szenen

Eine Szene = ein Ort mit Licht, Figuren, Requisiten, Aktionen, Effekten und Einstellungen (Kamera).
Szenen folgen zeitlich aufeinander; die erste beginnt bei 0, jede weitere braucht `von`.

```json
{
  "id": "kueche",
  "von": "S04",
  "ort": { "name": "wohnzimmer", "sofafarbe": "#3f6fb5" },
  "licht": "innen_gemuetlich",
  "figuren": { "opa": { "spot": "vor_sofa", "richtung": 20, "ausdruck": "stolz" } },
  "requisiten": [ … ], "texte": [ … ], "aktionen": [ … ], "effekte": [ … ],
  "einstellungen": [ … ]
}
```

| Feld | Bedeutung |
|---|---|
| `id` | Name der Szene (nur zur Orientierung in Meldungen) |
| `von` | Startzeitpunkt (Pflicht ab der 2. Szene; die erste beginnt immer bei 0) |
| `ort` | Ortsname (`"strasse_vorstadt"`) oder `{"name": …, <Parameter des Orts>}` (Farben usw., KATALOG) |
| `licht` | Lichtstimmung (`"nacht"`) oder `{"stimmung": "tag", "wechsel": [{"zu": "sonnenuntergang", "von": "S05", "dauer": 3}]}`; ohne Angabe das Standardlicht des Orts |
| `figuren` | wer in dieser Szene ist und wo (Platzierung, s. u.) – nur diese Figuren dürfen hier handeln |
| `requisiten`, `texte`, `aktionen`, `effekte` | Listen (Abschnitte 6–9) |
| `einstellungen` | Kamera-Einstellungen (mindestens eine, Abschnitt 10) |

**Lichtstimmungen:** `goldene_stunde` (Standard draußen, warm), `tag`, `morgen`, `sonnenuntergang`,
`daemmerung`, `nacht`, `innen_gemuetlich` (Standard drinnen), `innen_kalt`, `innen_nacht`, `sturm`.
Für Mond-Geschichten: `vollmondnacht` (helle blaue Nacht, Gesichter gut zu sehen), `silbertag` (die Welt
steht still: alles silbrig), `silberstadt` und `silberflug` (dasselbe für Luftbilder und Flüge).
Wechsel werden weich überblendet (z. B. Sonnenuntergang während der Gefahr). Dabei wandert auch die Sonne
durchs Bild: Ist der Himmel groß zu sehen, lieber eine eigene Szene mit dem neuen Licht anfangen.
Soll am Himmel etwas Großes erscheinen (Gesicht, Mond), im Ort `garten_haus` `"wolken": 0` und
`"nachbarn": false` setzen – sonst verdecken Wolken und Dächer es.

**Orte im Überblick** (Spots, Ansichten, Textflächen und Parameter: KATALOG → Orte, mit Standbild).
Manche Spots liegen nicht auf Bodenhöhe (Steg, Sprungbrett, im Wasser mit negativem y, `luft_…` in 30 m):
Figuren dort per `spot`/`platzieren` hinstellen – `gehen_zu` behält die Höhe, auf der die Figur losgeht.

| Ort | Wofür | gute Spots / Ansichten |
|---|---|---|
| `wohnzimmer` | Familie, Sofa, Fernseher | `sofa_mitte`, `mitte`, `tuer`; Ansicht `sofa` |
| `kueche` | Kühlschrank-Ecke, Esstisch, Herd (`"kuehlschrank": false` = Ecke frei) | `kuehlschrank`, `kuehlschrank_ecke`, `stuhl_hinten_links`, `herd`; Ansicht `kuehlschrank` |
| `kinderzimmer` | Bett, Schreibtisch, Geburtstags-Deko | `mitte`, `geschenk` (Ablage), `bett_sitzen`, `schreibtisch` |
| `strasse_vorstadt` | Häuser, Gehweg, Straße | `gehweg_mitte`, `haus2_tuer`, `links_aussen`/`rechts_aussen` |
| `bushaltestelle` | Wartehäuschen, Bus (Requisit) | `bank_mitte`, `bus_halt`, `bus_start` |
| `park` | Ententeich (auch `"teich": "eis"`), Steg, Bänke, Spielplatz | `bank_links`, `teich_ufer`, `teich_mitte`, `auf_dem_eis`, `steg_ende`; Ansichten `teich`, `eis` |
| `marktplatz` | autofrei: Brunnen, Rathaus, Marktstände, Café, Eiswagen (Requisit) | `platz_mitte`, `platz_links`/`platz_rechts`, `brunnenrand`, `eiswagen_platz`; Ansicht `quer` |
| `supermarkt` | Regalgänge, Tiefkühltruhen, Kasse | `truhe`, `gang_rechts`, `kasse`; Ansicht `truhen` |
| `suessigkeitenladen` | Bonbongläser, Theke, Kaugummiautomat | `vor_theke`, `verkaeufer`, `automat` |
| `klassenzimmer` | Tafel (Text), Uhr, 9 Schülerplätze | `platz_1` … `platz_9`, `tisch_1` … `tisch_9` (Ablage), `lehrer`; Ansichten `tafel`, `klasse`, `uhr` |
| `schulflur` | Spinde, Klassentüren, Pinnwand | `spind`, `tuer_1`, `pinnwand`, `flur_mitte` |
| `schulhof` | Fußballfeld mit Toren, Schulhaus | `anstoss`, `tor_links`/`tor_rechts`, `elfmeter_rechts`; Ansicht `himmel` |
| `freibad` | Becken (Figuren stehen im Wasser), Sprungbrett, Liegewiese | `wasser_mitte`, `wasser_kopf`, `wasseroberflaeche`, `sprungbrett`, `liegestuhl_1` |
| `strand` | Meer, Palmen, Sandburg, Steg | `strand_mitte`, `im_wasser`, `liegestuhl`, `steg_ende` |
| `wald` | Lichtung, Baumstamm, Pilze | `lichtung`, `baumstamm`, `hinter_baum` |
| `bahnsteig` | Gleis mit Zug (Requisit), Anzeige (Text), Uhr | `mitte`, `kante`, `gleis`/`gleis_links`; Ansicht `gleis` |
| `aufzug` | enge Kabine, Notrufknopf, Anzeige (Text) | `links`, `rechts`, `knoepfe`, `boden`; Ansichten `tuer`, `knoepfe` |
| `stadt_luftbild` | die ganze Stadt von oben; Spots in 30 m Höhe | `luft_1` … `luft_5`, `liegestuhl_luft`; Ansichten `schweben`, `unten` |
| `dach_nacht` | Flachdach bei Nacht, Mond, Lichterkette | `mitte`, `bruestung_sitzen`, `teleskop` |
| `raumschiff` | Brücke mit Panoramafenster ins All | `kapitaen`, `pult_rechts`, `fenster`; Ansicht `kapitaen` |
| `weltall` | offenes All: Nebel-Himmel, links ein kleiner Feuerplanet, rechts ein kleiner Eisplanet, in der Mitte viel Platz (`"see": 1`, `"schnee": 1`; ohne Planeten: `"feuerplanet": false, "eisplanet": false`); Abschnitt 9b | `feuerplanet`, `eisplanet`, `see`, `mitte`, `vor_mitte`; Ansichten `totale`, `weit`, `feuer`, `eis` |
| `labor` | Erfinderwerkstatt, Maschine mit Hebel, Formeltafel | `werkbank`, `hebel`, `tafel` |


### Platzierung einer Figur (`szene.figuren.<id>`)

| Feld | Bedeutung |
|---|---|
| `spot` | Name eines Spots des Orts (KATALOG → Orte → Spots), z. B. `"sofa_mitte"`, `"gehweg_mitte"`. Sitz- und Liege-Spots setzen die Haltung automatisch. |
| `pos` | statt `spot`: `[x, y, z]` in Metern |
| `richtung` | Blickrichtung des Körpers am Anfang: Grad (0 = zur Standard-Kamera/+Z, 90 = nach Bild rechts/+X, 180 = weg, −90 = nach links), `"kamera"` oder ein Ziel (`"opa"`, `"tuer"`). Ohne: Richtung des Spots. |
| `haltung` | `stehen`, `sitzen` oder `liegen` (Standard: aus dem Spot bzw. `stehen`) |
| `ausdruck` | Gesichtsausdruck am Anfang (Abschnitt 8) |
| `blick` | Wohin der Kopf die ganze Szene schaut: Ziel oder `"kamera"` (Standard: geradeaus) |
| `sichtbar` | `false` = unsichtbar bis `erscheinen` |

Koordinaten: Meter, y nach oben, Boden y = 0. **+Z ist die Vorderseite des Orts** (dort steht die
Standard-Kamera), +X ist im Standardbild rechts. Spots benutzen statt Zahlen!

---

## 6. Requisiten (`requisiten`)

```json
"requisiten": [
  { "id": "kuchen", "typ": "kuchen", "an": "opa.haende", "farbe": "rosa", "kerzen": 3 },
  { "id": "paket", "typ": "geschenk", "spot": "tisch" },
  { "id": "handy1", "typ": "handy", "an": "mia.hand_rechts", "text": "1 neue Nachricht", "von": "S05" }
]
```

| Feld | Bedeutung |
|---|---|
| `id`, `typ` | Pflicht: eigene ID und Requisit-Typ (KATALOG → Requisiten: `kuchen`, `geschenk`, `handy`, `schild` …) |
| `spot` / `pos` / `an` | wo: Spot (z. B. Ablage `"tisch"`), Punkt `[x, y, z]` oder in der Hand: `"mia.hand_rechts"`, `"mia.hand_links"`, `"mia.haende"` (beide), `"mia.kopf"` (auf dem Kopf). Lange Dinge wie der `besen` hängen neben dem Kopf und neigen sich mit dem Arm (`neigen` 0–1) |
| `richtung` | Drehung in Grad (0 = Vorderseite zur Kamera) |
| `groesse` | Faktor (1 = normal; 3 = Riesen-Kuchen) |
| `von`, `bis` | nur in dieser Zeit sichtbar |
| weitere | Parameter des Typs (Farbe, Text …) flach im selben Objekt |

Requisiten bewegen sich mit Figuren (`aufheben`, `halten`, `ablegen`, `geben`, `werfen`, Abschnitt 7;
ein Wurf fliegt im Bogen, ist das Ziel eine Figur, fängt sie) **oder von selbst** mit den Effekten
`bewegen` (fahren, hüpfen, fliegen), `oeffnen` (Tür, Deckel, Klappe) und `schweben` (Abschnitt 9a).

## 6a. Texte in der Welt (`texte`)

Schilder, Plakate, Bildschirme haben feste **Textflächen** (KATALOG → Orte → Textflächen).

```json
"texte": [
  { "flaeche": "schild_haus2", "text": "OPAS BACKSTUBE" },
  { "flaeche": "fernseher", "text": "EILMELDUNG: Schwerkraft fällt aus!", "von": "S06", "bis": "S08", "hintergrund": "rot" }
]
```

Felder: `flaeche`, `text` (≤ 120 Zeichen, passt sich automatisch an), `von`, `bis`, `farbe`,
`hintergrund`, `schrift` (`fredoka`, `lilita` = fett/plakativ, `hand` = handgeschrieben).
Eigene Schilder überall: Requisit `schild` (`"text": "ZU VERKAUFEN"`) oder `handy` (`"text"`).
Steht die Pointe als Text im Bild, sollte die Kamera ihn groß zeigen (`detail` auf das Schild).

---

## 7. Aktionen (`aktionen`)

```json
"aktionen": [
  { "wer": "mia", "was": "gehen_zu", "ziel": "opa", "von": "S02" },
  { "wer": "mia", "was": "winken", "von": "S02+0.5" },
  { "wer": "opa", "ausdruck": "schock", "von": "S03" },
  { "wer": "opa", "was": "werfen", "requisit": "kuchen", "ziel": "fenster", "von": "S03+0.6", "bogen": 1.2 }
]
```

| Feld | Bedeutung |
|---|---|
| `wer` | Figur dieser Szene |
| `was` | Aktion (Liste unten). Fehlt `was`, ist es ein reiner Ausdruckswechsel. |
| `von` | Start (Standard: Szenenbeginn) |
| `bis` **oder** `dauer` | Ende bzw. Länge in Sekunden (Standard: Standarddauer der Aktion; bei `gehen_zu` aus Weg und Tempo) |
| `ausdruck` | wechselt den Gesichtsausdruck ab `von` **dauerhaft** (auch zusammen mit `was`) |
| weitere | Parameter der Aktion flach im selben Objekt (KATALOG → Aktionen) |

**Zwei Arten:**
- **Gesten** überlagern die Haltung und dürfen sich überlappen (gehen + winken, sitzen + lachen).
  Manche bringen einen eigenen Ausdruck mit, solange sie laufen (`jubeln` → lachen).
- **Zustände** ändern Ort, Richtung, Haltung oder was in der Hand ist. Bei derselben Figur dürfen sich
  Zustände **nicht** überschneiden (Fehler mit genauer Zeitangabe) – also erst `aufstehen`, dann `gehen_zu`.

### Gesten

| Geste | Wofür | wichtige Parameter |
|---|---|---|
| `winken` | Hallo, Tschüss | `hand` (rechts/links/beide), `tempo` |
| `zeigen` | auf etwas zeigen (schaut automatisch hin) | `ziel`, `hand` (auto) |
| `nicken` / `kopfschuetteln` | ja / nein | `tempo` |
| `jubeln` | Arme hoch, Freudensprünge (Gesicht: lachen) | `huepfen`, `tempo` |
| `klatschen` | Beifall | `tempo` |
| `tanzen` | Party | `stil`: `disco`, `huepfen`, `wackeln` |
| `reden` | Sprechen: Mund bewegt sich, kleine Handbewegungen | `gesten` (false = nur Mund) |
| `lachen` | Hände am Bauch, wackelt | `tempo` |
| `weinen` | Hände vors Gesicht, Tränen | `haende_vors_gesicht` |
| `erschrecken` | zuckt zurück, Arme hoch („!“) | – |
| `schulterzucken` | keine Ahnung („?“) | – |
| `facepalm` | Hand vors Gesicht, genervt | `hand` |
| `denken` | Hand am Kinn, schaut nach oben | `hand` |
| `arme_verschraenken` | beleidigt, cool | – |
| `haende_hoch` | Hilfe!, ergeben | – |
| `umarmen` | Umarmung (Partner ≈ 0.6 m davor, `gehen_zu` mit `"abstand": 0.6`) | `ziel` |
| `abklatschen` | High five | `ziel`, `hand` |
| `anschauen` | Kopf zu einem Ziel drehen (auch `"kamera"`) | `ziel`, `mit_koerper` |
| `schlafen` | Kopf sinkt, „Zzz“ (zum Liegen vorher `hinlegen`) | – |
| `warten` | steht und schaut sich um | – |
| `nehmen` | Hand ausstrecken (kommt bei `geben` automatisch) | `hand` |

### Zustände (Bewegung, Haltung, Requisiten)

| Zustand | Wofür | wichtige Parameter |
|---|---|---|
| `gehen_zu` / `rennen_zu` | zu einem Ziel gehen/rennen; dreht sich vorher hin, am Ende zum Ziel | `ziel`, `tempo` (m/s: gehen 1.4, rennen 3.6), `weg` (Zwischenpunkte), `abstand`, `ende_richtung` |
| `drehen` | auf der Stelle drehen | `richtung` (Grad/`"kamera"`) **oder** `zu` (Ziel) **oder** `um` (Grad) |
| `springen` | Sprung (auf der Stelle oder zu einem Ziel) | `hoehe` (m), `ziel` |
| `hinsetzen` / `aufstehen` | auf einen Sitz-Spot (Sofa, Stuhl, Stufe) oder den Boden | `spot` |
| `hinlegen` | auf einen Liege-Spot oder den Boden | `spot` |
| `umfallen` | kippt um wie ein Brett, bleibt liegen | `nach` (hinten/vorne) |
| `erscheinen` / `verschwinden` | Plopp mit Rauchwölkchen (vorher `"sichtbar": false`) | `puff` |
| `platzieren` | sofort woanders (Anschluss zwischen Einstellungen) | `spot`, `richtung`, `haltung` |
| `aufheben` / `halten` | Requisit in die Hand (aufheben: ≤ 1 m entfernt; halten: sofort) | `requisit`, `hand` |
| `ablegen` | Requisit hinlegen | `requisit`, `auf` (Spot/Punkt) |
| `geben` | Requisit an eine Figur (≈ 1 m davor) | `requisit`, `an` |
| `werfen` | im Bogen werfen; Figur als Ziel fängt | `requisit`, `ziel`, `bogen` (m) |

**Weitere Gesten** (alle Parameter in KATALOG → Aktionen):

| Geste | Wofür | wichtige Parameter |
|---|---|---|
| `essen` / `trinken` | Hand (mit Essen/Becher) zum Mund, kaut / Kopf in den Nacken | `hand` |
| `lesen` | Zeitung/Buch vor sich (vorher `halten` mit `hand: beide`), blättert um | `blaettern` |
| `schreiben` | kritzelt am Pult, Kopf gesenkt, konzentriert | `hand` |
| `telefonieren` | Hand (Handy) am Ohr, redet | `hand` |
| `melden` | Arm gerade hoch (Schule) | `hand` |
| `streicheln` | beugt sich, krault (Hund am Boden, Kühlschranktür, Kopf) | `ziel`, `hoehe` (`tief`/`mittel`/`hoch`) |
| `knopf_druecken` | Knopf/Klingel drücken (schaut hin) | `ziel`, `anzahl` |
| `tuer_oeffnen` | greift zur Klinke und zieht auf (pantomimisch) | `ziel` |
| `leine_fuehren` | Arm hält eine Leine (mit `gehen_zu` und Effekt `leine`) | `hand` |
| `schrubben` | Besen/Bürste/Lappen: kräftige Striche an etwas Großem vor sich | `hand` (`beide` = zwei Hände), `hoch` (1.57 = waagrecht, 2.6 = weit oben), `weite`, `auf_ab` |
| `schubbern` | reibt sich den Rücken links–rechts an etwas (Mond am Schornstein, Bär am Baum); geht auch im Schweben | `weite`, `druck`, `tempo` |
| `armdruecken` | Armdrücken auf der Tischplatte, zittert, gewinnt mit einem Ruck | `ziel` (Punkt auf dem Tisch), `kraft`, `gewinnt` (s nach Beginn) |
| `netz_schwingen` | Gehaltenes in großen Bögen schwingen (Kescher, Schläger) | `tempo` |
| `schieben` / `ziehen` | mit aller Kraft schieben / ziehen | – |
| `treten` | kräftiger Tritt nach vorn (Ball: zugleich Effekt `bewegen` mit `bogen` am Ball) | `bein` |
| `hopsen` | ein paar Hüpfer auf der Stelle | `hoehe`, `tempo` |
| `angstsprung` | springt vor Schreck hoch und strampelt in der Luft | `hoehe` |
| `freudendrehung` / `pirouette` | dreht sich vor Freude / Eiskunstlauf-Pirouette | `umdrehungen` |
| `salto` | Salto vorwärts/rückwärts (in der Schwerelosigkeit `hoehe: 0`) | `richtung`, `hoehe` |
| `verbeugen`, `luftkuss`, `pusten` | Verbeugung / Kusshand (Herzchen) / dicke Backen | – |
| `verbeugen_tief`, `gebeugt`, `deckel_halten` | tiefe Verbeugung, die unten bleibt (Hände am Hut, am Deckel, im Sand …) / dieselbe Haltung sofort, für Schnitte mitten in der Bewegung / Hand hält den Schalen-Deckel – Abschnitt 9d | `tiefe`, `nicken`, `drehen`, `haende`, `zittern` |
| `roboter_tanz`, `ententanz` | zwei weitere Tänze (neben `tanzen`) | `tempo` |
| `gaehnen`, `strecken`, `kopf_kratzen`, `fuss_tippen`, `umschauen`, `spaehen`, `zappeln` | Leerlauf: müde, ratlos, ungeduldig, suchend, nervös | – |
| `zittern` / `brummen` | bibbern vor Kälte/Angst / zufriedenes Vibrieren (Kühlschrank, Sofa, Katze) | `staerke` |
| `wedeln` | Schwanz (Hund, Katze), Tür (Kühlschrank), Kabel; Menschen wackeln mit dem Po | `tempo` |
| `flattern` | Flügel bzw. Arme schlagen, hebt leicht ab | `abheben` |
| `schnappen`, `bellen`, `schnueffeln` | Tier-Gesten (gehen auch bei Menschen: rufen, schnuppern) | `ziel`, `anzahl` |
| `treiben` | nur die Schwebe-Haltung (für Figuren, die schon in der Luft sind) | `taumeln` |
| `offene_haende` | lässt die Fäuste sinken, beide Hände offen nach vorn (friedlich) | `weite` |
| `ueber_kopf_tragen` | trägt etwas Langes hoch über dem Kopf, Beine frei – mit `gehen_zu` (Riesensäge mit `"an": "max.haende"`) | – |
| `faust_an_brust` / `faust_heben` | Faust schützend vor der Brust / schnell hoch über den Kopf; beim Riesen (`anime_grollo`) mit `glut` Licht zwischen den Fingern | `hand`, `glut` |
| `hand_oeffnen` | Riese (`anime_grollo`): Arm nach vorn unten, Handfläche nach oben, die Säulen-Faust öffnet sich langsam (was darin liegt, als freies Requisit auf die Handfläche legen) | `neigung`, `warten`, `oeffnen`, `start` |

**Weitere Zustände:**

| Zustand | Wofür | wichtige Parameter |
|---|---|---|
| `schleichen_zu` | auf Zehenspitzen, geduckt | wie `gehen_zu` (Tempo 0.75) |
| `gleiten_zu` | Schlittschuhlaufen (auch Enten) | wie `gehen_zu` (Tempo 2.4) |
| `jagen` | rennt mit greifenden Armen hinterher | wie `rennen_zu` (hält 0.9 m vor Figuren) |
| `im_kreis_rennen` | rennt im Kreis um einen Mittelpunkt – zu zweit mit `versatz` 180 eine Verfolgungsjagd | `ziel`, `radius`, `runden`, `drehsinn`, `versatz` |
| `huepfen_zu` | große Hüpfer zum Ziel (Hase, Möbel) | `hoehe`, `weite`, `tempo` |
| `schweben` | hebt schwerelos ab (auch im Sitzen), dreht, taumelt, wippt | `hoehe` (Anstieg m), `aufstieg`, `drehen`, `taumeln`, `wippen` |
| `schweben_zu` | treibt schwerelos zu einem Ziel (Seifenblase) | `ziel`, `hoehe` (Endhöhe), `tempo`, `ausrichten` |
| `landen` | kommt herunter: `sanft` oder `plumps` (Puff); `wasser` = landet im Wasser | `ziel`, `hoehe`, `art`, `wasser` |
| `fliegen_zu` | fliegt im Bogen (Vogel flattert, `stil: superheld` waagrecht) | `ziel`, `hoehe`, `bogen`, `stil` |
| `paddeln_zu` | Hundepaddeln/Wassertreten – im Wasser oder durch die Luft | `ziel`, `wasser` oder `hoehe` |
| `schwimmen_zu` | Kraulen, flach auf dem Wasser | `ziel`, `wasser` (Freibad −0.12) |
| `versinken` | sinkt (Wasser, Treibsand), Arme hoch | `tiefe`, `weg` |
| `ausrutschen` | Beine fliegen hoch, landet auf dem Rücken (liegt danach) | `rutschen` |

Schwerelos (z. B. Schwerkraft fällt aus): `schweben` → `schweben_zu`/`paddeln_zu` (mehrmals) → `landen`.
Die Schwebe-Bewegung hängt an der Filmzeit, darum gehen diese Aktionen ohne Ruck ineinander über; jede
Schwebe-Aktion so lang machen, bis die nächste beginnt (`bis` auf deren Anfang). Sitzende schweben im
Sitzen (Schulbank), wer liegt, im Liegen. Ins Freibad: `landen` mit `"ziel": "wasser_mitte"` (Füße auf
dem Spot, bis zur Brust im Wasser) und danach `paddeln_zu` zu einem anderen `wasser_…`-Spot.
Requisiten (Stifte, Hefte, Pausenbrot, Ball) schweben dagegen mit **Effekten** (`schweben`, `bewegen` – Abschnitt 9);
ein Tier, das etwas „schnappt“, nimmt es mit `schnappen` + `halten` ins Maul.

Faustregeln für Bewegungen:
- Gehen ≈ 1.4 m/s, Rennen ≈ 3.6 m/s. Steht `dauer`/`bis` dabei, passt sich das Tempo an (Warnung, wenn
  das unnatürlich schnell wäre). Die Spots eines Orts liegen meist 3–10 m auseinander.
- `gehen_zu` zu einer Figur bleibt ≈ 1.25 m davor stehen (Kinder 1.0 m) und dreht sich zu ihr –
  ideal für Gespräche. Für Umarmungen `"abstand": 0.6`.
- Zum Hinsetzen erst `gehen_zu` zum Sitz-Spot, dann `hinsetzen` mit demselben Spot.
- Wer sitzt oder liegt, muss vor `gehen_zu`, `springen` usw. erst `aufstehen` (sonst Fehler).

---

## 8. Ausdrücke

Gesichter sind das Wichtigste – jede Reaktion gehört ins Gesicht. Wechsel werden in 0.22 s weich
überblendet. Setzen per Platzierung (`"ausdruck"`) oder als Aktion (`{"wer": "mia", "ausdruck": "wow", "von": "S03"}`).

| Ausdruck | | Ausdruck | |
|---|---|---|---|
| `neutral` | ruhig, leichtes Lächeln | `freude` | fröhlich |
| `lachen` | Augen ^^, Mund weit offen | `wow` | staunen, Mund „O“ |
| `traurig` | Mundwinkel runter | `weinen` | Tränenbäche |
| `wuetend` | Brauen tief, roter Kopf | `angst` | Kulleraugen, Schweißtropfen |
| `schock` | riesige Augen, „!“ | `verwirrt` | eine Braue hoch, „?“ |
| `schlafen` | Augen zu, „Zzz“ | `muede` | Augen halb zu |
| `zwinkern` | verschmitzt | `frech` | zwinkern + Zunge |
| `nachdenklich` | Blick nach oben | `idee` | Glühbirne über dem Kopf |
| `verliebt` | Herzaugen, Herzchen | `stern_augen` | Sternchenaugen, begeistert |
| `ekel` | grünlich, Zunge raus | `genervt` | Augen halb zu, schiefer Mund |
| `grinsen` | schief, selbstzufrieden | `stolz` | Augen ^^, breites Lächeln |
| `schuechtern` | rote Wangen, Blick weg | `schwindelig` | Spiralaugen, Sterne |
| `ko` | X-Augen, Sterne | `sternchenaugen` | Sternchenaugen + Staunemund |
| `jubel` | überglücklich, Mund weit auf | `kichern` | Augen ^^, kleiner Mund |
| `traenen_lachen` | lacht Tränen | `erleichtert` | „Puh!“, Schweißtropfen |
| `panik` | Kulleraugen, Mund auf, Schweiß, „!“ | `entsetzt` | starr, blass, Schattenstriche |
| `lecker` | Zunge leckt die Lippen | `fies` | Plan-Grinsen mit Zähnen |
| `gelangweilt` | Augen halb zu, Blick weg | `skeptisch` | eine Braue hoch („Ja, klar …“) |
| `peinlich` | knallrot mit Strichen, Schweiß | `schmollen` | beleidigte Schnute |
| `kuss` | Kussmund, Herzchen | `vertraeumt` | Blick nach oben, Glitzer |
| `unschuldig` | Glitzer-Kulleraugen („Ich war’s nicht!“) | `den_traenen_nah` | Tränentropfen, Wellenmund |
| `rasend` | knallrot, Wutader, Zähne | `entschlossen` | Brauen tief, fester Blick |
| `konzentriert` | Zungenspitze im Mundwinkel | `hochnaesig` | Augen zu, Nase hoch |
| `frieren` | blau, klappernde Zähne | `heiss` | rot, Zunge raus, Schweiß überall |
| `erschoepft` | Augenringe, Mund auf | `gaehnen` / `pusten` | Gähnen / dicke Backen |

Auch als englische Namen und Synonyme: `ueberrascht` = `wow`, `schreck` = `schock`, `happy`, `sad` … (KATALOG).
Blinzeln passiert automatisch. Wer spricht, bekommt `reden` (Mund bewegt sich).

Lesbarkeit: Gesichter sind auch dann noch klar, wenn der Kopf nur 8–12 % der Bildhöhe hat (`halbtotale`);
für feine Ausdrücke (`skeptisch`, `gelangweilt`, `hochnaesig`, `konzentriert`) lieber `nah` oder `gross` nehmen.

---

## 9. Effekte (`effekte`)

```json
"effekte": [
  { "typ": "funkeln", "an": "kuchen", "von": "S01", "bis": "S03" },
  { "typ": "konfetti", "an": "mia", "von": "S07" },
  { "typ": "puff", "an": "opa.kopf", "von": "S03+0.25", "staerke": 0.6 }
]
```

Felder: `typ`, `von`, `bis` **oder** `dauer`, `an` (Figur, `figur.teil`, Requisit, Spot) **oder**
`pos` [x, y, z], dazu die Parameter des Effekts (Farbe, Anzahl, Stärke – KATALOG → Effekte).
Ein Effekt gehört zu seiner Szene: Läuft `bis`/`dauer` über das Szenenende hinaus, wird er beim
Schnitt abgeschnitten (Warnung beim Prüfen) – dann `"bis": "S05"` auf den Beginn der nächsten Szene setzen.

| Effekt | Wofür |
|---|---|
| `funkeln` | Glitzer: Magie, etwas ist besonders |
| `leuchten` | Ziel strahlt (Licht + Lichthof): Wunder, Erkenntnis |
| `konfetti` | Party, Gewinn, Geburtstag |
| `herzen` | verliebt, Danke |
| `sterne` | Treffer, Erfolg, Aha |
| `puff` | Rauchwölkchen: Plopp, Aufprall, Niesen |
| `tempo_linien` | Comic-Geschwindigkeit hinter einer rennenden Figur |
| `regen`, `schnee` | Wetter um die Kamera (mit Licht `sturm` bzw. `nacht`) |
| `magie` | Zauberwirbel, der sich um das Ziel hochdreht (Verwandlung, Zauberspruch) |
| `lichtblitz` | greller Blitz mit Strahlen am Ziel (Erleuchtung, Wunder, Foto) |
| `regenbogen` | Regenbogen wächst über dem Ziel (Happy End) – `radius` |
| `frost` | Eis breitet sich über Boden/Wasser aus und bleibt liegen (Teich friert zu) – `radius`, `tiefe` |
| `kaelte` | Kältenebel und Glitzerflocken (offener Kühlschrank, Tiefkühltruhe) |
| `platsch` | Wasser spritzt, Ringwellen (jemand landet im Wasser) |
| `blasen` | Seifenblasen steigen auf |
| `rauch`, `staubwolke` | Rauch-/Dampfsäule bzw. Staub beim Bremsen/Landen |
| `wind` | Windlinien und Blätter fliegen quer durchs Bild – `richtung` |
| `noten` | Musiknoten steigen auf (Eiswagen-Melodie, Singen) |
| `muenzen` | Goldmünzen regnen herab (Gewinn, „bezahlt hat Papa“) |
| `feuerwerk` | Raketen platzen in Funkenkugeln (am schönsten bei Licht `nacht`) |
| `bewegen`, `oeffnen`, `schweben` | Requisiten fahren, öffnen sich, schweben (Abschnitt 9a) |
| `leine` | Leine von einer Hand (`an`: `"oma.hand_rechts"`) zu einem Tier/Möbel-Haustier (`zu`), hängt durch und folgt beiden |
| `aura` | Kraft-Aura: goldene Flammen-Hülle um eine Figur, auch bei Tag gut zu sehen – `farbe`, `"wachsen": 1.6` (Kraft steigt), `staerke`; `"an": "leo"` |
| `aufladen` | Energie sammeln: Lichtstreifen fliegen ins Ziel, eine Kugel wächst und entlädt sich **genau bei** `bis` – `"an": "leo.hand_rechts"`, danach `strahl` oder `schockwelle` |
| `strahl` | Energie-Strahl von `an` (`"leo.hand_rechts"`) zu `zu` (Figur, Requisit, Spot, Punkt), folgt beiden – `farbe`, `dicke`; dazu die Aktion `zeigen` mit demselben Ziel |
| `schockwelle` | Druckwelle über den Boden mit Staub – `radius`, `farbe` (heißt im Katalog `anime_druckwelle`) |
| `eis_zacken` | Zacken schießen aus dem Boden, rundherum oder als `"form": "reihe"` in eine `richtung` – Eis, Kristall oder Stein je nach `farbe` |
| `plus_eins` | „+1“ (oder kurzer Text) ploppt über dem Kopf auf und steigt hoch: Kraft gesammelt, Punkt gewonnen – `anzahl`, `takt`, `hochzaehlen` (+1, +2, +3); `"an": "leo.oben"` |
| `zahlen` | Kraft-Zähler über dem Kopf: `"start": 7, "ende": 99, "vor": "POWER "` zählt hoch (oder herunter, z. B. Alter) und leuchtet am Ziel auf; `"an": "leo.oben"`. Über dem Kopf muss Platz sein: `totale`, oder `halbtotale` mit `"bild_y": 0.5` |
| `lichtstrahl` | weicher Lichtstrahl vom Himmel auf einen Punkt (`an`/`pos`): wächst von oben herab (`aufbau`), Staub im Licht, Lichtfleck am Boden – `farbe` (rot `"#e0403a"` für den Brief der Götter), `radius`; `"boden": false` endet er in der Luft (z. B. an einem schwebenden Brief) |
| `baum_faellt` | ein Requisit `waldbaum` wird gefällt: neigt sich, kippt immer schneller um den Stumpf (`fallrichtung` des Baums) und kracht nach `aufprall` Sekunden ins Gras – Staub/Ton beim Aufschlag selbst dazulegen |
| `gedankenbild` | Denkblase über einer Figur mit einem einfachen Bild: zeigt ohne Worte, was jemand sich wünscht – `bild` (`krone`, `eiskrone`, `see`, `tropfen`, `blume`, `sternblume`, `herz`, `stern`, `mond`, `pizza`, `blitz`, `frage`, `haus`), `"an": "leo.gesicht"`, `min_bild` (Größe im Bild, 0.44 = gut lesbar), `versatz` [rechts, hoch] |
| `riesentropfen`, `tropfen_platzt`, `weltallgesicht` | der große Wassertropfen und das Gesicht des Weltalls (Abschnitt 9b) |
| `traenenbogen` | Freudentränen in zwei hohen Bögen aus den Augen in ein Ziel über dem Kopf (Abschnitt 9d) – `"an": "opa.gesicht"`, `ziel`, `weite`, `hoehe` |

---

## 9a. Requisiten bewegen, öffnen, schweben lassen

Drei Effekte verändern ein **vorhandenes Requisit** der Szene (Parameter `requisit` bzw. `requisiten`
= ID). Zwischen `von` und `bis` läuft die Bewegung, danach **bleibt** das Ergebnis bis zum Szenenende
(Wagen steht am Ziel, Tür bleibt offen, Stifte bleiben in der Luft).

```json
"requisiten": [
  { "id": "eiswagen1", "typ": "eiswagen", "spot": "eiswagen_platz" },
  { "id": "kuehl1", "typ": "kuehlschrank", "spot": "kuehlschrank_ecke", "inhalt": "eis" },
  { "id": "stift1", "typ": "stift", "spot": "tisch_5" }, { "id": "heft1", "typ": "heft", "spot": "tisch_5" }
],
"effekte": [
  { "typ": "bewegen", "requisit": "eiswagen1", "nach": [-12, 0, 0.5], "von": "S12", "bis": "S13" },
  { "typ": "noten", "an": "eiswagen1", "von": "S12" },
  { "typ": "oeffnen", "requisit": "kuehl1", "von": "S17~Eis", "dauer": 0.5 },
  { "typ": "schweben", "requisiten": ["stift1", "heft1"], "von": "S05", "dauer": 1.2, "hoehe": 0.9 }
]
```

| Effekt | Wirkung | wichtige Parameter |
|---|---|---|
| `bewegen` | fährt/rollt/hüpft/fliegt zum Punkt `nach`; Fahrzeuge drehen dabei die Räder | `nach` [x, y, z], `bogen` (m), `huepfer` + `huepfhoehe`, `ausrichten`, `drehen` (Überschläge), `kreiseln`, `wackeln`, `verlauf` |
| `oeffnen` | Tür/Deckel/Klappe auf (federt nach); `"zu": true` schließt | `zu`, `weit` (0–1), `federn` |
| `schweben` | heben ab, schweben auf und ab, taumeln; mit `treiben` fliegen sie davon | `hoehe`, `wackeln`, `drehen`, `versatz` (s zwischen den Requisiten), `treiben` [m/s] |

- Öffnen können: `kuehlschrank`, `toaster` (Toast springt), `schrank`, `waschmaschine`, `tiefkuehltruhe`
  (Glasdeckel gleitet), `karton`, `schatztruhe`, `aufzugtuer`, `roter_brief` (Klappe mit Siegel schwingt nach
  hinten, die Karte mit `text` gleitet heraus). Den Grundzustand setzt der Parameter `offen`. Die `goetterhand`
  wechselt mit `oeffnen` von `haltung` zu `haltung2` (z. B. `offen` → `formen`; Grundzustand: `wechsel`). Ein
  `waldbaum` mit `"wuchs": 0` wächst mit `oeffnen` federnd aus dem Boden (der Wald wächst nach, gestaffelt).
- Mehrere Bewegungen desselben Requisits nacheinander: in zeitlicher Reihenfolge eintragen – die zweite
  startet dort, wo die erste aufgehört hat.
- **Die Kamera folgt einem bewegten Requisit nicht** (sie wird vor den Effekten berechnet): auf die
  verfolgende Figur zielen, eine feste Ansicht (`"ansicht": "quer"`) oder `pos`/`blick` benutzen.
- Figuren schweben mit der **Aktion** `schweben`; der Effekt `schweben` ist nur für Requisiten.
- Ein Teich friert live zu: `{ "typ": "frost", "an": "teich_mitte", "radius": 6.2, "tiefe": 3.8, "von": "S09" }`
  im Ort `park` (oder gleich `"ort": {"name": "park", "teich": "eis"}` für eine schon gefrorene Szene).

---

## 9b. Weltall, Riesentropfen und das Gesicht des Himmels

Bauteile aus Film 040 („There's Only One Drop of Water in Space“), überall nutzbar:

```json
"ort": "weltall",
"requisiten": [
  { "id": "tropfen", "typ": "riesentropfen", "groesse": 2.4, "pos": [0, 4.8, 0] },
  { "id": "gesicht", "typ": "weltallgesicht", "groesse": 7, "pos": [0, 38, -60] }
],
"effekte": [
  { "typ": "riesentropfen", "requisit": "tropfen", "von": "S10~boiled", "kochen": 1, "hitze": 1, "dampf": 36, "ein": 0.8, "bleibt": true },
  { "typ": "riesentropfen", "requisit": "tropfen", "von": "S11", "eis": 1.25, "frost": 1, "federn": true, "ein": 0.4, "bleibt": true },
  { "typ": "weltallgesicht", "requisit": "gesicht", "was": "blinzeln", "zu": "augen", "von": "S13", "dauer": 1.05 },
  { "typ": "tropfen_platzt", "requisit": "tropfen", "von": "S20~burst", "blitz": 0.45 }
]
```

| Teil | Was | wichtige Parameter |
|---|---|---|
| Requisit `riesentropfen` | schwebender Wassertropfen (`groesse` = Radius in m, Mitte liegt einen Radius über `pos`) | Farben, `leuchten`; Zustände wie im Effekt |
| Effekt `riesentropfen` | verändert ihn über die Zeit, mehrere Zustände auf einmal | `wackeln`, `kochen`, `hitze`, `frost`, `eis`, `dehnen`, `taille`, `traene`, `klein` (je 0–1), `ein` (s), `federn`, `dampf`, `bleibt` |
| Effekt `tropfen_platzt` | er platzt in viele Tropfen, die im All schweben – mit `zeitlupe` der große Moment | `blitz` (0.45 reicht), `tempo`, `bremsen`, `anzahl` |
| Requisit `weltallgesicht` | zwei stille Monde am Himmel, die in Wahrheit Augen sind; Sterne formen Brauen und Mund | `zustand` (`monde`, `augen`, `traurig`, `froh`, `staunen`, `zu`), `glanz`, `hof`, `abstand` |
| Effekt `weltallgesicht` | `"was"`: `blinzeln` (danach Zustand `zu`), `zustand` (weicher Wechsel), `zwinkern` (`seite`), `blick` ([x, y]) | `zu`, `dauer`, `blick`, `seite` |
| Extra `waschmaschinenrakete`, `glashelm` | Kind fliegt in einer Waschmaschine, Gesicht im Helm bleibt sichtbar – mit `schweben` oder `schweben_zu` (`"wippen": 0, "taumeln": 0` = ruhig) | `"extras": ["waschmaschinenrakete", "glashelm"]` |
| Requisit `topfblume`, `blumenbeet` | Blume in der Teekanne bzw. ganzer Garten; blühen mit dem Effekt `oeffnen` auf | `form` (`rund`, `stern`), `leuchten`, `offen`; Beet: `breite`, `tiefe`, `anzahl`, `freihalten` [[x, z, Radius]] |
| Requisit `strohhalm` | langer Halm mit Schleife (Mundstück am Ursprung) | `laenge`, `schleife` |

- **Große Dinge weit weg:** Beim Gesicht des Himmels liegt der Blickpunkt 60 m entfernt. Ohne eigenes
  `"bewegung"` fährt die Kamera dann mehrere Meter – bei eigenen Punkten immer `"bewegung": "statisch"`
  dazuschreiben (die Fahrt kommt von `pos_ende`/`blick_ende`).
- Helles Eis, Schnee und Denkblasen überstrahlen leicht: immer ein Probebild ansehen (`--bild`).
- In jeder neuen Szene fängt der Tropfen wieder rund an: Soll er gleich gekocht oder als Träne zu sehen sein,
  den Effekt mit `"ein": 0.03, "bleibt": true` am Szenenanfang wiederholen.

---

## 9c. Der Mond als Figur, Spielbrett, Schornstein und Besen

Bauteile aus Film 076 („I Challenged the Moon for One More Day…“), überall nutzbar:

```json
"figuren": {
  "mond":   { "koerper": "himmelswuerfel" },
  "mond_g": { "koerper": "himmelswuerfel", "groesse": 2 }
},
"szenen": [{
  "licht": "vollmondnacht",
  "ort": { "name": "garten_haus", "wolken": 0 },
  "requisiten": [
    { "id": "kamin", "typ": "schornstein", "pos": [1.5, 4.2, -5.8], "schief": 0.3 },
    { "id": "b1", "typ": "besen", "an": "nia.hand_rechts" }
  ],
  "aktionen": [
    { "wer": "mond", "was": "schubbern", "von": "S07~dance", "bis": "S07.ende" },
    { "wer": "nia", "was": "schrubben", "hand": "rechts", "hoch": 2.05, "von": "S22", "bis": "S23" },
    { "wer": "mond", "ausdruck": "schaut_links", "von": "S12~left" }
  ]
}]
```

- **Der Mond** steht nicht, er schwebt: `pos` ist die Mitte seiner Unterseite. Er hat keine Arme – Gesten, die
  auf den ganzen Körper wirken, gehen (`hopsen`, `brummen`, `drehen`, `schweben_zu`, `schubbern`); Mütze und
  Bommel schwingen nach. `"mond.ruecken"` ist ein Ziel (für `zeigen`, `anschauen`, Kamera): die Mitte des Juckflecks.
- **`schaut_links` / `schaut_rechts`** (vom Zuschauer aus): das ganze Gesicht wandert mit. Bei Nahaufnahmen
  höchstens 5° dazu `drehen`, sonst rutscht ein Auge aus dem Bild. Geht mit allen Figuren.
- **`besen`**: Kinder 0.9–1.1 m vor die Fläche stellen, dann treffen die Borsten; `hoch` 2.05 = Fleck in 2 m
  Höhe, 2.6 = bis 2.6 m. Beide Hände voll? Kamera mindestens 2.4 m weg, sonst sind die Besenköpfe abgeschnitten.
- **`schornstein`**: `schief` 0–1, `luecke` + `luecke_seite` (die fehlenden Ziegel sind so groß wie der Brocken im
  Mondrücken), kippt mit dem Effekt `oeffnen`. So tief setzen, dass er im Dach steckt.
- **`spielbrett`** liegt auf dem Tisch (`pos` y = Tischhöhe + 0.002), Felder alle 8.8 cm, Steine (`spielstein`)
  4 cm höher; `"dame": true` = doppelter Stein.
- Geräusche kommen von selbst: `schubbern` und `schrubben` kratzen, `brummen` schnurrt.

---

## 9d. Teich-Monster (Kappa), Sumo-Ring, Tablett und Gurke

Bauteile aus Film 085 („Our Pond Monster Never Loses at Sumo…“), überall nutzbar. Der Kappa ist ein normaler
Erwachsener in Grün, 1.55-mal so groß:

```json
"figuren": {
  "kappa": { "alter": "erwachsen", "groesse": 1.55, "haut": "#5fb98a", "oberteil": "#5fb98a", "aermel": "keine",
             "haare": "haarkranz", "haarfarbe": "#5d6b2f", "unterteil": "badehose", "hose": "rot", "schuhe": "#5fb98a",
             "extras": ["schnauzbart", "kopfschale", "kappa_panzer", "mawashi"] },
  "sam":   { "alter": "kind", "extra_farbe": "orange", "extras": ["kappe_hoch"] }
},
"szenen": [{
  "requisiten": [
    { "id": "ring", "typ": "sumoring", "pos": [0, 0, 2.9] },
    { "id": "tab", "typ": "tablett", "an": "sam.haende", "kippen": 40 }
  ],
  "aktionen": [
    { "wer": "kappa", "was": "verbeugen_tief", "tiefe": 1.1, "haende": "seite", "von": "S12~he", "bis": "S13" }
  ],
  "effekte": [{ "typ": "traenenbogen", "an": "kappa.gesicht", "von": "S22", "bis": "S23" }]
}]
```

- **Schalen auf dem Kopf** (`extras`): `kopfschale` (voll), `kopfschale_leer`, `kopfschale_deckel`, `kopfschale_klein`
  (Kinder, Menschen), `becher_kopf` (Farbe `extra_farbe`). Das Wasser kippt starr mit – „kein Tropfen läuft aus“.
  Wechselt etwas (Deckel weg, Schale leer), zwei Figuren mit gleichem Aussehen anlegen und mit `sofort_weg` /
  `sofort_da` im selben Moment tauschen.
- **`verbeugen_tief`** (rad): `tiefe` 0.6 höflich · 1.25 tief · 1.8 Nase am Boden; `nicken` negativ = der Kopf schaut wieder
  hoch. `haende`: `seite`, `deckel`, `boden`, `ruecken`, `schale` (beide am Hut), `tablett`, `stups`. Beginnt der Schnitt mitten
  in der Verbeugung, `gebeugt` mit denselben Werten nehmen (kein erneutes Einschwingen).
- **`tablett`**: `kippen` (zur Seite) und `vor` in Grad, `glaeser` 0–5; die Limonade bleibt im Glas.
- **`kappe_hoch`** sitzt verdächtig hoch (darunter steckt etwas); `hut_lose` (`kappe`, `sonnenhut`, `deckel`, `schale`) ist ein
  einzelner Hut zum Wegfliegen – mit dem Effekt `bewegen`.
- **`gurke`**: `bisse` 0–3 macht sie kürzer; Geräusch für den Biss: `knusper` (über die Korrektur-Datei).

---

## 9e. Kampf, Grusel, Sagen und Meme-Fenster

Bauteile aus den Filmen 093–096 (Affenkönig, Gott des Zorns, „Never Whistle“, „Minus One“), überall nutzbar. Alle
Schalter mit Werten stehen im KATALOG; hier steht, **wie man sie zusammensetzt**.

**Kampf-Bauplan** (vier Einstellungen, zusammen 2–4 s; für 15–25 s Kampf mehrfach, jedes Mal größer):

| Einstellung | Bausteine |
|---|---|
| 1 Ansturm (0.5–0.9 s) | Aktion `blitzschritt` (`ziel`, `hoehe`, `bogen`) + `anime_ausholen`, Effekt `anime_tempolinien` |
| 2 Treffer (0.7–1.2 s) | `anime_schlag`/`anime_drehschlag`; Effekt `manga` 0.18–0.26 s mit `wechsel: 6`, **danach** `anime_aufprall` (≈ 0.25 s später) und `anime_druckwelle`; der Getroffene bekommt `weggeschleudert` |
| 3 Konter | `sofort_weg` / `sofort_da` hinter dem Gegner, `zurueckrutschen` (`arme`: `block` oder `bremsen`), `abschirmen` |
| 4 Trümmer | `wuerfel_zerfall` mit `pos` oder `objekt` (zerlegt ein Requisit), `staubwolke`, `anime_risse` |

- `manga` macht das ganze Bild kurz schwarz-weiß (höchstens 4–5-mal je Film, höchstens 4 weiße Blitze, 3 Zeitlupen).
- `anime_druckwelle` nachts mit `staerke` ≤ 0.6 und dunklem `staub`, sonst wird das Bild weiß; `rauch`, `puff` und `wind`
  sehen vor Gesichtern wie weiße Bälle und Striche aus.
- **`landen`**: `hoehe` ist die Höhe **am Ziel**. Für einen Sturz die Figur hoch hinstellen (`"pos": [0, 9, 2]`) und
  `"ziel": [0, 0, 2], "hoehe": 0` angeben. `blitzschritt` und `weggeschleudert` halten es genauso.
- Fliegt oder schwebt jemand aufrecht: `schweben_zu` mit `"ausrichten": false, "drehen": 0`.
- **`muenzsturm`**: `geschosse` (von `pos` nach `zu`, `luecke` = freier Kreis um das Ziel – der Sturm macht einen Bogen um jemanden),
  `wirbel`, `fontaene`. Münzen nah an der Kamera werden riesig: `groesse` 0.09–0.12.
- `pfeifwelle` (Schallringe), `laserblick`, `goldfaden` (leuchtende Schnur von einer Figur zu `zu`) brauchen `an` oder `pos` und `zu`.

**Meme-Fenster** – Effekt `meme`, liegt immer vor dem Bild (Bild-Anteile 0–1 von links und oben):

```json
{ "typ": "meme", "stil": "label",  "text": "DAMAGE: 0", "bild_y": 0.71, "von": "S12", "bis": "S13" }
{ "typ": "meme", "stil": "system", "text": "HEAVEN OWES YOU: 1|Take it back. Once.", "text2": "ABILITY UNLOCKED", "balkenfarbe": "#7dff8a", "bild_y": 0.72, "breite": 0.92, "von": "S34", "bis": "S35" }
{ "typ": "meme", "stil": "balken", "text": "COURAGE", "start": 2, "ende": 9, "zaehlzeit": 1.4, "von": "S29", "bis": "S30" }
```

`stil`: `label` (Aufkleber-Schrift), `system` und `fenster` (Kästen, `nacht: true` = dunkel, `knoepfe: "YES|NO"`), `erfolg`, `quest`,
`chat`, `tasten`, `balken`, `zaehler`. Plätze, an denen nichts verdeckt wird: `bild_y` 0.10–0.17 oder 0.70–0.72 (dazwischen stehen Gesichter
und Untertitel). Zwischen zwei Fenstern mindestens 0.25 s Pause.

**Zahl über dem Kopf** – Requisit `kopfzahl` mit `"an": "figur.kopf"`: fester `text` oder Zähler (`von_zahl`, `bis_zahl`, `start`, `dauer` in
Film-Sekunden, `farbe` → `farbe2`). **Riesen**: Körper `himmelsriese` (`faktor` 1–30) macht aus jeder Mensch-Figur einen Riesen,
`eintreiber` ist der Münzen-Riese (`groesse` 1 = 3.8 m; Gesten `gebeugt`, `muenze_drehen`), `muenzhand` seine große Hand für Nahaufnahmen (`lage`: `offen`,
`schlag`, `kante`; Effekt `oeffnen` schließt die Finger).

**Grusel**: Orte `gruselstadt` und `gruseldaecher` (`uhrzeit` 0–12), Licht `gruselabend`, `gruselnacht`, `schreckdunkel`; Körper `pfeifer`; Requisiten `mondauge`,
`nachthand`, `schuhpaar`, `regeltafel`, `langhand`. Gesten setzen ihr eigenes Gesicht – wer dabei gruselig bleiben soll, bekommt
`"ausdruck": "leer"` direkt an der Aktion.

**Sagen**: Körper `affe` und `asura` (drei Gesichter, sechs Arme), Kleidung aus `sagenkleidung.js` (Rüstungen, Kronen, Roben), Orte `blumenberg`, `wasserfallhoehle`,
`meistertempel`, `himmelsreich`, `himmelsweite`, `riesenmeer`, `asurapalast`, `drachenpalast`, `totenamt`; Requisiten `goldstab`, `reitwolke`, `goetterhand`, `heer`, `seelenbuch`.
Götter und Buddha nur als Licht, Hand oder Stimme zeigen, nie als Witzfigur.

- Anker `figur.fuesse` (für Effekte am Boden) gibt es neben `kopf`, `gesicht`, `hand_rechts`, `hand_links`, `haende`.
- Höchstens fünf helle Punktlichter (`leuchten`, `lichtblitz`, Laternen) wirken gleichzeitig; weitere bleiben dunkel.
- In kleinen Räumen bleibt die Kamera im Zimmer: Küche x ±3.05, z ±2.65 · Kinderzimmer x ±2.65, z ±2.35. Figuren deshalb nach hinten stellen
  (Küche z ≈ −0.5, Kinderzimmer z ≈ −0.8) und `fov` 46–54 nehmen.

---

## 10. Einstellungen und Kamera (`einstellungen`)

Eine Einstellung = ein Kamerablick von `von` bis zur nächsten Einstellung. Die erste Einstellung
einer Szene beginnt mit der Szene (kein `von`), jede weitere braucht `von`.

```json
"einstellungen": [
  { "kamera": "totale" },
  { "von": "S02", "kamera": { "preset": "gross", "ziel": "mia" } },
  { "von": "S03", "kamera": { "preset": "nah", "ziel": "opa", "bewegung": "ranfahren" }, "uebergang": "weissblitz" },
  { "von": "S03~Fenster", "kamera": { "ansicht": "fenster" } }
]
```

`kamera` ist ein Preset-Name (`"nah"`), ein Ansichtsname des Orts (`"fenster"`) oder ein Objekt:

| Feld | Bedeutung |
|---|---|
| `preset` | Bildgröße (Tabelle unten) – **oder** |
| `ansicht` | feste, schön gebaute Kamera des Orts (KATALOG → Orte → Ansichten) – **oder** |
| `pos` + `blick` | freie Kamera: Position [x, y, z] und Blickziel (Ziel oder Punkt); dazu `pos_ende`/`blick_ende` für eine Fahrt, `fov` |
| `ziel` | wen/was das Preset zeigt: Figur, `figur.teil`, Requisit, Spot, Punkt – oder eine Liste von Figuren (`["mia", "opa"]` = beide im Bild). Ohne: erste Figur der Szene; `totale` ohne Ziel = Totale des Orts. |
| `ziel2` | bei `ueber_schulter`: wen man über die Schulter von `ziel` sieht |
| `bewegung`, `staerke` | Kamerabewegung (Tabelle unten), Stärke 1 = normal; ohne Angabe ein kaum merkliches Heranfahren (≈ 6 %) |
| `winkel` | seitlich um das Motiv drehen (Grad, + = zur linken Seite der Figur). Ohne: automatisch. |
| `hoehe` | Kamera höher/tiefer (Meter) |
| `abstand` | Faktor (0.8 = näher, 1.3 = weiter) |
| `bild_y` | wo das Motiv senkrecht sitzt (0 = oben, 1 = unten); Gesichter 0.25–0.42 |
| `fov` | Bildwinkel in Grad (kleiner = Tele, flacher Hintergrund) |
| `folgen` | `false` = Kamera folgt dem Motiv nicht (Figur läuft aus dem Bild) |
| `freie_sicht` | `false` = keine automatische Ausweichbewegung (Standard: an) |
| `wackeln` | Handkamera 0–1 (Standard 0) |
| `unschaerfe` | `true` oder 0–1: Hintergrund unscharf (Tiefenschärfe; kostet Renderzeit) |
| `easing` | Verlauf der Bewegung: `reinraus` (Standard), `linear`, `rein`, `raus`, `sanft` |

### Presets (Bildgrößen für Hochformat)

| Preset | Was man sieht | Wann |
|---|---|---|
| `totale` | ganzer Ort, Figuren klein (ohne `ziel`: die gebaute Totale des Orts) | Szenenanfang, Hook „In dieser Stadt …“, Ortswechsel |
| `halbtotale` | ganze Figur mit viel Umgebung | Ankommen, Gehen, wer ist wo |
| `amerikanisch` | ganze Figur formatfüllend | Gesten mit dem ganzen Körper, zwei Figuren nebeneinander |
| `nah` | Kopf bis Knie | Sprechen mit Händen, Reaktionen (häufigste Einstellung) |
| `gross` | Kopf füllt ¾ der Bildbreite | starke Gefühle, Pointe, Schreck |
| `detail` | Augen oder ein Gegenstand ganz nah | Hinweis, Überraschung, Requisit zeigen |
| `vogel` | steil von oben | Überblick, Figur wirkt klein/verloren |
| `frosch` | vom Boden nach oben | Figur wirkt riesig, heldenhaft, bedrohlich |
| `ueber_schulter` | über die Schulter von A auf B | Gespräch, Konfrontation |

**Die Richtung plant die Engine selbst** (einmal pro Einstellung): Die Kamera steht vor dem Gesicht
der Figur (bei laufenden Figuren vor ihnen – sie laufen auf die Kamera zu), leicht seitlich zur
Vorderseite des Orts hin, und sucht automatisch eine **freie Sicht**: Steht etwas zwischen Kamera und
Motiv (eine andere Figur, ein Baum, das Sofa, eine Lampe) oder füllt etwas den Vordergrund, dreht sie
weiter um das Motiv. In Räumen bleibt sie zwischen den Wänden. Dauerhaft gilt die Richtung für die
ganze Einstellung; die Kamera folgt dem Motiv nur in der Position. Wer es genau will: `winkel`
setzen (dann gilt dieser Winkel, solange die Sicht frei ist) oder `"freie_sicht": false`, oder eine
`ansicht`/freie Kamera nehmen.

**Gespräche:** Zwei Figuren, die sich genau anschauen, sieht man von der Seite nur im Profil. Besser
(wie auf der Bühne): Körper halb zur Kamera drehen (`"richtung": 30` bzw. `-30`) und mit
`"blick": "opa"` den Kopf zum Partner. Dann klappen `nah` auf jede Figur, `ueber_schulter` und die
Zweier-Einstellung `{"preset": "amerikanisch", "ziel": ["mia", "opa"]}`.

### Bewegungen

| Bewegung | Wirkung |
|---|---|
| `leicht_ran` | kaum merklich heran (≈ 6 %) – Standard |
| `statisch` | völlig still |
| `ranfahren` / `rausfahren` | deutlich heran (Spannung, Gefühl) / weg (Enthüllung, Ende) |
| `schnell_ran` | ruckartiger Zoom in 0.3 s (Comedy, Schreck) |
| `kreisen_links` / `kreisen_rechts` | um das Motiv herum (≈ 32°) |
| `fahrt_links` / `fahrt_rechts` | seitliche Fahrt |
| `schwenk_links` / `schwenk_rechts` | Kamera dreht sich |
| `kran_hoch` / `kran_runter` | steigt / sinkt |
| `zoom_rein` / `zoom_raus` | optischer Zoom |
| `kippen` | schräg kippen (Chaos) |
| `wackeln` | kräftige Handkamera (Erdbeben, Gefahr) |

### Übergänge (`uebergang` einer Einstellung) und Ende

Der Übergang gehört zum Schnitt **in** diese Einstellung: `"uebergang": "weissblitz"` oder
`{"art": "schwarzblende", "dauer": 0.8}`.

| Übergang | Wann |
|---|---|
| `schnitt` | Standard – fast immer |
| `weissblitz` | Wunder-Moment, Magie, „Was wäre wenn …“ (höchstens 4 pro Video) |
| `weissblende` | Traum, Erinnerung, Magie (weich über Weiß) |
| `schwarzblende` | „später“, großer Ortswechsel |
| `ueberblendung` | weiche Überblendung (Zeit vergeht) |

Am Filmende: `"ende": {"uebergang": "schwarzblende", "dauer": 0.6}` (blendet in den letzten 0.6 s ab).

### Zeitlupe (`zeitlupe` einer Einstellung)

Für den größten Moment der Geschichte (der Fang, der Sprung, der Treffer) – höchstens 3 pro Video:

```json
{ "von": "S12", "kamera": { "preset": "halbtotale", "ziel": "leo", "bewegung": "umkreisen" },
  "zeitlupe": { "bei": "S12~catches", "dauer": 1.2, "tempo": 0.3 } }
```

| Feld | Bedeutung |
|---|---|
| `bei` | der Moment, um den es geht (Anker wie überall) – er kommt **genau** zu dieser Zeit. Ohne: Mitte der Einstellung |
| `dauer` | so lange läuft es langsam (0.4–3 s, Standard 1.2) |
| `tempo` | 0.1 (fast eingefroren) bis 0.8 (kaum langsamer), Standard 0.3 |

`"zeitlupe": true` nimmt die Standardwerte. Langsam wird die ganze Welt (Figuren, Dinge, Effekte, Regen, Licht); Kamera,
Blenden, Untertitel und Stimme laufen normal weiter – eine ruhig kreisende Kamera sieht dabei am besten aus. Vor und nach
der Zeitlupe läuft die Welt etwas schneller (höchstens doppelt), damit am nächsten Schnitt alles wieder stimmt. Darum
braucht die Einstellung etwas Platz: am besten 2–3.5 s lang (die Prüfung warnt, wenn die Welt am Schnitt springen würde).
Die Geräusche kommen automatisch dann, wenn man das Ereignis sieht, dazu ein tiefer Wusch am Anfang der Zeitlupe
(abschalten: `"aus": ["effekt:zeitlupe@*"]` in der `.toene.json`).

---

## 11. Faustregeln (gemessen am Vorbild-Format)

1. **Hook in der ersten Sekunde:** Das erste Bild zeigt sofort das Verrückte (der fliegende Kuchen,
   der Kühlschrank mit Leine) – kein Vorspann, keine leere Totale ohne Pointe. Erster Schnitt nach
   1–2 s (Warnung ab 2.6 s).
2. **Neuer Blickwinkel alle 1.5–3 s**, im Mittel ≈ 1.6 s; nie länger als 4 s (Warnung). Bei Gefahr
   und Action kürzer (0.7–1 s), nach dem Höhepunkt einmal 2.5–3.5 s halten.
3. **Schnitt auf Satzenden** (oder Kommas/Schlüsselwörter): `"von": "S05"`, `"von": "S05~Kuchen"`.
4. **Jeden Satz wörtlich zeigen.** Was gesagt wird, ist im Bild – am besten mit einer Aktion genau
   auf dem Wort (`"von": "S04~springt"`).
5. **Gesichter im mittleren Band** (bild_y 0.25–0.42), nicht genau hinter dem Ein-Wort-Untertitel
   etwas unterhalb der Mitte (≈ 0.58). Die Presets machen das schon richtig – `bild_y` nur ändern,
   wenn nötig. Kleine wichtige Details (Text, Requisit) nicht in die Bildmitte unten legen.
6. **Mischung der Bildgrößen:** ≈ ¼ weit (totale/halbtotale), ⅓ nah, ⅙ amerikanisch, ⅛ gross,
   ⅒ detail, selten ueber_schulter/vogel/frosch. Nie zweimal hintereinander dieselbe Größe auf
   dieselbe Figur.
7. **Weißblitz für Wunder-Momente** (höchstens 4), sonst harte Schnitte.
8. **Licht erzählt mit:** Hook goldene_stunde, Alltag tag/innen_gemuetlich, Gefahr daemmerung oder
   sturm, Gefühl nacht.
9. **Starkes letztes Bild:** Pointe groß (gross/detail), 2–3 s halten, `ende` mit `schwarzblende`.
   Schön, wenn es den Anfang aufgreift.
10. **Ansehen statt raten:** `--vorschau` nach jeder Änderung; verdeckte oder leere Bilder sofort fixen
    (anderes Preset, `winkel`, `ansicht`, Figuren umstellen).

---

## 12. Vollständiges Beispiel

`studio/drehbuecher/000-demo.json` (Zeiten: `studio/anim/tests/daten/000-demo.zeiten.json`,
Sprechtext: „Opas Kuchen kann fliegen. Mia traut ihren Augen nicht. Dann niest Opa, und der Kuchen
saust zum Fenster hinaus! Draußen landet er genau vor Mias Füßen. Und Opa? Der backt schon den nächsten.“).

```json
{
  "format": "rryum-drehbuch/1",
  "titel": "Demo: Opas fliegender Kuchen",
  "sprechtext": "Opas Kuchen kann fliegen. Mia traut ihren Augen nicht. Dann niest Opa, und der Kuchen saust zum Fenster hinaus! Draußen landet er genau vor Mias Füßen. Und Opa? Der backt schon den nächsten.",
  "zufall": 2026,
  "figuren": {
    "mia": { "name": "Mia", "alter": "kind", "haut": "mittel", "haare": "zoepfe", "haarfarbe": "dunkelbraun", "oberteil": "gelb", "motiv": "stern", "motivfarbe": "rot", "hose": "blau", "schuhe": "rot" },
    "opa": { "name": "Opa Otto", "haare": "haarkranz", "haarfarbe": "hellgrau", "oberteil": "#5b8c5a", "aermel": "lang", "hose": "braun", "extras": ["brille", "schnurrbart"] }
  },
  "szenen": [
    {
      "id": "kueche",
      "ort": { "name": "wohnzimmer", "sofafarbe": "#3f6fb5" },
      "licht": "innen_gemuetlich",
      "figuren": {
        "opa": { "spot": "vor_sofa", "richtung": 20, "ausdruck": "stolz" },
        "mia": { "pos": [1.6, 0, 0.1], "richtung": "opa", "ausdruck": "neutral", "blick": "kuchen" }
      },
      "requisiten": [
        { "id": "kuchen", "typ": "kuchen", "an": "opa.haende", "farbe": "rosa", "kerzen": 3 }
      ],
      "aktionen": [
        { "wer": "mia", "ausdruck": "stern_augen", "von": "S02" },
        { "wer": "mia", "was": "jubeln", "von": "S02+0.3", "dauer": 1.2 },
        { "wer": "opa", "was": "erschrecken", "von": "S03+0.2", "ausdruck": "schock", "notiz": "das Niesen" },
        { "wer": "opa", "was": "werfen", "requisit": "kuchen", "ziel": [-1.6, 1.7, -3.7], "von": "S03+0.6", "bogen": 0.5, "notiz": "durchs offene Fenster hinaus" },
        { "wer": "mia", "ausdruck": "schock", "von": "S03+0.9" },
        { "wer": "mia", "was": "drehen", "zu": "fenster", "von": "S03+1.0" }
      ],
      "effekte": [
        { "typ": "leuchten", "an": "kuchen", "von": "S01", "bis": "S03+0.6", "farbe": "#ffd27a" },
        { "typ": "funkeln", "an": "kuchen", "von": "S01", "bis": "S03+0.6" },
        { "typ": "puff", "an": "opa.kopf", "von": "S03+0.25", "staerke": 0.6, "notiz": "Nieswolke" }
      ],
      "einstellungen": [
        { "kamera": { "preset": "detail", "ziel": "kuchen", "bewegung": "ranfahren" }, "notiz": "Hook: der glitzernde Kuchen sofort im ersten Bild" },
        { "von": "S02", "kamera": { "preset": "gross", "ziel": "mia" } },
        { "von": "S03", "kamera": { "preset": "amerikanisch", "ziel": "opa" } },
        { "von": "S03+1.15", "kamera": { "ansicht": "fenster", "bewegung": "schnell_ran" } }
      ]
    },
    {
      "id": "strasse",
      "von": "S04",
      "ort": "strasse_vorstadt",
      "licht": "goldene_stunde",
      "figuren": {
        "mia": { "spot": "garten2", "richtung": 0, "ausdruck": "wow" },
        "opa": { "spot": "haus2_tuer", "richtung": 0, "ausdruck": "lachen" }
      },
      "requisiten": [
        { "id": "kuchen2", "typ": "kuchen", "spot": "gehweg_boden", "farbe": "rosa", "kerzen": 3 },
        { "id": "kuchen3", "typ": "kuchen", "an": "opa.haende", "farbe": "#7ec8f2", "kerzen": 5, "von": "S06" }
      ],
      "texte": [
        { "flaeche": "schild_haus2", "text": "OPAS BACKSTUBE" }
      ],
      "aktionen": [
        { "wer": "mia", "was": "rennen_zu", "ziel": "kuchen2", "von": "S04+0.4" },
        { "wer": "mia", "was": "jubeln", "von": "S04+1.9", "dauer": 1.2, "ausdruck": "lachen" },
        { "wer": "opa", "was": "winken", "von": "S05", "dauer": 1.0 },
        { "wer": "opa", "ausdruck": "zwinkern", "von": "S06" }
      ],
      "effekte": [
        { "typ": "puff", "an": "kuchen2", "von": "S04", "notiz": "Landung" },
        { "typ": "konfetti", "an": "kuchen2", "von": "S04+0.25" },
        { "typ": "funkeln", "an": "kuchen3", "von": "S06", "dauer": 1.8 }
      ],
      "einstellungen": [
        { "kamera": { "preset": "detail", "ziel": "kuchen2", "bewegung": "schnell_ran" }, "uebergang": "weissblitz" },
        { "von": "S04+1.1", "kamera": { "preset": "halbtotale", "ziel": "mia" } },
        { "von": "S05", "kamera": { "ansicht": "haus2", "bewegung": "ranfahren" } },
        { "von": "S06", "kamera": { "preset": "nah", "ziel": "opa", "bewegung": "ranfahren" } }
      ]
    }
  ],
  "ende": { "uebergang": "schwarzblende", "dauer": 0.6 }
}
```

Was man daran sieht:
- **Hook:** Das erste Bild (0.0 s) ist schon der leuchtende, glitzernde Kuchen (`detail` + `ranfahren`).
- **Ein Satz, ein Bild:** S02 Mias Staunen (`gross`, Sternchenaugen), S03 das Niesen (`amerikanisch`
  auf Opa) und der Wurf (`ansicht fenster` genau beim Wort, `S03+1.15`), S04 die Landung
  (`weissblitz` in die neue Szene, `detail` + `schnell_ran`, Puff + Konfetti), S05 „Und Opa?“
  (`ansicht haus2` mit Schild „OPAS BACKSTUBE“), S06 Pointe (`nah` mit dem nächsten Kuchen).
- **8 Einstellungen in 12.5 s** (≈ 1.6 s pro Einstellung), Schnitte auf Satzanfängen.
- Requisiten in der Hand (`"an": "opa.haende"`), Wurf im Bogen, Effekte an Requisiten und Körperteilen,
  Text im Bild, zwei Orte mit eigenem Licht, Abblende am Ende.

---

## 13. Fehlermeldungen lesen

```
Fehler: studio/drehbuecher/008-moebel-haustier.json, Zeile 41 · Szene 2 › Einstellung 3 (Nr. 7) › kamera.preset:
  Unbekannte(r) Kamera-Preset „grooss“. Erlaubt: amerikanisch, detail, … Meintest du „gross“?
Warnung: …, Zeile 88 · Szene 3 › Aktion 2 (mia: gehen_zu): mia müsste mit 4.6 m/s gehen (9.2 m in 2.0 s) – „rennen_zu“ oder mehr Zeit.
```

- **Zeile** = Zeile in der JSON-Datei; danach der Ort im Drehbuch (Szene › Einstellung/Aktion › Feld).
- Einstellungen werden im ganzen Film durchnummeriert (Nr. 7) – dieselbe Nummer steht im Kontaktbogen.
- Fehler stoppen das Rendern (Exit 1), Warnungen nicht – trotzdem ernst nehmen.

---

## 14. Technik (zum Nachschlagen)

- Renderer: Three.js 0.180 in Headless-Chromium (Software-WebGL „SwiftShader“), 4 Browser parallel,
  Bilder direkt als JPEG an ffmpeg (libx264, CRF 18, yuv420p, `+faststart`). Keine Bilddateien.
- Deterministisch: Jedes Bild ist eine reine Funktion der Zeit; Zufall nur mit festem Startwert
  (`zufall`, sonst aus dem Titel). Gleiches Drehbuch + gleiche Zeiten → Byte-gleiche Bilder, egal in
  welcher Reihenfolge oder in welchem Browser sie entstehen (Test: `tests/determinismus.test.mjs`).
- **Nur Geändertes neu rechnen**: `--alt FERTIG.mp4 --neu szene1,szene2,12.5-14` zeichnet nur diese Szenen (Namen) und Zeitstücke (Sekunden)
  neu und übernimmt den Rest aus dem fertigen Film. Länge, Bildgröße und fps müssen gleich sein.
- **Absturz-Schutz**: Stirbt ein Browser (meist zu wenig Arbeitsspeicher), startet das Programm ihn neu und zeichnet dasselbe Bild noch einmal –
  bis zu 12-mal je Film (Test: `tests/cli.test.mjs`). Jeder Browser braucht 2–3 GB: neben einem Film mit 3 Browsern höchstens eine kleine Vorschau rechnen
  und nicht gleichzeitig eine Stimme aufnehmen.
- Bildanzahl = ⌈(Sprechdauer + Nachlauf) × fps⌉ – das Video ist höchstens ein Bild länger als die
  Stimme + Nachlauf, nie kürzer (Test: `tests/dauer.test.mjs`).
- Zeiten-Datei der Stimme: `{"saetze": [{"nr": 1, "text": "…", "start": 0.0, "ende": 2.41}, …], "dauer": 38.2}`.
- Tests: `cd studio/anim && npm test` (Anker, Prüfer, Registry, Katalog, CLI-Exit-Codes,
  Determinismus, Videolänge per ffprobe). Fehlersuche: `ANIM_DEBUG=1` (Browser-Konsole, Kamera-Planung).
- Pakete: `cd studio/anim && npm ci` (three, Schriften von @fontsource – OFL). Playwright ist im
  Container vorinstalliert (`require('playwright')`), nie `playwright install` ausführen.

---

## Für Entwickler: Erweitern

Neue Bausteine kommen in **eigene Dateien** – der Kern wird dafür nicht geändert:

| Ordner (`studio/anim/engine/…`) | Inhalt |
|---|---|
| `orte/` | Orte (Sets) |
| `requisiten/` | Requisiten |
| `effekte/` | Effekte (auch Lichtstimmungen, Übergänge) |
| `figuren-extra/` | Körper (z. B. Tiere), Frisuren, Accessoires, Motive, Ausdrücke |
| `aktionen/` | Gesten, Zustands-Aktionen, Kamera-Presets und -Bewegungen |

Jede `.js`-Datei in diesen Ordnern wird automatisch geladen (alphabetisch) – in Node (Prüfer,
Katalog) **und** im Browser (Rendern). Eine Datei ist ein ES-Modul, das beim Import nur
`registriere…()` aufruft:

```js
// studio/anim/engine/requisiten/kuehlschrank.js
import { registriereRequisit } from '../registry.js';

registriereRequisit({
  name: 'kuehlschrank', aliase: ['fridge'],
  beschreibung: 'Kühlschrank mit Tür (als Haustier auch mit Gesicht).',
  groesse: 1.8, griff: 'beide',
  parameter: { farbe: { typ: 'farbe', standard: 'weiss', beschreibung: 'Gehäuse' } },
  baue(ctx, o) {
    const g = new ctx.THREE.Group();
    g.add(ctx.bau.klotz(0.8, 1.8, 0.7, o.farbe, [0, 0, 0], { rund: 0.06 }));
    return g;                                   // Ursprung unten Mitte, vorne = +Z, Meter
  },
});
```

**Regeln für alle Erweiterungen**
- Beim Import **kein** DOM/Canvas/WebGL anfassen (Node lädt die Datei zum Prüfen und für den Katalog).
  `THREE` und Bau-Helfer kommen über `ctx`; nur `baue`/`erzeuge`/`update`/`pose`… laufen im Browser.
- `name`: eindeutig, nur `a-z 0-9 _` (Umlaute als ae/oe/ue/ss); `aliase` optional; `beschreibung`:
  ein deutscher Satz (Pflicht, steht im Katalog).
- `parameter`: Beschreibung der Parameter, die im Drehbuch flach im Objekt stehen:
  `{ name: { typ, standard, beschreibung, pflicht?, min?, max?, werte? (bei typ 'wahl'), art? (bei typ 'name') } }`.
  Typen: `zahl`, `ganzzahl`, `text` (`max_laenge`), `bool`, `wahl`, `farbe` (kommt als `"#rrggbb"` an),
  `farben`, `vec3`, `winkel`, `richtung`, `zeit`, `dauer`, `ziel`, `name` (`art`: z. B. `'ausdruecke'`), `liste` (`element`), `objekt`, `beliebig`.
  Reservierte Namen (Felder des Drehbuchs) sind verboten, z. B. bei Requisiten `id`, `typ`, `spot`,
  `pos`, `richtung`, `groesse`, `an`, `von`, `bis`; bei Aktionen `wer`, `was`, `von`, `bis`, `dauer`, `ausdruck`.
- **Alles ist eine reine Funktion der Zeit.** Kein Zustand zwischen Bildern, kein `Math.random()`,
  kein `Date.now()` – Zufall nur über `ctx.zufall()` (mit Startwert). Sonst sind die Bilder nicht
  deterministisch und die parallelen Browser liefern Flackern.
- Nach dem Hinzufügen: `npm run katalog` (aktualisiert KATALOG.md) und `npm test`.

**Koordinaten und Maße**
- Meter; y nach oben; Boden y = 0. Ort-Vorderseite = **+Z** (Standard-Kamera); im Standardbild ist +X rechts.
- Richtungen im Drehbuch in **Grad** (0 = +Z, 90 = +X, 180 = −Z), intern Radiant.
- Figur: Ursprung zwischen den Füßen am Boden, schaut bei Richtung 0 nach +Z, **ihre rechte Seite ist −X**.
  Erwachsener 1.95 m (Augen 1.70 m, Hüfte 0.74 m, Schultergelenk ≈ 1.36 m, Breite mit Armen 1.28 m),
  Teen ≈ 1.72 m, Kind ≈ 1.38 m (Kopf-Skala 0.86) – genau: `menschMasse()` in `engine/masse.js`.
- Sitzhöhe Sofa/Stuhl ≈ 0.45 m, Tischplatte ≈ 0.43 m, Tür 2.3 m hoch, Raumhöhe 2.9 m.

### Orte: `registriereOrt(e)` (`engine/registry.js`)

```js
registriereOrt({
  name: 'park', aliase: ['spielplatz'], beschreibung: 'Park mit Teich, Bänken und Bäumen.',
  art: 'aussen',                       // 'aussen' | 'innen'
  standard_licht: 'goldene_stunde',    // Lichtstimmung, wenn die Szene keine nennt
  vorne: 0,                            // Vorderseite in Grad (Standard 0 = +Z)
  schatten_radius: 16,                 // Bereich der Sonnenschatten (m)
  sonne_drehung: 0,                    // Sonne um den Ort drehen (Grad), z. B. damit sie durchs Fenster fällt
  kamera_grenzen: null,                // Innenräume: { min: [x, y, z], max: [x, y, z] } – Kamera bleibt drin
  parameter: { teichfarbe: { typ: 'farbe', standard: '#4aa3df' } },
  spots: {                             // Objekt oder Funktion (optionen) → Objekt
    bank_links: { pos: [-3, 0, 1], richtung: 0, art: 'sitzen', hoehe: 0.45, beschreibung: 'Parkbank links' },
    teich:      { pos: [2, 0, -2], richtung: 180, art: 'stehen', beschreibung: 'am Teichufer' },
    tisch:      { pos: [0, 0.75, 0], art: 'ablage', beschreibung: 'Picknicktisch (für Requisiten)' },
  },
  ansichten: {                         // feste Kameras: { pos, blick, fov, beschreibung }
    totale: { pos: [6, 9, 14], blick: [0, 1, -2], fov: 50, beschreibung: 'von oben über den Park' },
  },
  textflaechen: { schild: { beschreibung: 'Parkschild am Eingang (1.2 × 0.6 m)' } },
  baue(ctx, o) { /* … */ return gruppe; },
});
```

- Spot-Arten: `stehen` (Standard), `sitzen`, `liegen` (mit `hoehe` = Sitz-/Liegehöhe in m), `ablage`
  (Requisiten). `richtung` in Grad. Platzierungen, `gehen_zu`, `hinsetzen` usw. nutzen Spots per Name.
- Eine Ansicht namens `totale` wird für `"kamera": "totale"` ohne Ziel benutzt – unbedingt anlegen.
- `baue(ctx, o)` → `THREE.Object3D` mit dem ganzen Ort. `o` = Parameter mit Standardwerten (Farben als Hex).
  `ctx` = `{ THREE, bau, zufall, optionen, textTextur, lampe(licht, basis), leuchtend(material, {tag, nacht}), fenster(material, staerke), textflaeche(name, mesh, o) }`:
  - `bau` (`engine/bau.js`): `klotz(b, h, t, farbe, [x, yUnten, z], opts)`, `kiste` (Mitte bei `opts.pos`),
    `zylinder`, `kugel`, `ebene`, `torus`, `dach`, `gruppe`, `material(farbe, {rau, metall, glanz, leuchten, map, deckkraft, seite})`,
    `TEXTUREN.holz/ziegel/tapete/fliesen/gras/asphalt/platten/verkleidung/teppich(farbe, [wiederholung])`, `canvasTextur`.
    Alle Geometrien und Materialien sind gecacht. `opts.rund` = abgerundete Kanten (Klötzchen-Look).
  - `ctx.lampe(punktlicht, basis)`: Licht, das nachts heller wird (Intensität = basis × `lampen` der Lichtstimmung).
  - `ctx.leuchtend(material, {tag, nacht})`: Fenster/Laternen glühen nachts (Emission).
  - `ctx.fenster(material, staerke)`: Himmel hinter Fenstern in der Farbe der Lichtstimmung.
  - `ctx.textflaeche(name, mesh, o)`: macht `mesh` zur Textfläche (o: `breite`, `hoehe` in px, `hintergrund`,
    `rand`, `farbe`, `schrift`, `kontur`, `polster`, `radius`, `leuchten`, `leer_sichtbar`).
- Innenräume im **Puppenhaus-Prinzip**: Wände/Decke nur von innen sichtbar (`PlaneGeometry`, Vorderseite
  nach innen), `kamera_grenzen` setzen; unsichtbare Schattenwerfer mit `colorWrite: false` gegen Licht von außen.
- Die automatische Kamera prüft die Sicht gegen alle sichtbaren Meshes des Orts (außer flachen Dingen
  am Boden). Zierrat, der nie stören soll: `mesh.userData.keine_verdeckung = true`.

### Requisiten: `registriereRequisit(e)`

Felder: `name`, `beschreibung`, `baue(ctx, o)` → `Object3D` (Ursprung unten Mitte, vorne = +Z, Meter);
optional `aliase`, `parameter`, `groesse` (ungefähre Größe in m – für Kamera `detail` und Sicht),
`griff` (`'hand'` | `'beide'`), `halte_versatz` [x, y, z] relativ zur Hand, `animiere(objekt, t)`
(rein zeitabhängig, z. B. Kerzenflackern). `ctx = { THREE, bau, textTextur, zufall, leuchtend }`.

### Effekte: `registriereEffekt(e)`

Felder: `name`, `beschreibung`, `erzeuge(ctx, o)` → `{ objekt, update(lokal, info), folge_richtung? }`;
optional `aliase`, `parameter`, `standard_dauer`, `braucht_ort` (`an`/`pos` Pflicht), `welt: true`
(nicht am Ziel, z. B. Regen um die Kamera), `versatz_y` (Höhe über einem Spot), `nachlauf` (so lange
nach `bis` noch sichtbar, Standard 1.6 s – Partikel fliegen aus).
- `ctx = { THREE, bau, textTextur, zielGroesse, dauer, zufall, partikel(o) }`.
- Das Objekt wird jedes Bild an das Ziel (`an`) bzw. `pos` gesetzt; `update(lokal, info)` bekommt
  `lokal` = Sekunden seit `von` und `info = { dauer, u (0..1), kamera, t, zielGroesse }`.
- `ctx.partikel(o)` (`engine/partikel.js`) baut deterministische Partikel (Formel statt Simulation):
  `form` (`stern`, `funke`, `herz`, `kreis`, `konfetti`, `strich`, `wolke`, `quadrat`), `anzahl`, `farben`,
  `leuchten`, `groesse` [min, max], `lebensdauer` [min, max], `emission` (`stoss` | `dauer`), `quelle`
  (`{art: 'punkt'|'kugel'|'ring'|'box', radius, groesse}`), `richtung`, `streuung`, `tempo`, `schwerkraft`,
  `bremsen`, `drehung`, `billboard`, `wackeln`, `kurve` (`standard`, `puff`, `puls`), `beleuchtet`.
  Rückgabe `{ objekt, update }` passt direkt als Effekt.

### Bibliothek: gemeinsame Bauteile (`engine/bibliothek/`) und Ortsbilder

Die Orte, Requisiten und Effekte der Bibliothek teilen sich Bauteile in `engine/bibliothek/` – dieser
Ordner ist **kein** Erweiterungsordner (nichts darin registriert etwas, es wird nur importiert):

| Datei | Inhalt |
|---|---|
| `teile.js` | `raum()` (Innenraum im Puppenhaus-Prinzip mit Fenster-/Türöffnungen, Schattenhülle, Sockelleisten), `fenster()`, `tuer()`, `deckenlampe()`, `punktlicht()`, `leuchtpaneel()`, `instanzen()` (viele gleiche Teile als ein InstancedMesh, mit Farben), `baum()`, `busch()`, `blumen()`, `hecke()`, `parkbank()`, `laterne()`, `lattenzaun()`, `gitterzaun()`, `haus()`, `hausEinfach()`, `wolke()`, `huegel()`, `wasserMaterial()`, `eisMaterial()`, `ellipse()`, Texturen `TX(ctx)` (Kopfstein, Sand, Kies, Wasser, Eis, Kacheln, Linoleum, Metall, Streifen, Tafel, Sterne, Karton, Rinde), `grundzustand()` |
| `moebel.js` | Küche, Wohnen, Schule, Laden: Kühlschrank, Toaster, Herd, Küchenzeile, Tisch, Stuhl, Sofa, Sessel, Stehlampe, Bett, Regal, Schrank, Kommode, Fernseher, Waschmaschine, Wanduhr, Pflanze, Schulbank, Tafel, Ladenregal, Tiefkühltruhe, Kasse, Einkaufswagen |
| `dinge.js` | Essen, Spielzeug, Freizeit, Fahrzeuge (Auto, Bus, Eiswagen, Fahrrad, Zug), Draußen-Möbel |
| `stadt.js` | Stadthaus mit Giebel, Rathaus mit Uhrturm, Brunnen, Marktstand, Wimpelkette, Tauben, Café-Tisch |

Konventionen für Requisiten, die die Bewegungs-Effekte nutzen:
- **Öffnen:** `baue()` legt `g.userData.oeffnen = (k) => …` an (k = 0 zu … 1 offen) und
  `g.userData.offen_standard = o.offen`; `animiere: grundzustand` (aus `teile.js`) setzt den Grundzustand
  **jedes Bild** neu – erst danach wirkt der Effekt `oeffnen`. So bleibt jedes Bild eine reine Funktion der Zeit.
- **Räder:** `g.userData.raeder = [Gruppen mit Drehachse x]`, `g.userData.rad_radius = r`; ebenfalls
  `animiere: grundzustand` (stellt die Räder zurück), `bewegen` dreht sie passend zur Strecke.
- Effekte, die Requisiten verändern, dürfen nur Position/Drehung der Hülle (setzt die Laufzeit jedes
  Bild neu) und Teile ändern, die `animiere` zurückstellt – **nie** Skalierung oder Sichtbarkeit.

Ortsbilder und Messung (`studio/anim/ortsbilder.cjs`):

```bash
node studio/anim/ortsbilder.cjs                    # katalog/<ort>.jpg für alle Orte (360 × 640, ≤ 60 KB)
node studio/anim/ortsbilder.cjs park kueche        # nur diese Orte
node studio/anim/ortsbilder.cjs --messen           # ms pro Bild je Ort bei 1080 × 1920 (ein Browser)
node studio/anim/ortsbilder.cjs --requisiten /tmp/req.jpg   # Kontaktbogen aller Requisiten
node studio/anim/ortsbilder.cjs --effekte /tmp/eff.jpg      # Kontaktbogen aller Effekte
```

Ein Ort kann mit `vorschau: { ansicht: 'totale', spots: ['…', '…'] }` festlegen, welche Ansicht das
Katalogbild zeigt und wo die zwei Maßstabs-Figuren stehen. Nach neuen Orten: Bilder erzeugen, dann
`npm run katalog` (der Katalog bindet `katalog/<ort>.jpg` automatisch ein).

Rechenzeit niedrig halten (SwiftShader rechnet auf der CPU, die Bildfläche dominiert):
- Viele gleiche Teile als `instanzen()` (ein Draw-Call); große Flächen mit Texturen statt vieler Klötze.
- Höchstens 2–3 Punktlichter pro Ort (jedes Licht kostet in **jedem** Pixel); Glühen über Emission
  (`leuchtMaterial`, `ctx.leuchtend`) statt echter Lichter. Lampen über `ctx.lampe` (nachts heller).
- Zierrat, Blätter, Wasserflächen: `userData.keine_verdeckung = true` (die Kamera-Sichtprüfung ignoriert sie).
- Innenräume: Kamera über `kamera_grenzen` im Raum halten – außerhalb sieht man ins Leere.

### Aktionen: `registriereAktion(e)`

**Geste** (`art: 'geste'`): `pose(lokal, dauer, p, info)` → Teilpose. Optional `standard_dauer`,
`parameter`, `maske` (Gelenke, die sie benutzt – Doku), `modus` (`'ersetzen'` Standard, `'addieren'`),
`ein`/`aus` (Sekunden Ein-/Ausblenden, Standard 0.22/0.28), `ausdruck` (Gesicht während der Geste),
`mund: true` (Mund bewegt sich), `blick: true` (Kopf schaut zu `p.ziel`).
- `lokal` = Sekunden seit Beginn der Geste (0 … `dauer`), `dauer` = Länge, `p` = Parameter mit Standards.
- `info = { masse, rauschen[12] (glatte Zufallsfunktionen t → −1..1), phase, haltung, zielRichtung(ref) → {gier, nick} }`.
- **Teilpose** (alle Winkel in Radiant, Euler YXZ, Figur schaut nach +Z):
  `koerper`, `kopf`, `arm_r`, `arm_l`, `bein_r`, `bein_l`: `[x, y, z]` (x − = Arm nach vorn/oben,
  −π/2 = waagrecht nach vorn; z: `arm_r` − bzw. `arm_l` + = seitlich hoch; Kopf x + = nicken),
  `wurzel` `[dx, dy, dz]` (Becken-Versatz in m, wird immer addiert), `kippen` `[x, y, z]`
  (ganzer Körper, liegen: x = −π/2), `skala` `[sx, sy, sz]` (Squash & Stretch, wird multipliziert).
  Hilfen in `engine/pose.js`: `keyframes([[zeit, teilpose], …], t)`, `spiegel(teilpose)` (links ↔ rechts).

**Zustand** (`art: 'zustand'`): `plane(start, p, ctx)` wird beim Laden **einmal** aufgerufen und liefert einen Plan:
```js
{ dauer, ende,                       // ende = Zustand danach
  wurzel(lokal) → { x, y, z, richtung, haltung_von, haltung_zu, k (0..1), sichtbar, skala, sitz_hoehe?, liege_hoehe?, liege_art? },
  gang?(lokal) → { art: 'gehen'|'rennen', distanz, staerke, schritt },     // Beinbewegung
  pose?(lokal, info) → { modus, gewicht, teil },                            // Überlagerung (Teilpose)
  requisiten?: [{ zeit, id, an?: {figur, hand}, pos?, richtung?, flug?: {nach, dauer, bogen, drehen} }],
  effekte?: [{ typ, zeit, an?, pos? }],
  gesten_fuer?: [{ figur, aktion, von, dauer, params }] }                   // z. B. „nehmen“ beim Empfänger
```
- Zustand: `{ x, y, z, richtung (Rad), haltung ('stehen'|'sitzen'|'liegen'), sitz_hoehe, liege_hoehe, liege_art, sichtbar, skala, haende: {rechts, links} }`.
- `ctx = { figur, masse, dauer (aus dem Drehbuch oder undefined), von, punkt(ref) → {art, x, y, z, richtung, spot?, id?} | null, requisitGriff(id), warnung(text), fehler(text) }`.
  `warnung`/`fehler` erscheinen beim Prüfen mit Zeile und Aktion.
- Beispiele: `engine/zustaende.js` (`gehen_zu`, `hinsetzen`, `werfen` …), Gesten: `engine/animationen.js`.

### Ausdrücke: `registriereAusdruck({ name, beschreibung, werte })`

`werte` = Gesichtsparameter (Rest Standard, siehe `GESICHT_STANDARD` in `engine/gesicht.js`):
`augen` (`oval`, `bogen`, `zu`, `kneifen`, `herz`, `stern`, `x`, `spirale`, `kreis`, `schlitz`), `auge_offen`,
`auge_groesse`, `pupille`, `glanz`, `blick_x`, `blick_y`, `braue_winkel` (−1 böse … +1 traurig),
`braue_hoehe`, `braue_schief`, `braue_dicke`, `mund_form` (`normal`, `o`, `welle`, `zaehne`, `zunge`),
`mund_kurve` (−1 … +1), `mund_offen`, `mund_breite`, `mund_schief`, `wangen`, `traenen`, `schweiss`,
`zwinkern`, `farbe_ton` + `farbe_ton_staerke` (Kopf färbt sich), `symbol` (`zzz`, `herzen`, `wut`,
`fragezeichen`, `ausrufezeichen`, `gluehbirne`, `sterne`). Zahlen werden beim Wechsel interpoliert, Formen überblendet.
Zusatz-Zeichen (0..1, aus `engine/figuren-extra/gesicht_extra.js`, gezeichnet vom automatischen Accessoire
`gesichts_extras`): `ader` (Wutader), `tropfen` (Tränentropfen), `glitzer` (Glitzeraugen), `schatten`
(Schattenstriche), `roetung` (Verlegenheits-Striche), `schweiss2` (Schweißperlen), `augenringe`.
Neue Zusatz-Zeichen: Schlüssel in `ZUSATZ_PARAMETER` ergänzen und in `zeichneZusatz()` malen.

### Figur-Optionen

- `registriereFrisur({ name, beschreibung, baue(ctx, {farbe, kopf}) })` → Object3D in Kopf-Koordinaten
  (Ursprung = Hals, Kopfmitte bei `y = kopf.mitte`, Gesicht nach +Z; `kopf = {b, h, t, mitte, gesicht: {b, h, z}}`).
- `registriereAccessoire({ name, beschreibung, ort: 'kopf'|'gesicht'|'koerper', baue(ctx, {farbe, haarfarbe, kopf, masse}) })`
  – oder für Aufgemaltes im Gesicht `zeichne(ctx2d, P, {haarfarbe, farbe})` (512 × 512-Canvas des Gesichts).
- `registriereMotiv({ name, beschreibung, zeichne(ctx2d, breite, hoehe, farbe, aussehen) })` – Aufdruck vorne.
- `registriereKoerper({ name, beschreibung, parameter, masse(aussehen), baue(ctx, aussehen) })` – eigener
  Körperbau (Tiere, Roboter). `baue` liefert ein Figur-Objekt:
  `{ wurzel, gelenke: {koerper, kopf, arm_r, arm_l, bein_r, bein_l}, anker: {kopf, gesicht, augen, oben, brust, fuesse, hand_rechts, hand_links, mitte}, masse, setzePose(pose), setzeGesicht(P, t) }`
  (Vorbild: `baueMensch` in `engine/figuren.js`). `masse` liefert dieselben Felder wie `menschMasse`.
  Im Drehbuch: `"figuren": {"bello": {"koerper": "hund", …}}`.
  - Bausteine in `engine/figuren-extra/`: `gesichtsEbene(THREE, o)` (Gesicht wie beim Menschen, auch auf
    mehrere Flächen verteilt oder ohne Mund für Schnäbel), `symbolGruppe` und `masseObjekt` in
    `koerper_werkzeug.js`; fertige Bauarten `baueVierbeiner`/`baueZweibeiner` in `tiere.js`, Möbel in `moebel_tiere.js`.
  - Die Kamera schätzt den Kopf aus `masse` (stehend `kopfMitte`, sitzend `sitz_hoehe + bein.t/2 + kopfMitte − huefte`,
    liegend `liege_hoehe + torso.t/2`, gegen die Blickrichtung um `kopfMitte − huefte` versetzt; die Bildgröße kommt
    aus `hoehe`). Eigene Körper wählen diese Werte passend und rechnen die Pose in `setzePose` um (siehe `tiere.js`).
  - Zusätzliche Posen-Schlüssel sind erlaubt: Gesten können z. B. `schwanz: [x, y, z]` liefern; Körper, die den
    Schlüssel kennen, benutzen ihn (Schwanz, Kühlschranktür), alle anderen ignorieren ihn.
- Kleidung für „mensch“ (`engine/figuren-extra/kleidung.js`) ergänzt den Körper um `unterteil`, `beine`, die Alter
  `senior`/`kleinkind` und legt sich hinter dessen Bau. Accessoires können Teile mit
  `userData.anheften = 'becken' | 'arm_r' | 'arm_l' | 'bein_r' | 'bein_l'` an andere Gelenke hängen (in deren
  Koordinaten gebaut) und mit `userData.rock = true` mit den Beinen mitschwingen (Rock, Kittel, Schürze).

### Kamera, Licht, Übergänge

- `registriereKameraPreset({ name, beschreibung, standard: {bildhoehe, skala, anker, bild_y, elev, winkel, fov, gesicht}, berechne?(i) })`
  – ohne `berechne` rahmt die Standardrechnung das Motiv; `i = { ziel, ziel2, gruppe, p, aspekt, yaw, seite }` → `{ pos, blick, fov }`.
- `registriereKameraBewegung({ name, beschreibung, anwenden(m, u, staerke, lokal) })` – ändert
  `m = {abstand (Faktor), winkel (Grad), hoehe (m), seit (m), fov (Faktor), blick_seit, blick_hoch, roll, d (Abstand in m)}`, `u` = Fortschritt 0..1.
- `registriereLicht({ name, beschreibung, werte })` – Schlüssel wie `STIMMUNG_STANDARD` in `engine/welt.js`
  (Himmel, Sonne, Nebel, Bloom, Lampen, Sättigung, Wärme, Vignette …).
- `registriereUebergang({ name, beschreibung, standard_dauer, overlay(r, d) → {farbe, staerke} | null })`
  (r = Sekunden relativ zum Schnitt, negativ = davor) oder `{ ueberblenden: true, mischung(r, d) → Gewicht des alten Bilds }`.
