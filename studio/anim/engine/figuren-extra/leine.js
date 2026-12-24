// Effekt „leine“: Leine zwischen einer Hand und einem Tier/Möbel-Haustier (Gassi gehen). Hängt locker
// durch und folgt beiden Enden in jedem Bild (reine Funktion der aktuellen Szene → deterministisch).
//   {"typ": "leine", "an": "oma.hand_rechts", "zu": "lampe", "von": "S04", "bis": "S06"}
// Das andere Ende sitzt am Halsband (Hund, Katze), am Körper (Möbel-Haustiere: Lampe an der Stange)
// bzw. an der Brust eines Menschen oder in der Mitte eines Requisits.

import { registriereEffekt } from '../registry.js';

const GLIEDER = 16;

registriereEffekt({
  name: 'leine', aliase: ['hundeleine', 'leash'],
  beschreibung: 'Leine von einer Hand („an“, z. B. "oma.hand_rechts") zu einem Tier oder Möbel-Haustier („zu“) – hängt locker durch und folgt beiden.',
  standard_dauer: 4, braucht_ort: true, nachlauf: 0,
  parameter: {
    zu: { typ: 'ziel', pflicht: true, beschreibung: 'Figur (Halsband) oder Requisit am anderen Ende' },
    farbe: { typ: 'farbe', standard: '#e0403a' },
    durchhang: { typ: 'zahl', min: 0, max: 3, standard: 0.3, beschreibung: 'wie tief die Leine durchhängt (m)' },
    dicke: { typ: 'zahl', min: 0.005, max: 0.1, standard: 0.025 },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const objekt = new THREE.Group();
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.farbe || '#e0403a'), roughness: 0.6 });
    const glieder = [];
    for (let i = 0; i < GLIEDER; i++) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.userData.keine_verdeckung = true; objekt.add(m); glieder.push(m); }
    const A = new THREE.Vector3(), B = new THREE.Vector3(), P = new THREE.Vector3(), Q = new THREE.Vector3(), D = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
    const zuId = String(o.zu || '').split('.')[0];
    const ende = (szene) => {
      if (!szene) return null;
      const fig = szene.getObjectByName(`figur:${zuId}`);
      if (fig) {
        const lp = fig.userData.leinen_punkt;
        if (lp) return lp.getWorldPosition(B);
        fig.getWorldPosition(B); B.y += 1.1 * fig.scale.y; return B;
      }
      const req = szene.getObjectByName(`requisit:${zuId}`);
      if (req) { req.getWorldPosition(B); B.y += 0.3; return B; }
      return null;
    };
    return {
      objekt,
      update() {
        objekt.updateMatrixWorld(true);
        const b = ende(objekt.parent);
        if (!b) { for (const g of glieder) g.visible = false; return; }
        A.set(0, 0, 0);
        const lokal = objekt.worldToLocal(b.clone());
        const L = A.distanceTo(lokal);
        const sag = Math.min(o.durchhang ?? 0.3, 0.45 * L + 0.02);
        const punkt = (u, ziel) => ziel.copy(A).lerp(lokal, u).add(new THREE.Vector3(0, -sag * 4 * u * (1 - u), 0));
        for (let i = 0; i < GLIEDER; i++) {
          punkt(i / GLIEDER, P); punkt((i + 1) / GLIEDER, Q);
          D.subVectors(Q, P);
          const len = D.length();
          const g = glieder[i];
          g.visible = len > 1e-4;
          if (!g.visible) continue;
          g.position.copy(P).add(Q).multiplyScalar(0.5);
          g.quaternion.setFromUnitVectors(Y, D.normalize());
          g.scale.set(o.dicke ?? 0.025, len + 0.004, o.dicke ?? 0.025);
        }
      },
    };
  },
});
