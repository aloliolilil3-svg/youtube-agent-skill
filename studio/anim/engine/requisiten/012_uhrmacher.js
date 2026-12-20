// Requisiten für Film 012 „Jack hält die Zeit an“ (auch sonst nutzbar):
//   standuhr  – große, eckige Standuhr (Großvateruhr) mit Glastür: das Messingpendel schwingt im Sekundentakt, die
//               Zeiger laufen mit der Filmzeit; mit „stopp“/„weiter“ (Filmsekunden) bleibt sie stehen (Zeit angehalten).
//   uhrenwand – Wandtafel voller Uhren (eckig, rund, Kuckucksuhr, Sonne …), deren Sekundenzeiger und Pendel ticken –
//               für Uhrenläden, Werkstätten, Rathäuser; ebenfalls mit „stopp“/„weiter“.
// Bausteine (baueStanduhr, baueWandUhr) nutzt auch der Ort „uhrmacherwerkstatt“ (orte/012_uhrmacher.js) – dort stehen
// die Uhren still (Orte bewegen sich nicht); für tickende Uhren dort diese Requisiten auf die Spots stellen.

import { registriereRequisit, hole } from '../registry.js';
import { zeitWarp } from '../effekte/012_bausteine.js';

const PI = Math.PI;
const ACHT = PI / 8;

/** Ziffernblatt-Textur in drei Stilen: creme (römisch), weiss (arabisch), dunkel (goldene Striche). */
export function blattTextur(bau, stil = 'creme', form = 'acht') {
  return bau.canvasTextur(`012|wandblatt|${stil}|${form}`, 256, 256, (x, b) => {
    const m = b / 2, r = b / 2;
    const hinter = { creme: ['#fffaf0', '#f0dfb5'], weiss: ['#ffffff', '#e8e8e2'], dunkel: ['#2c3e50', '#1b2631'] }[stil] || ['#fffaf0', '#f0dfb5'];
    const strich = stil === 'dunkel' ? '#f2c14e' : '#2b1d10';
    const umriss = () => {
      x.beginPath();
      if (form === 'rund') x.arc(m, m, r * 0.98, 0, 2 * PI);
      else if (form === 'quadrat') x.rect(b * 0.02, b * 0.02, b * 0.96, b * 0.96);
      else for (let k = 0; k < 8; k++) { const a = ACHT + (k * PI) / 4; const px = m + r * Math.cos(a), py = m - r * Math.sin(a); if (k) x.lineTo(px, py); else x.moveTo(px, py); }
      x.closePath();
    };
    const g = x.createRadialGradient(m, m * 0.9, 10, m, m, r);
    g.addColorStop(0, hinter[0]); g.addColorStop(1, hinter[1]);
    x.clearRect(0, 0, b, b); umriss(); x.fillStyle = g; x.fill();
    x.strokeStyle = strich;
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * 2 * PI, lang = i % 5 === 0;
      x.lineWidth = lang ? 5 : 1.6;
      const r1 = r * (lang ? 0.72 : 0.8), r2 = r * 0.86;
      x.beginPath(); x.moveTo(m + Math.sin(a) * r1, m - Math.cos(a) * r1); x.lineTo(m + Math.sin(a) * r2, m - Math.cos(a) * r2); x.stroke();
    }
    if (stil !== 'dunkel') {
      x.fillStyle = strich; x.textAlign = 'center'; x.textBaseline = 'middle';
      const z = stil === 'creme' ? { 0: 'XII', 3: 'III', 6: 'VI', 9: 'IX' } : { 0: '12', 3: '3', 6: '6', 9: '9' };
      x.font = `400 ${stil === 'creme' ? 38 : 46}px "Lilita One", sans-serif`;
      for (const [i, t] of Object.entries(z)) { const a = (+i / 12) * 2 * PI; x.fillText(t, m + Math.sin(a) * r * 0.54, m - Math.cos(a) * r * 0.54 + 3); }
    }
  });
}

/** Form-Fläche (Achteck/Quadrat/12-Eck) mit UVs 0..1 für Ziffernblätter. */
function formGeo(THREE, form, r) {
  let geo;
  if (form === 'quadrat') geo = new THREE.PlaneGeometry(2 * r, 2 * r);
  else {
    const n = form === 'rund' ? 20 : 8;
    const s = new THREE.Shape();
    for (let k = 0; k < n; k++) { const a = (form === 'rund' ? 0 : ACHT) + (k * 2 * PI) / n; const px = r * Math.cos(a), py = r * Math.sin(a); if (k) s.lineTo(px, py); else s.moveTo(px, py); }
    s.closePath();
    geo = new THREE.ShapeGeometry(s);
    const p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / (2 * r) + 0.5, p.getY(i) / (2 * r) + 0.5);
  }
  return geo;
}

