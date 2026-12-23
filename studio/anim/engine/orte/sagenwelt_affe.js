// Schauplätze der Serie 093 „Monkey King“: Blumen-Frucht-Berg, Höhle hinter dem Wasserfall, Meister-Tempel.
// Eigene Entwürfe nach der alten Sage. Bewegtes Wasser = Requisit „wasserfall“ (Orte selbst stehen still).
import { registriereOrt } from '../registry.js';
import { spot, wasserMaterial, ellipse, keineVerdeckung, punktlicht } from '../bibliothek/teile.js';
import { K, wuerfel, berg, pfirsichbaeume, wolkenmeer, pagode, himmelstor, rotlaterne, schwebefelsen, wiesenzier, plateau, meer, fernberge, saeule, schwungdach, himmelswolken, PI, pick } from '../bibliothek/sagen.js';
import { hellig } from '../farben.js';

registriereOrt({
  name: 'blumenberg', aliase: ['flower_mountain', 'affenberg'],
  beschreibung: 'Blumen-Frucht-Berg der Affen: rundes Wiesen-Plateau hoch über dem Meer, dahinter ein Würfel-Berg mit Felsspalte für den Wasserfall (Requisit „wasserfall“ auf Spot „wasserfall“), Becken, Pfirsichbäume, ferne Berge. „verwuestet“ = nach dem Überfall.',
  art: 'aussen', standard_licht: 'sagentag', schatten_radius: 13,
  kamera_grenzen: { min: [-26, 0.25, -13], max: [26, 24, 30] },
  parameter: {
    verwuestet: { typ: 'bool', standard: false, beschreibung: 'umgestürzte Bäume, Trümmer, Rauchspuren, keine Blüten' },
    podest: { typ: 'bool', standard: true, beschreibung: 'Felspodest für das Steinei (Spot „ei“)' },
  },
  spots: {
    mitte: spot([0, 0, 0.5], 0, 'stehen', 'Wiesenmitte'), links: spot([-2.4, 0, 0.6], 40, 'stehen', 'links auf der Wiese'), rechts: spot([2.4, 0, 0.6], -40, 'stehen', 'rechts auf der Wiese'),
    ei: spot([4.2, 1.15, -1.6], 0, 'ablage', 'auf dem Felspodest rechts', 0), vor_ei: spot([4.2, 0, 0.9], 180, 'stehen', 'vor dem Podest'),
    wasserfall: spot([0, 0, -7.6], 0, 'ablage', 'Fuß des Wasserfalls im Becken', 0), vor_fall: spot([0, 0, -2.6], 180, 'stehen', 'vor dem Becken, Blick zum Wasserfall'),
    klippe: spot([-7.8, 0, 4.6], -50, 'stehen', 'Klippe links vorn mit Meerblick'), vorne: spot([0, 0, 4.5], 0, 'stehen', 'ganz vorn'),
  },
  ansichten: {
    totale: { pos: [0, 4.6, 17], blick: [0, 3.6, -5], fov: 46, beschreibung: 'Berg, Wasserfall und Wiese' },
    fall: { pos: [0, 1.2, 4.6], blick: [0, 3.6, -8], fov: 48, beschreibung: 'von der Wiese hoch zum Wasserfall' },
    ei: { pos: [4.2, 1.7, 3.6], blick: [4.2, 2.0, -1.6], fov: 40, beschreibung: 'Steinei auf dem Podest' },
  },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), v = o.verwuestet;
    const gras = v ? '#8a8a4c' : '#69bd49';
    g.add(plateau(ctx, 11.5, { gras }), meer(ctx, -9, v ? '#3a6f92' : '#2f93cf'), fernberge(ctx, { y: -9, R: 95, n: 13, h0: 14, h1: 34, farben: v ? ['#6f7f98', '#7d8aa0', '#647389'] : undefined }));
    // Berg mit Spalte vorn (für den Wasserfall), zwei Nebengipfel
    const spalt = (a, u) => { const w = Math.atan2(Math.sin(a), Math.cos(a)); return Math.abs(w) < 0.2 && u < 0.72; };
    const gr = v ? ['#7d7d48', '#8a8450'] : ['#6fc04a', '#5cad3e', '#86d05c'];
    g.add(berg(ctx, { R: 7.4, h: 13.5, schichten: 8, p: 1.25, gras: gr, luecke: spalt, z: -14.6, y: -0.5 }), berg(ctx, { R: 4.4, h: 7.5, schichten: 5, p: 1.2, gras: gr, x: -9.4, z: -10.2, y: -0.6 }), berg(ctx, { R: 4, h: 6, schichten: 4, p: 1.15, gras: gr, x: 9.8, z: -9.6, y: -0.6 }));
    // Becken
    const w = new THREE.Mesh(ellipse(ctx, 3.1, 2.0, 40, 0.05), wasserMaterial(ctx, '#45b7e6', { deckkraft: 0.92, wiederholen: [0.4, 0.4] })); w.rotation.x = -PI / 2; w.position.set(0, 0.05, -6.6); g.add(keineVerdeckung(w));
    const L = []; for (let i = 0; i < 22; i++) { const a = (i / 22) * 2 * PI; if (Math.cos(a) < -0.55) continue; const s = 0.42 + r() * 0.3; L.push(K(s, s * 0.8, s, Math.sin(a) * 3.3, -0.08, -6.6 + Math.cos(a) * 2.2, pick(r, ['#9aa0a9', '#878d98', '#aab0b8']), r() * 90)); }
    if (o.podest) { L.push(K(2.3, 0.62, 2.0, 4.2, -0.05, -1.6, '#8f949e', 8), K(1.75, 0.6, 1.5, 4.2, 0.55, -1.6, '#a2a7b0', -6), K(0.7, 0.4, 0.6, 3.0, 0, -0.7, '#878d98', 30), K(0.6, 0.35, 0.5, 5.4, 0, -0.8, '#9aa0a9', 12)); }
    if (v) for (let i = 0; i < 26; i++) { const a = r() * 2 * PI, d = 2 + r() * 8; L.push(K(0.2 + r() * 0.5, 0.15 + r() * 0.3, 0.2 + r() * 0.5, Math.sin(a) * d, -0.02, Math.cos(a) * d - 1, pick(r, ['#4a3a34', '#5c4a40', '#3c3432']), r() * 90)); }
    g.add(wuerfel(ctx, L, { rau: 0.95 }));
    const B = [{ x: -6.6, z: -3.6, s: 1.15 }, { x: -8.8, z: 0.4, s: 0.95 }, { x: 7.8, z: -3.4, s: 1.1 }, { x: 8.9, z: 1.4, s: 0.9 }, { x: -4.4, z: -6.4, s: 0.8 }, { x: 4.6, z: -6.8, s: 0.85 }];
    if (v) { g.add(pfirsichbaeume(ctx, B.slice(0, 4).filter((_, i) => i % 2), { kronen: ['#8a6a4a', '#7a5c40', '#9a7a55'], fruechte: 0, blueten: false })); const S = []; for (const b of [B[0], B[2]]) { S.push({ pos: [b.x, 0.35, b.z], s: [0.5, 0.5, 3.6], rot: [0, 40 + r() * 60, 0], farbe: '#4a3226' }, K(0.6, 0.6, 0.6, b.x - 0.6, 0, b.z - 1.4, '#3d2a20', 20)); } g.add(wuerfel(ctx, S)); } else g.add(pfirsichbaeume(ctx, B, { frucht: 0.24 }));
    g.add(wiesenzier(ctx, { R: 10.8, r0: 1.4, n: v ? 30 : 95, gras: v ? ['#8d8a50', '#77743f'] : undefined, blumen: v ? ['#8d8a50'] : undefined }));
    if (!v) g.add(schwebefelsen(ctx, [{ pos: [-17, 9, -22], s: 2.2 }, { pos: [18, 12, -26], s: 2.8 }, { pos: [13, 5, -30], s: 1.6 }]));
    g.add(himmelswolken(ctx, [[-17, 15, -40, 4.6], [16, 19, -44, 5.4], [-5, 25, -52, 5], [-30, 8, -40, 4], [30, 9, -42, 4.4]], v ? '#c9b7b4' : undefined));
    return g;
  },
});

