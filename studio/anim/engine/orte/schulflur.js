// Ort „schulflur“: langer Schulflur – bunte Spinde an der Rückwand, zwei Klassentüren mit
// Schildern (Textflächen), Pinnwand mit Zetteln (Textfläche), Pokalvitrine, Bank, Trinkbrunnen,
// Fenster an der linken Stirnwand, Leuchtpaneele.
//
// Raum: x = −8…8, z = −2…2, Decke 3.0 m. Spinde x −7…−2.2, Tür 1 bei x = −0.9, Pinnwand
// x 0.6…2.6, Tür 2 bei x = 4.2, Vitrine x 6.2. Vorderseite +Z; die Kamera bleibt im Flur.

import { registriereOrt } from '../registry.js';
import { raum, fenster, punktlicht, leuchtpaneel, wiederhole, TX, instanzen, boxGeo, setze, spot, keineVerdeckung, parkbank, leuchtMaterial } from '../bibliothek/teile.js';
import * as D from '../bibliothek/dinge.js';

const W = 16, T = 4, H = 3.0;

registriereOrt({
  name: 'schulflur',
  aliase: ['flur', 'gang', 'hallway'],
  beschreibung: 'Langer Schulflur mit bunten Spinden, zwei Klassentüren, Pinnwand, Pokalvitrine, Bank und Trinkbrunnen.',
  art: 'innen',
  standard_licht: 'innen_gemuetlich',
  schatten_radius: 9,
  sonne_drehung: -60,
  kamera_grenzen: { min: [-7.85, 0.25, -1.85], max: [7.85, 2.85, 1.85] },
  vorschau: { ansicht: 'totale', spots: ['spind', 'flur_mitte'] },
  parameter: {
    spindfarben: { typ: 'farben', standard: ['#e0403a', '#2f6fdb', '#f7cf2d', '#46a83a'], beschreibung: 'Farben der Spindtüren (wiederholt)' },
    wandfarbe: { typ: 'farbe', standard: '#f3ead0' },
  },
  spots: {
    spind: spot([-4.4, 0, -1.2], 180, 'stehen', 'vor dem eigenen Spind, schaut hinein'),
    spind_lehnen: spot([-3.2, 0, -1.25], 0, 'stehen', 'an die Spinde gelehnt, Blick zur Kamera'),
    tuer_1: spot([-0.9, 0, -1.25], 180, 'stehen', 'vor der Klassentür 1'),
    tuer_2: spot([4.2, 0, -1.25], 180, 'stehen', 'vor der Klassentür 2'),
    pinnwand: spot([1.6, 0, -1.2], 180, 'stehen', 'vor der Pinnwand, liest'),
    vitrine: spot([6.2, 0, -1.2], 180, 'stehen', 'vor der Pokalvitrine'),
    bank: spot([2.0, 0, 1.3], 180, 'sitzen', 'auf der Bank an der Vorderseite (Blick zu den Spinden)', 0.45),
    flur_mitte: spot([0.5, 0, 0.3], 0, 'stehen', 'mitten im Flur, Blick zur Kamera'),
    flur_links: spot([-7.0, 0, 0.2], 90, 'stehen', 'linkes Flurende'),
    flur_rechts: spot([7.0, 0, 0.2], -90, 'stehen', 'rechtes Flurende'),
    trinkbrunnen: spot([-1.9, 0, 1.2], 90, 'stehen', 'am Trinkbrunnen'),
  },
  ansichten: {
    totale: { pos: [7.4, 2.25, 1.7], blick: [-1.5, 1.0, -1.4], fov: 64, beschreibung: 'vom rechten Flurende schräg den Flur entlang mit Spinden und Türen' },
    lang: { pos: [7.6, 1.6, 0.2], blick: [-8, 1.3, 0], fov: 50, beschreibung: 'den ganzen Flur entlang' },
    spinde: { pos: [-4.0, 1.5, 1.8], blick: [-4.4, 1.2, -2.0], fov: 60, beschreibung: 'frontal auf die Spinde' },
    pinnwand: { pos: [1.6, 1.6, 1.4], blick: [1.6, 1.6, -2.0], fov: 45, beschreibung: 'auf die Pinnwand' },
    vitrine: { pos: [5.0, 1.5, 1.5], blick: [6.2, 1.3, -2.0], fov: 45, beschreibung: 'auf die Pokalvitrine' },
  },
  textflaechen: {
    pinnwand: { beschreibung: 'großer Zettel auf der Pinnwand (0.9 × 0.6 m), z. B. „Dienstag: Schwerkraft fällt aus!“' },
    tuerschild_1: { beschreibung: 'Schild an Tür 1 (0.5 × 0.25 m), ohne Text „KLASSE 3a“' },
    tuerschild_2: { beschreibung: 'Schild an Tür 2 (0.5 × 0.25 m), ohne Text „KLASSE 3b“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const r = ctx.zufall;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    const R = { b: W, t: T };
    const wand = bau.material(o.wandfarbe, { rau: 0.92 });
    const boden = bau.material('#ffffff', { map: wiederhole(ctx, TX(ctx).linoleum('#9fb7a6'), 1, 1), rau: 0.45 });
    add(raum(ctx, { b: W, t: T, h: H, wand, boden, bodenMeter: 2, oeffnungen: [{ wand: 'links', u0: -1.2, u1: 1.2, y0: 0.9, y1: 2.5 }] }));
    fenster(ctx, welt, { wand: 'links', u: 0, y: 1.7, b: 2.4, h: 1.6, raum: R });
    for (const [b, p, ry] of [[W, [0, 0.6, -T / 2 + 0.01], 0]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(b, 1.2), bau.material('#9fc7d8', { rau: 0.6 })); m.position.set(...p); m.rotation.y = ry; m.receiveShadow = true; add(m); }
    // Spinde (Instanzen: Korpus, Türen, Schlitze, Griffe)
    const n = 12, sb = 0.4, x0 = -7;
    const koerper = [], tueren = [], griffe = [], schlitze = [];
    for (let i = 0; i < n; i++) {
      const x = x0 + sb / 2 + i * sb;
      koerper.push({ pos: [x, 0.95, -T / 2 + 0.28], s: [sb - 0.01, 1.9, 0.5] });
      tueren.push({ pos: [x, 1.0, -T / 2 + 0.535], s: [sb - 0.04, 1.75, 0.02], farbe: o.spindfarben[i % o.spindfarben.length] });
      griffe.push({ pos: [x + 0.12, 1.0, -T / 2 + 0.555], s: [0.03, 0.14, 0.03] });
      for (let k = 0; k < 3; k++) schlitze.push({ pos: [x, 1.6 + k * 0.05, -T / 2 + 0.547], s: [0.22, 0.012, 0.01] });
    }
    add(instanzen(ctx, boxGeo(ctx, 1, 1, 1), bau.material('#8c939b', { rau: 0.5, metall: 0.2 }), koerper));
    add(instanzen(ctx, boxGeo(ctx, 1, 1, 1), bau.material('#ffffff', { rau: 0.45, metall: 0.15 }), tueren, { farben: true }));
    add(instanzen(ctx, boxGeo(ctx, 1, 1, 1), bau.material('#c8ccd4', { rau: 0.3, metall: 0.35 }), griffe, { schatten: false }));
    add(instanzen(ctx, boxGeo(ctx, 1, 1, 1), bau.material('#2f3238', { rau: 0.6 }), schlitze, { schatten: false }));
    // Klassentüren mit Schildern
    const tuer = (x, name, text) => {
      add(bau.klotz(1.2, 2.25, 0.08, '#f7f5ef', [x, 0, -T / 2 + 0.04], { rau: 0.6 }));
      add(bau.klotz(1.0, 2.1, 0.06, '#5b8c5a', [x, 0, -T / 2 + 0.07], { rau: 0.5 }));
      const glas = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.6), new THREE.MeshStandardMaterial({ color: 0xbfd9ef, roughness: 0.1, emissive: new THREE.Color('#fff2d6'), emissiveIntensity: 0.3 })); glas.position.set(x, 1.55, -T / 2 + 0.105); add(glas);
      add(bau.kugel(0.04, '#c8ccd4', { ikosaeder: false, pos: [x + 0.38, 1.05, -T / 2 + 0.13], metall: 0.35 }));
      const sf = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text, farbe: '#2b1d14', hintergrund: '#ffffff', breite: 400, hoehe: 200, polster: 0.1, schrift: 'lilita', radius: 12 }), roughness: 0.6 }));
      sf.position.set(x, 2.45, -T / 2 + 0.02); add(sf);
      ctx.textflaeche(name, sf, { breite: 400, hoehe: 200, hintergrund: '#ffffff', farbe: '#2b1d14', schrift: 'lilita', leer_sichtbar: true });
    };
    tuer(-0.9, 'tuerschild_1', 'KLASSE 3a');
    tuer(4.2, 'tuerschild_2', 'KLASSE 3b');
    // Pinnwand mit bunten Zetteln und großem Zettel (Textfläche)
    add(bau.klotz(2.0, 1.2, 0.04, '#b9834f', [1.6, 1.0, -T / 2 + 0.02], { rau: 0.95 }));
    add(bau.klotz(1.9, 1.1, 0.02, '#c9a06b', [1.6, 1.05, -T / 2 + 0.045], { rau: 1, schatten: false }));
    const zettel = [];
    for (let i = 0; i < 7; i++) zettel.push({ pos: [0.8 + r() * 1.6, 1.15 + r() * 0.85, -T / 2 + 0.058], rot: [0, 0, (r() - 0.5) * 16], s: [0.22, 0.28, 0.004], farbe: ['#ffffff', '#fff59a', '#ffd1e8', '#cfefff'][i % 4] });
    add(instanzen(ctx, boxGeo(ctx, 1, 1, 1), bau.material('#ffffff', { rau: 0.9 }), zettel, { schatten: false, farben: true }));
    const gz = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: 'SPORTFEST am Freitag!', farbe: '#2b1d14', hintergrund: '#fff59a', breite: 600, hoehe: 400, polster: 0.1, schrift: 'hand' }), roughness: 0.9 }));
    gz.position.set(1.5, 1.55, -T / 2 + 0.062); gz.rotation.z = 0.03; add(gz);
    ctx.textflaeche('pinnwand', gz, { breite: 600, hoehe: 400, hintergrund: '#fff59a', farbe: '#2b1d14', schrift: 'hand', leer_sichtbar: true });
    // Pokalvitrine
    const vit = new THREE.Group();
    vit.add(bau.klotz(1.6, 0.8, 0.5, '#8a5a33', [0, 0, 0], { rau: 0.7 }));
    vit.add(bau.klotz(1.6, 0.06, 0.5, '#8a5a33', [0, 2.0, 0], { rau: 0.7 }));
    for (const s of [-1, 1]) vit.add(bau.klotz(0.06, 1.2, 0.5, '#8a5a33', [s * 0.77, 0.8, 0], { rau: 0.7 }));
    vit.add(bau.klotz(1.5, 0.03, 0.45, '#e9f2f8', [0, 1.35, 0], { rau: 0.1 }));
    for (const [x, y, s] of [[-0.45, 0.8, 0.8], [0.1, 0.8, 1.1], [0.5, 0.8, 0.7], [-0.2, 1.38, 0.7], [0.4, 1.38, 0.6]]) { const p = D.pokal(ctx, {}); p.position.set(x, y, 0); p.scale.setScalar(s); keineVerdeckung(p); vit.add(p); }
    const vg = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.2), new THREE.MeshStandardMaterial({ color: 0xdff1ff, transparent: true, opacity: 0.18, roughness: 0.05, depthWrite: false })); vg.position.set(0, 1.4, 0.26); vg.userData.keine_verdeckung = true; vit.add(vg);
    add(setze(vit, 6.2, 0, -T / 2 + 0.27));
    // Bank an der Vorderseite (Blick zu den Spinden), Trinkbrunnen, Mülleimer
    add(setze(parkbank(ctx, '#2f6fdb', '#2f3238'), 2.0, 0, 1.5, 180));
    const tb = new THREE.Group();
    tb.add(bau.klotz(0.5, 0.9, 0.35, '#c8ccd4', [0, 0, 0], { rau: 0.3, metall: 0.25 }));
    tb.add(bau.klotz(0.46, 0.05, 0.3, '#8c939b', [0, 0.9, 0.0], { rau: 0.2 }));
    tb.add(bau.zylinder(0.015, 0.015, 0.08, '#c8ccd4', { pos: [0, 0.97, 0], segmente: 8 }));
    add(setze(tb, -1.9, 0, 1.75, 180));
    add(setze(D.rucksack(ctx, { farbe: '#46a83a' }), -5.6, 0, -1.45, 10));
    add(setze(D.fussball(ctx, {}), -6.4, 0, -1.3));
    // Licht
    for (const x of [-5.5, -1.5, 2.5, 6.5]) { const p = leuchtpaneel(ctx, 1.4, 0.4); p.position.set(x, H - 0.03, 0); add(p); }
    punktlicht(ctx, welt, [-2.5, H - 0.35, 0.3], { farbe: '#fff4e0', basis: 1.8, weite: 9, abfall: 1 });
    punktlicht(ctx, welt, [4.5, H - 0.35, 0.3], { farbe: '#fff4e0', basis: 1.6, weite: 9, abfall: 1 });
    return welt;
  },
});