/** Zeiger (Gruppe mit Drehpunkt am Ursprung, zeigt nach +y). */
function zeigerTeil(THREE, laenge, breite, mat, schwanz = 0) {
  const p = new THREE.Group();
  const s = new THREE.Mesh(new THREE.BoxGeometry(breite, laenge + schwanz, 0.006), mat); s.position.y = (laenge - schwanz) / 2; s.castShadow = false; p.add(s);
  return p;
}

/**
 * Eine Wanduhr (Vorderseite +Z, Mitte im Ursprung). o: { form: 'acht'|'quadrat'|'rund'|'sonne'|'kuckuck'|'regulator',
 * r (Radius des Blatts), rahmen (Farbe), stil ('creme'|'weiss'|'dunkel'), zeit [h, m] }.
 * userData.zeiger = { h, m, s } (Gruppen) und userData.pendel (Gruppe oder null).
 */
export function baueWandUhr(ctx, o) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  const r = o.r ?? 0.18, form = o.form || 'acht';
  const rahmenMat = bau.material(o.rahmen || '#8a5a33', { rau: 0.55, metall: o.rahmen && /^#(d|e|f|c)/i.test(o.rahmen) ? 0.3 : 0.05 });
  const blattForm = form === 'quadrat' ? 'quadrat' : form === 'rund' || form === 'sonne' ? 'rund' : 'acht';
  let tiefe = 0.06;
  if (form === 'kuckuck') {
    // Häuschen mit Giebeldach, Blatt vorn, Pendel und zwei Tannenzapfen-Gewichte
    const hb = r * 2.6, hh = r * 2.4;
    g.add(bau.kiste(hb, hh, 0.16, o.rahmen || '#7a4a2a', { material: rahmenMat, pos: [0, -r * 0.25, -0.05], rund: 0.02 }));
    const dach = bau.dach(hb + 0.12, 0.24, r * 1.1, '#5a3520'); dach.position.set(0, -r * 0.25 + hh / 2, -0.05); dach.rotation.y = 0; g.add(dach);
    g.add(bau.kiste(r * 0.45, r * 0.45, 0.02, '#3a2414', { pos: [0, r * 0.95, 0.04] }));            // Kuckucks-Türchen
    for (const sx of [-1, 1]) g.add(bau.kiste(r * 0.35, r * 0.12, 0.04, '#5cae48', { pos: [sx * r * 0.85, r * 0.75, 0.04] })); // Blätter-Zier
    tiefe = 0.05;
  } else if (form === 'regulator') {
    // hoher Kasten mit Glas und Pendel (Wiener Regulator)
    const kb = r * 2.4, kh = r * 6.2;
    g.add(bau.kiste(kb, kh, 0.14, o.rahmen || '#5a3520', { material: rahmenMat, pos: [0, -kh / 2 + r * 1.25, -0.05], rund: 0.015 }));
    g.add(bau.kiste(kb + 0.06, 0.08, 0.18, '#3a2414', { pos: [0, r * 1.3, -0.05] }));
    tiefe = 0.03;
  } else if (form === 'sonne') {
    for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 * PI; const st = bau.kiste(0.025, r * (i % 2 ? 0.55 : 0.85), 0.02, o.rahmen || '#d9a93a', { material: rahmenMat }); st.position.set(Math.sin(a) * r * (i % 2 ? 1.25 : 1.4), Math.cos(a) * r * (i % 2 ? 1.25 : 1.4), -0.01); st.rotation.z = -a; g.add(st); }
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 1.02, 0.025, 6, 24), rahmenMat); g.add(ring);
    tiefe = 0.03;
  } else {
    // Rahmen: Form etwas größer, als flacher Klotz
    const rr = r * 1.18;
    let geo;
    if (form === 'quadrat') geo = new THREE.BoxGeometry(2 * rr, 2 * rr, 0.06);
    else { geo = new THREE.CylinderGeometry(rr, rr, 0.06, form === 'rund' ? 20 : 8, 1, false, form === 'rund' ? 0 : ACHT); geo.rotateX(PI / 2); }
    const rm = new THREE.Mesh(geo, rahmenMat); rm.position.z = -0.03; g.add(rm);
  }
  const blatt = new THREE.Mesh(formGeo(THREE, blattForm, r), new THREE.MeshStandardMaterial({ map: blattTextur(bau, o.stil || 'creme', blattForm), roughness: 0.6, emissive: new THREE.Color('#ffe9c0'), emissiveIntensity: o.stil === 'dunkel' ? 0.05 : 0.16, emissiveMap: blattTextur(bau, o.stil || 'creme', blattForm) }));
  blatt.position.z = tiefe * 0.05 + 0.002; g.add(blatt);
  const zm = bau.material(o.stil === 'dunkel' ? '#f2c14e' : '#1d1d22', { rau: 0.4 });
  const h = zeigerTeil(THREE, r * 0.5, r * 0.09, zm), m = zeigerTeil(THREE, r * 0.74, r * 0.06, zm);
  const s = o.sekunde ? zeigerTeil(THREE, r * 0.78, r * 0.025, bau.material('#d1362f', { rau: 0.5 }), r * 0.15) : null;
  h.position.z = 0.01; m.position.z = 0.014; g.add(h); g.add(m);
  if (s) { s.position.z = 0.018; g.add(s); }
  const [hh, mm] = o.zeit || [10, 10];
  h.rotation.z = -(((hh % 12) + mm / 60) / 12) * 2 * PI; m.rotation.z = -(mm / 60) * 2 * PI;
  // Pendel unter Kuckucksuhr und Regulator
  let pendel = null;
  if (form === 'kuckuck' || form === 'regulator') {
    pendel = new THREE.Group(); pendel.position.set(0, form === 'kuckuck' ? -r * 1.4 : -r * 1.3, form === 'kuckuck' ? 0.05 : 0.0); g.add(pendel);
    const L = form === 'kuckuck' ? r * 2.2 : r * 3.6;
    const stab = bau.kiste(0.015, L, 0.01, '#c9a04a', { pos: [0, -L / 2, 0], metall: 0.3 }); stab.castShadow = false; pendel.add(stab);
    const scheibe = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.32, r * 0.32, 0.015, 16), bau.material('#e0b54a', { metall: 0.35, rau: 0.3, leuchten: 0.15, leucht_farbe: '#ffd27a' }));
    scheibe.rotation.x = PI / 2; scheibe.position.y = -L; pendel.add(scheibe);
    if (form === 'kuckuck') for (const sx of [-1, 1]) { const zapfen = bau.kiste(r * 0.22, r * 0.55, r * 0.22, '#6b4426', { pos: [sx * r * 0.55, -r * 2.6, 0.03], rund: 0.02 }); g.add(zapfen); }
  }
  g.userData.zeiger = { h, m, s };
  g.userData.pendel = pendel;
  g.userData.zeit0 = [hh, mm];
  return g;
}

