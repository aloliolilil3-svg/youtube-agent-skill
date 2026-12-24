// (Dateiname mit „s“: muss nach kleidung.js geladen werden, damit „anheften“ mitkommt.)
// Figuren für Film 096 „Minus One“ (überall nutzbar): der „Eintreiber“ – ein Riese mit einer Goldmünze als Kopf (eine Seite böse, eine Seite
// freundlich), Mantel aus Schuldscheinen, Rechenschieber als Brust, Finger aus Münzstapeln – und der „himmelsriese“ (jeder Mensch als Riese am
// Horizont). Eigene Entwürfe ohne Vorbild; rein zeitabhängig.
import { registriereAccessoire, registriereAktion, registriereKoerper, hole } from '../registry.js';
import { kiste, kugel, zylinder, material, torus } from '../bau.js';

const PI = Math.PI, mensch = () => hole('koerper', 'mensch');
const leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const G = (c, ...t) => { const g = new c.THREE.Group(); g.add(...t); return g; };
const heft = (o, wo, rock) => { o.userData.anheften = wo; if (rock) o.userData.rock = true; return o; };
const wurf = (n) => { let s = n * 7919 + 17; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
const GOLD = '#f0b02c', TIEF = '#8a5410', NACHT = '#1b2145', DUNKEL = '#0f1330', PAPIER = '#f2e6cb', ROT = '#d3202f';
const gold = (o = {}) => material(o.farbe || GOLD, { rau: 0.34, metall: 0.38, leuchten: 0.24, leucht_farbe: '#ffae30', ...o });

// ---------------------------------------------------------------- Münz-Gesichter (1024 × 1024), auch für Requisiten nutzbar
const schrift = (g) => `900 ${g}px "Lilita One", "Fredoka", "Arial Black", sans-serif`;
export function muenzGrund(x, rand, { hell = '#ffe08a', mitte = '#f3b233', dunkel = '#b9720f' } = {}) {
  const g = x.createRadialGradient(400, 360, 60, 512, 512, 520); g.addColorStop(0, hell); g.addColorStop(0.55, mitte); g.addColorStop(1, dunkel); x.fillStyle = g; x.beginPath(); x.arc(512, 512, 512, 0, 7); x.fill();
  x.lineWidth = 16; x.strokeStyle = TIEF; x.beginPath(); x.arc(512, 512, 494, 0, 7); x.stroke(); x.lineWidth = 10; x.beginPath(); x.arc(512, 512, 372, 0, 7); x.stroke();
  x.strokeStyle = 'rgba(255,244,200,0.75)'; x.lineWidth = 6; x.beginPath(); x.arc(512, 512, 383, 3.4, 5.2); x.stroke(); x.beginPath(); x.arc(512, 512, 482, 3.4, 5.2); x.stroke();
  if (!rand) return; const T = [...rand], w = (2 * PI) / T.length; x.fillStyle = TIEF; x.font = schrift(74); x.textAlign = 'center'; x.textBaseline = 'middle';
  T.forEach((b, i) => { x.save(); x.translate(512, 512); x.rotate(i * w); x.fillText(b, 0, -432); x.restore(); });
}
/** böse (Zahl) oder freundliche (Rückseite) Münzseite; „nur“ = 'glut' zeichnet nur, was leuchtet. */
export function muenzGesicht(x, art, nur) {
  const L = (f, d) => { x.strokeStyle = f; x.lineWidth = d; x.lineCap = 'round'; x.lineJoin = 'round'; }, dk = '#5f3405';
  if (art === 'zorn') {
    for (const s of [-1, 1]) {
      if (!nur) { x.fillStyle = dk; x.beginPath(); x.moveTo(512 + s * 58, 486); x.lineTo(512 + s * 262, 372); x.lineTo(512 + s * 246, 520); x.quadraticCurveTo(512 + s * 150, 560, 512 + s * 58, 486); x.fill(); L(dk, 40); x.beginPath(); x.moveTo(512 + s * 40, 436); x.lineTo(512 + s * 282, 306); x.stroke(); }
      x.fillStyle = nur ? '#ff3a24' : '#ff5a34'; x.beginPath(); x.ellipse(512 + s * 160, 466, 46, 34, s * -0.5, 0, 7); x.fill(); x.fillStyle = '#ffe9b0'; x.beginPath(); x.arc(512 + s * 156, 466, 14, 0, 7); x.fill();
    }
    if (!nur) { x.fillStyle = dk; x.beginPath(); x.moveTo(300, 742); x.quadraticCurveTo(512, 590, 724, 742); x.quadraticCurveTo(512, 690, 300, 742); x.fill(); L(dk, 22); x.beginPath(); x.moveTo(300, 742); x.quadraticCurveTo(512, 590, 724, 742); x.stroke();
      x.strokeStyle = '#f6c24a'; x.lineWidth = 11; for (let i = -3; i <= 3; i++) { x.beginPath(); x.moveTo(512 + i * 50, 664 + Math.abs(i) * 9); x.lineTo(512 + i * 52, 704 + Math.abs(i) * 7); x.stroke(); } L(dk, 14); x.beginPath(); x.moveTo(474, 560); x.lineTo(512, 596); x.lineTo(550, 560); x.stroke(); }
  } else {
    if (nur) return; for (const s of [-1, 1]) { L(dk, 34); x.beginPath(); x.arc(512 + s * 158, 486, 74, PI * 1.08, PI * 1.92); x.stroke(); x.fillStyle = 'rgba(214,92,52,0.45)'; x.beginPath(); x.ellipse(512 + s * 236, 590, 58, 38, 0, 0, 7); x.fill(); }
    x.fillStyle = dk; x.beginPath(); x.moveTo(330, 600); x.quadraticCurveTo(512, 860, 694, 600); x.quadraticCurveTo(512, 668, 330, 600); x.fill(); x.fillStyle = '#fff3cf'; x.beginPath(); x.moveTo(372, 624); x.quadraticCurveTo(512, 676, 652, 624); x.quadraticCurveTo(512, 726, 372, 624); x.fill();
  }
}
function scheibe(THREE, r, male, glut, k = 1024) {
  const tex = (f) => { const c = document.createElement('canvas'); c.width = c.height = k; const x = c.getContext('2d'); x.scale(k / 1024, k / 1024); f(x); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const m = new THREE.MeshStandardMaterial({ map: tex(male), roughness: 0.38, metalness: 0.25, emissive: new THREE.Color('#ffffff') });
  m.emissiveMap = tex((x) => { x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 1024); x.globalAlpha = 0.3; male(x); x.globalAlpha = 1; if (glut) glut(x); }); m.emissiveIntensity = 1; return new THREE.Mesh(new THREE.CircleGeometry(r, 56), m);
}
/** Goldmünze: Mitte im Ursprung, Vorderseite nach +Z, Rückseite nach −Z. seiten = [malen, glut?][] */
export function goldmuenze(THREE, r, d, seiten, { segmente = 56, k = 1024 } = {}) {
  const g = new THREE.Group(), rand = zylinder(r, r, d, GOLD, { segmente, material: gold() }); rand.rotation.x = PI / 2; g.add(rand);
  const n = Math.round(44 * Math.min(1, 0.4 + r)), rippe = new THREE.InstancedMesh(new THREE.BoxGeometry(r * 0.05, r * 0.05, d * 0.94), gold({ farbe: '#c98518' }), n), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Vector3(1, 1, 1);
  for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI; Q.setFromAxisAngle(new THREE.Vector3(0, 0, 1), a); M.compose(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0), Q, E); rippe.setMatrixAt(i, M); } rippe.castShadow = true; g.add(rippe);
  const a = scheibe(THREE, r * 0.97, seiten[0][0], seiten[0][1], k), b = scheibe(THREE, r * 0.97, seiten[1][0], seiten[1][1], k); a.position.z = d / 2 + 0.004 * r; b.position.z = -d / 2 - 0.004 * r; b.rotation.y = PI; g.add(a, b);
  for (const z of [1, -1]) { const t = torus(r * 0.985, r * 0.032, GOLD, { material: gold() }); t.position.z = z * d * 0.5; g.add(t); } return g;
}

