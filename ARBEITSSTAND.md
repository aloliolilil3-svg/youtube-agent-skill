# Arbeitsstand (Sicherung, nicht für main)

Dieser Zweig `arbeit/animation-wip` ist nur eine Sicherung des unfertigen Stands, damit nach einem
Nutzungslimit oder einem neuen Container direkt weitergearbeitet werden kann. Nicht nach main mergen,
ohne vorher alles zu prüfen (Tests, Geheimnis-Scan). Diese Datei gehört nicht nach main.
Ausführlicher Stand: `gehirn/stand.md` (Arbeitsgehirn).

*Stand: 20.12.2026, 04:00 UTC*

## Ziel (Wünsche des Besitzers)
- Animierte Klötzchen-Geschichten wie sein TikTok-Beispiel, vollautomatisch in der Cloud, ohne Gameplay.
- Eigene, verrückte, lustige, kinderfreundliche Geschichten. Nichts kopieren.
- NEU 20.12.: mehr Spektakel (krasse Fähigkeiten, Weltraum, Idee 40 „Im Weltraum gibt's nur einen
  Tropfen“) und Hintergrund-Ton – aber nur eigene Geräusche/Musik (fremden Sound nicht übernehmen).
- Bis Google verbunden ist: Videos werden ihm übergeben, er lädt mit der YouTube-App hoch.
- Google verbinden macht er später ZUSAMMEN mit Claude („Ich bin zuhause“), Klick für Klick.

## Fertig
- Filme 008 „Möbel-Haustier“ und 009 „Schwerkraft-Dienstag“ (scratch/filme/008, 009), am 20.12.
  03:13 UTC geschickt und als übergeben eingetragen (published.json).
- Animations-Maschine studio/anim/ (Kern, Orte, Figuren, KATALOG, Tests), Stimme, Schnitt, Übergabe.
- Arbeitsgehirn gehirn/, Sicherung, Sitzungsstart-Hook (auf main).

## In Arbeit (Sitzung session_01B8m6HPwAJv48FDPWNzSCbg; Stand 20.12. 08:25 UTC, nach Limit-Pause 04:50–08:10)
- Filme FERTIG gerendert: scratch/filme/010/short.mp4 (Atemwolken, 37,1 s), filme/011/short.mp4 (Geschenk),
  filme/anime-blitz-gegen-stein/short.mp4 (Kampf-Test). Noch ohne Endprüfung und ohne Geräusche.
- FERTIG 08:57: zusatz-videos (wf_c7627288-83d) – Endprüfung durch; 011 und Anime-Test neu gerendert (Kameras),
  010 unverändert. Neue bild.mp4 von 011 (08:43) und Anime (08:51) – die Geräusche-Fassungen müssen daraus gemischt sein!
- LÄUFT: ton-werkstatt (wf_66d60b16-d91) – Bau fertig (studio/ton/geraeusche.py, musik.py, studio/anim/toene.cjs,
  studio/ton/zuordnung.json); jetzt Mischen: Standard X1 (Geräusche, KEINE Musik), Fassungen
  „-geraeusche.mp4“ für 008, 009, 010, 011, Anime-Test; dann Prüfung + Verbesserung.
- LÄUFT seit 09:00: in-this-world-recherche (wf_c4de8663-724; 3 von 5 Sammlungen aus dem Zwischenspeicher).
- WARTET (absichtlich nacheinander, damit das Limit nicht mitten in der Arbeit kommt):
  klotz-animation-2 (wf_8e369b06-c38; nur pruefen:anim offen) → danach fortsetzen.
- LÄUFT: film-012-zeituhr (wf_6bae2247-f30) – Jack/Emma/Uhrmacher aus Prompt des Besitzers (gehirn/prompt-vorlagen.md A3).
- LÄUFT: film-013-gemalt-lebendig (wf_56fe4429-dac) – Finn + Buddy, Teil 1 (30 s), Prompt A4; danach Teil 2 + 3 selbst schreiben.
- LÄUFT: ton-werkstatt nur noch „verbessern“ (Geräusche lauter/hörbar machen, fünf -geraeusche.mp4 neu) → dann schicken.
- LÄUFT: englische-stimme (wf_70a2a13b-de6) – Besitzer will ENGLISCH + gefühlvollere KI-Stimme; danach alle Videos
  englisch neu (Satz für Satz übersetzen → Anker passen; studio/ENGLISCH.md). ton-werkstatt FERTIG, 5 Videos geschickt.
