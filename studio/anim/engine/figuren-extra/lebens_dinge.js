// Sprechende Alltagsgegenstände für die Lebenstipp-Serie „Your Stuff Is Talking“ (Filme 098 ff.):
//   ding_handy, ding_reis, ding_schuh, ding_milch, ding_brot, ding_tomate, ding_auto, ding_router, ding_pfanne
// Jedes Ding hat ein Gesicht (alle Ausdrücke, Blinzeln, „reden“), Cartoon-Arme mit weißen Handschuhen und
// kurze Beine mit Schuhen – alle Aktionen des Menschen (winken, rennen_zu, jubeln, zittern …) funktionieren.
//   lebens_du – der Zuschauer („YOU“) als Riese in der Welt der Dinge: Klötzchen-Mensch mit groesse bis 14.
// Maßstab der Ding-Welt: Handy = 1.0 m hoch (etwa 6.5-mal so groß wie echt). Eigene Entwürfe, keine Marken.

import { registriereKoerper, hole } from '../registry.js';
import { hex, hellig } from '../farben.js';
import { kiste, kugel, zylinder, torus, material, canvasTextur } from '../bibliothek/lebens_bau.js';
import { stoff, weich, kapsel, ball, ring, schlauch, kontakt, symbole3d } from '../bibliothek/lebens_studio.js';
import { gesicht3d } from '../bibliothek/lebens_gesicht.js';
import { symbolGruppe, masseObjekt, anker, clamp } from './koerper_werkzeug.js';

const PI = Math.PI;
export const F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
export const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung });
export const J = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung });
const GRUND = {
  groesse: Z(0.05, 14, 1, 'Skalierung (1 = Ding-Welt, Handy 1 m hoch)'),
  arme: J(true, 'Cartoon-Arme mit Handschuhen'), beine: J(true, 'kurze Beine mit Schuhen'),
  schuhfarbe: F('#e0403a', 'Farbe der Schuhe'), augenfarbe: F('#1f1a24', 'Augen- und Mundfarbe'),
  sonnenbrille: J(false, 'coole Sonnenbrille'), iris: F('#4a9be0', 'Augenfarbe (Iris)'), bodenschatten: J(true, 'weicher Schatten unter dem Ding'),
  neigung: Z(-180, 180, 0, 'ganzes Ding dauerhaft um die Mitte kippen (Grad; + = Gesicht nach unten, z. B. im Fallen)'),
  rolle: Z(-180, 180, 0, 'ganzes Ding dauerhaft zur Seite drehen (Grad)'),
};

export function dingMasse(G) {
  const rahmen = Math.max(G.bein + G.h, G.b * 1.5), g = G.g;
  return masseObjekt({
    art: 'ding', skala: Math.max(0.05, rahmen / 1.95), kopfSkala: Math.max(0.05, G.gh / 0.47),
    bein_b: 0.1 * g, bein_l: G.bein, bein_t: 0.12 * g, bein_x: G.beinX, huefte: G.bein,
    torso_b: G.b, torso_h: G.h, torso_t: G.t, arm_b: G.armD, arm_l: G.armL, arm_x: G.b / 2 + G.armD * 0.55, arm_y: G.armY,
    kopf_b: G.gb, kopf_h: G.gh, kopf_t: 0.1 * g, hals: G.gy - G.gh / 2, kopfMitte: G.bein + G.gy, hoehe: G.bein + G.h,
    brust: G.bein + G.h * 0.5, breite: G.b + 2 * G.armD, schritt: 0.34 * g, reichweite: G.armL + 0.1 * g,
  });
}
export const geo = (S, a) => { const g = a.groesse ?? 1, G = S.geometrie(g, a); return { g, bein: a.beine === false ? 0.001 : 0.2 * g, beinX: 0.13 * g, armL: 0.42 * g, armD: 0.075 * g, armY: G.h * 0.5, armZ: 0, gz: G.t / 2, ...G, ...(a.beine === false || S.ohneBeine ? { bein: 0.001 } : {}) }; };

