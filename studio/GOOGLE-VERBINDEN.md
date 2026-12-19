# YouTube-Kanal mit Claude verbinden – ohne Kreditkarte

*Freiwillig: Bis du das machst, schickt dir Claude jedes fertige Video in die Claude-App, und du lädst es mit der YouTube-App hoch. Am besten machst du es zusammen mit Claude – schreib einfach: „Google verbinden“.*

**Was du davon hast**
1. **Hochladen:** Claude lädt deine fertigen Videos automatisch auf deinen Kanal „Rryum“ hoch.
2. **Zuschauerbindung:** Claude liest deine eigenen Zahlen – wie lange die Leute zuschauen und an welcher Stelle sie aussteigen.
3. **Trends:** Claude findet heraus, welche Videos in deiner Nische gerade wachsen.

(Die Shorts-Zahl „Angesehen / Weggewischt“ zeigt Google nach heutigem Stand nur dir in YouTube Studio, nicht Claude.
Ob Google die Aussteige-Kurve auch für Shorts liefert, testet Claude beim ersten Video.)

**Du brauchst**
- einen **PC oder Laptop** (am Handy klappt das schlecht)
- das **Google-Konto, mit dem du deinen Kanal verwaltest**
- etwa **30 Minuten** (mit 5 Minuten Pause)
- **keine Kreditkarte.** Will Google irgendwo Zahlungsdaten oder ein Rechnungskonto: nichts eingeben, abbrechen, Claude fragen. Werbung wie „Kostenlos testen“ (Start free) ignorierst du.

> **ACHTUNG – Schlüssel nie in den Chat!**
> Du bekommst 4 Werte (Schlüssel, Client-ID, Secret, Token). Die sind wie Passwörter.
> Kopiere sie **nie in den Chat mit Claude** – auch nicht „nur zum Prüfen“ –, nicht in WhatsApp,
> Discord oder E-Mails und nicht auf Screenshots. Du fügst sie **nur** dort ein, wo diese Anleitung es sagt:
> in Teil 4 auf der Google-Seite und in Teil 5 in die Claude-Einstellungen.
> Doch passiert? Sag Claude Bescheid (ohne den Wert nochmal zu schicken) – Claude hilft dir, ihn auszutauschen.

**So liest du die Anleitung:** Knöpfe stehen **fett** – zuerst Englisch, in Klammern Deutsch
(Google zeigt die Sprache deines Kontos). Die deutschen Namen sind nicht offiziell geprüft.
Steht „(Bezeichnung kann leicht anders sein)“ dabei, ist auch der englische Name nicht sicher.
Dann nimmst du das Ähnlichste.

**Leg dir jetzt diesen Merkzettel an** – im Passwort-Manager (sichere Notiz) oder in einer Notiz nur auf deinem PC:

```
GOOGLE_API_KEY=
YT_CLIENT_ID=
YT_CLIENT_SECRET=
YT_REFRESH_TOKEN=
```

Immer wenn **„Kopieren und sicher notieren“** kommt, fügst du den Wert direkt hinter dem passenden `=` ein (ohne Leerzeichen).

---

## Teil 1 – Projekt anlegen und 2 Schnittstellen einschalten (5 Min.)

1. Öffne **https://console.cloud.google.com/projectcreate** und melde dich mit dem Google-Konto an, mit dem du Rryum verwaltest. Beim allerersten Mal fragt Google nach Land und Nutzungsbedingungen: zustimmen (Bezeichnung kann leicht anders sein).
2. Bei **Project name** (Projektname) `rryum-autopilot` eintippen → **Create** (Erstellen). Alles andere so lassen.
3. Warte ein paar Sekunden. Du siehst jetzt: Oben links in der Projektauswahl steht **rryum-autopilot**. Steht dort etwas anderes: draufklicken und **rryum-autopilot** wählen. Alles Weitere machst du in diesem Projekt.
4. Öffne **https://console.cloud.google.com/apis/library** (oder Menü ☰ → **APIs & Services** → **Library** (Bibliothek)) → suche `YouTube Data API v3` → anklicken → **Enable** (Aktivieren).
5. Öffne denselben Link noch einmal → suche `YouTube Analytics API` → anklicken → **Enable** (Aktivieren).

