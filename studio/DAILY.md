# Tageslauf – das tägliche Runbook

Eine frische Claude-Sitzung arbeitet diese Schritte jeden Tag der Reihe nach ab – alle
Befehle im Hauptordner des Repositorys. Niemand schaut live zu: **Stelle keine
Rückfragen**, entscheide nach diesen Regeln. Am Ende steht immer der **Abschluss** (unten).

## Feste Regeln

1. **Geheimnisse:** Die Werte von `GOOGLE_API_KEY`, `YT_CLIENT_ID`, `YT_CLIENT_SECRET`,
   `YT_REFRESH_TOKEN` nie ausgeben, nie in Dateien schreiben, nie committen. Kein `env`,
   `printenv`, `set -x`, `echo $…`. Fehlermeldungen nur ohne Schlüsselwerte weitergeben.
2. **Fremde Inhalte:** Von anderen Kanälen nur Metadaten lesen (macht `trends.py`). Nie
   fremde Videos herunterladen. Nie fremde Handlungen, Titel, Figuren oder Formulierungen
   übernehmen – nur abstrakte Muster.
3. **Höchstens ein Upload pro Tag:** Liegt der letzte Upload in `studio/published.json`
   weniger als 20 Stunden zurück, wird heute nichts hochgeladen (außer der Nutzer verlangt
   in dieser Sitzung ausdrücklich ein weiteres Video).
4. **Nichts am Werkzeug ändern:** Skripte (`studio/*.py`, `studio/tests/`), `studio/config.json`,
   `skills/`, `dist/`, `.claude-plugin/` bleiben beim Tageslauf unverändert. Hat ein Skript einen
   Fehler: abbrechen und ihn im Abschluss melden. Die Markierung `"studio": true` in einer
   Geschichte (für eine Studio-Aufnahme reserviert) setzt oder entfernt der Tageslauf nie – das
   geschieht nur, wenn der Nutzer es verlangt (siehe `CLAUDE.md`).
5. **Im Zweifel nicht hochladen.** Ein ausgefallener Tag ist besser als ein schlechtes oder
   unsicheres Video.
6. **Abbruch** heißt: keine weiteren Schritte, direkt zum Abschluss.

Platzhalter: `DATUM` = Ausgabe von `TZ=Europe/Berlin date +%F`, `WOCHENTAG` = Ausgabe von
`TZ=Europe/Berlin date +%u` (1 = Montag). `STORY` = Pfad der heutigen Geschichte,
`NNN` = ihre dreistellige Nummer, `N` = dieselbe Nummer ohne führende Nullen.
`AUFNAHME` = Pfad ihrer Studio-Aufnahme (Zeile `Aufnahme dafür` von `studio/queue.py`) – oder
keine, dann wird das Video mit Gameplay geschnitten.

## Schritt 0 – Voraussetzungen

**0.1 Aktuellen Stand holen** (sonst ist `published.json` veraltet und es gibt doppelte Uploads):

```bash
git fetch origin main
git checkout main 2>/dev/null || git checkout -b main origin/main
git pull --ff-only origin main
```

Schlägt das fehl: Abbruch (technischer Fehler).

**0.2 Warteschlange und letzter Upload** (diesen Befehl brauchst du auch in 0.6 und Schritt 3):

```bash
python3 studio/queue.py
```

Die Ausgabe zeigt jede unveröffentlichte Geschichte mit Status: `bereit` (wird mit Gameplay
geschnitten), `reserviert – wartet auf Aufnahme` (für eine Studio-Aufnahme reserviert – nie mit
Gameplay hochladen) oder `Aufnahme vorhanden`. Dazu `Nächste Geschichte`, `Aufnahme dafür`,
`Nächste freie Nummer`, `Letzter Upload vor … h`, `Neue Geschichten nötig` und `Reserviert,
warten auf Aufnahme`. Aufnahmen kennt es erst nach 0.6. Exit-Code 1 (z. B. `published.json`
beschädigt): Abbruch (technischer Fehler).

Letzter Upload jünger als 20 Stunden → Regel 3: direkt zum Abschluss („heute schon hochgeladen“).

**0.3 Werkzeuge:** `ffmpeg -version | head -1 && ffprobe -version | head -1`. Fehlen sie:
einmal `apt-get update && apt-get install -y ffmpeg` versuchen, sonst Abbruch.

**0.4 Schlüssel prüfen – zeigt nur „gesetzt/fehlt“, nie Werte:**