registriereOrt({
  name: 'wasserfallhoehle', aliase: ['water_curtain_cave', 'affenhoehle'],
  beschreibung: 'Geheime Höhle hinter dem Wasserfall: großer Raum mit Steinthron, langer Festtafel voller Früchte, Laternen, Hängebrücke aus Fels; hinten leuchtet der Wasservorhang (Requisit „wasserfall“ auf Spot „vorhang“). „fest“ = Party mit Wimpeln.',
  art: 'innen', standard_licht: 'hoehlenlicht', schatten_radius: 9,
  kamera_grenzen: { min: [-6.4, 0.3, -5.6], max: [6.4, 6.4, 11] },
  parameter: { fest: { typ: 'bool', standard: true, beschreibung: 'Wimpel, Früchteberge, viele Laternen' } },
  spots: {
    mitte: spot([0, 0, 0.8], 0, 'stehen', 'Höhlenmitte'), links: spot([-2.3, 0, 1.0], 35, 'stehen', 'links'), rechts: spot([2.3, 0, 1.0], -35, 'stehen', 'rechts'),
    thron: spot([0, 0.92, -2.9], 0, 'stehen', 'auf dem Thronpodest'), vorhang: spot([0, 0, -6.4], 0, 'ablage', 'Wasservorhang hinten', 0), tisch: spot([-3.4, 0.86, -0.6], 90, 'ablage', 'Festtafel links', 0.86),
    lager: spot([3.3, 0, 0.6], -60, 'stehen', 'ruhige Ecke rechts mit Strohlager'),
  },
  ansichten: {
    totale: { pos: [0, 3.0, 9.6], blick: [0, 1.9, -3], fov: 50, beschreibung: 'ganze Höhle' },
    thron: { pos: [0, 1.7, 3.0], blick: [0, 2.1, -3], fov: 44, beschreibung: 'Thron' },
  },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = [], fels = ['#7f6a63', '#8d766c', '#6f5c57', '#9a8277'];
    const boden = new THREE.Mesh(new THREE.PlaneGeometry(20, 24), bau.material('#8f7a68', { rau: 0.95 })); boden.rotation.x = -PI / 2; boden.position.z = 1; boden.receiveShadow = true; g.add(boden);
    for (let i = 0; i < 46; i++) L.push(K(0.9 + r(), 0.05, 0.9 + r(), (r() - 0.5) * 12, 0, (r() - 0.4) * 13, hellig('#8f7a68', (r() - 0.5) * 0.12), r() * 90));
    // Wände: Würfel in Bögen, hinten eine Öffnung für den Wasservorhang
    for (let j = 0; j < 7; j++) for (let i = 0; i < 34; i++) {
      const a = (-128 + (256 * i) / 33) * PI / 180 + PI, y = j * 1.12, R = 8.0 - (j > 3 ? (j - 3) * 0.75 : 0), x = Math.sin(a) * R * 0.95, z = Math.cos(a) * R + 0.6, s = 1.5 + r() * 0.5;
      if (Math.abs(x) < 2.9 && z < -4 && y < 5.0) continue;
      L.push(K(s, 1.3 + r() * 0.3, s, x, y - 0.1, z, hellig(pick(r, fels), (r() - 0.5) * 0.08 - j * 0.012), (a * 180) / PI + (r() - 0.5) * 24));
    }
    for (let i = 0; i < 70; i++) { const x = (r() - 0.5) * 13, z = -6 + r() * 14, h = 0.5 + r() * 1.5; L.push(K(0.9 + r() * 0.7, h, 0.9 + r() * 0.7, x, 7.5 - h * 0.6, z, pick(r, fels), r() * 90)); }
    const decke = new THREE.Mesh(new THREE.PlaneGeometry(20, 24), bau.material('#5d4c48', { rau: 1, doppelseitig: true })); decke.rotation.x = PI / 2; decke.position.set(0, 7.9, 1); g.add(decke);
    // Thronpodest + Thron aus Stein mit Moos
    L.push(K(4.4, 0.34, 2.8, 0, 0, -3.0, '#a39184'), K(3.4, 0.32, 2.2, 0, 0.32, -3.1, '#b3a194'), K(2.6, 0.3, 1.7, 0, 0.62, -3.1, '#c2b0a2'), K(2.1, 2.7, 0.5, 0, 0.9, -4.0, '#8f7d73'), K(1.5, 0.5, 0.42, 0, 3.55, -4.0, '#a08c81'), K(0.36, 0.95, 1.1, -1.02, 0.9, -3.5, '#8f7d73'), K(0.36, 0.95, 1.1, 1.02, 0.9, -3.5, '#8f7d73'), K(2.14, 0.1, 0.56, 0, 3.6, -4.0, '#6fae48'), K(1.2, 0.06, 0.8, -1.4, 0.02, -1.4, '#6fae48', 20));
    // Festtafel links + rechts
    for (const sx of [-1, 1]) { L.push(K(1.15, 0.12, 4.2, sx * 4.3, 0.74, 0.2, '#a5713f'), K(0.24, 0.74, 0.24, sx * 4.0, 0, -1.6, '#7c5230'), K(0.24, 0.74, 0.24, sx * 4.6, 0, 1.9, '#7c5230'), K(0.24, 0.74, 0.24, sx * 4.6, 0, -1.6, '#7c5230'), K(0.24, 0.74, 0.24, sx * 4.0, 0, 1.9, '#7c5230')); }
    g.add(wuerfel(ctx, L, { rau: 0.95 }));
    const F = []; const fr = ['#ff8f6a', '#ffb36b', '#ffd23f', '#e8483b', '#8ccf4d', '#b06adf'];
    for (const sx of [-1, 1]) for (let i = 0; i < (o.fest ? 44 : 16); i++) { const h = Math.floor(i / 16); F.push({ pos: [sx * 4.3 + (r() - 0.5) * (0.9 - h * 0.2), 0.97 + h * 0.17, 0.2 + (r() - 0.5) * (3.8 - h * 0.9)], s: 0.12 + r() * 0.05, farbe: pick(r, fr) }); }
    const kug = new THREE.InstancedMesh(bau.kugel(1, '#ffffff', { detail: 2 }).geometry, bau.material('#ffffff', { rau: 0.5 }), F.length); const M = new THREE.Matrix4(), q = new THREE.Quaternion(); F.forEach((f, i) => { M.compose(new THREE.Vector3(...f.pos), q, new THREE.Vector3(f.s, f.s, f.s)); kug.setMatrixAt(i, M); kug.setColorAt(i, new THREE.Color(f.farbe)); }); kug.castShadow = true; g.add(keineVerdeckung(kug));
    if (o.fest) { const W = []; for (let k = 0; k < 3; k++) for (let i = 0; i < 17; i++) { const u = i / 16, x = -6 + 12 * u, y = 5.5 - 1.1 * Math.sin(u * PI) + 0.1 * k, z = -2.4 + k * 2.6; W.push({ pos: [x, y, z], s: [0.3, 0.36, 0.03], rot: [0, 0, 45], farbe: pick(r, ['#ff5a4a', '#ffd23f', '#5fd0ff', '#7ddc6a', '#ff8fd0']) }); } g.add(wuerfel(ctx, W, { schatten: false, frei: true })); }
    for (const [x, y, z] of [[-3.6, 4.2, -2.6], [3.6, 4.2, -2.6], [-4.6, 3.7, 1.6], [4.6, 3.7, 1.6], [-1.9, 4.9, 0.6], [1.9, 4.9, 0.6]]) { const l = rotlaterne(ctx, 1.15, '#ffb43a'); l.position.set(x, y, z); g.add(l); g.add(keineVerdeckung(bau.kiste(0.03, 7.6 - y, 0.03, '#4a3a34', { pos: [x, (7.6 + y) / 2 + 0.2, z] }))); }
    // Strohlager
    const S = []; for (let i = 0; i < 40; i++) S.push({ pos: [3.6 + (r() - 0.5) * 1.9, 0.05 + r() * 0.14, 1.0 + (r() - 0.5) * 1.2], s: [0.6, 0.045, 0.05], rot: [0, r() * 180, (r() - 0.5) * 14], farbe: pick(r, ['#e8c66a', '#d8b455', '#f0d484']) }); g.add(wuerfel(ctx, S, { frei: true }));
    punktlicht(ctx, g, [0, 4.4, 0.4], { farbe: '#ffc983', basis: 10, weite: 15, abfall: 1.6 }); punktlicht(ctx, g, [0, 2.6, -5.6], { farbe: '#7fd6ff', basis: 9, weite: 10, abfall: 1.7 });
    return g;
  },
});

