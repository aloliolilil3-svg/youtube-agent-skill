// Posen: Gelenkwinkel einer Klötzchenfigur als reine Zahlen (kein three.js) – damit laufen
// Animationen deterministisch, in Node testbar und im Browser identisch.
//
// Gelenke (Radiant, Euler-Reihenfolge YXZ, Figur schaut lokal nach +Z, ihre rechte Seite ist -X):
//   koerper [x vor/zurück lehnen (+ = vor), y verdrehen, z seitlich]
//   kopf    [x nicken (+ = runter), y drehen (+ = nach links der Figur = +X), z neigen]
//   arm_r / arm_l [x (− = nach vorn/oben schwingen; −π/2 = waagrecht nach vorn), y (gieren),
//                  z (seitlich anheben: arm_r −, arm_l +)]
//   bein_r / bein_l [x (− = nach vorn), y, z (spreizen: bein_r −, bein_l +)]
//   wurzel  [dx, dy, dz] Versatz des Beckens in Metern (lokal; dy − = tiefer)
//   kippen  [x, y, z] Drehung des ganzen Körpers um das Becken (liegen: x = −π/2)
//   skala   [sx, sy, sz] Squash & Stretch (1 = normal)

export const GELENKE = ['koerper', 'kopf', 'arm_r', 'arm_l', 'bein_r', 'bein_l', 'wurzel', 'kippen'];

export function leerePose() {
  return {
    koerper: [0, 0, 0], kopf: [0, 0, 0], arm_r: [0, 0, 0], arm_l: [0, 0, 0],
    bein_r: [0, 0, 0], bein_l: [0, 0, 0], wurzel: [0, 0, 0], kippen: [0, 0, 0], skala: [1, 1, 1],
  };
}

export function kopiere(p) {
  const o = {};
  for (const k of Object.keys(p)) o[k] = Array.isArray(p[k]) ? p[k].slice() : p[k];
  return o;
}

/** Mischt `ziel` (Teilpose) mit Gewicht w in `basis` (ersetzen). */
export function mische(basis, ziel, w) {
  if (!ziel || w <= 0) return basis;
  for (const k of Object.keys(ziel)) {
    const z = ziel[k];
    if (!Array.isArray(z)) continue;
    const b = basis[k] || (k === 'skala' ? [1, 1, 1] : [0, 0, 0]);
    basis[k] = [b[0] + (z[0] - b[0]) * w, b[1] + (z[1] - b[1]) * w, b[2] + (z[2] - b[2]) * w];
  }
  return basis;
}

/** Addiert `zusatz` (Teilpose) mit Gewicht w zu `basis`. Skala wird multipliziert. */
export function addiere(basis, zusatz, w) {
  if (!zusatz || w <= 0) return basis;
  for (const k of Object.keys(zusatz)) {
    const z = zusatz[k];
    if (!Array.isArray(z)) continue;
    if (k === 'skala') {
      const b = basis.skala || [1, 1, 1];
      basis.skala = [b[0] * (1 + (z[0] - 1) * w), b[1] * (1 + (z[1] - 1) * w), b[2] * (1 + (z[2] - 1) * w)];
      continue;
    }
    const b = basis[k] || [0, 0, 0];
    basis[k] = [b[0] + z[0] * w, b[1] + z[1] * w, b[2] + z[2] * w];
  }
  return basis;
}

/** Spiegelt eine Teilpose links↔rechts (für Gesten mit „hand“). */
export function spiegel(p) {
  const o = {};
  const tausch = { arm_r: 'arm_l', arm_l: 'arm_r', bein_r: 'bein_l', bein_l: 'bein_r' };
  for (const [k, v] of Object.entries(p)) {
    if (!Array.isArray(v)) { o[k] = v; continue; }
    const z = tausch[k] || k;
    if (k === 'skala') { o[k] = v.slice(); continue; }
    if (k === 'wurzel') { o[z] = [-v[0], v[1], v[2]]; continue; }
    // Spiegelung an der YZ-Ebene: x bleibt, y und z kehren das Vorzeichen um
    o[z] = [v[0], -v[1], -v[2]];
  }
  return o;
}

/** Keyframes: [[zeit, teilpose], …] → Teilpose zur Zeit t (sanft interpoliert). */
export function keyframes(liste, t) {
  if (t <= liste[0][0]) return kopiere(liste[0][1]);
  for (let i = 1; i < liste.length; i++) {
    const [t1, p1] = liste[i];
    if (t <= t1) {
      const [t0, p0] = liste[i - 1];
      const k = t1 > t0 ? (t - t0) / (t1 - t0) : 1;
      const s = k * k * (3 - 2 * k);
      const out = {};
      for (const key of new Set([...Object.keys(p0), ...Object.keys(p1)])) {
        const a = p0[key] || p1[key], b = p1[key] || p0[key];
        out[key] = [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s];
      }
      return out;
    }
  }
  return kopiere(liste[liste.length - 1][1]);
}

/** Winkel (Radiant) auf (−π, π] normieren. */
export function normWinkel(a) {
  let x = a % (2 * Math.PI);
  if (x > Math.PI) x -= 2 * Math.PI;
  if (x <= -Math.PI) x += 2 * Math.PI;
  return x;
}
/** Kürzeste Interpolation zweier Winkel (Radiant). */
export function winkelLerp(a, b, k) { return a + normWinkel(b - a) * k; }
export const GRAD = Math.PI / 180;
