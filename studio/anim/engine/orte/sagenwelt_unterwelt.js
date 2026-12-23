// Schauplätze der Serie 093 „Monkey King“, Teil 2: Palast des Drachenkönigs unter dem Meer und das Amt der Toten.
// Eigene Entwürfe nach der alten Sage; bewegte Dinge (Fische, wartende Geister, Säule) sind Requisiten.
import { registriereOrt } from '../registry.js';
import { spot, keineVerdeckung, punktlicht } from '../bibliothek/teile.js';
import { K, wuerfel, pagode, saeule, PI, pick } from '../bibliothek/sagen.js';
import { hellig } from '../farben.js';

const GOLD = '#f0b93a';
/** Korallenbaum aus Würfeln: Stamm mit Ästen. */
function koralle(ctx, L, x, z, s, f) {
  const r = ctx.zufall; L.push(K(0.26 * s, 0.9 * s, 0.26 * s, x, 0, z, f, r() * 90));
  for (let i = 0; i < 6; i++) { const a = (i / 6) * 2 * PI + r(), n = 2 + Math.floor(r() * 2); let X = x, Y = (0.45 + r() * 0.5) * s, Z = z; for (let j = 0; j < n; j++) { X += Math.sin(a) * 0.24 * s; Z += Math.cos(a) * 0.16 * s; Y += 0.26 * s; L.push({ pos: [X, Y, Z], s: [0.2 * s, 0.34 * s, 0.2 * s], rot: [0, (a * 180) / PI, 0], farbe: hellig(f, j * 0.09) }); } L.push({ pos: [X, Y + 0.24 * s, Z], s: [0.24 * s, 0.2 * s, 0.24 * s], farbe: hellig(f, 0.28) }); }
}

