# Szene 001 – In dieser Stadt zeigt eine Zahl, wie viele dich mögen…
Geschichte studio/stories/001-zahl-ueber-dem-kopf.json · Länge ca. 43.7 s (nach der Klappe) · Schwierigkeit mittel · Reserviert für Studio: ja

## Look
- Stil: freundliche, bunte Roblox-Kleinstadt, aufgeräumt; filmisch durch Halbnah- und Nah-Einstellungen, langsame Push-ins und harte Schnitte auf Satzgrenzen.
- Licht (beim Szenenstart setzen): sonniger Nachmittag – Lighting.ClockTime 15.5, Brightness 2.5, Atmosphere Density 0.3 / Haze 1, ColorCorrection Saturation 0.15. Ab Schuss 12 (Montage „ein Monat“) langsam golden bis ClockTime 17.0. Der Himmel bleibt blau/orange – wirkt er rosa oder lila, früher stoppen.
- Farben: Pflaster warmgrau, Fassaden mint, sand, hellblau, senfgelb. ICH immer im senfgelben Hoodie, MAX in Petrol. Zahlen weiß mit schwarzem Rand; ICHs und MAX' „0“ kalt-weiß (225, 240, 255) mit bläulichem Schein; Gold (255, 200, 60) für OPA, MAX' 47 und ICHs 23; „+1“ grün (60, 220, 120).
- Stimmung: Anfang kühl und einsam (ICH oft allein, viel leerer Raum), Montage warm und lebendig, Schluss still (nur MAX, kein Trubel).
- Verboten: Magenta, Pink, Lila auf großen Flächen (Ballons gelb/petrol/orange, Zuckerguss weiß/blau, Konfetti ohne Rosa); keine Marken, Logos, echten Personen.
- Bildband (9:16): 0–3 s oberes Fünftel frei (Hook-Text, bis ~20 %); Untertitel liegen unten ab ~66 % → Gesichter, Zahlen, Handy, Automat zwischen 20 % und 62 % der Bildhöhe, mittig. Faustregel: Figur + Zahl braucht einen Ausschnitt von ca. 9–10 Studs Höhe (FOV 45 ≈ 11 Studs Abstand).

## Besetzung
| ID | Rolle | Aussehen (Prompt für generate_avatar) | Hinweise |
|---|---|---|---|
| ICH | Erzähler, wird 18 | "18-year-old young man, short messy brown hair, mustard yellow hoodie, dark blue jeans, white sneakers, friendly but shy face, stylized Roblox avatar" | Zahl 0 → 1 → 9 → 16 → 23; Partyhut und Torte nur in Schuss 1 und 3 |
| MAX | bester Freund | "18-year-old young man, curly black hair, teal bomber jacket over a grey t-shirt, black jeans, white sneakers, confident grin, stylized Roblox avatar" | Zahl 47 (gold) in Schuss 5; in Schuss 15 ohne Zahl, ab 42.1 „0“ |
| OPA | alter Mann im Park | "kind elderly man with a short white beard and round glasses, grey flat cap, brown knitted cardigan over a white shirt, beige trousers, brown shoes, gentle smile, stylized Roblox avatar" | Zahl 389 (gold) → 390; geht leicht gebeugt |
| OMA | Passantin, später bekommt sie Hilfe beim Tragen | "elderly woman with grey hair in a bun, green cardigan, long navy skirt, small round glasses, stylized Roblox avatar" | Zahl 56 |
| HERR | Passant, später der Fremde am Bus | "adult man with short dark hair, grey suit with a loosened blue tie, tired face, stylized Roblox avatar" | Zahl 12 |
| LIA | Passantin | "young woman with an auburn ponytail, orange rain jacket, black leggings, white sneakers, cheerful face, stylized Roblox avatar" | Zahl 31 |

