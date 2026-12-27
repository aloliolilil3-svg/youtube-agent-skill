// Drehteller: Kugeln auf einer drehenden Platte, echte Reibung (erst Rutschen, dann Rollen). Volle Kugel: I = 2/5 m r².
// Rollt sie, folgt von selbst: v' = 2/7 · Drehzahl × v → jede Bahn ist ein Kreis. Nichts wird gelenkt.
export const UM = 0.9, OM = 2 * Math.PI * UM, PER = 1 / UM * 3.5, HZ = 60;
// kugeln: [{x,y,vx,vy,ab}] (Ort zur Tellermitte), stoesse: [{t,i,vx,vy}], om(t) = Drehgeschwindigkeit, k = Trägheitszahl
export function rechne({ kugeln, stoesse = [], dauer, om = () => OM, mu = 2600, k = 0.4, rand = 490 }) {
  const n = kugeln.length, F = Math.ceil(dauer * HZ) + 1, SUB = 32, dt = 1 / HZ / SUB, m = (k || 0.4), e = 1 + 1 / m;
  const P = new Float32Array(n * F * 2), Q = new Float32Array(n * F * 2), W = new Float32Array(F), weg = new Float32Array(n).fill(1e9);
  const X = kugeln.map((b) => ({ x: b.x, y: b.y, vx: b.vx || 0, vy: b.vy || 0, qx: 0, qy: 0, ab: b.ab || 0, frei: false })); let wi = 0; const st = [...stoesse].sort((a, b) => a.t - b.t); let si = 0;
  for (let f = 0; f < F; f++) { W[f] = wi; X.forEach((b, i) => { P[(i * F + f) * 2] = b.x; P[(i * F + f) * 2 + 1] = b.y; Q[(i * F + f) * 2] = b.qx; Q[(i * F + f) * 2 + 1] = b.qy; });
    for (let s = 0; s < SUB; s++) { const t = (f + s / SUB) / HZ, o = om(t); wi += o * dt;
      while (si < st.length && st[si].t <= t) { const q = st[si++]; for (const b of q.i === undefined ? X : [X[q.i]]) { b.vx += q.vx; b.vy += q.vy; } }
      X.forEach((b, i) => { if (t < b.ab) return; if (!b.frei) { const ux = b.vx + b.qx + o * b.y, uy = b.vy + b.qy - o * b.x; let ax = (-o * b.vy * dt - ux) / (e * dt), ay = (o * b.vx * dt - uy) / (e * dt); const a = Math.hypot(ax, ay); if (a > mu) { ax *= mu / a; ay *= mu / a; }
          b.vx += ax * dt; b.vy += ay * dt; b.qx += ax * dt / m; b.qy += ay * dt / m; if (Math.hypot(b.x, b.y) > rand) { b.frei = true; weg[i] = t; } }
        b.x += b.vx * dt; b.y += b.vy * dt; }); } }
  return { n, F, P, Q, W, weg, ort(i, t) { const f = Math.max(0, Math.min(F - 1.001, t * HZ)), a = Math.floor(f), u = f - a, o = (i * F + a) * 2; return [P[o] + (P[o + 2] - P[o]) * u, P[o + 1] + (P[o + 3] - P[o + 1]) * u]; }, winkel(t) { const f = Math.max(0, Math.min(F - 1.001, t * HZ)), a = Math.floor(f); return W[a] + (W[a + 1] - W[a]) * (f - a); } };
}
