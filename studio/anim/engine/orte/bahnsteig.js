// Ort „bahnsteig“: Bahnsteig der Klötzchenstadt – Bahnsteig mit weißer Sicherheitslinie,
// Dach auf Stützen, Bänke, Stationsschild, Abfahrtsanzeige (Textfläche), Bahnhofsuhr, Automat,
// Gleis hinter dem Bahnsteig (abgesenkt), Bahnhofsgebäude gegenüber.
// Der Zug ist ein Requisit („zug“, Spot „gleis“, richtung 90 oder −90) – einfahren mit „bewegen“.
//
// Koordinaten: Bahnsteig x −20…20, z −3…3 (Oberkante y = 0); Gleisbett z −8.5…−3.2 auf
// y = −0.85 (Schienen bei z ≈ −5.8); Bahnhofsgebäude hinter dem Gleis bei z = −12. Vorderseite +Z.

import { registriereOrt } from '../registry.js';
import { TX, baum, wolke, huegel, bodenFlaeche, parkbank, instanzen, boxGeo, setze, spot, keineVerdeckung, leuchtMaterial, hausEinfach } from '../bibliothek/teile.js';
import * as M from '../bibliothek/moebel.js';
import * as D from '../bibliothek/dinge.js';

const GLEIS_Y = -0.85, GLEIS_Z = -5.8;