## Orte (Sets)
| ID | Ort | Beschreibung & wichtige Objekte | Bau-Idee |
|---|---|---|---|
| PLATZ | Stadtplatz, Mitte M = (1000, 0, 0), ca. 70 × 70 Studs | Pflaster; runder Brunnen in der Mitte (Ø 8, Rand 1.5 hoch, Wasser = flache hellblaue Glasfläche); Fassaden (2–3 Stockwerke, Fenster) auf allen vier Seiten als Rückwand; 4 Laternen, Bäume in Kübeln, Bank am Westrand. Partyecke im Nordwesten (Tisch, Ballons, Banner), Bushaltestelle im Osten (Wartehäuschen, Schild „H“, Fahrkartenautomat). | Boden + Fassaden aus Parts; Brunnen, Laternen, Bank, Wartehäuschen mit generate_procedural_model; Bäume per search_asset („low poly tree“, kostenlos) |
| PARK | Park, Mitte M2 = M + (0, 0, 300), ca. 50 × 50 Studs | Wiese, Kiesweg, Parkbank (Blick nach Süden), großer Laubbaum mit tiefem waagerechtem Ast (Höhe 6.8, ragt seitlich über P_ICH_BAUM hinaus) für die Katze, Laterne, Hecken ringsum als Rückwand | Bank + Laterne generate_procedural_model; Baum search_asset oder generate_procedural_model; Hecken = Parts mit Material LeafyGrass |

## Requisiten & Effekte
- Texte allgemein: Schrift FredokaOne (oder BuilderSans ExtraBold), hell mit schwarzem UIStroke (Thickness 3), LightInfluence 0; Buchstaben mindestens 5 % der Bildhöhe; lange Wörter zweizeilig, damit sie in die schmale 9:16-Breite passen.
- Zahl-Schild (alle Figuren): BillboardGui „Zahl“ am Head, Size 3 × 1.6 Studs, StudsOffset (0, 1.9, 0), AlwaysOnTop, TextScaled. Zahlwechsel = neuer Text + Pop (UIScale 1.3 → 1 in 0.2 s), nie ein neues Schild.
- Flacker-Erscheinen: Schild 3× an/aus in 0.3 s, dann an + Pop (UIScale 1.4 → 1) + bläulicher Lichtblitz (PointLight am Kopf, 0.3 s) – Schuss 1 (ICH, ab 0.3) und Schuss 16 (MAX, ab 42.1), exakt gleich (Loop).
- „+1“-Pop: eigenes BillboardGui über der Zahl, „+1“ grün, steigt 1 Stud und verblasst in 0.8 s; gleichzeitig Zahlwechsel – Schuss 10, 12, 13, 14.
- Hochzählen 16 → 23: Text alle 0.18 s +1 (36.8–38.1), dann Farbe Gold + Sparkles (SparkleColor gold) – Schuss 15.
- Herz statt Zahl: ICHs „0“ wird kurz zu einem roten „♥“ (23.0), zwei schwarze Balken mit weißem Rand (Frames mit UIStroke, ±45° gedreht – rot auf dem roten Herz wäre unsichtbar) legen sich als X darüber (23.8), danach wieder „0“ (24.7) – Schuss 9.
- Torte: kleine Torte (Zylinder weiß/blau) mit Kerzen-Ziffern „1“ und „8“ (je 0.6 Studs, gelb, SurfaceGui), Flammen = kleine Neon-Kugeln + PointLight; per WeldConstraint an ICHs Händen – Schuss 1, 3. Bei 5.6 gehen die Flammen aus, grauer Rauch (ParticleEmitter, 0.6 s).
- Partyhut: Kegel petrol mit gelben Punkten auf ICHs Kopf – nur Schuss 1 und 3.
- Partyecke: Tisch, Ballons gelb/petrol/orange, Banner zweizeilig „ALLES GUTE“ / „ZUM 18.!“ (5 Studs breit) – Schuss 1, 3, 5.
- Konfetti: ParticleEmitter (gelb, petrol, orange, weiß) über MAX, 10.6–12.6 – Schuss 5.
- Handy: 0.9 × 1.8 Studs (etwas größer als echt, für die Lesbarkeit), eigene neutrale Chat-Optik per SurfaceGui (petrol/grau, kein App-Name, kein Logo; Blasen-Schrift groß, TextWrapped – lieber zweizeilig): Kopfzeile „Max“, rechts ICHs Blasen „Zocken heute?“, „Alles okay?“, „Max??“, darunter klein „Gelesen“; links die graue Tipp-Blase „…“ (an 16.3, aus 17.4) – Schuss 7.
- Katze: kleines orangefarbenes Kätzchen auf dem Ast (search_asset „cat“, kostenlos; sonst generate_procedural_model „small orange cartoon cat sitting“); Tween in ICHs Arme, dann Weld – Schuss 13.
- Einkaufstüten: zwei braune Papiertüten mit Gemüse (grüne/orange Kugeln) an ICHs Händen – Schuss 12.
- Fahrkartenautomat: graue Säule, Bildschirm 1.8 × 1.2 Studs (SurfaceGui): „FAHRKARTE“, nach dem Tippen grün „BEZAHLT“; Karte = kleiner Part in ICHs Hand, Fahrkarte = weißer Streifen – Schuss 14.

