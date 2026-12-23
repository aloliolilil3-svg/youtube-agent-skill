// Himmels-Schauplätze der Serien 093/094: Himmelsreich (Wolkenboden, Palast, Tor), Himmelsweite (nur Wolken, Fluglandschaft,
// wahlweise Weltkugel/Meer), Riesen-Meer (Mini-Welt für Riesen) und Ashuras Palast am Meer. Eigene Entwürfe.
import { registriereOrt } from '../registry.js';
import { spot, keineVerdeckung, punktlicht } from '../bibliothek/teile.js';
import { himmelskugel } from '../bibliothek/weltall_teile.js';
import { K, wuerfel, berg, wolkenmeer, pagode, himmelstor, rotlaterne, schwebefelsen, meer, fernberge, saeule, pfirsichbaeume, himmelswolken, PI, pick } from '../bibliothek/sagen.js';
import { hellig } from '../farben.js';

const GOLD = '#f2b632';
registriereOrt({
  name: 'himmelsreich', aliase: ['heaven_palace', 'wolkenreich'],
  beschreibung: 'Das Himmelsreich: Platz aus hellen Steinplatten auf einem Wolkenmeer, dahinter der große Palast, seitlich Säulen und Laternen, schwebende Felsen; „tor“ = großes Himmelstor hinten statt Palast (Textfläche „tor“), „thron“ = Thron des Himmels in der Mitte hinten, „zerstoert“ = Vision vom Angriff.',
  art: 'aussen', standard_licht: 'himmelslicht', schatten_radius: 12,
  kamera_grenzen: { min: [-22, -4, -7], max: [22, 20, 28] },
  parameter: {
    aufbau: { typ: 'wahl', werte: ['palast', 'tor', 'thron', 'rand', 'garten'], standard: 'palast', beschreibung: 'palast = großer Palast hinten; tor = Himmelstor; thron = Thronhalle; rand = Wolkenrand zum Hinunterschauen; garten = Pfirsichgarten mit Tor' },
    zerstoert: { typ: 'bool', standard: false, beschreibung: 'umgestürzte Säulen und Trümmer' },
  },
  spots: {
    mitte: spot([0, 0, 1.0], 0, 'stehen', 'Platzmitte'), links: spot([-2.4, 0, 1.0], 35, 'stehen', 'links'), rechts: spot([2.4, 0, 1.0], -35, 'stehen', 'rechts'), hinten: spot([0, 0, -3.2], 0, 'stehen', 'hinten vor dem Palast'),
    thron: spot([0, 1.3, -4.4], 0, 'stehen', 'auf der Thronstufe (aufbau thron)'), rand: spot([0, 0, 4.6], 0, 'stehen', 'vorderer Wolkenrand'), rand_links: spot([-1.1, 0, 4.4], 10, 'stehen', 'Rand links'), rand_rechts: spot([1.1, 0, 4.4], -10, 'stehen', 'Rand rechts'),
  },
  ansichten: {
    totale: { pos: [0, 3.6, 15], blick: [0, 3.2, -6], fov: 46, beschreibung: 'Platz mit Palast' },
    rand: { pos: [0, -1.2, 9.4], blick: [0, 1.4, 3.8], fov: 44, beschreibung: 'von unten auf den Wolkenrand' },
  },
  textflaechen: { tor: { beschreibung: 'Schild am Himmelstor (aufbau tor/garten)' } },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = [], z0 = o.zerstoert;
    for (let i = -6; i <= 6; i++) for (let j = -5; j <= 4; j++) { const x = i * 1.35, z = j * 1.35 - 0.4; if (Math.hypot(x * 0.9, z) > 7.2) continue; L.push(K(1.3, 0.34, 1.3, x, -0.34 - (z0 ? r() * 0.12 : 0), z, hellig((i + j) % 2 ? '#fff4e2' : '#f3dfc4', (r() - 0.5) * 0.04), z0 ? (r() - 0.5) * 9 : 0)); }
    for (let i = 0; i < 26; i++) { const a = (i / 26) * 2 * PI; L.push(K(1.2, 0.5, 0.42, Math.sin(a) * 8.0, -0.42, Math.cos(a) * 7.0 - 0.4, '#e6c98a', (a * 180) / PI)); }
    // Säulenreihen
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const x = sx * (5.4 + i * 0.35), z = -4.6 + i * 3.1; if (z0 && (i + (sx > 0 ? 1 : 0)) % 2) { const s = saeule(ctx, 3.6, 0.3); s.rotation.z = PI / 2 * 0.96; s.position.set(x + sx * 1.6, 0.34, z); g.add(s); continue; } g.add(saeule(ctx, 4.3, 0.3, '#c8322b', GOLD, x, z)); if (!z0) { const l = rotlaterne(ctx, 1.1, '#ffb43a'); l.position.set(x - sx * 0.7, 3.2, z); g.add(l); } }
    if (o.aufbau === 'palast' || o.aufbau === 'rand') { const p = pagode(ctx, { b: 9, t: 4, stufen: 3, h: 3.2, dach: '#e2a92b', wand: '#fff1dc' }); p.position.set(0, 0, -11.5); if (z0) p.rotation.z = 0.07; g.add(p); for (const sx of [-1, 1]) { const q = pagode(ctx, { b: 4.4, t: 3, stufen: 2, h: 2.5, dach: '#2a9d94', wand: '#fff1dc' }); q.position.set(sx * 9.6, -0.4, -9.6); q.rotation.y = -sx * 0.35; g.add(q); } }
    let tafel = null;
    if (o.aufbau === 'tor' || o.aufbau === 'garten') { const t = himmelstor(ctx, { b: 6.4, h: 6.2 }); t.position.set(0, 0, -6.4); if (z0) t.rotation.z = 0.05; g.add(t); tafel = t.userData.tafel; }
    if (o.aufbau === 'tor') { const p = pagode(ctx, { b: 9, t: 4, stufen: 3, h: 3.4, dach: '#e2a92b', wand: '#fff1dc' }); p.position.set(0, 1.5, -24); g.add(p); }
    if (o.aufbau === 'garten') g.add(pfirsichbaeume(ctx, [{ x: -4.6, z: -2.4, s: 1.15 }, { x: 4.7, z: -2.2, s: 1.2 }, { x: -6.4, z: 1.8, s: 1.0 }, { x: 6.5, z: 2.0, s: 1.0 }, { x: -8.2, z: -5.6, s: 1.3 }, { x: 8.4, z: -5.4, s: 1.3 }], { fruechte: 9, frucht: 0.3, glut: 0.35 }));
    if (o.aufbau === 'thron') {
      L.push(K(7.4, 0.44, 3.6, 0, 0, -4.9, '#c9473a'), K(6.0, 0.44, 2.9, 0, 0.44, -5.1, '#d9574a'), K(4.6, 0.42, 2.2, 0, 0.88, -5.3, '#e2695c'));
      g.add(bau.kiste(2.3, 3.4, 0.4, GOLD, { rund: 0.1, metall: 0.45, rau: 0.35, pos: [0, 3.0, -6.3] }), bau.kiste(1.7, 2.6, 0.42, '#a81f1c', { rund: 0.08, pos: [0, 2.7, -6.26] }), bau.kiste(0.36, 0.7, 1.3, GOLD, { rund: 0.08, metall: 0.45, rau: 0.35, pos: [-1.05, 1.62, -5.7] }), bau.kiste(0.36, 0.7, 1.3, GOLD, { rund: 0.08, metall: 0.45, rau: 0.35, pos: [1.05, 1.62, -5.7] }), bau.kugel(0.34, '#ffe08a', { leuchten: 0.9, leucht_farbe: '#ffc23d', pos: [0, 5.0, -6.3] }));
      const w = bau.kiste(15, 7.4, 0.4, '#8f1f24', { rund: 0.05, pos: [0, 3.6, -7.2] }); g.add(w); for (let i = 0; i < 7; i++) g.add(bau.kiste(0.3, 7.4, 0.3, GOLD, { rund: 0.05, metall: 0.4, rau: 0.4, pos: [(i - 3) * 2.4, 3.6, -6.9] }));
    }
    if (z0) for (let i = 0; i < 44; i++) { const a = r() * 2 * PI, d = 1.5 + r() * 6; L.push(K(0.2 + r() * 0.7, 0.15 + r() * 0.4, 0.2 + r() * 0.6, Math.sin(a) * d, 0, Math.cos(a) * d - 0.6, pick(r, ['#c8322b', '#f3dfc4', '#e2a92b', '#8f6a5a']), r() * 90)); }
    g.add(wuerfel(ctx, L, { rau: 0.7 }));
    g.add(wolkenmeer(ctx, { n: 100, r0: 7.6, r1: 46, y: -1.9, dy: 0.9, s0: 1.8, s1: 4.2, hoch: 0.35, farbe: z0 ? '#c98a86' : '#fff8f4', leucht: z0 ? '#ff8a6a' : '#ffeadd', glut: z0 ? 0.2 : 0.35 }));
    if (!z0) g.add(schwebefelsen(ctx, [{ pos: [-13, 6, -16], s: 1.6 }, { pos: [14, 8, -19], s: 2.0 }, { pos: [-20, 11, -30], s: 2.6 }], { kappe: ['#ffd76a', '#ffe08a'] }));
    if (tafel) ctx.textflaeche('tor', tafel, { farbe: '#ffe08a', grund: '#12325a' });
    return g;
  },
});

