// Schauplätze für Gruselgeschichten (Film 095 „Never Whistle“, überall nutzbar): „gruselstadt“ (enge Gasse mit schiefen Häusern, Laternen,
// Uhrturm) und „gruseldaecher“ (Bühne hoch über den Dächern für Kämpfe). Der Mond ist ein eigenes Requisit („mondauge“). Eigene Entwürfe.
import { registriereOrt } from '../registry.js';
import { spot, keineVerdeckung, punktlicht, instanzen } from '../bibliothek/teile.js';
import { K, wuerfel, PI, pick } from '../bibliothek/sagen.js';
import { hellig } from '../farben.js';

const WAND = ['#6d5a86', '#7f5f7c', '#5b6690', '#86707a', '#5f7f88', '#8a6a5c'], DACH = ['#3a2c55', '#4a2f52', '#2f3358', '#52304a'], BALKEN = '#33243c';
const neu = () => ({ L: [], D: [], W: [], P: [], C: [], F: [] });
/** Ortssystem eines Hauses: erst kippen (schief), dann drehen; liefert Weltpunkt. */
const system = (p, dreh, schief) => { const a = (dreh * PI) / 180, q = (schief * PI) / 180, c = Math.cos(a), s = Math.sin(a), cz = Math.cos(q), sz = Math.sin(q); return (x, y, z) => { const X = x * cz - y * sz, Y = x * sz + y * cz; return [p[0] + X * c + z * s, p[1] + Y, p[2] - X * s + z * c]; }; };