- FOKUS des Besitzers: nur Roblox-/Klötzchen-Videos; Wissenschaft/Higgsfield/Obsidian zurückgestellt.
- Gestoppt: traumhaft-probe (Besitzer will keine Hintergrundmusik von uns).
- Fortsetzen nach Abbruch: Workflow({scriptPath: ~/.claude/projects/-home-user/<sitzung>/workflows/
  scripts/<name>-<lauf>.js, resumeFromRunId: <lauf>}).

## LÄUFT (23.12. 11:20 UTC): film-081-goetter (wf_e4fea93c-0c3, Teil 1+2), film-013-teil2-3 (wf_3842b8a3-db9).
- FERTIG + geschickt: 012 EN „Jack Can Stop Time“ (Referenz, „perfekt“), 013 EN Teil 1.
- Fertig: englische Stimme (Chatterbox), Recherche Götter & Fähigkeiten (Top 5: gehirn/goetter-top5.md).

## WIEDER IN ARBEIT seit 23.12. 06:00 UTC (Wochen-Limit vom Besitzer als zurückgesetzt gemeldet, Agenten laufen)
- Danach: neue Kategorien laut gehirn/aufgaben-abgleich.md Abschnitt 4.

## LÄUFT (seit 20.12. 18:15 UTC, nach Limit-Pause 15:30–18:10)
Skripte: ~/.claude/projects/-home-user/988aaab4-9125-5ef6-ae50-58f4ec30b768/workflows/scripts/ – bei Abbruch jeweils
Workflow({scriptPath: <Skript>, resumeFromRunId: <Lauf>}):
1. englisch-umstellung-wf_6ee74733-22a.js (Lauf wf_6ee74733-22a): englische Stimme wählen + einbauen (Marker
   scratch/stimmen/.englisch_bereit), dann 008–011 + Anime-Test englisch (studio/ENGLISCH.md), Prüfung.
2. film-012-zeituhr-wf_6bae2247-f30.js (Lauf wf_6bae2247-f30): Film + Prüfung jetzt ENGLISCH (wartet auf Marker).
3. film-013-gemalt-lebendig-wf_56fe4429-dac.js (Lauf wf_56fe4429-dac): Film + Prüfung jetzt ENGLISCH, genau 30 s.
Danach: in-this-world-recherche (wf_c4de8663-724, ab „ideen:schreiben“), klotz-animation-2 (wf_8e369b06-c38).
Achtung: gemeinsames Prompt-Stück (CTX) nie ändern – sonst ist der Zwischenspeicher weg.

## Danach
1. Standard „Musik aus, Geräusche an“ (X1) in studio/config.json; 008, 009, 010, 011 und den Anime-Test
   mit eigenen Geräuschen OHNE Musik mischen, prüfen, dem Besitzer schicken (SendUserFile); 010/011 mit
   studio/uebergabe.py eintragen (nicht den Anime-Test).
2. Nach den Probe-Videos: neue Geschichten aus den Top 10 der Recherche produzieren (Wunsch des Besitzers).
3. Spektakel-Teil 2 (wenn die Film-Workflows fertig sind; Bau-Liste aus der Recherche): Aura, Druckwelle, Strahl, „+1“-Zahlen,
   Zeitlupe, Weltraum-Ort mit Riesen-Wassertropfen → Film zu Idee 40.
4. Abschluss: gehirn/tageslauf.md von stand.md trennen, alle Tests, E2E-Tageslauf, Commit + Push main.
5. Neuen Tageslauf 2×/Tag in die Sitzung „Rryum Tageslauf“ (session_01B8m6HQ9A8V3LCiVMnNwMCX) anlegen,
   alten pausierten Auftrag trig_01VhW13RAVFKEMk51r8xtGRw löschen, Wächter trig_01ACcVt8w6tg6Scct3oWex8C
   ausschalten, wenn alles fertig ist.
