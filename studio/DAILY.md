# Tageslauf – das tägliche Runbook (Animations-Autopilot)

Eine Claude-Sitzung arbeitet diese Schritte der Reihe nach ab – zweimal am Tag in der festen Sitzung
„Rryum Tageslauf“ (geplanter Auftrag; der zweite Lauf setzt einen abgebrochenen fort) oder wenn der
Besitzer schreibt: „Mach jetzt ein Video“. Alle Befehle im Hauptordner des Repositorys. Das Bash-Werkzeug
bricht Befehle sonst nach 2 Minuten ab: `tts.py`, `make_video.py`, `npm ci` und die Prüfungen in Schritt 7
mit `timeout` 600000 starten, das Rendern im Hintergrund (Schritt 5). Beim geplanten
Lauf schaut niemand zu: **Stelle keine Rückfragen**, entscheide nach diesen Regeln. Am Ende steht immer
der **Abschluss** (unten).

**Ziel:** ein neues animiertes Short pro Tag – **auf Englisch**, eigene Klötzchen-Figuren, Götter und besondere
Fähigkeiten, echter Plot-Twist, gefühlvolle Erzählstimme, Untertitel Wort für Wort, 1080 × 1920, 50–60 s – so gut
wie Video 012 (Abschnitt „Englisch“). Ohne Google-Zugang (Modus **ÜBERGABE**) bekommt der Besitzer das Video in
der Claude-App und lädt es selbst mit der YouTube-App hoch. Mit Google-Zugang (Modus **UPLOAD**) lädt der Lauf es
selbst hoch.

**Wissen:** Regelbuch für Inhalt und Form (hat Vorrang): `studio/FORMAT.md` · Englisch: `studio/ENGLISCH.md` ·
Ideen: `studio/ideen.md`, fertige Pakete: `studio/pakete/` · Figuren und Serien: `studio/serien/` ·
Drehbuch-Format: `studio/anim/DREHBUCH.md` · alle Bausteine der Animation: `studio/anim/KATALOG.md` ·
Arbeitsgehirn: `gehirn/stand.md` (Stand), `gehirn/varianten.md` (Varianten für jeden Schritt),
`gehirn/gelernt.md` (Fallen und Lösungen) · Google-Anleitung des Besitzers: `studio/GOOGLE-VERBINDEN.md`.
Bei **Befehlen und Technik** gilt dieses Runbook, wo FORMAT.md abweicht (Stimme z. B. immer mit
`tts.py` und den Einstellungen aus `studio/config.json`).

## Feste Regeln

1. **Geheimnisse:** Die Werte von `GOOGLE_API_KEY`, `YT_CLIENT_ID`, `YT_CLIENT_SECRET`,
   `YT_REFRESH_TOKEN` nie ausgeben, nie in Dateien schreiben, nie committen. Kein `env`,
   `printenv`, `set -x`, `echo $…`. Fehlermeldungen nur ohne Schlüsselwerte weitergeben. Den
   Besitzer nie bitten, Schlüssel in den Chat zu schreiben.
2. **Fremde Inhalte:** Von anderen Kanälen nur Metadaten lesen (macht `trends.py`). Nie fremde
   Videos herunterladen. Nie fremde Handlungen, Titel, Figuren, Namen oder Formulierungen übernehmen –
   nur abstrakte Muster. Keine fremden Marken und kein fremder Look (keine LEGO-Minifigur-Form, kein
   Roblox-Standardgesicht, `FORMAT.md` §9). Keine fremde Musik, keine fremden Geräusche – Ton nur
   aus eigener Herstellung (`studio/ton/`, `FORMAT.md` §7 „Ton“).
3. **Höchstens ein Video pro Tag:** Liegt der letzte Eintrag in `studio/published.json` – Upload
   **oder** Übergabe – weniger als 20 Stunden zurück, entsteht kein neues Video (außer der Besitzer
   verlangt in dieser Sitzung ausdrücklich ein weiteres). Das gilt auch für den zweiten Lauf des Tages.
   Einzige Ausnahme sind Zweiteiler: Teil 2 wird mit Teil 1 fertig und erscheint am nächsten Tag
   (Abschnitt „Zweiteiler“).
4. **Nichts am Werkzeug ändern:** Skripte (`studio/*.py`, `studio/*.sh`, `studio/tests/`), die
   Animation (`studio/anim/` – Engine, `render.cjs`, `KATALOG.md`, Paketdateien), `studio/fonts/`,
   `studio/config.json`, `studio/szenen/`, `.claude/`, die Anleitungen (`studio/*.md` außer `ideen.md`,
   `CLAUDE.md`, `README.md`), das Arbeitsgehirn außer den Stellen aus Regel 11, `skills/`, `dist/`,
   `.claude-plugin/` bleiben beim Tageslauf unverändert (Ausnahme: `studio/serien/*.json` nach einem Film,
   Schritt 9.2). Fehlt der Animation etwas (Ort, Figur), wird
   nichts gebaut – dann eine andere Idee. Hat ein Skript einen Fehler: abbrechen und ihn im Abschluss
   melden.
5. **Entscheidungen des Besitzers** ändert der Tageslauf nie: Sichtbarkeit (`privacy`), „Für Kinder“
   (`made_for_kids`), die Markierungen `"studio"`, `"alt"` und `"pause"` in Geschichten, die Reihenfolge der
   Ideen in `studio/ideen.md`. Der Tageslauf darf nur: Ideen abhaken (Schritt 2) und eine Termin-Idee
   in ihrem Zeitfenster nach vorn in `studio/reihenfolge.json` setzen.
6. **Im Zweifel nicht veröffentlichen.** Ein ausgefallener Tag ist besser als ein schlechtes oder
   unsicheres Video.
7. **Nie force-pushen**, nie fremde Commits überschreiben, nie `git reset --hard`, `git clean` oder
   `git checkout -- .` auf dem Arbeitsstand.
8. **Nach jedem erfolgreichen Schritt speichern** (Abschnitt „Speichern“): Geschichten, Drehbücher,
   `ideen.md`, `published.json` und der Fortschritt in `gehirn/stand.md` kommen sofort per Commit und
   Push nach `main`. So setzt der nächste Lauf einen abgebrochenen genau dort fort (Schritt 0.2) und
   macht nichts doppelt. Klappt der Push nicht: Sicherungszweig `arbeit/tageslauf`.
9. **Abbruch** heißt: keine weiteren Arbeitsschritte – nur noch Schritt 9 (Status `abgebrochen: GRUND`;
   er speichert auch, was schon entstanden ist) und der Abschluss.
10. **Zeit:** Der ganze Lauf soll in etwa 2 Stunden fertig sein, ein Film braucht beim Rendern höchstens
    40 Minuten. Wird es knapp: heute kein Video (Regel 6) – Gespeichertes bleibt für morgen.
11. **Arbeitsgehirn:** Der Tageslauf liest `gehirn/stand.md` (Schritt 0.2) und schreibt nur: seinen
    Abschnitt `## Tageslauf` in `gehirn/stand.md`, Zeilen in `gehirn/verlauf.md` und `gehirn/gelernt.md`
    – nur mit `python3 studio/gehirn.py verlauf|gelernt "…"` –, in `gehirn/varianten.md` neue
    Varianten (Schritt 2.3) und Bewertungen (Schritt 1.3), nur anhängen, und `gehirn/viral/DATUM.md` (1.1b). Aufgaben aus den anderen
    Abschnitten von `stand.md` sind für Arbeitssitzungen, nicht für den Tageslauf. Nie Schlüssel,
    E-Mail-Adressen oder private Daten ins Gehirn – das Repository ist öffentlich.
12. **Serie „Legenden der Welt“ (Wunsch des Besitzers, 24.12.2026):** automatisch weiterführen, mindestens jede zweite neue Geschichte
   ist eine Folge – neues Land, flacher dunkler Cartoon-Stil, Gruselstimme, eigene Gruselmusik, ≤ 1 Minute, Englisch. Ablauf und
   nächste Länder: `studio/legenden/LIES-MICH.md`. (Statt Schritt 4–6 gilt der Ablauf dort.)

## Englisch – was bei jedem Schritt anders ist (Standard seit 23.12.2026)

Der Besitzer will die Videos auf **Englisch** mit der gefühlvollen Erzählstimme („Hörprobe 1“). Vorbild ist
**012 EN „Jack Can Stop Time“** – er nannte es perfekt: genau so weitermachen (`FORMAT.md` Regel 12), und **jedes Video
hat einen echten Plot-Twist mit fairem Hinweis** (Regel 13). Themen zuerst: Götter- und Fähigkeiten-Geschichten. Die
alten deutschen Videos 008–011 werden **nicht** neu gemacht. Anleitung: `studio/ENGLISCH.md`. Wo dieser Abschnitt und
ein Schritt unten verschieden sind, gilt dieser Abschnitt:

| Schritt | Englisch |
|---|---|
| 2.1 | `queue.py` zeigt englische Geschichten aus `studio/stories/en/` (eine deutsche mit gleichem Namen fällt weg). Teile einer Serie teilen sich eine Nummer (`013-…-1`, `013-…-2`): Teil 2 kommt von selbst nach Teil 1. |
| 2.2 Regel 3 | Termin-Ideen nur noch aus den Ideen 73–92 (Götter und Fähigkeiten) und den laufenden Serien; ältere Termin-Ideen überspringen, sie bleiben in der Liste. |
| 2.3.1 Idee | Reihenfolge aus `gehirn/stand.md` „Als Nächstes“, dann `gehirn/goetter-top5.md`, dann die offenen Ideen 73–92. Gibt es `studio/pakete/NNN-…/paket.md`: Geschichte, Bilder-Plan und Titel **daraus** nehmen. Braucht das Paket neue Bauteile („Bauliste“), die es in `KATALOG.md` noch nicht gibt: nicht bauen, die nächste Idee nehmen. |
| 2.3 Datei | `studio/stories/en/NNN-stichwort.json` mit `"sprache": "en"`; `NNN` = Nummer der Idee (z. B. `076`), wenn frei, sonst die `Nächste freie Nummer`. Zusätzliche Felder: `"twist"` (Wendung in einem Satz) und `"hinweis"` (wo der frühe Hinweis steckt). |
| 2.3.4 Text | 120–150 Wörter, viele kurze Sätze (`ENGLISCH.md` §2, natürliches US-Englisch). `queue.py --timings studio/stories/en/…` schätzt die Länge. Ziel der Schätzung: **46–52 s** – die Stimme braucht mal 5 s mehr, mal weniger; das fertige Video bleibt unter 60 s. |
| 2.3.6 Felder | Titel ≤ 50 Zeichen ohne „Roblox“, Beschreibung = nur ein kleiner Text in einer Zeile (kein Hinweis-Satz), 3 Hashtags nach `ENGLISCH.md` §3. |
| 2.3.8 | Piper-Lautschrift gilt nur für Deutsch. Meldet Schritt 3 „Satz N klingt evtl. nicht ganz sauber“: Wort ändern oder `"aussprache"` ergänzen. |
| 3 Stimme | Dieselben Befehle – `"sprache": "en"` genügt; dauert etwa 3–5 Minuten. Fehlt die Stimme: `python3 studio/tts.py --vorbereiten --sprache en` (einmal, ca. 4 GB). **Direkt danach** Wortzeiten messen, sonst laufen die Untertitel nach: `python3 studio/wortzeiten.py --stimme work/NNN.mp3 --zeiten work/NNN.zeiten.json`. V2/V3 (`--rate`) gibt es hier nicht. |
| 4 Drehbuch | `studio/drehbuecher/en/`; Schilder und Texte im Bild englisch, deutsche Standard-Schilder überschreiben (`ENGLISCH.md` §5). Bekannte Figuren: `python3 studio/serien.py figur ID`. |
| 5 und 6 Schlusskarte | Nur wenn ein weiterer Teil folgt, der schon geschrieben ist: beim Rendern **und** beim Schnitt `--nachlauf 3.3`, beim Schnitt dazu `--teilkarte "PART 2 COMING SOON…"` (richtige Nummer). Die Stimme darf dann höchstens `MAX` − 3,3 s lang sein. Sonst keine Karte und kein `--nachlauf` – Ausnahme: fertige Drehbücher, deren Schluss über das letzte Wort hinausläuft (`--pruefen` meldet am Filmende „Einstellung ist nur … s lang“ oder „wird abgeschnitten“): dann überall `--nachlauf 3.3`, auch ohne Karte. |
| 8 Übergabe | Zusammen mit dem Video auch `studio/marke/thumbnail-brief.png` senden (Vorschaubild für **alle** Videos) – `files` = [Video, Vorschaubild]. |
| Zweiteiler | Dateien mit **derselben** Nummer: `NNN-stichwort-1.json`, `NNN-stichwort-2.json`; Titel „(Part 1/2)“, „(Part 2/2)“ bzw. „(Part 1)“, „(Part 2)“ … – sonst wie im Abschnitt „Zweiteiler“. |

