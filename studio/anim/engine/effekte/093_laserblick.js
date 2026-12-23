// Effekt „laserblick“ (Serie 093): zwei parallele Lichtstrahlen aus den Augen einer Figur („an“: "figur.augen") zu einem
// Ziel – wachsen blitzschnell, flackern leicht, Funken am Ende. Rein zeitabhängig, eigenes Licht am Auge.
import { registriereEffekt } from '../registry.js';
const klemm = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
registriereEffekt({
  name: 'laserblick', aliase: ['eye_lasers', 'augenstrahl'],
  beschreibung: 'Zwei Laserstrahlen aus den Augen einer Figur („an“: "figur.augen") zu „zu“ (Figur, Requisit, Spot oder [x, y, z]) – für Zauberblicke; „abstand“ = halber Augenabstand in m.',
  standard_dauer: 1.6, nachlauf: 0.25, braucht_ort: true,
  parameter: {
    zu: { typ: 'ziel', pflicht: true, beschreibung: 'wohin die Strahlen gehen' }, farbe: { typ: 'farbe', standard: '#ffb21f', beschreibung: 'Farbe der Strahlen' },
    dicke: { typ: 'zahl', min: 0.005, max: 3, standard: 0.05, beschreibung: 'Dicke des hellen Kerns (m)' }, abstand: { typ: 'zahl', min: 0, max: 5, standard: 0.07, beschreibung: 'halber Augenabstand (m)' },
    tempo: { typ: 'zahl', min: 0.02, max: 3, standard: 0.14, beschreibung: 'Sekunden, bis die Strahlen am Ziel sind' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), T = [], zyl = new THREE.CylinderGeometry(1, 1, 1, 12, 1, true); zyl.translate(0, 0.5, 0);
    const f = new THREE.Color(o.farbe);
    for (const s of [-1, 1]) for (const [d, op, w] of [[1, 1, 0.85], [1.9, 0.42, 0.25], [3.1, 0.15, 0]]) { const c = f.clone().lerp(new THREE.Color('#ffffff'), w).multiplyScalar(w > 0.5 ? 2.2 : 1.5); const m = new THREE.Mesh(zyl, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide })); m.frustumCulled = false; m.userData.keine_verdeckung = true; g.add(m); T.push({ m, s, d, op }); }
    const V = () => new THREE.Vector3(), inv = new THREE.Matrix4(), hoch = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion();
    return { objekt: g, update(l, info) {
      const z = info.ziel(o.zu); g.updateWorldMatrix(true, false); inv.copy(g.matrixWorld).invert(); const e = z ? z.applyMatrix4(inv) : V().set(0, 10, 0), L = e.length() || 1, dir = e.clone().divideScalar(L);
      const seite = V().crossVectors(dir, hoch); if (seite.lengthSq() < 0.02) seite.set(1, 0, 0); seite.normalize();
      const ein = klemm(l / o.tempo), aus = 1 - klemm((l - info.dauer) / 0.22), fl = 0.88 + 0.12 * Math.sin(l * 71);
      q.setFromUnitVectors(hoch, dir);
      for (const { m, s, d, op } of T) { m.position.copy(seite).multiplyScalar(s * o.abstand); m.quaternion.copy(q); const r = o.dicke * d * fl * (0.25 + 0.75 * aus); m.scale.set(r, Math.max(0.001, L * ein), r); m.material.opacity = op * aus * (l < 0 ? 0 : 1); m.visible = l >= 0 && aus > 0.01; }
    } };
  },
});
