# Szene 004 – Dieser Psycho-Trick macht dich sofort sympathischer
Geschichte studio/stories/004-psychologie-erster-eindruck.json · Länge ca. 35.2 s (nach der Klappe) · Schwierigkeit leicht · Reserviert für Studio: nein

## Look
- Stil: gemütliches, helles Café; klar wie ein Erklärvideo – jede Aussage bekommt ein großes Zeichen in der Welt (Sanduhr, Schloss, Neon-Schild, Abzeichen, Balken), die Figuren spielen die Situation vor.
- Licht (beim Szenenstart setzen): Vormittag – Lighting.ClockTime 10.5, Brightness 2.5, Tageslicht durch die Fensterfront, warme Hängelampen (PointLights 255, 210, 160); Bloom (Intensity 0.8, Threshold 1.2) für die Neon-Schilder.
- Farben: Holz, Creme, Salbeigrün; ICH im orangefarbenen Hoodie, LENA in Jeansjacke; Neon „TRICK 1“ cyan, „TRICK 2“ gelb; Abzeichen grün; Gold für Namen, Sanduhr-Rahmen und Schloss.
- Stimmung: leicht, positiv, ein bisschen witzig (Blick in die Kamera, Fragezeichen). Keine Flirt-Zeichen (keine Herzen, kein Erröten) – es geht um einen ersten Eindruck, nicht um ein Date.
- Verboten: Magenta, Pink, Lila (auch kein pinkes Neon); keine Marken (Kaffeemaschine ohne Logo), keine echten Personen.
- Bildband (9:16): 0–3 s oberes Fünftel frei (Hook-Text, bis ~20 %); Untertitel unten ab ~66 % → Gesichter, Schilder, Abzeichen, Handy-Text zwischen 20 % und 62 %, mittig.

## Besetzung
| ID | Rolle | Aussehen (Prompt für generate_avatar) | Hinweise |
|---|---|---|---|
| ICH | Erzähler, zeigt die Tricks | "young man around 20, short brown undercut hair, orange hoodie, light grey jeans, white sneakers, open friendly face, stylized Roblox avatar" | schaut in Schuss 5, 11 und 12 direkt in die Kamera |
| LENA | trifft ICH zum ersten Mal | "young woman around 20, wavy auburn shoulder-length hair, bright green eyes, denim jacket over a white t-shirt, black jeans, friendly expression, stylized Roblox avatar" | grüne Augen wichtig (Schuss 4); ihr Name steht in Schuss 9 |
| BARISTA | Hintergrund, optional | "barista with short curly hair, dark green apron over a cream shirt, stylized Roblox avatar" | nur hinter der Theke, nie im Vordergrund |

## Orte (Sets)
| ID | Ort | Beschreibung & wichtige Objekte | Bau-Idee |
|---|---|---|---|
| CAFE | Café, Mitte M = (4000, 0, 0), ca. 32 × 28 Studs (Wände bei X = ±16 und Z = ±14), mit Decke | Glastür in der Ostwand (X = +16) bei Z = +8; Fensterfront mit Tageslicht (Z = +14); Theke mit Kaffeemaschine (ohne Logo) an der Westwand zwischen Z = +2 und +12; runder Haupttisch (Ø 2.6) in der Mitte mit zwei Stühlen, zwei weitere Tische bei M + (9, 0, −6) und M + (−9, 0, −8); Rückwand (Z = −14) aus Backstein mit zwei Neon-Schildern nebeneinander; großer Abreißkalender an der Westwand bei Z = −5.6; Pflanzen, Hängelampen | Wände und Boden aus Parts (Rückwand Material Brick); Möbel, Theke, Maschine mit generate_procedural_model; Pflanzen per search_asset (kostenlos) |

