# Baukasten 1.0 – Technische Referenz

> Für Claude. Alles, um in Roblox Studio über die MCP-Werkzeuge den Szenen-Baukasten zu
> installieren, eine Szene nach dem Szenen-Plan zu bauen, zu testen und aufnahmefertig zu machen.
> Teil 3 enthält den **kompletten Quelltext** – 3.1–3.7 nur lesen, wenn er gebraucht wird
> (Installation auf Weg C, Fehlersuche); für die Installation auf Weg A oder B reichen 2.2 und die
> Snippets in 3.8. Jeder Quelltext wurde außerhalb von Studio mit dem Luau-Compiler, mit luau-lsp
> (Roblox-Typdefinitionen) und mit Laufzeit-Tests gegen nachgebaute Roblox-Objekte geprüft;
> was sich nur in Studio prüfen lässt, steht in 2.7.

**Inhalt** (Zeilennummern dieser Datei – zum gezielten Lesen eines Abschnitts)

| Abschnitt | ab Zeile |
|---|---|
| **1. Grundlagen** | 61 |
| 1.1 Aufbau im Ort | 63 |
| 1.2 Ablauf beim Play | 105 |
| 1.3 Drehbuch-Format | 149 |
| 1.4 Aktionen | 211 |
| 1.5 Vom Szenen-Plan zum Drehbuch | 263 |
| 1.6 Bildgestaltung in Zahlen | 332 |
| 1.7 Beispiel: Szene 006, Ablauf-Zeilen 1–4 | 355 |
| **2. Arbeiten in Studio** | 506 |
| 2.1 MCP-Werkzeuge | 508 |
| 2.2 Installation (einmal pro Ort) | 534 |
| 2.3 Standard-Animationen | 635 |
| 2.4 Szene bauen | 651 |
| 2.4.1 Sets | 686 |
| 2.4.2 Figuren | 704 |
| 2.4.3 Animationen | 721 |
| 2.4.4 Punkte und Kameras | 734 |
| 2.4.5 Drehbuch und Abschluss | 744 |
| 2.5 Testen | 753 |
| 2.6 Fehlerbilder | 788 |
| 2.7 In Studio prüfen | 810 |
| **3. Quelltexte** | 860 |
| 3.1 ReplicatedStorage.Baukasten.Hilfen (ModuleScript, 239 Zeilen) | 866 |
| 3.2 ReplicatedStorage.Baukasten.Licht (ModuleScript, 169 Zeilen) | 1110 |
| 3.3 ReplicatedStorage.Baukasten.Drehbuch (ModuleScript, 396 Zeilen) | 1284 |
| 3.4 ReplicatedStorage.Baukasten.Effekte (ModuleScript, 569 Zeilen) | 1685 |
| 3.5 ReplicatedStorage.Baukasten.Werkzeug (ModuleScript, 582 Zeilen) | 2259 |
| 3.6 ServerScriptService.Regie (Script, 550 Zeilen) | 2846 |
| 3.7 StarterPlayer.StarterPlayerScripts.Kamera (LocalScript, 502 Zeilen) | 3401 |
| 3.8 Snippets | 3908 |
| 3.8.1 grundgeruest | 3914 |
| 3.8.2 installieren (Weg A „Laden“) | 3996 |
| 3.8.3 einsortieren (Weg B „Datei“) | 4144 |
| 3.8.4 quelltext (Weg C „Abtippen“, auch für Drehbücher) | 4272 |
| 3.8.5 kontrolle | 4309 |
| 3.8.6 selbsttest_bauen | 4398 |
| 3.8.7 drehbuch_000 (Inhalt für ReplicatedStorage.Drehbuecher.000) | 4462 |
| 3.8.8 animationen_lesen | 4497 |
| 3.8.9 animationen_eintragen | 4569 |
| 3.8.10 animation_uebernehmen | 4601 |
| 3.8.11 figur_einsetzen | 4662 |
| 3.8.12 status (während Play, Server) | 4713 |
| 3.8.13 status_client (während Play, Client) | 4724 |

---

## 1. Grundlagen

### 1.1 Aufbau im Ort

Ein einziger Ort für alle Szenen: die lokale Datei **Rryum-Studio.rbxl**.

```text
Rryum-Studio.rbxl
├─ Workspace                      Attribut AktiveSzene = "006" (Text) – diese Szene läuft beim Play
│  └─ Szenen (Folder)
│     └─ 006 (Folder)             Ursprung X = 6000, Y = 0, Z = 0 (Nummer × 1000)
│        ├─ Set (Folder)          Bauten, Möbel, Requisiten – alles verankert
│        ├─ Figuren (Folder)      Modelle mit Humanoid; Name = ID aus der Besetzung (DU, MAX …)
│        ├─ Kameras (Folder)      K01, K02 … unsichtbare, verankerte Parts (CFrame = Kamerabild)
│        ├─ Punkte (Folder)       P_NAME: unsichtbare, verankerte Parts (Standort + Blickrichtung)
│        └─ Effekte (Folder)      optional: Anker für Chips, Partikel-Quellen …
├─ ReplicatedStorage
│  ├─ Baukasten (Folder, Attribut Version = "1.0")
│  │  ├─ Hilfen, Licht, Drehbuch, Effekte, Werkzeug (ModuleScripts)
│  │  └─ Animationen (Folder)     Animation-Objekte, KeyframeSequences … (Name = Name im Drehbuch)
│  └─ Drehbuecher (Folder)
│     └─ 006 (ModuleScript)       gibt das Drehbuch zurück (1.3)
├─ ServerScriptService
│  └─ Regie (Script)              Uhr, Licht, Figuren
├─ StarterPlayer
│  └─ StarterPlayerScripts
│     └─ Kamera (LocalScript)     Klappen, 9:16-Balken, Kamera, alle Bild-Effekte
├─ ServerStorage
│  └─ Vorlage (Folder)            Baseplate und SpawnLocation (aus dem Weg geräumt)
└─ Einstellungen                  Players.CharacterAutoLoads = false, Workspace.StreamingEnabled = false
```

Regeln:

- Alles einer Szene liegt in ihrem Ordner und höchstens ±450 Studs um ihren Ursprung (Szene 006:
  X 5550…6450). Ein zweites Set liegt z. B. bei Ursprung + (80, 0, 0) oder + (0, 0, 300).
- **Namen ohne Punkte** – Pfade im Drehbuch werden an „.“ getrennt. Namen in einem Ordner eindeutig.
- **Keine Skripte und keine Sounds in Szenen** (Modelle aus dem Creator Store bringen oft welche mit).
- Kamera-Marker heißen genau `K01` … `K99`, Punkte `P_…`, Figuren in GROSSBUCHSTABEN wie im Plan.
- Nie Magenta, Pink oder Lila auf größeren Flächen: daran erkennt die Pipeline die Klappen.
- Beim Play räumt die Regie die anderen Szenen weg und setzt das Licht – nur in diesem Testlauf; die
  Datei bleibt, wie sie ist. **Lighting nie von Hand für eine Szene ändern** (Uhrzeit, Atmosphere,
  Bloom …): Es gilt für alle Szenen im Ort. Der Look einer Szene gehört in `licht`/`lichtwerte` (1.3).

### 1.2 Ablauf beim Play

1. **Kamera** (LocalScript) zeigt sofort die **Startklappe**: ganzes Bild exakt RGB(255, 0, 255),
   ohne Text, ohne Balken. Sie blendet Roblox-Oberfläche und Mauszeiger aus, lädt Szene und
   Drehbuch, prüft es, lädt Inhalte vor (höchstens 10 s), stellt die erste Kamera ein, wendet
   `vorher` an und meldet sich über das RemoteEvent `ReplicatedStorage.RegieBereit`.
2. **Regie** (Script) hat inzwischen Szene und Drehbuch geprüft, die anderen Szenen weggeräumt,
   das Licht gesetzt, die Figuren vorbereitet (Wurzel verankert, Ruhe-Animation „Stehen“) und die
   Animationen geladen (höchstens 8 s). Nach der Meldung der Kamera (Wartezeit höchstens 30 s)
   wendet sie `vorher` für die Figuren an und setzt `SzenenStart` = Serverzeit + 2,0 s.
3. **t = 0** ist der Moment, in dem die Startklappe verschwindet. Sie steht also mindestens 2 s.
4. **Szene:** Das Bild ist ein mittiger 9:16-Streifen (Breite = Bildhöhe × 9/16), links und rechts
   schwarze Balken. Alle Schritte laufen nach dieser Uhr.
5. **Ende** = größerer Wert von `laenge` und (letzter Schritt + seine `dauer` + 1,0 s). Dann
   **Endklappe** (1,5 s, ganzes Bild Magenta), danach schwarzes Bild „FERTIG – Aufnahme stoppen“.

Konsole (`get_console_output`) bei einem guten Lauf, z. B.:

```text
[Kamera] Startklappe an
[Regie] Szene 006: t = 0 in 2.0 s, Endklappe bei t = 38.70 s (36 Schritte).
[Kamera] Startklappe aus – t = 0 (Endklappe bei 38.70 s)
[Kamera]   0.00 s  K01
[Kamera]   1.80 s  K02
[Kamera]   6.00 s  K04 (Fahrt)
[Kamera] Endklappe an
[Kamera] FERTIG – Aufnahme stoppen
[Regie] Szene 006 fertig.
```

Status-Attribute am Workspace (Snippets `status` und `status_client`, 3.8):

| Attribut | Seite | Werte |
|---|---|---|
| `RegieStatus` | Server | Vorbereitung → wartet auf Kamera → läuft → (Testhalt) → fertig / Testende / Fehler |
| `RegieFehler` | Server | Fehlertext (dann zeigt das Bild den Fehler) |
| `SzenenStart`, `SzenenPause` | Server | Serverzeit von t = 0; angehaltene Szenenzeit im Testmodus |
| `KameraStatus` | Client | Startklappe → bereit → start → szene → endklappe → fertig / Testende / Fehler |
| `KameraZeit` | Client | aktuelle Szenenzeit (alle 0,1 s) |

Fehler beim Play: Statt Magenta zeigt das Bild **dunkelrot** „FEHLER – nicht aufnehmen. Sag Claude
Bescheid:“ und den Grund. Mit „Run“ (F8) statt „Play“ (F5) gibt es keinen Spieler und keine Kamera –
immer Play.

### 1.3 Drehbuch-Format

`ReplicatedStorage.Drehbuecher.NNN` ist ein ModuleScript, das eine Tabelle zurückgibt:

```lua
return {
	szene = "006",          -- optional, nur zur Kontrolle
	laenge = 38.7,          -- PFLICHT: „Länge ca. X s (nach der Klappe)“ aus der Kopfzeile des Plans
	licht = "Innen",        -- optional: Neutral (Standard), Tag, Abend, Nacht, Innen, Trueb
	lichtwerte = { ClockTime = 14, Atmosphere = { Density = 0.3 } }, -- optional: Licht-Werte (siehe unten)
	unschaerfe = false,     -- optional: true = DepthOfField/Blur in Lighting bleiben an
	ruhe = true,            -- optional: false = keine Ruhe-Animation „Stehen“
	vorher = {              -- optional: Anfangszustand, sofort angewendet (ohne t, ohne Dauer)
		{ was = "setze", figur = "DU", punkt = "P_DU" },
		{ was = "pop", objekt = "Figuren.DU.Head.Chip1", an = false },
	},
	schritte = {            -- PFLICHT: t = Sekunden nach dem Verschwinden der Startklappe
		{ t = 0.0, was = "kamera", ziel = "K01", notiz = "S01 Du steckst im Aufzug fest." },
		{ t = 1.8, was = "kamera", ziel = "K02" },
		{ t = 2.7, was = "pop", objekt = "Figuren.DU.Head.Chip1" },
	},
}
```

- **Schritt** = Tabelle mit `t` (Zahl ≥ 0; nicht in `vorher`), `was` (Aktion, 1.4), Feldern der Aktion
  und optional `notiz` (frei, wird ignoriert – für Satz-Nummer und Text). Die Reihenfolge in der
  Liste ist egal; gleiche Zeiten laufen in Listenreihenfolge.
- **Pfade** (`objekt`) gehen ab dem Szenen-Ordner: `"Set.Kabine.Anzeige"`, `"Figuren.DU.Head.Chip1"`,
  `"Effekte.Luft.Chip"`. **Figuren** (`figur`) = Name im Ordner Figuren. **Punkte** = `"P_…"`.
  **Kamera-Ziele** = `"K01"` ….
- **Farben:** `{ r, g, b }` mit 0–255 oder `Color3`. **Vektoren:** `{ x, y, z }` oder `Vector3`.
- **Licht-Werte** (`lichtwerte`, `werte` bei `lichtstimmung`): Lighting-Eigenschaften mit ihrem Namen
  aus Studio (`ClockTime = 15.5`, `Brightness = 2.5`, `Ambient = { 110, 100, 90 }`,
  `ExposureCompensation` …) und Untertabellen für die Effekte in Lighting:
  `Atmosphere = { Density = 0.3, Haze = 1, Decay = { 90, 100, 120 } }`,
  `Bloom = { Intensity = 0.8, Threshold = 1.2 }`, `SunRays = { Intensity = 0.1 }` und
  `Farbe = { Saturation = 0.15, Contrast = 0.1, TintColor = { 255, 240, 225 } }` (Farbkorrektur der
  Voreinstellung). Fehlt so ein Effekt in Lighting, legt der Testlauf ihn an.
- **Animationen** (`anim`): Name in `Baukasten.Animationen` (z. B. `"DU_Winken"`), Asset-ID als Zahl,
  `"rbxassetid://…"` oder eine Instanz.
- Das Modul darf nur eine Tabelle zurückgeben – kein `script.Parent`, keine `require`s, keine Funktionen.

**Prüfung** (`Drehbuch.pruefen`, läuft in Regie, Kamera und `W.pruefe`). Fehler stoppen das Play mit
dem roten Fehlerbild, Hinweise stehen in der Konsole bzw. im Bericht.

- Fehler: `laenge` fehlt · `schritte` leer · unbekanntes `was` · `t` fehlt oder < 0 · Pflichtfeld
  fehlt · falscher Typ · Punkt ohne `P_` · Kamera-Name nicht `K` + zwei Ziffern · `gehe` ohne
  `punkt`/`punkte` · `bewege` ohne `punkt`/`versatz`/`drehung` · `tween` mit leerem `werte` ·
  unbekannte Licht-Voreinstellung · erster `kamera`-Schritt nicht bei t = 0 · `kamera`/`wackeln` in
  `vorher` · unbekannte Eigenschaft oder falscher Typ in `lichtwerte` bzw. `werte` von
  `lichtstimmung` · `lichtstimmung` ohne `name` und ohne `werte` · mit Szene: fehlender Marker,
  Figur, Punkt, Objekt oder Animation, kein TextLabel (`text`/`zaehle`), `pop` auf etwas anderem als
  GUI, `bewege` auf einer Figur, unbekannte Eigenschaft in `tween`.
- Hinweise: unbekanntes Feld (Tippfehler?) · magentaähnliche Farbe · weniger als 8 oder mehr als
  16 Einstellungen · Einstellung kürzer als 1,2 s · Schritt nach `laenge` · Endklappe später als
  `laenge`.
- **Einstellung** = von einem Schnitt zum nächsten. Ein `kamera`-Schritt ohne `dauer` ist ein
  Schnitt; mit `dauer` ist er eine Fahrt innerhalb der Einstellung.
- **Ende** = `max(laenge, letzter Schritt t + dauer + 1,0)`. Damit die Szene genau `laenge` lang ist:
  die letzte Aktion spätestens bei `laenge − 1,0` enden lassen. `gehe` hat keine `dauer` – seine
  Laufzeit (Weg ÷ tempo) selbst einrechnen.

### 1.4 Aktionen

**Bild (Client – läuft beim Spieler, also genau im aufgenommenen Bild; hält im Testhalt an):**

| was | Pflicht | weitere Felder (Standard) | Wirkung |
|---|---|---|---|
| `kamera` | `ziel` | `dauer` (0 = Schnitt), `stil` ("Sine"), `richtung` ("InOut"), `fov` (Attribut FOV des Markers, sonst 70), `schieben` (0), `blick`, `blickhoehe` (0), `folge` | Kamera auf Marker. `dauer` > 0 = Fahrt vom aktuellen Bild der bisherigen Einstellung dorthin (mit gleichem `t` wie ein Schnitt: Fahrt ab diesem Schnitt). `schieben` = Studs langsam vor (+) oder zurück (−) über die ganze Einstellung (Push-in). `blick` = Figur oder Punkt, auf den sie schaut (+ `blickhoehe`). `folge` = Figur oder Punkt, dessen Bewegung sie mitfährt. |
| `blende` | – | `nach` (1 = schwarz, 0 = klar), `dauer` (0.5) | Schwarzblende im Bild (sparsam: der Plan will meist keine) |
| `wackeln` | – | `staerke` (0.25 Studs), `dauer` (0.6) | Kamera-Ruck, klingt ab |
| `bewege` | `objekt` + `punkt`/`versatz`/`drehung` | `punkt`, `versatz` {x,y,z}, `drehung` {x,y,z} in Grad, `dauer` (1), `stil`, `richtung` | Part oder Model gleitet zu einem Punkt bzw. um Versatz/Drehung (dreht um den Pivot – Türen: Model mit PrimaryPart an der Angel). Nicht für Figuren. |
| `zeige` / `verstecke` | `objekt` | – | sofort ein-/ausblenden (beendet ein laufendes `blinken`) |
| `pop` | `objekt` | `an` (true), `dauer` (0.2) | BillboardGui/SurfaceGui oder Frame/TextLabel mit Hüpfer ein (Größe 0 → 1,15 → 1) bzw. mit `an = false` aus |
| `blinken` | `objekt` | `dauer` (1), `takt` (0.5 s für an + aus), `an` (true = am Ende sichtbar) | an/aus im Takt |
| `text` | `objekt`, `text` | `farbe` | Text eines TextLabels setzen (`objekt` = TextLabel oder etwas mit TextLabel darin; beendet `zaehle`) |
| `zaehle` | `objekt`, `von`, `bis` | `dauer` (1), `format` ("%d"; "mm:ss", "hh:mm:ss" oder Muster wie "%d €"), `farbe` | Zahl läuft von → bis |
| `leuchten` | `objekt` | `an` (true), `farbe` (255/214/90), `dichte` (0.55), `dauer` (0.3), `puls` (Sekunden je Puls), `mitlicht` (false) | Umriss + Füllung (Highlight „Regie_Leuchten“); `puls` bis zum nächsten `leuchten` am Objekt; `mitlicht` = PointLight dazu; `an = false` blendet aus |
| `licht` | `objekt` | `an`, `helligkeit`, `farbe`, `dauer` (0) | alle Lampen (PointLight/SpotLight/SurfaceLight) und Neon-Teile im Objekt: an/aus, Helligkeit und Farbe gleiten über `dauer` |
| `flackern` | `objekt` | `dauer` (1), `an` (true = danach an) | Lampen + Neon flackern unregelmäßig |
| `tween` | `objekt`, `werte` | `dauer` (0.5), `stil`, `richtung`, `alle` (false) | Eigenschaften weich ändern, z. B. `werte = { Transparency = 1 }`; `alle = true` auch für alle Nachkommen, die die Eigenschaft haben (ohne HumanoidRootPart) – dabei zählt `…Transparency` relativ: Unsichtbares (Hilfsteile, einzeln versteckte Requisiten) bleibt unsichtbar, Glas wird nie deckender |
| `partikel` | `objekt` | `an`, `stoss` (Anzahl) | ParticleEmitter an/aus bzw. Stoß (`Emit`), Fire/Smoke/Sparkles an/aus |
| `lichtstimmung` | `name` oder `werte` | `werte` (Licht-Werte wie `lichtwerte`), `dauer` (1) | mit `name`: auf eine Licht-Voreinstellung überblenden (plus `werte`); ohne `name`: nur `werte` ändern, z. B. Uhrzeit-Sprung beim Schnitt `werte = { ClockTime = 16.5 }, dauer = 0` |

**Figuren (Server – rechnen in Echtzeit, laufen im Testhalt weiter):**

| was | Pflicht | weitere Felder (Standard) | Wirkung |
|---|---|---|---|
| `setze` | `figur`, `punkt` | – | Figur sofort auf den Punkt (Füße auf den Boden, Blick wie der Punkt) – auch für „Umsetzen beim Schnitt“: die Kamera setzt eine stehende Figur im selben Bild mit um (sonst käme es ein, zwei Bilder zu spät an) |
| `gehe` | `figur`, `punkt` oder `punkte` | `tempo` (8 Studs/s), `art` ("laufen" = Humanoid:MoveTo mit Physik / "gleiten" = verankert, exaktes Timing), `anim` ("Gehen"), `animtempo` (tempo ÷ 12), `ausrichten` (true = am Ziel wie der Punkt blicken), `mischen` (false) | Figur geht zum Punkt bzw. über mehrere Punkte. „laufen“ braucht begehbaren Boden (CanCollide) und freien Weg; wer nicht rechtzeitig ankommt, wird hingestellt (Hinweis in der Konsole). |
| `animation` | `figur`, `anim` | `schleife` (false), `halten` (false = am Ende loslassen; true = letzte Pose halten), `tempo` (1), `dauer` (bis zum Ende), `ueberblend` (0.2), `mischen` (false) | Animation abspielen (Priority Action) |
| `stopp` | `figur` | `anim` (ohne = alle Aktionen), `ueberblend` (0.2) | Animation(en) beenden |
| `schaue` | `figur`, `ziel` | `dauer` (0.35) | Figur dreht sich zu einer Figur oder einem Punkt |

Weitere Regeln:

- **Ablösen:** Ein neuer Bild-Effekt auf demselben Objekt ersetzt den laufenden (`bewege`, `pop`,
  `leuchten`, `licht`/`flackern`, `tween` mit denselben Eigenschaften); `zeige`/`verstecke` beenden
  `blinken`, `text` beendet `zaehle`. Jeder Effekt wirkt ab seinem `t` sofort – auch zwei Schritte
  mit gleichem `t` nacheinander: erst Sprung (`dauer = 0`), dann Flug startet am Sprungziel.
- **Unsichtbar:** `zeige`/`verstecke` hängen das Objekt beim Spieler kurz nach
  `ReplicatedStorage.Regie_Versteckt` (nur lokal). Für Ein-/Ausblenden mit Übergang `tween` mit
  `Transparency` (bei Figuren `alle = true`).
- **pop und Chips:** `W.chip` baut BillboardGui → Frame „Chip“ → TextLabel „Text“. Im Drehbuch ist
  `objekt` das BillboardGui, z. B. `"Figuren.DU.Head.Chip1"`. In `vorher` mit `an = false` ausschalten,
  dann zur richtigen Zeit `pop`.
- **tween-Werte:** Zahlen, Farben `{r,g,b}`, Vector3 `{x,y,z}`, UDim2 `{xs, xo, ys, yo}` oder `{xs, ys}`,
  Enums als Text (`Material = "Neon"`). Booleans und Texte springen am Ende.
- **Animationen der Figuren:** Unter allem läuft „Stehen“ (Priority Idle, Schleife). Eine neue
  `animation` oder `gehe` beendet gehaltene/laufende Aktionen dieser Figur – mit `mischen = true`
  laufen sie weiter (z. B. Winken beim Gehen).
- Server-Aktionen sind nicht pausierbar: Im Testhalt laufen Wege und Animationen weiter – den
  Screenshot direkt nach dem Halt machen.

### 1.5 Vom Szenen-Plan zum Drehbuch

| Im Plan | Im Ort / im Drehbuch |
|---|---|
| Kopfzeile „Länge ca. X s (nach der Klappe)“ | `laenge = X` |
| `## Look` (Licht, Farben, Stimmung) | `licht` + `lichtwerte`; Farben/Materialien der Sets; lokale Lampen |
| `## Besetzung` (ID, englischer Prompt) | `generate_avatar` mit genau diesem Prompt → Figur mit Namen = ID (2.4.2) |
| `## Orte (Sets)` | Unterordner in `Set` (z. B. `Set.Kabine`) am angegebenen Ursprung |
| `## Requisiten & Effekte` | Objekte im Set/in `Effekte` + passende Aktionen (`text`, `pop`, `leuchten`, `partikel` …) |
| `## Kameras & Punkte` | `W.kameraAuf` / `W.marker` / `W.punkt` (2.4.4); „Einstellung“ + FOV → Abstand und `fov` |
| `## Ablauf`, Spalte **#** | Kommentar/`notiz` |
| Spalte **Zeit (s)** | `t` des `kamera`-Schritts der Zeile (Schnitt am Zeilenanfang); Zeitangaben in „Was passiert“ = `t` der übrigen Schritte |
| Spalte **Satz** | `notiz = "S03 …"` – Satzgrenzen sind die Schnittzeiten |
| Spalte **Ort** | in welchem Set die Kamera steht (Kontrolle) |
| Spalte **Kamera** | „K05, Schnitt“ → `kamera` ohne `dauer`. „K03 → ab 6.0 Schwenk zu K04 (1.2 s)“ → zweiter `kamera`-Schritt mit `t = 6.0, dauer = 1.2`. „K12 → K13, langsamer Push-in“ (Fahrt, Rückfahrt, Mitfahrt) ohne Zeit → `kamera K12` beim Zeilenbeginn und direkt dahinter `kamera K13` mit **gleichem `t`** und `dauer` = Länge der Zeile. Zoom („FOV 50 → 42 in 0.3 s“) → derselbe Marker noch einmal mit `fov` und `dauer`. Push-in mit nur einem Marker → `schieben`. |
| Spalte **Was passiert** | Figuren: `setze`/`gehe`/`animation`/`schaue`; Dinge: Bild-Aktionen. `Anim FIGUR (Dauer): "prompt"` → `generate_animation` (2.4.3) + `animation` |
| Spalte **Text im Bild** | nur Schrift **in der Welt** (Chip, Schild, Display): `W.chip`/`W.schild` + `pop`/`text`/`zaehle`. **Keine Untertitel, kein Hook-Text** – die setzt die Pipeline später ein. |
| `## Bau-Hinweise` | befolgen (Reihenfolge, Ersatz bei Problemen) |
| `## Prüfliste` | beim Testen abhaken (2.5) |

**Plan-Wünsche ohne eigene Aktion – so geht es:**

- **Look mit Atmosphere, Bloom, Sättigung:** alles in `lichtwerte` (1.3). Uhrzeit springt beim Schnitt:
  `lichtstimmung` ohne `name`, `werte = { ClockTime = 15 }`, `dauer = 0`, gleiches `t` wie der Schnitt;
  langsam „ab Zeile 12 bis 17 Uhr“: dasselbe mit `dauer` = Sekunden bis zum Ende.
- **Schreibmaschine** (Buchstabe für Buchstabe): in `vorher` `tween` am TextLabel
  `werte = { MaxVisibleGraphemes = 0 }`, dann `tween` `werte = { MaxVisibleGraphemes = 17 }`
  (Anzahl Zeichen) mit `dauer` und `stil = "Linear"`.
- **Anzeige, Kalender, Handy-Bildschirm wechseln:** mehrere `text`-Schritte (je Wechsel einer);
  Uhr/Zähler: `zaehle` mit `format = "hh:mm:ss"`.
- **„+1“ steigt auf und verblasst:** BillboardGui; `pop`, dann mit gleichem `t` und gleicher `dauer`
  `tween` am BillboardGui `werte = { StudsOffset = { 0, Startwert + 1, 0 } }` und `tween` mit
  `alle = true`, `werte = { TextTransparency = 1, BackgroundTransparency = 1 }`.
- **Ganzes Modell aus-/einblenden** (Figur, Möbel, Geist): `tween` mit `alle = true` und
  `werte = { Transparency = 1 }` bzw. `0` – das Gesicht (Decal) geht mit, einzeln versteckte
  Requisiten bleiben versteckt. Schrift darin zusätzlich mit `TextTransparency`. Hart aus/an:
  `verstecke`/`zeige`.
- **Requisite in der Hand** (Handy, Kuchen, Hörer): als Kind der Figur (Part oder Model) an die Hand
  legen, `WeldConstraint` mit Part0 = Hand (z. B. RightHand), Part1 = Requisite (bei einem Model alle
  Teile an ein Hauptteil schweißen), `CanCollide = false`, `Massless = true`. Die Regie macht
  angeschweißte Teile in der Figur beweglich, so gehen sie mit jeder Animation mit (liegt die
  Requisite woanders, z. B. in `Effekte`: selbst `Anchored = false` setzen). Wechsel Tisch ↔ Hand:
  zwei Kopien, beim Schnitt die eine `verstecke`, die andere `zeige`.
- **Telefonkabel, Seil:** `RopeConstraint` zwischen zwei Attachments (z. B. Hörer ↔ Telefon),
  `Visible = true`, `Thickness = 0.08`, `Length` etwas länger als der Abstand. Das Seil hält auch
  physikalisch: mit Kabel in der Hand nicht `gehe` „laufen“ (sonst `art = "gleiten"`).
- **Foto im Rahmen** (Gesicht einer Figur): SurfaceGui am Rahmen → `ViewportFrame` (Size 1, 1) mit
  einer Kopie der Figur ohne Skripte darin und einer eigenen `Camera` (Kind des ViewportFrame, als
  `CurrentCamera` eintragen, auf das Gesicht richten). Sieht das im Screenshot falsch aus: den Ersatz
  aus dem Plan nehmen.
- **Finger auf Knopf:** `IKControl` im Humanoid der Figur (Type Position, ChainRoot = RightUpperArm,
  EndEffector = RightHand, Target = Knopf-Teil, Weight = 0); im Drehbuch `tween` mit
  `objekt = "Figuren.DU.Humanoid.<Name>"`, `werte = { Weight = 1 }` und zurück auf 0. Wirkt das im
  Bild nicht (2.7): Animation „Knopf drücken“ (2.4.3).
- **Sanduhr/Ring schrumpft** (GUI-Größe): `tween` am Frame `werte = { Size = { 0.8, 0 } }`
  (UDim2-Anteile x, y), `stil = "Linear"`.
- **Pose halten:** `animation` mit `halten = true`. **Pulsieren:** `leuchten` mit `dichte`
  (Deckkraft der Füllung) und `puls` (Sekunden) – die Füllung schwankt zwischen `dichte` und fast
  durchsichtig. Farbiges Licht an einer Figur: `mitlicht` (sitzt im HumanoidRootPart bzw.
  PrimaryPart) oder eine eigene PointLight (`Enabled = false`, Range, Brightness wie im Plan) +
  `licht`.
- **Requisite springt oder fliegt zwischen Punkten:** `bewege` mit `punkt` setzt den Pivot der
  Requisite genau auf das P_-Teil (mit `W.punkt` 0,1 über dem Boden) – mit `versatz = { 0, h, 0 }`
  anheben. Sprung = `dauer = 0`; Sprung und Flug dürfen dasselbe `t` haben.
- **Figur erscheint erst später:** außerhalb des Bildes stehen lassen und beim Schnitt mit `setze`
  holen (sicherer als `verstecke`/`zeige` an Figuren, 2.7).
- **Zeichen wie 🔔, „–“ und „·“ in Chips:** gehen meist; im Screenshot prüfen, sonst ein Wort statt
  des Symbols.

### 1.6 Bildgestaltung in Zahlen

