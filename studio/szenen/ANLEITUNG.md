# Eigene Szenen aus Roblox Studio – Anleitung

Statt Gameplay kann ein Video auch eine **eigene kleine Filmszene** zeigen, die genau zur Geschichte
passt. Claude baut sie für dich in Roblox Studio. Du drückst nur noch Play, nimmst den Bildschirm
auf und lädst die Datei hoch. Den Rest (Stimme, Untertitel, Upload auf YouTube) macht der Autopilot.

Das ist freiwillig. Ohne Szenen läuft alles wie bisher mit Gameplay.

**So läuft es ab:**
Einrichten (einmal, ca. 30 Minuten) → Claude baut die Szene (1–3 Stunden, du musst nicht die ganze
Zeit zuschauen) → du nimmst auf (2 Minuten) → du lädst hoch (5 Minuten) → der Autopilot macht das
Video.

---

## Teil 1 – Das brauchst du

1. Einen **PC mit Windows oder einen Mac** (kein Handy, kein Tablet).
2. Dein **Roblox-Konto**.
3. **Roblox Studio** in der neuesten Version (kostenlos: create.roblox.com → Studio herunterladen).
   Ist es schon installiert, aktualisiert es sich beim Start meist selbst.
4. **Claude Desktop** von **claude.ai/download**. Melde dich dort mit **demselben Claude-Konto** an,
   das du sonst benutzt.

## Teil 2 – Einrichten (nur einmal)

**Den Skill hochladen**

1. Lade die Datei **roblox-szenen.zip** herunter:
   https://github.com/aloliolilil3-svg/youtube-agent-skill/raw/main/dist/roblox-szenen.zip
   (oder auf GitHub im Ordner `dist/` die Datei öffnen und auf den Download-Knopf klicken).
2. Öffne **claude.ai → Einstellungen → Fähigkeiten (Capabilities) → Skills**.
3. Klicke **„Skill hochladen“** und wähle `roblox-szenen.zip`. Steht dort ein Schalter wie
   **„Code-Ausführung und Dateierstellung“**, schalte ihn ein.
4. Fertig – der Skill ist jetzt auch in Claude Desktop da.

**Den Ort anlegen**

5. Öffne Roblox Studio und melde dich an. Leg einen neuen Ort aus der Vorlage **Baseplate** an.
6. Oben **File** → **„Save to File As…“** → Name **Rryum-Studio** → speichern (zum Beispiel in
   Dokumente). Die Datei heißt dann `Rryum-Studio.rbxl`. Merk dir, wo sie liegt.
7. **Nie „Publish to Roblox“ klicken.** Der Ort bleibt nur auf deinem PC.

**Roblox Studio mit Claude Desktop verbinden**

8. Öffne oben in Studio den **Assistant**.
9. Klick dort auf **…** › **Manage MCP Servers**.
10. Schalte **Enable Studio as MCP server** ein.
11. Geh zu **Assistant Settings** › **MCP Servers**.
12. Klapp **Quick connect** auf und schalte **Claude Desktop** ein.
    (Steht Claude Desktop nicht in der Liste: Claude Desktop installieren, dann Roblox Studio neu
    starten.)
13. **Claude Desktop ganz beenden und neu öffnen.** (Windows: unten rechts in der Taskleiste
    Rechtsklick auf das Claude-Symbol → „Quit“ bzw. „Beenden“; Mac: Cmd + Q.)
14. Prüfen: In Studio unter **Assistant** → **…** › **Manage MCP Servers** steht bei **Enable Studio
    as MCP server** ein **grüner Punkt** mit der Zahl der verbundenen Programme (1). Dann passt es.

## Teil 3 – Claude die Szene bauen lassen

1. Öffne in Roblox Studio deinen Ort **Rryum-Studio** (File → „Open from File…“, falls er nicht
   schon offen ist).
2. Öffne Claude Desktop und starte einen **neuen Chat**.
3. Schreib: **„Bau die Szene für Geschichte 006“** (oder eine andere reservierte Nummer, siehe
   Teil 7).
4. Fragt Claude Desktop, ob es die Roblox-Werkzeuge benutzen darf: **erlauben** (am besten
   „Always allow“ bzw. „Immer erlauben“).
5. Jetzt arbeitet Claude: Es holt den Plan zur Geschichte, richtet beim ersten Mal den „Baukasten“
   ein (ein paar Minuten), baut die Orte, lässt die Figuren und Bewegungen erzeugen, stellt die
   Kameras auf, schreibt das Drehbuch, testet alles mit Play und Bildschirmfotos und speichert.
   Das dauert **etwa 1–3 Stunden**.

   **Den Baukasten richtet Claude selbst ein.** Fragt Roblox Studio dabei, ob es etwas von
   „raw.githubusercontent.com“ laden darf: auf **Allow** klicken. Klappt es trotzdem nicht, bittet
   Claude dich, eine Datei einzufügen. Das geht so:
   1. Öffne https://github.com/aloliolilil3-svg/youtube-agent-skill/blob/main/skills/roblox-szenen/Baukasten.rbxmx
      und klick oben rechts auf den Knopf zum Herunterladen (Pfeil nach unten).
   2. In Roblox Studio im **Explorer**: Rechtsklick auf **Workspace** → **„Insert from File…“** (kann
      etwas anders heißen, z. B. „Aus Datei einfügen…“).
   3. Die Datei **Baukasten.rbxmx** aus deinem Download-Ordner wählen → **Öffnen**.
   4. Claude im Chat **„fertig“** schreiben. Den Rest macht Claude.
