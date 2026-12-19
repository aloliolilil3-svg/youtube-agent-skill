# Arbeitsstand (Sicherung, nicht für main)

Dieser Zweig `arbeit/animation-wip` ist nur eine Sicherung des unfertigen Stands, damit nach einem
Nutzungslimit oder einem neuen Container direkt weitergearbeitet werden kann. Nicht nach main mergen,
ohne vorher alles zu prüfen (Tests, Geheimnis-Scan). Diese Datei gehört nicht nach main.

## Ziel (Wünsche des Besitzers)
- Animierte Klötzchen-Geschichten wie sein TikTok-Beispiel (eigene Figuren, Kamerafahrten, warmes
  Licht, Erzähler, Untertitel Wort für Wort), vollautomatisch in der Cloud, ohne Gameplay, ohne PC.
- Eigene, verrückte, lustige, kinderfreundliche Geschichten. Nichts kopieren.
- Erste Videos: 008 „Möbel-Haustier“, 009 „Schwerkraft-Dienstag“ (studio/stories/).
- Bis Google verbunden ist: Videos werden ihm übergeben (Claude-App), er lädt mit der YouTube-App hoch.
- Google verbinden macht er später ZUSAMMEN mit Claude („Ich bin zuhause“), Klick für Klick.

## Fertig
- Kostenlose Stimme: studio/tts.py + studio/piper_sprechen.py, Stimme de_DE-thorsten-medium (CC0),
  Standard ist kostenlos (config "stimme": "kostenlos"); Tests studio/tests/test_tts.py (52 ok).
- Regelbuch studio/FORMAT.md, Ideen studio/ideen.md (Idee 01 bis 23.12., Idee 07 28.–31.12.).
- Google-Anleitung (Seite: https://claude.ai/artifact/Jw7Ve3rpSXS72GYdeA2jwi), DATENSCHUTZ.md auf main.
- Roblox-Studio-Track (optional): studio/szenen/, skills/roblox-szenen/ (Abschlussprüfung noch offen).
- Animations-Kern studio/anim/ (35 Tests ok, Demo 000).

## In Arbeit (Stand dieser Sicherung)
- Workflow klotz-animation-2: Orte/Requisiten/Effekte + Figuren/Mimik/Animationen → Filme 008/009
  (Stimme + Zeiten + Drehbuch + Rendern + Ein-Wort-Untertitel nach scratch/filme/) → Prüfung.
- Workflow autopilot-integration: tts --zeiten, make_video --film --captions wort, queue.py
  (reihenfolge.json, "alt"), uebergabe.py, google_check.py, config, dann DAILY.md/CLAUDE.md/SETUP.md/
  READMEs/GOOGLE-VERBINDEN.md, dann Prüfung.

## Danach
1. Ende-zu-Ende-Test eines Tageslaufs (Übergabe-Modus) + Gesamtprüfung (auch Studio-Track-Doku).
2. dist/roblox-szenen.zip bauen (optional), alles prüfen, auf main committen und pushen.
3. 008/009 dem Besitzer schicken und mit studio/uebergabe.py als übergeben eintragen.
4. Neuen geplanten Auftrag anlegen, der in die Sitzung „Rryum Tageslauf“
   (session_01B8m6HQ9A8V3LCiVMnNwMCX, Repo + Push) feuert; alten Auftrag trig_01VhW13RAVFKEMk51r8xtGRw
   (pausiert) löschen.