/** Gemeinsamer Bau: S.geometrie(g, a) → { b, h, t, gb, gh, gy [, gz, gneigung, bein, armY …] }, S.baue({…}) baut das Ding in koerper (Ursprung = Unterkante). */
export function baueDing(ctx, a, S) {
  const THREE = ctx.THREE, G = geo(S, a), g = G.g, m = dingMasse(G);
  const gr = (el, x = 0, y = 0, z = 0) => { const q = new THREE.Group(); q.position.set(x, y, z); el.add(q); return q; };
  const wurzel = new THREE.Group(); wurzel.name = `figur:${ctx.id}`;
  const kipp = gr(wurzel, 0, m.huefte); kipp.rotation.order = 'YXZ';
  const dreh = gr(kipp, 0, G.h / 2); dreh.rotation.set((a.neigung || 0) * PI / 180, 0, (a.rolle || 0) * PI / 180);
  const becken = gr(dreh, 0, -G.h / 2), koerper = gr(becken); koerper.rotation.order = 'YXZ';
  const add = (o, x = 0, y = 0, z = 0, p = koerper) => { o.position.set(x, y, z); p.add(o); return o; };
  const dunkel = stoff('#2b2730', { rau: 0.55, samt: 0.4 }), weiss = stoff('#ffffff', { rau: 0.6, samt: 0.6, spiegel: 0.4 });
  const eigen = (f, o = {}) => { const { leuchten, ...r } = o, q = stoff(f, { ...r, eigen: true }); q.userData.basis = q.color.clone(); haut.push(q); return q; }, haut = [];
  // Arme: gebogener Schlauch (Drehpunkt an der Schulter, hängt nach unten) mit rundem Trickfilm-Handschuh
  const arm = (s) => {
    const q = gr(koerper, -s * (G.b / 2 + G.armD * 0.2), G.armY, G.armZ); q.rotation.order = 'YXZ';
    const hand = new THREE.Object3D(); q.add(hand); hand.position.y = -G.armL - 0.05 * g; if (a.arme === false) return { q, hand };
    const d = G.armD, L = G.armL, x = -s * 0.055 * g; q.add(schlauch([[s * d * 0.6, 0.01 * g, 0], [x * 0.6, -L * 0.3, 0.012 * g], [x, -L * 0.6, 0.02 * g], [0, -L - 0.01 * g, 0]], d * 0.43, dunkel, { n: 26, s: 14 }));
    const h = gr(q, 0, -L, 0); const cu = ring(0.05 * g, 0.027 * g, weiss, 32, 12); cu.rotation.x = PI / 2; cu.scale.z = 0.9; add(cu, 0, -0.004 * g, 0, h); add(weich(0.165 * g, 0.165 * g, 0.115 * g, weiss, 0.85, 0.9, 32), 0, -0.088 * g, 0, h);
    for (let i = 0; i < 3; i++) { const f = add(kapsel(0.029 * g, 0.062 * g, weiss), (i - 1) * 0.05 * g, (-0.178 - (i === 1 ? 0.012 : 0)) * g, 0.008 * g, h); f.rotation.set(-0.16, 0, (i - 1) * 0.13); add(weich(0.008 * g, 0.05 * g, 0.006 * g, dunkel, 0.9, 0.9, 10), (i - 1) * 0.036 * g, -0.09 * g, -0.056 * g, h); }
    const dau = add(kapsel(0.03 * g, 0.055 * g, weiss), s * 0.088 * g, -0.095 * g, 0.022 * g, h); dau.rotation.z = s * 0.75;
    return { q, hand };
  };
  const bein = (s) => {
    const q = gr(becken, -s * G.beinX, 0, 0); q.rotation.order = 'YXZ'; if (a.beine === false || S.ohneBeine) return q;
    const L = G.bein, mf = stoff(a.schuhfarbe || '#e0403a', { rau: 0.35, lack: 0.6 }); q.add(schlauch([[0, 0.05 * g, 0], [-s * 0.012 * g, -L * 0.45, 0.008 * g], [0, -L + 0.07 * g, 0]], 0.034 * g, dunkel, { n: 14 }));
    add(weich(0.165 * g, 0.115 * g, 0.27 * g, mf, 0.8, 0.85, 32), 0, -L + 0.075 * g, 0.045 * g, q); const kn = ring(0.043 * g, 0.018 * g, weiss, 28, 10); kn.rotation.x = PI / 2; add(kn, 0, -L + 0.128 * g, 0, q); add(weich(0.185 * g, 0.045 * g, 0.29 * g, weiss, 0.45, 0.85, 32), 0, -L + 0.022 * g, 0.045 * g, q); add(weich(0.13 * g, 0.075 * g, 0.1 * g, weiss, 0.9, 0.9, 24), 0, -L + 0.07 * g, 0.135 * g, q); return q;
  };
  const ar = arm(1), al = arm(-1), br = bein(1), bl = bein(-1);
  const GS = S.gesicht ? S.gesicht({ a, g, G }) : {}, hautf = hex(GS.haut || a.farbe, '#f0c49c');
  const gesicht = gesicht3d({ ...GS, breite: G.gb, hoehe: G.gh, haut: hautf, lid: eigen(GS.lid || hautf, { rau: 0.45, spiegel: 0.4 }), iris: a.iris || GS.iris });
  if (S.schatten !== false && a.bodenschatten !== false) wurzel.add(kontakt(G.b * 1.8, Math.max(G.t * 1.6, G.b * 1.1), 0.85));
  const T = S.baue({ THREE, ctx, g, G, a, koerper, kipp, becken, wurzel, gesicht, add, gr, eigen, seed: ctx.seed }) || {};
  if (!T.gesichtPlatziert) { gesicht.mesh.position.set(0, G.gy, G.gz + 0.004 * g); if (G.gneigung) gesicht.mesh.rotation.x = -G.gneigung; koerper.add(gesicht.mesh); }
  if (a.sonnenbrille) { const sb = stoff('#14161d', { rau: 0.06, lack: 1, lackrau: 0.02, spiegel: 1 }), y = G.gy + 0.12 * G.gh, z = G.gz + 0.13 * G.gb; for (const s of [-1, 1]) { const q = add(weich(G.gb * 0.46, G.gh * 0.42, 0.06 * g, sb, 0.7, 0.8, 36), s * G.gb * 0.235, y, z); q.rotation.set(0, s * 0.12, -s * 0.06); } koerper.add(schlauch([[-G.gb * 0.12, y + G.gh * 0.08, z], [0, y + G.gh * 0.12, z + 0.01 * g], [G.gb * 0.12, y + G.gh * 0.08, z]], 0.014 * g, sb, { n: 12 })); }
  const A = {}, an = (n, p, x) => { A[n] = anker(THREE, p, x); };
  an('kopf', koerper, [0, G.gy, G.gz - 0.1 * g]); an('gesicht', koerper, [0, G.gy, G.gz]); an('augen', koerper, [0, G.gy + 0.04 * g, G.gz]); an('oben', koerper, [0, G.h + 0.2 * g, 0]);
  an('brust', koerper, [0, G.h * 0.4, G.t / 2]); an('mitte', koerper, [0, G.h / 2, 0]); an('fuesse', wurzel, [0, 0.03 * g, 0]); an('ruecken', koerper, [0, G.h * 0.55, -G.t / 2]);
  A.hand_rechts = ar.hand; A.hand_links = al.hand;
  const sym = symbole3d(m.kopfSkala); sym.gruppe.position.set(0, G.h + 0.14 * g, 0); koerper.add(sym.gruppe);
  const ton = new THREE.Color(); let pose = null;
  return {
    id: ctx.id, masse: m, wurzel, kipp, becken, gelenke: { koerper, kopf: koerper, arm_r: ar.q, arm_l: al.q, bein_r: br, bein_l: bl }, anker: A,
    setzePose(p) {
      pose = p; const s = p.skala || [1, 1, 1];
      const hop = S.ohneBeine ? Math.min(1.4, Math.abs(p.bein_r[0] - p.bein_l[0])) * (S.hopp ?? 0.16) * g : 0;
      kipp.position.set(p.wurzel[0], m.huefte + p.wurzel[1] + hop, p.wurzel[2]); kipp.rotation.set(p.kippen[0], p.kippen[1], p.kippen[2]); kipp.scale.set(s[0], s[1], s[2]);
      koerper.rotation.set(p.koerper[0] + 0.45 * p.kopf[0], p.koerper[1] + 0.6 * p.kopf[1], p.koerper[2] + 0.6 * p.kopf[2]);
      for (const [q, w] of [[ar.q, p.arm_r], [al.q, p.arm_l], [br, p.bein_r], [bl, p.bein_l]]) q.rotation.set(w[0], w[1], w[2]);
      if (T.pose) T.pose(p);
    },
    setzeGesicht(P0, t) {
      const P = gesicht.setze(P0, t), sq = 0.022 * Math.min(1, P.mund_offen * 1.4); sym.zeige(P, t); koerper.scale.set(1 - sq * 0.6, 1 + sq, 1 - sq * 0.6);
      const k = P.farbe_ton ? clamp((P.farbe_ton_staerke || 0) * (S.ton ?? 0.85)) : 0; if (k > 0.001) ton.set(hex(P.farbe_ton));
      for (const q of haut) { q.color.copy(q.userData.basis); if (k > 0.001) q.color.lerp(ton, k); }
      if (T.zeit) T.zeit(t, P, pose);
    },
  };
}
export const ding = (name, aliase, beschreibung, parameter, S) => registriereKoerper({ name, aliase, beschreibung, parameter: { ...GRUND, ...parameter }, masse: (a) => dingMasse(geo(S, a)), baue: (ctx, a) => baueDing(ctx, a, S) });
export const rnd = (n) => { const x = Math.sin(n * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };

// ---------------------------------------------------------------- Handy
function schirmTextur(farbe, riss, akku) {
  return canvasTextur(`ding_handy|${farbe}|${riss}|${akku}`, 512, 1024, (x, b, h) => {
    x.clearRect(0, 0, b, h); x.save(); x.beginPath(); x.roundRect(4, 4, b - 8, h - 8, 58); x.clip();
    const v = x.createLinearGradient(0, 0, 0, h); v.addColorStop(0, '#ffffff'); v.addColorStop(0.25, hellig(farbe, 0.12)); v.addColorStop(1, farbe); x.fillStyle = v; x.fillRect(0, 0, b, h);
    x.fillStyle = '#23252e'; x.beginPath(); x.roundRect(b / 2 - 62, 22, 124, 30, 15); x.fill();
    x.font = '700 40px "Fredoka", sans-serif'; x.textBaseline = 'middle'; x.textAlign = 'left'; x.fillText('7:05', 46, 44);
    x.lineWidth = 5; x.strokeStyle = '#23252e'; x.strokeRect(b - 120, 28, 66, 32); x.fillRect(b - 52, 38, 7, 12);
    x.fillStyle = akku < 0.3 ? '#ff3b30' : '#35c759'; x.fillRect(b - 115, 33, 56 * akku, 22);
    // App-Symbole unten
    const f = ['#ff5a5f', '#ffb400', '#35c759', '#5b8def']; for (let i = 0; i < 4; i++) { x.fillStyle = f[i]; x.globalAlpha = 0.85; x.beginPath(); x.roundRect(46 + i * 110, h - 150, 88, 88, 22); x.fill(); } x.globalAlpha = 1;
    if (riss) { x.strokeStyle = 'rgba(20,24,34,0.75)'; x.lineWidth = 5; for (let i = 0; i < 9; i++) { let px = 420, py = 250, w = i * 0.7 + 0.4; x.beginPath(); x.moveTo(px, py); for (let j = 0; j < 5; j++) { px += Math.cos(w) * (40 + 30 * rnd(i * 5 + j)); py += Math.sin(w) * (40 + 30 * rnd(i * 9 + j)); w += (rnd(i + j * 3) - 0.5) * 1.1; x.lineTo(px, py); } x.stroke(); } }
    x.restore();
  });
}
ding('ding_handy', ['talking_phone'], 'Sprechendes Handy: Gesicht auf dem hellen Bildschirm, Arme, Beine. „wasser“ = Wasserstand hinter dem Glas (0..1, schwappt), „tropft“ = Tropfen fallen unten heraus, „pudel“ = Pudelfrisur (nach dem Föhn).', {
  farbe: F('#2b2f3a', 'Gehäuse'), schirm: F('#bfeaff', 'Bildschirmfarbe'), wasser: Z(0, 1, 0, 'Wasserstand im Gerät'), nass: J(false, 'Wassertropfen auf dem Gehäuse'), tropft: J(false, 'Tropfen fallen unten aus dem Anschluss'), riss: J(false, 'Sprung im Glas'), pudel: J(false, 'weiße Pudel-Pompons'), akku: Z(0.02, 1, 0.12, 'Akkustand oben rechts'),
}, {
  geometrie: (g) => ({ b: 0.52 * g, h: 1.0 * g, t: 0.1 * g, gb: 0.47 * g, gh: 0.43 * g, gy: 0.58 * g, gz: 0.056 * g, armY: 0.42 * g, beinX: 0.12 * g }),
  baue({ THREE, g, G, a, add, gr, koerper }) {
    add(kiste(G.b, G.h, G.t, hex(a.farbe, '#2b2f3a'), { rund: 0.045 * g, metall: 0.35, rau: 0.35 }), 0, G.h / 2, 0);
    add(kiste(G.b + 0.012 * g, G.h - 0.12 * g, G.t * 0.4, '#aeb6c4', { rund: 0.02 * g, metall: 0.7, rau: 0.25 }), 0, G.h / 2, 0);
    const tx = schirmTextur(hex(a.schirm, '#bfeaff'), !!a.riss, a.akku ?? 0.12), sm = new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: 0.35, emissive: new THREE.Color('#ffffff'), emissiveMap: tx, emissiveIntensity: 0.32 });
    const sb = G.b - 0.05 * g, sh = G.h - 0.05 * g, s = add(new THREE.Mesh(new THREE.PlaneGeometry(sb, sh), sm), 0, G.h / 2, G.t / 2 + 0.002 * g); s.receiveShadow = true; s.renderOrder = 1;
    // Anschluss unten, Kamera hinten
    add(kiste(0.15 * g, 0.012 * g, 0.045 * g, '#0c0d12', { rund: 0.005 * g }), 0, 0.0, 0); add(kiste(0.11 * g, 0.014 * g, 0.012 * g, '#e2b24a', { metall: 0.8, rau: 0.3 }), 0, 0.0, 0);
    add(kiste(0.2 * g, 0.2 * g, 0.03 * g, '#3a4050', { rund: 0.03 * g, metall: 0.4, rau: 0.3 }), -0.12 * g, G.h - 0.15 * g, -G.t / 2 - 0.01 * g);
    for (const [x, y] of [[-0.165, 0.195], [-0.075, 0.105]]) { const l = zylinder(0.035 * g, 0.035 * g, 0.02 * g, '#10131a', { segmente: 18, metall: 0.5, rau: 0.15 }); l.rotation.x = PI / 2; add(l, x * g, G.h - y * g, -G.t / 2 - 0.03 * g); }
    const W = clamp(a.wasser || 0), wellen = [], blasen = [], fall = [];
    if (W > 0.001) {
      const wm = new THREE.MeshBasicMaterial({ color: '#2f8fe8', transparent: true, opacity: 0.5, depthWrite: false }), wh = new THREE.MeshBasicMaterial({ color: '#bfe8ff', transparent: true, opacity: 0.85, depthWrite: false });
      const n = 24, pos = new Float32Array((n + 1) * 6), idx = []; for (let i = 0; i < n; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
      for (const [mm, dick] of [[wm, 0], [wh, 0.014 * g]]) { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(pos.slice(), 3)); q.setIndex(idx); const o = add(new THREE.Mesh(q, mm), 0, 0, G.t / 2 + (dick ? 0.009 : 0.008) * g); o.renderOrder = 3; o.frustumCulled = false; wellen.push([q, dick, n]); }
      for (let i = 0; i < 7; i++) { const o = add(new THREE.Mesh(new THREE.CircleGeometry(1, 16), new THREE.MeshBasicMaterial({ color: '#e8f8ff', transparent: true, opacity: 0.8, depthWrite: false })), 0, 0, G.t / 2 + 0.01 * g); o.renderOrder = 4; blasen.push(o); }
    }
    if (a.nass) for (let i = 0; i < 16; i++) { const o = kugel(0.012 * g + 0.012 * g * rnd(i), '#8fd0ff', { detail: 2, rau: 0.1, flach: false }); o.scale.z = 0.45; add(o, (rnd(i + 40) - 0.5) * G.b * 0.9, G.h * (0.06 + 0.9 * rnd(i + 80)), G.t / 2 + 0.004 * g); }
    if (a.tropft) for (let i = 0; i < 8; i++) { const o = kugel(0.022 * g, '#7cc6ff', { detail: 2, rau: 0.1, flach: false, leuchten: 0.25 }); o.scale.y = 1.5; add(o); fall.push(o); }
    if (a.pudel) {
      const w = material('#ffffff', { rau: 1 }), pom = (x, y, z, r, p = koerper) => { const q = gr(p, x * g, y * g, z * g); for (let i = 0; i < 9; i++) { const k = kugel(r * 0.62 * g, '#fff', { detail: 1, material: w }), u = i * 2.4, v = Math.acos(1 - 2 * ((i + 0.5) / 9)); k.position.set(Math.cos(u) * Math.sin(v) * r * 0.62 * g, Math.cos(v) * r * 0.62 * g, Math.sin(u) * Math.sin(v) * r * 0.62 * g); q.add(k); } return q; };
      pom(0, 1.13, 0, 0.21); pom(-0.32, 0.98, 0, 0.14); pom(0.32, 0.98, 0, 0.14); pom(-0.34, 0.7, 0, 0.1); pom(0.34, 0.7, 0, 0.1); pom(0, 0.06, 0.03, 0.12); pom(-0.2, 0.06, 0.02, 0.12); pom(0.2, 0.06, 0.02, 0.12);
      for (const s of [-1, 1]) { const q = gr(koerper, s * 0.3 * g, 1.1 * g, 0.1 * g); for (const k of [-1, 1]) { const o = add(kiste(0.1 * g, 0.075 * g, 0.03 * g, '#ff6fae', { rund: 0.02 * g }), k * 0.06 * g, 0, 0, q); o.rotation.z = k * 0.35; } add(kiste(0.035 * g, 0.045 * g, 0.04 * g, '#e0407f', { rund: 0.012 * g }), 0, 0, 0.004 * g, q); }
    }
    return { zeit(t, P, p) {
      const kz = p ? p.koerper[2] + p.kippen[2] + (a.rolle || 0) * PI / 180 : 0;
      for (const [q, dick, n] of wellen) { const P3 = q.attributes.position; for (let i = 0; i <= n; i++) { const x = (i / n - 0.5) * sb, y = 0.03 * g + sh * W + 0.018 * g * Math.sin(t * 5 + i * 0.55) + 0.012 * g * Math.sin(t * 8.3 - i * 0.9) - Math.tan(clamp(kz, -0.7, 0.7)) * x; const oben = Math.min(G.h - 0.03 * g, Math.max(0.03 * g, y)); P3.setXYZ(i * 2, x, oben, 0); P3.setXYZ(i * 2 + 1, x, dick ? Math.max(0.028 * g, oben - dick) : 0.028 * g, 0); } P3.needsUpdate = true; }
      blasen.forEach((o, i) => { const u = (t * (0.5 + 0.35 * rnd(i)) + rnd(i + 9)) % 1; o.position.x = (rnd(i + 3) - 0.5) * sb * 0.8 + 0.012 * g * Math.sin(t * 6 + i); o.position.y = 0.05 * g + sh * W * 0.92 * u; o.scale.setScalar((0.008 + 0.014 * rnd(i + 5)) * g); o.visible = W > 0.05; });
      fall.forEach((o, i) => { const u = (t * 1.5 + i / 8) % 1; o.position.set((rnd(i + 21) - 0.5) * 0.12 * g, -0.02 * g - u * u * 0.9 * g, (rnd(i + 33) - 0.5) * 0.04 * g); o.scale.set(1 - 0.4 * u, 1.5 + u, 1 - 0.4 * u); });
    } };
  },
});

