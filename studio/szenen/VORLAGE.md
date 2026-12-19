# Szene NNN – <Titel ohne Emoji>
Geschichte studio/stories/NNN-stichwort.json · Länge ca. X s (nach der Klappe) · Schwierigkeit leicht/mittel/schwer · Reserviert für Studio: ja/nein

> **Vorlage für einen Szenen-Plan.** Kopieren nach `studio/szenen/NNN-stichwort.md` (gleicher Name wie die Geschichte), alle Zeilen mit „>“ löschen, Beispielzeilen ersetzen. Abschnitte und Tabellenköpfe genau so lassen. Deutsch; nur die Prompts für generate_avatar und generate_animation auf Englisch. Umfang ca. 90–180 Zeilen; fertige Beispiele: 001–004 in diesem Ordner.
> Zeiten: `python3 studio/queue.py --timings studio/stories/NNN-stichwort.json` – „Szene (nach der Klappe)“ = Länge, S01 … Snn = Satzzeiten (wörtlich übernehmen; t = 0 ist das Ende der Startklappe).
> Kopfzeile: Titel = "title" ohne Emoji. Schwierigkeit: leicht = 1 Set und bis 3 Figuren, mittel = 2 Sets oder bis 6 Figuren, schwer = mehr. „Reserviert für Studio: ja“ nur, wenn die Geschichte `"studio": true` hat.
> Immer: eigene Idee, familienfreundlich, kein Tod im Bild (abstrakt zeigen: Uhr, Farbe, leere Bank), keine Marken, Logos, echten Personen; Tipps sachlich richtig (Notruf 112). Die Geschichte muss ohne Ton und ohne Untertitel verständlich sein – die Stimme und die Untertitel kommen später dazu. Nicht machbar: echte Spiegelungen (stattdessen Rahmen mit zweitem Modell dahinter oder ViewportFrame), Lippenbewegung, echte Flüssigkeiten.

## Look
> Stil, Tageszeit und Licht (Lighting-Werte, beim Szenenstart setzen), Farbpalette, feste Kleidungsfarben der Hauptfiguren, Stimmung. Nie Magenta, Pink oder Lila auf großen Flächen (Magenta ist die Klappe).
- Stil: …
- Licht (beim Szenenstart setzen): z. B. sonniger Nachmittag – Lighting.ClockTime 15.5, Brightness 2.5
- Farben: … (ICH immer im senfgelben Hoodie)
- Stimmung: …
- Verboten: Magenta, Pink, Lila; keine Marken, Logos, echten Personen.
- Bildband (9:16): 0–3 s oberes Fünftel frei (Hook-Text); Untertitel unten ab ~66 % → Gesichter, Zahlen, Schilder zwischen 20 % und 62 % der Bildhöhe (äußerste Grenzen 15–65 %), mittig.

## Besetzung
> ID in GROSSBUCHSTABEN = Modellname im Ordner Figuren. Der Erzähler ICH ist männlich (die Computerstimme ist männlich). Aussehen = fertiger englischer Prompt für generate_avatar. Wenige Figuren (2–6), höchstens 12 in einer Einstellung.

| ID | Rolle | Aussehen (Prompt für generate_avatar) | Hinweise |
|---|---|---|---|
| ICH | Erzähler | "young man around 20, short messy brown hair, mustard yellow hoodie, dark blue jeans, white sneakers, friendly face, stylized Roblox avatar" | in jeder Einstellung derselbe Hoodie |

## Orte (Sets)
> Wenige, kompakte Sets (ca. 30 × 30 Studs), mehrfach aus anderen Winkeln nutzen. Mitte M = (NNN × 1000, 0, 0), z. B. 008 → (8000, 0, 0); ein zweites Set bei M + (0, 0, 300). Bau-Idee nennt das Werkzeug (Parts / generate_procedural_model / search_asset, nur kostenlos).

| ID | Ort | Beschreibung & wichtige Objekte | Bau-Idee |
|---|---|---|---|
| PARK | kleiner Park, Mitte M = (8000, 0, 0), ca. 30 × 30 Studs | Rasen, Kiesweg, Holzbank (Hauptmotiv), großer Baum, Laterne | Boden und Weg aus Parts; Bank und Baum mit generate_procedural_model; Laterne per search_asset |

## Requisiten & Effekte
> Liste: Name – Aussehen – Roblox-Technik – wann (Sekunde). Schrift über Köpfen = BillboardGui (Größe in Studs, LightInfluence 0, TextScaled, dicker Rand), Schilder = SurfaceGui, Leuchten = Highlight oder PointLight, Funken = ParticleEmitter oder Sparkles, Bewegung = TweenService. Schrift mindestens 5 % der Bildhöhe, lange Texte zweizeilig, Handy-Oberflächen neutral (kein App-Name, kein Logo).
- Zahl über ICH: BillboardGui 2.4 × 1.6 Studs über dem Kopf, weiße „0“ mit schwarzem Rand (FredokaOne), flackert bei 0.3 auf (Pop 1.5 → 1).