## Requisiten & Effekte
- Texte allgemein: FredokaOne (oder BuilderSans ExtraBold), LightInfluence 0, guter Kontrast; Buchstaben mindestens 4 % der Bildhöhe; lange Texte zweizeilig, damit sie in die schmale 9:16-Breite passen.
- Sanduhr (zeigt nur „wenige Sekunden“, nie eine Zahl): BillboardGui „Sanduhr“ über ICHs Kopf (1.4 × 1.4 Studs, Mitte 1.6 Studs über der Kopfmitte, LightInfluence 0): dunkle runde Plakette (30, 34, 44; UICorner, goldener UIStroke), darin eine Sanduhr aus Frames – goldene Leiste oben und unten, zwei helle Glaskolben (weiß, 50 % durchsichtig, UICorner), schmaler Hals mit dünnem Sandstrahl; der Sand (sonnengelb 255, 200, 60) sind eigene Frames mit AnchorPoint (0.5, 1) am unteren Rand jedes Kolbens. Ab 0.0 rinnt er gleichmäßig: oben wird er weniger, unten mehr – bei 3.7 ist die Hälfte durch, bei 7.5 alles (Bau-Hinweis 12). Beim Schnitt auf Schuss 2 (3.7) verschwindet sie – Schuss 1.
- Gedankenblase: weiße Wolke über LENA (3.2 × 1.6 Studs, Frame + UICorner + zwei kleine Kreise als Schwanz): oben „ERSTER EINDRUCK“ (dunkelgrau, blendet 3.9–4.6 ein), darunter dieselbe Sanduhr in klein (0.8 × 0.8 Studs), im Gleichtakt mit ICHs Sanduhr: beim Auftauchen schon halb leer, bei 7.5 ist der letzte Sand durch. Genau dann ersetzt ein goldenes Vorhängeschloss die Sanduhr (Pop 1.5 → 1, kurzes Wackeln) – Schuss 2.
- Vorhängeschloss: aus Frames gebaut (goldener Körper, Bügel = Ring aus UIStroke + UICorner, dunkles Schlüsselloch) oder ein kostenloses Bild (search_asset „padlock icon“).
- Neon-Schilder: dunkle Platten (je 3.2 × 1.2 Studs) an der Rückwand in 7.5 Studs Höhe, „TRICK 1“ bei X = −4, „TRICK 2“ bei X = +0.5; SurfaceGui-Text cyan (0, 230, 255) bzw. gelb (255, 220, 60) + PointLight in derselben Farbe; aus = Text 85 % durchsichtig; an = zweimal kurz flackern, dann voll – Schuss 3 (8.9) und 8 (23.7).
- Augenfarben-Chip: kleines BillboardGui über LENAs Augen (Stirnhöhe, 1.2 × 0.5 Studs), Zeile 1 „AUGENFARBE:“ (Pop bei 13.2), Zeile 2 „GRÜN“ mit grünem Punkt (Pop bei 13.9) – Schuss 4.
- Fragezeichen: gelbes „?“ (0.8 × 0.8 Studs) oben rechts neben ICHs Kopf, Pop bei 15.0 – Schuss 5.
- Blickkontakt: dünner warm-gelber Beam zwischen Attachments vorn an beiden Köpfen (Augenhöhe, LightEmission 1) + BillboardGui-Balken über dem Tisch (3 × 0.8 Studs): Titel „BLICKKONTAKT“, grauer Balken mit grüner Zone „GENAU RICHTIG“ am rechten Ende; die Füllung wächst 16.6 → 19.2 bis in die grüne Zone, dann kurzer grüner Blitz. Keine Sekundenzahl (keine erfundene Zahl) – Schuss 6.
- Abzeichen: drei grüne, abgerundete Schilder (je 3.6 × 0.55 Studs, weiße Schrift) „FREUNDLICH“ (21.3), „EHRLICH“ (22.0), „SELBSTBEWUSST“ (22.7), untereinander über ICHs Kopf, jedes mit Pop – Schuss 7.
- Sprechblase: weiße Blase über ICH (3.6 × 1.4 Studs), zweizeilig „Das klingt“ / „spannend, Lena!“ (RichText: „Lena“ fett in Gold), Pop bei 25.3; an ihrer oberen rechten Ecke ein rundes goldenes Abzeichen „1×“, Pop bei 26.0 – Schuss 9.
- Sympathie-Balken über LENA (2.4 × 0.6 Studs): „SYMPATHIE“, Füllung springt bei 28.6 von halb auf voll (grün), goldene Sparkles um LENA – Schuss 10.
- Abreißkalender: großes Blatt (2.6 × 2.6 Studs) „HEUTE“ kippt bei 31.2 nach vorne ab und wird durchsichtig, darunter steht „MORGEN“ – Schuss 11.
- Handy: 0.6 × 1.2 Studs, per Weld in ICHs rechter Hand, Bildschirm zur Kamera; neutrale Kommentar-Ansicht per SurfaceGui (kein App-Name, kein Logo), von oben nach unten: Kopfzeile „Kommentare“ (18–26 % der Bildschirmhöhe), weißes Textfeld (28–50 %), in dem sich „Hat funktioniert!“ zweizeilig und groß eintippt (MaxVisibleGraphemes 0 → 17, 33.3–34.0), Knopf „SENDEN“ (52–60 %, grau; bei 34.2 grün mit „GESENDET“), darunter eine schlichte Tastatur aus grauen Tasten ohne Buchstaben – Schuss 12.