## Teil 2 – API-Schlüssel für die Trends → `GOOGLE_API_KEY` (3 Min.)

1. Öffne **https://console.cloud.google.com/apis/credentials** (oder Menü ☰ → **APIs & Services** → **Credentials** (Anmeldedaten)). Oben muss **rryum-autopilot** stehen.
2. Klick oben auf **+ Create credentials** (Anmeldedaten erstellen) → **API key** (API-Schlüssel).
3. Im Fenster: als Name `trends` eintippen. Das Kästchen „Authenticate API calls through a service account“ **nicht** anhaken (Bezeichnung kann leicht anders sein).
4. Bei **Application restrictions** (Anwendungseinschränkungen) **None** (Keine) lassen (Bezeichnung kann leicht anders sein).
5. Bei **API restrictions** (API-Einschränkungen) **Restrict key** (Schlüssel einschränken) wählen → in der Liste nur **YouTube Data API v3** anhaken.
6. **Create** (Erstellen). Du siehst jetzt: ein Fenster „API key created“ mit deinem Schlüssel.
   > **Kopieren und sicher notieren:** den Schlüssel hinter `GOOGLE_API_KEY=`. Dann das Fenster schließen.

## Teil 3 – Google-Anmeldung für deine App einrichten → `YT_CLIENT_ID`, `YT_CLIENT_SECRET` (8 Min.)

Hier erlaubst du deiner eigenen kleinen „App“ – dem Autopilot –, mit deinem Kanal zu arbeiten.

1. Öffne **https://console.cloud.google.com/auth/overview** (oder Menü ☰ → **Google Auth Platform**) → **Get started** (Jetzt starten).
2. **App name**: `Rryum Autopilot`, **User support email**: deine E-Mail → **Next** (Weiter) (Bezeichnung kann leicht anders sein).
3. **Audience** (Zielgruppe): **External** (Extern) → **Next** (Weiter).
4. **Contact information** (Kontaktdaten): deine E-Mail → **Next** (Weiter) (Bezeichnung kann leicht anders sein).
5. Haken bei der Zustimmung zur „Google API Services: User Data Policy“ → **Continue** (Weiter) → **Create** (Erstellen) (Bezeichnung kann leicht anders sein).
6. Links auf **Branding** klicken und **in dieser Reihenfolge** eintragen (Bezeichnung kann leicht anders sein):
   - **Authorized domains** → **Add domain**: `github.com`
   - **Application home page**: `https://github.com/aloliolilil3-svg/youtube-agent-skill`
   - **Application privacy policy link**: `https://github.com/aloliolilil3-svg/youtube-agent-skill/blob/main/DATENSCHUTZ.md`

   → **Save** (Speichern). Warum: Ohne diese Angaben bleibt **Publish app** in Schritt 9 oft grau. Zeigt Google hier einen Fehler: einfach weitermachen.
7. Links auf **Audience** (Zielgruppe) → bei **Test users** auf **Add users** (Nutzer hinzufügen) → deine E-Mail → **Save** (Speichern) (Bezeichnung kann leicht anders sein).
8. Links auf **Data Access** (Datenzugriff) → **Add or remove scopes** (Bereiche hinzufügen oder entfernen) → ganz unten ins Feld **Manually add scopes** diese 3 Zeilen kopieren → **Add to table** → **Update** (Aktualisieren) → unten **Save** (Speichern) (Bezeichnung kann leicht anders sein):
   ```
   https://www.googleapis.com/auth/youtube.upload
   https://www.googleapis.com/auth/youtube.readonly
   https://www.googleapis.com/auth/yt-analytics.readonly
   ```
