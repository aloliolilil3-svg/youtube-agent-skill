// Schauplätze der Serie „Kratos“ (104): Olymp, Schlachtfeld der Titanen, Totenfluss, Ende der Welt, Erde bei Nacht.
// Eigene Entwürfe nach den alten griechischen Sagen (Hesiod, „Der gefesselte Prometheus“).
import { registriereOrt, registriereLicht, hole } from '../registry.js';
import { spot, wasserMaterial, keineVerdeckung, punktlicht } from '../bibliothek/teile.js';
import { K, wuerfel, berg, wolkenmeer, meer, fernberge, himmelswolken, PI, pick } from '../bibliothek/sagen.js';
import { hellig } from '../farben.js';

const licht = (name, beschreibung, werte) => { if (!hole('licht', name)) registriereLicht({ name, beschreibung, werte: { fenster_himmel: werte.himmel_horizont, vignette: 0.26, kontrast: 1.08, lampen: 1, ...werte } }); };
licht('titanensturm', 'Schlacht der Titanen: dunkelroter Himmel, glühender Horizont, hartes warmes Licht von der Seite.', {
  himmel_oben: '#2a0f2e', himmel_horizont: '#ff6a2a', himmel_unten: '#7a2a1c', sonne_farbe: '#ffe0c0', sonne_staerke: 2.7, sonne_hoehe: 30, sonne_richtung: -48, sonne_glanz: 0.4,
  hemi_himmel: '#e8d2dc', hemi_boden: '#9a6a5a', hemi_staerke: 1.35, fuell_farbe: '#ffd8c0', fuell_staerke: 0.8, nebel_farbe: '#b0482c', nebel_nah: 40, nebel_fern: 210,
  belichtung: 1.0, bloom_staerke: 0.36, bloom_schwelle: 0.88, saettigung: 1.04, waerme: 0.0 });
licht('stygisch', 'Unterwelt am Totenfluss: fast schwarz, türkisgrünes Licht von unten, violette Schatten.', {
  himmel_oben: '#05060f', himmel_horizont: '#123a44', himmel_unten: '#0c2a30', sonne_farbe: '#e4ecff', sonne_staerke: 2.1, sonne_hoehe: 40, sonne_richtung: -30, sonne_glanz: 0,
  hemi_himmel: '#a9a6d8', hemi_boden: '#5a9a98', hemi_staerke: 1.15, fuell_farbe: '#d8f0f0', fuell_staerke: 0.6, nebel_farbe: '#0d2a34', nebel_nah: 14, nebel_fern: 70,
  belichtung: 1.05, bloom_staerke: 0.55, bloom_schwelle: 0.8, saettigung: 1.05, waerme: -0.02 });
licht('sturmende', 'Ende der Welt im Sturm: stahlblauer Himmel, kaltes Seitenlicht, dunkles Meer.', {
  himmel_oben: '#141c38', himmel_horizont: '#5f7fa8', himmel_unten: '#2a3a58', sonne_farbe: '#e6eeff', sonne_staerke: 2.5, sonne_hoehe: 38, sonne_richtung: -42, sonne_glanz: 0.1,
  hemi_himmel: '#b4c4e4', hemi_boden: '#6a6a80', hemi_staerke: 1.25, fuell_farbe: '#b8c8ff', fuell_staerke: 0.5, nebel_farbe: '#46608a', nebel_nah: 26, nebel_fern: 150,
  belichtung: 1.02, bloom_staerke: 0.36, bloom_schwelle: 0.86, saettigung: 1.08, waerme: -0.08 });

