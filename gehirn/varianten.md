# Varianten – für jeden Schritt viele Möglichkeiten

Jedes Video wird aus Varianten zusammengesetzt, **eine pro Bereich**. So wird jedes Video anders (YouTube zahlt
nichts für schablonenhafte, sich wiederholende Videos – `studio/FORMAT.md` §9, §12), und wir lernen, was wirkt.

**Regeln**
1. Pro Video aus jedem Bereich eine Variante wählen und die Kürzel in den Verlauf schreiben:
   `python3 studio/gehirn.py verlauf "Video NNN „Titel“ – Varianten: G2 H-B A2 E1 F-Pia O-schule L-tag K2 V1 T1 B1 S2 X1"`
2. Gegenüber dem letzten Video **mindestens zwei** der Bereiche G, H, A, E, F anders; dieselbe Kombination aus
   G + H + E nicht innerhalb der letzten 5 Videos. Prüfen mit `python3 studio/gehirn.py varianten`.
3. Nach den Zahlen (`studio/FORMAT.md` §14) hinter die Variante **gut / mittel / schwach** mit Datum schreiben.
   Gute öfter, schwache seltener. Immer nur **eine** Sache auf einmal ändern.
4. Neue Varianten dürfen dazukommen – mit Kürzel, einer Zeile Erklärung und einem Beispiel.
5. **Jedes Video hat mindestens einen Spektakel-Moment** (Bereich S), am besten im Höhepunkt (etwa Sekunde
   30–45) – Wunsch des Besitzers vom 20.12.2026. Die Geschichte bleibt trotzdem vorn: Effekte zeigen, was
   gesagt wird, sie ersetzen keine Pointe.
6. **Ton nur aus eigener Herstellung** (Bereich X): nie Musik, Geräusche oder Stimmen aus fremden Videos.

## G – Geschichtentyp
| Kürzel | Typ | Beispiel |
|---|---|---|
| G1 | Stadt-Regel: In der Stadt gilt eine verrückte Regel | Jeden Dienstag fällt die Schwerkraft aus (009) |
| G2 | Ding mit Gefühlen/Leben | Das Haustier ist ein Kühlschrank (008) |
| G3 | Etwas ist plötzlich weg | Dem Rathaus fehlt eine Ecke |
| G4 | Kraft mit Haken: jemand kann etwas, aber … | Wenn Pia niest, ist sie weg |
| G5 | Rollentausch: falsches Wesen im falschen Job | Der neue Busfahrer ist ein Bär |
| G6 | Was wäre, wenn … (sparsam) | Was wäre, wenn Katzen bellen? |
| G7 | Erfindung geht schief (Oma Bolzen) | Die Hausaufgaben-Maschine macht zu viel |
| G8 | Tier stellt alles auf den Kopf (Würfel) | Würfel wird aus Versehen Bürgermeister |
| G9 | Termin/Feiertag (nur im Zeitfenster) | Geschenk, Silvester-Zauber |
| G10 | Zweiteiler (beide Teile vorher fertig) | Pia niest (Teil 1/2, Teil 2/2) |
| G11 | Duell-Parodie: ernster Kampf-Aufbau, lustige Auflösung (Trend, gehirn/trends.md) | Schneeball-Duell, Wolf gegen Oma |
| G12 | Anime-Duell: zwei eigene Kämpfer, „Wer gewinnt?“, Sieger im Video, Respekt am Ende (nur `studio/anime/`, nicht in der Eckhausen-Warteschlange) | Jaro gegen Grollo (`studio/anime/test/blitz-gegen-stein.json`) |
| G13 | Spektakel-Abenteuer: riesiger Ort oder Maßstab, krasse Kräfte, ein Wunder (Wunsch des Besitzers 20.12.) | Im Weltraum gibt's nur einen Tropfen (Idee 40) |

## H – Hook (erster Satz, Sekunde 0–2, höchstens 10 Silben) – `studio/FORMAT.md` §4
| Kürzel | Formel | Beispiel |
|---|---|---|
| H-A | Stadt-Regel: „Bei uns …“ | „Bei uns wachsen Mützen auf Bäumen.“ |
| H-B | Ding mit Eigenschaft | „Der Mond hat Schluckauf.“ |
| H-C | Plötzlich weg | „Unserem Rathaus fehlt eine Ecke.“ |
| H-D | Kraft mit Haken | „Wenn Pia niest, ist sie weg.“ |
| H-E | Rollentausch | „Unser neuer Busfahrer ist ein Bär.“ |
| H-F | Was wäre, wenn (sparsam) | „Was wäre, wenn Katzen bellen?“ |
| H-G | Ich-Satz mit verrücktem Ding | „Mein Haustier ist ein Kühlschrank.“ |
| H-H | Zeitpunkt + Ereignis | „Dienstag um zehn, alle schweben.“ |
| H-I | Stadt-Regel mit „Alle – außer mir“ (Trend 12/2026, eigene Umsetzung) | „Bei uns malt man mit Atemwolken.“ → „Alle. Außer mir.“ |
| H-J | Duell-Ansage „Klein gegen groß“ (Anime-Duelle) | „Kleiner Funke gegen riesigen Berg!“ |
| H-K | Das Einzige seiner Art (Spektakel) | „Im Weltraum gibt's nur einen Tropfen.“ |

