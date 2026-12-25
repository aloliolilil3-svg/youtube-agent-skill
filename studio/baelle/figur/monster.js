// Monster-Maul: beißt im festen Takt. Der Ball ist frei. Wird er zufällig erwischt, spuckt das Maul mehrere aus. Voll bei 1,000 … dann platzt der Ring.
import * as K from './kern.js';
import { TAKT, schlagzeit, kiefer, koerper, echt } from './biss.js';
const { MX, MY, R, TAU, klemm, lerp, glatt, zwischen, rgba, mix, ell, fuell, zieh, kugel, schein, pfad } = K;
export const max = 'MAX 1,000', AUF = 150, BR = 300, HO = 172, ZA = 46;
export const eigen = true; export let START = [-352, -209, 157, 241], dauer = 23.1; export const setze = (s) => { START = s; };
// Oberkiefer: flache Zahnkante unten, Kuppel oben (Vieleck, auch zum Zeichnen)
const kuppel = (() => { const p = []; for (let i = 0; i <= 28; i++) { const a = Math.PI + Math.PI * i / 28, x = Math.cos(a), y = Math.sin(a); p.push([Math.sign(x) * Math.abs(x) ** 0.8 * BR, -26 + Math.sign(y) * Math.abs(y) ** 0.8 * (HO - 26)]); } return [[-BR + 10, 0], ...p, [BR - 10, 0]]; })();
export function neu() { const w = K.neueWelt({ farben: ['#ffb03a', '#ff5a7a', '#5ab4ff', '#ffe85a', '#b48aff'], samen: 12, g: 170, fr: 0, radius: 27, voll: null, raus: [] }); w.oben = koerper(kuppel); w.unten = koerper(kuppel.map(([x, y]) => [-x, -y])); w.oben.weit = w.unten.weit = 350; w.oben.y = MY - spalt(kiefer(0)); w.unten.y = MY + spalt(kiefer(0)); w.k = kiefer(0); w.neu(MX + START[0], MY + START[1], START[2], START[3], 0); return w; }
const spalt = (k) => lerp(AUF, ZA * 0.5, k); // halber Abstand der Lippen
export const flaeche = Math.PI * R * R - 2 * BR * HO * 1.55;
export function schritt(w, dt) {
  const t = w.t, t1 = t + dt, um = (x) => t <= x && x < t1, n = w.b.length;
  const zu = (x) => (w.voll !== null && x > w.voll && x < w.voll + 7.6 * TAKT ? (x < w.voll + 5 * TAKT ? 1 : 1 - glatt(zwischen(x, w.voll + 5 * TAKT, w.voll + 5.5 * TAKT))) : kiefer(x)), k0 = zu(t), k1 = zu(t1); w.k = k1;
  const s0 = spalt(k0), s1 = spalt(k1); w.oben.y = MY - s1; w.unten.y = MY + s1; w.oben.vy = -(s1 - s0) / dt; w.unten.vy = (s1 - s0) / dt;
  w.radius = Math.min(27, Math.sqrt(0.66 * flaeche / Math.PI / Math.max(1, n + w.raus.length)));
  // Biss: genau im Takt. Drin ist, wessen Mitte zwischen den Zähnen liegt – mehr weiß das Maul nicht.
  const kk = Math.round((t - 0.65) / TAKT); if (kk >= 0 && um(schlagzeit(kk)) && w.voll !== null && t > w.voll + 7.6 * TAKT) { w.laut('biss', 1); w.beben = 4; } else if (kk >= 0 && um(schlagzeit(kk)) && (w.voll === null || t < w.voll)) {
    const drin = w.b.filter((q) => Math.abs(q.x - MX) < BR - 4 && Math.abs(q.y - MY) < ZA * 0.5 + q.r + 14); (w.bisse ||= []).push([+t.toFixed(2), drin.length, n]);
    if (drin.length) { w.b = w.b.filter((q) => !drin.includes(q)); const platz = 1000 - w.b.length; let m = Math.min(platz, drin.length * 5); w.hell = 1; w.beben = 5; w.laut('teilen', 1, MX, w.b.length + m); for (let i = 0; i < m; i++) w.raus.push([t + 0.02 + 0.2 * i / m, i % 2 ? 1 : -1, w.rnd(), w.rnd()]); w.ring.puls = 0.8; w.ring.pulsfarbe = '#ffffff'; if (w.b.length + m >= 1000) w.voll = schlagzeit(kk); }
    else { w.laut('biss', 1); w.beben = 4; } }
  while (w.raus.length && w.raus[0][0] <= t1) { const [, e, a, b] = w.raus.shift(), q = w.neu(MX + e * (BR + 8), MY + (a - 0.5) * 60, e * (260 + 420 * b), (a - 0.5) * 900); q.r = Math.min(12, w.radius); }
  w.hell = (w.hell || 0) * Math.exp(-dt * 7); if (w.voll === null || t < w.voll + 3 * TAKT || t > w.voll + 7 * TAKT) w.setz(w.b.length + Math.ceil(w.raus.length / 5));
  // Voll: zwei Takte Druck, dann platzt der Ring; die Kugeln fallen einfach hinaus
  if (w.voll !== null) { const v = w.voll; if (um(v + 0.5 * TAKT)) w.laut('druck', 0.8, MX, 2700); w.rot = t < v + 3 * TAKT ? glatt(zwischen(t, v + 0.5 * TAKT, v + 3 * TAKT)) : 0; if (w.rot > 0 && t < v + 3 * TAKT) { w.ring.dehn = 16 * w.rot; w.beben = Math.max(w.beben, 6 * w.rot); }
    if (um(v + 3 * TAKT)) { w.laut('knall', 1); w.ring.offen = true; w.oben.an = w.unten.an = false; w.ring.an = 0; w.ring.dehn = 0; w.g = 1500; w.blitz = 0.35; w.beben = 26; w.welle(MX, MY, '#ffffff', 800, 0.6, 26); for (const q of w.b) { const dx = q.x - MX, dy = q.y - MY, d = Math.hypot(dx, dy) || 1; q.vx += dx / d * (300 + 500 * w.rnd()); q.vy += dy / d * (300 + 500 * w.rnd()) - 260; } }
    if (t > v + 3 * TAKT && t < v + 6 * TAKT) { w.b = w.b.filter((q) => q.y < 2000 && q.x > -80 && q.x < 1160); w.setz(w.b.length); }
    const E = dauer, T0 = E - 2.1; if (um(T0)) { w.b = []; w.oben.an = w.unten.an = true; w.g = 170; w.radius = 27; const q = w.neu(0, 0, 0, 0, 0); q.frei = 1; } if (t >= T0 && w.b[0]) { const q = w.b[0], u = t1 - E; q.x = MX + START[0] + START[2] * u; q.y = MY + START[1] + START[3] * u + 85 * u * u; q.vx = START[2]; q.vy = START[3] + 170 * u; q.r = 27; q.fest = 1; w.setz(1); }
    if (t > E - 0.95 && w.ring.an < 1) { if (w.ring.an === 0) w.laut('ring', 0.7); w.ring.an = Math.max(0.001, glatt(zwischen(t, E - 0.95, E - 0.35))); } }
  echt(w, dt, [w.oben, w.unten]);
}
export function male(c, w) { const t = w.t; K.grund(c, w, mix('#10242c', '#3a1010', w.rot)); c.save(); K.ruettel(c, w); K.zaehler(c, w, max); K.ringMalen(c, w); K.kugeln(c, w); maul(c, w); K.davor(c, w); c.restore(); K.blitzen(c, w); }
const LI = '#06303a';
const form = new Map(), weg = (e) => { if (!form.has(e)) { const p = new Path2D(); kuppel.forEach(([x, y], i) => (i ? p.lineTo(x * e, y * e) : p.moveTo(x * e, y * e))); p.closePath(); form.set(e, p); } return form.get(e); };
function maul(c, w) {
  const t = w.t, zit = w.rot > 0.02 ? 3 * w.rot * Math.sin(t * 70) : 0; c.lineJoin = 'round'; if (w.hell > 0.02) schein(c, MX, MY, 420, '#ffffff', 0.8 * w.hell);
  const A = mix('#7affea', '#ffb08a', w.rot), Bf = mix('#1ec8c0', '#ff5a4a', w.rot), C = mix('#0c6a8a', '#a01a2a', w.rot);
  for (const e of [1, -1]) { const k = e > 0 ? w.oben : w.unten; c.save(); c.translate(MX + zit, k.y);
    if (e > 0) for (const s of [-1, 1]) { const h = pfad(`M${s * 150},${-HO + 34} L${s * 196},${-HO - 44} L${s * 222},${-HO + 66} Z`); fuell(c, h, '#ffc86a'); zieh(c, h, LI, 8); }
    for (let i = 0; i < 9; i++) { const b = (2 * BR - 40) / 9, x = -BR + 20 + b * i + (e > 0 ? 0 : 0), z = new Path2D(); z.moveTo(x + 3, -e * 6); z.lineTo(x + b - 3, -e * 6); z.lineTo(x + b / 2 + (e > 0 ? 0 : 0), e * ZA); z.closePath(); fuell(c, z, '#ffffff'); zieh(c, z, LI, 6); }
    const p = weg(e); fuell(c, p, kugel(c, 0, -e * 80, 330, [[0, A], [0.5, Bf], [1, C]], -0.25, -0.45)); zieh(c, p, LI, 9); if (e > 0) { c.save(); c.globalAlpha *= 0.4; zieh(c, pfad(`M${-BR + 44},-60 Q${-BR + 62},${-HO + 34} ${-BR + 130},${-HO + 24}`), '#ffffff', 12); c.restore(); }
    c.restore(); }
  const q = w.b.length < 14 ? w.b[0] : w.b[Math.floor(t * 0.8) * 37 % w.b.length]; c.save(); c.translate(MX + zit, w.oben.y - 112); K.auge(c, 0, 0, 72, q ? [q.x - MX, q.y - w.oben.y + 112] : [0, 100], { lidfarbe: Bf, lid: Math.max(K.blinzeln(t), 0.3 * w.k * (1 - w.rot)), pupille: w.rot > 0.1 ? lerp(0.5, 0.26, w.rot) : 0.52 }); c.lineWidth = 8; c.strokeStyle = LI; c.stroke(ell(0, 0, 72)); c.restore();
}
export function frei([x, y, vx, vy]) { if (Math.hypot(x, y) > 415) return false; for (let u = 0; u > -1.6; u -= 0.01) { const a = x + vx * u, b = y + vy * u + 85 * u * u, h = AUF - (AUF - ZA * 0.5) * kiefer(u + 22); if (Math.abs(a) < 335 && Math.abs(b) > h - 32 && Math.abs(b) < h + 205) return false; } return true; }
export const nah = ([x, y]) => Math.abs(x) < 420 && Math.abs(y) < 110;
