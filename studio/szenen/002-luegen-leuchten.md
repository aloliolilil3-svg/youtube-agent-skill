# Szene 002 – In dieser Stadt leuchtest du rot, wenn du lügst
Geschichte studio/stories/002-luegen-leuchten.json · Länge ca. 41.0 s (nach der Klappe) · Schwierigkeit mittel · Reserviert für Studio: nein

## Look
- Stil: ruhige Familiengeschichte in einer gemütlichen Roblox-Stadt; nahe Einstellungen, viel Gesicht, Hände und kleine Gesten.
- Licht (beim Szenenstart setzen): früher Abend – Lighting.ClockTime 18.3, Brightness 1.5, Ambient (110, 100, 90); Himmel dunkelblau mit orangem Rand (wirkt er lila oder rosa: Atmosphere.Decay blau-grau (90, 100, 120) oder ClockTime 18.0). In der Wohnung warmes Lampenlicht (PointLights 255, 190, 120). Schuss 12 (Nacht): nur die Tischlampe – das Gesicht bleibt trotzdem gut hell.
- Farben: Holz, Creme, Dunkelblau; ICH im hellblauen Hoodie, MUTTER in senfgelber Strickjacke. Rot (255, 45, 45) gehört nur der Lüge (Schuss 1). Am Schluss warmes Gold.
- Stimmung: Schuss 1 frech und hell; die Wohnung erst gemütlich, ab dem Tagebuch still und schwer; die Umarmung warm und erlösend.
- Verboten: Magenta, Pink, Lila auf großen Flächen – das Lügen-Rot ist reines Rot, nie Richtung Pink; keine Marken, Logos, echten Personen.
- Bildband (9:16): 0–3 s oberes Fünftel frei (Hook-Text, bis ~20 %); Untertitel unten ab ~66 % → Gesichter, Kalender, Tagebuch-Zeilen zwischen 20 % und 62 %, mittig. Wörter auf Schildern untereinander, damit sie in die schmale Breite passen.

## Besetzung
| ID | Rolle | Aussehen (Prompt für generate_avatar) | Hinweise |
|---|---|---|---|
| ICH | Erzähler, Sohn (ca. 15) | "teen boy around 15, short dark brown hair, oversized light blue hoodie, grey joggers, white sneakers, thoughtful face, stylized Roblox avatar" | hält in Schuss 7–10 das Tagebuch |
| MUTTER | Mutter (ca. 40) | "tired but kind woman around 40, brown hair in a messy bun, mustard yellow knitted cardigan over a white t-shirt, dark blue jeans, house slippers, soft smile, stylized Roblox avatar" | leuchtet nie rot |
| JUNGE | Junge im Hook (ca. 10) | "10-year-old boy, blue baseball cap, green t-shirt, denim shorts, sneakers, cheeky face, stylized Roblox avatar" | Model:ScaleTo(0.75); leuchtet rot |
| HERR | Passant | "friendly middle-aged man with a short grey beard, brown jacket, beige trousers, stylized Roblox avatar" | nur Schuss 2 |
| FRAU | Passantin | "young woman with black curly hair, green raincoat, jeans, small backpack, stylized Roblox avatar" | nur Schuss 2 |

## Orte (Sets)
| ID | Ort | Beschreibung & wichtige Objekte | Bau-Idee |
|---|---|---|---|
| STRASSE | Wohnstraße, Mitte M = (2000, 0, 0), ca. 50 × 30 Studs | Gehweg, zwei Hausfassaden mit Fenstern (ein Erdgeschoss-Fenster mit Sprung), warme Laternen, an einer Laterne ein senkrechtes Banner, Bank, Blumenkübel; weitere Fassaden als Rückwand | Fassaden/Gehweg aus Parts; Laternen + Bank generate_procedural_model; Sprung = SurfaceGui mit weißen, schräg gedrehten Linien |
| WOHNUNG | Wohnküche, Mitte M2 = M + (0, 0, 300), ca. 24 × 18 Studs | Vier Wände + Decke (Kameras stehen im Raum): Küchenzeile mit Fenster (draußen dunkelblaue Stadt-Kulisse mit gelben Fensterpunkten), Esstisch mit 2 Stühlen und Hängelampe, Tür zum Flur mit Abreißkalender daneben, Kommode mit Schublade, Sofa, Teppich | Wände/Boden aus Parts (Holzboden, Creme-Wände); Möbel generate_procedural_model; Kulisse = Part mit SurfaceGui (Lichtpunkte) |

