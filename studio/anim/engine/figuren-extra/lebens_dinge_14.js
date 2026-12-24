// Sprechende Dinge, Teil 14 (Lebenstipp 120 „Handy mit Fieber“): ding_sonne, ding_gamepad, ding_kopfkissen, ding_feuerhelm.
import * as THREE from 'three';
import { hex, hellig } from '../farben.js';
import { stoff, weich, ball, ring, kapsel } from '../bibliothek/lebens_studio.js';
import { ding, F, Z, J } from './lebens_dinge.js';
const PI = Math.PI;
const zyl = (r1, r2, h, m, n = 32) => { const q = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, n), m); q.castShadow = q.receiveShadow = true; return q; };
ding('ding_sonne', ['sun_suspect'], 'Runde Sonne mit Gesicht und langsam drehendem Strahlenkranz; „brille“ = Sonnenbrille auf der Stirn.', { farbe: F('#ffb31f', 'Sonne'), brille: J(false, 'Sonnenbrille auf der Stirn') }, {
  ton: 0.2,
  gesicht: ({ a, g }) => { const h = hex(a.farbe, '#ffb31f'); return { haut: h, lid: hellig(h, -0.07), iris: '#b0522a', augen: { x: 0.17 * g, y: 0.09 * g, r: 0.14 * g }, mund: { y: -0.16 * g, g: 1.5 } }; },
  geometrie: (g) => ({ b: 1.2 * g, h: 1.25 * g, t: 0.8 * g, gb: 0.8 * g, gh: 0.66 * g, gy: 0.64 * g, gz: 0.39 * g, armY: 0.5 * g, armL: 0.46 * g, beinX: 0.2 * g }),
  baue({ g, a, add, eigen }) {
    const h = hex(a.farbe, '#ffb31f'), m = eigen(h, { rau: 0.4, lack: 0.4 }), s = stoff(hellig(h, 0.06), { rau: 0.4, lack: 0.4 }), s2 = stoff('#ff8a2a', { rau: 0.4, lack: 0.4 }), K = new THREE.Group(); const k = add(ball(0.53 * g, m, 48), 0, 0.62 * g, 0); k.scale.set(1, 1, 0.74); add(K, 0, 0.62 * g, -0.1 * g);
    for (let i = 0; i < 14; i++) { const w = i / 14 * PI * 2, q = new THREE.Mesh(new THREE.ConeGeometry((i % 2 ? 0.1 : 0.12) * g, (i % 2 ? 0.2 : 0.3) * g, 20), i % 2 ? s2 : s); q.castShadow = true; const r = (i % 2 ? 0.6 : 0.65) * g; q.position.set(-Math.sin(w) * r, Math.cos(w) * r, 0); q.rotation.z = w; K.add(q); }
    if (a.brille) { const d = stoff('#1c1e28', { rau: 0.15, lack: 1 }); for (const x of [-1, 1]) add(weich(0.26 * g, 0.15 * g, 0.06 * g, d, 0.06, 0.2, 24), x * 0.16 * g, 0.99 * g, 0.34 * g).rotation.x = -0.5; add(weich(0.1 * g, 0.03 * g, 0.03 * g, d, 0.01, 0.1, 10), 0, 1.01 * g, 0.35 * g); }
    return { zeit(t) { K.rotation.z = t * 0.5; K.scale.setScalar(1 + 0.03 * Math.sin(t * 5)); } };
  },
});
ding('ding_gamepad', ['game_suspect'], 'Spiel-Controller mit Gesicht, zwei Sticks als Ohren, bunte Knöpfe blinken.', { farbe: F('#7a5cf0', 'Gehäuse') }, {
  ton: 0,
  gesicht: ({ a, g }) => { const h = hex(a.farbe, '#7a5cf0'); return { haut: h, lid: hellig(h, -0.07), iris: '#2fb58a', augen: { x: 0.17 * g, y: 0.08 * g, r: 0.135 * g }, mund: { y: -0.15 * g, g: 1.4 } }; },
  geometrie: (g) => ({ b: 1.5 * g, h: 1.15 * g, t: 0.6 * g, gb: 0.8 * g, gh: 0.6 * g, gy: 0.62 * g, gz: 0.315 * g, armY: 0.5 * g, armL: 0.44 * g, beinX: 0.22 * g }),
  baue({ g, a, add, eigen }) {
    const h = hex(a.farbe, '#7a5cf0'), m = eigen(h, { rau: 0.4, lack: 0.5 }), d = stoff('#2a2440', { rau: 0.5 }), KN = []; add(weich(1.24 * g, 0.78 * g, 0.6 * g, m, 0.28, 0.3, 44), 0, 0.62 * g, 0);
    for (const s of [-1, 1]) { const q = add(kapsel(0.23 * g, 0.36 * g, m), s * 0.6 * g, 0.42 * g, 0); q.rotation.z = s * 0.35; add(zyl(0.07 * g, 0.09 * g, 0.16 * g, d, 24), s * 0.34 * g, 1.06 * g, 0); add(ball(0.13 * g, d, 26), s * 0.34 * g, 1.16 * g, 0).scale.set(1, 0.6, 1); }
    ['#ff5a5a', '#ffd34d', '#5ad48a', '#4ab8ff'].forEach((c, i) => { const w = i * PI / 2, mm = new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0.2, roughness: 0.3, clearcoat: 1 }), q = add(ball(0.055 * g, mm, 20), (0.56 + 0.09 * Math.cos(w)) * g, (0.72 + 0.09 * Math.sin(w)) * g, 0.27 * g); q.scale.z = 0.6; KN.push(mm); });
    for (const r of [0, PI / 2]) { const q = add(weich(0.22 * g, 0.075 * g, 0.06 * g, d, 0.025, 0.2, 14), -0.56 * g, 0.72 * g, 0.28 * g); q.rotation.z = r; }
    return { zeit(t) { KN.forEach((q, i) => { q.emissiveIntensity = Math.floor(t * 6) % 4 === i ? 1 : 0.12; }); } };
  },
});
ding('ding_kopfkissen', ['pillow_suspect'], 'Dickes weiches Kopfkissen mit Gesicht, vier Zipfeln und Naht.', { farbe: F('#a9bdf2', 'Bezug') }, {
  ton: 0.4,
  gesicht: ({ a, g }) => { const h = hex(a.farbe, '#a9bdf2'); return { haut: h, lid: hellig(h, -0.07), iris: '#5a4ac0', augen: { x: 0.18 * g, y: 0.07 * g, r: 0.14 * g }, mund: { y: -0.16 * g, g: 1.4 } }; },
  geometrie: (g) => ({ b: 1.5 * g, h: 1.15 * g, t: 0.8 * g, gb: 0.84 * g, gh: 0.62 * g, gy: 0.58 * g, gz: 0.4 * g, armY: 0.45 * g, armL: 0.42 * g, beinX: 0.24 * g }),
  baue({ g, a, add, eigen }) {
    const h = hex(a.farbe, '#a9bdf2'), m = eigen(h, { rau: 0.9, samt: 0.5 }), n = stoff(hellig(h, 0.09), { rau: 0.9 }); const k = add(weich(1.42 * g, 0.98 * g, 0.78 * g, m, 0.36, 0.5, 48), 0, 0.57 * g, 0);
    for (const x of [-1, 1]) for (const y of [-1, 1]) { const z = add(ball(0.15 * g, m, 24), x * 0.66 * g, (0.57 + y * 0.42) * g, 0); z.scale.set(1.25, 0.9, 0.7); z.rotation.z = x * y * PI / 4; add(ball(0.055 * g, n, 18), x * 0.8 * g, (0.57 + y * 0.52) * g, 0); }
    for (const y of [-1, 1]) add(kapsel(0.022 * g, 1.0 * g, n), 0, (0.57 + y * 0.485) * g, 0).rotation.z = PI / 2;
    return { zeit(t) { k.scale.set(1 + 0.012 * Math.sin(t * 2.4), 1 + 0.02 * Math.sin(t * 2.4 + 1), 1); } };
  },
});
ding('ding_feuerhelm', ['fire_helmet'], 'Roter Feuerwehrhelm mit Gesicht, breiter Krempe, Kamm und gelbem Schild (ohne echtes Wappen).', { farbe: F('#e0302a', 'Helm') }, {
  ton: -0.3,
  gesicht: ({ g }) => ({ haut: '#f2c08e', lid: '#e3ad78', iris: '#3a6ac0', augen: { x: 0.17 * g, y: 0.09 * g, r: 0.13 * g }, mund: { y: -0.16 * g, g: 1.4 } }),
  geometrie: (g) => ({ b: 1.3 * g, h: 1.5 * g, t: 0.9 * g, gb: 0.8 * g, gh: 0.6 * g, gy: 0.5 * g, gz: 0.4 * g, armY: 0.4 * g, armL: 0.46 * g, beinX: 0.22 * g }),
  baue({ g, a, add, eigen }) {
    const h = hex(a.farbe, '#e0302a'), m = eigen(h, { rau: 0.25, lack: 0.9 }), ha = stoff('#f2c08e', { rau: 0.55 }), ge = stoff('#ffc93a', { rau: 0.3, lack: 0.8 }), d = stoff(hellig(h, -0.1), { rau: 0.3, lack: 0.8 }); add(weich(1.02 * g, 0.86 * g, 0.78 * g, ha, 0.32, 0.35, 44), 0, 0.48 * g, 0);
    const kr = add(zyl(0.7 * g, 0.74 * g, 0.07 * g, m, 48), 0, 0.93 * g, 0); kr.scale.z = 0.85; const ku = add(new THREE.Mesh(new THREE.SphereGeometry(0.53 * g, 40, 24, 0, PI * 2, 0, PI / 2), m), 0, 0.94 * g, 0); ku.castShadow = true; ku.scale.set(1, 0.95, 0.85);
    const ka = add(new THREE.Mesh(new THREE.TorusGeometry(0.5 * g, 0.055 * g, 14, 40, PI), d), 0, 0.95 * g, 0); ka.castShadow = true; ka.rotation.y = PI / 2; ka.scale.set(0.86, 1, 1); add(weich(0.32 * g, 0.36 * g, 0.07 * g, ge, 0.09, 0.3, 26), 0, 1.16 * g, 0.42 * g).rotation.x = -0.22; const f = add(ball(0.085 * g, m, 20), 0, 1.15 * g, 0.46 * g); f.scale.set(0.8, 1.2, 0.5);
    return {};
  },
});
