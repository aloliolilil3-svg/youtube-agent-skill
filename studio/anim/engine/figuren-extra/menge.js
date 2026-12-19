// Menschenmenge für den Hintergrund (Requisit „menge“): viele einfache Klötzchen-Figuren in einem
// Rutsch – Instanzen statt einzelner Figuren (je Körperteil ein Zeichenaufruf für alle), feste
// Gesichter, jubeln/klatschen/winken im Takt. Kostet kaum Renderzeit, darf aber nichts „spielen“:
// Hauptfiguren immer als echte Figuren besetzen.
//
// Im Drehbuch (Szene → requisiten):
//   {"id": "fans", "typ": "menge", "pos": [0, 0, -6], "anzahl": 20, "breite": 8, "tiefe": 2, "stil": "jubeln"}
// Die Menge schaut nach vorn (+Z des Requisits, Standard: zur Kamera); „richtung“ dreht sie.

import { registriereRequisit } from '../registry.js';
import { ausdruckWerte, zeichneGesicht, braueFarbe } from '../gesicht.js';
import { HAUT, FARBEN } from '../farben.js';

const PI = Math.PI;
const BUNT = ['#e0403a', '#2f6fdb', '#f7cf2d', '#46a83a', '#ff8a1f', '#8a4fd6', '#2ec4b6', '#e9489e', '#f7f7f2', '#7ec8f2'];
const HOSEN = ['#22357a', '#4a4d55', '#5a3920', '#1d1d22', '#2f6b2a', '#8c8f96'];
const HAARE = ['#5a3920', '#1d1d22', '#e9b52b', '#b9834f', '#9e2a2b', '#c9ccd1'];
const HAEUTE = Object.values(HAUT).filter((h) => h !== HAUT.gelb);
const GESICHTER = ['freude', 'lachen', 'wow'];
const texCache = new Map();

function gesichtTextur(THREE, name) {
  if (texCache.has(name)) return texCache.get(name);
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  x.scale(0.5, 0.5);
  zeichneGesicht(x, ausdruckWerte(name), { augenfarbe: '#2b1d14', braue_farbe: braueFarbe('#5a3920') });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  texCache.set(name, t);
  return t;
}

