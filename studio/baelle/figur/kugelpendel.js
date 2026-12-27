// Kugelpendel (470): 1 Kugel rein, 1 raus. 2 rein, 2 raus. 3 von 5? 2 + 1? Eine Riesenkugel, eine Winzige gegen den Riesen, dann 9 Reihen auf einmal. Echte Pendel, echte Stöße, jeder Schlag im selben Takt.
import * as K from './kern.js';
import { rechne, HALB } from './kugelpendelrechnung.js';
const { MX, TAU, klemm, lerp } = K, PI = Math.PI; export const eigen = true;
const T0 = 0.2, B = HALB, FB = ['#ff3d6e', '#ff9a1a', '#ffe02a', '#2af08a', '#2ab8ff', '#7a5aff', '#e04aff', '#ff4ab0', '#ff6a3a'], ROT = '#ff3d6e', GOLD = '#ffd23a', EIS = '#7ae8ff', WEISS = '#ffffff', DU = '#120636';
// ab: Schlagnummer des Szenenanfangs, halt: Schläge Wartezeit vor dem Loslassen, n: Länge in Schlägen
const R5 = [54, 54, 54, 54, 54], SZ = [
  { ab: -1, n: 5, halt: 0, rein: 1, raus: 1, z: { L: 640, grad: 23.5, r: R5, links: 1 } },
  { ab: 4, n: 5, halt: 0, rein: 2, raus: 2, z: { L: 640, grad: 23.5, r: R5, links: 2 } },
  { ab: 9, n: 7, halt: 2, rein: 3, raus: 3, frage: true, z: { L: 640, grad: 23.5, r: R5, links: 3 } },
  { ab: 16, n: 6, halt: 1, art: 'beide', z: { L: 640, grad: 23.5, r: R5, links: 2, rechts: 1 } },
  { ab: 22, n: 8, halt: 2, art: 'gross', z: { L: 400, grad: 28, r: [100, 36, 36, 36, 36], links: 1, mitte: 482 } },
  { ab: 30, n: 6, halt: 1, art: 'klein', z: { L: 480, grad: 40, r: [36, 36, 36, 36, 100], links: 1, mitte: 660 } },
  { ab: 36, n: 14, halt: 2, art: 'neun', z: { L: 112, grad: 58, r: Array(9).fill(36) } },
  { ab: 50, n: 1, halt: 0, rein: 1, raus: 1, z: { L: 640, grad: 23.5, r: R5, links: 1 } },
];
const zeit = (j) => T0 + j * B;
SZ.forEach((s) => { s.t0 = zeit(s.ab); s.los = 0.5 * B + s.halt * B; s.erst = s.t0 + s.los + 0.5 * B; const o = { ...s.z, los: s.los, dauer: s.n * B + 0.1 }; s.reihen = s.art === 'neun' ? Array.from({ length: 9 }, (_, i) => rechne({ ...o, links: i + 1 })) : [rechne(o)]; });
export const dauer = Math.round((zeit(50) + 0.7) * 60) / 60; // Ende = Anfang: die Kugel ist 0,25 s unterwegs
// Treffer je Szene: gebündelt
const TON = [], SCHLAG = []; { const p = (t, ...a) => { if (t >= 0) TON.push([t, ...a]); }, L = [60, 64, 67, 72, 76, 79, 84, 88, 91];
  SZ.forEach((s, k) => { if (s.t0 > 0) { p(s.t0, 'plopp', 0.8, 300); p(s.t0, 'marimba', 0.5, 300, 55); } for (let q = 0; q < s.halt; q++) { p(s.t0 + (q + 0.5) * B, 'tapp', 0.5, 300); if (q) p(s.t0 + q * B, 'marimba', 0.45, 300, 55); }
    let letzt = -1, m = 0; const H = s.reihen.flatMap((r, i) => r.hits.map((h) => [s.t0 + h[0], h[1], h[2], i])).sort((a, b) => a[0] - b[0]); s.H = H;
    for (const [t, i, v, r] of H) { if (t >= s.t0 + s.n * B - 0.02) break; if (t - letzt < (s.art === 'neun' ? 0.3 : 0.07)) continue; const neu = t - letzt > 0.4 || letzt < 0; letzt = t; const x = s.reihen[r].x0[i], st = klemm(v / 1000, 0.15, 1); SCHLAG.push([t, k, st]);
      p(t, 'klick', 0.35 + 0.65 * st, x); if (s.art === 'neun') { p(t, 'akkord', 0.75, MX, m % 12); p(t, 'dumpf', 0.35, MX); } else if (s.art) { p(t, 'marimba', 0.35 + 0.5 * st, x, L[(m * 2 + i) % 7]); if (neu && s.art === 'gross') p(t, 'dumpf', 0.8, x); } else { for (let q = 0; q < s.rein; q++) p(t + 0.012 * q, 'marimba', 0.7, x, L[q * 2 + (m % 2)]); } m++; } });
  p(SZ[6].erst, 'akkord', 1, MX, 100); for (let i = 0; i < 9; i++) p(SZ[6].t0 + 0.09 * i, 'marimba', 0.5, 200 + 80 * i, L[i]); }
