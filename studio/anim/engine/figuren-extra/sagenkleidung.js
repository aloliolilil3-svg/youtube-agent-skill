// Kleidung und Zubehör der Sagen-Serien: Goldreif, Rüstungen, Federkappe, Tigerrock, Blätter, Moos, Roben, Ketten, Hörner,
// Geister- und Beamtenhüte, drittes Auge, Schweine-Gesicht, Feuerräder. Eigene Entwürfe.
import { registriereAccessoire } from '../registry.js';
import { kiste, kugel, zylinder, material, torus, gruppe } from '../bau.js';
import { hellig } from '../farben.js';

const PI = Math.PI, GOLD = '#f2b632', acc = (name, ort, beschreibung, baue, mehr = {}) => registriereAccessoire({ name, ort, beschreibung, baue, ...mehr });
const gold = (f = GOLD) => material(f, { metall: 0.45, rau: 0.32 });
const haengen = (o, wo, rock) => { o.userData.anheften = wo; if (rock) o.userData.rock = true; return o; };
const leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const G = (c, ...t) => { const g = new c.THREE.Group(); g.add(...t); return g; };
const oben = (k) => k.mitte + k.h / 2;

acc('goldreif', 'kopf', 'Goldener Stirnreif (der Zauberreif des Affenkönigs) mit zwei Schnörkeln.', (c, o) => {
  const k = o.kopf, s = c.skala, y = k.mitte + k.h * 0.31, m = gold('#ffc93c');
  const t = [leg(kiste(k.b + 0.1 * s, 0.062 * s, k.t + 0.14 * s, GOLD, { rund: 0.025 * s, material: m }), 0, y, 0.005)];
  for (const sx of [-1, 1]) t.push(leg(torus(0.045 * s, 0.017 * s, GOLD, { material: m }), sx * 0.055 * s, y + 0.045 * s, k.t / 2 + 0.075 * s));
  return G(c, ...t);
});

function ruestung(c, o, f, rand, innen) {
  const m = o.masse, s = m.skala, T = m.torso, mt = material(f, { metall: 0.5, rau: 0.34 }), mr = material(rand, { metall: 0.4, rau: 0.4 }), teile = [];
  teile.push(leg(kiste(T.b + 0.05 * s, T.h * 0.62, T.t + 0.06 * s, f, { rund: 0.05 * s, material: mt }), 0, T.h * 0.66, 0));
  teile.push(leg(kiste(T.b + 0.06 * s, 0.11 * s, T.t + 0.07 * s, rand, { rund: 0.03 * s, material: mr }), 0, T.h * 0.33, 0));
  for (const sx of [-1, 1]) teile.push(leg(zylinder(0.1 * s, 0.1 * s, 0.03 * s, rand, { segmente: 18, material: mr }), sx * T.b * 0.24, T.h * 0.7, T.t / 2 + 0.04 * s, PI / 2));
  teile.push(leg(kiste(0.13 * s, 0.13 * s, 0.05 * s, innen, { rund: 0.03 * s, leuchten: 0.5, leucht_farbe: innen }), 0, T.h * 0.34, T.t / 2 + 0.045 * s, 0, 0, PI / 4));
  for (let i = 0; i < 3; i++) teile.push(leg(kiste(T.b * 0.88, 0.022 * s, 0.02 * s, rand, { material: mr }), 0, T.h * (0.46 + 0.1 * i), T.t / 2 + 0.032 * s));
  for (const [sx, wo] of [[-1, 'arm_r'], [1, 'arm_l']]) {
    const a = m.arm; teile.push(haengen(G(c, leg(kiste(a.b + 0.12 * s, 0.17 * s, a.t + 0.12 * s, f, { rund: 0.05 * s, material: mt }), sx * 0.03 * s, 0.0, 0, 0, 0, sx * -0.16), leg(kiste(a.b + 0.15 * s, 0.05 * s, a.t + 0.15 * s, rand, { rund: 0.02 * s, material: mr }), sx * 0.035 * s, -0.085 * s, 0, 0, 0, sx * -0.16),
      leg(kiste(a.b + 0.05 * s, 0.18 * s, a.t + 0.05 * s, f, { rund: 0.03 * s, material: mt }), 0, -a.l * 0.68, 0)), wo));
  }
  const b = m.bein, pl = [];
  for (let i = 0; i < 5; i++) pl.push(leg(kiste(T.b * 0.24, b.l * 0.42, 0.045 * s, f, { rund: 0.02 * s, material: i % 2 ? mr : mt }), (i - 2) * T.b * 0.225, -b.l * 0.16, T.t / 2 + 0.03 * s, 0.08));
  for (const sx of [-1, 1]) pl.push(leg(kiste(0.045 * s, b.l * 0.42, T.t * 0.92, f, { rund: 0.02 * s, material: mt }), sx * (T.b / 2 + 0.035 * s), -b.l * 0.16, 0, 0, 0, sx * 0.08));
  teile.push(haengen(G(c, ...pl), 'becken', true));
  return G(c, ...teile);
}
acc('goldruestung', 'koerper', 'Goldene Sagen-Rüstung mit roten Kanten: Brustplatte, Schulterstücke, Armschienen, Plattenrock (Affenkönig).', (c, o) => ruestung(c, o, '#f5b52e', '#a81f1c', '#ff5a3a'));
acc('silberruestung', 'koerper', 'Silberne Himmels-Rüstung mit blauen Kanten (Himmelssoldaten, Donnerkönig).', (c, o) => ruestung(c, o, '#cfd8e6', '#2b5fb0', '#7fe0ff'));
acc('dunkelruestung', 'koerper', 'Schwarze Rüstung mit goldenen Kanten (düstere Gegner, falscher Affenkönig).', (c, o) => ruestung(c, o, '#3a3444', '#d9a531', '#c86bff'));

