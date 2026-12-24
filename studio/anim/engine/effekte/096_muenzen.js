// Kampf-Effekte für Film 096 „Minus One“ (überall nutzbar): Münzsturm (Geschosse, Wirbel, Fontäne) und Goldfaden (hängt Menschen an ihre Zahl).
// Rein zeitabhängig, eigene Entwürfe.
import { registriereEffekt } from '../registry.js';
const klemm = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), fest = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }, PI2 = Math.PI * 2;
const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung });

registriereEffekt({
  name: 'muenzsturm', aliase: ['coin_storm', 'muenzhagel'],
  beschreibung: 'Hunderte Goldmünzen: „geschosse“ rasen vom Ort zu „zu“ (Angriff), „wirbel“ kreisen als Sturm um den Ort, „fontaene“ schießt nach oben und regnet herab (alle kommen frei). Mit „luecke“ > 0 biegen die Geschosse um das Ziel herum (unsichtbarer Schutz).',
  standard_dauer: 1.6, nachlauf: 1.2, braucht_ort: true,
  parameter: {
    art: { typ: 'wahl', werte: ['geschosse', 'wirbel', 'fontaene'], standard: 'geschosse', beschreibung: 'Bewegung' }, zu: { typ: 'ziel', beschreibung: 'Ziel der Geschosse (Figur, Requisit, Spot oder [x, y, z])' },
    anzahl: { typ: 'ganzzahl', min: 1, max: 900, standard: 160, beschreibung: 'Münzen' }, groesse: Z(0.01, 5, 0.13, 'Radius einer Münze (m)'), radius: Z(0, 40, 1.2, 'Streuung am Start / Radius des Wirbels (m)'), streuung: Z(0, 40, 1.4, 'Streuung am Ziel (m) / Weite der Fontäne'),
    tempo: Z(0.5, 80, 20, 'Meter pro Sekunde (Geschosse) / Umdrehungstempo (Wirbel) / Wurfkraft (Fontäne)'), hoehe: Z(0, 60, 5, 'Höhe des Wirbels (m)'), weiter: Z(0, 40, 5, 'so weit fliegen die Geschosse am Ziel vorbei (m)'), luecke: Z(0, 20, 0, 'Radius, in dem die Münzen um das Ziel herumfliegen (m)'), farbe: { typ: 'farbe', standard: '#ffb92e', beschreibung: 'Farbe' }, boden: Z(-50, 200, 0, 'Bodenhöhe, auf der Fontänen-Münzen liegen bleiben (Welt-y)'),
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), N = Math.round(o.anzahl), geo = new THREE.CylinderGeometry(1, 1, 0.24, 14), m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: o.farbe, roughness: 0.32, metalness: 0.35, emissive: new THREE.Color(o.farbe), emissiveIntensity: 0.42 }), N);
    m.frustumCulled = false; m.userData.keine_verdeckung = true; g.add(m); const M = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), inv = new THREE.Matrix4(), z = new THREE.Vector3(), d = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), q = new THREE.Vector3();
    return { objekt: g, update(l, info) {
      g.updateWorldMatrix(true, false); inv.copy(g.matrixWorld).invert(); const D = info.dauer; if (o.art === 'geschosse' && o.zu) { const w = info.ziel(o.zu); if (w) z.copy(w).applyMatrix4(inv); }
      const by = b.set(0, o.boden, 0).applyMatrix4(inv).y;
      for (let i = 0; i < N; i++) {
        const f = (k) => fest(i * 7 + k), r = o.groesse * (0.75 + 0.6 * f(1)); let s = 1;
        if (o.art === 'geschosse') {
          const L = z.length() + o.weiter, T = L / o.tempo, l0 = f(2) * D * 0.96, u = (l - l0) / T; if (u <= 0 || u >= 1) s = 0; else {
            const w = f(3) * PI2, w2 = f(4) * PI2; a.set(Math.cos(w), Math.sin(w), Math.sin(w * 2)).multiplyScalar(o.radius * Math.sqrt(f(5))); b.set(Math.cos(w2), Math.sin(w2), Math.cos(w2 * 2)).multiplyScalar(o.streuung * Math.sqrt(f(6))).add(z); d.copy(b).sub(a).normalize(); P.copy(a).addScaledVector(d, u * L);
            if (o.luecke > 0) { q.copy(P).sub(z); const e = q.dot(d), n = q.addScaledVector(d, -e), k = n.length() || 0.001, R = o.luecke * Math.exp(-((e / (o.luecke * 1.8)) ** 2)); if (k < R * 1.5) P.addScaledVector(n, (R * (1 + 0.35 * f(9)) - k * 0.4) / k); }
            s = Math.min(1, u * 9, (1 - u) * 7); }
        } else if (o.art === 'wirbel') {
          const y = f(2), w = f(3) * PI2 + l * o.tempo * 0.35 * (0.8 + 0.5 * f(4)), R = o.radius * (0.72 + 0.6 * y + 0.35 * f(5)); P.set(Math.cos(w) * R, (y - 0.02) * o.hoehe + Math.sin(l * 3 + i) * 0.12 * o.radius, Math.sin(w) * R); s = Math.min(1, l * 4) * klemm((D - l) * 5);
        } else {
          const l0 = f(2) * D * 0.75, t = l - l0; if (t <= 0) s = 0; else { const w = f(3) * PI2, v = o.tempo * (0.62 + 0.5 * f(4)), R = o.streuung * Math.sqrt(f(5)) * Math.min(1.6, t * 0.75); P.set(Math.cos(w) * (R + o.radius * f(6)), v * t - 4.9 * t * t, Math.sin(w) * (R + o.radius * f(6))); if (P.y < by + r * 0.15) { P.y = by + r * 0.15; } s = Math.min(1, t * 8); }
        }
        const lag = o.art === 'fontaene' && P.y <= by + r * 0.2; E.set(lag ? 0 : l * (6 + 9 * f(7)) + i, i, lag ? 0 : l * (4 + 8 * f(8))); Q.setFromEuler(E); S.setScalar(Math.max(0.00001, r * s)); M.compose(P, Q, S); m.setMatrixAt(i, M);
      } m.instanceMatrix.needsUpdate = true;
    } };
  },
});