const MARMOR = ['#f1ece0', '#e7dfd0', '#f7f3ea', '#ddd3c1'], GOLD = '#f0b83c';
/** Griechische Säule: Stufen, geriffelter Schaft (Klötze), goldenes Kapitell. y0 = Fuß; h < 1 = abgebrochen. */
function griechensaeule(L, Gd, x, z, h, s = 1, kaputt = false) {
  L.push(K(1.25 * s, 0.22 * s, 1.25 * s, x, 0, z, MARMOR[1]), K(1.05 * s, 0.18 * s, 1.05 * s, x, 0.22 * s, z, MARMOR[2]));
  const n = Math.max(1, Math.round(h / (0.95 * s))); for (let i = 0; i < n; i++) { const hh = h / n; L.push(K(0.8 * s, hh * 0.985, 0.8 * s, x, 0.4 * s + i * hh, z, MARMOR[i % 2 ? 0 : 2]), K(0.86 * s, hh * 0.985, 0.4 * s, x, 0.4 * s + i * hh, z, MARMOR[1]), K(0.4 * s, hh * 0.985, 0.86 * s, x, 0.4 * s + i * hh, z, MARMOR[1])); }
  if (!kaputt) { Gd.push(K(1.0 * s, 0.16 * s, 1.0 * s, x, 0.4 * s + h, z, GOLD)); L.push(K(1.35 * s, 0.28 * s, 1.35 * s, x, 0.56 * s + h, z, MARMOR[2])); }
}

registriereOrt({
  name: 'olymp', aliase: ['olympus', 'house_of_zeus'],
  beschreibung: 'Der Olymp: runder Marmorplatz über den Wolken, Halbkreis aus riesigen weißen Säulen mit goldenen Kapitellen, hinten der Stufen-Thron des Zeus unter einem Giebel mit goldenem Blitz, links und rechts Feuerschalen.',
  art: 'aussen', standard_licht: 'himmelslicht', schatten_radius: 13, kamera_grenzen: { min: [-15, 0.12, -9], max: [15, 13, 24] },
  parameter: { thron: { typ: 'bool', standard: true, beschreibung: 'Thron und Giebel hinten' }, feuer: { typ: 'bool', standard: true, beschreibung: 'Feuer in den Schalen' } },
  spots: { mitte: spot([0, 0, 1], 0, 'stehen', 'Platzmitte'), vorn: spot([0, 0, 4], 0, 'stehen', 'vorn'), thron: spot([0, 1.95, -5.1], 0, 'sitzen', 'auf dem Thron', 1.95), vor_thron: spot([0, 0, -1.6], 180, 'stehen', 'vor den Stufen, Blick zum Thron'), links: spot([-2.2, 0, 1.4], 60, 'stehen', 'links'), rechts: spot([2.2, 0, 1.4], -60, 'stehen', 'rechts') },
  ansichten: { totale: { pos: [0, 2.4, 14], blick: [0, 4.4, -5], fov: 52, beschreibung: 'Platz mit Thron' }, thron: { pos: [0.4, 1.4, 4.4], blick: [0, 3.2, -5], fov: 46, beschreibung: 'von unten zum Thron' } },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = [], Gd = [];
    const boden = bau.zylinder(11, 11.6, 0.8, '#e9e2d3', { segmente: 40, rau: 0.6 }); boden.position.y = -0.41; g.add(boden);
    for (let x = -10; x <= 10; x += 1.6) for (let z = -10; z <= 10; z += 1.6) { if (Math.hypot(x, z) > 10.2) continue; L.push(K(1.54, 0.06, 1.54, x, -0.055, z, hellig(((Math.round(x / 1.6) + Math.round(z / 1.6)) & 1) ? '#e4dac6' : '#f3eee3', (r() - 0.5) * 0.04))); }
    for (let i = 0; i < 11; i++) { const a = ((115 + i * 13) * PI) / 180; if (Math.abs(i - 5) < 1) continue; griechensaeule(L, Gd, Math.sin(a) * 9.6, Math.cos(a) * 9.6, 7.4, 1.15); }
    if (o.thron) {
      for (let i = 0; i < 5; i++) L.push(K(6.4 - i * 0.7, 0.24, 4.4 - i * 0.55, 0, i * 0.24, -5.6, MARMOR[i % 2 ? 1 : 2]));
      L.push(K(2.3, 0.75, 1.7, 0, 1.2, -5.2, MARMOR[0]), K(2.5, 4.3, 0.5, 0, 1.2, -6.2, MARMOR[2])); for (const s of [-1, 1]) { L.push(K(0.42, 1.35, 1.7, s * 1.25, 1.2, -5.2, MARMOR[1])); Gd.push(K(0.5, 0.18, 1.8, s * 1.25, 2.55, -5.2, GOLD), K(0.3, 4.5, 0.6, s * 1.28, 1.2, -6.2, GOLD)); griechensaeule(L, Gd, s * 3.7, -6.6, 7.2, 1.3); }
      Gd.push(K(2.9, 0.3, 0.7, 0, 5.5, -6.2, GOLD)); L.push(K(10.2, 0.8, 1.6, 0, 8.2, -6.6, MARMOR[1])); for (let i = 0; i < 7; i++) L.push(K(9.8 - i * 1.4, 0.42, 1.5, 0, 9 + i * 0.42, -6.6, MARMOR[i % 2 ? 0 : 2]));
      const f = new THREE.Shape(); [[0.5, 1.2], [-0.62, -0.08], [-0.08, -0.08], [-0.42, -1.2], [0.66, 0.2], [0.1, 0.2]].forEach(([a, b], i) => (i ? f.lineTo(a, b) : f.moveTo(a, b)));
      const b = new THREE.Mesh(new THREE.ExtrudeGeometry(f, { depth: 0.18, bevelEnabled: false }), bau.material('#ffd15a', { leuchten: 0.7, leucht_farbe: '#ffb62e', metall: 0.3, rau: 0.35 })); b.position.set(0, 10.1, -5.82); b.scale.setScalar(0.95); g.add(b);
    }
    g.add(wuerfel(ctx, L, { rau: 0.62, rund: 0.035 }), wuerfel(ctx, Gd, { rau: 0.32, metall: 0.5, rund: 0.06, leuchten: 0.08, leucht_farbe: '#ffb52a' }));
    for (const s of [-1, 1]) { const q = bau.gruppe(bau.zylinder(0.16, 0.3, 1.5, GOLD, { segmente: 10, metall: 0.5, rau: 0.35, pos: [0, 0.75, 0] }), bau.zylinder(0.62, 0.26, 0.4, GOLD, { segmente: 12, metall: 0.5, rau: 0.35, pos: [0, 1.65, 0] }));
      if (o.feuer) for (let i = 0; i < 6; i++) { const e = 0.5 - i * 0.06; q.add(bau.kiste(e, 0.5, e, i % 2 ? '#ffd15a' : '#ff8a2a', { rund: 0.06, leuchten: 1.1, leucht_farbe: i % 2 ? '#ffc23d' : '#ff6a1a', pos: [Math.sin(i * 2.1) * 0.16, 1.9 + i * 0.13, Math.cos(i * 2.1) * 0.16] })); }
      q.position.set(s * 4.6, 0, -2.4); g.add(q); }
    g.add(wolkenmeer(ctx, { n: 90, r0: 12.4, r1: 60, y: -2.6, dy: 1.6, s0: 2.2, s1: 6, farbe: '#fff4ee', glut: 0.18 }), himmelswolken(ctx, [[-19, 9, -34, 5], [20, 13, -40, 6], [-6, 19, -50, 6]], '#fff0ea', 0.12));
    return g;
  },
});

