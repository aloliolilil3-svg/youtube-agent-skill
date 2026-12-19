# Einrichtung – einmal machen, dann läuft der Autopilot

Danach macht Claude jeden Tag allein: Trends anschauen → eigene Geschichte schreiben →
Stimme → Video schneiden → auf deinen Kanal „Rryum“ hochladen.

**Zeit:** etwa eine Stunde, einmalig.
**Du brauchst:** einen PC oder Laptop (die Google-Seiten gehen am Handy schlecht), das
Google-Konto deines Kanals, dein GitHub-Konto und eine Zahlungsmethode (z. B. Kreditkarte)
für Google Cloud.

> **Wichtig:** Schlüssel und Passwörter schreibst du **nie in den Chat** – auch nicht „nur
> zum Prüfen“. Sie kommen nur in Abschnitt H in die Einstellungen. Bis dahin bewahrst du sie
> in einem Passwort-Manager oder einer Notiz nur auf deinem Gerät auf (nicht in WhatsApp,
> Discord oder per E-Mail).

Google und GitHub ändern ab und zu die Namen ihrer Knöpfe. Heißt etwas leicht anders, nimm
das Ähnlichste. Englische Begriffe stehen in Klammern. Wenn du feststeckst: Sag Claude, bei
welchem Abschnitt und welcher Nummer du bist und was du siehst (Screenshot nur ohne
Schlüssel).

Am Ende hast du diese 4 Werte:

| Name | bekommst du in |
|---|---|
| `GOOGLE_API_KEY` | D |
| `YT_CLIENT_ID` | F |
| `YT_CLIENT_SECRET` | F |
| `YT_REFRESH_TOKEN` | G |

---

## A) Gameplay aufnehmen und als GitHub-Release „gameplay“ hochladen

**Aufnehmen**

1. Spiel in Roblox etwas Ruhiges, z. B. Parkour (Obby), Fahren oder Bauen. Kein hektisches
   Kampfspiel – die Untertitel müssen gut lesbar bleiben.
2. Nimm den Bildschirm auf:
   - **Windows-PC:** Windows-Taste + Alt + R startet und stoppt die Aufnahme (Xbox Game Bar).
     Die Videos liegen danach im Ordner Videos → Aufnahmen (Captures). Alternative: das
     kostenlose Programm OBS Studio.
   - **iPhone:** Kontrollzentrum → Bildschirmaufnahme. Fehlt der Knopf, füge ihn hinzu – je
     nach iOS-Version im Kontrollzentrum selbst über „+“ oder unter Einstellungen →
     Kontrollzentrum.
   - **Android:** Schnelleinstellungen → Bildschirmaufnahme (heißt je nach Handy etwas anders).
3. Nimm 3–5 Videos auf, jedes 2–5 Minuten lang. Das Programm schneidet die **Bildmitte** ins
   Hochformat – halte deine Figur möglichst in der Mitte.
4. Chat ausblenden. Keine fremden Namen, Gesichter oder persönlichen Daten im Bild. Der Ton
   ist egal, er wird stumm geschaltet.
5. Erlaubte Dateien: MP4, MOV, MKV oder WEBM, höchstens 2 GB pro Datei.

**Bei GitHub hochladen**

6. Öffne am PC github.com, melde dich an und öffne dein Repository
   `aloliolilil3-svg/youtube-agent-skill`.
7. Rechts bei „Releases“ auf „Create a new release“ klicken (gibt es schon Releases:
   „Releases“ → „Draft a new release“).
8. Beim Tag-Feld („Choose a tag“ bzw. „Tag“) `gameplay` eintippen und „Create new tag:
   gameplay on publish“ wählen.
9. Als Titel („Release title“) `gameplay` eintragen.
10. Zieh deine Videodateien in das Feld „Attach binaries by dropping them here or selecting
    them“. Warte, bis alle fertig hochgeladen sind.
11. Klick **„Publish release“** – nicht „Save draft“. Einen Entwurf findet der Autopilot nicht.

Achtung: Dein Repository ist **öffentlich** – jeder kann diese Videos sehen und
herunterladen. Lade nur eigenes Gameplay ohne private Dinge hoch.
Später mehr Gameplay: Release „gameplay“ öffnen → Stift-Symbol (Edit) → weitere Dateien
hineinziehen → „Update release“.
Eigene Szenen aus Roblox Studio statt Gameplay sind freiwillig – siehe K.

