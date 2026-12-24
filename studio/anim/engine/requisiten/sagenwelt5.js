// Requisiten für „Monkey King 4“ (093, 23.12.2026): fünf Fingersäulen, Siegelzettel, Lagerfeuer, Flussdrache, Goldreif-Geschenk,
// Kratzspuren. Eigene Entwürfe nach der alten Sage „Journey to the West“.
import { registriereRequisit } from '../registry.js';
import { grundzustand, keineVerdeckung } from '../bibliothek/teile.js';
import { K, wuerfel, PI } from '../bibliothek/sagen.js';
const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung });
const F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const klemm = (x) => Math.max(0, Math.min(1, x)), sanft = (k) => { const x = klemm(k); return x * x * (3 - 2 * x); };

// ---------------------------------------------------------------- fünf Säulen am Ende von allem = Finger
registriereRequisit({
  name: 'fingersaeulen', aliase: ['five_pillars', 'giant_fingers'], groesse: 24,
  beschreibung: 'Fünf riesige Säulen am Ende der Welt, die in Wahrheit die Finger einer Hand sind: drei Glieder mit Rillen, oben runde Kuppen. Mit „oeffnen“ (0 → 1) krümmen sie sich nach vorn (+Z) und schließen sich über der Mitte zur Faust. „schrift“ steht vorn auf der mittleren Säule. Ursprung = Boden in der Mitte.',
  parameter: { farbe: F('#d9a24c', 'Farbe'), rille: F('#8f5f22', 'Farbe der Rillen'), glut: Z(0, 1, 0.12, 'Leuchten'), offen: Z(0, 1, 0, 'Krümmung: 0 = gerade Säulen, 1 = Faust'), schrift: { typ: 'text', max_laenge: 40, standard: '', beschreibung: 'Text auf der mittleren Säule, „|“ = neue Zeile (leer = nichts)' }, schrifthoehe: Z(0, 14, 1.3, 'Höhe der Schriftmitte'), schriftbreite: Z(0.5, 4, 2.4, 'Breite der Schrift') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), m = bau.material(o.farbe, { rau: 0.62, metall: 0.12, leuchten: o.glut, leucht_farbe: '#ffb648' }), mr = bau.material(o.rille, { rau: 0.9 }), mk = bau.material('#f0c67a', { rau: 0.5, leuchten: o.glut * 1.4, leucht_farbe: '#ffd38a' });
    const D = [[-9.2, 0.8, 9.6, 3.0, 7], [-4.9, -1.2, 14.2, 3.1, 3], [0, -2, 16.4, 3.3, 0], [4.9, -1.2, 14.6, 3.1, -3], [9.4, 0.6, 11, 2.8, -7]], ketten = [];
    const kiste = (b, h, t, mat, y) => { const q = new THREE.Mesh(bau.kiste(b, h, t, '#ffffff', { rund: Math.min(b, h, t) * 0.16 }).geometry, mat); q.position.y = y; q.castShadow = q.receiveShadow = true; return q; };
    for (const [x, z, h, b, neig] of D) {
      const wurzel = new THREE.Group(); wurzel.position.set(x, -0.3, z); wurzel.rotation.z = (-neig * PI) / 180 * 0.5; g.add(wurzel);
      let eltern = wurzel; const L = [0.42 * h, 0.32 * h, 0.26 * h], gelenke = [];
      L.forEach((l, i) => {
        const q = new THREE.Group(); if (i) { q.position.y = L[i - 1]; } eltern.add(q); const bb = b * (1 - 0.06 * i);
        q.add(kiste(bb, l * 1.02, bb * 0.94, m, l / 2));
        for (const d of [-0.22, 0, 0.22]) q.add(kiste(bb * 1.015, 0.085, bb * 0.955, mr, l - 0.3 + d));
        if (i === 2) q.add(kiste(bb * 0.86, bb * 0.36, bb * 0.82, m, l + bb * 0.1), (() => { const n = kiste(bb * 0.62, l * 0.5, 0.1, mk, l * 0.68); n.position.z = -bb * 0.47; return n; })());
        gelenke.push(q); eltern = q;
      });
      ketten.push(gelenke);
    }
    const zeilen = String(o.schrift || '').split('|').filter(Boolean);
    if (zeilen.length) {
      const tex = bau.canvasTextur(`fingerschrift|${o.schrift}`, 1024, 512, (x, b, h) => { x.clearRect(0, 0, b, h); x.fillStyle = '#2a1408'; x.textAlign = 'center'; x.textBaseline = 'middle'; const zh = h / zeilen.length; zeilen.forEach((s, i) => { let fs = zh * 0.86; x.font = `${fs}px "Lilita One", sans-serif`; const w = x.measureText(s).width; if (w > b * 0.95) { fs *= (b * 0.95) / w; x.font = `${fs}px "Lilita One", sans-serif`; } x.fillText(s, b / 2, zh * (i + 0.53)); }); });
      const t = new THREE.Mesh(new THREE.PlaneGeometry(o.schriftbreite, o.schriftbreite / 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
      t.position.set(0, o.schrifthoehe, 3.3 * 0.47 + 0.03); ketten[2][0].add(t);
    }
    g.userData.offen_standard = o.offen;
    g.userData.oeffnen = (k) => { const s = sanft(k); ketten.forEach((q, i) => { const e = klemm(s * 1.35 - 0.07 * Math.abs(i - 2)); q[0].rotation.x = 0.5 * e; q[1].rotation.x = 1.25 * e; q[2].rotation.x = 1.2 * e; }); };
    g.userData.oeffnen(o.offen);
    return g;
  },
  animiere: (g, t) => { grundzustand(g, t); },
});

// ---------------------------------------------------------------- Siegelzettel
registriereRequisit({
  name: 'siegelzettel', aliase: ['paper_seal', 'talisman'], groesse: 1,
  beschreibung: 'Schmaler gelber Papierstreifen mit rotem Siegel (eigene Zeichen: ein Berg über einem Affenkopf), glüht. Mit „oeffnen“ rollt er sich von unten ab und löst sich. Ursprung = Mitte, schaut nach +Z.',
  parameter: { glut: Z(0, 1, 0.45, 'Leuchten'), offen: Z(0, 1, 0, '0 = klebt, 1 = gelöst') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group();
    const tex = bau.canvasTextur('siegelzettel', 256, 640, (x, b, h) => {
      x.fillStyle = '#f3cf5a'; x.fillRect(0, 0, b, h); x.strokeStyle = '#c0261c'; x.lineWidth = 12; x.strokeRect(18, 18, b - 36, h - 36); x.lineCap = 'round'; x.lineJoin = 'round'; x.lineWidth = 18;
      const l = (...p) => { x.beginPath(); p.forEach(([a, c], i) => (i ? x.lineTo(a, c) : x.moveTo(a, c))); x.stroke(); };
      l([52, 190], [90, 90], [128, 170], [166, 80], [204, 190], [52, 190]); l([70, 235], [186, 235]); x.beginPath(); x.arc(128, 330, 56, 0, 7); x.stroke(); l([104, 326], [104, 340]); l([152, 326], [152, 340]); l([128, 400], [128, 560]); l([70, 450], [186, 450]); l([84, 520], [172, 520]);
    });
    const geo = new THREE.PlaneGeometry(0.4, 1, 1, 24), basis = geo.attributes.position.array.slice(); geo.userData = {};
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: new THREE.Color('#ffffff'), emissiveIntensity: o.glut, roughness: 0.8, side: THREE.DoubleSide })); m.castShadow = true; g.add(m);
    g.userData.offen_standard = o.offen;
    g.userData.oeffnen = (k) => { const p = geo.attributes.position.array, R = 0.13; for (let i = 0; i < p.length; i += 3) { const y = basis[i + 1], von = -0.5 + klemm(k) * 1.02, d = von - y; if (d <= 0) { p[i + 1] = y; p[i + 2] = 0; } else { const a = d / R; p[i + 1] = von - Math.sin(a) * R; p[i + 2] = R * (1 - Math.cos(a)) + a * 0.004; } } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); };
    g.userData.oeffnen(o.offen); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); },
});

