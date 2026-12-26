// Ein Licht wird 512 (388): In jedem Takt teilt sich jedes Licht in zwei, die gerade auseinander laufen (abwechselnd hoch/runter und links/rechts). Neun Teilungen = 512 Lichter in einem sauberen Gitter.
// Dann läuft alles genau rückwärts, bis wieder ein einziges Licht übrig ist. Ende = Anfang.
import * as K from './kern.js';
const { MX, klemm, rgba, mix, zieh, schein } = K;
const TK = 2.4, N = 9, MYY = 960, SX = 55, SY = 37, VOR = 0.3;
export const eigen = true, dauer = TK * (2 * N + 2);
const FA = ['#ffffff', '#ff4a6a', '#ff7a3a', '#ffb02e', '#ffe14a', '#8ae84a', '#2fe0a8', '#38c8ff', '#6c8cff', '#c06cff'];
// EB[n] = Orte nach n Teilungen; Kind i kommt von Elter i >> 1
const EB = [[[MX, MYY]]];
for (let n = 1; n <= N; n++) { const hoch = n % 2 === 1, d = hoch ? (32 * SY) / 2 ** ((n + 1) / 2 + 1) : (16 * SX) / 2 ** (n / 2 + 1); EB.push(EB[n - 1].flatMap(([x, y]) => hoch ? [[x, y - d], [x, y + d]] : [[x - d, y], [x + d, y]])); }
const linien = (n, u) => { const p = new Path2D(); EB[n].forEach(([x, y], i) => { const [a, b] = EB[n - 1][i >> 1]; p.moveTo(a, b); p.lineTo(a + (x - a) * u, b + (y - b) * u); }); return p; };
const FERTIG = EB.map((_, n) => (n ? linien(n, 1) : null));
const lauf = (u) => u * u * (3 - 2 * u) * 0.55 + u * 0.45;
// Stand zur Zeit t: h = Höhe im Baum (0 … 9), hin oder zurück
const stand = (t) => { const s = ((t / TK) % (2 * N + 2) + 2 * N + 2) % (2 * N + 2); if (s >= 2 * N + 1) return [0, 0]; if (s < N) return [Math.floor(s) + lauf(s % 1), 1]; if (s < N + 1) return [N, 0]; const r = 2 * N + 1 - s; return [Math.ceil(r) - lauf(1 - (r - Math.ceil(r) + 1)), -1]; };
export function neu() { return K.neueWelt({ farben: ['#ffffff'], fr: 0, stoss: false }); }
export function schritt(w, dt) { const t = w.t + VOR, M = 2 * N + 2, a = Math.floor(t / TK + 1e-9), b = Math.floor((t + dt) / TK + 1e-9);
  if (b > a) { const s = b % M, n = s <= N ? s : M - 1 - s; w.puls = 1; w.takt = n;
    if (s === N) { w.laut('akkord', 1.1, MX, 100); w.puls = 1.6; } else if (s === N + 1) w.laut('ring', 0.7, MX, 4);
    else if (n === 0) { w.laut('akkord', s ? 1.0 : 0.6, MX, 0); w.laut('harfe', 0.9, MX, 0); w.puls = 1.4; }
    else { w.laut('harfe', 1.0, MX, n + 1); w.laut('harfe', 0.6, MX - 160, Math.max(0, n - 1)); w.laut('harfe', 0.6, MX + 160, n + 3); if (n % 2 === 0) w.laut('akkord', 0.55, MX, n / 2); }
    if (n < 6) EB[n].forEach(([x, y]) => w.welle(x, y, FA[Math.min(N, n + 1)], 90 - 11 * n, 0.6, 5 - 0.5 * n)); }
  // leises Ticken auf dem halben Takt
  if (Math.floor(t / TK + 0.5 + 1e-9) < Math.floor((t + dt) / TK + 0.5 + 1e-9)) w.laut('tapp', 0.28, MX);
  w.puls = (w.puls || 0) * Math.exp(-dt * 3);
}
export function male(c, w) {
  const t = w.t + VOR, [h, ri] = stand(t), pu = w.puls || 0, n = Math.min(N, Math.ceil(h - 1e-6)), u = n ? h - (n - 1) : 0; K.grund(c, w, '#101634');
  const zahl = 2 ** n;
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = mix(FA[n], '#ffffff', 0.45); c.font = `800 ${118 * (1 + 0.1 * Math.min(1, pu))}px Zahl`; c.fillText(String(zahl), MX, 218);
  const T = [['IT SPLITS ON EVERY BEAT', -1, 6.6], ['HOW MANY WILL FIT?', 9.8, 14.2], ['512 LIGHTS', 21.7, 24], ['NOW BACK TO ONE', 24.4, 30], ['ALMOST HOME...', 38.5, 43], ['ONE.', 45.65, 47.95]].find(([, a, b]) => t >= a && t < b);
  if (T) { c.font = '800 38px Zahl'; c.letterSpacing = '4px'; c.fillStyle = `rgba(216,222,255,${0.95 * klemm((t - T[1]) / 0.3) * klemm((T[2] - t) / 0.3)})`; c.fillText(T[0], MX + 2, 312); }
  c.restore();
  c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  for (let m = 1; m <= n; m++) { const p = m < n || u >= 1 ? FERTIG[m] : linien(m, u), b = Math.max(1.6, 7 - 0.62 * m), al = 0.62 + 0.3 * Math.min(1, pu); zieh(c, p, rgba(FA[m], 0.13 + 0.12 * Math.min(1, pu)), b * 4.2); zieh(c, p, rgba(FA[m], al), b); }
  c.restore();
  const O = n ? EB[n].map(([x, y], i) => { const [a, b] = EB[n - 1][i >> 1]; return [a + (x - a) * u, b + (y - b) * u]; }) : EB[0];
  const r = [24, 23, 21, 19, 17, 15, 13, 11, 9.5, 8.5][n] * (1 + 0.16 * Math.min(1.4, pu)), f = mix(FA[n], '#ffffff', 0.25 + 0.4 * Math.min(1, pu));
  if (zahl <= 32) for (const [x, y] of O) { schein(c, x, y, r * 3.6, FA[n], 0.5 + 0.3 * Math.min(1, pu)); K.maleKugel(c, x, y, r, f); }
  else { const kreis = (q) => { const p = new Path2D(); for (const [x, y] of O) { p.moveTo(x + q, y); p.arc(x, y, q, 0, 7); } return p; };
    c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rgba(FA[n], 0.12 + 0.1 * Math.min(1, pu)); c.fill(kreis(r * 2.3)); c.fillStyle = rgba(FA[n], 0.2); c.fill(kreis(r * 1.6)); c.restore();
    c.fillStyle = f; c.fill(kreis(r)); c.fillStyle = 'rgba(255,255,255,0.75)'; const p = new Path2D(); for (const [x, y] of O) { p.moveTo(x, y); p.arc(x - r * 0.28, y - r * 0.3, r * 0.3, 0, 7); } c.fill(p); }
  K.davor(c, w);
}