## Requisiten & Effekte
- Texte allgemein: FredokaOne für Schilder, Handschrift (Kalam oder PatrickHand) im Tagebuch; Buchstaben mindestens 5 % der Bildhöhe (außer den kleinen Muster-Zeilen in Schuss 8); guter Kontrast, LightInfluence 0.
- Lügen-Leuchten: Highlight am Modell (FillColor 255, 45, 45; FillTransparency 0.35; OutlineColor 255, 90, 90) + roter PointLight im HumanoidRootPart (Brightness 3, Range 12, färbt Wand und Boden); pulsiert (FillTransparency 0.2 ↔ 0.5 alle 0.4 s) – nur JUNGE, Schuss 1, ab 0.3.
- Ball: orange-weiß, ohne Logo, in JUNGEs rechter Hand hinter dem Rücken (Weld), seitlich sichtbar – Schuss 1.
- Fenster mit Sprung: SurfaceGui auf der Scheibe, 6–8 weiße, schräg gedrehte Linien als Stern – Schuss 1.
- Banner: senkrechte Stoffbahn (2 × 5 Studs, dunkelblau) an einer Laterne, Unterkante über Kopfhöhe (ca. 5.6 Studs, sonst verdecken die Köpfe „WAHRHEIT“), weiße Schrift untereinander „STADT“ / „DER“ / „WAHRHEIT“ – Schuss 2.
- Abreißkalender: Part neben der Tür (2.6 × 2.6 Studs, Mitte auf Höhe 5), SurfaceGui mit großem Wochentag; Blattwechsel = altes Blatt kippt 60° nach vorn und wird in 0.3 s durchsichtig. Schuss 4: „MONTAG“ → „DIENSTAG“ (8.7) → „MITTWOCH“ (9.7); Schuss 13: „FREITAG“.
- Tagebuch zu: dunkelgrüner Einband, goldene Schrift „TAGEBUCH“; liegt in der Schublade (fährt per Tween 1 Stud heraus) – Schuss 7, 11.
- Tagebuch offen: zwei Seiten (Parts) mit SurfaceGui, je ~12 Zeilen „Ich darf nicht lügen.“ in dunkelblauer Handschrift; ein drittes Blatt dreht sich zweimal um den Buchrücken (Tween 0.4 s) – Schuss 8 und 12.
- Große Zeile für die Nahaufnahme: auf der rechten Seite eine Zeile groß, zweizeilig („Ich darf nicht“ / „lügen.“ – einzeilig passt sie nicht groß genug in die schmale Bildbreite); die Zeile darunter fester geschrieben, daneben ein runder grau-blauer Fleck (Träne als flache, halbtransparente Scheibe) – Schuss 9.
- Stift in MUTTERs rechter Hand (Weld) – Schuss 12.
- Warmes Schlusslicht: Hängelampe PointLight Brightness 1.5 → 3 (Tween 1.4 s ab 38.6) + wenige goldene Lichtpunkte (ParticleEmitter, Rate 4, steigen langsam) – Schuss 15.

