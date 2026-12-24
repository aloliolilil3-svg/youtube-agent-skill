# Prompt-Vorlagen – Videos, die Claude selbstständig macht

*Angelegt am 20.12.2026 auf Wunsch des Besitzers: „füge sie ins Gehirn hinzu und mache mir diese Sachen in
Zukunft alleine“.* Hier stehen die Prompts, die der Besitzer geschickt hat, **wörtlich** (Abschnitt B jeweils),
dazu, wie wir daraus Videos machen und wie Claude **neue Prompts derselben Art selbst schreibt**.

| Vorlage | Was | Womit | Stand |
|---|---|---|---|
| **A – Klötzchen-Geschichte aus einem Prompt** | kinoreife 3D-Klötzchen-Geschichte (Roblox-Look), 55 s | unsere Maschine `studio/anim/` (kostenlos) | erstes Video: 012 „Zauberuhr“ (in Arbeit) |
| **B – Wissenschafts-Video „Was wäre, wenn …?“** | realistische 3D-Anatomie, 75 s, Erzähler auf Deutsch | Higgsfield (KI-Video, kostet Credits) + unsere Stimme, Untertitel, Geräusche | wartet auf die volle Higgsfield-Verbindung |

---

## Vorlage A – Klötzchen-Geschichte aus einem Prompt

### A1. So machen wir es (Regeln)
- **Maschine:** unsere eigene Animations-Maschine (`studio/anim/`, Anleitung `studio/anim/DREHBUCH.md`), nicht KI-Video.
- **Figuren und Namen aus dem Prompt übernehmen** (Aussehen genau so), Rest nach `studio/FORMAT.md`.
- **Sprache Deutsch:** Erzähler statt englischer Dialoge; kurze Zitate spricht der Erzähler.
- **Ton:** eigene Geräusche (z. B. Ticken), **keine Hintergrundmusik** (Variante X1) – Musik legt der Besitzer
  beim Hochladen selbst darüber. In der Übergabe einen passenden Musik-Tipp nennen (z. B. „gefühlvolles Klavier“).
- **Nie „Roblox“** in Titel, Beschreibung oder Hashtags (fremde Marke); der Klötzchen-Look ist erlaubt.
- **Kinderfreundlich:** Spannung ja, Angst nein; Alterung, Unfälle usw. comichaft und warm.
- Ablauf wie jedes Video: Geschichte → Stimme → Drehbuch → Rendern → Schnitt mit Geräuschen → Prüfung
  (`studio/DAILY.md`). Erstes Beispiel: Workflow „film-012-zeituhr“ (20.12.2026).

### A2. Neue Prompts dieser Art selbst schreiben
Aufbau des Vorbild-Prompts übernehmen, Inhalt jedes Mal neu und eigen:
1. Länge, Format (9:16), „kinoreif, Klötzchen-Look“.
2. **2–3 feste Figuren mit genauem Aussehen** (Haare, Kleidung, Farben) – gleichbleibend durchs ganze Video.
3. **Ein magischer Gegenstand oder eine Kraft mit Preis** (Wunsch erfüllt, aber es kostet etwas).
4. **3–4 Bild-Wunder** (z. B. stehender Regen, erstarrte Menschen, goldene Funken).
5. **Höhepunkt mit Opfer oder Mut** an einem konkreten Ort, **warme Auflösung** durch eine liebevolle Geste.
6. Kamera: schnelle Schnitte am Anfang, dramatische Fahrten im Höhepunkt, warmes Ende.
7. Prüfen gegen `gehirn/in-this-world-merkliste.md` und Ideen 01–70: nichts doppelt, nichts kopiert.

