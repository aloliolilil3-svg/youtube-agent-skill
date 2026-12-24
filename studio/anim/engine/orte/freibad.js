// Ort „freibad“: Freibad – Schwimmbecken mit klarem Wasser (Figuren stehen bis zur Brust darin),
// Bahnleinen, Sprungbrett, Leiter, Bademeister-Hochsitz, Liegewiese mit Liegestühlen und
// Sonnenschirmen, Kiosk, Hecke.
//
// Koordinaten: Becken x −8…8, z −8…−1 (Wasseroberfläche y = −0.12, Boden y = −1.5);
// Beckenrand y = 0; Liegewiese vorn (z 1…7); Sprungbrett am rechten Beckenende (x ≈ 8.3).
// Spots „wasser_…“ liegen unter der Oberfläche: Figuren stehen dort im Wasser.

import { registriereOrt } from '../registry.js';
import { TX, baum, hecke, wolke, huegel, bodenFlaeche, wasserMaterial, instanzen, boxGeo, setze, spot, keineVerdeckung, gruppe, leuchtMaterial } from '../bibliothek/teile.js';
import * as D from '../bibliothek/dinge.js';

const B = { x0: -8, x1: 8, z0: -8, z1: -1, wasser: -0.12, boden: -1.5 };

registriereOrt({
  name: 'freibad',
  aliase: ['schwimmbad', 'pool', 'bad'],
  beschreibung: 'Freibad: großes Becken mit klarem Wasser und Bahnleinen, Sprungbrett, Bademeister-Hochsitz, Liegewiese mit Liegestühlen und Sonnenschirmen, Kiosk.',
  art: 'aussen',
  standard_licht: 'tag',
  schatten_radius: 18,
  vorschau: { ansicht: 'totale', spots: ['wasser_mitte', 'beckenrand'] },
  parameter: {
    wasserfarbe: { typ: 'farbe', standard: '#38b6e8' },
    leinen: { typ: 'bool', standard: true, beschreibung: 'Bahnleinen im Wasser' },
    liegestuehle: { typ: 'bool', standard: true },
  },
  spots: {
    beckenrand: spot([-2.5, 0, 0.0], 180, 'stehen', 'am vorderen Beckenrand, schaut aufs Wasser'),
    beckenrand_sitzen: spot([1.5, 0, -0.78], 180, 'sitzen', 'auf dem Beckenrand sitzen, Beine im Wasser (Blick übers Becken)', 0.03),
    wasser_mitte: spot([0, -1.1, -4.2], 0, 'stehen', 'im Wasser, Beckenmitte (bis zur Brust im Wasser), Blick zur Kamera'),
    wasser_links: spot([-4.5, -1.1, -3.6], 20, 'stehen', 'im Wasser links'),
    wasser_rechts: spot([4.2, -1.1, -4.8], -20, 'stehen', 'im Wasser rechts'),
    wasser_vorn: spot([-0.8, -0.75, -2.0], 0, 'stehen', 'im flachen Wasser vorn (Kinder: bis zur Brust)'),
    wasser_kopf: spot([2.2, -1.25, -2.6], 0, 'stehen', 'tief im Wasser – nur Kopf und Schultern schauen heraus'),
    wasseroberflaeche: spot([0, B.wasser, -4.2], 0, 'ablage', 'Wasseroberfläche Beckenmitte (für Effekte wie „platsch“ und schwimmende Requisiten)'),
    sprungbrett: spot([7.0, 0.95, -4.5], -90, 'stehen', 'vorn auf dem Sprungbrett, Blick übers Becken'),
    leiter: spot([-8.5, 0, -2.6], 90, 'stehen', 'an der Leiter links'),
    hochsitz: spot([-10.0, 1.85, -1.1], 90, 'sitzen', 'Bademeister auf dem Hochsitz', 1.85),
    liegewiese: spot([-3.5, 0, 3.5], 0, 'stehen', 'auf der Liegewiese, Blick zur Kamera'),
    liegestuhl_1: spot([2.1, 0, 3.15], 0, 'sitzen', 'im ersten Liegestuhl', 0.38),
    liegestuhl_2: spot([3.6, 0, 3.15], 0, 'sitzen', 'im zweiten Liegestuhl', 0.38),
    handtuch: spot([-1.6, 0, 5.2], 90, 'liegen', 'auf dem Handtuch liegen (Kopf links)', 0.02),
    kiosk: spot([10.6, 0, 2.6], -90, 'stehen', 'vor dem Kiosk'),
    links_aussen: spot([-24, 0, 1.5], 90, 'stehen', 'außerhalb des Bildes links'),
    rechts_aussen: spot([24, 0, 1.5], -90, 'stehen', 'außerhalb des Bildes rechts'),
  },
  ansichten: {
    totale: { pos: [-9.5, 9.5, 12], blick: [1, -0.5, -4], fov: 52, beschreibung: 'hoch über Becken und Liegewiese' },
    becken: { pos: [0, 0.8, 3.2], blick: [0, 0, -6], fov: 55, beschreibung: 'flach über die Wasseroberfläche' },
    sprungbrett: { pos: [2.5, 1.6, -1.0], blick: [7.6, 1.6, -4.5], fov: 52, beschreibung: 'auf das Sprungbrett' },
    liegewiese: { pos: [2.8, 1.5, 8.5], blick: [2.8, 0.6, 3], fov: 52, beschreibung: 'auf die Liegestühle' },
    von_oben: { pos: [0, 24, 2], blick: [0, 0, -3], fov: 50, beschreibung: 'senkrecht von oben (alle landen im Becken)' },
    himmel: { pos: [0, 0.6, 2.5], blick: [0, 16, -5], fov: 62, beschreibung: 'vom Becken steil in den Himmel (wer fällt herunter?)' },
  },
  textflaechen: {
    kiosk_schild: { beschreibung: 'Schild über dem Kiosk (2.4 × 0.6 m), ohne Text „KIOSK“' },
    tafel: { beschreibung: 'Tafel am Beckenrand (1.0 × 0.7 m), ohne Text „BADEREGELN“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const T = bau.TEXTUREN;
    const X = TX(ctx);
    const r = ctx.zufall;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    // Boden: Gras mit Loch fürs Becken (vier Streifen), Plattenrand
    const gras = bau.material('#ffffff', { map: T.gras('#62b247', [20, 20]), rau: 0.95 });
    const streifen = (x0, x1, z0, z1, mat, y = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), mat); m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); m.receiveShadow = true; add(m); return m; };
    streifen(-80, 80, B.z1 + 1.2, 80, gras); streifen(-80, 80, -80, B.z0 - 1.2, gras); streifen(-80, B.x0 - 1.2, B.z0 - 1.2, B.z1 + 1.2, gras); streifen(B.x1 + 1.2, 80, B.z0 - 1.2, B.z1 + 1.2, gras);
    const platten = bau.material('#ffffff', { map: T.platten('#e8e2d4', [1, 1]), rau: 0.8 });
    const pl = (x0, x1, z0, z1) => { const m = streifen(x0, x1, z0, z1, bau.material('#ffffff', { map: T.platten('#e8e2d4', [Math.max(1, Math.round((x1 - x0) / 1.2)), Math.max(1, Math.round((z1 - z0) / 1.2))]), rau: 0.8 }), 0.005); return m; };
    pl(B.x0 - 1.2, B.x1 + 1.2, B.z1, B.z1 + 1.2); pl(B.x0 - 1.2, B.x1 + 1.2, B.z0 - 1.2, B.z0); pl(B.x0 - 1.2, B.x0, B.z0, B.z1); pl(B.x1, B.x1 + 1.2, B.z0, B.z1);
    void platten;
    // Becken: Wände und Boden gekachelt, Bahnmarkierungen, Wasser
    const kachel = (w, h) => bau.material('#ffffff', { map: X.kacheln('#8fd8ee', 8, [Math.max(1, Math.round(w / 1.2)), Math.max(1, Math.round(h / 1.2))]), rau: 0.3 });
    const bw = B.x1 - B.x0, bt = B.z1 - B.z0, tief = -B.boden;
    const bodenM = new THREE.Mesh(new THREE.PlaneGeometry(bw, bt), kachel(bw, bt)); bodenM.rotation.x = -Math.PI / 2; bodenM.position.set(0, B.boden, (B.z0 + B.z1) / 2); bodenM.receiveShadow = true; add(bodenM);
    for (const [w, pos, ry] of [[bw, [0, B.boden / 2, B.z0], 0], [bw, [0, B.boden / 2, B.z1], Math.PI], [bt, [B.x0, B.boden / 2, (B.z0 + B.z1) / 2], Math.PI / 2], [bt, [B.x1, B.boden / 2, (B.z0 + B.z1) / 2], -Math.PI / 2]]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, tief), kachel(w, tief)); m.position.set(...pos); m.rotation.y = ry; m.receiveShadow = true; m.userData.keine_verdeckung = true; add(m);
    }
    for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(bw - 2, 0.25), bau.material('#1f5fa8', { rau: 0.4 })); m.rotation.x = -Math.PI / 2; m.position.set(0, B.boden + 0.005, B.z0 + 0.9 + i * 1.75); add(m); }
    const wasser = new THREE.Mesh(new THREE.PlaneGeometry(bw, bt), wasserMaterial(ctx, o.wasserfarbe, { deckkraft: 0.72, wiederholen: [4, 2] }));
    wasser.rotation.x = -Math.PI / 2; wasser.position.set(0, B.wasser, (B.z0 + B.z1) / 2); wasser.renderOrder = 2; wasser.userData.keine_verdeckung = true; wasser.name = 'wasser';
    add(wasser);
    // Beckenrand (weiße Kante)
    for (const [b, t, x, z] of [[bw + 0.5, 0.25, 0, B.z1 + 0.125], [bw + 0.5, 0.25, 0, B.z0 - 0.125], [0.25, bt, B.x0 - 0.125, (B.z0 + B.z1) / 2], [0.25, bt, B.x1 + 0.125, (B.z0 + B.z1) / 2]]) add(bau.klotz(b, 0.06, t, '#fbfaf5', [x, 0, z], { rau: 0.5, schatten: false }));
    // Bahnleinen (rot-weiße Kugeln)
    if (o.leinen) {
      const kugeln = [];
      for (const z of [-5.4, -3.6]) for (let x = B.x0 + 0.2; x <= B.x1 - 0.2; x += 0.24) kugeln.push({ pos: [x, B.wasser + 0.02, z], farbe: Math.floor((x - B.x0) / 1.2) % 2 ? '#e0403a' : '#ffffff' });
      const kl = instanzen(ctx, new THREE.SphereGeometry(0.07, 10, 8), bau.material('#ffffff', { rau: 0.4 }), kugeln, { schatten: false, farben: true });
      kl.userData.keine_verdeckung = true; add(kl);
    }
    // Sprungbrett (rechts)
    const brett = new THREE.Group();
    brett.add(bau.klotz(1.0, 0.8, 1.0, '#cfd4da', [0, 0, 0], { rau: 0.6 }));
    brett.add(bau.klotz(3.0, 0.08, 0.6, '#2f6fdb', [-1.4, 0.82, 0], { rau: 0.4 }));
    for (const s of [-1, 1]) { brett.add(bau.zylinder(0.03, 0.03, 1.4, '#c8ccd4', { pos: [0.2, 0.9, s * 0.45], segmente: 8, metall: 0.3 })); }
    for (let i = 0; i < 4; i++) brett.add(bau.klotz(0.5, 0.05, 0.6, '#c8ccd4', [0.9, 0.2 * i, 0], { rau: 0.4 }));
    add(setze(brett, 9.0, 0, -4.5));
    // Leiter links
    for (const s of [-1, 1]) { const l = bau.torus(0.35, 0.03, '#c8ccd4', { metall: 0.3, rau: 0.2 }); l.position.set(B.x0 + 0.05, 0.3, -2.6 + s * 0.3); l.rotation.y = Math.PI / 2; l.scale.set(1, 2.2, 1); add(l); }
    // Bademeister-Hochsitz
    const sitz = new THREE.Group();
    for (const [x, z] of [[-0.35, -0.35], [0.35, -0.35], [-0.35, 0.35], [0.35, 0.35]]) sitz.add(bau.klotz(0.08, 1.8, 0.08, '#ffffff', [x, 0, z], { rau: 0.5 }));
    sitz.add(bau.klotz(0.9, 0.08, 0.9, '#e0403a', [0, 1.8, 0], { rau: 0.5 }));
    sitz.add(bau.klotz(0.9, 0.6, 0.08, '#e0403a', [0, 1.88, -0.4], { rau: 0.5 }));
    for (let i = 0; i < 5; i++) sitz.add(bau.klotz(0.6, 0.05, 0.08, '#ffffff', [0, 0.3 + i * 0.32, 0.45], { rau: 0.5 }));
    const schirm = D.sonnenschirm(ctx, { farbe: '#e0403a', radius: 0.9 }); schirm.position.set(0, 1.85, -0.2); schirm.scale.setScalar(0.7); sitz.add(schirm);
    add(setze(sitz, -10.2, 0, -1.1, 90));
    // Liegewiese: Liegestühle, Sonnenschirme, Handtücher, Wasserball
    if (o.liegestuehle) {
      for (const [x, f] of [[2.1, '#2f6fdb'], [3.6, '#e0403a'], [5.1, '#46a83a']]) add(setze(D.liegestuhl(ctx, { farbe: f }), x, 0, 3.0));
      for (const [x, f] of [[2.85, '#f7cf2d'], [6.5, '#e9489e']]) add(setze(D.sonnenschirm(ctx, { farbe: f, radius: 1.3 }), x, 0, 4.4));
    }
    for (const [x, z, f, rr] of [[-1.6, 5.2, '#e9489e', 0], [-4.6, 4.8, '#2ec4b6', 15]]) { const h = bau.ebene(1.0, 2.0, '#ffffff', { map: X.streifen(f, '#ffffff', 6, false), rau: 1, rot: [-Math.PI / 2, 0, 0], pos: [0, 0.006, 0] }); const g = gruppe(ctx, h); g.rotation.y = Math.PI / 2 + (rr * Math.PI) / 180; g.position.set(x, 0, z); add(g); }
    add(setze(D.wasserball(ctx, {}), -3.2, 0, 2.4));
    add(setze(D.schwimmring(ctx, {}), 0.8, 0, 1.5, 0, 0.9));
    // Kiosk
    add(setze(kiosk(ctx), 12, 0, 2.6, -90));
    // Hecke, Bäume, Umkleiden
    const h = hecke(ctx, 56, 1.8, 1.2); h.position.set(0, 0, -13); add(h);
    for (const [x, z, s] of [[-14, -10, 1.3], [14, -10.5, 1.2], [-15, 6, 1.2], [16, 8, 1.3], [-6, -15, 1.4], [7, -15.5, 1.3]]) add(baum(ctx, x, z, s));
    const kabinen = new THREE.Group();
    for (let i = 0; i < 5; i++) { kabinen.add(bau.klotz(1.4, 2.4, 1.4, ['#f7cf2d', '#2f6fdb', '#e0403a', '#46a83a', '#e9489e'][i], [i * 1.5, 0, 0], { rau: 0.6 })); kabinen.add(bau.klotz(1.5, 0.1, 1.6, '#ffffff', [i * 1.5, 2.4, 0], { rau: 0.6 })); }
    add(setze(kabinen, -12, 0, -10.6));
    // Tafel am Beckenrand
    const tafel = new THREE.Group();
    tafel.add(bau.klotz(0.08, 1.4, 0.08, '#8c939b', [0, 0, 0]));
    const tf = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.7), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: 'BADEREGELN', farbe: '#ffffff', hintergrund: '#1f5fa8', breite: 500, hoehe: 350, polster: 0.1, schrift: 'lilita' }), roughness: 0.7 }));
    tf.position.set(0, 1.6, 0.05); tafel.add(tf);
    ctx.textflaeche('tafel', tf, { breite: 500, hoehe: 350, hintergrund: '#1f5fa8', farbe: '#ffffff', schrift: 'lilita', leer_sichtbar: true });
    add(setze(tafel, -7.5, 0, 1.2, 20));
    // Hintergrund
    for (const [x, z, s] of [[-60, -70, 30], [10, -85, 40], [70, -65, 28], [-70, 80, 30], [60, 90, 35]]) add(huegel(ctx, x, z, s));
    for (let i = 0; i < 8; i++) add(wolke(ctx, -70 + i * 22 + r() * 8, 26 + r() * 10, -50 - r() * 40 + (i % 2) * 90, 1 + r() * 0.8));
    return welt;
  },
});