registriereRequisit({
  name: 'menge', aliase: ['zuschauer', 'publikum', 'crowd', 'leute'],
  beschreibung: 'Menschenmenge im Hintergrund: viele einfache Klötzchen-Leute (sparsam gerechnet), die jubeln, klatschen, winken oder herumstehen.',
  groesse: 1.9, griff: 'beide',
  parameter: {
    anzahl: { typ: 'ganzzahl', min: 1, max: 80, standard: 14, beschreibung: 'wie viele Leute' },
    breite: { typ: 'zahl', min: 0.3, max: 60, standard: 6, beschreibung: 'Breite der Fläche quer zur Blickrichtung (m)' },
    tiefe: { typ: 'zahl', min: 0, max: 30, standard: 2, beschreibung: 'Tiefe der Fläche (m)' },
    stil: { typ: 'wahl', werte: ['gemischt', 'jubeln', 'klatschen', 'winken', 'stehen'], standard: 'gemischt', beschreibung: 'was die Leute tun' },
    kinder: { typ: 'zahl', min: 0, max: 1, standard: 0.4, beschreibung: 'Anteil Kinder (0..1)' },
    farben: { typ: 'farben', beschreibung: 'Farben der Oberteile (Standard: bunt)' },
    tempo: { typ: 'zahl', min: 0.2, max: 3, standard: 1, beschreibung: 'Geschwindigkeit der Bewegungen' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const r = ctx.zufall;
    const n = o.anzahl ?? 14;
    const farben = o.farben && o.farben.length ? o.farben : BUNT;
    const stile = ['jubeln', 'klatschen', 'winken', 'stehen'];
    const leute = [];
    // Plätze: lockeres Raster mit Zufall, hintere Reihen leicht versetzt
    const reihen = Math.max(1, Math.round(Math.sqrt((n * Math.max(o.tiefe, 0.3)) / Math.max(o.breite, 0.3))));
    const proReihe = Math.ceil(n / reihen);
    for (let i = 0; i < n; i++) {
      const reihe = Math.floor(i / proReihe), spalte = i % proReihe;
      const u = (spalte + 0.5 + (r() - 0.5) * 0.6) / proReihe;
      const v = reihen > 1 ? reihe / (reihen - 1) : 0.5;
      const kind = r() < (o.kinder ?? 0.4);
      leute.push({
        x: (u - 0.5) * o.breite + (reihe % 2 ? 0.25 : 0), z: (0.5 - v) * o.tiefe + (r() - 0.5) * 0.3,
        gier: (r() - 0.5) * 0.5, s: kind ? 0.66 + r() * 0.08 : 0.92 + r() * 0.12, k: kind ? 0.86 : 1,
        phase: r() * 2 * PI, stil: o.stil === 'gemischt' ? stile[Math.floor(r() * 4)] : o.stil,
        hemd: farben[Math.floor(r() * farben.length)], hose: HOSEN[Math.floor(r() * HOSEN.length)],
        haut: HAEUTE[Math.floor(r() * HAEUTE.length)], haar: HAARE[Math.floor(r() * HAARE.length)],
        gesicht: Math.floor(r() * GESICHTER.length), hand: r() < 0.5 ? 1 : -1,
      });
    }
    const g = new THREE.Group();
    const geo = (b, h, t) => bau.kiste(b, h, t, '#ffffff', { rund: 0.04 }).geometry;
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 });
    const teil = (geometrie, anzahl, farbe, material = mat) => {
      const m = new THREE.InstancedMesh(geometrie, material, anzahl);
      m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
      m.userData.keine_verdeckung = true;
      for (let i = 0; i < anzahl; i++) m.setColorAt(i, new THREE.Color(farbe(i)));
      g.add(m); return m;
    };
    const beine = teil(geo(0.31, 0.68, 0.34), 2 * n, (i) => leute[i >> 1].hose);
    const rumpf = teil(geo(0.74, 0.66, 0.38), n, (i) => leute[i].hemd);
    const arme = teil(geo(0.27, 0.66, 0.29), 2 * n, (i) => leute[i >> 1].hemd);
    const koepfe = teil(geo(0.56, 0.52, 0.52), n, (i) => leute[i].haut);
    const haare = teil(geo(0.61, 0.16, 0.58), n, (i) => leute[i].haar);
    const gesichtMeshes = GESICHTER.map((name, gi) => {
      const anzahl = leute.filter((p) => p.gesicht === gi).length;
      if (!anzahl) return null;
      const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.49, 0.47), new THREE.MeshStandardMaterial({ map: gesichtTextur(THREE, name), transparent: true, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), anzahl);
      m.frustumCulled = false; m.renderOrder = 2; m.userData.keine_verdeckung = true; m.castShadow = false;
      g.add(m); return m;
    });
    g.userData.menge = { leute, beine, rumpf, arme, koepfe, haare, gesichtMeshes, tempo: o.tempo ?? 1, M: new THREE.Matrix4(), M2: new THREE.Matrix4(), Q: new THREE.Quaternion(), E: new THREE.Euler(0, 0, 0, 'YXZ'), V: new THREE.Vector3(), S: new THREE.Vector3(), THREE };
    stelle(g, 0);
    return g;
  },
  animiere(obj, t) { stelle(obj, t); },
});

