"""Film-Ablauf: Einstellungen (Shots) mit Zeiten, Kamera, Posen -> Einzelbilder. Jede Einstellung hat eigene Blender-Bildnummern (kein Verwischen über den Schnitt)."""
import sys, json, time, os, subprocess
from kern import *
FPS = 30
class Zeit:
    """Wortzeiten: Z('S03~duck') = Sekunde des Wortes, Z('S03') = Satzanfang, Z('S03.ende')"""
    def __init__(s, pfad): s.d = json.load(open(pfad)); s.s = {q['nr']: q for q in s.d['saetze']}; s.ende = s.d['saetze'][-1]['ende']
    def __call__(s, a, plus=0.0):
        if not isinstance(a, str): return a + plus
        n = int(a[1:3]); q = s.s[n]
        if a.endswith('.ende'): return q['ende'] + plus
        if '~' in a:
            w = a.split('~')[1].lower()
            for x in q['woerter']:
                if ''.join(c for c in x['wort'].lower() if c.isalnum()) == w: return x['start'] + plus
            raise SystemExit(f'Wort fehlt: {a}: {[x["wort"] for x in q["woerter"]]}')
        return q['start'] + plus
class Einst:
    def __init__(s, name, von, ort, tu, start=None): s.name = name; s.von = von; s.ort = ort; s.tu = tu; s.start = start
def wackel(t, st=1.0, saat=0.0): return Vector((math.sin(t * 1.3 + saat) * .6 + math.sin(t * 2.9 + 2 * saat) * .4, math.sin(t * 1.1 + 4 + saat) * .5, math.sin(t * 1.7 + 1 + saat) * .6 + math.sin(t * 3.7 + saat) * .25)) * .035 * st
def alle_beweglich(): return [o for o in bpy.context.scene.objects if o.type in ('EMPTY', 'CAMERA', 'LIGHT') or o.get('beweglich')]
def blick(s, e, f):
    import kamerablick; n, i, wer = kamerablick.zaehl(s)
    if n + i >= 5: print(f'KAMERA {e.name} Bild {f} ({f / FPS:.1f}s): nah {n}, von innen {i}', wer, flush=True)