**Platzhalter:** `DATUM` = Ausgabe von `TZ=Europe/Berlin date +%F`, `WOCHENTAG` = Ausgabe von
`TZ=Europe/Berlin date +%u` (1 = Montag). `MODUS` = `ÜBERGABE` oder `UPLOAD` (Schritt 0.7).
`STORY` = Pfad der heutigen Geschichte, `SLUG` = ihr Dateiname ohne `.json` (z. B. `010-mond-schluckauf`),
`NNN` = ihre dreistellige Nummer (bei Teilen mit derselben Nummer **mit** Teil, z. B. `081-2` – sonst überschreibt
Teil 2 in `work/` die Dateien von Teil 1), `DREHBUCH` = `studio/drehbuecher/en/SLUG.json` (deutsche Geschichten:
`studio/drehbuecher/SLUG.json`; gleicher Name wie die Geschichte), `TITEL` = ihr Titel,
`MAX` = `max_seconds` aus `studio/config.json`, `VARIANTEN` = die
Kürzel aus dem Feld `varianten` der Geschichte plus O, L, K (Schritt 4) und V (Schritt 3).

**Selbst gestartet:** Hat der Besitzer den Lauf in dieser Sitzung verlangt („Mach jetzt ein Video“),
darfst du bei Regel 3 einmal nachfragen („Das letzte Video kam vor X Stunden – trotzdem eins?“). Die
Übergabe in Schritt 8 dann mit `status` `normal` und ohne Push-Benachrichtigung.

## Speichern (nach jedem erfolgreichen Schritt)

Steht unten **→ Speichern „NACHRICHT“**, dann diese drei Teile (dauert nur Sekunden):

**1. Fortschritt eintragen.** In `gehirn/stand.md` den Abschnitt `## Tageslauf` nach dieser Vorlage neu
schreiben – vom Titel bis vor die nächste Überschrift `## `; gibt es ihn nicht, ans Dateiende anhängen.
**Nur diesen Abschnitt** ändern, auch nicht die Zeile „Zuletzt aktualisiert“ oben: Den Rest schreiben
Arbeitssitzungen, und getrennte Stellen lassen sich beim Push ohne Konflikt zusammenführen.

```markdown
## Tageslauf
*Gehört dem Tageslauf (`studio/DAILY.md`) – beim Neuschreiben von stand.md bitte stehen lassen.*
- **Lauf:** DATUM (geplant | selbst gestartet; fortgesetzt), zuletzt gespeichert HH:MM UTC · **Status:** läuft | fertig | kein Video: GRUND | abgebrochen: GRUND
- **Modus:** ÜBERGABE | UPLOAD
- **Geschichte:** STORY „TITEL“ (Idee NN | eigene Idee) · **Varianten:** VARIANTEN
- **Erledigt bis Schritt:** N (was) · **Weiter mit:** Schritt N+1
- **Video:** noch keins | übergeben am TT.MM., HH:MM (Länge s) | hochgeladen: https://youtube.com/shorts/VIDEO_ID (Sichtbarkeit)
- **Warteschlange:** nächste Geschichten mit Nummer, ob ihr Drehbuch da ist, neue nötig: K
- **Für den nächsten Lauf / Warnungen:** … (oder „–“)
```

**2. Commit – nur diese Pfade**, nie `work/`, `gameplay/`, `aufnahmen/` oder `node_modules`:

```bash
for p in studio/stories studio/drehbuecher studio/ideen.md studio/reihenfolge.json studio/published.json \
         studio/trends studio/reports studio/serien/figuren.json studio/serien/serien.json gehirn/viral \
         gehirn/stand.md gehirn/verlauf.md gehirn/gelernt.md gehirn/varianten.md; do
  if [ -e "$p" ]; then git add -- "$p"; fi
done
git reset -q -- work gameplay aufnahmen studio/anim/node_modules
geheim=$(git diff --cached --name-only --diff-filter=AM | xargs -r grep -IlE 'AIza[0-9A-Za-z_-]{30,}|GOCSPX-[0-9A-Za-z_-]{10,}|ya29\.[0-9A-Za-z_-]{20,}|1//0[0-9A-Za-z_-]{20,}' 2>/dev/null)
if [ -n "$geheim" ]; then echo "ABBRUCH – sieht aus wie ein Schlüssel: $geheim"; git reset -q; fi
if git diff --cached --quiet; then echo "nichts Neues zu speichern"; else
git commit -q -F - <<'EOF'
Tageslauf DATUM: NACHRICHT
EOF
fi
```

Die Nachricht steht in einem Here-Doc, damit Anführungszeichen, `$` oder Emojis im Titel nicht stören.
Verlangen die Anweisungen deiner Sitzung Zusatzzeilen in Commits (z. B. `Co-Authored-By`), häng sie
nach einer Leerzeile an. Zeigt der Block `ABBRUCH – sieht aus wie ein Schlüssel`: nichts committen,
nichts pushen, kein weiteres Speichern (auch nicht in Schritt 9) – sofort Abbruch (Regel 1) und im
Abschluss die Datei nennen; eine Arbeitssitzung prüft sie.

**3. Push nach `main`** – bis zu 4 Wiederholungen mit Wartezeit, **nie force-push**; klappt es nicht,
kommt der Stand auf den Sicherungszweig (ändert nichts am Arbeitsstand, nie nach `main`):

```bash
ok=0
for warte in 0 2 4 8 16; do
  sleep "$warte"
  if git push origin HEAD:main; then ok=1; break; fi
  git pull --rebase --autostash origin main || git rebase --abort 2>/dev/null
done
echo "push_ok=$ok"
if [ "$ok" != 1 ]; then bash studio/sicherung.sh arbeit/tageslauf; fi
```

- `push_ok=1`: gespeichert. `push_ok=0` und `Gesichert auf arbeit/tageslauf: …`: weiterarbeiten – der
  nächste Lauf holt den Stand in Schritt 0.2 ab; im Abschluss warnen. Meldet auch `sicherung.sh` einen
  Fehler: weiterarbeiten, beim nächsten Speichern klappt es vielleicht; im Abschluss deutlich warnen
  („Ohne diesen Speicherstand kennt der nächste Lauf das heutige Video nicht“).

## Schritt 0 – Voraussetzungen

**0.1 Aktuellen Stand holen** (sonst ist `published.json` veraltet und es gibt doppelte Videos):

```bash
git fetch origin main
git checkout main 2>/dev/null || git checkout -b main origin/main
git pull --rebase --autostash origin main
git status --short
git log --oneline origin/main..HEAD
```

- Schlägt `git pull` fehl: Abbruch (technischer Fehler) – nichts löschen, nichts verwerfen.
- Zeigt `git log` Commits, konnte ein früherer Lauf nicht pushen: Push sie **jetzt** (Teil 3 von
  „Speichern“). Klappt das nicht: Abbruch mit deutlicher Warnung (GitHub kennt die letzten Videos
  nicht – Gefahr doppelter Videos).
- Zeigt `git status` Änderungen, sind das Reste eines abgebrochenen Laufs: **nicht wegwerfen** – vor
  allem neue Einträge in `studio/published.json` sind echte Übergaben oder Uploads. Sie werden beim
  nächsten Speichern mitgenommen.

**0.2 Arbeitsgehirn lesen – wurde ein Lauf abgebrochen?** (Der Sitzungsstart zeigt `stand.md` oft schon;
trotzdem hier lesen, nach dem Pull ist es aktuell.)

```bash
python3 studio/gehirn.py zeigen
if git fetch -q origin arbeit/tageslauf 2>/dev/null; then
  echo "Sicherung arbeit/tageslauf vom $(git log -1 --format=%ci FETCH_HEAD), ihr Tageslauf:"
  git show FETCH_HEAD:gehirn/stand.md 2>/dev/null | grep -m1 -F -- '- **Lauf:**' || echo "  (ohne Abschnitt Tageslauf)"
  echo "Nur in der Sicherung, nicht auf main:"
  git diff --name-only --diff-filter=A HEAD FETCH_HEAD -- studio/stories studio/drehbuecher
  python3 - <<'EOF'
import json, subprocess
haupt = json.load(open("studio/published.json", encoding="utf-8"))
r = subprocess.run(["git", "show", "FETCH_HEAD:studio/published.json"], capture_output=True, text=True)
sicher = json.loads(r.stdout) if r.returncode == 0 else []
da = {str(e.get("story")).rsplit("/", 1)[-1] for e in haupt if isinstance(e, dict)}
for e in sicher:
    if isinstance(e, dict) and str(e.get("story")).rsplit("/", 1)[-1] not in da:
        print("studio/published.json:", e.get("story"), e.get("uploaded_at"))
EOF
else
  echo "keine Sicherung arbeit/tageslauf"
fi
```

- `stand.md` zeigt den Stand des ganzen Projekts (Ziele des Besitzers, offene Punkte – zur Orientierung)
  und im Abschnitt `## Tageslauf` den letzten Lauf.
- **Sicherung** (`arbeit/tageslauf` entsteht, wenn ein Push nach `main` nicht klappte, und bleibt danach
  liegen): Steht unter „Nur in der Sicherung, nicht auf main“ nichts, ist alles schon auf `main` – nichts
  tun. Sonst gleich übernehmen, was auf `main` fehlt (`FETCH_HEAD` gilt nur bis zum nächsten `git fetch`
  oder `git pull`) – egal, ob `main` inzwischen neuere Commits hat. Andere `arbeit/*`-Zweige gehören
  Arbeitssitzungen – nie daraus übernehmen.
  - Ist die Zeile **Lauf:** der Sicherung neuer (Datum, `zuletzt gespeichert`) als die in `stand.md`, gilt
    ihr Abschnitt `## Tageslauf` (`git show FETCH_HEAD:gehirn/stand.md`) für die nächsten Punkte.
  - Neue Geschichte oder neues Drehbuch: `git checkout FETCH_HEAD -- DATEI` – aber nur, wenn es auf
    `main` noch keine Geschichte mit derselben Nummer gibt (`ls studio/stories/NNN-*`).
  - Zeilen `studio/published.json: …`: diese Einträge übernehmen – es sind echte Übergaben oder Uploads:

    ```bash
    python3 - <<'EOF'
    import json, subprocess
    p = "studio/published.json"
    haupt = json.load(open(p, encoding="utf-8"))
    r = subprocess.run(["git", "show", "FETCH_HEAD:" + p], capture_output=True, text=True)
    sicher = json.loads(r.stdout) if r.returncode == 0 else []
    da = {str(e.get("story")).rsplit("/", 1)[-1] for e in haupt if isinstance(e, dict)}
    neu = [e for e in sicher if isinstance(e, dict) and str(e.get("story")).rsplit("/", 1)[-1] not in da]
    for e in neu:
        print("übernommen:", e.get("story"), e.get("uploaded_at"))
    if neu:
        json.dump(haupt + neu, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        open(p, "a", encoding="utf-8").write("\n")
    print(len(neu), "Eintrag/Einträge aus der Sicherung übernommen")
    EOF
    ```

  - Alles andere (geänderte oder gelöschte Geschichten und Drehbücher, `ARBEITSSTAND.md`) nicht
    übernehmen – `main` ist maßgeblich. Hast du eine Geschichte übernommen: ihre Idee in `studio/ideen.md`
    abhaken (Schritt 2.3), falls noch nicht geschehen. Dann **→ Speichern „Sicherung vom TT.MM. übernommen“**.
