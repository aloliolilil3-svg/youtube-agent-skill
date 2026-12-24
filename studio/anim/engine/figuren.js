// Klötzchen-Menschen: Körper mit Gelenken (Becken, Oberkörper, Kopf, Arme, Beine), Gesicht als
// Canvas-Ebene, Frisuren, Accessoires, Motive auf dem Oberteil, Symbole über dem Kopf.
// Registriert den Körper „mensch“ – weitere Körper (Tiere …) kann engine/figuren-extra/*.js
// mit registriereKoerper() anmelden (gleiche Schnittstelle, siehe DREHBUCH.md, Abschnitt „Für Entwickler“).

import * as THREE from 'three';
import { registriereKoerper, registriereFrisur, registriereAccessoire, registriereMotiv, hole } from './registry.js';
import { menschMasse } from './masse.js';
import { kiste, kugel, zylinder, material, gruppe, canvasTextur, torus } from './bau.js';
import { hex, hellig } from './farben.js';
import { zeichneGesicht, gesichtsSchluessel, quantisiereGesicht, braueFarbe } from './gesicht.js';
import { hash32, zufall } from './zeit.js';

// ---------------------------------------------------------------- Körper „mensch“
const MENSCH_PARAMETER = {
  alter: { typ: 'wahl', werte: ['erwachsen', 'teen', 'kind'], standard: 'erwachsen', beschreibung: 'Körpergröße/Proportionen (Kind ≈ 1.4 m, Erwachsen ≈ 1.95 m)' },
  groesse: { typ: 'zahl', min: 0.5, max: 1.6, standard: 1, beschreibung: 'Skalierung (1 = normal)' },
  haut: { typ: 'farbe', haut: true, standard: 'hell', beschreibung: 'Hautfarbe: hell, mittel, gebraeunt, dunkel, sehr_dunkel, gelb oder #rrggbb' },
  haare: { typ: 'name', art: 'frisuren', standard: 'kurz' },
  haarfarbe: { typ: 'farbe', standard: 'dunkelbraun' },
  oberteil: { typ: 'farbe', standard: 'blau', beschreibung: 'Farbe von Shirt/Pulli' },
  aermel: { typ: 'wahl', werte: ['kurz', 'lang'], standard: 'kurz' },
  motiv: { typ: 'name', art: 'motive', standard: 'keins', beschreibung: 'Aufdruck vorne auf dem Oberteil' },
  motivfarbe: { typ: 'farbe', standard: 'weiss' },
  motiv_text: { typ: 'text', max_laenge: 3, beschreibung: 'Buchstaben für Motiv „buchstabe“, z. B. "M"' },
  hose: { typ: 'farbe', standard: 'dunkelblau' },
  schuhe: { typ: 'farbe', standard: 'weiss' },
  augenfarbe: { typ: 'farbe', standard: '#2b1d14', beschreibung: 'Farbe von Augen und Mund-Linien' },
  extras: { typ: 'liste', element: { typ: 'name', art: 'accessoires' }, beschreibung: 'Accessoires, z. B. ["brille","kappe"]' },
  extra_farbe: { typ: 'farbe', standard: 'rot', beschreibung: 'Farbe der Accessoires (Mütze, Kappe, Schleife …)' },
};

registriereKoerper({
  name: 'mensch',
  beschreibung: 'Klötzchen-Mensch mit Kopf, Oberkörper, Armen und Beinen (ohne Knie/Ellbogen).',
  parameter: MENSCH_PARAMETER,
  masse: (a) => menschMasse(a),
  baue: (ctx, a) => baueMensch(ctx, a),
});

const GESICHT_GROESSE = 512;

