// Requisiten für Gruselgeschichten (Film 095 „Never Whistle“, überall nutzbar): der Mond, der ein Auge ist, Riesenhände aus Nacht, ordentlich
// hingestellte Schuhe, zugeklebter Wasserkessel und Vogel, Regeltafel, Vollmond-Kalender. Eigene Entwürfe, rein zeitabhängig.
import { registriereRequisit } from '../registry.js';
import { grundzustand, keineVerdeckung } from '../bibliothek/teile.js';
import { PI } from '../bibliothek/sagen.js';
import { hellig } from '../farben.js';

const F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung }), Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung }), W = (werte, standard, beschreibung) => ({ typ: 'wahl', werte, standard, beschreibung }), B = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung });
const klemm = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), sanft = (u) => { const x = klemm(u); return x * x * (3 - 2 * x); };
const leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const fest = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

// ---------------------------------------------------------------- Mond / Auge
function maleMond(x) {
  const g = x.createRadialGradient(430, 400, 60, 512, 512, 500); g.addColorStop(0, '#fff3f7'); g.addColorStop(0.6, '#f3cfe2'); g.addColorStop(1, '#c98fc0'); x.fillStyle = g; x.beginPath(); x.arc(512, 512, 500, 0, 7); x.fill();
  for (const [a, b, r, f] of [[350, 300, 92, 0.3], [650, 250, 58, 0.26], [700, 560, 118, 0.3], [420, 640, 74, 0.28], [250, 540, 52, 0.24], [560, 800, 66, 0.26], [820, 400, 42, 0.22], [540, 430, 40, 0.2], [330, 800, 40, 0.2]]) { x.fillStyle = `rgba(176,112,166,${f})`; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); x.strokeStyle = `rgba(255,244,250,${f + 0.1})`; x.lineWidth = 7; x.beginPath(); x.arc(a + 4, b + 5, r, 0.2, 2.3); x.stroke(); }
}
function maleAuge(x, ix, iy, pup, wut) {
  const g = x.createRadialGradient(512, 512, 160, 512, 512, 500); g.addColorStop(0, '#fbeef4'); g.addColorStop(0.62, '#e9bfd6'); g.addColorStop(1, '#a04a90'); x.fillStyle = g; x.beginPath(); x.arc(512, 512, 500, 0, 7); x.fill();
  x.lineCap = 'round'; for (let i = 0; i < 26; i++) { let a = (i / 26) * 2 * PI + fest(i) * 0.16, r = 498; const lang = 90 + fest(i + 40) * 170 * (0.5 + 0.7 * wut); x.strokeStyle = `rgba(196,18,74,${0.25 + 0.55 * wut})`; x.lineWidth = 4 + 7 * fest(i + 80) * (0.5 + wut); x.beginPath(); x.moveTo(512 + Math.cos(a) * r, 512 + Math.sin(a) * r); for (let j = 1; j <= 7; j++) { r -= lang / 7; a += (fest(i * 9 + j) - 0.5) * 0.11; x.lineTo(512 + Math.cos(a) * r, 512 + Math.sin(a) * r); } x.stroke(); }
  const X = 512 + ix * 190, Y = 512 - iy * 190, R = 236; x.save(); x.beginPath(); x.arc(512, 512, 500, 0, 7); x.clip(); x.translate(X, Y);
  const h = x.createRadialGradient(0, 0, 30, 0, 0, R); h.addColorStop(0, '#ffd1f0'); h.addColorStop(0.35, '#ff3f9e'); h.addColorStop(0.75, '#8a1bd0'); h.addColorStop(1, '#2a0748'); x.fillStyle = h; x.beginPath(); x.arc(0, 0, R, 0, 7); x.fill();
  for (let i = 0; i < 54; i++) { const a = (i / 54) * 2 * PI, r0 = 60 + 30 * fest(i + 3); x.strokeStyle = i % 2 ? 'rgba(255,190,236,0.5)' : 'rgba(60,8,92,0.55)'; x.lineWidth = 5; x.beginPath(); x.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); x.lineTo(Math.cos(a) * (R - 14 - 40 * fest(i)), Math.sin(a) * (R - 14 - 40 * fest(i))); x.stroke(); }
  x.lineWidth = 20; x.strokeStyle = '#1c0333'; x.beginPath(); x.arc(0, 0, R - 6, 0, 7); x.stroke(); x.fillStyle = '#06020c'; x.beginPath(); x.ellipse(0, 0, 26 + 150 * pup, 200, 0, 0, 7); x.fill();
  x.fillStyle = 'rgba(255,255,255,0.92)'; x.beginPath(); x.ellipse(-86, -96, 44, 32, -0.6, 0, 7); x.fill(); x.beginPath(); x.arc(74, 92, 15, 0, 7); x.fill(); x.restore();
}
/** Lider: alles außerhalb der Augenöffnung (o = 1 offen … 0 zu) wird dunkle Haut in der Farbe der Nacht. */
function maleLider(x, o) {
  if (o >= 0.995) return; const ry = 505 * Math.max(0, o); x.save(); x.beginPath(); x.arc(512, 512, 503, 0, 7); x.clip(); const g = x.createLinearGradient(0, 0, 0, 1024); g.addColorStop(0, '#2c1148'); g.addColorStop(0.48, '#4a2068'); g.addColorStop(0.52, '#3a1656'); g.addColorStop(1, '#1b0830');
  x.fillStyle = g; x.beginPath(); x.rect(0, 0, 1024, 1024); if (ry > 1) x.ellipse(512, 512, 512, ry, 0, 0, 2 * PI, true); x.fill('evenodd'); x.lineCap = 'round'; x.strokeStyle = 'rgba(12,3,24,0.55)'; for (const k of [0.32, 0.62]) { x.lineWidth = 12; x.beginPath(); x.ellipse(512, 512, 500, ry + (505 - ry) * k, 0, PI * 1.12, PI * 1.88); x.stroke(); }
  x.strokeStyle = '#0a0314'; x.lineWidth = 26; if (ry > 14) { x.beginPath(); x.ellipse(512, 512, 509, ry, 0, 0, 7); x.stroke(); } else { x.beginPath(); x.moveTo(24, 500); x.quadraticCurveTo(512, 560, 1000, 500); x.stroke(); } x.restore();
}
registriereRequisit({
  name: 'mondauge', aliase: ['moon_eye', 'riesenmond'], groesse: 16, griff: 'beide',
  beschreibung: 'Riesiger Vollmond, der in Wahrheit ein Auge ist (Ursprung = Mitte, schaut immer zur Kamera). „zustand“ mond: Effekt „oeffnen“ 0→1 = er blinzelt und schlägt als Auge auf; „zustand“ auge: Effekt „oeffnen“ 0→1 = das Auge geht zu. „suchen“ = Pupille wandert, „blick_x/blick_y“ = Blickrichtung.',
  parameter: { radius: Z(0.3, 90, 8, 'Radius (m)'), zustand: W(['mond', 'auge'], 'mond', 'Ausgangszustand'), blick_x: Z(-1, 1, 0, 'Pupille links/rechts'), blick_y: Z(-1, 1, -0.3, 'Pupille unten/oben'), suchen: Z(0, 1, 0, 'wie weit die Pupille suchend wandert'), pupille: Z(0, 1, 0.16, '0 = Schlitz, 1 = weit'), wut: Z(0, 1, 0.5, 'rote Adern'), hell: Z(0.2, 1.6, 0.92, 'Helligkeit'), schein: Z(0, 1.5, 0.55, 'Lichtschein ringsum'), offen: Z(0, 1, 0, 'Grundzustand (siehe Beschreibung)') },
  baue(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, fog: false, depthWrite: false, toneMapped: false }); mat.color.setScalar(o.hell); const m = new THREE.Sprite(mat); m.scale.setScalar(2.05 * o.radius); m.renderOrder = -6; m.frustumCulled = false;
    const k = document.createElement('canvas'); k.width = k.height = 256; const y = k.getContext('2d'), gr = y.createRadialGradient(128, 128, 40, 128, 128, 128); gr.addColorStop(0, 'rgba(255,150,220,0.75)'); gr.addColorStop(0.42, 'rgba(226,96,200,0.32)'); gr.addColorStop(1, 'rgba(150,50,190,0)'); y.fillStyle = gr; y.fillRect(0, 0, 256, 256);
    const hm = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(k), transparent: true, fog: false, depthWrite: false, opacity: o.schein, blending: THREE.AdditiveBlending }), h = new THREE.Sprite(hm); h.scale.setScalar(4.6 * o.radius); h.renderOrder = -7; h.frustumCulled = false; g.add(h, m);
    const u = g.userData; u.offen_standard = o.offen; u.stand = o.offen; u.p = o; u.key = '';
    u.male = () => { const q = u.stand, t = u.t || 0, W0 = 0.55 + 0.45 * Math.sin(t * 0.7 + 1), sp = o.suchen, a = Math.floor(t * 1.25), v = sanft((t * 1.25 - a) / 0.35), bx = o.blick_x + sp * ((fest(a) * 2 - 1) * (1 - v) + (fest(a + 1) * 2 - 1) * v), by = o.blick_y + 0.5 * sp * ((fest(a + 50) * 2 - 1) * (1 - v) + (fest(a + 51) * 2 - 1) * v);
      let art = o.zustand, offen = 1; if (o.zustand === 'mond') { if (q < 0.36) { art = 'mond'; offen = 1 - sanft(q / 0.36); } else { art = 'auge'; offen = q < 0.5 ? 0 : sanft((q - 0.5) / 0.5); } } else offen = 1 - sanft(q);
      const rnd = (z, n = 200) => Math.round(z * n) / n, key = `${art}|${rnd(offen)}|${art === 'auge' ? `${rnd(bx)}|${rnd(by)}|${rnd(W0, 40)}` : ''}`; if (key === u.key) return; u.key = key; x.clearRect(0, 0, 1024, 1024); if (offen > 0.004) { if (art === 'mond') maleMond(x); else maleAuge(x, klemm(rnd(bx), -1, 1), klemm(rnd(by), -1, 1), o.pupille * (0.85 + 0.15 * rnd(W0, 40)), o.wut); } maleLider(x, rnd(offen)); tex.needsUpdate = true; hm.opacity = o.schein * (0.12 + 0.88 * offen); };
    u.oeffnen = (w) => { u.stand = w; u.male(); }; return keineVerdeckung(g);
  },
  animiere(g, t) { g.userData.t = t; grundzustand(g); },
});

