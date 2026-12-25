# Legenden der Welt (Serie seit 24.12.2026, Wunsch des Besitzers)

Kurze Gruselfilme (≤ 1 Minute, Englisch), je Folge eine echte Legende aus einem anderen Land. Eigene kleine Zeichen-Maschine
(Canvas, Chromium), ohne Credits und ohne fremde Bilder oder Töne.

**Stil – immer so:** flache Cartoon-Figuren mit zwei Farbtönen, dunkelblaue Nacht, großer Mond, Silhouetten, warmes
Lampenlicht, dunkler Rand, feines Filmkorn; oben links roter Punkt + Uhrzeit + Land; 1–2 Wörter groß unten (creme, wichtige
Wörter gelb, gefährliche rot); extreme Nahaufnahmen (Auge mit Spiegelbild), Ich-Sicht, Schnitt alle 1–3 s.
**Ton – immer so:** Gruselstimme (`gruselstimme.py` macht sie aus der normalen Erzählstimme), eigene Gruselmusik
(`grusel_teppich` über den ganzen Film), passende Geräusche zu jeder Handlung, aber KEINE Laute der Wesen.
**Geschichte – immer so:** Zuschauer ist „you“; erster Satz = Regel oder Gefahr, erstes Bild = Gesicht groß; Regel der Legende
klar sagen; kurze Hoffnung („You are safe“); wirklich unerwarteter Schluss im letzten Satz. Fakten der Legende mit zwei Quellen
prüfen; Erfundenes mit „people say“ bzw. in der Beschreibung kennzeichnen. Kein Blut, keine Kopie einer Filmfigur, wirkliche
Personen respektvoll, keine religiösen Zeichen als Gag.

**Länder-Paket – Pflicht seit 25.12.2026:** Akzent, Landes-Worte, Instrument, Bild des Landes, eine einmalige Idee (`FORMAT.md` „Jedes Land unverwechselbar“).

**Akzent einschalten:** Feld `"akzent": "indien"` in der Geschichte (Namen in `akzent/akzente.json`; bisher `indien`, `spanisch`, `brasilien`).
`akzent/akzent.py STORY.json` macht daraus einmal eine Vorlage: Eine freie Kokoro-Computerstimme spricht ein paar Sätze in der
Landessprache. `studio/tts.py` nimmt sie über `RRYUM_VORLAGE=PFAD` als Vorbild für den Erzähler (nie die Stimme eines echten Menschen):
`RRYUM_VORLAGE=$(python3 studio/legenden/akzent/akzent.py STORY.json) python3 studio/tts.py --story STORY.json …`
Neues Land: Kokoro hat Hindi (hm_), Spanisch (em_), Französisch (ff_), Italienisch (im_), Japanisch (jm_), Portugiesisch (pm_),
Chinesisch (zm_), Britisch (bm_). Gibt es keine passende Stimme: normaler Erzähler, dafür mehr Landes-Worte, Musik und Bild.
**Landesmusik:** `indien_teppich`, `karibik_teppich`, `brasilien_teppich`. **Landesschrift:** freie Noto-Schrift nach `schrift/`, `@font-face` in `seite.html`,
im Film `schriften: [['Kannada', 'Probetext']]`.

## So entsteht eine Folge
1. Geschichte `studio/stories/en/NR-name.json` (≤ 150 Wörter, 20–24 Sätze), Stimme `tts.py`, Wortzeiten `wortzeiten.py`.
2. `python3 studio/legenden/gruselstimme.py stimme_klar.mp3 stimme.mp3 --zeiten zeiten.json` (Zeiten bleiben gleich). OHNE `--name`: Der
   Besitzer will keine Laute und keine verzerrten Namen der Wesen mehr (24.12.2026, `FORMAT.md` „Geräusche und Namen“).
3. Film `studio/legenden/filme/NR-name.js` (Muster: 131, 132). Vorschau: `node studio/legenden/render.cjs --film NR-name
   --zeiten zeiten.json --bogen bogen.jpg --anteil 0.6 --spalten 8 --breite 235` – jede Szene ansehen, auch Bild 0.
4. `node studio/legenden/render.cjs --film NR-name --zeiten zeiten.json --out bild.mp4 --nachlauf 2.2 --plan plan.json`
5. `python3 studio/legenden/schnitt.py --film bild.mp4 --stimme stimme_grusel.mp3 --plan plan.json --out NR-name-en.mp4`
6. Prüfen (≤ 60 s, −13,5 LUFS, Spitze ≤ −1 dB), schicken, in den Video-Ordner, Bereich „Grusel-Legenden“.

## Folgen
131 Kuchisake-onna (Japan) · 132 Baba Vanga (Bulgarien) · 133 Baba Yaga (Russland) · 134 La Llorona (Mexiko) · 135 Kallikantzaroi (Griechenland) ·
136 Banshee (Irland) · 137 Yule Cat (Island) · danach: Krampus (Alpen), Pontianak (Malaysia), Drekavac
(Serbien), Adze (Ghana/Togo), Teke Teke (Japan). El Silbón (Venezuela) gibt es als Blockfilm 130.
Schrift: Oswald und JetBrains Mono (OFL, Lizenz in `schrift/`).

## Deep Music Storys (`deep.js`, Folgen 176–275)
Gleiche Maschine, eigener Baukasten `deep.js`; Regeln in `studio/FORMAT.md`. Muster: 200, 214, 240, 270, 275. Werkzeuge in `werkzeug/` (Pfade zeigen auf den Arbeitsordner):
- `kopf.js` = gemeinsamer Anfang jedes Films; `vor.sh NR NAME SZENENZAHL [ZEICHEN]` = Vorschau aller Szenen, zeigt auch die Zeit des zweiten Schnitts (**muss unter 2,0 s liegen**, mit der echten Stimme noch einmal prüfen).
- `stimmen_alle.sh`, `filme_alle.sh` = Warteschlangen, nach jedem Abbruch einfach neu starten. Programme in einer `while read`-Schleife immer mit `</dev/null` starten, sonst liest ffmpeg die Liste weg.
- `blitz.py FILM…` sucht Einzelbild-Blitze (ein Bild ganz anders als davor und danach); `heil.sh` ersetzt sie durch das Bild davor.
Stolpersteine: `verlauf()` füllt immer das ganze Bild · `ebene` nicht verschachteln · Durchsichtigkeit nie zurückrechnen (`/=`), immer `save/restore` (sonst Kopf für ein Bild durchsichtig) ·
Sprechblasen y ≥ 380 · Zahlen mit `??` statt `||` vorbelegen (0 ist gültig) · Marken nicht über Sonne, Mond, Gesicht.