acc('federkappe', 'kopf', 'Goldene Kappe mit rotem Bommel und zwei sehr langen, geschwungenen Federn (Affenkönig im Himmel).', (c, o) => {
  const k = o.kopf, s = c.skala, y = oben(k), m = gold('#ffc031'), t = [];
  t.push(leg(kiste(k.b + 0.07 * s, 0.15 * s, k.t + 0.07 * s, GOLD, { rund: 0.05 * s, material: m }), 0, y - 0.02 * s, 0), leg(kiste(k.b * 0.62, 0.16 * s, k.t * 0.6, GOLD, { rund: 0.05 * s, material: m }), 0, y + 0.12 * s, 0), leg(kiste(k.b * 0.3, 0.2 * s, 0.05 * s, '#d62f28', { rund: 0.04 * s }), 0, y + 0.07 * s, k.t / 2 + 0.03 * s), leg(kugel(0.07 * s, '#ff3f33', { detail: 2 }), 0, y + 0.24 * s, 0));
  for (const sx of [-1, 1]) { let x = sx * 0.13 * s, yy = y + 0.16 * s, z = -0.04 * s, w = 0.32; for (let i = 0; i < 11; i++) { const L = 0.135 * s; x += sx * Math.sin(w) * L; yy += Math.cos(w) * L; z -= 0.012 * s * i * 0.5; t.push(leg(kiste((0.072 - i * 0.003) * s, L * 1.18, 0.024 * s, i % 2 ? '#e8452f' : '#ff9a2e', { rund: 0.01 * s }), x - sx * Math.sin(w) * L * 0.5, yy - Math.cos(w) * L * 0.5, z, 0, 0, -sx * w)); w += 0.13 + i * 0.012; } }
  return G(c, ...t);
});

acc('tigerrock', 'koerper', 'Kurzer Rock aus Tigerfell (orange mit schwarzen Streifen) und Gürtel.', (c, o) => {
  const m = o.masse, s = m.skala, T = m.torso, h = m.bein.l * 0.46, t = [];
  t.push(leg(kiste(T.b + 0.07 * s, h, T.t + 0.09 * s, '#ff9a2b', { rund: 0.03 * s, rau: 0.95 }), 0, -h * 0.32, 0));
  for (let i = 0; i < 6; i++) t.push(leg(kiste(0.045 * s, h * (0.42 + 0.2 * (i % 2)), T.t + 0.1 * s, '#33211a', { rund: 0.01 * s, rau: 0.95 }), (i - 2.5) * T.b * 0.175, -h * (0.5 - 0.12 * (i % 3)), 0, 0, 0, (i % 2 ? 1 : -1) * 0.22));
  t.push(leg(kiste(T.b + 0.08 * s, 0.08 * s, T.t + 0.1 * s, '#7b2d1d', { rund: 0.02 * s }), 0, h * 0.18, 0));
  return G(c, haengen(G(c, ...t), 'becken', true));
});