// ---------------------------------------------------------------- Riesenhand aus Nacht
registriereRequisit({
  name: 'nachthand', aliase: ['shadow_hand', 'schattenhand'], groesse: 3, griff: 'beide',
  beschreibung: 'Riesige schwarze Hand aus Nacht mit langen Klötzchen-Fingern und violett glühenden Kanten; greift von oben nach unten (Ursprung = Handfläche, Arm geht nach oben). Effekt „oeffnen“ 0→1 = die Finger packen zu. Mit dem Effekt „bewegen“ herunterstoßen lassen.',
  parameter: { arm: Z(0, 40, 12, 'Länge des Arms nach oben (m)'), farbe: F('#160a2c', 'Farbe der Nacht'), glut: F('#c04bff', 'Farbe der glühenden Kanten'), spiegeln: B(false, 'linke statt rechte Hand'), neigung: Z(-90, 90, 0, 'Arm zur Seite neigen (Grad)'), offen: Z(0, 1, 0, 'Grundzustand (1 = Faust)') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(), m = bau.material(o.farbe, { rau: 0.9 }), e = bau.material(o.glut, { leuchten: 1.1, leucht_farbe: o.glut }), k = (b, h, t, f = m, r = 0.08) => bau.kiste(b, h, t, '#ffffff', { rund: r, material: f }), gl = []; g.add(q); q.rotation.z = (o.neigung * PI) / 180; if (o.spiegeln) q.scale.x = -1;
    q.add(leg(k(1.5, 1.35, 0.6), 0, 0.3, 0), leg(k(1.0, 0.7, 0.5), 0, 1.2, 0), leg(k(0.9, 0.05, 0.05, e, 0.01), 0, 0.72, 0.31)); if (o.arm > 0) for (let i = 0, y = 1.4; y < o.arm; i++, y += 1.15) q.add(leg(k(0.86 + i * 0.09, 1.25, 0.56 + i * 0.06), 0.07 * Math.sin(i * 1.7), y + 0.6, 0, 0, i * 0.4), leg(k(0.05, 0.9, 0.05, e, 0.01), 0.45 + i * 0.045, y + 0.6, 0.27 + i * 0.03));
    for (let i = 0; i < 4; i++) { let p = new THREE.Group(); p.position.set((i - 1.5) * 0.4, -0.36, 0); p.rotation.z = (i - 1.5) * 0.17; q.add(p); const L = [0.82, 0.95, 0.92, 0.74][i]; for (let j = 0; j < 3; j++) { const h = L * (1 - j * 0.17), w = 0.3 - j * 0.055, a = new THREE.Group(); a.position.y = j ? -L * (1 - (j - 1) * 0.17) : 0; a.add(leg(k(w, h, w), 0, -h / 2, 0), leg(k(0.035, h * 0.72, 0.03, e, 0.008), 0, -h / 2, w / 2 + 0.01)); if (j === 2) a.add(leg(k(w * 0.6, 0.26, w * 0.6), 0, -h - 0.05, 0.03, -0.3)); p.add(a); p = a; gl.push([a, j, 1]); } }
    let d = new THREE.Group(); d.position.set(0.72, 0.3, 0.1); d.rotation.z = 0.95; q.add(d); for (let j = 0; j < 2; j++) { const h = 0.72 - j * 0.12, a = new THREE.Group(); a.position.y = j ? -0.72 : 0; a.add(leg(k(0.31 - j * 0.06, h, 0.31 - j * 0.06), 0, -h / 2, 0)); d.add(a); d = a; gl.push([a, j, 0.6]); }
    g.userData.offen_standard = o.offen; g.userData.oeffnen = (w) => { g.userData.stand = w; for (const [a, j, f] of gl) a.rotation.x = -((0.1 + 0.05 * j) + (0.55 + 0.35 * j) * w) * f + 0.0; }; g.userData.gl = gl; return keineVerdeckung(g);
  },
  animiere: grundzustand,
});