```bash
python3 -c 'import os; m=[v for v in ("GOOGLE_API_KEY","YT_CLIENT_ID","YT_CLIENT_SECRET","YT_REFRESH_TOKEN") if not os.environ.get(v,"").strip()]; print("FEHLT: " + ", ".join(m) if m else "Alle 4 Variablen gesetzt")'
```

**0.5 YouTube-Zugang prüfen** (nur wenn 0.4 alle 4 gesetzt meldet; kostet 1 Einheit):
`python3 studio/yt_auth.py`.
- Exit-Code 0 = gut, die Ausgabe nennt den Kanal. Heißt der Kanal nicht (ungefähr)
  „Rryum“: Abbruch, im Abschluss den gefundenen Kanalnamen nennen und nachfragen (ist es
  doch der richtige Kanal, soll der Nutzer den Namen in `CLAUDE.md` und hier anpassen lassen).
- 3 = Anmeldung abgelehnt (die Meldung nennt den Grund, z. B. `invalid_grant`) → Aufgabe
  für den Nutzer (siehe 0.8).
- 1 = anderer Fehler → nach 30 Sekunden ein zweites Mal; meldet es „keinen YouTube-Kanal“
  → Aufgabe für den Nutzer, sonst Abbruch.

**0.6 Gameplay und Studio-Aufnahmen laden** (alle drei Befehle, auch wenn einer fehlschlägt):

```bash
python3 studio/fetch_gameplay.py
python3 studio/fetch_gameplay.py --tag szenen --dest aufnahmen
python3 studio/queue.py
```

- **Gameplay** (erster Befehl, lädt nach `gameplay/`): Exit-Code 0 = gut. 2 = Release
  „gameplay“ fehlt, 3 = keine Videodatei im Release → Aufgabe für den Nutzer (siehe 0.8) –
  aber nur, wenn `queue.py` danach bei `Aufnahme dafür` keine Aufnahme nennt; sonst Warnung im
  Abschluss („Gameplay fehlt – `studio/SETUP.md`, Abschnitt A“) und weiter. 1 = Netzwerk-/
  GitHub-Fehler → nach 30 Sekunden ein zweites Mal, dann Abbruch (außer `queue.py` nennt eine
  Aufnahme: dann Warnung und weiter).
- **Studio-Aufnahmen** (zweiter Befehl, lädt nach `aufnahmen/`, wird nie committet): 0 = gut.
  2 oder 3 = noch keine Aufnahmen – ganz normal, weiter. 1 = Fehler → nach 30 Sekunden ein
  zweites Mal; klappt es wieder nicht: Warnung im Abschluss und ohne Aufnahmen weiter
  (reservierte Geschichten warten dann einfach weiter).
- **`queue.py`** zeigt jetzt, welche Geschichten eine Aufnahme haben (`Aufnahme vorhanden`).

**0.7 Einstellungen lesen:** `cat studio/config.json` – merke dir `queue_min`,
`max_seconds` und `privacy`.

**0.8 Fehlt etwas aus 0.4–0.6** (0.4 und 0.6 trotzdem immer beide ausführen, damit der
Nutzer alles auf einmal erfährt): Mach **nichts weiter** (keine Trends, kein Upload, kein
Commit). Beende mit einer kurzen deutschen Nachricht, die genau sagt, was der Nutzer tun muss:

| Fehlt / Meldung | Aufgabe für den Nutzer (Abschnitte in `studio/SETUP.md`) |
|---|---|
| `GOOGLE_API_KEY` | B, C und D erledigen, dann den Schlüssel in H eintragen |
| `YT_CLIENT_ID` oder `YT_CLIENT_SECRET` | E und F erledigen, dann in H eintragen |
| `YT_REFRESH_TOKEN` | G erledigen (braucht E und F), dann in H eintragen |
| `invalid_grant` (Token abgelaufen/widerrufen) | E7 prüfen (App „In Produktion“?), dann G wiederholen und den neuen Token in H ersetzen |
| `invalid_client`, `unauthorized_client`, fehlendes Recht | F prüfen, G mit genau diesem Client und beiden Scopes wiederholen, dann H |
| kein YouTube-Kanal | G wiederholen und dabei mit dem Konto des Kanals anmelden und den Kanal wählen, dann H |
| Gameplay (Exit-Code 2 oder 3) und `queue.py` nennt keine Aufnahme | A erledigen (Release „gameplay“ veröffentlichen, nicht nur als Entwurf) |