// ---------------------------------------------------------------- Reissack (der Bösewicht)
ding('ding_reis', ['evil_rice'], 'Reissack als grinsender Bösewicht: Jutesack mit Aufdruck, oben offen, voller Reiskörner.', { farbe: F('#d9c39a', 'Sack'), text: { typ: 'text', max_laenge: 14, standard: 'RICE', beschreibung: 'Aufdruck' } }, {
  geometrie: (g) => ({ b: 0.92 * g, h: 1.12 * g, t: 0.6 * g, gb: 0.72 * g, gh: 0.56 * g, gy: 0.74 * g, gz: 0.305 * g, armY: 0.62 * g, armL: 0.5 * g, beinX: 0.2 * g }),
  baue({ THREE, g, G, a, add, eigen }) {
    const f = hex(a.farbe, '#d9c39a'), mat = eigen(f, { rau: 1 }), mat2 = material(hellig(f, -0.12), { rau: 1 });
    add(kiste(G.b, G.h * 0.94, G.t, '#fff', { rund: 0.16 * g, material: mat }), 0, G.h * 0.47, 0);
    for (const s of [-1, 1]) { const o = add(kiste(0.2 * g, 0.2 * g, 0.2 * g, '#fff', { rund: 0.07 * g, material: mat2 }), s * (G.b / 2 - 0.03 * g), G.h * 0.93, 0); o.rotation.z = s * 0.7; }
    const kr = torus(0.3 * g, 0.055 * g, '#fff', { material: mat2 }); kr.rotation.x = PI / 2; kr.scale.set(1.15, 0.75, 1); add(kr, 0, G.h * 0.95, 0);
    for (let i = 0; i < 46; i++) { const o = kugel(0.04 * g, '#fffdf2', { detail: 1, rau: 0.6, flach: false }); o.scale.set(1.5, 0.75, 0.75); o.rotation.set(rnd(i) * 3, rnd(i + 7) * 6, rnd(i + 3) * 3); const w = rnd(i + 11) * 6.28, r = 0.27 * Math.sqrt(rnd(i + 23)) * g; add(o, Math.cos(w) * r * 1.1, G.h * 0.96 + 0.07 * g * (1 - r / (0.3 * g)) + 0.02 * g * rnd(i + 31), Math.sin(w) * r * 0.7); }
    const tx = canvasTextur(`ding_reis|${a.text}`, 512, 200, (x, b, h) => { x.clearRect(0, 0, b, h); x.font = '400 170px "Lilita One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#b3261e'; x.fillText(a.text || 'RICE', b / 2, h / 2 + 8); });
    const o = add(new THREE.Mesh(new THREE.PlaneGeometry(0.6 * g, 0.235 * g), new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: 1 })), 0, 0.27 * g, G.t / 2 + 0.004 * g); o.receiveShadow = true;
  },
});

// ---------------------------------------------------------------- YOU: der Zuschauer als Riese
