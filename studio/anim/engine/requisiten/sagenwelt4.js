// Zweite Ladung Requisiten für „Monkey King 3“ (093, 23.12.2026): Speerkranz (erstes Bild), Soldaten im Flug, Pfirsich-Berg, Rangtafel,
// Himmelsthron mit Versteck, Fesselpfahl, Riesenwächter aus Pappe, Wolkendecke, Nudelsuppe, Marshmallow-Stab. Eigene Entwürfe.
import { registriereRequisit } from '../registry.js';
import { grundzustand, keineVerdeckung, instanzen } from '../bibliothek/teile.js';
import { K, wuerfel, saeule, PI } from '../bibliothek/sagen.js';
import { hellig } from '../farben.js';

const F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung }), Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung }), GZ = (min, max, standard, beschreibung) => ({ typ: 'ganzzahl', min, max, standard, beschreibung }), B = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung }), W = (werte, standard, beschreibung) => ({ typ: 'wahl', werte, standard, beschreibung });
const klemm = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), sanft = (u) => { const x = klemm(u); return x * x * (3 - 2 * x); };
// Umkehrung der Sanft-Kurve des Effekts „oeffnen“ (macht aus k wieder gleichmäßig laufende Zeit)
const gleich = (k) => 0.5 - Math.sin(Math.asin(klemm(1 - 2 * k, -1, 1)) / 3);
const leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const GOLD = '#f2b632', ROT = '#a81f1c';
const ANIM = (g, t) => { grundzustand(g, t); if (g.userData.tick) g.userData.tick(t); };

// ---------------------------------------------------------------- Speerkranz
registriereRequisit({
  name: 'speerkranz', aliase: ['spear_ring'], beschreibung: 'Viele Speere, die von allen Seiten auf einen Punkt zeigen (Ursprung = der Punkt, z. B. auf Gesichtshöhe). Effekt „oeffnen“ mit zu=true stößt sie bis kurz vor das Ziel; offen = weit weg. Zittern leicht.', groesse: 3,
  parameter: { anzahl: GZ(2, 24, 10, 'Speere'), radius: Z(0.2, 3, 0.62, 'Abstand der Spitzen vom Ziel (zu)'), weite: Z(0.2, 8, 2.4, 'so weit sind sie offen zusätzlich weg'), laenge: Z(0.8, 6, 2.6, 'Speerlänge'), winkel_von: Z(-180, 180, -22, 'Bogen von (Grad, 0 = rechts, 90 = oben)'), winkel_bis: Z(-180, 360, 202, 'Bogen bis'), tiefe: Z(0, 1.4, 0.5, 'wie stark sie auch von vorn/hinten kommen'), offen: Z(0, 1, 1, 'Grundzustand'), dicke: Z(0.4, 3, 1, 'Dicke'), farbe: F('#e8f2ff', 'Spitzen'), band: F('#d62f28', 'Quasten') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), S = [], Y = new THREE.Vector3(0, 1, 0), d = o.dicke, m = { metall: 0.5, rau: 0.25, leuchten: 0.18, leucht_farbe: o.farbe };
    for (let i = 0; i < o.anzahl; i++) {
      const a = ((o.winkel_von + ((o.winkel_bis - o.winkel_von) * i) / Math.max(1, o.anzahl - 1)) * PI) / 180, z = (i % 2 ? 0.75 : -0.9) * o.tiefe * (0.7 + 0.5 * r()), v = new THREE.Vector3(Math.cos(a), Math.sin(a), z).normalize(), w = new THREE.Group(), L = o.laenge;
      w.add(leg(bau.zylinder(0.032 * d, 0.04 * d, L * 0.84, '#8a3a24', { segmente: 10, rau: 0.5 }), 0, -L * 0.58, 0), leg(bau.zylinder(0.055 * d, 0.055 * d, 0.09, GOLD, { segmente: 10, metall: 0.5 }), 0, -0.36, 0), leg(bau.kiste(0.13 * d, 0.2, 0.05 * d, o.farbe, { ...m, rund: 0.02 }), 0, -0.24, 0), leg(bau.kiste(0.095 * d, 0.095 * d, 0.045 * d, o.farbe, { ...m, rund: 0.01 }), 0, -0.1, 0, 0, 0, PI / 4), leg(bau.kiste(0.045 * d, 0.13, 0.03 * d, '#ffffff', { ...m, rund: 0.01 }), 0, -0.065, 0));
      for (let q = 0; q < 4; q++) w.add(leg(bau.kiste(0.035, 0.2, 0.035, o.band, { rund: 0.012 }), 0.06 * Math.sin(q * 1.57), -0.5, 0.06 * Math.cos(q * 1.57), 0.22 * Math.cos(q * 1.57), 0, -0.22 * Math.sin(q * 1.57)));
      w.quaternion.setFromUnitVectors(Y, v.clone().multiplyScalar(-1)); g.add(w); S.push({ w, v, p: r() * 6, e: 0.75 + 0.5 * r() });
    }
    let k = o.offen; g.userData.offen_standard = o.offen; g.userData.oeffnen = (q) => { k = q; for (const s of S) { const e = o.radius + o.weite * s.e * Math.max(-0.04, k) + (s.z || 0); s.w.position.copy(s.v).multiplyScalar(e); } };
    g.userData.tick = (t) => { for (const s of S) { s.z = 0.018 * Math.sin(t * 23 + s.p) + 0.02 * Math.sin(t * 7 + s.p * 2); s.w.position.copy(s.v).multiplyScalar(o.radius + o.weite * s.e * k + s.z); } };
    return keineVerdeckung(g);
  },
  animiere: ANIM,
});

