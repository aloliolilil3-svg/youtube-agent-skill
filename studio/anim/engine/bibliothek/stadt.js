// Stadt-Bauteile der Bibliothek: schmale Stadthäuser mit Giebel, Rathaus mit Uhrturm,
// Brunnen, Marktstand, Wimpelkette, Tauben, Café-Tisch. Vorderseite +Z, Ursprung unten Mitte.
// Registriert nichts, kein DOM beim Import.

import { GRAD, TX, ton, instanzen, boxGeo, glasMaterial, leuchtMaterial, keineVerdeckung, wasserMaterial } from './teile.js';
import * as M from './moebel.js';

const G = (ctx) => new ctx.THREE.Group();

/** Schmales Stadthaus (Altstadt) mit Giebel. o: { b, h, t, wand, dach, giebel: 'spitz'|'stufen'|'flach', tuer, laden: Farbe|null } */
export function stadthaus(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const b = o.b ?? 5, h = o.h ?? 8, t = o.t ?? 6;
  const wand = o.wand || '#f4c7a1';
  g.add(bau.klotz(b, h, t, wand, [0, 0, -t / 2], { rau: 0.9 }));
  g.add(bau.klotz(b + 0.06, 0.5, t + 0.06, ton(wand, -0.3), [0, 0, -t / 2], { rau: 0.9 }));
  // Gesims-Bänder
  for (let y = 3.2; y < h - 0.5; y += 2.6) g.add(bau.klotz(b + 0.1, 0.12, 0.12, ton(wand, 0.25), [0, y, 0.0], { rau: 0.8, schatten: false }));
  const dachF = o.dach || '#9e3b2f';
  if (o.giebel === 'flach') g.add(bau.klotz(b + 0.2, 0.4, t + 0.2, ton(wand, -0.15), [0, h, -t / 2], { rau: 0.9 }));
  else {
    const d = bau.dach(t + 0.4, b + 0.3, Math.min(4.5, b * 0.75), dachF, { rau: 0.8 }); d.rotation.y = Math.PI / 2; d.position.set(0, h, -t / 2); g.add(d);
    if (o.giebel === 'stufen') {
      const n = 4, gh = Math.min(4.5, b * 0.75);
      for (let i = 0; i < n; i++) { const w = b * (1 - i / n), y = h + (i * gh) / n; g.add(bau.klotz(w, gh / n + 0.02, 0.35, wand, [0, y, 0.0], { rau: 0.9 })); }
    } else {
      const s = new THREE.Shape(); s.moveTo(-b / 2, 0); s.lineTo(b / 2, 0); s.lineTo(0, Math.min(4.5, b * 0.75)); s.lineTo(-b / 2, 0);
      const gm = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false }), bau.material(wand, { rau: 0.9 })); gm.position.set(0, h, -0.3); gm.castShadow = gm.receiveShadow = true; g.add(gm);
    }
  }
  // Fenster (Reihen), Läden/Tür im Erdgeschoss
  const glas = glasMaterial(ctx, { nacht: 1.5 });
  const rahmen = o.rahmen || '#fbf8f1';
  const n = Math.max(1, Math.round(b / 1.7));
  const fx = [];
  for (let i = 0; i < n; i++) fx.push(-b / 2 + (b / n) * (i + 0.5));
  const glasListe = [], rahmenListe = [];
  for (let y = 4.3; y < h - 0.8; y += 2.6) for (const x of fx) { glasListe.push({ pos: [x, y, 0.012], s: [0.95, 1.35, 1] }); rahmenListe.push({ pos: [x, y, 0.03], s: [1.15, 1.55, 1] }); }
  if (o.giebel !== 'flach') glasListe.push({ pos: [0, h + 1.1, 0.012], s: [0.7, 0.9, 1] });
  const rah = instanzen(ctx, boxGeo(ctx, 1, 1, 0.05), bau.material(rahmen, { rau: 0.6 }), rahmenListe, { schatten: false });
  g.add(rah);
  const gl = instanzen(ctx, new THREE.PlaneGeometry(1, 1), glas, glasListe.map((e) => ({ ...e, pos: [e.pos[0], e.pos[1], e.pos[2] + 0.045] })), { schatten: false });
  g.add(gl);
  if (o.laden) {
    g.add(bau.klotz(b - 0.6, 2.4, 0.08, ton(o.laden, -0.3), [0, 0.5, 0.0], { rau: 0.6 }));
    const sf = new THREE.Mesh(new THREE.PlaneGeometry(b - 1.0, 1.7), glas); sf.position.set(0, 1.55, 0.05); g.add(sf);
    const mk = new THREE.Mesh(new THREE.BoxGeometry(b - 0.4, 0.05, 1.2), new THREE.MeshStandardMaterial({ map: TX(ctx).streifen(o.laden, '#ffffff', 10, true), roughness: 0.8 }));
    mk.position.set(0, 3.0, 0.55); mk.rotation.x = 0.3; mk.castShadow = true; g.add(mk);
  } else {
    g.add(bau.klotz(1.2, 2.3, 0.1, o.tuer || '#5b3a29', [0, 0.5, 0.02], { rau: 0.6 }));
    for (const x of fx.filter((v) => Math.abs(v) > 0.9)) { const f = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.3), glas); f.position.set(x, 1.8, 0.04); g.add(f); g.add(bau.kiste(1.15, 1.5, 0.05, rahmen, { pos: [x, 1.8, 0.02], schatten: false })); }
  }
  return g;
}