### A3. Prompt des Besitzers (wörtlich, 20.12.2026)
```text
Create a 55-second vertical 9:16 cinematic Roblox-inspired 3D animated short film. Maintain consistent blocky characters: Jack, a brown bacon-haired boy wearing a yellow hoodie and black trousers; Emma, his little sister with brown pigtails and a purple hoodie; and a mysterious elderly clockmaker in a brown coat. Jack discovers a magical golden pocket watch that freezes time but causes him to age. Show suspended raindrops, frozen pedestrians, magical golden particles and expressive facial animations. Build toward an emotional rescue in a city park, where Jack sacrifices his youth to save Emma from a falling tree branch. Her loving embrace reverses the curse. Use dramatic camera movements, rapid opening cuts, English dialogue, synchronized clock ticking, emotional piano music and a warm cinematic ending. Render at 1080x1920 with consistent character designs.
Probiere diesen prompt und stelle mir anhand von diesen eine roblox story her
```

### A4. Zweiter Prompt des Besitzers (wörtlich, 20.12.2026 nachmittags) – „In dieser Stadt wird alles lebendig,
was du zeichnest“, Teil 1 von 3 (30 s) → Video 013
Neu gegenüber A3: genaue Zeitleiste in 5-s-Schritten, Erzähltext schon fertig auf Deutsch (Ich-Erzähler),
Teil 1 einer 90-s-Geschichte (Teile 2 und 3 schreiben wir selbst weiter, falls er keine Prompts dafür schickt),
Untertitel 1–4 Wörter mit gelben/roten Schlüsselwörtern, kein Abblenden am Ende.
```text
GENERATE EXACTLY 30 SECONDS OF VERTICAL VIDEO.

MANDATORY VIDEO FORMAT:
9:16 PORTRAIT ORIENTATION.
1080x1920 resolution.
Vertical full-screen smartphone composition.
Do not generate landscape footage.
Do not generate horizontal 16:9 footage.
No black bars.
No cinematic letterboxing.
Keep all important characters, objects and subtitles
inside the central vertical safe area.

Create an original, highly engaging Roblox-style 3D
animated storytelling video for TikTok, YouTube Shorts
and Instagram Reels.

This is PART 1 of a continuous 90-second story.

TITLE:
In This Town, Everything You Draw Comes Alive.

VISUAL STYLE:

Authentic Roblox-inspired 3D game animation with classic
block-shaped characters, rectangular arms and legs,
simple expressive cartoon faces, smooth plastic materials,
colorful suburban houses, bright green grass, blue skies,
blocky trees, sidewalks and colorful vehicles.

The environment should look like an actual animated
Roblox suburban roleplay town.

Use bright saturated colors, clean lighting, smooth
character animation, exaggerated facial expressions,
comedic timing and dynamic camera movement.

Do not use realistic human anatomy.
Do not use realistic human skin.
Do not use Minecraft-style textures.
Keep the classic blocky Roblox appearance.

MAIN CHARACTER — FINN:

A young male Roblox avatar with medium brown layered
bacon-style hair, bright blue hoodie with a small white
lightning symbol, black trousers, white sneakers and
a simple expressive Roblox face.

He carries a yellow sketchbook and a large red pencil.

Maintain exactly the same character design throughout
all scenes.

DOG — BUDDY:

A small, adorable, block-shaped golden-brown puppy
with floppy dark brown ears, black round eyes,
a white patch on his chest and a bright red collar
with a circular golden tag.

MAGICAL WORLD RULE:

Everything somebody draws becomes a real three-dimensional
object for exactly 60 seconds.

A floating red countdown timer appears above each
magical creation.

When the timer reaches zero, the creation disappears
into small colorful square particles.

Use the same magical effect throughout the entire story.

00–05 SECONDS:

Start immediately with an overhead close-up of Finn
drawing a giant slice of pepperoni pizza inside his
yellow sketchbook.

The camera rapidly zooms toward the drawing.

Golden magical particles explode from the paper.

A giant three-dimensional pizza suddenly appears
above Finn and falls directly into his arms.

Finn reacts with an exaggerated surprised Roblox face.

A bright red floating timer appears above the pizza.

Display timer: 00:60.

GERMAN NARRATION:
„In dieser Stadt wird alles, was du zeichnest,
für genau sechzig Sekunden lebendig!“

Sound effects:
Magical sparkle, cartoon pop and dramatic bass hit.

05–10 SECONDS:

Show a colorful Roblox neighborhood.

A wealthy-looking boy draws a golden sports car.

The sports car magically appears.

Another girl draws a giant pink unicorn and rides it
across the street.

A third character accidentally draws a giant chicken
that begins chasing him.

Use quick comedic cuts and exaggerated reactions.

Keep each character vertically centered.

GERMAN NARRATION:
„Die einen zeichneten sich Sportwagen,
die anderen Einhörner. Und manche hatten
einfach überhaupt kein Talent.“

Sound:
Cartoon running sounds and funny chicken noises.

10–15 SECONDS:

Return to Finn sitting on a park bench eating
his magical pizza.

Show the red countdown changing from 00:03
to 00:02, then 00:01 and finally 00:00.

The remaining pizza suddenly disappears just before
Finn takes another bite.

His mouth remains open.

He looks directly toward the camera with a completely
disappointed Roblox expression.

GERMAN NARRATION:
„Das Problem? Sobald die Zeit abgelaufen war,
verschwand einfach alles wieder.“

Sound:
Clock ticking, magical disappearance and comedic pop.

15–20 SECONDS:

Transition into a warm emotional flashback.

Show Finn playing with his golden-brown puppy Buddy
in front of a small white suburban house with
a bright blue roof.

Buddy catches a red ball, jumps into Finn's arms
and happily wags his tail.

Finn laughs and hugs Buddy.

Use warm afternoon sunlight and smooth camera movement.

GERMAN NARRATION:
„Mir war das eigentlich egal. Denn das Wichtigste
in meinem Leben war sowieso mein Hund Buddy.“

20–25 SECONDS:

Suddenly change the emotional atmosphere.

Show the following morning.

Finn opens the front door carrying Buddy's food bowl.

The backyard gate is open.

The red ball lies alone on the grass.

Buddy is missing.

Finn drops the food bowl and runs through the garden.

His expression changes from happiness to fear.

GERMAN NARRATION:
„Doch eines Morgens stand unser Gartentor offen.
Und Buddy war spurlos verschwunden.“

Sound:
Metal bowl hitting the ground.
Music becomes emotional.

25–30 SECONDS:

Show Finn sitting alone inside his bedroom at sunset.

Several missing-dog posters are visible on the wall.

He holds a photograph of Buddy.

A tear rolls down his blocky face.

He slowly opens his yellow sketchbook and picks up
his red pencil.

The camera moves over his right shoulder.

He begins drawing Buddy's familiar face.

GERMAN NARRATION:
„Nachdem ich ihn überall gesucht hatte,
kam mir eine verrückte Idee.“

EXACT FINAL FRAME:

Over-the-shoulder close-up of Finn's yellow sketchbook.
An almost completed drawing of Buddy.
The red pencil touching the paper.
Warm orange sunset lighting.
Finn's blue sleeve visible on the right side.

Do not reveal the magical dog yet.
Do not fade to black.
Do not include an outro.

VOICEOVER:

Natural youthful German male storyteller.
First-person narration.
Energetic, emotional and expressive.
Natural German pronunciation.
Keep narration synchronized with the timeline.

SUBTITLES:

Large bold white uppercase German captions.
Thick black outline.
Display 1–4 words at a time.
Highlight important words in yellow or red.
Position captions around 65% of the vertical screen.
Keep captions away from faces.

AUDIO:

Playful adventure music gradually transitioning
into emotional piano.
Synchronized Roblox-style sound effects.

NEGATIVE PROMPT:

No horizontal video.
No landscape orientation.
No black borders.
No realistic humans.
No inconsistent characters.
No changing clothes.
No distorted faces.
No extra limbs.
No random text.
No watermarks.
No logos.
No static slideshow.
No end screen.

FINAL OUTPUT MUST BE 9:16 VERTICAL,
1080x1920, EXACTLY 30 SECONDS. ersteelle mir auch dieses video dann
```

