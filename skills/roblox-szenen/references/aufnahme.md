# Aufnehmen und hochladen

> Für Claude. Gib dem Nutzer die Schritte in sehr einfachem Deutsch, nummeriert, nur für sein
> Gerät (Windows oder Mac – fragen, wenn unklar), mit der echten Nummer statt NNN (z. B. 006).
> Dieselben Schritte stehen für ihn in `studio/szenen/ANLEITUNG.md`, Teil 4 und 5.

## Vorher (du)

- Szene getestet (SKILL.md, Schritt 5), `W.aufraeumen()` ausgeführt: kein Testmodus (`TestHalt`,
  `TestLinien`), keine Vorschau.
- `AktiveSzene` = `"NNN"`, Play gestoppt, Studio im Bearbeiten-Modus, `save_place` gemacht.
- Länge der Szene kennen (Endklappe bei … s), damit du sagen kannst, wie lange die Aufnahme dauert:
  etwa 5 s Vorlauf + Länge + 3 s.

## Text für den Nutzer – Windows

**Szene aufnehmen**

1. Roblox Studio mit dem Ort Rryum-Studio offen lassen. Das Studio-Fenster groß machen (maximieren).
2. Seitenfenster schließen, damit das Bild groß wird: rechts und unten die Fenster wie
   **Explorer**, **Properties** und **Output** mit ihrem **X** schließen. (Du kannst sie später oben
   über den Reiter **View** wieder öffnen.)
3. Alles andere zu: keine anderen Fenster über Studio. Am besten „Nicht stören“ einschalten, damit
   keine Nachrichten aufploppen.
4. Einmal in das Studio-Fenster klicken. Dann **Windows-Taste + Alt + R** drücken – die Aufnahme
   startet (Xbox Game Bar, ein kleiner Zähler erscheint). Fragt Windows, ob das ein Spiel ist:
   bestätigen.
5. **Erst jetzt Play:** **F5** drücken (oder oben auf **Play**).
6. Das Bild wird zuerst **pink** – das muss so sein, nicht abbrechen. Danach läuft die Szene von
   allein. Maus und Tastatur nicht anfassen.
7. Am Ende kommt noch einmal pink und dann ein schwarzes Bild mit **„FERTIG – Aufnahme stoppen“**.
8. **Jetzt** die Aufnahme stoppen: wieder **Windows-Taste + Alt + R**.
9. Play beenden: oben auf **Stop** (rotes Quadrat) oder **Umschalt + F5**.
10. Die Datei liegt im Ordner **Videos → Aufnahmen** (englisch: Videos → Captures). Benenne sie um in
    **NNN.mp4** – nur die Nummer, z. B. `006.mp4`.

## Text für den Nutzer – Mac

**Szene aufnehmen**

1. Roblox Studio mit dem Ort Rryum-Studio offen lassen. Das Studio-Fenster groß machen.
2. Seitenfenster wie **Explorer**, **Properties** und **Output** mit ihrem **X** schließen (später
   oben über **View** wieder öffnen).
3. Andere Fenster schließen; „Nicht stören“ einschalten.
4. **Cmd + Shift + 5** drücken → unten **„Gesamten Bildschirm aufnehmen“** wählen → **„Aufnehmen“**.
5. **Erst jetzt Play:** in Studio oben auf **Play** klicken (oder **fn + F5**).
6. Das Bild wird zuerst **pink** – das muss so sein. Danach läuft die Szene von allein. Maus und
   Tastatur nicht anfassen.
7. Am Ende kommt noch einmal pink und dann ein schwarzes Bild mit **„FERTIG – Aufnahme stoppen“**.
8. **Jetzt** die Aufnahme stoppen: oben in der Menüleiste auf das **Stopp-Symbol** klicken (oder
   **Cmd + Ctrl + Esc**).
9. Play beenden: in Studio oben auf **Stop**.
10. Die Datei liegt auf dem Schreibtisch („Bildschirmaufnahme …“, Endung `.mov`). Benenne sie um in
    **NNN.mov**, z. B. `006.mov` – das geht genauso gut wie `.mp4`.

## Text für den Nutzer – Hochladen zu GitHub

**Beim ersten Mal (Release „szenen“ anlegen)**

1. Öffne am PC **github.com**, melde dich an und öffne dein Repository
   `aloliolilil3-svg/youtube-agent-skill`.
2. Rechts bei **„Releases“** auf **„Create a new release“** klicken (gibt es schon Releases:
   **„Releases“** → **„Draft a new release“**).
