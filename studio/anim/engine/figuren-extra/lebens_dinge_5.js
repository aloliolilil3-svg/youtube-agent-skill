// Sprechende Dinge, Teil 5 (Lebenstipp 100): ding_kuehlschrank – runder Retro-Kühlschrank im 3D-Trickfilm-Look.
import * as THREE from 'three';
import { hex, hellig } from '../farben.js';
import { stoff, weich, kapsel, ball, dreh, schlauch, netz, tafel, STRUKTUR } from '../bibliothek/lebens_studio.js';
import { kiste } from '../bibliothek/lebens_bau.js';
import { ding, F, Z } from './lebens_dinge.js';
const PI = Math.PI;
ding('ding_kuehlschrank', ['talking_fridge'], 'Sprechender Kühlschrank (runde Retro-Form, 1.95 m): Gesicht auf der oberen Tür, untere Tür schwingt auf („tuer“ = Winkel), innen beleuchtete Fächer mit Essen.', {
  farbe: F('#7fd3cf', 'Lack'), tuer: Z(0, 130, 0, 'untere Tür offen (Grad)'), wippt: Z(0, 25, 0, 'Tür schwingt um so viel Grad hin und her'), voll: Z(0, 1, 1, 'wie voll die Fächer sind'),
}, {
  ton: 0.3,
  gesicht: ({ a, g }) => { const f = hex(a.farbe, '#7fd3cf'); return { haut: hellig(f, 0.06), lid: hellig(f, -0.1), iris: '#7a4bd0', flaeche: (x, y) => 0.012 * g * (1 - (x / (0.42 * g)) ** 2) * (1 - (y / (0.42 * g)) ** 2), augen: { x: 0.155 * g, y: 0.1 * g, r: 0.118 * g }, mund: { y: -0.15 * g, g: 1.25 } }; },
  geometrie: (g) => ({ b: 0.96 * g, h: 1.82 * g, t: 0.72 * g, gb: 0.74 * g, gh: 0.68 * g, gy: 1.36 * g, gz: 0.405 * g, armY: 0.98 * g, armL: 0.5 * g, armD: 0.095 * g, bein: 0.15 * g, beinX: 0.26 * g }),
  baue({ g, G, a, add, gr, eigen, koerper }) {
    const f = hex(a.farbe, '#7fd3cf'), lack = eigen(f, { rau: 0.2, lack: 1, lackrau: 0.06, spiegel: 0.9 }), chrom = stoff('#e4e9f0', { metall: 1, rau: 0.12, spiegel: 1.3 }), innen = stoff('#fbfdff', { rau: 0.35, leuchten: 0.22 }), gummi = stoff('#3b4650', { rau: 0.8 });
    const K = (b, h, t, m, r, x, y, z, p) => add(kiste(b * g, h * g, t * g, '#fff', { rund: r * g, material: m }), x * g, y * g, z * g, p || koerper);
    // Korpus: oben geschlossen, unten hohl mit Fächern
    add(tafel(0.96 * g, 0.93 * g, 0.62 * g, 0.17 * g, lack, 0.09 * g), 0, 1.36 * g, -0.04 * g); for (const s of [-1, 1]) K(0.08, 1.0, 0.62, lack, 0.035, s * 0.44, 0.5, -0.04); K(0.96, 0.1, 0.62, lack, 0.045, 0, 0.05, -0.04); K(0.9, 1.0, 0.06, innen, 0.02, 0, 0.5, -0.31); for (const s of [-1, 1]) K(0.02, 0.86, 0.54, innen, 0.008, s * 0.395, 0.52, -0.05); K(0.8, 0.02, 0.54, innen, 0.008, 0, 0.11, -0.05);
    const glas = stoff('#bfe9f5', { rau: 0.06, lack: 1, spiegel: 1.2 }); for (const y of [0.4, 0.67]) { K(0.78, 0.022, 0.46, glas, 0.01, 0, y, -0.08); K(0.78, 0.034, 0.02, chrom, 0.01, 0, y, 0.155); }
    // obere Tür mit Gesicht, Dichtung, Zierleiste, Griff
    add(tafel(0.92 * g, 0.85 * g, 0.05 * g, 0.15 * g, gummi), 0, 1.36 * g, 0.275 * g); add(tafel(0.95 * g, 0.89 * g, 0.12 * g, 0.17 * g, lack), 0, 1.36 * g, 0.345 * g); add(schlauch([[0.41, 0.0, 0], [0.425, 0.015, 0.05], [0.425, 0.12, 0.06], [0.425, 0.225, 0.05], [0.41, 0.24, 0]].map((p) => p.map((q) => q * g)), 0.021 * g, chrom, { n: 30, s: 14 }), 0, 0.98 * g, 0.4 * g);
    // untere Tür an der linken Seite angeschlagen (vom Kühlschrank aus rechts)
    const tuer = gr(koerper, -0.475 * g, 0.47 * g, 0.29 * g), T = (b, h, t, m, r, x, y, z) => K(b, h, t, m, r, x, y, z, tuer);
    add(tafel(0.95 * g, 0.88 * g, 0.12 * g, 0.13 * g, lack), 0.475 * g, 0, 0.055 * g, tuer); add(tafel(0.88 * g, 0.8 * g, 0.03 * g, 0.09 * g, innen), 0.475 * g, 0, -0.012 * g, tuer); T(0.6, 0.032, 0.02, chrom, 0.009, 0.42, 0.34, 0.116); tuer.add(schlauch([[0.87, 0.02, 0.11], [0.885, 0.035, 0.16], [0.885, 0.15, 0.17], [0.885, 0.265, 0.16], [0.87, 0.28, 0.11]].map((p) => p.map((q) => q * g)), 0.021 * g, chrom, { n: 30, s: 14 }));
    for (const y of [-0.27, 0.06]) { T(0.76, 0.1, 0.018, glas, 0.008, 0.475, y, -0.135); T(0.76, 0.018, 0.13, innen, 0.008, 0.475, y - 0.05, -0.075); }
    const fl = (x, y, m, k, d) => { const q = dreh([[0, 0.24], [0.022, 0.24], [0.024, 0.19], [0.05, 0.14], [0.052, 0.01], [0.044, 0], [0, 0]].map(([r, h]) => [r * g * k, h * g * k]), m, 28, 20); add(q, x * g, y * g, -0.075 * g, tuer); add(kapsel(0.024 * g * k, 0.02 * g, stoff(d, { rau: 0.4 })), x * g, (y + 0.245 * k) * g, -0.075 * g, tuer); };
    fl(0.2, -0.31, stoff('#d6301f', { rau: 0.15, lack: 1 }), 1, '#ffffff'); fl(0.35, -0.31, stoff('#f3b21c', { rau: 0.15, lack: 1 }), 0.9, '#d6301f'); fl(0.75, -0.31, stoff('#3f9b4b', { rau: 0.08, lack: 1, spiegel: 1.2 }), 1.05, '#f3e3c0');
    // Essen in den Fächern
    if ((a.voll ?? 1) > 0.02) {
      const ob = (r, x, y, z, c, ex = {}) => { const q = add(ball(r * g, stoff(c, { rau: 0.28, lack: 0.8, ...ex }), 28), x * g, (y + r) * g, z * g); return q; };
      ob(0.066, -0.29, 0.68, 0.06, '#e23b2e'); ob(0.06, -0.16, 0.68, 0.08, '#8bc34a'); ob(0.064, -0.22, 0.68, -0.1, '#ff9d2e', { bump: STRUKTUR.gummi(8, 8), bumpk: 1 }); K(0.24, 0.16, 0.24, stoff('#ffd23f', { rau: 0.45, lack: 0.4 }), 0.035, 0.18, 0.765, 0.0); for (const [x, y, z, r] of [[0.1, 0.8, 0.12, 0.022], [0.22, 0.74, 0.12, 0.03], [0.26, 0.81, 0.12, 0.016]]) { const q = ob(r, x, y - r, z, '#e0a81a'); q.scale.z = 0.35; }
      K(0.3, 0.12, 0.3, stoff('#7fc8f0', { rau: 0.1, lack: 1 }), 0.04, -0.2, 0.475, -0.02); K(0.32, 0.03, 0.32, stoff('#ffffff', { rau: 0.35 }), 0.014, -0.2, 0.55, -0.02); for (let i = 0; i < 5; i++) { const q = ob(0.036, 0.06 + (i % 3) * 0.09, 0.412, 0.08 - Math.floor(i / 3) * 0.1, i % 2 ? '#f6dcc0' : '#fff6e8', { lack: 0.1 }); q.scale.y = 1.25; }
      const wm = stoff('#2f9e4a', { rau: 0.35, lack: 0.6 }); ob(0.12, -0.22, 0.12, 0.0, '#2f9e4a'); for (let i = 0; i < 6; i++) { const w = i / 6 * PI * 2; add(schlauch([0, 0.5, 1, 1.5, 2, 2.5, 3.14].map((u) => [Math.sin(u) * Math.cos(w) * 0.122 * g, Math.cos(u) * 0.122 * g, Math.sin(u) * Math.sin(w) * 0.122 * g]), 0.006 * g, stoff('#1d6b30', { rau: 0.4 }), { n: 20, s: 8 }), -0.22 * g, 0.24 * g, 0); } void wm;
      for (let i = 0; i < 4; i++) { const q = add(dreh([[0, 0], [0.034, 0.012], [0.038, 0.06], [0.016, 0.23], [0, 0.24]].map(([r, h]) => [r * g, h * g]), stoff('#ff8a2b', { rau: 0.5 }), 20, 16), (0.06 + i * 0.075) * g, 0.16 * g, 0.12 * g); q.rotation.x = -PI / 2; add(ball(0.03 * g, stoff('#4caf50', { rau: 0.7 }), 14), (0.06 + i * 0.075) * g, 0.165 * g, 0.145 * g); }
    }
    for (const s of [-1, 1]) add(weich(0.1 * g, 0.05 * g, 0.1 * g, chrom, 0.8), s * 0.36 * g, 1.835 * g, -0.1 * g); void netz; void THREE;
    const w0 = (a.tuer || 0) * PI / 180; tuer.rotation.y = -w0; return { zeit: (t) => { tuer.rotation.y = -w0 - (a.wippt || 0) * PI / 180 * Math.sin(t * 7) * Math.exp(-((t * 0.9) % 3)); } };
  },
});