// ---------------------------------------------------------------- Schuhe, ordentlich nebeneinander
registriereRequisit({
  name: 'schuhpaar', aliase: ['pair_of_shoes', 'kinderschuhe'], groesse: 0.45, griff: 'beide',
  beschreibung: 'Ein Paar Schuhe, ordentlich nebeneinander (Spitzen nach vorn). „art“ kind (bunte Turnschuhe) | riese (fast ein Meter lange, geflickte Schnabelschuhe des Pfeifers). Effekt „oeffnen“ mit zu=true: der schiefe Schuh rückt gerade.',
  parameter: { art: W(['kind', 'riese'], 'kind', 'welche Schuhe'), farbe: F('#ff6fa5', 'Schuhfarbe'), offen: Z(0, 1, 0, '1 = ein Schuh liegt schief') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), S = []; for (const s of [-1, 1]) { const q = new THREE.Group(), k = (b, h, t, f, r = 0.03, e = {}) => bau.kiste(b, h, t, f, { rund: r, rau: 0.85, ...e });
      if (o.art === 'kind') { q.add(leg(k(0.17, 0.05, 0.34, '#ffffff', 0.02), 0, 0.03, 0), leg(k(0.155, 0.1, 0.32, o.farbe, 0.045), 0, 0.09, 0), leg(k(0.15, 0.13, 0.17, o.farbe, 0.04), 0, 0.17, -0.07), leg(k(0.11, 0.02, 0.11, '#2b1d30', 0.005), 0, 0.236, -0.07), leg(k(0.15, 0.045, 0.09, '#ffffff', 0.02), 0, 0.09, 0.14)); for (let i = 0; i < 3; i++) q.add(leg(k(0.1, 0.018, 0.022, '#ffffff', 0.006), 0, 0.152 + i * 0.022, 0.075 - i * 0.032)); q.position.x = s * 0.115; }
      else { q.add(leg(k(0.27, 0.07, 0.86, '#1d1626', 0.02), 0, 0.035, 0), leg(k(0.25, 0.17, 0.62, '#5a3f66', 0.06), 0, 0.15, -0.08), leg(k(0.2, 0.14, 0.3, '#5a3f66', 0.05), 0, 0.16, 0.33, -0.25), leg(k(0.12, 0.12, 0.18, '#5a3f66', 0.04), 0, 0.26, 0.5, -0.8), leg(k(0.25, 0.3, 0.3, '#5a3f66', 0.05), 0, 0.33, -0.24), leg(k(0.29, 0.07, 0.34, '#3a2846', 0.02), 0, 0.49, -0.24), leg(k(0.19, 0.03, 0.22, '#150f1c', 0.01), 0, 0.525, -0.24), leg(k(0.17, 0.12, 0.05, '#9a7430', 0.02, { rau: 0.7 }), 0, 0.28, 0.06, -0.5), leg(k(0.02, 0.12, 0.15, s < 0 ? '#c98a2e' : '#2f8a8a', 0.01), s * 0.126, 0.16, -0.02)); q.position.x = s * 0.19; }
      g.add(q); S.push([q, s, q.position.x]); }
    const G0 = o.art === 'kind' ? 1 : 2.2; g.userData.offen_standard = o.offen; g.userData.oeffnen = (w) => { const [q, , x0] = S[1]; q.position.set(x0 + 0.13 * w * G0, 0, 0.12 * w * G0); q.rotation.y = -0.85 * w; }; return g;
  },
  animiere: grundzustand,
});