registriereOrt({
  name: 'himmelsweite', aliase: ['cloud_sky', 'flugwelt'],
  beschreibung: 'Weite Fluglandschaft für Wolkenritte und Sprünge: Wolken ringsum, unten Meer mit Inseln („unten: meer“), eine große Weltkugel („kugel“) oder nur Wolken („wolken“).',
  art: 'aussen', standard_licht: 'sagentag', schatten_radius: 10,
  kamera_grenzen: { min: [-60, -12, -50], max: [60, 60, 60] },
  parameter: { unten: { typ: 'wahl', werte: ['meer', 'kugel', 'wolken'], standard: 'meer', beschreibung: 'was unter den Wolken liegt' }, tiefe: { typ: 'zahl', min: 0.1, max: 40, standard: 11, beschreibung: '„meer“: so weit liegt der Meeresspiegel unter y = 0 (0.3 = Bootsfahrt auf dem Meer)' } },
  spots: { mitte: spot([0, 0, 0], 90, 'schweben', 'freie Luft'), links: spot([-9, -0.5, 0], 90, 'schweben', 'links im Bild'), rechts: spot([9, 1.2, 0], 90, 'schweben', 'rechts im Bild') },
  ansichten: { totale: { pos: [0, 1.5, 13], blick: [0, 0.6, 0], fov: 46, beschreibung: 'Seitenblick auf den Flug' } },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group();
    if (o.unten === 'meer') { g.add(meer(ctx, -o.tiefe, '#2f93cf', 260), fernberge(ctx, { y: -o.tiefe, R: 120, n: 12, h0: 12, h1: 30 })); for (let i = 0; i < 9; i++) { const x = -50 + i * 13 + r() * 6, z = -14 - r() * 34; g.add(berg(ctx, { R: 2.2 + r() * 2.2, h: 2.4 + r() * 4, schichten: 3, x, z: o.tiefe < 3 ? z - 22 : z, y: -o.tiefe - 0.2, gras: ['#6fc04a', '#5cad3e'] })); } }
    if (o.unten === 'kugel') {
      const R = 16, k = new THREE.Mesh(new THREE.IcosahedronGeometry(R, 5), bau.material('#2f8ed6', { rau: 0.5 })); k.position.y = -R - 1.6; g.add(keineVerdeckung(k));
      const L = []; for (let i = 0; i < 900; i++) { const a = i * 2.39996, y = 1 - (2 * (i + 0.5)) / 900, q = Math.sqrt(1 - y * y), n = Math.sin(a * 0.9 + y * 5) + Math.sin(y * 9 + a * 0.23) + Math.sin(a * 2.1 - y * 4); if (n < -0.15) continue; const v = new THREE.Vector3(Math.sin(a) * q, y, Math.cos(a) * q); const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v)); const h = 0.5 + r() * 0.9; L.push({ pos: [v.x * (R + h * 0.3), -R - 1.6 + v.y * (R + h * 0.3), v.z * (R + h * 0.3)], s: [1.95, h, 1.95], rot: [(e.x * 180) / PI, (e.y * 180) / PI, (e.z * 180) / PI], farbe: pick(r, y < -0.86 ? ['#ffffff'] : ['#6fc04a', '#5cad3e', '#8fd06a', '#d8c27a']) }); } g.add(wuerfel(ctx, L, { frei: true }));
      g.add(himmelskugel(ctx, 240, 1));
    }
    const wl = []; for (let i = 0; i < 30; i++) wl.push({ pos: [-46 + i * 3.2 + r() * 2, -4.6 + r() * 2.2 + (i % 5 === 0 ? 7 : 0), -9 - r() * 22], s: [2 + r() * 2.4, 1 + r() * 0.9, 1.6 + r()] }); for (let i = 0; i < 16; i++) wl.push({ pos: [-44 + i * 6 + r() * 3, -5.4 - r(), 3 + r() * 7], s: [2 + r() * 2, 0.9 + r() * 0.6, 1.6] });
    if (o.unten === 'meer' && o.tiefe < 3) { g.add(himmelswolken(ctx, [[-16, 9, -34, 4], [13, 12, -40, 5], [34, 8, -44, 4.5], [-36, 13, -46, 5]])); const S = []; for (let i = 0; i < 160; i++) S.push({ pos: [(r() - 0.5) * 70, -o.tiefe + 0.01, 8 - r() * 46], s: [0.7 + r() * 1.4, 0.03, 0.09], farbe: pick(r, ['#8fd3f2', '#c9eeff', '#5fb4e0']) }); g.add(wuerfel(ctx, S, { schatten: false, frei: true })); } else if (o.unten !== 'kugel') g.add(wolkenmeer(ctx, { n: 0, liste: wl }));
    if (o.unten === 'wolken') g.add(wolkenmeer(ctx, { n: 110, r0: 0, r1: 90, y: -9, dy: 2, s0: 4, s1: 9 }));
    return g;
  },
});