3. Beim Tag-Feld (**„Choose a tag“** bzw. **„Tag“**) `szenen` eintippen und **„Create new tag:
   szenen on publish“** wählen.
4. Als Titel (**„Release title“**) `szenen` eintragen.
5. Deine Datei (z. B. `006.mp4`) in das Feld **„Attach binaries by dropping them here or selecting
   them“** ziehen. Warten, bis sie fertig hochgeladen ist.
6. **„Publish release“** klicken – **nicht** „Save draft“. Einen Entwurf findet der Autopilot nicht.

Abkürzung für 2–4: dieser Link öffnet das Formular mit Tag und Titel `szenen` schon eingetragen –
https://github.com/aloliolilil3-svg/youtube-agent-skill/releases/new?tag=szenen&title=szenen

**Später (weitere Szenen)**

1. Auf GitHub **Releases** → **szenen** öffnen.
2. Auf das **Stift-Symbol** (Edit) klicken. (Direkt: https://github.com/aloliolilil3-svg/youtube-agent-skill/releases/edit/szenen)
3. Die neue Datei hineinziehen, warten, dann **„Update release“**.

**Eine Szene neu aufnehmen**

1. Release **szenen** → **Stift-Symbol** (Edit).
2. Bei der alten Datei (z. B. `006.mp4`) auf das **Mülleimer-Symbol** klicken.
3. Die neue Datei mit demselben Namen hineinziehen → **„Update release“**.

Pro Geschichte nur **eine** Datei im Release (nicht `006.mp4` und `006.mov` gleichzeitig).

**Wichtig:** Dein Repository ist **öffentlich** – jeder kann die Aufnahme sehen und herunterladen.
Nichts Privates auf dem Bildschirm: keine Nachrichten, Chats, Namen oder anderen Fenster.

## Was danach passiert

Der nächste Tageslauf des Autopiloten holt das Release „szenen“, findet die Datei über die Nummer
und macht daraus das Video: Er schneidet die Szene zwischen den pinken Klappen heraus, nimmt die
9:16-Mitte, passt das Tempo leicht an die Stimme an (0,75- bis 1,33-fach) und legt Stimme,
Untertitel und Hook-Text darüber. Geschichten mit Aufnahme kommen vor allen anderen dran (höchstens
ein Video pro Tag). Passt etwas nicht, lädt er nichts hoch und schreibt im Tagesbericht, was zu
tun ist.

## Wenn etwas nicht klappt (für deine Antworten)

| Problem | Lösung |
|---|---|
| Kein Pink am Anfang der Aufnahme | Aufnahme zu spät gestartet → erst Aufnahme, dann Play. |
| Aufnahme endet vor „FERTIG“ | Erst stoppen, wenn „FERTIG – Aufnahme stoppen“ zu sehen ist. |
| „TESTMODUS“ steht im Bild | Nicht hochladen. Du machst `W.aufraeumen()` und `save_place`; dann neu aufnehmen. |
| Dunkelrotes Bild „FEHLER – nicht aufnehmen“ | Nicht hochladen; Fehler beheben (baukasten.md 2.6), testen, neu aufnehmen. |
| Windows + Alt + R tut nichts | Einstellungen → Spielen → Xbox Game Bar einschalten; vorher ins Studio-Fenster klicken. Notfalls das kostenlose Programm OBS Studio. |
| Aufnahme ist schwarz oder zeigt ein anderes Fenster | Vor Windows + Alt + R ins Studio-Fenster klicken; Studio nicht minimieren. |
| Video ruckelt | Andere Programme schließen; du machst die Szene leichter (weniger Partikel, Schatten, kleinere Sets – 2.5). |
| Fenster während der Aufnahme verschoben oder verkleinert | Neu aufnehmen; während der Aufnahme nichts am Fenster ändern. |
| Tagesbericht: „Startklappe nicht gefunden“ / „Studio-Bild nicht erkannt“ | Neu aufnehmen: Aufnahme vor Play, Studio groß, nichts darüber; alte Datei im Release ersetzen. |
| Tagesbericht: „Szene passt nicht zur Stimme“ | Du passt Zeiten bzw. `laenge` an den Plan an, testest, dann neu aufnehmen und ersetzen. |
| Mehrere Durchläufe in einer Datei | Geht zur Not (es zählt der erste vollständige), besser: pro Datei genau ein Durchlauf. |
| Kein Ton in der Aufnahme | Richtig so – Ton wird nicht benutzt. |