// ---------------------------------------------------------------- Kessel und Vogel (zugeklebt oder pfeifend)
function pflasterkreuz(ctx, s) { const { THREE, bau } = ctx, g = new THREE.Group(); for (const w of [0.7, -0.7]) g.add(leg(bau.kiste(0.34 * s, 0.1 * s, 0.02 * s, '#f3cf9e', { rund: 0.03 * s, rau: 0.9 }), 0, 0, w > 0 ? 0 : 0.008 * s, 0, 0, w), leg(bau.kiste(0.11 * s, 0.085 * s, 0.024 * s, '#fbe6c6', { rund: 0.01 * s }), 0, 0, w > 0 ? 0 : 0.008 * s, 0, 0, w)); return g; }
registriereRequisit({
  name: 'pfeifkessel', aliase: ['kettle', 'wasserkessel'], groesse: 0.5, griff: 'beide', beschreibung: 'Bauchiger Wasserkessel mit Gesicht; „pflaster“ = der Schnabel ist zugeklebt (darf nicht pfeifen), sonst dampft er beim Pfeifen.',
  parameter: { farbe: F('#23a3a3', 'Farbe'), pflaster: B(true, 'Schnabel zugeklebt') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), m = { rau: 0.35, metall: 0.15 }; g.add(leg(bau.zylinder(0.2, 0.25, 0.26, o.farbe, { segmente: 22, ...m }), 0, 0.15, 0), leg(bau.zylinder(0.13, 0.2, 0.07, hellig(o.farbe, 0.1), { segmente: 22, ...m }), 0, 0.31, 0), leg(bau.kugel(0.04, '#ffcf4a', { detail: 2 }), 0, 0.38, 0), leg(bau.zylinder(0.045, 0.075, 0.26, o.farbe, { segmente: 14, ...m }), 0.3, 0.24, 0, 0, 0, -0.85)); g.add(leg(bau.torus(0.17, 0.022, '#3a2c55', { rau: 0.6 }), 0, 0.36, 0)); for (const s of [-1, 1]) g.add(leg(bau.kugel(0.028, '#1d1626', { detail: 2 }), s * 0.075 - 0.02, 0.2, 0.225)); if (o.pflaster) g.add(leg(pflasterkreuz(ctx, 0.62), 0.41, 0.335, 0.03, 0, 0.7, -0.85)); g.userData.p = o; void THREE; return g;
  },
});
registriereRequisit({
  name: 'pfeifvogel', aliase: ['songbird', 'zwitschervogel'], groesse: 0.35, griff: 'beide', beschreibung: 'Kleiner runder Klötzchen-Vogel; „pflaster“ = der Schnabel ist zugeklebt. Wippt leicht, ohne Pflaster singt er mit offenem Schnabel.',
  parameter: { farbe: F('#3f8fe0', 'Federn'), pflaster: B(true, 'Schnabel zugeklebt') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(), k = (b, h, t, f, r = 0.03) => bau.kiste(b, h, t, f, { rund: r, rau: 0.85 }); g.add(q);
    q.add(leg(k(0.26, 0.25, 0.27, o.farbe, 0.07), 0, 0.19, 0), leg(k(0.18, 0.15, 0.05, '#ffe3b8', 0.03), 0, 0.14, 0.125), leg(k(0.05, 0.14, 0.18, hellig(o.farbe, -0.16), 0.02), -0.15, 0.18, -0.01, 0.2), leg(k(0.05, 0.14, 0.18, hellig(o.farbe, -0.16), 0.02), 0.15, 0.18, -0.01, 0.2), leg(k(0.12, 0.04, 0.2, hellig(o.farbe, -0.16), 0.015), 0, 0.17, -0.2, 0.5), leg(k(0.04, 0.1, 0.03, hellig(o.farbe, 0.2), 0.01), 0, 0.35, 0.02, 0, 0, 0.3)); for (const s of [-1, 1]) q.add(leg(bau.kugel(0.03, '#17121f', { detail: 2 }), s * 0.075, 0.25, 0.135), leg(bau.kugel(0.01, '#ffffff', { detail: 1 }), s * 0.075 + 0.012, 0.262, 0.16), leg(k(0.02, 0.08, 0.02, '#e0872e', 0.005), s * 0.05, 0.03, 0));
    const su = leg(k(0.075, 0.03, 0.1, '#ff9a2e', 0.01), 0, 0.205, 0.17), so = leg(k(0.085, 0.035, 0.12, '#ffae3a', 0.012), 0, 0.235, 0.175); q.add(su, so); if (o.pflaster) q.add(leg(pflasterkreuz(ctx, 0.5), 0, 0.215, 0.242)); g.userData.t0 = { q, su, so, p: o.pflaster, ph: fest(Math.round((o.farbe || '').length * 7 + 3)) * 6 }; return g;
  },
  animiere(g, t) { const { q, su, so, p, ph } = g.userData.t0; q.position.y = 0.012 * Math.abs(Math.sin(t * 3 + ph)); q.rotation.z = 0.05 * Math.sin(t * 2.3 + ph); const a = p ? 0 : Math.max(0, Math.sin(t * 9 + ph)); su.rotation.x = 0.55 * a; so.rotation.x = -0.45 * a; },
});

