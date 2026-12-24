# Studio – der Autopilot für „Rryum“ (animierte Klötzchen-Shorts)

Jeden Tag ein neues Short auf Englisch: eine eigene Geschichte über Götter und besondere Fähigkeiten,
immer mit einem echten Plot-Twist (Maßstab: Film 012 „Jack Can Stop Time“) – gefühlvolle, kostenlose
Erzählstimme, Animation aus einem Drehbuch, eigene Geräusche ohne Musik, Untertitel Wort für Wort,
1080 × 1920, 50–60 Sekunden. Alles läuft automatisch in der Cloud.

- **Einrichtung:** [SETUP.md](SETUP.md) – zum Start ist nichts nötig; Google, Gameplay und Studio-Szenen
  sind freiwillig.
- **Täglicher Lauf:** [DAILY.md](DAILY.md) – das Runbook, das Claude Schritt für Schritt abarbeitet
  (geplant zweimal am Tag in der Sitzung „Rryum Tageslauf“, oder auf „Mach jetzt ein Video“).
- **Inhalt:** [FORMAT.md](FORMAT.md) (Regelbuch für gute Videos) · [ideen.md](ideen.md) (Ideen-Liste) ·
  [anim/DREHBUCH.md](anim/DREHBUCH.md) (Drehbücher schreiben) · [anim/KATALOG.md](anim/KATALOG.md) (alle
  Orte, Figuren, Requisiten, Effekte – automatisch erzeugt) · [ENGLISCH.md](ENGLISCH.md) (englische Videos:
  Übersetzen, Glossar, englische Stimme) · [pakete/](pakete) (fertig geplante Filme) ·
  [serien/](serien) (alle Figuren und Serien).
- **Google (freiwillig):** [GOOGLE-VERBINDEN.md](GOOGLE-VERBINDEN.md) – Anleitung für den Besitzer.
- **Arbeitsgehirn:** [../gehirn/README.md](../gehirn/README.md) – Stand, Entscheidungen, Varianten,
  Erfahrungen, Verlauf.

## Ablauf eines Videos

1. Stand holen, Arbeitsgehirn lesen – ein unterbrochener Lauf wird fortgesetzt, nicht wiederholt.
2. Optional: Trends (nur Metadaten) und eigene Zahlen.
3. Geschichte: die nächste aus der Warteschlange (`queue.py`; zuerst `reihenfolge.json`) oder eine neue
   aus `ideen.md` – mit Varianten aus `gehirn/varianten.md`, damit jedes Video anders wird.
4. Stimme mit echten Satzzeiten → Drehbuch → Animationsfilm → Schnitt mit Ein-Wort-Untertiteln und
   eigenen Geräuschen (Variante X1, ohne Musik) → Kontrolle (Zahlen und Bilder).
5. **Ohne Google:** Übergabe – das Video kommt in die Claude-App, der Besitzer lädt es mit der
   YouTube-App hoch. **Mit Google:** Upload auf den Kanal.
6. Nach jedem Schritt speichern (Commit + Push nach `main`, sonst Sicherungszweig `arbeit/tageslauf`).

## Programme

Python-Skripte laufen mit `python3 studio/<name>.py`, brauchen nur die Standardbibliothek (der eigene Ton in
`studio/ton/` zusätzlich numpy) und zeigen mit `--help` ihre Optionen.

