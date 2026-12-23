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
- 2026-12-20: Untertitel-Band bei jeder Nahaufnahme nachmessen: Im Anime-Hook lagen Jaros und Grollos Augen genau im Band (56 %), das Wort stand zwischen den Augen – auf dem normalen Kontaktbogen fiel das nicht auf. Bögen mit Linien bei 54 % und 63 % ansehen; beim Preset „detail“ holt bild_y ≈ 0.26 die Augen darüber (Endprüfung 20.12.).
- 2026-12-20: Was sich bewegt oder öffnet, braucht eine Kamera, die die Bewegung zeigt: In 011 sah man von unten nur das hochgeklappte Deckelpapier als leere Fläche mitten im Bild. Das ganze Geschenk leicht von oben (Kamera etwa 1 m hoch, 1,3 m weg) zeigt Deckel hoch, goldene Schachtel und herunterklappende Vorderseite sofort.
- 2026-12-20: Lautheit: Die Stimme aus tts.py misst −16 LUFS (mono). make_video.py legt sie auf beide Kanäle, darum misst das fertige Short −13 LUFS (Stereo, +3 dB) bei Spitzen um −1,3 dBTP – wie 008/009 und passend zu YouTube (−14). Nicht nachregeln.
- 2026-12-20: Die Engine rendert deterministisch: Nach einer Kamera-Änderung sind alle anderen Bilder gleich (PSNR unendlich) – nach dem Neu-Rendern reicht es, die geänderten Einstellungen anzusehen. Schnelle Bildproben zu beliebigen Zeitpunkten (etwa 4 s für 8 Bilder) macht das Scratchpad-Werkzeug zeitbogen.cjs aus dem Anime-Film; es gehört später nach studio/anim.
- 2026-12-20: gehirn.py varianten liest nur Verlaufszeilen mit genau „Varianten:“ – die Zeile zu 008/009 („Varianten 008: …“) zählt deshalb nicht für die Abwechslungs-Prüfung.
- 2026-12-20: Piper liest englische Namen deutsch („Jack“ → „Jak“, Lautschrift jˈak). Lösung seit 20.12.2026: Feld "aussprache" in der Geschichte, z. B. {"Jack": "Dschäck"} (→ dʒˈɛk) – tts.py ersetzt nur im gesprochenen Text, Untertitel und Satzzeiten bleiben „Jack“. Außerdem betont Piper „umarmt“ als UM-armt und „hindurch“ als HIN-durch – lieber „drückt ihn“ bzw. „durch“ schreiben (Geschichte 012).
- 2026-12-20: Eigene Geräusche nicht gegen jedes Silben-Tal der Stimme schützen, sonst verschwinden sie (vorher 19 von 94 unhörbar): Der Wort-Schutz misst jetzt gegen die Sprache ringsum (im Sprachband 15 dB unter ihrem Mittel über 0,5 s, Wortanfänge 9 dB, auch nach 50 ms Pause) – Stimme bleibt klar, Geräusche hörbar (jetzt eins unhörbar). Ein Wusch genau auf dem ersten Wort eines Satzes geht unter: Höhepunkt 0,08 s davor in die Sprechpause; im Drehbuch Schnitte mit Geräusch lieber S05-0.15 statt S05.
- 2026-12-20: Workflow fortsetzen: Wird das gemeinsame Prompt-Stück (CTX) eines Workflows geändert, passt kein einziger gespeicherter Agent mehr – alles läuft neu (20.12.: ton-werkstatt, 3 Mio. Token). Nur spätere Prompts ändern, nie den gemeinsamen Teil.
- 2026-12-23: Wochen-Limit (23.12.): Neben dem 5-Stunden-Limit gibt es ein Wochen-Limit. Dann den stündlichen Wächter pausieren und einen einmaligen Weiter-Auftrag auf die Rücksetz-Zeit legen; nicht mehr als 2 Workflows gleichzeitig, damit eine Woche reicht.
- 2026-12-23: 23.12.2026: Englische Stimme (Chatterbox): Rechenzeit ≈ 3,3-fach (53 s Sprache in 3 min, 3,2 GB Speicher), 24 von 27 Sätzen im 1. Versuch richtig; die Prüfung fängt echte Fehler ("He" statt "She", Zusatzsilbe vorn) und spricht sie neu. Länge: Wörter ÷ 3,3 + 0,4 s je Satzpause – 162 Wörter in 27 Sätzen = 59,5 s, zu lang (tts.py warnt vorher). Kokoro-Paket misaki 0.9.4 nur mit --ignore-requires-python; onnx lädt Gewichte nicht über Symlink oder Hardlink.
- 2026-12-23: Vorbild-Check nur mit Katalog-Titeln reicht nicht: Er hat 13,4 Mio. und 4 Mio. Treffer zur Atlas-Idee übersehen, und auch der geplante Umbau („Atlas zum Lachen bringen“) existierte schon („Never make him laugh“, 31 Tsd.). Darum vor jeder Produktion UND vor jedem Umbau zwei Live-Suchen mit Shorts-Filter (Hook-Satz wörtlich + Sage/Figur + Stichwort), Beschreibungen der ersten Treffer lesen, Ergebnis als Zeile „Vorbild-Check live, Datum“ in die Idee.
- 2026-12-23: Bei Sagen-Ideen liefert die Sage nur die Welt-Regel – die Wendung bei 70–80 % muss unsere eigene sein. Die Auflösungen der Sagen laufen gerade massenhaft als Nacherzählung (im letzten Monat 22 Útgarða-Loki-, 25 Argus-, 21 Baby-Hermes-Shorts). Gute eigene Wendungen folgen aus der eigenen Welt-Regel (81: ein Gegenstück macht alles nach) und sind ein Trick oder Geheimnis statt „sanft gewinnt“.