registriereOrt({
  name: 'titanenfeld', aliase: ['titan_war', 'battlefield'],
  beschreibung: 'Schlachtfeld im Krieg der Titanen: verbrannte Ebene mit glühenden Rissen, zersplitterte Zackenberge, in der Luft schwebende Bergbrocken, zerbrochene Marmorsäulen. „brocken“ = wie viele Felsen fliegen, „glut“ = Risse leuchten.',
  art: 'aussen', standard_licht: 'titanensturm', schatten_radius: 14, kamera_grenzen: { min: [-26, 0.12, -14], max: [26, 26, 34] },
  parameter: { brocken: { typ: 'ganzzahl', min: 0, max: 30, standard: 12, beschreibung: 'schwebende Bergbrocken' }, glut: { typ: 'zahl', min: 0, max: 2, standard: 1, beschreibung: 'Leuchten der Risse' }, matsch: { typ: 'bool', standard: false, beschreibung: 'nasser Lehmboden mit Pfützen (Regen-Szenen) statt Glut' } },
  spots: { mitte: spot([0, 0, 2], 0, 'stehen', 'Mitte'), links: spot([-2, 0, 2], 40, 'stehen', 'links'), rechts: spot([2, 0, 2], -40, 'stehen', 'rechts'), hinten: spot([0, 0, -10], 0, 'stehen', 'hinten, Platz für einen Titanen') },
  ansichten: { totale: { pos: [0.5, 1.2, 15], blick: [0, 6, -10], fov: 54, beschreibung: 'von unten zu den Bergen' } },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = [], Gl = [], M = [], Gd = [];
    const c = o.matsch ? ['#6a4c3a', '#5f4433', '#745441'] : ['#4a3a3e', '#544246', '#3f3236'];
    const b = new THREE.Mesh(new THREE.CircleGeometry(90, 40), bau.material(c[1], { rau: 0.97 })); b.rotation.x = -PI / 2; b.position.y = -0.06; b.receiveShadow = true; g.add(b);
    for (let x = -20; x <= 20; x += 2) for (let z = -18; z <= 22; z += 2) { const d = Math.hypot(x, z - 2), auf = d > 9 ? r() * 0.5 : 0; L.push(K(1.9 + r() * 0.12, 0.3 + auf, 1.9 + r() * 0.12, x, -0.3, z, hellig(pick(r, c), (r() - 0.5) * 0.06), (r() - 0.5) * 4)); }
    if (!o.matsch) for (let i = 0; i < 7; i++) { let a = r() * 2 * PI, x = Math.sin(a) * 1.6, z = 1 + Math.cos(a) * 1.6; for (let k = 0; k < 9; k++) { const l = 1 + r() * 0.8; a += (r() - 0.5) * 0.9; Gl.push({ pos: [x + (Math.sin(a) * l) / 2, 0.012, z + (Math.cos(a) * l) / 2], s: [0.05 + 0.02 * k, 0.03, l * 1.05], rot: (a * 180) / PI, farbe: '#ff7a2a' }); x += Math.sin(a) * l; z += Math.cos(a) * l; } }
    for (let i = 0; i < 40; i++) { const a = r() * 2 * PI, d = 6 + r() * 14, s = 0.25 + r() * 0.9; L.push(K(s, s * 0.8, s, Math.sin(a) * d, -0.05, Math.cos(a) * d, pick(r, ['#6a565a', '#5a484d', '#78636a']), r() * 90)); }
    for (const [x, z, h, k] of [[-6.4, -2.5, 3.4, true], [7.2, -4, 5.2, true], [-9.5, -8, 6.4, false]]) griechensaeule(M, Gd, x, z, h, 1, k); M.push({ pos: [5, 0.42, 1.2], s: [0.8, 0.8, 3.2], rot: 38, farbe: MARMOR[1] }, { pos: [-5.2, 0.4, 3.6], s: [0.76, 0.76, 1.6], rot: -60, farbe: MARMOR[0] });
    g.add(wuerfel(ctx, L, { rau: 0.97, rund: 0.03 }), wuerfel(ctx, M, { rau: 0.75, rund: 0.03 })); if (Gd.length) g.add(wuerfel(ctx, Gd, { rau: 0.4, metall: 0.5 }));
    if (Gl.length && o.glut > 0) g.add(keineVerdeckung(wuerfel(ctx, Gl, { leuchten: 1.4 * o.glut, leucht_farbe: '#ff5a1a', schatten: false })));
    if (o.matsch) for (const [x, z, a, e] of [[-2.6, 0.4, 1.3, 0.8], [2.9, 1.2, 1.1, 0.7], [0.6, -3, 1.8, 1], [-4, 4.4, 1.2, 0.7]]) { const p = new THREE.Mesh(new THREE.CircleGeometry(1, 14), wasserMaterial(ctx, '#7d8fa0', { deckkraft: 0.75, wiederholen: [1, 1] })); p.rotation.x = -PI / 2; p.scale.set(a, e, 1); p.position.set(x, 0.015, z); g.add(keineVerdeckung(p)); }
    const fels = ['#4d3b46', '#5a4650', '#413039']; for (const [x, z, R, h] of [[-19, -20, 7, 15], [18, -24, 8, 19], [-34, -34, 11, 24], [36, -38, 12, 26], [2, -46, 12, 17]]) g.add(berg(ctx, { R, h, schichten: 6, p: 1.35, farben: fels, x, z, vorne: true }));
    const F = []; for (let i = 0; i < o.brocken; i++) { const a = (i * 2.39996) % (2 * PI), d = 13 + (i % 5) * 4.6, x = Math.sin(a) * d, z = -11 - Math.abs(Math.cos(a)) * 17, y = 8 + ((i * 7) % 11) * 1.5, s = 0.9 + r() * 2.1; for (let k = 0; k < 6; k++) F.push({ pos: [x + (r() - 0.5) * s * 1.4, y + (r() - 0.5) * s, z + (r() - 0.5) * s], s: [s * (0.6 + r() * 0.6), s * (0.5 + r() * 0.6), s * (0.6 + r() * 0.6)], rot: r() * 90, farbe: pick(r, fels) }); }
    if (F.length) { const q = new THREE.Group(); q.add(wuerfel(ctx, F, { rau: 0.95 })); g.add(q); }
    return g;
  },
});