| Programm | Aufgabe | braucht |
|---|---|---|
| `queue.py` | Warteschlange: Reihenfolge (`reihenfolge.json` → neue → „alt“), Status, ob es ein Drehbuch gibt, nächste Geschichte, freie Nummer, letzter Upload oder letzte Übergabe, nötige neue Geschichten (`--json`); `--timings` = geschätzte Satzzeiten | – |
| `tts.py` | Erzählstimme als MP3 – kostenlos mit Piper (`de_DE-thorsten-medium`), Google nur mit `"stimme": "google"`, englisch (`"sprache": "en"`) mit Chatterbox; `--zeiten` = echte Satzzeiten, `--vorbereiten [--sprache en]` = Stimme einrichten | ffmpeg; lädt die Stimme einmalig nach `~/.cache/rryum/` |
| `piper_sprechen.py` | Helfer von `tts.py`, läuft in der eigenen Piper-Umgebung; `--phonemize` zeigt die Aussprache neuer Namen | – |
| `chatterbox_sprechen.py`, `kokoro_sprechen.py` | Helfer von `tts.py` für die englische Stimme (`"sprache": "en"`, [ENGLISCH.md](ENGLISCH.md)): Chatterbox mit Prüfung jedes Satzes durch eine Spracherkennung, Kokoro als Alternative | eigene Umgebungen in `~/.cache/rryum/` (`tts.py --vorbereiten --sprache en`) |
| `wortzeiten.py` | misst nach der englischen Stimme, wann jedes Wort beginnt (Spracherkennung), und schreibt es als `"woerter"` in die Zeiten-Datei – Untertitel und Wort-Anker `S03~wort` nehmen dann die echten Zeiten | die englische Stimme (`tts.py --vorbereiten --sprache en`) |
| `pausen.py` | fügt nach einzelnen Sätzen Stille in die fertige Stimme ein (wortlose Kämpfe, Schreckmomente) und verschiebt Satz- und Wortzeiten mit; erst starten, wenn `wortzeiten.py` fertig ist (`python3 studio/pausen.py ORDNER 23=1.0 61=0.8`) | numpy, ffmpeg |
| `ruhe.py` | Vorprüfung ohne Rechnen: findet im Drehbuch Sätze, in denen fast nichts passiert (`python3 studio/ruhe.py --drehbuch X.json --zeiten zeiten.json`) |
| `bewegung.py` | prüft den fertigen Film Satz für Satz: bewegt sich etwas, und ist die erste Sekunde stark genug? (`python3 studio/bewegung.py --film FILM.mp4 --zeiten zeiten.json`; Pflicht vor jeder Übergabe) | ffmpeg |
| `anim/render.cjs` | Drehbuch → stummer Animationsfilm 1080 × 1920; `--pruefen`, `--vorschau` (Kontaktbogen), `--bild`, `--worker` (`node studio/anim/render.cjs --hilfe`) | Node, Playwright/Chromium (im Container), `npm ci` in `anim/` |
| `make_video.py` | fertiges Short: Film + Stimme + Ein-Wort-Untertitel (`--film --zeiten --captions wort`), eigener Ton mit `--ton DREHBUCH` (Geräusche; `--musik` nur auf Wunsch) und `VIDEO.ton.json` daneben; auch Gameplay (`--gameplay`) oder Studio-Aufnahme (`--scene`) | ffmpeg; für `--ton` numpy und Node |
| `anim/toene.cjs` | Drehbuch → Ton-Plan: wann welches eigene Geräusch, Teppiche, Musik-Stimmung (`--liste` zeigt alles mit Quelle); Korrektur-Datei `DREHBUCH.toene.json` | Node |
| `ton/geraeusche.py` | eigene Geräusche, alles selbst berechnet (`--liste`, `--name`, `--alle`, `--bild`) | numpy |
| `ton/musik.py` | eigene Musik in 7 Stimmungen, selbst erfunden (nur Variante X2 – zurzeit aus) | numpy |
| `ton/mischen.py` | baut für `make_video.py` die Geräusch- und die Bett-Spur (Pegel zur Stimme, Wort-Schutz, Teppiche, Musik) | numpy |
| `uebergabe.py` | Übergabe ohne Google: Eintrag in `published.json`, Schritte und Texte für die YouTube-App (`--nur-text` zeigt nur den Text, `--zettel DATEI` schreibt den Zettel zum Kopieren) | – |
| `upload.py` | Upload auf den Kanal + Eintrag in `published.json`; `--abgleich` gleicht mit dem Kanal ab | `YT_*` |
| `google_check.py` | prüft den Google-Zugang Teil für Teil und sagt, was zu wiederholen ist – zeigt nie Werte | `YT_*`, `GOOGLE_API_KEY` |
| `yt_auth.py` | Anmeldung bei YouTube (gemeinsam für die anderen); allein: Kanal prüfen | `YT_*` |
| `stats.py` | Zahlen unserer Videos für den Wochenbericht | `YT_*` |
| `trends.py` | Trendbericht – nur Metadaten, nie fremde Videos | `GOOGLE_API_KEY` |
| `fetch_gameplay.py` | lädt das Release „gameplay“ nach `gameplay/`, mit `--tag szenen` die Studio-Aufnahmen nach `aufnahmen/` | – |
| `serien.py` | Figuren und Serien (`serien/figuren.json`, `serien/serien.json`): `figur ID` zeigt das Aussehen für Drehbücher, `pruefen --strikt` findet Widersprüche | – |
| `obsidian.py` | baut aus dem Arbeitsgehirn einen fertigen Obsidian-Ordner (ZIP) mit Gedankenkarte | – |
| `gehirn.py` | Arbeitsgehirn: `entscheidung`, `gelernt`, `verlauf` eintragen, `suchen`, `zeigen`, `varianten` prüfen (lehnt alles ab, was wie ein Schlüssel aussieht) | – |
| `sicherung.sh` | `bash studio/sicherung.sh arbeit/<thema>` – Zwischenstand auf einen Sicherungszweig, ohne den Arbeitsstand zu ändern | git |