## Kameras & Punkte
| Marker | Ort | Position/Blick | Einstellung |
|---|---|---|---|
| K01 | PLATZ (Partyecke) | ca. 11 Studs vor ICH (P_ICH_FEIER), Höhe 4.8, Blick auf ICHs Kinn; „0“ bei ~25–40 %, Gesicht ~52 %, Torte ~58 % | Halbnah, FOV 45 |
| K02 | PLATZ (Partyecke) | wie K01, 2 Studs näher (Ende Push-in) | Halbnah, FOV 45 |
| K03 | PLATZ (Süden) | M + (0, 5.5, 34), Blick auf M + (0, 4, 10): Passanten-Wege in 12–26 Studs Abstand, Brunnen und Nordfassade dahinter; Zahlen ≥ 6 % Bildhöhe | Halbtotale, FOV 50 |
| K04 | PLATZ (Süden) | K03 + (3, 0, 0), gleicher Blickpunkt (seitliche Fahrt) | Halbtotale, FOV 50 |
| K05 | PLATZ (Partyecke) | ca. 9 Studs vor ICH, Höhe 4.0 (leichte Untersicht): „0“ bei 15–30 %, Gesicht ~55 % | Nah, FOV 40 |
| K06 | PLATZ (Nordost) | 16 Studs vor der Gruppe (P_GRUPPE), Höhe 5, Blick auf HERRs Brust; Zahlen ~21–29 % mit deutlichen Lücken dazwischen (nicht näher, sonst stoßen „31 12 56“ aneinander und an den Bildrand), Gesichter ~40 %, Herzen steigen bis ~8 % | Halbtotale, FOV 45 |
| K07 | PLATZ (Partyecke) | 11 Studs vor MAX (P_MAX_FEIER), Höhe 3.8 (leichte Untersicht), Blick auf sein Kinn; „47“ ~20 %, Gesicht ~45 %, Banner dahinter | Halbnah, FOV 45 |
| K08 | PLATZ (Mitte) | 12 Studs vor ICH (P_ICH_MITTE, Kamera im Süden), Höhe 4.8; Passanten kreuzen vor und hinter ihm | Halbnah, FOV 45 |
| K09 | PARK (Bank) | über ICHs rechter Schulter, ca. 5 Studs vom Handy, Blick schräg nach unten (Handy zur Kamera geneigt); Bildschirm füllt 20–62 %, Blasen-Text ≥ 4 % Bildhöhe | Detail, FOV 45 |
| K10 | PARK | M2 + (−1, 4.5, 15), Blick auf M2 + (−1, 3, 1): ICH sitzt rechts, OPA kommt von links ins Bild; „0“ ~35 %, „389“ beim Stehenbleiben ~20 % | Halbtotale, FOV 50 |
| K11 | PARK | 12.5 Studs frontal vor der Bankmitte, Höhe 3.4: beide sitzen nebeneinander, Zahlen ~24–35 % („389“ ganz im Bild, nicht am linken Rand angeschnitten), Gesichter ~47 % | Halbnah (Zweier), FOV 45 |
| K12 | PARK | schräg vorne links (45°), 9 Studs, Höhe 3.6, Blick auf OPAs Kopf; „389“ ~22 %, Hand auf ICHs Schulter sichtbar | Halbnah, FOV 45 |
| K13 | PARK | wie K12, 2 Studs näher (Ende Push-in) | Nah, FOV 45 |
| K14 | PARK | 8 Studs vor der Bank, Höhe 2.2, Blick schräg nach oben auf den stehenden ICH: „0“ ~20 %, Gesicht ~45 % | Halbnah Untersicht, FOV 50 |
| K15 | PLATZ (Ost) | M + (14, 4.5, 18), Blick fast waagerecht nach Norden auf ICHs Brust (M + (14, 3.5, 2), nicht auf den Bodenpunkt – sonst ist die Zahl oben abgeschnitten): Zahl ~21–33 %, Gesicht ~41 %, Tüten ~60 % | Halbnah, FOV 45 |
| K16 | PLATZ (Ost) | K15 + (0, 0, 4) – fährt rückwärts mit, Abstand bleibt gleich | Halbnah, FOV 45 |
| K17 | PARK (Baum) | M2 + (12, 2, 9), Blick nach oben auf M2 + (12.5, 5, 0): ICH, Ast und Katze; Zahl ~28–40 % (leicht links der Mitte), Katze rechts daneben ~23–32 % (nie hinter der Zahl) | Halbnah Untersicht, FOV 50 |
| K18 | PLATZ (Haltestelle) | 10 Studs westlich vor dem Automaten (Blick nach Osten), Höhe 4.5: Bildschirm ~45 %, ICHs Zahl ~20 %, HERR daneben | Halbnah, FOV 45 |
| K19 | PLATZ (Mitte) | 9 Studs vor ICH (P_ICH_MITTE), Höhe 3.4 (Untersicht), Blick auf seinen Kopf: Zahl ~20 %, Gesicht ~45 % | Halbnah, FOV 40 |
| K20 | PLATZ (Mitte) | Position wie K19, Blick auf MAX (P_MAX_BANK) – Schwenk ca. 65° nach links | Halbtotale, FOV 40 |
| K21 | PLATZ (Westrand) | 11 Studs vor MAX (P_MAX_BANK), Höhe 3.4, Blick auf sein Kinn: leerer Raum für die „0“ bei ~25–40 %, Gesicht ~52 % – gleicher Bildaufbau wie K01 | Halbnah, FOV 45 |
| K22 | PLATZ (Westrand) | wie K21, 2 Studs näher (Ende Push-in) | Halbnah, FOV 45 |
| P_ICH_FEIER | PLATZ | M + (−20, 0, −22), Blick nach Süden | – |
| P_MAX_FEIER | PLATZ | M + (−14, 0, −22), Blick nach Süden | – |
| P_LIA_A, P_LIA_B | PLATZ | M + (−6, 0, 16) → M + (4, 0, 16) | – |
| P_HERR_A, P_HERR_B | PLATZ | M + (6, 0, 10) → M + (−4, 0, 10) | – |
| P_OMA_A, P_OMA_B | PLATZ | M + (−3, 0, 22) → M + (2, 0, 22) (langsam, nur Schuss 2) | – |
| P_OMA_C, P_OMA_D | PLATZ | M + (4, 0, 7) → M + (−3, 0, 7): Schuss 6, hinter ICH zwischen ihm und dem Brunnen (LIA geht vorne auf P_LIA_A → P_LIA_B) | – |
| P_GRUPPE | PLATZ | M + (12, 0, −16): LIA links, HERR Mitte, OMA rechts, je 2.5 Studs Abstand, Blick nach Süden | – |
| P_ICH_MITTE | PLATZ | M + (0, 0, 12), Blick nach Süden | – |
| P_TUETEN_A, P_TUETEN_B | PLATZ | M + (14, 0, 2) → M + (14, 0, 6); OMA 1.5 Studs links neben ICH | – |
| P_AUTOMAT | PLATZ | M + (26, 0, 6), Bildschirm nach Westen; ICH links davor, HERR rechts | – |
| P_MAX_BANK | PLATZ | Bank am Westrand M + (−16, 0, 14), MAX sitzt, Blick nach Osten | – |
| P_ICH_BANK, P_OPA_BANK | PARK | ICH sitzt rechts (M2 + (1.2, 0, 0)), OPA ab Schuss 9 links (M2 + (−1.2, 0, 0)), Blick nach Süden | – |
| P_OPA_START, P_OPA_STOP | PARK | M2 + (−14, 0, 4) → M2 + (−2.5, 0, 2) (Weg in Schuss 8) | – |
| P_ICH_BAUM | PARK | M2 + (12, 0, 0), Blick nach Süden; Katze auf dem Ast schräg über ihm bei M2 + (13.6, 6.9, 0) – seitlich neben seiner Zahl, nicht direkt darüber (das Zahl-Schild liegt immer obenauf und würde die Katze verdecken) | – |