- **Abgebrochener Lauf:** Steht im Abschnitt `## Tageslauf` `Status: läuft`, wurde der letzte Lauf
  unterbrochen (Nutzungslimit, Absturz). **Setze ihn fort, statt neu anzufangen:** Seine Geschichte ist
  heute `STORY` (Schritt 2.2), außer sie steht schon in `studio/published.json` – dann ist nur noch
  Schritt 9 offen. (Ist es dort eine Übergabe und steht `Erledigt bis Schritt` noch auf 7, kam das Video
  vielleicht nie an: Liegt `work/NNN.mp4` noch da, es wie in 8b mit `SendUserFile` schicken – ohne
  `uebergabe.py` – und speichern; sonst im Abschluss sagen, dass es fehlt.) Gespeichertes (Geschichten,
  Drehbuch, Haken in `ideen.md`) wird nie neu gemacht.
  Weiter geht es nach `Erledigt bis Schritt`; was nur in `work/` lag, wird wiederholt, wenn die Datei
  fehlt (`ls -la work/NNN*`):

  | Erledigt bis | Weiter mit | Nur, wenn noch da – sonst weiter mit Schritt 3 |
  |---|---|---|
  | 1 oder 2 | Schritt 2 (die Warteschlange zeigt, was noch fehlt) | – |
  | 3 | Schritt 4 (4.1, wenn das Drehbuch fehlt, sonst 4.2) | `work/NNN.mp3` und `work/NNN.zeiten.json` |
  | 4 | Schritt 5 | `work/NNN.mp3` und `work/NNN.zeiten.json` |
  | 5 | Schritt 6 | dazu `work/NNN-film.mp4` |
  | 6 | Schritt 7 | dazu `work/NNN.mp4` |
  | 7 | Schritt 8 | `work/NNN.mp4` |
  | 8 | Schritt 9 | – |

  Die Schritte 0.3–0.9 laufen trotzdem (Werkzeuge, Modus); Schritt 1 entfällt bei einer Fortsetzung.
  Schreib beim nächsten Speichern `fortgesetzt` (beim zweiten Mal `fortgesetzt 2×`) in die Zeile
  **Lauf**. Stand dort schon `fortgesetzt` und hängt der Lauf wieder am selben Schritt, ist es kein
  Zufall: dann die Notfall-Varianten aus `gehirn/varianten.md` (Bereich N) für diesen Schritt nehmen.
  **Selbst gestartet** in einer anderen Sitzung und `zuletzt gespeichert` liegt weniger als 2 Stunden
  zurück: Der Tageslauf arbeitet vielleicht gerade – nicht fortsetzen, sondern den Besitzer fragen.

**0.3 Heute schon ein Video?**

```bash
python3 studio/queue.py
```

- `Letzter Upload vor X h` zählt Uploads **und** Übergaben. X kleiner als 20 → Regel 3: kein neues
  Video. Gibt es eine Fortsetzung (0.2), läuft nur sie weiter (bis Schritt 9). Sonst – etwa beim
  zweiten Lauf eines gelungenen Tages – nichts ändern und nichts speichern: direkt zum Abschluss.
- Steht in derselben Zeile ein Titel mit „(Teil 2/2)“ oder „(Part 2)“/„(Part 2/2)“ und X ist kleiner als 30:
  heute erscheint Teil 2 – auch dann kein neues Video.
- Exit-Code 1 (z. B. `published.json` beschädigt): Abbruch (technischer Fehler). `WARNUNG`-Zeilen in
  den Abschluss.

**0.4 Werkzeuge:** `ffmpeg -version | head -1 && ffprobe -version | head -1`. Fehlen sie: einmal
`apt-get update && apt-get install -y ffmpeg` versuchen, sonst Abbruch.

**0.5 Animation bereit machen** – Pakete nur holen, wenn sie fehlen oder nicht zu `package-lock.json`
passen (meist hat sie der Sitzungsstart-Hook `.claude/hooks/session-start.sh` schon eingerichtet):

```bash
(
  cd studio/anim || exit 1
  if npm ls --depth=0 >/dev/null 2>&1; then
    echo "Pakete: schon da"
  else
    npm ci --prefer-offline --no-audit --no-fund || { sleep 30; npm ci --prefer-offline --no-audit --no-fund; }
  fi
  node -e "require('playwright'); console.log('Playwright: OK')"
)
```

- `npm ci` scheitert auch beim zweiten Mal: Abbruch (technischer Fehler, Fehlertabelle).
- Playwright fehlt: Abbruch (technischer Fehler). **Nie** `playwright install` oder `npm i playwright`
  ausführen – Playwright und Chromium sind im Container vorinstalliert (`studio/anim/DREHBUCH.md` §14).

**0.6 Stimme bereit machen:** `python3 studio/tts.py --vorbereiten --sprache en` (deutsche Geschichte: ohne
`--sprache en`) – Exit-Code 0 = bereit. Beim ersten Mal lädt es die kostenlose Stimme (Englisch ca. 4 GB, einige
Minuten – mit `timeout` 600000 starten; nach `~/.cache/rryum/`, nie ins Repository), danach geht es offline.
Exit-Code 1: nach 30 Sekunden einmal wiederholen; dann Abbruch („Stimme nicht bereit“) und die Meldung mit der
Fehlertabelle einordnen (meist ein gesperrter Host).

**0.7 Schlüssel prüfen und Modus festlegen – zeigt nur „gesetzt/fehlt“, nie Werte:**

```bash
python3 - <<'EOF'
import os
for v in ("GOOGLE_API_KEY", "YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN"):
    print(f"{v}: {'gesetzt' if os.environ.get(v, '').strip() else 'fehlt'}")
EOF
```

- Alle drei `YT_…` gesetzt → `MODUS` = **UPLOAD** (weiter mit 0.8). Sonst `MODUS` = **ÜBERGABE** – das
  ist normal, solange der Besitzer Google nicht verbunden hat, und keine Warnung wert. Sind nur
  einige `YT_…` gesetzt: ÜBERGABE und im Abschluss der Hinweis „Google-Verbindung unvollständig –
  schreib mir: „Prüf meinen Google-Zugang““.
- `GOOGLE_API_KEY` gesetzt → Trends möglich (Schritt 1.1); sonst Trends still überspringen.

**0.8 Nur bei UPLOAD – Zugang prüfen und mit dem Kanal abgleichen:**

1. `python3 studio/yt_auth.py` (1 Einheit). Exit-Code 0 und `Verbunden mit Kanal: „Rryum“` = gut.
   - Anderer Kanalname: heute `MODUS` = ÜBERGABE, Warnung mit dem gefundenen Namen („Ist das dein
     Kanal? Sonst `GOOGLE-VERBINDEN.md`, Teil 4 wiederholen und Rryum wählen“).
   - Exit-Code 3 (Anmeldung abgelehnt, z. B. `invalid_grant`): heute ÜBERGABE, Warnung nach der
     Fehlertabelle.
   - Exit-Code 1: nach 30 Sekunden einmal wiederholen; dann heute ÜBERGABE mit Warnung.
2. Bei UPLOAD: `python3 studio/upload.py --abgleich` (3 Einheiten). Es trägt nach, was schon auf dem
   Kanal steht (`NACHGETRAGEN` – ein früherer Push ist wohl fehlgeschlagen → Warnung im Abschluss), und
   ergänzt die Video-IDs übergebener Videos, die der Besitzer selbst hochgeladen hat (`VIDEO-ID
   ERGÄNZT`). Exit-Code ≠ 0: heute ÜBERGABE (Warnung) – nie hochladen, ohne abgeglichen zu haben.
3. Hat sich `studio/published.json` geändert: **→ Speichern „Abgleich mit dem Kanal“**. Stand
   `NACHGETRAGEN` in der Ausgabe: `python3 studio/queue.py` noch einmal und 0.3 erneut anwenden.

**0.9 Einstellungen lesen:** `cat studio/config.json` – merke dir `privacy`, `made_for_kids`,
`max_seconds` (= `MAX`), `queue_min` und `modus`. Steht `modus` nicht auf `"animation"`: Abschnitt
„Andere Bildquellen“.

## Schritt 1 – Trends und eigene Zahlen (optional)

**1.1 Trends – nur mit `GOOGLE_API_KEY`:**

- Liegt in `studio/trends/` schon ein Trendbericht (JSON) von heute: überspringen.
- Sonst `python3 studio/trends.py` – höchstens einmal am Tag, nie in einer Schleife (jede Suche kostet
  100 von 10.000 Einheiten pro Tag). Der Pfad des Berichts steht in der Ausgabe.
- Netzwerkfehler: einmal wiederholen; `quotaExceeded`/403: nicht. Scheitert es: Warnung, 1.2 überspringen.

**1.1a Tägliche Viral-Analyse (Wunsch vom 26.12.2026):** macht ein eigener täglicher Auftrag in der Arbeitssitzung (`FORMAT.md` „Tägliche Viral-Analyse“, `studio/viral.py`). Gibt es `gehirn/viral/DATUM.md` schon: lesen und nutzen, 1.1b überspringen.

**1.1b Ohne `GOOGLE_API_KEY` – kurze 72-Stunden-Suche:** Gibt es `gehirn/viral/DATUM.md` noch nicht: 3–4 Websuchen
(`WebSearch`, `mode` „standard“) nach neuen viralen Shorts zu Göttern, besonderen Fähigkeiten, „in this town/world“ und
Klötzchen-Animation. `gehirn/viral/DATUM.md` schreiben, höchstens 15 Zeilen: was gerade gut läuft (nur Muster, keine
fremden Titel oder Sätze), Datum und Links der Quellen, 2–3 Folgerungen für unsere nächsten Geschichten. Nichts
herunterladen. Findet die Suche nichts Neues: eine Zeile „nichts Neues“.

**1.2 Muster notieren.** Der Bericht ist zu groß, um ihn am Stück zu lesen. Diese Übersicht zeigt die
30 am schnellsten wachsenden Shorts mit Länge, Tags und Top-Kommentaren:

```bash
python3 - <<'EOF'
import glob, json
f = sorted(glob.glob("studio/trends/[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9].json"))[-1]
r = json.load(open(f, encoding="utf-8"))
alle = r.get("videos") or []
shorts = [v for v in alle if v.get("is_short")]
print(f"{f}: {len(alle)} Videos, davon {len(shorts)} Shorts – die 30 schnellsten Shorts:")
for v in shorts[:30]:
    print(f"- {v.get('title')} | {v.get('duration_s')} s | {round(v.get('views_per_hour') or 0)} Aufrufe/h"
          f" | Tags: {', '.join((v.get('tags') or [])[:6])}")
    for c in (v.get("top_comments") or [])[:3]:
        print(f"    Kommentar: {c.get('text', '')[:150]}")
EOF
```