## A – Aufbau
| Kürzel | Bogen |
|---|---|
| A1 | Regel → Beweis → Held + Frage → 2 Steigerungen → Wendung → Auflösung → Ende (`studio/FORMAT.md` §3) |
| A2 | Chaos-Kette: drei immer verrücktere Folgen, dann eine Pointe |
| A3 | Rätsel → Hinweise im Alltag → Auflösung mit Rückblick auf die Hinweise |
| A4 | Countdown: bis zu einer Uhrzeit muss etwas klappen |
| A5 | Ich-Tagebuch: der Erzähler berichtet seinen verrückten Tag |
| A6 | Vorher/Nachher: so war es – dann kam die Regel |
| A7 | Duell-Bogen: Ansage → Kräfte zeigen → Zusammenprall → Tiefpunkt → Comeback mit Signatur-Attacke → großer Zusammenprall → Respekt (Anime-Duelle, z. B. Jaro gegen Grollo) |

## E – Ende – `studio/FORMAT.md` §8
| Kürzel | Ende |
|---|---|
| E1 | Wendung: abgeschlossen, überraschend, fair (Standard, etwa jedes 2. Video) |
| E2 | Loop: letzter Satz und letztes Bild führen zum Anfang (etwa jedes 4. Video) |
| E3 | Teil 2: nur wenn beide Teile fertig sind, Teil 2 spätestens nach 48 h |
| E4 | Pointe in höchstens 5 Wörtern, dreht den Hook um |
| E5 | Ruhiges Gefühlsbild mit einem warmen Satz |
| E6 | Kleine offene Pointe ohne Versprechen (z. B. „Und der Toaster ist gerade abgehauen.“) |

## F – Hauptfigur (Serie Eckhausen, `studio/FORMAT.md` §9)
F-Jori · F-Pia · F-OmaBolzen · F-Wuerfel · F-Eckbert · F-Kreide · F-Mehlig · F-Funkel · F-Ich (namenloser Ich-Erzähler)
Anime-Duelle (nur `studio/anime/`): F- + Kämpfer-Name aus `studio/anime/kaempfer.md`, z. B. F-Jaro, F-Grollo
Figuren aus Prompts des Besitzers (`gehirn/prompt-vorlagen.md`, Vorlage A): F- + Name aus dem Prompt, z. B. F-Jack
(Jack mit Schwester Emma und dem Uhrmacher, 012 „Zauberuhr“)

## O – Orte (Bau-Namen: `studio/anim/KATALOG.md`)
O-strasse · O-wohnzimmer · O-kueche · O-kinderzimmer · O-schule · O-pausenhof · O-supermarkt · O-marktplatz ·
O-park · O-schwimmbad · O-stadt-oben · weitere aus dem Katalog. 2–4 Orte pro Video, viele Blickwinkel.

## L – Licht – `studio/FORMAT.md` §5
L-goldene_stunde (Hook) · L-tag · L-innen_gemuetlich · L-daemmerung (Spannung) · L-nacht · L-weissblitz (Wunder,
höchstens 3–4 pro Video) · L-weihnachtsnacht (warm-festliche Nacht, 011) · L-anime_abendrot (Duell-Abendrot, Anime-Test) · L-regenwetter (grauer Regentag, aber Haut und
Kleidung behalten ihre Farben – statt Licht „sturm“, wenn Hauptfiguren im Regen spielen; 012)

## K – Kamera-Stil
| Kürzel | Stil |
|---|---|
| K1 | Ruhig: Halbnah/Nah, wenige Fahrten, Schnitt am Satzende |
| K2 | Lebhaft: viele Blickwinkel, kurze Einstellungen (0,8–1,5 s), Schnitt auch auf Schlüsselwörter |
| K3 | Abenteuer: Totale von oben, Fahrten, Mitzieher bei Bewegung |
| K4 | Rückblick-Montage: frühere Einstellungen neu gezeigt (für A3) |

## V – Stimme (nur zum Testen, eine Änderung auf einmal)
| Kürzel | Tempo / Satzpause |
|---|---|
| V1 | Standard aus `studio/config.json` |
| V2 | etwas schneller (Tempo +0,05, Pause −0,05 s) |
| V3 | etwas ruhiger (Tempo −0,05, Pause +0,05 s) |

