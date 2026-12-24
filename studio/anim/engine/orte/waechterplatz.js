// Schauplatz der Geschichte 121: waechterplatz (verschneiter Stadtplatz bei Nacht, Platz für den Riesen hundertaug). Eigener Entwurf.
import { registriereOrt, registriereLicht, hole } from '../registry.js';
import { spot } from '../bibliothek/teile.js';
import { K, wuerfel, pick } from '../bibliothek/sagen.js';
import { hellig } from '../farben.js';
const licht = (name, beschreibung, werte) => { if (!hole('licht', name)) registriereLicht({ name, beschreibung, werte: { fenster_himmel: werte.himmel_horizont, vignette: 0.3, kontrast: 1.08, lampen: 1, sonne_glanz: 0, ...werte } }); };
licht('waechternacht', 'Winternacht auf dem Wächterplatz: tiefblauer Himmel, warmes Augen- und Laternenlicht, Gesichter klar.', { himmel_oben: '#0d1540', himmel_horizont: '#3f5a9a', himmel_unten: '#24305e', sonne_farbe: '#e4ecff', sonne_staerke: 2.4, sonne_hoehe: 46, sonne_richtung: 28, hemi_himmel: '#b4c8f8', hemi_boden: '#6a749a', hemi_staerke: 1.05, fuell_farbe: '#ffd6a0', fuell_staerke: 1.0, nebel_farbe: '#2a3a70', nebel_nah: 34, nebel_fern: 120, belichtung: 1.0, bloom_staerke: 0.36, bloom_schwelle: 0.88, saettigung: 1.14, waerme: 0 });
licht('gaehnnacht', 'The Yawn ist da: violette Nacht, alles schläfrig und unheimlich, Gesichter gut lesbar.', { himmel_oben: '#150a38', himmel_horizont: '#5a3a90', himmel_unten: '#2a1a56', sonne_farbe: '#dcd0ff', sonne_staerke: 2.1, sonne_hoehe: 44, sonne_richtung: 26, hemi_himmel: '#b8a4f0', hemi_boden: '#6a5a94', hemi_staerke: 1.0, fuell_farbe: '#ffc8a0', fuell_staerke: 1.0, nebel_farbe: '#352468', nebel_nah: 26, nebel_fern: 100, belichtung: 0.98, bloom_staerke: 0.4, bloom_schwelle: 0.86, saettigung: 1.12, waerme: 0 });
const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung });
registriereOrt({
  name: 'waechterplatz', aliase: ['watchman_square'], art: 'aussen', standard_licht: 'waechternacht', schatten_radius: 17, kamera_grenzen: { min: [-13, 0.12, -9], max: [13, 28, 44] },
  beschreibung: 'Verschneiter Stadtplatz (18 × 40 m frei): bunte Häuser links und rechts ab x ±9.5, hinten Rathaus mit Uhr (z −22) und Berge. Der Riese hundertaug steht bei (0,0,−7), die gaehntuer dazwischen bei (0,0,−6). licht = wie viele Fenster leuchten.',
  parameter: { licht: Z(0, 1, 1, 'Fensterlicht') },
  spots: { mitte: spot([0, 0, 5], 0, 'stehen', 'Platzmitte'), vorn: spot([0, 0, 10], 0, 'stehen', 'vorn'), links: spot([-3, 0, 5], 20, 'stehen', 'links'), rechts: spot([3, 0, 5], -20, 'stehen', 'rechts') },
  ansichten: { totale: { pos: [0.4, 4.5, 34], blick: [0, 7.6, -7], fov: 50, beschreibung: 'Platz mit Häusern' } },
  baue(ctx, o) {
    const { THREE, zufall: r } = ctx, g = new THREE.Group(), L = [], S = [], F = [], E = [];
    for (let x = -30; x <= 30; x += 2) for (let z = -30; z <= 44; z += 2) L.push(K(1.96, 1, 1.96, x, -1 - r() * 0.03, z, pick(r, Math.abs(x) < 9 ? ['#8c90ac', '#969ab6', '#8488a4', '#a4a8c2'] : ['#eef2ff', '#e2e8fa'])));
    for (let i = 0; i < 40; i++) { const s = i % 2 ? 1 : -1; S.push(K(1.2 + r() * 1.4, 0.2 + r() * 0.4, 1.2 + r(), s * (8.4 + r() * 0.8), 0, -20 + i * 1.5, '#f8faff', r() * 60)); }
    const C = ['#d9705a', '#e0a04a', '#5a9aa8', '#9a72b8', '#7aaa6a', '#d9829a'], fe = (x, y, z, b, h, t, i) => { const an = o.licht > ((i * 7) % 10) / 10; (an ? F : E).push(K(b, h, t, x, y, z, an ? '#ffd08a' : '#26305c')); L.push(K(b > 0.3 ? b + 0.3 : 0.2, 0.18, t > 0.3 ? t + 0.3 : 0.2, x, y - 0.18, z, '#f4ead8')); };
    let n = 0; for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const z = 22 - i * 7.6, h = 7 + ((i * 3 + (s > 0 ? 1 : 0)) % 3) * 1.6, x = s * 13.2, f = C[(i + (s > 0 ? 3 : 0)) % 6]; L.push(K(7, h, 7, x, 0, z, f), K(7.4, 0.3, 7.4, x, h, z, '#f4ead8')); for (let j = 0; j < 4; j++) { L.push(K(7.2 - j * 1.8, 0.9, 7.2, x, h + 0.3 + j * 0.9, z, hellig('#4a3a62', j * 0.03))); S.push(K(7.3 - j * 1.8, 0.24, 7.3, x, h + 1.2 + j * 0.9, z, '#ffffff')); }
      for (const y of [1.6, 4.6]) { for (const q of [-2, 2]) fe(x - s * 3.52, y, z + q, 0.14, 1.7, 1.4, n++); for (const q of [-1.9, 0]) fe(x + s * q, y, z + 3.52, 1.4, 1.7, 0.14, n++); } L.push(K(0.16, 2.7, 1.4, x - s * 3.52, 0, z, '#6a4a3a')); }
    L.push(K(13, 9, 5, 0, 0, -23, '#c8a070'), K(13.6, 0.4, 5.6, 0, 9, -23, '#f4ead8'), K(4, 17, 4, 0, 0, -22.6, '#b88e60')); for (let j = 0; j < 4; j++) L.push(K(4.6 - j * 1.1, 1.1, 4.6 - j * 1.1, 0, 17 + j * 1.1, -22.6, '#4a3a62')); F.push(K(2.4, 2.4, 0.2, 0, 13.2, -20.5, '#fff2c8')); E.push(K(0.2, 1.0, 0.1, 0, 14.3, -20.35, '#2a2040'), K(0.8, 0.2, 0.1, 0.35, 14.3, -20.35, '#2a2040')); for (const x of [-4.6, 4.6]) for (const y of [2, 5.4]) fe(x, y, -20.45, 1.6, 2, 0.14, n++);
    for (let i = 0; i < 13; i++) L.push(K(9 + r() * 5, 7 + r() * 8 + Math.abs(i - 6) * 1.3, 6, (i - 6) * 8, -1, -46, pick(r, ['#3a4a86', '#42529a', '#344278'])));
    for (const [x, z] of [[-7.6, 14], [7.6, 6], [-7.6, -2], [7.6, -12]]) { L.push(K(0.24, 4.2, 0.24, x, 0, z, '#2c3048'), K(0.9, 0.16, 0.9, x, 5.0, z, '#2c3048')); (o.licht > 0.2 ? F : E).push(K(0.62, 0.8, 0.62, x, 4.2, z, '#ffcf7a')); }
    const m = new THREE.Mesh(new THREE.BoxGeometry(5, 5, 0.4), new THREE.MeshBasicMaterial({ color: '#fff6dc', fog: false })); m.position.set(-13, 34, -70); m.rotation.z = 0.2; g.add(m); const T = []; for (let i = 0; i < 130; i++) { const s = 0.16 + r() * 0.24; T.push(K(s, s, 0.1, (r() - 0.5) * 130, 14 + r() * 60, -72, '#ffffff')); }
    g.add(wuerfel(ctx, L, { rau: 0.9, rund: 0.03 }), wuerfel(ctx, S, { rau: 0.95, rund: 0.06 }), wuerfel(ctx, T, { rund: 0.02, leuchten: 1.2, frei: true, schatten: false })); if (E.length) g.add(wuerfel(ctx, E, { rau: 0.3, rund: 0.03 })); if (F.length) g.add(wuerfel(ctx, F, { rau: 0.6, rund: 0.03, leuchten: 0.8, leucht_farbe: '#ffa040' }));
    return g;
  },
});
