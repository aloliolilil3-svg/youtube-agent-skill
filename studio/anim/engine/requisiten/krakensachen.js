// Tier-Städte (Geschichte 294): Tiere, deren Haut aus Leuten mit bunten Brettern besteht. Requisiten: riesenkrake, brettermenge,
// muraene, hautinsel, saugnapfhaus, sirene, flaschenloch, griesgramhai. Eigene Entwürfe.
import { registriereRequisit } from '../registry.js';
import { grundzustand, keineVerdeckung } from '../bibliothek/teile.js';
import { HAUT } from '../farben.js';
const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung }), B = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung }), F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung }), W = (werte, standard, beschreibung) => ({ typ: 'wahl', werte, standard, beschreibung });
const PI = Math.PI, klemm = (x) => Math.max(0, Math.min(1, x)), sanft = (k) => { const x = klemm(k); return x * x * (3 - 2 * x); }, rnd = (n) => { const x = Math.sin(n * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); }, lerp = (a, b, k) => a + (b - a) * k;
const merke = (g, o, stell) => { Object.assign(g.userData, { k: o.offen ?? 0, offen_standard: o.offen ?? 0, zt: 0, stell }); g.userData.oeffnen = (k) => { g.userData.k = klemm(k); stell(); }; stell(); return g; };
const lauf = (g, t) => { grundzustand(g, t); g.userData.zt = t; g.userData.stell(); };
const OFF = Z(0, 1, 0, 'Grundstellung');
export const MUSTER = ['natur', 'sand', 'koralle', 'schach', 'fels', 'disco', 'streifen', 'punkte', 'blau', 'tinte', 'rosa', 'maul', 'auge', 'gruen', 'zebra', 'dame', 'welle', 'bauch', 'puffer'];
const MITTEL = { natur: '#f0713a', sand: '#f2c94c', koralle: '#ff6fa3', schach: '#8a8a8a', fels: '#8a8f98', disco: '#ff5ad0', streifen: '#3d7be0', punkte: '#3fae5a', blau: '#2f7fe0', tinte: '#15161f', rosa: '#ff5fb0', maul: '#15161f', auge: '#ffd21f', gruen: '#3fae5a', zebra: '#4a2aa0', dame: '#ff9ec7', welle: '#3a3a48', bauch: '#f4efe2', puffer: '#f2b632' };

// ---------------------------------------------------------------- Farbe eines Bretts (Menge, JS)
function brettFarbe(m, i, j, t, r, C, mi = 0, mj = 0) {
  const q = (a, d) => C.set(a).offsetHSL(0, 0, (r - 0.5) * d);
  const x = i - mi, y = j - mj;
  switch (m) {
    case 'sand': return q(r < 0.3 ? '#e9b93a' : '#f7d25a', 0.07);
    case 'koralle': return q((((i % 3) + 3) % 3 === 0 && ((j % 3) + 3) % 3 === 0) ? '#ffc2dc' : '#ff5f9a', 0.07);
    case 'schach': return q((Math.floor(i / 2) + Math.floor(j / 2)) % 2 ? '#f6f3ea' : '#17171c', 0.02);
    case 'fels': return q(r < 0.18 ? '#6f8a5a' : r < 0.6 ? '#7f858f' : '#9aa0aa', 0.05);
    case 'disco': return C.setHSL((((Math.floor(t * 2.4) * 0.17 + Math.floor(Math.hypot(x, y) / 1.6) * 0.21) % 1) + 1) % 1, 0.95, 0.57);
    case 'streifen': return q(((j % 2) + 2) % 2 ? '#f4f6fb' : '#2f6fe0', 0.03);
    case 'punkte': return q((((i % 3) + 3) % 3 < 1 && ((j % 2) + 2) % 2 < 1) ? '#ffe14a' : '#38a85a', 0.04);
    case 'blau': return q('#2f86ea', 0.08);
    case 'tinte': return q('#12131b', 0.02);
    case 'rosa': return q('#ff4fae', 0.05);
    case 'gruen': return q('#43b85e', 0.07);
    case 'zebra': return q((((j + Math.round(1.2 * Math.sin(i * 0.9))) % 4) + 4) % 4 < 2 ? '#4a28b0' : '#fff0c8', 0.03);
    case 'dame': { const h = rnd(Math.floor(i / 2) * 7.3 + Math.floor(j / 2) * 3.1 + 40); return q(h < 0.22 ? '#fff0f6' : h < 0.4 ? '#c58be8' : '#ff93c2', 0.05); }
    case 'welle': return q((((j * 0.17 + t * 0.9) % 1) + 1) % 1 < 0.5 ? '#14141d' : '#fbf0d4', 0.02);
    case 'bauch': return q('#f7f2e6', 0.05);
    case 'puffer': return q(rnd(Math.floor(i / 2) * 5.1 + Math.floor(j / 2) * 9.7 + 70) < 0.3 ? '#8a4a1c' : '#f6bd38', 0.06);
    case 'maul': return q(Math.abs(y) > 5 ? '#1c1d28' : Math.abs(y) > 5 - 1.35 * (2 - Math.abs((((x + 60) % 4) - 2))) ? '#ffffff' : '#b3122a', 0.02);
    case 'auge': return q(Math.hypot(x, y) > 5.2 ? '#1c1d28' : Math.abs(x) < 1.2 - Math.abs(y) * 0.12 ? '#101018' : '#ffd21f', 0.05);
    default: return q(r < 0.3 ? '#d9552a' : '#f5803f', 0.07);
  }
}

// ---------------------------------------------------------------- Haut des Kraken: Zellen = Bretter mit Köpfchen (Shader)
const GLSL = `
varying vec2 vQ; varying float vS, vX; uniform float uA, uB, uK, uT, uC, uD, uZ, uE;
float h1(vec2 p){ p = mod(p, 517.0); return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec3 hsl(float h){ return clamp(abs(mod(h * 6.0 + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.); }
vec3 muster(float m, vec2 c, float s, float r){
  float d = (r - .5) * .14;
  if (m < .5) return (r < .3 ? vec3(.85,.33,.16) : vec3(.96,.5,.25)) + d;
  if (m < 1.5) return (r < .3 ? vec3(.91,.72,.23) : vec3(.97,.82,.35)) + d;
  if (m < 2.5) return (mod(c.x, 3.) < 1. && mod(c.y, 3.) < 1. ? vec3(1.,.76,.86) : vec3(1.,.37,.6)) + d;
  if (m < 3.5) return mod(floor(c.x / 2.) + floor(c.y / 2.), 2.) > .5 ? vec3(.96,.95,.92) : vec3(.08);
  if (m < 4.5) return (r < .18 ? vec3(.43,.54,.35) : r < .6 ? vec3(.49,.52,.56) : vec3(.6,.63,.67)) + d;
  if (m < 5.5) return hsl(fract(floor(uT * 2.4) * .17 + floor(s * 9.) * .21)) * .95 + .05;
  if (m < 6.5) return mod(floor(c.x / 2.), 2.) > .5 ? vec3(.95,.96,.98) : vec3(.18,.43,.88);
  if (m < 7.5) return mod(c.x, 3.) < 1. && mod(c.y, 2.) < 1. ? vec3(1.,.88,.29) : vec3(.22,.66,.35) + d;
  if (m < 8.5) return vec3(.18,.52,.92) + d;
  if (m < 9.5) return vec3(.07,.075,.11) + d * .3;
  if (m < 10.5) return vec3(1.,.31,.68) + d;
  if (m < 13.5) return vec3(.07,.075,.11);
  if (m < 14.5) return mod(c.y + floor(.5 + 1.2 * sin(c.x * .9)), 4.) < 2. ? vec3(.29,.16,.69) : vec3(1.,.94,.78);
  if (m < 15.5) { float h = h1(floor(c / 2.) + 40.); return (h < .22 ? vec3(1.,.94,.96) : h < .4 ? vec3(.77,.55,.91) : vec3(1.,.58,.76)) + d; }
  if (m < 16.5) return fract(c.y * .085 + uT * .9) < .5 ? vec3(.08,.08,.115) : vec3(.98,.94,.83);
  if (m < 17.5) return vec3(.97,.95,.9) + d;
  return (h1(floor(c / 2.) + 70.) < .3 ? vec3(.54,.29,.11) : vec3(.965,.74,.22)) + d;
}
vec3 haut(){
  vec2 c = floor(vQ), f = (fract(vQ) - vec2(.5, .46)) * uE + vec2(.5, .46); float eng = 1. / (uE * uE); float r = h1(c), w = max(fwidth(vQ.x), fwidth(vQ.y));
  float e = uK * 1.35 - vS - r * .12; if (uZ > 0. && r < uZ * 1.05) discard; float rr = step(0., uC) * step(.0001, vX); vec3 col = muster(e > 0. ? mix(uB, uD, rr) : mix(uA, uC, rr), c, vS, r);
  float kipp = 1. - .85 * exp(-pow(e * 14., 2.)) * step(.001, uK) * step(uK, .999);
  vec2 p = abs(f - vec2(.5, .42)) / vec2(.44, .36 * kipp); float brett = step(max(p.x, p.y), 1.);
  float rand = step(max(p.x, p.y), .82); float kopf = step(length((f - vec2(.5, .84)) * vec2(1., 1.)), .15);
  vec3 hf = r < .25 ? vec3(.45,.28,.18) : r < .6 ? vec3(.95,.76,.6) : vec3(.78,.55,.38);
  vec3 grund = mix(vec3(.93, .6, .26), col * .28, smoothstep(.35, 1., eng)); vec3 z = mix(grund, hf, kopf); z = mix(z, col * (rand > .5 ? 1. : .8), brett);
  vec3 weit = mix(grund, col * .86, sqrt(eng)); z = mix(z, weit, smoothstep(.22, .6, w));
  return pow(max(z, 0.), vec3(2.2));
}`;
export { MITTEL };
export function hautMaterial(THREE) {
  const u = { uA: { value: 0 }, uB: { value: 0 }, uK: { value: 0 }, uT: { value: 0 }, uC: { value: -1 }, uD: { value: -1 }, uZ: { value: 0 }, uE: { value: 1 } };
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aQ; attribute float aS, aX; varying vec2 vQ; varying float vS, vX;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ = aQ; vS = aS; vX = aX;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + GLSL).replace('#include <color_fragment>', 'diffuseColor.rgb = haut();');
  };
  m.customProgramCacheKey = () => 'krakenhaut3';
  return { m, u };
}