/** Schiefes Spukhaus: Giebel zur Straße, Fachwerk, Fenster (warm, pink, türkis oder dunkel), steiles Dach, Schornstein. an = Anteil heller Fenster. */
function spukhaus(r, S, p, o = {}) {
  const { b = 3.8, h = 6, t = 4.6, dreh = 0, schief = (r() - 0.5) * 6, an = 0.6, tuer = true } = o, f = system(p, dreh, schief), wand = o.wand || pick(r, WAND), dach = o.dach || pick(r, DACH);
  const q = (L, bb, hh, tt, x, y, z, farbe, dz = 0) => L.push({ pos: f(x, y, z), s: [bb, hh, tt], rot: [0, dreh, schief + dz], farbe });
  q(S.L, b, h, t, 0, h / 2, 0, wand); q(S.L, b + 0.18, 0.5, t + 0.18, 0, 0.25, 0, '#4b4258'); q(S.L, b + 0.34, 0.34, t + 0.3, 0, h * 0.55, 0, hellig(wand, -0.1));
  for (const x of [-b / 2 + 0.1, 0, b / 2 - 0.1]) q(S.L, 0.18, h - 0.5, 0.1, x, h / 2 + 0.2, t / 2 + 0.03, BALKEN); for (const y of [h * 0.3, h * 0.55, h - 0.1]) q(S.L, b, 0.17, 0.12, 0, y, t / 2 + 0.03, BALKEN); q(S.L, 0.15, b * 0.62, 0.1, -b * 0.25, h * 0.76, t / 2 + 0.03, BALKEN, 38); q(S.L, 0.15, b * 0.62, 0.1, b * 0.25, h * 0.76, t / 2 + 0.03, BALKEN, -38);
  const dh = b * (0.95 + r() * 0.4); S.D.push({ pos: f(0, h - 0.04, 0), s: [b * 1.02, dh * 0.92, t * 0.98], rot: [0, dreh, schief], farbe: hellig(wand, 0.05) });
  const w = Math.atan2(dh, b * 0.62) * (180 / PI), Ls = Math.hypot(dh, b * 0.62) + 0.35; for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) { const u = (i + 0.5) / 4, X = sx * (b * 0.62 * (1 - u) + 0.05), Y = h + dh * u - 0.02; q(S.L, Ls / 4 + 0.14, 0.2, t + 0.7, X, Y, 0, hellig(dach, (i % 2) * 0.05 + (r() - 0.5) * 0.05), -sx * w - sx * -3); }
  if (r() < 0.8) { const x = (r() < 0.5 ? -1 : 1) * b * 0.26; q(S.L, 0.46, 1.5, 0.46, x, h + dh * 0.62, -t * 0.18, '#5a4460'); q(S.L, 0.6, 0.16, 0.6, x, h + dh * 0.62 + 0.8, -t * 0.18, '#453350'); }
  const fenster = (x, y, bb = 0.78, hh = 1.0, z = t / 2, seite = 0) => { const L = r() < an ? (r() < 0.78 ? S.W : r() < 0.5 ? S.P : S.C) : S.F; const put = (l, B, H, T, X, Y, Z, fa) => seite ? l.push({ pos: f(seite * (b / 2 + Z - t / 2), Y, X), s: [T, H, B], rot: [0, dreh, schief], farbe: fa }) : q(l, B, H, T, X, Y, Z, fa);
    put(S.L, bb + 0.2, hh + 0.2, 0.1, x, y, z + 0.05, '#2c1f36'); put(L, bb, hh, 0.1, x, y, z + 0.09, L === S.W ? pick(r, ['#ffd27a', '#ffbe5a', '#ffe09a']) : L === S.P ? '#ff7ac8' : L === S.C ? '#6ff0ff' : '#1f1a38'); put(S.L, 0.07, hh, 0.05, x, y, z + 0.16, '#2c1f36'); put(S.L, bb, 0.07, 0.05, x, y, z + 0.16, '#2c1f36'); if (!seite && r() < 0.6) put(S.L, bb + 0.34, 0.1, 0.3, x, y - hh / 2 - 0.12, z + 0.14, '#4a3548'); };
  for (const x of [-b * 0.25, b * 0.25]) { fenster(x, h * 0.42); fenster(x, h * 0.76); if (!tuer) fenster(x, h * 0.16, 0.7, 0.8); } fenster(0, h + dh * 0.3, 0.62, 0.8, t * 0.49); for (const sx of [-1, 1]) for (const z of [-t * 0.24, t * 0.24]) { fenster(z, h * 0.42, 0.7, 0.95, t / 2, sx); fenster(z, h * 0.78, 0.7, 0.95, t / 2, sx); }
  if (tuer) { const x = -b * 0.22; q(S.L, 1.14, 1.98, 0.12, x, 1.05, t / 2 + 0.05, '#2c1f36'); q(S.L, 0.94, 1.8, 0.1, x, 0.96, t / 2 + 0.1, o.tuerfarbe || pick(r, ['#2f7f88', '#8a2f4a', '#3f6a3a', '#7a4a2a'])); q(S.L, 0.09, 0.09, 0.1, x + 0.32, 0.95, t / 2 + 0.18, '#e9b84a'); q(S.L, 1.5, 0.2, 0.8, x, 0.1, t / 2 + 0.4, '#5c5268'); }
  return f;
}
function giessen(ctx, g, S) {
  const { bau } = ctx, prisma = bau.dach(1, 1, 1, '#ffffff').geometry; g.add(wuerfel(ctx, S.L, { rau: 0.92, rund: 0.05 }), instanzen(ctx, prisma, bau.material('#ffffff', { rau: 0.95 }), S.D, { farben: true }), wuerfel(ctx, S.F, { rau: 0.25, rund: 0.03 }));
  const leucht = (L, f, k) => { if (L.length) { const m = wuerfel(ctx, L, { rau: 0.6, rund: 0.03, leuchten: k, leucht_farbe: f, schatten: false }); g.add(m); } }; leucht(S.W, '#ffab3a', 0.7); leucht(S.P, '#ff2f9e', 0.9); leucht(S.C, '#2fd8ff', 0.8);
}
/** Krumme Straßenlaterne; an = leuchtet. */
function laterne(ctx, g, S, x, z, an, licht, farbe = '#ffc65a') {
  const s = x < 0 ? 1 : -1; S.L.push(K(0.34, 0.24, 0.34, x, 0, z, '#2f2640'), K(0.13, 1.5, 0.13, x, 0.2, z, '#3a2f4e'), { pos: [x + s * 0.06, 2.35, z], s: [0.12, 1.45, 0.12], rot: [0, 0, -s * 6], farbe: '#3a2f4e' }, { pos: [x + s * 0.34, 3.12, z], s: [0.66, 0.1, 0.1], rot: [0, 0, s * 10], farbe: '#3a2f4e' }, { pos: [x + s * 0.62, 2.98, z], s: [0.5, 0.1, 0.5], rot: 0, farbe: '#2a2138' });
  if (an) S.W.push({ pos: [x + s * 0.62, 2.7, z], s: [0.32, 0.46, 0.32], farbe }); else S.F.push({ pos: [x + s * 0.62, 2.7, z], s: [0.32, 0.46, 0.32], farbe: '#2a2440' });
  if (an && licht) punktlicht(ctx, g, [x + s * 0.8, 2.6, z + 0.3], { farbe: '#ffc070', basis: 6.5, weite: 9, abfall: 1.5 });
}
/** Uhrturm mit leuchtendem Zifferblatt; oben offene Glockenstube. */
function uhrturm(ctx, g, S, x, y, z, s = 1, stunde = 12) {
  const { THREE, bau } = ctx, L = S.L, k = (b, h, t, X, Y, Z, f, r = 0) => L.push(K(b * s, h * s, t * s, x + X * s, y + Y * s, z + Z * s, f, r)); k(4.4, 11, 4.4, 0, 0, 0, '#5a4d74'); k(4.9, 0.6, 4.9, 0, 0, 0, '#443a5a'); for (const e of [-1, 1]) for (const d of [-1, 1]) { k(0.5, 11.2, 0.5, e * 2.1, 0, d * 2.1, '#6d5f8a'); k(0.44, 2.4, 0.44, e * 1.8, 11.3, d * 1.8, '#6d5f8a'); } k(5.0, 0.5, 5.0, 0, 11, 0, '#443a5a'); k(5.0, 0.4, 5.0, 0, 13.7, 0, '#443a5a'); k(1.0, 1.0, 1.0, 0, 12.1, 0, '#d9a53a');
  S.D.push({ pos: [x, y + 14.1 * s, z], s: [5.4 * s, 5.6 * s, 5.4 * s], rot: [0, 0, 0], farbe: '#3a2c55' }); for (let i = 0; i < 4; i++) { k(0.7, 1.1, 0.12, (i % 2 ? 1 : -1) * 0.95, 1.4 + i * 1.3, 2.24, '#2c1f36'); (i % 3 ? S.W : S.F).push(K(0.5 * s, 0.86 * s, 0.1 * s, x + (i % 2 ? 1 : -1) * 0.95 * s, y + (1.52 + i * 1.3) * s, z + 2.3 * s, i % 3 ? '#ffd27a' : '#1f1a38')); }
  const c = document.createElement('canvas'); c.width = c.height = 512; const q = c.getContext('2d'); q.fillStyle = '#2c1f36'; q.beginPath(); q.arc(256, 256, 254, 0, 7); q.fill(); q.fillStyle = '#ffe6a8'; q.beginPath(); q.arc(256, 256, 222, 0, 7); q.fill(); q.fillStyle = '#3a2440'; for (let i = 0; i < 12; i++) { q.save(); q.translate(256, 256); q.rotate((i * PI) / 6); q.fillRect(-9, -208, 18, i % 3 ? 34 : 58); q.restore(); } for (const [w, l, d] of [[(stunde % 12) * 30, 120, 24], [(stunde % 1) * 360, 178, 15]]) { q.save(); q.translate(256, 256); q.rotate((w * PI) / 180); q.beginPath(); q.moveTo(-d / 2, 22); q.lineTo(d / 2, 22); q.lineTo(2, -l); q.lineTo(-2, -l); q.closePath(); q.fill(); q.restore(); } q.beginPath(); q.arc(256, 256, 20, 0, 7); q.fill();
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.CircleGeometry(1.75 * s, 40), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: new THREE.Color('#ffd890'), emissiveIntensity: 0.5, transparent: true, roughness: 0.8 })); m.position.set(x, y + 8.9 * s, z + 2.27 * s); g.add(m); void bau;
}
/** Rundes Verbotsschild „NO WHISTLING“: durchgestrichene Note, darunter Texttafel. */
function verbotsschild(ctx, g, S, x, z, dreh = 0, h = 2.0) {
  const { THREE, bau } = ctx, q = new THREE.Group(); q.position.set(x, 0, z); q.rotation.y = (dreh * PI) / 180; q.add(bau.kiste(0.1, h + 0.5, 0.1, '#6a5f80', { pos: [0, (h + 0.5) / 2, -0.06] }));
  const tex = bau.canvasTextur('pfeifverbot', 512, 512, (c) => { c.fillStyle = '#c8202c'; c.beginPath(); c.arc(256, 256, 252, 0, 7); c.fill(); c.fillStyle = '#fff6ea'; c.beginPath(); c.arc(256, 256, 196, 0, 7); c.fill(); c.fillStyle = '#1d1826'; for (const [X, Y] of [[196, 336], [322, 306]]) { c.save(); c.translate(X, Y); c.rotate(-0.35); c.beginPath(); c.ellipse(0, 0, 40, 29, 0, 0, 7); c.fill(); c.restore(); } c.fillRect(220, 170, 15, 168); c.fillRect(346, 140, 15, 168); c.beginPath(); c.moveTo(220, 170); c.lineTo(361, 138); c.lineTo(361, 178); c.lineTo(220, 210); c.fill(); c.strokeStyle = '#c8202c'; c.lineWidth = 46; c.beginPath(); c.moveTo(118, 118); c.lineTo(394, 394); c.stroke(); });
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.52, 36), bau.material('#ffffff', { rau: 0.6, map: tex, eigen: true, leuchten: 0.12 })); m.position.set(0, h + 0.42, 0.012); q.add(m, bau.kiste(1.36, 0.36, 0.05, '#fff6ea', { rund: 0.03, pos: [0, h - 0.32, 0] }));
  const t2 = ctx.textTextur({ text: 'NO WHISTLING', farbe: '#c8202c', breite: 1024, hoehe: 240, polster: 0.04, schrift: 'lilita', zeilen_max: 1 }), n = new THREE.Mesh(new THREE.PlaneGeometry(1.28, 0.3), new THREE.MeshStandardMaterial({ map: t2, transparent: true, roughness: 0.8 })); n.position.set(0, h - 0.32, 0.032); q.add(n); g.add(q); return q;
}
const boden = (ctx, r, L, x0, x1, z0, z1, farben, k = 0.82) => { for (let x = x0; x < x1; x += k) for (let z = z0; z < z1; z += k) L.push({ pos: [x + (Math.round(z / k) % 2) * k * 0.5, -0.1 + r() * 0.035, z], s: [k * 0.95, 0.2, k * 0.93], rot: 0, farbe: hellig(pick(r, farben), (r() - 0.5) * 0.08) }); };