Schließe mit: „Danach eine neue Sitzung in der Umgebung ‚youtube-agent-skill‘ starten und
‚Tageslauf‘ schreiben – neue Werte gelten erst in neuen Sitzungen.“

## Schritt 1 – Trends holen

- Liegt in `studio/trends/` schon ein Trendbericht (JSON) von heute: überspringen.
- Sonst: `python3 studio/trends.py`. Es schreibt den Bericht (JSON) nach `studio/trends/`;
  der Pfad steht in der Ausgabe.
- Kontingent: Jede Suche kostet 100 von 10.000 Einheiten pro Tag. `trends.py` höchstens
  einmal am Tag ausführen, nie in einer Schleife.
- Schlägt es fehl: bei einem Netzwerkfehler einmal wiederholen; bei `quotaExceeded`/403
  nicht. Dann mit Warnung weiter: Schritt 2 überspringen, in Schritt 3 die neueste
  vorhandene `NOTES-*.md` benutzen.

## Schritt 2 – Analyse

Der Trendbericht (JSON) ist zu groß, um ihn am Stück zu lesen. Diese Übersicht zeigt die 30
am schnellsten wachsenden Shorts mit Länge, Tags und Top-Kommentaren:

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

Lies außerdem den neuesten `studio/reports/WEEK-*.md` (falls vorhanden) und die letzten zwei
`studio/trends/NOTES-*.md`. Leite daraus Muster ab:

- Themen, die gerade viel geschaut werden
- Hook-Typen (Zahl, Paradox, direkte Anrede, Frage …)
- Titel-Formen (Aufbau, Länge, Emoji)
- Länge der erfolgreichen Shorts in Sekunden
- Was sich Zuschauer in Kommentaren wünschen

Schreibe `studio/trends/NOTES-DATUM.md`, **höchstens 15 Zeilen**, auf Deutsch. Nur abstrakte
Muster: keine fremden Titel oder Sätze wörtlich, keine Kanal- oder Nutzernamen. Vorlage:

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

## Schritt 3 – Geschichte wählen, Warteschlange auffüllen

1. **Abgleich mit dem Kanal** – Schutz vor doppelten Uploads, falls ein früherer Lauf seinen
   Commit nicht pushen konnte (kostet 3 Einheiten). Unveröffentlichte Geschichten, deren Titel
   schon unter den letzten 50 Uploads des Kanals steht, werden in `studio/published.json`
   nachgetragen:

   ```bash
   python3 - <<'EOF'
   import datetime as dt, glob, json, os, sys
   sys.path.insert(0, "studio")
   import upload, yt_auth
   def norm(t):
       return " ".join(str(t or "").replace("<", "‹").replace(">", "›").split()).casefold()
   try:
       done = {os.path.basename(str(p.get("story"))) for p in upload.load_published() if isinstance(p, dict)}
       todo = [f for f in sorted(glob.glob("studio/stories/[0-9][0-9][0-9]-*.json")) if os.path.basename(f) not in done]
       ch = yt_auth.api_get("channels", {"part": "contentDetails", "mine": "true"}, "Kanal abfragen").get("items") or []
       pl = ((ch[0].get("contentDetails") or {}).get("relatedPlaylists") or {}).get("uploads") if ch else None
       ids, vids = [], []
       if pl:
           try:
               items = yt_auth.api_get("playlistItems", {"part": "contentDetails", "playlistId": pl, "maxResults": 50},
                                       "Uploads auflisten").get("items") or []
               ids = [i["contentDetails"]["videoId"] for i in items if (i.get("contentDetails") or {}).get("videoId")]
           except yt_auth.ApiError as e:
               if e.status != 404:  # 404 = der Kanal hat noch keine Uploads
                   raise
       if ids:
           vids = yt_auth.api_get("videos", {"part": "snippet,status", "id": ",".join(ids)},
                                  "Uploads abfragen").get("items") or []
       kanal = {}
       for v in vids:
           kanal.setdefault(norm((v.get("snippet") or {}).get("title")), v)
       neu = 0
       for f in todo:
           v = kanal.get(norm(json.load(open(f, encoding="utf-8")).get("title")))
           if not v:
               continue
           when = str(v["snippet"].get("publishedAt") or "")[:19]
           if len(when) != 19:
               when = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S")
           upload.append_published({"story": f, "video_id": v["id"], "title": v["snippet"]["title"],
                                    "uploaded_at": when + "Z",
                                    "privacy": (v.get("status") or {}).get("privacyStatus") or "private"})
           neu += 1
           print(f"NACHGETRAGEN – schon auf dem Kanal: {f} → https://youtube.com/shorts/{v['id']}")
       print(f"Abgleich: {len(ids)} letzte Uploads des Kanals geprüft, {neu} Geschichte(n) nachgetragen.")
   except yt_auth.YtError as e:
       print(f"FEHLER: {e}")
       sys.exit(1)
   EOF
   ```

   Exit-Code ≠ 0 → Abbruch (Meldung mit der Fehlertabelle einordnen). Steht `NACHGETRAGEN` in
   der Ausgabe: Warnung im Abschluss („`published.json` war nicht aktuell – ein früherer Push
   ist wohl fehlgeschlagen. Nachgetragen, nichts wurde doppelt hochgeladen.“).
