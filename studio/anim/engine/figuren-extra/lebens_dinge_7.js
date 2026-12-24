// Sprechende Dinge, Teil 7 (Lebenstipp 108 „Handtuch im Regenmantel“): ding_handtuch – flauschiges Badetuch, auf Wunsch im glänzenden Regenmantel.
import { hex, hellig } from '../farben.js';
import { stoff, weich, ball, ring, kapsel, schlauch, tafel, STRUKTUR } from '../bibliothek/lebens_studio.js';
import { ding, F, Z, J, rnd } from './lebens_dinge.js';
const PI = Math.PI;
/** Glänzender Regenmantel um Handtuch oder Shirt: Kapuze, Vorderteil, Knöpfe, Taschen. */
function regenmantel(g, a, add) {
  const mf = hex(a.mantelfarbe, '#ffd21f'), y = stoff(mf, { rau: 0.12, lack: 1, lackrau: 0.05, spiegel: 1.0 }), yd = stoff(hellig(mf, -0.14), { rau: 0.2, lack: 1 }), kn = stoff('#e4483a', { rau: 0.2, lack: 1 });
  add(tafel(1.0 * g, 1.3 * g, 0.24 * g, 0.24 * g, y), 0, 0.72 * g, -0.12 * g);       // Kapuze und Rücken
  add(tafel(0.98 * g, 0.5 * g, 0.26 * g, 0.1 * g, y), 0, 0.29 * g, 0.075 * g);      // Vorderteil
  add(tafel(0.03 * g, 0.48 * g, 0.03 * g, 0.012 * g, yd), 0, 0.29 * g, 0.206 * g);      // Knopfleiste
  for (const yy of [0.16, 0.3, 0.44]) add(weich(0.07 * g, 0.07 * g, 0.035 * g, kn, 0.9, 0.9, 20), 0.07 * g, yy * g, 0.212 * g);
  const kr = add(schlauch([[-0.44, 0.52, 0.12], [-0.475, 0.8, 0.12], [-0.42, 1.14, 0.12], [-0.2, 1.31, 0.13], [0, 1.34, 0.135], [0.2, 1.31, 0.13], [0.42, 1.14, 0.12], [0.475, 0.8, 0.12], [0.44, 0.52, 0.12]].map((p) => p.map((q) => q * g)), 0.062 * g, y, { n: 70, s: 16 })); void kr; // Kapuzenrand
  for (const s of [-1, 1]) { const tt = add(tafel(0.2 * g, 0.12 * g, 0.03 * g, 0.03 * g, yd), s * 0.3 * g, 0.24 * g, 0.207 * g); tt.rotation.z = s * 0.06; }
}
function perlen(g, a, add) {
  const wa = stoff('#bfeaff', { rau: 0.02, lack: 1, spiegel: 1.6 }), tr = []; for (let i = 0; i < 26; i++) { const x = (rnd(i) - 0.5) * 0.84, y0 = rnd(i + 20) * 0.46 + 0.05, r = 0.014 + 0.018 * rnd(i + 50); const q = add(weich(r * 2 * g, r * 2.5 * g, r * 1.4 * g, wa, 0.95, 0.95, 16), x * g, y0 * g, (a.mantel ? 0.21 : 0.155) * g); tr.push([q, y0, 0.12 + 0.2 * rnd(i + 80)]); }
  return { zeit: (t) => { for (const [q, y0, v] of tr) q.position.y = (0.05 + ((y0 - v * t) % 0.48 + 0.48) % 0.48) * g; } };
}
ding('ding_handtuch', ['talking_towel'], 'Sprechendes Badetuch (1.3 m): weicher Frottee-Körper mit Umschlag, Streifen und Fransen. „flausch“ 0..1 = dicker weicher Rand (0 = platt und kratzig), „mantel“ = gelber Regenmantel mit Kapuze, „perlen“ = Wassertropfen perlen ab, „nass“ 0..1 = dunkler, vollgesogen.', {
  farbe: F('#4fc3c8', 'Frottee'), streifen: F('#ffffff', 'Streifen und Fransen'), flausch: Z(0, 1, 1, 'wie flauschig der Rand ist'), mantel: J(false, 'gelber Regenmantel'), mantelfarbe: F('#ffd21f', 'Farbe des Regenmantels'), perlen: J(false, 'Wassertropfen auf der Oberfläche'), nass: Z(0, 1, 0, 'vollgesogen (dunkler)'),
}, {
  ton: 0.3,
  gesicht: ({ a, g }) => { const f = hellig(hex(a.farbe, '#4fc3c8'), -0.16 * (a.nass || 0)); return { haut: hellig(f, 0.05), lid: hellig(f, -0.1), iris: '#7a4a2a', flaeche: (x, y) => 0.02 * g * (1 - (x / (0.4 * g)) ** 2) * (1 - (y / (0.4 * g)) ** 2), augen: { x: 0.135 * g, y: 0.085 * g, r: 0.105 * g }, mund: { y: -0.13 * g, g: 1.2 } }; },
  geometrie: (g) => ({ b: 0.86 * g, h: 1.24 * g, t: 0.32 * g, gb: 0.62 * g, gh: 0.56 * g, gy: 0.84 * g, gz: 0.182 * g, armY: 0.6 * g, armL: 0.42 * g, beinX: 0.18 * g }),
  baue({ g, a, add, eigen }) {
    const f = hellig(hex(a.farbe, '#4fc3c8'), -0.16 * (a.nass || 0)), st = hex(a.streifen, '#ffffff'), fl = a.flausch ?? 1;
    const frott = { rau: 0.95, samt: 0.9, bump: STRUKTUR.buerste(3, 4), bumpk: 2.2 }, m = eigen(f, frott), m2 = eigen(hellig(f, 0.05), frott), w = stoff(st, { rau: 0.9, samt: 0.7 });
    // hinterer Teil, vorderer Umschlag, Wulst oben (hängt über einer unsichtbaren Stange)
    add(tafel(0.84 * g, 1.16 * g, 0.16 * g, 0.09 * g, m), 0, 0.62 * g, -0.06 * g);
    add(tafel(0.82 * g, 1.0 * g, 0.16 * g, 0.09 * g, m2), 0, 0.72 * g, 0.07 * g);
    add(weich(0.84 * g, 0.2 * g, 0.34 * g, m, 0.75, 0.5, 36), 0, 1.17 * g, 0);
    // Streifen und Fransen
    for (const [y, h] of [[0.36, 0.05], [0.29, 0.022]]) add(tafel(0.824 * g, h * g, 0.17 * g, 0.01 * g, w), 0, y * g, 0.072 * g);
    for (let i = 0; i < 15; i++) { const k = add(kapsel(0.017 * g, 0.06 * g, w), (i - 7) * 0.053 * g, 0.185 * g, 0.075 * g); k.rotation.z = (rnd(i) - 0.5) * 0.35; const q = add(kapsel(0.016 * g, 0.05 * g, w), (i - 7) * 0.053 * g, 0.03 * g, -0.06 * g); q.rotation.z = (rnd(i + 30) - 0.5) * 0.35; }
    // Flausch: weiche Büschel am ganzen Rand
    if (fl > 0.05) for (let i = 0; i < 46; i++) { const u = i / 46 * 2 * PI, c = Math.cos(u), s = Math.sin(u), x = Math.sign(c) * Math.abs(c) ** 0.42 * 0.405, y = 0.76 + Math.sign(s) * Math.abs(s) ** 0.42 * 0.45, r = (0.04 + 0.022 * rnd(i + 7)) * (0.35 + 0.65 * fl); if (y < 0.42) continue; add(ball(r * g, i % 2 ? m : m2, 18), x * g, y * g, (0.02 + 0.07 * (rnd(i + 60) - 0.4)) * g); }
    // Aufhänger
    add(schlauch([[-0.05, 1.24, -0.02], [-0.045, 1.33, -0.02], [0, 1.36, -0.02], [0.045, 1.33, -0.02], [0.05, 1.24, -0.02]].map((p) => p.map((q) => q * g)), 0.014 * g, w, { n: 24, s: 10 }));
    if (a.mantel) regenmantel(g, a, add);
    return a.perlen ? perlen(g, a, add) : {};
  },
});

