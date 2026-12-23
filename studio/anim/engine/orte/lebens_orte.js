// Orte der Ding-Welt (Serie „Your Stuff Is Talking“): Die Kamera ist so klein wie ein Handy, alles andere riesig (≈ 6.5-mal).
//   lebens_bad   – Badezimmer aus Sicht eines Handys: Riesen-Toilette (offen, Wasser), Papierrolle, Fliesen, Fenster.
//   lebens_tisch – Tischplatte mit Wand, Fenster, Riesenbecher, Büchern, Pflanze; „stil“ kueche|schreibtisch.
import { registriereOrt } from '../registry.js';
import { spot, wiederhole, leuchtMaterial, punktlicht } from '../bibliothek/teile.js';
const PI = Math.PI, F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung }), J = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung });
const fliesen = (bau, key, f1, f2, fuge, n = 4) => bau.canvasTextur(`lebens|${key}|${f1}|${f2}|${fuge}|${n}`, 512, 512, (x, b, h) => { const s = b / n; x.fillStyle = fuge; x.fillRect(0, 0, b, h); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { x.fillStyle = (i + j) % 2 ? f1 : f2; x.beginPath(); x.roundRect(i * s + 4, j * s + 4, s - 8, s - 8, 8); x.fill(); x.fillStyle = 'rgba(255,255,255,0.25)'; x.fillRect(i * s + 12, j * s + 12, s - 24, 6); } });
function wand(ctx, map, B, H, z, rep) { const { THREE, bau } = ctx, m = new THREE.Mesh(new THREE.PlaneGeometry(B, H), bau.material('#ffffff', { map: wiederhole(ctx, map, rep[0], rep[1]), rau: 0.55 })); m.position.set(0, H / 2, z); m.receiveShadow = true; return m; }
function lichtFenster(ctx, welt, x, y, z, b, h) { const { THREE, bau } = ctx, g = new THREE.Group(); g.position.set(x, y, z); const s = new THREE.Mesh(new THREE.PlaneGeometry(b, h), leuchtMaterial(ctx, '#cfeeff', { tag: 0.75, nacht: 0.12, leucht: '#bfe6ff' })); g.add(s); for (const [bb, hh, xx, yy] of [[b + 0.5, 0.3, 0, h / 2], [b + 0.5, 0.3, 0, -h / 2], [0.3, h + 0.3, -b / 2, 0], [0.3, h + 0.3, b / 2, 0], [0.16, h, 0, 0], [b, 0.16, 0, 0]]) { const r = bau.kiste(bb, hh, 0.25, '#ffffff', { rund: 0.05, rau: 0.5 }); r.position.set(xx, yy, 0.08); g.add(r); } welt.add(g); return g; }

