// Kleidung und Frisur für Film 012 „Jack hält die Zeit an“ (auch sonst nutzbar), Körper „mensch“:
//   Frisur      „strubbel“      – strubbelige Stufenfrisur mit wilden Büscheln und einer großen Strähne vorn
//                                  (die Strähne wird beim Altern zuerst weiß: „graue Strähne“) – Jack
//               „zauselkranz“   – Glatze, zerzauste Büschel über den Ohren, ein Härchen obenauf – Uhrmacher
//   Accessoires „kapuzenpulli“  – Kapuze im Nacken, Kordeln, Bauchtasche, Bündchen; Farbe wie das Oberteil,
//                                  immer lange Ärmel (Jack gelb, Emma lila)
//               „mantel“        – langer offener Mantel mit Stehkragen, Revers, Knöpfen, Taschen (extra_farbe) – Uhrmacher
//               „uhrkette“      – goldene Uhrkette quer über die Weste
//               „spitzbart“     – kleiner spitzer Kinnbart (Haarfarbe)
//               „wattebart“     – weißer Watte-Bart zum Verkleiden (Emma spielt Opa)
//               „zopfgummis“    – zwei Haargummis oben an den Zöpfen (extra_farbe) – Emma
//   Motiv       „weste“         – Weste über weißem Hemd (Knopfleiste, Taschen) – mit „mantel“ + „uhrkette“
//
// Die Farbe des Kapuzenpullis setzt 012_alterung.js nach dem Bau (Teile mit userData.oberteil_ton).

import { registriereFrisur, registriereAccessoire, registriereMotiv } from '../registry.js';
import { kiste, kugel, zylinder, material, gruppe } from '../bau.js';
import { hex, hellig } from '../farben.js';
import { trapez, bartTextur } from './012_alterung.js';

const PI = Math.PI;
const oben = (k) => k.mitte + k.h / 2;

// ---------------------------------------------------------------- Frisur „strubbel“
// Büschel: [x (× Kopfbreite), y (über der Kopfoberkante, × Skala), z (× Kopftiefe), b, h, t, rx, ry, rz, Ton]
const BUESCHEL = [
  [-0.31, 0.06, 0.22, 0.17, 0.15, 0.17, -0.45, 0.3, 0.75, 0],
  [-0.1, 0.11, 0.27, 0.18, 0.17, 0.17, -0.75, -0.2, 0.25, 1],
  [0.13, 0.1, 0.25, 0.17, 0.16, 0.16, -0.6, 0.25, -0.4, 0],
  [0.32, 0.05, 0.11, 0.15, 0.14, 0.16, -0.25, 0, -0.85, 2],
  [-0.34, 0.04, -0.12, 0.15, 0.14, 0.17, 0.3, 0, 0.8, 2],
  [-0.12, 0.11, 0.0, 0.18, 0.17, 0.18, 0.15, 0.5, 0.35, 0],
  [0.13, 0.12, -0.05, 0.17, 0.18, 0.17, 0.35, -0.4, -0.3, 1],
  [0.0, 0.08, -0.28, 0.19, 0.14, 0.15, 0.75, 0, 0.1, 0],
  [0.28, 0.06, -0.24, 0.14, 0.13, 0.14, 0.6, 0.3, -0.6, 2],
];
// Stirnfransen: [x (× Kopfbreite), y (unter der Kopfoberkante, × Skala), b, h, t, rx, rz, Ton]
const FRANSEN = [
  [-0.03, -0.045, 0.1, 0.15, 0.08, 0.28, -0.2, 1],
  [0.12, -0.04, 0.1, 0.14, 0.08, 0.24, 0.34, 0],
  [0.27, -0.03, 0.09, 0.13, 0.08, 0.2, -0.38, 2],
];