// ---------------------------------------------------------------- Regeltafel und Vollmond-Kalender
registriereRequisit({
  name: 'regeltafel', aliase: ['rules_board'], groesse: 1.7, griff: 'beide', beschreibung: 'Verwitterte Holztafel „THE 3 RULES“ auf zwei Pfosten; „zeilen“ = bis zu vier Regeln (mit | getrennt), „sichtbar“ = wie viele schon da stehen, „rot“ = Nummer der rot leuchtenden Regel.',
  parameter: { titel: { typ: 'text', max_laenge: 24, standard: 'THE 3 RULES', beschreibung: 'Überschrift' }, zeilen: { typ: 'text', max_laenge: 120, standard: '1  NEVER WHISTLE|2  HEAR HIM? HIDE|3  QUIET = CLOSE', beschreibung: 'Regeln, getrennt mit |' }, sichtbar: { typ: 'ganzzahl', min: 0, max: 4, standard: 3, beschreibung: 'Anzahl sichtbarer Regeln' }, rot: { typ: 'ganzzahl', min: 0, max: 4, standard: 0, beschreibung: 'diese Regel ist rot (0 = keine)' } },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), H = 1.55, y0 = 0.95; for (const s of [-1, 1]) g.add(leg(bau.kiste(0.13, 2.7, 0.13, '#4a3548', { rund: 0.02 }), s * 0.86, 1.35, -0.05)); for (let i = 0; i < 5; i++) g.add(leg(bau.kiste(1.98 + (r() - 0.5) * 0.1, H / 5 - 0.015, 0.09, hellig('#8a6a5a', (r() - 0.5) * 0.1), { rund: 0.015, rau: 0.95 }), (r() - 0.5) * 0.04, y0 + (i + 0.5) * (H / 5), 0, 0, 0, (r() - 0.5) * 0.015));
    const text = (t, b, h, y, f) => { const tex = ctx.textTextur({ text: t, farbe: f, breite: 1024, hoehe: Math.round((1024 * h) / b), polster: 0.02, schrift: 'lilita', zeilen_max: 1 }), m = new THREE.Mesh(new THREE.PlaneGeometry(b, h), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.9, emissive: new THREE.Color(f), emissiveMap: tex, emissiveIntensity: 0.25 })); m.position.set(0, y, 0.055); g.add(m); };
    text(o.titel, 1.5, 0.34, y0 + H - 0.22, '#ffe2a0'); String(o.zeilen).split('|').slice(0, o.sichtbar).forEach((z, i) => text(z, 1.8, 0.31, y0 + H - 0.62 - i * 0.35, o.rot === i + 1 ? '#ff5a5a' : '#fff6ea')); return g;
  },
});
registriereRequisit({
  name: 'vollmondkalender', aliase: ['moon_calendar'], groesse: 1.2, griff: 'beide', beschreibung: 'Wandkalender „MOON CALENDAR“: an jedem einzelnen Tag derselbe Vollmond (unheimlicher Hinweis). Ursprung = Unterkante, steht oder hängt.', parameter: {},
  baue(ctx) {
    const { THREE, bau } = ctx, g = new THREE.Group(), tex = bau.canvasTextur('vollmondkalender', 768, 960, (x) => { x.fillStyle = '#efe3cf'; x.fillRect(0, 0, 768, 960); x.fillStyle = '#6a2f7c'; x.fillRect(0, 0, 768, 170); x.fillStyle = '#fff3dc'; x.font = '400 84px "Lilita One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('MOON CALENDAR', 384, 90); for (let i = 0; i < 30; i++) { const a = 84 + (i % 5) * 150, b = 250 + Math.floor(i / 5) * 120; x.strokeStyle = 'rgba(90,60,90,0.35)'; x.lineWidth = 4; x.strokeRect(a - 70, b - 54, 140, 112); const q = x.createRadialGradient(a - 8, b - 6, 4, a, b, 38); q.addColorStop(0, '#fff6fb'); q.addColorStop(1, '#d79ccb'); x.fillStyle = q; x.beginPath(); x.arc(a + 6, b + 4, 38, 0, 7); x.fill(); x.fillStyle = 'rgba(160,100,150,0.4)'; for (const [d, e, f] of [[-8, -8, 7], [16, 10, 9], [-4, 18, 5]]) { x.beginPath(); x.arc(a + 6 + d, b + 4 + e, f, 0, 7); x.fill(); } x.fillStyle = '#5a3a5a'; x.font = '400 26px "Lilita One", sans-serif'; x.fillText(String(i + 1), a - 50, b - 36); } });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.5), bau.material('#ffffff', { rau: 0.9, map: tex, eigen: true })); m.position.set(0, 0.75, 0.03); g.add(bau.kiste(1.28, 1.58, 0.05, '#4a3548', { rund: 0.02, pos: [0, 0.75, 0] }), m); return g;
  },
});

// ---------------------------------------------------------------- Sternenmeer (die ersten Sterne erscheinen)
registriereRequisit({
  name: 'sternenmeer', aliase: ['stars_appear', 'sternenhimmel'], groesse: 90, griff: 'beide',
  beschreibung: 'Himmel voller kleiner Sterne mit Milchstraße (Ursprung = Bodenmitte, immer an [0,0,0] stellen). Effekt „oeffnen“ 0→1: die Sterne gehen nach und nach an, von der Mitte nach außen. Dazu ein Licht ohne eigene Sterne.',
  parameter: { anzahl: { typ: 'ganzzahl', min: 20, max: 900, standard: 460, beschreibung: 'Sterne' }, mitte_x: Z(-60, 60, 0, 'wo der erste Stern erscheint (m)'), mitte_y: Z(0, 90, 38, 'Höhe des ersten Sterns (m)'), sterngroesse: Z(0.2, 4, 1, 'Größe der Sterne'), offen: Z(0, 1, 0, 'Grundzustand (1 = alle Sterne da)') },
  baue(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), N = Math.round(o.anzahl), R = 92, geo = new THREE.PlaneGeometry(1, 1), mat = new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false, depthWrite: false, transparent: true, toneMapped: false }), m = new THREE.InstancedMesh(geo, mat, N), S = [], M = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Vector3(o.mitte_x, o.mitte_y, -70).normalize(), z0 = new THREE.Vector3(0, 0, 1), F0 = ['#ffffff', '#ffe9c4', '#cfe0ff', '#ffd6ee', '#fff6d8'];
    for (let i = 0; i < N; i++) { const a = -PI / 2 + (fest(i) - 0.5) * 2 * PI * (i % 3 ? 0.42 : 1), h = 0.05 + 1.3 * Math.pow(fest(i + 500), 0.8), v = new THREE.Vector3(Math.cos(a) * Math.cos(h), Math.sin(h), Math.sin(a) * Math.cos(h)); S.push({ v: v.clone().multiplyScalar(R), q: new THREE.Quaternion().setFromUnitVectors(z0, v.clone().negate()), g: (0.22 + 0.75 * Math.pow(fest(i + 900), 5)) * o.sterngroesse, d: Math.min(1, v.angleTo(c) / 1.5), ph: fest(i + 77) * 6.3 }); m.setColorAt(i, new THREE.Color(F0[i % 5]).multiplyScalar(1.15)); }
    m.frustumCulled = false; m.renderOrder = -8; const k = document.createElement('canvas'); k.width = 1024; k.height = 512; const x = k.getContext('2d'); for (let i = 0; i < 240; i++) { const X = fest(i + 2000) * 1024, Y = 256 + (fest(i + 2300) - 0.5) * 150 * (0.4 + Math.sin((X / 1024) * PI)), r = 26 + 74 * fest(i + 2600), gr = x.createRadialGradient(X, Y, 0, X, Y, r); gr.addColorStop(0, i % 3 ? 'rgba(150,170,255,0.055)' : 'rgba(255,170,230,0.05)'); gr.addColorStop(1, 'rgba(120,120,255,0)'); x.fillStyle = gr; x.fillRect(X - r, Y - r, 2 * r, 2 * r); }
    const bm = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(k), transparent: true, fog: false, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }), band = new THREE.Mesh(new THREE.PlaneGeometry(190, 76), bm); band.position.set(0, 48, -88); band.rotation.z = 0.5; band.renderOrder = -9; band.frustumCulled = false; g.add(band, m);
    const u = g.userData; u.offen_standard = o.offen; u.stand = o.offen; u.male = () => { const t = u.t || 0, w = u.stand; for (let i = 0; i < N; i++) { const e = S[i], y = klemm((w - e.d * 0.72) / 0.16), f = y <= 0 ? 0 : sanft(y) * (1 + 0.9 * Math.sin(PI * y)) * (0.82 + 0.18 * Math.sin(t * 2.4 + e.ph)); s.setScalar(Math.max(1e-4, e.g * f)); p.copy(e.v); q.copy(e.q); M.compose(p, q, s); m.setMatrixAt(i, M); } m.instanceMatrix.needsUpdate = true; bm.opacity = 0.9 * sanft((w - 0.35) / 0.65); };
    u.oeffnen = (w) => { u.stand = w; u.male(); }; return keineVerdeckung(g);
  },
  animiere(g, t) { g.userData.t = t; grundzustand(g); },
});

