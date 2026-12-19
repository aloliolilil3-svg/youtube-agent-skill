// Ort „bushaltestelle“: Bushaltestelle in der Vorstadt – Wartehäuschen mit Glas, Bank und
// Werbefläche, Haltestellenschild mit Fahrplan, Bordstein, Straße, Häuser dahinter.
// Der Bus ist ein Requisit („bus“, Spot „bus_halt“) – einfahren mit dem Effekt „bewegen“.
//
// Koordinaten: Gehweg z 0…3.5, Bordstein z = 3.5, Straße z 3.5…10.5 (Haltebucht bei z ≈ 5.6),
// Wartehäuschen x −1.5…1.5 bei z 0.3…1.8, Häuser-Front z = −4. Vorderseite +Z.

import { registriereOrt } from '../registry.js';
import { haus, baum, busch, laterne, wolke, huegel, bodenFlaeche, lattenzaun, setze, spot, keineVerdeckung, leuchtMaterial } from '../bibliothek/teile.js';
import * as D from '../bibliothek/dinge.js';

registriereOrt({
  name: 'bushaltestelle',
  aliase: ['haltestelle', 'bus_stop'],
  beschreibung: 'Bushaltestelle: Wartehäuschen mit Bank und Werbeplakat, Haltestellenschild mit Fahrplan, Bordstein, Straße, Häuser dahinter.',
  art: 'aussen',
  standard_licht: 'goldene_stunde',
  schatten_radius: 14,
  vorschau: { ansicht: 'totale', spots: ['bank_mitte', 'haltestelle'] },
  parameter: {
    linie: { typ: 'text', max_laenge: 6, standard: '3', beschreibung: 'Liniennummer am Schild' },
    werbefarbe: { typ: 'farbe', standard: '#2f6fdb' },
  },
  spots: {
    bank_links: spot([-0.7, 0, 1.05], 0, 'sitzen', 'Bank im Wartehäuschen, links', 0.45),
    bank_mitte: spot([0, 0, 1.05], 0, 'sitzen', 'Bank im Wartehäuschen, Mitte', 0.45),
    bank_rechts: spot([0.7, 0, 1.05], 0, 'sitzen', 'Bank im Wartehäuschen, rechts', 0.45),
    haltestelle: spot([2.6, 0, 2.6], -30, 'stehen', 'neben dem Haltestellenschild'),
    warten: spot([-2.6, 0, 2.4], 20, 'stehen', 'neben dem Wartehäuschen, wartet'),
    bordstein: spot([0.4, 0, 3.1], 90, 'stehen', 'an der Bordsteinkante, schaut die Straße hinunter'),
    bus_tuer: spot([1.4, 0, 3.15], 180, 'stehen', 'vor der vorderen Bustür (wenn der Bus am Spot „bus_halt“ steht)'),
    bus_halt: spot([4.0, 0, 5.4], -90, 'ablage', 'Haltepunkt für den Bus (Requisit „bus“, Türen zum Gehweg)'),
    bus_start: spot([-30, 0, 5.4], -90, 'ablage', 'weit links auf der Straße (Bus kommt von hier, Ziel: bus_halt)'),
    strasse: spot([0, 0, 7.0], 0, 'stehen', 'mitten auf der Straße'),
    links_aussen: spot([-22, 0, 2], 90, 'stehen', 'außerhalb des Bildes links'),
    rechts_aussen: spot([22, 0, 2], -90, 'stehen', 'außerhalb des Bildes rechts'),
    haus: spot([-8, 0, -2.6], 0, 'stehen', 'vor dem Haus links'),
  },
  ansichten: {
    totale: { pos: [9, 7, 15], blick: [-0.5, 0.8, 1.5], fov: 50, beschreibung: 'schräg von der anderen Straßenseite auf Häuschen und Häuser' },
    haeuschen: { pos: [0.3, 1.45, 6.2], blick: [0, 1.0, 1.0], fov: 50, beschreibung: 'frontal ins Wartehäuschen' },
    strasse: { pos: [-14, 1.7, 4.6], blick: [10, 1.4, 4.5], fov: 45, beschreibung: 'die Straße entlang (Bus kommt)' },
    fahrplan: { pos: [3.4, 1.65, 3.6], blick: [2.85, 1.55, 2.3], fov: 40, beschreibung: 'auf den Fahrplan am Schild' },
  },
  textflaechen: {
    fahrplan: { beschreibung: 'Fahrplan am Haltestellenschild (0.5 × 0.7 m)' },
    werbung: { beschreibung: 'Werbeplakat an der Seitenwand des Häuschens (0.9 × 1.4 m)' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const T = bau.TEXTUREN;
    const r = ctx.zufall;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    add(bodenFlaeche(ctx, 320, bau.material('#ffffff', { map: T.gras('#5fae3e', [80, 80]), rau: 0.95 })));
    add(bau.klotz(320, 0.015, 3.5, '#ffffff', [0, 0, 1.75], { map: T.platten('#c9cbce', [107, 1.2]), rau: 0.9, schatten: false }));
    add(bau.klotz(320, 0.12, 0.22, '#d9dadc', [0, 0, 3.5], { rau: 0.8, schatten: false }));
    add(bau.klotz(320, 0.01, 7, '#ffffff', [0, 0, 7.0], { map: T.asphalt('#4a4d55', [60, 1.3]), rau: 0.92, schatten: false }));
    add(bau.klotz(320, 0.015, 3, '#ffffff', [0, 0, 12], { map: T.platten('#c9cbce', [107, 1]), rau: 0.9, schatten: false }));
    // Haltebucht-Markierung (Zickzack in Gelb als Striche)
    for (let i = 0; i < 12; i++) { const s = bau.kiste(1.2, 0.012, 0.12, '#f7c600', { pos: [-3 + i * 1.0, 0.012, 3.85 + (i % 2) * 0.5], schatten: false }); s.rotation.y = i % 2 ? 0.45 : -0.45; add(s); }
    add(bau.kiste(14, 0.012, 0.12, '#f7c600', { pos: [2.5, 0.012, 3.7], schatten: false }));
    // Wartehäuschen
    const h = new THREE.Group();
    const rahmen = bau.material('#2f3a45', { rau: 0.5, metall: 0.3 });
    const glas = new THREE.MeshStandardMaterial({ color: 0xdff1ff, roughness: 0.05, transparent: true, opacity: 0.25, depthWrite: false });
    for (const [x, z] of [[-1.5, 0.3], [1.5, 0.3], [-1.5, 1.8], [1.5, 1.8]]) h.add(bau.klotz(0.08, 2.4, 0.08, '#2f3a45', [x, 0, z], { material: rahmen }));
    h.add(bau.klotz(3.4, 0.12, 1.9, '#2f3a45', [0, 2.4, 1.05], { material: rahmen }));
    h.add(bau.klotz(3.3, 0.04, 1.8, '#dff1ff', [0, 2.38, 1.05], { material: glas, schatten: false }));
    const ruecken = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 2.1), glas); ruecken.position.set(0, 1.3, 0.3); ruecken.userData.keine_verdeckung = true; h.add(ruecken);
    const seite = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.1), glas); seite.position.set(1.5, 1.3, 1.05); seite.rotation.y = Math.PI / 2; seite.userData.keine_verdeckung = true; h.add(seite);
    // Werbefläche (Textfläche) als linke Seitenwand
    const wbg = bau.klotz(0.12, 1.6, 1.1, '#2f3a45', [-1.5, 0.55, 1.05], { material: rahmen }); h.add(wbg);
    const werb = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.4), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: 'EIS FÜR ALLE!', farbe: '#ffffff', hintergrund: o.werbefarbe, breite: 450, hoehe: 700, polster: 0.12, schrift: 'lilita' }), roughness: 0.6, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.12 }));
    werb.position.set(-1.43, 1.35, 1.05); werb.rotation.y = Math.PI / 2; h.add(werb);
    ctx.textflaeche('werbung', werb, { breite: 450, hoehe: 700, hintergrund: o.werbefarbe, farbe: '#ffffff', schrift: 'lilita', leer_sichtbar: true });
    // Bank
    h.add(bau.klotz(2.4, 0.06, 0.42, '#c08a5a', [0, 0.42, 0.62], { map: T.holz('#c08a5a'), rau: 0.7 }));
    for (const x of [-1.0, 1.0]) h.add(bau.klotz(0.06, 0.42, 0.3, '#2f3a45', [x, 0, 0.6], { material: rahmen }));
    add(h);
    // Haltestellenschild mit Fahrplan
    const schild = new THREE.Group();
    schild.add(bau.zylinder(0.04, 0.04, 2.8, '#8c939b', { pos: [0, 1.4, 0], segmente: 8, metall: 0.3 }));
    const hTex = ctx.bau.canvasTextur(`bus|h|${o.linie}`, 256, 256, (x) => { x.fillStyle = '#f7c600'; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.fillStyle = '#2e8b57'; x.beginPath(); x.arc(128, 128, 104, 0, 7); x.fill(); x.fillStyle = '#f7c600'; x.font = '400 150px "Lilita One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('H', 128, 136); });
    const hm = new THREE.Mesh(new THREE.CircleGeometry(0.32, 32), new THREE.MeshStandardMaterial({ map: hTex, roughness: 0.5, side: THREE.DoubleSide })); hm.position.set(0, 2.95, 0.05); schild.add(hm);
    const lin = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.22), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: o.linie, farbe: '#ffffff', hintergrund: '#e0403a', breite: 250, hoehe: 110, polster: 0.1, schrift: 'lilita' }), roughness: 0.5 })); lin.position.set(0, 2.45, 0.05); schild.add(lin);
    const fp = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.7), new THREE.MeshStandardMaterial({ map: fahrplanTextur(ctx), roughness: 0.8 })); fp.position.set(0, 1.55, 0.05); schild.add(fp);
    schild.add(bau.klotz(0.56, 0.76, 0.04, '#2f3a45', [0, 1.17, 0.01], { material: rahmen }));
    ctx.textflaeche('fahrplan', fp, { breite: 400, hoehe: 560, hintergrund: '#ffffff', farbe: '#2b1d14', schrift: 'hand', leer_sichtbar: true });
    add(setze(schild, 2.85, 0, 2.3, -20));
    add(setze(D.muelltonne(ctx, { farbe: '#e0703a' }), -2.2, 0, 0.5, 0, 0.55));
    add(laterne(ctx, -5.5, 3.2, { licht: false }));
    // Häuser dahinter mit Zaun
    const hf = ['#a8d5c2', '#f4a259', '#c5a3d6', '#f2c14e'];
    [-15, -5, 5, 15].forEach((x, i) => add(setze(haus(ctx, { wand: hf[i], dach: ['#5b3a29', '#8c2f2f', '#3a3a3a', '#5b3a29'][i], tuer: ['#2e8b57', '#2a5bd7', '#c0392b', '#2e8b57'][i] }), x, 0, -4)));
    const z = lattenzaun(ctx, 40, { luecken: [[-15.8, -14.2], [-5.8, -4.2], [4.2, 5.8], [14.2, 15.8]] }); z.position.set(0, 0, -0.4); add(z);
    for (const [x, zz, s] of [[-10, -1.5, 1.0], [10, -1.6, 1.1], [-22, 14, 1.2], [6, 15.5, 1.0], [20, 15, 1.3]]) add(baum(ctx, x, zz, s));
    for (const [x, zz] of [[-12.4, -1.2], [1.6, -1.3]]) add(busch(ctx, x, zz, 1));
    // gegenüber: einfache Häuser
    for (const [x, f] of [[-12, '#e9d8a6'], [0, '#94d2bd'], [12, '#f6a5c0']]) { const hh = haus(ctx, { wand: f, dach: '#4b3b3b', tuer: null, fenster: [[-2.3, 1.75, 1.3, 1.25], [2.3, 1.75, 1.3, 1.25]] }); setze(hh, x, 0, 17, 180); add(hh); }
    for (const [x, zz, s] of [[-60, -70, 30], [10, -85, 40], [70, -65, 28], [-70, 80, 30], [60, 90, 35]]) add(huegel(ctx, x, zz, s));
    for (let i = 0; i < 7; i++) add(wolke(ctx, -70 + i * 24 + r() * 8, 28 + r() * 10, -50 - r() * 40 + (i % 2) * 90, 1 + r() * 0.8));
    return welt;
  },
});

function fahrplanTextur(ctx) {
  return ctx.bau.canvasTextur('bus|fahrplan', 200, 280, (x, b, h) => {
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, b, h);
    x.fillStyle = '#2e8b57'; x.fillRect(0, 0, b, 40);
    x.fillStyle = '#ffffff'; x.font = '400 26px "Lilita One", sans-serif'; x.textAlign = 'center'; x.fillText('FAHRPLAN', b / 2, 29);
    x.fillStyle = '#2b1d14'; x.font = '400 20px "Patrick Hand", sans-serif'; x.textAlign = 'left';
    for (let i = 0; i < 9; i++) x.fillText(`${7 + i}:${['05', '25', '45'][i % 3]}  ${['Schule', 'Markt', 'Bad'][i % 3]}`, 14, 68 + i * 23);
  });
}
