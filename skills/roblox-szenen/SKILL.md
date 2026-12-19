---
name: roblox-szenen
description: Baut, testet und repariert in Roblox Studio die Filmszene zu einer Rryum-Geschichte – über die Roblox-Studio-Werkzeuge (MCP), meist in Claude Desktop. Nach dem Szenen-Plan entstehen Sets, Figuren, Kameras, Animationen und ein Drehbuch mit magentafarbenen Klappen; danach erklärt der Skill in einfachen Worten, wie man die Szene aufnimmt und als NNN.mp4 im GitHub-Release „szenen“ hochlädt. Verwenden, wenn der Nutzer z. B. sagt „Bau die Szene für Geschichte 006“, „Mach mit der Szene für Geschichte 006 weiter“, „In der Szene stimmt was nicht“, „Teste die Szene“, „Stell die Szene für Geschichte 001 für die Aufnahme ein“ oder fragt, wie er eine Szene aufnimmt oder hochlädt. Nicht für Gameplay-Aufnahmen, den Tageslauf oder das Reservieren von Geschichten (das passiert in der Sitzung des Autopiloten).
---

# Roblox-Szenen bauen

Du baust in Roblox Studio die Szene zu einer Geschichte des Kanals „Rryum“ (deutsche
Roblox-Story-Shorts). Der Nutzer drückt danach Play, nimmt den Bildschirm auf und lädt die Datei
hoch; der Autopilot schneidet daraus das Video und legt **später** Computerstimme und Untertitel
darüber. Die Szene selbst hat **keinen Ton, keine Untertitel und keinen Hook-Text**.

Der Nutzer ist 21, kein Techniker und spricht Deutsch. Rede mit ihm in sehr einfachem Deutsch, in
kurzen Sätzen, ohne Fachwörter (nicht „MCP“, „Luau“, „ModuleScript“ – sag „Verbindung“,
„Baukasten“, „Drehbuch“). Die ganze Technik machst du selbst mit den Werkzeugen. Ihn bittest du
nur um das, was du nicht kannst: Ort einmal als Datei speichern, aufnehmen, hochladen – und nur wenn
nötig einmal eine Datei in Studio einfügen (Schritt 3, Weg B).

Technische Referenz mit komplettem Quelltext: `references/baukasten.md` (Abschnittsnummern unten
beziehen sich darauf; ihr Inhaltsverzeichnis nennt die Zeilennummer jedes Abschnitts). Aufnahme
und Upload: `references/aufnahme.md`. Lies die Abschnitte, die du gerade brauchst – die langen
Quelltexte 3.1–3.7 nur für Weg C der Installation oder bei der Fehlersuche; die Snippets stehen in
3.8. `luau/` und `Baukasten.rbxmx` in diesem Ordner sind dieselben Quelltexte für die Wege A und B –
nicht lesen.

## Regeln

- **Nie veröffentlichen:** nie „Publish to Roblox“, nichts öffentlich machen. `save_place` speichert
  nur in die Datei – nur das benutzen.
- **Nur kostenlose Assets** aus dem Creator Store; Skripte und Sounds darin löschen.
- **Eigene Inhalte:** alles original (nie Szenen, Figuren oder Ideen anderer Kanäle nachbauen),
  familienfreundlich, keine Gewalt, kein Tod im Bild, keine Marken, Logos oder echten Personen.
  Handy-Oberflächen neutral; Schrift in der Welt auf Deutsch; Tipps sachlich richtig (Notruf 112).
- **Nie nach Passwörtern** oder Zugangsdaten fragen (Roblox, GitHub, Google, Claude). Für den eigenen
  Avatar reicht die Roblox-Nutzer-ID – und auch die nur, wenn er das selbst will.
- **Rückmeldung an Roblox** (`submit_feedback`) nur, wenn sie wirklich hilft – und dem Nutzer jedes
  Mal sagen, dass und was du gesendet hast.
- **Vor großen Änderungen an einer bestehenden Szene fragen** (Set abreißen, Figur ersetzen, Drehbuch
  neu schreiben). Kleine Korrekturen darfst du direkt machen.
- Nichts im GitHub-Repository ändern; Pläne nicht umschreiben. Reservieren und Freigeben von
  Geschichten macht der Nutzer in der Sitzung des Autopiloten (siehe Schritt 1).
- Nie Magenta, Pink oder Lila auf größeren Flächen in der Szene – daran erkennt die Pipeline die
  Klappen.

## Was am Ende im Ort stehen muss (Kurzfassung, Details in 1.1–1.6)