// ---------------------------------------------------------------- Der Riesenkrake
const N = 56, M = 14, LEN = 8.2, RAD = (u) => 0.56 * Math.pow(1 - u, 0.72) + 0.07;
const GES = ['....kkkkkkkkkk....', '..kkkkkkkkkkkkkk..', '.kkkkkkkkkkkkkkkk.', 'kkyykkkkkkkkkkyykk', 'kkyyyykkkkkkyyyykk', 'kkyykyyykkyyykyykk', 'kkkyykyykkyykyykkk', 'kkkkyyykkkkyyykkkk', 'kkkkkkkkkkkkkkkkkk', 'kkwwwwwwwwwwwwwwkk', 'kkwrwwrwwrwwrwwrkk', 'kkrrrrrrrrrrrrrrkk', 'kkrrrrrrrrrrrrrrkk', '.krwrrwrrwrrwrrwk.', '.kwwwwwwwwwwwwwwk.', '..kkkkkkkkkkkkkk..', '....kkkkkkkkkk....'];
const FARB = { k: '#1c2130', y: '#ffd21f', w: '#ffffff', r: '#b3122a' };
// ein Arm: Punkte entlang der Mittellinie; haltung → Kurve (Krümmung wird aufsummiert)
function armPunkte(h, a, roll, t, P, o) {
  const th = PI / 8 + (a * PI) / 4 + PI / 2, ds = LEN / N; let ref = 0;
  const bx = Math.cos(th) * 0.95, bz = Math.sin(th) * 0.95;
  if (h === 'gesichter') {
    const f = [-1, -0.62, -0.95, -0.1, 0.3, 0.95, 0.62, 1][a], hoch = [0.42, 0.72, 0.98, 1.2, 0.78, 1.02, 0.55, 0.4][a]; let x = f * 1.2, y = 0.6, z = -0.5 + (a % 2) * 1.1; ref = 1;
    for (let i = 0; i <= N; i++) { const u = i / N, w = f * 0.72 * (1 - u * 0.6) + 0.5 * Math.sin(u * 5 + a * 1.7) * u + 0.07 * Math.sin(t * 1.7 + a) * u; P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z + u * 0.7; x += Math.sin(w) * ds * hoch; y += Math.cos(w) * ds * hoch; }
    return ref;
  }
  if (h === 'flucht') { // schwimmt nach oben-vorn, Arme hängen als Bündel nach unten
    for (let i = 0; i <= N; i++) { const u = i / N, rr = 0.72 * (1 - u) + 0.3 * Math.sin(u * 3) + 0.1; P[i * 3] = Math.cos(th) * rr + 0.3 * u * Math.sin(u * 7 - t * 7 + a * 0.3); P[i * 3 + 1] = 1.35 - u * LEN * 0.92; P[i * 3 + 2] = Math.sin(th) * rr + 0.2 * u * Math.cos(u * 6 - t * 6 + a); }
    return 2;
  }
  if (h === 'arm8' && a === (o.hebt ?? 7)) { // Schau-Arm rechts: eingerollt ↔ lang nach oben gestreckt
    let x = 1.0, y = 0.75, z = 0.9, w = 1.15; ref = 1; const k = sanft(roll);
    for (let i = 0; i <= N; i++) { const u = i / N; P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; const L = ds * lerp(0.92, 1.5, k); x += Math.sin(w) * L; y += Math.cos(w) * L; w += lerp(u < 0.16 ? -0.02 : -0.052 / (1.09 - u) * 1.9, (u < 0.2 ? -0.115 : 0.012 * Math.sin(u * 9 + t * 1.2)), k); }
    return ref;
  }
  const klein = h === 'klein', laenge = klein ? 0.42 : h === 'breit' ? 1.15 : 0.86; let x = bx, z = bz, w = th; const s = a % 2 ? 1 : -1;
  for (let i = 0; i <= N; i++) { const u = i / N; P[i * 3] = x; P[i * 3 + 1] = lerp(0.85, RAD(u) * 0.9 + (klein ? 0 : 0.16 * u * Math.sin(u * 6 + t * 1.3 + a)), sanft(u / 0.22)); P[i * 3 + 2] = z; x += Math.cos(w) * ds * laenge; z += Math.sin(w) * ds * laenge; w += s * (klein ? 0.16 : u > 0.5 ? 0.03 / (1.1 - u) : 0.055 * Math.sin(u * 6.5 + t * 0.9 + a * 1.3)); }
  return 0;
}
registriereRequisit({ name: 'riesenkrake', aliase: ['octopus_town'], art: 'deko', grundflaeche: [6, 6], blockiert: false,
  beschreibung: 'Riesenkrake, dessen Haut aus lauter winzigen Leuten mit Brettern besteht (Kopf 4.4 m hoch, Arme 8 m, Blick +Z). haltung: sitz, breit, klein (tarnt sich als Fels), arm8 (ein Arm rechts eingerollt ↔ lang gestreckt), flucht (schwimmt nach oben), gesichter (8 Arme mit Muränen-Fratzen). oeffnen = Farbwelle von muster nach nach (treibt farbe) oder Haltung/Arm (treibt arm).',
  parameter: { offen: OFF, muster: W(MUSTER, 'natur', 'Farbe vorher'), nach: W(MUSTER, 'natur', 'Farbe nach der Welle'), haltung: W(['sitz', 'breit', 'klein', 'arm8', 'flucht', 'gesichter'], 'sitz', 'Haltung'), zu_haltung: W(['gleich', 'sitz', 'breit', 'klein', 'flucht', 'gesichter'], 'gleich', 'Haltung am Ende von oeffnen'), treibt: W(['farbe', 'arm', 'beides'], 'farbe', 'was oeffnen steuert'), welle: W(['kopf', 'spitze'], 'kopf', 'wo die Farbwelle beginnt'), fehlt: { typ: 'ganzzahl', min: 0, max: 8, standard: 0, beschreibung: 'Nummer des fehlenden Arms (wächst mit oeffnen nach, wenn treibt arm)' }, augen: W(['wach', 'angst', 'muede', 'zu', 'wut'], 'wach', 'Augen'), blickx: Z(-1, 1, 0, 'Blick seitlich'), neigung: Z(-120, 120, 0, 'Kippen zur Seite (Grad), z. B. beim Schwimmen') },
  baue(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), q = new THREE.Group(); g.add(q); q.rotation.z = -(o.neigung * PI) / 180;
    const { m: mat, u } = hautMaterial(THREE); u.uA.value = MUSTER.indexOf(o.muster); u.uB.value = MUSTER.indexOf(o.nach);
    // Arme
    const nv = 8 * (N + 1) * (M + 1), pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), aq = new Float32Array(nv * 2), as = new Float32Array(nv), idx = [];
    const lang = [0]; for (let i = 1; i <= N; i++) lang[i] = lang[i - 1] + (LEN / N) / ((2 * PI * RAD((i - 0.5) / N)) / M);
    for (let a = 0; a < 8; a++) for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) { const n = (a * (N + 1) + i) * (M + 1) + j; aq[n * 2] = lang[i] + a * 40; aq[n * 2 + 1] = j; as[n] = o.welle === 'spitze' ? (a === 7 ? (1 - i / N) * 0.35 : 0.5 + 0.5 * (i / N)) : 0.3 + 0.7 * (i / N); if (i < N && j < M) idx.push(n, n + 1, n + M + 1, n + 1, n + M + 2, n + M + 1); }
    const geo = new THREE.BufferGeometry(); for (const [k, v, s] of [['position', pos, 3], ['normal', nor, 3], ['aQ', aq, 2], ['aS', as, 1]]) geo.setAttribute(k, new THREE.BufferAttribute(v, s)); geo.setIndex(idx);
    const arme = new THREE.Mesh(geo, mat); arme.castShadow = arme.receiveShadow = true; arme.frustumCulled = false; keineVerdeckung(arme); q.add(arme);
    // Kopf (Mantel): Kugel, unten schmaler, hinten ausgebeult; Zellen je nach Hauptrichtung
    const kg = new THREE.SphereGeometry(1, 56, 40).toNonIndexed(), kp = kg.attributes.position, kq = new Float32Array(kp.count * 2), ks = new Float32Array(kp.count).fill(o.welle === 'spitze' ? 0.42 : 0.05);
    for (let i = 0; i < kp.count; i += 3) {
      let mx = 0, my = 0, mz = 0; for (let j = 0; j < 3; j++) { mx += kp.getX(i + j); my += kp.getY(i + j); mz += kp.getZ(i + j); }
      const ax = Math.abs(mx), ay = Math.abs(my), az = Math.abs(mz);
      for (let j = 0; j < 3; j++) { const n = i + j, x = kp.getX(n), y = kp.getY(n), z = kp.getZ(n), e = y < 0 ? 1 - 0.32 * y * y : 1 + 0.06 * Math.sin(y * 3); const X = x * 1.42 * e, Y = 2.55 + y * 1.95, ZZ = z * 1.36 * e - 0.22 * sanft((y + 0.2) / 1.2); kp.setXYZ(n, X, Y, ZZ); const c = 0.2; const [p1, p2] = az >= ax && az >= ay ? [X, Y] : ax >= ay ? [ZZ + 9, Y] : [X + 20, ZZ]; kq[n * 2] = p1 / c + 300; kq[n * 2 + 1] = p2 / c + 40; if (o.welle !== 'spitze') ks[n] = 0.3 * klemm((4.5 - Y) / 4.5); }
    }
    kg.setAttribute('aQ', new THREE.BufferAttribute(kq, 2)); kg.setAttribute('aS', new THREE.BufferAttribute(ks, 1)); const gl = (() => { const s = new THREE.SphereGeometry(1, 56, 40); return s; })(); gl.dispose();
    { // weiche Normalen trotz geteilter Punkte
      const nn = kg.attributes.normal; for (let i = 0; i < kp.count; i++) { const X = kp.getX(i) / 2.0, Y = (kp.getY(i) - 2.55) / 3.8, ZZ = kp.getZ(i) / 1.85, l = Math.hypot(X, Y, ZZ) || 1; nn.setXYZ(i, X / l, Y / l, ZZ / l); } }
    const kopfG = new THREE.Group(), kopf = new THREE.Mesh(kg, mat); kopf.castShadow = kopf.receiveShadow = true; keineVerdeckung(kopf); kopfG.add(kopf); q.add(kopfG);
    // Augen
    const std = (f, ex = {}) => new THREE.MeshStandardMaterial({ color: f, roughness: 0.35, ...ex }), hm = MITTEL[o.muster], lid = std(hm, { roughness: 0.8 }), AU = [];
    for (const s of [-1, 1]) { const e = new THREE.Group(); e.position.set(s * 0.66, 2.05, 1.05); e.rotation.y = s * 0.28; const h = new THREE.Mesh(new THREE.SphereGeometry(0.52, 24, 18), lid); h.scale.set(1, 1, 0.72); const w = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 18), std('#fffdf2')); w.position.z = 0.13; const p = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.17, 0.12), std('#14121c')), p2 = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), std('#14121c')), gz = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })); const li = new THREE.Mesh(new THREE.SphereGeometry(0.455, 24, 14, 0, 2 * PI, 0, PI / 2), lid); li.position.z = 0.13; e.add(h, w, p, p2, gz, li); e.children.forEach((c) => { c.castShadow = false; keineVerdeckung(c); }); kopfG.add(e); AU.push({ e, p, p2, gz, li, s }); }
    // Saugnäpfe
    const SN = 15, sn = new THREE.InstancedMesh(new THREE.TorusGeometry(0.1, 0.045, 8, 14), std('#ffd7c4', { roughness: 0.6 }), 8 * SN * 2); sn.frustumCulled = false; keineVerdeckung(sn); q.add(sn);
    // Fratzen
    const FR = []; if (o.haltung === 'gesichter' || o.zu_haltung === 'gesichter') { const bg = new THREE.BoxGeometry(0.125, 0.115, 0.05), z = []; GES.forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') z.push([i, j, c]); })); for (let a = 0; a < 8; a++) { const f = new THREE.InstancedMesh(bg, new THREE.MeshStandardMaterial({ roughness: 0.7, emissive: '#ffffff', emissiveIntensity: 0.0 }), z.length), MM = new THREE.Matrix4(), CC = new THREE.Color(); z.forEach(([i, j, c], n) => { const x = (i - 8.5) * 0.135, y = (8 - j) * 0.125; MM.makeRotationY(x * 0.35); MM.setPosition(x, y, 0.62 - x * x * 0.24 - y * y * 0.18); f.setMatrixAt(n, MM); f.setColorAt(n, CC.set(FARB[c]).offsetHSL(0, 0, (rnd(n + a * 7) - 0.5) * 0.05)); }); f.frustumCulled = false; f.castShadow = true; keineVerdeckung(f); const bk = new THREE.Mesh(new THREE.SphereGeometry(0.98, 24, 18), std('#171a26', { roughness: 0.9 })); bk.scale.set(1.12, 1.02, 0.55); keineVerdeckung(bk); const G = new THREE.Group(); G.add(f, bk); q.add(G); FR.push(G); } }
    const P1 = new Float32Array((N + 1) * 3), P2 = new Float32Array((N + 1) * 3), T = new THREE.Vector3(), R = new THREE.Vector3(), Na = new THREE.Vector3(), Bi = new THREE.Vector3(), MX = new THREE.Matrix4(), NULLM = new THREE.Matrix4().makeScale(0, 0, 0), QU = new THREE.Quaternion(), VZ = new THREE.Vector3(0, 0, 1), VP = new THREE.Vector3(), VS = new THREE.Vector3(), REF = [new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0.05, 1)];
    return merke(g, o, () => {
      const k = g.userData.k, t = g.userData.zt, kf = o.treibt === 'arm' ? 0 : k, ka = o.treibt === 'farbe' ? 0 : sanft(k); u.uK.value = kf; u.uT.value = t; lid.color.set(kf > 0.4 ? MITTEL[o.nach] : hm);
      const zh = o.zu_haltung === 'gleich' ? o.haltung : o.zu_haltung, gA = o.haltung === 'gesichter' ? 1 : 0, gB = zh === 'gesichter' ? 1 : 0, gk = lerp(gA, gB, ka);
      for (let a = 0; a < 8; a++) {
        const r1 = armPunkte(o.haltung, a, ka, t, P1, o); let ref = r1; if (zh !== o.haltung && ka > 0) { const r2 = armPunkte(zh, a, 1, t, P2, o); for (let i = 0; i < P1.length; i++) P1[i] = lerp(P1[i], P2[i], ka); if (ka > 0.5) ref = r2; }
        const stumpf = o.fehlt === a + 1 ? lerp(0.16, 1, ka) : 1;
        for (let i = 0; i <= N; i++) {
          const us = (i / N) * stumpf, f = us * N, i0 = Math.min(N - 1, Math.floor(f)), fr = f - i0, g3 = (d) => lerp(P1[i0 * 3 + d], P1[(i0 + 1) * 3 + d], fr); const x = g3(0), y = g3(1), z = g3(2);
          T.set(P1[(i0 + 1) * 3] - P1[i0 * 3], P1[(i0 + 1) * 3 + 1] - P1[i0 * 3 + 1], P1[(i0 + 1) * 3 + 2] - P1[i0 * 3 + 2]).normalize(); R.copy(REF[ref]); Na.copy(R).addScaledVector(T, -T.dot(R)).normalize(); Bi.crossVectors(T, Na);
          let ra = RAD(i / N) * (stumpf < 1 ? lerp(0.9, 1, ka) : 1); if (gk > 0) ra = lerp(ra, 0.42 - 0.08 * us + 0.25 * sanft((us - 0.86) / 0.14), gk); if (i === N) ra = 0.001;
          for (let j = 0; j <= M; j++) { const ph = (j / M) * 2 * PI, c = Math.cos(ph), s = Math.sin(ph), n = ((a * (N + 1) + i) * (M + 1) + j) * 3; const nx = Na.x * c + Bi.x * s, ny = Na.y * c + Bi.y * s, nz = Na.z * c + Bi.z * s; pos[n] = x + nx * ra; pos[n + 1] = y + ny * ra; pos[n + 2] = z + nz * ra; nor[n] = nx; nor[n + 1] = ny; nor[n + 2] = nz; }
          if (i % 3 === 2 && i < N * 0.82) { const si = (i - 2) / 3, basis = ref === 0 ? PI : ref === 1 ? -PI / 2 : PI; for (const e of [0, 1]) { const n = (a * SN + si) * 2 + e; if (si >= SN) continue; const ph = basis + (e ? 0.38 : -0.38), c = Math.cos(ph), s = Math.sin(ph); R.set(Na.x * c + Bi.x * s, Na.y * c + Bi.y * s, Na.z * c + Bi.z * s); QU.setFromUnitVectors(VZ, R); VP.set(x, y, z).addScaledVector(R, ra * 0.98); const sc = ra / 0.42; MX.compose(VP, QU, VS.set(sc, sc, sc)); sn.setMatrixAt(n, gk > 0.5 ? NULLM : MX); } }
        }
        if (FR[a]) { const f = FR[a], s = sanft((gk - 0.35) / 0.65); f.visible = s > 0.02; f.scale.setScalar(Math.max(0.01, s) * 1.12); f.position.set(P1[N * 3], P1[N * 3 + 1], P1[N * 3 + 2] + 0.15); f.rotation.set(0.06 * Math.sin(t * 2 + a), 0.12 * Math.sin(t * 1.3 + a * 2), 0.1 * Math.sin(t * 1.6 + a)); }
      }
      geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true; sn.instanceMatrix.needsUpdate = true;
      const kl = lerp(o.haltung === 'klein' ? 1 : 0, zh === 'klein' ? 1 : 0, ka), at = 1 + 0.018 * Math.sin(t * 2.1), fl = lerp(o.haltung === 'flucht' ? 1 : 0, zh === 'flucht' ? 1 : 0, ka); kopfG.scale.set((1 + 0.12 * kl) * at * (1 - 0.08 * fl), (1 - 0.34 * kl) * (2 - at) * (1 + 0.1 * fl), (1 + 0.12 * kl) * at);
      const bl = Math.sin(t * 1.17 - 0.6) > 0.985, zu = o.augen === 'zu' || bl ? 1 : o.augen === 'muede' ? 0.55 : o.augen === 'wut' ? 0.42 : o.augen === 'angst' ? 0.0 : 0.22;
      for (const { p, p2, gz, li, s } of AU) { const an = o.augen === 'angst', dx = o.blickx * 0.13 + (an ? 0.02 * Math.sin(t * 23) : 0.03 * Math.sin(t * 0.8)); p.visible = !an && zu < 0.95; p2.visible = an; p.position.set(dx, -0.02, 0.52); p2.position.set(dx, 0, 0.42); gz.position.set(dx + 0.12, 0.13, 0.545); gz.visible = zu < 0.7; li.rotation.set(lerp(-1.3, 1.3, zu), 0, o.augen === 'wut' ? s * -0.38 : an ? s * 0.25 : 0); li.scale.setScalar(1); }
    });
  }, animiere: lauf });

