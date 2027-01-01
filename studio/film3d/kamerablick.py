"""Prüft im Trockenlauf, ob die Kamera in einer Wand, einem Haus oder einer Figur steckt (Bild wäre schwarz oder einfarbig).
neun Strahlen durch das Bild; zählt Treffer ganz nah (< NAH) und Flächen, die man von INNEN sieht (Rückseite, < 30 weit)."""
import bpy
from mathutils import Vector
NAH = .45
def drin(ob, o):
    """steht die Kamera im Kasten des Gegenstands?"""
    B = [ob.matrix_world @ Vector(v) for v in ob.bound_box]; return all(min(v[k] for v in B) - .1 <= o[k] <= max(v[k] for v in B) + .1 for k in range(3))
def zaehl(s):
    dg = bpy.context.evaluated_depsgraph_get(); dg.update(); c = s.camera.evaluated_get(dg); M = c.matrix_world; o = M.translation.copy(); E = [M @ v for v in s.camera.data.view_frame(scene=s)]; m = sum(E, Vector()) / 4; r = (E[0] - E[3]) / 2; u = (E[0] - E[1]) / 2; nah = innen = 0; wer = {}
    for i in (-.7, 0, .7):
        for j in (-.7, 0, .7):
            d = (m + r * i + u * j - o).normalized(); p = o.copy(); weg = 0.0
            for _ in range(12):
                hit, ort, n, _i, ob, _m = s.ray_cast(dg, p, d, distance=30 - weg)
                if not hit: break
                weg += (ort - p).length
                if ob.hide_render or not ob.visible_camera or ob.visible_shadow is False and ob.name.startswith('klar'): p = ort + d * 1e-3; continue
                if weg < NAH: nah += 1; wer[ob.name] = wer.get(ob.name, 0) + 1
                elif n.dot(d) > 0 and drin(ob, o): innen += 1; wer[ob.name] = wer.get(ob.name, 0) + 1
                break
    return nah, innen, wer