- Das Video ist **9:16**. Bei einem 16:9-Studiofenster ist nur der **mittlere Streifen** zu sehen
  (etwa ein Drittel der Breite). Alles Wichtige gehört in die Mitte.
- **Senkrecht** (Prozent der Bildhöhe von oben): 0–15 % in den ersten 3 s frei (Hook-Text);
  **Gesichter, Zahlen, Schilder, Chips zwischen 15 % und 65 %** (Pläne sagen meist 20–62 %);
  66–98 % frei von Wichtigem (Untertitel).
- Schrift mindestens 5 % der Bildhöhe, Zahlen mindestens 8 %.
- Sichtbarer Ausschnitt in Abstand d (Studs) bei senkrechtem Bildwinkel FOV:

| FOV | sichtbare Höhe | sichtbare Breite (9:16) | Beispiel bei d = 5 |
|---|---|---|---|
| 40 | 0,73 × d | 0,41 × d | 3,6 × 2,0 Studs |
| 45 | 0,83 × d | 0,47 × d | 4,1 × 2,3 Studs |
| 50 | 0,93 × d | 0,52 × d | 4,7 × 2,6 Studs |
| 55 | 1,04 × d | 0,59 × d | 5,2 × 2,9 Studs |
| 70 | 1,40 × d | 0,79 × d | 7,0 × 3,9 Studs |

- Eine R15-Figur ist etwa 5 Studs hoch (Kopfmitte ≈ 4,5 über dem Boden). Faustwerte bei FOV 50:
  Nah (Kopf + Schultern) 3–4 Studs, Halbnah (ab Hüfte) 4–5, ganze Figur 6–7, Totale 9–16.
- `W.kameraAuf` stellt den Zielpunkt (Kopfmitte bzw. Punkt + 3 Studs) auf `bildhoehe` (Standard
  0,4 = 40 % von oben) und mittig.

### 1.7 Beispiel: Szene 006, Ablauf-Zeilen 1–4

Aus `studio/szenen/006-lift-stecken.md` (gekürzt):

| # | Zeit (s) | Kamera | Was passiert (Auszug) | Text im Bild |
|---|---|---|---|---|
| 1 | 0.0–1.8 | K01 statisch; 0.4 Kamera-Ruck 0.3 s (±0.15 Stud) | DU vor der Tür, Anzeige „3“. 0.4: Ruck, Licht flackert, Anzeige rot blinkend „– –“ + „STÖRUNG“. Anim DU (1.6 s) | Anzeige |
| 2 | 1.8–4.4 | K02, Schnitt | 1.8 DU schaut hektisch umher; 2.7 Chip 1; 3.4 tiefer Atemzug, Licht wärmer | „1 · RUHIG BLEIBEN“ |
| 3 | 4.4–8.0 | K03 → ab 6.0 Schwenk zu K04 (1.2 s, Sine InOut) | Luftschwaden durch Gitter und Türspalt; DU nickt erleichtert | „FRISCHE LUFT“ |
| 4 | 8.0–12.5 | K05 → ab 9.8 Fahrt zu K06 (2.5 s) | Schacht: 8.3–9.3 Seile leuchten nacheinander; 10.0 Kabine sackt 0.2, Bremsen klappen an und leuchten grün | „SEILE“, „BREMSE“ |

So wird daraus Ort und Drehbuch:

- Zeile 1 → `kamera K01` bei 0; Ruck → `wackeln` (staerke 0.15, dauer 0.3); Flackern → `flackern` am
  Deckenlicht; Anzeige → `text` + `blinken` am TextLabel und `zeige` „STÖRUNG“; Anim → `animation`
  DU_Schreck mit `halten`; Notlicht → `licht` (helligkeit 0.8, farbe 200/220/255).
- Zeile 2 → `kamera K02` bei 1.8 (Schnitt); `pop` Chip1 bei 2.7; Atmen + `licht` wärmer bei 3.4.
- Zeile 3 → `kamera K03` bei 4.4 (Schnitt) und `kamera K04` bei 6.0 mit `dauer = 1.2` (Schwenk, kein
  neuer Schnitt); `partikel` an; Luft-Chip `pop`.
- Zeile 4 → `kamera K05` bei 8.0 (Schnitt in den Schacht), `kamera K06` bei 9.8 mit `dauer = 2.5`;
  vier `leuchten` im Abstand 0.25 s; `bewege` für Kabine und Bremsen; `leuchten` grün; Chips.

Punkte, Kameras und Chips (Snippet `kameras_006`, setzt das gebaute Set und die Figur DU voraus):

```lua
-- BEISPIEL Szene 006, Ablauf-Zeilen 1–4: Punkte, Kameras und Chips setzen (execute_luau, datamodel_type "Edit").
-- Setzt voraus: Set mit Kabine und Schacht gebaut, Figur DU eingesetzt. Werte aus „Kameras & Punkte“
-- im Plan; danach jede Kamera mit W.zeigeKamera + screen_capture prüfen und nachjustieren.
-- Werkzeug frisch laden: Kopien der Module (ohne Animationen) umgehen Studios Zwischenspeicher
local K = Instance.new("Folder")
for _, m in game:GetService("ReplicatedStorage"):WaitForChild("Baukasten"):GetChildren() do
	if m:IsA("ModuleScript") then m:Clone().Parent = K end
end
local W = require(K:WaitForChild("Werkzeug"))
local o = W.ursprung("006").Position -- (6000, 0, 0): Kabinenboden, Mitte. Tür = Norden = -Z

-- Punkte: Bodenstelle + Blickrichtung der Figur
W.punkt("006", "P_DU", o + Vector3.new(0, 0, 3), Vector3.new(0, 0, -1))
W.stelleAuf("006", "DU", "P_DU")

-- K01: 1.5 hinter DU, 0.8 rechts, Höhe 5.6, Blick auf die Tür knapp unter der Anzeige (Halbnah, FOV 55)
W.marker("006", "K01", CFrame.lookAt(o + Vector3.new(0.8, 5.6, 4.5), o + Vector3.new(0, 7.6, -5)), 55)
-- K02: 4 vor DU, Gesicht bei ~45 % der Bildhöhe (Nah, FOV 40)
W.kameraAuf("006", "K02", { ziel = "DU", abstand = 4, fov = 40, bildhoehe = 0.45 })
-- K03: 3 vor DU, Höhe 3.5, steil hoch zum Lüftungsgitter (Untersicht, FOV 50)
W.marker("006", "K03", CFrame.lookAt(o + Vector3.new(0, 3.5, 0), o + Vector3.new(0, 10.9, 3.5)), 50)
-- K04: wie K02, aber 5 Studs Abstand (Halbnah, FOV 45) – Ziel der Fahrt ab 6.0 s
W.kameraAuf("006", "K04", { ziel = "DU", abstand = 5, fov = 45, bildhoehe = 0.4 })
-- K05/K06: Schacht-Querschnitt (Ursprung 6080, 0, 0), Schnittfläche zeigt nach +Z
local schacht = o + Vector3.new(80, 0, 0)
W.marker("006", "K05", CFrame.lookAt(schacht + Vector3.new(0, 9, 45), schacht + Vector3.new(0, 9, 0)), 45)
W.marker("006", "K06", CFrame.lookAt(schacht + Vector3.new(6.5, 8.5, 4.5), schacht + Vector3.new(6.5, 7, 0.5)), 40)

-- Chips: über DUs Kopf und an unsichtbaren Ankern im Ordner Effekte
local gelb, hellblau, weiss = { 255, 212, 0 }, { 190, 230, 255 }, { 255, 255, 255 }
W.chip(W.figur("006", "DU"), "Chip1", "1 · RUHIG BLEIBEN", { farbe = gelb })
local effekte = W.objekt("006", "Effekte")
local function anker(name: string, pos: Vector3): Part
	local alt = effekte:FindFirstChild(name)
	local p: Part = if alt and alt:IsA("Part") then alt else Instance.new("Part")
	p.Name = name
	p.Anchored = true
	p.CanCollide = false
	p.CanQuery = false
	p.Transparency = 1
	p.Size = Vector3.new(0.5, 0.5, 0.5)
	p.Position = pos
	p.Parent = effekte
	return p
end
W.chip(anker("Luft", o + Vector3.new(0, 9.4, 3.5)), "Chip", "FRISCHE LUFT", { farbe = hellblau })
W.chip(anker("Seile", schacht + Vector3.new(-4, 13, 1)), "Chip", "SEILE", { farbe = weiss, breite = 3.5 })
W.chip(anker("Bremse", schacht + Vector3.new(4, 5.5, 1)), "Chip", "BREMSE", { farbe = { 46, 204, 113 }, breite = 3.5 })
return W.pruefe("006")
```

Drehbuch (Snippet `drehbuch_006`, Ablauf-Zeilen 1–4; die übrigen Zeilen nach demselben Muster):

```lua
-- ReplicatedStorage.Drehbuecher["006"] (ModuleScript) – BEISPIEL, gekürzt auf die Ablauf-Zeilen 1–4.
-- Plan: studio/szenen/006-lift-stecken.md (Spalten Zeit, Kamera, Was passiert, Text im Bild).
-- Zeiten = Sekunden nach der Startklappe. Animationen (DU_…) vorher mit generate_animation
-- erzeugen und in ReplicatedStorage.Baukasten.Animationen unter diesen Namen ablegen.
return {
	szene = "006",
	laenge = 38.7, -- „Länge ca. 38.7 s (nach der Klappe)“
	licht = "Neutral",
	lichtwerte = { ClockTime = 14, Brightness = 2, Ambient = Color3.fromRGB(110, 110, 110) },
	vorher = { -- Anfangszustand, bevor die Startklappe verschwindet
		{ was = "setze", figur = "DU", punkt = "P_DU" },
		{ was = "text", objekt = "Set.Kabine.Anzeige.Bild.Zahl", text = "3", farbe = { 255, 255, 255 } },
		{ was = "verstecke", objekt = "Set.Kabine.Anzeige.Bild.Stoerung" },
		{ was = "pop", objekt = "Figuren.DU.Head.Chip1", an = false },
		{ was = "pop", objekt = "Effekte.Luft.Chip", an = false },
		{ was = "pop", objekt = "Effekte.Seile.Chip", an = false },
		{ was = "pop", objekt = "Effekte.Bremse.Chip", an = false },
		{ was = "partikel", objekt = "Set.Kabine.Gitter", an = false },
		{ was = "partikel", objekt = "Set.Kabine.Tuerspalt", an = false },
	},
	schritte = {
		-- Zeile 1 · 0.0–1.8 · S01 „Du steckst im Aufzug fest.“ · K01 statisch, Hook-Bild sofort
		{ t = 0.0, was = "kamera", ziel = "K01" },
		{ t = 0.4, was = "wackeln", staerke = 0.15, dauer = 0.3, notiz = "Ruck" },
		{ t = 0.4, was = "flackern", objekt = "Set.Kabine.Deckenlicht", dauer = 0.5 },
		{ t = 0.4, was = "text", objekt = "Set.Kabine.Anzeige.Bild.Zahl", text = "– –", farbe = { 229, 57, 53 } },
		{ t = 0.4, was = "blinken", objekt = "Set.Kabine.Anzeige.Bild.Zahl", dauer = 35.7, takt = 0.8, notiz = "bis 36.1" },
		{ t = 0.4, was = "zeige", objekt = "Set.Kabine.Anzeige.Bild.Stoerung" },
		{ t = 0.4, was = "animation", figur = "DU", anim = "DU_Schreck", halten = true },
		{ t = 0.9, was = "licht", objekt = "Set.Kabine.Deckenlicht", helligkeit = 0.8, farbe = { 200, 220, 255 }, notiz = "Notlicht" },

		-- Zeile 2 · 1.8–4.4 · S02 „Was jetzt?“ S03 „Erstens:“ S04 „Ruhig bleiben.“ · K02 Nah, Schnitt
		{ t = 1.8, was = "kamera", ziel = "K02" },
		{ t = 1.8, was = "animation", figur = "DU", anim = "DU_Umschauen" },
		{ t = 2.7, was = "pop", objekt = "Figuren.DU.Head.Chip1" },
		{ t = 3.4, was = "animation", figur = "DU", anim = "DU_Atmen", halten = true },
		{ t = 3.4, was = "licht", objekt = "Set.Kabine.Deckenlicht", helligkeit = 1.1, farbe = { 255, 235, 210 }, dauer = 1.0 },

		-- Zeile 3 · 4.4–8.0 · S05 „… nicht luftdicht …“ · K03 Untersicht, ab 6.0 Schwenk zu K04
		{ t = 4.4, was = "kamera", ziel = "K03" },
		{ t = 4.4, was = "pop", objekt = "Figuren.DU.Head.Chip1", an = false, dauer = 0 },
		{ t = 4.4, was = "partikel", objekt = "Set.Kabine.Gitter", an = true },
		{ t = 4.4, was = "partikel", objekt = "Set.Kabine.Tuerspalt", an = true },
		{ t = 4.6, was = "pop", objekt = "Effekte.Luft.Chip" },
		{ t = 6.0, was = "kamera", ziel = "K04", dauer = 1.2, stil = "Sine", richtung = "InOut" },
		{ t = 6.0, was = "animation", figur = "DU", anim = "DU_Nicken" },

		-- Zeile 4 · 8.0–12.5 · S06 „… mehrere Sicherheitsbremsen.“ · K05 Totale, ab 9.8 Fahrt zu K06
		{ t = 8.0, was = "kamera", ziel = "K05" },
		{ t = 8.0, was = "partikel", objekt = "Set.Kabine.Gitter", an = false },
		{ t = 8.0, was = "partikel", objekt = "Set.Kabine.Tuerspalt", an = false },
		{ t = 8.0, was = "pop", objekt = "Effekte.Luft.Chip", an = false, dauer = 0 },
		{ t = 8.3, was = "pop", objekt = "Effekte.Seile.Chip" },
		{ t = 8.3, was = "leuchten", objekt = "Set.Schacht.Seil1", farbe = { 255, 255, 255 }, dauer = 0.2 },
		{ t = 8.55, was = "leuchten", objekt = "Set.Schacht.Seil2", farbe = { 255, 255, 255 }, dauer = 0.2 },
		{ t = 8.8, was = "leuchten", objekt = "Set.Schacht.Seil3", farbe = { 255, 255, 255 }, dauer = 0.2 },
		{ t = 9.05, was = "leuchten", objekt = "Set.Schacht.Seil4", farbe = { 255, 255, 255 }, dauer = 0.2 },
		{ t = 9.8, was = "kamera", ziel = "K06", dauer = 2.5 },
		{ t = 10.0, was = "bewege", objekt = "Set.Schacht.Kabine", versatz = { 0, -0.2, 0 }, dauer = 0.15, stil = "Quad", richtung = "Out" },
		{ t = 10.0, was = "bewege", objekt = "Set.Schacht.BremsenLinks", versatz = { -0.2, 0, 0 }, dauer = 0.15 },
		{ t = 10.0, was = "bewege", objekt = "Set.Schacht.BremsenRechts", versatz = { 0.2, 0, 0 }, dauer = 0.15 },
		{ t = 10.0, was = "leuchten", objekt = "Set.Schacht.BremsenLinks", farbe = { 46, 204, 113 }, dichte = 0.7 },
		{ t = 10.0, was = "leuchten", objekt = "Set.Schacht.BremsenRechts", farbe = { 46, 204, 113 }, dichte = 0.7 },
		{ t = 10.1, was = "pop", objekt = "Effekte.Bremse.Chip" },

		-- Zeile 5 · 12.5 · K07 … (Zeilen 5–15 nach demselben Muster aus der Ablauf-Tabelle)
	},
}
```

---

## 2. Arbeiten in Studio

### 2.1 MCP-Werkzeuge

Bei jedem Werkzeug die `studio_id` aus `list_roblox_studios` angeben (nach `open_place`/`close_place`
neu holen – sie kann sich ändern).

| Werkzeug | Wofür |
|---|---|
| `list_roblox_studios`, `get_studio_state` | Studio finden; Bearbeiten- oder Play-Modus? welcher Ort? |
| `open_place`, `save_place`, `close_place` | Ort öffnen (absoluter Pfad zur .rbxl), in die Datei speichern (mit Notiz; veröffentlicht nie) |
| `execute_luau` | Luau ausführen – `datamodel_type` "Edit" zum Bauen (alle Snippets), "Server"/"Client" nur während Play (Testhalt, Status) |
| `multi_edit`, `script_read`, `script_search`, `script_grep` | Skripte lesen/ändern (Alternative zum Snippet `quelltext`) |
| `search_game_tree`, `inspect_instance` | Objekte finden und ansehen |
| `generate_avatar` | Figur (R15, mit Kleidung) aus einem englischen Prompt |
| `generate_animation` | R15-Animation aus einem Prompt für ein Ziel-Rig, höchstens 10 s |
| `generate_procedural_model`, `generate_mesh`, `generate_material` | Möbel, Requisiten, Materialien |
| `wait_job_finished` | auf einen Generator-Auftrag warten (laut Roblox-Doku für `generate_procedural_model`; bei anderen Generatoren nur, wenn ihr Ergebnis eine Auftrags-/Job-ID nennt) |
| `search_asset`, `insert_asset` | Creator-Store-Assets – **nur kostenlose** |
| `upload_image`, `store_image` | eigene Bilder (keine fremden, keine Logos) |
| `start_stop_play` | Play starten und stoppen |
| `get_console_output` | Konsole lesen |
| `screen_capture` | Screenshot (Bearbeiten und Play); im Play auch kurzes Video |
| `submit_feedback` | Rückmeldung an Roblox – dem Nutzer jedes Mal sagen |

Nicht nötig: Spielfigur steuern (`character_navigation`, Tastatur/Maus), `http_get` (holt nur
Roblox-Doku; `installieren` lädt über `HttpService`), `subagent`.

### 2.2 Installation (einmal pro Ort)

Prüfen, ob schon installiert (execute_luau, Edit):

```lua
local b = game:GetService("ReplicatedStorage"):FindFirstChild("Baukasten")
return if b then "Baukasten " .. tostring(b:GetAttribute("Version")) else "kein Baukasten"
```

Fehlt er oder ist die Version älter als 1.0: installieren. Ein Update geht genauso (Schritte 2–3);
`Animationen`, `Drehbuecher` und die Szenen bleiben erhalten. Play muss gestoppt sein. Für die Wege A
und B brauchst du aus Teil 3 nur die Snippets (3.8) – die langen Quelltexte 3.1–3.7 nur für Weg C.

1. **Grundgerüst** – Snippet `grundgeruest` (3.8.1) mit execute_luau (Edit). Es legt Ordner und
   leere Skripte der richtigen Klasse an, schaltet `CharacterAutoLoads` und `StreamingEnabled` aus
   und räumt Baseplate/SpawnLocation nach `ServerStorage.Vorlage`.
2. **Quelltexte** – die sieben Skripte. Drei Wege, **in dieser Reihenfolge**; der erste, der klappt,
   reicht. Alle schreiben dieselben Skripte:

   | Quelltext | Datei in `luau/` | KLASSE | ELTERN | NAME |
   |---|---|---|---|---|
   | 3.1 Hilfen | `Hilfen.luau` | `"ModuleScript"` | `game:GetService("ReplicatedStorage"):WaitForChild("Baukasten")` | `"Hilfen"` |
   | 3.2 Licht | `Licht.luau` | `"ModuleScript"` | wie oben | `"Licht"` |
   | 3.3 Drehbuch | `Drehbuch.luau` | `"ModuleScript"` | wie oben | `"Drehbuch"` |
   | 3.4 Effekte | `Effekte.luau` | `"ModuleScript"` | wie oben | `"Effekte"` |
   | 3.5 Werkzeug | `Werkzeug.luau` | `"ModuleScript"` | wie oben | `"Werkzeug"` |
   | 3.6 Regie | `Regie.server.luau` | `"Script"` | `game:GetService("ServerScriptService")` | `"Regie"` |
   | 3.7 Kamera | `Kamera.client.luau` | `"LocalScript"` | `game:GetService("StarterPlayer"):WaitForChild("StarterPlayerScripts")` | `"Kamera"` |

   Die Dateien in `luau/` und die Modell-Datei `Baukasten.rbxmx` (im Skill-Ordner und im öffentlichen
   Repository unter `skills/roblox-szenen/`) sind byte-gleich mit Teil 3 – aus derselben Quelle erzeugt.

   **Weg A „Laden“** (der Nutzer muss nichts tun): Snippet `installieren` (3.8.2) **unverändert** mit
   execute_luau (Edit). Es lädt die sieben Dateien mit `HttpService:GetAsync` von
   `https://raw.githubusercontent.com/aloliolilil3-svg/youtube-agent-skill/main/skills/roblox-szenen/luau/`,
   prüft bei jeder die Kopfzeile und schreibt erst dann alle (fehlende Skripte legt es an, falsche
   Klassen und doppelte ersetzt es; danach gegengelesen). Ist HTTP im Ort aus (`HttpEnabled`), schaltet
   es HTTP nur für das Laden ein und gleich danach wieder aus. Dem Nutzer vorher sagen: „Falls Studio
   gleich fragt, ob es etwas von raw.githubusercontent.com laden darf: bitte auf **Allow** klicken (auf
   Deutsch vielleicht „Zulassen“).“ Ergebnis:
   - „Installiert (Weg A): 7 von 7 …“ → Schritt 3.
   - „NICHTS GEÄNDERT …“: Es wurde nichts verändert; die Zeilen darunter nennen den Grund.
     Ist von einer Erlaubnis die Rede („permission“, „denied“, „not allowed“) oder kommt execute_luau
     nicht zurück: den Nutzer fragen, ob in Studio ein Fenster offen ist oder er „Deny“ geklickt hat,
     **Allow** klicken lassen und `installieren` **ein** Mal wiederholen. Sonst („HTTP ist aus und lässt
     sich hier nicht einschalten“, „Http requests are not enabled“, kein Internet, „HTTP 404“,
     „FALSCHER INHALT“) → Weg B.
   - „FEHLER: nur n von 7 Skripten geschrieben“ (Source nicht setzbar) → Weg B, der braucht das nicht.
   - „ACHTUNG: HTTP ließ sich nicht wieder ausschalten“ → mit execute_luau (Edit)
     `game:GetService("HttpService").HttpEnabled = false` versuchen. Den Nutzer damit nicht belasten.

   **Weg B „Datei“** (der Nutzer fügt eine Datei ein, etwa eine Minute): Play gestoppt? Dann dem Nutzer
   die vier Schritte aus SKILL.md (Schritt 3, Weg B) geben: die Datei
   https://github.com/aloliolilil3-svg/youtube-agent-skill/blob/main/skills/roblox-szenen/Baukasten.rbxmx
   mit dem Download-Knopf („Download raw file“, Pfeil nach unten) herunterladen, in Studio im Explorer
   Rechtsklick auf **Workspace** → **Insert from File…** (je nach Studio-Version und Sprache etwas anders
   beschriftet, z. B. „Aus Datei einfügen…“), die Datei wählen, „fertig“ schreiben. Findet er den
   Download-Knopf nicht: https://github.com/aloliolilil3-svg/youtube-agent-skill/raw/main/skills/roblox-szenen/Baukasten.rbxmx
   öffnen; zeigt der Browser nur Text, mit Strg + S (Mac: Cmd + S) als `Baukasten.rbxmx` speichern (nicht
   als `.txt`). Die Datei enthält den Ordner `Baukasten-Paket` mit dem Ordner `Baukasten` (die fünf
   ModuleScripts), dem Script `Regie` und dem LocalScript `Kamera`. Danach Snippet `einsortieren`
   (3.8.3) **unverändert** (Edit): Es sucht das Paket (auch doppelt eingefügte, in allen üblichen
   Diensten), ersetzt nur die gleichnamigen alten Skripte, setzt `Version` = "1.0" und löscht das Paket.
   Ergebnis:
   - „Eingesetzt (Weg B): 7 von 7 …“ → Schritt 3.
   - „KEIN PAKET“ → Nutzer fragen, ob das Einfügen geklappt hat (im Explorer steht dann unter Workspace
     `Baukasten-Paket`); einmal wiederholen, sonst Weg C.
   - „PAKET UNVOLLSTÄNDIG“ (Datei beschädigt) → einmal neu herunterladen und einfügen lassen, sonst Weg C.

   **Weg C „Abtippen“** (teuer: rund 2 900 Zeilen, etwa 100 000 Token – nur wenn A und B nicht gehen
   oder für einzelne Skripte nach Schritt 3): für jedes Skript einmal das Snippet `quelltext` (3.8.4):
   oben KLASSE, ELTERN und NAME aus der Tabelle setzen, zwischen `[===[` und `]===]` den **kompletten,
   unveränderten** Quelltext aus Teil 3 einfügen (nichts kürzen, kein „…“). Darf execute_luau die
   Source nicht setzen (Fehlermeldung), stattdessen `multi_edit` benutzen (gleiche Pfade und Klassen).
3. **Kontrolle** – Snippet `kontrolle` (3.8.5). Ergebnis muss „Baukasten vollständig.“ sein. Sonst für
   jedes genannte Skript:
   - **Nach Weg A oder B, PRÜFSUMME FALSCH:** Auf GitHub liegt ein anderer Stand als in diesem Skill
     (meist ist der Skill älter; kurz nach einer Änderung auf GitHub liefert raw.githubusercontent.com
     bis zu 5 Minuten lang noch die alte Datei). Weg B hilft dann nicht – er bringt dieselben Dateien.
     Nur die genannten Skripte mit Weg C neu schreiben, dann wieder `kontrolle`. Am Ende dem Nutzer in
     einem Satz sagen, dass er den Skill bei Gelegenheit neu herunterladen und hochladen kann
     (ANLEITUNG Teil 2, Punkte 1–3). Andere Meldungen nach Weg A oder B (FEHLT, FALSCHE KLASSE): den Weg
     einmal wiederholen, sonst Weg C für dieses Skript.
   - **Nach Weg C:** SYNTAXFEHLER = beim Einfügen etwas verloren; PRÜFSUMME FALSCH = beim Einfügen
     etwas verändert, auch wenn es sich übersetzen lässt (Leerzeichen, Tabs und Zeilenumbrüche zählen
     nicht mit); FEHLT oder FALSCHE KLASSE: Das Skript neu schreiben.
   - „Übersetzungsprobe nicht möglich (Source nicht setzbar)“ in einer ok-Zeile ist in Ordnung: Die
     Prüfsumme stimmt, der Quelltext ist unverändert.
4. **Selbsttest** – Snippet `selbsttest_bauen` (3.8.6): baut die Testszene 000 bei X = 0 und gibt
   `W.pruefe("000")` zurück – erwartet **0 Fehler** (Hinweise zu Gehen/Stehen und „1 Einstellungen“
   sind normal). Dann das Drehbuch 000 (3.8.7) mit `quelltext` schreiben (ELTERN
   `game:GetService("ReplicatedStorage"):WaitForChild("Drehbuecher")`, NAME `"000"`). Dann:
   `start_stop_play` (Start) → etwa 12 s warten → `get_console_output`: die Zeilen aus 1.2 (mit
   „Szene 000“, „Endklappe bei t = 7.00 s“), keine Fehler → `screen_capture`: „FERTIG – Aufnahme
   stoppen“ → `start_stop_play` (Stopp). Für einen Blick mitten in die Szene vorher `W.halt(2)`
   (2.5). Danach `W.aufraeumen()`.
5. **Standard-Animationen** eintragen (2.3).
6. `save_place` mit Notiz „Baukasten 1.0 installiert“.

Die Testszene 000 darf im Ort bleiben (sie stört nicht: beim Play wird nur `AktiveSzene` gezeigt).

### 2.3 Standard-Animationen

Figuren brauchen „Stehen“ (Ruhe-Animation – sonst stehen sie steif in der Grundpose) und „Gehen“
(für `gehe`). **Nie Asset-IDs raten oder aus dem Gedächtnis eintragen.**

- **Weg A (empfohlen):** Play starten (irgendeine Szene, z. B. 000), dann execute_luau **Server** mit
  Snippet `animationen_lesen` (3.8.8). Es lädt kurz eine Spielfigur und gibt die IDs ihres
  Animate-Skripts als fertige Zeilen `local ids = { Stehen = "rbxassetid://…", … }` aus. Play
  stoppen. Dann Snippet `animationen_eintragen` (3.8.9, Edit) mit genau diesen Zeilen ausführen.
  Dabei kommen auch Laufen, Springen, Sitzen, Winken, Zeigen, Jubeln, Lachen, Tanzen, Klettern mit
  (sofern vorhanden) – im Drehbuch direkt nutzbar.
- **Weg B:** `generate_animation` für das R15-Rig einer Figur, z. B. „relaxed standing idle, calm
  breathing, subtle weight shift“ (4 s, Schleife) als „Stehen“ und „walking forward at a normal
  pace, natural arm swing“ als „Gehen“, dann Snippet `animation_uebernehmen` (3.8.10).
- Prüfen: `W.pruefe(NNN)` meldet die Hinweise zu Gehen/Stehen danach nicht mehr.

### 2.4 Szene bauen

Alle Bau-Snippets beginnen so (frische Kopien der Module, damit immer der aktuelle Baukasten geladen
wird – ohne den Ordner Animationen, der sonst bei jedem Aufruf mitkopiert und im Speicher bliebe):

```lua
local K = Instance.new("Folder")
for _, m in game:GetService("ReplicatedStorage"):WaitForChild("Baukasten"):GetChildren() do
	if m:IsA("ModuleScript") then m:Clone().Parent = K end
end
local W = require(K:WaitForChild("Werkzeug"))
```

**Werkzeug-Funktionen** (`nr` = "006" oder 6):

| Funktion | Wirkung |
|---|---|
| `W.neueSzene(nr)` | Ordner `Workspace.Szenen.NNN` mit Set, Figuren, Kameras, Punkte, Effekte (legt Fehlendes an) |
| `W.ursprung(nr)` | CFrame des Ursprungs (NNN × 1000, 0, 0) |
| `W.objekt(nr, "Set.Kabine")` / `W.figur(nr, "DU")` | Objekt bzw. Figur holen (Fehler, wenn es fehlt) |
| `W.punkt(nr, "P_DU", bodenVector3, blickVector3?)` | Punkt auf den Boden legen, Blickrichtung einer Figur dort |
| `W.marker(nr, "K01", cframe, fov?)` | Kamera-Marker frei setzen (`CFrame.lookAt(position, ziel)`), Attribut FOV |
| `W.kameraAuf(nr, "K02", { ziel = "DU", abstand = 4, fov = 40, bildhoehe = 0.45 })` | Kamera auf Figur/Punkt/Vector3 ausrichten; weitere Felder: `winkel` (0 vorne, 90 links, −90 rechts, 180 hinten – aus Sicht des Ziels), `hoehe`, `zielhoehe`, `seitlich`, `vorne` (Blickrichtung, wenn `ziel` ein Vector3 ist) |
| `W.besetze(nr, model, "DU", "P_DU"?)` | neues Modell als Figur übernehmen (Name, Ordner, auf Punkt) |
| `W.stelleAuf(nr, "DU", "P_DU")` | Figur auf Punkt stellen (Füße auf den Boden, Wurzel verankert, Namensschild aus, Animator) |
| `W.klone(nr, "DU", "GEIST1", "P_GEIST1"?)` | Figur kopieren (Chips/Highlights werden mitkopiert – vorher klonen oder danach löschen) |
| `W.eigenerAvatar(nr, userId, "ICH", punkt?)` | Roblox-Avatar des Nutzers als Figur (nur auf ausdrücklichen Wunsch, 2.4.2) |
| `W.chip(anker, "Chip1", "TEXT", { farbe, textfarbe, breite, hoehe, ueber, vorne })` | Text-Chip (BillboardGui) über einem Kopf (Standard 3,2 Studs darüber) oder an einem Teil |
| `W.schild(teil, "Schild", "TEXT", { seite, farbe, hintergrund, schrift, licht })` | Text auf einer Fläche (SurfaceGui, Seite Standard „Front“ = Blickrichtung des Teils) |
| `W.zeigeKamera(nr, "K01")` | Bearbeiten-Ansicht = dieser Marker (dann `screen_capture`) |
| `W.vorschau(true/false)` | 9:16-Rahmen mit Hook- und Untertitel-Zone in der Bearbeiten-Ansicht (vor Play ausschalten!) |
| `W.halt(t)`, `W.linien(true)` | Testmodus: Szene hält bei t an; Hilfslinien im Play-Bild |
| `W.aufraeumen()` | Testmodus, Vorschau und Laufzeit-Reste entfernen |
| `W.pruefe(nr)` | Bericht über Ort, Baukasten, Szene und Drehbuch („n Fehler, m Hinweise“) |

