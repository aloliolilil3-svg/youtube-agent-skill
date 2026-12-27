// Verkleidung für Grandpa (Geschichte 471): Papp-Nase, Ringelhörner und Schleife. Dateiname nach „kleidung.js“.
import { registriereAccessoire } from '../registry.js';
import { kiste } from '../bau.js';
registriereAccessoire({ name: 'saigakostuem', ort: 'kopf', beschreibung: 'Verkleidung als Saiga-Freundin: lange Papp-Nase, zwei geringelte Hörner, große rosa Schleife.', baue: (c, o) => { const k = o.kopf, s = c.skala, t = k.mitte + k.h / 2, T = c.THREE, g = new T.Group(), M = (f) => new T.MeshStandardMaterial({ color: f }), K = (r, x, y, z, f, a = 1, b = 1, d = 1) => { const m = new T.Mesh(new T.SphereGeometry(r * s, 20, 14).scale(a, b, d), M(f)); m.position.set(x * s, y, z * s); m.castShadow = true; g.add(m); return m; };
  for (const v of [-1, 1]) for (let i = 0; i < 7; i++) K(0.075 - 0.007 * i, v * (0.16 + 0.05 * Math.sin(i * 0.5)), t + 0.075 * i * s, 0, i % 2 ? '#ff7ab8' : '#ffffff');
  const z = k.t / 2 / s, y = k.mitte - 0.05 * s; for (let i = 0; i < 4; i++) K(0.13 + 0.012 * i, 0, y - 0.075 * i * s, z + 0.05 + 0.05 * i, i % 2 ? '#e0a860' : '#f0c080'); for (const v of [-1, 1]) K(0.045, v * 0.075, y - 0.22 * s, z + 0.35, '#6a2a3a', 1, 1.2, 0.5);
  for (const v of [-1, 1]) K(0.13, v * 0.13 + 0.0, t + 0.12 * s, 0.16, '#ff4ab0', 1.1, 0.75, 0.5); K(0.065, 0, t + 0.12 * s, 0.2, '#ffe04a'); void kiste; return g; } });
