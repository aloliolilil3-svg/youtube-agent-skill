// Ort „marktplatz“: autofreier Marktplatz der Klötzchenstadt – Kopfsteinpflaster, Brunnen in
// der Mitte, Rathaus mit Uhrturm hinten, bunte Giebelhäuser rundherum, Marktstände links,
// Café mit Tischen und Sonnenschirmen rechts, Wimpelketten, Laternen, Tauben.
// Der Eiswagen ist ein Requisit („eiswagen“, Spot „eiswagen_platz“) – fahren mit dem Effekt „bewegen“.
//
// Koordinaten: Brunnen (0, −3), Radius 2 m; Rathaus-Front z = −14; Häuserzeilen bei x = ±15
// (zur Platzmitte gewandt); freie Fläche x −12…12, z −11…12. Vorderseite +Z.

import { registriereOrt } from '../registry.js';
import { TX, laterne, wolke, huegel, bodenFlaeche, baum, parkbank, setze, spot, keineVerdeckung, instanzen } from '../bibliothek/teile.js';
import { stadthaus, rathaus, brunnen, marktstand, wimpelkette, tauben, cafetisch } from '../bibliothek/stadt.js';
import * as D from '../bibliothek/dinge.js';

const BRUNNEN = [0, -3];

registriereOrt({
  name: 'marktplatz',
  aliase: ['marktplatz_stadt', 'market_square', 'platz'],
  beschreibung: 'Autofreier Marktplatz: Kopfsteinpflaster, Brunnen, Rathaus mit Uhrturm, bunte Giebelhäuser, Marktstände, Café, Wimpelketten.',
  art: 'aussen',
  standard_licht: 'goldene_stunde',
  schatten_radius: 18,
  vorschau: { ansicht: 'totale', spots: ['platz_mitte', 'brunnenrand'] },
  parameter: {
    uhrzeit: { typ: 'text', max_laenge: 5, standard: '10:00', muster: '^\\d{1,2}:\\d{2}$', muster_text: 'Uhrzeit als "HH:MM".', beschreibung: 'Uhrzeit der Rathausuhr' },
    wimpel: { typ: 'bool', standard: true, beschreibung: 'Wimpelketten über dem Platz' },
    marktstaende: { typ: 'bool', standard: true },
    tauben: { typ: 'bool', standard: true },
    wolken: { typ: 'bool', standard: true, beschreibung: 'Wolken am Himmel (nachts besser false)' },
  },
  spots: {
    platz_mitte: spot([0, 0, 3], 0, 'stehen', 'Platzmitte vor dem Brunnen, Blick zur Kamera'),
    platz_links: spot([-9, 0, 3.5], 90, 'stehen', 'linke Platzseite, Blick nach rechts (Start einer Verfolgung)'),
    platz_rechts: spot([9, 0, 3.5], -90, 'stehen', 'rechte Platzseite, Blick nach links'),
    links_aussen: spot([-26, 0, 4], 90, 'stehen', 'außerhalb des Bildes links'),
    rechts_aussen: spot([26, 0, 4], -90, 'stehen', 'außerhalb des Bildes rechts'),
    vorn: spot([0, 0, 8], 0, 'stehen', 'vorn auf dem Platz'),
    brunnen: spot([1.6, 0, -0.4], -20, 'stehen', 'vor dem Brunnen, Blick zur Kamera'),
    brunnenrand: spot([0, 0, -1.2], 0, 'sitzen', 'vorn auf dem Brunnenrand sitzen (Blick zur Kamera)', 0.5),
    eiswagen_platz: spot([6.5, 0, 0.5], 90, 'ablage', 'Stellplatz für den Eiswagen (Requisit „eiswagen“, Fenster zur Kamera)'),
    vor_eiswagen: spot([6.5, 0, 2.8], 180, 'stehen', 'vor dem Verkaufsfenster des Eiswagens'),
    marktstand: spot([-7.9, 0, -3.4], -90, 'stehen', 'vor dem Obststand (Kunde)'),
    verkaeufer: spot([-10.35, 0, -3.4], 90, 'stehen', 'hinter dem Obststand (Verkäufer)'),
    cafe_tisch: spot([9.3, 0, -3.8], 90, 'sitzen', 'am Cafétisch sitzen', 0.45),
    cafe_tisch2: spot([10.7, 0, -3.8], -90, 'sitzen', 'am Cafétisch gegenüber', 0.45),
    rathaus_tuer: spot([0, 0, -12.6], 0, 'stehen', 'vor der Rathaustür'),
    bank: spot([-5.2, 0, 6.65], 0, 'sitzen', 'Bank vorn links', 0.45),
  },
  ansichten: {
    totale: { pos: [11, 12, 20], blick: [-1, 1, -4], fov: 52, beschreibung: 'hoch über den Platz mit Brunnen und Rathaus' },
    platz: { pos: [0, 1.8, 15], blick: [0, 3, -10], fov: 55, beschreibung: 'flach über den ganzen Platz zum Rathaus' },
    quer: { pos: [-14, 2.2, 7], blick: [12, 1.4, 0], fov: 50, beschreibung: 'quer über den Platz (gut für Verfolgungsjagden)' },
    brunnen: { pos: [3, 1.6, 4.5], blick: [0, 1.4, -3], fov: 50, beschreibung: 'auf den Brunnen' },
    rathaus: { pos: [0, 2, 0], blick: [0, 8, -14], fov: 60, beschreibung: 'hinauf zum Rathaus und zur Uhr' },
    cafe: { pos: [5.5, 1.7, 0.8], blick: [10, 1, -3.8], fov: 50, beschreibung: 'auf das Café' },
  },
  textflaechen: {
    rathaus_schild: { beschreibung: 'Schild über den Rathaus-Arkaden (5 × 0.9 m), ohne Text „RATHAUS“' },
    cafe_schild: { beschreibung: 'Schild über dem Café (3 × 0.6 m), ohne Text „CAFÉ“' },
    marktstand_schild: { beschreibung: 'Schild am Obststand (1.4 × 0.45 m), ohne Text „FRISCH!“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const X = TX(ctx);
    const r = ctx.zufall;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    // Boden: Kopfstein auf dem Platz, Gras außen
    add(bodenFlaeche(ctx, 320, bau.material('#ffffff', { map: bau.TEXTUREN.gras('#5fae3e', [80, 80]), rau: 0.95 })));
    const pflaster = new THREE.Mesh(new THREE.PlaneGeometry(60, 50), bau.material('#ffffff', { map: X.kopfstein('#b3a690', [30, 25]), rau: 0.85 }));
    pflaster.rotation.x = -Math.PI / 2; pflaster.position.set(0, 0.01, 0); pflaster.receiveShadow = true; add(pflaster);
    // helles Plattenband als Ring um den Brunnen
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.2, 3.2, 32), bau.material('#d8cfbd', { rau: 0.8 }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(BRUNNEN[0], 0.015, BRUNNEN[1]); ring.receiveShadow = true; add(ring);
    add(setze(brunnen(ctx), BRUNNEN[0], 0, BRUNNEN[1]));
    // Rathaus
    add(setze(rathaus(ctx, { uhrzeit: o.uhrzeit, schild: 'rathaus_schild' }), 0, 0, -14));
    // Häuserzeilen
    const farben = ['#f4c7a1', '#a8d5c2', '#f7d98b', '#e9a7a0', '#b9c8ea', '#f2b880', '#d9c2e8', '#c7e3a4'];
    const daecher = ['#9e3b2f', '#7a4a3a', '#5b5f73', '#9e3b2f', '#6b4426'];
    const zeile = (x0, z0, dreh, n, startI) => {
      let u = 0;
      for (let i = 0; i < n; i++) {
        const b = 4.2 + ((i * 7 + startI) % 3) * 0.6, h = 7 + ((i * 5 + startI) % 3) * 1.6;
        const haus = stadthaus(ctx, { b, h, t: 6, wand: farben[(i + startI) % farben.length], dach: daecher[(i + startI) % daecher.length], giebel: (i + startI) % 3 === 0 ? 'stufen' : (i + startI) % 3 === 1 ? 'spitz' : 'flach', laden: i % 2 ? ['#2e8b57', '#e0403a', '#2f6fdb'][i % 3] : null });
        const c = Math.cos((dreh * Math.PI) / 180), s = Math.sin((dreh * Math.PI) / 180);
        const ux = u + b / 2;
        haus.position.set(x0 + ux * c, 0, z0 - ux * s); haus.rotation.y = (dreh * Math.PI) / 180;
        add(haus);
        u += b + 0.05;
      }
    };
    zeile(-27, -14, 0, 4, 0);     // hinten links neben dem Rathaus
    zeile(8.5, -14, 0, 4, 2);     // hinten rechts
    zeile(-15, 12, 90, 5, 1);     // linke Zeile (Front nach +X)
    zeile(15, -12, -90, 5, 4);    // rechte Zeile (Front nach −X)
    // Café: Schild an der rechten Zeile, Tische mit Schirmen
    const cs = new THREE.Mesh(new THREE.PlaneGeometry(3, 0.6), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: 'CAFÉ', farbe: '#ffffff', hintergrund: '#2e8b57', breite: 600, hoehe: 120, polster: 0.08, schrift: 'lilita', radius: 12 }), roughness: 0.6 }));
    cs.position.set(14.85, 3.6, -3.6); cs.rotation.y = -Math.PI / 2; add(cs);
    ctx.textflaeche('cafe_schild', cs, { breite: 600, hoehe: 120, hintergrund: '#2e8b57', farbe: '#ffffff', schrift: 'lilita', leer_sichtbar: true });
    for (const [x, z] of [[10, -3.8], [10.5, -0.2], [12.2, -6.8]]) {
      add(setze(cafetisch(ctx, {}), x, 0, z));
      const s = D.sonnenschirm(ctx, { farbe: '#2e8b57', radius: 1.3 }); s.position.set(x, 0, z); add(s);
    }
    // Marktstände links
    if (o.marktstaende) {
      const st = marktstand(ctx, { farbe: '#e0403a', ware: 'obst' });
      add(setze(st, -9.2, 0, -3.4, 90));
      ctx.textflaeche('marktstand_schild', st.userData.schild, { breite: 560, hoehe: 180, hintergrund: '#f3e2bd', farbe: '#2b1d14', schrift: 'hand', leer_sichtbar: true });
      add(setze(marktstand(ctx, { farbe: '#2f6fdb', ware: 'blumen', text: 'BLUMEN' }), -9.2, 0, 0.4, 90));
      add(setze(marktstand(ctx, { farbe: '#f7cf2d', ware: 'gemuese', text: 'GEMÜSE' }), -9.2, 0, -7.2, 90));
    }
    // Wimpelketten
    if (o.wimpel) {
      add(wimpelkette(ctx, [-14.8, 6.5, -6], [14.8, 6.5, -6], { n: 26, durchhang: 1.2 }));
      add(wimpelkette(ctx, [-14.8, 6.2, 4], [14.8, 6.2, 4], { n: 26, durchhang: 1.0 }));
    }
    // Laternen, Bänke, Bäume in Kübeln, Blumenkübel
    for (const [x, z, d] of [[-6, 9, 0], [6, 9, 180], [-6, -9, 0], [6, -9, 180]]) add(laterne(ctx, x, z, { licht: false, dreh: d, hoehe: 4.0 }));
    add(setze(parkbank(ctx), -5.2, 0, 6.5));
    add(setze(parkbank(ctx), 4.0, 0, 6.5));
    for (const [x, z] of [[-12, 9], [12, 9], [-12, -10], [12, -10]]) {
      add(bau.klotz(1.2, 0.7, 1.2, '#b8a17a', [x, 0, z], { rau: 0.9 }));
      const b = baum(ctx, x, z, 0.65, 'kugel'); b.position.y = 0.7; add(b);
    }
    for (const [x, z] of [[-2.8, 0.2], [2.8, 0.2]]) {
      add(bau.zylinder(0.45, 0.35, 0.55, '#c96a3b', { pos: [x, 0.275, z], segmente: 12 }));
      const bl = bau.kugel(0.5, '#4cae36', { detail: 1, pos: [x, 0.75, z] }); bl.scale.y = 0.7; add(bl);
      for (let k = 0; k < 6; k++) add(bau.kugel(0.09, ['#ff6b8b', '#ffd23f', '#ffffff'][k % 3], { detail: 0, pos: [x + Math.cos(k) * 0.35, 0.95, z + Math.sin(k) * 0.35], schatten: false }));
    }
    if (o.tauben) add(tauben(ctx, [[1.5, 1.8, 30], [2.0, 2.3, -60], [-1.6, 2.0, 120], [-1.1, 2.6, 200], [3.2, 1.0, 80]]));
    // Hintergrund
    for (const [x, z, s] of [[-60, -80, 30], [20, -95, 40], [80, -70, 28], [-80, 70, 30], [70, 90, 35]]) add(huegel(ctx, x, z, s));
    if (o.wolken !== false) for (let i = 0; i < 7; i++) add(wolke(ctx, -70 + i * 24 + r() * 8, 30 + r() * 10, -60 - r() * 40 + (i % 2) * 100, 1 + r() * 0.8));
    return welt;
  },
});