// ---------------------------------------------------------------- Menge mit Brettern
const FG = ['froh', 'ernst', 'schreck', 'schlaf'], fgT = new Map();
function kleinGesicht(THREE, art) {
  if (fgT.has(art)) return fgT.get(art); const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#22181a'; x.strokeStyle = '#22181a'; x.lineWidth = 7; x.lineCap = 'round';
  for (const s of [-1, 1]) { if (art === 'schlaf') { x.beginPath(); x.arc(64 + s * 26, 50, 11, 0.15 * PI, 0.85 * PI); x.stroke(); } else { x.fillStyle = '#fff'; x.beginPath(); x.ellipse(64 + s * 26, 50, 16, art === 'schreck' ? 21 : 17, 0, 0, 7); x.fill(); x.fillStyle = '#22181a'; x.beginPath(); x.arc(64 + s * 26, 52, art === 'schreck' ? 6 : 9, 0, 7); x.fill(); } }
  x.beginPath(); if (art === 'froh') { x.arc(64, 76, 20, 0.12 * PI, 0.88 * PI); x.stroke(); } else if (art === 'ernst') { x.moveTo(50, 94); x.lineTo(78, 94); x.stroke(); } else { x.ellipse(64, 96, art === 'schreck' ? 15 : 7, art === 'schreck' ? 19 : 9, 0, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; fgT.set(art, t); return t;
}
const HS = Object.values(HAUT).filter((h) => h !== HAUT.gelb), HE = ['#e0403a', '#2f6fdb', '#f7cf2d', '#46a83a', '#ff8a1f', '#8a4fd6', '#2ec4b6', '#e9489e', '#f7f7f2'], HR = ['#5a3920', '#1d1d22', '#e9b52b', '#b9834f', '#9e2a2b', '#c9ccd1'];
registriereRequisit({ name: 'brettermenge', aliase: ['board_crowd'], art: 'deko', grundflaeche: [12, 8], blockiert: false,
  beschreibung: 'Haut-Viertel: Reihen von Leuten auf ansteigenden Stufen, jeder hält ein farbiges Brett (Blick +Z, vorderste Reihe bei z 0, jede Reihe 1.15 m weiter hinten und höher). oeffnen = Bretter klappen als Welle von muster auf nach um. welle links/rechts/mitte/vorn/alle; gesicht; panik = zappeln.',
  parameter: { offen: OFF, reihen: { typ: 'ganzzahl', min: 1, max: 30, standard: 12, beschreibung: 'Reihen' }, spalten: { typ: 'ganzzahl', min: 1, max: 40, standard: 15, beschreibung: 'Leute pro Reihe' }, steigung: Z(-0.2, 1.4, 0.92, 'Höhe je Reihe (m)'), muster: W(MUSTER, 'natur', 'Farbe vorher'), nach: W(MUSTER, 'natur', 'Farbe nachher'), muster_r: W(['gleich', ...MUSTER], 'gleich', 'rechte Hälfte: Farbe vorher'), nach_r: W(['gleich', ...MUSTER], 'gleich', 'rechte Hälfte: Farbe nachher'), welle: W(['links', 'rechts', 'mitte', 'vorn', 'alle'], 'links', 'Lauf der Welle'), gesicht: W([...FG, 'gemischt'], 'gemischt', 'Gesichter'), panik: B(false, 'zappelt'), dehnt: Z(1, 10, 1, 'oeffnen zieht die Leute seitlich so viel Mal weiter auseinander (statt Farbe)'), hoch: Z(0, 1, 0.04, 'wie hoch die Bretter gehalten werden: 0 vor dem Bauch, 1 über dem Kopf'), luecke: { typ: 'ganzzahl', min: 0, max: 200, standard: 0, beschreibung: 'so viele Plätze (vorn Mitte) bleiben leer' }, mittex: Z(-20, 20, 0, 'Mitte des Bildmusters (Spalte)'), mittey: Z(-20, 30, 6, 'Mitte des Bildmusters (Reihe)'), stufe: F('#c9583a', 'Farbe der Stufen'), biegung: Z(0, 0.1, 0.012, 'Reihen biegen sich nach hinten weg') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), L = []; const R = o.reihen, S = o.spalten;
    for (let j = 0; j < R; j++) for (let i = 0; i < S; i++) { const x = (i - (S - 1) / 2) * 0.98 + (j % 2 ? 0.25 : -0.25), n = j * S + i; if (o.luecke && j === 0 && Math.abs(i - (S - 1) / 2) < o.luecke / 2) continue; L.push({ i: i - Math.floor(S / 2), j, x, y: j * o.steigung - x * x * o.biegung, z: -j * 1.15 - x * x * o.biegung * 0.6, r: rnd(n * 1.7 + 5), r2: rnd(n * 2.3 + 11), kind: rnd(n * 3.1 + 2) < 0.25, ges: o.gesicht === 'gemischt' ? (rnd(n * 5.3) < 0.6 ? 0 : 1) : FG.indexOf(o.gesicht) }); }
    const n = L.length, gb = (b, h, t) => bau.kiste(b, h, t, '#ffffff', { rund: 0.05 }).geometry, mt = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }), C = new THREE.Color();
    const teil = (geo, m, f, mm = mt) => { const q = new THREE.InstancedMesh(geo, mm, m); q.frustumCulled = false; q.castShadow = q.receiveShadow = true; keineVerdeckung(q); if (f) for (let i = 0; i < m; i++) q.setColorAt(i, C.set(f(i))); g.add(q); return q; };
    const rumpf = teil(gb(0.6, 0.95, 0.36), n, (i) => HE[Math.floor(L[i].r2 * HE.length)]), kopf = teil(gb(0.52, 0.5, 0.48), n, (i) => HS[Math.floor(L[i].r * HS.length)]), haar = teil(gb(0.57, 0.17, 0.53), n, (i) => HR[Math.floor(rnd(i * 7.7) * HR.length)]), arm = teil(gb(0.17, 0.62, 0.18), 2 * n, (i) => HE[Math.floor(L[i >> 1].r2 * HE.length)]), brett = teil(gb(0.9, 0.62, 0.06), n, () => '#ffffff', new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62 }));
    const ges = FG.map((a, gi) => { const l = L.map((p, i) => [p, i]).filter(([p]) => p.ges === gi); if (!l.length) return null; const q = teil(new THREE.PlaneGeometry(0.46, 0.46), l.length, null, new THREE.MeshBasicMaterial({ map: kleinGesicht(THREE, a), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); q.castShadow = false; q.renderOrder = 2; return [q, l]; });
    const st = new THREE.InstancedMesh(bau.kiste(1.02, 1.0, 1.2, '#ffffff', { rund: 0.05 }).geometry, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }), R * (S + 4)); st.frustumCulled = false; st.receiveShadow = true; keineVerdeckung(st); g.add(st); { const m = new THREE.Matrix4(); let c = 0; for (let j = 0; j < R; j++) for (let i = 0; i < S + 4; i++) { const x = (i - (S + 3) / 2) * 1.0; m.makeTranslation(x, j * o.steigung - x * x * o.biegung - 0.5, -j * 1.15 - x * x * o.biegung * 0.6 - 0.05); st.setMatrixAt(c, m); st.setColorAt(c++, C.set(o.stufe).offsetHSL(0, 0, (rnd(c * 1.9) - 0.5) * 0.06)); } }
    const X = new THREE.Matrix4(), E = new THREE.Euler(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), V = new THREE.Vector3(1, 1, 1);
    const setze = (q, i, x, y, z, rx, ry, rz, sx = 1, sy = 1, sz = 1) => { Q.setFromEuler(E.set(rx, ry, rz)); X.compose(P.set(x, y, z), Q, V.set(sx, sy, sz)); q.setMatrixAt(i, X); };
    const dist = (p) => o.welle === 'links' ? (p.i + S / 2) / S : o.welle === 'rechts' ? (S / 2 - p.i) / S : o.welle === 'vorn' ? p.j / R : o.welle === 'alle' ? 0 : Math.hypot(p.i - o.mittex, p.j - o.mittey) / Math.hypot(S / 2 + Math.abs(o.mittex), R);
    return merke(g, o, () => {
      const k = g.userData.k, t = g.userData.zt;
      L.forEach((p, i) => {
        const s = p.kind ? 0.78 : 1, dk = o.dehnt > 1 ? 1 + (o.dehnt - 1) * sanft(k) : 1, e = o.dehnt > 1 ? -1 : k * 1.25 - dist(p) - p.r * 0.1, f = klemm(e / 0.12), neu = f >= 0.5, dreh = Math.sin(f * PI), zp = o.panik ? 1 : 0, dy = 0.02 * Math.sin(t * 2.2 + p.r * 9) + zp * 0.12 * Math.abs(Math.sin(t * 9 + p.r * 20)) + 0.13 * dreh, dx = zp * 0.05 * Math.sin(t * 13 + p.r * 30), x = p.x * dk + dx, y = p.y + dy + (dk > 1 ? 0.6 * Math.sin(sanft(k) * PI) * (0.5 + p.r) : 0), z = p.z;
        setze(rumpf, i, x, y + 0.5 * s, z, 0, 0, 0, s, s, s); setze(kopf, i, x, y + 1.24 * s, z, 0, 0, dx, s, s, s); setze(haar, i, x, y + 1.5 * s, z - 0.02, 0, 0, dx, s, s, s);
        const bh = y + lerp(0.62, 1.95, o.hoch) * s + 0.05 * dreh, bz = z + lerp(0.36, 0.2, o.hoch); setze(brett, i, x, bh, bz, dreh * 1.35 - 0.12, 0, (p.r2 - 0.5) * 0.12 + dx, 1, 1, 1);
        for (const h of [0, 1]) { const sx = h ? 1 : -1, ya = o.hoch > 0.7 ? y + 1.35 * s : y + 0.78 * s; setze(arm, i * 2 + h, x + sx * 0.4 * s, ya, z + 0.14, o.hoch > 0.7 ? 0 : -0.9, 0, sx * -0.12, s, s, s); }
        brett.setColorAt(i, brettFarbe(p.x > 0 ? (neu ? (o.nach_r === 'gleich' ? o.nach : o.nach_r) : (o.muster_r === 'gleich' ? o.muster : o.muster_r)) : neu ? o.nach : o.muster, p.i, p.j, t, p.r, C, o.mittex, o.mittey));
      });
      for (const q of [rumpf, kopf, haar, arm, brett]) q.instanceMatrix.needsUpdate = true; brett.instanceColor.needsUpdate = true;
      for (const e of ges) if (e) { const [q, l] = e; l.forEach(([p], i) => { const s = p.kind ? 0.78 : 1, zp = o.panik ? 1 : 0, f = klemm((k * 1.25 - dist(p) - p.r * 0.1) / 0.12), dy = 0.02 * Math.sin(t * 2.2 + p.r * 9) + zp * 0.12 * Math.abs(Math.sin(t * 9 + p.r * 20)) + 0.13 * Math.sin(f * PI); const dk = o.dehnt > 1 ? 1 + (o.dehnt - 1) * sanft(k) : 1; setze(q, i, p.x * dk + zp * 0.05 * Math.sin(t * 13 + p.r * 30), p.y + (dk > 1 ? dy - 0.13 * Math.sin(f * PI) + 0.6 * Math.sin(sanft(k) * PI) * (0.5 + p.r) : dy) + 1.23 * s, p.z + 0.245 * s, 0, 0, 0, s, s, s); }); q.instanceMatrix.needsUpdate = true; }
    });
  }, animiere: lauf });