// ---------------------------------------------------------------- Soldaten im Flug
const TRUPP = { himmel: { haut: ['#f6d2b0', '#e6b98a', '#c98f62'], ruest: ['#cfd8e6', '#bcc8da'], kopf: '#f2b632', bein: '#2b5fb0' }, affen: { haut: ['#b8732f', '#c07d38', '#a9672a'], ruest: ['#f5b52e', '#eaa824'], kopf: '#d62f28', bein: '#7a1f1c' } };
registriereRequisit({
  name: 'soldatenflug', aliase: ['flying_soldiers', 'kegelsoldaten'], beschreibung: 'Reihen kleiner Himmelssoldaten, die mit dem Effekt „oeffnen“ (federn aus, dauer = „flugzeit“) im hohen Bogen davonfliegen wie Kegel: „schlag“ links/rechts = der Schlag fegt durch die Reihen, mitte = Explosion nach außen. Landen weich auf den Wolken (nichts passiert ihnen).', groesse: 6,
  parameter: { art: W(['himmel', 'affen'], 'himmel', 'wer fliegt'), reihen: GZ(1, 16, 5, 'Reihen'), spalten: GZ(1, 24, 12, 'je Reihe'), abstand: Z(0.2, 4, 1.2, 'Abstand'), hoehe: Z(0.1, 4, 1.7, 'Größe'), schlag: W(['links', 'rechts', 'mitte'], 'links', 'Schlagrichtung: der Schlag kommt von …'), wucht: Z(0.1, 8, 1, 'Flugweite'), flugzeit: Z(0.3, 6, 1.6, 'Sekunden für den ganzen Flug'), tempo: Z(0, 6, 1.4, 'Marschieren davor'), fall: Z(0, 40, 9, 'Schwerkraft'), boden: Z(-60, 60, 0, 'Höhe, auf der sie landen') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), C = TRUPP[o.art], E = [], T = { torso: [], kopf: [], hut: [], bein: [], auge: [] }, s = o.hoehe / 1.7, OFF = [];
    const X = ((o.spalten - 1) / 2) * o.abstand || 1, pick = (a) => a[Math.floor(r() * a.length) % a.length];
    for (let j = 0; j < o.reihen; j++) for (let i = 0; i < o.spalten; i++) {
      const x = (i - (o.spalten - 1) / 2 + (j % 2) * 0.5) * o.abstand, z = -j * o.abstand, w = o.wucht * Math.sqrt(o.hoehe) * 1.5; let v, q;
      if (o.schlag === 'mitte') { const d = Math.hypot(x, z + ((o.reihen - 1) * o.abstand) / 2) || 0.1, zz = z + ((o.reihen - 1) * o.abstand) / 2; v = [(x / d) * (2 + 4 * r()) * w, (3.4 + 3 * r()) * w, (zz / d) * (2 + 4 * r()) * w]; q = 0.3 * (d / (X * 1.3)); } else { const si = o.schlag === 'links' ? 1 : -1; v = [si * (1.6 + 4.2 * r()) * w, (3 + 3.6 * r()) * w, (r() - 0.35) * 3.4 * w]; q = 0.5 * klemm((si * x + X) / (2 * X)); }
      E.push({ x, z, v, q, ax: [r() - 0.5, r() - 0.5, r() - 0.5], om: 5 + 9 * r(), ph: r() * 6.28 });
    }
    const add = (k, ii, x, y, z, b, h, t, farbe) => T[k].push({ pos: [0, -9999, 0], s: [b * s, h * s, t * s], farbe, ii, o: [x * s, (y - 0.9) * s, z * s] });
    E.forEach((e, ii) => { const hf = pick(C.haut), rf = pick(C.ruest); add('torso', ii, 0, 0.93, 0, 0.6, 0.56, 0.34, rf); for (const q of [-1, 1]) { add('torso', ii, q * 0.4, 0.98, 0.03, 0.2, 0.5, 0.22, q < 0 ? hf : rf); add('bein', ii, q * 0.15, 0.33, 0, 0.24, 0.66, 0.27, C.bein); add('auge', ii, q * 0.1, 1.46, 0.215, 0.055, 0.1, 0.02, '#23160f'); } add('kopf', ii, 0, 1.43, 0, 0.46, 0.42, 0.42, hf); add('hut', ii, 0, 1.68, 0, 0.52, 0.16, 0.48, C.kopf); add('hut', ii, 0, 1.82, 0, 0.12, 0.16, 0.12, '#d62f28'); add('auge', ii, 0, 1.33, 0.215, 0.12, 0.09, 0.02, '#5a1f1a'); });
    const I = []; for (const [k, L] of Object.entries(T)) { const m = instanzen(ctx, bau.kiste(1, 1, 1, '#fff', { rund: 0.1 }).geometry, bau.material('#ffffff', { rau: k === 'torso' || k === 'hut' ? 0.5 : 0.85, metall: k === 'torso' || k === 'hut' ? 0.25 : 0 }), L, { farben: true, schatten: true }); m.frustumCulled = false; I.push([m, L]); g.add(m); }
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), O = new THREE.Vector3(), SK = new THREE.Vector3(), A = E.map((e) => new THREE.Vector3(...e.ax).normalize()); void OFF;
    let k = 0; g.userData.oeffnen = (q) => { k = q; }; g.userData.offen_standard = 0;
    g.userData.tick = (t) => {
      const zeit = gleich(klemm(k)) * o.flugzeit, Z0 = E.map((e, i) => { let ta = Math.max(0, zeit - e.q * o.flugzeit * 0.8); const y0 = 0.9 * s; const disc = e.v[1] ** 2 + 2 * o.fall * (y0 - (o.boden + 0.3 * s)), tl = o.fall > 0 ? (e.v[1] + Math.sqrt(Math.max(0, disc))) / o.fall : 1e9; ta = Math.min(ta, tl); const huepf = ta > 0 ? 0 : Math.abs(Math.sin(t * o.tempo * 4.4 + e.ph * 0.25)) * 0.075 * s; Q.setFromAxisAngle(A[i], ta * e.om); return { p: [e.x + e.v[0] * ta, y0 + e.v[1] * ta - 0.5 * o.fall * ta * ta + huepf, e.z + e.v[2] * ta], q: Q.clone() }; });
      for (const [m, L] of I) { L.forEach((q, i) => { const z = Z0[q.ii]; O.set(...q.o).applyQuaternion(z.q); P.set(z.p[0] + O.x, z.p[1] + O.y, z.p[2] + O.z); M.compose(P, z.q, SK.set(...q.s)); m.setMatrixAt(i, M); }); m.instanceMatrix.needsUpdate = true; }
    };
    return keineVerdeckung(g);
  },
  animiere: ANIM,
});