registriereOrt({
  name: 'riesenmeer', aliase: ['giant_sea', 'miniwelt'],
  beschreibung: 'Das Meer aus Sicht eines Riesen (alles winzig): Wasser bis zum Horizont, kleine Inseln mit Häuschen und Leuchtturm, Segelschiffchen, Wölkchen auf Brusthöhe. Der Riese steht mit den Knien im Wasser (Wasserlinie bei y = 0.52).',
  art: 'aussen', standard_licht: 'sagentag', schatten_radius: 9,
  kamera_grenzen: { min: [-20, 0.62, -12], max: [20, 14, 24] },
  parameter: { schiffe: { typ: 'ganzzahl', min: 0, max: 14, standard: 8, beschreibung: 'Zahl der Segelschiffchen' } },
  spots: { mitte: spot([0, 0, 0], 0, 'stehen', 'Riese im Wasser'), links: spot([-2.6, 0, -0.4], 30, 'stehen', 'zweiter Riese links'), rechts: spot([2.6, 0, -0.4], -30, 'stehen', 'zweiter Riese rechts') },
  ansichten: { totale: { pos: [0, 1.5, 8.4], blick: [0, 1.5, 0], fov: 42, beschreibung: 'Riese im Meer' }, schiff: { pos: [1.7, 0.72, 3.6], blick: [0, 1.9, 0], fov: 50, beschreibung: 'von einem Schiffchen hoch zum Riesen' } },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), y = 0.52, L = [], S = [];
    g.add(meer(ctx, y, '#2a86c4', 160)); for (let i = 0; i < 150; i++) { const a = r() * 2 * PI, d = 1.2 + r() * 16; L.push({ pos: [Math.sin(a) * d, y + 0.004, Math.cos(a) * d], s: [0.22 + r() * 0.4, 0.012, 0.035], farbe: pick(r, ['#8fd3f2', '#c9eeff', '#5fb4e0']) }); }
    const insel = (x, z, s, t) => { for (let i = 0; i < 9; i++) { const a = (i / 9) * 2 * PI; L.push(K(0.5 * s, 0.2 * s, 0.5 * s, x + Math.sin(a) * 0.5 * s, y - 0.06 * s, z + Math.cos(a) * 0.4 * s, '#ecd9a0', r() * 90)); } L.push(K(0.95 * s, 0.22 * s, 0.8 * s, x, y + 0.04 * s, z, '#6fc04a', 20)); if (t === 'dorf') for (let i = 0; i < 4; i++) { const hx = x + (i - 1.5) * 0.24 * s, hz = z + (r() - 0.5) * 0.3 * s; L.push(K(0.16 * s, 0.14 * s, 0.14 * s, hx, y + 0.26 * s, hz, pick(r, ['#ffffff', '#ffe9c2', '#ffd9d0'])), { pos: [hx, y + 0.45 * s, hz], s: [0.14 * s, 0.14 * s, 0.16 * s], rot: [0, 0, 45], farbe: pick(r, ['#d9463a', '#c86a2c', '#3f7fd0']) }); } else if (t === 'turm') { for (let i = 0; i < 5; i++) L.push(K(0.16 * s, 0.15 * s, 0.16 * s, x, y + (0.25 + 0.15 * i) * s, z, i % 2 ? '#e2453a' : '#ffffff')); L.push(K(0.12 * s, 0.1 * s, 0.12 * s, x, y + 1.0 * s, z, '#ffe27a')); } else { L.push(K(0.36 * s, 0.4 * s, 0.34 * s, x, y + 0.2 * s, z, '#8d8a92', 30), K(0.24 * s, 0.3 * s, 0.22 * s, x + 0.05, y + 0.55 * s, z, '#a5a2aa', 10), K(0.26 * s, 0.06 * s, 0.24 * s, x + 0.05, y + 0.84 * s, z, '#ffffff', 10)); } };
    const WK = []; insel(-1.9, 1.3, 0.8, 'dorf'); insel(2.3, 0.4, 0.95, 'turm'); insel(-3.6, -2.4, 1.5, 'berg'); insel(3.9, -3.0, 1.7, 'berg'); insel(1.2, -4.4, 1.3, 'dorf'); insel(-6.2, -6.4, 2.6, 'berg'); insel(7.4, -7.2, 2.8, 'berg'); insel(-1.4, -8.4, 2.0, 'turm');
    for (let i = 0; i < o.schiffe; i++) { const a = i * 2.4 + 0.6, d = 1.5 + (i % 4) * 0.85, x = Math.sin(a) * d, z = Math.cos(a) * d + 0.6, w = r() * 360; const q = new THREE.Group(); q.add(bau.kiste(0.15, 0.045, 0.06, '#8a5530', { rund: 0.015 }), bau.kiste(0.008, 0.16, 0.008, '#5a3a22', { pos: [0, 0.1, 0] }), bau.kiste(0.095, 0.105, 0.008, pick(r, ['#ffffff', '#ffe9c2', '#ff9a8a']), { pos: [0, 0.115, 0.006] })); q.position.set(x, y + 0.025, z); q.rotation.y = (w * PI) / 180; g.add(q); }
    g.add(wuerfel(ctx, L, { rund: 0.05 })); void S;
    for (const [x, yy, z, s] of [[-3.0, 1.75, -1.6, 0.3], [3.2, 2.05, -2.0, 0.34], [-1.3, 2.75, -3.2, 0.3], [1.9, 1.5, 1.6, 0.16], [-6, 2.6, -7, 0.7], [6.4, 3.4, -8, 0.8], [0.6, 4.2, -9, 0.7], [-2.5, 1.55, 1.9, 0.13]]) WK.push([x, yy, z, s * 1.5]); g.add(himmelswolken(ctx, WK, '#f2f5fb', 0.14));
    g.add(fernberge(ctx, { y: y - 0.5, R: 60, n: 15, h0: 2, h1: 6 }));
    return g;
  },
});

