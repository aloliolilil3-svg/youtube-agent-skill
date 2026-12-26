// 24 Quadrate, ineinander, jedes dreht sich immer gleich schnell (372). Nur gerade Linien. Das kleinste schafft in 48 s genau 24 Vierteldrehungen, das nächste 23 … das größte eine.
// Von selbst entstehen Strudel, Sterne aus 6, 4, 3 und 2 Winkeln und bei 44 s liegen alle genau gerade ineinander. Der Film beginnt 4 s danach mitten im Strudel; Ende = Anfang.
import * as K from './kern.js';
const { MX, TAU, klemm, lerp, glatt, zwischen, rgba, mix, zieh, schein } = K;
export const eigen = true, dauer = 48; const MY = 960, R = 452, N = 24, V = 4, Q = TAU / 4;
const RB = ['#ff4a8a', '#ff7a4a', '#ffc83a', '#8af05a', '#2ae8b8', '#3ab8ff', '#8a7aff', '#e86aff'], farbe = (u) => { const x = ((u % 1) + 1) % 1 * (RB.length - 1), i = Math.floor(x); return mix(RB[i], RB[Math.min(RB.length - 1, i + 1)], x - i); };
const FN = Array.from({ length: N }, (_, i) => farbe(i / N)), rad = (i) => R * (i + 1) / N, runden = (i) => N - i, dreh = (i, t) => runden(i) * (t + V) / dauer; // in Vierteldrehungen
// Augenblicke, in denen sich die Quadrate von selbst treffen: Zeit, Zahl der Winkel
const TREFF = [[4, 6], [8, 4], [12, 3], [20, 2], [28, 3], [32, 4], [36, 6], [44, 1]], AKK = [1, 4, 2, 5];
const letzter = (t) => { let d = t + dauer - 44, n = 1; for (const [x, a] of TREFF) if (t >= x - 1e-6) { d = t - x; n = a; } return [d, n]; };
export function neu() { return K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }); }
export function schritt(w, dt) { const t = w.t, um = (x) => t <= x && x < t + dt; w.licht = w.licht || {};
  for (let i = 0; i < N; i++) { if (Math.floor(dreh(i, t) + 1e-9) === Math.floor(dreh(i, t + dt) + 1e-9)) continue; w.licht[i] = t; w.laut('harfe', 0.2 + 0.12 * i / N, MX + 260 * Math.sin(i * 2.4), Math.round(14 * (1 - i / (N - 1)))); }
  if (um(0.01)) w.laut('akkord', 0.6, MX, 8); for (const [x, n] of TREFF) if (um(x)) w.laut('akkord', n === 1 ? 1 : 0.7, MX, n === 1 ? 100 : { 6: 7, 4: 8, 3: 10, 2: 12 }[n]);
  for (let x = 2, n = 0; x < 47; x += 2, n++) if (um(x) && !TREFF.some(([q]) => Math.abs(q - x) < 0.1)) w.laut('akkord', 0.3, MX, AKK[n % 4]); }
const kurzT = (d) => d < 1.9;
export function male(c, w) {
  const t = w.t, [d, nw] = letzter(t), puls = Math.exp(-d * 2.0), ganz = nw === 1 ? puls : 0; K.grund(c, w, '#121848'); c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = c.lineJoin = 'round'; schein(c, MX, MY, 560, '#5a6aff', 0.1 + 0.14 * puls + 0.12 * ganz);
  { const k = new Path2D(); k.arc(MX, MY, R + 26, 0, TAU); zieh(c, k, 'rgba(170,190,255,.10)', 16 + 14 * puls); zieh(c, k, 'rgba(215,225,255,.5)', 3); }
  for (let i = N - 1; i >= 0; i--) { const a = dreh(i, t) * Q - TAU / 8, r = rad(i), h = Math.exp(-(t - ((w.licht || {})[i] ?? -9)) * 4.5) * (nw === 1 && kurzT(d) ? 0.22 : nw === 2 && kurzT(d) ? 0.6 : 1), f = FN[i], p = new Path2D(), E = [0, 1, 2, 3].map((k) => [MX + r * Math.cos(a + k * Q), MY + r * Math.sin(a + k * Q)]);
    E.forEach(([x, y], k) => (k ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath(); c.fillStyle = rgba(f, 0.006 + 0.03 * h); c.fill(p); zieh(c, p, rgba(f, 0.1 + 0.25 * h), 10 + 7 * h); zieh(c, p, rgba(mix(f, '#ffffff', 0.08 + 0.6 * h), 0.92), 2.8 + 2.2 * h);
    const g = lerp(3.2, 7.5, i / N) + 4 * h; for (const [x, y] of E) { schein(c, x, y, g * 3.2, f, 0.4 + 0.4 * h); const k = new Path2D(); k.arc(x, y, g, 0, TAU); c.fillStyle = mix(f, '#ffffff', 0.55); c.fill(k); } }
  c.restore();
  const kurz = d < 1.9, f = kurz ? (nw === 1 ? '#ffe28a' : FN[(nw * 5) % N]) : '#cfe0ff', gr = t < 1.9 ? '24' : kurz ? `${nw}` : '24';
  const kl = t < 1.9 ? 'SQUARES. ONE TWIST.' : kurz ? (nw === 1 ? 'PERFECT!' : 'DIFFERENT ANGLES LEFT'.replace(t > 24 ? ' LEFT' : '~', '')) : t < 4 ? 'STRAIGHT LINES ONLY' : t < 8 ? 'NOBODY STOPS THEM' : t < 12 ? 'WAIT FOR IT...' : t < 17 ? 'EVERY SQUARE KEEPS ITS SPEED' : t < 20 ? 'WAIT FOR IT...' : t < 25 ? 'THEY NEVER SLOW DOWN' : t < 28 ? 'WAIT FOR IT...' : t < 36 ? 'KEEP WATCHING' : t < 41 ? 'ONE ANGLE. ALL 24.' : t < 44 ? 'WAIT FOR IT...' : 'SQUARES. ONE TWIST.', po = 0.16 * (t < 1.9 ? 0 : puls);
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.translate(MX, 230); c.scale(1 + po, 1 + po); c.font = '900 150px Zahl'; c.shadowColor = rgba(f, 0.6); c.shadowBlur = 30; c.fillStyle = mix(f, '#ffffff', 0.55); c.fillText(gr, 0, 0); c.restore();
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 46px Zahl'; c.letterSpacing = '3px'; c.shadowColor = rgba(f, 0.6); c.shadowBlur = 22; c.fillStyle = mix(f, '#ffffff', 0.35); c.fillText(kl, MX, 352); c.restore(); K.davor(c, w);
}
