// Noodle, die kleine Schattenschlange der Serie 115 (eigener Entwurf): Würfel-Schlange, so groß wie ein Schal, großer runder Kopf, aufgerollter Schwanz. arme = keine; Arme hoch = reckt sich.
import { registriereKoerper, registriereAccessoire } from '../registry.js';
import { hex, hellig } from '../farben.js';
import { kiste } from '../bau.js';
import { baueMoebel, moebelMasse } from './moebel_tiere.js';
const FA = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung }), leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const S = {
  geometrie(g) { return { b: 0.62 * g, t: 0.6 * g, h: 0.9 * g, fuss: 0.01 * g, hoehe: 1.06 * g, gb: 0.46 * g, gh: 0.42 * g, gy: 0.8 * g, gz: 0.27 * g, hop: 0.2 * g }; },
  baue({ THREE, g, a, koerper }) {
    const f = hex(a.farbe, '#6a56c8'), p = '#4fd6d0', K = [], add = (o) => { koerper.add(o); return o; };
    for (let i = 0; i < 15; i++) { const w = i * 0.62, r = (0.3 - i * 0.006) * g, d = (0.17 - Math.max(0, i - 9) * 0.02) * g; const q = add(leg(kiste(d, d, d * 1.15, hellig(f, i % 2 ? -0.05 : 0.02), { rund: 0.045 * g, rau: 0.6 }), Math.sin(w) * r, 0.09 * g + (i > 9 ? 0 : (9 - i) * 0.006 * g), -Math.cos(w) * r, 0, w + Math.PI / 2)); K.push(q); }
    const N = []; for (let i = 0; i < 5; i++) { const q = add(leg(kiste(0.2 * g, 0.15 * g, 0.2 * g, hellig(f, i % 2 ? -0.05 : 0.02), { rund: 0.05 * g, rau: 0.6 }), 0, (0.14 + i * 0.11) * g, 0)); q.add(leg(kiste(0.13 * g, 0.1 * g, 0.03 * g, '#c9f4ee', { rund: 0.012 * g }), 0, 0, 0.1 * g)); N.push(q); }
    const H = new THREE.Group(); add(H); H.add(leg(kiste(0.54 * g, 0.48 * g, 0.5 * g, f, { rund: 0.13 * g, rau: 0.55 }), 0, 0.8 * g, 0)); for (const s of [-1, 1]) H.add(leg(kiste(0.09 * g, 0.05 * g, 0.12 * g, p, { rund: 0.02 * g, leuchten: 0.3, leucht_farbe: p }), s * 0.13 * g, 1.04 * g, -0.05 * g), leg(kiste(0.03 * g, 0.08 * g, 0.09 * g, '#ff9ab8', { rund: 0.012 * g }), s * 0.268 * g, 0.71 * g, 0.12 * g)); H.add(leg(kiste(0.08 * g, 0.05 * g, 0.1 * g, p, { rund: 0.02 * g, leuchten: 0.3, leucht_farbe: p }), 0, 1.05 * g, 0.08 * g));
    let auf = 0; return { kopfPunkt: [0, 0.8 * g, 0.1 * g], pose({ heb }) { auf = heb; }, zeit({ t, froh }) { K.forEach((q, i) => { q.position.y += 0; q.scale.y = 1 + 0.1 * Math.sin(t * 5 + i * 0.7) * (0.4 + froh); }); N.forEach((q, i) => { q.position.x = 0.022 * g * Math.sin(t * 3 + i * 0.9) * (1 - i / 6); q.scale.y = 1 + 0.25 * auf; }); } };
  },
};
registriereKoerper({ name: 'nudelschlange', aliase: ['noodle'], beschreibung: 'Noodle: kleine violette Würfel-Schlange (1.05 m bei Größe 1; als Schal-Größe 0.5–0.7), großer Kopf mit Gesicht, zusammengerollter Körper.', parameter: { groesse: { typ: 'zahl', min: 0.2, max: 6, standard: 1, beschreibung: 'Skalierung' }, augenfarbe: FA('#1c1440', 'Augen und Mund'), farbe: FA('#6a56c8', 'Schuppen') }, masse: (a) => moebelMasse(S.geometrie(a.groesse ?? 1, a)), baue: (ctx, a) => baueMoebel(ctx, a, { fuesse: false, ...S }) });
const oben = (k) => k.mitte + k.h / 2, G = (c, ...t) => { const g = new c.THREE.Group(); g.add(...t); return g; };
const acc = (name, ort, beschreibung, baue) => registriereAccessoire({ name, ort, beschreibung, baue });
acc('faehrkapuze', 'kopf', 'Tiefe Kapuze der Sonnenboot-Kapitänin (Farbe: extra_farbe) mit goldenem Saum.', (c, o) => {
  const k = o.kopf, s = c.skala, f = o.farbe || '#7a6a55', y1 = oben(k), d = hellig(f, -0.18), t = [];
  t.push(leg(kiste(k.b + 0.16 * s, 0.1 * s, k.t + 0.16 * s, f, { rund: 0.05 * s, rau: 0.95 }), 0, y1 + 0.03 * s, -0.01 * s), leg(kiste(k.b + 0.17 * s, k.h * 1.06, 0.09 * s, f, { rund: 0.04 * s, rau: 0.95 }), 0, k.mitte, -k.t / 2 - 0.05 * s));
  for (const sx of [-1, 1]) t.push(leg(kiste(0.085 * s, k.h * 1.02, k.t + 0.08 * s, f, { rund: 0.035 * s, rau: 0.95 }), sx * (k.b / 2 + 0.05 * s), k.mitte, -0.02 * s));
  t.push(leg(kiste(0.13 * s, 0.13 * s, 0.02 * s, d, { rund: 0.02 * s }), k.b * 0.28, y1 + 0.03 * s, k.t / 2 + 0.075 * s, 0, 0, 0.3), leg(kiste(k.b + 0.3 * s, 0.13 * s, k.t + 0.28 * s, d, { rund: 0.06 * s, rau: 0.95 }), 0, k.mitte - k.h * 0.56, -0.02 * s));
  t.push(leg(kiste(k.b + 0.2 * s, 0.05 * s, 0.04 * s, '#e0a63a', { rund: 0.015 * s, metall: 0.4, rau: 0.4 }), 0, y1 - 0.02 * s, k.t / 2 + 0.09 * s));
  return G(c, ...t);
});