---

## Vorlage B – Wissenschafts-Video „Was wäre, wenn …?“

### B1. So machen wir es (Regeln)
- **Bild:** realistische 3D-Anatomie ist mit unserer Klötzchen-Maschine **nicht** machbar (der Prompt verbietet
  Comic-/Roblox-Look) → **Higgsfield** (KI-Video). Voraussetzung: **volle** Higgsfield-Verbindung
  (`gehirn/higgsfield.md`, Abschnitt „Stand 20.12.2026“). Bis dahin: alles vorbereiten, nichts erzeugen.
- **Gleiche Figur in jedem Clip:** zuerst EIN Referenzbild der Figur erzeugen (Bild-Modell), dann jeden Clip mit
  diesem Bild als Vorlage (`image_references`, Seedance 2.6) – nie die Figur neu erfinden lassen.
- **Clips:** pro Szene ein Clip (4–10 s), 9:16, 1080p, **Modell-Ton aus** (`generate_audio: false`). Prompts an
  Higgsfield auf **Englisch** (Modelle verstehen es besser), Text im Bild nie vom Modell schreiben lassen – große
  Wörter wie „KEINE SCHMERZEN MEHR?“ setzen wir selbst beim Schnitt.
- **Stimme, Untertitel, Geräusche** machen wir selbst: Erzähltext genau aus dem Prompt (Deutsch, „du“),
  Untertitel 2–5 Wörter in Großbuchstaben mit roten Schlüsselwörtern, eigene Geräusche (Herzschlag, Bass-Schlag,
  Nervenimpuls, Schritte, Scanner, Ticken, Stille). **Keine Hintergrundmusik** (Besitzer legt sie selbst darüber).
