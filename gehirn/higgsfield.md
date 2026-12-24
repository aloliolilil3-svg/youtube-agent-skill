# Higgsfield – Prüfung für die Anime-Kampf-Shorts

*Stand: 19.12.2026 · nur öffentliche Quellen, nichts selbst getestet. Die Higgsfield-Seiten ließen sich aus der
Cloud-Sitzung nicht direkt öffnen (Netz gesperrt); die Angaben stammen aus Suchergebnissen zu den offiziellen Seiten.
**(?)** = nicht sicher bestätigt. Preise und Funktionen ändern sich schnell → zu Hause in der App nachsehen.*

*Zweite Prüfung (19.12.2026, abends, Websuche): Die Preise stimmen mit dem Higgsfield-Blog (Preistabelle vom
31.08.2026) und einem Bericht vom Dezember 2026 überein. Eine Seite „Anime Studio“ ließ sich dabei **nicht eindeutig**
finden – das zu Hause zuerst prüfen. Wenn es fehlt, geht dasselbe mit Cinema Studio + Elements (siehe unten).*

## Kurz gesagt
- **Passt gut:** Laut Higgsfield-Blog gibt es seit ca. 19.12.2026 ein eigenes **Anime Studio** – Genre „Fight“,
  gespeicherte eigene Figuren, **Hochformat 9:16**, Szenen von 3 bis 45 s (?). Ganz neu → Fehler und Änderungen
  möglich. Ersatz, falls es fehlt: Cinema Studio + Elements mit Anime-Stil.
- **Kosten:** ein 40-s-Short etwa **150–400 Credits** (Schätzung) → mit „Plus“ (59 $/Monat) ca. 3–8 Shorts im Monat.
- **Rechte:** Mit **bezahltem Plan** darf das Video auf YouTube Geld verdienen. Den **Gratis-Plan nicht** nutzen.
- **Fremde Figuren** blockiert ein Filter; wer wiederholt Rechte verletzt, wird gesperrt.
- **Automatisch:** geht (Claude-Konnektor oder API), kostet dann aber **immer Credits**.
- **Vorschlag:** 1 Monat **monatlich** buchen (kein Jahresabo), Test-Duell „Jaro gegen Grollo“
  (`studio/anime/duelle/01-jaro-gegen-grollo.md`).

## Was ist Higgsfield?
Website/App für KI-Bilder und KI-Videos (gegründet 2023, Firmenwert 5,4 Mrd. $ im Aug. 2026). Sie bündelt fremde
Video-Modelle (z. B. Kling, Seedance, Wan) und eigene Werkzeuge. Bezahlt wird mit **Credits** (Guthaben-Punkten).

## Was für unsere Kampf-Shorts wichtig ist
**1. Anime Studio** (higgsfield.ai/anime-studio, in allen bezahlten Plänen – laut Blog und Hilfe-Seite vom ca.
19.12.2026, zweite Suche fand es nicht eindeutig, ?)
- **Figur entwerfen** (Bild-Modus „Anime Cast“): Stil, Körper, Gesicht, Haare, bis 5 Vorlagenbilder → speichern →
  in jeder Szene mit `@Name` holen. So sieht Jaro überall gleich aus.
- **Ersatz ohne Anime Studio** (laut Higgsfield-Anleitung „How to make anime series with AI“): Figur als Bild mit
  einem Anime-Stil erzeugen, als **Element** speichern und in **Cinema Studio** bewegen.
- **Szene machen** (Video-Modus): 30+ Anime-Stile, **Genre „Fight“**, Farben, Tempo, Bildrate, Sprache (alles auch
  auf „Auto“); Start-/Endbild oder bis 10 Vorlagenbilder; Orte und Gegenstände ebenfalls mit `@`.
- **Ausgabe:** 9:16, 16:9, 1:1 u. a. · 480p (zum Testen) oder 1080p · **3–45 s pro Szene** · bis 4 Versionen auf einmal.
- **Preis:** 1 Credit pro Sekunde (480p), 2,5 Credits pro Sekunde (1080p) – 45 s in 1080p = 112,5 Credits
  (laut Hilfe-Seite, abgerufen 19.12.2026 über Websuche, ?).
