# Anleitungen

Kurz und direkt ausführbar. Alle Befehle im Hauptordner des Repositorys.

## Nach einem Abbruch oder Nutzungslimit weitermachen
1. `gehirn/stand.md` lesen.
2. Unfertigen Stand holen, falls der Container neu ist:
   `git fetch origin arbeit/animation-wip && git checkout FETCH_HEAD -- .`
   (vorher prüfen, dass nichts Neueres lokal liegt; `ARBEITSSTAND.md` aus der Sicherung nicht nach main übernehmen).
3. Genau beim ersten offenen Punkt aus „Als Nächstes“ weitermachen. Nichts doppelt machen.

## Automatisch weitermachen nach einem Nutzungslimit
- Der stündliche Auftrag „Automatisch weitermachen (Rryum)“ feuert in die Arbeitssitzung, prüft `gehirn/stand.md`
  und setzt Abgebrochenes fort (Workflows mit `resumeFromRunId`, sonst der erste offene Punkt). Alles erledigt →
  er schaltet sich selbst aus (`update_trigger`, enabled=false).
- Neue längere Arbeit: vorher so einen Auftrag anlegen (`create_trigger`, Ziel: die laufende Sitzung, stündlich).
- Täglicher Lauf: feuert zweimal am Tag; der zweite Lauf setzt einen abgebrochenen fort.
- Läuft alles in der Cloud: Handy und PC des Besitzers dürfen aus sein.

## Zwischenstand sichern
`bash studio/sicherung.sh arbeit/<thema> [notiz.md]` – legt alles auf den Sicherungszweig, ohne am Arbeitsstand
etwas zu ändern; bricht ab, wenn etwas wie ein Schlüssel aussieht. Fertige, geprüfte Arbeit: normal committen und
nach `main` pushen (nie force-push).

## Ins Arbeitsgehirn eintragen
- Entscheidung: `python3 studio/gehirn.py entscheidung "…"`
- Erfahrung/Falle: `python3 studio/gehirn.py gelernt "…"`
- Was gemacht wurde: `python3 studio/gehirn.py verlauf "…"`
- `gehirn/stand.md` nach jedem Schritt neu schreiben (Fertig / In Arbeit / Als Nächstes / Offen) – vorher frisch
  holen (`git pull --rebase --autostash origin main`) und den Abschnitt `## Tageslauf` am Ende unverändert lassen,
  nichts dahinter anhängen (den Abschnitt schreibt nur der Tageslauf, `studio/DAILY.md`).
- Suchen: `python3 studio/gehirn.py suchen WORT`

## Ein Video jetzt machen
Der Besitzer schreibt „Mach jetzt ein Video“ → `studio/DAILY.md` Schritt für Schritt (20-Stunden-Regel beachten).

## Google verbinden (mit dem Besitzer)
Er schreibt „Ich bin zuhause“ → `studio/GOOGLE-VERBINDEN.md` (Seite für ihn: „Google verbinden“) gemeinsam
durchgehen, **immer nur ein Klick**, nach jedem Teil ein Screenshot ohne Schlüssel. Werte kommen nur in die
Umgebungsvariablen der Umgebung „youtube-agent-skill“, nie in den Chat. Danach neue Sitzung: „Prüf meinen Google-Zugang“.

## Geplanter Tageslauf
- Feuert in die feste Sitzung „Rryum Tageslauf“ (Repo als Quelle, Push nach main erlaubt, hat SendUserFile/PushNotification).
- Anlegen/ändern mit `create_trigger` (`persistent_session_id`) bzw. `update_trigger`; Zeitzone `CRON_TZ=Europe/Berlin`.

## Tests (vor jedem Commit nach main)
```bash
python3 studio/trends.py --selftest
python3 studio/tests/test_upload.py
python3 studio/tests/test_google_check.py
python3 studio/tests/test_uebergabe.py
python3 studio/tests/test_queue.py
python3 studio/tests/test_tts.py
python3 studio/tests/test_film.py
python3 studio/tests/test_scene.py
python3 studio/tests/test_baukasten.py
python3 studio/tests/test_gehirn.py
(cd studio/anim && npm test)
```