## Kameras & Punkte
| Marker | Ort | Position/Blick | Einstellung |
|---|---|---|---|
| K01 | STRASSE | 7 Studs vor JUNGE (P_JUNGE), Höhe 2.6 (leichte Untersicht), Blick auf sein Kinn; Gesicht ~45 %, Fenster mit Sprung seitlich hinter ihm auf Kopfhöhe, Ball an der Hüfte sichtbar | Halbnah, FOV 45 |
| K02 | STRASSE | wie K01, 1.5 Studs näher (Ende Push-in) | Nah, FOV 45 |
| K03 | STRASSE | 14 Studs vor dem Treffpunkt (Gehweg-Mitte), Höhe 5; Banner hinter den beiden bei ~20–40 %, Gesichter ~45 % | Halbtotale, FOV 50 |
| K04 | WOHNUNG | 7 Studs hinter MUTTER (P_MUTTER_FENSTER), Höhe 4.6, Blick zum Fenster: ihr Rücken mittig, Stadtlichter dahinter | Halbnah, FOV 45 |
| K05 | WOHNUNG | wie K04, 1.5 Studs näher (sie dreht sich zur Kamera um) | Halbnah, FOV 45 |
| K06 | WOHNUNG | im Raum, 12 Studs vor der Tür (P_ICH_TUER), Höhe 4.4; ICH links, Kalender rechts neben seinem Kopf, beide zusammen mittig (bei 9 Studs passen sie nicht nebeneinander ins 9:16-Bild): Kalender ~33–59 %, Gesicht ~48 % (auch Schuss 13) | Halbnah, FOV 45 |
| K07 | WOHNUNG | 8 Studs vor MUTTER am Tisch (P_MUTTER_TISCH, sitzt), Höhe 3.6; Gesicht ~45 %, Lampe oben im Bild | Halbnah, FOV 45 |
| K08 | WOHNUNG | über ICHs Schulter (ICH steht vorne links, Hinterkopf unten links angeschnitten), 7 Studs bis MUTTER am Tisch | Halbnah, FOV 40 |
| K09 | WOHNUNG | wie K08, 2 Studs näher (Ende Push-in) | Nah, FOV 40 |
| K10 | WOHNUNG | seitlich der Kommode (P_ICH_KOMMODE), 8 Studs, Höhe 3.2; ICH kniend und Schublade im Bild, Gesicht ~45 % | Halbnah, FOV 45 |
| K11 | WOHNUNG | wie K10, 2 Studs näher an Buch und Gesicht (Ende Push-in) | Nah, FOV 45 |
| K12 | WOHNUNG | über ICHs Schulter steil nach unten auf das offene Buch in seinen Händen; Doppelseite füllt 25–60 % | Detail, FOV 40 |
| K13 | WOHNUNG | wie K12, 1 Stud näher (Ende Push-in) | Detail, FOV 40 |
| K14 | WOHNUNG | senkrecht über der rechten Seite, sehr nah: die große (zweizeilige) Zeile quer bei ~35–50 %, füllt ~90 % der Bildbreite | Detail, FOV 30 |
| K15 | WOHNUNG | wie K14, zur nächsten großen Zeile verschoben (Zeile mit Fleck bei ~35–50 %) | Detail, FOV 30 |
| K16 | WOHNUNG | 6 Studs vor ICH, Höhe 4.4: Gesicht ~45 %, Buch unten bei ~60 % | Nah, FOV 40 |
| K17 | WOHNUNG | tief seitlich am Tisch (Höhe 1.6), 7 Studs von MUTTER (bei 5 Studs liegt die Hand schon unter den Untertiteln), Blick schräg nach oben: Gesicht ~25 %, Hand mit Tagebuch unter der Tischplatte ~55 % | Halbnah Untersicht, FOV 50 |
| K18 | WOHNUNG | 7 Studs schräg vor MUTTER am Tisch, Höhe 3.8; Gesicht ~42 %, Buch und Stift ~58 % | Halbnah, FOV 45 |
| K19 | WOHNUNG | wie K18, 2 Studs näher (Ende Push-in) | Nah, FOV 45 |
| K20 | WOHNUNG | seitlich zu MUTTER (steht am Tisch, P_MUTTER_STEHT), 10 Studs, Höhe 4.5; ICH kommt von rechts ins Bild | Halbnah (Zweier), FOV 45 |
| K21 | WOHNUNG | über ICHs Schulter auf MUTTERs Gesicht in der Umarmung, 4 Studs, Höhe 4.6; Gesicht ~42 % | Nah, FOV 40 |
| K22 | WOHNUNG | wie K21, 1 Stud näher (Ende Push-in) | Nah, FOV 40 |
| P_JUNGE | STRASSE | M + (0, 0, 0) vor dem Fenster mit Sprung, Blick zur Straße (Süden) | – |
| P_HERR_A, P_HERR_B | STRASSE | M + (−6, 0, 8) → M + (−1, 0, 8) | – |
| P_FRAU_A, P_FRAU_B | STRASSE | M + (6, 0, 8) → M + (1, 0, 8) (treffen sich in der Mitte vor dem Banner) | – |
| P_MUTTER_FENSTER | WOHNUNG | M2 + (−8, 0, −7) vor dem Küchenfenster, Blick zum Fenster | – |
| P_ICH_TUER | WOHNUNG | M2 + (9, 0, −6) im Türrahmen, Blick in den Raum; Kalender rechts daneben | – |
| P_MUTTER_TISCH | WOHNUNG | M2 + (0, 0, 0): sitzt am Tisch, Blick Richtung Tür | – |
| P_ICH_KOMMODE | WOHNUNG | M2 + (8, 0, 6): kniet vor der Kommode | – |
| P_MUTTER_STEHT | WOHNUNG | M2 + (−1.5, 0, 1) neben dem Tisch, stehend | – |
| P_ICH_A, P_ICH_B | WOHNUNG | M2 + (1.5, 0, 1) → M2 + (0.1, 0, 1) (Schritt in die Umarmung) | – |