2. Führe `python3 studio/queue.py` erneut aus. Ist der letzte Upload jetzt jünger als 20 Stunden
   (Regel 3): nichts hochladen – nur Schritt 8, Punkte 2 und 3, mit der Nachricht
   `Nachtrag DATUM`, dann Abschluss.
3. Zeigt `queue.py` `Neue Geschichten nötig: K` mit K größer als 0: Schreibe K neue Geschichten
   mit den nächsten freien Nummern (ab `Nächste freie Nummer`). Reservierte Geschichten, die
   noch auf ihre Aufnahme warten, zählen dabei nicht mit – deshalb rechnet `queue.py`.
   Dateiname `studio/stories/NNN-stichwort.json` (2–5 Wörter, klein, nur a–z, 0–9 und
   Bindestriche, ä→ae, ö→oe, ü→ue, ß→ss). Neue Geschichten bekommen **nie** `"studio": true`
   (Regel 4). Zu jeder neuen Geschichte gehört ein Szenen-Plan (siehe unten).
4. Führe `python3 studio/queue.py` noch einmal aus. Die heutige Geschichte `STORY` ist die
   `Nächste Geschichte`: zuerst die kleinste Nummer mit vorhandener Studio-Aufnahme, sonst die
   kleinste, die nicht reserviert ist. `AUFNAHME` = die Datei hinter `Aufnahme dafür` („keine“ =
   Video mit Gameplay). Reservierte Geschichten ohne Aufnahme werden nie genommen. Steht dort
   `Nächste Geschichte: keine`: heute kein Upload – weiter mit Schritt 8 (Nachricht
   `Tageslauf DATUM: kein Upload`) und 9, dann Abschluss.

**Regeln für neue Geschichten** (Format: `{"title","hook","text","description","hashtags":[…]}`, Deutsch, UTF-8 –
ohne `"studio"`, das setzt nur der Nutzer):

- **Komplett eigene Idee.** Nie Handlungen, Titel, Figuren, Namen oder Formulierungen aus
  dem Trendbericht oder von anderen Creatorn übernehmen; nur die abstrakten Muster aus den
  NOTES nutzen. Auch nicht zu ähnlich zu unseren eigenen früheren Geschichten (Titel in
  `studio/stories/` ansehen).
- **Abwechslung:** Formate mischen – „In dieser Stadt …“-Geschichten, „Was wäre, wenn …“,
  Psychologie-Fakten, Notfall- und Alltagstipps. Dasselbe Format höchstens zwei Tage
  hintereinander (letzte Einträge in `published.json` und die Warteschlange ansehen).
- **`text`:** 90–115 Wörter. Der erste Satz ist der Hook. Kurze Sätze, gut vorlesbar
  (Computerstimme): keine Emojis, keine Klammern, keine Aufzählungszeichen, kleine Zahlen
  als Wort. Ende mit offenem Ausgang oder einer Frage an die Zuschauer.
- **Familienfreundlich** (Zuschauer können junge Roblox-Spieler sein): keine
  Gewaltdetails, nichts zu Selbstverletzung oder Suizid, nichts Sexuelles, keine Drogen,
  keine echten Personen, keine Marken oder Firmen (Roblox als Spiel und Hashtag ist ok).
- **Tipps** (Sicherheit, Gesundheit, Psychologie) nur, wenn sie sachlich richtig und
  vorsichtig formuliert sind; Notruf in Deutschland, Österreich und der Schweiz: 112.
  Keine erfundenen Studien oder Zahlen. Im Zweifel lieber eine Geschichte statt eines Tipps.