// ---------------------------------------------------------------- Pfirsich-Berg
registriereRequisit({
  name: 'pfirsichberg', aliase: ['peach_mountain'], beschreibung: 'Berg aus angebissenen Pfirsichen und Kernen, der mit dem Effekt „oeffnen“ in die Höhe wächst (oben kann eine Figur sitzen: hoehe = Gipfel).', groesse: 3,
  parameter: { hoehe: Z(0.4, 8, 2.0, 'Höhe'), radius: Z(0.4, 8, 1.9, 'Radius unten'), anzahl: GZ(20, 700, 300, 'Teile'), offen: Z(0, 1, 0, 'Grundzustand') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), P = [], L = { a: [], b: [], c: [] };
    for (let i = 0; i < o.anzahl; i++) { const u = i / o.anzahl, y = o.hoehe * (1 - Math.sqrt(1 - u * 0.985)), R = o.radius * (1 - y / o.hoehe) + 0.06, a = i * 2.39996, d = R * (0.72 + 0.32 * r()), s = 0.13 + 0.07 * r(); P.push({ x: Math.sin(a) * d, y: y + s * 0.5, z: Math.cos(a) * d, s, u, art: r() < 0.62 ? 'a' : 'b', rot: r() * 360 }); }
    P.forEach((p) => { L[p.art].push({ pos: [p.x, p.y, p.z], s: p.art === 'a' ? [p.s * 1.05, p.s, p.s * 1.05] : [p.s * 0.55, p.s * 0.72, p.s * 0.55], rot: p.rot, farbe: p.art === 'a' ? ['#ffa07a', '#ff8f8a', '#ffbd7a', '#ff7f7a'][Math.floor(r() * 4)] : ['#8a4a24', '#a35c2e'][Math.floor(r() * 2)], p }); if (p.art === 'a') L.c.push({ pos: [p.x + Math.sin(p.rot) * p.s * 0.75, p.y + p.s * 0.45, p.z + Math.cos(p.rot) * p.s * 0.75], s: [p.s * 0.62, p.s * 0.55, p.s * 0.62], rot: 0, farbe: '#fff0cf', p }); });
    const I = Object.values(L).map((l) => { const m = instanzen(ctx, bau.kugel(1, '#ffffff', { detail: 1 }).geometry, bau.material('#ffffff', { rau: 0.7, leuchten: 0.06, leucht_farbe: '#ffb090' }), l, { farben: true, schatten: true }); m.frustumCulled = false; g.add(m); return [m, l]; });
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), V = new THREE.Vector3(), SK = new THREE.Vector3();
    g.userData.offen_standard = o.offen; g.userData.oeffnen = (k) => { for (const [m, l] of I) { l.forEach((e, i) => { const f = klemm((k * 1.12 - e.p.u) / 0.12), s = f <= 0 ? 0.0001 : sanft(f) * (1 + 0.35 * Math.sin(f * PI)); V.set(e.pos[0], e.pos[1] + (1 - f) * 0.7, e.pos[2]); M.compose(V, q, SK.set(e.s[0] * s, e.s[1] * s, e.s[2] * s)); m.setMatrixAt(i, M); }); m.instanceMatrix.needsUpdate = true; } };
    return keineVerdeckung(g);
  },
  animiere: ANIM,
});