## Ablauf
| # | Zeit (s) | Satz | Ort | Kamera | Was passiert | Text im Bild |
|---|---|---|---|---|---|---|
| 1 | 0.0–3.9 | S01 „In dieser Stadt leuchtet dein Körper rot, sobald du lügst.“ | STRASSE | K01 → K02, langsamer Push-in | **HOOK-BILD:** JUNGE steht vor dem Fenster mit Sprung, den Ball hinter dem Rücken, und schüttelt heftig den Kopf (die Lüge – nur Körpersprache). Ab 0.3 leuchtet er grell rot auf (Highlight + rotes Licht auf Wand und Boden) und pulsiert. Anim JUNGE (3.9 s): „child hides a ball behind his back, shakes his head no quickly several times, nervous grin, shifts his weight from foot to foot“ | – |
| 2 | 3.9–5.6 | S02 „Deshalb lügt hier niemand.“ | STRASSE | K03, Schnitt | HERR und FRAU kommen sich entgegen (Tween P_…_A → P_…_B), lächeln und geben sich die Hand – niemand leuchtet. Anim HERR und FRAU (1.7 s): „walks up to someone, smiles warmly and shakes hands“ | Banner „STADT“ / „DER“ / „WAHRHEIT“ |
| 3 | 5.6–7.7 | S03 „Niemand, außer meiner Mutter.“ | WOHNUNG | K04 → K05, Push-in | MUTTER steht mit dem Rücken zur Kamera am Küchenfenster, draußen die Stadtlichter; bei 6.4 dreht sie sich um und setzt ein müdes Lächeln auf. Anim MUTTER (2.1 s): „woman stands at a window with arms crossed, then turns around slowly and puts on a tired smile“ | – |
| 4 | 7.7–10.8 | S04 „Jeden Abend fragte ich sie:“ + S05 „Ist alles okay?“ | WOHNUNG | K06, Schnitt | ICH lehnt im Türrahmen, legt den Kopf schief und fragt mit offener Hand. Daneben blättert der Kalender: „MONTAG“ → „DIENSTAG“ (8.7) → „MITTWOCH“ (9.7) – jeden Abend dasselbe. Anim ICH (3.1 s): „teen boy leans against a door frame, tilts his head and gestures with one open hand as if asking a caring question“ | Kalender „MONTAG“ / „DIENSTAG“ / „MITTWOCH“ |
| 5 | 10.8–13.8 | S06 „Und jeden Abend sagte sie:“ + S07 „Ja, alles gut.“ | WOHNUNG | K07, Schnitt | MUTTER sitzt am Tisch, schaut auf, lächelt warm, nickt zweimal und zeigt bei 12.7 kurz den Daumen hoch. Anim MUTTER (3.0 s): „woman sitting at a table looks up, smiles warmly, nods twice and gives a small thumbs up“ | – |
| 6 | 13.8–16.6 | S08 „Und sie leuchtete nicht.“ + S09 „Kein bisschen.“ | WOHNUNG | K08 → K09, langsamer Push-in | Über ICHs Schulter: MUTTER lächelt weiter – kein roter Schimmer, das Licht bleibt warm. Bei 15.5 legt ICH misstrauisch den Kopf schief. Anim ICH (2.8 s, von hinten): „tilts his head slowly to the side, suspicious, leans forward slightly“ | – |
| 7 | 16.6–20.1 | S10 „Bis zu dem Tag, an dem ich ihr Tagebuch gefunden habe.“ | WOHNUNG | K10 → K11, Push-in | ICH kniet vor der Kommode, zieht die Schublade auf (17.0), nimmt das grüne Buch heraus (ab 18.3 an seinen Händen) und starrt auf den Einband. Anim ICH (3.5 s): „kneels, pulls open a low drawer, lifts out a book with both hands and stares at the cover“ | „TAGEBUCH“ auf dem Einband |
| 8 | 20.1–23.4 | S11 „Darin stand nur ein Satz, hundertmal hintereinander:“ | WOHNUNG | K12 → K13, Push-in | Das offene Buch in ICHs Händen: beide Seiten voll mit derselben Zeile. Das Blatt wendet sich zweimal (21.0 und 22.2) – auch die neuen Seiten sind voll. Anim ICH (3.3 s): „holds an open book and flips a page with one hand, then another page“ | viele kleine Zeilen „Ich darf nicht lügen.“ |
| 9 | 23.4–26.5 | S12 „Ich darf nicht lügen.“ + S13 „Ich darf nicht lügen.“ | WOHNUNG | K14, bei 24.9 Fahrt nach unten (Tween 0.5 s) zu K15 | Ganz nah: eine Zeile groß und lesbar. Bei 24.9 gleitet die Kamera zur nächsten Zeile: dieselben Worte, fester aufgedrückt, daneben der runde Tränenfleck. | „Ich darf nicht lügen.“ (2×) |
| 10 | 26.5–28.1 | S14 „Da habe ich verstanden.“ | WOHNUNG | K16, Schnitt | ICH senkt das Buch, die Augen weit, und hält sich die Hand vor den Mund. Anim ICH (1.6 s): „teen boy lowers a book slowly, eyes wide, covers his mouth with one hand in shock“ | – |
| 11 | 28.1–29.5 | S15 „Sie hat nie gelogen.“ | WOHNUNG | K17, Schnitt (tief am Tisch) | Derselbe Abend wie in Schuss 5, aber von unten: oben lächelt MUTTER und nickt, unter der Tischplatte krallt sich ihre Hand ums Tagebuch. Kein rotes Leuchten. Anim MUTTER (1.4 s): „woman sitting at a table smiles and nods while her left hand under the table grips a book tightly“ | „TAGEBUCH“ (Einband in ihrer Hand) |
| 12 | 29.5–32.7 | S16 „Sie hat einfach gelernt, selbst daran zu glauben.“ | WOHNUNG (Nacht, nur Tischlampe) | K18 → K19, Push-in | MUTTER allein am Tisch schreibt die Zeile wieder und wieder; sie hält inne, schaut auf, übt ein Lächeln und nickt sich zweimal selbst zu, bis es sitzt. Anim MUTTER (3.2 s): „woman sitting at a table writes in a notebook, stops, looks up, forces a smile and nods to herself twice“ | offenes Tagebuch (Zeilen) |
| 13 | 32.7–36.3 | S17 „An diesem Abend fragte ich sie nicht, ob alles okay ist.“ | WOHNUNG | K06 (wie Schuss 4) | Gleicher Türrahmen wie in Schuss 4, der Kalender zeigt „FREITAG“. ICH hebt die Hand zum Fragen, zögert, lässt sie sinken und atmet aus. Anim ICH (3.6 s): „teen boy in a doorway starts to raise his hand to ask something, hesitates, lowers the hand and exhales“ | Kalender „FREITAG“ |
| 14 | 36.3–38.2 | S18 „Ich habe sie einfach umarmt.“ | WOHNUNG | K20, Schnitt | MUTTER steht am Tisch, schon mit ihrem Lächeln. ICH kommt von rechts (Tween P_ICH_A → P_ICH_B, 36.3–36.8) und umarmt sie fest; MUTTER erstarrt kurz, dann legt sie die Arme um ihn. Anim ICH (1.9 s): „steps forward and hugs a standing person tightly around the shoulders“; MUTTER (1.9 s): „woman is surprised by a hug, freezes, then slowly wraps her arms around the other person“ | – |
| 15 | 38.2–41.0 | S19 „Und zum ersten Mal hat sie geweint.“ | WOHNUNG | K21 → K22, langsamer Push-in bis zum Ende | Über ICHs Schulter: MUTTERs Gesicht in der Umarmung. Sie schließt die Augen, legt den Kopf an seine Schulter, ihre Schultern beben, eine Hand krallt sich in seinen Hoodie. Ab 38.6 wird das Lampenlicht wärmer und heller, goldene Lichtpunkte steigen auf. Ruhiges Schlussbild bis zum Ende. Anim MUTTER (2.8 s): „woman in a hug rests her head on the other person's shoulder, closes her eyes, shoulders shake as she cries quietly, one hand clutching their back“; ICH (2.8 s): „holds the hug and gently pats the other person's back“ | – |