`YT_*` = `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN`. Alle Schlüssel stehen nur in den
Umgebungsvariablen der Cloud-Umgebung (GOOGLE-VERBINDEN.md, Teil 5) und werden nie ausgegeben.

## Dateien und Ordner

| Pfad | Inhalt |
|---|---|
| `config.json` | Einstellungen: Sichtbarkeit (`privacy`), „Für Kinder“ (`made_for_kids`), Kategorie, Stimme, Satzpause, `modus` (`animation` oder `gameplay`), eigener Ton (`ton`: `geraeusche` an/aus, `musik` aus/an/Stimmung – Standard X1), Warteschlange (`queue_min`), maximale Länge, Suchbegriffe für Trends |
| `stories/NNN-*.json` | Geschichten: `title`, `hook`, `text`, `description`, `hashtags`, `varianten`; `"alt": true` = aus der Gameplay-Zeit (001–007, kommen zuletzt); `"studio": true` = für eine Studio-Aufnahme reserviert (setzt nur der Besitzer) |
| `reihenfolge.json` | Wunsch-Reihenfolge des Besitzers – diese Geschichten kommen zuerst |
| `drehbuecher/NNN-*.json` | Drehbücher, gleicher Name wie die Geschichte (`000-demo.json` = Beispiel); freiwillig `NNN-*.toene.json` = Korrektur der Geräusche |
| `ton/` | eigener Ton: `geraeusche.py`, `musik.py`, `mischen.py`, `zuordnung.json` (welches Geräusch zu welchem Effekt, welcher Aktion, welchem Übergang) |
| `anim/` | Animations-Maschine (Three.js in Headless-Chromium): `render.cjs`, `engine/`, `DREHBUCH.md`, `KATALOG.md`, `katalog/` (Bilder der Orte), `tests/` |
| `fonts/` | Untertitel-Schrift Lilita One (Lizenz: `OFL.txt`) |
| `published.json` | alle Uploads und Übergaben (Geschichte, Titel, Zeit, Video-ID oder „übergeben“) |
| `szenen/` | optional: Szenen-Pläne `NNN-*.md`, `VORLAGE.md`, `ANLEITUNG.md` für Roblox-Studio-Aufnahmen |
| `trends/` | Trendberichte `JJJJ-MM-TT.json` (fremde API-Daten: nur lokal, nach 30 Tagen gelöscht) und Notizen `NOTES-*.md` (werden committet) |
| `reports/` | Wochenberichte `WEEK-*.md` (werden committet), Zahlen `stats-*.json` (nur lokal) |
| `tests/` | Offline-Tests (unten) |
| `../gehirn/` | Arbeitsgehirn: `stand.md` (mit Abschnitt „Tageslauf“), `KARTE.md`, `varianten.md`, `entscheidungen.md`, `gelernt.md`, `anleitungen.md`, `verlauf.md` |
| `work/`, `gameplay/`, `aufnahmen/` | nur lokal (Zwischendateien, Gameplay, Studio-Aufnahmen) – nie committen |

