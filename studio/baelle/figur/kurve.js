// Nur gerade Linien (364): zwei Lichter laufen gleichmäßig auf dem Kreis, das zweite doppelt so schnell; alle 0,1 s bleibt der gerade Faden zwischen ihnen liegen. Aus 120 Fäden wird von selbst ein Blatt.
// Danach wandern nur die Enden der Fäden weiter (3-, 4- … 7-mal so weit um den Kreis): 2, 3, 4, 5, 6 Blätter gehen auf. Kein Strich ist gebogen gezeichnet. Ende (6 Blätter) = Anfang.
import * as K from './kern.js';
const { MX, TAU, klemm, lerp, glatt, zwischen, rgba, mix, zieh, schein } = K;
export const eigen = true, dauer = 45; const MY = 960, R = 462, N = 120, S = 0.1, T0 = 1.6, T1 = T0 + N * S, PH = 6, ZIEL = 7;
const RB = ['#ff4a8a', '#ff7a4a', '#ffc83a', '#8af05a', '#2ae8b8', '#3ab8ff', '#8a7aff', '#e86aff'], farbe = (u) => { const x = ((u % 1) + 1) % 1 * RB.length, i = Math.floor(x); return mix(RB[i], RB[(i + 1) % RB.length], x - i); }, FN = Array.from({ length: N }, (_, i) => farbe((i + 1) / N));
const ort = (a) => [MX + R * Math.sin(a), MY - R * Math.cos(a)], mal = (t) => { if (t < T0) return ZIEL; if (t < T1) return 2; const x = (t - T1) / PH, k = Math.min(4, Math.floor(x)), u = (t - T1) - k * PH; return k + 2 + glatt(zwischen(u, 0.9, 5.4)); }; // Vielfaches: wie viel weiter das Fadenende liegt
const auf = (k) => T1 + (k - 1) * PH - 0.6, LAUF = [0, 2, 4, 7, 9, 7, 4, 2, 5, 3], TON = [0, 3, 1, 4], AKK = [1, 4, 2, 5];
const seit = (t) => { let d = t < T0 ? t + dauer - auf(6) : 99; for (let k = 1; k <= 6; k++) { const x = k === 1 ? T1 : auf(k); if (t >= x) d = t - x; } return d; };
export function neu() { return K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }); }
export function schritt(w, dt) { const t = w.t, um = (x) => t <= x && x < t + dt; for (let i = 0; i < 9; i++) if (um(0.62 + i * 0.09)) w.laut('harfe', 0.5, MX + 240 * (0.5 - i / 8), 12 - i); if (um(0.01)) w.laut('akkord', 0.8, MX, 100);
  for (let n = 0; T0 + n * 0.3 < dauer - 1.6; n++) if (um(T0 + n * 0.3)) { const a = TAU * n * 0.3 / 12; w.laut('harfe', t < T1 ? 0.5 : 0.36, MX + 380 * Math.sin(a), Math.min(14, LAUF[n % 10] + TON[Math.floor(n / 10) % 4])); if (n % 10 === 0) w.laut('akkord', 0.5, MX, AKK[Math.floor(n / 10) % 4]); }
  if (um(T1)) w.laut('akkord', 0.9, MX, 7); for (let k = 2; k <= 6; k++) if (um(auf(k))) w.laut('akkord', k === 6 ? 1.1 : 0.8, MX, k === 6 ? 100 : 6 + k); }