// ---------------------------------------------------------------- Lagerfeuer
registriereRequisit({
  name: 'lagerfeuer', aliase: ['campfire'], groesse: 0.9,
  beschreibung: 'Lagerfeuer aus Holzscheiten im Steinkreis mit kantigen Flammen (bewegt) und warmem, flackerndem Licht. Ursprung = Boden.',
  parameter: { staerke: Z(0, 2, 1, 'Größe der Flammen'), licht: Z(0, 3, 1, 'Stärke des Lichts') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = [], fl = [];
    for (let i = 0; i < 9; i++) { const a = (i / 9) * 2 * PI; L.push(K(0.2, 0.16, 0.18, Math.sin(a) * 0.52, 0, Math.cos(a) * 0.52, i % 2 ? '#7d828c' : '#989da6', a * 57)); }
    for (let i = 0; i < 4; i++) L.push({ pos: [0, 0.12 + 0.03 * i, 0], s: [0.13, 0.13, 0.85], rot: [8, i * 45, 0], farbe: i % 2 ? '#5b3a24' : '#6f4a2e' });
    g.add(wuerfel(ctx, L));
    const farben = ['#ff6a1f', '#ff8f2a', '#ffb52e', '#ffe27a'];
    for (let i = 0; i < 11; i++) { const q = new THREE.Mesh(bau.kiste(1, 1, 1, '#ffffff', { rund: 0.12 }).geometry, new THREE.MeshBasicMaterial({ color: farben[i % 4], toneMapped: false })); g.add(q); fl.push({ q, a: r() * 2 * PI, d: 0.2 * r(), v: 0.8 + r() * 0.7, p: r(), s: 0.13 + r() * 0.1 }); }
    const li = new THREE.PointLight('#ff9a4a', 4.5 * o.licht, 11, 1.7); li.position.set(0, 0.9, 0.15); g.add(li);
    g.userData.tick = (t) => { for (const f of fl) { const k = (t * f.v + f.p) % 1, s = f.s * o.staerke * (1 - k * 0.85); f.q.position.set(Math.sin(f.a + t * 1.3) * f.d * (1 - k), 0.18 + k * 0.85 * o.staerke, Math.cos(f.a + t) * f.d * (1 - k)); f.q.scale.set(s, s * 1.5, s); f.q.rotation.set(t * 2 + f.a, t * 3 * f.v, 0.4); } li.intensity = 4.5 * o.licht * (0.88 + 0.08 * Math.sin(t * 11) + 0.05 * Math.sin(t * 17.3)); };
    return keineVerdeckung(g);
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.tick(t); },
});