## Kameras & Punkte
| Marker | Ort | Position/Blick | Einstellung |
|---|---|---|---|
| K01 | CAFE | M + (4.5, 4.8, 8): 10 Studs vor ICH an der Tür, Blick nach Osten, seine Kopfmitte auf ~53 % (`bildhoehe` 0.53; nicht aufs Kinn zielen, sonst rutscht die Sanduhr in den Hook-Text): Sanduhr ~25–42 %, Gesicht ~53 % | Halbnah, FOV 45 |
| K02 | CAFE | wie K01, 1.5 Studs näher (Ende Push-in; Sanduhr ~21–41 %) | Halbnah, FOV 45 |
| K03 | CAFE | ca. 1.5 Studs hinter ICH (P_ICH_STOP), etwas seitlich über seiner Schulter (Hinterkopf und Schulter unten am Rand angeschnitten), ca. 10 Studs bis LENA: Gedankenblase ~20–39 %, Gesicht ~50 % | Halbnah, FOV 45 |
| K04 | CAFE | wie K03, 1.5 Studs näher (Ende Push-in) | Halbnah, FOV 45 |
| K05 | CAFE | M + (−4, 4.6, −2): 9 Studs vor ICH (P_ICH_WAND), Blick zur Rückwand: Neon „TRICK 1“ über seinem Kopf ~22 %, Gesicht ~48 %; „TRICK 2“ bleibt knapp außerhalb des Bildes | Halbnah, FOV 45 |
| K06 | CAFE | M + (−0.5, 4.5, −9): Profil von der Rückwand-Seite, 11 Studs bis zum Händedruck, Blick zur Fensterfront: ICH links, LENA rechts | Halbnah (Zweier), FOV 45 |
| K07 | CAFE | M + (2.5, 4.6, −0.9): 5 Studs vor LENAs Gesicht, ca. 35° neben ICHs Blickachse (sein Kopf bleibt außerhalb des Bildes), Augenhöhe: Augen ~45 %, Chip ~25 % | Nah, FOV 30 |
| K08 | CAFE | M + (0.6, 4.6, −5): 7 Studs vor ICH (P_ICH_GRUSS, zur Kamera gedreht), Blick zur Fensterfront; LENA höchstens am rechten Rand angeschnitten: Gesicht ~45 %, „?“ ~30 % | Nah, FOV 40 |
| K09 | CAFE | M + (0, 3.6, −12.5): Profil auf den Haupttisch (beide sitzen), Blick zur Fensterfront: Balken ~25 %, Gesichter ~45 %, Lichtstrahl dazwischen | Halbnah (Zweier), FOV 45 |
| K10 | CAFE | M + (0, 3.6, −11): Ende Push-in | Halbnah (Zweier), FOV 45 |
| K11 | CAFE | M + (−5.3, 3.4, 5.8): 9 Studs vor ICH (sitzt), ca. 40° neben der Tischachse, LENA höchstens am Rand angeschnitten: Abzeichen-Stapel ~20–45 %, Gesicht ~53 % | Halbnah, FOV 45 |
| K12 | CAFE | M + (0.5, 7.5, −4.9): 9 Studs frontal vor dem Schild „TRICK 2“ (füllt ~85 % der Bildbreite) | Detail, FOV 40 |
| K13 | CAFE | M + (−6.6, 3.8, −5.7): 10 Studs vor ICH (sitzt), ca. 35° neben der Tischachse, LENAs Hinterkopf am Bildrand angeschnitten: Sprechblase ~20–37 %, Gesicht ~48 % | Halbnah, FOV 45 |
| K14 | CAFE | M + (4.1, 3.6, 4.0): 7 Studs vor LENA (sitzt), ca. 35° neben der Tischachse, ICH bleibt außerhalb: Sympathie-Balken ~22–34 %, Gesicht ~50 % | Nah, FOV 40 |
| K15 | CAFE | M + (−4, 4.6, −4): 10 Studs vor ICH (P_ICH_KALENDER), Blick zur Westwand: Kalender ~22–53 % neben seinem Kopf (im Bild rechts), Gesicht ~45 %; beide zusammen mittig | Halbnah, FOV 45 |
| K16 | CAFE | M + (−3.6, 3.9, 3): 6 Studs vor ICH (sitzt), ca. 30° neben der Tischachse, LENAs leerer Stuhl bleibt außerhalb; Blick auf Gesicht und Handy: Gesicht ~27 %, Handy ~40–65 % | Nah, FOV 45 |
| K17 | CAFE | 1.4 Studs senkrecht vor dem Handy-Bildschirm (Ende der Fahrt): der Bildschirm füllt ~92 % der Bildbreite, Textfeld ~27–50 %, Knopf ~52–60 % | Detail, FOV 45 |
| P_TUER | CAFE | M + (14.5, 0, 8): ICH steht innen an der Glastür, Blick nach Westen in den Raum | – |
| P_ICH_STOP | CAFE | M + (6, 0, 5): ein paar Schritte im Raum, Blick zu LENA | – |
| P_LENA_TISCH | CAFE | M + (−1.6, 0, 2): LENA steht neben ihrem Stuhl, Blick nach Osten (zur Tür) | – |
| P_ICH_GRUSS | CAFE | M + (0.6, 0, 2): ICH beim Händedruck, 2.2 Studs vor LENA, Blick nach Westen | – |
| P_ICH_SITZ, P_LENA_SITZ | CAFE | Stühle am Haupttisch, gegenüber: ICH M + (1.6, 0, 0), LENA M + (−1.6, 0, 0) | – |
| P_ICH_WAND | CAFE | M + (−4, 0, −11): vor „TRICK 1“, Blick in den Raum | – |
| P_ICH_KALENDER | CAFE | M + (−14, 0, −4): vor der Westwand, Kalender an der Wand links neben ihm, Blick nach Osten | – |