registriereOrt({
  name: 'totenfluss', aliase: ['river_styx', 'styx'],
  beschreibung: 'Der Totenfluss Styx in der Unterwelt: schwarze Schlucht mit Zackenfelsen und hängenden Steinspitzen, in der Mitte ein türkis leuchtender Fluss von hinten nach vorn, links und rechts flaches Ufer, blaue Kristall-Lichter.',
  art: 'aussen', standard_licht: 'stygisch', schatten_radius: 11, kamera_grenzen: { min: [-6.5, 0.12, -10], max: [6.5, 7.5, 16] },
  parameter: { glut: { typ: 'zahl', min: 0, max: 2, standard: 1, beschreibung: 'Leuchten des Flusses' } },
  spots: { ufer: spot([-2.3, 0, 1.6], 60, 'stehen', 'linkes Ufer, Blick zum Fluss'), ufer_rechts: spot([2.4, 0, 1.6], -60, 'stehen', 'rechtes Ufer'), wasser: spot([0, -0.35, -0.6], 0, 'stehen', 'mitten im Fluss'), vorn: spot([-2.2, 0, 4], 0, 'stehen', 'linkes Ufer vorn') },
  ansichten: { totale: { pos: [0, 2.6, 11], blick: [0, 1.6, -6], fov: 50, beschreibung: 'Flusslauf in die Schlucht' } },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = [], Kr = [], f = ['#2b2a3f', '#34324a', '#232236', '#3c3955'];
    for (let z = -26; z <= 16; z += 1.6) for (const s of [-1, 1]) for (let i = 0; i < 4; i++) L.push(K(1.65, 1 + (i > 2 ? r() * 0.6 : 0), 1.65, s * (2.15 + i * 1.55 + Math.sin(z * 0.35) * 0.25), -1, z, hellig(pick(r, f), (r() - 0.5) * 0.06), (r() - 0.5) * 6));
    for (let z = -26; z <= 14; z += 2.1) for (const s of [-1, 1]) { const h = 6 + r() * 6; L.push(K(2.8, h, 2.6, s * (8.3 + r() * 1.2), -0.5, z, pick(r, f), r() * 40), K(2.2, h * 0.5, 2, s * (7.2 + r()), -0.5, z + 1, pick(r, f), r() * 60)); }
    for (let i = 0; i < 34; i++) { const x = (r() - 0.5) * 15, z = -24 + r() * 26, n = 2 + (r() * 3 | 0), s = 0.5 + r() * 0.8; for (let k = 0; k < n; k++) L.push({ pos: [x, 10.2 - k * 1.1, z], s: [s * (1 - k * 0.24), 1.25, s * (1 - k * 0.24)], rot: k * 20, farbe: pick(r, f) }); }
    for (let x = -12; x <= 12; x += 3) for (let z = -26; z <= 2; z += 3) L.push(K(3.1, 1.6 + r(), 3.1, x, 10, z, pick(r, f)));
    for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, x = s * (4.4 + r() * 2), z = -18 + r() * 24, h = 0.35 + r() * 0.8; for (let k = 0; k < 3; k++) Kr.push({ pos: [x + (k - 1) * 0.17, h * (0.45 - 0.1 * Math.abs(k - 1)), z], s: [0.15, h * (1 - 0.3 * Math.abs(k - 1)), 0.15], rot: 45, farbe: i % 3 ? '#6fd8ff' : '#b08cff' }); }
    g.add(wuerfel(ctx, L, { rau: 0.95, rund: 0.05 }), wuerfel(ctx, Kr, { rau: 0.3, leuchten: 0.8, leucht_farbe: '#5fc8ff', schatten: false }));
    const w = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 44), wasserMaterial(ctx, '#19b8a6', { deckkraft: 1, wiederholen: [1.4, 11] })); w.material.emissive = new THREE.Color('#14e0c4'); w.material.emissiveMap = w.material.map; w.material.emissiveIntensity = 0.55 * o.glut; w.material.roughness = 0.75; w.material.metalness = 0; w.rotation.x = -PI / 2; w.position.set(0, -0.3, -5); g.add(keineVerdeckung(w));
    const tief = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), bau.material('#07121a', { rau: 1 })); tief.rotation.x = -PI / 2; tief.position.set(0, -1.1, -6); g.add(tief);
    punktlicht(ctx, g, [0, 2.6, 2.5], { farbe: '#8ffff0', basis: 1.6 * o.glut, weite: 9 }); punktlicht(ctx, g, [0, 3.4, -7], { farbe: '#5fd8ff', basis: 3 * o.glut, weite: 14 });
    return g;
  },
});

