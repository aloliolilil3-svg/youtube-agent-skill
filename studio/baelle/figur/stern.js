// Lichtpunkt im Kreis: immer gleiches Tempo, immer derselbe Abprall (Einfall = Ausfall), Ankunft genau alle 3,00 s. 13 schnurgerade Linien; zweimal landet er direkt neben dem Start, erst die 13. Ankunft trifft ihn. Dann ist der Stern fertig.
import * as K from './kern.js';
const { MX, MY, R, TAU, klemm, lerp, glatt, zwischen, rgba, mix, ell, zieh, schein } = K;
export const eigen = true, dauer = 42; const TAKT = 3, N = 13, SPRUNG = 5, FERTIG = N * TAKT, RR = R - 4;
const ort = (i) => { const a = Math.PI / 2 + i * SPRUNG / N * TAU; return [MX + RR * Math.cos(a), MY + RR * Math.sin(a)]; };
const BUNT = ['#ff4a8a', '#ff8a4a', '#ffd84a', '#7aff8a', '#4ae8ff', '#6a8aff', '#c86aff', '#ff4a8a'], farbe = (i) => { const x = (i % N) / N * 7, j = Math.floor(x); return mix(BUNT[j], BUNT[j + 1], x - j); };
const wo = (t) => { const i = Math.min(N, Math.floor(t / TAKT)), u = t / TAKT - i, a = ort(i), b = ort(i + 1); return i >= N ? ort(0) : [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; };
export function neu() { return K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }); }
export function schritt(w, dt) { const t = w.t, um = (x) => t <= x && x < t + dt;
  for (let i = 1; i <= N; i++) if (um(i * TAKT)) { const p = ort(i), ziel = i === N; w.laut('akkord', 1, p[0], ziel ? 100 : i - 1); w.ring.puls = ziel ? 1 : 0.55; w.ring.pulsfarbe = farbe(i - 1); w.welle(p[0], p[1], farbe(i - 1), ziel ? 420 : 110, ziel ? 1.2 : 0.7, ziel ? 12 : 6); if (ziel) w.laut('ring', 0.5); }
}
const linie = (c, a, b, f, al) => { c.lineCap = 'round'; for (const [br, x] of [[16, 0.1], [7, 0.3], [3, 1]]) { c.strokeStyle = rgba(br === 3 ? mix(f, '#ffffff', 0.35) : f, x * al); c.lineWidth = br; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); } };
export function male(c, w) {
  const t = w.t, i = Math.min(N, Math.floor(t / TAKT)), p = wo(t), voll = glatt(zwischen(t, FERTIG, FERTIG + 0.9)), alt = 1 - glatt(zwischen(t, 0, 1.1)); K.grund(c, w, '#0c1030');
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 44px Zahl'; c.letterSpacing = '6px'; c.fillStyle = 'rgba(200,208,235,.92)'; c.fillText('WILL IT HIT THE START?', MX + 3, 350); c.restore();
  const flaeche = (al) => { if (al <= 0) return; const q = new Path2D(); for (let k = 0; k < N; k++) q[k ? 'lineTo' : 'moveTo'](...ort(k)); q.closePath(); c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createConicGradient(Math.PI / 2, MX, MY); for (let k = 0; k <= 7; k++) g.addColorStop(k / 7, rgba(BUNT[k], 0.42 * al)); c.fillStyle = g; c.fill(q, 'evenodd'); c.restore(); };
  flaeche(Math.max(voll, alt)); c.save(); c.globalCompositeOperation = 'lighter'; if (alt > 0) for (let k = 0; k < N; k++) linie(c, ort(k), ort(k + 1), farbe(k), alt); for (let k = 0; k < i; k++) linie(c, ort(k), ort(k + 1), farbe(k), 1); if (i < N) linie(c, ort(i), p, farbe(i), 1); c.restore();
  K.ringMalen(c, w); const ruhe = glatt(zwischen(t, dauer - 1.1, dauer)), hier = voll * (1 - ruhe), z = ort(0), nah = 1 - klemm(Math.hypot(p[0] - z[0], p[1] - z[1]) / 420), g = t < TAKT ? 0.35 : 0.35 + 0.65 * nah * (1 - ruhe); schein(c, z[0], z[1], 70 + 60 * g, '#ffffff', 0.55 * g + 0.4 * hier); zieh(c, ell(z[0], z[1], 34), rgba('#ffffff', 0.55 + 0.45 * g), 5);
  schein(c, p[0], p[1], 95, t >= FERTIG ? mix(farbe(N - 1), farbe(0), ruhe) : farbe(i), 0.8); K.maleKugel(c, p[0], p[1], 19, t >= FERTIG ? mix('#ffffff', mix(farbe(0), '#ffffff', 0.25), ruhe) : mix(farbe(i), '#ffffff', 0.25)); K.davor(c, w);
}