const BLATT = ['#5fb441', '#4a9a35', '#7ccb52', '#3f8a30'];
acc('blattrock', 'koerper', 'Rock aus großen Blättern (Affen vom Blumen-Berg).', (c, o) => {
  const m = o.masse, s = m.skala, T = m.torso, t = [];
  for (let i = 0; i < 14; i++) { const a = (i / 14) * 2 * PI, x = Math.sin(a) * (T.b / 2 + 0.03 * s), z = Math.cos(a) * (T.t / 2 + 0.04 * s), l = (0.26 + 0.07 * (i % 3)) * s; t.push(leg(kiste(0.16 * s, l, 0.035 * s, BLATT[i % 4], { rund: 0.015 * s, rau: 0.9 }), x, 0.04 * s - l / 2, z, 0.12 * Math.cos(a), a, 0.12 * Math.sin(a * 3))); }
  return G(c, haengen(G(c, ...t), 'becken', true));
});
acc('blattkrone', 'kopf', 'Krone aus Blättern mit kleinen Blüten (König der Affen).', (c, o) => {
  const k = o.kopf, s = c.skala, y = oben(k), t = [];
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI, h = (0.2 + 0.09 * (i % 2)) * s; t.push(leg(kiste(0.14 * s, h, 0.035 * s, BLATT[i % 4], { rund: 0.015 * s }), Math.sin(a) * (k.b / 2 + 0.02 * s), y + h * 0.26, Math.cos(a) * (k.t / 2 + 0.02 * s), -0.18 * Math.cos(a), a, 0.12 * Math.sin(i * 2.1))); if (i % 3 === 0) t.push(leg(kugel(0.045 * s, i % 2 ? '#ff7aa8' : '#ffd23f', { detail: 1 }), Math.sin(a + 0.26) * (k.b / 2 + 0.05 * s), y + 0.03 * s, Math.cos(a + 0.26) * (k.t / 2 + 0.05 * s))); }
  return G(c, ...t);
});
acc('moos', 'kopf', 'Moos, Gras und eine kleine Blume auf dem Kopf (500 Jahre unter dem Berg).', (c, o) => {
  const k = o.kopf, s = c.skala, y = oben(k), r = c.zufall, t = [leg(kiste(k.b + 0.05 * s, 0.09 * s, k.t + 0.05 * s, '#5d9a3a', { rund: 0.04 * s, rau: 1 }), 0, y + 0.01 * s, 0)];
  for (let i = 0; i < 16; i++) { const h = (0.08 + r() * 0.13) * s; t.push(leg(kiste(0.03 * s, h, 0.03 * s, BLATT[i % 4], {}), (r() - 0.5) * k.b, y + h / 2 + 0.03 * s, (r() - 0.5) * k.t, (r() - 0.5) * 0.7, 0, (r() - 0.5) * 0.7)); }
  t.push(leg(kiste(0.022 * s, 0.24 * s, 0.022 * s, '#4a9a35', {}), 0.12 * s, y + 0.14 * s, 0.05 * s, 0, 0, -0.12)); for (let i = 0; i < 5; i++) { const a = (i / 5) * 2 * PI; t.push(leg(kiste(0.07 * s, 0.07 * s, 0.03 * s, '#ffffff', { rund: 0.02 * s }), 0.137 * s + Math.sin(a) * 0.055 * s, y + 0.27 * s + Math.cos(a) * 0.055 * s, 0.05 * s)); } t.push(leg(kugel(0.032 * s, '#ffd23f', { detail: 1 }), 0.137 * s, y + 0.27 * s, 0.075 * s));
  return G(c, ...t);
});