registriereOrt({
  name: 'weltende', aliase: ['end_of_the_world', 'caucasus_cliff'],
  beschreibung: 'Der Felsen am Ende der Welt: schmale Klippe über einem dunklen Meer, hinten eine hohe, glatte Felswand (Vorderseite bei z ≈ −1.6) mit Platz für Ketten, ringsum Zackenfelsen im Wasser.',
  art: 'aussen', standard_licht: 'sturmende', schatten_radius: 11, kamera_grenzen: { min: [-12, 0.12, -1], max: [12, 14, 24] },
  parameter: { schnee: { typ: 'bool', standard: false, beschreibung: 'Schnee auf den Kanten' } },
  spots: { fels: spot([0, 0.55, -1.05], 0, 'stehen', 'auf dem Vorsprung direkt vor der Felswand (hier wird gefesselt)', 0.55), davor: spot([0, 0, 1.4], 180, 'stehen', 'vor dem Felsen, Blick zur Wand'), links: spot([-1.7, 0, 0.9], 130, 'stehen', 'links, Blick zum Felsen'), rechts: spot([1.8, 0, 0.8], -130, 'stehen', 'rechts, Blick zum Felsen'), kante: spot([0, 0, 4.6], 0, 'stehen', 'Klippenkante, Blick aufs Meer') },
  ansichten: { totale: { pos: [1.5, 3, 15], blick: [0, 3.4, -2], fov: 50, beschreibung: 'Klippe und Wand' } },
  baue(ctx, o) {
    const { THREE, zufall: r } = ctx, g = new THREE.Group(), L = [], f = ['#5a6072', '#4e5466', '#666d80', '#474c5e'];
    for (let x = -6; x <= 6; x += 1.5) for (let z = -1.5; z <= 5; z += 1.5) { if (Math.abs(x) + Math.max(0, z) * 0.8 > 8) continue; const t = 1.6 + r() * 4; L.push(K(1.56, t, 1.56, x, -t, z, hellig(pick(r, f), (r() - 0.5) * 0.06), (r() - 0.5) * 3)); }
    for (let y = -4; y < 13; y += 1.7) for (let x = -7.2; x <= 7.2; x += 1.8) { const mitte = Math.abs(x) < 2 && y < 5, vor = mitte ? 0 : r() * 1.1 + Math.max(0, Math.abs(x) - 3) * 0.25; if (Math.abs(x) + y * 0.42 > 11.2 + r() * 1.4) continue; L.push(K(1.86, 1.76, 3, x, y, -3.1 + vor, hellig(pick(r, f), (r() - 0.5) * 0.07), mitte ? 0 : (r() - 0.5) * 9)); }
    L.push(K(2.6, 0.55, 1.5, 0, 0, -1.1, f[2])); const S = o.schnee ? [K(2.7, 0.08, 1.6, 0, 0.5, -1.1, '#f2f6ff')] : null;
    for (let i = 0; i < 26; i++) { const a = r() * 2 * PI, d = 11 + r() * 34, h = 2 + r() * 8; for (let k = 0; k < 3; k++) L.push(K(2.4 - k * 0.7, h * 0.4, 2.2 - k * 0.6, Math.sin(a) * d, -9.4 + k * h * 0.36, -4 - Math.abs(Math.cos(a)) * d * 0.8, pick(r, f), r() * 90)); }
    g.add(wuerfel(ctx, L, { rau: 0.95, rund: 0.05 })); if (S) g.add(wuerfel(ctx, S)); g.add(meer(ctx, -9, '#1d3350'), fernberge(ctx, { y: -10, R: 100, n: 9, h0: 10, h1: 24, farben: ['#4a628a', '#56709a', '#40567c'] }), himmelswolken(ctx, [[-16, 13, -30, 6], [15, 17, -36, 7], [2, 21, -40, 8]], '#5b6f94', 0.03));
    return g;
  },
});