Schreibe `studio/trends/NOTES-DATUM.md`, **höchstens 15 Zeilen**, auf Deutsch. Nur abstrakte Muster:
keine fremden Titel oder Sätze wörtlich, keine Kanal- oder Nutzernamen. Vorlage:

```markdown
# Trends DATUM
- Themen: …
- Hooks: …
- Titel-Formen: …
- Länge: …
- Kommentare wünschen sich: …
- Neu gegenüber letzter Woche: …
- Für die nächsten Geschichten: (2–3 konkrete, abstrakte Vorgaben)
```

**1.3 Wochenbericht – nur wenn `WOCHENTAG` = 5 (Freitag, Wunsch des Besitzers) und es `studio/reports/WEEK-DATUM.md` noch nicht gibt:**

- UPLOAD: `python3 studio/stats.py` – Aufrufe, Likes, Kommentare und Aufrufe pro Tag unserer Videos
  (speichert `studio/reports/stats-DATUM.json`, wird nie committet). Ein `Hinweis` zu übergebenen
  Videos ohne Video-ID ist normal. Scheitert es: Warnung, kein Abbruch.
- ÜBERGABE: Zahlen gibt es nur, wenn der Besitzer in dieser Sitzung Screenshots aus YouTube Studio
  geschickt hat (`FORMAT.md` §13). Ohne Zahlen trotzdem ein kurzer Bericht (höchstens 10 Zeilen): fertige Videos der
  Woche, was wir gelernt haben, was offen ist – und die freundliche Bitte um einen Screenshot aus YouTube Studio.
- Der Bericht kommt freitags auch in den Abschluss (einfaches Deutsch). Dazu das frische Obsidian-Gehirn:
  `python3 studio/obsidian.py` und `work/Rryum-Gehirn.zip` mit `SendUserFile` schicken (scheitert es: Hinweis, weiter).
- Mit Zahlen: `studio/reports/WEEK-DATUM.md`, **höchstens 20 Zeilen**: pro Video eine Zeile wie in
  `FORMAT.md` §14 (soweit bekannt) samt seinen Varianten-Kürzeln (aus `gehirn/verlauf.md`), was
  funktioniert hat, was wir ändern, und 2–3 konkrete Vorgaben für die nächsten Geschichten. Nur mit
  unserem eigenen Median vergleichen, eine Sache auf einmal ändern.
- Ab 5 Videos mit Zahlen die Varianten bewerten (`gehirn/varianten.md`, Regel 3): zuerst
  `git pull --rebase --autostash origin main` (frischer Stand, sonst Konflikte mit Arbeitssitzungen),
  dann `python3 studio/gehirn.py gelernt "Varianten-Bewertung DATUM: G1 gut, H-B schwach, …"` und in
  `gehirn/varianten.md` hinter der jeweiligen Variante ` · gut (TT.MM.)` bzw. `mittel`/`schwach`
  anhängen – nichts löschen.

**1.4 Vor dem Schreiben lesen:** den neuesten `studio/reports/WEEK-*.md` und die zwei neuesten
`studio/trends/NOTES-*.md` (falls vorhanden) – ihre Vorgaben gelten für neue Geschichten.

Neue Notizen oder Berichte: **→ Speichern „Trends und Zahlen“**.

## Schritt 2 – Geschichte wählen, Warteschlange auffüllen

**2.1 Warteschlange:** `python3 studio/queue.py`. Merke dir `Nächste Geschichte`, `Drehbuch dafür`,
`Nächste freie Nummer`, `Neue Geschichten nötig: K` und `Reserviert, warten auf Aufnahme`. Die
Reihenfolge ist: zuerst `studio/reihenfolge.json` (Wünsche des Besitzers, Spalte `Wunsch`), dann die
übrigen nach Nummer, „alt“-Geschichten (001–007 aus der Gameplay-Zeit) zuletzt. Nennt die letzte
Zeile wartende Studio-Geschichten: Abschnitt „Andere Bildquellen“ (Aufnahmen holen), dann `queue.py`
noch einmal.

**2.2 Die heutige Geschichte (`STORY`)** – die erste Regel, die passt:

1. **Fortsetzung** (0.2): die Geschichte des abgebrochenen Laufs.
2. Eine Geschichte hat den Status `Aufnahme vorhanden` → Abschnitt „Andere Bildquellen“.
3. **Termin-Idee:** Eine offene Idee in `studio/ideen.md` (`- [ ]`) hat ein Zeitfenster, in dem heute
   liegt (z. B. „nur 20.–24.12.“) → sie ist heute dran, möglichst früh im Fenster (Idee 01 muss
   spätestens am 23.12. beim Besitzer sein). Gibt es ihre Geschichte noch nicht: zuerst schreiben
   (2.3). Dann ihren `SLUG` an den **Anfang** von `studio/reihenfolge.json` setzen (die anderen
   Einträge bleiben in ihrer Reihenfolge dahinter).
4. Sonst die `Nächste Geschichte` von `queue.py` – aber eine „alt“-Geschichte nur, wenn sie in
   `studio/reihenfolge.json` steht (Spalte `Wunsch`) und nicht gegen `FORMAT.md` §12 verstößt (keine
   Ratschläge der Computerstimme zu Notfällen, Psyche, Gesundheit, Geld; sonst überspringen, Warnung).
5. Sonst (`Nächste Geschichte: keine` oder nur „alt“ ohne Wunsch): eine neue Geschichte schreiben (2.3)
   und sie nehmen.

Ist `STORY` ein Teil 1 („(Part 1)“, „(Part 1/2)“ oder „(Teil 1/2)“ im Titel): Abschnitt „Zweiteiler“.

**2.3 Neue Geschichten schreiben** – so viele, wie `Neue Geschichten nötig` sagt (plus die aus 2.2,
falls nötig), mit den nächsten freien Nummern, **eine nach der anderen** – jede wird gleich gespeichert.
Dateiname `studio/stories/NNN-stichwort.json` (2–5 Wörter, klein, nur a–z, 0–9 und Bindestriche,
ä→ae, ö→oe, ü→ue, ß→ss). Format (Deutsch, UTF-8, **nie** `"studio"`, `"alt"` oder `"pause"` – die setzt nur
der Besitzer):

```json
{"title": "…", "hook": "…", "text": "…", "description": "…", "hashtags": ["#animation", "#…", "#eckhausen"], "varianten": "G1 H-A A1 E1 F-Pia T2 B1"}
```

1. **Idee:** die oberste offene Idee in `studio/ideen.md` (`- [ ]`); Termin-Ideen nur in ihrem
   Zeitfenster. Nur Ideen, deren Orte und Hauptfiguren es in `studio/anim/KATALOG.md` schon gibt
   (Abschnitte „Orte“ und „Figuren“; die Angaben „(gibt es)/(neu)“ in `ideen.md` können veraltet
   sein). Fehlt nur ein kleines Requisit, die Szene mit Vorhandenem erzählen; fehlt Zentrales: die
   nächste Idee. Passt keine Idee: eine **komplett eigene** Idee aus Geschichtentyp × Hook × Ende
   (`gehirn/varianten.md`, Bereiche G, H, E) – nie etwas aus Trendberichten oder von anderen Creatorn.
   Gehört die Idee zu einer Serie oder kommen bekannte Figuren vor: `python3 studio/serien.py serie ID` (Regel, offene
   Fäden) und `python3 studio/serien.py figur ID` – Aussehen genau so ins Drehbuch übernehmen.
2. **Varianten wählen und prüfen**, bevor du schreibst: aus `gehirn/varianten.md` je eine aus G (Typ),
   H (Hook), A (Aufbau), E (Ende), F (Hauptfigur), T (Titel) und B (Beschreibung). Dann:

   ```bash
   python3 studio/gehirn.py varianten G1 H-A A1 E1 F-Pia
   ```

   Muss mit `Neue Wahl ist abwechslungsreich genug.` enden (Exit-Code 0) – sonst anders wählen (zuerst
   F oder E tauschen) und noch einmal. Danach dieselbe Prüfung gegen die Geschichten, die schon in der
   Warteschlange warten (sie kommen vorher dran). Das erste Argument ist `NNN`, die Nummer der neuen
   Geschichte – ihre eigene Datei zählt nicht mit, falls es sie schon gibt:

   ```bash
   python3 - NNN G1 H-A A1 E1 F-Pia <<'EOF'
   import json, subprocess, sys
   sys.path.insert(0, "studio")
   import gehirn
   eigene, neu = sys.argv[1], sys.argv[2:]
   q = json.loads(subprocess.run([sys.executable, "studio/queue.py", "--json"], capture_output=True, text=True, check=True).stdout)
   wartend = [gehirn.KUERZEL.findall(str(json.load(open(e["story"], encoding="utf-8")).get("varianten", "")))
              for e in q["unveroeffentlicht"]
              if not e.get("alt") and e.get("status") != "fehler" and e["nummer"] != eigene]
   frueher = gehirn.letzte_varianten() + [w for w in wartend if w]
   probleme = gehirn.regeln_pruefen(neu, frueher)
   print(f"Verglichen mit {len(frueher)} Videos/Geschichten (veröffentlicht + wartend):",
         "OK" if not probleme else " ".join(probleme))
   sys.exit(1 if probleme else 0)
   EOF
   ```

   Teil 2 eines Zweiteilers wird nicht gegen Teil 1 geprüft (gleicher Typ und gleiche Figuren sind dort
   gewollt). Passt keine vorhandene Variante, darfst du in `gehirn/varianten.md` eine neue anhängen
   (nächstes freies Kürzel, eine Zeile Erklärung, ein Beispiel – Regel 4 dort).
3. **Vorbilder prüfen:** 1–2 Websuchen nach dem Kern der Idee (z. B. „Kinderbuch Laterne hat Angst im
   Dunkeln“ und dasselbe auf Englisch). Ist sie zu nah an einem bekannten Buch, Film oder einer Serie:
   Ausführung deutlich ändern oder die nächste Idee nehmen und bei der übersprungenen hinten
   „(übersprungen DATUM: erinnert an …)“ anfügen. Ohne Websuche: aus eigenem Wissen prüfen und es im
   Abschluss erwähnen.
4. **`text`** nach `FORMAT.md` §1–§5, §8, §9:
   - Länge nach Variante (`FORMAT.md` §2), abwechselnd – nicht dreimal hintereinander dieselbe:
     **kurz 100–115 Wörter, Standard 130–150, lang 160–175** (unsere Stimme schafft gut 3 Wörter pro
     Sekunde).
   - Der erste Satz ist der Hook: höchstens 10 Silben, die verrückte Sache steckt darin (§4).
   - Bis Sekunde 8 passiert etwas Konkretes, bis 25 % ist die Frage klar, Wendung bei 70–80 %, immer
     eine Auflösung; Ende als Wendung, Loop oder Teil 2 (§3, §8).
   - Sätze im Median 7–8 Wörter, höchstens 12; kein Wort über 18 Buchstaben; jeder Satz lässt sich in
     einem Bild zeigen (ein Satz = ein Bild).
   - Gut vorlesbar: keine Emojis, keine Klammern, keine Abkürzungen, kleine Zahlen als Wort, höchstens
     zwei kurze wörtliche Reden. Wörter, die die Stimme falsch spricht, meiden (`gehirn/gelernt.md`).
   - Serie Eckhausen mit den festen Figuren (§9) – jede Folge allein verständlich, Hauptfigur wechselt.
5. **Leitplanken** (`FORMAT.md` §12, nicht verhandelbar): kein Tod, keine Verletzung, kein Grusel, nichts
   Gefährliches zum Nachmachen, niemand wird eingesperrt oder ausgelacht (Witze über Situationen, nie
   über Aussehen), keine Ratschläge der Computerstimme, keine echten Personen, keine Marken.