registriereOrt({
  name: 'meistertempel', aliase: ['master_temple', 'bergtempel'],
  beschreibung: 'Tempelhof des alten Meisters auf einem Berggipfel über den Wolken: Steinhof mit Sitzkissen, Lehrpodest, Pagode mit Vordertür und kleiner Hintertür, Laternen, Kiefern, Tor.',
  art: 'aussen', standard_licht: 'sagentag', schatten_radius: 11,
  kamera_grenzen: { min: [-14, 0.3, -4.6], max: [14, 14, 20] },
  parameter: { tor: { typ: 'bool', standard: false, beschreibung: 'Tor vorn (z = 9.4) zeigen – Kamera dann im Hof oder draußen davor' }, kissen: { typ: 'bool', standard: true, beschreibung: 'Reihen roter Sitzkissen im Hof' } },
  spots: {
    mitte: spot([0, 0, 1.6], 180, 'stehen', 'Hofmitte, Blick zum Podest'), podest: spot([0, 0.5, -1.9], 0, 'stehen', 'Lehrpodest'), links: spot([-2.2, 0, 1.6], 150, 'stehen', 'links im Hof'), rechts: spot([2.2, 0, 1.6], -150, 'stehen', 'rechts im Hof'),
    hintertuer: spot([5.7, 0, -1.4], 180, 'stehen', 'vor der kleinen Hintertür rechts'), tor: spot([0, 0, 8.6], 0, 'stehen', 'am Tor vorn'), rand: spot([-6.6, 0, 3.6], -60, 'stehen', 'Rand mit Wolkenblick'),
  },
  ansichten: {
    totale: { pos: [0, 4.4, 14.5], blick: [0, 2.7, -3], fov: 46, beschreibung: 'Hof mit Pagode' },
    hintertuer: { pos: [5.7, 1.6, 3.2], blick: [5.7, 1.5, -2.6], fov: 42, beschreibung: 'kleine Hintertür' },
  },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = [];
    const pl = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 10.5, 0.6, 48), bau.material('#b9b3a6', { rau: 0.95 })); pl.position.y = -0.3; pl.receiveShadow = true; g.add(pl);
    for (let i = -7; i <= 7; i++) for (let j = -5; j <= 8; j++) { const x = i * 1.25, z = j * 1.25; if (Math.hypot(x, z) > 9.8) continue; L.push(K(1.2, 0.04, 1.2, x, -0.01, z, hellig('#cfc8b8', (r() - 0.5) * 0.09))); }
    for (let i = 0; i < 40; i++) { const a = (i / 40) * 2 * PI, h = 2 + r() * 3; L.push(K(1.8, h, 1.6, Math.sin(a) * 10.4, -h - 0.02, Math.cos(a) * 10.4, pick(r, ['#8d8a92', '#7c7983', '#9b98a0']), (a * 180) / PI)); }
    L.push(K(4.6, 0.26, 2.7, 0, 0, -2.0, '#a5352b'), K(3.9, 0.24, 2.2, 0, 0.26, -2.0, '#c9473a'));
    if (o.kissen) for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) if (!(i === 2 && j === 0)) L.push(K(0.62, 0.13, 0.62, (i - 2) * 1.55, 0.02, 2.2 + j * 1.6, j ? '#d9862f' : '#c9473a', 45 * 0));
    g.add(wuerfel(ctx, L, { rau: 0.95 }));
    const p = pagode(ctx, { b: 7.2, t: 3.4, stufen: 3, h: 3.0 }); p.position.set(0, 0, -6.0); g.add(p);
    // Seitenhaus mit kleiner Hintertür
    const haus = bau.gruppe(bau.kiste(3.6, 2.7, 2.4, '#f0dfc2', { rund: 0.05, pos: [0, 1.35, 0] }), bau.kiste(1.12, 1.95, 0.1, '#7a1f1a', { rund: 0.03, pos: [0, 0.98, 1.22] }), bau.kiste(1.36, 0.14, 0.2, '#f0b93a', { pos: [0, 2.05, 1.24] }), bau.kugel(0.06, '#f0b93a', { metall: 0.4, pos: [0.36, 0.98, 1.31] }));
    haus.position.set(5.7, 0, -3.8); g.add(haus); const d = schwungdach(ctx, 5.0, 3.6, 1.5); d.position.set(5.7, 2.68, -3.8); g.add(d);
    if (o.tor) { const tor = himmelstor(ctx, { b: 4.6, h: 4.6, dach: '#1f8a86', schild: false }); tor.position.set(0, 0, 9.4); g.add(keineVerdeckung(tor)); }
    for (const [x, z] of [[-3.6, -3.0], [3.4, -3.2], [-6.4, -0.6], [-7.2, 5.2], [7.4, 4.4]]) { const l = rotlaterne(ctx, 1.05); l.position.set(x, 2.35, z); g.add(bau.kiste(0.1, 2.7, 0.1, '#5a3a28', { pos: [x, 1.35, z - 0.16] }), l); }
    // Kiefern: Stämme und flache Kronen
    const S = [], N = []; for (const [x, z, s] of [[-7.4, -3.4, 1.2], [8.2, 0.4, 1.0], [-8.4, 2.2, 0.8], [-5.0, -7.4, 1.3], [7.4, -6.6, 1.2]]) { S.push(K(0.36 * s, 3.0 * s, 0.36 * s, x, 0, z, '#5b3b2a', 20), { pos: [x + 0.5 * s, 2.3 * s, z], s: [0.22 * s, 1.5 * s, 0.22 * s], rot: [0, 0, -50], farbe: '#5b3b2a' }); for (const [dx, y, b] of [[0, 3.1, 2.3], [1.0, 2.7, 1.5], [-0.35, 3.7, 1.6]]) N.push(K(b * s, 0.42 * s, b * 0.8 * s, x + dx * s, y * s, z, pick(r, ['#2f7d4a', '#38905a', '#276b3e']), r() * 60)); }
    g.add(wuerfel(ctx, S), wuerfel(ctx, N, { frei: true }));
    g.add(wolkenmeer(ctx, { n: 70, r0: 13, r1: 60, y: -5.2, dy: 2, s0: 3, s1: 6.5 }), fernberge(ctx, { y: -7, R: 90, n: 12, h0: 16, h1: 40, farben: ['#7f9bb8', '#8fabc6', '#718dab'] }));
    g.add(schwebefelsen(ctx, [{ pos: [-15, 7, -20], s: 1.8 }, { pos: [16, 10, -24], s: 2.3 }]));
    void saeule; return g;
  },
});