registriereOrt({
  name: 'lebens_bad', aliase: ['giant_bathroom'], art: 'innen', standard_licht: 'innen_gemuetlich', schatten_radius: 9, sonne_drehung: 0,
  beschreibung: 'Badezimmer aus Sicht eines Handys: riesige offene Toilette mit Wasser (Schüssel-Mitte x 0, z 0, Wasser bei y 1.5, Rand bei y 2.6), Spülkasten, Papierrolle rechts, Fenster links, Fliesen.',
  vorschau: { ansicht: 'totale', spots: ['rand'] },
  parameter: { wandfarbe: F('#a9dfe6', 'Wandfliesen'), wandfarbe2: F('#8fd0da', 'zweite Wandfliesen-Farbe'), boden: F('#f3f6f8', 'Bodenfliesen'), boden2: F('#5f7f95', 'zweite Bodenfliesen-Farbe'), deckel: J(true, 'Deckel hochgeklappt sichtbar'), wasser: F('#6fc6f2', 'Wasserfarbe') },
  spots: { wasser: spot([0, 0.75, 0.05], 0, 'stehen', 'steht im Wasser der Schüssel (Füße unter Wasser)'), rand: spot([0, 2.72, 1.45], 0, 'stehen', 'auf dem vorderen Rand der Brille'), boden: spot([1.6, 0, 3.4], 0, 'stehen', 'auf dem Boden vor der Toilette') },
  ansichten: { totale: { pos: [0, 5.4, 9.5], blick: [0, 2.4, -1], fov: 46, beschreibung: 'auf die Toilette' }, schuessel: { pos: [0, 5.6, 3.1], blick: [0, 1.7, -0.1], fov: 40, beschreibung: 'von oben in die Schüssel' } },
  baue(ctx, o) {
    const { THREE, bau } = ctx, welt = new THREE.Group(), add = (m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); welt.add(m); return m; };
    const b = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), bau.material('#ffffff', { map: wiederhole(ctx, fliesen(bau, 'boden', o.boden, o.boden2, '#d5dde2', 2), 7, 5), rau: 0.4 })); b.rotation.x = -PI / 2; b.receiveShadow = true; b.name = 'boden'; add(b, 0, 0, 4);
    welt.add(wand(ctx, fliesen(bau, 'wand', o.wandfarbe, o.wandfarbe2, '#ffffff', 4), 40, 22, -5.2, [6, 3.3])); add(bau.kiste(40, 0.5, 0.2, '#ffffff', { rau: 0.5 }), 0, 0.25, -5.1); add(bau.kiste(40, 0.4, 0.16, '#ffd166', { rau: 0.5 }), 0, 9.2, -5.12);
    const mp = new THREE.MeshStandardMaterial({ color: '#fbfcfd', roughness: 0.22, side: THREE.DoubleSide }), lathe = (pts, sx, sz) => { const m = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 44), mp); m.scale.set(sx, 1, sz); m.castShadow = m.receiveShadow = true; return m; };
    // Schüssel (außen + innen), Fuß, Brille, Deckel, Spülkasten
    add(lathe([[0.62, 0], [0.7, 0.1], [0.66, 0.8], [0.95, 1.6], [1.34, 2.35], [1.36, 2.55], [1.2, 2.58], [1.02, 2.5], [0.98, 2.1], [0.86, 1.4], [0.6, 0.9], [0.3, 0.7], [0, 0.66]], 1.02, 1.28)); add(bau.kiste(1.5, 2.2, 1.6, '#fbfcfd', { rund: 0.25, rau: 0.25 }), 0, 1.1, -1.7);
    const br = bau.torus(1.19, 0.17, '#ffffff', { rau: 0.25 }); br.rotation.x = PI / 2; br.scale.set(1.02, 1.28, 0.62); add(br, 0, 2.66, 0);
    if (o.deckel) { const d = bau.zylinder(1.34, 1.34, 0.14, '#ffffff', { segmente: 40, rau: 0.25 }); d.rotation.x = PI / 2 - 0.12; d.scale.set(1.02, 1, 1.2); add(d, 0, 4.3, -1.75); }
    add(bau.kiste(3.3, 2.7, 1.3, '#fbfcfd', { rund: 0.18, rau: 0.25 }), 0, 4.4, -2.75); add(bau.kiste(3.5, 0.28, 1.5, '#ffffff', { rund: 0.1, rau: 0.25 }), 0, 5.85, -2.75); const kn = bau.zylinder(0.28, 0.28, 0.12, '#c8ced8', { segmente: 24, metall: 0.7, rau: 0.25 }); add(kn, 0, 6.02, -2.75);
    const w = new THREE.Mesh(new THREE.CircleGeometry(0.93, 48), new THREE.MeshStandardMaterial({ color: o.wasser, transparent: true, opacity: 0.72, roughness: 0.08, emissive: new THREE.Color(o.wasser), emissiveIntensity: 0.18 })); w.rotation.x = -PI / 2; w.scale.set(1.0, 1.27, 1); add(w, 0, 1.5, 0); w.receiveShadow = true;
    // Papierrolle mit Halter, Fenster, Matte, Klobürste
    const ro = new THREE.Group(); const r = bau.zylinder(0.95, 0.95, 1.5, '#fffdf8', { segmente: 34, rau: 1 }); r.rotation.z = PI / 2; ro.add(r); const ke = bau.zylinder(0.32, 0.32, 1.52, '#c9a06b', { segmente: 24, rau: 0.9 }); ke.rotation.z = PI / 2; ro.add(ke); const bl = bau.kiste(1.48, 1.7, 0.03, '#fffdf8', { rau: 1 }); bl.position.set(0, -0.9, 0.95); ro.add(bl); const st = bau.zylinder(0.09, 0.09, 2.1, '#c8ced8', { segmente: 12, metall: 0.7, rau: 0.3 }); st.rotation.z = PI / 2; ro.add(st); for (const s of [-1, 1]) { const h = bau.kiste(0.16, 0.3, 1.3, '#c8ced8', { rund: 0.05, metall: 0.6, rau: 0.3 }); h.position.set(s * 1.0, 0, -0.55); ro.add(h); } add(ro, 3.5, 5.0, -4.0);
    lichtFenster(ctx, welt, -5.6, 8.4, -5.05, 4.2, 4.6); const ma = bau.kiste(6.6, 0.16, 3.6, '#ff8fab', { rund: 0.07, rau: 1 }); add(ma, 0, 0.08, 4.4); for (const s of [-1, 1]) add(bau.kiste(6.6, 0.18, 0.3, '#ffffff', { rund: 0.05, rau: 1 }), 0, 0.09, 4.4 + s * 1.4);
    add(bau.zylinder(0.55, 0.62, 1.6, '#ffffff', { segmente: 24, rau: 0.4 }), -2.7, 0.8, -3.4); add(bau.zylinder(0.08, 0.08, 2.6, '#c8ced8', { segmente: 10, metall: 0.6, rau: 0.3 }), -2.7, 2.6, -3.4);
    const de = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), new THREE.MeshBasicMaterial({ color: '#4f97a6' })); de.rotation.x = PI / 2; add(de, 0, 21, 4); const lp = new THREE.Mesh(new THREE.CircleGeometry(2.2, 32), new THREE.MeshBasicMaterial({ color: '#d9c98f' })); lp.rotation.x = PI / 2; add(lp, -4, 20.9, 5);
    punktlicht(ctx, welt, [4.5, 9.5, 6], { farbe: '#fff1d6', basis: 6, weite: 18, abfall: 1.1 }); return welt;
  },
});