## B) Google-Cloud-Projekt anlegen und Abrechnung aktivieren

1. Öffne **console.cloud.google.com** und melde dich mit deinem Google-Konto an (am
   einfachsten mit dem Konto, dem der Kanal gehört). Bestätige die Nutzungsbedingungen.
2. Oben auf die Projektauswahl klicken → „Neues Projekt“ → Name z. B. `rryum-autopilot` →
   „Erstellen“. Prüfe danach oben, dass dieses Projekt ausgewählt ist – alle folgenden
   Schritte machst du darin.
3. Menü ☰ → „Abrechnung“ (Billing) → ein Rechnungskonto erstellen oder verknüpfen und eine
   Zahlungsmethode eingeben.
   **Warum:** Die Computerstimme (Text-to-Speech) funktioniert nur mit aktivierter
   Abrechnung. Bei unserer Menge – eine kurze Geschichte pro Tag – bleibst du normalerweise
   im kostenlosen Monatskontingent; die aktuellen Preise findest du bei Google unter
   „Text-to-Speech Preise“ (Pricing). Die YouTube-API kostet nichts, sie hat nur ein
   Tageskontingent.
4. Empfohlen: Unter „Abrechnung“ → „Budgets und Benachrichtigungen“ (Budgets & alerts) ein
   Budget anlegen, z. B. 5 €, mit E-Mail-Warnung. Ein Budget **warnt nur** – es stoppt keine
   Kosten automatisch.

## C) Die zwei APIs aktivieren

1. Menü ☰ → „APIs & Dienste“ (APIs & Services) → „Bibliothek“ (Library).
2. Suche **Cloud Text-to-Speech API** → anklicken → „Aktivieren“ (Enable).
3. Zurück zur Bibliothek, suche **YouTube Data API v3** → anklicken → „Aktivieren“.

## D) API-Schlüssel erstellen und einschränken → `GOOGLE_API_KEY`

1. „APIs & Dienste“ → „Anmeldedaten“ (Credentials) → oben „+ Anmeldedaten erstellen“ →
   „API-Schlüssel“ (API key).
2. Öffne den neuen Schlüssel zum Bearbeiten (Name oder Stift-Symbol anklicken). Name z. B.
   `autopilot`.
3. Anwendungseinschränkungen (Application restrictions): **Keine** – der Autopilot läuft auf
   wechselnden Cloud-Servern.
4. API-Einschränkungen: „Schlüssel einschränken“ → in der Liste genau **Cloud Text-to-Speech
   API** und **YouTube Data API v3** anhaken → „Speichern“.
5. „Schlüssel anzeigen“ und kopieren → das ist `GOOGLE_API_KEY`. Bis die Einschränkung
   wirkt, kann es ein paar Minuten dauern.

## E) OAuth-Zustimmungsbildschirm einrichten

Damit darf deine eigene „App“ – der Autopilot – Videos auf deinen Kanal hochladen.

1. „APIs & Dienste“ → „OAuth-Zustimmungsbildschirm“ (OAuth consent screen). In der neueren
   Ansicht heißt dieser Bereich „Google Auth Platform“; steht dort „Jetzt starten“ (Get
   started), klick darauf.
2. App-Informationen: App-Name z. B. `Rryum Autopilot`, Nutzer-Support-E-Mail: deine E-Mail.
3. Zielgruppe bzw. Nutzertyp (Audience / User type): **„Extern“** (External).
4. Kontaktdaten: deine E-Mail. Richtlinie bestätigen → „Erstellen“ bzw. „Speichern“.
5. **Bereiche** (Scopes) – in der neueren Ansicht unter „Datenzugriff“ (Data access):
   „Bereiche hinzufügen oder entfernen“ (Add or remove scopes). Füge genau diese zwei hinzu
   (in der Liste suchen oder unten bei „Bereiche manuell hinzufügen“ einfügen):

   ```
   https://www.googleapis.com/auth/youtube.upload
   https://www.googleapis.com/auth/youtube.readonly
   ```

   → „Aktualisieren“ → „Speichern“.