// ---------------------------------------------------------------- der Eintreiber
function eintreiberMasse(a) {
  const g = typeof a.groesse === 'number' ? a.groesse : 2.2;
  const m = { skala: g, kopfSkala: 1.2 * g, bein: { b: 0.24 * g, l: 1.4 * g, t: 0.26 * g, x: 0.18 * g }, huefte: 1.4 * g, torso: { b: 0.92 * g, h: 1.1 * g, t: 0.46 * g }, arm: { b: 0.21 * g, l: 1.5 * g, t: 0.23 * g }, kopf: { b: 0.9 * g, h: 1.24 * g, t: 0.2 * g }, unterarm: 0.5 };
  m.arm.x = m.torso.b / 2 + m.arm.b / 2 + 0.02 * g; m.arm.y = m.torso.h - 0.06 * g; m.kopf.hals = m.torso.h + 0.03 * g;
  m.kopfMitte = m.huefte + m.kopf.hals + m.kopf.h / 2; m.hoehe = m.huefte + m.kopf.hals + m.kopf.h; m.augen = m.kopfMitte + 0.05 * g; m.brust = m.huefte + m.torso.h * 0.62;
  m.breite = m.torso.b + 2 * m.arm.b; m.schritt = 0.9 * g; m.reichweite = m.arm.l + 0.35 * g; return m;
}
registriereKoerper({
  name: 'eintreiber', aliase: ['collector', 'muenzriese'],
  beschreibung: 'Riese mit einer Goldmünze als Kopf (Mensch-Gelenke: alle Aktionen möglich; groesse 1 = 3,8 m, Standard 2.2 = 8,3 m). „muenzseite“ zorn = böse Seite mit glühenden Augen, froh = freundliche Rückseite. Mit der Geste „muenze_drehen“ wirbelt der Kopf herum und zeigt am Ende die andere Seite. Dazu passen „eintreibermantel“ und „muenzfinger“.',
  parameter: { ...mensch().parameter, groesse: { typ: 'zahl', min: 0.3, max: 6, standard: 2.2, beschreibung: '1 = 3,8 m hoch' }, muenzseite: { typ: 'wahl', werte: ['zorn', 'froh'], standard: 'zorn', beschreibung: 'welche Seite der Münze vorn ist' } },
  masse: eintreiberMasse,
  baue(ctx, a) {
    const { THREE } = ctx, fig = mensch().baue(ctx, { ...a, haare: 'glatze', _masse: eintreiberMasse(a) }), m = fig.masse || eintreiberMasse(a), k = fig.gelenke.kopf, g = m.skala, r = 0.6 * g;
    for (const c of k.children) c.visible = false;
    const muenze = goldmuenze(THREE, r, 0.17 * g, [[(x) => { muenzGrund(x, 'YOU OWE ★ YOU OWE ★ YOU OWE ★ '); muenzGesicht(x, 'zorn'); }, (x) => muenzGesicht(x, 'zorn', 'glut')], [(x) => { muenzGrund(x, 'PAID ★ PAID ★ PAID ★ PAID ★ ', { hell: '#fff0b0', mitte: '#ffc94a', dunkel: '#d98f22' }); muenzGesicht(x, 'froh'); }]]);
    muenze.position.y = r + 0.03 * g; if (a.muenzseite === 'froh') muenze.rotation.y = PI; k.add(muenze); return fig;
  },
});
registriereAktion({
  art: 'geste', modus: 'ersetzen', name: 'muenze_drehen', aliase: ['coin_flip'], ein: 0.02, aus: 0.02, standard_dauer: 3,
  beschreibung: 'Nur für den Körper „eintreiber“: Der Münzkopf wirbelt um die eigene Achse, wird langsamer und bleibt nach „umdrehungen“ stehen (…,5 = die andere Seite schaut nach vorn). Dauer bis zum Ende der Szene wählen, sonst springt der Kopf zurück.',
  parameter: { umdrehungen: { typ: 'zahl', min: 0.5, max: 60, standard: 9.5, beschreibung: 'halbe Zahlen = Seite gewechselt' }, dreh_dauer: { typ: 'zahl', min: 0.2, max: 12, standard: 2.6, beschreibung: 'Sekunden bis zum Stillstand' }, taumeln: { typ: 'zahl', min: 0, max: 1, standard: 0.5, beschreibung: 'wie stark der Körper taumelt' } },
  maske: ['kopf', 'koerper', 'arm_r', 'arm_l'],
  pose(l, d, p) { const u = Math.min(1, l / p.dreh_dauer), e = 1 - (1 - u) ** 2.4, w = p.taumeln * (1 - u * 0.75), s = Math.sin(l * 6.5); return { kopf: [-0.1 * w, e * p.umdrehungen * 2 * PI, 0.16 * w * s], koerper: [-0.22 * w, 0.1 * w * s, 0.08 * w * Math.sin(l * 4.1)], arm_r: [-0.35 * w, 0, -0.9 * w + 0.1 * w * s], arm_l: [-0.35 * w, 0, 0.9 * w + 0.1 * w * s] }; },
});