6. **Während Claude arbeitet:** nicht in Studio herumklicken und Studio nicht schließen. Du kannst
   nebenbei etwas anderes machen. Fragt Claude dich etwas, antworte kurz.
7. Hört Claude mittendrin auf (zum Beispiel weil das Limit erreicht ist): später einen **neuen Chat**
   starten und schreiben: **„Mach mit der Szene für Geschichte 006 weiter“**. Claude speichert
   zwischendurch, es geht nichts verloren.
8. **Eigener Avatar?** Willst du deinen eigenen Roblox-Avatar in der Szene, sag es Claude. Es braucht
   dafür nur deine **Roblox-Nutzer-ID** (die Zahl in deinem Profil-Link
   `roblox.com/users/ZAHL/profile`) – **nie dein Passwort**. Denk dran: Dein Avatar ist dann im
   öffentlichen Video zu sehen.
9. Wenn Claude fertig ist, erklärt es dir das Aufnehmen. Hier steht es auch:

## Teil 4 – Aufnehmen

Beim Play läuft immer die Szene, die Claude zuletzt eingestellt hat. Hast du mehrere Szenen gebaut,
schreib Claude vorher: **„Stell die Szene für Geschichte 001 für die Aufnahme ein“**.

**Windows**

1. Studio mit dem Ort Rryum-Studio offen lassen und das Fenster groß machen (maximieren).
2. Seitenfenster wie **Explorer**, **Properties** und **Output** mit ihrem **X** schließen, damit das
   Bild groß wird (später oben über **View** wieder öffnen).
3. Andere Fenster zu, „Nicht stören“ an – keine Nachrichten sollen aufploppen.
4. Einmal ins Studio-Fenster klicken. **Windows-Taste + Alt + R** – die Aufnahme startet.
5. **Erst jetzt F5** drücken (Play).
6. Das Bild wird zuerst **pink** – das muss so sein! Dann läuft die Szene von allein. Nichts anfassen.
7. Am Ende kommt wieder pink und dann schwarz mit **„FERTIG – Aufnahme stoppen“**.
8. **Jetzt erst** die Aufnahme stoppen: wieder **Windows-Taste + Alt + R**.
9. Play beenden: oben auf **Stop** (oder Umschalt + F5).
10. Die Datei liegt in **Videos → Aufnahmen** (englisch: Captures). Umbenennen in **006.mp4** (nur die
    Nummer der Geschichte).

**Mac**

1. Wie oben Punkt 1–3.
2. **Cmd + Shift + 5** → **„Gesamten Bildschirm aufnehmen“** → **„Aufnehmen“**.
3. **Erst jetzt** in Studio auf **Play** klicken.
4. Pink am Anfang ist richtig. Nichts anfassen, bis **„FERTIG – Aufnahme stoppen“** kommt.
5. Aufnahme stoppen: oben in der Menüleiste auf das **Stopp-Symbol**. Dann in Studio **Stop**.
6. Die Datei liegt auf dem Schreibtisch. Umbenennen in **006.mov** – das geht genauso gut.

**Wichtig:** Die pinken Bilder am Anfang und am Ende müssen **in der Aufnahme** sein. Daran erkennt
das Programm, wo die Szene anfängt und aufhört. Ton ist egal, er wird nicht benutzt.

## Teil 5 – Hochladen

**Beim ersten Mal**

1. Öffne am PC **github.com**, melde dich an und öffne dein Repository
   `aloliolilil3-svg/youtube-agent-skill`.
2. Rechts bei **„Releases“** auf **„Create a new release“** klicken (gibt es schon Releases:
   **„Releases“** → **„Draft a new release“**).
3. Beim Tag-Feld (**„Choose a tag“**) `szenen` eintippen und **„Create new tag: szenen on publish“**
   wählen.
4. Als Titel (**„Release title“**) `szenen` eintragen.
5. Deine Datei (z. B. `006.mp4`) in das Feld **„Attach binaries by dropping them here or selecting
   them“** ziehen. Warten, bis sie fertig hochgeladen ist.
6. **„Publish release“** klicken – **nicht** „Save draft“.

Abkürzung für 2–4: Dieser Link öffnet das Formular, Tag und Titel `szenen` sind schon eingetragen:
https://github.com/aloliolilil3-svg/youtube-agent-skill/releases/new?tag=szenen&title=szenen

