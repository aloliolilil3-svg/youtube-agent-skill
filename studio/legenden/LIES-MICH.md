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