// ---------------------------------------------------------------- Muräne
registriereRequisit({ name: 'muraene', aliase: ['moray_eel'], art: 'deko', grundflaeche: [2, 8], blockiert: false,
  beschreibung: 'Riesige Muräne (Kopf 2 m, Körper 13 m nach hinten, Blick +Z, Kopfmitte bei y 0): grüngelb mit braunen Flecken, gelbe Augen, spitze Zähne. oeffnen = Maul auf. miene boese/verwirrt/panik/verliebt; blumen = Strauß im Maul; fliege = Schleife; blickx.',
  parameter: { offen: OFF, miene: W(['boese', 'verwirrt', 'panik', 'verliebt'], 'boese', 'Gesicht'), blumen: B(false, 'Blumenstrauß im Maul'), fliege: B(false, 'Schleife am Hals'), blickx: Z(-1, 1, 0, 'Blick seitlich'), dreht: B(false, 'oeffnen dreht den Kopf von hinten nach vorn und reißt dann das Maul auf'), sauber: B(false, 'geputzte, glitzernde Zähne'), schlaengel: Z(0, 3, 1, 'Stärke der Schlängelbewegung'), kurve: Z(-1.5, 1.5, 0, 'Körper biegt sich zur Seite') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), std = (f, e = {}) => new THREE.MeshStandardMaterial({ color: f, roughness: 0.55, ...e });
    const tex = bau.canvasTextur('muraenenhaut', 512, 1024, (x, b, h, r) => { x.fillStyle = '#a9b83a'; x.fillRect(0, 0, b, h); for (let i = 0; i < 420; i++) { x.fillStyle = r() < 0.7 ? '#5a5a22' : '#d6d86a'; x.beginPath(); x.ellipse(r() * b, r() * h, 6 + r() * 20, 5 + r() * 15, r() * 3, 0, 7); x.fill(); } });
    const haut = std('#ffffff', { map: tex }), NN = 60, MM = 16, len = 13, nv = (NN + 1) * (MM + 1), pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), idx = [];
    for (let i = 0; i <= NN; i++) for (let j = 0; j <= MM; j++) { const n = i * (MM + 1) + j; uv[n * 2] = j / MM; uv[n * 2 + 1] = (i / NN) * 3; if (i < NN && j < MM) idx.push(n, n + MM + 1, n + 1, n + 1, n + MM + 1, n + MM + 2); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx); const body = new THREE.Mesh(geo, haut); haut.side = THREE.DoubleSide; body.castShadow = true; body.frustumCulled = false; keineVerdeckung(body); g.add(body);
    const K = new THREE.Group(); g.add(K); const add = (p, geom, mat, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geom, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.rotation.set(rx, ry, rz); m.castShadow = true; keineVerdeckung(m); p.add(m); return m; };
    const kug = new THREE.SphereGeometry(1, 28, 20), OB = new THREE.Group(), UN = new THREE.Group(); K.add(OB, UN); OB.position.set(0, 0, -0.5); UN.position.set(0, -0.12, -0.5);
    add(OB, kug, haut, 0, 0.34, 0.2, 0.92, 0.78, 1.15); add(OB, kug, haut, 0, 0.2, 1.25, 0.66, 0.42, 1.0); add(UN, kug, haut, 0, -0.28, 0.95, 0.62, 0.3, 1.15); add(UN, kug, haut, 0, -0.18, 0.1, 0.8, 0.5, 0.8);
    const rot = std('#b3203c'); add(OB, kug, rot, 0, 0.0, 1.0, 0.54, 0.2, 1.05); add(UN, kug, rot, 0, -0.1, 0.95, 0.52, 0.16, 1.05); add(UN, kug, std('#ff7a90'), 0, 0.02, 1.0, 0.28, 0.1, 0.75);
    const zm = std(o.sauber ? '#ffffff' : '#f4eccb', { roughness: 0.25, ...(o.sauber ? { emissive: '#ffffff', emissiveIntensity: 0.35 } : {}) }), zg = new THREE.ConeGeometry(0.085, 0.34, 10); for (let i = 0; i < 13; i++) { const a = ((i / 12) - 0.5) * PI * 0.92, x = Math.sin(a) * 0.52, z = 0.95 + Math.cos(a) * 1.12, gr = 0.75 + 0.6 * rnd(i + 3); add(OB, zg, zm, x, -0.12, z, 1, gr, 1, PI); add(UN, zg, zm, x * 0.92, 0.1, z - 0.08, 1, 0.75 + 0.5 * rnd(i + 30), 1); }
    add(OB, kug, std('#2a2a18'), 0.2, 0.42, 2.12, 0.06, 0.05, 0.06); add(OB, kug, std('#2a2a18'), -0.2, 0.42, 2.12, 0.06, 0.05, 0.06);
    const AU = [-1, 1].map((s) => { const e = new THREE.Group(); e.position.set(s * 0.56, 0.82, 0.72); e.rotation.y = s * 0.42; OB.add(e); add(e, kug, haut, 0, 0, -0.05, 0.38, 0.38, 0.3); add(e, kug, std(o.miene === 'verliebt' ? '#fff3f6' : '#ffd21f', { emissive: '#ffb400', emissiveIntensity: o.miene === 'boese' ? 0.35 : 0 }), 0, 0, 0.06, 0.31, 0.31, 0.25); let p; if (o.miene === 'verliebt') { const h = new THREE.Shape(); h.moveTo(0, -0.24); h.bezierCurveTo(-0.34, 0.02, -0.2, 0.28, 0, 0.1); h.bezierCurveTo(0.2, 0.28, 0.34, 0.02, 0, -0.24); p = add(e, new THREE.ExtrudeGeometry(h, { depth: 0.05, bevelEnabled: false }), std('#ff2f6a', { emissive: '#ff2f6a', emissiveIntensity: 0.4 }), 0, 0, 0.3); } else p = add(e, kug, std('#141008'), 0, 0, 0.27, o.miene === 'boese' ? 0.06 : 0.1, o.miene === 'boese' ? 0.22 : 0.1, 0.07); const br = add(e, bau.kiste(0.62, 0.15, 0.3, '#6a6a26', { rund: 0.05 }).geometry, std('#6a6a26'), 0, 0.33, 0.16, 1, 1, 1, 0.1, 0, o.miene === 'boese' ? s * 0.42 : o.miene === 'panik' || o.miene === 'verwirrt' ? s * -0.4 : 0); if (o.miene === 'verliebt') br.visible = false; return { e, p, s }; });
    if (o.miene === 'verliebt') for (const s of [-1, 1]) add(OB, kug, std('#ff7a9a', { roughness: 0.9 }), s * 0.6, 0.28, 1.35, 0.14, 0.12, 0.2);
    const fl = add(g, new THREE.BoxGeometry(0.12, 1, 1), std('#7a8a2a'), 0, 0, 0); fl.visible = false;
    if (o.fliege) { const G = new THREE.Group(); G.position.set(0, -0.72, 0.35); G.rotation.x = -0.25; K.add(G); const r = std('#e0243a'); for (const s of [-1, 1]) add(G, new THREE.ConeGeometry(0.34, 0.62, 4), r, s * 0.34, 0, 0, 1, 1, 0.5, 0, 0, s * PI / 2); add(G, kug, r, 0, 0, 0.05, 0.14, 0.14, 0.14); }
    let BL = null; if (o.blumen) { BL = new THREE.Group(); BL.position.set(0.1, -0.02, 1.95); UN.add(BL); const FA = ['#ff4f8a', '#ffd21f', '#ffffff', '#b05aff', '#ff7a2f']; add(BL, new THREE.ConeGeometry(0.42, 1.0, 12), std('#f4f0ff'), 0.72, 0, 0.05, 1, 1, 1, 0, 0, PI / 2 + PI); add(BL, new THREE.CylinderGeometry(0.07, 0.07, 1.4, 8), std('#3f9a4a'), 0, 0, 0, 1, 1, 1, 0, 0, PI / 2); for (let i = 0; i < 9; i++) { const G = new THREE.Group(); G.position.set(1.2 + 0.2 * rnd(i), (rnd(i + 9) - 0.5) * 0.85, 0.05 + (rnd(i + 20) - 0.5) * 0.7); BL.add(G); for (let j = 0; j < 5; j++) add(G, kug, std(FA[i % 5]), Math.cos(j * 1.257) * 0.13, Math.sin(j * 1.257) * 0.13, 0.1, 0.11, 0.11, 0.07); add(G, kug, std('#ffb400'), 0, 0, 0.16, 0.08, 0.08, 0.06); } }
    return merke(g, o, () => {
      const kk = g.userData.k, k = o.dreht ? sanft((kk - 0.55) / 0.45) : sanft(kk), t = g.userData.zt, zi = o.miene === 'panik' ? 1 : 0; OB.rotation.x = -0.42 * k; UN.rotation.x = 0.5 * k + (o.blumen ? 0.08 : 0.03 + 0.03 * Math.sin(t * 2.4)); K.rotation.set(0, (o.dreht ? PI * (1 - sanft(kk / 0.5)) : 0) + 0.05 * Math.sin(t * 1.6) + zi * 0.05 * Math.sin(t * 31), 0.04 * Math.sin(t * 1.3) + zi * 0.04 * Math.sin(t * 27));
      for (const { p } of AU) { const s = o.miene === 'verliebt' ? 1 + 0.16 * Math.max(0, Math.sin(t * 7)) : 1; if (o.miene === 'verliebt') p.scale.setScalar(s); p.position.x = o.blickx * 0.13 + (o.miene === 'verwirrt' ? 0.1 * Math.sin(t * 2.6) : 0); }
      const mitte = (u) => [o.schlaengel * (0.15 + 1.25 * u) * Math.sin(u * 7.5 - t * 3.2) * sanft(u * 5) + o.kurve * u * u * 9, 0.1 + 0.35 * Math.sin(u * 5 - t * 1.4) * u, -0.35 - u * len];
      for (let i = 0; i <= NN; i++) { const u = i / NN, [x, y, z] = mitte(u), [x2, y2, z2] = mitte(u + 0.01), l = Math.hypot(x2 - x, y2 - y, z2 - z), tx = (x2 - x) / l, tz = (z2 - z) / l, ra = i === NN ? 0.01 : (0.82 + 0.12 * Math.sin(Math.min(1, u * 5) * PI)) * Math.pow(1 - u, 0.55) + 0.05, bx = -tz, bz = tx; for (let j = 0; j <= MM; j++) { const ph = (j / MM) * 2 * PI, c = Math.cos(ph), s = Math.sin(ph), n = (i * (MM + 1) + j) * 3, hoch = c > 0.93 ? 1.45 : 1; pos[n] = x + bx * s * ra * 0.82; pos[n + 1] = y + c * ra * hoch; pos[n + 2] = z + bz * s * ra * 0.82; nor[n] = bx * s; nor[n + 1] = c; nor[n + 2] = bz * s; } }
      geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
    });
  }, animiere: lauf });

