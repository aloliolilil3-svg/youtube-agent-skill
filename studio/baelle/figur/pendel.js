// Pendelwelle (360): zwölf Lichter an geraden Fäden, alle am selben Punkt. In 45 s schwingt das längste genau 20-mal, das kürzeste 31-mal (Längen wie in echt: 1/Anzahl²).
// Darum laufen sie auseinander, bilden von selbst 4, 3 und 2 gerade Linien und stehen am Ende wieder genau in einer (= Anfang). Nichts wird nachgeholfen, jeder Ton ist ein Durchgang durch die Mitte.
import * as K from './kern.js';
const { MX, TAU, klemm, lerp, glatt, zwischen, rgba, mix, zieh, ell, schein } = K;
export const eigen = true, dauer = 45; const N = 12, N0 = 20, Y0 = 430, LMAX = 1040, AMP = 0.46;
const FA = ['#ff4a7a', '#ff6a4a', '#ff9a3a', '#ffd23a', '#c8f04a', '#5ae86a', '#3ae8b0', '#3ad8ff', '#4a9aff', '#7a7aff', '#b06aff', '#ff6af0'];
const nk = (i) => N0 + i, len = (i) => LMAX * (N0 / nk(i)) ** 2, win = (i, t) => AMP * Math.cos(TAU * nk(i) * t / dauer), ort = (i, t) => { const a = win(i, t), l = len(i); return [MX + l * Math.sin(a), Y0 + l * Math.cos(a)]; };
// Augenblicke, in denen sich von selbst gerade Linien bilden
const TREFF = [[1 / 6, 4], [1 / 4, 3], [1 / 3, 2], [1 / 2, 2], [2 / 3, 2], [3 / 4, 3], [5 / 6, 4]].map(([u, n]) => [u * dauer, n]);
const seit = (i, t) => { const p = nk(i) * t / dauer - 0.75, u = p - Math.floor(p); return u * dauer / nk(i); }; // Zeit seit dem letzten Durchgang nach rechts
export function neu() { return K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }); }
export function schritt(w, dt) { const t = w.t, um = (x) => t <= x && x < t + dt;
  for (let i = 0; i < N; i++) if (Math.floor(nk(i) * (t + dt) / dauer - 0.75) > Math.floor(nk(i) * t / dauer - 0.75)) w.laut('harfe', 0.62, MX + 300 * (i / 11 - 0.5), i + 1);
  TREFF.forEach(([x, n], q) => { if (um(x)) { w.laut('akkord', n === 2 && q === 3 ? 1.1 : 0.8, MX, [1, 3, 5, 6, 8, 9, 11][q]); w.puls2 = 1; } });
  if (um(0.02)) { w.laut('akkord', 1.1, MX, 100); w.puls2 = 1; } if (um(dauer - 0.9)) w.laut('ring', 0.5);
  w.puls2 = (w.puls2 || 0) * Math.exp(-dt * 2.2);
}
export function male(c, w) {
  const t = w.t, P = Array.from({ length: N }, (_, i) => ort(i, t)); K.grund(c, w, '#141238');
  const nah = TREFF.find(([x]) => t > x - 0.12 && t < x + 1.15), eins = t < 1.3 || t > dauer - 0.35, s = nah ? `${nah[1]} LINES` : eins ? '1 LINE' : t > dauer - 5 ? 'THEY ARE COMING BACK...' : t > dauer / 2 + 1.1 && t < dauer / 2 + 4 ? 'HALFWAY' : t < 6 ? 'NOW WAIT...' : '', al = nah ? klemm((t - nah[0] + 0.12) / 0.15) * klemm((nah[0] + 1.15 - t) / 0.3) : 1;
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `800 ${nah || eins ? 66 : 44}px Zahl`; c.letterSpacing = '6px'; c.fillStyle = rgba(nah || eins ? '#ffe9a8' : '#d8dcff', 0.95 * al); if (s) c.fillText(s, MX + 3, 320); c.restore();
  // Mitte: hier klingt jeder Durchgang
  c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; zieh(c, new Path2D(`M${MX},${Y0} L${MX},${Y0 + LMAX + 46}`), 'rgba(160,170,255,.16)', 3);
  zieh(c, new Path2D(`M${MX - 190},${Y0} L${MX + 190},${Y0}`), 'rgba(255,240,200,.25)', 20); zieh(c, new Path2D(`M${MX - 190},${Y0} L${MX + 190},${Y0}`), '#fff2cc', 7);
  // Schlange: ein feines Licht verbindet alle Kugeln
  { const p = new Path2D(); P.forEach(([x, y], i) => p[i ? 'lineTo' : 'moveTo'](x, y)); c.lineJoin = 'round'; zieh(c, p, `rgba(255,255,255,${0.1 + 0.25 * (w.puls2 || 0)})`, 12); zieh(c, p, `rgba(255,255,255,${0.3 + 0.5 * (w.puls2 || 0)})`, 3); }
  for (let i = N - 1; i >= 0; i--) { const [x, y] = P[i], f = FA[i], h = Math.exp(-seit(i, t) * 5), g = c.createLinearGradient(MX, Y0, x, y); g.addColorStop(0, rgba(f, 0.12 + 0.3 * h)); g.addColorStop(1, rgba(f, 0.65 + 0.35 * h)); zieh(c, new Path2D(`M${MX},${Y0} L${x},${y}`), g, 2.6 + 2.4 * h);
    for (let n = 0; n < 16; n++) { const a = ort(i, t - n * 0.022), b = ort(i, t - (n + 1) * 0.022); zieh(c, new Path2D(`M${a[0]},${a[1]} L${b[0]},${b[1]}`), rgba(f, 0.42 * (1 - n / 16) ** 1.6), lerp(26, 6, n / 16)); } }
  c.restore();
  for (let i = N - 1; i >= 0; i--) { const [x, y] = P[i], f = FA[i], h = Math.exp(-seit(i, t) * 5), r = lerp(27, 17, i / 11) * (1 + 0.22 * h); schein(c, x, y, r * 3.2, f, 0.45 + 0.5 * h); K.maleKugel(c, x, y, r, mix(f, '#ffffff', 0.12 + 0.55 * h)); }
  { const f = '#fff2cc'; schein(c, MX, Y0, 60, f, 0.5); K.maleKugel(c, MX, Y0, 13, f); }
  K.davor(c, w);
}
