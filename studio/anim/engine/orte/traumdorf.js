// Schauplätze der Geschichte 128 (Don't Let Grandpa Fall Asleep): traumdorf, letzter_huegel, opazimmer. Eigene Entwürfe.
import { registriereOrt } from '../registry.js';
import { spot } from '../bibliothek/teile.js';
import { K, wuerfel, pick } from '../bibliothek/sagen.js';
const NACHT = { rau: 0.3, rund: 0.05, leuchten: 0.7, leucht_farbe: '#ffd890', schatten: false };
const FARBEN = ['#e8a87c', '#c8d8a0', '#8ab8d8', '#d88aa8', '#e8cf8a', '#a89ad8'], DACH = ['#b8483a', '#4a6a8a', '#8a4a6a', '#3a7a6a'];
const haus = (L, N, r, x, z, s, n) => { // s = Straßenseite (−1 links, 1 rechts), Front zeigt zur Straße
  const f = FARBEN[n % 6], d = DACH[n % 4], h = 3.6 + (n % 3) * 0.8, b = 4.4; L.push(K(4, h, b, x, 0, z, f), K(4.2, 0.3, b + 0.2, x, 0, z, '#8a7a6a')); for (let i = 0; i < 4; i++) L.push(K(4.6 - i * 1.15, 0.6, b + 0.4, x, h + i * 0.6, z, d)); L.push(K(0.6, 1.3, 0.6, x + s * 0.6, h + 1.2, z - 1, '#9a5a4a'));
  const fx = x - s * 2.03; L.push(K(0.12, 1.9, 1.0, fx, 0.1, z, '#6a3a2a')); for (const q of [-1.45, 1.45]) { N.push(K(0.1, 1.0, 0.85, fx, 1.2, z + q, '#ffdc8a')); L.push(K(0.16, 0.12, 1.05, fx, 1.1, z + q, '#fff3df')); } N.push(K(0.1, 0.7, 0.7, fx, h - 1.0, z, '#ffdc8a'));
};
registriereOrt({
  name: 'traumdorf', aliase: ['dream_town'], art: 'aussen', standard_licht: 'goldene_stunde_hell', schatten_radius: 20, kamera_grenzen: { min: [-5.4, 0.12, -10], max: [5.4, 16, 26] },
  beschreibung: 'Gemütliche alte Dorfstraße (Boden y 0, x ±5, z 16 bis −44) mit bunten Häusern links und rechts, Laternen und dem Hügel mit dem großen Baum ganz hinten (z −46). fahrt (m/s) = Häuser und Pflaster ziehen nach hinten weg (Flucht auf dem Fahrrad, Blick zur Kamera). risse = leuchtend weiße Risse in der Straße.',
  parameter: { fahrt: { typ: 'zahl', min: 0, max: 20, standard: 0, beschreibung: 'Tempo der vorbeiziehenden Häuser' }, risse: { typ: 'bool', standard: false, beschreibung: 'weiße Risse' } },
  spots: { mitte: spot([0, 0, 3], 0, 'stehen', 'Mitte der Straße') }, ansichten: { totale: { pos: [0.5, 3.0, 17], blick: [0, 2.6, -8], fov: 54, beschreibung: 'Straße mit Hügel' } },
  baue(ctx, o) {
    const { THREE, zufall: r } = ctx, g = new THREE.Group(), fahrt = o.fahrt ?? 0, LEN = 60, teile = [];
    for (let k = 0; k < (fahrt ? 2 : 1); k++) { const t = new THREE.Group(), L = [], N = []; for (let i = 0; i < 10; i++) { const z = 13 - i * 6; haus(L, N, r, -7.4, z, -1, i * 2); haus(L, N, r, 7.4, z - 2, 1, i * 2 + 1); if (i % 2 === 0) for (const s of [-1, 1]) { L.push(K(0.16, 2.8, 0.16, s * 4.6, 0, z - 3, '#3a3a4a')); N.push(K(0.44, 0.5, 0.44, s * 4.6, 2.8, z - 3, '#ffe6a0')); L.push(K(0.6, 0.14, 0.6, s * 4.6, 3.3, z - 3, '#3a3a4a')); } }
      for (let x = -5; x <= 5; x += 1) for (let z = 16; z > -44; z -= 1) L.push(K(0.97, 0.4, 0.97, x, -0.4 - r() * 0.03, z, Math.abs(x) >= 4 ? pick(r, ['#c8b89a', '#c0b090']) : pick(r, ['#a8949a', '#9e8a92', '#b29ea2'])));
      t.add(wuerfel(ctx, L, { rau: 0.9, rund: 0.05 }), wuerfel(ctx, N, NACHT)); g.add(t); teile.push(t); }
    const H = []; for (let i = 0; i < 6; i++) H.push(K(26 - i * 4, 1.2, 14 - i * 2, 0, -0.4 + i * 1.1, -54, pick(r, ['#5a9a5a', '#64a462']))); for (let i = 0; i < 9; i++) H.push(K(1.2, 1, 1.2, 0, 6 + i * 0.6, -54, '#6a4630')); for (let i = 0; i < 40; i++) { const a = r() * 6.3, q = r() * 4; H.push(K(2.4, 2, 2.4, Math.cos(a) * q, 11 + r() * 4, -54 + Math.sin(a) * q * 0.6, pick(r, ['#4a9a4a', '#58a84e', '#3f8c48']))); }
    for (const s of [-1, 1]) for (let z = 16; z > -56; z -= 4) H.push(K(12, 1, 3.98, s * 15.4, -1.05, z, '#6aa85a')); g.add(wuerfel(ctx, H, { rau: 0.9, rund: 0.06 }));
    if (o.risse) { const M = new THREE.MeshBasicMaterial({ color: '#ffffff' }); let x = 0; for (let i = 0; i < 26; i++) { const nx = Math.max(-2.6, Math.min(2.6, x + (r() - 0.5) * 2.2)), z = -14 + i, m = new THREE.Mesh(new THREE.BoxGeometry(0.16 + 0.2 * r(), 0.03, Math.hypot(nx - x, 1) + 0.12), M); m.position.set((x + nx) / 2, 0.02, z + 0.5); m.rotation.y = Math.atan2(nx - x, 1); g.add(m); if (i % 3 === 0) { const q = m.clone(); q.rotation.y += r() < 0.5 ? 1.1 : -1.1; q.position.x += r() - 0.5; g.add(q); } x = nx; } }
    if (fahrt) { g.userData.animiere = (t) => { teile.forEach((q, i) => { q.position.z = -((t * fahrt) % LEN) + i * LEN; }); }; g.userData.animiere(0); }
    return g;
  },
});
registriereOrt({
  name: 'letzter_huegel', aliase: ['last_hill'], art: 'aussen', standard_licht: 'goldene_stunde_hell', schatten_radius: 16, kamera_grenzen: { min: [-9, 0.12, -7], max: [9, 14, 26] },
  beschreibung: 'Runder grüner Hügel mit dem großen Baum (Baum bei (2.4,0,−2.4), Schaukel, Kuppe y 0, x ±5, z −4 bis 6) mitten im weißen Nichts: nur Weiß ringsum, am Rand zerfällt der Boden in schwebende Würfel. dorf = statt des Nichts liegt das warme Dorf unten im Tal.',
  parameter: { dorf: { typ: 'bool', standard: false, beschreibung: 'Dorf im Tal statt Nichts' }, rest: { typ: 'zahl', min: 0.3, max: 1, standard: 1, beschreibung: 'wie viel vom Hügel noch da ist' } },
  spots: { mitte: spot([0, 0, 3], 0, 'stehen', 'auf der Kuppe') }, ansichten: { totale: { pos: [0.5, 3.2, 17], blick: [0.4, 2.4, 0], fov: 54, beschreibung: 'Hügel und Baum' } },
  baue(ctx, o) {
    const { THREE, zufall: r } = ctx, g = new THREE.Group(), L = [], S = [], R = 6.4 * (o.rest ?? 1);
    for (let x = -13; x <= 13; x++) for (let z = -13; z <= 13; z++) { const d = Math.hypot(x, z - 1), w = r(); if (o.dorf) { const y = d < 6.5 ? 0 : -(d - 6.5) * 0.7; L.push(K(0.98, 3, 0.98, x, y - 3 - w * 0.05, z, pick(r, ['#6ab05a', '#62a854', '#74ba62']))); } else if (d < R - 0.6 + w * 1.2) L.push(K(0.98, 1.4 + w, 0.98, x, -1.4 - w - w * 0.03, z, pick(r, ['#6ab05a', '#62a854', '#74ba62']))); else if (d < R + 3.4 && w > 0.62) S.push([x, -0.6 - r() * 2.4, z, 0.35 + r() * 0.4, r()]); }
    L.push(K(1.3, 5.2, 1.2, 2.6, 0, -2.4, '#7a5236'), K(1.9, 0.5, 1.8, 2.6, 0, -2.4, '#6a4630'), K(4.4, 0.5, 0.5, 0.9, 4.0, -2.4, '#7a5236')); for (let i = 0; i < 90; i++) { const a = r() * 6.3, q = 0.6 + r() * 2.9; L.push(K(1.3, 1.1, 1.3, 2.0 + Math.cos(a) * q * 1.2, 4.7 + r() * 2.9, -2.6 + Math.sin(a) * q * 0.8, pick(r, ['#4fae4a', '#5cbc54', '#429c44', '#e88a5a']))); }
    for (const s of [-0.4, 0.4]) L.push(K(0.06, 2.9, 0.06, -0.6 + s, 1.1, -2.4, '#e8d8b0')); L.push(K(1.0, 0.12, 0.42, -0.6, 1.0, -2.4, '#c8402e')); for (let i = 0; i < 26; i++) { const x = -5 + r() * 10, z = -2 + r() * 7; if (Math.abs(x) < 1.4 || Math.hypot(x, z - 1) > R - 1) continue; L.push(K(0.08, 0.3, 0.08, x, 0, z, '#3f8c48'), K(0.2, 0.16, 0.2, x, 0.3, z, pick(r, ['#ffd84a', '#ff8ab0', '#ffffff']))); }
    if (o.dorf) { const N = []; for (let i = 0; i < 26; i++) { const x = -26 + (i % 9) * 6.4 + r() * 2, z = -20 - Math.floor(i / 9) * 8, h = 2.4 + r() * 1.4, f = pick(r, FARBEN), d = pick(r, DACH); L.push(K(3.6, h, 3.4, x, -5, z, f)); for (let j = 0; j < 3; j++) L.push(K(4 - j * 1.3, 0.7, 3.8, x, -5 + h + j * 0.7, z, d)); for (const q of [-0.9, 0.9]) N.push(K(0.7, 0.8, 0.1, x + q, -4, z + 1.74, '#ffe08a')); } for (let x = -40; x <= 40; x += 4) for (let z = -14; z >= -46; z -= 4) L.push(K(3.98, 1, 3.98, x, -6, z, pick(r, ['#7ab864', '#70ae5c']))); g.add(wuerfel(ctx, N, NACHT)); }
    g.add(wuerfel(ctx, L, { rau: 0.9, rund: 0.05 }));
    if (!o.dorf) { const w = new THREE.Mesh(new THREE.SphereGeometry(70, 24, 16), new THREE.MeshBasicMaterial({ color: '#f4f2fa', side: 1, fog: false })); w.castShadow = w.receiveShadow = false; g.add(w); const f = S.map(([x, y, z, s, q]) => { const m = ctx.bau.kiste(s, s, s, q > 0.5 ? '#6ab05a' : '#a07a5a', { rund: 0.04 }); g.add(m); return [m, x, y, z, q]; }); g.userData.animiere = (t) => f.forEach(([m, x, y, z, q]) => { m.position.set(x, y + 0.3 * Math.sin(t * (0.8 + q) + q * 6), z); m.rotation.set(t * q * 0.6, t * 0.4, 0); }); g.userData.animiere(0); }
    return g;
  },
});
registriereOrt({
  name: 'opazimmer', aliase: ['grandpa_bedroom'], art: 'innen', standard_licht: 'innen_gemuetlich', schatten_radius: 8, kamera_grenzen: { min: [-2.8, 0.2, -2.0], max: [2.8, 3.1, 4.6] },
  beschreibung: 'Kleines gemütliches Schlafzimmer eines alten Mannes (Rückwand z −2.4, x ±3.2). Großes Bett mittig, Kopfteil an der Rückwand, Blick zur Kamera: Matratze y 0.75, Sitzplatz `bett` (0,0.75,−1.3), Decke bis z 1.0. Nachttisch rechts (1.65,0.8,−1.7), an der Wand gemalte Bilder: Dorf, Hügel mit Baum, Hund. Fenster links mit Morgenhimmel.',
  parameter: { decke: { typ: 'farbe', standard: '#4a7ab0', beschreibung: 'Bettdecke' } },
  spots: { bett: spot([0, 0.75, -1.3], 0, 'stehen', 'im Bett'), daneben: spot([1.7, 0, 0.6], -60, 'stehen', 'neben dem Bett') }, ansichten: { totale: { pos: [0.2, 1.9, 4.4], blick: [0, 1.2, -1.4], fov: 52, beschreibung: 'Bett von vorn' } },
  baue(ctx, o) {
    const { THREE, zufall: r } = ctx, g = new THREE.Group(), L = [], N = []; for (let x = -3; x <= 3; x += 0.5) L.push(K(0.49, 0.2, 7.4, x, -0.2, 1.2, pick(r, ['#8a5e40', '#845838', '#906446']))); for (let i = 0; i < 16; i++) L.push(K(0.41, 3.6, 0.2, -3.1 + i * 0.413, 0, -2.5, i % 2 ? '#d8b890' : '#cfae86')); for (const s of [-1, 1]) L.push(K(0.2, 3.6, 7.4, s * 3.25, 0, 1.2, '#c8a67e')); L.push(K(6.6, 0.2, 7.4, 0, 3.6, 1.2, '#efe2cc'), K(6.4, 0.24, 0.1, 0, 0, -2.36, '#6a4430'));
    L.push(K(2.3, 0.45, 3.3, 0, 0, -0.75, '#7a4a30'), K(2.2, 0.3, 3.2, 0, 0.45, -0.75, '#f4ecdc'), K(2.4, 1.5, 0.16, 0, 0, -2.28, '#7a4a30'), K(2.4, 0.8, 0.16, 0, 0, 0.98, '#7a4a30'), K(1.5, 0.5, 0.3, 0, 0.75, -2.0, '#fffaf0')); for (let i = 0; i < 6; i++) L.push(K(2.36, 0.16, 0.36, 0, 0.72, -0.86 + i * 0.35, i % 2 ? o.decke : '#e8c86a')); for (const s of [-1, 1]) L.push(K(0.08, 0.5, 2.0, s * 1.18, 0.32, 0.05, o.decke));
    L.push(K(0.8, 0.8, 0.7, 1.65, 0, -1.85, '#6a4430'), K(0.7, 0.06, 0.6, 1.65, 0.8, -1.85, '#7a5238'), K(0.8, 0.8, 0.7, -1.65, 0, -1.85, '#6a4430'), K(0.14, 0.4, 0.14, -1.65, 0.8, -1.85, '#c8a24a')); N.push(K(0.5, 0.4, 0.5, -1.65, 1.15, -1.85, '#ffe2a0')); L.push(K(1.5, 0.1, 1.0, 0, 0.0, 2.4, '#b8483a'));
    N.push(K(1.1, 1.3, 0.06, -2.35, 1.3, -2.39, '#ffd0a0')); L.push(K(1.3, 0.1, 0.14, -2.35, 1.2, -2.34, '#fff6e6'), K(1.3, 0.1, 0.14, -2.35, 2.6, -2.34, '#fff6e6'), K(0.08, 1.3, 0.1, -2.35, 1.3, -2.33, '#fff6e6'));
    g.add(wuerfel(ctx, L, { rau: 0.88, rund: 0.05 }), wuerfel(ctx, N, NACHT)); const bild = (key, x, y, b, h, mal) => { const t = ctx.bau.canvasTextur(key, 320, 240, mal), rm = ctx.bau.kiste(b + 0.12, h + 0.12, 0.05, '#8a5a34', { rund: 0.02 }), m = new THREE.Mesh(new THREE.PlaneGeometry(b, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 })); rm.position.set(x, y, -2.36); m.position.set(x, y, -2.32); g.add(rm, m); }, rc = (c, f, x, y, b, h) => { c.fillStyle = f; c.fillRect(x, y, b, h); };
    bild('opa_dorf', -0.75, 2.55, 1.15, 0.85, (c) => { rc(c, '#ffd8a0', 0, 0, 320, 240); rc(c, '#a8949a', 0, 180, 320, 60); [['#e8a87c', '#b8483a', 14], ['#8ab8d8', '#4a6a8a', 92], ['#e8cf8a', '#8a4a6a', 170], ['#c8d8a0', '#3a7a6a', 246]].forEach(([f, d, x]) => { rc(c, f, x, 110, 62, 80); rc(c, d, x - 4, 88, 70, 24); rc(c, d, x + 12, 70, 38, 20); rc(c, '#6a3a2a', x + 24, 150, 16, 40); }); });
    bild('opa_huegel', 0.62, 2.6, 1.0, 0.75, (c) => { rc(c, '#ffe2b8', 0, 0, 320, 240); rc(c, '#6ab05a', 0, 180, 320, 60); rc(c, '#6ab05a', 60, 155, 200, 40); rc(c, '#7a5236', 176, 90, 22, 80); rc(c, '#4fae4a', 120, 30, 130, 70); rc(c, '#f0c8a0', 92, 112, 24, 22); rc(c, '#3a9a6a', 90, 134, 28, 26); });
    bild('opa_hund', 1.75, 2.3, 0.7, 0.55, (c) => { rc(c, '#c8e0f0', 0, 0, 320, 240); rc(c, '#c08a52', 70, 100, 140, 70); rc(c, '#c08a52', 190, 60, 70, 64); rc(c, '#fff0d8', 240, 90, 30, 30); rc(c, '#1a1214', 222, 80, 12, 12); rc(c, '#c08a52', 84, 160, 20, 46); rc(c, '#c08a52', 180, 160, 20, 46); });
    return g;
  },
});
