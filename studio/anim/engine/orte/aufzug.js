// Ort „aufzug“: Aufzugkabine – Wände aus gebürstetem Stahl, Handlauf, Spiegelband, Deckenlicht,
// Schiebetüren in der Rückwand mit Stockwerksanzeige darüber (Textfläche), Tastenfeld mit
// Stockwerkknöpfen und rotem Notrufknopf, dahinter ein Hausflur (sichtbar bei offenen Türen).
// Animierte Türen: "tueren": "keine" + Requisit „aufzugtuer“ auf Spot „tueren“ + Effekt „oeffnen“.
//
// Kabine: x = −1.1…1.1, z = −1.0…1.0, Höhe 2.5 m; Türöffnung in der Rückwand (x −0.55…0.55).
// Die Kamera darf vorn durch die (unsichtbare) Vorderwand hineinschauen (Puppenhaus).

import { registriereOrt } from '../registry.js';
import { raum, punktlicht, leuchtMaterial, TX, setze, spot, keineVerdeckung, gruppe } from '../bibliothek/teile.js';
import * as D from '../bibliothek/dinge.js';

const B = 2.2, T = 2.0, H = 2.5;

registriereOrt({
  name: 'aufzug',
  aliase: ['fahrstuhl', 'lift', 'elevator'],
  beschreibung: 'Enge Aufzugkabine aus Stahl mit Schiebetüren, Stockwerksanzeige, Tastenfeld und rotem Notrufknopf – dahinter ein Hausflur.',
  art: 'innen',
  standard_licht: 'innen_gemuetlich',
  schatten_radius: 4,
  kamera_grenzen: { min: [-1.0, 0.3, -0.9], max: [1.0, 2.35, 3.6] },
  vorschau: { ansicht: 'totale', spots: ['links', 'rechts'] },
  parameter: {
    tueren: { typ: 'wahl', werte: ['zu', 'offen', 'keine'], standard: 'zu', beschreibung: 'Türen zu, offen oder keine (für das Requisit „aufzugtuer“ mit Effekt „oeffnen“)' },
    stockwerk: { typ: 'text', max_laenge: 4, standard: '3', beschreibung: 'Anzeige über der Tür, wenn kein Text im Drehbuch steht' },
    wandfarbe: { typ: 'farbe', standard: '#c9d0d6', beschreibung: 'Stahlton der Wände' },
  },
  spots: {
    links: spot([-0.55, 0, 0.15], 10, 'stehen', 'links in der Kabine, Blick zur Kamera'),
    rechts: spot([0.5, 0, 0.15], -10, 'stehen', 'rechts in der Kabine, Blick zur Kamera'),
    mitte: spot([0, 0, 0.3], 0, 'stehen', 'mitten in der Kabine'),
    hinten_links: spot([-0.7, 0, -0.55], 0, 'stehen', 'hinten links an der Tür'),
    knoepfe: spot([0.55, 0, -0.35], 90, 'stehen', 'am Tastenfeld, drückt Knöpfe'),
    tueren: spot([0, 0, -T / 2], 0, 'ablage', 'Türöffnung (für das Requisit „aufzugtuer“)'),
    flur: spot([0, 0, -2.2], 0, 'stehen', 'draußen im Hausflur vor der Tür (Blick in die Kabine)'),
    boden: spot([-0.4, 0, 0.3], 30, 'sitzen', 'auf dem Kabinenboden sitzen (stecken geblieben …)', 0),
    notruf: spot([0.9, 1.15, -0.35], -90, 'ablage', 'der rote Notrufknopf (Ziel für zeigen/anschauen)'),
  },
  ansichten: {
    totale: { pos: [0.25, 1.55, 3.4], blick: [0, 1.15, -1.0], fov: 46, beschreibung: 'von vorn in die offene Kabine (Puppenhaus-Blick)' },
    tuer: { pos: [0, 1.5, 0.9], blick: [0, 1.3, -1.0], fov: 62, beschreibung: 'in der Kabine auf die Türen und die Anzeige' },
    knoepfe: { pos: [-0.3, 1.35, 0.3], blick: [0.95, 1.15, -0.35], fov: 38, beschreibung: 'nah aufs Tastenfeld mit Notrufknopf' },
    anzeige: { pos: [0, 1.6, 0.6], blick: [0, 2.32, -1.0], fov: 40, beschreibung: 'hinauf zur Stockwerksanzeige' },
    von_oben: { pos: [0.6, 2.3, 0.8], blick: [-0.2, 0, -0.2], fov: 72, beschreibung: 'von der Decke (eingesperrt!)' },
  },
  textflaechen: {
    anzeige: { beschreibung: 'leuchtende Stockwerksanzeige über der Tür (0.4 × 0.18 m), z. B. „3“ oder „!!!“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    const stahl = bau.material('#ffffff', { map: TX(ctx).metall(o.wandfarbe, [2, 2]), rau: 0.35, metall: 0.25 });
    const boden = bau.material('#ffffff', { map: TX(ctx).kies('#6f7277', [2, 2]), rau: 0.8 });
    add(raum(ctx, { b: B, t: T, h: H, wand: stahl, boden, decke: '#e4e8ec', sockel: '#8c939b', bodenMeter: 1.2, texturMeter: 1.4, oeffnungen: [{ wand: 'hinten', u0: -0.55, u1: 0.55, y0: 0, y1: 2.1 }] }));
    // Handlauf und Spiegelband an den Seiten
    for (const s of [-1, 1]) {
      add(bau.kiste(0.05, 0.05, T - 0.3, '#d7dde3', { pos: [s * (B / 2 - 0.08), 0.95, 0], metall: 0.35, rau: 0.2 }));
      const sp = new THREE.Mesh(new THREE.PlaneGeometry(T - 0.4, 0.8), bau.material('#e9f2f8', { rau: 0.05, metall: 0.4 }));
      sp.position.set(s * (B / 2 - 0.012), 1.55, 0); sp.rotation.y = -s * Math.PI / 2; add(sp);
    }
    // Türrahmen, Anzeige
    add(bau.klotz(1.3, 0.12, 0.08, '#8c939b', [0, 2.1, -T / 2 + 0.04], { rau: 0.3, metall: 0.3 }));
    for (const s of [-1, 1]) add(bau.klotz(0.1, 2.1, 0.08, '#8c939b', [s * 0.6, 0, -T / 2 + 0.04], { rau: 0.3, metall: 0.3 }));
    add(bau.klotz(0.5, 0.24, 0.04, '#1d1d22', [0, 2.2, -T / 2 + 0.02], { rau: 0.3 }));
    const aTex = ctx.textTextur({ text: o.stockwerk, farbe: '#ff5a3c', hintergrund: '#120808', breite: 256, hoehe: 116, polster: 0.06, schrift: 'fredoka' });
    const an = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.18), new THREE.MeshStandardMaterial({ map: aTex, emissive: new THREE.Color('#ffffff'), emissiveMap: aTex, emissiveIntensity: 1.0, roughness: 0.3 }));
    an.position.set(0, 2.32, -T / 2 + 0.045); add(an);
    ctx.textflaeche('anzeige', an, { breite: 256, hoehe: 116, hintergrund: '#120808', farbe: '#ff5a3c', schrift: 'fredoka', leuchten: 1.0, leer_sichtbar: true });
    // Türen
    if (o.tueren !== 'keine') {
      const t = D.aufzugtuer(ctx, { offen: o.tueren === 'offen' ? 1 : 0 });
      setze(t, 0, 0, -T / 2 - 0.08); add(t);
    }
    // Tastenfeld rechts neben der Tür
    const feld = new THREE.Group();
    feld.add(bau.klotz(0.3, 0.75, 0.03, '#aeb6be', [0, 0, 0], { rau: 0.3, metall: 0.3 }));
    const knopf = leuchtMaterial(ctx, '#fff6d8', { tag: 0.55, nacht: 0.9, leucht: '#ffd27a', rau: 0.4 });
    const ziffern = ['5', '4', '3', '2', '1', 'E'];
    ziffern.forEach((z, i) => {
      const k = bau.zylinder(0.035, 0.035, 0.02, '#ffffff', { material: knopf, pos: [-0.06 + (i % 2) * 0.12, 0.62 - Math.floor(i / 2) * 0.14, 0.025], rot: [Math.PI / 2, 0, 0], segmente: 16, schatten: false });
      feld.add(k);
      const zt = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.05), new THREE.MeshBasicMaterial({ map: ctx.textTextur({ text: z, farbe: '#2b2b30', hintergrund: null, breite: 64, hoehe: 64, polster: 0.05, schrift: 'fredoka' }), transparent: true }));
      zt.position.set(-0.06 + (i % 2) * 0.12, 0.62 - Math.floor(i / 2) * 0.14, 0.037); feld.add(zt);
    });
    const not = bau.zylinder(0.06, 0.06, 0.03, '#ff2d2d', { pos: [0, 0.12, 0.03], rot: [Math.PI / 2, 0, 0], segmente: 20, leuchten: 0.8, schatten: false });
    feld.add(not);
    const glocke = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.08), new THREE.MeshBasicMaterial({ map: glockenTextur(ctx), transparent: true }));
    glocke.position.set(0, 0.12, 0.047); feld.add(glocke);
    feld.position.set(B / 2 - 0.02, 0.75, -0.35); feld.rotation.y = -Math.PI / 2;
    add(feld);
    // Deckenlicht
    const p = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.2), leuchtMaterial(ctx, '#fffdf5', { tag: 1.0, nacht: 1.3, leucht: '#fff4dc' }));
    p.rotation.x = Math.PI / 2; p.position.set(0, H - 0.01, 0); p.userData.keine_verdeckung = true; add(p);
    punktlicht(ctx, welt, [0, H - 0.25, 0.2], { farbe: '#fff4e0', basis: 1.4, weite: 6, abfall: 1 });
    // Hausflur hinter der Tür
    const flur = new THREE.Group();
    const fb = new THREE.Mesh(new THREE.PlaneGeometry(6, 4), bau.material('#ffffff', { map: bau.TEXTUREN.fliesen('#d9d2c3', [4, 3]), rau: 0.6 })); fb.rotation.x = -Math.PI / 2; fb.position.set(0, 0, -3.0); fb.receiveShadow = true; flur.add(fb);
    const fw = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), bau.material('#e7d8b8', { rau: 0.9 })); fw.position.set(0, 1.5, -4.6); flur.add(fw);
    const schild = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: o.stockwerk, farbe: '#ffffff', hintergrund: '#2f6fdb', breite: 200, hoehe: 200, polster: 0.1, schrift: 'lilita', radius: 20 }), roughness: 0.6 }));
    schild.position.set(0, 1.7, -4.58); flur.add(schild);
    const pflanze = gruppe(ctx, bau.zylinder(0.18, 0.14, 0.36, '#c96a3b', { pos: [0, 0.18, 0], segmente: 12 }), bau.kugel(0.32, '#3f9b2f', { detail: 1, pos: [0, 0.6, 0] }));
    pflanze.position.set(1.6, 0, -4.2); flur.add(pflanze);
    punktlicht(ctx, flur, [0, 2.6, -3.2], { farbe: '#ffe2b8', basis: 1.0, weite: 5, abfall: 1 });
    keineVerdeckung(flur);
    add(flur);
    return welt;
  },
});

function glockenTextur(ctx) {
  return ctx.bau.canvasTextur('aufzug|glocke', 64, 64, (x) => {
    x.clearRect(0, 0, 64, 64);
    x.fillStyle = '#ffffff';
    x.beginPath(); x.moveTo(14, 44); x.quadraticCurveTo(16, 14, 32, 12); x.quadraticCurveTo(48, 14, 50, 44); x.closePath(); x.fill();
    x.fillRect(10, 42, 44, 6); x.beginPath(); x.arc(32, 52, 5, 0, 7); x.fill();
  });
}
