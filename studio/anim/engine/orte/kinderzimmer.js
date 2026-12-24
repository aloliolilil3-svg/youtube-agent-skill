// Ort „kinderzimmer“: Kinderzimmer – Bett an der linken Wand, Schreibtisch rechts, Spielzeugregal
// und Fenster an der Rückwand, runder Teppich, Kleiderschrank, Poster; optional Geburtstags-
// Deko (Wimpelkette, Luftballons, Banner „ALLES GUTE!“). Das Geschenk ist ein Requisit (Spot „geschenk“).
//
// Raum: x = −2.8…2.8, z = −2.5…2.5, Decke 2.8 m. Rückwand z = −2.5 (Fenster x 0.1…1.5).

import { registriereOrt } from '../registry.js';
import { raum, fenster, tuer, deckenlampe, wiederhole, gruppe, setze, spot, keineVerdeckung, instanzen, boxGeo } from '../bibliothek/teile.js';
import * as M from '../bibliothek/moebel.js';
import * as D from '../bibliothek/dinge.js';

const W = 5.6, T = 5.0, H = 2.8;

registriereOrt({
  name: 'kinderzimmer',
  aliase: ['kids_room', 'zimmer'],
  beschreibung: 'Buntes Kinderzimmer: Bett, Schreibtisch, Spielzeugregal, Fenster, Teppich, Poster – auf Wunsch mit Geburtstags-Deko.',
  art: 'innen',
  standard_licht: 'innen_gemuetlich',
  schatten_radius: 6,
  sonne_drehung: 180,
  kamera_grenzen: { min: [-2.65, 0.25, -2.35], max: [2.65, 2.65, 2.35] },
  vorschau: { ansicht: 'totale', spots: ['mitte', 'bett_sitzen'] },
  parameter: {
    wandfarbe: { typ: 'farbe', standard: '#bfe3f2', beschreibung: 'Wandfarbe (Tapete mit Punkten)' },
    tapete: { typ: 'wahl', werte: ['punkte', 'streifen', 'karo', 'keins'], standard: 'punkte' },
    bettfarbe: { typ: 'farbe', standard: '#f6a5c0', beschreibung: 'Bettdecke' },
    lampe_z: { typ: 'zahl', standard: 0.1, min: -2, max: 2.2, beschreibung: 'Tiefe der Deckenlampe (große Figuren: 2, dann hängt sie hinter der Kamera)' },
    teppichfarbe: { typ: 'farbe', standard: '#f7cf2d' },
    geburtstag: { typ: 'bool', standard: true, beschreibung: 'Geburtstags-Deko: Wimpelkette, Luftballons, Banner' },
  },
  spots: {
    mitte: spot([-0.55, 0, 0.85], 0, 'stehen', 'Zimmermitte auf dem Teppich, Blick zur Kamera'),
    geschenk: spot([0.35, 0, 0.0], 0, 'ablage', 'Boden in der Zimmermitte (für das Geburtstagsgeschenk)'),
    boden: spot([-0.4, 0, 0.1], 30, 'sitzen', 'auf dem Teppich sitzen', 0),
    bett_sitzen: spot([-1.85, 0, -0.9], 90, 'sitzen', 'auf der Bettkante sitzen (Blick in den Raum)', 0.5),
    bett_liegen: spot([-2.15, 0, -1.25], 0, 'liegen', 'im Bett liegen (Kopf auf dem Kissen hinten)', 0.5),
    bett_ablage: spot([-2.15, 0.56, -0.4], 0, 'ablage', 'auf der Bettdecke'),
    schreibtisch: spot([1.9, 0, 0.75], 90, 'sitzen', 'am Schreibtisch auf dem Stuhl (Blick zur rechten Wand)', 0.42),
    schreibtisch_ablage: spot([2.4, 0.66, 0.75], 0, 'ablage', 'auf dem Schreibtisch'),
    fenster: spot([0.8, 0, -1.85], 180, 'stehen', 'am Fenster, schaut hinaus'),
    regal: spot([-0.75, 0, -1.6], 180, 'stehen', 'vor dem Spielzeugregal'),
    schrank: spot([-1.6, 0, 1.55], -90, 'stehen', 'vor dem Kleiderschrank'),
    tuer: spot([2.2, 0, 1.75], -90, 'stehen', 'gerade zur Tür hereingekommen (rechts vorn)'),
  },
  ansichten: {
    totale: { pos: [2.45, 2.25, 2.25], blick: [-0.9, 0.8, -1.2], fov: 64, beschreibung: 'aus der vorderen rechten Ecke über das ganze Zimmer' },
    bett: { pos: [0.6, 1.3, 0.4], blick: [-2.2, 0.7, -1.2], fov: 52, beschreibung: 'auf das Bett' },
    schreibtisch: { pos: [-0.2, 1.45, 0.3], blick: [2.6, 0.9, 0.7], fov: 50, beschreibung: 'auf den Schreibtisch' },
    geschenk: { pos: [1.3, 1.35, 2.0], blick: [0.2, 0.35, -0.2], fov: 50, beschreibung: 'schräg von vorn auf das Geschenk in der Zimmermitte' },
    fenster: { pos: [0.3, 1.5, 1.6], blick: [0.8, 1.5, -2.5], fov: 50, beschreibung: 'Richtung Fenster' },
    tuer: { pos: [-1.6, 1.55, -1.3], blick: [2.8, 1.2, 1.75], fov: 52, beschreibung: 'auf die Tür' },
  },
  textflaechen: {
    banner: { beschreibung: 'Geburtstags-Banner über dem Bett (1.6 × 0.4 m; ohne Text „ALLES GUTE!“)' },
    poster: { beschreibung: 'Poster rechts neben dem Fenster (0.6 × 0.8 m)' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const Tx = bau.TEXTUREN;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    const R = { b: W, t: T };
    const wand = o.tapete === 'keins' ? bau.material(o.wandfarbe, { rau: 0.92 }) : bau.material('#ffffff', { map: wiederhole(ctx, Tx.tapete(o.wandfarbe, o.tapete), 1, 1), rau: 0.92 });
    const boden = bau.material('#ffffff', { map: wiederhole(ctx, Tx.holz('#c9965f'), 1, 1), rau: 0.7 });
    add(raum(ctx, { b: W, t: T, h: H, wand, boden, texturMeter: 1.8, bodenMeter: 2.5, oeffnungen: [{ wand: 'hinten', u0: 0.1, u1: 1.5, y0: 0.95, y1: 2.2 }] }));
    fenster(ctx, welt, { wand: 'hinten', u: 0.8, y: 1.575, b: 1.4, h: 1.25, raum: R, vorhang: '#7fb3d5' });
    // Bett an der linken Wand (Kopfende hinten)
    add(setze(M.bett(ctx, { farbe: o.bettfarbe, rahmen: '#e8c49a' }), -2.15, 0, -1.4));
    const teddy = add(setze(D.teddy(ctx, {}), -2.4, 0.55, -2.15, 20)); keineVerdeckung(teddy);
    add(setze(M.kommode(ctx, { b: 0.45, h: 0.5, t: 0.4, farbe: '#ffffff' }), -2.5, 0, -0.05, 90));
    const nl = gruppe(ctx, bau.zylinder(0.07, 0.09, 0.05, '#ffffff', { pos: [0, 0.025, 0], segmente: 14 }));
    const nlm = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 10), new THREE.MeshStandardMaterial({ color: 0xfff3c4, emissive: new THREE.Color('#ffd27a'), emissiveIntensity: 0.9 }));
    nlm.position.y = 0.13; nl.add(nlm); add(setze(nl, -2.5, 0.54, -0.05));
    // Spielzeugregal + Spielzeugkiste
    add(setze(M.regal(ctx, { b: 1.3, h: 1.5, t: 0.36, farbe: '#ffffff', inhalt: 'spielzeug', boeden: 3 }), -0.75, 0, -T / 2 + 0.2));
    const kiste = gruppe(ctx, bau.klotz(0.7, 0.42, 0.45, '#e0403a', [0, 0, 0], { rund: 0.04, rau: 0.6 }), bau.klotz(0.72, 0.06, 0.47, '#f7cf2d', [0, 0.42, 0], { rund: 0.02 }));
    add(setze(kiste, 1.9, 0, -1.9, -10));
    const ball = add(setze(D.wasserball(ctx, { radius: 0.18 }), 1.35, 0, -1.55)); keineVerdeckung(ball);
    // Schreibtisch an der rechten Wand mit Stuhl, Lampe, Heften
    const tisch = add(setze(M.tisch(ctx, { b: 1.2, t: 0.6, h: 0.66, farbe: '#ffffff' }), 2.45, 0, 0.75, 90));
    tisch.traverse((x) => { if (x.isMesh) x.castShadow = true; });
    add(setze(M.stuhl(ctx, { farbe: '#2ec4b6', sitz: 0.42, kind: true }), 1.85, 0, 0.75, 90));
    const lampe = gruppe(ctx, bau.zylinder(0.07, 0.08, 0.03, '#2f6fdb', { pos: [0, 0.015, 0], segmente: 12 }), bau.zylinder(0.012, 0.012, 0.35, '#2f6fdb', { pos: [0, 0.2, 0], segmente: 6 }));
    const schirm = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.14, 14, 1, true), new THREE.MeshStandardMaterial({ color: 0x2f6fdb, emissive: new THREE.Color('#ffe7a8'), emissiveIntensity: 0.15, side: THREE.DoubleSide }));
    schirm.position.set(0, 0.38, 0.04); schirm.rotation.x = 0.5; lampe.add(schirm);
    add(setze(lampe, 2.55, 0.66, 0.3));
    add(setze(D.heft(ctx, { farbe: '#2f6fdb' }), 2.4, 0.66, 0.9, 80));
    add(setze(D.heft(ctx, { farbe: '#46a83a' }), 2.42, 0.668, 0.95, 95));
    // Kleiderschrank links vorn (Tür zum Raum hin)
    add(setze(M.schrank(ctx, { farbe: '#ffffff', b: 1.0, h: 1.9, t: 0.55 }), -2.48, 0, 1.55, 90));
    // runder Teppich
    const tep = new THREE.Mesh(new THREE.CircleGeometry(1.25, 40), new THREE.MeshStandardMaterial({ map: ctx.bau.canvasTextur(`kinderzimmer|teppich|${o.teppichfarbe}`, 256, 256, (x, b, h) => { x.fillStyle = o.teppichfarbe; x.fillRect(0, 0, b, h); x.strokeStyle = '#ffffff'; x.lineWidth = 10; for (const r of [40, 75, 108]) { x.beginPath(); x.arc(128, 128, r, 0, 7); x.stroke(); } }), roughness: 1 }));
    tep.rotation.x = -Math.PI / 2; tep.position.set(0.1, 0.007, 0.2); tep.receiveShadow = true; add(tep);
    // Poster (Textfläche) und Sterne an der Wand
    const poster = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.8), new THREE.MeshStandardMaterial({ map: posterTextur(ctx), roughness: 0.85 }));
    poster.position.set(2.05, 1.65, -T / 2 + 0.012); add(poster);
    ctx.textflaeche('poster', poster, { breite: 600, hoehe: 800, hintergrund: '#1f3b73', farbe: '#ffd23f', schrift: 'lilita', leer_sichtbar: true });
    // Geburtstags-Deko
    if (o.geburtstag) {
      const farben = ['#e0403a', '#f7cf2d', '#2f6fdb', '#46a83a', '#e9489e', '#ff8a1f'];
      const wimpel = [];
      const n = 15;
      for (let i = 0; i < n; i++) { const u = i / (n - 1); const x = -2.6 + u * 3.9; const y = 2.45 - Math.sin(Math.PI * u) * 0.28; wimpel.push({ pos: [x, y, -T / 2 + 0.05], rot: [0, 0, 180], farbe: farben[i % farben.length] }); }
      const geo = new THREE.ConeGeometry(0.1, 0.22, 3); geo.rotateX(Math.PI / 2); geo.rotateX(-Math.PI / 2);
      const wm = instanzen(ctx, geo, bau.material('#ffffff', { rau: 0.8, seite: 'beide' }), wimpel, { schatten: false, farben: true });
      wm.userData.keine_verdeckung = true; add(wm);
      const schnur = bau.kiste(3.95, 0.01, 0.01, '#ffffff', { pos: [-0.65, 2.42, -T / 2 + 0.05], schatten: false }); add(schnur);
      for (const [x, z, f, s] of [[-2.55, -0.45, '#e0403a', 0.9], [-2.4, -0.5, '#2f6fdb', 1.0], [-2.62, -0.62, '#f7cf2d', 0.8]]) { const b = D.ballon(ctx, { farbe: f, schnur: s }); setze(b, x, 0.5, z); keineVerdeckung(b); add(b); }
      for (const [x, z, f] of [[2.5, -2.2, '#e9489e'], [2.3, -2.3, '#46a83a']]) { const b = D.ballon(ctx, { farbe: f, schnur: 1.5 }); setze(b, x, 0, z); keineVerdeckung(b); add(b); }
      const banner = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.4), new THREE.MeshStandardMaterial({ map: bannerTextur(ctx), roughness: 0.8 }));
      banner.position.set(-W / 2 + 0.015, 1.95, -1.1); banner.rotation.y = Math.PI / 2; add(banner);
      ctx.textflaeche('banner', banner, { breite: 800, hoehe: 200, hintergrund: '#ffffff', farbe: '#e9489e', schrift: 'lilita', leer_sichtbar: true });
    }
    deckenlampe(ctx, welt, 0, o.lampe_z ?? 0.1, H, { basis: 2.4, weite: 8, farbe: '#fff6dc' });
    tuer(ctx, welt, { wand: 'rechts', u: 1.75, raum: R, farbe: '#ffffff', map: null });
    return welt;
  },
});