/** Zeiger und Pendel einer Wanduhr auf die (verzerrte) Zeit tau stellen. */
export function stelleWandUhr(u, tau, phase = 0) {
  if (!u.zeiger) return;
  const [hh, mm] = u.zeit0;
  const min = mm + tau / 60;
  u.zeiger.m.rotation.z = -(min / 60) * 2 * PI;
  u.zeiger.h.rotation.z = -(((hh % 12) + min / 60) / 12) * 2 * PI;
  if (u.zeiger.s) { const q = tau + phase, f = q - Math.floor(q); u.zeiger.s.rotation.z = -((Math.floor(q) - 1 + Math.min(1, f / 0.08)) / 60) * 2 * PI; }
  if (u.pendel) u.pendel.rotation.z = 0.2 * Math.sin(PI * (tau + phase));
}

/** Standuhr (Großvateruhr), Ursprung unten Mitte, Vorderseite +Z. userData: pendel, zeiger. */
export function baueStanduhr(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  const holz = bau.material('#ffffff', { map: bau.TEXTUREN.holz(o.holz || '#5a3520'), rau: 0.6 });
  const leiste = bau.material(o.holz2 || '#8a5a33', { rau: 0.5 });
  const gold = bau.material('#e0b54a', { metall: 0.35, rau: 0.3, leuchten: 0.12, leucht_farbe: '#ffd27a' });
  const kl = (b, h, t, y, m = holz, z = 0) => { const k = bau.klotz(b, h, t, '#5a3520', [0, y, z], { material: m, rund: 0.015 }); g.add(k); return k; };
  kl(0.84, 0.36, 0.52, 0);                 // Sockel
  kl(0.9, 0.06, 0.56, 0.36, leiste);
  kl(0.64, 1.36, 0.42, 0.42);              // Rumpf
  kl(0.72, 0.06, 0.5, 1.78, leiste);
  kl(0.78, 0.68, 0.5, 1.84);               // Kopf
  kl(0.86, 0.08, 0.56, 2.52, leiste);
  // Giebel aus Stufen + goldene Würfel
  kl(0.6, 0.12, 0.44, 2.6); kl(0.34, 0.12, 0.4, 2.72);
  for (const x of [-0.38, 0, 0.38]) { const w = bau.kiste(0.07, 0.07, 0.07, '#e0b54a', { material: gold }); w.position.set(x, x === 0 ? 2.9 : 2.64, 0.1); w.rotation.set(0.6, 0.6, 0); g.add(w); }
  // Ziffernblatt (Achteck) im Kopf
  const r = 0.27;
  const blatt = new THREE.Mesh(formGeo(THREE, 'acht', r), new THREE.MeshStandardMaterial({ map: blattTextur(bau, 'creme', 'acht'), emissiveMap: blattTextur(bau, 'creme', 'acht'), emissive: new THREE.Color('#ffe9c0'), emissiveIntensity: 0.22, roughness: 0.6 }));
  blatt.position.set(0, 2.18, 0.252); g.add(blatt);
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.1, r * 1.1, 0.03, 8, 1, true, ACHT), gold); ring.rotation.x = PI / 2; ring.position.set(0, 2.18, 0.25); g.add(ring);
  const zm = bau.material('#1d1d22', { rau: 0.4 });
  const zh = zeigerTeil(THREE, r * 0.5, 0.025, zm), zmn = zeigerTeil(THREE, r * 0.75, 0.016, zm);
  zh.position.set(0, 2.18, 0.262); zmn.position.set(0, 2.18, 0.268); g.add(zh); g.add(zmn);
  // Glastür im Rumpf mit Pendel und zwei Gewichten an Ketten
  const tuerRahmen = bau.material('#8a5a33', { rau: 0.5 });
  for (const [b, h, x, y] of [[0.5, 0.05, 0, 1.68], [0.5, 0.05, 0, 0.52], [0.05, 1.16, -0.225, 1.1], [0.05, 1.16, 0.225, 1.1]]) g.add(bau.kiste(b, h, 0.04, '#8a5a33', { material: tuerRahmen, pos: [x, y, 0.215] }));
  const innen = bau.kiste(0.42, 1.1, 0.02, '#2a1a10', { pos: [0, 1.1, 0.12] }); g.add(innen);
  const glas = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 1.12), new THREE.MeshStandardMaterial({ color: new THREE.Color('#cfe6f0'), transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0.1, depthWrite: false }));
  glas.position.set(0, 1.1, 0.222); glas.userData.keine_verdeckung = true; g.add(glas);
  const pendel = new THREE.Group(); pendel.position.set(0, 1.64, 0.16); g.add(pendel);
  const stab = bau.kiste(0.022, 0.86, 0.012, '#c9a04a', { material: gold, pos: [0, -0.43, 0] }); stab.castShadow = false; pendel.add(stab);
  const scheibe = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.025, 8, 1, false, ACHT), gold); scheibe.rotation.x = PI / 2; scheibe.position.y = -0.9; pendel.add(scheibe);
  for (const x of [-0.12, 0.12]) {
    g.add(bau.kiste(0.008, 0.42, 0.008, '#c9a04a', { material: gold, pos: [x, 1.42, 0.14] }));
    const gew = bau.kiste(0.07, 0.24, 0.07, '#e0b54a', { material: gold, pos: [x, 1.08, 0.14], rund: 0.01 }); g.add(gew);
  }
  pendel.rotation.z = o.pendel_winkel ?? 0.12;
  const [hh, mm] = String(o.uhrzeit || '3:00').split(':').map(Number);
  zh.rotation.z = -(((hh % 12) + (mm || 0) / 60) / 12) * 2 * PI; zmn.rotation.z = -((mm || 0) / 60) * 2 * PI;
  g.userData.pendel = pendel; g.userData.zeiger = { h: zh, m: zmn, s: null }; g.userData.zeit0 = [hh || 0, mm || 0];
  return g;
}