registriereRequisit({
  name: 'mantelbeule', aliase: ['something_moves'], groesse: 0.3, griff: 'beide', beschreibung: 'Etwas bewegt sich unter dem Stoff: eine kleine Beule mit Flicken, die zuckt und wandert (unter Mantel, Decke, Teppich).',
  parameter: { farbe: F('#41365a', 'Stofffarbe'), zucken: Z(0, 2, 1, 'wie stark sie sich bewegt') },
  baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(); q.add(bau.kiste(0.3, 0.26, 0.2, o.farbe, { rund: 0.09, rau: 0.95 }), leg(bau.kiste(0.12, 0.13, 0.02, '#94682c', { rund: 0.01, rau: 0.95 }), 0.03, 0.02, 0.098, 0, 0, 0.2)); g.add(q); g.userData.b = { q, z: o.zucken }; return g; },
  animiere(g, t) { const { q, z } = g.userData.b, a = Math.sin(t * 9) * Math.sin(t * 2.3), b = Math.max(0, Math.sin(t * 5.1)); q.position.set(0.07 * z * Math.sin(t * 3.1), 0.05 * z * a, 0.05 * z * b); q.rotation.z = 0.35 * z * a; q.scale.set(1 + 0.12 * z * b, 1 - 0.1 * z * b, 1 + 0.35 * z * b); },
});