- **Ton:** Dialog und Geräusche kommen mit; ob auch Musik dabei ist und ob man sie abschalten kann: unklar (?).

**2. Einzelne Modelle** (alle machen aus einem Startbild ein Video)
- **Kling 3.0:** 3–15 s, bis 5–6 Einstellungen pro Clip, 9:16, ca. 7–10 Credits pro 5 s (Preisseite 7–8,
  Anleitungen 10; ?). **Kling 4.0:** bis 30 s mit
  automatischen Schnitten, bis 10 Vorlagenbilder. **Kling 4.5 Preview:** 3–45 s. **Seedance 2.5:** deutlich teurer (?).

**3. Gleiche Figuren:** „Elements“ = gespeicherte Figur, Ort oder Gegenstand mit @-Namen. Ein Element pro Kämpfer, in
jeder Szene taggen, im Text nur die Handlung beschreiben. („Soul ID“ ist für echte Gesichter – brauchen wir nicht.)

**4. Kamera:** 50+ fertige Bewegungen (Crash Zoom, Bullet Time, Whip Pan, 360°-Kreisfahrt, Drohne, Dolly-Zoom,
Handkamera) – passt zu Aufprall-Bildern und Zeitlupe. Tipp: pro Einstellung nur **eine** Bewegung.

## Preise (Stand Dez. 2026, US-Dollar ohne Steuer; in Deutschland evtl. anders angezeigt)
Quellen: Higgsfield-Blog „Pricing explained“ (Preistabelle vom 31.08.2026) und ein Bericht vom Dezember 2026
(pctechmag) – beide nennen dieselben Zahlen. Nicht direkt auf der Preisseite geprüft.

| Plan | Preis/Monat | Credits/Monat | Wichtig |
|---|---|---|---|
| Free | 0 $ | keine | **Wasserzeichen** auf jedem Video (bleibt auch nach Upgrade, laut Hilfe-Seite); laut Preistabelle **nicht kommerziell** (?) |
| Starter | 19 $ | 270 | kommerzielle Nutzung erlaubt, 2 Videos gleichzeitig |
| Plus | 59 $ (im Jahresabo 47 $/Monat) | 1.200 | alle Modelle, 6 Videos gleichzeitig, **7 Tage unbegrenzt Anime Studio 1080p** (Aktion, ?) |
| Ultra | 129 $ (im Jahresabo 99 $/Monat) | 3.000 (auch 6.000/9.000) | 8 Videos gleichzeitig |
- Credits **verfallen** jeden Monat; Zusatzpakete gelten 90 Tage; „Auto-Refill“ (automatisch nachkaufen) auslassen.
- „Unbegrenzt“ und Gratis-Erzeugungen gelten **nur auf der Website**, nicht über Claude (Konnektor/API).
- **Erfahrungen anderer:** Laut Berichten über einen Forbes-Artikel (Feb. 2026) wurden „Unbegrenzt“-Abos nach wenigen
  Videos sehr langsam. Trustpilot ca. 3,9–4,0 von 5 (Nov. 2026), viele Klagen über Verlängerung und Erstattung
  (Erstattung angeblich nur binnen 7 Tagen ohne benutzte Credits, ?). → **Monatlich** buchen, Verlängerung notieren.

**Was kostet ein 40-s-Short? (Schätzung, nicht getestet)**
- Anime Studio: ein Durchgang über 40 s = **40 Credits** (Test, 480p) oder **100 Credits** (1080p).
- KI trifft selten beim ersten Mal (Higgsfield selbst brauchte angeblich 268 Erzeugungen für seine Test-Folge, ?). Pro Szene 1–2
  Tests + 1–2 Endfassungen → **ca. 150–400 Credits ≈ 7–20 $ mit Plus** (≈ 0,05 $ pro Credit). Ein Nutzer nannte
  ca. 30 $ für eine 4-Minuten-Folge (?) – günstiger ist also möglich.
- Kling 3.0 Stück für Stück: 30–40 Schnitte heißt nicht 30–40 Clips – aus einem 5-s-Clip schneiden wir 2–4 Schnitte
  → ca. 12–15 Clips ≈ 100–150 Credits pro Durchgang, mit Wiederholungen ca. 200–400.