registriereFrisur({
  name: 'strubbel', aliase: ['wuschelkopf', 'strubbelkopf'],
  beschreibung: 'Strubbelige Stufenfrisur: wilde Büschel oben, fransige Stirnsträhnen in alle Richtungen und eine große Strähne vorn, die beim Altern zuerst weiß wird – Jack.',
  baue: (c, o) => {
    const k = o.kopf, f = o.farbe, kk = k.h / 0.52, ob = oben(k);
    const mats = [material(f, { rau: 0.7 }), material(hellig(f, 0.13), { rau: 0.7 }), material(hellig(f, -0.12), { rau: 0.7 })];
    const teile = [];
    const stueck = (b, h, t, ton, rund = 0.035) => kiste(b, h, t, f, { rund: Math.min(rund * kk, b / 2 - 0.001, h / 2 - 0.001, t / 2 - 0.001), material: mats[ton] });
    // Kappe, Hinterkopf, Seiten
    const kappe = stueck(k.b + 0.05 * kk, 0.14 * kk, k.t + 0.05 * kk, 0, 0.05); kappe.position.set(0, ob + 0.035 * kk, -0.005); teile.push(kappe);
    const hinten = stueck(k.b + 0.05 * kk, k.h * 0.62, 0.1 * kk, 0, 0.04); hinten.position.set(0, ob - k.h * 0.31 + 0.02, -k.t / 2 - 0.015 * kk); teile.push(hinten);
    for (const [x, rz, ton] of [[-0.14, 0.28, 2], [0, -0.1, 0], [0.14, -0.3, 1]]) {
      const n = stueck(0.13 * kk, 0.11 * kk, 0.075 * kk, ton); n.position.set(x * kk, ob - k.h * 0.6, -k.t / 2 - 0.035 * kk); n.rotation.set(-0.35, 0, rz); teile.push(n);
    }
    for (const sg of [-1, 1]) {
      const sd = stueck(0.07 * kk, k.h * 0.44, k.t * 0.62, 0, 0.025); sd.position.set(sg * (k.b / 2 + 0.014 * kk), ob - k.h * 0.22 + 0.01, -k.t * 0.19 - 0.01); teile.push(sd);
      const fl = stueck(0.06 * kk, 0.11 * kk, 0.1 * kk, 2, 0.025); fl.position.set(sg * (k.b / 2 + 0.02 * kk), ob - k.h * 0.43, k.t * 0.06); fl.rotation.z = sg * 0.32; teile.push(fl);
    }
    // wilde Büschel oben
    for (const [x, y, z, b, h, t, rx, ry, rz, ton] of BUESCHEL) {
      const q = stueck(b * kk, h * kk, t * kk, ton); q.position.set(x * k.b, ob + y * kk, z * k.t); q.rotation.set(rx, ry, rz); teile.push(q);
    }
    // Stirnfransen in verschiedene Richtungen
    for (const [x, y, b, h, t, rx, rz, ton] of FRANSEN) {
      const q = stueck(b * kk, h * kk, t * kk, ton, 0.03); q.position.set(x * k.b, ob + y * kk, k.t / 2 + 0.008 * kk); q.rotation.set(rx, 0, rz); teile.push(q);
    }
    // die große Strähne vorn (Figur-rechts, im Bild links) – wird beim Altern zuerst weiß
    const st = stueck(0.12 * kk, 0.2 * kk, 0.085 * kk, 1, 0.035); st.position.set(-0.2 * k.b, ob - 0.065 * kk, k.t / 2 + 0.014 * kk); st.rotation.set(0.24, 0, -0.5);
    st.userData.straehne = true; teile.push(st);
    const st2 = stueck(0.08 * kk, 0.11 * kk, 0.07 * kk, 1, 0.025); st2.position.set(-0.3 * k.b, ob - 0.15 * kk, k.t / 2 + 0.004 * kk); st2.rotation.set(0.2, 0, -0.15);
    st2.userData.straehne = true; teile.push(st2);
    return gruppe(teile);
  },
});