## Bau-Hinweise
1. Reihenfolge: Ordner `Workspace.Szenen.002` (Set, Figuren, Kameras, Punkte, Effekte) am Ursprung (2000, 0, 0) → STRASSE und WOHNUNG → Licht → 5 Figuren mit generate_avatar (JUNGE mit Model:ScaleTo(0.75), HumanoidRootPart verankern) → Kalender, Tagebuch, Fenster-Sprung, Banner → Punkte und Kameras (jede mit screen_capture prüfen) → Animationen mit generate_animation (Ziel-Rig = die jeweilige Figur) → Drehbuch `ReplicatedStorage.Drehbuecher.002` aus der Ablauf-Tabelle (Format: baukasten.md) → Testlauf mit Prüfliste → save_place.
2. Rot nur für die Lüge in Schuss 1: MUTTER bekommt in keinem Schuss ein Highlight. Mit screen_capture prüfen, dass das Rot rein rot ist und nicht ins Pink kippt.
3. Eine Figur = ein Modell: ICH und MUTTER werden beim Schnitt per PivotTo an den Punkt des nächsten Schusses gesetzt (sitzen, stehen, knien). Tagebuch je nach Schuss in der Schublade, in ICHs Händen, in MUTTERs Hand oder offen auf dem Tisch.
4. Tagebuch-Seiten: SurfaceGui mit PixelsPerStud ~150; die große Zeile (Schuss 9, zweizeilig) muss mindestens 6 % der Bildhöhe hoch sein, die kleinen Zeilen in Schuss 8 dürfen ein Muster bleiben.
5. Umarmung: beide Figuren 1.6 Studs voneinander, Gesichter zueinander. Durchdringen sich die Arme, K20 etwas seitlicher stellen; K21 (über die Schulter) verdeckt fast alles. Misslingt die Animation ganz → kurze Halte-Pose „arms around shoulders“ (1 s) und dann halten.
6. Kalender: drei bzw. vier Blätter als einzelne Parts übereinander; jedes Abreißen = Blatt kippt nach vorn und wird durchsichtig.
7. Schuss 12 (Nacht): nur die Tischlampe und etwas weniger Ambient – nie so dunkel, dass das Bild fast schwarz wirkt (die Qualitätskontrolle meldet schwarze Stellen). Ab Schuss 13 wieder das Abendlicht.
8. Creator-Store-Modelle: nur kostenlose; Scripts und Sounds darin löschen; keine Logos.
9. Generator scheitert: Avatar → kostenloser R15-NPC (search_asset) in ähnlichen Farben; Animation → kürzerer Prompt mit nur einer Bewegung; Möbel → einfache Parts.
10. Ende: letztes Ereignis bei ~40.0 (das Licht erreicht volle Wärme) → 1.0 s halten → Endklappe bei ca. 41.0 s. Das Schlussbild muss auch als Standbild wirken (fehlt Zeit, friert die Pipeline es ein).

