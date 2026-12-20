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

## In Arbeit (laufende Workflows in Sitzung session_01B8m6HPwAJv48FDPWNzSCbg)
- zusatz-videos (Lauf wf_c7627288-83d): Filme 010 Atemwolken, 011 Geschenk (bis 23.12. an den
  Besitzer!), Anime-Klötzchen-Test „Blitz gegen Stein“, danach Prüfung.
- klotz-animation-2 (Lauf wf_8e369b06-c38): Endprüfung der Maschine (pruefen:anim).
- ton-werkstatt (Lauf wf_66d60b16-d91): eigene Geräusche (studio/ton/geraeusche.py), eigene Musik
  (studio/ton/musik.py), Ton-Hinweise aus dem Drehbuch (studio/anim/toene.cjs, studio/ton/zuordnung.json),
  make_video.py mit eigenem Ton, Demos 008/009 „-mit-ton“, Prüfung, Verbesserung.
- traumhaft-probe (Lauf wf_da867a33-156): eigene verträumte Musik im Stil von Beispiel 5 (nur Stil,
  eigene Melodie) unter 009 → scratch/filme/009/009-schwerkraft-dienstag-traumhaft.mp4, dann dem Besitzer schicken.
- Fortsetzen nach Abbruch: Workflow({scriptPath: ~/.claude/projects/-home-user/<sitzung>/workflows/
  scripts/<name>-<lauf>.js, resumeFromRunId: <lauf>}).

## Danach
1. 010/011/Anime-Test mit eigenem Ton mischen, dem Besitzer schicken (SendUserFile), 010/011 mit
   studio/uebergabe.py eintragen (nicht den Anime-Test); 008/009 „mit Ton“ ebenfalls schicken.
2. Spektakel-Teil 2 (wenn die Film-Workflows fertig sind): Aura, Druckwelle, Strahl, „+1“-Zahlen,
   Zeitlupe, Weltraum-Ort mit Riesen-Wassertropfen → Film zu Idee 40.
3. Abschluss: gehirn/tageslauf.md von stand.md trennen, alle Tests, E2E-Tageslauf, Commit + Push main.
4. Neuen Tageslauf 2×/Tag in die Sitzung „Rryum Tageslauf“ (session_01B8m6HQ9A8V3LCiVMnNwMCX) anlegen,
   alten pausierten Auftrag trig_01VhW13RAVFKEMk51r8xtGRw löschen, Wächter trig_01ACcVt8w6tg6Scct3oWex8C
   ausschalten, wenn alles fertig ist.