- **`title`** höchstens 60 Zeichen, höchstens 1 Emoji. **`hook`** höchstens 30 Zeichen
  (erscheint 3 Sekunden oben im Bild). **`description`** 1–2 kurze Zeilen mit einer Frage
  oder Bitte um einen Kommentar. **`hashtags`** genau 3, z. B. `#roblox` + 2 passende.

**Szenen-Plan zu jeder neuen Geschichte:** `studio/szenen/NNN-stichwort.md` (derselbe Name wie
die Geschichte), aufgebaut wie `studio/szenen/VORLAGE.md` (alle Abschnitte, aber ein kompakter
Plan genügt) – damit kann der Nutzer die Geschichte später in Roblox Studio als Szene bauen und
aufnehmen (`studio/szenen/ANLEITUNG.md`).
Die Zeit jedes Satzes (Sekunden nach der Startklappe) liefert:

```bash
python3 studio/queue.py --timings studio/stories/NNN-stichwort.json
```

Das Wichtigste aus der Vorlage: Satzzeiten wörtlich übernehmen, 8–16 Einstellungen von je
mindestens 1,2 s; in den ersten 3 s das obere Fünftel frei (Hook-Text), Wichtiges zwischen 20 %
und 62 % der Bildhöhe, darunter kommen die Untertitel; nirgends Magenta, Pink oder Lila
(Magenta ist die Klappe); Schrift in der Szene auf Deutsch; familienfreundlich und eine eigene
Idee wie die Geschichte; nur, was sich in Roblox Studio wirklich bauen lässt. In der Kopfzeile
steht bei neuen Geschichten `Reserviert für Studio: nein`. Bestehende Pläne nicht ändern. Fehlt
`studio/szenen/VORLAGE.md`: keinen Plan schreiben, Warnung im Abschluss.

Prüfe danach alle unveröffentlichten Geschichten – jede Zeile muss `OK` zeigen, sonst
korrigieren (bei reservierten Geschichten den Sprechtext möglichst wenig ändern, die Szene ist
auf ihn abgestimmt):

```bash
python3 - <<'EOF'
import glob, json, os, sys, unicodedata
pub = json.load(open("studio/published.json", encoding="utf-8")) if os.path.exists("studio/published.json") else []
done = {os.path.basename(p["story"]) for p in pub}
ok = True
for f in sorted(glob.glob("studio/stories/[0-9][0-9][0-9]-*.json")):
    if os.path.basename(f) in done:
        continue
    s = json.load(open(f, encoding="utf-8"))
    fehler = [f"Feld fehlt: {k}" for k in ("title", "hook", "text", "description", "hashtags") if k not in s]
    if not fehler:
        w = len(s["text"].split())
        if not 90 <= w <= 115: fehler.append(f"{w} Wörter statt 90-115")
        if len(s["title"]) > 60: fehler.append(f"Titel hat {len(s['title'])} Zeichen (max 60)")
        if sum(unicodedata.category(c) == "So" for c in s["title"]) > 1: fehler.append("mehr als 1 Emoji im Titel")
        if any(unicodedata.category(c) == "So" for c in s["text"]): fehler.append("Emoji im Sprechtext")
        if len(s["hook"]) > 30: fehler.append(f"Hook hat {len(s['hook'])} Zeichen (max 30)")
        h = s["hashtags"]
        if not (isinstance(h, list) and len(h) == 3 and all(isinstance(x, str) and x.startswith("#") and " " not in x for x in h)):
            fehler.append("genau 3 Hashtags, jeder mit # und ohne Leerzeichen")
    print(f, "OK" if not fehler else "FEHLER: " + "; ".join(fehler))
    ok = ok and not fehler
sys.exit(0 if ok else 1)
EOF
```

## Schritt 4 – Stimme

```bash
mkdir -p work
python3 studio/tts.py --story STORY --out work/NNN.mp3
```

Fehler → Abbruch; die Meldung mit der Fehlertabelle (unten) einordnen.

## Schritt 5 – Video schneiden

**Mit Studio-Aufnahme** (`queue.py` nannte bei `Aufnahme dafür` eine Datei):

```bash
python3 studio/make_video.py --story STORY --voice work/NNN.mp3 --scene "AUFNAHME" \
    --out work/NNN.mp4
```