// ---------------------------------------------------------------- Rangtafel
registriereRequisit({
  name: 'rangtafel', aliase: ['rank_board'], beschreibung: 'Turmhohe goldene Tafel mit einer Rangliste (Zeilen mit „|“, je Zeile „Nummer Titel“). Ein leuchtender Rahmen wandert mit dem Effekt „oeffnen“ von der ersten bis zur letzten Zeile. Ursprung = Mitte unten.', groesse: 6,
  parameter: { titel: { typ: 'text', max_laenge: 24, standard: 'RANKS OF HEAVEN', beschreibung: 'Überschrift' }, text: { typ: 'text', max_laenge: 400, standard: '1 KING OF HEAVEN|2 THE GENERAL|3 STAR WARRIORS|500 CLOUD PAINTER|2,041 DOOR HOLDER|7,777 SOUP TASTER|9,998 THE MOP|9,999 THE HORSES|10,000 HORSE MANAGER', beschreibung: 'Zeilen' }, breite: Z(1, 6, 2.6, 'Breite'), hoehe: Z(2, 16, 6.4, 'Höhe'), farbe: F('#7a1f1c', 'Tafel'), rahmen: B(true, 'leuchtender Rahmen') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), z = String(o.text).split('|'), H = o.hoehe, BR = o.breite, px = 1024, py = Math.min(4096, Math.round((px * H) / BR)), kopf = 0.12, zh = (1 - kopf - 0.02) / z.length;
    g.add(bau.kiste(BR + 0.24, H + 0.24, 0.16, GOLD, { rund: 0.06, metall: 0.45, rau: 0.35, pos: [0, 0.5 + H / 2, -0.1] }), leg(bau.kugel(0.2, GOLD, { detail: 2, metall: 0.4 }), 0, H + 0.82, -0.1)); for (const s of [-1, 1]) g.add(bau.kiste(0.2, H + 1.0, 0.24, '#a8261f', { rund: 0.05, pos: [s * (BR / 2 + 0.16), (H + 1.0) / 2, -0.12] }));
    const tex = bau.canvasTextur(`rangtafel|${o.titel}|${o.text}|${BR}|${H}|${o.farbe}`, px, py, (x, b, h) => { x.fillStyle = o.farbe; x.fillRect(0, 0, b, h); x.textBaseline = 'middle'; x.textAlign = 'center'; const setz = (s, fs, maxb) => { x.font = `${fs}px "Lilita One", sans-serif`; const w = x.measureText(s).width; if (w > maxb) { fs *= maxb / w; x.font = `${fs}px "Lilita One", sans-serif`; } }; x.fillStyle = '#ffd85a'; setz(o.titel, h * kopf * 0.52, b * 0.88); x.fillText(o.titel, b / 2, h * kopf * 0.52); x.fillRect(b * 0.06, h * kopf * 0.92, b * 0.88, 8);
      z.forEach((s, i) => { const m = s.indexOf(' '), nr = s.slice(0, m), t = s.slice(m + 1), y = h * (kopf + zh * (i + 0.5)); x.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.10)'; x.fillRect(0, y - (h * zh) / 2, b, h * zh); x.textAlign = 'left'; x.fillStyle = '#ffd85a'; setz(nr, h * zh * 0.34, b * 0.24); x.fillText(nr, b * 0.05, y - h * zh * 0.2); x.fillStyle = '#fff4dc'; setz(t, h * zh * 0.46, b * 0.9); x.fillText(t, b * 0.05, y + h * zh * 0.16); }); });
    const p = new THREE.Mesh(new THREE.PlaneGeometry(BR, H), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75 })); p.position.set(0, 0.5 + H / 2, 0.0); g.add(p);
    const ra = new THREE.Group(), rm = { leuchten: 1.3, leucht_farbe: '#ffc02e' }, rh = H * zh * 0.94; ra.add(bau.kiste(BR + 0.3, 0.07, 0.1, '#ffd23f', { ...rm, pos: [0, rh / 2, 0] }), bau.kiste(BR + 0.3, 0.07, 0.1, '#ffd23f', { ...rm, pos: [0, -rh / 2, 0] })); for (const s of [-1, 1]) ra.add(bau.kiste(0.07, rh, 0.1, '#ffd23f', { ...rm, pos: [s * (BR / 2 + 0.12), 0, 0] })); ra.visible = o.rahmen; g.add(ra);
    const yy = (i) => 0.5 + H * (1 - kopf - zh * (i + 0.5)); g.userData.offen_standard = 0; g.userData.oeffnen = (k) => { const u = klemm(k, 0, 1.02) * (z.length - 1); ra.position.set(0, yy(u), 0.05); };
    return keineVerdeckung(g);
  },
  animiere: ANIM,
});

