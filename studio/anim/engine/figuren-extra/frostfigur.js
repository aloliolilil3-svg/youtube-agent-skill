// Figurenteil der Geschichte 119: Kristallpanzer von Black Frost (dunkle Eisspitzen auf Kopf und Schultern). Eigener Entwurf.
import { registriereAccessoire } from '../registry.js';
import { hellig } from '../farben.js';
import { kiste } from '../bau.js';
const leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
registriereAccessoire({ name: 'frostkrone', ort: 'kopf', beschreibung: 'Zackenkranz aus dunklen Eiskristallen mit hellblau leuchtenden Spitzen (Farbe: extra_farbe).', baue: (c, o) => {
  const k = o.kopf, s = c.skala, f = o.farbe || '#24365c', y = k.mitte + k.h / 2, g = new c.THREE.Group(), e = { leuchten: 0.5, leucht_farbe: '#6fd8ff', rau: 0.25 };
  g.add(leg(kiste(k.b * 1.1, 0.09 * s, k.t * 1.1, f, { rund: 0.02 * s, rau: 0.3 }), 0, y - 0.02 * s, 0));
  [[-0.46, 0.2, 0.3, 0.34], [-0.24, 0.3, 0.42, 0.16], [0, 0.34, 0.56, 0], [0.24, 0.3, 0.42, -0.16], [0.46, 0.2, 0.3, -0.34]].forEach(([x, z, h, r]) => { g.add(leg(kiste(0.13 * s, h * s, 0.13 * s, f, { rund: 0.03 * s, rau: 0.25 }), x * k.b, y + h * 0.45 * s, z * k.t * 0.6, 0, 0.5, r), leg(kiste(0.08 * s, 0.13 * s, 0.08 * s, '#a8ecff', { rund: 0.03 * s, ...e }), x * k.b - Math.sin(r) * h * 0.5 * s, y + h * 0.98 * s, z * k.t * 0.6, 0, 0.5, r)); });
  for (const x of [-0.36, 0.36]) g.add(leg(kiste(0.12 * s, 0.34 * s, 0.12 * s, hellig(f, 0.06), { rund: 0.03 * s, rau: 0.25 }), x * k.b, y + 0.12 * s, -k.t * 0.42, -0.4, 0.3, -x * 0.8));
  return g; } });
registriereAccessoire({ name: 'frostschultern', ort: 'koerper', beschreibung: 'Dunkle Eiskristalle auf Schultern und Brust, dazu ein Bart aus Eiszapfen am Kragen (Farbe: extra_farbe).', baue: (c, o) => {
  const m = o.masse, s = m.skala, T = m.torso, f = o.farbe || '#24365c', g = new c.THREE.Group(), oy = T.h / 2, top = T.h / 2;
  const a = new c.THREE.Group(); a.position.y = oy; g.add(a);
  for (const x of [-1, 1]) [[0.36, 0.34, 0.3], [0.52, 0.26, 0.62], [0.24, 0.22, 0.05]].forEach(([p, h, r], i) => a.add(leg(kiste(0.13 * s, h * s, 0.15 * s, i % 2 ? hellig(f, 0.08) : f, { rund: 0.03 * s, rau: 0.25 }), x * T.b * p * 1.05, top + h * 0.3 * s, -0.02 * s, 0, 0.3, -x * r)));
  for (let i = 0; i < 5; i++) a.add(leg(kiste(0.09 * s, (0.2 + 0.07 * (i % 2)) * s, 0.06 * s, i % 2 ? '#8fdcff' : '#5f9fd8', { rund: 0.02 * s, rau: 0.15, leuchten: 0.2, leucht_farbe: '#6fd8ff' }), (i - 2) * T.b * 0.19, top - 0.12 * s, T.t / 2 + 0.03 * s, 0.05, 0, (i - 2) * 0.08));
  return g; } });
