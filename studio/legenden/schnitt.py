#!/usr/bin/env python3
"""schnitt.py --film bild.mp4 --stimme stimme.mp3 --plan plan.json --out NAME-en.mp4 [--musik 5] [--lufs -13.5]

Letzter Schritt der Serie „Legenden der Welt“: Bild (Untertitel sind schon drin) + Gruselstimme (gruselstimme.py) +
eigene Geräusche und Gruselmusik (Ton-Plan aus render.cjs --plan). --musik = so viele dB lauter als sonst (Wunsch des
Besitzers: Gruselmusik soll man hören). Prüft Länge (≤ 60 s), Lautheit und Spitze."""
import argparse, json, pathlib, re, subprocess, sys, tempfile
import numpy as np
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent / 'ton'))
import mischen
def messe(p, f):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(p), '-af', f, '-f', 'null', '-'], capture_output=True, text=True).stderr; return e
def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    for x in ('film', 'stimme', 'plan', 'out'): ap.add_argument('--' + x, required=True, type=pathlib.Path)
    ap.add_argument('--musik', type=float, default=5); ap.add_argument('--lufs', type=float, default=-13.5); a = ap.parse_args()
    dauer = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(a.film)], capture_output=True, text=True, check=True).stdout)
    if dauer > 59.95: sys.exit(f'{dauer:.1f} s – länger als eine Minute, bitte kürzen oder teilen.')
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(a.stimme), '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    v = np.frombuffer(r, dtype='<f4').astype(float); n = round(dauer * 48000); v = np.pad(v, (0, max(0, n - len(v))))[:n]; st = np.stack([v, v], 1); laut = mischen.geraeusche.lautheit(st, integriert=True)
    sp = mischen.baue_spuren(mischen.lade_plan(a.plan), dauer, laut, stimme=st)
    for c in sp.liste:
        if c['hoerbar_lu'] < mischen.KAUM_HOERBAR_LU: print(f"Hinweis: „{c['geraeusch']}“ bei {c['t']:.1f} s ist unter der Stimme kaum hörbar – in eine Sprechpause legen.")
    with tempfile.TemporaryDirectory() as t:
        t = pathlib.Path(t); g1 = mischen.schreibe_wav24(t / 'g.wav', sp.geraeusche); g2 = mischen.schreibe_wav24(t / 'b.wav', sp.bett * 10 ** (a.musik / 20))
        af = mischen.filter_ton('[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,apad=whole_dur=%.3f' % dauer, '1:a', '2:a', (g1, g2))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(a.stimme), '-i', str(t / 'g.wav'), '-i', str(t / 'b.wav'), '-filter_complex', af, '-map', '[a]', '-t', f'{dauer:.3f}', '-c:a', 'pcm_s24le', str(t / 'm.wav')], check=True)
        i = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', messe(t / 'm.wav', 'ebur128'))[-1]); d = a.lufs - i
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(a.film), '-i', str(t / 'm.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', f'volume={d:.2f}dB,aresample=192000,alimiter=limit=0.8:attack=1:release=60:level=false,aresample=48000,afade=t=out:st={dauer - 0.25:.3f}:d=0.25', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', str(a.out)], check=True)
    e = messe(a.out, 'ebur128=peak=true'); print(f"{a.out.name}: {dauer:.1f} s, {re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1]} LUFS, Spitze {re.findall(r'Peak:\s+(-?[\d.]+) dBFS', e)[-1]} dBFS, {len(sp.liste)} Geräusche, {len(sp.teppiche)} Teppiche")
if __name__ == '__main__': main()