// ---------------------------------------------------------------- Kleine Sachen
const haus = (ctx, f, d, x = 0, z = 0, s = 1) => { const { THREE, bau } = ctx, G = new THREE.Group(); const k = (b, h, t, c, x, y, z, e = {}) => { const m = bau.kiste(b, h, t, c, { rund: 0.05, rau: 0.85, ...e }); m.position.set(x, y, z); G.add(m); return m; }; k(1.9, 1.5, 1.6, f, 0, 0.75, 0); for (let i = 0; i < 3; i++) k(2.2 - i * 0.62, 0.3, 1.9 - i * 0.3, d, 0, 1.64 + i * 0.28, 0); k(0.46, 0.9, 0.08, '#6a4028', -0.45, 0.45, 0.81); k(0.52, 0.46, 0.08, '#ffe9a0', 0.45, 0.85, 0.81, { leuchten: 0.6 }); k(0.6, 0.07, 0.1, '#ffffff', 0.45, 0.6, 0.84); k(0.26, 0.6, 0.26, '#8a4a3a', 0.6, 2.1, -0.2); G.position.set(x, 0, z); G.scale.setScalar(s); return G; };
registriereRequisit({ name: 'hautinsel', aliase: ['skin_block'], art: 'deko', grundflaeche: [4, 3], blockiert: false, beschreibung: 'Ein Stück Krakenhaut mit Haus, das sich verschieben lässt (4 × 3 m, Oberkante y 0, Blick +Z): das Viertel eines Nachbarn. farbe = Haus, dach.', parameter: { farbe: F('#ff9ac8', 'Hausfarbe'), dach: F('#7a4fd6', 'Dachfarbe'), boden: F('#e8703c', 'Hautfarbe') }, baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const m = bau.kiste(0.98, 0.98, 0.98, '#' + new THREE.Color(o.boden).offsetHSL(0, 0, (rnd(i * 4 + j) - 0.5) * 0.08).getHexString(), { rund: 0.06, rau: 0.9 }); m.position.set((i - 2) * 1.0, -0.5 - 0.04 * (i - 2) ** 2, (j - 1.5) * 1.0); g.add(m); } g.add(haus(ctx, o.farbe, o.dach, 0.7, -0.7, 0.95)); return g; } });
registriereRequisit({ name: 'saugnapfhaus', aliase: ['suction_house'], art: 'deko', grundflaeche: [4, 4], blockiert: false, beschreibung: 'Haus in einem riesigen Saugnapf (Ring 4 m, Blick +Z, Boden y 0). oeffnen = der Saugnapf zieht sich zusammen und wackelt.', parameter: { offen: OFF, farbe: F('#8fd0ff', 'Hausfarbe') }, baue(ctx, o) { const { THREE } = ctx, g = new THREE.Group(), std = (f) => new THREE.MeshStandardMaterial({ color: f, roughness: 0.6 }), r = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.5, 18, 48), std('#ffb79a')), r2 = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.22, 14, 48), std('#ffdccb')), b = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 0.12, 40), std('#f08a6a')); r.rotation.x = r2.rotation.x = PI / 2; r.position.y = 0.1; r2.position.y = 0.42; const h = haus(ctx, o.farbe, '#d8433a', 0, -0.1, 1.0); g.add(r, r2, b, h); g.children.forEach((c) => { c.castShadow = c.receiveShadow = true; }); return merke(g, o, () => { const k = sanft(g.userData.k), t = g.userData.zt, s = 1 - 0.12 * k; r.scale.set(s, s, 1 + 0.7 * k); r2.scale.set(s, s, 1 + 0.9 * k); h.rotation.z = 0.07 * k * Math.sin(t * 22); h.position.y = 0.06 * k * Math.abs(Math.sin(t * 17)); }); }, animiere: lauf });
registriereRequisit({ name: 'sirene', aliase: ['siren'], art: 'deko', grundflaeche: [0.8, 0.8], blockiert: false, beschreibung: 'Alarm-Mast (3 m) mit zwei Trichtern und drehendem Rotlicht. an_ = leuchtet und wackelt.', parameter: { laut: B(true, 'Alarm läuft') }, baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(), std = (f, e = {}) => new THREE.MeshStandardMaterial({ color: f, roughness: 0.5, ...e }), k = new THREE.Group(); g.add(bau.klotz(0.16, 2.3, 0.16, '#4a4f5a', [0, 0, 0], { rund: 0.03 }), k); k.position.y = 2.4; const T = []; for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.1, 0.7, 20, 1, true), std('#ffcf2f', { side: 2 })); c.rotation.set(PI / 2, 0, s * -0.5); c.position.set(s * 0.36, 0, 0.3); k.add(c); T.push(c); } const l = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 14), std('#ff2a2a', { emissive: '#ff1a1a', emissiveIntensity: 1.0 })); l.position.y = 0.42; k.add(l); const p = new THREE.PointLight('#ff2020', 0, 14, 1.2); p.position.set(0, 0.6, 1.2); k.add(p); g.userData.a = (t) => { const w = o.laut ? 1 : 0; k.rotation.z = 0.06 * w * Math.sin(t * 34); T.forEach((c) => c.scale.setScalar(1 + 0.1 * w * Math.sin(t * 26))); const b = w * (0.5 + 0.5 * Math.sin(t * 9)); l.material.emissiveIntensity = 0.15 + 1.3 * b; p.intensity = 15 * b; }; g.userData.a(0); return g; }, animiere(g, t) { g.userData.a(t); } });
registriereRequisit({ name: 'flaschenloch', aliase: ['tiny_hole'], art: 'deko', grundflaeche: [10, 3], blockiert: false, beschreibung: 'Felswand (10 × 9 m, Blick +Z) mit einem winzigen Loch bei [0, 2.4, 0.2]; daneben klebt eine Flasche zum Vergleich. oeffnen = die Wand zerplatzt.', parameter: { offen: OFF, flasche: B(true, 'Flasche daneben'), strom: B(false, 'die Leute werden als Strom durch das Loch gesaugt') }, baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(), L = []; for (let i = -5; i <= 5; i++) for (let j = 0; j < 9; j++) { const n = (i + 5) * 9 + j, f = ['#6f6a78', '#7d7787', '#645f6d'][Math.floor(rnd(n) * 3)]; if (i === 0 && j === 2) continue; const m = bau.kiste(1.04, 1.04, 1.5 + rnd(n + 50) * 0.5, f, { rund: 0.1, rau: 0.95 }); m.position.set(i, 0.5 + j, -0.4); L.push([m, i, 0.5 + j, n]); g.add(m); } const lo = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.16, 14, 30), new THREE.MeshStandardMaterial({ color: '#4a4552', roughness: 0.9 })); lo.position.set(0, 2.5, 0.35); const sw = new THREE.Mesh(new THREE.CircleGeometry(0.45, 30), new THREE.MeshBasicMaterial({ color: '#0a0810' })); sw.position.set(0, 2.5, 0.2); g.add(lo, sw); if (o.flasche) { const G = new THREE.Group(), gm = new THREE.MeshStandardMaterial({ color: '#4ad08a', roughness: 0.15, transparent: true, opacity: 0.8 }); const a = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.95, 20), gm), b = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.27, 0.35, 20), gm), c = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.25, 16), new THREE.MeshStandardMaterial({ color: '#e8433a' })); b.position.y = 0.65; c.position.y = 0.92; G.add(a, b, c); G.position.set(1.35, 2.35, 0.9); g.add(G); } g.children.forEach((c) => { c.castShadow = c.receiveShadow = true; }); let ST = null; if (o.strom) { const n = 150, C = new THREE.Color(), mk = (b, h, d, f, q = {}) => { const m = new THREE.InstancedMesh(bau.kiste(b, h, d, '#ffffff', { rund: 0.04 }).geometry, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75 }), n); m.frustumCulled = false; keineVerdeckung(m); for (let i = 0; i < n; i++) m.setColorAt(i, C.set(f(i))); g.add(m); return m; }; ST = { n, a: mk(0.5, 0.7, 0.34, (i) => HE[Math.floor(rnd(i) * HE.length)]), b: mk(0.46, 0.44, 0.42, (i) => HS[Math.floor(rnd(i + 5) * HS.length)]), c: mk(0.85, 0.6, 0.07, (i) => (rnd(i + 9) < 0.3 ? '#d9552a' : '#f5803f')), M: new THREE.Matrix4(), Q: new THREE.Quaternion(), E: new THREE.Euler(), P: new THREE.Vector3(), O: new THREE.Vector3(), V: new THREE.Vector3() }; }
  const strom = (t) => { const s = ST; for (let i = 0; i < s.n; i++) { const u = (rnd(i + 70) + t * 0.55) % 1, w = rnd(i + 40) * 2 * PI + u * 3.2, e = (1 - u) ** 1.7, ra = 0.1 + 2.3 * e * (0.35 + 0.65 * rnd(i + 90)), z = 0.1 + 6 * (1 - u) ** 1.25, sc = 0.26 + 0.5 * Math.min(1, e * 2.2); s.Q.setFromEuler(s.E.set(t * 3 * (rnd(i) - 0.5) + i, w, t * 4 * (rnd(i + 3) - 0.5) + i)); s.V.set(sc, sc, sc); s.P.set(Math.cos(w) * ra, 2.5 + Math.sin(w) * ra * 0.95 - 1.2 * e, z); s.M.compose(s.P, s.Q, s.V); s.a.setMatrixAt(i, s.M); s.M.compose(s.O.set(0, 0.6 * sc, 0).applyQuaternion(s.Q).add(s.P), s.Q, s.V); s.b.setMatrixAt(i, s.M); s.M.compose(s.O.set(0, 0.05, 0.3 * sc).applyQuaternion(s.Q).add(s.P), s.Q, s.V); s.c.setMatrixAt(i, s.M); } s.a.instanceMatrix.needsUpdate = s.b.instanceMatrix.needsUpdate = s.c.instanceMatrix.needsUpdate = true; };
  return merke(g, o, () => { const k = g.userData.k; if (ST) strom(g.userData.zt); L.forEach(([m, x, y, n]) => { const r = rnd(n + 9), e = k * k; m.position.set(x + (x + r - 0.5) * 1.6 * k, y + 3 * k * r - 9 * e, -0.4 + (3 + 6 * r) * k); m.rotation.set(k * 5 * r, k * 3 * (r - 0.5), k * 4 * (r - 0.4)); }); lo.visible = sw.visible = k < 0.05; }); }, animiere: lauf });
