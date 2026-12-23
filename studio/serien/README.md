# Serien und Figuren

Damit jede Figur in jedem Video gleich aussieht und keine offene Frage verloren geht.

- `figuren.json` – Steckbriefe: Rolle, Fähigkeit, Schwäche, Merkmale und das genaue Aussehen (der Block, der im
  Drehbuch unter „figuren“ steht).
- `serien.json` – Serien mit Regel, Folgen (mit Stand), offenen Fäden und gemeinsamen Dingen der Welt
  (rote Kronen-Briefe, Götterhände, „PART N COMING SOON…“).

## Benutzen
```bash
python3 studio/serien.py liste          # alles auf einen Blick
python3 studio/serien.py figur max      # Steckbrief + fertiger Block fürs Drehbuch
python3 studio/serien.py serie made-to-match
python3 studio/serien.py pruefen        # weicht ein Drehbuch vom Aussehen ab?
```

## Regeln
1. **Vor** einer neuen Folge: Figuren von hier genau übernehmen, offene Fäden ansehen.
2. **Nach** jedem Film: neue Figuren (mit genauem Block aus dem Drehbuch), Folge und Stand eintragen, dann
   `python3 studio/serien.py pruefen --strikt`.
3. Verändert sich eine Figur mit Absicht (z. B. Fern aus Lehm), kommt der Drehbuch-Name unter „varianten“.
4. Heißen in einer Serie zwei Personen im Drehbuch gleich (z. B. „papa“), steht bei der Figur unter „drehbuecher“,
   in welchen Dateien sie gemeint ist.
5. Eigene Figuren, keine fremden Vorbilder (FORMAT.md §9); „Merkmale“ nennt auch, was die Figur **nie** trägt.