// ---------------------------------------------------------------- Flussdrache (Prinz, der später das Pferd ist)
registriereRequisit({
  name: 'flussdrache', aliase: ['river_dragon'], groesse: 7,
  beschreibung: 'Weißer Würfel-Drache mit goldener Mähne: Kopf mit Maul (Effekt „oeffnen“ = Maul auf), langer Leib aus Würfeln, der in Bögen aus dem Boden/Wasser ragt und sich schlängelt. Ursprung = Boden unter dem Kopf, schaut nach +Z.',
  parameter: { farbe: F('#f4f1e6', 'Leib'), maehne: F('#f2b632', 'Mähne und Hörner'), hoehe: Z(0.5, 8, 3, 'Höhe des Kopfes'), glieder: { typ: 'ganzzahl', min: 6, max: 40, standard: 22, beschreibung: 'Anzahl Würfel im Leib' }, tempo: Z(0, 4, 1, 'Schlängel-Tempo'), offen: Z(0, 1, 0.15, 'Maul offen') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), kopf = new THREE.Group(), n = o.glieder, S = [], teil = (b, h, t, f, p, mehr) => { const q = bau.kiste(b, h, t, f, { rund: 0.08, pos: p, ...(mehr || {}) }); return q; };
    kopf.add(teil(1.15, 0.8, 1.05, o.farbe, [0, 0.1, 0]), teil(0.86, 0.42, 0.9, o.farbe, [0, 0.02, 0.85]), teil(0.2, 0.16, 0.12, '#d98a7a', [-0.22, 0.2, 1.3]), teil(0.2, 0.16, 0.12, '#d98a7a', [0.22, 0.2, 1.3]));
    for (const s of [-1, 1]) {
      kopf.add(teil(0.3, 0.32, 0.08, '#ffffff', [s * 0.33, 0.3, 0.55]), teil(0.13, 0.22, 0.1, '#1b2a4a', [s * 0.31, 0.29, 0.58]), teil(0.4, 0.12, 0.16, o.maehne, [s * 0.34, 0.53, 0.56]));
      const h = teil(0.16, 0.75, 0.16, o.maehne, [s * 0.36, 0.85, -0.2]); h.rotation.set(-0.5, 0, -s * 0.25); kopf.add(h);
      const b = teil(0.07, 0.07, 1.1, o.maehne, [s * 0.62, -0.05, 1.05]); b.rotation.y = s * 0.7; kopf.add(b);
      for (let i = 0; i < 3; i++) kopf.add(teil(0.1, 0.17, 0.1, '#ffffff', [s * 0.32, -0.24, 0.62 + i * 0.28]));
    }
    for (let i = 0; i < 4; i++) kopf.add(teil(1.0 - 0.1 * i, 0.5, 0.26, o.maehne, [0, 0.35 - i * 0.16, -0.55 - i * 0.12]));
    const kiefer = new THREE.Group(); kiefer.position.set(0, -0.26, 0.2); kiefer.add(teil(0.8, 0.2, 1.05, o.farbe, [0, -0.05, 0.55]), teil(0.5, 0.06, 0.8, '#e0564a', [0, 0.07, 0.5])); kopf.add(kiefer); g.add(kopf);
    for (let i = 0; i < n; i++) { const q = new THREE.Group(), s = 0.98 * (1 - 0.6 * (i / n) ** 1.6); q.add(teil(s, s, s * 0.92, i % 2 ? '#e6e2d2' : o.farbe, [0, 0, 0]), teil(s * 0.26, s * 0.42, s * 0.5, o.maehne, [0, s * 0.6, 0])); g.add(q); S.push(q); }
    const v = new THREE.Vector3(), w = new THREE.Vector3(), H = o.hoehe;
    const bahn = (u, t, z) => { const a = u * 1.0; return z.set(Math.sin(a * 0.75 - t * 1.6 * o.tempo) * 0.55 * Math.min(1, a), a < 2.6 ? H - (H + 0.9) * Math.sin(Math.min(1, a / 2.6) * PI / 2) ** 1.6 + 0.0 : -0.9 + (H * 0.55 + 0.9) * Math.max(0, Math.sin((a - 2.6) * 0.62)), -0.35 - a * 0.82); };
    g.userData.offen_standard = o.offen; g.userData.oeffnen = (k) => { kiefer.rotation.x = 0.75 * sanft(k); };
    g.userData.tick = (t) => { kopf.position.set(Math.sin(-t * 1.6 * o.tempo) * 0.12, H + 0.1 * Math.sin(t * 2.1 * o.tempo), 0); kopf.rotation.set(0.12 + 0.05 * Math.sin(t * 1.7), 0.1 * Math.sin(t * 1.3), 0.05 * Math.sin(t * 1.9)); S.forEach((q, i) => { bahn(0.3 + i * 0.52, t, v); bahn(0.3 + (i - 1) * 0.52, t, w); q.position.copy(v); q.lookAt(w.x + g.position.x * 0, w.y, w.z); }); };
    g.userData.oeffnen(o.offen); g.userData.tick(0); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.tick(t); },
});