function robe(c, o, f, kante, schaerpe) {
  const m = o.masse, s = m.skala, T = m.torso, L = m.bein.l * 0.86, t = [], mat = material(f, { rau: 0.9 });
  t.push(leg(kiste(T.b + 0.035 * s, T.h, T.t + 0.04 * s, f, { rund: 0.04 * s, material: mat }), 0, T.h / 2, 0));
  t.push(leg(kiste(0.12 * s, T.h * 1.02, 0.03 * s, kante, { rund: 0.01 * s }), 0.05 * s, T.h * 0.55, T.t / 2 + 0.03 * s, 0, 0, 0.42), leg(kiste(T.b + 0.06 * s, 0.1 * s, T.t + 0.065 * s, schaerpe, { rund: 0.02 * s }), 0, 0.07 * s, 0));
  const u = new c.THREE.Mesh(new c.THREE.CylinderGeometry(0.62, 0.8, L, 4, 1), mat); u.rotation.y = PI / 4; u.castShadow = u.receiveShadow = true; const ug = new c.THREE.Group(); ug.add(u); u.position.y = -L / 2 + 0.05 * s; ug.scale.set((T.b + 0.06 * s) / (0.62 * Math.SQRT2), 1, (T.t + 0.1 * s) / (0.62 * Math.SQRT2));
  const kb = new c.THREE.Mesh(new c.THREE.CylinderGeometry(0.797, 0.815, 0.07 * s, 4, 1), material(kante, { rau: 0.7 })); kb.rotation.y = PI / 4; kb.position.y = -L + 0.093 * s; /* etwas höher als der Rock-Boden: im Sitzen lagen beide Böden genau aufeinander und flackerten */ ug.add(kb);
  t.push(haengen(ug, 'becken', true));
  for (const [sx, wo] of [[-1, 'arm_r'], [1, 'arm_l']]) { const a = m.arm, l = a.l * 0.86; t.push(haengen(G(c, leg(kiste(a.b + 0.05 * s, l, a.t + 0.05 * s, f, { rund: 0.04 * s, material: mat }), 0, 0.055 * s - l / 2, 0), leg(kiste(a.b + 0.1 * s, 0.09 * s, a.t + 0.1 * s, kante, { rund: 0.02 * s }), 0, 0.055 * s - l, 0)), wo)); void sx; }
  return G(c, ...t);
}
acc('robe', 'koerper', 'Lange Robe mit weiten Ärmeln und Goldkante in „extra_farbe“ (Meister, Beamte, Könige).', (c, o) => robe(c, o, o.farbe, '#f2c14e', hellig(o.farbe, -0.25)));
acc('moenchsrobe', 'koerper', 'Orange-rote Mönchsrobe mit goldenen Linien (der sanfte Mönch).', (c, o) => { const g = robe(c, o, '#f08a24', '#ffd76a', '#b3261e'), m = o.masse, s = m.skala, T = m.torso; g.add(leg(kiste(T.b * 0.62, T.h * 1.0, 0.05 * s, '#c62f24', { rund: 0.02 * s }), -T.b * 0.17, T.h * 0.53, T.t / 2 + 0.035 * s, 0, 0, 0.16)); for (let i = 0; i < 3; i++) g.add(leg(kiste(T.b * 0.6, 0.02 * s, 0.055 * s, '#ffd76a', {}), -T.b * 0.17, T.h * (0.28 + 0.24 * i), T.t / 2 + 0.037 * s, 0, 0, 0.16)); return g; });
acc('gebetskette', 'koerper', 'Kette aus großen Holzperlen um den Hals (Farbe: extra_farbe).', (c, o) => { const m = o.masse, s = m.skala, T = m.torso, t = []; for (let i = 0; i < 17; i++) { const u = (i / 16) * 2 - 1; t.push(leg(kugel((i === 8 ? 0.062 : 0.045) * s, i === 8 ? GOLD : o.farbe, { detail: 1, rau: 0.4 }), u * T.b * 0.33, T.h - 0.02 * s - (1 - u * u) * 0.24 * s, T.t / 2 + 0.055 * s)); } return G(c, ...t); });
acc('goldkragen', 'koerper', 'Breiter goldener Halskragen mit Anhängern, goldene Armreifen und Schärpe (Sagen-Gott, Oberkörper frei).', (c, o) => {
  const m = o.masse, s = m.skala, T = m.torso, g1 = gold('#ffbf3a'), t = [leg(kiste(T.b * 0.72, 0.12 * s, T.t + 0.05 * s, GOLD, { rund: 0.04 * s, material: g1 }), 0, T.h - 0.035 * s, 0)];
  for (let i = 0; i < 5; i++) t.push(leg(kiste(0.07 * s, (0.12 + 0.05 * (2 - Math.abs(i - 2))) * s, 0.035 * s, GOLD, { rund: 0.02 * s, material: g1 }), (i - 2) * 0.115 * s, T.h - (0.13 + 0.03 * (2 - Math.abs(i - 2))) * s, T.t / 2 + 0.02 * s)); t.push(leg(kiste(0.065 * s, 0.065 * s, 0.05 * s, '#37d3c0', { rund: 0.015 * s, leuchten: 0.4, leucht_farbe: '#37d3c0' }), 0, T.h - 0.17 * s, T.t / 2 + 0.03 * s, 0, 0, PI / 4));
  for (const wo of ['arm_r', 'arm_l']) t.push(haengen(G(c, leg(kiste(m.arm.b + 0.045 * s, 0.075 * s, m.arm.t + 0.045 * s, GOLD, { rund: 0.02 * s, material: g1 }), 0, -m.arm.l * 0.2, 0), leg(kiste(m.arm.b + 0.045 * s, 0.075 * s, m.arm.t + 0.045 * s, GOLD, { rund: 0.02 * s, material: g1 }), 0, -m.arm.l * 0.72, 0)), wo));
  const h = m.bein.l * 0.6; t.push(haengen(G(c, leg(kiste(T.b + 0.07 * s, h, T.t + 0.09 * s, o.farbe, { rund: 0.03 * s, rau: 0.9 }), 0, -h * 0.36, 0), leg(kiste(0.24 * s, h * 1.18, T.t + 0.12 * s, hellig(o.farbe, 0.22), { rund: 0.02 * s, rau: 0.9 }), 0, -h * 0.42, 0), leg(kiste(T.b + 0.09 * s, 0.11 * s, T.t + 0.11 * s, GOLD, { rund: 0.03 * s, material: g1 }), 0, h * 0.14, 0)), 'becken', true));
  return G(c, ...t);
});