## Prüfliste
- [ ] Startklappe: ganzes Bild magenta, ohne Text, mindestens 1.5 s; danach sofort Schuss 1
- [ ] Bei ~0.5 s leuchtet JUNGE klar rot; Gesicht unterhalb des Hook-Texts (tiefer als ~20 %); Ball und Fenster-Sprung erkennbar
- [ ] Banner „STADT / DER / WAHRHEIT“ ganz im Bild und lesbar
- [ ] Kalender: MONTAG → DIENSTAG → MITTWOCH in Schuss 4, FREITAG in Schuss 13 – lesbar, zwischen 20 % und 62 %
- [ ] MUTTER leuchtet in keinem Schuss rot
- [ ] „TAGEBUCH“ auf dem Einband lesbar; die große Zeile „Ich darf nicht lügen.“ ist auf Handygröße ohne Mühe lesbar
- [ ] Schuss 11: Gesicht oben und Hand mit Tagebuch unter dem Tisch beide im Bild (20–62 %)
- [ ] Umarmung ohne grobe Durchdringung; das letzte Bild zeigt MUTTERs Gesicht mit geschlossenen Augen im warmen Licht
- [ ] Kein Bild fast schwarz (auch Schuss 12); keine Figur kippt um
- [ ] Keine Spielerfigur, keine Roblox-Menüs, kein Magenta/Pink/Lila (Himmel, Rot-Ton); keine Geräusche, keine Untertitel, keine Logos; alle Texte deutsch
- [ ] Schnitte ±0.2 s an den Zeiten der Ablauf-Tabelle; Endklappe bei 41.0 ± 1 s, danach „FERTIG – Aufnahme stoppen“
