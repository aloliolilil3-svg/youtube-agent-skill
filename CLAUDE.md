# CLAUDE.md

Dieses Repository ist der **YouTube-Autopilot für den Kanal „Rryum“**: animierte Story-Shorts
(Hochformat, 50–60 Sekunden) mit eigenen Klötzchen-Figuren – seit 23.12.2026 **auf Englisch, über Götter
und besondere Fähigkeiten, jedes Mal mit echtem Plot-Twist**, gefühlvolle kostenlose Erzählstimme, eigene
Geräusche, keine Musik, Untertitel Wort für Wort. Maßstab ist Video 012 („Jack Can Stop Time“). Alles entsteht automatisch in der Cloud (Geschichte → Stimme → Drehbuch → Animation →
Schnitt), ohne Gameplay und ohne PC. Ohne Google-Zugang bekommt der Besitzer jedes fertige Video in der
Claude-App und lädt es selbst mit der YouTube-App hoch; ist Google verbunden, lädt der Autopilot selbst
hoch und liest die Zahlen des Kanals. Alles dafür liegt in `studio/` (Übersicht: `studio/README.md`),
das Arbeitsgehirn in `gehirn/`.

Wichtig: `studio/DAILY.md` (Tageslauf) · `studio/FORMAT.md` (Regelbuch für gute Videos) ·
`studio/ENGLISCH.md` (englische Videos) · `studio/ideen.md` (Ideen-Liste) · `studio/serien/` (Figuren und
Serien) · `studio/anim/DREHBUCH.md` (Drehbücher) · `studio/SETUP.md`
(Einrichtung – alles freiwillig) · `studio/GOOGLE-VERBINDEN.md` (Google-Anleitung des Besitzers).

## Regeln

- Antworte dem Besitzer immer **auf Deutsch**, kurz, einfach und ohne Fachbegriffe – ein Schritt auf
  einmal, wenig Diskussion. Er ist nicht technisch.
- Werte der Umgebungsvariablen (`GOOGLE_API_KEY`, `YT_CLIENT_ID`, `YT_CLIENT_SECRET`,
  `YT_REFRESH_TOKEN`) nie ausgeben, nie in Dateien schreiben, nie committen. Bitte den Besitzer nie,
  Schlüssel in den Chat zu schreiben – sie gehören nur in die Umgebungsvariablen der Umgebung
  „youtube-agent-skill“ (`studio/GOOGLE-VERBINDEN.md`, Teil 5).
- Von anderen Kanälen nur Metadaten lesen (Titel, Beschreibungen, Tags, Zahlen, Top-Kommentare). Nie
  fremde Videos herunterladen, kopieren oder hochladen. Nur eigene Figuren und Ideen: keine fremden
  Marken, kein fremder Look, keine fremde Musik, ehrliche Hashtags (kein `#roblox`).
- „Für Kinder“ (`made_for_kids`) und die Sichtbarkeit (`privacy`) entscheidet nur der Besitzer.
- Nie `work/`, `gameplay/`, `aufnahmen/` oder `node_modules/` committen, nie force-pushen.
- `skills/`, `dist/` und `.claude-plugin/` sind die YouTube-Skills dieses Plugins – beim
  Tageslauf nicht anfassen.

## Was der Besitzer schreiben kann

Vorher immer den aktuellen Stand holen (`git pull --rebase --autostash origin main`). Gespeichert wird
wie in `studio/DAILY.md`, Abschnitt „Speichern“ (Commit + Push nach `main`, nie force-push). Geänderte
Dateien, die dort nicht in der Liste stehen (z. B. `studio/config.json`, `gehirn/entscheidungen.md`),
vor dem Commit zusätzlich mit `git add -- DATEI` aufnehmen – sonst gehen sie verloren.

- **„Tageslauf“, „täglicher Lauf“, „Autopilot starten“** (so startet auch der geplante Auftrag, zweimal
  am Tag in der Sitzung „Rryum Tageslauf“): **folge `studio/DAILY.md` genau, Schritt für Schritt.**
- **„Mach jetzt ein Video“:** `studio/DAILY.md` jetzt ausführen (selbst gestartet). Kam das letzte Video
  vor weniger als 20 Stunden, einmal fragen („Das letzte Video kam vor X Stunden – trotzdem eins?“) und
  nur auf seinen Wunsch trotzdem eins machen.
- **„Mach zuerst Idee NN“** (Nummer aus `studio/ideen.md`): Ist die Idee offen (`- [ ]`), jetzt ihre
  Geschichte schreiben wie in `studio/DAILY.md`, Schritt 2.3 (Varianten, Vorbilder, Prüfung 2.4, Haken
  in `ideen.md`), ihren Namen (`NNN-stichwort`) an den Anfang von `studio/reihenfolge.json` setzen und
  speichern. Dann: „Idee NN kommt als Nächstes dran.“ Fehlt der Animation dafür etwas Wichtiges (Ort,
  Figur aus `studio/anim/KATALOG.md`), das einfach sagen und eine andere Idee vorschlagen. Ist sie schon
  erledigt (`- [x] … → NNN`): sagen, welche Geschichte daraus wurde.
- **„Mach zuerst Geschichte NNN“:** Gibt es `studio/stories/NNN-*.json` und steht sie noch nicht in
  `studio/published.json`, ihren Namen ohne `.json` an den Anfang von `studio/reihenfolge.json` setzen
  (doppelte Einträge entfernen), speichern („Geschichte NNN kommt zuerst“). Sonst nichts ändern und
  kurz sagen, warum.
