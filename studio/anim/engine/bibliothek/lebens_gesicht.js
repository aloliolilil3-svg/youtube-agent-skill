// Echtes 3D-Trickfilmgesicht für die Lebenstipps: glänzende Augäpfel mit Iris, Pupille und Lichtpunkt, Lider, die
// blinzeln/zukneifen, plastische Brauen, Mund mit Lippen, Mundhöhle, Zähnen und Zunge (bewegt sich mit den Worten).
// Liest dieselben Gesichtsparameter wie gesicht.js. Reine Funktion der Parameter und der Zeit.
import * as THREE from 'three';
import { hex, hellig, mische } from '../farben.js';
import { canvasTextur } from '../bau.js';
import { stoff, netz, klemm, sanft, misch, schlauchGeo, dreh } from './lebens_studio.js';
const PI = Math.PI, G = PI / 180, NU = 40;
const irisBild = (f) => canvasTextur(`gesicht3d|iris|${f}`, 256, 256, (x) => { const v = x.createRadialGradient(128, 150, 10, 128, 128, 126); v.addColorStop(0, hellig(f, 0.45)); v.addColorStop(0.55, f); v.addColorStop(0.86, hellig(f, -0.35)); v.addColorStop(1, hellig(f, -0.75)); x.fillStyle = v; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 90; i++) { const a = i / 90 * 2 * PI, l = 0.5 + 0.5 * Math.sin(i * 7.3); x.strokeStyle = i % 2 ? `rgba(255,255,255,${0.06 + 0.13 * l})` : `rgba(0,0,0,${0.05 + 0.1 * l})`; x.lineWidth = 2.2; x.beginPath(); x.moveTo(128 + Math.cos(a) * 52, 128 + Math.sin(a) * 52); x.lineTo(128 + Math.cos(a) * (88 + 20 * l), 128 + Math.sin(a) * (88 + 20 * l)); x.stroke(); } });
const zeichen = (n) => canvasTextur(`gesicht3d|zeichen|${n}`, 256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.translate(128, 128); x.lineCap = x.lineJoin = 'round';
  if (n === 'herz') { x.fillStyle = '#ff2f5e'; x.beginPath(); x.moveTo(0, 96); x.bezierCurveTo(-150, -10, -76, -120, 0, -42); x.bezierCurveTo(76, -120, 150, -10, 0, 96); x.fill(); x.fillStyle = 'rgba(255,255,255,.8)'; x.beginPath(); x.ellipse(-42, -42, 17, 11, -0.7, 0, 7); x.fill(); }
  else if (n === 'stern') { x.fillStyle = '#ffc21c'; x.strokeStyle = '#d98a00'; x.lineWidth = 9; x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 48 : 106, a = -PI / 2 + i * PI / 5; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); x.stroke(); }
  else if (n === 'x') { x.strokeStyle = '#2a1a1a'; x.lineWidth = 34; x.beginPath(); x.moveTo(-62, -62); x.lineTo(62, 62); x.moveTo(62, -62); x.lineTo(-62, 62); x.stroke(); }
  else { x.strokeStyle = '#2a1a1a'; x.lineWidth = 15; x.beginPath(); for (let a = 0; a < 5.4 * PI; a += 0.1) { const r = 5 + a * 6; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.stroke(); } });
const zahnBild = () => { const t = canvasTextur('gesicht3d|zahn', 64, 32, (x) => { const v = x.createLinearGradient(0, 0, 64, 0); v.addColorStop(0, '#b9a99a'); v.addColorStop(0.09, '#fffdf6'); v.addColorStop(0.91, '#fffdf6'); v.addColorStop(1, '#b9a99a'); x.fillStyle = v; x.fillRect(0, 0, 64, 32); }); t.wrapS = THREE.RepeatWrapping; return t; };
const kappe = (r, w) => { const g = new THREE.SphereGeometry(r, 40, 12, 0, 2 * PI, 0, w); g.rotateX(PI / 2); const p = g.attributes.position, u = g.attributes.uv, s = r * Math.sin(w); for (let i = 0; i < p.count; i++) u.setXY(i, 0.5 + 0.5 * p.getX(i) / s, 0.5 + 0.5 * p.getY(i) / s); return g; };
const GEO = {}, geo = (k, f) => (GEO[k] ||= f());