6. **Testnutzer** – in der neueren Ansicht unter „Zielgruppe“ (Audience): „Nutzer
   hinzufügen“ (Add users) → die E-Mail-Adresse des Google-Kontos deines Kanals → „Speichern“.
7. **App veröffentlichen** – ebenfalls unter „Zielgruppe“: beim Status „Test“ auf „App
   veröffentlichen“ (Publish app) klicken und bestätigen. Danach steht dort **„In
   Produktion“** (In production).
   **Warum:** Im Status „Test“ läuft der Refresh-Token aus G nach 7 Tagen ab – dann würde der
   Autopilot jede Woche stehen bleiben. Google weist eventuell darauf hin, dass die App
   überprüft werden müsste: Für die Nutzung mit deinem eigenen Konto musst du keine
   Überprüfung einreichen.
8. **Normal und erwartet:** Wenn du dich in G anmeldest, zeigt Google **„Google hat diese App
   nicht überprüft“**. Das kommt, weil es deine eigene, nicht von Google geprüfte App ist.
   Klick auf „Erweitert“ und dann auf den Link mit deinem App-Namen und „(unsicher)“. Mach
   das nur bei deiner eigenen App!

## F) OAuth-Client-ID erstellen → `YT_CLIENT_ID` und `YT_CLIENT_SECRET`

1. „APIs & Dienste“ → „Anmeldedaten“ → „+ Anmeldedaten erstellen“ → „OAuth-Client-ID“. (In
   der neueren Ansicht: Google Auth Platform → „Clients“ → „Client erstellen“.)
2. Anwendungstyp (Application type): **„Webanwendung“** (Web application). Name z. B.
   `autopilot`.
3. Bei „Autorisierte Weiterleitungs-URIs“ (Authorized redirect URIs) → „URI hinzufügen“ →
   genau diese Adresse eintragen, ohne `/` am Ende:

   ```
   https://developers.google.com/oauthplayground
   ```

4. „Erstellen“. Kopiere sofort die **Client-ID** (→ `YT_CLIENT_ID`) und den
   **Clientschlüssel** (Client secret → `YT_CLIENT_SECRET`). Google zeigt das Secret eventuell
   nur dieses eine Mal ganz an; ist es weg, beim Client einfach ein neues Secret hinzufügen.
5. Bis die neue Weiterleitungs-Adresse wirkt, kann es ein paar Minuten dauern, manchmal länger.

## G) Refresh-Token holen (OAuth 2.0 Playground) → `YT_REFRESH_TOKEN`

1. Öffne am PC **https://developers.google.com/oauthplayground**
2. Oben rechts auf das **Zahnrad** (OAuth 2.0 configuration) → Haken bei **„Use your own OAuth
   credentials“** → bei „OAuth Client ID“ und „OAuth Client secret“ deine Werte aus F
   einfügen. „Access type“ muss auf „Offline“ stehen. Zahnrad-Fenster schließen.
3. Links bei „Step 1 – Select & authorize APIs“ unten in das Feld „Input your own scopes“
   diese zwei Adressen eintippen, mit einem Leerzeichen dazwischen:

   ```
   https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly
   ```

4. **„Authorize APIs“** klicken → mit dem Google-Konto anmelden, dem der Kanal gehört → wenn
   gefragt, den Kanal **Rryum** auswählen.
5. Bei „Google hat diese App nicht überprüft“: „Erweitert“ → Link mit deinem App-Namen und
   „(unsicher)“ (siehe E8). Bei den Berechtigungen alle Haken setzen → „Weiter“ bzw.
   „Zulassen“.
6. Zurück im Playground bei „Step 2“ auf **„Exchange authorization code for tokens“**
   klicken.
7. Kopiere den Wert bei **„Refresh token“** → das ist `YT_REFRESH_TOKEN`. (Den „Access
   token“ brauchst du nicht.)

Probleme?
- „redirect_uri_mismatch“ → die Adresse aus F3 stimmt nicht genau oder wirkt noch nicht:
  prüfen, ein paar Minuten warten, nochmal.
- „access_denied“ oder „Zugriff blockiert“ → die App steht noch auf „Test“ und deine E-Mail
  ist kein Testnutzer → E6 und E7.