9. Links auf **Audience** (Zielgruppe) → **Publish app** (App veröffentlichen) → **Confirm** (Bestätigen) (Bezeichnung kann leicht anders sein). Du siehst jetzt: **In production** (In Produktion). Schreibt Google etwas von Überprüfung („verification“): brauchst du nicht, nichts einreichen. Knopf grau? → Tabelle unten.
10. Links auf **Clients** → **Create client** (Client erstellen) → **Application type** (Anwendungstyp): **Web application** (Webanwendung) → als Name `autopilot` eintippen.
11. Bei **Authorized redirect URIs** (Autorisierte Weiterleitungs-URIs) – **nicht** bei „Authorized JavaScript origins“ – auf **Add URI** (URI hinzufügen) → genau diese Adresse einfügen, **ohne** `/` am Ende → **Create** (Erstellen):
    ```
    https://developers.google.com/oauthplayground
    ```
12. Du siehst jetzt: ein Fenster mit **Client ID** und **Client secret** (Clientschlüssel). Das Secret zeigt Google **nur jetzt** ganz an!
    > **Kopieren und sicher notieren:** die Client ID hinter `YT_CLIENT_ID=` und das Client secret hinter `YT_CLIENT_SECRET=`. Erst danach das Fenster schließen.

**Jetzt 5 Minuten Pause** – Google braucht kurz, bis die neue Adresse aus Schritt 11 gilt.

## Teil 4 – Dauer-Zugang holen im OAuth Playground → `YT_REFRESH_TOKEN` (4 Min.)

Der „Refresh token“ ist eine Art Dauer-Passwort, mit dem nur deine App auf deinen Kanal darf.

1. Öffne **https://developers.google.com/oauthplayground**
2. Oben rechts aufs **Zahnrad** (OAuth 2.0 configuration) → Haken bei **Use your own OAuth credentials** → bei **OAuth Client ID** und **OAuth Client secret** die Werte von deinem Merkzettel einfügen (nur den Teil hinter dem `=`). **Access type** muss auf **Offline** stehen. Dann das Zahnrad-Fenster schließen.
3. Links bei **Step 1 – Select & authorize APIs** ganz unten ins Feld **Input your own scopes** diese Zeile kopieren (alles in einer Zeile):
   ```
   https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly https://www.googleapis.com/auth/yt-analytics.readonly
   ```
4. **Authorize APIs** klicken → mit dem Google-Konto anmelden, mit dem du Rryum verwaltest. Fragt Google, welches Konto oder welchen Kanal du nehmen willst: **Rryum** wählen (Bezeichnung kann leicht anders sein).
5. Du siehst jetzt wahrscheinlich: „Google hasn't verified this app“ (Google hat diese App nicht überprüft). Das ist normal – es ist deine eigene App. Klick **Advanced** (Erweitert) → **Go to … (unsafe)** (Zu … wechseln (unsicher)). Steht dort stattdessen, dass die App getestet wird („being tested“): **Continue** (Weiter) klicken – dann hält der Zugang nur 7 Tage, siehe Tabelle unten, 1. Zeile (Bezeichnung kann leicht anders sein).
6. Bei den Berechtigungen **alle** Haken setzen (oder **Select all** (Alle auswählen)) → **Continue** (Weiter) (Bezeichnung kann leicht anders sein).
7. Du bist zurück im Playground. Klick bei **Step 2** auf **Exchange authorization code for tokens**.
8. Du siehst jetzt: die Felder **Refresh token** und **Access token**. (Ist schon „Step 3“ aufgeklappt: oben auf **Step 2** klicken.)
   > **Kopieren und sicher notieren:** den **Refresh token** – nicht den Access token! – hinter `YT_REFRESH_TOKEN=`.

## Teil 5 – In Claude eintragen und prüfen (3 Min.)

