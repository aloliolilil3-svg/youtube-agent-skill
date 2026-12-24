// MUSTER für Film 085 (geprobt im Trockenlauf 23.12.2026) – noch kein Teil der Maschine. Bauliste: ../../../paket.md, Abschnitt 15.
// Freudentränen spritzen in zwei hohen Bögen aus den Augen in die Kopfschale.
import { registriereEffekt } from '../registry.js';
import { clamp, zufall, hash32 } from '../zeit.js';
import { hex } from '../farben.js';

registriereEffekt({
  name: 'traenenbogen', aliase: ['happy_tears'],
  beschreibung: 'MUSTER: zwei Bögen Freudentränen aus den Augen in ein Ziel über dem Kopf (an: "figur.gesicht").',
  standard_dauer: 2, braucht_ort: true, nachlauf: 0.4,
  parameter: {
    ziel: { typ: 'vec3', standard: [0.12, 0.66, -0.4], beschreibung: 'Ziel relativ zu „an“ [seitlich, hoch, vorn]' },
    weite: { typ: 'zahl', min: 0.1, max: 4, standard: 1.15, beschreibung: 'wie weit die Bögen zur Seite gehen' },
    hoehe: { typ: 'zahl', min: 0.1, max: 6, standard: 1.7, beschreibung: 'wie hoch die Bögen gehen' },
    anzahl: { typ: 'ganzzahl', min: 4, max: 120, standard: 34, beschreibung: 'Tropfen je Auge' },
    groesse: { typ: 'zahl', min: 0.2, max: 6, standard: 1.5, beschreibung: 'Tropfengröße' },
    fluss: { typ: 'zahl', min: 0.2, max: 4, standard: 1.25, beschreibung: 'Durchläufe pro Sekunde' },
    farbe: { typ: 'farbe', standard: '#58bdf7', beschreibung: 'Farbe' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx; const g = new THREE.Group(); const N = o.anzahl * 2; const c = new THREE.Color(hex(o.farbe));
    const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.035 * o.groesse, 2), new THREE.MeshStandardMaterial({ color: c, roughness: 0.15, emissive: c, emissiveIntensity: 0.35 }), N);
    m.frustumCulled = false; m.castShadow = false; g.add(m);
    const r = zufall(hash32('traenenbogen')); const W = Array.from({ length: N }, (_, i) => ({ s: i % 2 ? 1 : -1, ph: (Math.floor(i / 2) + r() * 0.5) / o.anzahl, j: [(r() - 0.5) * 0.07, (r() - 0.5) * 0.07, (r() - 0.5) * 0.07], gr: 0.7 + r() * 0.6 }));
    const M = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), S = new THREE.Vector3();
    return { objekt: g, folge_richtung: true, update(l, info) {
      const D = info ? info.dauer : ctx.dauer; const front = clamp(l / 0.5), tail = clamp((l - D) / 0.4);
      for (let i = 0; i < N; i++) { const w = W[i]; const s = (w.ph + l * o.fluss) % 1; let sc = w.gr * (s > front || s < tail ? 0 : 1) * Math.min(1, 0.45 + s * 1.6);
        const a = (1 - s) * (1 - s), b = 2 * (1 - s) * s, e = s * s;
        P.set(w.s * (a * 0.2 + b * o.weite + e * o.ziel[0]), a * 0.05 + b * o.hoehe + e * o.ziel[1], a * 0.05 + b * 0.35 + e * o.ziel[2]);
        P.x += w.j[0]; P.y += w.j[1]; P.z += w.j[2]; S.set(sc, sc * 1.15, sc); M.compose(P, Q.identity(), S); m.setMatrixAt(i, M); }
      m.instanceMatrix.needsUpdate = true; } };
  },
});