- **Credits = Geld des Besitzers:** Higgsfield-Credits nur ausgeben, wenn der Besitzer es freigegeben hat (vor
  dem ersten Video kurz fragen, wie viele Credits pro Video erlaubt sind; seine Antwort hier eintragen und sich
  daran halten). Immer erst ein kurzer Probe-Clip (480p), dann der Rest.
- **Wissenschaft:** nur belegte Aussagen, vorsichtig formuliert („könnte“), keine erfundenen Zahlen, keine
  Aufforderung zum Nachmachen; jede Fakten-Aussage per Websuche prüfen und Quellen im Gehirn notieren.

### B2. Neue Prompts dieser Art selbst schreiben
Den Vorbild-Prompt als **Schablone** benutzen und nur austauschen: Thema/Frage, Szenen 1–10 mit Zeiten,
Erzähltext, Texteinblendungen, Alltagsgegenstände, wissenschaftliche Auflösung, Sicherheits-Hinweise. Gleich
bleiben: Figur (anatomisches Muskelmodell), Stil, Licht, Schnitt-Takt, Untertitel-Stil, Negativ-Liste,
Endschleife mit Frage. Themen-Ideen (vor dem Schreiben Fakten prüfen): „Was wäre, wenn du nie mehr schlafen
würdest?“ · „… wenn dein Herz eine Minute Pause machen würde?“ (nur sehr vorsichtig) · „… wenn du keine Angst mehr
hättest?“ · „… wenn du alles riechen könntest wie ein Hund?“ · „… wenn du nie mehr blinzeln würdest?“ ·
„… wenn du jeden Tag nur noch Zucker essen würdest?“ · „… wenn du im Weltall ohne Anzug wärst?“ (ohne Gruselbilder).