export const stand = { SCHLAG: SCHLAG.map((x) => x[0]), szenen: SZ.map((s) => [s.t0, s.erst]) };
export function neu() { return Object.assign(K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }), { ruck: 0 }); }
export function schritt(w, dt) { const t = w.t; for (const [z, ...a] of TON) if (t <= z && z < t + dt) w.laut(...a); }
function text(c, s, x, y, p, f, z = 1, a = 1, r = DU, mb = 970, al = 'center') { if (a <= 0 || z <= 0) return; c.save(); c.globalAlpha *= klemm(a); c.translate(x, y); c.font = `900 ${p}px Zahl`; const q = Math.min(z, mb / (c.measureText(s).width + p * 0.2)); c.scale(q, q); c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round'; if (r) { c.strokeStyle = r; c.lineWidth = p * 0.2; c.strokeText(s, 0, 0); } c.fillStyle = f; c.fillText(s, 0, 0); c.restore(); }
const auf = (s, d = 0.28) => (s < 0 ? 0 : s >= d ? 1 : 1 + 0.3 * Math.sin(PI * s / d) - (1 - s / d) ** 3);
const zz = K.zufall(47), STAUB = Array.from({ length: 70 }, () => [zz() * 1080, zz() * 1920, 1.5 + zz() * 3.5, zz() * TAU, 0.4 + zz()]);
const winkel = (r, tt) => { const f = Math.max(0, tt * 60), i = Math.min(r.bilder.length - 2, Math.floor(f)), u = klemm(f - i); return r.bilder[i].map((a, n) => lerp(a, r.bilder[i + 1][n], u)); };
// Schläge leuchten durch die Reihe: wann wurde Kugel i zuletzt getroffen?
const glut = (s, r, i, t) => { let g = 0; for (const [z, a, v, q] of s.H) { if (z > t) break; if (q === r && (a === i || a + 1 === i) && t - z < 0.5) g = Math.max(g, Math.exp(-(t - z) * 7) * klemm(v / 900, 0.1, 1)); } return g; };
function reihe(c, s, ri, y, t, o) { const R = s.reihen[ri], L = R.L, d = t - s.t0, w = winkel(R, d), rr = s.z.r, P = w.map((a, i) => [R.x0[i] + L * Math.sin(a), y + L * Math.cos(a)]);
  // Leuchtspur
  if (o.spur) for (let i = 0; i < P.length; i++) { const om = Math.abs(winkel(R, d + 1 / 60)[i] - w[i]) * 60 * L; if (om < 120) continue; for (let q = 9; q >= 1; q--) { const a = winkel(R, d - q / 75)[i]; K.schein(c, R.x0[i] + L * Math.sin(a), y + L * Math.cos(a), rr[i] * 1.05, o.farbe(i), 0.16 * (1 - q / 10) * klemm(om / 700)); } }
  c.lineCap = 'round'; for (let i = 0; i < P.length; i++) { const sp = Math.min(rr[i] * 0.55, 30), g = glut(s, ri, i, t), p = new Path2D(); p.moveTo(R.x0[i] - sp, y); p.lineTo(P[i][0], P[i][1]); p.lineTo(R.x0[i] + sp, y); K.zieh(c, p, K.rgba(WEISS, 0.42 + 0.5 * g), o.faden); }
  P.forEach(([x, yy], i) => { const g = glut(s, ri, i, t); K.schein(c, x, yy, rr[i] * (2.3 + 1.6 * g), o.farbe(i), 0.35 + 0.6 * g); K.maleKugel(c, x, yy, rr[i], o.farbe(i), w[i]); if (g > 0.05) { c.save(); c.globalAlpha *= 0.55 * g; c.fillStyle = WEISS; c.beginPath(); c.arc(x, yy, rr[i] * 0.97, 0, TAU); c.fill(); c.restore(); } });
  return P; }
const balken = (c, y, x1, x2, f, d) => { const p = new Path2D(); p.moveTo(x1, y); p.lineTo(x2, y); c.lineCap = 'round'; K.zieh(c, p, K.rgba(f, 0.22), d * 3.2); K.zieh(c, p, f, d); K.zieh(c, p, '#ffffff', d * 0.32); };
export function male(c, w) { const t = Math.min(w.t, dauer - 1e-4), k = SZ.findLastIndex((s) => t >= s.t0), s = SZ[k], d = t - s.t0, e = t - s.erst, neun = s.art === 'neun';
  const HG = { gross: ['#3a0a3e', '#8a1a4a'], klein: ['#06283e', '#0a6a7a'], beide: ['#10124a', '#3a2a9a'], neun: ['#0a0424', '#1c0c50'] }[s.art] || ['#1a0a4a', '#5a1a8a']; const G = c.createLinearGradient(0, 0, 0, 1920); G.addColorStop(0, HG[0]); G.addColorStop(0.72, HG[1]); G.addColorStop(1, HG[0]); c.fillStyle = G; c.fillRect(0, 0, 1080, 1920);
  const pu = SCHLAG.reduce((m, [z, q, v]) => (z <= t && t - z < 0.6 && q === k ? Math.max(m, v * Math.exp(-(t - z) * 5)) : m), 0); K.schein(c, MX, neun ? 960 : 1100, 760, s.art === 'gross' ? '#ff6a4a' : s.art === 'klein' ? '#3af0e0' : '#a05aff', 0.22 + 0.3 * pu);
  for (const [x, y, r, p, v] of STAUB) { c.fillStyle = K.rgba(WEISS, 0.12 + 0.12 * Math.sin(t * v + p)); c.beginPath(); c.arc(x, y - ((t * 9 * v) % 40), r, 0, TAU); c.fill(); }
  if (neun) { text(c, '1 TO 9. ALL AT ONCE.', MX, 150, 96, GOLD, auf(d - 0.05)); if (e > 5.2 * B) text(c, 'WHICH ROW IS YOURS?', MX, 262, 70, WEISS, auf(e - 5.2 * B)); else text(c, e < 0 ? 'WATCH THE COLORS' : 'SAME BEAT!', MX, 262, 70, WEISS, auf(e < 0 ? d - 0.4 : e - 0.1));
    for (let i = 0; i < 9; i++) { const y = 345 + 163 * i, a = klemm((d - 0.07 * i) * 6); if (a <= 0) continue; c.save(); c.globalAlpha = a; balken(c, y, 150, 930, FB[i], 7); reihe(c, s, i, y, t, { faden: 2.4, farbe: (q) => FB[q] }); text(c, String(i + 1), 78, y + 6, 62, FB[i], auf(d - 0.07 * i)); c.restore(); } }
  else { const L = s.z.L, YB = 1240 - L - Math.max(...s.z.r) * (s.art === 'gross' || s.art === 'klein' ? 0.6 : 0), BO = 1240 + (s.art === 'gross' || s.art === 'klein' ? 62 : 54) + 36, F = s.art === 'gross' ? (i) => (i ? ['', '#ffe02a', '#2af08a', '#2ab8ff', '#e04aff'][i] : ROT) : s.art === 'klein' ? (i) => (i === 4 ? '#ff7a1a' : ['#ff4ab0', '#ffe02a', '#2af08a', '#2ab8ff'][i]) : (i) => FB[i];
    const bau = (o) => { balken(c, YB, 90, 990, GOLD, 13); for (const x of [90, 990]) { const p = new Path2D(); p.moveTo(x, YB); p.lineTo(x, BO); K.zieh(c, p, K.rgba(GOLD, 0.75), 9); } return reihe(c, s, 0, YB, t, { faden: 4, farbe: F, spur: o }); };
    // Spiegelbild im Boden
    c.save(); c.beginPath(); c.rect(0, BO, 1080, 1920 - BO); c.clip(); c.globalAlpha = 0.32; c.translate(0, 2 * BO); c.scale(1, -1); bau(false); c.restore(); const g2 = c.createLinearGradient(0, BO, 0, BO + 420); g2.addColorStop(0, K.rgba(HG[1], 0)); g2.addColorStop(1, HG[0]); c.fillStyle = g2; c.fillRect(0, BO, 1080, 1920 - BO); { const p = new Path2D(); p.moveTo(0, BO); p.lineTo(1080, BO); K.zieh(c, p, K.rgba(WEISS, 0.5), 4); }
    bau(true);
    // Funken am Treffpunkt
    for (const [z, a, v] of s.H) { const q = t - z; if (q < 0 || q > 0.4 || v < 250) continue; const x = s.reihen[0].x0[a] + s.z.r[a], y = YB + L; c.save(); c.globalAlpha = (1 - q / 0.4) * klemm(v / 900) * 0.7; c.strokeStyle = WEISS; c.lineWidth = 7 * (1 - q / 0.4) + 1; c.beginPath(); c.arc(x, y, 30 + 330 * q, 0, TAU); c.stroke(); c.restore(); }
    // Schrift oben
    const X1 = 290, X2 = 790, Y = 250;
    if (s.rein) { const n = s.rein, fr = s.frage && e < 0; text(c, `${n} IN`, X1, Y, 170, EIS, k ? auf(d) : 1, 1, DU, 460); if (fr) { text(c, `? OUT`, X2, Y, 170, ROT, auf(d - 0.45) * (1 + 0.05 * Math.sin(t * 8)), 1, DU, 460); text(c, 'TAKE A GUESS', MX, 420, 74, WEISS, auf(d - 0.9)); } else if (e >= 0 || k === 0 || k === 7) text(c, `${s.raus} OUT`, X2, Y, 170, GOLD, e >= 0 ? auf(e) : 0, 1, DU, 460); if (e >= 0 && s.frage) text(c, 'YELLOW NEVER STOPS!', MX, 420, 86, WEISS, auf(e - 0.9)); else if (k === 0) text(c, 'HOW MANY FLY OUT?', MX, 420, 86, WEISS, 1); }
    if (s.art === 'beide') { text(c, '2', X1 - 60, Y, 200, EIS, auf(d), e < 0 ? 1 : 0); text(c, '1', X2 + 60, Y, 200, ROT, auf(d - 0.15), e < 0 ? 1 : 0); text(c, 'BOTH SIDES?', MX, 420, 92, WEISS, auf(d - 0.4), e < 0 ? 1 : 0); if (e >= 0) { const q = Math.floor(e / B + 1e-6) % 2; text(c, q ? '2' : '1', X1 - 60, Y, 200, q ? EIS : ROT, auf(e % B, 0.2)); text(c, q ? '1' : '2', X2 + 60, Y, 200, q ? ROT : EIS, auf(e % B, 0.2)); text(c, 'THEY SWAP SIDES!', MX, 420, 92, GOLD, auf(e - 0.1)); } }
    if (s.art === 'gross') { text(c, e < 0 ? '1 GIANT IN' : 'EVERYBODY OUT!', MX, 200, 150, e < 0 ? ROT : GOLD, auf(e < 0 ? d : e - 0.05)); text(c, e < 0 ? 'HOW MANY FLY?' : 'THE GIANT KEEPS GOING', MX, 350, 84, WEISS, auf(e < 0 ? d - 0.6 : e - B)); }
    if (s.art === 'klein') { text(c, e < 0 ? 'GIANT AT THE END' : 'IT COMES BACK!', MX, 200, 140, e < 0 ? '#ff9a3a' : GOLD, auf(e < 0 ? d : e - 0.05)); text(c, e < 0 ? '1 TINY BALL IN' : 'THE GIANT SAYS NO', MX, 350, 84, WEISS, auf(e < 0 ? d - 0.45 : e - 0.7)); } }
  for (const q of SZ.slice(1)) { const a = 1 - Math.abs(t - q.t0) / 0.14; if (a > 0) { c.fillStyle = K.rgba('#1a0a4a', klemm(a)); c.fillRect(0, 0, 1080, 1920); } }
}