/** Rathaus mit Uhrturm, Arkaden und Schild (Textfläche über ctx.textflaeche, Name in o.schild). */
export function rathaus(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const b = 16, h = 10, t = 9;
  const wand = o.wand || '#f1dcb2';
  g.add(bau.klotz(b, h, t, wand, [0, 0, -t / 2], { map: bau.TEXTUREN.ziegel('#d9b98a', [5, 3]), rau: 0.9 }));
  g.add(bau.klotz(b + 0.4, 0.5, t + 0.4, '#b8a17a', [0, h, -t / 2], { rau: 0.9 }));
  const d = bau.dach(b + 0.6, t + 0.6, 3.2, o.dach || '#3e5b7a', { rau: 0.7 }); d.position.set(0, h + 0.5, -t / 2); g.add(d);
  // Arkaden
  for (let i = 0; i < 5; i++) {
    const x = -6 + i * 3;
    g.add(bau.klotz(0.6, 3.4, 0.6, '#e8d3a8', [x - 1.5, 0, 0.3], { rau: 0.8 }));
    const bogen = bau.torus(1.2, 0.18, '#e8d3a8', { rau: 0.8 }); bogen.position.set(x, 3.2, 0.3); bogen.scale.set(1, 0.8, 1); g.add(bogen);
  }
  g.add(bau.klotz(0.6, 3.4, 0.6, '#e8d3a8', [7.5, 0, 0.3], { rau: 0.8 }));
  g.add(bau.klotz(b, 0.5, 1.2, '#e8d3a8', [0, 3.6, 0.3], { rau: 0.8 }));
  const glas = glasMaterial(ctx, { nacht: 1.5 });
  const liste = [];
  for (const y of [5.6, 8.2]) for (let i = 0; i < 6; i++) liste.push({ pos: [-6.25 + i * 2.5, y, 0.06], s: [1.1, 1.6, 1] });
  g.add(instanzen(ctx, new THREE.PlaneGeometry(1, 1), glas, liste, { schatten: false }));
  g.add(instanzen(ctx, boxGeo(ctx, 1, 1, 0.05), bau.material('#fbf8f1', { rau: 0.6 }), liste.map((e) => ({ pos: [e.pos[0], e.pos[1], 0.03], s: [1.3, 1.8, 1] })), { schatten: false }));
  g.add(bau.klotz(2.4, 2.8, 0.12, '#6b4426', [0, 0, -0.1], { rau: 0.6 }));
  // Uhrturm
  const tb = 3.6;
  g.add(bau.klotz(tb, 7, tb, wand, [0, h, -t / 2 + 1], { map: bau.TEXTUREN.ziegel('#d9b98a', [1.5, 2.5]), rau: 0.9 }));
  const spitze = bau.zylinder(0.05, tb * 0.75, 4.5, o.dach || '#3e5b7a', { segmente: 4, pos: [0, h + 7 + 2.25, -t / 2 + 1], rau: 0.6 }); spitze.rotation.y = Math.PI / 4; g.add(spitze);
  const uhr = M.wanduhr(ctx, { uhrzeit: o.uhrzeit || '10:00', farbe: '#e9b52b', radius: 1.2 });
  uhr.position.set(0, h + 3.6, -t / 2 + 1 + tb / 2 + 0.01); g.add(uhr);
  g.add(bau.kugel(0.25, '#e9b52b', { detail: 1, pos: [0, h + 7 + 4.6, -t / 2 + 1], metall: 0.3, rau: 0.3 }));
  // Schild über den Arkaden
  const sf = new THREE.Mesh(new THREE.PlaneGeometry(5, 0.9), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: o.text || 'RATHAUS', farbe: '#e9b52b', hintergrund: '#3e5b7a', breite: 1000, hoehe: 180, polster: 0.08, schrift: 'lilita', radius: 10 }), roughness: 0.6 }));
  sf.position.set(0, 4.4, 0.95); g.add(sf);
  if (ctx.textflaeche && o.schild) ctx.textflaeche(o.schild, sf, { breite: 1000, hoehe: 180, hintergrund: '#3e5b7a', farbe: '#e9b52b', schrift: 'lilita', leer_sichtbar: true });
  return g;
}

