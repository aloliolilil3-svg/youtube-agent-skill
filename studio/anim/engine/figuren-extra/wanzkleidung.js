// Schwarze Socke auf dem Kopf mit zwei Fühlern (Geschichte 437: alle spielen Ameise). Dateiname mit „w“: lädt nach kleidung.js.
import { registriereAccessoire } from '../registry.js';
import { kiste } from '../bau.js';
const leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
registriereAccessoire({ name: 'ameisensocke', ort: 'kopf', beschreibung: 'Schwarze Socke über dem Kopf mit zwei Ameisen-Fühlern (Spitzen: extra_farbe).', baue: (c, o) => { const k = o.kopf, s = c.skala, S = '#1c1830', t = k.mitte + k.h / 2, g = new c.THREE.Group(), K = (b, h, l, f, r = 0.05) => kiste(b, h, l, f, { rund: Math.min(r, b / 2.2, h / 2.2, l / 2.2), rau: 0.8 });
  g.add(leg(K(k.b + 0.15 * s, k.h * 0.42, k.t + 0.15 * s, S), 0, t - k.h * 0.13, 0), leg(K(k.b * 0.86, 0.13 * s, k.t * 0.86, S), 0, t + 0.09 * s, 0), leg(K(k.b + 0.18 * s, 0.06 * s, k.t + 0.18 * s, '#ff4a6a', 0.02), 0, t - k.h * 0.34, 0));
  for (const x of [-1, 1]) g.add(leg(K(0.04 * s, 0.26 * s, 0.04 * s, S, 0.01), x * 0.14 * s, t + 0.25 * s, 0, 0, 0, -x * 0.35), leg(K(0.1 * s, 0.1 * s, 0.1 * s, o.farbe, 0.04), x * 0.19 * s, t + 0.4 * s, 0)); return g; } });