// ---------------------------------------------------------------- Himmelsthron (mit Platz darunter)
registriereRequisit({
  name: 'himmelsthron', aliase: ['heaven_throne'], beschreibung: 'Goldener Thron (2.4 m breit, Sitz auf 1.25 m) mit hohen Beinen – darunter kann sich jemand verstecken. Ursprung = Boden, schaut nach +Z.', groesse: 3.6, parameter: { polster: F('#c8323a', 'Polster') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), m = { metall: 0.45, rau: 0.32 };
    g.add(bau.kiste(2.4, 0.2, 1.7, GOLD, { ...m, rund: 0.06, pos: [0, 1.12, 0] }), bau.kiste(1.9, 0.14, 1.35, o.polster, { rund: 0.06, pos: [0, 1.26, 0.06] }), bau.kiste(2.4, 2.7, 0.24, GOLD, { ...m, rund: 0.1, pos: [0, 2.5, -0.78] }), bau.kiste(1.8, 2.0, 0.28, o.polster, { rund: 0.1, pos: [0, 2.35, -0.75] }));
    for (const s of [-1, 1]) { g.add(bau.kiste(0.24, 1.04, 0.24, GOLD, { ...m, rund: 0.06, pos: [s * 1.05, 0.52, 0.68] }), bau.kiste(0.36, 0.16, 0.4, hellig(GOLD, -0.12), { ...m, rund: 0.06, pos: [s * 1.05, 0.08, 0.72] }), bau.kiste(0.24, 1.04, 0.24, GOLD, { ...m, rund: 0.06, pos: [s * 1.05, 0.52, -0.68] }), bau.kiste(0.26, 0.2, 1.5, GOLD, { ...m, rund: 0.07, pos: [s * 1.08, 1.86, 0] }), bau.kiste(0.2, 0.5, 0.2, GOLD, { ...m, rund: 0.05, pos: [s * 1.08, 1.5, 0.62] }), leg(bau.kugel(0.2, '#ff5a4a', { detail: 2, leuchten: 0.3 }), s * 1.08, 2.0, 0.72), leg(bau.kugel(0.24, GOLD, { detail: 2, ...m }), s * 1.05, 3.95, -0.78)); }
    g.add(leg(bau.kugel(0.42, '#ffe08a', { detail: 2, leuchten: 0.8, leucht_farbe: '#ffc23d' }), 0, 4.1, -0.78)); for (let i = 0; i < 9; i++) { const a = (i / 8) * PI; g.add(leg(bau.kiste(0.1, 0.34, 0.1, GOLD, { ...m, rund: 0.03 }), Math.cos(a) * 0.68, 4.1 + Math.sin(a) * 0.68, -0.78, 0, 0, a - PI / 2)); }
    for (let i = 0; i < 12; i++) g.add(bau.kiste(0.13, 0.16, 0.03, i % 2 ? '#ffd85a' : '#c8323a', { rund: 0.02, pos: [-0.88 + i * 0.16, 0.95, 0.84] })); return keineVerdeckung(g);
  },
});