## Ein Video von Hand

```bash
S=studio/stories/en/012-zauberuhr.json; D=studio/drehbuecher/en/012-zauberuhr.json
python3 studio/queue.py
python3 studio/tts.py --vorbereiten --sprache en               # einmal je Container (lädt die Stimme, etwa 4 GB)
python3 studio/tts.py --story $S --out work/012.mp3 --zeiten work/012.zeiten.json
python3 studio/wortzeiten.py --stimme work/012.mp3 --zeiten work/012.zeiten.json      # echte Wortzeiten (Englisch)
node studio/anim/render.cjs --drehbuch $D --zeiten work/012.zeiten.json --pruefen
node studio/anim/render.cjs --drehbuch $D --zeiten work/012.zeiten.json --vorschau work/012-bogen.jpg
node studio/anim/render.cjs --drehbuch $D --zeiten work/012.zeiten.json --out work/012-film.mp4
python3 studio/make_video.py --story $S --voice work/012.mp3 --zeiten work/012.zeiten.json \
    --film work/012-film.mp4 --captions wort --ton $D --out work/012.mp4      # X1: eigene Geräusche
python3 studio/uebergabe.py --story $S --video work/012.mp4 --zettel work/012-hochladen.md    # ohne Google
python3 studio/upload.py --video work/012.mp4 --story $S       # mit Google
```

## Tests (offline, ohne Schlüssel)

```bash
python3 studio/trends.py --selftest
python3 studio/tests/test_upload.py        # Upload, Statistik, Abgleich gegen ein nachgebautes Google
python3 studio/tests/test_google_check.py  # Google-Prüfung (alle Fehlerfälle der Anleitung)
python3 studio/tests/test_uebergabe.py     # Übergabe ohne Google
python3 studio/tests/test_queue.py         # Warteschlange, Reihenfolge, Satzzeiten
python3 studio/tests/test_tts.py           # Stimme (echte Piper-Tests nur, wenn die Stimme schon geladen ist)
python3 studio/tests/test_film.py          # Schnitt mit Film und Ein-Wort-Untertiteln (braucht ffmpeg)
python3 studio/tests/test_scene.py         # Schnitt mit Studio-Aufnahmen (braucht ffmpeg, 1–2 Minuten)
python3 studio/tests/test_ton_mischen.py   # eigener Ton im Video: Mischung, Wort-Schutz, Ducking, X0/X1/X2 (ffmpeg, numpy)
python3 studio/tests/test_toene.py         # Drehbuch → Ton-Plan (node), Zuordnung
python3 studio/tests/test_ton_geraeusche.py  # eigene Geräusche (numpy, etwa 1 Minute)
python3 studio/tests/test_ton_musik.py     # eigene Musik (numpy, etwa 1 Minute)
python3 studio/tests/test_baukasten.py     # Baukasten des Skills roblox-szenen
python3 studio/tests/test_gehirn.py        # Arbeitsgehirn
python3 studio/tests/test_obsidian.py      # Obsidian-Ordner
python3 studio/tests/test_serien.py        # Figuren und Serien
python3 studio/tests/test_wortzeiten.py    # echte Wortzeiten der englischen Stimme
python3 studio/tests/test_ruhe.py         # Vorprüfung: stille Sätze im Drehbuch finden
python3 studio/tests/test_bewegung.py     # bewegt sich in jedem Satz etwas?
python3 studio/tests/test_anleitungen.py   # stimmen die Anleitungen mit den Programmen überein?
(cd studio/anim && npm test)               # Animations-Maschine
```
