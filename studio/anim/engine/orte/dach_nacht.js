// Ort „dach_nacht“: Flachdach über der Stadt bei Nacht – Brüstung, Schornsteine, Antenne,
// Wassertank, Treppenhaus-Häuschen mit Tür und Lampe, Lichterkette, Teleskop, Wäscheleine,
// Pflanzkübel; ringsum die Stadt mit erleuchteten Fenstern, großer Mond, Sterne.
//
// Koordinaten: Dachfläche x −6…6, z −5…5 (y = 0), Brüstung 0.8 m hoch an allen Kanten;
// die Straße liegt 18 m tiefer. Vorderseite +Z (Kamera schaut über die Brüstung aufs Dach).

import { registriereOrt } from '../registry.js';
import { TX, instanzen, boxGeo, setze, spot, leuchtMaterial, punktlicht } from '../bibliothek/teile.js';

const TIEFE = 18;

registriereOrt({
  name: 'dach_nacht',
  aliase: ['dach', 'rooftop', 'dachterrasse'],
  beschreibung: 'Flachdach über der Stadt bei Nacht: Brüstung, Schornsteine, Antenne, Treppenhaus mit Lampe, Lichterkette, Teleskop, großer Mond über erleuchteten Häusern.',
  art: 'aussen',
  standard_licht: 'nacht',
  schatten_radius: 12,
  vorschau: { ansicht: 'totale', spots: ['mitte', 'bruestung_sitzen'] },
  parameter: {
    mond: { typ: 'bool', standard: true, beschreibung: 'großer Mond am Himmel' },
    lichterkette: { typ: 'bool', standard: true },
  },
  spots: {
    mitte: spot([0, 0, 1.0], 0, 'stehen', 'mitten auf dem Dach, Blick zur Kamera'),
    bruestung: spot([-1.2, 0, -4.3], 180, 'stehen', 'an der hinteren Brüstung, schaut über die Stadt'),
    bruestung_sitzen: spot([1.6, 0, -4.55], 0, 'sitzen', 'auf der hinteren Brüstung sitzen (Stadt im Rücken)', 0.8),
    schornstein: spot([-3.6, 0, -1.6], 60, 'stehen', 'neben dem Schornstein'),
    tuer: spot([4.2, 0, 0.6], -60, 'stehen', 'gerade aus der Dachtür gekommen'),
    teleskop: spot([-2.2, 0, 2.2], -150, 'stehen', 'am Teleskop, schaut in den Himmel'),
    waeschleine: spot([2.0, 0, 3.0], 180, 'stehen', 'an der Wäscheleine'),
    decke: spot([0.6, 0, -1.6], 90, 'liegen', 'auf einer Decke liegen und Sterne gucken', 0.03),
    kante_vorn: spot([0, 0, 4.4], 0, 'stehen', 'ganz vorn an der Brüstung (Blick zur Kamera)'),
  },
  ansichten: {
    totale: { pos: [5.5, 4.6, 9.5], blick: [-0.8, 0.6, -2.5], fov: 55, beschreibung: 'schräg über das Dach mit Stadt und Mond dahinter' },
    stadt: { pos: [0, 1.6, 3.2], blick: [0, -2, -40], fov: 55, beschreibung: 'über die Brüstung auf die nächtliche Stadt' },
    mond: { pos: [1.0, 1.2, 3.0], blick: [-6, 14, -40], fov: 50, beschreibung: 'hinauf zum Mond' },
    teleskop: { pos: [-0.6, 1.5, 3.8], blick: [-2.3, 1.1, 1.8], fov: 45, beschreibung: 'auf das Teleskop' },
    tuer: { pos: [0.6, 1.6, 2.4], blick: [4.6, 1.3, -0.2], fov: 50, beschreibung: 'auf die Dachtür' },
  },
  textflaechen: {
    schild: { beschreibung: 'Blechschild an der Dachtür (0.6 × 0.3 m), ohne Text „DACH“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const X = TX(ctx);
    const r = ctx.zufall;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    // Dachfläche, Brüstung, Hausfassade darunter
    const dach = new THREE.Mesh(new THREE.PlaneGeometry(12, 10), bau.material('#ffffff', { map: X.kies('#7d7a74', [5, 4]), rau: 1 }));
    dach.rotation.x = -Math.PI / 2; dach.receiveShadow = true; dach.name = 'boden'; add(dach);
    const br = '#b9b2a4';
    for (const [b, t, x, z] of [[12.4, 0.2, 0, -5.1], [12.4, 0.2, 0, 5.1], [0.2, 10, -6.1, 0], [0.2, 10, 6.1, 0]]) add(bau.klotz(b, 0.8, t, br, [x, 0, z], { rau: 0.9 }));
    for (const [b, t, x, z] of [[12.6, 0.3, 0, -5.1], [12.6, 0.3, 0, 5.1], [0.3, 10.2, -6.1, 0], [0.3, 10.2, 6.1, 0]]) add(bau.klotz(b, 0.06, t, '#cfc8b8', [x, 0.8, z], { rau: 0.8 }));
    add(bau.klotz(12.2, TIEFE, 10.2, '#c97f5f', [0, -TIEFE, 0], { map: bau.TEXTUREN.ziegel('#b8654a', [5, 8]), rau: 0.95 }));
    // Schornsteine, Antenne, Wassertank, Oberlicht
    for (const [x, z] of [[-4.2, -2.2], [-3.4, -2.6]]) { add(bau.klotz(0.6, 1.5, 0.6, '#9e4b3b', [x, 0, z], { map: bau.TEXTUREN.ziegel('#9e4b3b', [1, 2]), rau: 0.95 })); add(bau.klotz(0.7, 0.1, 0.7, '#6b6b6b', [x, 1.5, z])); }
    const ant = new THREE.Group();
    ant.add(bau.zylinder(0.03, 0.03, 3.2, '#8c939b', { pos: [0, 1.6, 0], segmente: 6 }));
    for (let i = 0; i < 4; i++) ant.add(bau.kiste(1.2 - i * 0.2, 0.03, 0.03, '#8c939b', { pos: [0, 2.2 + i * 0.3, 0] }));
    const blink = bau.kugel(0.06, '#ff3b30', { leuchten: 3, pos: [0, 3.25, 0], schatten: false }); ant.add(blink);
    add(setze(ant, 4.6, 0, -3.8));
    const tank = new THREE.Group();
    for (const [x, z] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) tank.add(bau.klotz(0.1, 1.6, 0.1, '#6b4426', [x, 0, z]));
    tank.add(bau.zylinder(0.9, 0.9, 1.6, '#8a5a33', { pos: [0, 2.4, 0], segmente: 16, map: bau.TEXTUREN.holz('#8a5a33'), rau: 0.9 }));
    tank.add(bau.zylinder(0.05, 1.0, 0.6, '#5a5f68', { pos: [0, 3.5, 0], segmente: 16 }));
    add(setze(tank, -4.6, 0, 3.2, 0, 0.9));
    add(bau.klotz(1.4, 0.4, 1.0, '#cfc8b8', [1.8, 0, -2.4], { rau: 0.9 }));
    const ob = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.8), leuchtMaterial(ctx, '#ffe2a8', { tag: 0.2, nacht: 1.2, leucht: '#ffd27a' })); ob.rotation.x = -Math.PI / 2; ob.position.set(1.8, 0.41, -2.4); add(ob);
    // Treppenhaus-Häuschen mit Tür, Lampe, Schild
    const th = new THREE.Group();
    th.add(bau.klotz(2.2, 2.6, 2.0, '#d9cbb4', [0, 0, 0], { rau: 0.9 }));
    th.add(bau.klotz(2.4, 0.15, 2.2, '#7d7a74', [0, 2.6, 0]));
    th.add(bau.klotz(0.9, 2.0, 0.06, '#5b3a29', [-0.2, 0, 1.0], { rau: 0.6 }));
    const lmp = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 8), leuchtMaterial(ctx, '#fff1c8', { tag: 0.3, nacht: 3, leucht: '#ffd27a' })); lmp.position.set(0.55, 2.25, 1.08); th.add(lmp);
    const sf = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.3), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: 'DACH', farbe: '#ffffff', hintergrund: '#2f6fdb', breite: 300, hoehe: 150, polster: 0.1, schrift: 'lilita', radius: 10 }), roughness: 0.5 }));
    sf.position.set(-0.2, 2.25, 1.04); th.add(sf);
    ctx.textflaeche('schild', sf, { breite: 300, hoehe: 150, hintergrund: '#2f6fdb', farbe: '#ffffff', schrift: 'lilita', leer_sichtbar: true });
    add(setze(th, 4.6, 0, -0.6, -90));
    punktlicht(ctx, welt, [3.6, 2.2, 0.0], { farbe: '#ffcf8a', basis: 2.0, weite: 7, abfall: 1.2 });
    // Lichterkette (leuchtende Birnen) zwischen Antenne, Tank und Häuschen
    if (o.lichterkette) {
      const birnen = [];
      const strecke = (a, b, n, d) => { for (let i = 0; i <= n; i++) { const u = i / n; birnen.push({ pos: [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - Math.sin(Math.PI * u) * d, a[2] + (b[2] - a[2]) * u], farbe: ['#ffd27a', '#ff8fab', '#7fd8ff', '#b9f27a'][i % 4] }); } };
      strecke([-5.9, 2.2, -4.9], [3.4, 2.4, -1.6], 22, 0.6);
      strecke([3.4, 2.4, -1.6], [5.9, 2.0, 4.9], 14, 0.4);
      strecke([-5.9, 2.2, 4.9], [-5.9, 2.2, -4.9], 18, 0.5);
      const m = instanzen(ctx, new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 1.6, roughness: 0.4 }), birnen, { schatten: false, farben: true });
      m.userData.keine_verdeckung = true; add(m);
      for (const [x, z] of [[-5.9, -4.9], [-5.9, 4.9], [5.9, 4.9]]) add(bau.klotz(0.06, 2.2, 0.06, '#5a5f68', [x, 0, z]));
    }
    // Teleskop, Wäscheleine, Pflanzkübel, Decke
    const tel = new THREE.Group();
    for (let i = 0; i < 3; i++) { const b = bau.kiste(0.03, 1.2, 0.03, '#2f3238', { pos: [Math.cos(i * 2.09) * 0.25, 0.55, Math.sin(i * 2.09) * 0.25] }); b.rotation.set(Math.sin(i * 2.09) * 0.25, 0, -Math.cos(i * 2.09) * 0.25); tel.add(b); }
    const rohr = bau.zylinder(0.08, 0.11, 1.0, '#f2f2ee', { pos: [0, 1.25, 0], segmente: 14, rau: 0.4 }); rohr.rotation.x = -0.9; tel.add(rohr);
    add(setze(tel, -2.3, 0, 1.6, 30));
    for (const x of [0.2, 3.8]) add(bau.klotz(0.06, 1.8, 0.06, '#8c939b', [x, 0, 3.6]));
    add(bau.kiste(3.6, 0.01, 0.01, '#f7f7f2', { pos: [2.0, 1.75, 3.6], schatten: false }));
    for (const [x, f, h] of [[0.9, '#e0403a', 0.5], [1.6, '#2f6fdb', 0.6], [2.4, '#f7cf2d', 0.45], [3.1, '#ffffff', 0.55]]) add(bau.kiste(0.45, h, 0.02, f, { pos: [x, 1.75 - h / 2, 3.6], rau: 1 }));
    for (const [x, z] of [[-5.3, -0.4], [5.3, 3.6]]) { add(bau.klotz(0.7, 0.5, 0.7, '#8a5a33', [x, 0, z], { rau: 0.9 })); add(bau.kugel(0.45, '#3f8f33', { detail: 1, pos: [x, 0.8, z] })); }
    add(bau.ebene(1.0, 2.0, '#ffffff', { map: X.streifen('#e0403a', '#f7cf2d', 6, false), rau: 1, rot: [-Math.PI / 2, 0, Math.PI / 2], pos: [0.6, 0.012, -1.6] })).receiveShadow = true;
    // Stadt ringsum: Häuserblöcke mit leuchtenden Fenstern (Instanzen)
    // zwei Texturen mit gleichem Fenstermuster: Farbe (helle Wand, dunkle Fenster) und Leuchten (nur Fenster)
    const muster = (licht) => ctx.bau.canvasTextur(`dach|fenster|${licht}`, 128, 256, (x, b, h, rr) => { x.fillStyle = licht ? '#000000' : '#ffffff'; x.fillRect(0, 0, b, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) { const an = rr() < 0.55; x.fillStyle = licht ? (an ? '#ffd27a' : '#000000') : (an ? '#ffe7b0' : '#2a2f45'); x.fillRect(10 + i * 30, 10 + j * 30, 18, 20); } });
    const wieder = (t) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(2, 3); c.needsUpdate = true; return c; };
    const tex = wieder(muster(false)), leuchtTex = wieder(muster(true));
    const bloecke = [];
    for (let i = 0; i < 70; i++) {
      const a = r() * Math.PI * 2, d = 16 + r() * 60;
      const x = Math.cos(a) * d, z = Math.sin(a) * d;
      if (z > 4 && Math.abs(x) < 14) continue;
      const h = 8 + r() * 28, b = 6 + r() * 8;
      bloecke.push({ pos: [x, -TIEFE + h / 2, z], s: [b, h, 6 + r() * 6], rot: r() * 30, farbe: ['#2f3a5a', '#3a3550', '#2a3a4a', '#45405a'][i % 4] });
    }
    const bm = new THREE.MeshStandardMaterial({ color: 0xffffff, map: tex, emissive: new THREE.Color('#ffffff'), emissiveMap: leuchtTex, emissiveIntensity: 1.2, roughness: 0.9 });
    ctx.leuchtend(bm, { tag: 0.1, nacht: 1.3 });
    const stadt = instanzen(ctx, boxGeo(ctx, 1, 1, 1), bm, bloecke, { schatten: false, farben: true });
    stadt.userData.keine_verdeckung = true; add(stadt);
    const strasse = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), bau.material('#1d1f28', { rau: 1 })); strasse.rotation.x = -Math.PI / 2; strasse.position.y = -TIEFE; add(strasse);
    // Mond
    if (o.mond) {
      const mt = ctx.bau.canvasTextur('dach|mond', 256, 256, (x, b, h, rr) => { x.fillStyle = '#fff6dc'; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); for (let i = 0; i < 12; i++) { x.fillStyle = 'rgba(200,190,160,0.5)'; x.beginPath(); x.arc(40 + rr() * 176, 40 + rr() * 176, 8 + rr() * 22, 0, 7); x.fill(); } });
      const mond = new THREE.Mesh(new THREE.CircleGeometry(9, 48), new THREE.MeshBasicMaterial({ map: mt, color: new THREE.Color(1.6, 1.55, 1.4), fog: false, transparent: true }));
      mond.position.set(-30, 32, -110); mond.lookAt(0, 2, 0); mond.userData.keine_verdeckung = true; add(mond);
    }
    return welt;
  },
});