// ---------------------------------------------------------------- Frisur „zauselkranz“ (Uhrmacher)
// Büschel: [Seite (±1 = links/rechts, 0 = hinten), x/z-Versatz, y unter der Kopfoberkante (× Skala), b, h, t, rx, rz]
const ZAUSEL = [
  [1, 0.0, 0.16, 0.13, 0.12, 0.14, 0.1, -0.75], [1, -0.12, 0.21, 0.12, 0.11, 0.13, -0.3, -1.05], [1, 0.1, 0.24, 0.1, 0.1, 0.11, 0.35, -0.5],
  [-1, 0.0, 0.16, 0.13, 0.12, 0.14, 0.1, 0.75], [-1, -0.12, 0.21, 0.12, 0.11, 0.13, -0.3, 1.05], [-1, 0.1, 0.24, 0.1, 0.1, 0.11, 0.35, 0.5],
  [0, -0.12, 0.2, 0.13, 0.12, 0.12, -0.7, 0.3], [0, 0.12, 0.22, 0.12, 0.11, 0.12, -0.8, -0.35],
];
registriereFrisur({
  name: 'zauselkranz', aliase: ['professor', 'zausel'],
  beschreibung: 'Glatze oben, darunter ein Kranz aus zerzausten Büscheln, die über den Ohren abstehen, und ein einzelnes Härchen obenauf – Uhrmacher, Erfinder, Professor.',
  baue: (c, o) => {
    const k = o.kopf, f = o.farbe, kk = k.h / 0.52, ob = oben(k);
    const mats = [material(f, { rau: 0.8 }), material(hellig(f, -0.1), { rau: 0.8 })];
    const teile = [];
    const stueck = (b, h, t, ton = 0, rund = 0.035) => kiste(b, h, t, f, { rund: Math.min(rund * kk, b / 2 - 0.001, h / 2 - 0.001, t / 2 - 0.001), material: mats[ton] });
    const hinten = stueck(k.b + 0.04 * kk, k.h * 0.42, 0.09 * kk, 0, 0.04); hinten.position.set(0, ob - k.h * 0.31, -k.t / 2 - 0.01 * kk); teile.push(hinten);
    for (const sg of [-1, 1]) {
      const sd = stueck(0.08 * kk, k.h * 0.3, k.t * 0.6, 0, 0.03); sd.position.set(sg * (k.b / 2 + 0.016 * kk), ob - k.h * 0.36, -k.t * 0.17); teile.push(sd);
    }
    for (const [sg, v, y, b, h, t, rx, rz] of ZAUSEL) {
      const q = stueck(b * kk, h * kk, t * kk, sg === 0 ? 1 : 0);
      if (sg === 0) q.position.set(v * k.b * 1.6, ob - y * kk, -k.t / 2 - 0.05 * kk);
      else q.position.set(sg * (k.b / 2 + 0.06 * kk), ob - y * kk, -0.05 * kk + v * k.t);
      q.rotation.set(rx, 0, rz); teile.push(q);
    }
    // ein einzelnes Härchen auf der Glatze
    const h1 = stueck(0.028 * kk, 0.1 * kk, 0.028 * kk, 0, 0.012); h1.position.set(0.02 * kk, ob + 0.045 * kk, 0.02 * kk); h1.rotation.z = -0.35; teile.push(h1);
    const h2 = stueck(0.026 * kk, 0.06 * kk, 0.026 * kk, 0, 0.012); h2.position.set(-0.012 * kk, ob + 0.11 * kk, 0.02 * kk); h2.rotation.z = 0.7; teile.push(h2);
    return gruppe(teile);
  },
});