#### 2.4.1 Sets

- In der Reihenfolge der Bau-Hinweise des Plans bauen; jedes Set in einem eigenen Unterordner
  (`Set.Kabine`, `Set.Schacht` …), Positionen relativ zu `W.ursprung(nr)`.
- Bau-Snippets so schreiben, dass sie mehrfach laufen können: zuerst den alten Unterordner löschen,
  dann neu bauen. Große Sets auf mehrere Aufrufe verteilen und zwischendurch speichern.
- Alles verankert (`Anchored = true`). Böden, auf denen Figuren mit `gehe` (art "laufen") gehen,
  brauchen `CanCollide = true`. Wände direkt hinter einer Kamera dürfen fehlen.
- Möbel/Requisiten: `generate_procedural_model` oder `generate_mesh`, sonst `search_asset` +
  `insert_asset` (nur kostenlos). Danach Skripte, Sounds, Logos und Markennamen entfernen, ins Set
  verschieben, verankern, `W.pruefe` laufen lassen.
- Text in der Welt: `W.schild` (SurfaceGui; das Teil so drehen, dass seine Vorderseite zur Kamera
  zeigt, oder `seite = "Back"`) und `W.chip` (BillboardGui). Schrift FredokaOne, LightInfluence 0.
- Leuchten/Lampen: PointLight/SpotLight/SurfaceLight und Neon-Teile (für `licht`/`flackern`).
  Partikel: ParticleEmitter mit `Enabled = false`, im Drehbuch mit `partikel` einschalten.
- Drehen um eine Kante (Tür, Luke): Model mit einem unsichtbaren PrimaryPart an der Angel – `bewege`
  mit `drehung` dreht um diesen Pivot.

#### 2.4.2 Figuren

1. `generate_avatar` mit dem englischen Prompt aus der Besetzung (nennt das Ergebnis eine Job-ID:
   `wait_job_finished`).
2. Snippet `figur_einsetzen` (3.8.11) mit NR, ID (z. B. "DU") und – wenn der Punkt schon existiert –
   PUNKT. Es nimmt das einzige Humanoid-Modell direkt im Workspace (sonst PFAD setzen), entfernt
   Skripte darin und meldet das Rig (muss R15 sein).
3. Klappt `generate_avatar` nicht: kostenloser R15-NPC per `search_asset` in ähnlichen Farben.
4. Klone (z. B. Geister): `W.klone`. Durchsichtig: `tween` mit `alle = true` und `Transparency`.
5. **Eigener Avatar des Nutzers** nur, wenn er ausdrücklich darum bittet: Er ist dann im öffentlichen
   Video zu sehen – das vorher sagen. Nötig ist nur seine Roblox-Nutzer-ID (die Zahl im Profil-Link
   `roblox.com/users/<Zahl>/profile`), **nie ein Passwort**. Dann `W.eigenerAvatar(nr, userId, "ICH", "P_ICH")`.
   Klappt das im Bearbeiten-Modus nicht, `generate_avatar` mit einer Beschreibung seines Avatars.
6. Figuren außerhalb ihrer Einstellungen: außerhalb des Bildes stehen lassen und beim Schnitt mit
   `setze` holen (die Kamera setzt sie im selben Bild um) – oder `verstecke` in `vorher`, `zeige` zur
   richtigen Zeit (ob Animationen danach weiterlaufen: 2.7).

#### 2.4.3 Animationen

1. `generate_animation` mit dem Prompt aus dem Plan, Ziel-Rig = die Figur (z. B.
   `Workspace.Szenen.006.Figuren.DU`), Dauer wie im Plan (höchstens 10 s); nennt das Ergebnis eine
   Job-ID: `wait_job_finished`.
2. Snippet `animation_uebernehmen` (3.8.10): ohne QUELLE listet es neue Animationen im Ort; mit
   QUELLE und NAME (`FIGUR_Was`, z. B. "DU_Schreck") verschiebt es sie nach `Baukasten.Animationen`
   und prüft, dass sie ladbar ist.
3. Im Drehbuch: `{ t = 0.4, was = "animation", figur = "DU", anim = "DU_Schreck", halten = true }`.
4. Scheitert die Generierung: kürzerer Prompt mit nur einer Bewegung; sonst eine Standard-Animation
   (Winken, Zeigen, Jubeln …) oder eine gehaltene Pose. Fremde Animationen aus dem Creator Store
   laden meist nicht (keine Rechte; Konsole: „Länge 0“).

#### 2.4.4 Punkte und Kameras

- Punkte: `W.punkt(nr, "P_DU", o + Vector3.new(0, 0, 3), Vector3.new(0, 0, -1))` (Bodenstelle,
  Blickrichtung). Figuren mit `W.stelleAuf` hinstellen, bevor Kameras auf sie zielen.
- Kameras: `W.kameraAuf` für Einstellungen auf eine Figur/einen Punkt, sonst `W.marker` mit
  `CFrame.lookAt(kameraPosition, zielPunkt)` und FOV aus dem Plan.
- **Jede Kamera prüfen:** `W.vorschau(true)`, dann je Marker `W.zeigeKamera(nr, "K01")` +
  `screen_capture`. Zielwerte aus 1.6 und der Spalte „Position/Blick“; nachjustieren, bis es stimmt.
  Danach `W.vorschau(false)`.

#### 2.4.5 Drehbuch und Abschluss

1. Drehbuch nach 1.3–1.5 schreiben: Snippet `quelltext`, ELTERN
   `game:GetService("ReplicatedStorage"):WaitForChild("Drehbuecher")`, NAME `"NNN"`, KLASSE
   `"ModuleScript"`.
2. `workspace:SetAttribute("AktiveSzene", "NNN")` (execute_luau, Edit).
3. `W.pruefe(nr)` – so lange korrigieren, bis **0 Fehler**; Hinweise lesen und bewusst entscheiden.
4. `save_place` mit Notiz, z. B. „Szene 006: Set, Figuren, Kameras, Drehbuch“.

### 2.5 Testen

**Vor jedem Play:** `W.vorschau(false)`. **Nach jedem Play:** Play stoppen, bevor wieder gebaut wird –
Änderungen im Play-Modus gehen verloren.

Standbilder zu bestimmten Zeiten (Testmodus):

1. Edit: `W.halt(1.0)` und `W.linien(true)` (zeigt Hook- und Untertitel-Zone im Bild).
2. `start_stop_play` (Start). Mit Snippet `status` (execute_luau Server) warten, bis
   `RegieStatus=Testhalt`. Dann sofort `screen_capture`.
3. Nächste Zeit: execute_luau **Server** `workspace:SetAttribute("TestHalt", 4.5); return "ok"` (nur
   größere Werte) → wieder auf `Testhalt` warten → `screen_capture`. So jede Einstellung einmal,
   möglichst kurz nach ihrem Schnitt und bei wichtigen Momenten (Chips, Zahlen, Schilder).
4. `TestHalt` auf `nil` setzen lässt die Szene zu Ende laufen (im Testmodus ohne Endklappe:
   „TESTMODUS beendet“). `start_stop_play` (Stopp). Danach Edit: `W.aufraeumen()`.

Bei jedem Bild prüfen: Wichtiges zwischen 15 % und 65 % der Höhe und mittig im 9:16-Streifen;
untere ~34 % ohne Gesicht/Zahl/Schild; obere 15 % in 0–3 s frei; Schrift lesbar; nichts Magenta,
Pink oder Lila; nicht zu dunkel; keine Figur steckt in Wänden; das Hook-Motiv ist nach spätestens
1 s groß zu sehen. Dazu die Prüfliste des Plans.

**Konsole:** Jede Zeile mit „FEHLER“, „[Effekte] … ging schief“, „Objekt nicht gefunden“, „lädt nicht“
oder „[Regie] Hinweis“ klären.

**Sauberer Durchlauf** (wie bei der Aufnahme): `W.aufraeumen()`, `W.pruefe(nr)` = 0 Fehler, dann Play.
Mit Snippet `status_client` (execute_luau Client) den `KameraStatus` verfolgen: bei „start“ ein
`screen_capture` (ganzes Bild Magenta, kein Text), während „szene“ eines, bei „fertig“ eines
(„FERTIG – Aufnahme stoppen“). In der Konsole: „Endklappe an“ und „FERTIG“, `Endklappe bei t = …`
innerhalb `laenge` ± 1 s, die `[Kamera] … K..`-Zeilen zu den Zeiten der Ablauf-Tabelle (± 0,2 s).
Ein kurzes Video (`screen_capture` im Play) nur bei Bewegungsproblemen (Ruckeln, zu schnelle Fahrt).
Danach Play stoppen.

Ruckelt es: weniger Partikel und Lichter mit Schatten, kleinere Sets; zur Not
`Lighting.Technology` von Future auf ShadowMap.

### 2.6 Fehlerbilder

| Was man sieht | Ursache | Lösung |
|---|---|---|
| Dunkelrotes Bild „FEHLER – nicht aufnehmen“ | Drehbuch- oder Szenenfehler | Text lesen (auch `RegieFehler`), beheben, `W.pruefe` |
| Startklappe bleibt stehen | Regie startet nicht: fehlt, deaktiviert, Fehler, falsche `AktiveSzene` | Konsole, Snippet `status`, Snippet `kontrolle` |
| Keine Klappe, normale Kamera | Kamera-LocalScript fehlt/falsche Klasse/deaktiviert; mit „Run“ gestartet | `kontrolle`; immer Play |
| Figur in T-Pose | „Stehen“ fehlt oder lädt nicht | 2.3; Konsole „Länge 0“ |
| Figur kippt, fällt, versinkt | Wurzel nicht verankert; kein Boden bei `gehe` „laufen“ | `W.stelleAuf`; Boden mit CanCollide oder `art = "gleiten"` |
| Effekt passiert nicht | Pfad falsch, Name doppelt oder mit Punkt | Konsole „[Effekte] Objekt nicht gefunden“; Pfad ab Szenen-Ordner |
| Chip fehlt | nicht eingeschaltet, falscher Pfad, verdeckt | `pop` aufs BillboardGui; `vorne = true` bei `W.chip` |
| Text zu klein | Chip/Schild zu klein, Kamera zu weit | größer bauen oder näher ran (1.6) |
| Szene zu kurz/zu lang | `laenge` oder späte Schritte | Konsole „Endklappe bei“; 1.3 Ende |
| Bild zu dunkel | Licht | `licht`/`lichtwerte` heller, lokale Lampen |

Rückmeldungen aus dem Tageslauf (die Pipeline schneidet die Aufnahme):

- „Startklappe nicht gefunden“ / „Studio-Bild nicht erkannt“: Aufnahme zu spät gestartet, Studio-Fenster
  verdeckt oder zu klein, Magenta im Bild der Szene → neu aufnehmen (Aufnahme vor Play starten).
- „Szene passt nicht zur Stimme“: Länge oder Schnittzeiten weichen vom Plan ab → `laenge` und Zeiten
  an die Ablauf-Tabelle angleichen, neu aufnehmen.

### 2.7 In Studio prüfen

Diese Punkte ließen sich außerhalb von Studio nicht prüfen. Beim ersten Einsatz beobachten; geht
etwas nicht, den beschriebenen Ersatz nehmen und dem Nutzer nichts davon aufbürden.

- `execute_luau`: Darf es `Source` setzen bzw. `ScriptEditorService:UpdateSourceAsync` nutzen?
  `installieren` versucht beides und liest gegen („Quelltext ließ sich nicht setzen“ → Weg B, der nur
  Objekte verschiebt; `quelltext` → sonst `multi_edit`). `kontrolle` meldet dann „Übersetzungsprobe
  nicht möglich“ und verlässt sich auf die Prüfsumme. Lädt `require` auf eine Kopie (`:Clone()`) ein
  Modul frisch?
- **HTTP im Bearbeiten-Modus (Weg A):** Darf execute_luau (Edit) `HttpService:GetAsync` benutzen? Gilt
  dafür `HttpEnabled` (wie in der Befehlsleiste) oder fragt Studio je Domain um Erlaubnis (wie bei
  Plugins)? Wie heißen dieses Fenster und sein Knopf (vermutet: „Allow“), und wartet execute_luau, bis
  der Nutzer klickt? Lässt sich `HttpEnabled` per Skript ein- und wieder ausschalten (`installieren`
  versucht es und meldet jeden Schritt)? Was meldet `GetAsync` nach „Deny“?
- **Insert from File (Weg B):** genaue Beschriftung im Rechtsklick-Menü des Explorers („Insert from
  File…“, deutsch vielleicht „Aus Datei einfügen…“) und ob der Inhalt in das angeklickte Objekt kommt
  (`einsortieren` sucht in allen üblichen Diensten); ob Studio beim Einfügen einer Datei mit Skripten
  nachfragt; ob Ziehen der Datei ins Studio-Fenster auch geht (wäre eine einfachere Alternative). Auf
  GitHub: Name des Download-Knopfs auf der Dateiseite (vermutet: „Download raw file“).
- `multi_edit`: welche Klasse ein neu angelegtes Skript bekommt (danach `kontrolle` – falsche Klasse
  ersetzt `grundgeruest`/`quelltext`).
- Wo `generate_avatar` und `generate_animation` ihr Ergebnis ablegen und in welcher Form
  (Animation, KeyframeSequence, CurveAnimation); ob `KeyframeSequenceProvider:RegisterKeyframeSequence`
  auch CurveAnimations annimmt (sonst die Animation mit dem Animation Editor exportieren).
- Ob `screen_capture` GUI-Ebenen zeigt (Klappen, Balken, Vorschau, Hilfslinien). Wenn nicht: Der
  9:16-Ausschnitt ist der mittlere Streifen (Breite = Höhe × 9/16).
- Ob `CreateHumanoidModelFromDescriptionAsync` im Bearbeiten-Modus geht (`W.eigenerAvatar`).
- `StarterGui:SetCore("TopbarEnabled", false)` mit der aktuellen Roblox-Oberfläche; ob noch Knöpfe
  ins Bild ragen.
- `Lighting.Technology` per Skript setzbar (`grundgeruest` meldet es nur).
- Unterbrechen `zeige`/`verstecke` laufende Animationen einer Figur; `ParticleEmitter:Emit` beim
  Spieler; IKControl-Gewicht per `tween` beim Spieler.
- **Generierte Animationen im Bild:** Die Regie (Server) spielt KeyframeSequences mit einer
  temporären ID (`RegisterKeyframeSequence`). Sieht der Spieler – also die Aufnahme – die richtige
  Bewegung? Prüfen: Testlauf mit zwei verschiedenen generierten Animationen, `screen_capture` im Play.
  Steht die Figur still oder macht die falsche Bewegung: das dem Nutzer melden und für diese Szene
  Standard-Animationen mit fester ID oder gehaltene Posen nehmen; eine Animation unter seinem Konto
  hochladen nur nach seiner ausdrücklichen Zustimmung.
- Ob `generate_avatar` und `generate_animation` eine Job-ID liefern (dann `wait_job_finished`) oder
  fertig sind, wenn sie antworten.
- Setze-Spiegel: Springt eine Figur nach einem Schnitt mit `setze` noch einmal (Server-Stand weicht
  ab)? Dann `setze` 0,1 s vor den Schnitt legen, wenn sie im alten Bild nicht zu sehen ist.
- Namen der Einträge im Animate-Skript (`idle/Animation1`, `walk/WalkAnim` …).
- `Humanoid:MoveTo` mit generierten Avataren (sonst `art = "gleiten"`).
- Gleichlauf von `GetServerTimeNow` zwischen Server und Spieler (Abweichung zeigt sich als
  verschobene Figuren-Aktionen).

---

## 3. Quelltexte

Unverändert übernehmen. Jeder Quelltext enthält in der ersten Zeile „Baukasten 1.0“; `kontrolle` prüft
das, übersetzt ihn probeweise und vergleicht seine Prüfsumme mit dem Original hier. Dieselben sieben
Quelltexte liegen byte-gleich als Dateien in `luau/` (Weg A) und in `Baukasten.rbxmx` (Weg B, 2.2).

### 3.1 ReplicatedStorage.Baukasten.Hilfen (ModuleScript, 239 Zeilen)

```lua
-- ReplicatedStorage.Baukasten.Hilfen (ModuleScript) – Baukasten 1.0
-- Gemeinsame Helfer für Regie (Server), Kamera (Client) und Werkzeug (Bearbeiten-Modus).
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local KeyframeSequenceProvider = game:GetService("KeyframeSequenceProvider")

local Hilfen = {}

Hilfen.VERSION = "1.0"
-- Klappen-Farbe: exakt RGB(255, 0, 255). Nie ändern – die Schnitt-Pipeline sucht genau diese Farbe.
Hilfen.MAGENTA = Color3.fromRGB(255, 0, 255)

-- 6, "6", "006" -> "006"; nil, wenn es keine ganze Zahl von 0 bis 999 ist
function Hilfen.nummer(wert: any): string?
	local n = tonumber(wert)
	if n == nil or n < 0 or n > 999 or n % 1 ~= 0 then
		return nil
	end
	return string.format("%03d", n)
end

-- Ursprung einer Szene: X = Nummer × 1000, Y = 0, Z = 0 (001 -> X = 1000, 006 -> X = 6000)
function Hilfen.ursprung(nr: any): CFrame
	return CFrame.new((tonumber(nr) or 0) * 1000, 0, 0)
end

-- Pfad wie "Figuren.MAX.Head" relativ zu wurzel auflösen. Namen dürfen keine Punkte enthalten.
function Hilfen.finde(wurzel: Instance?, pfad: string): Instance?
	local obj = wurzel
	for teil in string.gmatch(pfad, "[^%.]+") do
		if obj == nil then
			return nil
		end
		obj = obj:FindFirstChild(teil)
	end
	return obj
end

-- Marker finden: Namen mit "P_" liegen in Punkte, alle anderen (K01 …) in Kameras
function Hilfen.marker(szene: Instance?, name: any): BasePart?
	if szene == nil or type(name) ~= "string" then
		return nil
	end
	local ordner = szene:FindFirstChild(if string.sub(name, 1, 2) == "P_" then "Punkte" else "Kameras")
	local teil = ordner and ordner:FindFirstChild(name)
	if teil and teil:IsA("BasePart") then
		return teil
	end
	return nil
end

-- Figur (Model) aus dem Ordner Figuren der Szene
function Hilfen.figur(szene: Instance?, name: any): Model?
	if szene == nil or type(name) ~= "string" then
		return nil
	end
	local ordner = szene:FindFirstChild("Figuren")
	local m = ordner and ordner:FindFirstChild(name)
	if m and m:IsA("Model") then
		return m
	end
	return nil
end

-- Wurzelteil einer Figur
function Hilfen.wurzel(m: Model): BasePart?
	local w = m:FindFirstChild("HumanoidRootPart") or m.PrimaryPart
	if w and w:IsA("BasePart") then
		return w
	end
	return nil
end

-- Farbe aus {r, g, b} (0–255) oder Color3; sonst standard
function Hilfen.farbe(wert: any, standard: Color3?): Color3?
	if typeof(wert) == "Color3" then
		return wert
	end
	if type(wert) == "table" and type(wert[1]) == "number" and type(wert[2]) == "number" and type(wert[3]) == "number" then
		return Color3.fromRGB(wert[1], wert[2], wert[3])
	end
	return standard
end

-- "klappe": so magenta, dass die Pipeline es für eine Klappe halten kann (R > 180, G < 90, B > 180)
-- "aehnlich": pink-lila – als große Fläche vermeiden; nil: unbedenklich
function Hilfen.magenta(c: Color3): string?
	if c.R > 180 / 255 and c.G < 90 / 255 and c.B > 180 / 255 then
		return "klappe"
	end
	local h, s, v = c:ToHSV()
	if s > 0.45 and v > 0.4 and h > 0.75 and h < 0.95 then
		return "aehnlich"
	end
	return nil
end

-- Easing aus Text ("Sine", "Quad", "Linear" … / "InOut", "In", "Out"); Standard Sine + InOut
function Hilfen.easing(stil: any, richtung: any): (Enum.EasingStyle, Enum.EasingDirection)
	local s, r = Enum.EasingStyle.Sine, Enum.EasingDirection.InOut
	if type(stil) == "string" then
		local ok, wert = pcall(function()
			return (Enum.EasingStyle :: any)[stil]
		end)
		if ok and wert then
			s = wert
		end
	end
	if type(richtung) == "string" then
		local ok, wert = pcall(function()
			return (Enum.EasingDirection :: any)[richtung]
		end)
		if ok and wert then
			r = wert
		end
	end
	return s, r
end

-- Zahl als Text: "%d" (Standard), "mm:ss", "hh:mm:ss" oder ein string.format-Muster wie "%d Jahre"
function Hilfen.zahlText(wert: number, format: string?): string
	local f = format or "%d"
	if f == "mm:ss" or f == "hh:mm:ss" then
		local s = math.max(0, math.floor(wert + 0.5))
		if f == "mm:ss" then
			return string.format("%02d:%02d", s // 60, s % 60)
		end
		return string.format("%02d:%02d:%02d", s // 3600, (s // 60) % 60, s % 60)
	end
	local zahl = if string.find(f, "%%[-+ #0]*%d*d") then math.floor(wert + 0.5) else wert
	local ok, text = pcall(string.format, f, zahl)
	if ok then
		return text
	end
	return tostring(zahl)
end

-- Text-Objekt (TextLabel/TextButton/TextBox): das Objekt selbst oder das erste darin
function Hilfen.textObjekt(obj: Instance?): any
	if obj == nil then
		return nil
	end
	if obj:IsA("TextLabel") or obj:IsA("TextButton") or obj:IsA("TextBox") then
		return obj
	end
	for _, d in obj:GetDescendants() do
		if d:IsA("TextLabel") or d:IsA("TextButton") or d:IsA("TextBox") then
			return d
		end
	end
	return nil
end

-- Animation holen. ref ist eins von:
--   Name eines Eintrags in ReplicatedStorage.Baukasten.Animationen (Animation, KeyframeSequence/
--   CurveAnimation oder StringValue/IntValue/NumberValue mit der ID), eine solche Instanz,
--   eine Asset-ID als Zahl oder ein Text wie "rbxassetid://123".
-- Rückgabe: Animation (oder nil und ein Grund)
local animCache: { [any]: Animation } = {}

function Hilfen.animation(ref: any): (Animation?, string?)
	if ref == nil then
		return nil, "keine Animation angegeben"
	end
	local fertig = animCache[ref]
	if fertig then
		return fertig, nil
	end
	local quelle: any = ref
	if type(ref) == "string" and not string.find(ref, "://", 1, true) and tonumber(ref) == nil then
		local baukasten = ReplicatedStorage:FindFirstChild("Baukasten")
		local ordner = baukasten and baukasten:FindFirstChild("Animationen")
		quelle = ordner and ordner:FindFirstChild(ref)
		if quelle == nil then
			return nil, "Animation „" .. ref .. "“ fehlt in ReplicatedStorage.Baukasten.Animationen"
		end
	end
	if typeof(quelle) == "Instance" and quelle:IsA("ValueBase") then
		quelle = (quelle :: any).Value
	end
	local id: string? = nil
	if typeof(quelle) == "Instance" then
		if quelle:IsA("Animation") then
			animCache[ref] = quelle
			return quelle, nil
		elseif quelle:IsA("AnimationClip") then
			-- KeyframeSequence/CurveAnimation: temporäre ID, nur in Studio gültig – reicht für Tests und Aufnahmen
			local ok, temp = pcall(function()
				return KeyframeSequenceProvider:RegisterKeyframeSequence(quelle)
			end)
			if not ok then
				return nil, "Animation „" .. quelle.Name .. "“ (" .. quelle.ClassName .. ") ließ sich nicht registrieren: " .. tostring(temp)
			end
			id = temp
		else
			return nil, "„" .. quelle:GetFullName() .. "“ ist keine Animation"
		end
	elseif type(quelle) == "number" then
		id = string.format("rbxassetid://%d", math.floor(quelle))
	elseif type(quelle) == "string" then
		id = if tonumber(quelle) then "rbxassetid://" .. quelle else quelle
	end
	if id == nil or id == "" then
		return nil, "Animation nicht lesbar: " .. tostring(ref)
	end
	local anim = Instance.new("Animation")
	anim.Name = if typeof(ref) == "Instance" then ref.Name else tostring(ref)
	anim.AnimationId = id
	animCache[ref] = anim
	return anim, nil
end

-- Waagerechte Richtung (Y = 0) als Einheitsvektor; ersatz, wenn sie zu kurz ist
function Hilfen.flach(v: Vector3, ersatz: Vector3?): Vector3
	local f = Vector3.new(v.X, 0, v.Z)
	if f.Magnitude < 1e-3 then
		return ersatz or Vector3.new(0, 0, -1)
	end
	return f.Unit
end

-- Bodenpunkt eines P_-Punkts: Unterkante des flach liegenden Teils
function Hilfen.boden(punkt: BasePart): Vector3
	return punkt.Position - Vector3.new(0, punkt.Size.Y / 2, 0)
end

-- Höhe von der Fußsohle bis zur Mitte des Wurzelteils (im Ruhezustand messen)
function Hilfen.fussHoehe(m: Model, wurzel: BasePart): number
	local cf, groesse = m:GetBoundingBox()
	return wurzel.Position.Y - (cf.Position.Y - groesse.Y / 2)
end

-- Figur hinstellen: Füße auf boden, Blick waagerecht in richtung
function Hilfen.stelle(m: Model, wurzel: BasePart, fuss: number, boden: Vector3, richtung: Vector3)
	local pos = boden + Vector3.new(0, fuss, 0)
	local versatz = wurzel.CFrame:ToObjectSpace(m:GetPivot())
	m:PivotTo(CFrame.lookAt(pos, pos + Hilfen.flach(richtung)) * versatz)
end

return Hilfen
```

### 3.2 ReplicatedStorage.Baukasten.Licht (ModuleScript, 169 Zeilen)

