# Englisch – so entstehen die englischen Videos

Wunsch des Besitzers (20.12.2026): Die Videos kommen auf Englisch, mit einer KI-Stimme, die mit mehr Gefühl
erzählt. Alles andere bleibt wie in `FORMAT.md` (Hochformat, ≤ 59 s, ein Wort als Untertitel, eigene Geräusche,
keine Musik). **Seit 23.12.2026 ist Englisch der Standard** für alle neuen Videos; die alten deutschen (008–011)
werden nicht neu gemacht. Deutsch bleibt technisch möglich, falls der Besitzer es einmal wünscht.

## 1. Wo die Dateien liegen

| Was | Deutsch (Original) | Englisch |
|---|---|---|
| Geschichte | `studio/stories/NNN-slug.json` | `studio/stories/en/NNN-slug.json` (gleicher Name) mit `"sprache": "en"` und `"original": "studio/stories/NNN-slug.json"` |
| Drehbuch | `studio/drehbuecher/NNN-slug.json` (+ `.toene.json`) | `studio/drehbuecher/en/NNN-slug.json` (+ `.toene.json`) mit `"geschichte": "en/NNN-slug"` |
| Anime-Test | `studio/anime/test/NAME.json` + `NAME.drehbuch.json` | `studio/anime/test/en/NAME.json` + `NAME.drehbuch.json` |
| Film-Ordner (Stimme, Zeiten, Film, Video) | `…/filme/NNN/` | `…/filme/NNN/en/` – gleiche Dateinamen (`stimme.mp3`, `zeiten.json` …) |

## 2. Übersetzen: Satz für Satz

1. **Gleich viele Sätze, gleiche Reihenfolge** wie das Original – ein deutscher Satz wird ein englischer Satz.
   Dann gelten alle Satz-Anker der Drehbücher (`S03`, `S03+0.5`, `S03.ende` …) weiter. `tts.py` bricht ab,
   wenn die Zahl nicht stimmt.
2. Ein Satz endet nur nach `.` `!` `?` oder `:` mit Leerzeichen dahinter (wie in Engine und Untertiteln). Darum:
   - keine Abkürzungen mit Punkt: **Mister, Miss, Doctor** statt „Mr.“, „Mrs.“, „Dr.“; nie „a.m.“, „e.g.“, „No. 5“;
   - „…“ (ein Zeichen) statt „...“ mitten im Satz; auch ein Doppelpunkt beendet einen Satz.
   `tts.py` findet solche Stellen und bricht mit einer Meldung ab.
3. **Nur das ändern:** Wort-Anker (`S03~Kuchen` → `S03~cake`: ein Wort aus demselben englischen Satz, der
   Wortanfang reicht, ohne Bindestrich) – auch in der `.toene.json` –, Schrift im Bild (Schilder, Bildschirme,
   `"text"` von Requisiten, `"titel"`) und die deutschen Standard-Schilder der Orte (Tabelle in Abschnitt 5).
   Prüfen: `node studio/anim/render.cjs --drehbuch studio/drehbuecher/en/NNN-slug.json --zeiten …/filme/NNN/en/zeiten.json --pruefen`.
4. **Ton:** natürliches, lebendiges, kindgerechtes **US-Englisch** (gray, color, Mom), kurze Sätze, gleiche
   Pointe – nicht Wort für Wort, aber Satz für Satz.
5. Kleine Zahlen als Wort (`sixty`); Ziffern spricht die Stimme aber auch richtig („60“ → „sixty“, „911“ →
   „nine one one“). Gedankenstrich mit Leerzeichen (` – `), nicht `wait—what` (sonst ein Untertitel für zwei
   Wörter). Apostroph `'` oder `’` ist egal – die Untertitel zeigen immer `’`.
6. **Länge:** Die Sprache muss unter **58,4 s** bleiben (59 s minus 0,6 s Nachlauf). Faustregel: Wörter ÷ 3,3 +
   0,4 s je Satzpause (gemessen: 162 Wörter in 27 Sätzen = 59,5 s – zu lang; 83 Wörter in 10 Sätzen = 29 s).
   Meist 120–150 Wörter; viele kurze Sätze machen es länger. `tts.py` schätzt das vorher und meldet es. Die Stimme
   erzählt mit Gefühl und ist mal schneller, mal langsamer (gemessen an 6 Videos: 3,0–3,5 Wörter pro Sekunde, bis zu
   4,6 s länger als geschätzt) – darum so schreiben, dass die Schätzung **höchstens 52 s** zeigt.
7. Felder: `title`, `hook`, `text`, `description`, `hashtags` englisch; `musik_tipp` bleibt deutsch (für den
   Besitzer); `teil`, `zeitleiste`, `varianten` wie im Original.
8. Spricht die Stimme einen Namen schief, bekommt die Geschichte `"aussprache"`, z. B. `{"Kreide": "Kryda"}` –
   gilt nur für die Stimme, Untertitel zeigen weiter „Kreide“.

## 3. Titel, Beschreibung, Hashtags

