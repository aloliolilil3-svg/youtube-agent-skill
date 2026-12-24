# Video-Ordner

Private Seiten „Rryum Video-Ordner“, „… 2“, „… 3“: je Video Bild, Vorschau, „Video speichern“, Kopier-Knöpfe für Titel,
kleinen Text und Hashtags, automatische Marke „Geöffnet“. Wunsch des Besitzers vom 24.12.2026 – jedes neue Video kommt dazu.

Ablauf je Video: Zettel schreiben → `bauen.py --ohne` (Bild + Teile zu 30 MB, `alle.json`) → `liste.py` (nennt Ordner und
offene Teile) → Teile als Dateien der Seite hochladen (`upload_asset`, höchstens 63 MB je Aufruf) → `liste.py` noch einmal
(findet die Adressen per Prüfsumme) → `videos.json` und `bild.jpg` veröffentlichen → Link mit dem Video schicken.

Grenzen: 1 GB hochgeladene Dateien je Seite (darum mehrere Ordner, voll ab 1000 MB), 256 MB für die Seite selbst.

## Ein Ordner, ein Link (Wunsch des Besitzers, 24.12.2026)
- **„Rryum Video-Ordner“ (früher „Ordner 3“) ist der eine Ordner für immer.** Er zeigt ALLE Videos, neueste Geschichte oben.
  Jedes neue Video kommt dort hinein; der Link ändert sich nie. Keine neue Haupt-Seite anlegen.
- Die früheren Ordner 1 und 2 sind nur noch **Lager** für große ältere Dateien. Der Hauptordner zeigt dafür Bild, Vorschau und
  Texte; „Video öffnen und sichern“ springt im Lager direkt zum richtigen Video (`#id`).
- Wird der Hauptordner voll (über 1000 MB), meldet `liste.py` „UMZUG“: älteste Videos zuerst ins nächste Lager legen und dort
  prüfen, erst danach die großen Teile im Hauptordner entfernen. Bild, Vorschau und Texte bleiben im Hauptordner.
- Vorschauen im Hauptordner: höchstens 215 MB zusammen (Seitengrenze 256 MB), danach fallen die ältesten Vorschauen weg.
