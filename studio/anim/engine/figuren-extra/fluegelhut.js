// Figurenteil der Geschichte 121: Flügelhut des Fremden (Hermes). Eigener Entwurf.
import { registriereAccessoire } from '../registry.js';
import { hellig } from '../farben.js';
import { kiste } from '../bau.js';
const leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
registriereAccessoire({ name: 'fluegelhut', ort: 'kopf', beschreibung: 'Breiter Reisehut mit Goldband und zwei weißen Flügelchen an den Seiten (Hutfarbe: extra_farbe).', baue: (c, o) => {
  const k = o.kopf, s = c.skala, f = o.farbe || '#2f8a7a', y = k.mitte + k.h / 2, g = new c.THREE.Group(), w = { leuchten: 0.12, leucht_farbe: '#ffffff', rau: 0.6 };
  g.add(leg(kiste(k.b * 1.62, 0.07 * s, k.t * 1.55, f, { rund: 0.03 * s, rau: 0.8 }), 0, y + 0.02 * s, 0), leg(kiste(k.b * 0.92, 0.24 * s, k.t * 0.92, hellig(f, 0.05), { rund: 0.06 * s, rau: 0.8 }), 0, y + 0.16 * s, 0), leg(kiste(k.b * 0.96, 0.07 * s, k.t * 0.96, '#f0b93a', { rund: 0.02 * s, metall: 0.4, rau: 0.4 }), 0, y + 0.09 * s, 0));
  for (const x of [-1, 1]) [[0, 0.34, 0.5], [0.08, 0.28, 0.85], [0.13, 0.2, 1.2]].forEach(([d, l, r], i) => g.add(leg(kiste(0.1 * s, l * s, 0.05 * s, i % 2 ? '#eaf2ff' : '#ffffff', { rund: 0.03 * s, ...w }), x * (k.b * 0.5 + (0.1 + l * 0.32 * Math.sin(r)) * s), y + (0.16 + l * 0.42 * Math.cos(r) - d * 0.4) * s, 0.02 * s, 0, 0, -x * r)));
  return g; } });
registriereAccessoire({ name: 'posttasche', ort: 'koerper', beschreibung: 'Pip, der verirrte Postbote: Gurt, große Brieftasche an der Hüfte mit herausschauenden Briefen und breiter Regenkragen (Taschenfarbe: extra_farbe).', baue: (c, o) => {
  const m = o.masse, s = m.skala, T = m.torso, f = o.farbe || '#6a4ab8', g = new c.THREE.Group();
  g.add(leg(kiste(0.07 * s, T.h * 1.12, 0.03 * s, hellig(f, -0.08), { rund: 0.01 * s }), 0, T.h * 0.5, T.t / 2 + 0.02 * s, 0, 0, 0.72), leg(kiste(T.b * 1.08, 0.1 * s, T.t * 1.14, '#ffd34d', { rund: 0.04 * s }), 0, T.h * 0.97, 0));
  const x = T.b / 2 + 0.02 * s, b = new c.THREE.Group(); g.add(leg(b, -x * 0.55, T.h * 0.1, T.t / 2 + 0.09 * s)); b.add(kiste(0.36 * s, 0.28 * s, 0.14 * s, f, { rund: 0.04 * s }), leg(kiste(0.38 * s, 0.14 * s, 0.03 * s, hellig(f, 0.08), { rund: 0.02 * s }), 0, 0.08 * s, 0.08 * s), leg(kiste(0.07 * s, 0.07 * s, 0.03 * s, '#ffd34d', { rund: 0.02 * s }), 0, 0.02 * s, 0.1 * s)); for (const [q, r] of [[-0.09, 0.2], [0.05, -0.12]]) b.add(leg(kiste(0.18 * s, 0.16 * s, 0.02 * s, '#fffaf0', { rund: 0.01 * s }), q * s, 0.17 * s, 0, 0, 0, r));
  return g; } });
registriereAccessoire({ name: 'kompasshut', ort: 'kopf', beschreibung: 'Pips kleiner Posthut mit wackeligem Kompass-Zeiger obendrauf (Hutfarbe: extra_farbe).', baue: (c, o) => {
  const k = o.kopf, s = c.skala, f = o.farbe || '#6a4ab8', y = k.mitte + k.h / 2, g = new c.THREE.Group();
  g.add(leg(kiste(k.b * 1.06, 0.16 * s, k.t * 1.06, f, { rund: 0.05 * s }), 0, y + 0.05 * s, 0), leg(kiste(k.b * 0.9, 0.05 * s, 0.2 * s, hellig(f, -0.08), { rund: 0.02 * s }), 0, y, k.t * 0.6), leg(kiste(0.34 * s, 0.06 * s, 0.34 * s, '#ffd34d', { rund: 0.03 * s, metall: 0.4, rau: 0.4 }), 0, y + 0.16 * s, 0), leg(kiste(0.05 * s, 0.3 * s, 0.05 * s, '#e0402f', { rund: 0.02 * s }), 0.05 * s, y + 0.3 * s, 0, 0, 0, -0.5), leg(kiste(0.16 * s, 0.12 * s, 0.05 * s, '#e0402f', { rund: 0.02 * s }), 0.13 * s, y + 0.44 * s, 0, 0, 0, -0.5));
  return g; } });