registriereRequisit({ name: 'griesgramhai', aliase: ['grumpy_shark'], art: 'deko', grundflaeche: [2, 5], blockiert: false, beschreibung: 'Genervter Hai (5 m lang, Kopf bei +X, Bauch unten, Mitte y 0): klebt am Saugnapf fest. oeffnen = zappelt.', parameter: { offen: OFF }, baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(); g.add(q); const std = (f, e = {}) => new THREE.MeshStandardMaterial({ color: f, roughness: 0.6, ...e }), gr = std('#6f8aa8'), we = std('#eef4f8'), kug = new THREE.SphereGeometry(1, 28, 20), a = (geo, m, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => { const M1 = new THREE.Mesh(geo, m); M1.position.set(x, y, z); M1.scale.set(sx, sy, sz); M1.rotation.set(rx, ry, rz); M1.castShadow = true; keineVerdeckung(M1); q.add(M1); return M1; }; a(kug, gr, 0, 0, 0, 2.5, 0.85, 0.8); a(kug, we, 0.15, -0.22, 0.03, 2.2, 0.68, 0.79); const fk = new THREE.ConeGeometry(0.55, 1.2, 4); a(fk, gr, 0, 1.05, 0, 1, 1, 0.25, 0, 0, 0.35); a(fk, gr, 0.5, -0.5, 0.85, 0.8, 1, 0.25, 0.9, 0, 0.6); const sf = a(fk, gr, -2.6, 0.5, 0, 0.9, 1.1, 0.2, 0, 0, 0.7), sf2 = a(fk, gr, -2.6, -0.4, 0, 0.8, 0.9, 0.2, 0, 0, 2.4); a(kug, std('#ffffff'), 1.55, 0.22, 0.6, 0.2, 0.2, 0.12); a(kug, std('#14121c'), 1.6, 0.18, 0.7, 0.1, 0.1, 0.06); a(bau.kiste(0.5, 0.1, 0.14, '#4d6684', { rund: 0.04 }).geometry, std('#4d6684'), 1.55, 0.36, 0.68, 1, 1, 1, 0, 0, -0.22); const mu = a(new THREE.TorusGeometry(0.34, 0.045, 8, 20, PI), std('#26313f'), 1.75, -0.42, 0.62, 1, 0.7, 1, 0, 0.4, 0); for (let i = 0; i < 5; i++) a(new THREE.ConeGeometry(0.05, 0.12, 6), we, 1.5 + i * 0.12, -0.24 - Math.abs(i - 2) * 0.05, 0.72, 1, 1, 1, PI); return merke(g, o, () => { const k = g.userData.k, t = g.userData.zt; q.rotation.y = 0.12 * k * Math.sin(t * 20); q.rotation.z = 0.03 * Math.sin(t * 2) + 0.08 * k * Math.sin(t * 15); sf.rotation.y = sf2.rotation.y = 0.5 * Math.sin(t * (4 + 14 * k)); mu.scale.y = 0.7 + 0.1 * Math.sin(t * 3); }); }, animiere: lauf });
registriereRequisit({ name: 'farbbrett', aliase: ['color_board'], art: 'deko', grundflaeche: [1, 0.2], blockiert: false, beschreibung: 'Farbbrett einer Hauptfigur (0.92 × 0.64 m, Mitte y 0, Blick +Z). oeffnen = klappt von muster auf nach um.', parameter: { offen: OFF, muster: W(MUSTER, 'natur', 'Farbe vorher'), nach: W(MUSTER, 'natur', 'Farbe nachher') }, baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(); g.add(q); const m = bau.kiste(0.92, 0.64, 0.07, '#ffffff', { rund: 0.05, rau: 0.6 }); m.material = m.material.clone(); q.add(m); const s = bau.kiste(1.0, 0.07, 0.1, '#5a4030', { rund: 0.03 }); s.position.y = -0.34; q.add(s); return merke(g, o, () => { const k = g.userData.k; q.rotation.x = Math.sin(k * PI) * 1.45; const f = k >= 0.5 ? o.nach : o.muster; if (f === 'disco') m.material.color.setHSL((Math.floor(g.userData.zt * 2.4) * 0.17) % 1, 0.95, 0.57); else m.material.color.set(MITTEL[f]); }); }, animiere: lauf });
