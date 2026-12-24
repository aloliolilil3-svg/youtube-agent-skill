// Schauplätze der Geschichte 126 (Löffel-Schwert): waffensee (Steg im See vor der Stadt) und ranglistenarena. Eigene Entwürfe.
import { registriereOrt } from '../registry.js';
import { spot } from '../bibliothek/teile.js';
import { K, wuerfel, pick } from '../bibliothek/sagen.js';
const leuchtend = (ctx, l, h) => wuerfel(ctx, l, { rau: 0.3, rund: 0.05, leuchten: h, leucht_farbe: '#ffffff', schatten: false });
const haus = (L, W, r, x, y, z, b, h, f) => { L.push(K(b, h, b, x, y, z, f), K(b + 0.8, 0.7, b + 0.8, x, y + h, z, '#5a2f6a'), K(b * 0.7, 0.9, b * 0.7, x, y + h + 0.7, z, '#7a3f86'), K(b * 0.34, 0.8, b * 0.34, x, y + h + 1.6, z, '#9a54a6')); for (let i = 0; i < 2; i++) for (let j = 0; j < Math.floor(h / 1.7); j++) if (r() < 0.8) W.push(K(0.62, 0.8, 0.1, x + (i - 0.5) * b * 0.46, y + 0.7 + j * 1.6, z + b / 2 + 0.03, pick(r, ['#ffd98a', '#ffb45a', '#8af0ff']))); };
const turm = (L, W, x, y, z, b, h, f, dach) => { L.push(K(b, h, b, x, y, z, f), K(b + 0.9, 0.8, b + 0.9, x, y + h, z, f)); for (let i = 0; i < 4; i++) L.push(K((b + 0.6) * (1 - i * 0.24), 1.3, (b + 0.6) * (1 - i * 0.24), x, y + h + 0.8 + i * 1.3, z, dach)); for (let j = 1; j < h / 3; j++) W.push(K(0.7, 1.2, 0.1, x, y + j * 3 - 1, z + b / 2 + 0.04, '#ffe08a')); };
registriereOrt({
  name: 'waffensee', aliase: ['weapon_lake'], art: 'aussen', standard_licht: 'neonabend', schatten_radius: 20, kamera_grenzen: { min: [-12, -5.2, -12], max: [12, 20, 40] },
  beschreibung: 'Magischer See vor einer Stadt mit Schloss. Holzsteg in der Mitte (x ±1.5, z −3 bis 14, Boden y 0) mit leuchtenden Laternen, Seegrund bei y −6 (Mulde x ±13, z −34 bis 14), hinten Stadtmauer, bunte Häuser und das Königsschloss (0,0,−46). Ohne Requisit `seewasser` ist der See leer. Vorn ab z 14 Wiese.',
  parameter: {},
  spots: { steg: spot([0, 0, 4], 0, 'stehen', 'auf dem Steg'), stegende: spot([0, 0, -1.5], 180, 'stehen', 'Ende des Stegs'), ufer: spot([0, 0, 17], 0, 'stehen', 'Ufer vorn') },
  ansichten: { totale: { pos: [0.6, 5.5, 30], blick: [0, 4, -10], fov: 54, beschreibung: 'See, Steg, Stadt und Schloss' } },
  baue(ctx, o) {
    const { THREE, zufall: r } = ctx, g = new THREE.Group(), L = [], W = [], N = [];
    for (let x = -13; x <= 13; x += 2) for (let z = -33; z <= 13; z += 2) L.push(K(1.96, 1, 1.96, x, -7 + (Math.abs(x) > 11 ? 0.8 : 0) + r() * 0.35, z, pick(r, ['#4a4a7a', '#55527f', '#403f6c', '#5e5a88'])));
    for (let z = -33; z <= 13; z += 2) for (const s of [-1, 1]) for (let y = 0; y < 3; y++) L.push(K(2.2, 2.4, 1.98, s * (15.4 - y * 0.35 + r() * 0.3), -7 + y * 2.3, z, pick(r, ['#5a4f78', '#665a84', '#4e456c'])));
    for (let x = -15; x <= 15; x += 2) for (let y = 0; y < 3; y++) L.push(K(1.98, 2.4, 2.2, x, -7 + y * 2.3, -35.6 + r() * 0.3, pick(r, ['#5a4f78', '#665a84'])), K(1.98, 2.4, 2.2, x, -7 + y * 2.3, 15.4, pick(r, ['#5a4f78', '#665a84'])));
    for (const [x, z, h] of [[-8, -4, 1.6], [7, -9, 2.2], [-9, -20, 2.6], [9, 4, 1.4], [8, -26, 2], [-7, 8, 1.2]]) L.push(K(1.8, h, 1.6, x, -6, z, '#6e6a9a', r()), K(1, h * 0.7, 1.1, x + 1.1, -6, z + 0.5, '#7c78a8', r()));
    for (let i = 0; i < 26; i++) N.push(K(0.16, 0.5 + r() * 1.1, 0.16, (r() < 0.5 ? -1 : 1) * (8 + r() * 4), -6, -32 + r() * 44, pick(r, ['#3af0c8', '#5ab4ff', '#ff7ad8'])));
    for (let i = 0; i < 17; i++) { const z = -2.6 + i; L.push(K(3, 0.18, 0.94, 0, -0.18, z, pick(r, ['#a86a3c', '#b87646', '#9a5e34']), (r() - 0.5) * 0.02)); }
    for (let z = -2.6; z <= 13.6; z += 4) for (const s of [-1, 1]) { L.push(K(0.28, 7.4, 0.28, s * 1.55, -6, z, '#6e4426'), K(0.4, 0.12, 0.4, s * 1.55, 1.4, z, '#4a2c1a')); N.push(K(0.3, 0.36, 0.3, s * 1.55, 1.52, z, '#ffd36a')); L.push(K(0.42, 0.1, 0.42, s * 1.55, 1.88, z, '#4a2c1a')); }
    for (const s of [-1, 1]) for (let x = 16; x <= 30; x += 2) for (let z = -34; z <= 40; z += 2) L.push(K(1.98, 1, 1.98, s * (x + 0.6), -1 + (x > 22 ? 0.3 : 0), z, pick(r, ['#3f9a6a', '#48a874', '#378c60'])));
    for (let x = -15; x <= 15; x += 2) for (let z = 17; z <= 40; z += 2) L.push(K(1.98, 1, 1.98, x, -1.02, z, pick(r, ['#3f9a6a', '#48a874', '#378c60'])));
    for (let x = -31; x <= 31; x += 2) L.push(K(1.98, 1, 9, x, -1, -41, pick(r, ['#4a8a70', '#3f7f68'])));
    for (let x = -30; x <= 30; x += 2) { L.push(K(2, 3.4, 1.4, x, 0, -39, pick(r, ['#8a84b8', '#948ec2', '#807ab0'])), K(1, 0.8, 1.4, x, 3.4, -39, '#a29ccc')); }
    for (const x of [-22, -12, 12, 22]) turm(L, W, x, 0, -39, 3, 6, '#9a94c8', '#ff5a8a');
    for (let i = 0; i < 12; i++) { const x = -29 + i * 5.2; if (Math.abs(x) > 8) haus(L, W, r, x, 1.5, -46 - (i % 3) * 3, 3.4 + r(), 5 + r() * 4, pick(r, ['#e88a5a', '#5ab0d8', '#d86a9a', '#f0b04a', '#8a7ad8'])); }
    L.push(K(26, 6, 14, 0, 0, -56, '#6a64a0'), K(18, 5, 10, 0, 6, -56, '#7a74b4'), K(13, 11, 8, 0, 11, -56, '#b8b2e4'), K(14, 1, 9, 0, 22, -56, '#d8d2f8'));
    turm(L, W, -9, 11, -54, 4, 12, '#c4beee', '#ff5a8a'); turm(L, W, 9, 11, -54, 4, 12, '#c4beee', '#ff5a8a'); turm(L, W, 0, 22, -56, 5, 10, '#d0caf4', '#ffb83a');
    for (let i = -2; i <= 2; i++) W.push(K(1.2, 3, 0.1, i * 2.3, 14, -51.94, '#ffe08a')); W.push(K(3.4, 4.6, 0.1, 0, 6.2, -50.94, '#ffb45a'));
    g.add(wuerfel(ctx, L, { rau: 0.88, rund: 0.05 }), leuchtend(ctx, W, 0.45), leuchtend(ctx, N, 0.18)); return g;
  },
});
registriereOrt({
  name: 'ranglistenarena', aliase: ['rank_arena'], art: 'aussen', standard_licht: 'neonnacht', schatten_radius: 18, kamera_grenzen: { min: [-11.5, 0.12, -10], max: [11.5, 15, 34] },
  beschreibung: 'Runde Kampfarena mit vollen Rängen (frei x ±12, z −11 bis 34): heller Steinboden mit leuchtendem Ring um (0,0,0), Mauer mit Neonstreifen, Hunderte Klotz-Zuschauer, hinten Königsloge (Boden y 5, z −15.5, Platz für eine Figur bei (0,5.05,−14.6)), rote und violette Fahnen, vier Lichttürme.',
  parameter: {},
  spots: { mitte: spot([0, 0, 0], 0, 'stehen', 'Mitte'), links: spot([-3, 0, 0], 60, 'stehen', 'links'), rechts: spot([3, 0, 0], -60, 'stehen', 'rechts'), vorn: spot([0, 0, 8], 0, 'stehen', 'vorn'), loge: spot([0, 5.05, -14.6], 0, 'stehen', 'Königsloge') },
  ansichten: { totale: { pos: [0.6, 4.4, 28], blick: [0, 4, -8], fov: 54, beschreibung: 'Arena mit Königsloge' } },
  baue(ctx, o) {
    const { THREE, zufall: r } = ctx, g = new THREE.Group(), L = [], N = [], Kp = [], A = [], HA = ['#8a5a3a', '#e8b48a', '#5a3a28', '#f0c8a0', '#c88a5e'], KL = ['#ff5a7a', '#ffb83a', '#4ac8ff', '#7ae08a', '#b07aff', '#ff8ad0', '#f0f0ff'];
    for (let x = -14; x <= 14; x += 2) for (let z = -14; z <= 36; z += 2) { const d = Math.hypot(x, z); L.push(K(1.96, 1, 1.96, x, -1 - r() * 0.03, z, d < 2.4 ? '#ffd34d' : d < 6.4 ? pick(r, ['#c8b8f0', '#beaeea']) : pick(r, ['#8a80c4', '#7f76ba', '#958bcc']))); }
    for (let i = 0; i < 40; i++) { const w = (i / 40) * 2 * Math.PI; N.push(K(0.72, 0.05, 0.16, 5.4 * Math.sin(w), 0.0, 5.4 * Math.cos(w), '#5ff0ff', w)); }
    const reihe = (f) => { for (let s = 0; s < 6; s++) f(s, 1.9 + s * 1.15); };
    const kopf = (x, y, z, ry) => { if (r() < 0.12) return; const h = 0.62 + r() * 0.2; Kp.push(K(0.72, h, 0.5, x, y, z, pick(r, KL), ry), K(0.54, 0.52, 0.5, x, y + h, z, pick(r, HA), ry), K(0.58, 0.2, 0.54, x, y + h + 0.46, z, pick(r, ['#2a1a14', '#6a3a1a', '#f0c050', '#1a1a2a']), ry)); if (r() < 0.3) Kp.push(K(0.16, 0.7, 0.16, x + 0.4, y + h, z + 0.1, pick(r, HA), ry)); };
    for (const s of [-1, 1]) { for (let z = -14; z <= 34; z += 2) { L.push(K(1, 1.9, 1.98, s * 13, 0, z, pick(r, ['#5a4f9a', '#645aa6']))); N.push(K(0.1, 0.16, 1.9, s * 12.46, 1.4, z, z % 4 ? '#ff5ac8' : '#5ff0ff')); } reihe((i, y) => { L.push(K(1.4, y, 50, s * (14.2 + i * 1.4), 0, 10, i % 2 ? '#4a4284' : '#544b92')); for (let z = -13; z <= 33; z += 1.05) kopf(s * (14.2 + i * 1.4), y, z + r() * 0.2, -s * PI2); }); }
    for (let x = -12; x <= 12; x += 2) { L.push(K(1.98, 1.9, 1, x, 0, -13, pick(r, ['#5a4f9a', '#645aa6']))); N.push(K(1.9, 0.16, 0.1, x, 1.4, -12.46, x % 4 ? '#ff5ac8' : '#5ff0ff')); }
    reihe((i, y) => { L.push(K(27, y, 1.4, 0, 0, -14.2 - i * 1.4, i % 2 ? '#4a4284' : '#544b92')); for (let x = -12.6; x <= 12.6; x += 1.05) if (Math.abs(x) > 3.4) kopf(x + r() * 0.2, y, -14.2 - i * 1.4, 0); });
    L.push(K(6.4, 5, 5, 0, 0, -16, '#c8a04a'), K(6.8, 0.4, 5.2, 0, 4.7, -16, '#ffd34d'), K(0.5, 6, 0.5, -2.9, 5, -14.2, '#ffd34d'), K(0.5, 6, 0.5, 2.9, 5, -14.2, '#ffd34d'), K(7.4, 0.7, 5.4, 0, 11, -16, '#d8304a'), K(5, 0.8, 4, 0, 11.7, -16, '#e8485e'), K(2, 0.8, 2, 0, 12.5, -16, '#ffd34d'), K(5.6, 6, 0.3, 0, 5, -18, '#8a1f3a'), K(1.5, 3.2, 0.4, 0, 5, -17.4, '#ffd34d'));
    for (const x of [-9, -5.6, 5.6, 9]) { A.push(K(1.5, 3.8, 0.12, x, 9.4, -21.6, x < -6 || x > 6 ? '#ff3a6a' : '#a45aff')); N.push(K(0.5, 0.5, 0.14, x, 11.4, -21.5, '#ffe08a')); L.push(K(0.16, 5, 0.16, x - 0.9, 8.6, -21.7, '#d8d2f8')); }
    for (const [x, z] of [[-13.4, -13], [13.4, -13], [-13.4, 12], [13.4, 12]]) { L.push(K(1.5, 11, 1.5, x, 0, z, '#3f3870'), K(2.2, 0.6, 2.2, x, 11, z, '#6a62b0')); N.push(K(1.5, 1.3, 1.5, x, 11.6, z, '#fff0b8')); }
    g.add(wuerfel(ctx, L, { rau: 0.85, rund: 0.05 }), wuerfel(ctx, Kp, { rau: 0.9, rund: 0.1, schatten: false }), wuerfel(ctx, A, { rau: 0.8, rund: 0.05 }), leuchtend(ctx, N, 0.7)); return g;
  },
});
const PI2 = Math.PI / 2;