registriereOrt({
  name: 'gruselstadt', aliase: ['spooky_town', 'geisterstadt'],
  beschreibung: 'Enge Gasse einer unheimlichen Kleinstadt: schiefe Fachwerkhäuser, leuchtende Fenster, krumme Laternen, Kopfsteinpflaster, Uhrturm am Ende, Schilder „NO WHISTLING“. „fenster“ = Anteil heller Fenster, „laternen“ = wie viele Laternen-Paare vorn noch brennen (6 = alle, 0 = dunkel). Mond = Requisit „mondauge“.',
  art: 'aussen', standard_licht: 'gruselnacht', schatten_radius: 13, kamera_grenzen: { min: [-3.4, 0.2, -22], max: [3.4, 14, 15] },
  parameter: { fenster: { typ: 'zahl', min: 0, max: 1, standard: 0.65, beschreibung: 'Anteil heller Fenster' }, laternen: { typ: 'ganzzahl', min: 0, max: 6, standard: 6, beschreibung: 'brennende Laternen-Paare, von vorn gezählt' }, schilder: { typ: 'bool', standard: true, beschreibung: 'Schilder „NO WHISTLING“' }, uhrzeit: { typ: 'zahl', min: 0, max: 12, standard: 9, beschreibung: 'Uhrzeit am Turm (9.5 = halb zehn)' } },
  spots: { mitte: spot([0, 0, 1.5], 0, 'stehen', 'Gassenmitte'), links: spot([-1.6, 0, 1.2], 25, 'stehen', 'links'), rechts: spot([1.6, 0, 1.2], -25, 'stehen', 'rechts'), hinten: spot([0, 0, -8], 0, 'stehen', 'weiter hinten'), weit: spot([0, 0, -17], 0, 'stehen', 'ganz hinten vor dem Uhrturm'), schild: spot([-2.35, 0, 2.6], 20, 'stehen', 'beim Schild'), haustuer: spot([2.0, 0.2, -0.75], -35, 'stehen', 'auf der Stufe vor der Haustür der Schwestern (rechts)', 0.2) },
  ansichten: { totale: { pos: [0, 2.2, 10.5], blick: [0, 3.4, -10], fov: 52, beschreibung: 'die ganze Gasse mit Uhrturm' }, turm: { pos: [0, 1.4, 3], blick: [0, 9, -24], fov: 50, beschreibung: 'Blick hinauf zum Uhrturm' } },
  baue(ctx, o) {
    const { THREE, zufall: r } = ctx, g = new THREE.Group(), S = neu(), an = o.fenster;
    const gr = new THREE.Mesh(new THREE.CircleGeometry(120, 40), ctx.bau.material('#33284a', { rau: 1 })); gr.rotation.x = -PI / 2; gr.position.y = -0.2; gr.receiveShadow = true; g.add(gr);
    boden(ctx, r, S.L, -3.9, 4.1, -27, 11, ['#564a6c', '#4d4362', '#615576', '#584a66']); for (const sx of [-1, 1]) for (let z = -26; z < 11; z += 1.3) S.L.push(K(0.7, 0.24, 1.26, sx * 3.55, -0.05, z, hellig('#6d6184', (r() - 0.5) * 0.1)));
    for (const sx of [-1, 1]) for (let i = 0; i < 8; i++) { if (sx > 0 && i === 2) continue; const z = 8.6 - i * 4.7 - (sx > 0 ? 1.2 : 0); spukhaus(r, S, [sx * (6.1 + r() * 0.5), 0, z], { b: 3.9 + r() * 0.6, h: 5.2 + r() * 2.6, dreh: sx * -(66 + r() * 12), an }); }
    // Haus der Schwestern (rechts vorn, türkise Tür)
    spukhaus(r, S, [4.55, 0, -2.6], { b: 4.0, h: 5.6, t: 4.0, dreh: -42, schief: 1.5, an: Math.min(1, an * 1.3), wand: '#8a6f94', dach: '#46305a', tuerfarbe: '#23a3a3' });
    for (const [x, z, h] of [[-9, -31, 8], [9.5, -30, 9], [-15, -24, 10], [15.5, -22, 9], [-13, -38, 12], [13, -40, 11]]) spukhaus(r, S, [x, 0, z], { b: 5, h, t: 5, dreh: (r() - 0.5) * 30, an, tuer: false }); uhrturm(ctx, g, S, 0.4, 0, -31, 1.15, o.uhrzeit);
    const n = Math.round(o.laternen); for (let i = 0; i < 6; i++) for (const sx of [-1, 1]) laterne(ctx, g, S, sx * 3.1, 4.6 - i * 5 + (sx > 0 ? -2.2 : 0), i < n, i < 2, sx > 0 && i % 2 ? '#ff9ad8' : '#ffc65a');
    if (o.schilder) { verbotsschild(ctx, g, S, -2.75, 2.1, 22, 2.0); verbotsschild(ctx, g, S, 2.8, -8.5, -18, 2.2); verbotsschild(ctx, g, S, -2.9, -13, 14, 2.2); }
    giessen(ctx, g, S);
    if (o.laternen > 0) { punktlicht(ctx, g, [-2.4, 1.6, -4.5], { farbe: '#ff5ab8', basis: 7, weite: 8, abfall: 1.5 }); punktlicht(ctx, g, [2.6, 1.8, -9.5], { farbe: '#4fe0ff', basis: 7, weite: 9, abfall: 1.5 }); } return g;
  },
});

