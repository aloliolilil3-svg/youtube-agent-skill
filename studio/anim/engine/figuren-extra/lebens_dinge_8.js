// Sprechende Dinge, Teil 8 (Lebenstipp 109 „Zahn und Leibwächter“): ding_zahn, ding_zahnpasta (Ritter), ding_buerste, ding_zucker (Zuckermonster).
import { hex, hellig } from '../farben.js';
import { stoff, weich, ball, ring, kapsel, dreh, tafel, weichflaeche } from '../bibliothek/lebens_studio.js';
import { ding, F, Z, J, rnd } from './lebens_dinge.js';
const PI = Math.PI;
// ---------------------------------------------------------------- Backenzahn
ding('ding_zahn', ['talking_tooth'], 'Sprechender Backenzahn (1.1 m): glänzend weiß, vier Höcker, zwei Wurzeln; „fleck“ = braune Stelle, „glanz“ = Schutzschicht aus Zahnpasta schimmert.', { farbe: F('#fbfaf4', 'Zahnfarbe'), fleck: Z(0, 1, 0, 'brauner Fleck (Karies)'), glanz: J(false, 'schimmernde Schutzschicht') }, {
  ton: 0.45,
  gesicht: ({ a, g }) => { const f = hex(a.farbe, '#fbfaf4'); return { haut: hellig(f, -0.02), lid: hellig(f, -0.12), iris: '#2f8fd8', flaeche: weichflaeche(0.46 * g, 0.4 * g, 0.34 * g, 0.62, 0.7), augen: { x: 0.15 * g, y: 0.06 * g, r: 0.115 * g }, mund: { y: -0.16 * g, g: 1.25 } }; },
  geometrie: (g) => ({ b: 0.98 * g, h: 1.12 * g, t: 0.72 * g, gb: 0.66 * g, gh: 0.56 * g, gy: 0.68 * g, gz: 0.352 * g, armY: 0.6 * g, armL: 0.44 * g, beinX: 0.2 * g }),
  baue({ g, a, add, eigen }) {
    const f = hex(a.farbe, '#fbfaf4'), m = eigen(f, { rau: 0.1, lack: 1, lackrau: 0.04, spiegel: 0.9 }), m2 = eigen(hellig(f, -0.03), { rau: 0.16, lack: 1 });
    add(weich(0.94 * g, 0.8 * g, 0.7 * g, m, 0.62, 0.7, 44), 0, 0.68 * g, 0);
    for (const x of [-1, 1]) for (const z of [-1, 1]) add(ball(0.2 * g, m, 26), x * 0.22 * g, 0.96 * g, z * 0.14 * g).scale.set(1.05, 0.8, 0.95);
    for (const x of [-1, 1]) { const w = add(dreh([[0.001, 0], [0.1, 0.03], [0.17, 0.2], [0.21, 0.42]].map(([r, y]) => [r * g, y * g]), m2, 26), x * 0.22 * g, 0.06 * g, 0); w.rotation.z = x * 0.1; }
    if (a.fleck > 0.02) { const b = stoff('#6b4423', { rau: 0.8 }), b2 = stoff('#3b2412', { rau: 0.9 }); add(ball(0.1 * g * (0.4 + a.fleck * 0.6), b, 22), 0.3 * g, 0.98 * g, 0.17 * g).scale.set(1.2, 0.6, 0.9); add(ball(0.06 * g * (0.4 + a.fleck * 0.6), b2, 18), 0.31 * g, 1.0 * g, 0.21 * g).scale.set(1.2, 0.7, 0.9); }
    if (!a.glanz) return {};
    const s = stoff('#7fe9ff', { rau: 0.05, lack: 1, deck: 0.28, leuchten: 0.25 }), h = add(weich(1.1 * g, 1.14 * g, 0.62 * g, s, 0.75, 0.8, 40), 0, 0.66 * g, -0.08 * g); h.castShadow = false;
    return { zeit: (t) => h.scale.setScalar(1 + 0.02 * Math.sin(t * 4)) };
  },
});
// ---------------------------------------------------------------- Zahnpasta-Ritter
ding('ding_zahnpasta', ['toothpaste_knight'], 'Zahnpasta-Tube als kleiner Ritter (1.3 m): Helm aus Metall mit Federbusch aus Paste, Brustschild mit Zahn-Wappen.', { farbe: F('#2f7fe0', 'Tube'), streifen: F('#ff4d5e', 'Streifen'), helm: J(true, 'Ritterhelm'), text: { typ: 'text', standard: 'PASTE', beschreibung: 'Schild' } }, {
  ton: 0.3,
  gesicht: ({ a, g }) => { const f = hex(a.farbe, '#2f7fe0'); return { haut: hellig(f, 0.1), lid: hellig(f, -0.08), iris: '#3a2a1a', flaeche: weichflaeche(0.36 * g, 0.55 * g, 0.24 * g, 0.7, 0.8), augen: { x: 0.12 * g, y: 0.06 * g, r: 0.098 * g }, mund: { y: -0.125 * g, g: 1.1 } }; },
  geometrie: (g) => ({ b: 0.76 * g, h: 1.34 * g, t: 0.5 * g, gb: 0.54 * g, gh: 0.44 * g, gy: 0.78 * g, gz: 0.252 * g, armY: 0.56 * g, armL: 0.44 * g, beinX: 0.16 * g }),
  baue({ g, a, add, eigen, schild }) {
    const f = hex(a.farbe, '#2f7fe0'), m = eigen(f, { rau: 0.18, lack: 1, spiegel: 0.8 }), w = stoff('#ffffff', { rau: 0.2, lack: 1 }), r = stoff(a.streifen || '#ff4d5e', { rau: 0.2, lack: 1 }), me = stoff('#c9d2de', { rau: 0.22, metall: 0.75, spiegel: 1.4 }), md = stoff('#8e9aab', { rau: 0.3, metall: 0.7 });
    add(weich(0.72 * g, 0.98 * g, 0.48 * g, m, 0.7, 0.8, 44), 0, 0.6 * g, 0);
    add(tafel(0.8 * g, 0.12 * g, 0.16 * g, 0.03 * g, w), 0, 0.1 * g, 0); for (let i = 0; i < 9; i++) add(tafel(0.012 * g, 0.1 * g, 0.17 * g, 0.004 * g, stoff('#cdd6e2', { rau: 0.4 })), (i - 4) * 0.08 * g, 0.1 * g, 0);
    add(weich(0.735 * g, 0.075 * g, 0.49 * g, r, 0.5, 0.8, 34), 0, 0.42 * g, 0);
    const p = add(tafel(0.3 * g, 0.2 * g, 0.04 * g, 0.05 * g, w), 0, 0.29 * g, 0.238 * g); void p; add(weich(0.11 * g, 0.12 * g, 0.05 * g, stoff('#7fd8ff', { rau: 0.2, lack: 1 }), 0.7, 0.8, 20), 0, 0.3 * g, 0.262 * g); void schild;
    if (a.helm) {
      add(dreh([[0.4, 0], [0.405, 0.1], [0.36, 0.24], [0.2, 0.35], [0.001, 0.38]].map(([x, y]) => [x * g, y * g]), me, 40), 0, 0.97 * g, -0.02 * g).scale.z = 0.76;
      const rd = add(ring(0.4 * g, 0.035 * g, md, 48, 14), 0, 0.98 * g, -0.02 * g); rd.rotation.x = PI / 2; rd.scale.set(1, 0.76, 1);
      for (const s of [-1, 1]) { const k = add(weich(0.1 * g, 0.42 * g, 0.26 * g, me, 0.6, 0.7, 24), s * 0.365 * g, 0.8 * g, 0.02 * g); k.rotation.z = s * 0.05; add(ball(0.035 * g, md, 16), s * 0.41 * g, 0.94 * g, 0.08 * g); }
    }
    const y0 = a.helm ? 1.3 : 1.06, bu = [];
    for (let i = 0; i < 5; i++) bu.push([add(ball((0.13 - i * 0.021) * g, i % 2 ? r : w, 24), 0, (y0 + i * 0.085) * g, -0.01 * g), i]);
    return { zeit: (t) => bu.forEach(([q, i]) => { q.position.x = Math.sin(t * 3 + i * 0.5) * 0.018 * i * g; }) };
  },
});
// ---------------------------------------------------------------- Zahnbürste
ding('ding_buerste', ['talking_toothbrush'], 'Sprechende Zahnbürste (1.6 m), Borsten zeigen nach vorne über dem Gesicht; „krumm“ 0..1 = Borsten plattgedrückt nach außen, „keime“ = grüne Punkte kreisen.', { farbe: F('#ff5fa2', 'Griff'), borsten: F('#ffffff', 'Borsten'), krumm: Z(0, 1, 0, 'verbogene Borsten'), keime: J(false, 'grüne Keime') }, {
  ton: 0.55,
  gesicht: ({ a, g }) => { const f = hex(a.farbe, '#ff5fa2'); return { haut: hellig(f, 0.05), lid: hellig(f, -0.1), iris: '#7a4ad0', flaeche: weichflaeche(0.27 * g, 0.42 * g, 0.17 * g, 0.7, 0.8), augen: { x: 0.1 * g, y: 0.05 * g, r: 0.088 * g }, mund: { y: -0.115 * g, g: 0.95 } }; },
  geometrie: (g) => ({ b: 0.56 * g, h: 1.62 * g, t: 0.4 * g, gb: 0.42 * g, gh: 0.4 * g, gy: 0.62 * g, gz: 0.182 * g, armY: 0.42 * g, armL: 0.42 * g, beinX: 0.12 * g }),
  baue({ g, a, add, eigen }) {
    const f = hex(a.farbe, '#ff5fa2'), m = eigen(f, { rau: 0.15, lack: 1, spiegel: 0.8 }), w = stoff('#ffffff', { rau: 0.2, lack: 1 }), b1 = stoff(a.borsten || '#ffffff', { rau: 0.5 }), b2 = stoff('#59c8f5', { rau: 0.5 });
    add(weich(0.52 * g, 0.86 * g, 0.34 * g, m, 0.7, 0.8, 40), 0, 0.5 * g, 0); add(weich(0.53 * g, 0.07 * g, 0.35 * g, w, 0.5, 0.8, 30), 0, 0.22 * g, 0);
    add(kapsel(0.075 * g, 0.22 * g, m), 0, 0.98 * g, -0.02 * g); add(tafel(0.42 * g, 0.58 * g, 0.12 * g, 0.14 * g, m), 0, 1.32 * g, -0.03 * g);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { const u = (c - 1.5) / 1.5, v = (r - 2.5) / 2.5, q = add(kapsel(0.036 * g, 0.16 * g, (r + c) % 3 ? b1 : b2), u * 0.135 * g, (1.32 + v * 0.215) * g, 0.12 * g); q.rotation.set(PI / 2 - v * a.krumm * 1.05 - (rnd(r * 4 + c) - 0.5) * a.krumm * 0.6, 0, 0); q.rotation.order = 'YXZ'; q.rotation.y = u * a.krumm * 1.1; q.position.x += u * a.krumm * 0.07 * g; q.position.y += v * a.krumm * 0.05 * g; q.position.z -= a.krumm * 0.03 * g; }
    if (!a.keime) return {};
    const gn = stoff('#8fd63a', { rau: 0.5, leuchten: 0.15 }), au = stoff('#1d2a10', { rau: 0.3 }), ke = [];
    for (let i = 0; i < 9; i++) { const q = add(ball(0.05 * g * (0.8 + 0.5 * rnd(i)), gn, 18)); for (const s of [-1, 1]) { const e = ball(0.012 * g, au, 10); e.position.set(s * 0.018 * g, 0.012 * g, 0.047 * g); q.add(e); } ke.push(q); }
    return { zeit: (t) => ke.forEach((q, i) => { const k = t * (0.9 + 0.12 * i) + i * 0.7; q.position.set(Math.cos(k) * (0.38 + 0.05 * (i % 3)) * g, (1.3 + 0.32 * Math.sin(k * 1.3 + i)) * g, (0.12 + Math.sin(k) * 0.24) * g); }) };
  },
});
// ---------------------------------------------------------------- Zuckermonster
ding('ding_zucker', ['sugar_monster'], 'Zuckermonster (0.9 m): klebriger Bonbon-Klumpen mit Zuckerkristallen, Hörnern aus Zuckerstange und Zähnchen; frech-gruselig.', { farbe: F('#b03bd6', 'Klumpen'), hoerner: F('#ff4d5e', 'Zuckerstangen-Streifen') }, {
  ton: 0.7,
  gesicht: ({ a, g }) => { const f = hex(a.farbe, '#b03bd6'); return { haut: hellig(f, 0.04), lid: hellig(f, -0.12), iris: '#e0b400', flaeche: (x, y) => (Math.sqrt(Math.max(0.01, 0.16 - (x / g) ** 2 - (y / g) ** 2)) - 0.4) * g, augen: { x: 0.13 * g, y: 0.07 * g, r: 0.105 * g }, mund: { y: -0.13 * g, g: 1.35 } }; },
  geometrie: (g) => ({ b: 0.94 * g, h: 0.92 * g, t: 0.84 * g, gb: 0.58 * g, gh: 0.5 * g, gy: 0.44 * g, gz: 0.418 * g, armY: 0.36 * g, armL: 0.36 * g, beinX: 0.17 * g }),
  baue({ g, a, add, eigen }) {
    const f = hex(a.farbe, '#b03bd6'), m = eigen(f, { rau: 0.08, lack: 1, lackrau: 0.04, spiegel: 1.1 }), w = stoff('#fff6ff', { rau: 0.35, leuchten: 0.06 }), r = stoff(a.hoerner || '#ff4d5e', { rau: 0.15, lack: 1 });
    add(ball(0.42 * g, m, 40), 0, 0.42 * g, 0); for (let i = 0; i < 7; i++) { const u = i / 7 * 2 * PI; add(ball((0.13 + 0.05 * rnd(i)) * g, m, 24), Math.cos(u) * 0.31 * g, (0.12 + 0.07 * rnd(i + 3)) * g, Math.sin(u) * 0.27 * g); }
    for (let i = 0; i < 26; i++) { const u = rnd(i) * 2 * PI, v = 0.1 + 1.25 * rnd(i + 40), x = Math.cos(u) * Math.cos(v), z = Math.sin(u) * Math.cos(v); if (z > 0.35 && v < 0.95) continue; const q = add(tafel(0.06 * g, 0.06 * g, 0.06 * g, 0.012 * g, w), x * 0.42 * g, (0.42 + Math.sin(v) * 0.42) * g, z * 0.42 * g); q.rotation.set(u, v, u * 2); }
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const u = i / 5, q = add(kapsel((0.07 - 0.036 * u) * g, 0.03 * g, i % 2 ? w : r), s * (0.2 + 0.13 * Math.sin(u * 1.7)) * g, (0.78 + 0.26 * u) * g, 0.02 * g); q.rotation.z = -s * (0.35 - u * 0.5); }
    return {};
  },
});