- Kein Refresh-Token zu sehen → Öffne myaccount.google.com/permissions (Google-Konto →
  Drittanbieter-Apps), entferne dort den Zugriff deiner App und wiederhole G ab Schritt 4.

## H) Die 4 Werte in Claude eintragen

1. Öffne in Claude (claude.ai/code oder die Claude-App) eine Sitzung für dieses Repository.
2. Oben in der Titelleiste der Sitzung auf das **Umgebungs-Menü** klicken (Umgebung
   **„youtube-agent-skill“**) → **„Bearbeiten“** (Edit).
3. Bei **„Umgebungsvariablen“** (Environment variables) diese vier Zeilen eintragen – je Zeile
   `NAME=Wert`, ohne Leerzeichen und ohne Anführungszeichen:

   ```
   GOOGLE_API_KEY=dein-Wert-aus-D
   YT_CLIENT_ID=dein-Wert-aus-F
   YT_CLIENT_SECRET=dein-Wert-aus-F
   YT_REFRESH_TOKEN=dein-Wert-aus-G
   ```

4. Speichern. Die Werte gelten **ab der nächsten neuen Sitzung**.

Wichtig:
- **Nie in den Chat schreiben.** Claude prüft selbst, ob die Werte da sind, ohne sie anzuzeigen.
- Als Umgebungsvariablen eintragen, nicht als „Netzwerk-Geheimnis“ (Network secret) – die
  Skripte lesen genau diese vier Namen.
- Umgebungsvariablen können **alle Sitzungen dieser Umgebung lesen**, auch Befehle, die
  darin laufen. Darum: nur deine eigene, persönliche Umgebung „youtube-agent-skill“
  benutzen, sie mit niemandem teilen und darin keine fremden Repositories öffnen.
- Ist ein Wert doch irgendwo gelandet (Chat, GitHub, Screenshot): sofort ersetzen –
  API-Schlüssel löschen und neu erstellen (D), beim OAuth-Client ein neues Secret anlegen und
  das alte löschen (F), unter myaccount.google.com/permissions den Zugriff der App entfernen
  und G wiederholen – dann hier die neuen Werte eintragen.

## I) Optional: Audit für öffentliche Uploads

1. **So ist es eingestellt:** Der Autopilot lädt jedes Video als **privat** hoch
   (`"privacy": "private"` in `studio/config.json`). Du veröffentlichst es selbst mit ein
   paar Fingertipps: YouTube-Studio-App → Inhalte → Video antippen → Bearbeiten →
   Sichtbarkeit → Öffentlich → Speichern.
2. **Hintergrund:** Seit Juli 2020 sperrt YouTube Videos, die über ein nicht geprüftes
   API-Projekt hochgeladen werden, auf „privat“. Ein so gesperrtes Video kannst du **nicht**
   selbst auf öffentlich stellen. Laut dem Änderungsprotokoll der YouTube Data API (Eintrag
   vom 2. November 2026) und mehreren Berichten gilt diese Sperre inzwischen nicht mehr –
   die Google-Seite selbst konnten wir aber nicht öffnen. Sicher weißt du es erst nach
   deinem ersten Video.
3. **Test beim ersten Video:** Lässt sich die Sichtbarkeit auf „Öffentlich“ stellen?
   - **Ja** → alles gut. Sollen Videos künftig direkt öffentlich erscheinen, sag Claude:
     „Stell privacy in studio/config.json auf public.“
   - **Nein** (das Video ist als gesperrt markiert) → Audit beantragen: Google-Formular
     **„YouTube API Services – Audit and Quota Extension Form“**
     (support.google.com/youtube/contact/yt_api_form). Beschreibe dort ehrlich: eigenes
     Projekt, lädt nur eigene Videos auf den eigenen Kanal hoch. Die Prüfung kann mehrere
     Wochen dauern. Bis dahin: das gesperrte Video in YouTube Studio am PC herunterladen
     (⋮ → Herunterladen), selbst über die YouTube-App neu hochladen und das gesperrte löschen
     – oder Claude bitten, den Autopilot bis zum Audit zu pausieren.

## J) Wichtige Regeln

