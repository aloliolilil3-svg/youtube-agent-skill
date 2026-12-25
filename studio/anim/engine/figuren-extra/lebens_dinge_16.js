// Sprechende Dinge, Teil 16 (Lebenstipp 171 „Schraube“): ding_schraube (Kreuzkopf-Schraube, das Kreuz ist die Nase), ding_schrauber, ding_gummiring, ding_stahlwolle.
import * as THREE from 'three';
import { hex, hellig } from '../farben.js';
import { stoff, weich, ball, ring, kapsel, schlauch } from '../bibliothek/lebens_studio.js';
import { ding, F, Z, J, rnd } from './lebens_dinge.js';
const PI = Math.PI;
const zyl = (r1, r2, h, m, n = 40) => { const q = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, n), m); q.castShadow = q.receiveShadow = true; return q; };
ding('ding_schraube', ['screw_face'], 'Kreuzschlitz-Schraube: großer runder Metallkopf nach vorn (+Z), das Kreuz sitzt als Nase zwischen Augen und Mund. „kaputt“ 0–1 = Kreuz ausgenudelt bis zum runden Loch; „gummi“ = breites Gummiband liegt über dem Kreuz; „quer“ = Gewinde zeigt nach hinten (steckt im Holz) statt nach unten.', { farbe: F('#8fa3bf', 'Metall'), kaputt: Z(0, 1, 0, 'wie sehr das Kreuz abgenutzt ist'), gummi: J(false, 'Gummiband über dem Kreuz'), gfarbe: F('#2f9be8', 'Gummiband'), quer: J(false, 'Gewinde nach hinten') }, {
  ton: 0.1,
  gesicht: ({ a, g }) => { const h = hex(a.farbe, '#8fa3bf'); return { haut: h, lid: hellig(h, -0.1), iris: '#2f6fc0', augen: { x: 0.215 * g, y: 0.235 * g, r: 0.135 * g }, mund: { y: -0.31 * g, g: 1.35 } }; },
  geometrie: (g, a) => ({ b: 1.16 * g, h: a.quer ? 1.2 * g : 1.55 * g, t: 0.4 * g, gb: 0.9 * g, gh: 0.9 * g, gy: (a.quer ? 0.6 : 0.96) * g, gz: 0.225 * g, armY: (a.quer ? 0.5 : 0.72) * g, armL: 0.44 * g, beinX: 0.1 * g }),
  baue({ g, a, add, eigen }) {
    const h = hex(a.farbe, '#8fa3bf'), m = eigen(h, { rau: 0.24, lack: 1, spiegel: 1.1 }), d = stoff(hellig(h, -0.18), { rau: 0.3, lack: 0.8 }), dk = stoff('#2a3040', { rau: 0.6 }), y0 = (a.quer ? 0.6 : 0.96) * g, k = Math.max(0, Math.min(1, a.kaputt || 0));
    // Kopf: flach gewölbte Scheibe
    const P = [[0, 0.225], [0.2, 0.222], [0.38, 0.205], [0.5, 0.165], [0.57, 0.08], [0.58, 0], [0.55, -0.09], [0.4, -0.15], [0, -0.16]].reverse().map(([r, z]) => new THREE.Vector2(r * g, z * g)), kp = add(new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(P).getPoints(50), 72), m), 0, y0, 0); kp.rotation.x = PI / 2; kp.castShadow = kp.receiveShadow = true;
    const rg = add(ring(0.545 * g, 0.03 * g, d, 72, 12), 0, y0, 0.085 * g); rg.scale.z = 0.7;
    // Kreuz (Vertiefung als dunkle Form mit hellem Rand)
    const form = (s) => { const f = new THREE.Shape(), r0 = 0.05 + 0.105 * k, L = 0.19 - 0.012 * k, B = 0.044 + 0.03 * k; for (let i = 0; i <= 96; i++) { const w = i / 96 * 2 * PI, c = Math.abs(Math.cos(w)), n = Math.abs(Math.sin(w)), gr = Math.max(c, n), kl = Math.min(c, n), kr = Math.min(L / gr, B / Math.max(0.001, kl)), r = (Math.max(kr * (1 - 0.35 * k * (0.5 + 0.5 * Math.sin(w * 5 + 1))), r0 + 0.012 * k * Math.sin(w * 9)) + s) * g; const x = Math.cos(w) * r, y = Math.sin(w) * r; i ? f.lineTo(x, y) : f.moveTo(x, y); } return f; };
    const rand = add(new THREE.Mesh(new THREE.ShapeGeometry(form(0.018), 20), d), 0, y0 - 0.02 * g, 0.2275 * g), loch = add(new THREE.Mesh(new THREE.ShapeGeometry(form(0), 20), dk), 0, y0 - 0.02 * g, 0.2295 * g); rand.receiveShadow = loch.receiveShadow = true;
    if (k > 0.3) for (let i = 0; i < 9; i++) { const w = i * 0.7 + rnd(i), q = add(weich(0.012 * g, (0.05 + 0.07 * rnd(i + 3)) * g, 0.01 * g, d, 0.5, 0.5, 8), Math.cos(w) * 0.21 * g, y0 - 0.02 * g + Math.sin(w) * 0.21 * g, 0.224 * g); q.rotation.z = w - PI / 2 + 0.7; }
    if (k > 0.6) for (let i = 0; i < 5; i++) { const pts = []; for (let j = 0; j <= 10; j++) { const w = j * 0.75; pts.push([Math.cos(w) * 0.028 * g, j * 0.011 * g, Math.sin(w) * 0.028 * g]); } const q = add(schlauch(pts, 0.007 * g, stoff('#eef3fa', { rau: 0.15, lack: 1 }), { n: 40, s: 8 }), (-0.16 + i * 0.08) * g, y0 - (0.2 + 0.03 * rnd(i)) * g, 0.235 * g); q.rotation.z = (i - 2) * 0.5 + PI; }
    // Gewinde
    const sch = new THREE.Group(), L = a.quer ? 1.5 : 0.62; sch.add((() => { const q = zyl(0.15 * g, a.quer ? 0.13 * g : 0.09 * g, L * g, m, 36); q.position.y = -L * g / 2; return q; })());
    const pts = [], N = a.quer ? 11 : 5; for (let i = 0; i <= N * 14; i++) { const w = i / 14 * 2 * PI, u = i / (N * 14), r = (0.165 - (a.quer ? 0.02 : 0.06) * u) * g; pts.push([Math.cos(w) * r, -(0.05 + u * (L - 0.08)) * g, Math.sin(w) * r]); } sch.add(schlauch(pts, 0.026 * g, d, { n: N * 22, s: 10 }));
    if (a.quer) { add(sch, 0, y0, -0.12 * g); sch.rotation.x = PI / 2; } else add(sch, 0, y0 - 0.42 * g, -0.02 * g);
    if (a.gummi) { const gm = stoff(hex(a.gfarbe, '#2f9be8'), { rau: 0.55, lack: 0.35 }), q = add(weich(1.3 * g, 0.27 * g, 0.05 * g, gm, 0.16, 0.4, 40), 0, y0 - 0.02 * g, 0.25 * g); q.rotation.z = -0.06; const del = add(ball(0.07 * g, stoff(hellig(hex(a.gfarbe, '#2f9be8'), -0.12), { rau: 0.6 }), 24), 0, y0 - 0.02 * g, 0.272 * g); del.scale.z = 0.25; for (const s of [-1, 1]) { const e = add(weich(0.07 * g, 0.27 * g, 0.42 * g, gm, 0.4, 0.4, 24), s * 0.625 * g, y0 - 0.02 * g - s * 0.037 * g, 0.06 * g); e.rotation.z = -0.06; } }
    return { zeit() {} };
  },
});
ding('ding_schrauber', ['screwdriver_guy'], 'Schraubendreher mit Gesicht auf dem dicken Griff, Klinge nach oben. „klein“ = dünne, zu kleine Spitze; sonst passende Kreuzspitze.', { farbe: F('#ff7a1a', 'Griff'), klein: J(false, 'zu kleine Spitze') }, {
  ton: -0.2,
  gesicht: ({ a, g }) => { const h = hex(a.farbe, '#ff7a1a'); return { haut: h, lid: hellig(h, -0.08), iris: '#2a7a4a', augen: { x: 0.145 * g, y: 0.09 * g, r: 0.12 * g }, mund: { y: -0.14 * g, g: 1.25 } }; },
  geometrie: (g) => ({ b: 0.68 * g, h: 1.9 * g, t: 0.62 * g, gb: 0.54 * g, gh: 0.52 * g, gy: 0.52 * g, gz: 0.325 * g, armY: 0.4 * g, armL: 0.42 * g, beinX: 0.14 * g }),
  baue({ g, a, add, eigen }) {
    const h = hex(a.farbe, '#ff7a1a'), m = eigen(h, { rau: 0.25, lack: 1 }), d = stoff('#2b2f3a', { rau: 0.6 }), s = stoff('#8794a8', { rau: 0.2, lack: 1, spiegel: 1.1 }), r = a.klein ? 0.045 : 0.1;
    add(weich(0.66 * g, 0.98 * g, 0.62 * g, m, 0.3, 0.5, 48), 0, 0.5 * g, 0); for (const x of [-1, 1]) for (let i = 0; i < 2; i++) add(weich(0.06 * g, 0.6 * g, 0.12 * g, d, 0.5, 0.5, 16), x * 0.31 * g, 0.5 * g, (i - 0.5) * 0.26 * g);
    add(zyl(0.17 * g, 0.25 * g, 0.12 * g, d), 0, 1.02 * g, 0); add(zyl(r * g, r * g, 0.62 * g, s), 0, 1.36 * g, 0); add(zyl(r * 0.45 * g, r * g, 0.14 * g, s), 0, 1.73 * g, 0); for (const w of [0, PI / 2]) { const q = add(weich(r * 1.9 * g, 0.2 * g, r * 0.42 * g, s, 0.1, 0.2, 12), 0, 1.76 * g, 0); q.rotation.y = w; }
    return {};
  },
});
ding('ding_gummiring', ['rubber_band_guy'], 'Gummiband mit Gesicht: breiter gespannter Ring. „breit“ 0–1 = Breite des Bandes.', { farbe: F('#2f9be8', 'Gummi'), breit: Z(0, 1, 1, 'Breite') }, {
  ton: 0.4,
  gesicht: ({ a, g }) => { const h = hex(a.farbe, '#2f9be8'); return { haut: h, lid: hellig(h, -0.08), iris: '#a04a1a', augen: { x: 0.17 * g, y: 0.07 * g, r: (0.075 + 0.055 * a.breit) * g }, mund: { y: -0.12 * g, g: 0.8 + 0.6 * a.breit } }; },
  geometrie: (g, a) => ({ b: 1.35 * g, h: 0.86 * g, t: 0.6 * g, gb: 0.7 * g, gh: 0.5 * g, gy: 0.42 * g, gz: 0.31 * g, armY: 0.36 * g, armL: 0.4 * g, beinX: 0.2 * g }),
  baue({ g, a, add, eigen, gr, koerper }) {
    const m = eigen(hex(a.farbe, '#2f9be8'), { rau: 0.5, lack: 0.4 }), H = (0.2 + 0.42 * a.breit) * g, n = 96, G2 = new THREE.Group(); add(G2, 0, 0.42 * g, 0);
    const pos = [], idx = [], prof = [[-1, 0], [-0.9, 1], [0.9, 1], [1, 0], [0.9, -1], [-0.9, -1]], T = 0.035 * g; for (let i = 0; i <= n; i++) { const w = i / n * 2 * PI, x = Math.sign(Math.cos(w)) * Math.abs(Math.cos(w)) ** 0.7 * 0.62 * g, z = Math.sign(Math.sin(w)) * Math.abs(Math.sin(w)) ** 0.7 * 0.27 * g, l = Math.hypot(x / 0.62, z / 0.27) || 1; for (const [u, v] of prof) pos.push(x + v * T * Math.cos(w), u * H / 2, z + v * T * Math.sin(w)); }
    for (let i = 0; i < n; i++) for (let j = 0; j < 6; j++) { const p = i * 6 + j, q = i * 6 + (j + 1) % 6; idx.push(p, q, p + 6, q, q + 6, p + 6); } const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); ge.setIndex(idx); ge.computeVertexNormals(); m.side = THREE.DoubleSide; const q = new THREE.Mesh(ge, m); q.castShadow = q.receiveShadow = true; G2.add(q);
    return { zeit(t) { G2.scale.x = 1 + 0.025 * Math.sin(t * 9); G2.scale.y = 1 - 0.02 * Math.sin(t * 9); } };
  },
});
ding('ding_stahlwolle', ['steel_wool'], 'Knäuel Stahlwolle mit Gesicht: graue Locken rundum.', { farbe: F('#8d97a8', 'Wolle') }, {
  ton: -0.3,
  gesicht: ({ a, g }) => { const h = hex(a.farbe, '#8d97a8'); return { haut: h, lid: hellig(h, -0.08), iris: '#c07a1a', augen: { x: 0.16 * g, y: 0.08 * g, r: 0.13 * g }, mund: { y: -0.15 * g, g: 1.3 } }; },
  geometrie: (g) => ({ b: 1.1 * g, h: 1.05 * g, t: 0.9 * g, gb: 0.66 * g, gh: 0.56 * g, gy: 0.5 * g, gz: 0.46 * g, armY: 0.42 * g, armL: 0.42 * g, beinX: 0.2 * g }),
  baue({ g, a, add, eigen }) {
    const h = hex(a.farbe, '#8d97a8'), m = eigen(h, { rau: 0.45, lack: 0.4 }), k = [stoff(hellig(h, 0.12), { rau: 0.25, lack: 0.9 }), stoff(hellig(h, -0.12), { rau: 0.35, lack: 0.6 })]; const b = add(ball(0.47 * g, m, 40), 0, 0.5 * g, 0); b.scale.set(1.08, 1, 0.94);
    for (let i = 0; i < 90; i++) { const u = 2 * rnd(i) - 1, w = rnd(i + 200) * 2 * PI, r = Math.sqrt(1 - u * u); let x = r * Math.cos(w), y = u, z = r * Math.sin(w); if (z > 0.55 && Math.abs(x) < 0.62 && Math.abs(y) < 0.55) continue; const q = add(ring((0.07 + 0.07 * rnd(i + 90)) * g, 0.011 * g, k[i % 2], 26, 7), x * 0.5 * g, 0.5 * g + y * 0.47 * g, z * 0.44 * g); q.rotation.set(rnd(i + 5) * 3, rnd(i + 6) * 3, rnd(i + 7) * 3); }
    return {};
  },
});