## Ablauf
| # | Zeit (s) | Satz | Ort | Kamera | Was passiert | Text im Bild |
|---|---|---|---|---|---|---|
| 1 | 0.0–3.7 | S01 „Menschen entscheiden in wenigen Sekunden, ob sie dich mögen.“ | CAFE | K01 → K02, langsamer Push-in | **HOOK-BILD:** ICH steht in der Café-Tür, über seinem Kopf die große Sanduhr; ihr Sand rinnt sofort los (bis 3.7 ist die Hälfte durch) – keine Zahl, nur: die Zeit läuft. Er zupft nervös an seinem Hoodie und schaut nach vorn (zu LENA). Anim ICH (3.7 s): "young man steps through a door, stops, nervously adjusts his hoodie and looks ahead with a hopeful smile" | – (Sanduhr ohne Zahl) |
| 2 | 3.7–8.6 | S02 „Psychologen nennen das den ersten Eindruck, und er ist erstaunlich schwer zu ändern.“ | CAFE | K03 → K04, langsamer Push-in | ICH ist ein paar Schritte hereingekommen (P_ICH_STOP), seine Sanduhr ist aus. Über seine Schulter: LENA steht am Tisch und mustert ihn aufmerksam, den Kopf leicht schief. Über ihr erscheint die Gedankenblase „ERSTER EINDRUCK“ mit der kleinen Sanduhr – schon halb leer, der Sand rinnt weiter. Bei 7.5 ist er durch, und an ihrer Stelle schnappt das goldene Vorhängeschloss zu – der Eindruck sitzt fest. ICH kratzt sich verlegen am Hinterkopf (7.8). Anim LENA (4.9 s): "young woman looks at someone attentively from head to toe, tilts her head, then gives a small polite nod"; ICH (0.8 s, ab 7.8): "scratches the back of his head awkwardly" | Blase „ERSTER EINDRUCK“ mit Sanduhr, dann Schloss |
| 3 | 8.6–10.7 | S03 „Aber es gibt einen einfachen Trick.“ | CAFE | K05, Schnitt | ICH steht vor der Backsteinwand, hebt den Zeigefinger und grinst; hinter ihm flackert das Neon-Schild „TRICK 1“ an (8.9). Anim ICH (2.1 s): "raises his index finger as if he has an idea, then grins confidently" | Neon „TRICK 1“ |
| 4 | 10.7–14.7 | S04 „Wenn du jemanden zum ersten Mal triffst, merk dir seine Augenfarbe.“ | CAFE | K06, bei 12.4 Fahrt (Tween 0.6 s) zu K07 | ICH und LENA geben sich die Hand (10.8–12.3). Dann nah auf LENAs Gesicht und ihre grünen Augen; darüber springt „AUGENFARBE:“ auf (13.2), dann „GRÜN“ (13.9). Anim ICH und LENA (1.6 s): "friendly handshake with the person in front, small nod, smile"; LENA (2.3 s): "looks straight ahead, blinks once, warm smile" | „AUGENFARBE:“ / „GRÜN“ |
| 5 | 14.7–16.2 | S05 „Klingt komisch, oder?“ | CAFE | K08, Schnitt | ICH dreht sich zur Kamera, schaut direkt in die Linse, zuckt mit den Schultern und hebt eine Augenbraue; neben seinem Kopf springt ein gelbes „?“ auf (15.0). Anim ICH (1.5 s): "looks straight into the camera, shrugs with both palms up, playful expression" | „?“ |
| 6 | 16.2–20.0 | S06 „Aber dadurch schaust du ganz automatisch lange genug in die Augen.“ | CAFE | K09 → K10, langsamer Push-in | Beide sitzen sich am Tisch gegenüber und reden. Ab 16.6 verbindet ein dünner warmer Lichtstrahl ihre Augen; darüber füllt sich der Balken „BLICKKONTAKT“ bis in die grüne Zone „GENAU RICHTIG“ (19.2, grüner Blitz) – freundlich, kein Anstarren. Anim ICH und LENA (3.8 s): "seated person talks calmly with small hand gestures, keeps looking at the person across the table, nods" | „BLICKKONTAKT“, „GENAU RICHTIG“ |
| 7 | 20.0–23.6 | S07 „Und Blickkontakt wirkt freundlich, ehrlich und selbstbewusst.“ | CAFE | K11, Schnitt | ICH sitzt aufrecht und entspannt und lächelt zu LENA hinüber. Über ihm springen nacheinander die Abzeichen auf: „FREUNDLICH“ (21.3), „EHRLICH“ (22.0), „SELBSTBEWUSST“ (22.7). Anim ICH (3.6 s): "seated young man straightens his back, relaxed open posture, warm smile, small confident nod" | „FREUNDLICH“, „EHRLICH“, „SELBSTBEWUSST“ |
| 8 | 23.6–24.8 | S08 „Der zweite Trick:“ | CAFE | K12, Schnitt | Das Neon-Schild „TRICK 2“ flackert an (23.7) und leuchtet dann voll. | Neon „TRICK 2“ |
| 9 | 24.8–27.7 | S09 „Sag den Namen der Person einmal laut im Gespräch.“ | CAFE | K13, Schnitt | Am Tisch: ICH antwortet LENA mit offener Hand; bei 25.3 erscheint über ihm die Sprechblase „Das klingt spannend, Lena!“ – „Lena“ in Gold –, bei 26.0 springt „1×“ an ihre Ecke: genau ein Mal, ganz natürlich im Satz. Anim ICH (2.9 s): "seated young man listens, then says something warmly with an open hand gesture toward the person across the table" | „Das klingt“ / „spannend, Lena!“, „1×“ |
| 10 | 27.7–30.8 | S10 „Menschen hören ihren eigenen Namen unglaublich gern.“ | CAFE | K14, Schnitt | LENA strahlt: großes Lächeln, Hand kurz auf der Brust, sie lehnt sich vor und nickt. Über ihr springt der Balken „SYMPATHIE“ von halb auf voll (28.6), goldene Sparkles. Anim LENA (3.1 s): "seated young woman lights up with a big smile, puts a hand on her chest, leans forward happily and nods" | „SYMPATHIE“ |
| 11 | 30.8–32.2 | S11 „Probier es morgen aus.“ | CAFE | K15, Schnitt | ICH steht neben dem Wandkalender und zeigt auf die Kamera (auf dich). Bei 31.2 kippt das Blatt „HEUTE“ ab, darunter steht „MORGEN“. Anim ICH (1.4 s): "points at the camera with a confident smile and a small nod" | Kalender „HEUTE“ → „MORGEN“ |
| 12 | 32.2–35.2 | S12 „Und schreib mir, ob es funktioniert hat.“ | CAFE | K16, ab 32.5 Fahrt (Tween 0.8 s, Quad InOut) bis K17, dann still bis zum Ende | ICH sitzt wieder am Tisch, dreht sich zur Kamera und hält das Handy hoch, Bildschirm zu uns. Die Kamera fährt auf das Handy zu, bis der Bildschirm fast das ganze Bild füllt (33.3). Im Kommentarfeld tippt sich „Hat funktioniert!“ ein (33.3–34.0), bei 34.2 wird der Knopf grün: „GESENDET“. Ruhiges Schlussbild bis zum Ende. Anim ICH (1.2 s, danach Pose halten): "seated young man turns toward the camera and holds up a phone with his right hand at chest height, screen facing the camera, smiling" | Handy: „Kommentare“, „Hat funktioniert!“, „SENDEN“ → „GESENDET“ |