- **Titel** ≤ 50 Zeichen, höchstens 1 Emoji, ehrlich (`FORMAT.md` §10). Muster: „What if …?“, „In this town …“,
  „Who …?“, „<Name> and <problem>“, „… (Part 1/2)“.
- **Beschreibung**, 2 Zeilen: ein neugierig machender Satz (eine echte Frage nur ohne „Für Kinder“), dann immer:
  `Animation and narration are computer-generated. All stories are original ideas of this channel.`
- **Genau 3 Hashtags:** `#animation` (oder `#BlockyAnimation`, `#AnimatedStory`) + eins von `#story`, `#funny`, `#shortstory`, `#whatif` (nur Was-wäre-wenn) +
  ein drittes, das wirklich passt: `#inthistown` (Stadt-Regel), `#mythology` (Götter-Geschichte) oder `#eckhausen`
  (nur wenn die Stadt vorkommt). **Nie** `#roblox`, `#robloxstory`, `#brookhaven`, `#bloxburg`,
  `#minecraft`, `#lego`, `#skibidi`, `#brainrot`. `#forkids` nur bei „Für Kinder“.

## 4. Glossar – immer gleich übersetzen

| Deutsch | Englisch | Hinweis |
|---|---|---|
| Eckhausen | **Eckhausen** | Name der Stadt bleibt („the town of Eckhausen“) |
| Jori (8) | **Jori** | Namen von Personen bleiben |
| Pia (11), Joris große Schwester | **Pia**, Jori's big sister | |
| Oma Bolzen | **Grandma Bolzen** | Erfinderin |
| Hund Würfel | **Cubey** (the dog) | |
| Bürgermeister Eckbert | **Mayor Eckbert** | |
| Frau Kreide (Lehrerin) | **Miss Kreide** (the teacher) | nie „Mrs.“ – der Punkt teilt den Satz |
| Frau Mehlig (Bäckerin) | **Miss Mehlig** (the baker) | Bäckerei = Miss Mehlig's bakery |
| Herr Funkel (Zauberer) | **Mister Funkel** (the wizard) | „die grüne Erbse“ = the green pea; nie „Mr.“ |
| Mama, Papa | **Mom, Dad** | |
| Kuh Berta, Henne Rosine, Katze Wolle | **Berta** the cow, **Rosine** the hen, **Wolle** the cat | |
| Hamster Herr Nüsschen | **Mister Nutty** (the hamster) | |
| Brummi (Kühlschrank, 008) | **Hummy** (the fridge) | brummt = hums – der Witz bleibt |
| die Oma von nebenan (008) | the grandma next door | |
| Jack, Emma (012) | **Jack, Emma** | |
| der Uhrmacher (012) | the clockmaker | |
| Finn, Hund Buddy (013) | **Finn**, his dog **Buddy** | |
| Jaro Funkenfaust (Anime) | **Jaro Sparkfist** | |
| Grollo der Berg (Anime) | **Grollo the Mountain** | |
| Rathaus · Marktplatz · Wintermarkt | town hall · market square · winter market | |
| Schule · Schulhof · Klassenzimmer | school · schoolyard · classroom | |
| Park · Ententeich · Freibad · Steinbruch | park · duck pond · pool · quarry | |
| In dieser Stadt … · Was wäre, wenn …? · (Teil 1/2) | In this town … · What if …? · (Part 1/2) | |

Neue Figur oder neuer Ort, der wiederkommt: hier eintragen. Wörter wie Würfel → Cubey werden übersetzt,
Personennamen nicht.

## 5. Schrift im Bild

Ohne eigenen Text zeigen manche Orte ein deutsches Schild. Im englischen Drehbuch überschreiben:
`"texte": [{"flaeche": "rathaus_schild", "text": "TOWN HALL"}]` (Liste aller Flächen: `studio/anim/KATALOG.md`).

| Ort | Fläche | Deutsch | Englisch |
|---|---|---|---|
| `marktplatz` | `rathaus_schild` · `cafe_schild` · `marktstand_schild` | RATHAUS · CAFÉ · FRISCH! | TOWN HALL · CAFÉ · FRESH! |
| `park` | `schild` | ENTENTEICH | DUCK POND |
| `freibad` | `kiosk_schild` · `tafel` | KIOSK · BADEREGELN | SNACKS · POOL RULES |
| `strand` | `kiosk_schild` | STRANDBAR | BEACH SNACKS |
| `schulflur` | `tuerschild_1` · `tuerschild_2` | KLASSE 3a · KLASSE 3b | CLASS 3A · CLASS 3B |
| `labor` | `schild` | VORSICHT! | CAUTION! |
| `supermarkt` | `angebot` · `schild_gang` · `schild_truhen` | SUPERMARKT · SÜSSES · TIEFKÜHL | SUPERMARKET · CANDY · FROZEN |
| `suessigkeitenladen` | `ladenschild` | SÜSSES PARADIES | CANDY HEAVEN |
| `uhrmacherwerkstatt` | `schild` | UHRMACHER | CLOCKMAKER |
| `wald` | `wegweiser` | ZUM SEE | TO THE LAKE |
| `dach_nacht` | `schild` | DACH | ROOF |
| `kinderzimmer` | `banner` | ALLES GUTE! | HAPPY BIRTHDAY! |
| `bushaltestelle` | `werbung` | EIS FÜR ALLE! | ICE CREAM FOR ALL! |