def rechne_film(orte, E, ende, ziel, br=720, ho=1280, proben=8, nur=None, bilder=None, teil=(0, 1), schritt=1, scharf=False):
    """orte = {name: baufunktion() -> dict der Dinge}; E = Einstellungen; bilder = Liste Sekunden (Vorschau) statt aller Bilder"""
    os.makedirs(ziel, exist_ok=True); en = 'jpg' if scharf and bilder is None else 'png'; E = sorted(E, key=lambda e: e.von); G = [(e, round(e.von * FPS), round((E[i + 1].von if i + 1 < len(E) else ende) * FPS)) for i, e in enumerate(E)]; auftrag = []
    for i, (e, a, b) in enumerate(G):
        F = range(a, b, schritt) if bilder is None else [f for f in (round(x * FPS) for x in bilder) if a <= f < b]
        F = [f for f in F if not os.path.exists(f'{ziel}/{f:05d}.{en}')]
        if nur and e.name not in nur: continue
        if F: auftrag.append((i, e, a, b, F))
    if os.environ.get('RUECK'): auftrag.reverse()
    MERK = os.environ.get('MERK'); frei = lambda f: not MERK or not os.path.exists(f'{MERK}/{f:05d}')  # MERK=ordner: zwei Prozesse teilen sich die Bilder, jedes Bild nimmt sich genau einer
    def nimm(f):
        if not MERK: return True
        try: os.close(os.open(f'{MERK}/{f:05d}', os.O_CREAT | os.O_EXCL)); return True
        except FileExistsError: return False
    n = sum(len(q[4]) for q in auftrag); print(f'{n} Bilder, {len(auftrag)} Einstellungen', flush=True); fertig = 0; t0 = time.time()
    for ort in dict.fromkeys(q[1].ort for q in auftrag):
        if not any(frei(f) for q in auftrag if q[1].ort == ort for f in q[4]): continue
        leer(); s = bpy.context.scene; D = orte[ort](); rechnen(br, ho, proben, not scharf); s.render.image_settings.file_format = 'JPEG' if en == 'jpg' else 'PNG'; s.render.image_settings.quality = 96; c = s.cycles; c.adaptive_threshold = .1; c.use_fast_gi = True; c.fast_gi_method = 'REPLACE'; c.ao_bounces_render = D.get('_ao', 1); c.denoising_prefilter = os.environ.get('VORFILTER', 'FAST'); c.samples = D.get('_proben', proben); c.use_adaptive_sampling = proben > 6; c.adaptive_min_samples = 4; c.denoising_quality = os.environ.get('RAUSCH', 'HIGH'); (scharf and not os.environ.get('LANGSAM')) and (setattr(c, 'use_light_tree', False), setattr(c, 'samples', int(os.environ.get('PROBEN', min(c.samples, 2))))); kamera((0, -10, 3), (0, 0, 3)); sicht = {o.name: o.hide_render for o in s.objects}
        for i, e, a, b, F in auftrag:
            if e.ort != ort or not any(map(frei, F)): continue
            for o in s.objects: o.animation_data_clear(); o.hide_render = sicht.get(o.name, False)
            if e.start: e.start(D)
            basis = 10000 * (i % 90); O = alle_beweglich()
            for f in [] if scharf else sorted({g for x in F for g in (x - 1, x, x + 1)}):
                bpy.app.driver_namespace.__setitem__('T', f / FPS); e.tu(D, f / FPS - e.von, f / FPS)
                for o in O: o.keyframe_insert('location', frame=basis + f - a + 5); o.keyframe_insert('rotation_quaternion' if o.rotation_mode == 'QUATERNION' else 'rotation_euler', frame=basis + f - a + 5); o.keyframe_insert('scale', frame=basis + f - a + 5) if o.type == 'EMPTY' else None
            K = s.camera; T_ = lambda x: bpy.app.driver_namespace.__setitem__('T', x); sw = None
            if scharf and not os.environ.get('OHNE_SCHWUNG'): import schwung as sw; sw.einbauen()
            if os.environ.get('TROCKEN'):  # Trockenlauf: jedes Bild nur stellen, nicht rechnen; meldet den ersten Fehler je Einstellung
                for f in F:
                    try: T_(f / FPS); (sw.tu(D, e, f, a, b, FPS, T_) if sw else e.tu(D, f / FPS - e.von, f / FPS)); s.camera.location.x; bpy.context.view_layer.name; f % 3 or blick(s, e, f)
                    except BaseException as x: import traceback; print(f'FEHLER {e.name} Bild {f}: {type(x).__name__} {x}', traceback.format_exc().splitlines()[-3:], flush=True); break
                else: fertig += len(F)
                continue
            for f in F:
                if not nimm(f): continue
                scharf or s.frame_set(basis + f - a + 5); T_(f / FPS); (sw.tu(D, e, f, a, b, FPS, T_) if sw else e.tu(D, f / FPS - e.von, f / FPS)); p = f'{ziel}/{f:05d}.{en}'; s.render.filepath = p + '.t.' + en; bpy.ops.render.render(write_still=True); os.replace(p + '.t.' + en, p); fertig += 1
                if fertig % 10 == 0 or fertig < 4: print(f'BILD {fertig}/{n} {e.name} {f} {(time.time() - t0) / fertig:.1f}s/Bild', flush=True)
    if os.environ.get('TROCKEN'): print(f'TROCKEN {fertig} von {n} Bildern ohne Fehler', flush=True)