/** Alle Instanzen auf ihre Pose zur Zeit t setzen (reine Funktion der Zeit). */
function stelle(obj, t) {
  const D = obj.userData.menge;
  if (!D) return;
  const { leute, beine, rumpf, arme, koepfe, haare, gesichtMeshes, M, M2, Q, E, V, S } = D;
  const f = D.tempo;
  const zaehler = gesichtMeshes.map(() => 0);
  const setze = (mesh, i, basis, x, y, z, rx = 0, ry = 0, rz = 0, ox = 0, oy = 0, oz = 0) => {
    // basis · T(x,y,z) · R(rx,ry,rz) · T(ox,oy,oz)
    E.set(rx, ry, rz, 'YXZ'); Q.setFromEuler(E);
    M2.compose(V.set(x, y, z), Q, S.set(1, 1, 1));
    M.copy(basis).multiply(M2);
    M2.makeTranslation(ox, oy, oz);
    M.multiply(M2);
    mesh.setMatrixAt(i, M);
  };
  const basis = new D.THREE.Matrix4();
  leute.forEach((p, i) => {
    const w = 2 * PI * f * t + p.phase;
    let hops = 0, aR = [0, 0, -0.07], aL = [0, 0, 0.07], kopfX = 0, kopfZ = 0, koerperZ = 0;
    if (p.stil === 'jubeln') {
      hops = 0.09 * Math.abs(Math.sin(w * 1.5));
      aR = [-0.2, 0.1, -2.6 + 0.25 * Math.sin(w * 3)]; aL = [-0.2, -0.1, 2.6 - 0.25 * Math.sin(w * 3)]; kopfX = -0.15;
    } else if (p.stil === 'klatschen') {
      const k = 0.5 + 0.5 * Math.cos(w * 3);
      aR = [-1.25, 0.32 + 0.33 * (1 - k), 0]; aL = [-1.25, -0.32 - 0.33 * (1 - k), 0]; kopfZ = 0.05 * Math.sin(w);
    } else if (p.stil === 'winken') {
      const ww = Math.sin(w * 2.2);
      if (p.hand > 0) aR = [-0.25, 0, -2.55 + 0.38 * ww]; else aL = [-0.25, 0, 2.55 - 0.38 * ww];
      kopfZ = 0.08;
    } else {
      koerperZ = 0.03 * Math.sin(w * 0.35); kopfZ = 0.04 * Math.sin(w * 0.27 + 1);
      aR = [0.04 * Math.sin(w * 0.5), 0, -0.07]; aL = [0.04 * Math.sin(w * 0.5 + 1), 0, 0.07];
    }
    const s = p.s, k = p.k;
    basis.compose(V.set(p.x, hops * s, p.z), Q.setFromEuler(E.set(0, p.gier, koerperZ, 'YXZ')), S.set(s, s, s));
    // Beine (Hüfte 0.74, Länge 0.68)
    setze(beine, 2 * i, basis, -0.165, 0.74, 0, 0, 0, 0, 0, -0.37, 0);
    setze(beine, 2 * i + 1, basis, 0.165, 0.74, 0, 0, 0, 0, 0, -0.37, 0);
    setze(rumpf, i, basis, 0, 0.74 + 0.33, 0);
    setze(arme, 2 * i, basis, -0.51, 0.74 + 0.62, 0, aR[0], aR[1], aR[2], 0, -0.3, 0);
    setze(arme, 2 * i + 1, basis, 0.51, 0.74 + 0.62, 0, aL[0], aL[1], aL[2], 0, -0.3, 0);
    // Kopf (Kinder: größerer Kopf relativ zum Körper)
    const kb = k / Math.max(s, 0.5) * (s < 0.8 ? 0.95 : 1);
    basis.multiply(M2.compose(V.set(0, 0.74 + 0.665, 0), Q.setFromEuler(E.set(kopfX, 0, kopfZ, 'YXZ')), S.set(kb, kb, kb)));
    setze(koepfe, i, basis, 0, 0.27, 0);
    setze(haare, i, basis, 0, 0.27 + 0.24, -0.01);
    const gm = gesichtMeshes[p.gesicht];
    setze(gm, zaehler[p.gesicht]++, basis, 0, 0.27, 0.262);
  });
  for (const m of [beine, rumpf, arme, koepfe, haare, ...gesichtMeshes]) if (m) m.instanceMatrix.needsUpdate = true;
}