```lua
-- ReplicatedStorage.Baukasten.Licht (ModuleScript) – Baukasten 1.0
-- Licht-Voreinstellungen für die Szenen. Startwerte – nach dem ersten Screenshot mit
-- "lichtwerte" im Drehbuch feinjustieren. Nie magenta/pink einfärben (TintColor)!
-- Alles hier ändert Lighting nur im Testlauf (Play) – die Datei bleibt unverändert.
local Lighting = game:GetService("Lighting")
local TweenService = game:GetService("TweenService")

local Licht = {}

local function grau(n: number): Color3
	return Color3.fromRGB(n, n, n)
end

-- Je Voreinstellung: Lighting-Eigenschaften und "farbe" = ColorCorrectionEffect "Regie_Farbe"
Licht.VOREINSTELLUNGEN = {
	Neutral = {
		ClockTime = 14, Brightness = 2, Ambient = grau(70), OutdoorAmbient = grau(128),
		ExposureCompensation = 0, EnvironmentDiffuseScale = 1, EnvironmentSpecularScale = 1,
		FogEnd = 100000, ColorShift_Top = grau(0), ColorShift_Bottom = grau(0),
		farbe = { Brightness = 0, Contrast = 0, Saturation = 0, TintColor = grau(255) },
	},
	Tag = { -- draußen, Mittag, freundlich
		ClockTime = 13.5, Brightness = 3, Ambient = Color3.fromRGB(95, 95, 100), OutdoorAmbient = Color3.fromRGB(140, 140, 145),
		ExposureCompensation = 0, EnvironmentDiffuseScale = 1, EnvironmentSpecularScale = 1,
		FogEnd = 100000, ColorShift_Top = grau(0), ColorShift_Bottom = grau(0),
		farbe = { Brightness = 0, Contrast = 0.05, Saturation = 0.1, TintColor = grau(255) },
	},
	Abend = { -- goldene Stunde, warm
		ClockTime = 17.4, Brightness = 2.2, Ambient = Color3.fromRGB(100, 85, 75), OutdoorAmbient = Color3.fromRGB(150, 125, 105),
		ExposureCompensation = 0.1, EnvironmentDiffuseScale = 1, EnvironmentSpecularScale = 1,
		FogEnd = 100000, ColorShift_Top = Color3.fromRGB(60, 35, 10), ColorShift_Bottom = grau(0),
		farbe = { Brightness = 0, Contrast = 0.08, Saturation = 0.12, TintColor = Color3.fromRGB(255, 238, 220) },
	},
	Nacht = { -- dunkelblau, Lampen (PointLight/SpotLight) setzen die Akzente
		ClockTime = 22, Brightness = 0.6, Ambient = Color3.fromRGB(45, 50, 75), OutdoorAmbient = Color3.fromRGB(60, 70, 105),
		ExposureCompensation = 0.4, EnvironmentDiffuseScale = 0.6, EnvironmentSpecularScale = 0.6,
		FogEnd = 100000, ColorShift_Top = grau(0), ColorShift_Bottom = grau(0),
		farbe = { Brightness = 0, Contrast = 0.1, Saturation = -0.1, TintColor = Color3.fromRGB(220, 228, 255) },
	},
	Innen = { -- Räume, Aufzug, Zimmer: gleichmäßig hell, Lampen im Set
		ClockTime = 12, Brightness = 1.5, Ambient = Color3.fromRGB(120, 120, 125), OutdoorAmbient = Color3.fromRGB(120, 120, 125),
		ExposureCompensation = 0.1, EnvironmentDiffuseScale = 0.6, EnvironmentSpecularScale = 0.6,
		FogEnd = 100000, ColorShift_Top = grau(0), ColorShift_Bottom = grau(0),
		farbe = { Brightness = 0, Contrast = 0.05, Saturation = 0.05, TintColor = grau(255) },
	},
	Trueb = { -- bedeckt, traurige oder einsame Momente
		ClockTime = 12.5, Brightness = 1.2, Ambient = Color3.fromRGB(95, 98, 105), OutdoorAmbient = Color3.fromRGB(120, 125, 135),
		ExposureCompensation = 0, EnvironmentDiffuseScale = 0.8, EnvironmentSpecularScale = 0.5,
		FogEnd = 100000, ColorShift_Top = grau(0), ColorShift_Bottom = grau(0),
		farbe = { Brightness = 0, Contrast = 0.05, Saturation = -0.35, TintColor = Color3.fromRGB(228, 234, 245) },
	},
}

-- Effekte in Lighting, die lichtwerte/werte mit einer Untertabelle einstellen, z. B.
-- Atmosphere = { Density = 0.3, Haze = 1 }, Bloom = { Intensity = 0.8 }, Farbe = { Saturation = 0.15 }.
-- Farbe ist die Farbkorrektur „Regie_Farbe“ (ColorCorrectionEffect) der Voreinstellung.
Licht.EFFEKTE = { Atmosphere = "Atmosphere", Bloom = "BloomEffect", SunRays = "SunRaysEffect", Farbe = "ColorCorrectionEffect" }

-- Wert passend machen: {r, g, b} (0–255) wird Color3, wenn die Eigenschaft eine Farbe ist
local function passend(v: any, jetzt: any): any
	if typeof(jetzt) == "Color3" and type(v) == "table" and type(v[1]) == "number" and type(v[2]) == "number"
		and type(v[3]) == "number" then
		return Color3.fromRGB(v[1], v[2], v[3])
	end
	return v
end

-- Effekt-Objekt holen; fehlt es, legt der Testlauf eins an
local function effekt(schluessel: string): Instance
	local klasse = Licht.EFFEKTE[schluessel]
	local e: Instance? = if schluessel == "Farbe" then Lighting:FindFirstChild("Regie_Farbe") else Lighting:FindFirstChildOfClass(klasse)
	if e and e:IsA(klasse) then
		return e
	end
	local neu = Instance.new(klasse)
	neu.Name = if schluessel == "Farbe" then "Regie_Farbe" else "Regie_" .. schluessel
	neu.Parent = Lighting
	return neu
end

-- Werte an einem Objekt setzen (dauer > 0 = weich überblenden); was nicht geht, nur melden
local function anwenden(ziel: Instance, werte: { [string]: any }, d: number)
	for k, v in werte do
		local ok, err = pcall(function()
			local w = passend(v, (ziel :: any)[k])
			if d > 0 then
				TweenService:Create(ziel, TweenInfo.new(d, Enum.EasingStyle.Sine), { [k] = w }):Play()
			else
				(ziel :: any)[k] = w
			end
		end)
		if not ok then
			warn("[Licht] " .. tostring(k) .. " lässt sich nicht setzen: " .. tostring(err))
		end
	end
end

-- Voreinstellung anwenden. extra = einzelne Werte, die überschrieben werden (z. B. { ClockTime = 18,
-- Atmosphere = { Density = 0.3 } }), dauer > 0 = weich überblenden.
-- name = nil: keine Voreinstellung, nur die Werte aus extra ändern (alles andere bleibt).
function Licht.setze(name: string?, extra: { [string]: any }?, dauer: number?)
	local d = dauer or 0
	local werte: { [string]: any } = {}
	local effekte: { [string]: { [string]: any } } = {}
	if name ~= nil then
		local p = Licht.VOREINSTELLUNGEN[name] or Licht.VOREINSTELLUNGEN.Neutral
		for k, v in p do
			if k == "farbe" then
				effekte.Farbe = table.clone(v)
			else
				werte[k] = v
			end
		end
	end
	for k, v in extra or {} do
		if Licht.EFFEKTE[k] and type(v) == "table" then
			local liste = effekte[k] or {}
			for k2, v2 in v do
				liste[k2] = v2
			end
			effekte[k] = liste
		else
			werte[k] = v
		end
	end
	anwenden(Lighting, werte, d)
	for k, liste in effekte do
		local e = effekt(k)
		anwenden(e, liste, d)
		if e:IsA("PostEffect") and liste.Enabled == nil then
			e.Enabled = true
		end
	end
end

-- lichtwerte/werte prüfen: gibt es die Eigenschaften, passen die Typen? Rückgabe: Liste von Fehlertexten.
function Licht.pruefe(werte: any): { string }
	local fehler: { string } = {}
	if type(werte) ~= "table" then
		return fehler
	end
	local function teste(ziel: Instance, vorne: string, k: any, v: any)
		local ok, jetzt = pcall(function()
			return (ziel :: any)[k]
		end)
		if not ok or jetzt == nil or typeof(jetzt) == "Instance" or type(jetzt) == "function" then
			table.insert(fehler, vorne .. tostring(k) .. " gibt es nicht (Schreibweise wie in Studio, z. B. ClockTime).")
		elseif typeof(passend(v, jetzt)) ~= typeof(jetzt) then
			table.insert(fehler, vorne .. tostring(k) .. " braucht " .. (if typeof(jetzt) == "Color3" then "eine Farbe {r, g, b}" else typeof(jetzt)) .. ".")
		end
	end
	for k, v in werte do
		local klasse = Licht.EFFEKTE[k]
		if klasse == nil then
			teste(Lighting, "", k, v)
		elseif type(v) ~= "table" then
			table.insert(fehler, tostring(k) .. " braucht eine Tabelle, z. B. " .. tostring(k) .. " = { … }.")
		else
			local probe = Instance.new(klasse)
			for k2, v2 in v do
				teste(probe, tostring(k) .. ".", k2, v2)
			end
			probe:Destroy()
		end
	end
	return fehler
end

return Licht
```

### 3.3 ReplicatedStorage.Baukasten.Drehbuch (ModuleScript, 396 Zeilen)

```lua
-- ReplicatedStorage.Baukasten.Drehbuch (ModuleScript) – Baukasten 1.0
-- Prüft und sortiert ein Drehbuch (ReplicatedStorage.Drehbuecher.NNN).
-- Benutzt von Regie (Server), Kamera (Client) und Werkzeug (Bearbeiten-Modus).
local Baukasten = script.Parent -- Nachbar-Module über script.Parent: so lädt auch eine Kopie des Ordners frisch
local Hilfen = require(Baukasten:WaitForChild("Hilfen"))
local Licht = require(Baukasten:WaitForChild("Licht"))

local Drehbuch = {}

Drehbuch.NACHLAUF = 1.0 -- Sekunden Standbild nach dem letzten Schritt, dann Endklappe
Drehbuch.ENDKLAPPE = 1.5 -- Sekunden Magenta am Ende, danach schwarzes Bild „FERTIG“
Drehbuch.MIN_EINSTELLUNG = 1.2 -- kürzeste Einstellung in Sekunden

-- Aktionen: seite = wer sie ausführt (client = Kamera/Effekte im Bild, server = Regie für Figuren),
-- pflicht = Pflichtfelder, felder = erlaubte Felder -> Typ. Das Feld "notiz" ist überall erlaubt.
-- Typen: string, number, boolean, farbe ({r, g, b} 0–255 oder Color3), liste (Liste von Texten),
-- vektor ({x, y, z} oder Vector3), anim (Name, Asset-ID oder Instanz), tabelle.
local AKTIONEN: { [string]: any } = {
	-- Bild (Client)
	kamera = { seite = "client", pflicht = { "ziel" }, felder = {
		ziel = "string", dauer = "number", stil = "string", richtung = "string", fov = "number",
		schieben = "number", blick = "string", blickhoehe = "number", folge = "string" } },
	blende = { seite = "client", pflicht = {}, felder = { nach = "number", dauer = "number" } },
	wackeln = { seite = "client", pflicht = {}, felder = { staerke = "number", dauer = "number" } },
	bewege = { seite = "client", pflicht = { "objekt" }, felder = {
		objekt = "string", punkt = "string", versatz = "vektor", drehung = "vektor", dauer = "number",
		stil = "string", richtung = "string" } },
	zeige = { seite = "client", pflicht = { "objekt" }, felder = { objekt = "string" } },
	verstecke = { seite = "client", pflicht = { "objekt" }, felder = { objekt = "string" } },
	pop = { seite = "client", pflicht = { "objekt" }, felder = { objekt = "string", an = "boolean", dauer = "number" } },
	blinken = { seite = "client", pflicht = { "objekt" }, felder = {
		objekt = "string", dauer = "number", takt = "number", an = "boolean" } },
	text = { seite = "client", pflicht = { "objekt", "text" }, felder = { objekt = "string", text = "string", farbe = "farbe" } },
	zaehle = { seite = "client", pflicht = { "objekt", "von", "bis" }, felder = {
		objekt = "string", von = "number", bis = "number", dauer = "number", format = "string", farbe = "farbe" } },
	leuchten = { seite = "client", pflicht = { "objekt" }, felder = {
		objekt = "string", an = "boolean", farbe = "farbe", dichte = "number", dauer = "number",
		puls = "number", mitlicht = "boolean" } },
	licht = { seite = "client", pflicht = { "objekt" }, felder = {
		objekt = "string", an = "boolean", helligkeit = "number", farbe = "farbe", dauer = "number" } },
	flackern = { seite = "client", pflicht = { "objekt" }, felder = { objekt = "string", dauer = "number", an = "boolean" } },
	tween = { seite = "client", pflicht = { "objekt", "werte" }, felder = {
		objekt = "string", werte = "tabelle", dauer = "number", stil = "string", richtung = "string", alle = "boolean" } },
	partikel = { seite = "client", pflicht = { "objekt" }, felder = { objekt = "string", an = "boolean", stoss = "number" } },
	lichtstimmung = { seite = "client", pflicht = {}, felder = { name = "string", werte = "tabelle", dauer = "number" } },
	-- Figuren (Server)
	setze = { seite = "server", pflicht = { "figur", "punkt" }, felder = { figur = "string", punkt = "string" } },
	gehe = { seite = "server", pflicht = { "figur" }, felder = {
		figur = "string", punkt = "string", punkte = "liste", tempo = "number", art = "string",
		anim = "anim", animtempo = "number", ausrichten = "boolean", mischen = "boolean" } },
	animation = { seite = "server", pflicht = { "figur", "anim" }, felder = {
		figur = "string", anim = "anim", schleife = "boolean", halten = "boolean", tempo = "number",
		dauer = "number", ueberblend = "number", mischen = "boolean" } },
	stopp = { seite = "server", pflicht = { "figur" }, felder = { figur = "string", anim = "anim", ueberblend = "number" } },
	schaue = { seite = "server", pflicht = { "figur", "ziel" }, felder = { figur = "string", ziel = "string", dauer = "number" } },
}
Drehbuch.AKTIONEN = AKTIONEN

local function typOk(wert: any, typ: string): boolean
	if typ == "farbe" then
		return Hilfen.farbe(wert, nil) ~= nil
	elseif typ == "anim" then
		return type(wert) == "string" or type(wert) == "number" or typeof(wert) == "Instance"
	elseif typ == "liste" then
		if type(wert) ~= "table" or #wert == 0 then
			return false
		end
		for _, x in ipairs(wert) do
			if type(x) ~= "string" then
				return false
			end
		end
		return true
	elseif typ == "vektor" then
		return typeof(wert) == "Vector3"
			or (type(wert) == "table" and type(wert[1]) == "number" and type(wert[2]) == "number" and type(wert[3]) == "number")
	elseif typ == "tabelle" then
		return type(wert) == "table"
	end
	return type(wert) == typ
end

-- Drehbuch prüfen.
--   db    = Tabelle aus dem Drehbuch-Modul
--   szene = Workspace.Szenen.NNN (optional: dann wird auch geprüft, ob Marker, Figuren, Objekte da sind)
--   seite = "server" / "client" / nil (nil = alles prüfen)
-- Rückgabe: plan = { ok, fehler = {…}, hinweise = {…}, schritte = {…}, vorher = {…},
--   animationen = {…}, kameras = Anzahl kamera-Schritte, einstellungen = Anzahl Schnitte, laenge, ende }
--   schritte/vorher: Einträge { t, nr, s = Schritt, seite, bis (nur kamera) }, nach t sortiert.
--   ende = Zeitpunkt der Endklappe in Sekunden nach der Startklappe.
function Drehbuch.pruefen(db: any, szene: Instance?, seite: string?)
	local fehler: { string } = {}
	local hinweise: { string } = {}
	local plan = {
		ok = false, fehler = fehler, hinweise = hinweise, schritte = {}, vorher = {}, animationen = {},
		kameras = 0, einstellungen = 0, laenge = 0, ende = 0,
	}
	local function F(text: string)
		table.insert(fehler, text)
	end
	local function H(text: string)
		table.insert(hinweise, text)
	end

	if type(db) ~= "table" then
		F("Das Drehbuch-Modul gibt keine Tabelle zurück.")
		return plan
	end
	if type(db.laenge) ~= "number" or db.laenge <= 0 then
		F("laenge fehlt: Sekunden nach der Startklappe (Wert „Länge“ aus dem Szenenplan).")
	else
		plan.laenge = db.laenge
	end
	if szene and db.szene ~= nil and Hilfen.nummer(db.szene) ~= szene.Name then
		H("szene = " .. tostring(db.szene) .. " passt nicht zum Ordner " .. szene.Name .. ".")
	end
	if db.licht ~= nil and Licht.VOREINSTELLUNGEN[db.licht] == nil then
		F("licht = " .. tostring(db.licht) .. " gibt es nicht (Neutral, Tag, Abend, Nacht, Innen, Trueb).")
	end
	-- Licht-Werte: gibt es die Eigenschaften, passen die Typen, keine Magenta-Töne
	local function pruefeLichtwerte(werte: any, wo: string)
		for _, text in Licht.pruefe(werte) do
			F(wo .. ": " .. text)
		end
		local magenta = false
		local function farben(t: { [any]: any })
			for _, v in t do
				local c = if typeof(v) == "Color3" or (type(v) == "table" and #v == 3) then Hilfen.farbe(v, nil) else nil
				if c and Hilfen.magenta(c) then
					magenta = true
				elseif type(v) == "table" and #v == 0 then
					farben(v)
				end
			end
		end
		if type(werte) == "table" then
			farben(werte)
		end
		if magenta then
			H(wo .. ": eine Farbe ist magenta-/pinkähnlich – das färbt das ganze Bild (Klappen-Erkennung).")
		end
	end
	if db.lichtwerte ~= nil and type(db.lichtwerte) ~= "table" then
		F("lichtwerte muss eine Tabelle sein, z. B. { ClockTime = 18 }.")
	elseif db.lichtwerte ~= nil then
		pruefeLichtwerte(db.lichtwerte, "lichtwerte")
	end
	if type(db.schritte) ~= "table" or #db.schritte == 0 then
		F("schritte fehlt oder ist leer.")
	end
	if db.vorher ~= nil and type(db.vorher) ~= "table" then
		F("vorher muss eine Liste sein.")
	end

	local animSet: { [any]: boolean } = {}
	if db.ruhe ~= false then
		animSet["Stehen"] = true
	end

	local function gibtFigurOderPunkt(name: any): boolean
		return Hilfen.figur(szene, name) ~= nil or (type(name) == "string" and Hilfen.marker(szene, name) ~= nil)
	end

	local function pruefeSchritt(s: any, wo: string, mitZeit: boolean): any
		if type(s) ~= "table" then
			F(wo .. " ist keine Tabelle.")
			return nil
		end
		local def = AKTIONEN[s.was]
		if def == nil then
			F(wo .. ": unbekannte Aktion was = " .. tostring(s.was) .. ".")
			return nil
		end
		wo = wo .. " (" .. s.was .. ")"
		if mitZeit then
			if type(s.t) ~= "number" or s.t < 0 then
				F(wo .. ": t fehlt oder ist kleiner als 0.")
				return nil
			end
			wo = string.format("%s bei t = %.2f", wo, s.t)
		end
		for _, feld in def.pflicht do
			if s[feld] == nil then
				F(wo .. ": Pflichtfeld „" .. feld .. "“ fehlt.")
			end
		end
		for feld, wert in s do
			if feld == "was" or feld == "t" or feld == "notiz" then
				continue
			end
			local typ = def.felder[feld]
			if typ == nil then
				H(wo .. ": unbekanntes Feld „" .. tostring(feld) .. "“ wird ignoriert (Tippfehler?).")
			elseif not typOk(wert, typ) then
				F(wo .. ": Feld „" .. tostring(feld) .. "“ hat den falschen Typ (erwartet: " .. typ .. ").")
			end
		end
		local farben = { s.farbe }
		if type(s.werte) == "table" then
			for k, w in s.werte do
				if type(k) == "string" and string.find(k, "Color") then
					table.insert(farben, w)
				end
			end
		end
		for _, f in farben do
			local c = if typeof(f) == "Color3" or (type(f) == "table" and #f == 3) then Hilfen.farbe(f, nil) else nil
			if c and Hilfen.magenta(c) then
				H(wo .. ": eine Farbe ist magenta-/pinkähnlich – bitte eine andere (Klappen-Erkennung).")
				break
			end
		end
		for _, feld in { "punkt", "punkte" } do
			local namen = if type(s[feld]) == "table" then s[feld] else { s[feld] }
			for _, n in namen do
				if type(n) == "string" and string.sub(n, 1, 2) ~= "P_" then
					F(wo .. ": Punkte heißen P_…, nicht „" .. n .. "“.")
				end
			end
		end
		if s.was == "kamera" and type(s.ziel) == "string" and not string.match(s.ziel, "^K%d%d$") then
			F(wo .. ": Kamera-Marker heißen K01, K02 …, nicht „" .. s.ziel .. "“.")
		end
		if s.was == "gehe" and s.punkt == nil and s.punkte == nil then
			F(wo .. ": punkt oder punkte fehlt.")
		end
		if s.was == "bewege" and s.punkt == nil and s.versatz == nil and s.drehung == nil then
			F(wo .. ": punkt, versatz oder drehung fehlt.")
		end
		if s.was == "tween" and type(s.werte) == "table" and next(s.werte) == nil then
			F(wo .. ": werte ist leer.")
		end
		if s.was == "lichtstimmung" then
			if s.name == nil and s.werte == nil then
				F(wo .. ": name (Voreinstellung) oder werte fehlt.")
			elseif s.name ~= nil and Licht.VOREINSTELLUNGEN[s.name] == nil then
				F(wo .. ": Licht-Voreinstellung „" .. tostring(s.name) .. "“ gibt es nicht.")
			end
			if type(s.werte) == "table" then
				pruefeLichtwerte(s.werte, wo)
			end
		end
		if s.anim ~= nil then
			animSet[s.anim] = true
		elseif s.was == "gehe" then
			animSet["Gehen"] = true
		end
		-- Gibt es alles, worauf der Schritt verweist? (nur mit Szene und für die passende Seite)
		if szene ~= nil and (seite == nil or seite == def.seite) then
			if s.was == "kamera" and type(s.ziel) == "string" and Hilfen.marker(szene, s.ziel) == nil then
				F(wo .. ": Kamera-Marker " .. s.ziel .. " fehlt im Ordner Kameras.")
			end
			for _, feld in { "blick", "folge" } do
				if s[feld] ~= nil and not gibtFigurOderPunkt(s[feld]) then
					F(wo .. ": " .. feld .. " = " .. tostring(s[feld]) .. " ist weder Figur noch Punkt.")
				end
			end
			if s.was == "schaue" and s.ziel ~= nil and not gibtFigurOderPunkt(s.ziel) then
				F(wo .. ": ziel = " .. tostring(s.ziel) .. " ist weder Figur noch Punkt.")
			end
			if type(s.figur) == "string" and Hilfen.figur(szene, s.figur) == nil then
				F(wo .. ": Figur " .. s.figur .. " fehlt im Ordner Figuren.")
			end
			for _, feld in { "punkt", "punkte" } do
				local namen = if type(s[feld]) == "table" then s[feld] else { s[feld] }
				for _, n in namen do
					if type(n) == "string" and Hilfen.marker(szene, n) == nil then
						F(wo .. ": Punkt " .. n .. " fehlt im Ordner Punkte.")
					end
				end
			end
			if type(s.objekt) == "string" then
				local obj = Hilfen.finde(szene, s.objekt)
				if obj == nil then
					F(wo .. ": Objekt " .. s.objekt .. " nicht gefunden (Pfad ab dem Szenen-Ordner, z. B. Set.Tuer).")
				elseif s.was == "bewege" and obj:FindFirstChildOfClass("Humanoid") then
					F(wo .. ": bewege ist für Requisiten – Figuren mit setze, gehe oder schaue bewegen.")
				elseif (s.was == "text" or s.was == "zaehle") and Hilfen.textObjekt(obj) == nil then
					F(wo .. ": in " .. s.objekt .. " gibt es kein TextLabel.")
				elseif s.was == "pop" and not (obj:IsA("LayerCollector") or obj:IsA("GuiObject")) then
					F(wo .. ": pop geht nur mit BillboardGui, SurfaceGui oder Frame/TextLabel – " .. s.objekt .. " ist " .. obj.ClassName .. ".")
				elseif s.was == "tween" and s.alle ~= true and type(s.werte) == "table" then
					for eig in s.werte do
						local lesbar = pcall(function()
							return (obj :: any)[eig]
						end)
						if not lesbar then
							F(wo .. ": " .. obj.ClassName .. " " .. s.objekt .. " hat keine Eigenschaft „" .. tostring(eig) .. "“.")
						end
					end
				end
			end
			if s.anim ~= nil then
				local a, grund = Hilfen.animation(s.anim)
				if a == nil then
					F(wo .. ": " .. tostring(grund) .. ".")
				end
			end
		end
		return def
	end

	if type(db.schritte) == "table" then
		for i, s in ipairs(db.schritte) do
			local def = pruefeSchritt(s, "schritte[" .. i .. "]", true)
			if def then
				table.insert(plan.schritte, { t = s.t, nr = i, s = s, seite = def.seite })
			end
		end
	end
	table.sort(plan.schritte, function(a, b)
		if a.t ~= b.t then
			return a.t < b.t
		end
		return a.nr < b.nr
	end)
	if type(db.vorher) == "table" then
		for i, s in ipairs(db.vorher) do
			local def = pruefeSchritt(s, "vorher[" .. i .. "]", false)
			if def and (s.was == "kamera" or s.was == "wackeln") then
				F("vorher[" .. i .. "]: " .. s.was .. " gehört in schritte (erste Kamera bei t = 0).")
			elseif def then
				table.insert(plan.vorher, { t = 0, nr = i, s = s, seite = def.seite })
			end
		end
	end

	-- Ende: letzter Schritt (inklusive seiner dauer) + Nachlauf, frühestens bei laenge
	local letztes = 0
	for _, e in plan.schritte do
		letztes = math.max(letztes, e.t + (tonumber(e.s.dauer) or 0))
		if plan.laenge > 0 and e.t > plan.laenge then
			H(string.format("Schritt %s bei t = %.2f liegt nach laenge = %.2f.", e.s.was, e.t, plan.laenge))
		end
	end
	plan.ende = math.max(plan.laenge, letztes + Drehbuch.NACHLAUF)
	if plan.laenge > 0 and plan.ende > plan.laenge + 0.01 then
		H(string.format(
			"Der letzte Schritt endet bei %.2f s – mit %.1f s Standbild kommt die Endklappe erst bei %.2f s statt bei laenge = %.2f s.",
			letztes, Drehbuch.NACHLAUF, plan.ende, plan.laenge))
	end

	-- Kamera-Regeln: erste Kamera bei t = 0; Einstellung = von einem Schnitt bis zum nächsten
	-- (kamera ohne dauer = Schnitt, mit dauer = Fahrt innerhalb der Einstellung): 8–16 Stück, je ≥ 1,2 s
	local kam = {}
	for _, e in plan.schritte do
		if e.s.was == "kamera" then
			table.insert(kam, e)
		end
	end
	plan.kameras = #kam
	if #kam == 0 or kam[1].t > 0.05 then
		F("Der erste kamera-Schritt muss bei t = 0 stehen (erstes Bild direkt nach der Startklappe).")
	end
	local schnitte = {}
	for i, e in kam do
		local naechste = kam[i + 1]
		e.bis = if naechste then naechste.t else plan.ende
		if i == 1 or (tonumber(e.s.dauer) or 0) <= 0 then
			table.insert(schnitte, e)
		end
	end
	plan.einstellungen = #schnitte
	if #kam > 0 and (#schnitte < 8 or #schnitte > 16) then
		H(#schnitte .. " Einstellungen (Schnitte) – empfohlen sind 8 bis 16.")
	end
	for i, e in schnitte do
		local naechste = schnitte[i + 1]
		local bis = if naechste then naechste.t else plan.ende
		if bis - e.t < Drehbuch.MIN_EINSTELLUNG - 1e-6 then
			H(string.format("Einstellung %s ab %.2f s ist nur %.2f s lang bis zum nächsten Schnitt (mindestens %.1f s).",
				tostring(e.s.ziel), e.t, bis - e.t, Drehbuch.MIN_EINSTELLUNG))
		end
	end

	for a in animSet do
		table.insert(plan.animationen, a)
	end
	plan.ok = #fehler == 0
	return plan
end

-- Phase des Bildes bei Zeit t (Sekunden nach der Startklappe):
-- "start" = Startklappe, "szene", "endklappe", "fertig". test = true: nie Endklappe/FERTIG.
function Drehbuch.phase(t: number, ende: number, test: boolean?): string
	if t < 0 then
		return "start"
	elseif test or t < ende then
		return "szene"
	elseif t < ende + Drehbuch.ENDKLAPPE then
		return "endklappe"
	end
	return "fertig"
end

return Drehbuch
```

### 3.4 ReplicatedStorage.Baukasten.Effekte (ModuleScript, 569 Zeilen)

