// Zwölf Bälle auf zwölf schnurgeraden Linien durch die Kreismitte (309). Jeder rollt immer gleich schnell hin und her, aber jeder in seinem eigenen Tempo (8, 10 … 30 Wege in 48 s).
// Bei der Hälfte sind alle gleichzeitig am Ring, aber jeder zweite auf der falschen Seite. Erst ganz am Schluss sind alle wieder zu Hause. Alles reine Rechnung, nichts gelenkt; Ende = Anfang.
import * as K from './kern.js';
const { MX, MY, R, TAU, klemm, lerp, glatt, zwischen, rgba, mix, ell, zieh, schein } = K;
export const eigen = true, dauer = 49.5; const N = 12, WEG = 48, RR = R - 26;
const BUNT = ['#ff4a8a', '#ff7a4a', '#ffc84a', '#a8f05a', '#4af0b0', '#4ad0ff', '#6a8aff', '#b86aff', '#ff5ad0'], farbe = (k) => { const x = k / (N - 1) * 8, j = Math.min(7, Math.floor(x)); return mix(BUNT[j], BUNT[j + 1], x - j); }, F = [...Array(N).keys()].map(farbe);
const wege = (k) => 8 + 2 * k, winkel = (k) => Math.PI + (k + 0.5) * Math.PI / N;
const lage = (k, t) => { const x = Math.min(WEG, t) * wege(k) / WEG, u = x - 2 * Math.floor(x / 2); return u <= 1 ? 1 - 2 * u : 2 * u - 3; }; // 1 = zu Hause, −1 = gegenüber, immer gleiches Tempo
const wo = (k, t) => { const s = lage(k, t) * RR; return [MX + s * Math.cos(winkel(k)), MY + s * Math.sin(winkel(k))]; };
export function neu() { const w = K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }); w.hit = Array(N).fill(-9); return w; }
export function schritt(w, dt) { const t = w.t, um = (x) => t <= x && x < t + dt;
  for (let k = 0; k < N; k++) for (let i = 1; i <= wege(k); i++) { const x = i * WEG / wege(k); if (!um(x)) continue; const p = wo(k, x); w.hit[k] = t; if (Math.abs(x - WEG / 2) < 1e-6 || i === wege(k)) continue; w.laut('harfe', 1.9, p[0], N - 1 - k < 0 ? 0 : k); w.welle(p[0], p[1], F[k], 95, 0.6, 5); }
  if (um(WEG / 2) || um(WEG)) { const e = t > WEG * 0.75; w.laut('akkord', 1, MX, e ? 100 : 5); w.ring.puls = e ? 1 : 0.7; w.ring.pulsfarbe = e ? '#ffffff' : '#ff9ac8'; w.welle(MX, MY, '#ffffff', 470, e ? 1.1 : 0.8, e ? 10 : 6); for (let k = 0; k < N; k++) { const p = wo(k, t); w.welle(p[0], p[1], F[k], e ? 130 : 95, 0.8, 6); } if (e) w.laut('ring', 0.4); } }
const strich = (c, a, b, f, al, m = 1) => { c.lineCap = 'round'; for (const [br, x] of [[13, 0.09], [6, 0.26], [2.6, 0.95]]) { c.strokeStyle = rgba(br < 3 ? mix(f, '#ffffff', 0.3) : f, x * al); c.lineWidth = br * m; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); } };
export function male(c, w) { const t = w.t, P = F.map((_, k) => wo(k, t)); K.grund(c, w, '#0e1030');
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 42px Zahl'; c.letterSpacing = '5px'; c.fillStyle = 'rgba(200,208,235,.92)'; c.fillText('WHEN WILL THEY MEET AGAIN?', MX + 3, 350); c.restore();
  const fest = Math.max(glatt(zwischen(t, WEG, WEG + 0.35)), 1 - glatt(zwischen(t, 0, 0.9))), halb = Math.exp(-Math.abs(t - WEG / 2) * 3.2) * 0.8, hell = Math.max(fest, halb);
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let k = 0; k < N; k++) { const a = [Math.cos(winkel(k)) * RR, Math.sin(winkel(k)) * RR]; c.strokeStyle = rgba(F[k], 0.2 + 0.35 * hell); c.lineWidth = 2; c.beginPath(); c.moveTo(MX - a[0], MY - a[1]); c.lineTo(MX + a[0], MY + a[1]); c.stroke(); }
  for (let k = 0; k < N; k++) { const n = 26, l = 0.62; let p = P[k]; for (let i = 1; i <= n; i++) { const q = wo(k, Math.max(0, t - l * i / n)), u = 1 - i / n; if (Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.2) { c.lineCap = 'round'; c.strokeStyle = rgba(F[k], 0.42 * u * u); c.lineWidth = 26 * (0.3 + 0.7 * u); c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); } p = q; } }
  for (let k = 0; k + 1 < N; k++) strich(c, P[k], P[k + 1], mix(F[k], F[k + 1], 0.5), 0.75 + 0.25 * hell); c.restore();
  K.ringMalen(c, w); for (let k = 0; k < N; k++) { const h = Math.exp(-(t - w.hit[k]) * 5), f = F[k]; schein(c, P[k][0], P[k][1], 62 + 50 * Math.max(h, hell), f, 0.5 + 0.4 * Math.max(h, hell)); K.maleKugel(c, P[k][0], P[k][1], 19 + 4 * h, f); }
  K.davor(c, w); }