registriereEffekt({
  name: 'goldfaden', aliase: ['gold_thread'],
  beschreibung: 'Leuchtender Faden vom Ort („an“, z. B. "mama.kopf") zu „zu“ (Welt-Punkt am Himmel): zieht Menschen an ihrer Zahl nach oben. Dünn, pulsiert, Lichtperlen laufen hinauf.',
  standard_dauer: 2, nachlauf: 0.2, braucht_ort: true,
  parameter: { zu: { typ: 'ziel', beschreibung: 'oberes Ende' }, farbe: { typ: 'farbe', standard: '#ff4a3a', beschreibung: 'Farbe' }, dicke: Z(0.002, 1, 0.018, 'Dicke (m)'), ueber: Z(-2, 20, 1.0, 'beginnt so weit über dem Ort (m)') },
  erzeuge(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), mk = (c, op) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.25), transparent: true, opacity: op, depthWrite: false, fog: false, toneMapped: false, blending: op < 1 ? THREE.AdditiveBlending : THREE.NormalBlending }), geo = new THREE.CylinderGeometry(1, 1, 1, 8), a = new THREE.Mesh(geo, mk(o.farbe, 1)), h = new THREE.Mesh(geo, mk(o.farbe, 0.28)), P = [], inv = new THREE.Matrix4(), z = new THREE.Vector3(), s0 = new THREE.Vector3(), d = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), mk('#ffe9a8', 1)); P.push(p); g.add(p); } g.add(a, h); for (const m of g.children) { m.frustumCulled = false; m.userData.keine_verdeckung = true; }
    return { objekt: g, update(l, info) { const w = o.zu && info.ziel(o.zu); g.visible = Boolean(w) && l >= 0 && l <= info.dauer + 0.1; if (!g.visible) return; g.updateWorldMatrix(true, false); z.copy(w).applyMatrix4(inv.copy(g.matrixWorld).invert()); s0.set(0, o.ueber, 0); d.copy(z).sub(s0); const L = d.length(), k = klemm(l / 0.25), pu = 1 + 0.25 * Math.sin(l * 13); d.normalize();
      for (const [m, f] of [[a, 1], [h, 4.2]]) { m.position.copy(s0).addScaledVector(d, L * (1 - k * 0.5)); m.quaternion.setFromUnitVectors(up, d); m.scale.set(o.dicke * f * pu, L * k, o.dicke * f * pu); } P.forEach((p, i) => { const u = (l * 0.55 + i / 6) % 1; p.position.copy(s0).addScaledVector(d, L * u); p.scale.setScalar(o.dicke * 2.6); p.visible = k >= 1; }); } };
  },
});
