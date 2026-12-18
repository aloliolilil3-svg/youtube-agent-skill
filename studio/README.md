# Studio – tägliche Roblox-Story-Shorts

Ablauf pro Video:
1. `stories/NNN-*.json` – Geschichte (Titel, Hook, Sprechtext, Beschreibung, Hashtags)
2. `tts.py` – erzeugt die deutsche Stimme (Google Cloud Text-to-Speech)
3. `make_video.py` – schneidet Gameplay auf 9:16, legt Stimme + große Untertitel darüber

```bash
python3 studio/tts.py --story studio/stories/001-zahl-ueber-dem-kopf.json --out work/001.mp3
python3 studio/make_video.py --story studio/stories/001-zahl-ueber-dem-kopf.json \
    --voice work/001.mp3 --gameplay gameplay/ --out videos/001.mp4
```

Gameplay liegt als Release „gameplay“ in diesem Repository (Dateien bis 2 GB).