// ---------------------------------------------------------------- Kapuzenpulli
registriereAccessoire({
  name: 'kapuzenpulli', aliase: ['hoodie'], ort: 'koerper',
  beschreibung: 'Kapuzenpulli: Kapuze im Nacken, weiße Kordeln, Bauchtasche und Bündchen – immer mit langen Ärmeln, in der Farbe des Oberteils.',
  baue: (c, o) => {
    const m = o.masse, s = m.skala, T = m.torso, f = o.farbe;
    const ton = (mesh, t) => { mesh.userData.oberteil_ton = t; return mesh; };
    const teile = [];
    // Kapuze liegt hinten auf den Schultern
    const kap = ton(kiste(T.b * 0.66, 0.28 * s, 0.15 * s, f, { rund: 0.065 * s, rau: 0.8 }), 0);
    kap.position.set(0, T.h - 0.08 * s, -T.t / 2 - 0.06 * s); kap.rotation.x = -0.2; teile.push(kap);
    const rand = ton(kiste(T.b * 0.72, 0.07 * s, 0.07 * s, f, { rund: 0.03 * s, rau: 0.8 }), -0.12);
    rand.position.set(0, T.h + 0.035 * s, -T.t / 2 + 0.01 * s); teile.push(rand);
    // Kapuzenrand vorn: V am Hals
    for (const sg of [-1, 1]) {
      const b = ton(kiste(0.08 * s, 0.22 * s, 0.04 * s, f, { rund: 0.018 * s, rau: 0.8 }), -0.12);
      b.position.set(sg * 0.085 * s, T.h - 0.075 * s, T.t / 2 + 0.012 * s); b.rotation.z = sg * 0.6; teile.push(b);
    }
    // Kordeln mit Metallspitzen
    for (const sg of [-1, 1]) {
      const k1 = kiste(0.026 * s, 0.21 * s, 0.024 * s, '#f4f2ec', { rund: 0.009 * s, rau: 0.6 });
      k1.position.set(sg * 0.05 * s, T.h - 0.21 * s, T.t / 2 + 0.034 * s); k1.rotation.z = sg * -0.05; teile.push(k1);
      const sp = kiste(0.032 * s, 0.045 * s, 0.03 * s, '#c9ccd1', { rund: 0.009 * s, rau: 0.35, metall: 0.5 });
      sp.position.set(sg * 0.055 * s, T.h - 0.33 * s, T.t / 2 + 0.034 * s); teile.push(sp);
    }
    // Bauchtasche mit zwei Eingriffen
    const tasche = ton(kiste(T.b * 0.62, T.h * 0.25, 0.024 * s, f, { rund: 0.012 * s, rau: 0.8 }), -0.04);
    tasche.position.set(0, T.h * 0.2, T.t / 2 + 0.012 * s); teile.push(tasche);
    for (const sg of [-1, 1]) {
      const e = ton(kiste(0.026 * s, T.h * 0.2, 0.028 * s, f, { rau: 0.8 }), -0.28);
      e.position.set(sg * T.b * 0.27, T.h * 0.2, T.t / 2 + 0.016 * s); e.rotation.z = sg * 0.35; teile.push(e);
    }
    // Bündchen unten (deckt den Gürtel) und an den Ärmeln
    const bund = ton(kiste(T.b + 0.018 * s, 0.085 * s, T.t + 0.018 * s, f, { rund: 0.02 * s, rau: 0.85 }), -0.1);
    bund.position.y = 0.04 * s; teile.push(bund);
    const aL = m.arm.l - 0.13 * s;
    for (const wo of ['arm_r', 'arm_l']) {
      const b = ton(kiste(m.arm.b + 0.022 * s, 0.075 * s, m.arm.t + 0.022 * s, f, { rund: 0.02 * s, rau: 0.85 }), -0.1);
      b.position.y = -aL + 0.035 * s; b.userData.anheften = wo; teile.push(b);
    }
    return gruppe(teile);
  },
});