function kiosk(ctx) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  g.add(bau.klotz(3.2, 2.6, 2.2, '#fbe3b0', [0, 0, -1.1], { map: bau.TEXTUREN.verkleidung('#fbe3b0', [2, 2]), rau: 0.8 }));
  g.add(bau.klotz(3.6, 0.2, 2.6, '#e0403a', [0, 2.6, -1.1], { rau: 0.6 }));
  const innen = leuchtMaterial(ctx, '#fff3d9', { tag: 0.45, nacht: 1.3, leucht: '#ffd9a0' });
  const fen = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.0), innen); fen.position.set(0, 1.55, 0.01); g.add(fen);
  g.add(bau.klotz(2.8, 0.08, 0.5, '#ffffff', [0, 1.0, 0.2], { rau: 0.5 }));
  const mk = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.05, 1.0), new THREE.MeshStandardMaterial({ map: TX(ctx).streifen('#e0403a', '#ffffff', 10, true), roughness: 0.8 }));
  mk.position.set(0, 2.3, 0.45); mk.rotation.x = 0.3; mk.castShadow = true; g.add(mk);
  const sf = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: 'KIOSK', farbe: '#ffffff', hintergrund: '#2f6fdb', breite: 800, hoehe: 200, polster: 0.08, schrift: 'lilita', radius: 16 }), roughness: 0.6 }));
  sf.position.set(0, 3.05, 0.0); g.add(sf);
  ctx.textflaeche('kiosk_schild', sf, { breite: 800, hoehe: 200, hintergrund: '#2f6fdb', farbe: '#ffffff', schrift: 'lilita', leer_sichtbar: true });
  for (const [x, f] of [[-0.8, '#f6a5c0'], [0, '#fff3c4'], [0.8, '#8b5a3c']]) { const e = D.eistuete(ctx, { farben: [f, '#ffffff'], kugeln: 1 }); e.position.set(x, 1.04, 0.25); e.scale.setScalar(1.3); keineVerdeckung(e); g.add(e); }
  return g;
}
