// Ort „strasse_vorstadt“: Vorstadtstraße mit drei Häusern (Vorgärten, Zaun, Bäume), Gehweg,
// Straße mit Zebrastreifen, Laternen, gelbem Briefkasten und Häusern gegenüber.
//
// Koordinaten: Häuserfronten bei z = −6 (Haus 1 links x = −9, Haus 2 Mitte x = 0, Haus 3 rechts x = 9),
// Zaun bei z ≈ 0.7, Gehweg z = 1…4, Straße z = 4…11 (Mitte z = 7.5), Gehweg gegenüber z = 11…14.
// Die „Vorderseite“ des Orts (Standard-Kamera) liegt bei +Z.

import { registriereOrt } from '../registry.js';
import { hellig } from '../farben.js';

const HAUS_X = [-9, 0, 9];

registriereOrt({
  name: 'strasse_vorstadt',
  aliase: ['strasse', 'vorstadt', 'street'],
  beschreibung: 'Vorstadtstraße: drei bunte Häuser mit Vorgärten, Gehweg, Straße mit Zebrastreifen, Laternen, Briefkasten, Häuser gegenüber.',
  art: 'aussen',
  standard_licht: 'goldene_stunde',
  schatten_radius: 16,
  parameter: {
    hausfarben: { typ: 'farben', standard: ['#f2c14e', '#e2574c', '#7fb3d5'], beschreibung: 'Wandfarben der Häuser 1–3' },
    dachfarben: { typ: 'farben', standard: ['#8c2f2f', '#3a3a3a', '#5b3a29'], beschreibung: 'Dachfarben der Häuser 1–3' },
    tuerfarben: { typ: 'farben', standard: ['#2a5bd7', '#2e8b57', '#c0392b'], beschreibung: 'Türfarben der Häuser 1–3' },
    autos: { typ: 'bool', standard: true, beschreibung: 'geparkte Autos gegenüber' },
  },
  spots: {
    gehweg_links: { pos: [-7, 0, 2.5], richtung: 90, art: 'stehen', beschreibung: 'Gehweg vor Haus 1, Blick nach rechts (+X)' },
    gehweg_mitte: { pos: [0, 0, 2.5], richtung: 0, art: 'stehen', beschreibung: 'Gehweg vor Haus 2, Blick zur Kamera/Straße' },
    gehweg_rechts: { pos: [7, 0, 2.5], richtung: -90, art: 'stehen', beschreibung: 'Gehweg vor Haus 3, Blick nach links (−X)' },
    links_aussen: { pos: [-24, 0, 2.5], richtung: 90, art: 'stehen', beschreibung: 'außerhalb des Bildes links (zum Hereinlaufen)' },
    rechts_aussen: { pos: [24, 0, 2.5], richtung: -90, art: 'stehen', beschreibung: 'außerhalb des Bildes rechts (zum Hereinlaufen)' },
    haus1_tuer: { pos: [-9, 0, -5.1], richtung: 0, art: 'stehen', beschreibung: 'vor der Haustür von Haus 1 (gelb)' },
    haus2_tuer: { pos: [0, 0, -5.1], richtung: 0, art: 'stehen', beschreibung: 'vor der Haustür von Haus 2 (rot)' },
    haus3_tuer: { pos: [9, 0, -5.1], richtung: 0, art: 'stehen', beschreibung: 'vor der Haustür von Haus 3 (blau)' },
    garten1: { pos: [-9, 0, -2.4], richtung: 0, art: 'stehen', beschreibung: 'Weg im Vorgarten von Haus 1' },
    garten2: { pos: [0, 0, -2.4], richtung: 0, art: 'stehen', beschreibung: 'Weg im Vorgarten von Haus 2' },
    garten3: { pos: [9, 0, -2.4], richtung: 0, art: 'stehen', beschreibung: 'Weg im Vorgarten von Haus 3' },
    rasen1: { pos: [-11.2, 0, -2.6], richtung: 30, art: 'stehen', beschreibung: 'Rasen neben dem Weg von Haus 1' },
    rasen3: { pos: [11.2, 0, -2.6], richtung: -30, art: 'stehen', beschreibung: 'Rasen neben dem Weg von Haus 3' },
    baum_links: { pos: [-4.5, 0, -0.9], richtung: 20, art: 'stehen', beschreibung: 'neben dem Baum zwischen Haus 1 und 2' },
    baum_rechts: { pos: [4.5, 0, -0.9], richtung: -20, art: 'stehen', beschreibung: 'neben dem Baum zwischen Haus 2 und 3' },
    briefkasten: { pos: [1.9, 0, 2.1], richtung: -60, art: 'stehen', beschreibung: 'neben dem gelben Briefkasten' },
    plakat: { pos: [-3.2, 0, 2.4], richtung: 180, art: 'stehen', beschreibung: 'vor der Plakatwand (schaut sie an)' },
    zebrastreifen: { pos: [0, 0, 5.2], richtung: 0, art: 'stehen', beschreibung: 'am Zebrastreifen, Straßenrand' },
    strasse_mitte: { pos: [0, 0, 7.5], richtung: 0, art: 'stehen', beschreibung: 'mitten auf der Straße' },
    strasse_links: { pos: [-10, 0, 7.5], richtung: 90, art: 'stehen', beschreibung: 'Straße links' },
    strasse_rechts: { pos: [10, 0, 7.5], richtung: -90, art: 'stehen', beschreibung: 'Straße rechts' },
    gegenueber: { pos: [0, 0, 12.4], richtung: 180, art: 'stehen', beschreibung: 'Gehweg gegenüber, Blick zu den Häusern' },
    gegenueber_links: { pos: [-6, 0, 12.4], richtung: 180, art: 'stehen', beschreibung: 'Gehweg gegenüber links' },
    gehweg_boden: { pos: [0.9, 0.015, 2.0], richtung: 0, art: 'ablage', beschreibung: 'Ablage auf dem Gehweg' },
    stufe2: { pos: [0, 0.3, -5.45], richtung: 0, art: 'sitzen', hoehe: 0.3, beschreibung: 'auf der Treppenstufe vor Haus 2 sitzen' },
  },
  ansichten: {
    totale: { pos: [8, 11.5, 15.8], blick: [-1.5, 0.8, -3.5], fov: 50, beschreibung: 'hoch über dem Gehweg gegenüber: Häuser, Gärten, Straße (Szenenanfang)' },
    strasse_lang: { pos: [-26, 2.4, 6.5], blick: [8, 1.5, 3.5], fov: 42, beschreibung: 'die Straße entlang' },
    von_oben: { pos: [0, 28, 10], blick: [0, 0, 0], fov: 45, beschreibung: 'senkrecht von oben' },
    haeuser: { pos: [0, 2.2, 12.5], blick: [0, 3, -6], fov: 55, beschreibung: 'alle drei Hausfronten von der anderen Straßenseite' },
    gegenueber: { pos: [0, 1.7, -3], blick: [0, 2.2, 14], fov: 50, beschreibung: 'aus dem Vorgarten zur Straße und den Häusern gegenüber' },
    haus2: { pos: [2.5, 1.6, 4.5], blick: [0, 2.4, -6], fov: 50, beschreibung: 'Haus 2 (Mitte) mit Tür' },
  },
  textflaechen: {
    schild_haus1: { beschreibung: 'Schild über der Tür von Haus 1 (2.2 × 0.55 m)' },
    schild_haus2: { beschreibung: 'Schild über der Tür von Haus 2 (2.2 × 0.55 m), z. B. „BÄCKEREI“' },
    schild_haus3: { beschreibung: 'Schild über der Tür von Haus 3 (2.2 × 0.55 m)' },
    plakat: { beschreibung: 'Plakatwand am Gehweg (1.4 × 1.0 m), z. B. „VERMISST: …“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const T = bau.TEXTUREN;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };

    // Boden
    const gras = add(bau.ebene(320, 320, '#ffffff', { map: T.gras('#5fae3e', [80, 80]), rau: 0.95, rot: [-Math.PI / 2, 0, 0] }));
    gras.receiveShadow = true;
    add(bau.klotz(320, 0.015, 3, '#ffffff', [0, 0, 2.5], { map: T.platten('#c9cbce', [107, 1]), rau: 0.9, schatten: false }));
    add(bau.klotz(320, 0.015, 3, '#ffffff', [0, 0, 12.5], { map: T.platten('#c9cbce', [107, 1]), rau: 0.9, schatten: false }));
    add(bau.klotz(320, 0.05, 0.22, '#d9dadc', [0, 0, 4.0], { rau: 0.8, schatten: false }));
    add(bau.klotz(320, 0.05, 0.22, '#d9dadc', [0, 0, 11.0], { rau: 0.8, schatten: false }));
    add(bau.klotz(320, 0.01, 6.8, '#ffffff', [0, 0, 7.5], { map: T.asphalt('#4a4d55', [60, 1.3]), rau: 0.92, schatten: false }));
    // Mittellinie + Zebrastreifen (Instanzen)
    const strich = new THREE.InstancedMesh(new THREE.BoxGeometry(2.2, 0.012, 0.16), bau.material('#f2f2ee', { rau: 0.7 }), 30);
    for (let i = 0; i < 30; i++) strich.setMatrixAt(i, new THREE.Matrix4().makeTranslation(-87 + i * 6, 0.012, 7.5));
    strich.receiveShadow = true; add(strich);
    const zebra = new THREE.InstancedMesh(new THREE.BoxGeometry(0.45, 0.013, 6.2), bau.material('#f5f5f0', { rau: 0.7 }), 6);
    for (let i = 0; i < 6; i++) zebra.setMatrixAt(i, new THREE.Matrix4().makeTranslation(-2.25 + i * 0.9, 0.013, 7.5));
    zebra.receiveShadow = true; add(zebra);

    // Häuser
    const hf = o.hausfarben, df = o.dachfarben, tf = o.tuerfarben;
    HAUS_X.forEach((x, i) => add(haus(ctx, { x, z: -6, wand: hf[i % hf.length], dach: df[i % df.length], tuer: tf[i % tf.length], schild: `schild_haus${i + 1}`, i })));
    // Wege, Zaun, Vorgärten
    for (const x of HAUS_X) add(bau.klotz(1.4, 0.016, 6.8, '#ffffff', [x, 0, -2.4], { map: T.platten('#d6d0c4', [1, 5]), rau: 0.9, schatten: false }));
    const latten = [];
    for (let x = -20; x <= 20; x += 0.42) { if (HAUS_X.some((h) => Math.abs(x - h) < 0.95)) continue; latten.push(x); }
    const latte = new THREE.InstancedMesh(new THREE.BoxGeometry(0.11, 0.85, 0.05), bau.material('#f7f5ef', { rau: 0.7 }), latten.length);
    latten.forEach((x, i) => latte.setMatrixAt(i, new THREE.Matrix4().makeTranslation(x, 0.425, 0.75)));
    latte.castShadow = latte.receiveShadow = true; add(latte);
    for (const [a, b] of [[-20, -9.95], [-8.05, -0.95], [0.95, 8.05], [9.95, 20]]) {
      add(bau.klotz(b - a, 0.08, 0.04, '#f7f5ef', [(a + b) / 2, 0.55, 0.72], { rau: 0.7 }));
      add(bau.klotz(b - a, 0.08, 0.04, '#f7f5ef', [(a + b) / 2, 0.22, 0.72], { rau: 0.7 }));
    }
    // Büsche + Blumen in den Vorgärten
    const r = ctx.zufall;
    for (const x of HAUS_X) {
      for (const s of [-1, 1]) {
        const busch = bau.kugel(0.55, '#3f8f33', { detail: 1, rau: 0.9 }); busch.scale.set(1.3, 0.8, 0.9); busch.position.set(x + s * 2.4, 0.4, -5.2); add(busch);
        for (let k = 0; k < 5; k++) { const bl = bau.kugel(0.09, ['#ff6b8b', '#ffd23f', '#ffffff', '#c77dff'][k % 4], { detail: 0, rau: 0.6 }); bl.position.set(x + s * (1.6 + r() * 1.6), 0.12, -0.2 - r() * 0.4); add(bl); }
      }
    }
    // Bäume
    for (const [x, z, s] of [[-4.5, -1.2, 1], [4.5, -1.2, 1.1], [-15, -1.5, 1.2], [15, -1.0, 1], [-20, 15, 1.3], [6, 16.5, 1], [-12, 16, 1.1], [18, 16, 1.2], [-30, -9, 1.6], [28, -10, 1.5], [-2, -22, 1.8], [14, -20, 1.6], [-16, -21, 1.7]]) add(baum(ctx, x, z, s));
    // Laternen
    for (const x of [-12.5, 12.5]) add(laterne(ctx, x, 3.75));
    // Briefkasten (gelb)
    const bk = new THREE.Group();
    bk.add(bau.klotz(0.09, 0.95, 0.09, '#3a3a3f', [0, 0, 0]));
    bk.add(bau.klotz(0.46, 0.4, 0.34, '#f7c600', [0, 0.92, 0], { rund: 0.05, rau: 0.4 }));
    bk.add(bau.klotz(0.3, 0.04, 0.02, '#1d1d22', [0, 1.18, 0.17]));
    bk.position.set(2.5, 0, 1.6); bk.rotation.y = -0.3; add(bk);
    // Plakatwand (Textfläche)
    const pw = new THREE.Group();
    for (const s of [-1, 1]) pw.add(bau.klotz(0.08, 1.9, 0.08, '#6b4426', [s * 0.75, 0, -0.03]));
    pw.add(bau.klotz(1.56, 1.12, 0.06, '#7a5230', [0, 0.85, -0.05], { rau: 0.85 }));
    const pf = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.0), new THREE.MeshStandardMaterial({ color: 0xf3ead2, roughness: 0.85 }));
    pf.position.set(0, 1.41, -0.015); pf.receiveShadow = true; pw.add(pf);
    pw.position.set(-3.2, 0, 1.2); pw.rotation.y = 0; add(pw);
    ctx.textflaeche('plakat', pf, { breite: 840, hoehe: 600, hintergrund: '#f3ead2', farbe: '#2b1d14', schrift: 'hand', leer_sichtbar: true });

    // Gegenüber: einfache Häuser + Autos
    [[-10, '#a3c9a8', '#4b3b3b'], [0, '#f4a259', '#3b3b4b'], [10, '#c5a3d6', '#4b3b2b'], [-20, '#e9d8a6', '#5a3b2b'], [20, '#94d2bd', '#3a3a3a']].forEach(([x, w, d]) => add(hausEinfach(ctx, x, 18.5, w, d)));
    if (o.autos) { add(auto(ctx, -6, 10.0, Math.PI / 2, '#d64545')); add(auto(ctx, 7.5, 10.0, -Math.PI / 2, '#3a7bd5')); }
    // Hügel und Wolken im Hintergrund
    for (const [x, z, s] of [[-60, -70, 30], [10, -85, 40], [70, -65, 28], [-70, 80, 30], [60, 90, 35]]) { const h = bau.kugel(1, '#6fa856', { detail: 2, rau: 1, schatten: false }); h.scale.set(s * 1.6, s * 0.45, s); h.position.set(x, -s * 0.1, z); h.receiveShadow = false; add(h); }
    for (let i = 0; i < 8; i++) add(wolke(ctx, -70 + i * 22 + r() * 8, 26 + r() * 10, -50 - r() * 40 + (i % 2) * 90, 1 + r() * 0.8));
    return welt;
  },
});