// ---------------------------------------------------------------- Knäuel: das nasse Handtuch auf dem Boden
ding('ding_knaeuel', ['towel_ball'], 'Nasses Handtuch als Knäuel auf dem Boden (0.75 m): Falten, Gesicht vorne, „mief“ = grüne Müffel-Wolken und Fliegen kreisen.', { farbe: F('#3f9fa4', 'Frottee'), mief: J(false, 'grüne Wolken und Fliegen') }, {
  ton: 0.2,
  gesicht: ({ a, g }) => { const f = hex(a.farbe, '#3f9fa4'); return { haut: hellig(f, 0.05), lid: hellig(f, -0.1), iris: '#7a4a2a', flaeche: (x, y) => (Math.sqrt(Math.max(0.01, 0.16 - (x / g) ** 2 - (y / g) ** 2)) - 0.4) * g, augen: { x: 0.12 * g, y: 0.07 * g, r: 0.095 * g }, mund: { y: -0.12 * g, g: 1.05 } }; },
  geometrie: (g) => ({ b: 0.92 * g, h: 0.74 * g, t: 0.8 * g, gb: 0.56 * g, gh: 0.46 * g, gy: 0.4 * g, gz: 0.415 * g, armY: 0.3 * g, armL: 0.32 * g, bein: 0.03 * g, beinX: 0.16 * g }),
  baue({ g, a, add, eigen }) {
    const f = hex(a.farbe, '#3f9fa4'), o = { rau: 0.95, samt: 0.8, bump: STRUKTUR.buerste(3, 4), bumpk: 2.2 }, m = eigen(f, o), m2 = eigen(hellig(f, -0.05), o), w = stoff('#ffffff', { rau: 0.9 });
    add(ball(0.4 * g, m, 40), 0, 0.38 * g, 0).scale.set(1.08, 0.92, 1);
    for (let i = 0; i < 15; i++) { const u = i / 15 * 2 * PI, c = Math.cos(u), s = Math.sin(u), q = add(weich((0.3 + 0.1 * rnd(i)) * g, 0.17 * g, 0.3 * g, i % 2 ? m : m2, 0.8, 0.8, 24), c * 0.36 * g, (0.36 + s * 0.3) * g, (0.05 - 0.12 * rnd(i + 9)) * g); q.rotation.z = u + PI / 2 + (rnd(i + 4) - 0.5) * 0.5; }
    const zip = add(weich(0.36 * g, 0.1 * g, 0.24 * g, m2, 0.7, 0.6, 24), 0.34 * g, 0.07 * g, 0.24 * g); zip.rotation.y = 0.5; for (let i = 0; i < 6; i++) { const k = add(kapsel(0.014 * g, 0.05 * g, w), (0.24 + i * 0.045) * g, 0.04 * g, (0.39 - i * 0.024) * g); k.rotation.x = PI / 2 - 0.3; }
    if (!a.mief) return {};
    const gn = stoff('#9ccf3a', { rau: 0.9, leuchten: 0.12 }), sw = stoff('#23202a', { rau: 0.5 }), wo = [], fl = [];
    for (let i = 0; i < 7; i++) wo.push(add(ball(0.075 * g * (0.7 + 0.6 * rnd(i)), gn, 18))); for (let i = 0; i < 4; i++) fl.push(add(weich(0.05 * g, 0.035 * g, 0.035 * g, sw, 0.9, 0.9, 14)));
    return { zeit: (t) => { wo.forEach((q, i) => { const k = (t * 0.38 + i / 7) % 1; q.position.set((Math.sin(i * 2.3) * 0.36 + Math.sin(t * 2 + i) * 0.05) * g, (0.72 + k * 0.62) * g, (Math.cos(i * 1.7) * 0.16 - 0.1) * g); q.scale.setScalar(Math.max(0.01, Math.sin(k * PI))); }); fl.forEach((q, i) => { const w = t * (4 + i * 0.7) + i * 1.6; q.position.set(Math.cos(w) * 0.56 * g, (0.86 + 0.14 * Math.sin(w * 1.9)) * g, Math.sin(w) * 0.42 * g); }); } };
  },
});

