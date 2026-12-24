// Sprechende Dinge, Teil 9 (Lebenstipp 111 „Hungrige Spülmaschine“): ding_spuelmaschine, ding_teller, ding_sieb, ding_schmodder.
import { hex, hellig } from '../farben.js';
import { stoff, weich, ball, ring, kapsel, dreh, tafel, schlauch, weichflaeche } from '../bibliothek/lebens_studio.js';
import { ding, F, Z, J, rnd } from './lebens_dinge.js';
const PI = Math.PI;
// Essensreste: Soßenklecks, Nudeln, Erbsen, Tomatenstück
function reste(add, g, n, r, y0, z0, k = 1, wahl = 1) {
  const so = stoff('#d8431f', { rau: 0.12, lack: 1 }), nu = stoff('#ffd978', { rau: 0.35, lack: 0.5 }), er = stoff('#6fc04a', { rau: 0.25, lack: 0.8 }), br = stoff('#8a5426', { rau: 0.5, lack: 0.4 });
  for (let i = 0; i < n; i++) { const a = rnd(i * 3 + wahl) * 2 * PI, d = Math.sqrt(0.55 + 0.45 * rnd(i * 5 + wahl)) * r, x = Math.cos(a) * d, y = y0 + Math.sin(a) * d;
    if (i % 3 === 0) add(ball((0.055 + 0.05 * rnd(i)) * g * k, so, 20), x, y, z0).scale.set(1.3, 1, 0.45); else if (i % 3 === 1) { const u = rnd(i + 9) * 6; add(schlauch([0, 1, 2, 3].map((j) => [Math.cos(u + j * 1.1) * 0.055 * g * j * 0.6, Math.sin(u + j * 1.1) * 0.055 * g * j * 0.6, 0.012 * g * (j % 2)]), 0.015 * g, nu, { n: 18, s: 8 }), x, y, z0 + 0.015 * g); } else add(ball(0.034 * g * k, i % 2 ? er : br, 16), x, y, z0 + 0.012 * g); }
}
ding('ding_spuelmaschine', ['talking_dishwasher'], 'Sprechende Spülmaschine (1.45 m): Edelstahl-Tür als Gesicht, oben Bedienleiste mit Lämpchen und Griff; „hunger“ = Zunge/Tropfen am Mund, „dampf“ = Dampf steigt auf.', { farbe: F('#cfd8e2', 'Gehäuse'), leiste: F('#2b3445', 'Bedienleiste'), licht: F('#45e07a', 'Lämpchen'), dampf: J(false, 'Dampfwölkchen') }, {
  ton: 0.25,
  gesicht: ({ a, g }) => { const f = hex(a.farbe, '#cfd8e2'); return { haut: hellig(f, 0.03), lid: hellig(f, -0.13), iris: '#2f8fd8', flaeche: weichflaeche(0.52 * g, 0.52 * g, 0.4 * g, 0.28, 0.4), augen: { x: 0.18 * g, y: 0.09 * g, r: 0.13 * g }, mund: { y: -0.19 * g, g: 1.6 } }; },
  geometrie: (g) => ({ b: 1.12 * g, h: 1.46 * g, t: 0.86 * g, gb: 0.8 * g, gh: 0.7 * g, gy: 0.68 * g, gz: 0.41 * g, armY: 0.62 * g, armL: 0.5 * g, beinX: 0.28 * g }),
  baue({ g, a, add, eigen }) {
    const f = hex(a.farbe, '#cfd8e2'), m = eigen(f, { rau: 0.24, metall: 0.35, lack: 0.8, spiegel: 1.2 }), se = stoff(hellig(f, -0.12), { rau: 0.35, metall: 0.3 }), l = stoff(a.leiste || '#2b3445', { rau: 0.15, lack: 1 }), me = stoff('#eef2f6', { rau: 0.15, metall: 0.8, spiegel: 1.4 });
    add(weich(1.1 * g, 1.3 * g, 0.72 * g, se, 0.25, 0.35, 40), 0, 0.72 * g, -0.06 * g); add(weich(1.04 * g, 1.04 * g, 0.8 * g, m, 0.28, 0.4, 44), 0, 0.64 * g, 0.0); add(weich(1.1 * g, 0.25 * g, 0.84 * g, l, 0.3, 0.5, 36), 0, 1.3 * g, 0);
    const gr = add(kapsel(0.03 * g, 0.56 * g, me), 0, 1.13 * g, 0.44 * g); gr.rotation.z = PI / 2; for (const s of [-1, 1]) add(ball(0.035 * g, me, 16), s * 0.29 * g, 1.13 * g, 0.41 * g);
    const an = stoff(a.licht || '#45e07a', { rau: 0.2, leuchten: 1.3 }), aus = stoff('#5b6780', { rau: 0.4 }), L = []; for (let i = 0; i < 5; i++) { const x = (-0.36 + i * 0.12) * g; add(ball(0.03 * g, aus, 14), x, 1.3 * g, 0.415 * g).scale.z = 0.5; L.push(add(ball(0.031 * g, an, 14), x, 1.3 * g, 0.418 * g)); } const kn = add(dreh([[0.001, 0.06], [0.07, 0.055], [0.085, 0.03], [0.09, 0]].map(([x, y]) => [x * g, y * g]), me, 28), 0.36 * g, 1.3 * g, 0.41 * g); kn.rotation.x = PI / 2;
    for (const s of [-1, 1]) add(tafel(0.18 * g, 0.08 * g, 0.5 * g, 0.03 * g, l), s * 0.36 * g, 0.05 * g, 0);
    const D = []; if (a.dampf) { const w = stoff('#ffffff', { rau: 0.9, deck: 0.55 }); for (let i = 0; i < 7; i++) { const q = add(ball(0.11 * g, w, 20)); q.castShadow = false; D.push(q); } }
    return { zeit: (t) => { L.forEach((q, i) => { q.visible = Math.floor(t * 5) % 5 >= i; }); D.forEach((q, i) => { const u = (t * 0.5 + i / 7) % 1; q.position.set(Math.sin(i * 2.3 + t) * 0.3 * g, (1.42 + u * 0.6) * g, 0); q.scale.setScalar((0.5 + u) * (1 - u) * 1.6 + 0.01); }); } };
  },
});
ding('ding_teller', ['talking_plate'], 'Sprechender Teller (1.1 m, steht auf der Kante, Gesicht in der Mitte); „schmutz“ 0..1 = Soße, Nudeln und Erbsen am Rand, „glanz“ = funkelnd sauber.', { farbe: F('#ffffff', 'Teller'), rand: F('#4f9df0', 'Randstreifen'), schmutz: Z(0, 1, 0, 'Essensreste') }, {
  ton: 0.6,
  gesicht: ({ a, g }) => { const f = hex(a.farbe, '#ffffff'); return { haut: hellig(f, -0.03), lid: hellig(f, -0.14), iris: '#8a5ad8', flaeche: (x, y) => 0.012 * g * (1 - ((x / g) ** 2 + (y / g) ** 2) * 6), augen: { x: 0.12 * g, y: 0.06 * g, r: 0.1 * g }, mund: { y: -0.13 * g, g: 1.15 } }; },
  geometrie: (g) => ({ b: 1.06 * g, h: 1.14 * g, t: 0.26 * g, gb: 0.6 * g, gh: 0.56 * g, gy: 0.6 * g, gz: 0.075 * g, armY: 0.46 * g, armL: 0.42 * g, beinX: 0.18 * g }),
  baue({ g, a, add, eigen }) {
    const f = hex(a.farbe, '#ffffff'), m = eigen(f, { rau: 0.08, lack: 1, lackrau: 0.04, spiegel: 0.9 }), r = stoff(a.rand || '#4f9df0', { rau: 0.15, lack: 1 });
    const t = add(dreh([[0.001, -0.05], [0.3, -0.05], [0.36, -0.03], [0.52, 0.05], [0.535, 0.075], [0.52, 0.09], [0.37, 0.03], [0.32, 0.012], [0.001, 0.012]].map(([x, y]) => [x * g, y * g]), m, 64), 0, 0.6 * g, 0.05 * g); t.rotation.x = PI / 2; const k = add(ring(0.46 * g, 0.012 * g, r, 64, 10), 0, 0.6 * g, 0.122 * g); void k;
    if (a.schmutz > 0.02) reste(add, g, Math.round(6 + a.schmutz * 22), 0.44 * g, 0.6 * g, 0.12 * g, 0.7 + 0.5 * a.schmutz, 2);
    return {};
  },
});
ding('ding_sieb', ['dishwasher_filter'], 'Filter-Zylinder der Spülmaschine (1.2 m): Sieb aus Metall mit blauem Drehgriff; „schmodder“ 0..1 = Schleim und Reste laufen herunter.', { farbe: F('#3f8fe0', 'Griff und Rahmen'), schmodder: Z(0, 1, 0, 'Dreck im Sieb') }, {
  ton: 0.4,
  gesicht: ({ g }) => ({ haut: '#d5dde6', lid: '#aab6c4', iris: '#2a7a4a', flaeche: (x, y) => (Math.sqrt(Math.max(0.01, 0.1225 - (x / g) ** 2)) - 0.35) * g + 0 * y, augen: { x: 0.12 * g, y: 0.06 * g, r: 0.095 * g }, mund: { y: -0.12 * g, g: 1.15 } }),
  geometrie: (g) => ({ b: 0.8 * g, h: 1.24 * g, t: 0.8 * g, gb: 0.54 * g, gh: 0.5 * g, gy: 0.54 * g, gz: 0.356 * g, armY: 0.46 * g, armL: 0.42 * g, beinX: 0.15 * g }),
  baue({ g, a, add, eigen }) {
    const b = eigen(hex(a.farbe, '#3f8fe0'), { rau: 0.2, lack: 1 }), me = stoff('#d5dde6', { rau: 0.3, metall: 0.5, spiegel: 1.2 }), dr = stoff('#93a1b2', { rau: 0.4, metall: 0.5 });
    add(dreh([[0.001, 0.12], [0.33, 0.12], [0.35, 0.16], [0.35, 0.94], [0.33, 0.98], [0.001, 0.98]].map(([x, y]) => [x * g, y * g]), me, 48), 0, 0, 0); for (const y of [0.14, 0.95]) { const r = add(ring(0.355 * g, 0.045 * g, b, 48, 14), 0, y * g, 0); r.rotation.x = PI / 2; }
    for (let i = 0; i < 26; i++) { const u = i / 26 * 2 * PI; if (Math.cos(u) > 0.72) continue; add(kapsel(0.007 * g, 0.7 * g, dr), Math.sin(u) * 0.353 * g, 0.55 * g, Math.cos(u) * 0.353 * g); } for (let i = 0; i < 6; i++) { const r = add(ring(0.353 * g, 0.006 * g, dr, 48, 8), 0, (0.24 + i * 0.12) * g, 0); r.rotation.x = PI / 2; r.position.z = -0.012 * g; }
    add(weich(0.66 * g, 0.1 * g, 0.66 * g, b, 0.9, 0.7, 34), 0, 1.02 * g, 0); add(weich(0.5 * g, 0.2 * g, 0.12 * g, b, 0.6, 0.7, 26), 0, 1.14 * g, 0);
    if (a.schmodder < 0.02) return {}; const sl = stoff('#7f8f2f', { rau: 0.08, lack: 1, spiegel: 1 }), s2 = stoff('#5f4f22', { rau: 0.15, lack: 1 }), T = [];
    for (let i = 0; i < Math.round(8 + 10 * a.schmodder); i++) { const u = (i / 18) * 2 * PI + 0.4; if (Math.cos(u) > 0.62) { const q = add(ball(0.09 * g, sl, 22), Math.sin(u) * 0.36 * g, 0.95 * g, Math.cos(u) * 0.36 * g); q.scale.y = 0.6; continue; } const q = add(kapsel((0.05 + 0.03 * rnd(i)) * g, (0.15 + 0.35 * rnd(i + 5)) * g, i % 3 ? sl : s2), Math.sin(u) * 0.35 * g, (0.72 - 0.15 * rnd(i + 2)) * g, Math.cos(u) * 0.35 * g); T.push([q, i]); }
    reste(add, g, 8, 0.2 * g, 1.02 * g, 0.34 * g, 1.1, 4); return { zeit: (t) => T.forEach(([q, i]) => { q.scale.y = 1 + 0.12 * Math.sin(t * 2 + i); }) };
  },
});
ding('ding_schmodder', ['gunk_monster'], 'Schmodder-Monster aus dem Filter (1.2 m): grünbrauner Schleimhaufen mit Nudel-Haaren, Erbsen, Zitronenkern und Fischgräte; gruselig-lustig.', { farbe: F('#7f8f2f', 'Schleim') }, {
  ton: 0.15,
  gesicht: ({ a, g }) => { const f = hex(a.farbe, '#7f8f2f'); return { haut: hellig(f, 0.05), lid: hellig(f, -0.12), iris: '#ff8a1f', flaeche: (x, y) => (Math.sqrt(Math.max(0.01, 0.2 - (x / g) ** 2 - (y / g) ** 2 * 0.8)) - 0.447) * g, augen: { x: 0.16 * g, y: 0.09 * g, r: 0.125 * g }, mund: { y: -0.16 * g, g: 1.7 } }; },
  geometrie: (g) => ({ b: 1.2 * g, h: 1.12 * g, t: 0.96 * g, gb: 0.68 * g, gh: 0.6 * g, gy: 0.56 * g, gz: 0.452 * g, armY: 0.44 * g, armL: 0.52 * g, beinX: 0.2 * g }),
  baue({ g, a, add, eigen }) {
    const f = hex(a.farbe, '#7f8f2f'), m = eigen(f, { rau: 0.06, lack: 1, lackrau: 0.03, spiegel: 1.2 }), nu = stoff('#ffd978', { rau: 0.3, lack: 0.6 }), er = stoff('#6fc04a', { rau: 0.25, lack: 0.8 }), w = stoff('#fbf6e6', { rau: 0.4 }), so = stoff('#c23a1c', { rau: 0.1, lack: 1 }), B = [], H = [];
    const k = add(ball(0.46 * g, m, 40), 0, 0.55 * g, 0); k.scale.set(1.0, 0.98, 1.0); for (let i = 0; i < 10; i++) { const u = i / 10 * 2 * PI, q = add(ball((0.17 + 0.07 * rnd(i)) * g, m, 24), Math.cos(u) * 0.42 * g, (0.14 + 0.05 * rnd(i + 3)) * g, Math.sin(u) * 0.32 * g); B.push([q, i]); }
    for (let i = 0; i < 9; i++) { const x = (i - 4) * 0.075, h = new Array(5).fill(0).map((_, j) => [x * g * (1 + j * 0.35), (0.92 - Math.abs(x) * 0.35 + j * 0.075) * g, (0.05 + 0.05 * Math.sin(i * 2 + j * 1.6)) * g]); H.push([add(schlauch(h, 0.022 * g, nu, { n: 26, s: 10 })), i]); }
    for (let i = 0; i < 9; i++) { const u = 0.5 + rnd(i) * 5.3, y = 0.3 + 0.5 * rnd(i + 7), r = 0.455 * Math.sqrt(Math.max(0.05, 1 - ((y - 0.55) / 0.46) ** 2)); if (Math.cos(u) > 0.55) continue; add(ball(0.05 * g, i % 3 ? er : so, 18), Math.sin(u) * r * g, y * g, Math.cos(u) * r * g); }
    const gr = add(kapsel(0.018 * g, 0.34 * g, w), 0.4 * g, 0.86 * g, 0.12 * g); gr.rotation.z = -0.9; for (let i = 0; i < 4; i++) { const q = add(kapsel(0.012 * g, 0.12 * g, w), (0.3 + i * 0.07) * g, (0.79 + i * 0.055) * g, 0.12 * g); q.rotation.z = 0.6; } add(ball(0.05 * g, w, 16), 0.56 * g, 0.98 * g, 0.12 * g).scale.set(1.4, 1, 0.5);
    return { zeit: (t) => { B.forEach(([q, i]) => q.scale.set(1 + 0.08 * Math.sin(t * 2.4 + i), 1 + 0.12 * Math.cos(t * 2.4 + i), 1)); H.forEach(([q, i]) => { q.rotation.z = 0.06 * Math.sin(t * 3 + i); }); } };
  },
});
