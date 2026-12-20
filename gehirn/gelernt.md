# Gelernt

Erfahrungen, Fallen und ihre Lösungen. Neueste unten.

## Cloud-Umgebung und Abläufe
- Geplante Aufträge, die pro Lauf eine **neue** Sitzung starten, hatten weder `add_repo` noch GitHub-API-Zugriff → kein Gameplay-Download, kein Push. Lösung: feste Sitzung mit dem Repo als Quelle (`create_session` mit `source_url`, `outcome_branch` main) und den Auftrag mit `persistent_session_id` dorthin feuern lassen.
- Das 5-Stunden-Nutzungslimit ist mit vielen parallelen Agenten schnell erreicht. Vorher sichern (`studio/sicherung.sh`); abgebrochene Workflows mit `resumeFromRunId` fortsetzen (fertige Agenten kommen aus dem Cache).
- Neue Hosts nur über die Umgebungs-Einstellungen (Freigabe durch den Besitzer). Hugging Face liefert Modelldateien über `us.aws.cdn.hf.co` – der Host muss zusätzlich zu `huggingface.co` erlaubt sein.
- Google-Hilfeseiten (developers.google.com, support.google.com, console.cloud.google.com) sind aus der Cloud gesperrt; offizielle Fakten über die Discovery-Dokumente auf `*.googleapis.com` prüfen.
- Im Auto-Modus kann ein Push auf `main` blockiert werden, bis der Besitzer zustimmt.

## Stimme (Piper)
- Piper spricht etwa 3 Wörter pro Sekunde (die alte Schätzung 2,6 war zu langsam).
- „112“ wird ohne Umwandlung „hundertzwölf“ gesprochen → `speech_text()` macht „eins eins zwei“.
- Ausspracheprobleme: „Bade-…“ (wird „Bade-ose“), „Toaster“ (wird „To-aster“) – solche Wörter meiden.
- Piper ist nicht ganz deterministisch (±0,5 s je Lauf) → Satz-Zeiten immer aus der echten Aufnahme nehmen.

## Videos und Format
- Das Beispielvideo: neue Einstellung etwa alle 1,5 s, jeder Satz wird gezeigt, Untertitel 1 Wort, Aufbau Regel → Rätsel → Gefahr → Wunder → Wendung → Gefühl. Details: `studio/FORMAT.md`.
- Die Shorts-Zahl „Angesehen vs. weggewischt“ gibt es nur in YouTube Studio, nicht über die API; die Zuschauerbindungs-Kurve schon (nach Google-Verbindung).
- YouTube: Uploads aus nicht geprüften API-Projekten sind seit 02.11.2026 nicht mehr auf „privat“ gesperrt (Discovery-Dokument der Data API).
- Three.js in Headless-Chromium (SwiftShader, 4 CPUs) rendert eine einfache Szene in etwa 130 ms pro Bild (576×1024).

## Zusammenarbeit mit dem Besitzer
- Er ist nicht technisch: kurze, einfache Sätze, keine Fachbegriffe, nur ein Schritt auf einmal, wenig Diskussion.
- Komplizierte Einrichtungen (Google) lieber gemeinsam Klick für Klick, mit Screenshots ohne Schlüssel.
- 2026-12-20: Beispielvideo 4 (Roblox-Trend „Huss“, 90 s): 50 Schnitte (alle ~1,8 s), Münzen/„+$1“-Zahlen fliegen hoch, goldenes Leuchten, Party-Lichter in der Nacht, Ein-Wort-Untertitel, Musik durchgehend unter der Stimme. Übernehmen als eigene Umsetzung: schnelle Schnitte (K2), Belohnungs-Regen (S6), Leuchten/Aura (S2), eigene Musik (X2). Nicht übernehmen: den Ton selbst.
- 2026-12-20: Beispiel 5 (TikTok-Clip, Musik-Stil): verträumt wie über den Wolken – gehaltene Glocken-/Klavier-Arpeggios, chromatische und übermäßige Akkorde (z. B. F-A-Cis, D-F-A, Fis-Ais-D), weicher tiefer Bass, kein Schlagzeug, kaum Höhen (unter 1 % über 2 kHz), Muster etwa alle 3,8 s. Passt zu Schweben/Weltraum (009, Idee 40). Nur den Stil nachbauen, nie die Tonfolge.
- 2026-12-20: Musik-Wünsche des Besitzers (20.12., dreimal nachgefragt): Grenze in einem Satz nennen, nicht wieder erklären, sofort die Lösung zeigen (Fassung ohne Musik für „Sound hinzufügen“ in der App + eigene Musik im gewünschten Stil).
- 2026-12-20: Higgsfield volle Verbindung (20.12.): Hinzufügen klappte beim Besitzer unterwegs nicht. Zu Hause gemeinsam am PC im Browser unter claude.ai/customize/connectors machen (Fehlermeldung als Bildschirmfoto schicken lassen). Connectors werden beim Start einer Sitzung geladen – danach eine neue Sitzung starten bzw. den Tageslauf neu anlegen.