// ---------------------------------------------------------------- Geschenk mit Goldreif
registriereRequisit({
  name: 'goldreif_geschenk', aliase: ['headband_gift'], groesse: 0.5,
  beschreibung: 'Goldener Stirnreif auf rotem Samtkissen, funkelt und schwebt leicht (ohne „kissen“ nur der Reif). Ursprung = Unterseite.',
  parameter: { kissen: { typ: 'bool', standard: true, beschreibung: 'mit Samtkissen' }, enge: Z(0.2, 1.5, 1, 'Durchmesser des Reifs (1 = 0.42 m)') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group();
    if (o.kissen) { g.add(bau.kiste(0.56, 0.14, 0.42, '#c22a2a', { rund: 0.06, pos: [0, 0.07, 0] })); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(bau.kugel(0.04, '#f2b632', { pos: [x * 0.28, 0.07, z * 0.2] })); }
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.21 * o.enge, 0.032, 10, 36), bau.material('#ffc83a', { metall: 0.65, rau: 0.25, leuchten: 0.35, leucht_farbe: '#ffb52e' })); r.rotation.x = PI / 2 - 0.35; q.add(r, bau.kiste(0.09, 0.09, 0.05, '#ff4a3a', { rund: 0.03, pos: [0, -0.07, 0.2 * o.enge] })); g.add(q);
    g.userData.tick = (t) => { q.position.y = (o.kissen ? 0.34 : 0.1) + 0.025 * Math.sin(t * 2.4); q.rotation.y = 0.35 * Math.sin(t * 1.1); }; return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.tick(t); },
});