**Später (weitere Szenen)**

1. Auf GitHub **Releases** → **szenen** öffnen → **Stift-Symbol** (Edit). Direkt geht es hier:
   https://github.com/aloliolilil3-svg/youtube-agent-skill/releases/edit/szenen
2. Die neue Datei hineinziehen → **„Update release“**.

**Neu aufnehmen** (z. B. weil der Tagesbericht ein Problem meldet): im Release **szenen** →
**Stift-Symbol** → bei der alten Datei auf den **Mülleimer** → neue Datei mit demselben Namen
hineinziehen → **„Update release“**. Pro Geschichte immer nur **eine** Datei.

## Teil 6 – Was dann passiert

Beim nächsten Tageslauf holt der Autopilot deine Aufnahme, schneidet die Szene zwischen den pinken
Bildern heraus, macht sie hochkant und legt Stimme, Untertitel und den Text oben darüber. Geschichten
mit Aufnahme kommen zuerst dran (höchstens ein Video pro Tag). Passt etwas nicht, lädt er nichts
hoch und schreibt dir im Tagesbericht, was du tun sollst – meistens: neu aufnehmen.

## Teil 7 – Welche Geschichten? (reservieren und freigeben)

Eine Szene lohnt sich nur für eine Geschichte, die für Studio **reserviert** ist. Sonst lädt der
Autopilot sie vielleicht vorher mit Gameplay hoch.

- **Gerade reserviert: Geschichte 001 und 006.** Damit kannst du direkt anfangen.
- **Eine andere Geschichte reservieren** (nur eine, die noch nicht veröffentlicht ist): Schreib
  Claude in einer Sitzung im Repository – in der Umgebung **„youtube-agent-skill“**, dort wo auch der
  Tageslauf läuft, **nicht** in Claude Desktop: **„Reservier Geschichte NNN für Studio“**
  (NNN = Nummer, z. B. 007).
- **Doch keine Szene?** Schreib dort: **„Gib Geschichte NNN frei“**. Dann kommt sie wieder ganz normal
  mit Gameplay.

Zu jeder Geschichte gibt es einen Plan für die Szene: hier im Ordner `studio/szenen/` (z. B.
`006-lift-stecken.md`). Den liest Claude selbst – du musst ihn nicht verstehen.

## Teil 8 – Sicherheit

- **Verbinde nur Claude Desktop mit Roblox Studio.** Programme, die mit Studio verbunden sind, können
  jeden Ort lesen und ändern, den du in Studio öffnen kannst – nicht nur den offenen.
- **Gib nie ein Passwort weiter** – nicht Roblox, nicht GitHub, nicht Google. Claude braucht keins.
- **Mach den Ort nie öffentlich** und klick nie „Publish to Roblox“.
- **Dein Repository ist öffentlich:** Jeder kann deine Aufnahmen sehen. Achte darauf, dass nichts
  Privates auf dem Bildschirm ist (Nachrichten, Chats, Namen, andere Fenster).

## Teil 9 – Wenn etwas nicht klappt

- **Kein grüner Punkt / Claude sagt, es sieht Roblox Studio nicht:** Roblox Studio und Claude Desktop
  **beide** ganz schließen und neu öffnen. Prüfen, dass **Enable Studio as MCP server** an ist und bei
  **Quick connect** Claude Desktop eingeschaltet ist. Dann einen neuen Chat starten.
- **Claude sagt, die Roblox-Werkzeuge fehlen:** Studio muss offen sein. Sonst wie eben: beide neu
  starten. Hilft das nicht: Roblox Studio und Claude Desktop auf die neueste Version bringen und
  Teil 2, Punkte 8–14, noch einmal machen.
- **Pink fehlt in der Aufnahme:** Du hast zu spät aufgenommen. Immer zuerst die Aufnahme starten,
  dann Play. Und erst nach „FERTIG“ stoppen.
- **Im Bild steht „TESTMODUS“ oder ein dunkelrotes „FEHLER“:** nicht hochladen. Sag es Claude im
  Chat (z. B. „Beim Play steht TESTMODUS im Bild“). Claude repariert das, dann neu aufnehmen.
- **Das fertige Video sieht falsch geschnitten aus** (Teile von Studio zu sehen, Bild zu klein oder
  verschoben): Studio-Fenster maximieren, nichts darüber, während der Aufnahme nichts am Fenster
  ändern, Mauszeiger nicht bewegen. Neu aufnehmen und die alte Datei im Release ersetzen (Teil 5).
- **Windows + Alt + R tut nichts:** Einstellungen → Spielen → **Xbox Game Bar** einschalten und
  vorher einmal ins Studio-Fenster klicken.
- **Der Tagesbericht meldet ein Problem mit deiner Szene:** Schreib Claude Desktop, was dort steht
  (z. B. „Szene passt nicht zur Stimme“) – Claude sagt dir, ob neu aufnehmen reicht oder ob es
  vorher etwas an der Szene ändert.