- Pro Monat also: Starter ≈ 1 Short · Plus ≈ 3–8 Shorts · Ultra ≈ 8–20 Shorts.

## Rechte
- **Besitz:** Laut Higgsfield-Hilfe gehören die Ergebnisse dir; die Nutzungsbedingungen (Abschnitt 4.4, Stand
  Juli/Aug. 2026) verbieten kommerzielle Nutzung nicht – laut Hilfe-Seite für **alle** Nutzer. Aber: Jedes
  Gratis-Video hat ein **Wasserzeichen**, und die Preistabelle zeigt beim Gratis-Plan „nicht kommerziell“ (?). Die
  Angaben widersprechen sich → **für YouTube mit Werbegeld mindestens Starter.** Ergebnisse sind **nicht exklusiv**
  (andere erzeugen evtl. Ähnliches).
- **Training:** Higgsfield darf Hochgeladenes und Ergebnisse zum Trainieren nutzen (außer bei Firmenverträgen),
  abschalten nur durch Löschen; die Bedingungen wurden im Sommer 2026 nach Kritik geändert. → Keine privaten Fotos.
- **Fremde Figuren:** Ein Filter („Protected content detected“) stoppt Erzeugungen mit fremden Figuren, Marken oder
  echten Personen (Credits kommen meist zurück). Wiederholte Rechtsverletzung → Sperre; in Higgsfield-Wettbewerben ist
  fremdes geistiges Eigentum ausdrücklich verboten. Den Filter durch Umschreiben umgehen ist verboten (?), und auf YouTube
  drohen trotzdem Ansprüche und Verwarnungen. **Unsere Regel bleibt: nur eigene Kämpfer, auch keine Ähnlichkeit.**
- **Kampf ohne Blut:** In einem Community-Test wurde ein Duell mit echten Schwertern blockiert, mit Holzschwertern
  nicht (?). Also: Wucht, Staub, Funken, Energie – keine Verletzungen, kein „Blut“, kein „töten“.
- **YouTube:** Zeichentrick/Anime muss **nicht** als KI-Inhalt gekennzeichnet werden (nur realistisch Wirkendes).
  Kein Werbegeld für massenhaft gleiche Videos → jedes Duell anders machen (siehe varianten.md).

## Kann Claude Higgsfield selbst bedienen?
Ja, auf zwei offiziellen Wegen – beide kosten **immer Credits**, auch bei „unbegrenzten“ Plänen:
1. **Konnektor (MCP)**, am einfachsten: auf https://claude.ai/customize/connectors einen eigenen Konnektor mit der
   Adresse `https://mcp.higgsfield.ai/mcp` hinzufügen, mit dem Higgsfield-Konto anmelden (kein Schlüssel nötig), dann
   eine **neue** Sitzung starten. Braucht einen bezahlten Plan (laut offizieller Hilfe-Seite, abgerufen 19.12.2026);
   kann auch Anime Studio (`/anime` bzw. `/anime-studio`, ?). Kein Ausgabenlimit (?) → vorher ein Budget pro Short
   festlegen.
2. **API** für Programme: `api.higgsfield.ai`, Schlüssel (Key-ID + Secret) aus der Entwickler-Konsole, **eigenes
   Dollar-Guthaben** getrennt vom Abo, Preis pro Sekunde (z. B. Kling 4.5 Preview ab ca. 0,05 $/s, Seedance 2.5 ab
   ca. 0,12 $/s; Stand 19.12.2026 laut Suchergebnis, ?), Python-Paket `higgsfield-client`. Anime Studio fand sich in der API-Doku nicht (?). In der Cloud:
   Schlüssel nur über das sichere Formular der Umgebung speichern (nie Chat/Repository), `api.higgsfield.ai` freigeben.
- Das Kommandozeilen-Werkzeug (`higgsfield auth login`) braucht eine Browser-Anmeldung → nicht für Cloud-Sitzungen.
- **Empfehlung:** erst auf der Website (günstiger, Aktionen nur dort), Claude schreibt die Szenen-Texte; Konnektor später.

## Ablauf für unsere Kämpfer (Vorschlag)
1. **Kämpfer-Blatt:** jeden Kämpfer in „Anime Cast“ entwerfen (vorne, Seite, hinten + Signatur-Pose; fertige Prompts
   in `studio/anime/kaempfer.md`) und als Element speichern (`@Jaro`, `@Grollo` …), den Ort ebenso. Prüfen: nichts
   erinnert an eine bekannte Figur (Frisur, Farben, Kleidung, Waffe)?
