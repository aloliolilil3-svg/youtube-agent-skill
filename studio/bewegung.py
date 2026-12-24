#!/usr/bin/env python3
"""Prüft Satz für Satz, ob im Bild genug passiert (Regel des Besitzers vom 23.12.2026: in jedem Satz bewegt sich etwas, das zum Satz passt).

    python3 studio/bewegung.py --film FILM.mp4 --zeiten zeiten.json [--alle]

Misst im fertigen Film, wie stark sich das Bild von Bild zu Bild ändert (klein gerechnet, in Graustufen) und wie viele Schnitte in einem Satz liegen.
Zeigt Sätze, in denen kaum etwas passiert, und wie schnell der Anfang losgeht (erste Sekunde). Endet mit 1, wenn etwas zu ruhig ist.
"""
import argparse, json, pathlib, subprocess, sys

B, H, FPS = 54, 96, 15
RUHIG = 0.35        # mittlere Änderung (0–255) je Bild, darunter wirkt ein Satz wie ein Standbild
ANFANG = 0.8        # so viel soll sich in der ersten Sekunde mindestens ändern


def aenderungen(film: pathlib.Path) -> list[float]:
    """Mittlere Helligkeitsänderung zwischen aufeinanderfolgenden Bildern (15 Bilder/s, ohne Untertitelband)."""
    roh = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(film), '-vf', f'fps={FPS},scale={B}:{H},format=gray', '-f', 'rawvideo', '-'], check=True, capture_output=True).stdout
    n, je = len(roh) // (B * H), []
    band = range(int(H * 0.55) * B, int(H * 0.63) * B)      # dort stehen die Untertitel: zählt nicht als Bewegung
    zaehlt = [i for i in range(B * H) if i not in band]
    try:
        import numpy as np
        x = np.frombuffer(roh, dtype='uint8')[: n * B * H].reshape(n, B * H).astype('int16')[:, zaehlt]
        je = [0.0] + [float(v) for v in np.abs(np.diff(x, axis=0)).mean(axis=1)]
    except ImportError:
        for k in range(n):
            a, b = roh[(k - 1) * B * H:k * B * H], roh[k * B * H:(k + 1) * B * H]
            je.append(0.0 if k == 0 else sum(abs(a[i] - b[i]) for i in zaehlt) / len(zaehlt))
    return je


def bewerte(werte: list[float], saetze: list[dict], schnitt: float = 9.0) -> list[dict]:
    """Je Satz: ruhige Bewegung (ohne Schnitte), Zahl der Schnitte, längste Ruhe in Sekunden.

    Ein Schnitt ist ein einzelner Ausschlag: deutlich größer als das Bild davor und danach. Bleibt die Änderung über
    viele Bilder hoch (Sturm, Wirbel, schnelle Fahrt), ist das Bewegung und kein Schnitt."""
    aus = []
    ist = [v >= schnitt and all(n < v * 0.6 for n in werte[max(0, k - 1):k] + werte[k + 1:k + 2]) for k, v in enumerate(werte)]
    for i, s in enumerate(saetze):
        a = int(s['start'] * FPS)
        b = int((saetze[i + 1]['start'] if i + 1 < len(saetze) else s['ende']) * FPS)
        w = werte[a + 1:max(b, a + 2)] or [0.0]
        cut = ist[a + 1:max(b, a + 2)] or [False]
        ohne = [v for v, c in zip(w, cut) if not c] or [0.0]
        lang = lauf = 0
        for v in w:
            lauf = lauf + 1 if v < RUHIG * 0.5 else 0
            lang = max(lang, lauf)
        aus.append({'nr': s['nr'], 'text': s['text'], 'start': s['start'], 'bewegung': sum(ohne) / len(ohne), 'schnitte': sum(cut), 'ruhe': lang / FPS})
    return aus


def main(argv=None) -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('--film', required=True, type=pathlib.Path)
    p.add_argument('--zeiten', required=True, type=pathlib.Path)
    p.add_argument('--alle', action='store_true', help='alle Sätze zeigen, nicht nur die ruhigen')
    a = p.parse_args(argv)
    for d in (a.film, a.zeiten):
        if not d.is_file():
            print(f'Fehler: {d} gibt es nicht.', file=sys.stderr)
            return 2
    werte = aenderungen(a.film)
    liste = bewerte(werte, json.loads(a.zeiten.read_text(encoding='utf-8'))['saetze'])
    eins = sum(werte[1:FPS + 1]) / FPS
    ruhig = [x for x in liste if x['bewegung'] < RUHIG or x['ruhe'] > 1.0]
    for x in (liste if a.alle else ruhig):
        print(f"{'ZU RUHIG ' if x in ruhig else '         '}Satz {x['nr']:>2} ({x['start']:6.1f} s): Bewegung {x['bewegung']:5.2f}, Schnitte {x['schnitte']}, längste Ruhe {x['ruhe']:.1f} s – {x['text'][:60]}")
    schwach = eins < ANFANG
    print(f"Anfang: Bewegung in der ersten Sekunde {eins:.2f}{' – ZU SCHWACH' if schwach else ' – gut'}")
    print(f"{len(liste)} Sätze geprüft, {len(ruhig)} zu ruhig.")
    return 1 if ruhig or schwach else 0


if __name__ == '__main__':
    sys.exit(main())
