#!/usr/bin/env python3
"""titelbild.py FILM.mp4 SEKUNDE "TEXT MIT *GELB*" AUS.jpg [hoehe 0..1]
TikTok-Titelbild 1080x1920: starkes Filmbild, 2-5 große Wörter, kleine Krone. Alles Wichtige liegt in der Mitte (y 240-1680),
denn im Profil schneidet TikTok oben und unten ab. '|' = neue Zeile."""
import sys, subprocess, io, os
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
H = os.path.dirname(os.path.abspath(__file__))
film, sek, text, aus = sys.argv[1:5]; wo = float(sys.argv[5]) if len(sys.argv) > 5 else .15
roh = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-ss', sek, '-i', film, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], capture_output=True, check=True).stdout
b = Image.open(io.BytesIO(roh)).convert('RGB').resize((1080, 1920))
b = ImageEnhance.Color(ImageEnhance.Brightness(b).enhance(1.18)).enhance(1.15)
zeilen = text.split('|'); gr = 250
def f(g): return ImageFont.truetype(H + '/fonts/LilitaOne-Regular.ttf', g)
while max(f(gr).getlength(z.replace('*', '')) for z in zeilen) > 940: gr -= 4
d = ImageDraw.Draw(b); y = int(1920 * wo)
for z in zeilen:
    x = (1080 - f(gr).getlength(z.replace('*', ''))) / 2
    for i, t in enumerate(z.split('*')):
        d.text((x, y), t, font=f(gr), fill='#ffd81f' if i % 2 else 'white', stroke_width=max(8, gr // 13), stroke_fill='black'); x += f(gr).getlength(t)
    y += int(gr * 1.02)
k = Image.open(H + '/marke/profilbild-krone.png').convert('RGB').resize((170, 170)); m = Image.new('L', (170, 170)); ImageDraw.Draw(m).ellipse((3, 3, 167, 167), fill=255)
b.paste(k, (45, 1475 if wo < .4 else 275), m); b.save(aus, quality=92)