registriereOrt({
  name: 'asurapalast', aliase: ['asura_palace', 'zornpalast'],
  beschreibung: 'Ashuras Palast am Meer: große Terrasse aus dunkelrotem Stein mit goldenen Säulen, Stufen-Thron, Laternen, Meer und ferne Berge dahinter. „fest“ = Hochzeitsfest mit Lichterketten, Tafeln und rotem Teppich; „nacht_bett“ = Kinderbett aus Wolken statt Fest.',
  art: 'aussen', standard_licht: 'abendrot_hell', schatten_radius: 11,
  kamera_grenzen: { min: [-15, 0.3, -6.4], max: [15, 14, 20] },
  parameter: {
    fest: { typ: 'bool', standard: false, beschreibung: 'Lichterketten, Tafeln, roter Teppich, Blüten' },
    bett: { typ: 'bool', standard: false, beschreibung: 'großes Wolken-Kinderbett in der Mitte (Spot „bett“)' },
    banner: { typ: 'bool', standard: false, beschreibung: 'Kriegsbanner an den Säulen' },
  },
  spots: {
    mitte: spot([0, 0, 1.2], 0, 'stehen', 'Terrassenmitte'), links: spot([-2.5, 0, 1.0], 35, 'stehen', 'links'), rechts: spot([2.5, 0, 1.0], -35, 'stehen', 'rechts'), thron: spot([0, 1.2, -3.8], 0, 'stehen', 'auf den Stufen vor dem Thron'),
    bett: spot([0, 0.72, -0.6], 0, 'liegen', 'im Wolkenbett', 0.72), hinten_rechts: spot([4.6, 0, -1.6], -40, 'stehen', 'hinten rechts am Rand'), vorne: spot([0, 0, 5.4], 180, 'stehen', 'vorn auf dem Teppich'),
  },
  ansichten: { totale: { pos: [0, 3.4, 13.5], blick: [0, 2.4, -3], fov: 46, beschreibung: 'ganze Terrasse' } },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = [];
    for (let i = -6; i <= 6; i++) for (let j = -4; j <= 6; j++) L.push(K(1.36, 0.4, 1.36, i * 1.4, -0.4, j * 1.4, hellig((i + j) % 2 ? '#8f3a38' : '#7c2f31', (r() - 0.5) * 0.05)));
    for (let i = -7; i <= 7; i++) L.push(K(1.3, 0.55, 0.5, i * 1.4, 0, -6.4, i % 2 ? '#d9a531' : '#a8443c'), K(1.3, 5, 0.9, i * 1.4, -5.3, 9.4, '#6a2a2c'));
    for (const sx of [-1, 1]) for (let j = -4; j <= 6; j++) L.push(K(0.5, 0.55, 1.3, sx * 9.4, 0, j * 1.4, j % 2 ? '#d9a531' : '#a8443c'));
    L.push(K(6.6, 0.42, 3.4, 0, 0, -4.2, '#a8443c'), K(5.2, 0.42, 2.7, 0, 0.42, -4.4, '#bb5247'), K(3.9, 0.38, 2.0, 0, 0.84, -4.6, '#cc6455'));
    if (o.fest) { L.push(K(1.9, 0.03, 10.5, 0, 0.01, 3.0, '#e2362f')); for (const sx of [-1, 1]) { L.push(K(1.1, 0.1, 4.6, sx * 6.6, 0.8, 1.4, '#ffe9c9')); for (const z of [-0.6, 3.4]) L.push(K(0.5, 0.8, 0.5, sx * 6.6, 0, z, '#8a4a2c')); for (let i = 0; i < 16; i++) L.push(K(0.2 + r() * 0.14, 0.16 + r() * 0.26, 0.2 + r() * 0.1, sx * 6.6 + (r() - 0.5) * 0.7, 0.9, -0.6 + r() * 4, pick(r, ['#ffd23f', '#ff8f6a', '#ffffff', '#8ccf4d', '#ff6fa8']), r() * 90)); } }
    if (o.bett) { for (let i = 0; i < 9; i++) { const a = (i / 9) * 2 * PI; void a; } L.push(K(2.6, 0.32, 1.7, 0, 0.05, -0.6, '#d9a531')); }
    g.add(wuerfel(ctx, L, { rau: 0.75 }));
    if (o.bett) { const W = []; for (const [x, y, z, s] of [[-0.9, 0.5, -0.6, 0.55], [0.9, 0.5, -0.6, 0.55], [0, 0.45, -0.6, 0.75], [-0.5, 0.45, -1.1, 0.5], [0.5, 0.45, -1.1, 0.5], [-0.5, 0.42, -0.1, 0.45], [0.5, 0.42, -0.1, 0.45], [-1.15, 0.8, -0.8, 0.4], [1.15, 0.8, -0.8, 0.4]]) W.push([x, y, z, s * 0.62]); g.add(himmelswolken(ctx, W, '#b9c4e6', 0.03)); g.add(bau.kiste(0.95, 0.16, 0.42, '#ffd9ea', { rund: 0.08, pos: [0, 0.86, -1.18] })); }
    // Thronlehne: aufgehende goldene Strahlen
    g.add(bau.kiste(2.4, 3.2, 0.42, '#d9a531', { rund: 0.1, metall: 0.45, rau: 0.35, pos: [0, 2.8, -5.5] }), bau.kiste(1.8, 2.5, 0.44, '#5e1d24', { rund: 0.08, pos: [0, 2.6, -5.46] }));
    for (let i = -3; i <= 3; i++) { const s = bau.kiste(0.24, 1.6 - Math.abs(i) * 0.14, 0.2, '#f2b632', { rund: 0.05, metall: 0.45, rau: 0.35 }); s.position.set(Math.sin(i * 0.36) * 1.9, 4.0 + Math.cos(i * 0.36) * 0.9, -5.55); s.rotation.z = -i * 0.36; g.add(s); }
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const x = sx * (5.2 + (i === 2 ? 1.6 : 0)), z = -4.8 + i * 3.6; g.add(saeule(ctx, 4.8, 0.32, '#5e1d24', GOLD, x, z)); if (o.banner) { g.add(bau.kiste(0.9, 2.3, 0.06, '#c8261e', { rund: 0.02, pos: [x, 3.1, z + 0.42] }), bau.kiste(0.3, 0.9, 0.07, '#ffce54', { rund: 0.04, pos: [x, 3.2, z + 0.43], rot: [0, 0, 45] })); } else { const l = rotlaterne(ctx, 1.25, o.fest ? '#ffb43a' : '#ff5a3a'); l.position.set(x - sx * 0.75, 3.6, z); g.add(l); } }
    if (o.fest) { const W = []; for (let k = 0; k < 4; k++) for (let i = 0; i <= 22; i++) { const u = i / 22, x = -5.4 + 10.8 * u; W.push({ pos: [x, 4.75 - 0.95 * Math.sin(u * PI), -4.6 + k * 2.5], s: 0.12, farbe: pick(r, ['#ffe27a', '#ffb4d0', '#a8ecff', '#ffd0a0']) }); } g.add(wuerfel(ctx, W, { schatten: false, frei: true, leuchten: 0.8, leucht_farbe: '#ffcf8a' })); }
    g.add(meer(ctx, -5.2, '#2d6fa8'), fernberge(ctx, { y: -5.2, R: 92, n: 15, h0: 10, h1: 26, farben: ['#8a6a8e', '#775a80', '#9b7a9a'] }));
    g.add(himmelswolken(ctx, [[-17, 11, -42, 5], [18, 15, -46, 6], [-3, 21, -54, 5], [30, 8, -44, 4.6], [-31, 7, -44, 4.4]], '#e6c3c0', 0.08));
    punktlicht(ctx, g, [0, 4.6, 0.6], { farbe: '#ffc983', basis: o.fest ? 12 : 6, weite: 16, abfall: 1.6 });
    return g;
  },
});
void keineVerdeckung;