```lua
-- ReplicatedStorage.Baukasten.Effekte (ModuleScript) – Baukasten 1.0
-- Bild-Effekte für das LocalScript Kamera (laufen beim Spieler, also genau im aufgenommenen Bild):
-- bewege, zeige, verstecke, pop, blinken, text, zaehle, leuchten, licht, flackern, tween, partikel,
-- lichtstimmung (und setze als Spiegel der Regie). Alles rechnet mit der Szenenzeit t – im Testmodus
-- hält es mit der Uhr an.
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")
local Baukasten = script.Parent -- Nachbar-Module über script.Parent: so lädt auch eine Kopie des Ordners frisch
local Hilfen = require(Baukasten:WaitForChild("Hilfen"))
local Licht = require(Baukasten:WaitForChild("Licht"))

local Effekte = {}

-- Ein laufender Effekt: bekommt die Szenenzeit, gibt true zurück, wenn er fertig ist
type Laeufer = (t: number) -> boolean

-- Wert für eine Eigenschaft passend zum aktuellen Typ umwandeln ({r, g, b} -> Color3 usw.)
local function umwandeln(wert: any, aktuell: any): any
	local typ = typeof(aktuell)
	if typeof(wert) == typ then
		return wert
	elseif typ == "Color3" then
		return Hilfen.farbe(wert, nil)
	elseif type(wert) == "table" and type(wert[1]) == "number" then
		if typ == "Vector3" and type(wert[3]) == "number" then
			return Vector3.new(wert[1], wert[2], wert[3])
		elseif typ == "Vector2" then
			return Vector2.new(wert[1], wert[2] or 0)
		elseif typ == "UDim2" then
			return if #wert >= 4 then UDim2.new(wert[1], wert[2], wert[3], wert[4]) else UDim2.fromScale(wert[1], wert[2] or 0)
		end
	elseif typ == "EnumItem" and type(wert) == "string" then
		local ok, item = pcall(function()
			return (aktuell.EnumType :: any)[wert]
		end)
		return if ok then item else nil
	end
	return nil
end

-- Zwischenwert: Zahlen, Farben, Vektoren, UDim2 und CFrames gleiten; alles andere springt am Ende
local function mische(von: any, nach: any, w: number, a: number): any
	local typ = typeof(von)
	if typ == "number" then
		return von + (nach - von) * w
	elseif typ == "Color3" or typ == "Vector3" or typ == "Vector2" or typ == "UDim2" or typ == "CFrame" then
		return von:Lerp(nach, w)
	end
	return if a >= 1 then nach else von
end

local function anteil(t: number, t0: number, dauer: number): number
	if dauer <= 0 then
		return 1
	end
	return math.clamp((t - t0) / dauer, 0, 1)
end

local function lichtTeile(o: Instance): ({ Light }, { BasePart })
	local lichter: { Light } = {}
	local neon: { BasePart } = {}
	local liste = o:GetDescendants()
	table.insert(liste, o)
	for _, d in liste do
		if d:IsA("Light") then
			table.insert(lichter, d)
		elseif d:IsA("BasePart") and (d.Material == Enum.Material.Neon or d:GetAttribute("Regie_Neon") == true) then
			table.insert(neon, d)
		end
	end
	return lichter, neon
end

local function schalte(lichter: { Light }, neon: { BasePart }, an: boolean)
	for _, l in lichter do
		l.Enabled = an
	end
	for _, p in neon do -- Leuchtflächen gehen mit aus und an
		p:SetAttribute("Regie_Neon", true)
		p.Material = if an then Enum.Material.Neon else Enum.Material.SmoothPlastic
	end
end

local MUSTER = { 0.07, 0.12, 0.05, 0.2, 0.06, 0.1, 0.04, 0.16, 0.09 } -- Flacker-Rhythmus (Sekunden)

-- Neue Effekt-Steuerung für eine Szene (Workspace.Szenen.NNN)
function Effekte.neu(szene: Instance)
	local fx = {}
	local objekte: { [string]: Instance } = {}
	local herkunft: { [Instance]: Instance? } = {}
	local laufend: { { kanal: string, f: Laeufer } } = {}
	local aktuell: { [string]: Laeufer } = {}
	local grund: { [Instance]: { [string]: number } } = {} -- Ausgangswerte für tween mit alle
	local lager = ReplicatedStorage:FindFirstChild("Regie_Versteckt")
	if lager == nil then
		lager = Instance.new("Folder")
		lager.Name = "Regie_Versteckt"
		lager.Parent = ReplicatedStorage
	end
	local versteck = lager :: Instance

	local function objekt(pfad: any): Instance?
		if type(pfad) ~= "string" then
			return nil
		end
		local o = objekte[pfad]
		if o == nil then
			o = Hilfen.finde(szene, pfad)
			if o then
				objekte[pfad] = o
			else
				warn("[Effekte] Objekt nicht gefunden: " .. pfad)
			end
		end
		return o
	end

	-- Pfade vorab auflösen (bevor etwas versteckt wird)
	function fx.merken(pfad: any)
		objekt(pfad)
	end

	local function sichtbar(o: Instance, an: boolean)
		if an then
			local h = herkunft[o]
			if h and o.Parent == versteck then
				o.Parent = h
			end
		elseif o.Parent ~= versteck then
			herkunft[o] = o.Parent
			o.Parent = versteck
		end
	end

	-- Effekt starten. Ein neuer Effekt auf demselben Kanal (z. B. gleiches Objekt) löst den alten ab.
	-- Er wirkt sofort mit seiner Startzeit t0 – so sieht ein zweiter Effekt im selben Bild schon das
	-- Ergebnis des ersten (z. B. erst hinspringen, dann gleiten). sofort = true (Schritte in "vorher"):
	-- gleich den Endzustand setzen.
	local function starte(kanal: string, f: Laeufer, sofort: boolean, t0: number)
		aktuell[kanal] = nil
		if f(if sofort then math.huge else t0) then
			return -- schon fertig (dauer 0 oder vorher)
		end
		aktuell[kanal] = f
		table.insert(laufend, { kanal = kanal, f = f })
	end

	local A: { [string]: (s: any, t0: number, sofort: boolean) -> () } = {}

	A.zeige = function(s)
		local o = objekt(s.objekt)
		if o then
			aktuell["sicht:" .. s.objekt] = nil -- ein laufendes blinken endet
			sichtbar(o, true)
		end
	end

	A.verstecke = function(s)
		local o = objekt(s.objekt)
		if o then
			aktuell["sicht:" .. s.objekt] = nil
			sichtbar(o, false)
		end
	end

	-- Requisite bewegen: zu einem Punkt, um einen versatz {x, y, z} und/oder mit drehung {x, y, z} (Grad)
	A.bewege = function(s, t0, sofort)
		local o = objekt(s.objekt)
		if o == nil or not (o:IsA("BasePart") or o:IsA("Model")) then
			return
		end
		local von = if o:IsA("BasePart") then o.CFrame else (o :: Model):GetPivot()
		local ziel = von
		if s.punkt then
			local p = Hilfen.marker(szene, s.punkt)
			if p == nil then
				return
			end
			ziel = p.CFrame
		end
		if s.versatz then
			local v = s.versatz
			ziel += if typeof(v) == "Vector3" then v else Vector3.new(v[1], v[2], v[3])
		end
		if s.drehung then
			local d = s.drehung
			local w = if typeof(d) == "Vector3" then d else Vector3.new(d[1], d[2], d[3])
			ziel *= CFrame.Angles(math.rad(w.X), math.rad(w.Y), math.rad(w.Z))
		end
		local dauer = s.dauer or 1
		local stil, richtung = Hilfen.easing(s.stil, s.richtung)
		starte("bewege:" .. s.objekt, function(t)
			local a = anteil(t, t0, dauer)
			local cf = von:Lerp(ziel, TweenService:GetValue(a, stil, richtung))
			if o:IsA("BasePart") then
				o.CFrame = cf
			else
				(o :: Model):PivotTo(cf)
			end
			return a >= 1
		end, sofort, t0)
	end

	-- GUI (BillboardGui/SurfaceGui/Frame) mit kleinem Hüpfer ein- oder ausblenden
	A.pop = function(s, t0, sofort)
		local o = objekt(s.objekt)
		if o == nil then
			return
		end
		local an = s.an ~= false
		local ziel: GuiObject? = if o:IsA("GuiObject") then o else o:FindFirstChildWhichIsA("GuiObject")
		local skala: UIScale? = nil
		if ziel then
			local alt = ziel:FindFirstChild("Regie_Pop")
			if alt and alt:IsA("UIScale") then
				skala = alt
			else
				local neu = Instance.new("UIScale")
				neu.Name = "Regie_Pop"
				neu.Parent = ziel
				skala = neu
			end
		end
		local function schalten(wert: boolean)
			if o:IsA("LayerCollector") then
				o.Enabled = wert
			elseif o:IsA("GuiObject") then
				o.Visible = wert
			end
		end
		if an then
			sichtbar(o, true)
			schalten(true)
		end
		local dauer = s.dauer or 0.2
		starte("pop:" .. s.objekt, function(t)
			local a = anteil(t, t0, dauer)
			if skala then
				if an then -- 0 -> 1,15 -> 1
					skala.Scale = if a < 0.6
						then 1.15 * TweenService:GetValue(a / 0.6, Enum.EasingStyle.Quad, Enum.EasingDirection.Out)
						else 1.15 - 0.15 * TweenService:GetValue((a - 0.6) / 0.4, Enum.EasingStyle.Quad, Enum.EasingDirection.InOut)
				else
					skala.Scale = 1 - TweenService:GetValue(a, Enum.EasingStyle.Quad, Enum.EasingDirection.In)
				end
			end
			if a >= 1 and not an then
				schalten(false)
			end
			return a >= 1
		end, sofort, t0)
	end

	-- Objekt blinken lassen (an/aus im Takt), am Ende Zustand "an" (Standard: sichtbar)
	A.blinken = function(s, t0, sofort)
		local o = objekt(s.objekt)
		if o == nil then
			return
		end
		local dauer = s.dauer or 1
		local takt = math.max(s.takt or 0.5, 0.06) -- Sekunden für einmal an + aus
		local ende = s.an ~= false
		starte("sicht:" .. s.objekt, function(t)
			local d = t - t0
			if d >= dauer then
				sichtbar(o, ende)
				return true
			end
			sichtbar(o, d % takt < takt / 2)
			return false
		end, sofort, t0)
	end

	A.text = function(s)
		local lbl = Hilfen.textObjekt(objekt(s.objekt))
		if lbl == nil then
			return
		end
		aktuell["text:" .. s.objekt] = nil -- ein laufendes zaehle endet
		lbl.Text = s.text
		local c = Hilfen.farbe(s.farbe, nil)
		if c then
			lbl.TextColor3 = c
		end
	end

	A.zaehle = function(s, t0, sofort)
		local lbl = Hilfen.textObjekt(objekt(s.objekt))
		if lbl == nil then
			return
		end
		local c = Hilfen.farbe(s.farbe, nil)
		if c then
			lbl.TextColor3 = c
		end
		local dauer = s.dauer or 1
		starte("text:" .. s.objekt, function(t)
			local a = anteil(t, t0, dauer)
			lbl.Text = Hilfen.zahlText(s.von + (s.bis - s.von) * a, s.format)
			return a >= 1
		end, sofort, t0)
	end

	-- Umriss + Füllung (Highlight) ein-/ausblenden; puls = Sekunden je Pulsschlag (bis zum nächsten leuchten)
	A.leuchten = function(s, t0, sofort)
		local o = objekt(s.objekt)
		if o == nil then
			return
		end
		local an = s.an ~= false
		local farbe = Hilfen.farbe(s.farbe, Color3.fromRGB(255, 214, 90)) :: Color3
		local h = o:FindFirstChild("Regie_Leuchten")
		if not (h and h:IsA("Highlight")) then
			if not an then
				return
			end
			local neu = Instance.new("Highlight")
			neu.Name = "Regie_Leuchten"
			neu.FillTransparency = 1
			neu.OutlineTransparency = 1
			neu.DepthMode = Enum.HighlightDepthMode.Occluded
			neu.Parent = o
			h = neu
		end
		local hl = h :: Highlight
		hl.FillColor = farbe
		hl.OutlineColor = farbe
		if an then
			hl.Enabled = true
		end
		local vonF, vonO = hl.FillTransparency, hl.OutlineTransparency
		local zielF = if an then 1 - math.clamp(s.dichte or 0.55, 0, 1) else 1
		local zielO = if an then 0 else 1
		local dauer = s.dauer or 0.3
		local puls = if an then s.puls else nil
		starte("leuchten:" .. s.objekt, function(t)
			local a = anteil(t, t0, dauer)
			local f = vonF + (zielF - vonF) * a
			if puls and puls > 0 and a >= 1 and t < math.huge then
				local welle = 0.5 - 0.5 * math.cos((t - t0 - dauer) * 2 * math.pi / puls)
				f = zielF + (1 - zielF) * 0.8 * welle
			end
			hl.FillTransparency = f
			hl.OutlineTransparency = vonO + (zielO - vonO) * a
			if a >= 1 and not an then
				hl.Enabled = false
			end
			return a >= 1 and (puls == nil or t == math.huge)
		end, sofort, t0)
		local teil: BasePart? = if o:IsA("BasePart") then o -- Lampe in der Mitte (Figur: HumanoidRootPart)
			elseif o:IsA("Model") then Hilfen.wurzel(o) or o:FindFirstChildWhichIsA("BasePart", true)
			else o:FindFirstChildWhichIsA("BasePart", true)
		local l = teil and teil:FindFirstChild("Regie_Licht")
		if s.mitlicht and an and teil then
			local pl = if l and l:IsA("PointLight") then l else Instance.new("PointLight")
			pl.Name = "Regie_Licht"
			pl.Color = farbe
			pl.Range = 10
			pl.Brightness = 2
			pl.Shadows = false
			pl.Enabled = true
			pl.Parent = teil
		elseif l and l:IsA("Light") and not an then
			l.Enabled = false
		end
	end

	-- Lampen (PointLight/SpotLight/SurfaceLight) und Neon-Teile in objekt: an/aus, Helligkeit, Farbe (mit dauer weich)
	A.licht = function(s, t0, sofort)
		local o = objekt(s.objekt)
		if o == nil then
			return
		end
		local lichter, neon = lichtTeile(o)
		local farbe = Hilfen.farbe(s.farbe, nil)
		local start: { { b: number, c: Color3 } } = {}
		for i, l in lichter do
			start[i] = { b = l.Brightness, c = l.Color }
		end
		if s.an == true then
			schalte(lichter, neon, true)
		end
		local dauer = s.dauer or 0
		starte("licht:" .. s.objekt, function(t)
			local a = anteil(t, t0, dauer)
			for i, l in lichter do
				if s.helligkeit then
					l.Brightness = start[i].b + (s.helligkeit - start[i].b) * a
				end
				if farbe then
					l.Color = start[i].c:Lerp(farbe, a)
				end
			end
			if a >= 1 and s.an == false then
				schalte(lichter, neon, false)
			end
			return a >= 1
		end, sofort, t0)
	end

	-- Lampen und Neon unregelmäßig flackern lassen; danach an (Standard) oder aus
	A.flackern = function(s, t0, sofort)
		local o = objekt(s.objekt)
		if o == nil then
			return
		end
		local lichter, neon = lichtTeile(o)
		local dauer = s.dauer or 1
		local ende = s.an ~= false
		starte("licht:" .. s.objekt, function(t)
			local d = t - t0
			if d >= dauer then
				schalte(lichter, neon, ende)
				return true
			end
			local summe, i, an = 0, 0, false
			while true do
				i += 1
				summe += MUSTER[(i - 1) % #MUSTER + 1]
				if summe > d then
					break
				end
				an = not an
			end
			schalte(lichter, neon, an)
			return false
		end, sofort, t0)
	end

	-- Beliebige Eigenschaften weich ändern, z. B. werte = { Transparency = 1, Size = {3, 0.1, 3} }.
	-- alle = true: auch alle Nachkommen, die die Eigenschaft haben (ohne HumanoidRootPart). Dabei zählt
	-- …Transparency relativ zum Ausgangswert: Unsichtbares (Hilfsteile, Text ohne Hintergrund, einzeln
	-- versteckte Requisiten) bleibt unsichtbar, Halbdurchsichtiges (Glas) wird nie deckender als vorher.
	A.tween = function(s, t0, sofort)
		local o = objekt(s.objekt)
		if o == nil or type(s.werte) ~= "table" then
			return
		end
		local liste = if s.alle then o:GetDescendants() else {}
		table.insert(liste, 1, o)
		local ziele: { { inst: Instance, eig: string, von: any, nach: any } } = {}
		local namen: { string } = {}
		for eig in s.werte do
			table.insert(namen, tostring(eig))
		end
		table.sort(namen)
		for _, inst in liste do
			if inst.Name == "HumanoidRootPart" then
				continue
			end
			for eig, wert in s.werte do
				local ok, jetzt = pcall(function()
					return (inst :: any)[eig]
				end)
				if ok and jetzt ~= nil and typeof(jetzt) ~= "Instance" then
					local nach = umwandeln(wert, jetzt)
					if nach ~= nil and s.alle and type(nach) == "number" and string.sub(tostring(eig), -12) == "Transparency" then
						local merk = grund[inst] or {}
						grund[inst] = merk
						if merk[eig] == nil then
							merk[eig] = jetzt -- Ausgangswert beim ersten tween mit alle
						end
						nach = 1 - (1 - math.clamp(nach, 0, 1)) * (1 - math.clamp(merk[eig], 0, 1))
					elseif type(nach) == "number" and grund[inst] and grund[inst][eig] ~= nil then
						grund[inst][eig] = nach -- einzeln geändert: neuer Ausgangswert für tweens mit alle
					end
					if nach ~= nil then
						table.insert(ziele, { inst = inst, eig = eig, von = jetzt, nach = nach })
					end
				end
			end
		end
		if #ziele == 0 then
			warn("[Effekte] tween: nichts zu ändern in " .. tostring(s.objekt))
			return
		end
		local dauer = s.dauer or 0.5
		local stil, richtung = Hilfen.easing(s.stil, s.richtung)
		starte("tween:" .. s.objekt .. ":" .. table.concat(namen, ","), function(t)
			local a = anteil(t, t0, dauer)
			local w = TweenService:GetValue(a, stil, richtung)
			for _, z in ziele do
				pcall(function()
					local x = mische(z.von, z.nach, w, a)
					if z.eig == "MaxVisibleGraphemes" then
						x = math.floor(x + 0.5) -- Schreibmaschine: ganze Zeichen
					end
					(z.inst :: any)[z.eig] = x
				end)
			end
			return a >= 1
		end, sofort, t0)
	end

	A.partikel = function(s)
		local o = objekt(s.objekt)
		if o == nil then
			return
		end
		local liste = o:GetDescendants()
		table.insert(liste, o)
		for _, d in liste do
			if d:IsA("ParticleEmitter") then
				if s.an ~= nil then
					d.Enabled = s.an
				end
				if s.stoss then
					d:Emit(s.stoss)
				end
			elseif s.an ~= nil and (d:IsA("Fire") or d:IsA("Smoke") or d:IsA("Sparkles")) then
				(d :: any).Enabled = s.an
			end
		end
	end

	-- name = Voreinstellung (alles neu), ohne name nur die werte (z. B. { ClockTime = 15 } beim Schnitt, dauer = 0)
	A.lichtstimmung = function(s, _t0, sofort)
		Licht.setze(s.name, s.werte, if sofort then 0 else (s.dauer or 1))
	end

	-- Spiegel von setze: die Regie (Server) setzt die Figur um, beim Spieler käme das erst ein, zwei
	-- Bilder nach dem Schnitt an. Hier wird sie im selben Bild umgesetzt – genau wie die Regie es tut.
	A.setze = function(s)
		local f = Hilfen.figur(szene, s.figur)
		local w = if f then Hilfen.wurzel(f) else nil
		local p = Hilfen.marker(szene, s.punkt)
		local fuss = if f then f:GetAttribute("Regie_Fuss") else nil
		if f and w and p and type(fuss) == "number" and w.Anchored then
			Hilfen.stelle(f, w, fuss, Hilfen.boden(p), p.CFrame.LookVector)
		end
	end

	-- Schritt ausführen (t0 = Szenenzeit des Schritts; sofort = für "vorher")
	function fx.ausfuehren(s: any, t0: number, sofort: boolean)
		local aktion = A[s.was]
		if aktion == nil then
			return
		end
		local ok, err = pcall(aktion, s, t0, sofort)
		if not ok then
			warn(string.format("[Effekte] %s bei t = %.2f ging schief: %s", tostring(s.was), t0, tostring(err)))
		end
	end

	-- Jedes Bild: laufende Effekte auf Zeit t bringen
	function fx.aktualisieren(t: number)
		for i = #laufend, 1, -1 do
			local e = laufend[i]
			if aktuell[e.kanal] ~= e.f then
				table.remove(laufend, i) -- von einem neueren Effekt abgelöst
				continue
			end
			local ok, fertig = pcall(e.f, t)
			if not ok then
				warn("[Effekte] " .. e.kanal .. ": " .. tostring(fertig))
			end
			if not ok or fertig then
				table.remove(laufend, i)
				if aktuell[e.kanal] == e.f then
					aktuell[e.kanal] = nil
				end
			end
		end
	end

	return fx
end

return Effekte
```

### 3.5 ReplicatedStorage.Baukasten.Werkzeug (ModuleScript, 582 Zeilen)

```lua
-- ReplicatedStorage.Baukasten.Werkzeug (ModuleScript) – Baukasten 1.0
-- Helfer für den Bau im Bearbeiten-Modus (execute_luau mit datamodel_type "Edit"), z. B.:
--   local K = Instance.new("Folder")
--   for _, m in game:GetService("ReplicatedStorage"):WaitForChild("Baukasten"):GetChildren() do
--   	if m:IsA("ModuleScript") then m:Clone().Parent = K end
--   end
--   local W = require(K:WaitForChild("Werkzeug"))
--   W.neueSzene("006"); return W.pruefe("006")
-- (Kopien der Module sorgen dafür, dass immer der aktuelle Quelltext geladen wird; ohne die
-- Animationen, die sonst bei jedem Aufruf mitkopiert und im Speicher behalten würden.)
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local StarterGui = game:GetService("StarterGui")
local Players = game:GetService("Players")
local Baukasten = script.Parent -- Nachbar-Module über script.Parent: so lädt auch eine Kopie des Ordners frisch
local Hilfen = require(Baukasten:WaitForChild("Hilfen"))
local Drehbuch = require(Baukasten:WaitForChild("Drehbuch"))

local W = {}

local function ordnerIn(parent: Instance, name: string): Instance
	local f = parent:FindFirstChild(name)
	if f == nil then
		f = Instance.new("Folder")
		f.Name = name
		f.Parent = parent
	end
	return f :: Instance
end

local function nummer(nr: any): string
	local nnn = Hilfen.nummer(nr)
	if nnn == nil then
		error("Szenen-Nummer von 0 bis 999 erwartet, z. B. \"006\"", 3)
	end
	return nnn
end

-- Ordner Workspace.Szenen.NNN mit Set, Figuren, Kameras, Punkte, Effekte (legt Fehlendes an)
function W.neueSzene(nr: any): Instance
	local nnn = nummer(nr)
	local szene = ordnerIn(ordnerIn(workspace, "Szenen"), nnn)
	for _, name in { "Set", "Figuren", "Kameras", "Punkte", "Effekte" } do
		ordnerIn(szene, name)
	end
	ordnerIn(ReplicatedStorage, "Drehbuecher")
	return szene
end

-- Objekt der Szene über seinen Pfad holen (z. B. "Set.Kabine.Anzeige"); Fehler, wenn es fehlt
function W.objekt(nr: any, pfad: string): Instance
	local o = Hilfen.finde(W.neueSzene(nr), pfad)
	if o == nil then
		error("Objekt fehlt: Workspace.Szenen." .. nummer(nr) .. "." .. pfad, 2)
	end
	return o
end

-- Figur der Szene holen (Model in Figuren); Fehler, wenn sie fehlt
function W.figur(nr: any, name: string): Model
	local m = Hilfen.figur(W.neueSzene(nr), name)
	if m == nil then
		error("Figur fehlt: " .. name .. " (Ordner Figuren der Szene " .. nummer(nr) .. ")", 2)
	end
	return m
end

-- Ursprung der Szene (X = Nummer × 1000): alles der Szene liegt höchstens ±450 Studs davon entfernt
function W.ursprung(nr: any): CFrame
	return Hilfen.ursprung(nummer(nr))
end

-- Marker anlegen oder verschieben: "K01" … (Kamera: CFrame = Kamerabild, Blick = LookVector)
-- oder "P_NAME" (Punkt). fov optional (Attribut FOV am Kamera-Marker).
function W.marker(nr: any, name: string, cf: CFrame, fov: number?): Part
	local szene = W.neueSzene(nr)
	local istPunkt = string.sub(name, 1, 2) == "P_"
	if not istPunkt and not string.match(name, "^K%d%d$") then
		error("Marker heißen K01, K02 … oder P_NAME", 2)
	end
	local ordner = szene:FindFirstChild(if istPunkt then "Punkte" else "Kameras") :: Instance
	local alt = ordner:FindFirstChild(name)
	local p: Part = if alt and alt:IsA("Part") then alt else Instance.new("Part")
	p.Name = name
	p.Anchored = true
	p.CanCollide = false
	p.CanTouch = false
	p.CanQuery = false
	p.CastShadow = false
	p.Transparency = 1
	p.Size = if istPunkt then Vector3.new(2, 0.2, 2) else Vector3.new(1, 1, 1)
	p.CFrame = cf
	if fov then
		p:SetAttribute("FOV", fov)
	end
	p.Parent = ordner
	return p
end

-- Punkt P_NAME auf den Boden legen; blick = Blickrichtung einer Figur, die dort steht
function W.punkt(nr: any, name: string, boden: Vector3, blick: Vector3?): Part
	local pos = boden + Vector3.new(0, 0.1, 0)
	return W.marker(nr, name, CFrame.lookAt(pos, pos + Hilfen.flach(blick or Vector3.new(0, 0, -1))))
end

-- Kamera-Marker auf ein Ziel ausrichten:
--   o.ziel      = Figur ("MAX"), Punkt ("P_BANK") oder Vector3
--   o.winkel    = 0 von vorne (Standard), 90 von links, -90 von rechts (aus Sicht des Ziels), 180 von hinten
--   o.abstand   = Studs (Standard 6); bei fov 50 sichtbar ≈ 0,93 × abstand hoch und 0,52 × abstand breit:
--                 Nah (Kopf + Schultern) 3–4, Halbnah (ab Hüfte) 4–5, ganze Figur 6–7, Totale 9–16
--   o.hoehe     = Kamera höher (+) oder tiefer (–) als der Zielpunkt (Standard 0 = Augenhöhe)
--   o.zielhoehe = Zielpunkt höher/tiefer (Figur: Kopfmitte; Punkt: 3 Studs über dem Boden)
--   o.bildhoehe = wo der Zielpunkt im Bild steht, von oben (Standard 0.4 – sicher im Band 15–65 %)
--   o.fov       = Bildwinkel senkrecht (Standard 50)
--   o.seitlich  = Kamera seitlich versetzen (Studs, + = nach rechts), z. B. über die Schulter
--   o.vorne     = Blickrichtung des Ziels, nur nötig, wenn ziel ein Vector3 ist
function W.kameraAuf(nr: any, name: string, o: { [string]: any }): Part
	local szene = W.neueSzene(nr)
	local ziel: Vector3
	local vorne: Vector3
	if typeof(o.ziel) == "Vector3" then
		ziel, vorne = o.ziel, o.vorne or Vector3.new(0, 0, 1)
	else
		local fig = Hilfen.figur(szene, o.ziel)
		local p = Hilfen.marker(szene, o.ziel)
		if fig then
			local kopf = fig:FindFirstChild("Head")
			ziel = if kopf and kopf:IsA("BasePart") then kopf.Position else fig:GetPivot().Position
			vorne = fig:GetPivot().LookVector
		elseif p then
			ziel = Hilfen.boden(p) + Vector3.new(0, 3, 0)
			vorne = p.CFrame.LookVector
		else
			error("Ziel nicht gefunden: " .. tostring(o.ziel), 2)
		end
	end
	ziel += Vector3.new(0, o.zielhoehe or 0, 0)
	local richtung = CFrame.Angles(0, math.rad(o.winkel or 0), 0) * Hilfen.flach(vorne)
	local pos = ziel + richtung * (o.abstand or 6) + Vector3.new(0, o.hoehe or 0, 0)
	local fov = o.fov or 50
	local cf = CFrame.lookAt(pos, ziel)
	if o.seitlich then
		cf *= CFrame.new(o.seitlich, 0, 0)
	end
	-- nach unten neigen, damit der Zielpunkt bei bildhoehe (von oben) steht statt in der Mitte
	local neigung = math.atan((0.5 - (o.bildhoehe or 0.4)) * 2 * math.tan(math.rad(fov) / 2))
	cf *= CFrame.Angles(-neigung, 0, 0)
	return W.marker(nr, name, cf, fov)
end

-- Neu erzeugte Figur (z. B. von generate_avatar) in die Szene holen: umbenennen (ICH, MAX …),
-- nach Figuren legen, Namensschild aus, Animator sicherstellen, auf einen Punkt stellen.
function W.besetze(nr: any, model: Model, id: string, punktName: string?): Model
	local szene = W.neueSzene(nr)
	model.Name = id
	model.Parent = szene:FindFirstChild("Figuren")
	if punktName then
		W.stelleAuf(nr, id, punktName)
	end
	return model
end

-- Figur auf einen Punkt stellen (Füße auf dem Boden, Blick wie der Punkt)
function W.stelleAuf(nr: any, figurName: string, punktName: string): Model
	local szene = W.neueSzene(nr)
	local m = Hilfen.figur(szene, figurName)
	local p = Hilfen.marker(szene, punktName)
	if m == nil or p == nil then
		error("Figur oder Punkt fehlt: " .. figurName .. " / " .. punktName, 2)
	end
	local hum = m:FindFirstChildOfClass("Humanoid")
	local wurzel = Hilfen.wurzel(m)
	if hum == nil or wurzel == nil then
		error(figurName .. " hat keinen Humanoid oder kein HumanoidRootPart", 2)
	end
	hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None
	hum.HealthDisplayType = Enum.HumanoidHealthDisplayType.AlwaysOff
	if hum:FindFirstChildOfClass("Animator") == nil then
		Instance.new("Animator").Parent = hum
	end
	wurzel.Anchored = true
	Hilfen.stelle(m, wurzel, Hilfen.fussHoehe(m, wurzel), Hilfen.boden(p), p.CFrame.LookVector)
	return m
end

-- Figur kopieren (z. B. GEIST1 aus DU) und optional auf einen Punkt stellen
function W.klone(nr: any, figurName: string, neuName: string, punktName: string?): Model
	local szene = W.neueSzene(nr)
	local m = Hilfen.figur(szene, figurName)
	if m == nil then
		error("Figur fehlt: " .. figurName, 2)
	end
	local alt = Hilfen.figur(szene, neuName)
	if alt then
		alt:Destroy()
	end
	local kopie = m:Clone()
	kopie.Name = neuName
	kopie.Parent = m.Parent
	if punktName then
		W.stelleAuf(nr, neuName, punktName)
	end
	return kopie
end

-- Eigenen Roblox-Avatar als Figur einsetzen (nur auf ausdrücklichen Wunsch – er ist dann im
-- öffentlichen Video zu sehen). userId = die Zahl aus dem Profil-Link roblox.com/users/<Zahl>/profile.
-- Immer als R15, damit die Animationen passen. Klappt das im Bearbeiten-Modus nicht: generate_avatar.
function W.eigenerAvatar(nr: any, userId: number, id: string, punktName: string?): Model
	local beschreibung: HumanoidDescription
	local ok, err = pcall(function()
		beschreibung = Players:GetHumanoidDescriptionFromUserIdAsync(userId)
	end)
	if not ok then
		error("Avatar-Beschreibung nicht ladbar: " .. tostring(err), 2)
	end
	local model: Model
	ok, err = pcall(function()
		model = Players:CreateHumanoidModelFromDescriptionAsync(beschreibung, Enum.HumanoidRigType.R15)
	end)
	if not ok then
		error("Avatar-Modell nicht erzeugbar (im Bearbeiten-Modus?): " .. tostring(err), 2)
	end
	return W.besetze(nr, model, id, punktName)
end

-- Chip (Text-Schild im Raum, BillboardGui): über dem Kopf einer Figur oder an einem Teil.
-- Aufbau: BillboardGui <name> -> Frame "Chip" (Farbe, runde Ecken) -> TextLabel "Text".
-- Im Drehbuch: { was = "pop", objekt = "Figuren.DU.Head.<name>" } blendet ihn mit Hüpfer ein.
--   o.farbe = Hintergrund (Standard Sicherheitsgelb), o.textfarbe (Standard schwarz),
--   o.breite/o.hoehe = Größe in Studs (Standard 5 × 1.2), o.ueber = Studs über dem Anker
--   (Standard: 3.2 über einem Head, sonst 0), o.vorne = true: nie von Wänden verdeckt (AlwaysOnTop)
function W.chip(anker: Instance, name: string, text: string, o: { [string]: any }?): BillboardGui
	local opt = o or {}
	local teil: Instance? = anker
	if anker:IsA("Model") then
		teil = anker:FindFirstChild("Head") or anker.PrimaryPart or anker:FindFirstChildWhichIsA("BasePart", true)
	end
	if teil == nil or not teil:IsA("BasePart") then
		error("W.chip: kein Teil zum Anhängen in " .. anker:GetFullName(), 2)
	end
	local istKopf = teil.Name == "Head"
	local alt = teil:FindFirstChild(name)
	local bb: BillboardGui = if alt and alt:IsA("BillboardGui") then alt else Instance.new("BillboardGui")
	bb.Name = name
	bb.Size = UDim2.fromScale(opt.breite or 5, opt.hoehe or 1.2) -- Skala = Studs
	bb.StudsOffsetWorldSpace = Vector3.new(0, opt.ueber or (if istKopf then 3.2 else 0), 0)
	bb.LightInfluence = 0
	bb.AlwaysOnTop = opt.vorne == true
	bb.MaxDistance = 1000
	bb.Parent = teil
	local altChip = bb:FindFirstChild("Chip")
	local f: Frame = if altChip and altChip:IsA("Frame") then altChip else Instance.new("Frame")
	f.Name = "Chip"
	f.Size = UDim2.fromScale(1, 1)
	f.BackgroundColor3 = Hilfen.farbe(opt.farbe, Color3.fromRGB(255, 212, 0)) :: Color3
	f.BorderSizePixel = 0
	f.Parent = bb
	if f:FindFirstChildOfClass("UICorner") == nil then
		local ecke = Instance.new("UICorner")
		ecke.CornerRadius = UDim.new(0.25, 0)
		ecke.Parent = f
	end
	local altText = f:FindFirstChild("Text")
	local t: TextLabel = if altText and altText:IsA("TextLabel") then altText else Instance.new("TextLabel")
	t.Name = "Text"
	t.AnchorPoint = Vector2.new(0.5, 0.5)
	t.Position = UDim2.fromScale(0.5, 0.5)
	t.Size = UDim2.fromScale(0.92, 0.8)
	t.BackgroundTransparency = 1
	t.TextScaled = true
	t.Font = Enum.Font.FredokaOne
	t.TextColor3 = Hilfen.farbe(opt.textfarbe, Color3.new(0, 0, 0)) :: Color3
	t.Text = text
	t.Parent = f
	return bb
end

-- Schild auf einer Fläche eines Teils (SurfaceGui, TextLabel heißt "Text").
-- o.seite = "Front" (Standard), "Back", "Top" …; o.farbe = Textfarbe; o.hintergrund = Color3 oder nil (durchsichtig)
function W.schild(teil: BasePart, name: string, text: string, o: { [string]: any }?): SurfaceGui
	local opt = o or {}
	local alt = teil:FindFirstChild(name)
	local sg: SurfaceGui = if alt and alt:IsA("SurfaceGui") then alt else Instance.new("SurfaceGui")
	sg.Name = name
	sg.Face = (Enum.NormalId :: any)[opt.seite or "Front"]
	sg.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	sg.PixelsPerStud = 50
	sg.LightInfluence = opt.licht or 0
	sg.Parent = teil
	local altText = sg:FindFirstChild("Text")
	local t: TextLabel = if altText and altText:IsA("TextLabel") then altText else Instance.new("TextLabel")
	t.Name = "Text"
	t.Size = UDim2.fromScale(1, 1)
	t.BackgroundColor3 = opt.hintergrund or Color3.new(1, 1, 1)
	t.BackgroundTransparency = if opt.hintergrund then 0 else 1
	t.TextScaled = true
	t.Font = opt.schrift or Enum.Font.FredokaOne
	t.TextColor3 = opt.farbe or Color3.new(0.1, 0.1, 0.1)
	t.Text = text
	t.Parent = sg
	return sg
end

-- Bearbeiten-Ansicht auf einen Kamera-Marker stellen (danach screen_capture)
function W.zeigeKamera(nr: any, name: string): string
	local szene = W.neueSzene(nr)
	local p = Hilfen.marker(szene, name)
	if p == nil then
		error("Kamera-Marker fehlt: " .. name, 2)
	end
	local cam = workspace.CurrentCamera
	cam.CFrame = p.CFrame
	cam.FieldOfView = tonumber(p:GetAttribute("FOV")) or 70
	return string.format("Ansicht = %s (FOV %d). Jetzt screen_capture.", name, cam.FieldOfView)
end

-- 9:16-Vorschau im Bearbeiten-Modus (StarterGui): dunkelt alles außerhalb ab und zeigt die
-- Bereiche für Hook-Text (oben 15 %) und Untertitel (66–98 %). Vor Play wieder ausschalten!
function W.vorschau(an: boolean): string
	local alt = StarterGui:FindFirstChild("Regie_Vorschau")
	if alt then
		alt:Destroy()
	end
	if not an then
		return "Vorschau aus"
	end
	local sg = Instance.new("ScreenGui")
	sg.Name = "Regie_Vorschau"
	sg.IgnoreGuiInset = true
	sg.ScreenInsets = Enum.ScreenInsets.None
	sg.DisplayOrder = 999
	local streifen = Instance.new("Frame")
	streifen.Name = "Streifen"
	streifen.AnchorPoint = Vector2.new(0.5, 0.5)
	streifen.Position = UDim2.fromScale(0.5, 0.5)
	streifen.Size = UDim2.fromScale(1, 1)
	streifen.BackgroundTransparency = 1
	streifen.Parent = sg
	local seite = Instance.new("UIAspectRatioConstraint")
	seite.AspectRatio = 9 / 16
	seite.AspectType = Enum.AspectType.FitWithinMaxSize
	seite.DominantAxis = Enum.DominantAxis.Height
	seite.Parent = streifen
	local function feld(anker: Vector2, pos: UDim2, groesse: UDim2, farbe: Color3, durch: number, text: string?)
		local f = Instance.new("Frame")
		f.AnchorPoint = anker
		f.Position = pos
		f.Size = groesse
		f.BackgroundColor3 = farbe
		f.BackgroundTransparency = durch
		f.BorderSizePixel = 0
		f.Parent = streifen
		if text then
			local t = Instance.new("TextLabel")
			t.BackgroundTransparency = 1
			t.Size = UDim2.fromScale(1, 1)
			t.Font = Enum.Font.SourceSansBold
			t.TextSize = 18
			t.TextColor3 = Color3.new(1, 1, 1)
			t.Text = text
			t.Parent = f
		end
	end
	local schwarz = Color3.new(0, 0, 0)
	feld(Vector2.new(1, 0.5), UDim2.fromScale(0, 0.5), UDim2.fromScale(40, 40), schwarz, 0.35) -- links
	feld(Vector2.new(0, 0.5), UDim2.fromScale(1, 0.5), UDim2.fromScale(40, 40), schwarz, 0.35) -- rechts
	feld(Vector2.new(0.5, 1), UDim2.fromScale(0.5, 0), UDim2.fromScale(1, 40), schwarz, 0.35) -- oben
	feld(Vector2.new(0.5, 0), UDim2.fromScale(0.5, 1), UDim2.fromScale(1, 40), schwarz, 0.35) -- unten
	feld(Vector2.zero, UDim2.fromScale(0, 0), UDim2.fromScale(1, 0.15), Color3.fromRGB(255, 150, 0), 0.7, "Hook-Text (0–3 s)")
	feld(Vector2.zero, UDim2.fromScale(0, 0.66), UDim2.fromScale(1, 0.32), Color3.fromRGB(0, 140, 255), 0.7, "Untertitel")
	sg.Parent = StarterGui
	return "Vorschau an – vor Play mit W.vorschau(false) ausschalten"
end

-- Testmodus: die Szene hält bei t = sekunden an (nil = aus). Während Play weiterschalten mit
-- execute_luau (Server): workspace:SetAttribute("TestHalt", 5.5) – nur größere Werte; nil = bis zum Ende.
-- Hilfslinien (Hook- und Untertitel-Bereich) im Play-Bild: W.linien(true)
function W.halt(sekunden: number?): string
	workspace:SetAttribute("TestHalt", sekunden)
	return if sekunden then "TestHalt = " .. sekunden .. " s (vor der Aufnahme W.aufraeumen())" else "TestHalt aus"
end

function W.linien(an: boolean): string
	workspace:SetAttribute("TestLinien", if an then true else nil)
	return if an then "TestLinien an (vor der Aufnahme W.aufraeumen())" else "TestLinien aus"
end

-- Alles entfernen, was nicht in die Aufnahme gehört
function W.aufraeumen(): string
	for _, a in { "TestHalt", "TestLinien", "SzenenStart", "SzenenPause", "RegieFehler", "RegieStatus", "KameraZeit", "KameraStatus" } do
		workspace:SetAttribute(a, nil)
	end
	W.vorschau(false)
	workspace.CurrentCamera.FieldOfView = 70
	return "aufgeräumt"
end

-- Prüft Ort, Baukasten, Szene und Drehbuch. Gibt einen Bericht zurück (und druckt ihn).
function W.pruefe(nr: any): string
	local nnn = nummer(nr)
	local zeilen: { string } = {}
	local nF, nH = 0, 0
	local function F(t: string)
		nF += 1
		table.insert(zeilen, "FEHLER: " .. t)
	end
	local function H(t: string)
		nH += 1
		table.insert(zeilen, "HINWEIS: " .. t)
	end
	local function bericht(): string
		table.insert(zeilen, 1, string.format("Prüfung Szene %s (Baukasten %s): %d Fehler, %d Hinweise", nnn, Hilfen.VERSION, nF, nH))
		local text = table.concat(zeilen, "\n")
		print(text)
		return text
	end

	-- Ort
	if Players.CharacterAutoLoads then
		F("Players.CharacterAutoLoads ist an – ausschalten.")
	end
	if workspace.StreamingEnabled then
		F("Workspace.StreamingEnabled ist an – ausschalten.")
	end
	if workspace:FindFirstChild("Baseplate") then
		H("Workspace.Baseplate liegt noch da – nach ServerStorage.Vorlage verschieben.")
	end
	if StarterGui:FindFirstChild("Regie_Vorschau") then
		F("Vorschau-Rahmen in StarterGui – W.vorschau(false).")
	end
	for _, a in { "TestHalt", "TestLinien" } do
		if workspace:GetAttribute(a) ~= nil then
			F("Workspace-Attribut " .. a .. " ist gesetzt – vor der Aufnahme W.aufraeumen().")
		end
	end
	for _, a in { "SzenenStart", "SzenenPause", "RegieFehler", "RegieStatus", "KameraZeit", "KameraStatus" } do
		workspace:SetAttribute(a, nil) -- Reste aus Versuchen
	end
	local aktiv = Hilfen.nummer(workspace:GetAttribute("AktiveSzene"))
	if aktiv ~= nnn then
		H("AktiveSzene ist " .. tostring(aktiv) .. " – zum Testen/Aufnehmen auf \"" .. nnn .. "\" stellen.")
	end
	for _, pfad in { "ServerScriptService.Regie", "StarterPlayer.StarterPlayerScripts.Kamera", "ReplicatedStorage.Baukasten.Hilfen",
		"ReplicatedStorage.Baukasten.Drehbuch", "ReplicatedStorage.Baukasten.Licht", "ReplicatedStorage.Baukasten.Effekte",
		"ReplicatedStorage.Baukasten.Werkzeug" } do
		if Hilfen.finde(game, pfad) == nil then
			F(pfad .. " fehlt.")
		end
	end
	local regie, kam = Hilfen.finde(game, "ServerScriptService.Regie"), Hilfen.finde(game, "StarterPlayer.StarterPlayerScripts.Kamera")
	if regie and regie.ClassName ~= "Script" then
		F("ServerScriptService.Regie muss ein Script sein (ist " .. regie.ClassName .. ").")
	end
	if kam and kam.ClassName ~= "LocalScript" then
		F("StarterPlayerScripts.Kamera muss ein LocalScript sein (ist " .. kam.ClassName .. ").")
	end
	local anims = Hilfen.finde(ReplicatedStorage, "Baukasten.Animationen")
	for _, name in { "Gehen", "Stehen" } do
		if anims == nil or anims:FindFirstChild(name) == nil then
			H("Animation „" .. name .. "“ fehlt in Baukasten.Animationen (Standard-Animationen eintragen).")
		end
	end

	-- Szene
	local szene = Hilfen.finde(workspace, "Szenen." .. nnn)
	if szene == nil then
		F("Workspace.Szenen." .. nnn .. " fehlt.")
		return bericht()
	end
	for _, name in { "Set", "Figuren", "Kameras", "Punkte" } do
		if szene:FindFirstChild(name) == nil then
			F("Ordner " .. name .. " fehlt in der Szene.")
		end
	end
	for _, ordnerName in { "Kameras", "Punkte" } do
		local ordner = szene:FindFirstChild(ordnerName)
		for _, m in (if ordner then ordner:GetChildren() else {}) do
			if not m:IsA("BasePart") then
				F(ordnerName .. "." .. m.Name .. " ist kein Part.")
			elseif m.Transparency < 1 or m.CanCollide or not m.Anchored then
				F(ordnerName .. "." .. m.Name .. " muss unsichtbar, verankert und ohne Kollision sein.")
			end
			if ordnerName == "Kameras" and not string.match(m.Name, "^K%d%d$") then
				H("Kameras." .. m.Name .. ": Kamera-Marker heißen K01, K02 …")
			elseif ordnerName == "Punkte" and string.sub(m.Name, 1, 2) ~= "P_" then
				H("Punkte." .. m.Name .. ": Punkte heißen P_…")
			end
		end
	end
	local figuren = szene:FindFirstChild("Figuren")
	local anzahl = 0
	for _, m in (if figuren then figuren:GetChildren() else {}) do
		anzahl += 1
		if m.Name ~= string.upper(m.Name) then
			H("Figuren." .. m.Name .. ": Namen in GROSSBUCHSTABEN wie im Plan (ICH, MAX …).")
		end
		local hum = m:FindFirstChildOfClass("Humanoid")
		if not m:IsA("Model") or hum == nil or Hilfen.wurzel(m :: Model) == nil then
			F("Figuren." .. m.Name .. " ist kein Modell mit Humanoid und HumanoidRootPart.")
		elseif hum.DisplayDistanceType ~= Enum.HumanoidDisplayDistanceType.None then
			hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None -- Namensschild aus
		end
	end
	if anzahl > 12 then
		H(anzahl .. " Figuren – höchstens 12 pro Einstellung.")
	end
	local x0 = (tonumber(nnn) or 0) * 1000
	local weit, skripte, klappe, aehnlich, toene = 0, {}, {}, {}, 0
	local function farbeTesten(d: Instance, c: Color3, gross: boolean)
		local m = Hilfen.magenta(c)
		if m == "klappe" and gross then
			table.insert(klappe, d:GetFullName())
		elseif m then
			table.insert(aehnlich, d:GetFullName())
		end
	end
	for _, d in szene:GetDescendants() do
		if d:IsA("BasePart") then
			if math.abs(d.Position.X - x0) > 450 or math.abs(d.Position.Z) > 450 then
				weit += 1
			end
			local s = d.Size
			if d.Transparency < 0.8 then
				farbeTesten(d, d.Color, math.max(s.X * s.Y, s.Y * s.Z, s.X * s.Z) >= 1)
			end
		elseif d:IsA("LuaSourceContainer") then
			table.insert(skripte, d:GetFullName())
		elseif d:IsA("Sound") then
			toene += 1
		elseif d:IsA("GuiObject") and d.BackgroundTransparency < 0.8 then
			farbeTesten(d, d.BackgroundColor3, true)
		elseif d:IsA("Highlight") then
			farbeTesten(d, d.FillColor, true)
		elseif d:IsA("Light") then
			farbeTesten(d, d.Color, true)
		end
	end
	if weit > 0 then
		H(weit .. " Teile liegen mehr als 450 Studs vom Ursprung (X = " .. x0 .. ") entfernt – Szenen dürfen sich nicht überschneiden.")
	end
	for _, n in skripte do
		F("Skript in der Szene (aus einem Modell?) – löschen: " .. n)
	end
	if toene > 0 then
		H(toene .. " Sound-Objekte in der Szene – Szenen sind stumm, bitte löschen.")
	end
	for _, n in klappe do
		F("Magenta-Fläche (verwechselbar mit der Klappe) – umfärben: " .. n)
	end
	for _, n in aehnlich do
		H("Pink-/lilafarben – große Flächen vermeiden: " .. n)
	end

	-- Drehbuch (frische Kopie laden, damit Änderungen sicher ankommen)
	local modul = Hilfen.finde(ReplicatedStorage, "Drehbuecher." .. nnn)
	if modul == nil or not modul:IsA("ModuleScript") then
		F("ReplicatedStorage.Drehbuecher." .. nnn .. " (ModuleScript) fehlt.")
		return bericht()
	end
	local kopie = modul:Clone()
	local ok, db = pcall(require, kopie)
	kopie:Destroy()
	if not ok then
		ok, db = pcall(require, modul)
	end
	if not ok then
		F("Drehbuch lädt nicht: " .. tostring(db))
		return bericht()
	end
	local plan = Drehbuch.pruefen(db, szene, nil)
	for _, t in plan.fehler do
		F("Drehbuch: " .. t)
	end
	for _, t in plan.hinweise do
		H("Drehbuch: " .. t)
	end
	table.insert(zeilen, string.format("Drehbuch: %d Schritte, %d Einstellungen (%d Kamera-Schritte), laenge %.2f s, Endklappe bei %.2f s.",
		#plan.schritte, plan.einstellungen, plan.kameras, plan.laenge, plan.ende))
	return bericht()
end

return W
```