function posterTextur(ctx) {
  return ctx.bau.canvasTextur('kinderzimmer|poster', 300, 400, (x, b, h, r) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1f3b73'); g.addColorStop(1, '#3b2a6b');
    x.fillStyle = g; x.fillRect(0, 0, b, h);
    for (let i = 0; i < 60; i++) { x.fillStyle = '#ffffff'; x.fillRect(r() * b, r() * h, 2, 2); }
    x.fillStyle = '#f2f2ee'; x.beginPath(); x.moveTo(150, 70); x.quadraticCurveTo(200, 160, 180, 270); x.lineTo(120, 270); x.quadraticCurveTo(100, 160, 150, 70); x.fill();
    x.fillStyle = '#e0403a'; x.beginPath(); x.moveTo(120, 230); x.lineTo(85, 300); x.lineTo(125, 270); x.fill(); x.beginPath(); x.moveTo(180, 230); x.lineTo(215, 300); x.lineTo(175, 270); x.fill();
    x.fillStyle = '#7fd8ff'; x.beginPath(); x.arc(150, 160, 22, 0, 7); x.fill();
    x.fillStyle = '#ffb347'; x.beginPath(); x.moveTo(125, 272); x.lineTo(150, 350); x.lineTo(175, 272); x.fill();
  });
}

function bannerTextur(ctx) {
  return ctx.bau.canvasTextur('kinderzimmer|banner', 800, 200, (x, b, h) => {
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, b, h);
    const f = ['#e0403a', '#f7cf2d', '#2f6fdb', '#46a83a', '#e9489e'];
    x.font = '400 120px "Lilita One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const t = 'ALLES GUTE!';
    let px = b / 2 - x.measureText(t).width / 2;
    x.textAlign = 'left';
    [...t].forEach((c, i) => { x.fillStyle = f[i % f.length]; x.fillText(c, px, h / 2 + 6); px += x.measureText(c).width; });
  });
}