def untertitel(zeiten, pfad, br=1080, ho=1920, hoehe=.73):
    """Seit 29.12. (Beispiel des Besitzers): breite fette weiße Schrift, dicker schwarzer Rand, Schatten, bei 73 % Höhe. Erzähler: 2–3 Wörter. Figuren (Feld wer, nicht erz): der ganze kurze Satz, höchstens zwei Zeilen"""
    d = json.load(open(zeiten)); L = []; Z = 17
    for s in d['saetze']:
        W = s['woerter']; i = 0; figur_ = s.get('wer', 'erz') != 'erz'; laenge = lambda V: len(' '.join(w['wort'] for w in V))
        while i < len(W):
            n = 1
            if figur_:  # bis zum Satzende oder bis zwei Zeilen voll sind
                while i + n < len(W) and laenge(W[i:i + n + 1]) <= 2 * Z - 3 and not W[i + n - 1]['wort'].rstrip().endswith(('.', '!', '?')): n += 1
            else:
                while i + n < len(W) and n < 3 and laenge(W[i:i + n + 1]) <= 13 and not W[i + n - 1]['wort'].rstrip().endswith((',', '.', '!', '?')): n += 1
            V = [w['wort'] for w in W[i:i + n]]; t = ' '.join(V)
            if len(t) > Z: k = min(range(1, len(V)), key=lambda q: abs(len(' '.join(V[:q])) - len(' '.join(V[q:])))) if len(V) > 1 else 0; t = ' '.join(V[:k]) + '\\N' + ' '.join(V[k:]) if k else t
            e = W[i + n]['start'] if i + n < len(W) else s['ende'] + .12; L.append((W[i]['start'], e, t.rstrip(',.') if not t.endswith('...') else t)); i += n
    L = [(a, min(b, L[k + 1][0]) if k + 1 < len(L) else b, t) for k, (a, b, t) in enumerate(L)]  # nie zwei Untertitel zugleich (dichte deutsche Sätze)
    f = lambda t: f'{int(t // 3600)}:{int(t % 3600 // 60):02d}:{t % 60:05.2f}'
    o = f'[Script Info]\nPlayResX: {br}\nPlayResY: {ho}\nWrapStyle: 2\nScaledBorderAndShadow: yes\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: U,Noto Sans,120,&H00FFFFFF,&H00FFFFFF,&H00000000,&H60000000,0,0,0,0,114,100,1,0,1,11,5,5,20,20,0,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n'
    tief = [tuple(float(x) for x in q.split('-')) for q in os.environ.get('TIEF', '').split(',') if q]  # TIEF="39.2-43.9": dort stehen die Untertitel weiter unten (Schrift im Bild)
    hh = lambda t: .885 if any(x <= t < y for x, y in tief) else hoehe
    eng = lambda t: (lambda n: f'\\fscx{114 * 18 / n:.0f}\\fscy{100 * 18 / n:.0f}' if n > 18 else '')(max(map(len, t.split('\\N'))))  # sehr lange Wörter kleiner, damit nichts aus dem Bild ragt
    o += ''.join(f'Dialogue: 0,{f(a)},{f(b)},U,,0,0,0,,{{\\b800{eng(t)}\\pos({br // 2},{int(ho * hh(a))})}}{t}\n' for a, b, t in L); open(pfad, 'w').write(o); return L
FARBE = 'eq=contrast=1.10:saturation=1.26:gamma=1.02,colorbalance=rs=-.015:bs=.03:rh=.03:bh=-.035'
DUNKEL = "eq=contrast=1.09:saturation=1.19:gamma=1.0,colorbalance=rs=-.01:bs=.025:rh=.02:bh=-.02,vignette=angle=0.35"  # milder seit 28.12.: Schatten behalten Zeichnung (Handy)
def schneiden(bilder, zeiten, ton, ziel, dauer, farbe=None):
    master = bilder.endswith('.mp4'); hell = not master and not os.path.exists(bilder + '/00000.jpg'); en = 'png' if hell else 'jpg'; farbe = farbe or (FARBE if hell else DUNKEL); gl = '0.35' if hell else '0.22'; us = '0.7' if hell else '0.45'
    a = zeiten.replace('.json', '.ass'); untertitel(zeiten, a)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *(['-i', bilder] if master else ['-framerate', str(FPS), '-i', bilder + '/%05d.' + en]), '-i', ton, '-t', f'{dauer:.3f}', '-filter_complex', f"[0:v]format=gbrp,split[a][b];[b]gblur=sigma=14,lutrgb=r='max(val-150\\,0)*0.9':g='max(val-150\\,0)*0.8':b='max(val-160\\,0)*0.7'[g];[a][g]blend=all_mode=screen:all_opacity={gl},{farbe},scale=1080:1920:flags=lanczos,unsharp=5:5:{us},subtitles=f={a}:fontsdir={HIER}/schrift,format=yuv420p[v]", '-map', '[v]', '-map', '1:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-maxrate', '24M', '-bufsize', '48M', '-c:a', 'copy', '-movflags', '+faststart', ziel], check=True, stdin=subprocess.DEVNULL)