const STOPP = { typ: 'zahl', min: 0, max: 600, standard: 0, beschreibung: 'Filmsekunde, in der sie stehen bleibt (Zeit angehalten; 0 = nie)' };
const WEITER = { typ: 'zahl', min: 0, max: 600, standard: 0, beschreibung: 'Filmsekunde, ab der sie wieder tickt (0 = bleibt stehen)' };

if (!hole('requisiten', 'standuhr')) registriereRequisit({
  name: 'standuhr', aliase: ['grossvateruhr', 'pendeluhr', 'grandfather_clock'],
  beschreibung: 'Große, eckige Standuhr mit Glastür: das Messingpendel schwingt im Sekundentakt, die Zeiger laufen mit der Filmzeit – mit „stopp“/„weiter“ (Filmsekunden) bleibt sie stehen.',
  groesse: 2.95, griff: 'beide',
  parameter: {
    holz: { typ: 'farbe', standard: '#5a3520', beschreibung: 'Holz des Gehäuses' },
    uhrzeit: { typ: 'text', max_laenge: 5, standard: '3:00', muster: '^\\d{1,2}:\\d{2}$', muster_text: 'Uhrzeit als "HH:MM".', beschreibung: 'Uhrzeit bei Filmbeginn' },
    stopp: STOPP, weiter: WEITER,
  },
  baue(ctx, o) { const g = baueStanduhr(ctx, o); g.userData.stopp = o.stopp; g.userData.weiter = o.weiter; g.userData.standuhr = true; return g; },
  animiere(obj, t) {
    const u = obj.userData;
    if (!u.standuhr) return;
    const tau = zeitWarp(t, u.stopp, u.weiter, 0.12).tau;
    stelleWandUhr(u, tau);
    u.pendel.rotation.z = 0.16 * Math.sin(PI * tau);
  },
});

