// Sprechende Dinge, Teil 11 (Lebenstipp 114 „Ladekabel“): ding_kabel (Stecker mit Gesicht und Kabelschwanz), ding_flusen (Hosentaschen-Flusenmonster).
import * as THREE from 'three';
import { hex, hellig } from '../farben.js';
import { stoff, weich, ball, ring, kapsel, dreh, schlauch } from '../bibliothek/lebens_studio.js';
import { ding, F, Z, J, rnd } from './lebens_dinge.js';
const PI = Math.PI;
ding('ding_kabel', ['talking_cable'], 'Sprechendes Ladekabel: heller Stecker mit Metallspitze als Hut, Knickschutz als Hals, langes Kabel als Schwanz mit zweitem Stecker. „bruch“ = am Hals schauen Kupferdrähte heraus, „pflaster“ = Klebeband-Verband, „gluehen“ = heiß.', { farbe: F('#f4f6fa', 'Stecker und Kabel'), bruch: Z(0, 1, 0, 'Kupferdrähte schauen heraus'), pflaster: J(false, 'Klebeband am Hals'), gluehen: Z(0, 1, 0, 'heiß (rot)') }, {
  ton: 0.6,
  gesicht: ({ a }) => ({ haut: hex(a.farbe, '#f4f6fa'), lid: hellig(hex(a.farbe, '#f4f6fa'), -0.08), iris: '#2f8fe0', augen: { x: 0.125, y: 0.07, r: 0.105 }, mund: { y: -0.15, g: 1.25 } }),
  geometrie: (g) => ({ b: 0.62 * g, h: 1.12 * g, t: 0.36 * g, gb: 0.54 * g, gh: 0.5 * g, gy: 0.7 * g, gz: 0.185 * g, armY: 0.52 * g, armL: 0.46 * g, beinX: 0.15 * g }),
  baue({ g, a, add, eigen }) {
    const fc = new THREE.Color(hex(a.farbe, '#f4f6fa')).lerp(new THREE.Color('#ff6a4a'), 0.6 * (a.gluehen || 0)), h = '#' + fc.getHexString(), m = eigen(h, { rau: 0.22, lack: 0.9 }), me = stoff('#d9e0ea', { rau: 0.15, metall: 0.85, spiegel: 1.5 }), go = stoff('#ffc53d', { rau: 0.2, metall: 0.6 }), dk = stoff('#8e98a8', { rau: 0.5 }), cu = stoff('#e8803a', { rau: 0.2, metall: 0.5, lack: 1, leuchten: 0.15 }), P = [];
    add(weich(0.6 * g, 0.62 * g, 0.36 * g, m, 0.55, 0.6, 50), 0, 0.7 * g, 0);
    add(weich(0.36 * g, 0.2 * g, 0.13 * g, me, 0.4, 0.5, 34), 0, 1.09 * g, 0); for (let i = -2; i <= 2; i++) add(weich(0.03 * g, 0.1 * g, 0.02 * g, go, 0.3, 0.5, 12), i * 0.055 * g, 1.1 * g, 0.066 * g);
    const u = a.bruch || 0; for (let i = 0; i < 4; i++) { if (u > 0.3 && i === 2) continue; const r = add(ring((0.105 - i * 0.012) * g, 0.03 * g, u > 0.3 && i === 3 ? dk : m, 34, 12), 0, (0.365 - i * 0.055) * g, 0); r.rotation.x = PI / 2; }
    if (u < 0.3) add(kapsel(0.075 * g, 0.2 * g, m), 0, 0.27 * g, 0);
    if (u > 0.05) for (let i = 0; i < 9; i++) { const w = i / 9 * 2 * PI, r = 0.05 * g, q = add(schlauch([[Math.cos(w) * r * 0.6, 0.38 * g, Math.sin(w) * r * 0.6], [Math.cos(w) * r * (1.4 + u), 0.28 * g, Math.sin(w) * r * (1.4 + u) + 0.03 * g], i % 2 ? [Math.cos(w) * r * 0.7, 0.17 * g, Math.sin(w) * r * 0.7] : [Math.cos(w) * r * (2.4 + 2.2 * u), 0.24 * g + 0.03 * g * (i % 3), Math.sin(w) * r * (2.2 + u) + 0.05 * g]], 0.0095 * g, cu, { n: 16, s: 7 }), 0, 0, 0); P.push([q, i]); }
    if (a.pflaster) { const tp = stoff('#f2d24a', { rau: 0.6 }); for (const [y, z] of [[0.33, 0.14], [0.26, -0.16], [0.2, 0.1]]) { const q = add(ring(0.112 * g, 0.032 * g, tp, 34, 10), 0, y * g, 0); q.rotation.set(PI / 2 + z, 0.1, 0); q.scale.z = 1.4; } }
    const pts = [[0, 0.18, 0], [0, 0.08, -0.06], [0.06, 0.05, -0.25], [0.42, 0.05, -0.34], [0.8, 0.05, -0.1], [0.72, 0.05, 0.2], [0.98, 0.05, 0.34], [1.24, 0.07, 0.12]].map((p) => p.map((v) => v * g)), k = add(schlauch(pts, 0.047 * g, m, { n: 90, s: 16 }), 0, 0, 0); void k;
    const e = new THREE.Group(); e.add(weich(0.26 * g, 0.12 * g, 0.18 * g, m, 0.5, 0.6, 30)); const sp = weich(0.15 * g, 0.075 * g, 0.13 * g, me, 0.3, 0.4, 24); sp.position.x = 0.19 * g; e.add(sp); add(e, 1.34 * g, 0.075 * g, 0.02 * g); e.rotation.y = 0.75;
    return { zeit(t) { P.forEach(([q, i]) => { q.rotation.y = 0.12 * Math.sin(t * 7 + i * 1.3); }); e.rotation.y = 0.75 + 0.12 * Math.sin(t * 2.4); e.position.y = (0.075 + 0.05 * Math.abs(Math.sin(t * 2.4))) * g; } };
  },
});
ding('ding_flusen', ['pocket_lint_monster'], 'Flusenmonster aus der Hosentasche: graue, wuschelige Kugel aus Fasern mit bunten Fädchen, Krümel und Kassenzettel-Schnipsel.', { farbe: F('#8f96a8', 'Flusen') }, {
  ton: -0.2,
  gesicht: ({ a, g }) => ({ haut: hex(a.farbe, '#8f96a8'), lid: hellig(hex(a.farbe, '#8f96a8'), -0.1), iris: '#e0b02a', augen: { x: 0.15 * g, y: 0.09 * g, r: 0.125 * g }, mund: { y: -0.15 * g, g: 1.5 }, flaeche: (x, y) => (Math.sqrt(Math.max(0.02, 0.25 - (x / g) ** 2 - (y / g) ** 2)) - 0.5) * g }),
  geometrie: (g) => ({ b: 1.05 * g, h: 1.05 * g, t: 1.0 * g, gb: 0.66 * g, gh: 0.58 * g, gy: 0.55 * g, gz: 0.53 * g, armY: 0.48 * g, armL: 0.46 * g, beinX: 0.18 * g }),
  baue({ g, a, add, eigen }) {
    const f = hex(a.farbe, '#8f96a8'), m = eigen(f, { rau: 1, samt: 1 }); add(ball(0.5 * g, m, 40), 0, 0.55 * g, 0);
    const N = 2200, geo = new THREE.TorusGeometry(0.075 * g, 0.0065 * g, 5, 12, 3.6); geo.translate(0.02 * g, 0.045 * g, 0); const im = new THREE.InstancedMesh(geo, stoff('#ffffff', { rau: 1, samt: 0.6 }), N), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), U = new THREE.Vector3(0, 1, 0), R = new THREE.Vector3(), V = new THREE.Vector3(), K = new THREE.Vector3(), D = new THREE.Quaternion(), C = new THREE.Color(), B = new THREE.Color(f), L = []; im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; add(im, 0, 0.55 * g, 0);
    for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + 0.5) / N, r = Math.sqrt(1 - y * y), w = i * 2.39996, x = Math.sin(w) * r, z = Math.cos(w) * r, vorn = z > 0.62 && y > -0.62 && y < 0.66; L.push([x, y, z, vorn ? 0.0001 : 0.75 + 0.75 * rnd(i), i]); C.copy(B).offsetHSL(0, 0, (rnd(i + 9) - 0.5) * 0.16); if (rnd(i + 77) < 0.035) C.set(['#ff6a5a', '#4a9be0', '#ffd34d', '#5fc47a'][i % 4]); im.setColorAt(i, C); }
    const setze = (t) => { L.forEach(([x, y, z, k, i]) => { R.set(x + 0.32 * (rnd(i + 3) - 0.5) + 0.07 * Math.sin(t * 3 + y * 4), y + 0.32 * (rnd(i + 5) - 0.5), z + 0.32 * (rnd(i + 8) - 0.5)).normalize(); Q.setFromUnitVectors(U, R).multiply(D.setFromAxisAngle(U, i * 1.7 + 0.12 * Math.sin(t * 2 + i))); V.set(x * 0.46 * g, y * 0.46 * g, z * 0.46 * g); K.setScalar(k); M.compose(V, Q, K); im.setMatrixAt(i, M); }); im.instanceMatrix.needsUpdate = true; }; setze(0);
    for (const [x, y, z, c, b] of [[-0.36, 0.95, 0.12, '#ffffff', 1], [0.42, 0.78, 0.14, '#ffe08a', 0], [0.3, 0.98, -0.02, '#c98a4a', 2], [-0.46, 0.42, 0.24, '#c98a4a', 2]]) { const q = b === 2 ? ball(0.05 * g, stoff(c, { rau: 0.9 }), 14) : weich(0.17 * g, 0.12 * g, 0.015 * g, stoff(c, { rau: 0.8 }), 0.2, 0.3, 14); add(q, x * g, y * g, z * g); q.rotation.set(0.2, x, 0.5 * x); }
    return { zeit(t) { setze(t); } };
  },
});
