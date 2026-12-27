// Rechnung für „Versteckt“ (444): Kugeln fallen in einen Kasten, in dem ein unsichtbares Ding steht. Echte Schwerkraft, echter Abprall, nichts wird gelenkt; nur die Lücke zwischen den Kugeln verrät das Ding.
export const r = 14, L = 100, RR = 980, BODEN = 1560, BZ = 60, MX = 540;
const G = 1900, SUB = 6, IT = 3, h = 1 / (BZ * SUB);
// Formen aus weichen Kapseln: [x1,y1,r1,x2,y2,r2], Abstand zur nächsten Oberfläche (minus = innen)
const kap = (px, py, [ax, ay, ra, bx = ax, by = ay, rb = ra]) => { const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy, u = l ? Math.min(1, Math.max(0, ((px - ax) * dx + (py - ay) * dy) / l)) : 0; return Math.hypot(px - ax - u * dx, py - ay - u * dy) - (ra + (rb - ra) * u); };
export const FORMEN = [
  { name: 'cactus', weich: 16, teile: [[540, 1420, 82, 540, 880, 74], [540, 1290, 50, 372, 1290, 50], [372, 1290, 50, 372, 1110, 48], [540, 1170, 48, 706, 1170, 48], [706, 1170, 48, 706, 980, 46], [470, 1500, 74, 610, 1500, 74]] },
  { name: 'duck', mehr: 74, weich: 26, teile: [[450, 1425, 135, 660, 1420, 138], [700, 1360, 70, 822, 1262, 20], [400, 1320, 100, 390, 1130, 108], [390, 1085, 122], [300, 1105, 40, 208, 1116, 24]] },
  { name: 'cat', mehr: 60, weich: 22, teile: [[540, 1405, 158, 540, 1180, 104], [540, 1010, 122], [462, 950, 46, 432, 850, 10], [618, 950, 46, 648, 850, 10], [640, 1520, 36, 800, 1510, 32], [800, 1510, 32, 838, 1400, 28], [838, 1400, 28, 796, 1320, 24]] },
  { name: 'pot', weich: 20, teile: [[500, 1400, 160, 580, 1400, 160], [700, 1420, 40, 800, 1290, 24], [540, 1230, 28, 540, 1205, 28], [395, 1330, 24, 290, 1330, 24], [290, 1330, 24, 280, 1440, 24], [280, 1440, 24, 400, 1470, 24]] },
];
const RA = 5, NX = Math.ceil((RR - L) / RA) + 9, NY = 260, X0 = L - 4 * RA, Y0 = BODEN - (NY - 5) * RA;
export const abstand = (f, x, y) => { let d = 1e9; const k = f.weich; for (const t of f.teile) { const e = kap(x, y, t), m = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - m * m * k * 0.25; } return d; };
for (const f of FORMEN) { f.gitter = new Float32Array(NX * NY); let a = 0, o = 9999; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const y = Y0 + j * RA, d = abstand(f, X0 + i * RA, y); f.gitter[j * NX + i] = d; if (d < 0 && y < BODEN) { a += RA * RA; o = Math.min(o, y); } } f.flaeche = a; f.oben = o; }
const lies = (f, x, y) => { let u = (x - X0) / RA, v = (y - Y0) / RA; if (v < 0 || u < 0 || u >= NX - 1 || v >= NY - 1) return 999; const i = u | 0, j = v | 0, g = f.gitter, k = j * NX + i; u -= i; v -= j; return (g[k] * (1 - u) + g[k + 1] * u) * (1 - v) + (g[k + NX] * (1 - u) + g[k + NX + 1] * u) * v; };
// Ablauf je Runde: füllen → voll → zeigen → Boden auf → leer
const zuf = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
export function rechne({ saat = 7, rate = [62, 62, 66], vor = 2.1, ende = 5.2 } = {}) {
  const rnd = zuf(saat), P = [], ev = [], X = [], Y = [], C = [], runden = []; let t = -vor, ru = 0, start = t, n = 0, lauf = 0, voll = 0, offen = 0, schluss = 0;
  const zelle = 2 * r, KX = Math.ceil((RR - L) / zelle) + 3, KY = 90, kopf = new Int32Array(KX * KY), nxt = new Int32Array(4000);
  const ziel = FORMEN.map((f) => Math.round(((RR - L) * (BODEN - f.oben + (f.mehr ?? 34)) - f.flaeche) * 0.835 / (Math.PI * r * r)));
  for (let bild = 0; bild < 60 * 90; bild++) {
    const f = FORMEN[ru], ze = t - start;
    if (ru < 3) { if (!voll) { lauf += rate[ru] * Math.min(1, 0.5 + ze * 0.2) * (1 + 0.55 * Math.min(1, Math.max(0, ze - 3) / 5)) / BZ; while (lauf >= 1 && n < ziel[ru]) { lauf--; n++; const s = n % 2 ? -1 : 1, x = MX + s * (210 + 185 * Math.sin(ze * 0.9 + (s > 0 ? 1.4 : 0))) + 26 * (rnd() - 0.5); P.push({ x, y: -30 - 20 * rnd(), vx: 60 * (rnd() - 0.5), vy: 260, id: n, ru, w: rnd(), t0: t }); } if (n >= ziel[ru]) { voll = t; } }
      else if (!offen && t - voll > 3.3) { offen = t; ev.push([t, 'auf', 0, MX]); runden.push({ start, voll, zeig: voll + 1.25, offen, ru }); for (const p of P) { p.fest = 0; } }
      else if (offen && t - offen > 2.0) { ru++; start = t; n = 0; lauf = 0; voll = 0; offen = 0; P.length = 0; if (ru === 3) schluss = t; } }
    else { if (ze > 0.5 && n < 1) { n++; P.push({ x: 540, y: -30, vx: 8, vy: 100, id: n, ru, w: 0.3, t0: t }); } if (ze > 1.9 && n < 34) { lauf += 14 / BZ; while (lauf >= 1) { lauf--; n++; P.push({ x: MX + 330 * (rnd() - 0.5) * 1.4, y: -30, vx: 40 * (rnd() - 0.5), vy: 200, id: n, ru, w: rnd(), t0: t }); } } if (ze > ende) break; }
    const F = FORMEN[ru];
    for (let s = 0; s < SUB; s++) { const N = P.length; for (const p of P) { p.vy += G * h; p.ox = p.x; p.oy = p.y; p.vn = 0; p.x += p.vx * h; p.y += p.vy * h; }
      kopf.fill(-1); for (let i = 0; i < N; i++) { const p = P[i], a = Math.min(KX - 1, Math.max(0, ((p.x - L) / zelle + 1) | 0)), b = Math.min(KY - 1, Math.max(0, ((p.y + 200) / zelle) | 0)); p.a = a; p.b = b; const k = b * KX + a; nxt[i] = kopf[k]; kopf[k] = i; }
      const paare = []; for (let i = 0; i < N; i++) { const p = P[i]; for (let db = 0; db <= 1; db++) for (let da = db ? -1 : 0; da <= 1; da++) { const a = p.a + da, b = p.b + db; if (a < 0 || a >= KX || b >= KY) continue; let j = kopf[b * KX + a]; while (j >= 0) { if ((da || db) || j > i) { const q = P[j], dx = q.x - p.x, dy = q.y - p.y; if (dx * dx + dy * dy < (2 * r + 3) ** 2) paare.push(p, q); } j = nxt[j]; } } }
      for (let k = 0; k < IT; k++) { for (let m = 0; m < paare.length; m += 2) { const p = paare[m], q = paare[m + 1], dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy; if (d2 >= 4 * r * r || d2 < 1e-6) continue; const d = Math.sqrt(d2), e = (2 * r - d) * 0.5 / d; p.x -= dx * e; p.y -= dy * e; q.x += dx * e; q.y += dy * e;
          if (k === 0) { const nx = dx / d, ny = dy / d, v = (p.vx - q.vx) * nx + (p.vy - q.vy) * ny; if (v > 130) { (p.st ||= []).push([-nx, -ny, v * 0.62]); (q.st ||= []).push([nx, ny, v * 0.62]); } } }
        for (const p of P) { if (p.x < L + r) { if (p.vx < -90 && k === 0) (p.st ||= []).push([1, 0, -p.vx * 1.45]); p.x = L + r; } if (p.x > RR - r) { if (p.vx > 90 && k === 0) (p.st ||= []).push([-1, 0, p.vx * 1.45]); p.x = RR - r; } if (!offen && p.y > BODEN - r) { if (p.vy > 120 && k === 0) { (p.st ||= []).push([0, -1, p.vy * 1.45]); ev.push([t, 'boden', p.vy, p.x]); } p.y = BODEN - r; }
          const d = lies(F, p.x, p.y); if (d < r) { let nx = lies(F, p.x + 4, p.y) - lies(F, p.x - 4, p.y), ny = lies(F, p.x, p.y + 4) - lies(F, p.x, p.y - 4); const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; const v = -(p.vx * nx + p.vy * ny); if (v > 110 && k === 0) { (p.st ||= []).push([nx, ny, v * 1.62]); ev.push([t, 'ding', v, p.x - nx * r, p.y - ny * r, nx, ny, p.id]); } p.x += nx * (r - d); p.y += ny * (r - d); } } }
      for (const p of P) { let vx = (p.x - p.ox) / h, vy = (p.y - p.oy) / h; if (p.st) { vx = p.vx; vy = p.vy; for (const [nx, ny, v] of p.st) { const u = vx * nx + vy * ny, soll = v * 0.39; if (u < soll) { vx += nx * (soll - u); vy += ny * (soll - u); } } p.st = null; } const ru2 = 0.9993; p.vx = vx * ru2; p.vy = vy * ru2; const w = Math.hypot(p.vx, p.vy); if (w > 2300) { p.vx *= 2300 / w; p.vy *= 2300 / w; } } }
    if (t >= -1e-9) { X.push(P.map((p) => Math.round(p.x * 10) / 10)); Y.push(P.map((p) => Math.round(p.y * 10) / 10)); C.push([ru, n]); } t += 1 / BZ;
  }
  return { X, Y, C, ev: ev.filter((e) => e[0] >= -0.6), runden, schluss, dauer: X.length / BZ, ziel };
}