## Kameras & Punkte
> Jede Einstellung hat einen Marker K01, K02 … (unsichtbares, verankertes Part: CFrame = Kamera, LookVector = Blick). Position relativ zu Set und Figur beschreiben, dazu Bildhöhe der wichtigen Dinge, Einstellung und FOV. Faustregel: Figur + Zahl darüber braucht ca. 9–10 Studs Bildhöhe (FOV 45 ≈ 11 Studs Abstand); Push-in = zweiter Marker etwas näher. Das Bild ist schmal: Bildbreite ≈ 0.47 × Abstand (FOV 45) – ein Schild über dem Kopf höchstens ~90 % davon, zwei Schilder nebeneinander brauchen mehr Abstand; BillboardGuis mit AlwaysOnTop liegen immer obenauf, also nie vor einem Gesicht oder einem anderen Schild. Punkte P_<NAME> (Stand- und Wegpunkte) in dieselbe Tabelle, Einstellung „–“.

| Marker | Ort | Position/Blick | Einstellung |
|---|---|---|---|
| K01 | PARK | 11 Studs vor der Bank, Höhe 4.5, Blick auf ICHs Brust: Zahl ~30 %, Gesicht ~48 % | Halbnah, FOV 45 |

## Ablauf
> Eine Zeile pro Einstellung: 8–16 Einstellungen, jede mindestens 1.2 s, Zeiten lückenlos von 0.0 bis zur Länge. Alle Sätze S01 … Snn in Reihenfolge, mit Nummer und Wortlaut; mehrere Sätze mit + verbinden (S04 „…“ + S05 „…“); läuft ein Satz über zwei Einstellungen, dahinter (Anfang) bzw. (Fortsetzung). Schnitte möglichst auf Satzgrenzen.
> Kamera: Marker + Schnitt oder Fahrt („K05, Schnitt“, „K01 → K02, langsamer Push-in“, „K06, bei 12.4 Fahrt (Tween 0.6 s) zu K07“). Was passiert: konkrete Handlung mit Sekunden, Körpersprache statt Lippenbewegung, Animation als `Anim FIGUR (Dauer): "englischer Prompt"` (höchstens 10 s, eine klare Bewegung). Text im Bild: nur Schrift in der Welt.
> Einstellung 1 beginnt mit **HOOK-BILD:** – das Hook-Motiv ist nach spätestens 1 s groß zu sehen. Die letzte Einstellung ist ein starkes Schlussbild (am besten führt es zurück zum Anfang = Loop), das auch als Standbild wirkt.

| # | Zeit (s) | Satz | Ort | Kamera | Was passiert | Text im Bild |
|---|---|---|---|---|---|---|
| 1 | 0.0–3.0 | S01 „…“ (Anfang) | PARK | K01 → K02, langsamer Push-in | **HOOK-BILD:** ICH sitzt allein auf der Bank; bei 0.3 flackert über ihm groß die „0“ auf. Er schaut hoch und lässt die Schultern sinken. Anim ICH (3.0 s): "sitting young man looks up at something above his head, then slumps his shoulders sadly" | „0“ |

## Bau-Hinweise
> Nummerierte Liste: Reihenfolge, knifflige Stellen, Ersatz, wenn ein Generator scheitert, Ende-Timing.
1. Reihenfolge: Ordner `Workspace.Szenen.NNN` (Set, Figuren, Kameras, Punkte, Effekte) → Sets → Licht → Figuren mit generate_avatar (HumanoidRootPart verankern) → Anzeigen und Requisiten → Punkte und Kameras (jede mit screen_capture prüfen) → Animationen mit generate_animation → Drehbuch `ReplicatedStorage.Drehbuecher.NNN` aus der Ablauf-Tabelle → Testlauf mit Prüfliste → save_place.
2. Generator scheitert: Avatar → kostenloser R15-NPC (search_asset) in ähnlichen Farben; Modell → einfache Parts; Animation → kürzerer Prompt mit nur einer Bewegung.
3. Ende: letztes Ereignis bei … s (spätestens Länge − 1.0; Fahrten, Tweens und Zähler mit ihrer Dauer; „Push-in bis zum Ende“ zählt nicht) → 1.0 s halten → Endklappe bei ca. Länge. Das Schlussbild muss auch als Standbild wirken (fehlt Zeit, friert die Pipeline es ein).

## Prüfliste
> Abhaken im Testlauf mit screen_capture; eigene Punkte für jedes wichtige Schild, jede Zahl und den Twist ergänzen.
- [ ] Startklappe: ganzes Bild magenta, ohne Text, mindestens 1.5 s; danach sofort Einstellung 1
- [ ] Hook-Motiv nach spätestens 1 s, unterhalb des Hook-Texts (tiefer als ~20 %)
- [ ] Alle Zahlen und Schilder auf Handygröße lesbar und zwischen 20 % und 62 % der Bildhöhe
- [ ] Keine Spielerfigur, keine Roblox-Menüs, keine Logos, keine Geräusche, keine Untertitel; nirgends Magenta, Pink oder Lila; alle Texte deutsch
- [ ] Schnitte ±0.2 s an den Zeiten der Ablauf-Tabelle; Endklappe bei Länge ± 1 s, danach „FERTIG – Aufnahme stoppen“
