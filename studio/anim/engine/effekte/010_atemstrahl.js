// Effekt für Film 010 „Bei uns malt man mit Atemwolken“ (auch sonst nutzbar):
// Ein dicker, stetiger Strom aus Atemwolke quillt aus dem Mund einer Figur ("an": "jori.gesicht")
// und fließt in einem Bogen bis zu einem Zielpunkt in der Welt ("ziel", z. B. die Mitte einer
// Riesenwolke) – unten dünn, nach oben immer dicker. Die Spitze schießt aus dem Mund heraus,
// am Ende löst sich das Ende vom Mund und fließt hinterher in die Wolke.
// Alles ist eine reine Funktion der Zeit (feste Startwerte, kein Zustand).

import { registriereEffekt } from '../registry.js';
import { EASING, clamp, zufall, hash32 } from '../zeit.js';
import { hex } from '../farben.js';

registriereEffekt({
  name: 'atemstrahl', aliase: ['atemstrom', 'hauchstrahl'],
  beschreibung: 'Dicker Strom aus Atemwolke: quillt aus dem Mund einer Figur ("an": "jori.gesicht") in einem Bogen bis zu einem Punkt in der Welt ("ziel") und wird dabei immer dicker – für „alles kommt auf einmal heraus“.',
  standard_dauer: 2.5, braucht_ort: true, nachlauf: 0,
  parameter: {
    ziel: { typ: 'vec3', pflicht: true, beschreibung: 'Endpunkt des Stroms in Weltkoordinaten [x, y, z] (z. B. Mitte der Riesenwolke)' },
    mund: { typ: 'vec3', standard: [0, -0.1, 0.12], beschreibung: 'Mund relativ zu „an“ [seitlich, hoch, vorn] in m' },
    start_richtung: { typ: 'vec3', standard: [0, 0.75, 1], beschreibung: 'Richtung, in die der Strom aus dem Mund schießt [seitlich, hoch, vorn] (Blickrichtung der Figur)' },
    bogen: { typ: 'zahl', min: 0, max: 1, standard: 0.35, beschreibung: 'wie weit der Strom zuerst in Startrichtung fliegt (Anteil der Strecke)' },
    dicke_start: { typ: 'zahl', min: 0.02, max: 5, standard: 0.14, beschreibung: 'Dicke am Mund (m)' },
    dicke_ende: { typ: 'zahl', min: 0.1, max: 30, standard: 3.5, beschreibung: 'Dicke am Ziel (m)' },
    anzahl: { typ: 'ganzzahl', min: 10, max: 900, standard: 320, beschreibung: 'Anzahl Wölkchen im Strom' },
    fluss: { typ: 'zahl', min: 0.05, max: 5, standard: 0.55, beschreibung: 'wie oft ein Wölkchen pro Sekunde die ganze Strecke schafft' },
    spitze: { typ: 'zahl', min: 0.05, max: 10, standard: 0.45, beschreibung: 'Sekunden, bis die Spitze des Stroms das Ziel erreicht' },
    abreissen: { typ: 'zahl', min: 0, max: 20, standard: 0.9, beschreibung: 'Sekunden vor „bis“, ab denen sich der Strom vom Mund löst und hinterherfließt (0 = nie)' },
    farbe: { typ: 'farbe', standard: '#f5f8ff', beschreibung: 'Farbe der Wolke' },
    leuchten: { typ: 'zahl', min: 0, max: 4, standard: 0.5, beschreibung: 'Eigenleuchten' },
    kamera_abstand: { typ: 'zahl', min: 0, max: 20, standard: 1.0, beschreibung: 'Wölkchen näher an der Kamera als so viele Meter werden ausgeblendet' },
    variante: { typ: 'ganzzahl', min: 0, max: 9999, standard: 0, beschreibung: 'andere Anordnung der Wölkchen' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const farbe = new THREE.Color(hex(o.farbe));
    const N = o.anzahl;
    const mat = new THREE.MeshStandardMaterial({ color: farbe, roughness: 1, metalness: 0, emissive: farbe, emissiveIntensity: o.leuchten });
    const strom = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), mat, N);
    strom.frustumCulled = false; strom.castShadow = false; strom.receiveShadow = false;
    strom.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    g.add(strom);

    const r = zufall(hash32(`atemstrahl|${o.variante}`));
    const W = Array.from({ length: N }, (_, i) => ({ ph: (i + r() * 0.8) / N, a: r() * Math.PI * 2, d: Math.sqrt(r()), gr: 0.75 + r() * 0.5, dreh: (r() - 0.5) * 3 }));

    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), tmp = new THREE.Vector3();
    const qi = new THREE.Quaternion();
    const P0 = new THREE.Vector3(), P1 = new THREE.Vector3(), P2 = new THREE.Vector3(...o.ziel);
    const Vm = new THREE.Vector3(...o.mund), Vr = new THREE.Vector3(...o.start_richtung).normalize();
    const T = new THREE.Vector3(), N1 = new THREE.Vector3(), N2 = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    const bez = (s, out) => {
      const a = (1 - s) * (1 - s), b = 2 * (1 - s) * s, c = s * s;
      return out.set(a * P0.x + b * P1.x + c * P2.x, a * P0.y + b * P1.y + c * P2.y, a * P0.z + b * P1.z + c * P2.z);
    };
    const tangente = (s, out) => out.copy(P1).sub(P0).multiplyScalar(2 * (1 - s)).addScaledVector(tmp.copy(P2).sub(P1), 2 * s).normalize();

    return {
      objekt: g, folge_richtung: true,
      update(l, info) {
        const objPos = g.position, objQ = g.quaternion;
        qi.copy(objQ).invert();
        P0.copy(Vm).applyQuaternion(objQ).add(objPos);
        const L = P0.distanceTo(P2);
        P1.copy(Vr).applyQuaternion(objQ).multiplyScalar(L * o.bogen).add(P0);
        const D = info ? info.dauer : ctx.dauer;
        const front = clamp(l / o.spitze);                                   // wie weit die Spitze ist (0..1)
        const tStop = o.abreissen > 0 ? D - o.abreissen : Infinity;
        const tail = l > tStop ? clamp((l - tStop) * o.fluss * 1.4) : 0;    // ab hier ist der Strom vom Mund gelöst
        const kam = info && info.kamera;
        let n = 0;
        for (let i = 0; i < N; i++) {
          const w = W[i];
          let s = (w.ph + l * o.fluss) % 1;
          // am Anfang: Wölkchen nur bis zur Spitze; Verdichtung nahe am Mund (langsamer = dichter)
          s = s * s * 0.35 + s * 0.65;
          if (s > front || s < tail) { M.makeScale(0, 0, 0); strom.setMatrixAt(i, M); continue; }
          bez(s, P);
          tangente(s, T);
          N1.crossVectors(T, up); if (N1.lengthSq() < 1e-6) N1.set(1, 0, 0); N1.normalize();
          N2.crossVectors(T, N1).normalize();
          const dick = o.dicke_start + (o.dicke_ende - o.dicke_start) * Math.pow(s, 0.85);
          const rad = 0.5 * dick;
          const ang = w.a + l * w.dreh;
          P.addScaledVector(N1, Math.cos(ang) * w.d * rad * 0.55).addScaledVector(N2, Math.sin(ang) * w.d * rad * 0.55);
          // Spitze etwas dicker (der Strom „schiebt“ sich vorwärts), Ende dünn auslaufend
          const randSpitze = front < 1 ? 1 + 0.4 * EASING.sanft(clamp(1 - (front - s) / 0.08)) : 1;
          const randEnde = tail > 0 ? clamp((s - tail) / 0.06) : 1;
          const sc = rad * 0.62 * w.gr * randSpitze * randEnde;
          if (sc <= 1e-4 || (kam && P.distanceTo(kam.position) < o.kamera_abstand + sc)) { M.makeScale(0, 0, 0); strom.setMatrixAt(i, M); continue; }
          tmp.copy(P).sub(objPos).applyQuaternion(qi);
          Q.identity();
          S.set(sc, sc * 0.92, sc);
          M.compose(tmp, Q, S);
          strom.setMatrixAt(i, M); n++;
        }
        strom.instanceMatrix.needsUpdate = true;
        strom.visible = n > 0;
      },
    };
  },
});