registriereOrt({
  name: 'lebens_tisch', aliase: ['giant_table'], art: 'innen', standard_licht: 'innen_gemuetlich', schatten_radius: 8, sonne_drehung: 0,
  beschreibung: 'Tischplatte aus Sicht eines Handys (y = 0, x −8…8, z −3…4.5), dahinter Platz für den Riesen „lebens_du“ (z ≈ −5, y ≈ −5.2), Wand mit Fenster; je nach „stil“ Küchen- oder Schreibtisch-Sachen in Riesengröße.',
  vorschau: { ansicht: 'totale', spots: ['mitte'] },
  parameter: { stil: { typ: 'wahl', werte: ['schreibtisch', 'kueche', 'leer'], standard: 'schreibtisch', beschreibung: 'was auf dem Tisch steht' }, wandfarbe: F('#ffd9a8', 'Wandfarbe'), holz: F('#c98f55', 'Tischplatte'), fenster: J(true, 'Fenster hinten links') },
  spots: { mitte: spot([0, 0, 0], 0, 'stehen', 'mitten auf dem Tisch'), links: spot([-1.1, 0, 0.1], 15, 'stehen', 'links'), rechts: spot([1.1, 0, 0.1], -15, 'stehen', 'rechts'), kante: spot([0, 0, 4.2], 0, 'stehen', 'an der vorderen Tischkante') },
  ansichten: { totale: { pos: [0, 2.6, 8.4], blick: [0, 1.4, -2], fov: 46, beschreibung: 'über den Tisch' } },
  baue(ctx, o) {
    const { THREE, bau } = ctx, welt = new THREE.Group(), add = (m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); welt.add(m); return m; };
    const holz = bau.kiste(18, 0.5, 7.6, '#ffffff', { rund: 0.12, map: wiederhole(ctx, bau.TEXTUREN.holz(o.holz), 2, 1), rau: 0.55 }); holz.name = 'boden'; add(holz, 0, -0.25, 0.8);
    const w = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), bau.material(o.wandfarbe, { rau: 0.95 })); w.receiveShadow = true; add(w, 0, 6, -10); const bo = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), bau.material('#8a6a4a', { rau: 0.95 })); bo.rotation.x = -PI / 2; add(bo, 0, -7, 0);
    if (o.fenster) lichtFenster(ctx, welt, -5.4, 7.2, -9.8, 6, 7.5);
    if (o.stil === 'schreibtisch') {
      const be = new THREE.Group(); const t = bau.zylinder(0.72, 0.66, 1.7, '#e0503f', { segmente: 34, rau: 0.35 }); t.position.y = 0.85; be.add(t); const kf = bau.zylinder(0.64, 0.64, 0.04, '#5a3420', { segmente: 30, rau: 0.4 }); kf.position.y = 1.7; be.add(kf); const hk = bau.torus(0.42, 0.11, '#e0503f', { rau: 0.35 }); hk.position.set(0.85, 0.85, 0); hk.scale.y = 1.2; be.add(hk); add(be, 3.3, 0, -1.5);
      const f = ['#3f7fd0', '#f2b134', '#5aa469']; for (let i = 0; i < 3; i++) { const bu = bau.kiste(2.9 - i * 0.25, 0.42, 2.0, f[i], { rund: 0.05, rau: 0.7 }); bu.rotation.y = (i - 1) * 0.12; add(bu, -3.6, 0.21 + i * 0.42, -1.3); const se = bau.kiste(2.78 - i * 0.25, 0.32, 1.98, '#fffaf0', { rau: 1 }); se.rotation.y = (i - 1) * 0.12; add(se, -3.56, 0.21 + i * 0.42, -1.25); }
      const to = bau.zylinder(0.6, 0.45, 0.95, '#d97b4a', { segmente: 26, rau: 0.8 }); add(to, -3.5, 1.75, -1.5); for (let i = 0; i < 9; i++) { const bl = bau.kiste(0.34, 1.5, 0.06, i % 2 ? '#4fae5a' : '#3f9850', { rund: 0.03, rau: 0.8 }); bl.rotation.set(Math.sin(i * 0.7) * 0.6, 0, Math.cos(i * 0.7) * 0.6); add(bl, -3.5 - Math.cos(i * 0.7) * 0.45, 2.75, -1.5 + Math.sin(i * 0.7) * 0.4); }
    } else if (o.stil === 'kueche') {
      const gl = (x, z, h, f, d) => { const q = new THREE.Group(), g = bau.zylinder(0.62, 0.62, h, '#dff2ff', { segmente: 30, rau: 0.1, deckkraft: 0.35 }); g.position.y = h / 2; q.add(g); const i = bau.zylinder(0.56, 0.56, h * 0.7, f, { segmente: 28, rau: 0.9 }); i.position.y = h * 0.36; q.add(i); const de = bau.zylinder(0.66, 0.66, 0.24, d, { segmente: 30, rau: 0.5 }); de.position.y = h + 0.1; q.add(de); add(q, x, 0, z); }; gl(-3.7, -1.5, 2.2, '#e9c46a', '#c0673f'); gl(-2.3, -2.0, 1.6, '#c7683f', '#c0673f'); gl(3.6, -1.7, 2.0, '#8fb573', '#c0673f');
      const br = bau.kiste(2.4, 3.2, 0.18, '#b97f45', { rund: 0.09, rau: 0.8 }); br.rotation.x = -0.12; add(br, 2.2, 1.55, -2.6);
    }
    punktlicht(ctx, welt, [0, 7.5, 4.0], { farbe: '#fff0d0', basis: 5, weite: 20, abfall: 1.1 }); return welt;
  },
});