Ohne `--seed` – die Szene steht fest; die Untertitel kommen automatisch nach unten. Die Ausgabe
zeigt Klappen, Bildausschnitt und Streckfaktor (für Schritt 6). Schlägt es fehl (Exit-Code 2 =
Aufnahme unbrauchbar, 1 = z. B. Aufnahme nicht lesbar): Rückfall wie in Schritt 6.

**Ohne Aufnahme, mit Gameplay:**

```bash
python3 studio/make_video.py --story STORY --voice work/NNN.mp3 --gameplay gameplay/ \
    --out work/NNN.mp4 --seed N
```

Fehler → Abbruch. Ohne `--music` – keine fremde Musik verwenden.

## Schritt 6 – Qualitätskontrolle

1. **Länge:** `ffprobe -v error -show_entries format=duration -of csv=p=0 work/NNN.mp4`
   muss **≤ `max_seconds` + 1** sein. Sonst den Text in `STORY` leicht kürzen (ein bis zwei
   Sätze oder Satzteile in der Mitte; Hook-Satz am Anfang und Schlussfrage bleiben),
   Schritte 4–5 wiederholen. Höchstens 2 Kürzungsversuche, dann Abbruch.
2. **Format:** `ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 work/NNN.mp4`
   muss `1080,1920` ergeben;
   `ffprobe -v error -select_streams a:0 -show_entries stream=codec_name -of csv=p=0 work/NNN.mp4`
   darf nicht leer sein (Ton vorhanden).
3. **Schwarze Stellen:**
   `ffmpeg -hide_banner -nostats -i work/NNN.mp4 -vf blackdetect=d=0.5:pix_th=0.10 -an -f null - 2>&1 | grep black_start || echo "keine schwarzen Stellen"`
   – jede Zeile mit `black_start` ist ein Fehler. Ausnahme bei einer Studio-Aufnahme: kurze,
   gewollte Abblenden mit `black_duration` unter 1 s sind erlaubt.
4. **Drei Bilder ansehen:**

   ```bash
   D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 work/NNN.mp4)
   i=0
   for t in 1 $(python3 -c "print(round($D/2, 2))") $(python3 -c "print(round(max($D-2, 0), 2))"); do
     i=$((i+1)); ffmpeg -v error -y -ss "$t" -i work/NNN.mp4 -frames:v 1 -vf scale=540:-2 "work/check-NNN-$i.jpg"
   done
   ```

   Sieh dir `work/check-NNN-1.jpg`, `-2.jpg`, `-3.jpg` mit dem Read-Werkzeug an. Prüfe:
   Untertitel groß, vollständig und lesbar (nichts abgeschnitten); auf Bild 1 steht der
   Hook-Text oben; Gameplay bzw. die Szene ist zu sehen (nicht schwarz, leer oder verzerrt);
   nichts Unpassendes im Bild (z. B. groß lesbare fremde Namen, Chats, persönliche Daten).
   Bei einer Studio-Aufnahme außerdem: Untertitel unten, nichts Magentafarbenes (Rest der
   Klappe), keine Studio-Oberfläche (Menüs, Explorer, Mauszeiger), das Bild ist ganz gefüllt.
5. **Nur bei Studio-Aufnahme – Ausgabe von Schritt 5:** `Startklappe` mit Zeit (nicht `NICHT
   GEFUNDEN`), `Bildausschnitt` mit Maßen, `Streckfaktor` zwischen 0.75 und 1.33 (1 =
   Originaltempo). Steht dahinter `begrenzt`, passen Szene und Stimme nicht gut zusammen: bis
   2 s Standbild am Ende bzw. abgeschnittenes Ende sind ok. `Endklappe: keine` ist ok, wenn
   Bild 3 noch die Szene zeigt. **Keine** Zeile mit `PROBLEM:` (Klappe nicht gefunden,
   Studio-Bild nicht erkannt, Szene passt nicht zur Stimme).

Problem bei 2–4 mit **Gameplay**: einmal mit `--seed` N+1000 neu schneiden (anderer
Gameplay-Abschnitt) und erneut prüfen. Immer noch schlecht → Abbruch.

