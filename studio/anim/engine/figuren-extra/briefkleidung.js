// Zubehör der Serie „Red Letter“ (107): der Sammler mit Sternen-Kapuze. Eigene Entwürfe.
import { registriereAccessoire } from '../registry.js';
import { kiste, material } from '../bau.js';
import { hellig } from '../farben.js';
const acc = (name, ort, beschreibung, baue) => registriereAccessoire({ name, ort, beschreibung, baue });
const leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const heften = (o, wo) => { o.userData.anheften = wo; return o; };
acc('sternenkapuze', 'kopf', 'Tiefe Kapuze ohne Gesicht: innen nur Nacht mit funkelnden Sternen (der Sammler). Farbe: extra_farbe.', (c, o) => {
  const k = o.kopf, f = o.farbe || '#2b2350', s = k.h / 0.52, g = new c.THREE.Group(), y = k.mitte, d = hellig(f, -0.08), e = { rund: 0.045 * s, rau: 0.95 }, S = [];
  g.add(leg(kiste(k.b * 1.1, k.h * 1.04, k.t * 1.06, '#070716', { rund: 0.06 * s, rau: 1 }), 0, y, 0.01 * s));
  g.add(leg(kiste(k.b * 1.34, k.h * 0.24, k.t * 1.5, f, e), 0, y + k.h * 0.6, -0.01 * s, 0.06), leg(kiste(k.b * 1.0, k.h * 0.22, k.t * 1.15, d, e), 0, y + k.h * 0.76, -0.08 * s, 0.1), leg(kiste(k.b * 0.6, k.h * 0.2, k.t * 0.7, f, e), 0, y + k.h * 0.9, -0.2 * s, 0.3), leg(kiste(k.b * 1.3, k.h * 1.2, k.t * 0.2, d, e), 0, y, -k.t * 0.62));
  for (const v of [-1, 1]) g.add(leg(kiste(k.b * 0.14, k.h * 1.25, k.t * 1.42, f, e), v * k.b * 0.63, y, 0.02 * s), leg(kiste(k.b * 0.12, k.h * 1.1, k.t * 0.14, hellig(f, 0.09), e), v * k.b * 0.58, y, k.t * 0.76));
  g.add(leg(kiste(k.b * 1.24, k.h * 0.12, k.t * 0.14, hellig(f, 0.09), e), 0, y + k.h * 0.52, k.t * 0.78));
  const P = [[-0.33, 0.3, 1], [-0.1, 0.38, 0.6], [0.2, 0.3, 0.9], [0.36, 0.14, 0.6], [-0.22, 0.1, 0.7], [0.05, 0.16, 1.5], [0.26, -0.06, 1.1], [-0.36, -0.1, 0.8], [-0.08, -0.12, 0.7], [0.12, -0.26, 0.9], [-0.24, -0.32, 1.2], [0.34, -0.36, 0.7], [0.0, -0.42, 0.5], [-0.4, 0.14, 0.5], [0.4, 0.38, 0.5]];
  P.forEach(([x, yy, q], i) => { const m = leg(kiste(0.034 * s * q, 0.034 * s * q, 0.02 * s, i % 4 === 1 ? '#ffd98a' : '#ffffff', { rund: 0.006 * s, leuchten: 2.2, leucht_farbe: i % 4 === 1 ? '#ffc85a' : '#cfe0ff' }), x * k.b, y + yy * k.h, k.t * 0.56, 0, 0, Math.PI / 4); g.add(m); S.push([m, i * 2.1]); });
  g.userData.animiere = (t) => { for (const [m, p] of S) m.scale.setScalar(0.65 + 0.55 * Math.abs(Math.sin(t * 1.7 + p))); }; g.userData.animiere(0); return g;
});
acc('sternenkragen', 'koerper', 'Zurückgeschlagene Sternen-Kapuze als Wulst im Nacken (der Sammler ohne Kapuze). Farbe: extra_farbe.', (c, o) => {
  const s = o.masse.skala, T = o.masse.torso, f = o.farbe || '#2b2350', g = new c.THREE.Group(), e = { rund: 0.05 * s, rau: 0.95 };
  g.add(leg(kiste(T.b * 0.98, 0.24 * s, 0.26 * s, f, e), 0, T.h * 1.03, -T.t * 0.62), leg(kiste(T.b * 0.7, 0.2 * s, 0.22 * s, hellig(f, 0.08), e), 0, T.h * 0.9, -T.t * 0.95)); for (const v of [-1, 1]) g.add(leg(kiste(0.13 * s, 0.13 * s, T.t * 1.2, hellig(f, 0.05), e), v * T.b * 0.42, T.h * 1.0, 0)); return g;
});
acc('sammlermantel', 'koerper', 'Bodenlanger Sternenmantel mit Brieftasche voller roter Briefe und Erd-Säumen (der Sammler). Farbe: extra_farbe.', (c, o) => {
  const m = o.masse, s = m.skala, T = m.torso, L = m.bein.l, f = o.farbe || '#2b2350', g = new c.THREE.Group(), e = { rund: 0.05 * s, rau: 0.95 }, S = [];
  g.add(leg(kiste(T.b * 1.1, T.h * 0.98, T.t * 1.16, f, e), 0, T.h * 0.52, 0)); const n = 4; for (let i = 0; i < n; i++) { const w = 1.16 + i * 0.12; g.add(leg(kiste(T.b * w, (L * 0.94) / n + 0.04 * s, T.t * (1.2 + i * 0.16), hellig(f, i % 2 ? -0.05 : 0.02), e), 0, -((i + 0.5) / n) * L * 0.94, 0)); }
  g.add(leg(kiste(T.b * 1.56, 0.07 * s, T.t * 1.74, '#6b4a2e', { rund: 0.03 * s, rau: 1 }), 0, -L * 0.93, 0), leg(kiste(0.1 * s, T.h * 1.15, 0.03 * s, '#7a4f2c', { rund: 0.015 * s }), 0, T.h * 0.55, T.t * 0.62, 0, 0, 0.72));
  const b = new c.THREE.Group(); b.add(leg(kiste(0.34 * s, 0.26 * s, 0.14 * s, '#8a5a34', { rund: 0.04 * s }), 0, 0, 0)); for (let i = 0; i < 3; i++) b.add(leg(kiste(0.22 * s, 0.16 * s, 0.015 * s, ['#b3202a', '#c8323a', '#a3161c'][i], { rund: 0.008 * s }), (i - 1) * 0.05 * s, 0.16 * s, (i - 1) * 0.03 * s, 0, 0, (i - 1) * -0.22)); b.position.set(T.b * 0.48, T.h * 0.02, T.t * 0.75); g.add(b);
  const lm = material('#ffffff', { leuchten: 1.4, leucht_farbe: '#bcd0ff' }); for (let i = 0; i < 14; i++) { const x = (((i * 0.618) % 1) - 0.5) * T.b * 1.1, y = T.h * 0.8 - ((i * 0.377) % 1) * (L * 0.9 + T.h * 0.7), q = kiste(0.028 * s, 0.028 * s, 0.012 * s, '#ffffff', { material: lm, rund: 0.004 * s }); leg(q, x, y, T.t * (y > 0 ? 0.6 : 0.62 + 0.3 * Math.min(1, -y / L)) + 0.012 * s, 0, 0, Math.PI / 4); g.add(q); S.push([q, i]); }
  g.userData.animiere = (t) => { for (const [q, p] of S) q.scale.setScalar(0.5 + 0.8 * Math.abs(Math.sin(t * 1.3 + p * 1.9))); }; g.userData.animiere(0);
  for (const [v, wo] of [[-1, 'arm_r'], [1, 'arm_l']]) { const a = m.arm; g.add(heften(leg(kiste(a.b * 1.35, a.l * 0.82, a.t * 1.35, hellig(f, 0.03), e), 0, -a.l * 0.36, 0), wo)); } return g;
});
