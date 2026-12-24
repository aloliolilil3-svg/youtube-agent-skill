// Ort „kueche“: helle Familienküche – Küchenzeile mit Herd, Spüle und Oberschränken an der
// Rückwand (Fenster über der Spüle), Kühlschrank-Ecke links hinten, Esstisch mit vier Stühlen,
// Hängelampe, Tür rechts vorn.
//
// Raum: x = −3.2…3.2, z = −2.8…2.8, Decke 2.9 m. Rückwand z = −2.8 (Fenster x −0.95…−0.05),
// Kühlschrank-Ecke bei x ≈ −2.55, Küchenzeile x −1.45…2.35, Tisch bei (0.8, 0.3).

import { registriereOrt } from '../registry.js';
import { raum, fenster, tuer, deckenlampe, wiederhole, TX, gruppe, setze, spot, keineVerdeckung } from '../bibliothek/teile.js';
import * as M from '../bibliothek/moebel.js';

const W = 6.4, D = 5.6, H = 2.9;
const KUEHL = [-2.55, -2.4];
const TISCH = [0.8, 0.3];

registriereOrt({
  name: 'kueche',
  aliase: ['kitchen', 'kuechenzimmer'],
  beschreibung: 'Familienküche: Küchenzeile mit Herd und Spüle unter dem Fenster, Kühlschrank-Ecke, Esstisch mit vier Stühlen, Hängelampe.',
  art: 'innen',
  standard_licht: 'innen_gemuetlich',
  schatten_radius: 6,
  sonne_drehung: 180,
  kamera_grenzen: { min: [-3.05, 0.25, -2.65], max: [3.05, 2.75, 2.65] },
  vorschau: { ansicht: 'totale', spots: ['kuehlschrank', 'stuhl_hinten_rechts'] },
  parameter: {
    wandfarbe: { typ: 'farbe', standard: '#f6e7c8', beschreibung: 'Wandfarbe' },
    schrankfarbe: { typ: 'farbe', standard: '#9fd3c7', beschreibung: 'Küchenschränke' },
    fliesenfarbe: { typ: 'farbe', standard: '#ffffff', beschreibung: 'Fliesenspiegel' },
    bodenfarbe: { typ: 'farbe', standard: '#e2d6c2', beschreibung: 'Bodenfliesen' },
    kuehlschrank: { typ: 'bool', standard: true, beschreibung: 'Kühlschrank in der Ecke (false = Ecke frei, z. B. für ein Kühlschrank-Haustier)' },
    kuehlschrankfarbe: { typ: 'farbe', standard: '#e9f1f4' },
  },
  spots: {
    kuehlschrank: spot([-2.55, 0, -1.25], 180, 'stehen', 'vor dem Kühlschrank, schaut hinein'),
    kuehlschrank_ecke: spot([KUEHL[0], 0, KUEHL[1]], 0, 'ablage', 'Platz des Kühlschranks (für ein Kühlschrank-Requisit oder -Haustier)'),
    neben_kuehlschrank: spot([-1.7, 0, -1.3], -60, 'stehen', 'neben der Kühlschrank-Ecke, schräg zur Kamera'),
    spuele: spot([-0.5, 0, -1.75], 180, 'stehen', 'an der Spüle unter dem Fenster'),
    herd: spot([1.05, 0, -1.75], 180, 'stehen', 'am Herd'),
    arbeitsplatte: spot([1.85, 0.95, -2.45], 0, 'ablage', 'Arbeitsplatte rechts vom Herd (Toaster, Kuchen …)'),
    arbeitsplatte_links: spot([-1.15, 0.95, -2.45], 0, 'ablage', 'Arbeitsplatte links neben der Spüle'),
    tisch: spot([TISCH[0], 0.75, TISCH[1]], 0, 'ablage', 'auf dem Esstisch'),
    stuhl_hinten_links: spot([0.45, 0, -0.3], 0, 'sitzen', 'Stuhl hinter dem Tisch links (Blick zur Kamera)', 0.45),
    stuhl_hinten_rechts: spot([1.15, 0, -0.3], 0, 'sitzen', 'Stuhl hinter dem Tisch rechts (Blick zur Kamera)', 0.45),
    stuhl_links: spot([-0.32, 0, 0.3], 90, 'sitzen', 'Stuhl am linken Tischende', 0.45),
    stuhl_rechts: spot([1.92, 0, 0.3], -90, 'sitzen', 'Stuhl am rechten Tischende', 0.45),
    mitte: spot([-0.9, 0, 0.7], 0, 'stehen', 'freie Fläche vorn links, Blick zur Kamera'),
    vorn: spot([0.6, 0, 1.6], 0, 'stehen', 'vorn vor dem Tisch'),
    tuer: spot([2.6, 0, 1.75], -90, 'stehen', 'gerade zur Tür hereingekommen (rechts vorn)'),
    boden: spot([-1.2, 0, 1.4], 30, 'sitzen', 'auf dem Küchenboden sitzen', 0),
  },
  ansichten: {
    totale: { pos: [-0.1, 2.68, 2.62], blick: [-0.55, 0.75, -1.5], fov: 74, beschreibung: 'von vorn über die ganze Küche: Kühlschrank-Ecke, Küchenzeile, Esstisch' },
    kuehlschrank: { pos: [-0.5, 1.45, 0.6], blick: [-2.55, 1.0, -2.4], fov: 50, beschreibung: 'auf die Kühlschrank-Ecke' },
    tisch: { pos: [0.8, 1.5, 2.45], blick: [0.8, 0.8, -0.1], fov: 50, beschreibung: 'frontal auf den Esstisch' },
    kuechenzeile: { pos: [0.4, 1.55, -0.2], blick: [0.4, 1.1, -2.8], fov: 58, beschreibung: 'auf Herd, Spüle und Fenster' },
    tuer: { pos: [-1.2, 1.6, -1.0], blick: [3.2, 1.2, 1.75], fov: 52, beschreibung: 'auf die Tür' },
    von_oben: { pos: [0, 2.75, 1.4], blick: [0, 0, -1.0], fov: 72, beschreibung: 'von der Decke herab' },
  },
  textflaechen: {
    zettel: { beschreibung: 'Zettel an der Kühlschranktür (0.3 × 0.4 m), z. B. „Nicht füttern!“ – nur mit Parameter kuehlschrank = true' },
    kalender: { beschreibung: 'Wandkalender rechts neben dem Fenster (0.5 × 0.6 m)' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const T = bau.TEXTUREN;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    const R = { b: W, t: D };

    const wand = bau.material('#ffffff', { map: wiederhole(ctx, T.tapete(o.wandfarbe, 'keins'), 1, 1), rau: 0.92 });
    const boden = bau.material('#ffffff', { map: wiederhole(ctx, T.fliesen(o.bodenfarbe), 1, 1), rau: 0.55 });
    add(raum(ctx, { b: W, t: D, h: H, wand, boden, bodenMeter: 1.6, oeffnungen: [{ wand: 'hinten', u0: -0.95, u1: -0.05, y0: 1.15, y1: 2.2 }] }));
    fenster(ctx, welt, { wand: 'hinten', u: -0.5, y: 1.675, b: 0.9, h: 1.05, raum: R, vorhang: null, sprossen: true });
    // Fliesenspiegel hinter der Arbeitsplatte
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.55), bau.material('#ffffff', { map: wiederhole(ctx, T.fliesen(o.fliesenfarbe), 6, 0.9), rau: 0.3 }));
    fl.position.set(0.45, 1.225, -D / 2 + 0.012); fl.receiveShadow = true; add(fl);
    for (const [u0, u1] of [[-1.45, -0.95], [-0.05, 2.35]]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(u1 - u0, 1.1), bau.material('#ffffff', { map: wiederhole(ctx, T.fliesen(o.fliesenfarbe), 2, 1.8), rau: 0.3 })); f.position.set((u0 + u1) / 2, 1.505, -D / 2 + 0.01); f.receiveShadow = true; if (u1 - u0 > 1) { f.scale.y = 0.5; f.position.y = 1.225; } add(f); }
    // Küchenzeile
    add(setze(M.kuechenzeile(ctx, { b: 3.8, farbe: o.schrankfarbe, herd_x: 0.6, spuele_x: -0.95 }), 0.45, 0, -D / 2 + 0.33));
    // Kühlschrank-Ecke
    if (o.kuehlschrank) {
      const k = add(setze(M.kuehlschrank(ctx, { farbe: o.kuehlschrankfarbe, inhalt: 'essen' }), KUEHL[0], 0, KUEHL[1]));
      const zettel = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.4), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }));
      zettel.position.set(0.41, 1.25, 0.096); zettel.visible = false;
      k.userData.tuer.add(zettel);
      ctx.textflaeche('zettel', zettel, { breite: 300, hoehe: 400, hintergrund: '#fff59a', farbe: '#2b1d14', schrift: 'hand', polster: 0.12 });
      for (const [x, y, f] of [[0.2, 1.55, '#e0403a'], [0.55, 1.62, '#2f6fdb'], [0.66, 1.0, '#46a83a']]) { const m = bau.kugel(0.025, f, { ikosaeder: false, pos: [x, y, 0.1], schatten: false }); k.userData.tuer.add(m); }
    }
    // Hochschrank zwischen Kühlschrank und Zeile
    add(bau.klotz(0.66, 2.2, 0.6, o.schrankfarbe, [-1.8, 0, -D / 2 + 0.31], { rau: 0.55 }));
    for (const y of [0.1, 1.2]) add(bau.klotz(0.6, y < 1 ? 1.05 : 0.95, 0.02, o.schrankfarbe, [-1.8, y, -D / 2 + 0.62], { rau: 0.5 }));
    // Kleinkram auf der Arbeitsplatte
    const kessel = gruppe(ctx, bau.zylinder(0.1, 0.12, 0.2, '#e0403a', { pos: [0, 0.1, 0], segmente: 16, rau: 0.3 }), bau.kugel(0.03, '#2f3238', { pos: [0, 0.22, 0] }));
    add(setze(kessel, 1.65, 0.95, -2.5));
    const brett = bau.klotz(0.4, 0.025, 0.28, '#d9a05b', [-1.2, 0.95, -2.5], { map: T.holz('#d9a05b'), rau: 0.7 }); add(brett);
    for (const [x, f] of [[-1.3, '#d9342b'], [-1.18, '#f7cf2d'], [-1.08, '#46a83a']]) add(bau.kugel(0.045, f, { ikosaeder: false, pos: [x, 1.02, -2.5], rau: 0.4 }));
    const topf = add(setze(M.pflanze(ctx, { groesse: 0.45 }), -0.2, 1.11, -2.7)); keineVerdeckung(topf);
    // Esstisch mit Stühlen, Obstschale
    add(setze(M.tisch(ctx, { b: 1.4, t: 0.85, farbe: '#c08a5a' }), TISCH[0], 0, TISCH[1]));
    const stuehle = [[0.45, -0.35, 0], [1.15, -0.35, 0], [-0.37, 0.3, 90], [1.97, 0.3, -90]];
    for (const [x, z, r] of stuehle) add(setze(M.stuhl(ctx, { farbe: '#a0683c' }), x, 0, z, r));
    const schale = bau.zylinder(0.2, 0.12, 0.08, '#f7f7f2', { pos: [TISCH[0] + 0.2, 0.79, TISCH[1] + 0.05], segmente: 18, rau: 0.3 }); add(schale);
    for (const [dx, dz, f] of [[0.12, 0.05, '#d9342b'], [0.27, 0.0, '#ff8a1f'], [0.2, 0.15, '#f7cf2d']]) add(bau.kugel(0.055, f, { ikosaeder: false, pos: [TISCH[0] + dx, 0.85, TISCH[1] + dz], rau: 0.4 }));
    const tischdecke = bau.ebene(0.5, 1.0, '#e0403a', { rau: 1, rot: [-Math.PI / 2, 0, 0], pos: [TISCH[0], 0.752, TISCH[1]], map: TX(ctx).streifen('#e0403a', '#ffffff', 8, true, [2, 1]) }); add(tischdecke);
    // Hängelampe über dem Tisch
    deckenlampe(ctx, welt, TISCH[0], TISCH[1], H, { basis: 2.4, weite: 8 });
    // Wanduhr, Kalender (Textfläche), Regalbrett mit Gläsern
    add(setze(M.wanduhr(ctx, { uhrzeit: '8:15', farbe: '#2f6fdb', radius: 0.2 }), -W / 2 + 0.02, 1.85, 0.6, 90));
    const kal = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.6), new THREE.MeshStandardMaterial({ map: kalenderTextur(ctx), roughness: 0.9 }));
    kal.position.set(W / 2 - 0.02, 1.6, -1.2); kal.rotation.y = -Math.PI / 2; add(kal);
    ctx.textflaeche('kalender', kal, { breite: 500, hoehe: 600, hintergrund: '#ffffff', farbe: '#2b1d14', schrift: 'hand', leer_sichtbar: true });
    add(bau.klotz(1.0, 0.04, 0.22, '#c08a5a', [W / 2 - 0.12, 1.95, 0.6], { rau: 0.7 })).rotation.y = Math.PI / 2;
    // Tür rechts vorn
    tuer(ctx, welt, { wand: 'rechts', u: 1.75, raum: R, farbe: '#c08a5a' });
    // Läufer vor der Küchenzeile
    add(bau.ebene(2.6, 0.8, '#ffffff', { map: bau.TEXTUREN.teppich('#2f6fdb', '#f3d9a4'), rau: 1, rot: [-Math.PI / 2, 0, 0], pos: [0.3, 0.006, -1.6] })).receiveShadow = true;
    return welt;
  },
});

function kalenderTextur(ctx) {
  return ctx.bau.canvasTextur('kueche|kalender', 250, 300, (x, b, h) => {
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, b, h);
    x.fillStyle = '#e0403a'; x.fillRect(0, 0, b, 70);
    x.fillStyle = '#ffffff'; x.font = '400 40px "Lilita One", sans-serif'; x.textAlign = 'center'; x.fillText('JULI', b / 2, 50);
    x.strokeStyle = '#c9ccd1'; x.lineWidth = 2;
    for (let i = 0; i <= 7; i++) { x.beginPath(); x.moveTo(10 + i * 32.8, 85); x.lineTo(10 + i * 32.8, 285); x.stroke(); }
    for (let j = 0; j <= 5; j++) { x.beginPath(); x.moveTo(10, 85 + j * 40); x.lineTo(240, 85 + j * 40); x.stroke(); }
    x.strokeStyle = '#e0403a'; x.lineWidth = 4; x.beginPath(); x.arc(10 + 3.5 * 32.8, 85 + 2.5 * 40, 16, 0, 7); x.stroke();
  });
}
