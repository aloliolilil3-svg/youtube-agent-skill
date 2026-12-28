"""Gemeinsame Gesprächs-Bilder für 548 (Film mit Dialogen, kein Erzähler)."""
from filme.uhrwelt import *; import mund
mund.MUND.wer = dict(fels='fels_', leo='leo', tim='tim', timm='timm', alter='alter', glut='glut', stern='stern', tuerw='tuerw', schg='schg', sf='sf')
def zwei(D, T, le='neutral', ti='neutral', bl=(.35, -.25), bt=(-.35, .35), kL=(.12, 0, .15), kT=(-.28, 0, -.15), aL=(.35, .30), aR=(.1, .1), tL=(.1, .1), tR=(.2, .2)):
    """Leo und Tim reden miteinander (Leo links im Bild, Tim rechts)"""
    steh(D['leo'], -1.45, -4.0, .62, T, 0, le, bl, kopf=kL, aL=aL, aR=aR); steh(D['tim'], 1.45, -4.2, -.62, T, 1, ti, bt, kopf=kT, aL=tL, aR=tR)
def auf_leo(D, t, d=2.2, roll=.03, watt=520, weit=0.0): ges(D, (3, -9, 6), (-1.4, -4, 4.4), watt); fk(t, d, ((1.9, -9.0 - weit, 3.6), (-1.35, -4, 4.35)), ((1.6, -8.4 - weit, 3.8), (-1.35, -4, 4.4)), 40, roll, None, None, .4)
def auf_tim(D, t, d=2.2, roll=-.03, watt=520): ges(D, (-3, -9, 6), (1.4, -4, 3.2), watt); fk(t, d, ((-1.5, -8.2, 4.7), (1.4, -4.2, 3.15)), ((-1.2, -7.7, 4.6), (1.4, -4.2, 3.2)), 40, roll, None, None, .4)
def beide(D, t, d=2.2, roll=.0, watt=650): ges(D, (-2, -11, 6), (0, -4, 3.4), watt); fk(t, d, ((.3, -12.6, 2.6), (0, -4, 3.6)), ((.1, -11.8, 2.7), (0, -4, 3.6)), 46, roll, None, None, .5)
def kopf_nah(D, M, t, d, ab=(.9, -9.0, -1.5), hin=(.5, -7.4, -1.1), fov=46, roll=.03, hoehe=.3, beben=.05):
    """Monsterkopf bildfüllend: Kamera in Monstermaßen vor dem Gesicht"""
    g = M.w.scale[0]; c = Vector([float(q) for q in M.ort('kopf', (0, -.9, 9.0 + hoehe))]); r = Matrix.Rotation(M.w.rotation_euler[2], 3, 'Z'); fk(t, d, (tuple(c + r @ Vector(ab) * g), tuple(c)), (tuple(c + r @ Vector(hin) * g), tuple(c)), fov, roll, None, None, .5 * min(3, g), 0, beben * g); return c
def monsterlicht(D, M, watt=900, c=(1, .85, .7)):
    g = M.w.scale[0]; k = Vector([float(q) for q in M.ort('kopf', (0, -.9, 9.2))]); r = Matrix.Rotation(M.w.rotation_euler[2], 3, 'Z'); ges(D, tuple(k + r @ Vector((-3.5, -6, 2.5)) * g), tuple(k), watt * g * g, c)