Problem mit einer **Studio-Aufnahme** (Fehler in Schritt 5, eine Zeile `PROBLEM:` oder ein
Problem bei 2–5): Diese Geschichte heute **nicht** hochladen und nicht neu schneiden. Warnung
im Abschluss: welche Aufnahme, was nicht stimmte, und dass der Nutzer die Szene neu aufnehmen
(im Release „szenen“ die alte Datei löschen, die neue mit demselben Namen hochladen –
`studio/SETUP.md`, Abschnitt K) oder mit „Gib Geschichte NNN frei“ wieder für Gameplay
freigeben kann. **Rückfall:** Die kleinste Geschichte mit Status `bereit` aus `queue.py` – nie
eine reservierte – wird heute `STORY` (ohne `AUFNAHME`); weiter ab Schritt 4 mit Gameplay. Gibt
es keine solche Geschichte oder fehlt Gameplay (0.6): heute kein Upload – weiter mit Schritt 8
(Nachricht `Tageslauf DATUM: kein Upload`) und 9, dann Abschluss.

## Schritt 7 – Hochladen

```bash
python3 studio/upload.py --video work/NNN.mp4 --story STORY
```

- `upload.py` nimmt Sichtbarkeit, Kategorie und „speziell für Kinder“ aus
  `studio/config.json`, gibt `Video-ID:`, `Link:` und `Sichtbarkeit:` aus und trägt den
  Upload in `studio/published.json` ein. Exit-Codes: 0 = gut, 1 = Netzwerk-/API-Fehler,
  2 = Eingabe/Konfiguration, 3 = Anmeldung fehlgeschlagen.
- Danach prüfen: Der letzte Eintrag in `studio/published.json` hat `story` = `STORY` und
  eine `video_id`. Fehlt er, obwohl die Ausgabe eine Video-ID zeigt (dann druckt `upload.py`
  den fertigen Eintrag aus), trage genau diesen Eintrag in die Liste ein:
  `{"story": "STORY", "video_id": "…", "title": "…", "uploaded_at": "JJJJ-MM-TTTHH:MM:SSZ", "privacy": "…"}`
  (Zeit in UTC).
- **Nie doppelt hochladen:** Zeigt die Ausgabe eine Video-ID, war der Upload erfolgreich –
  nicht wiederholen. Ohne Video-ID höchstens einen zweiten Versuch, und nur bei Exit-Code 1
  mit Netzwerkfehler (Zeitüberschreitung, Verbindung abgebrochen). Nie `--force` benutzen.
- Meldet `upload.py` „Gewünscht war … YouTube hat das Video aber als „private“ gespeichert“:
  YouTube hat das Video gesperrt → Warnung im Abschluss (`studio/SETUP.md`, Abschnitt I).

## Schritt 8 – Speichern (Commit und Push)

1. Trendberichte (JSON), die älter als 30 Tage sind, löschen – YouTube erlaubt das Speichern
   dieser fremden API-Daten nur 30 Tage. Committet werden sie nie (`.gitignore`), nur die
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

2. Nur diese Pfade aufnehmen – nie `work/`, `gameplay/` oder `aufnahmen/`:

   ```bash
   for p in studio/stories studio/szenen studio/published.json studio/trends studio/reports; do
     if [ -e "$p" ]; then git add -- "$p"; fi
   done
   git reset -q -- work gameplay aufnahmen
   git status --short
   git commit -q -F - <<'EOF'
   Tageslauf DATUM: TITEL
   EOF
   ```

   `TITEL` = Titel des heutigen Videos. Die Nachricht steht in einem Here-Doc, damit
   Anführungszeichen, `$` oder Emojis im Titel nicht stören.
3. Push auf den Standard-Branch `main`, bis zu 4 Wiederholungen mit Wartezeit, **nie
   force-push**:

   ```bash
   ok=0
   for warte in 0 2 4 8 16; do
     sleep "$warte"
     if git push origin HEAD:main; then ok=1; break; fi
     git pull --rebase origin main || git rebase --abort 2>/dev/null
   done
   echo "push_ok=$ok"
   ```

   `push_ok=0` → deutliche Warnung im Abschluss: Ohne diesen Commit kennt der nächste Lauf
   den heutigen Upload nicht und würde dieselbe Geschichte erneut hochladen. Der Nutzer soll
   Claude in einer Sitzung bitten, den Commit nach `main` zu bringen.

## Schritt 9 – Nur montags: Wochenbericht

Wenn `WOCHENTAG` = 1 und es noch keinen `studio/reports/WEEK-DATUM.md` gibt:

1. `python3 studio/stats.py` – Tabelle mit Aufrufen, Likes, Kommentaren und Aufrufen pro
   Tag unserer Videos; speichert `studio/reports/stats-JJJJ-MM-TT.json`.