6. **Die anderen Felder:**
   - **`title`** ≤ 50 Zeichen (höchstens 60), höchstens 1 Emoji, verspricht nur, was passiert (§10).
   - **`hook`** = Kurzform des ersten Satzes, ≤ 30 Zeichen (im Film nicht eingeblendet).
   - **`description`**: erste Zeile ein neugierig machender Satz – eine echte Frage an die Zuschauer nur,
     wenn `made_for_kids` nicht `true` ist –. Nur diese eine Zeile, kein Hinweis-Satz
     („computergeneriert“ …).
   - **`hashtags`** genau 3, **ehrlich**: `#animation` + eins von `#geschichte`, `#lustig`,
     `#kurzgeschichte`, `#waswärewenn` (nur Was-wäre-wenn), `#indieserstadt` (nur Stadt-Regel) +
     `#eckhausen`. Nie `#roblox`, `#minecraft`, `#lego` oder andere fremde Marken – wir animieren selbst;
     `#fürkinder` nur bei `"made_for_kids": true`.
   - **`varianten`**: die Kürzel aus Punkt 2 mit T und B, durch Leerzeichen getrennt.
7. **Länge schätzen:** `python3 studio/queue.py --timings studio/stories/NNN-stichwort.json` zeigt
   „Sprechzeit ca. X s“. Ziel je Variante: kurz 32–37 s, Standard 42–49 s, lang 52–56 s; nie über
   `MAX` − 2 s. Sonst kürzen oder ergänzen.
8. **Neue Namen** auf Aussprache prüfen (Lautschrift ansehen; bekannte Fallen in `gehirn/gelernt.md`):
   `echo "Satz mit dem Namen." | ~/.cache/rryum/piper-venv/bin/python -I studio/piper_sprechen.py --model ~/.cache/rryum/de_DE-thorsten-medium.onnx --phonemize`
   Klingt ein Name falsch (z. B. „Jack“ als „Jak“), nicht den Text ändern, sondern das Feld
   `"aussprache": {"Jack": "Dschäck"}` in die Geschichte schreiben – nur die Stimme spricht es so, die Untertitel
   zeigen weiter „Jack“ (`FORMAT.md` §7).
9. **Abhaken:** In `studio/ideen.md` die Idee von `- [ ]` auf `- [x]` setzen und hinten in ihrer ersten
   Zeile ` → NNN` anfügen (Zweiteiler: ` → NNN, NNN+1`). Sonst nichts an `ideen.md` ändern.
10. **Prüfen** (2.4) – zeigt die neue Geschichte `OK`: **→ Speichern „Geschichte NNN „TITEL“
    geschrieben“**. Dann die nächste.

**Zweiteiler-Ideen:** immer beide Teile zusammen schreiben – zwei Dateien mit aufeinanderfolgenden
Nummern, Titel mit „(Teil 1/2)“ und „(Teil 2/2)“ (`FORMAT.md` §8) – und zusammen speichern.

**2.4 Prüfen** – alle unveröffentlichten Geschichten ohne „alt“; jede Zeile muss `OK` zeigen.
`FEHLER` in neuen Geschichten korrigieren; Geschichten aus `reihenfolge.json` (Wahl des Besitzers) und
Geschichten mit Drehbuch nur so wenig wie möglich ändern. `Hinweis` = möglichst verbessern, kein Muss:

```bash
python3 - <<'EOF'
import glob, json, os, re, sys, unicodedata
cfg = json.load(open("studio/config.json", encoding="utf-8"))
kinder = cfg.get("made_for_kids") is True
pub = json.load(open("studio/published.json", encoding="utf-8")) if os.path.exists("studio/published.json") else []
done = {os.path.basename(str(p.get("story"))) for p in pub if isinstance(p, dict)}
VERBOTEN = {"#roblox", "#robloxstory", "#brookhaven", "#bloxburg", "#minecraft", "#lego", "#skibidi", "#brainrot"}
ok = True
for f in sorted(glob.glob("studio/stories/[0-9][0-9][0-9]-*.json") + glob.glob("studio/stories/en/[0-9][0-9][0-9]-*.json")):
    if os.path.basename(f) in done:
        continue
    s = json.load(open(f, encoding="utf-8"))
    if s.get("alt"):
        continue
    fehler, hinweis = [], []
    en = str(s.get("sprache", "de")).lower().startswith("en")
    fehlt = [k for k in ("title", "hook", "text", "description", "hashtags") if k not in s]
    if fehlt:
        fehler.append("Feld fehlt: " + ", ".join(fehlt))
    else:
        t, titel = s["text"], s["title"]
        w = len(t.split())
        von = 60 if s.get("teil") else 100  # Teile einer Serie dürfen 30 s kurz sein
        if not von <= w <= 175: fehler.append(f"{w} Wörter statt {von}-175")
        elif en and w > 160: hinweis.append(f"{w} Wörter: englische Stimme spricht langsamer, Ziel höchstens 160 für 60 s")
        if len(titel) > 60: fehler.append(f"Titel hat {len(titel)} Zeichen (max 60)")
        elif len(titel) > 50: hinweis.append(f"Titel hat {len(titel)} Zeichen (Ziel höchstens 50)")
        if sum(unicodedata.category(c) == "So" for c in titel) > 1: fehler.append("mehr als 1 Emoji im Titel")
        if any(unicodedata.category(c) == "So" for c in t): fehler.append("Emoji im Sprechtext")
        if re.search(r"[()\[\]{}]", t): fehler.append("Klammern im Sprechtext")
        if len(s["hook"]) > 30: fehler.append(f"hook hat {len(s['hook'])} Zeichen (max 30)")
        h = s["hashtags"]
        if not (isinstance(h, list) and len(h) == 3 and all(isinstance(x, str) and x.startswith("#") and " " not in x for x in h)):
            fehler.append("genau 3 Hashtags, jeder mit # und ohne Leerzeichen")
        else:
            klein = {x.casefold() for x in h}
            if klein & VERBOTEN: fehler.append("verbotener Hashtag: " + ", ".join(sorted(klein & VERBOTEN)))
            if not any("animat" in h for h in klein): fehler.append("ein Animations-Hashtag fehlt (#animation, #BlockyAnimation, #AnimatedStory)")
            if "#fürkinder" in klein and not kinder: fehler.append("#fürkinder nur bei made_for_kids true")
            if not en and "#eckhausen" not in klein: hinweis.append("#eckhausen fehlt")
        saetze = [x for x in re.split(r"(?<=[.!?:])\s+", t.strip()) if x]
        lang = [f"S{i:02d}" for i, x in enumerate(saetze, 1) if len(x.split()) > 12]
        if lang: hinweis.append("Sätze über 12 Wörter: " + ", ".join(lang))
        lw = sorted({x for x in re.findall(r"[^\W\d_]+", t) if len(x) > 18})
        if lw: hinweis.append("Wörter über 18 Buchstaben: " + ", ".join(lw))
        if re.search(r"\d", t): hinweis.append("Ziffern im Sprechtext (kleine Zahlen als Wort)")
        if "computer" in s["description"].lower(): hinweis.append("Hinweis-Satz aus der Beschreibung nehmen (nur kleiner Text)")
        if kinder and "?" in s["description"]: hinweis.append("Frage in der Beschreibung trotz Für Kinder")
        if not str(s.get("varianten", "")).strip(): hinweis.append("Feld varianten fehlt")
    print(f, "OK" if not fehler else "FEHLER: " + "; ".join(fehler), "| Hinweis: " + "; ".join(hinweis) if hinweis else "")
    ok = ok and not fehler
sys.exit(0 if ok else 1)
EOF
```

Geschichten des Besitzers ohne `varianten` (z. B. 008, 009): die Kürzel im Kopf bestimmen und erst in
Schritt 9 in den Verlauf schreiben – die Datei dafür nicht ändern.

**2.5 Festlegen:** `python3 studio/queue.py` noch einmal. `STORY` nach 2.2 – daraus `SLUG`, `NNN`,
`DREHBUCH`, `TITEL`. Gibt es keine nutzbare Geschichte (und ließ sich keine schreiben): heute kein
Video – Schritt 9 mit Status `kein Video: keine Geschichte`, dann Abschluss.
**→ Speichern „Geschichte NNN ist heute dran“** (nur der Fortschritt: `Status: läuft`, Erledigt bis 2).

## Schritt 3 – Stimme

```bash
mkdir -p work
rm -f work/NNN.mp3 work/NNN.zeiten.json work/NNN-film.mp4 work/NNN.mp4 work/NNN-*.jpg work/NNN-render.log
python3 studio/tts.py --story STORY --out work/NNN.mp3 --zeiten work/NNN.zeiten.json
python3 -c "import json; z = json.load(open('work/NNN.zeiten.json')); print(len(z['saetze']), 'Sätze,', z['dauer'], 's Stimme')"
```

- `tts.py` spricht Satz für Satz mit der kostenlosen Stimme und schreibt die echten Satzzeiten
  (`--zeiten`). Stimme und Zeiten gehören zusammen – nie Zeiten aus einem anderen Lauf benutzen.
- Exit-Code ≠ 0: nach 30 Sekunden einmal wiederholen; dann `python3 studio/tts.py --vorbereiten` und
  noch einmal. Klappt es nicht: Abbruch – **ohne Stimme kein Video**. Meldung mit der Fehlertabelle
  einordnen.
- **Länge:** Die Stimme (`dauer`) darf höchstens `MAX` − 0,6 s lang sein (das Video läuft 0,6 s länger).
  Ist sie länger: in `STORY` ein bis zwei Sätze oder Satzteile in der Mitte kürzen (Hook-Satz und Ende
  bleiben) und Schritt 3 wiederholen – höchstens 2 Kürzungen, dann Abbruch. Gibt es schon ein Drehbuch,
  danach seine Satz-Anker anpassen (die Satznummern verschieben sich). Liegt die Länge nur außerhalb
  der Variante: Hinweis im Abschluss, kein Grund zum Kürzen.
- Stimmvariante (`gehirn/varianten.md`, V): Standard ist V1. V2/V3 nur, wenn der Wochenbericht es
  vorgibt: `--rate 1.15 --pause 0.35` bzw. `--rate 1.05 --pause 0.45`.

**→ Speichern „Stimme für NNN“** (sichert eine gekürzte Geschichte und den Fortschritt).

## Schritt 4 – Drehbuch

`queue.py` zeigt bei `Drehbuch dafür`, ob es `DREHBUCH` schon gibt.

**4.1 Schreiben** (wenn es fehlt): nach `studio/anim/DREHBUCH.md` (mindestens §1–§3, §5, §7, §10, §11
lesen; die Datei ist lang – in Teilen lesen) mit Namen **nur** aus `studio/anim/KATALOG.md` (gezielt
mit grep suchen). Dazu `FORMAT.md` §5 und §6. Wähle die Varianten O (Orte), L (Licht) und K
(Kamera-Stil) aus `gehirn/varianten.md` – anders als im letzten Video, wenn es die Geschichte zulässt.

- **Ein Satz = ein Bild:** Jeder Satz wird wörtlich gezeigt; Schnitte auf Satz-Anker (`"S04"`,
  `"S04~Kuchen"`), nie auf feste Sekunden. Das erste Bild (0,0 s) zeigt sofort das Verrückte – kein
  Vorspann, kein Logo, kein Titeltext.
- Einstellungen im Mittel 1,5–2 s, 0,7–3,5 s, **nie länger als 3,6 s** (bei 50 s etwa 25–33
  Einstellungen). Höhepunkt: 4–6 kurze Einstellungen, dann 2–3 s Halt (`weissblitz`). Schlussbild
  2,5–3 s, danach `"ende": {"uebergang": "schwarzblende", "dauer": 1}`.