function haus(ctx, { x, z, wand, dach, tuer, schild, i }) {
  const { THREE, bau } = ctx;
  const T = bau.TEXTUREN;
  const g = new THREE.Group();
  const B = 7.2, H = 5.6, D = 7;
  const wandMat = bau.material('#ffffff', { map: T.verkleidung(wand, [3, 3]), rau: 0.85 });
  g.add(bau.klotz(B, H, D, wand, [0, 0, -D / 2], { material: wandMat }));
  g.add(bau.klotz(B + 0.1, 0.35, D + 0.1, hellig(wand, -0.35), [0, 0, -D / 2], { rau: 0.9 }));
  const d = bau.dach(B + 0.9, D + 0.9, 2.6, dach, { rau: 0.8 }); d.position.set(0, H, -D / 2); g.add(d);
  g.add(bau.klotz(B + 0.9, 0.18, D + 0.9, '#f7f5ef', [0, H - 0.06, -D / 2], { rau: 0.7 }));
  g.add(bau.klotz(0.7, 1.6, 0.7, '#8a4b3b', [B * 0.28, H + 0.6, -D * 0.65], { map: T.ziegel('#9e4b3b', [1, 2]) }));
  // Tür mit Rahmen, Vordach und Stufe
  g.add(bau.klotz(1.5, 2.55, 0.12, '#f7f5ef', [0, 0.3, 0.02], { rau: 0.6 }));
  g.add(bau.klotz(1.18, 2.3, 0.1, tuer, [0, 0.3, 0.08], { rund: 0.02, rau: 0.45 }));
  for (const yy of [0.9, 1.8]) g.add(bau.klotz(0.8, 0.55, 0.02, hellig(tuer, -0.18), [0, 0.3 + yy - 0.35, 0.135], { rau: 0.5 }));
  const knauf = bau.kugel(0.05, '#e9b52b', { detail: 1, rau: 0.25, metall: 0.6 }); knauf.position.set(0.42, 1.35, 0.17); g.add(knauf);
  g.add(bau.klotz(2.2, 0.3, 1.2, '#d8d4cc', [0, 0, 0.55], { rau: 0.85 }));
  // Vordach flach und kurz, damit es das Schild darüber nicht verdeckt
  g.add(bau.klotz(2.2, 0.1, 0.95, '#f7f5ef', [0, 2.9, 0.47], { rau: 0.7 }));
  for (const s of [-1, 1]) g.add(bau.klotz(0.12, 2.6, 0.12, '#f7f5ef', [s * 0.98, 0.3, 0.88], { rau: 0.7 }));
  // Fenster
  const fenster = (fx, fy, fb, fh, kasten = true) => {
    const glasMat = new THREE.MeshStandardMaterial({ color: 0xbfd9ef, roughness: 0.15, metalness: 0.1, emissive: new THREE.Color('#ffc070'), emissiveIntensity: 0.05 });
    ctx.leuchtend(glasMat, { tag: 0.04, nacht: 1.6 });
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(fb, fh), glasMat); gl.position.set(fx, fy, 0.012); g.add(gl);
    const rahmen = '#f7f5ef';
    g.add(bau.kiste(fb + 0.2, 0.12, 0.1, rahmen, { pos: [fx, fy + fh / 2 + 0.05, 0.04], rau: 0.6 }));
    g.add(bau.kiste(fb + 0.3, 0.1, 0.22, rahmen, { pos: [fx, fy - fh / 2 - 0.05, 0.09], rau: 0.6 }));
    for (const s of [-1, 1]) g.add(bau.kiste(0.1, fh + 0.1, 0.1, rahmen, { pos: [fx + s * (fb / 2 + 0.05), fy, 0.04], rau: 0.6 }));
    g.add(bau.kiste(0.06, fh, 0.05, rahmen, { pos: [fx, fy, 0.04], rau: 0.6 }));
    g.add(bau.kiste(fb, 0.06, 0.05, rahmen, { pos: [fx, fy, 0.04], rau: 0.6 }));
    // Blumenkasten
    if (!kasten) return;
    g.add(bau.kiste(fb + 0.1, 0.22, 0.24, '#8a5a33', { pos: [fx, fy - fh / 2 - 0.2, 0.2], rau: 0.85 }));
    for (let k = 0; k < 5; k++) { const bl = bau.kugel(0.075, ['#ff4d6d', '#ffd23f', '#ff8a1f', '#ffffff', '#c77dff'][(k + i) % 5], { detail: 0, rau: 0.6 }); bl.position.set(fx - fb / 2 + 0.12 + (k * (fb - 0.24)) / 4, fy - fh / 2 - 0.05, 0.22); g.add(bl); }
  };
  fenster(-2.3, 1.75, 1.3, 1.25); fenster(2.3, 1.75, 1.3, 1.25);
  fenster(-2.3, 4.15, 1.2, 1.1); fenster(0, 4.2, 1.0, 1.0, false); fenster(2.3, 4.15, 1.2, 1.1);   // Mitte ohne Kasten (Platz fürs Schild)
  // Schild über der Tür (Textfläche, unsichtbar ohne Text)
  const sf = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.55), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 }));
  sf.position.set(0, 3.3, 0.12); sf.visible = false; g.add(sf);
  ctx.textflaeche(schild, sf, { breite: 1100, hoehe: 275, hintergrund: '#fff6e0', rand: '#5b3a29', farbe: '#5b3a29', schrift: 'lilita' });
  g.position.set(x, 0, z);
  return g;
}