registriereOrt({
  name: 'bahnsteig',
  aliase: ['bahnhof', 'station', 'gleis'],
  beschreibung: 'Bahnsteig mit Dach, Bänken, Stationsschild, Abfahrtsanzeige, Bahnhofsuhr und Gleis – für Abschiede, Ankünfte und verpasste Züge.',
  art: 'aussen',
  standard_licht: 'goldene_stunde',
  schatten_radius: 16,
  vorschau: { ansicht: 'totale', spots: ['mitte', 'bank_1'] },
  parameter: {
    station: { typ: 'text', max_laenge: 28, standard: 'KLÖTZCHENSTADT', beschreibung: 'Name auf dem Stationsschild (ohne Text im Drehbuch)' },
    uhrzeit: { typ: 'text', max_laenge: 5, standard: '10:00', muster: '^\\d{1,2}:\\d{2}$', muster_text: 'Uhrzeit als "HH:MM".' },
  },
  spots: {
    mitte: spot([0, 0, 0.6], 0, 'stehen', 'Bahnsteigmitte, Blick zur Kamera (Gleis im Rücken)'),
    kante: spot([-1.5, 0, -2.4], 180, 'stehen', 'an der Bahnsteigkante, schaut aufs Gleis'),
    kante_rechts: spot([4.5, 0, -2.4], 180, 'stehen', 'an der Kante rechts'),
    bank_1: spot([-5.4, 0, 1.95], 0, 'sitzen', 'Bank links (Blick zur Kamera)', 0.45),
    bank_2: spot([-4.7, 0, 1.95], 0, 'sitzen', 'Bank links, zweiter Platz', 0.45),
    bank_3: spot([6.3, 0, 1.95], 0, 'sitzen', 'Bank rechts', 0.45),
    anzeige: spot([1.6, 0, 1.0], 160, 'stehen', 'unter der Abfahrtsanzeige, schaut hinauf'),
    uhr: spot([-2.6, 0, 1.2], 20, 'stehen', 'neben der Bahnhofsuhr'),
    automat: spot([9.2, 0, 1.6], 180, 'stehen', 'am Fahrkartenautomaten'),
    zug_tuer: spot([0.9, 0, -2.6], 180, 'stehen', 'vor der Zugtür (Zug auf Spot „gleis“)'),
    gleis: spot([0, GLEIS_Y, GLEIS_Z], 90, 'ablage', 'Gleismitte für den Zug (Requisit „zug“)'),
    gleis_links: spot([-40, GLEIS_Y, GLEIS_Z], 90, 'ablage', 'Gleis weit links (Zug fährt von hier ein)'),
    gleis_rechts: spot([40, GLEIS_Y, GLEIS_Z], 90, 'ablage', 'Gleis weit rechts (Zug fährt hierhin aus)'),
    links_aussen: spot([-22, 0, 0.6], 90, 'stehen', 'Bahnsteig links außerhalb des Bildes'),
    rechts_aussen: spot([22, 0, 0.6], -90, 'stehen', 'Bahnsteig rechts außerhalb des Bildes'),
  },
  ansichten: {
    totale: { pos: [8.5, 2.6, 10], blick: [-1.5, 1.3, -3.5], fov: 56, beschreibung: 'schräg über den Bahnsteig unter dem Dach bis zum Gleis' },
    gleis: { pos: [-16, 1.6, -1.6], blick: [12, 0.6, -5.5], fov: 45, beschreibung: 'das Gleis entlang (Zug fährt ein)' },
    anzeige: { pos: [0.6, 1.6, 3.6], blick: [1.6, 3.1, 0.6], fov: 45, beschreibung: 'hinauf zur Abfahrtsanzeige' },
    bank: { pos: [-5.0, 1.3, 5.8], blick: [-5.0, 0.9, 1.8], fov: 48, beschreibung: 'frontal auf die linke Bank' },
    schild: { pos: [-6, 2.0, 3.8], blick: [-9, 2.6, 0.0], fov: 45, beschreibung: 'auf das Stationsschild' },
  },
  textflaechen: {
    anzeige: { beschreibung: 'Abfahrtsanzeige (leuchtend, 2.4 × 0.6 m), z. B. „Zug fällt aus“' },
    stationsschild: { beschreibung: 'Stationsschild (3 × 0.6 m), ohne Text der Parameter „station“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const T = bau.TEXTUREN;
    const r = ctx.zufall;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    add(bodenFlaeche(ctx, 320, bau.material('#ffffff', { map: T.gras('#5fae3e', [80, 80]), rau: 0.95 })));
    // Bahnsteig (Platte auf Kante), Sicherheitslinie
    add(bau.klotz(44, 0.9, 6.2, '#b9b5ac', [0, -0.9, 0], { rau: 0.9 }));
    const belag = new THREE.Mesh(new THREE.PlaneGeometry(44, 6.2), bau.material('#ffffff', { map: T.platten('#cfcac0', [36, 5]), rau: 0.85 }));
    belag.rotation.x = -Math.PI / 2; belag.position.set(0, 0.004, 0); belag.receiveShadow = true; add(belag);
    add(bau.klotz(44, 0.01, 0.12, '#f4f4ee', [0, 0, -2.25], { rau: 0.6, schatten: false }));
    add(bau.klotz(44, 0.02, 0.35, '#e8e3d6', [0, 0, -2.95], { rau: 0.7, schatten: false }));
    // Gleisbett, Schwellen, Schienen
    const bett = new THREE.Mesh(new THREE.PlaneGeometry(200, 5.6), bau.material('#ffffff', { map: TX(ctx).kies('#8f8a80', [60, 2]), rau: 1 }));
    bett.rotation.x = -Math.PI / 2; bett.position.set(0, GLEIS_Y, -5.9); bett.receiveShadow = true; add(bett);
    const schwellen = [];
    for (let x = -100; x <= 100; x += 0.65) schwellen.push({ pos: [x, GLEIS_Y + 0.06, GLEIS_Z] });
    add(instanzen(ctx, boxGeo(ctx, 0.25, 0.12, 2.6), bau.material('#6b5a48', { rau: 0.9 }), schwellen, { schatten: false }));
    for (const s of [-0.72, 0.72]) add(bau.klotz(200, 0.12, 0.08, '#8c939b', [0, GLEIS_Y + 0.12, GLEIS_Z + s], { metall: 0.3, rau: 0.35, schatten: false }));
    add(bau.klotz(200, 0.9, 0.3, '#a8a49b', [0, GLEIS_Y, -8.7], { rau: 0.9 }));
    // Dach auf Stützen
    for (const x of [-12, -6, 0, 6, 12]) add(bau.klotz(0.25, 3.6, 0.25, '#2f3a45', [x, 0, 0.4], { rau: 0.5 }));
    add(bau.klotz(30, 0.25, 4.6, '#d8d4cc', [0, 3.6, 0.3], { rau: 0.8 }));
    add(bau.klotz(30, 0.35, 0.2, '#2e8b57', [0, 3.5, -1.95], { rau: 0.6 }));
    for (const x of [-9, -3, 3, 9]) { const l = bau.kiste(1.6, 0.06, 0.25, '#ffffff', { material: leuchtMaterial(ctx, '#fffdf5', { tag: 0.3, nacht: 1.6, leucht: '#fff2d6' }), pos: [x, 3.45, 0.3], schatten: false }); add(l); }
    // Stationsschild
    const sTex = ctx.textTextur({ text: o.station, farbe: '#ffffff', hintergrund: '#22357a', breite: 1000, hoehe: 200, polster: 0.08, schrift: 'lilita', radius: 12 });
    const sf = new THREE.Mesh(new THREE.PlaneGeometry(3, 0.6), new THREE.MeshStandardMaterial({ map: sTex, roughness: 0.6 }));
    sf.position.set(-9, 2.6, 0.4 + 0.14); add(sf);
    add(bau.klotz(3.1, 0.7, 0.06, '#2f3a45', [-9, 2.25, 0.5], { rau: 0.5 }));
    ctx.textflaeche('stationsschild', sf, { breite: 1000, hoehe: 200, hintergrund: '#22357a', farbe: '#ffffff', schrift: 'lilita', leer_sichtbar: true });
    // Abfahrtsanzeige (leuchtend)
    add(bau.klotz(2.6, 0.8, 0.2, '#1d1d22', [1.6, 2.55, 0.4], { rau: 0.4 }));
    const aTex = ctx.textTextur({ text: '10:05  Schule   pünktlich', farbe: '#ffb000', hintergrund: '#0d1b3a', breite: 960, hoehe: 240, polster: 0.08, schrift: 'fredoka', zeilen_max: 2 });
    const af = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6), new THREE.MeshStandardMaterial({ map: aTex, emissive: new THREE.Color('#ffffff'), emissiveMap: aTex, emissiveIntensity: 0.7, roughness: 0.4 }));
    af.position.set(1.6, 2.95, 0.51); add(af);
    ctx.textflaeche('anzeige', af, { breite: 960, hoehe: 240, hintergrund: '#0d1b3a', farbe: '#ffb000', schrift: 'fredoka', leuchten: 0.8, leer_sichtbar: true });
    // Bahnhofsuhr auf Mast
    const um = new THREE.Group();
    um.add(bau.zylinder(0.06, 0.06, 2.6, '#2f3a45', { pos: [0, 1.3, 0], segmente: 8 }));
    const uhr = M.wanduhr(ctx, { uhrzeit: o.uhrzeit, farbe: '#ffffff', radius: 0.35 }); uhr.position.set(0, 2.55, 0.05); um.add(uhr);
    const uhr2 = M.wanduhr(ctx, { uhrzeit: o.uhrzeit, farbe: '#ffffff', radius: 0.35 }); uhr2.position.set(0, 2.55, -0.05); uhr2.rotation.y = Math.PI; um.add(uhr2);
    add(setze(um, -2.9, 0, 0.6));
    // Bänke, Automat, Mülleimer
    for (const x of [-5.05, 6.6]) add(setze(parkbank(ctx, '#2e8b57'), x, 0, 1.8));
    const auto = new THREE.Group();
    auto.add(bau.klotz(0.9, 1.8, 0.6, '#e0403a', [0, 0, 0], { rund: 0.04, rau: 0.5 }));
    const bs = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.4), leuchtMaterial(ctx, '#3ec1d3', { tag: 0.6, nacht: 1.2 })); bs.position.set(0, 1.35, 0.31); auto.add(bs);
    for (let i = 0; i < 6; i++) auto.add(bau.kiste(0.1, 0.06, 0.03, '#f4f4ee', { pos: [-0.15 + (i % 3) * 0.15, 1.0 - Math.floor(i / 3) * 0.1, 0.31], schatten: false }));
    add(setze(auto, 9.2, 0, 0.6, 0));
    add(setze(D.muelltonne(ctx, { farbe: '#8c939b' }), 3.6, 0, 2.4, 0, 0.5));
    // Bahnhofsgebäude hinter dem Gleis + Bäume
    add(setze(hausEinfach(ctx, 24, 7, 9, '#c0674f', '#5a5f68', { flach: false, fensterReihen: 2 }), 0, 0, -12));
    for (const x of [-22, -16, 16, 22]) add(setze(hausEinfach(ctx, 6, 6, 6, ['#a8d5c2', '#f2c14e', '#c5a3d6', '#f4a259'][(x + 22) % 4 === 0 ? 0 : x > 0 ? 2 : 1], '#4b3b3b'), x, 0, -12.5));
    for (const [x, z, s] of [[-30, -10, 1.3], [30, -11, 1.4], [-26, 9, 1.2], [26, 10, 1.2], [0, 12, 1.1]]) add(baum(ctx, x, z, s));
    for (const [x, z, s] of [[-60, -70, 30], [10, -85, 40], [70, -65, 28], [-70, 80, 30], [60, 90, 35]]) add(huegel(ctx, x, z, s));
    for (let i = 0; i < 7; i++) add(wolke(ctx, -70 + i * 24 + r() * 8, 28 + r() * 10, -50 - r() * 40 + (i % 2) * 90, 1 + r() * 0.8));
    return welt;
  },
});
