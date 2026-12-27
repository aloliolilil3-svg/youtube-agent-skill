// Rechnung für „Looping“ (468): Eine Kugel rollt aus der Höhe h in einen Looping. Rollende Vollkugel: v² = 10/7·g·(h−y); sie fällt, sobald die Bahn sie nicht mehr trägt (Druck < 0). Danach freier Flug, Abprall, Auffangwanne. Nichts wird gelenkt.
export const CX = 735, Y0 = 1190, RO = 210, RB = 26, WI = 62 * Math.PI / 180, RA = 150, XL = 82, XE = 1020, FL = 1640, G = 1350;
const PI = Math.PI, XF = 543, XG = XF - RA * Math.sin(WI), YG = RA * (1 - Math.cos(WI)), LA = RA * WI, SF = CX - XF; // XF = Ende des Bogens, XG/YG = Anfang des Bogens
// Weg der Kugelmitte: s = 0 am tiefsten Punkt des Loopings; davor flach, Bogen, Rampe; danach Kreis; danach Auslauf nach rechts
export const RUND = 2 * PI * RO;
export const ort = (s) => { if (s > RUND) return [CX + s - RUND, 0, 0]; if (s >= 0) { const f = s / RO; return [CX + RO * Math.sin(f), RO * (1 - Math.cos(f)), Math.sin(f)]; } const a = -s; if (a <= SF) return [CX - a, 0, 0]; const b = a - SF; if (b <= LA) { const f = b / RA; return [XF - RA * Math.sin(f), RA * (1 - Math.cos(f)), -Math.sin(f)]; } const l = b - LA; return [XG - l * Math.cos(WI), YG + l * Math.sin(WI), -Math.sin(WI)]; };
export const start = (p) => -(SF + LA + (p / 100 * 2 * RO - YG) / Math.sin(WI)); // p = Prozent der Loopinghöhe
export const oben = (p) => { const [x, y] = ort(start(p)); return [x, Y0 - y]; };
// szenen: [{g, dauer, tempo(t)→Faktor, kugeln:[[prozent, startzeit, farbe, radius]]}]
export function rechne(szenen) {
  const B = [], T = []; let t0 = 0;
  for (const [nr, z] of szenen.entries()) {
    const K = z.kugeln.map(([p, ab, f, r = RB], i) => ({ i, p, ab, f, r, s: start(p), v: 0, art: 'warte', x: 0, y: 0, vx: 0, vy: 0, w: 0, prall: 0, lampe: 0 })); const N = Math.round(z.dauer * 60); let zeit = z.vor ? -z.vor : 0, S = 48, h;
    const schritt = (zeitFilm, still) => { for (const q of K) { if (q.art === 'warte') { if (zeit >= q.ab) q.art = 'bahn'; [q.x, q.y] = ort(q.s); q.y = Y0 - q.y; continue; }
        if (q.art === 'bahn') { const st = ort(q.s)[2]; q.v -= 5 / 7 * z.g * st * h; q.s += q.v * h; const [x, y] = ort(q.s); q.w += q.v * h / q.r; q.x = x; q.y = Y0 - y;
          if (q.s > 0 && q.s < RUND) { const f = q.s / RO, l = Math.floor(f / (2 * PI) * 16 + 0.5); if (l > q.lampe && !still) { q.lampe = l; T.push([zeitFilm, 'lampe', q.i, l, x, nr]); } if (q.v * q.v / RO + z.g * Math.cos(f) < 0) { q.art = 'flug'; q.vx = q.v * Math.cos(f); q.vy = -q.v * Math.sin(f); q.weg = f; T.push([zeitFilm, 'faellt', q.i, f, x, nr]); } }
          if (q.s >= RUND && !q.ziel) { q.ziel = 1; T.push([zeitFilm, 'ziel', q.i, 0, x, nr]); } if (q.x > 1200) q.art = 'fort'; continue; }
        if (q.art === 'flug') { q.vy += z.g * h; q.x += q.vx * h; q.y += q.vy * h; q.w += 2 * h; const dx = q.x - CX, dy = q.y - (Y0 - RO), d = Math.hypot(dx, dy);
          if (!q.prall && d > RO + 0.2 && dx * q.vx + dy * q.vy > 0) { const nx = -dx / d, ny = -dy / d, u = q.vx * nx + q.vy * ny; if (u < -40) { q.vx -= 1.42 * u * nx; q.vy -= 1.42 * u * ny; q.prall = 1; q.prallzeit = zeitFilm; T.push([zeitFilm, 'prall', q.i, -u, q.x, nr]); } }
          const wand = (nx, ny, tief) => { q.x += nx * tief; q.y += ny * tief; const u = q.vx * nx + q.vy * ny; if (u < 0) { if (u < -90) T.push([zeitFilm, 'wanne', q.i, -u, q.x, nr]); const e = u < -60 ? 0.5 : 0; q.vx -= (1 + e) * u * nx; q.vy -= (1 + e) * u * ny; if (ny) q.vx *= 0.9995; } };
          if (q.y > FL - q.r) { wand(0, -1, q.y - FL + q.r); q.unten = 1; } if (q.x < 60 + q.r) wand(1, 0, 60 + q.r - q.x); if (q.x > XE - q.r) wand(-1, 0, q.x - XE + q.r); } }
      const F = K.filter((q) => q.art === 'flug' && q.y > Y0 + 120); for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) { const a = F[i], b = F[j], dx = b.x - a.x, dy = b.y - a.y, m = a.r + b.r; if (Math.abs(dx) > m || Math.abs(dy) > m) continue; const d = Math.hypot(dx, dy) || 1; if (d >= m) continue; const nx = dx / d, ny = dy / d, e = (m - d) * 0.35; a.x -= nx * e; a.y -= ny * e; b.x += nx * e; b.y += ny * e; const u = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (u < 0) { if (u < -110) T.push([zeitFilm, 'stoss', a.i, -u, a.x, nr]); const k = (1 + (u < -60 ? 0.5 : 0)) * u / 2; a.vx += k * nx; a.vy += k * ny; b.vx -= k * nx; b.vy -= k * ny; } } };
    h = 1 / 60 / S; while (zeit < -1e-9) { schritt(t0, true); zeit += h; }
    for (let n = 0; n < N; n++) { const te = z.tempo ? z.tempo(K, zeit, n / 60) : 1; h = te / 60 / S; const zf = t0 + n / 60; B.push({ nr, n, zeit, te, k: K.map((q) => (q.art === 'fort' ? null : [q.x, q.y, q.w, q.art === 'flug' ? (q.prall ? 2 : 1) : 0, q.s])) }); for (let i = 0; i < S; i++) { schritt(zf); zeit += h; } }
    t0 += N / 60; z.K = K;
  }
  return { B, T, dauer: t0 };
}