## Ablauf
| # | Zeit (s) | Satz | Ort | Kamera | Was passiert | Text im Bild |
|---|---|---|---|---|---|---|
| 1 | 0.0–3.0 | S01 „In dieser Stadt bekommt jeder an seinem achtzehnten Geburtstag eine Zahl über dem Kopf.“ (Anfang) | PLATZ (Partyecke) | K01 → K02, langsamer Push-in | **HOOK-BILD:** ICH steht mit Partyhut in der Partyecke und hält die Torte mit den Kerzen „18“ auf Kinnhöhe. Ab 0.3 flackert über seinem Kopf die kalte „0“ auf (Flacker-Erscheinen). ICH schaut erschrocken nach oben. Anim ICH (3.0 s): „holds a small cake at chin height with both hands, then slowly looks up above his own head, freezes, shoulders rise in shock“ | „0“ über ICH; „18“ auf den Kerzen |
| 2 | 3.0–5.4 | S01 (Fortsetzung: „… eine Zahl über dem Kopf.“) | PLATZ (Süden) | K03 → K04, seitliche Fahrt | LIA, HERR und OMA schlendern in drei Tiefen über den Platz (Tween P_…_A → P_…_B über 2.4 s), jede Person mit Zahl über dem Kopf. Anim alle (1.2 s, Schleife): „casual relaxed walking cycle“ | „31“ (LIA), „12“ (HERR), „56“ (OMA) |
| 3 | 5.4–6.8 | S02 „Und meine war null.“ | PLATZ (Partyecke) | K05, Schnitt (näher) | Kalter blauer Schein der „0“ auf ICHs Gesicht. Bei 5.6 gehen die Kerzen aus, grauer Rauch zieht durchs Bild. Anim ICH (1.4 s): „looks up at something above his head, then his shoulders slowly drop and his head lowers in disappointment“ | „0“ |
| 4 | 6.8–10.4 | S03 „Die Zahl zeigt, wie viele Menschen dich wirklich mögen.“ | PLATZ (Nordost) | K06, Schnitt | LIA, HERR und OMA stehen als Gruppe, lachen und klopfen sich auf die Schultern; über ihnen steigen nacheinander rote Herzen auf (7.4 / 8.2 / 9.0, je 1 Stud hoch, dann verblassen). Anim LIA: „laughs and claps her hands once“; HERR: „laughs and pats the shoulder of the person next to him“; OMA: „chuckles and waves a hand“ (je 3.6 s) | „31“, „12“, „56“; ♥ |
| 5 | 10.4–12.6 | S04 „Mein bester Freund Max hatte 47.“ | PLATZ (Partyecke) | K07, Schnitt | MAX in der Partyecke, Konfetti regnet (10.6–12.6). Anim MAX (2.2 s): „confident young man spreads his arms wide, then points both thumbs at himself proudly, big grin“ | „47“ (gold); Banner „ALLES GUTE“ / „ZUM 18.!“ dahinter |
| 6 | 12.6–15.7 | S05 „Seit diesem Tag hat niemand mehr mit mir geredet.“ | PLATZ (Mitte) | K08, Schnitt | ICH (ohne Hut und Torte) allein vor dem Brunnen, hebt zögerlich die Hand. LIA geht vorne vorbei (12.9–14.6, P_LIA_A → P_LIA_B), OMA hinten (13.2–15.4, P_OMA_C → P_OMA_D); beide schauen kurz auf seine „0“ und drehen den Kopf weg. Anim ICH (3.1 s): „raises his right hand to wave hesitantly, the hand freezes mid-air, then slowly lowers, head drops“; LIA/OMA (2 s): „walking person glances to the side, then quickly turns the head away and walks faster“ | „0“, „31“, „56“ |
| 7 | 15.7–18.5 | S06 „Sogar Max hat aufgehört, mir zu schreiben.“ | PARK (Bank) | K09, Schnitt | ICH sitzt allein auf der Bank, Handy in beiden Händen. Chat „Max“: ICHs drei Nachrichten stehen da; bei 16.3 erscheint links die Tipp-Blase „…“, bei 17.4 verschwindet sie – keine Antwort. Anim ICH (2.8 s): „sitting hunched forward on a bench, holding a phone in both hands, thumb taps, then the hands sink slowly“ | Handy: „Max“, „Zocken heute?“, „Alles okay?“, „Max??“, „Gelesen“, „…“ |
| 8 | 18.5–22.6 | S07 „Dann hat mich ein alter Mann im Park angesprochen.“ + S08 „Er sagte:“ | PARK | K10, Schnitt | ICH sitzt mit gesenktem Kopf auf der Bank. OPA kommt langsam von links (Tween P_OPA_START → P_OPA_STOP, 18.5–21.2), bleibt stehen und hebt bei 21.6 freundlich die Hand; ICH schaut auf (ab 21.8). Anim OPA: „slow walk of an elderly man, slightly bent forward“ (1.4 s, Schleife), dann „elderly man stops, raises one hand in a friendly greeting and leans forward to talk“ (1.4 s); ICH (1 s): „sitting person slowly lifts the head and looks up“ | „0“, „389“ (gold) |
| 9 | 22.6–25.0 | S09 „Die Zahl zeigt nicht, wer dich mag.“ | PARK | K11, Schnitt | Beide sitzen jetzt nebeneinander (OPA links). OPA zeigt sanft auf ICHs „0“ und schüttelt langsam den Kopf. Bei 23.0 wird die „0“ zum roten Herz, bei 23.8 streicht ein rotes X es durch, bei 24.7 steht wieder die „0“ da. Anim OPA (2.4 s): „seated elderly man points gently at something above the head of the person beside him, then shakes his head slowly, calm smile“; ICH (2.4 s): „seated, looks up and to the side, confused, tilts his head“ | „0“ → „♥“ + rotes X → „0“; „389“ |
| 10 | 25.0–29.9 | S10 „Sie zeigt, wie vielen Menschen du geholfen hast, ohne etwas dafür zu wollen.“ | PARK | K12 → K13, langsamer Push-in | OPA legt ICH die Hand auf die Schulter und nickt (25.3). Bei 27.0 steigt „+1“ über OPA auf: 389 → 390, Gold blitzt. OPA lächelt, steht bei 28.3 auf und geht nach links aus dem Bild (Tween 4 Studs) – er will nichts dafür; ICH schaut ihm nach. Anim OPA (4.9 s): „seated elderly man places his right hand on the shoulder of the person beside him, nods warmly, then gets up slowly and walks away to the left“ | „389“ → „+1“ → „390“; „0“ |
| 11 | 29.9–31.6 | S11 „Also habe ich angefangen.“ | PARK | K14, Schnitt | ICH steht vor der Bank auf, ballt die Fäuste und nickt einmal entschlossen. Anim ICH (1.7 s): „stands up from a bench with determination, clenches both fists, nods once firmly“ | „0“ |
| 12 | 31.6–32.9 | S12 „Einkäufe tragen.“ | PLATZ (Ost) | K15 → K16, fährt rückwärts mit | ICH trägt zwei volle Tüten neben OMA her (Tween P_TUETEN_A → P_TUETEN_B). Bei 32.3 „+1“: 0 → 1. Anim ICH (1.3 s): „walks carrying a heavy shopping bag in each hand, smiling“; OMA (1.3 s): „elderly woman walks slowly and clasps her hands together gratefully“ | „0“ → „+1“ → „1“; „56“ (darf angeschnitten sein) |
| 13 | 32.9–34.5 | S13 „Katzen vom Baum holen.“ | PARK (Baum) | K17, Schnitt | ICH streckt sich schräg nach oben zum Ast; die Katze gleitet per Tween in seine Arme (33.1–33.6). Bei 33.8 „+1“: 8 → 9. Anim ICH (1.6 s): „reaches up high with both arms, then brings his hands down to his chest carefully as if holding a small animal, smiles“ | „8“ → „+1“ → „9“ |
| 14 | 34.5–36.6 | S14 „Einem Fremden den Bus bezahlen.“ | PLATZ (Haltestelle) | K18, Schnitt | HERR klopft vergeblich seine Taschen ab. ICH hält seine Karte an den Automaten (34.9), der Bildschirm springt auf grün „BEZAHLT“, ICH reicht HERR die Fahrkarte; HERR legt die Hand aufs Herz. Bei 35.8 „+1“: 15 → 16. Anim ICH (2.1 s): „taps a card on a machine at chest height, then turns and hands a small ticket to the person beside him“; HERR (2.1 s): „pats his pockets searching, then looks surprised and puts a hand on his heart thankfully“ | Automat „FAHRKARTE“ → „BEZAHLT“; „15“ → „+1“ → „16“; „12“ |
| 15 | 36.6–41.0 | S15 „Nach einem Monat stand da 23.“ + S16 „Und dann habe ich Max wiedergesehen.“ | PLATZ (Mitte) | K19, bei 38.6 schneller Schwenk (Tween 0.7 s) zu K20 | Goldenes Licht. ICHs Zahl zählt 16 → 23 hoch (36.8–38.1), wird gold, Sparkles. ICH steht stolz, kleine Siegerfaust. Bei 38.6 dreht ICH den Kopf zur Seite – die Kamera schwenkt mit: am Platzrand sitzt MAX allein und zusammengesunken auf der Bank, keine Zahl sichtbar. Anim ICH (4.4 s): „stands tall and proud, looks up above his head, smiles, small fist pump, then turns his head sharply to the side and freezes“; MAX (Schleife): „sits hunched forward on a bench, elbows on knees, head hanging“ | „16“ … „23“ (gold); über MAX nichts |
| 16 | 41.0–43.7 | S17 „Über seinem Kopf stand:“ + S18 „null.“ | PLATZ (Westrand) | K21 → K22, langsamer Push-in bis zum Ende | MAX nah, Kopf gesenkt, über ihm leerer Raum. Bei 42.1 flackert die „0“ auf – genau wie bei ICH in Schuss 1 (gleiche Größe, gleicher kalter Schein); ab 42.4 steht sie, kurz bevor „null.“ fällt (Blitz aus bei 42.7). Bei 42.7 hebt MAX langsam den Kopf und schaut traurig in die Kamera. Halten bis zum Ende; das letzte Bild spiegelt Schuss 1 (Loop). Anim MAX (1.0 s): „seated young man slowly lifts his head and looks up sadly at someone in front of him“ | „0“ über MAX |