/** Lid-Stellung (Grad über der Augenmitte) und Bild je Augenform. */
function auge(form, P) {
  const o = P.auge_offen, froh = Math.max(0, P.mund_kurve) * 9;
  switch (form) {
    case 'bogen': return { o: 30, u: 30, iris: 1 };
    case 'zu': return { o: -26, u: -26, iris: 1 };
    case 'kneifen': return { o: 2, u: 2, iris: 1, kneif: 1 };
    case 'schlitz': return { o: 10, u: -6, iris: 1 };
    case 'kreis': return { o: 82 * klemm(o * 1.2), u: -74 * klemm(o * 1.2), iris: 0.7 };
    case 'herz': case 'stern': case 'x': case 'spirale': return { o: 80, u: -70, iris: 0, bild: form };
    default: return { o: misch(-10, 54, Math.min(1.28, o)), u: misch(-10, -52, klemm(o * 1.35)) + froh, iris: 1 };
  }
}
/** Mundform an der Stelle k (0..1): [x, oben, unten, Zähne oben, Zähne unten, Zunge] in Gesichtspunkten (y nach oben). */
function mund(form, P, k) {
  const c = P.mund_kurve, op = P.mund_offen, w = 118 * P.mund_breite, t = (1 - Math.cos(PI * k)) / 2, si = Math.sin(PI * k), q = 2 * t * (1 - t), x0 = P.mund_schief * 22 + 20 * (P.seitenblick || 0);
  if (form === 'o') { const rx = (18 + 22 * op) * Math.sqrt(P.mund_breite), ry = 15 + 36 * op; return [x0 + (2 * t - 1) * rx, -10 + ry * si, -10 - ry * si, op > 0.45 ? 11 : 0, 0, ry * 0.62]; }
  if (form === 'welle') { const y = -6 - Math.sin(k * PI * 4) * 9 * Math.min(1, si * 3) + c * 8; return [x0 + (k - 0.5) * w, y + 1.5, y - 1.5, 0, 0, 0]; }
  if (form === 'zaehne') { const b = Math.max(72, w * 0.95) / 2, h = (32 + 26 * op) / 2, s = si ** 0.42, bg = c * 13 * (2 * t - 1) ** 2; return [x0 + (2 * t - 1) * b, -8 + h * s + bg, -8 - h * s + bg, h * s - 1, h * s - 1, 0]; }
  const L = c * 10 + P.mund_schief * 10, R = c * 10 - P.mund_schief * 10, zu = form === 'zunge' ? 0.13 : op, e = L * (1 - t) ** 2 + R * t * t, o = -(c * 26 - zu * 6), u = o - 3 - zu * 118 - Math.max(0, c) * 22 * sanft(zu * 5), a = e + q * o, b = e + q * u, sp = a - b;
  return [x0 + (t - 0.5) * w * (1 - 0.12 * zu), a + 0.6, b - 0.6, c > -0.35 ? Math.min(19, sp * 0.42) * sanft((zu - 0.1) * 7) : Math.min(9, sp * 0.25) * sanft((zu - 0.3) * 6), Math.min(8, sp * 0.16) * sanft((zu - 0.4) * 6), sp * 0.46 * sanft((zu - 0.08) * 8)];
}

/**
 * gesicht3d({ breite, hoehe, flaeche(x, y) → z (Wölbung), lid (Material der Lider), haut, iris, braue, lippe, augen: { x, y, r }, mund: { y, g } })
 * → { mesh, setze(P, t) }. Ursprung = Gesichtsmitte auf der Oberfläche.
 */
