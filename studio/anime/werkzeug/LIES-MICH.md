# Anime ohne Credits (seit 24.12.2026)
Alles rechnet auf dem eigenen Rechner (4 Kerne, kein Grafikchip). Modelle kommen von huggingface.co, Lizenzen erlauben die Nutzung.
1. **Umgebung:** micromamba von conda.anaconda.org, Kanal conda-forge: python 3.12, pytorch (cpu_mkl), diffusers, transformers, safetensors.
2. **Bilder:** cagliostrolab/animagine-xl-4.0 + tianweiy/DMD2 (4-Schritt-Zusatz), einmal mit `mischen.py` in kleine Stücke umrechnen,
   dann `malen.sh AUFTRAG.json ZIEL`. 768 × 1344, 4 Schritte, 85–165 s je Bild. Mit SDXL-Lightning statt DMD2 wurde es verwaschen.
3. **Bewegungs-Text:** `SKRIPT=texte.py malen.sh AUFTRAG.json wt` (holt den Sprachteil schichtweise aus dem Netz, ca. 95 s).
4. **Clip aus einem Bild:** yetter-ai/Wan2.2-TI2V-5B-Turbo-Diffusers, `SKRIPT=film.py malen.sh AUFTRAG.json ZIEL` (4 Schritte).
**Lernpunkte:** Menschen und Löwen-Menschen gelingen, reine Tier-Statuen kaum. Texte wie Stichwörter (höchstens ca. 25), keine Marken.
Speicher: nie Bild- und Clip-Modell gleichzeitig; immer 5 GB Platte frei lassen (volle Platte hat am 24.12. einen Film angehalten);
`oom_score_adj 900`, damit bei Speichermangel nur das Mal-Programm stirbt, nicht die Videos.

- `schnitt.py LISTE.py ZIEL.mp4 [von bis]` = Schnitt mit Zoom, Wackeln, Tempolinien, Tusche-Blitzen, Funken, Schrift und eigenen Geräuschen; Schnittliste Kampf 06 = `t06.py`. `nacht1.sh` = Bilder nachbessern, Texte, Clips nacheinander.