### 3.6 ServerScriptService.Regie (Script, 550 Zeilen)

```lua
-- ServerScriptService.Regie (Script) – Baukasten 1.0
-- Server-Teil der Szene: Uhr, Licht-Grundstimmung und Figuren (setzen, gehen, Animationen, schauen).
-- Bild, Kamera, Klappen und alle Bild-Effekte macht das LocalScript StarterPlayerScripts.Kamera.
-- Ablauf: Szene aus Workspace-Attribut "AktiveSzene" vorbereiten -> auf die Kamera warten
-- -> "vorher" anwenden -> Workspace-Attribut "SzenenStart" (Serverzeit von t = 0) setzen
-- -> Figuren-Schritte zur richtigen Zeit ausführen. Status steht im Workspace-Attribut
-- "RegieStatus" (Vorbereitung, wartet auf Kamera, läuft, Testhalt, fertig, Testende, Fehler).
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ServerStorage = game:GetService("ServerStorage")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")
local Lighting = game:GetService("Lighting")

local Baukasten = ReplicatedStorage:WaitForChild("Baukasten")
local Hilfen = require(Baukasten:WaitForChild("Hilfen"))
local Drehbuch = require(Baukasten:WaitForChild("Drehbuch"))
local Licht = require(Baukasten:WaitForChild("Licht"))

local VORLAUF = 2.0 -- Sekunden zwischen „Kamera bereit“ und t = 0 (so lange steht die Startklappe mindestens)

local function log(text: string)
	print("[Regie] " .. text)
end

local function hinweis(text: string)
	warn("[Regie] " .. text)
end

local function abbruch(text: string)
	warn("[Regie] FEHLER: " .. text)
	workspace:SetAttribute("RegieStatus", "Fehler")
	workspace:SetAttribute("RegieFehler", text)
end

workspace:SetAttribute("SzenenStart", nil)
workspace:SetAttribute("SzenenPause", nil)
workspace:SetAttribute("RegieFehler", nil)
workspace:SetAttribute("RegieStatus", "Vorbereitung")

-- Die Kamera (Client) meldet sich hierüber, sobald sie die Startklappe zeigt und alles geladen hat
local alt = ReplicatedStorage:FindFirstChild("RegieBereit")
if alt then
	alt:Destroy()
end
local bereitEvent = Instance.new("RemoteEvent")
bereitEvent.Name = "RegieBereit"
local kameraBereit = false
bereitEvent.OnServerEvent:Connect(function()
	kameraBereit = true
end)
bereitEvent.Parent = ReplicatedStorage

type Figur = {
	name: string,
	model: Model,
	hum: Humanoid,
	wurzel: BasePart,
	animator: Animator,
	fuss: number,
	versatz: CFrame,
	spuren: { [string]: AnimationTrack },
	ruhe: AnimationTrack?,
	unterwegs: boolean,
}

local function hauptteil()
	-- 1) Szene und Drehbuch finden -------------------------------------------
	local nnn = Hilfen.nummer(workspace:GetAttribute("AktiveSzene"))
	if nnn == nil then
		return abbruch('Workspace-Attribut "AktiveSzene" fehlt oder ist keine Nummer (z. B. "006").')
	end
	if workspace.StreamingEnabled then
		return abbruch("Workspace.StreamingEnabled ist an – im Bearbeiten-Modus ausschalten (sonst fehlen Teile der Szene).")
	end
	local szenen = workspace:FindFirstChild("Szenen")
	local szene = szenen and szenen:FindFirstChild(nnn)
	if szenen == nil or szene == nil then
		return abbruch("Szene fehlt: Workspace.Szenen." .. nnn)
	end
	local modul = Hilfen.finde(ReplicatedStorage, "Drehbuecher." .. nnn)
	if modul == nil or not modul:IsA("ModuleScript") then
		return abbruch("Drehbuch fehlt: ReplicatedStorage.Drehbuecher." .. nnn .. " (ModuleScript)")
	end
	local geladen, db = pcall(require, modul)
	if not geladen then
		return abbruch("Drehbuch " .. nnn .. " hat einen Fehler: " .. tostring(db))
	end
	local plan = Drehbuch.pruefen(db, szene, "server")
	for _, h in plan.hinweise do
		hinweis("Hinweis: " .. h)
	end
	if not plan.ok then
		return abbruch(table.concat(plan.fehler, " | "))
	end

	-- 2) Andere Szenen wegräumen (nur in diesem Testlauf – die Datei bleibt unverändert)
	local lager = Instance.new("Folder")
	lager.Name = "Regie_Lager"
	lager.Parent = ServerStorage
	for _, andere in szenen:GetChildren() do
		if andere ~= szene then
			andere.Parent = lager
		end
	end

	-- 3) Licht ----------------------------------------------------------------
	Licht.setze(db.licht or "Neutral", db.lichtwerte, 0)
	if db.unschaerfe ~= true then
		for _, e in Lighting:GetChildren() do
			if e:IsA("DepthOfFieldEffect") or e:IsA("BlurEffect") then
				e.Enabled = false -- Schärfe für gut lesbare Bilder
			end
		end
	end

	-- 4) Figuren vorbereiten --------------------------------------------------
	local figuren: { [string]: Figur } = {}
	local ordner = szene:FindFirstChild("Figuren")
	for _, m in (if ordner then ordner:GetChildren() else {}) do
		if not m:IsA("Model") then
			continue
		end
		local hum = m:FindFirstChildOfClass("Humanoid")
		local wurzel = Hilfen.wurzel(m)
		if hum == nil or wurzel == nil then
			hinweis("Figur " .. m.Name .. " hat keinen Humanoid oder kein HumanoidRootPart – wird nicht gesteuert.")
			continue
		end
		-- Skripte der Figur (z. B. ein eigenes Animate) abschalten: die Regie steuert alles
		for _, d in m:GetDescendants() do
			if d:IsA("BaseScript") then
				d.Enabled = false
			end
		end
		hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None -- keine Namen über den Köpfen
		hum.HealthDisplayType = Enum.HumanoidHealthDisplayType.AlwaysOff
		hum.BreakJointsOnDeath = false
		hum.RequiresNeck = false
		for _, zustand in { Enum.HumanoidStateType.FallingDown, Enum.HumanoidStateType.Ragdoll, Enum.HumanoidStateType.Dead } do
			hum:SetStateEnabled(zustand, false)
		end
		local animator = hum:FindFirstChildOfClass("Animator")
		if animator == nil then
			animator = Instance.new("Animator")
			animator.Parent = hum
		end
		local a = animator :: Animator
		pcall(function()
			a.PreferLodEnabled = false -- immer flüssig animieren
		end)
		for _, spur in a:GetPlayingAnimationTracks() do
			spur:Stop(0)
		end
		-- Wurzel verankert; Körperteile, Accessoires und angeschweißte Requisiten (z. B. Handy per
		-- WeldConstraint an der Hand) beweglich – Animationen bewegen die Gelenke, Requisiten gehen mit
		for _, teil in m:GetDescendants() do
			if teil:IsA("BasePart") then
				if teil == wurzel then
					teil.Anchored = true
				elseif teil.Parent == m or (teil.Parent and teil.Parent:IsA("Accessory")) or #teil:GetJoints() > 0 then
					teil.Anchored = false
				end
			end
		end
		figuren[m.Name] = {
			name = m.Name, model = m, hum = hum, wurzel = wurzel, animator = a,
			fuss = Hilfen.fussHoehe(m, wurzel), versatz = wurzel.CFrame:ToObjectSpace(m:GetPivot()),
			spuren = {}, ruhe = nil, unterwegs = false,
		}
		m:SetAttribute("Regie_Fuss", figuren[m.Name].fuss) -- für den setze-Spiegel der Kamera
	end

	-- Animationen: Spur je Figur und Animation (einmal laden, dann wiederverwenden)
	local gemeldet: { [string]: boolean } = {}
	local function spurFuer(f: Figur, ref: any): AnimationTrack?
		local schluessel = if typeof(ref) == "Instance" then ref:GetFullName() else tostring(ref)
		local spur = f.spuren[schluessel]
		if spur then
			return spur
		end
		local anim, grund = Hilfen.animation(ref)
		if anim == nil then
			if not gemeldet[schluessel] then
				gemeldet[schluessel] = true
				hinweis(tostring(grund))
			end
			return nil
		end
		local ok, neu = pcall(function()
			return f.animator:LoadAnimation(anim)
		end)
		if not ok or neu == nil then
			hinweis(f.name .. ": Animation " .. schluessel .. " lädt nicht (" .. tostring(neu) .. ")")
			return nil
		end
		f.spuren[schluessel] = neu
		return neu
	end

	local zuLaden: { AnimationTrack } = {}
	local function vormerken(name: any, ref: any)
		local f = figuren[name]
		local spur = f and spurFuer(f, ref)
		if spur then
			table.insert(zuLaden, spur)
		end
	end
	for _, liste in { plan.vorher, plan.schritte } do
		for _, e in liste do
			if e.s.was == "animation" or (e.s.was == "stopp" and e.s.anim ~= nil) then
				vormerken(e.s.figur, e.s.anim)
			elseif e.s.was == "gehe" then
				vormerken(e.s.figur, e.s.anim or "Gehen")
			end
		end
	end
	if db.ruhe ~= false then
		for _, f in figuren do
			local spur = spurFuer(f, "Stehen")
			if spur then
				spur.Looped = true
				spur.Priority = Enum.AnimationPriority.Idle
				f.ruhe = spur
				table.insert(zuLaden, spur)
			end
		end
	end
	local frist = os.clock() + 8
	while os.clock() < frist do
		local alle = true
		for _, spur in zuLaden do
			if spur.Length <= 0 then
				alle = false
				break
			end
		end
		if alle then
			break
		end
		task.wait(0.1)
	end
	for _, spur in zuLaden do
		if spur.Length <= 0 then
			hinweis("Animation lädt nicht (Länge 0 – fremde Animation ohne Rechte?): " .. tostring(spur.Animation and spur.Animation.AnimationId))
		end
	end
	for _, f in figuren do
		local ruhe = f.ruhe
		if ruhe then
			ruhe:Play(0)
			if ruhe.Length > 0 then
				ruhe.TimePosition = math.random() * ruhe.Length -- nicht alle im Gleichtakt
			end
		end
	end

	local function drehe(f: Figur, richtung: Vector3, dauer: number)
		if not f.wurzel.Anchored then
			return
		end
		local start = f.wurzel.CFrame
		local pos = start.Position
		local ziel = CFrame.lookAt(pos, pos + Hilfen.flach(richtung, start.LookVector))
		if dauer <= 0 then
			f.model:PivotTo(ziel * f.versatz)
			return
		end
		local t0 = os.clock()
		repeat
			local a = math.min((os.clock() - t0) / dauer, 1)
			local cf = start:Lerp(ziel, TweenService:GetValue(a, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut))
			f.model:PivotTo(cf * f.versatz)
			if a < 1 then
				RunService.Heartbeat:Wait()
			end
		until a >= 1
	end

	-- Laufende Aktions-Animationen einer Figur beenden (die Ruhe-Animation läuft weiter)
	local function stoppeAktionen(f: Figur, blend: number, ausser: AnimationTrack?)
		for _, spur in f.spuren do
			if spur ~= f.ruhe and spur ~= ausser and spur.IsPlaying then
				spur:Stop(blend)
			end
		end
	end

	-- 5) Aktionen der Figuren --------------------------------------------------------
	-- Jede bekommt den Schritt s und sofort (true in "vorher": ohne Dauer, sofort fertig).
	-- Eine neue Animation (oder gehe) beendet gehaltene/laufende Aktionen – außer mit mischen = true.
	local aktionen: { [string]: (any, boolean) -> () } = {}

	aktionen.setze = function(s, _sofort)
		local f, p = figuren[s.figur], Hilfen.marker(szene, s.punkt)
		if f and p then
			local war = f.wurzel.Anchored
			f.wurzel.Anchored = true
			Hilfen.stelle(f.model, f.wurzel, f.fuss, Hilfen.boden(p), p.CFrame.LookVector)
			f.wurzel.Anchored = war
		end
	end

	aktionen.gehe = function(s, sofort)
		local f = figuren[s.figur]
		if f == nil then
			return
		end
		local punkte: { BasePart } = {}
		for _, n in (if type(s.punkte) == "table" then s.punkte else { s.punkt }) do
			local p = Hilfen.marker(szene, n)
			if p then
				table.insert(punkte, p)
			end
		end
		local letzter = punkte[#punkte]
		if letzter == nil then
			return
		end
		if sofort then
			Hilfen.stelle(f.model, f.wurzel, f.fuss, Hilfen.boden(letzter), letzter.CFrame.LookVector)
			return
		end
		if f.unterwegs then
			hinweis(f.name .. " ist noch unterwegs – zwei gehe-Schritte überschneiden sich.")
		end
		f.unterwegs = true
		local tempo = s.tempo or 8
		local spur = spurFuer(f, s.anim or "Gehen")
		if s.mischen ~= true then
			stoppeAktionen(f, 0.25, spur)
		end
		if spur then
			spur.Looped = true
			spur.Priority = Enum.AnimationPriority.Movement
			spur:Play(0.25, 1, s.animtempo or math.clamp(tempo / 12, 0.5, 1.5))
		end
		if s.art == "gleiten" then
			-- verankert und gleichmäßig: exaktes Timing, keine Physik
			for _, p in punkte do
				local von = f.wurzel.Position
				local ziel = Hilfen.boden(p) + Vector3.new(0, f.fuss, 0)
				local weg = ziel - von
				local dauer = Vector3.new(weg.X, 0, weg.Z).Magnitude / tempo
				local blick = Hilfen.flach(weg, f.wurzel.CFrame.LookVector)
				local t0 = os.clock()
				repeat
					local a = if dauer > 0 then math.min((os.clock() - t0) / dauer, 1) else 1
					local pos = von:Lerp(ziel, a)
					f.model:PivotTo(CFrame.lookAt(pos, pos + blick) * f.versatz)
					if a < 1 then
						RunService.Heartbeat:Wait()
					end
				until a >= 1
			end
		else
			-- Humanoid:MoveTo – natürliche Schritte; braucht Boden unter den Füßen
			f.wurzel.Anchored = false
			pcall(function()
				f.wurzel:SetNetworkOwner(nil)
			end)
			f.hum.WalkSpeed = tempo
			for _, p in punkte do
				local ziel = Hilfen.boden(p)
				local rest = Vector3.new(ziel.X - f.wurzel.Position.X, 0, ziel.Z - f.wurzel.Position.Z).Magnitude
				local bisSpaetestens = os.clock() + rest / tempo + 2
				local erreicht = false
				while not erreicht and os.clock() < bisSpaetestens do
					f.hum:MoveTo(ziel)
					local fertig = false
					local verbindung = f.hum.MoveToFinished:Connect(function(ok)
						fertig = true
						erreicht = ok
					end)
					local bis = math.min(bisSpaetestens, os.clock() + 6) -- MoveTo gibt nach 8 s auf
					while not fertig and os.clock() < bis do
						RunService.Heartbeat:Wait()
					end
					verbindung:Disconnect()
				end
				if not erreicht then
					hinweis(string.format("%s hat %s nicht rechtzeitig erreicht – wird hingestellt.", f.name, p.Name))
					f.wurzel.Anchored = true
					Hilfen.stelle(f.model, f.wurzel, f.fuss, ziel, f.wurzel.CFrame.LookVector)
					f.wurzel.Anchored = false
				end
			end
			f.wurzel.Anchored = true
		end
		if spur then
			spur:Stop(0.25)
		end
		if s.ausrichten ~= false then
			drehe(f, letzter.CFrame.LookVector, 0.35)
		end
		f.unterwegs = false
	end

	aktionen.animation = function(s, sofort)
		local f = figuren[s.figur]
		local spur = f and spurFuer(f, s.anim)
		if spur == nil then
			return
		end
		local blend = if sofort then 0 else (s.ueberblend or 0.2)
		if s.mischen ~= true and f then
			stoppeAktionen(f, blend, spur)
		end
		spur.Looped = s.schleife == true
		spur.Priority = Enum.AnimationPriority.Action
		spur:Play(blend, 1, s.tempo or 1)
		if s.halten and not spur.Looped then
			task.spawn(function() -- kurz vor dem Ende anhalten: letzte Pose bleibt stehen
				while spur.IsPlaying and (spur.Length <= 0 or spur.TimePosition < spur.Length - 0.08) do
					RunService.Heartbeat:Wait()
				end
				if spur.IsPlaying then
					spur:AdjustSpeed(0)
				end
			end)
		end
		if s.dauer then
			task.delay(s.dauer, function()
				if spur.IsPlaying then
					spur:Stop(s.ueberblend or 0.2)
				end
			end)
		end
	end

	aktionen.stopp = function(s, sofort)
		local f = figuren[s.figur]
		if f == nil then
			return
		end
		local blend = if sofort then 0 else (s.ueberblend or 0.2)
		if s.anim ~= nil then
			local spur = spurFuer(f, s.anim)
			if spur then
				spur:Stop(blend)
			end
		else
			stoppeAktionen(f, blend, nil)
		end
	end

	aktionen.schaue = function(s, sofort)
		local f = figuren[s.figur]
		if f == nil then
			return
		end
		local andere = figuren[s.ziel]
		local p = Hilfen.marker(szene, s.ziel)
		local zielPos = if andere then andere.wurzel.Position elseif p then p.Position else nil
		if zielPos == nil then
			return
		end
		if f.unterwegs then
			hinweis(f.name .. " ist unterwegs – schaue wird übersprungen.")
			return
		end
		drehe(f, zielPos - f.wurzel.Position, if sofort then 0 else (s.dauer or 0.35))
	end

	local function ausfuehren(e: any, sofort: boolean)
		local aktion = aktionen[e.s.was]
		if aktion == nil then
			return
		end
		local ok, err = pcall(aktion, e.s, sofort)
		if not ok then
			hinweis(string.format("Schritt %s bei t = %.2f ging schief: %s", e.s.was, e.t, tostring(err)))
		end
	end

	-- 6) Auf die Kamera warten, Anfangszustand, Start ------------------------------------
	workspace:SetAttribute("RegieStatus", "wartet auf Kamera")
	local bisKamera = os.clock() + 30
	while not kameraBereit and os.clock() < bisKamera do
		task.wait(0.05)
	end
	if not kameraBereit then
		hinweis("Keine Kamera gemeldet (mit Play starten, nicht mit Run) – die Szene startet trotzdem.")
	end
	for _, e in plan.vorher do
		if e.seite == "server" then
			ausfuehren(e, true)
		end
	end

	-- Uhr der Szene: t = Sekunden nach der Startklappe. Testmodus: Workspace-Attribut "TestHalt"
	-- (Zahl) hält die Uhr bei dieser Zeit an; ein größerer Wert lässt sie bis dorthin weiterlaufen,
	-- TestHalt = nil bis zum Ende. Die Kamera rechnet mit SzenenStart/SzenenPause genauso.
	local uhrStart = workspace:GetServerTimeNow() + VORLAUF -- Serverzeit von t = 0
	local uhrPause: number? = nil -- angehaltene Szenenzeit
	local test = false
	local function jetzt(): number
		return uhrPause or (workspace:GetServerTimeNow() - uhrStart)
	end
	workspace:SetAttribute("SzenenPause", nil)
	workspace:SetAttribute("SzenenStart", uhrStart)
	workspace:SetAttribute("RegieStatus", "läuft")
	log(string.format("Szene %s: t = 0 in %.1f s, Endklappe bei t = %.2f s (%d Schritte).", nnn, VORLAUF, plan.ende, #plan.schritte))

	local uhr = RunService.Heartbeat:Connect(function()
		local halt = tonumber(workspace:GetAttribute("TestHalt"))
		if (halt or workspace:GetAttribute("TestLinien") == true) and not test then
			test = true
			hinweis("TESTMODUS (TestHalt/TestLinien) – so eine Aufnahme nicht verwenden.")
		end
		local pause = uhrPause
		if pause == nil then
			local t = jetzt()
			if halt and t >= halt then
				pause = if t - halt < 0.25 then halt else t
				uhrPause = pause
				workspace:SetAttribute("SzenenPause", pause)
				workspace:SetAttribute("RegieStatus", "Testhalt")
				log(string.format("TESTHALT bei t = %.2f s (weiter: TestHalt größer setzen oder entfernen)", pause))
			end
		elseif halt == nil or halt > pause then
			uhrStart = workspace:GetServerTimeNow() - pause
			uhrPause = nil
			workspace:SetAttribute("SzenenStart", uhrStart) -- zuerst den neuen Start, dann die Pause lösen
			workspace:SetAttribute("SzenenPause", nil)
			workspace:SetAttribute("RegieStatus", "läuft")
		end
	end)

	for _, e in plan.schritte do
		if e.seite ~= "server" then
			continue
		end
		while jetzt() < e.t do
			RunService.Heartbeat:Wait()
		end
		task.spawn(ausfuehren, e, false)
	end
	while jetzt() < plan.ende + Drehbuch.ENDKLAPPE do
		RunService.Heartbeat:Wait()
	end
	uhr:Disconnect()
	workspace:SetAttribute("RegieStatus", if test then "Testende" else "fertig")
	log("Szene " .. nnn .. (if test then " – Testlauf beendet." else " fertig."))
	return
end

local ok, err = pcall(hauptteil)
if not ok then
	abbruch("Regie-Skript: " .. tostring(err))
end
```