// ---------------------------------------------------------------- Kratzspuren
registriereRequisit({
  name: 'kratzspuren', aliase: ['claw_marks'], groesse: 0.8,
  beschreibung: 'Drei bis fünf tiefe Kratzer im Fels, die mit „oeffnen“ von oben nach unten entstehen (dunkel, innen mit Glut). Ursprung = Mitte, schaut nach +Z, dicht vor eine Wand setzen.',
  parameter: { anzahl: { typ: 'ganzzahl', min: 2, max: 6, standard: 4, beschreibung: 'Anzahl Kratzer' }, glut: F('#ff9a3a', 'Glut in der Tiefe'), leuchten: Z(0, 1, 0.5, 'Stärke der Glut'), offen: Z(0, 1, 0, '0 = nichts, 1 = ganz') },
  baue(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), M = [];
    for (let i = 0; i < o.anzahl; i++) { const x = (i - (o.anzahl - 1) / 2) * 0.17, h = 0.8 - 0.12 * Math.abs(i - (o.anzahl - 1) / 2); for (const [b, f, z] of [[0.075, '#17100c', 0], [0.026, new THREE.Color(o.glut).multiplyScalar(o.leuchten).getHex(), 0.004]]) { const s = new THREE.Shape(); s.moveTo(-b / 2, 0); s.lineTo(b / 2, 0); s.lineTo(b * 0.2, -h); s.lineTo(0, -h * 1.06); s.closePath(); const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: f, side: THREE.DoubleSide })); m.position.set(x, h / 2, z); m.rotation.z = 0.1; g.add(m); M.push([m, i]); } }
    g.userData.offen_standard = o.offen; g.userData.oeffnen = (k) => { for (const [m, i] of M) { const e = klemm(k * 1.3 - i * 0.07); m.visible = e > 0.01; m.scale.y = Math.max(0.01, e); } }; g.userData.oeffnen(o.offen); return keineVerdeckung(g);
  },
  animiere: (g, t) => { grundzustand(g, t); },
});
