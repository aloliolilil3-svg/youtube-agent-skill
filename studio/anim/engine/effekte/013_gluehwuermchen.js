// Effekt für Film 013, Teil 3 (auch sonst nutzbar):
//   wuerfel_gluehwuermchen – die letzten bunten Würfel einer Zeichnung schweben wie Glühwürmchen langsam in den
//                            Abendhimmel: kleine leuchtende Würfel in Regenbogenfarben steigen in sanften Schlangen-
//                            linien auf, drehen sich, blinken weich und verglimmen oben (das warme Schlussbild).
// Reine Funktion der Zeit: jede Bahn ist eine Formel mit festem Zufall; die Würfel steigen in Schleifen immer wieder
// von unten auf, solange der Effekt läuft, und verglimmen danach.

import { registriereEffekt } from '../registry.js';
import { wuerfelWolke, leuchtWolke, klemm, glatt } from './013_bausteine.js';

const BUNT = ['#ff3b30', '#ff9500', '#ffd60a', '#34c759', '#30b0ff', '#5856d6', '#ff2d92', '#ffffff'];

registriereEffekt({
  name: 'wuerfel_gluehwuermchen', aliase: ['gluehwuermchen', 'wuerfel_steigen', 'fireflies'],
  beschreibung: 'Bunte Würfelchen schweben wie Glühwürmchen langsam in den (Abend-)Himmel: leuchtende kleine Würfel in Regenbogenfarben steigen in sanften Schlangenlinien um „an“/„pos“ auf, drehen sich, blinken weich und verglimmen oben – das warme Schlussbild nach einem Würfel-Zerfall (am schönsten mit Licht „daemmerung“ oder „nacht“).',
  standard_dauer: 4, nachlauf: 1.2,
  parameter: {
    anzahl: { typ: 'ganzzahl', min: 5, max: 300, standard: 60, beschreibung: 'Anzahl Würfelchen' },
    radius: { typ: 'zahl', min: 0.2, max: 15, standard: 2.2, beschreibung: 'Umkreis, in dem sie aufsteigen (m)' },
    hoehe: { typ: 'zahl', min: 0.5, max: 20, standard: 3.5, beschreibung: 'so hoch steigen sie, bis sie verglimmen (m)' },
    tempo: { typ: 'zahl', min: 0.05, max: 3, standard: 0.32, beschreibung: 'Steiggeschwindigkeit (m/s)' },
    wuerfel: { typ: 'zahl', min: 0.01, max: 0.3, standard: 0.04, beschreibung: 'Kantenlänge eines Würfelchens (m)' },
    farben: { typ: 'farben', beschreibung: 'eigene Farben (Standard: Regenbogen wie beim Würfel-Zerfall)' },
    leuchten: { typ: 'zahl', min: 0, max: 3, standard: 1.2, beschreibung: 'wie stark sie glühen (Lichthof)' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    g.userData.effekt013 = true;
    const r = ctx.zufall;
    const N = o.anzahl;
    const farben = o.farben && o.farben.length ? o.farben : BUNT;
    const T = Array.from({ length: N }, () => ({
      a: r() * Math.PI * 2, d: Math.sqrt(r()) * o.radius, y0: r(), v: 0.7 + r() * 0.6,
      sw: 0.15 + r() * 0.3, sf: 0.4 + r() * 0.7, ph: r() * 6.28, bl: 1.2 + r() * 2.2, gr: 0.7 + r() * 0.6,
      rx: r() * 6.3, ry: r() * 6.3, wx: (r() - 0.5) * 2, wy: (r() - 0.5) * 2, fi: r(),
    }));
    const H = o.hoehe;
    // Lage eines Würfelchens (lokal um den Effekt-Punkt) und seine Helligkeit 0..1
    const lage = (p, l, info) => {
      const steig = (p.y0 * H + l * o.tempo * p.v) % H;            // Schleife: oben verglimmen, unten neu
      const u = steig / H;
      const x = Math.cos(p.a) * p.d + Math.sin(l * p.sf + p.ph) * p.sw;
      const z = Math.sin(p.a) * p.d + Math.cos(l * p.sf * 0.8 + p.ph) * p.sw;
      const ein = glatt(l / 0.8) * (1 - glatt((l - info.dauer) / 1.0));
      const sicht = glatt(u / 0.12) * (1 - glatt((u - 0.7) / 0.3)) * ein;
      const blink = 0.55 + 0.45 * Math.sin(l * p.bl + p.ph);
      return { x, y: 0.1 + steig, z, sicht, blink };
    };
    const wolke = wuerfelWolke(ctx, N, (i) => farben[Math.floor(T[i].fi * farben.length) % farben.length], (i, l, info) => {
      const p = T[i];
      const q = lage(p, l, info);
      if (q.sicht < 0.02) return null;
      return { x: q.x, y: q.y, z: q.z, s: o.wuerfel * p.gr * (0.5 + 0.5 * q.sicht), rx: p.rx + l * p.wx, ry: p.ry + l * p.wy, rz: 0.3 * l };
    }, { glut: 0.9 });
    const hof = leuchtWolke(ctx, N, { farben, leuchten: 1.4, textur: 'glanz' }, (i, l, info) => {
      const p = T[i];
      const q = lage(p, l, info);
      if (q.sicht < 0.02 || o.leuchten <= 0) return null;
      return { x: q.x, y: q.y, z: q.z, s: o.wuerfel * p.gr * 5 * o.leuchten * (0.6 + 0.4 * q.blink), a: q.sicht * q.blink * 0.8 };
    });
    g.add(wolke.objekt, hof.objekt);
    return {
      objekt: g,
      update(l, info) {
        wolke.update(l, info);
        hof.update(l, info);
      },
    };
  },
});