// ---------------------------------------------------------------- Mantel (Uhrmacher)
registriereAccessoire({
  name: 'mantel', aliase: ['gehrock', 'langer_mantel'], ort: 'koerper',
  beschreibung: 'Langer, offener Mantel bis über die Knie mit hohem Stehkragen, Revers, Messingknöpfen und Taschen – schwingt beim Gehen (Farbe: extra_farbe, z. B. "braun").',
  baue: (c, o) => {
    const THREE = c.THREE;
    const m = o.masse, s = m.skala, T = m.torso, f = o.farbe;
    const mat = material(f, { rau: 0.85 }), matD = material(hellig(f, -0.2), { rau: 0.85 });
    const messing = material('#d9a53a', { rau: 0.3, metall: 0.6, leuchten: 0.08 });
    const spalt = 0.075 * s;
    const breite = T.b / 2 + 0.014 * s - spalt;
    const tiefe = T.t + 0.036 * s;
    const teile = [];
    for (const sg of [-1, 1]) {
      const p = kiste(breite, T.h + 0.018 * s, tiefe, f, { rund: 0.02 * s, material: mat });
      p.position.set(sg * (spalt + breite / 2), T.h / 2, 0); teile.push(p);
      const rv = kiste(0.12 * s, 0.32 * s, 0.03 * s, f, { rund: 0.012 * s, material: matD });
      rv.position.set(sg * (spalt + 0.045 * s), T.h - 0.17 * s, tiefe / 2 + 0.01 * s); rv.rotation.z = sg * 0.3; teile.push(rv);
      // Ärmel (etwas weiter, mit dunklem Aufschlag)
      const L = m.arm.l - 0.07 * s;
      const ae = kiste(m.arm.b + 0.03 * s, L, m.arm.t + 0.03 * s, f, { rund: 0.035 * s, material: mat }); ae.position.set(0, 0.06 * s - L / 2, 0);
      const auf = kiste(m.arm.b + 0.046 * s, 0.075 * s, m.arm.t + 0.046 * s, f, { rund: 0.02 * s, material: matD }); auf.position.set(0, 0.06 * s - L + 0.04 * s, 0);
      const ag = new THREE.Group(); ag.add(ae, auf); ag.userData.anheften = sg < 0 ? 'arm_r' : 'arm_l'; teile.push(ag);
      // Schöße bis über die Knie (schwingen mit den Beinen) mit Pattentasche
      const h = 0.8 * m.bein.l;
      const bahn = trapez(breite + 0.014 * s, tiefe + 0.008 * s, (breite + 0.014 * s) * 1.15, (tiefe + 0.008 * s) * 1.22, h, mat);
      bahn.position.set(sg * (spalt + breite / 2), 0.02 * s - h / 2, 0);
      const pt = kiste(breite * 0.6, 0.065 * s, 0.03 * s, f, { rund: 0.01 * s, material: matD });
      pt.position.set(sg * (spalt + breite / 2), -h * 0.3, (tiefe + 0.008 * s) * 0.55 + 0.012 * s);
      const bg = new THREE.Group(); bg.add(bahn, pt); bg.userData.anheften = 'becken'; bg.userData.rock = true; teile.push(bg);
    }
    // Rücken und hinterer Schoß (Mitte)
    const ruecken = kiste(2 * spalt + 0.02 * s, T.h + 0.018 * s, 0.03 * s, f, { material: mat }); ruecken.position.set(0, T.h / 2, -T.t / 2 - 0.016 * s); teile.push(ruecken);
    const hs = 0.8 * m.bein.l;
    const hinten = trapez(2 * spalt + 0.03 * s, 0.035 * s, (2 * spalt + 0.03 * s) * 1.3, 0.04 * s, hs, mat);
    hinten.position.set(0, 0.02 * s - hs / 2, -tiefe / 2 - 0.004 * s);
    const hg = new THREE.Group(); hg.add(hinten); hg.userData.anheften = 'becken'; hg.userData.rock = true; teile.push(hg);
    // hoher Stehkragen (geheimnisvoll)
    const kragen = kiste(T.b * 0.72, 0.17 * s, 0.05 * s, f, { rund: 0.02 * s, material: matD }); kragen.position.set(0, T.h + 0.05 * s, -T.t / 2 + 0.02 * s); kragen.rotation.x = -0.12; teile.push(kragen);
    for (const sg of [-1, 1]) {
      const sk = kiste(0.05 * s, 0.15 * s, T.t * 0.62, f, { rund: 0.018 * s, material: matD }); sk.position.set(sg * T.b * 0.34, T.h + 0.04 * s, -0.03 * s); sk.rotation.z = sg * -0.08; teile.push(sk);
    }
    // Messingknöpfe an der Kante (Figur-links)
    for (let i = 0; i < 3; i++) {
      const kn = kugel(0.024 * s, '#d9a53a', { material: messing, detail: 1 });
      kn.position.set(spalt + 0.035 * s, T.h * (0.18 + 0.19 * i), tiefe / 2 + 0.012 * s); teile.push(kn);
    }
    return gruppe(teile);
  },
});