function baueMensch(ctx, a) {
  const m = a._masse || menschMasse(a);   // _masse: eigene Maße eines abgeleiteten Körpers (z. B. „pfeifer“)
  const seed = hash32(`${ctx.seed}|${ctx.id}`);
  const haut = hex(a.haut, '#f6d2b0');
  const hautMat = material(haut, { rau: 0.6 });
  const kopfMat = material(haut, { rau: 0.6, eigen: true });
  const shirt = hex(a.oberteil, '#2f6fdb');
  const hose = hex(a.hose, '#22357a');
  const schuhe = hex(a.schuhe, '#f7f7f2');
  const r = 0.045 * m.skala;

  const wurzel = new THREE.Group(); wurzel.name = `figur:${ctx.id}`;
  const kipp = new THREE.Group(); kipp.position.y = m.huefte; wurzel.add(kipp);
  const becken = new THREE.Group(); kipp.add(becken);
  const koerper = new THREE.Group(); becken.add(koerper);

  // Beine
  const bein = (seite) => {
    const g = new THREE.Group(); g.position.set(seite * -m.bein.x, 0, 0); g.rotation.order = 'YXZ';
    const l = kiste(m.bein.b, m.bein.l - 0.1 * m.skala, m.bein.t, hose, { rund: r, rau: 0.8 });
    l.position.y = -(m.bein.l - 0.1 * m.skala) / 2; g.add(l);
    const s = kiste(m.bein.b + 0.02 * m.skala, 0.13 * m.skala, m.bein.t + 0.07 * m.skala, schuhe, { rund: r * 0.8, rau: 0.5 });
    s.position.set(0, -m.bein.l + 0.065 * m.skala, 0.035 * m.skala); g.add(s);
    becken.add(g); return g;
  };
  const bein_r = bein(1), bein_l = bein(-1);

  // Oberkörper mit Motiv vorne
  const motivE = hole('motive', a.motiv || 'keins');
  const vorneTex = canvasTextur(`shirt|${shirt}|${a.motiv}|${a.motivfarbe}|${a.motiv_text || ''}`, 512, 512, (x, b, h) => {
    x.fillStyle = shirt; x.fillRect(0, 0, b, h);
    if (motivE) motivE.zeichne(x, b, h, hex(a.motivfarbe, '#ffffff'), a);
  });
  const shirtMat = material(shirt, { rau: 0.78 });
  const vorneMat = material('#ffffff', { rau: 0.78, map: vorneTex, eigen: true });
  const torsoG = kiste(m.torso.b, m.torso.h, m.torso.t, shirt, { rund: r * 1.2 }).geometry;
  const torso = new THREE.Mesh(torsoG, [shirtMat, shirtMat, shirtMat, shirtMat, vorneMat, shirtMat]);
  torso.castShadow = torso.receiveShadow = true;
  torso.position.y = m.torso.h / 2; koerper.add(torso);
  const guertel = kiste(m.torso.b + 0.008, 0.085 * m.skala, m.torso.t + 0.008, hose, { rund: r * 0.6, rau: 0.8 });
  guertel.position.y = 0.04 * m.skala; koerper.add(guertel);

  // Arme
  const arm = (seite) => {
    const g = new THREE.Group(); g.position.set(seite * -m.arm.x, m.arm.y, 0); g.rotation.order = 'YXZ';
    const lang = a.aermel === 'lang';
    const aermelL = lang ? m.arm.l - 0.13 * m.skala : 0.24 * m.skala;
    const aer = kiste(m.arm.b + 0.012, aermelL + 0.05 * m.skala, m.arm.t + 0.012, shirt, { rund: r, rau: 0.78 });
    aer.position.y = 0.05 * m.skala - (aermelL + 0.05 * m.skala) / 2; g.add(aer);
    const hautL = m.arm.l + 0.04 * m.skala - aermelL;
    const h = new THREE.Mesh(kiste(m.arm.b, hautL, m.arm.t, haut, { rund: r }).geometry, hautMat);
    h.castShadow = h.receiveShadow = true;
    h.position.y = 0.06 * m.skala - aermelL - hautL / 2 + 0.01; g.add(h);
    const hand = new THREE.Object3D(); hand.position.set(0, -m.arm.l + 0.06 * m.skala, 0.02); g.add(hand);
    koerper.add(g); return { g, hand };
  };
  const ar = arm(1), al = arm(-1);

  // Kopf
  const kopf = new THREE.Group(); kopf.position.y = m.kopf.hals; kopf.rotation.order = 'YXZ'; koerper.add(kopf);
  const kopfMitte = m.kopf.h / 2 + 0.01 * m.kopfSkala;
  const kopfMesh = new THREE.Mesh(kiste(m.kopf.b, m.kopf.h, m.kopf.t, haut, { rund: 0.075 * m.kopfSkala }).geometry, kopfMat);
  kopfMesh.castShadow = kopfMesh.receiveShadow = true;
  kopfMesh.position.y = kopfMitte; kopf.add(kopfMesh);
  // Gesicht
  const gc = document.createElement('canvas'); gc.width = gc.height = GESICHT_GROESSE;
  const gctx = gc.getContext('2d');
  const gtex = new THREE.CanvasTexture(gc); gtex.colorSpace = THREE.SRGBColorSpace; gtex.anisotropy = 8;
  const gmat = new THREE.MeshStandardMaterial({ map: gtex, transparent: true, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const gw = m.kopf.b * 0.88, gh = m.kopf.h * 0.9;
  const gesicht = new THREE.Mesh(new THREE.PlaneGeometry(gw, gh), gmat);
  gesicht.position.set(0, kopfMitte, m.kopf.t / 2 + 0.0015); gesicht.renderOrder = 2; gesicht.receiveShadow = true;
  kopf.add(gesicht);

  const kopfInfo = { b: m.kopf.b, h: m.kopf.h, t: m.kopf.t, mitte: kopfMitte, gesicht: { b: gw, h: gh, z: m.kopf.t / 2 } };
  const hctx = { ...ctx, zufall: zufall(seed ^ 0x51ed), kopf: kopfInfo, skala: m.kopfSkala };
  const haarfarbe = hex(a.haarfarbe, '#5a3920');
  const fr = hole('frisuren', a.haare || 'kurz');
  if (fr) { const h = fr.baue(hctx, { farbe: haarfarbe, kopf: kopfInfo }); if (h) kopf.add(h); }

  // Accessoires
  const zusatz = [];
  const extraFarbe = hex(a.extra_farbe, '#e0403a');
  for (const name of a.extras || []) {
    const e = hole('accessoires', name);
    if (!e) continue;
    if (e.zeichne) zusatz.push((x, P) => e.zeichne(x, P, { haarfarbe, farbe: extraFarbe, augen: hex(a.augenfarbe, '#2b1d14') }));
    if (e.baue) {
      const o = e.baue(hctx, { farbe: extraFarbe, haarfarbe, kopf: kopfInfo, masse: m });
      if (!o) continue;
      if (e.ort === 'koerper') koerper.add(o); else kopf.add(o);
    }
  }

  // Bewegte Kleidung (wehende Umhänge, pulsierende Lichter): Teile mit userData.lauf(t) laufen mit der Filmzeit
  const bewegt = []; wurzel.traverse((o) => { if (o.userData && typeof o.userData.lauf === 'function') bewegt.push(o); });

  // Anker (Weltpositionen für Kamera, Effekte, Requisiten)
  const anker = {};
  const mk = (name, parent, pos) => { const o = new THREE.Object3D(); o.position.set(...pos); parent.add(o); anker[name] = o; return o; };
  mk('kopf', kopf, [0, kopfMitte, 0]);
  mk('gesicht', kopf, [0, kopfMitte, m.kopf.t / 2]);
  mk('augen', kopf, [0, kopfMitte + 0.02 * m.kopfSkala, m.kopf.t / 2]);
  mk('oben', kopf, [0, m.kopf.h + 0.32 * m.kopfSkala, 0]);
  mk('brust', koerper, [0, m.torso.h * 0.62, m.torso.t / 2]);
  mk('fuesse', wurzel, [0, 0.05, 0]);
  anker.hand_rechts = ar.hand; anker.hand_links = al.hand;
  anker.mitte = mk('mitte', koerper, [0, m.torso.h * 0.3, 0]);

  // Symbole über dem Kopf
  const symbole = new THREE.Group(); symbole.position.set(0, m.kopf.h + 0.18 * m.kopfSkala, 0); kopf.add(symbole);
  const symbolCache = {};

  let letzterSchluessel = '';
  const braue = braueFarbe(a.haarfarbe);
  const augenfarbe = hex(a.augenfarbe, '#2b1d14');
  const kopfFarbe = new THREE.Color(haut);

  const fig = {
    id: ctx.id, masse: m, wurzel, kipp, becken,
    gelenke: { koerper, kopf, arm_r: ar.g, arm_l: al.g, bein_r, bein_l },
    anker,
    setzePose(p) {
      kipp.position.set(p.wurzel[0], m.huefte + p.wurzel[1], p.wurzel[2]);
      kipp.rotation.set(p.kippen[0], p.kippen[1], p.kippen[2]);
      koerper.rotation.set(p.koerper[0], p.koerper[1], p.koerper[2]);
      kopf.rotation.set(p.kopf[0], p.kopf[1], p.kopf[2]);
      ar.g.rotation.set(p.arm_r[0], p.arm_r[1], p.arm_r[2]);
      al.g.rotation.set(p.arm_l[0], p.arm_l[1], p.arm_l[2]);
      bein_r.rotation.set(p.bein_r[0], p.bein_r[1], p.bein_r[2]);
      bein_l.rotation.set(p.bein_l[0], p.bein_l[1], p.bein_l[2]);
      const s = p.skala || [1, 1, 1];
      kipp.scale.set(s[0], s[1], s[2]);
    },
    setzeGesicht(P0, t) {
      for (const o of bewegt) o.userData.lauf(t || 0);
      const P = quantisiereGesicht(P0);
      const phase = P.traenen > 0.01 ? Math.floor(t * 30) : 0;
      const key = gesichtsSchluessel(P, phase);
      if (key !== letzterSchluessel) {
        zeichneGesicht(gctx, P, { augenfarbe, braue_farbe: braue, zusatz, t: phase / 30 });
        gtex.needsUpdate = true;
        letzterSchluessel = key;
      }
      // Farbton (rot vor Wut, grün vor Ekel …)
      if (P.farbe_ton && P.farbe_ton_staerke > 0.001) kopfMat.color.copy(kopfFarbe).lerp(new THREE.Color(hex(P.farbe_ton)), Math.min(1, P.farbe_ton_staerke));
      else kopfMat.color.copy(kopfFarbe);
      zeigeSymbole(symbole, symbolCache, P, t, m.kopfSkala);
    },
  };
  return fig;
}

// ---------------------------------------------------------------- Symbole über dem Kopf
const SYMBOL_TEX = {};
function symbolTextur(name) {
  if (SYMBOL_TEX[name]) return SYMBOL_TEX[name];
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  x.lineJoin = 'round'; x.lineCap = 'round';
  const textZeichen = (z, f, rand) => {
    x.font = '700 210px "Fredoka", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.lineWidth = 26; x.strokeStyle = rand; x.strokeText(z, 128, 136); x.fillStyle = f; x.fillText(z, 128, 136);
  };
  if (name === 'zzz') textZeichen('Z', '#bfe3ff', '#2a5aa8');
  else if (name === 'fragezeichen') textZeichen('?', '#ffd84a', '#8a5a00');
  else if (name === 'ausrufezeichen') textZeichen('!', '#ff4a3d', '#7a1010');
  else if (name === 'herz') {
    x.fillStyle = '#ff3d6e'; x.strokeStyle = '#8a1030'; x.lineWidth = 14;
    x.beginPath(); x.moveTo(128, 214); x.bezierCurveTo(-10, 120, 40, 20, 128, 78); x.bezierCurveTo(216, 20, 266, 120, 128, 214); x.closePath(); x.fill(); x.stroke();
  } else if (name === 'stern') {
    x.fillStyle = '#ffd23f'; x.strokeStyle = '#a86e00'; x.lineWidth = 12; x.beginPath();
    for (let i = 0; i < 10; i++) { const rr = i % 2 ? 48 : 112; const a = -Math.PI / 2 + (i * Math.PI) / 5; const px = 128 + Math.cos(a) * rr, py = 132 + Math.sin(a) * rr; if (i) x.lineTo(px, py); else x.moveTo(px, py); }
    x.closePath(); x.fill(); x.stroke();
  } else if (name === 'wut') {
    x.strokeStyle = '#ff2d2d'; x.lineWidth = 30;
    for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { x.beginPath(); x.moveTo(128 + dx * 26, 128 + dy * 86); x.quadraticCurveTo(128 + dx * 34, 128 + dy * 34, 128 + dx * 86, 128 + dy * 26); x.stroke(); }
  } else if (name === 'gluehbirne') {
    x.fillStyle = '#fff7a8'; x.strokeStyle = '#a88a00'; x.lineWidth = 10;
    x.beginPath(); x.arc(128, 100, 70, Math.PI * 0.8, Math.PI * 2.2); x.lineTo(160, 190); x.lineTo(96, 190); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#9aa0a8'; x.fillRect(96, 192, 64, 34); x.strokeRect(96, 192, 64, 34);
    x.strokeStyle = '#ffffff'; x.lineWidth = 9; x.beginPath(); x.arc(110, 90, 30, Math.PI, Math.PI * 1.5); x.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  SYMBOL_TEX[name] = t;
  return t;
}

function sprite(name, groesse, hell = 1.6) {
  const mat = new THREE.SpriteMaterial({ map: symbolTextur(name), transparent: true, depthWrite: false, fog: false });
  mat.color.setScalar(hell);   // > 1 → Bloom lässt es leuchten
  const s = new THREE.Sprite(mat); s.scale.setScalar(groesse); s.renderOrder = 5;
  return s;
}

function baueSymbol(name, k) {
  const g = new THREE.Group();
  const teile = [];
  if (name === 'zzz') for (let i = 0; i < 3; i++) { const s = sprite('zzz', 0.2 * k, 1.3); g.add(s); teile.push(s); }
  else if (name === 'herzen') for (let i = 0; i < 3; i++) { const s = sprite('herz', 0.17 * k, 1.5); g.add(s); teile.push(s); }
  else if (name === 'sterne') for (let i = 0; i < 4; i++) { const s = sprite('stern', 0.15 * k, 1.8); g.add(s); teile.push(s); }
  else { const s = sprite(name, (name === 'gluehbirne' ? 0.34 : 0.3) * k, name === 'gluehbirne' ? 2.6 : 1.5); g.add(s); teile.push(s); }
  return { g, teile, name };
}

function animiereSymbol(sym, t, deckkraft, k) {
  const { name, teile } = sym;
  teile.forEach((s, i) => {
    let a = deckkraft;
    if (name === 'zzz') {
      const u = ((t * 0.55 + i / 3) % 1);
      s.position.set(0.12 * k + u * 0.28 * k, u * 0.45 * k, 0);
      s.scale.setScalar((0.12 + 0.12 * u) * k);
      a *= Math.sin(Math.PI * u);
    } else if (name === 'herzen') {
      const w = t * 2.2 + (i * 2 * Math.PI) / 3;
      s.position.set(Math.cos(w) * 0.32 * k, 0.05 * k + 0.06 * Math.sin(t * 5 + i) * k, Math.sin(w) * 0.32 * k);
      s.scale.setScalar((0.15 + 0.03 * Math.sin(t * 8 + i)) * k);
    } else if (name === 'sterne') {
      const w = t * 4 + (i * Math.PI) / 2;
      s.position.set(Math.cos(w) * 0.36 * k, -0.12 * k, Math.sin(w) * 0.36 * k);
    } else if (name === 'wut') {
      s.position.set(0.24 * k, 0.02 * k, 0.12 * k);
      s.scale.setScalar((0.2 + 0.05 * Math.abs(Math.sin(t * 9))) * k);
    } else if (name === 'ausrufezeichen') {
      s.position.set(0, 0.05 * k + 0.03 * Math.sin(t * 12) * k, 0);
    } else {
      s.position.set(0, 0.05 * k + 0.04 * Math.sin(t * 3) * k, 0);
    }
    s.material.opacity = Math.max(0, Math.min(1, a));
    s.visible = s.material.opacity > 0.01;
  });
}

function zeigeSymbole(gruppeObj, cache, P, t, k) {
  const aktiv = {};
  if (P.symbol) aktiv[P.symbol] = P.symbol_b ? 1 - (P.symbol_k || 0) : 1;
  if (P.symbol_b) aktiv[P.symbol_b] = (aktiv[P.symbol_b] || 0) + (P.symbol_k || 0);
  for (const name of Object.keys(aktiv)) {
    if (!cache[name]) { cache[name] = baueSymbol(name, k); gruppeObj.add(cache[name].g); }
  }
  for (const [name, sym] of Object.entries(cache)) {
    const a = aktiv[name] || 0;
    sym.g.visible = a > 0.01;
    if (sym.g.visible) animiereSymbol(sym, t, a, k);
  }
}

// ---------------------------------------------------------------- Frisuren
// baue(ctx, {farbe, kopf}) → Object3D in Kopf-Koordinaten (Ursprung = Hals, Kopfmitte bei y = kopf.mitte,
// Gesicht zeigt nach +Z). kopf = {b, h, t, mitte, gesicht: {b, h, z}}.
function haarMat(f) { return material(f, { rau: 0.7 }); }
function oben(k) { return k.mitte + k.h / 2; }
function deckel(k, f, dicke = 0.12) {
  const d = kiste(k.b + 0.045, dicke, k.t + 0.045, f, { rund: 0.05, material: haarMat(f) });
  d.position.set(0, oben(k) + dicke / 2 - 0.035, -0.005); return d;
}
function hinten(k, f, laenge = 0.55) {
  const h = kiste(k.b + 0.045, k.h * laenge, 0.09, f, { rund: 0.04, material: haarMat(f) });
  h.position.set(0, oben(k) - (k.h * laenge) / 2 + 0.02, -k.t / 2 - 0.01); return h;
}
function seiten(k, f, laenge = 0.38, tiefe = 0.6) {
  const out = [];
  for (const s of [-1, 1]) {
    const x = kiste(0.06, k.h * laenge, k.t * tiefe, f, { rund: 0.025, material: haarMat(f) });
    x.position.set(s * (k.b / 2 + 0.012), oben(k) - (k.h * laenge) / 2 + 0.01, -k.t * (1 - tiefe) / 2 - 0.01); out.push(x);
  }
  return out;
}
function pony(k, f, breite = 0.92, schief = 0) {
  const p = kiste(k.b * breite, 0.085, 0.09, f, { rund: 0.035, material: haarMat(f) });
  p.position.set(0, oben(k) - 0.035, k.t / 2 - 0.025); p.rotation.z = schief; return p;
}

registriereFrisur({ name: 'kurz', beschreibung: 'Kurze Haare mit kleinem Pony.', baue: (c, o) => gruppe(deckel(o.kopf, o.farbe), hinten(o.kopf, o.farbe), ...seiten(o.kopf, o.farbe), pony(o.kopf, o.farbe)) });
registriereFrisur({ name: 'seitenscheitel', beschreibung: 'Kurz mit schwungvollem Seitenscheitel.', baue: (c, o) => {
  const k = o.kopf;
  const sw = kiste(k.b * 0.75, 0.12, 0.16, o.farbe, { rund: 0.05, material: haarMat(o.farbe) });
  sw.position.set(-k.b * 0.12, oben(k) + 0.02, k.t / 2 - 0.06); sw.rotation.z = 0.18;
  return gruppe(deckel(k, o.farbe, 0.14), hinten(k, o.farbe), ...seiten(k, o.farbe), sw);
} });
registriereFrisur({ name: 'lang', beschreibung: 'Lange Haare bis über die Schultern.', baue: (c, o) => {
  const k = o.kopf;
  const back = kiste(k.b + 0.07, k.h + 0.26, 0.11, o.farbe, { rund: 0.045, material: haarMat(o.farbe) });
  back.position.set(0, k.mitte - 0.1, -k.t / 2 - 0.02);
  return gruppe(deckel(k, o.farbe), back, ...seiten(k, o.farbe, 1.05, 0.7), pony(k, o.farbe, 0.95));
} });
registriereFrisur({ name: 'bob', beschreibung: 'Bob bis zum Kinn.', baue: (c, o) => {
  const k = o.kopf;
  return gruppe(deckel(k, o.farbe, 0.13), hinten(k, o.farbe, 0.85), ...seiten(k, o.farbe, 0.8, 0.75), pony(k, o.farbe, 0.98));
} });
registriereFrisur({ name: 'zopf', beschreibung: 'Pferdeschwanz hinten.', baue: (c, o) => {
  const k = o.kopf;
  const z = kiste(0.15, 0.38, 0.15, o.farbe, { rund: 0.06, material: haarMat(o.farbe) });
  z.position.set(0, k.mitte - 0.02, -k.t / 2 - 0.12); z.rotation.x = 0.35;
  const band = kugel(0.055, '#e9489e', { detail: 1 }); band.position.set(0, k.mitte + 0.15, -k.t / 2 - 0.06);
  return gruppe(deckel(k, o.farbe), hinten(k, o.farbe, 0.5), ...seiten(k, o.farbe), pony(k, o.farbe), z, band);
} });
registriereFrisur({ name: 'zoepfe', beschreibung: 'Zwei Zöpfe an den Seiten.', baue: (c, o) => {
  const k = o.kopf;
  const out = [deckel(k, o.farbe), hinten(k, o.farbe), pony(k, o.farbe)];
  for (const s of [-1, 1]) {
    const z = kiste(0.13, 0.34, 0.13, o.farbe, { rund: 0.055, material: haarMat(o.farbe) });
    z.position.set(s * (k.b / 2 + 0.09), k.mitte - 0.05, -0.04); z.rotation.z = -s * 0.25; out.push(z);
  }
  return gruppe(out);
} });
registriereFrisur({ name: 'dutt', beschreibung: 'Haarknoten oben auf dem Kopf.', baue: (c, o) => {
  const k = o.kopf;
  const d = kugel(0.13, o.farbe, { material: haarMat(o.farbe), detail: 2 }); d.position.set(0, oben(k) + 0.1, -0.06);
  return gruppe(deckel(k, o.farbe), hinten(k, o.farbe), ...seiten(k, o.farbe), d);
} });
registriereFrisur({ name: 'locken', beschreibung: 'Wuschelige Locken.', baue: (c, o) => {
  const k = o.kopf; const r = c.zufall; const out = [deckel(k, o.farbe, 0.1)];
  for (let i = 0; i < 16; i++) {
    const a = r() * Math.PI * 2, rr = 0.12 + r() * 0.05;
    const s = kugel(rr, o.farbe, { material: haarMat(o.farbe), detail: 1 });
    const x = Math.cos(a) * (k.b / 2 - 0.02), z = Math.sin(a) * (k.t / 2 - 0.02);
    s.position.set(x, oben(k) - 0.02 + r() * 0.08, Math.min(z, k.t / 2 - 0.16)); out.push(s);
  }
  return gruppe(out);
} });
registriereFrisur({ name: 'stachel', beschreibung: 'Stachelfrisur mit Spitzen nach oben.', baue: (c, o) => {
  const k = o.kopf; const out = [deckel(k, o.farbe), hinten(k, o.farbe), ...seiten(k, o.farbe)];
  for (let i = 0; i < 5; i++) {
    const s = zylinder(0, 0.08, 0.2, o.farbe, { segmente: 4, material: haarMat(o.farbe) });
    s.position.set((i - 2) * 0.11, oben(k) + 0.12, (i % 2 ? -0.06 : 0.05)); s.rotation.z = (i - 2) * -0.18; out.push(s);
  }
  return gruppe(out);
} });
registriereFrisur({ name: 'irokese', beschreibung: 'Irokesenschnitt (hoher Kamm in der Mitte).', baue: (c, o) => {
  const k = o.kopf;
  const kamm = kiste(0.09, 0.22, k.t + 0.02, o.farbe, { rund: 0.035, material: haarMat(o.farbe) }); kamm.position.set(0, oben(k) + 0.09, -0.01);
  return gruppe(kamm);
} });
registriereFrisur({ name: 'haarkranz', beschreibung: 'Glatze oben, Haarkranz an Seiten und hinten (Opa).', baue: (c, o) => gruppe(hinten(o.kopf, o.farbe, 0.45), ...seiten(o.kopf, o.farbe, 0.32, 0.55)) });
registriereFrisur({ name: 'glatze', beschreibung: 'Keine Haare.', baue: () => null });

// ---------------------------------------------------------------- Accessoires
function augenPos(k) {
  // Augenmitte auf der Gesichtsebene (siehe gesicht.js: Auge bei x = 256 ± 92, y = 236 von 512)
  return { x: (92 / 512) * k.gesicht.b, y: k.mitte + ((256 - 236) / 512) * k.gesicht.h, z: k.gesicht.z };
}
function brille(c, o, dunkel) {
  const k = o.kopf; const p = augenPos(k);
  const g = new THREE.Group();
  const rahmen = material('#1d1d22', { rau: 0.4 });
  for (const s of [-1, 1]) {
    const ring = torus(0.068, 0.012, '#1d1d22', { material: rahmen }); ring.position.set(s * p.x, p.y, p.z + 0.03); g.add(ring);
    // Gläser nach dem Gesicht zeichnen und ohne Tiefe – sonst verschwinden die Augen dahinter
    const glasMat = dunkel ? material('#15151b', { rau: 0.15 }) : material('#dff4ff', { deckkraft: 0.18, rau: 0.1, eigen: true });
    if (!dunkel) glasMat.depthWrite = false;
    const glas = new THREE.Mesh(new THREE.CircleGeometry(0.066, 24), glasMat);
    glas.position.set(s * p.x, p.y, p.z + 0.028); glas.renderOrder = 3; glas.castShadow = false; g.add(glas);
    const buegel = kiste(0.012, 0.012, k.t * 0.55, '#1d1d22', { material: rahmen }); buegel.position.set(s * (k.b / 2 + 0.006), p.y + 0.01, p.z - k.t * 0.25); g.add(buegel);
    const seite = kiste(k.b / 2 - p.x - 0.06, 0.012, 0.012, '#1d1d22', { material: rahmen }); seite.position.set(s * (p.x + 0.068 + (k.b / 2 - p.x - 0.06) / 2), p.y + 0.01, p.z + 0.03); g.add(seite);
  }
  const steg = kiste(2 * p.x - 0.14, 0.014, 0.014, '#1d1d22', { material: rahmen }); steg.position.set(0, p.y + 0.012, p.z + 0.03); g.add(steg);
  return g;
}
registriereAccessoire({ name: 'brille', ort: 'kopf', beschreibung: 'Runde Brille.', baue: (c, o) => brille(c, o, false) });
registriereAccessoire({ name: 'sonnenbrille', ort: 'kopf', beschreibung: 'Coole dunkle Sonnenbrille.', baue: (c, o) => brille(c, o, true) });
registriereAccessoire({ name: 'muetze', ort: 'kopf', beschreibung: 'Wollmütze mit Bommel (Farbe: extra_farbe).', baue: (c, o) => {
  const k = o.kopf;
  const m = kiste(k.b + 0.07, 0.2, k.t + 0.07, o.farbe, { rund: 0.07, rau: 0.95 }); m.position.set(0, oben(k) + 0.03, 0);
  const rand = kiste(k.b + 0.085, 0.07, k.t + 0.085, hellig(o.farbe, 0.25), { rund: 0.03, rau: 0.95 }); rand.position.set(0, oben(k) - 0.045, 0);
  const b = kugel(0.07, '#f7f7f2', { detail: 1, rau: 1 }); b.position.set(0, oben(k) + 0.17, 0);
  return gruppe(m, rand, b);
} });
registriereAccessoire({ name: 'kappe', ort: 'kopf', beschreibung: 'Baseballkappe mit Schirm (Farbe: extra_farbe).', baue: (c, o) => {
  const k = o.kopf;
  const m = kiste(k.b + 0.05, 0.14, k.t + 0.05, o.farbe, { rund: 0.06, rau: 0.8 }); m.position.set(0, oben(k) + 0.03, 0);
  const s = kiste(k.b * 0.85, 0.025, 0.2, hellig(o.farbe, -0.15), { rund: 0.01 }); s.position.set(0, oben(k) - 0.025, k.t / 2 + 0.09);
  return gruppe(m, s);
} });
registriereAccessoire({ name: 'hut', ort: 'kopf', beschreibung: 'Zylinderhut (Zauberer, feiner Herr).', baue: (c, o) => {
  const k = o.kopf;
  const krempe = zylinder(k.b * 0.72, k.b * 0.72, 0.03, '#1d1d22', { rau: 0.6, segmente: 28 }); krempe.position.set(0, oben(k) + 0.01, 0);
  const rohr = zylinder(k.b * 0.42, k.b * 0.45, 0.34, '#1d1d22', { rau: 0.6, segmente: 28 }); rohr.position.set(0, oben(k) + 0.19, 0);
  const band = zylinder(k.b * 0.455, k.b * 0.455, 0.06, o.farbe, { segmente: 28 }); band.position.set(0, oben(k) + 0.06, 0);
  return gruppe(krempe, rohr, band);
} });
registriereAccessoire({ name: 'krone', ort: 'kopf', beschreibung: 'Goldene Krone mit Edelsteinen.', baue: (c, o) => {
  const k = o.kopf;
  const gold = material('#e9b52b', { rau: 0.25, metall: 0.6, leuchten: 0.15 });
  const ring = zylinder(k.b * 0.5, k.b * 0.5, 0.1, '#e9b52b', { material: gold, segmente: 24 }); ring.position.set(0, oben(k) + 0.05, 0);
  const out = [ring];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const z = zylinder(0, 0.05, 0.12, '#e9b52b', { material: gold, segmente: 4 }); z.position.set(Math.cos(a) * k.b * 0.47, oben(k) + 0.15, Math.sin(a) * k.b * 0.47); out.push(z);
    const st = kugel(0.025, i % 2 ? '#e0403a' : '#2f6fdb', { detail: 1, leuchten: 0.4 }); st.position.set(Math.cos(a) * k.b * 0.51, oben(k) + 0.05, Math.sin(a) * k.b * 0.51); out.push(st);
  }
  return gruppe(out);
} });
registriereAccessoire({ name: 'schleife', ort: 'kopf', beschreibung: 'Haarschleife oben seitlich (Farbe: extra_farbe).', baue: (c, o) => {
  const k = o.kopf;
  const g = new THREE.Group();
  for (const s of [-1, 1]) { const l = kiste(0.12, 0.1, 0.05, o.farbe, { rund: 0.03 }); l.position.set(s * 0.075, 0, 0); l.rotation.z = s * 0.35; g.add(l); }
  const kn = kiste(0.05, 0.06, 0.06, hellig(o.farbe, -0.2), { rund: 0.02 }); g.add(kn);
  g.position.set(k.b * 0.3, oben(k) + 0.06, 0.02); g.rotation.z = -0.3;
  return g;
} });
registriereAccessoire({ name: 'kopfhoerer', ort: 'kopf', beschreibung: 'Große Kopfhörer.', baue: (c, o) => {
  const k = o.kopf;
  const out = [];
  const buegel = kiste(k.b + 0.1, 0.04, 0.06, '#2a2a30', { rund: 0.02 }); buegel.position.set(0, oben(k) + 0.06, 0); out.push(buegel);
  for (const s of [-1, 1]) {
    const st = kiste(0.04, 0.2, 0.05, '#2a2a30', { rund: 0.015 }); st.position.set(s * (k.b / 2 + 0.05), oben(k) - 0.06, 0); out.push(st);
    const m = zylinder(0.1, 0.1, 0.07, o.farbe, { segmente: 20 }); m.rotation.z = Math.PI / 2; m.position.set(s * (k.b / 2 + 0.045), k.mitte, 0); out.push(m);
  }
  return gruppe(out);
} });
registriereAccessoire({ name: 'schnurrbart', ort: 'gesicht', beschreibung: 'Schnurrbart (in Haarfarbe).', zeichne: (x, P, o) => {
  x.fillStyle = o.haarfarbe || '#3a2a20';
  const cy = 322 - P.mund_kurve * 6;
  for (const s of [-1, 1]) { x.beginPath(); x.ellipse(256 + s * 38, cy, 44, 18, s * -0.25, 0, 7); x.fill(); }
} });
registriereAccessoire({ name: 'sommersprossen', ort: 'gesicht', beschreibung: 'Sommersprossen auf den Wangen.', zeichne: (x) => {
  x.fillStyle = 'rgba(150,80,40,0.55)';
  const pkt = [[-1, 0, 0], [-1, 22, -14], [-1, -18, 12], [-1, 6, 22], [1, 0, 0], [1, -22, -14], [1, 18, 12], [1, -6, 22]];
  for (const [s, dx, dy] of pkt) { x.beginPath(); x.arc(256 + s * 140 + dx, 300 + dy, 6, 0, 7); x.fill(); }
} });
registriereAccessoire({ name: 'rucksack', ort: 'koerper', beschreibung: 'Rucksack auf dem Rücken (Farbe: extra_farbe).', baue: (c, o) => {
  const m = o.masse;
  const r = kiste(m.torso.b * 0.8, m.torso.h * 0.82, 0.2 * m.skala, o.farbe, { rund: 0.05 }); r.position.set(0, m.torso.h * 0.5, -m.torso.t / 2 - 0.1 * m.skala);
  const t = kiste(m.torso.b * 0.6, m.torso.h * 0.3, 0.08 * m.skala, hellig(o.farbe, -0.2), { rund: 0.03 }); t.position.set(0, m.torso.h * 0.32, -m.torso.t / 2 - 0.22 * m.skala);
  return gruppe(r, t);
} });
registriereAccessoire({ name: 'umhang', ort: 'koerper', beschreibung: 'Superhelden-Umhang (Farbe: extra_farbe).', baue: (c, o) => {
  const m = o.masse;
  const u = kiste(m.torso.b * 1.05, m.torso.h + m.huefte * 0.75, 0.04, o.farbe, { rund: 0.015, seite: 'beide' });
  u.position.set(0, m.torso.h - (m.torso.h + m.huefte * 0.75) / 2, -m.torso.t / 2 - 0.035); u.rotation.x = 0.08;
  return u;
} });
registriereAccessoire({ name: 'krawatte', ort: 'koerper', beschreibung: 'Krawatte (Farbe: extra_farbe).', baue: (c, o) => {
  const m = o.masse;
  const k = kiste(0.09 * m.skala, m.torso.h * 0.6, 0.02, o.farbe, { rund: 0.008 }); k.position.set(0, m.torso.h * 0.62, m.torso.t / 2 + 0.01);
  const kn = kiste(0.1 * m.skala, 0.07 * m.skala, 0.03, hellig(o.farbe, -0.15), { rund: 0.01 }); kn.position.set(0, m.torso.h * 0.93, m.torso.t / 2 + 0.012);
  return gruppe(k, kn);
} });

// ---------------------------------------------------------------- Motive (Aufdruck vorne)
const motiv = (name, beschreibung, zeichne) => registriereMotiv({ name, beschreibung, zeichne });
motiv('keins', 'Kein Aufdruck.', () => {});
motiv('stern', 'Großer Stern.', (x, b, h, f) => {
  x.fillStyle = f; x.beginPath();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 62 : 150; const a = -Math.PI / 2 + (i * Math.PI) / 5; const px = b / 2 + Math.cos(a) * r, py = h * 0.5 + Math.sin(a) * r; if (i) x.lineTo(px, py); else x.moveTo(px, py); }
  x.closePath(); x.fill();
});
motiv('herz', 'Herz.', (x, b, h, f) => {
  x.fillStyle = f; x.beginPath(); const cx = b / 2, cy = h * 0.5, s = 120;
  x.moveTo(cx, cy + s * 0.9); x.bezierCurveTo(cx - s * 1.5, cy - s * 0.1, cx - s * 0.7, cy - s * 1.25, cx, cy - s * 0.45); x.bezierCurveTo(cx + s * 0.7, cy - s * 1.25, cx + s * 1.5, cy - s * 0.1, cx, cy + s * 0.9); x.fill();
});
motiv('blitz', 'Blitz.', (x, b, h, f) => {
  x.fillStyle = f; x.beginPath(); x.moveTo(290, 90); x.lineTo(170, 280); x.lineTo(250, 280); x.lineTo(215, 430); x.lineTo(345, 220); x.lineTo(262, 220); x.closePath(); x.fill();
});
motiv('streifen', 'Querstreifen.', (x, b, h, f) => { x.fillStyle = f; for (let i = 0; i < 5; i++) x.fillRect(0, 40 + i * 100, b, 48); });
motiv('punkte', 'Punkte.', (x, b, h, f) => { x.fillStyle = f; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { x.beginPath(); x.arc(52 + i * 102 + (j % 2) * 50, 52 + j * 102, 20, 0, 7); x.fill(); } });
motiv('kreis', 'Großer Kreis.', (x, b, h, f) => { x.fillStyle = f; x.beginPath(); x.arc(b / 2, h / 2, 120, 0, 7); x.fill(); });
motiv('smiley', 'Lachgesicht.', (x, b, h, f) => {
  x.fillStyle = f; x.beginPath(); x.arc(b / 2, h / 2, 130, 0, 7); x.fill();
  x.fillStyle = 'rgba(0,0,0,0.75)'; x.beginPath(); x.ellipse(b / 2 - 45, h / 2 - 30, 14, 24, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(b / 2 + 45, h / 2 - 30, 14, 24, 0, 0, 7); x.fill();
  x.strokeStyle = 'rgba(0,0,0,0.75)'; x.lineWidth = 14; x.lineCap = 'round'; x.beginPath(); x.arc(b / 2, h / 2 + 10, 70, 0.3, Math.PI - 0.3); x.stroke();
});
motiv('buchstabe', 'Buchstabe(n) aus „motiv_text“ (z. B. Anfangsbuchstabe).', (x, b, h, f, a) => {
  x.fillStyle = f; x.font = '700 300px "Fredoka", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText((a && a.motiv_text) || 'R', b / 2, h * 0.53);
});