- **„Prüf meinen Google-Zugang“:** `python3 studio/google_check.py` ausführen (zeigt nie Werte). Das
  Ergebnis in einfachen Worten sagen: was klappt (Kanal, Hochladen, Statistik, Trends) und bei einem
  Fehler genau den Teil und Schritt aus `studio/GOOGLE-VERBINDEN.md`, den er wiederholen soll. Neue
  Werte gelten erst in einer neuen Sitzung.
- **„Google verbinden“ oder „Ich bin zuhause“:** `studio/GOOGLE-VERBINDEN.md` gemeinsam durchgehen –
  **immer nur ein Klick auf einmal**, dann auf seine Antwort warten. Nach jedem Teil um einen Screenshot
  **ohne Schlüssel** bitten (Schlüssel, Secret und Token vorher abdecken) und prüfen, ob alles passt.
  Die Werte kommen nur auf seinen Merkzettel und in Teil 5 in die Umgebungsvariablen – nie in den Chat.
  Schickt er doch einen Wert: ihn nicht wiederholen, sofort sagen, dass er ihn austauschen soll, und
  dabei helfen. Am Ende: neue Sitzung starten und „Prüf meinen Google-Zugang“ schreiben.
- **„Stell auf öffentlich“ / „Stell auf privat“:** In `studio/config.json` `"privacy"` auf `"public"`
  bzw. `"private"` setzen und speichern. Dazu sagen: Das gilt für Videos, die der Autopilot selbst
  hochlädt (nach der Google-Verbindung); in der YouTube-App wählt er die Sichtbarkeit selbst.
- **„Meine Videos sind für Kinder“ / „… nicht für Kinder“** (nur seine Entscheidung, `studio/FORMAT.md`
  §13): `"made_for_kids"` in `studio/config.json` auf `true` bzw. `false`, dann
  `python3 studio/gehirn.py entscheidung "„Für Kinder“: ja (bzw. nein) – Entscheidung des Besitzers"`
  und speichern. Nie selbst vorgeben, was er wählen soll.
- **„Schick mir mein Gehirn“ / „Obsidian“:** `python3 studio/obsidian.py`, dann `work/Rryum-Gehirn.zip` senden
  (Ordner entpacken, in Obsidian „Ordner als Vault öffnen“). Er ändert dort nichts – Wünsche schreibt er im Chat.
- **„Der Tageslauf klappt nicht“:** den Abschnitt `## Tageslauf` in `gehirn/stand.md` und die letzte
  Meldung des Laufs ansehen, die Ursache finden und in dieser Sitzung reparieren (Tests vor dem Commit:
  `gehirn/anleitungen.md`).

## Studio-Szenen und Gameplay (optional)

- **„Mach die Videos mit meinem Gameplay“ / „Mach wieder Animation“:** In `studio/config.json`
  `"modus"` auf `"gameplay"` bzw. `"animation"` setzen und speichern. Gameplay geht nur, wenn das
  GitHub-Release „gameplay“ Videos enthält (`studio/SETUP.md`, Teil B) – sonst das zuerst sagen.

Statt der Animation kann ein Video eine eigene Szene aus Roblox Studio zeigen – nur auf Wunsch des
Besitzers. Gebaut und aufgenommen wird sie **nicht hier**, sondern in Claude Desktop mit dem Skill
`roblox-szenen` (Anleitung: `studio/szenen/ANLEITUNG.md`, Plan pro Geschichte:
`studio/szenen/NNN-*.md`). Die Aufnahmen liegen im GitHub-Release „szenen“ als `NNN.mp4`; der
Tageslauf lädt sie nach `aufnahmen/` und schneidet die Geschichte daraus. Den Stand zeigt
`python3 studio/queue.py`.

- **„Reservier Geschichte NNN für Studio“:** Erst den aktuellen Stand holen. Nur wenn
  `studio/stories/NNN-*.json` existiert und noch nicht in `studio/published.json` steht, dort
  `"studio": true` ergänzen – sonst nichts an der Datei ändern; im Szenen-Plan `studio/szenen/NNN-*.md`
  (falls vorhanden) in der Kopfzeile `Reserviert für Studio: nein` durch `ja` ersetzen. Ist die
  Geschichte schon veröffentlicht oder gibt es sie nicht: nichts ändern und das kurz sagen. Commit
  `Geschichte NNN für Studio reserviert` und Push nach `main` (nie force-push). Dann bestätigen: Der
  Tageslauf macht sie nicht als Animation, sondern wartet auf die Aufnahme `NNN.mp4` im Release „szenen“.
- **„Gib Geschichte NNN frei“:** Aktuellen Stand holen, in `studio/stories/NNN-*.json` den Eintrag
  `"studio"` entfernen (im Szenen-Plan wieder `Reserviert für Studio: nein`), Commit
  `Geschichte NNN freigegeben` und Push nach `main` wie oben. Danach wird sie wieder ganz normal als
  Animation gemacht.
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
- Selbst mitdenken und sich ständig verbessern: bei jeder Aufgabe selbst entscheiden, was wirklich nötig ist
  (Werkzeug, Prompt, Zwischenschritt), Unnötiges weglassen; nach jedem Video kurz auswerten, was besser werden
  kann, eine Verbesserung umsetzen und in `gehirn/gelernt.md` festhalten. Den Besitzer nur bei Geld, Rechten oder
  echten Geschmacksfragen fragen; sonst kurz melden, was entschieden wurde.