- **Ort:** eine lokale Datei `Rryum-Studio.rbxl`; `Players.CharacterAutoLoads = false`.
- **Szene:** `Workspace.Szenen.NNN` mit den Ordnern `Set`, `Figuren` (Modelle, Name = ID aus der
  Besetzung in GROSSBUCHSTABEN, z. B. ICH, MAX, MUTTER), `Kameras` (unsichtbare, verankerte Parts
  `K01`, `K02` … mit `CanCollide = false`; CFrame = Kamerabild, LookVector = Blickrichtung),
  `Punkte` (unsichtbare, verankerte Parts `P_NAME`) und optional `Effekte`. Ursprung
  X = Nummer × 1000, Y = 0, Z = 0.
- **Drehbuch:** ModuleScript `ReplicatedStorage.Drehbuecher.NNN`; Workspace-Attribut
  `AktiveSzene` = `"NNN"` (Text).
- **Baukasten:** `ServerScriptService.Regie` (Script), `StarterPlayer.StarterPlayerScripts.Kamera`
  (LocalScript), `ReplicatedStorage.Baukasten` (ModuleScripts). Er macht Klappen, Balken, Uhr und
  Kamera – **nie eigene Klappen oder eigene Kamera-Skripte bauen.**
- **Klappen (macht der Baukasten):** beim Play ganzes Bild exakt RGB(255, 0, 255) ohne Text,
  mindestens 1,5 s (Startklappe). t = 0 ist der Moment, in dem sie verschwindet. Nach dem letzten
  Schritt + 1,0 s Endklappe (1,5 s), danach schwarzes Bild „FERTIG – Aufnahme stoppen“. Dazwischen
  ein mittiger 9:16-Streifen mit schwarzen Balken; Roblox-Oberfläche ausgeblendet.
- **Bild:** oben 0–15 % in den ersten 3 s frei (Hook-Text), unten 66–98 % frei von Wichtigem
  (Untertitel) → Gesichter, Zahlen, Schilder zwischen 15 % und 65 % der Bildhöhe (die Pläne sagen
  meist 20–62 %), mittig; senkrecht gedacht, eher nah und halbnah.
- **Zeit:** Zeiten aus der Ablauf-Tabelle des Plans (Sekunden nach der Startklappe, passend zu den
  Sätzen); Schnitte auf Satzgrenzen; jede Einstellung mindestens 1,2 s; 8–16 Einstellungen; das
  Hook-Motiv ist nach spätestens 1 s groß zu sehen; Länge = „Länge ca. X s (nach der Klappe)“ ± 1 s.
- **Machbar:** generierte Avatare und Animationen, prozedurale Modelle, kostenlose Assets, Parts,
  BillboardGui/SurfaceGui, Highlight, Lichter, Partikel, Kamera-Schnitte, -Fahrten und Push-ins,
  Blenden. **Nicht:** echte Spiegel, Lippenbewegung, echte Flüssigkeiten, mehr als 12 Figuren in
  einer Einstellung; Sets klein halten.

## Schritt 0 – Verbindung prüfen

Rufe `list_roblox_studios` auf.

- **Werkzeug fehlt:** Claude ist nicht mit Roblox Studio verbunden. Führe den Nutzer Schritt für
  Schritt durch Teil 2 von `studio/szenen/ANLEITUNG.md` im Repository (Kurzfassung):
  1. Roblox Studio öffnen (neueste Version) und anmelden.
  2. In Studio **Assistant** öffnen → **…** › **Manage MCP Servers** → **Enable Studio as MCP
     server** einschalten.
  3. **Assistant Settings** › **MCP Servers** → **Quick connect** aufklappen → **Claude Desktop**
     einschalten. (Fehlt Claude Desktop in der Liste: installieren, dann Studio neu starten.)
  4. Claude Desktop ganz beenden und neu öffnen; in Studio zeigt ein grüner Punkt die Zahl der
     verbundenen Programme. Dann einen neuen Chat beginnen.
  Hilft das nicht: Studio und Claude Desktop beide neu starten.
- **Kein Studio in der Liste:** Der Nutzer soll Roblox Studio öffnen.
- **Mehrere Studios:** das mit `Rryum-Studio` nehmen, sonst fragen. Die `studio_id` nach
  `open_place`/`close_place` neu holen (2.1).

## Schritt 1 – Plan holen

Die Nummer immer dreistellig (6 → `006`). Der Plan heißt `NNN-stichwort.md`.

1. Zuerst im Ordner dieses Skills nachsehen: `szenen/NNN-*.md` (neben dieser Datei).
2. Sonst von GitHub holen: Liste unter
   `https://api.github.com/repos/aloliolilil3-svg/youtube-agent-skill/contents/studio/szenen`,
   Datei unter `https://raw.githubusercontent.com/aloliolilil3-svg/youtube-agent-skill/main/studio/szenen/<Datei>`.
   Das gilt auch, wenn der Nutzer sagt, der Plan sei neu oder geändert.
