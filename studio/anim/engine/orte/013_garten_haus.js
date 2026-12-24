// Ort für Film 013 „In dieser Stadt wird jede Zeichnung lebendig“ (auch sonst nutzbar):
//   garten_haus – kleines weißes Haus mit leuchtend blauem Dach (Giebel zur Straße), Haustür (öffnet nach innen),
//                 Rasen mit Trittsteinen, Hundehütte, weißer Lattenzaun mit Gartentor, Gehweg, Straße und bunte
//                 Nachbarhäuser. Tür und Tor sind eingebaut („tuer_offen“, „tor_offen“) oder abschaltbar – dann
//                 die Requisiten „haustuer“/„gartentor“ an die Spots „tuer_platz“/„tor_platz“ stellen und mit
//                 dem Effekt „oeffnen“ bewegen.
//
// Koordinaten: Hausfront z = −4 (Tür x = −1.4), Rasen z = −4 … 2.5, Zaun z = 2.5 (Tor x = 2.0), Gehweg z = 2.9 … 4.9,
// Straße z = 5.1 … 11.5 (Mitte 8.3), Gehweg gegenüber z = 11.6 … 13.6. Vorderseite (Standard-Kamera) = +Z.

import { registriereOrt } from '../registry.js';
import { hellig } from '../farben.js';
import { spot, baum, busch, blumen, lattenzaun, hausEinfach, wolke, huegel, glasMaterial, instanzen, boxGeo, keineVerdeckung, laterne } from '../bibliothek/teile.js';
import { gartentor, haustuer } from '../requisiten/013_bauteile.js';

const PI = Math.PI, GRAD = PI / 180;
const TUER_X = -1.4, FRONT_Z = -4.0, TOR_X = 2.0, ZAUN_Z = 2.5;
const HB = 7.2, HT = 6.0, HH = 3.0;