## Bau-Hinweise
1. Reihenfolge: Ordner `Workspace.Szenen.001` (Set, Figuren, Kameras, Punkte, Effekte) am Ursprung (1000, 0, 0) → Sets PLATZ und PARK → Licht → 6 Figuren mit generate_avatar (sofort richtig benennen, HumanoidRootPart verankern) → Zahl-Schild-Vorlage bauen, auf alle kopieren → Requisiten → Punkte und Kameras (jede Kamera einzeln mit screen_capture prüfen) → Animationen mit generate_animation (Ziel-Rig = die jeweilige Figur) → Drehbuch `ReplicatedStorage.Drehbuecher.001` aus der Ablauf-Tabelle (Format: baukasten.md) → Testlauf mit Prüfliste → save_place.
2. Eine Figur = ein Modell: beim Schnitt wird sie per PivotTo an den Punkt des nächsten Schusses gesetzt (ICH wechselt oft zwischen PLATZ und PARK; MAX von P_MAX_FEIER nach P_MAX_BANK). Torte und Partyhut ab Schuss 4 ausblenden.
3. Gehen: Figuren bleiben verankert; die Position läuft per Tween zwischen zwei P_-Punkten, dazu die Geh-Animation in Schleife. Sitzen: Sitz-Animation abspielen und die Figur absenken, bis das Becken auf der Bank liegt.
4. ICHs „0“ (Schuss 1) und MAX' „0“ (Schuss 16) müssen identisch aussehen und gleich im Bild stehen (K01 ↔ K21) – das macht den Loop.
5. MAX' Schild ist in Schuss 15 aus (Enabled = false) und erscheint erst bei 42.1 mit dem Flacker-Erscheinen.
6. Hand auf der Schulter (Schuss 10): Figuren so rücken, dass OPAs Hand ungefähr auf ICHs Schulter liegt; K12 schräg von vorne verzeiht kleine Abstände.
7. Aufstehen sieht schief aus → Ersatz: OPA bleibt sitzen und tippt lächelnd an seine Mütze; ICH steht beim Schnitt auf 29.9 schon und macht nur „clenches both fists, nods once firmly“.
8. Goldene Stunde: ab 31.6 Lighting.ClockTime 15.5 → 17.0 über 9 s tweenen; beim nächsten Start wieder 15.5.
9. Creator-Store-Modelle: nur kostenlose; Scripts und Sounds darin löschen; keine Logos oder Schriftzüge von Marken.
10. Generator scheitert: Avatar → kostenloser R15-NPC (search_asset) in ähnlichen Farben; Animation → kürzerer Prompt mit nur einer Bewegung; Torte, Handy, Automat, Katze → einfache Parts.
11. Keine Schwarzblenden (die Qualitätskontrolle meldet schwarze Stellen), nur harte Schnitte und Kamerafahrten.
12. Ende: letztes Ereignis bei 42.7 (Lichtblitz aus, MAX hebt den Kopf) → 1.0 s halten → Endklappe bei ca. 43.7 s. Das Schlussbild muss auch als Standbild wirken (fehlt Zeit, friert die Pipeline es ein).