- Bildgrößen mischen (`FORMAT.md` §5), nie zweimal hintereinander dieselbe Größe auf dieselbe Figur;
  Kamera meist `leicht_ran`, `ranfahren` für Enthüllungen, nie `wackeln`. Licht: Hook
  `goldene_stunde` (Nacht-Ideen `nacht`), Alltag `tag`/`innen_gemuetlich`, Spannung `daemmerung`,
  Wunder `weissblitz` (höchstens 3–4), Ende warm. 2–4 Orte, 1–2 Figuren pro Einstellung, Gefühle über
  die Gesichter.
- **Untertitel-Band frei:** keine Gesichter und Pointen in 54–63 % der Bildhöhe (dort steht das Wort).
- **Serienfiguren sehen immer gleich aus:** den Block aus `python3 studio/serien.py figur ID` übernehmen
  (alle Figuren: `python3 studio/serien.py liste`). Gibt es sie dort noch nicht: ein eigenes, unverwechselbares Aussehen festlegen (eigene Farbe und Frisur, `FORMAT.md` §9).
- Schrift im Bild in der Sprache der Geschichte (Englisch: Tabelle in `ENGLISCH.md` §5), keine echten Marken.

Sobald `--pruefen` (4.2) keine Fehler mehr meldet: **→ Speichern „Drehbuch NNN geschrieben“**.

**4.2 Prüfen und ansehen** (auch wenn das Drehbuch schon da war – jetzt mit den echten Zeiten):

```bash
node studio/anim/render.cjs --drehbuch DREHBUCH --zeiten work/NNN.zeiten.json --pruefen
node studio/anim/render.cjs --drehbuch DREHBUCH --zeiten work/NNN.zeiten.json --vorschau work/NNN-bogen.jpg
```

- `--pruefen` muss Exit-Code 0 haben. Fehler nennen Zeile, Szene und Einstellung (`DREHBUCH.md` §13);
  alle beheben. Warnungen ernst nehmen und möglichst beheben.
- **Den Kontaktbogen `work/NNN-bogen.jpg` mit dem Read-Werkzeug ansehen** – je Einstellung ein Bild
  mit Nummer, Zeit und Satz. Prüfe jede Einstellung:
  1. Zeigt sie, was ihr Satz sagt? Ist die Hauptsache sofort zu erkennen?
  2. Ist die Figur ganz zu sehen – nicht verdeckt, nicht abgeschnitten, nicht in Wänden oder Möbeln?
  3. Kein Gesicht und keine Pointe im Untertitel-Band (54–63 % der Höhe)?
  4. Nicht leer, zu dunkel oder langweilig? Erstes Bild verrückt, letztes Bild stark?
- Zweifelsfälle als Einzelbild ansehen:
  `node studio/anim/render.cjs --drehbuch DREHBUCH --zeiten work/NNN.zeiten.json --bild S04+0.5 work/NNN-s04.jpg`
- Verbessern (anderes Preset, `winkel`, `ansicht`, Figuren umstellen) und 4.2 wiederholen, bis **jede
  Einstellung trägt** – höchstens 6 Runden. Danach: Sind nur Kleinigkeiten übrig, weiter mit Hinweis;
  ist etwas kaputt, Rückfall wie in Schritt 5.

**→ Speichern „Drehbuch NNN geprüft“** (mit den Kürzeln O, L, K im Fortschritt).

## Schritt 5 – Film rendern

```bash
timeout 40m node studio/anim/render.cjs --drehbuch DREHBUCH --zeiten work/NNN.zeiten.json \
    --out work/NNN-film.mp4 > work/NNN-render.log 2>&1
echo "render_exit=$?"
tail -n 5 work/NNN-render.log
```

- Dauer: etwa 7–9 Minuten für 60 s Film (mehrere Browser parallel, Standard `--worker` = Anzahl
  CPU-Kerne, höchstens 4). Im Vordergrund bricht das Bash-Werkzeug nach 10 Minuten ab: den Befehl mit
  `run_in_background` und `timeout` 2700000 (45 Minuten – ohne Angabe beendet das Werkzeug ihn schon
  nach 30) starten und auf sein Ende warten. Nie zwei Renderläufe gleichzeitig starten.
- `render_exit=0`: Der Film ist stumm, 1080 × 1920 und so lang wie die Stimme + 0,6 s. Kurz prüfen:
  `ffprobe -v error -show_entries format=duration -of csv=p=0 work/NNN-film.mp4`.
- **Rückfall** bei einem Fehler (`tail -n 30 work/NNN-render.log` lesen) – genau einmal:
  - Browser abgestürzt, `Chromium startet nicht`, zu wenig Speicher: noch einmal mit `--worker 2`.
  - Drehbuch-Fehler (`Fehler: …, Zeile …`) oder Zeitüberschreitung (`render_exit=124`): das Drehbuch
    **einmal vereinfachen** (weniger Einstellungen, einfachere Aktionen, weniger Effekte, ein anderer
    Ort aus dem Katalog), 4.2 wiederholen, speichern, dann noch einmal rendern.
  - Scheitert auch das: Abbruch – heute kein Video. Drehbuch und Geschichte sind gespeichert; der
    nächste Lauf versucht es wieder.

**→ Speichern „Film NNN gerendert“**.

## Schritt 6 – Schnitt mit Stimme, Untertiteln und eigenem Ton

```bash
python3 studio/make_video.py --story STORY --voice work/NNN.mp3 --zeiten work/NNN.zeiten.json \
    --film work/NNN-film.mp4 --captions wort --ton DREHBUCH --out work/NNN.mp4
```

- Ergebnis: 1080 × 1920, die Stimme, genau ein Wort Untertitel (Wortmitte bei 58 % der Bildhöhe,
  Schrift Lilita One), kein Hook-Text im Bild – dazu unsere **eigenen Geräusche** passend zu den Bildern
  (`--ton DREHBUCH`: dasselbe Drehbuch und dieselben Zeiten wie beim Rendern). Nie `--music` – keine
  fremde Musik.
- **Ton-Variante (Bereich X):** Vorgabe aus `studio/config.json` `"ton"` – zurzeit
  `{"geraeusche": "an", "musik": "aus"}` = **X1** (Wunsch des Besitzers: alles außer Hintergrundmusik, die
  legt er selbst in der App darüber). Nur wenn er eigene Musik wieder will: `"musik": "an"` (Stimmung aus
  dem Feld `"musik"` der Geschichte oder dem Drehbuch) = X2. Die Ausgabe zeigt `Ton: X1 (… eigene
  Geräusche …)` – das X-Kürzel kommt in die Varianten (Schritt 9). Neben dem Video liegt dann
  `work/NNN.mp4.ton.json`; dort lassen (`uebergabe.py` liest es).
- **Korrektur-Datei (freiwillig):** Passt ein Geräusch nicht zum Bild (z. B. Effekt außerhalb des Bilds),
  neben das Drehbuch eine Datei mit demselben Namen und der Endung `.toene.json` legen (Englisch:
  `studio/drehbuecher/en/SLUG.toene.json`) und Schritt 6 wiederholen:
  `{"aus": ["effekt:muenzen@S20+0.15"], "dazu": [{"zeit": "S05+0.3", "geraeusch": "pling"}], "musik": "aus"}`
  (Muster und Quellen-Namen zeigt `node studio/anim/toene.cjs --drehbuch DREHBUCH --zeiten work/NNN.zeiten.json --liste`).
  `"zeit"` ist der sichtbare Moment – das Programm legt das Geräusch selbst passend davor (Wusch am Satzanfang:
  Höhepunkt kurz vor dem ersten Wort). Eine Zeile `Hinweis: Geräusch „…“ bei … s ist unter der Stimme kaum
  hörbar` heißt: das Geräusch liegt mitten im Sprechen; ist es für die Geschichte wichtig, mit `"dazu"` in eine
  Sprechpause legen (und das alte mit `"aus"` weg). Mit speichern.
- **Rückfall:** Scheitert `make_video.py` mit `--ton` aus einem Grund, der nicht am Befehl liegt (z. B.
  `Fehler: … fehlt numpy` / `… fehlt node` / `… fehlen die Pakete der Animation` / `Der Ton-Plan … ist
  fehlgeschlagen` / `Der eigene Ton ließ sich nicht bauen` / `Die Stimme … ließ sich für den eigenen Ton nicht
  lesen` / `ffmpeg ist fehlgeschlagen`): bei numpy einmal `python3 -m pip install numpy` und wiederholen, sonst
  Schritt 6 **einmal ohne** `--ton` wiederholen (Variante X0, nur Stimme) – Hinweis im Abschluss. Nie ein Video
  ohne Stimme.
- `WARNUNG: Das Drehbuch … ist neuer als der Film`: Das Drehbuch wurde nach dem Rendern geändert – Schritt 5
  wiederholen (sonst passen die Geräusche nicht genau zu den Bildern), dann Schritt 6.
- Die Ausgabe zeigt `Film: … → Video … s`. Eine Zeile `PROBLEM:` (Film passt nicht zur Stimme): Schritt
  5 einmal mit genau diesen Zeiten wiederholen, sonst Abbruch. `WARNUNG`- und `Hinweis`-Zeilen in den
  Abschluss.
- Exit-Code 1: Meldung lesen; ein Tippfehler im Befehl darf korrigiert werden, sonst Abbruch.

**→ Speichern „Video NNN geschnitten“**.

## Schritt 7 – Qualitätskontrolle

**7.1 Messen:**

```bash
V=work/NNN.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 "$V"
ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,width,height,r_frame_rate -of csv=p=0 "$V"
ffprobe -v error -select_streams a:0 -show_entries stream=codec_name -of csv=p=0 "$V"
ffmpeg -hide_banner -nostats -i "$V" -vn -af volumedetect -f null - 2>&1 | grep -E "mean_volume|max_volume"
ffmpeg -hide_banner -nostats -i "$V" -vn -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E " I:| Peak:"
ffmpeg -hide_banner -nostats -i "$V" -vf blackdetect=d=0.5:pix_th=0.10 -an -f null - 2>&1 | grep black_start || echo "keine schwarzen Stellen"
```

1. Länge: mindestens `dauer` der Stimme, höchstens `MAX` + 1.
2. Bild: `h264,1080,1920,…` (Bildrate 24–60, meist `30/1`). Ton: `aac`.
3. Lautstärke: `max_volume` höchstens −0,5 dB (nichts übersteuert), `mean_volume` über −35 dB (Ton
   nicht stumm); `I:` zwischen −15 und −12 LUFS, `Peak:` (True Peak) höchstens −1,0 dBFS.
4. Schwarz: Jede Zeile `black_start` ist ein Fehler – außer der gewollten Abblende ganz am Ende
   (`black_start` frühestens 1,5 s vor Schluss).

**7.2 Ansehen:**

```bash
V=work/NNN.mp4
ffmpeg -v error -y -i "$V" -vf "fps=1/2,scale=216:-2,tile=6x5" -frames:v 1 work/NNN-pruefbogen.jpg
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
i=0
for t in 0.5 $(python3 -c "print(round($D/2, 2))") $(python3 -c "print(round(max($D-2.5, 0), 2))"); do
  i=$((i+1)); ffmpeg -v error -y -ss "$t" -i "$V" -frames:v 1 -vf scale=540:-2 "work/NNN-bild$i.jpg"
done
python3 - <<'EOF'
import json, re, subprocess
z = json.load(open("work/NNN.zeiten.json", encoding="utf-8"))["saetze"]
for s in (z[1], z[-1]):
    t = round(s["start"] + 0.04, 2)
    wort = re.sub(r"[^\w-]", "", s["text"].split()[0])
    bild = f"work/NNN-satz{s['nr']:02d}.jpg"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", "work/NNN.mp4", "-frames:v", "1",
                    "-vf", "scale=540:-2", bild], check=True)
    print(f"{bild} bei {t} s – das Untertitel-Wort muss „{wort}“ sein")
EOF
```