export function male(c, w) {
  const t = w.t, m = mal(t), bau = t >= T0 && t < T1, puls = Math.exp(-seit(t) * 2), dreh = 0; K.grund(c, w, '#17133f'); c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; schein(c, MX, MY, 560, '#6a5aff', 0.1 + 0.16 * puls);
  { const k = new Path2D(); k.arc(MX, MY, R, 0, TAU); zieh(c, k, 'rgba(170,180,255,.10)', 16 + 12 * puls); zieh(c, k, 'rgba(210,215,255,.45)', 3); }
  for (let i = 0; i < N; i++) { const a = TAU * (i + 1) / N, A = ort(a), B = ort(a * m); let e = 1, h = 0; if (t < T0) { const s = zwischen(t, 0.6 + i * 0.005, 0.95 + i * 0.005); if (s >= 1) continue; e = 1 - s * s; } else if (bau) { const x = T0 + (i + 1) * S; if (t < x) break; h = Math.exp(-(t - x) * 5); }
    if (Math.hypot(A[0] - B[0], A[1] - B[1]) < 1) continue; const p = new Path2D(`M${A[0]},${A[1]} L${lerp(A[0], B[0], e)},${lerp(A[1], B[1], e)}`), f = FN[i]; zieh(c, p, rgba(f, 0.09 + 0.1 * h + 0.07 * puls), 9 + 8 * h); zieh(c, p, rgba(mix(f, '#ffffff', 0.12 + 0.6 * h + 0.3 * puls), klemm(0.7 + 0.35 * h + 0.3 * puls)), 2.2 + 2 * h); }
  // kleine Lichter an jedem Fadenanfang
  for (let i = 0; i < N; i++) { const [x, y] = ort(TAU * (i + 1) / N); c.fillStyle = rgba(FN[i], 0.95); c.beginPath(); c.arc(x, y, 4.5 + 3 * puls, 0, TAU); c.fill(); }
  if (bau) { const a = TAU * (t - T0) / (N * S), f = farbe(a / TAU), A = ort(a), B = ort(a * 2); const p = new Path2D(`M${A[0]},${A[1]} L${B[0]},${B[1]}`); zieh(c, p, rgba(f, 0.35), 18); zieh(c, p, '#ffffff', 5); for (const v of [1, 2]) for (let n = 0; n < 22; n++) { const g = (q) => ort(Math.max(0, a - TAU * q * 0.004) * v), y0 = g(n), y1 = g(n + 1); zieh(c, new Path2D(`M${y0[0]},${y0[1]} L${y1[0]},${y1[1]}`), rgba(v === 1 ? '#ffffff' : f, 0.4 * (1 - n / 22) ** 1.6), lerp(24, 5, n / 22)); } }
  c.restore();
  if (bau || t < T0) { const a = bau ? TAU * (t - T0) / (N * S) : 0, z = bau ? klemm((T1 - t) / 0.2) : klemm((t - 0.9) / 0.4); for (const [[x, y], g] of [[ort(a * 2), farbe(a / TAU)], [ort(a), '#ffffff']]) { schein(c, x, y, 74 * z, g, 0.8); if (z > 0.05) K.maleKugel(c, x, y, 20 * z, mix(g, '#ffffff', 0.35)); } }
  const k = t < T0 ? 6 : t < T1 ? 0 : [6, 5, 4, 3, 2, 1].find((q) => t >= (q === 1 ? T1 : auf(q))), start = t < T0 && t > 1.0, n = bau ? Math.min(N, Math.floor((t - T0) / S + 1e-6)) : start ? 0 : N;
  const gr = bau || start ? `${n}` : `${k} PETAL${k > 1 ? 'S' : ''}`, kl = start ? 'WATCH THIS' : bau ? (t < T0 + 6 ? 'ONLY STRAIGHT LINES' : 'SO WHY IS IT ROUND?') : k === 6 ? '120 STRAIGHT LINES' : seit(t) > 1.6 ? 'SAME 120 LINES...' : 'EVERY LINE IS STRAIGHT', f = bau ? farbe(n / N) : '#ffe6b0', po = 0.14 * puls;
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.translate(MX, 230); c.scale(1 + po, 1 + po); c.font = `900 ${bau || start ? 150 : 118}px Zahl`; c.shadowColor = rgba(f, 0.6); c.shadowBlur = 30; c.fillStyle = mix(f, '#ffffff', 0.55); c.fillText(gr, 0, 0); c.restore();
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 46px Zahl'; c.letterSpacing = '3px'; c.shadowColor = rgba(f, 0.6); c.shadowBlur = 22; c.fillStyle = mix(f, '#ffffff', 0.35); c.fillText(kl, MX, 352); c.restore(); K.davor(c, w);
}