// ---------------------------------------------------------------- Uhrkette
registriereAccessoire({
  name: 'uhrkette', aliase: ['taschenuhrkette'], ort: 'koerper',
  beschreibung: 'Goldene Uhrkette quer über die Weste bis in die Westentasche (passt zu „mantel“ und Motiv „weste“).',
  baue: (c, o) => {
    const THREE = c.THREE;
    const m = o.masse, s = m.skala, T = m.torso;
    const gold = material('#e8b53a', { rau: 0.25, metall: 0.75, leuchten: 0.15 });
    const z = T.t / 2 + 0.014 * s;
    const kurve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.065 * s, T.h * 0.6, z), new THREE.Vector3(0.0, T.h * 0.36, z + 0.016 * s), new THREE.Vector3(0.12 * s, T.h * 0.5, z));
    const kette = new THREE.Mesh(new THREE.TubeGeometry(kurve, 24, 0.009 * s, 6, false), gold);
    kette.castShadow = true;
    const knopf = kugel(0.017 * s, '#e8b53a', { material: gold, detail: 1 }); knopf.position.set(-0.065 * s, T.h * 0.6, z);
    const uhr = zylinder(0.04 * s, 0.04 * s, 0.02 * s, '#e8b53a', { material: gold, segmente: 16 }); uhr.rotation.x = PI / 2; uhr.position.set(0.13 * s, T.h * 0.47, z);
    return gruppe(kette, knopf, uhr);
  },
});

// ---------------------------------------------------------------- Bärte
registriereAccessoire({
  name: 'spitzbart', aliase: ['ziegenbart'], ort: 'kopf',
  beschreibung: 'Kleiner, spitzer Kinnbart in Haarfarbe – Uhrmacher, Zauberer, feiner Herr.',
  baue: (c, o) => {
    const k = o.kopf, kk = k.h / 0.52, f = o.haarfarbe || '#8c8f96';
    const mat = material(f, { rau: 0.95, map: bartTextur() });
    const h = 0.19 * kk;
    const tip = trapez(k.b * 0.32, 0.12 * kk, k.b * 0.08, 0.06 * kk, h, mat);
    tip.position.set(0, k.mitte - 0.4 * k.h - h / 2 + 0.03 * kk, k.t / 2 - 0.025 * kk);
    tip.userData.haar = true;
    return gruppe(tip);
  },
});

