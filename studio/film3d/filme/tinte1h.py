"""Kleine Helfer für beide Teile der Radiergummi-Story (570)."""
from filme.tintenwelt import *
def gum(D, F, v=-1, p=(0, -.35, -1.45), rot=(.3, .2, .4), gr=1.0): halte(D, F, 'gummi', v, p, rot, gr)
def feder(D, was, F, v=-1, p=(0, -.45, -1.35), rot=(.35, .25, 0), gr=1.0, tief=1.4):
    """Feder in der Hand: Hand greift den Schaft, Spitze nach unten"""
    h = Vector(hand_ort(F, v, p)); from mathutils import Euler; o = D[was]; e = Euler(rot); o.rotation_euler = rot; o.location = h - e.to_matrix() @ Vector((0, 0, tief * gr)); o.scale = (gr * (2.2 if was == 'riesenstift' else 1),) * 3; zeig(o, True)
def hell(D, st=1.0): D['sonne'].data.energy *= st; D['kalt'].data.energy *= st