registriereOrt({
  name: 'drachenpalast', aliase: ['dragon_palace', 'meerespalast'],
  beschreibung: 'Palast des Drachenkönigs auf dem Meeresgrund: Saal ohne Dach aus türkisen Platten, Muschel-Thron links, freier Platz für die Riesen-Säule rechts hinten (Spot „saeule“), Korallenbäume, Gold-Schätze, Seetang, Türme im Hintergrund.',
  art: 'aussen', standard_licht: 'unterwasser', schatten_radius: 11,
  kamera_grenzen: { min: [-12, 0.25, -5.4], max: [12, 13, 18] },
  parameter: { schaetze: { typ: 'bool', standard: true, beschreibung: 'Goldhaufen und Truhen neben dem Thron' } },
  spots: {
    mitte: spot([0, 0, 1.4], 0, 'stehen', 'Saalmitte'), links: spot([-2.0, 0, 1.2], 35, 'stehen', 'links'), rechts: spot([2.0, 0, 1.2], -35, 'stehen', 'rechts'),
    thron: spot([-3.4, 0.9, -3.0], 20, 'stehen', 'auf den Stufen vor dem Muschel-Thron'), vor_thron: spot([-1.9, 0, 0.2], 200, 'stehen', 'vor dem Thron'),
    saeule: spot([2.8, 0, -3.9], 0, 'ablage', 'Platz der Riesen-Säule', 0), vor_saeule: spot([2.6, 0, -0.8], 180, 'stehen', 'vor der Säule'), eingang: spot([0, 0, 8.0], 180, 'stehen', 'Eingang vorn'),
  },
  ansichten: {
    totale: { pos: [0, 3.6, 13.5], blick: [0, 2.7, -3], fov: 48, beschreibung: 'ganzer Saal' },
    thron: { pos: [-2.2, 1.9, 3.2], blick: [-3.4, 2.0, -3.4], fov: 44, beschreibung: 'Muschel-Thron' },
  },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = [], KO = [], Gd = [];
    const sand = new THREE.Mesh(new THREE.CircleGeometry(60, 48), bau.material('#3f8f96', { rau: 1 })); sand.rotation.x = -PI / 2; sand.position.y = -0.36; sand.receiveShadow = true; g.add(sand);
    for (let i = -6; i <= 6; i++) for (let j = -4; j <= 7; j++) { if (Math.abs(i) === 6 && r() < 0.3) continue; const weg = Math.abs(i) <= 1; L.push(K(1.42, 0.3, 1.42, i * 1.46, -0.3, j * 1.46, hellig(weg ? ((i + j) % 2 ? '#e9d9a8' : '#dcc88f') : ((i + j) % 2 ? '#2c8f96' : '#257f88'), (r() - 0.5) * 0.06))); }
    // Thron: Stufen und offene Riesenmuschel
    L.push(K(4.2, 0.32, 3.0, -3.4, 0, -3.2, '#e6c98a'), K(3.4, 0.3, 2.4, -3.4, 0.32, -3.4, '#f0d9a2'), K(2.7, 0.28, 1.9, -3.4, 0.62, -3.6, '#f7e6bb'));
    for (let i = -4; i <= 4; i++) { const a = i * 0.3, b = bau.kiste(0.44, 2.5 - Math.abs(i) * 0.14, 0.2, i % 2 ? '#f79ac0' : '#fbb9d2', { rund: 0.12, rau: 0.45 }); b.position.set(-3.4 + Math.sin(a) * 1.25, 0.95 + Math.cos(a) * 1.35, -4.55 - Math.abs(i) * 0.02); b.rotation.set(-0.08, 0, -a); g.add(b); }
    g.add(bau.kiste(1.9, 0.5, 1.0, '#f7a3c4', { rund: 0.2, pos: [-3.4, 1.12, -4.2] })); for (const sx of [-1, 1]) g.add(bau.kugel(0.3, '#fff6ee', { ikosaeder: false, metall: 0.2, rau: 0.15, leuchten: 0.25, leucht_farbe: '#ffe6f0', pos: [-3.4 + sx * 1.35, 1.2, -3.7] }));
    // Sockel der Säule: Steinring mit Zeichen
    for (let i = 0; i < 10; i++) { const a = (i / 10) * 2 * PI; L.push(K(0.62, 0.34, 0.5, 2.8 + Math.sin(a) * 1.18, 0, -3.9 + Math.cos(a) * 1.18, i % 2 ? '#5d7f8c' : '#6f93a0', (a * 180) / PI)); }
    // Säulen und Korallen
    for (const [x, z] of [[-6.6, -4.8], [6.8, -4.8], [-7.6, 0.4], [7.6, 0.4], [-7.6, 5.6], [7.6, 5.6]]) g.add(saeule(ctx, 5.6, 0.36, '#c2413a', GOLD, x, z));
    for (const [x, z, s, f] of [[-6.2, -2.4, 1.7, '#ff6f7d'], [5.6, -2.2, 1.6, '#ff9a4a'], [-0.2, -5.2, 1.9, '#e8559a'], [-8.6, 2.8, 2.0, '#ffb04a'], [8.8, 3.0, 2.0, '#ff6f7d'], [6.4, 7.6, 1.2, '#e8559a'], [-6.4, 7.8, 1.2, '#ff9a4a'], [-10.5, -4, 2.6, '#c65ad0'], [10.8, -4.5, 2.6, '#c65ad0']]) koralle(ctx, KO, x, z, s, f);
    // Seetang: hohe Streifen am Rand
    for (let i = 0; i < 90; i++) { const a = r() * 2 * PI, d = 11.5 + r() * 14, x = Math.sin(a) * d, z = Math.cos(a) * d; if (z > 9) continue; let y = -0.3; const n = 4 + Math.floor(r() * 6), f = pick(r, ['#2f9a5a', '#3fae62', '#26864f']); for (let j = 0; j < n; j++) { KO.push({ pos: [x + Math.sin(j * 0.9 + a) * 0.18, y + 0.4, z], s: [0.3, 0.86, 0.1], rot: [0, r() * 40, 0], farbe: hellig(f, j * 0.03) }); y += 0.8; } }
    if (o.schaetze) { for (const [cx, cz, R, n] of [[-5.9, -0.9, 0.9, 40], [-1.0, -3.9, 0.8, 34], [5.0, -4.3, 0.8, 30]]) for (let i = 0; i < n; i++) { const a = r() * 2 * PI, d = Math.sqrt(r()) * R, h = (1 - d / R) * 0.75; Gd.push({ pos: [cx + Math.sin(a) * d, h * (0.4 + r() * 0.6) + 0.05, cz + Math.cos(a) * d], s: [0.2 + r() * 0.1, 0.07, 0.2 + r() * 0.1], rot: [r() * 40 - 20, r() * 180, r() * 40 - 20], farbe: pick(r, ['#ffcf3f', '#ffbe2a', '#ffe07a', '#7fe8ff', '#ff7a9a']) }); } }
    // ferner Hintergrund: Türme und Felsen
    for (const [x, z, s] of [[-13, -20, 1.5], [12, -23, 1.9], [-1.5, -28, 2.3]]) { const p = pagode(ctx, { b: 6, t: 4, stufen: 3, h: 2.8, wand: '#4fa7b0', rot: '#2c7f8c', dach: '#1c5f78', gold: '#8fd8c8', tuer: false }); p.scale.setScalar(s); p.position.set(x, -0.6, z); g.add(keineVerdeckung(p)); }
    for (let i = 0; i < 26; i++) { const a = (100 + (160 * i) / 26) * (PI / 180), d = 19 + r() * 12, h = 2 + r() * 7; KO.push(K(3 + r() * 3, h, 3 + r() * 2, Math.sin(a) * d * 1.4, -0.6, Math.cos(a) * d, pick(r, ['#2a6f80', '#235f70', '#327d8c']), r() * 60)); }
    g.add(wuerfel(ctx, L, { rau: 0.55 }), wuerfel(ctx, KO, { rau: 0.8, frei: true }), wuerfel(ctx, Gd, { rau: 0.3, metall: 0.4, leuchten: 0.18, leucht_farbe: '#ffb52a' }));
    punktlicht(ctx, g, [-3.4, 3.6, -1.6], { farbe: '#ffd2e4', basis: 7, weite: 10, abfall: 1.6 }); punktlicht(ctx, g, [2.8, 3.4, -1.2], { farbe: '#ffe2a0', basis: 6, weite: 10, abfall: 1.6 });
    return g;
  },
});