2. **Drehbuch:** 40 s in 6–8 Szenen: Blickduell (Auge) → Anlauf → Schlagabtausch → Tiefpunkt → Comeback mit
   Signatur-Attacke → großer Zusammenprall → Sieger hilft dem anderen auf. Für die ersten 4 Duelle fertig:
   `studio/anime/duelle/` (je 8 Szenen, 34–35 Einstellungen). Nie mit Serien- oder Figurennamen, auch nicht „im Stil
   von …“.
3. **Testen in 480p**, nur gute Szenen in **1080p und 9:16** neu erzeugen; Versionen pro Szene auf 1–2 lassen.
4. **Schnitt bei uns:** Schnitt etwa jede Sekunde, eigene Ein-Wort-Untertitel („WUMMS!“), eigene Geräusche oder
   Stimme, **keine fremde Musik**; den Higgsfield-Ton notfalls ersetzen.
5. **Kontrolle:** 35–45 s, kein Wasserzeichen, kein Blut, keine fremden Figuren; „WER GEWINNT?“ am Anfang, der Sieger
   am Ende (Checkliste in `studio/anime/README.md`).

## Alternativen (kurz, Drittquellen)
- **Kling direkt** (Kling-App): gleiche Kling-Modelle, pro Clip oft günstiger (ab ca. 10 $/Monat, ?), aber ohne
  Anime Studio.
- **Vidu:** hält bis zu 4 Figuren aus Vorlagenbildern gleich; kommerzielle Nutzung erst im bezahlten Plan (?).
- **Unsere eigene Animations-Maschine:** kostenlos, aber einfacher Look – gut als Notfall-Variante.

## Zu Hause klären
- Preisseite in Euro ansehen, Plan wählen (Starter zum Reinschnuppern, Plus zum Lernen). Konto und Zahlung nur durch
  den Besitzer; Passwörter und Schlüssel nie in den Chat oder ins Repository.
- In der App prüfen: Gibt es „Anime Studio“ (sonst Cinema Studio + Elements)? 9:16 und „Fight“, Ton/Musik
  abschaltbar?, Aktion „7 Tage unbegrenzt“, gehen Schwert-/Fecht-Szenen durch den Filter (Test mit Duell 02, Szene S2)?