// ---------------------------------------------------------------- Sportshirt
ding('ding_shirt', ['talking_shirt'], 'Sprechendes Sportshirt (0.95 m): kurze Ärmel, Kragen, Seitenstreifen; „mantel“ = gelber Regenmantel darüber.', { farbe: F('#ff6a3d', 'Stoff'), streifen: F('#ffffff', 'Streifen'), mantel: J(false, 'gelber Regenmantel'), mantelfarbe: F('#ffd21f', 'Farbe des Regenmantels'), perlen: J(false, 'Wassertropfen perlen ab') }, {
  ton: 0.4,
  gesicht: ({ a, g }) => { const f = hex(a.farbe, '#ff6a3d'); return { haut: hellig(f, 0.04), lid: hellig(f, -0.1), iris: '#3a6ad0', flaeche: (x, y) => 0.02 * g * (1 - (x / (0.4 * g)) ** 2) * (1 - (y / (0.4 * g)) ** 2), augen: { x: 0.13 * g, y: 0.08 * g, r: 0.1 * g }, mund: { y: -0.125 * g, g: 1.1 } }; },
  geometrie: (g) => ({ b: 0.8 * g, h: 1.12 * g, t: 0.3 * g, gb: 0.6 * g, gh: 0.5 * g, gy: 0.7 * g, gz: 0.166 * g, armY: 0.74 * g, armL: 0.44 * g, beinX: 0.17 * g }),
  baue({ g, a, add, eigen }) {
    const f = hex(a.farbe, '#ff6a3d'), m = eigen(f, { rau: 0.6, samt: 0.4, bump: STRUKTUR.gewebe(6, 8), bumpk: 0.7 }), w = stoff(a.streifen || '#ffffff', { rau: 0.6 });
    add(tafel(0.78 * g, 1.0 * g, 0.3 * g, 0.13 * g, m), 0, 0.55 * g, 0);
    for (const s of [-1, 1]) { const q = add(weich(0.42 * g, 0.34 * g, 0.28 * g, m, 0.55, 0.7, 30), s * 0.43 * g, 0.86 * g, -0.01 * g); q.rotation.z = -s * 0.7; const b = add(weich(0.07 * g, 0.35 * g, 0.29 * g, w, 0.5, 0.7, 24), s * 0.55 * g, 0.76 * g, -0.01 * g); b.rotation.z = -s * 0.7; add(tafel(0.05 * g, 0.7 * g, 0.31 * g, 0.015 * g, w), s * 0.355 * g, 0.42 * g, 0); }
    const k = add(ring(0.16 * g, 0.035 * g, w, 40, 14), 0, 1.05 * g, 0); k.rotation.x = PI / 2 - 0.25; k.scale.set(1.15, 0.8, 1);
    if (a.mantel) regenmantel(g * 0.92, a, add);
    return a.perlen ? perlen(g * 0.92, a, add) : {};
  },
});