/** Papierstreifen (Schuldschein) mit roten Zahlen. */
function schein(c, r, b, h, d) {
  const { THREE } = c, k = document.createElement('canvas'); k.width = 96; k.height = Math.round((96 * h) / b / 2) * 2; const x = k.getContext('2d'); x.fillStyle = PAPIER; x.fillRect(0, 0, 96, k.height); x.font = '700 17px "Courier New", monospace'; x.textAlign = 'right';
  for (let y = 24; y < k.height - 6; y += 23) { const n = Math.floor(r() * 9000 + 100); x.fillStyle = r() < 0.62 ? '#c21f2e' : '#4b3a55'; x.fillText(`-${n.toLocaleString('en-US')}`, 88, y); if (r() < 0.22) { x.fillRect(8, y + 5, 80, 2); } }
  const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const m = new THREE.Mesh(new THREE.BoxGeometry(b, h, d), new THREE.MeshStandardMaterial({ map: t, roughness: 0.92 })); m.castShadow = true; return m;
}
const stapel = (n, r, h, rd, k = 0.18) => { const t = []; for (let i = 0; i < n; i++) t.push(leg(zylinder(r, r, h * 0.86, GOLD, { segmente: 20, material: gold(i % 2 ? { farbe: '#dc9720' } : {}) }), (rd() - 0.5) * r * k, i * h, (rd() - 0.5) * r * k)); return t; };
const acc = (name, ort, beschreibung, teile) => registriereAccessoire({ name, ort, beschreibung, ...teile });
acc('eintreibermantel', 'koerper', 'Bodenlanger nachtblauer Mantel aus Schuldscheinen: Schultern aus Münzstapeln, goldener Rechenschieber als Brust, hoher Kragen, am Gürtel hängen Menschen als Münzen. Für den Körper „eintreiber“.', { baue: (c, o) => {
  const { THREE } = c, r = wurf(23), m = o.masse, s = m.skala, T = m.torso, a = m.arm, st = material(NACHT, { rau: 0.9 }), du = material(DUNKEL, { rau: 0.92 }), go = gold(), t = [];
  t.push(leg(kiste(T.b + 0.1 * s, T.h, T.t + 0.12 * s, NACHT, { rund: 0.06 * s, material: st }), 0, T.h * 0.5, 0)); for (const x of [-1, 1]) t.push(leg(kiste(0.05 * s, T.h * 0.98, 0.03 * s, GOLD, { material: go }), x * (T.b / 2 - 0.02 * s), T.h * 0.5, T.t / 2 + 0.07 * s));
  // Rechenschieber
  const zv = T.t / 2 + 0.1 * s, W = 0.66 * s, H = 0.72 * s, y0 = T.h * 0.5; for (const q of [-1, 1]) t.push(leg(kiste(W, 0.06 * s, 0.08 * s, GOLD, { rund: 0.02 * s, material: go }), 0, y0 + (q * H) / 2, zv), leg(kiste(0.06 * s, H, 0.08 * s, GOLD, { rund: 0.02 * s, material: go }), (q * W) / 2, y0, zv)); t.push(leg(kiste(W, H, 0.03 * s, DUNKEL, { material: du }), 0, y0, zv - 0.05 * s));
  const rot = material(ROT, { rau: 0.35, leuchten: 0.25, leucht_farbe: ROT }); for (let z = 0; z < 4; z++) { const y = y0 + (1.5 - z) * 0.165 * s; t.push(leg(zylinder(0.012 * s, 0.012 * s, W, GOLD, { segmente: 8, material: go }), 0, y, zv, 0, 0, PI / 2)); const links = 1 + Math.floor(r() * 4); for (let i = 0; i < 5; i++) t.push(leg(kiste(0.07 * s, 0.13 * s, 0.13 * s, ROT, { rund: 0.03 * s, material: i < links ? rot : go }), (i < links ? -0.27 + i * 0.078 : 0.27 - (4 - i) * 0.078) * s, y, zv)); }
  // Kragen und Schultern
  t.push(leg(kiste(T.b * 0.9, 0.5 * s, 0.07 * s, DUNKEL, { rund: 0.03 * s, material: du }), 0, T.h + 0.16 * s, -T.t * 0.62, -0.2)); for (const x of [-1, 1]) { t.push(leg(kiste(0.07 * s, 0.42 * s, 0.36 * s, DUNKEL, { rund: 0.03 * s, material: du }), x * T.b * 0.42, T.h + 0.12 * s, -T.t * 0.2, 0, x * 0.5, x * -0.3));
    for (const [dx, dz, n] of [[0.06, 0.1, 5], [0.24, -0.06, 4], [0.02, -0.16, 6], [0.2, 0.16, 3]]) t.push(leg(G(c, ...stapel(n, 0.135 * s, 0.062 * s, r)), x * (T.b / 2 + dx * s), T.h - 0.02 * s, dz * s, 0, 0, x * -0.12)); }
  // Ärmel mit Goldaufschlag und Scheinen
  for (const [x, wo] of [[-1, 'arm_r'], [1, 'arm_l']]) { const L = a.l * 0.84, A = [leg(kiste(a.b + 0.12 * s, L, a.t + 0.12 * s, NACHT, { rund: 0.05 * s, material: st }), 0, 0.06 * s - L / 2, 0), leg(kiste(a.b + 0.2 * s, 0.16 * s, a.t + 0.2 * s, GOLD, { rund: 0.04 * s, material: go }), 0, 0.06 * s - L, 0)];
    for (let i = 0; i < 5; i++) A.push(leg(schein(c, r, 0.1 * s, (0.26 + r() * 0.3) * s, 0.012 * s), x * (a.b / 2 + 0.085 * s), -L * (0.42 + i * 0.1), (i - 2) * 0.06 * s, 0, PI / 2, 0)); t.push(heft(G(c, ...A), wo)); }
  // Schöße: Stoffbahnen + Scheine bis zum Boden
  const u = [], n = 16, L0 = m.bein.l; for (let i = 0; i < n; i++) { const w = ((i + 0.5) / n) * 2 * PI, X = Math.sin(w) * (T.b / 2 + 0.06 * s), Z = Math.cos(w) * (T.t / 2 + 0.1 * s), L = L0 * (0.9 + r() * 0.08), q = G(c, leg(kiste(0.29 * s, L, 0.05 * s, NACHT, { rund: 0.02 * s, material: i % 2 ? st : du }), 0, -L / 2, 0)); q.add(leg(kiste(0.29 * s, 0.035 * s, 0.056 * s, GOLD, { material: go }), 0, -L + 0.05 * s, 0)); u.push(leg(q, X, 0.1 * s, Z, Math.cos(w) * -0.14, 0, Math.sin(w) * 0.14)); q.rotation.order = 'YXZ'; q.rotation.y = w; q.rotation.x = -0.12; q.rotation.z = 0; }
  for (let i = 0; i < 22; i++) { const w = (i / 22) * 2 * PI + r() * 0.1, h = L0 * (0.4 + r() * 0.5), q = G(c, leg(schein(c, r, 0.15 * s, h, 0.012 * s), 0, -h / 2, 0)); leg(q, Math.sin(w) * (T.b / 2 + 0.13 * s), 0.1 * s, Math.cos(w) * (T.t / 2 + 0.17 * s)); q.rotation.order = 'YXZ'; q.rotation.set(-0.13, w, 0); u.push(q); }
  u.push(leg(kiste(T.b + 0.18 * s, 0.13 * s, T.t + 0.26 * s, GOLD, { rund: 0.04 * s, material: go }), 0, 0.1 * s, 0));
  // Menschen-Münzen am Gürtel
  for (let i = 0; i < 5; i++) { const x = (i - 2) * 0.2 * s, q = goldmuenze(THREE, 0.095 * s, 0.025 * s, [[(y) => { muenzGrund(y); menschGesicht(y, ['kurz', 'zopf', 'bob', 'tolle', 'kurz'][i], 'schock'); }], [(y) => muenzGrund(y)]], { segmente: 24, k: 256 }); u.push(leg(q, x, (-0.12 - 0.03 * (i % 2)) * s, T.t / 2 + 0.24 * s, -0.1, 0, (r() - 0.5) * 0.3), leg(kiste(0.012 * s, 0.09 * s, 0.012 * s, GOLD, { material: go }), x, 0.0 * s, T.t / 2 + 0.22 * s)); }
  t.push(heft(G(c, ...u), 'becken', true)); return G(c, ...t);
} });
acc('muenzfinger', 'koerper', 'Hände aus Münzstapeln: jeder Finger ein Stapel Goldmünzen (Körper „eintreiber“).', { baue: (c, o) => {
  const r = wurf(31), m = o.masse, s = m.skala, a = m.arm, t = []; for (const [x, wo] of [[-1, 'arm_r'], [1, 'arm_l']]) { const A = [leg(kiste(a.b + 0.14 * s, 0.2 * s, a.t + 0.1 * s, DUNKEL, { rund: 0.05 * s, rau: 0.9 }), 0, -a.l + 0.04 * s, 0)];
    for (let i = 0; i < 4; i++) { const g = G(c, ...stapel(7 - Math.abs(i - 1), 0.052 * s, 0.05 * s, r, 0.12)); g.rotation.set(PI + 0.12, 0, (i - 1.5) * 0.08); g.position.set((i - 1.5) * 0.098 * s, -a.l - 0.06 * s, 0.01 * s); A.push(g); }
    const d = G(c, ...stapel(5, 0.055 * s, 0.05 * s, r, 0.12)); d.rotation.set(PI + 0.5, 0, x * -0.7); d.position.set(-x * 0.2 * s, -a.l + 0.04 * s, 0.08 * s); A.push(d); t.push(heft(G(c, ...A), wo)); } return G(c, ...t);
} });
/** Porträt eines Klötzchen-Menschen als Prägung (für Münzen). */
export function menschGesicht(x, haar = 'kurz', gefuehl = 'schock') {
  const dk = '#6a3b08', mi = '#c98a1e', he = '#ffd873'; x.lineJoin = 'round'; x.lineWidth = 16; x.strokeStyle = dk; x.fillStyle = mi; x.beginPath(); x.roundRect(300, 700, 424, 170, 40); x.fill(); x.stroke();
  x.fillStyle = he; x.beginPath(); x.roundRect(342, 330, 340, 372, 62); x.fill(); x.stroke(); x.fillStyle = dk; x.beginPath();
  if (haar === 'zopf') { x.roundRect(318, 282, 388, 130, 50); x.roundRect(250, 380, 84, 230, 40); x.roundRect(690, 380, 84, 230, 40); } else if (haar === 'bob') { x.roundRect(306, 276, 412, 140, 60); x.roundRect(296, 330, 70, 300, 34); x.roundRect(658, 330, 70, 300, 34); }
  else if (haar === 'tolle') { x.roundRect(330, 260, 364, 120, 30); x.roundRect(300, 190, 330, 110, 44); x.roundRect(420, 150, 280, 100, 44); } else x.roundRect(326, 276, 372, 120, 40); x.fill();
  for (const s of [-1, 1]) { x.fillStyle = '#fff6da'; x.beginPath(); x.arc(512 + s * 82, 500, gefuehl === 'schock' ? 50 : 40, 0, 7); x.fill(); x.lineWidth = 12; x.stroke(); x.fillStyle = dk; x.beginPath(); x.arc(512 + s * 82, 502, gefuehl === 'schock' ? 15 : 22, 0, 7); x.fill(); x.lineWidth = 16; x.beginPath(); x.moveTo(512 + s * 40, gefuehl === 'schock' ? 418 : 432); x.lineTo(512 + s * 124, gefuehl === 'schock' ? 432 : 424); x.stroke(); }
  x.fillStyle = dk; x.beginPath(); if (gefuehl === 'schock') x.ellipse(512, 622, 48, 58, 0, 0, 7); else x.arc(512, 588, 66, 0, PI); x.fill();
}

// ---------------------------------------------------------------- Himmelsriesen: jeder Mensch, beliebig groß (Horizont, Götter)
const mal = (o, f) => { const r = {}; for (const [k, v] of Object.entries(o)) r[k] = typeof v === 'number' ? v * f : v && typeof v === 'object' ? mal(v, f) : v; return r; };
registriereKoerper({
  name: 'himmelsriese', aliase: ['sky_giant', 'gottriese'],
  beschreibung: 'Ganz normaler Klötzchen-Mensch (alle Kleider, Haare, Aktionen), aber als Riese: „faktor“ 1–30 = so viel größer als ein Mensch. Für Götter am Horizont.',
  parameter: { ...mensch().parameter, faktor: { typ: 'zahl', min: 1, max: 30, standard: 8, beschreibung: 'Vergrößerung gegenüber einem Menschen' } },
  masse: (a) => mal(mensch().masse(a), a.faktor || 8), baue: (ctx, a) => mensch().baue(ctx, { ...a, _masse: mal(mensch().masse(a), a.faktor || 8) }),
});
void kugel;