// ---------------------------------------------------------------- Fesselpfahl
registriereRequisit({
  name: 'fesselpfahl', aliase: ['rope_pillar'], beschreibung: 'Rote Säule mit goldenen Ringen und dicken Seilen (Figur 0.42 m davor stellen, dann laufen die Seile um den Bauch).', groesse: 3.4, parameter: { seile: GZ(1, 8, 4, 'Seilwindungen'), breite: Z(0.3, 2, 0.56, 'Seilradius'), tief: Z(0.1, 3, 0.62, 'Höhe des untersten Seils') },
  baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(); g.add(saeule(ctx, 3.6, 0.28, '#a8261f', GOLD, 0, 0)); for (let i = 0; i < o.seile; i++) { const t = bau.torus(o.breite, 0.055, i % 2 ? '#d8b26a' : '#c79a50', { rau: 1 }); t.rotation.x = PI / 2 + (i % 2 ? 0.05 : -0.04); t.scale.set(1.0, 0.86, 1); t.position.set(0, o.tief + i * 0.125, 0.4); g.add(t); } return keineVerdeckung(g); },
});

// ---------------------------------------------------------------- Riesenwächter (innen hohl)
registriereRequisit({
  name: 'riesenwaechter', aliase: ['fake_giant_guard'], beschreibung: 'Furchterregender goldener Riesen-Wächter (4.3 m) mit Dämonenmaske – in Wahrheit nur eine hohle Pappfigur: Der Effekt „oeffnen“ klappt die Vorderseite wie zwei Türen auf, innen (Boden bei y = 0.2) steht dann ein kleiner Soldat (eigene Figur an dieselbe Stelle stellen).', groesse: 4.3,
  parameter: { farbe: F('#d9a02e', 'Rüstung'), maske: F('#b3261e', 'Maske'), auge: F('#fff04a', 'Augen'), offen: Z(0, 1, 0, 'Grundzustand') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), m = { metall: 0.4, rau: 0.35 }, d = hellig(o.farbe, -0.22), holz = '#b98a54';
    g.add(bau.kiste(2.2, 3.0, 0.1, holz, { rund: 0.02, rau: 1, pos: [0, 1.6, -0.6] }), bau.kiste(2.2, 0.12, 1.2, holz, { rund: 0.02, rau: 1, pos: [0, 0.1, 0] }), bau.kiste(2.2, 0.12, 1.2, holz, { rund: 0.02, rau: 1, pos: [0, 3.1, 0] })); for (const s of [-1, 1]) { g.add(bau.kiste(0.1, 3.0, 1.2, holz, { rund: 0.02, rau: 1, pos: [s * 1.06, 1.6, 0] }), bau.kiste(0.08, 2.9, 0.06, '#8a6236', { rund: 0.01, pos: [s * 0.5, 1.6, -0.53] })); g.add(leg(bau.kiste(0.74, 0.6, 1.3, o.farbe, { ...m, rund: 0.14 }), s * 1.42, 2.95, 0, 0, 0, -s * 0.2), bau.kiste(0.5, 1.5, 0.5, d, { ...m, rund: 0.1, pos: [s * 1.5, 1.95, 0.1] }), bau.kiste(0.6, 0.5, 0.6, '#3a2430', { rund: 0.12, pos: [s * 1.5, 1.1, 0.14] })); }
    const T = []; for (const s of [-1, 1]) { const t = new THREE.Group(); t.position.set(s * 1.12, 0, 0.62); const k = (b, h, ti, f, x, y, z, e = {}) => t.add(bau.kiste(b, h, ti, f, { ...m, rund: 0.05, ...e, pos: [x * s - s * 1.12, y, z] })); k(1.12, 1.55, 0.14, o.farbe, 0.56, 2.32, 0); k(0.8, 0.7, 0.12, hellig(o.farbe, 0.12), 0.5, 2.55, 0.1); k(1.12, 0.22, 0.18, '#7a1f1c', 0.56, 1.45, 0.04, { metall: 0 }); k(0.98, 0.62, 0.12, d, 0.56, 1.05, 0.02); k(0.72, 0.62, 0.16, '#3a2430', 0.6, 0.46, 0, { metall: 0 }); k(0.86, 0.22, 0.4, '#241820', 0.6, 0.14, 0.12, { metall: 0 }); t.add(leg(bau.kugel(0.2, '#ff5a3a', { detail: 2, leuchten: 0.4 }), s * 0.5 - s * 1.12, 2.55, 0.2)); g.add(t); T.push([t, s]); }
    const k = new THREE.Group(); k.position.set(0, 3.15, 0.1); k.add(bau.kiste(1.36, 1.12, 1.1, o.maske, { rund: 0.12, pos: [0, 0.56, 0] }), bau.kiste(1.5, 0.3, 1.24, o.farbe, { ...m, rund: 0.1, pos: [0, 1.14, 0] }), leg(bau.kiste(0.2, 0.5, 0.2, '#d62f28', { rund: 0.06 }), 0, 1.5, 0), bau.kiste(0.86, 0.26, 0.1, '#2a0d0d', { rund: 0.04, pos: [0, 0.24, 0.55] }));
    for (const s of [-1, 1]) k.add(leg(bau.kiste(0.36, 0.17, 0.08, o.auge, { rund: 0.04, leuchten: 1.4, leucht_farbe: o.auge }), s * 0.32, 0.72, 0.56, 0, 0, s * 0.32), leg(bau.kiste(0.44, 0.1, 0.12, '#2a0d0d', { rund: 0.03 }), s * 0.32, 0.88, 0.57, 0, 0, s * 0.42), leg(bau.kiste(0.11, 0.34, 0.1, '#fff4dc', { rund: 0.03 }), s * 0.3, 0.3, 0.62), leg(bau.kiste(0.16, 0.62, 0.16, '#f3e6cf', { rund: 0.05 }), s * 0.7, 1.45, 0, 0, 0, -s * 0.42)); g.add(k);
    let z = 0; g.userData.offen_standard = o.offen; g.userData.oeffnen = (q) => { z = q; for (const [t, s] of T) t.rotation.y = s * 2.15 * q; }; g.userData.tick = (t) => { k.rotation.z = 0.03 * Math.sin(t * 1.4) * (1 - z) + 0.09 * z * Math.sin(t * 13) * 0.4; k.rotation.x = 0.16 * z; }; return keineVerdeckung(g);
  },
  animiere: ANIM,
});

