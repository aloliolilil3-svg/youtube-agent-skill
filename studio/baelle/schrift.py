"""schrift.py ZIEL → Buchstaben (LilitaOne) als Graustufen für baelle.c: 95 Zeichen, zwei Größen."""
import struct, sys, pathlib
from PIL import Image, ImageDraw, ImageFont
F = pathlib.Path(__file__).resolve().parent.parent / 'fonts/LilitaOne-Regular.ttf'
with open(sys.argv[1], 'wb') as o:
    for g in (180, 60):
        f = ImageFont.truetype(str(F), g); h = int(g * 1.3)
        for z in range(32, 127):
            b = max(1, round(f.getlength(chr(z)))); im = Image.new('L', (b + 4, h)); ImageDraw.Draw(im).text((2, 0), chr(z), font=f, fill=255)
            o.write(struct.pack('<iii', b, b + 4, h)); o.write(im.tobytes())
