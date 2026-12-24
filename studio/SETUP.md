# Einrichtung – zum Start brauchst du nichts

Der Autopilot macht jeden Tag allein ein neues Video für deinen Kanal „Rryum“: eine eigene Geschichte auf
Englisch über Götter und besondere Fähigkeiten – mit Plot-Twist, Erzählstimme, Animation, Geräuschen und
Untertiteln. Das läuft komplett in der Cloud. Dein Handy und dein PC dürfen dabei aus sein.

**So bekommst du die Videos:** Claude schickt dir jedes fertige Video in die Claude-App – mit den
Schritten für die YouTube-App und dem Titel und der Beschreibung zum Kopieren. Du speicherst das Video
und lädst es mit der YouTube-App hoch. Dafür musst du **nichts einrichten** und **nichts bezahlen**.

Alles hier unten ist **freiwillig**.

> **Schlüssel und Passwörter nie in den Chat** – auch nicht „nur zum Prüfen“. Sie kommen nur dorthin,
> wo die Anleitung es sagt. Doch passiert? Sag Claude Bescheid (ohne den Wert noch einmal zu schicken).

---

## A) Google verbinden (freiwillig, am besten zusammen mit Claude)

**Was es bringt:** Claude lädt die Videos dann selbst auf deinen Kanal hoch, sieht deine Zahlen (zum
Beispiel, wann die Leute weiterwischen) und findet Trends. So werden die nächsten Videos besser.

**Was du brauchst:** einen PC oder Laptop, das Google-Konto deines Kanals und etwa 30 Minuten.
**Keine Kreditkarte.**

**So geht es:** Schreib Claude **„Google verbinden“** (oder „Ich bin zuhause“). Claude geht die
Anleitung [GOOGLE-VERBINDEN.md](GOOGLE-VERBINDEN.md) mit dir durch – immer nur einen Klick auf einmal.
Nach jedem Teil schickst du einen Screenshot **ohne** Schlüssel. Zum Schluss startest du eine neue
Sitzung und schreibst **„Prüf meinen Google-Zugang“**.

Danach:
- Die Videos lädt Claude zuerst **privat** hoch. Du stellst sie in der App „YouTube Studio“ auf
  öffentlich – oder schreibst Claude **„Stell auf öffentlich“**, dann erscheinen sie gleich für alle.
- **„Für Kinder?“** entscheidest nur du (Erklärung: [FORMAT.md](FORMAT.md), Abschnitt 13). Sag es
  Claude einmal: **„Meine Videos sind für Kinder“** oder **„… nicht für Kinder“**.

## B) Eigenes Gameplay (freiwillig)

Die Videos brauchen kein Gameplay. Willst du trotzdem einmal Videos über deinem eigenen Roblox-Gameplay:

1. Spiel etwas Ruhiges (Parkour, Fahren, Bauen) und nimm den Bildschirm auf: 3–5 Videos, je 2–5 Minuten,
   deine Figur möglichst in der Bildmitte, Chat aus, keine fremden Namen oder privaten Dinge im Bild.
   Erlaubt sind MP4, MOV, MKV oder WEBM bis 2 GB.
2. Am PC auf github.com dein Repository `aloliolilil3-svg/youtube-agent-skill` öffnen → rechts
   „Releases“ → „Create a new release“ (bzw. „Draft a new release“).
3. Beim Tag `gameplay` eintippen und „Create new tag: gameplay on publish“ wählen, als Titel auch
   `gameplay`. Die Videos in das Feld „Attach binaries …“ ziehen, warten, bis alle hochgeladen sind, dann
   **„Publish release“** klicken (nicht „Save draft“).
4. Schreib Claude: **„Mach die Videos mit meinem Gameplay“**. Zurück zur Animation: **„Mach wieder
   Animation“**.

Achtung: Dein Repository ist **öffentlich** – jeder kann diese Videos sehen. Nur eigenes Gameplay.

## C) Eigene Szenen aus Roblox Studio (freiwillig)

Statt der Animation kann ein Video auch eine Szene zeigen, die du in Roblox Studio aufnimmst. Claude
Desktop baut die Szene mit dem Skill `roblox-szenen`, du nimmst sie nur auf. Kurz:

1. Schreib Claude **„Reservier Geschichte NNN für Studio“** (NNN = Nummer der Geschichte, z. B. 006).
2. Bau und nimm die Szene in Claude Desktop auf – die ganze Anleitung steht in
   [szenen/ANLEITUNG.md](szenen/ANLEITUNG.md).
3. Lade die Aufnahme als `NNN.mp4` in ein GitHub-Release **„szenen“** hoch (wie in B, Schritte 2–3, nur
   mit Tag und Titel `szenen`).
4. Doch keine Szene? Schreib **„Gib Geschichte NNN frei“** – dann wird sie wieder als Animation gemacht.

---

## So läuft es

- **Jeden Tag automatisch:** Der geplante Tageslauf startet zweimal am Tag in der Sitzung „Rryum
  Tageslauf“. Der zweite Start macht nur weiter, falls der erste unterbrochen wurde – es kommt höchstens
  ein Video pro Tag.
- **Sofort ein Video:** Schreib Claude **„Mach jetzt ein Video“**.
- **Eine bestimmte Idee zuerst:** **„Mach zuerst Idee 12“** (Nummer aus [ideen.md](ideen.md)). In
  `ideen.md` darfst du Ideen auch selbst nach oben schieben, streichen oder ändern.
- **Klappt etwas nicht,** sagt Claude es dir in einfachen Worten. Passiert es öfter, schreib in einer
  neuen Sitzung: **„Der Tageslauf klappt nicht“**.

**Gut zu wissen:** Schau dir jedes Video kurz an, bevor du es öffentlich stellst – du bist für deinen
Kanal verantwortlich. Füge in der YouTube-App keine Musik und keinen Sound hinzu. Und frag Claude
jederzeit, wenn dir etwas unklar ist.
