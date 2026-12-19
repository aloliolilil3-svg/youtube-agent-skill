// Ort „supermarkt“: heller Supermarkt – zwei Regal-Gondeln mit Gängen, Wandregale, zwei
// Tiefkühltruhen rechts, Kasse vorn links, Obststand, Einkaufswagen, Glas-Schiebetür rechts,
// Leuchtpaneele an der Decke, Hängeschilder.
//
// Raum: x = −6…6, z = −5…5, Decke 3.6 m. Gondeln bei x = −2.6 und x = 0.8 (z −3.4…1.4),
// Truhen bei x = 3.6 (z −2.9 und −0.3), Kasse bei (−3.9, 3.1), Eingang rechte Wand bei z = 3.2.

import { registriereOrt } from '../registry.js';
import { raum, fenster, punktlicht, leuchtpaneel, wiederhole, TX, instanzen, boxGeo, setze, spot, gruppe, keineVerdeckung } from '../bibliothek/teile.js';
import * as M from '../bibliothek/moebel.js';

const W = 12, T = 10, H = 3.6;

registriereOrt({
  name: 'supermarkt',
  aliase: ['supermarket', 'laden', 'einkaufsladen'],
  beschreibung: 'Heller Supermarkt mit Regalgängen, zwei Tiefkühltruhen voller Eis, Kasse, Obststand und Einkaufswagen.',
  art: 'innen',
  standard_licht: 'innen_gemuetlich',
  schatten_radius: 8,
  sonne_drehung: -60,
  kamera_grenzen: { min: [-5.85, 0.25, -4.85], max: [5.85, 3.4, 4.85] },
  vorschau: { ansicht: 'totale', spots: ['truhe', 'gang_rechts'] },
  parameter: {
    wandfarbe: { typ: 'farbe', standard: '#eef3f0' },
    akzent: { typ: 'farbe', standard: '#e0403a', beschreibung: 'Farbe des Ladens (Schilder, Kasse, Streifen)' },
    truhen: { typ: 'ganzzahl', min: 0, max: 2, standard: 2, beschreibung: 'Tiefkühltruhen rechts (0 = frei für ein eigenes Truhen-Requisit)' },
  },
  spots: {
    eingang: spot([5.0, 0, 3.2], -90, 'stehen', 'gerade durch die Schiebetür gekommen'),
    gang_links: spot([-4.4, 0, 0.6], 0, 'stehen', 'Gang links zwischen Wandregal und Gondel'),
    gang_mitte: spot([-0.9, 0, 0.6], 0, 'stehen', 'mittlerer Gang zwischen den Gondeln'),
    gang_rechts: spot([2.4, 0, 0.9], 0, 'stehen', 'rechter Gang vor den Tiefkühltruhen'),
    gang_hinten: spot([0.0, 0, -4.1], 0, 'stehen', 'hinten quer vor dem Wandregal'),
    truhe: spot([2.45, 0, -1.6], 90, 'stehen', 'direkt vor den Tiefkühltruhen, schaut hinein'),
    truhe_ablage: spot([3.6, 0.9, -1.6], 0, 'ablage', 'auf dem Glasdeckel der Truhe'),
    truhe_platz: spot([3.6, 0, -1.6], 90, 'ablage', 'Platz der Truhen (Boden; für ein eigenes Truhen-Requisit mit "truhen": 0)'),
    kasse: spot([-3.3, 0, 4.0], 180, 'stehen', 'an der Kasse (Kundenseite)'),
    kassierer: spot([-3.9, 0, 2.35], 0, 'sitzen', 'Kassiererin hinter der Kasse', 0.6),
    kassenband: spot([-4.3, 0.88, 3.1], 0, 'ablage', 'auf dem Kassenband'),
    obst: spot([3.0, 0, 3.6], -45, 'stehen', 'am Obststand'),
    mitte: spot([0.9, 0, 3.0], 0, 'stehen', 'vorn in der Mitte, Blick zur Kamera'),
  },
  ansichten: {
    totale: { pos: [5.5, 3.15, 4.6], blick: [0.2, 0.75, -2.2], fov: 64, beschreibung: 'aus der vorderen rechten Ecke über Truhen und Gänge' },
    truhen: { pos: [0.9, 1.75, 1.6], blick: [3.6, 0.7, -1.6], fov: 52, beschreibung: 'auf die Tiefkühltruhen' },
    gang: { pos: [-0.9, 1.6, 4.6], blick: [-0.9, 1.1, -4.5], fov: 50, beschreibung: 'den mittleren Gang hinunter' },
    kasse: { pos: [-1.6, 1.7, 4.6], blick: [-4.0, 0.9, 2.9], fov: 52, beschreibung: 'auf die Kasse' },
    eingang: { pos: [1.2, 1.7, 1.0], blick: [6, 1.2, 3.2], fov: 55, beschreibung: 'auf die Glas-Schiebetür' },
  },
  textflaechen: {
    angebot: { beschreibung: 'großes Schild an der Rückwand (3 × 0.8 m), ohne Text „SUPERMARKT“' },
    schild_truhen: { beschreibung: 'Hängeschild über den Truhen (1.6 × 0.5 m), ohne Text „TIEFKÜHL“' },
    schild_gang: { beschreibung: 'Hängeschild über dem mittleren Gang (1.6 × 0.5 m), ohne Text „SÜSSES“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const Tx = bau.TEXTUREN;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    const R = { b: W, t: T };
    const wand = bau.material(o.wandfarbe, { rau: 0.9 });
    const boden = new THREE.MeshStandardMaterial({ map: wiederhole(ctx, Tx.fliesen('#eceae4'), 1, 1), roughness: 0.3 });
    add(raum(ctx, { b: W, t: T, h: H, wand, boden, bodenMeter: 1.2, oeffnungen: [{ wand: 'rechts', u0: 2.3, u1: 4.1, y0: 0, y1: 2.6 }, { wand: 'rechts', u0: -1.0, u1: 1.4, y0: 1.0, y1: 2.6 }] }));
    // Akzentstreifen
    for (const [b, p, ry] of [[W, [0, 2.9, -T / 2 + 0.012], 0], [T, [-W / 2 + 0.012, 2.9, 0], Math.PI / 2]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(b, 0.35), bau.material(o.akzent, { rau: 0.7 })); m.position.set(...p); m.rotation.y = ry; add(m); }
    // Eingang: Glas-Schiebetür (offen), Schaufenster
    fenster(ctx, welt, { wand: 'rechts', u: 3.2, y: 1.3, b: 1.8, h: 2.6, raum: R, sprossen: false, himmel: 1.25 });
    fenster(ctx, welt, { wand: 'rechts', u: 0.2, y: 1.8, b: 2.4, h: 1.6, raum: R, sprossen: false, himmel: 1.2 });
    const glas = new THREE.MeshStandardMaterial({ color: 0xdff1ff, roughness: 0.05, transparent: true, opacity: 0.22, depthWrite: false });
    for (const z of [2.0, 4.4]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.5, 0.95), glas); p.position.set(W / 2 - 0.08, 1.25, z); p.userData.keine_verdeckung = true; add(p); }
    add(bau.klotz(0.2, 0.25, 2.0, '#8c939b', [W / 2 - 0.1, 2.6, 3.2], { rau: 0.4 }));
    // Wandregale links und hinten
    add(setze(M.ladenregal(ctx, { b: 7.0, h: 2.0, t: 0.6, ware: 'bunt' }), -W / 2 + 0.32, 0, -0.6, 90));
    add(setze(M.ladenregal(ctx, { b: 8.4, h: 2.0, t: 0.6, ware: 'flaschen', farben: ['#46a83a', '#e0403a', '#f7cf2d', '#7ec8f2', '#ff8a1f'] }), -0.6, 0, -T / 2 + 0.32));
    // Gondeln (zwei Regale Rücken an Rücken)
    for (const [x, ware] of [[-2.6, 'kisten'], [0.8, 'dosen']]) {
      add(setze(M.ladenregal(ctx, { b: 4.8, h: 1.7, t: 0.55, ware }), x - 0.28, 0, -1.0, -90));
      add(setze(M.ladenregal(ctx, { b: 4.8, h: 1.7, t: 0.55, ware: ware === 'kisten' ? 'bunt' : 'kisten' }), x + 0.28, 0, -1.0, 90));
      for (const z of [1.68, -3.68]) {
        add(bau.klotz(0.62, 0.9, 0.6, o.akzent, [x, 0, z], { rau: 0.5 }));
        for (let k = 0; k < 6; k++) add(bau.klotz(0.26, 0.2, 0.24, ['#f7cf2d', '#ffffff', '#2f6fdb'][k % 3], [x - 0.15 + (k % 2) * 0.3, 0.9 + Math.floor(k / 2) * 0.2, z], { rau: 0.6, schatten: false }));
      }
    }
    // Tiefkühltruhen
    for (let i = 0; i < o.truhen; i++) add(setze(M.tiefkuehltruhe(ctx, { b: 2.4 }), 3.6, 0, -2.9 + i * 2.6, 90));
    add(bau.klotz(0.06, 0.4, 5.4, '#7ec8f2', [5.95, 2.2, -1.6], { leuchten: 0.3, rau: 0.4 }));
    // Kasse vorn links mit Hocker
    add(setze(M.kasse(ctx, { farbe: o.akzent }), -3.9, 0, 3.1, 180));
    add(bau.zylinder(0.2, 0.2, 0.08, '#2f3238', { pos: [-3.9, 0.56, 2.35], segmente: 14 }));
    add(bau.zylinder(0.04, 0.04, 0.52, '#8c939b', { pos: [-3.9, 0.26, 2.35], segmente: 8 }));
    add(bau.klotz(0.06, 1.2, 0.06, '#2f3238', [-2.7, 0, 3.1], { rau: 0.5 }));
    add(bau.klotz(0.5, 0.35, 0.04, o.akzent, [-2.7, 1.2, 3.1], { leuchten: 0.25 }));
    // Obststand (Kisten mit Obst)
    const obst = gruppe(ctx);
    const farben = ['#d9342b', '#ff8a1f', '#f7cf2d', '#46a83a', '#8a4fd6', '#e0403a'];
    const fr = [];
    [[0, 0], [0.65, 0], [1.3, 0], [0, 0.55], [0.65, 0.55], [1.3, 0.55]].forEach(([x, z], i) => {
      const y = z > 0 ? 0.62 : 0.82;
      obst.add(bau.klotz(0.6, 0.18, 0.5, '#c08a5a', [x, y - 0.18, z], { map: Tx.holz('#c08a5a'), rau: 0.8 }));
      for (let k = 0; k < 12; k++) fr.push({ pos: [x - 0.22 + (k % 4) * 0.15, y + 0.04 + (k > 7 ? 0.06 : 0), z - 0.15 + Math.floor(k / 4) * 0.14], s: 0.065, farbe: farben[i] });
    });
    obst.add(instanzen(ctx, new THREE.IcosahedronGeometry(1, 1), bau.material('#ffffff', { rau: 0.4 }), fr, { schatten: false, farben: true }));
    obst.add(bau.klotz(2.0, 0.64, 0.9, '#8a5a33', [0.65, 0, 0.28], { rau: 0.8 }));
    add(setze(obst, 2.6, 0, 3.0, -20));
    // Einkaufswagen
    for (const [x, z, r] of [[4.6, 4.3, -100], [4.9, 4.45, -100]]) add(setze(M.einkaufswagen(ctx), x, 0, z, r));
    add(setze(M.einkaufswagen(ctx), -1.4, 0, 0.6, 15));
    // Decke: Leuchtpaneele + zwei Lichter
    for (const x of [-3.5, 0, 3.5]) for (const z of [-3, 0, 3]) { const p = leuchtpaneel(ctx, 1.6, 0.5); p.position.set(x, H - 0.03, z); add(p); }
    punktlicht(ctx, welt, [-1.5, H - 0.4, -0.5], { farbe: '#f4f8ff', basis: 2.2, weite: 12, abfall: 1 });
    punktlicht(ctx, welt, [3.2, H - 0.4, 1.5], { farbe: '#f4f8ff', basis: 1.8, weite: 10, abfall: 1 });
    // Schilder (Textflächen)
    const schild = (name, text, b, h, pos, ry, haengend) => {
      const g = new THREE.Group();
      if (haengend) for (const s of [-1, 1]) g.add(bau.kiste(0.01, H - pos[1] - h / 2, 0.01, '#8c939b', { pos: [s * b * 0.4, h / 2 + (H - pos[1] - h / 2) / 2, 0], schatten: false }));
      const tex = ctx.textTextur({ text, farbe: '#ffffff', hintergrund: o.akzent, breite: 800, hoehe: Math.round((800 * h) / b), polster: 0.1, schrift: 'lilita', radius: 20 });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(b, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, side: haengend ? THREE.DoubleSide : THREE.FrontSide }));
      g.add(m); g.position.set(...pos); g.rotation.y = ry;
      keineVerdeckung(g); add(g);
      ctx.textflaeche(name, m, { breite: 800, hoehe: Math.round((800 * h) / b), hintergrund: o.akzent, farbe: '#ffffff', schrift: 'lilita', leer_sichtbar: true });
    };
    schild('angebot', 'SUPERMARKT', 3.0, 0.8, [-0.6, 2.95, -T / 2 + 0.03], 0, false);
    schild('schild_truhen', 'TIEFKÜHL', 1.6, 0.5, [3.6, 2.7, -1.6], -Math.PI / 2, true);
    schild('schild_gang', 'SÜSSES', 1.6, 0.5, [-0.9, 2.7, -1.0], 0, true);
    return welt;
  },
});