## Bau-Hinweise
1. Reihenfolge: Ordner `Workspace.Szenen.004` (Set, Figuren, Kameras, Punkte, Effekte) am Ursprung (4000, 0, 0) → CAFE (ein Set für alles) → Licht → ICH und LENA mit generate_avatar (BARISTA nur, wenn Zeit bleibt; HumanoidRootPart verankern) → Anzeigen und Requisiten → Punkte und Kameras (jede mit screen_capture prüfen) → Animationen mit generate_animation (Ziel-Rig = die jeweilige Figur) → Drehbuch `ReplicatedStorage.Drehbuecher.004` aus der Ablauf-Tabelle (Format: baukasten.md) → Testlauf mit Prüfliste → save_place.
2. Die Tipps müssen stimmen: Augenfarbe merken → dadurch genug Blickkontakt (der Balken endet bei „GENAU RICHTIG“, nicht bei „Anstarren“, und zeigt keine Sekundenzahl); den Namen genau einmal sagen („1×“), natürlich im Satz. Auch der Anfang nennt keine Zahl: Die Sanduhr zeigt nur, dass wenige Sekunden schnell vorbei sind – keine „7 Sekunden“, kein Countdown (dafür gibt es keine feste, belegte Zahl).
3. Grüne Augen: im Prompt verlangt. Sind sie in K07 nicht klar grün, trägt der Chip „AUGENFARBE: GRÜN“ die Information – deshalb muss er gut lesbar sein.
4. Händedruck: Figuren 2.2 Studs auseinander, Hände etwa in der Mitte. Sieht es schief aus → beide winken kurz und nicken (Prompt "waves hello and nods"). Die Fahrt K06 → K07 bleibt auf der Rückwand-Seite und streift ICH nicht; ragt ICHs Kopf in K07 ins Bild, K07 weiter zur Seite drehen.
5. Kameras neben der Tischachse (K07, K08, K11, K13, K14, K16) so stellen, dass die andere Figur höchstens am Rand angeschnitten ist – nie ein Kopf vor dem Gesicht.
6. Sprechblase, Gedankenblase und Abzeichen sind Schilder in der Welt, keine Untertitel: kurz halten, nur die Texte aus der Tabelle.
7. Eine Figur = ein Modell: ICH und LENA werden beim Schnitt per PivotTo an den Punkt des nächsten Schusses gesetzt (Tür, Raum, Tisch stehend, sitzend, Wand, Kalender).
8. Neon-Schilder nebeneinander (TRICK 1 links, TRICK 2 rechts), nicht übereinander – sonst hängt das zweite Schild in Schuss 3 hinter ICHs Gesicht.
9. Handy: Bildschirm so aufbauen, dass in K17 Textfeld und Knopf zwischen 20 % und 62 % liegen (die Tastatur darf unter den Untertiteln verschwinden). Text per MaxVisibleGraphemes 0 → 17. Am Ende von ICHs Animation die Pose halten (AnimationTrack:AdjustSpeed(0)).
10. Creator-Store-Modelle: nur kostenlose; Scripts und Sounds darin löschen; keine Logos (Kaffeemaschine!).
11. Generator scheitert: Avatar → kostenloser R15-NPC (search_asset) in ähnlichen Farben; Möbel → einfache Parts; Vorhängeschloss → aus Frames bauen; Animation → kürzerer Prompt mit nur einer Bewegung.
12. Sanduhr (Schuss 1–2): ICHs große und LENAs kleine Sanduhr laufen ab t = 0.0 im Gleichtakt – im Drehbuch je Sand-Frame ein `tween` auf `Size` mit `dauer = 7.5` und `stil = "Linear"` (oben von voll auf leer, z. B. `werte = { Size = {0.8, 0} }`, unten von leer auf voll), also vier `tween` bei 0.0. So ist LENAs Sanduhr beim Auftauchen schon halb leer und bei 7.5 genau durch. ICHs Sanduhr bei 3.7 `verstecke` (in K03 hinge sie sonst groß oben im Bild); LENAs Blase in `vorher` mit `pop` und `an = false` aus, bei 3.9 `pop`; bei 7.5 die kleine Sanduhr `pop` mit `an = false` und das Schloss `pop`. Ist der Sand schwer zu erkennen → Kolben größer, Sand heller; Notlösung: ein Balken, der in 7.5 s von voll auf leer schrumpft (gleiches `tween`) – aber nie eine Zahl.
13. Ende: letztes Ereignis bei 34.2 („GESENDET“) → 1.0 s halten → Endklappe bei ca. 35.2 s. Das Schlussbild muss auch als Standbild wirken (fehlt Zeit, friert die Pipeline es ein).