/** Brunnen (achteckiges Becken, Säule mit Schale, Wasser). Beckenrand-Sitzhöhe 0.5 m, Radius 2 m. */
export function brunnen(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const stein = o.stein || '#cfc6b4';
  const r = o.radius ?? 2;
  // Beckenrand aus acht Steinbalken (innen offen), Wasser etwas tiefer
  const apo = r * Math.cos(Math.PI / 8), seite = 2 * r * Math.tan(Math.PI / 8);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const b = bau.kiste(seite + 0.12, 0.5, 0.3, stein, { pos: [Math.sin(a) * (apo - 0.15), 0.25, Math.cos(a) * (apo - 0.15)], rau: 0.9 });
    b.rotation.y = a; g.add(b);
  }
  const w = new THREE.Mesh(new THREE.CylinderGeometry(apo - 0.25, apo - 0.25, 0.02, 16), wasserMaterial(ctx, '#4aa8d8', { deckkraft: 1, wiederholen: [1, 1] }));
  w.position.y = 0.38; g.add(w);
  g.add(bau.zylinder(0.3, 0.4, 1.6, stein, { segmente: 8, pos: [0, 1.25, 0], rau: 0.9 }));
  g.add(bau.zylinder(0.9, 0.3, 0.35, stein, { segmente: 12, pos: [0, 2.1, 0], rau: 0.9 }));
  const w2 = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.02, 12), wasserMaterial(ctx, '#4aa8d8', { deckkraft: 1, wiederholen: [1, 1] })); w2.position.y = 2.27; g.add(w2);
  g.add(bau.zylinder(0.12, 0.16, 0.6, stein, { segmente: 8, pos: [0, 2.55, 0], rau: 0.9 }));
  g.add(bau.kugel(0.25, '#e9b52b', { detail: 1, pos: [0, 3.0, 0], metall: 0.3, rau: 0.35 }));
  // Wasserstrahlen (glänzend, halbdurchsichtig)
  const strahl = new THREE.MeshStandardMaterial({ color: 0xcdeeff, emissive: new THREE.Color('#9fd8ff'), emissiveIntensity: 0.35, roughness: 0.1, transparent: true, opacity: 0.6, depthWrite: false });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const k = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 1.4, 6), strahl);
    k.position.set(Math.cos(a) * 1.05, 1.5, Math.sin(a) * 1.05); k.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5);
    k.userData.keine_verdeckung = true; g.add(k);
  }
  return g;
}

/** Marktstand mit gestreifter Markise, Kisten voller Ware. o: { farbe, ware: 'obst'|'blumen'|'gemuese' } */
export function marktstand(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#2e8b57';
  const holz = bau.material('#ffffff', { map: bau.TEXTUREN.holz('#b9834f'), rau: 0.8 });
  g.add(bau.klotz(2.6, 0.9, 1.1, '#b9834f', [0, 0, 0], { material: holz }));
  for (const [x, z] of [[-1.25, -0.5], [1.25, -0.5], [-1.25, 0.5], [1.25, 0.5]]) g.add(bau.klotz(0.08, 2.5, 0.08, '#8a5a33', [x, 0, z], { rau: 0.8 }));
  const mk = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.06, 1.6), new THREE.MeshStandardMaterial({ map: TX(ctx).streifen(f, '#ffffff', 12, true), roughness: 0.8 }));
  mk.position.set(0, 2.55, 0.15); mk.rotation.x = 0.18; mk.castShadow = true; g.add(mk);
  for (let i = 0; i < 9; i++) { const z = bau.kiste(0.32, 0.2, 0.04, i % 2 ? '#ffffff' : f, { pos: [-1.3 + i * 0.325, 2.42, 0.95], schatten: false }); g.add(z); }
  const farben = o.ware === 'blumen' ? ['#ff6b8b', '#ffd23f', '#c77dff', '#ff8a1f', '#ffffff'] : o.ware === 'gemuese' ? ['#46a83a', '#ff8a1f', '#e0403a', '#8fd35a', '#f7cf2d'] : ['#d9342b', '#ff8a1f', '#f7cf2d', '#46a83a', '#8a4fd6'];
  const fr = [];
  for (let k = 0; k < 4; k++) {
    const x = -0.95 + k * 0.63;
    g.add(bau.klotz(0.56, 0.14, 0.5, '#c08a5a', [x, 0.9, 0.18], { rau: 0.9 }));
    for (let j = 0; j < 9; j++) fr.push({ pos: [x - 0.17 + (j % 3) * 0.17, 1.08 + (j > 5 ? 0.04 : 0), 0.04 + Math.floor(j / 3) * 0.14], s: 0.075, farbe: farben[k % farben.length] });
  }
  g.add(instanzen(ctx, new THREE.IcosahedronGeometry(1, 1), bau.material('#ffffff', { rau: 0.5 }), fr, { schatten: false, farben: true }));
  if (o.schild !== false) {
    const sf = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.45), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: o.text || 'FRISCH!', farbe: '#2b1d14', hintergrund: '#f3e2bd', breite: 560, hoehe: 180, polster: 0.1, schrift: 'hand' }), roughness: 0.85 }));
    sf.position.set(0, 0.55, 0.56); g.add(sf); g.userData.schild = sf;
  }
  return g;
}

