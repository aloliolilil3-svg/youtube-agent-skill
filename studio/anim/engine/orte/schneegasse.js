// Schauplätze der Geschichte 119: schneegasse (Straße im Winterstädtchen / Hauswand mit Mias Fenster) und wolkenbackstube. Eigene Entwürfe.
import { registriereOrt, registriereLicht, hole } from '../registry.js';
import { spot, keineVerdeckung } from '../bibliothek/teile.js';
import { K, wuerfel, PI, pick, wolkenmeer } from '../bibliothek/sagen.js';
import { hellig } from '../farben.js';
const licht = (name, beschreibung, werte) => { if (!hole('licht', name)) registriereLicht({ name, beschreibung, werte: { fenster_himmel: werte.himmel_horizont, vignette: 0.3, kontrast: 1.08, lampen: 1, sonne_glanz: 0, ...werte } }); };
licht('frostnacht', 'Die Nacht von Black Frost: schwarzblauer Himmel, kaltes Mondlicht, Gesichter gut lesbar.', { himmel_oben: '#070d28', himmel_horizont: '#26406e', himmel_unten: '#141f42', sonne_farbe: '#d4e4ff', sonne_staerke: 2.3, sonne_hoehe: 46, sonne_richtung: 30, hemi_himmel: '#a8c4f4', hemi_boden: '#54689a', hemi_staerke: 1.05, fuell_farbe: '#ffd0a0', fuell_staerke: 0.95, nebel_farbe: '#1a2c54', nebel_nah: 22, nebel_fern: 90, belichtung: 0.96, bloom_staerke: 0.36, bloom_schwelle: 0.88, saettigung: 1.12, waerme: -0.02 });
licht('zimtnacht', 'Zimtschnee: tiefblaue Nacht mit warmem Goldlicht, gemütlich und zauberhaft.', { himmel_oben: '#1a1f56', himmel_horizont: '#a8628a', himmel_unten: '#5a4a80', sonne_farbe: '#ffdcae', sonne_staerke: 2.1, sonne_hoehe: 42, sonne_richtung: 26, hemi_himmel: '#c4bcf0', hemi_boden: '#a07a78', hemi_staerke: 0.95, fuell_farbe: '#ffc48a', fuell_staerke: 0.7, nebel_farbe: '#5a4a7a', nebel_nah: 26, nebel_fern: 110, belichtung: 0.96, bloom_staerke: 0.36, bloom_schwelle: 0.9, saettigung: 1.14, waerme: 0.05 });
licht('backhimmel', 'Über den Wolken: violettblauer Sternenhimmel, warmes Ofenlicht, weiche Schatten.', { himmel_oben: '#141a52', himmel_horizont: '#6a6ac8', himmel_unten: '#4a4a9a', sonne_farbe: '#fff0d8', sonne_staerke: 2.1, sonne_hoehe: 48, sonne_richtung: 28, hemi_himmel: '#c8d0ff', hemi_boden: '#8a84c0', hemi_staerke: 0.85, fuell_farbe: '#ffc894', fuell_staerke: 0.6, nebel_farbe: '#5a5ab4', nebel_nah: 40, nebel_fern: 150, belichtung: 0.93, bloom_staerke: 0.3, bloom_schwelle: 0.92, saettigung: 1.14, waerme: 0.02 });
licht('backerinnerung', 'Erinnerung in der Wolken-Backstube: warmes Bernstein, wenig Farbe, Gesichter klar.', { himmel_oben: '#8a6a4a', himmel_horizont: '#e0b888', himmel_unten: '#b89468', sonne_farbe: '#ffe0b0', sonne_staerke: 1.5, sonne_hoehe: 46, sonne_richtung: 28, hemi_himmel: '#e8d0b0', hemi_boden: '#a08060', hemi_staerke: 0.6, fuell_farbe: '#ffd0a0', fuell_staerke: 0.4, nebel_farbe: '#c8a47c', nebel_nah: 40, nebel_fern: 150, belichtung: 0.8, bloom_staerke: 0.2, bloom_schwelle: 0.95, saettigung: 0.72, waerme: 0.08, vignette: 0.42 });
licht('mitternachtszimmer', 'Kinderzimmer um Mitternacht: kleine Lampe an, Fenster schwarzblau, Gesichter gut lesbar.', { himmel_oben: '#0a1030', himmel_horizont: '#16224e', himmel_unten: '#0e1636', fenster_himmel: '#101a44', sonne_farbe: '#ffd8a8', sonne_staerke: 1.5, sonne_hoehe: 42, sonne_richtung: 24, hemi_himmel: '#b0b8e8', hemi_boden: '#8a7088', hemi_staerke: 0.75, fuell_farbe: '#ffc898', fuell_staerke: 0.65, nebel_farbe: '#1a2450', nebel_nah: 40, nebel_fern: 120, belichtung: 0.86, bloom_staerke: 0.25, bloom_schwelle: 0.92, saettigung: 1.08, waerme: 0.03, vignette: 0.42 });
const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung }), B = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung });
const mond = (THREE, g, x, y, z, s) => { const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, 0.4), new THREE.MeshBasicMaterial({ color: '#f4f2ff', fog: false })); m.position.set(x, y, z); m.rotation.z = 0.2; g.add(m); };
const sterne = (ctx, g, n, z, y0 = 14) => { const r = ctx.zufall, L = []; for (let i = 0; i < n; i++) { const s = 0.14 + r() * 0.2; L.push(K(s, s, 0.1, (r() - 0.5) * 120, y0 + r() * 46, z, '#ffffff')); } const q = wuerfel(ctx, L, { rund: 0.02, leuchten: 1.3, frei: true, schatten: false }); q.traverse?.((m) => { if (m.material) { m.material = m.material.clone(); m.material.fog = false; } }); g.add(q); };
registriereOrt({
  name: 'schneegasse', aliase: ['winter_lane'], art: 'aussen', standard_licht: 'frostnacht', schatten_radius: 14, kamera_grenzen: { min: [-9, 0.15, -20], max: [9, 26, 34] },
  beschreibung: 'Gasse im Winterstädtchen, Blick nach hinten: bunte Häuser links und rechts (x ±3.4 bis ±8), in der Mitte 6 m frei, hinten Holzbrücke (z −17) und Tannenwald am Hügel. ansicht wand = große Hauswand mit offenem Fenster im 4. Stock (Fensterbrett y 9.0, x 1.3, z 0). dunkel = von hinten nach vorn eingefroren und finster. schnee = 0 kahl, 1 dick verschneit. Omas Haus ist das vorderste rechts (oma = Licht an).',
  parameter: { ansicht: { typ: 'wahl', werte: ['gasse', 'wand'], standard: 'gasse', beschreibung: 'Straße oder Hauswand' }, dunkel: Z(0, 1, 0, 'wie weit die Finsternis gekommen ist'), schnee: Z(0, 1, 0, 'Schneedecke'), oma: B(true, 'Licht bei Oma'), licht: Z(0, 1, 1, 'Lichter in den Fenstern') },
  spots: { mitte: spot([0, 0, 3], 0, 'stehen', 'Straßenmitte'), vorn: spot([0, 0, 7], 0, 'stehen', 'vorn'), hinten: spot([0, 0, -9], 0, 'stehen', 'hinten'), fenster: spot([1.3, 9.0, 0.1], 0, 'schweben', 'im Fenster (nur ansicht wand)', 9.0) },
  ansichten: { totale: { pos: [0.3, 3.0, 17], blick: [0, 3.4, -8], fov: 52, beschreibung: 'Gasse mit Häusern' } },
  baue(ctx, o) {
    const { THREE, zufall: r } = ctx, g = new THREE.Group(), L = [], S = [], F = [], E = [], weg = ['#8a8494', '#7e788a', '#968fa0'], frost = '#1c2848', w = o.schnee, ab = -24 + 34 * o.dunkel, tot = (z) => o.dunkel > 0.01 && z < ab, C = (f, z) => tot(z) ? '#' + new THREE.Color(f).lerp(new THREE.Color(frost), 0.82).getHexString() : f;
    for (let x = -21; x <= 21; x += 1.5) for (let z = -26; z <= 34; z += 1.5) { const str = Math.abs(x) < 3.2; L.push(K(1.47, 1, 1.47, x, -1 - r() * 0.03, z, C(w > 0.5 ? pick(r, ['#f2f6ff', '#e8eefc', '#fafcff']) : str ? pick(r, weg) : pick(r, ['#7d8a6a', '#748062', '#868f70']), z))); }
    if (w > 0.05) for (let i = 0; i < 34 * w; i++) { const s = i % 2 ? 1 : -1; S.push(K(0.8 + r(), (0.2 + r() * 0.5) * w, 0.8 + r(), s * (2.7 + r() * 0.6), 0, -14 + r() * 28, C('#f8faff', -14 + i), r() * 60)); }
    if (o.ansicht === 'wand') {
      const f = '#c9705a'; for (let y = 0; y < 14; y += 1) for (let x = -7; x <= 7; x += 1) { const loch = x >= 0.5 && x <= 2.1 && y >= 9 && y < 11; if (!loch) L.push(K(1.01, 1.01, 1, x + 0.3 * 0, y, -1.0, hellig(f, (r() - 0.5) * 0.05))); }
      L.push(K(1.0, 0.0001 + 1.01, 1, 1, 8, -1.0, f), K(2.5, 0.2, 0.7, 1.45, 8.86, -0.35, '#f4ead8'), K(2.5, 0.2, 0.3, 1.45, 11.0, -0.42, '#f4ead8'), K(0.2, 2.2, 0.3, 0.3, 8.95, -0.42, '#f4ead8'), K(0.2, 2.2, 0.3, 2.6, 8.95, -0.42, '#f4ead8')); F.push(K(2.4, 2.3, 0.1, 1.45, 8.9, -1.9, '#ffcf8a'));
      for (const [x, y] of [[-3.5, 9], [-3.5, 5], [1.45, 5], [5.2, 9], [5.2, 5], [-3.5, 1], [5.2, 1]]) { L.push(K(1.9, 0.18, 0.3, x, y - 0.14, -0.42, '#f4ead8'), K(1.9, 0.18, 0.3, x, y + 1.9, -0.42, '#f4ead8')); E.push(K(1.6, 1.9, 0.12, x, y, -0.48, '#2c3a62')); L.push(K(0.1, 1.9, 0.14, x, y, -0.44, '#f4ead8')); }
      for (let x = -7; x <= 7; x += 1) L.push(K(1.02, 0.5, 1.8, x, 14, -0.7, '#5a3a4a'));
    } else {
      const farben = ['#d9705a', '#e0a04a', '#5a9aa8', '#9a72b8', '#7aaa6a', '#d9829a'];
      for (const s of [-1, 1]) for (let i = 0; i < 5; i++) {
        const z = 5 - i * 5.0, h = 5.2 + ((i * 3 + (s > 0 ? 1 : 0)) % 3) * 1.1, x = s * 5.9, om = s > 0 && i === 0, f = C(om ? '#e8c06a' : farben[(i + (s > 0 ? 3 : 0)) % 6], z), da = C('#5a3a52', z), tr = C('#f4ead8', z), an = om ? o.oma : !tot(z) && o.licht > (i * 2 + (s > 0 ? 1 : 0)) / 10;
        L.push(K(4.6, h, 4.6, x, 0, z, f), K(4.9, 0.25, 4.9, x, h, z, tr)); for (let j = 0; j < 4; j++) { L.push(K(4.8 - j * 1.2, 0.62, 4.8, x, h + 0.25 + j * 0.62, z, hellig(da, j * 0.03))); if (w > 0.2) S.push(K(4.9 - j * 1.2, 0.2 * w, 4.9, x, h + 0.87 + j * 0.62, z, C('#ffffff', z))); }
        L.push(K(0.7, 1.4, 0.7, x + s * 0.9, h + 1.4, z + 0.8, C('#a85a4a', z)));
        const fe = (px, py, pz, qx, qz) => { (an ? F : E).push(K(qx, 1.25, qz, px, py, pz, an ? '#ffd08a' : tot(z) ? '#0e1730' : '#33406a')); L.push(K(qx > 0.2 ? qx + 0.24 : 0.16, 0.14, qz > 0.2 ? qz + 0.24 : 0.16, px, py - 0.14, pz, tr), K(qx > 0.2 ? qx + 0.24 : 0.16, 0.14, qz > 0.2 ? qz + 0.24 : 0.16, px, py + 1.25, pz, tr)); };
        for (const y of [1.3, 3.5]) { for (const q of [-1.2, 1.2]) fe(x - s * 2.33, y, z + q, 0.12, 0.95); for (const q of [-0.1, -1.4]) fe(x + s * q, y, z + 2.33, 0.95, 0.12); }
        L.push(K(0.14, 2.0, 1.0, x - s * 2.34, 0, z, C(om ? '#b8423a' : '#6a4a3a', z)));
        if (w > 0.2) S.push(K(1.2, 0.35 * w, 4.2, x - s * 2.75, 0, z, C('#ffffff', z)));
      }
      for (let i = -4; i <= 4; i++) { L.push(K(0.74, 0.2, 3, i * 0.74, 0.42 - 0.03 * i * i, -17.5, C('#a8713f', -18))); for (const q of [-19, -16]) L.push(K(0.16, 0.9, 0.16, i * 0.74, 0.5 - 0.03 * i * i, q, C('#8a5a34', -18)), K(0.76, 0.12, 0.14, i * 0.74, 1.3 - 0.03 * i * i, q, C('#8a5a34', -18))); }
      for (let i = 0; i < 9; i++) L.push(K(6 + r() * 4, 2 + r() * 3 + Math.abs(i - 4) * 0.8, 5, (i - 4) * 5, -0.5, -29, C('#6a7a6a', -30)));
      for (let i = 0; i < 20; i++) { const x = (i - 9.5) * 2.3 + r(), z = -23.5 - r() * 3.5, h = 1 + r() * 0.7; L.push(K(0.4, 1, 0.4, x, 0, z, C('#6a4a36', z))); for (let j = 0; j < 3; j++) { L.push(K((2.4 - j * 0.65) * h, 0.95 * h, (2.4 - j * 0.65) * h, x, 0.8 + j * 0.95 * h, z, C('#2f6a52', -24))); if (w > 0.2) S.push(K((2.3 - j * 0.65) * h, 0.16, (2.3 - j * 0.65) * h, x, 0.8 + (j + 1) * 0.95 * h, z, '#ffffff')); } }
      for (const [x, z] of [[-3.0, 8], [3.0, 1], [-3.0, -6]]) { const an = !tot(z) && o.licht > 0.3; L.push(K(0.16, 3, 0.16, x, 0, z, '#2c3048'), K(0.56, 0.1, 0.56, x, 3.6, z, '#2c3048')); (an ? F : E).push(K(0.4, 0.55, 0.4, x, 3.02, z, an ? '#ffcf7a' : '#1a2444')); }
      if (o.dunkel > 0.05) for (let i = 0; i < 26; i++) { const z = Math.max(-22, ab - r() * 20), s = i % 2 ? 1 : -1, h = 0.4 + r() * 1.3; E.push(K(0.22, h, 0.22, s * (1.6 + r() * 1.5), -0.05, z, pick(r, ['#2c4a80', '#1f3462', '#4a78b8']), r() * 80)); }
    }
    mond(THREE, g, -8, 24, -58, 4.2); sterne(ctx, g, 90, -60);
    g.add(wuerfel(ctx, L, { rau: 0.9, rund: 0.04 })); if (S.length) g.add(wuerfel(ctx, S, { rau: 0.95, rund: 0.06 })); if (E.length) g.add(wuerfel(ctx, E, { rau: 0.25, rund: 0.03 })); if (F.length) g.add(wuerfel(ctx, F, { rau: 0.6, rund: 0.03, leuchten: 0.8, leucht_farbe: '#ffa040' }));
    return g;
  },
});
registriereOrt({
  name: 'wolkenbackstube', aliase: ['cloud_bakery'], art: 'aussen', standard_licht: 'backhimmel', schatten_radius: 13, kamera_grenzen: { min: [-11, 0.2, -6], max: [11, 16, 30] },
  beschreibung: 'Backstube der Schneebäckerin über den Wolken: runder Wolkenboden (Radius 8), hinten Platz für die Requisite himmelsofen (z −4.6), links Regal mit Mehlsäcken und Sternformen, rechts Platz für das goldtor (3.4, 0, −2.4), vorn Wolkenrand. Kleine Lichter der Stadt weit unten.',
  parameter: { regal: B(true, 'Regal links') },
  spots: { mitte: spot([0, 0, 1], 0, 'stehen', 'Mitte'), links: spot([-2, 0, 1], 20, 'stehen', 'links'), rechts: spot([2, 0, 1], -20, 'stehen', 'rechts'), rand: spot([0, 0, 5], 0, 'stehen', 'am Wolkenrand') },
  ansichten: { totale: { pos: [0.3, 2.8, 15], blick: [0, 2.6, -3], fov: 50, beschreibung: 'Backstube mit Ofen' } },
  baue(ctx, o) {
    const { THREE, zufall: r } = ctx, g = new THREE.Group(), L = [], F = [], W = ['#f6f4ff', '#ece9fb', '#ffffff'];
    for (let x = -8; x <= 8; x += 1) for (let z = -8; z <= 8; z += 1) { const d = Math.hypot(x, z); if (d < 8.3) L.push(K(1.0, 1, 1.0, x, -1 - (d > 6.6 ? r() * 0.2 : r() * 0.03), z, pick(r, W))); }
    for (let i = 0; i < 40; i++) { const a = i / 40 * 2 * PI, d = 8.2 + r() * 0.8, s = 1.2 + r() * 1.3, v = Math.cos(a) > 0.35; L.push(K(s, s * 0.8, s, Math.sin(a) * d, (v ? -1.5 : -0.9) - r() * 0.4, Math.cos(a) * d, pick(r, W), r() * 80)); }
    if (o.regal) { for (const y of [0.0, 1.35, 2.7, 4.05]) L.push(K(2.6, 0.14, 1.0, -4.4, y, -3.6, '#c89a68')); for (const x of [-5.7, -3.1]) L.push(K(0.16, 4.2, 1.0, x, 0, -3.6, '#b0824e')); const T = ['#fff2dc', '#cfe8ff', '#ffd9e6', '#e4dcff']; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const h = 0.7 + r() * 0.35, x = -5.2 + i * 0.8, y = 0.14 + j * 1.35; L.push(K(0.64, h, 0.62, x, y, -3.5, T[(i + j) % 4]), K(0.3, 0.16, 0.3, x, y + h, -3.5, '#e8b04a'), K(0.3, 0.3, 0.05, x, y + 0.2, -3.17, ['#d9705a', '#5a9ad8', '#a87ad0'][(i + 2 * j) % 3])); } }
    for (let i = 0; i < 6; i++) { const a = -0.9 + i * 0.36; L.push(K(0.3, 0.14, 0.3, Math.sin(a) * 6.4, 0, -6.3, '#e8b04a'), K(0.12, 2.2, 0.12, Math.sin(a) * 6.4, 0.1, -6.3, '#e8b04a')); F.push(K(0.42, 0.5, 0.42, Math.sin(a) * 6.4, 2.3, -6.3, '#ffe0a0')); }
    const N = []; for (let i = 0; i < 150; i++) { const a = r() * 6.28, d = 12 + r() * 26; N.push(K(0.3, 0.3, 0.3, Math.sin(a) * d, -17, 6 + Math.cos(a) * d, pick(r, ['#ffd08a', '#ffb86a', '#ffe6b8']))); }
    g.add(wuerfel(ctx, L, { rau: 0.95, rund: 0.12 }), wuerfel(ctx, F, { rund: 0.05, leuchten: 0.9, leucht_farbe: '#ffb050' }), wuerfel(ctx, N, { rund: 0.05, leuchten: 1.2, leucht_farbe: '#ffa040', frei: true, schatten: false }));
    g.add(wolkenmeer(ctx, { n: 70, r0: 11, r1: 40, y: -7, dy: 3, s0: 2.5, s1: 5.5, farbe: '#d8d4ff', glut: 0.18, leucht: '#a8a0ff' }));
    mond(THREE, g, 9, 25, -56, 5.4); sterne(ctx, g, 130, -58, -4); void keineVerdeckung; return g;
  },
});
