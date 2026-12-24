// Effekt für Film 012 „Jack hält die Zeit an“ (auch sonst nutzbar):
//   goldstaub – schwebende, funkelnde Goldteilchen (Zauberstaub, Staub im Lichtstrahl): treiben langsam, drehen sich
//               leicht um die Mitte, steigen oder sinken und blinken. Mit "an"/"pos" in einer Kugel um das Ziel, ohne
//               Ziel überall um die Kamera (fest in der Welt, auch bei Kamerafahrten). Die Teilchen liegen über der
//               Farbstimmung von „zeitstopp“ (Gold bleibt leuchtend) und sind in jeder Einstellung etwa gleich groß.

import { registriereEffekt } from '../registry.js';
import { clamp, EASING } from '../zeit.js';
import { funkenWolke } from './012_bausteine.js';

const PI = Math.PI;
const wrap = (d, L) => d - L * Math.floor(d / L + 0.5);

registriereEffekt({
  name: 'goldstaub', aliase: ['zauberstaub', 'goldglitzer', 'staub_im_licht', 'gold_dust'],
  beschreibung: 'Schwebende, funkelnde Goldteilchen (Zauberstaub, Staub im Lichtstrahl): treiben langsam, drehen sich um die Mitte und blinken – mit "an"/"pos" um das Ziel, ohne Ziel überall um die Kamera.',
  standard_dauer: 3, nachlauf: 0.9,
  parameter: {
    anzahl: { typ: 'ganzzahl', min: 1, max: 1500, standard: 120, beschreibung: 'Anzahl Teilchen' },
    radius: { typ: 'zahl', min: 0.1, max: 40, standard: 2.2, beschreibung: 'Größe der Wolke (m): Kugel um das Ziel bzw. halbe Kantenlänge um die Kamera' },
    farbe: { typ: 'farbe', standard: '#ffc94a', beschreibung: 'Hauptfarbe' },
    farbe2: { typ: 'farbe', standard: '#fff2c4', beschreibung: 'zweite Farbe (heller)' },
    groesse: { typ: 'zahl', min: 0.2, max: 5, standard: 1, beschreibung: 'Teilchengröße (1 = feiner Glitzer)' },
    steigen: { typ: 'zahl', min: -2, max: 2, standard: 0.06, beschreibung: 'Auf- (+) oder Absinken (−) in m/s' },
    wirbel: { typ: 'zahl', min: -3, max: 3, standard: 0.18, beschreibung: 'Drehung um die Mitte in rad/s (nur mit Ziel)' },
    helligkeit: { typ: 'zahl', min: 0.1, max: 4, standard: 1.2, beschreibung: 'Leuchtkraft (über 1.5 glüht es)' },
    einblenden: { typ: 'zahl', min: 0, max: 5, standard: 0.5, beschreibung: 'Sekunden zum Einblenden' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const r = ctx.zufall;
    const N = o.anzahl;
    const D = Math.max(0.2, ctx.dauer);
    const P = Array.from({ length: N }, () => {
      // Punkt in der Einheitskugel (für „an“) bzw. im Einheitswürfel (um die Kamera)
      let x, y, z; do { x = r() * 2 - 1; y = r() * 2 - 1; z = r() * 2 - 1; } while (x * x + y * y + z * z > 1);
      return { x, y, z, ux: r(), uy: r(), uz: r(), ph: r() * 2 * PI, tw: 1.5 + r() * 4, gr: 0.55 + r() * 0.9, wb: 0.03 + r() * 0.07, sp: 0.6 + r() * 0.8 };
    });
    const wp = new THREE.Vector3(), kr = new THREE.Vector3(), fwd = new THREE.Vector3();
    let mitZiel = false, aus = 1, ein = 1;
    const wolke = funkenWolke(ctx, N, { farben: [o.farbe, o.farbe2, '#ffe08a'], textur: 'funke', leuchten: o.helligkeit }, (i, l, info) => {
      const p = P[i];
      let x, y, z;
      if (mitZiel) {
        const R = o.radius;
        const w = o.wirbel * l * p.sp;
        const cx = p.x * R, cz = p.z * R;
        x = cx * Math.cos(w) - cz * Math.sin(w) + p.wb * Math.sin(l * 1.1 + p.ph);
        z = cx * Math.sin(w) + cz * Math.cos(w) + p.wb * Math.cos(l * 0.9 + p.ph);
        // steigen mit Umlauf in der Kugel-Höhe (oben raus → unten rein, weich ausgeblendet)
        const hy = p.y * R + o.steigen * l * p.sp;
        y = wrap(hy, 2 * R);
        const rand = 1 - EASING.sanft(clamp((Math.abs(y) / R - 0.75) / 0.25));
        p._f = rand * (y + wp.y > 0.03 ? 1 : 0);
      } else {
        const L = 2 * o.radius;
        const mx = kr.x + fwd.x * o.radius * 0.9, my = kr.y + fwd.y * o.radius * 0.9, mz = kr.z + fwd.z * o.radius * 0.9;
        const bx = p.ux * L + p.wb * 4 * Math.sin(l * 0.7 + p.ph), by = p.uy * L + o.steigen * l * p.sp, bz = p.uz * L + p.wb * 4 * Math.cos(l * 0.6 + p.ph);
        x = mx + wrap(bx - mx, L) - wp.x; y = my + wrap(by - my, L) - wp.y; z = mz + wrap(bz - mz, L) - wp.z;
        const ex = Math.max(Math.abs(x + wp.x - mx), Math.abs(y + wp.y - my), Math.abs(z + wp.z - mz)) / (L / 2);
        p._f = (1 - EASING.sanft(clamp((ex - 0.78) / 0.22))) * (y + wp.y > 0.03 ? 1 : 0);
      }
      const d = Math.hypot(x + wp.x - kr.x, y + wp.y - kr.y, z + wp.z - kr.z);
      if (d < 0.15) return null;
      const s = Math.max(0.004, Math.min(0.12, 0.012 * d)) * o.groesse * p.gr * p._f * ein * aus * clamp((d - 0.15) / 0.25);
      const a = 0.55 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(l * p.tw + p.ph), 3);
      return { x, y, z, s, a, dreh: p.ph + l * 0.4 };
    });
    g.add(wolke.objekt);
    return {
      objekt: g,
      update(l, info) {
        const kam = info.kamera;
        g.getWorldPosition(wp);
        mitZiel = g.position.lengthSq() > 0;           // "an"/"pos" gesetzt
        kr.copy(kam.position); kam.getWorldDirection(fwd);
        ein = o.einblenden > 0 ? EASING.sanft(clamp(l / o.einblenden)) : 1;
        aus = 1 - EASING.sanft(clamp((l - D) / 0.85));
        wolke.update(l, info);
      },
    };
  },
});