registriereAccessoire({
  name: 'wattebart', aliase: ['spielbart', 'verkleidungsbart'], ort: 'kopf',
  beschreibung: 'Flauschiger weißer Watte-Bart zum Verkleiden, mit Gummiband über die Ohren (Kind spielt Opa).',
  baue: (c, o) => {
    const k = o.kopf, kk = k.h / 0.52;
    const W = material('#fbfaf6', { rau: 1 });
    const y0 = k.mitte - 0.33 * k.h, z0 = k.t / 2 + 0.03 * kk;
    const teile = [];
    for (const [x, y, r] of [[0, 0, 0.1], [-0.12, 0.02, 0.085], [0.12, 0.02, 0.085], [-0.065, -0.1, 0.09], [0.065, -0.1, 0.09], [0, -0.19, 0.075], [-0.18, -0.04, 0.065], [0.18, -0.04, 0.065], [0, -0.27, 0.05]]) {
      const q = kugel(r * kk, '#fbfaf6', { material: W, detail: 1 }); q.position.set(x * kk, y0 + y * kk, z0 - r * 0.3 * kk); teile.push(q);
    }
    for (const sg of [-1, 1]) {
      const g = kiste(0.014 * kk, 0.014 * kk, k.t * 0.7, '#e3ddd0', { rau: 0.8 }); g.position.set(sg * (k.b / 2 + 0.008), y0 + 0.11 * kk, 0.02 * kk); g.rotation.x = 0.35; teile.push(g);
    }
    return gruppe(teile);
  },
});

registriereAccessoire({
  name: 'zopfgummis', aliase: ['haargummis'], ort: 'kopf',
  beschreibung: 'Zwei bunte Haargummis mit Kugel oben an den Zöpfen (für Frisur „zoepfe“; Farbe: extra_farbe).',
  baue: (c, o) => {
    const k = o.kopf;
    const teile = [];
    for (const sg of [-1, 1]) {
      const g = zylinder(0.062, 0.062, 0.045, o.farbe, { segmente: 14, rau: 0.5 });
      g.position.set(sg * (k.b / 2 + 0.065), k.mitte + 0.105, -0.04); g.rotation.z = -sg * 0.25; teile.push(g);
      const kg = kugel(0.045, hellig(o.farbe, 0.15), { detail: 1, rau: 0.4 });
      kg.position.set(sg * (k.b / 2 + 0.07), k.mitte + 0.13, 0.01); teile.push(kg);
    }
    return gruppe(teile);
  },
});

// ---------------------------------------------------------------- Motiv „weste“
registriereMotiv({
  name: 'weste',
  beschreibung: 'Weste über einem Hemd: Hemdkragen oben, Knopfleiste mit vier Knöpfen und zwei Westentaschen (Weste = Farbe des Oberteils, Hemd = motivfarbe, Standard weiß).',
  zeichne: (x, b, h, farbe, a) => {
    const weste = hex(a && a.oberteil, '#3f5a3a');
    const dunkel = hellig(weste, -0.35);
    // Hemd im V-Ausschnitt mit Kragenspitzen
    x.fillStyle = farbe;
    x.beginPath(); x.moveTo(b * 0.33, 0); x.lineTo(b * 0.67, 0); x.lineTo(b * 0.5, h * 0.4); x.closePath(); x.fill();
    x.fillStyle = hellig(farbe, -0.1);
    for (const sg of [-1, 1]) { x.beginPath(); x.moveTo(b * 0.5, h * 0.02); x.lineTo(b * (0.5 + sg * 0.17), 0); x.lineTo(b * (0.5 + sg * 0.1), h * 0.14); x.closePath(); x.fill(); }
    // Westenkanten
    x.strokeStyle = dunkel; x.lineWidth = 7; x.lineJoin = 'round';
    x.beginPath(); x.moveTo(b * 0.33, 0); x.lineTo(b * 0.5, h * 0.4); x.lineTo(b * 0.67, 0); x.stroke();
    x.beginPath(); x.moveTo(b * 0.5, h * 0.4); x.lineTo(b * 0.5, h); x.stroke();
    // Knöpfe
    x.fillStyle = '#d9a53a'; x.strokeStyle = '#8a5a1a'; x.lineWidth = 3;
    for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(b * 0.5 + 16, h * (0.47 + i * 0.13), 11, 0, 2 * PI); x.fill(); x.stroke(); }
    // Westentaschen
    x.fillStyle = dunkel;
    x.fillRect(b * 0.14, h * 0.6, b * 0.2, 9); x.fillRect(b * 0.66, h * 0.6, b * 0.2, 9);
  },
});