Sieh dir mit dem Read-Werkzeug an: `work/NNN-pruefbogen.jpg` (ein Bild alle 2 s; schwarze Kacheln am
Ende des Bogens sind nur Füllung), `work/NNN-bild1.jpg` bis `-bild3.jpg` und die beiden `satz…`-Bilder.
Prüfe:

- In jedem Bild während der Erzählung **genau ein Wort**, weiß mit schwarzem Rand, etwas unter der Mitte,
  vollständig und lesbar (nichts abgeschnitten). Die `satz…`-Bilder zeigen genau das gemeldete Wort
  (Ton und Untertitel laufen gleich).
- Das Bild lebt: Figuren und Orte sind zu sehen, nichts schwarz, leer, verzerrt oder eingefroren (nur
  ganz am Ende darf das Bild stehen und abblenden).
- Keine Bildfehler: keine fehlenden oder grell pinken Flächen, keine Figur in einer Wand, keine
  zerrissenen Körper, kein Flackern zwischen benachbarten Bildern.
- Nichts Unpassendes: keine fremden Marken oder Namen, nichts Gruseliges, nichts Gefährliches.
- Bild 1 zeigt sofort das Verrückte aus dem ersten Satz.

**7.3 Probleme:** Untertitel oder Schnitt falsch → Schritt 6 einmal wiederholen. Bildfehler → Drehbuch
verbessern (4.2, speichern) und neu rendern (5) – einmal, wenn die Zeit reicht. Sonst Abbruch: heute
kein Video.

**→ Speichern „Video NNN geprüft“**.

## Schritt 8 – Veröffentlichen

**8a – UPLOAD:**

```bash
python3 studio/upload.py --video work/NNN.mp4 --story STORY
```

- `upload.py` nimmt Sichtbarkeit, Kategorie und „Für Kinder“ aus `studio/config.json`, ergänzt die
  Hinweis-Zeile in der Beschreibung, lässt fremde Marken-Hashtags weg, gibt `Video-ID:`, `Link:` und
  `Sichtbarkeit:` aus und trägt den Upload in `studio/published.json` ein. Exit-Codes: 0 = gut,
  1 = Netzwerk/API, 2 = Eingabe/Konfiguration, 3 = Anmeldung abgelehnt.
- Danach prüfen: Der letzte Eintrag in `studio/published.json` hat `story` = `STORY` und eine
  `video_id`. Fehlt er, obwohl die Ausgabe eine Video-ID zeigt (dann druckt `upload.py` den fertigen
  Eintrag aus), genau diesen Eintrag in die Liste schreiben.
- **Sofort → Speichern „Video NNN hochgeladen“** – erst dann weiter.
- **Nie doppelt hochladen:** Zeigt die Ausgabe eine Video-ID, war der Upload erfolgreich – nicht
  wiederholen. Ohne Video-ID höchstens ein zweiter Versuch, und nur bei Exit-Code 1 mit Netzwerkfehler
  (Zeitüberschreitung, Verbindung abgebrochen). Nie `--force`.
- Scheitert der Upload endgültig: erst `python3 studio/upload.py --abgleich` (ist das Video doch
  angekommen, steht dort `NACHGETRAGEN` – dann speichern, fertig). Sonst heute **8b** (Übergabe) und
  Warnung.
- `WARNUNG: Gewünscht war … YouTube meldet aber …`: in den Abschluss (der Besitzer prüft die
  Sichtbarkeit in der App „YouTube Studio“).

**8b – ÜBERGABE:**

```bash
python3 studio/uebergabe.py --story STORY --video work/NNN.mp4 --zettel work/NNN-hochladen.md
realpath work/NNN.mp4 studio/marke/thumbnail-brief.png work/NNN-hochladen.md
```

- **Video-Ordner (Wunsch des Besitzers, 24.12.2026):** Jedes fertige Video kommt auch in den Video-Ordner:
  die privaten Seiten „Rryum Video-Ordner“, „… 2“ und „… 3“ (Link über die Artefakt-Liste, nie ins Repo). Den Link bei
  jedem neuen Video mitschicken. Eingelegt wird es in der Haupt-Sitzung; hier nur melden, welches Video neu ist.

- Exit-Code 0: Die Geschichte steht als „übergeben“ in `studio/published.json` (ohne Video-ID), und die
  Ausgabe enthält die Schritte für die YouTube-App, den Block `TITEL` und den Block
  `BESCHREIBUNG + HASHTAGS` – genau die Texte, die `upload.py` hochladen würde. Schritt 2 richtet sich nach
  `work/NNN.mp4.ton.json`: Mit eigener Musik (X2) heißt er „keinen Sound hinzufügen“, sonst „Musik nur aus
  der YouTube-Bibliothek, leise“.
- Exit-Code 2: Meldung lesen. „steht schon in …“ = schon übergeben oder hochgeladen – nicht noch einmal
  senden, Schritt 9.
- `WARNUNG`-Zeilen (quer, zu lang – Exit-Code 0, der Eintrag steht dann schon drin): Video nicht senden,
  den Eintrag mit dem Block unten wieder entfernen, dann Abbruch.
- **Video senden:** Werkzeug `SendUserFile` mit `files` = [die drei absoluten Pfade aus `realpath`: Video,
  Vorschaubild (Brief mit der Krone), Zettel zum Kopieren], `status` `proactive` (selbst gestartet: `normal`)
  und `caption` „Neues Video: „TITEL““.
- **Sofort danach → Speichern „Video NNN übergeben“.**
- Scheitert das Senden zweimal (oder fehlt das Werkzeug): den Eintrag wieder entfernen, **→ Speichern
  „Übergabe NNN zurückgenommen“**, danach noch `bash studio/sicherung.sh arbeit/tageslauf` (sonst holt
  Schritt 0.2 den Eintrag aus einer älteren Sicherung zurück; ohne Bedarf meldet es „Nichts Neues“), und
  heute keine Übergabe (Warnung) – so kommt die Geschichte beim nächsten Lauf wieder dran:

  ```bash
  python3 - <<'EOF'
  import json
  p = "studio/published.json"
  d = json.load(open(p, encoding="utf-8"))
  if d and d[-1].get("story") == "STORY" and d[-1].get("uebergeben") is True:
      d.pop()
      json.dump(d, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
      open(p, "a", encoding="utf-8").write("\n")
      print("Eintrag entfernt")
  EOF
  ```

- **Benachrichtigen** (nur beim geplanten Lauf): Werkzeug `PushNotification` (ist es nur als „deferred“
  gelistet: erst mit ToolSearch `select:PushNotification` laden), eine Zeile unter 200 Zeichen, z. B.
  „Neues Rryum-Video fertig: „TITEL“ – Video und Text zum Hochladen sind in der Claude-App.“ Ein „nicht
  gesendet“ ist kein Fehler.
- Die Schritte und beide Kopier-Blöcke kommen in den Abschluss.

## Schritt 9 – Arbeitsgehirn und letztes Speichern

Immer – auch ohne Video und nach einem Abbruch.

1. **Frischer Stand zuerst:** `git pull --rebase --autostash origin main` – die Protokolle des Gehirns
   schreiben auch Arbeitssitzungen; direkt nach dem Pull eintragen und gleich speichern, dann gibt es
   keine Konflikte.
2. **Verlauf:** Bei einem Video eine Zeile mit allen Varianten-Kürzeln:
   `python3 studio/gehirn.py verlauf "Video NNN „TITEL“ übergeben (49 s, Standard) – Varianten: G2 H-B A2 E1 F-Pia O-schulhof L-tag K2 V1 T1 B1 X1"`
   (das X-Kürzel aus der Zeile `Ton:` von `make_video.py`; ohne eigenen Ton X0)
   (bei UPLOAD „hochgeladen“ und der Link). Ohne Video nur, wenn etwas schiefging: eine Zeile mit dem
   Grund (ohne das Wort „Varianten:“). Scheitert `gehirn.py`: Hinweis, weiter.
   **Serien-Datenbank:** neue Figuren (genauer Block aus dem Drehbuch) und den Stand der Folge in
   `studio/serien/` eintragen, dann `python3 studio/serien.py pruefen --strikt`.
3. **Gelernt:** Nur eine neue Falle mit Lösung (z. B. ein Wort, das die Stimme falsch spricht; eine
   Drehbuch-Einstellung, die nie gut aussieht):
   `python3 studio/gehirn.py gelernt "…"`. Nichts eintragen, was schon in `gehirn/gelernt.md` steht.
4. **Aufräumen:** Trendberichte (JSON), die älter als 30 Tage sind, löschen – YouTube erlaubt das
   Speichern dieser fremden API-Daten nur 30 Tage. Committet werden sie nie (`.gitignore`), nur die
   `NOTES-*.md`:

   ```bash
   DATUM=$(TZ=Europe/Berlin date +%F) python3 - <<'EOF'
   import datetime as dt, glob, os, re
   grenze = dt.date.fromisoformat(os.environ["DATUM"]) - dt.timedelta(days=30)
   for f in sorted(glob.glob("studio/trends/*.json")):
       m = re.search(r"(\d{4}-\d{2}-\d{2})", os.path.basename(f))
       if m and dt.date.fromisoformat(m.group(1)) < grenze:
           os.remove(f)
           print("gelöscht (älter als 30 Tage):", f)
   EOF
   ```

5. **`gehirn/stand.md` neu schreiben** – den Abschnitt `## Tageslauf` als Endstand: `Status: fertig`
   (bzw. `kein Video: GRUND` oder `abgebrochen: GRUND`), das Video mit Link oder Übergabe-Zeit, die
   Warteschlange (`python3 studio/queue.py`) und was der nächste Lauf wissen muss (z. B. „Teil 2/2
   erscheint morgen“, „Host gesperrt“, „Push fehlgeschlagen – Sicherung arbeit/tageslauf“).
6. **→ Speichern „TITEL“** – ohne Video: **„kein Video“**.

## Abschluss (immer, auch nach einem Abbruch)

Kurze Nachricht an den Besitzer auf Deutsch – einfache Sätze, keine Fachwörter, keine Dateinamen:

- **Was entstanden ist:** Titel und ein Satz, worum es geht; Länge in Sekunden.
- **ÜBERGABE:** „Das Video ist oben als Datei.“ Dann die Schritte für die YouTube-App und die beiden
  Kopier-Blöcke genau so, wie `uebergabe.py` sie gedruckt hat – `TITEL` und `BESCHREIBUNG + HASHTAGS`
  je in einem eigenen Code-Block, damit er sie mit einem Tipp kopieren kann. „Für Kinder“ entscheidet
  er selbst (nichts vorgeben).
- **UPLOAD:** Link `https://youtube.com/shorts/VIDEO_ID` und Sichtbarkeit. Ist das Video **privat**:
  „Zum Veröffentlichen: App „YouTube Studio“ → Inhalte → Video antippen → Bearbeiten → Sichtbarkeit →
  Öffentlich → Speichern. Willst du, dass die Videos gleich öffentlich erscheinen, schreib mir: „Stell
  auf öffentlich“.“ Hat er „Für Kinder“ noch nie entschieden (keine Zeile dazu in
  `gehirn/entscheidungen.md`): „Prüf dabei auch „Zielgruppe“ – nur du entscheidest, ob das Video für
  Kinder gemacht ist.“
