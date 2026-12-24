// Sprechende Dinge, Teil 10 (Lebenstipp 112 „Durstiger Weihnachtsbaum“): ding_tannenbaum (mit Katze drin), ding_katze.
import * as THREE from 'three';
import { hex } from '../farben.js';
import { stoff, weich, ball, ring, kapsel, dreh, schlauch, weichflaeche } from '../bibliothek/lebens_studio.js';
import { ding, F, Z, J, rnd } from './lebens_dinge.js';
const PI = Math.PI;
// Katzenkopf (Breite ≈ 0.5·k) – für den Baum und als Figur
export function katzenkopf(k, fell, { augen = true } = {}) {
  const g = new THREE.Group(), m = stoff(fell, { rau: 0.85, samt: 0.9 }), h = stoff('#fff0dc', { rau: 0.85, samt: 0.9 }), ro = stoff('#ff9fb0', { rau: 0.5 }), w = stoff('#ffffff', { rau: 0.08, lack: 1 }), s = stoff('#161320', { rau: 0.05, lack: 1 }), i = stoff('#8fe04a', { rau: 0.1, lack: 1, leuchten: 0.15 }), st = stoff('#c9641f', { rau: 0.85, samt: 0.8 });
  const add = (o, x, y, z) => { o.position.set(x * k, y * k, z * k); g.add(o); return o; }, L = [];
  add(ball(0.25 * k, m, 36), 0, 0, 0).scale.set(1.08, 0.94, 0.95);
  for (const e of [-1, 1]) { const o = add(dreh([[0.11, 0], [0.085, 0.07], [0.03, 0.17], [0.001, 0.185]].map(([a, b]) => [a * k, b * k]), m, 24, 12), e * 0.155, 0.16, 0); o.rotation.z = -e * 0.32; o.scale.z = 0.55; const q = add(dreh([[0.07, 0], [0.05, 0.05], [0.02, 0.115], [0.001, 0.12]].map(([a, b]) => [a * k, b * k]), ro, 20, 10), e * 0.158, 0.175, 0.035); q.rotation.z = -e * 0.32; q.scale.z = 0.5;
    add(ball(0.075 * k, h, 24), e * 0.055, -0.085, 0.215).scale.set(1.05, 0.8, 0.7);
    if (augen) { const u = new THREE.Group(); u.position.set(e * 0.1 * k, 0.03 * k, 0.2 * k); const a = ball(0.078 * k, w, 26), b = ball(0.056 * k, i, 24), c = ball(0.036 * k, s, 20), d = ball(0.014 * k, w, 12); b.position.z = 0.03 * k; c.position.z = 0.058 * k; c.scale.set(0.7, 1.15, 0.7); d.position.set(0.016 * k, 0.026 * k, 0.082 * k); u.add(a, b, c, d); g.add(u); L.push(u); }
    for (let j = 0; j < 3; j++) { const b = add(kapsel(0.0045 * k, 0.17 * k, h), e * 0.19, -0.07 + j * 0.03, 0.2); b.rotation.z = PI / 2 + e * (0.18 - j * 0.18); b.castShadow = false; } }
  add(ball(0.028 * k, ro, 18), 0, -0.045, 0.262).scale.set(1.3, 0.85, 0.8); for (let j = -1; j <= 1; j++) { const b = add(kapsel(0.014 * k, 0.07 * k, st), j * 0.05, 0.185, 0.155); b.rotation.x = -0.75; }
  g.userData.augen = L; return g;
}
const R = (y) => Math.max(0.03, 0.47 - 0.37 * (y - 0.62)); // Radius des Baums in Höhe y (·g)
ding('ding_tannenbaum', ['talking_christmas_tree'], 'Sprechender Weihnachtsbaum (1.75 m) mit Kugeln, Lichterkette und Stern; „durst“ 0..1 = braun, hängend, Nadeln fallen; „lichter“; „katze“ 0 keine, 1 = nur zwei Augen blinzeln oben im Baum, 2 = Katze schaut heraus.', { farbe: F('#2f9a55', 'Nadeln'), durst: Z(0, 1, 0, 'wie vertrocknet'), lichter: J(true, 'Lichterkette leuchtet'), schmuck: J(true, 'Kugeln und Stern'), katze: Z(0, 2, 0, '0 keine, 1 Augen im Baum, 2 Katze schaut heraus') }, {
  ton: 0.45,
  gesicht: ({ a, g }) => { const f = new THREE.Color(hex(a.farbe, '#2f9a55')).lerp(new THREE.Color('#b08a3a'), 0.8 * (a.durst || 0)), h = '#' + f.clone().offsetHSL(0, -0.03, 0.05).getHexString(), l = '#' + f.clone().offsetHSL(0, 0, -0.07).getHexString(); return { haut: h, lid: l, iris: '#7a4a22', flaeche: (x, y) => { const r = R(0.62 + y / g); return (Math.sqrt(Math.max(0.01, r * r - (x / g) ** 2)) - 0.47) * g; }, augen: { x: 0.145 * g, y: 0.1 * g, r: 0.115 * g }, mund: { y: -0.15 * g, g: 1.45 } }; },
  geometrie: (g) => ({ b: 1.16 * g, h: 1.75 * g, t: 1.1 * g, gb: 0.66 * g, gh: 0.6 * g, gy: 0.62 * g, gz: 0.485 * g, armY: 0.6 * g, armL: 0.5 * g, beinX: 0.17 * g }),
  baue({ g, a, add, eigen }) {
    const d = a.durst || 0, c0 = new THREE.Color(hex(a.farbe, '#2f9a55')), br = new THREE.Color('#b08a3a'), f = c0.clone().lerp(br, 0.8 * d), hx = (c) => '#' + c.getHexString(), m = eigen(hx(f), { rau: 0.75, samt: 0.5 }), P = [];
    add(dreh([[0.001, 0.0], [0.13, 0.0], [0.12, 0.2], [0.001, 0.2]].map(([x, y]) => [x * g, y * g]), stoff('#7a4a2a', { rau: 0.8 }), 30, 0), 0, 0, 0);
    add(dreh([[0.001, 0.12], [0.5, 0.1], [0.66, 0.16], [R(0.3), 0.3], [R(0.62), 0.62], [R(1), 1], [R(1.35), 1.35], [0.07, 1.62], [0.001, 1.68]].map(([x, y]) => [x * g, y * g]), m, 60, 60), 0, 0, 0);
    // Nadelbüschel in Etagen, das Gesicht bleibt frei
    const g0 = new THREE.ConeGeometry(0.05 * g, 0.22 * g, 7, 1); g0.rotateX(PI); g0.translate(0, -0.11 * g, 0); const list = [];
    for (let r = 0; r < 15; r++) { const y = 0.2 + r * 0.1, rad = R(y), n = Math.max(6, Math.round(rad * 62)), et = r % 3 === 0; for (let i = 0; i < n; i++) { const u = (i + (r % 2) * 0.5) / n * 2 * PI, au = Math.abs(Math.atan2(Math.sin(u), Math.cos(u))); if (y > 0.28 && y < 1.03 && au < 0.86 - Math.max(0, y - 0.85) * 0.9) continue; if (d > 0.5 && rnd(r * 91 + i) < 0.22 * d) continue; list.push([u, y, rad, et, r * 100 + i]); } }
    const im = new THREE.InstancedMesh(g0, stoff('#ffffff', { rau: 0.7, samt: 0.4 }), list.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YXZ'), V = new THREE.Vector3(), K = new THREE.Vector3(), C = new THREE.Color(); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; add(im, 0, 0, 0);
    list.forEach(([, , , et, s], i) => { C.copy(f).offsetHSL((rnd(s) - 0.5) * 0.03, 0, (rnd(s + 7) - 0.5) * 0.1 + (et ? 0.05 : 0)); im.setColorAt(i, C); });
    const setze = (t) => { list.forEach(([u, y, rad, et, s], i) => { const w = 0.05 * Math.sin(t * 2.2 + u * 3 + y * 5); E.set(-(et ? 0.95 : 0.6) + 0.42 * d + w, u, 0); Q.setFromEuler(E); const k = (et ? 1.3 : 1) * (0.8 + 0.4 * rnd(s + 3)) * (1 - 0.12 * d); V.set(Math.sin(u) * rad * 0.97 * g, (y + 0.03) * g, Math.cos(u) * rad * 0.97 * g); K.set(k, k, k); M.compose(V, Q, K); im.setMatrixAt(i, M); }); im.instanceMatrix.needsUpdate = true; }; setze(0);
    const L = [];
    if (a.schmuck !== false) {
      const fa = ['#e2342d', '#ffc53d', '#3f8fe0', '#e85aa8', '#ffffff'], go = stoff('#ffd34d', { rau: 0.15, metall: 0.5, lack: 1, leuchten: 0.25 });
      [[1.05, 0.33], [-1.02, 0.4], [1.2, 0.68], [-1.22, 0.75], [0.62, 1.1], [-0.55, 1.14], [0.1, 1.24], [1.5, 1.05], [-1.6, 1.0], [-0.7, 0.2], [0.72, 0.19], [0.5, 1.42], [-0.35, 1.45], [2.4, 0.5], [-2.3, 0.6], [3.1, 0.9]].forEach(([u, y], i) => { const r = R(y) + 0.09, q = new THREE.Group(), b = ball(0.072 * g, stoff(fa[i % 5], { rau: 0.08, metall: 0.35, lack: 1, spiegel: 1.4 }), 26), k = kapsel(0.018 * g, 0.02 * g, go); b.position.y = -0.09 * g; q.add(b, k); add(q, Math.sin(u) * r * g, y * g, Math.cos(u) * r * g); P.push([q, i]); });
      const sp = [], le = stoff('#24523a', { rau: 0.6 }); for (let i = 0; i <= 40; i++) { const u = 0.95 + i * 0.36, y = 1.08 + i * 0.0135, r = R(y) + 0.075; sp.push([Math.sin(u) * r * g, y * g, Math.cos(u) * r * g]); } add(schlauch(sp, 0.009 * g, le, { n: 160, s: 6 }), 0, 0, 0);
      const li = (x, y, z, i) => { const c = ['#ffe07a', '#ff6a5a', '#7ad0ff', '#8cf07a'][i % 4]; add(ball(0.03 * g, stoff('#6b7384', { rau: 0.3 }), 14), x, y, z); const an = add(ball(0.034 * g, stoff(c, { rau: 0.2, leuchten: 1.5 }), 16), x, y, z); an.castShadow = false; L.push([an, i]); }; for (let i = 1; i < 40; i += 2) li(...sp[i], (i - 1) / 2); for (let i = 0; i < 14; i++) { const u = 1.0 + i * 0.33, y = 0.52 + 0.1 * Math.sin(i), r = R(y) + 0.09; li(Math.sin(u) * r * g, y * g, Math.cos(u) * r * g, i + 1); }
      const f2 = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = (i % 2 ? 0.075 : 0.165) * g, u = i * PI / 5 + PI / 2; f2[i ? 'lineTo' : 'moveTo'](Math.cos(u) * r, Math.sin(u) * r); } f2.closePath(); const sg = new THREE.ExtrudeGeometry(f2, { depth: 0.05 * g, bevelEnabled: true, bevelSize: 0.022 * g, bevelThickness: 0.022 * g, bevelSegments: 4 }); sg.translate(0, 0, -0.025 * g); const s = new THREE.Mesh(sg, go); s.castShadow = true; add(s, 0, 1.76 * g, 0); s.rotation.z = d * 0.45; P.push([s, 99]);
    }
    // fallende und liegende Nadeln
    const N = Math.round(46 * d), nm = N ? new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.008 * g, 0.065 * g, 4, 6), stoff(hx(c0.clone().lerp(br, 0.65)), { rau: 0.7 }), N * 3) : null; if (nm) { nm.frustumCulled = false; nm.castShadow = true; add(nm, 0, 0, 0); }
    const nadeln = (t) => { if (!nm) return; for (let i = 0; i < N * 3; i++) { const u = rnd(i) * 2 * PI, r = 0.3 + 0.5 * rnd(i + 400); if (i < N) { const p = (t * (0.45 + 0.3 * rnd(i + 90)) + rnd(i + 50)) % 1, h = 0.35 + 1.0 * rnd(i + 20); V.set((Math.sin(u) * r + 0.05 * Math.sin(t * 5 + i)) * g, (h * (1 - p * p) - 0.18 * p) * g, Math.cos(u) * r * g); E.set(t * 4 + i, u, t * 3); } else { V.set(Math.sin(u) * r * 1.35 * g, (-0.19 + 0.012 * (i % 3)) * g, Math.cos(u) * r * 1.35 * g); E.set(PI / 2, 0, u * 3); } Q.setFromEuler(E); K.setScalar(1); M.compose(V, Q, K); nm.setMatrixAt(i, M); } nm.instanceMatrix.needsUpdate = true; }; nadeln(0);
    const kz = Math.round(a.katze || 0); let kk = null; if (kz) { kk = katzenkopf(0.95 * g, '#f08a3c'); if (kz === 1) kk.children.forEach((q) => { q.visible = kk.userData.augen.includes(q); }); add(kk, 0.1 * g, 1.27 * g, (R(1.27) + (kz === 1 ? -0.02 : 0.02)) * g); if (kz === 2) for (const e of [-1, 1]) { const p = add(weich(0.12 * g, 0.1 * g, 0.14 * g, stoff('#fff0dc', { rau: 0.85, samt: 0.9 }), 0.8, 0.8, 22), (0.1 + e * 0.17) * g, 1.05 * g, (R(1.05) + 0.12) * g); void p; } }
    return { zeit: (t) => { setze(t); nadeln(t); P.forEach(([q, i]) => { if (i === 99) q.rotation.z = d * 0.45 + 0.06 * Math.sin(t * 2); else q.rotation.z = 0.16 * Math.sin(t * 3 + i * 1.3); }); L.forEach(([q, i]) => { q.visible = a.lichter !== false && ((Math.floor(t * 3) + i) % 3 !== 0); }); if (kk) { const b = (t * 0.55) % 1 < 0.1 ? 0.08 : 1; kk.userData.augen.forEach((u) => { u.scale.y = b; }); kk.rotation.set(0.05 * Math.sin(t * 2), 0.25 * Math.sin(t * 1.3), 0.12 * Math.sin(t * 1.7)); if (kz === 1) kk.visible = true; } } };
  },
});
ding('ding_heizung', ['talking_radiator'], 'Sprechende Heizung (1.1 m): weiße Rippen, Drehregler, glüht vor Hitze (heiss) – der freche Gegner des Baums.', { farbe: F('#ffffff', 'Lack'), heiss: J(true, 'Hitze-Wellen') }, {
  ton: 0.15,
  gesicht: ({ g }) => ({ haut: '#ffd9c8', lid: '#eec0ab', iris: '#ff7a2f', flaeche: weichflaeche(0.42 * g, 0.36 * g, 0.12 * g, 0.4, 0.4), augen: { x: 0.16 * g, y: 0.07 * g, r: 0.115 * g }, mund: { y: -0.15 * g, g: 1.4 } }),
  geometrie: (g) => ({ b: 1.3 * g, h: 0.98 * g, t: 0.4 * g, gb: 0.72 * g, gh: 0.6 * g, gy: 0.52 * g, gz: 0.23 * g, armY: 0.52 * g, armL: 0.46 * g, beinX: 0.34 * g }),
  baue({ g, a, add, eigen }) {
    const m = eigen(hex(a.farbe, '#ffffff'), { rau: 0.25, lack: 0.8 }), me = stoff('#c9d2de', { rau: 0.2, metall: 0.8 }), r = stoff('#e2342d', { rau: 0.25, lack: 1 }), w = stoff('#ff8a3c', { rau: 0.5, deck: 0.5, leuchten: 0.6 }), W = [];
    for (let i = 0; i < 8; i++) add(weich(0.15 * g, 0.94 * g, 0.32 * g, m, 0.6, 0.6, 28), (i - 3.5) * 0.158 * g, 0.5 * g, 0); add(weich(0.86 * g, 0.7 * g, 0.12 * g, m, 0.5, 0.5, 34), 0, 0.52 * g, 0.15 * g);
    const p = add(kapsel(0.035 * g, 0.18 * g, me), 0.7 * g, 0.86 * g, 0); p.rotation.z = PI / 2; const k = add(weich(0.16 * g, 0.18 * g, 0.18 * g, r, 0.8, 0.6, 26), 0.78 * g, 0.94 * g, 0);
    if (a.heiss !== false) for (let i = 0; i < 5; i++) { const q = add(schlauch(new Array(8).fill(0).map((_, j) => [Math.sin(j * 1.3) * 0.04 * g, j * 0.05 * g, 0]), 0.018 * g, w, { n: 40, s: 8 }), 0, 0, 0); q.castShadow = false; W.push([q, i]); }
    return { zeit: (t) => { k.rotation.x = t * 1.5; W.forEach(([q, i]) => { const u = (t * 0.7 + i * 0.21) % 1; q.position.set((i - 2) * 0.24 * g, (0.98 + u * 0.4) * g, 0); q.scale.setScalar(0.5 + 0.7 * Math.sin(u * PI)); q.visible = u > 0.05 && u < 0.92; }); } };
  },
});