## Quellen (alle abgerufen am 19.12.2026 über Websuche; offizielle Seiten zuerst)
- Preise/Pläne (Stand Dez. 2026): https://higgsfield.ai/pricing · https://higgsfield.ai/creator-hub/help-center/plans/how-do-higgsfield-plans-work · https://higgsfield.ai/creator-hub/help-center/plans/what-does-the-free-plan-include
- Anime Studio: https://higgsfield.ai/blog/meet-higgsfield-anime-studio (ca. 19.12.2026) · https://higgsfield.ai/creator-hub/help-center/tools/how-do-i-use-anime-studio
- Rechte und Filter: https://higgsfield.ai/creator-hub/help-center/account/who-owns-my-generations-and-can-i-use-them-commercially · https://higgsfield.ai/terms-of-use-agreement (geändert Juli/Aug. 2026) · https://higgsfield.ai/creator-hub/help-center/troubleshooting/my-generation-blocked-for-copyright-or-ip · https://higgsfield.ai/contests/apps
- Modelle, Kamera, Figuren: https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-kling · https://higgsfield.ai/camera-controls · https://higgsfield.ai/blog/consistent-characters-locations · Kampf-Test: Community-Beitrag auf higgsfield.ai „Is Kling 4.5 The Best Model For Anime?“ (?)
- Konnektor, API, CLI: https://higgsfield.ai/blog/Generate-AI-Videos-From-Claude-with-Higgsfield-MCP · https://higgsfield.ai/guides/itokiri-anime · https://higgsfield.ai/creator-hub/help-center/integrations/what-is-the-higgsfield-api · https://docs.higgsfield.ai/docs/authentication · https://cloud.higgsfield.ai · https://higgsfield.ai/creator-hub/help-center/integrations/how-do-i-access-higgsfield-via-cli
- YouTube-Kennzeichnung (offiziell): https://support.google.com/youtube/answer/14328491 · Firma: https://techcrunch.com/2026/01/15/ai-video-startup-higgsfield-founded-by-ex-snap-exec-lands-1-3b-valuation/ (15.01.2026) · https://siliconangle.com/2026/08/17/higgsfield-raises-400m-at-5-4-billion-valuation-to-scale-video-and-image-generation-platform/ (17.08.2026)
- Kritik: https://www.mindstudio.ai/blog/higgsfield-terms-of-service-backlash (2026) · https://theregister.com/software/2026/02/06/ai-video-startup-boasts-it-ended-jobs-gets-backlash/5059063 (06.02.2026) · Forbes (Feb. 2026, nur indirekt über https://wavespeed.ai/blog/ai-guides/higgsfield-problems-unlimited-refunds-credits/) · https://www.trustpilot.com/review/higgsfield.ai (Werte Nov. 2026 laut Drittseiten)
- Drittseiten (?): https://heybento.ai/blog/higgsfield-vs-kling · https://fenbs.ai/blog/higgsfield-mcp · https://www.hedra.com/models/video/vidu/q3-reference
- Zweite Prüfung (19.12.2026, abends, Websuche): Preise https://higgsfield.ai/blog/higgsfield-pricing-explained
  (Preistabelle vom 31.08.2026) · https://pctechmag.com/2026/12/higgsfield-ai-pricing-in-2026-what-a-video-clip-really-costs/
  (Dez. 2026) · Wasserzeichen im Gratis-Plan: https://higgsfield.ai/creator-hub/help-center/credits/watermark-and-how-to-remove ·
  Konnektor (offiziell): https://higgsfield.ai/creator-hub/help-center/integrations/how-do-i-connect-higgsfield-to-claude ·
  Anime ohne Anime Studio: https://higgsfield.ai/blog/how-to-make-anime-series-with-ai · Cast/Elements:
  https://higgsfield.ai/creator-hub/changelog/2026-03

## Stand 20.12.2026 (Verbindung zu Claude)
- Der Besitzer hat Higgsfield mit Claude verbunden – aber nur die **Lese-Verbindung** (Konto, Guthaben,
  Modelle, frühere Ergebnisse ansehen). Videos erzeugen kann sie nicht.
- Konto: Plus-Abo, 760 Credits (20.12.2026, nachts). Er hat selbst schon Anime-Tests mit Kling 4.5 gemacht.
- **Volle Verbindung** (kann erzeugen): in Claude unter Customize/Einstellungen → Connectors → eigenen
  Connector hinzufügen, Name „Higgsfield“, Adresse `https://mcp.higgsfield.ai/mcp`, dann mit dem
  Higgsfield-Konto anmelden. Nur diese Adresse (laut Higgsfield sind andere nicht von Higgsfield).
  Quellen: higgsfield.ai/creator-hub/help-center/integrations/how-do-i-connect-higgsfield-to-claude,
  higgsfield.ai/mcp?tab=claude
- **Kosten:** Jede Erzeugung über Claude kostet Credits, auch bei Abos mit „unbegrenzt“ (unbegrenzt gilt nur
  auf higgsfield.ai selbst). Vor größeren Mengen den Besitzer fragen; immer erst ein kleiner Test.
- Brauchbare Modelle (Lese-Verbindung, 20.12.): Seedance 2.6 (Standard; bis 30 Referenzbilder, 9:16,
  4–30 s, Start-/Endbild), Kling 4.5 (Anime aus Text), Cinema Studio 3.0 (Kino-Look, 4–15 s), MAGI-2
  (günstiger, 1080p), Grok Video 1.5, Hailuo. Eigenen Ton der Modelle ausschalten (wir haben Stimme + Geräusche).
- **Plan (Hybrid):** Klötzchen-Videos weiter mit unserer Maschine (kostenlos). Higgsfield nur für die
  Spektakel-Momente (Superkräfte, Explosionen, Weltraum, Kämpfe): unser gerendertes Bild als Startbild bzw.
  unsere Figuren als Referenzbilder → gleiche Figuren, viel stärkere Effekte, wenige Sekunden pro Video.