registriereOrt({
  name: 'erdnacht', aliase: ['dark_earth'],
  beschreibung: 'Die Erde der ersten Menschen bei Nacht: weite, dunkle Hügel mit Kiefern unter dem Sternenhimmel, ohne ein einziges Licht (dazu das Requisit „feuerdorf“). „schnee“ = Winter.',
  art: 'aussen', standard_licht: 'sternennacht', schatten_radius: 12, kamera_grenzen: { min: [-20, 0.12, -14], max: [20, 16, 26] },
  parameter: { schnee: { typ: 'bool', standard: false, beschreibung: 'verschneit' } },
  spots: { huegel: spot([0, 0, 3], 180, 'stehen', 'vorn auf dem Hügel, Blick ins Tal'), mitte: spot([0, 0, 0], 0, 'stehen', 'Mitte') },
  ansichten: { totale: { pos: [0, 3.6, 13], blick: [0, 1.4, -8], fov: 50, beschreibung: 'Tal bis zum Horizont' } },
  baue(ctx, o) {
    const { THREE, zufall: r } = ctx, g = new THREE.Group(), L = [], c = o.schnee ? ['#c9d6ea', '#d6e1f2', '#bccbe2'] : ['#3f5a4a', '#48664f', '#395243'];
    for (let x = -36; x <= 36; x += 3) for (let z = -54; z <= 22; z += 3) { const d = Math.max(0, Math.abs(x) - 7) * 0.09 + (z < -6 ? (-6 - z) * 0.075 : 0), h = d * (1 + 0.5 * Math.sin(x * 0.4) * Math.cos(z * 0.3)); L.push(K(3.06, 3, 3.06, x, -3 + h, z, hellig(pick(r, c), (r() - 0.5) * 0.05))); }
    for (let i = 0; i < 60; i++) { const s = i % 2 ? 1 : -1, x = s * (6 + r() * 24), z = 6 - r() * 50, y = Math.max(0, Math.abs(x) - 7) * 0.09 + (z < -6 ? (-6 - z) * 0.075 : 0) - 0.3, q = 0.8 + r() * 0.9; L.push(K(0.3 * q, 0.8 * q, 0.3 * q, x, y, z, '#4a3528')); for (let k = 0; k < 3; k++) L.push(K((1.7 - k * 0.5) * q, 0.75 * q, (1.7 - k * 0.5) * q, x, y + (0.7 + k * 0.7) * q, z, o.schnee && k === 2 ? '#e6eefa' : ['#27473c', '#2d5245', '#345c4c'][k], k * 30)); }
    g.add(wuerfel(ctx, L, { rau: 0.97, rund: 0.03 }), fernberge(ctx, { y: -3, R: 92, n: 13, h0: 12, h1: 28, farben: ['#26365c', '#2c3f69', '#213052'] }));
    return g;
  },
});