const horn = (c, s, f, n, b, wk, x0, y0, sx, dw) => { const t = []; let x = x0, y = y0, w = wk; for (let i = 0; i < n; i++) { const L = 0.1 * s; t.push(leg(kiste(b * (1 - i / (n + 1)), L * 1.2, b * (1 - i / (n + 1)), f, { rund: 0.012 * s, rau: 0.5 }), sx * (x + Math.sin(w) * L * 0.5), y + Math.cos(w) * L * 0.5, 0, 0, 0, -sx * w)); x += Math.sin(w) * L; y += Math.cos(w) * L; w += dw; } return t; };
acc('daemonenhoerner', 'kopf', 'Zwei kräftige, geschwungene Hörner (Dämonen, Riesen).', (c, o) => { const k = o.kopf, s = c.skala, t = []; for (const sx of [-1, 1]) t.push(...horn(c, s, '#f3e6cf', 5, 0.12 * s, 0.9, k.b * 0.38, oben(k) - 0.05 * s, sx, -0.3)); return G(c, ...t); });
acc('drachenhoerner', 'kopf', 'Goldene Geweih-Hörner, Schnurrbart-Fäden und Kiemen-Flossen (Drachenkönig).', (c, o) => {
  const k = o.kopf, s = c.skala, t = []; for (const sx of [-1, 1]) { t.push(...horn(c, s, '#ffce55', 5, 0.085 * s, 0.35, k.b * 0.22, oben(k) - 0.03 * s, sx, 0.04)); t.push(leg(kiste(0.055 * s, 0.2 * s, 0.055 * s, '#ffce55', { rund: 0.01 * s }), sx * (k.b * 0.22 + 0.2 * s), oben(k) + 0.24 * s, 0, 0, 0, -sx * 1.0)); for (let i = 0; i < 3; i++) t.push(leg(kiste(0.2 * s, 0.09 * s, 0.03 * s, '#2fd0b0', { rund: 0.015 * s }), sx * (k.b / 2 + 0.07 * s), k.mitte + (i - 1) * 0.13 * s, -0.05 * s, 0, sx * 0.5, sx * (0.35 - 0.35 * i))); let x = k.b * 0.16, y = k.mitte - k.h * 0.12; for (let i = 0; i < 6; i++) { t.push(leg(kiste(0.085 * s, 0.022 * s, 0.022 * s, '#fff2c2', {}), sx * x, y, k.t / 2 + 0.06 * s, 0, 0, -sx * (0.15 + 0.22 * i))); x += 0.075 * s * Math.cos(0.15 + 0.22 * i); y -= 0.075 * s * Math.sin(0.15 + 0.22 * i); } } return G(c, ...t);
});
acc('geisterhut', 'kopf', 'Sehr hoher spitzer Papierhut (Boten der Unterwelt); Farbe: extra_farbe.', (c, o) => { const k = o.kopf, s = c.skala, y = oben(k); return G(c, leg(zylinder(0.14 * s, 0.27 * s, 0.85 * s, o.farbe, { segmente: 16 }), 0, y + 0.4 * s, 0), leg(zylinder(0.42 * s, 0.42 * s, 0.05 * s, o.farbe, { segmente: 20 }), 0, y + 0.0 * s, 0), leg(kiste(0.17 * s, 0.5 * s, 0.03 * s, '#e23b32', { rund: 0.01 * s }), 0, y + 0.42 * s, 0.215 * s, -0.15)); });
acc('beamtenhut', 'kopf', 'Schwarzer Hut mit zwei waagrechten Flügeln (himmlische Beamte, Amt der Toten).', (c, o) => { const k = o.kopf, s = c.skala, y = oben(k), t = [leg(kiste(k.b + 0.06 * s, 0.17 * s, k.t + 0.06 * s, '#22222c', { rund: 0.05 * s }), 0, y + 0.02 * s, 0), leg(kiste(k.b * 0.72, 0.22 * s, k.t * 0.5, '#22222c', { rund: 0.06 * s }), 0, y + 0.17 * s, -0.1 * s), leg(kiste(0.12 * s, 0.12 * s, 0.03 * s, '#37d3a0', { rund: 0.03 * s, leuchten: 0.4, leucht_farbe: '#37d3a0' }), 0, y + 0.02 * s, k.t / 2 + 0.04 * s)]; for (const sx of [-1, 1]) t.push(leg(kiste(0.46 * s, 0.1 * s, 0.03 * s, '#22222c', { rund: 0.03 * s }), sx * (k.b / 2 + 0.25 * s), y + 0.04 * s, -0.12 * s, 0, 0, sx * 0.08)); return G(c, ...t); });
acc('perlenkrone', 'kopf', 'Flache Kaiserkrone mit Perlenschnüren vorn (Himmelskaiser, König der Toten).', (c, o) => { const k = o.kopf, s = c.skala, y = oben(k), m = gold('#ffc93c'), t = [leg(kiste(k.b * 0.86, 0.2 * s, k.t * 0.8, GOLD, { rund: 0.04 * s, material: m }), 0, y + 0.08 * s, 0), leg(kiste(k.b * 0.95, 0.045 * s, k.t * 1.6, '#23202c', { rund: 0.02 * s }), 0, y + 0.21 * s, 0.03 * s)]; for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) t.push(leg(kugel(0.021 * s, j === 1 ? '#ff5a4a' : '#fff4d6', { detail: 1 }), (i - 3) * k.b * 0.13, y + (0.16 - 0.055 * j) * s, k.t * 0.8 + 0.02 * s)); return G(c, ...t); });
acc('heldenbund', 'kopf', 'Goldenes Diadem mit Stern und Federbusch (junge Himmelshelden).', (c, o) => { const k = o.kopf, s = c.skala, y = k.mitte + k.h * 0.36, m = gold('#ffd04a'); return G(c, leg(kiste(k.b + 0.07 * s, 0.075 * s, k.t + 0.07 * s, GOLD, { rund: 0.025 * s, material: m }), 0, y, 0), leg(kiste(0.13 * s, 0.13 * s, 0.05 * s, '#57d8ff', { rund: 0.02 * s, leuchten: 0.7, leucht_farbe: '#57d8ff' }), 0, y + 0.03 * s, k.t / 2 + 0.05 * s, 0, 0, PI / 4), leg(kiste(0.08 * s, 0.3 * s, 0.08 * s, '#ff5a4a', { rund: 0.03 * s }), 0, oben(k) + 0.15 * s, -0.05 * s, -0.2)); });
acc('drittes_auge', 'gesicht', 'Leuchtendes drittes Auge senkrecht auf der Stirn (der Gott, der alles sieht).', undefined, { zeichne(x) { x.save(); x.translate(256, 92); x.fillStyle = '#fff6c8'; x.strokeStyle = '#7a3a00'; x.lineWidth = 9; x.beginPath(); x.moveTo(0, -56); x.quadraticCurveTo(38, 0, 0, 56); x.quadraticCurveTo(-38, 0, 0, -56); x.fill(); x.stroke(); x.fillStyle = '#ff7a1a'; x.beginPath(); x.ellipse(0, 0, 13, 22, 0, 0, 7); x.fill(); x.restore(); } });
acc('stirnmal', 'gesicht', 'Kleines goldenes Zeichen auf der Stirn (Sagenwesen).', undefined, { zeichne(x) { x.save(); x.translate(256, 96); x.fillStyle = '#ffd23f'; x.strokeStyle = '#8a4a00'; x.lineWidth = 7; x.beginPath(); x.moveTo(0, -40); x.quadraticCurveTo(26, -4, 0, 30); x.quadraticCurveTo(-26, -4, 0, -40); x.fill(); x.stroke(); x.restore(); } });
acc('schweinsgesicht', 'kopf', 'Schweineschnauze und große Schlappohren (Pigsy); Farbe: extra_farbe = Hautfarbe.', (c, o) => { const k = o.kopf, s = c.skala, f = o.farbe, t = [leg(kiste(0.24 * s, 0.16 * s, 0.13 * s, hellig(f, -0.07), { rund: 0.045 * s }), 0, k.mitte - 0.035 * s, k.t / 2 + 0.055 * s)]; for (const sx of [-1, 1]) { t.push(leg(kiste(0.045 * s, 0.065 * s, 0.02 * s, '#8a3f4a', { rund: 0.01 * s }), sx * 0.055 * s, k.mitte - 0.035 * s, k.t / 2 + 0.125 * s)); t.push(leg(kiste(0.24 * s, 0.34 * s, 0.05 * s, hellig(f, -0.05), { rund: 0.05 * s }), sx * (k.b / 2 + 0.05 * s), k.mitte + k.h * 0.3, 0.05 * s, 0.25, 0, sx * 0.62)); } return G(c, ...t); });
acc('feuerraeder', 'koerper', 'Zwei brennende Räder unter den Füßen (junger Himmelsheld).', (c, o) => { const m = o.masse, s = m.skala, t = []; for (const wo of ['bein_r', 'bein_l']) { const g = new c.THREE.Group(); g.add(leg(torus(0.16 * s, 0.042 * s, '#ffb02a', { leuchten: 1.1, leucht_farbe: '#ff7a1a' }), 0, 0, 0, 0, PI / 2)); for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * PI; g.add(leg(kiste(0.05 * s, 0.1 * s, 0.05 * s, i % 2 ? '#ff5a1a' : '#ffd23f', { rund: 0.01 * s, leuchten: 1, leucht_farbe: '#ff6a1a' }), 0, Math.cos(a) * 0.2 * s, Math.sin(a) * 0.2 * s, a)); } g.position.y = -m.bein.l - 0.2 * s; const h = new c.THREE.Group(); h.add(g); t.push(haengen(h, wo)); } return G(c, ...t); });
acc('sonnenkrone', 'kopf', 'Goldener Strahlenkranz hinter dem Kopf (Götter, Erleuchtete).', (c, o) => { const k = o.kopf, s = c.skala, t = [leg(torus(0.47 * s, 0.03 * s, '#ffd76a', { leuchten: 0.9, leucht_farbe: '#ffc23d' }), 0, 0, 0)]; for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 * PI, L = (i % 2 ? 0.13 : 0.2) * s; t.push(leg(kiste(0.035 * s, L, 0.025 * s, '#ffd76a', { leuchten: 0.9, leucht_farbe: '#ffc23d' }), Math.sin(a) * (0.5 * s + L / 2), Math.cos(a) * (0.5 * s + L / 2), 0, 0, 0, -a)); } const g = G(c, ...t); g.position.set(0, k.mitte + 0.03 * s, -k.t / 2 - 0.07 * s); return g; });
void gruppe;