// ---------------------------------------------------------------- Wolkendecke
registriereRequisit({
  name: 'wolkendecke', aliase: ['cloud_floor'], beschreibung: 'Dichter Boden aus Wolken (Radius bis 60 m) für Riesen-Kämpfe: Der Effekt „oeffnen“ drückt die Wolken von der Mitte weg und reißt ein rundes Loch auf (Radius „loch“) – wie nach einem gewaltigen Schlag.', groesse: 20,
  parameter: { radius: Z(4, 90, 34, 'Radius der Decke'), anzahl: GZ(40, 900, 420, 'Wolkenballen'), loch: Z(1, 60, 12, 'Radius des Lochs'), korn: Z(0.2, 6, 1.4, 'Größe der Ballen'), farbe: F('#fff8f4', 'Wolken'), leucht: F('#ffeadd', 'Schimmer'), glut: Z(0, 2, 0.3, 'Stärke des Schimmers'), offen: Z(0, 1, 0, 'Grundzustand') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = []; for (let i = 0; i < o.anzahl; i++) { const a = i * 2.39996, d = o.radius * Math.sqrt((i + 0.5) / o.anzahl), s = o.korn * (0.8 + 0.8 * r()); L.push({ pos: [0, 0, 0], s: [s * 1.35, s * 0.72, s], a, d, y: -0.75 * s * 0.72 - 0.25 * r() * o.korn, p: r() * 6 }); }
    const m = instanzen(ctx, bau.kugel(1, '#ffffff', { detail: 2 }).geometry, bau.material(o.farbe, { rau: 1, leuchten: o.glut, leucht_farbe: o.leucht }), L, { schatten: false }); m.frustumCulled = false; m.receiveShadow = true; g.add(m);
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), V = new THREE.Vector3(), SK = new THREE.Vector3(); let k = o.offen; g.userData.offen_standard = o.offen; g.userData.oeffnen = (x) => { k = x; };
    g.userData.tick = (t) => { const h = o.loch * Math.max(0, k); L.forEach((e, i) => { const d = Math.sqrt(e.d * e.d + h * h), w = Math.exp(-(((d - h) / (0.35 * o.loch + 0.01)) ** 2)) * klemm(k * 3) * (1.2 - 0.6 * k); V.set(Math.sin(e.a) * d, e.y + 0.1 * o.korn * Math.sin(t * 0.7 + e.p) + w * o.korn * 1.1, Math.cos(e.a) * d); M.compose(V, q, SK.set(e.s[0], e.s[1] * (1 + 0.6 * w), e.s[2])); m.setMatrixAt(i, M); }); m.instanceMatrix.needsUpdate = true; };
    return keineVerdeckung(g);
  },
  animiere: ANIM,
});

