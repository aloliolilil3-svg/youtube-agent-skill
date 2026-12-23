// Film 085 (Teich-Monster/Kappa): Wasserschalen für den Kopf (voll, leer, klein, mit Deckel), Panzer, Sumo-Gürtel und
// eine Kappe, die verdächtig hoch sitzt. Das Wasser kippt starr mit der Schale mit („kein Tropfen läuft aus“).
// schale() und deckel() nutzt auch requisiten/085_sumo.js.
import { registriereAccessoire } from '../registry.js';
import { kiste, zylinder, material, gruppe, torus, canvasTextur } from '../bau.js';
import { hellig } from '../farben.js';

const oben = (k) => k.mitte + k.h / 2;
const WELLE = '#2f6fdb', PORZELLAN = '#fbf7ee', WASSER = '#39a7ea';

function wellenTextur(rand) {
  return canvasTextur(`085|schale|${rand}`, 1024, 128, (x, b, h) => {
    x.fillStyle = PORZELLAN; x.fillRect(0, 0, b, h);
    x.strokeStyle = rand; x.lineWidth = 26; x.lineCap = 'round';
    x.beginPath();
    for (let i = 0; i <= 200; i++) { const X = (i / 200) * b; const Y = h * 0.52 + Math.sin((i / 200) * Math.PI * 2 * 9) * h * 0.2; if (i) x.lineTo(X, Y); else x.moveTo(X, Y); }
    x.stroke();
  });
}
/** Schale mit Außenradius R und Höhe H; voll = Wasserscheibe (starr: kippt mit → „nichts läuft aus“). */
export function schale(THREE, R, H, o = {}) {
  const g = new THREE.Group();
  const p = [[0, 0], [R * 0.5, 0], [R * 0.62, H * 0.08], [R * 0.9, H * 0.5], [R, H]].map(([x, y]) => new THREE.Vector2(x, y));
  const aussen = new THREE.Mesh(new THREE.LatheGeometry(p, 40), material('#ffffff', { map: wellenTextur(o.welle || WELLE), rau: 0.25, seite: 'beide' }));
  aussen.castShadow = aussen.receiveShadow = true; g.add(aussen);
  const rand = torus(R, Math.max(0.012, R * 0.06), o.welle || WELLE, { rau: 0.25 }); rand.rotation.x = Math.PI / 2; rand.position.y = H; g.add(rand);
  if (o.voll !== false) {
    const w = zylinder(R * 0.95, R * 0.9, H * 0.12, WASSER, { segmente: 40, rau: 0.08, leuchten: 0.35, leucht_farbe: '#49c3ff' }); w.position.y = H * 0.86; g.add(w);
    for (const [r, d] of [[0.62, 0.014], [0.32, 0.012]]) { const t = torus(R * r, R * d * 1.6, '#e9fbff', { rau: 0.2, leuchten: 0.5 }); t.rotation.x = Math.PI / 2; t.position.y = H * 0.925; t.castShadow = false; g.add(t); }
    const glanz = zylinder(R * 0.13, R * 0.13, H * 0.03, '#ffffff', { segmente: 14, leuchten: 0.9 }); glanz.position.set(-R * 0.45, H * 0.935, R * 0.35); glanz.castShadow = false; g.add(glanz);
  } else {
    const b = zylinder(R * 0.6, R * 0.6, H * 0.03, '#e8e2d3', { segmente: 30, rau: 0.4 }); b.position.y = H * 0.12; g.add(b);
  }
  return g;
}
const acc = (d) => registriereAccessoire(d);
const setz = (o, teil) => { teil.position.y = oben(o.kopf) - 0.01; return teil; };