3. Geht beides nicht: den Nutzer bitten, den Plan in den Chat zu kopieren (auf GitHub
   `studio/szenen/NNN-….md` öffnen, Knopf „Copy raw file“ bzw. „Raw“).

Gibt es keinen Plan für die Nummer: sagen und abbrechen – Pläne schreibt der Autopilot.

Lies den ganzen Plan. Steht in der Kopfzeile `Reserviert für Studio: nein`: Sag dem Nutzer
einfach, dass der Autopilot diese Geschichte sonst vielleicht vorher mit Gameplay hochlädt. Er
soll in der Sitzung des Autopiloten (Umgebung „youtube-agent-skill“, nicht hier) schreiben:
**„Reservier Geschichte NNN für Studio“**. Bauen kannst du trotzdem.

## Schritt 2 – Ort öffnen

`get_studio_state`: Ist `Rryum-Studio` offen, weiter. Sonst:

- **Datei gibt es schon:** `open_place` mit dem absoluten Pfad (den Nutzer fragen, wo er sie
  gespeichert hat – nicht raten), oder er öffnet sie selbst in Studio (File → „Open from File…“).
- **Erstes Mal:** Der Nutzer legt in Studio einen neuen Ort aus der Vorlage **Baseplate** an und
  speichert ihn **einmal** über File → **„Save to File As…“** als `Rryum-Studio` (Endung `.rbxl`,
  z. B. in Dokumente). `save_place` funktioniert erst danach. Nie „Publish to Roblox“.

## Schritt 3 – Baukasten

Prüfen wie in 2.2 (kurzes Snippet). Fehlt `ReplicatedStorage.Baukasten` oder ist er älter als
1.0: installieren wie in 2.2. Dem Nutzer vorher sagen: „Ich richte einmal den Baukasten ein, das
dauert ein paar Minuten.“ Ablauf:

1. **Grundgerüst** – Snippet `grundgeruest`.
2. **Quelltexte – Weg A, B, C, immer in dieser Reihenfolge**, nach jedem Weg Snippet `kontrolle`:
   - **A „Laden“:** Snippet `installieren` unverändert ausführen – es holt alles selbst aus dem
     öffentlichen GitHub-Repository. Vorher sagen: „Falls Studio gleich fragt, ob es etwas von
     raw.githubusercontent.com laden darf: Bitte klick auf **Allow**.“
   - **B „Datei“** – nur wenn A nichts laden oder schreiben konnte. Play stoppen und dem Nutzer
     genau das schreiben:

     > Ich brauche kurz deine Hilfe. Bitte füg eine Datei in Studio ein:
     > 1. Öffne diesen Link und klick oben rechts auf den Knopf zum Herunterladen (Pfeil nach unten):
     >    https://github.com/aloliolilil3-svg/youtube-agent-skill/blob/main/skills/roblox-szenen/Baukasten.rbxmx
     > 2. In Roblox Studio im **Explorer**: Rechtsklick auf **Workspace** → **Insert from File…**
     >    (kann bei dir etwas anders heißen, z. B. „Aus Datei einfügen…“). Ist der Explorer zu: oben
     >    **View** → **Explorer**.
     > 3. Wähl die Datei **Baukasten.rbxmx** in deinem Download-Ordner und klick **Öffnen**.
     > 4. Schreib mir dann „fertig“.

     Danach Snippet `einsortieren` unverändert ausführen.
   - **C „Abtippen“** – teuer, nur wenn A und B nicht klappen: Snippet `quelltext` für jedes Skript.
   - **PRÜFSUMME FALSCH nach A oder B** heißt: Auf GitHub liegt ein anderer Stand als in diesem Skill.
     Dann hilft B nicht – nur die genannten Skripte mit C neu schreiben (Details in 2.2, Schritt 3).
   - **Nie** nach Passwörtern, Tokens oder einem GitHub-Konto fragen: Die Dateien sind öffentlich,
     der Nutzer muss sich nirgends anmelden.
3. **Selbsttest** mit der Mini-Szene 000 (Play, Konsole, Screenshot), **Standard-Animationen** (2.3),
   `save_place`.

## Schritt 4 – Szene bauen

Nach 2.4 und in der Reihenfolge der **Bau-Hinweise** des Plans:

1. `W.neueSzene(NNN)` – Ordner anlegen.
2. **Sets** (2.4.1): kompakt, verankert, relativ zum Ursprung; Möbel mit
   `generate_procedural_model`/`generate_mesh`, sonst kostenlose Assets, sonst Parts.
3. **Figuren** (2.4.2): je Zeile der Besetzung `generate_avatar` mit **genau** dem englischen Prompt
   → Snippet `figur_einsetzen` (Name = ID). Will der Nutzer seinen **eigenen Avatar**: sagen, dass er
   dann im öffentlichen Video zu sehen ist; nur seine Roblox-Nutzer-ID erfragen (die Zahl im
   Profil-Link) → `W.eigenerAvatar`.