registriereOrt({
  name: 'totenamt', aliase: ['office_of_the_dead', 'amt_der_toten'],
  beschreibung: 'Das Amt der Toten: dunkler Amts-Saal mit endlosen Rollen-Regalen, Schalter-Tresen, Anzeige „NOW SERVING …“, Warteschlangen-Seil, Laternen mit grünem Feuer. Spot „buch“ = Pult für das große Buch. „nummer“ = Zahl auf der Anzeige.',
  art: 'innen', standard_licht: 'totenlicht', schatten_radius: 10,
  kamera_grenzen: { min: [-7.4, 0.3, -4.2], max: [7.4, 6.6, 14] },
  parameter: { nummer: { typ: 'text', max_laenge: 8, standard: '342', beschreibung: 'Zahl auf der Aufruf-Anzeige' }, chaos: { typ: 'bool', standard: false, beschreibung: 'Rollen liegen überall herum (nach dem Löschen)' } },
  textflaechen: { anzeige: { beschreibung: 'Aufruf-Anzeige über dem Tresen' } },
  spots: {
    mitte: spot([0, 0, 1.4], 180, 'stehen', 'Mitte, Blick zum Tresen'), links: spot([-2.0, 0, 1.2], 150, 'stehen', 'links'), rechts: spot([2.0, 0, 1.2], -150, 'stehen', 'rechts'),
    richter: spot([0, 0.55, -2.9], 0, 'stehen', 'Richter hinter dem Tresen'), schreiber: spot([-2.6, 0.55, -2.9], 0, 'stehen', 'Schreiber links hinter dem Tresen'), schreiber2: spot([2.6, 0.55, -2.9], 0, 'stehen', 'Schreiber rechts hinter dem Tresen'),
    buch: spot([0, 1.22, -1.5], 0, 'ablage', 'auf dem Tresen', 1.22), tresen: spot([0, 1.22, -1.5], 0, 'stehen', 'oben auf dem Tresen'), warten: spot([-4.6, 0, 3.6], 120, 'stehen', 'Wartebereich links'),
  },
  ansichten: { totale: { pos: [0, 3.0, 11.6], blick: [0, 2.6, -3], fov: 48, beschreibung: 'ganzer Amts-Saal' }, tresen: { pos: [0, 1.7, 3.6], blick: [0, 1.9, -2.5], fov: 44, beschreibung: 'Tresen mit Richter' } },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = [], B = [], T = [];
    for (let i = -6; i <= 6; i++) for (let j = -4; j <= 9; j++) L.push(K(1.27, 0.3, 1.27, i * 1.3, -0.3, j * 1.3, hellig((i + j) % 2 ? '#3d4660' : '#343c55', (r() - 0.5) * 0.07)));
    // Wände: hinten und seitlich, davor Regale voller Rollen
    L.push(K(17.4, 8.6, 0.5, 0, -0.3, -6.2, '#2c2f4a'));
    for (const sx of [-1, 1]) L.push(K(0.5, 8.6, 18, sx * 8.6, -0.3, 2.6, '#2c2f4a'));
    for (let row = 0; row < 6; row++) { const y = 0.55 + row * 1.08; L.push(K(16.2, 0.1, 0.9, 0, y - 0.12, -5.5, '#6a4a34')); for (let x = -7.9; x < 7.9; x += 0.32) { if (r() < 0.1) continue; const h = 0.5 + r() * 0.34, f = pick(r, ['#d9c79a', '#c9b27c', '#b5533f', '#4f7f78', '#8a6fae', '#e6d9b4']); T.push({ pos: [x, y + h / 2 - 0.02, -5.42 + (r() - 0.5) * 0.12], s: [0.27, h, 0.34], rot: [0, 0, (r() - 0.5) * 9], farbe: f }); } }
    for (let i = -4; i <= 4; i++) L.push(K(0.2, 7.2, 0.95, i * 2, 0, -5.5, '#5a3c2a'));
    for (const sx of [-1, 1]) for (let row = 0; row < 5; row++) { const y = 0.55 + row * 1.08; L.push(K(0.8, 0.1, 9.6, sx * 7.9, y - 0.12, 0.4, '#6a4a34')); for (let z = -4.2; z < 5; z += 0.34) if (r() > 0.12) { const h = 0.5 + r() * 0.34; T.push({ pos: [sx * 7.85, y + h / 2, z], s: [0.34, h, 0.27], rot: [(r() - 0.5) * 9, 0, 0], farbe: pick(r, ['#d9c79a', '#c9b27c', '#b5533f', '#4f7f78', '#8a6fae']) }); } }
    // Tresen mit Podest dahinter
    L.push(K(9.4, 0.55, 2.2, 0, 0, -3.1, '#4a3350'), K(8.2, 1.08, 0.9, 0, 0, -1.5, '#7a4a30'), K(8.6, 0.14, 1.16, 0, 1.08, -1.5, '#9a6238'));
    for (let i = -3; i <= 3; i++) L.push(K(0.92, 0.72, 0.08, i * 1.14, 0.18, -1.03, i % 2 ? '#8f5836' : '#a5673e'));
    for (const x of [-2.6, 2.6]) { L.push(K(1.5, 0.1, 0.1, x, 2.62, -1.15, GOLD)); for (const sx of [-1, 1]) L.push(K(0.09, 1.4, 0.09, x + sx * 0.72, 1.22, -1.15, GOLD)); }
    // Stapel auf dem Tresen
    for (const x of [-3.7, -1.55, 1.6, 3.75]) { let y = 1.22; const n = 2 + Math.floor(r() * 5); for (let i = 0; i < n; i++) { T.push(K(0.5, 0.1, 0.36, x + (r() - 0.5) * 0.08, y, -1.62, pick(r, ['#efe6cc', '#d9c79a', '#e6d9b4', '#b5533f']), r() * 30)); y += 0.1; } }
    if (o.chaos) for (let i = 0; i < 46; i++) T.push({ pos: [(r() - 0.5) * 11, 0.09, -0.4 + r() * 6], s: [0.42 + r() * 0.2, 0.05, 0.3], rot: [0, r() * 180, (r() - 0.5) * 16], farbe: pick(r, ['#efe6cc', '#d9c79a', '#fbf4dd']) });
    // Warteschlange: goldene Pfosten mit rotem Seil
    for (const sx of [-1, 1]) for (let j = 0; j < 4; j++) { const z = 1.4 + j * 1.7; B.push(K(0.12, 0.95, 0.12, sx * 3.3, 0, z, GOLD), K(0.3, 0.07, 0.3, sx * 3.3, 0, z, GOLD), K(0.2, 0.12, 0.2, sx * 3.3, 0.93, z, '#ffd766')); if (j < 3) for (let i = 1; i < 8; i++) { const u = i / 8; B.push({ pos: [sx * 3.3, 0.86 - 0.24 * Math.sin(u * PI), z + u * 1.7], s: [0.07, 0.07, 0.24], rot: [Math.cos(u * PI) * 22, 0, 0], farbe: '#c8323a' }); } }
    g.add(wuerfel(ctx, L, { rau: 0.85 }), wuerfel(ctx, T, { rau: 0.9 }), wuerfel(ctx, B, { rau: 0.35, metall: 0.35 }));
    // Aufruf-Anzeige
    const tafel = bau.kiste(3.7, 1.34, 0.16, '#141726', { rund: 0.06, pos: [0, 4.35, -2.2] }); g.add(tafel, bau.kiste(3.94, 1.58, 0.1, GOLD, { rund: 0.08, pos: [0, 4.35, -2.28] }));
    for (const sx of [-1, 1]) g.add(bau.kiste(0.05, 3.2, 0.05, '#c9a24a', { pos: [sx * 1.5, 6.6, -2.25] }));
    const schrift = (text, b, h, y, farbe) => { const tex = ctx.textTextur({ text, farbe, breite: 1024, hoehe: Math.round((1024 * h) / b), polster: 0.03, schrift: 'lilita', zeilen_max: 1 }), m = new THREE.Mesh(new THREE.PlaneGeometry(b, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false })); m.position.set(0, y, -2.11); m.userData.keine_verdeckung = true; g.add(m); };
    schrift('NOW SERVING', 3.1, 0.44, 4.73, '#ffcf5a'); schrift(String(o.nummer || ' '), 3.1, 0.78, 4.13, '#5dffb0');
    // Laternen mit grünem Feuer
    for (const [x, z] of [[-5.4, -2.6], [5.4, -2.6], [-5.8, 4.4], [5.8, 4.4]]) { g.add(bau.kiste(0.16, 2.7, 0.16, '#4a3a5a', { pos: [x, 1.35, z] }), bau.kiste(0.62, 0.14, 0.62, '#6a5a7a', { rund: 0.04, pos: [x, 2.74, z] })); const k = bau.kugel(0.27, '#7dffb8', { ikosaeder: true, leuchten: 1.5, leucht_farbe: '#4dff9a', pos: [x, 3.08, z] }); k.scale.y = 1.45; k.castShadow = false; g.add(k); }
    punktlicht(ctx, g, [0, 4.0, 1.6], { farbe: '#ffd9a0', basis: 9, weite: 13, abfall: 1.5 }); punktlicht(ctx, g, [-5.4, 3.0, -1.8], { farbe: '#5dffa8', basis: 5, weite: 8, abfall: 1.5 }); punktlicht(ctx, g, [5.4, 3.0, -1.8], { farbe: '#5dffa8', basis: 5, weite: 8, abfall: 1.5 });
    return g;
  },
});