## Prüfliste
- [ ] Startklappe: ganzes Bild magenta, ohne Text, mindestens 1.5 s; danach sofort Schuss 1
- [ ] Bei ~0.5 s: „0“ über ICH sichtbar, mittig, unterhalb des Hook-Texts (tiefer als ~20 %); Torte mit „18“ erkennbar
- [ ] In jedem Schuss liegen Gesichter, Zahlen, Handy und Automat zwischen 20 % und 62 % der Bildhöhe (screen_capture je Schuss)
- [ ] Zahlen und Handy-Texte sind auf einem auf Handygröße verkleinerten Bild klar lesbar
- [ ] ICHs Zahl: 0 → 1 → 9 → 16 → 23 (gold); OPA 389 → 390; MAX 47 in Schuss 5
- [ ] MAX hat in Schuss 15 keine sichtbare Zahl; seine „0“ erscheint erst bei ~42.1
- [ ] Letztes Bild (MAX + „0“) hat denselben Aufbau wie Schuss 1
- [ ] Keine Spielerfigur, keine Roblox-Menüs, kein Magenta/Pink/Lila im Bild (Ballons, Konfetti, Himmel)
- [ ] Keine Geräusche, keine Untertitel, keine Logos oder fremden Namen; alle Texte deutsch
- [ ] Kein Bild länger als 0.3 s schwarz; keine Figur kippt um oder rutscht weg
- [ ] Schnitte ±0.2 s an den Zeiten der Ablauf-Tabelle; Endklappe bei 43.7 ± 1 s, danach „FERTIG – Aufnahme stoppen“