// ---------------------------------------------------------------- Einzelne lange Hand im Ärmel (Großaufnahme: „ein Finger rückt den Schuh gerade“)
registriereRequisit({
  name: 'langhand', aliase: ['long_hand', 'pfeiferhand'], groesse: 0.9, griff: 'beide',
  beschreibung: 'Eine einzelne lange, blasse Hand mit Klötzchen-Fingern in einem geflickten Ärmel, hängt von oben ins Bild (Ursprung = Spitze des Zeigefingers, Arm geht nach oben). Für Großaufnahmen: mit dem Effekt „bewegen“ hereinführen; „oeffnen“ 0→1 = die Finger krümmen sich.',
  parameter: { aermel: F('#41365a', 'Ärmelfarbe'), haut: F('#cbc4bb', 'Farbe der Finger'), arm: Z(0.2, 6, 2.2, 'Länge des Ärmels nach oben (m)'), offen: Z(0, 1, 0, 'Grundzustand (1 = gekrümmt)') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(), k = (b, h, t, f, r = 0.02) => bau.kiste(b, h, t, f, { rund: r, rau: 0.9 }), gl = []; g.add(q); q.position.set(0.1, 0.5, -0.05); q.rotation.z = -0.16;
    q.add(leg(k(0.27, 0.25, 0.12, o.haut, 0.04), 0, 0.12, 0), leg(k(0.4, 0.16, 0.36, '#2b2340', 0.04), 0, 0.3, 0), leg(k(0.34, o.arm, 0.3, o.aermel, 0.05), 0, 0.36 + o.arm / 2, 0), leg(k(0.17, 0.17, 0.02, '#94682c', 0.01), 0.03, 0.72, 0.155, 0, 0, 0.2), leg(k(0.13, 0.13, 0.02, '#2f7f88', 0.01), -0.06, 1.12, 0.155, 0, 0, -0.25));
    for (let i = 0; i < 4; i++) { let p = new THREE.Group(); p.position.set((i - 1.5) * 0.072, 0.0, 0.01); p.rotation.z = (i - 1.5) * 0.1; q.add(p); const L = [0.17, 0.155, 0.14, 0.12][i]; for (let j = 0; j < 3; j++) { const h = L * (1 - j * 0.12), a = new THREE.Group(); a.position.y = j ? -L * (1 - (j - 1) * 0.12) : 0; a.add(leg(k(0.055 - j * 0.008, h, 0.055 - j * 0.008, o.haut, 0.012), 0, -h / 2, 0)); p.add(a); p = a; gl.push([a, j, i ? 1 : 0.25]); } }
    const d = new THREE.Group(); d.position.set(-0.14, 0.12, 0.03); d.rotation.z = -0.7; d.add(leg(k(0.055, 0.17, 0.055, o.haut, 0.012), 0, -0.085, 0)); q.add(d);
    g.userData.offen_standard = o.offen; g.userData.oeffnen = (w) => { g.userData.stand = w; for (const [a, j, f] of gl) a.rotation.x = -(0.12 + 0.05 * j + (0.45 + 0.35 * j) * w) * f; }; return g;
  },
  animiere: grundzustand,
});