// ---------------------------------------------------------------- Verkleidung des Donnerkönigs (094 Teil 1)
acc('falschbart', 'kopf', 'Falscher weißer Bart, verkehrt herum angeklebt (die Spitze steht nach oben über die Nase), mit Gummiband – die schlechteste Verkleidung der Welt.', (c, o) => {
  const k = o.kopf, s = k.h / 0.52, w = material('#ddd8cc', { rau: 1 }), t = [], y0 = k.mitte - 0.34 * k.h, z0 = k.t / 2 + 0.03 * s;
  for (const [x, y, r] of [[0, 0.02, 0.1], [-0.12, 0, 0.09], [0.12, 0, 0.09], [-0.065, 0.1, 0.085], [0.065, 0.1, 0.085], [0, 0.17, 0.066], [-0.19, 0.03, 0.065], [0.19, 0.03, 0.065], [0, 0.235, 0.042], [-0.09, -0.06, 0.06], [0.09, -0.06, 0.06]]) t.push(leg(kugel(r * s, '#ddd8cc', { material: w, detail: 1 }), x * s, y0 + y * s, z0 - r * 0.3 * s));
  for (const sx of [-1, 1]) t.push(leg(kiste(0.016 * s, 0.016 * s, k.t * 0.8, '#ff5a7a', { rau: 0.7 }), sx * (k.b / 2 + 0.009), y0 + 0.03 * s, 0.02 * s, sx * 0.12));
  const g = G(c, ...t); g.rotation.z = 0; return g;
});
acc('lumpenkapuze', 'kopf', 'Geflickte Kapuze (Farbe: extra_farbe), unter der goldene Kronenzacken hervorschauen – so versteckt sich ein König schlecht.', (c, o) => {
  const k = o.kopf, s = c.skala, f = o.farbe || '#7a6a55', y1 = oben(k), d = hellig(f, -0.18), t = [];
  t.push(leg(kiste(k.b + 0.16 * s, 0.1 * s, k.t + 0.16 * s, f, { rund: 0.05 * s, rau: 0.95 }), 0, y1 + 0.03 * s, -0.01 * s), leg(kiste(k.b + 0.17 * s, k.h * 1.06, 0.09 * s, f, { rund: 0.04 * s, rau: 0.95 }), 0, k.mitte, -k.t / 2 - 0.05 * s));
  for (const sx of [-1, 1]) t.push(leg(kiste(0.085 * s, k.h * 1.02, k.t + 0.08 * s, f, { rund: 0.035 * s, rau: 0.95 }), sx * (k.b / 2 + 0.05 * s), k.mitte, -0.02 * s));
  t.push(leg(kiste(0.13 * s, 0.13 * s, 0.02 * s, d, { rund: 0.02 * s }), k.b * 0.28, y1 + 0.03 * s, k.t / 2 + 0.075 * s, 0, 0, 0.3), leg(kiste(k.b + 0.3 * s, 0.13 * s, k.t + 0.28 * s, d, { rund: 0.06 * s, rau: 0.95 }), 0, k.mitte - k.h * 0.56, -0.02 * s));
  const m = material('#ffc93c', { metall: 0.45, rau: 0.3, leuchten: 0.55, leucht_farbe: '#ffb52a' });
  for (let i = -2; i <= 2; i++) t.push(leg(kiste(0.055 * s, (0.17 - Math.abs(i) * 0.02) * s, 0.055 * s, '#ffc93c', { rund: 0.012 * s, material: m }), i * k.b * 0.2, y1 + 0.13 * s, k.t * 0.3 - Math.abs(i) * 0.02, 0, 0, -i * 0.1));
  return G(c, ...t);
});
acc('fischflossen', 'kopf', 'Fisch-Soldat: große Rückenflosse auf dem Kopf, Kiemen-Flossen an den Wangen, runde Glupschaugen-Hügel (Farbe: extra_farbe).', (c, o) => {
  const k = o.kopf, s = c.skala, f = o.farbe, t = [], y = oben(k);
  for (let i = 0; i < 5; i++) t.push(leg(kiste(0.05 * s, (0.34 - Math.abs(i - 1.5) * 0.06) * s, 0.12 * s, i % 2 ? hellig(f, 0.16) : f, { rund: 0.02 * s }), 0, y + 0.12 * s, (0.2 - i * 0.115) * s, -0.35));
  for (const sx of [-1, 1]) { for (let i = 0; i < 3; i++) t.push(leg(kiste(0.22 * s, 0.1 * s, 0.035 * s, i % 2 ? hellig(f, 0.16) : f, { rund: 0.02 * s }), sx * (k.b / 2 + 0.09 * s), k.mitte + (i - 1) * 0.13 * s, -0.06 * s, 0, sx * 0.55, sx * (0.4 - 0.4 * i))); t.push(leg(kugel(0.085 * s, f, { ikosaeder: false }), sx * k.b * 0.27, y + 0.02 * s, k.t * 0.36)); }
  return G(c, ...t);
});