registriereOrt({
  name: 'lebens_boden', aliase: ['giant_floor'], art: 'innen', standard_licht: 'innen_gemuetlich', schatten_radius: 9, sonne_drehung: 0,
  beschreibung: 'Schulflur aus Sicht eines Schuhs (etwa 5-mal so groß wie echt): glänzende Bodenfliesen, riesige Spinde mit Lüftungsschlitzen, Sockelleiste, Licht von der Tür rechts.',
  vorschau: { ansicht: 'totale', spots: ['mitte'] },
  parameter: { spinde: F('#3f7fd0', 'Spinde'), spinde2: F('#f2b134', 'jeder dritte Spind'), boden: F('#eadfc8', 'Fliesen'), boden2: F('#d8c7a3', 'zweite Fliesenfarbe') },
  spots: { mitte: spot([0, 0, 0], 0, 'stehen', 'mitten auf dem Boden'), links: spot([-1.1, 0, 0.1], 10, 'stehen', 'links'), rechts: spot([1.1, 0, 0.1], -10, 'stehen', 'rechts') },
  ansichten: { totale: { pos: [0, 2.0, 7.5], blick: [0, 1.2, -1], fov: 46, beschreibung: 'über den Boden' } },
  baue(ctx, o) {
    const { THREE, bau } = ctx, welt = new THREE.Group(), add = (m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); welt.add(m); return m; };
    const b = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), bau.material('#ffffff', { map: wiederhole(ctx, fliesen(bau, 'flur', o.boden, o.boden2, '#c9b893', 2), 12, 8), rau: 0.32 })); b.rotation.x = -PI / 2; b.receiveShadow = true; b.name = 'boden'; add(b, 0, 0, 4);
    add(bau.kiste(60, 1.0, 0.7, '#6b4a34', { rau: 0.7 }), 0, 0.5, -5.2); for (let i = -7; i <= 7; i++) { const f = (i + 21) % 3 === 0 ? o.spinde2 : o.spinde, x = i * 3.15; add(bau.kiste(3.0, 14, 0.5, f, { rund: 0.1, rau: 0.45, metall: 0.15 }), x, 8.0, -5.2); for (let j = 0; j < 4; j++) add(bau.kiste(1.7, 0.12, 0.06, '#23252e', { rau: 0.8 }), x, 2.2 + j * 0.42, -4.93); add(bau.kiste(0.22, 1.1, 0.24, '#d7dde6', { rund: 0.06, metall: 0.6, rau: 0.3 }), x + 1.05, 6.4, -4.86); }
    punktlicht(ctx, welt, [2.5, 6.5, 4.5], { farbe: '#fff3da', basis: 5, weite: 20, abfall: 1.1 }); return welt;
  },
});
