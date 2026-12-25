// Samurai-Zwiebel: ein Schwung im festen Takt (1,10 s), abwechselnd oben herum und unten herum. Die Kugeln sind frei. Was die gerade Klinge zufällig trifft, wird zu dreien. Voll bei 1,000.
import * as K from './kern.js';
import { TAKT, schlagzeit, koerper, echt } from './biss.js';
const { MX, MY, R, TAU, klemm, lerp, glatt, zwischen, rgba, mix, ell, fuell, zieh, kugel, schein, pfad } = K;
export const eigen = true, max = 'MAX 1,000', INNEN = 176, LANG = 408, DAUER = 0.26;
export let START = [-177, -358, 546, 339], dauer = 25.3; export const setze = (s, d) => { START = s; if (d) dauer = d; };
const rund = [...Array(30).keys()].map((i) => { const a = i / 30 * TAU; return [Math.cos(a) * 158, Math.sin(a) * 158 + 8]; }), klinge = [[INNEN, -7], [LANG, -7], [LANG, 7], [INNEN, 7]];
/** Lage der Klinge: Winkel (0 = rechts, Uhrzeigersinn). Schwung k endet bei schlagzeit(k). Ab „voll“ ruht sie 7 Takte. */
const lage = (w, t) => { const kv = w.voll === null ? 1e9 : Math.round((w.voll - 0.65) / TAKT); let n = 0, k = Math.floor((t - 0.65 + DAUER) / TAKT) , u = 1; const gilt = (i) => i <= kv || i >= kv + 8; for (let i = 0; i <= k; i++) if (gilt(i)) n++; if (k >= 0 && gilt(k)) { u = klemm((t - schlagzeit(k) + DAUER) / DAUER); if (u < 1) n--; } else u = 1; return { w: Math.PI * (n + (u < 1 ? u * u : 0)), schwung: u < 1 }; };
export function frei([x, y, vx, vy]) { if (Math.hypot(x, y) > 415 || Math.hypot(x, y) < 200) return false; for (let u = 0; u > -2; u -= 0.01) { const a = x + vx * u, b = y + vy * u + 85 * u * u, d = Math.hypot(a, b); if (d < 200 || (d < 440 && (u < -0.3 || (Math.abs(b) < 42 && a > 0)))) return false; } return true; }
export function neu() { const w = K.neueWelt({ farben: ['#ff6ad8', '#6ae0ff', '#fff07a', '#b48aff', '#ff8a6a'], samen: 23, g: 170, fr: 0, radius: 27, voll: null }); w.knolle = koerper(rund); w.knolle.weit = 175; w.schwert = koerper(klinge); w.schwert2 = koerper(klinge.map(([x, y]) => [-x, -y])); w.schwert.weit = w.schwert2.weit = LANG + 10; w.lage = lage(w, 0); w.neu(MX + START[0], MY + START[1], START[2], START[3], 0); return w; }
export const flaeche = Math.PI * (R * R - 160 * 160);
export function schritt(w, dt) {
  const t = w.t, t1 = t + dt, um = (x) => t <= x && x < t1, n = w.b.length, a0 = w.lage, a1 = lage(w, t1); w.lage = a1;
  w.radius = Math.min(27, Math.sqrt(0.66 * flaeche / Math.PI / Math.max(1, n)));
  const an = !w.ring.offen && !a1.schwung; w.schwert.an = an && Math.cos(a1.w) > 0; w.schwert2.an = an && Math.cos(a1.w) < 0; w.knolle.an = !w.ring.offen;
  if (a1.schwung && !a0.schwung) { w.laut('schwert', 0.6); w.getroffen = 0; w.vor = n; }
  if (a1.w > a0.w && !w.ring.offen) for (const q of w.b.slice()) { if (q.fest || q.neu > w.t - DAUER) continue; const x = q.x - MX, y = q.y - MY, d = Math.hypot(x, y); if (d < INNEN - 10 || d > LANG + q.r * 0.6) continue; const g = ((Math.atan2(y, x) - a0.w) % TAU + TAU) % TAU; if (g > a1.w - a0.w) continue; // die Klinge streicht gerade genau hier durch
    w.getroffen++; const tx = -y / d, ty = x / d, k = n < 60 ? 330 : 200; q.neu = w.t; if (n < 60) w.spritz(q.x, q.y, 8, w.farben[q.f], 420, 300); for (const e of [-1, 1]) { if (w.b.length >= 1000) break; const f = w.neu(q.x + tx * e * q.r, q.y + ty * e * q.r, q.vx + tx * e * k + x / d * 90 * e, q.vy + ty * e * k + y / d * 90 * e); f.r = q.r * 0.6; f.neu = w.t; } q.r *= 0.6; }
  const kk = Math.round((t - 0.65) / TAKT); if (kk >= 0 && um(schlagzeit(kk)) && a0.schwung) { (w.bisse ||= []).push([+t.toFixed(2), w.getroffen, w.vor]); w.beben = 5; if (w.getroffen) { w.laut('teilen', 1, MX, w.b.length); w.ring.puls = 0.8; w.ring.pulsfarbe = '#ffffff'; if (w.b.length >= 1000 && w.voll === null) w.voll = schlagzeit(kk); } else w.laut('biss', 1); }
  if (w.voll === null || t < w.voll + 3 * TAKT) w.setz(n);
  if (w.voll !== null) { const v = w.voll; if (um(v + 0.5 * TAKT)) w.laut('druck', 0.8, MX, 2700); w.rot = t < v + 3 * TAKT ? glatt(zwischen(t, v + 0.5 * TAKT, v + 3 * TAKT)) : 0; if (w.rot > 0) { w.ring.dehn = 16 * w.rot; w.beben = Math.max(w.beben, 6 * w.rot); }
    if (um(v + 3 * TAKT)) { w.laut('knall', 1); w.ring.offen = true; w.ring.an = 0; w.ring.dehn = 0; w.g = 1500; w.blitz = 0.35; w.beben = 26; w.welle(MX, MY, '#ffffff', 800, 0.6, 26); for (const q of w.b) { const dx = q.x - MX, dy = q.y - MY, d = Math.hypot(dx, dy) || 1; q.vx += dx / d * (300 + 500 * w.rnd()); q.vy += dy / d * (300 + 500 * w.rnd()) - 260; } }
    if (t > v + 3 * TAKT && t < v + 6 * TAKT) { w.b = w.b.filter((q) => q.y < 2000 && q.x > -80 && q.x < 1160); w.setz(w.b.length); }
    const E = dauer, T0 = E - 2.1; if (um(T0)) { w.b = []; w.g = 170; w.radius = 27; w.neu(0, 0, 0, 0, 0); } if (t >= T0 && w.b[0]) { const q = w.b[0], u = t1 - E; q.x = MX + START[0] + START[2] * u; q.y = MY + START[1] + START[3] * u + 85 * u * u; q.r = 27; q.fest = 1; w.setz(1); }
    if (t > E - 0.95 && w.ring.an < 1) { if (w.ring.an === 0) w.laut('ring', 0.7); w.ring.an = Math.max(0.001, glatt(zwischen(t, E - 0.95, E - 0.35))); } }
  echt(w, dt, [w.knolle, w.schwert, w.schwert2]);
}
export function male(c, w) { K.grund(c, w, mix('#241030', '#3a1010', w.rot)); c.save(); K.ruettel(c, w); K.zaehler(c, w, max); K.ringMalen(c, w); K.kugeln(c, w); figur(c, w); K.davor(c, w); c.restore(); K.blitzen(c, w); }
const LI = '#3a0c4a', KNOLLE = 'M0,-205 C18,-150 40,-128 92,-92 C158,-44 178,18 158,78 C138,136 78,164 0,166 C-78,164 -138,136 -158,78 C-178,18 -158,-44 -92,-92 C-40,-128 -18,-150 0,-205 Z';
function figur(c, w) {
  const t = w.t, wi = w.lage.w; c.save(); c.translate(MX, MY); c.lineJoin = c.lineCap = 'round';
  // Schwungspur: gerade Klinge, dahinter ein heller Fächer
  const vor = lage(w, t - 0.07).w; if (wi - vor > 0.02) { const g = c.createRadialGradient(0, 0, INNEN, 0, 0, LANG); g.addColorStop(0, rgba('#ffffff', 0)); g.addColorStop(1, rgba('#ffd0ff', 0.5)); c.save(); c.globalCompositeOperation = 'lighter'; c.beginPath(); c.arc(0, 0, LANG, vor, wi); c.arc(0, 0, INNEN, wi, vor, true); c.closePath(); c.fillStyle = g; c.fill(); c.restore(); }
  c.save(); c.scale(0.94, 0.94); const zit = w.rot > 0.02 ? 3 * w.rot * Math.sin(t * 70) : 0; c.translate(zit, 0);
  for (const [x, y, r] of [[-22, -214, -0.4], [0, -222, 0], [22, -214, 0.4]]) { c.save(); c.translate(x * 0.4, -178); c.rotate(r); const q = pfad('M-11,6 C-14,-34 -7,-60 0,-74 C8,-58 14,-32 11,6 Z'); fuell(c, q, '#5ad060'); zieh(c, q, '#14502a', 6); c.restore(); }
  const p = pfad(KNOLLE), A = mix('#e08af0', '#ff9a7a', w.rot), Bf = mix('#a83cc8', '#e83a2a', w.rot); fuell(c, p, kugel(c, 0, 0, 205, [[0, '#ffe6ff'], [0.35, A], [0.75, Bf], [1, mix('#6a1a8a', '#8a1010', w.rot)]])); c.save(); c.clip(p); c.beginPath(); c.moveTo(-190, -52); c.lineTo(190, -52); c.lineTo(190, -12); c.lineTo(-190, -12); c.closePath(); c.fillStyle = '#e8283c'; c.fill(); c.strokeStyle = LI; c.lineWidth = 6; c.stroke(); c.restore(); zieh(c, p, LI, 8);
  const q = w.b.length < 14 ? w.b[0] : w.b[Math.floor(t * 0.8) * 37 % w.b.length], ziel = q ? [q.x - MX, q.y - MY] : [0, 200], bl = K.blinzeln(t); for (const e of [-1, 1]) K.auge(c, e * 52, 42, 35, ziel, { lidfarbe: Bf, seite: e, lid: Math.max(bl, 0.2), wut: 0.45, pupille: 0.52 }); zieh(c, pfad('M-20,104 L20,104'), LI, 8); c.restore();
  // Schwert: schnurgerade, eine Hand
  c.rotate(wi); const kl = pfad(`M${INNEN + 14},-8 L${LANG - 26},-8 L${LANG},8 L${INNEN + 14},8 Z`), g = c.createLinearGradient(0, -8, 0, 8); g.addColorStop(0, '#ffffff'); g.addColorStop(0.55, '#d4e2f6'); g.addColorStop(1, '#8aa0c4'); fuell(c, kl, g); zieh(c, kl, '#26304a', 4); zieh(c, pfad(`M${INNEN + 12},-20 L${INNEN + 12},20`), '#ffc84a', 11); zieh(c, pfad(`M${INNEN + 4},0 L${INNEN - 48},0`), '#1c1c2c', 17); fuell(c, ell(INNEN - 20, 0, 21), '#f8e4b4'); zieh(c, ell(INNEN - 20, 0, 21), LI, 5); c.restore();
}
export const nah = ([x, y]) => Math.abs(y) < 130 && Math.hypot(x, y) < LANG + 10;