### B3. Prompt des Besitzers (wörtlich, 20.12.2026)
```text
Create a complete 75-second vertical cinematic 3D anatomical
science video for TikTok, YouTube Shorts and Instagram Reels.

TOPIC:
„Was wäre, wenn du plötzlich keine Schmerzen mehr spüren
könntest?“

The video must feel like a highly engaging, professionally
produced viral science animation that combines anatomical
visualizations, realistic everyday situations, psychological
suspense and an unexpected scientific revelation.

The entire video must be generated as one coherent story
with consistent characters, environments, lighting and
animation quality.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
VISUAL STYLE AND CHARACTER DESIGN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Create a highly detailed, anatomically accurate, three-
dimensional adult male medical muscle model.

The character has:

- Fully visible anatomical red muscle fibers
- Realistic white tendons and connective tissue
- Clearly defined muscle groups
- Athletic and naturally proportioned physique
- Expressive human eyes
- Anatomically detailed facial muscles
- Plain black athletic shorts
- Realistic human proportions
- Five fingers on each hand
- Natural human movement and realistic balance
- Detailed muscle contractions during movement
- A clean educational anatomical appearance
- No blood or graphic injuries

The character should resemble a premium animated medical
anatomy model used in modern scientific documentaries.

Maintain exactly the same character throughout the entire
video. Never change his proportions, muscle arrangement,
eye color, shorts or facial appearance.

Use high-end cinematic CGI rendering comparable to Unreal
Engine 5, Blender Cycles and professional medical animation.

Use realistic global illumination, ambient occlusion,
physically accurate shadows, subtle reflections, detailed
textures, cinematic depth of field and smooth animation.

Use a minimalist dark gray studio environment with a
slightly reflective floor and subtle atmospheric lighting.

Introduce realistic everyday objects whenever necessary,
including a bed, smartphone, coffee cup, kitchen table,
chair, running shoes, staircase and anatomical scanner.

Objects should appear naturally within the environment.

Use soft white frontal lighting, dramatic red rim lighting
and subtle blue background illumination.

Use red and orange highlights to visualize potential
injuries and blue highlights to visualize sensory pathways.

Whenever the narrator explains an internal bodily process,
transition smoothly inside the anatomical model using
transparent anatomical layers, detailed nerve pathways,
muscle fibers and skeletal structures.

Treat glowing colors as educational visual representations,
not literal biological phenomena.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
VIDEO FORMAT AND EDITING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Duration: Exactly 75 seconds.
Aspect ratio: 9:16 vertical.
Resolution: 1080 x 1920.
Frame rate: 30 FPS.
Language: German.
Narration: German.
Subtitles: German.

The video must immediately capture attention within the
first second.

Do not include an introduction, channel logo, title screen
or unnecessary establishing shots.

Use a new camera angle, meaningful movement, visual effect
or anatomical detail approximately every 2–3 seconds.

Combine the following camera movements:

- Rapid cinematic push-ins
- Smooth 180-degree orbital camera movements
- Extreme macro close-ups
- Low-angle tracking shots
- Over-the-shoulder perspectives
- Slow-motion sequences
- Transparent anatomical transitions
- Dynamic camera movements following nerve pathways
- Seamless match cuts between scenes
- Dramatic zoom-outs revealing the entire body

Each visual must directly support the spoken narration.

The animation should continuously evolve, creating
curiosity about what happens next.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
VOICEOVER AND SOUND DESIGN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Use a confident, deep, engaging young adult male German
narrator with clear pronunciation.

The voice should sound natural, curious, intelligent and
slightly mysterious.

Avoid robotic pronunciation and exaggerated advertising
voices.

Speak directly to the viewer using "du".

Start with an exciting and mysterious tone.

Gradually increase the tension throughout the video.

Slow down slightly during important scientific revelations.

Use dramatic pauses before surprising discoveries.

Background music should begin with a mysterious electronic
bass pulse, gradually develop into cinematic suspense music
and finish with an emotional revelation.

Include synchronized sound effects:

- Deep cinematic bass impacts
- Subtle heartbeats
- Electrical nerve transmission sounds
- Realistic footsteps
- Mechanical scanner sounds
- Air movement during camera transitions
- Subtle ticking sounds
- Sudden moments of silence
- Emotional cinematic piano at the end

Keep the narration clearly audible at all times.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
COMPLETE STORY AND EXACT TIMELINE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SCENE 1 — 00:00 TO 00:05
THE IMPOSSIBLE SUPERPOWER

Immediately show the anatomical character standing in the
center of a dark studio.

The camera rapidly approaches his face.

His entire nervous system becomes visible underneath his
muscles using glowing red anatomical lines.

Suddenly, the red pain-related visual indicators disappear
while other sensory pathways remain illuminated.

The character looks at his hands with surprise.

The camera rapidly rotates around his upper body.

A deep bass impact occurs as the red lights disappear.

Display large animated German text:

„KEINE SCHMERZEN MEHR?“

Highlight the word SCHMERZEN in bright red.

GERMAN VOICEOVER:

„Was wäre, wenn du morgen aufwachst und plötzlich
überhaupt keine Schmerzen mehr spürst?“

SCENE 2 — 00:05 TO 00:12
THE FIRST MORNING

Show the same anatomical character waking up in a modern
minimalist bedroom.

The alarm clock displays 07:00.

He stretches his arms, sits on the edge of his bed and
stands up.

While walking through the room, he accidentally bumps his
little toe against the corner of a wooden table.

Use an extreme close-up of the foot making contact with
the table.

Show realistic physical contact without graphic injury.

A brief red anatomical highlight appears around the toe.

Immediately cut to the character's face.

He shows no painful reaction.

He looks confused, raises his eyebrows and begins smiling.

The camera slowly moves backward as he realizes something
unusual has happened.

GERMAN VOICEOVER:

„Am Anfang würdest du wahrscheinlich denken, du hättest
eine Superkraft. Du stößt deinen kleinen Zeh an und spürst
einfach nichts davon.“

SCENE 3 — 00:12 TO 00:20
THE FIRST WARNING

Transition into a modern kitchen.

The character picks up a ceramic cup containing freshly
prepared hot coffee.

Show realistic steam rising from the surface.

He takes a small sip.

The camera moves toward the cup and transitions into
a clean educational anatomical visualization of the mouth.

Show a warm orange temperature visualization around the
tongue without displaying burns or graphic damage.

Show the difference between recognizing warmth and
experiencing harmful heat as pain.

The character recognizes that the beverage is hot but
does not experience the usual painful warning.

He places the cup back on the table.

The lighting gradually becomes darker.

Introduce a subtle unsettling heartbeat.

GERMAN VOICEOVER:

„Doch schon beim Frühstück könnte es gefährlich werden.
Du könntest zwar merken, dass dein Kaffee heiß ist, aber
nicht, dass du dir gerade die Zunge verbrennst.“

SCENE 4 — 00:20 TO 00:29
WHAT HAPPENS INSIDE YOUR BODY

Place the character in the center of a dark medical studio.

The camera performs a smooth 180-degree rotation.

Gradually make the outer anatomical muscle layers
transparent, revealing the peripheral nervous system,
spinal cord and brain.

Create a detailed medical visualization showing how
potentially damaging stimuli normally activate specialized
sensory nerve endings.

Follow a glowing electrical signal traveling from the
hand through peripheral nerves toward the spinal cord
and brain.

Then demonstrate a hypothetical condition in which
pain perception is absent.

Use a visual comparison showing that ordinary touch
can remain detectable even when pain is absent in
certain forms of congenital pain insensitivity.

Keep the visualization scientifically simplified.

Do not imply that every nerve in the body stops working.

Display the word:

„WARNSYSTEM“

Animate the word with a subtle red pulse.

GERMAN VOICEOVER:

„Normalerweise erkennen spezielle Nervenenden mögliche
Gefahren. Sie senden Signale über dein Rückenmark an
dein Gehirn. Schmerz kann dich dann dazu bringen, sofort
zu reagieren.“

SCENE 5 — 00:29 TO 00:38
THE HIDDEN INJURY

Show the character walking down a small staircase.

He accidentally misses the final step and twists his
ankle slightly.

Use realistic body weight, gravity and balance.

Switch into slow motion during the accidental misstep.

The camera moves toward the ankle.

Transition into a transparent educational anatomical
cross-section showing the bones, ligaments and surrounding
soft tissue.

Highlight the affected region in orange.

Avoid graphic injury, exposed wounds or unrealistic
bone deformation.

The character regains his balance and continues walking,
unaware that he may have injured himself.

Show a split-screen comparison.

On the left, show his calm facial expression.

On the right, show the anatomical visualization of the
affected ankle.

The background music becomes increasingly tense.

GERMAN VOICEOVER:

„Jetzt stell dir vor, du knickst beim Treppensteigen um.
Du könntest dich ernsthaft verletzen und trotzdem einfach
weiterlaufen, weil dich kein Schmerz davor warnt.“

SCENE 6 — 00:38 TO 00:47
THE PROBLEM GETS WORSE

Show a cinematic time-lapse of the character continuing
his ordinary daily activities.

He walks through a hallway, climbs stairs and moves
through a modern apartment.

Use smooth transitions between the different activities.

Show the repeated mechanical load on the affected ankle
through subtle transparent anatomical overlays.

The character gradually notices that his ankle looks
swollen and that his movement has changed.

He stops walking.

He looks down with confusion.

The camera slowly moves from his face toward his ankle.

Show a rotating anatomical visualization of the foot
and surrounding tissues.

Display the German text:

„VERLETZT – OHNE ES ZU MERKEN“

Use a low-frequency cinematic impact.

GERMAN VOICEOVER:

„Mit jedem weiteren Schritt könntest du die Verletzung
verschlimmern. Vielleicht würdest du das Problem erst
bemerken, wenn dein Fuß anschwillt oder du ihn kaum
noch bewegen kannst.“

SCENE 7 — 00:47 TO 00:56
THE MOST SHOCKING REVELATION

Suddenly stop the background music for half a second.

Show the anatomical character standing inside a futuristic
medical scanning environment.

A horizontal white scanner moves from his head toward
his feet.

As the scanner passes over his body, reveal transparent
bones, joints, muscles and nervous structures.

Highlight several possible unnoticed injury locations
using subtle orange indicators.

Present these as different possible examples rather
than injuries that must all occur simultaneously.

The camera slowly approaches the character's eyes.

His confident facial expression changes into genuine
concern.

Display large German text:

„DAS GIBT ES WIRKLICH“

The word WIRKLICH appears in bright red.

GERMAN VOICEOVER:

„Und jetzt kommt das Verrückte. Es gibt tatsächlich
Menschen, die aufgrund einer seltenen angeborenen
Erkrankung seit ihrer Geburt keinen körperlichen
Schmerz empfinden.“

SCENE 8 — 00:56 TO 01:05
THE SCIENTIFIC TRUTH

Show the anatomical character examining his hands and
feet under bright medical lighting.

Transition into a detailed microscopic visualization
of a sensory nerve cell.

Show a stylized representation of ion channels within
the nerve cell membrane.

Use a professional educational animation to illustrate
that certain genetic changes can disrupt pain signaling.

Return to a full-body view.

Show the character discovering a possible injury during
a careful visual examination.

Show a medical professional evaluating the affected area
in a clean clinical environment.

Avoid suggesting that the condition can be voluntarily
activated or recreated.

GERMAN VOICEOVER:

„Bei manchen Betroffenen verändern genetische Varianten
die Weiterleitung von Schmerzsignalen. Dadurch können
sogar Knochenbrüche oder andere Verletzungen lange
unbemerkt bleiben.“

SCENE 9 — 01:05 TO 01:12
THE EMOTIONAL REALIZATION

Return to the original dark studio.

Show the anatomical character standing quietly.

The camera moves backward, slowly revealing his entire
body.

Create a symbolic visualization of red protective warning
signals illuminating different anatomical regions.

Show a brief replay of the table, coffee cup and staircase
from earlier scenes.

This time, illustrate how a painful warning could encourage
the character to stop and protect himself.

The background music transitions into emotional piano.

The character looks directly into the camera.

GERMAN VOICEOVER:

„Was sich zuerst wie eine Superkraft anhört, könnte
also extrem gefährlich sein. Denn Schmerz ist eines
der wichtigsten Warnsysteme deines Körpers.“

SCENE 10 — 01:12 TO 01:15
THE FINAL QUESTION AND SEAMLESS LOOP

The camera rapidly approaches the character's face.

The red anatomical warning signals begin fading again.

Return to exactly the same camera angle, lighting and
character position as the opening frame.

Display large bold German text:

„WÜRDEST DU ES WOLLEN?“

End with a subtle heartbeat and a cinematic bass impact.

Create a seamless visual loop so that the final frame
naturally transitions into the first frame when the
video automatically repeats.

GERMAN VOICEOVER:

„Würdest du trotzdem darauf verzichten?“

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SUBTITLE REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Generate perfectly synchronized German subtitles for
the complete narration.

Use bold uppercase typography similar to Anton or
Montserrat ExtraBold.

Display approximately 2–5 words at a time.

Use white text with a thick black outline and subtle
drop shadow.

Highlight important words in bright red.

Examples:

„KEINE SCHMERZEN“
„SUPERKRAFT“
„GEFÄHRLICH“
„NERVENENDEN“
„VERLETZUNG“
„KNOCHENBRÜCHE“
„WARNSYSTEM“

Use quick, smooth scale animations when important words
appear.

Position subtitles in the lower-middle portion of the
screen, approximately 65–75% from the top.

Keep subtitles inside the mobile safe area.

Never cover important anatomical details or facial
expressions.

Ensure correct German spelling and punctuation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SCIENTIFIC ACCURACY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Clearly distinguish the fictional scenario of suddenly
losing pain perception from real congenital conditions.

Base the scientific explanation on documented congenital
insensitivity to pain and related sensory disorders.

Do not suggest that all affected individuals have
identical symptoms.

Do not imply that losing pain perception makes muscles
stronger, bones harder or the human body invulnerable.

Do not invent medical statistics, precise injury timelines
or guaranteed physical consequences.

Do not encourage viewers to perform physical experiments
or intentionally injure themselves.

Use hypothetical language whenever describing imagined
consequences.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
NEGATIVE PROMPT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

No cartoon appearance.
No Roblox characters.
No anime.
No flat illustrations.
No childish graphics.
No low-quality textures.
No unrealistic muscle anatomy.
No additional fingers.
No extra arms or legs.
No distorted faces.
No changing character proportions.
No inconsistent clothing.
No blood.
No gore.
No graphic wounds.
No exposed injuries.
No horror monsters.
No unrealistic physical movements.
No floating objects without physical justification.
No camera clipping through solid objects unless creating
an intentional medical visualization.
No flickering.
No random text.
No English subtitles.
No incorrect German spelling.
No watermarks.
No channel logos.
No unnecessary introductions.
No repetitive static images.
No slideshow presentation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
FINAL OUTPUT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Generate one complete, professionally edited, immersive
75-second vertical science video.

Include all ten scenes, consistent anatomical character
animation, German narration, synchronized subtitles,
cinematic lighting, realistic sound effects, background
music, scientific visualizations and a seamless ending.

The final result should feel like a premium viral
anatomical science short that makes viewers curious
within the first second, continuously rewards their
attention and delivers a surprising scientific revelation
before ending with an engaging question.

Export as a high-quality MP4 file in 1080x1920 resolution
at 30 frames per second.  probiere mir auch solche videos zu erstellen mit didesem prompt undd higgsfield
```
