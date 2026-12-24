// Sprechende Dinge, Teil 12 (Lebenstipp 116 „Mikrowelle“): ding_nudeln (Berg oder Ring aus Spaghetti) und ding_eiskern (Frank, der kalte Fleck).
import * as THREE from 'three';
import { hex, hellig } from '../farben.js';
import { stoff, weich, ball, ring, dreh } from '../bibliothek/lebens_studio.js';
import { ding, F, Z, J, rnd } from './lebens_dinge.js';
const PI = Math.PI, UP = new THREE.Vector3(0, 1, 0);
ding('ding_nudeln', ['leftover_pasta'], 'Spaghetti-Rest auf dem Teller mit Gesicht. „ring“ = als Ring mit Loch in der Mitte, sonst hoher Berg mit Fleischbällchen. „glut“ = Ränder glühen heiß, „hart“ = Ränder braun und vertrocknet, „kalt“ = bläulich ausgekühlt.', { farbe: F('#f3c95a', 'Nudeln'), sosse: F('#d8401f', 'Soße'), ring: J(false, 'Ring mit Loch'), glut: Z(0, 1, 0, 'heiß'), hart: Z(0, 1, 0, 'vertrocknet'), kalt: Z(0, 1, 0, 'ausgekühlt') }, {
  ton: -0.05,
  gesicht: ({ a, g }) => { const h = hex(a.farbe, '#f3c95a'), R = a.ring ? 0.77 : 0.6, V = a.ring ? 0.3 : 0.52; return { haut: h, lid: hellig(h, -0.08), iris: '#7a4a1f', augen: { x: 0.145 * g, y: (a.ring ? 0.05 : 0.1) * g, r: 0.12 * g }, mund: { y: (a.ring ? -0.13 : -0.14) * g, g: 1.4 }, flaeche: (x, y) => (Math.sqrt(Math.max(0.02, 1 - (x / g / R) ** 2 - (y / g / V) ** 2)) - 1) * (a.ring ? 0.3 : 0.56) * g }; },
  geometrie: (g, a) => a.ring ? { b: 1.52 * g, h: 0.72 * g, t: 1.52 * g, gb: 0.7 * g, gh: 0.5 * g, gy: 0.4 * g, gz: 0.8 * g, armY: 0.36 * g, armL: 0.46 * g, beinX: 0.2 * g } : { b: 1.28 * g, h: 1.16 * g, t: 1.2 * g, gb: 0.68 * g, gh: 0.58 * g, gy: 0.56 * g, gz: 0.585 * g, armY: 0.5 * g, armL: 0.48 * g, beinX: 0.2 * g },
  baue({ g, a, add, eigen }) {
    const so = new THREE.Color(hex(a.sosse, '#d8401f')), f = new THREE.Color(hex(a.farbe, '#f3c95a')).lerp(new THREE.Color('#ff8a3a'), 0.35 * a.glut).lerp(new THREE.Color('#9fc4ea'), 0.45 * a.kalt), te = stoff('#ffffff', { rau: 0.08, lack: 1 }), rd = stoff('#4f9df0', { rau: 0.15, lack: 1 }), m = eigen('#' + f.getHexString(), { rau: 0.35, lack: 0.6 }), sm = stoff('#' + so.getHexString(), { rau: 0.12, lack: 1 }), fl = stoff('#7a4526', { rau: 0.55, lack: 0.4 }), gr = stoff('#4fae4a', { rau: 0.35, lack: 0.5 }), P = [];
    add(dreh([[0.001, 0.0], [0.5, 0.0], [0.86, 0.1], [0.89, 0.13], [0.85, 0.145], [0.5, 0.05], [0.001, 0.05]].map(([r, y]) => [r * g, y * g]), te, 60), 0, 0, 0); const kr = add(ring(0.8 * g, 0.014 * g, rd, 60, 8), 0, 0.135 * g, 0); kr.rotation.x = PI / 2;
    const RR = 0.54, r0 = 0.25;
    if (a.ring) { const q = add(ring(RR * g, r0 * g, m, 60, 26), 0, 0.33 * g, 0); q.rotation.x = PI / 2; } else { const q = add(ball(0.52 * g, m, 44), 0, 0.56 * g, 0); q.scale.set(1.12, 0.98, 1.05); }
    const N = a.ring ? 1500 : 1150, ge = new THREE.TorusGeometry(0.15 * g, 0.024 * g, 7, 14, 2.5); ge.translate(-0.04 * g, -0.115 * g, 0); const im = new THREE.InstancedMesh(ge, stoff('#ffffff', { rau: 0.3, lack: 0.8 }), N), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), D = new THREE.Quaternion(), n = new THREE.Vector3(), V = new THREE.Vector3(), K = new THREE.Vector3(), C = new THREE.Color(), L = []; im.castShadow = im.receiveShadow = true; im.frustumCulled = false; add(im, 0, (a.ring ? 0.33 : 0.56) * g, 0);
    for (let i = 0; i < N; i++) {
      let p, vorn, rand;
      if (a.ring) { const w = rnd(i) * 2 * PI, v = rnd(i + 400) * 2 * PI, cx = Math.cos(w), cz = Math.sin(w), q = RR + r0 * 0.98 * Math.cos(v); n.set(cx * Math.cos(v), Math.sin(v), cz * Math.cos(v)); p = [cx * q, r0 * 0.98 * Math.sin(v), cz * q]; vorn = p[2] > 0.5 && Math.abs(p[0]) < 0.36 && p[1] < 0.24; rand = Math.max(0, Math.cos(v)); } else { const y = 1 - 2 * (i + 0.5) / N, r = Math.sqrt(1 - y * y), w = i * 2.39996; n.set(Math.sin(w) * r, y, Math.cos(w) * r); p = [n.x * 0.57, n.y * 0.5, n.z * 0.535]; vorn = n.z > 0.66 && n.y > -0.6 && n.y < 0.62; rand = Math.max(0, 0.45 - n.y) * 0.9; }
      Q.setFromUnitVectors(UP, n).multiply(D.setFromAxisAngle(UP, i * 1.7)); L.push([p, Q.clone(), vorn ? 0.0001 : 0.8 + 0.55 * rnd(i + 5), i]);
      C.copy(f).offsetHSL(0, 0, (rnd(i + 9) - 0.5) * 0.12); const oben = a.ring ? p[1] > 0.14 : n.y > 0.45; if (oben || rnd(i + 31) < 0.12) C.lerp(so, oben ? 0.45 + 0.4 * rnd(i + 2) : 0.35); if (a.hart) C.lerp(new THREE.Color(rnd(i) < 0.5 ? '#6b3a1a' : '#8a5426'), Math.min(1, a.hart * (0.25 + rand * 1.6))); if (a.glut) C.lerp(new THREE.Color('#ff5a1f'), Math.min(0.85, a.glut * rand * 1.5)); im.setColorAt(i, C);
    }
    const setze = (t) => { L.forEach(([p, q, k, i]) => { const s = 1 + 0.02 * Math.sin(t * 2.4 + i); V.set(p[0] * g * s, p[1] * g * s, p[2] * g * s); K.setScalar(k); M.compose(V, q, K); im.setMatrixAt(i, M); }); im.instanceMatrix.needsUpdate = true; }; setze(0);
    if (a.ring) { for (let i = 0; i < 9; i++) { const w = i / 9 * 2 * PI + 0.35, q = add(ball((0.085 + 0.02 * (i % 3)) * g, i % 3 === 1 ? fl : sm, 22), Math.cos(w) * RR * g, 0.6 * g, Math.sin(w) * RR * g); if (i % 3 !== 1) q.scale.set(1.5, 0.45, 1.3); } }
    else { const q = add(ball(0.33 * g, sm, 34), 0, 1.0 * g, 0); q.scale.set(1.15, 0.36, 1.05); for (const [x, y, z] of [[-0.17, 1.14, 0.08], [0.18, 1.12, 0.1], [0.02, 1.2, -0.12]]) P.push(add(ball(0.135 * g, fl, 26), x * g, y * g, z * g)); }
    const bl = add(ball(0.1 * g, gr, 20), 0.04 * g, (a.ring ? 0.64 : 1.33) * g, (a.ring ? -0.46 : 0) * g); bl.scale.set(1.2, 0.16, 0.6); bl.rotation.z = 0.35;
    return { zeit(t) { setze(t); P.forEach((q, i) => { q.position.y = ([1.14, 1.12, 1.2][i] + 0.012 * Math.sin(t * 5 + i * 2)) * g; }); } };
  },
});
ding('ding_eiskern', ['cold_spot_frank'], 'Frank, der kalte Fleck: frecher kleiner Eiswürfel mit Schlafmütze, Schneehaube und Eiszapfen. „muetze“ = Schlafmütze.', { farbe: F('#8fd4ff', 'Eis'), muetze: J(true, 'Schlafmütze'), mfarbe: F('#5b6fe0', 'Farbe der Mütze') }, {
  ton: 0.5,
  gesicht: ({ a }) => { const h = hex(a.farbe, '#8fd4ff'); return { haut: h, lid: hellig(h, -0.07), iris: '#2a5fd0', augen: { x: 0.14, y: 0.06, r: 0.12 }, mund: { y: -0.16, g: 1.35 } }; },
  geometrie: (g, a) => ({ b: 0.84 * g, h: (a.muetze === false ? 0.9 : 1.22) * g, t: 0.62 * g, gb: 0.66 * g, gh: 0.58 * g, gy: 0.44 * g, gz: 0.325 * g, armY: 0.4 * g, armL: 0.42 * g, beinX: 0.16 * g }),
  baue({ g, a, add, eigen }) {
    const h = hex(a.farbe, '#8fd4ff'), m = eigen(h, { rau: 0.06, lack: 1, spiegel: 1.4, leuchten: 0.1 }), sn = stoff('#ffffff', { rau: 0.7, samt: 0.5 }), z = stoff('#c9ecff', { rau: 0.04, lack: 1, spiegel: 1.5 }), k = stoff(hex(a.mfarbe, '#5b6fe0'), { rau: 0.8, samt: 0.7 }), G = new THREE.Group();
    add(weich(0.8 * g, 0.78 * g, 0.64 * g, m, 0.3, 0.34, 48), 0, 0.45 * g, 0);
    for (const [x, y, r] of [[-0.28, 0.83, 0.13], [-0.09, 0.86, 0.15], [0.12, 0.86, 0.15], [0.29, 0.83, 0.12]]) { const q = add(ball(r * g, sn, 24), x * g, y * g, 0.05 * g); q.scale.set(1.1, 0.6, 1.5); }
    for (let i = 0; i < 7; i++) { const l = (0.1 + 0.09 * rnd(i + 3)) * g, q = add(new THREE.Mesh(new THREE.ConeGeometry(0.038 * g, l, 14), z), (-0.33 + i * 0.11) * g, 0.075 * g - l * 0.4, 0.2 * g); q.rotation.x = PI; q.castShadow = true; }
    if (a.muetze !== false) { add(G, 0, 0.88 * g, 0); const b = ring(0.27 * g, 0.075 * g, sn, 40, 14); b.rotation.x = PI / 2; G.add(b); const S = [[0, 0, 0.27], [0.02, 0.16, 0.22], [0.12, 0.29, 0.16], [0.27, 0.32, 0.105], [0.38, 0.22, 0.07]]; S.forEach(([x, y, r], i) => { const q = ball(r * g, i % 2 ? stoff(hellig(hex(a.mfarbe, '#5b6fe0'), 0.12), { rau: 0.8, samt: 0.7 }) : k, 28); q.position.set(x * g, y * g, 0); G.add(q); }); const p = ball(0.095 * g, sn, 22); p.position.set(0.43 * g, 0.1 * g, 0.03 * g); G.add(p); }
    return { zeit(t) { G.rotation.z = 0.06 * Math.sin(t * 3); } };
  },
});