// ---------------------------------------------------------------- Kleinkram
registriereRequisit({
  name: 'nudelsuppe', aliase: ['noodle_bowl'], beschreibung: 'Große Schüssel Nudelsuppe mit Stäbchen und Ei.', groesse: 0.5, griff: 'beide', parameter: { farbe: F('#2f6fd0', 'Schüssel') },
  baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(); g.add(leg(bau.zylinder(0.27, 0.15, 0.2, o.farbe, { segmente: 24, rau: 0.3 }), 0, 0.1, 0), leg(bau.zylinder(0.245, 0.245, 0.02, '#e8b45a', { segmente: 24 }), 0, 0.195, 0)); for (let i = 0; i < 9; i++) g.add(leg(bau.torus(0.05 + (i % 3) * 0.045, 0.014, '#fff0b8', { rau: 0.8 }), -0.04 + 0.03 * Math.sin(i * 2), 0.212 + (i % 2) * 0.01, 0.03 * Math.cos(i * 3), PI / 2 + 0.1 * Math.sin(i))); g.add(leg(bau.kugel(0.07, '#ffffff', { detail: 2 }), 0.11, 0.215, 0.05), leg(bau.kugel(0.04, '#ffb02e', { detail: 2 }), 0.115, 0.255, 0.07)); for (const s of [-1, 1]) g.add(leg(bau.zylinder(0.011, 0.011, 0.5, '#8a3a24', { segmente: 8 }), -0.1 + s * 0.02, 0.38, -0.03, -0.35, 0, 0.5)); return keineVerdeckung(g); },
});
registriereRequisit({
  name: 'amtshut', aliase: ['official_hat'], beschreibung: 'Loser schwarzer Beamtenhut mit zwei langen Flügeln (zum Wegwerfen oder Aufsetzen; Ursprung = Unterkante).', groesse: 0.8, griff: 'hand', parameter: { stein: F('#7fe8c0', 'Edelstein vorn') },
  baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(), q = '#1d1b26'; g.add(bau.kiste(0.5, 0.2, 0.44, q, { rund: 0.06, pos: [0, 0.1, 0] }), bau.kiste(0.4, 0.2, 0.3, q, { rund: 0.06, pos: [0, 0.28, -0.05] }), bau.kiste(0.12, 0.12, 0.05, o.stein, { rund: 0.03, leuchten: 0.4, pos: [0, 0.12, 0.23] })); for (const s of [-1, 1]) g.add(leg(bau.kiste(0.5, 0.08, 0.05, q, { rund: 0.03 }), s * 0.48, 0.14, -0.12, 0, 0, s * 0.08)); return keineVerdeckung(g); },
});
registriereRequisit({
  name: 'marshmallowstab', aliase: ['marshmallow_stick'], beschreibung: 'Langer Stock mit zwei Marshmallows an der Spitze (in der Hand, zeigt nach vorn).', groesse: 1.2, griff: 'hand', halte_versatz: [0, 0, 0.05], parameter: { braun: Z(0, 1, 0.4, 'wie stark geröstet') },
  baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(), f = hellig('#fff6e4', -0.3 * o.braun); q.add(leg(bau.zylinder(0.02, 0.026, 1.3, '#7c5230', { segmente: 8 }), 0, 0.55, 0), leg(bau.kiste(0.17, 0.17, 0.17, f, { rund: 0.06 }), 0, 1.2, 0), leg(bau.kiste(0.16, 0.15, 0.16, f, { rund: 0.06 }), 0, 1.03, 0)); q.rotation.x = 1.05; g.add(q); return keineVerdeckung(g); },
});
export { K, wuerfel, ROT };