## T – Titel – `studio/FORMAT.md` §10
T1 „Was wäre, wenn …?“ · T2 „Bei uns …“ · T3 „Wer hat …?“ · T4 „<Figur> und <Problem>“ · T5 „Mein … ist ein …“ ·
T6 „… (Teil 1/2)“ · T7 „Warum …?“ · T8 „Schau … nicht …“ (Warnung: „Schau dieses Geschenk nicht zu lange an“) ·
T9 „X gegen Y – wer gewinnt?“ (Anime-Duelle: „Kleiner Funke gegen riesigen Berg – wer gewinnt?“) ·
T10 „<Figur> kann … – und <Haken>“ (Kraft mit Preis: „Jack hält die Zeit an – und wird jedes Mal älter“, 012)

## B – Beschreibung
B1 neugierig machender Satz · B2 echte Frage an die Zuschauer (nur ohne „Für Kinder“) – immer mit dem Pflichtsatz
aus `studio/FORMAT.md` §10

## # – Hashtags
`#animation` + eins von `#geschichte` · `#lustig` · `#kurzgeschichte` · `#waswärewenn` · `#indieserstadt` +
`#eckhausen`. Nie `#roblox` und andere fremde Marken.

## S – Spektakel-Moment (mindestens einer pro Video, Regel 5)
Gibt es den Effekt in der Maschine noch nicht (`studio/anim/KATALOG.md`), eine andere S-Variante nehmen und den
fehlenden Effekt in `gehirn/stand.md` unter „Als Nächstes“ notieren.
| Kürzel | Moment | Beispiel |
|---|---|---|
| S1 | Riesen-Maßstab / Weltraum: etwas Einzigartiges, unfassbar Großes | Ein Wassertropfen, so groß wie ein Haus, schwebt zwischen Sternen |
| S2 | Krasse Fähigkeit, sichtbar: Aufladen mit Aura, Strahl, Funken, Druckwelle | Pia lädt sich golden auf und hebt den Bus an |
| S3 | Verwandlung | Der Kühlschrank klappt sich zum Raumschiff auf |
| S4 | Elemente prallen zusammen | Feuerstrahl trifft Eis – riesige Dampfwolke |
| S5 | Zeitlupe + Weißblitz im Höhepunkt | Der Tropfen platzt in tausend glitzernde Tropfen |
| S6 | Belohnungs-Regen: Zahlen, Sterne oder Münzen fliegen hoch (Trend 12/2026, eigene Umsetzung) | Jede gute Tat gibt „+1“ Stern über dem Kopf |
| S7 | Massen-Chaos: die ganze Stadt auf einmal | Alle Häuser hüpfen gleichzeitig |
| S8 | Größenwechsel winzig ↔ riesig | Würfel wird so groß wie das Rathaus |

## X – Ton (nur eigene Herstellung, Regel 6)
| Kürzel | Ton |
|---|---|
| X0 | Nur Stimme (so waren 008 und 009) |
| X1 | **Standard** (Wunsch des Besitzers 20.12.2026): Stimme + eigene Geräusche an den Effekt-Stellen (Wusch, Knall, Glitzer, Pling), keine Musik – die Musik legt der Besitzer beim Hochladen selbst darüber |
| X2 | X1 + eigene leise Musik passend zur Stimmung (fröhlich, spannend, Weltraum, festlich, Kampf) – zurzeit aus, nur wenn der Besitzer es wieder will |
| X3 | Video ohne eigene Musik; der Besitzer wählt beim Hochladen in der YouTube-App leise Musik aus YouTubes eigener Sammlung („Sound hinzufügen“) – nie bei X2 |

## N – Notfall-Varianten (wenn ein Schritt scheitert)
| Schritt | Variante 1 | Variante 2 | Variante 3 |
|---|---|---|---|
| Idee | nächste offene Idee aus `studio/ideen.md` | neue Idee aus G × H × E | ältere Geschichte („alt“) |
| Stimme | nochmal versuchen | `--vorbereiten`, dann nochmal | heute kein Video, im Abschluss melden |
| Drehbuch ungültig | Fehlermeldung beheben | weniger Einstellungen, einfachere Aktionen | anderer Ort aus dem Katalog |
| Rendern zu langsam/kaputt | `--worker` anpassen | weniger Einstellungen / 24 fps | heute kein Video |
| Untertitel/Schnitt | Fehlermeldung beheben | Standard-Schrift | ohne Ein-Wort-Modus nicht hochladen |
| Hochladen | nochmal nach 30 s | Übergabe an den Besitzer | morgen nachtragen |
| Speichern (Push) | nochmal mit Pause | `bash studio/sicherung.sh arbeit/tageslauf` | im Abschluss melden |
