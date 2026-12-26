// Sechs Formen aus geraden Linien (380): Dreieck, Viereck, Fünfeck, Sechseck, Zehneck, Zwölfeck. Alle teilen sich dieselbe Grundlinie und haben gleich lange Seiten.
// Auf jeder läuft ein Licht, alle genau gleich schnell (eine Seite = 0,75 s). Wer herum ist, klingt. Erst nach 60 Seiten (kleinstes gemeinsames Vielfaches) = 45 s laufen alle wieder gemeinsam über die Grundlinie.
import * as K from './kern.js';
const { MX, TAU, klemm, lerp, zwischen, rgba, mix, zieh, schein } = K;
export const eigen = true, dauer = 45; const TK = 0.75, L = 240, YB = 1395, VOR = 1.35, RB = 21;
const FO = [[3, '#ff4a6a', 10], [4, '#ffa02e', 8], [5, '#ffe14a', 6], [6, '#4ae87a', 4], [10, '#38c8ff', 2], [12, '#a06cff', 0]].map(([n, f, k]) => { const E = [[MX - L / 2, YB]]; let r = 0; for (let i = 0; i < n; i++) { const [x, y] = E[i]; E.push([x + L * Math.cos(r), y - L * Math.sin(r)]); r += TAU / n; } const p = new Path2D(); E.slice(0, n).forEach(([x, y], i) => p[i ? 'lineTo' : 'moveTo'](x, y)); p.closePath(); return { n, f, k, E, p }; });
const ort = (F, t) => { const s = ((t / TK) % F.n + F.n) % F.n, i = Math.min(F.n - 1, Math.floor(s)), u = s - i, a = F.E[i], b = F.E[i + 1]; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; };
const seitRunde = (F, t) => ((t % (F.n * TK)) + F.n * TK) % (F.n * TK), seitEcke = (t) => ((t % TK) + TK) % TK;
export function neu() { return K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }); }
export function schritt(w, dt) { const t = w.t + VOR, a = Math.floor(t / TK + 1e-9), b = Math.floor((t + dt) / TK + 1e-9);
  if (b > a) { const da = FO.filter((F) => b % F.n === 0); w.laut('tapp', 0.3, MX);
    if (da.length === FO.length) { w.laut('akkord', 1.15, MX, 100); w.puls2 = 1; } else { da.forEach((F) => w.laut('harfe', 0.95, MX - 200 + 40 * F.k, F.k)); if (da.length >= 4) { w.laut('akkord', 0.7, MX, b === 30 ? 8 : 4); w.puls2 = 0.55; } }
    da.forEach((F) => w.welle(MX - L / 2, YB, F.f, 60 + 8 * da.length, 0.6, 5)); }
  w.puls2 = (w.puls2 || 0) * Math.exp(-dt * 1.8);
}
export function male(c, w) {
  const t = w.t + VOR, pu = w.puls2 || 0; K.grund(c, w, '#0f1a38');
  const T = [['SAME SPEED. DIFFERENT SHAPES.', -9, 6], ['WHEN WILL THEY MEET AGAIN?', 7.5, 12.5], ['SO CLOSE!', 22.4, 25], ['WAIT FOR IT...', 39.6, 44.6], ['TOGETHER!', 44.95, 99]].find(([, a, b]) => t >= a && t < b);
  if (T) { const al = klemm((t - T[1]) / 0.35) * klemm((T[2] - t) / 0.35); c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 42px Zahl'; c.letterSpacing = '4px'; c.fillStyle = `rgba(216,222,255,${0.95 * al})`; c.fillText(T[0], MX + 2, 300); c.restore(); }
  c.save(); c.globalCompositeOperation = 'lighter'; c.lineJoin = 'round'; c.lineCap = 'round';
  for (const F of [...FO].reverse()) { const h = Math.max(Math.exp(-seitRunde(F, t) * 2.4), pu); zieh(c, F.p, rgba(F.f, 0.1 + 0.32 * h), 22); zieh(c, F.p, rgba(F.f, 0.5 + 0.5 * h), 3.5 + 3.5 * h); F.E.slice(0, F.n).forEach(([x, y]) => schein(c, x, y, 26, F.f, 0.35 + 0.4 * h)); }
  // gemeinsame Grundlinie
  { const p = new Path2D(`M${MX - L / 2},${YB} L${MX + L / 2},${YB}`); zieh(c, p, `rgba(220,230,255,${0.22 + 0.5 * pu})`, 26); zieh(c, p, '#eef3ff', 6); }
  // Schweif: nur auf der eigenen Linie
  for (const F of FO) for (let i = 0; i < 26; i++) { const [x1, y1] = ort(F, t - i * 0.022), [x2, y2] = ort(F, t - (i + 1) * 0.022); zieh(c, new Path2D(`M${x1},${y1} L${x2},${y2}`), rgba(F.f, 0.55 * (1 - i / 26) ** 1.5), lerp(30, 5, i / 26)); }
  c.restore();
  const e = Math.exp(-seitEcke(t) * 9);
  for (const F of FO) { const [x, y] = ort(F, t); schein(c, x, y, RB * 3.4, F.f, 0.5 + 0.35 * e); K.maleKugel(c, x, y, RB * (1 + 0.12 * e), mix(F.f, '#ffffff', 0.12 + 0.35 * e)); }
  K.davor(c, w);
}
