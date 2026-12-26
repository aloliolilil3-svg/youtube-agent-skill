# KATALOG – alle Bausteine der Klötzchen-Animation

_Automatisch erzeugt mit `node studio/anim/katalog.cjs > studio/anim/KATALOG.md` (oder `npm run katalog` in `studio/anim`). Nicht von Hand bearbeiten – neue Orte, Requisiten, Effekte, Aktionen usw. erscheinen hier, sobald ihre Datei registriert ist. Wie man sie benutzt: `DREHBUCH.md`._

Stand: Ort: 252 · Requisit: 602 · Effekt: 75 · Aktion: 161 · Ausdruck: 71 · Frisur: 29 · Accessoire: 170 · Motiv: 25 · Körper: 82 · Kamera-Preset: 9 · Kamera-Bewegung: 17 · Lichtstimmung: 243 · Übergang: 5

Inhalt: [Orte](#orte) · [Requisiten](#requisiten) · [Effekte](#effekte) · [Aktionen](#aktionen) · [Ausdrücke](#ausdrücke) · [Figuren](#figuren) · [Kamera-Presets](#kamera-presets) · [Kamera-Bewegungen](#kamera-bewegungen) · [Lichtstimmungen](#lichtstimmungen) · [Übergänge](#übergänge) · [Ziele und Körperteile](#ziele-und-körperteile) · [Farben](#farben)

## Orte

Im Drehbuch: `"ort": "name"` oder `"ort": {"name": "…", <Parameter>}`. Spots sind feste Plätze (Stehen, Sitzen, Liegen, Ablage) – mit Name statt Koordinaten ansprechen. Richtung in Grad: 0 = schaut nach +Z (zur Standard-Kamera), 90 = nach +X (Bild rechts), 180 = weg, 270/−90 = nach −X.

### `aalstrasse`

Straße auf dem Rücken des Zitteraals: glatte dunkelblaue Haut mit gelben Leuchtpunkten, gelber Weg (Mitte frei), Häuser, Straßenlampen, viele Kabel, oben bunte Sterne. strom an\|aus\|flackern; bebt = Häuser hüpfen.

Art: **außen** · Standardlicht: `aaltag` · Aliase: `eel_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `strom` | `an` \\| `aus` \\| `flackern` | `an` | Strom |
| `bebt` | true/false | `false` | Häuser hüpfen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `aalstube`

Wohnzimmer der Riesenfamilie: Holzboden, Teppich, rote Wand, Fenster, Kalender (schrift, z. B. MARCH), Bilder; Mitte frei.

Art: **innen** · Standardlicht: `aalstube` · Aliase: `eel_livingroom` · Kamera bleibt im Raum: x -9…9, y 0.1…9, z -4…24

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `kalender` | true/false | `false` | Kalender an der Wand |
| `schrift` | Text | `MARCH` | Kalenderblatt |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Zimmer von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `adlerkopf`

Oben auf dem kahlen Kopf des Riesenadlers: glänzend glatter, rosiger Hügel (Mitte y 0), ganz leer, hinten ein großes Schild FOR RENT, ringsum nur Himmel und Wolken, die vorbeiziehen. schild aus = ohne Schild.

Art: **außen** · Standardlicht: `hasentag` · Aliase: `bald_head` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `schild` | true/false | `true` | Schild FOR RENT |
| `tempo` | Zahl (≥ 0, ≤ 40) | `6` | Wolken ziehen vorbei (m/s) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Glatze von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `anglerstrasse`

Straße auf dem Fischkopf (Boden y 0, Mitte frei): glatte lila Haut mit hellen Punkten (farbe gruen = andere Stadt), Häuser mit leuchtenden Fenstern, oben hängt an der Angel die Laterne als Sonne (Mitte y 7.6, z -7; sonne an\|aus\|weg). schief = Boden und Häuser um 14 Grad gekippt. ferne = kleine zweite Sonne weit hinten rechts.

Art: **außen** · Standardlicht: `tiefseelampe` · Aliase: `anglerfish_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | `lila` \\| `gruen` | `lila` | Haut |
| `sonne` | `an` \\| `aus` \\| `weg` | `an` | Laterne |
| `schief` | true/false | `false` | gekippt |
| `ferne` | true/false | `false` | zweite Sonne |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `anime_steinbruch`

Alter Kalkstein-Steinbruch für Anime-Duelle: helle Terrassen wie riesige Stufen, Kiesboden mit Kieshaufen und Felsbrocken, rostiges Förderband auf Stelzen, leere Werkzeughütte, Löwenzahn.

Art: **außen** · Standardlicht: `goldene_stunde` · Aliase: `anime_quarry`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `loewenzahn` | true/false | `true` | Löwenzahn am Rand |
| `kieshaufen` | true/false | `true` | Kieshaufen (einer davon am Spot „kies“ zum weichen Landen) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `fels_sicher` | `[-4.2,1.62,-2.4]` | 30° | stehen | – | oben auf dem sicheren Felsblock links (für einen kleinen Vogel) |
| `foerderband` | `[-9,0,2.5]` | 90° | stehen | – | unter dem alten Förderband links |
| `grollo_start` | `[-0.5,0,-3]` | 0° | stehen | – | hinten auf dem Kampfplatz, Blick nach vorn |
| `huette` | `[8.6,0,-5.2]` | 200° | stehen | – | vor der Werkzeughütte rechts hinten |
| `jaro_start` | `[1.5,0,5]` | 180° | stehen | – | vorne auf dem Kies, Blick nach hinten zum Gegner |
| `kies` | `[8.8,0.62,4.6]` | -60° | stehen | – | oben auf dem weichen Kieshaufen rechts |
| `mitte` | `[0,0,0]` | 0° | stehen | – | Mitte des Kampfplatzes |
| `rand_links` | `[-14,0,9]` | 120° | stehen | – | vorne links am Rand |
| `rand_rechts` | `[14,0,9]` | -120° | stehen | – | vorne rechts am Rand |
| `terrasse` | `[0,3,-13.5]` | 0° | stehen | – | auf der ersten Terrasse hinten |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `frosch` | vom Boden schräg nach oben |
| `oben` | steil von oben auf den Kampfplatz |
| `seite` | von der Seite quer über den Kampfplatz |
| `terrassen` | auf die Terrassen hinten |
| `totale` | schräg von oben über den ganzen Steinbruch |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `aststrasse`

Straße auf rosa Federn, heller Weg, bunte Häuser, Bäume hinten; holz = der Boden ist braune Rinde (Planet spielt Ast); bebt = Häuser wackeln. Mitte frei.

Art: **außen** · Standardlicht: `asttag` · Aliase: `branch_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `holz` | true/false | `false` | Rinde statt Federn |
| `bebt` | true/false | `false` | Häuser wackeln |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `astwald`

Wald: hinten runde Laubbäume und Wolken. wiese = Grasboden (für den Baum und unten), sonst hoch oben über den Baumkronen mit dickem Stamm links. Mitte frei.

Art: **außen** · Standardlicht: `asttag` · Aliase: `branch_forest` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wiese` | true/false | `false` | am Boden |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `asurapalast`

Ashuras Palast am Meer: große Terrasse aus dunkelrotem Stein mit goldenen Säulen, Stufen-Thron, Laternen, Meer und ferne Berge dahinter. „fest“ = Hochzeitsfest mit Lichterketten, Tafeln und rotem Teppich; „nacht_bett“ = Kinderbett aus Wolken statt Fest.

Art: **außen** · Standardlicht: `abendrot_hell` · Aliase: `asura_palace`, `zornpalast` · Kamera bleibt im Raum: x -15…15, y 0.3…14, z -6.4…20

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `fest` | true/false | `false` | Lichterketten, Tafeln, roter Teppich, Blüten |
| `bett` | true/false | `false` | großes Wolken-Kinderbett in der Mitte (Spot „bett“) |
| `banner` | true/false | `false` | Kriegsbanner an den Säulen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `bett` | `[0,0.72,-0.6]` | 0° | liegen | 0.72 | im Wolkenbett |
| `hinten_rechts` | `[4.6,0,-1.6]` | -40° | stehen | – | hinten rechts am Rand |
| `links` | `[-2.5,0,1]` | 35° | stehen | – | links |
| `mitte` | `[0,0,1.2]` | 0° | stehen | – | Terrassenmitte |
| `rechts` | `[2.5,0,1]` | -35° | stehen | – | rechts |
| `thron` | `[0,1.2,-3.8]` | 0° | stehen | – | auf den Stufen vor dem Thron |
| `vorne` | `[0,0,5.4]` | 180° | stehen | – | vorn auf dem Teppich |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | ganze Terrasse |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `athenetempel`

Tempel der Athena innen: zwei Reihen riesiger Säulen, glänzender Schachbrett-Boden, hinten ein hoher Sockel (Spot „sockel“, 1.2 m) vor einer Nische mit goldenem Eulen-Zeichen – dort steht die Göttin als Riesen-Statue. Feuerschalen links und rechts.

Art: **innen** · Standardlicht: `tempelglut` · Aliase: `temple_of_athena` · Kamera bleibt im Raum: x -3.6…3.6, y 0.12…9, z -4.4…16

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `eule` | true/false | `false` | goldene Eule an der Rückwand |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-1.6,0,1.6]` | 50° | stehen | – | links |
| `mitte` | `[0,0,1.6]` | 0° | stehen | – | Mitte, Blick zur Kamera |
| `rechts` | `[1.6,0,1.6]` | -50° | stehen | – | rechts |
| `sockel` | `[0,1.2,-5.4]` | 0° | stehen | 1.2 | auf dem Sockel (Statue der Göttin) |
| `vorn` | `[0,0,4]` | 0° | stehen | – | vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Halle mit Sockel |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `aufzug`

Enge Aufzugkabine aus Stahl mit Schiebetüren, Stockwerksanzeige, Tastenfeld und rotem Notrufknopf – dahinter ein Hausflur.

<img src="katalog/aufzug.jpg" width="180" alt="aufzug">

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `fahrstuhl`, `lift`, `elevator` · Kamera bleibt im Raum: x -1.18…1.18, y 0.3…2.35, z -1.05…1.1

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tueren` | `zu` \\| `offen` \\| `keine` | `zu` | Türen zu, offen oder keine (für das Requisit „aufzugtuer“ mit Effekt „oeffnen“) |
| `stockwerk` | Text (≤ 4 Zeichen) | `3` | Anzeige über der Tür, wenn kein Text im Drehbuch steht |
| `wandfarbe` | Farbe | `#c9d0d6` | Stahlton der Wände |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `boden` | `[-0.5,0,0.3]` | 30° | sitzen | 0 | auf dem Kabinenboden sitzen (stecken geblieben …) |
| `flur` | `[0,0,-2.2]` | 0° | stehen | – | draußen im Hausflur vor der Tür (Blick in die Kabine) |
| `hinten_links` | `[-0.75,0,-0.75]` | 0° | stehen | – | hinten links an der Tür |
| `knoepfe` | `[0.75,0,-0.35]` | 90° | stehen | – | am Tastenfeld, drückt Knöpfe |
| `links` | `[-0.6,0,0]` | 10° | stehen | – | links in der Kabine, Blick zur Kamera |
| `mitte` | `[0,0,0.2]` | 0° | stehen | – | mitten in der Kabine |
| `notruf` | `[1.25,0.87,-0.35]` | -90° | ablage | – | der rote Notrufknopf (Ziel für zeigen/anschauen) |
| `rechts` | `[0.55,0,0]` | -10° | stehen | – | rechts in der Kabine, Blick zur Kamera |
| `tueren` | `[0,0,-1.2]` | 0° | ablage | – | Türöffnung (für das Requisit „aufzugtuer“) |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `anzeige` | hinauf zur Stockwerksanzeige |
| `knoepfe` | nah aufs Tastenfeld mit Notrufknopf |
| `totale` | aus der vorderen linken Ecke über die ganze Kabine zu den Türen |
| `tuer` | in der Kabine auf die Türen und die Anzeige |
| `von_oben` | von der Decke (eingesperrt!) |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `anzeige` | leuchtende Stockwerksanzeige über der Tür (0.4 × 0.18 m), z. B. „3“ oder „!!!“ |

### `augenstrasse`

Straße auf dem Pfauenschwanz: grüngold schimmernder Feder-Boden (y 0, Mitte frei), dahinter eine Reihe runder Augen-Häuser. steht = der Schwanz steht: die Häuser hängen in Reihen übereinander wie eine Wand, vorn ein schmaler Federbalkon. schief = manche Häuser hängen verkehrt herum mit Klebeband. feuer = Bäckerei in der Mitte raucht und brennt ein bisschen.

Art: **außen** · Standardlicht: `pfautag` · Aliase: `feather_street` · Kamera bleibt im Raum: x -25…25, y 0.1…40, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `steht` | true/false | `false` | senkrecht |
| `schief` | true/false | `false` | geklebt |
| `feuer` | true/false | `false` | Bäckerei brennt |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,0]` | 0° | stehen | – | Mitte |
| `vorn` | `[0,0,3]` | 0° | stehen | – | vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

_keine_

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `axolotlsee`

Heller See unter Wasser (Boden y 0, Mitte frei ±7 m): Sandboden mit Kieseln, runde Steine, wehende Wasserpflanzen, Lichtstrahlen, aufsteigende Blasen.

Art: **außen** · Standardlicht: `axolicht` · Aliase: `axolotl_lake` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -10…50

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | See von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `axostrasse`

Straße auf rosa Axolotl-Haut (Boden y 0, Mitte frei): Häuser links und rechts, dahinter See mit Pflanzen, Lichtstrahlen, Blasen und zwei großen roten Kiemen-Federn. opas = alle Häuser wie Opas Haus (hellblau, blaues Dach). leer = ohne Häuser in der Mitte hinten.

Art: **außen** · Standardlicht: `axolicht` · Aliase: `axolotl_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `opas` | true/false | `false` | alle Häuser wie Opas |
| `leer` | true/false | `false` | nur Seitenhäuser |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `axostube`

Gemütliches Wohnzimmer (Boden y 0, Mitte frei; Rückwand z -2.6) mit gelber Tapete, Teppich, Bild und großem Fenster Mitte y 2.6 (3 m breit) zum türkisen See. fenster see \| bein (das alte Bein mit Socke und Opas Haus steht draußen und winkt).

Art: **innen** · Standardlicht: `axolicht` · Aliase: `axolotl_living_room` · Kamera bleibt im Raum: x -4…4, y 0.2…5, z -2…14

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `fenster` | `see` \\| `bein` | `see` | was draußen ist |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,1]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Zimmer von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `badmuschel`

Innen in der goldenen Riesenmuschel: schimmernde Perlmutt-Höhle mit runden Rippen, überall Badewannen voll Schaum (zwei Reihen, neun Stück), Handtücher und Gummienten, Mitte vorn frei (Boden y 0). Hinten Sonnenlicht durch die Öffnung.

Art: **innen** · Standardlicht: `muscheltag` · Aliase: `shell_bathrooms` · Kamera bleibt im Raum: x -9…9, y 0.1…14, z -9…24

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Höhle von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `baerenland`

Platz für den Riesenbären, Mitte frei. Ohne Parameter: Schneefläche mit Eisbergen und Meer. zoo = Zoo-Gehege mit Wasserbecken, Palmen, Zaun und ZOO-Bogen hinten.

Art: **außen** · Standardlicht: `baertag` · Aliase: `bear_land` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -12…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `zoo` | true/false | `false` | Zoo-Gehege statt Eis |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Bär von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `baerenstrasse`

Straße auf dem Kopf des Eisbären: gewölbter Fellboden mit hohen Haaren (farbe weiss\|gruen\|schwarz), heller Weg (Mitte frei), Häuser, links und rechts hinten zwei runde Riesenohren. fluffig = Haare riesig; bebt = Häuser hüpfen.

Art: **außen** · Standardlicht: `baertag` · Aliase: `bear_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | `weiss` \\| `gruen` \\| `schwarz` | `weiss` | Fellfarbe |
| `fluffig` | true/false | `false` | Haare riesig |
| `bebt` | true/false | `false` | Häuser hüpfen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `baertierall`

Weltraum mit Sternen und der Erde hinten links. Mitte frei zum Schweben.

Art: **außen** · Standardlicht: `baerall` · Aliase: `waterbear_space` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `baertierkueche`

Küche mit gelber Wand, Regal, Schüsseln und Fenster; raum = Küche im Raumschiff: weiße Wände mit Leuchtstreifen, runde Fenster mit Sternen und Erde. Mitte frei.

Art: **außen** · Standardlicht: `baertag` · Aliase: `muffin_kitchen` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `raum` | true/false | `false` | im Raumschiff |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `baertiermoos`

Riesiges grünes Mooskissen mit Wassertropfen; trocken = gelbbraun mit Rissen, ohne Tropfen. Mitte frei.

Art: **außen** · Standardlicht: `baertag` · Aliase: `waterbear_moss` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `trocken` | true/false | `false` | vertrocknet |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `baertierstrasse`

Straße auf dem Rücken des Bärtierchens, fliederfarben mit hellen Falten, bunte Häuser; eng = als Rosine: dunkelrot, tiefe Falten, die Häuser stehen schief und dicht gedrängt; sterne = Nachthimmel mit Sternen. Mitte frei.

Art: **außen** · Standardlicht: `baertag` · Aliase: `waterbear_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `eng` | true/false | `false` | als Rosine geschrumpft |
| `sterne` | true/false | `false` | Sternenhimmel |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `baertierteig`

Im Inneren eines Muffins: goldgelbe Krümelwände mit Luftlöchern, andere Rosinen im Teig; ofen = glühende Heizstäbe oben, Dampf; frost = Eiszapfen und Schneeflocken. Mitte frei.

Art: **außen** · Standardlicht: `baerglut` · Aliase: `muffin_inside` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ofen` | true/false | `false` | im Ofen |
| `frost` | true/false | `false` | im Gefrierfach |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `bahnsteig`

Bahnsteig mit Dach, Bänken, Stationsschild, Abfahrtsanzeige, Bahnhofsuhr und Gleis – für Abschiede, Ankünfte und verpasste Züge.

<img src="katalog/bahnsteig.jpg" width="180" alt="bahnsteig">

Art: **außen** · Standardlicht: `goldene_stunde` · Aliase: `bahnhof`, `station`, `gleis`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `station` | Text (≤ 28 Zeichen) | `KLÖTZCHENSTADT` | Name auf dem Stationsschild (ohne Text im Drehbuch) |
| `uhrzeit` | Text (≤ 5 Zeichen) | `10:00` |  |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `anzeige` | `[1.6,0,1]` | 160° | stehen | – | unter der Abfahrtsanzeige, schaut hinauf |
| `automat` | `[9.2,0,1.6]` | 180° | stehen | – | am Fahrkartenautomaten |
| `bank_1` | `[-5.4,0,1.95]` | 0° | sitzen | 0.45 | Bank links (Blick zur Kamera) |
| `bank_2` | `[-4.7,0,1.95]` | 0° | sitzen | 0.45 | Bank links, zweiter Platz |
| `bank_3` | `[6.3,0,1.95]` | 0° | sitzen | 0.45 | Bank rechts |
| `gleis` | `[0,-0.85,-5.8]` | 90° | ablage | – | Gleismitte für den Zug (Requisit „zug“) |
| `gleis_links` | `[-40,-0.85,-5.8]` | 90° | ablage | – | Gleis weit links (Zug fährt von hier ein) |
| `gleis_rechts` | `[40,-0.85,-5.8]` | 90° | ablage | – | Gleis weit rechts (Zug fährt hierhin aus) |
| `kante` | `[-1.5,0,-2.4]` | 180° | stehen | – | an der Bahnsteigkante, schaut aufs Gleis |
| `kante_rechts` | `[4.5,0,-2.4]` | 180° | stehen | – | an der Kante rechts |
| `links_aussen` | `[-22,0,0.6]` | 90° | stehen | – | Bahnsteig links außerhalb des Bildes |
| `mitte` | `[0,0,0.6]` | 0° | stehen | – | Bahnsteigmitte, Blick zur Kamera (Gleis im Rücken) |
| `rechts_aussen` | `[22,0,0.6]` | -90° | stehen | – | Bahnsteig rechts außerhalb des Bildes |
| `uhr` | `[-2.6,0,1.2]` | 20° | stehen | – | neben der Bahnhofsuhr |
| `zug_tuer` | `[0.9,0,-2.6]` | 180° | stehen | – | vor der Zugtür (Zug auf Spot „gleis“) |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `anzeige` | hinauf zur Abfahrtsanzeige |
| `bank` | frontal auf die linke Bank |
| `gleis` | das Gleis entlang (Zug fährt ein) |
| `schild` | auf das Stationsschild |
| `totale` | schräg über den Bahnsteig unter dem Dach bis zum Gleis |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `anzeige` | Abfahrtsanzeige (leuchtend, 2.4 × 0.6 m), z. B. „Zug fällt aus“ |
| `stationsschild` | Stationsschild (3 × 0.6 m), ohne Text der Parameter „station“ |

### `beutelzimmer`

Im Beutel: weiche rosa Höhle (Boden y 0, Wand z -5), oben die Öffnung mit Himmel, links Stehlampe (x -3), rechts Regal mit Pizzakartons-Turm (x 3.2), Girlande, runder Teppich. dunkel = Lampe aus, nur Licht von oben.

Art: **innen** · Standardlicht: `beutellicht` · Aliase: `pouch_room` · Kamera bleibt im Raum: x -9…9, y 0.1…14, z -6…22

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `dunkel` | true/false | `false` | Lampe aus |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Höhle von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `biberstrand`

Strand: vorn Sand (Boden y 0), ab z -4 das endlose Meer mit rollenden Wellen und Schaum, Muscheln, Wolken.

Art: **außen** · Standardlicht: `waldtag` · Aliase: `beaver_beach` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Strand von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `biberstrasse`

Straße auf dem Rücken des Bibers (Boden y 0, Mitte frei): braunes Fell, bunte Häuser, dahinter Tannenwald. leer = keine Häuser mehr, nur Türrahmen-Löcher. hinten wald \| kahl \| frei (nur Himmel, Platz für eine Riesenfigur).

Art: **außen** · Standardlicht: `waldtag` · Aliase: `beaver_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `leer` | true/false | `false` | Häuser weg |
| `hinten` | `wald` \\| `kahl` \\| `frei` | `wald` | Hintergrund |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `biberwald`

Waldlichtung (Boden y 0, Mitte frei) mit Tannen, Hügeln, Blumen und Wolken. kahl = alle Bäume abgenagt, nur spitze Baumstümpfe.

Art: **außen** · Standardlicht: `waldtag` · Aliase: `beaver_forest` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `kahl` | true/false | `false` | nur Stümpfe |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Lichtung von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `blattstrasse`

Oben auf dem Riesenblatt: saftig grüner Boden (y 0) mit heller Mittelader als Straße nach hinten und Seitenadern, links und rechts bunte Häuschen, hinten die Blattspitze, dahinter Baum und Himmel. schaukelt 0..1 = Baum und Himmel kippen hin und her (das Blatt schwingt). biss = rechts fehlt ein großes rundes Stück Blatt mit angeknabbertem Haus. augen = die Blätter dahinter haben Augen. tanzt = sie tanzen. party = Wimpel.

Art: **außen** · Standardlicht: `blatttag` · Aliase: `leaf_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `schaukelt` | Zahl (≥ 0, ≤ 1) | `0` | Schaukeln |
| `biss` | true/false | `false` | Rand angebissen |
| `augen` | true/false | `false` | Blätter mit Augen |
| `tanzt` | Zahl (≥ 0, ≤ 1) | `0` | Tanz |
| `party` | true/false | `false` | Wimpelketten |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `blumenberg`

Blumen-Frucht-Berg der Affen: rundes Wiesen-Plateau hoch über dem Meer, dahinter ein Würfel-Berg mit Felsspalte für den Wasserfall (Requisit „wasserfall“ auf Spot „wasserfall“), Becken, Pfirsichbäume, ferne Berge. „verwuestet“ = nach dem Überfall.

Art: **außen** · Standardlicht: `sagentag` · Aliase: `flower_mountain`, `affenberg` · Kamera bleibt im Raum: x -26…26, y 0.25…24, z -13…30

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `verwuestet` | true/false | `false` | umgestürzte Bäume, Trümmer, Rauchspuren, keine Blüten |
| `podest` | true/false | `true` | Felspodest für das Steinei (Spot „ei“) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `ei` | `[4.2,1.15,-1.6]` | 0° | ablage | 0 | auf dem Felspodest rechts |
| `klippe` | `[-7.8,0,4.6]` | -50° | stehen | – | Klippe links vorn mit Meerblick |
| `links` | `[-2.4,0,0.6]` | 40° | stehen | – | links auf der Wiese |
| `mitte` | `[0,0,0.5]` | 0° | stehen | – | Wiesenmitte |
| `rechts` | `[2.4,0,0.6]` | -40° | stehen | – | rechts auf der Wiese |
| `vor_ei` | `[4.2,0,0.9]` | 180° | stehen | – | vor dem Podest |
| `vor_fall` | `[0,0,-2.6]` | 180° | stehen | – | vor dem Becken, Blick zum Wasserfall |
| `vorne` | `[0,0,4.5]` | 0° | stehen | – | ganz vorn |
| `wasserfall` | `[0,0,-7.6]` | 0° | ablage | 0 | Fuß des Wasserfalls im Becken |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `ei` | Steinei auf dem Podest |
| `fall` | von der Wiese hoch zum Wasserfall |
| `totale` | Berg, Wasserfall und Wiese |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `bushaltestelle`

Bushaltestelle: Wartehäuschen mit Bank und Werbeplakat, Haltestellenschild mit Fahrplan, Bordstein, Straße, Häuser dahinter.

<img src="katalog/bushaltestelle.jpg" width="180" alt="bushaltestelle">

Art: **außen** · Standardlicht: `goldene_stunde` · Aliase: `haltestelle`, `bus_stop`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `linie` | Text (≤ 6 Zeichen) | `3` | Liniennummer am Schild |
| `werbefarbe` | Farbe | `#2f6fdb` |  |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `bank_links` | `[-0.7,0,1.05]` | 0° | sitzen | 0.45 | Bank im Wartehäuschen, links |
| `bank_mitte` | `[0,0,1.05]` | 0° | sitzen | 0.45 | Bank im Wartehäuschen, Mitte |
| `bank_rechts` | `[0.7,0,1.05]` | 0° | sitzen | 0.45 | Bank im Wartehäuschen, rechts |
| `bordstein` | `[0.4,0,3.1]` | 90° | stehen | – | an der Bordsteinkante, schaut die Straße hinunter |
| `bus_halt` | `[4,0,5.4]` | -90° | ablage | – | Haltepunkt für den Bus (Requisit „bus“, Türen zum Gehweg) |
| `bus_start` | `[-30,0,5.4]` | -90° | ablage | – | weit links auf der Straße (Bus kommt von hier, Ziel: bus_halt) |
| `bus_tuer` | `[1.4,0,3.15]` | 180° | stehen | – | vor der vorderen Bustür (wenn der Bus am Spot „bus_halt“ steht) |
| `haltestelle` | `[2.6,0,2.6]` | -30° | stehen | – | neben dem Haltestellenschild |
| `haus` | `[-8,0,-2.6]` | 0° | stehen | – | vor dem Haus links |
| `links_aussen` | `[-22,0,2]` | 90° | stehen | – | außerhalb des Bildes links |
| `rechts_aussen` | `[22,0,2]` | -90° | stehen | – | außerhalb des Bildes rechts |
| `strasse` | `[0,0,7]` | 0° | stehen | – | mitten auf der Straße |
| `warten` | `[-2.6,0,2.4]` | 20° | stehen | – | neben dem Wartehäuschen, wartet |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `fahrplan` | auf den Fahrplan am Schild |
| `haeuschen` | frontal ins Wartehäuschen |
| `strasse` | die Straße entlang (Bus kommt) |
| `totale` | schräg von der anderen Straßenseite auf Häuschen und Häuser |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `fahrplan` | Fahrplan am Haltestellenschild (0.5 × 0.7 m) |
| `werbung` | Werbeplakat an der Seitenwand des Häuschens (0.9 × 1.4 m) |

### `chamaeleonast`

Dschungel hoch oben zwischen den Bäumen: Stämme, große wiegende Blätter, Himmel. Die Mitte (x -6 bis 6, z -4 bis 8) ist frei in der Luft – dort liegt der Ast vom Requisit riesenchamaeleon (Oberkante y 0).

Art: **außen** · Standardlicht: `tropenmorgen` · Aliase: `chameleon_branch` · Kamera bleibt im Raum: x -40…40, y -10…40, z -20…50

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,0]` | 0° | stehen | – | auf dem Ast |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Ast von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `chamaeleonhaut`

Oben auf dem Rücken des Riesenchamäleons: gewölbter Hügel aus glänzenden sechseckigen Spiegel-Kacheln (Mitte y 0, fast flach bis Radius 5), hinten der gelbe Zackenkamm, ringsum Dschungel. farbe = Kachelfarbe (rot = Lücken zwischen den Kacheln). gegen = gegenüber (Mitte z -15, y 0) liegt der Rücken des anderen Chamäleons in gegenfarbe; dann ohne Kamm.

Art: **außen** · Standardlicht: `tropenmorgen` · Aliase: `chameleon_back` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | `gruen` \\| `gelb` \\| `orange` \\| `rot` \\| `tiefrot` | `gruen` | Kachelfarbe |
| `gegen` | true/false | `false` | anderer Rücken gegenüber |
| `gegenfarbe` | `gruen` \\| `gelb` \\| `orange` \\| `rot` \\| `tiefrot` | `rot` | Kachelfarbe drüben |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Rücken von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `dach_nacht`

Flachdach über der Stadt bei Nacht: Brüstung, Schornsteine, Antenne, Treppenhaus mit Lampe, Lichterkette, Teleskop, großer Mond über erleuchteten Häusern.

<img src="katalog/dach_nacht.jpg" width="180" alt="dach_nacht">

Art: **außen** · Standardlicht: `nacht` · Aliase: `dach`, `rooftop`, `dachterrasse`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `mond` | true/false | `true` | großer Mond am Himmel |
| `lichterkette` | true/false | `true` |  |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `bruestung` | `[-1.2,0,-4.3]` | 180° | stehen | – | an der hinteren Brüstung, schaut über die Stadt |
| `bruestung_sitzen` | `[1.6,0,-4.55]` | 0° | sitzen | 0.8 | auf der hinteren Brüstung sitzen (Stadt im Rücken) |
| `decke` | `[0.6,0,-1.6]` | 90° | liegen | 0.03 | auf einer Decke liegen und Sterne gucken |
| `kante_vorn` | `[0,0,4.4]` | 0° | stehen | – | ganz vorn an der Brüstung (Blick zur Kamera) |
| `mitte` | `[0,0,1]` | 0° | stehen | – | mitten auf dem Dach, Blick zur Kamera |
| `schornstein` | `[-3.6,0,-1.6]` | 60° | stehen | – | neben dem Schornstein |
| `teleskop` | `[-2.2,0,2.2]` | -150° | stehen | – | am Teleskop, schaut in den Himmel |
| `tuer` | `[4.2,0,0.6]` | -60° | stehen | – | gerade aus der Dachtür gekommen |
| `waeschleine` | `[2,0,3]` | 180° | stehen | – | an der Wäscheleine |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `mond` | hinauf zum Mond |
| `stadt` | über die Brüstung auf die nächtliche Stadt |
| `teleskop` | auf das Teleskop |
| `totale` | schräg über das Dach mit Stadt und Mond dahinter |
| `tuer` | auf die Dachtür |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `schild` | Blechschild an der Dachtür (0.6 × 0.3 m), ohne Text „DACH“ |

### `dampfstrasse`

Straße auf dem türkisen Käferpanzer mit gelben Punkten, heller Weg, bunte Häuser; bauch = der Himmel ist die rosa Bauchdecke der Kröte. Mitte frei.

Art: **außen** · Standardlicht: `sumpftag` · Aliase: `bombardier_back_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `bauch` | true/false | `false` | im Krötenbauch |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `dornstrasse`

Straße auf dem Rücken des Dornteufels: gelbe Haut mit rostroten Flecken, heller Weg, große helle Dornen am Rand, bunte Häuser, hinten Wüste. Mitte frei.

Art: **außen** · Standardlicht: `dorntag` · Aliase: `thorny_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `dornwueste`

Rote Sandwüste mit Dünen, runden Felsen und kleinen Büschen, große Wolken. Mitte frei.

Art: **außen** · Standardlicht: `dorntag` · Aliase: `thorny_desert` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `drachenfluss`

Fluss durch eine kleine Stadt, hinten eine Felswand (oben y 10, z −12; davor gehört die Requisite wasserfall bei [0,−0.5,−10.4], darauf das drachentor bei [0,10,−12.4]). Holzsteg links vorn bis x 0.4 (z 2.2–4.4, y 0), Wasser rechts davon. wasser 0 = ausgetrocknet mit Pfütze bei [0.9,−1.6,6.4]; gruen 0 = verdorrtes Gras.

Art: **außen** · Standardlicht: `duerretag` · Aliase: `dragon_river` · Kamera bleibt im Raum: x -14…14, y -1…24, z -10…32

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wasser` | Zahl (≥ 0, ≤ 1) | `1` | Wasserstand |
| `gruen` | Zahl (≥ 0, ≤ 1) | `0` | Gras und Bäume: 0 dürr, 1 grün |
| `bruecke` | true/false | `false` | rote Bogenbrücke hinten (z −4.5, Lauffläche y 0.9) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `im_wasser` | `[1.6,-0.5,4]` | 0° | schweben | 0 | im Fluss |
| `klippe` | `[4.6,10,-11.6]` | -15° | stehen | – | oben auf der Klippe |
| `steg` | `[-0.5,0,3.4]` | 0° | stehen | – | auf dem Steg |
| `steg_links` | `[-2,0,3.2]` | 0° | stehen | – | Steg links |
| `ufer_links` | `[-5.5,0,1]` | 25° | stehen | – | linkes Ufer |
| `ufer_rechts` | `[5.5,0,1]` | -25° | stehen | – | rechtes Ufer |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Fluss mit Felswand |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `drachenpalast`

Palast des Drachenkönigs auf dem Meeresgrund: Saal ohne Dach aus türkisen Platten, Muschel-Thron links, freier Platz für die Riesen-Säule rechts hinten (Spot „saeule“), Korallenbäume, Gold-Schätze, Seetang, Türme im Hintergrund.

Art: **außen** · Standardlicht: `unterwasser` · Aliase: `dragon_palace`, `meerespalast` · Kamera bleibt im Raum: x -12…12, y 0.25…13, z -5.4…18

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `schaetze` | true/false | `true` | Goldhaufen und Truhen neben dem Thron |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `eingang` | `[0,0,8]` | 180° | stehen | – | Eingang vorn |
| `links` | `[-2,0,1.2]` | 35° | stehen | – | links |
| `mitte` | `[0,0,1.4]` | 0° | stehen | – | Saalmitte |
| `rechts` | `[2,0,1.2]` | -35° | stehen | – | rechts |
| `saeule` | `[2.8,0,-3.9]` | 0° | ablage | 0 | Platz der Riesen-Säule |
| `thron` | `[-3.4,0.9,-3]` | 20° | stehen | – | auf den Stufen vor dem Muschel-Thron |
| `vor_saeule` | `[2.6,0,-0.8]` | 180° | stehen | – | vor der Säule |
| `vor_thron` | `[-1.9,0,0.2]` | 200° | stehen | – | vor dem Thron |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `thron` | Muschel-Thron |
| `totale` | ganzer Saal |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `dschungel`

Regenwald. teil krone = hoch oben zwischen den Wipfeln (kein Boden, unten ein Meer aus Baumkronen, Lianen, Wolken; die Mitte ist frei für das hängende Faultier). teil boden = Waldboden (y 0) mit Riesenstämmen, Farnen, Blumen; Mitte frei. klo = Schild TOILET an einem Stamm rechts hinten (x 2.5).

Art: **außen** · Standardlicht: `dschungeltag` · Aliase: `jungle` · Kamera bleibt im Raum: x -30…30, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `teil` | `krone` \\| `boden` | `krone` | oben oder unten |
| `klo` | true/false | `false` | Klo-Schild |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Wald von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `echsenmeer`

Wasser bis zum Horizont, zieht schnell nach links vorbei (Wasser etwa y 0.35). ruhig = Wasser steht, becken = hinten der bunte aufblasbare Rand eines Kinderbeckens mit riesigen Bäumen dahinter. Mitte frei.

Art: **außen** · Standardlicht: `echsentag` · Aliase: `lizard_sea` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ruhig` | true/false | `false` | Wasser steht |
| `becken` | true/false | `false` | Rand des Kinderbeckens hinten |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `echsenstrasse`

Straße auf dem Rücken der Echse: türkise Schuppen, heller Weg, bunte Häuser hüpfen, hinten zieht das Meer vorbei. ruhig = nichts hüpft, Meer steht. Mitte frei.

Art: **außen** · Standardlicht: `echsentag` · Aliase: `lizard_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ruhig` | true/false | `false` | nichts hüpft |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `echsenwiese`

Sommergarten: Wiese, weißer Zaun, Büsche und Blumen. Mitte frei.

Art: **außen** · Standardlicht: `echsentag` · Aliase: `lizard_garden` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `eisfeld`

Eisebene (Boden y 0, Mitte frei): Eisblöcke, Schneehügel, Schneefall. menge = im Hintergrund stehen viele Pinguin-Papas; polarlicht = Polarlicht am Himmel (für eisnacht).

Art: **außen** · Standardlicht: `eistag` · Aliase: `ice_field` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -12…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `menge` | true/false | `true` | Papas hinten |
| `polarlicht` | true/false | `false` | Polarlicht |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Eis von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `eizimmer`

Zimmer im Ei: cremefarbene runde Schale als Wand, Holzboden, Lichterkette, Bild, Zimmerpflanze, Riss im Dach. Mitte frei.

Art: **innen** · Standardlicht: `eiwarm` · Aliase: `egg_room` · Kamera bleibt im Raum: x -6…6, y 0.1…9, z -4…22

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Zimmer von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `elchkueche`

Warme Küche der Elche: gelbe Wand mit orangem Karo, Fenster mit Sommerbaum, Holzboden; tisch = wir stehen auf dem Küchentisch (karierte Tischdecke). Mitte frei.

Art: **innen** · Standardlicht: `kuechenlicht` · Aliase: `moose_kitchen` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tisch` | true/false | `false` | auf dem Tisch |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `elsternest`

Riesiges Vogelnest aus Zweigen hoch über den Wolken; am Rand Löffel, Münzen, Ringe und Schmuck. Mitte frei.

Art: **außen** · Standardlicht: `goldtag` · Aliase: `magpie_nest` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Sterne und Mond statt Wolken |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `erdnacht`

Die Erde der ersten Menschen bei Nacht: weite, dunkle Hügel mit Kiefern unter dem Sternenhimmel, ohne ein einziges Licht (dazu das Requisit „feuerdorf“). „schnee“ = Winter.

Art: **außen** · Standardlicht: `sternennacht` · Aliase: `dark_earth` · Kamera bleibt im Raum: x -20…20, y 0.12…16, z -14…26

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `schnee` | true/false | `false` | verschneit |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `huegel` | `[0,0,3]` | 180° | stehen | – | vorn auf dem Hügel, Blick ins Tal |
| `mitte` | `[0,0,0]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Tal bis zum Horizont |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `eulenruecken`

Mäusedorf auf dem Eulenrücken (Federboden y 0, Mitte frei): winzige Pilz- und Käsehäuser mit Lichterkette links und rechts, hinten der große runde Hinterkopf der Eule mit der Stadt oben, Mond.

Art: **außen** · Standardlicht: `eulenabend` · Aliase: `owl_back` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Rücken |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `eulenstrasse`

Straße auf dem Eulenkopf (blauer Federboden y 0, Mitte frei): Häuser links/rechts, dahinter Wald, Mond, Sterne. kreisel = der ganze Hintergrund (Mond, Bäume) saust seitlich vorbei wie bei einer Kopfdrehung; hinten = Blick auf den Rücken hinunter mit Mäusedorf-Lichtern; nebenan = zweite Eule mit Stadt fliegt hinten daneben.

Art: **außen** · Standardlicht: `eulenabend` · Aliase: `owl_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `kreisel` | true/false | `false` | Hintergrund saust |
| `leer` | true/false | `false` | nur Seitenhäuser |
| `braun` | true/false | `false` | braune Federn (andere Eule) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `eulenwald`

Nachtwald (Ast als Boden y 0, 12 m breit, für die Eule): großer Mond hinten, Sterne, Tannen; flug = kein Ast, Baumwipfel ziehen unten vorbei.

Art: **außen** · Standardlicht: `eulenabend` · Aliase: `owl_forest` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -10…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `flug` | true/false | `false` | Flug über den Wipfeln |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Wald von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `faultierstrasse`

Straße auf dem Rücken des Faultiers (Boden y 0, Mitte frei): Fell-Büschel in Braun und Moosgrün, bunte Häuschen, Blumen. welt kopfueber = der Waldboden hängt oben, die Bäume wachsen von oben nach unten, der Himmel ist unten. welt boden = richtig herum, riesige Farne und Stämme dahinter. welt nah = nur Stämme und Himmel (Platz hinten für eine riesige Figur).

Art: **außen** · Standardlicht: `dschungeltag` · Aliase: `sloth_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `welt` | `kopfueber` \\| `boden` \\| `nah` | `kopfueber` | wie die Welt steht |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `flamingopool`

Geheimes Schwimmbad im Fuß des Flamingos: vorn heller Beckenrand (y 0, z 1.6 bis 6, Mitte frei), dahinter großes blaues Becken (z −7 bis 1.4, Wasser y −0.15), Palmen, bunte Rutsche rechts hinten, rosa Zehenwände mit weißen Krallen als Rückwand, Lichterketten. gelb = das Wasser schimmert gelblich; nass = Figuren können bei z −1 im Wasser stehen (y −0.9).

Art: **innen** · Standardlicht: `flamingotag` · Aliase: `secret_pool` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `gelb` | true/false | `false` | Wasser gelblich |
| `voll` | true/false | `false` | viele Schwimmringe und Bälle |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Becken von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `flamingosee`

Türkise Lagune: flaches Wasser (y 0, Mitte frei ±8 m) mit Glitzerwellen, heller Salzstrand hinten, pfirsichfarbene Hügel, Palmen, Wolken.

Art: **außen** · Standardlicht: `flamingotag` · Aliase: `flamingo_lagoon` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -10…50

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Lagune von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `flamingostrasse`

Straße auf dem Rücken des Flamingos (Federkuppe y 0 mit hellem Weg, Mitte frei): Häuser links/rechts, dahinter Lagune mit Palmen. farbe rosa\|gruen\|bunt = Federn; schaukelt = der Horizont schwankt; kopf = die Welt dahinter hängt kopfüber; leer = nur Seitenhäuser.

Art: **außen** · Standardlicht: `flamingotag` · Aliase: `flamingo_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | `rosa` \\| `gruen` \\| `bunt` | `rosa` | Farbe der Federn |
| `schaukelt` | true/false | `false` | Horizont schwankt |
| `kopf` | true/false | `false` | Welt steht kopf |
| `leer` | true/false | `false` | nur Seitenhäuser |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `fledermauswald`

Offener Himmel über einer Wiese mit Tannen weit hinten; Mitte frei. nacht = Mond und Sterne.

Art: **außen** · Standardlicht: `fledertag` · Aliase: `bat_forest` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -12…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Mond und Sterne |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Himmel von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `flederstrasse`

Straße auf dem Kopf der Fledermaus: gewölbter orangefarbener Fellboden mit Büscheln, heller Weg (Mitte frei), Häuser, links und rechts hinten zwei riesige Ohren. kopfueber = oben hängt die Wiese mit Bäumen, Kleinkram steigt in den Himmel; nacht = Mond und Sterne; bebt = Häuser hüpfen.

Art: **außen** · Standardlicht: `fledertag` · Aliase: `bat_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `kopfueber` | true/false | `false` | Wiese hängt oben |
| `nacht` | true/false | `false` | Mond und Sterne |
| `bebt` | true/false | `false` | Häuser hüpfen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `flickstube`

Opas Flick-Werkstatt (8 × 6 m, vorn offen): Regale voller Garnrollen und geflickter Dinge, Werkbank links mit Lampe, Schild „WE FIX“, Fenster mit Schnee, runder Teppich. „tuer“ = Türöffnung hinten rechts (x 1.5, z −2.8) für die Figur alt_tuer; „risse“.

Art: **innen** · Standardlicht: `flicklicht` · Aliase: `fixing_workshop` · Kamera bleibt im Raum: x -3.7…3.7, y 0.2…3.5, z -2.6…10

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `schild` | Text (≤ 24 Zeichen) | `WE FIX` | Text auf dem Holzschild |
| `wand` | Farbe | `#3f6f7a` | Wand |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `bank` | `[-1.9,0,-0.6]` | 30° | stehen | – | an der Werkbank |
| `mitte` | `[0,0,0.8]` | 0° | stehen | – | auf dem Teppich |
| `tuer` | `[1.5,0,-2.55]` | 0° | stehen | – | Türplatz |
| `vorn` | `[0,0,2.4]` | 0° | stehen | – | vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | in die Werkstatt |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `freibad`

Freibad: großes Becken mit klarem Wasser und Bahnleinen, Sprungbrett, Bademeister-Hochsitz, Liegewiese mit Liegestühlen und Sonnenschirmen, Kiosk.

<img src="katalog/freibad.jpg" width="180" alt="freibad">

Art: **außen** · Standardlicht: `tag` · Aliase: `schwimmbad`, `pool`, `bad`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wasserfarbe` | Farbe | `#38b6e8` |  |
| `leinen` | true/false | `true` | Bahnleinen im Wasser |
| `liegestuehle` | true/false | `true` |  |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `beckenrand` | `[-2.5,0,0]` | 180° | stehen | – | am vorderen Beckenrand, schaut aufs Wasser |
| `beckenrand_sitzen` | `[1.5,0,-0.78]` | 180° | sitzen | 0.03 | auf dem Beckenrand sitzen, Beine im Wasser (Blick übers Becken) |
| `handtuch` | `[-1.6,0,5.2]` | 90° | liegen | 0.02 | auf dem Handtuch liegen (Kopf links) |
| `hochsitz` | `[-10,1.85,-1.1]` | 90° | sitzen | 1.85 | Bademeister auf dem Hochsitz |
| `kiosk` | `[10.6,0,2.6]` | -90° | stehen | – | vor dem Kiosk |
| `leiter` | `[-8.5,0,-2.6]` | 90° | stehen | – | an der Leiter links |
| `liegestuhl_1` | `[2.1,0,3.15]` | 0° | sitzen | 0.38 | im ersten Liegestuhl |
| `liegestuhl_2` | `[3.6,0,3.15]` | 0° | sitzen | 0.38 | im zweiten Liegestuhl |
| `liegewiese` | `[-3.5,0,3.5]` | 0° | stehen | – | auf der Liegewiese, Blick zur Kamera |
| `links_aussen` | `[-24,0,1.5]` | 90° | stehen | – | außerhalb des Bildes links |
| `rechts_aussen` | `[24,0,1.5]` | -90° | stehen | – | außerhalb des Bildes rechts |
| `sprungbrett` | `[7,0.95,-4.5]` | -90° | stehen | – | vorn auf dem Sprungbrett, Blick übers Becken |
| `wasser_kopf` | `[2.2,-1.25,-2.6]` | 0° | stehen | – | tief im Wasser – nur Kopf und Schultern schauen heraus |
| `wasser_links` | `[-4.5,-1.1,-3.6]` | 20° | stehen | – | im Wasser links |
| `wasser_mitte` | `[0,-1.1,-4.2]` | 0° | stehen | – | im Wasser, Beckenmitte (bis zur Brust im Wasser), Blick zur Kamera |
| `wasser_rechts` | `[4.2,-1.1,-4.8]` | -20° | stehen | – | im Wasser rechts |
| `wasser_vorn` | `[-0.8,-0.75,-2]` | 0° | stehen | – | im flachen Wasser vorn (Kinder: bis zur Brust) |
| `wasseroberflaeche` | `[0,-0.12,-4.2]` | 0° | ablage | – | Wasseroberfläche Beckenmitte (für Effekte wie „platsch“ und schwimmende Requisiten) |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `becken` | flach über die Wasseroberfläche |
| `himmel` | vom Becken steil in den Himmel (wer fällt herunter?) |
| `liegewiese` | auf die Liegestühle |
| `sprungbrett` | auf das Sprungbrett |
| `totale` | hoch über Becken und Liegewiese |
| `von_oben` | senkrecht von oben (alle landen im Becken) |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `kiosk_schild` | Schild über dem Kiosk (2.4 × 0.6 m), ohne Text „KIOSK“ |
| `tafel` | Tafel am Beckenrand (1.0 × 0.7 m), ohne Text „BADEREGELN“ |

### `froschstrasse`

Straße am Rücken des Frosches: rotbrauner gewölbter Boden mit dunklen Flecken, heller Weg in der Mitte (frei), Häuser links/rechts, Tannenspitzen, Wolken. zeit winter = vereister hellblauer Boden mit Zuckerkristallen und Flocken; juli = Sonne, aber weiße Schicht und Flocken; leer = keine Häuser.

Art: **außen** · Standardlicht: `froschtag` · Aliase: `frog_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `zeit` | `winter` \\| `fruehling` \\| `juli` | `fruehling` | Jahreszeit |
| `leer` | true/false | `false` | keine Häuser |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `frostfeld`

Verschneites Feld, dahinter eine seltsam glatte Eiswand mit Rippen, Eiszapfen von oben, Flocken. Mitte frei.

Art: **außen** · Standardlicht: `frosttag` · Aliase: `freezer_field` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `froststrasse`

Straße auf dem hellblau gefrorenen Fell, heller Weg, bunte Häuser mit Schnee, Flocken, hinten die Eiswand. bebt = Häuser wackeln stark. Mitte frei.

Art: **außen** · Standardlicht: `frosttag` · Aliase: `freezer_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `bebt` | true/false | `false` | Erdbeben |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `fuchsstrasse`

Straße auf dem Rücken des Wüstenfuchses: cremefarbenes Fell mit korallroten Büscheln, Sandweg, bunte Häuser, hinten zwei riesige Ohren. nacht: Sterne. Mitte frei.

Art: **außen** · Standardlicht: `fuchstag` · Aliase: `fennec_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Sterne und Mond |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `fuchswueste`

Goldene Sandwüste mit Dünen, Palmen an den Seiten und kleinen Pyramiden hinten. nacht: Sterne und Mond. Mitte frei.

Art: **außen** · Standardlicht: `fuchstag` · Aliase: `fennec_desert` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Sterne und Mond statt Wolken |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `fuenfgipfelberg`

Berg-Gefängnis: riesiger Felsberg mit fünf Gipfeln wie Finger, unten ein Felsspalt, aus dem nur der Kopf des Affenkönigs schaut (Spot „kopf“: Figur mit y ≈ −1.12, der Körper steckt im Boden), rechts daneben ein Loch für die Hand. „wald“ lässt Pfirsichbäume wachsen, „schnee“ und „herbst“ wechseln die Jahreszeit, „gesprengt“ = nach der Befreiung.

Art: **außen** · Standardlicht: `sagentag` · Aliase: `five_peak_mountain`, `berg_gefaengnis` · Kamera bleibt im Raum: x -24…24, y 0.12…22, z -3…30

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wald` | Zahl (≥ 0, ≤ 1) | `0` | wie viele Pfirsichbäume stehen (0 = keine, 1 = Wald) |
| `schnee` | true/false | `false` | Schnee auf Boden und Fels |
| `herbst` | true/false | `false` | trockenes, gelbes Gras |
| `gesprengt` | true/false | `false` | Berg zerborsten: nur noch Trümmer am Boden |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `davor` | `[0,0,2.6]` | 180° | stehen | – | direkt vor dem Kopf, Blick zum Berg |
| `hand` | `[1.05,0.15,1.75]` | 0° | ablage | 0 | Loch für die Hand |
| `kopf` | `[0,-1.12,1]` | 0° | stehen | – | im Felsspalt – nur der Kopf schaut heraus |
| `links` | `[-1.7,0,2.6]` | 140° | stehen | – | links vor dem Berg |
| `siegel` | `[0,2.35,1.72]` | 0° | ablage | 0 | Siegelzettel am Fels über dem Kopf |
| `weg` | `[0,0,9]` | 180° | stehen | – | auf dem Weg zum Berg |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `nah` | der Kopf im Fels |
| `totale` | der ganze Berg |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `garnelenmeer`

Gelber Sandboden mit Wellenrillen, links hinten ein Sandhügel mit dunklem Höhleneingang und Schild HOME, Korallen in Blau, Lila und Orange, Blasen, Lichtstrahlen; nacht. Mitte frei für die Riesen-Garnele.

Art: **außen** · Standardlicht: `garntag` · Aliase: `shrimp_sea` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Nacht |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Sandboden von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `garnelenstrasse`

Straße auf dem Rücken der Garnele: himbeerroter Panzer mit cremefarbenen Querstreifen, bunte Häuser, hinten Wasser und Korallen; toast = überall liegen Toasts; nacht. Mitte frei.

Art: **außen** · Standardlicht: `garntag` · Aliase: `shrimp_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Nacht |
| `toast` | true/false | `false` | überall Toast |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `garten_haus`

Kleines weißes Haus mit leuchtend blauem Dach, Haustür, Rasen mit Hundehütte, weißem Lattenzaun und Gartentor, dahinter Gehweg, Straße und bunte Nachbarhäuser (Vorstadt).

<img src="katalog/garten_haus.jpg" width="180" alt="garten_haus">

Art: **außen** · Standardlicht: `goldene_stunde` · Aliase: `haus_mit_garten`, `kleines_weisses_haus`, `finns_haus`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hausfarbe` | Farbe | `#f7f7f3` | Hauswand (weiß) |
| `dachfarbe` | Farbe | `#1f7ae0` | Dach (leuchtend blau) |
| `tuerfarbe` | Farbe | `#e2574c` | Haustür |
| `tuer` | true/false | `true` | Haustür eingebaut (false = Öffnung frei für das Requisit „haustuer“ am Spot „tuer_platz“) |
| `tuer_offen` | Zahl (≥ 0, ≤ 1) | `0` | eingebaute Tür: 0 = zu, 1 = weit offen (nach innen) |
| `tor` | true/false | `true` | Gartentor eingebaut (false = Lücke frei für das Requisit „gartentor“ am Spot „tor_platz“) |
| `tor_offen` | Zahl (≥ 0, ≤ 1) | `0` | eingebautes Tor: 0 = zu, 1 = weit offen (in den Garten) |
| `hundehuette` | true/false | `true` | Hundehütte im Garten |
| `nachbarn` | true/false | `true` | bunte Nachbarhäuser und Häuser gegenüber |
| `wolken` | ganze Zahl (≥ 0, ≤ 8) | `8` | Wolken am Himmel (0 = klarer Himmel, z. B. für Sterne und Monde) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `ball_platz` | `[1.6,0,0.6]` | 0° | ablage | – | im Gras (der rote Ball) |
| `fenster` | `[1.3,0,-3.35]` | 180° | stehen | – | vor dem großen Fenster, schaut hinein |
| `gegenueber` | `[0,0,12.6]` | 180° | stehen | – | Gehweg gegenüber, Blick zum Haus |
| `gehweg` | `[0,0,3.9]` | 90° | stehen | – | Gehweg vor dem Zaun, Blick nach rechts (+X) |
| `gehweg_links` | `[-7,0,3.9]` | 90° | stehen | – | Gehweg links, Blick nach rechts |
| `gehweg_rechts` | `[7,0,3.9]` | -90° | stehen | – | Gehweg rechts, Blick nach links |
| `huette` | `[4.31,0,-1.62]` | 130° | stehen | – | vor der Hundehütte, schaut hinein |
| `huette_tuer` | `[4.73,0,-1.98]` | -50° | stehen | – | in der Tür der Hundehütte (für den Hund) |
| `links_aussen` | `[-26,0,3.9]` | 90° | stehen | – | außerhalb des Bildes links (zum Hereinlaufen) |
| `napf_platz` | `[-0.45,0,-3.55]` | 0° | ablage | – | neben der Haustür (Hundenapf) |
| `rasen_links` | `[-3.4,0,-0.4]` | 30° | stehen | – | Rasen links |
| `rasen_mitte` | `[0.6,0,-0.8]` | 0° | stehen | – | mitten auf dem Rasen, Blick zur Straße |
| `rasen_rechts` | `[3.4,0,-0.2]` | -30° | stehen | – | Rasen rechts |
| `rasen_sitzen` | `[-0.6,0,-0.4]` | 20° | sitzen | 0 | im Gras sitzen (mit dem Hund spielen) |
| `rechts_aussen` | `[26,0,3.9]` | -90° | stehen | – | außerhalb des Bildes rechts (zum Hereinlaufen) |
| `strasse_links` | `[-10,0,8.3]` | 90° | stehen | – | Straße links |
| `strasse_mitte` | `[0,0,8.3]` | 90° | stehen | – | mitten auf der Straße, Blick nach rechts |
| `strasse_rechts` | `[10,0,8.3]` | -90° | stehen | – | Straße rechts |
| `tor_aussen` | `[2,0,3.6]` | 180° | stehen | – | auf dem Gehweg vor dem Tor, Blick in den Garten |
| `tor_platz` | `[2,0,2.5]` | 0° | ablage | – | Platz für das Requisit „gartentor“ (mit "tor": false) |
| `tuer_innen` | `[-1.4,0,-4.75]` | 0° | stehen | – | gleich hinter der Haustür im Flur (zum Herauskommen) |
| `tuer_platz` | `[-1.4,0,-3.98]` | 0° | ablage | – | Platz für das Requisit „haustuer“ (mit "tuer": false) |
| `vor_tor` | `[2,0,1.6]` | 0° | stehen | – | im Garten vor dem Tor, Blick zur Straße |
| `vor_tuer` | `[-1.4,0,-3.35]` | 0° | stehen | – | vor der Haustür, Blick in den Garten |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `garten` | von der Haustür über den Rasen zum Gartentor |
| `haus` | das weiße Haus mit blauem Dach von der Straße, Zaun und Tor vorn |
| `huette` | nah auf die Hundehütte (Namensschild) |
| `rasen` | flach über den Rasen (Ball im Gras) |
| `strasse` | die Straße entlang, Garten und Haus links |
| `tor` | nah auf das Gartentor (von innen) |
| `totale` | hoch von der Straße: Haus, Garten, Zaun, Straße (Szenenanfang) |
| `tuer` | vom Rasen auf die Haustür |
| `von_oben` | senkrecht von oben |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `huette` | Namensschild über der Tür der Hundehütte (0.62 × 0.18 m), ohne Text unsichtbar – z. B. „BUDDY“ |

### `gefrierfach`

Oberes Fach im Gefrierschrank: weißes Gitterfach, gerippte Rückwand, Eiszapfen, Erbsen liegen herum. Mitte frei.

Art: **innen** · Standardlicht: `frosttag` · Aliase: `freezer_shelf` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `goetterofen`

Der Ofen der Götter. „ansicht“ aussen: haushoher achteckiger Bronze-Ofen (Mitte [0,0,−3], runde Tür vorn auf 2 m Höhe) in einer dunklen Halle mit roten Säulen, Feuer darunter; „tuer“ 0–1 öffnet die Tür. „ansicht“ innen: dunkle Kammer (Radius 3), Glut am Boden, hinten eine polierte Wand; „tuer“ > 0 = helles Licht fällt durch die runde Öffnung rechts.

Art: **innen** · Standardlicht: `ofenglut` · Aliase: `oven_of_the_gods`, `himmelsofen` · Kamera bleibt im Raum: x -7.5…7.5, y 0.2…8, z -2.6…14

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ansicht` | `aussen` \\| `innen` | `aussen` | Ofen von außen oder die Kammer innen |
| `tuer` | Zahl (≥ 0, ≤ 1) | `0` | Tür offen (0–1) |
| `feuer` | Zahl (≥ 0, ≤ 2) | `1` | Stärke der Glut |
| `spiegel` | true/false | `false` | nur innen: hintere Wand als Spiegel – das Spiegelbild ist eine zweite Figur hinter der Scheibe (Scheibe bei z = −3.0; Figur bei z = a → Spiegelbild bei z = −6 − a, richtung = 180 − richtung) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `innen_mitte` | `[0,0,0]` | 0° | stehen | – | Mitte der Kammer (ansicht innen) |
| `links` | `[-2.6,0,1.4]` | 35° | stehen | – | links |
| `mitte` | `[0,0,1.6]` | 0° | stehen | – | vor dem Ofen |
| `rechts` | `[2.6,0,1.4]` | -35° | stehen | – | rechts |
| `spiegel` | `[0,1.3,-2.55]` | 0° | ablage | 1.3 | polierte Wand (ansicht innen) |
| `tuer` | `[0,1.5,-0.55]` | 0° | stehen | – | in der offenen Tür |
| `vor_tuer` | `[0,0,0.6]` | 180° | stehen | – | direkt vor der Tür |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | ganzer Ofen |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `schild` | Schild über der Ofentür (nur aussen) |

### `goldstrasse`

Straße auf dem Rücken des Goldkäfers: goldener glatter Boden mit Funkeln, heller Weg, bunte Häuser, hinten die violette Haartolle und zwei Fühler. rot: roter Panzer mit schwarzen Punkten. Mitte frei.

Art: **außen** · Standardlicht: `goldtag` · Aliase: `gold_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Sterne und Mond statt Wolken |
| `rot` | true/false | `false` | roter Panzer mit schwarzen Punkten |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `goldwiese`

Riesiges grünes Blatt als Boden mit Blattadern und Tautropfen, an den Seiten lila und pinke Winden-Blüten, hinten Hügel. Mitte frei.

Art: **außen** · Standardlicht: `goldtag` · Aliase: `gold_leaf` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Sterne und Mond statt Wolken |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `gruseldaecher`

Hoch über der Gruselstadt: breites, flaches Dach als Bühne für Kämpfe (9 × 6 m) mit Brüstung und zwei Schornsteinen, dahinter ein Meer aus schiefen Dächern mit hellen Dachfenstern und der Uhrturm links. Spots „first“ (Nachbardach hinten, erhöht) und „turm“ (oben auf dem Uhrturm). Mond = Requisit „mondauge“.

Art: **außen** · Standardlicht: `gruselnacht` · Aliase: `spooky_rooftops`, `daecher_nacht` · Kamera bleibt im Raum: x -9…9, y 0.15…14, z -9…16

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `fenster` | Zahl (≥ 0, ≤ 1) | `0.55` | Anteil heller Dachfenster |
| `truemmer` | true/false | `false` | kaputte Ziegel, ein Schornstein umgestürzt (nach dem Kampf) |
| `uhrzeit` | Zahl (≥ 0, ≤ 12) | `11.9` | Uhrzeit am Turm |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `first` | `[1.6,1.62,-7.6]` | 0° | stehen | 1.62 | First des Nachbardachs hinten |
| `kamin_links` | `[-3.5,2.06,-1.7]` | 20° | stehen | 2.06 | oben auf dem linken Schornstein |
| `kamin_rechts` | `[3.6,1.86,-1.9]` | -20° | stehen | 1.86 | oben auf dem rechten Schornstein |
| `links` | `[-2.2,0,0.6]` | 40° | stehen | – | links |
| `mitte` | `[0,0,0.6]` | 0° | stehen | – | Dachmitte |
| `rechts` | `[2.2,0,0.6]` | -40° | stehen | – | rechts |
| `turm` | `[-8.2,13.75,-20.4]` | 25° | stehen | 13.75 | oben auf dem Dachfirst des Uhrturms |
| `vorne` | `[0,0,2.2]` | 180° | stehen | – | vorn, Blick nach hinten |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Dachbühne mit Dächermeer |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `gruselstadt`

Enge Gasse einer unheimlichen Kleinstadt: schiefe Fachwerkhäuser, leuchtende Fenster, krumme Laternen, Kopfsteinpflaster, Uhrturm am Ende, Schilder „NO WHISTLING“. „fenster“ = Anteil heller Fenster, „laternen“ = wie viele Laternen-Paare vorn noch brennen (6 = alle, 0 = dunkel). Mond = Requisit „mondauge“.

Art: **außen** · Standardlicht: `gruselnacht` · Aliase: `spooky_town`, `geisterstadt` · Kamera bleibt im Raum: x -3.4…3.4, y 0.2…14, z -22…15

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `fenster` | Zahl (≥ 0, ≤ 1) | `0.65` | Anteil heller Fenster |
| `laternen` | ganze Zahl (≥ 0, ≤ 6) | `6` | brennende Laternen-Paare, von vorn gezählt |
| `schilder` | true/false | `true` | Schilder „NO WHISTLING“ |
| `uhrzeit` | Zahl (≥ 0, ≤ 12) | `9` | Uhrzeit am Turm (9.5 = halb zehn) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `haustuer` | `[2,0.2,-0.75]` | -35° | stehen | 0.2 | auf der Stufe vor der Haustür der Schwestern (rechts) |
| `hinten` | `[0,0,-8]` | 0° | stehen | – | weiter hinten |
| `links` | `[-1.6,0,1.2]` | 25° | stehen | – | links |
| `mitte` | `[0,0,1.5]` | 0° | stehen | – | Gassenmitte |
| `rechts` | `[1.6,0,1.2]` | -25° | stehen | – | rechts |
| `schild` | `[-2.35,0,2.6]` | 20° | stehen | – | beim Schild |
| `weit` | `[0,0,-17]` | 0° | stehen | – | ganz hinten vor dem Uhrturm |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | die ganze Gasse mit Uhrturm |
| `turm` | Blick hinauf zum Uhrturm |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `guertelfluss`

Flussgrund unter Wasser (Boden y 0, Mitte frei ±7 m): Kiesel, Steine, Wasserpflanzen, Lichtstrahlen, Blasen, kleine Fische, die staunend vorbeischwimmen.

Art: **außen** · Standardlicht: `guertelwasser` · Aliase: `river_bottom` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -10…50

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Flussgrund |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `guertelstrasse`

Straße auf dem Panzer (mintgrüner Boden mit dunkleren Gürteln quer, y 0, Mitte frei): Häuser links/rechts, dahinter Herbsthügel, Bäume, Wolken. sprung = die Landschaft hinten saust im Takt hoch und runter, als würde die Stadt springen; wasser = Fluss statt Himmel (Blasen, Pflanzen); nass = Pfützen.

Art: **außen** · Standardlicht: `guerteltag` · Aliase: `armadillo_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `sprung` | true/false | `false` | Stadt springt |
| `wasser` | true/false | `false` | unter Wasser |
| `nass` | true/false | `false` | Pfützen |
| `leer` | true/false | `false` | nur Seitenhäuser |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `guertelstube`

Wohnzimmer (Boden y 0, Mitte frei; Rückwand z -2.6, Decke y 4.3) mit rosa Tapete und Fenster in die Herbstlandschaft; an der Decke kleben Pfannkuchen, Sirup tropft.

Art: **innen** · Standardlicht: `guerteltag` · Aliase: `pancake_room` · Kamera bleibt im Raum: x -4…4, y 0.2…5.4, z -2…14

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,1]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Zimmer von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `guertelwiese`

Herbstwiese (Boden y 0, Mitte frei ±8 m): Hügel, bunte Bäume, Wolken; fluss = breiter blauer Fluss vorn quer (z 4 bis 8).

Art: **außen** · Standardlicht: `guerteltag` · Aliase: `autumn_meadow` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -10…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `fluss` | true/false | `false` | Fluss vorn |
| `laeuft` | true/false | `false` | Hintergrund zieht vorbei |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Wiese von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `gurkenbauch`

Im Inneren der Seegurke: weicher pfirsichrosa Tunnel mit dicken Ringen und bunter Lichterkette. Mitte frei.

Art: **innen** · Standardlicht: `gurkbauch` · Aliase: `cucumber_inside` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `gurkenmeer`

Heller sandiger Meeresboden mit bunten Korallen an den Seiten und aufsteigenden Blasen. Mitte frei.

Art: **außen** · Standardlicht: `gurktag` · Aliase: `cucumber_reef` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `gurkenstrasse`

Straße auf dem Rücken der Seegurke: orange Haut mit türkisen Noppen, heller Weg, bunte Häuser, hinten pinke Tentakel. weich: Häuser und Noppen schwabbeln; stein: alles grau und hart. Mitte frei.

Art: **außen** · Standardlicht: `gurktag` · Aliase: `cucumber_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `weich` | true/false | `false` | alles wackelt wie Pudding |
| `stein` | true/false | `false` | Haut ist grau wie Stein |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `hasenfell`

Oben auf dem Rücken des Riesenhasen: weiche, rosige Haut als gewölbter Hügel (Mitte y 0 und flach), überall stehen kleine Leute (farbe = ihre Hemden), hinten ragen die zwei riesigen Hasenohren auf, dahinter Himmel. Mitte frei (x -2.4 bis 2.4, z 1 bis 6). boden = was man unten vom Land sieht.

Art: **außen** · Standardlicht: `hasentag` · Aliase: `hare_back` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | `braun` \\| `weiss` \\| `rosa` | `braun` | Hemden der Leute |
| `boden` | `matsch` \\| `schnee` \\| `sommer` | `matsch` | Land unten |
| `leer` | true/false | `false` | keine Hintergrundleute |
| `flocken` | true/false | `false` | Schneefall |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Rücken von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `hasenwiese`

Weites Feld für Riesentiere (Mitte frei, y 0): boden matsch = brauner Acker mit Furchen und Pfützen, schnee = weiß, sommer = grün. Kahle Bäume, Tannen, Hügel, Wolken. flocken = es schneit. tief = Boden so viele Meter weiter unten (wenn der Adler hoch oben fliegt).

Art: **außen** · Standardlicht: `hasentag` · Aliase: `hare_field` · Kamera bleibt im Raum: x -60…60, y -20…70, z -50…70

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `boden` | `matsch` \\| `schnee` \\| `sommer` | `matsch` | Untergrund |
| `flocken` | true/false | `false` | Schneefall |
| `tief` | Zahl (≥ 0, ≤ 60) | `0` | Boden tiefer (Meter) |
| `tempo` | Zahl (≥ 0, ≤ 40) | `0` | Wolken ziehen vorbei (m/s) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,0]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Feld von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `himmelsreich`

Das Himmelsreich: Platz aus hellen Steinplatten auf einem Wolkenmeer, dahinter der große Palast, seitlich Säulen und Laternen, schwebende Felsen; „tor“ = großes Himmelstor hinten statt Palast (Textfläche „tor“), „thron“ = Thron des Himmels in der Mitte hinten, „zerstoert“ = Vision vom Angriff.

Art: **außen** · Standardlicht: `himmelslicht` · Aliase: `heaven_palace`, `wolkenreich` · Kamera bleibt im Raum: x -22…22, y -4…20, z -7…28

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `aufbau` | `palast` \\| `tor` \\| `thron` \\| `rand` \\| `garten` | `palast` | palast = großer Palast hinten; tor = Himmelstor; thron = Thronhalle; rand = Wolkenrand zum Hinunterschauen; garten = Pfirsichgarten mit Tor |
| `zerstoert` | true/false | `false` | umgestürzte Säulen und Trümmer |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `hinten` | `[0,0,-3.2]` | 0° | stehen | – | hinten vor dem Palast |
| `links` | `[-2.4,0,1]` | 35° | stehen | – | links |
| `mitte` | `[0,0,1]` | 0° | stehen | – | Platzmitte |
| `rand` | `[0,0,4.6]` | 0° | stehen | – | vorderer Wolkenrand |
| `rand_links` | `[-1.1,0,4.4]` | 10° | stehen | – | Rand links |
| `rand_rechts` | `[1.1,0,4.4]` | -10° | stehen | – | Rand rechts |
| `rechts` | `[2.4,0,1]` | -35° | stehen | – | rechts |
| `thron` | `[0,1.3,-4.4]` | 0° | stehen | – | auf der Thronstufe (aufbau thron) |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `rand` | von unten auf den Wolkenrand |
| `totale` | Platz mit Palast |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `tor` | Schild am Himmelstor (aufbau tor/garten) |

### `himmelsweite`

Weite Fluglandschaft für Wolkenritte und Sprünge: Wolken ringsum, unten Meer mit Inseln („unten: meer“), eine große Weltkugel („kugel“) oder nur Wolken („wolken“).

Art: **außen** · Standardlicht: `sagentag` · Aliase: `cloud_sky`, `flugwelt` · Kamera bleibt im Raum: x -60…60, y -12…60, z -50…60

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `unten` | `meer` \\| `kugel` \\| `wolken` | `meer` | was unter den Wolken liegt |
| `tiefe` | Zahl (≥ 0.1, ≤ 40) | `11` | „meer“: so weit liegt der Meeresspiegel unter y = 0 (0.3 = Bootsfahrt auf dem Meer) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-9,-0.5,0]` | 90° | schweben | – | links im Bild |
| `mitte` | `[0,0,0]` | 90° | schweben | – | freie Luft |
| `rechts` | `[9,1.2,0]` | 90° | schweben | – | rechts im Bild |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Seitenblick auf den Flug |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `hoatzinbaum`

Dschungel: dicker Ast als Boden, hinten riesiger Baumstamm mit Rinde, Lianen und Blätter. klettert = kein Ast, die Rinde läuft nach unten (man klettert hoch). Mitte frei.

Art: **außen** · Standardlicht: `hoatzintag` · Aliase: `claw_tree` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `klettert` | true/false | `false` | Rinde läuft nach unten |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `hoatzinfluss`

Türkiser Dschungelfluss mit Wellen, Seerosen und Blüten, hinten Ufer und Wald. Mitte frei (Wasser bei y 0).

Art: **außen** · Standardlicht: `hoatzintag` · Aliase: `stink_river` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `hoatzinnest`

Riesiges Nest hoch über dem Dschungel: Boden aus Zweigen und Federn, hinten dicker Nestrand, Blätter, Himmel mit Wolken. Mitte frei.

Art: **außen** · Standardlicht: `hoatzintag` · Aliase: `giant_nest_top` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `hoatzinstrasse`

Straße auf dem braunen Federrücken, heller Weg, bunte Häuser, hinten der Hinterkopf mit riesigem orangem Irokesen, Wald. Mitte frei.

Art: **außen** · Standardlicht: `hoatzintag` · Aliase: `stinkbird_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `igelstrasse`

Straße am Rücken des Igels: brauner gewölbter Boden, heller Weg in der Mitte (frei), Häuser und hohe Riesenstacheln mit türkisen Spitzen, Wolken. schaum = Farbe von Schaumbergen am Rand (leer = keiner); umgedreht = Stadt hängt kopfüber von oben, Sachen fallen; leer = keine Häuser.

Art: **außen** · Standardlicht: `igeltag` · Aliase: `hedgehog_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `schaum` | Text | "" | Schaumfarbe, z. B. #b8f8d8 |
| `umgedreht` | true/false | `false` | alles hängt von oben |
| `leer` | true/false | `false` | keine Häuser |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `igelwiese`

Herbstwiese (Boden y 0, Mitte frei): bunte Laubbäume links/rechts/hinten, Pilze, fallende Blätter, Wolken. hochzeit = Blumenbögen, Girlanden und weiße Stühle seitlich.

Art: **außen** · Standardlicht: `igeltag` · Aliase: `hedgehog_meadow` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -12…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hochzeit` | true/false | `false` | Hochzeits-Deko |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Wiese von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `kaeferwiese`

Goldgrüne Savanne mit Schirmbäumen und Gras, die nach rechts vorbeizieht (rollt = Tempo, 0 = steht); nacht = Milchstraße und Sterne. Mitte frei für den Riesenkäfer.

Art: **außen** · Standardlicht: `kaefertag` · Aliase: `beetle_savanna` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `rollt` | Zahl (≥ 0, ≤ 8) | `1` | Tempo der Landschaft |
| `nacht` | true/false | `false` | Milchstraße |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Savanne von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `kaengurustrasse`

Straße auf dem Rücken des Kängurus (Boden y 0, Mitte frei): orangebraunes Fell mit Härchen, bunte Häuser. springt = jede Sekunde ein Sprung: die Steppe dahinter saust auf und ab, die Häuser heben kurz ab. hinten steppe \| leer (nur Himmel, Platz für eine Riesenfigur) \| beutel (vorn unten der Rand der Tasche mit Schild KEEP OUT rechts bei x 1.6).

Art: **außen** · Standardlicht: `steppentag` · Aliase: `kangaroo_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `springt` | true/false | `false` | Sprünge |
| `hinten` | `steppe` \\| `leer` \\| `beutel` | `steppe` | Hintergrund |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `kamelstrasse`

Straße auf dem Höcker des Kamels (Boden y 0, Mitte frei): karamellbraunes Fell, bunte Häuser, dahinter tief unten die Wüste. schief = Grad, um die alles nach links kippt (Drehpunkt x 0; Figuren bei x bekommen y = x * tan(schief)). leer = ohne Häuser.

Art: **außen** · Standardlicht: `wuestentag` · Aliase: `camel_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `schief` | Zahl (≥ -30, ≤ 30) | `0` | Kippwinkel in Grad |
| `leer` | true/false | `false` | ohne Häuser |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `katzenmaul`

Im Maul der Riesenkatze: weicher rosa Zungenboden mit Noppen (y 0), weiße Reißzähne rechts und links und oben, gerippter rosa Gaumen, dunkler Rachen hinten mit Zäpfchen, eine alte Fischgräte (x -2.6, z -2) und Sabber-Pfützen.

Art: **außen** · Standardlicht: `maullicht` · Aliase: `cat_mouth` · Kamera bleibt im Raum: x -10…10, y 0.1…16, z -12…26

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `graete` | true/false | `true` | Fischgräte |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,2.5]` | 0° | stehen | – | auf der Zunge |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Maul von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `kinderzimmer`

Buntes Kinderzimmer: Bett, Schreibtisch, Spielzeugregal, Fenster, Teppich, Poster – auf Wunsch mit Geburtstags-Deko.

<img src="katalog/kinderzimmer.jpg" width="180" alt="kinderzimmer">

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `kids_room`, `zimmer` · Kamera bleibt im Raum: x -2.65…2.65, y 0.25…2.65, z -2.35…2.35

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wandfarbe` | Farbe | `#bfe3f2` | Wandfarbe (Tapete mit Punkten) |
| `tapete` | `punkte` \\| `streifen` \\| `karo` \\| `keins` | `punkte` |  |
| `bettfarbe` | Farbe | `#f6a5c0` | Bettdecke |
| `lampe_z` | Zahl (≥ -2, ≤ 2.2) | `0.1` | Tiefe der Deckenlampe (große Figuren: 2, dann hängt sie hinter der Kamera) |
| `teppichfarbe` | Farbe | `#f7cf2d` |  |
| `geburtstag` | true/false | `true` | Geburtstags-Deko: Wimpelkette, Luftballons, Banner |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `bett_ablage` | `[-2.15,0.56,-0.4]` | 0° | ablage | – | auf der Bettdecke |
| `bett_liegen` | `[-2.15,0,-1.25]` | 0° | liegen | 0.5 | im Bett liegen (Kopf auf dem Kissen hinten) |
| `bett_sitzen` | `[-1.85,0,-0.9]` | 90° | sitzen | 0.5 | auf der Bettkante sitzen (Blick in den Raum) |
| `boden` | `[-0.4,0,0.1]` | 30° | sitzen | 0 | auf dem Teppich sitzen |
| `fenster` | `[0.8,0,-1.85]` | 180° | stehen | – | am Fenster, schaut hinaus |
| `geschenk` | `[0.35,0,0]` | 0° | ablage | – | Boden in der Zimmermitte (für das Geburtstagsgeschenk) |
| `mitte` | `[-0.55,0,0.85]` | 0° | stehen | – | Zimmermitte auf dem Teppich, Blick zur Kamera |
| `regal` | `[-0.75,0,-1.6]` | 180° | stehen | – | vor dem Spielzeugregal |
| `schrank` | `[-1.6,0,1.55]` | -90° | stehen | – | vor dem Kleiderschrank |
| `schreibtisch` | `[1.9,0,0.75]` | 90° | sitzen | 0.42 | am Schreibtisch auf dem Stuhl (Blick zur rechten Wand) |
| `schreibtisch_ablage` | `[2.4,0.66,0.75]` | 0° | ablage | – | auf dem Schreibtisch |
| `tuer` | `[2.2,0,1.75]` | -90° | stehen | – | gerade zur Tür hereingekommen (rechts vorn) |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `bett` | auf das Bett |
| `fenster` | Richtung Fenster |
| `geschenk` | schräg von vorn auf das Geschenk in der Zimmermitte |
| `schreibtisch` | auf den Schreibtisch |
| `totale` | aus der vorderen rechten Ecke über das ganze Zimmer |
| `tuer` | auf die Tür |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `banner` | Geburtstags-Banner über dem Bett (1.6 × 0.4 m; ohne Text „ALLES GUTE!“) |
| `poster` | Poster rechts neben dem Fenster (0.6 × 0.8 m) |

### `kippzimmer`

Rundes Kinderzimmer im Augen-Haus: Rückwand z -3.4 mit blau-grüner Tapete, Bett, Teppich, Lampe, Regal, Esstisch. kipp = das ganze Zimmer ist um 90 Grad gekippt: der Fußboden ist jetzt die rechte Wand, das Bett klebt daran, man steht auf der alten linken Wand mit Fenster und Bild.

Art: **innen** · Standardlicht: `pfautag` · Aliase: `tilted_room` · Kamera bleibt im Raum: x -8…8, y 0.1…14, z -6…24

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `kipp` | true/false | `false` | um 90 Grad gekippt |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,0]` | 0° | stehen | – | Mitte |
| `vorn` | `[0,0,2]` | 0° | stehen | – | vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

_keine_

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `kistenwelt`

Im Riesen-Pappkarton: hohe Pappwände mit Löchern, durch die Licht fällt, Boden aus Wellpappe (y 0), hinten mehrere bunte Schwänze mit leuchtenden Häuschen wie kleine Hügel, Lichterketten dazwischen. offen = oben schaut das Riesen-Zimmer mit Decke herein. buehne = Holzbühne mit Scheinwerfern hinten (z -3).

Art: **außen** · Standardlicht: `geckonacht` · Aliase: `inside_box` · Kamera bleibt im Raum: x -12…12, y 0.1…20, z -10…30

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `buehne` | true/false | `false` | Bühne |
| `tanz` | Zahl (≥ 0, ≤ 1) | `0` | Schwänze tanzen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Karton innen |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `klassenzimmer`

Grundschul-Klassenzimmer: Tafel mit Kreidetext, Uhr, Lehrerpult, neun Schultische, Fenster mit Sonne, Weltkarte, Regal.

<img src="katalog/klassenzimmer.jpg" width="180" alt="klassenzimmer">

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `klasse`, `classroom`, `schulklasse` · Kamera bleibt im Raum: x -3.85…3.85, y 0.25…2.85, z -3.35…3.35

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wandfarbe` | Farbe | `#f3ead0` |  |
| `uhrzeit` | Text (≤ 5 Zeichen) | `10:00` | Uhrzeit der Wanduhr über der Tafel |
| `tischfarbe` | Farbe | `#d9b27c` |  |
| `stuhlfarbe` | Farbe | `#e0703a` |  |
| `hefte` | true/false | `true` | Hefte und Stifte auf den Tischen (als Teil des Raums – schweben lassen geht nur mit Requisiten) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `fenster` | `[-3.3,0,0.4]` | -90° | stehen | – | am Fenster, schaut hinaus |
| `gang_links` | `[-1.1,0,0.6]` | 180° | stehen | – | im Gang zwischen den Tischreihen links |
| `gang_rechts` | `[1.1,0,0.6]` | 180° | stehen | – | im Gang zwischen den Tischreihen rechts |
| `hinten` | `[0,0,3.05]` | 180° | stehen | – | ganz hinten, Blick zur Tafel |
| `lehrer` | `[0.9,0,-2.75]` | 0° | stehen | – | vorn an der Tafel, Blick zur Klasse |
| `platz_1` | `[-2.2,0,-0.55]` | 180° | sitzen | 0.36 | Schülerplatz 1 (Reihe 1, links), Blick zur Tafel |
| `platz_2` | `[0,0,-0.55]` | 180° | sitzen | 0.36 | Schülerplatz 2 (Reihe 1, Mitte), Blick zur Tafel |
| `platz_3` | `[2.2,0,-0.55]` | 180° | sitzen | 0.36 | Schülerplatz 3 (Reihe 1, rechts), Blick zur Tafel |
| `platz_4` | `[-2.2,0,1.1]` | 180° | sitzen | 0.36 | Schülerplatz 4 (Reihe 2, links), Blick zur Tafel |
| `platz_5` | `[0,0,1.1]` | 180° | sitzen | 0.36 | Schülerplatz 5 (Reihe 2, Mitte), Blick zur Tafel |
| `platz_6` | `[2.2,0,1.1]` | 180° | sitzen | 0.36 | Schülerplatz 6 (Reihe 2, rechts), Blick zur Tafel |
| `platz_7` | `[-2.2,0,2.75]` | 180° | sitzen | 0.36 | Schülerplatz 7 (Reihe 3, links), Blick zur Tafel |
| `platz_8` | `[0,0,2.75]` | 180° | sitzen | 0.36 | Schülerplatz 8 (Reihe 3, Mitte), Blick zur Tafel |
| `platz_9` | `[2.2,0,2.75]` | 180° | sitzen | 0.36 | Schülerplatz 9 (Reihe 3, rechts), Blick zur Tafel |
| `pult` | `[2.6,0.75,-2.3]` | 0° | ablage | – | auf dem Lehrerpult |
| `pult_stuhl` | `[2.6,0,-2.95]` | 0° | sitzen | 0.45 | Lehrerstuhl hinter dem Pult |
| `regal` | `[3.2,0,0.6]` | 90° | stehen | – | am Regal an der rechten Wand |
| `tafel` | `[-0.6,0,-2.95]` | 180° | stehen | – | direkt an der Tafel, schreibt/zeigt |
| `tisch_1` | `[-2.2,0.62,-1.05]` | 0° | ablage | – | auf Schultisch 1 (Stifte, Hefte) |
| `tisch_2` | `[0,0.62,-1.05]` | 0° | ablage | – | auf Schultisch 2 (Stifte, Hefte) |
| `tisch_3` | `[2.2,0.62,-1.05]` | 0° | ablage | – | auf Schultisch 3 (Stifte, Hefte) |
| `tisch_4` | `[-2.2,0.62,0.6]` | 0° | ablage | – | auf Schultisch 4 (Stifte, Hefte) |
| `tisch_5` | `[0,0.62,0.6]` | 0° | ablage | – | auf Schultisch 5 (Stifte, Hefte) |
| `tisch_6` | `[2.2,0.62,0.6]` | 0° | ablage | – | auf Schultisch 6 (Stifte, Hefte) |
| `tisch_7` | `[-2.2,0.62,2.25]` | 0° | ablage | – | auf Schultisch 7 (Stifte, Hefte) |
| `tisch_8` | `[0,0.62,2.25]` | 0° | ablage | – | auf Schultisch 8 (Stifte, Hefte) |
| `tisch_9` | `[2.2,0.62,2.25]` | 0° | ablage | – | auf Schultisch 9 (Stifte, Hefte) |
| `tuer` | `[3.4,0,2.6]` | -90° | stehen | – | gerade zur Tür hereingekommen (rechts hinten) |
| `vorn_mitte` | `[0,0,-1.9]` | 0° | stehen | – | vorn vor der Klasse, Blick zu den Kindern |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `fenster` | zur Fensterseite (Gegenlicht) |
| `klasse` | von der Tafelseite auf die Gesichter der Kinder |
| `tafel` | aus der Klasse auf Tafel und Lehrkraft |
| `totale` | von hinten rechts über die Klasse zur Tafel |
| `uhr` | auf die Uhr über der Tafel |
| `von_oben` | von der Decke herab auf die Tische |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `plakat` | Plakat an der rechten Wand (1.0 × 0.7 m) |
| `tafel` | die grüne Tafel (3.2 × 1.25 m) – Kreideschrift, z. B. „2 + 2 = ?“ |

### `kolihimmel`

Bunte Blumenwiese und Wolken ziehen vorbei (rollt = Tempo, negativ = rückwärts, 0 = steht); nacht = Mond und Sterne; ast = dicker Ast unter den Füßen des schlafenden Vogels. Mitte frei für den Riesenkolibri.

Art: **außen** · Standardlicht: `kolitag` · Aliase: `hummingbird_sky` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `rollt` | Zahl (≥ -8, ≤ 8) | `1` | Tempo der Landschaft |
| `nacht` | true/false | `false` | Mondnacht |
| `ast` | true/false | `false` | Ast zum Schlafen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Wiese von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `kolistrasse`

Straße aus türkisen Federn auf dem Kolibri, bunte Häuser links und rechts, Mitte frei. bebt = alles zittert; dreht = Himmel dreht sich (der Vogel fliegt im Kreis); wind = Flugstreifen; nacht = Mond und Sterne.

Art: **außen** · Standardlicht: `kolitag` · Aliase: `hummingbird_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `bebt` | true/false | `false` | zittert |
| `dreht` | Zahl (≥ 0, ≤ 6) | `0` | Himmel dreht sich |
| `wind` | Zahl (≥ 0, ≤ 6) | `0` | Flugstreifen |
| `nacht` | true/false | `false` | Mondnacht |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `kopfzimmer`

Zimmer, das kopfüber hängt: Boden ist die weiße Zimmerdecke mit einer Lampe, die nach oben steht (x 1.7, z 0); auf dem Haufen links Stuhl, Kissen, Bücher; ganz oben (y 5) klebt der Holzboden mit Teppich und Tür kopfüber, Fenster und Bild stehen kopf. Platz für Figuren x -1 bis 1, z 1 bis 4.

Art: **innen** · Standardlicht: `raupentag` · Aliase: `upside_down_room` · Kamera bleibt im Raum: x -6…6, y 0.1…9, z -6…16

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,2.5]` | 0° | stehen | – | auf der Zimmerdecke |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Zimmer von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `krabbenriff`

Meeresboden mit rosa Sand, roten, gelben und lila Korallen, Seegras, Blasen und Lichtstrahlen; nacht = dunkles Wasser. Mitte frei für die Riesen-Krabbe.

Art: **außen** · Standardlicht: `krabtag` · Aliase: `crab_reef` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Nacht |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Riff von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `krabbenstrasse`

Straße auf dem Rücken der Krabbe: gelber Panzer mit Klett-Haken, Weg aus blauen und weißen Platten, bunte Häuser, hinten Korallen und zwei Augen-Stiele; pink = alles pink mit Discokugeln; leer = Häuser fehlen, nur Haken; nacht. Mitte frei.

Art: **außen** · Standardlicht: `krabtag` · Aliase: `crab_back_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Nacht |
| `pink` | true/false | `false` | alles pink |
| `leer` | true/false | `false` | Häuser fehlen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `krachplatz`

Festplatz der lautesten Stadt (18 × 40 m frei): runder bunter Kampfboden bei (0,0,2), Tribünen links und rechts ab x ±9, Häuser mit Trichterdächern, Wimpelketten, hinten offene Hügel. licht = wie viele Fenster leuchten.

Art: **außen** · Standardlicht: `krachabend` · Aliase: `loud_square` · Kamera bleibt im Raum: x -13…13, y 0.12…28, z -9…44

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `licht` | Zahl (≥ 0, ≤ 1) | `0.3` | Fensterlicht |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-3,0,5]` | 20° | stehen | – | links |
| `mitte` | `[0,0,5]` | 0° | stehen | – | Platzmitte |
| `rechts` | `[3,0,5]` | -20° | stehen | – | rechts |
| `vorn` | `[0,0,10]` | 0° | stehen | – | vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Festplatz |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `kraehenfeld`

Goldenes Stoppelfeld mit runden Strohballen, Hügeln und Strommasten im Hintergrund. Mitte frei.

Art: **außen** · Standardlicht: `kraehtag` · Aliase: `crow_field` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `kraehenkueche`

Opas gemütliche Küche: gestreifte Tapete, Küchenzeile, Fenster, Karoboden. Mitte frei.

Art: **innen** · Standardlicht: `kraehinnen` · Aliase: `grandpas_kitchen` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `kraehenstrasse`

Straße auf dem Rücken der Krähe: indigoblauer Federboden, heller Weg, bunte Häuser mit Briefkästen. Mitte frei.

Art: **außen** · Standardlicht: `kraehtag` · Aliase: `crow_back_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `kragenbusch`

Australischer Busch: rote Erde, weiße Eukalyptusbäume, Termitenhügel, gelbe Grasbüschel, weite Hügel. laeuft = Landschaft saust nach hinten weg (Flucht auf die Kamera zu). ast = dicker Ast hoch im Baum statt Boden. nacht = großer Mond und Sterne. Mitte frei.

Art: **außen** · Standardlicht: `kragentag` · Aliase: `frill_outback` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `laeuft` | true/false | `false` | Landschaft saust nach hinten |
| `ast` | true/false | `false` | auf einem Ast |
| `nacht` | true/false | `false` | Mond und Sterne |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `kragenmaul`

Im Echsenmaul: rosa Zunge als Boden, dunkelroter Rachen mit Zäpfchen, oben und unten weiße Zähne. er = blaue Echse (lila Rachen, blaue Lippen). Mitte frei.

Art: **innen** · Standardlicht: `kragenmund` · Aliase: `frill_mouth` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `er` | true/false | `false` | Maul der blauen Echse |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `kragenstrasse`

Straße auf dem orangen Echsen-Kragen: gelb-orange Rippen, heller Weg, bunte Häuser, hinten der riesige grüne Echsenkopf mit pinken Zacken, Wolken. wackelt = alles bebt. nacht = Mond und Sterne. Mitte frei.

Art: **außen** · Standardlicht: `kragentag` · Aliase: `frill_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wackelt` | true/false | `false` | alles bebt |
| `nacht` | true/false | `false` | Mond und Sterne |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `krakenhaut`

Auf der Haut des Kraken: runder Hautboden aus großen Schuppen-Platten (Platz vorn z 0–8 frei, y 0), davor/dahinter Meer. Für die Reihen dahinter die Requisite brettermenge bei [0,0,-1.5]. haeuser = kleine Häuser am Rand; kopf = der Krakenkopf mit Auge als Berg am Horizont; art reich = Kopfviertel mit Pool und Palmen.

Art: **außen** · Standardlicht: `unterwasser` · Aliase: `skin_town` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -30…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e8703c` | Hautfarbe des Bodens |
| `haeuser` | true/false | `true` | Häuser am Rand |
| `kopf` | true/false | `false` | Kopf am Horizont |
| `art` | `spitze` \\| `reich` \\| `leer` | `spitze` | Viertel |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-1.3,0,3]` | 15° | stehen | – | links |
| `mitte` | `[0,0,3.4]` | 0° | stehen | – | Platz vorn |
| `rechts` | `[1.3,0,3]` | -15° | stehen | – | rechts |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Viertel von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `kroetenbauch`

Im Bauch der Kröte: rosa Höhle mit dicken Falten, grünen Pfützen und ein paar Fliegen. Mitte frei.

Art: **innen** · Standardlicht: `bauchlicht` · Aliase: `toad_belly` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `kueche`

Familienküche: Küchenzeile mit Herd und Spüle unter dem Fenster, Kühlschrank-Ecke, Esstisch mit vier Stühlen, Hängelampe.

<img src="katalog/kueche.jpg" width="180" alt="kueche">

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `kitchen`, `kuechenzimmer` · Kamera bleibt im Raum: x -3.05…3.05, y 0.25…2.75, z -2.65…2.65

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wandfarbe` | Farbe | `#f6e7c8` | Wandfarbe |
| `schrankfarbe` | Farbe | `#9fd3c7` | Küchenschränke |
| `fliesenfarbe` | Farbe | `#ffffff` | Fliesenspiegel |
| `bodenfarbe` | Farbe | `#e2d6c2` | Bodenfliesen |
| `kuehlschrank` | true/false | `true` | Kühlschrank in der Ecke (false = Ecke frei, z. B. für ein Kühlschrank-Haustier) |
| `kuehlschrankfarbe` | Farbe | `#e9f1f4` |  |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `arbeitsplatte` | `[1.85,0.95,-2.45]` | 0° | ablage | – | Arbeitsplatte rechts vom Herd (Toaster, Kuchen …) |
| `arbeitsplatte_links` | `[-1.15,0.95,-2.45]` | 0° | ablage | – | Arbeitsplatte links neben der Spüle |
| `boden` | `[-1.2,0,1.4]` | 30° | sitzen | 0 | auf dem Küchenboden sitzen |
| `herd` | `[1.05,0,-1.75]` | 180° | stehen | – | am Herd |
| `kuehlschrank` | `[-2.55,0,-1.25]` | 180° | stehen | – | vor dem Kühlschrank, schaut hinein |
| `kuehlschrank_ecke` | `[-2.55,0,-2.4]` | 0° | ablage | – | Platz des Kühlschranks (für ein Kühlschrank-Requisit oder -Haustier) |
| `mitte` | `[-0.9,0,0.7]` | 0° | stehen | – | freie Fläche vorn links, Blick zur Kamera |
| `neben_kuehlschrank` | `[-1.7,0,-1.3]` | -60° | stehen | – | neben der Kühlschrank-Ecke, schräg zur Kamera |
| `spuele` | `[-0.5,0,-1.75]` | 180° | stehen | – | an der Spüle unter dem Fenster |
| `stuhl_hinten_links` | `[0.45,0,-0.3]` | 0° | sitzen | 0.45 | Stuhl hinter dem Tisch links (Blick zur Kamera) |
| `stuhl_hinten_rechts` | `[1.15,0,-0.3]` | 0° | sitzen | 0.45 | Stuhl hinter dem Tisch rechts (Blick zur Kamera) |
| `stuhl_links` | `[-0.32,0,0.3]` | 90° | sitzen | 0.45 | Stuhl am linken Tischende |
| `stuhl_rechts` | `[1.92,0,0.3]` | -90° | sitzen | 0.45 | Stuhl am rechten Tischende |
| `tisch` | `[0.8,0.75,0.3]` | 0° | ablage | – | auf dem Esstisch |
| `tuer` | `[2.6,0,1.75]` | -90° | stehen | – | gerade zur Tür hereingekommen (rechts vorn) |
| `vorn` | `[0.6,0,1.6]` | 0° | stehen | – | vorn vor dem Tisch |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `kuechenzeile` | auf Herd, Spüle und Fenster |
| `kuehlschrank` | auf die Kühlschrank-Ecke |
| `tisch` | frontal auf den Esstisch |
| `totale` | von vorn über die ganze Küche: Kühlschrank-Ecke, Küchenzeile, Esstisch |
| `tuer` | auf die Tür |
| `von_oben` | von der Decke herab |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `kalender` | Wandkalender rechts neben dem Fenster (0.5 × 0.6 m) |
| `zettel` | Zettel an der Kühlschranktür (0.3 × 0.4 m), z. B. „Nicht füttern!“ – nur mit Parameter kuehlschrank = true |

### `kugelstrasse`

Straße oben auf der rollenden Kugel: brauner, runder Boden mit Halmen; Häuser und Weg ziehen unter den Füßen nach hinten weg (tempo, 0 = steht). nacht = Milchstraße; neu = neue, goldbraune Kugel. Mitte frei.

Art: **außen** · Standardlicht: `kaefertag` · Aliase: `ball_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ -8, ≤ 8) | `1` | Rolltempo |
| `nacht` | true/false | `false` | Milchstraße |
| `neu` | true/false | `false` | neue Kugel |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `labor`

Erfinderwerkstatt: Werkbank mit Werkzeug, Regal mit leuchtenden Gläsern, große Maschine mit Hebel und Leuchtröhren, Tafel mit Formeln, Teslaspule.

<img src="katalog/labor.jpg" width="180" alt="labor">

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `erfinderwerkstatt`, `werkstatt`, `lab` · Kamera bleibt im Raum: x -3.85…3.85, y 0.25…2.85, z -2.85…2.85

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `leuchtfarbe` | Farbe | `#7ad151` | Farbe der Leuchtröhren und Gläser |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `fenster` | `[0.1,0,-2.3]` | 180° | stehen | – | am Fenster |
| `hebel` | `[3,0,-0.9]` | 180° | stehen | – | am großen Hebel der Maschine |
| `hocker` | `[-0.6,0,-1.3]` | 180° | sitzen | 0.62 | auf dem Hocker vor der Werkbank |
| `maschine` | `[1,0,-1]` | -150° | stehen | – | vor der großen Maschine |
| `mitte` | `[0.2,0,0.9]` | 0° | stehen | – | Raummitte, Blick zur Kamera |
| `tafel` | `[-3,0,0.6]` | -90° | stehen | – | an der Tafel, erklärt |
| `tesla` | `[2.9,0,1.6]` | -120° | stehen | – | neben der Teslaspule |
| `tuer` | `[3.3,0,2.2]` | -90° | stehen | – | gerade hereingekommen (rechts vorn) |
| `werkbank` | `[-1.8,0,-1.55]` | 180° | stehen | – | an der Werkbank, arbeitet |
| `werkbank_ablage` | `[-1.5,0.9,-2.45]` | 0° | ablage | – | auf der Werkbank |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `maschine` | auf die große Maschine |
| `tafel` | auf die Formeltafel |
| `tesla` | auf die Teslaspule |
| `totale` | aus der vorderen linken Ecke über die Werkstatt |
| `werkbank` | auf die Werkbank |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `schild` | Warnschild an der Maschine (0.6 × 0.4 m), ohne Text „VORSICHT!“ |
| `tafel` | Tafel an der linken Wand (2.4 × 1.2 m) – Formeln, Pläne, „E = Eis²“ |

### `landstrasse_nacht`

Feldweg der Llanos bei Nacht (Boden y 0, Weg x ±2.6, z 18 bis −46): dunkles hohes Gras, Holzzaun, Palmen, ferne Hügel, riesiger Vollmond hinten (z −50). mond = Durchmesser in m, mond_x/mond_y = Lage. lauf (m/s) = Landschaft zieht auf die Kamera zu (Gehen/Rennen). huette = beleuchtete Hütte hinten auf dem Weg (z −9).

Art: **außen** · Standardlicht: `llanonacht` · Aliase: `dirt_road_night` · Kamera bleibt im Raum: x -6…6, y 0.12…18, z -20…30

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `mond` | Zahl (≥ 0, ≤ 40) | `13` | Durchmesser des Monds |
| `mond_x` | Zahl (≥ -30, ≤ 30) | `6` | Mond seitlich |
| `mond_y` | Zahl (≥ 0, ≤ 40) | `17` | Mond Höhe |
| `lauf` | Zahl (≥ -20, ≤ 20) | `0` | Tempo der Landschaft |
| `huette` | true/false | `false` | Hütte mit Licht |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `hinten` | `[0,0,-6]` | 0° | stehen | – | weit hinten |
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte des Wegs |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Weg mit Mond |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `laubbaum`

Heller Baum voller Riesenblätter. Mitte frei, dort liegt ein dicker Ast (Oberkante y 0). augen = jedes Blatt hat Augen und Beinchen (lauter wandelnde Blätter). tanzt 0..1 = alle schaukeln und hüpfen im Takt. spitze = ganz oben: viel Himmel, kaum Blätter hinter der Mitte. leer = nur kahle Äste.

Art: **außen** · Standardlicht: `blatttag` · Aliase: `leafy_tree` · Kamera bleibt im Raum: x -40…40, y -10…40, z -20…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `augen` | true/false | `false` | Blätter haben Augen |
| `tanzt` | Zahl (≥ 0, ≤ 1) | `0` | Tanz |
| `spitze` | true/false | `false` | Baumspitze |
| `party` | true/false | `false` | Wimpelketten und bunte Lichter |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,0]` | 0° | stehen | – | auf dem Ast |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Ast von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `laubengarten`

Garten der Laubenvogel-Dame: Blumenhecke, weißer Zaun, helle Wege. Mitte frei für ihre Sammlung.

Art: **außen** · Standardlicht: `laubabend` · Aliase: `lady_garden` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `laubenstrasse`

Straße auf dem Rücken des Laubenvogels: blauer Federboden, heller Weg, bunte Häuser; gelb = alles gelb angemalt, sogar Boden und Häuser. Mitte frei.

Art: **außen** · Standardlicht: `laubtag` · Aliase: `bowerbird_back_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `gelb` | true/false | `false` | alles gelb angemalt |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `laubenwald`

Waldlichtung in warmen Farben mit einer Laube aus Zweigen (zwei gebogene Wände) im Hintergrund. Mitte frei.

Art: **außen** · Standardlicht: `laubtag` · Aliase: `bower_forest` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `lebens_bad`

Badezimmer aus Sicht eines Handys: riesige offene Toilette mit Wasser (Schüssel-Mitte x 0, z 0, Wasser bei y 1.5, Rand bei y 2.6), Spülkasten, Papierrolle rechts, Fenster links, Fliesen.

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `giant_bathroom`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wandfarbe` | Farbe | `#a9dfe6` | Wandfliesen |
| `wandfarbe2` | Farbe | `#8fd0da` | zweite Wandfliesen-Farbe |
| `boden` | Farbe | `#f3f6f8` | Bodenfliesen |
| `boden2` | Farbe | `#5f7f95` | zweite Bodenfliesen-Farbe |
| `deckel` | true/false | `true` | Deckel hochgeklappt sichtbar |
| `wasser` | Farbe | `#6fc6f2` | Wasserfarbe |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `boden` | `[1.6,0,3.4]` | 0° | stehen | – | auf dem Boden vor der Toilette |
| `rand` | `[0,2.72,1.45]` | 0° | stehen | – | auf dem vorderen Rand der Brille |
| `wasser` | `[0,0.75,0.05]` | 0° | stehen | – | steht im Wasser der Schüssel (Füße unter Wasser) |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `schuessel` | von oben in die Schüssel |
| `totale` | auf die Toilette |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `lebens_boden`

Schulflur aus Sicht eines Schuhs (etwa 5-mal so groß wie echt): glänzende Bodenfliesen, riesige Spinde mit Lüftungsschlitzen, Sockelleiste, Licht von der Tür rechts.

Art: **innen** · Standardlicht: `lebens_studio` · Aliase: `giant_floor`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `spinde` | Farbe | `#3f7fd0` | Spinde |
| `spinde2` | Farbe | `#f2b134` | jeder dritte Spind |
| `boden` | Farbe | `#dfc9a2` | Fliesen |
| `boden2` | Farbe | `#c2a476` | zweite Fliesenfarbe |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-1.1,0,0.1]` | 10° | stehen | – | links |
| `mitte` | `[0,0,0]` | 0° | stehen | – | mitten auf dem Boden |
| `rechts` | `[1.1,0,0.1]` | -10° | stehen | – | rechts |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | über den Boden |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `lebens_buchse`

In der Ladebuchse des Handys (Ding-Welt): runder Metalltunnel, hinten die Zunge mit goldenen Kontakten. „staub“ 0..1 = graue Hosentaschen-Flusen verstopfen alles, 0 = blitzsauber.

Art: **innen** · Standardlicht: `lebens_studio` · Aliase: `inside_charging_port`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `staub` | Zahl (≥ 0, ≤ 1) | `0` | Flusen |
| `farbe` | Farbe | `#7f93b8` | Metall |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-0.75,0,0.4]` | 10° | stehen | – | links |
| `mitte` | `[0,0,0.4]` | 0° | stehen | – | in der Buchse |
| `rechts` | `[0.75,0,0.4]` | -10° | stehen | – | rechts |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von außen hinein |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `lebens_erde`

Schnitt durch Fußboden und Erde: oben Zimmerboden bei y 3.6 (Platz für den Router), darunter Erde mit Steinen und eine Wurm-Höhle (Boden y 0, x −1.7…1.7).

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `underground_section`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `erde` | Farbe | `#6b4327` | Erde |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `hoehle` | `[0,0,0.2]` | 0° | stehen | – | in der Höhle |
| `oben` | `[0,3.6,0.2]` | 0° | stehen | – | auf dem Zimmerboden |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Schnitt |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `lebens_garten`

Vorgarten im 3D-Trickfilm-Look, echte Größe: Plattenweg zur Kamera, Rasen mit Halmen und Blumen, rundes Häuschen mit Tür (z −4), Büsche, Zaun, Bäume, Wolken.

Art: **außen** · Standardlicht: `lebens_studio` · Aliase: `cartoon_garden`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `haus` | Farbe | `#ff8a6b` | Hauswand |
| `dach` | Farbe | `#4c6fb5` | Dach |
| `tuer` | Farbe | `#2fa58c` | Haustür |
| `rasen` | Farbe | `#6cc04a` | Rasen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-1.1,0,-0.4]` | 10° | stehen | – | links |
| `rechts` | `[1.1,0,-0.4]` | -10° | stehen | – | rechts |
| `weg` | `[0,0,0]` | 0° | stehen | – | auf dem Weg |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | auf das Haus |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `lebens_kueche`

Freie Küche in echter Größe ohne Tisch und Stühle (viel Platz vor der Kamera): Schrankzeile links und rechts, Lücke für den sprechenden Kühlschrank bei x 0, z −0.9, Fenster, Schachbrettboden.

Art: **innen** · Standardlicht: `lebens_studio` · Aliase: `open_kitchen`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wandfarbe` | Farbe | `#ffe3b8` | Wand |
| `schrank` | Farbe | `#4fb3a2` | Schränke |
| `nacht` | true/false | `false` | dunkles Fenster |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `davor` | `[0.8,0,0.3]` | -40° | stehen | – | davor |
| `luecke` | `[0,0,-0.9]` | 0° | stehen | – | Kühlschrank-Platz |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | in die Küche |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `lebens_kuehl`

Im Kühlschrank (Ding-Welt). teil fach = Glasfach bei y 0 (x −2.4…2.4, Rückwand z −2), darüber zweites Fach bei y 2.7; teil tuer = Innenseite der Kühlschranktür mit Flaschenbügel (Stehfläche y 0, Bügel bei z 0.75); teil gefrier = vereistes Gefrierfach; teil hinaus = Blick aus dem Kühlschrank in die dunkle Küche (Kamera bei z ≈ −2, Riese „lebens_du“ bei z ≈ 4).

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `inside_fridge`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `teil` | `fach` \\| `tuer` \\| `gefrier` \\| `hinaus` | `fach` | welcher Teil |
| `essen` | true/false | `true` | Riesen-Lebensmittel im Hintergrund |
| `waerme` | true/false | `false` | Tür: warmes Sonnenlicht |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `hinten` | `[0,0,-1.2]` | 0° | stehen | – | ganz hinten an der Rückwand |
| `links` | `[-1.1,0,0.1]` | 10° | stehen | – | links |
| `mitte` | `[0,0,0]` | 0° | stehen | – | auf dem Glasfach |
| `rechts` | `[1.1,0,0.1]` | -10° | stehen | – | rechts |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | ins Fach |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `lebens_mikrowelle_innen`

Im Inneren der Mikrowelle (Ding-Welt): helle runde Wände, rechts die Lampe hinter einem Lochgitter, unten ein großer Glas-Drehteller. „an“ = warmes Licht und der Teller dreht sich.

Art: **innen** · Standardlicht: `lebens_studio` · Aliase: `inside_microwave`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `an` | true/false | `true` | läuft (warmes Licht, Teller dreht) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-0.8,0.12,0.6]` | 10° | stehen | – | links |
| `mitte` | `[0,0.12,0.4]` | 0° | stehen | – | Mitte des Drehtellers |
| `rechts` | `[0.8,0.12,0.6]` | -10° | stehen | – | rechts |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von der Tür hinein |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `lebens_mundhoehle`

Im Mund (Ding-Welt): Zunge als weicher Boden (y 0), links, rechts und hinten Backenzähne auf Zahnfleisch, dahinter der dunkle Rachen mit Zäpfchen, oben die obere Zahnreihe. „schutz“ = Zähne tragen die schimmernde Zahnpasta-Schicht, „nacht“ = Mund fast zu, dunkel.

Art: **innen** · Standardlicht: `lebens_studio` · Aliase: `inside_mouth`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `schutz` | true/false | `false` | Schutzschicht auf den Zähnen |
| `flecken` | true/false | `false` | braune Flecken |
| `nacht` | true/false | `false` | dunkel |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-0.7,0,0.5]` | 10° | stehen | – | links |
| `mitte` | `[0,0,0.6]` | 0° | stehen | – | auf der Zunge |
| `rechts` | `[0.7,0,0.5]` | -10° | stehen | – | rechts |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von den Lippen hinein |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `lebens_schrank`

Enger Holzschrank (x −1.7…1.7, Rückwand z −1.4, Decke y 2.7) mit Schuhkarton, Staubsauger-Schlauch und Kabeln; „tueren“ = geschlossene Türen von außen (Vorderseite z 1.3).

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `dark_cupboard`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `holz` | Farbe | `#8a5a38` | Holz |
| `tueren` | true/false | `false` | Türen zu, Blick von außen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,0]` | 0° | stehen | – | im Schrank |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | in den Schrank |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `lebens_spuele`

Riesiges Spülbecken (Beckenboden y 0, x −3…3, Rückwand z −2.2), Fliesen dahinter; „wasser“ = Becken voll mit warmem Wasser und Schaum (Oberfläche y 0.55).

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `giant_sink`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `fliese` | Farbe | `#bfe6dc` | Fliesen |
| `wasser` | true/false | `false` | Wasser und Schaum |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,0]` | 0° | stehen | – | im Becken |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | ins Becken |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `lebens_spuelraum`

Im Inneren der Spülmaschine (Ding-Welt): Edelstahl-Wände, oben ein Korb mit Gläsern, Boden mit Mulde; „filter“ = blauer Filter-Deckel mit Griff in der Mitte (Spot „filter“), „loch“ = Filter ist raus, dunkles Loch mit Schleim. „nass“ = Tropfen an den Wänden, „dunkel“ = Tür fast zu.

Art: **innen** · Standardlicht: `lebens_studio` · Aliase: `inside_dishwasher`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `filter` | true/false | `false` | Filter-Deckel sichtbar |
| `loch` | true/false | `false` | offenes Filter-Loch |
| `nass` | true/false | `false` | Tropfen |
| `dunkel` | true/false | `false` | dunkel |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `filter` | `[0,0,0]` | 0° | stehen | – | auf dem Filter |
| `links` | `[-0.7,0,0.6]` | 10° | stehen | – | links |
| `mitte` | `[0,0,0.6]` | 0° | stehen | – | Mitte |
| `rechts` | `[0.7,0,0.6]` | -10° | stehen | – | rechts |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von der Tür hinein |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `lebens_tisch`

Tischplatte aus Sicht eines Handys (y = 0, x −8…8, z −3…4.5), dahinter Platz für den Riesen „lebens_du“ (z ≈ −5, y ≈ −5.2), Wand mit Fenster; je nach „stil“ Küchen- oder Schreibtisch-Sachen in Riesengröße.

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `giant_table`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `stil` | `schreibtisch` \\| `kueche` \\| `leer` | `schreibtisch` | was auf dem Tisch steht |
| `wandfarbe` | Farbe | `#ffd9a8` | Wandfarbe |
| `holz` | Farbe | `#c98f55` | Tischplatte |
| `fenster` | true/false | `true` | Fenster hinten links |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `kante` | `[0,0,4.2]` | 0° | stehen | – | an der vorderen Tischkante |
| `links` | `[-1.1,0,0.1]` | 15° | stehen | – | links |
| `mitte` | `[0,0,0]` | 0° | stehen | – | mitten auf dem Tisch |
| `rechts` | `[1.1,0,0.1]` | -15° | stehen | – | rechts |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | über den Tisch |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `lebens_winter`

Verschneite Einfahrt in echter Größe: eigenes Haus links (Tür x −3.6, z −2.6), Nachbarhaus rechts (Tür x 4.2, z −4.6), Auto-Platz bei (0,0,0) mit Front nach +Z, Schneehaufen, Laterne, Zaun. „eisbahn“ = spiegelglatte Eisfläche vor dem Auto; „nacht“ = beleuchtete Fenster.

Art: **außen** · Standardlicht: `lebens_wintertag` · Aliase: `snowy_driveway`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `haus` | Farbe | `#e2874c` | eigenes Haus |
| `haus2` | Farbe | `#7fb3d5` | Nachbarhaus |
| `eisbahn` | true/false | `false` | Eisfläche vor dem Auto |
| `nacht` | true/false | `false` | Fenster und Laterne leuchten |
| `himmel` | Farbe | `#8cc2f2` | Himmel |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `auto` | `[0,0,0]` | 0° | stehen | – | Auto-Platz |
| `fahrer` | `[-1.5,0,0.7]` | 60° | stehen | – | neben dem Auto links |
| `haustuer` | `[-3.6,0.16,-2]` | 20° | stehen | – | vor der eigenen Haustür |
| `nachbar` | `[4.1,0.16,-4]` | -20° | stehen | – | vor der Tür des Nachbarn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | auf die Einfahrt |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `lebens_wohnzimmer`

Rundes Trickfilm-Wohnzimmer in echter Größe: Sofa hinten (z −1.6), Teppich, Fenster, Lampe, Pflanze, Bilder; viel Platz vorn. „tisch“ = runder Tisch mit kleinem Router in der Mitte (0, 0, 0.95).

Art: **innen** · Standardlicht: `lebens_studio` · Aliase: `cartoon_living_room`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wandfarbe` | Farbe | `#8fc7c2` | Wand |
| `sofa` | Farbe | `#f08a5d` | Sofa |
| `teppich` | Farbe | `#f6d58a` | Teppich |
| `tisch` | true/false | `false` | runder Tisch mit Router vorn |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,0.2]` | 0° | stehen | – | auf dem Teppich |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | ins Zimmer |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `leierflur`

Flur im Haus: Holzboden, türkise Tapete mit Punkten, Bilderrahmen, Teppich, Lampe. Mitte frei für eine Tür.

Art: **innen** · Standardlicht: `leierzimmer` · Aliase: `lyrebird_hallway` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Flur von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `leierstrasse`

Straße auf dem Rücken des Leierschwanzes: zimtroter Federboden, Weg aus cremefarbenen Platten, bunte Häuser, hinten steht der riesige gestreifte Leier-Schwanz; nacht. Mitte frei.

Art: **außen** · Standardlicht: `leiertag` · Aliase: `lyrebird_back_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Nacht |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `leierwald`

Wald aus türkisgrünen Baumfarnen mit runder Tanzfläche aus Erde, Hügeln und Glühwürmchen; nacht = Mond und Sterne. Mitte frei für den Riesen-Vogel.

Art: **außen** · Standardlicht: `leiertag` · Aliase: `fern_forest` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Nacht |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Wald von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `letzter_huegel`

Runder grüner Hügel mit dem großen Baum (Baum bei (2.4,0,−2.4), Schaukel, Kuppe y 0, x ±5, z −4 bis 6) mitten im weißen Nichts: nur Weiß ringsum, am Rand zerfällt der Boden in schwebende Würfel. dorf = statt des Nichts liegt das warme Dorf unten im Tal.

Art: **außen** · Standardlicht: `goldene_stunde_hell` · Aliase: `last_hill` · Kamera bleibt im Raum: x -9…9, y 0.12…14, z -7…26

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `dorf` | true/false | `false` | Dorf im Tal statt Nichts |
| `rest` | Zahl (≥ 0.3, ≤ 1) | `1` | wie viel vom Hügel noch da ist |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | auf der Kuppe |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Hügel und Baum |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `marktplatz`

Autofreier Marktplatz: Kopfsteinpflaster, Brunnen, Rathaus mit Uhrturm, bunte Giebelhäuser, Marktstände, Café, Wimpelketten.

<img src="katalog/marktplatz.jpg" width="180" alt="marktplatz">

Art: **außen** · Standardlicht: `goldene_stunde` · Aliase: `marktplatz_stadt`, `market_square`, `platz`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `uhrzeit` | Text (≤ 5 Zeichen) | `10:00` | Uhrzeit der Rathausuhr |
| `wimpel` | true/false | `true` | Wimpelketten über dem Platz |
| `marktstaende` | true/false | `true` |  |
| `tauben` | true/false | `true` |  |
| `wolken` | true/false | `true` | Wolken am Himmel (nachts besser false) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `bank` | `[-5.2,0,6.65]` | 0° | sitzen | 0.45 | Bank vorn links |
| `brunnen` | `[1.6,0,-0.4]` | -20° | stehen | – | vor dem Brunnen, Blick zur Kamera |
| `brunnenrand` | `[0,0,-1.2]` | 0° | sitzen | 0.5 | vorn auf dem Brunnenrand sitzen (Blick zur Kamera) |
| `cafe_tisch` | `[9.3,0,-3.8]` | 90° | sitzen | 0.45 | am Cafétisch sitzen |
| `cafe_tisch2` | `[10.7,0,-3.8]` | -90° | sitzen | 0.45 | am Cafétisch gegenüber |
| `eiswagen_platz` | `[6.5,0,0.5]` | 90° | ablage | – | Stellplatz für den Eiswagen (Requisit „eiswagen“, Fenster zur Kamera) |
| `links_aussen` | `[-26,0,4]` | 90° | stehen | – | außerhalb des Bildes links |
| `marktstand` | `[-7.9,0,-3.4]` | -90° | stehen | – | vor dem Obststand (Kunde) |
| `platz_links` | `[-9,0,3.5]` | 90° | stehen | – | linke Platzseite, Blick nach rechts (Start einer Verfolgung) |
| `platz_mitte` | `[0,0,3]` | 0° | stehen | – | Platzmitte vor dem Brunnen, Blick zur Kamera |
| `platz_rechts` | `[9,0,3.5]` | -90° | stehen | – | rechte Platzseite, Blick nach links |
| `rathaus_tuer` | `[0,0,-12.6]` | 0° | stehen | – | vor der Rathaustür |
| `rechts_aussen` | `[26,0,4]` | -90° | stehen | – | außerhalb des Bildes rechts |
| `verkaeufer` | `[-10.35,0,-3.4]` | 90° | stehen | – | hinter dem Obststand (Verkäufer) |
| `vor_eiswagen` | `[6.5,0,2.8]` | 180° | stehen | – | vor dem Verkaufsfenster des Eiswagens |
| `vorn` | `[0,0,8]` | 0° | stehen | – | vorn auf dem Platz |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `brunnen` | auf den Brunnen |
| `cafe` | auf das Café |
| `platz` | flach über den ganzen Platz zum Rathaus |
| `quer` | quer über den Platz (gut für Verfolgungsjagden) |
| `rathaus` | hinauf zum Rathaus und zur Uhr |
| `totale` | hoch über den Platz mit Brunnen und Rathaus |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `cafe_schild` | Schild über dem Café (3 × 0.6 m), ohne Text „CAFÉ“ |
| `marktstand_schild` | Schild am Obststand (1.4 × 0.45 m), ohne Text „FRISCH!“ |
| `rathaus_schild` | Schild über den Rathaus-Arkaden (5 × 0.9 m), ohne Text „RATHAUS“ |

### `medusainsel`

Die Insel am Ende der Welt: grüner, verwilderter Garten mit hellen Steinplatten, zerbrochenen Marmorsäulen, schlanken Zypressen und Mohnblumen, hinten die Ruine eines kleinen Hauses mit dunklem Eingang (z ≈ −7), ringsum Meer. Die Mitte bleibt frei für Statuen und Figuren.

Art: **außen** · Standardlicht: `inselmond` · Aliase: `medusa_island`, `stone_garden` · Kamera bleibt im Raum: x -13…13, y 0.12…13, z -5…24

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `haus` | true/false | `true` | Ruine mit Eingang |
| `feuer` | true/false | `true` | zwei Feuerschalen am Eingang |
| `wolken` | Farbe | `#f4dfe4` | Wolkenfarbe |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `eingang` | `[0,0,-4.6]` | 0° | stehen | – | vor dem Eingang der Ruine |
| `links` | `[-2,0,1.4]` | 50° | stehen | – | links |
| `mitte` | `[0,0,1]` | 0° | stehen | – | Mitte des Gartens |
| `rechts` | `[2,0,1.4]` | -50° | stehen | – | rechts |
| `strand` | `[0,0,8]` | 180° | stehen | – | am Ufer, Blick zur Insel |
| `vorn` | `[0,0,4]` | 0° | stehen | – | vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Garten und Ruine |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `meeresriff`

Heller Meeresboden für Riesentiere (freie Mitte 16 m): boden sand, koralle (rosa Korallenfeld), schach (versunkenes Schachbrett mit Figuren) oder fels (graue Brocken). Hinten Riff, Seegras, Lichtstrahlen, Blasen, Fische.

Art: **außen** · Standardlicht: `unterwasser` · Aliase: `reef` · Kamera bleibt im Raum: x -40…40, y 0.15…40, z -30…60

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `boden` | `sand` \\| `koralle` \\| `schach` \\| `fels` | `sand` | Untergrund |
| `fische` | true/false | `true` | bunte Fische |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,0]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Riff von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `meistertempel`

Tempelhof des alten Meisters auf einem Berggipfel über den Wolken: Steinhof mit Sitzkissen, Lehrpodest, Pagode mit Vordertür und kleiner Hintertür, Laternen, Kiefern, Tor.

Art: **außen** · Standardlicht: `sagentag` · Aliase: `master_temple`, `bergtempel` · Kamera bleibt im Raum: x -14…14, y 0.3…14, z -4.6…20

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tor` | true/false | `false` | Tor vorn (z = 9.4) zeigen – Kamera dann im Hof oder draußen davor |
| `kissen` | true/false | `true` | Reihen roter Sitzkissen im Hof |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `hintertuer` | `[5.7,0,-1.4]` | 180° | stehen | – | vor der kleinen Hintertür rechts |
| `links` | `[-2.2,0,1.6]` | 150° | stehen | – | links im Hof |
| `mitte` | `[0,0,1.6]` | 180° | stehen | – | Hofmitte, Blick zum Podest |
| `podest` | `[0,0.5,-1.9]` | 0° | stehen | – | Lehrpodest |
| `rand` | `[-6.6,0,3.6]` | -60° | stehen | – | Rand mit Wolkenblick |
| `rechts` | `[2.2,0,1.6]` | -150° | stehen | – | rechts im Hof |
| `tor` | `[0,0,8.6]` | 0° | stehen | – | am Tor vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `hintertuer` | kleine Hintertür |
| `totale` | Hof mit Pagode |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `mullpalast`

Prächtige unterirdische Halle: lila Boden mit rotem Teppich, goldene Säulen, rote Vorhänge, leuchtende Kristalle, hinten ein großer goldener Thronrücken. leer = ohne Thron. Mitte frei.

Art: **außen** · Standardlicht: `mullprunk` · Aliase: `molerat_palace` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `leer` | true/false | `false` | ohne Thron |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `mullstrasse`

Straße auf rosa Faltenhaut im Tunnel: heller Weg, bunte Häuser, hinten der riesige gelbe Grubenhelm mit leuchtender Lampe. wackelt = alles bebt (Fahrt). Mitte frei.

Art: **außen** · Standardlicht: `mulltag` · Aliase: `molerat_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wackelt` | true/false | `false` | Helm bebt, Erde saust vorbei |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `mulltunnel`

Runder brauner Erdtunnel von der Seite: Erdboden, gewölbte Wand mit bunten Steinen, Wurzeln von oben, Laternen, Knochen. laeuft = alles saust nach links vorbei (Fahrt rückwärts). Mitte frei.

Art: **außen** · Standardlicht: `mulltag` · Aliase: `molerat_tunnel` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `laeuft` | true/false | `false` | Wand saust vorbei |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `muschelstrand`

Weiter heller Sandstrand (Boden y 0, Mitte frei), hinten türkises Meer mit Schaum, links und rechts Palmen, Muscheln und Seesterne. muell = Strandmüll liegt herum (Flasche, Deckel, Strohhalme, Entchen).

Art: **außen** · Standardlicht: `muscheltag` · Aliase: `shell_beach` · Kamera bleibt im Raum: x -40…40, y 0.1…40, z -20…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `muell` | true/false | `false` | Strandmüll |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Strand von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `muschelstrasse`

Oben auf der Behausung (Boden y 0), bunte Häuschen, dahinter tief unten Strand und Meer. art rosa = rosa-weiß geringeltes Schneckenhaus mit Spitze hinten. art dose = silberner Dosenboden mit rotem Rand und Lasche, Häuser schief. art gold = goldene Muschel mit weißem Balkongeländer, viel Platz, Springbrunnen. eng = Häuser stehen dicht aneinander gequetscht. gepackt = Kisten und Koffer stehen bereit.

Art: **außen** · Standardlicht: `muscheltag` · Aliase: `shell_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `rosa` \\| `dose` \\| `gold` | `rosa` | Untergrund |
| `eng` | true/false | `false` | gequetscht |
| `gepackt` | true/false | `false` | Umzugskisten |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `nachtfluss`

Der Fluss, auf dem nachts die Sonne unter der Erde fährt: dunkelblaue Felsufer, riesige Säulen mit Goldbändern, funkelnde Deckensterne. Das Boot (sonnenbarke) steht bei [0,0,0] mit Bug nach +Z, alles andere zieht mit „tempo“ vorbei. trocken = nur Sand; haeuser = der Fluss fließt nachts durch eine Wohnstraße (Mond, Häuser mit Fensterlicht).

Art: **außen** · Standardlicht: `nachtfahrt` · Aliase: `river_under_the_world` · Kamera bleibt im Raum: x -8.5…8.5, y 0.15…11, z -14…30

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ -12, ≤ 24) | `2.4` | Fahrt des Bootes in Metern je Sekunde (Umgebung zieht nach hinten; 0 = steht) |
| `trocken` | true/false | `false` | Fluss ausgetrunken: Sandboden mit Muscheln |
| `haeuser` | true/false | `false` | Wohnstraße statt Säulenhalle |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `bug` | `[0,0.55,2.3]` | 0° | stehen | 0.55 | vorn auf dem Boot |
| `deck` | `[0,0.55,0.4]` | 0° | stehen | 0.55 | Mitte des Bootes |
| `heck` | `[0,0.55,-1.6]` | 0° | stehen | 0.55 | hinten auf dem Boot |
| `ufer` | `[-6.2,0.25,3]` | 60° | stehen | – | linkes Ufer |
| `wasser` | `[0,-0.05,9]` | 180° | stehen | – | vor dem Boot |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Boot von vorn, dahinter die Säulen |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `nachthuette`

Holzhütte innen bei Nacht (Rückwand z −2.4, x ±3.2, Decke 3.5). Tür links hinten (Mitte x −1.5, 1.5 × 2.5 m), kleines Fenster rechts hinten (Mitte (1.5,1.75), roter Vorhang, der sich leise bewegt, dahinter Mondnacht), Tisch mit brennender Kerze rechts vorn (2.1,0,−0.9), Laterne an der Decke.

Art: **innen** · Standardlicht: `kerzenhuette` · Aliase: `cabin_night` · Kamera bleibt im Raum: x -2.9…2.9, y 0.2…3.2, z -2…6.4

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `kerze` | true/false | `true` | Kerze brennt |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,0.6]` | 0° | stehen | – | mitten im Raum |
| `tuer` | `[-1.5,0,-1.6]` | 0° | stehen | – | vor der Tür |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Hütte von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `natterbuehne`

Große Theaterbühne: Holzboden, roter Vorhang mit goldenen Fransen, Lampenkette am Bühnenrand, Sterne im Hintergrund. Mitte frei.

Art: **innen** · Standardlicht: `natternacht` · Aliase: `drama_stage` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `natterstrasse`

Straße auf dem türkisen Schlangenrücken mit lila Flecken, heller Weg, bunte Häuser, hinten der riesige Hals mit rosa Federboa. Mitte frei.

Art: **außen** · Standardlicht: `nattertag` · Aliase: `drama_snake_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `natterwiese`

Goldene Prärie: heller Sand, Grasbüschel, hinten orange Tafelberge und Wolken. Mitte frei.

Art: **außen** · Standardlicht: `nattertag` · Aliase: `drama_prairie` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `natterzimmer`

Wohnzimmer verkehrt herum: Boden = Zimmerdecke mit stehender Lampe, oben hängen Teppich, Tisch mit festgeklebter Suppe, Stühle, Sofa und Topfpflanze kopfüber, Tür und Bild stehen auf dem Kopf. Mitte frei (Lampe hinten links).

Art: **innen** · Standardlicht: `nattertag` · Aliase: `ceiling_living_room` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `olymp`

Der Olymp: runder Marmorplatz über den Wolken, Halbkreis aus riesigen weißen Säulen mit goldenen Kapitellen, hinten der Stufen-Thron des Zeus unter einem Giebel mit goldenem Blitz, links und rechts Feuerschalen.

Art: **außen** · Standardlicht: `himmelslicht` · Aliase: `olympus`, `house_of_zeus` · Kamera bleibt im Raum: x -15…15, y 0.12…13, z -9…24

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `thron` | true/false | `true` | Thron und Giebel hinten |
| `feuer` | true/false | `true` | Feuer in den Schalen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-2.2,0,1.4]` | 60° | stehen | – | links |
| `mitte` | `[0,0,1]` | 0° | stehen | – | Platzmitte |
| `rechts` | `[2.2,0,1.4]` | -60° | stehen | – | rechts |
| `thron` | `[0,1.95,-5.1]` | 0° | sitzen | 1.95 | auf dem Thron |
| `vor_thron` | `[0,0,-1.6]` | 180° | stehen | – | vor den Stufen, Blick zum Thron |
| `vorn` | `[0,0,4]` | 0° | stehen | – | vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `thron` | von unten zum Thron |
| `totale` | Platz mit Thron |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `opazimmer`

Kleines gemütliches Schlafzimmer eines alten Mannes (Rückwand z −2.4, x ±3.2). Großes Bett mittig, Kopfteil an der Rückwand, Blick zur Kamera: Matratze y 0.75, Sitzplatz `bett` (0,0.75,−1.3), Decke bis z 1.0. Nachttisch rechts (1.65,0.8,−1.7), an der Wand gemalte Bilder: Dorf, Hügel mit Baum, Hund. Fenster links mit Morgenhimmel.

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `grandpa_bedroom` · Kamera bleibt im Raum: x -2.8…2.8, y 0.2…3.1, z -2…4.6

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `decke` | Farbe | `#4a7ab0` | Bettdecke |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `bett` | `[0,0.75,-1.3]` | 0° | stehen | – | im Bett |
| `daneben` | `[1.7,0,0.6]` | -60° | stehen | – | neben dem Bett |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Bett von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `opossumstrasse`

Straße auf dem Rücken (Boden y 0, Mitte frei): Fell-Hügel mit bunten Häusern, dahinter Baumkronen. fell opossum (grau)\|hund (weiß-braun zottelig, gelbe Dächer). gekippt = alle Häuser liegen auf der Seite. leer = ohne Häuser.

Art: **außen** · Standardlicht: `possumtag` · Aliase: `possum_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `fell` | `opossum` \\| `hund` | `opossum` | wessen Rücken |
| `gekippt` | true/false | `false` | Häuser umgefallen |
| `leer` | true/false | `false` | ohne Häuser |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `opossumwald`

Waldlichtung (Boden y 0, Mitte frei ±8 m): hellgrünes Gras, Blümchen, Pilze, runde Bäume im Halbkreis hinten.

Art: **außen** · Standardlicht: `possumtag` · Aliase: `possum_forest` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -10…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `herbst` | true/false | `false` | rote Blätter auf dem Boden |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Lichtung von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `ottermeer`

Offenes Meer mit echten Wellen (Wasser etwa y 0.35), Algen, kleine Inseln und Wolken hinten. nacht = Mond und Sterne. Mitte frei.

Art: **außen** · Standardlicht: `ottertag` · Aliase: `otter_sea` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Mond und Sterne |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `otterstrasse`

Straße auf dem Bauch des Otters: rot-weiß gestreifter Badeanzug, heller Weg, bunte Häuser, hinten das Meer. nass = Pfützen, bebt = Häuser hüpfen, nacht = Mond. Mitte frei.

Art: **außen** · Standardlicht: `ottertag` · Aliase: `otter_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nass` | true/false | `false` | Pfützen |
| `bebt` | true/false | `false` | Häuser hüpfen |
| `nacht` | true/false | `false` | Mond |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `pangowiese`

Savanne: gelbes Gras, Schirmbäume, rote Termitenhügel, runde Hügel, Wolken. laeuft = Landschaft zieht nach rechts vorbei. strand = Sandstrand mit Meer, Palmen, Sonnenschirmen. nacht = Mond und Sterne. Mitte frei.

Art: **außen** · Standardlicht: `pangotag` · Aliase: `pangolin_savanna` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `laeuft` | true/false | `false` | Landschaft zieht vorbei |
| `strand` | true/false | `false` | Strand |
| `nacht` | true/false | `false` | Mond und Sterne |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `park`

Stadtpark mit Ententeich (auch gefroren), Holzsteg, Bänken, Kiesweg, Bäumen und Spielplatz.

<img src="katalog/park.jpg" width="180" alt="park">

Art: **außen** · Standardlicht: `goldene_stunde` · Aliase: `stadtpark`, `ententeich`, `teich`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `teich` | `wasser` \\| `eis` | `wasser` | Teich mit Wasser oder zugefroren (Eisfläche zum Schlittschuhfahren) |
| `enten` | ganze Zahl (≥ 0, ≤ 6) | `3` | feste Enten auf dem Teich (bewegte Enten: Requisit „ente“) |
| `seerosen` | true/false | `true` | Seerosen auf dem Wasser (nicht bei Eis) |
| `wolken` | true/false | `true` | Wolken am Himmel (nachts und bei rotem Himmel besser false) |
| `spielplatz` | true/false | `true` |  |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `auf_dem_eis` | `[-1.2,0.04,-3.6]` | 0° | stehen | – | auf dem Teich stehen – nur mit "teich": "eis"! |
| `auf_dem_eis2` | `[1.4,0.04,-4.6]` | -30° | stehen | – | auf dem Teich, zweiter Platz – nur mit "teich": "eis"! |
| `bank_links` | `[-4,0,0.85]` | 0° | sitzen | 0.45 | Bank links (Teich im Rücken, Blick zur Kamera) |
| `bank_links2` | `[-3.3,0,0.85]` | 0° | sitzen | 0.45 | Bank links, zweiter Platz |
| `bank_rechts` | `[5.6,0,0.85]` | 0° | sitzen | 0.45 | Bank rechts |
| `baum` | `[-9.6,0,0.2]` | 60° | stehen | – | unter dem großen Baum links |
| `links_aussen` | `[-24,0,2.5]` | 90° | stehen | – | außerhalb des Bildes links (zum Hereinlaufen) |
| `rechts_aussen` | `[24,0,2.5]` | -90° | stehen | – | außerhalb des Bildes rechts (zum Hereinlaufen) |
| `rutsche_oben` | `[10,1.5,-4.3]` | 0° | stehen | – | oben auf der Rutsche |
| `rutsche_unten` | `[10,0,-1.4]` | 0° | stehen | – | am Ende der Rutsche |
| `sandkasten` | `[8.2,0,-0.6]` | 20° | sitzen | 0.08 | im Sandkasten sitzen |
| `schaukel` | `[12.5,0,-1.95]` | 0° | sitzen | 0.48 | auf der Schaukel (linker Sitz) |
| `steg` | `[2.6,0.22,-1.2]` | 180° | stehen | – | auf dem Holzsteg |
| `steg_ende` | `[2.6,0.22,-3.2]` | 180° | stehen | – | am Ende des Stegs, Blick über den Teich |
| `steg_sitzen` | `[2.6,0.22,-3.4]` | 180° | sitzen | 0.22 | vorn auf der Stegkante sitzen, Beine über dem Wasser (Blick über den Teich) |
| `teich_mitte` | `[0,0.03,-4]` | 0° | ablage | – | Mitte des Teichs (für Effekte wie „frost“ oder Enten-Requisiten) |
| `teich_ufer` | `[-2.2,0,-0.1]` | 180° | stehen | – | am Teichufer, schaut aufs Wasser |
| `teich_ufer_rechts` | `[5.2,0,-2.6]` | -120° | stehen | – | am rechten Teichufer |
| `weg_links` | `[-8,0,2.5]` | 90° | stehen | – | Kiesweg links, Blick nach rechts |
| `weg_mitte` | `[0,0,2.5]` | 0° | stehen | – | Kiesweg Mitte, Blick zur Kamera (Teich dahinter) |
| `weg_rechts` | `[8,0,2.5]` | -90° | stehen | – | Kiesweg rechts, Blick nach links |
| `wiese` | `[-7.5,0,-1.5]` | 30° | stehen | – | auf der Wiese links vom Teich |
| `wiese_sitzen` | `[-7.8,0,-0.8]` | 20° | sitzen | 0 | im Gras sitzen |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `bank` | auf die linke Bank mit Teich dahinter |
| `eis` | flach über den (gefrorenen) Teich |
| `spielplatz` | auf den Spielplatz |
| `steg` | auf den Steg |
| `teich` | vom Weg über den ganzen Teich |
| `totale` | hoch von vorn rechts über Weg, Bänke und Teich |
| `von_oben` | senkrecht von oben |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `schild` | Holzschild am Weg (1.2 × 0.6 m), ohne Text „ENTENTEICH“ |

### `pfaugarten`

Sommergarten: Wiese (y 0), Hecke, weißer Lattenzaun, roter Schuppen links hinten, großer Baum rechts mit dickem Ast (Oberkante y 5.0 bei x 2.2 bis 6, z -3; darauf kann die echte Henne sitzen). haeuser = abgefallene Augen-Häuser liegen kreuz und quer im Gras. nah = aus Sicht der Winzlinge: riesige Grashalme an den Seiten, Mitte frei. nacht = Sterne.

Art: **außen** · Standardlicht: `pfautag` · Aliase: `peacock_garden` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -16…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `haeuser` | true/false | `false` | Häuser im Gras |
| `nah` | true/false | `false` | Winzlings-Sicht |
| `ast` | true/false | `true` | Baum mit Ast |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,0]` | 0° | stehen | – | Mitte |
| `vorn` | `[0,0,3]` | 0° | stehen | – | vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

_keine_

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `pinguinstrasse`

Straße auf dem Kopf des Pinguins: dunkelblauer gewölbter Federboden, heller Schneeweg (Mitte frei), Häuser. warm = mitten in der Umarmung (Palmen, Lampions, ringsum Riesenköpfe der anderen Papas, kein Schnee); sturm = ganz außen (viel Schnee, Eiszapfen); kipp = Häuser fallen gerade um; leer = keine Häuser.

Art: **außen** · Standardlicht: `eistag` · Aliase: `penguin_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `warm` | true/false | `false` | Mitte, warm |
| `sturm` | true/false | `false` | außen, Schneesturm |
| `kipp` | true/false | `false` | Häuser schief |
| `leer` | true/false | `false` | keine Häuser |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `puppeninnen`

Im Inneren der Riesenpuppe: hohe runde goldgrüne Höhle mit dicken Rippen, durch die Sonne leuchtet, schwebende Goldkörnchen. suppe = der Boden ist eine wabernde grüne Suppe (Oberfläche y 0.9, Figuren stehen darin bis zum Bauch), darin treiben Dächer, Löffel und Möbel. ohne suppe = weicher heller Boden (y 0) mit schiefen Häuschen. riss = helles Licht bricht hinten durch einen Spalt.

Art: **außen** · Standardlicht: `puppenlicht` · Aliase: `inside_chrysalis` · Kamera bleibt im Raum: x -12…12, y 0.1…20, z -12…26

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `suppe` | true/false | `true` | Suppe |
| `riss` | true/false | `false` | Licht-Spalt |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Höhle von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `quallenklasse`

Klassenzimmer auf der Qualle: rosa Wand mit runden Fenstern ins Meer, große Tafel (tafel = Text, \| = neue Zeile), Tische links und rechts; Mitte frei. party = Girlanden.

Art: **innen** · Standardlicht: `quallenklasse` · Aliase: `jelly_classroom` · Kamera bleibt im Raum: x -6…6, y 0.1…9, z -4…22

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tafel` | Text | `1st GRADE` | Text auf der Tafel |
| `party` | true/false | `false` | Girlanden |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Klasse von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `quallenmeer`

Tiefblaues Meer mit Lichtstrahlen, Blasen und kleinen Fischen; Mitte frei. boden = Meeresboden auf y 0 mit Korallen und Steinen, sonst offenes Wasser.

Art: **außen** · Standardlicht: `quallentag` · Aliase: `jelly_sea` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -12…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `boden` | true/false | `false` | Meeresboden |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Meer von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `quallenstrasse`

Straße auf der Glocke der Qualle: gewölbter lila-rosa Geleeboden mit leuchtenden Punkten, heller Weg (Mitte frei), Häuser, Blasen, Fische am Himmel. schrumpf = Häuser schrumpfen immer wieder; bebt = Boden und Häuser hüpfen.

Art: **außen** · Standardlicht: `quallentag` · Aliase: `jelly_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `schrumpf` | true/false | `false` | Häuser schrumpfen |
| `bebt` | true/false | `false` | Häuser hüpfen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `ranglistenarena`

Runde Kampfarena mit vollen Rängen (frei x ±12, z −11 bis 34): heller Steinboden mit leuchtendem Ring um (0,0,0), Mauer mit Neonstreifen, Hunderte Klotz-Zuschauer, hinten Königsloge (Boden y 5, z −15.5, Platz für eine Figur bei (0,5.05,−14.6)), rote und violette Fahnen, vier Lichttürme.

Art: **außen** · Standardlicht: `neonnacht` · Aliase: `rank_arena` · Kamera bleibt im Raum: x -11.5…11.5, y 0.12…15, z -10…34

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-3,0,0]` | 60° | stehen | – | links |
| `loge` | `[0,5.05,-14.6]` | 0° | stehen | – | Königsloge |
| `mitte` | `[0,0,0]` | 0° | stehen | – | Mitte |
| `rechts` | `[3,0,0]` | -60° | stehen | – | rechts |
| `vorn` | `[0,0,8]` | 0° | stehen | – | vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Arena mit Königsloge |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `raumschiff`

Raumschiff-Brücke mit Panoramafenster ins All (Sterne, Planet, Mond), leuchtenden Steuerpulten, Kapitänssessel und Bildschirm.

<img src="katalog/raumschiff.jpg" width="180" alt="raumschiff">

Art: **innen** · Standardlicht: `innen_nacht` · Aliase: `weltraum`, `raumschiff_bruecke`, `spaceship`, `cockpit` · Kamera bleibt im Raum: x -3.85…3.85, y 0.25…3, z -2.85…2.85

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `akzent` | Farbe | `#3ec1d3` | Leuchtfarbe der Pulte und Streifen |
| `planet` | Farbe | `#e9a35a` | Farbe des Planeten vor dem Fenster |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `bildschirm` | `[-3.9,1.8,0.4]` | 90° | ablage | – | der Bildschirm an der linken Wand (Ziel für Blicke) |
| `fenster` | `[0.9,0,-2.25]` | 180° | stehen | – | direkt am Panoramafenster, schaut hinaus |
| `kapitaen` | `[0,0,0.75]` | 180° | sitzen | 0.55 | im Kapitänssessel, Blick zum Fenster |
| `kapitaen_vorn` | `[0,0,0.75]` | 0° | sitzen | 0.55 | im Kapitänssessel umgedreht, Blick zur Kamera |
| `mitte` | `[-0.9,0,1.4]` | 0° | stehen | – | mitten auf der Brücke, Blick zur Kamera |
| `pult_links` | `[-2.2,0,-1.45]` | 180° | stehen | – | am linken Steuerpult |
| `pult_rechts` | `[2.2,0,-1.45]` | 180° | stehen | – | am rechten Steuerpult |
| `tuer` | `[3.2,0,1.6]` | -90° | stehen | – | an der runden Tür rechts |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `bildschirm` | auf den großen Bildschirm links |
| `fenster` | über den Sessel hinweg ins All |
| `kapitaen` | vom Fenster aufs Gesicht im Kapitänssessel |
| `pult` | auf das rechte Steuerpult mit den Knöpfen |
| `totale` | von hinten rechts über die Brücke zum Fenster |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `bildschirm` | großer Bildschirm an der linken Wand (2.2 × 1.2 m), leuchtend |

### `raupenast`

Blühender Apfelbaum: Himmel, hellgrüne Blätter, rosa Blüten, fallende Blütenblätter. Die Mitte ist frei; dort liegt ein dicker Ast (Oberkante y 0, z 0) für die Riesenraupe. ast aus = nur Luft (für Puppe, Vogel, Motte). kahl = Blätter abgefressen.

Art: **außen** · Standardlicht: `raupentag` · Aliase: `caterpillar_branch` · Kamera bleibt im Raum: x -40…40, y -10…40, z -20…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ast` | true/false | `true` | Ast in der Mitte |
| `kahl` | true/false | `false` | fast alles abgefressen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,0]` | 0° | stehen | – | auf dem Ast |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Ast von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `raupenruecken`

Oben auf der Riesenraupe: weiche hellgrüne Polster mit gelben Punkten (vorn flach, y 0), hinten zwei Reihen bunte Häuschen, dahinter der orange Hinterkopf mit zwei Fühlern und der Blütenbaum. haeuser aus = ganz vorn am Kopf, viel freier Platz. nacht passt zu raupenabend.

Art: **außen** · Standardlicht: `raupentag` · Aliase: `caterpillar_back` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `haeuser` | true/false | `true` | Häuschen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Rücken von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `rentierschnee`

Weites Schneefeld mit Tannen an den Seiten und Hügeln hinten, es schneit leicht. nacht: Polarlicht; nebel: dichter Nebel. Mitte frei.

Art: **außen** · Standardlicht: `rentag` · Aliase: `reindeer_snow` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Sterne und grünes Polarlicht statt Wolken |
| `nebel` | true/false | `false` | dichter weicher Nebel hinten und an den Seiten |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `rentierstrasse`

Straße auf dem Rücken des Rentiers: fliederfarbenes Fell mit Schneeflecken, verschneiter Weg, bunte Häuser mit Schneedächern, hinten zwei riesige gelbe Geweihstangen mit Häusern. kahl: Geweih ist abgefallen; nacht, nebel. Mitte frei.

Art: **außen** · Standardlicht: `rentag` · Aliase: `reindeer_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Sterne und grünes Polarlicht statt Wolken |
| `nebel` | true/false | `false` | dichter weicher Nebel hinten und an den Seiten |
| `kahl` | true/false | `false` | Geweih ist abgefallen, nur Stümpfe |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `rentierzimmer`

Buntes Kinderzimmer: hellblaue Wand mit Sternen, Fenster mit Schnee, Regal, Lampe, Holzboden. Mitte frei.

Art: **innen** · Standardlicht: `renzimmer` · Aliase: `reindeer_room` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `riesenhalle`

Halle der Riesen: 16 m hohe Balken-Säulen, Schilde und Banner, zwei Feuerschalen, hinten der Thron aus Stein und Eis (Spot „thron“, Sitz 2.6 m) und eine Flügeltür (tuer_auf 0..1). Boden aus dicken Bohlen. Mitte frei für die Spiele.

Art: **innen** · Standardlicht: `riesenfeuer` · Aliase: `hall_of_giants` · Kamera bleibt im Raum: x -9…9, y 0.12…15, z -7…26

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tuer_auf` | Zahl (≥ 0, ≤ 1) | `0` | Tür hinter dem Thronplatz offen (nur wenn thron: false) |
| `thron` | true/false | `true` | Thron steht hinten; aus = große Tür |
| `banner` | Farbe | `#3f6fb0` | Bannerfarbe |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-5,0,-1]` | 40° | stehen | – | Zuschauer links |
| `mitte` | `[0,0,2]` | 0° | stehen | – | Mitte |
| `rechts` | `[5,0,-1]` | -40° | stehen | – | Zuschauer rechts |
| `thron` | `[0,2.6,-6]` | 0° | sitzen | 2.6 | auf dem Thron |
| `vorn` | `[0,0,5]` | 0° | stehen | – | vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Halle |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `riesenheide`

Heide im Riesenland: Wiese mit Steinen, lila Heidekraut und Schneeflecken, Tannen am Rand, hinten schneebedeckte Berge. „polarlicht“ = grüne Bänder am Himmel, „wasser“ = statt hinterer Wiese beginnt bei z −9 das Meer, „berge“ aus = Platz für Requisiten (drei_taeler, riesentor, weltenschlange). Mitte frei.

Art: **außen** · Standardlicht: `nordmorgen` · Aliase: `giant_land` · Kamera bleibt im Raum: x -24…24, y 0.12…24, z -10…34

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `polarlicht` | true/false | `false` | Polarlicht |
| `wasser` | true/false | `false` | Meer hinten |
| `ebbe` | Zahl (≥ 0, ≤ 1) | `0` | Meer gesunken (nur mit wasser) |
| `berge` | true/false | `true` | Berge hinten |
| `wolken` | Farbe | `#f2f6fb` | Wolkenfarbe |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `hinten` | `[0,0,-8]` | 0° | stehen | – | hinten (Riese) |
| `links` | `[-2,0,1.4]` | 40° | stehen | – | links |
| `mitte` | `[0,0,1]` | 0° | stehen | – | Mitte |
| `rechts` | `[2,0,1.4]` | -40° | stehen | – | rechts |
| `vorn` | `[0,0,4]` | 0° | stehen | – | vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Heide und Berge |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `riesenmeer`

Das Meer aus Sicht eines Riesen (alles winzig): Wasser bis zum Horizont, kleine Inseln mit Häuschen und Leuchtturm, Segelschiffchen, Wölkchen auf Brusthöhe. Der Riese steht mit den Knien im Wasser (Wasserlinie bei y = 0.52).

Art: **außen** · Standardlicht: `sagentag` · Aliase: `giant_sea`, `miniwelt` · Kamera bleibt im Raum: x -20…20, y 0.62…14, z -12…24

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `schiffe` | ganze Zahl (≥ 0, ≤ 14) | `8` | Zahl der Segelschiffchen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-2.6,0,-0.4]` | 30° | stehen | – | zweiter Riese links |
| `mitte` | `[0,0,0]` | 0° | stehen | – | Riese im Wasser |
| `rechts` | `[2.6,0,-0.4]` | -30° | stehen | – | zweiter Riese rechts |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `schiff` | von einem Schiffchen hoch zum Riesen |
| `totale` | Riese im Meer |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `riesenzimmer`

Riesiges Wohnzimmer aus Sicht von Winzlingen: flauschiger Teppich (y 0), gestreifte Tapete, großes Fenster, blaues Sofa, Tischbein. Mitte frei für Gecko, Schwanz, Katze. decke = helle Zimmerdecke mit Lampe bei y 10 (für den Gecko kopfüber, Kamera schaut hoch). nacht = Mond im Fenster (mit licht geckonacht).

Art: **außen** · Standardlicht: `geckotag` · Aliase: `giant_living_room` · Kamera bleibt im Raum: x -30…30, y 0.2…40, z -14…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Mond |
| `decke` | true/false | `false` | Zimmerdecke bei y 10 |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,0]` | 0° | stehen | – | auf dem Teppich |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Zimmer von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `salatmeer`

Tangwald unter Wasser: heller Sandboden, hohe wogende Tangpflanzen links, rechts und hinten, Steine, Blasen. Mitte frei.

Art: **außen** · Standardlicht: `salattag` · Aliase: `kelp_forest_sea` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `salatstrasse`

Straße auf dem Rücken des Fetzenfischs: hellgrüne Haut, heller Weg, bunte Häuser, große Tang-Blätter wie Bäume. kueche = hinten statt Tangwald eine riesige Küche mit Fenster und Lampe. wackelt = alles bebt. Mitte frei.

Art: **außen** · Standardlicht: `salattag` · Aliase: `dragon_leaf_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `kueche` | true/false | `false` | Riesen-Küche im Hintergrund |
| `wackelt` | true/false | `false` | alles bebt |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `salatteller`

Riesiger weißer Teller mit blauem Rand auf einem Holztisch: Salatblätter, Tomaten, Gurkenscheiben und Zwiebelringe am Rand, hinten die warme Küche mit Fenster. leer = Teller ohne Gemüse. Mitte frei.

Art: **innen** · Standardlicht: `salatkueche` · Aliase: `giant_plate` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `leer` | true/false | `false` | Teller ohne Gemüse |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `savanne`

Weite Ebene für Riesentiere (Mitte frei, y 0), winzige Schirm-Bäume, Hügel, große Wolken. boden gras = grün-gelbe Felder, flecken = deutlich Giraffen-Muster (der Boden ist ein noch größeres Tier). teich bei [5.6,0,0]. tempo = Boden zieht nach -X vorbei (m/s).

Art: **außen** · Standardlicht: `savannentag` · Aliase: `giant_plain` · Kamera bleibt im Raum: x -60…60, y 0.1…60, z -40…70

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `boden` | `gras` \\| `flecken` | `gras` | Untergrund |
| `teich` | true/false | `false` | blauer Teich |
| `tempo` | Zahl (≥ 0, ≤ 30) | `0` | Laufgeschwindigkeit |
| `zeit` | `tag` \\| `abend` \\| `nacht` | `tag` | Himmel (passend zum Licht savannentag/-abend/-nacht) |
| `baeume` | true/false | `true` | kleine Bäume |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,0]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Ebene von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `schaerfestudio`

Studio für die Schärfe-Wette: roter Vorhang, Chili-Girlande, heller Holzboden, Scheinwerfer. Mitte frei.

Art: **innen** · Standardlicht: `studiolicht` · Aliase: `hot_sauce_studio` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `schlangenbauch`

Im Inneren der Riesenschlange: runder Tunnel aus rosa-violetten Würfeln mit hellen Rippenbögen, unten seichtes leuchtendes Wasser. Boot bei [0,0,0], Bug nach +Z; „tempo“ lässt die Rippen vorbeiziehen. Zahlen an Rippen: Requisit stundentor (art rippe).

Art: **außen** · Standardlicht: `schlangenbauchlicht` · Aliase: `inside_the_serpent` · Kamera bleibt im Raum: x -3.6…3.6, y 0.15…6.6, z -14…30

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ -12, ≤ 24) | `0` | Fahrt des Bootes in Metern je Sekunde (Umgebung zieht nach hinten; 0 = steht) |
| `rippen` | true/false | `true` | helle Rippenbögen zeigen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `bug` | `[0,0.55,2.3]` | 0° | stehen | 0.55 | vorn auf dem Boot |
| `deck` | `[0,0.55,0.4]` | 0° | stehen | 0.55 | Mitte des Bootes |
| `heck` | `[0,0.55,-1.6]` | 0° | stehen | 0.55 | hinten auf dem Boot |
| `vorn` | `[0,0,6]` | 180° | stehen | – | vor dem Boot |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Tunnel mit Rippen |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `schleimmeer`

Meeresboden in Blau-Lila mit Röhrenschwämmen in Orange, Gelb und Lila, Blasen, Lichtstrahlen; nacht; schleim = überall grüner Schleim. Mitte frei für das Riesentier.

Art: **außen** · Standardlicht: `schleimtag` · Aliase: `slime_sea` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Nacht |
| `schleim` | true/false | `false` | voller Schleim |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Meer von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `schleimstrasse`

Straße auf dem Rücken des Schleimaals: glänzend rosa mit Tupfen, Häuser links und rechts, hinten Wasser; schleim = grüner Schleim überall; schief = die Häuser stehen kreuz und quer (nach dem Knoten); mint = Rücken der Dame; nacht. Mitte frei.

Art: **außen** · Standardlicht: `schleimtag` · Aliase: `slime_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Nacht |
| `schleim` | true/false | `false` | voller Schleim |
| `schief` | true/false | `false` | Häuser kreuz und quer |
| `mint` | true/false | `false` | mintgrün |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `schnabelfluss`

Unter Wasser im Fluss: Kiesboden y 0, runde Steine, hohe wehende Wasserpflanzen links und rechts, Lichtstrahlen, Blasen; garnelen = kleine rote Garnelen huschen vorbei. ufer = stattdessen Wiese am Ufer mit Bäumen und Fluss dahinter (für das Treffen der Tiere, Licht schnabeltag).

Art: **außen** · Standardlicht: `schnabelwasser` · Aliase: `river_underwater` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -10…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `garnelen` | true/false | `false` | Garnelen |
| `ufer` | true/false | `false` | Wiese am Ufer |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Fluss von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `schnabelstrasse`

Straße auf dem Rücken des Schnabeltiers: braunes Fell mit Büscheln, heller Weg in der Mitte (frei), Häuser links/rechts, dahinter Fluss und Bäume. nacht = Sterne, warmes Kerzenlicht in den Fenstern (Licht schnabelnacht); leer = nur vordere Häuser.

Art: **außen** · Standardlicht: `schnabeltag` · Aliase: `platypus_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Nacht mit Kerzen |
| `leer` | true/false | `false` | nur vordere Häuser |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `schnabelstube`

Zimmer ohne Dach bei Nacht (Boden y 0, Rückwand z −3.2, Wände x ±4.2, Höhe 4.2): Holzboden, blaue Tapete mit geraden Streifen, Fenster mit Mond, Sterne oben; Mitte frei.

Art: **innen** · Standardlicht: `schnabelnacht` · Aliase: `platypus_bedroom` · Kamera bleibt im Raum: x -6…6, y 0.1…9, z -3…16

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,2]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Zimmer von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `schneckenstrasse`

Oben auf dem Schneckenhaus (Boden y 0, Mitte frei): braun-cremefarbene Rillen, bunte Häuschen. hinten = zaun (riesige weiße Latten) \| salat (riesige Salatköpfe) \| tomaten (riesige Tomaten) \| himmel (im Flug: Wolken sausen vorbei, der ganze Garten dreht sich im Purzelbaum um die Stadt). schlafen = Fensterläden zu, Zzz über den Dächern.

Art: **außen** · Standardlicht: `schneckentag` · Aliase: `snail_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hinten` | `zaun` \\| `salat` \\| `tomaten` \\| `himmel` | `zaun` | Hintergrund |
| `schlafen` | true/false | `false` | alle schlafen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `schneegasse`

Gasse im Winterstädtchen, Blick nach hinten: bunte Häuser links und rechts (x ±3.4 bis ±8), in der Mitte 6 m frei, hinten Holzbrücke (z −17) und Tannenwald am Hügel. ansicht wand = große Hauswand mit offenem Fenster im 4. Stock (Fensterbrett y 9.0, x 1.3, z 0). dunkel = von hinten nach vorn eingefroren und finster. schnee = 0 kahl, 1 dick verschneit. Omas Haus ist das vorderste rechts (oma = Licht an).

Art: **außen** · Standardlicht: `frostnacht` · Aliase: `winter_lane` · Kamera bleibt im Raum: x -9…9, y 0.15…26, z -20…34

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ansicht` | `gasse` \\| `wand` | `gasse` | Straße oder Hauswand |
| `dunkel` | Zahl (≥ 0, ≤ 1) | `0` | wie weit die Finsternis gekommen ist |
| `schnee` | Zahl (≥ 0, ≤ 1) | `0` | Schneedecke |
| `oma` | true/false | `true` | Licht bei Oma |
| `licht` | Zahl (≥ 0, ≤ 1) | `1` | Lichter in den Fenstern |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `fenster` | `[1.3,9,0.1]` | 0° | schweben | 9 | im Fenster (nur ansicht wand) |
| `hinten` | `[0,0,-9]` | 0° | stehen | – | hinten |
| `mitte` | `[0,0,3]` | 0° | stehen | – | Straßenmitte |
| `vorn` | `[0,0,7]` | 0° | stehen | – | vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Gasse mit Häusern |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `schneeplatz`

Verschneiter Stadtplatz ohne Brunnen: Rathaus mit Uhrturm hinten (Schild „TOWN HALL“, Uhrzeit als Parameter), bunte Klötzchenhäuser mit warmen Fenstern links und rechts, Laternen, Lichterketten, Schneehaufen. Mitte frei für Sperrmüll-Berg (z −3) und Umzug.

Art: **außen** · Standardlicht: `silvesternacht` · Aliase: `snowy_square` · Kamera bleibt im Raum: x -13…13, y 0.12…13, z -6…30

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `uhrzeit` | Text (≤ 5 Zeichen) | `23:50` | Rathausuhr |
| `lichter` | true/false | `true` | bunte Lichterketten |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `hinten` | `[0,0,-5]` | 0° | stehen | – | vor dem Rathaus |
| `links` | `[-2,0,2]` | 35° | stehen | – | links |
| `mitte` | `[0,0,2]` | 0° | stehen | – | Mitte |
| `rechts` | `[2,0,2]` | -35° | stehen | – | rechts |
| `vorn` | `[0,0,5]` | 0° | stehen | – | vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Platz mit Rathaus |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `schuetzensee`

Türkiser See mit Mangrovenbäumen auf Wurzelbeinen im Hintergrund, Seerosen und Wellenlichtern; nacht = Mond und Sterne. Mitte frei für den Riesenfisch (Wasser bei y 0,5).

Art: **außen** · Standardlicht: `schuetztag` · Aliase: `mangrove_lake` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Mondnacht |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | See von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `schuetzenstrasse`

Straße aus silber-lila Schuppen auf dem Schützenfisch mit dunklen Streifen quer, orange Rückenflossen hinten, bunte Häuser links und rechts, Pfützen; nacht = Mond und Sterne. Mitte frei.

Art: **außen** · Standardlicht: `schuetztag` · Aliase: `scale_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Mondnacht |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `schulflur`

Langer Schulflur mit bunten Spinden, zwei Klassentüren, Pinnwand, Pokalvitrine, Bank und Trinkbrunnen.

<img src="katalog/schulflur.jpg" width="180" alt="schulflur">

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `flur`, `gang`, `hallway` · Kamera bleibt im Raum: x -7.85…7.85, y 0.25…2.85, z -1.85…1.85

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `spindfarben` | Liste von Farben | `["#e0403a","#2f6fdb","#f7cf2d","#46a83a"]` | Farben der Spindtüren (wiederholt) |
| `wandfarbe` | Farbe | `#f3ead0` |  |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `bank` | `[2,0,1.3]` | 180° | sitzen | 0.45 | auf der Bank an der Vorderseite (Blick zu den Spinden) |
| `flur_links` | `[-7,0,0.2]` | 90° | stehen | – | linkes Flurende |
| `flur_mitte` | `[0.5,0,0.3]` | 0° | stehen | – | mitten im Flur, Blick zur Kamera |
| `flur_rechts` | `[7,0,0.2]` | -90° | stehen | – | rechtes Flurende |
| `pinnwand` | `[1.6,0,-1.2]` | 180° | stehen | – | vor der Pinnwand, liest |
| `spind` | `[-4.4,0,-1.2]` | 180° | stehen | – | vor dem eigenen Spind, schaut hinein |
| `spind_lehnen` | `[-3.2,0,-1.25]` | 0° | stehen | – | an die Spinde gelehnt, Blick zur Kamera |
| `trinkbrunnen` | `[-1.9,0,1.2]` | 90° | stehen | – | am Trinkbrunnen |
| `tuer_1` | `[-0.9,0,-1.25]` | 180° | stehen | – | vor der Klassentür 1 |
| `tuer_2` | `[4.2,0,-1.25]` | 180° | stehen | – | vor der Klassentür 2 |
| `vitrine` | `[6.2,0,-1.2]` | 180° | stehen | – | vor der Pokalvitrine |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `lang` | den ganzen Flur entlang |
| `pinnwand` | auf die Pinnwand |
| `spinde` | frontal auf die Spinde |
| `totale` | vom rechten Flurende schräg den Flur entlang mit Spinden und Türen |
| `vitrine` | auf die Pokalvitrine |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `pinnwand` | großer Zettel auf der Pinnwand (0.9 × 0.6 m), z. B. „Dienstag: Schwerkraft fällt aus!“ |
| `tuerschild_1` | Schild an Tür 1 (0.5 × 0.25 m), ohne Text „KLASSE 3a“ |
| `tuerschild_2` | Schild an Tür 2 (0.5 × 0.25 m), ohne Text „KLASSE 3b“ |

### `schulhof`

Schulhof mit Fußballfeld und zwei Toren, Backstein-Schulhaus mit Schild und Uhr, Bänke, Bäume, Fahrräder, Zaun.

<img src="katalog/schulhof.jpg" width="180" alt="schulhof">

Art: **außen** · Standardlicht: `goldene_stunde` · Aliase: `pausenhof`, `schoolyard`, `bolzplatz`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `schulname` | Text (≤ 30 Zeichen) | `GRUNDSCHULE` | Text des Schulschilds, wenn kein Text im Drehbuch steht |
| `uhrzeit` | Text (≤ 5 Zeichen) | `10:00` |  |
| `wandfarbe` | Farbe | `#c0674f` | Backstein des Schulhauses |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `anstoss` | `[0,0,1]` | 0° | stehen | – | Anstoßpunkt in der Feldmitte, Blick zur Kamera |
| `anstoss_ball` | `[0.45,0.01,1.2]` | 0° | ablage | – | Ball am Anstoßpunkt |
| `bank` | `[-12.9,0,-2.6]` | 90° | sitzen | 0.45 | Bank links am Rand (Blick aufs Feld) |
| `basketball` | `[11.6,0,3.2]` | 90° | stehen | – | unter dem Basketballkorb |
| `baum` | `[12.2,0,-5.2]` | -120° | stehen | – | unter dem Baum rechts |
| `eingang` | `[0,0,-8.4]` | 0° | stehen | – | vor dem Schuleingang |
| `elfmeter_links` | `[-5.5,0,1]` | -90° | stehen | – | Elfmeterpunkt vor dem linken Tor (schießt nach links) |
| `elfmeter_rechts` | `[5.5,0,1]` | 90° | stehen | – | Elfmeterpunkt vor dem rechten Tor (schießt nach rechts) |
| `fahrraeder` | `[-10.8,0,-7.2]` | 180° | stehen | – | am Fahrradständer |
| `feld_links` | `[-3.5,0,2.5]` | 60° | stehen | – | linke Feldhälfte |
| `feld_rechts` | `[3.5,0,2.5]` | -60° | stehen | – | rechte Feldhälfte |
| `himmel_hoelle` | `[-5.8,0,-6.6]` | 0° | stehen | – | auf dem Himmel-und-Hölle-Feld |
| `links_aussen` | `[-26,0,2]` | 90° | stehen | – | außerhalb des Bildes links |
| `rechts_aussen` | `[26,0,2]` | -90° | stehen | – | außerhalb des Bildes rechts |
| `seitenlinie` | `[0,0,7.3]` | 180° | stehen | – | an der Seitenlinie vorn, schaut aufs Feld |
| `tor_links` | `[-8.4,0,1]` | 90° | stehen | – | im linken Tor (Torwart, Blick zum Feld) |
| `tor_rechts` | `[8.4,0,1]` | -90° | stehen | – | im rechten Tor (Torwart, Blick zum Feld) |
| `treppe` | `[1.2,0.3,-9.35]` | 0° | sitzen | 0.3 | auf der Eingangstreppe sitzen |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `feld` | flach über das Spielfeld zur Schule |
| `himmel` | steil nach oben in den Himmel (Ball fliegt davon) |
| `schule` | hinauf zum Schulhaus mit Schild und Uhr |
| `tor` | hinter dem rechten Tor aufs Feld |
| `totale` | hoch über Feld und Schulhaus |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `schulschild` | Schild über dem Eingang (5 × 0.8 m), ohne Text der Parameter „schulname“ |

### `schuppenstrasse`

Straße auf dem Rücken des Schuppentiers: goldene Schuppen wie Dachziegel, heller Weg, bunte Häuser, hinten der große Schuppenkopf mit Kästchen darauf. licht = das Kästchen leuchtet, TAXI steht darauf. wackelt = alles bebt. Mitte frei.

Art: **außen** · Standardlicht: `pangotag` · Aliase: `pangolin_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `licht` | true/false | `false` | TAXI-Schild leuchtet |
| `wackelt` | true/false | `false` | alles bebt |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `schwanzstrasse`

Straße oben auf dem Gecko (Boden vorn flach y 0), dahinter Häuser und weit weg das Riesen-Wohnzimmer. art schwanz = billige schiefe bunte Häuser, Wäscheleinen, orange Ringe; kopf = goldene Villen, Springbrunnen, zwei Riesenaugen-Hügel; neu = rosa Gummi, großes Schwimmbad (Mitte x 0, z -1.5) mit Palmen und Rutsche. nacht = leuchtende Fenster.

Art: **außen** · Standardlicht: `geckotag` · Aliase: `tail_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `teil` | `schwanz` \\| `kopf` \\| `neu` | `schwanz` | welcher Stadtteil |
| `nacht` | true/false | `false` | Fenster leuchten |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `seepferdstrasse`

Straße am Rücken des Seepferdchens unter Wasser: geriffelter Boden in Tierfarbe mit hellen geraden Rillen, heller Weg in der Mitte (frei), Häuser links/rechts, dahinter Wasser, Fische und Seegras-Spitzen. farbe orange\|rosa\|gelb\|gruen\|violett\|blau; leer = keine Häuser (allein auf dem eigenen Tier).

Art: **außen** · Standardlicht: `seelicht` · Aliase: `seahorse_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | `orange` \\| `rosa` \\| `gelb` \\| `gruen` \\| `violett` \\| `blau` | `orange` | Bodenfarbe |
| `leer` | true/false | `false` | keine Häuser |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `seepferdwiese`

Seegraswiese unter Wasser: heller Sand (Boden y 0), hohe wehende Halme links/rechts und hinten, bunte Korallen, Fische, Blasen, Lichtstrahlen; Mitte frei. frei = offenes Wasser (kein Boden, für Treiben und Schwärme); fremd = anderes Land: kahler roter Fels und Schilder-Kakteen statt Gras.

Art: **außen** · Standardlicht: `seelicht` · Aliase: `seagrass_meadow` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -10…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `frei` | true/false | `false` | offenes Wasser |
| `fremd` | true/false | `false` | anderes Land |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Wiese von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `spechtbaum`

Vor der Baum-Stadt: Holzbalkon als Boden (y 0, Mitte frei), dahinter eine riesige Rindenwand (z −3) voller runder leuchtender Fenster, bunter Türen, Balkone mit Blumenkästen und Wäscheleinen; dunkel = nur die Rinde mit Löchern, noch keine Lichter.

Art: **außen** · Standardlicht: `spechtfrueh` · Aliase: `tree_city` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `dunkel` | true/false | `false` | noch keine Lichter |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Baumstadt von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `spechtstrasse`

Straße auf dem gelben Bauhelm (glatte gelbe Kuppe y 0, Mittelrippe, Mitte frei): Häuser links/rechts, dahinter Birken. zittert = Häuser und Wald wackeln schnell; leer = nur Seitenhäuser.

Art: **außen** · Standardlicht: `spechttag` · Aliase: `helmet_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `zittert` | true/false | `false` | alles wackelt |
| `leer` | true/false | `false` | nur Seitenhäuser |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `spechtwald`

Heller Birkenwald (Moosboden y 0, Mitte frei): gelb-grüne Birken, Hügel, Wolken; stamm rechts = riesiger Eichenstamm bei x 3.4 (Radius 1.5) bis oben, mitte = Stamm in der Mitte hinten (z −3, Radius 2.6), kein = ohne; loecher = Stamm voller runder Löcher mit Eicheln; fenster = Löcher sind leuchtende Fenster mit Balkonen.

Art: **außen** · Standardlicht: `spechttag` · Aliase: `birch_forest` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -10…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `stamm` | `kein` \\| `rechts` \\| `mitte` | `kein` | großer Stamm |
| `loecher` | true/false | `false` | Löcher mit Eicheln |
| `fenster` | true/false | `false` | Fenster mit Balkonen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Wald von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `stadt_luftbild`

Die ganze Klötzchenstadt aus der Luft: Straßenraster, bunte Häuser, Park mit Teich, Schule, Marktplatz, Kirche, Fluss – mit Spots in 30 m Höhe für schwebende Figuren.

<img src="katalog/stadt_luftbild.jpg" width="180" alt="stadt_luftbild">

Art: **außen** · Standardlicht: `goldene_stunde` · Aliase: `luftbild`, `stadt_von_oben`, `ueber_der_stadt`, `aerial`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wolken` | true/false | `true` | Wolken auf Flughöhe |
| `autos` | true/false | `true` |  |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `freibad` | `[36,0,41]` | 0° | stehen | – | unten am Freibad |
| `liegestuhl_luft` | `[8.5,30,-2.5]` | -30° | sitzen | 30.38 | im schwebenden Liegestuhl (Requisit „liegestuhl“ mit "pos": [8.5, 30, -2.5], "richtung": -30) |
| `liegestuhl_platz` | `[8.5,30,-2.5]` | -30° | ablage | – | Platz für den schwebenden Liegestuhl (Requisit) |
| `luft_1` | `[0,30,0]` | 0° | stehen | – | in 30 m Höhe über der Stadtmitte, Blick zur Kamera |
| `luft_2` | `[2.6,30.6,-1.6]` | -20° | stehen | – | in der Luft rechts daneben |
| `luft_3` | `[-2.6,29.5,-1.2]` | 25° | stehen | – | in der Luft links daneben |
| `luft_4` | `[5.2,29.8,1.4]` | -40° | stehen | – | in der Luft weiter rechts |
| `luft_5` | `[-5,30.4,1]` | 40° | stehen | – | in der Luft weiter links |
| `luft_weit_links` | `[-30,30,0]` | 90° | stehen | – | in der Luft weit links (zum Hereinschweben) |
| `luft_weit_rechts` | `[30,30,0]` | -90° | stehen | – | in der Luft weit rechts (zum Hereinschweben) |
| `marktplatz` | `[12,0,15]` | 0° | stehen | – | unten auf dem Marktplatz in der Stadtmitte |
| `schulhof` | `[-36,0,-31]` | 0° | stehen | – | unten auf dem Schulhof |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `horizont` | flach über die Stadt bis zum Horizont |
| `schweben` | neben den Schwebenden, die Stadt tief unten |
| `totale` | die ganze Stadt schräg von oben |
| `unten` | von unten zu den Schwebenden hinauf (Himmel dahinter) |
| `von_oben` | senkrecht von oben wie eine Landkarte |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `steppe`

Weite rote Steppe (Boden y 0): Schirmakazien, Tafelberge, Grasbüschel, Steine, große Wolken; Mitte frei für das Känguru. rast = der Boden zieht nach links vorbei (Känguru hüpft voran).

Art: **außen** · Standardlicht: `steppentag` · Aliase: `outback` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `rast` | true/false | `false` | Landschaft zieht vorbei |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Steppe von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `sternmeer`

Heller Meeresboden (Boden y 0, Mitte 14 m frei): Sand, Korallen am Rand, Sandhügel, Blasen.

Art: **außen** · Standardlicht: `sternlicht` · Aliase: `starfish_sea` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Meeresboden von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `sternstrasse`

Straße auf einem Seesternarm unter Wasser (Boden y 0, Mitte frei): glatte bunte Haut mit gelben Noppen, bunte Häuser, dahinter Korallen, Sandhügel, Blasen. farbe violett\|orange\|gruen\|rot, leer = ohne Häuser, klein = Häuser halb so groß (neue Stadt), kante = der Arm ist rechts abgerissen (heller Rand, dahinter Meer).

Art: **außen** · Standardlicht: `sternlicht` · Aliase: `starfish_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | `violett` \\| `orange` \\| `gruen` \\| `rot` | `violett` | Hautfarbe |
| `leer` | true/false | `false` | ohne Häuser |
| `klein` | true/false | `false` | kleine Häuser |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `stinkstrasse`

Straße auf dem Rücken des Stinktiers (violettes Fell mit weißem Mittelstreifen, y 0, Mitte frei): Häuser links/rechts, dahinter Frühlingshügel mit Kirschbäumen. kopf = die Welt dahinter steht auf dem Kopf (Hügel und Bäume hängen von oben), wenn das Tier Handstand macht; dampf = grüne Schwaden.

Art: **außen** · Standardlicht: `stinktag` · Aliase: `skunk_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `kopf` | true/false | `false` | Welt steht kopf |
| `dampf` | true/false | `false` | grüne Schwaden |
| `leer` | true/false | `false` | nur Seitenhäuser |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `stinkwiese`

Frühlingswiese (Boden y 0, Mitte frei ±8 m): Hügel, rosa Kirschbäume, fliegende Blüten, Wolken; fluss voll = blauer Fluss vorn quer (z 4 bis 8), leer = trockenes Flussbett mit Rissen; kahl = Umkreis ohne Blüten, welkes Gras.

Art: **außen** · Standardlicht: `stinktag` · Aliase: `spring_meadow` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -10…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `fluss` | `kein` \\| `voll` \\| `leer` | `kein` | Fluss vorn |
| `kahl` | true/false | `false` | welke Wiese |
| `wolkenlos` | true/false | `false` | keine Wolken |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Wiese von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `strand`

Sandstrand am Meer mit Palmen, Sonnenschirmen, Liegestühlen, Sandburg, Rettungsturm, Holzsteg und Möwen.

<img src="katalog/strand.jpg" width="180" alt="strand">

Art: **außen** · Standardlicht: `goldene_stunde` · Aliase: `beach`, `meer`, `kueste`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `meerfarbe` | Farbe | `#2f8fc8` |  |
| `sandfarbe` | Farbe | `#ead39c` |  |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `handtuch` | `[-3.6,0,3.4]` | 90° | liegen | 0.02 | auf dem Handtuch liegen (Kopf links) |
| `im_wasser` | `[-1,-0.65,-9]` | 0° | stehen | – | im Meer bis zur Hüfte, Blick zur Kamera |
| `kiosk` | `[-12.5,0,6.5]` | 180° | stehen | – | vor dem Strandkiosk |
| `liegestuhl` | `[3,0,3.15]` | 0° | sitzen | 0.38 | im Liegestuhl |
| `liegestuhl2` | `[4.5,0,3.15]` | 0° | sitzen | 0.38 | im zweiten Liegestuhl |
| `links_aussen` | `[-26,0,3]` | 90° | stehen | – | außerhalb des Bildes links |
| `palme` | `[9.6,0,7.6]` | -40° | stehen | – | unter der Palme rechts |
| `rechts_aussen` | `[26,0,3]` | -90° | stehen | – | außerhalb des Bildes rechts |
| `rettungsturm` | `[-8.5,2.2,1]` | 0° | stehen | – | oben auf dem Rettungsturm |
| `sandburg` | `[-1.2,0,0]` | 160° | sitzen | 0.02 | im Sand vor der Sandburg sitzen |
| `steg` | `[9,0.55,-10]` | 180° | stehen | – | auf dem Holzsteg |
| `steg_ende` | `[9,0.55,-20.5]` | 180° | stehen | – | am Ende des Stegs, Blick aufs Meer |
| `strand_mitte` | `[0,0,2]` | 0° | stehen | – | mitten am Strand, Blick zur Kamera (Meer im Rücken) |
| `tief_im_wasser` | `[2,-1.2,-12]` | 0° | stehen | – | weit draußen im Meer (nur Kopf und Schultern) |
| `wasserkante` | `[-1.5,0,-5.2]` | 180° | stehen | – | an der Wasserkante, schaut aufs Meer |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `liegestuehle` | frontal auf die Liegestühle |
| `meer` | flach aufs Meer hinaus |
| `sandburg` | auf die Sandburg |
| `steg` | den Steg entlang |
| `totale` | über Strand und Meer bis zum Horizont |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `kiosk_schild` | Schild am Strandkiosk (2.4 × 0.6 m), ohne Text „STRANDBAR“ |

### `strasse_vorstadt`

Vorstadtstraße: drei bunte Häuser mit Vorgärten, Gehweg, Straße mit Zebrastreifen, Laternen, Briefkasten, Häuser gegenüber.

<img src="katalog/strasse_vorstadt.jpg" width="180" alt="strasse_vorstadt">

Art: **außen** · Standardlicht: `goldene_stunde` · Aliase: `strasse`, `vorstadt`, `street`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hausfarben` | Liste von Farben | `["#f2c14e","#e2574c","#7fb3d5"]` | Wandfarben der Häuser 1–3 |
| `dachfarben` | Liste von Farben | `["#8c2f2f","#3a3a3a","#5b3a29"]` | Dachfarben der Häuser 1–3 |
| `tuerfarben` | Liste von Farben | `["#2a5bd7","#2e8b57","#c0392b"]` | Türfarben der Häuser 1–3 |
| `autos` | true/false | `true` | geparkte Autos gegenüber |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `baum_links` | `[-4.5,0,-0.9]` | 20° | stehen | – | neben dem Baum zwischen Haus 1 und 2 |
| `baum_rechts` | `[4.5,0,-0.9]` | -20° | stehen | – | neben dem Baum zwischen Haus 2 und 3 |
| `briefkasten` | `[1.9,0,2.1]` | -60° | stehen | – | neben dem gelben Briefkasten |
| `garten1` | `[-9,0,-2.4]` | 0° | stehen | – | Weg im Vorgarten von Haus 1 |
| `garten2` | `[0,0,-2.4]` | 0° | stehen | – | Weg im Vorgarten von Haus 2 |
| `garten3` | `[9,0,-2.4]` | 0° | stehen | – | Weg im Vorgarten von Haus 3 |
| `gegenueber` | `[0,0,12.4]` | 180° | stehen | – | Gehweg gegenüber, Blick zu den Häusern |
| `gegenueber_links` | `[-6,0,12.4]` | 180° | stehen | – | Gehweg gegenüber links |
| `gehweg_boden` | `[0.9,0.015,2]` | 0° | ablage | – | Ablage auf dem Gehweg |
| `gehweg_links` | `[-7,0,2.5]` | 90° | stehen | – | Gehweg vor Haus 1, Blick nach rechts (+X) |
| `gehweg_mitte` | `[0,0,2.5]` | 0° | stehen | – | Gehweg vor Haus 2, Blick zur Kamera/Straße |
| `gehweg_rechts` | `[7,0,2.5]` | -90° | stehen | – | Gehweg vor Haus 3, Blick nach links (−X) |
| `haus1_tuer` | `[-9,0,-5.1]` | 0° | stehen | – | vor der Haustür von Haus 1 (gelb) |
| `haus2_tuer` | `[0,0,-5.1]` | 0° | stehen | – | vor der Haustür von Haus 2 (rot) |
| `haus3_tuer` | `[9,0,-5.1]` | 0° | stehen | – | vor der Haustür von Haus 3 (blau) |
| `links_aussen` | `[-24,0,2.5]` | 90° | stehen | – | außerhalb des Bildes links (zum Hereinlaufen) |
| `plakat` | `[-3.2,0,2.4]` | 180° | stehen | – | vor der Plakatwand (schaut sie an) |
| `rasen1` | `[-11.2,0,-2.6]` | 30° | stehen | – | Rasen neben dem Weg von Haus 1 |
| `rasen3` | `[11.2,0,-2.6]` | -30° | stehen | – | Rasen neben dem Weg von Haus 3 |
| `rechts_aussen` | `[24,0,2.5]` | -90° | stehen | – | außerhalb des Bildes rechts (zum Hereinlaufen) |
| `strasse_links` | `[-10,0,7.5]` | 90° | stehen | – | Straße links |
| `strasse_mitte` | `[0,0,7.5]` | 0° | stehen | – | mitten auf der Straße |
| `strasse_rechts` | `[10,0,7.5]` | -90° | stehen | – | Straße rechts |
| `stufe2` | `[0,0.3,-5.45]` | 0° | sitzen | 0.3 | auf der Treppenstufe vor Haus 2 sitzen |
| `zebrastreifen` | `[0,0,5.2]` | 0° | stehen | – | am Zebrastreifen, Straßenrand |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `gegenueber` | aus dem Vorgarten zur Straße und den Häusern gegenüber |
| `haeuser` | alle drei Hausfronten von der anderen Straßenseite |
| `haus2` | Haus 2 (Mitte) mit Tür |
| `strasse_lang` | die Straße entlang |
| `totale` | hoch über dem Gehweg gegenüber: Häuser, Gärten, Straße (Szenenanfang) |
| `von_oben` | senkrecht von oben |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `plakat` | Plakatwand am Gehweg (1.4 × 1.0 m), z. B. „VERMISST: …“ |
| `schild_haus1` | Schild über der Tür von Haus 1 (2.2 × 0.55 m) |
| `schild_haus2` | Schild über der Tür von Haus 2 (2.2 × 0.55 m), z. B. „BÄCKEREI“ |
| `schild_haus3` | Schild über der Tür von Haus 3 (2.2 × 0.55 m) |

### `suessigkeitenladen`

Süßigkeitenladen mit Regalen voller Bonbongläser, Theke mit Riesenlutschern, Kaugummiautomat, gestreifter Tapete und Schaufenster.

<img src="katalog/suessigkeitenladen.jpg" width="180" alt="suessigkeitenladen">

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `candy_shop`, `bonbonladen`, `suesswarenladen` · Kamera bleibt im Raum: x -3.85…3.85, y 0.25…2.85, z -2.85…2.85

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tapete` | Liste von Farben | `["#ffd1e8","#ffffff"]` | zwei Streifenfarben der Tapete |
| `thekenfarbe` | Farbe | `#9fe8c8` |  |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `automat` | `[-1.4,0,1.4]` | -30° | stehen | – | am Kaugummiautomaten |
| `mitte` | `[-0.6,0,0.6]` | 0° | stehen | – | mitten im Laden, Blick zur Kamera |
| `regal_hinten` | `[-1.2,0,-2]` | 180° | stehen | – | vor dem großen Regal, staunt |
| `regal_links` | `[-3,0,0.2]` | -90° | stehen | – | vor dem linken Regal |
| `schaufenster` | `[2.4,0,-2.2]` | 180° | stehen | – | am Schaufenster |
| `theke` | `[2.2,1,-0.4]` | 0° | ablage | – | auf der Theke |
| `tuer` | `[-3,0,2.3]` | 45° | stehen | – | gerade hereingekommen (vorn links) |
| `verkaeufer` | `[2.9,0,-1.25]` | -90° | stehen | – | hinter der Theke (Verkäufer, Blick zur Kundschaft) |
| `vor_theke` | `[1,0,0.6]` | -60° | stehen | – | vor der Theke (Kundin/Kunde) |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `automat` | auf den Kaugummiautomaten |
| `regal` | frontal auf das Bonbonregal |
| `theke` | auf Theke und Verkäufer |
| `totale` | aus der vorderen linken Ecke über den ganzen Laden |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `ladenschild` | Schild über dem Regal (2.6 × 0.6 m), ohne Text „SÜSSES PARADIES“ |

### `sumpfwiese`

Wiese am Teich mit Schilf, Seerosen und Pilzen. Mitte frei.

Art: **außen** · Standardlicht: `sumpftag` · Aliase: `toad_pond` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `supermarkt`

Heller Supermarkt mit Regalgängen, zwei Tiefkühltruhen voller Eis, Kasse, Obststand und Einkaufswagen.

<img src="katalog/supermarkt.jpg" width="180" alt="supermarkt">

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `supermarket`, `laden`, `einkaufsladen` · Kamera bleibt im Raum: x -5.85…5.85, y 0.25…3.4, z -4.85…4.85

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wandfarbe` | Farbe | `#eef3f0` |  |
| `akzent` | Farbe | `#e0403a` | Farbe des Ladens (Schilder, Kasse, Streifen) |
| `truhen` | ganze Zahl (≥ 0, ≤ 2) | `2` | Tiefkühltruhen rechts (0 = frei für ein eigenes Truhen-Requisit) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `eingang` | `[5,0,3.2]` | -90° | stehen | – | gerade durch die Schiebetür gekommen |
| `gang_hinten` | `[0,0,-4.1]` | 0° | stehen | – | hinten quer vor dem Wandregal |
| `gang_links` | `[-4.4,0,0.6]` | 0° | stehen | – | Gang links zwischen Wandregal und Gondel |
| `gang_mitte` | `[-0.9,0,0.6]` | 0° | stehen | – | mittlerer Gang zwischen den Gondeln |
| `gang_rechts` | `[2.4,0,0.9]` | 0° | stehen | – | rechter Gang vor den Tiefkühltruhen |
| `kasse` | `[-3.3,0,4]` | 180° | stehen | – | an der Kasse (Kundenseite) |
| `kassenband` | `[-4.3,0.88,3.1]` | 0° | ablage | – | auf dem Kassenband |
| `kassierer` | `[-3.9,0,2.35]` | 0° | sitzen | 0.6 | Kassiererin hinter der Kasse |
| `mitte` | `[0.9,0,3]` | 0° | stehen | – | vorn in der Mitte, Blick zur Kamera |
| `obst` | `[3,0,3.6]` | -45° | stehen | – | am Obststand |
| `truhe` | `[2.45,0,-1.6]` | 90° | stehen | – | direkt vor den Tiefkühltruhen, schaut hinein |
| `truhe_ablage` | `[3.6,0.9,-1.6]` | 0° | ablage | – | auf dem Glasdeckel der Truhe |
| `truhe_platz` | `[3.6,0,-1.6]` | 90° | ablage | – | Platz der Truhen (Boden; für ein eigenes Truhen-Requisit mit "truhen": 0) |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `eingang` | auf die Glas-Schiebetür |
| `gang` | den mittleren Gang hinunter |
| `kasse` | auf die Kasse |
| `totale` | aus der vorderen rechten Ecke über Truhen und Gänge |
| `truhen` | auf die Tiefkühltruhen |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `angebot` | großes Schild an der Rückwand (3 × 0.8 m), ohne Text „SUPERMARKT“ |
| `schild_gang` | Hängeschild über dem mittleren Gang (1.6 × 0.5 m), ohne Text „SÜSSES“ |
| `schild_truhen` | Hängeschild über den Truhen (1.6 × 0.5 m), ohne Text „TIEFKÜHL“ |

### `tiefsee`

Tiefsee-Boden (y 0, Mitte frei ±8 m): dunkelblauer Sand, runde Felsen, rauchende Schlote, leuchtende Röhrenwürmer und Quallen im Hintergrund, schwebende Leuchtpunkte.

Art: **außen** · Standardlicht: `tiefseelampe` · Aliase: `deep_sea` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -10…50

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Tiefsee von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `tierstrasse`

Straße auf dem Fell der Riesen-Giraffe: Flecken als Pflaster (y 0), links und rechts bunte Giebelhäuser, Mäuerchen, Laternen; Mitte frei (x -2.2 bis 2.2). viertel knie = kleiner Platz ohne Häuserzeile, weit unten die Ebene; ruecken = lange Straße; kopf = weiße Villen mit Gold. wippt = der ganze Horizont geht auf und ab (Meter). zaun: Holzzaun quer hinten bei z -4. hals = der Giraffenhals mit Häusern ragt hinten auf.

Art: **außen** · Standardlicht: `savannentag` · Aliase: `fur_street` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -40…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `viertel` | `knie` \\| `ruecken` \\| `kopf` | `ruecken` | Ort auf dem Tier |
| `zeit` | `tag` \\| `abend` \\| `nacht` | `tag` | Himmel (passend zum Licht savannentag/-abend/-nacht) |
| `wippt` | Zahl (≥ 0, ≤ 8) | `0` | Auf und Ab (Meter) |
| `takt` | Zahl (≥ 0.1, ≤ 3) | `0.8` | Schritte pro Sekunde |
| `zaun` | `keiner` \\| `ganz` \\| `weg` | `keiner` | Zaun hinten |
| `stuempfe` | ganze Zahl (≥ 0, ≤ 12) | `0` | Baumstümpfe im Park |
| `hals` | true/false | `true` | Hals im Hintergrund |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-1.2,0,3]` | 15° | stehen | – | links |
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |
| `rechts` | `[1.2,0,3]` | -15° | stehen | – | rechts |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `titanenfeld`

Schlachtfeld im Krieg der Titanen: verbrannte Ebene mit glühenden Rissen, zersplitterte Zackenberge, in der Luft schwebende Bergbrocken, zerbrochene Marmorsäulen. „brocken“ = wie viele Felsen fliegen, „glut“ = Risse leuchten.

Art: **außen** · Standardlicht: `titanensturm` · Aliase: `titan_war`, `battlefield` · Kamera bleibt im Raum: x -26…26, y 0.12…26, z -14…34

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `brocken` | ganze Zahl (≥ 0, ≤ 30) | `12` | schwebende Bergbrocken |
| `glut` | Zahl (≥ 0, ≤ 2) | `1` | Leuchten der Risse |
| `matsch` | true/false | `false` | nasser Lehmboden mit Pfützen (Regen-Szenen) statt Glut |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `hinten` | `[0,0,-10]` | 0° | stehen | – | hinten, Platz für einen Titanen |
| `links` | `[-2,0,2]` | 40° | stehen | – | links |
| `mitte` | `[0,0,2]` | 0° | stehen | – | Mitte |
| `rechts` | `[2,0,2]` | -40° | stehen | – | rechts |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von unten zu den Bergen |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `totenamt`

Das Amt der Toten: dunkler Amts-Saal mit endlosen Rollen-Regalen, Schalter-Tresen, Anzeige „NOW SERVING …“, Warteschlangen-Seil, Laternen mit grünem Feuer. Spot „buch“ = Pult für das große Buch. „nummer“ = Zahl auf der Anzeige.

Art: **innen** · Standardlicht: `totenlicht` · Aliase: `office_of_the_dead`, `amt_der_toten` · Kamera bleibt im Raum: x -7.4…7.4, y 0.3…6.6, z -4.2…14

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nummer` | Text (≤ 8 Zeichen) | `342` | Zahl auf der Aufruf-Anzeige |
| `chaos` | true/false | `false` | Rollen liegen überall herum (nach dem Löschen) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `buch` | `[0,1.22,-1.5]` | 0° | ablage | 1.22 | auf dem Tresen |
| `links` | `[-2,0,1.2]` | 150° | stehen | – | links |
| `mitte` | `[0,0,1.4]` | 180° | stehen | – | Mitte, Blick zum Tresen |
| `rechts` | `[2,0,1.2]` | -150° | stehen | – | rechts |
| `richter` | `[0,0.55,-2.9]` | 0° | stehen | – | Richter hinter dem Tresen |
| `schreiber` | `[-2.6,0.55,-2.9]` | 0° | stehen | – | Schreiber links hinter dem Tresen |
| `schreiber2` | `[2.6,0.55,-2.9]` | 0° | stehen | – | Schreiber rechts hinter dem Tresen |
| `tresen` | `[0,1.22,-1.5]` | 0° | stehen | – | oben auf dem Tresen |
| `warten` | `[-4.6,0,3.6]` | 120° | stehen | – | Wartebereich links |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | ganzer Amts-Saal |
| `tresen` | Tresen mit Richter |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `anzeige` | Aufruf-Anzeige über dem Tresen |

### `totenfluss`

Der Totenfluss Styx in der Unterwelt: schwarze Schlucht mit Zackenfelsen und hängenden Steinspitzen, in der Mitte ein türkis leuchtender Fluss von hinten nach vorn, links und rechts flaches Ufer, blaue Kristall-Lichter.

Art: **außen** · Standardlicht: `stygisch` · Aliase: `river_styx`, `styx` · Kamera bleibt im Raum: x -6.5…6.5, y 0.12…7.5, z -10…16

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `glut` | Zahl (≥ 0, ≤ 2) | `1` | Leuchten des Flusses |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `ufer` | `[-2.3,0,1.6]` | 60° | stehen | – | linkes Ufer, Blick zum Fluss |
| `ufer_rechts` | `[2.4,0,1.6]` | -60° | stehen | – | rechtes Ufer |
| `vorn` | `[-2.2,0,4]` | 0° | stehen | – | linkes Ufer vorn |
| `wasser` | `[0,-0.35,-0.6]` | 0° | stehen | – | mitten im Fluss |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Flusslauf in die Schlucht |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `traumdorf`

Gemütliche alte Dorfstraße (Boden y 0, x ±5, z 16 bis −44) mit bunten Häusern links und rechts, Laternen und dem Hügel mit dem großen Baum ganz hinten (z −46). fahrt (m/s) = Häuser und Pflaster ziehen nach hinten weg (Flucht auf dem Fahrrad, Blick zur Kamera). risse = leuchtend weiße Risse in der Straße.

Art: **außen** · Standardlicht: `goldene_stunde_hell` · Aliase: `dream_town` · Kamera bleibt im Raum: x -5.4…5.4, y 0.12…16, z -10…26

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `fahrt` | Zahl (≥ 0, ≤ 20) | `0` | Tempo der vorbeiziehenden Häuser |
| `risse` | true/false | `false` | weiße Risse |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte der Straße |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße mit Hügel |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `trommelarena`

Arena im Bauch der Waschmaschine (18 × 40 m frei): riesige gelochte Stahltrommel ringsum, hinten das runde Bullauge mit Licht von draußen (0,8,-17), bunter Kampfkreis bei (0,0,2), Zuschauer sitzen auf Wäschebergen links und rechts ab x ±8.5. glut = Helligkeit der Löcher, heiss = Löcher glühen orange statt blau.

Art: **außen** · Standardlicht: `neonnacht` · Aliase: `drum_arena` · Kamera bleibt im Raum: x -9.5…9.5, y 0.12…15, z -9…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `glut` | Zahl (≥ 0, ≤ 1) | `0.6` | Leuchten der Trommellöcher |
| `heiss` | true/false | `false` | Waschgang heiß: oranges Leuchten |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-3,0,5]` | 20° | stehen | – | links |
| `mitte` | `[0,0,5]` | 0° | stehen | – | Mitte |
| `rechts` | `[3,0,5]` | -20° | stehen | – | rechts |
| `vorn` | `[0,0,10]` | 0° | stehen | – | vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Trommelarena |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `uhrmacherwerkstatt`

Gemütliche, geheimnisvolle Uhrmacher-Werkstatt: Wand voller Uhren, große Standuhr, Werkbank mit Bankerlampe und Lupe, Ladentheke mit Taschenuhren, Schaufenster mit Regen draußen, Staub im Licht.

<img src="katalog/uhrmacherwerkstatt.jpg" width="180" alt="uhrmacherwerkstatt">

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `uhrmacher`, `uhrenladen`, `uhrmacher_werkstatt`, `clockmaker` · Kamera bleibt im Raum: x -3.45…3.45, y 0.25…2.95, z -2.65…2.65

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wand` | Farbe | `#2f5b55` | Tapete (dunkles Petrol) |
| `holz` | Farbe | `#6b4426` | Holz von Täfelung, Theke und Möbeln |
| `teppich` | Farbe | `#7a2e2e` | Teppich (mit goldenem Muster) |
| `standuhr` | true/false | `true` | große Standuhr hinten rechts (steht still); für ein schwingendes Pendel false und das Requisit „standuhr“ auf den Spot „standuhr“ |
| `regen` | true/false | `true` | draußen regnet es (gemalte Regenstraße, Tropfen auf der Scheibe); false = Himmel in der Farbe der Lichtstimmung |
| `lichtstrahlen` | true/false | `true` | weiche Lichtstrahlen vom Schaufenster und unter der Lampe (Staub im Licht: dazu Effekt „goldstaub“) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `fenster` | `[2.85,0,-0.85]` | 90° | stehen | – | am Schaufenster, schaut hinaus in den Regen |
| `mitte` | `[0.2,0,1]` | 0° | stehen | – | Raummitte, Blick zur Kamera |
| `regal` | `[-2.75,0,-0.6]` | -90° | stehen | – | vor dem Regal an der linken Wand |
| `standuhr` | `[2.75,0,-2.5]` | 0° | ablage | – | Platz für das Requisit „standuhr“ (mit "standuhr": false im Ort) |
| `theke_ablage` | `[1.5,1.03,-0.5]` | 0° | ablage | – | auf der Glasplatte der Theke |
| `theke_hinten` | `[1.5,0,-1.25]` | 0° | stehen | – | hinter der Ladentheke (Uhrmacher), Blick zur Kamera |
| `theke_vorn` | `[1.5,0,0.32]` | 180° | stehen | – | vor der Theke (Kunde), schaut zum Uhrmacher |
| `theke_vorn_links` | `[0.6,0,0.5]` | 150° | stehen | – | vor der Theke links (zweites Kind) |
| `tuer` | `[2.6,0,2.1]` | 180° | stehen | – | gerade zur Ladentür hereingekommen |
| `uhrenwand` | `[0.5,0,-1.55]` | 180° | stehen | – | vor der Uhrenwand, schaut die Uhren an |
| `werkbank` | `[-2.1,0,-1.6]` | 180° | stehen | – | an der Werkbank, arbeitet (Rücken zur Kamera) |
| `werkbank_ablage` | `[-2.5,0.9,-2.3]` | 0° | ablage | – | auf der Werkbank |
| `werkbank_sitzen` | `[-2.1,0,-1.62]` | 180° | sitzen | 0.62 | auf dem Hocker an der Werkbank |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `fenster` | aufs Schaufenster mit dem Regen draußen |
| `standuhr` | auf die große Standuhr (hinter der Theke vorbei) |
| `theke` | schräg auf die Ladentheke (Uhrmacher dahinter, Kunde davor im Profil) |
| `totale` | aus der vorderen linken Ecke über Werkstatt, Theke und Uhrenwand |
| `tuer` | auf die Ladentür (von innen) |
| `uhrenwand` | auf die Wand voller Uhren |
| `werkbank` | auf die Werkbank mit Lampe, Lupe und Zahnrädern |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `schild` | Holzschild über der Uhrenwand (1.6 × 0.4 m), ohne Text „UHRMACHER“ |
| `zettel` | kleiner Zettel auf der Theke (0.34 × 0.22 m), ohne Text unsichtbar – z. B. „NUR IM NOTFALL!“ |

### `waechterplatz`

Verschneiter Stadtplatz (18 × 40 m frei): bunte Häuser links und rechts ab x ±9.5, hinten Rathaus mit Uhr (z −22) und Berge. Der Riese hundertaug steht bei (0,0,−7), die gaehntuer dazwischen bei (0,0,−6). licht = wie viele Fenster leuchten.

Art: **außen** · Standardlicht: `waechternacht` · Aliase: `watchman_square` · Kamera bleibt im Raum: x -13…13, y 0.12…28, z -9…44

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `licht` | Zahl (≥ 0, ≤ 1) | `1` | Fensterlicht |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-3,0,5]` | 20° | stehen | – | links |
| `mitte` | `[0,0,5]` | 0° | stehen | – | Platzmitte |
| `rechts` | `[3,0,5]` | -20° | stehen | – | rechts |
| `vorn` | `[0,0,10]` | 0° | stehen | – | vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Platz mit Häusern |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `waffensee`

Magischer See vor einer Stadt mit Schloss. Holzsteg in der Mitte (x ±1.5, z −3 bis 14, Boden y 0) mit leuchtenden Laternen, Seegrund bei y −6 (Mulde x ±13, z −34 bis 14), hinten Stadtmauer, bunte Häuser und das Königsschloss (0,0,−46). Ohne Requisit `seewasser` ist der See leer. Vorn ab z 14 Wiese.

Art: **außen** · Standardlicht: `neonabend` · Aliase: `weapon_lake` · Kamera bleibt im Raum: x -12…12, y -5.2…20, z -12…40

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `steg` | `[0,0,4]` | 0° | stehen | – | auf dem Steg |
| `stegende` | `[0,0,-1.5]` | 180° | stehen | – | Ende des Stegs |
| `ufer` | `[0,0,17]` | 0° | stehen | – | Ufer vorn |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | See, Steg, Stadt und Schloss |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `walblau`

Freies Wasser ohne Boden (y 0 bis 10): Lichtstrahlen, Fische, Blasen, Felsen in der Ferne. boden = heller Sandboden y 0 mit Korallen und Pflanzen (für die Massage unten, mit Licht waltief).

Art: **außen** · Standardlicht: `walwasser` · Aliase: `open_water` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -10…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `boden` | true/false | `false` | Sandboden |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Wasser von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `wald`

Sonnige Waldlichtung im dichten Mischwald mit Waldweg, Baumstamm zum Sitzen, Baumstumpf, Fliegenpilzen, Farnen und Wegweiser.

<img src="katalog/wald.jpg" width="180" alt="wald">

Art: **außen** · Standardlicht: `goldene_stunde` · Aliase: `forest`, `lichtung`, `waldlichtung`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `pilze` | true/false | `true` | Fliegenpilze auf der Lichtung |
| `dichte` | ganze Zahl (≥ 40, ≤ 400) | `170` | Anzahl Bäume |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `baumstamm` | `[-2.4,0,-1.75]` | 20° | sitzen | 0.48 | auf dem umgestürzten Baumstamm sitzen |
| `baumstamm2` | `[-1.5,0,-1.4]` | 20° | sitzen | 0.48 | auf dem Baumstamm, zweiter Platz |
| `baumstumpf` | `[3.2,0,-1.4]` | -30° | sitzen | 0.45 | auf dem Baumstumpf sitzen |
| `hinter_baum` | `[-6.2,0,-4]` | 40° | stehen | – | halb hinter einem dicken Baum versteckt |
| `lichtung` | `[0.5,0,1.2]` | 0° | stehen | – | mitten auf der Lichtung, Blick zur Kamera |
| `links_aussen` | `[-20,0,9]` | 120° | stehen | – | weit hinten im Wald links (zum Hereinlaufen über den Weg) |
| `pilze` | `[1.8,0,2.8]` | 150° | stehen | – | bei den Fliegenpilzen, schaut hinunter |
| `rechts_aussen` | `[16,0,-16]` | -40° | stehen | – | weit hinten im Wald rechts |
| `weg_hinten` | `[5.5,0,-6.5]` | -40° | stehen | – | auf dem Waldweg hinten rechts |
| `weg_vorn` | `[-5.5,0,6.5]` | 140° | stehen | – | auf dem Waldweg vorn links |
| `wegweiser` | `[-3.8,0,3.4]` | 30° | stehen | – | am Wegweiser |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `baumstamm` | frontal auf den Baumstamm |
| `lichtung` | auf Augenhöhe über die Lichtung |
| `totale` | schräg von oben über die Lichtung |
| `weg` | den Waldweg entlang |
| `wipfel` | steil nach oben in die Baumkronen |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `wegweiser` | Brett am Wegweiser (1.0 × 0.3 m), ohne Text „ZUM SEE“ |

### `waldwiese`

Waldlichtung (Boden y 0, Mitte frei): Tannen links/rechts/hinten, kleiner Teich, Wolken. zeit winter = Schnee und Flocken, fruehling = Blumen, juli = kräftiges Grün und Sonnenblumen.

Art: **außen** · Standardlicht: `froschtag` · Aliase: `frog_meadow` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -12…50

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `zeit` | `winter` \\| `fruehling` \\| `juli` | `fruehling` | Jahreszeit |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Lichtung von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `walmeer`

Offenes Meer: Wasserfläche y 1.1 mit rollenden Wellen (Wal in Haltung schwimmt ragt halb heraus), kleine Inseln mit Bäumen, Wolken.

Art: **außen** · Standardlicht: `waltag` · Aliase: `open_sea` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -10…50

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Meer von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `walstrasse`

Straße auf dem Rücken des Wals (blaue Haut y 0 mit gelber Mittellinie, Mitte frei): Häuser links/rechts, dahinter Meer mit Inseln. wasser = alles unter Wasser mit Blasen und Fischen; kalmar = Straße auf dem Kalmar (rosa Haut mit Saugnäpfen); schraeg = Straße kippt (Tier schläft senkrecht), die Welt dahinter steht schief; kahl = ohne Häuser, nur leere Flecken.

Art: **außen** · Standardlicht: `waltag` · Aliase: `whale_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wasser` | true/false | `false` | unter Wasser |
| `kalmar` | true/false | `false` | auf dem Kalmar |
| `schraeg` | true/false | `false` | Welt schief |
| `kahl` | true/false | `false` | Häuser weg |
| `leer` | true/false | `false` | nur Seitenhäuser |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `wasserfallhoehle`

Geheime Höhle hinter dem Wasserfall: großer Raum mit Steinthron, langer Festtafel voller Früchte, Laternen, Hängebrücke aus Fels; hinten leuchtet der Wasservorhang (Requisit „wasserfall“ auf Spot „vorhang“). „fest“ = Party mit Wimpeln.

Art: **innen** · Standardlicht: `hoehlenlicht` · Aliase: `water_curtain_cave`, `affenhoehle` · Kamera bleibt im Raum: x -6.4…6.4, y 0.3…6.4, z -5.6…11

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `fest` | true/false | `true` | Wimpel, Früchteberge, viele Laternen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `lager` | `[3.3,0,0.6]` | -60° | stehen | – | ruhige Ecke rechts mit Strohlager |
| `links` | `[-2.3,0,1]` | 35° | stehen | – | links |
| `mitte` | `[0,0,0.8]` | 0° | stehen | – | Höhlenmitte |
| `rechts` | `[2.3,0,1]` | -35° | stehen | – | rechts |
| `thron` | `[0,0.92,-2.9]` | 0° | stehen | – | auf dem Thronpodest |
| `tisch` | `[-3.4,0.86,-0.6]` | 90° | ablage | 0.86 | Festtafel links |
| `vorhang` | `[0,0,-6.4]` | 0° | ablage | 0 | Wasservorhang hinten |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `thron` | Thron |
| `totale` | ganze Höhle |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `watschelbauch`

Dunkler lila Fischbauch mit dicken Ringen, leuchtenden Punkten und einer Pfütze. Mitte frei.

Art: **innen** · Standardlicht: `watscheldunkel` · Aliase: `frogfish_belly` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `watschelriff`

Korallenriff ganz in Blau (rosa: ganz in Pink), an den Seiten Korallen und runde Felsen, Blasen. Mitte frei.

Art: **außen** · Standardlicht: `watscheltag` · Aliase: `one_color_reef` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `rosa` | true/false | `false` | alles pink statt blau |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `watschelstrasse`

Straße oben auf dem Froschfisch: warzige Haut (pink, blau: blau), heller Weg, bunte Häuser, hinten die riesige Angel mit Wackelwurm. huepft: alles hüpft im Takt. bauch: ringsum ein dunkler lila Bauch. Mitte frei.

Art: **außen** · Standardlicht: `watscheltag` · Aliase: `frogfish_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `blau` | true/false | `false` | Haut blau |
| `bauch` | true/false | `false` | im Bauch eines größeren Fisches |
| `huepft` | true/false | `false` | Häuser und Warzen hüpfen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `watthimmel`

Weit oben in der Luft: nur Himmel und Wolken, die vorbeiziehen (hoch = 1 nach unten = es geht hoch; hoch = -1 = es geht runter; 0.1 = fast Stillstand).

Art: **außen** · Standardlicht: `watttag` · Aliase: `mudskipper_sky` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoch` | Zahl (≥ -1, ≤ 1) | `1` | 1 = es geht hoch, -1 = es geht runter |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `wattstrasse`

Straße auf dem Rücken des Schlammspringers: blaue Haut mit gelben Punkten, heller Weg, kleine orange Flossen als Zaun, bunte Häuser. hoch = 1: weit oben in der Luft (Wolken ziehen nach unten vorbei), hoch = -1: es geht abwärts. Mitte frei.

Art: **außen** · Standardlicht: `watttag` · Aliase: `mudskipper_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoch` | Zahl (≥ -1, ≤ 1) | `0` | 1 = es geht hoch, -1 = es geht runter |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `wattufer`

Schlammstrand mit glänzenden Pfützen, Mangroven an den Seiten, hinten das blaue Meer. Mitte frei.

Art: **außen** · Standardlicht: `watttag` · Aliase: `mudskipper_shore` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `weltall`

Offenes Weltall mit buntem Nebel-Himmel und Sternen; links ein kleiner Feuerplanet mit Lava und Vulkanen, rechts ein kleiner Eisplanet, auf denen Figuren stehen – in der Mitte viel Platz (z. B. für den „riesentropfen“).

Art: **außen** · Standardlicht: `weltall` · Aliase: `offenes_all`, `sternenmeer`, `outer_space`, `galaxie`

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `feuerplanet` | true/false | `true` | kleiner Feuerplanet links |
| `eisplanet` | true/false | `true` | kleiner Eisplanet rechts |
| `see` | Zahl (≥ 0, ≤ 1) | `0` | See oben auf dem Feuerplaneten (0 = trocken, 1 = voll; Spot „see“) |
| `schnee` | Zahl (≥ 0, ≤ 1) | `0` | dicke Schneedecke auf dem Eisplaneten (0 … 1) |
| `heimat` | true/false | `false` | kleiner blau-grüner Heimatplanet weit hinten unten |
| `brocken` | ganze Zahl (≥ 0, ≤ 80) | `26` | eckige Felsbrocken, die ringsum schweben |
| `himmel` | Zahl (≥ 0.2, ≤ 2) | `1` | Helligkeit der Nebel und Sterne |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `eisplanet` | `[5.4,0,0]` | -30° | stehen | – | oben auf dem Eisplaneten, Blick schräg zur Kamera |
| `fern_oben` | `[2,26,-14]` | 0° | stehen | – | weit oben hinten |
| `fern_unten` | `[-1.5,-16,14]` | 180° | stehen | – | weit unten (zum Heranfliegen von zu Hause) |
| `feuerplanet` | `[-5.4,0,0]` | 30° | stehen | – | oben auf dem Feuerplaneten, Blick schräg zur Kamera |
| `links_schweben` | `[-2.6,5,4.6]` | 60° | stehen | – | schwebt links vor der Mitte |
| `mitte` | `[0,7,0]` | 0° | ablage | – | freie Mitte zwischen den Planeten (großer Tropfen: Mitte etwa hier) |
| `rechts_schweben` | `[2.6,5,4.6]` | -60° | stehen | – | schwebt rechts vor der Mitte |
| `see` | `[-5.4,0,0]` | 20° | sitzen | 0.02 | im See auf dem Feuerplaneten (mit "see": 1) |
| `vor_mitte` | `[0,5.4,5.5]` | 180° | stehen | – | schwebt vor der Mitte, Blick hinein (Rakete vor dem Tropfen) |
| `vor_mitte_vorn` | `[0,5.4,5.5]` | 0° | stehen | – | schwebt vor der Mitte, Blick zur Kamera |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `eis` | auf den Eisplaneten |
| `feuer` | auf den Feuerplaneten |
| `mitte` | auf die Mitte (den Tropfen) |
| `totale` | alles auf einmal: beide Planeten, die Mitte und der Himmel darüber |
| `weit` | von weit weg, viel Himmel über der Mitte (für das Gesicht des Weltalls) |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `weltende`

Der Felsen am Ende der Welt: schmale Klippe über einem dunklen Meer, hinten eine hohe, glatte Felswand (Vorderseite bei z ≈ −1.6) mit Platz für Ketten, ringsum Zackenfelsen im Wasser.

Art: **außen** · Standardlicht: `sturmende` · Aliase: `end_of_the_world`, `caucasus_cliff` · Kamera bleibt im Raum: x -12…12, y 0.12…14, z -1…24

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `schnee` | true/false | `false` | Schnee auf den Kanten |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `davor` | `[0,0,1.4]` | 180° | stehen | – | vor dem Felsen, Blick zur Wand |
| `fels` | `[0,0.55,-1.05]` | 0° | stehen | 0.55 | auf dem Vorsprung direkt vor der Felswand (hier wird gefesselt) |
| `kante` | `[0,0,4.6]` | 0° | stehen | – | Klippenkante, Blick aufs Meer |
| `links` | `[-1.7,0,0.9]` | 130° | stehen | – | links, Blick zum Felsen |
| `rechts` | `[1.8,0,0.8]` | -130° | stehen | – | rechts, Blick zum Felsen |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Klippe und Wand |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `weststrasse`

Die endlos lange Straße nach Westen: heller Sandweg durch grüne Hügel bis zu den fernen Bergen, rechts ein breiter Fluss (Wasserkante bei x ≈ 3.4), links Bäume und ein Meilenstein.

Art: **außen** · Standardlicht: `sagentag` · Aliase: `road_west`, `journey_road` · Kamera bleibt im Raum: x -22…22, y 0.15…18, z -30…26

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `stein` | Text (≤ 24 Zeichen) | `INDIA\|108,000 LI` | Text auf dem Meilenstein („\|“ = neue Zeile, leer = ohne Stein) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `fluss` | `[6,-0.5,0]` | -90° | ablage | 0 | mitten im Fluss |
| `rast` | `[-3.2,0,1.6]` | 30° | stehen | – | Rastplatz im Gras links |
| `ufer` | `[2.7,0,1]` | 90° | stehen | – | am Flussufer, Blick zum Wasser |
| `weg` | `[0,0,2]` | 0° | stehen | – | auf dem Weg |
| `weg_links` | `[-1.2,0,2]` | 0° | stehen | – | auf dem Weg links |
| `weg_rechts` | `[1.2,0,2]` | 0° | stehen | – | auf dem Weg rechts |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße bis zum Horizont |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `wohnzimmer`

Gemütliches Wohnzimmer: Sofa, Couchtisch, Sessel, Stehlampe, Fenster mit Sonne, Fernseher, Regal, Tür.

<img src="katalog/wohnzimmer.jpg" width="180" alt="wohnzimmer">

Art: **innen** · Standardlicht: `innen_gemuetlich` · Aliase: `living_room`, `stube` · Kamera bleibt im Raum: x -3.35…3.35, y 0.25…2.75, z -2.85…2.85

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wandfarbe` | Farbe | `#e9d9b8` |  |
| `tapete` | `streifen` \\| `punkte` \\| `karo` \\| `keins` | `streifen` |  |
| `sofafarbe` | Farbe | `#3f6fb5` |  |
| `teppichfarbe` | Farbe | `#c0504d` |  |
| `bodenfarbe` | Farbe | `#b9834f` |  |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `fenster` | `[-1.65,0,-2.25]` | 180° | stehen | – | am Fenster, schaut hinaus |
| `fernseher` | `[3.32,1.35,-0.6]` | -90° | ablage | – | der Fernseher selbst (Ziel für Blicke/Zeigen) |
| `mitte` | `[0.3,0,0.7]` | 0° | stehen | – | Raummitte vor dem Couchtisch, Blick zur Kamera |
| `regal` | `[-2.6,0,1.4]` | -90° | stehen | – | am Bücherregal (linke Wand) |
| `sessel` | `[-2.35,0,-0.55]` | 60° | sitzen | 0.44 | Sessel links, schräg zum Sofa |
| `sofa_liegen` | `[0.4,0,-2.25]` | 90° | liegen | 0.46 | auf dem Sofa liegen (Kopf links) |
| `sofa_links` | `[-0.5,0,-2.2]` | 0° | sitzen | 0.46 | Sofa, linker Platz |
| `sofa_mitte` | `[0.4,0,-2.2]` | 0° | sitzen | 0.46 | Sofa, Mitte |
| `sofa_rechts` | `[1.3,0,-2.2]` | 0° | sitzen | 0.46 | Sofa, rechter Platz |
| `teppich` | `[0.4,0,-0.2]` | 0° | sitzen | 0 | auf dem Teppich (Boden) sitzen |
| `tisch` | `[0.4,0.43,-0.95]` | 0° | ablage | – | auf dem Couchtisch (für Requisiten) |
| `tuer` | `[2.75,0,1.9]` | -90° | stehen | – | gerade zur Tür hereingekommen (rechts vorn) |
| `vor_fernseher` | `[2.1,0,-0.6]` | 90° | stehen | – | vor dem Fernseher, schaut hin |
| `vor_sofa` | `[0.4,0,-1.35]` | 0° | stehen | – | direkt vor dem Sofa stehen |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `fenster` | Richtung Fenster (Gegenlicht) |
| `fernseher` | vom Sofa auf den Fernseher |
| `sofa` | frontal aufs Sofa |
| `totale` | aus der vorderen linken Ecke über den ganzen Raum |
| `tuer` | auf die Tür |
| `von_oben` | von der Decke herab |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

| Fläche | Beschreibung |
|---|---|
| `bild` | Bilderrahmen an der Rückwand (0.8 × 0.6 m) |
| `fernseher` | Bildschirm des Fernsehers (1.2 × 0.68 m), z. B. „EILMELDUNG“ |

### `wolkenbackstube`

Backstube der Schneebäckerin über den Wolken: runder Wolkenboden (Radius 8), hinten Platz für die Requisite himmelsofen (z −4.6), links Regal mit Mehlsäcken und Sternformen, rechts Platz für das goldtor (3.4, 0, −2.4), vorn Wolkenrand. Kleine Lichter der Stadt weit unten.

Art: **außen** · Standardlicht: `backhimmel` · Aliase: `cloud_bakery` · Kamera bleibt im Raum: x -11…11, y 0.2…16, z -6…30

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `regal` | true/false | `true` | Regal links |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `links` | `[-2,0,1]` | 20° | stehen | – | links |
| `mitte` | `[0,0,1]` | 0° | stehen | – | Mitte |
| `rand` | `[0,0,5]` | 0° | stehen | – | am Wolkenrand |
| `rechts` | `[2,0,1]` | -20° | stehen | – | rechts |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Backstube mit Ofen |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `wolkenmauer`

Breiter Wehrgang einer Stadtmauer hoch über den Wolken (Boden y 0, x ±15, z −3 bis 40), Zinnen mit Neonlampen hinten bei z −4, dahinter Wolkenmeer und ferne Berge. Platz für den `seeriese` bei (0,−9,−17). mauer: false = nur Wolken, Wiesenhügel und Berge (Riese ganz sichtbar bei (0,0,−14)).

Art: **außen** · Standardlicht: `neonabend` · Aliase: `cloud_wall` · Kamera bleibt im Raum: x -14…14, y 0.12…26, z -12…46

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `mauer` | true/false | `true` | Wehrgang mit Zinnen |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte des Wehrgangs |
| `zinne` | `[0,0,-2]` | 180° | stehen | – | an den Zinnen |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Wehrgang und Wolken |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `wombatstrasse`

Straße auf dem Wombat: karamellfarbenes Fell mit Büscheln, Weg aus braunen Würfeln, Häuser aus braunen Würfeln mit bunten Dächern, kleine Schilder; hinten der Rücken als Hügel; nacht = Mond und Sterne. Mitte frei.

Art: **außen** · Standardlicht: `wombattag` · Aliase: `brick_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Mondnacht |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `wombatwiese`

Sanfte goldgrüne Hügel mit Eukalyptusbäumen (helle Stämme), roten Felsen und Grasbüscheln; nacht = Mond und Sterne. Mitte frei für den Riesen-Wombat.

Art: **außen** · Standardlicht: `wombattag` · Aliase: `wombat_hill` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Mondnacht |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Hügel von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `wueste`

Wüste (Boden y 0, Mitte frei): heller Sand, Dünen, Wolken. spuren keine\|reihe (riesige Kamel-Fußspuren laufen nach hinten)\|viele (doppelte Spuren). oase = Palmen, blauer Teich vorn links (Mitte x -2.2, z 2.6), Gras und Blumen.

Art: **außen** · Standardlicht: `wuestentag` · Aliase: `desert_town` · Kamera bleibt im Raum: x -30…30, y 0.1…40, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `spuren` | `keine` \\| `reihe` \\| `viele` | `keine` | Fußspuren |
| `oase` | true/false | `false` | Oase |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Wüste von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `zaungarten`

Zwei Gärten nebeneinander (Boden y 0), dazwischen der weiße Lattenzaun genau bei x 0 (läuft leicht schräg von x 1, z 2.7 nach hinten links; Kamera von links, x -3.5, zeigt ihn am besten): links Salatbeete und rosa Haus, rechts Tomatenstöcke und blaues Haus. seite links/rechts verschiebt alles so, dass nur dieser Garten in der Mitte liegt (Zaun am Rand). angefressen = Salatköpfe vorn sind nur noch Stummel, Tomaten angeknabbert. hochzeit = kein Zaun mehr, Blumenbogen in der Mitte hinten (0,-3), weiße Stühle, Girlanden, Blütenblätter fallen.

Art: **außen** · Standardlicht: `schneckentag` · Aliase: `fence_garden` · Kamera bleibt im Raum: x -30…30, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `seite` | `beide` \\| `links` \\| `rechts` | `beide` | Ausschnitt |
| `angefressen` | true/false | `false` | Beete angeknabbert |
| `hochzeit` | true/false | `false` | ohne Zaun, Fest |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | beide Gärten |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `zikaast`

Dicker Ast quer durchs Bild (Oberkante y 0) mit Rinde und Blättern, dahinter Himmel, Wolken und Baumkronen; nacht = Sterne. Mitte frei für das Riesentier.

Art: **außen** · Standardlicht: `zikatag` · Aliase: `big_branch` · Kamera bleibt im Raum: x -25…25, y -8…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nacht` | true/false | `false` | Nacht |
| `ohne` | true/false | `false` | ohne Ast (nur Himmel und Baumkronen) |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,1]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Ast von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `zikaerde`

Höhle unter der Erde: Erdwand mit Steinen und Wurzeln, leuchtende Pilze, ein Regenwurm. Mitte frei für das Riesentier.

Art: **außen** · Standardlicht: `zikadunkel` · Aliase: `under_the_ground` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

_keine Parameter_

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Höhle von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `zikastrasse`

Straße auf dem Rücken der Zikade: glatter Panzer-Boden mit Ringen, Häuser links und rechts mit leuchtenden Fenstern. erde = unter der Erde (dunkel); sonst Himmel; leer = blasse leere Hülle. Mitte frei.

Art: **außen** · Standardlicht: `zikadunkel` · Aliase: `cicada_back_street` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `erde` | true/false | `false` | unter der Erde |
| `leer` | true/false | `false` | leere, blasse Hülle |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Straße von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `zungenbahn`

U-Bahn-Tunnel im Schuppentier: der Boden ist eine lange rosa Zunge, links und rechts Sitzbänke darauf, cremefarbene Rippenbögen, gelbe Haltegriffe, hinten der helle Tunnel-Ausgang. faehrt = Rippen sausen vorbei. Mitte frei.

Art: **innen** · Standardlicht: `pangobahn` · Aliase: `tongue_subway` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…45

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `faehrt` | true/false | `false` | Tunnel saust vorbei |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,3]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | von vorn |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

### `zungenspitze`

Oben auf der rosa, nassen Zungenspitze des Riesenchamäleons (Mitte y 0, rund, 4 m Radius): Schultafel hinten (z -1.6) und zwei Schulbänke; die Zunge führt nach hinten weg. tempo = Dschungel-Streifen sausen vorbei (0 = steht).

Art: **außen** · Standardlicht: `tropenmorgen` · Aliase: `tongue_tip` · Kamera bleibt im Raum: x -25…25, y 0.1…30, z -20…40

**Parameter**

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0, ≤ 3) | `1` | Fahrt |
| `tafel` | Text | `HOLD ON!` | Text auf der Tafel |

**Spots**

| Spot | Position [x, y, z] | Richtung | Art | Sitz-/Liegehöhe | Beschreibung |
|---|---|---|---|---|---|
| `mitte` | `[0,0,1]` | 0° | stehen | – | Mitte |

**Ansichten** (feste Kameras: `"kamera": "name"` oder `{"ansicht": "name"}`)

| Ansicht | Beschreibung |
|---|---|
| `totale` | Zungenspitze |

**Textflächen** (für `"texte": [{"flaeche": "name", "text": "…"}]`)

_keine_

## Requisiten

Im Drehbuch unter `"requisiten"` einer Szene: `{"id": "kuchen1", "typ": "kuchen", "spot": "tisch"}` (oder `"pos"`, oder `"an": "mia.hand_rechts"`), dazu die Parameter flach im selben Objekt. Allgemeine Felder: `id`, `typ`, `spot`, `pos`, `richtung`, `groesse` (Faktor), `an`, `von`, `bis`, `notiz`.

### `aalkram`

Kleinkram für die Zitteraal-Stadt: tuer (Haustür mit Funken am Griff, Schild; oeffnen = Riesenblitz), kuchen (oeffnen = Teig wird in einem Blitz zur Torte), bart (Hausdach mit qualmendem weißem Schnurrbart), plan (Schnittbild des Aals als Tafel: Herz und Magen vorn, Rest Batterie; oeffnen = Batterie leuchtet), fruehstueck (Teller; oeffnen = alles schwebt nach oben), lichter (Riesenknäuel bunter Lichter mit Stecker; oeffnen = geht an), schalter (großer Hebel; oeffnen = kippt), augen (viele Augenpaare im Dunkeln; oeffnen = gehen auf), babys (drei Baby-Aale mit Schnuller; handys = jedes hält ein Handy), handy (Riesenhandy mit 1 %), pool (Schaumbecken mit Ring), stecker (Steckerleiste mit vielen Steckern), pulli (Wollpullover reibt hin und her, Funken), gesicht (riesiger Block-Kinderkopf schaut herein), baum (Christbaum; oeffnen = Lichter an), aquarium (Becken mit kleinem Zitteraal und Stadt), preis (Schild; schrift). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `eel_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `tuer` \\| `kuchen` \\| `bart` \\| `plan` \\| `fruehstueck` \\| `lichter` \\| `schalter` \\| `augen` \\| `babys` \\| `handy` \\| `pool` \\| `stecker` \\| `pulli` \\| `gesicht` \\| `baum` \\| `aquarium` \\| `preis` | `tuer` | was |
| `handys` | true/false | `false` | babys halten Handys |
| `schrift` | Text | `NO KISSING` | Aufschrift, \| = neue Zeile |

### `abendsonne`

Große eckige Abendsonne (8 m, Mitte y 9, Blick +Z) mit Neonstreifen. oeffnen = sinkt um 9 m und wird rot. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `setting_sun`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `affenhand`

Kleiner Affenarm mit Hand, der vom Bildrand hereinragt (Ursprung = Schulterende, Arm zeigt nach oben); wackelt sachte. „haelt“ = Pfirsich, Plüschaffe oder nichts. · Größe ≈ 0.6 m · Halten: mit einer Hand · Aliase: `monkey_hand`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `fell` | Farbe | `#c98a45` | Fell |
| `haelt` | `nichts` \\| `pfirsich` \\| `pluesch` | `nichts` | was die Hand hält |
| `winken` | Zahl (≥ 0, ≤ 1) | `0.5` | wie stark sie winkt |

### `affenschwanz`

Verräterischer Affenschwanz, der hinter einem Ding hervorschaut und wedelt (für Verwandlungen; Ursprung = Ansatz). · Größe ≈ 0.8 m · Halten: mit einer Hand · Aliase: `monkey_tail`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `fell` | Farbe | `#b8732f` | Fell |

### `affentempel`

Kleiner roter Tempel (3 m breit), der in Wahrheit der Affenkönig ist: zwei runde Fenster als Augen, die nervös hin und her schauen, ein Tor als Mund mit Zähnen – und hinten ragt statt einer Fahnenstange ein pelziger Affenschwanz hoch (mit Fähnchen). Effekt „oeffnen“: die Augen werden riesig (erwischt!). · Größe ≈ 3 m · Halten: mit einer Hand · Aliase: `monkey_temple`, `verwandlungstempel`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `fell` | Farbe | `#b8732f` | Farbe des Schwanzes |
| `dach` | Farbe | `#1f8a86` | Dachfarbe |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand (1 = erwischt) |

### `alarmglocke`

Große goldene Glocke im Holzgestell (3 m hoch, Fuß y 0), schwingt wild (laeutet). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `alarm_bell`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `laeutet` | true/false | `true` | schwingt |

### `ameisenzug`

Winzige Block-Ameisen (0.16 m lang) laufen in einer Reihe von links nach rechts über den Weg und tragen weiße Babys über dem Kopf. „jubel“ = sie bleiben stehen und hüpfen. Ursprung = Boden, Mitte der Reihe. · Größe ≈ 1 m · Halten: mit einer Hand · Aliase: `ants`, `ant_parade`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 1, ≤ 60) | `14` | wie viele |
| `laenge` | Zahl (≥ 0.4, ≤ 14) | `3` | Länge der Reihe (m) |
| `tempo` | Zahl (≥ 0, ≤ 2) | `0.25` | Laufgeschwindigkeit (m/s) |
| `jubel` | true/false | `false` | stehen bleiben und hüpfen |
| `masse` | Zahl (≥ 0.3, ≤ 6) | `1` | Größe jeder Ameise |

### `amtshut`

Loser schwarzer Beamtenhut mit zwei langen Flügeln (zum Wegwerfen oder Aufsetzen; Ursprung = Unterkante). · Größe ≈ 0.8 m · Halten: mit einer Hand · Aliase: `official_hat`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `stein` | Farbe | `#7fe8c0` | Edelstein vorn |

### `anglerkram`

Kleinkram für die Anglerfisch-Stadt: fischlein (kleiner runder blauer Fisch 1 m, staunt mit Sternaugen, Mitte y 0.6, schwebt; oeffnen = schwimmt 2 m nach hinten), bakterien (Lampenglas 3 m hoch voller kleiner leuchtender Kerlchen mit Augen; streik = sie schlafen, dunkel, Schild DAY OFF), briefkasten (roter Briefkasten auf einem Bein 2.1 m, Briefe schauen heraus; herz = Herzchen steigen auf, ring = goldener Ring am Kasten), mann (winziger gelber Ehemann-Fisch 1.9 m lang mit einem Haus auf dem Rücken, Mitte y 0.9), sonne (die Straßenlaterne ganz nah als Sonne 2.6 m, hängt von oben, Mitte y 3.2; licht), tafel (Holzschild 2.2 m, schrift mit \| = neue Zeile), sonnenliege (Liegestuhl mit Sonnenschirm). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `anglerfish_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `fischlein` \\| `bakterien` \\| `briefkasten` \\| `mann` \\| `sonne` \\| `tafel` \\| `sonnenliege` | `fischlein` | was |
| `schrift` | Text | `HELLO` | Aufschrift |
| `herz` | true/false | `false` | Herzchen |
| `ring` | true/false | `false` | Ring |
| `streik` | true/false | `false` | schlafen |
| `licht` | true/false | `true` | an |

### `anime_basaltsaeule`

Sechseckige Basaltsäule mit hellgrün leuchtender Spitze (Säulenbeben) – mit „bewegen“ aus dem Boden schießen lassen. · Größe ≈ 2 m · Halten: mit einer Hand · Aliase: –

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 0.2, ≤ 12) | `2` | Höhe (m) |
| `radius` | Zahl (≥ 0.1, ≤ 3) | `0.5` | Radius (m) |
| `farbe` | Farbe | `#3b4049` | Basaltgrau |
| `leuchten` | Farbe | `#c8f56a` | Farbe der leuchtenden Spitze |
| `glut` | Zahl (≥ 0, ≤ 4) | `1.2` | Leuchtkraft der Spitze (0 = aus) |

### `anime_kiesel`

Kleiner, kantiger Kieselstein (z. B. schwebend, wenn ein Riese Kraft sammelt). · Größe ≈ 0.25 m · Halten: mit einer Hand · Aliase: –

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#b8b0a2` |  |
| `groesse_m` | Zahl (≥ 0.03, ≤ 1) | `0.16` | Durchmesser (m) |

### `apfel`

Glänzender Apfel mit Blatt. · Größe ≈ 0.12 m · Halten: mit einer Hand · Aliase: `apple`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#d9342b` |  |

### `astkram`

Kram für die Ast-Stadt: nest (Schulhaus, kleiner gelber Vogel baut ein Nest aufs Dach; offen = landet), feder (Feder fällt; offen 0–1 von y 4 bis y 1.55), baum (Baum aus 40 Vögeln, 10 hoch; offen = alle Augen gehen auf und werden bunt), party (derselbe Baum tanzt, bunte Lichter), unten (kleiner Vogel trägt ganz allein den Stapel, schwitzt, Pfütze), hund (Hund schaut unschuldig), schuh (Riesenschuh mit offenem Band), tafel (Schild; schrift, \| = neue Zeile). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `branch_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `nest` \\| `feder` \\| `baum` \\| `party` \\| `unten` \\| `hund` \\| `schuh` \\| `tafel` | `nest` | was |
| `miene` | `wach` \\| `schock` \\| `froh` \\| `muede` \\| `genervt` \\| `traurig` \\| `zu` | `wach` | Gesicht |
| `redet` | true/false | `false` | Schnabel bewegt sich |
| `schrift` | Text | `LAW NO. 1\|DO NOT MOVE` | Aufschrift, \| = neue Zeile |

### `aufzugtuer`

Zwei Aufzug-Schiebetüren im Rahmen (fahren mit „oeffnen“ auseinander). · Größe ≈ 2.2 m · Halten: mit beiden Händen · Aliase: `aufzugtueren`, `schiebetuer`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#b9c0c8` | Stahl |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand: 0 = zu, 1 = offen (animiert: Effekt „oeffnen“) |

### `augenklappe`

Ein riesiges Schlangenauge (2.8 m breit) auf einem Holzgestell, so wie es die Leute vorn an der Raupe bedienen (Mitte y 2.3, Fuß y 0): oeffnen = grüne Lider klappen auf. blick = Pupille links/rechts. seil = Zugseil hängt links herunter. sucht = Pupille wandert. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `snake_eye_gate`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `blick` | Zahl (≥ -1, ≤ 1) | `0` | Pupille |
| `sucht` | true/false | `false` | Pupille wandert |

### `augenpaar`

Zwei leuchtende Augen, die im Dunkeln aufgehen (Effekt „oeffnen“; schließen mit zu=true = blinzeln). Ursprung = Mitte zwischen den Augen, schauen nach +Z. · Größe ≈ 0.7 m · Halten: mit einer Hand · Aliase: `eyes_in_the_dark`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffb81f` | Augenfarbe |
| `abstand` | Zahl (≥ 0.1, ≤ 4) | `0.36` | Abstand der Augenmitten |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |
| `boese` | Zahl (≥ 0, ≤ 1) | `0.35` | Schräge der Lider |
| `schwanken` | Zahl (≥ 0, ≤ 1) | `0.3` | leichtes Schweben |

### `auspack_geschenk`

Geschenk, das sich Stück für Stück selbst auspackt: „offen“ (0–1) = Zustand am Szenenanfang, Effekt „oeffnen“ mit „weit“ packt live weiter aus (Papier klappt auf, zuletzt der Pappdeckel). · Größe ≈ 0.55 m · Halten: mit beiden Händen · Aliase: `zaubergeschenk`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#d8323c` | Geschenkpapier |
| `muster` | Farbe | `#f6c945` | eckige Sternchen auf dem Papier |
| `band` | Farbe | `#f2c14e` | Geschenkband und Schleife |
| `masse` | [x, y, z] | `[0.56,0.42,0.46]` | Breite, Höhe, Tiefe in Metern |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand: 0 = eingepackt, 0.85 = Papier ganz ab, 1 = auch der Deckel offen (animiert: Effekt „oeffnen“) |
| `anhaenger` | Text (≤ 14 Zeichen) | "" | Text auf dem Geschenkanhänger vorne (leer = kein Anhänger), z. B. „Für Pia“ |
| `inhalt` | true/false | `false` | in der Schachtel liegt ein Geduldsspiel |
| `schachtel` | Farbe | `#c9a06b` | Farbe der Pappschachtel unter dem Papier |

### `auto`

Kleines rundes Auto. · Größe ≈ 3.8 m · Halten: mit beiden Händen · Aliase: `car`, `pkw`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#d64545` |  |

### `axokram`

Kleinkram für die Axolotl-Stadt: bein (das alte Bein steht aufrecht als eigene Figur, 4.2 hoch, Ringelsocke unten, Opas Haus oben; winkt/hüpft; oeffnen = hüpft 3 m nach vorn), beinflug (Bein treibt im Wasser), zehen (neuer Fuß ganz nah, Zehen wackeln), haustor (Opas Haus groß 3.6 m, Tür geht nach außen auf), zahnbuerste (Bürste mit Schaum, quer, Kopf im Ursprung links, schrubbt), pfannkuchen (Turm mit 9 Stück auf Teller 1.5 m, oeffnen = Turm wird aufgegessen), suppe (grüne Suppe im Teller auf Tisch 1.1 m, dampft), karten (Fächer mit fünf Assen, Mitte y 0), sessel (großer grüner Ohrensessel 2.1 m), kalender (Abreißkalender 2.2 m, schrift; oeffnen = Blätter fliegen), herzen (steigen auf). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `axolotl_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `bein` \\| `beinflug` \\| `zehen` \\| `haustor` \\| `zahnbuerste` \\| `pfannkuchen` \\| `suppe` \\| `karten` \\| `sessel` \\| `kalender` | `bein` | was |
| `schrift` | Text | `DAY 40` | Aufschrift |
| `socke` | true/false | `true` | Socke |

### `backzutat`

Große Backzutat (1.2 m hoch): art mehl (Sack, stäubt), zimt (Zimtstangen mit Schleife), salz (Streuer, rieselt, kippt). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `ingredient`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `mehl` \\| `zimt` \\| `salz` | `mehl` | Zutat |

### `baerkram`

Kleinkram für die Eisbär-Stadt: haar (riesiges hohles Haar als aufgeschnittenes Hochhaus mit Algen-Leuten auf jeder Etage und Klavier; etwa 6 hoch), haarzu (geschlossenes Haar mit Tür und Schild; schrift; oeffnen = Tür geht auf), algen (drei Algen-Leute; zeigen = zeigen nach rechts), fisch (Pfanne mit Fisch, Dampf), kueche (Herd, Kühlschrank, Lampe; oeffnen = wird weggewischt), daumen (riesige Bärentatze mit Daumen wischt von rechts nach links; oeffnen), zunge (Riesenzunge leckt von oben herunter; oeffnen), tube (Riesen-Zahnpastatube), yacht (Boot mit Fahne), preis (Preisschild; schrift), palme. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `bear_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `haar` \\| `haarzu` \\| `algen` \\| `fisch` \\| `kueche` \\| `daumen` \\| `zunge` \\| `tube` \\| `yacht` \\| `preis` \\| `palme` | `haar` | was |
| `zeigen` | true/false | `false` | Algen zeigen nach rechts |
| `leer` | true/false | `false` | haar: nur eine durchsichtige Röhre, ohne Leute |
| `schrift` | Text | `OCCUPIED` | Aufschrift, \| = neue Zeile |

### `baertierkram`

Kram für die Bärtierchen-Stadt: haus (ein Haus, aus dem überall Leute schauen; offen = wackelt), schlange (lange Warteschlange vor der Badezimmertür), tafel (Schild; schrift, \| = neue Zeile), hand (Riesenhand kommt von oben; offen = nah), muffin (Muffin mit neun Rosinen, unsere mit Häusern; offen = acht Sockenbeine wachsen, er steht auf), neun (offen = alle neun Rosinen wachen auf), kekse (Teller mit Schoko-Keksen; offen = die Schokostücke machen Augen auf), milch (Milch gießt auf den Muffin; offen), traene (eine Träne landet in einem Eimer), wolke (dunkle Wolke mit Blitz). tisch = steht auf einem Tisch; schwebt = dreht sich schwebend. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `waterbear_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `haus` \\| `schlange` \\| `tafel` \\| `hand` \\| `muffin` \\| `neun` \\| `kekse` \\| `milch` \\| `traene` \\| `wolke` | `haus` | was |
| `tisch` | true/false | `false` | auf einem Tisch |
| `schwebt` | true/false | `false` | schwebt |
| `schrift` | Text | `BATHROOM LINE` | Aufschrift, \| = neue Zeile |

### `baeumchen`

Winzige Klötzchen-Zeder (Stufen aus Würfeln) mit braunem Wurzelballen, die von innen grün leuchtet – der letzte kleine Baum, den jemand beschützt (in einer Hand, auf dem Boden eingepflanzt). · Größe ≈ 0.5 m · Halten: mit einer Hand · Aliase: `setzling`, `mini_zeder`, `letzter_baum`, `sapling`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 0.1, ≤ 3) | `0.5` | Höhe mit Wurzelballen (m) |
| `farbe` | Farbe | `#2f8f3e` | Nadelgrün |
| `glut` | Farbe | `#8dff7a` | Farbe des Leuchtens |
| `leuchten` | Zahl (≥ 0, ≤ 4) | `1` | wie stark es von innen leuchtet (0 = gar nicht) |
| `erde` | true/false | `true` | Wurzelballen (false = steckt im Boden) |

### `balghuss`

Huss: lebender Blasebalg (1.5 m breit, 2.3 m hoch, Blick +Z) aus türkisem Leder und Holzplatten, Messingdüse als Nase, riesige Augen, lange dünne Rennbeine mit gelben Schuhen. laeuft = rennt auf der Stelle; oeffnen = bläht sich auf (Einatmen), Schließen = Ausatmen. blick hinten = schaut ängstlich zurück. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `huss_bellows`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `laeuft` | true/false | `true` | rennt |
| `tempo` | Zahl (≥ 0.3, ≤ 2) | `1` | Renntempo |
| `miene` | `irre` \\| `angst` \\| `mut` \\| `froh` | `irre` | Gesicht |
| `blick` | `vorn` \\| `hinten` | `vorn` | Blickrichtung |

### `ballon`

Luftballon an einer Schnur, schwingt leicht. · Größe ≈ 1.3 m · Halten: mit einer Hand · Aliase: `luftballon`, `balloon`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e0403a` |  |
| `schnur` | Zahl (≥ 0.2, ≤ 3) | `1` | Schnurlänge in m |

### `baronschwarm`

Hundert kleine Baron-Blasen mit Zylinder und Augen, füllen einen Raum weite × 6 × 6 m und wippen. oeffnen 0→1 = platzen nacheinander weg. auf = wie weit sie schon ausgeschwärmt sind. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `hundred_barons`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `menge` | ganze Zahl (≥ 5, ≤ 120) | `100` | Anzahl |
| `weite` | Zahl (≥ 2, ≤ 16) | `9` | Breite |

### `baum_mit_ast`

Großer, eckiger Parkbaum mit einem schweren Ast, der zur Seite (+X) ragt – knackt, bricht ab, hängt still in der Luft und kracht ins Gras (Effekt „ast_faellt“); die Krone wiegt sich im Wind. · Größe ≈ 7.5 m · Halten: mit beiden Händen · Aliase: `astbaum`, `grosser_baum`, `parkbaum_ast`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ast_hoehe` | Zahl (≥ 2, ≤ 6) | `3.4` | Höhe des Ast-Ansatzes am Stamm (m) |
| `ast_laenge` | Zahl (≥ 1.5, ≤ 6) | `3.6` | Länge des schweren Asts (m) |
| `stamm` | Farbe | `#8a5634` | Rinde |
| `laub` | Farbe | `#4caf45` | Laub (es gibt hellere und dunklere Klötze dazu) |
| `wind` | Zahl (≥ 0, ≤ 2) | `0.5` | wie stark sich Krone und Ast im Wind wiegen (0 = still) |
| `stopp` | Zahl (≥ 0, ≤ 600) | `0` | Filmsekunde, in der auch der Wind stillsteht (Zeit angehalten; 0 = nie) |
| `weiter` | Zahl (≥ 0, ≤ 600) | `0` | Filmsekunde, ab der er wieder weht (0 = bleibt still) |

### `bauplankiste`

Alte Holzkiste (1.3 m breit, Fuß y 0) mit Aufkleber text; oeffnen = Deckel klappt auf und ein großer blauer Bauplan mit Flügel-Zeichnung schwebt heraus (bis y 2.6). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `blueprint_box`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `text` | Text | `OPEN LATER` | Aufkleber |

### `berghammer`

Großer Kriegshammer: Holzstiel mit Lederband, Kopf aus einem Felsblock mit Bronzebändern. „groesse“ macht ihn riesig (das Kind schleppt ihn). · Größe ≈ 1.6 m · Halten: mit einer Hand · Aliase: `mountain_hammer`, `giant_hammer`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `stein` | Farbe | `#6f7688` | Farbe des Steins |
| `glut` | Zahl (≥ 0, ≤ 2) | `0` | Leuchten der Bronze |

### `besen`

Besen (1.45 m) mit rotem Kopf, Borsten oben. In der hängenden Hand steht er senkrecht neben dem Kopf (Gesicht frei), zeigt der Arm nach vorn, neigt er sich mit nach vorn (Geste „schrubben“). · Größe ≈ 1.5 m · Halten: mit einer Hand · Aliase: `broom`, `schrubber`, `hexenbesen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f0cf73` | Borsten |
| `kopf` | Farbe | `#d9402f` | Besenkopf |
| `stiel` | Farbe | `#b9834f` | Stiel |
| `neigen` | Zahl (≥ 0, ≤ 1) | `0.45` | wie stark er dem Arm folgt (0 = bleibt senkrecht) |

### `bett`

Kinderbett mit Kissen und Decke (Liegehöhe ≈ 0.52 m, Kopfende hinten). · Größe ≈ 2.1 m · Halten: mit beiden Händen · Aliase: `bed`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#7ec8f2` | Bettdecke |
| `rahmen` | Farbe | `#c08a5a` | Holzrahmen |

### `biberdamm`

Biberdamm aus vielen Stämmen (breite m, hoehe m), quer zur Kamera. oeffnen = er wächst Stamm für Stamm von unten (0 nichts … 1 fertig). haeuser = kleine Häuser schief dazwischen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `beaver_dam`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `breite` | Zahl (≥ 2, ≤ 16) | `9` | Breite |
| `hoehe` | Zahl (≥ 0.5, ≤ 14) | `4` | Höhe |
| `haeuser` | true/false | `false` | Häuser eingebaut |

### `biberkram`

Kleinkram für die Biber-Stadt (Ursprung unten): lautsprecher (1.3 m, wackelt im Takt, Schallwellen bei oeffnen > 0; schrift = Schild unten, \| = neue Zeile), klo (1.5 m mit Spülkasten, rotem Hebel), hahn (Waschbecken 1.3 m, ein Tropfen fällt pro Sekunde), haufen (Holzhaufen 2.2 m, zwei wackelnde Füße und Duschkopf schauen heraus), pfuetze (2 m), stock (steht, 1.6 m), haus (kopfüber stehendes Haus 2.6 m), noten (Wasserwellen-Geräusch: blaue Tropfen und Wellen schweben). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `beaver_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `lautsprecher` \\| `klo` \\| `hahn` \\| `haufen` \\| `pfuetze` \\| `stock` \\| `haus` \\| `noten` | `lautsprecher` | was |
| `schrift` | Text | `RIVER SOUNDS\|10 HOURS` | Schild am Lautsprecher |

### `bisssonne`

Große Block-Sonne (Ø 5 m) aus leuchtenden Würfeln; „oeffnen“ 0 = ganz, 1 = rechts oben fehlt ein großer Biss mit Zahnspuren, das Licht wird schwächer. Ursprung = Mitte. · Größe ≈ 5 m · Halten: mit einer Hand · Aliase: `bitten_sun`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | abgebissen |
| `helligkeit` | Zahl (≥ 0, ≤ 4) | `1` | Licht |

### `blattriese`

Wandelndes Riesenblatt: ein aufrechtes sattgrünes Blatt (6 m hoch, 4.4 m breit, Füße y 0) mit Adern, großem Kopf unten in der Mitte (y 1.7, schaut zur Kamera +Z), sechs Blatt-Beinen und Häuschen auf den Adern. schwingt 0..1 = ganzes Blatt schaukelt links und rechts. biss 0..3 = angebissene Stellen am rechten Rand. oeffnen = Schaukeln hört auf (still). miene froh\|schock\|kaut. ton gruen\|hell\|gelb = Blattfarbe. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_leaf_insect`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `schwingt` | Zahl (≥ 0, ≤ 1) | `0.4` | schaukelt |
| `biss` | ganze Zahl (≥ 0, ≤ 3) | `0` | Bissstellen |
| `miene` | `froh` \\| `schock` \\| `kaut` | `froh` | Gesicht |
| `ton` | `gruen` \\| `hell` \\| `gelb` | `gruen` | Blattfarbe |
| `haeuser` | true/false | `true` | Häuschen |
| `takt` | Zahl (≥ 0, ≤ 6.3) | `0` | Versatz im Schaukeln |

### `blattschule`

Schulhaus aus einem großen grünen Blatt gebaut (3.6 m breit, 3.4 m hoch, Fuß y 0, Schild SCHOOL). oeffnen = es wird in runden Bissen von rechts nach links aufgegessen, bis nur noch die Tür steht. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `leaf_school`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `text` | Text | `SCHOOL` | Schild |

### `blinzelkrone`

Die goldene Krone der Lautesten (0.9 m breit) – vorn (+Z) hat sie ein verstecktes Auge. oeffnen = das Lid geht auf, die Pupille schaut herum und blinzelt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `blinking_crown`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `iris` | Farbe | `#ff2a4a` | Iris |

### `bluetenkranz`

Kranz aus rosa und weißen Blüten (0.5 m) zum Werfen oder Umhängen. · Größe ≈ 0.5 m · Halten: mit einer Hand · Aliase: `garland`, `flower_wreath`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ff8fbf` | Blüten |

### `blumenbeet`

Garten aus vielen eckigen Blumen, der mit dem Effekt „oeffnen“ in einer Welle von der Mitte nach außen aus dem Boden ploppt (0 = nichts … 1 = alles blüht). · Größe ≈ 1 m · Halten: mit einer Hand · Aliase: `garten_waechst`, `blumengarten`, `flower_garden`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `breite` | Zahl (≥ 0.5, ≤ 30) | `6` | Breite (m) |
| `tiefe` | Zahl (≥ 0.5, ≤ 30) | `3` | Tiefe (m) |
| `anzahl` | ganze Zahl (≥ 3, ≤ 600) | `130` | Anzahl Blumen |
| `hoehe` | Zahl (≥ 0.1, ≤ 3) | `0.5` | Höhe der Blumen (m) |
| `farben` | Liste |  | Blütenfarben (Standard bunt) |
| `form` | `rund` \\| `stern` | `rund` | Blüten: rund oder stern (Sternblumen) |
| `leuchten` | Zahl (≥ 0, ≤ 3) | `0` | Blüten glühen in ihrer Farbe (Sternblumen bei Nacht 0.5, kräftige Farben) |
| `freihalten` | Liste |  | Kreise ohne Blumen [[x, z, radius], …] relativ zur Beetmitte (z. B. wo Figuren stehen) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Anfangszustand (0 = nichts zu sehen, 1 = alles blüht) |

### `bodenschatten`

Flacher Schatten auf dem Boden mit leuchtendem Rand: Füße im Ursprung, streckt sich nach −Z (richtung 180 = zur Kamera). art nia\|pip\|koenig\|riese\|glocke. oeffnen = Länge geht von „lang“ nach „lang2“ (Meter; kleiner = kniet). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `ground_shadow`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `nia` \\| `pip` \\| `koenig` \\| `riese` \\| `glocke` | `nia` | Umriss |
| `lang` | Zahl (≥ 0.2, ≤ 40) | `2.2` | Länge am Anfang |
| `lang2` | Zahl (≥ 0.2, ≤ 40) | `2.2` | Länge am Ende |
| `breite` | Zahl (≥ 0.3, ≤ 16) | `1.2` | Breite |
| `rand` | Farbe | `#ff3a5a` | Rand |

### `bonbonglas`

Glas voller bunter Bonbons mit Deckel. · Größe ≈ 0.35 m · Halten: mit beiden Händen · Aliase: `suessigkeitenglas`, `candy_jar`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `deckel` | Farbe | `#e0403a` |  |
| `radius` | Zahl (≥ 0.06, ≤ 0.5) | `0.12` |  |
| `hoehe` | Zahl (≥ 0.1, ≤ 1) | `0.3` |  |

### `brettermenge`

Haut-Viertel: Reihen von Leuten auf ansteigenden Stufen, jeder hält ein farbiges Brett (Blick +Z, vorderste Reihe bei z 0, jede Reihe 1.15 m weiter hinten und höher). oeffnen = Bretter klappen als Welle von muster auf nach um. welle links/rechts/mitte/vorn/alle; gesicht; panik = zappeln. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `board_crowd`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `reihen` | ganze Zahl (≥ 1, ≤ 30) | `12` | Reihen |
| `spalten` | ganze Zahl (≥ 1, ≤ 40) | `15` | Leute pro Reihe |
| `steigung` | Zahl (≥ -0.2, ≤ 1.4) | `0.92` | Höhe je Reihe (m) |
| `muster` | `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `natur` | Farbe vorher |
| `nach` | `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `natur` | Farbe nachher |
| `muster_r` | `gleich` \\| `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `gleich` | rechte Hälfte: Farbe vorher |
| `nach_r` | `gleich` \\| `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `gleich` | rechte Hälfte: Farbe nachher |
| `welle` | `links` \\| `rechts` \\| `mitte` \\| `vorn` \\| `alle` | `links` | Lauf der Welle |
| `gesicht` | `froh` \\| `ernst` \\| `schreck` \\| `schlaf` \\| `gemischt` | `gemischt` | Gesichter |
| `panik` | true/false | `false` | zappelt |
| `dehnt` | Zahl (≥ 1, ≤ 10) | `1` | oeffnen zieht die Leute seitlich so viel Mal weiter auseinander (statt Farbe) |
| `hoch` | Zahl (≥ 0, ≤ 1) | `0.04` | wie hoch die Bretter gehalten werden: 0 vor dem Bauch, 1 über dem Kopf |
| `luecke` | ganze Zahl (≥ 0, ≤ 200) | `0` | so viele Plätze (vorn Mitte) bleiben leer |
| `mittex` | Zahl (≥ -20, ≤ 20) | `0` | Mitte des Bildmusters (Spalte) |
| `mittey` | Zahl (≥ -20, ≤ 30) | `6` | Mitte des Bildmusters (Reihe) |
| `stufe` | Farbe | `#c9583a` | Farbe der Stufen |
| `biegung` | Zahl (≥ 0, ≤ 0.1) | `0.012` | Reihen biegen sich nach hinten weg |

### `bruchschiff`

Holzsegelschiff (7 m lang) mit zwei weißen Segeln, schaukelt auf den Wellen, Bug nach +X. Effekt „oeffnen“ 0→1 = es bricht in der Mitte durch, die Hälften kippen, die Segel reißen ab. · Größe ≈ 7 m · Halten: mit einer Hand · Aliase: `breaking_ship`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `segel` | Farbe | `#fff6e0` | Segel |
| `holz` | Farbe | `#8a5530` | Rumpf |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | zerbrochen |

### `bruchschwert`

Großes Klötzchen-Schwert (1.3 m); Effekt „oeffnen“: die Klinge bricht ab und die Spitze fällt herunter. · Größe ≈ 1.3 m · Halten: mit einer Hand · Aliase: `breaking_sword`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#cfd8e6` | Klinge |
| `griff` | Farbe | `#7a4a2a` | Griff |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand (1 = zerbrochen) |

### `buch`

Buch, zu oder aufgeschlagen. · Größe ≈ 0.25 m · Halten: mit beiden Händen · Aliase: `book`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#2f6fdb` | Einband |
| `offen` | true/false | `false` | aufgeschlagen |

### `bus`

Gelber Stadtbus mit leuchtender Zielanzeige (Text) und Türen rechts. · Größe ≈ 9.5 m · Halten: mit beiden Händen · Aliase: `schulbus`, `linienbus`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f7c600` |  |
| `ziel` | Text (≤ 24 Zeichen) | `Linie 3  Schule` | Zielanzeige vorn |

### `chefkalender`

Großer Kalender auf einem Ständer (2.6 m hoch, Fuß y 0): roter Kopf mit kopf-Text, große Schrift text, zweite kleine Zeile zeile. oeffnen = oberstes Blatt klappt hoch und zeigt text2. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `boss_calendar`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `kopf` | Text | `DECEMBER` | Monat |
| `text` | Text | `1` | groß |
| `zeile` | Text | `WHITE SHIRTS!` | klein |
| `text2` | Text | "" | Blatt darunter (groß) |

### `chilikerne`

Rote Chilis und viele helle Kerne: oeffnen 0→1 = sie fliegen von vorn (0,1.3,3) in hohem Bogen und landen verstreut um den Ursprung (Radius 1.3 m) auf dem Boden. menge = wie viele liegen bleiben (gezählt). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `chili_seeds`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `christbaum`

Eckiger Weihnachtsbaum in vier quadratischen Etagen mit Würfel-Kugeln, funkelnder Lichterkette, goldener Girlande und eckigem Stern. · Größe ≈ 2.3 m · Halten: mit beiden Händen · Aliase: `eckbaum`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 1, ≤ 4) | `2.3` | Höhe bis zur Sternspitze (m) |
| `farbe` | Farbe | `#2e8b3e` | Nadeln |
| `topf` | Farbe | `#c0392b` | Kübel |
| `lichter` | true/false | `true` | bunte Lichterkette |
| `girlande` | true/false | `true` | goldene Girlande |

### `dachlos_haus`

Kleines Holzhaus (4 m breit) mit leuchtenden Fenstern, blickt nach +Z. Effekt „oeffnen“ 0→1 = das rote Dach hebt ab, dreht sich und fliegt nach rechts oben davon. · Größe ≈ 5 m · Halten: mit einer Hand · Aliase: `flying_roof_house`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f2e2c0` | Wand |
| `dach` | Farbe | `#c8402e` | Dach |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Dach weg |

### `dampfkram`

Kram für die Bombardierkäfer-Stadt: ballon (roter Ballon; offen = schwebt von unten herauf), nudeln (Topf Spaghetti im heißen Dampfstrahl, brodelt), sofa (grünes Sofa mit Stehlampe; Sitzhöhe 0.95), platzt (Ballon platzt; offen = Fetzen fliegen), handy (Riesenhandy mit Kröte und Schrift; offen = Herzen steigen), flaschen (zehn Schärfe-Flaschen, die letzte ist unser Käfer), schlange (viele Kröten hintereinander), teller (unser Käfer auf einem Teller mit Nummer 10), salz (Salzstreuer kippt über unseren Käfer; offen = kippt), tafel (Schild; schrift, \| = neue Zeile). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `bombardier_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `ballon` \\| `platzt` \\| `nudeln` \\| `sofa` \\| `handy` \\| `flaschen` \\| `schlange` \\| `teller` \\| `salz` \\| `tafel` | `ballon` | was |
| `schrift` | Text | `HOT SAUCE\|CHALLENGE` | Aufschrift, \| = neue Zeile |

### `dave`

Dave: ein ganz normales echtes Blatt (3 m hoch, Stiel y 0 steckt in einem Zweigstück), KEIN Gesicht, keine Beine. schaerpe = Bürgermeister-Schärpe mit Orden. hut = kleiner Zylinder. knospen 0..9 = hellgrüne Babyblätter um ihn herum, oeffnen = sie wachsen auf. sprechblase aus = nichts. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `real_leaf`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `schaerpe` | true/false | `true` | Schärpe mit Text MAYOR |
| `hut` | true/false | `true` | Zylinder |
| `knospen` | ganze Zahl (≥ 0, ≤ 9) | `0` | Babyblätter |

### `dezemberriese`

Der gesichtslose Dezember (13 m hoch, Fuß y 0, Blick +Z): riesiger Kapuzenmantel aus dunkelblauen Klötzen mit Eiszapfen, leere Kapuze voller kleiner Sterne, zwei große Hände. karte: true = hält vorsichtig eine winzige Einladung vor der Brust. warm: true = Mantel heller, zwei sanfte Lichter als Augen. oeffnen = beugt sich tief herunter (Kopf vorn bei etwa (0,4,5)). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `december_giant`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `karte` | true/false | `false` | hält die Einladung |
| `warm` | true/false | `false` | freundlich |

### `ding_umzug`

Umzug der aufgewachten Dinge: Reihen alter Sachen hüpfen im Gleichschritt nach vorn (+Z), Augen glühen orange. oeffnen = sie werden friedlich (warme Augen, frohe Brauen, tanzen). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `thing_parade`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 böse, 1 friedlich |
| `reihen` | ganze Zahl (≥ 1, ≤ 9) | `5` | Reihen |
| `spalten` | ganze Zahl (≥ 1, ≤ 9) | `6` | je Reihe |
| `tempo` | Zahl (≥ 0, ≤ 5) | `1` | Marschtempo (m/s) |
| `abstand` | Zahl (≥ 0.8, ≤ 3) | `1.15` | Abstand (m) |

### `donnerhammer`

Thors Hammer nach der alten Sage: grober doppelter Steinkopf, viel zu kurzer Stiel mit Lederband, leuchtende Blitz-Runen (eigener Entwurf). oeffnen = Runen glühen und Funken springen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `thunder_hammer`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `glut` | Farbe | `#7fdcff` | Runen |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | wie stark die Runen glühen |

### `donut`

Donut mit Zuckerguss. · Größe ≈ 0.15 m · Halten: mit einer Hand · Aliase: `krapfen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f6a5c0` | Guss |

### `dornenwand`

Riesige Wand aus Dornenranken mit wütenden Rosen, Blick +Z, Mitte = Ursprung. „wirkung“ steuert „oeffnen“ 0→1: wachsen (schießt aus dem Boden), gasse (teilt sich in der Mitte), staub (zerfällt und verschwindet), schlaf (Rosen schließen die Augen, Ranken senken sich). · Größe ≈ 5 m · Halten: mit einer Hand · Aliase: `thorn_wall`, `rose_wall`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `breite` | Zahl (≥ 1, ≤ 40) | `9` | Breite (m) |
| `hoehe` | Zahl (≥ 1, ≤ 20) | `5` | Höhe (m) |
| `wirkung` | `wachsen` \\| `gasse` \\| `staub` \\| `schlaf` | `wachsen` | was „oeffnen“ macht |
| `spalt` | Zahl (≥ 0.5, ≤ 6) | `1.6` | halbe Gassenbreite (m) |
| `farbe` | Farbe | `#c81f3f` | Rosen |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `dorngeier`

Riesiger lila Geier mit weißem Federkragen, Lätzchen und Gabel (etwa 4.5 breit, 6 hoch). tut: hungrig (Gabel, Schnabel auf) \| staunt (offen = Gabel fällt) \| redet \| fliegt \| salat (hält eine Schüssel Salat). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `thorny_vulture`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `hungrig` \\| `staunt` \\| `redet` \\| `fliegt` \\| `salat` | `hungrig` | was er tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Gesicht |

### `dornkram`

Kram für die Dornteufel-Stadt: amt (falscher Kopf am Rednerpult; offen ab 0.5 = ein Auge geht auf; lebt = redet; orden = Medaille), plakat (Wahlplakat mit Bild, schrift mit \|), treppe (Bach fließt die Treppe hoch, Fisch springt), suppe (Teller am Boden, Suppe fließt nach oben), sandkopf (echter Kopf steckt im Sand; offen = kommt raus), lenkrad (Armaturenbrett mit großem Lenkrad), tafel (Schild, schrift mit \|). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `thorny_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `amt` \\| `plakat` \\| `treppe` \\| `suppe` \\| `sandkopf` \\| `lenkrad` \\| `tafel` | `amt` | was |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Gesicht |
| `lebt` | true/false | `false` | falscher Kopf lebt |
| `orden` | true/false | `false` | Medaille am Pult |
| `schrift` | Text | `VOTE\|BUMP` | Text, Zeilen mit \| |

### `drachentor`

Das lebendige Drachentor (9 m breit, 9 m hoch, Blick +Z): rote Säulen, zwei türkise Dächer, zwei große Türflügel mit Goldknöpfen, auf dem Balken zwei goldene Augen. art auge: oeffnen schlägt die Augen auf; art tor: Augen offen, oeffnen öffnet die Türen und goldenes Licht strahlt heraus. redet = die Türflügel klappern wie ein Mund. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `dragon_gate`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `auge` \\| `tor` | `tor` | was „oeffnen“ bewegt |
| `wach` | true/false | `true` | Augen offen |
| `redet` | true/false | `false` | Türen klappern beim Reden |
| `stimmung` | `streng` \\| `staunen` \\| `sanft` | `streng` | Augenausdruck |
| `blick` | Zahl (≥ -1, ≤ 1) | `-0.4` | Pupillen: -1 unten, 1 oben |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `drei_taeler`

Breiter Bergrücken (26 × 11 m) mit Schnee. oeffnen = drei Hammerschläge: nacheinander brechen drei eckige Täler hinein, das letzte am tiefsten. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `three_valleys`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `fels` | Farbe | `#7d86a0` | Fels |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 heil, 1 alle drei Täler |

### `dreikopfhund`

Riesiger dunkler Block-Hund mit drei Köpfen (3.2 m hoch), glühende Augen, Bronze-Halsbänder. „oeffnen“ 0 = böse (knurrt, Augen rot, Schwanz steif), 1 = fröhlich (Zungen raus, Schwanz wedelt, Augen gelb, hüpft). „tempo“ > 0 = läuft auf der Stelle (mit „bewegen“ kombinieren). „hammer“ = trägt einen Hammer im mittleren Maul. Ursprung = Boden, blickt nach +Z. · Größe ≈ 3.2 m · Halten: mit einer Hand · Aliase: `three_headed_dog`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | fröhlich |
| `tempo` | Zahl (≥ 0, ≤ 4) | `0` | Laufbewegung |
| `hammer` | true/false | `false` | Hammer im Maul |
| `farbe` | Farbe | `#443d5a` | Fell |

### `dreispiegel`

Goldener Handspiegel aus drei Feldern: links ein blaues trauriges, in der Mitte ein rotes wütendes, rechts ein violettes ängstliches Gesicht. „zeigt“ = welche Felder leuchten (0 = keins, 1 = wütend, 2 = + traurig, 3 = alle), „licht“ = Leuchten. Ursprung = Unterkante des Griffs; Vorderseite +Z. · Größe ≈ 1.4 m · Halten: mit einer Hand · Aliase: `truth_mirror`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `zeigt` | ganze Zahl (≥ 0, ≤ 3) | `3` | 0–3 Felder leuchten |
| `licht` | Zahl (≥ 0, ≤ 2) | `0.5` | Leuchten |

### `echsenkram`

Kram für die Echsen-Stadt: kaffee (Tasse schwebt in der Luft auf Höhe 3.4, Kaffee fliegt; offen = fällt auf Höhe 2.0), suppe (Teller hüpft, Suppe fliegt; ruhig = Suppe steht still), katze (Katze im Sitz mit Gurt), palme (steht; faehrt = zieht vorbei), fuesse (zwei riesige Füße stehen im flachen Wasser, Messlatte), becken (aufblasbares Kinderbecken von oben, winzige Echse rennt im Kreis; offen 0 = rennt, 1 = steht), brille (große Brille, darin das Walross), tafel (Schild, schrift). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `lizard_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `kaffee` \\| `suppe` \\| `katze` \\| `palme` \\| `fuesse` \\| `becken` \\| `brille` \\| `tafel` | `kaffee` | was |
| `faehrt` | true/false | `false` | Palme zieht vorbei |
| `ruhig` | true/false | `false` | nichts hüpft |
| `schrift` | Text | `NO\|RUNNING` | Aufschrift, \| = neue Zeile |

### `einkaufswagen`

Einkaufswagen aus Draht mit rotem Griff. · Größe ≈ 1.05 m · Halten: mit beiden Händen · Aliase: `shopping_cart`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#c8ccd4` | Draht |
| `griff` | Farbe | `#e0403a` | Griff |

### `einladung`

Große Einladungskarte (2.4 × 2.9 m, Mitte y 1.6, Blick +Z): PARTY! 12 friends, Krone, Kuchen. oeffnen = klappt mit Schwung auf. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `invitation`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `text` | Text | `12 FRIENDS` | zweite Zeile |

### `einsiedler`

Riesiger Einsiedlerkrebs, Blick zur Kamera (+Z), Füße y 0, Augen y 2.0, mit Haus 4.4 m hoch, 4 m breit. schale = schnecke\|dose\|tasse\|latsche\|ohne (ohne: man sieht den weichen rosa Kringel-Bauch mit gepunkteter Unterhose). farbe = Farbe des Schneckenhauses. haeuser = kleine Stadt oben drauf. klemmt = zappelt, das Haus ist zu eng und quietscht. leer = nur die Behausung liegt am Boden (Krebs versteckt oder weg). oeffnen = springt im Bogen nach rechts aus dem Haus (Haus bleibt stehen). miene froh\|schock\|traurig. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_hermit_crab`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `schale` | `schnecke` \\| `dose` \\| `tasse` \\| `latsche` \\| `ohne` | `schnecke` | Behausung |
| `farbe` | `rosa` \\| `blau` \\| `gelb` \\| `lila` \\| `gruen` \\| `gold` | `rosa` | Farbe |
| `haut` | `orange` \\| `rot` \\| `blau` \\| `lila` | `orange` | Krebsfarbe |
| `haeuser` | true/false | `true` | Stadt auf dem Haus |
| `klemmt` | true/false | `false` | klemmt fest |
| `leer` | true/false | `false` | nur das Haus, kein Krebs (leer oder versteckt) |
| `geht` | true/false | `false` | Beine laufen |
| `miene` | `froh` \\| `schock` \\| `traurig` | `froh` | Gesicht |
| `blick` | Zahl (≥ -1, ≤ 1) | `0` | schaut links/rechts |

### `eis`

Eistüte mit ein bis drei bunten Kugeln. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `eistuete`, `ice_cream`, `eiscreme`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `kugeln` | ganze Zahl (≥ 1, ≤ 3) | `2` |  |
| `farben` | Liste von Farben | `["#f6a5c0","#fff3c4","#8b5a3c"]` | Farben der Kugeln (von unten) |
| `waffel` | true/false | `true` |  |

### `eisenriegel`

Schwerer Eisenriegel für die Hüttentür (Ursprung = Mitte des Riegels, Blick +Z; passt bei (−1.4,1.25,−2.2)); eine Block-Hand schiebt ihn. oeffnen 0→1 = Riegel schiebt zu (nach links ins Schloss). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `iron_bolt`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `hand` | true/false | `true` | Hand schiebt |
| `haut` | Farbe | `#c98e64` | Hautfarbe |

### `eiswagen`

Rosa Eiswagen mit Riesen-Eistüte auf dem Dach, Markise und Verkaufsfenster auf der rechten Seite. · Größe ≈ 5 m · Halten: mit beiden Händen · Aliase: `ice_cream_van`, `eisauto`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f6a5c0` | Aufbau |
| `farbe2` | Farbe | `#fff6e0` | Unterteil |
| `text` | Text (≤ 16 Zeichen) | `EIS` | Schild über dem Fenster |

### `ente`

Gelbe Deko-Ente – schwimmt, watschelt oder fährt mit Schlittschuhen im Kreis (Parameter „kreisen“); eine Ente, die selbst spielt, ist der Körper „ente“. · Größe ≈ 0.5 m · Halten: mit beiden Händen · Aliase: `duck`, `quietscheente`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f7d23e` |  |
| `schlittschuhe` | true/false | `false` | mit roten Schlittschuhen (für den gefrorenen Teich) |
| `schuhfarbe` | Farbe | `#e0403a` | Schlittschuhe |
| `kreisen` | Zahl (≥ 0, ≤ 20) | `0` | Radius in m: dreht Runden um ihre Position (0 = bleibt am Platz) |
| `tempo` | Zahl (≥ 0.1, ≤ 6) | `1.2` | m/s beim Kreisen |
| `phase` | Grad | `0` | Startpunkt auf dem Kreis (Grad) – für mehrere Enten verschieden wählen |
| `linksherum` | true/false | `true` |  |

### `eulenkram`

Kleinkram für die Eulen-Stadt: suppe (Teller Suppe auf Tisch 1 m; oeffnen = schwappt und fliegt weg), schule (Schulhaus 2.4 m mit Uhr und Schrift SCHOOL), bus (gelber Schulbus quer 3 m, wackelt; oeffnen = kippt), wirbel (Säule aus 14 Halswirbeln 3 m; oeffnen = verdreht sich, jeder knackt), schild (Holzschild mit Schrift auf Stange, Schild Mitte y 2.6, 2.4 breit), maeuse (vier Reihen kleiner Mäuse mit Socken, 4 breit), sessel (blauer Ohrensessel 2.1 m), socke (riesige Ringelsocke 2 m), pfeil (großer Drehpfeil im Kreis, dreht). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `owl_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `suppe` \\| `schule` \\| `bus` \\| `wirbel` \\| `schild` \\| `maeuse` \\| `sessel` \\| `socke` \\| `pfeil` | `suppe` | was |
| `schrift` | Text | `DO NOT TURN AROUND` | Aufschrift |

### `fahrrad`

Fahrrad mit Korb. · Größe ≈ 1.6 m · Halten: mit beiden Händen · Aliase: `rad`, `bike`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#2ec4b6` | Rahmen |

### `falschbart`

Abgenommener falscher Bart mit Gummiband (in der Hand oder am Boden). · Größe ≈ 0.45 m · Halten: mit einer Hand · Aliase: `fake_beard`

_keine Parameter_

### `falter`

Flauschige rosa-gelbe Falter-Mama (etwa 3 hoch, schwebt) mit fedrigen Fühlern und blauen Hausschuhen; kinderwagen = schiebt Kinderwagen mit Falter-Baby; pulli = futtert einen Pullover (oeffnen = Bissen); miene traurig\|froh\|wach\|muede\|schock\|zu; klickt = Schallringe. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `moth_mom`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | Zahl (≥ -180, ≤ 180) | `0` | Drehung |
| `kinderwagen` | true/false | `false` | mit Kinderwagen |
| `pulli` | true/false | `false` | frisst einen Pullover |
| `klickt` | true/false | `false` | Schallringe |
| `miene` | `traurig` \\| `froh` \\| `wach` \\| `muede` \\| `schock` \\| `zu` | `traurig` | Gesicht |

### `farbbrett`

Farbbrett einer Hauptfigur (0.92 × 0.64 m, Mitte y 0, Blick +Z). oeffnen = klappt von muster auf nach um. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `color_board`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `muster` | `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `natur` | Farbe vorher |
| `nach` | `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `natur` | Farbe nachher |

### `faultierkram`

Kleinkram für die Faultier-Stadt (Ursprung unten): suppe (Schüssel 0.9 m, die Suppe schwebt als Kugeln nach oben weg), pullover (Strickpulli 1.2 m an zwei Nadeln; oeffnen = wächst von 0 auf fertig), stadtbuch (offenes altes Buch 2.2 m breit, Text links und rechts), klorolle (weiße Rolle 0.9 m, Blatt flattert), busch (runder Busch 3 m, oeffnen = zwei leuchtende Augen gehen auf), nadel_uhr (Wanduhr, Zeiger rasen). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `sloth_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `suppe` \\| `pullover` \\| `stadtbuch` \\| `klorolle` \\| `busch` \\| `uhr` | `suppe` | was |
| `links` | Text | `WEEK 1` | Text links |
| `rechts` | Text | `SAME` | Text rechts |

### `felsgang`

Langer Gang aus dunklen Felsblöcken (4.4 m breit, 5 m hoch) entlang der Z-Achse, mit bläulichen Kristallen; „ausgang“ = helles Sonnenloch am hinteren Ende (−Z). Kamera und Figuren stehen im Gang (Boden y=0). Ursprung = Mitte des Bodens. · Größe ≈ 26 m · Halten: mit einer Hand · Aliase: `rock_tunnel`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `laenge` | Zahl (≥ 8, ≤ 60) | `26` | Länge |
| `ausgang` | true/false | `false` | Licht am hinteren Ende (−Z) |
| `kristall` | Farbe | `#4fd0e0` | Farbe der Kristalle |
| `glut` | Zahl (≥ 0, ≤ 3) | `1` | Leuchten der Kristalle |

### `felskette`

Dicke Kette aus eckigen Gliedern vom Ursprung (Ringöse) bis „zu“ (Versatz in m), hängt durch; am Ende eine Schelle fürs Handgelenk. „offen“ 1 = Schelle steht offen und die Kette hängt schlaff nach unten, 0 = straff und zu; Effekt „oeffnen“ bewegt es. „lang“ 0–1 (Grundstand) lässt sie nicht wachsen – dafür „wachsend“: dann schießt sie mit „oeffnen“ von 0 auf volle Länge. · Größe ≈ 1 m · Halten: mit einer Hand · Aliase: `chain`, `rock_chain`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `zu` | [x, y, z] | `[1,-1,0.3]` | Ende relativ zum Ursprung |
| `farbe` | Farbe | `#9aa2b4` | Farbe |
| `glut` | Zahl (≥ 0, ≤ 3) | `0` | Leuchten |
| `leucht` | Farbe | `#ffb62e` | Leuchtfarbe |
| `dicke` | Zahl (≥ 0.2, ≤ 6) | `1` | Dicke |
| `durchhang` | Zahl (≥ 0, ≤ 4) | `0.15` | Durchhang (m) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 1 = Schelle offen, Kette schlaff |
| `wachsend` | true/false | `false` | „oeffnen“ zieht die Kette vom Ursprung bis zum Ende aus |
| `schelle` | true/false | `true` | Schelle am Ende |
| `oese` | true/false | `true` | Ringöse am Anfang |

### `fernseher`

Fernseher auf einem Lowboard mit eigenem Bildschirmtext (z. B. „EILMELDUNG“). · Größe ≈ 1.2 m · Halten: mit beiden Händen · Aliase: `tv`, `fernsehen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `text` | Text (≤ 60 Zeichen) | "" | Text auf dem Bildschirm (leer = aus) |
| `hintergrund` | Farbe | `#1f6fd1` | Bildschirmfarbe bei Text |
| `textfarbe` | Farbe | `#ffffff` |  |
| `lowboard` | true/false | `true` | mit Möbel darunter |

### `fesselpfahl`

Rote Säule mit goldenen Ringen und dicken Seilen (Figur 0.42 m davor stellen, dann laufen die Seile um den Bauch). · Größe ≈ 3.4 m · Halten: mit einer Hand · Aliase: `rope_pillar`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `seile` | ganze Zahl (≥ 1, ≤ 8) | `4` | Seilwindungen |
| `breite` | Zahl (≥ 0.3, ≤ 2) | `0.56` | Seilradius |
| `tief` | Zahl (≥ 0.1, ≤ 3) | `0.62` | Höhe des untersten Seils |

### `festtisch`

Langer Festtisch (5 m) mit Bergen von Fleischkeulen. oeffnen = wird leergegessen. art fleisch = nur das Fleisch verschwindet, Knochen bleiben; art alles = Fleisch, Knochen UND der Tisch verschwinden (von links nach rechts). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_feast`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `fleisch` \\| `alles` | `fleisch` | was gegessen wird |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | wie viel gegessen ist |

### `feuerdorf`

Viele kleine Feuer mit Hütten im dunklen Tal (für den Ort „erdnacht“): „offen“ 0 = alles dunkel, 1 = überall Feuer; Effekt „oeffnen“ zündet sie nacheinander von vorn nach hinten an, sodass die Erde wie ein Sternenhimmel aussieht. Ursprung = Talmitte am Boden. · Größe ≈ 20 m · Halten: mit einer Hand · Aliase: `first_fires`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 4, ≤ 220) | `110` | wie viele Feuer |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Anteil der brennenden Feuer |
| `huetten` | true/false | `true` | kleine Hütten daneben |

### `feuerhalm`

Hohler grüner Stängel (Riesen-Fenchel), oben glimmt das gestohlene Götterfeuer als kantige Flamme mit warmem Licht. „flamme“ = Größe. · Größe ≈ 0.9 m · Halten: mit einer Hand · Aliase: `fire_stalk`, `fennel_stalk`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `flamme` | Zahl (≥ 0, ≤ 4) | `1` | Größe der Flamme |
| `licht` | Zahl (≥ 0, ≤ 3) | `1` | Stärke des Lichts |

### `feuerkreis`

Viele kleine Lehmmenschen (0.45 m) stehen in zwei Ringen (Radius „radius“) und halten kleine Feuer hoch; „oeffnen“ 0 = weit außen und dunkel, 1 = der Kreis ist geschlossen, alle Feuer brennen hell. Vorn (+Z) ist eine Lücke für die Kamera. Ursprung = Mitte am Boden. · Größe ≈ 1 m · Halten: mit einer Hand · Aliase: `circle_of_fires`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `radius` | Zahl (≥ 0.8, ≤ 8) | `2.2` | Radius (m) |
| `anzahl` | ganze Zahl (≥ 6, ≤ 60) | `26` | wie viele |
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | Kreis geschlossen |
| `helligkeit` | Zahl (≥ 0, ≤ 4) | `1` | Licht |

### `fingerhimmel`

Riesiger Fingerabdruck am Himmel (leuchtende Rillen, wächst mit dem Effekt „oeffnen“ von innen nach außen auf). Groß und weit weg hinstellen („breite“ 40–120 m), schaut nach +Z. · Größe ≈ 60 m · Halten: mit einer Hand · Aliase: `fingerprint_sky`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `breite` | Zahl (≥ 1, ≤ 400) | `60` | Durchmesser in Metern |
| `farbe` | Farbe | `#ffcf6a` | Farbe der Rillen |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |
| `staerke` | Zahl (≥ 0.1, ≤ 1) | `0.8` | Deckkraft |

### `fingersaeulen`

Fünf riesige Säulen am Ende der Welt, die in Wahrheit die Finger einer Hand sind: drei Glieder mit Rillen, oben runde Kuppen. Mit „oeffnen“ (0 → 1) krümmen sie sich nach vorn (+Z) und schließen sich über der Mitte zur Faust. „schrift“ steht vorn auf der mittleren Säule. Ursprung = Boden in der Mitte. · Größe ≈ 24 m · Halten: mit einer Hand · Aliase: `five_pillars`, `giant_fingers`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#d9a24c` | Farbe |
| `rille` | Farbe | `#8f5f22` | Farbe der Rillen |
| `glut` | Zahl (≥ 0, ≤ 1) | `0.12` | Leuchten |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Krümmung: 0 = gerade Säulen, 1 = Faust |
| `schrift` | Text (≤ 40 Zeichen) | "" | Text auf der mittleren Säule, „\|“ = neue Zeile (leer = nichts) |
| `schrifthoehe` | Zahl (≥ 0, ≤ 14) | `1.3` | Höhe der Schriftmitte |
| `schriftbreite` | Zahl (≥ 0.5, ≤ 4) | `2.4` | Breite der Schrift |

### `fischschwarm`

Bunte Klötzchen-Fische, die im Kreis um die Mitte schwimmen („radius“, „hoehe“ = Streuung nach oben). · Größe ≈ 3 m · Halten: mit beiden Händen · Aliase: `fish_school`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | Zahl (≥ 1, ≤ 80) | `18` | Fische |
| `radius` | Zahl (≥ 0.5, ≤ 20) | `5` | Kreisradius (m) |
| `hoehe` | Zahl (≥ 0, ≤ 10) | `2.5` | Höhenstreuung (m) |
| `tempo` | Zahl (≥ 0.02, ≤ 3) | `0.35` | Runden-Tempo |
| `masse` | Zahl (≥ 0.3, ≤ 4) | `1` | Größe der Fische |

### `flamingokram`

Kleinkram für die Flamingo-Stadt: ball (Fußball an einem Seil am Pfahl, pendelt), suppe (Suppenteller auf schrägem Tisch; oeffnen = rutscht herunter), garnele (Riesen-Garnele mit Gesicht, 3 m), spinat (Schüssel Spinat mit Schild), stifte (Riesen-Malkasten mit Stiften, 2 m hoch), federn (Wand aus rosa Federn 5 m, oeffnen = Spalt leuchtet, Noten fliegen heraus), fuss (riesiger Flamingo-Fuß 4 m als Knospe; oeffnen = Zehen klappen auf, darin Schwimmbad mit Palmen und Rutsche), rutsche (bunte Rutsche 3 m hoch), liege (Liegestuhl mit Sonnenschirm), buch (offenes Buch: Flamingo pieselt sich ans Bein, Sonne lacht), thermometer (3 m, oeffnen = steigt auf 104°F), geld (Geldsack mit Schrift), palme. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `flamingo_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `ball` \\| `suppe` \\| `garnele` \\| `spinat` \\| `stifte` \\| `federn` \\| `fuss` \\| `rutsche` \\| `liege` \\| `buch` \\| `thermometer` \\| `geld` \\| `palme` | `ball` | was |
| `schrift` | Text | `NEW LEG` | Aufschrift |

### `flaschenloch`

Felswand (10 × 9 m, Blick +Z) mit einem winzigen Loch bei [0, 2.4, 0.2]; daneben klebt eine Flasche zum Vergleich. oeffnen = die Wand zerplatzt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `tiny_hole`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `flasche` | true/false | `true` | Flasche daneben |
| `strom` | true/false | `false` | die Leute werden als Strom durch das Loch gesaugt |

### `flederkram`

Kleinkram für die Fledermaus-Stadt: suppe (Schüssel, die Suppe steigt als Klecks mit Nudeln nach oben; oeffnen = steigt weg), hose (gelbe Hose mit lila Flicken, trudelt nach oben), magnete (zwei Schuhe mit Hufeisenmagneten), bett (Bett mit Sicherheitsgurten, wackelt), klo (Holztür mit Herz und Schild mit Countdown; schrift), hoergeraet (riesiges Ohr mit türkisem Hörgerät, oeffnen = blinkt und Schall kommt an), schall (Schallringe von oben), besen (Besenstiel klopft durch eine Wolke am Himmel, y 4 bis 6), fenster (großer Fensterrahmen mit Läden, oeffnen = Läden auf), suppenhut (umgedrehte Schüssel mit Nudeln, sitzt auf einem Kopf), scheinwerfer (großer Strahler, oeffnen = Licht an). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `bat_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `suppe` \\| `hose` \\| `magnete` \\| `bett` \\| `klo` \\| `hoergeraet` \\| `schall` \\| `besen` \\| `fenster` \\| `suppenhut` \\| `scheinwerfer` | `suppe` | was |
| `schrift` | Text | `4` | Aufschrift |

### `flockenregen`

Seltsamer Schnee: art erbse (harte Eiskugeln, schnell), flocke (feiner Schnee), pizza (Riesenflocken 1 m), stern (kleine Zimtsterne), groesse skaliert. hoch = fällt nach oben. Fläche breite × tiefe, Höhe hoehe; Ursprung = Mitte unten. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `strange_snow`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `erbse` \\| `flocke` \\| `pizza` \\| `stern` | `flocke` | Form |
| `anzahl` | ganze Zahl (≥ 1, ≤ 900) | `120` | Anzahl |
| `breite` | Zahl (≥ 1, ≤ 40) | `9` | Breite |
| `tiefe` | Zahl (≥ 1, ≤ 40) | `10` | Tiefe |
| `hoehe` | Zahl (≥ 1, ≤ 40) | `11` | Höhe |
| `tempo` | Zahl (≥ 0.1, ≤ 20) | `1.6` | m/s |
| `hoch` | true/false | `false` | fällt nach oben |
| `mass` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe der Stücke |

### `floss`

Kleines Holzfloß mit Mast und geflicktem Segel (2 m), schaukelt auf den Wellen. · Größe ≈ 2.2 m · Halten: mit beiden Händen · Aliase: `raft`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `segel` | Farbe | `#ffe9c2` | Segel |

### `fluegelpferd`

Weißes Block-Pferd mit großen Flügeln und goldener Mähne (Pegasus aus den alten Sagen), Blick +X. Effekt „oeffnen“ 0→1 = es steigt aus dem Boden auf, breitet die Flügel aus und bäumt sich. · Größe ≈ 2.4 m · Halten: mit einer Hand · Aliase: `pegasus`, `winged_horse`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | 0 = noch nicht da, 1 = steht mit offenen Flügeln |
| `galopp` | Zahl (≥ 0, ≤ 2) | `0` | Beine laufen (0 = steht) |

### `flugkatze`

Graue Katze mit viel zu kleinen Flügeln und verwirrtem Gesicht, Blick +Z, schwebt auf der Stelle. Effekt „oeffnen“ 0→1 = sie hebt ab (bis „hoehe“ m). · Größe ≈ 0.9 m · Halten: mit einer Hand · Aliase: `flying_cat`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `fell` | Farbe | `#8f96a8` | Fell |
| `hoehe` | Zahl (≥ 0, ≤ 12) | `2` | Flughöhe (m) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | in der Luft |

### `flunderboden`

Viele sandfarbene Flundern, die Sand spielen. art feld = liegen dachziegelartig als Boden (24 × 20 m, Oberkante ≈ y 0.3); turm = Stapel übereinander (Zahl hoch, 0.62 m je Fisch, von y 0 nach oben, Kopf mit Augen nach +Z). oeffnen = Augen gehen auf (feld: Welle von der Mitte, turm: von oben nach unten). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `flounder_pile`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `feld` \\| `turm` | `feld` | Anordnung |
| `hoch` | ganze Zahl (≥ 1, ≤ 60) | `14` | Fische im Turm |
| `bunt` | Zahl (≥ 0, ≤ 1) | `0` | wie bunt (0 Sand) |

### `flusenkoenig`

Fuzz, der Flusenkönig (6 m breit, 7.5 m hoch, Blick +Z): lebender Berg aus grauen Flusen mit bunten Socken darin, Krone aus Wäscheklammern, glühende violette Augen, riesiges Maul. oeffnen = reißt das Maul auf und beugt sich vor. auf = 0 flach als Boden … 1 ganz aufgestanden. schuh = Lederstiefel steckt im Bauch; heiss = zittert, dampft, rote Flusen; niedlich = große Kulleraugen, kleiner Mund (für klein); zettel = weißes Etikett am Hinterkopf rechts oben. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `fuzz`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `auf` | Zahl (≥ 0, ≤ 1) | `1` | aufgestanden |
| `schuh` | true/false | `false` | Stiefel im Bauch |
| `heiss` | true/false | `false` | heiß |
| `niedlich` | true/false | `false` | niedlich |
| `zettel` | true/false | `false` | Etikett |

### `flussdrache`

Weißer Würfel-Drache mit goldener Mähne: Kopf mit Maul (Effekt „oeffnen“ = Maul auf), langer Leib aus Würfeln, der in Bögen aus dem Boden/Wasser ragt und sich schlängelt. Ursprung = Boden unter dem Kopf, schaut nach +Z. · Größe ≈ 7 m · Halten: mit einer Hand · Aliase: `river_dragon`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f4f1e6` | Leib |
| `maehne` | Farbe | `#f2b632` | Mähne und Hörner |
| `hoehe` | Zahl (≥ 0.5, ≤ 8) | `3` | Höhe des Kopfes |
| `glieder` | ganze Zahl (≥ 6, ≤ 40) | `22` | Anzahl Würfel im Leib |
| `tempo` | Zahl (≥ 0, ≤ 4) | `1` | Schlängel-Tempo |
| `offen` | Zahl (≥ 0, ≤ 1) | `0.15` | Maul offen |

### `flusswasser`

Wasserfläche für den trockenen nachtfluss (12 × 80 m, auf y 0 stellen). oeffnen = wird ausgetrunken: sinkt weg und fließt nach +Z ab. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `draining_river`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 voll, 1 leer |

### `froschkram`

Kleinkram für die Frosch-Stadt: anzeige (Tafel HEART/BRAIN/LEGS, schrift = drei Ziffern 0/1 für an, oeffnen = letzte Änderung blinkt auf), herz (Eisherz, oeffnen = taut und schlägt), popcorn (Stand), kranz (Blumenkranz mit Band schrift), zucker (Bonbon-Straßenstück mit Zunge daran, oeffnen = Zunge zieht), schneemann (oeffnen = ihm rutscht die Nase), foehn (ein Föhn auf Ständer, oeffnen = warme Luft), foehne (Reihe aus 5), torte (dreistöckig; oeffnen = Zunge schnappt sie), auge (riesiges Froschauge 3.6 m, zu; oeffnen = geht auf), creme (Riesentube ITCH CREAM; oeffnen = drückt weiße Creme heraus), kalender (Blatt mit Aufschrift schrift), rezept (Zettel vom Arzt), bogen (Hochzeitsbogen), schule (kleines Schulhaus), hut (nichts). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `frog_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `anzeige` \\| `herz` \\| `popcorn` \\| `kranz` \\| `zucker` \\| `schneemann` \\| `foehn` \\| `foehne` \\| `torte` \\| `auge` \\| `creme` \\| `kalender` \\| `rezept` \\| `bogen` \\| `schule` | `anzeige` | was |
| `schrift` | Text | `100` | Aufschrift |

### `frostkram`

Kram für die Gefrierschrank-Stadt: leim (Tisch mit Suppe, angeklebt, Riesentube GLUE), katze (Katze klebt auf dem Tisch), thermo (Thermometer; offen = fällt auf −3), sonne (Glühbirne von oben; offen = geht an), leiter (sehr lange Leiter), erbsen (Riesenbeutel PEAS), stapel (Fischstäbchen und Eis), hand (Hufhand von oben greift das Eis; offen = nimmt es mit hoch), schrank (Gefrierschrank von außen mit uns darin; offen = Tür auf), strand (Liegestuhl und Sonnenschirm neben der Butter; Sitzhöhe 0.62), tafel (Schild; schrift, \| = neue Zeile). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `freezer_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `leim` \\| `katze` \\| `thermo` \\| `sonne` \\| `leiter` \\| `erbsen` \\| `stapel` \\| `hand` \\| `schrank` \\| `strand` \\| `tafel` | `leim` | was |
| `schrift` | Text | `EARTHQUAKE\|2 PM` | Aufschrift, \| = neue Zeile |
| `augen` | true/false | `false` | Erbsenbeutel hat Augen und Mund; offen = Augen gehen auf |

### `fuchskram`

Kram für die Wüstenfuchs-Stadt: kaefer (Käfer mit Turnschuhen läuft unter dem Sand, Schnitt durch den Boden), huete (Hüte fliegen im Wind vorbei), kekse (leeres Keksglas mit Krümeln), kissen (zwei Kissen als Schuhe, Figur steht darauf, Höhe 0.3), hund (kleiner Hund mit winziger Sprechblase), hub (Sandhügel pocht und leuchtet, offen = wie hoch), fenster (Haus, dessen Fenster beim Herzschlag zerspringen), dusche (Duschkabine mit Vorhang und Noten; Figur steht dahinter, z -0.6, y 0.55), plakat (große Tafel, schrift mit \|), chips (große Chipstüte mit fliegenden Chips), ohr (riesiges Ohr mit Schallwellen), knall (Sandhügel platzt, offen 0 bis 1 = Sandfontäne fliegt). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `fennec_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `kaefer` \\| `huete` \\| `kekse` \\| `kissen` \\| `hund` \\| `hub` \\| `fenster` \\| `dusche` \\| `plakat` \\| `chips` \\| `ohr` \\| `knall` | `kaefer` | was |
| `schrift` | Text | `HE LIKES\|YOU!` | Text, Zeilen mit \| |

### `fussball`

Fußball, weiß mit schwarzen Fünfecken. · Größe ≈ 0.22 m · Halten: mit einer Hand · Aliase: `ball`, `football`, `soccer_ball`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `radius` | Zahl (≥ 0.05, ≤ 1.5) | `0.11` |  |

### `gaehner`

The Yawn: Kissen-Ungeheuer (5.2 m breit, 5.4 m hoch, Blick +Z), violett, vier goldene Quasten, Kissenfalten, schwere Augen, Schleppe aus Decke. oeffnen reißt das riesige Maul auf, darin dreht sich ein Sternenhimmel. miene: gruselig, lauscht (große Augen), traurig, lacht, schlaeft. sitzt = gemütlich platt. welle = Gähn-Ringe laufen nach vorn. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `the_yawn`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `gruselig` \\| `lauscht` \\| `traurig` \\| `lacht` \\| `schlaeft` | `gruselig` | Gesicht |
| `sitzt` | true/false | `false` | sitzt |
| `welle` | true/false | `false` | Gähn-Ringe |
| `farbe` | Farbe | `#6a48b0` | Kissenfarbe |
| `dunkel` | Zahl (≥ 0, ≤ 1) | `0` | nur Umriss mit Augen |
| `beugen` | Zahl (≥ -1, ≤ 1) | `0` | beugt sich vor |

### `gaehntuer`

Uralte Steintür (Rahmen 4 m breit, 4.4 m hoch, Blick +Z) mit eingemeißeltem schlafendem Auge und Kratzspuren; oeffnen schwingt beide Flügel nach vorn auf, dahinter violettes Sternenlicht. klopft = Flügel beben. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `yawn_door`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `klopft` | true/false | `false` | bebt |
| `glut` | Farbe | `#a070ff` | Licht dahinter |

### `garnelenkram`

Kram für die Garnelen-Stadt: fenster (Haus mit Fenstern; offen = Scheiben springen heraus), toaster (Riesen-Toaster; offen = Toasts springen hoch), blatt (riesiges grünes Blatt schwebt vorbei), tafel (Schild; schrift, \| = neue Zeile), sofa (so sah der Fisch den Planeten: himbeerrotes Ringel-Sofa mit Topfhandschuh-Kissen, darauf der Fisch), berg (Berg aus Toast), kostuem (Papa im Fischkostüm; offen = wackelt), schatten (großer dunkler Schatten mit zwei Augen; offen = kommt näher), blick (Blick durch zwei Brillengläser auf die winkende Stadt), brillen (Opas Brille auf einem Kissen). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `shrimp_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `fenster` \\| `toaster` \\| `blatt` \\| `tafel` \\| `sofa` \\| `berg` \\| `kostuem` \\| `schatten` \\| `blick` \\| `brillen` | `fenster` | was |
| `schrift` | Text | `WIGGLE = HIDE` | Aufschrift, \| = neue Zeile |

### `gartenhand`

Riesige Menschenhand mit Gartenhandschuh, kommt von oben (Fingerspitzen bei y 0 = Ansatzpunkt, Finger zeigen nach unten, Arm geht bis y 20 nach oben). art dame = gelber Handschuh mit rosa Blümchen-Ärmel, art herr = grüner Handschuh mit rot kariertem Ärmel und Tomatenflecken. offen 0..1 = greift zu (Finger schließen). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `garden_hand`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `dame` \\| `herr` | `dame` | wem die Hand gehört |

### `gartentor`

Weißes Lattentor (1.2 m breit) zwischen zwei Pfosten; der Flügel dreht um den linken Pfosten nach hinten (−Z) – „offen“ 0–1 oder Effekt „oeffnen“; mit "nach_aussen": true nach vorn. · Größe ≈ 1.4 m · Halten: mit beiden Händen · Aliase: `zauntor`, `garden_gate`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 = zu, 1 = weit offen (100°) |
| `farbe` | Farbe | `#f7f5ef` | Farbe |
| `breite` | Zahl (≥ 0.6, ≤ 4) | `1.2` | Breite der Öffnung (m) |
| `hoehe` | Zahl (≥ 0.5, ≤ 2.5) | `1` | Höhe des Flügels (m) |
| `nach_aussen` | true/false | `false` | öffnet nach vorn (+Z) statt nach hinten |

### `geduldsspiel`

Eckiges Geduldsspiel: Holzrahmen, Labyrinth aus Ringen, drei Kugeln unter Glas (aufrecht zum Zeigen oder flach liegend). · Größe ≈ 0.3 m · Halten: mit beiden Händen · Aliase: `labyrinthspiel`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#3c8dde` | Boden des Labyrinths |
| `kante` | Zahl (≥ 0.12, ≤ 1) | `0.3` | Kantenlänge in m |
| `kugel` | Zahl (≥ 0.5, ≤ 1.4) | `1.3` | Kugelgröße (1 = echt, größer = besser zu sehen) |
| `liegend` | true/false | `false` | flach liegend (false = aufrecht, Vorderseite zur Kamera) |

### `geraeuschwolke`

Verlorene Geräusche fliegen als Klötzchen-Bilder heraus: Glocke, Trommel, Noten, Blitz, Wölkchen; oeffnen 0→1 = Ausbruch nach oben im Bogen. nur = alle oder eine Sorte. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `sound_burst`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `nur` | `alle` \\| `glocke` \\| `trommel` \\| `blitz` \\| `note` \\| `wolke` | `alle` | Sorte |
| `weite` | Zahl (≥ 0.5, ≤ 8) | `3` | Weite |
| `menge` | ganze Zahl (≥ 1, ≤ 40) | `18` | Anzahl |
| `gross` | Zahl (≥ 0.4, ≤ 4) | `1` | Größe |

### `geschenk`

Geschenkpaket mit Schleife. · Größe ≈ 0.45 m · Halten: mit beiden Händen · Aliase: `gift`, `paket`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `blau` |  |
| `band` | Farbe | `gelb` | Geschenkband und Schleife |
| `masse` | [x, y, z] | `[0.4,0.32,0.4]` | Breite, Höhe, Tiefe in Metern |

### `getraenk`

Glas Limonade mit Strohhalm. · Größe ≈ 0.2 m · Halten: mit einer Hand · Aliase: `limonade`, `glas`, `drink`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffd23f` | Getränk |

### `gewitterhammer`

Eigener Riesenhammer aus Blitzen: gelbe Kristallblöcke als Kopf, violetter Stiel, zuckende Blitze. Griff im Ursprung, Kopf oben (y 0.9). risse 0–3 = Sprünge; oeffnen = zerspringt in Teile, die davonfliegen. · Größe ≈ 1.2 m · Halten: mit einer Hand · Aliase: `storm_maul`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `risse` | ganze Zahl (≥ 0, ≤ 3) | `0` | Sprünge im Kopf |

### `giraffenkopf`

Kopf der Riesen-Giraffe ganz nah (4 m breit, Mitte y 0, Blick +Z) mit Hals nach unten, Villen und Schule im Ohr. treibt maul / augen / zunge. miene. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giraffe_face`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `treibt` | `nichts` \\| `maul` \\| `augen` \\| `zunge` | `nichts` | was oeffnen steuert |
| `miene` | `wach` \\| `zu` \\| `froh` \\| `traurig` \\| `staunt` | `wach` | Augen |
| `maul` | Zahl (≥ 0, ≤ 1) | `0` | Maul offen |
| `zunge` | Zahl (≥ 0, ≤ 1) | `0` | Zunge draußen |
| `kaut` | true/false | `false` | kaut |
| `blickx` | Zahl (≥ -1, ≤ 1) | `0` | Blick zur Seite |
| `blicky` | Zahl (≥ -1, ≤ 1) | `0` | Blick nach unten (-) / oben (+) |
| `licht` | Zahl (≥ 0, ≤ 1) | `0` | Fenster leuchten |
| `stadt` | true/false | `true` | Villen und Schule |

### `glockenritter`

Klonk: halb Ritter, halb Kirchenglocke (2.4 m breit, 3 m hoch, Blick +Z), Bronze mit blauem Federbusch, Visier mit Augen, großer Holzhammer in der rechten Hand. oeffnen = holt aus und schlägt zu. miene; schwingt = Körper läutet; ko = liegt schief mit Spiralaugen zu. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `klonk`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `mutig` \\| `wuetend` \\| `entsetzt` | `mutig` | Gesicht |
| `schwingt` | true/false | `false` | läutet |
| `ko` | true/false | `false` | umgekippt |

### `glueckskugel`

Leuchtend rote Glasmurmel (0.36 m, Mitte y 0.2) mit goldenem Wirbel innen, dreht sich. oeffnen = leuchtet heller. · Größe ≈ 1 m · Halten: mit einer Hand · Aliase: `red_marble`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `goetterhand`

Riesige Götterhand aus leuchtenden, halb durchsichtigen Goldwürfeln (1 = etwa 6 m), greift aus einer warm leuchtenden Wolke; Haltung „offen“, „formen“ oder „zeigen“, „seite“ links/rechts, Haltungswechsel zu „haltung2“ mit dem Effekt „oeffnen“, bewegen mit „bewegen“ (Ursprung = unterster Punkt der Hand). · Größe ≈ 6 m · Halten: mit beiden Händen · Aliase: `goetter_hand`, `lichthand`, `god_hand`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `seite` | `rechts` \\| `links` | `rechts` | rechte oder linke Hand (rechts: Daumen im Bild links, solange die Handfläche zur Kamera zeigt) |
| `haltung` | `offen` \\| `formen` \\| `zeigen` | `offen` | Haltung am Anfang |
| `haltung2` | `offen` \\| `formen` \\| `zeigen` | `formen` | Haltung, zu der der Effekt „oeffnen“ wechselt |
| `wechsel` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand zwischen „haltung“ (0) und „haltung2“ (1) |
| `neigung` | Grad | `0` | Hand zur Seite der Handfläche kippen (Grad, um den Ursprung): 0 = Finger zeigen nach unten, 90 = Finger zeigen nach vorn (Handfläche nach oben), −40 = Fingerspitzen nach hinten |
| `arm` | Zahl (≥ 0, ≤ 12) | `3.5` | sichtbarer Unterarm über der Hand (m bei „groesse“ 1), löst sich nach oben in Würfel auf |
| `wolke` | true/false | `true` | leuchtende Wolke um das obere Ende des Arms (die Hand kommt aus den Wolken) |
| `farbe` | Farbe | `#ffc23d` | Gold der Würfel |
| `wolkenfarbe` | Farbe | `#e9d3a6` | Farbe der Wolke (von innen golden beleuchtet) |
| `durchsichtig` | Zahl (≥ 0.1, ≤ 1) | `0.55` | Deckkraft der gläsernen Würfelhüllen (1 = undurchsichtig) |
| `leuchten` | Zahl (≥ 0, ≤ 3) | `1` | Glühen der Würfel (nachts im Bloom; 0 = matt) |
| `licht` | Zahl (≥ 0, ≤ 4) | `1` | warmes Licht vor der Handfläche auf die Umgebung (0 = keins, spart Rechenzeit) |
| `schweben` | ganze Zahl (≥ 0, ≤ 120) | `28` | kleine Goldwürfel, die vom Arm aufsteigen |

### `goldfischglas`

Rundes Goldfischglas mit Klötzchen-Goldfisch, Kies und Pflanze (Ursprung = Boden). „glas“ false = nur der Fisch in einer Wasserkugel (Ursprung = Mitte). „erschrocken“ = riesige Augen. · Größe ≈ 0.5 m · Halten: mit beiden Händen · Aliase: `goldfish_bowl`, `goldfisch`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse_glas` | Zahl (≥ 0.05, ≤ 6) | `0.42` | Durchmesser (m) |
| `glas` | true/false | `true` | mit Glas |
| `erschrocken` | true/false | `false` | guckt entsetzt |
| `schwimmt` | Zahl (≥ 0, ≤ 4) | `1` | wie schnell er seine Runden dreht (0 = schaut zur Kamera) |
| `fisch` | Farbe | `#ff8a1f` | Farbe |

### `goldgefaengnis`

Runde Steinplattform (Ø 9 m) mit goldenem Muster und einem Ring aus hohen goldenen Gitterstäben hinten und an den Seiten; vorn offen für die Kamera. „tuer“ = Lücke rechts hinten. „kaputt“ = umgeknickte Stäbe hinten. Ursprung = Oberkante des Bodens. · Größe ≈ 9 m · Halten: mit einer Hand · Aliase: `golden_prison`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tuer` | true/false | `false` | Lücke als Tür |
| `kaputt` | true/false | `false` | Loch in den Stäben |
| `hoehe` | Zahl (≥ 2, ≤ 12) | `6` | Höhe der Stäbe (m) |

### `goldkram`

Kram für die Goldkäfer-Stadt: foto (riesiges gerahmtes Babyfoto: Larve mit Schirm aus Häufchen), baby (die Larve selbst groß), loeffel (Haufen Löffel), disko (sich drehende Diskokugel mit Lichtpunkten), brillen (riesige alte Brille, funkelt), stern (Funkelstern, offen = Größe), torte (Geburtstagstorte mit Kerzen), herz (Tafel mit Komplimenten, schrift mit \|), wuermer (Teller mit drei Würmern), flug (Goldkäfer rot fliegt klein im Bogen davon, offen = Weg), kralle (riesige Vogelkralle greift von oben, offen), plakat (Tafel, schrift). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `gold_town_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `foto` \\| `baby` \\| `loeffel` \\| `disko` \\| `brillen` \\| `stern` \\| `torte` \\| `herz` \\| `wuermer` \\| `flug` \\| `kralle` \\| `plakat` | `foto` | was |
| `schrift` | Text | `VERY\|PRETTY` | Text, Zeilen mit \| |

### `goldloeffel`

Silberner Löffel (1.1 m hoch, aufrecht, Ursprung unten), funkelt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `spoon`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `farbe` | Farbe | `#d8e0ec` | Metall |

### `goldreif_geschenk`

Goldener Stirnreif auf rotem Samtkissen, funkelt und schwebt leicht (ohne „kissen“ nur der Reif). Ursprung = Unterseite. · Größe ≈ 0.5 m · Halten: mit einer Hand · Aliase: `headband_gift`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `kissen` | true/false | `true` | mit Samtkissen |
| `enge` | Zahl (≥ 0.2, ≤ 1.5) | `1` | Durchmesser des Reifs (1 = 0.42 m) |

### `goldstab`

Zauberstab des Affenkönigs: dunkelroter Schaft, dicke goldene Enden mit Ringen (Länge 2 m bei „laenge“ 2). In der Hand steht er neben dem Körper und neigt sich mit dem Arm. Effekt „oeffnen“ lässt ihn von „klein“ auf volle Größe wachsen; „gluehen“ = leuchtet golden. · Größe ≈ 2 m · Halten: mit einer Hand · Aliase: `golden_staff`, `wunschstab`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `laenge` | Zahl (≥ 0.05, ≤ 40) | `2` | Länge (m) |
| `dicke` | Zahl (≥ 0.3, ≤ 24) | `1` | Dicke (1 = normal, 16 = Riesen-Säule) |
| `farbe` | Farbe | `#7a1a1e` | Schaft |
| `gluehen` | Zahl (≥ 0, ≤ 3) | `0.12` | Leuchten |
| `klein` | Zahl (≥ 0.02, ≤ 1) | `1` | Größe im Grundzustand für „oeffnen“ (1 = gleich voll) |
| `neigen` | Zahl (≥ 0, ≤ 1) | `0.9` | wie stark er dem Arm folgt |
| `gross` | true/false | `false` | mit „klein“: am Anfang groß („oeffnen“ mit zu: true lässt ihn schrumpfen) |
| `wirbel` | Zahl (≥ 0, ≤ 12) | `0` | Runden pro Sekunde um die Mitte (0 = steht still) |

### `goldtor`

Goldene Zaubertür (3 m breit, 4.6 m hoch, Blick +Z), oeffnen schwingt beide Flügel auf, dahinter strahlt ein Sommerstrand (Himmel, Meer, Sand, Sonne). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `golden_door`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `gorgonenschild`

Runder Bronzeschild, Vorderseite +Z. „bild“: spiegel = blank poliert mit wanderndem Glanz, medusa = Spiegelbild eines müden Mädchens mit Schlangenhaar, wappen = goldenes Relief ihres Gesichts. Effekt „oeffnen“ 0→1 = das Gesicht macht die Augen auf und lächelt. · Größe ≈ 1.1 m · Halten: mit einer Hand · Aliase: `mirror_shield`, `aegis`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `bild` | `spiegel` \\| `medusa` \\| `wappen` | `spiegel` | was man im Schild sieht |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Augen auf, Lächeln |

### `griesgramhai`

Genervter Hai (5 m lang, Kopf bei +X, Bauch unten, Mitte y 0): klebt am Saugnapf fest. oeffnen = zappelt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `grumpy_shark`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `guertelkram`

Kleinkram für die Gürteltier-Stadt: blatt (rotes Herbstblatt 1 m; oeffnen = schwebt aus 5 m Höhe schaukelnd zu Boden), vogel (kleiner gelber Vogel), ballon (roter Luftballon an Schnur), schwanz (geringelte Schwanzspitze schaut herein und wedelt), topf (Suppentopf mit Deckel auf Tisch; oeffnen = Deckel springt hoch und fällt zurück), schluessel (großer goldener Schlüssel 1.6 m, dreht), eimer (Farbeimer mit Pinsel), zahl (nasse Farbzahl auf Panzerplatte 2 m, schrift), foto (Bilderrahmen: Familie mit Katze auf dem Sofa), sofa (blaues Sofa 2.6 m; katze = rote Katze darauf), katze (rote Katze allein), tuer (Haustür mit Rahmen 2.6 m; oeffnen = geht auf), stoppuhr (große Stoppuhr, Zeiger läuft). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `armadillo_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `blatt` \\| `vogel` \\| `ballon` \\| `schwanz` \\| `topf` \\| `schluessel` \\| `eimer` \\| `zahl` \\| `foto` \\| `sofa` \\| `katze` \\| `tuer` \\| `stoppuhr` | `blatt` | was |
| `katze` | true/false | `false` | Katze auf dem Sofa; bei topf: ohne Deckel |
| `schrift` | Text | `1` | Zahl |

### `gurke`

Salatgurke zum Essen; „bisse“ 0–3 macht sie kürzer (helle Schnittfläche) · Größe ≈ 0.36 m · Halten: mit einer Hand · Aliase: `cucumber`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `bisse` | ganze Zahl (≥ 0, ≤ 3) | `0` | wie oft abgebissen |
| `quer` | Zahl (≥ -180, ≤ 180) | `0` | Drehung in der Hand (Grad) |

### `gurkenkram`

Kram für die Seegurken-Stadt: tuer (Hinterteil mit großer Haustür, offen = Tür geht auf), wohnung (Sofa, Fernseher, Lampe, Turm aus Pizzakartons), sofa, tv, pizza, schalter (Messgerät FUN bis OUCH, offen = Zeiger), bett (Bett, offen = wird zu Stein), karte (gemalter Plan mit HELP), rechnung (Rechnung rollt aus, offen = Länge), flug (Sofa, Fernseher, Kartons und Klempner fliegen heraus), zu (runde Tür von innen, offen = zugefallen), plakat (Tafel, schrift mit \|), trampolin. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `cucumber_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `tuer` \\| `wohnung` \\| `sofa` \\| `tv` \\| `pizza` \\| `schalter` \\| `bett` \\| `karte` \\| `rechnung` \\| `flug` \\| `zu` \\| `plakat` \\| `trampolin` | `tuer` | was |
| `schrift` | Text | `SIX WEEKS\|LATER` | Text, Zeilen mit \| |

### `haimaske`

Selbst gebastelte Hai-Maske aus Pappe (0.95 m breit, 0.8 m hoch, Mitte y 0, Blick +Z) mit Gucklöchern, Zickzack-Zähnen, Klebeband und Rückenflosse. oeffnen = kippt nach vorn um und liegt flach. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `shark_mask`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `halbmeister`

Bürgermeister mit Zylinder, Schnurrbart und goldener Kette (2.4 m, Blick +Z). oeffnen = die rechte Hälfte (vom Betrachter) löst sich in weiße Würfel auf; die andere Hälfte bleibt stehen. wut = schimpft, wackelt und fuchtelt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `half_mayor`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `wut` | true/false | `false` | schimpft |

### `halsfahrt`

Der Giraffenhals ganz nah als Wand (Achse bei z -4, Vorderseite z -1) mit Häusern, Balkonen und Treppe, zieht mit tempo (m/s) nach unten vorbei: so sieht es aus, als flöge die Figur davor nach oben. zunge = lila Zunge läuft vorn bei x 0, z 0 von oben ins Bild bis y ende; kevin = Ziege hängt daran. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `neck_ride`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tempo` | Zahl (≥ -40, ≤ 40) | `12` | Fahrt (m/s) |
| `licht` | Zahl (≥ 0, ≤ 1) | `0` | Fenster leuchten |
| `zunge` | true/false | `false` | Zunge vorn |
| `ende` | Zahl (≥ 0, ≤ 10) | `3.4` | unteres Ende der Zunge |
| `kevin` | true/false | `false` | Kevin hängt an der Zunge |

### `handbrief`

Großer handgeschriebener Brief (1.7 × 2.1 m, Mitte y 1.2, Blick +Z). text mit \| für neue Zeilen; notizblock = kariertes Blatt mit Spirale. oeffnen = die Zeilen werden von oben nach unten sichtbar. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `handwritten_letter`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | wie viel zu lesen ist |
| `text` | Text | `DEAR PIP,` | Text |
| `notizblock` | true/false | `false` | Notizblock statt Brief |

### `handkerze`

Kerze auf kleinem Goldteller mit flackernder Flamme und warmem Licht (für die Hand). Ursprung = Unterkante. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `hand_candle`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `licht` | Zahl (≥ 0, ≤ 6) | `2.2` | Stärke des Lichts |
| `flamme` | Zahl (≥ 0, ≤ 3) | `1` | Größe der Flamme |

### `handlinien`

Drei lange, geschwungene Rillen im Boden (3.6 m), die ganz leicht pulsieren wie warme Haut – man ahnt nicht, dass es Handlinien sind (früher Hinweis in Monkey King 3). Flach auf den Boden legen. · Größe ≈ 3.6 m · Halten: mit einer Hand · Aliase: `palm_lines`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#b06a3a` | Farbe der Rillen |
| `puls` | Zahl (≥ 0, ≤ 2) | `1` | Stärke des Pulsierens |
| `glut` | Farbe | `#ff9a4a` | Farbe des warmen Schimmers |

### `handtuchheld`

Terry: lebendes Handtuch (1.9 m breit, 2.7 m hoch, Blick +Z), türkis mit weißen Streifen, oben umgeklappt wie ein Boxer-Stirnband, Zipfel als Fäuste, Fransen unten. oeffnen = dreht sich zum Wirbelsturm. schnalzt = peitscht; nass = dunkel, hängt durch, tropft; zettel = weißes Etikett im Nacken/an der Seite; miene. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `terry`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `mut` \\| `froh` \\| `entsetzt` \\| `traurig` | `mut` | Gesicht |
| `schnalzt` | true/false | `false` | peitscht |
| `nass` | true/false | `false` | nass |
| `zettel` | true/false | `true` | Etikett |

### `handy`

Smartphone mit leuchtendem Bildschirm und eigenem Text (z. B. „1 neue Nachricht“). · Größe ≈ 0.22 m · Halten: mit einer Hand · Aliase: `smartphone`, `phone`, `telefon`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#2a2a30` | Hülle |
| `bildschirm` | Farbe | `#3ec1d3` | Bildschirmfarbe |
| `text` | Text (≤ 40 Zeichen) | "" | Text auf dem Bildschirm |
| `textfarbe` | Farbe | `weiss` |  |
| `zeigt` | `vorne` \\| `figur` | `vorne` | Bildschirm zeigt nach vorne (zum Zuschauer) oder zur haltenden Figur |

### `hausbriefkasten`

Amerikanischer Briefkasten auf einem Pfosten mit roter Fahne, Öffnung nach +Z. Effekt „oeffnen“ 0→1 = Klappe fällt auf, Fahne geht hoch. „nass“ 1 = Wasser läuft heraus und tropft. · Größe ≈ 1.35 m · Halten: mit einer Hand · Aliase: `mailbox`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#3f6fae` | Kasten |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Klappe |
| `nass` | Zahl (≥ 0, ≤ 1) | `0` | Wasser läuft heraus |

### `haustuer`

Haustür mit weißem Rahmen, kleinem Fenster und Messingknauf (1.1 × 2.2 m); öffnet nach innen (−Z) – „offen“ 0–1 oder Effekt „oeffnen“. · Größe ≈ 2.3 m · Halten: mit beiden Händen · Aliase: `eingangstuer`, `front_door`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 = zu, 1 = weit offen |
| `farbe` | Farbe | `#e2574c` | Türblatt |
| `rahmen` | Farbe | `#ffffff` | Rahmen |

### `hautinsel`

Ein Stück Krakenhaut mit Haus, das sich verschieben lässt (4 × 3 m, Oberkante y 0, Blick +Z): das Viertel eines Nachbarn. farbe = Haus, dach. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `skin_block`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ff9ac8` | Hausfarbe |
| `dach` | Farbe | `#7a4fd6` | Dachfarbe |
| `boden` | Farbe | `#e8703c` | Hautfarbe |

### `heer`

Ganze Armee als leichte Menge (bis 400 Kämpfer, marschiert auf der Stelle, Blick +Z): „art“ himmel (Silber/Gold mit Speeren), riesen (rote Hörner-Riesen mit Keulen), affen (Affen mit Stäben, z. B. Haar-Doppelgänger), daemonen. Bogenform mit „bogen“. · Größe ≈ 6 m · Halten: mit beiden Händen · Aliase: `army`, `armee`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `himmel` \\| `riesen` \\| `affen` \\| `daemonen` | `himmel` | wer marschiert |
| `reihen` | ganze Zahl (≥ 1, ≤ 20) | `6` | Reihen nach hinten |
| `spalten` | ganze Zahl (≥ 1, ≤ 30) | `12` | Kämpfer je Reihe |
| `abstand` | Zahl (≥ 0.5, ≤ 6) | `1.3` | Abstand (m) |
| `hoehe` | Zahl (≥ 0.2, ≤ 6) | `1.7` | Größe eines Kämpfers (m) |
| `bogen` | Zahl (≥ 0, ≤ 20) | `0` | Reihen biegen sich nach vorn (m am Rand) |
| `fahnen` | true/false | `true` | Fahnen in den Reihen |
| `tempo` | Zahl (≥ 0, ≤ 6) | `1` | Marsch-Tempo (0 = steht) |
| `gang` | Zahl (≥ 0, ≤ 1) | `1` | wie stark sie hüpfen |

### `heft`

Schulheft mit Namensschild. · Größe ≈ 0.29 m · Halten: mit einer Hand · Aliase: `schulheft`, `notebook`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f7cf2d` | Umschlag |

### `heldenpfanne`

Schwarze Bratpfanne mit Holzgriff und Spiegelei – die schlechteste Waffe der Sage. Griff unten, Pfanne oben. · Größe ≈ 0.8 m · Halten: mit einer Hand · Aliase: `frying_pan`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ei` | true/false | `true` | Spiegelei |

### `heldenschwert`

Kurzes, helles Schwert der Götter mit kleinem Sichelhaken und Goldgriff (Perseus). Klinge nach oben. „glut“ = Leuchten der Klinge. · Größe ≈ 1.2 m · Halten: mit einer Hand · Aliase: `gods_sword`, `sickle_sword`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `glut` | Zahl (≥ 0, ≤ 2) | `0.25` | Leuchten |

### `hemdflug`

Viele weiße Hemden. modus flug: oeffnen = alle fliegen wild nach oben auseinander (Start bei y 0.8, breite × tiefe); berg: Haufen am Boden (1.4 m hoch); kommt: oeffnen = sie fliegen von oben herein und landen als Haufen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `flying_shirts`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `modus` | `flug` \\| `berg` \\| `kommt` | `flug` | Art |
| `anzahl` | ganze Zahl (≥ 1, ≤ 300) | `60` | Hemden |
| `breite` | Zahl (≥ 0.5, ≤ 30) | `6` | Breite |
| `tiefe` | Zahl (≥ 0.5, ≤ 30) | `5` | Tiefe |
| `farbe` | `braun` \\| `weiss` \\| `rosa` | `weiss` | Farbe |

### `hemdmenge`

Menge Leute (1.7 m, Füße y 0, Blick +Z) in versetzten Reihen, alle im gleichen Anzug. farbe → nach: oeffnen = Farbwelle von vorn nach hinten, jeder hüpft beim Umziehen (rosa = Schlafanzüge mit Punkten). gesicht froh\|baff\|panik\|stolz. dreht = Blickrichtung in Grad. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `shirt_crowd`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `anzahl` | ganze Zahl (≥ 1, ≤ 400) | `60` | Leute |
| `breite` | Zahl (≥ 1, ≤ 40) | `7` | Breite |
| `tiefe` | Zahl (≥ 0.5, ≤ 40) | `6` | Tiefe |
| `farbe` | `braun` \\| `weiss` \\| `rosa` | `braun` | vorher |
| `nach` | `braun` \\| `weiss` \\| `rosa` | `weiss` | nachher |
| `gesicht` | `froh` \\| `baff` \\| `panik` \\| `stolz` | `froh` | Gesicht |
| `huepft` | Zahl (≥ 0, ≤ 3) | `0` | dauernd hüpfen (Meter) |

### `himmelsdrache`

Riesiger freundlicher Himmelsdrache aus Würfeln (Kopf 3 m, Körper schlängelt sich nach hinten oben, Blick +Z): große runde Augen, Barteln, Hörnchen, weißer Bauch. oeffnen = Maul auf. Pip nach der Verwandlung (orange-gold) oder Miss Long früher (türkis). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `sky_dragon`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ff9a2e` | Schuppen |
| `farbe2` | Farbe | `#fff6e8` | Bauch und Flecken |
| `horn` | Farbe | `#4fd6c0` | Hörnchen und Mähne |
| `glieder` | Zahl (≥ 8, ≤ 60) | `48` | Anzahl Körperwürfel |
| `stimmung` | `froh` \\| `traurig` \\| `staunen` | `froh` | Gesicht |
| `weite` | Zahl (≥ 0.3, ≤ 3) | `1` | Breite der Schlaufen |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Maul |

### `himmelsofen`

Riesiger Schneeofen aus Eisziegeln (4.8 m breit, 5.6 m hoch, Blick +Z) mit schläfrigem Gesicht: goldener Rundbogen als Mund. oeffnen = Glut an und Augen auf (0 schläft, 1 glüht hell). art glut_farbe frei. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `sky_oven`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `glut` | Farbe | `#ff9a3a` | Farbe der Glut |

### `himmelsriss`

Zackiger Riss im Nachthimmel, dahinter goldenes Licht (Ursprung = Mitte, schaut nach +Z). Effekt „oeffnen“ 0→1 = er reißt auf; schwebende Himmels-Scherben treiben auseinander. · Größe ≈ 20 m · Halten: mit beiden Händen · Aliase: `sky_crack`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `laenge` | Zahl (≥ 1, ≤ 200) | `44` | Länge (m) |
| `breite` | Zahl (≥ 0.1, ≤ 60) | `9` | größte Breite, ganz offen (m) |
| `neigung` | Zahl (≥ -90, ≤ 90) | `14` | Schräglage (Grad) |
| `farbe` | Farbe | `#ffc64a` | Licht dahinter |
| `rand` | Farbe | `#ff4a2a` | glühender Rand |
| `nacht` | Farbe | `#10153a` | Farbe der Scherben |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | schon beim Start offen |
| `strahlen` | true/false | `true` | Lichtstrahlen nach unten |

### `himmelsspiegel`

Runder goldener Zauberspiegel auf einem Sockel (3 m hoch, blickt nach +Z). „oeffnen“ 0 = Nebel, 1 = zwei haargenau gleiche Affengesichter mit Reif erscheinen und gucken sich an. · Größe ≈ 3 m · Halten: mit einer Hand · Aliase: `heaven_mirror_two`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Bild klar |
| `fell` | Farbe | `#b8732f` | Fell |
| `helligkeit` | Zahl (≥ 0, ≤ 4) | `1` | Licht |

### `himmelsthron`

Goldener Thron (2.4 m breit, Sitz auf 1.25 m) mit hohen Beinen – darunter kann sich jemand verstecken. Ursprung = Boden, schaut nach +Z. · Größe ≈ 3.6 m · Halten: mit einer Hand · Aliase: `heaven_throne`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `polster` | Farbe | `#c8323a` | Polster |

### `himmelszwoelf`

Die zwölf Sternengötter schauen im Halbkreis vom Himmel herunter (Blick +Z und nach unten), jeder mit anderem Kopfschmuck. Ursprung = Mitte des Bogens. „oeffnen“ 0→1 = sie werden nacheinander geheilt und leuchten golden; „wirkung“ kommen = sie schieben sich ins Bild. · Größe ≈ 20 m · Halten: mit einer Hand · Aliase: `twelve_gods`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 1, ≤ 12) | `12` | wie viele |
| `radius` | Zahl (≥ 1, ≤ 60) | `11` | Radius des Bogens (m) |
| `hoehe` | Zahl (≥ 0.5, ≤ 20) | `5` | Größe eines Gottes (m) |
| `laune` | `boese` \\| `ernst` \\| `traurig` \\| `froh` | `ernst` | Gesicht |
| `loecher` | Zahl (≥ 0, ≤ 1) | `0` | Löcher |
| `wirkung` | `heilen` \\| `kommen` | `heilen` | was „oeffnen“ macht |
| `neigung` | Zahl (≥ -60, ≤ 90) | `24` | nach unten schauen (Grad) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `hoatzinkram`

Kram für das Stinkvogel-Küken: klammern (Verkaufsstand mit Riesen-Wäscheklammer, schrift), geld (Münzberg, glitzert), gestank (grüne Stinkwolken mit Fliegen), ei (Riesen-Ei mit Flecken; offen = wackelt, bricht auf, grüne Augen schauen heraus), schatten (riesiger dunkler Zackenschatten, steht senkrecht; offen = kommt näher), platsch (Wasserfontäne, offen 0 bis 1), blaetter (Blätterhaufen). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `stinkbird_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `klammern` \\| `geld` \\| `gestank` \\| `ei` \\| `schatten` \\| `platsch` \\| `blaetter` | `klammern` | was |
| `schrift` | Text | `NOSE CLIPS\|5 COINS` | Text, Zeilen mit \| |

### `holzkiste`

Holzkiste mit Querlatten. · Größe ≈ 0.6 m · Halten: mit beiden Händen · Aliase: `kiste`, `crate`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `kante` | Zahl (≥ 0.2, ≤ 2) | `0.6` | Kantenlänge in m |

### `hundeauge`

Riesige Nahaufnahme eines Hundeauges (6 × 10 m Wand aus Fell-Würfeln, Auge Mitte (0,5,0), Blick +Z). In der Pupille spiegelt sich ein Mensch; oeffnen = daneben taucht die lange Gestalt mit Hut auf (Augen glimmen). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `dog_eye`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `fell` | Farbe | `#8a5a34` | Fellfarbe |

### `hundeball`

Roter Gummiball mit weißem Streifen (Ø ≈ 0.2 m) – zum Werfen, Fangen, allein im Gras liegen. · Größe ≈ 0.2 m · Halten: mit einer Hand · Aliase: `gummiball`, `roter_ball`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e3261f` | Ball |
| `streifen` | Farbe | `#ffffff` | Streifen |
| `radius` | Zahl (≥ 0.04, ≤ 1) | `0.1` | Radius in m |

### `hundefoto`

Sofortbild (0.2 × 0.24 m) von Buddy, dem golden-braunen Klötzchen-Welpen mit rotem Halsband – zum Halten; das Bild zeigt nach vorn (zum Zuschauer) oder zur haltenden Figur. · Größe ≈ 0.25 m · Halten: mit einer Hand · Aliase: `foto_buddy`, `sofortbild`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `zeigt` | `vorne` \\| `figur` | `vorne` | Bild zeigt nach vorn (zum Zuschauer) oder zur haltenden Figur |
| `rahmen` | Farbe | `#fbfaf5` | weißer Rand |

### `hundertaug`

Der Nachtwächter-Riese: moosiger Steinturm auf zwei Beinen (9 m breit, 15 m hoch, Blick +Z) mit genau 100 Augen in 10 Reihen, Laternenhut, zwei Armen und kleinem Mund. wach = offene Augen am Anfang, wach_bis = nach dem Öffnen (oeffnen 0…1 geht von wach zu wach_bis); bewegt = was oeffnen tut: augen, hocke (setzt sich fast), nick. Das letzte offene Auge sitzt bei (0.42, 9.6). Zwischen den Füßen ist Platz für die gaehntuer (3.4 m). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `argus_giant`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `wach` | Zahl (≥ 0, ≤ 100) | `100` | offene Augen am Anfang |
| `wach_bis` | Zahl (≥ 0, ≤ 100) | `100` | offene Augen nach dem Öffnen |
| `bewegt` | `augen` \\| `hocke` \\| `nick` | `augen` | was oeffnen bewegt |
| `blick` | `vorn` \\| `unten` \\| `wild` \\| `links` \\| `rechts` | `unten` | Blickrichtung aller Augen |
| `wackeln` | Zahl (≥ 0, ≤ 1) | `0` | schwankt vor Müdigkeit |
| `schlaf` | true/false | `false` | schläft, atmet tief |
| `angst` | true/false | `false` | Pupillen klein und zittrig |
| `mund` | `ruhig` \\| `klein` \\| `gross` | `ruhig` | Mund |
| `glut` | Farbe | `#ffe9a8` | Augenlicht |

### `hungerkrone`

The Hungry Crown: lebende goldene Krone (3.2 m breit, 3.3 m hoch, Unterkante y 0, Blick +Z) mit fünf Trichterzacken, einem großen roten Auge und breitem Maul mit Kronenzacken-Zähnen, innen leuchtet es violett. oeffnen = Maul geht auf (bewegt maul) oder sie wächst/schrumpft auf das faktor-fache (bewegt groesse). miene hungrig\|boese\|satt\|traurig\|froh\|schlaeft; baby = Schnuller-Blick mit großem Auge ohne Zähne; schwebt = hüpft in der Luft. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `hungry_crown`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `hungrig` \\| `boese` \\| `satt` \\| `traurig` \\| `froh` \\| `schlaeft` | `hungrig` | Blick |
| `zaehne` | true/false | `true` | Zähne |
| `baby` | true/false | `false` | Baby |
| `schwebt` | true/false | `false` | schwebt |
| `bewegt` | `maul` \\| `groesse` | `maul` | was oeffnen bewegt |
| `faktor` | Zahl (≥ 0.05, ≤ 8) | `2` | Endgröße bei bewegt groesse |
| `maulweite` | Zahl (≥ 0, ≤ 1) | `0.35` | Maul bei bewegt groesse |
| `iris` | Farbe | `#ff2a4a` | Iris |
| `rand` | Farbe | `#ff3aa0` | Neonrand |

### `hut_lose`

einzelner Hut zum Fliegen, Fallen oder Halten: Kappe, Sonnenhut, Holzdeckel oder kleine Schale · Größe ≈ 0.5 m · Halten: mit einer Hand · Aliase: `loose_hat`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `kappe` \\| `sonnenhut` \\| `deckel` \\| `schale` | `kappe` | was |
| `farbe` | Farbe | `#ff8a1f` | Farbe / Band |
| `mass` | Zahl (≥ 0.3, ≤ 3) | `1` | Größe |

### `igelkram`

Kleinkram für die Igel-Stadt: waesche (zwei Riesenstacheln mit Wäscheleine), rad (Fahrrad am Stachel), haken (Riesenstachel mit Haken oben, daran kann jemand hängen: Figur bei y 1.0), ballons (fünf Ballons; oeffnen = platzen nacheinander), minze (Riesenblatt), socke (stinkende Riesensocke), schaum (Schaumberg; schrift = Farbe z. B. #b8f8d8), wanne (Badewanne, in der jemand sitzen kann, Sitzhöhe .5), gedicht (Blatt mit Gedicht), megafon (oeffnen = Schallringe), flut (Wasser steigt, oeffnen), kalender (Blatt mit schrift), torte (Hochzeitstorte klein), stamm (nur ein Holzstamm mit Zettel LOG). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `hedgehog_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `waesche` \\| `rad` \\| `haken` \\| `ballons` \\| `minze` \\| `socke` \\| `schaum` \\| `wanne` \\| `gedicht` \\| `megafon` \\| `flut` \\| `kalender` \\| `torte` \\| `stamm` | `waesche` | was |
| `schrift` | Text | `#ffffff` | Aufschrift oder Farbe |

### `inselkarte`

Alte Pergament-Karte mit Meer, Insel, roter Punktlinie und großem rotem X, Vorderseite +Z. Effekt „oeffnen“ 0→1 = sie rollt sich auf und das X erscheint. · Größe ≈ 0.7 m · Halten: mit beiden Händen · Aliase: `island_map`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | aufgerollt |

### `jahresschreck`

Lustiges Pech-Monster fürs neue Jahr (3–3.6 m hoch, Blick +Z): art grippe (grüner Stachelball mit Thermometer), hausaufgaben (Papierberg mit Bleistift-Armen), montag (Kalenderblatt mit Zähnen), klecks (Tropfen in eigener farbe). oeffnen = wird eingesaugt: schrumpft, dreht sich und verschwindet. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `year_monster`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `grippe` \\| `hausaufgaben` \\| `montag` \\| `klecks` | `grippe` | Sorte |
| `farbe` | Farbe | `#ff7a3a` | Farbe des Klecks |

### `kaeferkram`

Kleinkram für die Käfer-Stadt: preis (Schild; schrift, \| = neue Zeile; dampf = grüne Wolken), dusche (rollende Dusche mit Tropfen, Mitte frei), foto (Sofortbild vom Himmel mit Milchstraße; oeffnen = entwickelt sich), karte (Tafel: Kugel fährt im Kreis), kuh (Kuh; oeffnen = winkt), loch (Loch mit Schaufel und Gestank), schoko (riesige Schokoladentafel), plakat (WANTED mit Käfer in orangen Turnschuhen), busse (sechs Busse an einem Seil), popcorn (Popcornmaschine), zug (kleiner Zug fährt durchs Bild; oeffnen = wird überholt), halb (zerbrochene Kugel mit Baby darin; krippe = Gitter, essen = Baby kaut mit Löffeln; oeffnen = geht auf), baby (nur das Baby), schuhe (die orangen Turnschuhe, scharren verlegen). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `beetle_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `preis` \\| `dusche` \\| `foto` \\| `karte` \\| `kuh` \\| `loch` \\| `schoko` \\| `plakat` \\| `busse` \\| `popcorn` \\| `zug` \\| `halb` \\| `baby` \\| `schuhe` | `preis` | was |
| `dampf` | true/false | `false` | grüne Wolken |
| `krippe` | true/false | `false` | Gitterbett |
| `essen` | true/false | `false` | Baby kaut |
| `schrift` | Text | `DO NOT SMELL` | Aufschrift, \| = neue Zeile |

### `kaengurukram`

Kleinkram für die Känguru-Stadt (Ursprung unten): fruehstueck (Tisch 1.5 m, Teller, Ei, Toast und Tasse schweben jede Sekunde hoch), pizza (liegt, 1.3 m), pantoffeln (rosa Plüsch, 1.2 m), foto (Familienfoto im Rahmen 2 × 1.6 m, großes und kleines Känguru; oeffnen = roter Kreis um das kleine mit der Stadt), decke (Berg aus Patchwork-Decke 5 m breit, atmet; oeffnen = hebt sich und zwei Augen schauen heraus), fuss (Riesenfuß 3 m, Sohle nach vorn), tasse (dampfender Tee 0.8 m), kleber (Tube GLUE 1.2 m), klebeteller (schiefer Teller mit Ei und Toast für auf den Kopf, 0.9 m, tropft gelb). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `kangaroo_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `fruehstueck` \\| `pizza` \\| `pantoffeln` \\| `foto` \\| `decke` \\| `fuss` \\| `tasse` \\| `kleber` \\| `klebeteller` | `fruehstueck` | was |

### `kamelkram`

Kleinkram für die Kamel-Stadt (Ursprung unten): zapfhahn (fellbrauner Buckel 2.2 m mit goldenem Hahn, Eimer darunter; oeffnen = Griff dreht, nur eine Staubwolke kommt), brotdose (Riesen-Brotdose 1.6 m, schrift vorn; oeffnen = Deckel geht auf: leer, eine Fliege kreist), abdruck (riesiger Kamel-Fußabdruck mit zwei Zehen, 3 m, dampft; schuh = roter Kinderschuh darin), karte (Holztafel 2.6 m mit Karte: Fußspuren laufen im Kreis um eine Oase; oeffnen zeichnet den Kreis, oase = Oase sichtbar), ski (zwei Ski im Boden mit Schild, schrift), berg (Größentafel mit Pfeil nach unten). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `camel_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `zapfhahn` \\| `brotdose` \\| `abdruck` \\| `karte` \\| `ski` | `zapfhahn` | was |
| `schuh` | true/false | `false` | Schuh im Abdruck |
| `oase` | true/false | `false` | Oase auf der Karte |
| `schrift` | Text | `LUNCH` | Aufschrift |

### `kartoffelberg`

Berg Kartoffeln (1.5 m hoch) mit Eimer voller Schalen davor. oeffnen = Kartoffeln kullern nach vorn. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `potato_pile`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `kartoffelkoenig`

Don Crispo: knubbeliger Kartoffelkönig (2.2 m breit, 3 m hoch, Blick +Z) mit Krone aus Pommes, Zwirbelbart, violettem Umhang und Faust-Armen. oeffnen = brüllt (Mund auf). miene, arme; stumm = Mund ohne Ton. Als Riese: groesse 4–5. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `don_crispo`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `stolz` \\| `wuetend` \\| `entsetzt` \\| `froh` | `stolz` | Gesicht |
| `arme` | `haengen` \\| `hoch` \\| `stoss` \\| `huefte` | `huefte` | Armhaltung |
| `stampfen` | true/false | `false` | stampft |
| `schweben` | true/false | `false` | zappelt in der Luft |
| `glut` | Zahl (≥ 0, ≤ 1) | `0` | leuchtende Pommeskrone |
| `bewegt` | `maul` \\| `groesse` | `maul` | was oeffnen bewegt |
| `faktor` | Zahl (≥ 0.05, ≤ 8) | `3` | Endgröße bei bewegt groesse (1 = wie am Anfang) |

### `karton`

Pappkarton mit Klappen (öffnet mit „oeffnen“). · Größe ≈ 0.5 m · Halten: mit beiden Händen · Aliase: `umzugskarton`, `box`, `pappkarton`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `masse` | [x, y, z] | `[0.5,0.4,0.4]` | Breite, Höhe, Tiefe in m |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand: 0 = zu, 1 = offen (animiert: Effekt „oeffnen“) |

### `kassenbon`

Ellenlanger Kassenbon mit fetter Summe (Pointe: „Bezahlt hat Papa“). · Größe ≈ 0.9 m · Halten: mit einer Hand · Aliase: `quittung`, `rechnung`, `receipt`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `summe` | Text (≤ 14 Zeichen) | `999,99 €` | Summe unten auf dem Bon |
| `laenge` | Zahl (≥ 0.2, ≤ 3) | `0.9` | Länge in m |

### `kinokrabbe`

Rote Krabbe (2.4 m breit, 1.7 m hoch, steht bei y 0, Blick +Z) im roten Kinosessel mit Popcorn-Eimer; brille = 3D-Brille, spirale = hypnotisierte Augen. oeffnen = stopft sich Popcorn in den Mund. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `cinema_crab`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `sessel` | true/false | `true` | sitzt im Kinosessel |
| `brille` | true/false | `false` | 3D-Brille |
| `spirale` | true/false | `true` | Spiral-Augen |
| `bart` | true/false | `false` | langer weißer Bart (sitzt schon ewig da) |

### `kloesschenregen`

Heiße Hackbällchen regnen vom Himmel und springen am Boden; oeffnen 0→1 = einmaliger Schauer über weite Meter. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `meatball_rain`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `weite` | Zahl (≥ 1, ≤ 14) | `7` | Breite |
| `menge` | ganze Zahl (≥ 5, ≤ 120) | `60` | Anzahl |
| `gross` | Zahl (≥ 0.2, ≤ 2) | `0.6` | Größe |

### `klopfstock`

Kurzer Bambusstock zum Kopfklopfen („BONK“): in der Hand steht er neben dem Körper und schwingt mit dem Arm mit (Aktion „hau_drauf“). · Größe ≈ 1 m · Halten: mit einer Hand · Aliase: `bonk_stick`, `bambusstock`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `laenge` | Zahl (≥ 0.2, ≤ 4) | `0.95` | Länge (m) |
| `dicke` | Zahl (≥ 0.3, ≤ 5) | `1` | Dicke |
| `farbe` | Farbe | `#c9a24a` | Bambus |

### `klotzberg`

Berg aus großen Klötzen mit Schneekappe (Ursprung = Bodenmitte). Zerfällt mit dem Effekt „wuerfel_zerfall“ (objekt). · Größe ≈ 20 m · Halten: mit beiden Händen · Aliase: `block_mountain`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 0.5, ≤ 200) | `22` | Höhe (m) |
| `radius` | Zahl (≥ 0.5, ≤ 200) | `17` | Radius am Boden (m) |
| `stein` | Farbe | `#6f7f9c` | Steinfarbe |
| `schnee` | Farbe | `#f4f8ff` | Schneefarbe |

### `knochengerippe`

Klotziges Gerippe (1.8 m) mit glühenden Augen, blickt nach +Z; trägt Haare/Tuch der Verkleidung. „oeffnen“ 0 = Kiefer zu, 1 = Kiefer weit auf und Arme greifen nach vorn. Klappert von selbst. · Größe ≈ 1.8 m · Halten: mit beiden Händen · Aliase: `white_bone_spirit`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `haar` | `lang` \\| `dutt` \\| `bart` \\| `keins` | `lang` | Rest der Verkleidung |
| `haarfarbe` | Farbe | `#241c22` | Haarfarbe |
| `tuch` | Farbe | `#e58ab0` | Rockfarbe |
| `augen` | Farbe | `#b04aff` | Augenglut |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | greift zu |
| `tempo` | Zahl (≥ 0, ≤ 4) | `1` | wie stark es klappert |

### `knochensack`

Alter Sack voller Knochen mit Totenkopf (1.5 m hoch, Blick +Z). oeffnen = Knochen und Schädel schieben sich klappernd oben heraus. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `bone_sack`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `knotenbeutel`

Riesiger Leder-Proviantbeutel (2.4 m) mit einem absurd dicken Knoten. oeffnen = am Knoten wird gezerrt (der Beutel wackelt und dehnt sich, der Knoten hält). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `knotted_bag`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#a8713d` | Leder |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | wie stark gezerrt wird |

### `koenigsschloss`

Schloss des Königs der lautesten Stadt (15 m breit, 14 m hoch, Blick +Z): violette Mauern, vier Türme mit goldenen Trichterdächern, Wimpel mit Briefzeichen, großes Tor. oeffnen = Tor schwingt auf, warmes Licht fällt heraus, Fenster gehen an. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `loud_castle`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `koffer`

Rollkoffer mit Griff. · Größe ≈ 0.78 m · Halten: mit einer Hand · Aliase: `suitcase`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#2f6fdb` |  |

### `koffer_auge`

Ein Auge mit Hut, zwei Beinchen und Koffer (2.4 m hoch, Füße bei y 0, Blick +Z). oeffnen = dreht sich um und geht (Beine laufen); mit bewegen verbinden. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `suitcase_eye`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `wach` \\| `froh` \\| `angst` \\| `streng` \\| `muede` | `wach` | Blick |
| `geht` | true/false | `false` | Beine laufen immer |
| `dreht` | Zahl (≥ -180, ≤ 180) | `90` | Drehung beim Gehen (Grad) |

### `kolikram`

Kleinkram für die Kolibri-Stadt: hut (Opas riesiger roter Hut mit Poliertuch), testament (Papierrolle; schrift), socke, shake (wackelnder Milchshake; oeffnen = läuft über), bus (Schulbus fährt rückwärts herein; oeffnen), herz (Herz-Monitor; schrift = Zahl, flott = Tempo des Herzens), zucker (Berg aus Bonbons; oeffnen = wächst), haus (Haus wechselt elfmal die Farbe), karte (Tafel: Vogel fliegt im Kreis), mint (uraltes Bonbon mit Spinnweben auf Kissen), schnabel (schlafender Riesenkopf, Bonbons rollen den Schnabel hinunter; wach = Augen auf), zunge (Schnabel leckt blitzschnell in roter Blüte), kalender (TUESDAY, Blätter fliegen; oeffnen), rotes (Ampel, Tomate, Ball), kuchen (FREE CAKE). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `hummingbird_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `hut` \\| `testament` \\| `socke` \\| `shake` \\| `bus` \\| `herz` \\| `zucker` \\| `haus` \\| `karte` \\| `mint` \\| `schnabel` \\| `zunge` \\| `kalender` \\| `rotes` \\| `kuchen` | `hut` | was |
| `flott` | Zahl (≥ 0, ≤ 12) | `6` | Herztempo |
| `wach` | true/false | `false` | Augen auf |
| `schrift` | Text | `LAST WILL` | Aufschrift, \| = neue Zeile |

### `kommode`

Kommode mit Schubladen (klein = Nachttisch über „groesse“). · Größe ≈ 0.9 m · Halten: mit beiden Händen · Aliase: `nachttisch`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f2e6d0` |  |

### `kopfzahl`

Leuchtende Zahl, die über einem Kopf schwebt (an: „figur.kopf“, schaut immer zur Kamera). Feste Zahl mit „text“ oder Zähler: „von_zahl“ → „bis_zahl“ ab „start“ (Filmsekunde) in „dauer“ Sekunden; dabei wechselt die Farbe von „farbe“ zu „farbe2“ (bei festem Text nur, wenn „start“ > 0 ist). · Größe ≈ 0.5 m · Halten: mit einer Hand · Aliase: `number_above_head`, `level_zahl`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `text` | Text (≤ 24 Zeichen) | "" | fester Text (leer = Zähler) |
| `von_zahl` | Zahl (≥ -1000000000000, ≤ 1000000000000) | `0` | Zähler: Startzahl |
| `bis_zahl` | Zahl (≥ -1000000000000, ≤ 1000000000000) | `100` | Zähler: Endzahl |
| `start` | Zahl (≥ 0, ≤ 600) | `0` | Filmsekunde, ab der gezählt wird |
| `dauer` | Zahl (≥ 0, ≤ 60) | `1` | Zähldauer (s) |
| `farbe` | Farbe | `#ffd24a` | Farbe |
| `farbe2` | Farbe | `#ffd24a` | Farbe am Ende (Wechsel ab „start“) |
| `hoehe` | Zahl (≥ 0.05, ≤ 60) | `0.42` | Schrifthöhe (m) |
| `ueber` | Zahl (≥ -5, ≤ 80) | `0.62` | so weit über dem Kopf (m) |
| `wippen` | Zahl (≥ 0, ≤ 1) | `0.3` | sanftes Auf und Ab |
| `pochen` | Zahl (≥ 0, ≤ 1) | `0` | pulsiert (Gefahr) |
| `schein` | Zahl (≥ 0, ≤ 1) | `0.55` | Lichtschein |
| `vorn` | true/false | `false` | immer vor allem anderen zeichnen |

### `krabbenkram`

Kleinkram für die Krabben-Stadt: haken (Rückenstück mit Klett-Haken; ding alge\|schwamm\|opa\|oma fliegt beim Öffnen heran und klebt), schere (große Schere von oben; hebt beim Öffnen ding weg; runter = kommt leer herunter), heft (Modeheft: schrift, bild, klein = kleine Zeile), disco (neun Kugeln), fische (anzahl schaut; beim Öffnen fliehen alle), krake (orange Krake mit Sonnenbrille; rede, hoch = Arme hoch, opas = acht Opas auf den Armen, brille), hai (Hai mit bärtigem Opa als Hut), laden (Verkaufsstand, schrift), wal (Wal trägt unsere Krabbe als Hut, die Opa als Hut trägt), farbe (pinke Farbeimer mit Pinsel). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `crab_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `haken` \\| `schere` \\| `heft` \\| `disco` \\| `fische` \\| `krake` \\| `hai` \\| `laden` \\| `wal` \\| `farbe` | `haken` | was |
| `ding` | `alge` \\| `schwamm` \\| `opa` \\| `oma` \\| `schule` \\| `baeckerei` \\| `haus` \\| `nichts` | `alge` | was klebt oder hängt |
| `runter` | true/false | `false` | Schere kommt herunter |
| `rede` | true/false | `false` | spricht |
| `hoch` | true/false | `false` | Arme hoch |
| `opas` | true/false | `false` | acht Opas |
| `brille` | true/false | `true` | Sonnenbrille vor den Augen |
| `anzahl` | Zahl (≥ 1, ≤ 10) | `1` | wie viele Fische |
| `bild` | `stadt` \\| `opa` \\| `krabbe` | `stadt` | Titelbild |
| `schrift` | Text | `TOWNS\|ARE OUT` | Aufschrift, \| = neue Zeile |
| `klein` | Text | `NEXT: HATS!` | kleine Zeile |

### `kraehenkram`

Kram für die Krähen-Stadt: tuete (Pommestüte; offen = eine Pommes schwebt heraus), glas (alte Pommes unter Glasglocke auf rotem Kissen), klecks (weißer Klecks fällt auf den Schirm eines Opas; offen = Fall), opas (neun Leute mit Opa-Maske), hund (Hund mit Opa-Maske), schwarm (viele Krähen auf Stromleitungen starren nach vorn; offen = ploppen nacheinander auf), haus (Haus; offen = Dach hebt ab, Maskenopa schaut heraus), laster (Laster voller Pommes), kuehlschrank (offen = Tür geht auf, innen die Pommes unter Glas), geschenk (offen = Deckel fliegt, Pommes schwebt heraus), steckbrief (WANTED mit Opas Gesicht), steckkraehe (WANTED mit der Krähe), masken (Stapel Opa-Masken), tafel (Schild; schrift, \| = neue Zeile). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `crow_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `tuete` \\| `glas` \\| `klecks` \\| `opas` \\| `hund` \\| `schwarm` \\| `haus` \\| `laster` \\| `kuehlschrank` \\| `geschenk` \\| `steckbrief` \\| `steckkraehe` \\| `masken` \\| `tafel` | `tuete` | was |
| `schrift` | Text | `STILL MAD` | Aufschrift, \| = neue Zeile |

### `kragenkram`

Kram für die Kragen-Stadt: blatt (großes Blatt schaukelt herab), falter (Schmetterling), kopfueber (Opas Küche steht kopf: Opa mit Kochmütze hängt samt Stuhl und Tisch an der Decke, Suppe tropft), busch (raschelnder Busch, offen = geht auseinander), ring (Ringschachtel, offen = klappt auf), torte (Hochzeitstorte), schild (Ortsschild, schrift), megafon. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `frill_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `blatt` \\| `falter` \\| `kopfueber` \\| `busch` \\| `ring` \\| `torte` \\| `schild` \\| `megafon` | `blatt` | was |
| `schrift` | Text | `TOP\|TOWN` | Text, Zeilen mit \| |

### `kratzspuren`

Drei bis fünf tiefe Kratzer im Fels, die mit „oeffnen“ von oben nach unten entstehen (dunkel, innen mit Glut). Ursprung = Mitte, schaut nach +Z, dicht vor eine Wand setzen. · Größe ≈ 0.8 m · Halten: mit einer Hand · Aliase: `claw_marks`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 2, ≤ 6) | `4` | Anzahl Kratzer |
| `glut` | Farbe | `#ff9a3a` | Glut in der Tiefe |
| `leuchten` | Zahl (≥ 0, ≤ 1) | `0.5` | Stärke der Glut |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 = nichts, 1 = ganz |

### `kriegsfahne`

Hohe goldene Stange (4.2 m) mit wehender Fahne und Text (bis 3 Zeilen, „\|“ trennt), z. B. „EQUAL TO\|HEAVEN“. · Größe ≈ 4.2 m · Halten: mit einer Hand · Aliase: `war_flag`, `banner_text`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `text` | Text (≤ 48 Zeichen) | `EQUAL TO\|HEAVEN` | Text, „\|“ = neue Zeile |
| `farbe` | Farbe | `#d62f28` | Fahne |
| `textfarbe` | Farbe | `#ffe27a` | Schrift |
| `breite` | Zahl (≥ 0.8, ≤ 4) | `2.3` | Fahnenbreite |
| `hoehe` | Zahl (≥ 0.6, ≤ 3) | `1.5` | Fahnenhöhe |
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | Schrift: 0 = leer, 1 = fertig – mit „oeffnen“ wird sie von links nach rechts gemalt |

### `kronberge`

Goldene Berge im Halbkreis um die Stadt (Radius 26 m, bis 24 m hoch, Mitte im Ursprung, offen nach +Z) – in Wahrheit die Zacken einer riesigen Krone. oeffnen = in jedem Berg geht ein riesiges Auge auf. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `crown_mountains`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `radius` | Zahl (≥ 12, ≤ 40) | `26` | Radius |
| `rand` | Farbe | `#ffb02a` | Leuchtkante |
| `iris` | Farbe | `#ff2a4a` | Iris |

### `kuchen`

Geburtstagskuchen mit Zuckerguss und brennenden Kerzen. · Größe ≈ 0.5 m · Halten: mit beiden Händen · Aliase: `torte`, `cake`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `rosa` | Zuckerguss |
| `teig` | Farbe | `#f3d9a4` |  |
| `kerzen` | ganze Zahl (≥ 0, ≤ 9) | `3` |  |
| `stockwerke` | ganze Zahl (≥ 1, ≤ 3) | `2` |  |

### `kuehlschrank`

Runder Retro-Kühlschrank mit Tür, Fächern und Licht innen – Inhalt Essen, Eis oder leer; Tür öffnet mit dem Effekt „oeffnen“. · Größe ≈ 1.8 m · Halten: mit beiden Händen · Aliase: `fridge`, `kuehli`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e9f1f4` | Gehäuse |
| `griff` | Farbe | `#c8ccd4` | Griff |
| `inhalt` | `essen` \\| `eis` \\| `leer` | `essen` | was drin ist |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand: 0 = zu, 1 = ganz offen (animiert öffnen: Effekt „oeffnen“) |

### `lagerfeuer`

Lagerfeuer aus Holzscheiten im Steinkreis mit kantigen Flammen (bewegt) und warmem, flackerndem Licht. Ursprung = Boden. · Größe ≈ 0.9 m · Halten: mit einer Hand · Aliase: `campfire`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `staerke` | Zahl (≥ 0, ≤ 2) | `1` | Größe der Flammen |
| `licht` | Zahl (≥ 0, ≤ 3) | `1` | Stärke des Lichts |

### `lampenhand`

Block-Hand hält ein Handy mit eingeschalteter Lampe (Ich-Sicht, Unterarm kommt von unten vorn; Ursprung = Handy-Mitte, 0.5 m hoch, Rückseite mit Lampe zur Kamera +Z). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `phone_light_hand`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `haut` | Farbe | `#c98e64` | Hautfarbe |
| `aermel` | Farbe | `#2f6f8a` | Ärmel |

### `langhand`

Eine einzelne lange, blasse Hand mit Klötzchen-Fingern in einem geflickten Ärmel, hängt von oben ins Bild (Ursprung = Spitze des Zeigefingers, Arm geht nach oben). Für Großaufnahmen: mit dem Effekt „bewegen“ hereinführen; „oeffnen“ 0→1 = die Finger krümmen sich. · Größe ≈ 0.9 m · Halten: mit beiden Händen · Aliase: `long_hand`, `pfeiferhand`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `aermel` | Farbe | `#41365a` | Ärmelfarbe |
| `haut` | Farbe | `#cbc4bb` | Farbe der Finger |
| `arm` | Zahl (≥ 0.2, ≤ 6) | `2.2` | Länge des Ärmels nach oben (m) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand (1 = gekrümmt) |

### `langkatze`

Gelangweilte graue Riesen-Katze (sitzt nicht, steht seitlich, Kopf links nach vorn, 2.6 m lang). oeffnen = sie wird am Bauch hochgezogen: der Körper wird zum immer höheren Bogen, alle Pfoten bleiben unten; ab 0.85 hebt sich EINE Pfote. „schuppen“ = am Schwanz blitzen Schlangenschuppen (Hinweis). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `long_cat`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#8b93a3` | Fell |
| `schuppen` | true/false | `false` | Schuppen am Schwanz |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | wie hoch sie gezogen wird |

### `laptop`

Aufgeklappter Laptop mit eigenem Bildschirmtext. · Größe ≈ 0.36 m · Halten: mit beiden Händen · Aliase: `notebook_pc`, `computer`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `text` | Text (≤ 40 Zeichen) | "" | Text auf dem Bildschirm |
| `farbe` | Farbe | `#c8ccd4` | Gehäuse |
| `bildschirm` | Farbe | `#3ec1d3` |  |

### `laubenkram`

Kram für die Laubenvogel-Stadt: eimer (drei blaue Eimer), auto (blaues Polizeiauto mit Blaulicht), sessel (blauer Sessel mit winkender Mama), himmel (zusammengefalteter Himmel), wal (blauer Wal), sammlung (alles nebeneinander), kuchen (Heidelbeerkuchen; offen = wird aufgegessen; kirsche = rot), farbe (gelber Farbeimer mit Klecksen; rot), tasche (rosa Handtasche der Dame, unser Planet schaut heraus; offen = sinkt hinein), tafel (Schild; schrift, \| = neue Zeile). offen hebt eimer/auto/sessel in die Luft. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `bowerbird_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `eimer` \\| `auto` \\| `sessel` \\| `himmel` \\| `wal` \\| `sammlung` \\| `kuchen` \\| `farbe` \\| `tasche` \\| `tafel` | `eimer` | was |
| `rot` | true/false | `false` | Kirschkuchen bzw. rote Farbe |
| `schrift` | Text | `NOTHING BLUE HERE` | Aufschrift, \| = neue Zeile |

### `lautkrone`

Die Krone der Lautesten: goldener Reif, dessen fünf Zacken kleine Trichter sind (0.9 m breit), dreht sich langsam. oeffnen = hüpft. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `crown_of_loud`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `dreht` | true/false | `true` | dreht sich |

### `lebens_abfluss`

Rundes Waschbecken (3.4 m) mit Abfluss, leicht zur Kamera geneigt; das Wasser strudelt, Schaum dreht sich hinein. oeffnen = Strudel wird stärker und der Schaum verschwindet. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `sink_drain`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wasser` | Farbe | `#7fd4f7` | Wasser |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | wie viel Schaum schon weg ist |

### `lebens_absperrband`

Gelb-schwarzes Absperrband zwischen zwei Gabeln (Ursprung = Boden Mitte), flattert leicht. · Größe ≈ 3 m · Halten: mit beiden Händen · Aliase: `crime_tape`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `text` | Text (≤ 80 Zeichen) | `CRIME SCENE` | Schrift |
| `breite` | Zahl (≥ 0.5, ≤ 12) | `4` | Breite (m) |
| `hoehe` | Zahl (≥ 0.1, ≤ 4) | `0.75` | Höhe des Bands (m) |

### `lebens_anschluss`

Riesenblick in die Ladebuchse eines Handys (Öffnung zeigt nach +Z, Ursprung = Mitte der Öffnung): Metallrahmen, goldene Kontakte, dunkler Tunnel. „oeffnen“ 0..1 lässt Reiskörner und Staub hineinrutschen, „wasser“ = Tropfen an den Wänden. · Größe ≈ 3 m · Halten: mit beiden Händen · Aliase: `charging_port`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `wasser` | true/false | `false` | nasse Wände |
| `rahmen` | Farbe | `#aeb6c4` | Rahmen |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand (0 = sauber, 1 = voller Krümel) |

### `lebens_autositz`

Autositz von vorn (Sitzfläche y 0.72, z 0.2) mit Gurt, dahinter Rückfenster mit greller Sonne und Dachhimmel; breit genug als ganzer Hintergrund (7 m). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `hot_car_seat`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#2f9fb0` | Sitz |
| `innen` | Farbe | `#e8c79a` | Verkleidung |
| `gurt` | true/false | `true` | Gurt |

### `lebens_baumstaender`

Großer Christbaumständer (2.4 m breit, Nahaufnahme): rote Schale mit Schrauben, dicker Stamm, untere Zweige. oeffnen = Wasser steigt in der Schale (0 leer, 1 voll). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `tree_stand`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#d8392f` | Schale |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Wasserstand |
| `trocken` | true/false | `false` | braune Zweige, Nadeln und Spinnennetz in der Schale |

### `lebens_beweiswand`

Beweisfoto riesengroß (Ursprung = Mitte, Bild nach +Z): drei matschige Früchte – und neben jeder steht dieselbe Banane. „oeffnen“ 0..1 zeichnet rote Kreise und Pfeile um die Banane. · Größe ≈ 2.4 m · Halten: mit beiden Händen · Aliase: `evidence_board`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `breite` | Zahl (≥ 0.3, ≤ 8) | `2.4` | Breite (m) |
| `text` | Text (≤ 80 Zeichen) | `LAST NIGHT, 3 AM` | Unterschrift |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `lebens_blase`

Durchsichtige blaue Schutzblase um ein Ding (Ursprung = Mitte). „oeffnen“ 0..0.8 lässt Risse wachsen, ab 0.85 platzt sie in Scherben auseinander. · Größe ≈ 2 m · Halten: mit beiden Händen · Aliase: `water_shield`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `radius` | Zahl (≥ 0.2, ≤ 8) | `0.95` | Radius (m) |
| `farbe` | Farbe | `#5ec2ff` | Farbe |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `lebens_brett`

Große Holzwand (5.6 × 4.6 m, Vorderseite +Z bei z = 0) mit Fuge und Bohrloch, in der die Schraube steckt. loch = Mitte des Bohrlochs (Höhe). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_plank`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#d99a55` | Holz |
| `maser` | Farbe | `#9c5a26` | Maserung |
| `loch` | Zahl (≥ 0, ≤ 4) | `1.6` | Höhe des Bohrlochs |

### `lebens_eisbeutel`

Hellblauer Eisbeutel mit Schraubdeckel und Eiswürfeln darunter, etwa 1 m breit (Ursprung = Unterkante). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `ice_bag`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#7cc8ff` | Beutel |

### `lebens_faeden`

Frottee ganz nah: Schlaufen wie ein weicher Wald. oeffnen = Weichspüler-Film überzieht die Fäden von links nach rechts, „tropfen“ = oben: mit Film perlen sie ab, ohne Film verschwinden sie. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `towel_threads`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#4fc3c8` | Frottee |
| `film` | Farbe | `#ffc2de` | Farbe des Films |
| `tropfen` | true/false | `false` | Wassertropfen fallen darauf |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | wie weit der Film die Fäden bedeckt |

### `lebens_foen`

Riesiger Föhn (Ursprung = Düse, bläst nach +Z): glühende Düse, orange Hitzewellen, Griff nach unten. · Größe ≈ 2 m · Halten: mit einer Hand · Aliase: `hair_dryer`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ff5fa2` | Gehäuse |
| `heiss` | true/false | `true` | bläst heiße Luft |
| `weite` | Zahl (≥ 0.5, ≤ 10) | `2.6` | Reichweite der Hitze (m) |
| `kipp` | Zahl (≥ -180, ≤ 180) | `0` | kippen (Grad, + = Düse nach unten) |

### `lebens_foto`

Sofortbild als Beweisfoto: nachts um 3 im Kühlschranklicht mit riesigem Käse erwischt (gezeichnet), darunter Schrift. Ursprung = Mitte, Bild nach +Z. · Größe ≈ 0.6 m · Halten: mit einer Hand · Aliase: `evidence_photo`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `text` | Text (≤ 14 Zeichen) | `3:07 AM` | Unterschrift |
| `breite` | Zahl (≥ 0.05, ≤ 6) | `0.6` | Breite (m) |
| `haut` | Farbe | `#f0c49c` | Haut |
| `haare` | Farbe | `#5a3920` | Haare |
| `hemd` | Farbe | `#2f6fdb` | Hemd |

### `lebens_futter`

Roter Futterstoff-Zipfel, 1.6 m lang, hängt nach rechts (+X) aus dem Mund des Schiebers (Ursprung = Mund). oeffnen zieht ihn straff. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `stuck_lining`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e0363f` | Stoff |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 schlaff, 1 straff |

### `lebens_gas`

Grün-gelbes Reife-Gas als kleine freche Geister-Wölkchen mit Gesicht; steigen auf und schweben nach „zug“. „oeffnen“ 0..1 = wie viele. · Größe ≈ 1.4 m · Halten: mit beiden Händen · Aliase: `ghost_gas`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#b9f03a` | Gas |
| `anzahl` | Zahl (≥ 1, ≤ 12) | `6` | Wölkchen |
| `weite` | Zahl (≥ 0.2, ≤ 8) | `2.2` | wie weit (m) |
| `hoehe` | Zahl (≥ 0.1, ≤ 4) | `1` | wie hoch |
| `zug` | Zahl (≥ -180, ≤ 180) | `0` | 0 = nach rechts (+X), 90 = nach hinten, 180 = nach links |
| `beide` | true/false | `false` | nach beiden Seiten |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `lebens_giesskanne`

Runde Trickfilm-Gießkanne (0.9 m, Tülle nach links). oeffnen = sie kippt nach links und gießt einen Wasserstrahl. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `cartoon_watering_can`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffb52e` | Kanne |
| `strahl` | Zahl (≥ 0.2, ≤ 4) | `1.1` | Länge des Wasserstrahls (m) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 gerade, 1 gießt |

### `lebens_hahn`

Riesiger Wasserhahn (Ursprung = Auslauf, Strahl nach unten). „oeffnen“ dreht auf; „farbe“ des Wassers (blau = kalt, warm = orange Griff). · Größe ≈ 2 m · Halten: mit beiden Händen · Aliase: `giant_tap`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#8fd4ff` | Wasser |
| `griff` | Farbe | `#2f7fe0` | Griff |
| `fall` | Zahl (≥ 0.1, ≤ 12) | `2` | Strahllänge (m) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `lebens_haken`

Bananen-Ständer aus Holz mit Metallhaken (Ursprung = Boden Mitte; Hakenspitze bei x 0, y = hoehe). · Größe ≈ 2.4 m · Halten: mit beiden Händen · Aliase: `banana_hanger`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 0.4, ≤ 6) | `2.1` | Höhe des Hakens (m) |
| `holz` | Farbe | `#c98f55` | Holz |

### `lebens_hand`

Riesige runde Trickfilm-Hand des Zuschauers mit Ärmel. „flach“ = Handfläche nach oben (Finger nach hinten, Arm kommt von der Kamera), „halten“ = umgreift ein stehendes Handy (Ursprung = Mitte des Geräts, Arm nach unten), „greifen“ = kommt von oben (Ursprung = zwischen den Fingerspitzen, Arm nach oben), „zeigen“ = Zeigefinger nach unten. „oeffnen“ schließt die Finger (1 = zu). · Größe ≈ 1.2 m · Halten: mit beiden Händen · Aliase: `giant_hand`, `deine_hand`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `haltung` | `flach` \\| `halten` \\| `greifen` \\| `zeigen` | `flach` | Haltung |
| `haut` | Farbe | `#f0c49c` | Hautfarbe |
| `aermel` | Farbe | `#2f6fdb` | Ärmel |
| `buendchen` | Farbe | `#ffffff` | Bündchen |
| `arm` | Zahl (≥ 0.3, ≤ 14) | `3` | Länge des Ärmels (m) |
| `links` | true/false | `false` | linke Hand (gespiegelt) |
| `kipp` | Zahl (≥ -180, ≤ 180) | `0` | um die Querachse kippen (Grad) |
| `roll` | Zahl (≥ -180, ≤ 180) | `0` | zur Seite rollen (Grad) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand: 0 = offen, 1 = Finger zu |

### `lebens_haube`

Durchsichtige Mikrowellen-Haube mit Griff und Lüftungsschlitzen (Radius 1.5, Höhe 1.9 m; Ursprung = Rand unten). oeffnen = sie kippt schräg, ein Spalt für den Dampf bleibt offen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `microwave_cover`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 zu, 1 schräg mit Spalt |
| `farbe` | Farbe | `#ff7f6a` | Rand und Griff |

### `lebens_kabel`

Ladestecker (Ursprung = Spitze, zeigt nach +Y) mit Kabel, das nach unten weghängt und leicht schwingt; „funken“ = kleine gelbe Funken an der Spitze. · Größe ≈ 1 m · Halten: mit einer Hand · Aliase: `charging_cable`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f7f7f2` | Stecker und Kabel |
| `laenge` | Zahl (≥ 0.5, ≤ 12) | `4` | Kabellänge (m) |
| `funken` | true/false | `false` | Funken an der Spitze |
| `roll` | Zahl (≥ -180, ≤ 180) | `0` | zur Seite rollen (Grad) |
| `kipp` | Zahl (≥ -180, ≤ 180) | `0` | nach vorn/hinten kippen (Grad) |

### `lebens_kabelrolle`

Ladekabel auf dem Tisch (1.6 m): 0 = wirrer Knoten, 1 = sauber in großen Schlaufen aufgerollt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `cable_coil`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f4f6fa` | Kabel |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 Knoten, 1 aufgerollt |

### `lebens_kabelschnitt`

Kabel von innen (2.6 m breit, Nahaufnahme): aufgeschnittene Hülle, darin glänzende Kupferdrähte. oeffnen = die Drähte reißen einer nach dem anderen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `inside_cable`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f4f6fa` | Hülle |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | gerissen |

### `lebens_kaese`

Käse-Ecke mit Löchern (Ursprung = Mitte); „biss“ = angebissen. · Größe ≈ 0.5 m · Halten: mit beiden Händen · Aliase: `giant_cheese`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffc83d` | Käse |
| `biss` | true/false | `false` | angebissen |
| `laenge` | Zahl (≥ 0.1, ≤ 5) | `0.5` | Länge (m) |

### `lebens_kanne`

Dampfender Wasserkessel (Ursprung = Griff oben, Tülle nach +X). „oeffnen“ 0..1 kippt ihn und gießt einen Strahl kochendes Wasser („fall“ = Fallhöhe). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `pouring_kettle`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e0403a` | Kessel |
| `fall` | Zahl (≥ 0, ≤ 12) | `0.6` | Länge des Wasserstrahls (m) |
| `dampf` | true/false | `true` | Dampf aus der Tülle |
| `spiegeln` | true/false | `false` | Tülle nach −X |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `lebens_kissen`

Großes weiches Kopfkissen (2.4 m breit). oeffnen = darunter wird es heiß (glüht rot, wölbt sich). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `big_pillow`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#cfe0ff` | Bezug |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Hitze |

### `lebens_klodeckel`

Riesiger Klodeckel zum Ort lebens_bad (mit deckel: false; hinstellen auf [0, 2.78, 0]). oeffnen: 1 = steht offen, 0 = zu. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `toilet_lid`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffffff` | Deckel |
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | 1 offen, 0 zu |

### `lebens_kochloeffel`

Riesiger Holz-Kochlöffel (2.6 m, Löffel unten; Ursprung = Löffelspitze). oeffnen = er rührt im Kreis. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `wooden_spoon`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | rührt |

### `lebens_kreuz`

Der allererste Knoten beim Schuhebinden, riesig und zweifarbig (Ansicht von +Z, Ursprung = Kreuzung): linker Senkel rot, rechter blau. „oben“ links = links über rechts, rechts = rechts über links. „oeffnen“: 0 = Senkel hängen auseinander, 0.7 = gekreuzt, 1 = festgezogen. · Größe ≈ 3 m · Halten: mit beiden Händen · Aliase: `first_cross`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `oben` | `links` \\| `rechts` | `links` | welcher Senkel vorn liegt |
| `farbe` | Farbe | `#ff4d4d` | linker Senkel |
| `farbe2` | Farbe | `#3f9bff` | rechter Senkel |
| `tafel` | true/false | `true` | Schuhzunge dahinter |
| `tafelfarbe` | Farbe | `#f6e7cf` | Zunge |
| `schuh` | Farbe | `#e0403a` | Schuhrand |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `lebens_lasagne`

Tiefgekühlte Lasagne in der Auflaufform (2.6 m breit, Oberkante 0.92 m): Schichten, Käse, dicker Frost und Schnee, Eiszapfen am Rand. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `frozen_lasagna`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `frost` | Zahl (≥ 0, ≤ 1) | `1` | Schnee und Eis |

### `lebens_leuchte`

Trickfilm-Taschenlampe (1.1 m), zeigt nach links hinten. oeffnen = sie geht an (Lichtkegel). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `big_flashlight`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffb52e` | Gehäuse |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | an |

### `lebens_lupe`

Lupe (Ursprung = Griffmitte, Glas oben). · Größe ≈ 0.9 m · Halten: mit einer Hand · Aliase: `magnifier`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#2b2f3a` | Griff |
| `kipp` | Zahl (≥ -180, ≤ 180) | `0` | zur Seite kippen (Grad) |

### `lebens_messwand`

Wand für die Gegenüberstellung: helle Wand mit Größen-Strichen (alle 0.5 m) und einem Lichtkegel-Kreis am Boden; 7 m breit, Vorderseite z 0. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `lineup_wall`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e9e2d2` | Wand |
| `strich` | Farbe | `#7c879e` | Striche |

### `lebens_nudelberg`

Riesiger Nudelberg im Schnitt (3.6 m breit): vorn eine Höhle, innen eiskaltes blaues Schlafzimmer mit Bett (Franks Zimmer). oeffnen = der Rand glüht rot auf (Hitze von außen), innen bleibt es blau. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `pasta_cave`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 kalt, 1 Rand glüht |
| `bett` | true/false | `true` | Bett und Teppich |

### `lebens_obstschale`

Große Obstschale aus Keramik (Ursprung = Boden Mitte, oben offen, Innenboden auf 0.2 m). · Größe ≈ 2.6 m · Halten: mit beiden Händen · Aliase: `fruit_bowl`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#3f8fc9` | Glasur |
| `radius` | Zahl (≥ 0.3, ≤ 6) | `1.5` | Radius oben (m) |

### `lebens_papiertuete`

Braune Papiertüte (Ursprung = Boden Mitte, vorne +Z) mit Aufschrift; „oeffnen“ 0..1 rollt sie oben zu (0 = offen, 1 = zu). „hell“ = Schaufenster vorne: man sieht hinein. · Größe ≈ 1.6 m · Halten: mit beiden Händen · Aliase: `paper_bag`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `breite` | Zahl (≥ 0.2, ≤ 6) | `1.7` | Breite (m) |
| `hoehe` | Zahl (≥ 0.2, ≤ 8) | `1.9` | Höhe (m) |
| `text` | Text (≤ 80 Zeichen) | "" | Aufschrift |
| `fenster` | true/false | `false` | Sichtfenster vorne |
| `wackelt` | Zahl (≥ 0, ≤ 1) | `0` | zappelt |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `lebens_pfanne`

Liegende Riesenpfanne (Ursprung = Bodenmitte innen, Radius 1.5, Griff nach −Z/hinten). „inhalt“ ei\|keine; „krumm“ wölbt den Boden; „oeffnen“ lässt das Ei von der Mitte nach +X rutschen; „flamme“ = Gasflammen darunter; „heiss“ glüht. · Größe ≈ 2.4 m · Halten: mit einer Hand · Aliase: `giant_pan`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `inhalt` | `keine` \\| `ei` | `keine` | was drin liegt |
| `krumm` | Zahl (≥ 0, ≤ 1) | `0` | gewölbter Boden |
| `flamme` | Zahl (≥ 0, ≤ 1) | `0` | Gasflammen |
| `heiss` | Zahl (≥ 0, ≤ 1) | `0` | glüht |
| `oel` | Zahl (≥ 0, ≤ 1) | `0` | Ölfilm |
| `nur_brenner` | true/false | `false` | nur der Gasbrenner, ohne Pfanne |
| `farbe` | Farbe | `#c3cad4` | Stahl |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `lebens_pfeil`

Leuchtender Pfeil in der Bildebene (zeigt nach +Y, Ursprung = Mitte), „doppelt“ = Spitzen an beiden Enden, pulsiert; „roll“ dreht ihn, „kipp“ legt ihn flach. · Größe ≈ 1 m · Halten: mit beiden Händen · Aliase: `glow_arrow`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffe14a` | Farbe |
| `laenge` | Zahl (≥ 0.1, ≤ 20) | `1.6` | Länge (m) |
| `dicke` | Zahl (≥ 0.02, ≤ 3) | `0.14` | Dicke (m) |
| `doppelt` | true/false | `false` | zwei Spitzen |
| `roll` | Zahl (≥ -360, ≤ 360) | `0` | Drehung in der Bildebene (Grad) |
| `kipp` | Zahl (≥ -180, ≤ 180) | `0` | nach hinten kippen (Grad) |

### `lebens_plane`

Abdeckung der Frontscheibe mit Eis und Schnee obendrauf (Ursprung = Mitte der Scheibe, Normale +Z, wird mit „kipp“ schräg gelegt). „oeffnen“ zieht sie mitsamt dem Eis nach vorn weg (Eisbrocken fliegen). · Größe ≈ 1.6 m · Halten: mit beiden Händen · Aliase: `windshield_cover`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#3f6fd0` | Stoff |
| `breite` | Zahl (≥ 0.2, ≤ 8) | `1.7` | Breite (m) |
| `hoehe` | Zahl (≥ 0.2, ≤ 8) | `0.86` | Höhe (m) |
| `kipp` | Zahl (≥ -90, ≤ 90) | `34` | Schräge (Grad nach hinten) |
| `eis` | true/false | `true` | Eis und Schnee darauf |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `lebens_rahmen`

Such-Rahmen wie im Roboterblick (vier Ecken in der Bildebene, Ursprung = Mitte): schnappt mit „oeffnen“ von groß auf Maß zu und trägt unten ein Schild mit Text. · Größe ≈ 1 m · Halten: mit beiden Händen · Aliase: `target_frame`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `breite` | Zahl (≥ 0.1, ≤ 20) | `1` | Breite (m) |
| `hoehe` | Zahl (≥ 0.1, ≤ 20) | `1` | Höhe (m) |
| `farbe` | Farbe | `#ff3b30` | Farbe |
| `text` | Text (≤ 16 Zeichen) | "" | Schild unter dem Rahmen |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand (0 = unsichtbar) |

### `lebens_regal`

Rundes Holzregal mit Büchern, Vase und Pflanze (Ursprung = Boden Mitte, Oberkante = hoehe). · Größe ≈ 1.4 m · Halten: mit beiden Händen · Aliase: `cartoon_shelf`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 0.3, ≤ 4) | `1.35` | Oberkante (m) |
| `breite` | Zahl (≥ 0.4, ≤ 4) | `1.7` | Breite (m) |
| `farbe` | Farbe | `#b9763f` | Holz |

### `lebens_reissbahn`

Riesiger Reißverschluss einer Daunenjacke (3.8 m breit, 5.4 m hoch, Vorderseite +Z): unter „stand“ sind die Zähne zu, darüber klafft die Jacke auf. oeffnen schiebt den Stand von „stand“ nach „ziel“. platzt = die Zähne gehen unter dem Schieber wieder auf. graphit = Zähne grau eingerieben. Der Schieber selbst ist die Figur ding_zipper. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_zipper`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `stand` | Zahl (≥ 0, ≤ 4.4) | `1.2` | Höhe des Schiebers (m) |
| `ziel` | Zahl (≥ 0, ≤ 4.4) | `3.4` | Höhe bei oeffnen 1 |
| `platzt` | true/false | `false` | geht hinten wieder auf |
| `graphit` | true/false | `false` | Zähne mit Bleistift eingerieben |
| `farbe` | Farbe | `#2f8fe0` | Jacke |
| `futter` | Farbe | `#e0363f` | Futter dahinter |
| `zahnfarbe` | Farbe | `#f6d06a` | Zähne |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `lebens_schaber`

Eisschaber (Ursprung = Griffmitte, Klinge nach +Y). · Größe ≈ 1 m · Halten: mit einer Hand · Aliase: `ice_scraper`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e0403a` | Griff |
| `roll` | Zahl (≥ -180, ≤ 180) | `0` | Drehung (Grad) |

### `lebens_scheibe`

Riesige vereiste Frontscheibe als Tafel (Ursprung = Mitte, Vorderseite +Z). „art“ riss = heißes Wasser: Fleck dampft, dann schießt der Sprung durch die Scheibe; art frei = „oeffnen“ schabt das Eis von links nach rechts weg; art spray = Eis löst sich fleckig auf. · Größe ≈ 3 m · Halten: mit beiden Händen · Aliase: `icy_windshield`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `riss` \\| `frei` \\| `spray` | `riss` | was „oeffnen“ tut |
| `breite` | Zahl (≥ 0.2, ≤ 14) | `3` | Breite (m) |
| `hoehe` | Zahl (≥ 0.2, ≤ 10) | `1.7` | Höhe (m) |
| `rahmen` | Farbe | `#45c4d6` | Lack rundum |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `lebens_schleife`

Riesige Schnürsenkel-Schleife (liegt in der Bildebene, Normale +Z, Ursprung = Knoten). „winkel“ → „winkel2“ (Grad) dreht sie mit „oeffnen“ (z. B. 78 = Oma-Knoten längs → 0 = quer); „locker“ = schon halb aufgegangen. · Größe ≈ 1.2 m · Halten: mit beiden Händen · Aliase: `giant_bow`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffffff` | Senkel |
| `winkel` | Zahl (≥ -180, ≤ 180) | `0` | Lage bei 0 |
| `winkel2` | Zahl (≥ -180, ≤ 180) | `0` | Lage bei 1 |
| `locker` | Zahl (≥ 0, ≤ 1) | `0` | geht auf |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `lebens_schloss`

Riesiges vereistes Auto-Türschloss mit Griff (Ursprung = Schlüsselloch, Vorderseite +Z) und Schlüssel. „oeffnen“ 0..1: Eis schmilzt, Schlüssel gleitet hinein und dreht sich. · Größe ≈ 2 m · Halten: mit einer Hand · Aliase: `frozen_lock`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#45c4d6` | Lack |
| `eis` | true/false | `true` | Eisklumpen |
| `schluessel` | true/false | `true` | Schlüssel |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `lebens_schrauber`

Riesiger Schraubendreher, Ursprung = Spitze, Griff zeigt nach vorn (+Z). neigx/neigy kippen ihn um die Spitze (Grad). klein = dünne Spitze. tempo = Umdrehungen je Sekunde; wackelt = Spitze schlingert. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_screwdriver`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffd034` | Griff |
| `klein` | true/false | `false` | zu kleine Spitze |
| `tempo` | Zahl (≥ -6, ≤ 6) | `0` | Umdrehungen/s |
| `wackelt` | true/false | `false` | schlingert |
| `neigx` | Zahl (≥ -90, ≤ 90) | `-28` | hoch/runter |
| `neigy` | Zahl (≥ -90, ≤ 90) | `38` | nach rechts |
| `laenge` | Zahl (≥ 0.5, ≤ 4) | `1.7` | Klinge |

### `lebens_schublade`

Küchenschrank mit einer Schublade (3 m breit, 1.9 m hoch). oeffnen zieht die Schublade nach vorn (+Z) heraus; innen liegt bunter Kram (Gummiringe, Löffel, Batterie). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `kitchen_drawer`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#35b7a6` | Front |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 zu, 1 offen |

### `lebens_spray`

Sprühflasche (Ursprung = Griffmitte, sprüht nach −X) mit Etikett; „oeffnen“ > 0.1 = Sprühnebel, „weite“ = Reichweite. · Größe ≈ 1 m · Halten: mit einer Hand · Aliase: `spray_bottle`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#35b6e8` | Flasche |
| `text` | Text (≤ 12 Zeichen) | `ICE SPRAY` | Etikett |
| `weite` | Zahl (≥ 0, ≤ 8) | `1.2` | Reichweite (m) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `lebens_spruecharm`

Sprüharm der Spülmaschine (3.2 m breit, Nabe unten) mit Düsen. oeffnen = er dreht sich und sprüht Wasser nach oben; „klemmt“ = er zuckt nur hin und her und sprüht kaum. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `spray_arm`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#5a6d8c` | Arm |
| `klemmt` | true/false | `false` | blockiert |
| `tempo` | Zahl (≥ 0.2, ≤ 12) | `4` | Drehtempo |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 steht, 1 sprüht voll |

### `lebens_stuhl`

Holzstuhl (Sitzhöhe 0.62 m, Lehne hinten −Z). wackelt = kippelt; oeffnen lässt ihn auseinanderfallen (Beine fliegen weg, Sitz fällt). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `collapsing_chair`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#d98a3e` | Holz |
| `wackelt` | true/false | `false` | kippelt |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 1 = kaputt |

### `lebens_tellerstapel`

Unterer Korb mit Tellern (3.4 m breit). „richtung“ mitte = die Teller schauen zur Mitte, sonst alle durcheinander. oeffnen = Teller drehen sich zur Mitte. „schmutz“ = Reste auf den Tellern. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `plate_rack`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `schmutz` | true/false | `false` | Reste auf den Tellern |
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | 0 durcheinander, 1 zur Mitte |

### `lebens_thermometer`

Großes rundes Thermometer, 2.4 m hoch, Vorderseite +Z. oeffnen lässt die rote Säule steigen (0 blau/kalt, 1 rot bis oben). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `fever_thermometer`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Stand am Anfang |

### `lebens_torte`

Geburtstagstorte im 3D-Trickfilm-Look: zwei Stockwerke, tropfender Guss, Sahnetupfen, Kirschen, brennende Kerzen. Ursprung = Unterseite. · Größe ≈ 1 m · Halten: mit beiden Händen · Aliase: `cartoon_cake`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `teig` | Farbe | `#f7d9a8` | Creme |
| `guss` | Farbe | `#ff7fa8` | Guss |
| `kerzen` | true/false | `true` | brennende Kerzen |
| `matsch` | true/false | `false` | plattgedrückte Torte |

### `lebens_umriss`

Kreide-Umriss auf dem Tisch wie im Krimi (liegt flach, Ursprung = Mitte) mit Nummern-Schild. · Größe ≈ 1.4 m · Halten: mit beiden Händen · Aliase: `chalk_outline`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `breite` | Zahl (≥ 0.2, ≤ 6) | `1.4` | Breite (m) |
| `nummer` | Zahl (≥ 1, ≤ 9) | `1` | Zahl auf dem gelben Schild |
| `schild` | true/false | `true` | gelbes Schild daneben |

### `lebens_ventilator`

Tischventilator (Ursprung = Fuß, bläst nach +Z) mit drehenden Flügeln und sichtbaren, weichen Luftstreifen. · Größe ≈ 2.2 m · Halten: mit beiden Händen · Aliase: `desk_fan`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#7fd3c4` | Gehäuse |
| `fluegel` | Farbe | `#ffffff` | Flügel |
| `tempo` | Zahl (≥ 0, ≤ 40) | `16` | Drehtempo |
| `luft` | Zahl (≥ 0, ≤ 12) | `3.4` | Länge der Luftstreifen (m, 0 = aus) |

### `lebens_zahnreihe`

Reihe riesiger Backenzähne auf rosa Zahnfleisch (Hintergrund „im Mund“, 5 m breit). oeffnen = Schutzschicht aus Zahnpasta legt sich über alle Zähne. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `row_of_teeth`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 0.3, ≤ 4) | `1.7` | Zahnhöhe |
| `luecke` | true/false | `false` | mittlerer Zahn fehlt (dort steht die Figur) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Schutzschicht |

### `lebens_zahnstocher`

Riesiger Holz-Zahnstocher (2 m), zeigt nach hinten unten. oeffnen = stochert vor und zurück. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `big_toothpick`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e2b878` | Holz |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | stochert |

### `lebens_zweig`

Ein großer Tannenzweig quer im Bild (2.6 m breit) mit einer Kugel. oeffnen = Zieh-Test: „trocken“ → alle Nadeln fallen ab, sonst federt er nur. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `fir_branch`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `trocken` | true/false | `false` | Nadeln fallen ab |
| `kugel` | Farbe | `#e2342d` | Kugel |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | gezogen |

### `leerbuch`

Goldenes heiliges Buch (1.2 m breit), zum Betrachter geneigt; „oeffnen“ blättert durch: 0 = zu und glänzend, 1 = offen, alle Seiten schneeweiß und leer, eine kleine Motte fliegt heraus. · Größe ≈ 1.2 m · Halten: mit beiden Händen · Aliase: `empty_book`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | offen |
| `farbe` | Farbe | `#c8352c` | Einband |

### `leermuschel`

Die riesige goldene Traummuschel (5.6 m hoch), Öffnung vorn links der Mitte (x -0.6 y 1.7, 3 m breit, dunkel). glanz = Glitzersterne. oeffnen = im Dunkeln gehen zwei weiße Augen auf und ein Holzschild OCCUPIED klappt vor die Öffnung. gast = statt Schild steht ein winziger blauer Krebs mit Badehaube in der Öffnung. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `big_empty_shell`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `gast` | true/false | `false` | winziger Krebs statt Schild |
| `glanz` | true/false | `true` | Glitzer |

### `lehmmenschen`

Gruppe winziger Menschen aus Lehm (0.42 m) mit Punkt-Augen, in Reihen. „leben“ 0 = steife Figuren, 1 = sie hüpfen und winken (mit „oeffnen“ werden sie nacheinander lebendig: springen hoch und bekommen helle Augen). „frieren“ = sie zittern eng beisammen und werden blau. Ursprung = Boden. · Größe ≈ 0.5 m · Halten: mit einer Hand · Aliase: `mud_people`, `clay_people`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 1, ≤ 40) | `7` | wie viele |
| `breite` | Zahl (≥ 0.3, ≤ 12) | `2.4` | Breite der Gruppe (m) |
| `tiefe` | Zahl (≥ 0, ≤ 8) | `0.7` | Tiefe der Gruppe (m) |
| `leben` | Zahl (≥ 0, ≤ 1) | `0` | 0 = Lehmfiguren, 1 = lebendig |
| `frieren` | true/false | `false` | zittern und blau |
| `jubel` | true/false | `false` | Arme hoch und hüpfen |
| `farbe` | Farbe | `#a8683f` | Lehm |
| `krumm` | true/false | `false` | die erste Figur ist schief und dick geraten (Kratos’ erster Versuch) |

### `leierkram`

Kram für die Leierschwanz-Stadt: tuer (Haustür mit Klingel; offen = geht auf; wer: nichts\|auge\|opa\|schnabel), bad (Badtür mit Schild OCCUPIED und Zeitungsstapel; offen = fällt um, dahinter leeres Bad), klo (leeres Bad mit Postkarte), karte (große Postkarte), klang (ding mit Schallringen), toast (Toaster mit Rauch, Flammen aus), fenster (Fenster mit riesigem Vogelauge), eiswagen (Eiswagen aus lauter Schallringen, durchsichtig), menge (fünf Sprechblasen DANGER!), date (gedeckter Tisch mit Kerze). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `lyrebird_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `tuer` \\| `bad` \\| `klo` \\| `karte` \\| `klang` \\| `toast` \\| `fenster` \\| `eiswagen` \\| `menge` \\| `date` | `tuer` | was |
| `wer` | `nichts` \\| `auge` \\| `opa` \\| `schnabel` | `nichts` | wer hinter der Tür steht |
| `ding` | `klingel` \\| `kamera` \\| `auto` \\| `baby` \\| `glocke` \\| `feuer` \\| `mund` | `klingel` | welches Geräusch |
| `nacht` | true/false | `false` | draußen Nacht |
| `schrift` | Text | `OCCUPIED` | Aufschrift |

### `leuchtkugel`

Pulsierend leuchtende Kugel auf einem Sockel (mit schwachem eigenem Licht). · Größe ≈ 0.35 m · Halten: mit beiden Händen · Aliase: `orb`, `kristallkugel`, `zauberkugel`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#7fd8ff` |  |
| `sockel` | true/false | `true` |  |
| `licht` | true/false | `true` | eigenes Licht (kostet etwas Rechenzeit) |

### `liegestuhl`

Liegestuhl mit gestreiftem Stoff (Sitzhöhe ≈ 0.38 m; Figur mit "haltung": "sitzen" und gleicher pos hineinsetzen). · Größe ≈ 1.1 m · Halten: mit beiden Händen · Aliase: `deckchair`, `strandstuhl`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#2f6fdb` | Streifen |
| `farbe2` | Farbe | `#ffffff` | Streifen 2 |
| `holz` | Farbe | `#c08a5a` |  |

### `limoglas`

Übergroßer Limo-Becher (0.75 m breit, 1 m hoch): gelbe Limo, Eiswürfel, Zitronenscheibe und Ringel-Strohhalm; die Eiswürfel schaukeln. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `big_lemonade`

_keine Parameter_

### `lockenhuhn`

Riesige weiße Hühnermutter mit rosa und lila Lockenwicklern, gepunkteter rosa Schürze und Plüschpantoffeln, etwa 5.6 breit, 8 hoch (Kopf y 6.4). tut: steht \| redet \| stampft. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `curler_hen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `redet` \\| `stampft` | `steht` | was sie tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Augen |

### `lotusbluete`

Große rosa Lotusblüte auf einem Seerosenblatt (Ø etwa 1.6 m). „offen“ 0 = Knospe, 1 = weit offen (mit „oeffnen“ animiert); in der Mitte ist Platz für eine kleine Figur (Boden der Mitte y = 0.22). Ursprung = Boden. · Größe ≈ 1.6 m · Halten: mit einer Hand · Aliase: `lotus_flower`, `giant_lotus`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | wie weit offen |
| `blatt` | true/false | `true` | grünes Seerosenblatt darunter |

### `lutscher`

Großer Spirallutscher am Stiel. · Größe ≈ 0.55 m · Halten: mit einer Hand · Aliase: `lolli`, `lollipop`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e9489e` | Spirale |
| `farbe2` | Farbe | `#ffffff` | Grund |

### `mantelameise`

Rotbraune Ameise in Verkleidung, etwa 3.6 hoch (onkel 5.5). art: mantel \| mantel2 \| mantel3 \| buergermeister \| friseur \| lehrer \| urlaub (Hawaiihemd, Koffer) \| onkel (drei Ameisen in einem Mantel) \| banane \| briefkasten. offen 0 bis 1 = Hut hebt ab, Fühler springen heraus. tut: steht \| redet \| laeuft \| winkt \| bettelt \| zittert \| jubelt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `coat_ant`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `mantel` \\| `mantel2` \\| `mantel3` \\| `buergermeister` \\| `friseur` \\| `lehrer` \\| `urlaub` \\| `onkel` \\| `banane` \\| `briefkasten` | `mantel` | Verkleidung |
| `tut` | `steht` \\| `redet` \\| `laeuft` \\| `winkt` \\| `bettelt` \\| `zittert` \\| `jubelt` | `steht` | was sie tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Augen |
| `ohnehut` | true/false | `false` | Hut ist schon weg |
| `menge` | Zahl (≥ 1, ≤ 9) | `1` | so viele nebeneinander (gemischte Mäntel) |

### `mantelbeule`

Etwas bewegt sich unter dem Stoff: eine kleine Beule mit Flicken, die zuckt und wandert (unter Mantel, Decke, Teppich). · Größe ≈ 0.3 m · Halten: mit beiden Händen · Aliase: `something_moves`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#41365a` | Stofffarbe |
| `zucken` | Zahl (≥ 0, ≤ 2) | `1` | wie stark sie sich bewegt |

### `marshmallowstab`

Langer Stock mit zwei Marshmallows an der Spitze (in der Hand, zeigt nach vorn). · Größe ≈ 1.2 m · Halten: mit einer Hand · Aliase: `marshmallow_stick`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `braun` | Zahl (≥ 0, ≤ 1) | `0.4` | wie stark geröstet |

### `meerriese`

Das Meer steht als Riese auf: Kopf und Schultern (13 m breit, 11 m hoch) aus Wasser-Klötzen mit weißem Schaum, blickt nach +Z. Effekt „oeffnen“ 0 = unter Wasser, 0→1 = steigt aus dem Meer, am Ende gehen zwei leuchtende Augen auf und er grinst. Ursprung = Wasserlinie. · Größe ≈ 13 m · Halten: mit einer Hand · Aliase: `sea_giant`, `the_sea`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |
| `farbe` | Farbe | `#1f6fae` | Wasser dunkel |
| `farbe2` | Farbe | `#3f9fdc` | Wasser hell |
| `augen` | Farbe | `#eafcff` | Augenlicht |

### `menge`

Menschenmenge im Hintergrund: viele einfache Klötzchen-Leute (sparsam gerechnet), die jubeln, klatschen, winken oder herumstehen. · Größe ≈ 1.9 m · Halten: mit beiden Händen · Aliase: `zuschauer`, `publikum`, `crowd`, `leute`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 1, ≤ 80) | `14` | wie viele Leute |
| `breite` | Zahl (≥ 0.3, ≤ 60) | `6` | Breite der Fläche quer zur Blickrichtung (m) |
| `tiefe` | Zahl (≥ 0, ≤ 30) | `2` | Tiefe der Fläche (m) |
| `stil` | `gemischt` \\| `jubeln` \\| `klatschen` \\| `winken` \\| `stehen` | `gemischt` | was die Leute tun |
| `kinder` | Zahl (≥ 0, ≤ 1) | `0.4` | Anteil Kinder (0..1) |
| `farben` | Liste von Farben |  | Farben der Oberteile (Standard: bunt) |
| `tempo` | Zahl (≥ 0.2, ≤ 3) | `1` | Geschwindigkeit der Bewegungen |

### `mikrohahn`

Stolzer Klötzchen-Hahn mit Sonnenbrille und Mikrofon auf einer Kiste (2.1 m, Blick +Z). oeffnen = reißt den Schnabel auf und kräht ins Mikrofon, Neon-Schallringe. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `rooster_with_mic`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `milcheimer`

Riesiger Holzeimer voll warmer Milch (2.4 m breit, 2 m hoch) mit Dampf und Herz-Schild. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `warm_milk`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `milchkarton`

Alter Milchkarton (0.7 m breit, 1.5 m hoch, Fuß y 0) mit Aufschrift MILK und einem Spinnennetz-Fleck; grüne Stinke-Wölkchen steigen auf. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `milk_carton`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `text` | Text | `MILK` | Aufschrift |
| `stinkt` | true/false | `true` | Wölkchen |

### `mitternachtsglocke`

Große Goldglocke in einem Steinbogen (5 m hoch, Glocke bei y 2.6, Blick +Z). zahl = leuchtende Zahl darüber. oeffnen = schwingt kräftig; kaputt: true = oeffnen lässt sie reißen und in zwei Hälften kippen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `midnight_bell`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `zahl` | Text | `1` | Zahl über der Glocke |
| `kaputt` | true/false | `false` | zerbricht |

### `mondauge`

Riesiger Vollmond, der in Wahrheit ein Auge ist (Ursprung = Mitte, schaut immer zur Kamera). „zustand“ mond: Effekt „oeffnen“ 0→1 = er blinzelt und schlägt als Auge auf; „zustand“ auge: Effekt „oeffnen“ 0→1 = das Auge geht zu. „suchen“ = Pupille wandert, „blick_x/blick_y“ = Blickrichtung. · Größe ≈ 16 m · Halten: mit beiden Händen · Aliase: `moon_eye`, `riesenmond`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `radius` | Zahl (≥ 0.3, ≤ 90) | `8` | Radius (m) |
| `zustand` | `mond` \\| `auge` | `mond` | Ausgangszustand |
| `blick_x` | Zahl (≥ -1, ≤ 1) | `0` | Pupille links/rechts |
| `blick_y` | Zahl (≥ -1, ≤ 1) | `-0.3` | Pupille unten/oben |
| `suchen` | Zahl (≥ 0, ≤ 1) | `0` | wie weit die Pupille suchend wandert |
| `pupille` | Zahl (≥ 0, ≤ 1) | `0.16` | 0 = Schlitz, 1 = weit |
| `wut` | Zahl (≥ 0, ≤ 1) | `0.5` | rote Adern |
| `hell` | Zahl (≥ 0.2, ≤ 1.6) | `0.92` | Helligkeit |
| `schein` | Zahl (≥ 0, ≤ 1.5) | `0.55` | Lichtschein ringsum |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand (siehe Beschreibung) |

### `mondball`

Großer heller Mond mit Kratern (Durchmesser 1 m × Größe, Ursprung Mitte unten). Effekt „oeffnen“: rot glühende Risse breiten sich aus (0–0.6), dann rutschen zwei Hälften auseinander (0.6–1). · Größe ≈ 1 m · Halten: mit beiden Händen · Aliase: `cracked_moon`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |
| `farbe` | Farbe | `#f6efd6` | Mond |
| `glut` | Farbe | `#ff5a2a` | Risse |

### `muelltonne`

Grüne Mülltonne mit Deckel und Rädern. · Größe ≈ 1.05 m · Halten: mit beiden Händen · Aliase: `tonne`, `trash_can`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#3f7a46` |  |

### `muenzhand`

Riesige Hand des Eintreibers: dunkle Handfläche, Finger aus Münzstapeln, Ärmel mit Schuldscheinen (Ursprung = Mitte der Handfläche, Handfläche oben, Finger nach +Z, Arm nach −Z). Effekt „oeffnen“ 0→1 = die Finger schließen sich. „lage“ schlag = Handfläche nach unten (haut auf den Boden), kante = Finger greifen über eine Kante. · Größe ≈ 3 m · Halten: mit beiden Händen · Aliase: `coin_hand`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `masse` | Zahl (≥ 0.1, ≤ 20) | `1` | Größe (1 = Handfläche 1,5 m breit) |
| `lage` | `offen` \\| `schlag` \\| `kante` | `offen` | Haltung |
| `arm` | Zahl (≥ 0, ≤ 40) | `5` | Länge des Ärmels (Handgrößen) |
| `arm_neigung` | Zahl (≥ -90, ≤ 90) | `0` | Ärmel nach oben (+) oder unten (−) geneigt (Grad) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | schon beim Start so weit geschlossen |
| `spiegeln` | true/false | `false` | andere Hand |

### `muenzmensch`

Goldmünze mit geprägtem Porträt eines Klötzchen-Menschen (Ursprung = Boden, steht hochkant, Porträt nach +Z). „kreiseln“ dreht sie; mit „faellt“ kreiselt sie ab „start“ aus, eiert und kippt in „dauer“ Sekunden um (Porträt oben). „bild“ zorn/froh = die Gesichter des Eintreibers. · Größe ≈ 1 m · Halten: mit einer Hand · Aliase: `coin_person`, `portraitmuenze`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `radius` | Zahl (≥ 0.02, ≤ 20) | `0.5` | Radius (m) |
| `bild` | `mensch` \\| `zorn` \\| `froh` | `mensch` | Prägung |
| `haar` | `kurz` \\| `zopf` \\| `bob` \\| `tolle` | `kurz` | Frisur des Porträts |
| `gefuehl` | `schock` \\| `froh` | `schock` | Ausdruck |
| `schrift` | Text (≤ 40 Zeichen) | "" | Umschrift am Rand |
| `kreiseln` | Zahl (≥ -40, ≤ 40) | `0` | Drehung (rad/s) |
| `faellt` | true/false | `false` | kreiselt aus und fällt um |
| `start` | Zahl (≥ 0, ≤ 600) | `0` | Filmsekunde des Umfallens |
| `dauer` | Zahl (≥ 0.3, ≤ 20) | `2` | Dauer bis sie liegt |
| `liegt` | true/false | `false` | liegt flach |

### `mullkoenigin`

Riesige Mull-Königin von vorn, etwa 5.4 breit, 8 hoch (Kopf y 5.6), goldene Krone, lila Umhang mit weißem Kragen, Wimpern, zwei Riesenzähne. opa = hält Opa als Wickelkind im Arm (bart = mit Schnurrbart). tut: steht \| redet \| weint \| wiegt \| staunt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `molerat_queen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `redet` \\| `weint` \\| `wiegt` \\| `staunt` | `steht` | was sie tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Augen |
| `opa` | true/false | `false` | hält Opa im Arm |

### `mullkram`

Kram für die Mull-Stadt: schild (Warnschild, schrift), pulli (riesiger Strickpullover mit Nadeln), wickel (Opa als Wickelkind mit Schnuller-Blick; bart), flasche (Riesen-Milchflasche), traeger (sechs Arbeiter tragen Opa über den Köpfen, marschieren), haufen (Berg schlafender Mulle, Opa mittendrin), volk (Reihen starrender Mulle), erde (Erdbrocken fliegen, offen 0 bis 1), toast (Teller mit Brot in Dreiecken). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `molerat_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `schild` \\| `pulli` \\| `wickel` \\| `flasche` \\| `traeger` \\| `haufen` \\| `volk` \\| `erde` \\| `toast` | `schild` | was |
| `bart` | true/false | `true` | Schnurrbart |
| `schrift` | Text | `DO NOT\|DIG HERE!` | Text, Zeilen mit \| |

### `muraene`

Riesige Muräne (Kopf 2 m, Körper 13 m nach hinten, Blick +Z, Kopfmitte bei y 0): grüngelb mit braunen Flecken, gelbe Augen, spitze Zähne. oeffnen = Maul auf. miene boese/verwirrt/panik/verliebt; blumen = Strauß im Maul; fliege = Schleife; blickx. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `moray_eel`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `boese` \\| `verwirrt` \\| `panik` \\| `verliebt` | `boese` | Gesicht |
| `blumen` | true/false | `false` | Blumenstrauß im Maul |
| `fliege` | true/false | `false` | Schleife am Hals |
| `blickx` | Zahl (≥ -1, ≤ 1) | `0` | Blick seitlich |
| `dreht` | true/false | `false` | oeffnen dreht den Kopf von hinten nach vorn und reißt dann das Maul auf |
| `sauber` | true/false | `false` | geputzte, glitzernde Zähne |
| `schlaengel` | Zahl (≥ 0, ≤ 3) | `1` | Stärke der Schlängelbewegung |
| `kurve` | Zahl (≥ -1.5, ≤ 1.5) | `0` | Körper biegt sich zur Seite |

### `mutlaterne`

Laterne, die mit Mut leuchtet (0.55 m, Griff oben, hängt an der Hand): goldener Rahmen, innen eine kleine Flamme mit Lampe. oeffnen/offen = Helligkeit: 0 aus, 0.3 schwach (flackert), 1 volle Kraft. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `courage_lantern`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffb83a` | Licht |
| `staerke` | Zahl (≥ 0, ≤ 30) | `7` | Stärke der Lampe bei voller Kraft |
| `offen` | Zahl (≥ 0, ≤ 1) | `0.5` | Helligkeit |

### `nachthand`

Riesige schwarze Hand aus Nacht mit langen Klötzchen-Fingern und violett glühenden Kanten; greift von oben nach unten (Ursprung = Handfläche, Arm geht nach oben). Effekt „oeffnen“ 0→1 = die Finger packen zu. Mit dem Effekt „bewegen“ herunterstoßen lassen. · Größe ≈ 3 m · Halten: mit beiden Händen · Aliase: `shadow_hand`, `schattenhand`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `arm` | Zahl (≥ 0, ≤ 40) | `12` | Länge des Arms nach oben (m) |
| `farbe` | Farbe | `#160a2c` | Farbe der Nacht |
| `glut` | Farbe | `#c04bff` | Farbe der glühenden Kanten |
| `spiegeln` | true/false | `false` | linke statt rechte Hand |
| `neigung` | Zahl (≥ -90, ≤ 90) | `0` | Arm zur Seite neigen (Grad) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand (1 = Faust) |

### `nadel_gold`

Große goldene Nähnadel mit leuchtendem Faden (in der Hand). oeffnen = der Faden leuchtet hell und wird lang. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `golden_needle`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffc53d` | Gold |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Faden |

### `napf`

Glänzender Hundenapf aus Metall (Ø ≈ 0.34 m), mit Futter – stehend, umgekippt oder auf der Seite; „verstreut“ legt Futterbröckchen um ihn herum (fallen gelassen). · Größe ≈ 0.35 m · Halten: mit beiden Händen · Aliase: `hundenapf`, `futternapf`, `dog_bowl`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `futter` | true/false | `true` | Futter im Napf (nur stehend) |
| `lage` | `stehend` \\| `umgekippt` \\| `seitlich` | `stehend` | stehend, umgekippt (Boden oben) oder seitlich (rollt aus) |
| `verstreut` | true/false | `false` | Futterbröckchen liegen verstreut am Boden |
| `farbe` | Farbe | `#dfe4ea` | Metall |

### `nasses_haus`

Kleines Giebelhaus (2.4 m breit, 3.5 m hoch, Tür +Z, Fuß y 0) auf dem Knie. wackelt = Stärke. oeffnen = wird abgeleckt: es biegt sich zur Seite, das Dach fliegt hoch und fällt schief zurück, es tropft lila. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `licked_house`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `wand` | Farbe | `#ffd66a` | Wand |
| `dach` | Farbe | `#d8433a` | Dach |
| `licht` | Zahl (≥ 0, ≤ 1) | `0` | Fenster leuchten |

### `natterkram`

Kram für die Schauspiel-Schlange: note (Punktetafel am Stab, schrift, federt), plakat (Theaterplakat mit goldenem Rahmen, schrift mit \|), pokal (goldener Pokal: eine kleine goldene Schlange, aufgerollt; offen = sie plumpst mit Zunge raus auf den Rücken), publikum (acht kleine Habichte mit Popcorn in zwei Reihen, hüpfen und jubeln), nebel (Nebelmaschine, offen = Menge), scheinwerfer (großer Bühnenscheinwerfer), rosen (Rosen regnen), eier (drei Eier mit Schleife im Nest). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `drama_snake_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `note` \\| `plakat` \\| `pokal` \\| `publikum` \\| `nebel` \\| `scheinwerfer` \\| `rosen` \\| `eier` | `note` | was |
| `schrift` | Text | `4\|OUT OF 10` | Text, Zeilen mit \| |

### `nichtswand`

„The Blank“: eine riesige weiße Wand aus Nichts (40 × 26 m, Blick +Z), die alles dahinter verschluckt. Vorderkante aus zuckenden weißen Würfeln und schwebenden Pixeln mit violettem Rand. oeffnen = kommt um 6 m näher. hunger = zwei leere dunkle Augen und ein Maul in der Wand. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `the_blank`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `hunger` | true/false | `false` | Gesicht in der Wand |

### `nudelsuppe`

Große Schüssel Nudelsuppe mit Stäbchen und Ei. · Größe ≈ 0.5 m · Halten: mit beiden Händen · Aliase: `noodle_bowl`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#2f6fd0` | Schüssel |

### `omaklavier`

Braunes Klavier (2.2 m breit, 1.6 hoch, Fuß y 0, Tasten vorn +Z) mit Kerzen und Blumenvase; schwimmt = schaukelt wie ein Boot; bunte Noten steigen auf. Klavierspielerin davor hinstellen (z +0.9) mit dem Rücken zur Kamera oder daneben. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `grandma_piano`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `schwimmt` | true/false | `false` | schaukelt |
| `noten` | true/false | `true` | Noten steigen auf |

### `omasocke`

Dicke Ringelsocke von Oma (0.9 m hoch, Mitte y 0) mit Loch, aus dem man hindurchsieht; dreht sich, wenn dreht an ist. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `grandma_sock`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `dreht` | true/false | `false` | wirbelt durch die Luft |

### `opossumkram`

Kleinkram für die Opossum-Stadt (Ursprung unten): blatt (rotes Herbstblatt 0.9 m schaukelt von y 3.4 zu Boden, oeffnen = fällt), nase (riesige schwarze Hundenase 2.4 m breit mit Zottelfell, kommt bei oeffnen von hinten oben herunter und schnüffelt, Mitte y 2.2), erde (Erdklumpen regnen auf 4 m Breite, Haufen wächst mit oeffnen), strauss (Riesenstrauß 2.6 m), stink (grüne Stinkwolken, 3 m breit), tafel (Holzschild mit Blümchen, 2.2 m, schrift mit \| = neue Zeile), loch (frisch gegrabenes Loch 5 m breit mit Erdhügel dahinter, Schaufelspuren), traene (blaue Riesenträne 1.2 m, fällt bei oeffnen von y 5 und platscht), glocke (goldene Dorfglocke im Holzgestell 2.8 m, läutet immer). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `possum_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `blatt` \\| `nase` \\| `erde` \\| `strauss` \\| `stink` \\| `tafel` \\| `loch` \\| `traene` \\| `glocke` | `blatt` | was |
| `schrift` | Text | `BYE BYE` | Aufschrift |

### `otterkram`

Kram für die Otter-Stadt: hand (Pfote und grüne Schuppenhand halten sich, Nebel; offen = rutscht fast weg), tasche (Fell mit geheimer Tasche; offen = der Stein schaut heraus), stein (großer Stein auf gestreiftem Bauch; schlag = Muschel knallt drauf; offen = Augen auf, Schildkröte), bett (Schildkröte im Taschen-Zimmer mit Kissen und Lampe), kuchen (steinharter Kuchen, kaputte Muscheln; offen = Tisch bricht), krokodil (Krokodil auf dem Rücken mit Schwimmring und Schwimmbrille hält die Pfote), beide (Otter und Krokodil halten Händchen), pizza (Boot mit Pizza), tafel (Schild, schrift). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `otter_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `hand` \\| `tasche` \\| `stein` \\| `bett` \\| `kuchen` \\| `krokodil` \\| `beide` \\| `pizza` \\| `tafel` | `hand` | was |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Gesicht |
| `redet` | true/false | `false` | Mund bewegt sich |
| `schlag` | true/false | `false` | Muschel knallt auf den Stein |
| `schrift` | Text | `DO NOT\|LET GO` | Aufschrift, \| = neue Zeile |

### `palmhimmel`

Der ganze Himmel – Platz, Palast, Wölkchen, Fähnchen – winzig klein auf einer riesigen, golden leuchtenden offenen Hand (20 m breit, Finger ragen hinten wie fünf Säulen hoch). Ursprung = Mitte der Handfläche. · Größe ≈ 20 m · Halten: mit einer Hand · Aliase: `heaven_in_palm`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f2b84a` | Hand |
| `glut` | Zahl (≥ 0, ≤ 2) | `0.35` | Leuchten der Hand |
| `schliessen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand: 1 = Finger biegen sich über den Palast |
| `palast` | true/false | `true` | Palast auf der Hand |
| `abdruck` | Zahl (≥ 0, ≤ 1.5) | `0.8` | Fingerabdrücke und Handlinien: Leuchtstärke (0 = aus) |

### `pangokram`

Kram für die Zungen-Bahn: sitz (klebriger rosa Sitz mit Schleimfäden, Sitzhöhe 0.75), steine (Brocken fallen von oben), uhr (Taxameter, Zahl rast hoch), taxischild (großes Kästchen, offen = Licht an mit TAXI), hut (Hut am Boden, offen = hebt ab, darunter Fühler), rechnung (Papierrolle, offen = rollt aus), bild (Trauerbild vom Bürgermeister mit Kerzen), schild (Tafel, schrift), karte (Zahl-Gerät CASH OR CARD), kiste (Kostümkiste, offen = Deckel auf). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `tongue_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `sitz` \\| `steine` \\| `uhr` \\| `taxischild` \\| `hut` \\| `rechnung` \\| `bild` \\| `schild` \\| `karte` \\| `kiste` | `sitz` | was |
| `schrift` | Text | `TONGUE\|LINE` | Text, Zeilen mit \| |

### `papierglied`

Flach gewordener Körperteil von Nia aus wackelndem Papier: art arm (1.1 m, hängt von y 1.2 nach unten, Blick +Z) oder beine (0.9 m hoch, Fuß y 0). oeffnen = flattert stark. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `paper_limb`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `arm` \\| `beine` | `arm` | Körperteil |

### `papierknaeuel`

Zerknüllte Zeichenblätter (misslungene Bilder mit Bleistift-Krakeln) – eins oder mehrere um den Platz verstreut („anzahl“, „streuung“). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `papierkugel`, `paper_ball`, `papierball`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 1, ≤ 14) | `5` | wie viele Knäuel |
| `streuung` | Zahl (≥ 0, ≤ 3) | `0.6` | verstreut im Umkreis von so vielen Metern |
| `ball` | Zahl (≥ 0.04, ≤ 0.4) | `0.11` | Durchmesser eines Knäuels (m) |
| `farbe` | Farbe | `#fbf8ef` | Papier |

### `papphai`

Runder türkisgrauer Hai (4.6 m lang, Blick nach rechts +X, Mitte y 2.4) mit vielen Zähnen, der sich als Seepferdchen verkleidet hat: Papprohr als Nase mit Gummiband, Pappkrone. seite = Drehung (35 = halb zur Kamera, 90 = nach vorn); verkleidet = false ohne Pappe; zucker = trägt eine Zuckertüte; oeffnen = grinst breit; miene froh\|lieb\|schielt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `cardboard_shark`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | Zahl (≥ -180, ≤ 180) | `30` | Drehung |
| `verkleidet` | true/false | `true` | Pappnase und Krone |
| `zucker` | true/false | `false` | Zuckertüte |
| `miene` | `froh` \\| `lieb` \\| `schielt` | `froh` | Gesicht |

### `parkbank`

Parkbank aus Holzlatten (Sitzhöhe 0.45 m). · Größe ≈ 1.8 m · Halten: mit beiden Händen · Aliase: `bank`, `bench`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#a0522d` | Holz |
| `gestell` | Farbe | `#2f3238` |  |

### `parklaterne`

Altmodische Parklaterne (≈ 3.3 m): dunkelgrüner Mast mit Sockel und Glaskopf, der in Dämmerung und Nacht warm leuchtet (auf Wunsch mit echtem Licht); mit „plakat“ klebt ein Vermisst-Plakat in Kinder-Augenhöhe vorn am Mast (Buddys Bild, Abreißzettel mit „Finn“). · Größe ≈ 3.3 m · Halten: mit beiden Händen · Aliase: `laternenpfahl`, `lamp_post`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 1.5, ≤ 6) | `3.3` | Höhe in m |
| `farbe` | Farbe | `#2f4a3a` | Mast und Laternenkopf (dunkelgrün) |
| `licht` | Zahl (≥ 0, ≤ 30) | `0` | echtes warmes Licht (Stärke; 0 = nur der leuchtende Glaskopf) – höchstens 2–3 Lichter pro Szene, kostet Rechenzeit |
| `plakat` | true/false | `false` | Vermisst-Plakat vorn am Mast |
| `plakat_hoehe` | Zahl (≥ 0.3, ≤ 2.5) | `0.95` | Unterkante des Plakats über dem Boden (m) – 0.95 = Augenhöhe eines Kinds |
| `ueberschrift` | Text (≤ 16 Zeichen) | `MISSING` | Überschrift des Plakats |
| `name` | Text (≤ 14 Zeichen) | `BUDDY` | Name auf dem Plakat |
| `text` | Text (≤ 80 Zeichen) | `Golden-brown puppy with a red collar` | Beschreibung auf dem Plakat (höchstens 2 Zeilen) |
| `schraeg` | Zahl (≥ -30, ≤ 30) | `-4` | Plakat leicht schief (Grad) |

### `passanten`

Leute im Regen mit Schirmen und Regenmänteln laufen durchs Bild und erstarren bei „stopp“ mitten im Schritt (Zeit angehalten) – auf Wunsch mit Pfützenspringer, Hund, der sich schüttelt, und Tauben im Flug. · Größe ≈ 2.2 m · Halten: mit beiden Händen · Aliase: `leute_im_regen`, `fussgaenger`, `eingefrorene_leute`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 1, ≤ 40) | `10` | wie viele Leute |
| `breite` | Zahl (≥ 1, ≤ 60) | `12` | Breite der Fläche quer zur Blickrichtung (m, entlang x des Requisits) |
| `tiefe` | Zahl (≥ 0, ≤ 30) | `4` | Tiefe der Fläche (m) |
| `schirme` | Zahl (≥ 0, ≤ 1) | `0.7` | Anteil mit Regenschirm |
| `kinder` | Zahl (≥ 0, ≤ 1) | `0.25` | Anteil Kinder |
| `tempo` | Zahl (≥ 0, ≤ 3) | `1.15` | Gehtempo in m/s (0 = stehen herum) |
| `stopp` | Zahl (≥ 0, ≤ 600) | `0` | Filmsekunde, in der alle erstarren (Zeit angehalten; 0 = nie) |
| `weiter` | Zahl (≥ 0, ≤ 600) | `0` | Filmsekunde, ab der sie weiterlaufen (0 = bleiben erstarrt) |
| `springer` | true/false | `true` | ein Mann springt über eine Pfütze – im Stillstand hängt er genau darüber |
| `hund` | true/false | `true` | ein Hund schüttelt sich – im Stillstand steht der Tropfenkranz still |
| `voegel` | ganze Zahl (≥ 0, ≤ 20) | `4` | Tauben, die mitten im Flügelschlag stehen bleiben |

### `pausenbrot`

Pausenbrot: Toast mit Salat, Käse und Schinken. · Größe ≈ 0.17 m · Halten: mit einer Hand · Aliase: `sandwich`, `brot`

_keine Parameter_

### `pfauhenne`

Henne (Füße y 0, Kopf y 4.3, schaut zur Kamera +Z). plastik = glänzende rosa Gartenfigur auf zwei Metallstäben mit Naht und Preisschild (steht starr). Sonst echte braune Henne mit grünem Hals, blinzelt und wippt. oeffnen = dreht den Kopf vom Wegschauen (Profil) zur Kamera. klatscht = klatscht mit den Flügeln. suppe = hält ein kleines Fernglas (schaut genau hin). preis = Text am Schild. miene cool\|froh\|verliebt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `peahen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `plastik` | true/false | `false` | Gartenfigur |
| `tarn` | true/false | `false` | Gartenfigur sieht noch echt aus: matt, ohne Naht |
| `klatscht` | true/false | `false` | klatscht |
| `fernglas` | true/false | `false` | Fernglas |
| `preis` | Text | `$19` | Preisschild |
| `schild` | true/false | `true` | Preisschild zeigen |
| `miene` | `cool` \\| `froh` \\| `verliebt` | `cool` | Gesicht |

### `pfeifkessel`

Bauchiger Wasserkessel mit Gesicht; „pflaster“ = der Schnabel ist zugeklebt (darf nicht pfeifen), sonst dampft er beim Pfeifen. · Größe ≈ 0.5 m · Halten: mit beiden Händen · Aliase: `kettle`, `wasserkessel`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#23a3a3` | Farbe |
| `pflaster` | true/false | `true` | Schnabel zugeklebt |

### `pfeifvogel`

Kleiner runder Klötzchen-Vogel; „pflaster“ = der Schnabel ist zugeklebt. Wippt leicht, ohne Pflaster singt er mit offenem Schnabel. · Größe ≈ 0.35 m · Halten: mit beiden Händen · Aliase: `songbird`, `zwitschervogel`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#3f8fe0` | Federn |
| `pflaster` | true/false | `true` | Schnabel zugeklebt |

### `pfirsich`

Pfirsich mit Blatt (0.24 m); „zauber“ = goldenes Leuchten (Unsterblichkeits-Pfirsich). · Größe ≈ 0.24 m · Halten: mit einer Hand · Aliase: `peach`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `zauber` | true/false | `false` | leuchtet golden |
| `angebissen` | true/false | `false` | mit Biss |

### `pfirsichberg`

Berg aus angebissenen Pfirsichen und Kernen, der mit dem Effekt „oeffnen“ in die Höhe wächst (oben kann eine Figur sitzen: hoehe = Gipfel). · Größe ≈ 3 m · Halten: mit einer Hand · Aliase: `peach_mountain`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 0.4, ≤ 8) | `2` | Höhe |
| `radius` | Zahl (≥ 0.4, ≤ 8) | `1.9` | Radius unten |
| `anzahl` | ganze Zahl (≥ 20, ≤ 700) | `300` | Teile |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `pflanze`

Grüne Topfpflanze. · Größe ≈ 1 m · Halten: mit beiden Händen · Aliase: `topfpflanze`, `plant`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `topf` | Farbe | `#c96a3b` | Topf |

### `pfuetze`

Flache, eckige Regenpfütze mit Glanz – auf Wunsch mit Ringwellen, solange es regnet (mit „stopp“/„weiter“ stehen die Ringe still). · Größe ≈ 1.2 m · Halten: mit beiden Händen · Aliase: `regenpfuetze`, `puddle`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `breite` | Zahl (≥ 0.2, ≤ 8) | `1.4` | Breite (m) |
| `tiefe` | Zahl (≥ 0.2, ≤ 8) | `0.9` | Tiefe (m) |
| `ringe` | true/false | `true` | Ringwellen von Regentropfen |
| `stopp` | Zahl (≥ 0, ≤ 600) | `0` | Filmsekunde, in der die Ringe stillstehen (0 = nie) |
| `weiter` | Zahl (≥ 0, ≤ 600) | `0` | Filmsekunde, ab der sie weiterlaufen (0 = bleiben still) |

### `pinguinkram`

Kleinkram für die Pinguin-Stadt: menge (große Umarmung aus 90 Papas, alle machen gleichzeitig kleine Schritte; von schräg oben zeigen), riesenei (Ei 3.4 m hoch; oeffnen = wackelt und bekommt einen Riss), ei_tuer (Ei mit Schild an der Tür, schrift = Aufschrift), verboten (Schild mit durchgestrichenem Fisch), zettel (Vermisst-Zettel für Opa), thermo (Thermometer −40), pool (Planschbecken mit Sonnenschirm), eisblock (durchsichtiger Eisblock um eine Figur an gleicher Stelle, mit Stiel), whirlpool (runde Wanne mit Blubber, Sitzhöhe .55), ofen (Pizzaofen mit Pizza), wahl (Tafel mit Stimmen, Opa verliert), opababy (Opa als Baby-Pinguin verkleidet mit grauem Pulli und Schnabel; oeffnen = Mund auf), kueken (das echte Küken groß; oeffnen = winkt), fisch (Riesenfisch zappelt), riss (dunkler Riss mit Licht dahinter). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `penguin_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `menge` \\| `riesenei` \\| `ei_tuer` \\| `verboten` \\| `zettel` \\| `thermo` \\| `pool` \\| `eisblock` \\| `whirlpool` \\| `ofen` \\| `wahl` \\| `opababy` \\| `kueken` \\| `fisch` | `menge` | was |
| `schrift` | Text | `OCCUPIED` | Aufschrift |

### `pizza`

Runde Pizza mit Käse und Salami (oder Margherita). · Größe ≈ 0.4 m · Halten: mit beiden Händen · Aliase: –

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `belag` | `salami` \\| `margherita` | `salami` |  |
| `radius` | Zahl (≥ 0.1, ≤ 1.5) | `0.2` | Radius in m (Riesenpizza: 0.8) |

### `plastikbein`

Unterseite der rosa Gartenfigur aus Sicht der Winzlinge: riesiger glänzender rosa Bauch oben (ab y 6), dicker orangefarbener Stab als Bein bis in die Wiese (Radius 0.9), rundes Etikett am Bein (Text). oeffnen = kleine Klappe im Stab geht auf: innen hohl und dunkel. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `plastic_leg`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `text` | Text | `GARDEN SHOP` | Etikett |
| `etikett` | true/false | `true` | Etikett zeigen |

### `pokal`

Goldener Pokal mit Henkeln und Stern. · Größe ≈ 0.5 m · Halten: mit beiden Händen · Aliase: `trophaee`, `trophy`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e9b52b` |  |

### `pommessalve`

Schwarm aus 90 Pommes, die von hier in Richtung +X (drehen mit richtung) fliegen; oeffnen 0→1 = Flug über weite Meter. feuer = brennen wie Kometen; streu = Streuung; ziel_h = Höhe am Ziel. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `fry_salvo`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `weite` | Zahl (≥ 2, ≤ 40) | `10` | Flugweite |
| `feuer` | true/false | `false` | brennt |
| `streu` | Zahl (≥ 0, ≤ 5) | `1.6` | Streuung |
| `ziel_h` | Zahl (≥ 0, ≤ 14) | `1.4` | Zielhöhe |
| `dicke` | Zahl (≥ 0.5, ≤ 5) | `1` | Größe je Pommes |

### `prunkwaffe`

Schwere Prunkwaffe des Drachenkönigs: „art“ dreizack \| hellebarde \| hammer; „laenge“ in Metern. In der Hand steht sie neben dem Körper. · Größe ≈ 2.2 m · Halten: mit einer Hand · Aliase: `royal_weapon`, `dreizack`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `dreizack` \\| `hellebarde` \\| `hammer` | `dreizack` | Waffe |
| `laenge` | Zahl (≥ 0.5, ≤ 8) | `2.2` | Länge (m) |
| `farbe` | Farbe | `#5fd0e0` | Klingen |
| `schaft` | Farbe | `#24506a` | Schaft |
| `neigen` | Zahl (≥ 0, ≤ 1) | `0.9` | wie stark sie dem Arm folgt |

### `quallenkram`

Kleinkram für die Quallen-Stadt: geschenke (hoher Berg Geschenke), tafel (grüne Schultafel auf Beinen, schrift mit \| als Zeilenumbruch), zettel (großes weißes Blatt mit Klammer, schrift), verdaechtig (Pinnwand mit drei Verdächtigen und Fragezeichen), krabbe (türkise Krabbe mit lila Fliege; oeffnen = Scheren hoch), verboten (Pfosten mit drei Verbotsschildern Ballon, Trommel, kurze Hose), kuehlschrank (wackelt, Kissen schaut heraus; oeffnen = Tür auf), schatten (dunkle Gestalt mit rotem Apfel; oeffnen = beugt sich vor und holt Luft), stift (riesiger neuer Bleistift), party (Banner SURPRISE! mit Ballons und Torte; oeffnen = springt hoch), taschenlampe (große Lampe mit Lichtkegel). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `jelly_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `geschenke` \\| `tafel` \\| `zettel` \\| `verdaechtig` \\| `krabbe` \\| `verboten` \\| `kuehlschrank` \\| `schatten` \\| `stift` \\| `party` \\| `taschenlampe` | `geschenke` | was |
| `schrift` | Text | `1 + 1\|= ?` | Aufschrift, \| = neue Zeile |

### `rakete`

Rakete mit Flossen und Bullauge (optional mit Flamme). · Größe ≈ 2.6 m · Halten: mit beiden Händen · Aliase: `rocket`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f2f2ee` |  |
| `farbe2` | Farbe | `#e0403a` | Spitze und Flossen |
| `hoehe` | Zahl (≥ 0.3, ≤ 30) | `2.6` | Höhe in m (Spielzeug: 0.5) |
| `flamme` | true/false | `false` |  |

### `randschere`

Riesige Schere (2 m, aufrecht, Griffe unten y 0.3, rote Ringe) die von selbst schnippelt: schneidet falsche Bissspuren in den Blattrand. Kleine grüne Schnipsel fallen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `edge_scissors`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `rangkristall`

Schwebender Rang-Kristall (Höhe 3.4 m, Mitte y 1.9) mit leuchtender Schrift vorn (text) und kreisenden Splittern auf einem Steinsockel. farbe = Leuchtfarbe. oeffnen = pulsiert und wirft Lichtringe. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `rank_crystal`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `text` | Text | `S` | Schrift, kurz |
| `farbe` | Farbe | `#5ff0ff` | Leuchtfarbe |

### `rangtafel`

Turmhohe goldene Tafel mit einer Rangliste (Zeilen mit „\|“, je Zeile „Nummer Titel“). Ein leuchtender Rahmen wandert mit dem Effekt „oeffnen“ von der ersten bis zur letzten Zeile. Ursprung = Mitte unten. · Größe ≈ 6 m · Halten: mit einer Hand · Aliase: `rank_board`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `titel` | Text (≤ 24 Zeichen) | `RANKS OF HEAVEN` | Überschrift |
| `text` | Text (≤ 400 Zeichen) | `1 KING OF HEAVEN\|2 THE GENERAL\|3 STAR WARRIORS\|500 CLOUD PAINTER\|2,041 DOOR HOLDER\|7,777 SOUP TASTER\|9,998 THE MOP\|9,999 THE HORSES\|10,000 HORSE MANAGER` | Zeilen |
| `breite` | Zahl (≥ 1, ≤ 6) | `2.6` | Breite |
| `hoehe` | Zahl (≥ 2, ≤ 16) | `6.4` | Höhe |
| `farbe` | Farbe | `#7a1f1c` | Tafel |
| `rahmen` | true/false | `true` | leuchtender Rahmen |

### `regal`

Regal mit Büchern oder Spielzeug. · Größe ≈ 1.9 m · Halten: mit beiden Händen · Aliase: `buecherregal`, `shelf`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#8a5a33` | Holz |
| `inhalt` | `buecher` \\| `spielzeug` \\| `leer` | `buecher` |  |
| `breite` | Zahl (≥ 0.5, ≤ 3) | `1.2` | Breite in m |
| `hoehe` | Zahl (≥ 0.6, ≤ 2.6) | `1.9` | Höhe in m |

### `regeltafel`

Verwitterte Holztafel „THE 3 RULES“ auf zwei Pfosten; „zeilen“ = bis zu vier Regeln (mit \| getrennt), „sichtbar“ = wie viele schon da stehen, „rot“ = Nummer der rot leuchtenden Regel. · Größe ≈ 1.7 m · Halten: mit beiden Händen · Aliase: `rules_board`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `titel` | Text (≤ 24 Zeichen) | `THE 3 RULES` | Überschrift |
| `zeilen` | Text (≤ 120 Zeichen) | `1  NEVER WHISTLE\|2  HEAR HIM? HIDE\|3  QUIET = CLOSE` | Regeln, getrennt mit \| |
| `sichtbar` | ganze Zahl (≥ 0, ≤ 4) | `3` | Anzahl sichtbarer Regeln |
| `rot` | ganze Zahl (≥ 0, ≤ 4) | `0` | diese Regel ist rot (0 = keine) |

### `regenschirm`

Aufgespannter Regenschirm in zwei Farben. · Größe ≈ 1.25 m · Halten: mit einer Hand · Aliase: `schirm`, `umbrella`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e0403a` |  |
| `farbe2` | Farbe | `#ffffff` |  |

### `reitwolke`

Weiße Zauberwolke mit rosa-blauen Spiral-Locken zum Draufstehen (1.6 m breit, Oberkante = Ursprung); mit an: "figur.fuesse" fliegt sie unter der Figur mit. „schweif“ = wehende Wolkenfahne nach hinten. · Größe ≈ 1.6 m · Halten: mit beiden Händen · Aliase: `cloud_ride`, `zauberwolke`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffffff` | Wolke |
| `locken` | Farbe | `#ff9fc4` | Spiral-Locken |
| `schweif` | true/false | `true` | Wolkenfahne nach hinten (−Z) |

### `rennschnecke`

Kleine Block-Schnecke mit Stielaugen, Lächeln und Startnummer am Haus, kriecht (streckt und staucht sich); schaut nach +X. Effekt „oeffnen“ 0→1 = sie winkt mit einem Fühler. · Größe ≈ 0.7 m · Halten: mit beiden Händen · Aliase: `snail`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `haus` | Farbe | `#e0703a` | Schneckenhaus |
| `farbe` | Farbe | `#f2d08a` | Körper |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | winkt |

### `rennstadt`

Die ganze Stadt rennt in Blickrichtung +Z auf die Kamera zu (bunte Leute 1.7 m, Füße y 0; Bereich breite × tiefe, Ursprung = vorn Mitte, nach hinten). steht = drängelt sich dicht auf der Stelle und hüpft. haeufung = stapelt sich nach hinten hoch. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `running_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `anzahl` | ganze Zahl (≥ 1, ≤ 200) | `46` | Leute |
| `breite` | Zahl (≥ 1, ≤ 30) | `7` | Breite |
| `tiefe` | Zahl (≥ 1, ≤ 40) | `12` | Tiefe |
| `tempo` | Zahl (≥ 0, ≤ 14) | `5` | Lauftempo |
| `steht` | true/false | `false` | drängelt auf der Stelle |
| `haeufung` | Zahl (≥ 0, ≤ 1.5) | `0` | steigt nach hinten an |

### `rentierkram`

Kram für die Rentier-Stadt: schule (Schule an einer Geweihstange fällt vom Himmel, offen 0 = hoch oben, 1 = im Schnee), knie (riesiges Block-Knie beugt sich und klickt), warten (Klohäuschen, darum vier riesige Rentierköpfe; offen > 0 = ein Huf klopft), koepfe (nur die vier riesigen Köpfe, Figur steht davor), oel (Ölkanne tropft), stuhl (Stuhl und Tisch mit Pfannkuchen, Sitzhöhe 0.62), herde (fünf kleine Rentiere laufen nach rechts), kreis (Rentiere rennen im Kreis), stift (riesige Hand klickt einen Kugelschreiber, unten staunen kleine Rentiere), tisch (Schreibtisch mit Heft, kleinen Rentieren und Kugelschreiber; Figur steht dahinter), plakat (Tafel, schrift mit \|), spur (Hufabdrücke im Schnee). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `reindeer_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `schule` \\| `knie` \\| `warten` \\| `koepfe` \\| `oel` \\| `stuhl` \\| `herde` \\| `kreis` \\| `stift` \\| `tisch` \\| `plakat` \\| `spur` | `schule` | was |
| `schrift` | Text | `THREE DAYS\|LATER` | Text, Zeilen mit \| |

### `replaywand`

Riesige Stadion-Videowand (6.4 × 5.4 m, Bildmitte y 3.6, Blick +Z) zeigt eine Wiederholung: bild kartoffel\|socke\|wasch, hinten steht immer der kleine Postbote Pip. oeffnen = roter Kreis springt um Pip. schatten = hinter ihm steht ein Schatten mit Krone. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `video_replay`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `bild` | `kartoffel` \\| `socke` \\| `wasch` | `kartoffel` | Szene |
| `schatten` | true/false | `false` | Kronen-Schatten |
| `nah` | true/false | `false` | nah herangezoomt |

### `rezeptkarte`

Rezeptkarte mit Goldrand (0.9 × 1.2 m, Blick +Z). leer = auf der Karte steht gar nichts; sonst Zimtstern oben und Schreiblinien. oeffnen dreht sie von der Rückseite nach vorn. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `recipe_card`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `leer` | true/false | `true` | nichts drauf |
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | 0 Rückseite, 1 Vorderseite |

### `riesenadler`

Riesenvogel von vorn (Körpermitte y 0, Kopf bis y 3.1, Krallen bis y -2.3, Flügel je 5 m, Blick +Z); Federn = winzige Leute. art adler (braun, gelber Hakenschnabel) oder geier (schwarz, weiße Halskrause, rosa Kopf). kopf kahl = blanker rosa Kopf (schild = Schildchen FOR RENT oben drauf), weiss = Leute in weißen Hemden drauf. treibt hemden: oeffnen lässt die weißen Hemden nach und nach auf den Kopf steigen; schnabel: Schnabel auf. miene. friert = bibbert. traenen. fluegel = Schläge pro Sekunde (0 = angelegt/ruhig). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_eagle`, `riesengeier`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `adler` \\| `geier` | `adler` | Vogel |
| `kopf` | `kahl` \\| `weiss` \\| `braun` | `kahl` | Kopf |
| `treibt` | `nichts` \\| `hemden` \\| `schnabel` | `nichts` | was oeffnen steuert |
| `miene` | `boese` \\| `froh` \\| `traurig` \\| `baff` | `boese` | Gesicht |
| `schild` | true/false | `true` | Schild FOR RENT auf dem kahlen Kopf |
| `friert` | true/false | `false` | zittert |
| `traenen` | true/false | `false` | Freudentränen |
| `fluegel` | Zahl (≥ 0, ≤ 5) | `1.2` | Flügelschläge pro Sekunde |
| `zu` | true/false | `false` | Flügel angelegt |
| `muetze` | true/false | `false` | trägt eine rote Strickmütze mit Bommel (Glatze versteckt; kein Schild) |

### `riesenchamaeleon`

Riesenchamäleon auf einem dicken Ast (Ast-Oberkante y 0, Blick nach +X, 7.5 m lang mit Ringelschwanz, 4.4 m hoch; Kopfmitte etwa x 2.6 y 2.75, Maul x 3.5 y 2.35). Haut = lauter Leute mit farbigen Spiegeln. farbe → nach: oeffnen = Farbwelle vom Schwanz bis zum Kopf (grün = Spiegel eng, rot = Lücken). augen ruhig\|getrennt (eins schaut geradeaus, das andere sucht wild)\|feind. zunge = Länge in Metern (0 = Maul zu); schule = kleine Schule auf der Zungenspitze. zittert. ast aus = ohne Ast. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_chameleon`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `farbe` | `gruen` \\| `gelb` \\| `orange` \\| `rot` \\| `tiefrot` | `gruen` | jetzt |
| `nach` | `gruen` \\| `gelb` \\| `orange` \\| `rot` \\| `tiefrot` | `rot` | danach |
| `augen` | `ruhig` \\| `getrennt` \\| `feind` | `ruhig` | Augen |
| `miene` | `ruhig` \\| `wuetend` \\| `traurig` | `ruhig` | Mund und Lider |
| `zunge` | Zahl (≥ 0, ≤ 16) | `0` | Zunge (Meter) |
| `schiesst` | true/false | `false` | Zunge schießt beim Öffnen heraus statt Farbwelle |
| `schule` | true/false | `false` | Schule auf der Zungenspitze |
| `zittert` | true/false | `false` | zittert |
| `ast` | true/false | `true` | mit Ast |
| `leute` | ganze Zahl (≥ 100, ≤ 2600) | `1500` | Spiegel-Leute |

### `riesendecke`

Die größte Decke der Welt: Flickendecke (10 m breit, 9 m hoch, hängt senkrecht, Blick +Z, Ursprung unten Mitte). oeffnen lässt sie von oben herunterrollen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_blanket`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `riesenelch`

Riesiger Elch von vorn (etwa 5 breit, 7 hoch). wer: kind (blauer Schlafanzug mit Punkten, kleines Geweih) \| mama (gelbes Kleid, rotes Kopftuch mit Punkten, Ohrringe). tut: steht \| redet \| haelt (Eisbecher) \| schaut (nach unten). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_moose`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `wer` | `kind` \\| `mama` | `kind` | wer |
| `tut` | `steht` \\| `redet` \\| `haelt` \\| `schaut` | `steht` | was er tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `riesenelster`

Riesige Elster von vorn, dunkelblau-weiß, pinke Ohrringe, mintfarbene Handtasche, etwa 6 breit, 7 hoch (Kopf Mitte y 5.1). tut: steht \| redet \| gierig (beugt sich vor) \| fliegt (Flügel schlagen) \| ekelt (schüttelt den Kopf). beute = hält den Goldkäfer in den Krallen (dann alles höher setzen). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_magpie`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `redet` \\| `gierig` \\| `fliegt` \\| `ekelt` | `steht` | was sie tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Gesicht |
| `beute` | true/false | `false` | trägt den Goldkäfer |

### `riesenflocke`

Einzelnes großes Stück (1 m Radius bei groesse 1, Mitte = Ursprung, Blick +Z, dreht sich langsam): art eis (Schneeflocke) oder stern (Zimtstern mit weißem Guss). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_flake`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `eis` \\| `stern` | `eis` | Form |
| `dreht` | Zahl (≥ -6, ≤ 6) | `0.6` | Drehung (rad/s) |
| `kipp` | Zahl (≥ -90, ≤ 90) | `0` | nach vorn gekippt (Grad) |

### `riesenflunder`

Riesen-Flunder (6 m lang, 3.6 m hoch, flach; Kopf bei +X, Seite A zeigt nach +Z, Mitte y 0), Haut aus Leuten mit Brettern. lage steht = schwimmt hochkant, liegt = flach auf dem Boden (Seite A oben, Kopf bei +X). auge 0 = ein Auge je Seite, 1 = beide auf Seite A. treibt auge: das Auge wandert mit Koffer von Seite B über den Kopf zu Seite A; legt: sie kippt hin; farbe: Farbwelle muster → nach; augen_auf: Lider gehen auf (Auge vorher zu). blind = Seite B hell ohne Muster. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `flounder_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `muster` | `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `natur` | Farbe Seite A vorher |
| `nach` | `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `natur` | Farbe Seite A nachher |
| `muster_b` | `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `natur` | Farbe Seite B |
| `treibt` | `nichts` \\| `auge` \\| `legt` \\| `farbe` \\| `augen_auf` | `nichts` | was oeffnen steuert |
| `auge` | Zahl (≥ 0, ≤ 1) | `0` | Stand des Wander-Auges |
| `lage` | `steht` \\| `liegt` | `steht` | Lage |
| `reise` | true/false | `false` | Wander-Auge mit Beinen und Koffer |
| `miene` | `wach` \\| `froh` \\| `angst` \\| `streng` \\| `muede` \\| `zu` | `wach` | Augen |
| `mund` | `froh` \\| `offen` \\| `schief` | `schief` | Mund |
| `blickx` | Zahl (≥ -1, ≤ 1) | `0` | Blick |

### `riesengabel`

Riesige leuchtende Gabel (10 m, Ursprung = Stielmitte, Zinken oben), rosa Runen. oeffnen = Runen strahlen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_fork`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `riesengecko`

Türkiser Riesengecko mit orangen Flecken und Klebezehen (Füße y 0, Länge 9 m von x -5.6 bis x 3.6; Kopf rechts bei x 2.5 y 1.9, schaut zur Kamera +Z). Auf dem Kopf goldene Villen, auf dem Schwanz bunte Häuschen. schwanz alt\|ohne\|neu (neu = rosa Gummi mit Schwimmbad). oeffnen = Maul auf mit Zunge. rennt = Beine laufen. decke = hängt kopfüber (Füße bei y 0 nach oben, Rücken nach unten; mit pos y 8 an die Decke setzen). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_gecko`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `schwanz` | `alt` \\| `ohne` \\| `neu` | `alt` | welcher Schwanz |
| `miene` | `froh` \\| `angst` \\| `hunger` | `froh` | Gesicht |
| `rennt` | true/false | `false` | rennt |
| `decke` | true/false | `false` | kopfüber |
| `blick` | Zahl (≥ -1, ≤ 1) | `0` | Augen links/rechts |

### `riesengiraffe`

Riesen-Giraffe (13 m hoch, Kopf bei +X, Füße y 0, Mitte des Leibs bei x 0) mit einer ganzen Stadt: Häuser auf Rücken, Hals, Knien, Villen auf dem Kopf, Schule im Ohr, Treppe um den Hals. geht = Laufschritte auf der Stelle. treibt trinkt: Hals geht hinunter (Maul bei x 5.6, y 0.4); augen; zunge; kopf_runter (halb, zu Leuten). licht = Fenster leuchten. Drehen mit richtung (-60 = schräg nach vorn). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giraffe_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `geht` | Zahl (≥ 0, ≤ 3) | `0` | Schritte pro Sekunde (0 steht) |
| `treibt` | `nichts` \\| `trinkt` \\| `augen` \\| `zunge` \\| `kopf_runter` | `nichts` | was oeffnen steuert |
| `miene` | `wach` \\| `zu` \\| `froh` \\| `traurig` \\| `staunt` | `wach` | Augen |
| `maul` | Zahl (≥ 0, ≤ 1) | `0` | Maul offen |
| `zunge` | Zahl (≥ 0, ≤ 1) | `0` | Zunge draußen |
| `licht` | Zahl (≥ 0, ≤ 1) | `0` | Fenster leuchten |
| `stadt` | true/false | `true` | Häuser |

### `riesenhabicht`

Riesiger Habicht als Theaterkritiker von vorn (Baskenmütze, runde Brille, blauer Schal), etwa 5.4 breit, 7.4 hoch (Kopf y 5.3). tut: steht \| redet \| gaehnt \| schreibt (mit Heft) \| klatscht \| weint \| lacht \| fliegt. heft = hält Notizheft und Bleistift. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `critic_hawk`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `redet` \\| `gaehnt` \\| `schreibt` \\| `klatscht` \\| `weint` \\| `lacht` \\| `fliegt` | `steht` | was er tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Augen |
| `heft` | true/false | `false` | mit Notizheft |

### `riesenhai`

Großer Hai (Kopf 4 m breit, 11 m lang nach hinten, Blick +Z, Maullinie bei y 0) mit breitem Zahn-Grinsen. oeffnen = Maul auf (bis 60°). miene boese/froh/verwirrt/schmerz; kaut = Kiefer wackelt; salat = Salatblatt im Maul. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_shark`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `boese` \\| `froh` \\| `verwirrt` \\| `schmerz` | `boese` | Gesicht |
| `kaut` | true/false | `false` | Kiefer mahlt |
| `salat` | true/false | `false` | Salatblatt im Maul |
| `blickx` | Zahl (≥ -1, ≤ 1) | `0` | Blick seitlich |
| `dreht` | Zahl (≥ -180, ≤ 180) | `0` | Drehung am Ende von oeffnen (Grad), dann bleibt das Maul zu |

### `riesenhandschuh`

Riesiger Woll-Handschuh, liegt wie ein Haus auf dem Boden: große Öffnung (Bündchen, 5 × 4.4 m) nach +Z, innen Halle und hinten fünf dunkle Finger-Gänge. Länge ≈ 13 m. oeffnen = er richtet sich auf und steht wie eine winkende Hand (15 m hoch, Finger oben). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_glove`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#b5533c` | Wolle |
| `streifen` | Farbe | `#f0e2c8` | Streifen am Bündchen |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 liegt, 1 wird hochgehoben |

### `riesenhase`

Riesenhase (6.7 m hoch mit Ohren, sitzt, Füße y 0, Blick +Z), sein Fell besteht aus lauter winzigen Leuten in Hemden. farbe = Hemden jetzt, nach = Hemden nach dem Umziehen; oeffnen = Farbwelle läuft von den Pfoten bis zu den Ohrspitzen. miene. haengt = Pfoten baumeln (wenn der Adler ihn trägt). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_hare`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `farbe` | `braun` \\| `weiss` \\| `rosa` | `braun` | Hemden vorher |
| `nach` | `braun` \\| `weiss` \\| `rosa` | `weiss` | Hemden nachher |
| `miene` | `wach` \\| `schock` \\| `muede` \\| `starr` | `wach` | Gesicht |
| `haengt` | true/false | `false` | Pfoten baumeln |
| `leute` | ganze Zahl (≥ 100, ≤ 3000) | `1900` | winzige Leute |

### `riesenjaguar`

Goldgelber Riesenjaguar mit Ringflecken, sitzt (Höhe 5.6 m, Mitte x 0, Kopf y 4.2), schaut zur Kamera +Z. oeffnen = Maul auf mit Zähnen; mit pfote = streckt stattdessen die Vorderpfote nach links aus (Pfote bei x -3.4 y 3.0). miene hunger\|verwirrt\|froh\|schock\|schlaf. nur_kopf = nur der Kopf (Mitte y 0, 2.6 m breit). nickt = Kopf schräg. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_jaguar`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `hunger` \\| `verwirrt` \\| `froh` \\| `schock` \\| `schlaf` | `hunger` | Gesicht |
| `pfote` | true/false | `false` | oeffnen hebt die Pfote |
| `nur_kopf` | true/false | `false` | nur Kopf |

### `riesenkatze`

Riesige graublaue Plüsch-Katze von vorn (Pfoten y 0, Ohren bis y 7.4, Kopfmitte y 4.4, breit 5.2 m, schaut zur Kamera +Z). oeffnen = Maul weit auf. miene neugierig\|froh\|fauchen. blick -1..1. klatscht = Vorderpfoten klatschen. karte = hält eine Eintrittskarte hoch. schwanz = trägt die Schwanz-Stadt im Maul. zurueck: nur Kopf mit kopf = true (Kopfmitte y 2.4, ohne Körper). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_cat`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `neugierig` \\| `froh` \\| `fauchen` | `neugierig` | Gesicht |
| `blick` | Zahl (≥ -1, ≤ 1) | `0` | Augen links/rechts |
| `tief` | Zahl (≥ -1, ≤ 1) | `0` | Augen runter/hoch |
| `klatscht` | true/false | `false` | klatscht |
| `karte` | true/false | `false` | Eintrittskarte |
| `schwanz` | true/false | `false` | Schwanz im Maul |
| `kopf` | true/false | `false` | nur Kopf |

### `riesenketchup`

Große Ketchupflasche (1.9 m hoch, Mitte y 0, Spitze oben). oeffnen = kippt zur Seite (nach −X) und spritzt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_ketchup`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `riesenkrake`

Riesenkrake, dessen Haut aus lauter winzigen Leuten mit Brettern besteht (Kopf 4.4 m hoch, Arme 8 m, Blick +Z). haltung: sitz, breit, klein (tarnt sich als Fels), arm8 (ein Arm rechts eingerollt ↔ lang gestreckt), flucht (schwimmt nach oben), gesichter (8 Arme mit Muränen-Fratzen). oeffnen = Farbwelle von muster nach nach (treibt farbe) oder Haltung/Arm (treibt arm). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `octopus_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `muster` | `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `natur` | Farbe vorher |
| `nach` | `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `natur` | Farbe nach der Welle |
| `haltung` | `sitz` \\| `breit` \\| `klein` \\| `arm8` \\| `flucht` \\| `gesichter` | `sitz` | Haltung |
| `zu_haltung` | `gleich` \\| `sitz` \\| `breit` \\| `klein` \\| `flucht` \\| `gesichter` | `gleich` | Haltung am Ende von oeffnen |
| `treibt` | `farbe` \\| `arm` \\| `beides` | `farbe` | was oeffnen steuert |
| `welle` | `kopf` \\| `spitze` | `kopf` | wo die Farbwelle beginnt |
| `fehlt` | ganze Zahl (≥ 0, ≤ 8) | `0` | Nummer des fehlenden Arms (wächst mit oeffnen nach, wenn treibt arm) |
| `augen` | `wach` \\| `angst` \\| `muede` \\| `zu` \\| `wut` | `wach` | Augen |
| `blickx` | Zahl (≥ -1, ≤ 1) | `0` | Blick seitlich |
| `neigung` | Zahl (≥ -120, ≤ 120) | `0` | Kippen zur Seite (Grad), z. B. beim Schwimmen |

### `riesenkroete`

Riesige Kröte von vorn (etwa 6 breit, 5.6 hoch). tut: sitzt \| redet \| schluckt (Zunge hält unseren Käfer; offen 0–1 zieht ihn ins Maul) \| kaut \| brennt (offen 0–1: wird rot, dann lila, Backen dick, Dampf aus dem Maul) \| spuckt (offen 0–1: Käfer fliegt aus dem Maul) \| weint (Freudentränen) \| dampft (kaut ruhig, kleine Dampfwolken, bleibt ruhig). wer: kroete (gelbgrün, Serviette) \| alt (graugrün, Schnurrbart, Stock) \| blau \| rosa \| lila \| orange. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_toad`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `sitzt` \\| `redet` \\| `schluckt` \\| `kaut` \\| `brennt` \\| `spuckt` \\| `weint` \\| `dampft` | `sitzt` | was sie tut |
| `wer` | `kroete` \\| `alt` \\| `blau` \\| `rosa` \\| `lila` \\| `orange` | `kroete` | wer |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `riesenkugelfisch`

Schwebender Kugelfisch (schlank 4.4 m lang, aufgepumpt 5.6 m Kugel mit Stacheln, Blick +Z, Mitte y 0), Haut aus winzigen Leuten mit Brettern, weißer Bauch. treibt puff: oeffnen pumpt in einzelnen Schlucken von voll auf ziel (die Leute rücken sichtbar auseinander); farbe: Farbwelle von muster nach nach; drehen. miene; Augen schauen einzeln umher; winkt = Flosse winkt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `puffer_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `muster` | `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `puffer` | Farbe vorher |
| `nach` | `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `puffer` | Farbe nachher |
| `treibt` | `puff` \\| `farbe` \\| `drehen` | `puff` | was oeffnen steuert |
| `voll` | Zahl (≥ 0, ≤ 1.3) | `0` | aufgepumpt am Anfang |
| `ziel` | Zahl (≥ 0, ≤ 1.3) | `1` | aufgepumpt am Ende |
| `schlucke` | ganze Zahl (≥ 1, ≤ 20) | `5` | Zahl der Schlucke |
| `miene` | `wach` \\| `froh` \\| `angst` \\| `egal` \\| `streng` | `wach` | Gesicht |
| `winkt` | true/false | `false` | winkt mit der Flosse |
| `blickx` | Zahl (≥ -1, ≤ 1) | `0` | Blick seitlich |
| `schielt` | Zahl (≥ 0, ≤ 1) | `0.6` | wie stark die Augen einzeln wandern |
| `drehwinkel` | Zahl (≥ -720, ≤ 720) | `180` | Drehung bei treibt drehen (Grad) |

### `riesenmoewe`

Riesige weiße Möwe (6 m hoch, Füße y 0, Kopf y 4.7, Blick +Z), graue Flügel, gelber Schnabel mit rotem Punkt. miene hungrig\|ekel\|froh\|schlaf. oeffnen = Flügel ausgebreitet und Schnabel auf. koffer = trägt links einen kleinen roten Koffer am Flügel. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_seagull`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `hungrig` \\| `ekel` \\| `froh` \\| `schlaf` | `hungrig` | Gesicht |
| `koffer` | true/false | `false` | Koffer |

### `riesenmotte`

Riesige flauschige Motte, fliegt (Körpermitte y 0, Spannweite 8 m, Blick +Z): orange-rosa Flügel mit zwei großen Schlangenaugen darauf, Raupengesicht, Häuschen auf den Flügelkanten. oeffnen = Flügel entfalten sich. augen_zu = Schlangenaugen zu. blick = wohin die Flügelaugen schauen. ruhig = kaum Flügelschlag. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_moth`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | Flügel offen |
| `augen_zu` | true/false | `false` | Flügelaugen geschlossen |
| `blick` | Zahl (≥ -1, ≤ 1) | `0` | Flügelaugen |
| `ruhig` | true/false | `false` | kaum Flügelschlag |
| `miene` | `froh` \\| `angst` | `froh` | Gesicht |

### `riesenpfau`

Riesenpfau von vorn (Füße y 0, Kopf bei y 5.2, schaut zur Kamera +Z). oeffnen = der Schwanz steht auf und wird zum Rad (Radius 7 m, Mitte y 2, oben bis y 9); zu = Schwanz liegt flach nach hinten (14 Uhr, von der Seite mit richtung 60 bis 90 sichtbar). Jedes Auge im Rad ist ein Häuschen mit Licht. schwanz alt\|ohne\|geklebt (geklebt = schief, Lücken, Klebeband). miene stolz\|verliebt\|traurig\|froh. zittert 0..1 schüttelt das Rad. schrift = Leuchtbuchstaben im Rad (bis 5 Zeichen). licht 0..1 = Anteil heller Fenster. blick -1..1. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_peacock`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `schwanz` | `alt` \\| `ohne` \\| `geklebt` | `alt` | welcher Schwanz |
| `miene` | `stolz` \\| `verliebt` \\| `traurig` \\| `froh` | `froh` | Gesicht |
| `zittert` | Zahl (≥ 0, ≤ 1) | `0` | Rad schütteln |
| `schrift` | Text | "" | Leuchtbuchstaben |
| `licht` | Zahl (≥ 0, ≤ 1) | `1` | Fensterlichter |
| `blick` | Zahl (≥ -1, ≤ 1) | `0` | Augen links/rechts |

### `riesenpizza`

Riesiges Salami-Pizzastück (≈ 1 m): dicker Rand, Käse mit Tropfen, Salamischeiben – „aufrecht“ (Rand unten, zum Halten in beiden Armen) oder „flach“; „bissen“ beißt die Spitze ab. · Größe ≈ 1 m · Halten: mit beiden Händen · Aliase: `pizzastueck`, `riesen_pizzastueck`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `lage` | `haengend` \\| `aufrecht` \\| `flach` | `aufrecht` | haengend = in beiden Armen, Rand oben unterm Kinn, Spitze unten (Gesicht bleibt frei – so fällt sie in die Arme); aufrecht = Rand unten, Spitze oben (zum Abbeißen); flach = liegt, Spitze nach vorn |
| `bissen` | ganze Zahl (≥ 0, ≤ 3) | `0` | so oft wurde schon abgebissen (Spitze fehlt) |
| `salami` | ganze Zahl (≥ 0, ≤ 8) | `6` | Anzahl Salamischeiben |
| `neigung` | Zahl (≥ -60, ≤ 60) | `12` | aufrecht: so viele Grad nach hinten gekippt |

### `riesenpuppe`

Große goldgrüne Schmetterlingspuppe, hängt an einem Ast (Ast y 7, Puppe y 1.2 bis 6.4, Mitte x 0); oeffnen = sie wackelt, reißt vorn auf und helles Licht kommt heraus. fenster = kleine leuchtende Fenster der Stadt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_chrysalis`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `fenster` | true/false | `true` | leuchtende Fenster |

### `riesenraupe`

Weiche grüne Riesenraupe mit Häuschen auf dem Rücken. Zu: kriecht am Boden (Füße y 0, 7 m lang von x -4 bis x 2.8, Kopf rechts bei x 2.6 y 1.0, schaut zur Kamera +Z). oeffnen = bäumt sich auf und wird zur Schlange: 5.6 m hoch, dicker Dreieckskopf in der Mitte (x 0, y 4.3), zwei riesige gelbe Augen klappen auf, der kleine echte Kopf sitzt unten als Nase. miene froh\|angst\|kaut. haengt = hängt kopfüber an einem Ast (Ast y 7). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_caterpillar`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `froh` \\| `angst` \\| `kaut` | `froh` | kleines Gesicht |
| `haeuser` | true/false | `true` | Häuschen |
| `haengt` | true/false | `false` | hängt kopfüber |
| `blick` | Zahl (≥ -1, ≤ 1) | `0` | Schlangenaugen schauen nach links/rechts |
| `niest` | true/false | `false` | zuckt |

### `riesenrochen`

Großer Rochen (9 m breit, Mitte y 0, Kopf bei +Z), schlägt langsam mit den Flügeln, Augen oben, Unterseite weiß mit Mund. oeffnen = bäumt sich auf und zeigt die Unterseite mit Mund (Blick +Z). miene. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_ray`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `wach` \\| `streng` \\| `angst` \\| `froh` | `streng` | Augen |
| `blickx` | Zahl (≥ -1, ≤ 1) | `0` | Blick |

### `riesensaege`

Riesige Zwei-Mann-Säge: langes, unten bauchiges Stahlblatt mit Zähnen und je einem roten Holzgriff an den Enden (läuft entlang x); „saegen“ = Sägezüge hin und her (0 = still – zum Tragen über dem Kopf mit "an": "max.haende", die Unterkante liegt dann auf den Händen). · Größe ≈ 1 m · Halten: mit beiden Händen · Aliase: `saege`, `zwei_mann_saege`, `giant_saw`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `laenge` | Zahl (≥ 1.5, ≤ 12) | `6` | Länge des Blatts (m) |
| `farbe` | Farbe | `#c9ced6` | Stahl |
| `griffe` | Farbe | `#c0392b` | Holzgriffe |
| `saegen` | Zahl (≥ 0, ≤ 4) | `0` | Sägezüge pro Sekunde (0 = still) |
| `hub` | Zahl (≥ 0.05, ≤ 2) | `0.45` | Weg eines Sägezugs zu jeder Seite (m) |

### `riesensandwich`

Dickes Sandwich. oeffnen = Bissen für Bissen weg. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `big_sandwich`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | aufgegessen |

### `riesenschildkroete`

Riesige uralte Schildkröte (Panzer 4.4 m lang, Oberseite begehbar auf 1.2 m Höhe), schwimmt mit Blick nach +Z. „oeffnen“ 0 = freundlich, 1 = beleidigt: Lider halb zu, Mund nach unten, schaut nach hinten. „taxi“ = gelbes Schild auf dem Panzer. Ursprung = Wasserlinie Mitte. · Größe ≈ 5 m · Halten: mit einer Hand · Aliase: `giant_turtle`, `turtle_taxi`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | beleidigt |
| `taxi` | true/false | `true` | Taxi-Schild |
| `farbe` | Farbe | `#5f9a4a` | Haut |
| `panzer` | Farbe | `#6a4a2c` | Panzer |

### `riesensepia`

Schwebender Tintenfisch (Sepia), 8 m lang, 5 m breit, Blick +Z, Kopfmitte bei y 0; Haut aus lauter winzigen Leuten mit Brettern. links/rechts (vom Betrachter vorn) = Muster vorher, zu_links/zu_rechts = nach der Welle (oeffnen). neigung hebt das Hinterteil (man sieht den Rücken). treibt farbe/arme/drehen/zerfall. augen, wimpern, brauen, herzen (drei schlagende Herzen). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `cuttlefish_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `links` | `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `natur` | linke Hälfte vorher |
| `rechts` | `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `natur` | rechte Hälfte vorher |
| `zu_links` | `gleich` \\| `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `gleich` | linke Hälfte nachher |
| `zu_rechts` | `gleich` \\| `natur` \\| `sand` \\| `koralle` \\| `schach` \\| `fels` \\| `disco` \\| `streifen` \\| `punkte` \\| `blau` \\| `tinte` \\| `rosa` \\| `maul` \\| `auge` \\| `gruen` \\| `zebra` \\| `dame` \\| `welle` \\| `bauch` \\| `puffer` | `gleich` | rechte Hälfte nachher |
| `treibt` | `farbe` \\| `arme` \\| `drehen` \\| `zerfall` | `farbe` | was oeffnen steuert |
| `drehwinkel` | Zahl (≥ -360, ≤ 360) | `180` | Drehung (Grad) bei treibt drehen |
| `arme` | Zahl (≥ 0, ≤ 1) | `0` | Arme: 0 hängen, 1 greifen nach vorn |
| `augen` | `wach` \\| `angst` \\| `muede` \\| `zu` \\| `wut` \\| `verliebt` \\| `zwinker` \\| `keine` | `wach` | Augen |
| `wimpern` | true/false | `false` | lange Wimpern |
| `brauen` | true/false | `false` | dicke böse Brauen |
| `herzen` | true/false | `false` | drei Herzen schlagen sichtbar |
| `puls` | Zahl (≥ 0.3, ≤ 4) | `1.2` | Herzschläge je Sekunde |
| `neigung` | Zahl (≥ -60, ≤ 80) | `32` | Hinterteil hoch (Grad) |
| `rolle` | Zahl (≥ -60, ≤ 60) | `0` | seitlich kippen (Grad) |
| `blickx` | Zahl (≥ -1, ≤ 1) | `0` | Blick seitlich |
| `blicky` | Zahl (≥ -1, ≤ 1) | `0` | Blick hoch/runter |

### `riesentor`

Burgtor der Riesen, 20 m hoch: zwei Türme, Gitterstäbe, oben hängen Wolken fest. oeffnen = das Gitter hebt sich. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_gate`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `stein` | Farbe | `#5f6a86` | Stein |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Gitter oben |

### `riesentropfen`

Riesiger, schimmernder Wassertropfen, der schwebt ("groesse" = Radius in m): bricht den Sternenhimmel, glänzt und wabert; kocht, vereist mit Zacken, wird auseinandergezogen oder zur Träne mit dem Effekt „riesentropfen“, platzt mit „tropfen_platzt“. · Größe ≈ 2 m · Halten: mit beiden Händen · Aliase: `grosser_tropfen`, `wasserkugel`, `giant_drop`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#0f5fd0` | Tiefe des Wassers |
| `farbe_hell` | Farbe | `#5fe0ff` | helles, durchleuchtetes Wasser |
| `leuchten` | Zahl (≥ 0, ≤ 3) | `1` | wie hell das Wasser von innen leuchtet |
| `wackeln` | Zahl (≥ 0, ≤ 1) | `0.04` | Grund-Wabern (0.04 = ruhig, 0.2 = zittert stark) |
| `kochen` | Zahl (≥ 0, ≤ 1) | `0` | brodelt (0 … 1) |
| `hitze` | Zahl (≥ 0, ≤ 1) | `0` | linke Seite glüht orange (0 … 1) |
| `frost` | Zahl (≥ 0, ≤ 1) | `0` | rechte Seite weiß gefroren (0 … 1) |
| `eis` | Zahl (≥ 0, ≤ 1.5) | `0` | Eiszacken aus der rechten Hälfte (0 … 1) |
| `dehnen` | Zahl (≥ 0, ≤ 2) | `0` | zur Seite gezogen (0.6 = deutlich) |
| `taille` | Zahl (≥ 0, ≤ 0.95) | `0` | in der Mitte eingeschnürt (0 … 0.9) |
| `traene` | Zahl (≥ 0, ≤ 1) | `0` | Tränenform: oben spitz (0 … 1) |
| `klein` | Zahl (≥ 0, ≤ 1) | `0` | geschrumpft (0 = volle Größe, 1 = weg) |
| `zacken` | ganze Zahl (≥ 0, ≤ 80) | `34` | Anzahl Eiszacken |

### `riesenvogel`

Riesiger runder blauer Vogel mit orangem Bauch und großem Schnabel (6.4 m hoch, Füße y 0, Blick +Z; Kopf y 4.9). miene hungrig\|froh\|angst. fliegt = Flügel schlagen, Füße angezogen. oeffnen (nur mit reiss) = der Reißverschluss am Bauch geht auf und eine kleine grüne Raupe schaut heraus (y 2.4). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_bird`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `hungrig` \\| `froh` \\| `angst` | `hungrig` | Gesicht |
| `fliegt` | true/false | `false` | fliegt |
| `reiss` | true/false | `false` | Reißverschluss sichtbar |

### `riesenwaechter`

Furchterregender goldener Riesen-Wächter (4.3 m) mit Dämonenmaske – in Wahrheit nur eine hohle Pappfigur: Der Effekt „oeffnen“ klappt die Vorderseite wie zwei Türen auf, innen (Boden bei y = 0.2) steht dann ein kleiner Soldat (eigene Figur an dieselbe Stelle stellen). · Größe ≈ 4.3 m · Halten: mit einer Hand · Aliase: `fake_giant_guard`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#d9a02e` | Rüstung |
| `maske` | Farbe | `#b3261e` | Maske |
| `auge` | Farbe | `#fff04a` | Augen |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `riesenzunge`

Riesige lila nasse Zunge, kommt von oben hinten (Ursprung des Requisits = Ziel am Boden). modus kommt: senkt sich, Spitze bei y 0.9; leckt: wischt von links nach rechts in Höhe hoehe quer vorbei (Breite ±weite); nimmt: kommt herunter, wickelt sich um Kevin (die Ziege ist eingebaut, steht erst da) und zieht ihn hoch. oeffnen steuert alles. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_tongue`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `modus` | `kommt` \\| `leckt` \\| `nimmt` | `kommt` | Bewegung |
| `hoehe` | Zahl (≥ 0.3, ≤ 14) | `2.2` | Höhe beim Lecken |
| `weite` | Zahl (≥ 1, ≤ 14) | `4` | Breite beim Lecken |
| `dicke` | Zahl (≥ 0.1, ≤ 3) | `0.42` | Dicke |
| `farbe` | Farbe | `#b45fd0` | Farbe |

### `roboter`

Klötzchen-Roboter mit leuchtenden Augen (≈ 1.2 m; kleiner über „groesse“). · Größe ≈ 1.25 m · Halten: mit beiden Händen · Aliase: `robot`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#9aa7b4` |  |

### `rohrfisch`

Klempner-Fisch: langer dünner mintgrüner Fisch, steht aufrecht (3.4 hoch), Stirnlampe, Werkzeuggürtel, Pömpel, rosa Hausschuhe. zwei = der neue Klempner in Rosa. tut: steht \| redet \| winkt \| sucht \| zittert. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `plumber_fish`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `redet` \\| `winkt` \\| `sucht` \\| `zittert` | `steht` | was er tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Gesicht |
| `zwei` | true/false | `false` | der neue Klempner (rosa) |

### `roter_brief`

Roter Brief der Götter wie unser Vorschaubild: dunkelroter Umschlag mit Goldkante, großes Wachssiegel mit goldener Krone und Stern (leuchtet), innen eine Karte mit Text – öffnet sich mit dem Effekt „oeffnen“ (Klappe schwingt nach hinten, die Karte gleitet heraus) oder gleich mit "offen": 1; Siegel-Seite = vorne. · Größe ≈ 0.36 m · Halten: mit beiden Händen · Aliase: `goetterbrief`, `brief_der_goetter`, `red_letter`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `text` | Text (≤ 60 Zeichen) | "" | Text auf der Karte im Brief (Großbuchstaben, z. B. "YOU ARE TOO STRONG.") |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand: 0 = zu (Siegel vorn), 1 = offen, Karte herausgezogen |
| `leuchten` | Zahl (≥ 0, ≤ 3) | `1` | wie stark Krone und Siegel golden glühen (0 = gar nicht) |
| `neigung` | Grad | `0` | nach hinten kippen (Grad): 0 = aufrecht, 90 = liegt flach mit dem Siegel nach oben |
| `versatz` | [x, y, z] | `[0,0,0]` | Verschiebung [seitlich, hoch, vorn] in m – mit "an": "max.kopf", [0, -0.3, 0.28], "groesse": 1.25 und "offen": 1 klebt der offene Brief vor dem Gesicht eines Kindes, die Karte mit Text darüber |
| `farbe` | Farbe | `#a3161c` | Umschlag (dunkelrot) |
| `kante` | Farbe | `#d9a441` | Goldkante |
| `siegel` | Farbe | `#2b0609` | Wachs (schwarz-rot) |
| `gold` | Farbe | `#f2c14e` | Krone und Stern |
| `papier` | Farbe | `#f6e7c6` | Karte im Brief |
| `textfarbe` | Farbe | `#7d0f15` | Schrift auf der Karte |

### `rotestelefon`

Altes Telefon auf einem kleinen Tisch (1.35 m hoch, Fuß y 0); der Hörer hüpft beim Klingeln (klingelt). farbe wählbar. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `boss_phone`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `klingelt` | true/false | `true` | Hörer hüpft |
| `farbe` | Farbe | `#e02a3a` | Farbe |

### `rotstift`

Großer roter Buntstift (≈ 0.42 m) mit Goldring und Radiergummi – „aufrecht“ getragen (Spitze oben), zum „zeichnen“ geneigt (Spitze unten vorn), „liegend“ oder in der „faust“ (Stummel zeigen: Spitze ragt oben aus der Hand); kurz mit fester „dicke“ = abgenutzter Stummel. · Größe ≈ 0.42 m · Halten: mit einer Hand · Aliase: `roter_stift`, `zauberstift`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `haltung` | `aufrecht` \\| `zeichnen` \\| `liegend` \\| `faust` | `aufrecht` | aufrecht = Spitze nach oben, zeichnen = Spitze nach unten vorn, liegend = flach (z. B. auf dem Tisch), faust = in der Faust, Spitze ragt oben schräg nach vorn heraus – Arm dazu nach vorn heben (z. B. „zeigen“ zur Kamera), sonst steckt sie im Ärmel (Stummel: laenge 0.12, dicke 0.022) |
| `farbe` | Farbe | `#e0302a` |  |
| `laenge` | Zahl (≥ 0.03, ≤ 2) | `0.42` | Länge in Metern (abgenutzt: 0.25, 0.14, Stummel 0.06 – dazu „dicke“ 0.022, sonst wird er auch dünner) |
| `dicke` | Zahl (≥ 0, ≤ 0.2) | `0` | Dicke (Radius) in m; 0 = passend zur Länge wie bisher (0.022 bei 0.42 m) – für einen kurzen, abgenutzten Stift 0.022 |

### `rucksack`

Schulrucksack mit Vordertasche. · Größe ≈ 0.45 m · Halten: mit einer Hand · Aliase: `schulranzen`, `backpack`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e0403a` |  |

### `saeulenstueck`

Einzelne griechische Marmorsäule (2 m) mit goldenem Kapitell, zum Umwerfen und Zerschlagen. Ursprung = Boden. · Größe ≈ 2 m · Halten: mit einer Hand · Aliase: `broken_column`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 0.5, ≤ 8) | `1.5` | Höhe des Schafts (m) |

### `sagentelefon`

Lustiges Sagen-Telefon ans Ohr: „art“ muschel (Drachenkönig) \| knochen (König der Toten) \| gold (Himmel, mit Gabel). · Größe ≈ 0.3 m · Halten: mit einer Hand · Aliase: `shell_phone`, `bone_phone`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `muschel` \\| `knochen` \\| `gold` | `muschel` | Form |

### `salathai`

Großer blauer Hai von vorn mit Lätzchen (etwa 7 breit, 6 hoch). tut: guckt (kommt näher) \| gruebelt (Kopf schief) \| geht (gelangweilt). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `confused_shark`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `guckt` \\| `gruebelt` \\| `geht` | `guckt` | was er tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Augen |

### `salatkind`

Riesiges Kind (Block-Stil) hinter dem Tisch, nur Kopf, Schultern und Hände (etwa 10 breit, 10 hoch, Kopfmitte y 6.2). tut: guckt \| ekel (Zunge raus, grüne Backen) \| schiebt (Hand schiebt nach rechts, offen) \| freut \| gabel (hält Gabel hoch; offen = Gabel sinkt). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_kid_table`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `guckt` \\| `ekel` \\| `schiebt` \\| `freut` \\| `gabel` | `guckt` | was es tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Augen |

### `salatkram`

Kram für die Salat-Stadt: gabel (Riesengabel, offen = saust von oben herab), crouton (Schule, offen = riesiger Brotwürfel fällt darauf), regen (dicke Tropfen Salatsoße), pfuetze (Soßenpfütze mit Flasche), ei (großes rosa Ei, offen = springt auf, Baby hüpft heraus), babys (neun kleine Drachen, offen = spielen Radieschen), pudding (großer grüner Wackelpudding mit Kirsche, offen = kleine Fenster gehen an, Augen schauen), hund (Riesenhund von vorn, offen = streckt angeekelt die Zunge raus), pizza (vermooste Pizzaschachtel), schild (Tafel, schrift), scheinwerfer (Bühnenlicht mit Stern). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `salad_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `gabel` \\| `crouton` \\| `regen` \\| `pfuetze` \\| `ei` \\| `babys` \\| `pudding` \\| `hund` \\| `pizza` \\| `schild` \\| `scheinwerfer` | `gabel` | was |
| `schrift` | Text | `SALAD\|TOWN` | Text, Zeilen mit \| |

### `salzturm`

Riesiger Salzstreuer (2.4 m hoch, Fuß y 0) mit Aufschrift SALT. oeffnen = kippt nach vorn (+X) und Salz rieselt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `giant_salt`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `sandburg`

Sandburg mit vier Türmen und Fähnchen. · Größe ≈ 0.9 m · Halten: mit beiden Händen · Aliase: `sandschloss`

_keine Parameter_

### `sandeimer`

Sandeimer mit Schaufel. · Größe ≈ 0.3 m · Halten: mit einer Hand · Aliase: `eimer`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f7cf2d` |  |

### `sandstrahl`

Sand rieselt aus hoehe herunter auf einen Haufen (Fuß y 0). oeffnen = der Haufen wächst von klein auf groß. dusche = mit Brausekopf und Rohr. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `sand_shower`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `hoehe` | Zahl (≥ 0.3, ≤ 6) | `2.2` | Fallhöhe (m) |
| `breite` | Zahl (≥ 0.05, ≤ 2) | `0.25` | Breite des Strahls |
| `haufen` | Zahl (≥ 0.05, ≤ 2) | `0.5` | Größe des Haufens |
| `dusche` | true/false | `false` | Brausekopf |

### `saugnapfhaus`

Haus in einem riesigen Saugnapf (Ring 4 m, Blick +Z, Boden y 0). oeffnen = der Saugnapf zieht sich zusammen und wackelt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `suction_house`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `farbe` | Farbe | `#8fd0ff` | Hausfarbe |

### `saurierkevin`

Kevin, kleiner grüner „Saurier“ mit winzigen Armen und Reißverschluss am Bauch, etwa 3.4 breit, 5.2 hoch. tut: steht \| redet \| winkt \| klatscht (Arme zu kurz) \| bruellt \| frisst (happen im Maul) \| springt \| zittert \| pyjama (offen: Kapuze klappt zurück, gelbes Küken schaut heraus). schale = Eierschale auf dem Kopf. happen: nichts \| briefkasten \| haltestelle. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `pajama_dino`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `redet` \\| `winkt` \\| `klatscht` \\| `bruellt` \\| `frisst` \\| `springt` \\| `zittert` \\| `pyjama` | `steht` | was er tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Augen |
| `schale` | true/false | `false` | Eierschale auf dem Kopf |
| `happen` | `nichts` \\| `briefkasten` \\| `haltestelle` | `nichts` | was er im Maul hat |

### `schattengrinsen`

Schwarzer, zackiger Schatten flach auf dem Boden, in dem ein breiter roter Mund mit Zähnen aufgeht („oeffnen“ 0 = nur Schatten, 1 = Grinsen). Ursprung = Boden, Mund zeigt zur Kamera (+Z). · Größe ≈ 1.4 m · Halten: mit einer Hand · Aliase: `shadow_grin`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grinsen offen |

### `schattenkind`

Lebender Schatten eines Kindes mit zwei Dutts (flach, 1.9 m hoch, steht senkrecht an der Wand, Blick +Z). oeffnen = hebt die Hand und winkt. augen = weiße Schlitzaugen und Grinsen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `living_shadow`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `augen` | true/false | `false` | Augen und Grinsen |

### `schattenkoenig`

The Shadow King: König aus Schatten (3.3 m hoch, 2.4 m breit, Fuß y 0, Blick +Z) mit Trichterkrone, Umhang, großen Händen und weißen Augenschlitzen, Neonrand. pose steht\|boxt\|befiehlt\|greift\|wirft\|winkt\|stopp\|taucht: oeffnen führt die Pose aus (boxt = Schlag zur Kamera, taucht = steigt aus dem Boden). bote = Posttasche und Karte sind zu sehen. augen schlitz\|gross\|froh. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `shadow_king`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `pose` | `steht` \\| `boxt` \\| `befiehlt` \\| `greift` \\| `wirft` \\| `winkt` \\| `stopp` \\| `taucht` | `steht` | Haltung |
| `augen` | `schlitz` \\| `gross` \\| `froh` | `schlitz` | Augen |
| `bote` | true/false | `false` | Posttasche und Karte |
| `rand` | Farbe | `#ff3a5a` | Neonrand |
| `krone` | true/false | `true` | mit Krone |

### `schattenwesen`

Lebender 3D-Schatten aus dunklen Klötzen mit leuchtendem Neonrand (Fuß y 0, Blick +Z). art nia (1.9 m, zwei Dutts, Jacke, Stiefel), klonk (Glockenritter mit Hammer, 3 m), socke (2 m), sofa (3 m breit), pip (Postbote mit Hut, Tasche und leuchtender Karte). pose steht\|winkt\|stiefel\|springt\|faellt\|liegt\|weint\|kampf\|jubelt\|liest\|faengt\|traegt: oeffnen steuert, wie weit die Pose ausgeführt ist (faellt = kippt nach vorn um, sofa/klonk/socke: Schlag bzw. Hüpfer). gesicht leer\|schlitz\|laecheln\|traenen. halter = Schild in beiden Händen (Text). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `shadow_fighter`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `nia` \\| `klonk` \\| `socke` \\| `sofa` \\| `pip` | `nia` | wessen Schatten |
| `pose` | `steht` \\| `winkt` \\| `stiefel` \\| `springt` \\| `faellt` \\| `liegt` \\| `weint` \\| `kampf` \\| `jubelt` \\| `liest` \\| `faengt` \\| `traegt` | `steht` | Haltung |
| `gesicht` | `leer` \\| `schlitz` \\| `laecheln` \\| `traenen` | `leer` | Gesicht |
| `rand` | Farbe | `#a04aff` | Neonrand |
| `halter` | Text | `-` | Text auf dem Schild, - = keins |

### `schattenwink`

Flacher schwarzer Schatten an einer Wand mit drei Köpfen und sechs Armen; „oeffnen“ 0 = starr wie die Statue, 1 = ein Arm geht hoch und winkt, dazu ein kleines rotes Lächeln. Ursprung = Unterkante Mitte, Vorderseite +Z. · Größe ≈ 3.4 m · Halten: mit einer Hand · Aliase: `waving_shadow`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | winkt |

### `schatztruhe`

Schatztruhe voll leuchtendem Gold (Deckel öffnet mit „oeffnen“). · Größe ≈ 0.8 m · Halten: mit beiden Händen · Aliase: `truhe`, `treasure_chest`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand: 0 = zu, 1 = offen (animiert: Effekt „oeffnen“) |

### `schild`

Schild auf einem Pfosten mit eigenem Text (z. B. „Zu verkaufen“, „Achtung!“). · Größe ≈ 1.6 m · Halten: mit beiden Händen · Aliase: `sign`, `tafel`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `text` | Text (≤ 60 Zeichen) | `HALLO!` | Text auf dem Schild |
| `farbe` | Farbe | `#f6ecd4` | Schildfarbe |
| `textfarbe` | Farbe | `#2b1d14` |  |
| `rand` | Farbe | `#b9834f` |  |
| `schrift` | `fredoka` \\| `lilita` \\| `hand` | `lilita` |  |
| `breite` | Zahl (≥ 0.3, ≤ 4) | `1.1` | Breite des Schilds in Metern |
| `hoehe` | Zahl (≥ 0, ≤ 3) | `1.2` | Höhe der Schildmitte über dem Boden (0 = ohne Pfosten, liegt am Boden) |

### `schilf`

Dichter Schilfbusch am Ufer (Ursprung unten Mitte, Breite entlang x): Halme, Blätter und Rohrkolben – man kann sich dahinter verstecken; mit „oeffnen“ (oder „offen“) biegen sich die Halme in der Mitte zur Seite, wie von Händen beiseitegeschoben. · Größe ≈ 1.5 m · Halten: mit beiden Händen · Aliase: `reeds`, `schilfrohr`, `schilfbusch`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `breite` | Zahl (≥ 0.4, ≤ 8) | `1.8` | Breite in m (entlang x) |
| `tiefe` | Zahl (≥ 0.2, ≤ 3) | `0.6` | Tiefe in m (entlang z) |
| `hoehe` | Zahl (≥ 0.4, ≤ 3) | `1.5` | Höhe der Halme in m (ein Kind ist 1.38 m) |
| `dichte` | Zahl (≥ 5, ≤ 200) | `85` | Halme pro m² (85 = dicht genug, um ein sitzendes Kind zu verstecken) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 = geschlossen, 1 = in der Mitte weit auseinandergebogen (Effekt „oeffnen“ macht es live) |
| `luecke` | Zahl (≥ 0.1, ≤ 1) | `0.6` | Anteil der Breite, der sich öffnet |
| `farbe` | Farbe | `#5f9a3a` | Halme |
| `kolben` | true/false | `true` | braune Rohrkolben an den Spitzen |
| `kolbenfarbe` | Farbe | `#6b4426` |  |

### `schirmherr`

Riesiger blau-weißer Sonnenschirm, Bespannung zur Kamera (Radius 4, Mitte y 4.6), darunter schauen nur zwei gelbe Turnschuhe hervor. offen 0 bis 1 = Schirm geht auf (offen ohne Angabe: zu). tut: steht \| redet (wackelt) \| kommt (watschelt) \| knie (hält einen Ring hoch) \| fliegt (Wind trägt ihn weg, offen = wie weit). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `umbrella_guy`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `redet` \\| `kommt` \\| `knie` \\| `fliegt` | `steht` | was er tut |
| `auf` | true/false | `true` | ist schon offen |
| `dunkel` | true/false | `false` | nur dunkler Umriss mit gelben Augen |

### `schleimhai`

Dunkelblauer Hai von der Seite (schaut nach rechts, etwa 6 breit), cremefarbener Bauch. tut: schwimmt \| beisst (offen = Maul weit auf) \| voll (Maul voller Schleim, grün im Gesicht) \| frisur (Schleim als schicke Tolle) \| pfarrer (Tolle, Fliege und Buch) \| flieht (offen: schwimmt links weg). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `hair_gel_shark`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `schwimmt` \\| `beisst` \\| `voll` \\| `frisur` \\| `pfarrer` \\| `flieht` | `schwimmt` | was er tut |
| `links` | true/false | `false` | schaut nach links |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `schleimkram`

Kram für die Schleim-Stadt: hund (Hund schwebt in Schleimblase), suppe (Topf mit Schleimsuppe und Schild), bett (Bett steckt senkrecht in der Straße), tafel (Schild; schrift, \| = neue Zeile), loeffel (Löffel; offen = Schleim wächst riesig heraus), schwaenze (zwei Schwänze, rosa und mint, Nummern; offen = der zweite kommt), senkel (riesige Schleife zwischen zwei Laternen, Opas Schuh; offen = geht auf), torte (Hochzeitstorte), mond (Mond wird von Schleim getroffen; offen), drueben (andere Stadt hängt kopfüber von oben, Leute winken). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `slime_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `hund` \\| `suppe` \\| `bett` \\| `tafel` \\| `loeffel` \\| `schwaenze` \\| `senkel` \\| `torte` \\| `mond` \\| `drueben` | `hund` | was |
| `schrift` | Text | `NO SCHOOL\|SLIME DAY` | Aufschrift, \| = neue Zeile |

### `schlinger`

Der Schlinger, eine Riesenschlange (Kopf 9 m breit, offen 10 m hoch, Blick nach +Z): nachtviolette Würfel-Schuppen, türkise Punkte, zwei runde gelbe Augen, stumpfe weiße Zähne, rosa Zunge; dahinter Körperbögen. oeffnen = Maul geht auf. wach false = Augen zu, das offene Maul sieht aus wie ein dunkles Tor. stimmung: hungrig, traurig, froh, niesen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `the_swallower`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#5e4cc0` | Schuppen |
| `wach` | true/false | `true` | Augen offen und leuchtend |
| `stimmung` | `hungrig` \\| `traurig` \\| `froh` \\| `niesen` | `hungrig` | Augenausdruck |
| `koerper` | true/false | `true` | Körperbögen dahinter |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Maul: 0 zu, 1 weit offen |

### `schmelzhaus`

Buntes Haus (3 m hoch, Fuß y 0), das beim Öffnen weich wird, zusammensackt und in einer grünen Pfütze endet. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `melting_house`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `farbe` | Farbe | `#ffd2dc` | Wand |
| `dach` | Farbe | `#8a4fd6` | Dach |

### `schmetterlingsnetz`

Schmetterlingsnetz am langen Stiel. · Größe ≈ 1.4 m · Halten: mit einer Hand · Aliase: `kescher`, `netz`, `butterfly_net`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffffff` | Netz |
| `stiel` | Farbe | `#b9834f` |  |

### `schnabelgast`

Gast (2.7 m hoch, Blick +Z), der sein Teil zurückwill: ente (weiß, blauer Matrosenhut; teil = Schnabel), biber (braun, grüne Latzhose, große Zähne; teil = Schwanz, sonst Pflaster am Po), otter (schmal, Schnurrhaare; teil = Schwimmfüße, sonst rosa Hasen-Pantoffeln). miene boese\|froh\|weich; oeffnen = schimpft mit den Armen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `part_owner`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `ente` \\| `biber` \\| `otter` | `ente` | wer |
| `teil` | true/false | `false` | hat sein Teil |
| `miene` | `boese` \\| `froh` \\| `weich` | `boese` | Gesicht |

### `schnabelkram`

Kleinkram für die Schnabeltier-Stadt: lampe (Stehlampe 2.6 m, oeffnen = geht an), handy (Riesenhandy 2.4 m am Kabel mit Batterie; oeffnen = lädt), verbot (Tafel: Lampe, Toaster, Fernseher durchgestrichen), kerze (Kerze auf Hocker), dose (Konservendosen mit Biss-Spuren), bett (Bett mit elektrischer Heizdecke, Kabel; oeffnen = glüht), schnabel (Riesenschnabel von oben über y 3; oeffnen = senkt sich 2 m), uhr (Wecker mit Aufschrift schrift), tuer (Haustür im Rahmen; oeffnen = geht auf), zettel (Mietvertrag), rechnung (Rechnung mit Betrag schrift), gebiss (große Biberzähne 0.5 m breit, vor den Mund setzen), teile (Schnabel, Schwanz und Füße auf einem Haufen), fuesse\|schwanz\|schnabelteil (einzelnes Teil auf Podest), schatten (große Schnabelspur auf dem Boden). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `platypus_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `lampe` \\| `handy` \\| `verbot` \\| `kerze` \\| `dose` \\| `bett` \\| `schnabel` \\| `uhr` \\| `tuer` \\| `zettel` \\| `rechnung` \\| `gebiss` \\| `teile` \\| `fuesse` \\| `schwanz` \\| `schnabelteil` | `lampe` | was |
| `schrift` | Text | `4:00` | Aufschrift |

### `schneckenkram`

Kleinkram der Schneckenstadt. art gurt = orangefarbener Haltegurt mit Schnalle quer vor drei stehenden Leuten (3.4 breit, Höhe y 0.85, an zwei Pfosten; davor stellen, z +0.35). art suppe = großer Suppentopf (1.1 breit) mit Deckel und Klammern, Deckel klappert; offen = Deckel fliegt hoch, Suppe spritzt. art tuer = Schleimtür von innen, 3 m hoch, durchscheinend, tropft; offen = bemalt sich von unten nach oben rosa mit Blumen. art medaille = Goldmedaille mit rotem Band (0.8 breit). art salat = Salatkopf (1.6 breit). art tomate = angebissene Riesentomate (1.6 breit). art ringkissen = Kissen mit zwei Ringen. art laufblume = Gänseblümchen auf zwei Beinen mit Turnschuhen (2.6 hoch); offen 0..1 = rennt von links (x -4) nach rechts (x 4) vorbei. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `snail_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `gurt` \\| `suppe` \\| `tuer` \\| `medaille` \\| `salat` \\| `tomate` \\| `ringkissen` \\| `laufblume` | `gurt` | was |

### `schneedecke`

Riesige Steppdecke aus Schnee (8 m breit, 5 m tief, wölbt sich 1.7 m hoch über einen Schläfer, Länge in X): weiße und eisblaue Kissen mit Zimtstern-Knöpfen, atmet sanft. rodeln = Schlittenspur darüber. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `snow_blanket`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `rodeln` | true/false | `false` | Schlittenspur |

### `schornstein`

Gemauerter Schornstein fürs Dach: einzelne Ziegel mit hellen Fugen, Kappe und Tontopf; auf Wunsch schief und mit einer Lücke (genau so groß wie der Brocken im Mondrücken). Kippen im Film: Effekt „oeffnen“ (0 = gerade, 1 = 8° schief). · Größe ≈ 3.4 m · Halten: mit beiden Händen · Aliase: `kamin_dach`, `chimney`, `schlot`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#a8483a` | Ziegelfarbe (wie das Dach) |
| `fuge` | Farbe | `#e4d8c6` | Fugenfarbe |
| `breite` | Zahl (≥ 0.3, ≤ 3) | `0.8` | Kantenlänge (m) |
| `hoehe` | Zahl (≥ 0.5, ≤ 8) | `3.4` | Höhe ohne Kappe (m) – so weit nach unten bauen, dass er im Dach steckt |
| `schief` | Zahl (≥ 0, ≤ 1) | `0` | wie schief er von Anfang an steht (1 = 8° zur eigenen rechten Seite) |
| `luecke` | true/false | `false` | oben fehlen drei Ziegel |
| `luecke_seite` | `vorn` \\| `rechts` \\| `hinten` \\| `links` | `vorn` | Seite der Lücke |
| `topf` | true/false | `true` | Tontopf oben |

### `schrank`

Kleiderschrank mit zwei Türen (öffnen mit „oeffnen“ – zum Verstecken!). · Größe ≈ 2 m · Halten: mit beiden Händen · Aliase: `kleiderschrank`, `wardrobe`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f2e6d0` |  |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand: 0 = zu, 1 = ganz offen (animiert öffnen: Effekt „oeffnen“) |

### `schuetzenkram`

Kleinkram für die Schützenfisch-Stadt: spritz (Wasserstrahl trifft bei y 2 und platzt; oeffnen über etwa 0,8 s), schirm (kaputter Regenschirm über einer Figur, Fliege oben drauf), duschen (Laden: SHOWERS, eine Spinne im Schaufenster), finger (Feuerwehr-Finger, der zeigt), uhr (12 Uhr mittags), zeugnis (Tafel mit Gesichtern: nur Opa angekreuzt), foto (Bilderrahmen: Opa, Eimer, Fisch; oeffnen = Decke weg), eimer (Fischbaby im Eimer), wanne (Fisch füllt die Badewanne), lupe, kopf (Opas riesige Glatze mit Fliege; stadt = mit Stadt; schuss = Strahlen gehen daneben), fliege (Riesen-Fliege mit winziger Stadt und Schild), brille (Schwimmbecken-Brille), schild (schrift). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `archerfish_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `spritz` \\| `schirm` \\| `duschen` \\| `finger` \\| `uhr` \\| `zeugnis` \\| `foto` \\| `eimer` \\| `wanne` \\| `lupe` \\| `kopf` \\| `fliege` \\| `brille` \\| `schild` | `spritz` | was |
| `stadt` | true/false | `false` | Stadt auf der Fliege |
| `schuss` | true/false | `false` | Strahlen daneben |
| `schrift` | Text | `HELP` | Aufschrift, \| = neue Zeile |

### `schuhpaar`

Ein Paar Schuhe, ordentlich nebeneinander (Spitzen nach vorn). „art“ kind (bunte Turnschuhe) \| riese (fast ein Meter lange, geflickte Schnabelschuhe des Pfeifers). Effekt „oeffnen“ mit zu=true: der schiefe Schuh rückt gerade. · Größe ≈ 0.45 m · Halten: mit beiden Händen · Aliase: `pair_of_shoes`, `kinderschuhe`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `kind` \\| `riese` | `kind` | welche Schuhe |
| `farbe` | Farbe | `#ff6fa5` | Schuhfarbe |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 1 = ein Schuh liegt schief |

### `schulbank`

Schultisch für Kinder mit Ablagefach (Platte 0.62 m hoch). · Größe ≈ 0.8 m · Halten: mit beiden Händen · Aliase: `schultisch`, `pult`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#d9b27c` | Tischplatte |
| `gestell` | Farbe | `#4a6fa5` |  |

### `schuldenrolle`

Endlos langer Papierstreifen (Kleingedrucktes) – hängt von oben (Ursprung = obere Kante, Papier geht nach unten, schaut nach +Z) und rollt sich mit dem Effekt „oeffnen“ 0→1 ab; unten bleibt die Papierrolle. · Größe ≈ 3 m · Halten: mit beiden Händen · Aliase: `endless_receipt`, `terms`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `laenge` | Zahl (≥ 0.5, ≤ 60) | `8` | Länge ganz ausgerollt (m) |
| `breite` | Zahl (≥ 0.1, ≤ 20) | `1.6` | Breite (m) |
| `titel` | Text (≤ 28 Zeichen) | `TERMS & CONDITIONS` | Überschrift |
| `rot` | Text (≤ 28 Zeichen) | `YOU OWE US EVERYTHING` | rote Zeile (wiederholt) |
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | schon beim Start ausgerollt |
| `wehen` | Zahl (≥ 0, ≤ 1) | `0.3` | flattert |

### `schulhaus_klein`

Kleines rotes Schulhaus (3.6 m breit, 3.6 m hoch, Blick +Z) mit Schild SCHOOL, Glockenturm und besorgtem Fenster-Gesicht. oeffnen = es zittert und duckt sich. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `tiny_school`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `schild` | Text | `SCHOOL` | Schild |

### `schulstuhl`

Kleiner Schulstuhl (Sitzhöhe 0.36 m). · Größe ≈ 0.75 m · Halten: mit beiden Händen · Aliase: –

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e0703a` |  |

### `schwanzkiste`

Riesiger Pappkarton (6 m breit, 2.6 m hoch, Fuß y 0) mit Aufschrift, aus dem elf bunte Schwänze mit Häuschen ragen und winken. oeffnen = Klappen gehen auf und die Schwänze kommen hoch. tanz = sie tanzen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `box_of_tails`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `text` | Text | `MY TAILS` | Aufschrift |
| `tanz` | Zahl (≥ 0, ≤ 1) | `0.2` | wie wild |

### `schwanzstadt`

Der abgeworfene Gecko-Schwanz als kleine Stadt (5.4 m lang quer in x, liegt auf y 0, Mitte x 0), am dicken Ende rechts ein Pflaster. tanz 0..1 = zappelt, hüpft und schlägt um sich. salto = dreht sich in der Luft. neu = rosa Gummischwanz mit Schwimmbad. haeuser aus = kahl. farbe für andere Schwänze. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `tail_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tanz` | Zahl (≥ 0, ≤ 1) | `0` | wie wild |
| `salto` | true/false | `false` | Rolle in der Luft |
| `neu` | true/false | `false` | neuer Schwanz |
| `haeuser` | true/false | `true` | Häuschen |
| `farbe` | Farbe |  | andere Hautfarbe |

### `schwimmbrille`

Schwimmbrille mit Band (zum Zeigen in der Hand). · Größe ≈ 0.15 m · Halten: mit einer Hand · Aliase: `taucherbrille`, `goggles`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#2ec4b6` |  |

### `schwimmring`

Rot-weiß gestreifter Schwimmring. · Größe ≈ 0.7 m · Halten: mit beiden Händen · Aliase: `schwimmreifen`, `rettungsring`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e0403a` |  |

### `seeauge`

Riesiges Auge im Seegrund (13 × 9 m, liegt flach, Blick nach oben; param steht: true = aufrecht, Blick +Z, Mitte y 4.5). Geschlossen sieht es aus wie ein altes Steintor mit Runen und Kette. oeffnen = das Tor klappt als Lider auf, dahinter glüht das Auge und schaut umher. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `lake_eye`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `steht` | true/false | `false` | aufrecht statt liegend |
| `farbe` | Farbe | `#ff5a2a` | Iris |

### `seeklinge`

Riesenschwert, dessen Knauf der Zauberlöffel ist. Ursprung = Griffmitte. laenge = Klinge in Metern; haengt: true = Klinge zeigt nach unten (wird am Griff aus dem See gezogen), sonst nach oben. Leuchtende Runen laufen die Klinge entlang. oeffnen = Runen strahlen hell. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `lake_sword`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `laenge` | Zahl (≥ 2, ≤ 40) | `26` | Klingenlänge |
| `haengt` | true/false | `false` | Klinge nach unten |

### `seekram`

Kleinkram für die Seepferdchen-Stadt: vorhang (Fenster mit Vorhängen, nr = Farbe 0–5; oeffnen = Farbe wird die nächste), garnele (Riesengarnele 2 m, zappelt), teller (Teller mit einem Salatblatt und Schild DIET), bauch (große Bauchwand 4.4 m; oeffnen = von innen tritt ein Fuß dagegen), stein (runder grauer Stein, schaut nicht), zucker (Zuckerglas, leer; oeffnen = wird voll), haus (leeres Häuschen 3 m, oeffnen = Tür geht auf), zahl (Zähltafel mit Aufschrift schrift), magen (Röntgenbild: Bauch ohne Magen), kringel (Schwanz hält Pflanze; oeffnen = lässt los), herz (Herzen steigen). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `seahorse_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `vorhang` \\| `garnele` \\| `teller` \\| `bauch` \\| `stein` \\| `zucker` \\| `haus` \\| `zahl` \\| `magen` \\| `kringel` | `vorhang` | was |
| `nr` | Zahl (≥ 0, ≤ 5) | `0` | Farbe |
| `schrift` | Text | `1000` | Aufschrift |

### `seelenbuch`

Riesiges aufgeschlagenes Buch der Toten (1.7 m breit, Ursprung = Unterkante, zum Betrachter geneigt). Rechte Seite: großer Name („name“) mit Unterzeile („zeile“); „viele“ = beide Seiten voller Namen. Effekt „oeffnen“ zieht den roten Strich durch den Namen (0–1). · Größe ≈ 1.7 m · Halten: mit beiden Händen · Aliase: `book_of_the_dead`, `buch_der_toten`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `name` | Text (≤ 24 Zeichen) | `WUKONG` | großer Name rechts |
| `zeile` | Text (≤ 30 Zeichen) | `AGE: 342` | kleine Zeile darunter |
| `seite` | Text (≤ 24 Zeichen) | `BOOK OF\|THE DEAD` | Text links („\|“ = neue Zeile) |
| `viele` | true/false | `false` | viele Namen auf beiden Seiten |
| `neigung` | Zahl (≥ -90, ≤ 90) | `58` | Neigung (0 = flach, 90 = senkrecht) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Strich im Grundzustand |

### `seepferdbabys`

Baby-Seepferdchen mit je einem Häuschen am Rücken. art zehn (10 größere Stück wie schwarm), schwarm (30 Stück wirbeln um die Mitte y 3, oeffnen = strömen aus der Mitte heraus), viele (90 Stück füllen das Bild), eins (ein großes Baby 4.2 m, Farbe nr 0–5), kette (halten sich am Schwanz fest, waagerechte Reihe auf y 2.6, länge = Anzahl), ferne (einzelne, weit verstreut). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `baby_seahorses`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `schwarm` \\| `zehn` \\| `viele` \\| `eins` \\| `kette` \\| `ferne` | `schwarm` | was |
| `nr` | Zahl (≥ 0, ≤ 5) | `0` | Farbe |
| `laenge` | Zahl (≥ 1, ≤ 24) | `7` | Anzahl in der Kette |
| `seite` | Zahl (≥ -180, ≤ 180) | `30` | Drehung |

### `seeriese`

Freundlicher Stein-Moos-Riese (26 m hoch, Fuß y 0, Blick +Z): das Königsschloss sitzt als Hut auf dem Kopf, der See liegt als blauer Kragen um den Hals (y 11), Kopfmitte (0,15,2), Augen y 16, Mund y 12.8. miene muede\|hungrig\|froh\|weint\|staunt, loeffel: true = hält das Seeschwert als Löffel in der rechten Hand (x −8), helm… oeffnen = Mund weit auf. suppe: true = Kragen voller Suppe. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `lake_giant`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `muede` \\| `hungrig` \\| `froh` \\| `weint` \\| `staunt` | `staunt` | Gesicht |
| `loeffel` | true/false | `false` | hält den Riesenlöffel |
| `suppe` | true/false | `false` | Kragen voller Suppe |
| `schloss` | true/false | `true` | Schloss als Hut |

### `seewaffe`

Leuchtende Waffe aus dem See (Griff im Ursprung, zeigt nach oben): art speer, axt, schild oder bogen, farbe = Leuchtfarbe. · Größe ≈ 1.3 m · Halten: mit einer Hand · Aliase: `lake_weapon`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `speer` \\| `axt` \\| `schild` \\| `bogen` | `speer` | Waffe |
| `farbe` | Farbe | `#ff7ad8` | Leuchtfarbe |

### `seewasser`

Wasser für den Ort waffensee (Ursprung in die Welt-Mitte setzen: pos [0,0,0]): leuchtende Klotz-Wellen, Oberfläche y −0.35. oeffnen = der See sinkt bis zum Grund und verschwindet. blasen = Blasen steigen bei (0,0,-4) auf. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `lake_water`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `blasen` | true/false | `false` | Blasen |

### `seifenbaron`

Baron Bubble: vornehme Riesen-Seifenblase (2.4 m breit, mit Hut 3.5 m hoch, Blick +Z), schwebt, schillert, Zylinder, Monokel, Zwirbelbart. oeffnen = zerplatzt in Tropfen. lacht = hüpft und Mund auf; miene. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `baron_bubble`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `stolz` \\| `lacht` \\| `entsetzt` | `stolz` | Gesicht |

### `sessel`

Dicker Ohrensessel. · Größe ≈ 1 m · Halten: mit beiden Händen · Aliase: `armchair`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#8f4f8f` | Bezug |

### `siegelzettel`

Schmaler gelber Papierstreifen mit rotem Siegel (eigene Zeichen: ein Berg über einem Affenkopf), glüht. Mit „oeffnen“ rollt er sich von unten ab und löst sich. Ursprung = Mitte, schaut nach +Z. · Größe ≈ 1 m · Halten: mit einer Hand · Aliase: `paper_seal`, `talisman`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `glut` | Zahl (≥ 0, ≤ 1) | `0.45` | Leuchten |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 = klebt, 1 = gelöst |

### `siegglocke`

Goldene Siegesglocke an einem roten Holzbogen (2.2 m breit, 3 m hoch); oeffnen = läutet. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `golden_bell`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `sirene`

Alarm-Mast (3 m) mit zwei Trichtern und drehendem Rotlicht. an_ = leuchtet und wackelt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `siren`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `laut` | true/false | `true` | Alarm läuft |

### `skizzenbuch`

Gelber Zeichenblock (0.34 × 0.44 m) mit Spirale links: Deckel klappt auf („offen“ bzw. Effekt „oeffnen“), auf der Seite ein Buntstift-Bild (leer, pizza, sportwagen, einhorn, huhn, buddy; die Hunde des Jungen buddy_krakelig, buddy_krakelig2, buddy_mittel, buddy_besser), das mit dem Effekt „bild_entsteht“ Strich für Strich entsteht und mit „blaettern“ umgeblättert wird – auf Wunsch mit großem rotem Stift an der Zeichenspitze. · Größe ≈ 0.45 m · Halten: mit beiden Händen · Aliase: `zeichenblock`, `sketchbook`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `zeichnung` | `leer` \\| `pizza` \\| `sportwagen` \\| `einhorn` \\| `huhn` \\| `buddy` \\| `buddy_krakelig` \\| `buddy_krakelig2` \\| `buddy_mittel` \\| `buddy_besser` | `leer` | Bild auf der Seite |
| `fortschritt` | Zahl (≥ 0, ≤ 1) | `1` | wie weit das Bild gezeichnet ist (0 = leer, 0.95 = fast fertig, 1 = fertig); der Effekt „bild_entsteht“ ändert es mit der Zeit |
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | 0 = zu (gelber Deckel oben), 1 = aufgeschlagen (Deckel links daneben) |
| `neigung` | Zahl (≥ -90, ≤ 90) | `0` | Kippen um die vordere Kante: 0 = liegt flach, 60–80 = Seite zeigt nach vorn (Bild herzeigen) |
| `farbe` | Farbe | `#f7c600` | Einband |
| `stift` | true/false | `false` | großer roter Stift liegt auf dem Block – die Spitze folgt dem Zeichnen |
| `stift_farbe` | Farbe | `#e0302a` | Farbe des Stifts |
| `stift_laenge` | Zahl (≥ 0.04, ≤ 0.6) | `0.36` | Länge des Stifts in m (kürzer = abgenutzt; 0.08 = Stummel) |
| `hand` | true/false | `false` | Zeichenhand für Nahaufnahmen: Klötzchen-Hand mit Ärmel hält den Stift und kommt von rechts ins Bild (schaltet „stift“ ein) – die echte Figur dann außerhalb des Bilds lassen |
| `aermel` | Farbe | `#1e88ff` | Ärmelfarbe der Zeichenhand (wie das Oberteil der Figur) |
| `haut` | Farbe | `hell` | Hautfarbe der Zeichenhand (hell, mittel … oder #rrggbb) |
| `hand_groesse` | Zahl (≥ 0.3, ≤ 1.6) | `0.66` | Größe der Hand wie die Figur (0.66 = Kind, 1 = Erwachsener) |
| `papier` | Zahl (≥ 0.4, ≤ 1) | `1` | Helligkeit des Papiers – kleiner (z. B. 0.7), wenn das Blatt in hellem Licht weiß überstrahlt |

### `socken`

Ein Paar Socken (1 m hoch, schräg nach vorn, Ursprung unten Mitte). oeffnen faltet sie zu einem Päckchen. farbe frei (Standard grau). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `gray_socks`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `farbe` | Farbe | `#9aa0aa` | Farbe |
| `dreht` | true/false | `true` | pendelt langsam |

### `sockenheld`

Lefty: lebende Ringelsocke (0.9 m breit, 1.6 m hoch, Blick +Z), rot-weiß gestreift, blaues Bündchen als Frisur, Knopfaugen verschieden groß, gestopfter Flicken. oeffnen = zieht sich lang wie Gummi (2.2-fach). seite -1 = Righty (Spiegelbild). platt = flach wie Papier; brennt = Flämmchen; nass = tropft und dunkler; miene. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `lefty`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | `links` \\| `rechts` | `links` | linke oder rechte Socke |
| `miene` | `mut` \\| `sucht` \\| `traurig` \\| `froh` \\| `angst` | `mut` | Gesicht |
| `platt` | true/false | `false` | platt |
| `brennt` | true/false | `false` | brennt |
| `nass` | true/false | `false` | nass |
| `huepft` | true/false | `false` | hüpft |

### `sockenregen`

Bunte Ringelsocken. art = regen (oeffnen 0→1 = fallen vom Himmel und bleiben liegen), strahl (oeffnen = werden von (0,1,0) nach vorn oben ausgespuckt) oder wand (hängen schwebend als Tunnel um die Mitte, ziehen bei oeffnen nach unten vorbei). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `sock_rain`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `modus` | `regen` \\| `strahl` \\| `wand` | `regen` | Bewegung |
| `weite` | Zahl (≥ 1, ≤ 18) | `9` | Breite |
| `menge` | ganze Zahl (≥ 5, ≤ 260) | `140` | Anzahl |
| `gross` | Zahl (≥ 0.2, ≤ 2) | `0.6` | Größe |

### `sockenschrank`

Kommode mit zwei Schubladen (1.6 m breit, 1.5 m hoch, Blick +Z), in der Lade liegen Socken. lade = 1 (obere) oder 2 (untere); oeffnen zieht sie heraus. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `sock_drawer`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `lade` | ganze Zahl (≥ 1, ≤ 2) | `1` | welche Schublade |
| `farbe` | Farbe | `#a8713f` | Holz |
| `socken` | true/false | `true` | Socken in der Lade |

### `sofa`

Gemütliches Sofa mit Kissen (Sitzhöhe ≈ 0.46 m) – auch als Möbel-Haustier. · Größe ≈ 2.9 m · Halten: mit beiden Händen · Aliase: `couch`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#3f6fb5` | Bezug |
| `plaetze` | ganze Zahl (≥ 2, ≤ 3) | `3` | Sitzplätze |
| `kissenfarbe` | Farbe | `#f2c14e` | Kissen |

### `sofagus`

Gus: lebendes Sofa (4 m breit, 2.3 m hoch, Blick +Z), pflaumenblau mit Senf-Kissen, Schlafaugen auf der Lehne, Mund = Spalt zwischen Sitz und Lehne. bewegt: maul (Spalt geht auf), stehen (Beine fahren aus, 2 m höher), klappen (Schlafsofa-Riese: Matratzen-Schild, Arme, Beine; 6 m hoch). miene schlaeft\|huh\|wach\|mut; glut = Licht aus dem Spalt; steht = schon auf Beinen; riese = schon ausgeklappt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `gus_couch`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `bewegt` | `maul` \\| `stehen` \\| `klappen` | `maul` | was oeffnen bewegt |
| `miene` | `schlaeft` \\| `huh` \\| `wach` \\| `mut` | `schlaeft` | Gesicht |
| `glut` | Zahl (≥ 0, ≤ 1) | `0` | Licht aus dem Spalt |
| `steht` | true/false | `false` | auf Beinen |
| `riese` | true/false | `false` | ausgeklappt |
| `schnarchen` | true/false | `false` | bebt beim Schnarchen |

### `soldatenflug`

Reihen kleiner Himmelssoldaten, die mit dem Effekt „oeffnen“ (federn aus, dauer = „flugzeit“) im hohen Bogen davonfliegen wie Kegel: „schlag“ links/rechts = der Schlag fegt durch die Reihen, mitte = Explosion nach außen. Landen weich auf den Wolken (nichts passiert ihnen). · Größe ≈ 6 m · Halten: mit einer Hand · Aliase: `flying_soldiers`, `kegelsoldaten`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `himmel` \\| `affen` | `himmel` | wer fliegt |
| `reihen` | ganze Zahl (≥ 1, ≤ 16) | `5` | Reihen |
| `spalten` | ganze Zahl (≥ 1, ≤ 24) | `12` | je Reihe |
| `abstand` | Zahl (≥ 0.2, ≤ 4) | `1.2` | Abstand |
| `hoehe` | Zahl (≥ 0.1, ≤ 4) | `1.7` | Größe |
| `schlag` | `links` \\| `rechts` \\| `mitte` | `links` | Schlagrichtung: der Schlag kommt von … |
| `wucht` | Zahl (≥ 0.1, ≤ 8) | `1` | Flugweite |
| `flugzeit` | Zahl (≥ 0.3, ≤ 6) | `1.6` | Sekunden für den ganzen Flug |
| `tempo` | Zahl (≥ 0, ≤ 6) | `1.4` | Marschieren davor |
| `fall` | Zahl (≥ 0, ≤ 40) | `9` | Schwerkraft |
| `boden` | Zahl (≥ -60, ≤ 60) | `0` | Höhe, auf der sie landen |

### `sonnenball`

Die Sonne als leuchtender Ball mit drehenden Würfel-Strahlen (Durchmesser 1 m bei Größe 1, Ursprung Mitte unten), wahlweise mit Gesicht. „kraft“ 0–1 = Helligkeit (kleiner Wert = fast aus). · Größe ≈ 1 m · Halten: mit einer Hand · Aliase: `mini_sun`, `sonne`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `kraft` | Zahl (≥ 0, ≤ 1.6) | `1` | Helligkeit |
| `strahlen` | true/false | `true` | Würfel-Strahlen |
| `licht` | Zahl (≥ 0, ≤ 40) | `6` | Lampe auf die Umgebung (0 = keine) |
| `gesicht` | `keins` \\| `schlaeft` \\| `froh` \\| `schreck` | `keins` | kleines Gesicht vorn |

### `sonnenbarke`

Goldenes Boot der Sonne (9 m, Bug nach +Z): niedriger Bug (Gesichter bleiben frei), kurzes Heck mit Lotus-Knospe, türkis-rote Bänder, Deck auf y 0.55, hinten ein Sockel (y 1.0, z −2.5) für den sonnenball. oeffnen = Boot kippt zur Seite (gestrandet). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `sun_boat`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 gerade, 1 gestrandet und schief |

### `sonnenblumen`

Reihe großer Würfel-Sonnenblumen im Holzkasten: offen 0 = welk, braun, Kopf hängt; oeffnen richtet sie auf, sie werden grün und gelb. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `sunflowers`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | Zahl (≥ 1, ≤ 12) | `5` | Blumen |
| `breite` | Zahl (≥ 0.5, ≤ 8) | `2.4` | Breite (m) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 welk, 1 blüht |

### `sonnenruder`

Langes Ruder (2.3 m) mit goldenem Blatt oben – auch als Kampfstab der Kapitänin. Griff in der Mitte. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `golden_oar`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#8a5a34` | Holz |

### `sonnenschirm`

Großer gestreifter Sonnenschirm mit Ständer. · Größe ≈ 2.5 m · Halten: mit beiden Händen · Aliase: `parasol`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e0403a` |  |
| `farbe2` | Farbe | `#ffffff` |  |
| `radius` | Zahl (≥ 0.5, ≤ 3) | `1.2` |  |

### `spechtkram`

Kleinkram für die Specht-Stadt: foto (großer Bilderrahmen 2 m mit doppelt und dreifach verwackeltem Gesicht), butter (Milchflasche zittert; oeffnen = wird ein Block Butter), boote (neun bunte Boote gestapelt, 3 m hoch), boot (ein Ruderboot 2 m, zum Hineinsetzen, y Sitz 0.5), karte (Schautafel: Vogelkopf von der Seite, die rosa Zunge läuft einmal um den Schädel, ein Bus fährt darauf), eichel (Eichel 1.8 m mit Gesicht), tuer (Rindenwand 2.6 m mit runder Tür, oeffnen = Tür geht auf, warmes Licht), zettel (Papier 2 m mit Schrift), bett (Bett mit riesiger Eichel darin; oeffnen = Eichel fällt hinein), bogen (Hochzeitsbogen mit Blumen und Ringen), wecker (Wecker mit Schrift 5:00, wackelt), loch (runde Baumlöcher mit Eicheln, 4 breit), haltestelle (Bushaltestelle mit Schild BUS, darunter nichts als eine rosa Zungenstraße; oeffnen = Straße flutscht weg). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `woodpecker_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `still` | true/false | `false` | nichts wackelt (es ist ruhig) |
| `art` | `foto` \\| `butter` \\| `boote` \\| `boot` \\| `karte` \\| `eichel` \\| `tuer` \\| `zettel` \\| `bett` \\| `bogen` \\| `wecker` \\| `loch` \\| `haltestelle` | `foto` | was |
| `schrift` | Text | `NO MORE KNOCKING` | Aufschrift |

### `speerkranz`

Viele Speere, die von allen Seiten auf einen Punkt zeigen (Ursprung = der Punkt, z. B. auf Gesichtshöhe). Effekt „oeffnen“ mit zu=true stößt sie bis kurz vor das Ziel; offen = weit weg. Zittern leicht. · Größe ≈ 3 m · Halten: mit einer Hand · Aliase: `spear_ring`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 2, ≤ 24) | `10` | Speere |
| `radius` | Zahl (≥ 0.2, ≤ 3) | `0.62` | Abstand der Spitzen vom Ziel (zu) |
| `weite` | Zahl (≥ 0.2, ≤ 8) | `2.4` | so weit sind sie offen zusätzlich weg |
| `laenge` | Zahl (≥ 0.8, ≤ 6) | `2.6` | Speerlänge |
| `winkel_von` | Zahl (≥ -180, ≤ 180) | `-22` | Bogen von (Grad, 0 = rechts, 90 = oben) |
| `winkel_bis` | Zahl (≥ -180, ≤ 360) | `202` | Bogen bis |
| `tiefe` | Zahl (≥ 0, ≤ 1.4) | `0.5` | wie stark sie auch von vorn/hinten kommen |
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | Grundzustand |
| `dicke` | Zahl (≥ 0.4, ≤ 3) | `1` | Dicke |
| `farbe` | Farbe | `#e8f2ff` | Spitzen |
| `band` | Farbe | `#d62f28` | Quasten |

### `sperrmuell_berg`

Haushoher Berg aus alten Dingen (Uhren, Stühle, Radios, Kommoden, Lampen …, ≈ 7 × 4.6 m) mit Schnee obendrauf. oeffnen = alle Augen gehen auf (0 schläft, 1 wach und böse). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `junk_pile`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Augen auf |
| `breite` | Zahl (≥ 2, ≤ 14) | `7` | Breite (m) |

### `spiegelmenge`

Menge Leute (1.7 m, Füße y 0, Blick +Z), jeder hält ein farbiges Spiegel-Schild vor dem Bauch. oeffnen: eng = 0.8 m Abstand (Kuscheln, grün) → weit = weit Meter Abstand (rot); die Farbe wechselt mit. farbe/nach wählbar. gesicht froh\|baff\|panik\|genervt. Mitte bleibt frei, wenn loch gesetzt ist (Radius in Metern). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `mirror_crowd`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `anzahl` | ganze Zahl (≥ 1, ≤ 300) | `70` | Leute |
| `spalten` | ganze Zahl (≥ 1, ≤ 30) | `9` | Leute pro Reihe |
| `eng` | Zahl (≥ 0.5, ≤ 4) | `0.85` | Abstand vorher |
| `weit` | Zahl (≥ 0.5, ≤ 12) | `3` | Abstand nachher |
| `farbe` | `gruen` \\| `gelb` \\| `orange` \\| `rot` \\| `tiefrot` | `gruen` | vorher |
| `nach` | `gruen` \\| `gelb` \\| `orange` \\| `rot` \\| `tiefrot` | `rot` | nachher |
| `gesicht` | `froh` \\| `baff` \\| `panik` \\| `genervt` | `froh` | Gesicht |
| `loch` | Zahl (≥ 0, ≤ 6) | `0` | freie Mitte |

### `spiegelpfuetze`

Glänzende Pfütze (5 × 3.4 m, flach auf y 0.02), in der sich der Himmel spiegelt; kleine Ringe laufen über das Wasser. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `mirror_puddle`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `spielbrett`

Damebrett 6 × 6 mit dickem Holzrahmen und Messingecken (0.6 m breit), liegt auf dem Tisch. Oberkante 4 cm über der Unterseite; Feldmitten im Abstand von 8.8 cm (x und z = ±0.044, ±0.132, ±0.22). · Größe ≈ 0.56 m · Halten: mit beiden Händen · Aliase: `damebrett`, `game_board`, `checkers_board`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f4e9cf` | helle Felder |
| `farbe2` | Farbe | `#33508f` | dunkle Felder |
| `rand` | Farbe | `#7a4a2a` | Holzrahmen |

### `spielstein`

Eckiger Spielstein (7 cm) mit Stufe für das Spielbrett (steht mit y = 0.04 über der Brett-Unterseite), z. B. Silber "#e6ecf8" oder Koralle "#ff6a3d"; als Dame doppelt so hoch. · Größe ≈ 0.07 m · Halten: mit einer Hand · Aliase: `damestein`, `game_piece`, `checker`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#e6ecf8` |  |
| `leuchten` | Zahl (≥ 0, ≤ 2) | `0.05` | eigenes Leuchten |
| `dame` | true/false | `false` | zwei Steine übereinander |

### `sportwagen`

Flacher Sportwagen (≈ 4.3 m) in glänzendem Gold mit rotem Rennstreifen, Heckspoiler und Goldfelgen – fährt mit „bewegen“ (Räder drehen sich). · Größe ≈ 4.3 m · Halten: mit beiden Händen · Aliase: `goldener_sportwagen`, `sports_car`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f2bf2a` | Lack (Gold) |
| `streifen` | Farbe | `#e2412f` | Rennstreifen |
| `felgen` | Farbe | `#ffe07a` | Felgen |

### `stadtaal`

Riesiger dunkelblauer Zitteraal mit gelbem Bauch (Blick +Z, etwa 7.5 hoch, Körper liegt in Schlangenlinien dahinter), Häuser auf Kopf und Rücken, orange Zipfelmütze auf der Schwanzspitze, Leuchtpunkte am Körper. strom: an\|aus\|wechsel (oeffnen schaltet aus)\|start (oeffnen schaltet an); blitz = Blitze um den Kopf; lampen = bunte Christbaumlichter am Körper; leer = ohne Häuser; seite; miene. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `eel_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | Zahl (≥ -180, ≤ 180) | `0` | Drehung |
| `strom` | `an` \\| `aus` \\| `wechsel` \\| `start` | `an` | Strom |
| `blitz` | true/false | `false` | Blitze um den Kopf |
| `lampen` | true/false | `false` | bunte Lichter |
| `leer` | true/false | `false` | ohne Häuser |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `stadtangler`

Riesige Anglerfisch-Dame von vorn, Blick +Z (Bauch y 0.4, Scheitel y 5.2, breit 5.6): rundes Gesicht mit rosa Lippen und spitzen Zähnen, Stadt auf dem Kopf, vorn hängt an der Angel eine Straßenlaterne (y 6.4, z 3). oeffnen = Maul auf (0 zu … 1 riesig). farbe lila\|gruen, miene froh\|schock\|satt\|gier\|verliebt\|muede, licht = Laterne an, nurlampe = nur die Laterne ist im Dunkeln zu sehen, bauch = dicker Bauch, mann = winziger Ehemann-Fisch hängt rechts an der Backe. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `anglerfish_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `farbe` | `lila` \\| `gruen` | `lila` | Farbe |
| `miene` | `froh` \\| `schock` \\| `satt` \\| `gier` \\| `verliebt` \\| `muede` | `froh` | Gesicht |
| `licht` | true/false | `true` | Laterne an |
| `nurlampe` | true/false | `false` | nur Laterne |
| `bauch` | true/false | `false` | dicker Bauch |
| `mann` | true/false | `false` | Ehemann an der Backe |

### `stadtast`

Riesiger Tagschläfer auf einem Ast (etwa 6.5 breit, 5 hoch), Kopf rechts, riesige gelbe Augen. wer rosa = unser Planet mit Häusern und Propellermütze, sonst Nachbarn ohne Stadt. tut: vogel \| redet \| zittert \| ast (braun, gestreckt, Augen zu) \| spaeht (Ast, Augenschlitze offen) \| wird_ast (offen 0–1) \| wacht_auf (offen 0–1: Ast wird Vogel). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `branch_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `wer` | `rosa` \\| `blau` \\| `gruen` \\| `gelb` \\| `lila` \\| `rot` | `rosa` | wer |
| `tut` | `vogel` \\| `redet` \\| `zittert` \\| `ast` \\| `spaeht` \\| `wird_ast` \\| `wacht_auf` | `vogel` | was er tut |
| `miene` | `wach` \\| `schock` \\| `froh` \\| `muede` \\| `genervt` \\| `traurig` \\| `zu` | `wach` | Gesicht |
| `schaut` | Zahl (≥ -1, ≤ 1) | `0` | Blick links/rechts |
| `links` | true/false | `false` | gespiegelt |

### `stadtaxolotl`

Riesige rosa Axolotl-Dame von vorn, Blick +Z (Boden y 0, Kopf Mitte y 2.7, Scheitel y 4.1, breit 7): breiter Kopf, dauerndes Lächeln, je drei rote Feder-Kiemen, Stadt auf dem Kopf, zwei Vorderbeine; auf dem rechten (x 1.6 … 3.6) steht Opas blaues Haus. bein dran \| weg (Stummel mit Pflaster) \| ab (oeffnen = Bein ploppt ab und schwebt nach rechts oben vorn davon) \| waechst (oeffnen 0 … 1 = neues Bein wächst); socke = Ringelsocke am rechten Bein; opas = alle Häuser sehen aus wie Opas Haus; miene froh\|schock\|zwinkern\|muede. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `axolotl_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `bein` | `dran` \\| `weg` \\| `ab` \\| `waechst` | `dran` | rechtes Bein |
| `socke` | true/false | `true` | Ringelsocke |
| `opas` | true/false | `false` | alle Häuser wie Opas |
| `miene` | `froh` \\| `schock` \\| `zwinkern` \\| `muede` | `froh` | Gesicht |

### `stadtbaer`

Riesiger Eisbär, sitzt (Blick +Z, etwa 7 hoch) mit Häusern auf dem Kopf, gelbem Schwimmring und rosa Flip-Flops. farbe weiss\|gruen\|schwarz; wandel = oeffnen färbt ihn weiß zu grün; fluffig = riesiges Puschelfell; schaum = Badeschaum; schleier = Brautschleier; paste = Zahnpasta auf dem Kopf; leckt = oeffnen: Zunge leckt über die Häuser; schnueffelt = Nase wackelt; mama = Bärenmama mit Lockenwicklern, Perlenkette, Handtasche (ohne Häuser; leckt = Daumen zum Mund); seite; miene; leer. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `bear_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | Zahl (≥ -180, ≤ 180) | `0` | Drehung |
| `farbe` | `weiss` \\| `gruen` \\| `schwarz` | `weiss` | Fellfarbe |
| `wandel` | true/false | `false` | oeffnen: wird grün |
| `fluffig` | true/false | `false` | Puschelfell |
| `schaum` | true/false | `false` | Badeschaum |
| `schleier` | true/false | `false` | Brautschleier |
| `paste` | true/false | `false` | Zahnpasta |
| `leckt` | true/false | `false` | oeffnen: leckt |
| `schnueffelt` | true/false | `false` | Nase wackelt |
| `mama` | true/false | `false` | Bärenmama |
| `leer` | true/false | `false` | ohne Häuser |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `stadtbaertier`

Riesiges fliederfarbenes Bärtierchen (Kopf rechts, etwa 8 breit, 6 hoch) mit acht verschiedenen Socken und Häusern auf dem Rücken. tut: steht \| redet \| winkt \| trocknet (offen 0–1: zieht Beine und Kopf ein, schrumpft zur dunkelroten Rosine) \| schnarcht (ist schon Rosine, Schlafblase) \| streckt (offen 0–1: aus der Rosine wieder groß). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `waterbear_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `redet` \\| `winkt` \\| `trocknet` \\| `schnarcht` \\| `streckt` | `steht` | was es tut |
| `stadt` | true/false | `true` | Häuser |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `stadtbaum`

Runder Comic-Baum (2.6 m, Fuß y 0). treibt weg: wird mit Wurzeln nach oben herausgerissen und verschwindet; waechst: wächst aus der Erde. zahl = mehrere nebeneinander entlang X (Abstand 1.5). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `town_tree`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `treibt` | `weg` \\| `waechst` | `weg` | was oeffnen macht |
| `farbe` | Farbe | `#3fae4a` | Krone |
| `zahl` | ganze Zahl (≥ 1, ≤ 12) | `1` | Bäume |
| `reihen` | ganze Zahl (≥ 1, ≤ 6) | `1` | Reihen nach hinten |
| `liegt` | Zahl (≥ -180, ≤ 180) | `0` | seitlich gekippt (Grad) |

### `stadtbiber`

Riesenbiber von vorn (Füße y 0, 5.9 m hoch, Kopf y 4.0, flacher Schwanz rechts bis x 3.6), Blick +Z: gelber Bauhelm mit Haus, Bleistift am Ohr, große orange Zähne. miene froh\|schlaf\|irre\|peinlich\|traurig\|stolz\|wacht (oeffnen: Augen gehen auf). haelt nichts\|stock\|stamm\|haus (vor der Brust). nagt = kaut schnell, Späne fliegen. stadt = Häuser auf Schultern, Helm, Schwanz. von_hinten geht über richtung 180. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `beaver_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `froh` \\| `schlaf` \\| `irre` \\| `peinlich` \\| `traurig` \\| `stolz` \\| `wacht` | `froh` | Gesicht |
| `haelt` | `nichts` \\| `stock` \\| `stamm` \\| `haus` | `nichts` | in den Pfoten |
| `nagt` | true/false | `false` | nagt |
| `stadt` | true/false | `true` | Häuser |

### `stadtbuerste`

Die „Haarbürste“: rosa Stachelkugel (3 m hoch) auf einem Holzstamm als Griff (links). Sieht erst nur wie eine Bürste aus; wach = Igelin mit Gesicht nach vorn (+Z), oeffnen = ein Auge geht auf (ohne wach) bzw. sie redet (mit wach). schleier = Brautschleier; blatt = Blätter und Schnarch-Z. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `hairbrush_love`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | Zahl (≥ -180, ≤ 180) | `0` | Drehung |
| `wach` | true/false | `false` | Gesicht da |
| `schleier` | true/false | `false` | Brautschleier |
| `blatt` | true/false | `false` | Herbstblätter |
| `griff` | true/false | `true` | Stamm als Griff |

### `stadtdampfkaefer`

Riesiger Bombardierkäfer von der Seite (schaut nach rechts, etwa 7 breit, 5.5 hoch) mit Stadt auf dem Rücken. tut: steht \| redet \| zittert \| schiesst (offen 0–1: heißer Dampfstrahl aus dem Po nach links) \| geht (offen 0–1 = 6 weit nach rechts, tropfnass). links = schaut nach links. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `bombardier_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `redet` \\| `zittert` \\| `schiesst` \\| `geht` | `steht` | was er tut |
| `links` | true/false | `false` | schaut nach links |
| `stadt` | true/false | `true` | Häuser |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `stadtdorn`

Riesiger Dornteufel mit Stadt auf dem Rücken (etwa 8 breit, 6.3 hoch): echter Kopf rechts unten mit Schal (Mitte etwa x 2.35, y 2.6), falscher Kopf mit Zylinder oben im Nacken (x 1, y 4.2). tut: steht \| geht (schaukelt) \| trinkt (Wasser läuft an der Haut hoch) \| redet (echter Kopf) \| beule (falscher Kopf redet). offen 0–1 = echter Kopf versteckt sich unten; lebt = falscher Kopf ist wach. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `thorny_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `geht` \\| `trinkt` \\| `redet` \\| `beule` | `steht` | was er tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Gesicht |
| `beule` | `wach` \\| `froh` \\| `schock` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Gesicht der Beule, wenn sie lebt |
| `lebt` | true/false | `false` | falscher Kopf lebt |

### `stadtechse`

Riesige Echse mit Stadt auf dem Rücken rennt nach rechts übers Wasser (etwa 7 breit, 5.4 hoch), Kopf rechts schaut in die Kamera. tut: rennt \| schneller \| isst (Hotdog beim Rennen) \| krampf (Bein zittert; offen 0–1: wird langsam) \| steht \| geht (ganz langsam) \| redet. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `lizard_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `rennt` \\| `schneller` \\| `isst` \\| `krampf` \\| `steht` \\| `geht` \\| `redet` | `rennt` | was sie tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Gesicht |

### `stadteule`

Riesige runde Eule von vorn, Blick +Z (Füße y 0, Körper bis y 3.4, Kopf Mitte y 4.4, Scheitel y 5.9, Stadt bis 7): nachtblaue Federn, heller Gesichtsschleier in Herzform, bernsteinfarbene Augen, gelb-rot geringelte Beinlinge; Stadt auf dem Kopf dreht sich mit. dreh = Kopfdrehung in Grad am Anfang; bis = Kopfdrehung bei oeffnen 1 (dazwischen weich); hinten = ganzer Vogel von hinten; flug = Flügel ausgebreitet und schlagend, Füße angezogen; farbe blau \| braun; miene froh\|schock\|zu\|wuetend\|lauscht; maus = Maus mit Haus sitzt auf dem Rücken. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `owl_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `dreh` | Zahl (≥ -360, ≤ 360) | `0` | Kopfdrehung Anfang |
| `ende` | Zahl (≥ -720, ≤ 720) | `0` | Kopfdrehung bei oeffnen 1 |
| `hinten` | true/false | `false` | von hinten |
| `flug` | true/false | `false` | fliegt |
| `farbe` | `blau` \\| `braun` | `blau` | Federn |
| `miene` | `froh` \\| `schock` \\| `zu` \\| `wuetend` \\| `lauscht` | `froh` | Gesicht |
| `maus` | true/false | `false` | Maus auf dem Rücken |
| `starr` | true/false | `false` | blinzelt nie |

### `stadtfaultier`

Faultier mit bemoostem Fell und bunter Stadt auf dem Rücken, Gesicht immer zur Kamera (+Z). pose haengt: hängt am mitgelieferten Ast (Ast y 6.4, Körper y 3.5, Kopf links bei x -2.3 y 3.7, Häuser hängen kopfüber nach unten bis y 1.6). klettert: am mitgelieferten Stamm (x 1.3), Stadt links; oeffnen = rutscht ganz langsam 3 m tiefer. sitzt: sitzt auf dem Boden (Höhe 5.4 m, Mitte x 0), Stadt links, oeffnen = hebt den langen Arm nach rechts (offen 1 = Hand hoch bei x 3.2 y 5.3; offen 0.78 = Hand vorn bei x 3.9 y 4.1). armvoll = Häuschen auf der Hand. miene froh\|schlaf\|muede\|schock\|lieb. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `sloth_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `pose` | `haengt` \\| `klettert` \\| `sitzt` | `haengt` | Haltung |
| `miene` | `froh` \\| `schlaf` \\| `muede` \\| `schock` \\| `lieb` | `lieb` | Gesicht |
| `stadt` | true/false | `true` | Häuser |
| `armvoll` | true/false | `false` | Leute und Häuser auf der Hand |

### `stadtfetzen`

Riesiger gelbgrüner Fetzenfisch mit grünen Tang-Blättern, roter Fliege und Häusern auf dem Rücken, schaut schräg nach links (etwa 9 breit, 7.6 hoch, Kopf bei x -2.5, y 5.3). tut: steht \| schwimmt \| salat (ganz starr, offen = Blätter werden groß) \| redet \| stolz \| weint \| schock \| dreht (offen = Kopf zur Kamera) \| verbeugt. eier: rosa Eier am Schwanz. flossen: die durchsichtigen Flossen leuchten. einauge: nur ein Auge offen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `leafy_dragon_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `schwimmt` \\| `salat` \\| `redet` \\| `stolz` \\| `weint` \\| `schock` \\| `dreht` \\| `verbeugt` | `steht` | was er tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Augen |
| `eier` | true/false | `false` | rosa Eier am Schwanz |
| `flossen` | true/false | `false` | durchsichtige Flossen leuchten |
| `einauge` | true/false | `false` | nur ein Auge offen |

### `stadtflamingo`

Riesiger Flamingo im Profil (Blick nach rechts, +X), steht auf einem Bein mit gelbem Turnschuh (y 0), Körper Mitte (−0.3, 3.6), S-Hals, Kopf bei (1.6, 6.3), Stadt auf dem Rücken, ein Haus auf dem Kopf, gesamt bis y 7.4. oeffnen = das versteckte zweite Bein kommt herunter (geballter Fuß leuchtet, Ende bei etwa (1.1, 1.0)). seite = Drehung in Grad (−40 = halb zur Kamera); farbe rosa\|grau\|gruen\|bunt; frisst = Kopf hängt kopfüber unten bei (3.0, 0.9); kippt = schwankt stark; leer = ohne Stadt; miene froh\|schock\|zu\|niest. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `flamingo_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | Zahl (≥ -180, ≤ 180) | `0` | Drehung |
| `farbe` | `rosa` \\| `grau` \\| `gruen` \\| `bunt` | `rosa` | Farbe |
| `frisst` | true/false | `false` | Kopf unten |
| `kippt` | true/false | `false` | schwankt stark |
| `leer` | true/false | `false` | ohne Stadt |
| `miene` | `froh` \\| `schock` \\| `zu` | `froh` | Gesicht |

### `stadtfleder`

Riesige orangefarbene Fledermaus (Blick nach vorn +Z) mit Häusern auf dem Kopf zwischen den Ohren und gelber Schlafmaske. Normal: fliegt aufrecht mit schlagenden Flügeln (y 1.5 bis 7.5). haengt = kopfüber an einem Ast (Ast y 6.3, Häuser unten); wandel = oeffnen dreht sie vom Hängen zum Fliegen. schlaf = Maske über den Augen; schreit = oeffnen reißt den Mund auf; kreis = fliegt im Kreis; seite = Drehung in Grad; miene; leer = ohne Häuser. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `bat_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | Zahl (≥ -180, ≤ 180) | `0` | Drehung |
| `haengt` | true/false | `false` | hängt kopfüber am Ast |
| `wandel` | true/false | `false` | oeffnen: dreht sich herum |
| `schlaf` | true/false | `false` | Schlafmaske über den Augen |
| `schreit` | true/false | `false` | oeffnen: Mund auf |
| `kreis` | true/false | `false` | fliegt im Kreis |
| `leer` | true/false | `false` | ohne Häuser |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` | `wach` | Gesicht |

### `stadtfrosch`

Riesiger rotbrauner Waldfrosch (Blick nach rechts +X, 6 m lang, 5 m hoch) mit dunkler Augenmaske, gelben Ohrenschützern und Stadt am Rücken. seite = Drehung in Grad (35 = halb zur Kamera, 90 = nach vorn); eis = gefroren mit Eiswürfel (oeffnen taut ihn auf); nase = Raureif nur am Kopf (Kopf kalt); huepft = springt auf und ab; miene zu\|wach\|leer (Kopf schläft, Zunge hängt)\|schock\|froh\|muede; muetze = rosa Strickmütze; kratzt = juckt sich; creme = weiße Kleckse am Rücken; leer = ohne Stadt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `frog_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | Zahl (≥ -180, ≤ 180) | `0` | Drehung |
| `eis` | true/false | `false` | gefroren |
| `nase` | true/false | `false` | Kopf noch kalt |
| `huepft` | true/false | `false` | springt |
| `kratzt` | true/false | `false` | kratzt sich |
| `creme` | true/false | `false` | Creme am Rücken |
| `muetze` | true/false | `false` | Strickmütze |
| `leer` | true/false | `false` | ohne Stadt |
| `miene` | `wach` \\| `zu` \\| `leer` \\| `schock` \\| `froh` \\| `muede` | `wach` | Gesicht |

### `stadtfuchs`

Riesiger Wüstenfuchs mit Stadt auf dem Rücken und Wäscheleine zwischen den riesigen Ohren, etwa 8 breit, 7.6 hoch; Kopf rechts (Mitte x 2, y 3.6). tut: steht \| geht \| horcht (Ohren drehen sich, Kopf sucht) \| weht (Ohren fächeln) \| redet \| zittert \| platt (Ohren hängen) \| froh. offen 0–1 = Ohren richten sich groß auf (bei der Dame: Kopfhörer gehen hoch). bum = Herz klopft sichtbar; dame = graublaue Dame mit pinken Kopfhörern (ohne = ohne Kopfhörer); links = gespiegelt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `fennec_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `geht` \\| `horcht` \\| `weht` \\| `redet` \\| `zittert` \\| `platt` \\| `froh` | `steht` | was er tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Gesicht |
| `bum` | true/false | `false` | Herzklopfen |
| `dame` | true/false | `false` | die Dame |
| `ohne` | true/false | `false` | Dame ohne Kopfhörer |
| `links` | true/false | `false` | schaut nach links |

### `stadtgarnele`

Riesige himbeerrote Pistolengarnele (Kopf rechts, etwa 9 breit, 6 hoch) mit Häusern auf dem Rücken und türkisem Ofenhandschuh über der großen Schere. tut: steht \| redet \| schnippt (offen = Schere schnappt zu, glühende Blase knallt) \| hebt (offen = hebt die große Schere) \| tastet (ein Fühler tippt nach rechts auf den Fisch) \| versteckt (offen = taucht in den Sand ab) \| dreht (offen = Kopf dreht sich zur eigenen Stadt um). brille = trägt eine Brille. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `shrimp_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `redet` \\| `schnippt` \\| `hebt` \\| `tastet` \\| `versteckt` \\| `dreht` | `steht` | was sie tut |
| `brille` | true/false | `false` | Brille |
| `stadt` | true/false | `true` | Häuser |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `stadtgold`

Riesiger Goldkäfer mit vier Häusern auf dem goldenen Panzer, gläserner Rand, violette Haartolle, weiße Handschuhe an den Füßen, etwa 8 breit, 6 hoch; Kopf rechts (Mitte x 2.75, y 1.95). tut: steht \| geht \| redet \| zittert \| froh (hüpft) \| glaenzt (Strahlen dahinter) \| wuetend \| schaemt (Kopf tief, rote Backen). offen = 0 golden bis 1 rot mit schwarzen Punkten; matt = ohne Funkeln. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `gold_beetle_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `geht` \\| `redet` \\| `zittert` \\| `froh` \\| `glaenzt` \\| `wuetend` \\| `schaemt` | `steht` | was er tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Gesicht |
| `matt` | true/false | `false` | kein Funkeln |

### `stadtguertel`

Riesiges Gürteltier von vorn, Blick +Z (Sohlen y 0, Kopf Mitte y 1.9, Panzer bis y 4.6, Stadt bis 6.2): mintgrüner Panzer mit neun dunkleren Gürteln, lange Ohren und Schnauze, gelbe Gummistiefel. oeffnen 0..1 = ein Schreck-Sprung senkrecht hoch (3 m) und Landung; seite = zeigt sich schräg von der Seite (Grad); laeuft = geht auf der Stelle; dick = mit Luft gefüllt wie ein Ballon, schwebt; nummer = Farbzahl vorn auf dem Panzer; miene froh\|schock\|zu\|angst; luft = hält die Luft an (dicke Backen). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `armadillo_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | Zahl (≥ -180, ≤ 180) | `0` | Drehung |
| `laeuft` | true/false | `false` | geht |
| `dick` | true/false | `false` | Ballon |
| `luft` | true/false | `false` | dicke Backen |
| `nummer` | Text | "" | Zahl auf dem Panzer |
| `miene` | `froh` \\| `schock` \\| `zu` \\| `angst` | `froh` | Gesicht |

### `stadtgurke`

Riesige Seegurke mit Stadt auf dem Rücken, pinkem Tentakelkranz und roter Haustür am Hinterteil (links), etwa 8.5 breit, 5 hoch; Kopf rechts (Mitte x 2.2, y 2.1). tut: steht \| geht \| weich (offen = wie weit geschmolzen) \| hart (offen = wie sehr aus Stein, grau) \| bleich (offen = wird weiß vor Schreck) \| redet \| zittert \| atmet (Tür klappt, Blasen steigen) \| wirft (Tür offen, Körper pumpt) \| leer (platt wie eine alte Socke) \| froh. auf = Haustür offen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `sea_cucumber_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `geht` \\| `weich` \\| `hart` \\| `bleich` \\| `redet` \\| `zittert` \\| `atmet` \\| `wirft` \\| `leer` \\| `froh` | `steht` | was sie tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Gesicht |
| `auf` | true/false | `false` | Haustür offen |

### `stadthoatzin`

Riesiges Hoatzin-Küken mit Häusern auf dem Rücken, etwa 7 breit, 7 hoch (Kopf links, x -1.9, y 5), braun, blaues Gesicht, oranger Irokese, Krallen an den Flügeln, gelb-weißer Schwimmring. tut: steht \| redet \| winkt \| zittert \| klettert (senkrecht, Kopf oben rechts) \| faellt (offen 0 = oben im Bild, 1 = unten raus) \| schwimmt (halb im Wasser) \| pyjama (offen: Vogelkopf klappt als Kapuze nach hinten, ein Saurierkopf kommt heraus). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `stinkbird_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `redet` \\| `winkt` \\| `zittert` \\| `klettert` \\| `faellt` \\| `schwimmt` \\| `pyjama` | `steht` | was es tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Augen |

### `stadthoernchen`

Riesiges Erdhörnchen, liegt auf dem Bauch und umarmt eine rote Wärmflasche (Kopf rechts, etwa 7.5 breit, 5.3 hoch), Häuser auf dem Rücken. tut: friert (hellblau, Eiszapfen) \| warm (sandfarben) \| zittert (offen 0–1: aus hellblau wird sandfarben, starkes Zittern) \| gefriert (offen 0–1: sandfarben wird hellblau) \| decke (offen 0–1: rosa Decke kommt von oben). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `squirrel_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `friert` \\| `warm` \\| `zittert` \\| `gefriert` \\| `decke` | `friert` | was es tut |
| `stadt` | true/false | `true` | Häuser |
| `miene` | `zu` \\| `wach` \\| `froh` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `zu` | Gesicht |

### `stadthund`

Riesiger Zottelhund von der Seite (Füße y 0, Rücken y 5, Kopf links bei x -2.9 y 4.4, Haare über den Augen, blaues Halsband mit Knochen). spiegel = Kopf rechts. lage/nach (oeffnen): steht\|graebt (Kopf unten, Erde fliegt)\|tot (auf der Seite, Beine steif zur Kamera, Zunge raus). miene froh\|traurig (Tränenströme)\|schock (Haare fliegen hoch, große Augen)\|tot. blumen = Strauß im Maul, redet = Maul geht auf und zu, stadt = kleine Häuser mit gelben Dächern im Fell (erst im Liegen gut sichtbar). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `shaggy_dog_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `froh` \\| `traurig` \\| `schock` \\| `tot` | `froh` | Gesicht |
| `lage` | `steht` \\| `graebt` \\| `tot` | `steht` | Haltung am Anfang |
| `nach` | `steht` \\| `graebt` \\| `tot` | `steht` | Haltung bei oeffnen 1 |
| `spiegel` | true/false | `false` | Kopf rechts |
| `blumen` | true/false | `false` | Strauß |
| `redet` | true/false | `false` | bellt |
| `stadt` | true/false | `false` | Häuser im Fell |

### `stadtigel`

Riesiger brauner Igel (Blick nach rechts +X, 6 m lang, 4.6 m hoch) mit hunderten Stacheln mit türkisen Spitzen, blau-weiß kariertem Halstuch und Stadt zwischen den Stacheln. seite = Drehung in Grad (35 = halb zur Kamera, 90 = nach vorn); kugel = rollt sich ein (oeffnen 0→1; zusammen mit rollt dreht sich die Kugel); miene froh\|wach\|zu\|schock\|verliebt\|traurig\|stolz\|genervt; kaut = Schaum am Mund; schaum = weiße Schaumkleckse zwischen den Stacheln; rot = wird rot; tanzt = läuft im Kreis und wippt; strauss = Blumenstrauß im Mund; fliege = Hochzeits-Fliege; leer = ohne Stadt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `hedgehog_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | Zahl (≥ -180, ≤ 180) | `0` | Drehung |
| `kugel` | true/false | `false` | rollt sich ein (oeffnen) |
| `rollt` | true/false | `false` | Kugel dreht sich |
| `kaut` | true/false | `false` | Schaum am Mund |
| `schaum` | true/false | `false` | Schaum am Rücken |
| `rot` | true/false | `false` | wird rot |
| `tanzt` | true/false | `false` | läuft im Kreis |
| `strauss` | true/false | `false` | Blumenstrauß |
| `fliege` | true/false | `false` | Hochzeits-Fliege |
| `leer` | true/false | `false` | ohne Stadt |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `traurig` \\| `stolz` \\| `genervt` | `wach` | Gesicht |

### `stadtkaefer`

Riesiger Mistkäfer und seine Kugel mit Stadt (zusammen etwa 7.5 breit, 6.8 hoch). tut: schiebt (kopfüber rückwärts, Hinterbeine auf der Kugel) \| tanzt (oben auf der Kugel) \| steht (nur der Käfer von vorn, 6 hoch, ohne Kugel) \| rennt (wie steht, rennt) \| kampf (zwei Käfer ziehen an der Kugel) \| allein (nur die Kugel rollt). wer: held (lila, orange Turnschuhe) \| dieb (türkis, pinke Turnschuhe, Schleife); maske (oeffnen = fliegt weg); hut (oeffnen = Hütchen fällt auf den Kopf); neu = neue Kugel; tempo; miene. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `beetle_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `schiebt` \\| `tanzt` \\| `steht` \\| `rennt` \\| `kampf` \\| `allein` | `schiebt` | was er tut |
| `wer` | `held` \\| `dieb` | `held` | welcher Käfer |
| `maske` | true/false | `false` | Räubermaske |
| `hut` | true/false | `false` | winziger Hut |
| `neu` | true/false | `false` | neue Kugel |
| `tempo` | Zahl (≥ 0, ≤ 6) | `1` | Rolltempo |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `stadtkaenguru`

Riesenkänguru von vorn (Füße y 0, 6.6 m hoch mit Ohren, Kopf y 5.0, Beutel y 1.9 z 1.2, Schwanz geht rechts nach hinten bis x 3.4), Blick +Z. Kind-Look mit rosa Schleife; mama = dunkler, Lockenwickler. stadt = Häuser auf Kopf, Schultern und Schwanz. springt = hüpft einmal pro Sekunde (hoehe m), die Häuser heben ab. beutel leer\|pfote (oeffnen: Pfote mit Pizza kommt heraus)\|mama (oeffnen: Mama-Kopf mit Lockenwicklern und Füße kommen heraus, Beutel riesig)\|kind (oeffnen: Kind mit Schleife und Häusern schaut heraus)\|beides (das Kind schaut heraus, oeffnen: daneben kommt noch eine Pfote mit Pizza). blick_runter = Kopf geneigt. neigt kippt zur Seite. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `kangaroo_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `froh` \\| `gross` \\| `sucht` \\| `schock` \\| `muede` \\| `schlaf` | `gross` | Gesicht |
| `mama` | true/false | `false` | die Mama |
| `stadt` | true/false | `true` | Häuser |
| `springt` | true/false | `false` | hüpft |
| `hoehe` | Zahl (≥ 0.2, ≤ 8) | `2` | Sprunghöhe in m |
| `beutel` | `leer` \\| `pfote` \\| `mama` \\| `kind` \\| `beides` | `leer` | Beutel |
| `blick_runter` | true/false | `false` | schaut nach unten |
| `neigt` | Zahl (≥ -0.5, ≤ 0.5) | `0` | Neigung |

### `stadtkalmar`

Riesenkalmar (y 0 bis 7.2, Blick +Z): altrosa-violett, große Augen, gelbes Stirnband mit Schleife, acht Arme und zwei lange Fangarme mit Saugnäpfen. massiert = alle Arme greifen nach vorn unten (x ±2.4, y 1.5, z 2.4) und kneten (Kalmar dafür bei y 1.6, z −2.6 hinter den liegenden Wal stellen); oeffnen = Arme weit auf (Umarmung); stadt = Häuser auf dem Kopf; miene froh\|boese\|sanft\|schock. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `squid_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `massiert` | true/false | `false` | knetet |
| `stadt` | true/false | `false` | mit Stadt |
| `miene` | `froh` \\| `boese` \\| `sanft` \\| `schock` | `froh` | Gesicht |

### `stadtkamel`

Riesenkamel von der Seite (Füße y 0, Kopf links bei x -2.4 y 5.3 schaut in die Kamera, Höcker Mitte x 0.5, Spitze voll y 6.6): Skibrille auf der Stirn, lange Wimpern, kaut schief. hoecker voll\|klein\|schlapp\|zwei\|drei = Zustand am Anfang, nach = Zustand bei oeffnen 1 (wächst, schrumpft oder kippt sichtbar um). miene froh\|muede\|schock\|glueck\|wach. laeuft = geht auf der Stelle. trinkt = riesiger Strohhalm bis zum Boden. stadt = Häuser auf dem Höcker (rotes Dach ganz oben). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `camel_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `froh` \\| `muede` \\| `schock` \\| `glueck` \\| `wach` | `froh` | Gesicht |
| `hoecker` | `voll` \\| `klein` \\| `schlapp` \\| `zwei` \\| `drei` | `voll` | Höcker am Anfang |
| `nach` | `voll` \\| `klein` \\| `schlapp` \\| `zwei` \\| `drei` | `voll` | Höcker bei oeffnen 1 |
| `laeuft` | true/false | `false` | geht |
| `trinkt` | true/false | `false` | Strohhalm |
| `stadt` | true/false | `true` | Häuser |

### `stadtkarte`

Große Faltkarte (0.95 × 0.7 m, Bild nach +Z, Ursprung Mitte) von Pip, dem verirrten Postboten. verkehrt = steht auf dem Kopf (Standard); das MAP-Schild ist dann auch verkehrt herum. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `upside_down_map`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `verkehrt` | true/false | `true` | steht auf dem Kopf |

### `stadtkolibri`

Riesiger Kolibri schräg von der Seite (Schnabel nach rechts vorn, Schwanz links unten, etwa 8 breit, 7 hoch) mit Stadt auf dem Rücken. tut: fliegt \| kreis (dreht sich im Kreis, jagt seinen Schwanz) \| schlaeft (Flügel angelegt, hängt tief); stuerzt (fällt im Schlaf kopfüber vom Himmel und plumpst bei Sekunde 0,75 auf, nur für den Filmanfang). hut = Opas riesiger roter Hut auf dem Haus am Schwanz (oeffnen = fliegt weg); kopf = Opas knallroter Kopf schaut dort aus dem Dach; kalt = Eiszapfen und Reif; zittert; tempo; miene. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `hummingbird_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `fliegt` \\| `kreis` \\| `schlaeft` \\| `stuerzt` | `fliegt` | was er tut |
| `hut` | true/false | `true` | roter Hut am Schwanz |
| `kopf` | true/false | `false` | Opas roter Kopf |
| `kalt` | true/false | `false` | Eiszapfen |
| `zittert` | true/false | `false` | zittert |
| `tempo` | Zahl (≥ 0, ≤ 6) | `1` | Tempo |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `stadtkrabbe`

Riesige buttergelbe Dekorier-Krabbe von vorn (etwa 8 breit, 6 hoch mit Stadt), blau-weiß geringelte Beine, pinke Federboa. tut: steht \| laeuft (seitwärts) \| zupft (rechte Schere hebt beim Öffnen „ding“ vom Rücken) \| starr (bewegt sich gar nicht) \| schuettelt (Nein) \| heft (hält das Modeheft). deko: stadt \| natur \| leer \| disco \| opa (nur Opa als Hut). hut = Opa sitzt zusätzlich ganz oben; klein = Größe der Deko. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `crab_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `laeuft` \\| `zupft` \\| `starr` \\| `schuettelt` \\| `heft` | `steht` | was sie tut |
| `deko` | `stadt` \\| `natur` \\| `leer` \\| `disco` \\| `opa` | `stadt` | was auf dem Rücken klebt |
| `ding` | `schule` \\| `baeckerei` \\| `haus` \\| `opa` | `schule` | was sie wegnimmt |
| `hut` | true/false | `false` | Opa als Hut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `stadtkraehe`

Riesige Krähe von der Seite (schaut nach rechts, etwa 6 breit, 6.4 hoch) mit Stadt auf dem Rücken. tut: steht \| redet (krächzt mit offenem Schnabel) \| tanzt \| klaut (hält „ding“ im Schnabel) \| dreht (offen 0–1: Kopf dreht sich langsam nach vorn zur Kamera) \| weint (dicke Tränen) \| starrt (Kopf zur Kamera, Auge im Monokel wird mit offen riesig). wer: planet (indigo, Weste, Monokel) \| nachbar (graulila, gelber Regenhut). links = schaut nach links. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `crow_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `redet` \\| `tanzt` \\| `klaut` \\| `dreht` \\| `starrt` \\| `weint` | `steht` | was sie tut |
| `wer` | `planet` \\| `nachbar` | `planet` | wer |
| `ding` | `haken` \\| `fritte` \\| `geschenk` \\| `dach` | `haken` | was im Schnabel hängt |
| `links` | true/false | `false` | schaut nach links |
| `stadt` | true/false | `true` | Häuser |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `stadtkragen`

Riesige Kragenechse von vorn auf zwei Beinen, pinke Turnschuhe (etwa 3 breit, 6.4 hoch, Kopf y 5). offen 0 bis 1 = Kragen klappt als Fächer auf, Häuser stehen dann rundherum (Radius etwa 4.1, unten kopfüber). wer: sie (grün, Stadt) \| er (blau, kleiner Kragen, gelbe Schuhe). tut: steht \| redet \| rennt \| gaehnt (Kragen geht mit) \| faucht \| verliebt \| schlaeft \| winkt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `frilled_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `wer` | `sie` \\| `er` | `sie` | welche Echse |
| `tut` | `steht` \\| `redet` \\| `rennt` \\| `gaehnt` \\| `faucht` \\| `verliebt` \\| `schlaeft` \\| `winkt` | `steht` | was sie tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Augen |
| `auf` | true/false | `false` | Kragen ist schon offen |

### `stadtlaube`

Riesiger Laubenvogel von der Seite (schaut nach rechts, etwa 6 breit, 6.5 hoch). tut: steht \| redet \| tanzt \| geht (offen 0–1 = läuft 6 weit) \| klaut (hält „ding“ im Schnabel) \| dreht (offen 0–1: Kopf dreht sich langsam von hinten nach vorn zur Kamera). wer: planet (blau, mit Stadt) \| nachbar (violett, Ringelmütze) \| dame (olivgrün, rosa Brille, ohne Stadt). links = schaut nach links; gelb = Häuser gelb gestrichen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `bowerbird_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `redet` \\| `tanzt` \\| `geht` \\| `klaut` \\| `dreht` | `steht` | was er tut |
| `wer` | `planet` \\| `nachbar` \\| `dame` | `planet` | wer |
| `ding` | `himmel` \\| `eimer` \\| `auto` \\| `sessel` \\| `opa` \\| `vogel` | `himmel` | was im Schnabel hängt |
| `links` | true/false | `false` | schaut nach links |
| `stadt` | true/false | `true` | Häuser |
| `gelb` | true/false | `false` | Häuser gelb |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `stadtleier`

Riesiger Leierschwanz von der Seite (schaut nach rechts, etwa 7 breit, 7.5 hoch mit Schwanz), Stadt auf dem Rücken. tut: steht \| ruft (Schnabel auf, Schallringe, „ding“ schwebt vor dem Schnabel) \| tanzt \| gaehnt \| geht \| weg (schaut weg und pfeift unschuldig). dame = hellblau mit Baskenmütze, ohne Stadt; links = schaut nach links. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `lyrebird_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `ruft` \\| `tanzt` \\| `gaehnt` \\| `geht` \\| `weg` | `steht` | was er tut |
| `ding` | `nichts` \\| `klingel` \\| `kamera` \\| `auto` \\| `baby` \\| `glocke` \\| `feuer` \\| `mund` | `nichts` | welches Geräusch |
| `dame` | true/false | `false` | die Dame |
| `links` | true/false | `false` | schaut nach links |
| `stadt` | true/false | `true` | Stadt auf dem Rücken |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `stadtmaus`

Graue Maus von vorn, 2.9 hoch (mit Häuschen auf dem Kopf 3.4), rot-weiße Ringelsocken; haus = Häuschen auf dem Kopf; koffer = trägt Koffer; oeffnen = hebt sich auf die Zehen und wackelt (beleidigt). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `house_mouse`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `haus` | true/false | `false` | Häuschen auf dem Kopf |
| `koffer` | true/false | `false` | Koffer |
| `socken` | true/false | `true` | Ringelsocken |

### `stadtmull`

Riesiger Nacktmull der Länge nach, etwa 9 breit, 5 hoch (Kopf links, x -2.8, y 3.2), rosa mit Falten und zwei Riesenzähnen. art: stadt (Häuser auf dem Rücken, gelber Grubenhelm) \| hund (Fluffy, rotes Halsband) \| arbeiter (blaue Mütze). pulli = gestreifter Pullover. tut: steht \| redet \| rueckwaerts \| graebt \| frisst \| staunt \| zaehne (Zähne einzeln) \| winkt (Schwanz wedelt). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `molerat_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `redet` \\| `rueckwaerts` \\| `graebt` \\| `frisst` \\| `staunt` \\| `zaehne` \\| `winkt` | `steht` | was er tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Augen |
| `art` | `stadt` \\| `hund` \\| `arbeiter` | `stadt` | welcher |
| `pulli` | true/false | `false` | gestreifter Pullover |

### `stadtnatter`

Riesige Hakennasennatter mit Häusern auf dem Rücken, etwa 8 breit, 7 hoch (Kopf links der Mitte, y 5.3), türkis-lila, rosa Federboa, Wimpern. tut: steht \| redet \| zischt (Kobra-Schild, Zunge) \| zittert \| weint \| verbeugt \| stirbt (offen 0 = steht, 1 = liegt „tot“ auf dem Rücken, Häuser unten) \| tot (liegt tot; offen über .4 = ein Auge blinzelt) \| dreht (offen 0 = tot, .5 = richtig herum gedreht, 1 = wieder zurückgeplumpst). dreh = beim Sterben zwei Pirouetten. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `drama_snake_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `redet` \\| `zischt` \\| `zittert` \\| `weint` \\| `verbeugt` \\| `stirbt` \\| `tot` \\| `dreht` | `steht` | was sie tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Augen |
| `dreh` | true/false | `false` | Pirouette beim Sterben |

### `stadtopossum`

Riesenopossum von der Seite (Füße y 0, Kopf links bei x -2.6 schaut in die Kamera, rosa Ringelschwanz rechts bis x 3.8, Rücken mit Häusern y 4.2), blau-weißer Ringelschal. lage = Haltung am Anfang, nach = Haltung bei oeffnen 1: steht\|tot (liegt auf der Seite, Beine steif zur Kamera, Zunge raus)\|sitzt (aufgerichtet, Kopf bei x -1.6 y 5.2)\|graebt. miene froh\|schock\|wach\|traurig\|tot. stinkt = grüne Wolken. blumen = Strauß im Maul. stadt = Häuser. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `possum_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `froh` \\| `schock` \\| `wach` \\| `traurig` \\| `tot` | `froh` | Gesicht |
| `lage` | `steht` \\| `tot` \\| `sitzt` \\| `graebt` | `steht` | Haltung am Anfang |
| `nach` | `steht` \\| `tot` \\| `sitzt` \\| `graebt` | `steht` | Haltung bei oeffnen 1 |
| `stinkt` | true/false | `false` | grüne Wolken |
| `blumen` | true/false | `false` | Strauß im Maul |
| `stadt` | true/false | `true` | Häuser |

### `stadtotter`

Riesiger Seeotter schwimmt auf dem Rücken (etwa 7 breit, 3 hoch), Kopf rechts, gestreifter Badeanzug, Stadt auf dem Bauch. tut: ruht \| redet \| schlag (haut eine Muschel auf den Stein) \| weint \| laesst_los (offen 0–1: die grüne Hand treibt weg) \| stein_auf (offen 0–1: der Stein wird zur Schildkröte). stein: stein\|kroete\|kuchen\|ohne. hand = hält eine grüne Hand, nebel = dahinter Nebel. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `otter_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `ruht` \\| `redet` \\| `schlag` \\| `weint` \\| `laesst_los` \\| `stein_auf` | `ruht` | was er tut |
| `stein` | `ohne` \\| `stein` \\| `kroete` \\| `kuchen` | `ohne` | auf der Brust |
| `hand` | true/false | `true` | hält eine grüne Hand |
| `nebel` | true/false | `true` | Nebel rechts |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Gesicht |

### `stadtpango`

Riesiges goldgelbes Schuppentier auf den Hinterbeinen, schaut schräg nach links, Häuser auf dem Rücken, Karo-Schal, Kästchen auf dem Kopf (etwa 9 breit, 7.6 hoch, Kopf bei x -2.4, y 4.8). tut: steht \| laeuft \| zunge (offen 0 bis 1 = Zunge schießt zum Betrachter; gaeste = Ameisen in Mänteln fahren mit) \| schnueffelt \| redet \| froh \| winkt \| dreht (offen = Kopf zur Kamera). lampe: offen lässt das Kästchen als TAXI-Schild angehen. einauge: nur ein Auge offen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `pangolin_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `laeuft` \\| `zunge` \\| `schnueffelt` \\| `redet` \\| `froh` \\| `winkt` \\| `dreht` | `steht` | was es tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Augen |
| `gaeste` | true/false | `false` | Ameisen fahren auf der Zunge mit |
| `lampe` | true/false | `false` | offen schaltet das Taxi-Schild an |
| `einauge` | true/false | `false` | nur ein Auge offen |

### `stadtpinguin`

Riesiger Pinguin-Papa (steht, Blick nach vorn +Z, 5.6 m hoch) mit runder Brille, Häusern auf Kopf und Schultern und Ei auf den Füßen. Hinter ihm steht (kueken) das echte Küken und schaut rechts hervor. seite = Drehung in Grad; miene wach\|froh\|zu\|schock\|traurig\|muede\|genervt; brille = Farbe der Brille (leer = keine); knurrt = Bauch wackelt (oeffnen 0→1); beugt = beugt sich nach vorn herunter (oeffnen); redet = Schnabel bewegt sich (oeffnen); schritt = kleine Schritte zur Seite; tasche = Einkaufstasche mit Fisch (Mama); leer = ohne Stadt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `penguin_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | Zahl (≥ -180, ≤ 180) | `0` | Drehung |
| `ei` | true/false | `true` | Ei auf den Füßen |
| `kueken` | true/false | `true` | Küken schaut hinten hervor |
| `winkt` | true/false | `false` | Küken winkt |
| `brille` | Text | `#2ad8c8` | Brillenfarbe |
| `knurrt` | true/false | `false` | Bauch wackelt (oeffnen) |
| `beugt` | true/false | `false` | beugt sich vor (oeffnen) |
| `redet` | true/false | `false` | Schnabel bewegt sich (oeffnen) |
| `schritt` | true/false | `false` | kleine Schritte |
| `tasche` | true/false | `false` | Tasche mit Fisch |
| `leer` | true/false | `false` | ohne Stadt |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` | `wach` | Gesicht |

### `stadtqualle`

Riesige unsterbliche Qualle (schwebt, Blick nach vorn +Z, Glocke y 3 bis 5.5, Fangarme bis y 0.3) mit Häusern auf der Glocke. form = opa (grauer Schnurrbart), baby (klein, Schnuller), klumpen (kleiner Klumpen am Boden; oeffnen = streckt sich). wandel = oeffnen verwandelt opa in baby; zittert = erschrickt (oeffnen); seite = Drehung in Grad; miene wach\|froh\|zu\|schock\|traurig\|muede\|genervt; leer = ohne Häuser. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `jelly_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `form` | `opa` \\| `baby` \\| `klumpen` | `opa` | Gestalt |
| `seite` | Zahl (≥ -180, ≤ 180) | `0` | Drehung |
| `wandel` | true/false | `false` | oeffnen: opa wird baby |
| `zittert` | true/false | `false` | erschrickt (oeffnen) |
| `leer` | true/false | `false` | ohne Häuser |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` | `wach` | Gesicht |

### `stadtrentier`

Riesiges Rentier mit Häusern im gelben Geweih und auf dem Rücken, rosa-weiß gestrickter Nasenwärmer, gelbe Schneestiefel, etwa 8 breit, 9 hoch; Kopf rechts (Mitte x 1.75, y 4.75). tut: steht \| geht (Füße klicken, Sternchen) \| redet \| zittert \| horcht \| panik (rennt auf der Stelle) \| verliert (offen = Geweih fällt ab) \| augen (offen = Augen werden von gold zu blau) \| froh. farbe: lila (mit Stadt) \| mint \| pfirsich \| blau \| rosa (Herde ohne Stadt); blau = Augen schon blau; ohne = kein Geweih; links = gespiegelt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `reindeer_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `geht` \\| `redet` \\| `zittert` \\| `horcht` \\| `panik` \\| `verliert` \\| `augen` \\| `froh` | `steht` | was es tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Gesicht |
| `farbe` | `lila` \\| `mint` \\| `pfirsich` \\| `blau` \\| `rosa` | `lila` | Fellfarbe |
| `blau` | true/false | `false` | blaue Winteraugen |
| `ohne` | true/false | `false` | kein Geweih |
| `links` | true/false | `false` | schaut nach links |

### `stadtschild_100`

Altes Stadtschild aus Holz auf zwei Pfosten: „OUR TOWN“ und groß „100 YEARS“. oeffnen = die 100 leuchtet golden. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `town_sign`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Zahl leuchtet |

### `stadtschleimaal`

Riesiger Schleimaal von der Seite (Kopf rechts, etwa 9 breit) mit Häusern auf dem Rücken und gelber Duschhaube; dame = mint mit pinker Schleife (Kopf links). tut: schwimmt \| redet \| schleimt (offen = Schleim füllt alles) \| knotet (offen 0–1: schlingt sich zur Brezel) \| wischt (offen: Knoten rutscht vom Schwanz zum Kopf und schiebt Schleim weg) \| fest (Knoten sitzt, er zieht) \| paar (beide im Knoten, Herzen mit offen) \| auf (beide; offen = gehen auseinander). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `hagfish_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `schwimmt` \\| `redet` \\| `schleimt` \\| `knotet` \\| `wischt` \\| `fest` \\| `paar` \\| `auf` | `schwimmt` | was er tut |
| `dame` | true/false | `false` | die mintgrüne Dame |
| `stadt` | true/false | `true` | Häuser |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `stadtschnabel`

Riesiges Schnabeltier (Länge 8, Blick nach rechts +X, Mitte y 1.75 stehend, 2.7 schwimmend) mit Stadt auf dem Rücken, Augen beim Schwimmen zu, gelbe Schwimmflügel an den Vorderbeinen. haltung schwimmt\|steht; seite = Drehung in Grad (35 = halb zur Kamera, 90 = nach vorn); sucht = Kopf pendelt; oeffnen = Schnabel auf; schnabel/schwanz/fuesse = false nimmt das Teil weg (ohne Schnabel: großer Hamster mit Ohren und Backen); leer = ohne Stadt; miene zu\|froh\|traurig\|schock. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `platypus_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | Zahl (≥ -180, ≤ 180) | `0` | Drehung |
| `haltung` | `schwimmt` \\| `steht` | `schwimmt` | Haltung |
| `sucht` | true/false | `false` | Kopf pendelt |
| `schnabel` | true/false | `true` | Schnabel |
| `schwanz` | true/false | `true` | Schwanz |
| `fuesse` | true/false | `true` | Füße |
| `leer` | true/false | `false` | ohne Stadt |
| `miene` | `zu` \\| `froh` \\| `traurig` \\| `schock` | `zu` | Gesicht |

### `stadtschnecke`

Große Gartenschnecke, kriecht nach rechts (+x), Kopf rechts, Körper etwa 5 lang und 3.4 hoch, Boden y 0: braun-cremefarbenes Spiralhaus mit bunten Häuschen oben drauf. miene = froh \| muede \| schlaf (Stielaugen hängen, Zzz-Haltung) \| schock \| satt (Salat im Mund). flug = fliegt mit offen 0..1 in hohem Bogen von links nach rechts und dreht sich (zurueck = von rechts nach links; weite = halbe Strecke, hoehe = Bogenhöhe). tuer = Kopf eingezogen, Haus mit heller Schleimtür zu; gemalt = Tür rosa mit Blumen. ringe = trägt zwei Goldringe auf den Stielaugen. blumen = Kranz aus Blumen und Schleife um das Haus. zettel = großer Zettel klebt am Haus. geht = kriecht sichtbar. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `snail_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `haeuser` | true/false | `true` | Häuser |
| `miene` | `froh` \\| `muede` \\| `schlaf` \\| `schock` \\| `satt` | `froh` | Miene |
| `flug` | true/false | `false` | fliegt mit offen |
| `zurueck` | true/false | `false` | Flug nach links |
| `weite` | Zahl (≥ 1, ≤ 60) | `12` | halbe Flugstrecke |
| `hoehe` | Zahl (≥ 0, ≤ 60) | `8` | Bogenhöhe |
| `tuer` | true/false | `false` | Schleimtür zu |
| `gemalt` | true/false | `false` | Tür bemalt |
| `ringe` | true/false | `false` | Ringe |
| `blumen` | true/false | `false` | Blumenkranz |
| `zettel` | true/false | `false` | Zettel |
| `geht` | true/false | `false` | kriecht |

### `stadtschuetze`

Riesiger Schützenfisch an der Wasseroberfläche (Maul rechts oben, etwa 7 breit, 6 hoch), silber-lila mit dunklen Streifen, orange Flossen und Kopfhörer, Stadt auf dem Rücken. tut: schwimmt \| spuckt (Strahl im hohen Bogen auf den winzigen Opa auf dem Rücken) \| jagt (schießt einen Käfer rechts oben vom Ast) \| zielt (Zittern vor dem Schuss). stadt = Häuser; brille = Brille aus zwei Schwimmbecken; traene = weint; miene (wach = zugekniffene Augen). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `archerfish_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `schwimmt` \\| `spuckt` \\| `jagt` \\| `zielt` | `schwimmt` | was er tut |
| `stadt` | true/false | `true` | Stadt auf dem Rücken |
| `brille` | true/false | `false` | Schwimmbecken-Brille |
| `traene` | true/false | `false` | weint |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `stadtseepferd`

Riesiges Seepferdchen (8.6 m hoch, Blick nach rechts +X) mit Stadt am Rücken und grüner Fliege, Schwanzkringel um eine Pflanze. seite = Drehung in Grad (35 = halb zur Kamera, 90 = nach vorn); farbe/wechsel = Farbe und Farbe nach oeffnen; bauch 0–1 = Babybauch; tanzt = dreht und wippt; pflanze = false ohne Halm; frei = treibt schräg davon; leer = ohne Stadt; tritt = Bauch zappelt; miene froh\|zu\|schock\|muede\|stolz. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `seahorse_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | Zahl (≥ -180, ≤ 180) | `0` | Drehung |
| `farbe` | `orange` \\| `rosa` \\| `gelb` \\| `gruen` \\| `violett` \\| `blau` | `orange` | Farbe |
| `wechsel` | `nein` \\| `orange` \\| `rosa` \\| `gelb` \\| `gruen` \\| `violett` \\| `blau` | `nein` | Farbe nach oeffnen |
| `bauch` | Zahl (≥ 0, ≤ 1) | `0` | Babybauch |
| `tanzt` | true/false | `false` | tanzt |
| `pflanze` | true/false | `true` | Pflanze zum Festhalten |
| `frei` | true/false | `false` | treibt davon |
| `tritt` | true/false | `false` | Bauch zappelt |
| `leer` | true/false | `false` | ohne Stadt |
| `miene` | `froh` \\| `zu` \\| `schock` \\| `muede` \\| `stolz` | `froh` | Gesicht |

### `stadtspecht`

Riesiger Specht, aufrecht, Blick +Z (Füße y 0.3, Bauch bis 3.2, Kopf Mitte y 4.2, gelber Bauhelm, Stadt darauf bis 6.6): pistaziengrün, Bauch gepunktet, Korallenwangen, rosa Federkamm hinten. seite = Drehung in Grad (90 = Profil nach rechts, Stamm steht dann bei x +2.6 vom Specht); klopft = hämmert schnell mit dem Kopf nach vorn; oeffnen = Zunge schnellt 3 m heraus (mit Bus darauf); miene froh\|wuetend\|schock\|zu\|brav. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `woodpecker_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | Zahl (≥ -180, ≤ 180) | `0` | Drehung |
| `klopft` | true/false | `false` | hämmert |
| `bus` | true/false | `false` | Bus auf der Zunge |
| `miene` | `froh` \\| `wuetend` \\| `schock` \\| `zu` \\| `brav` | `froh` | Gesicht |

### `stadtspringer`

Riesiger Schlammspringer (Fisch, der an Land läuft) mit Stadt auf dem Rücken, etwa 8 breit, 5.6 hoch; Kopf rechts (Mitte etwa x 2, y 2.3, Augen y 3.4). tut: steht \| geht \| huepft (springt immer wieder) \| fliegt (in der Luft) \| redet \| lacht (Wasser spritzt aus dem Maul) \| platt (flach auf dem Boden) \| blinzelt (Augen sinken immer wieder in den Kopf). offen 0–1 = Augen im Kopf versunken; voll = dicke Backen voll Wasser; dame = die grüne Dame mit Sonnenhut (ohne Stadt); winkt; links = gespiegelt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `mudskipper_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `geht` \\| `huepft` \\| `fliegt` \\| `redet` \\| `lacht` \\| `platt` \\| `blinzelt` | `steht` | was er tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Gesicht |
| `voll` | Zahl (≥ 0, ≤ 1) | `0` | Backen voll Wasser |
| `dame` | true/false | `false` | die grüne Dame |
| `winkt` | true/false | `false` | winkt mit einer Flosse |
| `links` | true/false | `false` | schaut nach links |

### `stadtstern`

Riesenseestern (flach auf dem Boden, 5 Arme je 4.4 m, Mitte y 1; kipp = Grad, um die er sich zur Kamera aufrichtet) mit einer Straße pro Arm, Rathaus in der Mitte und einem großen Auge an jeder Armspitze. Arm 5 zeigt nach vorn rechts. art ganz \| abwurf (oeffnen: Arm 5 fällt ab, hüpft nach rechts weg) \| vier (Arm 5 fehlt, heller Stumpf) \| nachwachsen (oeffnen: Arm 5 wächst neu) \| komet (nur EIN großer Arm mit Straße nach hinten, oeffnen: vier kleine Arme mit kleinen Häusern wachsen). farbe violett\|orange\|gruen\|rot. miene wach\|muede\|schock\|froh. laeuft = Arme schlängeln. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `starfish_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `ganz` \\| `abwurf` \\| `vier` \\| `nachwachsen` \\| `komet` | `ganz` | Zustand |
| `farbe` | `violett` \\| `orange` \\| `gruen` \\| `rot` | `violett` | Farbe |
| `miene` | `wach` \\| `muede` \\| `schock` \\| `froh` | `wach` | Augen |
| `kipp` | Zahl (≥ 0, ≤ 90) | `28` | Neigung zur Kamera in Grad |
| `laeuft` | true/false | `false` | schlängelt |
| `stadt` | true/false | `true` | Häuser |

### `stadtstinker`

Riesiges Stinktier von vorn, Blick +Z (Pfoten y 0, Kopf Mitte y 2.3, Rücken y 3.7, Stadt bis 5, Schwanz bis 7): dunkelviolettes Fell mit weißen Streifen und Tupfen, türkises Schweißband an Kopf und Vorderpfoten. oeffnen 0..1 = Handstand auf den Vorderpfoten (Stadt hängt kopfüber nach vorn, Höhe dann 8); sprueht = grüner Nebel aus dem Schwanz; seite = schräg gedreht (Grad); miene froh\|wuetend\|schock\|zu. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `skunk_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | Zahl (≥ -180, ≤ 180) | `0` | Drehung |
| `sprueht` | true/false | `false` | grüner Nebel |
| `miene` | `froh` \\| `wuetend` \\| `schock` \\| `zu` | `froh` | Gesicht |

### `stadtwal`

Riesiger blauer Wal (Mitte y 2.4, Länge 8.6, Blick nach rechts +X) mit roter Badekappe mit weißen Punkten und Stadt auf dem Rücken. haltung schwimmt\|steht (senkrecht, Kopf oben, y 0 bis 8.4)\|taucht (schräg nach unten)\|liegt (Bauch am Boden, Augen zu möglich). seite = Drehung in Grad (35 = halb zur Kamera, 90 = genau nach vorn). oeffnen = Wasserfontäne aus dem Blasloch, oben der gelbe Aufzug (steigt 3.4). flecken = runde Saugnapf-Abdrücke im Gesicht; leer = ohne Stadt; miene froh\|backen (hält die Luft an)\|zu\|wonne\|schock. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `whale_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `seite` | Zahl (≥ -180, ≤ 180) | `0` | Drehung |
| `haltung` | `schwimmt` \\| `steht` \\| `taucht` \\| `liegt` | `schwimmt` | Haltung |
| `flecken` | true/false | `false` | Abdrücke |
| `leer` | true/false | `false` | ohne Stadt |
| `miene` | `froh` \\| `backen` \\| `zu` \\| `wonne` \\| `schock` | `froh` | Gesicht |

### `stadtwatschel`

Riesiger Froschfisch von vorn, etwa 7.5 breit, 7 hoch: runder warziger Klops, mürrischer Mund, Flossen-Beine mit Ringelstulpen, Wackelwurm an der Stirn. art: held (pink bis blau, Häuser), nachbarin (blauer Fels mit Lockenwicklern, ohne Häuser), klein (grün, eigene Häuser). tut: steht \| huepft \| redet \| zittert \| duese (Wasserstrahl unten) \| klopft (Bauch beult im Takt) \| schluckt (offen 0 = Mund zu, .45 = riesig offen, 1 = zu mit vollem Bauch). Sonst ist offen = Farbe (0 pink, 1 blau); ton legt die Farbe fest vor, wenn offen anders gebraucht wird. beute: beim Schlucken fliegt der kleine grüne Froschfisch samt Stadt (oder der pinke, wenn die Nachbarin schluckt) in den Mund; raus = umgekehrt, er fliegt heraus. saft: Marmeladen-Kleckse. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `frogfish_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `held` \\| `nachbarin` \\| `klein` | `held` | welcher |
| `tut` | `steht` \\| `huepft` \\| `redet` \\| `zittert` \\| `duese` \\| `klopft` \\| `schluckt` | `steht` | was er tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Augen |
| `blau` | true/false | `false` | Farbe blau statt pink |
| `saft` | true/false | `false` | mit Marmelade bekleckst |
| `beute` | true/false | `false` | schluckt den anderen |
| `raus` | true/false | `false` | spuckt den anderen aus |

### `stadtwombat`

Riesiger Wombat (schaut nach rechts, etwa 7 breit, 6 hoch mit Stadt) mit lila Bauchtasche und mintgrünem Schweißband, Stadt aus braunen Würfeln auf dem Rücken. tut: steht \| laeuft \| plumpst (Würfel fallen hinten heraus) \| frisst (Pizzen fliegen ins Maul). sie = cremeweiße Wombat-Dame mit gelber Schleife, schaut nach links; traene = weint; herzen = Herzen steigen auf; miene. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `wombat_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `steht` \\| `laeuft` \\| `plumpst` \\| `frisst` | `steht` | was er tut |
| `stadt` | true/false | `true` | Stadt auf dem Rücken |
| `sie` | true/false | `false` | Wombat-Dame |
| `traene` | true/false | `false` | weint |
| `herzen` | true/false | `false` | Herzen |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `stadtzikade`

Riesige Zikade von der Seite (schaut nach rechts, etwa 6 breit, 4.5 hoch). art: larve (bernstein, Schlafmütze, Stadt auf dem Rücken) \| huelle (leere Hülle mit Stadt und Riss) \| neu (petrolblau, Flügel) \| dame (pfirsich, Ohrenschützer). tut: steht \| schlaeft \| graebt \| haengt (senkrecht am Stamm) \| platzt (offen: Riss geht auf, die neue Zikade steigt heraus) \| singt \| redet \| lacht \| fliegt (offen 0–1: fliegt nach rechts oben weg) \| landet (offen: kommt von rechts oben) \| steckt (Hülle: Po schaut heraus) \| spricht (die Hülle redet). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `cicada_town`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `larve` \\| `huelle` \\| `neu` \\| `dame` | `larve` | welche Gestalt |
| `tut` | `steht` \\| `schlaeft` \\| `graebt` \\| `haengt` \\| `platzt` \\| `singt` \\| `redet` \\| `lacht` \\| `fliegt` \\| `landet` \\| `steckt` \\| `spricht` | `steht` | was sie tut |
| `links` | true/false | `false` | schaut nach links |
| `stadt` | true/false | `true` | Stadt auf dem Rücken |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `stampfriese`

Lord Stomp: Riese (6 m breit, 12 m hoch, Blick +Z) mit moosgrünem Fellmantel, Eimerhelm mit zwei Augenschlitzen, links ein riesiger Lederstiefel, rechts nackter Fuß mit winziger Ringelsocke am großen Zeh. oeffnen = hebt den Stiefel und stampft (0→0.6 heben, 0.6→1 runter). blau = Fuß blau und zittert; warm = zwei riesige Ringelsocken an; miene boese\|traurig\|froh; liegt = sitzt auf dem Boden, Füße nach vorn. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `lord_stomp`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `boese` \\| `traurig` \\| `froh` | `boese` | Augenform |
| `blau` | true/false | `true` | kalter Fuß |
| `warm` | true/false | `false` | große Socken an |
| `liegt` | true/false | `false` | sitzt am Boden |
| `zehsocke` | true/false | `true` | kleine Socke am Zeh |

### `standuhr`

Große, eckige Standuhr mit Glastür: das Messingpendel schwingt im Sekundentakt, die Zeiger laufen mit der Filmzeit – mit „stopp“/„weiter“ (Filmsekunden) bleibt sie stehen. · Größe ≈ 2.95 m · Halten: mit beiden Händen · Aliase: `grossvateruhr`, `pendeluhr`, `grandfather_clock`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `holz` | Farbe | `#5a3520` | Holz des Gehäuses |
| `uhrzeit` | Text (≤ 5 Zeichen) | `3:00` | Uhrzeit bei Filmbeginn |
| `stopp` | Zahl (≥ 0, ≤ 600) | `0` | Filmsekunde, in der sie stehen bleibt (Zeit angehalten; 0 = nie) |
| `weiter` | Zahl (≥ 0, ≤ 600) | `0` | Filmsekunde, ab der sie wieder tickt (0 = bleibt stehen) |

### `statuengarten`

Versteinerte Helden im Garten: „anzahl“ graue Block-Statuen in erschrockenen Posen (Schwert hoch, Hände vor dem Gesicht, mitten im Laufen), Blick +Z. „traenen“ = glitzernde Tränen laufen über die Steingesichter, „puls“ = leises rotes Leuchten im Takt eines Herzschlags. Effekt „oeffnen“ 0→1 = einer nach dem anderen wird wieder bunt und lebendig, hebt den Kopf und jubelt. · Größe ≈ 3 m · Halten: mit einer Hand · Aliase: `stone_people`, `petrified_heroes`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 1, ≤ 30) | `9` | Statuen |
| `breite` | Zahl (≥ 0.2, ≤ 24) | `6` | Breite (m) |
| `tiefe` | Zahl (≥ 0, ≤ 24) | `4` | Tiefe (m) |
| `traenen` | Zahl (≥ 0, ≤ 1) | `0` | Tränen |
| `puls` | Zahl (≥ 0, ≤ 1) | `0` | Herzschlag-Leuchten |
| `gasse` | Zahl (≥ 0, ≤ 4) | `0` | freie Gasse in der Mitte (m) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 = Stein, 1 = lebendig |
| `saat` | ganze Zahl (≥ 0, ≤ 99) | `0` | andere Mischung der Posen |

### `stehlampe`

Stehlampe mit warm leuchtendem Schirm (optional mit eigenem Licht). · Größe ≈ 1.85 m · Halten: mit einer Hand · Aliase: `lampe`, `floor_lamp`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#fff0d0` | Lampenschirm |
| `leuchtet` | true/false | `true` | Schirm leuchtet |
| `licht` | true/false | `false` | zusätzlich echtes Licht (kostet Rechenzeit) |

### `steinei`

Zauberstein in Ei-Form (1.7 m) aus Felswürfeln. Effekt „oeffnen“: erst glühen goldene Risse auf (0–0.5), dann fliegen die Schalen auseinander (0.5–1). „herz“ = kleines Herz vorn (Mama Stein). · Größe ≈ 1.7 m · Halten: mit beiden Händen · Aliase: `stone_egg`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand (0 = heil, 0.5 = Risse, 1 = zersprungen) |
| `farbe` | Farbe | `#8f97a6` | Stein |
| `glut` | Farbe | `#ffc93c` | Farbe der Risse |
| `herz` | true/false | `false` | rotes Herz vorn |
| `moos` | true/false | `true` | Moos und Blümchen |

### `sternengott`

Ein riesiger Gott aus Nacht und Sternen: Kopf und Schultern (Höhe „hoehe“ m), Blick +Z, Ursprung = Brust unten. „loecher“ = schwarze Löcher in seinen Sternen, „laune“ boese/ernst/traurig (weint riesige Tropfen)/froh. Effekt „oeffnen“ 0→1 = die Löcher schließen sich, er leuchtet golden und lächelt. · Größe ≈ 10 m · Halten: mit einer Hand · Aliase: `star_god`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 0.5, ≤ 40) | `9` | Höhe (m) |
| `farbe` | Farbe | `#3a4aa8` | Farbe |
| `putz` | ganze Zahl (≥ 0, ≤ 5) | `0` | Kopfschmuck (0 Krone, 1 Hörner, 2 Flammen, 3 Mond, 4 Wolken, 5 Blätter) |
| `laune` | `boese` \\| `ernst` \\| `traurig` \\| `froh` | `ernst` | Gesicht |
| `loecher` | Zahl (≥ 0, ≤ 1) | `0` | Löcher |
| `neigung` | Zahl (≥ -90, ≤ 90) | `0` | nach vorn gebeugt (Grad) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | geheilt |

### `sternenkanne`

Alte Gießkanne aus Nachtblau und Gold mit kleinen Sternen (der Sammler). Tülle nach +X. Effekt „oeffnen“ 0→1 = sie kippt und Sternen-Tropfen fallen heraus; „leer“ = nichts kommt heraus. · Größe ≈ 0.9 m · Halten: mit einer Hand · Aliase: `star_watering_can`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#3a3f8a` | Kanne |
| `leer` | true/false | `false` | leer |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | gekippt |

### `sternenmeer`

Himmel voller kleiner Sterne mit Milchstraße (Ursprung = Bodenmitte, immer an [0,0,0] stellen). Effekt „oeffnen“ 0→1: die Sterne gehen nach und nach an, von der Mitte nach außen. Dazu ein Licht ohne eigene Sterne. · Größe ≈ 90 m · Halten: mit beiden Händen · Aliase: `stars_appear`, `sternenhimmel`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 20, ≤ 900) | `460` | Sterne |
| `mitte_x` | Zahl (≥ -60, ≤ 60) | `0` | wo der erste Stern erscheint (m) |
| `mitte_y` | Zahl (≥ 0, ≤ 90) | `38` | Höhe des ersten Sterns (m) |
| `sterngroesse` | Zahl (≥ 0.2, ≤ 4) | `1` | Größe der Sterne |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand (1 = alle Sterne da) |

### `sternfackel`

Kleine Fackel (0.6 m) mit warmer Block-Flamme für die Hand eines Kindes; „oeffnen“ 0 = brennt, 1 = erloschen (nur Rauchkohle). Ursprung = Griffmitte. · Größe ≈ 0.7 m · Halten: mit einer Hand · Aliase: `torch`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | erloschen |
| `helligkeit` | Zahl (≥ 0, ≤ 4) | `1` | Licht |

### `sternkram`

Kleinkram für die Seestern-Stadt (Ursprung unten): magen (rosa Magen 1.8 m mit Beinchen, Einkaufskorb und Zettel, watschelt), krabbe (rote Krabbe 1.4 m, breit 2.4, zieht mit der Schere), flagge (Mast 3.4 m, Flagge mit Omas Gesicht weht), steinschild (altes Steinschild 1.5 m mit Moos in einem gegrabenen Loch, schrift; oeffnen = kommt aus dem Loch hoch), zettel (Wahlzettel-Tafel 2.2 m, schrift mit \| = neue Zeile), auge (riesiges Auge auf violettem Stiel, 3.6 m, oeffnen = taucht von unten auf und schaut sich um). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `starfish_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `magen` \\| `krabbe` \\| `flagge` \\| `steinschild` \\| `zettel` \\| `auge` | `magen` | was |
| `schrift` | Text | `ARM 3` | Aufschrift |

### `stift`

Bleistift mit Radiergummi – liegend (Standard, z. B. auf dem Tisch) oder aufrecht mit der Spitze nach oben. · Größe ≈ 0.19 m · Halten: mit einer Hand · Aliase: `bleistift`, `pencil`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f7cf2d` |  |
| `liegend` | true/false | `true` | liegt flach (false = steht aufrecht) |

### `stimmflug`

Gestohlene Stimmen: leuchtende Schallbalken in Sprechblasen fliegen vom Ursprung im Bogen zum Punkt nach (Meter, relativ). oeffnen 0→1 = Flug. menge = wie viele, streuung = Startbreite; farbe leer = bunt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `flying_voices`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `nach` | [x, y, z] | `[0,3,0]` | Ziel relativ |
| `menge` | ganze Zahl (≥ 1, ≤ 24) | `6` | Anzahl |
| `streuung` | Zahl (≥ 0, ≤ 14) | `0.8` | Startbreite |
| `bogen` | Zahl (≥ -4, ≤ 8) | `1.4` | Bogenhöhe |
| `farbig` | true/false | `true` | bunt |
| `farbe` | Farbe | `#3af0c8` | Farbe, wenn nicht bunt |

### `stinkkram`

Kleinkram für die Stinktier-Stadt: klammer (gelbe Wäscheklammer 2 m mit Gesicht und Beinen; oeffnen = rennt nach rechts weg), nasenklammer (winzige Klammer 0.3 m, an die Nase setzen), kuchen (Torte auf Teller und Tisch; oeffnen 0.5 = Torte weg, 1 = auch Teller weg), socken (uralte grün-gelbe Ringelsocken 2.4 m mit Fliegen und Dampf), leim (Leimeimer mit Schrift GLUE), wolke (Wolke mit Gesicht 3 m; oeffnen = rümpft die Nase und weicht zur Seite aus), briefkasten (leerer Briefkasten mit Spinnennetz), fluss (Fluss als blaue Welle mit Gesicht, Beinen und Koffer; oeffnen = geht nach rechts weg), hoch (Stuhl, Tasse, Ente, Hut, Buch fallen nach OBEN), dampf (grüne Schwaden 5 m breit), blumen (drei Blumen; oeffnen = welken), rosen (Rosenstrauß 2 m), bett (Bett 2.6 m, auf den Boden geleimt). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `skunk_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `klammer` \\| `nasenklammer` \\| `kuchen` \\| `socken` \\| `leim` \\| `wolke` \\| `briefkasten` \\| `fluss` \\| `hoch` \\| `dampf` \\| `blumen` \\| `rosen` \\| `bett` | `klammer` | was |

### `strassenkante`

Der Rand des Fisches als dünne Platte (6 × 3 m, Oberkante y 0, 0.35 m dick): oben ein Haus und Platz für Figuren, unten kopfüber die andere Seite mit Haus und einer kopfüber stehenden Freundin, die winkt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `edge_street`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `strohhalm`

Langer, rot-weiß gestreifter Knick-Strohhalm: Mundstück am Ursprung (zeigt nach −Z zum Gesicht), der Halm reicht „laenge“ Meter nach +Z. · Größe ≈ 1 m · Halten: mit einer Hand · Aliase: `trinkhalm`, `straw`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `laenge` | Zahl (≥ 0.2, ≤ 6) | `1.2` | Länge (m) |
| `farbe` | Farbe | `#e0403a` | Streifen |
| `schleife` | true/false | `true` | mit lustigem Looping in der Mitte |

### `stuhl`

Holzstuhl (Sitzhöhe 0.45 m; Figur mit "pos" und "haltung": "sitzen" daraufsetzen). · Größe ≈ 0.9 m · Halten: mit beiden Händen · Aliase: `chair`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#a0683c` |  |

### `stummriese`

The Mute: glatter grauer Riese (6 m breit, 12 m hoch, Blick +Z) ohne Mund, zwei blasse Lichtaugen, Trichter-Ohren, lange Arme mit Trichterhänden, Knopf-Schild auf dem Rücken mit Schrift UNMUTE. oeffnen = greift nach vorn; mund = bekommt einen Mund (oeffnen spricht). miene leer\|traurig\|froh; sog = Ringe in den Händen; knopf = Knopf leuchtet grün; bunt 0–1 = Farbe kommt zurück; liegt = auf dem Bauch, Rücken oben. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `the_mute`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `leer` \\| `traurig` \\| `froh` | `leer` | Gesicht |
| `sog` | true/false | `false` | saugt Geräusche |
| `mund` | true/false | `false` | mit Mund |
| `knopf` | true/false | `false` | Knopf grün |
| `bunt` | Zahl (≥ 0, ≤ 1) | `0` | Farbe |
| `liegt` | true/false | `false` | liegt bäuchlings, Rücken nach oben, Kopf nach +Z |

### `stundentor`

Eines der zwölf Stundentore (Durchfahrt 5.6 m breit, 6.4 m hoch) mit leuchtender Zahl oben, von beiden Seiten lesbar. art stein = Felsentor mit Gold, zwei Flügeltüren; rippe = heller Rippenbogen im Schlangenbauch, Zahl leuchtet. oeffnen = Türen gehen auf (stein) bzw. Zahl flammt auf (rippe). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `hour_gate`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nummer` | Text (≤ 3 Zeichen) | `1` | Zahl über dem Tor |
| `art` | `stein` \\| `rippe` | `stein` | Bauart |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 zu / dunkel, 1 offen / hell |

### `suchlampe`

Kleine Taschenlampe (0.5 m, leuchtet nach +Z) mit weichem Lichtkegel. oeffnen = Licht an. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `search_light`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | an |
| `laenge` | Zahl (≥ 1, ≤ 14) | `5` | Länge des Kegels |

### `sumoring`

Sumo-Ring: runder Sandkreis mit Strohseil und zwei weißen Startlinien · Größe ≈ 4.5 m · Halten: mit beiden Händen · Aliase: `dohyo`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `radius` | Zahl (≥ 1, ≤ 4) | `2.28` | Innenradius (m) |

### `suppenhut`

Umgedrehter Suppenteller mit herunterlaufender Tomatensuppe und Nudeln, passt als Hut auf ein Kind (bei pos y 2.05 stehend, Kopfbreite 1 m). teller = steht richtig herum mit Suppe drin (Fuß y 0). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `soup_bowl`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `teller` | true/false | `false` | richtig herum |

### `suppensee`

Suppe für den Ort waffensee (pos [0,0,0]): orange leuchtende Klotz-Wellen mit Möhrenscheiben, Erbsen und Dampf, Oberfläche y −0.35. oeffnen = füllt sich vom Grund bis oben (0 leer, 1 voll). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `soup_lake`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `tablett`

Holztablett mit Gläsern voll Limonade; „kippen“ und „vor“ neigen es – die Limonade bleibt trotzdem im Glas · Größe ≈ 0.6 m · Halten: mit beiden Händen · Aliase: `tray`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `kippen` | Zahl (≥ -80, ≤ 80) | `0` | zur Seite kippen (Grad) |
| `vor` | Zahl (≥ -80, ≤ 80) | `0` | nach vorn kippen (Grad) |
| `glaeser` | ganze Zahl (≥ 0, ≤ 5) | `3` | Gläser |
| `groesse_glas` | Zahl (≥ 0.5, ≤ 3) | `1.25` | Glasgröße |

### `tandemflucht`

Rotes Fahrrad von vorn (Blick +Z) für die Flucht: Toby-Sitz bei (0,0.55,0.1), Gepäckträger für Opa bei (0,0.95,−0.75), Lampe, Klingel, wehende Bänder; Räder drehen immer. oeffnen = Lampe an und wackelt stärker. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `escape_bike`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `farbe` | Farbe | `#e0303a` | Rahmen |

### `taschenuhr`

Goldene, achteckige Taschenuhr mit Sprungdeckel (Herz außen), leuchtendem Zifferblatt, tickendem Sekundenzeiger, Drückerkrone und Kette – Deckel mit „oeffnen“, Zeiger/Herz/Krone mit dem Effekt „uhrwerk“. · Größe ≈ 0.17 m · Halten: mit einer Hand · Aliase: `zauberuhr`, `pocket_watch`, `goldene_uhr`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `radius` | Zahl (≥ 0.02, ≤ 0.8) | `0.055` | Größe: Umkreis-Radius des Achtecks in m (0.055 = echte Taschenuhr in Klötzchen-Händen) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand des Deckels: 0 = zu (Herz sichtbar), 1 = ganz auf (Zifferblatt sichtbar); animiert: Effekt „oeffnen“ |
| `uhrzeit` | Text (≤ 5 Zeichen) | `10:10` | Uhrzeit bei Filmbeginn (die Zeiger laufen von da an mit der Filmzeit) |
| `gold` | Farbe | `#f2c14e` | Gehäuse, Deckel, Krone, Kette |
| `herzfarbe` | Farbe | `#e8604f` | erhabenes Herz auf dem Deckel (Rotgold) |
| `zifferblatt` | Farbe | `#fbefcf` | Zifferblatt |
| `zeigerfarbe` | Farbe | `#1f2a4d` | Stunden- und Minutenzeiger (der Sekundenzeiger ist rot) |
| `leuchten` | Zahl (≥ 0, ≤ 3) | `0.45` | Eigenleuchten des Zifferblatts (gut lesbar auch im Regen) |
| `herz` | Zahl (≥ 0, ≤ 4) | `0` | Grund-Leuchten des Herzens (animiert: Effekt „uhrwerk“ mit "herz") |
| `kette` | true/false | `true` | goldene Kette am Bügel |
| `gravur` | Text (≤ 24 Zeichen) | "" | Inschrift innen im Deckel (sichtbar, wenn er offen ist), z. B. „NUR IM NOTFALL“ |

### `teddy`

Teddybär mit Schleife. · Größe ≈ 0.45 m · Halten: mit beiden Händen · Aliase: `teddybaer`, `kuscheltier`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#b9834f` | Fell |
| `schleife` | Farbe | `#e0403a` |  |

### `teigschuessel`

Schüssel mit Teig und Holzlöffel (1.5 m breit, 0.9 m hoch), der Löffel rührt. oeffnen = der Teig leuchtet und geht auf. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `dough_bowl`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `teig` | Farbe | `#eaf4ff` | Teigfarbe |
| `farbe` | Farbe | `#5a8ad8` | Schüssel |
| `ruehrt` | Zahl (≥ 0, ≤ 12) | `3` | Tempo des Löffels |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `thermometer`

Großes Thermometer auf einem Pfosten mit Gradzahl oben; die rote Säule steht (fast) am Anschlag und pulsiert (Hitze, „heißester Tag des Jahres“). · Größe ≈ 2.3 m · Halten: mit beiden Händen · Aliase: `hitze_thermometer`, `temperatur`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `grad` | Text (≤ 6 Zeichen) | `40°` | Gradzahl oben auf der Tafel |
| `fuellung` | Zahl (≥ 0, ≤ 1) | `0.97` | wie hoch die rote Säule steht (1 = ganz oben) |
| `farbe` | Farbe | `#fff6e0` | Tafel |
| `rand` | Farbe | `#e0403a` | Rahmen und Pfosten |
| `pfosten` | Zahl (≥ 0, ≤ 2) | `0.5` | Höhe des Pfostens unter der Tafel (m) |

### `tiefkuehltruhe`

Tiefkühltruhe aus dem Supermarkt mit Glasschiebedeckel und buntem Eis darin (Deckel gleitet mit „oeffnen“). · Größe ≈ 1.8 m · Halten: mit beiden Händen · Aliase: `gefriertruhe`, `kuehltruhe`, `freezer`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f2f6f8` |  |
| `breite` | Zahl (≥ 0.8, ≤ 4) | `1.8` | Länge in m |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand: 0 = zu, 1 = ganz offen (animiert öffnen: Effekt „oeffnen“) |

### `tisch`

Holztisch (eckig oder rund, Höhe 0.75 m). · Größe ≈ 1.4 m · Halten: mit beiden Händen · Aliase: `esstisch`, `table`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#b9834f` | Holz |
| `rund` | true/false | `false` |  |
| `breite` | Zahl (≥ 0.4, ≤ 4) | `1.4` | Breite (bzw. Durchmesser) in m |
| `tiefe` | Zahl (≥ 0.4, ≤ 3) | `0.85` |  |

### `titanentor`

Riesiges Bronze-Doppeltor des Titanen-Gefängnisses (8 m breit, 9 m hoch) in einem Felsrahmen, mit Nieten und Querriegel. „offen“ 1 = Flügel weit auf (dahinter glüht es), 0 = zu; Effekt „oeffnen“ bewegt es. „beulen“ = so viele Faustabdrücke von innen drücken sich vor. Ursprung = Boden Mitte, schaut nach +Z. · Größe ≈ 9 m · Halten: mit einer Hand · Aliase: `titan_prison`, `tartarus_gate`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 = zu, 1 = auf |
| `beulen` | ganze Zahl (≥ 0, ≤ 6) | `0` | Beulen von innen |
| `glut` | Zahl (≥ 0, ≤ 2) | `1` | Leuchten hinter dem Tor |
| `riegel` | true/false | `true` | Querriegel davor |

### `titanschatten`

Flacher schwarzer Umriss eines Titanen mit Hörnern (10 m hoch, 5 m breit), blickt nach +Z; „oeffnen“ 0 = Augen zu, 1 = zwei glühende rote Augen offen. „liegen“ = liegt als Schatten auf dem Boden (Füße am Ursprung, Kopf nach −Z). Ursprung = Füße. · Größe ≈ 10 m · Halten: mit einer Hand · Aliase: `titan_shadow`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Augen offen |
| `liegen` | true/false | `false` | liegt am Boden |
| `augen` | Farbe | `#ff2a14` | Augen |

### `toaster`

Roter Toaster mit zwei Toastscheiben – mit „oeffnen“ springt der Toast heraus. · Größe ≈ 0.35 m · Halten: mit beiden Händen · Aliase: –

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#d9534f` | Gehäuse |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand: 0 = zu, 1 = ganz offen (animiert öffnen: Effekt „oeffnen“) |

### `topfblume`

Einzelne große Blume in einer gelben Teekanne (oder im Topf); mit dem Effekt „oeffnen“ blüht sie auf (0 = verwelkt … 1 = blüht), mit "zu": true verwelkt sie. · Größe ≈ 1 m · Halten: mit beiden Händen · Aliase: `blume_im_topf`, `teekannenblume`, `flower_pot`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ff5fa2` | Blütenblätter |
| `mitte` | Farbe | `#ffd23f` | Blütenmitte |
| `form` | `rund` \\| `stern` | `rund` | Blüte: rund (8 Blätter) oder stern (Sternblume mit 5 Zacken) |
| `leuchten` | Zahl (≥ 0, ≤ 3) | `0.18` | wie stark die Blüte glüht, wenn sie blüht (Sternblume bei Nacht 1.2) |
| `gefaess` | `teekanne` \\| `topf` | `teekanne` | worin sie steht |
| `gefaessfarbe` | Farbe | `#ffd23f` | Farbe von Kanne oder Topf |
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | Anfangszustand (0 = verwelkt, 1 = blüht) |

### `tortenkartoffel`

Weiße dreistöckige Hochzeitstorte (3 m breit, 2.3 m hoch, Fuß y 0) mit Sahnetupfen, oben drauf sitzt eine braune Kartoffel mit Gesicht (bis 3.4 m). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `potato_cake`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `totenthron`

Thron aus schwarzem Stein (4.6 m hoch) mit Goldrand, zwei Säulen mit violetten Flammenschalen und Stufen. Sitzfläche bei y=1.35, z=0.1. Ursprung = Boden. · Größe ≈ 5 m · Halten: mit einer Hand · Aliase: `throne_of_the_dead`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `glut` | Zahl (≥ 0, ≤ 3) | `1` | Flammen |

### `traubenschale`

Goldene Schale auf einem Tischchen (Höhe 1.5 m) mit kleinen Trauben, die Gesichter haben; menge 0–12. oeffnen = die Trauben hüpfen nacheinander heraus. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `grape_bowl`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `menge` | ganze Zahl (≥ 0, ≤ 12) | `12` | Anzahl |

### `trauberich`

Laufende Weintraube mit Gesicht, Armen und Beinen (1.25 m hoch, Fuß y 0, Blick +Z). rosine: true = braun und schrumpelig, hut, koffer, laeuft = Beine rennen, miene angst\|froh\|traurig\|frech\|schock. oeffnen = riesiger Mund. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `runaway_grape`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `rosine` | true/false | `false` | Rosine statt Traube |
| `hut` | true/false | `false` | kleiner Hut |
| `koffer` | true/false | `false` | winziger Koffer |
| `hut_ab` | true/false | `false` | oeffnen hebt den Hut statt den Mund aufzureißen |
| `laeuft` | true/false | `false` | rennt auf der Stelle |
| `miene` | `angst` \\| `froh` \\| `traurig` \\| `frech` \\| `schock` | `froh` | Gesicht |
| `farbe` | Farbe | `#8a3ad8` | Traubenfarbe |

### `traumhaus`

Haus, das verschwindet (Front +Z, Boden y 0): art baeckerei (mit Brezelschild), schule (mit Uhr und SCHOOL), haus. oeffnen 0→0.5 = wird ganz weiß wie nicht ausgemalt, 0.5→1 = zerfällt in weiße Würfel und ist weg. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `vanishing_house`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `baeckerei` \\| `schule` \\| `haus` \\| `bruecke` | `haus` | Gebäude |

### `trinkhorn`

Endloses Trinkhorn auf einem Ständer: Öffnung (1 m) vorne oben bei +Z, der Schwanz des Horns schlängelt sich nach hinten rechts aus dem Bild. Innen Meerwasser mit kleinen Wellen. oeffnen = der Wasserstand sinkt – aber nur ein winziges Stück. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `endless_horn`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#efe2c4` | Horn |
| `fisch` | true/false | `false` | ein Fisch springt heraus (Hinweis!) |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | getrunken |

### `uhr`

Runde Uhr mit Zeigern auf einer festen Uhrzeit (an die Wand: richtung und pos, Vorderseite +Z). · Größe ≈ 0.45 m · Halten: mit beiden Händen · Aliase: `wanduhr`, `clock`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `uhrzeit` | Text (≤ 5 Zeichen) | `10:00` | gezeigte Uhrzeit |
| `farbe` | Farbe | `#e0403a` | Rand |
| `radius` | Zahl (≥ 0.08, ≤ 1.5) | `0.22` | Radius in m |

### `uhrenschild`

Nasenschild eines Uhrenladens: schmiedeeiserner Arm mit achteckiger Uhr und Schild „UHREN“ – Rückseite (−Z) an die Hauswand, der Arm ragt nach +Z; das Schild ist leicht zur Straße gedreht („drehung“). · Größe ≈ 1.3 m · Halten: mit beiden Händen · Aliase: `nasenschild`, `ladenschild_uhren`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `text` | Text (≤ 16 Zeichen) | `UHREN` | Text auf dem Schild |
| `farbe` | Farbe | `#2f5b55` | Schild |
| `gold` | Farbe | `#e0b54a` | Rahmen und Uhr |
| `drehung` | Zahl (≥ -90, ≤ 90) | `30` | Schild am Haken gedreht (Grad): 0 = quer zur Wand (von der Seite lesbar), 90 = zur Straße (von vorn lesbar) |

### `uhrenwand`

Wandtafel voller Uhren (eckig, rund, Sonne, Kuckucksuhr, Regulator), deren Sekundenzeiger und Pendel ticken – mit „stopp“/„weiter“ (Filmsekunden) stehen alle still. · Größe ≈ 2.2 m · Halten: mit beiden Händen · Aliase: `uhrensammlung`, `wand_voller_uhren`, `clock_wall`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `breite` | Zahl (≥ 0.8, ≤ 8) | `2.4` | Breite der Tafel (m) |
| `hoehe` | Zahl (≥ 0.6, ≤ 4) | `1.6` | Höhe der Tafel (m) |
| `brett` | true/false | `false` | Holzbrett als Hintergrund (sonst hängen die Uhren frei, z. B. vor einer Wand) |
| `stopp` | Zahl (≥ 0, ≤ 600) | `0` | Filmsekunde, in der sie stehen bleibt (Zeit angehalten; 0 = nie) |
| `weiter` | Zahl (≥ 0, ≤ 600) | `0` | Filmsekunde, ab der sie wieder tickt (0 = bleibt stehen) |

### `umzugsherd`

Roter Küchenherd zum Tragen (1.2 m breit, 1.1 m hoch, Unterkante y 0) mit Topf oben drauf, wackelt beim Umzug. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `moving_stove`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `verbotsschild`

Rundes rotes Verbotsschild an einer Stange (2.9 m hoch, Fuß y 0): zwei Figuren umarmen sich, durchgestrichen; darunter Tafel text. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `no_hugs_sign`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `text` | Text | `NO HUGS` | Tafel |

### `vermisst_plakat`

Vermisst-Plakat (0.42 × 0.59 m, Ursprung unten Mitte, Vorderseite +Z): großes rotes „VERMISST“, Buddys Bild, Name, Beschreibung und Abreißzettel – an Wände („pos“ + „richtung“), Zäune oder Laternen. · Größe ≈ 0.6 m · Halten: mit beiden Händen · Aliase: `vermisst_zettel`, `suchplakat`, `missing_poster`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ueberschrift` | Text (≤ 16 Zeichen) | `VERMISST` | große rote Überschrift |
| `name` | Text (≤ 14 Zeichen) | `BUDDY` | Name unter dem Bild |
| `text` | Text (≤ 80 Zeichen) | `Golden-brauner Welpe mit rotem Halsband` | Beschreibung (Handschrift, höchstens 2 Zeilen) |
| `schraeg` | Zahl (≥ -30, ≤ 30) | `0` | leicht schief aufgehängt (Grad) |
| `papier` | Farbe | `#fffdf4` | Papierfarbe |

### `verwandeltier`

Verwandeltes Tier für die Verwandlungs-Jagd: „art“ spatz \| habicht \| fisch \| reiher (0.5–1.6 m, Ursprung = Mitte, schaut nach +Z). Der Affenkönig behält immer seinen Affenschwanz („schwanz“); der General hat ein drittes Auge („drittes_auge“). Vögel flattern, Fische schlängeln. Mit dem Effekt „bewegen“ fliegen lassen. · Größe ≈ 1 m · Halten: mit einer Hand · Aliase: `shapeshift_animal`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `spatz` \\| `habicht` \\| `fisch` \\| `reiher` | `spatz` | welches Tier |
| `schwanz` | true/false | `false` | Affenschwanz (verrät den Affenkönig) |
| `drittes_auge` | true/false | `false` | drittes Auge auf der Stirn (der General) |
| `farbe` | Text (≤ 12 Zeichen) | "" | Hauptfarbe (#rrggbb; leer = typisch) |
| `fell` | Farbe | `#b8732f` | Farbe des Affenschwanzes |
| `flug` | Zahl (≥ 0, ≤ 4) | `1` | Flatter-Tempo (0 = Gleiten) |

### `vielkopf`

Riesenschlange mit „koepfe“ Block-Hälsen (5 m hoch), die sich wiegen und zuschnappen. „oeffnen“ 0 = frei, 1 = alle Hälse zu einem dicken Knoten mit Schleife verknotet, die Köpfe gucken verdutzt. „neu“ = so viele Köpfe (die letzten) sind frisch nachgewachsen (heller). Ursprung = Boden (Wasserlinie), blickt nach +Z. · Größe ≈ 5 m · Halten: mit einer Hand · Aliase: `hydra`, `many_heads`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `koepfe` | ganze Zahl (≥ 1, ≤ 13) | `9` | Zahl der Köpfe |
| `neu` | ganze Zahl (≥ 0, ≤ 6) | `0` | frisch gewachsene, hellere Köpfe |
| `farbe` | Farbe | `#2f7d5a` | Schuppen |
| `bauch` | Farbe | `#d9c98a` | Bauch |
| `augen` | Farbe | `#ffd23a` | Augen |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | verknotet |
| `wut` | Zahl (≥ 0, ≤ 2) | `1` | wie wild sie schnappt |

### `vogelbad_greg`

Greg, das Vogelbad: versteinerter Mann mit Riesenschnurrbart, der eine Wasserschale auf dem Kopf trägt; darin badet und spritzt ein blauer Vogel. Effekt „oeffnen“ 0→1 = der Vogel erschrickt und fliegt weg. „traenen“ wie im Statuengarten, „puls“ = Herzleuchten. · Größe ≈ 1.9 m · Halten: mit einer Hand · Aliase: `birdbath`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `traenen` | Zahl (≥ 0, ≤ 1) | `0` | Tränen |
| `puls` | Zahl (≥ 0, ≤ 1) | `0` | Herzleuchten |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Vogel fliegt weg |
| `schnurrbart` | Farbe | `#7d828a` | Schnurrbart |

### `vollmondkalender`

Wandkalender „MOON CALENDAR“: an jedem einzelnen Tag derselbe Vollmond (unheimlicher Hinweis). Ursprung = Unterkante, steht oder hängt. · Größe ≈ 1.2 m · Halten: mit beiden Händen · Aliase: `moon_calendar`

_keine Parameter_

### `vulkanoma`

Mama Magma: Vulkan und Oma zugleich (3.2 m breit, 3.6 m hoch, Blick +Z): dunkle Lavastein-Stufen, glühende Risse, runde Brille, rosa Strickschal, Kochlöffel in der Hand, Lava-Locken oben. oeffnen = Ausbruch (Lava schießt hoch, Mund auf). aus = Lava erloschen, nur Rauchwölkchen; hickst = hüpft beim Schluckauf; miene. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `mama_magma`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `lieb` \\| `wuetend` \\| `entsetzt` | `lieb` | Gesicht |
| `aus` | true/false | `false` | Lava aus |
| `hickst` | true/false | `false` | Schluckauf |

### `wachfisch`

Gelber Wachfisch mit blauen Streifen und roter Portiersmütze (schaut nach rechts, etwa 4 breit). tut: wacht \| wackelt (Schwanz zittert wild) \| koffer (Koffer in der Flosse) \| flieht (offen = schwimmt nach rechts weg) \| kommt (offen = kommt von rechts). brille = Opas Brille; links = schaut nach links. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `guard_goby`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `wacht` \\| `wackelt` \\| `koffer` \\| `flieht` \\| `kommt` | `wacht` | was er tut |
| `brille` | true/false | `false` | Brille |
| `links` | true/false | `false` | schaut nach links |
| `koffer` | true/false | `false` | mit Koffer |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `traurig` \\| `muede` \\| `genervt` \\| `verliebt` \\| `stolz` | `wach` | Gesicht |

### `waldbaum`

Eckiger Waldbaum wie im Ort „wald“ (Zeder aus Stufen-Kegeln oder Laubbaum mit Rindenstamm): wird mit dem Effekt „baum_faellt“ gefällt (kippt um den Stumpf in seine „fallrichtung“ und kracht ins Gras) oder wächst mit „oeffnen“ nach (von „wuchs“ mit Überschwingen auf volle Größe). · Größe ≈ 6.5 m · Halten: mit beiden Händen · Aliase: `faellbaum`, `zeder`, `nachwachsender_baum`, `forest_tree`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `zeder` \\| `laub` | `zeder` | Zeder (drei, vier Stufen-Kegel) oder Laubbaum (Kronen-Kugeln) |
| `hoehe` | Zahl (≥ 1.5, ≤ 16) | `6.5` | Höhe bis zur Spitze (m) |
| `wuchs` | Zahl (≥ 0, ≤ 1) | `1` | Grundzustand der Größe (0 = noch nicht da, 1 = ausgewachsen); der Effekt „oeffnen“ lässt ihn auf volle Größe wachsen (federt nach) |
| `gefaellt` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand: 0 = steht, 1 = liegt gefällt neben seinem Stumpf |
| `fallrichtung` | Grad | `90` | wohin er fällt (Grad im Requisit: 0 = nach vorn/+Z, 90 = nach +X, −90 = nach −X) |
| `stumpf` | Zahl (≥ 0.15, ≤ 1.5) | `0.45` | Höhe der Schnittstelle über dem Boden (m) – der Stumpf bleibt stehen |
| `farbe` | Farbe | `#2f7a3b` | Nadeln/Laub |
| `stamm` | Farbe | `#6b4426` | Rinde |

### `walkram`

Kleinkram für die Wal-Stadt: torte (Geburtstagstorte mit Stoppuhr „4 SEC“; oeffnen = Kerzen aus), aufzug (Aufzugskabine 2.4 m mit Pfeil nach oben auf Wasserstrahl; oeffnen = schießt 7 m hoch), betten (drei Betten auf Rollen; oeffnen = rutschen nach rechts weg), baum (Baum mit Seil um den Stamm), statue (goldener Wal mit Boxhandschuhen auf Sockel), hut (brauner Hut sinkt mit Blasen), liste (große Preisliste), kerze (Kerze im Glas), radio (Radio mit Noten), handtuch (Badetuch 8 × 3.6 m), haufen (neun Häuser gestapelt mit Schild), riesenbett (breites Bett, Kopfende hinten, y Matratze 0.75), schaum (Badeöl-Flaschen). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `whale_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `torte` \\| `aufzug` \\| `betten` \\| `baum` \\| `statue` \\| `hut` \\| `liste` \\| `kerze` \\| `radio` \\| `handtuch` \\| `haufen` \\| `riesenbett` \\| `schaum` | `torte` | was |
| `schrift` | Text | `9` | Aufschrift |

### `walross`

Riesiges Walross als Bademeister (gelbes Hemd, rote Kappe und Hose, Rettungsring; etwa 4.6 breit, 4.9 hoch). tut: rennt (spritzt) \| keucht \| redet \| zeigt \| ruht. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `lifeguard_walrus`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `tut` | `rennt` \\| `keucht` \\| `redet` \\| `zeigt` \\| `ruht` | `rennt` | was es tut |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Gesicht |
| `hemd` | true/false | `true` | Aufschrift LIFEGUARD |

### `wandellbogen`

Ein fremder Ellbogen ragt aus einem Loch in der Wand (Loch bei x 0, Arm nach −X, 1.5 m lang, Mitte y 0). oeffnen = Hand greift zu und winkt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `wall_elbow`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `aermel` | Farbe | `#46a83a` | Ärmelfarbe |
| `haut` | Farbe | `#e8b48a` | Hautfarbe |

### `wartegeister`

Schlange kleiner, freundlicher Geister mit Wartenummer in der Hand, die leise auf und ab schweben (Reihe entlang Z, Blick −Z). · Größe ≈ 1.2 m · Halten: mit beiden Händen · Aliase: `ghost_queue`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | Zahl (≥ 1, ≤ 24) | `5` | Geister |
| `abstand` | Zahl (≥ 0.4, ≤ 3) | `0.95` | Abstand (m) |
| `blick` | Zahl (≥ -180, ≤ 180) | `180` | Blickrichtung (Grad) |
| `farbe` | Farbe | `#dfe9ff` | Geister |

### `waschknoepfe`

Bedienfeld der Waschmaschine wie ein Aufzug (2.2 m breit, 2.6 m hoch, Unterkante y 0, Blick +Z): Pfeil nach oben, drei runde Knöpfe 30°, 60°, 90°. oeffnen = der 60°-Knopf wird gedrückt und leuchtet orange, der Pfeil blinkt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `washer_buttons`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `waschmaschine`

Waschmaschine mit Bullauge (Tür öffnet mit „oeffnen“). · Größe ≈ 0.9 m · Halten: mit beiden Händen · Aliase: `washing_machine`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f4f6f6` |  |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand: 0 = zu, 1 = ganz offen (animiert öffnen: Effekt „oeffnen“) |

### `waschmaul`

Unheimliche Waschmaschine (2 m breit, 2.4 m hoch, Blick +Z), mintgrün, Bullauge als Maul mit Zähnen, zwei Drehknöpfe als Augen. oeffnen = Bullauge klappt auf. augen = zwei Lichter im Dunkel der Trommel; ruelpst = wackelt mit Seifenblasen. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `hungry_washer`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `augen` | true/false | `false` | Augen in der Trommel |
| `ruelpst` | true/false | `false` | rülpst Blasen |
| `weint` | true/false | `false` | dicke Tränen aus den Knopfaugen |

### `waschzettel`

Weißes Wäsche-Etikett (2.2 m breit, 1.4 m hoch) mit eigenem Text (\| = neue Zeile) und kleinen Waschzeichen; Unterkante y 0, Blick +Z. oeffnen = klappt nach vorn auf, der Text wird lesbar. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `wash_label`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | Grundstellung |
| `text` | Text | `HATES PUDDLES` | Aufschrift, \| = neue Zeile |
| `farbe` | Farbe | `#2a2040` | Schriftfarbe |

### `wasserball`

Bunter Wasserball. · Größe ≈ 0.5 m · Halten: mit beiden Händen · Aliase: `beach_ball`, `strandball`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `radius` | Zahl (≥ 0.1, ≤ 1.5) | `0.25` |  |

### `wasserfall`

Strömender Wasserfall (Vorhang aus fallenden Wasserstreifen, Gischt unten). Ursprung unten Mitte. Effekt „oeffnen“ teilt den Vorhang in der Mitte (jemand springt hindurch). · Größe ≈ 6 m · Halten: mit beiden Händen · Aliase: `waterfall`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `breite` | Zahl (≥ 0.5, ≤ 14) | `2.6` | Breite (m) |
| `hoehe` | Zahl (≥ 0.5, ≤ 24) | `9` | Höhe (m) |
| `farbe` | Farbe | `#5cc3ee` | Wasser |
| `gischt` | true/false | `true` | Gischt-Bällchen unten |

### `wasserschale`

Goldene Schale auf einem Marmorfuß, gefüllt mit türkis leuchtendem Wasser des Totenflusses (für Schwüre der Götter). Ursprung = Boden. · Größe ≈ 1.2 m · Halten: mit einer Hand · Aliase: `oath_bowl`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `glut` | Zahl (≥ 0, ≤ 2) | `1` | Leuchten des Wassers |

### `wassertropfen`

Großer, glänzender Regentropfen, der in der Luft hängt (Zeit angehalten) – wackelt mit dem Effekt „tropfen_antippen“ (Quetschen und Strecken). · Größe ≈ 0.12 m · Halten: mit einer Hand · Aliase: `regentropfen`, `tropfen_gross`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `radius` | Zahl (≥ 0.01, ≤ 1) | `0.04` | Radius des runden Teils (m); hängt mit der Unterseite auf „pos“ |
| `farbe` | Farbe | `#a8d8ff` | Farbe |

### `watschelkram`

Kram für die Froschfisch-Stadt: glas (riesiges Marmeladenglas mit Blaubeeren, etwa 4 hoch), glaeser (Pyramide aus sechs Gläsern), kalender (Abreißkalender, schrift mit \|, wackelt), plakat (Tafel, schrift mit \|), luke (Kellerklappe im Boden, klopft und hüpft; offen = Klappe auf, Licht und winkende Hände), fels (ein echter Fels; offen = ein Auge geht auf), torte (Blaubeerkuchen), gurt (Tisch mit Sicherheitsgurt und Suppe), lampe (Lichtschalter-Schild mit Glühbirne, offen = an). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `frogfish_town_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `glas` \\| `glaeser` \\| `kalender` \\| `plakat` \\| `luke` \\| `fels` \\| `torte` \\| `gurt` \\| `lampe` | `glas` | was |
| `schrift` | Text | `WEEK\|1` | Text, Zeilen mit \| |

### `wattkram`

Kram für die Schlammspringer-Stadt: becken (Schwimmbad in der Backe, mit Ente und Zähnen), baum (Badewanne im Baum), bett (Bett fällt auf den Küchenherd, offen = gelandet), kuchen (Stapel Pfannkuchen, einer fliegt), vogel (Vogel mit Landkarte und Fliegerbrille in der Luft), pizza (offene Pizzaschachtel), pfuetze (Pfütze mit Schnorchel und Blasen), meer (große Welle mit Gesicht; miene), flossen (zwei Flossen halten sich, Herz), tafel (Schild, schrift mit \|). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `mudskipper_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `becken` \\| `baum` \\| `bett` \\| `kuchen` \\| `vogel` \\| `pizza` \\| `pfuetze` \\| `meer` \\| `flossen` \\| `tafel` | `becken` | was |
| `miene` | `wach` \\| `froh` \\| `zu` \\| `schock` \\| `verliebt` \\| `muede` \\| `genervt` \\| `stolz` \\| `traurig` | `wach` | Gesicht |
| `schrift` | Text | `OCEAN\|OPEN` | Text, Zeilen mit \| |

### `wecker_drei`

Wecker mit zwei Glocken und großem Zifferblatt (1 m hoch, Fuß y 0, Blick +Z). oeffnen 0 = Zeiger laufen, 1 = stehen genau auf 3:07 und zittern. klingelt = Glocken wackeln. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `clock_0307`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `farbe` | Farbe | `#3a9a8a` | Gehäuse |
| `klingelt` | true/false | `false` | klingelt |

### `wegschatten`

Lichtkegel einer Handylampe auf dem Boden (Ursprung = Füße der Kamera-Person, zeigt nach −Z) mit dem eigenen langen Schatten links; oeffnen = daneben wächst ein zweiter, viel längerer Schatten mit breitem Hut und Sack. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `road_shadows`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |

### `weltallgesicht`

Das Gesicht des Weltalls: zwei stille Monde, die in Wahrheit Augen sind – blinzeln, schauen traurig, froh oder zur Seite, Sterne formen Brauen und Mund (Zustand wechselt der Effekt „weltallgesicht“; Ursprung zwischen den Augen, 1 = Radius eines Auges). · Größe ≈ 6 m · Halten: mit beiden Händen · Aliase: `himmelsaugen`, `mond_augen`, `space_face`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `zustand` | `monde` \\| `augen` \\| `traurig` \\| `froh` \\| `staunen` \\| `zu` | `monde` | Anfangszustand (monde = man sieht nur zwei Monde) |
| `abstand` | Zahl (≥ 2.1, ≤ 12) | `3.7` | Abstand der Augenmitten (in Augen-Radien) |
| `mund_tiefe` | Zahl (≥ 1.5, ≤ 10) | `4.6` | wie weit der Mund unter den Augen sitzt (in Augen-Radien) |
| `iris` | Farbe | `#6a4dff` | Farbe der Iris |
| `glanz` | Zahl (≥ 0.2, ≤ 3) | `0.9` | Helligkeit der Monde |
| `hof` | Zahl (≥ 0, ≤ 2) | `0.6` | Lichthof um die Monde |
| `nebel` | Farbe | `#7a4dff` | Schimmer des Gesichts im Nebel |

### `weltenschlange`

Die Schlange, die um die ganze Welt reicht: gewaltige grüne Bögen (bis 14 m hoch) am Horizont hinter dem Meer, vorn der Kopf (5 m) mit gelben Augen und Zunge. Auf z ≈ −24 stellen. oeffnen = der Kopf erhebt sich aus dem Wasser und reißt das Maul auf. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `world_serpent`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#2f8f6a` | Schuppen |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 fast unter Wasser, 1 hoch aufgerichtet, Maul offen |

### `wickelbaby`

Block-Baby im Strampelsack (0,75 m), Blick +Z, zum Halten („haende“) oder Hinsetzen. Effekt „oeffnen“ 0→1: wirkung greifen (rechtes Ärmchen streckt sich aus) oder niesen (holt Luft … hatschi). · Größe ≈ 0.75 m · Halten: mit einer Hand · Aliase: `baby`, `baby_brother`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `laune` | `schlaf` \\| `wach` \\| `lachen` \\| `weinen` | `wach` | Gesicht |
| `wirkung` | `greifen` \\| `niesen` | `greifen` | was „oeffnen“ macht |
| `haut` | Farbe | `#f2c39a` | Haut |
| `haar` | Farbe | `#7a4a22` | Haar |
| `farbe` | Farbe | `#ffd98a` | Strampler |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `wiege`

Kleine Holzwiege mit Mond an der Seite, schaukelt sanft; „baby“ = das Baby sitzt darin (Blick +Z). „bau“ 0…1 = wie viel schon zusammengebaut ist (Papa schraubt). Effekt „oeffnen“ wie beim Wickelbaby. · Größe ≈ 1.3 m · Halten: mit einer Hand · Aliase: `cradle`, `crib`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `baby` | true/false | `false` | mit Baby |
| `bau` | Zahl (≥ 0, ≤ 1) | `1` | wie weit gebaut |
| `holz` | Farbe | `#c98d55` | Holz |
| `schaukeln` | Zahl (≥ 0, ≤ 2) | `1` | Schaukeln |
| `laune` | `schlaf` \\| `wach` \\| `lachen` \\| `weinen` | `wach` | Gesicht |
| `wirkung` | `greifen` \\| `niesen` | `greifen` | was „oeffnen“ macht |
| `haut` | Farbe | `#f2c39a` | Haut |
| `haar` | Farbe | `#7a4a22` | Haar |
| `farbe` | Farbe | `#ffd98a` | Strampler |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `windriese`

Der Wind als Riese (10 m hoch): Wirbelsturm-Körper aus kreisenden Klotz-Ringen mit Kopf, glühenden Augen und zwei Wirbel-Armen, blickt nach +Z, Ursprung = Fuß. Effekt „oeffnen“ je nach „wirkung“: maul = Mund geht auf \| kinder = im Sturm werden rennende Kinder sichtbar \| zerfall = die Ringe fliegen auseinander und lösen sich auf. „laune“ boese \| lachen \| schock \| traurig. · Größe ≈ 10 m · Halten: mit einer Hand · Aliase: `wind_giant`, `the_wind`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `laune` | `boese` \\| `lachen` \\| `schock` \\| `traurig` | `boese` | Gesicht |
| `wirkung` | `maul` \\| `kinder` \\| `zerfall` | `maul` | was „oeffnen“ steuert |
| `arme` | `haengen` \\| `greifen` \\| `offen` \\| `hoch` | `haengen` | Haltung der Arme |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand von „oeffnen“ |
| `kinder` | Zahl (≥ 0, ≤ 1) | `0` | rennende Kinder im Sturm fest sichtbar (0 = keine) |
| `tempo` | Zahl (≥ 0, ≤ 4) | `1` | wie schnell er kreist (0 = steht still) |
| `farbe` | Farbe | `#cfe3f2` | Klötze hell |
| `farbe2` | Farbe | `#8fb4d0` | Klötze dunkel |
| `augen` | Farbe | `#ffffff` | Augenlicht |

### `wirbelwind`

Tornado aus drehenden Würfelringen (7 m hoch, oben 5 m breit); oeffnen = wächst aus dem Boden. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `tornado_block`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `farbe` | Farbe | `#bfe8f0` | Windfarbe |

### `wolkendecke`

Dichter Boden aus Wolken (Radius bis 60 m) für Riesen-Kämpfe: Der Effekt „oeffnen“ drückt die Wolken von der Mitte weg und reißt ein rundes Loch auf (Radius „loch“) – wie nach einem gewaltigen Schlag. · Größe ≈ 20 m · Halten: mit einer Hand · Aliase: `cloud_floor`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `radius` | Zahl (≥ 4, ≤ 90) | `34` | Radius der Decke |
| `anzahl` | ganze Zahl (≥ 40, ≤ 900) | `420` | Wolkenballen |
| `loch` | Zahl (≥ 1, ≤ 60) | `12` | Radius des Lochs |
| `korn` | Zahl (≥ 0.2, ≤ 6) | `1.4` | Größe der Ballen |
| `farbe` | Farbe | `#fff8f4` | Wolken |
| `leucht` | Farbe | `#ffeadd` | Schimmer |
| `glut` | Zahl (≥ 0, ≤ 2) | `0.3` | Stärke des Schimmers |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundzustand |

### `wombatkram`

Kleinkram für die Wombat-Stadt: wuerfel (Ziegelhaufen, wächst beim Öffnen), schule, bett (aus Würfeln), schild (schrift), tuer (Höhle, die der Wombat mit dem Hintern zuhält; fuchs = Fuchs rennt beim Öffnen dagegen), fuchs (Fuchs mit Zahnlücke), plop (ein Würfel fällt beim Öffnen; anzahl = schon gelandete), rand (Wombat-Hintern von hinten, Würfel fallen), luft (Stadt von oben: Häuser bilden schrift, \| = neue Zeile; dritter = weg \| dreht: dritter Buchstabe beim Öffnen), garage (W-förmiges Dach), pizza (neun Pizzen), plan (Bauplan, falsch herum), pizzeria. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `wombat_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `wuerfel` \\| `schule` \\| `bett` \\| `schild` \\| `tuer` \\| `fuchs` \\| `plop` \\| `rand` \\| `luft` \\| `garage` \\| `pizza` \\| `plan` \\| `pizzeria` | `wuerfel` | was |
| `fuchs` | true/false | `false` | Fuchs dabei |
| `sie` | true/false | `false` | helles Fell (luft) |
| `anzahl` | Zahl (≥ 0, ≤ 6) | `0` | gelandete Würfel |
| `dritter` | `bleibt` \\| `weg` \\| `dreht` | `bleibt` | dritter Buchstabe |
| `schrift` | Text | `HELP` | Aufschrift, \| = neue Zeile |

### `wundertropfen`

Ein einzelner leuchtender Tropfen (Rubin mit goldenem Rand), schwebt, dreht sich und funkelt. Effekt „oeffnen“ 0→1 = er zerspringt in goldene Lichtstückchen. · Größe ≈ 0.5 m · Halten: mit einer Hand · Aliase: `magic_drop`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ff4a6a` | Tropfen |
| `glut` | Zahl (≥ 0, ≤ 3) | `0.55` | Leuchten |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | zersprungen |

### `wurfring`

Goldener Zauber-Ring (0.8 m), der sich im Flug dreht und leuchtet – trifft den Affenkönig von hinten am Kopf. Mit „bewegen“ werfen. · Größe ≈ 0.8 m · Halten: mit einer Hand · Aliase: `magic_ring`, `diamantring`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffd24a` | Farbe |
| `drehen` | Zahl (≥ 0, ≤ 12) | `5` | Umdrehungen je Sekunde |

### `wurm_steve`

Wurm Steve (1.1 m hoch aus einem Sandhügel, Füße y 0, Blick +Z) mit Fliege und Hut. oeffnen = holt Luft und niest (0–0.6 Anlauf, danach Hatschi mit Tröpfchen). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `worm_steve`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `miene` | `froh` \\| `muede` \\| `angst` \\| `wach` | `froh` | Blick |

### `wurstbrot`

Dickes Sandwich (0.95 m breit, 0.5 m hoch, Mitte y 0, Blick +Z) mit Salat, Käse, Tomate und Wurst – wird wie ein Brett hochgehalten. oeffnen = strahlt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `snack_sandwich`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `strahlt` | true/false | `false` | goldener Schein |

### `zahnblume`

Blume(n) mit Gesicht, Blick +Z: „laune“ lieb, bissig (schnappt mit Zähnen) oder schlaf (Augen zu). „anzahl“ auf „breite“ × „tiefe“ verteilt, „topf“ = eine Blume im Blumentopf. Effekt „oeffnen“ 0→1 = sie schießen aus dem Boden. · Größe ≈ 1.2 m · Halten: mit einer Hand · Aliase: `tooth_flower`, `angry_flower`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `laune` | `lieb` \\| `bissig` \\| `schlaf` | `bissig` | Gesicht |
| `hoehe` | Zahl (≥ 0.15, ≤ 6) | `1.1` | Höhe (m) |
| `farbe` | Farbe | `#ff4f7a` | Blüte |
| `bunt` | true/false | `false` | jede Blüte in anderer Farbe |
| `anzahl` | ganze Zahl (≥ 1, ≤ 40) | `1` | Anzahl |
| `breite` | Zahl (≥ 0, ≤ 20) | `0` | Breite (m) |
| `tiefe` | Zahl (≥ 0, ≤ 16) | `0` | Tiefe (m) |
| `topf` | true/false | `false` | im Blumentopf |
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | gewachsen |

### `zauberloeffel`

Großer silberner Löffel (1.3 m), Kelle oben, kleiner türkiser Stein im Griff. Griff im Ursprung, Blick +Z. glut = Leuchten, oeffnen = leuchtet stark auf. · Größe ≈ 1.2 m · Halten: mit einer Hand · Aliase: `magic_spoon`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `glut` | Zahl (≥ 0, ≤ 2) | `0.15` | Leuchten |

### `zauberstab`

Zauberstab mit leuchtendem Stern (passt zu den Effekten „magie“ und „funkeln“). · Größe ≈ 0.45 m · Halten: mit einer Hand · Aliase: `magic_wand`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#fff3a0` | Stern |

### `zeitung`

Aufgeschlagene Zeitung mit Schlagzeile (mit beiden Händen halten). · Größe ≈ 0.45 m · Halten: mit beiden Händen · Aliase: `newspaper`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `titel` | Text (≤ 18 Zeichen) | `TAGESBLATT` | Schlagzeile/Zeitungsname |

### `zerbrech`

Bauwerk aus Klötzen, das beim oeffnen in Einzelteile zerfliegt (Wucht nach +X mit seite 1, nach −X mit seite -1, 0 = nach allen Seiten; vor = Richtung Kamera). bau: wand (5×3.4 m), turm (2.1×7.6 m mit Uhr), baeckerei (4.2×3.8 m, Schild BAKERY), zaun, torte (2.9 m hoch). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `smash_building`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `bau` | `wand` \\| `turm` \\| `baeckerei` \\| `zaun` \\| `torte` | `wand` | Bauwerk |
| `seite` | Zahl (≥ -1, ≤ 1) | `1` | Flugrichtung |
| `vor` | Zahl (≥ -1, ≤ 1) | `0.3` | zur Kamera |
| `wucht` | Zahl (≥ 0.2, ≤ 3) | `1` | Wucht |

### `ziege_kevin`

Ziege Kevin (0.95 m hoch, Füße y 0, Blick +Z): weiß, Hörner, Ziegenbart, rosa Halsband mit Glöckchen, kaut immer. hut = der Hut des Bürgermeisters im Maul. panik = strampelt. oeffnen = Luftsprung. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `goat_kevin`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `kaut` | true/false | `true` | kaut |
| `hut` | true/false | `false` | Hut im Maul |
| `panik` | true/false | `false` | strampelt |
| `geht` | true/false | `false` | läuft |

### `ziellinie`

Zielbogen: zwei rot-weiße Pfosten, Banner mit Text (Standard FINISH) und Schachbrett-Linie am Boden; steht quer (X), Banner schaut nach +Z. · Größe ≈ 3.6 m · Halten: mit einer Hand · Aliase: `finish_line`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `text` | Text (≤ 16 Zeichen) | `FINISH` | Banner |
| `breite` | Zahl (≥ 1.5, ≤ 12) | `4.2` | Abstand der Pfosten (m) |
| `hoehe` | Zahl (≥ 2, ≤ 8) | `3.4` | Höhe (m) |
| `farbe` | Farbe | `#d8322c` | Banner |

### `zikadenkram`

Kram für die Zikaden-Stadt: wecker (Riesenwecker; schrift; offen = klingelt), nachtlicht (kleine Lampe mit Bart und Stock), kalender (schrift), sonne (geht mit offen auf, mit Gesicht), menge (neun Larven mit Schlafmützen schauen aus Löchern; offen = heraus), riss (Riss im Boden; offen), loch (Loch im Boden, offen = Opas Kopf mit Hausschuh kommt hoch), maeher (Rasenmäher = Zikade), schar (viele kleine Männchen singen auf dem Ast). · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `cicada_stuff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `art` | `wecker` \\| `nachtlicht` \\| `kalender` \\| `sonne` \\| `menge` \\| `riss` \\| `loch` \\| `maeher` \\| `schar` | `wecker` | was |
| `schrift` | Text | `17 YEARS` | Aufschrift, \| = neue Zeile |

### `zimtblech`

Backblech (1.2 m breit) mit acht Zimtsternen, zum Betrachter gekippt; kalt = eisblauer Nebel und Eiszapfen am Blech. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `cookie_tray`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `kalt` | true/false | `true` | eiskalt |

### `zornschatten`

Das Ding aus der Dunkelheit: schwarzer Schattenriese aus Klötzen (4 m) mit sechs langen Armen, OHNE Augen, aber mit drei glühenden Mündern übereinander, die auf- und zugehen. „oeffnen“ = es richtet sich vom Boden auf (0 = flacher Schatten, 1 = ganz groß). „laut“ = wie weit die Münder aufgehen, „nur_muender“ = man sieht nur die Münder im Dunkeln. Ursprung = Boden. · Größe ≈ 4 m · Halten: mit einer Hand · Aliase: `wrath_shadow`, `faceless`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `1` | aufgerichtet |
| `laut` | Zahl (≥ 0, ≤ 1) | `0.5` | Münder |
| `nur_muender` | true/false | `false` | Körper unsichtbar |
| `farbe` | Farbe | `#f01c0c` | Glut in den Mündern |
| `grinsen` | true/false | `false` | Münder bleiben als breites Grinsen offen |

### `zug`

Rot-weißer Regionalzug-Wagen (≈ 14 m) mit Zielanzeige – am Bahnsteig auf den Spot „gleis“ stellen und mit „bewegen“ einfahren lassen. · Größe ≈ 14 m · Halten: mit beiden Händen · Aliase: `bahn`, `regionalzug`, `train`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#d23b30` | Streifen |
| `ziel` | Text (≤ 24 Zeichen) | `RE 7  Klötzchenstadt` | Zielanzeige vorn |

### `zungenknoten`

Zwei rosa Zungen, die sich zu einem dicken Knoten verheddert haben (Mitte y 0, Zungen laufen nach −X und +X heraus, je lang Meter), wackelt. · Größe ≈ 0.4 m · Halten: mit einer Hand · Aliase: `tongue_knot`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | Grundstellung |
| `lang` | Zahl (≥ 0.5, ≤ 12) | `3` | Länge je Seite |

## Effekte

Im Drehbuch unter `"effekte"`: `{"typ": "konfetti", "von": "S04", "an": "mia"}`. Allgemeine Felder: `typ`, `von`, `bis` **oder** `dauer`, `an` (Figur, Figur.teil, Requisit, Spot) **oder** `pos` [x, y, z], `id`, `notiz`.

| Effekt | Beschreibung | Standarddauer | braucht Ort | Aliase |
|---|---|---|---|---|
| `anime_aufprall` | Anime-Aufprall: greller Blitz, Strahlen-Zacken nach allen Seiten, ein Druckring und Funken (zwei Farben). | 0.6 s | ja (`an`/`pos`) | `anime_impact` |
| `anime_aura` | Leuchtende Energie-Aura: Lichtstreifen steigen rund um eine Figur auf, dazu ein pulsierender Lichthof. | 1.5 s | ja (`an`/`pos`) | `anime_energie_aura` |
| `anime_blitze` | Knisternde Zickzack-Blitze (Funken) flackern um ein Ziel – Funkenfaust, geladene Spulen, Energie. | 1.2 s | ja (`an`/`pos`) | `anime_funkenblitze`, `anime_sparks` |
| `anime_bodenring` | Leuchtender Ring am Boden, der sich im Kreis aufbaut und immer heller wird (jemand rennt im Kreis und lädt sich auf). | 2 s | ja (`an`/`pos`) | `anime_ladering` |
| `anime_dreisprung` | Signatur-Attacke „Dreisprung-Funke“: ein dicker Lichtbogen springt dreimal über den Boden wie ein flacher Stein übers Wasser – jeder Aufsetzer ein leuchtender Ring, jeder Sprung größer, der dritte endet in einer Funkenkuppel. | 1.4 s | ja (`an`/`pos`) | `anime_dreisprung_funke` |
| `anime_druckwelle` | Ringförmige Druckwelle fegt über den Boden: heller Ring, durchsichtige Wand und eine Staubwalze nach außen. | 1.2 s | ja (`an`/`pos`) | `anime_shockwave`, `schockwelle`, `druckwelle` |
| `anime_kuppel` | Kuppelförmige Energie-Explosion: zwei leuchtende Halbkugeln (zwei Farben) wachsen über den Ort, dazu Staubkuppel und Funken. | 1.6 s | ja (`an`/`pos`) | `anime_dome` |
| `anime_risse` | Leuchtende Sechseck-Risse breiten sich vom Ziel im Boden aus, glühen auf und bleiben liegen (Stampfen, Säulenbeben). | 1.5 s | ja (`an`/`pos`) | `anime_cracks` |
| `anime_tempolinien` | Anime-Fokuslinien: weiße Strahlen vom Bildrand zur Mitte, die schnell flackern (Tempo, Spannung, Aufprall) – um die Kamera. | 1 s | nein (um die Kamera) | `anime_fokuslinien`, `anime_speedlines` |
| `ast_faellt` | Bewegt den schweren Ast eines „baum_mit_ast“: „knacken“ (Ruck, Bruchstelle, Blätter), „fallen“ (reißt ab, fällt bis „ziel_hoehe“ und friert bei „bis“ ein) und „landen“ (kracht ins Gras, Staub und Blätter) – je ein Eintrag, nacheinander. | 0.5 s | nein (um die Kamera) | `ast_bricht`, `ast_abbrechen`, `branch_fall` |
| `atembild` | Atemwolke strömt aus dem Mund einer Figur ("an": "pia.gesicht") und formt sich zu einem weißen Wolkenbild (Herz, Stern, Tanne, Schneemann, Mond, Fisch, Katze, Wolkenberge, Riesenwolke), das zur Kamera schaut, aufsteigt und funkeln oder schneien kann; dazu „woelkchen“ und „dampf“. | 3 s | ja (`an`/`pos`) | `atemwolke`, `hauchbild`, `wolkenbild` |
| `atemstrahl` | Dicker Strom aus Atemwolke: quillt aus dem Mund einer Figur ("an": "jori.gesicht") in einem Bogen bis zu einem Punkt in der Welt ("ziel") und wird dabei immer dicker – für „alles kommt auf einmal heraus“. | 2.5 s | ja (`an`/`pos`) | `atemstrom`, `hauchstrahl` |
| `aufladen` | Energie sammeln: Lichtstreifen fliegen immer schneller von allen Seiten ins Ziel (z. B. "an": "leo.hand_rechts"), eine Lichtkugel wächst und entlädt sich genau bei „bis“ in einem Blitz – direkt danach passt „strahl“ oder „schockwelle“. | 1.5 s | ja (`an`/`pos`) | `energie_sammeln`, `kraft_sammeln`, `charge`, `charge_up` |
| `aura` | Kraft-Aura um eine Figur: helle Flammen-Hülle hinter dem Körper, Funken steigen auf, Lichtschein am Boden – auch bei Tageslicht gut zu sehen. "wachsen": 1.6 = wird bis zum Ende immer größer (Kraft steigt). | 2 s | ja (`an`/`pos`) | `kraft_aura`, `power_aura`, `energie_aura`, `superkraft` |
| `baum_faellt` | Fällt ein Requisit „waldbaum“: neigt sich erst langsam (knackt), kippt dann immer schneller um den Stumpf in seine „fallrichtung“, kracht nach „aufprall“ Sekunden ins Gras, federt einmal nach und bleibt liegen (Staub und Ton beim Aufschlag als eigene Effekte dazulegen). | 1.6 s | nein (um die Kamera) | `baum_faellen`, `umstuerzen`, `tree_fall`, `timber` |
| `bewegen` | Bewegt ein Requisit zwischen „von“ und „bis“ an einen Zielpunkt – fahren (Räder drehen sich), rollen, hüpfen, im Bogen fliegen; danach bleibt es dort. | 2 s | nein (um die Kamera) | `fahren`, `fahrt`, `rollen`, `requisit_bewegen` |
| `bild_entsteht` | Ein Bild entsteht Strich für Strich auf einem „skizzenbuch“ („requisit“ – andere Requisiten bleiben unverändert): erst die Umrisse, dann das Ausmalen – zwischen „von“ und „bis“ vom Fortschritt „von_fortschritt“ zu „bis_fortschritt“; danach bleibt es so (mehrere nacheinander in zeitlicher Reihenfolge eintragen). | 2 s | nein (um die Kamera) | `zeichnung_entsteht`, `strich_fuer_strich` |
| `blaettern` | Blättert eine Seite eines „skizzenbuch“ um („requisit“): das Blatt mit dem bisherigen Bild hebt sich an der Ecke, dreht sich um die Spirale nach links und bleibt dort liegen – darunter erscheint das nächste Bild („zeichnung“, „fortschritt“). Mehrere nacheinander (in zeitlicher Reihenfolge eintragen) = Seite für Seite; andere Requisiten bleiben unverändert. | 0.55 s | nein (um die Kamera) | `umblaettern`, `seite_umblaettern`, `page_flip` |
| `blasen` | Schillernde Seifenblasen steigen auf und wackeln dabei (verträumt, „wie Seifenblasen treiben wir …“). | 3 s | ja (`an`/`pos`) | `seifenblasen`, `bubbles`, `luftblasen` |
| `countdown` | Leuchtend roter, schwebender Zeitzähler „00:60“ über einer Schöpfung („objekt“ oder „an“): zählt jede Sekunde von „start“ bis „ende“ herunter (00:03 → 00:02 → 00:01 → 00:00), hüpft bei jedem Schritt, blinkt am Ende, schaut immer zur Kamera und bleibt auf dem Handy lesbar. | 3 s | nein | `zeitzaehler`, `timer`, `rote_uhr` |
| `eis_zacken` | Zacken schießen aus dem Boden: im Kreis um das Ziel (Schutzwall) oder als Reihe in eine Richtung (Eis-Kraft) – nacheinander von innen nach außen; bleiben bis „bis“ stehen und sinken dann ein. Farbe hellblau = Eis, violett = Kristall, grau = Stein. | 3 s | ja (`an`/`pos`) | `zacken`, `kristalle`, `eiskristalle`, `ice_spikes` |
| `feuerwerk` | Feuerwerk: Raketen steigen auf und platzen in bunten Funkenkugeln (Fest, Held der Stadt) – am schönsten bei Licht „nacht“ oder „daemmerung“. | 3 s | ja (`an`/`pos`) | `fireworks`, `raketen` |
| `fluch_bricht` | Warmer, goldener Lichtausbruch, der einen Zauber löst (Umarmung): Licht glimmt auf, Goldwirbel steigt, dann warmer Blitz mit drehenden Strahlen, Lichtkugel, Herzen und Funken – das Bild wird eine Weile wärmer. | 3 s | ja (`an`/`pos`) | `zauber_loest_sich`, `liebeslicht`, `umarmungslicht` |
| `frost` | Eis breitet sich kreisförmig über den Boden oder eine Wasserfläche aus (Teich friert zu) – mit Glitzern am Rand; das Eis bleibt liegen. | 1.6 s | ja (`an`/`pos`) | `vereisen`, `eis_ausbreiten`, `frost_spread` |
| `funkeln` | Glitzernde Sternchen um ein Ziel (Magie, etwas ist besonders). | 1.6 s | ja (`an`/`pos`) | `sparkles`, `glitzer` |
| `gedankenbild` | Denkblase aus weißen Würfelwolken über einer Figur mit einem einfachen Bild darin – zeigt ohne Worte, was jemand sich wünscht oder woran er denkt; ploppt auf und verschwindet bei „bis“. | 2 s | nein | `denkblase`, `wunschblase`, `thought_bubble` |
| `goldfaden` | Leuchtender Faden vom Ort („an“, z. B. "mama.kopf") zu „zu“ (Welt-Punkt am Himmel): zieht Menschen an ihrer Zahl nach oben. Dünn, pulsiert, Lichtperlen laufen hinauf. | 2 s | ja (`an`/`pos`) | `gold_thread` |
| `goldstaub` | Schwebende, funkelnde Goldteilchen (Zauberstaub, Staub im Lichtstrahl): treiben langsam, drehen sich um die Mitte und blinken – mit "an"/"pos" um das Ziel, ohne Ziel überall um die Kamera. | 3 s | nein | `zauberstaub`, `goldglitzer`, `staub_im_licht`, `gold_dust` |
| `herzen` | Herzchen steigen auf (verliebt, Freude, Danke). | 2 s | ja (`an`/`pos`) | `hearts` |
| `kaelte` | Eisiger Kältenebel quillt heraus, dazu Glitzer-Flocken (offener Kühlschrank, Tiefkühltruhe, eiskalte Figur). | 2 s | ja (`an`/`pos`) | `kaeltenebel`, `frostnebel`, `eisnebel`, `cold` |
| `konfetti` | Bunter Konfetti-Regen (Party, Gewinn, Geburtstag). | 3 s | ja (`an`/`pos`) | `confetti` |
| `laserblick` | Zwei Laserstrahlen aus den Augen einer Figur („an“: "figur.augen") zu „zu“ (Figur, Requisit, Spot oder [x, y, z]) – für Zauberblicke; „abstand“ = halber Augenabstand in m. | 1.6 s | ja (`an`/`pos`) | `eye_lasers`, `augenstrahl` |
| `lebens_koerner` | Körner (Reis, Krümel, Salz …) regnen von oben herab, prallen ab und wachsen zu einem Haufen um den Ort (bleiben liegen, bis die Szene endet). | 1.6 s | ja (`an`/`pos`) | `rice_pour` |
| `lebens_spritzer` | Wasser spritzt auseinander: Krone aus Tropfen nach oben und außen (Klatscher), fällt in Bögen zurück; „krone“ zeichnet dazu einen hohen Wasserkranz. | 1 s | ja (`an`/`pos`) | `water_burst` |
| `lebens_wellen` | WLAN-Bögen laufen vom Ort weg (in der Bildebene, Normale +Z). „richtung“ in Grad: 90 = nach oben, 0 = nach rechts, −90 = nach unten; „bogen“ = Öffnung (360 = volle Ringe). | 2 s | ja (`an`/`pos`) | `wifi_waves` |
| `leine` | Leine von einer Hand („an“, z. B. "oma.hand_rechts") zu einem Tier oder Möbel-Haustier („zu“) – hängt locker durch und folgt beiden. | 4 s | ja (`an`/`pos`) | `hundeleine`, `leash` |
| `leuchten` | Ziel strahlt in einer Farbe (pulsierendes Licht + Lichthof) – Magie, Erkenntnis, „rot leuchten“. | 2 s | ja (`an`/`pos`) | `glow`, `gluehen` |
| `leuchtrand` | Neonrand um die Silhouette eines Requisits (Riesentier, Gegner), leuchtet und pulsiert leicht; bleibt bis Szenenende. | 0.3 s | nein (um die Kamera) | `neonrand`, `glow_outline` |
| `lichtblitz` | Greller Lichtblitz am Ziel mit Strahlen (Erleuchtung, Explosion, Foto, Wunder) – klingt schnell ab. | 0.6 s | ja (`an`/`pos`) | `blitzlicht`, `flash`, `aufblitzen` |
| `lichtstrahl` | Weicher Lichtstrahl vom Himmel auf einen Punkt am Boden („an“ oder „pos“): heller Kern, weicher Rand, Lichtfleck am Boden, Staub im Licht, sanftes Pulsieren – wächst von oben herab („aufbau“) und blendet nach „bis“ weich aus (roter Brief der Götter: "farbe": "#e0403a"; Wunder: gold). | 3 s | ja (`an`/`pos`) | `himmelsstrahl`, `lichtsaeule`, `light_beam`, `beam` |
| `magie` | Glitzernder Zauberwirbel, der sich spiralförmig um das Ziel nach oben dreht (Verwandlung, Zauberspruch). | 2 s | ja (`an`/`pos`) | `zauber`, `magic`, `magie_wirbel` |
| `manga` | Treffer-Bild wie im Anime: das ganze Bild wird kurz zum Schwarz-Weiß-Comic mit Tuschelinien und Rasterpunkten. „wechsel“ > 0 = springt so oft pro Sekunde zwischen normal und umgekehrt (weiß auf schwarz). Kurz halten (0,1–0,6 s), höchstens 3–4 Mal im Film. | 0.35 s | nein (um die Kamera) | `impact_frame`, `comicbild`, `schwarzweiss` |
| `marke_leuchten` | Halsband und runde Hundemarke einer Figur („objekt“, z. B. welpe oder kritzelhund) glühen auf – golden mit Lichthof und Glitzerstern an der Marke, sanft pulsierend (Rückblick: „Das war Buddys Halsband!“); bei Figuren ohne Halsband nur der Lichthof am Hals. | 1.6 s | nein | `halsband_leuchten`, `hundemarke_leuchtet`, `collar_glow` |
| `meme` | Lustige Einblendung wie in Spielen/im Internet, fest im Bild und immer lesbar: „stil“ label (fette Schrift, optional Pfeil), erfolg (ACHIEVEMENT UNLOCKED), fenster (altes Computer-Fenster), zaehler (AURA +1000), balken (LOADING…), tasten (Ctrl+C), chat (… left the server), quest (SIDE QUEST), system (dunkle Neon-Tafel „ABILITY UNLOCKED“, „\|“ = zweite Zeile, balkenfarbe = Rahmen) – ploppt auf und verschwindet mit „bis“. | 1.6 s | nein (um die Kamera) | `einblendung`, `hud`, `pop_up` |
| `muenzen` | Goldmünzen regnen glitzernd herab (Gewinn, Schatz, „Bezahlt hat natürlich Papa“). | 2.5 s | ja (`an`/`pos`) | `geldregen`, `coins`, `geld` |
| `muenzsturm` | Hunderte Goldmünzen: „geschosse“ rasen vom Ort zu „zu“ (Angriff), „wirbel“ kreisen als Sturm um den Ort, „fontaene“ schießt nach oben und regnet herab (alle kommen frei). Mit „luecke“ > 0 biegen die Geschosse um das Ziel herum (unsichtbarer Schutz). | 1.6 s | ja (`an`/`pos`) | `coin_storm`, `muenzhagel` |
| `noten` | Bunte Musiknoten steigen tanzend auf (Eiswagen-Melodie, Singen, Radio, Spieluhr). | 2.5 s | ja (`an`/`pos`) | `musik`, `musiknoten`, `melodie` |
| `oeffnen` | Öffnet Tür, Deckel oder Klappe eines Requisits (Kühlschrank, Toaster, Schrank, Truhe, Waschmaschine, Karton, Aufzugtür …) zwischen „von“ und „bis“; danach bleibt es offen – mit "zu": true schließt es. | 0.6 s | nein (um die Kamera) | `aufgehen`, `aufmachen`, `open` |
| `pfeifwelle` | Schallringe, die von „an“ (z. B. "ich.gesicht") zu „zu“ rasen und dabei von „radius_start“ auf „radius“ wachsen – für Pfiffe, Rufe und Schall-Kräfte. Ohne „zu“ breiten sie sich als stehende Ringe um den Ursprung aus („flach“ = über den Boden). | 0.9 s | ja (`an`/`pos`) | `whistle_wave`, `schallwelle`, `schallringe` |
| `platsch` | Wasser spritzt auf und Ringwellen laufen über die Oberfläche (jemand springt oder fällt ins Wasser). | 1.2 s | ja (`an`/`pos`) | `splash`, `spritzer`, `wasserspritzer` |
| `plus_eins` | „+1“ (oder ein kurzer Text) ploppt über einer Figur auf, steigt hoch und verschwindet – mehrere hintereinander mit „anzahl“, zählend mit „hochzaehlen“. Schaut immer zur Kamera. Am besten "an": "leo.oben". | 0.95 s | nein | `plus`, `punkte`, `plus_zahl` |
| `puff` | Rauchwölkchen „Plopp“ (Auftauchen, Verschwinden, Aufprall). | 0.9 s | ja (`an`/`pos`) | `rauchwolke`, `smoke_puff`, `plopp` |
| `rauch` | Aufsteigende Rauch- oder Dampfsäule (Schornstein, verbrannter Toast, heißer Kaffee, Maschine). | 3 s | ja (`an`/`pos`) | `qualm`, `smoke`, `dampf` |
| `regen` | Regen um die Kamera herum (traurig, Sturm). Am besten mit Licht „sturm“. | 4 s | nein (um die Kamera) | `rain` |
| `regen_steht` | Regen, der in der Welt hängen bleibt: Tropfen fallen, bremsen bei „stopp“ (Filmsekunde) und schweben glitzernd still in der Luft – fest in der Welt, auch bei Kamerafahrten; ab „weiter“ fallen sie wieder. Mit "an": Figur teilen sich die Tropfen um sie. | 6 s | nein | `regen_stopp`, `stehender_regen`, `regen_eingefroren`, `frozen_rain` |
| `regenbogen` | Ein Regenbogen wächst als Bogen über dem Ziel auf und leuchtet sanft (Happy End, Wunder). | 2.5 s | ja (`an`/`pos`) | `rainbow` |
| `riesentropfen` | Verändert den schwebenden „riesentropfen“ („requisit“): wackeln, kochen mit Dampf, Hitze links, Frost und Eiszacken rechts, auseinanderziehen, einschnüren, Tränenform, schrumpfen – mehrere Zustände auf einmal, mit "bleibt": true für den Rest der Szene. | 1.5 s | nein (um die Kamera) | `tropfen_zustand`, `grosser_tropfen_effekt` |
| `schnee` | Leise fallender Schnee um die Kamera (Winter, Weihnachten, Stille). | 4 s | nein (um die Kamera) | `snow` |
| `schweben` | Requisiten (Stifte, Hefte, Pausenbrot …) heben ab, schweben sanft auf und ab, drehen sich langsam und treiben auf Wunsch davon; sie bleiben bis Szenenende in der Luft (Figuren schweben mit der Aktion „schweben“). | 1.5 s | nein (um die Kamera) | `schwerelos`, `abheben`, `float` |
| `spritzer_steht` | Wasserspritzer, der mitten in der Luft stehen bleibt: Krone über einer Pfütze („spritzer“) oder Tropfenkranz rund um eine Figur, die sich schüttelt („kranz“) – bei „stopp“ eingefroren, ab „weiter“ fällt er herunter. | 3 s | ja (`an`/`pos`) | `spritzer_stopp`, `tropfenkranz`, `platsch_steht` |
| `staubwolke` | Bodennahe Staubwolke, die zur Seite aufquillt (Bremsen, Landung, Aufprall, Davonrennen). | 1 s | ja (`an`/`pos`) | `staub`, `dust`, `bremswolke` |
| `sterne` | Sterne platzen heraus (Treffer, Erfolg, Aha-Moment). | 1.2 s | ja (`an`/`pos`) | `stars` |
| `strahl` | Energie-Strahl von „an“ (z. B. "leo.hand_rechts") zu „zu“ (Figur, "figur.teil", Requisit, Spot oder [x, y, z]) – schießt los, wabert, leuchtet beim Auftreffen und folgt beiden Enden. Niemand wird verletzt: für Schilde, Steine, Wolken, Türen. | 1.2 s | ja (`an`/`pos`) | `energie_strahl`, `energiestrahl`, `power_beam`, `laser` |
| `tempo_linien` | Weiße Tempo-Linien hinter einer rennenden Figur (Comic-Geschwindigkeit). | 1.5 s | ja (`an`/`pos`) | `speed_lines`, `speedlines` |
| `traenenbogen` | zwei hohe Bögen Freudentränen aus den Augen in ein Ziel über dem Kopf, z. B. in eine Wasserschale (an: "figur.gesicht") | 2 s | ja (`an`/`pos`) | `happy_tears` |
| `tropfen_antippen` | Ein Requisit „wassertropfen“ wird angetippt: es wackelt mit Quetschen und Strecken nach, schaukelt ein wenig und glitzert. | 1.2 s | nein (um die Kamera) | `tropfen_anstupsen`, `tropfen_wackeln` |
| `tropfen_platzt` | Der „riesentropfen“ („requisit“) platzt bei „von“ in viele glitzernde Tropfen, die nach allen Seiten fliegen, langsamer werden und im All schweben – mit Lichtblitz und Ring; in Zeitlupe der große Moment. | 3 s | nein (um die Kamera) | `riesentropfen_platzt`, `wasser_explosion`, `drop_burst` |
| `uhrwerk` | Steuert eine Taschenuhr (Requisit „taschenuhr“): Zeiger bleiben stehen, laufen rückwärts oder vorwärts, das Herz auf dem Deckel leuchtet, die Krone wird gedrückt („Klick“ mit Goldfunken) – danach tickt sie ohne Sprung weiter. | 1.5 s | nein (um die Kamera) | `uhr_steuern`, `taschenuhr_zauber` |
| `weltallgesicht` | Steuert das „weltallgesicht“ („requisit“): "was": "blinzeln" (die Monde gehen zu und als Augen wieder auf, „zu“ = Zustand danach), "zustand" (weicher Wechsel zu „zu“: traurig, froh, staunen …), "zwinkern" oder "blick" (schaut zu [x, y]). | 0.9 s | nein (um die Kamera) | `himmelsaugen`, `mond_augen` |
| `wind` | Windstoß rund um die Kamera: weiße Windlinien und wirbelnde Blätter fliegen quer durchs Bild. | 2.5 s | nein (um die Kamera) | `windstoss`, `sturmboee`, `gust` |
| `wuerfel_gluehwuermchen` | Bunte Würfelchen schweben wie Glühwürmchen langsam in den (Abend-)Himmel: leuchtende kleine Würfel in Regenbogenfarben steigen in sanften Schlangenlinien um „an“/„pos“ auf, drehen sich, blinken weich und verglimmen oben – das warme Schlussbild nach einem Würfel-Zerfall (am schönsten mit Licht „daemmerung“ oder „nacht“). | 4 s | nein | `gluehwuermchen`, `wuerfel_steigen`, `fireflies` |
| `wuerfel_zerfall` | Die Zeit ist um: das Ding („objekt“: Requisit oder Figur) zerplatzt in viele kleine bunte Würfel (in seinen eigenen Farben und bunt), die auseinanderfliegen, trudeln und verschwinden – das Ding ist ab dann bis zum Szenenende weg. | 1.2 s | nein | `zerfallen`, `in_wuerfel_zerfallen`, `pixel_zerfall` |
| `zahlen` | Kraft-Zähler über einer Figur: zählt von „start“ bis „ende“ (z. B. „POWER 7“ → „POWER 99“ oder das Alter 9 → 19), wechselt dabei die Farbe, hüpft bei jedem Schritt und leuchtet am Ziel groß auf. Schaut immer zur Kamera. Am besten "an": "leo.oben". | 2 s | nein | `kraftzaehler`, `zaehler`, `level` |
| `zeichnung_lebt` | Eine Zeichnung wird lebendig: goldene Funken explodieren aus dem Papier („an“, z. B. das Skizzenbuch), ein Blitz, ein Funkenstrom fliegt los – und das Ding („objekt“: Requisit oder Figur) ploppt nach „verzoegerung“ Sekunden mit Überschwingen in die Welt; mit „fallen“ erscheint es höher und fällt an seinen Platz (z. B. in die Arme). | 1.2 s | nein | `wird_lebendig`, `zeichnung_wird_echt` |
| `zeitstopp` | Die Zeit bleibt stehen: Gold-Blitz und Strahlen an der Uhr, ein goldener Ring rast als Welle über die Welt, Goldfunken bleiben schwebend hängen, die Farben werden kühler und blasser – bei „bis“ läuft die Zeit mit einem warmen Puls weiter. | 3 s | ja (`an`/`pos`) | `zeit_anhalten`, `zeitstillstand`, `time_stop` |

**`anime_aufprall`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ff2d95` |  |
| `farbe2` | Farbe | `#ffffff` |  |
| `staerke` | Zahl (≥ 0.1, ≤ 6) | `1` | Größe/Stärke (1 = normal) |
| `strahlen` | ganze Zahl (≥ 4, ≤ 40) | `16` | Anzahl Strahlen-Zacken |

**`anime_aura`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ff2d95` |  |
| `farbe2` | Farbe | `#ffffff` | zweite Farbe der Streifen |
| `staerke` | Zahl (≥ 0.1, ≤ 6) | `1` | Größe/Stärke (1 = normal) |
| `anzahl` | ganze Zahl (≥ 4, ≤ 200) | `30` | Anzahl Lichtstreifen |

**`anime_blitze`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ff2d95` |  |
| `kern` | Farbe | `#ffffff` | Farbe im Kern |
| `anzahl` | ganze Zahl (≥ 1, ≤ 30) | `6` | Anzahl Blitze gleichzeitig |
| `radius` | Zahl (≥ 0.05, ≤ 6) | `0.45` | Radius der Blitzwolke (m) |
| `staerke` | Zahl (≥ 0.1, ≤ 6) | `1` | Größe/Stärke (1 = normal) |
| `takt` | Zahl (≥ 0.03, ≤ 0.5) | `0.07` | Sekunden pro Flackern |

**`anime_bodenring`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ff2d95` |  |
| `radius` | Zahl (≥ 0.3, ≤ 30) | `4` | Radius (m) |
| `breite` | Zahl (≥ 0.05, ≤ 3) | `0.32` | Breite des Rings (m) |
| `start` | Grad | `0` | Startwinkel (Grad, 0 = +Z-Seite) |
| `drehsinn` | `links` \\| `rechts` | `links` |  |
| `boden` | true/false | `true` | am Boden (y = 0) statt in Körpermitte |

**`anime_dreisprung`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nach` | [x, y, z] |  | Zielpunkt [x, y, z] in Metern (Standard: 8 m nach vorn) |
| `farbe` | Farbe | `#ff2d95` |  |
| `kern` | Farbe | `#ffffff` |  |
| `hoehe` | Zahl (≥ 0.2, ≤ 10) | `1.3` | Höhe des ersten Sprungs (m) |
| `staerke` | Zahl (≥ 0.1, ≤ 6) | `1` | Größe/Stärke (1 = normal) |
| `von_hand` | true/false | `false` | Bogen beginnt an der Effekt-Position (z. B. an der Faust oben auf einer Säule) statt am Boden darunter |

**`anime_druckwelle`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffffff` |  |
| `staub` | Farbe | `#d8ccb4` | Farbe der Staubwalze |
| `radius` | Zahl (≥ 0.5, ≤ 60) | `8` | Radius am Ende (m) |
| `hoehe` | Zahl (≥ 0, ≤ 10) | `1.1` | Höhe der Druckwand (m) |
| `staerke` | Zahl (≥ 0.1, ≤ 6) | `1` | Größe/Stärke (1 = normal) |
| `boden` | true/false | `true` | am Boden (y = 0) statt in Körpermitte |

**`anime_kuppel`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ff2d95` |  |
| `farbe2` | Farbe | `#c8f56a` |  |
| `staub` | Farbe | `#d8ccb4` |  |
| `radius` | Zahl (≥ 0.5, ≤ 80) | `9` | Radius am Ende (m) |
| `staerke` | Zahl (≥ 0.1, ≤ 6) | `1` | Größe/Stärke (1 = normal) |
| `boden` | true/false | `true` | am Boden (y = 0) statt in Körpermitte |

**`anime_risse`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#c8f56a` |  |
| `radius` | Zahl (≥ 0.3, ≤ 30) | `3.5` | Radius der Risse (m) |
| `staerke` | Zahl (≥ 0.1, ≤ 6) | `1` | Größe/Stärke (1 = normal) |
| `boden` | true/false | `true` | am Boden (y = 0) statt in Körpermitte |

**`anime_tempolinien`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffffff` |  |
| `anzahl` | ganze Zahl (≥ 8, ≤ 200) | `64` | Anzahl Linien |
| `innen` | Zahl (≥ 0.05, ≤ 1.5) | `0.5` | freie Mitte (Anteil der halben Bildhöhe) |
| `deckkraft` | Zahl (≥ 0.05, ≤ 1) | `0.6` |  |
| `takt` | Zahl (≥ 0.02, ≤ 0.5) | `0.05` | Sekunden pro Flackern |

**`ast_faellt`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Text |  | ID eines Requisits „baum_mit_ast“ dieser Szene |
| `art` | `knacken` \\| `fallen` \\| `landen` | `knacken` | Abschnitt der Bewegung |
| `winkel` | Zahl (≥ 2, ≤ 45) | `16` | knacken: so viele Grad sackt der Ast am Ansatz ab |
| `ziel_hoehe` | Zahl (≥ 0.3, ≤ 6) | `1.45` | fallen: Höhe der Ast-Unterseite über dem Boden bei „bis“ (m) – über einem Kleinkind ≈ 1.3, über einem Kind ≈ 1.6 |
| `ueber` | Zahl (≥ 0.3, ≤ 6) | `1.9` | fallen: an dieser Stelle des Asts (m vom Stamm) gilt „ziel_hoehe“ – dort steht die Figur darunter (2.2 m vom Stamm) |
| `weiter` | Zahl (≥ 0, ≤ 600) | `0` | fallen: Filmsekunde, ab der die eingefrorenen Blätter weiterfallen (0 = bleiben hängen) |
| `aufprall` | Zahl (≥ 0.05, ≤ 3) | `0.18` | landen: Sekunden nach „von“ bis zum Aufschlag im Gras |
| `blaetter` | ganze Zahl (≥ 0, ≤ 200) | `30` | Anzahl Blätter, die sich lösen |
| `staub` | true/false | `true` | Staubwolke (knacken: Holzstaub am Spalt, landen: Staub im Gras) |

**`atembild`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `form` | `herz` \\| `stern` \\| `tanne` \\| `schneemann` \\| `mond` \\| `fisch` \\| `katze` \\| `berge` \\| `riesenwolke` \\| `woelkchen` \\| `dampf` \\| `schaldampf` | `herz` | Bild aus Wolke |
| `groesse` | Zahl (≥ 0.05, ≤ 80) | `0.8` | Breite des Bilds in m |
| `mund` | [x, y, z] | `[0,-0.08,0.25]` | Mund relativ zu „an“ [seitlich (+ = links der Figur), hoch, vorn] in m |
| `versatz` | [x, y, z] | `[0.35,0.55,0.6]` | Bildmitte relativ zum Mund [seitlich, hoch, vorn] in m (in Blickrichtung der Figur) |
| `aufbau` | Zahl (≥ 0.05, ≤ 30) | `0.8` | Sekunden, bis das Bild fertig gehaucht ist |
| `steigen` | Zahl (≥ -3, ≤ 20) | `0.15` | Aufsteigen nach dem Aufbau (m/s) |
| `treiben` | [x, y, z] | `[0,0,0]` | Wegtreiben nach dem Aufbau [x, y, z] in m/s (Welt) |
| `wachsen` | Zahl (≥ 0, ≤ 5) | `0` | Bild wächst nach dem Aufbau weiter (Anteil pro Sekunde, 0.1 = +10 %/s) |
| `vorlauf` | Zahl (≥ 0, ≤ 60) | `0` | so tun, als hätte der Effekt schon so viele Sekunden früher begonnen (Bild schon fertig) |
| `ausblenden` | Zahl (≥ 0, ≤ 10) | `0.5` | Sekunden zum Auflösen am Ende (0 = bleibt bis „bis“) |
| `farbe` | Farbe | `#f5f8ff` | Farbe der Wolke |
| `leuchten` | Zahl (≥ 0, ≤ 4) | `0.45` | Eigenleuchten (über 1 glüht im Bloom) |
| `strom` | Zahl (≥ 0.005, ≤ 5) | `0.05` | Größe eines Wölkchens direkt am Mund (m); es wächst auf dem Weg ins Bild |
| `kamera_abstand` | Zahl (≥ 0, ≤ 20) | `0.9` | Wölkchen und Flocken näher an der Kamera als so viele Meter werden ausgeblendet (keine Riesenflecken vor der Linse) |
| `deckkraft` | Zahl (≥ 0.1, ≤ 1) | `0.94` | 1 = ganz dicht |
| `glitzer` | ganze Zahl (≥ 0, ≤ 80) | `0` | Anzahl funkelnder Glanzpunkte im Bild (funkelnde Sterne) |
| `glitzerfarbe` | Farbe | `#fff1a8` |  |
| `schnee` | ganze Zahl (≥ 0, ≤ 1500) | `0` | Anzahl Schneeflocken, die aus dem Bild fallen (0 = kein Schnee) |
| `schnee_ab` | Zahl (≥ 0, ≤ 60) | `0` | Sekunden nach Effektbeginn, ab denen es schneit |
| `schnee_tempo` | Zahl (≥ 0.1, ≤ 30) | `2.5` | Fallgeschwindigkeit der Flocken (m/s) |
| `flocke` | Zahl (≥ 0.01, ≤ 3) | `0.12` | Flockengröße (m) |
| `schnee_flaeche` | [x, y, z] | `[0,0,0]` | Schneefläche [Breite x, Höhe der Startschicht, Tiefe z] in m (0 = automatisch nach Bildgröße) |
| `schnee_versatz` | [x, y, z] | `[0,0,0]` | Mitte der Schneefläche relativ zur Bildmitte [x, y, z] in m (Welt) |
| `variante` | ganze Zahl (≥ 0, ≤ 9999) | `0` | andere Puff-Anordnung derselben Form (gleiche Zahl = gleiches Bild, auch in anderen Szenen) |
| `spiegeln` | true/false | `false` | Bild links/rechts spiegeln (z. B. Fisch schaut nach rechts) |

**`atemstrahl`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | [x, y, z] |  | Endpunkt des Stroms in Weltkoordinaten [x, y, z] (z. B. Mitte der Riesenwolke) |
| `mund` | [x, y, z] | `[0,-0.1,0.12]` | Mund relativ zu „an“ [seitlich, hoch, vorn] in m |
| `start_richtung` | [x, y, z] | `[0,0.75,1]` | Richtung, in die der Strom aus dem Mund schießt [seitlich, hoch, vorn] (Blickrichtung der Figur) |
| `bogen` | Zahl (≥ 0, ≤ 1) | `0.35` | wie weit der Strom zuerst in Startrichtung fliegt (Anteil der Strecke) |
| `dicke_start` | Zahl (≥ 0.02, ≤ 5) | `0.14` | Dicke am Mund (m) |
| `dicke_ende` | Zahl (≥ 0.1, ≤ 30) | `3.5` | Dicke am Ziel (m) |
| `anzahl` | ganze Zahl (≥ 10, ≤ 900) | `320` | Anzahl Wölkchen im Strom |
| `fluss` | Zahl (≥ 0.05, ≤ 5) | `0.55` | wie oft ein Wölkchen pro Sekunde die ganze Strecke schafft |
| `spitze` | Zahl (≥ 0.05, ≤ 10) | `0.45` | Sekunden, bis die Spitze des Stroms das Ziel erreicht |
| `abreissen` | Zahl (≥ 0, ≤ 20) | `0.9` | Sekunden vor „bis“, ab denen sich der Strom vom Mund löst und hinterherfließt (0 = nie) |
| `farbe` | Farbe | `#f5f8ff` | Farbe der Wolke |
| `leuchten` | Zahl (≥ 0, ≤ 4) | `0.5` | Eigenleuchten |
| `kamera_abstand` | Zahl (≥ 0, ≤ 20) | `1` | Wölkchen näher an der Kamera als so viele Meter werden ausgeblendet |
| `variante` | ganze Zahl (≥ 0, ≤ 9999) | `0` | andere Anordnung der Wölkchen |

**`aufladen`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#55c8ff` | Farbe der Energie |
| `farbe_innen` | Farbe | `#ffffff` | heller Kern |
| `radius` | Zahl (≥ 0.3, ≤ 30) | `1.7` | von so weit kommen die Streifen (m) |
| `kugel` | Zahl (≥ 0, ≤ 10) | `0.32` | Radius der Lichtkugel am Ende (m); 0 = keine Kugel |
| `anzahl` | ganze Zahl (≥ 5, ≤ 300) | `60` | Anzahl Lichtstreifen |
| `entladen` | true/false | `true` | bei „bis“ ein Blitz mit Ring (false = die Kugel schrumpft still) |

**`aura`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffb52e` | Farbe der Flammen (Gold; Wasser "#3aa8ff", Wut "#ff4a3a", Natur "#5fd34a", Magie "#b06bff") |
| `farbe_innen` | Farbe | `#fff6cf` | heller Kern |
| `staerke` | Zahl (≥ 0.2, ≤ 6) | `1` | Größe (1 = passt genau um die Figur) |
| `wachsen` | Zahl (≥ 0.2, ≤ 4) | `1` | Größe am Ende im Vergleich zum Anfang |
| `funken` | ganze Zahl (≥ 0, ≤ 200) | `26` | aufsteigende Funken |
| `licht` | Zahl (≥ 0, ≤ 4) | `1` | farbiges Licht auf Boden und Figur (0 = keins) |

**`baum_faellt`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Text |  | ID eines Requisits „waldbaum“ dieser Szene |
| `aufprall` | Zahl (≥ 0.2, ≤ 6) | `1.2` | Sekunden nach „von“ bis zum Aufschlag im Gras (der Rest der Dauer ist Nachfedern) |
| `federn` | Zahl (≥ 0, ≤ 20) | `6` | so viele Grad hüpft die Krone nach dem Aufschlag wieder hoch |
| `knacken` | Zahl (≥ 0, ≤ 0.6) | `0.3` | Anteil der Fallzeit, in dem er sich erst nur ein wenig neigt (zögerndes Knacken) |

**`bewegen`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Text |  | ID eines Requisits dieser Szene |
| `nach` **(Pflicht)** | [x, y, z] |  | Zielpunkt [x, y, z] (Unterkante des Requisits) |
| `bogen` | Zahl (≥ 0, ≤ 200) | `0` | Flughöhe des Bogens in m (0 = bleibt am Boden) |
| `huepfer` | ganze Zahl (≥ 0, ≤ 60) | `0` | Anzahl Hüpfer unterwegs (Toaster, Kühlschrank auf der Flucht) |
| `huepfhoehe` | Zahl (≥ 0, ≤ 10) | `0.35` | Höhe der Hüpfer in m |
| `ausrichten` | true/false | `true` | Vorderseite zeigt in Bewegungsrichtung |
| `drehen` | Zahl (≥ -50, ≤ 50) | `0` | Überschläge (Umdrehungen um die Querachse) unterwegs |
| `kreiseln` | Zahl (≥ -50, ≤ 50) | `0` | Umdrehungen um die Hochachse unterwegs |
| `wackeln` | Zahl (≥ 0, ≤ 1) | `0` | Schaukeln zur Seite (Radiant, z. B. 0.15) |
| `verlauf` | `sanft` \\| `linear` \\| `rein` \\| `raus` \\| `reinraus` \\| `ueber` \\| `feder` \\| `huepf` | `sanft` | Verlauf der Bewegung |

**`bild_entsteht`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Text |  | ID eines Requisits „skizzenbuch“ dieser Szene |
| `zeichnung` | `leer` \\| `pizza` \\| `sportwagen` \\| `einhorn` \\| `huhn` \\| `buddy` \\| `buddy_krakelig` \\| `buddy_krakelig2` \\| `buddy_mittel` \\| `buddy_besser` |  | Bild (ohne Angabe: das Bild des Skizzenbuchs) |
| `von_fortschritt` | Zahl (≥ 0, ≤ 1) | `0` | Fortschritt bei „von“ |
| `bis_fortschritt` | Zahl (≥ 0, ≤ 1) | `1` | Fortschritt bei „bis“ (0.95 = fast fertig) |
| `verlauf` | `linear` \\| `sanft` \\| `raus` \\| `rein` | `linear` | Tempo beim Zeichnen |

**`blaettern`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Text |  | ID eines Requisits „skizzenbuch“ dieser Szene |
| `zeichnung` | `leer` \\| `pizza` \\| `sportwagen` \\| `einhorn` \\| `huhn` \\| `buddy` \\| `buddy_krakelig` \\| `buddy_krakelig2` \\| `buddy_mittel` \\| `buddy_besser` | `leer` | Bild auf der nächsten Seite |
| `fortschritt` | Zahl (≥ 0, ≤ 1) | `1` | wie weit das nächste Bild gezeichnet ist (1 = fertig) |

**`blasen`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 1, ≤ 200) | `40` | Anzahl Teilchen |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |

**`countdown`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `objekt` | Ziel |  | Requisit-ID oder Figur, über der der Zähler schwebt (folgt ihr); ohne: über „an“/„pos“ |
| `start` | ganze Zahl (≥ 0, ≤ 5999) | `60` | Zahl bei „von“ (60 zeigt „00:60“) |
| `ende` | ganze Zahl (≥ 0, ≤ 5999) | `0` | kleinste Zahl – dort bleibt er stehen und blinkt |
| `takt` | Zahl (≥ 0.05, ≤ 10) | `1` | Sekunden pro Schritt (1 = echte Sekunden) |
| `format` | `sekunden` \\| `minuten` | `sekunden` | sekunden = „00:60“, minuten = „01:00“ |
| `hoehe` | Zahl (≥ -2, ≤ 10) | `0.18` | Abstand über dem Ding (m) |
| `breite` | Zahl (≥ 0, ≤ 10) | `0` | Breite in m (0 = automatisch nach Größe des Dings) |
| `min_bild` | Zahl (≥ 0, ≤ 0.9) | `0.32` | mindestens dieser Anteil der Bildbreite (Lesbarkeit auf dem Handy) |
| `seitlich` | Zahl (≥ -10, ≤ 10) | `0` | im Bild nach rechts (+) bzw. links (−) verschieben (m), z. B. neben den Kopf |
| `max_bild` | Zahl (≥ 0.1, ≤ 1) | `0.55` | höchstens dieser Anteil der Bildbreite (riesige Dinge, nahe Kamera) |
| `im_bild` | true/false | `true` | bleibt ganz im Bild, solange das Ding zu sehen ist (rutscht unter den oberen Rand, wenn das Ding oben angeschnitten ist) |
| `farbe` | Farbe | `#ff2b2b` | Ziffern und Rand |
| `hintergrund` | Farbe | `#1c0d14` | Pille hinter den Ziffern |
| `deckkraft` | Zahl (≥ 0, ≤ 1) | `0.82` | Deckkraft der Pille |
| `warnen_ab` | ganze Zahl (≥ 0, ≤ 5999) | `3` | ab dieser Zahl hüpft und glüht er stärker |
| `blinken` | true/false | `true` | am Ende („ende“ erreicht) blinken |
| `einblenden` | true/false | `true` | ploppt bei „von“ auf (false = ist sofort ganz da, z. B. im ersten Bild eines Folgeteils) |

**`eis_zacken`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#9fe3ff` | Farbe der Zacken |
| `form` | `kreis` \\| `reihe` | `kreis` | kreis = rundherum, reihe = in eine Richtung |
| `richtung` | Zahl (≥ -360, ≤ 360) | `0` | bei „reihe“: Grad (0 = nach vorn/+Z, 90 = nach rechts/+X) |
| `laenge` | Zahl (≥ 0.2, ≤ 60) | `1.6` | Radius des Kreises bzw. Länge der Reihe (m) |
| `hoehe` | Zahl (≥ 0.1, ≤ 30) | `1.1` | Höhe der größten Zacke (m) |
| `anzahl` | ganze Zahl (≥ 3, ≤ 120) | `18` | Anzahl Zacken |
| `tempo` | Zahl (≥ 0.05, ≤ 10) | `0.5` | Sekunden, bis alle aus dem Boden sind |

**`feuerwerk`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `raketen` | ganze Zahl (≥ 1, ≤ 12) | `4` |  |
| `hoehe` | Zahl (≥ 2, ≤ 60) | `9` | Höhe der Explosionen über dem Ziel (m) |
| `breite` | Zahl (≥ 0, ≤ 60) | `8` | seitliche Streuung (m) |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |

**`fluch_bricht`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffbf47` | warmes Gold |
| `farbe2` | Farbe | `#fff0c8` | helles Licht im Kern |
| `blitz_bei` | Zahl (≥ 0, ≤ 10) | `0.55` | Sekunden nach „von“, in denen der Blitz am hellsten ist (Figur hier austauschen) |
| `blitz` | Zahl (≥ 0, ≤ 3) | `1` | Stärke des Blitzes (0 = keiner) |
| `warm` | Zahl (≥ 0, ≤ 1) | `0.6` | wie warm und hell das ganze Bild wird |
| `herzen` | ganze Zahl (≥ 0, ≤ 80) | `18` | Herzen, die aufsteigen |
| `funken` | ganze Zahl (≥ 0, ≤ 600) | `160` | Goldfunken (Wirbel und Ausbruch) |
| `hoehe` | Zahl (≥ 0.5, ≤ 8) | `2.6` | Höhe des Goldwirbels (m) |
| `radius` | Zahl (≥ 0.2, ≤ 6) | `1` | Radius des Wirbels und der Lichtkugel (m) |

**`frost`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `radius` | Zahl (≥ 0.2, ≤ 40) | `1.5` | Radius in x-Richtung (m); Park-Teich: 6.2 |
| `tiefe` | Zahl (≥ 0, ≤ 40) | `0` | Radius in z-Richtung (0 = wie radius); Park-Teich: 3.8 |
| `farbe` | Farbe | `#d8f1ff` |  |
| `glitzer` | true/false | `true` |  |

**`funkeln`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#fff3a0` |  |
| `anzahl` | ganze Zahl (≥ 1, ≤ 400) | `26` | Anzahl Teilchen |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |

**`gedankenbild`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `bild` | `krone` \\| `eiskrone` \\| `see` \\| `tropfen` \\| `blume` \\| `sternblume` \\| `herz` \\| `stern` \\| `mond` \\| `pizza` \\| `blitz` \\| `frage` \\| `haus` | `herz` | was in der Blase zu sehen ist |
| `groesse` | Zahl (≥ 0.1, ≤ 40) | `1` | Breite der Blase (m) |
| `versatz` | Liste |  | Verschiebung im Bild [rechts, hoch] in Blasenbreiten (Standard [0.45, 0.5]) |
| `min_bild` | Zahl (≥ 0, ≤ 0.9) | `0.3` | mindestens so viel der Bildbreite |

**`goldfaden`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `zu` | Ziel |  | oberes Ende |
| `farbe` | Farbe | `#ff4a3a` | Farbe |
| `dicke` | Zahl (≥ 0.002, ≤ 1) | `0.018` | Dicke (m) |
| `ueber` | Zahl (≥ -2, ≤ 20) | `1` | beginnt so weit über dem Ort (m) |

**`goldstaub`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 1, ≤ 1500) | `120` | Anzahl Teilchen |
| `radius` | Zahl (≥ 0.1, ≤ 40) | `2.2` | Größe der Wolke (m): Kugel um das Ziel bzw. halbe Kantenlänge um die Kamera |
| `farbe` | Farbe | `#ffc94a` | Hauptfarbe |
| `farbe2` | Farbe | `#fff2c4` | zweite Farbe (heller) |
| `groesse` | Zahl (≥ 0.2, ≤ 5) | `1` | Teilchengröße (1 = feiner Glitzer) |
| `steigen` | Zahl (≥ -2, ≤ 2) | `0.06` | Auf- (+) oder Absinken (−) in m/s |
| `wirbel` | Zahl (≥ -3, ≤ 3) | `0.18` | Drehung um die Mitte in rad/s (nur mit Ziel) |
| `helligkeit` | Zahl (≥ 0.1, ≤ 4) | `1.2` | Leuchtkraft (über 1.5 glüht es) |
| `einblenden` | Zahl (≥ 0, ≤ 5) | `0.5` | Sekunden zum Einblenden |

**`herzen`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ff4f7b` |  |
| `anzahl` | ganze Zahl (≥ 1, ≤ 80) | `14` | Anzahl Teilchen |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |

**`kaelte`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#eaf6ff` |  |
| `anzahl` | ganze Zahl (≥ 1, ≤ 120) | `20` | Anzahl Teilchen |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |
| `richtung` | Grad | `0` | wohin der Nebel quillt (Grad, 0 = zur Kamera) |

**`konfetti`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farben` | Liste von Farben | `["#ff4d6d","#ffd23f","#3ec1d3","#7ad151","#9b5de5","#ff8a1f"]` |  |
| `anzahl` | ganze Zahl (≥ 1, ≤ 400) | `110` | Anzahl Teilchen |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |

**`laserblick`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `zu` **(Pflicht)** | Ziel |  | wohin die Strahlen gehen |
| `farbe` | Farbe | `#ffb21f` | Farbe der Strahlen |
| `dicke` | Zahl (≥ 0.005, ≤ 3) | `0.05` | Dicke des hellen Kerns (m) |
| `abstand` | Zahl (≥ 0, ≤ 5) | `0.07` | halber Augenabstand (m) |
| `tempo` | Zahl (≥ 0.02, ≤ 3) | `0.14` | Sekunden, bis die Strahlen am Ziel sind |

**`lebens_koerner`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 10, ≤ 3000) | `900` | Körner |
| `radius` | Zahl (≥ 0.05, ≤ 10) | `0.9` | Radius des Haufens (m) |
| `hoehe` | Zahl (≥ 0.2, ≤ 20) | `3.4` | Fallhöhe (m) |
| `haufen` | Zahl (≥ 0, ≤ 6) | `0.75` | Höhe des Haufens in der Mitte (m) |
| `koernung` | Zahl (≥ 0.005, ≤ 1) | `0.055` | Größe eines Korns (m) |
| `farbe` | Farbe | `#fff8e6` | Farbe |
| `strahl` | Zahl (≥ 0.02, ≤ 6) | `0.32` | Breite des fallenden Strahls (m) |

**`lebens_spritzer`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 4, ≤ 600) | `90` | Tropfen |
| `kraft` | Zahl (≥ 0.2, ≤ 30) | `5` | Wurfkraft nach oben (m/s) |
| `weite` | Zahl (≥ 0.1, ≤ 20) | `2` | Tempo nach außen (m/s) |
| `tropfen` | Zahl (≥ 0.005, ≤ 1) | `0.07` | Tropfengröße (m) |
| `radius` | Zahl (≥ 0, ≤ 6) | `0.4` | Startradius (m) |
| `krone` | true/false | `true` | Wasserkranz |
| `farbe` | Farbe | `#8fd6ff` | Farbe |
| `schwere` | Zahl (≥ 0, ≤ 40) | `9.8` | Schwerkraft (m/s²) |

**`lebens_wellen`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `radius` | Zahl (≥ 0.1, ≤ 60) | `1.6` | größter Radius (m) |
| `start` | Zahl (≥ 0, ≤ 20) | `0.2` | kleinster Radius (m) |
| `anzahl` | ganze Zahl (≥ 1, ≤ 12) | `4` | Bögen gleichzeitig |
| `dicke` | Zahl (≥ 0.005, ≤ 2) | `0.07` | Strichdicke (m) |
| `richtung` | Zahl (≥ -360, ≤ 360) | `90` | Richtung (Grad) |
| `bogen` | Zahl (≥ 5, ≤ 360) | `90` | Öffnung (Grad) |
| `tempo` | Zahl (≥ 0.05, ≤ 5) | `0.8` | Durchläufe je Sekunde |
| `farbe` | Farbe | `#39b6ff` | Farbe |
| `staerke` | Zahl (≥ 0.05, ≤ 1) | `1` | Deckkraft |

**`leine`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `zu` **(Pflicht)** | Ziel |  | Figur (Halsband) oder Requisit am anderen Ende |
| `farbe` | Farbe | `#e0403a` |  |
| `durchhang` | Zahl (≥ 0, ≤ 3) | `0.3` | wie tief die Leine durchhängt (m) |
| `dicke` | Zahl (≥ 0.005, ≤ 0.1) | `0.025` |  |

**`leuchten`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffe08a` |  |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |
| `pulsieren` | true/false | `true` |  |

**`leuchtrand`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Text |  | ID eines Requisits dieser Szene |
| `farbe` | Farbe | `#ff4fb4` | Farbe des Randes |
| `dicke` | Zahl (≥ 0.01, ≤ 0.5) | `0.07` | Dicke in Metern |
| `staerke` | Zahl (≥ 0.2, ≤ 4) | `1.7` | Leuchtkraft |

**`lichtblitz`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#fff6d8` |  |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |
| `strahlen` | true/false | `true` |  |

**`lichtstrahl`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffd36b` | Farbe des Lichts (Gold; rot wie im Vorschaubild: "#e0403a") |
| `radius` | Zahl (≥ 0.1, ≤ 20) | `0.9` | Radius des Strahls am Boden (m); oben etwas schmaler |
| `hoehe` | Zahl (≥ 2, ≤ 120) | `45` | Höhe des Strahls (m) – nach oben läuft er weich aus |
| `aufbau` | Zahl (≥ 0, ≤ 10) | `0.6` | Sekunden, bis der Strahl von oben den Boden erreicht (0 = sofort ganz da) |
| `pulsieren` | Zahl (≥ 0, ≤ 1) | `0.25` | sanftes Pulsieren der Helligkeit (0 = ruhig) |
| `staub` | ganze Zahl (≥ 0, ≤ 600) | `70` | Staubteilchen, die im Licht schweben |
| `helligkeit` | Zahl (≥ 0.1, ≤ 4) | `1` | Leuchtkraft (1 = Kern glüht leicht; nachts reicht 0.7) |
| `licht` | Zahl (≥ 0, ≤ 4) | `1` | farbiges Licht auf Boden und Figuren rund um den Fuß (0 = keins, spart Rechenzeit) |
| `boden` | true/false | `true` | Fuß des Strahls auf dem Boden (y = 0) mit Lichtfleck – false: endet genau am Ziel, ohne Fleck (z. B. „pos“ in Höhe eines schwebenden Briefs wie im Vorschaubild) |
| `ausblenden` | Zahl (≥ 0.05, ≤ 5) | `0.6` | Sekunden zum Ausblenden nach „bis“ |

**`magie`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#c77dff` |  |
| `farbe2` | Farbe | `#7fd8ff` |  |
| `anzahl` | ganze Zahl (≥ 1, ≤ 300) | `70` | Anzahl Teilchen |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |

**`manga`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `staerke` | Zahl (≥ 0, ≤ 1) | `1` | 1 = ganz Comic, 0.5 = gemischt |
| `invers` | true/false | `false` | startet umgekehrt (weiße Linien auf Schwarz) |
| `wechsel` | Zahl (≥ 0, ≤ 15) | `0` | Wechsel pro Sekunde zwischen normal und umgekehrt (0 = keiner, höchstens etwa 6: Flackerschutz) |

**`marke_leuchten`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `objekt` | Ziel |  | Figur mit Halsband (welpe, kritzelhund); ohne: Lichthof an „an“/„pos“ |
| `farbe` | Farbe | `#ffd23f` | Farbe des Glühens (gold) |
| `staerke` | Zahl (≥ 0.2, ≤ 3) | `1` | wie hell und groß |
| `puls` | true/false | `true` | sanft pulsieren |

**`meme`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `stil` | `label` \\| `erfolg` \\| `fenster` \\| `zaehler` \\| `balken` \\| `tasten` \\| `chat` \\| `quest` \\| `system` | `label` | Aussehen (siehe Beschreibung) |
| `text` **(Pflicht)** | Text (≤ 60 Zeichen) |  | Text (Englisch, GROSS wirkt am besten; bei „fenster“ trennt \| zwei Zeilen, bei „tasten“ trennt + die Tasten) |
| `text2` | Text (≤ 50 Zeichen) |  | zweite Zeile bzw. Fenstertitel / Zeile über dem Erfolg |
| `nacht` | true/false | `false` | nur „fenster“: dunkles Fenster (für Nacht- und Gruselszenen, überstrahlt nicht) |
| `knoepfe` | Text (≤ 24 Zeichen) |  | nur „fenster“: Knöpfe, getrennt mit \| (z. B. "YES\|YES") |
| `bild_x` | Zahl (≥ 0, ≤ 1) | `0.5` | Mitte im Bild, 0 = links, 1 = rechts |
| `bild_y` | Zahl (≥ 0, ≤ 1) | `0.17` | Mitte im Bild, 0 = oben, 1 = unten (Untertitel liegen bei 0.54–0.63, ab 0.8 verdeckt YouTube) |
| `breite` | Zahl (≥ 0.15, ≤ 0.98) | `0.78` | Breite als Anteil der Bildbreite |
| `start` | Zahl | `0` | „zaehler“/„balken“: Anfangswert |
| `ende` | Zahl | `100` | „zaehler“/„balken“: Endwert (Balken 0–100) |
| `zaehlzeit` | Zahl (≥ 0, ≤ 20) | `0.7` | Sekunden, in denen gezählt wird |
| `vorzeichen` | true/false | `true` | „zaehler“: + vor positiven Zahlen |
| `farbe` | Farbe | `#ffffff` | Schriftfarbe |
| `balkenfarbe` | Farbe | `#5dff7a` | Farbe des Ladebalkens |
| `pfeil` | `kein` \\| `unten` \\| `oben` \\| `links` \\| `rechts` | `kein` | nur „label“: roter Pfeil |
| `schraeg` | Zahl (≥ -30, ≤ 30) | `0` | Drehung (Grad) |
| `einblenden` | true/false | `true` | ploppt auf (false = sofort da, z. B. nach einem Schnitt) |

**`muenzen`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 1, ≤ 300) | `40` | Anzahl Teilchen |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |

**`muenzsturm`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `geschosse` \\| `wirbel` \\| `fontaene` | `geschosse` | Bewegung |
| `zu` | Ziel |  | Ziel der Geschosse (Figur, Requisit, Spot oder [x, y, z]) |
| `anzahl` | ganze Zahl (≥ 1, ≤ 900) | `160` | Münzen |
| `groesse` | Zahl (≥ 0.01, ≤ 5) | `0.13` | Radius einer Münze (m) |
| `radius` | Zahl (≥ 0, ≤ 40) | `1.2` | Streuung am Start / Radius des Wirbels (m) |
| `streuung` | Zahl (≥ 0, ≤ 40) | `1.4` | Streuung am Ziel (m) / Weite der Fontäne |
| `tempo` | Zahl (≥ 0.5, ≤ 80) | `20` | Meter pro Sekunde (Geschosse) / Umdrehungstempo (Wirbel) / Wurfkraft (Fontäne) |
| `hoehe` | Zahl (≥ 0, ≤ 60) | `5` | Höhe des Wirbels (m) |
| `weiter` | Zahl (≥ 0, ≤ 40) | `5` | so weit fliegen die Geschosse am Ziel vorbei (m) |
| `luecke` | Zahl (≥ 0, ≤ 20) | `0` | Radius, in dem die Münzen um das Ziel herumfliegen (m) |
| `farbe` | Farbe | `#ffb92e` | Farbe |
| `boden` | Zahl (≥ -50, ≤ 200) | `0` | Bodenhöhe, auf der Fontänen-Münzen liegen bleiben (Welt-y) |

**`noten`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farben` | Liste von Farben | `["#e9489e","#2f6fdb","#f7cf2d","#46a83a","#8a4fd6"]` |  |
| `anzahl` | ganze Zahl (≥ 1, ≤ 80) | `12` | Anzahl Teilchen |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |

**`oeffnen`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Text |  | ID eines Requisits dieser Szene |
| `zu` | true/false | `false` | true = schließen statt öffnen |
| `federn` | true/false | `true` | federt am Ende nach (Comic) |
| `weit` | Zahl (≥ 0.05, ≤ 1) | `1` | wie weit (1 = ganz offen) |

**`pfeifwelle`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `zu` | Ziel |  | wohin die Ringe fliegen (Figur, Requisit, Spot oder [x, y, z]); leer = Ringe wachsen am Ort |
| `farbe` | Farbe | `#6ff2ff` | Farbe der Ringe |
| `farbe2` | Farbe | `#ffffff` | Farbe des hellen Kerns |
| `anzahl` | ganze Zahl (≥ 1, ≤ 40) | `6` | Ringe |
| `radius_start` | Zahl (≥ 0.01, ≤ 20) | `0.12` | Ringradius am Mund (m) |
| `radius` | Zahl (≥ 0.05, ≤ 80) | `1.1` | Ringradius am Ziel (m) |
| `dicke` | Zahl (≥ 0.005, ≤ 3) | `0.05` | Dicke des Rings am Ziel (m) |
| `flug` | Zahl (≥ 0.05, ≤ 6) | `0.45` | Sekunden vom Mund bis zum Ziel |
| `deckkraft` | Zahl (≥ 0.05, ≤ 1) | `0.85` | Deckkraft |
| `flach` | true/false | `false` | nur ohne „zu“: Ringe liegen flach (über Boden oder Dächer) |
| `wellig` | Zahl (≥ 0, ≤ 1) | `0.25` | wie stark die Ringe zittern |

**`platsch`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#bfe9ff` |  |
| `anzahl` | ganze Zahl (≥ 1, ≤ 300) | `60` | Anzahl Teilchen |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |

**`plus_eins`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `text` | Text (≤ 8 Zeichen) | `+1` | kurzer Text, z. B. "+1", "-1", "MAX" |
| `anzahl` | ganze Zahl (≥ 1, ≤ 20) | `1` | so viele hintereinander |
| `takt` | Zahl (≥ 0.08, ≤ 3) | `0.28` | Sekunden zwischen zwei Zahlen |
| `hochzaehlen` | true/false | `false` | +1, +2, +3 … (nur wenn „text“ mit einer Zahl endet) |
| `breite` | Zahl (≥ 0.1, ≤ 6) | `0.9` | Breite in m |
| `min_bild` | Zahl (≥ 0, ≤ 0.8) | `0.3` | mindestens dieser Anteil der Bildbreite (Lesbarkeit auf dem Handy) |
| `steigen` | Zahl (≥ 0, ≤ 5) | `0.8` | so weit steigt jede Zahl (m) |
| `streuung` | Zahl (≥ 0, ≤ 2) | `0.3` | seitlich versetzt, damit mehrere nebeneinander lesbar bleiben (m) |
| `farbe` | Farbe | `#ffb400` | Farbe der Zahl |
| `kontur` | Farbe | `#3a1c00` | dunkler Rand |

**`puff`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#f4f1ea` |  |
| `anzahl` | ganze Zahl (≥ 1, ≤ 60) | `12` | Anzahl Teilchen |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |

**`rauch`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#d8d4cc` | hell = Dampf, dunkel = Qualm |
| `anzahl` | ganze Zahl (≥ 1, ≤ 120) | `22` | Anzahl Teilchen |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |

**`regen`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 1, ≤ 1500) | `420` | Anzahl Teilchen |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |

**`regen_steht`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `stopp` | Zahl (≥ 0, ≤ 600) | `0` | Filmsekunde, in der die Tropfen anhalten (0 = sie hängen schon ab „von“ still) |
| `weiter` | Zahl (≥ 0, ≤ 600) | `0` | Filmsekunde, ab der sie wieder fallen (0 = bleiben bis zum Ende stehen) |
| `anzahl` | ganze Zahl (≥ 50, ≤ 12000) | `5200` | Anzahl Tropfen (nah um die Kamera dicht, weiter weg locker) |
| `radius` | Zahl (≥ 2, ≤ 30) | `4.5` | halbe Kantenlänge des dichten Tropfen-Würfels vor der Kamera (m); dahinter folgt eine lockere Schicht bis zum Dreifachen |
| `groesse` | Zahl (≥ 0.2, ≤ 5) | `1.5` | Tropfengröße (1 ≈ 2.5 cm hoch; gemalt, größer als echt) |
| `tempo` | Zahl (≥ 1, ≤ 30) | `9` | Fallgeschwindigkeit in m/s |
| `schraeg` | Zahl (≥ -1, ≤ 1) | `0.1` | Wind: Neigung der Fallrichtung (+ = nach rechts/+X) |
| `bremsen` | Zahl (≥ 0.02, ≤ 2) | `0.22` | Sekunden zum Abbremsen bzw. Anfahren |
| `glitzer` | Zahl (≥ 0, ≤ 1) | `0.8` | wie stark die stehenden Tropfen funkeln |
| `farbe` | Farbe | `#ffffff` | Tönung der Tropfen (weiß = hellblau wie gemalt) |
| `frei` | Zahl (≥ 0, ≤ 3) | `0.6` | mit "an" (Figur): so weit weichen die Tropfen um sie aus (m, 0 = gar nicht) |

**`regenbogen`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `radius` | Zahl (≥ 0.5, ≤ 80) | `3` | Radius des Bogens in m |
| `richtung` | Grad | `0` | Drehung des Bogens (0 = quer zur Kamera) |

**`riesentropfen`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Text |  | ID eines Requisits „riesentropfen“ dieser Szene |
| `wackeln` | Zahl (≥ 0, ≤ 1) | `0` | zittert und wabert stärker (0.1 = deutlich, 0.25 = heftig) |
| `kochen` | Zahl (≥ 0, ≤ 1) | `0` | brodelt, Blasen platzen |
| `hitze` | Zahl (≥ -1, ≤ 1) | `0` | linke Seite glüht orange |
| `frost` | Zahl (≥ -1, ≤ 1) | `0` | rechte Seite friert weiß |
| `eis` | Zahl (≥ -1.5, ≤ 1.5) | `0` | Eiszacken schießen aus der rechten Hälfte (1 = alle) |
| `dehnen` | Zahl (≥ -0.9, ≤ 2) | `0` | wird zur Seite gezogen (0.5 = deutlich) |
| `taille` | Zahl (≥ -0.95, ≤ 0.95) | `0` | schnürt sich in der Mitte ein (0.6 = fast durch) |
| `traene` | Zahl (≥ -1, ≤ 1) | `0` | wird oben spitz wie eine Träne |
| `klein` | Zahl (≥ -1, ≤ 1) | `0` | schrumpft (0.5 = halb so groß) |
| `ein` | Zahl (≥ 0.02, ≤ 10) | `0.35` | Sekunden, bis die Änderung voll da ist |
| `aus` | Zahl (≥ 0.02, ≤ 10) | `0.5` | Sekunden zum Abklingen nach „bis“ |
| `bleibt` | true/false | `false` | bleibt nach „bis“ so (bis Szenenende) |
| `federn` | true/false | `false` | schwingt beim Einblenden über (gut für Eiszacken und Ziehen) |
| `dampf` | ganze Zahl (≥ 0, ≤ 200) | `0` | Dampfwolken, die oben aufsteigen (beim Kochen 50) |

**`schnee`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 1, ≤ 1200) | `300` | Anzahl Teilchen |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |

**`schweben`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisiten` **(Pflicht)** | Liste |  | IDs der Requisiten, z. B. ["stift1", "heft1"] |
| `hoehe` | Zahl (≥ 0, ≤ 100) | `0.8` | wie hoch sie steigen (m) |
| `wackeln` | Zahl (≥ 0, ≤ 2) | `0.1` | Auf und Ab beim Schweben (m) |
| `drehen` | true/false | `true` | langsam taumeln |
| `versatz` | Zahl (≥ 0, ≤ 5) | `0.15` | Sekunden zwischen den einzelnen Requisiten |
| `treiben` | [x, y, z] | `[0,0,0]` | Wegtreiben nach dem Abheben in m/s [x, y, z] (Pausenbrot fliegt davon) |

**`spritzer_steht`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `spritzer` \\| `kranz` | `spritzer` | spritzer = Krone aus einer Pfütze nach oben, kranz = Tropfen fliegen ringsum waagrecht weg (Hund schüttelt sich) |
| `stopp` | Zahl (≥ 0, ≤ 600) | `0` | Filmsekunde, in der der Spritzer einfriert (0 = 0.15 s nach „von“; am schönsten 0.12–0.25 s nach „von“) |
| `weiter` | Zahl (≥ 0, ≤ 600) | `0` | Filmsekunde, ab der sie wieder fallen (0 = bleiben bis zum Ende stehen) |
| `anzahl` | ganze Zahl (≥ 4, ≤ 400) | `64` | Anzahl Tropfen |
| `radius` | Zahl (≥ 0.05, ≤ 3) | `0.35` | Startkreis (kranz: Körperumfang, spritzer: Pfützengröße) in m |
| `staerke` | Zahl (≥ 0.2, ≤ 4) | `1` | Wucht (Weite und Höhe) |
| `groesse` | Zahl (≥ 0.2, ≤ 6) | `2.2` | Tropfengröße (1 ≈ 2.5 cm hoch; gemalt, größer als echt) |
| `glitzer` | Zahl (≥ 0, ≤ 1) | `0.8` | Funkeln im Stillstand |

**`staubwolke`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#d9c7a4` |  |
| `anzahl` | ganze Zahl (≥ 1, ≤ 80) | `22` | Anzahl Teilchen |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |

**`sterne`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffd23f` |  |
| `anzahl` | ganze Zahl (≥ 1, ≤ 80) | `16` | Anzahl Teilchen |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |

**`strahl`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `zu` **(Pflicht)** | Ziel |  | wo der Strahl hingeht: Figur, "figur.teil", Requisit, Spot oder [x, y, z] |
| `farbe` | Farbe | `#55c8ff` | Farbe des Strahls |
| `farbe_innen` | Farbe | `#ffffff` | heller Kern |
| `dicke` | Zahl (≥ 0.02, ≤ 10) | `0.26` | Dicke (m) |
| `tempo` | Zahl (≥ 0.02, ≤ 5) | `0.16` | Sekunden, bis er das Ziel erreicht |
| `auftreffen` | true/false | `true` | Leuchten und Funken am Ziel |
| `funken` | ganze Zahl (≥ 0, ≤ 200) | `36` | Funken rund um den Strahl und am Ziel |

**`tempo_linien`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 1, ≤ 80) | `18` | Anzahl Teilchen |
| `farbe` | Farbe | `#ffffff` |  |

**`traenenbogen`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` | [x, y, z] | `[0.12,0.66,-0.4]` | Ziel relativ zu „an“ [seitlich, hoch, vorn] |
| `weite` | Zahl (≥ 0.1, ≤ 4) | `1.15` | wie weit die Bögen zur Seite gehen |
| `hoehe` | Zahl (≥ 0.1, ≤ 6) | `1.7` | wie hoch die Bögen gehen |
| `anzahl` | ganze Zahl (≥ 4, ≤ 120) | `34` | Tropfen je Auge |
| `groesse` | Zahl (≥ 0.2, ≤ 6) | `1.5` | Tropfengröße |
| `fluss` | Zahl (≥ 0.2, ≤ 4) | `1.25` | Durchläufe pro Sekunde |
| `farbe` | Farbe | `#58bdf7` | Farbe |

**`tropfen_antippen`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Text |  | ID eines Requisits „wassertropfen“ dieser Szene |
| `staerke` | Zahl (≥ 0.1, ≤ 3) | `1` | wie heftig er wackelt |
| `funken` | ganze Zahl (≥ 0, ≤ 60) | `12` | Glitzer-Funken beim Antippen |

**`tropfen_platzt`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Text |  | ID eines Requisits „riesentropfen“ dieser Szene |
| `anzahl` | ganze Zahl (≥ 20, ≤ 3000) | `1100` | Anzahl kleiner Tropfen |
| `grosse` | ganze Zahl (≥ 0, ≤ 60) | `16` | dazu so viele dicke, wabernde Tropfen |
| `tempo` | Zahl (≥ 0.5, ≤ 80) | `15` | Anfangstempo der schnellsten Tropfen (m/s) |
| `bremsen` | Zahl (≥ 0, ≤ 10) | `0.9` | wie schnell sie langsamer werden (0 = fliegen ewig) |
| `farbe` | Farbe | `#1c7be8` | Tiefe des Wassers |
| `farbe_hell` | Farbe | `#8ff0ff` | helles Wasser |
| `blitz` | Zahl (≥ 0, ≤ 2) | `1` | Lichtblitz und Ring beim Platzen (0 = keiner) |

**`uhrwerk`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Text |  | ID einer Taschenuhr (Requisit „taschenuhr“) dieser Szene |
| `zeiger` | `laufen` \\| `stehen` \\| `rueckwaerts` \\| `vorwaerts` | `laufen` | was die Zeiger von „von“ bis „bis“ tun (laufen = normal weiterticken) |
| `tempo` | Zahl (≥ 0.05, ≤ 12) | `1.5` | bei rückwärts/vorwärts: Umdrehungen des Minutenzeigers pro Sekunde (Stunden 1/12, Sekunden doppelt) |
| `herz` | Zahl (≥ 0, ≤ 4) | `0` | Herz auf dem Deckel leuchtet von „von“ bis „bis“ so stark (0 = unverändert, 1.5 = kräftig, 3 = gleißend) |
| `knopf` | true/false | `false` | Krone wird bei „von“ gedrückt (Klick) – mit kleinen Goldfunken |
| `funken` | ganze Zahl (≥ 0, ≤ 80) | `14` | Anzahl Goldfunken beim Klick (nur mit "knopf": true) |

**`weltallgesicht`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Text |  | ID eines Requisits „weltallgesicht“ dieser Szene |
| `was` | `blinzeln` \\| `zustand` \\| `zwinkern` \\| `blick` | `blinzeln` | was passiert |
| `zu` | `` \\| `monde` \\| `augen` \\| `traurig` \\| `froh` \\| `staunen` \\| `zu` | "" | Zustand danach (leer = wie vorher) |
| `seite` | `links` \\| `rechts` | `rechts` | Auge beim Zwinkern (im Bild) |
| `blick` | Liste |  | Blickrichtung [x, y] von −1 bis 1 (z. B. [0.4, -0.8] = nach rechts unten) |
| `schluss` | Zahl (≥ 0.05, ≤ 0.9) | `0.42` | beim Blinzeln: Anteil der Dauer, bis die Augen ganz zu sind |

**`wind`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `richtung` | Grad | `90` | wohin der Wind weht (Grad: 90 = nach rechts/+X, −90 = nach links) |
| `anzahl` | ganze Zahl (≥ 1, ≤ 200) | `45` | Anzahl Teilchen |
| `blaetter` | true/false | `true` |  |
| `staerke` | Zahl (≥ 0.1, ≤ 4) | `1` | Größe/Stärke (1 = normal) |

**`wuerfel_gluehwuermchen`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 5, ≤ 300) | `60` | Anzahl Würfelchen |
| `radius` | Zahl (≥ 0.2, ≤ 15) | `2.2` | Umkreis, in dem sie aufsteigen (m) |
| `hoehe` | Zahl (≥ 0.5, ≤ 20) | `3.5` | so hoch steigen sie, bis sie verglimmen (m) |
| `tempo` | Zahl (≥ 0.05, ≤ 3) | `0.32` | Steiggeschwindigkeit (m/s) |
| `wuerfel` | Zahl (≥ 0.01, ≤ 0.3) | `0.04` | Kantenlänge eines Würfelchens (m) |
| `farben` | Liste von Farben |  | eigene Farben (Standard: Regenbogen wie beim Würfel-Zerfall) |
| `leuchten` | Zahl (≥ 0, ≤ 3) | `1.2` | wie stark sie glühen (Lichthof) |

**`wuerfel_zerfall`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `objekt` | Ziel |  | Requisit-ID oder Figur, die zerfällt (ohne: nur Würfelwolke an „an“/„pos“) |
| `anzahl` | ganze Zahl (≥ 10, ≤ 900) | `220` | Anzahl Würfel |
| `wuerfel` | Zahl (≥ 0, ≤ 1) | `0` | Kantenlänge eines Würfels in m (0 = automatisch nach Größe des Dings) |
| `bunt` | Zahl (≥ 0, ≤ 1) | `0.45` | Anteil bunter Regenbogen-Würfel (Rest in den Farben des Dings) |
| `farben` | Liste von Farben |  | eigene Würfelfarben statt der Farben des Dings |
| `staerke` | Zahl (≥ 0.1, ≤ 5) | `1` | Wucht (wie schnell sie auseinanderfliegen) |
| `schwerkraft` | Zahl (≥ 0, ≤ 30) | `5` | wie schnell sie fallen (m/s²) |
| `blitz` | true/false | `true` | kurzer heller Blitz und Funken |
| `groesse` | Zahl (≥ 0.1, ≤ 10) | `1` | Größe der Wolke ohne „objekt“ (m) |

**`zahlen`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `start` | ganze Zahl (≥ -9999, ≤ 99999) | `1` | erste Zahl |
| `ende` | ganze Zahl (≥ -9999, ≤ 99999) | `100` | letzte Zahl (auch kleiner als „start“) |
| `zaehlzeit` | Zahl (≥ 0, ≤ 20) | `0` | Sekunden zum Zählen (0 = zwei Drittel der Dauer); danach bleibt die Zahl stehen |
| `warten` | Zahl (≥ 0, ≤ 10) | `0.3` | so lange steht die erste Zahl, bevor es losgeht |
| `vor` | Text (≤ 10 Zeichen) | "" | Text davor, z. B. "POWER " oder "AGE " |
| `nach` | Text (≤ 6 Zeichen) | "" | Text dahinter, z. B. "%" |
| `breite` | Zahl (≥ 0.1, ≤ 8) | `1.4` | Breite in m |
| `min_bild` | Zahl (≥ 0, ≤ 0.9) | `0.42` | mindestens dieser Anteil der Bildbreite (Lesbarkeit auf dem Handy) |
| `hoehe` | Zahl (≥ -2, ≤ 10) | `0.25` | Abstand über dem Ziel (m) |
| `farbe` | Farbe | `#ffffff` | Farbe am Anfang |
| `farbe_ende` | Farbe | `#ffb400` | Farbe am Ziel |
| `kontur` | Farbe | `#1c0d14` | dunkler Rand |

**`zeichnung_lebt`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `objekt` | Ziel |  | Requisit-ID oder Figur, die lebendig wird – Requisit mit demselben „von“ wie der Effekt anlegen, Figur mit "sichtbar": false und „sofort_da“ zum selben Zeitpunkt (bis zum Plopp blendet der Effekt sie aus) |
| `verzoegerung` | Zahl (≥ 0, ≤ 3) | `0.3` | Sekunden vom Funkenstoß am Papier bis das Ding erscheint |
| `fallen` | Zahl (≥ 0, ≤ 8) | `0` | erscheint so viele Meter höher, schwebt kurz und fällt dann an seinen Platz (mit Stauchen beim Aufkommen) |
| `farbe` | Farbe | `#ffc22e` | Gold |
| `farbe2` | Farbe | `#fff3b0` | helles Gold (Blitz, Glanz) |
| `anzahl` | ganze Zahl (≥ 10, ≤ 500) | `110` | Anzahl Funken insgesamt |
| `staerke` | Zahl (≥ 0.2, ≤ 5) | `1` | Größe/Wucht (1 = für ein Skizzenbuch in Nahaufnahme) |
| `ueberschwingen` | Zahl (≥ 0.02, ≤ 0.8) | `0.3` | wie weit das Ding beim Ploppen über seine Größe hinausschießt (0.3 = 30 %) |
| `blitz` | true/false | `true` | heller Blitz und goldenes Licht |
| `strom` | true/false | `true` | Funkenstrom vom Papier zum Ding |

**`zeitstopp`** – Parameter

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `farbe` | Farbe | `#ffc23a` | Gold der Welle, der Strahlen und Funken |
| `farbe2` | Farbe | `#fff2c2` | helles Gold im Kern des Blitzes |
| `radius` | Zahl (≥ 2, ≤ 200) | `40` | so weit läuft die Lichtwelle über die Welt (m) |
| `welle` | Zahl (≥ 0.2, ≤ 4) | `1.5` | Sekunden, bis die Welle ganz draußen ist (sie startet langsam und wird immer schneller) |
| `kuehl` | Zahl (≥ 0, ≤ 1) | `0.75` | wie stark die Farben kühler und blasser werden, solange die Zeit steht (0 = gar nicht) |
| `funken` | ganze Zahl (≥ 0, ≤ 400) | `110` | Goldfunken, die mit der Welle fliegen und schwebend hängen bleiben |
| `funken_weite` | Zahl (≥ 0.2, ≤ 30) | `3.5` | so weit fliegen die Funken, bevor sie schweben (m) |
| `blitz` | Zahl (≥ 0, ≤ 3) | `1` | Stärke des Blitzes an der Uhr (0 = keiner) |
| `boden` | true/false | `true` | zusätzlich ein Lichtring über den Boden (gut in der Totale) |
| `weiter` | true/false | `true` | bei „bis“ läuft die Zeit sichtbar weiter (warmer Puls, Farben kehren zurück); false = Farben bleiben bis Szenenende kühl |

## Aktionen

Im Drehbuch unter `"aktionen"`: `{"wer": "mia", "was": "winken", "von": "S02"}` plus Parameter flach im selben Objekt. Allgemeine Felder: `wer`, `was`, `von` (Standard: Szenenbeginn), `bis` **oder** `dauer`, `ausdruck` (wechselt dauerhaft den Gesichtsausdruck), `notiz`.

**Gesten** überlagern die Haltung (mehrere gleichzeitig möglich, z. B. gehen + winken). **Zustände** ändern Ort, Richtung, Haltung oder was in der Hand ist – sie dürfen sich bei derselben Figur nicht überschneiden.

### Gesten

#### `abklatschen`

High five: Hand hoch und abklatschen (Partner macht am besten gleichzeitig dasselbe). · Standarddauer 1 s · Gesicht dabei: `lachen` · Aliase: `high_five`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |
| `ziel` | Ziel |  | mit wem (Figur) |

#### `abschirmen`

Wölbt sich mit ausgebreiteten Armen schützend über etwas, das vor den Füßen ist (Mantel als Dach), stemmt sich gegen Druck von oben. · Standarddauer 2 s · Gesicht dabei: `entschlossen` · Aliase: `shield`, `beschuetzen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `druck` | Zahl (≥ 0, ≤ 1) | `0.5` | wie stark er zusammengedrückt wird |

#### `abschlecken`

Schleckt jemanden ab (Hund, Welpe): der Kopf stupst schnell nach vorn und oben, Maul auf, Zunge raus (Gesicht dabei: „hecheln“) – geht auch auf dem Arm nach „in_die_arme“. · Standarddauer 1.6 s · Gesicht dabei: `hecheln` · wird zur Haltung addiert · Mund bewegt sich · Aliase: `ablecken`, `lecken`, `lick`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.3, ≤ 3) | `1` | wie schnell (1 = vier Schlecker pro Sekunde) |

#### `altern`

Figur altert mit goldenem Glitzer von „ab“ bis „stufe“ (0 = jung … 1 = uralter Opa mit weißem Rauschebart, Falten, krummem Rücken und Stock); „dauer“/„bis“ = Dauer der Verwandlung, danach bleibt die Stufe bis zum Szenenende. · Standarddauer 1.2 s · Aliase: `aelter_werden`, `age`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `stufe` | Zahl (≥ 0, ≤ 1) | `1` | Zielstufe (0 = jung · 0.25 graue Strähne · 0.5 grauer Bart · 0.75 alter Mann · 1 uralter Opa mit Stock) |
| `ab` | Zahl (≥ 0, ≤ 1) |  | Startstufe (Standard: „alterung“ der Besetzung, sonst 0) – angeben, wenn die Figur in der Szene schon gealtert ist |
| `schimmer` | true/false | `true` | goldener Glitzer und Schein während der Verwandlung |
| `schritte` | ganze Zahl (≥ 0, ≤ 12) | `0` | 0 = fließend; n = in n Rucken („mit jedem Schritt älter“) |
| `stock` | true/false | `true` | Gehstock in der rechten Hand ab Stufe ≈ 0.85 |

#### `altersstufe`

Figur hat ab „von“ sofort diese Alterungsstufe (ohne Verwandlung, ohne Glitzer) – z. B. ohne „von“ am Szenenanfang: „Jack ist schon alt“; gilt bis zum Szenenende. · Standarddauer 0.05 s · Aliase: `alter_setzen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `stufe` **(Pflicht)** | Zahl (≥ 0, ≤ 1) |  | 0 = jung · 0.25 graue Strähne · 0.5 grauer Bart · 0.75 alter Mann · 1 uralter Opa mit Stock |
| `stock` | true/false | `true` | Gehstock in der rechten Hand ab Stufe ≈ 0.85 |

#### `am_aermel_gezogen`

Wird am Ärmel gezogen: der Arm streckt sich nach vorn unten (zum Hund), der Oberkörper lehnt mit, bei jedem Ruck ein Stück mehr, der andere Arm rudert (kommt bei „aermel_zerren“ automatisch). · Standarddauer 2 s · Aliase: `gezerrt_werden`, `sleeve_pulled`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welcher Arm gezogen wird |
| `staerke` | Zahl (≥ 0, ≤ 2) | `1` | Stärke der Rucke |
| `anlauf` | Zahl (≥ 0, ≤ 1.5) | `0` | erst nach so vielen Sekunden geht das Rucken los |
| `ziel` | Ziel |  | wohin geschaut wird (der Hund) |

#### `angstsprung`

Springt vor Schreck hoch in die Luft, strampelt dort wie im Comic und landet wieder. · Standarddauer 1.3 s · Gesicht dabei: `schock` · Aliase: `scared_jump`, `schrecksprung`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 0.1, ≤ 4) | `0.55` | Sprunghöhe in Metern (bei einem Erwachsenen; Kinder springen anteilig niedriger) |

#### `anime_aufladen`

Lädt Kraft auf: breiter Stand, Fäuste nach unten-außen geballt, ganzer Körper zittert vor Energie. · Standarddauer 1.5 s · Gesicht dabei: `entschlossen` · Aliase: `anime_charge`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `staerke` | Zahl (≥ 0.2, ≤ 2) | `1` | wie stark der Körper zittert |

#### `anime_ausholen`

Holt mit ganzer Kraft weit aus (Faust hinten oben, Oberkörper gedreht) und hält die Spannung – vor einem Riesenschlag. · Standarddauer 1.2 s · Gesicht dabei: `entschlossen` · Aliase: `anime_windup`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |

#### `anime_drehschlag`

Dreht sich einmal blitzschnell um sich selbst (Arme fliegen mit) und schlägt dann mit voller Wucht nach vorn. · Standarddauer 0.9 s · Gesicht dabei: `entschlossen` · Aliase: `anime_spin_punch`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |
| `hoehe` | Zahl (≥ -1, ≤ 1) | `0` | Richtung des Schlags: 0 = gerade, − = nach unten |

#### `anime_faustgruss`

Faustgruß: streckt die Faust nach vorn (Neigung einstellbar – zu einem Riesen nach oben, zu einem Kind nach unten) und hält sie. · Standarddauer 1.6 s · Gesicht dabei: `freude` · Aliase: `anime_fist_bump`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |
| `neigung` | Zahl (≥ -60, ≤ 80) | `0` | Grad: + = Faust nach oben, − = nach unten |

#### `anime_kampfstellung`

Anime-Kampfstellung: leicht geduckt, ein Bein vorn, Fäuste oben, federt auf den Fußballen (beliebig lang). · Standarddauer 2 s · Gesicht dabei: `entschlossen` · Aliase: `anime_stance`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.3, ≤ 4) | `1` | Tempo des Federns |
| `seite` | `rechts` \\| `links` | `rechts` | welche Faust vorn ist |

#### `anime_keuchen`

Keucht nach dem Kampf: vorgebeugt, Arme hängen nach vorn, Schultern heben und senken sich schnell. · Standarddauer 2 s · Gesicht dabei: `erschoepft` · Aliase: `anime_panting`

_keine Parameter_

#### `anime_schlag`

Kräftiger Faustschlag nach vorn: kurz ausholen, zustoßen (Oberkörper dreht mit, Ausfallschritt), kurz halten. · Standarddauer 0.8 s · Gesicht dabei: `entschlossen` · Aliase: `anime_punch`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |
| `hoehe` | Zahl (≥ -1, ≤ 1) | `0` | Richtung des Schlags: 0 = gerade, + = nach oben, − = nach unten |
| `staerke` | Zahl (≥ 0.3, ≤ 1.5) | `1` |  |

#### `anime_siegerpose`

Siegerpose: reckt eine Faust hoch in den Himmel, die andere Hand in die Hüfte, kleiner Hüpfer am Anfang. · Standarddauer 1.8 s · Gesicht dabei: `jubel` · Aliase: `anime_victory`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |

#### `anime_stampfen`

Hebt langsam ein Bein hoch (Arme zum Ausbalancieren) und stampft dann mit Wucht auf (am Ende der Geste). · Standarddauer 1.4 s · Gesicht dabei: `entschlossen` · Aliase: `anime_stomp`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `bein` | `rechts` \\| `links` | `rechts` | welches Bein |
| `heben` | Zahl (≥ 0.3, ≤ 0.9) | `0.65` | Anteil der Dauer, in dem das Bein hochgeht |

#### `anschauen`

Dreht den Kopf zu einem Ziel ("kamera" = schaut in die Kamera); mit_koerper dreht den Oberkörper mit. · Standarddauer 2 s · Aliase: `look_at`, `ansehen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin: Figur, Requisit, Spot, Punkt oder "kamera" |
| `mit_koerper` | true/false | `false` |  |

#### `armdruecken`

Armdrücken am Tisch: ein Arm gestreckt auf einen Zielpunkt der Tischplatte (sonst schräg nach vorn), Oberkörper vorgebeugt, die andere Hand stützt sich ab, zittert vor Anstrengung. „gewinnt“ = Ruck nach unten zu diesem Zeitpunkt. · Standarddauer 1.6 s · Gesicht dabei: `entschlossen` · Aliase: `arm_wrestling`, `arm_wrestle`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` | Ziel |  | Punkt auf der Tischplatte (Figur, Requisit, Spot oder [x,y,z]) |
| `hand` | `rechts` \\| `links` | `rechts` | drückender Arm |
| `kraft` | Zahl (≥ 0, ≤ 1) | `0.6` | wie stark er zittert und sich hineinlehnt |
| `gewinnt` | Zahl (≥ 0, ≤ 20) |  | nach so vielen Sekunden kracht der Arm auf den Tisch (weglassen = nur drücken) |

#### `arme_ausbreiten`

Breitet die Arme weit aus – „Komm her!“ (Wiedersehen, Willkommen); mit „winken“ winken beide Hände heran. Geht auch im Knien und Sitzen (Gesicht selbst setzen, z. B. „jubel“). · Standarddauer 2 s · Aliase: `arme_auf`, `arms_wide`, `komm_her`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `weite` | Zahl (≥ 0.3, ≤ 1.5) | `1` | wie weit die Arme auseinander gehen (1 = ganz weit) |
| `winken` | true/false | `false` | die Hände winken heran („komm, komm!“) |

#### `arme_verschraenken`

Verschränkt die Arme vor der Brust (beleidigt, cool, abwartend). · Standarddauer 2.5 s · Aliase: `cross_arms`

_keine Parameter_

#### `auffangen`

Fängt etwas Großes auf, das von oben in die Arme fällt: Arme gehen hoch, beim Aufprall („fang“ Sekunden nach Beginn) sackt die Figur ein und federt nach, danach Arme vorn wie beim Halten mit beiden Händen (dazu „halten“ mit "hand": "beide" zur Fang-Zeit). · Standarddauer 1.3 s · Aliase: `catch_big`, `gross_auffangen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `fang` | Zahl (≥ 0.1, ≤ 3) | `0.45` | Sekunden nach Beginn, wann es in den Armen landet |
| `wucht` | Zahl (≥ 0, ≤ 2) | `1` | wie schwer es ist (wie tief die Figur einsackt) |

#### `bellen`

Bellt/miaut/quakt (Menschen: rufen): Kopf ruckt bei jedem Laut nach oben, Maul geht auf. · Standarddauer 1.2 s · Mund bewegt sich · Aliase: `bark`, `miauen`, `meow`, `quaken`, `quack`, `rufen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 1, ≤ 8) | `2` | wie viele Laute |

#### `brummen`

Brummt/schnurrt zufrieden: feines, schnelles Vibrieren (Kühlschrank, Sofa, Katze), Augen glücklich zu. · Standarddauer 2 s · Gesicht dabei: `kichern` · wird zur Haltung addiert · Aliase: `purr`, `schnurren`, `vibrieren`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `staerke` | Zahl (≥ 0.2, ≤ 3) | `1` |  |

#### `brust_trommeln`

Trommelt sich stolz oder wütend auf die Brust. · Standarddauer 1.4 s · Gesicht dabei: `rasend` · Aliase: `chest_beat`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.5, ≤ 6) | `3` | Schläge pro Sekunde |

#### `deckel_halten`

rechte Hand hält den Deckel auf der Kopfschale (Accessoire kopfschale_deckel) fest · Standarddauer 1.6 s · Aliase: –

_keine Parameter_

#### `denken`

Hand ans Kinn, schaut nachdenklich nach oben. · Standarddauer 2 s · Gesicht dabei: `nachdenklich` · Aliase: `think`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |

#### `ententanz`

Ententanz: Schnabel mit den Händen, Flügel schlagen, wackelnd in die Knie, klatschen. · Standarddauer 4 s · Gesicht dabei: `lachen` · Aliase: `chicken_dance`, `vogeltanz`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.25, ≤ 4) | `1` | Geschwindigkeit der Bewegung (1 = normal) |

#### `erschrecken`

Zuckt zusammen und springt erschrocken zurück, Arme hoch. · Standarddauer 1 s · Gesicht dabei: `schock` · Aliase: `startle`, `erschrocken`

_keine Parameter_

#### `erstarren`

Figur erstarrt, weil die Zeit stillsteht: hält eine Pose ganz still – kein Atmen, kein Blinzeln, keine laufende Geste, Symbole über dem Kopf stehen; ohne „bis“/„dauer“ bis zum Szenenende. Bewegungen (gehen_zu …) vorher am Erstarr-Zeitpunkt enden lassen; erstarrte Figuren wegziehen mit „rutschen_zu“. · Standarddauer 120 s · Aliase: `einfrieren`, `freeze`, `versteinern`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `haltung` | `stehen` \\| `gehen` \\| `rennen` \\| `springen` | `stehen` | eingefrorene Haltung im Stehen: still stehen, mitten im Schritt, im Rennen oder im Sprung (mit „hoehe“) |
| `geste` | Aktion-Name |  | diese Geste mitten in der Bewegung einfrieren, z. B. "winken", "jubeln", "erschrecken", "zeigen", "haende_hoch" |
| `moment` | Zahl (≥ 0, ≤ 10) | `0.5` | welcher Augenblick der Geste eingefroren wird (Sekunden ab ihrem Beginn) |
| `hand` | `rechts` \\| `links` \\| `beide` | `rechts` | Hand für die eingefrorene Geste |
| `hoehe` | Zahl (≥ -1, ≤ 3) | (automatisch) | schwebt so hoch über dem Boden (m) – bei „springen“ Standard 0.45 |
| `kippen` | Grad (≥ -60, ≤ 60) | `0` | ganze Figur um die Füße kippen (Grad; − = nach hinten, wie eine weggezogene Statue) |

#### `essen`

Isst: führt die Hand (mit dem gehaltenen Essen) immer wieder zum Mund und kaut. · Standarddauer 2.4 s · Gesicht dabei: `lecker` · Mund bewegt sich · Aliase: `eat`, `futtern`, `abbeissen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |
| `tempo` | Zahl (≥ 0.25, ≤ 4) | `1` | Geschwindigkeit der Bewegung (1 = normal) |

#### `facepalm`

Schlägt die Hand vors Gesicht (genervt, peinlich). · Standarddauer 1.6 s · Gesicht dabei: `genervt` · Aliase: –

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |

#### `fangsprung`

Springt hoch und fängt etwas in der Luft – Tiere schnappen mit dem Maul (Vorderpfoten hoch, Schwanz fliegt), Menschen greifen mit beiden Armen; der höchste Punkt kommt nach „apex“ Sekunden (kommt bei „zuwerfen“ automatisch). · Standarddauer 0.95 s · Gesicht dabei: `freude` · Aliase: `jump_catch`, `hochspringen_fangen`, `schnappsprung`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 0, ≤ 2) | `0.35` | Sprunghöhe (m) |
| `apex` | Zahl (≥ 0.25, ≤ 2) | `0.42` | Sekunden bis zum höchsten Punkt (dort wird gefangen) |
| `ziel` | Ziel |  | wohin geschaut wird (Ball, Werfer) |

#### `faust_an_brust`

Hält eine Faust schützend vor die Brust (etwas Kostbares darin), Schultern leicht eingezogen, Kopf etwas gesenkt – beliebig lang (Riese mit dem letzten Bäumchen). · Standarddauer 3 s · Aliase: `faust_schuetzen`, `an_die_brust`, `hug_fist`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |
| `innen` | Zahl (≥ 0, ≤ 60) | `34` | Grad, die der Arm zur Körpermitte zeigt |
| `hoch` | Zahl (≥ 30, ≤ 120) | `64` | Grad, die der Arm vom Hängen nach vorn oben schwingt |
| `glut` | Zahl (≥ 0, ≤ 1) | `0` | Riese: in der Faust leuchtet etwas (Licht zwischen den Fingern, Farbe „leuchten“ des Körpers; 0 = nichts) |

#### `faust_heben`

Reißt eine Faust schnell hoch über den Kopf und hält sie dort (außer Reichweite), lehnt sich dabei leicht zurück, der Kopf schaut hinauf; zittert ein wenig (beliebig lang). · Standarddauer 2 s · Aliase: `faust_hoch`, `arm_hochreissen`, `raise_fist`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |
| `zittern` | Zahl (≥ 0, ≤ 1) | `0.3` | Zittern vor Anspannung |
| `glut` | Zahl (≥ 0, ≤ 1) | `0` | Riese: in der Faust leuchtet etwas (wie bei „faust_an_brust“) |

#### `flattern`

Schlägt mit den Flügeln bzw. Armen (Vogel, Ente – oder ein Kind, das fliegen will), hebt dabei leicht ab. · Standarddauer 1.6 s · Aliase: `flap`, `fluegelschlagen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.5, ≤ 4) | `1` | 1 = 4 Schläge pro Sekunde |
| `abheben` | Zahl (≥ 0, ≤ 2) | `0.06` | so hoch hebt es dabei ab (m) |

#### `fluestern`

Flüstert geheimnisvoll: beugt sich vor, hebt mahnend die Hand neben das Gesicht und wippt mit ihr, der Mund bewegt sich („Nur im Notfall!“). · Standarddauer 1.8 s · Mund bewegt sich · Aliase: `whisper`, `mahnend_fluestern`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |

#### `freudendrehung`

Dreht sich vor Freude einmal (oder mehrmals) um sich selbst, Arme weit ausgebreitet, kleiner Hüpfer. · Standarddauer 1.3 s · Gesicht dabei: `jubel` · Aliase: `celebrate_spin`, `drehung`, `spin`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `umdrehungen` | ganze Zahl (≥ 1, ≤ 6) | `1` |  |
| `richtung` | `links` \\| `rechts` | `links` |  |

#### `fuss_tippen`

Wartet ungeduldig: Arme verschränkt, ein Fuß tippt auf den Boden. · Standarddauer 2.5 s · Gesicht dabei: `genervt` · Aliase: `tap_foot`, `ungeduldig`

_keine Parameter_

#### `gackern`

Gackert wie ein Huhn: Kopf ruckt vor und zurück, Schnabel bzw. Mund geht auf und zu, der Körper wippt (Riesenhuhn – bei Menschen sieht es albern aus). · Standarddauer 1.4 s · Mund bewegt sich · Aliase: `cluck`, `gack`, `gackgack`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.3, ≤ 3) | `1` | Geschwindigkeit (1 = drei Gackser pro Sekunde) |

#### `gaehnen`

Gähnt herzhaft und reckt die Arme. · Standarddauer 2.2 s · Gesicht dabei: `gaehnen` · Aliase: `yawn`

_keine Parameter_

#### `gebeugt`

schon tief verbeugt (wie verbeugen_tief, aber ohne Ein- und Ausschwingen) – für Schnitte mitten in der Bewegung · Standarddauer 1.6 s · Aliase: `bowed_already`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tiefe` | Zahl (≥ 0, ≤ 2.4) | `0.95` | Oberkörper (rad) |
| `nicken` | Zahl (≥ -1.6, ≤ 1.2) | `0.15` | Kopf (rad) |
| `drehen` | Zahl (≥ -1.2, ≤ 1.2) | `0` | Kopf zur Seite (rad) |
| `haende` | `seite` \\| `deckel` \\| `boden` \\| `ruecken` \\| `schale` \\| `tablett` \\| `stups` | `seite` | wo die Hände sind |
| `zittern` | Zahl (≥ 0, ≤ 1) | `0` | zittern |

#### `gegenstemmen`

Stemmt sich mit aller Kraft gegen etwas Großes vor sich und hält es mit beiden Händen schulterbreit vor/über dem Kopf (Querstück eines Horns beim Wolkenstier, Balken, Felsen): vorgebeugt, ein Bein weit zurück, Arme schräg nach oben (so weit gestreckt, dass die Hände den Punkt „hoehe“/„vor“ erreichen), zittert vor Anstrengung; das Gesicht bleibt zwischen den Armen frei (Ausdruck selbst setzen, z. B. „entschlossen“ oder „hauchen_kraft“). · Standarddauer 2 s · Aliase: `dagegenstemmen`, `hoerner_packen`, `brace`, `gegendruecken`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 0.3, ≤ 2.6) | `1.36` | Höhe der Hände über dem Boden in m (Kind: 1.36 = knapp über der Stirn; der Griff liegt darauf) |
| `vor` | Zahl (≥ 0, ≤ 1.2) | `0.38` | so weit vor der Figur (m, in Blickrichtung) liegen die Hände |
| `lehnen` | Zahl (≥ 0, ≤ 0.6) | `0.2` | wie weit vorgebeugt (Radiant) |
| `zittern` | Zahl (≥ 0, ≤ 1) | `0.6` | Zittern vor Anstrengung |

#### `grosser_bissen`

Will kräftig abbeißen: führt das mit beiden Händen Gehaltene (vorher „halten“ mit "hand": "beide") zum Mund und beugt sich vor; die Hände bleiben dort, solange die Geste läuft – auch wenn das Essen verschwindet. Gesicht selbst setzen, z. B. "ausdruck": "bissbereit", danach „enttaeuscht“. · Standarddauer 1.6 s · Aliase: `big_bite`, `reinbeissen`, `zum_mund`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `vorbeugen` | Zahl (≥ 0, ≤ 1.5) | `1` | wie weit sich Kopf und Oberkörper zum Essen beugen |

#### `haende_hoch`

Hebt beide Hände (ergeben, „Hilfe!“, „Hurra!“). · Standarddauer 1.5 s · Aliase: `hands_up`

_keine Parameter_

#### `hand_oeffnen`

Riese (Körper „anime_grollo“): streckt den Arm langsam nach vorn unten, Handfläche nach oben, und öffnet dann langsam die Faust – zeigt, was darin liegt (das Requisit dafür frei an die Stelle der Handfläche legen); mit "arm": "bleibt" öffnet sich nur die Hand. Bleibt offen, bis die Geste endet. · Standarddauer 3 s · Aliase: `faust_oeffnen`, `hand_aufmachen`, `open_hand`, `zeigen_was_drin_ist`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |
| `arm` | `vorn` \\| `bleibt` | `vorn` | vorn = Arm nach vorn unten (anbieten), bleibt = nur die Hand öffnet sich |
| `neigung` | Zahl (≥ -30, ≤ 80) | `35` | Grad unter der Waagrechten (Arm vorn) |
| `innen` | Zahl (≥ -40, ≤ 40) | `8` | Grad, die der Arm zur Körpermitte zeigt |
| `start` | Zahl (≥ 0, ≤ 1) | `0` | wie offen die Hand am Anfang ist (1 = schon offen, z. B. nach einem Schnitt) |
| `warten` | Zahl (≥ 0, ≤ 5) | `0.5` | Sekunden, bevor sich die Finger zu öffnen beginnen |
| `oeffnen` | Zahl (≥ 0.1, ≤ 6) | `1.4` | so lange öffnen sich die Finger (s) |
| `beugen` | Zahl (≥ 0, ≤ 0.6) | `0.18` | Oberkörper beugt sich zur Hand vor (Radiant) |
| `glut` | Zahl (≥ 0, ≤ 1) | `0` | Licht in der Faust (wie bei „faust_an_brust“), verblasst, während sie sich öffnet |

#### `hau_drauf`

Holt über dem Kopf aus und haut von oben nach vorn (Stock, Stab, Hammer in der Hand schwingt mit). Der Treffer liegt bei etwa 45 % der Dauer. · Standarddauer 0.6 s · Gesicht dabei: `entschlossen` · Aliase: `bonk`, `overhead_strike`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |
| `tief` | Zahl (≥ -1, ≤ 1) | `0` | 0 = Treffer auf Kopfhöhe, + = tiefer (Boden), − = höher |
| `beide` | true/false | `false` | beide Hände am Stab |
| `staerke` | Zahl (≥ 0.3, ≤ 1.5) | `1` | Wucht (Oberkörper geht mit) |

#### `hopsen`

Hüpft ein paar Mal auf der Stelle (fröhlich, ungeduldig oder wie ein Hund). · Standarddauer 1.6 s · Gesicht dabei: `freude` · Aliase: `hop`, `hops`, `huepfer`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 0.03, ≤ 1.5) | `0.22` | Sprunghöhe in Metern |
| `tempo` | Zahl (≥ 0.5, ≤ 5) | `2.2` | Hüpfer pro Sekunde |

#### `im_arm_halten`

Hält etwas Knuddeliges (Welpe, Katze, Teddy) mit beiden Armen vor der Brust, schmiegt den Kopf an und wiegt sanft (kommt bei „in_die_arme“ automatisch; Gesicht dazu z. B. „lachen“). · Standarddauer 3 s · Aliase: `knuddeln`, `tier_halten`, `cuddle`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `seite` | `links` \\| `rechts` | `links` | wo der Kopf des Gehaltenen ist (links = linke Seite der Figur) |
| `kuscheln` | true/false | `true` | Kopf zum Gehaltenen neigen, sanft wiegen |

#### `jubeln`

Reißt beide Arme hoch und hüpft vor Freude. · Standarddauer 1.8 s · Gesicht dabei: `lachen` · Aliase: `cheer`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.25, ≤ 4) | `1` | Geschwindigkeit der Bewegung (1 = normal) |
| `huepfen` | true/false | `true` | kleine Hüpfer |

#### `klatschen`

Klatscht in die Hände. · Standarddauer 1.5 s · Gesicht dabei: `freude` · Aliase: `clap`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.25, ≤ 4) | `1` | Geschwindigkeit der Bewegung (1 = normal) |

#### `knopf_druecken`

Drückt einen Knopf/eine Klingel: Arm nach vorn (zum Ziel), kurzer Stoß. · Standarddauer 1.1 s · Aliase: `push_button`, `druecken`, `klingeln`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` | Ziel |  | wo der Knopf ist (sonst nach vorn) |
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |
| `anzahl` | ganze Zahl (≥ 1, ≤ 6) | `1` | wie oft gedrückt wird |

#### `kopf_halten`

Hält sich mit beiden Händen den Kopf und krümmt sich (Kopfschmerz, Stirnreif drückt, Verzweiflung). · Standarddauer 1.8 s · Gesicht dabei: `ko` · Aliase: `headache`, `hold_head`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `staerke` | Zahl (≥ 0.2, ≤ 2) | `1` | wie stark er sich krümmt |

#### `kopf_kratzen`

Kratzt sich ratlos am Kopf. · Standarddauer 1.8 s · Gesicht dabei: `verwirrt` · Aliase: `scratch_head`, `kratzen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |

#### `kopfschuetteln`

Schüttelt den Kopf (nein). · Standarddauer 1.2 s · wird zur Haltung addiert · Aliase: `shake_head`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.25, ≤ 4) | `1` | Geschwindigkeit der Bewegung (1 = normal) |

#### `kraft_hauchen`

Holt tief Luft und haucht mit aller Kraft: zurücklehnen, dann nach vorn beugen, Fäuste nach hinten, Zittern (Gesicht: hauchen_kraft). · Standarddauer 1 s · Gesicht dabei: `hauchen_kraft` · Aliase: `hauchen_mit_kraft`, `atem_pressen`

_keine Parameter_

#### `kuscheln`

Umarmt eine Figur ganz fest und legt die Wange an: Arme um den anderen, Kopf zur Seite gedreht (so bleibt das Gesicht auch in der Seitenansicht sichtbar), sanftes Wiegen. Beide nah voreinander (ca. 0.55 m). · Standarddauer 2 s · Gesicht dabei: `geruehrt` · Aliase: `umarmen_wange`, `wange_anlegen`, `hug_cheek`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` | Ziel |  | wen (Figur) – nur zur Orientierung, der Kopf dreht zur Seite statt hinzuschauen |
| `seite` | `links` \\| `rechts` | `links` | wohin der Kopf sich dreht (dorthin zeigt das Gesicht: zur Kamera) |
| `drehung` | Zahl (≥ 0, ≤ 1.4) | `1` | wie weit der Kopf zur Seite dreht (Bogenmaß, 1.0 ≈ 57°) |

#### `lachen`

Lacht laut: Hände am Bauch, Oberkörper wackelt. · Standarddauer 1.8 s · Gesicht dabei: `lachen` · Mund bewegt sich · Aliase: `laugh`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.25, ≤ 4) | `1` | Geschwindigkeit der Bewegung (1 = normal) |

#### `leine_fuehren`

Hält eine Leine (Gassi gehen): Arm leicht nach vorn unten, ab und zu ein Ruck. Zum Laufen mit gehen_zu kombinieren, die Leine selbst ist der Effekt „leine“. · Standarddauer 4 s · Aliase: `walk_dog`, `gassi`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |

#### `lesen`

Liest: hält etwas (Zeitung, Buch – vorher „halten“ mit beiden Händen) vor sich, Kopf leicht gesenkt, blättert ab und zu um. · Standarddauer 3 s · Aliase: `read`, `zeitung_lesen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `blaettern` | true/false | `true` | zwischendurch umblättern |

#### `losreissen`

Reißt den Arm mit einem Ruck los (z. B. vom zerrenden Hund): Arm schnellt hoch und nach hinten, der Körper dreht sich weg und lehnt zurück, dann wieder normal (Gesicht dabei: „genervt“). · Standarddauer 0.75 s · Gesicht dabei: `genervt` · Aliase: `arm_losreissen`, `yank_free`, `freireissen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` \\| `beide` | `rechts` | welcher Arm (beide = beide Ärmel) |

#### `luftkuss`

Wirft eine Kusshand: Hand zum Mund, dann schwungvoll nach vorn (Herzchen). · Standarddauer 1.3 s · Gesicht dabei: `kuss` · Aliase: `blow_kiss`, `kusshand`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |

#### `mantel_zuhalten`

Hält sich mit beiden Armen den Mantel vor der Brust zu, beugt sich schützend darüber und zittert (verbirgt etwas). · Standarddauer 2 s · Gesicht dabei: `besorgt` · Aliase: `clutch_coat`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `zittern` | Zahl (≥ 0, ≤ 1) | `0.4` | wie stark das Zittern ist |
| `beugen` | Zahl (≥ 0, ≤ 1) | `0.5` | wie weit vorgebeugt |

#### `melden`

Meldet sich (Schule): reckt einen Arm gerade nach oben und wippt eifrig. · Standarddauer 1.8 s · Aliase: `raise_hand`, `aufzeigen`, `finger_hoch`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |

#### `muenze_drehen`

Nur für den Körper „eintreiber“: Der Münzkopf wirbelt um die eigene Achse, wird langsamer und bleibt nach „umdrehungen“ stehen (…,5 = die andere Seite schaut nach vorn). Dauer bis zum Ende der Szene wählen, sonst springt der Kopf zurück. · Standarddauer 3 s · Aliase: `coin_flip`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `umdrehungen` | Zahl (≥ 0.5, ≤ 60) | `9.5` | halbe Zahlen = Seite gewechselt |
| `dreh_dauer` | Zahl (≥ 0.2, ≤ 12) | `2.6` | Sekunden bis zum Stillstand |
| `taumeln` | Zahl (≥ 0, ≤ 1) | `0.5` | wie stark der Körper taumelt |

#### `nehmen`

Streckt die Hand aus, um etwas entgegenzunehmen. · Standarddauer 1 s · Aliase: –

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |

#### `netz_schwingen`

Schwingt etwas Gehaltenes in großen Bögen (Schmetterlingsnetz, Schläger, Fahne) und dreht sich dabei mit. · Standarddauer 2 s · Gesicht dabei: `entschlossen` · Aliase: `swing_net`, `keschern`, `schwingen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |
| `tempo` | Zahl (≥ 0.25, ≤ 4) | `1` | Geschwindigkeit der Bewegung (1 = normal) |

#### `nicken`

Nickt zwei-, dreimal (ja). · Standarddauer 1.2 s · wird zur Haltung addiert · Aliase: `nod`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.25, ≤ 4) | `1` | Geschwindigkeit der Bewegung (1 = normal) |

#### `offene_haende`

Lässt die Fäuste langsam sinken und streckt beide Hände offen schräg nach vorn unten, etwas auseinander (friedlich: „ich tue dir nichts“) – beliebig lang. · Standarddauer 2 s · Aliase: `haende_oeffnen`, `friedlich`, `open_palms`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `weite` | Zahl (≥ 0, ≤ 1) | `0.5` | wie weit die Hände auseinander gehen |

#### `panikarme`

Rudert in Panik mit beiden Armen über dem Kopf und schaut sich dabei um (zusammen mit „rennen_zu“: Flucht vor dem Riesenhuhn); Gesicht während der Geste: „panik“. · Standarddauer 2 s · Gesicht dabei: `panik` · Aliase: `arme_rudern`, `flail`, `panisch_rudern`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.3, ≤ 3) | `1` | Geschwindigkeit (1 = normal) |
| `zurueckschauen` | true/false | `true` | Kopf dreht sich immer wieder nach hinten (zum Verfolger) |

#### `pfiff`

Holt tief Luft (0–30 %), legt die Finger an den Mund und pfeift (ab 35 % bis zum Ende). Dazu den Effekt „pfeifwelle“ ab 35 % der Dauer. „kraft“ > 1 = mit ganzem Körper (Kampf). · Standarddauer 1.1 s · Gesicht dabei: `pfeifen` · Aliase: `whistle`, `fingerpfiff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |
| `kraft` | Zahl (≥ 0.3, ≤ 2) | `1` | 1 = normal, 2 = der ganze Körper schnellt nach vorn |

#### `pirouette`

Eiskunstlauf-Pirouette: schnelle Drehungen auf einem Bein, Arme über dem Kopf. · Standarddauer 1.6 s · Gesicht dabei: `stolz` · Aliase: `eis_pirouette`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `umdrehungen` | ganze Zahl (≥ 1, ≤ 8) | `3` |  |

#### `pusten`

Pustet kräftig (Kerzen, Pusteblume, Wind machen): dicke Backen, beugt sich nach vorn. · Standarddauer 1.5 s · Gesicht dabei: `pusten` · Aliase: `blow`, `auspusten`

_keine Parameter_

#### `reden`

Spricht: Mund bewegt sich, dazu kleine Handbewegungen und Nicken. · Standarddauer 2 s · Mund bewegt sich · Aliase: `talk`, `talk_gesture`, `sprechen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `gesten` | true/false | `true` | false = nur der Mund bewegt sich |
| `tempo` | Zahl (≥ 0.25, ≤ 4) | `1` | Geschwindigkeit der Bewegung (1 = normal) |

#### `roboter_tanz`

Roboter-Tanz: ruckartige, eckige Posen im Takt. · Standarddauer 3 s · Gesicht dabei: `grinsen` · Aliase: `robot_dance`, `roboter`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.25, ≤ 4) | `1` | Geschwindigkeit der Bewegung (1 = normal) |

#### `salto`

Schlägt einen Salto (vorwärts oder rückwärts) – mit Sprung, oder in der Schwerelosigkeit auf der Stelle (hoehe 0). · Standarddauer 1.1 s · Gesicht dabei: `jubel` · Aliase: `somersault`, `flip`, `purzelbaum`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `richtung` | `vorwaerts` \\| `rueckwaerts` | `rueckwaerts` |  |
| `hoehe` | Zahl (≥ 0, ≤ 4) | `0.45` | Sprunghöhe (0 = schwebend, z. B. in der Schwerelosigkeit) |

#### `schieben`

Schiebt etwas Schweres: beide Arme nach vorn, weit vorgebeugt, Beine gestemmt, zittert vor Anstrengung. · Standarddauer 2 s · Gesicht dabei: `entschlossen` · Aliase: `push`, `druecken_gegen`

_keine Parameter_

#### `schlafen`

Schläft ein (in jeder Haltung): Kopf sinkt, langsames Atmen, „Zzz“. Zum Liegen vorher hinlegen. · Standarddauer 3 s · Gesicht dabei: `schlafen` · Aliase: `sleep`

_keine Parameter_

#### `schnappen`

Schnappt blitzschnell nach etwas (Kopf/Körper ruckt nach vorn, Maul auf). · Standarddauer 0.7 s · Gesicht dabei: `entschlossen` · Mund bewegt sich · Aliase: `snap`, `zuschnappen`, `beissen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` | Ziel |  | wonach geschnappt wird |

#### `schneidersitz`

Sitzt im Schneidersitz mit den Händen auf den Knien (Meditation, brav warten). „hoehe“ > 0 = schwebt dabei. · Standarddauer 3 s · Gesicht dabei: `neutral` · Aliase: `meditate`, `lotus`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 0, ≤ 5) | `0` | Schwebehöhe (m) |

#### `schnueffeln`

Schnüffelt neugierig (Tiere mit der Nase am Boden, Menschen schnuppern in der Luft). · Standarddauer 2 s · Gesicht dabei: `nachdenklich` · Aliase: `sniff`, `riechen`, `schnuppern`

_keine Parameter_

#### `schreiben`

Schreibt (am Tisch/Pult oder in der Luft): Hand kritzelt, Kopf gesenkt, konzentriert. · Standarddauer 2.5 s · Gesicht dabei: `konzentriert` · Aliase: `write`, `kritzeln`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |
| `tempo` | Zahl (≥ 0.25, ≤ 4) | `1` | Geschwindigkeit der Bewegung (1 = normal) |

#### `schrubben`

Schrubbt mit Besen, Bürste oder Lappen etwas Großes vor sich (Mondrücken, Wand, Auto): Arm(e) hoch nach vorn, kräftige Striche links–rechts, der Körper arbeitet mit. Mit „beide“ halten beide Hände den Stiel. · Standarddauer 2 s · Gesicht dabei: `freude` · Aliase: `scrub`, `buersten`, `kehren_hoch`, `wischen_hoch`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` \\| `beide` | `rechts` | welche Hand hält den Besen |
| `tempo` | Zahl (≥ 0.2, ≤ 3) | `1` | Geschwindigkeit (1 = normal) |
| `hoch` | Zahl (≥ 0.4, ≤ 3) | `1.9` | Armhöhe (1.57 = waagrecht nach vorn, 3 = senkrecht nach oben) |
| `seite` | Zahl (≥ -1, ≤ 1) | `0` | Versatz zur Seite (+ = zur eigenen linken Seite) |
| `weite` | Zahl (≥ 0, ≤ 2) | `1` | Länge der Striche |
| `auf_ab` | true/false | `false` | true = Striche auf und ab statt links–rechts |

#### `schubbern`

Reibt sich den Rücken genüsslich links–rechts an etwas, das hinter ihm steht (Mond am Schornstein, Bär am Baum): schiebt sich hin und her, kippt mit, drückt nach hinten; Mütze und Bommel schwingen nach. · Standarddauer 2 s · Gesicht dabei: `gluecklich` · wird zur Haltung addiert · Aliase: `ruecken_reiben`, `scratch_back`, `sich_kratzen_am_baum`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.2, ≤ 3) | `1` | Geschwindigkeit (1 = normal) |
| `weite` | Zahl (≥ 0, ≤ 2) | `1` | wie weit er hin und her reibt (1 = normal) |
| `druck` | Zahl (≥ 0, ≤ 2) | `1` | wie stark er sich nach hinten lehnt |

#### `schulterzucken`

Zuckt mit den Schultern, Handflächen nach oben („keine Ahnung“). · Standarddauer 1.3 s · Gesicht dabei: `verwirrt` · Aliase: `shrug`

_keine Parameter_

#### `sechs_sieben`

Wackelt mit beiden offenen Händen abwechselnd auf und ab, als wöge er etwas ab (der „6-7“-Witz). · Standarddauer 1.6 s · Gesicht dabei: `grinsen` · Aliase: `six_seven`, `waage`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.3, ≤ 4) | `1.6` | Wackler pro Sekunde |

#### `spaehen`

Hält die Hand über die Augen und späht in die Ferne. · Standarddauer 2.2 s · Gesicht dabei: `nachdenklich` · Aliase: `look_out`, `ausschau`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |

#### `stab_wirbeln`

Hält beide Arme nach vorn und kreist mit den Händen – mit einem Stab, dessen „wirbel“ > 0 ist, wirbelt er wie ein Propeller. · Standarddauer 1.6 s · Gesicht dabei: `entschlossen` · Aliase: `spin_staff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |
| `tempo` | Zahl (≥ 0.3, ≤ 6) | `2.4` | Runden pro Sekunde |

#### `steigen`

Bäumt sich auf (Körper „einhorn“): stellt sich auf die Hinterbeine, die Vorderbeine strampeln in der Luft – „Hüü!“ (gut beim Erscheinen oder vor dem Losgaloppieren). · Standarddauer 1.5 s · Aliase: `aufbaeumen`, `rear_up`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `steil` | Zahl (≥ 0.1, ≤ 1) | `0.55` | wie steil (1 = senkrecht) |

#### `stemmen`

Stemmt etwas Riesiges hoch über den Kopf (Bus, Auto, Felsblock): Beine breit, beide Arme senkrecht nach oben und etwas gestreckt (die Hände liegen dann knapp über dem Kopf – Unterkante des Gehobenen genau dort hinlegen); mit „stoss“ drückt er es in den ersten 0.4 s aus leichter Hocke hoch (Hände steigen ≈ 10 cm – das Requisit mit „bewegen“, „verlauf“: "raus" gleich lang mitgehen lassen), danach hält er es, auf Wunsch mit Zittern. · Standarddauer 2 s · Aliase: `hochstemmen`, `ueber_kopf_stemmen`, `lift_overhead`, `gewicht_heben`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `start` | `oben` \\| `unten` | `oben` | oben = Arme sind schon im ersten Bild oben (Hook: Bus schon über dem Kopf); unten = hebt die Arme in 0.5 s hoch |
| `stoss` | true/false | `true` | nur bei start "oben": beginnt in leichter Hocke und drückt in 0.4 s hoch (Hände +10 cm, Verlauf „raus“) |
| `zittern` | Zahl (≥ 0, ≤ 1) | `0.2` | Zittern vor Anstrengung in Beinen und Kopf (0 = mühelos; die Hände bleiben ruhig) |

#### `strecken`

Streckt sich: Arme gerade hoch, auf Zehenspitzen, ein bisschen nach links und rechts. · Standarddauer 2 s · Gesicht dabei: `erleichtert` · Aliase: `stretch`, `recken`

_keine Parameter_

#### `streicheln`

Streichelt/krault (Tier, Möbel-Haustier): beugt sich hin, die Hand streicht hin und her, schaut hin. · Standarddauer 2.2 s · Gesicht dabei: `freude` · Aliase: `pet`, `kraulen`, `stroke`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` | Ziel |  | wen/was (schaut hin) |
| `hoehe` | `tief` \\| `mittel` \\| `hoch` | `tief` | tief = Hund/Katze am Boden, mittel = Tischhöhe/Kühlschranktür, hoch = Kopfhöhe |
| `hand` | `rechts` \\| `links` \\| `beide` | `rechts` | welche Hand |
| `tempo` | Zahl (≥ 0.25, ≤ 4) | `1` | Geschwindigkeit der Bewegung (1 = normal) |

#### `stupsen`

Senkt den Kopf und stupst sanft mit Nase oder Stirn nach vorn, ein paar Mal hintereinander, und reibt den Kopf leicht hin und her (Tiere; der Wolkenstier senkt dabei den ganzen Hals – ein Kind kann ihm dann die Nase streicheln). · Standarddauer 2 s · Aliase: `anstupsen`, `nuzzle`, `nasenstups`, `kopfstups`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `anzahl` | ganze Zahl (≥ 1, ≤ 6) | `2` | wie oft gestupst wird |
| `tief` | Zahl (≥ 0, ≤ 1) | `0.6` | wie tief der Kopf sinkt (Wolkenstier: 0.6 = Nase auf Kinderkopfhöhe) |

#### `tanzen`

Tanzt im Takt: Hüfte, Arme und Beine wippen. · Standarddauer 3 s · Gesicht dabei: `freude` · Aliase: `dance`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `stil` | `disco` \\| `huepfen` \\| `wackeln` | `disco` |  |
| `tempo` | Zahl (≥ 0.25, ≤ 4) | `1` | Geschwindigkeit der Bewegung (1 = normal) |

#### `telefonieren`

Hält die Hand (mit Handy) ans Ohr und redet. · Standarddauer 2.5 s · Mund bewegt sich · Aliase: `phone`, `anrufen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |

#### `traene_kullert`

Eine einzelne glänzende Träne quillt unter einem Auge hervor, kullert langsam die Wange hinunter (nasse Spur) und tropft am Kinn ab; der Kopf sinkt leicht (Gesicht während der Geste: „traurig_traene“ – mit "ausdruck" an der Aktion dauerhaft ein anderes). Nur Körper „mensch“; für Großaufnahmen. · Standarddauer 2.8 s · Gesicht dabei: `traurig_traene` · wird zur Haltung addiert · Aliase: `einzelne_traene`, `traene_rollt`, `tear_roll`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `seite` | `rechts` \\| `links` | `rechts` | unter welchem Auge: rechts = rechtes Auge der Figur (im Bild links, wenn sie zur Kamera schaut) |
| `kopf_senken` | Zahl (≥ 0, ≤ 1) | `0.5` | wie weit der Kopf dabei sinkt (0 = gar nicht) |

#### `treiben`

Schwerelos treiben (nur die Haltung): Arme und Beine schweben locker, der Körper taumelt sanft – für Figuren, die schon in der Luft sind. · Standarddauer 4 s · Aliase: `drift`, `schwerelos`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `taumeln` | Zahl (≥ 0, ≤ 1) | `0.5` |  |

#### `treten`

Tritt mit einem Bein kräftig nach vorn (Ball, Dose, Luft) – Arme zum Ausbalancieren. · Standarddauer 0.9 s · Gesicht dabei: `entschlossen` · Aliase: `kick`, `kicken`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `bein` | `rechts` \\| `links` | `rechts` |  |
| `staerke` | Zahl (≥ 0.3, ≤ 1.5) | `1` |  |

#### `trinken`

Trinkt: Hand (mit Becher/Flasche) zum Mund, Kopf in den Nacken. · Standarddauer 2 s · Aliase: `drink`, `schluerfen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |

#### `tuer_oeffnen`

Öffnet eine Tür (pantomimisch): greift nach vorn zur Klinke und zieht die Tür zur Seite auf. · Standarddauer 1.4 s · Aliase: `open_door`, `oeffnen_geste`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` | Ziel |  | die Tür (schaut hin) |
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |

#### `ueber_kopf_tragen`

Trägt etwas Großes hoch über dem Kopf: beide Arme senkrecht nach oben und etwas gestreckt (die Hände liegen knapp über dem Kopf wie bei „stemmen“), Beine bleiben frei – zusammen mit „gehen_zu“ (z. B. die Riesensäge mit "an": "max.haende" davontragen). · Standarddauer 3 s · Aliase: `hoch_tragen`, `carry_overhead`

_keine Parameter_

#### `uhr_druecken`

Hält eine Taschenuhr (vorher „halten“ in derselben Hand) vor die Brust, schaut drauf und drückt mit dem Daumen auf die Krone – „Klick!“; mit „hoch“ vors Gesicht (Nahaufnahme). · Standarddauer 1.2 s · Aliase: `taschenuhr_druecken`, `uhr_klicken`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |
| `anzahl` | ganze Zahl (≥ 1, ≤ 6) | `1` | wie oft gedrückt wird |
| `hoch` | true/false | `false` | Uhr hoch vors Gesicht halten statt vor die Brust |

#### `umarmen`

Umarmt eine Figur (beide sollten ganz nah voreinander stehen, ca. 0.6 m). · Standarddauer 2 s · Gesicht dabei: `freude` · Aliase: `hug`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` | Ziel |  | wen (Figur) – schaut dabei hin |

#### `umschauen`

Schaut sich suchend nach links und rechts um (Kopf und Oberkörper). · Standarddauer 2.4 s · wird zur Haltung addiert · Aliase: `look_around`, `suchen`

_keine Parameter_

#### `verbeugen`

Verbeugt sich tief (Danke, Applaus, Begrüßung). · Standarddauer 1.6 s · Gesicht dabei: `stolz` · Aliase: `bow`, `verneigen`, `diener`

_keine Parameter_

#### `verbeugen_tief`

tiefe Verbeugung mit einstellbarer Tiefe; bleibt unten, bis die Aktion endet (haende: wo die Hände sind) · Standarddauer 1.6 s · Aliase: `deep_bow`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tiefe` | Zahl (≥ 0, ≤ 2.4) | `0.95` | Oberkörper (rad) |
| `nicken` | Zahl (≥ -1.6, ≤ 1.2) | `0.15` | Kopf (rad) |
| `drehen` | Zahl (≥ -1.2, ≤ 1.2) | `0` | Kopf zur Seite (rad) |
| `haende` | `seite` \\| `deckel` \\| `boden` \\| `ruecken` \\| `schale` \\| `tablett` \\| `stups` | `seite` | wo die Hände sind |
| `zittern` | Zahl (≥ 0, ≤ 1) | `0` | zittern |

#### `verjuengen`

Figur wird mit einem goldenen Wirbel wieder jung: von „ab“ (Standard 1) bis „stufe“ (Standard 0); „dauer“/„bis“ = Dauer der Verwandlung, danach bleibt die Stufe bis zum Szenenende. · Standarddauer 1.6 s · Aliase: `juenger_werden`, `rejuvenate`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `stufe` | Zahl (≥ 0, ≤ 1) | `0` | Zielstufe (0 = jung · 0.25 graue Strähne · 0.5 grauer Bart · 0.75 alter Mann · 1 uralter Opa mit Stock) |
| `ab` | Zahl (≥ 0, ≤ 1) | `1` | Startstufe |
| `schimmer` | true/false | `true` | goldener Glitzer und Schein während der Verwandlung |
| `schritte` | ganze Zahl (≥ 0, ≤ 12) | `0` | 0 = fließend; n = in n Rucken („mit jedem Schritt älter“) |
| `stock` | true/false | `true` | Gehstock in der rechten Hand ab Stufe ≈ 0.85 |

#### `warten`

Steht entspannt und schaut sich etwas um (macht sonst nichts). · Standarddauer 2 s · wird zur Haltung addiert · Aliase: `idle`, `stehen_bleiben`

_keine Parameter_

#### `wedeln`

Wedelt (Hund/Katze: Schwanz, Kühlschrank: Tür, Lampe/Toaster: Kabel; Menschen wackeln mit dem Po). · Standarddauer 2 s · Gesicht dabei: `freude` · Aliase: `wag`, `schwanzwedeln`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.25, ≤ 4) | `1` | Geschwindigkeit der Bewegung (1 = normal) |

#### `weinen`

Weint: Hände vors Gesicht, Schultern beben. · Standarddauer 2.5 s · Gesicht dabei: `weinen` · Aliase: `cry`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `haende_vors_gesicht` | true/false | `true` |  |

#### `welpenfreude`

Fröhliches Warten auf der Stelle (für Hund/Welpe): kleine Hüpfer auf den Vorderpfoten, Kopf schief, ab und zu eine Pfote hoch, Schwanz wedelt wild (Gesicht: „hecheln“) – beliebig lang. · Standarddauer 3 s · Gesicht dabei: `hecheln` · Aliase: `happy_idle`, `freudig_warten`, `herumhopsen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tempo` | Zahl (≥ 0.3, ≤ 3) | `1` | Geschwindigkeit (1 = normal) |

#### `winken`

Winkt mit einer Hand (oder beiden) über dem Kopf. · Standarddauer 1.6 s · Aliase: `wave`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` \\| `beide` | `rechts` | welche Hand |
| `tempo` | Zahl (≥ 0.25, ≤ 4) | `1` | Geschwindigkeit der Bewegung (1 = normal) |

#### `wolken_aufhellen`

Körper „wolkenstier“: Die Gewitterwolken werden in „uebergang“ Sekunden hell und weich (weiße Schönwetterwolke), die Blitze hören auf – wirkt, solange die Geste läuft (darum bis zum Ende der Szene laufen lassen, z. B. "bis": "S22"); andere Körper ändern sich nicht. · Standarddauer 4 s · Aliase: `beruhigen_wolken`, `aufhellen`, `calm_clouds`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `uebergang` | Zahl (≥ 0.1, ≤ 10) | `1.5` | so lange dauert das Aufhellen (s) |

#### `zappeln`

Zappelt/verlagert das Gewicht hin und her (Leerlauf, nervös, aufgeregt). · Standarddauer 2.5 s · wird zur Haltung addiert · Aliase: `fidget`, `gewicht_verlagern`

_keine Parameter_

#### `zeichnen`

Zeichnet in ein Skizzenbuch: eine Hand hält das Buch schräg vor die Brust (vorher „halten“ mit dieser Hand), die andere Hand (mit Stift) zeichnet in kleinen schnellen Strichen, Kopf gesenkt (Gesicht: „konzentriert“); „eifrig“ = große, schnelle Striche. Geht im Stehen und Sitzen. · Standarddauer 2.5 s · Gesicht dabei: `konzentriert` · Aliase: `malen`, `draw`, `skizzieren`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | Hand mit dem Stift (die andere hält das Buch) |
| `tempo` | Zahl (≥ 0.3, ≤ 3) | `1` | Geschwindigkeit der Striche (1 = normal) |
| `eifrig` | true/false | `false` | große, schnelle Striche (aufgeregt, „schnell, schnell!“) |

#### `zeigen`

Zeigt mit ausgestrecktem Arm auf ein Ziel (oder nach vorn) und schaut hin. · Standarddauer 1.5 s · Aliase: `point`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` | Ziel |  | worauf gezeigt wird (sonst nach vorn) |
| `hand` | `auto` \\| `rechts` \\| `links` | `auto` | auto = Hand auf der Seite des Ziels |

#### `zeitung_hoch`

Hält mit einer Hand eine Zeitung (vorher „halten“ mit dieser Hand) hoch vors Gesicht; die andere Hand bleibt frei. · Standarddauer 3 s · Aliase: `zeitung_vors_gesicht`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `links` \\| `rechts` | `links` | Hand mit der Zeitung |

#### `ziehen`

Zieht mit aller Kraft (an Seil, Leine, Tür): Arme nach vorn, weit zurückgelehnt. · Standarddauer 2 s · Gesicht dabei: `entschlossen` · Aliase: `pull`, `zerren`

_keine Parameter_

#### `zittern`

Zittert (vor Kälte oder Angst): schnelles Beben, Arme um den Körper geschlungen. · Standarddauer 2 s · Gesicht dabei: `frieren` · Aliase: `shiver`, `bibbern`, `tremble`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `staerke` | Zahl (≥ 0.2, ≤ 3) | `1` |  |
| `arme` | true/false | `true` | Arme um den Körper |

#### `zugreifen`

Streckt langsam einen (langen) Arm nach vorn, hält kurz still und zieht ihn ruckartig zu sich (Griff bei 60 % der Dauer). · Standarddauer 1.6 s · Gesicht dabei: `neutral` · Aliase: `grab`, `langer_griff`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hand` | `rechts` \\| `links` | `rechts` | welche Hand |
| `hoehe` | Zahl (≥ -1, ≤ 1) | `-0.2` | 0 = waagerecht, − = nach unten, + = nach oben |

### Zustände (Bewegung, Haltung, Requisiten)

#### `ablegen`

Stellt ein gehaltenes Requisit ab – auf einen Spot/Punkt oder vor sich auf den Boden. · Standarddauer 1 s · Aliase: `put_down`, `hinstellen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Ziel |  | Requisit-ID (muss gehalten werden) |
| `auf` | Ziel |  | Spot (z. B. Tisch) oder [x, y, z]; ohne = 0.5 m vor der Figur auf den Boden |

#### `aermel_zerren`

Ein Hund (welpe, kritzelhund, hund …) beißt in den Ärmel einer Person („ziel“) und zerrt in kräftigen Rucken – Vorderbeine gestemmt, Kopf hoch und schüttelnd, das Maul genau am Handgelenk; die Person bekommt „am_aermel_gezogen“ automatisch. Mit „nach“ läuft der Hund rückwärts voran und zieht die Person mit (die Person braucht dazu „mitgezogen_zu“ mit demselben Ziel und denselben von/bis). · Standarddauer 2.5 s · Aliase: `am_aermel_ziehen`, `sleeve_tug`, `aermel_beissen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | an wessen Ärmel (Figur, steht) |
| `hand` | `rechts` \\| `links` | `rechts` | welcher Ärmel (rechts = rechte Hand der Person) |
| `nach` | Ziel |  | wohin die Person gezogen wird (Spot/Punkt) – dann zieht der Hund sie mit; die Person braucht „mitgezogen_zu“ mit demselben Ziel und denselben von/bis |
| `staerke` | Zahl (≥ 0, ≤ 2) | `1` | wie heftig gezerrt wird (Rucke, Kopfschütteln) |
| `anlauf` | Zahl (≥ 0, ≤ 1.5) | `0.3` | Sekunden, in denen der Hund vom Startplatz an den Ärmel springt (0 = hält schon fest) |
| `abstand` | Zahl (≥ -0.4, ≤ 0.4) | `0` | Feinabstimmung: Hund steht so viel weiter weg (+) bzw. näher (−) (m) |
| `tempo` | Zahl (≥ 0.3, ≤ 4) | `1.5` | nur mit „nach“ ohne dauer/bis: Meter pro Sekunde (wie bei „mitgezogen_zu“) |

#### `aufheben`

Bückt sich bzw. greift und nimmt ein Requisit in die Hand (es muss in Reichweite sein, ca. 1 m). · Standarddauer 1 s · Aliase: `pick_up`, `nehmen_auf`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Ziel |  | Requisit-ID |
| `hand` | `auto` \\| `rechts` \\| `links` \\| `beide` | `auto` |  |

#### `aufstehen`

Steht auf (aus dem Sitzen oder Liegen) und macht einen kleinen Schritt nach vorn. · Standarddauer 0.8 s · Aliase: `stand_up`, `aufwachen`

_keine Parameter_

#### `ausrutschen`

Rutscht aus (Bananenschale, Eis): Beine fliegen nach vorn hoch, landet auf dem Rücken und bleibt liegen, bis „aufstehen“. · Standarddauer 1.1 s · Aliase: `slip`, `ausgerutscht`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `rutschen` | Zahl (≥ 0, ≤ 4) | `0.6` | so weit rutscht die Figur nach vorn (m) |

#### `blitzschritt`

Rast in Sekundenbruchteilen zum Ziel (Oberkörper weit vorgebeugt, Arme nach hinten), bremst hart ab und steht. Auch von Dach zu Dach („hoehe“ = Höhe der Füße am Ziel). Tipp: dazu „anime_tempolinien“ und danach „anime_schlag“. · Aliase: `dash`, `anime_dash`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin: Spot, Figur, Requisit oder [x, y, z] |
| `hoehe` | Zahl (≥ -20, ≤ 200) |  | Höhe der Füße am Ziel (m); Standard: Höhe des Ziels bzw. jetzige Höhe |
| `bogen` | Zahl (≥ 0, ≤ 30) | `0.15` | Bogenhöhe unterwegs (m) |
| `abstand` | Zahl (≥ 0, ≤ 10) | `0` | so weit vor dem Ziel anhalten (m) |
| `blick` | Zahl (≥ -360, ≤ 360) |  | Blickrichtung danach in Grad (0 = zur Kamera); Standard: zum Ziel |

#### `drehen`

Dreht sich auf der Stelle: zu einer Richtung (Grad), zu einem Ziel („zu“) oder um einen Winkel („um“). · Standarddauer 0.5 s · Aliase: `turn`, `umdrehen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `richtung` | Grad / "kamera" / Ziel |  | Zielrichtung in Grad (0 = zur Kamera) oder "kamera" |
| `zu` | Ziel |  | dreht sich zu diesem Ziel |
| `um` | Grad (≥ -720, ≤ 720) |  | relativ: + = nach links (gegen den Uhrzeigersinn von oben) |

#### `erscheinen`

Taucht mit „Plopp“ auf (wächst aus dem Nichts, optional mit Rauchwölkchen). Figur vorher in der Szene mit "sichtbar": false. · Standarddauer 0.45 s · Aliase: `appear`, `auftauchen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `puff` | true/false | `true` | Rauchwölkchen dazu |

#### `fliegen_zu`

Fliegt in einem Bogen zu einem Ziel (auch in die Höhe): Vögel/Enten flattern, Superhelden fliegen waagrecht mit ausgestrecktem Arm („stil“). · Aliase: `fly`, `fly_to`, `fliegen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin: Spot, Figur, Requisit oder [x, y, z] |
| `hoehe` | Zahl (≥ -10, ≤ 300) |  | Höhe der Füße am Ende (m); Standard: Höhe des Ziels |
| `bogen` | Zahl (≥ 0, ≤ 50) | `1.2` | wie hoch der Bogen über der Strecke ist (m) |
| `tempo` | Zahl (≥ 0.3, ≤ 40) | `3.2` | Meter pro Sekunde (nur ohne dauer/bis) |
| `stil` | `flattern` \\| `superheld` | `flattern` |  |

#### `geben`

Gibt ein gehaltenes Requisit einer anderen Figur (die streckt automatisch die Hand aus). Beide sollten ca. 1 m voreinander stehen. · Standarddauer 1.3 s · Aliase: `give`, `uebergeben`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Ziel |  | Requisit-ID (muss gehalten werden) |
| `an` **(Pflicht)** | Ziel |  | Figur, die es bekommt |

#### `gehen_zu`

Geht zu einem Ziel (dreht sich vorher hin). Ohne dauer/bis ergibt sich die Zeit aus Weg und Tempo. · Aliase: `walk_to`, `gehen`, `laufen_zu`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin: Spot, Figur, Requisit oder [x, y, z] |
| `tempo` | Zahl (≥ 0.3, ≤ 9) | `1.4` | Meter pro Sekunde (nur ohne dauer/bis) |
| `weg` | Liste |  | Zwischenpunkte (Spots/Punkte) auf dem Weg |
| `abstand` | Zahl (≥ 0, ≤ 5) |  | bleibt so weit vor dem Ziel stehen (Standard: 1.25 m vor Figuren – Kinder 1.0 m –, 0.55 m vor Requisiten, 0 bei Spots; Umarmen: 0.6) |
| `ende_richtung` | Grad / "kamera" / Ziel |  | Blickrichtung am Ende: Grad, "kamera" oder Ziel (Standard: zum Ziel bzw. Spot-Richtung) |

#### `gleiten_zu`

Gleitet auf Schlittschuhen (Eis) zu einem Ziel: weite seitliche Abstöße, Arme schwingen, vorgebeugt. · Aliase: `skate`, `skate_to`, `schlittschuh`, `schlittern`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin: Spot, Figur, Requisit oder [x, y, z] |
| `tempo` | Zahl (≥ 0.2, ≤ 9) | `2.4` | Meter pro Sekunde (nur ohne dauer/bis) |
| `weg` | Liste |  | Zwischenpunkte (Spots/Punkte) auf dem Weg |
| `abstand` | Zahl (≥ 0, ≤ 5) |  | bleibt so weit vor dem Ziel stehen (Standard wie gehen_zu) |
| `ende_richtung` | Grad / "kamera" / Ziel |  | Blickrichtung am Ende: Grad, "kamera" oder Ziel |

#### `halten`

Hat ein Requisit sofort in der Hand (ohne Aufheben-Bewegung). · Standarddauer 0 s · Aliase: `hold`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Ziel |  | Requisit-ID |
| `hand` | `auto` \\| `rechts` \\| `links` \\| `beide` | `auto` |  |

#### `hinlegen`

Legt sich hin (auf den Rücken) – auf einen Liege-Spot (Bett, Sofa) oder auf den Boden. · Standarddauer 1.2 s · Aliase: `lie_down`, `legen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `spot` | Ziel |  | Liege-Spot des Orts (Art „liegen“); ohne = auf den Boden |

#### `hinsetzen`

Setzt sich auf einen Sitz-Spot (Sofa, Stuhl …) oder ohne Spot auf den Boden. Steht die Figur weit weg, vorher gehen_zu. · Standarddauer 0.8 s · Aliase: `sit`, `sit_down`, `setzen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `spot` | Ziel |  | Sitz-Spot des Orts (Art „sitzen“); ohne = auf den Boden |

#### `huepfen_zu`

Hüpft in großen Sprüngen zu einem Ziel (wie ein Hase, Känguru oder Möbel-Haustier). · Aliase: `hop_to`, `hoppeln`, `springen_zu`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin: Spot, Figur, Requisit oder [x, y, z] |
| `hoehe` | Zahl (≥ 0.05, ≤ 3) | `0.3` | Höhe jedes Hüpfers (m) |
| `weite` | Zahl (≥ 0.1, ≤ 4) | `0.6` | Weite jedes Hüpfers (m) |
| `tempo` | Zahl (≥ 0.5, ≤ 5) | `2` | Hüpfer pro Sekunde |
| `abstand` | Zahl (≥ 0, ≤ 5) |  |  |
| `ende_richtung` | Grad / "kamera" / Ziel |  |  |

#### `im_kreis_rennen`

Rennt im Kreis um einen Mittelpunkt (Tisch, Baum, Figur) – zu zweit mit Versatz ergibt das die klassische Verfolgungsjagd. · Standarddauer 3 s · Aliase: `run_in_circles`, `kreis_rennen`, `kreisen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | Mittelpunkt des Kreises |
| `radius` | Zahl (≥ 0.4, ≤ 20) | `1.6` |  |
| `runden` | Zahl (≥ 0.25, ≤ 20) |  | Anzahl Runden (sonst aus Tempo und Dauer) |
| `tempo` | Zahl (≥ 0.5, ≤ 10) | `3.4` | Meter pro Sekunde |
| `drehsinn` | `links` \\| `rechts` | `links` | links = gegen den Uhrzeigersinn (von oben) |
| `versatz` | Grad (≥ -360, ≤ 360) |  | Startwinkel auf dem Kreis (Grad, 0 = +Z-Seite); Standard: von der aktuellen Position aus |

#### `in_die_arme`

Ein Tier (oder kleines Kind) springt einer stehenden Figur in die Arme und wird gehalten – Wange an Wange, schaut zur Kamera; die Figur hebt die Arme und bekommt „im_arm_halten“ automatisch. Gilt bis „bis“/„dauer“ (Standard 3.5 s); die haltende Figur bewegt sich solange nicht. · Standarddauer 3.5 s · Aliase: `auf_den_arm`, `jump_into_arms`, `in_die_arme_springen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wer hält (Figur, steht still) |
| `seite` | `links` \\| `rechts` | `links` | auf welcher Seite der haltenden Figur der Kopf des Tiers ist (links = im Bild rechts, wenn sie zur Kamera schaut) |
| `sprung` | Zahl (≥ 0.25, ≤ 1.5) | `0.55` | Flugzeit des Sprungs (s) |
| `hoehe` | Zahl (≥ -0.6, ≤ 0.6) | `0` | im Arm höher/tiefer (m) |
| `abstand` | Zahl (≥ -0.3, ≤ 0.6) | `0` | weiter vor/zurück (m) |
| `kuscheln` | true/false | `true` | die haltende Figur schmiegt den Kopf an und wiegt sanft |

#### `jagen`

Jagt hinter jemandem/etwas her: rennt mit nach vorn greifenden Armen (Ziel = wo der Gejagte hinläuft; Figur als Ziel: hält knapp dahinter an). · Aliase: `chase`, `chase_to`, `hinterher`, `verfolgen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin: Spot, Figur, Requisit oder [x, y, z] |
| `tempo` | Zahl (≥ 0.2, ≤ 10) | `3.8` | Meter pro Sekunde (nur ohne dauer/bis) |
| `weg` | Liste |  | Zwischenpunkte (Spots/Punkte) auf dem Weg |
| `abstand` | Zahl (≥ 0, ≤ 5) |  | bleibt so weit vor dem Ziel stehen (Standard wie gehen_zu) |
| `ende_richtung` | Grad / "kamera" / Ziel |  | Blickrichtung am Ende: Grad, "kamera" oder Ziel |

#### `knien`

Geht auf die Knie (mit „fallen“: lässt sich auf die Knie fallen, federt nach) und bleibt dort bis „bis“; mit „aufstehen“ (Standard) steht er am Ende wieder auf. „aufrecht“ = Oberkörper aufrecht, „fersensitz“ = sitzt auf den Fersen (z. B. zum Zeichnen auf dem Gehweg). Gesten wie zeichnen, arme_ausbreiten, winken gehen dabei weiter. Nur für Menschen. · Standarddauer 2.5 s · Aliase: `hinknien`, `auf_die_knie`, `kneel`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `art` | `aufrecht` \\| `fersensitz` | `aufrecht` | aufrecht knien oder auf den Fersen sitzen |
| `fallen` | true/false | `false` | lässt sich schnell auf die Knie fallen (vor Freude/Verzweiflung), federt kurz nach |
| `aufstehen` | true/false | `true` | steht in den letzten 0.45 s wieder auf (false: bleibt bis zum Ende knien – dann „bis“ ans Szenenende legen) |
| `runter` | Zahl (≥ 0, ≤ 2) | `0.45` | Sekunden, bis er unten ist (mit „fallen“ höchstens 0.25; 0 = kniet schon ab „von“, z. B. im ersten Bild eines Folgeteils) |

#### `landen`

Kommt aus der Luft herunter und landet (sanft oder „plumps“) – am Boden, auf einem Spot oder im Wasser (Spot im Becken oder „wasser“: mit Platsch). · Aliase: `land`, `herunterfallen`, `runterkommen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` | Ziel |  | wo (Spot/Punkt; sonst senkrecht nach unten) |
| `hoehe` | Zahl (≥ -20, ≤ 200) |  | Landehöhe der Füße (m); Standard: Höhe des Ziels bzw. 0 |
| `wasser` | Zahl (≥ -20, ≤ 50) |  | landet im Wasser mit dieser Oberflächenhöhe (steht danach bis zur Brust im Wasser) |
| `art` | `sanft` \\| `plumps` | `sanft` | sanft = schwebt herunter, plumps = fällt und federt |

#### `mitgezogen_zu`

Wird am Ärmel zu einem Ziel gezogen: stolpert vorgebeugt mit kleinen schnellen Schritten hinterher, der Arm zeigt nach vorn unten zum Zieher, der andere Arm rudert – zusammen mit „aermel_zerren“ des Hundes (dort „nach“ = dasselbe Ziel, dieselben von/bis). · Aliase: `hinterhergezogen_zu`, `pulled_to`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin (Spot oder [x, y, z]) – gleich wie „nach“ beim Hund |
| `hand` | `rechts` \\| `links` | `rechts` | welcher Arm gezogen wird (wie „hand“ beim Hund) |
| `tempo` | Zahl (≥ 0.3, ≤ 4) | `1.5` | Meter pro Sekunde (nur ohne dauer/bis; gleich wie beim Hund) |
| `staerke` | Zahl (≥ 0, ≤ 2) | `1` | Stärke der Rucke |

#### `paddeln_zu`

Paddelt aufrecht (Hundepaddeln, Wassertreten) zu einem Ziel – im Wasser („wasser“) oder mitten durch die Luft („hoehe“, z. B. nach „schweben“). Ohne Ortswechsel: Ziel = eigener Platz. · Aliase: `paddle`, `paddle_to`, `hundepaddeln`, `paddeln`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin: Spot, Figur, Requisit oder [x, y, z] |
| `tempo` | Zahl (≥ 0.2, ≤ 4) | `0.9` | Meter pro Sekunde (nur ohne dauer/bis) |
| `weg` | Liste |  | Zwischenpunkte (Spots/Punkte) auf dem Weg |
| `abstand` | Zahl (≥ 0, ≤ 5) |  | bleibt so weit vor dem Ziel stehen (Standard wie gehen_zu) |
| `ende_richtung` | Grad / "kamera" / Ziel |  | Blickrichtung am Ende: Grad, "kamera" oder Ziel |
| `wasser` | Zahl (≥ -20, ≤ 50) |  | Höhe der Wasseroberfläche (m). Standard: die zuletzt benutzte; Ziel im Becken (y < −0.2) → −0.12 (Freibad); sonst Höhe des Ziels (Teich 0.03) |
| `hoehe` | Zahl (≥ -20, ≤ 200) |  | in der Luft: Höhe der Füße über dem Boden am Ende (m); Standard: bleibt auf der aktuellen Höhe |

#### `platzieren`

Setzt die Figur sofort an einen anderen Ort/Richtung/Haltung (für Anschlüsse zwischen Einstellungen). · Standarddauer 0 s · Aliase: `teleport`, `setzen_auf`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `spot` | Ziel |  | Spot oder [x, y, z] |
| `richtung` | Grad / "kamera" / Ziel |  |  |
| `haltung` | `stehen` \\| `sitzen` \\| `liegen` |  |  |

#### `rennen_zu`

Rennt zu einem Ziel (vorgebeugt, große Schritte). · Aliase: `run`, `run_to`, `rennen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin: Spot, Figur, Requisit oder [x, y, z] |
| `tempo` | Zahl (≥ 0.3, ≤ 9) | `3.6` | Meter pro Sekunde (nur ohne dauer/bis) |
| `weg` | Liste |  | Zwischenpunkte (Spots/Punkte) auf dem Weg |
| `abstand` | Zahl (≥ 0, ≤ 5) |  | bleibt so weit vor dem Ziel stehen (Standard: 1.25 m vor Figuren – Kinder 1.0 m –, 0.55 m vor Requisiten, 0 bei Spots; Umarmen: 0.6) |
| `ende_richtung` | Grad / "kamera" / Ziel |  | Blickrichtung am Ende: Grad, "kamera" oder Ziel (Standard: zum Ziel bzw. Spot-Richtung) |

#### `rueckwaerts_zu`

Geht rückwärts zu einem Ziel: dreht dem Weg den Rücken zu und setzt die Füße rückwärts (nicht hinschauen!). · Aliase: `rueckwaerts_gehen_zu`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin: Spot, Figur, Requisit oder [x, y, z] |
| `tempo` | Zahl (≥ 0.2, ≤ 3) | `0.9` | Meter pro Sekunde (nur ohne dauer/bis) |
| `weg` | Liste |  | Zwischenpunkte (Spots/Punkte) auf dem Weg |
| `ende_richtung` | Grad / "kamera" / Ziel |  | Blickrichtung am Ende (Standard: weiter vom Weg weg) |

#### `rutschen_zu`

Rutscht steif wie eine Statue zu einem Ziel – ohne Schritte und ohne sich zu drehen (z. B. eine erstarrte Figur wird weggezogen), auf Wunsch mit kleinen Holper-Hüpfern. · Aliase: `starr_rutschen_zu`, `weggezogen_werden`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin: Spot, Figur, Requisit oder [x, y, z] |
| `tempo` | Zahl (≥ 0.2, ≤ 8) | `1.5` | Meter pro Sekunde (nur ohne dauer/bis) |
| `weg` | Liste |  | Zwischenpunkte (Spots/Punkte) auf dem Weg |
| `abstand` | Zahl (≥ 0, ≤ 3) | `0` | so viele Meter vor dem Ziel anhalten |
| `ende_richtung` | Grad / "kamera" / Ziel |  | Blickrichtung am Ende (Standard: bleibt wie am Anfang) |
| `huepfer` | ganze Zahl (≥ 0, ≤ 30) | `0` | kleine Holper-Hüpfer unterwegs |
| `huepfhoehe` | Zahl (≥ 0, ≤ 0.5) | `0.05` | Höhe der Holper-Hüpfer (m) |

#### `schleichen_zu`

Schleicht auf Zehenspitzen zu einem Ziel: geduckt, hohe Schritte, Hände vorn, schaut sich um. · Aliase: `tiptoe`, `tiptoe_to`, `sneak`, `schleichen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin: Spot, Figur, Requisit oder [x, y, z] |
| `tempo` | Zahl (≥ 0.2, ≤ 3) | `0.75` | Meter pro Sekunde (nur ohne dauer/bis) |
| `weg` | Liste |  | Zwischenpunkte (Spots/Punkte) auf dem Weg |
| `abstand` | Zahl (≥ 0, ≤ 5) |  | bleibt so weit vor dem Ziel stehen (Standard wie gehen_zu) |
| `ende_richtung` | Grad / "kamera" / Ziel |  | Blickrichtung am Ende: Grad, "kamera" oder Ziel |

#### `schweben`

Schwerelos: hebt langsam ab (auch im Sitzen), treibt in der Luft, dreht und taumelt sanft, Arme und Beine schweben. Danach schweben_zu, paddeln_zu oder landen. · Standarddauer 4 s · Aliase: `float`, `levitate`, `abheben`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ -10, ≤ 200) | `1.2` | so viele Meter steigt die Figur (0 = schwebt auf der Stelle) |
| `aufstieg` | Zahl (≥ 0.1, ≤ 30) | `1.6` | Sekunden für den Aufstieg |
| `drehen` | Zahl (≥ -360, ≤ 360) | `12` | langsame Drehung um sich selbst (Grad pro Sekunde, 0 = keine) |
| `taumeln` | Zahl (≥ 0, ≤ 1) | `0.45` | wie stark der Körper taumelt |
| `wippen` | Zahl (≥ 0, ≤ 1) | `0.07` | sanftes Auf und Ab (m) |

#### `schweben_zu`

Treibt schwerelos zu einem Ziel (wie eine Seifenblase), dabei Drehen, Taumeln, Wippen; „hoehe“ = Höhe am Ende. · Aliase: `float_to`, `drift_to`, `treiben_zu`, `davonschweben`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin: Spot, Figur, Requisit oder [x, y, z] |
| `hoehe` | Zahl (≥ -10, ≤ 300) |  | Höhe der Füße am Ende (m); Standard: Höhe des Ziels, bei Zielen am Boden die aktuelle Höhe |
| `tempo` | Zahl (≥ 0.1, ≤ 20) | `1` | Meter pro Sekunde (nur ohne dauer/bis) |
| `ausrichten` | true/false | `false` | true = dreht sich in Flugrichtung |
| `drehen` | Zahl (≥ -360, ≤ 360) | `12` | langsame Drehung um sich selbst (Grad pro Sekunde, 0 = keine) |
| `taumeln` | Zahl (≥ 0, ≤ 1) | `0.45` | wie stark der Körper taumelt |
| `wippen` | Zahl (≥ 0, ≤ 1) | `0.07` | sanftes Auf und Ab (m) |

#### `schwimmen_zu`

Schwimmt (Kraul) zu einem Ziel im Wasser: legt sich flach aufs Wasser, Arme kreisen, Beine strampeln; am Ziel wieder aufrecht (im Wasser stehend/paddelnd). · Aliase: `swim`, `swim_to`, `kraulen_zu`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin: Spot, Figur, Requisit oder [x, y, z] |
| `tempo` | Zahl (≥ 0.2, ≤ 4) | `1.1` | Meter pro Sekunde (nur ohne dauer/bis) |
| `weg` | Liste |  | Zwischenpunkte (Spots/Punkte) auf dem Weg |
| `abstand` | Zahl (≥ 0, ≤ 5) |  | bleibt so weit vor dem Ziel stehen (Standard wie gehen_zu) |
| `ende_richtung` | Grad / "kamera" / Ziel |  | Blickrichtung am Ende: Grad, "kamera" oder Ziel |
| `wasser` | Zahl (≥ -20, ≤ 50) |  | Höhe der Wasseroberfläche (m). Standard: die zuletzt benutzte; Ziel im Becken (y < −0.2) → −0.12 (Freibad); sonst Höhe des Ziels (Teich 0.03) |

#### `sofort_da`

Figur ist ab „von“ sofort sichtbar (kein Wachsen, kein Plopp; vorher "sichtbar": false) – Gegenstück zu „sofort_weg“. · Standarddauer 0.05 s · Aliase: `schlagartig_da`

_keine Parameter_

#### `sofort_weg`

Figur ist ab „von“ sofort unsichtbar (kein Schrumpfen, kein Plopp) – für unsichtbare Wechsel genau auf einem Schnitt. · Standarddauer 0.05 s · Aliase: `schlagartig_weg`

_keine Parameter_

#### `springen`

Springt in die Luft (auf der Stelle oder zu einem Ziel), Arme hoch. · Standarddauer 0.9 s · Aliase: `jump`, `huepfen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `hoehe` | Zahl (≥ 0.1, ≤ 6) | `0.7` | Sprunghöhe in Metern |
| `ziel` | Ziel |  | Landepunkt (sonst auf der Stelle) |

#### `umfallen`

Kippt um wie ein Brett (nach hinten oder vorn) und bleibt liegen, bis „aufstehen“. · Standarddauer 0.8 s · Aliase: `fall_over`, `hinfallen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `nach` | `hinten` \\| `vorne` | `hinten` |  |

#### `verschwinden`

Verschwindet mit „Plopp“ (schrumpft weg, optional mit Rauchwölkchen). · Standarddauer 0.35 s · Aliase: `disappear`, `weg`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `puff` | true/false | `true` |  |

#### `versinken`

Versinkt langsam (im Wasser, Treibsand, Schnee) – blubbernd, am Ende ragt nur noch eine Hand heraus oder die Figur ist weg. · Standarddauer 1.6 s · Aliase: `sink`, `untergehen`, `abtauchen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `tiefe` | Zahl (≥ 0.1, ≤ 6) | `1.8` | wie tief (m) |
| `weg` | true/false | `false` | am Ende unsichtbar |
| `arme` | true/false | `true` | Arme hoch beim Versinken |

#### `wachsen`

Wächst (oder schrumpft) auf das „faktor“-Fache der eigenen Größe und bleibt bis zum Szenenende so. Mit drei Rucken wie im Anime („rucke“). Soll die Figur von Anfang an riesig sein: dauer 0.05 beim Szenenstart. · Aliase: `grow`, `riesig_werden`, `schrumpfen_auf`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `faktor` | Zahl (≥ 0.05, ≤ 40) | `4` | Zielgröße (1 = normal) |
| `rucke` | ganze Zahl (≥ 1, ≤ 6) | `3` | in so vielen Rucken |

#### `weggeschleudert`

Wird getroffen und fliegt im Bogen rückwärts zum Ziel, überschlägt sich und schlägt auf. „art“ liegt = bleibt auf dem Rücken liegen, steht = fängt sich und landet in der Hocke. Beginn = Augenblick des Treffers. · Aliase: `knockback`, `blasted_away`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin: Spot, Figur, Requisit oder [x, y, z] |
| `bogen` | Zahl (≥ 0, ≤ 30) | `1.4` | Bogenhöhe (m) |
| `hoehe` | Zahl (≥ -30, ≤ 200) |  | Höhe der Füße am Ziel (m) |
| `drehungen` | Zahl (≥ 0, ≤ 8) | `1` | Überschläge |
| `art` | `liegt` \\| `steht` | `liegt` | liegt \| steht |

#### `werfen`

Wirft ein gehaltenes Requisit im Bogen zu einem Ziel; ist das Ziel eine Figur, fängt sie es. · Standarddauer 0.7 s · Aliase: `throw`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Ziel |  | Requisit-ID (muss gehalten werden) |
| `ziel` **(Pflicht)** | Ziel |  | wohin: Spot, Figur, Requisit oder [x, y, z] |
| `bogen` | Zahl (≥ 0, ≤ 10) | `1.2` | Bogenhöhe in Metern |

#### `zurueckrutschen`

Wird auf den Füßen nach hinten geschoben (Schallwelle, Block): tief in der Hocke, Arme vor dem Gesicht oder zum Bremsen am Boden, Blick bleibt vorn; Staub unter den Füßen. · Aliase: `slide_back`, `abbremsen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `ziel` **(Pflicht)** | Ziel |  | wohin: Spot, Figur, Requisit oder [x, y, z] |
| `arme` | `block` \\| `bremsen` | `block` | block = Arme gekreuzt vor dem Gesicht, bremsen = eine Hand am Boden |

#### `zuwerfen`

Wirft ein gehaltenes Requisit (Ball) im Bogen einer Figur zu, die hochspringt und es im höchsten Punkt fängt (Tiere mit dem Maul) – die Fängerin bekommt „fangsprung“ automatisch, das Requisit landet in ihrer Hand bzw. im Maul. · Standarddauer 0.8 s · Aliase: `ball_zuwerfen`, `throw_to`, `zum_fangen_werfen`

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `requisit` **(Pflicht)** | Ziel |  | Requisit-ID (muss gehalten werden) |
| `ziel` **(Pflicht)** | Ziel |  | wer fängt (Figur) |
| `bogen` | Zahl (≥ 0, ≤ 6) | `0.9` | Bogenhöhe des Wurfs (m) |
| `sprunghoehe` | Zahl (≥ 0, ≤ 2) |  | wie hoch die Fängerin springt (m; Standard: Tiere 0.3 × ihre Kopfhöhe + 0.15, Menschen 0.25) |
| `flug` | Zahl (≥ 0.35, ≤ 3) |  | Flugzeit des Balls in s (Standard aus der Entfernung) |

## Ausdrücke

Gesichtsausdrücke (weich überblendet, ≈ 0.22 s): in der Platzierung `"ausdruck": "freude"` oder als Aktion `{"wer": "mia", "ausdruck": "schock", "von": "S05"}`. Gesten wie `jubeln` bringen ihren eigenen Ausdruck mit (nur solange die Geste läuft).

| Ausdruck | Beschreibung | Aliase |
|---|---|---|
| `angst` | Angst: Kulleraugen mit kleinen Pupillen, Wellenmund, Schweißtropfen. | `scared`, `furcht` |
| `anime_augen_zu` | Augen ruhig geschlossen, ganz still (sammelt sich vor dem Kampf) – ohne „Zzz“. | `anime_eyes_closed` |
| `baff` | Völlig baff (übertriebenes Staunen): riesige Kulleraugen mit Glitzer, Brauen ganz oben, Mund weit offen wie ein großes „O“ – „Eine Riesenpizza?!“. | `mega_staunen`, `sprachlos`, `flabbergasted` |
| `besorgt` | Besorgt: große Augen, Brauen innen hoch, kleiner zitternder Mund, Schweißtropfen – etwas stimmt nicht (sucht etwas, das fehlt). | `worried`, `sorgenvoll` |
| `bissbereit` | Gleich wird abgebissen: Augen zu vor Vorfreude, Mund ganz weit und rund auf („Haaam!“). | `mund_auf`, `about_to_bite`, `happa` |
| `den_traenen_nah` | Den Tränen nah: große glitzernde Augen, Tränentropfen, Wellenmund. | `teary`, `gleich_weinen` |
| `ekel` | Ekel: Augen zusammengekniffen, Zunge raus, grünlich. | `disgust`, `igitt` |
| `entschlossen` | Entschlossen: Brauen tief, fester Blick mit Glitzer, kleines Lächeln. | `determined`, `mutig` |
| `entsetzt` | Entsetzt: starre Kulleraugen, blasses Gesicht, Schattenstriche. | `horrified`, `grusel` |
| `enttaeuscht` | Total enttäuscht, der Mund noch rund offen (gerade wollte er abbeißen): Augen halb zu und leer, Brauen schief, Schattenstriche – „Na toll …“ (für den Blick in die Kamera „blick“: "kamera" oder die Geste „anschauen“). | `disappointed`, `na_toll`, `enttaeuscht_mund_offen` |
| `erleichtert` | Erleichtert: Augen zu, kleines Lächeln, Schweißtropfen („Puh!“). | `relieved`, `puh` |
| `erschoepft` | Erschöpft: Augen fast zu, Augenringe, Mund offen, Schweiß. | `exhausted`, `fertig` |
| `fies` | Fieses Grinsen: Augen schmal, Brauen tief, breites Zähnegrinsen (hat einen Plan). | `evil`, `scheming`, `plan` |
| `frech` | Frech: zwinkert und streckt die Zunge raus. | `cheeky` |
| `freude` | Fröhlich, offenes Lächeln. | `happy`, `froh` |
| `frieren` | Friert: zugekniffene Augen, klappernde Zähne, blaues Gesicht. | `cold`, `freezing`, `kalt` |
| `gaehnen` | Gähnt: Augen zu, Mund weit offen, Tränchen. | `yawn` |
| `geheimnisvoll` | Geheimnisvoll: halb gesenkte Lider, eine Braue hoch, Blick zur Seite, wissendes schiefes Lächeln. | `mysterioes`, `wissend` |
| `gelangweilt` | Gelangweilt: Augen halb zu, Blick zur Seite, schiefer Mund. | `bored` |
| `genervt` | Genervt: Augen halb zu, schiefer Mund. | `annoyed` |
| `geruehrt` | Gerührt: große glänzende Augen mit Freudentränen, weiche Brauen, sanftes Lächeln, rote Wangen. | `freudentraenen`, `touched` |
| `grinsen` | Grinst schief und selbstzufrieden. | `grin`, `smirk` |
| `guetig` | Gütiges, warmes Lächeln: Augen zu sanften Bögen, weiche Brauen, rote Wangen (Opa, Uhrmacher). | `warmherzig`, `gutmuetig` |
| `hauchen_kraft` | Haucht mit aller Kraft: zugekniffene Augen, tiefe Brauen, dicke rote Backen, Kopf leicht rot. | `anstrengen`, `pressen`, `mit_aller_kraft` |
| `hecheln` | Fröhlich hechelnd (vor allem Hunde): Augen weit offen mit Glitzer, Maul offen, Zunge hängt heraus. | `panting`, `hechelnd` |
| `heiss` | Viel zu heiß: halb geschlossene Augen, Zunge raus, rot, Schweiß überall. | `hot`, `schwitzen` |
| `heulen` | Heult laut mit offenem Mund: traurige Brauen, Tränenbäche, Mund groß offen. | `wailing` |
| `hochnaesig` | Hochnäsig: Augen zu, Brauen hoch, schiefes Lächeln. | `snooty`, `eingebildet` |
| `idee` | Hat eine Idee: Augen auf, Lächeln, Glühbirne über dem Kopf. | `idea` |
| `jubel` | Überglücklich: Augen ^^, Mund ganz weit auf, knallrote Wangen. | `overjoyed`, `uebergluecklich` |
| `kichern` | Kichert verschmitzt: Augen ^^, kleiner offener Mund, rote Wangen. | `giggle` |
| `kinnlade` | Die Kinnlade fällt herunter: Kulleraugen mit winzigen Pupillen, Mund als langes „O“ (sprachlos). | `jaw_drop` |
| `ko` | K.o.: X-Augen, Wellenmund, Sterne kreisen. | `knocked_out` |
| `konzentriert` | Konzentriert: Augen schmal, Zungenspitze im Mundwinkel. | `focused` |
| `kuss` | Kussmund: Augen zu, gespitzte Lippen, Herzchen. | `kiss`, `kussmund` |
| `lachen` | Lacht herzhaft, Augen zu Bögen (^^), Mund weit offen. | `laugh` |
| `lecker` | Lecker: Augen ^^, Zunge leckt die Lippen, rote Wangen. | `yummy`, `hungrig` |
| `leer` | Starrt ausdruckslos (unheimlich): kleiner, runder, dunkler Mund wie beim Pfeifen, keine Wangen, Blick geradeaus. | `blank_stare` |
| `muede` | Müde: halb geschlossene Augen, flacher Mund. | `tired` |
| `nachdenklich` | Denkt nach: Blick nach oben zur Seite, schiefer Mund. | `thinking` |
| `neutral` | Ruhig, leichtes Lächeln (Standard). | – |
| `panik` | Panik: Kulleraugen, Mund weit auf, Schweiß, Schattenstriche, „!“. | `panic` |
| `peinlich` | Peinlich berührt: Blick weg, Wellenmund, knallrote Wangen mit Strichen, Schweiß. | `embarrassed`, `verlegen` |
| `pfeifen` | Pfeift: gespitzter kleiner Mund, Backen aufgeblasen, Augen offen. | `whistling` |
| `pfeifen_stark` | Pfeift mit ganzer Kraft: Brauen böse, gespitzter Mund, rote Backen. | `power_whistle` |
| `pusten` | Pustet: dicke Backen, spitzer Mund. | `blow`, `backen` |
| `rasend` | Rasend vor Wut: knallroter Kopf, Wutader, Zähne, „Wut“-Zeichen. | `furious`, `kocht` |
| `schaut_links` | Schaut deutlich nach links (vom Zuschauer aus), das ganze Gesicht wandert mit, Brauen leicht hoch, kleiner gerader Mund – sucht etwas. | `look_left` |
| `schaut_rechts` | Schaut deutlich nach rechts (vom Zuschauer aus), das ganze Gesicht wandert mit, Brauen leicht hoch, kleiner gerader Mund – sucht etwas. | `look_right` |
| `schlafen` | Schläft: Augen zu, kleiner offener Mund, „Zzz“. | `sleeping` |
| `schmollen` | Schmollt beleidigt: Blick zur Seite, Schnute, rote Wangen. | `pout`, `beleidigt` |
| `schock` | Schock: riesige Augen, winzige Pupillen, Mund weit auf, „!“. | `shock`, `schreck` |
| `schreien` | Schreit vor Wut: Brauen tief und schräg, Mund riesengroß offen, roter Kopf, „Wut“-Zeichen. | `wutschrei`, `yelling` |
| `schuechtern` | Schüchtern: Blick zur Seite nach unten, knallrote Wangen. | `shy` |
| `schwindelig` | Schwindelig: Spiralaugen, Wellenmund, Sterne kreisen. | `dizzy` |
| `skeptisch` | Skeptisch: eine Braue hoch, Augen schmal, schiefer Mund („Ja, klar …“). | `skeptical`, `misstrauisch` |
| `stern_augen` | Begeistert: Sternchenaugen, breites Lachen. | `star_eyes`, `begeistert` |
| `sternchenaugen` | Sternchenaugen mit offenem Staunemund – „Wahnsinn, will ich haben!“. | `starry_eyed`, `sterne_augen` |
| `stolz` | Stolz und zufrieden: Augen zu Bögen, breites Lächeln. | `proud` |
| `traenen_lachen` | Lacht Tränen: zugekniffene Augen, Riesenlachen, Tränentropfen. | `laugh_cry`, `traenen_lachend` |
| `traurig` | Traurig: Brauen innen hoch, Mundwinkel runter, Blick gesenkt. | `sad` |
| `traurig_traene` | Ganz traurig mit feuchten, glänzenden Augen: Brauen innen hoch, Blick gesenkt, zitternde Unterlippe (mit der Geste „traene_kullert“ rollt eine einzelne Träne). | `feuchte_augen`, `sad_tear` |
| `unschuldig` | Unschuldsmiene: große glitzernde Augen nach oben, winziges Lächeln („Ich war’s nicht!“). | `innocent` |
| `verliebt` | Verliebt: Herzaugen, rote Wangen, Herzchen über dem Kopf. | `in_love` |
| `vertraeumt` | Verträumt: Blick nach oben, sanftes Lächeln, Glitzer in den Augen. | `dreamy`, `schwaermen` |
| `verwirrt` | Verwirrt: eine Braue hoch, Wellenmund, „?“ über dem Kopf. | `confused` |
| `weinen` | Weint: zugekniffene Augen, Tränenbäche, offener Mund. | `cry` |
| `wow` | Staunt: große Augen, hochgezogene Brauen, Mund „O“. | `staunen`, `ueberrascht` |
| `wuetend` | Wütend: Brauen tief und schräg, Zähne zusammen, roter Kopf. | `angry`, `sauer` |
| `zahngrinsen` | Breites Grinsen mit allen Zähnen (zeigt die Zahnlücke). | `toothy_grin` |
| `zwinkern` | Zwinkert verschmitzt mit einem Auge. | `wink` |

## Figuren

Die Besetzung steht oben im Drehbuch: `"figuren": {"mia": {"alter": "kind", "haare": "zopf", …}}`. Felder je Körper:

### Körper `affe`

Klötzchen-Affe (Mensch-Gelenke, alle Kleider/Aktionen/Ausdrücke möglich): Fell, helle Gesichtsplatte, runde Ohren (2 oder 6), Schopf, Backenbart, schwingender Schwanz. Baby: alter "kind", groesse 0.7, unterteil "badehose". Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `alter` | `erwachsen` \\| `teen` \\| `kind` \\| `senior` \\| `kleinkind` | `erwachsen` | Körpergröße/Proportionen: erwachsen ≈ 1.95 m, teen ≈ 1.7 m, kind ≈ 1.4 m, kleinkind ≈ 1.1 m (großer Kopf), senior ≈ 1.85 m (graue Haare, wenn keine Haarfarbe angegeben) |
| `groesse` | Zahl (≥ 0.5, ≤ 1.6) | `1` | Skalierung (1 = normal) |
| `haut` | Farbe | `hell` | Hautfarbe: hell, mittel, gebraeunt, dunkel, sehr_dunkel, gelb oder #rrggbb |
| `haare` | Frisur-Name | `kurz` |  |
| `haarfarbe` | Farbe | (automatisch) | Haarfarbe (Standard: dunkelbraun, bei „senior“ hellgrau) |
| `oberteil` | Farbe | `blau` | Farbe von Shirt/Pulli |
| `aermel` | `kurz` \\| `lang` \\| `keine` | `kurz` | kurz, lang oder keine (ärmellos) |
| `motiv` | Motiv-Name | `keins` | Aufdruck vorne auf dem Oberteil |
| `motivfarbe` | Farbe | `weiss` |  |
| `motiv_text` | Text (≤ 3 Zeichen) |  | Buchstaben für Motiv „buchstabe“, z. B. "M" |
| `hose` | Farbe | `dunkelblau` |  |
| `schuhe` | Farbe | `weiss` |  |
| `augenfarbe` | Farbe | `#2b1d14` | Farbe von Augen und Mund-Linien |
| `extras` | Liste |  | Accessoires, z. B. ["brille","kappe"] |
| `extra_farbe` | Farbe | `rot` | Farbe der Accessoires (Mütze, Kappe, Schleife …) |
| `alterung` | Zahl (≥ 0, ≤ 1) |  | Alterung (Grundstufe in allen Szenen, für die Aktionen „altern“/„verjuengen“/„altersstufe“): 0 = wie besetzt · 0.25 graue Strähne · 0.5 grauer Bart · 0.75 alter Mann · 1 uralter Opa mit Rauschebart, Falten, krummem Rücken und Stock |
| `unterteil` | `hose` \\| `shorts` \\| `rock` \\| `kleid` \\| `latzhose` \\| `badehose` \\| `badeanzug` | `hose` | hose; shorts; rock (Farbe „hose“); kleid (Farbe „oberteil“); latzhose; badehose (Oberkörper frei, barfuß); badeanzug (Farbe „oberteil“, barfuß) |
| `beine` | Farbe |  | Farbe der Beine unter Rock/Shorts/Kleid (Standard: Hautfarbe; z. B. "weiss" = Strumpfhose) |
| `fell` | Farbe | `#b8732f` | Fellfarbe (Kopf, Arme, Ohren, Schwanz) |
| `gesicht` | Farbe | `#ffdcae` | helle Gesichtsplatte |
| `ohren` | ganze Zahl (≥ 2, ≤ 6) | `2` | Zahl der Ohren (6 = der falsche Affenkönig) |
| `schwanz` | true/false | `true` | Schwanz zeigen |
| `schopf` | true/false | `true` | Haarschopf (aus bei Mützen/Helmen) |
| `frisur` | Text (≤ 20 Zeichen) | `keine` | Menschen-Frisur statt Schopf, z. B. afro nach dem Blitz (dann schopf: false) |

| Alter | Höhe (m) | Augenhöhe (m) | Hüfte (m) | Kopf-Skala |
|---|---|---|---|---|
| `erwachsen` | 1.935 | 1.695 | 0.74 | 1 |
| `teen` | 1.726 | 1.498 | 0.644 | 0.95 |
| `kind` | 1.383 | 1.177 | 0.488 | 0.86 |
| `senior` | 1.851 | 1.611 | 0.696 | 1 |
| `kleinkind` | 1.116 | 0.929 | 0.37 | 0.78 |

### Körper `alt_kessel`

Alter Teekessel (0.8 m) mit Gesicht, der Oper singt: Deckel hüpft und Dampf kommt, wenn er singt oder die Arme hebt. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.2, ≤ 6) | `1` | Skalierung |
| `augenfarbe` | Farbe | `#2b1d14` | Augen und Mund |
| `farbe` | Farbe | `#c8553d` | Kessel |
| `gold` | true/false | `true` | goldene Naht |

### Körper `alt_rad`

Altes Fahrrad (1.35 m), schaut nach vorn: Gesicht auf dem Korb, Lenker wie Hörner, rostiger Rahmen, drehende Räder. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.2, ≤ 6) | `1` | Skalierung |
| `augenfarbe` | Farbe | `#2b1d14` | Augen und Mund |
| `farbe` | Farbe | `#3fa7a0` | Rahmen |
| `korb` | Farbe | `#d9a45a` | Korb |
| `gold` | true/false | `false` | goldene Naht |

### Körper `alt_schirm`

Alter Regenschirm (1.5 m) mit Gesicht: aufgespanntes Klötzchen-Dach als Hut, dicker Bauch, hüpft auf dem gebogenen Griff; roter Herz-Flicken; Arme hoch = Dach geht weit auf. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.2, ≤ 6) | `1` | Skalierung |
| `augenfarbe` | Farbe | `#2b1d14` | Augen und Mund |
| `farbe` | Farbe | `#3a6fc9` | Dach |
| `farbe2` | Farbe | `#f3e3b8` | zweite Farbe |
| `herz` | true/false | `true` | Herz-Flicken |
| `gold` | true/false | `false` | goldene Nähte |

### Körper `alt_stuhl`

Alter Holzstuhl (1.25 m) mit Gesicht auf der Lehne, der Witze erzählt. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.2, ≤ 6) | `1` | Skalierung |
| `augenfarbe` | Farbe | `#2b1d14` | Augen und Mund |
| `farbe` | Farbe | `#d08a3e` | Holz |
| `polster` | Farbe | `#4aa08a` | Polster |
| `gold` | true/false | `true` | goldene Naht am Bein |

### Körper `alt_tuer`

Alte Haustür mit Rahmen (1.5 × 2.5 m) und Gesicht im Holz (Türklopfer als Nase); Arme hoch oder „schwanz“ = sie schwingt auf und lässt alle herein. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.2, ≤ 6) | `1` | Skalierung |
| `augenfarbe` | Farbe | `#2b1d14` | Augen und Mund |
| `farbe` | Farbe | `#8a3f35` | Tür |
| `rahmen` | Farbe | `#e8dcc4` | Rahmen |
| `offen` | Zahl (≥ 0, ≤ 1) | `0` | 0 zu, 1 offen |

### Körper `alt_uhr`

Alte Standuhr (2.1 m) mit Gesicht auf dem Zifferblatt, schwingendem Pendel und Uhrzeigern als Armen; „riss“ = gesprungenes Glas, „gold“ = goldene Naht darüber. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.2, ≤ 6) | `1` | Skalierung |
| `augenfarbe` | Farbe | `#2b1d14` | Augen und Mund |
| `farbe` | Farbe | `#7a4a2c` | Holz |
| `riss` | true/false | `false` | Sprung im Gesicht |
| `gold` | true/false | `false` | goldene Naht |

### Körper `alt_waschmaschine`

Alte Waschmaschine (1.25 m) mit Gesicht, Bullauge, in dem Wäsche schleudert, Knöpfen und Schlauch-Armen; „glut“ = Bullauge glüht rot vor Wut. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.2, ≤ 6) | `1` | Skalierung |
| `augenfarbe` | Farbe | `#2b1d14` | Augen und Mund |
| `farbe` | Farbe | `#e9edf0` | Blech |
| `glut` | true/false | `false` | rotes Bullauge |
| `gold` | true/false | `false` | goldene Naht |

### Körper `anime_grollo`

Grollo der Berg (Anime-Duell): 4,5 m großer, sanfter Wächter aus sechseckigen Basaltsäulen mit Gipfel-Grat, kleinem Säulen-Kopf mit hellgrün leuchtenden Augen, dicken Säulen-Fäusten, Moos mit Blümchen und Vogelnest auf der rechten Schulter. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.3, ≤ 2) | `1` | Skalierung (1 = 4,5 m) |
| `stein` | Farbe | `#3b4049` | Basaltgrau |
| `moos` | Farbe | `#5f8f34` | Moosgrün |
| `leuchten` | Farbe | `#c8f56a` | Leuchtmoos: Augen und Fugen |

### Körper `asura`

Dreiköpfige, sechsarmige Sagenfigur (Mensch-Gelenke, alle Kleider/Aktionen/Ausdrücke möglich). Die Seitenköpfe haben eigene Ausdrücke („gesicht_rechts/gesicht_links“, „gleich“ = wie das mittlere Gesicht), die vier Zusatzarme folgen den Hauptarmen im Fächer. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `alter` | `erwachsen` \\| `teen` \\| `kind` \\| `senior` \\| `kleinkind` | `erwachsen` | Körpergröße/Proportionen: erwachsen ≈ 1.95 m, teen ≈ 1.7 m, kind ≈ 1.4 m, kleinkind ≈ 1.1 m (großer Kopf), senior ≈ 1.85 m (graue Haare, wenn keine Haarfarbe angegeben) |
| `groesse` | Zahl (≥ 0.5, ≤ 1.6) | `1` | Skalierung (1 = normal) |
| `haut` | Farbe | `hell` | Hautfarbe: hell, mittel, gebraeunt, dunkel, sehr_dunkel, gelb oder #rrggbb |
| `haare` | Frisur-Name | `kurz` |  |
| `haarfarbe` | Farbe | (automatisch) | Haarfarbe (Standard: dunkelbraun, bei „senior“ hellgrau) |
| `oberteil` | Farbe | `blau` | Farbe von Shirt/Pulli |
| `aermel` | `kurz` \\| `lang` \\| `keine` | `kurz` | kurz, lang oder keine (ärmellos) |
| `motiv` | Motiv-Name | `keins` | Aufdruck vorne auf dem Oberteil |
| `motivfarbe` | Farbe | `weiss` |  |
| `motiv_text` | Text (≤ 3 Zeichen) |  | Buchstaben für Motiv „buchstabe“, z. B. "M" |
| `hose` | Farbe | `dunkelblau` |  |
| `schuhe` | Farbe | `weiss` |  |
| `augenfarbe` | Farbe | `#2b1d14` | Farbe von Augen und Mund-Linien |
| `extras` | Liste |  | Accessoires, z. B. ["brille","kappe"] |
| `extra_farbe` | Farbe | `rot` | Farbe der Accessoires (Mütze, Kappe, Schleife …) |
| `alterung` | Zahl (≥ 0, ≤ 1) |  | Alterung (Grundstufe in allen Szenen, für die Aktionen „altern“/„verjuengen“/„altersstufe“): 0 = wie besetzt · 0.25 graue Strähne · 0.5 grauer Bart · 0.75 alter Mann · 1 uralter Opa mit Rauschebart, Falten, krummem Rücken und Stock |
| `unterteil` | `hose` \\| `shorts` \\| `rock` \\| `kleid` \\| `latzhose` \\| `badehose` \\| `badeanzug` | `hose` | hose; shorts; rock (Farbe „hose“); kleid (Farbe „oberteil“); latzhose; badehose (Oberkörper frei, barfuß); badeanzug (Farbe „oberteil“, barfuß) |
| `beine` | Farbe |  | Farbe der Beine unter Rock/Shorts/Kleid (Standard: Hautfarbe; z. B. "weiss" = Strumpfhose) |
| `gesicht_rechts` | Text | `gleich` | Ausdruck des Kopfs auf der rechten Körperseite (im Bild links) oder „gleich“ |
| `gesicht_links` | Text | `gleich` | Ausdruck des Kopfs auf der linken Körperseite (im Bild rechts) oder „gleich“ |
| `zusatzarme` | true/false | `true` | vier weitere Arme (false = nur zwei Arme) |

| Alter | Höhe (m) | Augenhöhe (m) | Hüfte (m) | Kopf-Skala |
|---|---|---|---|---|
| `erwachsen` | 1.935 | 1.695 | 0.74 | 1 |
| `teen` | 1.726 | 1.498 | 0.644 | 0.95 |
| `kind` | 1.383 | 1.177 | 0.488 | 0.86 |
| `senior` | 1.851 | 1.611 | 0.696 | 1 |
| `kleinkind` | 1.116 | 0.929 | 0.37 | 0.78 |

### Körper `ding_auto`

Sprechendes kleines Auto (Front zur Kamera, Gesicht auf der Front, Frontscheibe als Stirn, Arme mit Handschuhen). groesse 1.8 = echte Größe. „eis“ 0..1 = Scheibe vereist + Schnee auf dem Dach + Eiszapfen, „riss“ = Scheibe gesprungen, „decke“ = Abdeckung liegt auf der Scheibe. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#45c4d6` | Lack |
| `eis` | Zahl (≥ 0, ≤ 1) | `0` | Eis auf Scheibe, Schnee, Zapfen |
| `riss` | true/false | `false` | Scheibe gesprungen |
| `decke` | true/false | `false` | Abdeckung auf der Scheibe |
| `schild` | Text (≤ 8 Zeichen) | `BRRR 1` | „-“ = ohne; Nummernschild |

### Körper `ding_banane`

Sprechende Banane (steht als Sichel, 1.25 m), Gesicht vorne in der Mitte. „hut“ = Detektiv-Hut, „flecken“ 0..1 = reif mit braunen Punkten, „schwarz“ 0..1 = Schale dunkel (aus dem Kühlschrank), „mantel“ = Detektiv-Kragen. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#ffd62e` | Schale |
| `hut` | true/false | `false` | Detektiv-Hut |
| `hutfarbe` | Farbe | `#7a5230` | Farbe des Huts |
| `flecken` | Zahl (≥ 0, ≤ 1) | `0` | braune Punkte |
| `schwarz` | Zahl (≥ 0, ≤ 1) | `0` | dunkle Schale |
| `kragen` | true/false | `false` | hochgestellter Mantelkragen |

### Körper `ding_bleistift`

Doktor Bleistift: gelber Bleistift mit Spitze oben, Stirnspiegel und Radiergummi-Schuhen. „arzt“ = Stirnband mit Spiegel. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#ffc52e` | Lack |
| `arzt` | true/false | `true` | Stirnspiegel |

### Körper `ding_brot`

Toastbrot-Scheibe mit Gesicht; „alt“ = grauer Opa mit weißem Bart, buschigen Brauen, Brille und Krückstock (Brot aus dem Kühlschrank). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#f3d59b` | Krume |
| `kruste` | Farbe | `#b06a2c` | Kruste |
| `alt` | true/false | `false` | altbacken: Opa-Brot |

### Körper `ding_buerste`

Sprechende Zahnbürste (1.6 m), Borsten zeigen nach vorne über dem Gesicht; „krumm“ 0..1 = Borsten plattgedrückt nach außen, „keime“ = grüne Punkte kreisen. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#ff5fa2` | Griff |
| `borsten` | Farbe | `#ffffff` | Borsten |
| `krumm` | Zahl (≥ 0, ≤ 1) | `0` | verbogene Borsten |
| `keime` | true/false | `false` | grüne Keime |

### Körper `ding_ei`

Spiegelei mit Gesicht im Dotter, steht aufrecht; „kufen“ = Schlittschuhe. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `kufen` | true/false | `false` | Schlittschuhe |
| `farbe` | Farbe | `#ffc62e` | Dotter |

### Körper `ding_eiskern`

Frank, der kalte Fleck: frecher kleiner Eiswürfel mit Schlafmütze, Schneehaube und Eiszapfen. „muetze“ = Schlafmütze. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#8fd4ff` | Eis |
| `muetze` | true/false | `true` | Schlafmütze |
| `mfarbe` | Farbe | `#5b6fe0` | Farbe der Mütze |

### Körper `ding_feuerhelm`

Roter Feuerwehrhelm mit Gesicht, breiter Krempe, Kamm und gelbem Schild (ohne echtes Wappen). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#e0302a` | Helm |

### Körper `ding_flasche`

Flasche mit Gesicht: „form“ ketchup (rot, weiße Kappe), gel (durchsichtige Handgel-Flasche mit Pumpe), spray (Sprühkopf). „text“ = Etikett unter dem Gesicht. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `form` | `ketchup` \\| `gel` \\| `spray` | `ketchup` | Art der Flasche |
| `farbe` | Farbe | `#d9342b` | Farbe |
| `text` | Text (≤ 14 Zeichen) | `KETCHUP` | Etikett |

### Körper `ding_flusen`

Flusenmonster aus der Hosentasche: graue, wuschelige Kugel aus Fasern mit bunten Fädchen, Krümel und Kassenzettel-Schnipsel. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#8f96a8` | Flusen |

### Körper `ding_frucht`

Sprechendes Obst: Avocado, Kiwi, Apfel oder Tomate. „matsch“ 0..1 = zusammengesackt, braun, mit Pfütze (liegt „tot“ da). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `sorte` | `avocado` \\| `kiwi` \\| `apfel` \\| `tomate` | `avocado` | welche Frucht |
| `matsch` | Zahl (≥ 0, ≤ 1) | `0` | matschig |
| `farbe` | Farbe |  | eigene Farbe |
| `fliegen` | true/false | `false` | zwei Fliegen kreisen |

### Körper `ding_gamepad`

Spiel-Controller mit Gesicht, zwei Sticks als Ohren, bunte Knöpfe blinken. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#7a5cf0` | Gehäuse |

### Körper `ding_gummiring`

Gummiband mit Gesicht: breiter gespannter Ring. „breit“ 0–1 = Breite des Bandes. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#2f9be8` | Gummi |
| `breit` | Zahl (≥ 0, ≤ 1) | `1` | Breite |

### Körper `ding_handtuch`

Sprechendes Badetuch (1.3 m): weicher Frottee-Körper mit Umschlag, Streifen und Fransen. „flausch“ 0..1 = dicker weicher Rand (0 = platt und kratzig), „mantel“ = gelber Regenmantel mit Kapuze, „perlen“ = Wassertropfen perlen ab, „nass“ 0..1 = dunkler, vollgesogen. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#4fc3c8` | Frottee |
| `streifen` | Farbe | `#ffffff` | Streifen und Fransen |
| `flausch` | Zahl (≥ 0, ≤ 1) | `1` | wie flauschig der Rand ist |
| `mantel` | true/false | `false` | gelber Regenmantel |
| `mantelfarbe` | Farbe | `#ffd21f` | Farbe des Regenmantels |
| `perlen` | true/false | `false` | Wassertropfen auf der Oberfläche |
| `nass` | Zahl (≥ 0, ≤ 1) | `0` | vollgesogen (dunkler) |

### Körper `ding_handy`

Sprechendes Handy: Gesicht auf dem hellen Bildschirm, Arme, Beine. „wasser“ = Wasserstand hinter dem Glas (0..1, schwappt), „tropft“ = Tropfen fallen unten heraus, „pudel“ = Pudelfrisur (nach dem Föhn). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#2b2f3a` | Gehäuse |
| `schirm` | Farbe | `#bfeaff` | Bildschirmfarbe |
| `wasser` | Zahl (≥ 0, ≤ 1) | `0` | Wasserstand im Gerät |
| `nass` | true/false | `false` | Wassertropfen auf dem Gehäuse |
| `tropft` | true/false | `false` | Tropfen fallen unten aus dem Anschluss |
| `riss` | true/false | `false` | Sprung im Glas |
| `pudel` | true/false | `false` | weiße Pudel-Pompons |
| `akku` | Zahl (≥ 0.02, ≤ 1) | `0.12` | Akkustand oben rechts |

### Körper `ding_heizung`

Sprechende Heizung (1.1 m): weiße Rippen, Drehregler, glüht vor Hitze (heiss) – der freche Gegner des Baums. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#ffffff` | Lack |
| `heiss` | true/false | `true` | Hitze-Wellen |

### Körper `ding_jacke`

Dicke Daunenjacke mit Gesicht, Kragen und Reißverschluss-Streifen. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#2f8fe0` | Jacke |
| `futter` | Farbe | `#e0363f` | Futter im Kragen |

### Körper `ding_kabel`

Sprechendes Ladekabel: heller Stecker mit Metallspitze als Hut, Knickschutz als Hals, langes Kabel als Schwanz mit zweitem Stecker. „bruch“ = am Hals schauen Kupferdrähte heraus, „pflaster“ = Klebeband-Verband, „gluehen“ = heiß. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#f4f6fa` | Stecker und Kabel |
| `bruch` | Zahl (≥ 0, ≤ 1) | `0` | Kupferdrähte schauen heraus |
| `pflaster` | true/false | `false` | Klebeband am Hals |
| `gluehen` | Zahl (≥ 0, ≤ 1) | `0` | heiß (rot) |

### Körper `ding_knaeuel`

Nasses Handtuch als Knäuel auf dem Boden (0.75 m): Falten, Gesicht vorne, „mief“ = grüne Müffel-Wolken und Fliegen kreisen. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#3f9fa4` | Frottee |
| `mief` | true/false | `false` | grüne Wolken und Fliegen |

### Körper `ding_kopfkissen`

Dickes weiches Kopfkissen mit Gesicht, vier Zipfeln und Naht. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#a9bdf2` | Bezug |

### Körper `ding_kuehlschrank`

Sprechender Kühlschrank (runde Retro-Form, 1.95 m): Gesicht auf der oberen Tür, untere Tür schwingt auf („tuer“ = Winkel), innen beleuchtete Fächer mit Essen. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#7fd3cf` | Lack |
| `tuer` | Zahl (≥ 0, ≤ 130) | `0` | untere Tür offen (Grad) |
| `wippt` | Zahl (≥ 0, ≤ 25) | `0` | Tür schwingt um so viel Grad hin und her |
| `voll` | Zahl (≥ 0, ≤ 1) | `1` | wie voll die Fächer sind |

### Körper `ding_mikrowelle`

Mikrowelle mit Gesicht in der Tür, Tastenfeld rechts, leuchtet. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#e9edf2` | Gehäuse |

### Körper `ding_milch`

Milchtüte mit Giebel, Aufdruck MILK und Gesicht; „schwitzt“ = Schweißperlen. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#ffffff` | Karton |
| `akzent` | Farbe | `#2f7fe0` | Band und Giebel |
| `schwitzt` | true/false | `false` | Schweißperlen |

### Körper `ding_nudeln`

Spaghetti-Rest auf dem Teller mit Gesicht. „ring“ = als Ring mit Loch in der Mitte, sonst hoher Berg mit Fleischbällchen. „glut“ = Ränder glühen heiß, „hart“ = Ränder braun und vertrocknet, „kalt“ = bläulich ausgekühlt. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#f3c95a` | Nudeln |
| `sosse` | Farbe | `#d8401f` | Soße |
| `ring` | true/false | `false` | Ring mit Loch |
| `glut` | Zahl (≥ 0, ≤ 1) | `0` | heiß |
| `hart` | Zahl (≥ 0, ≤ 1) | `0` | vertrocknet |
| `kalt` | Zahl (≥ 0, ≤ 1) | `0` | ausgekühlt |

### Körper `ding_pfanne`

Sprechende Pfanne: steht aufrecht, Gesicht im Pfannenboden, Griff nach oben. „heiss“ 0..1 = glüht rot, „krumm“ 0..1 = verbeult/verbogen, „flecken“ = eingebrannt. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#c3cad4` | Stahl |
| `griff` | Farbe | `#2b2f3a` | Griff |
| `heiss` | Zahl (≥ 0, ≤ 1) | `0` | glüht |
| `krumm` | Zahl (≥ 0, ≤ 1) | `0` | verbogen |
| `flecken` | true/false | `false` | eingebrannte Flecken |

### Körper `ding_reis`

Reissack als grinsender Bösewicht: Jutesack mit Aufdruck, oben offen, voller Reiskörner. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#d9c39a` | Sack |
| `text` | Text (≤ 14 Zeichen) | `RICE` | Aufdruck |

### Körper `ding_router`

Sprechender Router: Kasten mit Gesicht, zwei wackelnden Antennen und blinkenden Lämpchen. „staub“ = Spinnweben und Staub (aus dem Schrank). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#f4f6fb` | Gehäuse |
| `akzent` | Farbe | `#2f7fe0` | Streifen |
| `staub` | true/false | `false` | staubig mit Spinnweben |
| `antennen` | Zahl (≥ 0, ≤ 4) | `2` | Anzahl Antennen |

### Körper `ding_schmodder`

Schmodder-Monster aus dem Filter (1.2 m): grünbrauner Schleimhaufen mit Nudel-Haaren, Erbsen, Zitronenkern und Fischgräte; gruselig-lustig. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#7f8f2f` | Schleim |

### Körper `ding_schraube`

Kreuzschlitz-Schraube: großer runder Metallkopf nach vorn (+Z), das Kreuz sitzt als Nase zwischen Augen und Mund. „kaputt“ 0–1 = Kreuz ausgenudelt bis zum runden Loch; „gummi“ = breites Gummiband liegt über dem Kreuz; „quer“ = Gewinde zeigt nach hinten (steckt im Holz) statt nach unten. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#8fa3bf` | Metall |
| `kaputt` | Zahl (≥ 0, ≤ 1) | `0` | wie sehr das Kreuz abgenutzt ist |
| `gummi` | true/false | `false` | Gummiband über dem Kreuz |
| `gfarbe` | Farbe | `#2f9be8` | Gummiband |
| `quer` | true/false | `false` | Gewinde nach hinten |

### Körper `ding_schrauber`

Schraubendreher mit Gesicht auf dem dicken Griff, Klinge nach oben. „klein“ = dünne, zu kleine Spitze; sonst passende Kreuzspitze. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#ff7a1a` | Griff |
| `klein` | true/false | `false` | zu kleine Spitze |

### Körper `ding_schuh`

Sprechender Turnschuh im 3D-Trickfilm-Look (Zehen zeigen zur Kamera, Gesicht auf der Gummikappe, Schleife gut sichtbar). „schleife“ quer = richtig (liegt von Seite zu Seite), laengs = Oma-Knoten (Zehe–Ferse), offen = aufgegangen; „bein“ = Hosenbein des Trägers. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#e0403a` | Oberteil |
| `kappe` | Farbe | `#fff3dc` | Zehenkappe |
| `sohle` | Farbe | `#ffffff` | Sohle |
| `senkel` | Farbe | `#ffffff` | Schnürsenkel |
| `schleife` | `quer` \\| `laengs` \\| `offen` \\| `keine` | `quer` | Lage der Schleife |
| `schief` | Zahl (≥ -90, ≤ 90) | `0` | Schleife zusätzlich drehen (Grad) |
| `locker` | Zahl (≥ 0, ≤ 1) | `0` | Schleife geht auf |
| `bein` | true/false | `false` | Socke und Hosenbein nach oben |
| `hose` | Farbe | `#2b4a8c` | Hosenbein |
| `socke` | Farbe | `#ffffff` | Socke |

### Körper `ding_seife`

Trockenes Seifenstück mit Schaumkrone und Seifenblasen. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#ff9ec4` | Seife |

### Körper `ding_shirt`

Sprechendes Sportshirt (0.95 m): kurze Ärmel, Kragen, Seitenstreifen; „mantel“ = gelber Regenmantel darüber. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#ff6a3d` | Stoff |
| `streifen` | Farbe | `#ffffff` | Streifen |
| `mantel` | true/false | `false` | gelber Regenmantel |
| `mantelfarbe` | Farbe | `#ffd21f` | Farbe des Regenmantels |
| `perlen` | true/false | `false` | Wassertropfen perlen ab |

### Körper `ding_sieb`

Filter-Zylinder der Spülmaschine (1.2 m): Sieb aus Metall mit blauem Drehgriff; „schmodder“ 0..1 = Schleim und Reste laufen herunter. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#3f8fe0` | Griff und Rahmen |
| `schmodder` | Zahl (≥ 0, ≤ 1) | `0` | Dreck im Sieb |

### Körper `ding_sonne`

Runde Sonne mit Gesicht und langsam drehendem Strahlenkranz; „brille“ = Sonnenbrille auf der Stirn. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#ffb31f` | Sonne |
| `brille` | true/false | `false` | Sonnenbrille auf der Stirn |

### Körper `ding_spuelmaschine`

Sprechende Spülmaschine (1.45 m): Edelstahl-Tür als Gesicht, oben Bedienleiste mit Lämpchen und Griff; „hunger“ = Zunge/Tropfen am Mund, „dampf“ = Dampf steigt auf. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#cfd8e2` | Gehäuse |
| `leiste` | Farbe | `#2b3445` | Bedienleiste |
| `licht` | Farbe | `#45e07a` | Lämpchen |
| `dampf` | true/false | `false` | Dampfwölkchen |

### Körper `ding_stahlwolle`

Knäuel Stahlwolle mit Gesicht: graue Locken rundum. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#8d97a8` | Wolle |

### Körper `ding_tannenbaum`

Sprechender Weihnachtsbaum (1.75 m) mit Kugeln, Lichterkette und Stern; „durst“ 0..1 = braun, hängend, Nadeln fallen; „lichter“; „katze“ 0 keine, 1 = nur zwei Augen blinzeln oben im Baum, 2 = Katze schaut heraus. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#2f9a55` | Nadeln |
| `durst` | Zahl (≥ 0, ≤ 1) | `0` | wie vertrocknet |
| `lichter` | true/false | `true` | Lichterkette leuchtet |
| `schmuck` | true/false | `true` | Kugeln und Stern |
| `katze` | Zahl (≥ 0, ≤ 2) | `0` | 0 keine, 1 Augen im Baum, 2 Katze schaut heraus |

### Körper `ding_teller`

Sprechender Teller (1.1 m, steht auf der Kante, Gesicht in der Mitte); „schmutz“ 0..1 = Soße, Nudeln und Erbsen am Rand, „glanz“ = funkelnd sauber. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#ffffff` | Teller |
| `rand` | Farbe | `#4f9df0` | Randstreifen |
| `schmutz` | Zahl (≥ 0, ≤ 1) | `0` | Essensreste |

### Körper `ding_tomate`

Tomate mit gewölbtem Gesicht und grünem Stern. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#e5352b` | Farbe |
| `blaetter` | Farbe | `#3f9a3f` | Blätter |

### Körper `ding_tropfen`

Wassertropfen mit Gesicht (tanzt auf der heißen Pfanne). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#4aa8f0` | Farbe |

### Körper `ding_wand`

Backsteinmauer mit Gesicht, die WLAN frisst. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#c96a4a` | Ziegel |
| `biss` | true/false | `false` | unbenutzt |

### Körper `ding_wurm`

Regenwurm mit Gesicht, sitzt aufrecht und wiegt sich; keine Arme. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#ef8fa0` | Farbe |

### Körper `ding_zahn`

Sprechender Backenzahn (1.1 m): glänzend weiß, vier Höcker, zwei Wurzeln; „fleck“ = braune Stelle, „glanz“ = Schutzschicht aus Zahnpasta schimmert. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#fbfaf4` | Zahnfarbe |
| `fleck` | Zahl (≥ 0, ≤ 1) | `0` | brauner Fleck (Karies) |
| `glanz` | true/false | `false` | schimmernde Schutzschicht |

### Körper `ding_zahnpasta`

Zahnpasta-Tube als kleiner Ritter (1.3 m): Helm aus Metall mit Federbusch aus Paste, Brustschild mit Zahn-Wappen. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#2f7fe0` | Tube |
| `streifen` | Farbe | `#ff4d5e` | Streifen |
| `helm` | true/false | `true` | Ritterhelm |
| `text` | Text | `PASTE` | Schild |

### Körper `ding_zange`

Zange mit Gesicht: rote Griffe als Hosenbeine, zwei Metallkiefer als Schnabel oben. „schnapp“ = Kiefer klappern (0–1). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#e23b3b` | Griffe |
| `schnapp` | Zahl (≥ 0, ≤ 1) | `0.4` | Klappern |

### Körper `ding_zipper`

Zip, der Reißverschluss-Schieber: rundes goldenes Metallgesicht mit Bügel und baumelndem Zieher auf dem Kopf. „stoff“ = so viel Jackenfutter steckt im Mund (0–1). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#eba528` | Metall |
| `stoff` | Zahl (≥ 0, ≤ 1) | `0` | Stoff im Mund |
| `sfarbe` | Farbe | `#e0363f` | Farbe des Futters |

### Körper `ding_zucker`

Zuckermonster (0.9 m): klebriger Bonbon-Klumpen mit Zuckerkristallen, Hörnern aus Zuckerstange und Zähnchen; frech-gruselig. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.05, ≤ 14) | `1` | Skalierung (1 = Ding-Welt, Handy 1 m hoch) |
| `arme` | true/false | `true` | Cartoon-Arme mit Handschuhen |
| `beine` | true/false | `true` | kurze Beine mit Schuhen |
| `schuhfarbe` | Farbe | `#e0403a` | Farbe der Schuhe |
| `augenfarbe` | Farbe | `#1f1a24` | Augen- und Mundfarbe |
| `sonnenbrille` | true/false | `false` | coole Sonnenbrille |
| `iris` | Farbe | `#4a9be0` | Augenfarbe (Iris) |
| `bodenschatten` | true/false | `true` | weicher Schatten unter dem Ding |
| `neigung` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen) |
| `rolle` | Zahl (≥ -180, ≤ 180) | `0` | ganzes Ding dauerhaft zur Seite drehen (Grad) |
| `farbe` | Farbe | `#b03bd6` | Klumpen |
| `hoerner` | Farbe | `#ff4d5e` | Zuckerstangen-Streifen |

### Körper `einhorn`

Riesiges rosa Klötzchen-Einhorn zum Reiten: goldenes Spiral-Horn, Regenbogen-Mähne und -Schweif, goldene Hufe, große Glitzeraugen mit Wimpern, Sattel; galoppiert beim Rennen wie ein Schaukelpferd. Mit „reiter“ sitzt eine Figur im Sattel und reitet mit (jubelt, winkt oder hält sich fest). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.3, ≤ 3) | `1` | Skalierung (1 = Rücken 1.6 m, Hornspitze ≈ 3 m) |
| `fell` | Farbe | `#ff8fcb` | Fell (rosa) |
| `fell2` | Farbe | `#ffd3ea` | Schnauze, Bauch, Fesseln |
| `maehne` | Text | `regenbogen` | "regenbogen" oder eine Farbe für Mähne und Schweif |
| `augenfarbe` | Farbe | `#4b2266` | Augen (dunkellila) |
| `sattel` | true/false | `true` |  |
| `horn` | true/false | `true` | goldenes Horn (aus = ein Pferd, z. B. die Himmelspferde in Monkey King 3) |
| `sattelfarbe` | Farbe | `#8a4fd6` | Sattel und Decke |
| `reiter` | objekt |  | Aussehen der Reiterin/des Reiters wie eine Menschen-Figur (oder koerper affe) ({"alter": "kind", "haare": …}) – sitzt im Sattel und reitet mit |
| `reiter_ausdruck` | Ausdruck-Name | `jubel` | Gesichtsausdruck der Reiterin (lacht beim Reiten) |
| `reiter_pose` | `jubeln` \\| `winken` \\| `festhalten` \\| `arme_hoch` | `jubeln` | jubeln = rechter Arm hoch, links an der Mähne; winken; festhalten = beide Hände an der Mähne; arme_hoch = beide Arme hoch |
| `reiter_blick` | `vorne` \\| `links` \\| `rechts` | `vorne` | Kopf der Reiterin: geradeaus oder zur linken/rechten Seite (zur Kamera drehen) |

### Körper `eintreiber`

Riese mit einer Goldmünze als Kopf (Mensch-Gelenke: alle Aktionen möglich; groesse 1 = 3,8 m, Standard 2.2 = 8,3 m). „muenzseite“ zorn = böse Seite mit glühenden Augen, froh = freundliche Rückseite. Mit der Geste „muenze_drehen“ wirbelt der Kopf herum und zeigt am Ende die andere Seite. Dazu passen „eintreibermantel“ und „muenzfinger“. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `alter` | `erwachsen` \\| `teen` \\| `kind` \\| `senior` \\| `kleinkind` | `erwachsen` | Körpergröße/Proportionen: erwachsen ≈ 1.95 m, teen ≈ 1.7 m, kind ≈ 1.4 m, kleinkind ≈ 1.1 m (großer Kopf), senior ≈ 1.85 m (graue Haare, wenn keine Haarfarbe angegeben) |
| `groesse` | Zahl (≥ 0.3, ≤ 6) | `2.2` | 1 = 3,8 m hoch |
| `haut` | Farbe | `hell` | Hautfarbe: hell, mittel, gebraeunt, dunkel, sehr_dunkel, gelb oder #rrggbb |
| `haare` | Frisur-Name | `kurz` |  |
| `haarfarbe` | Farbe | (automatisch) | Haarfarbe (Standard: dunkelbraun, bei „senior“ hellgrau) |
| `oberteil` | Farbe | `blau` | Farbe von Shirt/Pulli |
| `aermel` | `kurz` \\| `lang` \\| `keine` | `kurz` | kurz, lang oder keine (ärmellos) |
| `motiv` | Motiv-Name | `keins` | Aufdruck vorne auf dem Oberteil |
| `motivfarbe` | Farbe | `weiss` |  |
| `motiv_text` | Text (≤ 3 Zeichen) |  | Buchstaben für Motiv „buchstabe“, z. B. "M" |
| `hose` | Farbe | `dunkelblau` |  |
| `schuhe` | Farbe | `weiss` |  |
| `augenfarbe` | Farbe | `#2b1d14` | Farbe von Augen und Mund-Linien |
| `extras` | Liste |  | Accessoires, z. B. ["brille","kappe"] |
| `extra_farbe` | Farbe | `rot` | Farbe der Accessoires (Mütze, Kappe, Schleife …) |
| `muenzseite` | `zorn` \\| `froh` | `zorn` | welche Seite der Münze vorn ist |

| Alter | Höhe (m) | Augenhöhe (m) | Hüfte (m) | Kopf-Skala |
|---|---|---|---|---|
| `erwachsen` | 8.294 | 7.04 | 3.08 | 2.64 |
| `teen` | 8.294 | 7.04 | 3.08 | 2.64 |
| `kind` | 8.294 | 7.04 | 3.08 | 2.64 |
| `senior` | 8.294 | 7.04 | 3.08 | 2.64 |
| `kleinkind` | 8.294 | 7.04 | 3.08 | 2.64 |

### Körper `ente`

Watschelnde Klötzchen-Ente mit breitem Schnabel und Schwimmfüßen (läuft auch Schlittschuh: gleiten_zu). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.3, ≤ 4) | `1` | Skalierung (1 = normal; 3 = Riesentier) |
| `gefieder` | Farbe | `#f7f7f2` | Gefieder (z. B. "gelb" für Küken) |
| `schnabel` | Farbe | `#ff9a1f` | Schnabel und Füße |
| `augenfarbe` | Farbe | `#2b1d14` | Augenfarbe |

### Körper `hamster`

Pummeliger Klötzchen-Hamster, steht aufrecht (Pfötchen wie Arme), mit dicken Backen und runden Ohren. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.3, ≤ 4) | `1` | Skalierung (1 = normal; 3 = Riesentier) |
| `fell` | Farbe | `#e7b26a` | Fellfarbe |
| `fell2` | Farbe | `#fff3df` | Bauch und Backen |
| `augenfarbe` | Farbe | `#2b1d14` | Augenfarbe |

### Körper `himmelsriese`

Ganz normaler Klötzchen-Mensch (alle Kleider, Haare, Aktionen), aber als Riese: „faktor“ 1–30 = so viel größer als ein Mensch. Für Götter am Horizont. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `alter` | `erwachsen` \\| `teen` \\| `kind` \\| `senior` \\| `kleinkind` | `erwachsen` | Körpergröße/Proportionen: erwachsen ≈ 1.95 m, teen ≈ 1.7 m, kind ≈ 1.4 m, kleinkind ≈ 1.1 m (großer Kopf), senior ≈ 1.85 m (graue Haare, wenn keine Haarfarbe angegeben) |
| `groesse` | Zahl (≥ 0.5, ≤ 1.6) | `1` | Skalierung (1 = normal) |
| `haut` | Farbe | `hell` | Hautfarbe: hell, mittel, gebraeunt, dunkel, sehr_dunkel, gelb oder #rrggbb |
| `haare` | Frisur-Name | `kurz` |  |
| `haarfarbe` | Farbe | (automatisch) | Haarfarbe (Standard: dunkelbraun, bei „senior“ hellgrau) |
| `oberteil` | Farbe | `blau` | Farbe von Shirt/Pulli |
| `aermel` | `kurz` \\| `lang` \\| `keine` | `kurz` | kurz, lang oder keine (ärmellos) |
| `motiv` | Motiv-Name | `keins` | Aufdruck vorne auf dem Oberteil |
| `motivfarbe` | Farbe | `weiss` |  |
| `motiv_text` | Text (≤ 3 Zeichen) |  | Buchstaben für Motiv „buchstabe“, z. B. "M" |
| `hose` | Farbe | `dunkelblau` |  |
| `schuhe` | Farbe | `weiss` |  |
| `augenfarbe` | Farbe | `#2b1d14` | Farbe von Augen und Mund-Linien |
| `extras` | Liste |  | Accessoires, z. B. ["brille","kappe"] |
| `extra_farbe` | Farbe | `rot` | Farbe der Accessoires (Mütze, Kappe, Schleife …) |
| `faktor` | Zahl (≥ 1, ≤ 30) | `8` | Vergrößerung gegenüber einem Menschen |

| Alter | Höhe (m) | Augenhöhe (m) | Hüfte (m) | Kopf-Skala |
|---|---|---|---|---|
| `erwachsen` | 15.48 | 13.56 | 5.92 | 8 |
| `teen` | 13.807 | 11.983 | 5.15 | 7.6 |
| `kind` | 11.065 | 9.414 | 3.907 | 6.88 |
| `senior` | 14.806 | 12.886 | 5.565 | 8 |
| `kleinkind` | 8.927 | 7.43 | 2.96 | 6.24 |

### Körper `himmelswuerfel`

Himmelsfigur ohne Arme und Beine: großer, schwebender Würfel mit Gesicht (Kante 3 m × groesse). Standard = Old Moon, der Gott der Nacht: silberner Stein mit eckigen Kratern, blaue Schlafmütze mit Sternen und Bommel, hinten ein rosa Juckfleck und ein Stück Schornstein; mit "farbe" gold, "muetze": false, "krater": false, "fleck": false, "stueck": false eine Würfel-Sonne. Geste „schubbern“, Ziel "figur.ruecken". Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.3, ≤ 4) | `1` | Skalierung (1 = Kante 3 m, 2 = 6 m am Himmel) |
| `farbe` | Farbe | `#d9dee8` | Farbe des Steins |
| `akzent` | Farbe | `#a7b2cc` | Farbe der Krater |
| `leuchten` | Zahl (≥ 0, ≤ 2) | `0.22` | eigenes Leuchten des Steins |
| `leuchtfarbe` | Farbe |  | Farbe des Leuchtens (Standard: bläulich, passend zum Stein) |
| `schein` | Zahl (≥ 0, ≤ 3) | `0.6` | weicher Lichthof um den Würfel (0 = aus) |
| `scheinfarbe` | Farbe | `#8fb0ff` | Farbe des Lichthofs |
| `augenfarbe` | Farbe | `#1c2340` | Augen- und Mundfarbe |
| `krater` | true/false | `true` | eckige Krater |
| `muetze` | true/false | `true` | Schlafmütze mit Pelzrand, Sternen und Bommel |
| `muetzenfarbe` | Farbe | `#3a50b4` | Farbe der Schlafmütze |
| `fleck` | true/false | `true` | rosa Juckfleck mit Kringeln in der Rückenmitte |
| `stueck` | true/false | `true` | Brocken Schornstein neben dem Juckfleck |
| `stueck_seite` | `links` \\| `rechts` | `links` | Ecke des Brockens, von hinten gesehen |
| `ziegel` | Farbe | `#a8483a` | Farbe des Brockens (wie der Schornstein) |

### Körper `hund`

Klötzchen-Hund mit Schlappohren, Schnauze, Halsband und Wedelschwanz (wedelt mehr, wenn er sich freut). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.3, ≤ 4) | `1` | Skalierung (1 = normal; 3 = Riesentier) |
| `fell` | Farbe | `#b9834f` | Fellfarbe |
| `fell2` | Farbe | `#f3dcb5` | Schnauze, Bauch, Pfoten |
| `muster` | `einfarbig` \\| `flecken` \\| `streifen` | `einfarbig` | Fellmuster am Rumpf |
| `halsband` | true/false | `true` |  |
| `halsbandfarbe` | Farbe | `rot` | Halsband |
| `augenfarbe` | Farbe | `#2b1d14` | Augenfarbe |

### Körper `karpfen`

Würfel-Karpfen mit großem Gesicht vorn, weißem Bauch, Barteln, Flossen als Arme und wedelndem Schwanz (1 m hoch bei Größe 1). stark = Muskelflossen (Angeber Brutus). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.15, ≤ 6) | `1` | Skalierung |
| `stark` | true/false | `false` | Muskelflossen |
| `augenfarbe` | Farbe | `#241510` | Augen und Mund |
| `farbe` | Farbe | `#ff8a2a` | Schuppen |
| `farbe2` | Farbe | `#fff6e8` | Bauch und Flecken |

### Körper `katze`

Klötzchen-Katze mit Spitzohren, Schnurrhaaren und langem Schwanz. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.3, ≤ 4) | `1` | Skalierung (1 = normal; 3 = Riesentier) |
| `fell` | Farbe | `#f0a24a` | Fellfarbe |
| `fell2` | Farbe | `#fff4e2` | Bauch und Pfoten |
| `muster` | `einfarbig` \\| `flecken` \\| `streifen` | `streifen` | Fellmuster am Rumpf |
| `halsband` | true/false | `false` |  |
| `halsbandfarbe` | Farbe | `blau` | Halsband |
| `augenfarbe` | Farbe | `#2b1d14` | Augenfarbe |

### Körper `kritzelhund`

Lebendig gewordene Kinderzeichnung von Buddy (die krakeligen Hunde aus Film 013): je nach „stufe“ schrecklich (Kartoffel-Körper, krumme Strichbeine, Riesenohr, schiefe Glubschaugen, über den Rand gemalt) bis fast perfekt – immer mit rotem Halsband und großer runder Goldmarke, im Zeichnungs-Look (Bleistift-Umriss, Buntstift-Schraffur, zitternde Linien). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `stufe` | Zahl (≥ 0, ≤ 1) | `0.2` | wie gut gezeichnet: 0 = schrecklich, 0.5 = geht so, 1 = fast perfekt (beinahe wie der gezeichnete Buddy) |
| `variante` | ganze Zahl (≥ 0, ≤ 99) | `0` | andere Krakel bei gleicher Stufe (welches Ohr riesig ist, wie die Beine stehen, wie die Augen schielen) – für mehrere Zeichnungen nebeneinander |
| `groesse` | Zahl (≥ 0.3, ≤ 4) | `1` | Skalierung (1 = so groß wie Buddy) |
| `fell` | Farbe | `#d49440` | Fellfarbe (Buntstift goldbraun) |
| `fell2` | Farbe | `#f6ead2` | Schnauze, Bauch und Pfoten |
| `ohren` | Farbe | `#5a3920` | Ohren (dunkelbraun) |
| `halsbandfarbe` | Farbe | `#e3261f` | Halsband (rot wie bei Buddy) |
| `marke` | Farbe | `#f2c230` | runde Hundemarke (gold wie bei Buddy) |
| `strich` | Farbe | `#2a2422` | Farbe der Bleistift-Linien |
| `zittern` | Zahl (≥ 0, ≤ 1) | `0.6` | wie sehr die Linien zittern (Trickfilm-Look) |

### Körper `kuehlschrank`

Kühlschrank als Haustier: Gesicht auf der Gefrierfachtür, hüpft beim Gehen, wedelt mit der großen Tür (innen beleuchtet, voll Eis oder Essen). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.3, ≤ 4) | `1` | Skalierung (1 = normal) |
| `farbe` | Farbe | `#dff3ff` | Gehäuse |
| `akzent` | Farbe | `#7ec8f2` | Griffe und Kanten |
| `inhalt` | `eis` \\| `essen` \\| `leer` | `essen` | was man bei offener Tür sieht |
| `tuer` | Zahl (≥ 0, ≤ 120) | `0` | Tür dauerhaft so weit offen (Grad); wedeln/winken öffnen sie zusätzlich |
| `magnete` | true/false | `true` | bunte Magnete an der Tür |
| `augenfarbe` | Farbe | `#2b1d14` | Augen- und Mundfarbe |

### Körper `lebens_du`

Der Zuschauer („YOU“) als Riese in der Welt der Dinge: runder 3D-Trickfilm-Mensch, groesse bis 14 (6 = passend zur Ding-Welt). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `alter` | `erwachsen` \\| `teen` \\| `kind` \\| `senior` \\| `kleinkind` | `erwachsen` | Körpergröße/Proportionen: erwachsen ≈ 1.95 m, teen ≈ 1.7 m, kind ≈ 1.4 m, kleinkind ≈ 1.1 m (großer Kopf), senior ≈ 1.85 m (graue Haare, wenn keine Haarfarbe angegeben) |
| `groesse` | Zahl (≥ 0.3, ≤ 14) | `6` | Skalierung (6 = passend zu Dingen mit groesse 1) |
| `haut` | Farbe | `hell` | Hautfarbe: hell, mittel, gebraeunt, dunkel, sehr_dunkel, gelb oder #rrggbb |
| `haare` | Frisur-Name | `kurz` |  |
| `haarfarbe` | Farbe | (automatisch) | Haarfarbe (Standard: dunkelbraun, bei „senior“ hellgrau) |
| `oberteil` | Farbe | `blau` | Farbe von Shirt/Pulli |
| `aermel` | `kurz` \\| `lang` \\| `keine` | `kurz` | kurz, lang oder keine (ärmellos) |
| `motiv` | Motiv-Name | `keins` | Aufdruck vorne auf dem Oberteil |
| `motivfarbe` | Farbe | `weiss` |  |
| `motiv_text` | Text (≤ 3 Zeichen) |  | Buchstaben für Motiv „buchstabe“, z. B. "M" |
| `hose` | Farbe | `dunkelblau` |  |
| `schuhe` | Farbe | `weiss` |  |
| `augenfarbe` | Farbe | `#2b1d14` | Farbe von Augen und Mund-Linien |
| `extras` | Liste |  | Accessoires, z. B. ["brille","kappe"] |
| `extra_farbe` | Farbe | `rot` | Farbe der Accessoires (Mütze, Kappe, Schleife …) |
| `alterung` | Zahl (≥ 0, ≤ 1) |  | Alterung (Grundstufe in allen Szenen, für die Aktionen „altern“/„verjuengen“/„altersstufe“): 0 = wie besetzt · 0.25 graue Strähne · 0.5 grauer Bart · 0.75 alter Mann · 1 uralter Opa mit Rauschebart, Falten, krummem Rücken und Stock |
| `unterteil` | `hose` \\| `shorts` \\| `rock` \\| `kleid` \\| `latzhose` \\| `badehose` \\| `badeanzug` | `hose` | hose; shorts; rock (Farbe „hose“); kleid (Farbe „oberteil“); latzhose; badehose (Oberkörper frei, barfuß); badeanzug (Farbe „oberteil“, barfuß) |
| `beine` | Farbe |  | Farbe der Beine unter Rock/Shorts/Kleid (Standard: Hautfarbe; z. B. "weiss" = Strumpfhose) |
| `iris` | Farbe | `#5a8f4a` | Augenfarbe |

| Alter | Höhe (m) | Augenhöhe (m) | Hüfte (m) | Kopf-Skala |
|---|---|---|---|---|
| `erwachsen` | 11.61 | 10.17 | 4.44 | 6 |
| `teen` | 10.355 | 8.987 | 3.863 | 5.7 |
| `kind` | 8.299 | 7.06 | 2.93 | 5.16 |
| `senior` | 11.104 | 9.664 | 4.174 | 6 |
| `kleinkind` | 6.695 | 5.572 | 2.22 | 4.68 |

### Körper `lebens_mensch`

Runder 3D-Trickfilm-Mensch (Lebenstipps): großer Kopf, 3D-Gesicht, Strähnen, Pulli, runde Hände. Gleiche Angaben wie „mensch“ (alter, haut, haare, haarfarbe, oberteil, aermel, hose, schuhe), dazu iris. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `alter` | `erwachsen` \\| `teen` \\| `kind` \\| `senior` \\| `kleinkind` | `erwachsen` | Körpergröße/Proportionen: erwachsen ≈ 1.95 m, teen ≈ 1.7 m, kind ≈ 1.4 m, kleinkind ≈ 1.1 m (großer Kopf), senior ≈ 1.85 m (graue Haare, wenn keine Haarfarbe angegeben) |
| `groesse` | Zahl (≥ 0.5, ≤ 1.6) | `1` | Skalierung (1 = normal) |
| `haut` | Farbe | `hell` | Hautfarbe: hell, mittel, gebraeunt, dunkel, sehr_dunkel, gelb oder #rrggbb |
| `haare` | Frisur-Name | `kurz` |  |
| `haarfarbe` | Farbe | (automatisch) | Haarfarbe (Standard: dunkelbraun, bei „senior“ hellgrau) |
| `oberteil` | Farbe | `blau` | Farbe von Shirt/Pulli |
| `aermel` | `kurz` \\| `lang` \\| `keine` | `kurz` | kurz, lang oder keine (ärmellos) |
| `motiv` | Motiv-Name | `keins` | Aufdruck vorne auf dem Oberteil |
| `motivfarbe` | Farbe | `weiss` |  |
| `motiv_text` | Text (≤ 3 Zeichen) |  | Buchstaben für Motiv „buchstabe“, z. B. "M" |
| `hose` | Farbe | `dunkelblau` |  |
| `schuhe` | Farbe | `weiss` |  |
| `augenfarbe` | Farbe | `#2b1d14` | Farbe von Augen und Mund-Linien |
| `extras` | Liste |  | Accessoires, z. B. ["brille","kappe"] |
| `extra_farbe` | Farbe | `rot` | Farbe der Accessoires (Mütze, Kappe, Schleife …) |
| `alterung` | Zahl (≥ 0, ≤ 1) |  | Alterung (Grundstufe in allen Szenen, für die Aktionen „altern“/„verjuengen“/„altersstufe“): 0 = wie besetzt · 0.25 graue Strähne · 0.5 grauer Bart · 0.75 alter Mann · 1 uralter Opa mit Rauschebart, Falten, krummem Rücken und Stock |
| `unterteil` | `hose` \\| `shorts` \\| `rock` \\| `kleid` \\| `latzhose` \\| `badehose` \\| `badeanzug` | `hose` | hose; shorts; rock (Farbe „hose“); kleid (Farbe „oberteil“); latzhose; badehose (Oberkörper frei, barfuß); badeanzug (Farbe „oberteil“, barfuß) |
| `beine` | Farbe |  | Farbe der Beine unter Rock/Shorts/Kleid (Standard: Hautfarbe; z. B. "weiss" = Strumpfhose) |
| `iris` | Farbe | `#5a8f4a` | Augenfarbe |

| Alter | Höhe (m) | Augenhöhe (m) | Hüfte (m) | Kopf-Skala |
|---|---|---|---|---|
| `erwachsen` | 1.935 | 1.695 | 0.74 | 1 |
| `teen` | 1.726 | 1.498 | 0.644 | 0.95 |
| `kind` | 1.383 | 1.177 | 0.488 | 0.86 |
| `senior` | 1.851 | 1.611 | 0.696 | 1 |
| `kleinkind` | 1.116 | 0.929 | 0.37 | 0.78 |

### Körper `mensch`

Klötzchen-Mensch mit Kopf, Oberkörper, Armen und Beinen (ohne Knie/Ellbogen). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `alter` | `erwachsen` \\| `teen` \\| `kind` \\| `senior` \\| `kleinkind` | `erwachsen` | Körpergröße/Proportionen: erwachsen ≈ 1.95 m, teen ≈ 1.7 m, kind ≈ 1.4 m, kleinkind ≈ 1.1 m (großer Kopf), senior ≈ 1.85 m (graue Haare, wenn keine Haarfarbe angegeben) |
| `groesse` | Zahl (≥ 0.5, ≤ 1.6) | `1` | Skalierung (1 = normal) |
| `haut` | Farbe | `hell` | Hautfarbe: hell, mittel, gebraeunt, dunkel, sehr_dunkel, gelb oder #rrggbb |
| `haare` | Frisur-Name | `kurz` |  |
| `haarfarbe` | Farbe | (automatisch) | Haarfarbe (Standard: dunkelbraun, bei „senior“ hellgrau) |
| `oberteil` | Farbe | `blau` | Farbe von Shirt/Pulli |
| `aermel` | `kurz` \\| `lang` \\| `keine` | `kurz` | kurz, lang oder keine (ärmellos) |
| `motiv` | Motiv-Name | `keins` | Aufdruck vorne auf dem Oberteil |
| `motivfarbe` | Farbe | `weiss` |  |
| `motiv_text` | Text (≤ 3 Zeichen) |  | Buchstaben für Motiv „buchstabe“, z. B. "M" |
| `hose` | Farbe | `dunkelblau` |  |
| `schuhe` | Farbe | `weiss` |  |
| `augenfarbe` | Farbe | `#2b1d14` | Farbe von Augen und Mund-Linien |
| `extras` | Liste |  | Accessoires, z. B. ["brille","kappe"] |
| `extra_farbe` | Farbe | `rot` | Farbe der Accessoires (Mütze, Kappe, Schleife …) |
| `alterung` | Zahl (≥ 0, ≤ 1) |  | Alterung (Grundstufe in allen Szenen, für die Aktionen „altern“/„verjuengen“/„altersstufe“): 0 = wie besetzt · 0.25 graue Strähne · 0.5 grauer Bart · 0.75 alter Mann · 1 uralter Opa mit Rauschebart, Falten, krummem Rücken und Stock |
| `unterteil` | `hose` \\| `shorts` \\| `rock` \\| `kleid` \\| `latzhose` \\| `badehose` \\| `badeanzug` | `hose` | hose; shorts; rock (Farbe „hose“); kleid (Farbe „oberteil“); latzhose; badehose (Oberkörper frei, barfuß); badeanzug (Farbe „oberteil“, barfuß) |
| `beine` | Farbe |  | Farbe der Beine unter Rock/Shorts/Kleid (Standard: Hautfarbe; z. B. "weiss" = Strumpfhose) |

| Alter | Höhe (m) | Augenhöhe (m) | Hüfte (m) | Kopf-Skala |
|---|---|---|---|---|
| `erwachsen` | 1.935 | 1.695 | 0.74 | 1 |
| `teen` | 1.726 | 1.498 | 0.644 | 0.95 |
| `kind` | 1.383 | 1.177 | 0.488 | 0.86 |
| `senior` | 1.851 | 1.611 | 0.696 | 1 |
| `kleinkind` | 1.116 | 0.929 | 0.37 | 0.78 |

### Körper `nudelschlange`

Noodle: kleine violette Würfel-Schlange (1.05 m bei Größe 1; als Schal-Größe 0.5–0.7), großer Kopf mit Gesicht, zusammengerollter Körper. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.2, ≤ 6) | `1` | Skalierung |
| `augenfarbe` | Farbe | `#1c1440` | Augen und Mund |
| `farbe` | Farbe | `#6a56c8` | Schuppen |

### Körper `pfeifer`

Über drei Meter große, dünne Gruselgestalt mit langen Beinen und Armen (Mensch-Gelenke: alle Aktionen, Ausdrücke, Kleider möglich). Dazu passen die Accessoires hohlaugen/hohlaugen_sanft, schlapphut, pfeifermantel/pfeifermantel_offen, langfinger. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `alter` | `erwachsen` \\| `teen` \\| `kind` \\| `senior` \\| `kleinkind` | `erwachsen` | Körpergröße/Proportionen: erwachsen ≈ 1.95 m, teen ≈ 1.7 m, kind ≈ 1.4 m, kleinkind ≈ 1.1 m (großer Kopf), senior ≈ 1.85 m (graue Haare, wenn keine Haarfarbe angegeben) |
| `groesse` | Zahl (≥ 0.5, ≤ 1.6) | `1` | Skalierung (1 = normal) |
| `haut` | Farbe | `hell` | Hautfarbe: hell, mittel, gebraeunt, dunkel, sehr_dunkel, gelb oder #rrggbb |
| `haare` | Frisur-Name | `kurz` |  |
| `haarfarbe` | Farbe | (automatisch) | Haarfarbe (Standard: dunkelbraun, bei „senior“ hellgrau) |
| `oberteil` | Farbe | `blau` | Farbe von Shirt/Pulli |
| `aermel` | `kurz` \\| `lang` \\| `keine` | `kurz` | kurz, lang oder keine (ärmellos) |
| `motiv` | Motiv-Name | `keins` | Aufdruck vorne auf dem Oberteil |
| `motivfarbe` | Farbe | `weiss` |  |
| `motiv_text` | Text (≤ 3 Zeichen) |  | Buchstaben für Motiv „buchstabe“, z. B. "M" |
| `hose` | Farbe | `dunkelblau` |  |
| `schuhe` | Farbe | `weiss` |  |
| `augenfarbe` | Farbe | `#2b1d14` | Farbe von Augen und Mund-Linien |
| `extras` | Liste |  | Accessoires, z. B. ["brille","kappe"] |
| `extra_farbe` | Farbe | `rot` | Farbe der Accessoires (Mütze, Kappe, Schleife …) |
| `alterung` | Zahl (≥ 0, ≤ 1) |  | Alterung (Grundstufe in allen Szenen, für die Aktionen „altern“/„verjuengen“/„altersstufe“): 0 = wie besetzt · 0.25 graue Strähne · 0.5 grauer Bart · 0.75 alter Mann · 1 uralter Opa mit Rauschebart, Falten, krummem Rücken und Stock |
| `unterteil` | `hose` \\| `shorts` \\| `rock` \\| `kleid` \\| `latzhose` \\| `badehose` \\| `badeanzug` | `hose` | hose; shorts; rock (Farbe „hose“); kleid (Farbe „oberteil“); latzhose; badehose (Oberkörper frei, barfuß); badeanzug (Farbe „oberteil“, barfuß) |
| `beine` | Farbe |  | Farbe der Beine unter Rock/Shorts/Kleid (Standard: Hautfarbe; z. B. "weiss" = Strumpfhose) |

| Alter | Höhe (m) | Augenhöhe (m) | Hüfte (m) | Kopf-Skala |
|---|---|---|---|---|
| `erwachsen` | 3.26 | 2.94 | 1.5 | 1.08 |
| `teen` | 3.26 | 2.94 | 1.5 | 1.08 |
| `kind` | 3.26 | 2.94 | 1.5 | 1.08 |
| `senior` | 3.26 | 2.94 | 1.5 | 1.08 |
| `kleinkind` | 3.26 | 2.94 | 1.5 | 1.08 |

### Körper `riesenhuhn`

Riesiges, lustig schief „gezeichnetes“ Klötzchen-Huhn: weißes Gefieder, wackeliger roter Kamm, Glubsch-Kulleraugen (verschieden groß, Pupillen wackeln), Stelzenbeine; beim Rennen (rennen_zu, jagen) schlägt es wild mit den Flügeln und nickt mit dem Kopf – Verfolgungsjagd zum Lachen. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.2, ≤ 3) | `1` | Skalierung (1 = Kammspitze ≈ 2.4 m; 0.25 = normales Huhn) |
| `gefieder` | Farbe | `#fbfaf6` | Gefieder (weiß) |
| `schnabel` | Farbe | `#ff9a1f` | Schnabel und Beine (orange) |
| `glotzaugen` | true/false | `true` | Glubsch-Kulleraugen (false = normale Augen) |
| `augenfarbe` | Farbe | `#2b1d14` | Augen- und Brauenfarbe |

### Körper `sofa`

Sofa als Haustier: Gesicht auf der Rückenlehne, hüpft auf kurzen Beinen, schnurrt (Geste „brummen“), wedelt mit der Quaste. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.3, ≤ 4) | `1` | Skalierung (1 = normal) |
| `farbe` | Farbe | `#3f6fb5` | Bezug |
| `kissen` | Farbe | `#f2c14e` | Kissen und Quaste |
| `augenfarbe` | Farbe | `#2b1d14` | Augen- und Mundfarbe |

### Körper `stehlampe`

Stehlampe als Haustier: Gesicht auf dem leuchtenden Schirm (der Schirm schaut sich um), hüpft auf dem Standfuß, wedelt mit dem Kabel – Gassi gehen mit der Leine (Effekt „leine“). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.3, ≤ 4) | `1` | Skalierung (1 = normal) |
| `farbe` | Farbe | `#fff0d0` | Lampenschirm |
| `mast` | Farbe | `#c9a45c` | Stange |
| `augenfarbe` | Farbe | `#2b1d14` | Augen- und Mundfarbe |

### Körper `toaster`

Toaster als Haustier: Gesicht vorne, hüpft und rennt, bei Freude (Arme hoch, Sprünge) springt der Toast heraus, wedelt mit dem Kabel. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.3, ≤ 4) | `1` | Skalierung (1 = normal) |
| `farbe` | Farbe | `#d9534f` | Gehäuse |
| `augenfarbe` | Farbe | `#2b1d14` | Augen- und Mundfarbe |

### Körper `vogel`

Kleiner Klötzchen-Vogel mit Flügeln (= Arme, zum Flattern), Schnabel (öffnet sich beim Reden) und Federschopf. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.3, ≤ 4) | `1` | Skalierung (1 = normal; 3 = Riesentier) |
| `gefieder` | Farbe | `#4d9de0` | Gefieder |
| `bauch` | Farbe | `#ffe3b3` | Bauch |
| `schnabel` | Farbe | `#ffa62b` | Schnabel und Beine |
| `augenfarbe` | Farbe | `#2b1d14` | Augenfarbe |

### Körper `welpe`

Kleiner, knuddeliger Klötzchen-Welpe: großer Kopf, kurze Beine, Schlappohren in eigener Farbe, runde schwarze Kulleraugen, weißer Brustfleck, Halsband mit großer runder Goldmarke; wedelt mehr, wenn er sich freut (Buddy) – mit „gezeichnet“ eine lebendig gewordene Zeichnung (Bleistift-Umriss, Buntstift-Schraffur, zitternde Linien). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.3, ≤ 4) | `1` | Skalierung (1 = Welpe, Kopf oben ≈ 0.57 m – reicht einem Kind bis zur Hüfte) |
| `fell` | Farbe | `#c98a3a` | Fellfarbe (goldbraun) |
| `fell2` | Farbe | `#f6ead2` | Schnauze, Bauch und Pfoten |
| `ohren` | Farbe | `#5a3920` | Schlappohren (dunkelbraun) |
| `brustfleck` | Farbe | `#fbf8f2` | Brustfleck (weiß) |
| `halsband` | true/false | `true` |  |
| `halsbandfarbe` | Farbe | `rot` | Halsband |
| `marke` | Farbe | `#f2c230` | runde Hundemarke am Halsband (gold) |
| `augenfarbe` | Farbe | `#120c0a` | Augen (schwarz) |
| `runde_augen` | true/false | `true` | runde schwarze Kulleraugen mit Glanzpunkten (false = ovale Augen wie beim Hund) |
| `gezeichnet` | Zahl (≥ 0, ≤ 1) | `0` | lebendige Zeichnung statt echtem Hund: 1 = deutlicher Bleistift-Umriss, Buntstift-Schraffur, leichtes Papier-Leuchten und zitternde Trickfilm-Linien (0.4 = nur angedeutet); 0 = echter Buddy |
| `strich` | Farbe | `#2a2422` | Farbe des Bleistift-Umrisses (nur mit „gezeichnet“) |
| `zittern` | Zahl (≥ 0, ≤ 1) | `0.5` | wie sehr die gezeichneten Linien zittern (Trickfilm-Look, nur mit „gezeichnet“) |

### Körper `wolkenstier`

Riesiger, freundlicher Stier aus Gewitterwolken (Film 081): Körper aus dicken, leicht quellenden Wolkenkugeln, innen zucken weiße Blitze (die Wolken leuchten auf), zwei glänzende goldene Hörner mit Griff-Ringen (Anker „hand_rechts“/„hand_links“ = Horngriffe), große runde, leuchtend weiße Kulleraugen, dunkle Hufe mit knisterndem Lichtrand; galoppiert mit gesenktem Kopf, „schieben“ = Kopf tief gegen die Hörner-Halter, „stupsen“ = Nase sanft anstupsen, „wolken_aufhellen“ = wird zur weißen Schönwetterwolke. Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.3, ≤ 3) | `1` | Skalierung (1 = Schulter ≈ 4 m, Hörner 4.4 m breit; 2 = 8 m) |
| `sturm` | Zahl (≥ 0, ≤ 1) | `1` | 1 = dunkles Gewittergrau mit Blitzen … 0 = weiße Schönwetterwolke |
| `blitze` | true/false | `true` | Blitze zucken im Inneren (nur bei sturm > 0.25) |
| `hornfarbe` | Farbe | `#f2c230` | Hörner (gold, leuchten leicht) |
| `augenfarbe` | Farbe | `#1b2340` | Pupillen (dunkles Nachtblau) in den weißen Augen |

### Körper `wuerfelgott`

Eigener Gott: etwa 4 m großer, freundlicher Riese aus Würfeln mit leuchtendem Kern; Haar aus Flammen, Eiskristallen oder Wolken, auf Wunsch Flammenbart, Gewand und Krone (Standard = Feuergott; Eisgöttin: "haar": "kristalle", "gewand": true, "bart": false, "stein": "#cdeeff", "glut": "#4fc3ff", "glas": 0.35). Zusätzlich immer erlaubt: `name` (Anzeigename), `koerper`, `notiz`.

| Parameter | Typ / Werte | Standard | Bedeutung |
|---|---|---|---|
| `groesse` | Zahl (≥ 0.2, ≤ 6) | `1` | Skalierung (1 = etwa 4 m) |
| `stein` | Farbe | `#4a3432` | Farbe der Würfel (Fels, Eis, Wolke, Gold …) |
| `glut` | Farbe | `#ff7a1c` | leuchtender Kern zwischen den Würfeln |
| `leuchten` | Zahl (≥ 0, ≤ 3) | `1` | wie stark der Kern leuchtet |
| `glas` | Zahl (≥ 0, ≤ 1) | `0` | glasig und durchscheinend (Eis 0.35) |
| `gesicht` | Farbe |  | Farbe des Kopfs (Standard: hellere Mischung aus Würfel- und Kernfarbe) |
| `augenfarbe` | Farbe | `#2a0f08` | Augen- und Mundfarbe (dunkel wählen) |
| `brauenfarbe` | Farbe |  | Farbe der Augenbrauen |
| `haar` | `flammen` \\| `kristalle` \\| `wolken` \\| `keins` | `flammen` | Haar |
| `flamme` | Farbe |  | andere Flammenfarbe (z. B. "#4fc3ff" = blaues Feuer) |
| `bart` | true/false | `true` | Flammenbart |
| `gewand` | true/false | `false` | langes Gewand aus Würfel-Ringen statt Beinen |
| `krone` | `keine` \\| `schnee` \\| `eis` \\| `gold` | `keine` | Krone auf dem Kopf |

### Frisuren (`haare`)

| Frisur | Beschreibung |
|---|---|
| `afro` | Großer runder Afro aus vielen Locken. |
| `anime_antenne` | Kurze, strubbelige Haare mit einer einzelnen senkrecht hochstehenden Strähne („Antenne“) – Jaro Funkenfaust. |
| `bob` | Bob bis zum Kinn. |
| `dauerwelle` | Kurze, dicht gelockte Dauerwelle (typisch Oma). |
| `dutt` | Haarknoten oben auf dem Kopf. |
| `flechtzopf` | Langer geflochtener Zopf hinten mit Haargummi. |
| `glatze` | Keine Haare. |
| `haarkranz` | Glatze oben, Haarkranz an Seiten und hinten (Opa). |
| `heldenmaehne` | Wilde kantige Heldenhaare: dicke Zacken nach oben und hinten, Strähnen fallen in die Stirn. |
| `hochzopf` | Hoher Pferdeschwanz oben am Hinterkopf. |
| `irokese` | Irokesenschnitt (hoher Kamm in der Mitte). |
| `kampfzopf` | Hoher langer Pferdeschwanz mit Leuchtband, zwei spitze Strähnen vorn (Heldinnen). |
| `kurz` | Kurze Haare mit kleinem Pony. |
| `lang` | Lange Haare bis über die Schultern. |
| `locken` | Wuschelige Locken. |
| `seitenscheitel` | Kurz mit schwungvollem Seitenscheitel. |
| `seitenzopf` | Seitlicher Pferdeschwanz über der Schulter. |
| `stachel` | Stachelfrisur mit Spitzen nach oben. |
| `stoppeln` | Ganz kurzer Stoppelschnitt (Buzzcut). |
| `strubbel` | Strubbelige Stufenfrisur: wilde Büschel oben, fransige Stirnsträhnen in alle Richtungen und eine große Strähne vorn, die beim Altern zuerst weiß wird – Jack. |
| `stufenschnitt` | Mittellange Stufenfrisur im Bacon-Stil: gewellte, geschichtete Strähnen mit hellen und dunklen Streifen laufen vom Wirbel nach vorn und fallen als schräger Pony zur Seite (im Bild links), Seiten und Nacken in Stufen – Finn. |
| `tolle` | Schwungvolle Tolle vorne, kurze Seiten (Rock ’n’ Roll, cool). |
| `topfschnitt` | Topfschnitt: glatter Helm mit geradem Pony knapp über den Brauen. |
| `wellen` | Lange gewellte Haare bis über die Schultern. |
| `windfrisur` | Schräg zur Seite gewehte kantige Haare mit langer Stirnsträhne über einem Auge. |
| `zauselkranz` | Glatze oben, darunter ein Kranz aus zerzausten Büscheln, die über den Ohren abstehen, und ein einzelnes Härchen obenauf – Uhrmacher, Erfinder, Professor. |
| `zoepfe` | Zwei Zöpfe an den Seiten. |
| `zopf` | Pferdeschwanz hinten. |
| `zwei_dutts` | Zwei Haarknoten oben links und rechts. |

### Accessoires (`extras`, Liste)

| Accessoire | Ort | Beschreibung |
|---|---|---|
| `alterungs_gesicht` | gesicht | Bekommt jeder Mensch automatisch (nicht eintragen): zeichnet beim Altern Falten, buschige graue/weiße Brauen und den Schnurrbart. |
| `amtshut_kette` | kopf | Hoher Zylinder mit goldenem Band (Bürgermeister, Serie 113). |
| `anime_kupferspulen` | koerper | Dicke Spulen aus glänzendem Kupferdraht um beide Unterarme (mit magenta Glimmen) und schwarze fingerlose Handschuhe – Jaro Funkenfaust. |
| `anime_kupferspulen_leer` | koerper | Dieselben Kupferspulen ohne Glimmen – die Ladung ist leer (Tiefpunkt im Kampf); als zweite Besetzung derselben Figur benutzen. |
| `anime_langschal` | koerper | Sehr langer Strickschal ohne Streifen mit Fransen – ein Ende hängt vorn, das lange Ende weht wie eine Fahne nach hinten (Farbe: extra_farbe). |
| `athenahelm` | kopf | Hoher Helm mit Helmbusch, nach oben geschoben (Göttin Athena); Farbe: extra_farbe. |
| `badekappe` | kopf | Glatte Badekappe mit Streifen (Farbe: extra_farbe). |
| `baerenfell` | koerper | Dickes Bärenfell über den Schultern mit Umhang nach hinten, Eisenplatte und Gürtel, dazu Eisenhandschuhe. Farbe: extra_farbe. |
| `bart` | kopf | Rauschebart unter dem Mund (Haarfarbe) – Opa, Zwerg, Weihnachtsmann. |
| `beamtenhut` | kopf | Schwarzer Hut mit zwei waagrechten Flügeln (himmlische Beamte, Amt der Toten). |
| `becher_kopf` | kopf | Becher Wasser auf dem Kopf (Farbe: extra_farbe) |
| `bergbart` | kopf | Bart wie ein Berghang: Felsblöcke, Moos, kleine Tannen und ein Vogelnest mit zwei Vögeln (Riese Skrymir). |
| `blaetter_haar` | kopf | Kleine grüne Blätter und Zweiglein stecken oben, an den Seiten und hinten im Haar und stehen ein wenig ab – Waldkind, Mädchen aus Lehm (passt zu langen Frisuren wie „lang“, „wellen“, „locken“; Farbe: Blattgrün, mit extra_farbe z. B. "orange" für Herbstlaub). |
| `blattkrone` | kopf | Krone aus Blättern mit kleinen Blüten (König der Affen). |
| `blattrock` | koerper | Rock aus großen Blättern (Affen vom Blumen-Berg). |
| `blitzbart` | kopf | Langer, eckig gelockter silberweißer Bart (Zeus); der Mund bleibt frei. |
| `brille` | kopf | Runde Brille. |
| `bronzeruestung` | koerper | Bronze-Brustpanzer mit Sonnenrad, Schulterplatten, Armschienen und Lederstreifen-Rock in „extra_farbe“ (Kämpfer der Götter). |
| `daemonenhoerner` | kopf | Zwei kräftige, geschwungene Hörner (Dämonen, Riesen). |
| `dickbart` | gesicht | Dicker runder Schnauzer (3D, extra gut sichtbar, auch unter der Brille), Farbe = haarfarbe. |
| `doppelklingen` | koerper | Zwei gekreuzte Leuchtschwerter auf dem Rücken (Leuchtfarbe: extra_farbe). |
| `drachenhoerner` | kopf | Goldene Geweih-Hörner, Schnurrbart-Fäden und Kiemen-Flossen (Drachenkönig). |
| `drittes_auge` | gesicht | Leuchtendes drittes Auge senkrecht auf der Stirn (der Gott, der alles sieht). |
| `dunkelruestung` | koerper | Schwarze Rüstung mit goldenen Kanten (düstere Gegner, falscher Affenkönig). |
| `eintreibermantel` | koerper | Bodenlanger nachtblauer Mantel aus Schuldscheinen: Schultern aus Münzstapeln, goldener Rechenschieber als Brust, hoher Kragen, am Gürtel hängen Menschen als Münzen. Für den Körper „eintreiber“. |
| `faehrkapuze` | kopf | Tiefe Kapuze der Sonnenboot-Kapitänin (Farbe: extra_farbe) mit goldenem Saum. |
| `falschbart` | kopf | Falscher weißer Bart, verkehrt herum angeklebt (die Spitze steht nach oben über die Nase), mit Gummiband – die schlechteste Verkleidung der Welt. |
| `falten` | gesicht | Freundliche Falten für alte Leute: Krähenfüße, zwei Stirnfalten, Lachfalten, kleine Tränensäcke (bei „alterung“ nicht nötig – das macht die Alterung selbst). |
| `federkappe` | kopf | Goldene Kappe mit rotem Bommel und zwei sehr langen, geschwungenen Federn (Affenkönig im Himmel). |
| `feuerraeder` | koerper | Zwei brennende Räder unter den Füßen (junger Himmelsheld). |
| `fischflossen` | kopf | Fisch-Soldat: große Rückenflosse auf dem Kopf, Kiemen-Flossen an den Wangen, runde Glupschaugen-Hügel (Farbe: extra_farbe). |
| `flammenhaar` | kopf | Haar aus lodernden Feuer-Klötzchen (Logi, das Lauffeuer). |
| `flechtbart` | kopf | Riesiger geflochtener Wikinger-Bart mit Goldringen und dicken Zöpfen neben dem Gesicht (Farbe = Haarfarbe). |
| `fliege` | koerper | Fliege am Kragen (Farbe: extra_farbe). |
| `fluegelhut` | kopf | Breiter Reisehut mit Goldband und zwei weißen Flügelchen an den Seiten (Hutfarbe: extra_farbe). |
| `fluegelschuhe` | koerper | Goldene Sandalen mit flatternden weißen Flügeln (Perseus). |
| `frostkrone` | kopf | Zackenkranz aus dunklen Eiskristallen mit hellblau leuchtenden Spitzen (Farbe: extra_farbe). |
| `frostschultern` | koerper | Dunkle Eiskristalle auf Schultern und Brust, dazu ein Bart aus Eiszapfen am Kragen (Farbe: extra_farbe). |
| `fuchsmantel` | koerper | Langer schmaler Mantel mit Fuchspelz-Kragen und Fuchsschwanz am Gürtel (Loki, eigener Entwurf). Farbe: extra_farbe. |
| `gebetskette` | koerper | Kette aus großen Holzperlen um den Hals (Farbe: extra_farbe). |
| `geisterhut` | kopf | Sehr hoher spitzer Papierhut (Boten der Unterwelt); Farbe: extra_farbe. |
| `gesichts_extras` | gesicht | Bekommt jede Figur automatisch (nicht eintragen): zeichnet Wutader, Tränentropfen, Glitzeraugen, Schattenstriche, Verlegenheits-Striche, Schweißperlen und Augenringe, wenn ein Ausdruck sie verlangt. |
| `glashelm` | kopf | Durchsichtiger runder Raumhelm mit Ring und kleiner Antenne; Gesicht und Haare bleiben sichtbar. |
| `goldhalsband` | koerper | Glühendes goldenes Halsband mit Ring vorn (die unsichtbare Leine des Zeus). |
| `goldkette` | koerper | Dicke goldene Gliederkette um den Hals mit großem runden Stern-Anhänger – sieht reich und lässig aus. |
| `goldkragen` | koerper | Breiter goldener Halskragen mit Anhängern, goldene Armreifen und Schärpe (Sagen-Gott, Oberkörper frei). |
| `goldnaht_arm` | koerper | Leuchtende goldene Zickzack-Naht rund um den linken Unterarm (Bildmitte-Seite) – das Geheimnis von Rosa und Opa (Serie 113). |
| `goldreif` | kopf | Goldener Stirnreif (der Zauberreif des Affenkönigs) mit zwei Schnörkeln. |
| `goldruestung` | koerper | Goldene Sagen-Rüstung mit roten Kanten: Brustplatte, Schulterstücke, Armschienen, Plattenrock (Affenkönig). |
| `gorgonenfluegel` | koerper | Zwei goldbraune Fledermaus-Flügel mit Krallen (die unsterblichen Schwestern der Medusa). |
| `gurkenscheibe` | kopf | Gurken-Kostüm: große Gurkenscheibe hinter dem Kopf. |
| `handklinge` | koerper | Leuchtendes Schwert in der rechten Hand (Leuchtfarbe: extra_farbe). |
| `hauer` | kopf | Zwei kleine Eberzähne am Unterkiefer (Gorgonen). |
| `heiligenschein` | kopf | Leuchtender goldener Heiligenschein über dem Kopf („Ich war’s nicht!“). |
| `heldenaugen` | gesicht | Große ausdrucksstarke Augen: weiß, leuchtende Iris (augenfarbe, bei ganz dunkler augenfarbe extra_farbe), dunkler Lidstrich, Glanzpunkte. Zwinkern, Lachen, Weinen bleiben normal. |
| `heldenbund` | kopf | Goldenes Diadem mit Stern und Federbusch (junge Himmelshelden). |
| `helm` | kopf | Fahrradhelm mit Lüftungsschlitzen und Schirm (Farbe: extra_farbe). |
| `hoernchen` | kopf | Zwei kleine leuchtende Drachenhörnchen auf dem Kopf (Farbe: extra_farbe). |
| `hohlaugen` | gesicht | Tiefe schwarze Augenhöhlen mit winzigem Lichtpunkt (unheimlich). |
| `hohlaugen_sanft` | gesicht | Große schwarze Augen mit warmem, großem Lichtpunkt (dieselbe Figur, aber gütig). |
| `hut` | kopf | Zylinderhut (Zauberer, feiner Herr). |
| `kampfjacke` | koerper | Offene dunkle Kampfjacke mit Stehkragen, dicken Schultern, Neon-Kanten und leuchtenden Bündchen (Leuchtfarbe: extra_farbe). |
| `kampfkapuze` | kopf | Dunkle Kapuze mit offenem Gesicht, Spitze nach hinten und Leuchtkante ringsum (Leuchtfarbe: extra_farbe). |
| `kampfnarbe` | gesicht | Feine helle Narbe über einer Augenbraue und zwei Leuchtstriche auf der Wange (extra_farbe). |
| `kampfumhang` | koerper | Langer wehender Umhang mit gezacktem Saum, Leuchtkante und Schulterspangen (Leuchtfarbe: extra_farbe, Stoff dunkel). |
| `kappa_panzer` | koerper | eckiger, moosgrüner Panzer auf dem Rücken |
| `kappe` | kopf | Baseballkappe mit Schirm (Farbe: extra_farbe). |
| `kappe_hoch` | kopf | Baseballkappe, die verdächtig hoch sitzt – als wäre etwas darunter versteckt |
| `kappe_rueckwaerts` | kopf | Baseballkappe verkehrt herum, Schirm hinten (Farbe: extra_farbe). |
| `kapuzenpulli` | koerper | Kapuzenpulli: Kapuze im Nacken, weiße Kordeln, Bauchtasche und Bündchen – immer mit langen Ärmeln, in der Farbe des Oberteils. |
| `katzenohren` | kopf | Haarreif mit Katzenohren (Farbe: extra_farbe, innen rosa). |
| `knochensack_ruecken` | koerper | Großer Sack voller Knochen über der Schulter (Schädel und Knochen schauen heraus, Riemen quer über die Brust). |
| `kochmuetze` | kopf | Weiße Kochmütze (Bäcker, Köchin). |
| `koenigsumhang` | koerper | Schwerer wehender Umhang in extra_farbe mit hellem Fellkragen und Goldsaum (Könige, Champions). |
| `kohlebart` | kopf | Kurzer, eckig gelockter schwarzer Bart (Schmied der Götter). |
| `kompasshut` | kopf | Pips kleiner Posthut mit wackeligem Kompass-Zeiger obendrauf (Hutfarbe: extra_farbe). |
| `kopfhoerer` | kopf | Große Kopfhörer. |
| `kopfschale` | kopf | große Wasserschale mit blauem Wellenrand auf dem Kopf, randvoll; das Wasser kippt mit und läuft nie aus |
| `kopfschale_deckel` | kopf | große Wasserschale mit Holzdeckel; der Stiel reicht zur rechten Hand (Geste deckel_halten) |
| `kopfschale_klein` | kopf | kleine Wasserschale mit blauem Wellenrand auf dem Kopf (Kind, Erwachsene), voll |
| `kopfschale_leer` | kopf | dieselbe große Schale, aber leer |
| `krawatte` | koerper | Krawatte (Farbe: extra_farbe). |
| `krone` | kopf | Goldene Krone mit Edelsteinen. |
| `laborkittel` | koerper | Weißer Laborkittel (Forscher, Ärztin) mit langen Ärmeln, Kragen und Stift in der Brusttasche. |
| `lampenschirm` | kopf | Lampenschirm als Hut, gelb mit pinken Fransen. |
| `langbart` | kopf | Langer schwarzer Block-Bart mit Goldring, Farbe = „extra_farbe“ des Accessoires (dunkel). |
| `langer_arm` | koerper | Der linke Arm ist zu lang geraten: ein krummes Stück Lehm mit dicker Hand am Ende, Farbe = „extra_farbe“. |
| `langfinger` | koerper | Sehr lange, dünne Finger an beiden Händen (Gruselgestalten). |
| `lehmflecken` | koerper | Fingerabdrücke und Risse aus dunklem Lehm auf Bauch und Rücken. |
| `lorbeerkranz` | kopf | Goldener Lorbeerkranz. |
| `lumpenkapuze` | kopf | Geflickte Kapuze (Farbe: extra_farbe), unter der goldene Kronenzacken hervorschauen – so versteckt sich ein König schlecht. |
| `mantel` | koerper | Langer, offener Mantel bis über die Knie mit hohem Stehkragen, Revers, Messingknöpfen und Taschen – schwingt beim Gehen (Farbe: extra_farbe, z. B. "braun"). |
| `mawashi` | koerper | roter Sumo-Gürtel (Mawashi) mit kurzem Schurz vorn und Knoten hinten |
| `moenchsrobe` | koerper | Orange-rote Mönchsrobe mit goldenen Linien (der sanfte Mönch). |
| `moos` | kopf | Moos, Gras und eine kleine Blume auf dem Kopf (500 Jahre unter dem Berg). |
| `muenzfinger` | koerper | Hände aus Münzstapeln: jeder Finger ein Stapel Goldmünzen (Körper „eintreiber“). |
| `muetze` | kopf | Wollmütze mit Bommel (Farbe: extra_farbe). |
| `mundpflaster` | gesicht | Zwei gekreuzte Pflaster über dem Mund (niemand darf pfeifen/reden). |
| `nachtmuetze` | kopf | Schlafmütze mit Bommel, hängt zur Seite (Farbe: extra_farbe). |
| `neonhoerner` | kopf | Zwei gebogene dunkle Hörner mit glühenden Spitzen (Bosse; Leuchtfarbe: extra_farbe). |
| `neonkopfhoerer` | kopf | Große dunkle Kopfhörer mit pulsierenden Leuchtringen und Mikrofon (Leuchtfarbe: extra_farbe). |
| `neonkrone` | kopf | Schwebende Krone aus Leuchtsplittern, dreht sich langsam (Könige, Endgegner; Leuchtfarbe: extra_farbe). |
| `neonruestung` | koerper | Helden-Rüstung: dunkle Brustplatte mit leuchtendem Kern, gestufte Schulterplatten mit Zacken, Armschienen, Knieplatten (Leuchtfarbe: extra_farbe). |
| `neonstiefel` | koerper | Hohe dunkle Stiefel mit Riemen und leuchtender Sohle (Leuchtfarbe: extra_farbe). |
| `neonstirnband` | kopf | Dunkles Stirnband mit Metallplatte, Leuchtlinie und zwei wehenden Enden (Leuchtfarbe: extra_farbe). |
| `neue_zaehne` | gesicht | Zwei riesige, blitzende neue Schneidezähne (Hasenzähne). |
| `opabart` | gesicht | Voller weißer Großvater-Bart mit Schnurrbart und buschigen Brauen (gemalt). |
| `partyhut` | kopf | Spitzer Partyhut mit Streifen und Bommel (Farbe: extra_farbe). |
| `perlenkrone` | kopf | Flache Kaiserkrone mit Perlenschnüren vorn (Himmelskaiser, König der Toten). |
| `pfeifermantel` | koerper | Langer, geschlossener Flickenmantel des Pfeifers: hoher Kragen, Knöpfe, bunte Flicken, zerfranste Säume, vorn eine rätselhafte Beule. |
| `pfeifermantel_offen` | koerper | Der Flickenmantel weit geöffnet: innen warmes, goldenes Futter mit vielen Taschen, in jeder schläft ein vermisstes Kind (Schlafmützen, Ringelsocken). Passt nur zum Körper „pfeifer“. |
| `pflaster` | gesicht | Pflaster auf der Wange (nach einem Sturz). |
| `poncho_alt` | koerper | Zerfetzter, dunkelroter Poncho mit hellen Streifen und Fransen über dünnem Körper. |
| `posttasche` | koerper | Pip, der verirrte Postbote: Gurt, große Brieftasche an der Hüfte mit herausschauenden Briefen und breiter Regenkragen (Taschenfarbe: extra_farbe). |
| `riesenhut` | kopf | Übertrieben großer, hoher Hut mit breiter Krempe, gelbem Band und weißer Blume (Farbe: extra_farbe, z. B. "rot"). |
| `riesenschnauzer` | kopf | Mächtiger geschwungener Schnurrbart (Greg); Farbe: extra_farbe. |
| `robe` | koerper | Lange Robe mit weiten Ärmeln und Goldkante in „extra_farbe“ (Meister, Beamte, Könige). |
| `rucksack` | koerper | Rucksack auf dem Rücken (Farbe: extra_farbe). |
| `rueckenschwert` | koerper | Leuchtendes Schwert schräg auf dem Rücken, Griff über der Schulter (Leuchtfarbe: extra_farbe). |
| `sakko` | koerper | Kurzes, offenes Sakko mit Revers, zwei Goldknöpfen, weißem Einstecktuch und langen Ärmeln (Farbe: extra_farbe, z. B. dunkelblau) – darunter sieht man das Oberteil als Hemd. |
| `sammlermantel` | koerper | Bodenlanger Sternenmantel mit Brieftasche voller roter Briefe und Erd-Säumen (der Sammler). Farbe: extra_farbe. |
| `schal` | koerper | Dicker Schal um den Hals mit zwei Enden vorne (Farbe: extra_farbe). |
| `schal_mund` | kopf | Schal bis über den Mund hochgezogen (Mund und Kinn verdeckt, Augen frei) – mit „schal“ zusammen ein dicker Winterschal (Farbe: extra_farbe). |
| `schlangenhaar` | kopf | Dreizehn lebendige Block-Schlangen statt Haaren, die sich schlängeln und züngeln (Medusa); vorn links „Kevin“ in Orange mit roter Fliege. Farbe: extra_farbe. |
| `schlangenhaar_wild` | kopf | Schlangenhaar ohne „Kevin“ (die Schwestern der Medusa); Farbe: extra_farbe. |
| `schlapphut` | kopf | Riesiger Schlapphut mit breiter, hängender Krempe und eingedrückter Krone (der Pfeifer). |
| `schleife` | kopf | Haarschleife oben seitlich (Farbe: extra_farbe). |
| `schleife_gelb` | kopf | Große gelbe Haarschleife seitlich oben (Rosa, Serie 113). |
| `schmiedeschuerze` | koerper | Lederschürze mit Brandflecken und Werkzeuggürtel (Schmied). |
| `schnauzbart` | gesicht | Buschiger Schnurrbart in Haarfarbe mit feiner dunkler Kontur – auch weiß/grau gut sichtbar (Opa, Uhrmacher). |
| `schnurrbart` | gesicht | Schnurrbart (in Haarfarbe). |
| `schuerze` | koerper | Schürze mit Latz, Bändern und Tasche (Farbe: extra_farbe – "weiss" für Köche). |
| `schweinsgesicht` | kopf | Schweineschnauze und große Schlappohren (Pigsy); Farbe: extra_farbe = Hautfarbe. |
| `schwimmbrille` | kopf | Schwimmbrille über den Augen mit Gummiband (Rahmenfarbe: extra_farbe, Gläser getönt). |
| `schwimmbrille_stirn` | kopf | Schwimmbrille hochgeschoben auf der Stirn – lässig, Augen frei (Farbe: extra_farbe). |
| `schwimmfluegel` | koerper | Aufblasbare Schwimmflügel an beiden Oberarmen (Farbe: extra_farbe, z. B. "orange"). |
| `schwimmring` | koerper | Rot-weißer Schwimmring um den Bauch (Farbe: extra_farbe). |
| `siegesfluegel` | koerper | Zwei große Flügel aus eckigen Federn in „extra_farbe“ (Nike, die Siegerin). |
| `silberruestung` | koerper | Silberne Himmels-Rüstung mit blauen Kanten (Himmelssoldaten, Donnerkönig). |
| `silbon_gesicht` | gesicht | Eingefallenes, knochenbleiches Gesicht mit tiefen eckigen Augenhöhlen, glimmenden Bernstein-Punkten und einem langen Riss. |
| `sommersprossen` | gesicht | Sommersprossen auf den Wangen. |
| `sonnenbrille` | kopf | Coole dunkle Sonnenbrille. |
| `sonnenbrille_stirn` | kopf | Dunkle Sonnenbrille, hochgeschoben auf die Stirn – Augen frei („Sie hat doch geguckt!“). |
| `sonnenhut` | kopf | Strohhut mit breiter Krempe und Band (Bandfarbe: extra_farbe) – Sommer, Strand, Garten. |
| `sonnenkrone` | kopf | Goldener Strahlenkranz hinter dem Kopf (Götter, Erleuchtete). |
| `spitzbart` | kopf | Kleiner, spitzer Kinnbart in Haarfarbe – Uhrmacher, Zauberer, feiner Herr. |
| `steinkrone` | kopf | Grobe Krone aus Stein-Zacken mit Eiskristallen (König der Riesen). |
| `sternenkapuze` | kopf | Tiefe Kapuze ohne Gesicht: innen nur Nacht mit funkelnden Sternen (der Sammler). Farbe: extra_farbe. |
| `sternenkragen` | koerper | Zurückgeschlagene Sternen-Kapuze als Wulst im Nacken (der Sammler ohne Kapuze). Farbe: extra_farbe. |
| `stirnband` | kopf | Sport-Stirnband (Farbe: extra_farbe). |
| `stirnmal` | gesicht | Kleines goldenes Zeichen auf der Stirn (Sagenwesen). |
| `stirnreif_eisen` | kopf | Schlichter Eisenreif mit Blitz-Rune über der Stirn. |
| `strohhut_alt` | kopf | Breiter, alter Strohhut mit ausgefranster Krempe und dunklem Band (Llanos). |
| `stubenfliege` | kopf | Kleine Stubenfliege, die oben auf dem Kopf sitzt (versteckter Hinweis). |
| `tarnhelm` | kopf | Dunkler Helm des Totenkönigs mit violettem Glimmen; das Gesicht bleibt frei (Perseus). |
| `tigerrock` | koerper | Kurzer Rock aus Tigerfell (orange mit schwarzen Streifen) und Gürtel. |
| `tomatenbauch` | koerper | Tomaten-Kostüm: große rote Kugel um den Bauch. |
| `tomatenblatt` | kopf | Grüner Tomaten-Stern mit Stiel auf dem Kopf. |
| `totenkrone` | kopf | Hohe schwarze Krone mit Goldzacken und violetten Steinen. |
| `tunika` | koerper | Griechische Tunika: Faltenrock in „extra_farbe“, Bronzegürtel und Stoffbahn über einer Schulter. |
| `uhrkette` | koerper | Goldene Uhrkette quer über die Weste bis in die Westentasche (passt zu „mantel“ und Motiv „weste“). |
| `umhang` | koerper | Superhelden-Umhang (Farbe: extra_farbe). |
| `waescheklammer` | kopf | Wäscheklammer auf der Nase (gelb). |
| `waschmaschinenrakete` | koerper | Fliegende Waschmaschine, in der die Figur bis zur Hüfte steckt: Bullauge, Flossen, Düse mit Flamme (nur in der Luft), Sockenleine und Seifenblasen (Flossen: extra_farbe). |
| `wattebart` | kopf | Flauschiger weißer Watte-Bart zum Verkleiden, mit Gummiband über die Ohren (Kind spielt Opa). |
| `wuerfelkette` | koerper | Kette aus braunen Würfeln um den Hals. |
| `zahnluecke` | gesicht | Die zwei oberen Schneidezähne fehlen (sichtbar beim Lachen und beim Ausdruck „zahngrinsen“). |
| `zauberhut` | kopf | Spitzer Zauberhut mit breiter Krempe und Sternen (Farbe: extra_farbe, z. B. "lila"). |
| `zopfgummis` | kopf | Zwei bunte Haargummis mit Kugel oben an den Zöpfen (für Frisur „zoepfe“; Farbe: extra_farbe). |
| `zwei_zaehne` | gesicht | Zwei große weiße Vorderzähne unter dem Bart. |

### Motive (`motiv`, Aufdruck vorne auf dem Oberteil)

| Motiv | Beschreibung |
|---|---|
| `blitz` | Blitz. |
| `blitz_klein` | Kleiner Blitz auf der linken Brust (Logo-Stelle) – frei von Kordeln und Bauchtasche des Kapuzenpullis. |
| `blume` | Große Blume mit sechs Blütenblättern. |
| `buchstabe` | Buchstabe(n) aus „motiv_text“ (z. B. Anfangsbuchstabe). |
| `dino` | Dinosaurier. |
| `eis` | Eistüte mit drei Kugeln. |
| `fussball` | Fußball. |
| `herz` | Herz. |
| `karo` | Kariert (Karomuster). |
| `katze` | Katzengesicht. |
| `keins` | Kein Aufdruck. |
| `kreis` | Großer Kreis. |
| `mond` | Mondsichel mit Sternen. |
| `note` | Zwei Musiknoten. |
| `pfote` | Pfotenabdruck. |
| `punkte` | Punkte. |
| `rakete` | Rakete mit Flammen. |
| `regenbogen` | Regenbogen mit Wolken. |
| `schraeg` | Diagonale Streifen. |
| `smiley` | Lachgesicht. |
| `sonne` | Lachende Sonne mit Strahlen. |
| `stern` | Großer Stern. |
| `streifen` | Querstreifen. |
| `weste` | Weste über einem Hemd: Hemdkragen oben, Knopfleiste mit vier Knöpfen und zwei Westentaschen (Weste = Farbe des Oberteils, Hemd = motivfarbe, Standard weiß). |
| `zahl` | Große Trikotnummer aus „motiv_text“ (Standard 10) mit Umrandung. |

## Kamera-Presets

`"kamera": "nah"` oder `{"preset": "nah", "ziel": "mia", …}`. Sichtbare Höhe = wie viel Meter am Motiv senkrecht ins Hochformat passen (für einen Erwachsenen von 1.95 m; Kinder werden kleiner gerahmt). Bild-y = wo das Motiv senkrecht sitzt (0 = oben, 1 = unten); die Ein-Wort-Untertitel stehen bei ≈ 0.58. Die Richtung plant die Engine pro Einstellung: vor dem Gesicht bzw. vor der laufenden Figur, zur Vorderseite des Orts hin, mit freier Sicht (siehe DREHBUCH.md).

| Preset | Wofür | Sichtbare Höhe | Bild-y | Kamerahöhe (Grad) | Winkel | Brennweite (fov) | Aliase |
|---|---|---|---|---|---|---|---|
| `amerikanisch` | Ganze Figur formatfüllend (Kopf bis Fuß) – Gesten mit dem ganzen Körper, zwei Figuren nebeneinander. | 2.7 m | 0.21 | 5° | ±20° | 38° | `cowboy`, `medium` |
| `detail` | Detail: die Augen oder ein Gegenstand ganz nah – Hinweis, Überraschung (Insert). | 0.5 m (nach Kopfgröße) | 0.42 | 6° | ±10° | 28° | `extreme_close_up`, `insert` |
| `frosch` | Froschperspektive: vom Boden nach oben – Figur wirkt groß, mächtig, bedrohlich oder heldenhaft. | 2.9 m | 0.24 | 0° | ±18° | 55° | `worms_eye`, `low_angle`, `untersicht` |
| `gross` | Großaufnahme: Kopf füllt ¾ der Bildbreite – starke Gefühle, Pointen. | 1.3 m (nach Kopfgröße) | 0.3 | 3° | ±15° | 32° | `close_up`, `closeup` |
| `halbtotale` | Ganze Figur mit viel Umgebung – Ankommen, Gehen, wo sind wir. | 4.2 m | 0.5 | 7° | ±20° | 40° | `full_shot`, `full`, `medium_wide` |
| `nah` | Kopf bis Knie – Reaktionen, Sprechen mit Händen (häufigste Einstellung). | 1.8 m | 0.25 | 4° | ±18° | 35° | `close`, `medium_close` |
| `totale` | Weite Einstellung: ganzer Ort, Figuren klein – zum Orientieren (Szenenanfang). Ohne „ziel“ die Totale des Orts. | 15 m | 0.55 | 16° | ±15° | 45° | `wide`, `establishing` |
| `ueber_schulter` | Über die Schulter von „ziel“ auf „ziel2“ (oder "ziel": ["a","b"]) – Gespräche, Konfrontationen. A ragt an den Bildrand, B sitzt im anderen Bilddrittel. | – | 0.36 | – | – | 40° | `over_shoulder`, `ots` |
| `vogel` | Vogelperspektive: steil von oben – Überblick, Figur wirkt klein/verloren. | 6.5 m | 0.5 | 76° | ±10° | 45° | `birds_eye`, `top` |

## Kamera-Bewegungen

`"bewegung": "name"` (Stärke mit `"staerke"`, 1 = normal; Verlauf mit `"easing"`: `linear`, `rein`, `raus`, `reinraus`, `sanft`). Ohne Angabe: `leicht_ran`.

| Bewegung | Beschreibung | Aliase |
|---|---|---|
| `fahrt_links` | Seitliche Kamerafahrt nach links (Motiv bleibt im Bild). | `truck_left`, `dolly_left` |
| `fahrt_rechts` | Seitliche Kamerafahrt nach rechts. | `truck_right`, `dolly_right` |
| `kippen` | Kamera kippt langsam schräg (Dutch Angle: Unsicherheit, Chaos). | `dutch` |
| `kran_hoch` | Kamera steigt nach oben (Überblick, Abschied). | `crane_up` |
| `kran_runter` | Kamera sinkt nach unten (Ankunft, Nähe). | `crane_down` |
| `kreisen_links` | Kamera kreist um das Motiv (von oben gesehen im Uhrzeigersinn, ≈ 32°). | `orbit_left` |
| `kreisen_rechts` | Kamera kreist um das Motiv (gegen den Uhrzeigersinn, ≈ 32°). | `orbit_right`, `orbit` |
| `leicht_ran` | Kaum merkliches Heranfahren (≈ 6 %) – Standard, wenn keine Bewegung angegeben ist. | `standard`, `atmen` |
| `ranfahren` | Heranfahren (≈ 25 %): Spannung, Gefühl wird stärker, Hinweis. | `push_in`, `heran` |
| `rausfahren` | Wegfahren (≈ 30 %): Enthüllung, Einsamkeit, Ende. | `pull_out`, `zurueck` |
| `schnell_ran` | Ruckartiger Zoom aufs Motiv in den ersten 0.3 s, danach langsam weiter heran (≈ 10 %, damit das Bild nie steht) – Comedy, Schreck. | `crash_zoom` |
| `schwenk_links` | Schwenk nach links (Kamera dreht sich, Motiv wandert nach rechts). | `pan_left` |
| `schwenk_rechts` | Schwenk nach rechts. | `pan_right` |
| `statisch` | Kamera steht völlig still (folgt aber dem Motiv, außer "folgen": false). | `static`, `keine` |
| `wackeln` | Unruhige Handkamera (Gefahr, Erdbeben, Hektik) – kräftiges Wackeln. | `handheld`, `shake` |
| `zoom_raus` | Optischer Zoom hinaus. | `zoom_out` |
| `zoom_rein` | Optischer Zoom hinein (Hintergrund rückt näher). | `zoom_in` |

## Lichtstimmungen

`"licht": "nacht"` oder `{"stimmung": "tag", "wechsel": [{"zu": "sonnenuntergang", "von": "S05", "dauer": 2}]}` je Szene. Ohne Angabe: das Standardlicht des Orts.

| Stimmung | Beschreibung | Aliase |
|---|---|---|
| `aaldunkel` | Stromausfall: dunkles Blau, Gesichter gut sichtbar. | – |
| `aalstube` | Gemütliches Wohnzimmer am Abend. | – |
| `aaltag` | Blaues Meer, helle warme Gesichter. | – |
| `abendrot_hell` | Sonnenuntergang mit hellem Vordergrund: orange-rosa Himmel, warme Kante, aber Haut und Kleidung bleiben natürlich. | `bright_sunset` |
| `adlerschatten` | Der Adler steht vor der Sonne: Himmel tief blau-lila, hartes Licht von hinten. | – |
| `anime_abendrot` | Helles Abendrot für Anime-Duelle: tiefe orange Sonne, pink-violetter Himmel, Gesichter bleiben gut sichtbar. | `anime_sunset` |
| `astabend` | Warmer Abend für die Party, Gesichter klar. | – |
| `asttag` | Heller Waldtag, klare Gesichter. | – |
| `axolicht` | Heller See: türkises Wasser, weiches Sonnenlicht von oben, freundlich. | – |
| `backerinnerung` | Erinnerung in der Wolken-Backstube: warmes Bernstein, wenig Farbe, Gesichter klar. | – |
| `backhimmel` | Über den Wolken: violettblauer Sternenhimmel, warmes Ofenlicht, weiche Schatten. | – |
| `baerabend` | Abend im Zoo, rosa Himmel, Gesichter gut sichtbar. | – |
| `baerall` | Weltraum: dunkles Blau, Figuren hell beleuchtet. | – |
| `baerdurst` | Heiße trockene Sonne, gelb-orange, klare Gesichter. | – |
| `baerfrost` | Im Gefrierfach: eisiges Blau, Gesichter gut sichtbar. | – |
| `baerglut` | Im Ofen: warmes oranges Glühen, Gesichter gut sichtbar. | – |
| `baertag` | Klarer Tag, warme Gesichter. | – |
| `bauchlicht` | Schummriges rosa Licht im Bauch, Gesichter gut sichtbar. | – |
| `beutellicht` | Im Beutel: warmes Rosa mit Lampenschein, dunkle Ecken. | – |
| `blattabend` | Partyabend im Baum: Orange und Violett. | – |
| `blatttag` | Heller Sommertag im Baum: Himmelblau, warme Sonne. | – |
| `daemmerung` | Blaue Stunde: lila-blauer Himmel, Lampen gehen an. | `dusk`, `blaue_stunde` |
| `dorntag` | Klarer Wüstentag, blauer Himmel, klare Gesichter. | – |
| `drachenregen` | Erster Regen: kühles, helles Blaugrün, alles frisch und satt. | – |
| `dschungelabend` | Dschungel in der Dämmerung: Violett und Gold, spannend, gut lesbar. | – |
| `dschungeltag` | Sonniger Dschungel: helles Türkis, warme Sonne, grüner Schimmer. | – |
| `duerretag` | Dürre: heißer heller Tag, blassgelber Himmel, trockenes Licht. | – |
| `echsentag` | Heller Sommertag am Wasser, klare Gesichter. | – |
| `eisnacht` | Polarnacht mit klaren Gesichtern. | – |
| `eistag` | Helle Polar-Dämmerung, kalt und klar. | – |
| `eiwarm` | Warmes, gemütliches Goldlicht. | – |
| `erinnerung` | Rückblick wie eine Erinnerung: warmes, weiches Licht, verblasste Farben, goldener Schimmer und starke Vignette – man sieht sofort, dass das früher war (am schönsten mit dem Übergang „weissblende“). | `rueckblick`, `flashback` |
| `eulenabend` | Violetter Abendwald, warmes Mondlicht, gut sichtbare Gesichter. | – |
| `eulennacht` | Tiefblaue Nacht mit hellem Mond, Figuren noch gut zu sehen. | – |
| `ewigkeit` | Am Ende des Himmels: zartes Gold und Lavendel, überall sanftes Licht (große Hand, fünf Säulen). | – |
| `finsternis` | Alle Lampen der Stadt sind aus: fast schwarz, nur Leuchtkanten; Gesichter bleiben erkennbar. | – |
| `flamingonacht` | Warme Sommernacht an der Lagune, violett-blauer Himmel, Figuren gut zu sehen. | – |
| `flamingotag` | Heißer Sommertag an der Lagune, türkis-pfirsichfarbener Himmel, helle Gesichter. | – |
| `fledernacht` | Mondnacht, Gesichter gut sichtbar. | – |
| `fledertag` | Goldener Nachmittag, klare Gesichter. | – |
| `flickdunkel` | Werkstatt, Licht aus: blaues Fensterlicht, noch gut lesbar. | – |
| `flicklicht` | Gemütliche Werkstatt am Abend: warmes Lampenlicht, Gesichter hell. | – |
| `froschtag` | Warmer Frühlingstag mit klaren Farben. | – |
| `froschwinter` | Kalter heller Wintertag, blaues Licht, Gesichter klar. | – |
| `frostdunkel` | Dunkelblau, das Licht ist aus, Gesichter noch gut sichtbar. | – |
| `frostnacht` | Die Nacht von Black Frost: schwarzblauer Himmel, kaltes Mondlicht, Gesichter gut lesbar. | – |
| `frosttag` | Kaltes helles Licht, klare Gesichter. | – |
| `fuchsnacht` | Blaue Wüstennacht, hell genug für Gesichter. | – |
| `fuchstag` | Heißer heller Wüstentag, klare Gesichter. | – |
| `gaehnnacht` | The Yawn ist da: violette Nacht, alles schläfrig und unheimlich, Gesichter gut lesbar. | – |
| `garnnacht` | Nacht unter Wasser, dunkles Blaugrün, Gesichter gut sichtbar. | – |
| `garntag` | Helles türkisgrünes Wasser über gelbem Sand, klare Gesichter. | – |
| `geckonacht` | Wohnzimmer in der Nacht: blaues Mondlicht, warme Fensterchen. | – |
| `geckotag` | Wohnzimmer am Tag: warme Sonne durchs große Fenster. | – |
| `goldene_stunde` | Warmes, tiefes Sonnenlicht, lange weiche Schatten, cremiger Himmel (Standard-Look). | `golden_hour`, `golden` |
| `goldene_stunde_hell` | Warmes Sonnenlicht wie „goldene_stunde“, aber ohne schwarze Schatten: Straße, Gesichter und alles unter einem Bus oder Baum bleibt hell – gut für das erste Bild. | `bright_golden_hour` |
| `goldfriede` | Nach dem Kampf: warmer, goldener Morgen, der Himmel wird hell, sanftes Gegenlicht. | – |
| `goldhimmel` | Goldener Wunder-Himmel: sattes Gold von oben bis zum Horizont, warmes helles Licht, klare Gesichter. | – |
| `goldnacht` | Blaue Nacht, hell genug für Gesichter. | – |
| `goldriss` | Kampf-Nacht: tiefes Nachtblau, goldenes Streiflicht von hinten (der Himmel ist aufgerissen), dunkelblauer Nebel in der Tiefe, warmes Licht auf den Gesichtern. | – |
| `goldtag` | Heller Sonnentag, klare Gesichter. | – |
| `gruselabend` | Unheimlicher Abend: glühend oranger Horizont unter violettem Himmel, lange Schatten, erste Lichter in den Fenstern. | – |
| `gruselnacht` | Grusel-Nacht: tiefvioletter Himmel mit Magenta am Horizont, Mondlicht als Streiflicht von hinten, violetter Nebel, leuchtende Fenster – KEINE Sterne. | – |
| `guerteltag` | Klarer Herbsttag, warm und freundlich, hellblauer Himmel. | – |
| `guertelwasser` | Grünblaues Flusswasser, helles Licht von oben. | – |
| `gurkbauch` | Warmes rosa Licht im Bauch, Gesichter gut sichtbar. | – |
| `gurktag` | Heller Unterwassertag, klare Gesichter. | – |
| `hasentag` | Klarer, kühler Wintertag mit warmer Sonne. | – |
| `himmelslicht` | Himmelspalast: türkis-rosa-goldener Himmel, weiches helles Licht von überall, Gold glänzt. | – |
| `hoatzinabend` | Warmer Abend im Dschungel, Gesichter gut hell. | – |
| `hoatzintag` | Heller feuchter Dschungeltag. | – |
| `hoehlenlicht` | Höhle hinter dem Wasserfall: warmes Laternenlicht, kühles Blau vom Wasser. | – |
| `igelabend` | Romantischer rosa Abend, Gesichter klar. | – |
| `igeltag` | Goldener Herbsttag mit klaren Farben. | – |
| `innen_gemuetlich` | Gemütlich drinnen: warmes Lampenlicht, Sonne fällt durchs Fenster. | `cozy`, `innen` |
| `innen_kalt` | Kühl drinnen: bläuliches Licht (Büro, Krankenhaus, Regentag). | `cold_interior` |
| `innen_nacht` | Drinnen nachts: Lampen an, draußen dunkel. | `night_interior` |
| `inselabend` | Abendsonne auf der Insel der Medusa: goldrosa Himmel, warmes Seitenlicht, lange Schatten. | – |
| `inselmond` | Mondnacht auf der Insel der Medusa: tiefblauer Himmel, helles Silberlicht, grünliche Schatten. | – |
| `kaefernacht` | Sternennacht, Gesichter gut sichtbar. | – |
| `kaefertag` | Warme Savanne, klare helle Gesichter. | – |
| `kampfabend` | Kampf-Look am Abend: lila-pinker Himmel, Gold auf den Gesichtern, pinke und blaue Leuchtkanten (Spannung steigt). | – |
| `kampfboss` | Kampf-Look Endgegner: dunkles Violett, rote und blaue Leuchtkanten (Schreck, größter Moment). | – |
| `kampfgold` | Kampf-Look Gold: dunkler Abendhimmel, goldenes Licht, blaue Gegenkante (Wendung, Sieg, Gefühl). | – |
| `kampfnacht` | Kampf-Look bei Nacht: tiefblau mit eisblauen Leuchtkanten und Sternen; Gesichter bleiben klar (Geheimnis, Stille, Gefahr). | – |
| `kampftag` | Kampf-Look bei Tag: kräftig blauer Himmel mit violett-pinkem Horizont, warmes Licht, helle Leuchtkanten (Anfang, Alltag, Humor). | – |
| `kerzenhuette` | Holzhütte bei Kerzenlicht: warmes, enges Licht, dunkle Ecken. | – |
| `kolinacht` | Mondnacht, Gesichter gut sichtbar. | – |
| `kolitag` | Heller Sommermorgen, klare Gesichter. | – |
| `krabnacht` | Nacht unter Wasser, violettblau, Gesichter gut sichtbar. | – |
| `krabtag` | Helles Wasser über rosa Sand, klare Gesichter. | – |
| `krachabend` | Neon-Abend auf dem Krachplatz (wie neonabend). | – |
| `krachfinale` | Großes Finale (wie neonboss). | – |
| `kraehabend` | Glühender Abendhimmel in Orange und Violett, klare Gesichter. | – |
| `kraehinnen` | Warmes Küchenlicht, klare Gesichter. | – |
| `kraehtag` | Heller Herbsttag, blassblauer Himmel, klare Gesichter. | – |
| `kragenmund` | Rosa Licht im Maul, Gesichter klar. | – |
| `kragennacht` | Milde blaue Nacht, Gesichter klar. | – |
| `kragentag` | Heller australischer Tag, Gesichter klar. | – |
| `kuechenlicht` | Warme Küche am Morgen, klare Gesichter. | – |
| `laterne_aus` | Laterne und Sonne sind aus: fast schwarz, nur ein kalter blauer Rand. | – |
| `laterne_schwach` | Die Laterne ist fast aus: dunkles Violettblau, nur Umrisse und Gesichter bleiben lesbar. | – |
| `laterne_tausend` | Die Laterne strahlt mit voller Kraft: warmes Goldlicht überall. | – |
| `laubabend` | Rosa Abendhimmel im Garten der Dame, klare Gesichter. | – |
| `laubtag` | Warmer Tag im Wald, blauer Himmel, klare Gesichter. | – |
| `laubweiss` | Der Himmel ist weg: alles oben schneeweiß, Gesichter klar. | – |
| `lebens_hitze` | Trickfilm-Studio, Hitze: tiefes Orange, starke warme Sonne. | `studio_hitze` |
| `lebens_nacht` | Trickfilm-Studio, Nacht: Mondblau mit warmem Restlicht, Gesichter gut lesbar. | `studio_nacht` |
| `lebens_studio` | Trickfilm-Studio: weiches warmes Hauptlicht von links vorn, kühle Kante von hinten, klare Farben (Lebenstipps in 3D). | `studio_film` |
| `lebens_studio_dunkel` | Trickfilm-Studio, dramatisch: dunkles Blauviolett, hartes Licht von unten rechts – für fiese Momente. | `studio_boese` |
| `lebens_wintertag` | Trickfilm-Studio, Wintermorgen: tiefe warme Sonne, blaue Schatten, blauer Himmel. | `studio_winter` |
| `leiernacht` | Mondnacht im Farnwald, Gesichter gut sichtbar. | – |
| `leiertag` | Heller Farnwald, frisch, klare Gesichter. | – |
| `leierzimmer` | Warmes Licht im Flur, klare Gesichter. | – |
| `llanogrusel` | Wie llanonacht, aber fast schwarz: Mond im Rücken, nur kaltes Streiflicht auf der Gestalt. | – |
| `llanonacht` | Vollmondnacht auf dem Land: schwarzblauer Himmel, kaltes Mondlicht, Gesichter lesbar, dunkler Dunst. | – |
| `mantellicht` | Warmes Laternenlicht mitten in der Nacht: der Blick in den Mantel des Pfeifers (geborgen, golden), hinten violette Nacht. | – |
| `maullicht` | Im Katzenmaul: rosa Dämmerlicht von vorn. | – |
| `mitternachtszimmer` | Kinderzimmer um Mitternacht: kleine Lampe an, Fenster schwarzblau, Gesichter gut lesbar. | – |
| `morgen` | Früher Morgen: weiches, kühl-warmes Licht, zarter Himmel. | `morning` |
| `mullprunk` | Lila-goldenes Palastlicht, Gesichter klar. | – |
| `mulltag` | Warmes Laternenlicht im Tunnel, Gesichter klar. | – |
| `muschelabend` | Sonnenuntergang am Strand: Orange, Rosa, Violett. | – |
| `muscheltag` | Strahlender Strandtag: tiefes Himmelblau, warme Sonne. | – |
| `nacht` | Nacht: dunkelblau, Mondlicht, Sterne, leuchtende Fenster und Laternen. | `night` |
| `nachtfahrt` | Fluss unter der Erde: tiefes Blau, kühles Streiflicht, Gesichter gut lesbar, Gold leuchtet. | – |
| `natternacht` | Theaterlicht: dunkler Saal, Bühne und Gesichter hell. | – |
| `nattertag` | Warmer heller Prärietag. | – |
| `neonabend` | Neon-Look: lila-pinker Abendhimmel, warmes Gold auf den Gesichtern, pinke und blaue Leuchtkanten (Arena, Turnier). | – |
| `neonboss` | Neon-Look: dunkles Violett, rote und blaue Leuchtkanten (Endgegner, größter Kampf). | – |
| `neongold` | Neon-Look: dunkler Saal, goldenes Licht, blaue Gegenkante (Sieg, Krone, Thron, Happy End). | – |
| `neonnacht` | Neon-Look: tiefblaue Nacht mit eisblauen Leuchtkanten; Gesichter bleiben klar (Kerker, Geheimnis, Grusel). | – |
| `neontag` | Neon-Look bei Tag: klarer blauer Himmel, weiches Licht, helle Kante um die Figuren (Anfang, Training, Humor). | – |
| `neujahrsmorgen` | Klarer Neujahrsmorgen im Schnee: hellblau, frisch. | – |
| `nordgewitter` | Gewitter im Riesenland: dunkelgraublauer Himmel, kaltes helles Seitenlicht. | – |
| `nordmorgen` | Klarer nordischer Morgen: hellblauer Himmel, frisches Sonnenlicht. | – |
| `nordnacht` | Nordische Nacht: tiefblau mit grünem Schimmer, helles Mondlicht. | – |
| `ofenglut` | Feuerschein: glühend rot-oranger Raum, warmes Licht von vorn (Götter-Ofen). | – |
| `otternacht` | Blaue Nacht am Meer, Gesichter klar. | – |
| `ottertag` | Heller Tag am Meer, klare Gesichter. | – |
| `pangoabend` | Oranger Abend, Gesichter klar. | – |
| `pangobahn` | Rosa U-Bahn-Licht, Gesichter klar. | – |
| `pangotag` | Warmer heller Savannentag, Gesichter klar. | – |
| `pfauabend` | Garten am Abend: rosa-violetter Himmel, warme Fensterlichter. | – |
| `pfautag` | Garten am Sommertag: blauer Himmel, warme Sonne. | – |
| `possumabend` | Waldlichtung im Abendlicht: rosa-violetter Himmel, goldene Sonne, gut lesbar. | – |
| `possumtag` | Waldlichtung am Tag: hellblauer Himmel, warme Sonne, sattes Grün. | – |
| `puppenlicht` | In der Puppe: honiggoldenes Licht durch die grüne Wand. | – |
| `quallendunkel` | Fast dunkel, nur Umrisse und Augen. | – |
| `quallenklasse` | Freundliches Klassenlicht. | – |
| `quallennacht` | Dunkles Nachtmeer, Gesichter gut sichtbar. | – |
| `quallentag` | Helles blaues Meer, klare Gesichter. | – |
| `raupenabend` | Abend im Blütenbaum: Violett und Orange. | – |
| `raupentag` | Frühlingstag: klares Hellblau, warme Sonne, rosa Blüten. | – |
| `regenwetter` | Regentag, aber freundlich: grauer Himmel und kühles, flaches Licht, dazu warmes Fülllicht von vorn – Gesichter und Kleidung behalten ihre Farben (anders als bei „sturm“). | `regentag`, `regen_freundlich` |
| `rennacht` | Violettblaue Winternacht, hell genug für Gesichter. | – |
| `rentag` | Klarer heller Wintertag, klare Gesichter. | – |
| `renzimmer` | Warmes Zimmerlicht, Gesichter gut sichtbar. | – |
| `riesendaemmerung` | Lila Dämmerung mit hellem Vordergrund: der Himmel wie „daemmerung“, aber Riesen, Bäume und Kinder bleiben klar zu sehen. | `giant_dusk` |
| `riesenfeuer` | Halle der Riesen: warmes Feuerlicht, dunkelblaue Höhe. | – |
| `riesennacht` | Helle Mondnacht für dunkle Riesen: tiefblauer Sternenhimmel, kräftiges Mondlicht von der Seite – Fels, Moos und Gesichter bleiben auch auf dem Handy gut zu sehen. | `giant_night` |
| `rotalarm` | Mitternacht-Alarm: fast schwarzer Himmel, blutroter Horizont, rotes Streiflicht (alle Zahlen werden rot). | – |
| `sagentag` | Märchenhafter Sagen-Tag: tiefblauer Himmel, warmer Horizont, klare Sonne, satte Farben. | – |
| `salatabend` | Dunkles Wasser, Gesichter klar. | – |
| `salatkueche` | Warme Küche, Gesichter klar. | – |
| `salattag` | Heller Tangwald, Gesichter klar. | – |
| `savannenabend` | Abendrot: oranger Himmel, violette Schatten. | – |
| `savannennacht` | Mondnacht: blau, Fenster warm, Figuren gut zu sehen. | – |
| `savannentag` | Strahlend sonnig: tiefblauer Himmel, heller Horizont, satte Farben. | – |
| `schlangenbauchlicht` | Im Bauch der Schlange: warmes Magenta mit goldenem Laternenlicht. | – |
| `schleimnacht` | Nacht unter Wasser, dunkelblau, Gesichter gut sichtbar. | – |
| `schleimtag` | Helles, blaues Wasser, klare Gesichter. | – |
| `schnabelnacht` | Ganz dunkle Stadt, nur Kerzen; Figuren gut zu sehen. | – |
| `schnabeltag` | Heller Vormittag am Fluss, frisches Grün, Gesichter hell. | – |
| `schnabelwasser` | Grünes Flusswasser mit Sonnenstrahlen. | – |
| `schneckennacht` | Garten bei Mondlicht: tiefes Blau, trotzdem gut lesbar. | – |
| `schneckentag` | Garten am Morgen: klares Blau, warme Sonne. | – |
| `schneeabend` | Es schneit: weiches Blau-Rosa, ruhig. | – |
| `schreckdunkel` | Fast ganz dunkel: nur die Gesichter vorn bekommen kaltes Licht (Lampen aus, etwas steht im Dunkeln). | – |
| `schuetznacht` | Mondnacht am Mangrovensee, Gesichter gut sichtbar. | – |
| `schuetztag` | Sonniger Mangroven-Mittag, klare Gesichter. | – |
| `seeabend` | Violettes Abendwasser, Gesichter hell. | – |
| `seelicht` | Klares türkises Wasser am Vormittag, Farben leuchten. | – |
| `silberflug` | Wie „silbertag“, aber hoch in der Luft mit dunklerem Himmel und Sternen – eine helle Himmelsfigur hebt sich gut ab. | `silver_flight` |
| `silberstadt` | Wie „silbertag“, aber fast ohne Farben – für das Luftbild der angehaltenen Stadt. | `silberne_stadt`, `silver_city` |
| `silbertag` | Die Welt steht still: heller, kühler, blasser Tag mit Sternen – für angehaltene Zeit im Garten oder auf der Straße (Kleidung der Hauptfiguren etwas kräftiger wählen, dann bleiben sie die einzigen Farbtupfer). | `stille_welt`, `silver_day` |
| `silvestergrusel` | Silvester nach Mitternacht, unheimlich: tiefes Violett, kaltes Streiflicht, Gesichter bleiben lesbar. | – |
| `silvesternacht` | Verschneite Silvesternacht: sattes Blauviolett, helles Mondlicht, warme Lampen. | – |
| `sonnenlos` | Die Sonne ist weg: tiefblaue Dunkelheit ohne Mond und Sterne, nur kaltes Licht – trotzdem gut zu erkennen. | – |
| `sonnenuntergang` | Sonnenuntergang: orange-pinker Himmel, sehr tiefe rote Sonne. | `sunset` |
| `sonnenuntergang_innen` | Zimmer bei Sonnenuntergang: tiefe orange Sonne fällt flach durchs Fenster (im Kinderzimmer auf den Schreibtisch), Lampen aus, warm und etwas dunkler, draußen orange glühender Himmel. | `abendsonne_zimmer`, `zimmer_abendrot` |
| `spechtfrueh` | Ganz früher Morgen, violett-rosa Dämmerung, warmes Fensterlicht, Figuren gut zu sehen. | – |
| `spechttag` | Klarer Morgen, türkis-goldener Himmel, helle Gesichter. | – |
| `steppenabend` | Rote Steppe bei Sonnenuntergang: Violett und Orange. | – |
| `steppentag` | Rote Steppe am Tag: tiefblauer Himmel, warme Sonne. | – |
| `sternennacht` | Tiefblaue, klare Nacht mit sanftem, warmem Licht auf den Gesichtern (Aufatmen nach dem Grusel). Sterne = Requisit „sternenmeer“. | – |
| `sternlicht` | Helles Meer am Tag: türkis, warme Fülle, gut lesbar. | – |
| `sternnacht` | Meer am Abend: tiefes Blau, warme Fülle, gut lesbar. | – |
| `stillgrau` | The Mute ist da: fast alle Farbe ist weg, dunkles Blaugrau, eiskalte Leuchtkanten, Gesichter klar. | – |
| `stinknacht` | Blaugrüne Frühlingsnacht mit hellem Mondlicht, Figuren gut zu sehen. | – |
| `stinktag` | Frischer Frühlingstag, rosa-gelber Himmel, helle Gesichter. | – |
| `studiolicht` | Warmes Studiolicht, klare Gesichter. | – |
| `sturm` | Sturm: grau-dunkler Himmel, flaches Licht, entsättigt. | `storm`, `gewitter` |
| `sturm_hell` | Gewitter, bei dem man alles sieht: blaugrauer Himmel und dunkle Wolken, aber Gesichter, Kleidung und Farben bleiben klar – für Kämpfe und Action (statt „sturm“). | `bright_storm` |
| `sturmende` | Ende der Welt im Sturm: stahlblauer Himmel, kaltes Seitenlicht, dunkles Meer. | – |
| `stygisch` | Unterwelt am Totenfluss: fast schwarz, türkisgrünes Licht von unten, violette Schatten. | – |
| `sumpftag` | Heller Tag am Teich, klare Gesichter. | – |
| `tag` | Heller Mittag: blauer Himmel, weißes Licht, kräftige Farben. | `day`, `mittag` |
| `tempelglut` | Im Tempel der Athena: warmes Feuerlicht von unten, dunkelblaue Tiefe. | – |
| `tiefsee_alarm` | Meer bei Gefahr: dunkler, violettblau, rotes Randlicht. | – |
| `tiefseelampe` | Tiefsee mit eingeschalteter Laterne: dunkelblaues Wasser, warmes goldenes Licht von vorn oben, gut lesbar. | – |
| `tiefseenacht` | Tiefsee mit ausgeschalteter Laterne: fast schwarzblau, kaltes schwaches Licht, Gesichter noch erkennbar. | – |
| `tintenschwarz` | Tintenwolke: fast schwarz, Gesichter von unten bläulich beleuchtet. | – |
| `titanensturm` | Schlacht der Titanen: dunkelroter Himmel, glühender Horizont, hartes warmes Licht von der Seite. | – |
| `tornacht` | Die Nacht des Drachentors: tiefes Türkisblau, warmes Gold von oben, Gesichter hell. | – |
| `totenlicht` | Amt der Toten: violett-grünes Dunkel mit warmen Laternen; Figuren bleiben gut zu sehen. | – |
| `tropenalarm` | Alarm: dunkles Violett-Blau, warmes Licht von der Seite. | – |
| `tropenmorgen` | Tropischer Morgen: warmes Rosa-Gelb hinter blaugrünen Blättern. | – |
| `unterwasser` | Helles, klares Meer: türkisblau, Sonne von oben, bunte Farben. | – |
| `vollmondnacht` | Helle Vollmondnacht ohne Mondscheibe am Himmel: tiefblau mit vielen Sternen, aber Gesichter (auch dunkle Haut) und Farben bleiben klar – für Mondfiguren und alle Nacht-Szenen mit viel Handlung. | `mondhell`, `full_moon_night` |
| `vorstadtnacht` | Klare tiefblaue Nacht vor Häusern: Fenster leuchten sanft statt zu überstrahlen, Gesichter hell und farbig. | `suburb_night` |
| `waechternacht` | Winternacht auf dem Wächterplatz: tiefblauer Himmel, warmes Augen- und Laternenlicht, Gesichter klar. | – |
| `waldnacht` | Mondnacht im Wald: blau, gut lesbar, warme Fülle. | – |
| `waldtag` | Waldlichtung am Tag: frischer blauer Himmel, warme Sonne. | – |
| `waltag` | Klarer Morgen auf dem Meer, zart gelber Horizont, helle Gesichter. | – |
| `waltief` | Dunkles Violettblau tief unten, warmes Kerzenlicht, Figuren gut zu sehen. | – |
| `walwasser` | Unter Wasser, leuchtendes Blaugrün, Gesichter hell. | – |
| `watscheldunkel` | Dunkler lila Bauch, Gesichter gut sichtbar. | – |
| `watscheltag` | Heller klarer Unterwassertag. | – |
| `wattabend` | Rosa Abend am Strand, warm und hell genug für Gesichter. | – |
| `watttag` | Heller Tag am Schlammstrand, klare Gesichter. | – |
| `weckgold` | Goldene Weck-Welle: warmes Goldlicht über Schnee. | – |
| `weihnachtsnacht` | Drinnen mitten in der Nacht: Lampen fast aus, nur Weihnachtsbaum und Lichterketten glühen warm, draußen tiefe Nacht. | `baumlicht`, `lichterglanz` |
| `weltall` | Offenes Weltall: kühles, klares Hauptlicht, violettes Fülllicht, dunkler Himmel, leuchtende Farben (passt zum Ort „weltall“). | `outer_space`, `sternenlicht` |
| `wombatnacht` | Mondnacht in der Graslandschaft, Gesichter gut sichtbar. | – |
| `wombattag` | Warmer Vormittag in der Graslandschaft, klare Gesichter. | – |
| `wuestenabend` | Wüste am Abend: violetter Himmel, orange Sonne, gut lesbar. | – |
| `wuestentag` | Wüste am Tag: türkisblauer Himmel, helle Sonne, warmer Sand. | – |
| `zikaabend` | Warmer Abend mit rosa Himmel, Gesichter gut sichtbar. | – |
| `zikadunkel` | Unter der Erde: dunkel mit warmem Lampenlicht, Gesichter klar. | – |
| `zikatag` | Heller Sommertag, klare Gesichter. | – |
| `zimtnacht` | Zimtschnee: tiefblaue Nacht mit warmem Goldlicht, gemütlich und zauberhaft. | – |
| `zornhimmel` | Zorn eines Gottes: dunkelroter Himmel mit glühendem Horizont, die Figuren hell davor. | – |

## Übergänge

In einer Einstellung: `"uebergang": "weissblitz"` oder `{"art": "schwarzblende", "dauer": 0.8}` – gilt für den Schnitt **in** diese Einstellung. Am Filmende: `"ende": {"uebergang": "schwarzblende", "dauer": 0.6}`.

| Übergang | Beschreibung | Standarddauer | Aliase |
|---|---|---|---|
| `schnitt` | Harter Schnitt (Standard). | 0 s | `cut`, `keiner` |
| `schwarzblende` | Abblenden auf Schwarz und wieder auf – für „später“, Szenenwechsel, Ende. | 0.7 s | `fade`, `fade_black`, `abblende` |
| `ueberblendung` | Weiche Überblendung vom alten ins neue Bild. | 0.5 s | `dissolve`, `crossfade` |
| `weissblende` | Weich über Weiß blenden – Traum, Erinnerung, Magie. | 0.8 s | `fade_white` |
| `weissblitz` | Weißer Blitz genau auf dem Schnitt – für Überraschungen, Zeitsprünge, „Was wäre wenn …“. | 0.4 s | `white_flash`, `blitz` |

## Ziele und Körperteile

Ein Ziel (für `ziel`, `an`, `blick`, `zu` …) ist: eine Figur der Szene (`"mia"`), ein Körperteil (`"mia.kopf"`), eine Requisit-ID, ein Spot des Orts oder ein Punkt `[x, y, z]` in Metern. Körperteile: `kopf`, `gesicht`, `augen`, `brust`, `ruecken`, `hand_rechts`, `hand_links`, `fuesse`, `oben`. `"kamera"` ist bei `anschauen`, `blick` und Richtungen erlaubt.

## Farben

Farben sind `"#rrggbb"`, `"#rgb"` oder ein Name:

| Name | Hex | | Name | Hex |
|---|---|---|---|---|
| `weiss` | `#f7f7f2` | | `schwarz` | `#1d1d22` |
| `grau` | `#8c8f96` | | `hellgrau` | `#c9ccd1` |
| `dunkelgrau` | `#4a4d55` | | `rot` | `#e0403a` |
| `dunkelrot` | `#9e2a2b` | | `rosa` | `#f6a5c0` |
| `pink` | `#e9489e` | | `orange` | `#ff8a1f` |
| `gelb` | `#f7cf2d` | | `gold` | `#e9b52b` |
| `beige` | `#e8d4a8` | | `creme` | `#f6ecd4` |
| `braun` | `#8a5a33` | | `hellbraun` | `#b9834f` |
| `dunkelbraun` | `#5a3920` | | `gruen` | `#46a83a` |
| `hellgruen` | `#8fd35a` | | `dunkelgruen` | `#2f6b2a` |
| `tuerkis` | `#2ec4b6` | | `hellblau` | `#7ec8f2` |
| `blau` | `#2f6fdb` | | `dunkelblau` | `#22357a` |
| `lila` | `#8a4fd6` | | `flieder` | `#c3a6ec` |
| `silber` | `#c8ccd4` | | `mint` | `#9fe8c8` |

Hautfarben (`haut`): `hell` `#f6d2b0`, `mittel` `#e8b48a`, `gebraeunt` `#c98d5e`, `dunkel` `#8d5a3b`, `sehr_dunkel` `#5e3a26`, `gelb` `#f5cf4a`.