registriereOrt({
  name: 'garten_haus',
  aliase: ['haus_mit_garten', 'kleines_weisses_haus', 'finns_haus'],
  beschreibung: 'Kleines weißes Haus mit leuchtend blauem Dach, Haustür, Rasen mit Hundehütte, weißem Lattenzaun und Gartentor, dahinter Gehweg, Straße und bunte Nachbarhäuser (Vorstadt).',
  art: 'aussen',
  standard_licht: 'goldene_stunde',
  schatten_radius: 16,
  vorschau: { ansicht: 'haus', spots: ['rasen_mitte', 'vor_tuer'] },
  parameter: {
    hausfarbe: { typ: 'farbe', standard: '#f7f7f3', beschreibung: 'Hauswand (weiß)' },
    dachfarbe: { typ: 'farbe', standard: '#1f7ae0', beschreibung: 'Dach (leuchtend blau)' },
    tuerfarbe: { typ: 'farbe', standard: '#e2574c', beschreibung: 'Haustür' },
    tuer: { typ: 'bool', standard: true, beschreibung: 'Haustür eingebaut (false = Öffnung frei für das Requisit „haustuer“ am Spot „tuer_platz“)' },
    tuer_offen: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'eingebaute Tür: 0 = zu, 1 = weit offen (nach innen)' },
    tor: { typ: 'bool', standard: true, beschreibung: 'Gartentor eingebaut (false = Lücke frei für das Requisit „gartentor“ am Spot „tor_platz“)' },
    tor_offen: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'eingebautes Tor: 0 = zu, 1 = weit offen (in den Garten)' },
    hundehuette: { typ: 'bool', standard: true, beschreibung: 'Hundehütte im Garten' },
    nachbarn: { typ: 'bool', standard: true, beschreibung: 'bunte Nachbarhäuser und Häuser gegenüber' },
    wolken: { typ: 'ganzzahl', min: 0, max: 8, standard: 8, beschreibung: 'Wolken am Himmel (0 = klarer Himmel, z. B. für Sterne und Monde)' },
  },
  spots: {
    tuer_innen: spot([TUER_X, 0, -4.75], 0, 'stehen', 'gleich hinter der Haustür im Flur (zum Herauskommen)'),
    vor_tuer: spot([TUER_X, 0, -3.35], 0, 'stehen', 'vor der Haustür, Blick in den Garten'),
    tuer_platz: spot([TUER_X, 0, FRONT_Z + 0.02], 0, 'ablage', 'Platz für das Requisit „haustuer“ (mit "tuer": false)'),
    napf_platz: spot([-0.45, 0, -3.55], 0, 'ablage', 'neben der Haustür (Hundenapf)'),
    rasen_mitte: spot([0.6, 0, -0.8], 0, 'stehen', 'mitten auf dem Rasen, Blick zur Straße'),
    rasen_links: spot([-3.4, 0, -0.4], 30, 'stehen', 'Rasen links'),
    rasen_rechts: spot([3.4, 0, -0.2], -30, 'stehen', 'Rasen rechts'),
    rasen_sitzen: spot([-0.6, 0, -0.4], 20, 'sitzen', 'im Gras sitzen (mit dem Hund spielen)', 0),
    ball_platz: spot([1.6, 0, 0.6], 0, 'ablage', 'im Gras (der rote Ball)'),
    huette: spot([4.31, 0, -1.62], 130, 'stehen', 'vor der Hundehütte, schaut hinein'),
    huette_tuer: spot([4.73, 0, -1.98], -50, 'stehen', 'in der Tür der Hundehütte (für den Hund)'),
    vor_tor: spot([TOR_X, 0, 1.6], 0, 'stehen', 'im Garten vor dem Tor, Blick zur Straße'),
    tor_aussen: spot([TOR_X, 0, 3.6], 180, 'stehen', 'auf dem Gehweg vor dem Tor, Blick in den Garten'),
    tor_platz: spot([TOR_X, 0, ZAUN_Z], 0, 'ablage', 'Platz für das Requisit „gartentor“ (mit "tor": false)'),
    fenster: spot([1.3, 0, -3.35], 180, 'stehen', 'vor dem großen Fenster, schaut hinein'),
    gehweg: spot([0, 0, 3.9], 90, 'stehen', 'Gehweg vor dem Zaun, Blick nach rechts (+X)'),
    gehweg_links: spot([-7, 0, 3.9], 90, 'stehen', 'Gehweg links, Blick nach rechts'),
    gehweg_rechts: spot([7, 0, 3.9], -90, 'stehen', 'Gehweg rechts, Blick nach links'),
    strasse_mitte: spot([0, 0, 8.3], 90, 'stehen', 'mitten auf der Straße, Blick nach rechts'),
    strasse_links: spot([-10, 0, 8.3], 90, 'stehen', 'Straße links'),
    strasse_rechts: spot([10, 0, 8.3], -90, 'stehen', 'Straße rechts'),
    gegenueber: spot([0, 0, 12.6], 180, 'stehen', 'Gehweg gegenüber, Blick zum Haus'),
    links_aussen: spot([-26, 0, 3.9], 90, 'stehen', 'außerhalb des Bildes links (zum Hereinlaufen)'),
    rechts_aussen: spot([26, 0, 3.9], -90, 'stehen', 'außerhalb des Bildes rechts (zum Hereinlaufen)'),
  },
  ansichten: {
    totale: { pos: [7.5, 7.2, 14.5], blick: [0.4, 1.4, -2.0], fov: 50, beschreibung: 'hoch von der Straße: Haus, Garten, Zaun, Straße (Szenenanfang)' },
    haus: { pos: [2.4, 2.7, 8.4], blick: [-0.4, 1.9, -4.0], fov: 52, beschreibung: 'das weiße Haus mit blauem Dach von der Straße, Zaun und Tor vorn' },
    tuer: { pos: [0.9, 1.55, -0.4], blick: [TUER_X, 1.25, -4.1], fov: 50, beschreibung: 'vom Rasen auf die Haustür' },
    garten: { pos: [-1.2, 1.8, -3.2], blick: [1.8, 0.55, 2.6], fov: 56, beschreibung: 'von der Haustür über den Rasen zum Gartentor' },
    tor: { pos: [0.5, 1.3, 0.1], blick: [TOR_X, 0.7, 2.7], fov: 50, beschreibung: 'nah auf das Gartentor (von innen)' },
    rasen: { pos: [-0.5, 0.55, -1.4], blick: [1.6, 0.15, 0.6], fov: 48, beschreibung: 'flach über den Rasen (Ball im Gras)' },
    strasse: { pos: [-14, 2.4, 9.8], blick: [4, 1.2, 1.5], fov: 50, beschreibung: 'die Straße entlang, Garten und Haus links' },
    huette: { pos: [2.75, 1.35, -0.2], blick: [5.0, 0.62, -2.2], fov: 46, beschreibung: 'nah auf die Hundehütte (Namensschild)' },
    von_oben: { pos: [0, 24, 4], blick: [0, 0, 0], fov: 45, beschreibung: 'senkrecht von oben' },
  },
  textflaechen: {
    huette: { beschreibung: 'Namensschild über der Tür der Hundehütte (0.62 × 0.18 m), ohne Text unsichtbar – z. B. „BUDDY“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const T = bau.TEXTUREN;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    const r = ctx.zufall;

    // Boden: Rasen, Gehwege, Bordsteine, Straße
    const gras = add(bau.ebene(320, 320, '#ffffff', { map: T.gras('#63b443', [80, 80]), rau: 0.95, rot: [-PI / 2, 0, 0] }));
    gras.receiveShadow = true;
    add(bau.klotz(320, 0.015, 2.0, '#ffffff', [0, 0, 3.9], { map: T.platten('#cfd1d4', [107, 1]), rau: 0.9, schatten: false }));
    add(bau.klotz(320, 0.015, 2.0, '#ffffff', [0, 0, 12.6], { map: T.platten('#cfd1d4', [107, 1]), rau: 0.9, schatten: false }));
    for (const z of [5.0, 11.55]) add(bau.klotz(320, 0.06, 0.2, '#dfe0e2', [0, 0, z], { rau: 0.8, schatten: false }));
    add(bau.klotz(320, 0.01, 6.4, '#ffffff', [0, 0, 8.3], { map: T.asphalt('#4d5059', [60, 1.3]), rau: 0.92, schatten: false }));
    const strich = new THREE.InstancedMesh(new THREE.BoxGeometry(2.2, 0.012, 0.15), bau.material('#f4f1e6', { rau: 0.7 }), 30);
    for (let i = 0; i < 30; i++) strich.setMatrixAt(i, new THREE.Matrix4().makeTranslation(-87 + i * 6, 0.012, 8.3));
    strich.receiveShadow = true; add(strich);

    // Haus: weißer Körper, Front mit Türöffnung, blaues Giebeldach (Giebel zur Straße), Schornstein
    const wandMat = bau.material('#ffffff', { map: T.verkleidung(o.hausfarbe, [3, 2]), rau: 0.85 });
    const haus = new THREE.Group(); add(haus);
    haus.add(bau.klotz(HB, HH, HT - 0.35, o.hausfarbe, [0, 0, FRONT_Z - 0.35 - (HT - 0.35) / 2], { material: wandMat }));
    const tl = TUER_X - 0.62, tr = TUER_X + 0.62, th = 2.32;
    const front = (x0, x1, y0, y1) => haus.add(bau.klotz(x1 - x0, y1 - y0, 0.35, o.hausfarbe, [(x0 + x1) / 2, y0, FRONT_Z - 0.175], { material: wandMat }));
    front(-HB / 2, tl, 0, HH); front(tr, HB / 2, 0, HH); front(tl, tr, th, HH);
    // Flur hinter der Tür (warm, schwach leuchtend)
    const flurMat = new THREE.MeshStandardMaterial({ color: 0xe9cfa6, roughness: 0.9, emissive: new THREE.Color('#ffcf8a'), emissiveIntensity: 0.18 });
    ctx.leuchtend(flurMat, { tag: 0.18, nacht: 0.9 });
    flurMat.side = THREE.BackSide;
    const flurBoden = new THREE.MeshStandardMaterial({ color: 0x8a5a33, roughness: 0.8, side: THREE.BackSide });
    const flur = new THREE.Mesh(new THREE.BoxGeometry(1.24, th, 1.0), [flurMat, flurMat, flurMat, flurBoden, new THREE.MeshBasicMaterial({ visible: false }), flurMat]);
    flur.position.set(TUER_X, th / 2, FRONT_Z - 0.35 - 0.5); flur.receiveShadow = true; flur.userData.keine_verdeckung = true; haus.add(flur);
    haus.add(bau.klotz(HB + 0.12, 0.32, HT + 0.12, hellig(o.hausfarbe, -0.32), [0, 0, FRONT_Z - HT / 2], { rau: 0.9 }));
    const dach = bau.dach(HB + 0.8, HT + 0.8, 2.4, o.dachfarbe, { rau: 0.55 }); dach.position.set(0, HH, FRONT_Z - HT / 2); haus.add(dach);
    // Dachrand (weiße Leiste) und Giebelfenster
    haus.add(bau.klotz(HB + 0.8, 0.16, HT + 0.8, '#ffffff', [0, HH - 0.08, FRONT_Z - HT / 2], { rau: 0.6 }));
    const giebelGlas = new THREE.Mesh(new THREE.CircleGeometry(0.42, 24), glasMaterial(ctx)); giebelGlas.position.set(0, HH + 0.9, FRONT_Z + 0.42); haus.add(giebelGlas);
    const giebelRahmen = bau.torus(0.44, 0.05, '#ffffff', { rau: 0.5 }); giebelRahmen.position.set(0, HH + 0.9, FRONT_Z + 0.44); haus.add(giebelRahmen);
    haus.add(bau.klotz(0.6, 1.5, 0.6, '#f7f7f3', [2.0, HH + 0.5, FRONT_Z - 3.8], { rau: 0.8 }));
    haus.add(bau.klotz(0.72, 0.14, 0.72, o.dachfarbe, [2.0, HH + 2.0, FRONT_Z - 3.8], { rau: 0.5 }));
    // Fenster mit Rahmen, Fensterladen und Blumenkasten
    const glas = glasMaterial(ctx);
    const fenster = (fx, fy, fb, fh, laden = true) => {
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(fb, fh), glas); gl.position.set(fx, fy, FRONT_Z + 0.012); haus.add(gl);
      haus.add(bau.kiste(fb + 0.2, 0.12, 0.1, '#ffffff', { pos: [fx, fy + fh / 2 + 0.05, FRONT_Z + 0.04], rau: 0.6 }));
      haus.add(bau.kiste(fb + 0.3, 0.1, 0.22, '#ffffff', { pos: [fx, fy - fh / 2 - 0.05, FRONT_Z + 0.08], rau: 0.6 }));
      for (const s of [-1, 1]) haus.add(bau.kiste(0.1, fh + 0.1, 0.1, '#ffffff', { pos: [fx + s * (fb / 2 + 0.05), fy, FRONT_Z + 0.04], rau: 0.6 }));
      haus.add(bau.kiste(0.06, fh, 0.05, '#ffffff', { pos: [fx, fy, FRONT_Z + 0.04], rau: 0.6, schatten: false }));
      if (laden) for (const s of [-1, 1]) haus.add(bau.kiste(fb * 0.36, fh + 0.06, 0.05, o.dachfarbe, { pos: [fx + s * (fb / 2 + 0.1 + fb * 0.18), fy, FRONT_Z + 0.05], rau: 0.5 }));
      haus.add(bau.kiste(fb + 0.1, 0.2, 0.24, '#8a5a33', { pos: [fx, fy - fh / 2 - 0.2, FRONT_Z + 0.2], rau: 0.85 }));
      for (let k = 0; k < 5; k++) { const bl = bau.kugel(0.075, ['#ff4d6d', '#ffd23f', '#ff8a1f', '#ffffff', '#c77dff'][(k + Math.round(fx)) % 5], { detail: 0, rau: 0.6 }); bl.position.set(fx - fb / 2 + 0.12 + (k * (fb - 0.24)) / 4, fy - fh / 2 - 0.05, FRONT_Z + 0.22); haus.add(bl); }
    };
    fenster(1.35, 1.6, 1.5, 1.15); fenster(-2.9, 1.6, 0.8, 1.05, false);
    // Tür (eingebaut) mit Vordach, Fußmatte, Hausnummer-Lampe
    if (o.tuer) { const t = haustuer(ctx, { farbe: o.tuerfarbe, offen: o.tuer_offen }); t.position.set(TUER_X, 0, FRONT_Z + 0.02); haus.add(t); }
    haus.add(bau.klotz(1.7, 0.1, 0.9, '#ffffff', [TUER_X, 2.62, FRONT_Z + 0.45], { rau: 0.6 }));
    for (const s of [-1, 1]) haus.add(bau.kiste(0.06, 0.32, 0.06, '#ffffff', { pos: [TUER_X + s * 0.75, 2.48, FRONT_Z + 0.82] }));
    haus.add(bau.klotz(1.0, 0.025, 0.6, '#7a5230', [TUER_X, 0, FRONT_Z + 0.42], { rau: 0.95, schatten: false }));
    const lampenMat = new THREE.MeshStandardMaterial({ color: 0xfff1c8, emissive: new THREE.Color('#ffd27a'), emissiveIntensity: 0.15 }); ctx.leuchtend(lampenMat, { tag: 0.15, nacht: 3 });
    const lampe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 0.12), lampenMat); lampe.position.set(TUER_X + 0.9, 1.95, FRONT_Z + 0.08); haus.add(lampe);
    // Büsche und Blumen vor dem Haus
    for (const [x, s] of [[-3.3, 1.0], [0.1, 0.8], [3.2, 1.1]]) add(busch(ctx, x, FRONT_Z + 0.55, s, '#3f8f33'));
    add(blumen(ctx, -2.75, FRONT_Z + 0.85, 1.0, 0.45, 12, r));
    add(blumen(ctx, 1.9, FRONT_Z + 0.9, 2.2, 0.5, 18, r));

    // Trittsteine von der Tür zum Tor
    const weg = new THREE.CatmullRomCurve3([new THREE.Vector3(TUER_X, 0, -3.3), new THREE.Vector3(-0.6, 0, -1.8), new THREE.Vector3(0.8, 0, -0.2), new THREE.Vector3(1.7, 0, 1.0), new THREE.Vector3(TOR_X, 0, 2.2)]);
    const steine = [];
    for (let i = 0; i < 9; i++) { const p = weg.getPoint(i / 8); steine.push({ pos: [p.x, 0.012, p.z], rot: [0, r() * 90, 0], s: 0.9 + r() * 0.25 }); }
    const steinGeo = new THREE.CylinderGeometry(0.32, 0.34, 0.03, 9);
    const st = instanzen(ctx, steinGeo, bau.material('#d6d0c4', { rau: 0.9, flach: true }), steine, { schatten: false });
    st.userData.keine_verdeckung = true; add(st);

    // Zaun vorn (Lücke fürs Tor) und an den Seiten, Tor
    const zaun = lattenzaun(ctx, 16, { farbe: '#f7f5ef', hoehe: 0.9, luecken: [[TOR_X - 0.74, TOR_X + 0.74]] });
    zaun.position.set(0, 0, ZAUN_Z); add(zaun);
    for (const s of [-1, 1]) { const sz = lattenzaun(ctx, 6.5, { farbe: '#f7f5ef', hoehe: 0.9 }); sz.rotation.y = PI / 2; sz.position.set(s * 8, 0, ZAUN_Z - 3.25); add(sz); }
    if (o.tor) { const tor = gartentor(ctx, { offen: o.tor_offen }); tor.position.set(TOR_X, 0, ZAUN_Z); add(tor); }
    // Briefkasten am Zaun
    const bk = new THREE.Group();
    bk.add(bau.klotz(0.08, 1.0, 0.08, '#3a3a3f', [0, 0, 0]));
    bk.add(bau.klotz(0.42, 0.34, 0.5, '#2f7de1', [0, 0.98, 0], { rund: 0.06, rau: 0.4 }));
    bk.add(bau.kiste(0.05, 0.16, 0.04, '#e0302a', { pos: [0.23, 1.25, 0.12] }));
    bk.position.set(TOR_X + 1.25, 0, ZAUN_Z + 0.3); add(bk);

    // Hundehütte (Tür zum Rasen), Namensschild als Textfläche
    if (o.hundehuette) {
      const h = new THREE.Group();
      const holz = bau.material('#ffffff', { map: T.verkleidung('#d0603e', [2, 2]), rau: 0.85 });
      h.add(bau.klotz(1.1, 0.85, 1.3, '#d0603e', [0, 0, 0], { material: holz }));
      const hd = bau.dach(1.35, 1.5, 0.6, '#7a3b2a', { rau: 0.7 }); hd.position.set(0, 0.85, 0); h.add(hd);
      const loch = new THREE.Mesh(new THREE.CircleGeometry(0.27, 20, 0, PI), new THREE.MeshBasicMaterial({ color: 0x1d1410 }));
      loch.position.set(0, 0.38, 0.652); h.add(loch);
      h.add(bau.kiste(0.54, 0.38, 0.01, '#1d1410', { pos: [0, 0.19, 0.651], schatten: false, material: new THREE.MeshBasicMaterial({ color: 0x1d1410 }) }));
      for (const s of [-1, 1]) h.add(bau.kiste(0.07, 0.62, 0.06, '#ffffff', { pos: [s * 0.3, 0.31, 0.66] }));
      const schild = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.18), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 }));
      schild.position.set(0, 1.02, 0.79); schild.visible = false; h.add(schild);
      ctx.textflaeche('huette', schild, { breite: 620, hoehe: 180, hintergrund: '#fff6e0', rand: '#7a3b2a', farbe: '#7a3b2a', schrift: 'lilita' });
      h.position.set(5.0, 0, -2.2); h.rotation.y = -50 * GRAD; add(h);
    }

    // Baum im Garten, Bäume draußen, Hecke hinter dem Haus
    add(baum(ctx, -5.8, -1.4, 1.15, 'laub', r));
    for (const [x, z, s] of [[10.5, 1.2, 1.1], [-11, 1.6, 1.0], [6.5, 15.6, 1.1], [-8, 16, 1.2], [18, 15.8, 1.0], [-4, -16, 1.6], [12, -14, 1.5], [-15, -13, 1.6]]) add(baum(ctx, x, z, s, 'laub', r));
    const hecke = bau.klotz(17, 1.3, 0.8, '#3a8a32', [0, 0, -11.5], { rund: 0.18, rau: 0.95 }); add(hecke);
    for (const x of [-12.5, 12.5]) add(laterne(ctx, x, 4.7));

    // Nachbarn: links und rechts kleine bunte Häuser, gegenüber eine Reihe
    if (o.nachbarn) {
      for (const [x, w, d] of [[-14.5, '#f2c14e', '#c0392b'], [14.5, '#9fe0c9', '#5b3a29']]) { const n = hausEinfach(ctx, 8, 3.4, 7, w, d, { fensterReihen: 1 }); n.position.set(x, 0, FRONT_Z - 0.5); add(n); }
      [[-11, '#f4a259', '#3b3b4b'], [0, '#c5a3d6', '#4b3b2b'], [11, '#ff8fa3', '#3a3a3a'], [-22, '#7fb3d5', '#5a3b2b'], [22, '#e9d8a6', '#3a3a3a']].forEach(([x, w, d]) => {
        const n = hausEinfach(ctx, 8, 4.6, 7, w, d); n.rotation.y = PI; n.position.set(x, 0, 15.2); add(n);
      });
    }
    // Hügel und Wolken
    for (const [x, z, s] of [[-60, -70, 30], [10, -85, 40], [70, -65, 28], [-70, 80, 30], [60, 90, 35]]) add(huegel(ctx, x, z, s, '#6fae56'));
    for (let i = 0; i < o.wolken; i++) add(wolke(ctx, -70 + i * 22 + r() * 8, 24 + r() * 10, -50 - r() * 40 + (i % 2) * 95, 1 + r() * 0.8));
    return welt;
  },
});
