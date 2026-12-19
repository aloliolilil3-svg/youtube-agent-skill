// Dinge der Bibliothek: Essen, Spielzeug, Schule, Freizeit, Fahrzeuge, Draußen-Möbel.
// Jede Funktion: (ctx, o) → THREE.Group, Ursprung unten Mitte, Vorderseite +Z, Meter.
// Fahrzeuge legen ihre Räder in g.userData.raeder (Drehachse x) und den Radius in
// g.userData.rad_radius ab – der Effekt „bewegen“ dreht sie beim Fahren.
// Öffnende Teile: g.userData.oeffnen(k), k = 0 … 1 (siehe moebel.js).
// Registriert nichts, kein DOM beim Import.

import { GRAD, TX, ton, instanzen, boxGeo, leuchtMaterial, keineVerdeckung } from './teile.js';

const G = (ctx) => new ctx.THREE.Group();

/** Leinwand-Textur mit eigener Zeichnung (gecacht über den Schlüssel). */
function bild(ctx, key, b, h, fn) { return ctx.bau.canvasTextur(`bib|${key}`, b, h, fn); }

// ---------------------------------------------------------------- Essen
export function pizza(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const r = o.radius ?? 0.2;
  g.add(bau.zylinder(r, r, 0.03, '#e2a95c', { segmente: 28, pos: [0, 0.015, 0], rau: 0.9 }));
  g.add(bau.zylinder(r * 0.88, r * 0.88, 0.012, '#d9452b', { segmente: 28, pos: [0, 0.035, 0], rau: 0.7, schatten: false }));
  const kaese = bild(ctx, 'kaese', 256, 256, (x, b, h, rr) => { x.fillStyle = '#ffd86b'; x.beginPath(); x.arc(128, 128, 120, 0, 7); x.fill(); for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(255,${200 + rr() * 50},120,0.8)`; x.beginPath(); x.arc(rr() * 256, rr() * 256, 6 + rr() * 14, 0, 7); x.fill(); } });
  const k = new THREE.Mesh(new THREE.CircleGeometry(r * 0.84, 28), new THREE.MeshStandardMaterial({ map: kaese, roughness: 0.6, transparent: true, alphaTest: 0.5 }));
  k.rotation.x = -Math.PI / 2; k.position.y = 0.043; g.add(k);
  const rnd = ctx.zufall;
  const liste = [];
  for (let i = 0; i < (o.belag === 'margherita' ? 0 : 9); i++) { const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * r * 0.7; liste.push({ pos: [Math.cos(a) * d, 0.047, Math.sin(a) * d], farbe: '#b8322a' }); }
  if (liste.length) g.add(instanzen(ctx, new THREE.CylinderGeometry(0.032, 0.032, 0.008, 14), bau.material('#b8322a', { rau: 0.6 }), liste, { schatten: false }));
  for (let i = 0; i < 4; i++) { const l = bau.kiste(r * 1.9, 0.004, 0.006, '#b3753a', { pos: [0, 0.05, 0], schatten: false }); l.rotation.y = (i * Math.PI) / 4; g.add(l); }
  return g;
}

/** Eistüte mit 1–3 Kugeln. */
export function eistuete(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const t = bau.zylinder(0.055, 0.005, 0.18, '#d9a05b', { segmente: 12, pos: [0, 0.09, 0], rau: 0.9 });
  g.add(t);
  const farben = o.farben || ['#f6a5c0', '#fff3c4', '#8b5a3c'];
  const n = Math.max(1, Math.min(3, o.kugeln ?? 2));
  for (let i = 0; i < n; i++) { const k = bau.kugel(0.062, farben[i % farben.length], { ikosaeder: false, rau: 0.6 }); k.position.set(0, 0.2 + i * 0.085, 0); g.add(k); }
  if (o.waffel !== false) { const w = bau.kiste(0.025, 0.08, 0.04, '#e8b878', { pos: [0.03, 0.2 + n * 0.085, 0], rau: 0.9 }); w.rotation.z = -0.4; g.add(w); }
  return g;
}

/** Pausenbrot (Sandwich). */
export function pausenbrot(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  g.add(bau.klotz(0.16, 0.025, 0.15, '#e6b878', [0, 0, 0], { rund: 0.01, rau: 0.95 }));
  g.add(bau.klotz(0.17, 0.012, 0.16, '#6cc24a', [0, 0.025, 0], { rau: 0.7 }));
  g.add(bau.klotz(0.15, 0.01, 0.14, '#ffd23f', [0.01, 0.037, 0.005], { rau: 0.6 }));
  g.add(bau.klotz(0.14, 0.012, 0.13, '#f29b9b', [-0.005, 0.047, 0], { rau: 0.6 }));
  g.add(bau.klotz(0.16, 0.025, 0.15, '#e6b878', [0, 0.059, 0], { rund: 0.01, rau: 0.95 }));
  return g;
}

/** Glas mit bunten Bonbons. */
export function bonbonglas(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const r = o.radius ?? 0.12, h = o.hoehe ?? 0.3;
  const rnd = ctx.zufall;
  const liste = [];
  const farben = o.farben || ['#e0403a', '#f7cf2d', '#46a83a', '#2f6fdb', '#f6a5c0', '#ff8a1f', '#8a4fd6'];
  for (let i = 0; i < 26; i++) { const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * (r - 0.03); liste.push({ pos: [Math.cos(a) * d, 0.04 + rnd() * h * 0.75, Math.sin(a) * d], s: 0.028, farbe: farben[i % farben.length] }); }
  g.add(instanzen(ctx, new THREE.IcosahedronGeometry(1, 1), bau.material('#ffffff', { rau: 0.25, flach: true }), liste, { schatten: false, farben: true }));
  const glas = new THREE.MeshStandardMaterial({ color: 0xe8f6ff, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.3, depthWrite: false });
  const k = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 24, 1, true), glas); k.position.y = h / 2; g.add(k);
  g.add(bau.zylinder(r * 0.8, r * 0.8, 0.04, o.deckel || '#e0403a', { pos: [0, h + 0.02, 0], segmente: 20, rau: 0.4 }));
  g.add(bau.zylinder(r, r, 0.012, '#e8f6ff', { pos: [0, 0.006, 0], segmente: 24, material: glas }));
  return g;
}

/** Riesenlutscher mit Spirale. */
export function lutscher(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const f1 = o.farbe || '#e9489e', f2 = o.farbe2 || '#ffffff';
  const tex = bild(ctx, `lutscher|${f1}|${f2}`, 256, 256, (x) => {
    x.fillStyle = f2; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill();
    x.strokeStyle = f1; x.lineWidth = 22; x.beginPath();
    for (let a = 0; a < Math.PI * 8; a += 0.05) { const rr = 4 + a * 4.6; const px = 128 + Math.cos(a) * rr, py = 128 + Math.sin(a) * rr; if (a === 0) x.moveTo(px, py); else x.lineTo(px, py); }
    x.stroke();
  });
  g.add(bau.zylinder(0.008, 0.008, 0.3, '#fffdf5', { pos: [0, 0.15, 0], segmente: 8 }));
  const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.25 });
  const s = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 28), [bau.material(f1, { rau: 0.3 }), m, m]);
  s.rotation.x = Math.PI / 2; s.position.y = 0.4; g.add(s);
  return g;
}

export function donut(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const d = bau.torus(0.06, 0.035, '#d9a05b', { rau: 0.9 }); d.rotation.x = Math.PI / 2; d.position.y = 0.035; g.add(d);
  const gl = bau.torus(0.06, 0.033, o.farbe || '#f6a5c0', { rau: 0.4 }); gl.rotation.x = Math.PI / 2; gl.position.y = 0.045; gl.scale.set(1, 1, 0.7); g.add(gl);
  return g;
}

export function apfel(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const a = bau.kugel(0.05, o.farbe || '#d9342b', { ikosaeder: false, rau: 0.35 }); a.position.y = 0.05; a.scale.set(1, 0.92, 1); g.add(a);
  g.add(bau.zylinder(0.004, 0.004, 0.03, '#5a3920', { pos: [0, 0.105, 0], segmente: 6 }));
  const b = bau.kiste(0.03, 0.004, 0.018, '#46a83a', { pos: [0.015, 0.11, 0] }); b.rotation.z = 0.4; g.add(b);
  return g;
}

/** Glas Limonade mit Strohhalm. */
export function getraenk(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#ffd23f';
  g.add(bau.zylinder(0.035, 0.035, 0.11, f, { pos: [0, 0.055, 0], segmente: 16, rau: 0.3, leuchten: 0.15 }));
  const glas = new THREE.MeshStandardMaterial({ color: 0xeef8ff, roughness: 0.05, transparent: true, opacity: 0.28, depthWrite: false });
  const k = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.038, 0.14, 18, 1, true), glas); k.position.y = 0.07; g.add(k);
  const h = bau.zylinder(0.005, 0.005, 0.2, '#e0403a', { pos: [0.01, 0.15, 0], segmente: 6 }); h.rotation.z = -0.2; g.add(h);
  return g;
}

// ---------------------------------------------------------------- Schule, Spiel, Freizeit
export function fussball(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const r = o.radius ?? 0.11;
  const k = bau.kugel(r, '#ffffff', { ikosaeder: false, rau: 0.45 }); k.position.y = r; g.add(k);
  const phi = (1 + Math.sqrt(5)) / 2;
  const ecken = [[-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0], [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi], [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]];
  const geo = new THREE.CircleGeometry(r * 0.36, 5);
  const m = new THREE.InstancedMesh(geo, bau.material('#1d1d22', { rau: 0.5 }), 12);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1);
  ecken.forEach((e, i) => { const n = new THREE.Vector3(...e).normalize(); Q.setFromUnitVectors(Z, n); M.compose(n.clone().multiplyScalar(r * 1.004), Q, new THREE.Vector3(1, 1, 1)); m.setMatrixAt(i, M); });
  m.position.y = r; m.castShadow = false; g.add(m);
  return g;
}

/** Wasserball (bunte Segmente). */
export function wasserball(ctx, o = {}) {
  const { THREE } = ctx;
  const g = G(ctx);
  const r = o.radius ?? 0.25;
  const tex = bild(ctx, 'wasserball', 512, 256, (x, b, h) => { const f = ['#e0403a', '#ffffff', '#2f6fdb', '#ffffff', '#f7cf2d', '#ffffff']; for (let i = 0; i < 6; i++) { x.fillStyle = f[i]; x.fillRect((i * b) / 6, 0, b / 6 + 1, h); } x.fillStyle = '#ffffff'; x.fillRect(0, 0, b, 14); x.fillRect(0, h - 14, b, 14); });
  const k = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.25 }));
  k.position.y = r; g.add(k);
  return g;
}

export function rucksack(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#e0403a';
  g.add(bau.klotz(0.36, 0.44, 0.18, f, [0, 0, 0], { rund: 0.07, rau: 0.85 }));
  g.add(bau.klotz(0.28, 0.18, 0.08, ton(f, -0.15), [0, 0.06, 0.1], { rund: 0.04, rau: 0.85 }));
  g.add(bau.klotz(0.26, 0.012, 0.012, '#f7cf2d', [0, 0.2, 0.145], { rau: 0.5, schatten: false }));
  for (const s of [-1, 1]) g.add(bau.klotz(0.05, 0.38, 0.03, ton(f, -0.3), [s * 0.1, 0.04, -0.1], { rau: 0.85 }));
  const griff = bau.torus(0.04, 0.01, ton(f, -0.3), { rau: 0.8 }); griff.position.set(0, 0.45, -0.02); g.add(griff);
  return g;
}

/** Buch (zu oder aufgeschlagen). */
export function buch(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#2f6fdb';
  if (o.offen) {
    for (const s of [-1, 1]) {
      const h = G(ctx);
      h.add(bau.klotz(0.16, 0.012, 0.23, f, [s * 0.08, 0, 0], { rau: 0.7 }));
      h.add(bau.klotz(0.15, 0.02, 0.22, '#fbf8f1', [s * 0.078, 0.012, 0], { rau: 0.9 }));
      h.rotation.z = -s * 0.12; g.add(h);
    }
    return g;
  }
  g.add(bau.klotz(0.17, 0.04, 0.24, f, [0, 0, 0], { rund: 0.006, rau: 0.7 }));
  g.add(bau.klotz(0.16, 0.032, 0.232, '#fbf8f1', [0.006, 0.004, 0], { rau: 0.9, schatten: false }));
  g.add(bau.klotz(0.02, 0.041, 0.24, ton(f, -0.25), [-0.08, 0, 0], { rau: 0.7, schatten: false }));
  return g;
}

/** Schulheft mit Etikett. */
export function heft(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#f7cf2d';
  g.add(bau.klotz(0.21, 0.008, 0.29, f, [0, 0, 0], { rau: 0.8 }));
  g.add(bau.klotz(0.12, 0.001, 0.06, '#ffffff', [0, 0.008, 0.06], { rau: 0.9, schatten: false }));
  for (let i = 0; i < 3; i++) g.add(bau.klotz(0.09, 0.0012, 0.004, '#8c8f96', [0, 0.0085, 0.045 + i * 0.012], { schatten: false }));
  return g;
}

/** Bleistift (stehend: Spitze oben). */
export function stift(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#f7cf2d', l = o.laenge ?? 0.19;
  g.add(bau.zylinder(0.0075, 0.0075, 0.018, '#f6a5c0', { pos: [0, 0.009, 0], segmente: 8 }));
  g.add(bau.zylinder(0.008, 0.008, 0.014, '#c8ccd4', { pos: [0, 0.025, 0], segmente: 8, metall: 0.26 }));
  g.add(bau.zylinder(0.0085, 0.0085, l - 0.06, f, { pos: [0, 0.032 + (l - 0.06) / 2, 0], segmente: 6, rau: 0.5 }));
  g.add(bau.zylinder(0.0015, 0.0085, 0.028, '#e8c49a', { pos: [0, l - 0.028 + 0.014, 0], segmente: 6 }));
  g.add(bau.zylinder(0.0005, 0.003, 0.008, '#2f3238', { pos: [0, l + 0.004, 0], segmente: 6 }));
  return g;
}

/** Schmetterlingsnetz (Stiel nach unten, Netz oben). */
export function schmetterlingsnetz(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  g.add(bau.zylinder(0.012, 0.012, 1.0, o.stiel || '#b9834f', { pos: [0, 0.5, 0], segmente: 8 }));
  const ring = bau.torus(0.17, 0.008, '#c8ccd4', { metall: 0.26, rau: 0.3 }); ring.position.set(0, 1.17, 0); g.add(ring);
  const netz = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.42, 16, 1, true), new THREE.MeshStandardMaterial({ color: new THREE.Color(o.farbe || '#ffffff'), roughness: 0.9, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }));
  netz.rotation.x = Math.PI / 2; netz.position.set(0, 1.17, -0.21); g.add(netz);
  return g;
}

/** Aufgeschlagene Zeitung mit Schlagzeile. */
export function zeitung(ctx, o = {}) {
  const { THREE } = ctx;
  const g = G(ctx);
  const titel = o.titel || 'TAGESBLATT';
  const tex = bild(ctx, `zeitung2|${titel}`, 1024, 360, (x, b, h, r) => {
    x.fillStyle = '#f4f1e8'; x.fillRect(0, 0, b, h);
    x.fillStyle = '#dcd6c6'; x.fillRect(b / 2 - 2, 0, 4, h);
    // linke Seite (Rückseite): Spalten und eine Anzeige
    for (let c = 0; c < 3; c++) for (let i = 0; i < 30; i++) { x.fillStyle = '#7b7f86'; x.fillRect(24 + c * 160, 24 + i * 10, 140 - r() * 30, 4); }
    x.fillStyle = '#f7cf2d'; x.fillRect(190, 180, 150, 110); x.fillStyle = '#1d1d22'; x.font = '400 30px "Lilita One", sans-serif'; x.textAlign = 'center'; x.fillText('EIS!', 265, 248);
    // rechte Seite (Titelseite)
    const o = b / 2;
    x.fillStyle = '#1d1d22'; x.font = '400 50px "Lilita One", sans-serif'; x.textAlign = 'center'; x.fillText(titel.slice(0, 18), o + b / 4, 60);
    x.fillRect(o + 20, 74, b / 2 - 40, 4);
    x.fillStyle = '#9aa0a8'; x.fillRect(o + 24, 94, 200, 120);
    for (let i = 0; i < 13; i++) { x.fillStyle = '#6b6f76'; x.fillRect(o + 240, 96 + i * 9, 240 - r() * 40, 4); }
    for (let i = 0; i < 12; i++) { x.fillStyle = '#6b6f76'; x.fillRect(o + 24, 232 + i * 9, b / 2 - 50 - r() * 60, 4); }
  });
  const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, side: THREE.DoubleSide });
  for (const s of [-1, 1]) {
    const geo = new THREE.PlaneGeometry(0.3, 0.42);
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, s < 0 ? uv.getX(i) * 0.5 : 0.5 + uv.getX(i) * 0.5);
    const p = new THREE.Mesh(geo, m); p.position.set(s * 0.148, 0.21, 0.02); p.rotation.y = s * -0.18; g.add(p);
  }
  return g;
}

/** Regenschirm (offen) mit Griff unten. */
export function regenschirm(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const f1 = o.farbe || '#e0403a', f2 = o.farbe2 || '#ffffff';
  g.add(bau.zylinder(0.012, 0.012, 0.95, '#2f3238', { pos: [0, 0.5, 0], segmente: 8 }));
  const griff = bau.torus(0.04, 0.012, '#5a3920', { rau: 0.6 }); griff.position.set(0.04, 0.03, 0); griff.scale.set(1, 1, 1); g.add(griff);
  const n = 8;
  for (let i = 0; i < n; i++) {
    const seg = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.28, 3, 1, true, (i / n) * Math.PI * 2, (Math.PI * 2) / n), bau.material(i % 2 ? f2 : f1, { rau: 0.6, seite: 'beide' }));
    seg.position.y = 0.98 + 0.14; g.add(seg);
  }
  return g;
}

/** Luftballon an Schnur (schwingt leicht – animiere). */
export function ballon(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const kopf = G(ctx);
  const b = bau.kugel(0.17, o.farbe || '#e0403a', { ikosaeder: false, rau: 0.2 }); b.scale.set(1, 1.18, 1); b.position.y = 0.2; kopf.add(b);
  kopf.add(bau.zylinder(0.012, 0.025, 0.035, o.farbe || '#e0403a', { pos: [0, 0.0, 0], segmente: 8, rau: 0.3 }));
  const glanz = bau.kugel(0.03, '#ffffff', { ikosaeder: false, leuchten: 0.5, schatten: false }); glanz.position.set(-0.07, 0.29, 0.11); kopf.add(glanz);
  kopf.position.y = o.schnur ?? 1.0;
  g.add(kopf);
  const s = bau.zylinder(0.003, 0.003, o.schnur ?? 1.0, '#f7f7f2', { pos: [0, (o.schnur ?? 1.0) / 2, 0], segmente: 4, schatten: false });
  g.add(s);
  g.userData.kopf = kopf; g.userData.schnur = s; g.userData.phase = (ctx.zufall() * 6.28);
  return g;
}

export function pokal(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#e9b52b';
  const m = bau.material(f, { metall: 0.41, rau: 0.25 });
  g.add(bau.klotz(0.2, 0.08, 0.2, '#5a3920', [0, 0, 0], { rau: 0.6 }));
  const punkte = [[0.0, 0], [0.06, 0], [0.06, 0.02], [0.02, 0.05], [0.02, 0.14], [0.05, 0.17], [0.11, 0.22], [0.12, 0.34], [0.11, 0.35], [0.0, 0.2]].map(([x, y]) => new THREE.Vector2(x, y));
  const k = new THREE.Mesh(new THREE.LatheGeometry(punkte, 24), m); k.position.y = 0.08; k.castShadow = true; g.add(k);
  for (const s of [-1, 1]) { const h = bau.torus(0.05, 0.012, f, { material: m }); h.position.set(s * 0.13, 0.36, 0); h.rotation.y = Math.PI / 2; g.add(h); }
  const stern = bau.kugel(0.03, '#fff3a0', { leuchten: 1.2, detail: 0 }); stern.position.set(0, 0.47, 0); g.add(stern);
  return g;
}

/** Zauberstab mit leuchtendem Stern. */
export function zauberstab(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  g.add(bau.zylinder(0.012, 0.014, 0.36, '#2a1f1a', { pos: [0, 0.18, 0], segmente: 8, rau: 0.4 }));
  g.add(bau.zylinder(0.015, 0.015, 0.05, '#e9b52b', { pos: [0, 0.03, 0], segmente: 8, metall: 0.32, rau: 0.3 }));
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.02 : 0.05; const a = Math.PI / 2 + (i * Math.PI) / 5; if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r); else s.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const st = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.015, bevelEnabled: false }), new THREE.MeshStandardMaterial({ color: new THREE.Color(o.farbe || '#fff3a0'), emissive: new THREE.Color(o.farbe || '#ffd23f'), emissiveIntensity: 1.6, roughness: 0.3 }));
  st.position.set(0, 0.4, -0.0075); g.add(st);
  g.userData.stern = st;
  return g;
}

/** Leuchtkugel (pulsiert – animiere). */
export function leuchtkugel(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#7fd8ff';
  const k = new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 16), new THREE.MeshStandardMaterial({ color: new THREE.Color(f), emissive: new THREE.Color(f), emissiveIntensity: 1.2, roughness: 0.2 }));
  k.position.y = 0.2; g.add(k);
  const s = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(f), transparent: true, opacity: 0.16, depthWrite: false }));
  s.position.y = 0.2; s.userData.keine_verdeckung = true; g.add(s);
  if (o.sockel !== false) { g.add(bau.zylinder(0.07, 0.09, 0.06, '#3a3d44', { pos: [0, 0.03, 0], segmente: 16, metall: 0.2, rau: 0.4 })); }
  if (o.licht !== false) { const l = new THREE.PointLight(f, 0.8, 3, 2); l.position.y = 0.2; g.add(l); g.userData.licht = l; }
  g.userData.kern = k; g.userData.hof = s;
  return g;
}

/** Spielzeug-Roboter (Klötzchen). */
export function roboter(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#9aa7b4', s = o.groesse_m ?? 1;
  const m = { metall: 0.26, rau: 0.35 };
  const add = (b, h, t, fa, p, x = {}) => g.add(bau.klotz(b * s, h * s, t * s, fa, [p[0] * s, p[1] * s, p[2] * s], { ...m, ...x }));
  for (const x of [-0.12, 0.12]) { add(0.14, 0.32, 0.18, ton(f, -0.2), [x, 0, 0]); add(0.18, 0.06, 0.24, '#3a3d44', [x, 0, 0.02]); }
  add(0.46, 0.42, 0.3, f, [0, 0.32, 0], { rund: 0.04 * s });
  add(0.2, 0.12, 0.02, '#2f3238', [0, 0.5, 0.15], {});
  for (const [i, fa] of ['#e0403a', '#f7cf2d', '#46a83a'].entries()) g.add(bau.kugel(0.018 * s, fa, { leuchten: 1.2, detail: 0, pos: [(-0.06 + i * 0.06) * s, 0.56 * s, 0.165 * s], schatten: false }));
  for (const x of [-0.29, 0.29]) add(0.1, 0.34, 0.12, ton(f, -0.1), [x, 0.36, 0], { rund: 0.03 * s });
  add(0.36, 0.28, 0.28, f, [0, 0.76, 0], { rund: 0.05 * s });
  for (const x of [-0.08, 0.08]) g.add(bau.kugel(0.04 * s, '#7fd8ff', { leuchten: 1.8, detail: 1, pos: [x * s, 0.9 * s, 0.145 * s], schatten: false }));
  add(0.14, 0.03, 0.01, '#2f3238', [0, 0.8, 0.142], {});
  g.add(bau.zylinder(0.008 * s, 0.008 * s, 0.14 * s, '#3a3d44', { pos: [0, 1.11 * s, 0], segmente: 6 }));
  g.add(bau.kugel(0.03 * s, '#e0403a', { leuchten: 1.5, detail: 1, pos: [0, 1.19 * s, 0], schatten: false }));
  return g;
}

/** Rakete (aufrecht, Spitze oben). */
export function rakete(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#f2f2ee', f2 = o.farbe2 || '#e0403a';
  const h = o.hoehe ?? 2.6, r = h * 0.14;
  g.add(bau.zylinder(r, r * 0.92, h * 0.62, f, { pos: [0, h * 0.13 + h * 0.31, 0], segmente: 24, rau: 0.35, metall: 0.2 }));
  g.add(bau.zylinder(0.01, r, h * 0.3, f2, { pos: [0, h * 0.75 + h * 0.15, 0], segmente: 24, rau: 0.35 }));
  g.add(bau.zylinder(r * 0.8, r * 0.95, h * 0.13, '#5a5f68', { pos: [0, h * 0.065, 0], segmente: 20, metall: 0.26, rau: 0.35 }));
  for (let i = 0; i < 3; i++) {
    const fl = G(ctx);
    const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(r * 1.1, -h * 0.02); s.lineTo(r * 1.1, h * 0.1); s.lineTo(0, h * 0.3); s.lineTo(0, 0);
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.04 * h / 2.6, bevelEnabled: false }), bau.material(f2, { rau: 0.4 }));
    m.position.set(r * 0.85, h * 0.06, -0.02 * h / 2.6); m.castShadow = true;
    fl.add(m); fl.rotation.y = (i * 2 * Math.PI) / 3; g.add(fl);
  }
  const fenster = bau.torus(r * 0.32, r * 0.08, '#c8ccd4', { metall: 0.32, rau: 0.2 }); fenster.position.set(0, h * 0.55, r * 0.98); g.add(fenster);
  const glas = new THREE.Mesh(new THREE.CircleGeometry(r * 0.32, 20), new THREE.MeshStandardMaterial({ color: 0x7fd8ff, emissive: new THREE.Color('#3a8fd0'), emissiveIntensity: 0.6, roughness: 0.1 }));
  glas.position.set(0, h * 0.55, r * 0.985); g.add(glas);
  if (o.flamme) {
    const fm = new THREE.Mesh(new THREE.ConeGeometry(r * 0.7, h * 0.35, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb347').multiplyScalar(2.2) }));
    fm.rotation.x = Math.PI; fm.position.y = -h * 0.17; fm.userData.keine_verdeckung = true; g.add(fm); g.userData.flamme = fm;
  }
  return g;
}

export function teddy(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#b9834f', s = 1;
  const k = (r, p, fa = f) => { const m = bau.kugel(r * s, fa, { ikosaeder: false, rau: 1 }); m.position.set(...p.map((v) => v * s)); g.add(m); return m; };
  k(0.13, [0, 0.14, 0]).scale.set(1, 1.1, 0.9);
  k(0.1, [0, 0.33, 0.01]);
  k(0.04, [-0.075, 0.41, 0]); k(0.04, [0.075, 0.41, 0]);
  k(0.045, [0, 0.31, 0.085], ton(f, 0.35));
  k(0.015, [0, 0.325, 0.125], '#1d1d22');
  k(0.014, [-0.035, 0.36, 0.088], '#1d1d22'); k(0.014, [0.035, 0.36, 0.088], '#1d1d22');
  for (const x of [-1, 1]) { k(0.05, [x * 0.13, 0.17, 0.03]); k(0.055, [x * 0.07, 0.04, 0.07]); }
  const sch = bau.kiste(0.1, 0.04, 0.03, o.schleife || '#e0403a', { rund: 0.012, pos: [0, 0.245, 0.09] }); g.add(sch);
  return g;
}

/** Pappkarton (zu oder offen – oeffnen klappt die Deckel auf). */
export function karton(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const [b, h, t] = o.masse || [0.5, 0.4, 0.4];
  const mat = bau.material('#ffffff', { map: TX(ctx).karton('#c9a06b'), rau: 0.95 });
  g.add(bau.klotz(b, h, t, '#c9a06b', [0, 0, 0], { material: mat }));
  const klappen = [];
  for (const s of [-1, 1]) {
    const p = G(ctx);
    p.add(bau.klotz(b, 0.012, t / 2, '#c9a06b', [0, 0, -s * t / 4], { material: mat }));
    p.position.set(0, h, s * t / 2); g.add(p); klappen.push([p, s]);
  }
  g.userData.oeffnen = (k) => { for (const [p, s] of klappen) p.rotation.x = -s * k * 2.2; };
  g.userData.oeffnen(o.offen ?? 0);
  return g;
}

/** Holzkiste. */
export function holzkiste(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const s = o.kante ?? 0.6;
  const m = bau.material('#ffffff', { map: bau.TEXTUREN.holz('#b9834f'), rau: 0.8 });
  g.add(bau.klotz(s, s, s, '#b9834f', [0, 0, 0], { material: m }));
  for (const y of [0.04, s - 0.04]) for (const z of [-1, 1]) g.add(bau.klotz(s + 0.02, 0.07, 0.02, '#8a5a33', [0, y - 0.035, z * (s / 2 + 0.01)], { rau: 0.8, schatten: false }));
  for (const z of [-1, 1]) { const d = bau.kiste(s * 1.3, 0.07, 0.02, '#8a5a33', { pos: [0, s / 2, z * (s / 2 + 0.012)], schatten: false }); d.rotation.z = 0.78; g.add(d); }
  return g;
}

/** Koffer mit Griff. */
export function koffer(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#2f6fdb';
  g.add(bau.klotz(0.5, 0.68, 0.24, f, [0, 0.05, 0], { rund: 0.05, rau: 0.4 }));
  for (const x of [-0.12, 0.12]) g.add(bau.klotz(0.012, 0.64, 0.25, ton(f, -0.2), [x, 0.07, 0], { rau: 0.4, schatten: false }));
  const griff = bau.torus(0.06, 0.014, '#2f3238', { rau: 0.5 }); griff.position.set(0, 0.74, 0); g.add(griff);
  for (const x of [-0.2, 0.2]) g.add(bau.zylinder(0.03, 0.03, 0.03, '#1d1d22', { pos: [x, 0.03, -0.08], rot: [0, 0, Math.PI / 2], segmente: 10 }));
  return g;
}

/** Schatztruhe (Deckel öffnet, Gold leuchtet). */
export function schatztruhe(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const b = 0.8, t = 0.5, h = 0.42;
  const holz = bau.material('#ffffff', { map: bau.TEXTUREN.holz('#9a6a3f'), rau: 0.7 });
  g.add(bau.klotz(b, h, t, '#9a6a3f', [0, 0, 0], { material: holz }));
  for (const x of [-0.3, 0.3]) g.add(bau.klotz(0.06, h + 0.01, t + 0.02, '#c8a24a', [x, 0, 0], { metall: 0.32, rau: 0.3 }));
  const gold = new THREE.MeshStandardMaterial({ color: 0xffd34d, emissive: new THREE.Color('#ffb21a'), emissiveIntensity: 0.9, metalness: 0.6, roughness: 0.3 });
  const haufen = new THREE.Mesh(new THREE.SphereGeometry(0.36, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), gold); haufen.scale.set(1, 0.35, 0.6); haufen.position.y = h - 0.03; g.add(haufen);
  const deckel = G(ctx);
  const dg = new THREE.Mesh(new THREE.CylinderGeometry(t / 2, t / 2, b, 20, 1, false, 0, Math.PI), holz); dg.rotation.z = Math.PI / 2; dg.position.set(0, 0, t / 2); dg.castShadow = true; deckel.add(dg);
  for (const x of [-0.3, 0.3]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(t / 2 + 0.01, t / 2 + 0.01, 0.06, 20, 1, false, 0, Math.PI), bau.material('#c8a24a', { metall: 0.32, rau: 0.3 })); r.rotation.z = Math.PI / 2; r.position.set(x, 0, t / 2); deckel.add(r); }
  deckel.position.set(0, h, -t / 2); g.add(deckel);
  const schloss = bau.klotz(0.08, 0.1, 0.03, '#c8a24a', [0, h - 0.12, t / 2], { metall: 0.32, rau: 0.3 }); g.add(schloss);
  g.userData.oeffnen = (k) => { deckel.rotation.x = -k * 1.9; haufen.visible = true; };
  g.userData.oeffnen(o.offen ?? 0);
  return g;
}

/** Laptop (Bildschirm-Mesh in userData.schirm). */
export function laptop(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  g.add(bau.klotz(0.36, 0.018, 0.25, o.farbe || '#c8ccd4', [0, 0, 0], { rund: 0.006, metall: 0.2, rau: 0.3 }));
  g.add(bau.klotz(0.3, 0.002, 0.12, '#3a3d44', [0, 0.018, -0.03], { schatten: false }));
  const d = G(ctx);
  d.add(bau.klotz(0.36, 0.24, 0.012, o.farbe || '#c8ccd4', [0, 0, 0], { rund: 0.006, metall: 0.2, rau: 0.3 }));
  const schirm = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.2), new THREE.MeshStandardMaterial({ color: 0x0b0d12, roughness: 0.2 }));
  schirm.position.set(0, 0.12, 0.0065); d.add(schirm);
  d.position.set(0, 0.018, -0.12); d.rotation.x = -0.25; g.add(d);
  g.userData.schirm = schirm;
  return g;
}

/** Langer Kassenbon mit Summe (Pointe: „Bezahlt hat Papa“). */
export function kassenbon(ctx, o = {}) {
  const { THREE } = ctx;
  const g = G(ctx);
  const summe = o.summe || '999,99 €';
  const tex = bild(ctx, `bon|${summe}`, 256, 1024, (x, b, h, r) => {
    x.fillStyle = '#fbfaf5'; x.fillRect(0, 0, b, h);
    x.fillStyle = '#2b2b30'; x.font = '400 30px "Patrick Hand", sans-serif'; x.textAlign = 'left';
    x.fillText('EIS-PARADIES', 40, 50);
    const sorten = ['Vanille', 'Schoko', 'Erdbeer', 'Pistazie', 'Zitrone', 'Mango', 'Keks', 'Minze'];
    for (let i = 0; i < 24; i++) { x.fillText(`${sorten[i % sorten.length]}`, 24, 100 + i * 34); x.fillText(`${(2 + r() * 8).toFixed(2).replace('.', ',')}`, 170, 100 + i * 34); }
    x.fillRect(20, h - 96, b - 40, 3);
    x.font = '400 40px "Lilita One", sans-serif'; x.fillText('SUMME', 20, h - 50); x.font = '400 34px "Lilita One", sans-serif'; x.textAlign = 'right'; x.fillText(summe, b - 16, h - 14);
  });
  const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide });
  const L = o.laenge ?? 0.9;
  const geo = new THREE.PlaneGeometry(0.09, L, 1, 24);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i); const u = (L / 2 - y) / L; p.setZ(i, u > 0.8 ? Math.pow((u - 0.8) / 0.2, 2) * 0.08 : 0); }
  geo.computeVertexNormals();
  const s = new THREE.Mesh(geo, m); s.position.y = L / 2; g.add(s);
  return g;
}

export function schwimmbrille(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#2ec4b6';
  for (const x of [-0.045, 0.045]) {
    const r = bau.torus(0.03, 0.009, f, { rau: 0.3 }); r.position.set(x, 0.04, 0); g.add(r);
    const l = new THREE.Mesh(new THREE.CircleGeometry(0.03, 16), new THREE.MeshStandardMaterial({ color: 0x9fd8ff, roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.6 }));
    l.position.set(x, 0.04, 0.004); g.add(l);
  }
  g.add(bau.kiste(0.03, 0.008, 0.008, f, { pos: [0, 0.04, 0] }));
  const band = bau.torus(0.1, 0.006, '#1d1d22', { rau: 0.6 }); band.rotation.x = Math.PI / 2; band.position.set(0, 0.04, -0.09); band.scale.set(1.1, 1, 1); g.add(band);
  return g;
}

/** Schwimmring (gestreift). */
export function schwimmring(ctx, o = {}) {
  const { THREE } = ctx;
  const g = G(ctx);
  const tex = bild(ctx, `ring|${o.farbe || '#e0403a'}`, 256, 64, (x, b, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#ffffff' : (o.farbe || '#e0403a'); x.fillRect((i * b) / 8, 0, b / 8 + 1, h); } });
  const r = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.12, 14, 32), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.3 }));
  r.rotation.x = Math.PI / 2; r.position.y = 0.12; r.castShadow = true; g.add(r);
  return g;
}

export function sandeimer(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#f7cf2d';
  g.add(bau.zylinder(0.13, 0.1, 0.2, f, { pos: [0, 0.1, 0], segmente: 18, rau: 0.4 }));
  g.add(bau.zylinder(0.115, 0.115, 0.01, '#e8c27a', { pos: [0, 0.18, 0], segmente: 18, rau: 1, schatten: false }));
  const b = bau.torus(0.13, 0.006, ton(f, -0.2), {}); b.position.y = 0.2; b.scale.set(1, 1.2, 1); g.add(b);
  const sch = G(ctx);
  sch.add(bau.zylinder(0.01, 0.01, 0.26, '#e0403a', { pos: [0, 0.13, 0], segmente: 6 }));
  sch.add(bau.klotz(0.08, 0.1, 0.012, '#e0403a', [0, 0.26, 0]));
  sch.position.set(0.18, 0, 0.05); sch.rotation.z = -0.4; g.add(sch);
  return g;
}

export function sandburg(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const s = '#e2c07a';
  g.add(bau.klotz(0.9, 0.25, 0.7, s, [0, 0, 0], { rau: 1 }));
  for (const [x, z] of [[-0.36, -0.26], [0.36, -0.26], [-0.36, 0.26], [0.36, 0.26]]) { g.add(bau.zylinder(0.11, 0.13, 0.42, s, { pos: [x, 0.21, z], segmente: 10, rau: 1 })); g.add(bau.zylinder(0.01, 0.12, 0.14, ton(s, -0.1), { pos: [x, 0.49, z], segmente: 10, rau: 1 })); }
  g.add(bau.klotz(0.36, 0.42, 0.3, s, [0, 0.25, 0], { rau: 1 }));
  g.add(bau.zylinder(0.004, 0.004, 0.3, '#5a3920', { pos: [0, 0.82, 0], segmente: 4 }));
  g.add(bau.klotz(0.12, 0.08, 0.005, '#e0403a', [0.06, 0.88, 0]));
  return g;
}

/** Ente (gelb), optional mit Schlittschuhen; animiere: schwimmen/kreisen/watscheln. */
export function ente(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const koerper = G(ctx);
  const f = o.farbe || '#f7d23e';
  const k = bau.kugel(0.17, f, { ikosaeder: false, rau: 0.7 }); k.scale.set(0.9, 0.75, 1.25); k.position.y = 0.17; koerper.add(k);
  const sch = bau.kugel(0.06, f, { ikosaeder: false, rau: 0.7 }); sch.position.set(0, 0.24, -0.2); sch.scale.set(1, 0.6, 1.4); sch.rotation.x = 0.6; koerper.add(sch);
  const kopf = bau.kugel(0.105, f, { ikosaeder: false, rau: 0.7 }); kopf.position.set(0, 0.38, 0.13); koerper.add(kopf);
  const schnabel = bau.kiste(0.1, 0.035, 0.1, '#ff8a1f', { rund: 0.015, pos: [0, 0.36, 0.25], rau: 0.5 }); koerper.add(schnabel);
  for (const x of [-1, 1]) { const a = bau.kugel(0.022, '#1d1d22', { ikosaeder: false, rau: 0.2 }); a.position.set(x * 0.055, 0.41, 0.215); koerper.add(a); const gl = bau.kugel(0.007, '#ffffff', { ikosaeder: false, leuchten: 0.6, schatten: false }); gl.position.set(x * 0.06, 0.418, 0.233); koerper.add(gl); }
  for (const x of [-1, 1]) { const fl = bau.kugel(0.08, ton(f, -0.08), { ikosaeder: false, rau: 0.7 }); fl.scale.set(0.35, 0.65, 1.1); fl.position.set(x * 0.15, 0.19, -0.02); koerper.add(fl); }
  const fuesse = [];
  for (const x of [-1, 1]) {
    const fu = G(ctx);
    fu.add(bau.klotz(0.025, 0.06, 0.025, '#ff8a1f', [0, 0, 0]));
    fu.add(bau.klotz(0.08, 0.015, 0.1, '#ff8a1f', [0, -0.005, 0.03]));
    if (o.schlittschuhe) { fu.add(bau.klotz(0.075, 0.04, 0.13, o.schuhfarbe || '#e0403a', [0, -0.03, 0.02], { rund: 0.015 })); fu.add(bau.klotz(0.012, 0.035, 0.18, '#d7dde3', [0, -0.065, 0.02], { metall: 0.44, rau: 0.15 })); }
    fu.position.set(x * 0.07, o.schlittschuhe ? 0.065 : 0.02, 0.02); koerper.add(fu); fuesse.push(fu);
  }
  koerper.position.y = o.schlittschuhe ? 0.06 : 0;
  g.add(koerper);
  g.userData.koerper = koerper; g.userData.fuesse = fuesse; g.userData.kopf = kopf;
  return g;
}

/** Aufzugtüren (zwei Schiebetüren in einem Rahmen; oeffnen schiebt sie auseinander). */
export function aufzugtuer(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const b = o.b ?? 1.1, h = o.h ?? 2.1;
  const stahl = bau.material('#ffffff', { map: TX(ctx).metall(o.farbe || '#b9c0c8'), metall: 0.35, rau: 0.3 });
  g.add(bau.klotz(b + 0.24, 0.12, 0.12, '#8c939b', [0, h, 0], { metall: 0.32, rau: 0.3 }));
  for (const s of [-1, 1]) g.add(bau.klotz(0.12, h, 0.12, '#8c939b', [s * (b / 2 + 0.06), 0, 0], { metall: 0.32, rau: 0.3 }));
  const tueren = [];
  for (const s of [-1, 1]) {
    const t = bau.klotz(b / 2, h - 0.01, 0.04, '#b9c0c8', [0, 0, 0], { material: stahl });
    t.position.set(s * b / 4, (h - 0.01) / 2, 0.03); g.add(t); tueren.push([t, s]);
  }
  g.userData.oeffnen = (k) => { for (const [t, s] of tueren) t.position.x = s * (b / 4 + k * (b / 2 - 0.04)); };
  g.userData.oeffnen(o.offen ?? 0);
  return g;
}

// ---------------------------------------------------------------- Draußen-Möbel
/** Liegestuhl (Holzgestell, gestreifter Stoff); Sitzhöhe ≈ 0.38, Blick nach +Z. */
export function liegestuhl(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const holz = o.holz || '#c08a5a';
  const tex = TX(ctx).streifen(o.farbe || '#2f6fdb', o.farbe2 || '#ffffff', 8, true);
  const stoffMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide });
  // Rückenteil (schräg nach hinten), Sitz, Beine
  for (const x of [-0.29, 0.29]) {
    const r = bau.kiste(0.04, 1.05, 0.04, holz, { pos: [x, 0.55, -0.32], rau: 0.7 }); r.rotation.x = -0.62; g.add(r);
    const v = bau.kiste(0.04, 0.85, 0.04, holz, { pos: [x * 1.06, 0.36, 0.12], rau: 0.7 }); v.rotation.x = 0.55; g.add(v);
  }
  g.add(bau.kiste(0.62, 0.04, 0.04, holz, { pos: [0, 0.98, -0.62], rau: 0.7 }));
  g.add(bau.kiste(0.62, 0.04, 0.04, holz, { pos: [0, 0.36, 0.3], rau: 0.7 }));
  // Stoffbahn als gebogene Fläche (von oben hinten über den Sitz nach vorn)
  const pfad = [[0.98, -0.62], [0.7, -0.45], [0.42, -0.2], [0.33, 0.05], [0.36, 0.3]];
  const geo = new THREE.BufferGeometry();
  const pos = [], uv = [], idx = [];
  pfad.forEach(([y, z], i) => { for (const x of [-0.27, 0.27]) { pos.push(x, y, z); uv.push(x > 0 ? 1 : 0, i / (pfad.length - 1)); } });
  for (let i = 0; i < pfad.length - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals();
  const stoff = new THREE.Mesh(geo, stoffMat); stoff.castShadow = true; stoff.receiveShadow = true; g.add(stoff);
  return g;
}

/** Sonnenschirm (gestreift) mit Ständer. */
export function sonnenschirm(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const f1 = o.farbe || '#e0403a', f2 = o.farbe2 || '#ffffff', r = o.radius ?? 1.2;
  g.add(bau.zylinder(0.25, 0.28, 0.08, '#c8ccd4', { pos: [0, 0.04, 0], segmente: 16, metall: 0.4 }));
  g.add(bau.zylinder(0.025, 0.025, 2.3, '#f7f5ef', { pos: [0, 1.15, 0], segmente: 8 }));
  const n = 10;
  for (let i = 0; i < n; i++) {
    const seg = new THREE.Mesh(new THREE.ConeGeometry(r, 0.45, 3, 1, true, (i / n) * Math.PI * 2, (Math.PI * 2) / n), bau.material(i % 2 ? f2 : f1, { rau: 0.7, seite: 'beide' }));
    seg.position.y = 2.25; seg.castShadow = true; g.add(seg);
  }
  g.add(bau.kugel(0.05, f1, { detail: 1, pos: [0, 2.5, 0] }));
  return g;
}

export function muelltonne(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#3f7a46';
  g.add(bau.klotz(0.6, 0.95, 0.7, f, [0, 0.06, 0], { rund: 0.04, rau: 0.6 }));
  g.add(bau.klotz(0.64, 0.06, 0.74, ton(f, -0.15), [0, 1.0, 0], { rund: 0.02, rau: 0.6 }));
  g.add(bau.klotz(0.3, 0.04, 0.06, '#2f3238', [0, 0.85, -0.36], { rau: 0.6 }));
  for (const x of [-0.24, 0.24]) g.add(bau.zylinder(0.08, 0.08, 0.05, '#1d1d22', { pos: [x, 0.08, -0.32], rot: [0, 0, Math.PI / 2], segmente: 12 }));
  return g;
}

// ---------------------------------------------------------------- Fahrzeuge (vorne = +Z)
function rad(ctx, r, breite) {
  const { bau } = ctx;
  const g = G(ctx);
  const reifen = bau.zylinder(r, r, breite, '#1d1d22', { segmente: 18, rau: 0.85 }); reifen.rotation.z = Math.PI / 2; g.add(reifen);
  const felge = bau.zylinder(r * 0.55, r * 0.55, breite + 0.012, '#c8ccd4', { segmente: 12, metall: 0.26, rau: 0.3 }); felge.rotation.z = Math.PI / 2; g.add(felge);
  const speiche = bau.kiste(breite + 0.02, r * 0.95, r * 0.14, '#8c939b', { metall: 0.2, schatten: false }); g.add(speiche);
  return g;
}

function raeder(ctx, g, liste, r, breite) {
  const rs = [];
  for (const [x, z] of liste) { const w = rad(ctx, r, breite); w.position.set(x, r, z); g.add(w); rs.push(w); }
  g.userData.raeder = rs; g.userData.rad_radius = r;
  return rs;
}

/** Auto (Kleinwagen). */
export function auto(ctx, o = {}) {
  const { bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#d64545';
  g.add(bau.klotz(1.75, 0.75, 3.8, f, [0, 0.32, 0], { rund: 0.18, rau: 0.35, metall: 0.15 }));
  g.add(bau.klotz(1.6, 0.62, 2.1, f, [0, 1.0, -0.25], { rund: 0.16, rau: 0.35, metall: 0.15 }));
  g.add(bau.klotz(1.62, 0.42, 2.12, '#25303f', [0, 1.1, -0.25], { rau: 0.12, metall: 0.3 }));
  for (const s of [-1, 1]) {
    const l = bau.kiste(0.32, 0.16, 0.06, '#fff6d8', { material: leuchtMaterial(ctx, '#fff6d8', { tag: 0.2, nacht: 2.2, leucht: '#fff1c0' }), pos: [s * 0.55, 0.78, 1.91] }); g.add(l);
    g.add(bau.kiste(0.26, 0.12, 0.05, '#ff3b30', { leuchten: 0.6, pos: [s * 0.6, 0.8, -1.91] }));
  }
  g.add(bau.kiste(1.5, 0.1, 0.1, '#c8ccd4', { metall: 0.26, pos: [0, 0.45, 1.93] }));
  raeder(ctx, g, [[-0.8, 1.25], [0.8, 1.25], [-0.8, -1.25], [0.8, -1.25]], 0.36, 0.26);
  return g;
}

/** Stadtbus mit Zielanzeige (Text). */
export function bus(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#f7c600', L = 9.5, B = 2.5, H = 2.9;
  g.add(bau.klotz(B, H - 0.4, L, f, [0, 0.4, 0], { rund: 0.25, rau: 0.4, metall: 0.1 }));
  g.add(bau.klotz(B + 0.02, 0.3, L + 0.02, '#ffffff', [0, 0.45, 0], { rau: 0.4, schatten: false }));
  const glas = bau.material('#25303f', { rau: 0.1, metall: 0.4 });
  for (const s of [-1, 1]) g.add(bau.kiste(0.04, 1.0, L - 1.6, '#25303f', { material: glas, pos: [s * (B / 2 + 0.005), 1.85, -0.4], schatten: false }));
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) g.add(bau.kiste(0.05, 1.0, 0.1, f, { pos: [s * (B / 2 + 0.01), 1.85, -L / 2 + 1.2 + i * 1.4], schatten: false }));
  g.add(bau.kiste(B - 0.3, 1.3, 0.04, '#25303f', { material: glas, pos: [0, 1.75, L / 2 + 0.005], schatten: false }));
  // Türen rechts (−X)
  for (const z of [2.6, -1.2]) g.add(bau.kiste(0.04, 2.1, 1.1, '#2c3a4a', { material: glas, pos: [-B / 2 - 0.01, 1.45, z], schatten: false }));
  const text = o.ziel || 'Linie 3  Schule';
  const tex = ctx.textTextur({ text, farbe: '#ffb000', hintergrund: '#111111', breite: 768, hoehe: 128, polster: 0.08, schrift: 'fredoka', zeilen_max: 1, radius: 0 });
  const anz = new THREE.Mesh(new THREE.PlaneGeometry(B - 0.5, 0.32), new THREE.MeshStandardMaterial({ map: tex, emissive: new THREE.Color('#ffffff'), emissiveMap: tex, emissiveIntensity: 0.8, roughness: 0.4 }));
  anz.position.set(0, H - 0.3, L / 2 + 0.03); g.add(anz);
  for (const s of [-1, 1]) g.add(bau.kiste(0.3, 0.18, 0.06, '#fff6d8', { material: leuchtMaterial(ctx, '#fff6d8', { tag: 0.25, nacht: 2.2, leucht: '#fff1c0' }), pos: [s * 0.85, 0.75, L / 2 + 0.02] }));
  raeder(ctx, g, [[-1.1, 3.2], [1.1, 3.2], [-1.1, -3.0], [1.1, -3.0]], 0.5, 0.36);
  return g;
}

/** Eiswagen: pastellfarbener Lieferwagen mit Riesen-Eistüte auf dem Dach und Verkaufsfenster (rechte Seite, −X). */
export function eiswagen(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#f6a5c0', f2 = o.farbe2 || '#fff6e0', L = 5.0, B = 2.1;
  g.add(bau.klotz(B, 1.0, L, f2, [0, 0.35, 0], { rund: 0.2, rau: 0.4 }));
  g.add(bau.klotz(B, 1.35, 3.4, f, [0, 1.25, -0.75], { rund: 0.18, rau: 0.4 }));
  g.add(bau.klotz(B - 0.1, 0.95, 1.4, f, [0, 1.25, 1.55], { rund: 0.2, rau: 0.4 }));
  g.add(bau.kiste(B - 0.14, 0.62, 0.05, '#25303f', { material: bau.material('#25303f', { rau: 0.1, metall: 0.35 }), pos: [0, 1.75, 2.24], schatten: false }));
  for (const s of [-1, 1]) g.add(bau.kiste(0.04, 0.5, 0.9, '#25303f', { material: bau.material('#25303f', { rau: 0.1, metall: 0.35 }), pos: [s * (B / 2 - 0.03), 1.75, 1.55], schatten: false }));
  // Wellenrand + Punkte
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) g.add(bau.kugel(0.13, i % 2 ? '#9fe8c8' : '#ffffff', { ikosaeder: false, pos: [s * (B / 2 + 0.02), 1.3, -2.3 + i * 0.42], schatten: false }));
  // Verkaufsfenster rechts (−X) mit Markise und Theke
  const innen = leuchtMaterial(ctx, '#fff3d9', { tag: 0.5, nacht: 1.4, leucht: '#ffd9a0' });
  const fen = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.75), innen); fen.position.set(-B / 2 - 0.012, 1.75, -0.8); fen.rotation.y = -Math.PI / 2; g.add(fen);
  g.add(bau.kiste(0.36, 0.06, 2.2, '#ffffff', { pos: [-B / 2 - 0.16, 1.32, -0.8], rau: 0.4 }));
  const mk = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 2.3), new THREE.MeshStandardMaterial({ map: TX(ctx).streifen(f, '#ffffff', 10, false), roughness: 0.8 }));
  mk.position.set(-B / 2 - 0.3, 2.28, -0.8); mk.rotation.z = -0.35; mk.castShadow = true; g.add(mk);
  // Schild über dem Fenster
  const tex = ctx.textTextur({ text: o.text || 'EIS', farbe: '#e9489e', hintergrund: '#ffffff', breite: 512, hoehe: 160, polster: 0.08, schrift: 'lilita', radius: 30 });
  for (const s of [-1, 1]) { const sch = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.5), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 })); sch.position.set(s * (B / 2 + 0.015), 2.6, -1.6); sch.rotation.y = s * Math.PI / 2; g.add(sch); }
  // Eistüte auf dem Dach
  const tuete = bau.zylinder(0.32, 0.03, 0.9, '#d9a05b', { pos: [0, 2.35 + 0.45 + 0.05, -1.2], segmente: 14, rau: 0.9 }); tuete.rotation.x = Math.PI; g.add(tuete);
  g.add(bau.kugel(0.38, '#fff3c4', { ikosaeder: false, pos: [0, 3.3, -1.2], rau: 0.6 }));
  g.add(bau.kugel(0.33, '#f6a5c0', { ikosaeder: false, pos: [0, 3.78, -1.2], rau: 0.6 }));
  g.add(bau.kugel(0.08, '#e0403a', { ikosaeder: false, pos: [0, 4.12, -1.2], rau: 0.3 }));
  for (const s of [-1, 1]) {
    g.add(bau.kiste(0.32, 0.18, 0.06, '#fff6d8', { material: leuchtMaterial(ctx, '#fff6d8', { tag: 0.25, nacht: 2.2, leucht: '#fff1c0' }), pos: [s * 0.65, 0.8, L / 2 + 0.01] }));
  }
  g.add(bau.kiste(B - 0.3, 0.14, 0.1, '#c8ccd4', { metall: 0.26, pos: [0, 0.48, L / 2 + 0.03] }));
  raeder(ctx, g, [[-0.95, 1.6], [0.95, 1.6], [-0.95, -1.6], [0.95, -1.6]], 0.4, 0.3);
  return g;
}

/** Fahrrad. */
export function fahrrad(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = G(ctx);
  const f = o.farbe || '#2ec4b6', r = 0.33;
  const rs = [];
  for (const z of [-0.52, 0.52]) {
    const w = G(ctx);
    const reifen = bau.torus(r, 0.025, '#1d1d22', { rau: 0.8 }); reifen.rotation.y = Math.PI / 2; w.add(reifen);
    for (let i = 0; i < 3; i++) { const sp = bau.kiste(0.008, r * 2, 0.008, '#c8ccd4', { schatten: false }); sp.rotation.x = (i * Math.PI) / 3; w.add(sp); }
    w.position.set(0, r, z); g.add(w); rs.push(w);
  }
  g.userData.raeder = rs; g.userData.rad_radius = r;
  const m = bau.material(f, { rau: 0.35, metall: 0.3 });
  const stab = (a, b, d = 0.028) => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
    const c = new THREE.Mesh(boxGeo(ctx, d, A.distanceTo(B), d), m);
    c.position.copy(A).add(B).multiplyScalar(0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); c.castShadow = true; g.add(c);
  };
  const tret = [0, 0.33, -0.05], sattel = [0, 0.82, -0.2], lenk = [0, 0.86, 0.38];
  stab(tret, sattel); stab(tret, lenk); stab(sattel, [0, 0.78, 0.36]); stab(tret, [0, r, -0.52]); stab(sattel, [0, r, -0.52]); stab(lenk, [0, r, 0.52]);
  g.add(bau.kiste(0.12, 0.05, 0.24, '#1d1d22', { rund: 0.02, pos: [0, 0.86, -0.22] }));
  g.add(bau.zylinder(0.016, 0.016, 0.55, '#2f3238', { pos: [0, 0.95, 0.4], rot: [0, 0, Math.PI / 2], segmente: 8 }));
  const korb = bau.klotz(0.3, 0.18, 0.22, '#c08a5a', [0, 0.75, 0.62], { rau: 0.9 }); g.add(korb);
  return g;
}

export { keineVerdeckung, GRAD };

/** Regionalzug-Wagen (rot-weiß) mit Fenstern, Türen und Drehgestellen; vorne +Z (Führerstand), Länge ≈ 14 m. */
export function zug(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  const f = o.farbe || '#d23b30', L = 14, B = 2.9, H = 3.6;
  g.add(bau.klotz(B, H - 0.9, L, '#f4f4ee', [0, 0.9, 0], { rund: 0.25, rau: 0.4 }));
  g.add(bau.klotz(B + 0.02, 0.6, L + 0.02, f, [0, 0.95, 0], { rau: 0.4, schatten: false }));
  g.add(bau.klotz(B + 0.02, 0.35, L + 0.02, f, [0, H - 0.55, 0], { rau: 0.4, schatten: false }));
  const glas = bau.material('#25303f', { rau: 0.1, metall: 0.3 });
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) g.add(bau.kiste(0.04, 0.95, 1.5, '#25303f', { material: glas, pos: [s * (B / 2 + 0.01), 2.1, -5.2 + i * 1.9], schatten: false }));
    for (const z of [-6.2, 5.3]) g.add(bau.kiste(0.05, 2.0, 1.1, '#3a4656', { material: glas, pos: [s * (B / 2 + 0.012), 1.95, z], schatten: false }));
  }
  g.add(bau.kiste(B - 0.4, 1.2, 0.05, '#25303f', { material: glas, pos: [0, 2.3, L / 2 + 0.02], schatten: false }));
  for (const s of [-1, 1]) g.add(bau.kiste(0.3, 0.2, 0.05, '#fff6d8', { material: leuchtMaterial(ctx, '#fff6d8', { tag: 0.3, nacht: 2.2, leucht: '#fff1c0' }), pos: [s * 0.9, 1.25, L / 2 + 0.03] }));
  const anz = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.3), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: o.ziel || 'RE 7  Klötzchenstadt', farbe: '#ffb000', hintergrund: '#111111', breite: 640, hoehe: 120, polster: 0.08, schrift: 'fredoka', zeilen_max: 1 }), emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.6, roughness: 0.4 }));
  anz.position.set(0, H - 0.25, L / 2 + 0.05); g.add(anz);
  for (const z of [-4.8, 4.8]) { g.add(bau.klotz(B - 0.6, 0.5, 2.6, '#2f3238', [0, 0.35, z], { rau: 0.7 })); }
  raeder(ctx, g, [[-1.0, -5.6], [1.0, -5.6], [-1.0, -4.0], [1.0, -4.0], [-1.0, 4.0], [1.0, 4.0], [-1.0, 5.6], [1.0, 5.6]], 0.45, 0.2);
  return g;
}