function hausEinfach(ctx, x, z, wand, dach) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  g.add(bau.klotz(7, 5, 6, wand, [0, 0, 3], { map: bau.TEXTUREN.verkleidung(wand, [3, 3]), rau: 0.85 }));
  const d = bau.dach(7.8, 6.8, 2.3, dach); d.position.set(0, 5, 3); g.add(d);
  g.add(bau.klotz(1.1, 2.2, 0.1, '#5b3a29', [0, 0, -0.04]));
  for (const [fx, fy] of [[-2.2, 1.7], [2.2, 1.7], [-2.2, 3.8], [2.2, 3.8]]) {
    const m = new THREE.MeshStandardMaterial({ color: 0xbfd9ef, roughness: 0.2, emissive: new THREE.Color('#ffc070'), emissiveIntensity: 0.05 });
    ctx.leuchtend(m, { tag: 0.04, nacht: 1.4 });
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.1), m); gl.position.set(fx, fy, -0.02); gl.rotation.y = Math.PI; g.add(gl);
    g.add(bau.kiste(1.4, 1.3, 0.06, '#f7f5ef', { pos: [fx, fy, 0.005], rau: 0.6 }));
  }
  g.position.set(x, 0, z);
  return g;
}

function baum(ctx, x, z, s = 1) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  g.add(bau.klotz(0.45 * s, 2.4 * s, 0.45 * s, '#6b4426', [0, 0, 0], { rau: 0.95 }));
  const gruen = ['#3f9b2f', '#4cae36', '#368a2a'];
  const r = ctx.zufall;
  for (let i = 0; i < 3; i++) {
    const k = bau.kugel(1.5 * s * (0.8 + 0.25 * r()), gruen[i], { detail: 1, rau: 0.9 });
    k.position.set((r() - 0.5) * 1.2 * s, (3.2 + r() * 0.9) * s, (r() - 0.5) * 1.0 * s);
    g.add(k);
  }
  g.position.set(x, 0, z);
  return g;
}