### 3.7 StarterPlayer.StarterPlayerScripts.Kamera (LocalScript, 502 Zeilen)

```lua
-- StarterPlayer.StarterPlayerScripts.Kamera (LocalScript) – Baukasten 1.0
-- Bild-Teil der Szene (läuft beim Spieler, also genau im aufgenommenen Bild):
--   Startklappe (ganzes Bild exakt RGB 255/0/255, kein Text) bis t = 0,
--   9:16-Balken, Kamera-Schnitte/-Fahrten, Blenden, Wackeln, alle Bild-Effekte (Modul Effekte),
--   Endklappe (1,5 s Magenta) und danach schwarzes Bild „FERTIG – Aufnahme stoppen“.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local StarterGui = game:GetService("StarterGui")
local TweenService = game:GetService("TweenService")
local UserInputService = game:GetService("UserInputService")
local ContentProvider = game:GetService("ContentProvider")

local MAGENTA = Color3.fromRGB(255, 0, 255) -- exakt so lassen: daran erkennt die Pipeline die Klappen
local SCHWARZ = Color3.new(0, 0, 0)
local spieler = Players.LocalPlayer

-- 1) Sofort: Bildschirm-GUI mit der Startklappe ---------------------------------------
local gui = Instance.new("ScreenGui")
gui.Name = "Regie_Bild"
gui.IgnoreGuiInset = true
gui.ScreenInsets = Enum.ScreenInsets.None -- wirklich das ganze Bild, auch unter der Leiste oben
gui.ResetOnSpawn = false
gui.DisplayOrder = 1000
gui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling

local function flaeche(name: string, farbe: Color3, z: number): Frame
	local f = Instance.new("Frame")
	f.Name = name
	f.BackgroundColor3 = farbe
	f.BackgroundTransparency = 0
	f.BorderSizePixel = 0
	f.Position = UDim2.fromScale(0, 0)
	f.Size = UDim2.fromScale(1, 1)
	f.ZIndex = z
	f.Parent = gui
	return f
end

local function schrift(parent: Instance, name: string, groesse: number, farbe: Color3, z: number): TextLabel
	local t = Instance.new("TextLabel")
	t.Name = name
	t.BackgroundTransparency = 1
	t.Font = Enum.Font.SourceSansBold
	t.TextSize = groesse
	t.TextColor3 = farbe
	t.TextWrapped = true
	t.ZIndex = z
	t.Parent = parent
	return t
end

local blende = flaeche("Blende", SCHWARZ, 10)
blende.BackgroundTransparency = 1
local linien = flaeche("TestLinien", SCHWARZ, 15) -- nur mit TestLinien: Hook- und Untertitel-Bereich
linien.BackgroundTransparency = 1
linien.Visible = false
for _, z in { { 0, 0.15, Color3.fromRGB(255, 150, 0), "Hook-Text 0–3 s" }, { 0.66, 0.32, Color3.fromRGB(0, 140, 255), "Untertitel" } } do
	local zone = Instance.new("Frame")
	zone.BackgroundColor3 = z[3]
	zone.BackgroundTransparency = 0.7
	zone.BorderSizePixel = 0
	zone.Position = UDim2.fromScale(0, z[1])
	zone.Size = UDim2.fromScale(1, z[2])
	zone.ZIndex = 16
	zone.Parent = linien
	local t = schrift(zone, "Text", 16, Color3.new(1, 1, 1), 17)
	t.Size = UDim2.fromScale(1, 1)
	t.Text = z[4]
end
local balken: { [string]: Frame } = {}
for _, name in { "Links", "Rechts", "Oben", "Unten" } do
	local b = flaeche("Balken" .. name, SCHWARZ, 20)
	b.Size = UDim2.fromOffset(0, 0)
	b.Visible = false
	balken[name] = b
end
local testText = schrift(gui, "Testmodus", 18, Color3.fromRGB(255, 220, 0), 30)
testText.Position = UDim2.fromOffset(8, 8)
testText.Size = UDim2.fromOffset(280, 80)
testText.TextXAlignment = Enum.TextXAlignment.Left
testText.TextYAlignment = Enum.TextYAlignment.Top
testText.Visible = false
local klappe = flaeche("Klappe", MAGENTA, 100) -- ganzes Bild, ohne Text, ohne Rand
local schluss = flaeche("Schluss", SCHWARZ, 110)
schluss.Visible = false
local schlussText = schrift(schluss, "Text", 24, Color3.new(1, 1, 1), 111)
schlussText.AnchorPoint = Vector2.new(0.5, 0.5)
schlussText.Position = UDim2.fromScale(0.5, 0.5)
schlussText.Size = UDim2.fromScale(0.9, 0.3)
schlussText.Text = "FERTIG – Aufnahme stoppen"

gui.Parent = spieler:WaitForChild("PlayerGui")
print("[Kamera] Startklappe an")
workspace:SetAttribute("KameraStatus", "Startklappe")

-- Roblox-Oberfläche und Mauszeiger ausblenden (nichts davon soll im Video sein)
UserInputService.MouseIconEnabled = false
task.spawn(function()
	for _ = 1, 40 do
		local a = pcall(function()
			StarterGui:SetCoreGuiEnabled(Enum.CoreGuiType.All, false)
		end)
		local b = pcall(function()
			StarterGui:SetCore("TopbarEnabled", false)
		end)
		if a and b then
			break
		end
		task.wait(0.25)
	end
end)

local fehlerGezeigt = false
local function zeigeFehler(text: string)
	if fehlerGezeigt then
		return
	end
	fehlerGezeigt = true
	warn("[Kamera] FEHLER: " .. text)
	workspace:SetAttribute("KameraStatus", "Fehler")
	pcall(function()
		RunService:UnbindFromRenderStep("RegieKamera")
	end)
	klappe.Visible = false -- dunkelrot statt Magenta: so eine Aufnahme ist unbrauchbar
	for _, b in balken do
		b.Visible = false
	end
	schluss.BackgroundColor3 = Color3.fromRGB(90, 0, 0)
	schluss.Visible = true
	schlussText.Text = "FEHLER – nicht aufnehmen. Sag Claude Bescheid:\n" .. text
end

local function regieFehlerPruefen()
	local f = workspace:GetAttribute("RegieFehler")
	if type(f) == "string" and f ~= "" then
		zeigeFehler("Regie: " .. f)
	end
end
workspace:GetAttributeChangedSignal("RegieFehler"):Connect(regieFehlerPruefen)

-- 9:16-Balken: alles außerhalb des mittigen 9:16-Streifens schwarz (Breite = Höhe × 9 / 16)
local function balkenSetzen(sichtbar: boolean)
	local g = gui.AbsoluteSize
	local w, h = g.X, g.Y
	if w <= 0 or h <= 0 then
		local v = workspace.CurrentCamera.ViewportSize
		w, h = v.X, v.Y
	end
	local bw, bh = w, h
	if w / h > 9 / 16 then
		bw = math.floor(h * 9 / 16 + 0.5)
	else
		bh = math.floor(w * 16 / 9 + 0.5)
	end
	local x0 = math.floor((w - bw) / 2)
	local y0 = math.floor((h - bh) / 2)
	balken.Links.Position, balken.Links.Size = UDim2.fromOffset(0, 0), UDim2.fromOffset(x0, h)
	balken.Rechts.Position, balken.Rechts.Size = UDim2.fromOffset(x0 + bw, 0), UDim2.fromOffset(w - x0 - bw, h)
	balken.Oben.Position, balken.Oben.Size = UDim2.fromOffset(0, 0), UDim2.fromOffset(w, y0)
	balken.Unten.Position, balken.Unten.Size = UDim2.fromOffset(0, y0 + bh), UDim2.fromOffset(w, h - y0 - bh)
	for _, b in balken do
		b.Visible = sichtbar
	end
	linien.Position, linien.Size = UDim2.fromOffset(x0, y0), UDim2.fromOffset(bw, bh)
end

-- 2) Szene laden, Drehbuch prüfen, Kamera vorbereiten ----------------------------------
local function hauptteil()
	if not game:IsLoaded() then
		game.Loaded:Wait()
	end
	regieFehlerPruefen()
	local Baukasten = ReplicatedStorage:WaitForChild("Baukasten", 20)
	if Baukasten == nil then
		return zeigeFehler("ReplicatedStorage.Baukasten fehlt.")
	end
	local Hilfen = require(Baukasten:WaitForChild("Hilfen"))
	local Drehbuch = require(Baukasten:WaitForChild("Drehbuch"))
	local Effekte = require(Baukasten:WaitForChild("Effekte"))

	local nnn = Hilfen.nummer(workspace:GetAttribute("AktiveSzene"))
	if nnn == nil then
		return zeigeFehler('Workspace-Attribut "AktiveSzene" fehlt (z. B. "006").')
	end
	local szenen = workspace:WaitForChild("Szenen", 20)
	local szene = szenen and szenen:WaitForChild(nnn, 20)
	local ordner = ReplicatedStorage:WaitForChild("Drehbuecher", 20)
	local modul = ordner and ordner:WaitForChild(nnn, 20)
	if szene == nil or modul == nil or not modul:IsA("ModuleScript") then
		return zeigeFehler("Szene " .. nnn .. " oder ihr Drehbuch fehlt.")
	end
	local geladen, db = pcall(require, modul)
	if not geladen then
		return zeigeFehler("Drehbuch " .. nnn .. ": " .. tostring(db))
	end
	local plan = Drehbuch.pruefen(db, szene, "client")
	if not plan.ok then
		return zeigeFehler(table.concat(plan.fehler, "\n"))
	end

	-- Testmodus (TestHalt / TestLinien): keine Endklappe, Hinweis und Zeit im linken Balken
	local test = false
	local function testPruefen()
		local mitLinien = workspace:GetAttribute("TestLinien") == true
		linien.Visible = mitLinien
		if (workspace:GetAttribute("TestHalt") ~= nil or mitLinien) and not test then
			test = true
			testText.Text = "TESTMODUS – nicht aufnehmen"
			testText.Visible = true
			warn("[Kamera] TESTMODUS – vor der Aufnahme TestHalt/TestLinien entfernen.")
		end
	end
	testPruefen()

	-- Kamera-Einstellungen in Reihenfolge
	local einstellungen = {}
	for _, e in plan.schritte do
		if e.s.was == "kamera" then
			local marker = Hilfen.marker(szene, e.s.ziel) :: BasePart
			local stil, richtung = Hilfen.easing(e.s.stil, e.s.richtung)
			table.insert(einstellungen, {
				t = e.t, bis = e.bis or plan.ende, name = e.s.ziel, cf = marker.CFrame,
				fov = e.s.fov or tonumber(marker:GetAttribute("FOV")) or 70,
				dauer = e.s.dauer or 0, stil = stil, richtung = richtung, schieben = e.s.schieben or 0,
				blick = e.s.blick, blickhoehe = e.s.blickhoehe or 0, folge = e.s.folge,
			})
		end
	end
	local clientSchritte = {}
	local fx = Effekte.neu(szene)
	for _, liste in { plan.vorher, plan.schritte } do
		for _, e in liste do
			if e.seite == "client" then
				fx.merken(e.s.objekt) -- Pfade auflösen, solange noch nichts versteckt ist
			end
		end
	end
	for _, e in plan.schritte do
		if e.seite == "client" or e.s.was == "setze" then -- setze: Spiegel im selben Bild wie der Schnitt
			table.insert(clientSchritte, e)
		end
	end

	-- Inhalte vorladen (Texturen, Meshes, Animationen), höchstens 10 s
	local laden: { Instance } = { szene }
	for _, ref in plan.animationen do
		local anim = Hilfen.animation(ref)
		if anim then
			table.insert(laden, anim)
		end
	end
	local vorgeladen = false
	task.spawn(function()
		pcall(function()
			ContentProvider:PreloadAsync(laden)
		end)
		vorgeladen = true
	end)
	local bisLaden = os.clock() + 10
	while not vorgeladen and os.clock() < bisLaden do
		task.wait(0.1)
	end

	local kamera = workspace.CurrentCamera
	kamera.CameraType = Enum.CameraType.Scriptable
	kamera.CFrame = einstellungen[1].cf
	kamera.FieldOfView = einstellungen[1].fov

	-- Blende (schwarz) und Wackeln
	local deckVon, deckNach, deckT0, deckDauer = 0, 0, 0, 0 -- Deckkraft 0 = klar, 1 = schwarz
	local wackelT0, wackelBis, wackelStaerke = 0, -1, 0
	local function deckkraft(t: number): number
		if deckDauer <= 0 then
			return deckNach
		end
		local a = math.clamp((t - deckT0) / deckDauer, 0, 1)
		return deckVon + (deckNach - deckVon) * a
	end

	-- Anfangszustand aus "vorher" (z. B. Blende aus Schwarz, versteckte Objekte)
	for _, e in plan.vorher do
		if e.s.was == "blende" then
			deckNach = math.clamp(e.s.nach or 1, 0, 1)
			deckDauer = 0
		elseif e.seite == "client" then
			fx.ausfuehren(e.s, 0, true)
		end
	end
	blende.BackgroundTransparency = 1 - deckkraft(0)

	-- 3) Bereit melden und auf t = 0 warten ---------------------------------------------
	local ev = ReplicatedStorage:WaitForChild("RegieBereit", 30)
	if ev == nil or not ev:IsA("RemoteEvent") then
		return zeigeFehler("Die Regie antwortet nicht – fehlt ServerScriptService.Regie?")
	end
	local gemeldet = workspace:GetServerTimeNow()
	ev:FireServer()
	workspace:SetAttribute("KameraStatus", "bereit")
	local start = 0 -- Serverzeit von t = 0 (setzt die Regie; im Testmodus verschiebt sie ihn)
	local bisStart = os.clock() + 45
	while start == 0 do
		local wert = workspace:GetAttribute("SzenenStart")
		if type(wert) == "number" and wert > gemeldet then -- alte Werte ignorieren
			start = wert
		elseif fehlerGezeigt then
			return
		elseif os.clock() > bisStart then
			return zeigeFehler("Die Regie startet die Szene nicht (SzenenStart fehlt).")
		else
			task.wait(0.03)
		end
	end

	-- Szenenzeit wie bei der Regie: läuft ab SzenenStart, steht bei SzenenPause (Testmodus)
	local pauseT: number? = nil
	local startBeiPause = 0
	local function uhr(): number
		local s = workspace:GetAttribute("SzenenStart")
		if type(s) == "number" and s > gemeldet then
			start = s
		end
		local p = workspace:GetAttribute("SzenenPause")
		if type(p) == "number" then
			if pauseT == nil then
				startBeiPause = start
			end
			pauseT = p
		elseif pauseT ~= nil and start ~= startBeiPause then
			pauseT = nil -- die Regie hat den Start verschoben: weiter
		end
		local angehalten = pauseT
		if angehalten then
			return angehalten
		end
		local t = workspace:GetServerTimeNow() - start
		local halt = tonumber(workspace:GetAttribute("TestHalt"))
		if halt and t > halt and t - halt < 0.25 then
			t = halt -- nicht über den Halt hinaus, bis die Pause der Regie ankommt
		end
		return t
	end

	-- 4) Jedes Bild: Phase, Balken, Schritte, Kamera ---------------------------------------
	local aktiv = 0
	local vonCF, vonFOV = kamera.CFrame, kamera.FieldOfView
	local folgeStart: Vector3? = nil
	local naechster = 1
	local letztePhase = ""
	local letzteAnzeige = -1

	local function zielPunkt(name: any): Vector3?
		local f = Hilfen.figur(szene, name)
		if f then
			local kopf = f:FindFirstChild("Head")
			if kopf and kopf:IsA("BasePart") then
				return kopf.Position
			end
			return f:GetPivot().Position
		end
		local p = Hilfen.marker(szene, name)
		return if p then p.Position else nil
	end

	local function kameraBild(t: number): (CFrame, number)
		local k = einstellungen[math.max(aktiv, 1)]
		if aktiv == 0 then
			return k.cf, k.fov
		end
		local cf = k.cf
		if k.folge and folgeStart then
			local jetzt = zielPunkt(k.folge)
			if jetzt then
				cf = cf + (jetzt - folgeStart) -- mitfahren
			end
		end
		if k.schieben ~= 0 then -- langsam heran (positiv) oder zurück (negativ) über die ganze Einstellung
			local a = math.clamp((t - k.t) / math.max(k.bis - k.t, 0.05), 0, 1)
			cf = cf * CFrame.new(0, 0, -k.schieben * a)
		end
		if k.blick then
			local z = zielPunkt(k.blick)
			if z then
				cf = CFrame.lookAt(cf.Position, z + Vector3.new(0, k.blickhoehe, 0))
			end
		end
		local fov = k.fov
		if k.dauer > 0 then -- Kamerafahrt vom letzten Bild hierher
			local a = math.clamp((t - k.t) / k.dauer, 0, 1)
			local w = TweenService:GetValue(a, k.stil, k.richtung)
			cf = vonCF:Lerp(cf, w)
			fov = vonFOV + (fov - vonFOV) * w
		end
		return cf, fov
	end

	local function aktiviere(t: number)
		-- Startbild einer Fahrt = Bild der bisherigen Einstellung in diesem Moment. Stimmt auch, wenn
		-- Schnitt und Fahrt im selben Bild starten („K12 → K13, Push-in“: beide kamera-Schritte mit gleichem t).
		local cf, fov = kameraBild(t)
		aktiv += 1
		local k = einstellungen[aktiv]
		if k == nil then
			return
		end
		vonCF, vonFOV = cf, fov
		folgeStart = if k.folge then zielPunkt(k.folge) else nil
		print(string.format("[Kamera] %6.2f s  %s%s", t, k.name, if k.dauer > 0 then " (Fahrt)" else ""))
	end

	local function ausloesen(e: any)
		local s = e.s
		if s.was == "kamera" then
			aktiviere(e.t)
		elseif s.was == "blende" then
			deckVon, deckNach = deckkraft(e.t), math.clamp(s.nach or 1, 0, 1)
			deckT0, deckDauer = e.t, s.dauer or 0.5
		elseif s.was == "wackeln" then
			wackelT0, wackelBis, wackelStaerke = e.t, e.t + (s.dauer or 0.6), s.staerke or 0.25
		else
			fx.ausfuehren(s, e.t, false)
		end
	end

	local function wackeln(t: number): CFrame
		if t >= wackelBis or wackelBis <= wackelT0 then
			return CFrame.identity
		end
		local s = wackelStaerke * (1 - (t - wackelT0) / (wackelBis - wackelT0))
		local z = t * 23
		return CFrame.new(math.noise(z, 0.1) * s, math.noise(z, 0.5) * s, 0)
			* CFrame.Angles(math.rad(math.noise(z, 0.9) * s * 6), math.rad(math.noise(z, 1.3) * s * 6), 0)
	end

	local function bild()
		testPruefen()
		local t = uhr()
		local phase = Drehbuch.phase(t, plan.ende, test)
		if phase ~= letztePhase then
			letztePhase = phase
			workspace:SetAttribute("KameraStatus", phase)
			if phase == "szene" then
				print(string.format("[Kamera] Startklappe aus – t = 0 (Endklappe bei %.2f s)", plan.ende))
			elseif phase == "endklappe" then
				print("[Kamera] Endklappe an")
			end
		end
		local k = workspace.CurrentCamera
		if k.CameraType ~= Enum.CameraType.Scriptable then
			k.CameraType = Enum.CameraType.Scriptable
		end
		if phase == "fertig" then
			klappe.Visible = false
			balkenSetzen(false)
			schluss.Visible = true
			print("[Kamera] FERTIG – Aufnahme stoppen")
			RunService:UnbindFromRenderStep("RegieKamera")
			return
		end
		if test and t >= plan.ende + Drehbuch.ENDKLAPPE then
			klappe.Visible = false
			balkenSetzen(false)
			schlussText.Text = "TESTMODUS beendet – so eine Aufnahme nicht hochladen"
			schluss.Visible = true
			workspace:SetAttribute("KameraStatus", "Testende")
			print("[Kamera] Testlauf beendet")
			RunService:UnbindFromRenderStep("RegieKamera")
			return
		end
		klappe.Visible = phase == "start" or phase == "endklappe" -- Klappe: ganzes Bild, keine Balken
		balkenSetzen(phase == "szene")
		if test then
			testText.Text = string.format("TESTMODUS – nicht aufnehmen\nt = %.2f s%s", t, if pauseT then " (Halt)" else "")
		end
		while naechster <= #clientSchritte and clientSchritte[naechster].t <= t do
			ausloesen(clientSchritte[naechster])
			naechster += 1
		end
		fx.aktualisieren(t)
		local cf, fov = kameraBild(t)
		k.CFrame = cf * wackeln(t)
		k.FieldOfView = fov
		blende.BackgroundTransparency = 1 - deckkraft(t)
		if math.abs(t - letzteAnzeige) >= 0.1 then
			letzteAnzeige = t
			workspace:SetAttribute("KameraZeit", math.floor(t * 100) / 100)
		end
	end

	RunService:BindToRenderStep("RegieKamera", Enum.RenderPriority.Camera.Value + 1, function()
		local ok, err = pcall(bild)
		if not ok then
			zeigeFehler("Kamera: " .. tostring(err))
		end
	end)
	return
end

local ok, err = pcall(hauptteil)
if not ok then
	zeigeFehler("Kamera-Skript: " .. tostring(err))
end
```

### 3.8 Snippets

Alle mit `execute_luau`; der `datamodel_type` steht in der ersten Zeile. Ausnahme 3.8.7: das ist der
Inhalt eines Drehbuchs (mit `quelltext` schreiben, 2.2 Schritt 4). `installieren`, `einsortieren` und
`kontrolle` immer **unverändert** ausführen.

#### 3.8.1 grundgeruest

```lua
-- Baukasten 1.0 – Grundgerüst (execute_luau, datamodel_type "Edit")
-- Legt Ordner und LEERE Skripte der richtigen Klasse an und stellt den Ort ein.
-- Mehrfach ausführbar: Vorhandenes bleibt, wie es ist.
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ServerScriptService = game:GetService("ServerScriptService")
local ServerStorage = game:GetService("ServerStorage")
local StarterPlayer = game:GetService("StarterPlayer")
local Players = game:GetService("Players")
local Lighting = game:GetService("Lighting")
local TextChatService = game:GetService("TextChatService")

local bericht: { string } = {}
local function hole(parent: Instance, klasse: string, name: string): Instance
	local x = parent:FindFirstChild(name)
	if x and x.ClassName ~= klasse then
		table.insert(bericht, "ersetzt (falsche Klasse " .. x.ClassName .. "): " .. x:GetFullName())
		x:Destroy()
		x = nil
	end
	if x == nil then
		local neu = Instance.new(klasse)
		neu.Name = name
		neu.Parent = parent
		table.insert(bericht, "neu: " .. neu:GetFullName() .. " (" .. klasse .. ")")
		return neu
	end
	return x
end

local baukasten = hole(ReplicatedStorage, "Folder", "Baukasten")
baukasten:SetAttribute("Version", "1.0")
for _, name in { "Hilfen", "Licht", "Drehbuch", "Effekte", "Werkzeug" } do
	hole(baukasten, "ModuleScript", name)
end
hole(baukasten, "Folder", "Animationen")
hole(ReplicatedStorage, "Folder", "Drehbuecher")
hole(ServerScriptService, "Script", "Regie")
hole(StarterPlayer:WaitForChild("StarterPlayerScripts"), "LocalScript", "Kamera")
hole(workspace, "Folder", "Szenen")

-- Ort einstellen
Players.CharacterAutoLoads = false -- keine Spielfigur beim Play
workspace.StreamingEnabled = false -- alle Teile sofort beim Spieler
local function versuche(was: string, f: () -> ())
	local ok, err = pcall(f)
	table.insert(bericht, (if ok then "ok: " else "nicht möglich (egal): ") .. was .. (if ok then "" else " – " .. tostring(err)))
end
versuche("Animationen beim Spieler nicht drosseln", function()
	(workspace :: any).ClientAnimatorThrottling = (Enum :: any).ClientAnimatorThrottlingMode.Disabled
end)
versuche("Licht-Technik Future", function()
	(Lighting :: any).Technology = (Enum :: any).Technology.Future
end)
versuche("Chat-Fenster aus", function()
	local fenster = TextChatService:FindFirstChildOfClass("ChatWindowConfiguration")
	local eingabe = TextChatService:FindFirstChildOfClass("ChatInputBarConfiguration")
	if fenster then
		fenster.Enabled = false
	end
	if eingabe then
		eingabe.Enabled = false
	end
end)

-- Baseplate und SpawnLocation stören (Baseplate reicht bis X = ±1024 in die Szenen hinein)
local vorlage = hole(ServerStorage, "Folder", "Vorlage")
for _, name in { "Baseplate", "SpawnLocation" } do
	local x = workspace:FindFirstChild(name)
	if x then
		x.Parent = vorlage
		table.insert(bericht, "verschoben nach ServerStorage.Vorlage: " .. name)
	end
end

local text = "Grundgerüst fertig:\n" .. table.concat(bericht, "\n")
print(text)
return text
```

#### 3.8.2 installieren (Weg A „Laden“)