export function gesicht3d(o) {
  const B = o.breite, H = o.hoehe, M = Math.sqrt(B * H), g = new THREE.Group(), fl = o.flaeche || (() => 0), A = { x: 0.195 * B, y: 0.13 * H, r: 0.165 * M, ...o.augen }, R = A.r, U = { y: -0.2 * H, g: 1.5, ...o.mund }, q = M / 512 * U.g;
  const haut = hex(o.haut || '#f0c49c'), lidM = o.lid || stoff(haut, { rau: 0.5 }), dunkel = hex(o.braue || '#3a2218'), wimper = stoff(mische(haut, '#2a1214', 0.8), { rau: 0.45 }), rand = stoff(mische(haut, '#7a2f2a', 0.35), { rau: 0.5 });
  const mAug = stoff('#fdfbf5', { rau: 0.22, lack: 1, lackrau: 0.03, spiegel: 0.75 }), mIris = stoff('#ffffff', { map: irisBild(hex(o.iris || '#3f8fd8')), rau: 0.25, lack: 1, lackrau: 0.02, spiegel: 0.7 }), mPup = stoff('#0c0a10', { rau: 0.08, spiegel: 0.5 }), mHell = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const kug = geo('ball', () => new THREE.SphereGeometry(1, 44, 30)), halb = geo('halb', () => new THREE.SphereGeometry(1.075, 44, 18, 0, 2 * PI, 0, PI / 2)), kante = geo('kante', () => { const t = new THREE.TorusGeometry(1.075, 0.05, 10, 60); t.rotateX(PI / 2); return t; }), kIris = geo('iris', () => kappe(1.012, 0.66)), kPup = geo('pup', () => kappe(1.022, 0.37)), kBild = geo('bild', () => kappe(1.03, 0.95));
  const augen = [-1, 1].map((s) => {
    const e = new THREE.Group(); e.position.set(s * A.x, A.y, fl(s * A.x, A.y) - 0.3 * R); g.add(e); const ku = netz(kug, mAug); e.add(ku);
    const bl = new THREE.Group(); e.add(bl); const ir = netz(kIris, mIris, false), pu = netz(kPup, mPup, false); bl.add(ir, pu); const mb = new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.3 }), bi = netz(kBild, mb, false); bi.visible = false; bl.add(bi);
    const h1 = new THREE.Mesh(kug, mHell), h2 = new THREE.Mesh(kug, mHell); h1.position.set(-0.3, 0.38, 0.93); h1.scale.set(0.13, 0.155, 0.04); h1.rotation.set(-0.38, -0.3, 0); h2.position.set(0.27, -0.24, 0.99); h2.scale.set(0.06, 0.065, 0.03); e.add(h1, h2);
    const lo = new THREE.Group(), lu = new THREE.Group(); lo.rotation.order = lu.rotation.order = 'ZYX'; const a = netz(halb, lidM), b = netz(halb, lidM); b.rotation.z = PI; lo.add(a, netz(kante, wimper, false)); lu.add(b, netz(kante, rand, false)); e.add(lo, lu);
    const br = new THREE.Group(); g.add(br); const bm = netz(schlauchGeo([[-0.92 * R, -0.1 * R, 0], [-0.4 * R, 0.12 * R, 0.07 * R], [0.35 * R, 0.13 * R, 0.07 * R], [0.95 * R, -0.12 * R, -0.02 * R]].map((p) => [p[0] * s, p[1], p[2]]), (u) => R * (0.2 - 0.1 * u), { n: 24, platt: 0.8 }), stoff(dunkel, { rau: 0.75, samt: 0.5, samtfarbe: hellig(dunkel, 0.3) })); br.add(bm);
    return { s, e, bl, ir, pu, bi, mb, h1, h2, lo, lu, br };
  });
  // Mund: Netze mit fester Vernetzung, Punkte je Bild neu
  const mu = new THREE.Group(); mu.position.y = U.y; g.add(mu);
  const gitter = (nu, nv, mat, farben) => { const n = (nu + 1) * (nv + 1), ge = new THREE.BufferGeometry(), ix = []; ge.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); ge.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); if (farben) ge.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; ix.push(a, a + nu + 1, a + 1, a + 1, a + nu + 1, a + nu + 2); } ge.setIndex(ix); const m = netz(ge, mat, false); m.frustumCulled = false; mu.add(m); return m; };
  const lippe = hex(o.lippe || mische(haut, '#b0463f', 0.34)), mHoehle = stoff('#ffffff', { vfarben: true, rau: 0.55, spiegel: 0.15 }), mZahn = stoff('#ffffff', { map: zahnBild(), rau: 0.18, lack: 0.8, spiegel: 0.6 }), mZunge = stoff('#ee6f7e', { rau: 0.32, lack: 0.5, spiegel: 0.5 });
  const hoehle = gitter(NU, 6, mHoehle, true), zo = gitter(NU, 5, mZahn), zu = gitter(NU, 4, mZahn), zg = gitter(NU, 7, mZunge), LN = 2 * NU, lip = gitter(9, LN, stoff(lippe, { rau: 0.34, lack: 0.35, spiegel: 0.5 }));
  { const a = lip.geometry.index.array; for (let i = 0; i < a.length; i += 3) { const x = a[i]; a[i] = a[i + 1]; a[i + 1] = x; } }
  const raus = netz(schlauchGeo([[0, 0.02 * M, -0.01 * M], [0, 0, 0.035 * M], [0, -0.05 * M, 0.05 * M], [0, -0.105 * M, 0.035 * M]], (u) => M * 0.042 * (0.85 + 0.3 * u), { n: 20, s: 18, platt: 0.42 }), mZunge); mu.add(raus);
  // Wangen, Tränen, Schweiß
  const rot = canvasTextur('gesicht3d|wange', 64, 64, (x) => { const v = x.createRadialGradient(32, 32, 1, 32, 32, 31); v.addColorStop(0, 'rgba(255,84,96,1)'); v.addColorStop(1, 'rgba(255,84,96,0)'); x.clearRect(0, 0, 64, 64); x.fillStyle = v; x.fillRect(0, 0, 64, 64); }), mW = new THREE.MeshStandardMaterial({ map: rot, transparent: true, depthWrite: false, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const wx = o.wangen?.x ?? 0.335 * B, wy = o.wangen?.y ?? -0.13 * H; for (const s of [-1, 1]) { const ge = new THREE.PlaneGeometry(0.2 * M, 0.14 * M, 8, 6), p = ge.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + s * wx, y = p.getY(i) + wy; p.setXYZ(i, x, y, fl(x, y) + 0.004 * M); } ge.computeVertexNormals(); const m = netz(ge, mW, false); m.renderOrder = 2; g.add(m); }
  const mNass = stoff('#8fd2ff', { rau: 0.04, lack: 1, lackrau: 0.02, spiegel: 1.3, deck: 0.72, eigen: true }), tropfen = () => { const d = dreh([[0, 1.9], [0.12, 1.5], [0.55, 0.75], [0.98, 0.05], [0.72, -0.7], [0, -1]], mNass, 24, 22); d.castShadow = false; g.add(d); return d; };
  const strom = [-1, 1].map((s) => { const x0 = s * A.x * 1.08, y0 = A.y - R * 0.75, ge = new THREE.PlaneGeometry(1, 1, 6, 16), p = ge.attributes.position, unten = -0.5 * H; for (let i = 0; i < p.count; i++) { const a = p.getX(i) * 2, v = 0.5 - p.getY(i), y = misch(y0, unten, v), x = x0 + a * 0.036 * M * (0.8 + 0.5 * v) + s * 0.03 * M * v; p.setXYZ(i, x, y, fl(x, y) + 0.004 * M + 0.026 * M * Math.sqrt(Math.max(0, 1 - a * a))); } ge.computeVertexNormals(); const m = netz(ge, mNass, false); g.add(m); return m; }), perlen = [0, 1, 2, 3, 4, 5].map(tropfen), schweiss = [0, 1, 2].map(tropfen);
  const pt = (x, y) => { const X = x * q, Y = y * q; return [X, Y, fl(X, U.y + Y)]; };
  let alt = '';
  function maule(P) {
    const f = [[P.mund_form, 1 - (P.mund_form_k || 0)]]; if (P.mund_form_b) f.push([P.mund_form_b, P.mund_form_k]);
    const S = []; for (let i = 0; i <= NU; i++) { const a = [0, 0, 0, 0, 0, 0]; for (const [n, w] of f) mund(n, P, i / NU).forEach((v, j) => { a[j] += v * w; }); S.push(a); }
    const setz = (m, nv, fn) => { const p = m.geometry.attributes.position, uv = m.geometry.attributes.uv, c = m.geometry.attributes.color; let k = 0, max = 0; for (let j = 0; j <= nv; j++) for (let i = 0; i <= NU; i++, k++) { const [x, y, z, h] = fn(S[i], j / nv, i / NU), a = pt(x, y); p.setXYZ(k, a[0], a[1], a[2] + z * M); uv.setXY(k, x / 23 + 0.5, j / nv); if (c) c.setXYZ(k, ...h); max = Math.max(max, Math.abs(S[i][1] - S[i][2])); } p.needsUpdate = uv.needsUpdate = true; if (c) c.needsUpdate = true; m.geometry.computeVertexNormals(); return max; };
    setz(hoehle, 6, ([x, a, b], v) => { const d = Math.sin(PI * v); return [x, misch(a, b, v), 0.006, [0.26 - 0.2 * d + 0.12 * v, 0.035 - 0.025 * d, 0.045 - 0.03 * d]]; });
    const th = Math.max(...S.map((s) => s[3])), tu = Math.max(...S.map((s) => s[4])), tz = Math.max(...S.map((s) => s[5])); zo.visible = th > 1; zu.visible = tu > 1; zg.visible = tz > 2;
    if (zo.visible) setz(zo, 5, ([x, a, b, h]) => [x, a, 0], 0), setz(zo, 5, ([x, a, b, h], v, k) => [x, a - Math.min(h, (a - b) * 0.96) * v, 0.012 + 0.02 * Math.sin(PI * (0.25 + 0.6 * v)) * Math.sin(PI * k)]);
    if (zu.visible) setz(zu, 4, ([x, a, b, h, h2], v, k) => [x, b + Math.min(h2, (a - b) * 0.48) * (1 - v), 0.011 + 0.018 * Math.sin(PI * (0.3 + 0.5 * v)) * Math.sin(PI * k)]);
    if (zg.visible) setz(zg, 7, ([x, a, b, h, h2, z], v, k) => { const e = klemm(1 - ((k - 0.5) / 0.4) ** 2), mitte = 1 - 0.1 * Math.exp(-(((k - 0.5) / 0.05) ** 2)); return [x, b + z * Math.sqrt(e) * mitte * (1 - v), 0.007 + 0.034 * Math.sqrt(e) * Math.sin(PI * klemm(0.12 + 0.8 * v)) * mitte]; });
    // Lippen: Schlauch um den Rand
    const Q = []; for (let i = 0; i <= NU; i++) Q.push([S[i][0], S[i][1], i / NU, 1]); for (let i = NU - 1; i > 0; i--) Q.push([S[i][0], S[i][2], i / NU, -1]); const n = Q.length, p = lip.geometry.attributes.position; let k = 0;
    for (let j = 0; j <= LN; j++) { const a = Q[(j + n - 1) % n], b = Q[j % n], c = Q[(j + 1) % n]; let tx = c[0] - a[0], ty = c[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l; const r = 7.2 * (0.55 + 0.45 * Math.sin(PI * b[2])) * (b[3] < 0 ? 1.12 : 1), m = pt(b[0] - ty * r * 0.35, b[1] + tx * r * 0.35); for (let i = 0; i <= 9; i++, k++) { const w = i / 9 * 2 * PI, x = Math.cos(w) * r * q, z = Math.sin(w) * r * q; p.setXYZ(k, m[0] - ty * x, m[1] + tx * x, m[2] + z * 0.85 + 0.008 * M); } }
    p.needsUpdate = true; lip.geometry.computeVertexNormals(); { const N = lip.geometry.attributes.normal; for (let j = 0; j <= LN; j++) { const a = j * 10, b = a + 9, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } }
    const zw = (P.mund_form === 'zunge' ? 1 - (P.mund_form_k || 0) : 0) + (P.mund_form_b === 'zunge' ? P.mund_form_k : 0), m = S[Math.round(NU * 0.58)], a = pt(m[0], (m[1] + m[2]) / 2); raus.visible = zw > 0.05; raus.position.set(a[0], a[1], a[2]); raus.scale.setScalar(Math.max(0.05, zw)); raus.rotation.z = 0.12;
  }
  return {
    mesh: g, augen,
    setze(P, t) {
      const F = [[P.augen, 1 - (P.augen_k || 0)]]; if (P.augen_b) F.push([P.augen_b, P.augen_k]);
      for (const e of augen) {
        let a = { o: 0, u: 0, iris: 0, kneif: 0 }, bild = null; for (const [f, w] of F) { const x = auge(f, P); a.o += x.o * w; a.u += x.u * w; a.iris += x.iris * w; a.kneif += (x.kneif || 0) * w; if (x.bild && w >= 0.5) bild = x.bild; } const zw = e.s > 0 ? P.zwinkern : 0; if (zw > 0) { a.o = misch(a.o, 14, zw); a.u = misch(a.u, 14, zw); }
        if (P.schatten > 0.01) a.o = misch(a.o, 84, P.schatten * 0.6); if (P.augenringe > 0.01) a.u += 8 * P.augenringe;
        const gr = 1 + (P.auge_groesse - 1) * 0.7, z = -e.s * P.braue_winkel * 0.3 - e.s * a.kneif * 0.28; e.e.scale.set(R * gr * (1 + 0.06 * a.kneif), R * gr * 1.14 * (1 - 0.2 * a.kneif), R * gr * 0.86); e.e.position.x = e.s * A.x + 0.05 * B * (P.seitenblick || 0);
        if (a.u > a.o) a.u = a.o = (a.u + a.o) / 2; e.lo.rotation.set(-a.o * G, 0, z); e.lu.rotation.set(-a.u * G, 0, z * misch(0.5, 1, a.kneif));
        e.bl.rotation.set(-P.blick_y * 0.42 - 0.02, P.blick_x * 0.5 - e.s * 0.07, 0); const ir = Math.max(0.3, a.iris); e.ir.visible = e.pu.visible = !bild; e.ir.scale.set(ir, ir, 1); const pp = klemm(0.45 + 0.55 * P.pupille, 0.4, 1.2) * ir * (1 + 0.12 * (P.glitzer || 0)); e.pu.scale.set(pp, pp, 1); e.bi.visible = !!bild; if (bild) { const m = zeichen(bild); if (e.mb.map !== m) { e.mb.map = m; e.mb.needsUpdate = true; } e.bl.rotation.set(0, 0, bild === 'spirale' ? -e.s * t * 5 : 0); }
        e.h1.visible = !bild && a.o > 34 && P.glanz > 0.05; e.h2.visible = !bild && a.u < -22 && P.glanz > 0.05; const hg = 1 + 0.45 * (P.glitzer || 0); e.h1.scale.set(0.13 * hg, 0.155 * hg, 0.04); e.h2.scale.set(0.06 * hg * hg, 0.065 * hg * hg, 0.03);
        const by = A.y + R * (1.48 * gr + 0.42 * P.braue_hoehe + 0.22 * P.braue_schief * e.s - 0.12 * a.kneif + 0.12 * Math.min(0, P.braue_winkel)), bx = e.e.position.x - e.s * 0.08 * R * Math.max(0, -P.braue_winkel); e.br.position.set(bx, by, Math.max(fl(bx, Math.min(by, 0.5 * H)) + 0.05 * R, e.e.position.z + 0.5 * R)); e.br.rotation.set(-0.15, 0, -0.48 * e.s * P.braue_winkel); e.br.scale.set(1, P.braue_dicke, P.braue_dicke);
      }
      const key = [P.mund_form, P.mund_form_b, P.mund_form_k, P.mund_kurve, P.mund_offen, P.mund_breite, P.mund_schief, P.seitenblick].map((x) => (typeof x === 'number' ? x.toFixed(4) : x)).join('|'); if (key !== alt) { maule(P); alt = key; }
      mW.opacity = klemm(0.75 * P.wangen + 0.4 * (P.roetung || 0));
      const tr = P.traenen || 0; strom.forEach((s) => { s.visible = tr > 0.03; }); perlen.forEach((d, i) => { const s = i % 2 ? 1 : -1, u = ((t * 1.1 + i * 0.167) % 1), einzeln = (P.tropfen || 0) > 0.03 && i < 2; d.visible = tr > 0.03 || einzeln; if (!d.visible) return; const v = einzeln && tr <= 0.03 ? 0.12 + 0.05 * Math.sin(t * 2) : u, x = s * (A.x * 1.1 + 0.06 * M * v + (tr > 0.03 ? 0.05 * M * v : 0)), y = misch(A.y - R * 0.9, -0.55 * H, v); d.position.set(x, y, fl(x, Math.max(y, -0.5 * H)) + 0.03 * M); d.scale.setScalar(0.026 * M * (einzeln ? 1.15 : 1)); });
      const sw = Math.max(P.schweiss || 0, P.schweiss2 || 0); schweiss.forEach((d, i) => { d.visible = sw > 0.03 && (i === 0 || (P.schweiss2 || 0) > 0.03); if (!d.visible) return; const x = [0.44, -0.45, 0.47][i] * B, y = ([0.34, 0.3, 0.08][i] - 0.1 * ((t * 0.6 + i * 0.4) % 1)) * H; d.position.set(x, y, fl(x, y) + 0.03 * M); d.scale.setScalar(0.034 * M * sw); });
      return P;
    },
  };
}