registriereOrt({
  name: 'gruseldaecher', aliase: ['spooky_rooftops', 'daecher_nacht'],
  beschreibung: 'Hoch über der Gruselstadt: breites, flaches Dach als Bühne für Kämpfe (9 × 6 m) mit Brüstung und zwei Schornsteinen, dahinter ein Meer aus schiefen Dächern mit hellen Dachfenstern und der Uhrturm links. Spots „first“ (Nachbardach hinten, erhöht) und „turm“ (oben auf dem Uhrturm). Mond = Requisit „mondauge“.',
  art: 'aussen', standard_licht: 'gruselnacht', schatten_radius: 12, kamera_grenzen: { min: [-9, 0.15, -9], max: [9, 14, 16] },
  parameter: { fenster: { typ: 'zahl', min: 0, max: 1, standard: 0.55, beschreibung: 'Anteil heller Dachfenster' }, truemmer: { typ: 'bool', standard: false, beschreibung: 'kaputte Ziegel, ein Schornstein umgestürzt (nach dem Kampf)' }, uhrzeit: { typ: 'zahl', min: 0, max: 12, standard: 11.9, beschreibung: 'Uhrzeit am Turm' } },
  spots: { mitte: spot([0, 0, 0.6], 0, 'stehen', 'Dachmitte'), links: spot([-2.2, 0, 0.6], 40, 'stehen', 'links'), rechts: spot([2.2, 0, 0.6], -40, 'stehen', 'rechts'), vorne: spot([0, 0, 2.2], 180, 'stehen', 'vorn, Blick nach hinten'), kamin_links: spot([-3.5, 2.06, -1.7], 20, 'stehen', 'oben auf dem linken Schornstein', 2.06), kamin_rechts: spot([3.6, 1.86, -1.9], -20, 'stehen', 'oben auf dem rechten Schornstein', 1.86), first: spot([1.6, 1.62, -7.6], 0, 'stehen', 'First des Nachbardachs hinten', 1.62), turm: spot([-8.2, 13.75, -20.4], 25, 'stehen', 'oben auf dem Dachfirst des Uhrturms', 13.75) },
  ansichten: { totale: { pos: [0, 2.6, 9.5], blick: [0, 2.6, -6], fov: 50, beschreibung: 'Dachbühne mit Dächermeer' } },
  baue(ctx, o) {
    const { THREE, zufall: r } = ctx, g = new THREE.Group(), S = neu(), an = o.fenster;
    const tief = new THREE.Mesh(new THREE.CircleGeometry(140, 40), ctx.bau.material('#2a1d44', { rau: 1 })); tief.rotation.x = -PI / 2; tief.position.y = -11; g.add(tief);
    S.L.push(K(9.6, 9, 6.8, 0, -9.3, 0.3, '#5a4a72')); for (let x = -4.4; x <= 4.4; x += 0.8) for (let z = -2.7; z <= 3.4; z += 0.62) { if (o.truemmer && r() < 0.16) continue; S.L.push({ pos: [x + (Math.round(z / 0.62) % 2) * 0.4, -0.13 + r() * 0.03, z], s: [0.77, 0.24, 0.6], rot: [o.truemmer ? (r() - 0.5) * 14 : 0, 0, o.truemmer ? (r() - 0.5) * 10 : 0], farbe: hellig(pick(r, ['#54416f', '#4b3a66', '#5e4a78']), (r() - 0.5) * 0.08) }); }
    for (let x = -4.6; x <= 4.7; x += 0.78) if (!o.truemmer || r() < 0.7) S.L.push(K(0.74, 0.42, 0.34, x, -0.02, -3.15, hellig('#6f5f8c', (r() - 0.5) * 0.1))); for (const sx of [-1, 1]) for (let z = -2.8; z <= 3.4; z += 0.78) if (!o.truemmer || r() < 0.75) S.L.push(K(0.34, 0.42, 0.74, sx * 4.85, -0.02, z, hellig('#6f5f8c', (r() - 0.5) * 0.1)));
    for (const [x, z, h] of [[-3.5, -1.7, 1.9], [3.6, -1.9, 1.7]]) { const um = o.truemmer && x > 0, H = um ? 0.6 : h; for (let y = 0; y < H; y += 0.32) for (const [dx, dz] of [[-0.24, 0.24], [0.24, 0.24], [-0.24, -0.24], [0.24, -0.24]]) S.L.push(K(0.47, 0.3, 0.47, x + dx, y, z + dz, hellig('#8a5a62', (r() - 0.5) * 0.14))); if (!um) S.L.push(K(1.16, 0.16, 1.16, x, h, z, '#5a3f56')); else for (let i = 0; i < 14; i++) S.L.push({ pos: [x - 0.4 + (r() - 0.5) * 2, 0.16, z + 1 + (r() - 0.5) * 2], s: [0.46, 0.3, 0.3], rot: [r() * 90, r() * 180, r() * 40], farbe: hellig('#8a5a62', (r() - 0.5) * 0.14) }); }
    // Dächermeer: Nachbarhäuser stehen tiefer, das erste (First-Spot) direkt dahinter
    spukhaus(r, S, [1.6, -7.2, -9.4], { b: 5, h: 5, t: 5.4, dreh: 90, schief: 0, an, tuer: false }); for (let i = 0; i < 34; i++) { const a = -1.15 + (2.3 * ((i * 13) % 34)) / 34, d = 15 + ((i * 7) % 34) * 1.1, x = Math.sin(a) * d, z = -Math.cos(a) * d; if (Math.abs(x + 8.2) < 5 && z < -13 && z > -26) continue; spukhaus(r, S, [x, -11 + r() * 1.6, z], { b: 4.4 + r() * 1.6, h: 5.4 + r() * 3, t: 5, dreh: (r() - 0.5) * 80, an, tuer: false }); }
    for (const [x, z] of [[-10, 1], [10.4, 0], [-10.6, -6.5], [10.8, -7]]) spukhaus(r, S, [x, -9, z], { b: 5, h: 6.5, t: 5, dreh: x < 0 ? 60 : -60, an, tuer: false }); uhrturm(ctx, g, S, -8.2, -8.2, -21.5, 1.12, o.uhrzeit); giessen(ctx, g, S);
    punktlicht(ctx, g, [-4.4, 1.2, 2.6], { farbe: '#ff5ab8', basis: 6, weite: 8, abfall: 1.5 }); punktlicht(ctx, g, [4.6, 1.2, 2.2], { farbe: '#4fe0ff', basis: 6, weite: 8, abfall: 1.5 }); return g;
  },
});
void keineVerdeckung;