1. Öffne am PC **https://claude.ai/code** im Browser (oder die Claude-Desktop-App). Du siehst den Startbildschirm für eine neue Sitzung.
2. Klick in der Zeile **unter dem Nachrichtenfeld** auf das **erste** Feld (die Umgebungsauswahl).
3. Such **youtube-agent-skill** – unter **Cloud** (lange Liste: **More**); steht das Nachrichtenfeld in der Bildschirmmitte, im Untermenü **Environments**. Fahr mit der Maus darüber und klick rechts auf das **Einstellungs-Symbol** (Zahnrad).
4. Du siehst jetzt: das Fenster **Edit cloud environment**. Klick auf **Environment variables** (Umgebungsvariablen).
5. Kopiere die 4 Zeilen von deinem Merkzettel in das Feld: jede Zeile `NAME=Wert`, keine Leerzeichen, keine Anführungszeichen. Steht ein Name schon da, lösch die alte Zeile. Ein Hinweis dort warnt, keine Geheimnisse einzutragen, weil jeder, der diese Umgebung benutzt, die Werte lesen kann. Hier ist es trotzdem richtig: Die Umgebung gehört nur dir, und der Autopilot liest die Werte genau hier. Teile diese Umgebung mit niemandem.
6. Klick **Save changes** (Änderungen speichern).
7. Starte eine **neue** Sitzung (alte Sitzungen kennen die neuen Werte noch nicht). Unter dem Nachrichtenfeld muss die Umgebung **youtube-agent-skill** gewählt sein, und dein Repository **aloliolilil3-svg/youtube-agent-skill** muss dabei sein. Schreib: **Prüf meinen Google-Zugang**
8. **Fertig**, wenn Claude antwortet: Kanal **Rryum** verbunden, Hochladen, Statistiken und Trends funktionieren. Claude startet dafür sein Prüfprogramm (`studio/google_check.py`) – es zeigt nie deine Werte an. Meldet Claude einen Fehler, sagt es dir, welchen Teil und Schritt du wiederholen musst.
9. Heb Client ID und Secret sicher auf (am besten im Passwort-Manager) – die brauchst du, falls du Teil 4 wiederholen musst. Die Zeile mit dem Refresh token kannst du löschen: Einen neuen holst du bei Bedarf in Teil 4.

---

## Wenn etwas nicht klappt

| Was du siehst | Was du tust |
|---|---|
| **Publish app** ist grau (Teil 3, Schritt 9) | Teil 3, Schritt 6 prüfen, speichern, Seite neu laden. Bleibt er grau: trotzdem weitermachen. Dann hält der Zugang aber nur **7 Tage**: Meldet Claude danach `invalid_grant`, wiederholst du Teil 4 und ersetzt in Teil 5 nur die Zeile `YT_REFRESH_TOKEN`. |
| `Error 400: redirect_uri_mismatch` (Teil 4) | In Teil 3, Schritt 11 muss **genau** `https://developers.google.com/oauthplayground` stehen. 10 Minuten warten, Teil 4 ab Schritt 4 nochmal. |
| „Access blocked“ (Zugriff blockiert) oder `access_denied` | Falsches Google-Konto oder kein Testnutzer: Teil 3, Schritt 7 prüfen, dann Teil 4 mit dem Konto wiederholen, mit dem du Rryum verwaltest. |
| Kein **Refresh token** zu sehen | Zahnrad prüfen: Haken bei **Use your own OAuth credentials**, **Access type: Offline**; bei **Force prompt** „Consent Screen“ wählen (Bezeichnung kann leicht anders sein). Dann Teil 4 ab Schritt 3. |
| Claude meldet `invalid_grant` | Zugang abgelaufen oder widerrufen: Teil 4 wiederholen, in Teil 5 die Zeile `YT_REFRESH_TOKEN` ersetzen, neue Sitzung starten. |
| Claude meldet `invalid_client` oder einen falschen / keinen Kanal | `invalid_client`: Client ID und Secret neu kopieren (Secret verloren? In Teil 3 beim Client ein neues Secret anlegen – Bezeichnung kann leicht anders sein), dann Teil 4. Falscher Kanal: Teil 4 wiederholen und **Rryum** wählen. Danach Teil 5. |

**Wenn etwas anders aussieht:** Schick Claude einen Screenshot **OHNE Schlüssel** – Schlüssel, Secret
und Token vorher abdecken oder wegschneiden – und schreib dazu, bei welchem Teil und Schritt du bist.

*Stand: 19. Dezember 2026. Google ändert seine Seiten öfter – heißt etwas anders, nimm das Ähnlichste.*