acc({ name: 'kopfschale', ort: 'kopf', beschreibung: 'große Wasserschale mit blauem Wellenrand auf dem Kopf, randvoll; das Wasser kippt mit und läuft nie aus', baue: (c, o) => setz(o, schale(c.THREE, 0.31 * c.skala, 0.19 * c.skala)) });
acc({ name: 'kopfschale_leer', ort: 'kopf', beschreibung: 'dieselbe große Schale, aber leer', baue: (c, o) => setz(o, schale(c.THREE, 0.31 * c.skala, 0.19 * c.skala, { voll: false })) });
acc({ name: 'kopfschale_klein', ort: 'kopf', beschreibung: 'kleine Wasserschale mit blauem Wellenrand auf dem Kopf (Kind, Erwachsene), voll', baue: (c, o) => { const s = setz(o, schale(c.THREE, 0.235 * c.skala, 0.15 * c.skala)); s.position.y += 0.075 * c.skala; return s; } });
acc({ name: 'becher_kopf', ort: 'kopf', beschreibung: 'Becher Wasser auf dem Kopf (Farbe: extra_farbe)', baue: (c, o) => {
  const kk = c.skala; const b = zylinder(0.13 * kk, 0.1 * kk, 0.2 * kk, o.farbe, { segmente: 24, rau: 0.4 }); b.position.y = 0.1 * kk;
  const w = zylinder(0.115 * kk, 0.115 * kk, 0.02 * kk, WASSER, { segmente: 24, leuchten: 0.35 }); w.position.y = 0.195 * kk;
  const g = setz(o, gruppe(b, w)); g.position.y += 0.09 * kk; return g;
} });
export function deckel(THREE, R, arm, kk) {
  const g = new THREE.Group();
  const d = zylinder(R * 1.08, R * 1.1, 0.055 * kk, '#b07a45', { segmente: 40, rau: 0.7 }); g.add(d);
  const r = torus(R * 1.07, 0.018 * kk, '#7d5229', { rau: 0.7 }); r.rotation.x = Math.PI / 2; g.add(r);
  const k = zylinder(0.05 * kk, 0.035 * kk, 0.07 * kk, '#7d5229', { segmente: 16, rau: 0.6 }); k.position.y = 0.06 * kk; g.add(k);
  const L = arm - R * 0.95;
  const s = kiste(L, 0.05 * kk, 0.09 * kk, '#7d5229', { rund: 0.02 * kk, rau: 0.7 }); s.position.set(-(R * 0.95 + L / 2), -0.01 * kk, 0); g.add(s);
  return g;
}
acc({ name: 'kopfschale_deckel', ort: 'kopf', beschreibung: 'große Wasserschale mit Holzdeckel; der Stiel reicht zur rechten Hand (Geste deckel_halten)', baue: (c, o) => {
  const kk = c.skala, R = 0.31 * kk, H = 0.19 * kk;
  const d = deckel(c.THREE, R, o.masse.arm.x + 0.04 * kk, kk); d.position.y = H + 0.03 * kk;
  return setz(o, gruppe(schale(c.THREE, R, H), d));
} });

acc({ name: 'kappa_panzer', ort: 'koerper', beschreibung: 'eckiger, moosgrüner Panzer auf dem Rücken', baue: (c, o) => {
  const m = o.masse, s = m.skala, f = '#6b7a3a';
  const teile = [];
  const rand = kiste(m.torso.b * 1.16, m.torso.h * 1.02, 0.12 * s, '#c9b277', { rund: 0.05 * s, rau: 0.9 }); rand.position.set(0, m.torso.h * 0.52, -m.torso.t / 2 - 0.05 * s); teile.push(rand);
  const kern = kiste(m.torso.b * 1.04, m.torso.h * 0.92, 0.2 * s, f, { rund: 0.07 * s, rau: 0.95 }); kern.position.set(0, m.torso.h * 0.52, -m.torso.t / 2 - 0.17 * s); teile.push(kern);
  for (let i = 0; i < 3; i++) for (const sx of [-1, 1]) { const p = kiste(m.torso.b * 0.42, m.torso.h * 0.24, 0.06 * s, i === 1 ? '#8a9a48' : '#7c8b40', { rund: 0.025 * s, rau: 0.95 }); p.position.set(sx * m.torso.b * 0.25, m.torso.h * (0.22 + i * 0.29), -m.torso.t / 2 - 0.29 * s); teile.push(p); }
  return gruppe(teile);
} });
acc({ name: 'mawashi', ort: 'koerper', beschreibung: 'roter Sumo-Gürtel (Mawashi) mit kurzem Schurz vorn und Knoten hinten', baue: (c, o) => {
  const m = o.masse, s = m.skala, F = '#d8352f';
  const g = new c.THREE.Group(); g.userData.anheften = 'becken';
  const b = kiste(m.torso.b + 0.05 * s, 0.17 * s, m.torso.t + 0.06 * s, F, { rund: 0.03 * s, rau: 0.8 }); b.position.y = 0.05 * s; g.add(b);
  const v = kiste(0.24 * s, 0.26 * s, 0.03 * s, hellig(F, -0.1), { rund: 0.01 * s, rau: 0.8 }); v.position.set(0, -0.1 * s, m.torso.t / 2 + 0.05 * s); g.add(v);
  const k = kiste(0.2 * s, 0.14 * s, 0.1 * s, hellig(F, -0.12), { rund: 0.03 * s, rau: 0.8 }); k.position.set(0, 0.06 * s, -m.torso.t / 2 - 0.09 * s); g.add(k);
  return g;
} });

acc({ name: 'kappe_hoch', ort: 'kopf', beschreibung: 'Baseballkappe, die verdächtig hoch sitzt – als wäre etwas darunter versteckt', baue: (c, o) => {
  const k = o.kopf, kk = c.skala;
  const m = kiste(k.b + 0.05, 0.25 * kk, k.t + 0.05, o.farbe, { rund: 0.07 * kk, rau: 0.8 }); m.position.set(0, oben(k) + 0.075 * kk, 0);
  const sch = kiste(k.b * 0.85, 0.028, 0.21, hellig(o.farbe, -0.15), { rund: 0.01 }); sch.position.set(0, oben(k) - 0.02, k.t / 2 + 0.1);
  const kn = zylinder(0.03 * kk, 0.03 * kk, 0.025 * kk, hellig(o.farbe, -0.15), { segmente: 12 }); kn.position.set(0, oben(k) + 0.21 * kk, 0);
  return gruppe(m, sch, kn);
} });