/** Wimpelkette zwischen zwei Punkten (durchhängend). */
export function wimpelkette(ctx, a, b, { n = 16, durchhang = 0.8, farben = ['#e0403a', '#f7cf2d', '#2f6fdb', '#46a83a', '#e9489e', '#ff8a1f'] } = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const liste = [];
  const dir = B.clone().sub(A); const yaw = Math.atan2(dir.x, dir.z) / GRAD - 90;
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n; const p = A.clone().lerp(B, u); p.y -= Math.sin(Math.PI * u) * durchhang + 0.18; liste.push({ pos: [p.x, p.y, p.z], rot: [0, yaw, 180], farbe: farben[i % farben.length] }); }
  const geo = new THREE.ConeGeometry(0.22, 0.42, 3); geo.rotateY(Math.PI / 2);
  const m = instanzen(ctx, geo, bau.material('#ffffff', { rau: 0.8, seite: 'beide' }), liste, { schatten: false, farben: true });
  m.userData.keine_verdeckung = true; g.add(m);
  // Schnur in Segmenten
  const seg = 8;
  for (let i = 0; i < seg; i++) {
    const u0 = i / seg, u1 = (i + 1) / seg;
    const p0 = A.clone().lerp(B, u0); p0.y -= Math.sin(Math.PI * u0) * durchhang;
    const p1 = A.clone().lerp(B, u1); p1.y -= Math.sin(Math.PI * u1) * durchhang;
    const s = new THREE.Mesh(boxGeo(ctx, 0.02, p0.distanceTo(p1), 0.02), bau.material('#f7f5ef'));
    s.position.copy(p0).add(p1).multiplyScalar(0.5); s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p1.clone().sub(p0).normalize());
    s.userData.keine_verdeckung = true; g.add(s);
  }
  return g;
}

/** Ein paar Tauben am Boden (Instanzen). */
export function tauben(ctx, punkte) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const koerper = punkte.map(([x, z, r]) => ({ pos: [x, 0.12, z], rot: r, s: [0.11, 0.1, 0.17] }));
  const koepfe = punkte.map(([x, z, r]) => { const a = r * GRAD; return { pos: [x + Math.sin(a) * 0.13, 0.24, z + Math.cos(a) * 0.13], s: 0.065 }; });
  g.add(instanzen(ctx, new THREE.IcosahedronGeometry(1, 1), bau.material('#8f96a3', { rau: 0.8 }), koerper, { schatten: false }));
  g.add(instanzen(ctx, new THREE.IcosahedronGeometry(1, 1), bau.material('#6f7684', { rau: 0.8 }), koepfe, { schatten: false }));
  keineVerdeckung(g);
  return g;
}

/** Café-Tisch rund mit zwei Stühlen und Sonnenschirm. */
export function cafetisch(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  g.add(M.tisch(ctx, { rund: true, b: 0.8, h: 0.74, farbe: '#f2f2ee' }));
  for (const s of [-1, 1]) { const st = M.stuhl(ctx, { farbe: o.farbe || '#2e8b57' }); st.position.set(s * 0.7, 0, 0); st.rotation.y = -s * Math.PI / 2; g.add(st); }
  const tasse = bau.zylinder(0.045, 0.04, 0.09, '#ffffff', { segmente: 12, pos: [0.15, 0.785, 0.1] }); g.add(tasse);
  return g;
}
