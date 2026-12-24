// Figuren der Geschichte 117 „My Best Friend Is a Fish“: Würfel-Karpfen (Pip, Brutus) und die Hörnchen von Miss Long. Eigene Entwürfe.
import { registriereKoerper, registriereAccessoire } from '../registry.js';
import { hex, hellig } from '../farben.js';
import { kiste } from '../bau.js';
import { baueMoebel, moebelMasse } from './moebel_tiere.js';
const FA = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung }), leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const S = {
  geometrie(g, a) { const k = a.stark ? 1.16 : 1; return { b: 0.66 * g * k, t: 0.7 * g, h: 0.86 * g, fuss: 0.01 * g, hoehe: 1.0 * g, gb: 0.66 * g * k, gh: 0.56 * g, gy: 0.46 * g, gz: 0.352 * g, hop: 0.24 * g }; },
  baue({ THREE, g, a, koerper }) {
    const f = hex(a.farbe, '#ff8a2a'), w = hex(a.farbe2, '#fff6e8'), k = a.stark ? 1.16 : 1, add = (o) => { koerper.add(o); return o; }, fl = hellig(f, 0.06), m = { rau: 0.5 };
    add(leg(kiste(0.66 * g * k, 0.62 * g, 0.6 * g, f, { rund: 0.17 * g, ...m }), 0, 0.42 * g, 0.05 * g)); add(leg(kiste(0.58 * g * k, 0.3 * g, 0.5 * g, w, { rund: 0.12 * g, ...m }), 0, 0.22 * g, 0.08 * g));
    add(leg(kiste(0.3 * g, 0.06 * g, 0.26 * g, w, { rund: 0.03 * g, ...m }), 0.14 * g, 0.715 * g, 0.12 * g)); add(leg(kiste(0.2 * g, 0.05 * g, 0.18 * g, w, { rund: 0.02 * g, ...m }), -0.2 * g, 0.71 * g, -0.1 * g));
    for (const s of [-1, 1]) add(leg(kiste(0.05 * g, 0.05 * g, 0.2 * g, hellig(f, -0.16), { rund: 0.02 * g }), s * 0.27 * g * k, 0.25 * g, 0.4 * g, 0.5, s * 0.7, 0));
    const R = []; let e = add(new THREE.Group()); e.position.set(0, 0.42 * g, -0.22 * g); for (let i = 0; i < 4; i++) { const q = new THREE.Group(), u = 1 - i * 0.17; q.add(leg(kiste(0.54 * g * k * u, 0.52 * g * u, 0.24 * g, i % 2 ? w : f, { rund: 0.09 * g * u, ...m }), 0, 0, -0.08 * g)); e.add(q); if (i) q.position.z = -0.17 * g; q.rotation.x = i ? 0.26 : 0.1; R.push(q); e = q; }
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) e.add(leg(kiste(0.07 * g, 0.36 * g * (1 - i * 0.13), 0.13 * g, i ? fl : hellig(f, -0.08), { rund: 0.03 * g, ...m }), s * (0.08 + i * 0.075) * g, 0.02 * g, (-0.27 - i * 0.05) * g, -0.35, 0, -s * (0.3 + i * 0.22)));
    for (let i = 0; i < 4; i++) add(leg(kiste(0.07 * g, (0.24 - i * 0.035) * g, 0.12 * g, i % 2 ? fl : hellig(f, -0.08), { rund: 0.03 * g, ...m }), 0, (0.82 - i * 0.012) * g, (0.08 - i * 0.12) * g, -0.35));
    const A = [-1, 1].map((s) => { const q = new THREE.Group(), v = a.stark ? 1.75 : 1; q.position.set(s * 0.33 * g * k, 0.32 * g, 0.08 * g); for (let i = 0; i < 3; i++) q.add(leg(kiste(0.3 * g * v, 0.09 * g * v, 0.07 * g * v, i === 1 ? fl : f, { rund: 0.03 * g, ...m }), s * 0.14 * g * v, (0.06 - i * 0.06) * g * v, 0, 0, 0, s * (0.15 - i * 0.24))); if (a.stark) q.add(leg(kiste(0.24 * g, 0.22 * g, 0.2 * g, f, { rund: 0.09 * g, ...m }), s * 0.16 * g, 0.07 * g, 0)); koerper.add(q); return [q, s]; });
    let auf = 0; return { kopfPunkt: [0, 0.48 * g, 0.1 * g], pose({ heb }) { auf = heb; }, zeit({ t, froh }) { R.forEach((q, i) => { q.rotation.y = 0.2 * Math.sin(t * 7 - i * 0.8) * (0.6 + froh * 0.7); }); for (const [q, s] of A) q.rotation.z = s * (-0.35 + 1.25 * auf + 0.22 * Math.sin(t * 6)); } };
  },
};
registriereKoerper({ name: 'karpfen', aliase: ['carp'], beschreibung: 'Würfel-Karpfen mit großem Gesicht vorn, weißem Bauch, Barteln, Flossen als Arme und wedelndem Schwanz (1 m hoch bei Größe 1). stark = Muskelflossen (Angeber Brutus).', parameter: { groesse: { typ: 'zahl', min: 0.15, max: 6, standard: 1, beschreibung: 'Skalierung' }, stark: { typ: 'bool', standard: false, beschreibung: 'Muskelflossen' }, augenfarbe: FA('#241510', 'Augen und Mund'), farbe: FA('#ff8a2a', 'Schuppen'), farbe2: FA('#fff6e8', 'Bauch und Flecken') }, masse: (a) => moebelMasse(S.geometrie(a.groesse ?? 1, a)), baue: (ctx, a) => baueMoebel(ctx, a, { fuesse: false, ...S }) });
registriereAccessoire({ name: 'hoernchen', ort: 'kopf', beschreibung: 'Zwei kleine leuchtende Drachenhörnchen auf dem Kopf (Farbe: extra_farbe).', baue: (c, o) => {
  const k = o.kopf, s = c.skala, f = o.farbe || '#4fd6c0', y = k.mitte + k.h / 2, g = new c.THREE.Group(), e = { leuchten: 0.35, leucht_farbe: f, rau: 0.4 };
  for (const x of [-1, 1]) g.add(leg(kiste(0.1 * s, 0.26 * s, 0.1 * s, f, { rund: 0.035 * s, ...e }), x * k.b * 0.27, y + 0.12 * s, 0.03 * s, 0, 0, -x * 0.3), leg(kiste(0.08 * s, 0.22 * s, 0.08 * s, hellig(f, 0.12), { rund: 0.03 * s, ...e }), x * k.b * 0.37, y + 0.3 * s, 0.03 * s, 0, 0, x * 0.1), leg(kiste(0.06 * s, 0.15 * s, 0.06 * s, hellig(f, 0.12), { rund: 0.02 * s, ...e }), x * k.b * 0.45, y + 0.2 * s, 0.05 * s, 0, 0, -x * 1.0));
  return g; } });
