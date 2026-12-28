#!/usr/bin/env python3
"""Deutsche Stimme auf die Bilder eines englischen Films legen: jeder deutsche Satz beginnt, wo der englische beginnt.
  python3 studio/deutsch_fuegen.py ORDNER_SAETZE ZEITEN_EN.json STORY_DE.json ZIEL_ORDNER
ORDNER_SAETZE: satz-001.wav … von deutsch_sprechen.py. Schreibt ZIEL/stimme.mp3 und ZIEL/zeiten.json (danach wortzeiten.py mit RRYUM_ASR_SPRACHE=de).
Zu lange Sätze werden bis 1,16-fach schneller gesprochen; reicht das nicht, rutscht der nächste Satz etwas nach hinten (wird gemeldet)."""
import json, os, subprocess, sys, wave
import numpy as np
RATE = 24000; MAXTEMPO = 1.16; LUFT = .05
def lade(p, tempo=1.0):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', f'atempo={tempo:.4f}', '-ac', '1', '-ar', str(RATE), '-f', 'f32le', '-'], stdout=subprocess.PIPE, stdin=subprocess.DEVNULL, check=True); return np.frombuffer(r.stdout, np.float32).copy()
def knapp(x):  # Stille an beiden Enden weg
    h = RATE // 100; n = len(x) // h; e = np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1) + 1e-12); l = np.where(e > 10 ** (-46 / 20))[0]
    if not len(l): return x
    y = x[max(0, l[0] * h - h):min(len(x), (l[-1] + 4) * h)]; f = RATE // 200; y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f); return y
def kopfweg(x, satz):
    """Die Stimme setzt manchmal einen falschen Laut vor den Satz ("Offen, an deinem …"): kurzer Laut bis .6 s, dann Stille ab .14 s → weg. Nicht, wenn nach dem ersten Wort ein Satzzeichen steht."""
    if satz.split()[0][-1] in ',.:;!?…': return x, 0
    h = RATE // 100; n = len(x) // h; e = np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1) + 1e-12) < 10 ** (-42 / 20); i = 0
    for k in range(5, min(n, 75)):
        if e[k] and not e[:k].all():
            m = k
            while m < n and e[m]: m += 1
            if m - k >= 14 and m >= 45 and k <= 62 and (n - m) > 45: i = m
    y = knapp(x[max(0, i - 2) * h:]) if i else x
    return (y, i / 100) if i and len(satz) / (len(y) / RATE) <= 25 else (x, 0)  # Rest zu kurz für den Satz → es waren echte Wörter
def main():
    O, zen, sde, ziel = sys.argv[1:5]; en = json.load(open(zen))['saetze']; st = json.load(open(sde))['saetze']; assert len(en) == len(st), (len(en), len(st)); os.makedirs(ziel, exist_ok=True)
    ende_en = en[-1]['ende']; aus = np.zeros(int((ende_en + 6) * RATE), np.float32); t = 0; Z = []; schlimm = 0
    for i, (e, s) in enumerate(zip(en, st)):
        p = f'{O}/satz-{i + 1:03d}.wav'; x, weg = kopfweg(knapp(lade(p)), s); weg and print(f'   Satz {i + 1}: {weg:.2f} s falscher Laut am Anfang entfernt'); beginn = max(e['start'], t + LUFT if i else 0); platz = (en[i + 1]['start'] if i + 1 < len(en) else ende_en + .6) - beginn - LUFT; d = len(x) / RATE; tempo = min(MAXTEMPO, max(1.0, d / max(.2, platz)))
        if tempo > 1.005: x = kopfweg(knapp(lade(p, tempo)), s)[0]
        a = np.sqrt((x[np.abs(x) > .01] ** 2).mean()) if (np.abs(x) > .01).any() else .1; x = x * min(4, .10 / a); k = int(beginn * RATE); aus[k:k + len(x)] += x; t = beginn + len(x) / RATE; schlimm = max(schlimm, beginn - e['start']); Z.append({'nr': i + 1, 'text': s, 'start': round(beginn, 3), 'ende': round(t, 3)}); print(f"{i + 1:2d} {d:5.2f}s Platz {platz:5.2f} Tempo {tempo:.2f} spät {beginn - e['start']:+.2f} | {s}")
    aus = aus[:int((t + .12) * RATE)]; aus = np.clip(aus * (.89 / max(.01, np.abs(aus).max())), -1, 1); w = wave.open(ziel + '/stimme.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE); w.writeframes((aus * 32767).astype('<i2').tobytes()); w.close()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ziel + '/stimme.wav', '-c:a', 'libmp3lame', '-b:a', '192k', ziel + '/stimme.mp3'], check=True, stdin=subprocess.DEVNULL); os.unlink(ziel + '/stimme.wav')
    json.dump({'saetze': Z, 'dauer': round(len(aus) / RATE, 3)}, open(ziel + '/zeiten.json', 'w'), ensure_ascii=False, indent=1); print('Ende', round(t, 2), 'englisch', ende_en, 'größte Verspätung', round(schlimm, 2))
main()