## Prüfliste
- [ ] Startklappe: ganzes Bild magenta, ohne Text, mindestens 1.5 s; danach sofort Schuss 1
- [ ] Bei ~0.5 s: Sanduhr groß über ICH, unterhalb des Hook-Texts (tiefer als ~20 %), ihr Sand rinnt sichtbar; nirgends eine Zahl oder Sekundenangabe
- [ ] Gedankenblase „ERSTER EINDRUCK“ lesbar; ihre kleine Sanduhr ist beim Auftauchen halb leer und bei ~7.5 durch – genau dann schnappt das Schloss zu; ICHs Sanduhr ist in Schuss 2 nicht zu sehen
- [ ] „TRICK 1“ cyan und „TRICK 2“ gelb leuchten klar, nichts wirkt pink; in K05 ist nur „TRICK 1“ zu sehen
- [ ] Chip „AUGENFARBE: GRÜN“ lesbar über LENAs Augen; ICHs Kopf ragt in K07 nicht ins Bild
- [ ] Balken endet bei „GENAU RICHTIG“, beim Blickkontakt steht keine Sekundenzahl
- [ ] Abzeichen erscheinen zu den Wörtern (21.3 / 22.0 / 22.7) und passen alle ganz ins Bild
- [ ] Sprechblase: der Name steht genau einmal, „1×“ ist sichtbar
- [ ] Kalender „HEUTE“ → „MORGEN“; am Ende füllt der Handy-Bildschirm fast die Bildbreite, „Hat funktioniert!“ und „GESENDET“ sind groß lesbar
- [ ] Alle Anzeigen zwischen 20 % und 62 % der Bildhöhe; in keiner Einstellung steht ein Kopf vor einem Gesicht
- [ ] Keine Herzen oder Flirt-Zeichen, keine Spielerfigur, keine Roblox-Menüs, keine Logos, keine Geräusche, keine Untertitel; alle Texte deutsch
- [ ] Schnitte ±0.2 s an den Zeiten der Ablauf-Tabelle; Endklappe bei 35.2 ± 1 s, danach „FERTIG – Aufnahme stoppen“
