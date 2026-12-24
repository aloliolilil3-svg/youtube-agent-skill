// Farben: deutsche Farbnamen + Hex. Läuft in Node und im Browser.
// Im Drehbuch ist jede Farbe "#rrggbb", "#rgb" oder ein Name aus FARBEN.

export const FARBEN = {
  weiss: '#f7f7f2', schwarz: '#1d1d22', grau: '#8c8f96', hellgrau: '#c9ccd1', dunkelgrau: '#4a4d55',
  rot: '#e0403a', dunkelrot: '#9e2a2b', rosa: '#f6a5c0', pink: '#e9489e', orange: '#ff8a1f',
  gelb: '#f7cf2d', gold: '#e9b52b', beige: '#e8d4a8', creme: '#f6ecd4', braun: '#8a5a33',
  hellbraun: '#b9834f', dunkelbraun: '#5a3920', gruen: '#46a83a', hellgruen: '#8fd35a',
  dunkelgruen: '#2f6b2a', tuerkis: '#2ec4b6', hellblau: '#7ec8f2', blau: '#2f6fdb',
  dunkelblau: '#22357a', lila: '#8a4fd6', flieder: '#c3a6ec', silber: '#c8ccd4', mint: '#9fe8c8',
};

// Hautfarben (Namen für „haut“)
export const HAUT = {
  hell: '#f6d2b0', mittel: '#e8b48a', gebraeunt: '#c98d5e', dunkel: '#8d5a3b', sehr_dunkel: '#5e3a26',
  gelb: '#f5cf4a',  // klassische Spielfigur-Farbe
};

const HEX_RE = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** true, wenn der Wert eine gültige Farbe ist. */
export function istFarbe(w, extra = {}) {
  return typeof w === 'string' && (HEX_RE.test(w) || Object.prototype.hasOwnProperty.call(FARBEN, w) || Object.prototype.hasOwnProperty.call(extra, w));
}

/** Farbe → "#rrggbb" (oder Fallback). */
export function hex(w, fallback = '#ff00ff', extra = {}) {
  if (typeof w !== 'string') return fallback;
  if (Object.prototype.hasOwnProperty.call(extra, w)) return extra[w];
  if (Object.prototype.hasOwnProperty.call(FARBEN, w)) return FARBEN[w];
  if (HEX_RE.test(w)) {
    if (w.length === 4) return '#' + w[1] + w[1] + w[2] + w[2] + w[3] + w[3];
    return w.toLowerCase();
  }
  return fallback;
}

/** "#rrggbb" → [r,g,b] in 0..1 (sRGB). */
export function rgb(w) {
  const h = hex(w);
  return [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
}

/** Mischt zwei Farben (sRGB) → "#rrggbb". */
export function mische(a, b, k) {
  const x = rgb(a), y = rgb(b);
  const c = x.map((v, i) => Math.round((v + (y[i] - v) * k) * 255));
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
}

/** Heller (k>0) oder dunkler (k<0) machen. */
export function hellig(a, k) { return k >= 0 ? mische(a, '#ffffff', k) : mische(a, '#000000', -k); }