1. **Abwechslung statt Masse:** YouTube zahlt im Partnerprogramm (Monetarisierung) kein Geld
   für massenhaft produzierte oder sich ständig wiederholende Videos. Deshalb schreibt der
   Autopilot jeden Tag eine neue, eigene Geschichte und wechselt die Formate. Was später
   zusätzlich hilft: deine eigene Stimme statt der Computerstimme, eigene Ideen, Antworten
   auf Kommentare.
2. **Eigenes Roblox-Gameplay ist in Ordnung.** Fremde Videos lädst du nie hoch – auch keine
   Ausschnitte. Der Autopilot liest von fremden Videos nur Titel, Zahlen und Kommentare, um
   Trends zu erkennen, und schreibt immer eigene Geschichten.
3. **Keine fremde Musik** (Urheberrecht). Wenn Musik, dann nur aus der Audio-Mediathek in
   YouTube Studio.
4. **„Speziell für Kinder“:** Der Autopilot meldet die Videos als „nicht speziell für Kinder“
   (`"made_for_kids": false` in `studio/config.json`). Ob das stimmt, musst du selbst ehrlich
   entscheiden – das ist eine rechtliche Angabe. Richten sich deine Videos vor allem an
   Kinder, stell es in YouTube Studio bei „Zielgruppe“ um und bitte Claude:
   „Setz `made_for_kids` in `studio/config.json` auf `true`.“
5. **Schau dir jedes Video kurz an**, bevor du es öffentlich stellst. Du bist für deinen
   Kanal verantwortlich.

## K) Optional: Eigene Szenen aus Roblox Studio

Statt Gameplay kann ein Video eine eigene, zur Geschichte gebaute Szene aus Roblox Studio
zeigen. Das ist freiwillig – ohne Szenen läuft alles wie bisher mit Gameplay (A). Die ganze
Anleitung steht in `studio/szenen/ANLEITUNG.md`; kurz:

1. Schreib Claude in einer Sitzung in der Umgebung „youtube-agent-skill“ (dort, wo auch der
   Tageslauf läuft – nicht im Chat, der mit Roblox Studio verbunden ist): **„Reservier
   Geschichte NNN für Studio“** (NNN = Nummer, z. B. 006). Der Autopilot lädt diese Geschichte
   dann nicht mit Gameplay hoch, sondern wartet auf deine Aufnahme.
2. Bau die Szene in **Claude Desktop** mit dem Skill `roblox-szenen` nach dem Plan
   `studio/szenen/NNN-….md` und nimm sie auf. Die magentafarbene Klappe am Anfang und am Ende
   gehört dazu: Daran erkennt das Programm, wo die Szene beginnt und endet.
3. Lade die Aufnahme als `NNN.mp4` (z. B. `006.mp4`) in ein GitHub-Release **„szenen“** hoch –
   wie in A, Schritte 6–11, nur mit Tag und Titel `szenen`. Weitere Aufnahmen später: Release
   „szenen“ öffnen → Stift-Symbol (Edit) → Dateien hineinziehen → „Update release“.
4. Der nächste Tageslauf schneidet die Geschichte aus deiner Aufnahme. Passt etwas nicht (z. B.
   Klappe nicht erkannt), lädt er sie nicht hoch und sagt dir, was zu tun ist. Neue Aufnahme
   derselben Geschichte: im Release erst die alte Datei löschen (Edit → Mülleimer-Symbol), dann
   die neue mit demselben Namen hochladen.
5. Doch keine Szene? Schreib dort **„Gib Geschichte NNN frei“** – dann kommt sie wieder mit
   Gameplay.

Auch hier gilt: Das Repository ist öffentlich – keine privaten Dinge in den Aufnahmen.

---

## Fertig – so startet der Autopilot

1. Starte eine **neue** Sitzung in der Umgebung „youtube-agent-skill“ und schreib:
   **Tageslauf**. Claude prüft alles, macht das erste Video und lädt es hoch.
2. Jeden Tag automatisch: Eine geplante Aufgabe startet täglich eine neue Sitzung mit
   „Tageslauf“. Ist noch keine eingerichtet, bitte Claude: „Richte eine tägliche geplante
   Aufgabe für den Tageslauf ein.“
3. Fehlt etwas, sagt dir Claude genau, welchen Abschnitt hier du nachholen musst.