function laterne(ctx, x, z) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  g.add(bau.zylinder(0.08, 0.11, 4.2, '#2f3238', { pos: [0, 2.1, 0], segmente: 12, rau: 0.5, metall: 0.4 }));
  g.add(bau.klotz(0.9, 0.08, 0.1, '#2f3238', [0.4, 4.15, 0], { metall: 0.4 }));
  g.add(bau.klotz(0.42, 0.18, 0.42, '#2f3238', [0.85, 4.0, 0], { rund: 0.04, metall: 0.4 }));
  const glas = new THREE.MeshStandardMaterial({ color: 0xfff1c8, emissive: new THREE.Color('#ffd27a'), emissiveIntensity: 0.1, roughness: 0.3 });
  ctx.leuchtend(glas, { tag: 0.1, nacht: 3.5 });
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.32), glas); b.position.set(0.85, 3.88, 0); g.add(b);
  const l = new THREE.PointLight('#ffcf8a', 0, 14, 1.6); l.position.set(0.85, 3.7, 0); g.add(l);
  ctx.lampe(l, 18);
  g.position.set(x, 0, z);
  return g;
}

function auto(ctx, x, z, dreh, farbe) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  g.add(bau.klotz(3.8, 0.75, 1.75, farbe, [0, 0.32, 0], { rund: 0.18, rau: 0.35, metall: 0.15 }));
  g.add(bau.klotz(2.1, 0.62, 1.6, farbe, [-0.25, 1.0, 0], { rund: 0.16, rau: 0.35, metall: 0.15 }));
  const scheibe = bau.material('#25303f', { rau: 0.12, metall: 0.3 });
  g.add(bau.klotz(2.12, 0.42, 1.62, '#25303f', [-0.25, 1.1, 0], { material: scheibe }));
  for (const [ax, az] of [[-1.25, 0.8], [1.25, 0.8], [-1.25, -0.8], [1.25, -0.8]]) {
    const r = bau.zylinder(0.36, 0.36, 0.26, '#1d1d22', { segmente: 18, rau: 0.8 }); r.rotation.x = Math.PI / 2; r.position.set(ax, 0.36, az); g.add(r);
    const f = bau.zylinder(0.18, 0.18, 0.27, '#c8ccd4', { segmente: 12, metall: 0.6, rau: 0.3 }); f.rotation.x = Math.PI / 2; f.position.set(ax, 0.36, az); g.add(f);
  }
  for (const s of [-1, 1]) {
    const m = new THREE.MeshStandardMaterial({ color: 0xfff6d8, emissive: new THREE.Color('#fff1c0'), emissiveIntensity: 0.2 });
    ctx.leuchtend(m, { tag: 0.2, nacht: 2.2 });
    const lampe = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.32), m); lampe.position.set(1.91, 0.75, s * 0.55); g.add(lampe);
  }
  g.position.set(x, 0, z); g.rotation.y = dreh;
  return g;
}

function wolke(ctx, x, y, z, s) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  const mat = bau.material('#ffffff', { rau: 1, flach: true, nebel: false });
  for (const [dx, dy, r] of [[0, 0, 3], [3, -0.6, 2.3], [-3, -0.7, 2.2], [1.2, 1.2, 2.2]]) {
    const k = bau.kugel(r, '#ffffff', { material: mat, detail: 1, schatten: false }); k.castShadow = false; k.receiveShadow = false; k.position.set(dx, dy, 0); g.add(k);
  }
  g.scale.setScalar(s); g.position.set(x, y, z);
  return g;
}
