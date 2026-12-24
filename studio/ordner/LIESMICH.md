# Video-Ordner

Private Seiten „Rryum Video-Ordner“, „… 2“, „… 3“: je Video Bild, Vorschau, „Video speichern“, Kopier-Knöpfe für Titel,
kleinen Text und Hashtags, automatische Marke „Geöffnet“. Wunsch des Besitzers vom 24.12.2026 – jedes neue Video kommt dazu.

Ablauf je Video: Zettel schreiben → `bauen.py --ohne` (Bild + Teile zu 30 MB, `alle.json`) → `liste.py` (nennt Ordner und
offene Teile) → Teile als Dateien der Seite hochladen (`upload_asset`, höchstens 63 MB je Aufruf) → `liste.py` noch einmal
(findet die Adressen per Prüfsumme) → `videos.json` und `bild.jpg` veröffentlichen → Link mit dem Video schicken.

Grenzen: 1 GB hochgeladene Dateien je Seite (darum mehrere Ordner, voll ab 1000 MB), 256 MB für die Seite selbst.
