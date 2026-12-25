#!/usr/bin/env python3
"""Erzähler mit Akzent: python3 studio/legenden/akzent/akzent.py STORY.json → druckt den Pfad der Vorlage (WAV).

Das Feld "akzent" der Geschichte (Name aus akzente.json) wählt das Land. Eine freie Kokoro-Computerstimme spricht ein
paar Sätze in der Landessprache; diese Aufnahme ist die Vorlage für den Erzähler (RRYUM_VORLAGE in studio/tts.py).
Nie die Stimme eines echten Menschen. Ohne Feld "akzent": keine Ausgabe, normale Erzählerstimme."""
import hashlib, json, os, subprocess, sys
from pathlib import Path

HIER = Path(__file__).resolve().parent
sys.path.insert(0, str(HIER.parents[1]))
import tts  # noqa: E402

name = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8")).get("akzent")
if name:
    a = json.loads((HIER / "akzente.json").read_text(encoding="utf-8")).get(name)
    if not a:
        sys.exit(f"Akzent „{name}“ fehlt in akzente.json")
    ziel = tts.cache_dir() / "akzent" / f"{name}-{hashlib.sha256(json.dumps(a, sort_keys=True).encode()).hexdigest()[:10]}.wav"
    if not ziel.is_file():
        ziel.parent.mkdir(parents=True, exist_ok=True); teil = ziel.with_suffix(".teil.wav")
        if a.get("piper"):  # Land ohne Kokoro-Stimme: freie Piper-Stimme (nur Stimmen mit CC0-Datensatz)
            import urllib.request
            modell = tts.cache_dir() / (a["piper"].rsplit("/", 1)[1] + ".onnx")
            for q in (Path(str(modell) + ".json"), modell):
                if not q.is_file():
                    urllib.request.urlretrieve("https://huggingface.co/rhasspy/piper-voices/resolve/main/" + a["piper"].rsplit("/", 1)[0] + "/" + q.name, str(q) + ".teil"); os.replace(str(q) + ".teil", q)
            befehl = [str(tts.cache_dir() / "piper-venv" / "bin" / "python"), "-I", str(HIER / "vorlage_piper.py"), str(modell), a["text"], str(teil)]
        else:
            k = tts.ensure_kokoro(); befehl = [str(k["python"]), "-I", str(HIER / "vorlage.py"), str(k["modell"]), str(k["stimmen"]), a["stimme"], a["lang"], a["text"], str(teil)]
        r = subprocess.run(befehl, capture_output=True, text=True)
        if r.returncode:
            sys.exit(r.stderr[-600:])
        os.replace(teil, ziel)
    print(ziel)