Auch Parameter mit Text (z. B. `schulname`, `station`) und eigene Schilder englisch schreiben. Wiederkehrend:
Zeitung „ECKHAUSER BOTE“ → **ECKHAUSEN HERALD**.

## 6. Die englische Stimme

**Standard: Chatterbox** (Resemble AI, MIT-Lizenz für Code und Modell) mit der **eingebauten Standardstimme** –
nie eine geklonte oder nachgemachte Stimme. Einstellung (`studio/config.json`, `"stimme_en"`): exaggeration 0.6,
cfg 0.4, Temperatur 0.8, Satzpause 0.4 s. Platz 1 im Stimmen-Vergleich vom 23.12.2026: viel Gefühl (aufgeregte
Sätze höher und schneller, traurige tiefer und ruhiger), sehr deutlich. Jeder Satz wird mit einer
Spracherkennung angehört und neu gesprochen, wenn ein Wort nicht stimmt (bis zu 6 Runden). Kein Wasserzeichen –
darum steht in jeder Beschreibung, dass die Erzählstimme computergeneriert ist.

```bash
python3 studio/tts.py --vorbereiten --sprache en          # einmalig: ca. 4 GB laden (5 GB in ~/.cache/rryum/), wenige Minuten
python3 studio/tts.py --story studio/stories/en/NNN-slug.json \
    --out …/filme/NNN/en/stimme.mp3 --zeiten …/filme/NNN/en/zeiten.json
```

- `"sprache": "en"` in der Geschichte reicht; sonst `--sprache en`. Gleicher Ablauf und **gleiche Zeiten-Datei**
  wie deutsch (Satz für Satz, −16 LUFS) – Engine, Ton-Plan und `make_video.py` arbeiten unverändert.
- Dauer: etwa das **3–4-Fache** der Sprechzeit (53 s Sprache = 3 min), 3,2 GB Speicher. In Cloud-Sitzungen
  richtet der Sitzungsstart die Stimme im Hintergrund ein (Protokoll `~/.cache/rryum/englisch-vorbereiten.log`).
- Am Ende steht „Prüfung (Spracherkennung): …“. Ein „Hinweis: Satz N klingt evtl. nicht ganz sauber“ heißt:
  diesen Satz anhören, notfalls Wort ändern oder `"aussprache"` ergänzen und die Stimme neu machen.
- **Gleich danach die echten Wortzeiten messen** (ca. 1 min, Spracherkennung wie oben):
  `python3 studio/wortzeiten.py --stimme …/filme/NNN/en/stimme.mp3 --zeiten …/filme/NNN/en/zeiten.json`.
  Es schreibt `"woerter"` (Anfang jedes Worts) in die Zeiten-Datei; Untertitel und Wort-Anker (`S03~wort`, auch
  die Geräusche) nehmen dann die gemessenen Zeiten statt der Schätzung nach der Position im Satz. Warum: Die
  Stimme erzählt mit Gefühl (langsamer Anfang, Pause nach dem Komma, gedehntes Schlusswort) – geschätzt lagen
  die Untertitel bei 013 im Mittel 0,21 s, oft 0,4–0,6 s hinter dem gesprochenen Wort. Nach jeder neuen Stimme
  wieder ausführen (tts.py schreibt die Zeiten-Datei neu, dann ohne `"woerter"`) und die Wort-Anker im
  Drehbuch prüfen: Einstellungen können kürzer werden (`render.cjs --pruefen`, Kontaktbogen).
- Danach wie immer: Drehbuch rendern (mit `--zeiten` der englischen Stimme), `make_video.py` mit
  `--story studio/stories/en/NNN-slug.json` und denselben Zeiten.
- **Folgt ein weiterer Teil:** beim Rendern `--nachlauf 3.3` und beim Schnitt `--nachlauf 3.3 --teilkarte
  "PART 2 COMING SOON…"` – die letzten 2,5 s werden dann schwarz mit großer weißer Schrift. Beide Male derselbe Wert,
  sonst passen Bild und Ton nicht zusammen. Die Stimme darf dann höchstens 55,7 s lang sein. Nur versprechen, was
  schon geschrieben ist (`FORMAT.md` §8).

**Alternativen** (Kokoro, Apache-2.0; schnell, aber weniger Gefühl) – in `"stimme_en"` eintragen oder auf der
Kommandozeile wählen:

| Stimme | `"stimme_en"` | Kommandozeile |
|---|---|---|
| fröhlicher älterer Mann, lebhaft | `{"engine": "kokoro", "voice": "am_santa", "speed": 1.2}` | `--engine kokoro --voice am_santa --rate 1.2` |
| warme, sehr deutliche Frauenstimme | `{"engine": "kokoro", "voice": "af_heart", "speed": 1.0}` | `--engine kokoro --voice af_heart` |

Alle Stimmen: `python3 studio/tts.py --list-voices --sprache en`. Eine andere Stimme ändert den Klang aller
folgenden Videos – nur auf Wunsch des Besitzers wechseln.
