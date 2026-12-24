// Sprechende Dinge, Teil 13 (Lebenstipp 118 „Reißverschluss“): ding_zipper (Zip, der Schieber), ding_bleistift (Doktor), ding_seife, ding_zange, ding_jacke.
import * as THREE from 'three';
import { hex, hellig } from '../farben.js';
import { stoff, weich, ball, ring, kapsel } from '../bibliothek/lebens_studio.js';
import { ding, F, Z, J, rnd } from './lebens_dinge.js';
const PI = Math.PI;
const zyl = (r1, r2, h, m, n = 32) => { const q = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, n), m); q.castShadow = q.receiveShadow = true; return q; };
ding('ding_zipper', ['zip_the_slider'], 'Zip, der Reißverschluss-Schieber: rundes goldenes Metallgesicht mit Bügel und baumelndem Zieher auf dem Kopf. „stoff“ = so viel Jackenfutter steckt im Mund (0–1).', { farbe: F('#eba528', 'Metall'), stoff: Z(0, 1, 0, 'Stoff im Mund'), sfarbe: F('#e0363f', 'Farbe des Futters') }, {
  ton: 0.2,
  gesicht: ({ a, g }) => { const h = hex(a.farbe, '#f0b53a'); return { haut: h, lid: hellig(h, -0.08), iris: '#2f7a5a', augen: { x: 0.17 * g, y: 0.12 * g, r: 0.145 * g }, mund: { y: -0.17 * g, g: 1.5 } }; },
  geometrie: (g) => ({ b: 1.02 * g, h: 1.3 * g, t: 0.6 * g, gb: 0.78 * g, gh: 0.7 * g, gy: 0.56 * g, gz: 0.315 * g, armY: 0.45 * g, armL: 0.46 * g, beinX: 0.18 * g }),
  baue({ g, a, add, eigen }) {
    const h = hex(a.farbe, '#f0b53a'), m = eigen(h, { rau: 0.18, lack: 1, spiegel: 1.3 }), d = stoff(hellig(h, -0.14), { rau: 0.25, lack: 0.8 }), s = stoff('#dfe5ee', { rau: 0.14, lack: 1, spiegel: 1.3 }), r = stoff(hex(a.sfarbe, '#e0363f'), { rau: 0.85, samt: 0.7 }), Zi = new THREE.Group();
    add(weich(0.98 * g, 0.92 * g, 0.6 * g, m, 0.26, 0.3, 48), 0, 0.54 * g, 0); for (const x of [-1, 1]) { const q = add(ball(0.22 * g, m, 30), x * 0.36 * g, 0.9 * g, 0); q.scale.set(1, 0.8, 1.05); const n = add(zyl(0.05 * g, 0.05 * g, 0.03 * g, d, 20), x * 0.4 * g, 0.24 * g, 0.29 * g); n.rotation.x = PI / 2; }
    const b = add(ring(0.17 * g, 0.05 * g, d, 40, 16), 0, 0.98 * g, 0.08 * g); b.rotation.y = 0; add(Zi, 0, 1.13 * g, 0.08 * g); Zi.add(ring(0.09 * g, 0.03 * g, s, 30, 12)); const pl = weich(0.2 * g, 0.46 * g, 0.07 * g, s, 0.08, 0.4, 24); pl.position.set(0, -0.3 * g, 0); Zi.add(pl); const lo = ring(0.045 * g, 0.018 * g, d, 24, 10); lo.position.set(0, -0.44 * g, 0.04 * g); Zi.add(lo);
    const T = []; if (a.stoff > 0.02) for (let i = 0; i < 5; i++) { const q = add(ball((0.15 + 0.03 * (i % 2)) * g, r, 26), (-0.2 + i * 0.1) * g, (0.34 - 0.03 * (i % 2)) * g, 0.34 * g); q.scale.set(0.8, (0.8 + 0.5 * a.stoff) * (0.6 + 0.4 * a.stoff), 0.75); T.push(q); const u = add(kapsel(0.078 * g, (0.3 + 0.06 * (i % 2)) * a.stoff * g, r), (-0.19 + i * 0.095) * g * (1 + 0.25 * a.stoff), (0.2 - 0.03 * (i % 2)) * g, (0.41 + 0.025 * (i % 2)) * g); u.rotation.z = (i - 2) * 0.09; T.push(u); }
    return { zeit(t) { Zi.rotation.z = 2.25 + 0.16 * Math.sin(t * 4.2); T.forEach((q, i) => { q.rotation.z = 0.12 * Math.sin(t * 7 + i); }); } };
  },
});
ding('ding_bleistift', ['pencil_doctor'], 'Doktor Bleistift: gelber Bleistift mit Spitze oben, Stirnspiegel und Radiergummi-Schuhen. „arzt“ = Stirnband mit Spiegel.', { farbe: F('#ffc52e', 'Lack'), arzt: J(true, 'Stirnspiegel') }, {
  ton: 0.1,
  gesicht: ({ a, g }) => { const h = hex(a.farbe, '#ffc52e'); return { haut: h, lid: hellig(h, -0.08), iris: '#3a5fc0', augen: { x: 0.125 * g, y: 0.08 * g, r: 0.11 * g }, mund: { y: -0.13 * g, g: 1.15 } }; },
  geometrie: (g) => ({ b: 0.6 * g, h: 1.75 * g, t: 0.56 * g, gb: 0.48 * g, gh: 0.5 * g, gy: 0.74 * g, gz: 0.285 * g, armY: 0.5 * g, armL: 0.44 * g, beinX: 0.12 * g }),
  baue({ g, a, add, eigen }) {
    const h = hex(a.farbe, '#ffc52e'), m = eigen(h, { rau: 0.3, lack: 0.9 }), m2 = stoff(hellig(h, -0.07), { rau: 0.3, lack: 0.9 }), ho = stoff('#f1cf9a', { rau: 0.7 }), gr = stoff('#3b3f4a', { rau: 0.25, lack: 0.6 }), me = stoff('#cfd6e0', { rau: 0.2, lack: 1 }), gu = stoff('#ff8fa3', { rau: 0.7 });
    add(weich(0.58 * g, 1.02 * g, 0.54 * g, m, 0.13, 0.12, 40), 0, 0.7 * g, 0); for (const x of [-1, 1]) add(weich(0.06 * g, 0.98 * g, 0.4 * g, m2, 0.02, 0.1, 16), x * 0.285 * g, 0.7 * g, 0);
    add(zyl(0.07 * g, 0.27 * g, 0.4 * g, ho, 28), 0, 1.4 * g, 0); const sp = add(new THREE.Mesh(new THREE.ConeGeometry(0.072 * g, 0.18 * g, 24), gr), 0, 1.68 * g, 0); sp.castShadow = true;
    add(zyl(0.29 * g, 0.29 * g, 0.12 * g, me, 32), 0, 0.16 * g, 0); add(zyl(0.27 * g, 0.24 * g, 0.12 * g, gu, 32), 0, 0.06 * g, 0);
    if (a.arzt !== false) { add(weich(0.64 * g, 0.075 * g, 0.6 * g, stoff('#ffffff', { rau: 0.6 }), 0.03, 0.14, 30), 0, 1.02 * g, 0); const s = add(zyl(0.12 * g, 0.12 * g, 0.03 * g, me, 32), 0.1 * g, 1.1 * g, 0.33 * g); s.rotation.x = PI / 2 - 0.15; const l = add(zyl(0.035 * g, 0.035 * g, 0.035 * g, gr, 20), 0.1 * g, 1.1 * g, 0.335 * g); l.rotation.x = PI / 2 - 0.15; }
    return {};
  },
});
ding('ding_seife', ['soap_bar'], 'Trockenes Seifenstück mit Schaumkrone und Seifenblasen.', { farbe: F('#ff9ec4', 'Seife') }, {
  ton: 0.3,
  gesicht: ({ a, g }) => { const h = hex(a.farbe, '#ff9ec4'); return { haut: h, lid: hellig(h, -0.07), iris: '#8a4ac0', augen: { x: 0.14 * g, y: 0.06 * g, r: 0.12 * g }, mund: { y: -0.13 * g, g: 1.3 } }; },
  geometrie: (g) => ({ b: 1.05 * g, h: 0.9 * g, t: 0.6 * g, gb: 0.68 * g, gh: 0.5 * g, gy: 0.4 * g, gz: 0.31 * g, armY: 0.36 * g, armL: 0.42 * g, beinX: 0.2 * g }),
  baue({ g, a, add, eigen }) {
    const m = eigen(hex(a.farbe, '#ff9ec4'), { rau: 0.35, lack: 0.5 }), w = stoff('#ffffff', { rau: 0.3, lack: 0.6 }), bl = new THREE.MeshPhysicalMaterial({ color: '#e8f8ff', roughness: 0.05, transparent: true, opacity: 0.38, clearcoat: 1 }), B = []; add(weich(1.04 * g, 0.7 * g, 0.6 * g, m, 0.24, 0.3, 44), 0, 0.41 * g, 0);
    for (let i = 0; i < 9; i++) add(ball((0.1 + 0.06 * rnd(i)) * g, w, 22), (-0.34 + i * 0.085) * g, (0.76 + 0.05 * rnd(i + 4)) * g, (rnd(i + 8) - 0.5) * 0.22 * g);
    for (let i = 0; i < 5; i++) { const q = add(ball((0.06 + 0.05 * rnd(i + 20)) * g, bl, 22), 0, 0, 0); q.castShadow = false; B.push(q); }
    return { zeit(t) { B.forEach((q, i) => { const u = (t * 0.35 + i / 5) % 1; q.position.set((-0.45 + i * 0.22 + 0.05 * Math.sin(t * 3 + i)) * g, (0.85 + u * 0.8) * g, 0.1 * g); q.scale.setScalar(Math.max(0.01, Math.sin(PI * u))); }); } };
  },
});
ding('ding_zange', ['pliers'], 'Zange mit Gesicht: rote Griffe als Hosenbeine, zwei Metallkiefer als Schnabel oben. „schnapp“ = Kiefer klappern (0–1).', { farbe: F('#e23b3b', 'Griffe'), schnapp: Z(0, 1, 0.4, 'Klappern') }, {
  ton: -0.4,
  gesicht: ({ g }) => ({ haut: '#aeb8c6', lid: '#98a3b2', iris: '#c04a2a', augen: { x: 0.14 * g, y: 0.06 * g, r: 0.12 * g }, mund: { y: -0.15 * g, g: 1.2 } }),
  geometrie: (g) => ({ b: 0.78 * g, h: 1.75 * g, t: 0.46 * g, gb: 0.56 * g, gh: 0.54 * g, gy: 0.86 * g, gz: 0.245 * g, armY: 0.78 * g, armL: 0.42 * g, beinX: 0.24 * g }),
  baue({ g, a, add, eigen }) {
    const m = eigen('#aeb8c6', { rau: 0.22, lack: 0.9, spiegel: 1.2 }), r = stoff(hex(a.farbe, '#e23b3b'), { rau: 0.4, lack: 0.6 }), d = stoff('#7f8a99', { rau: 0.3 }), K = []; add(weich(0.72 * g, 0.66 * g, 0.44 * g, m, 0.22, 0.34, 40), 0, 0.88 * g, 0);
    for (const s of [-1, 1]) { const q = new THREE.Group(); add(q, s * 0.04 * g, 1.12 * g, 0); const k = weich(0.25 * g, 0.62 * g, 0.34 * g, m, 0.09, 0.2, 28); k.position.set(s * 0.13 * g, 0.28 * g, 0); q.add(k); for (let i = 0; i < 4; i++) { const z = weich(0.05 * g, 0.05 * g, 0.3 * g, d, 0.01, 0.1, 10); z.position.set(s * 0.012 * g, (0.2 + i * 0.09) * g, 0); q.add(z); } K.push([q, s]); const b = add(kapsel(0.12 * g, 0.4 * g, r), s * 0.25 * g, 0.36 * g, 0); b.rotation.z = s * 0.2; }
    return { zeit(t) { for (const [q, s] of K) q.rotation.z = -s * (0.1 + a.schnapp * 0.22 * (0.5 + 0.5 * Math.sin(t * 11))); } };
  },
});
ding('ding_jacke', ['puffer_jacket'], 'Dicke Daunenjacke mit Gesicht, Kragen und Reißverschluss-Streifen.', { farbe: F('#2f8fe0', 'Jacke'), futter: F('#e0363f', 'Futter im Kragen') }, {
  ton: -0.1,
  gesicht: ({ a, g }) => { const h = hex(a.farbe, '#2f8fe0'); return { haut: h, lid: hellig(h, -0.07), iris: '#5a3a1f', augen: { x: 0.17 * g, y: 0.08 * g, r: 0.13 * g }, mund: { y: -0.15 * g, g: 1.4 } }; },
  geometrie: (g) => ({ b: 1.3 * g, h: 1.7 * g, t: 0.8 * g, gb: 0.8 * g, gh: 0.6 * g, gy: 1.06 * g, gz: 0.4 * g, armY: 0.95 * g, armL: 0.5 * g, beinX: 0.24 * g }),
  baue({ g, a, add, eigen }) {
    const h = hex(a.farbe, '#2f8fe0'), m = eigen(h, { rau: 0.4, lack: 0.5 }), m2 = stoff(hellig(h, -0.05), { rau: 0.4, lack: 0.5 }), r = stoff(hex(a.futter, '#e0363f'), { rau: 0.85, samt: 0.6 }), go = stoff('#f0b53a', { rau: 0.2, lack: 1 });
    [[0.2, 1.2, 0.3], [0.46, 1.26, 0.32], [1.04, 1.22, 0.92]].forEach(([y, b, hh], i) => add(weich(b * g, hh * g, 0.78 * g, i % 2 ? m2 : m, Math.min(hh * 0.48, 0.3), 0.35, 44), 0, y * g, 0));
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const q = add(ball(0.21 * g, i % 2 ? m2 : m, 26), s * (0.62 + i * 0.05) * g, (1.22 - i * 0.24) * g, 0); q.scale.set(1, 0.72, 1); }
    const k = add(ring(0.32 * g, 0.13 * g, m, 44, 18), 0, 1.52 * g, 0); k.rotation.x = PI / 2; k.scale.set(1.15, 0.85, 1.3); const f = add(ring(0.24 * g, 0.09 * g, r, 40, 16), 0, 1.58 * g, 0); f.rotation.x = PI / 2; f.scale.set(1.15, 0.85, 1);
    for (let i = 0; i < 8; i++) add(weich(0.1 * g, 0.045 * g, 0.05 * g, go, 0.02, 0.2, 12), (i % 2 ? 0.02 : -0.02) * g, (0.08 + i * 0.07) * g, 0.405 * g);
    return {};
  },
});
