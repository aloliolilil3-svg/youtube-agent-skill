# CLAUDE.md

Dieses Repository ist der **YouTube-Autopilot für den Kanal „Rryum“**: deutschsprachige
Roblox-Story-Shorts (Hochformat, unter 60 Sekunden) über **eigenem** Gameplay, mit
Computerstimme und großen Untertiteln. Alles dafür liegt in `studio/`.

- Wird die Sitzung um den täglichen Lauf gebeten („Tageslauf“, „täglicher Lauf“,
  „Autopilot starten“): **folge `studio/DAILY.md` genau, Schritt für Schritt.**
- Antworte dem Nutzer immer **auf Deutsch**, kurz, einfach und ohne Fachbegriffe.
- Einrichtung (Schlüssel, Google, GitHub-Release): `studio/SETUP.md`.
- Werte der Umgebungsvariablen (`GOOGLE_API_KEY`, `YT_CLIENT_ID`, `YT_CLIENT_SECRET`,
  `YT_REFRESH_TOKEN`) nie ausgeben, nie in Dateien schreiben, nie committen. Bitte den
  Nutzer nie, Schlüssel in den Chat zu schreiben.
- Von anderen Kanälen nur Metadaten lesen (Titel, Beschreibungen, Tags, Zahlen,
  Top-Kommentare). Nie fremde Videos herunterladen, kopieren oder hochladen.
- Nie `work/`, `gameplay/` oder `aufnahmen/` committen, nie force-pushen.
- `skills/`, `dist/` und `.claude-plugin/` sind die YouTube-Skills dieses Plugins – beim
  Tageslauf nicht anfassen.

## Studio-Szenen (optional)

Statt Gameplay kann ein Video eine eigene Szene aus Roblox Studio zeigen. Gebaut und
aufgenommen wird sie **nicht hier**, sondern in Claude Desktop mit dem Skill `roblox-szenen`
(Anleitung: `studio/szenen/ANLEITUNG.md`, Plan pro Geschichte: `studio/szenen/NNN-*.md`). Die
Aufnahmen liegen im GitHub-Release „szenen“ als `NNN.mp4`; der Tageslauf lädt sie nach
`aufnahmen/` und schneidet die Geschichte daraus. Den Stand zeigt `python3 studio/queue.py`.

- **„Reservier Geschichte NNN für Studio“:** Erst den aktuellen Stand holen
  (`studio/DAILY.md`, 0.1). Nur wenn `studio/stories/NNN-*.json` existiert und noch nicht in
  `studio/published.json` steht, dort `"studio": true` ergänzen – sonst nichts an der Datei
  ändern; im Szenen-Plan `studio/szenen/NNN-*.md` (falls vorhanden) in der Kopfzeile
  `Reserviert für Studio: nein` durch `ja` ersetzen. Ist die Geschichte schon veröffentlicht
  oder gibt es sie nicht: nichts ändern und das kurz sagen. Commit
  `Geschichte NNN für Studio reserviert` und Push nach `main` wie in
  `studio/DAILY.md`, Schritt 8, Punkt 3 (nie force-push). Dann bestätigen: Der Tageslauf lädt
  sie nicht mit Gameplay hoch, sondern wartet auf die Aufnahme `NNN.mp4` im Release „szenen“.
- **„Gib Geschichte NNN frei“:** Aktuellen Stand holen, in `studio/stories/NNN-*.json` den
  Eintrag `"studio"` entfernen (im Szenen-Plan wieder `Reserviert für Studio: nein`), Commit
  `Geschichte NNN freigegeben` und Push nach `main` wie oben. Danach wird sie wieder ganz
  normal mit Gameplay hochgeladen.
- Sonst ändert niemand die Markierung `"studio"` – auch der Tageslauf nicht.

## Working preferences

- Nach einem Nutzungslimit oder Abbruch geht es **automatisch** weiter, ohne den Besitzer: Vor längeren Arbeiten
  einen stündlichen geplanten Auftrag in die laufende Sitzung einrichten (create_trigger, z. B. „Automatisch
  weitermachen (Rryum)“), der den Stand prüft und Abgebrochenes fortsetzt; nach Abschluss schaltet er sich aus.
  Der tägliche Lauf feuert zweimal am Tag – der zweite setzt einen abgebrochenen fort (die 20-Stunden-Regel
  verhindert doppelte Uploads).
- Beim Start jeder Sitzung lädt `.claude/hooks/session-start.sh` das Arbeitsgehirn automatisch von GitHub
  (zeigt `gehirn/stand.md` und meldet neuere, noch nicht übernommene Sicherungszweige `arbeit/*`). Meldet es eine
  neuere Sicherung: zuerst diesen Stand holen und dort weitermachen.
- Nach jedem erfolgreichen Arbeitsschritt sofort sichern: fertige, geprüfte Arbeit per Commit + Push
  nach `main`; unfertige Zwischenstände mit `bash studio/sicherung.sh arbeit/<thema>` auf einen
  Sicherungszweig (ändert nichts am Arbeitsstand). Nach einem Nutzungslimit oder Abbruch zuerst diesen
  Stand holen und genau dort weitermachen – nichts doppelt machen.
- Arbeitsgehirn `gehirn/` (Gedankenkarte `gehirn/KARTE.md`, vom Großen zum Kleinen): zu Beginn jeder Sitzung
  `gehirn/stand.md` lesen; nach jedem erfolgreichen Schritt `gehirn/stand.md` neu schreiben und Entscheidungen,
  Erfahrungen und Verlauf mit `python3 studio/gehirn.py …` eintragen. Nie Schlüssel oder private Daten dort.
- Für jeden Schritt viele Varianten nutzen (`gehirn/varianten.md`): jedes Video anders zusammensetzen, die
  Kürzel in den Verlauf schreiben, vorher `python3 studio/gehirn.py varianten <Kürzel>` prüfen; nach den Zahlen
  Varianten bewerten und neue ergänzen.