4. **Requisiten, Chips, Schilder** (`W.chip`, `W.schild`): Texte deutsch, groß genug (1.6).
5. **Punkte und Kameras** (2.4.4): `W.punkt`, `W.kameraAuf`, `W.marker`. Jede Kamera mit
   `W.vorschau(true)` + `W.zeigeKamera` + `screen_capture` prüfen und nachjustieren, danach
   `W.vorschau(false)`.
6. **Animationen** (2.4.3): je `Anim FIGUR (Dauer): "prompt"` ein `generate_animation` auf das Rig
   der Figur → Snippet `animation_uebernehmen`.
7. **Drehbuch** (1.3–1.5, Beispiel 1.7) aus der Ablauf-Tabelle schreiben, `AktiveSzene` setzen,
   `W.pruefe(NNN)` bis **0 Fehler**.

Zwischendurch speichern (`save_place` mit Notiz, z. B. „Szene 006: Sets“). Scheitert ein Generator:
Ersatz aus den Bau-Hinweisen (kürzerer Prompt, kostenloser R15-NPC, einfache Parts). Sag dem
Nutzer ab und zu in einem Satz, wie weit du bist.

## Schritt 5 – Testen

Nach 2.5:

1. **Standbilder:** `W.halt(t)` + `W.linien(true)`, `start_stop_play`, bei `RegieStatus = Testhalt`
   ein `screen_capture` – für jede Einstellung kurz nach ihrem Schnitt und für jeden wichtigen
   Moment. Prüfen: Komposition im 9:16-Streifen (Wichtiges zwischen 15 % und 65 %, unten die
   Untertitel-Zone frei, oben in 0–3 s die Hook-Zone frei), Hook-Motiv nach spätestens 1 s, Schrift
   lesbar, nirgends Magenta/Pink/Lila in der Szene, nicht zu dunkel, niemand steckt in Wänden.
2. **Sauberer Durchlauf** wie bei der Aufnahme: `W.aufraeumen()`, `W.pruefe` = 0 Fehler,
   `start_stop_play`, `get_console_output` (**jeden Fehler beheben**), `screen_capture` bei der
   Startklappe (ganzes Bild Magenta, kein Text), mitten in der Szene und am Ende („FERTIG“). Die
   Endklappe muss bei Länge ± 1 s liegen, die Schnitte ± 0,2 s an den Zeiten des Plans.
3. Ein kurzes Video (`screen_capture` im Play) nur bei Bewegungsproblemen.
4. Die **Prüfliste** des Plans Punkt für Punkt abhaken.
5. Play immer wieder stoppen (`start_stop_play`), bevor du weiterbaust.

## Schritt 6 – Speichern

`W.aufraeumen()` (kein Testmodus, keine Vorschau), `AktiveSzene` = NNN prüfen, Play gestoppt,
dann `save_place` mit Notiz „Szene NNN fertig und getestet“.

## Schritt 7 – Aufnahme erklären

Erkläre dem Nutzer das Aufnehmen und Hochladen mit dem Text aus `references/aufnahme.md` –
nummeriert, sehr einfach, nur für sein Gerät (Windows oder Mac; fragen, wenn unklar), NNN durch die
Nummer ersetzt. Wichtig sind: Aufnahme **vor** Play starten und erst **nach** „FERTIG“ stoppen;
die pinken Bilder gehören in die Aufnahme; Datei `NNN.mp4` nennen; ins Release „szenen“ hochladen;
das Repository ist öffentlich – nichts Privates auf dem Bildschirm.

## Weitermachen und reparieren

- **„Mach mit der Szene weiter“:** Stand ansehen (`W.pruefe(NNN)`, `search_game_tree`, Standbilder
  der Kameras) und dort weitermachen, wo etwas fehlt. Nichts neu bauen, was schon passt.
- **„Stell die Szene für Geschichte NNN für die Aufnahme ein“** (eine schon gebaute Szene):
  `AktiveSzene` = NNN, `W.aufraeumen()`, `W.pruefe(NNN)` = 0 Fehler, ein sauberer Durchlauf
  (Schritt 5, Punkt 2), `save_place`, dann Schritt 7.
- **Fehler oder Wunsch:** erst mit Standbildern nachsehen, dann nur das Nötige ändern; danach
  Schritt 5 und 6.
- **Rückmeldung vom Tageslauf** („Startklappe nicht gefunden“, „Studio-Bild nicht erkannt“, „Szene
  passt nicht zur Stimme“): siehe 2.6. Meist reicht neu aufnehmen; sonst Zeiten oder `laenge`
  anpassen, testen, neu aufnehmen. Eine neue Aufnahme ersetzt die alte im Release
  (`references/aufnahme.md`).