if (!hole('requisiten', 'uhrenwand')) registriereRequisit({
  name: 'uhrenwand', aliase: ['uhrensammlung', 'wand_voller_uhren', 'clock_wall'],
  beschreibung: 'Wandtafel voller Uhren (eckig, rund, Sonne, Kuckucksuhr, Regulator), deren Sekundenzeiger und Pendel ticken – mit „stopp“/„weiter“ (Filmsekunden) stehen alle still.',
  groesse: 2.2, griff: 'beide',
  parameter: {
    breite: { typ: 'zahl', min: 0.8, max: 8, standard: 2.4, beschreibung: 'Breite der Tafel (m)' },
    hoehe: { typ: 'zahl', min: 0.6, max: 4, standard: 1.6, beschreibung: 'Höhe der Tafel (m)' },
    brett: { typ: 'bool', standard: false, beschreibung: 'Holzbrett als Hintergrund (sonst hängen die Uhren frei, z. B. vor einer Wand)' },
    stopp: STOPP, weiter: WEITER,
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const g = new THREE.Group();
    const r = ctx.zufall;
    if (o.brett) g.add(bau.klotz(o.breite, o.hoehe, 0.04, '#6b4426', [0, 0, -0.02], { map: bau.TEXTUREN.holz('#6b4426'), rau: 0.8 }));
    const formen = ['acht', 'quadrat', 'rund', 'sonne', 'kuckuck', 'acht', 'regulator', 'quadrat', 'rund', 'acht'];
    const rahmen = ['#8a5a33', '#d9a93a', '#2f6f6a', '#b5523b', '#5a3520', '#e0b54a', '#3a4a6b'];
    const stile = ['creme', 'weiss', 'dunkel', 'creme'];
    const uhren = [];
    const sp = Math.max(1, Math.round(o.breite / 0.62)), ze = Math.max(1, Math.round(o.hoehe / 0.62));
    for (let j = 0; j < ze; j++) for (let i = 0; i < sp; i++) {
      const form = formen[(i * 3 + j * 5 + Math.floor(r() * 3)) % formen.length];
      if ((form === 'regulator' && j > 0) || (form === 'kuckuck' && j > ze - 1)) continue;
      const rr = form === 'regulator' ? 0.09 : form === 'kuckuck' ? 0.1 : 0.11 + r() * 0.08;
      const u = baueWandUhr(ctx, { form, r: rr, rahmen: rahmen[Math.floor(r() * rahmen.length)], stil: stile[Math.floor(r() * stile.length)], zeit: [Math.floor(r() * 12), Math.floor(r() * 60)], sekunde: form !== 'sonne' && r() < 0.6 });
      u.position.set(-o.breite / 2 + (i + 0.5) * (o.breite / sp) + (r() - 0.5) * 0.1, o.hoehe - (j + 0.5) * (o.hoehe / ze) + (r() - 0.5) * 0.08, 0.02);
      u.userData.phase = r();
      g.add(u); uhren.push(u);
    }
    g.userData.uhren = uhren; g.userData.uhrenwand = true; g.userData.stopp = o.stopp; g.userData.weiter = o.weiter;
    return g;
  },
  animiere(obj, t) {
    const u = obj.userData;
    if (!u.uhrenwand) return;
    const tau = zeitWarp(t, u.stopp, u.weiter, 0.12).tau;
    for (const uhr of u.uhren) stelleWandUhr(uhr.userData, tau, uhr.userData.phase);
  },
});