- **Warteschlange:** wie viele neue Geschichten warten und welche als Nächstes kommt.
- **Warnungen** in einfachen Worten (Trends nicht geladen, Text gekürzt, Speichern fehlgeschlagen,
  Google-Zugang abgelaufen, `WARNUNG`- und `Hinweis`-Zeilen der Programme, übersprungene Ideen).

Kein Video heute (Regel 3): ein Satz („Heute kein neues Video – das letzte kam vor X Stunden. Morgen
geht es weiter.“), dazu nur, was sonst entstanden ist. Beim zweiten Lauf eines Tages, der nichts
fortzusetzen hatte, genügt dieser eine Satz.

Nach einem Abbruch: was nicht geklappt hat (ohne Schlüsselwerte) und was der Besitzer tun muss – oder
„Du musst nichts tun, beim nächsten Lauf mache ich dort weiter“, wenn der Fehler vorübergehend ist.
Passiert derselbe technische Fehler zwei Tage hintereinander: „Schreib mir in einer neuen Sitzung: „Der
Tageslauf klappt nicht“ – dann repariere ich es.“

## Zweiteiler (Teil 1/2 und Teil 2/2)

Ein Teil 2 wird nur versprochen, wenn er fertig ist (`FORMAT.md` §8). Deshalb:

1. Beide Geschichten werden zusammen geschrieben (2.3). Ist `STORY` ein Teil 1, macht der Lauf **beide
   Videos** – erst Teil 1, dann Teil 2, jeweils Schritte 3–7 (jeder Teil mit seinem eigenen `NNN`, z. B. `081-1` und
   `081-2`; jedes Speichern nennt den Teil). Scheitert einer der beiden: heute keinen von beiden veröffentlichen
   (Warnung) – der nächste Lauf setzt fort. Passt die Zeit nicht für beide (Regel 10): heute keinen
   Zweiteiler anfangen, sondern die nächste einzelne Geschichte nehmen.
2. **ÜBERGABE:** `uebergabe.py` für Teil 1, dann für Teil 2 (jeder mit eigenem `--zettel`); beide Videos,
   das Vorschaubild und beide Zettel in **einem** `SendUserFile`, danach speichern. Im Abschluss: „Teil 1 heute hochladen, Teil 2 morgen“ – mit den Kopier-Blöcken
   beider Teile.
3. **UPLOAD:** Teil 1 wie in 8a. Teil 2 mit `--privacy private`; steht `privacy` in der Einstellung auf
   `public`, zusätzlich `--publish-at "$(TZ=Europe/Berlin date -d '+1 day' +%Y-%m-%dT%H:%M:00%:z)"`
   (dann erscheint er morgen um dieselbe Zeit von selbst). Sonst stellt der Besitzer Teil 2 morgen
   selbst auf öffentlich – im Abschluss sagen.
4. Am nächsten Tag greift 0.3 („(Part 2)“ bzw. „(Teil 2/2)“, jünger als 30 Stunden): kein neues Video.
5. In Schritt 9 eine Verlauf-Zeile pro Teil.

## Andere Bildquellen (optional, nur auf Wunsch des Besitzers)

Hauptweg ist die Animation. Diese Wege bleiben für Sonderfälle:

**Studio-Aufnahmen** (eigene Szenen aus Roblox Studio, `studio/szenen/ANLEITUNG.md`): Geschichten mit
`"studio": true` warten auf ihre Aufnahme (`Reserviert, warten auf Aufnahme` bei `queue.py`).

```bash
python3 studio/fetch_gameplay.py --tag szenen --dest aufnahmen
python3 studio/queue.py
```

- Exit-Code 0 = geladen; 2 oder 3 = noch keine Aufnahmen (normal, weiter); 1 = Fehler → nach 30
  Sekunden einmal wiederholen, sonst Warnung und ohne Aufnahmen weiter. `aufnahmen/` wird nie committet.
- Hat eine Geschichte `Aufnahme vorhanden`, ist sie heute `STORY` (der Besitzer hat sie extra
  aufgenommen). Statt der Schritte 4–6:
  `python3 studio/make_video.py --story STORY --voice work/NNN.mp3 --zeiten work/NNN.zeiten.json --scene "AUFNAHME" --out work/NNN.mp4`
  (`AUFNAHME` = Datei hinter `Aufnahme dafür`; ohne `--seed`; Untertitel unten). Die Ausgabe zeigt
  Startklappe, Bildausschnitt und Streckfaktor: keine Zeile `PROBLEM:`, `Startklappe` mit Zeit,
  Streckfaktor 0,75–1,33. In 7.2 zusätzlich: nichts Magentafarbenes (Rest der Klappe), keine
  Studio-Oberfläche, Bild ganz gefüllt; kurze gewollte Abblenden unter 1 s sind erlaubt. Problem mit
  der Aufnahme: diese Geschichte heute nicht veröffentlichen, sondern im Abschluss sagen, was nicht
  stimmt (neu aufnehmen: im Release „szenen“ die alte Datei löschen und die neue mit demselben Namen
  hochladen) – und die nächste Geschichte nach 2.2 als Animation machen, wenn die Zeit reicht.

**Gameplay** – nur, wenn in `studio/config.json` `"modus": "gameplay"` steht (der Besitzer hat es
ausdrücklich verlangt): `python3 studio/fetch_gameplay.py` (lädt das Release „gameplay“ nach
`gameplay/`; Exit-Code 2 oder 3 = kein Gameplay → Abschluss: `studio/SETUP.md`, Teil B), dann statt
der Schritte 4–6
`python3 studio/make_video.py --story STORY --voice work/NNN.mp3 --gameplay gameplay/ --out work/NNN.mp4 --seed N`
(`N` = Nummer ohne führende Nullen; Hook-Text oben, Untertitel in der Mitte). Bildproblem: einmal mit
`--seed` N+1000.

## Fehlertabelle

Teile und Schritte beziehen sich auf `studio/GOOGLE-VERBINDEN.md` (die Anleitung des Besitzers).

| Meldung enthält | Bedeutung | Was tun |
|---|---|---|
| `invalid_grant` | Dauer-Zugang abgelaufen oder widerrufen | heute ÜBERGABE. Besitzer: Teil 3, Schritt 9 prüfen („In production“?), dann Teil 4 und in Teil 5 nur `YT_REFRESH_TOKEN` ersetzen |
| `invalid_client` | Client ID oder Secret falsch | heute ÜBERGABE. Besitzer: in Teil 5 neu eintragen (Secret verloren: in Teil 3 ein neues anlegen), dann Teil 4 und 5 |
| `unauthorized_client` | Token gehört zu einem anderen Client | heute ÜBERGABE. Besitzer: Teil 4 mit „Use your own OAuth credentials“, dann Teil 5 |
| `Recht Hochladen: NEIN`, `insufficientPermissions` | beim Erlauben fehlte ein Haken | heute ÜBERGABE. Besitzer: Teil 4 ab Schritt 3, alle Haken setzen, dann Teil 5 |
| `youtubeSignupRequired`, „keinen YouTube-Kanal“, falscher Kanal | mit dem falschen Konto erlaubt | heute ÜBERGABE. Besitzer: Teil 4 mit dem Konto von Rryum, Rryum wählen, dann Teil 5 |
| `quotaExceeded`, `rateLimitExceeded`, `dailyLimitExceeded` | Tageskontingent aufgebraucht | nicht wiederholen. Upload heute als ÜBERGABE, Trends morgen |
| `uploadLimitExceeded` | Upload-Limit des Kanals erreicht | heute ÜBERGABE |
| `SERVICE_DISABLED`, `accessNotConfigured` | Schnittstelle im Google-Projekt aus | Besitzer: Teil 1, Schritt 4 (YouTube Data API) bzw. 5 (YouTube Analytics API) |
| `API_KEY_INVALID`, `keyInvalid`, `API_KEY_EXPIRED` | Trends-Schlüssel falsch | Trends heute ohne. Besitzer: Teil 2, dann Teil 5 |
| `API_KEY_SERVICE_BLOCKED` | Schlüssel darf die Data API nicht nutzen | Besitzer: Teil 2, Schritt 5 |
| `API_KEY_IP_ADDRESS_BLOCKED`, `…REFERRER…`, `ipRefererBlocked` | Schlüssel eingeschränkt | Besitzer: Teil 2, Schritt 4 („None“) |
| Proxy: „not allowed“, `request blocked`, 403 vom Proxy | Netzwerk der Umgebung sperrt einen Host | Host im Abschluss nennen. Für die Stimme braucht es `huggingface.co` und `us.aws.cdn.hf.co`. Der Besitzer stellt nichts selbst ein: „Schreib mir: „Mach jetzt ein Video“ – dann frage ich dich nach der Freigabe.“ (Eine Sitzung mit ihm schlägt die Änderung der Umgebung vor; der Tageslauf selbst nie.) |
| `tts.py`: `Fehler: …` | Stimme nicht erzeugt | 0.6 bzw. Schritt 3; steht in `studio/config.json` `"stimme": "google"` und Google meldet einen Fehler: einmal mit `--engine piper` (kostenlos), Hinweis im Abschluss |
| `npm ci`: `ENOTFOUND`, `ETIMEDOUT`, `E403` | Paket-Registry nicht erreichbar | einmal wiederholen, sonst Abbruch |
| `render.cjs`: `Playwright ist nicht installiert`, `Chromium startet nicht` | Animationsumgebung kaputt | Abbruch (technischer Fehler); nie `playwright install` |
| `render.cjs`: `Fehler: …, Zeile …` | Fehler im Drehbuch | 4.2 bzw. Rückfall in Schritt 5 |
| `make_video.py`: `PROBLEM: Film passt nicht zur Stimme` | Film mit anderen Satzzeiten gerendert | Schritt 5 mit `--zeiten work/NNN.zeiten.json` wiederholen |
| `make_video.py`: `--zeiten passt nicht` o. Ä. | Stimme und Zeiten aus verschiedenen Läufen | Schritt 3 neu, dann 4.2–6 |
| `make_video.py` mit `--ton`: `fehlt numpy`, `fehlt node`, `fehlen die Pakete der Animation`, `Ton-Plan … fehlgeschlagen`, `Der eigene Ton ließ sich nicht bauen`, `… für den eigenen Ton nicht lesen`, `ffmpeg ist fehlgeschlagen` | eigener Ton nicht möglich | numpy: einmal `python3 -m pip install numpy`; sonst Schritt 6 einmal ohne `--ton` (X0), Hinweis im Abschluss |
| `make_video.py`: `WARNUNG: Das Drehbuch … ist neuer als der Film` | Drehbuch nach dem Rendern geändert | Schritt 5 wiederholen, dann Schritt 6 |
| `make_video.py`: `Korrektur-Datei …` | Fehler in `SLUG.toene.json` | Meldung lesen und die Datei reparieren (oder `--ton` ohne sie: Datei umbenennen), Schritt 6 wiederholen |
| `uebergabe.py`/`upload.py`: „steht schon in“ | Geschichte schon übergeben oder hochgeladen | nicht noch einmal; `queue.py` prüfen |
| `push_ok=0`, `rejected`, `CONFLICT` | Speichern nach `main` hat nicht geklappt (Sperre, Netz, gleichzeitige Änderung) | Sicherungszweig `arbeit/tageslauf` (Abschnitt „Speichern“); der nächste Lauf holt ihn in 0.2 |
| `gehirn.py`: „sieht aus wie ein Schlüssel …“ | Text enthält etwas wie eine Adresse oder einen Code | ohne diesen Teil neu formulieren |
| Fehlende Variable (Name in der Meldung) | Schlüssel nicht eingetragen | kein Fehler im Modus ÜBERGABE; sonst Tabelle in 0.7 |