```lua
-- Baukasten 1.0 – Installieren, Weg A „Laden“ (execute_luau, datamodel_type "Edit") – unverändert ausführen.
-- Lädt die 7 Quelltexte aus dem öffentlichen GitHub-Repository, prüft jede Datei und schreibt erst dann alle in
-- ihre Skripte (fehlende werden angelegt, falsche Klassen und doppelte ersetzt). Ist HTTP im Ort aus, wird es nur
-- für das Laden eingeschaltet. Animationen, Drehbuecher und Szenen bleiben unberührt. Danach: Snippet kontrolle.
local ADRESSE = "https://raw.githubusercontent.com/aloliolilil3-svg/youtube-agent-skill/main/skills/roblox-szenen/luau/"
local DATEIEN = { -- Datei, Ort, Name, Klasse
	{ "Hilfen.luau", "ReplicatedStorage.Baukasten", "Hilfen", "ModuleScript" },
	{ "Licht.luau", "ReplicatedStorage.Baukasten", "Licht", "ModuleScript" },
	{ "Drehbuch.luau", "ReplicatedStorage.Baukasten", "Drehbuch", "ModuleScript" },
	{ "Effekte.luau", "ReplicatedStorage.Baukasten", "Effekte", "ModuleScript" },
	{ "Werkzeug.luau", "ReplicatedStorage.Baukasten", "Werkzeug", "ModuleScript" },
	{ "Regie.server.luau", "ServerScriptService", "Regie", "Script" },
	{ "Kamera.client.luau", "StarterPlayer.StarterPlayerScripts", "Kamera", "LocalScript" },
}
local Http = game:GetService("HttpService")
local zeilen: { string } = {}

-- 1. HTTP im Ort aus? Dann nur für das Laden einschalten (Schritt 3 stellt es zurück).
local vorher: boolean? = nil
pcall(function()
	vorher = Http.HttpEnabled
end)
local umgeschaltet = false
if vorher == false then
	umgeschaltet = pcall(function()
		Http.HttpEnabled = true
	end)
	table.insert(zeilen, if umgeschaltet then "HTTP war aus – nur zum Laden eingeschaltet." else "HTTP ist aus und lässt sich hier nicht einschalten.")
end

-- 2. Alle Dateien laden und prüfen (Kopfzeile mit Ort, Name, Klasse und Version) – noch nichts ändern
local texte: { string } = {}
local fehlt = 0
for i, d in DATEIEN do
	local ok, ergebnis = pcall(function()
		return Http:GetAsync(ADRESSE .. d[1], true)
	end)
	local kopf = if ok and type(ergebnis) == "string" then string.match(ergebnis, "^[^\n]*") or "" else ""
	if not ok then
		fehlt += 1
		table.insert(zeilen, "LADEN GESCHEITERT: " .. d[1] .. " – " .. tostring(ergebnis))
	elseif string.find(kopf, d[2] .. "." .. d[3] .. " (" .. d[4] .. ")", 1, true) == nil
		or string.find(kopf, "Baukasten 1.0", 1, true) == nil then
		fehlt += 1
		local anfang = string.gsub(string.sub(tostring(ergebnis), 1, 60), "[^%w%p ]", "?")
		table.insert(zeilen, "FALSCHER INHALT: " .. d[1] .. " beginnt mit: " .. anfang)
	else
		texte[i] = ergebnis
	end
end

-- 3. HTTP wieder wie vorher
if umgeschaltet then
	local ok = pcall(function()
		Http.HttpEnabled = false
	end)
	table.insert(zeilen, if ok then "HTTP wieder aus (wie vorher)." else "ACHTUNG: HTTP ließ sich nicht wieder ausschalten.")
end
if fehlt > 0 then
	local text = string.format("NICHTS GEÄNDERT – %d von 7 Dateien nicht geladen.\n", fehlt) .. table.concat(zeilen, "\n")
	print(text)
	return text
end

-- 4. Schreiben und gegenlesen
local function schreibe(skript: Instance, text: string): boolean
	local function stimmt(): boolean
		local ok, gleich = pcall(function()
			return (skript :: any).Source == text
		end)
		return ok and gleich == true
	end
	pcall(function()
		game:GetService("ScriptEditorService"):UpdateSourceAsync(skript :: any, function()
			return text
		end)
	end)
	if not stimmt() then
		pcall(function()
			(skript :: any).Source = text
		end)
	end
	return stimmt()
end
local geschrieben = 0
for i, d in DATEIEN do
	local ok, err = pcall(function()
		local eltern: Instance = game
		for teil in string.gmatch(d[2], "[^%.]+") do
			local kind: Instance? = if eltern == game then game:GetService(teil) else eltern:FindFirstChild(teil)
			if kind == nil and teil == "Baukasten" then
				local ordner = Instance.new("Folder")
				ordner.Name = teil
				ordner.Parent = eltern
				kind = ordner
			end
			if kind == nil then
				error("fehlt: " .. teil)
			end
			eltern = kind
		end
		local skript: Instance? = nil
		for _, x in eltern:GetChildren() do
			if x.Name == d[3] then
				if skript == nil and x.ClassName == d[4] then
					skript = x
				else
					table.insert(zeilen, "entfernt (" .. (if x.ClassName == d[4] then "doppelt" else "Klasse " .. x.ClassName) .. "): " .. x:GetFullName())
					x:Destroy()
				end
			end
		end
		if skript == nil then
			local neu = Instance.new(d[4])
			neu.Name = d[3]
			neu.Parent = eltern
			skript = neu
		end
		local s = skript :: Instance
		if not schreibe(s, texte[i]) then
			error("Quelltext ließ sich nicht setzen")
		end
		local _, n = string.gsub(texte[i], "\n", "\n")
		table.insert(zeilen, string.format("ok: %s (%s, %d Zeilen)", s:GetFullName(), d[4], n))
	end)
	if ok then
		geschrieben += 1
	else
		table.insert(zeilen, "FEHLER: " .. d[2] .. "." .. d[3] .. " – " .. tostring(err))
	end
end
if geschrieben == #DATEIEN then
	local baukasten = game:GetService("ReplicatedStorage"):FindFirstChild("Baukasten")
	if baukasten then
		baukasten:SetAttribute("Version", "1.0")
	end
end
local text = (if geschrieben == #DATEIEN
	then "Installiert (Weg A): 7 von 7 Skripten geladen und geschrieben. Jetzt Snippet kontrolle."
	else string.format("FEHLER: nur %d von 7 Skripten geschrieben – weiter mit Weg B.", geschrieben))
	.. "\n" .. table.concat(zeilen, "\n")
print(text)
return text
```

#### 3.8.3 einsortieren (Weg B „Datei“)

```lua
-- Baukasten 1.0 – Einsortieren, Weg B „Datei“ (execute_luau, datamodel_type "Edit") – unverändert ausführen.
-- Nach „Insert from File…“ mit Baukasten.rbxmx: Nimmt die 7 Skripte aus dem Ordner „Baukasten-Paket“ (egal, wo er
-- liegt), ersetzt damit nur die gleichnamigen alten, setzt die Version und löscht das Paket (auch doppelt
-- eingefügte). Animationen, Drehbuecher und Szenen bleiben unberührt. Danach: Snippet kontrolle.
local PAKET = "Baukasten-Paket"
local TEILE = { -- Ordner im Paket, Ort, Name, Klasse
	{ "Baukasten", "ReplicatedStorage.Baukasten", "Hilfen", "ModuleScript" },
	{ "Baukasten", "ReplicatedStorage.Baukasten", "Licht", "ModuleScript" },
	{ "Baukasten", "ReplicatedStorage.Baukasten", "Drehbuch", "ModuleScript" },
	{ "Baukasten", "ReplicatedStorage.Baukasten", "Effekte", "ModuleScript" },
	{ "Baukasten", "ReplicatedStorage.Baukasten", "Werkzeug", "ModuleScript" },
	{ "", "ServerScriptService", "Regie", "Script" },
	{ "", "StarterPlayer.StarterPlayerScripts", "Kamera", "LocalScript" },
}
local zeilen: { string } = {}

-- 1. Alle eingefügten Pakete finden (meist im Workspace)
local pakete: { Instance } = {}
for _, dienst in { "Workspace", "ReplicatedStorage", "ServerStorage", "ServerScriptService", "StarterPlayer", "StarterGui", "StarterPack", "Lighting" } do
	pcall(function()
		for _, x in game:GetService(dienst):GetDescendants() do
			if x.Name == PAKET then
				table.insert(pakete, x)
			end
		end
	end)
end
if #pakete == 0 then
	local text = "KEIN PAKET: Ordner „" .. PAKET .. "“ nicht gefunden – nichts geändert. Hat der Nutzer die Datei eingefügt?"
	print(text)
	return text
end

-- 2. Das erste vollständige Paket nehmen
local function teil(p: Instance, d: { string }): Instance?
	local ordner = if d[1] == "" then p else p:FindFirstChild(d[1])
	local x = if ordner then ordner:FindFirstChild(d[3]) else nil
	return if x and x.ClassName == d[4] then x else nil
end
local paket: Instance? = nil
local fehlend: { string } = {}
for _, p in pakete do
	local fehlt: { string } = {}
	for _, d in TEILE do
		if teil(p, d) == nil then
			table.insert(fehlt, d[3] .. " (" .. d[4] .. ")")
		end
	end
	if #fehlt == 0 then
		paket = p
		break
	elseif #fehlend == 0 then
		fehlend = fehlt
	end
end

-- 3. Einsetzen: gleichnamige alte Skripte entfernen, die neuen an ihren Ort schieben
local eingesetzt = 0
if paket then
	for _, d in TEILE do
		local ok, err = pcall(function()
			local neu = teil(paket :: Instance, d) :: Instance
			local eltern: Instance = game
			for name in string.gmatch(d[2], "[^%.]+") do
				local kind: Instance? = if eltern == game then game:GetService(name) else eltern:FindFirstChild(name)
				if kind == nil and name == "Baukasten" then
					local ordner = Instance.new("Folder")
					ordner.Name = name
					ordner.Parent = eltern
					kind = ordner
				end
				if kind == nil then
					error("fehlt: " .. name)
				end
				eltern = kind
			end
			local alte = 0
			for _, x in eltern:GetChildren() do
				if x.Name == d[3] then
					x:Destroy()
					alte += 1
				end
			end
			neu.Parent = eltern
			table.insert(zeilen, "ok: " .. neu:GetFullName() .. " (" .. d[4] .. ")" .. (if alte > 0 then " – altes ersetzt" else " – neu"))
		end)
		if ok then
			eingesetzt += 1
		else
			table.insert(zeilen, "FEHLER: " .. d[3] .. " – " .. tostring(err))
		end
	end
	if eingesetzt == #TEILE then
		local baukasten = game:GetService("ReplicatedStorage"):FindFirstChild("Baukasten")
		if baukasten then
			baukasten:SetAttribute("Version", "1.0")
		end
	end
end

-- 4. Alle Pakete löschen (ein Skript, das im Workspace liegen bleibt, liefe beim Play mit)
local geloescht = 0
for _, p in pakete do
	if pcall(function()
		p:Destroy()
	end) then
		geloescht += 1
	end
end
local text: string
if paket == nil then
	text = "PAKET UNVOLLSTÄNDIG – nichts geändert. Es fehlt: " .. table.concat(fehlend, ", ")
elseif eingesetzt == #TEILE then
	text = "Eingesetzt (Weg B): 7 von 7 Skripten. Jetzt Snippet kontrolle."
else
	text = string.format("FEHLER: nur %d von 7 Skripten eingesetzt.", eingesetzt)
end
text ..= string.format("\n%d von %d Paket(en) gelöscht.", geloescht, #pakete)
if #zeilen > 0 then
	text ..= "\n" .. table.concat(zeilen, "\n")
end
print(text)
return text
```

#### 3.8.4 quelltext (Weg C „Abtippen“, auch für Drehbücher)

```lua
-- Quelltext in ein Skript schreiben (execute_luau, datamodel_type "Edit")
-- Oben drei Werte anpassen, zwischen [===[ und ]===] den kompletten Quelltext einfügen.
-- Legt das Skript an, falls es fehlt (bei falscher Klasse wird es ersetzt).
local KLASSE = "ModuleScript" -- "Script" (Regie), "LocalScript" (Kamera), sonst "ModuleScript"
local ELTERN = game:GetService("ReplicatedStorage"):WaitForChild("Drehbuecher") -- z. B. …:WaitForChild("Baukasten")
local NAME = "000"
local QUELLE = [===[
return { platzhalter = true }
]===]

local ziel = ELTERN:FindFirstChild(NAME)
if ziel and ziel.ClassName ~= KLASSE then
	ziel:Destroy()
	ziel = nil
end
if ziel == nil then
	local neu = Instance.new(KLASSE)
	neu.Name = NAME
	neu.Parent = ELTERN
	ziel = neu
end
local skript = ziel :: Instance
local ok = pcall(function()
	game:GetService("ScriptEditorService"):UpdateSourceAsync(skript :: any, function()
		return QUELLE
	end)
end)
if not ok then
	(skript :: any).Source = QUELLE
end
local _, zeilen = string.gsub((skript :: any).Source, "\n", "\n")
return string.format("%s (%s): %d Zeilen geschrieben", skript:GetFullName(), skript.ClassName, zeilen + 1)
```

#### 3.8.5 kontrolle

```lua
-- Baukasten kontrollieren (execute_luau, datamodel_type "Edit"):
-- Klasse, Zeilenzahl und Version jedes Skripts, eine Übersetzungsprobe (Syntaxfehler?) und eine
-- Prüfsumme: Adler-32 über alle Zeichen außer Leerzeichen, Tabs und Zeilenumbrüchen. Weicht sie ab,
-- wurde beim Einfügen etwas verändert (z. B. ein Zeichen vergessen) – dann den Quelltext neu schreiben.
local SOLL = { -- Ort, Name, Klasse, Prüfsumme des Quelltexts aus Teil 3
	{ "ServerScriptService", "Regie", "Script", 865056690 },
	{ "StarterPlayer.StarterPlayerScripts", "Kamera", "LocalScript", 1452903883 },
	{ "ReplicatedStorage.Baukasten", "Hilfen", "ModuleScript", 3408510044 },
	{ "ReplicatedStorage.Baukasten", "Licht", "ModuleScript", 686794955 },
	{ "ReplicatedStorage.Baukasten", "Drehbuch", "ModuleScript", 3380549193 },
	{ "ReplicatedStorage.Baukasten", "Effekte", "ModuleScript", 2650689423 },
	{ "ReplicatedStorage.Baukasten", "Werkzeug", "ModuleScript", 2919846166 },
}
local function pruefsumme(text: string): number
	local a, b = 1, 0
	for i = 1, #text do
		local c = string.byte(text, i)
		if c ~= 32 and c ~= 9 and c ~= 10 and c ~= 13 then
			a = (a + c) % 65521
			b = (b + a) % 65521
		end
	end
	return b * 65536 + a
end
local zeilen: { string } = {}
local fehler = 0
local function schreibe(skript: Instance, text: string): boolean
	if pcall(function()
		(skript :: any).Source = text
	end) then
		return true
	end
	return (pcall(function()
		game:GetService("ScriptEditorService"):UpdateSourceAsync(skript :: any, function()
			return text
		end)
	end))
end
for _, s in SOLL do
	local eltern: Instance? = game
	for teil in string.gmatch(s[1], "[^%.]+") do
		eltern = eltern and eltern:FindFirstChild(teil)
	end
	local skript = eltern and eltern:FindFirstChild(s[2])
	if skript == nil then
		fehler += 1
		table.insert(zeilen, "FEHLT: " .. s[1] .. "." .. s[2])
		continue
	end
	if skript.ClassName ~= s[3] then
		fehler += 1
		table.insert(zeilen, "FALSCHE KLASSE: " .. skript:GetFullName() .. " ist " .. skript.ClassName .. ", soll " .. s[3])
		continue
	end
	local quelle: string = (skript :: any).Source
	local _, n = string.gsub(quelle, "\n", "\n")
	local version = string.find(quelle, "Baukasten 1.0", 1, true) ~= nil
	-- Übersetzungsprobe: Quelltext in eine nie aufgerufene Funktion packen und laden. Lässt sich hier keine
	-- Source setzen (Weg B braucht das nicht), entfällt die Probe – dann entscheidet die Prüfsumme allein.
	local probe = Instance.new("ModuleScript")
	probe.Name = "Probe_" .. s[2]
	probe.Parent = game:GetService("ServerStorage")
	local probeGeht = schreibe(probe, "return function()\n" .. quelle .. "\nend")
	local geladen: boolean, err: any = true, nil
	if probeGeht then
		geladen, err = pcall(require, probe)
	end
	probe:Destroy()
	local summe = pruefsumme(quelle)
	local gleich = summe == s[4]
	local gut = version and geladen and gleich
	if not gut then
		fehler += 1
	end
	table.insert(zeilen, string.format("%s %s: %d Zeilen, %s, %s, %s", if gut then "ok" else "FEHLER",
		skript:GetFullName(), n + 1, if version then "Version 1.0" else "VERSION FEHLT",
		if not probeGeht then "Übersetzungsprobe nicht möglich (Source nicht setzbar)"
			elseif geladen then "übersetzt"
			else "SYNTAXFEHLER: " .. tostring(err),
		if gleich then "Prüfsumme stimmt" else string.format("PRÜFSUMME FALSCH (%d statt %d) – Quelltext neu schreiben", summe, s[4])))
end
local text = (if fehler == 0 then "Baukasten vollständig." else fehler .. " Problem(e):") .. "\n" .. table.concat(zeilen, "\n")
print(text)
return text
```

#### 3.8.6 selbsttest_bauen

```lua
-- Selbsttest-Szene 000 bauen (execute_luau, datamodel_type "Edit") – braucht den installierten Baukasten.
-- Danach das Drehbuch 000 eintragen (Snippet "Quelltext schreiben", NAME = "000") und testen.
-- Werkzeug frisch laden: Kopien der Module (ohne Animationen) umgehen Studios Zwischenspeicher
local K = Instance.new("Folder")
for _, m in game:GetService("ReplicatedStorage"):WaitForChild("Baukasten"):GetChildren() do
	if m:IsA("ModuleScript") then m:Clone().Parent = K end
end
local W = require(K:WaitForChild("Werkzeug"))
local szene = W.neueSzene("000")
local set = szene:FindFirstChild("Set") :: Instance
local effekte = szene:FindFirstChild("Effekte") :: Instance
set:ClearAllChildren()
effekte:ClearAllChildren()
local o = W.ursprung("000")

local function teil(name: string, groesse: Vector3, cf: CFrame, farbe: Color3, material: Enum.Material?, eltern: Instance?): Part
	local p = Instance.new("Part")
	p.Name = name
	p.Anchored = true
	p.Size = groesse
	p.CFrame = o * cf
	p.Color = farbe
	p.Material = material or Enum.Material.SmoothPlastic
	p.Parent = eltern or set
	return p
end

-- Schilder: die Vorderseite (Front) zeigt in Blickrichtung des Teils – hier zur Kamera (+Z)
teil("Boden", Vector3.new(40, 1, 40), CFrame.new(0, -0.5, 0), Color3.fromRGB(110, 115, 120), Enum.Material.Concrete)
teil("Wand", Vector3.new(40, 14, 1), CFrame.new(0, 7, -8), Color3.fromRGB(70, 90, 120))
teil("Kiste", Vector3.new(3, 3, 3), CFrame.new(-1, 1.5, 0), Color3.fromRGB(150, 105, 60), Enum.Material.WoodPlanks)
local tafel = teil("Tafel", Vector3.new(6, 4, 0.4), CFrame.new(-1.5, 4.5, -7.5) * CFrame.Angles(0, math.pi, 0), Color3.fromRGB(35, 60, 45))
W.schild(tafel, "Schild", "Selbsttest", { farbe = Color3.new(1, 1, 1) })
local zaehler = teil("Zaehler", Vector3.new(2.5, 2.5, 0.4), CFrame.new(3, 4.5, -7.5) * CFrame.Angles(0, math.pi, 0), Color3.fromRGB(20, 20, 25))
W.schild(zaehler, "Schild", "3", { farbe = Color3.fromRGB(255, 210, 60) })
local lampe = teil("Lampe", Vector3.new(1.2, 1.2, 1.2), CFrame.new(0, 8.5, -7), Color3.fromRGB(255, 240, 200), Enum.Material.Neon)
local licht = Instance.new("PointLight")
licht.Range = 16
licht.Brightness = 2
licht.Parent = lampe
local funken = teil("Funken", Vector3.new(1, 0.2, 1), CFrame.new(-1, 3.2, 0), Color3.new(0, 0, 0), nil)
funken.Transparency = 1
funken.CanCollide = false
local emitter = Instance.new("ParticleEmitter")
emitter.Enabled = false
emitter.Color = ColorSequence.new(Color3.fromRGB(255, 220, 120))
emitter.Speed = NumberRange.new(4, 8)
emitter.Lifetime = NumberRange.new(0.4, 0.8)
emitter.Parent = funken
local anker = teil("Anker", Vector3.new(1, 1, 1), CFrame.new(0, 8, -5), Color3.new(0, 0, 0), nil, effekte)
anker.Transparency = 1
anker.CanCollide = false
W.chip(anker, "Chip", "SELBSTTEST")

W.kameraAuf("000", "K01", { ziel = o.Position + Vector3.new(0, 4.5, -7.5), vorne = Vector3.new(0, 0, 1), abstand = 16, fov = 50 })
W.kameraAuf("000", "K02", { ziel = o.Position + Vector3.new(3, 4, -7.5), vorne = Vector3.new(0, 0, 1), winkel = 25, abstand = 11, fov = 45 })
W.punkt("000", "P_MITTE", o.Position, Vector3.new(0, 0, -1))
workspace:SetAttribute("AktiveSzene", "000")
return W.pruefe("000")
```

#### 3.8.7 drehbuch_000 (Inhalt für ReplicatedStorage.Drehbuecher.000)

```lua
-- ReplicatedStorage.Drehbuecher["000"] (ModuleScript) – Selbsttest des Baukastens (keine echte Szene)
-- Erwartet: Hinweis „1 Einstellungen (Schnitte) – empfohlen sind 8 bis 16.“ (normal beim Selbsttest).
return {
	szene = "000",
	laenge = 7,
	licht = "Tag",
	ruhe = false, -- keine Figuren
	vorher = {
		{ was = "text", objekt = "Set.Tafel", text = "Selbsttest" },
		{ was = "text", objekt = "Set.Zaehler", text = "3" },
		{ was = "pop", objekt = "Effekte.Anker.Chip", an = false },
	},
	schritte = {
		{ t = 0.0, was = "kamera", ziel = "K01", schieben = 2 },
		{ t = 0.5, was = "pop", objekt = "Effekte.Anker.Chip" },
		{ t = 1.0, was = "text", objekt = "Set.Tafel", text = "Baukasten läuft" },
		{ t = 1.5, was = "bewege", objekt = "Set.Kiste", versatz = { 0, 0, -4 }, drehung = { 0, 45, 0 }, dauer = 1.2 },
		{ t = 2.5, was = "kamera", ziel = "K02", dauer = 0.8, notiz = "Fahrt von K01 nach K02" },
		{ t = 2.5, was = "zaehle", objekt = "Set.Zaehler", von = 3, bis = 0, dauer = 2 },
		{ t = 3.0, was = "flackern", objekt = "Set.Lampe", dauer = 1 },
		{ t = 3.0, was = "leuchten", objekt = "Set.Kiste", farbe = { 46, 204, 113 }, puls = 0.6 },
		{ t = 3.5, was = "wackeln", staerke = 0.3, dauer = 0.5 },
		{ t = 3.5, was = "partikel", objekt = "Set.Funken", stoss = 30 },
		{ t = 4.0, was = "blinken", objekt = "Set.Tafel.Schild", dauer = 1, takt = 0.4 },
		{ t = 4.5, was = "tween", objekt = "Set.Kiste", werte = { Transparency = 0.6 }, dauer = 0.5 },
		{ t = 5.0, was = "blende", nach = 1, dauer = 0.4 },
		{ t = 5.5, was = "blende", nach = 0, dauer = 0.4 },
		{ t = 5.6, was = "leuchten", objekt = "Set.Kiste", an = false },
	},
}
```

#### 3.8.8 animationen_lesen

```lua
-- Standard-Animationen auslesen (execute_luau, datamodel_type "Server", WÄHREND Play läuft)
-- Lädt kurz eine Spielfigur und liest die Animationen aus ihrem Animate-Skript.
-- Ausgabe: fertige Lua-Tabelle zum Einfügen in "Animationen eintragen" (Bearbeiten-Modus).
local Players = game:GetService("Players")
local spieler = Players:GetPlayers()[1]
if spieler == nil then
	return "Kein Spieler – erst Play starten (start_stop_play)."
end
-- Boden und Anker, damit die Figur nicht ins Leere fällt (gilt nur in diesem Play-Lauf)
local boden = Instance.new("Part")
boden.Name = "Regie_Testboden"
boden.Anchored = true
boden.Size = Vector3.new(30, 1, 30)
boden.Position = Vector3.new(0, -0.5, 0)
boden.Parent = workspace
local anker = spieler.CharacterAdded:Connect(function(c)
	local wurzel = c:WaitForChild("HumanoidRootPart", 5)
	if wurzel and wurzel:IsA("BasePart") then
		wurzel.Anchored = true
	end
end)
local ok = pcall(function()
	spieler:LoadCharacterAsync()
end)
if not ok then
	(spieler :: any):LoadCharacter() -- ältere Studio-Versionen
end
local figur = spieler.Character or spieler.CharacterAdded:Wait()
anker:Disconnect()
local bis = os.clock() + 10
while not spieler:HasAppearanceLoaded() and os.clock() < bis do
	task.wait(0.1)
end
local animate = figur:WaitForChild("Animate", 10)
if animate == nil then
	return "Kein Animate-Skript in der Spielfigur gefunden."
end
-- Animate-Eintrag -> Name im Baukasten
local NAMEN = {
	["idle/Animation1"] = "Stehen", ["walk/WalkAnim"] = "Gehen", ["run/RunAnim"] = "Laufen",
	["jump/JumpAnim"] = "Springen", ["sit/SitAnim"] = "Sitzen", ["wave/WaveAnim"] = "Winken",
	["point/PointAnim"] = "Zeigen", ["cheer/CheerAnim"] = "Jubeln", ["laugh/LaughAnim"] = "Lachen",
	["dance/Animation1"] = "Tanzen", ["climb/ClimbAnim"] = "Klettern",
}
local zeilen: { string } = { "local ids = {" }
local rest: { string } = {}
for _, wert in animate:GetChildren() do
	for _, a in wert:GetChildren() do
		if a:IsA("Animation") and a.AnimationId ~= "" then
			local schluessel = wert.Name .. "/" .. a.Name
			local name = NAMEN[schluessel]
			if name then
				table.insert(zeilen, string.format("\t%s = %q, -- %s", name, a.AnimationId, schluessel))
			else
				table.insert(rest, string.format("-- weitere: %s = %q", schluessel, a.AnimationId))
			end
		end
	end
end
table.insert(zeilen, "}")
table.sort(rest)
spieler.Character = nil
figur:Destroy()
boden:Destroy()
local text = table.concat(zeilen, "\n") .. "\n" .. table.concat(rest, "\n")
print(text)
return text
```

#### 3.8.9 animationen_eintragen

```lua
-- Animationen eintragen (execute_luau, datamodel_type "Edit")
-- ids = Tabelle aus "Standard-Animationen auslesen" (oder eigene, z. B. von generate_animation).
-- Legt in ReplicatedStorage.Baukasten.Animationen je Name ein Animation-Objekt an.
local ids = {
	Stehen = "rbxassetid://0", -- Platzhalter: durch die ausgelesenen IDs ersetzen
	Gehen = "rbxassetid://0",
}
local ordner = game:GetService("ReplicatedStorage"):WaitForChild("Baukasten"):WaitForChild("Animationen")
local zeilen: { string } = {}
for name, id in ids do
	if id == "rbxassetid://0" or id == "" then
		table.insert(zeilen, "übersprungen (Platzhalter): " .. name)
		continue
	end
	local alt = ordner:FindFirstChild(name)
	if alt and not alt:IsA("Animation") then
		alt:Destroy()
		alt = nil
	end
	local anim = (alt or Instance.new("Animation")) :: Animation
	anim.Name = name
	anim.AnimationId = id
	anim.Parent = ordner
	table.insert(zeilen, name .. " = " .. id)
end
table.sort(zeilen)
return "Animationen:\n" .. table.concat(zeilen, "\n")
```

#### 3.8.10 animation_uebernehmen

```lua
-- Animation übernehmen (execute_luau, datamodel_type "Edit") – nach generate_animation.
-- QUELLE = Pfad des neuen Objekts (aus dem Ergebnis von generate_animation oder aus der Liste,
-- die dieses Snippet ohne QUELLE ausgibt), NAME = Name im Drehbuch, z. B. "DU_Schreck".
-- Ohne QUELLE: listet alle Animationen im Ort, die noch nicht in Baukasten.Animationen liegen.
local QUELLE: string? = nil -- z. B. "Workspace.Szenen.006.Figuren.DU.AnimSaves.Schreck"
local NAME = "DU_Schreck"

local ordner = game:GetService("ReplicatedStorage"):WaitForChild("Baukasten"):WaitForChild("Animationen")
local function istAnimation(x: Instance): boolean
	return x:IsA("Animation") or x:IsA("AnimationClip")
end

if QUELLE == nil then
	local funde: { string } = {}
	for _, dienst in game:GetChildren() do
		local ok, nachkommen = pcall(function()
			return dienst:GetDescendants()
		end)
		for _, x in (if ok then nachkommen else {}) do
			if istAnimation(x) and not x:IsDescendantOf(ordner) then
				table.insert(funde, x:GetFullName() .. " (" .. x.ClassName .. ")")
			end
		end
	end
	return if #funde == 0 then "Keine neuen Animationen gefunden." else "Gefunden:\n" .. table.concat(funde, "\n")
end

local obj: Instance? = game
for teil in string.gmatch(QUELLE, "[^%.]+") do
	obj = obj and obj:FindFirstChild(teil)
end
if obj == nil then
	return "Nicht gefunden: " .. QUELLE
end
local anim: Instance? = if istAnimation(obj) then obj else nil
if anim == nil then -- z. B. ein Ordner „AnimSaves“: die erste Animation darin nehmen
	for _, x in obj:GetDescendants() do
		if istAnimation(x) then
			anim = x
			break
		end
	end
end
if anim == nil then
	return QUELLE .. " enthält keine Animation (Animation, KeyframeSequence oder CurveAnimation)."
end
local alt = ordner:FindFirstChild(NAME)
if alt and alt ~= anim then
	alt:Destroy()
end
anim.Name = NAME
anim.Parent = ordner -- verschieben: nur hier sucht der Baukasten nach Animationen
local Hilfen = require(game:GetService("ReplicatedStorage").Baukasten.Hilfen:Clone()) -- frische Kopie (ohne Animationen)
local test, grund = Hilfen.animation(NAME)
return string.format("%s (%s) liegt jetzt in Baukasten.Animationen – %s", NAME, anim.ClassName,
	if test then "für das Drehbuch bereit (anim = \"" .. NAME .. "\")." else "aber nicht ladbar: " .. tostring(grund))
```

#### 3.8.11 figur_einsetzen

```lua
-- Neue Figur einsetzen (execute_luau, datamodel_type "Edit") – direkt nach generate_avatar.
-- Nimmt das einzige Modell mit Humanoid, das direkt im Workspace liegt (dort landen neue Avatare
-- normalerweise – sonst PFAD auf den Ort aus dem Ergebnis von generate_avatar setzen).
-- Werkzeug frisch laden: Kopien der Module (ohne Animationen) umgehen Studios Zwischenspeicher
local K = Instance.new("Folder")
for _, m in game:GetService("ReplicatedStorage"):WaitForChild("Baukasten"):GetChildren() do
	if m:IsA("ModuleScript") then m:Clone().Parent = K end
end
local W = require(K:WaitForChild("Werkzeug"))
local NR, ID, PUNKT = "006", "DU", nil -- PUNKT z. B. "P_DU", wenn der Punkt schon existiert
local PFAD: string? = nil -- z. B. "Workspace.Avatar"

local model: Model? = nil
if PFAD then
	local gefunden: Instance? = game
	for teil in string.gmatch(PFAD, "[^%.]+") do
		gefunden = gefunden and gefunden:FindFirstChild(teil)
	end
	if gefunden and gefunden:IsA("Model") then
		model = gefunden
	end
else
	local kandidaten: { Model } = {}
	for _, m in workspace:GetChildren() do
		if m:IsA("Model") and m:FindFirstChildOfClass("Humanoid") then
			table.insert(kandidaten, m)
		end
	end
	if #kandidaten ~= 1 then
		return #kandidaten .. " Modelle mit Humanoid direkt im Workspace – PFAD setzen."
	end
	model = kandidaten[1]
end
if model == nil then
	return "Kein Modell gefunden."
end
-- Skripte aus der Figur entfernen (die Regie steuert Animationen selbst)
for _, d in model:GetDescendants() do
	if d:IsA("LuaSourceContainer") then
		d:Destroy()
	end
end
local hum = model:FindFirstChildOfClass("Humanoid")
local rig = if hum then hum.RigType.Name else "kein Humanoid"
W.besetze(NR, model, ID, PUNKT)
return "Figur " .. ID .. " eingesetzt (Rig: " .. rig .. ").\n" .. W.pruefe(NR)
```

#### 3.8.12 status (während Play, Server)

```lua
-- Status während Play lesen (execute_luau, datamodel_type "Server")
local function a(name: string): string
	return tostring(workspace:GetAttribute(name))
end
return string.format("RegieStatus=%s | SzenenPause=%s | TestHalt=%s | RegieFehler=%s",
	a("RegieStatus"), a("SzenenPause"), a("TestHalt"), a("RegieFehler"))
```

#### 3.8.13 status_client (während Play, Client)

```lua
-- Bild-Status während Play lesen (execute_luau, datamodel_type "Client")
-- KameraStatus: Startklappe, bereit, start, szene, endklappe, fertig, Testende, Fehler
return string.format("KameraStatus=%s | KameraZeit=%s",
	tostring(workspace:GetAttribute("KameraStatus")), tostring(workspace:GetAttribute("KameraZeit")))
```

Die Snippets `kameras_006` und `drehbuch_006` stehen als Beispiel in 1.7.