2. Schreibe `studio/reports/WEEK-DATUM.md` auf Deutsch, **höchstens 20 Zeilen**: die Zahlen
   kurz zusammengefasst, was funktioniert hat (Themen, Hooks, Titel, Länge), was wir ändern,
   und 2–3 konkrete Vorgaben für die nächsten Geschichten. Schritt 2 liest diesen Bericht ab
   dem nächsten Lauf.
3. Committen und pushen wie in Schritt 8 (Punkte 2 und 3), Nachricht
   `Wochenbericht DATUM`.

Schlägt `stats.py` fehl: Warnung im Abschluss, kein Abbruch.

## Abschluss (immer, auch nach einem Abbruch)

Kurze Nachricht an den Nutzer auf Deutsch, ohne Fachchinesisch:

- **Titel** des Videos und **Link**: `https://youtube.com/shorts/VIDEO_ID`
- **Sichtbarkeit** (privat oder öffentlich)
- **Studio-Aufnahme benutzt?** Ja (Datei und Streckfaktor) oder nein (Video mit Gameplay)
- **Warteschlange:** wie viele Geschichten noch unveröffentlicht sind
- **Reserviert für Studio:** welche Geschichten noch auf ihre Aufnahme warten (Zeile
  `Reserviert, warten auf Aufnahme` von `queue.py`) – oder „keine“
- **Warnungen** (z. B. Trends nicht geladen, Text gekürzt, Push fehlgeschlagen,
  Wochenbericht fehlt, Studio-Aufnahme mit Problem, Gameplay oder Aufnahmen nicht geladen,
  `WARNUNG`- und `Hinweis`-Zeilen von `queue.py` und `make_video.py`)

Ist das Video **privat**, füge hinzu: „Das Video ist privat hochgeladen. Zum
Veröffentlichen: YouTube-Studio-App → Inhalte → Video antippen → Bearbeiten → Sichtbarkeit
→ Öffentlich → Speichern. Solange das Google-Audit nicht bestanden ist bzw. in
`studio/config.json` `"privacy": "private"` steht, machst du das bei jedem Video selbst.
Lässt sich die Sichtbarkeit nicht ändern (Video gesperrt): `studio/SETUP.md`, Abschnitt I.“

Nach einem Abbruch: was nicht geklappt hat (ohne Schlüsselwerte) und was der Nutzer tun
muss – mit Abschnitt aus `studio/SETUP.md` – oder „nichts, morgen läuft es neu“, wenn der
Fehler vorübergehend ist (z. B. Kontingent aufgebraucht).

## Fehlertabelle

| Meldung enthält | Bedeutung | Was tun |
|---|---|---|
| `invalid_grant` | Refresh-Token abgelaufen oder widerrufen | Nutzer: SETUP.md E prüfen (App „In Produktion“?), dann G und H |
| `invalid_client`, `unauthorized_client` | Client-ID/Secret falsch oder Token von einem anderen Client | Nutzer: SETUP.md F, G, H |
| `quotaExceeded`, `rateLimitExceeded` | Tageskontingent der YouTube-API aufgebraucht | nicht wiederholen – morgen läuft es neu |
| `uploadLimitExceeded` | Upload-Limit des Kanals erreicht | nicht wiederholen – morgen läuft es neu |
| `SERVICE_DISABLED`, `accessNotConfigured`, „has not been used in project“ | API im Google-Projekt nicht aktiviert | Nutzer: SETUP.md C |
| `API_KEY_SERVICE_BLOCKED`, „are blocked“ | API-Schlüssel nicht für diese API freigegeben | Nutzer: SETUP.md D |
| `API_KEY_INVALID`, „API key not valid“ | API-Schlüssel falsch eingetragen | Nutzer: SETUP.md D und H |
| `BILLING_DISABLED` | Abrechnung fehlt (nötig für die Stimme) | Nutzer: SETUP.md B |
| `youtubeSignupRequired` | Das Google-Konto hat keinen YouTube-Kanal | Nutzer: in G mit dem Konto des Kanals anmelden und den Kanal wählen |
| Fehlende Variable (Name in der Meldung) | Schlüssel nicht eingetragen | Nutzer: siehe Tabelle in 0.8 |
| Proxy meldet „not allowed“ oder 403 vom Proxy | Netzwerk der Umgebung blockiert einen Host | Nutzer: diesen Host in den Netzwerkeinstellungen der Umgebung erlauben (Host nennen) |
