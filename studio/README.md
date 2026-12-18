# Studio – tägliche Roblox-Story-Shorts (Autopilot für „Rryum“)

- **Einrichtung (einmalig):** [SETUP.md](SETUP.md) – Gameplay-Release, Google-Schlüssel,
  YouTube-Zugang, Eintragen in Claude.
- **Täglicher Lauf:** [DAILY.md](DAILY.md) – das Runbook, das Claude beim „Tageslauf“
  Schritt für Schritt abarbeitet.

## Ablauf pro Tag

1. **Trends:** Metadaten (Titel, Tags, Zahlen, Top-Kommentare) der gerade am schnellsten
   wachsenden Shorts lesen und daraus nur abstrakte Muster ableiten – nie fremde Videos
   herunterladen oder Inhalte übernehmen.
2. **Geschichte:** die nächste eigene Geschichte aus `stories/`; die Warteschlange wird mit
   neuen, eigenen Geschichten aufgefüllt. Vorher ein Abgleich mit den letzten Uploads des
   Kanals, damit nichts doppelt hochgeladen wird.
3. **Stimme → Video → Qualitätskontrolle → Upload**, Eintrag in `published.json`, Commit.
4. **Montags:** Wochenbericht mit den Zahlen unserer Videos.

## Skripte

Alle laufen mit `python3 studio/<name>.py`, brauchen nur die Python-Standardbibliothek und
zeigen mit `--help` ihre Optionen.

| Skript | Aufgabe | braucht |
|---|---|---|
| `fetch_gameplay.py` | lädt das eigene Gameplay aus dem GitHub-Release „gameplay“ nach `gameplay/` | – |
| `trends.py` | Trendbericht `trends/JJJJ-MM-TT.json` (nur Metadaten über die YouTube Data API) | `GOOGLE_API_KEY` |
| `tts.py` | deutsche Stimme als MP3 (Google Cloud Text-to-Speech) | `GOOGLE_API_KEY` |
| `make_video.py` | 1080×1920-Short aus Gameplay, Stimme, großen Untertiteln und Hook-Text | ffmpeg |
| `yt_auth.py` | prüft den YouTube-Zugang (OAuth); gemeinsame Hilfe für `upload.py` und `stats.py` | `YT_*` |
| `upload.py` | lädt das Video auf den Kanal hoch und trägt es in `published.json` ein | `YT_*` |
| `stats.py` | Zahlen unserer Videos für den Wochenbericht | `YT_*` |

`YT_*` = `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN`. Alle Werte stehen nur in
den Umgebungsvariablen der Cloud-Umgebung (siehe SETUP.md, Abschnitt H) und werden nie
ausgegeben.

Offline-Tests (ohne Schlüssel, ohne Netzwerk): `python3 studio/tests/test_upload.py`
(Anmeldung, Upload, Statistik gegen einen lokalen Test-Server) und
`python3 studio/trends.py --selftest`.

## Dateien und Ordner

| Pfad | Inhalt |
|---|---|
| `config.json` | Einstellungen: Suchbegriffe, Region, Sichtbarkeit, Kategorie, Warteschlange, maximale Länge |
| `stories/NNN-*.json` | Geschichten: `{"title","hook","text","description","hashtags":[…]}` |
| `published.json` | Log aller Uploads (Geschichte, Video-ID, Titel, Zeit, Sichtbarkeit) |
| `trends/` | Trendberichte `JJJJ-MM-TT.json` (fremde API-Daten: nur lokal, per `.gitignore` nie committet, nach 30 Tagen gelöscht) und Notizen `NOTES-JJJJ-MM-TT.md` (werden committet) |
| `reports/` | Wochenberichte `WEEK-JJJJ-MM-TT.md` (werden committet) und Zahlen `stats-JJJJ-MM-TT.json` von `stats.py` (enthalten IDs aller Kanal-Videos: nur lokal, per `.gitignore` nie committet) |
| `work/`, `gameplay/` | nur lokal (Zwischendateien, Gameplay) – werden nie committet |

## Von Hand (Beispiel)

```bash
python3 studio/fetch_gameplay.py
python3 studio/tts.py --story studio/stories/001-zahl-ueber-dem-kopf.json --out work/001.mp3
python3 studio/make_video.py --story studio/stories/001-zahl-ueber-dem-kopf.json \
    --voice work/001.mp3 --gameplay gameplay/ --out work/001.mp4 --seed 1
python3 studio/upload.py --video work/001.mp4 --story studio/stories/001-zahl-ueber-dem-kopf.json
```

Das Gameplay liegt als Release „gameplay“ in diesem Repository (Dateien bis 2 GB).
