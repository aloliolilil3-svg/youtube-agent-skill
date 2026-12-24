// Requisiten für Film 012 „Jack hält die Zeit an“ (auch sonst nutzbar):
//   passanten     – Leute im Regen mit Schirmen und Regenmänteln, die über Straße oder Platz laufen; bei „stopp“
//                   (Filmsekunde) erstarren alle mitten im Schritt, ab „weiter“ laufen sie weiter. Dazu auf Wunsch ein
//                   Mann, der im Stillstand mitten im Sprung über einer Pfütze hängt (und danach hineinplatscht), ein
//                   Hund, der sich gerade schüttelt (Tropfenkranz steht still), und Tauben mitten im Flügelschlag.
//                   Instanzen wie bei „menge“: kostet kaum Renderzeit, spielt aber nichts (Hauptfiguren einzeln besetzen).
//                   Zum Zeitpunkt „stopp“ stehen alle genau an ihrem Platz in der Fläche – so lässt sich das Standbild
//                   (die erstarrte Stadt) gut bauen.
//   pfuetze       – flache Regenpfütze mit Glanz (eckig wie alles in Eckhausen), auf Wunsch mit Ringwellen im Regen.
//   uhrenschild   – Nasenschild eines Uhrenladens: schmiedeeiserner Arm mit achteckiger Uhr und Schild „UHREN“
//                   (Text wählbar) – an eine Hauswand (Rückseite −Z an die Wand, Arm ragt nach +Z).
//   wassertropfen – ein großer, glänzender Regentropfen, der in der Luft hängt (Zeit steht still) – wackelt mit dem
//                   Effekt „tropfen_antippen“ (Quetschen und Strecken).
// Alles ist eine reine Funktion der Filmzeit (Zeit-Verzerrung mit stopp/weiter wie bei „regen_steht“).

import { registriereRequisit, hole } from '../registry.js';
import { ausdruckWerte, zeichneGesicht, braueFarbe } from '../gesicht.js';
import { HAUT } from '../farben.js';
import { zeitWarp } from '../effekte/012_bausteine.js';

const PI = Math.PI;
const MAENTEL = ['#f2c14e', '#e0403a', '#2f6fdb', '#46a83a', '#1f3a5f', '#8c939b', '#e9489e', '#2ec4b6'];
const SCHIRME = ['#e0403a', '#f7cf2d', '#2f6fdb', '#46a83a', '#e9489e', '#ff8a1f', '#8a4fd6', '#1d1d22'];
const HOSEN = ['#22357a', '#4a4d55', '#5a3920', '#1d1d22', '#2f6b2a'];
const HAARE = ['#5a3920', '#1d1d22', '#e9b52b', '#b9834f', '#9e2a2b', '#c9ccd1'];
const HAEUTE = Object.values(HAUT).filter((h) => h !== HAUT.gelb);
const GESICHTER = ['neutral', 'freude', 'wow'];
const STOPP = { typ: 'zahl', min: 0, max: 600, standard: 0, beschreibung: 'Filmsekunde, in der alle erstarren (Zeit angehalten; 0 = nie)' };
const WEITER = { typ: 'zahl', min: 0, max: 600, standard: 0, beschreibung: 'Filmsekunde, ab der sie weiterlaufen (0 = bleiben erstarrt)' };

const texCache = new Map();
function gesichtTextur(THREE, name) {
  if (texCache.has(name)) return texCache.get(name);
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d'); x.scale(0.5, 0.5);
  zeichneGesicht(x, ausdruckWerte(name), { augenfarbe: '#2b1d14', braue_farbe: braueFarbe('#5a3920') });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  texCache.set(name, t);
  return t;
}

// ================================================================ passanten
if (!hole('requisiten', 'passanten')) registriereRequisit({
  name: 'passanten', aliase: ['leute_im_regen', 'fussgaenger', 'eingefrorene_leute'],
  beschreibung: 'Leute im Regen mit Schirmen und Regenmänteln laufen durchs Bild und erstarren bei „stopp“ mitten im Schritt (Zeit angehalten) – auf Wunsch mit Pfützenspringer, Hund, der sich schüttelt, und Tauben im Flug.',
  groesse: 2.2, griff: 'beide',
  parameter: {
    anzahl: { typ: 'ganzzahl', min: 1, max: 40, standard: 10, beschreibung: 'wie viele Leute' },
    breite: { typ: 'zahl', min: 1, max: 60, standard: 12, beschreibung: 'Breite der Fläche quer zur Blickrichtung (m, entlang x des Requisits)' },
    tiefe: { typ: 'zahl', min: 0, max: 30, standard: 4, beschreibung: 'Tiefe der Fläche (m)' },
    schirme: { typ: 'zahl', min: 0, max: 1, standard: 0.7, beschreibung: 'Anteil mit Regenschirm' },
    kinder: { typ: 'zahl', min: 0, max: 1, standard: 0.25, beschreibung: 'Anteil Kinder' },
    tempo: { typ: 'zahl', min: 0, max: 3, standard: 1.15, beschreibung: 'Gehtempo in m/s (0 = stehen herum)' },
    stopp: STOPP, weiter: WEITER,
    springer: { typ: 'bool', standard: true, beschreibung: 'ein Mann springt über eine Pfütze – im Stillstand hängt er genau darüber' },
    hund: { typ: 'bool', standard: true, beschreibung: 'ein Hund schüttelt sich – im Stillstand steht der Tropfenkranz still' },
    voegel: { typ: 'ganzzahl', min: 0, max: 20, standard: 4, beschreibung: 'Tauben, die mitten im Flügelschlag stehen bleiben' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const r = ctx.zufall;
    const n = o.anzahl;
    const t0 = o.stopp > 0 ? o.stopp : 0;             // Zeitpunkt, an dem alle an ihrem Platz stehen
    const leute = [];
    const reihen = Math.max(1, Math.round(Math.sqrt((n * Math.max(o.tiefe, 0.3)) / Math.max(o.breite, 0.3))));
    const proReihe = Math.ceil(n / reihen);
    for (let i = 0; i < n; i++) {
      const reihe = Math.floor(i / proReihe), spalte = i % proReihe;
      const u = (spalte + 0.5 + (r() - 0.5) * 0.7) / proReihe, v = reihen > 1 ? reihe / (reihen - 1) : 0.5;
      const kind = r() < o.kinder;
      const rechts = r() < 0.5;
      const gier = (rechts ? PI / 2 : -PI / 2) + (r() - 0.5) * 0.5;
      const om = 2 * PI * (0.9 + r() * 0.25) * (o.tempo > 0 ? 1 : 0);   // Schrittfrequenz
      leute.push({
        x: (u - 0.5) * o.breite, z: (0.5 - v) * o.tiefe + (r() - 0.5) * 0.4, gier, v: o.tempo * (0.85 + r() * 0.3) * (kind ? 0.85 : 1),
        s: kind ? 0.66 + r() * 0.08 : 0.92 + r() * 0.12, kind, om,
        ph: PI / 2 - om * t0 + (r() < 0.5 ? 0 : PI),   // bei t0 genau im weitesten Schritt
        mantel: MAENTEL[Math.floor(r() * MAENTEL.length)], hose: HOSEN[Math.floor(r() * HOSEN.length)],
        haut: HAEUTE[Math.floor(r() * HAEUTE.length)], haar: HAARE[Math.floor(r() * HAARE.length)],
        schirm: r() < o.schirme ? SCHIRME[Math.floor(r() * SCHIRME.length)] : null, gesicht: Math.floor(r() * GESICHTER.length),
      });
    }
    const g = new THREE.Group();
    const geo = (b, h, t) => bau.kiste(b, h, t, '#ffffff', { rund: 0.04 }).geometry;
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75 });
    const teil = (geometrie, anzahl, farbe, material = mat) => {
      const m = new THREE.InstancedMesh(geometrie, material, Math.max(1, anzahl));
      m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.userData.keine_verdeckung = true;
      for (let i = 0; i < anzahl; i++) m.setColorAt(i, new THREE.Color(farbe(i)));
      if (!anzahl) m.count = 0;
      g.add(m); return m;
    };
    const mitSchirm = leute.filter((p) => p.schirm);
    const D = {
      leute, t0,
      beine: teil(geo(0.31, 0.68, 0.34), 2 * n, (i) => leute[i >> 1].hose),
      rumpf: teil(geo(0.76, 0.68, 0.4), n, (i) => leute[i].mantel),
      saum: teil(geo(0.8, 0.3, 0.44), n, (i) => leute[i].mantel),
      arme: teil(geo(0.27, 0.66, 0.29), 2 * n, (i) => leute[i >> 1].mantel),
      koepfe: teil(geo(0.56, 0.52, 0.52), n, (i) => leute[i].haut),
      haare: teil(geo(0.61, 0.16, 0.58), n, (i) => leute[i].haar),
      schirme: teil(new THREE.CylinderGeometry(0.04, 0.72, 0.26, 8, 1, true), mitSchirm.length, (i) => mitSchirm[i].schirm, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, side: THREE.DoubleSide })),
      stangen: teil(geo(0.03, 1.0, 0.03), mitSchirm.length, () => '#2f3238'),
      gesichter: GESICHTER.map((name, gi) => {
        const anzahl = leute.filter((p) => p.gesicht === gi).length;
        if (!anzahl) return null;
        const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.49, 0.47), new THREE.MeshStandardMaterial({ map: gesichtTextur(THREE, name), transparent: true, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), anzahl);
        m.frustumCulled = false; m.renderOrder = 2; m.userData.keine_verdeckung = true; m.castShadow = false;
        g.add(m); return m;
      }),
      M: new THREE.Matrix4(), M2: new THREE.Matrix4(), B: new THREE.Matrix4(), NULL: new THREE.Matrix4().makeScale(0, 0, 0), Q: new THREE.Quaternion(), E: new THREE.Euler(0, 0, 0, 'YXZ'), V: new THREE.Vector3(), S: new THREE.Vector3(),
    };
    // Pfützenspringer: eigene Figur aus Klötzen, springt über eine Pfütze (Mitte der Fläche, vorn)
    if (o.springer) {
      const sp = new THREE.Group();
      const px = o.breite * 0.12, pz = o.tiefe * 0.35;
      const pf = baueFlachePfuetze(ctx, 1.1, 0.75); pf.position.set(px, 0.012, pz); g.add(pf);
      const kl = (b, h, t, f, y = 0) => { const m = bau.klotz(b, h, t, f, [0, y, 0], { rund: 0.04 }); return m; };
      const huefte = new THREE.Group(); sp.add(huefte);
      const bL = new THREE.Group(), bR = new THREE.Group(); bL.position.set(0.165, 0.74, 0); bR.position.set(-0.165, 0.74, 0);
      for (const b of [bL, bR]) { const m = kl(0.31, 0.68, 0.34, '#22357a'); m.position.y = -0.68; b.add(m); huefte.add(b); }
      huefte.add(kl(0.76, 0.68, 0.4, '#46a83a', 0.74));
      const aL = new THREE.Group(), aR = new THREE.Group(); aL.position.set(0.51, 1.36, 0); aR.position.set(-0.51, 1.36, 0);
      for (const a of [aL, aR]) { const m = kl(0.27, 0.66, 0.29, '#46a83a'); m.position.y = -0.6; a.add(m); huefte.add(a); }
      const kopf = kl(0.56, 0.52, 0.52, HAEUTE[2], 1.42); huefte.add(kopf);
      huefte.add(kl(0.62, 0.14, 0.58, '#5a3920', 1.94));
      const gs = new THREE.Mesh(new THREE.PlaneGeometry(0.49, 0.47), new THREE.MeshStandardMaterial({ map: gesichtTextur(THREE, 'wow'), transparent: true, depthWrite: false }));
      gs.position.set(0, 1.68, 0.262); huefte.add(gs);
      sp.position.set(px, 0, pz); sp.rotation.y = PI / 2;
      g.add(sp);
      // eingefrorener Spritzer unter dem Absprung-Fuß (Tropfen als kleine Rauten)
      const tropfen = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.035, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color('#cfe8ff').multiplyScalar(1.2) }), 26);
      tropfen.frustumCulled = false; tropfen.castShadow = false; tropfen.userData.keine_verdeckung = true;
      const sprTr = Array.from({ length: 26 }, () => ({ a: r() * 2 * PI, v: 0.5 + r() * 1.2, up: 1.4 + r() * 1.6 }));
      g.add(tropfen);
      D.springer = { sp, huefte, bL, bR, aL, aR, px, pz, tropfen, sprTr };
    }
    // Hund, der sich schüttelt (Klötzchen-Hund) mit Tropfenkranz
    if (o.hund) {
      const hd = new THREE.Group();
      const fell = '#b9834f';
      const koerper = new THREE.Group(); hd.add(koerper);
      koerper.add(bau.klotz(0.42, 0.34, 0.7, fell, [0, 0.32, 0], { rund: 0.06 }));
      const kopf = bau.klotz(0.36, 0.32, 0.34, fell, [0, 0.56, 0.38], { rund: 0.06 }); koerper.add(kopf);
      koerper.add(bau.klotz(0.2, 0.14, 0.14, '#e9d3b0', [0, 0.58, 0.58], { rund: 0.04 }));
      koerper.add(bau.klotz(0.08, 0.06, 0.04, '#1d1d22', [0, 0.69, 0.66], { rund: 0.02 }));
      for (const sx of [-1, 1]) { koerper.add(bau.klotz(0.06, 0.06, 0.02, '#1d1d22', [sx * 0.09, 0.78, 0.55])); const ohr = bau.klotz(0.1, 0.18, 0.06, '#7a4f2e', [sx * 0.2, 0.72, 0.36], { rund: 0.03 }); ohr.rotation.z = sx * 0.6; koerper.add(ohr); }
      for (const [x, z] of [[-0.14, 0.24], [0.14, 0.24], [-0.14, -0.24], [0.14, -0.24]]) hd.add(bau.klotz(0.11, 0.32, 0.11, fell, [x, 0, z], { rund: 0.03 }));
      const schwanz = bau.klotz(0.06, 0.06, 0.3, '#7a4f2e', [0, 0.52, -0.45], { rund: 0.02 }); schwanz.rotation.x = 0.7; koerper.add(schwanz);
      const hx = -o.breite * 0.22, hz = o.tiefe * 0.3;
      hd.position.set(hx, 0, hz); hd.rotation.y = 0.5; g.add(hd);
      const kranz = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.03, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color('#cfe8ff').multiplyScalar(1.25) }), 40);
      kranz.frustumCulled = false; kranz.castShadow = false; kranz.userData.keine_verdeckung = true; g.add(kranz);
      const kr = Array.from({ length: 40 }, () => ({ a: r() * 2 * PI, h: 0.25 + r() * 0.45, d: 0.45 + r() * 0.35, ph: r() }));
      D.hund = { hd, koerper, kranz, kr, hx, hz };
    }
    // Tauben im Flug (Körper + zwei Flügel, flattern; im Stillstand mitten im Schlag)
    if (o.voegel > 0) {
      const NV = o.voegel;
      const V = Array.from({ length: NV }, () => ({ x: (r() - 0.5) * o.breite * 0.8, y: 2.4 + r() * 2.2, z: (r() - 0.5) * o.tiefe - 1, v: 2.2 + r() * 1.5, rechts: r() < 0.5, ph: r() * 6 }));
      const kGeo = geo(0.16, 0.14, 0.34), fGeo = geo(0.34, 0.03, 0.18);
      const vk = teil(kGeo, NV, () => '#9aa3ad'), vf = teil(fGeo, 2 * NV, () => '#7d8590');
      D.voegel = { V, vk, vf };
    }
    g.userData.passanten = D; g.userData.stopp = o.stopp; g.userData.weiter = o.weiter;
    // feste Hüllkugeln: sonst hinge die Sortierung (durchsichtige Gesichter) vom ersten gezeichneten Bild ab
    g.traverse((m) => { if (m.isInstancedMesh) m.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5); });
    stellePassanten(g, t0);
    return g;
  },
  animiere(obj, t) {
    const u = obj.userData;
    if (!u.passanten) return;
    stellePassanten(obj, zeitWarp(t, u.stopp, u.weiter, 0.12).tau);
  },
});

/** Alle Teile auf die (verzerrte) Zeit tau stellen – reine Funktion. */
function stellePassanten(obj, tau) {
  const D = obj.userData.passanten;
  if (!D) return;
  const { leute, M, M2, B, Q, E, V, S } = D;
  const zaehler = [0, 0, 0];
  let si = 0;
  const setze = (mesh, i, basis, x, y, z, rx = 0, ry = 0, rz = 0, ox = 0, oy = 0, oz = 0) => {
    E.set(rx, ry, rz, 'YXZ'); Q.setFromEuler(E);
    M2.compose(V.set(x, y, z), Q, S.set(1, 1, 1));
    M.copy(basis).multiply(M2); M2.makeTranslation(ox, oy, oz); M.multiply(M2);
    mesh.setMatrixAt(i, M);
  };
  const dt = tau - D.t0;
  leute.forEach((p, i) => {
    const w = p.om * tau + p.ph;
    const schritt = Math.sin(w);
    const bob = 0.035 * Math.abs(Math.cos(w));
    const x = p.x + Math.sin(p.gier) * p.v * dt, z = p.z + Math.cos(p.gier) * p.v * dt;
    const s = p.s;
    B.compose(V.set(x, bob * s, z), Q.setFromEuler(E.set(0, p.gier, 0, 'YXZ')), S.set(s, s, s));
    const bein = 0.5 * schritt;
    setze(D.beine, 2 * i, B, -0.165, 0.74, 0, bein, 0, 0, 0, -0.34, 0);
    setze(D.beine, 2 * i + 1, B, 0.165, 0.74, 0, -bein, 0, 0, 0, -0.34, 0);
    setze(D.rumpf, i, B, 0, 1.08, 0, 0.06, 0, 0);
    setze(D.saum, i, B, 0, 0.66, 0, 0.04 + 0.05 * Math.abs(schritt), 0, 0);
    if (p.schirm) {
      setze(D.arme, 2 * i, B, -0.51, 1.36, 0, -1.25, 0.1, -0.15, 0, -0.3, 0);    // rechter Arm hält den Schirm
      setze(D.arme, 2 * i + 1, B, 0.51, 1.36, 0, 0.4 * schritt, 0, 0.06, 0, -0.3, 0);
      setze(D.stangen, si, B, -0.32, 1.6, 0.42, -0.12, 0, 0.08);
      setze(D.schirme, si, B, -0.24, 2.2, 0.34, -0.12, 0, 0.08);
      si++;
    } else {
      setze(D.arme, 2 * i, B, -0.51, 1.36, 0, -0.45 * schritt, 0, -0.06, 0, -0.3, 0);
      setze(D.arme, 2 * i + 1, B, 0.51, 1.36, 0, 0.45 * schritt, 0, 0.06, 0, -0.3, 0);
    }
    const kb = p.kind ? 1.18 : 1;
    B.multiply(M2.compose(V.set(0, 1.42, 0.02), Q.setFromEuler(E.set(0.08, 0.12 * Math.sin(w * 0.5), 0, 'YXZ')), S.set(kb, kb, kb)));
    setze(D.koepfe, i, B, 0, 0.26, 0);
    setze(D.haare, i, B, 0, 0.5, -0.01);
    const gm = D.gesichter[p.gesicht];
    if (gm) setze(gm, zaehler[p.gesicht]++, B, 0, 0.26, 0.262);
  });
  for (const m of [D.beine, D.rumpf, D.saum, D.arme, D.koepfe, D.haare, D.schirme, D.stangen, ...D.gesichter]) if (m) m.instanceMatrix.needsUpdate = true;

  // Pfützenspringer: Anlauf, Sprung (Scheitel genau bei t0), Landung in der Pfütze mit Platsch
  if (D.springer) {
    const s = D.springer;
    const sprung = 0.62, hoehe = 0.62;
    const a = dt + sprung / 2;                 // 0..sprung = in der Luft
    const vx = 2.1;
    const x = s.px + vx * Math.max(-3, Math.min(dt, sprung / 2 + 0.35));
    let y = 0, beine = 0.5 * Math.sin(9 * dt), arme = 0.3;
    if (a > 0 && a < sprung) { const u = a / sprung; y = 4 * hoehe * u * (1 - u); beine = 0.9; arme = 2.4; }
    else if (a >= sprung) { y = 0; beine = 0.15; arme = 1.2 * Math.exp(-(a - sprung) * 4); }
    s.sp.position.set(x, y, s.pz);
    s.bL.rotation.x = -beine; s.bR.rotation.x = beine * 0.8;
    s.aL.rotation.z = arme; s.aR.rotation.z = -arme;
    s.huefte.rotation.x = a > 0 && a < sprung ? 0.12 : 0;
    // Platsch nach der Landung (nur wenn die Zeit wieder läuft)
    const nl = a - sprung;
    const M3 = D.M, Z0 = D.NULL;
    s.sprTr.forEach((d, i) => {
      if (nl <= 0 || nl > 0.75) { s.tropfen.setMatrixAt(i, Z0); return; }
      const px = s.px + vx * (sprung / 2 + 0.35) * 0.55 + Math.cos(d.a) * d.v * nl, pz = s.pz + Math.sin(d.a) * d.v * nl;
      const py = 0.05 + d.up * nl - 4.9 * nl * nl;
      if (py < 0.02) { s.tropfen.setMatrixAt(i, Z0); return; }
      M3.compose(D.V.set(px, py, pz), D.Q.identity(), D.S.set(1, 1.4, 1)); s.tropfen.setMatrixAt(i, M3);
    });
    s.tropfen.instanceMatrix.needsUpdate = true;
  }
  // Hund: schüttelt sich (Körper dreht hin und her), Tropfenkranz fliegt im Takt weg – bei t0 steht er still
  if (D.hund) {
    const h = D.hund;
    h.koerper.rotation.z = 0.32 * Math.sin(tau * 18);
    h.koerper.rotation.y = 0.15 * Math.sin(tau * 18 + 0.5);
    const M3 = D.M, Z0 = D.NULL;
    h.kr.forEach((d, i) => {
      const zyk = ((tau * 1.6 + d.ph) % 1 + 1) % 1;       // jeder Tropfen fliegt in 0.6 s vom Fell weg
      const rr = 0.25 + d.d * zyk * 1.4;
      const px = h.hx + Math.cos(d.a) * rr, pz = h.hz + Math.sin(d.a) * rr;
      const py = d.h + 0.35 + 0.4 * zyk - 1.2 * zyk * zyk;
      if (py < 0.03) { h.kranz.setMatrixAt(i, Z0); return; }
      M3.compose(D.V.set(px, py, pz), D.Q.identity(), D.S.set(1, 1.3, 1)); h.kranz.setMatrixAt(i, M3);
    });
    h.kranz.instanceMatrix.needsUpdate = true;
  }
  // Tauben: fliegen quer, Flügel schlagen
  if (D.voegel) {
    const { V: VV, vk, vf } = D.voegel;
    VV.forEach((b, i) => {
      const x = b.x + (b.rechts ? 1 : -1) * b.v * dt, y = b.y + 0.15 * Math.sin(tau * 3 + b.ph);
      B.compose(D.V.set(x, y, b.z), Q.setFromEuler(E.set(0, b.rechts ? PI / 2 : -PI / 2, 0, 'YXZ')), S.set(1, 1, 1));
      setze(vk, i, B, 0, 0, 0);
      const fl = 0.9 * Math.sin(tau * 14 + b.ph);
      setze(vf, 2 * i, B, -0.17, 0.04, 0, 0, 0, -fl, -0.15, 0, 0);
      setze(vf, 2 * i + 1, B, 0.17, 0.04, 0, 0, 0, fl, 0.15, 0, 0);
    });
    vk.instanceMatrix.needsUpdate = true; vf.instanceMatrix.needsUpdate = true;
  }
}

/** Flache, eckige Pfütze (Achteck-artig, unregelmäßig) mit Glanz. */
function baueFlachePfuetze(ctx, rx, rz) {
  const { THREE, bau } = ctx;
  const s = new THREE.Shape();
  const r = ctx.zufall;
  for (let k = 0; k < 10; k++) { const a = (k / 10) * 2 * PI; const f = 0.82 + r() * 0.3; const x = Math.cos(a) * rx * f, z = Math.sin(a) * rz * f; if (k) s.lineTo(x, z); else s.moveTo(x, z); }
  s.closePath();
  const geo = new THREE.ShapeGeometry(s); geo.rotateX(PI / 2);
  const tex = bau.canvasTextur('012|pfuetze', 256, 256, (x, b, h) => {
    const g = x.createLinearGradient(0, 0, b, h); g.addColorStop(0, '#9fb8d6'); g.addColorStop(0.5, '#4f6788'); g.addColorStop(1, '#2e3e58');
    x.fillStyle = g; x.fillRect(0, 0, b, h);
    x.strokeStyle = 'rgba(255,255,255,0.35)'; x.lineWidth = 3;
    for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(20 + i * 30, 40 + i * 25); x.lineTo(90 + i * 30, 30 + i * 25); x.stroke(); }
  });
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / (2 * rx) + 0.5, p.getZ(i) / (2 * rz) + 0.5);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.08, metalness: 0.25, emissive: new THREE.Color('#2e4a6e'), emissiveIntensity: 0.25, side: THREE.DoubleSide }));
  m.receiveShadow = true; m.userData.keine_verdeckung = true;
  return m;
}

// ================================================================ pfuetze
if (!hole('requisiten', 'pfuetze')) registriereRequisit({
  name: 'pfuetze', aliase: ['regenpfuetze', 'puddle'],
  beschreibung: 'Flache, eckige Regenpfütze mit Glanz – auf Wunsch mit Ringwellen, solange es regnet (mit „stopp“/„weiter“ stehen die Ringe still).',
  groesse: 1.2, griff: 'beide',
  parameter: {
    breite: { typ: 'zahl', min: 0.2, max: 8, standard: 1.4, beschreibung: 'Breite (m)' },
    tiefe: { typ: 'zahl', min: 0.2, max: 8, standard: 0.9, beschreibung: 'Tiefe (m)' },
    ringe: { typ: 'bool', standard: true, beschreibung: 'Ringwellen von Regentropfen' },
    stopp: { typ: 'zahl', min: 0, max: 600, standard: 0, beschreibung: 'Filmsekunde, in der die Ringe stillstehen (0 = nie)' },
    weiter: { typ: 'zahl', min: 0, max: 600, standard: 0, beschreibung: 'Filmsekunde, ab der sie weiterlaufen (0 = bleiben still)' },
  },
  baue(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const p = baueFlachePfuetze(ctx, o.breite / 2, o.tiefe / 2); p.position.y = 0.012; g.add(p);
    const ringe = [];
    if (o.ringe) {
      const r = ctx.zufall;
      const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#dfeeff'), transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide });
      for (let i = 0; i < 7; i++) {
        const m = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 8), mat.clone());
        m.rotation.x = -PI / 2; m.position.set((r() - 0.5) * o.breite * 0.6, 0.016, (r() - 0.5) * o.tiefe * 0.6); m.userData.ph = r(); m.userData.keine_verdeckung = true;
        g.add(m); ringe.push(m);
      }
    }
    g.userData.pfuetze = { ringe }; g.userData.stopp = o.stopp; g.userData.weiter = o.weiter;
    return g;
  },
  animiere(obj, t) {
    const u = obj.userData;
    if (!u.pfuetze) return;
    const tau = zeitWarp(t, u.stopp, u.weiter, 0.1).tau;
    for (const m of u.pfuetze.ringe) {
      const z = ((tau * 1.4 + m.userData.ph) % 1 + 1) % 1;
      m.scale.setScalar(0.03 + 0.22 * z);
      m.material.opacity = 0.7 * (1 - z);
    }
  },
});

// ================================================================ uhrenschild
if (!hole('requisiten', 'uhrenschild')) registriereRequisit({
  name: 'uhrenschild', aliase: ['nasenschild', 'ladenschild_uhren'],
  beschreibung: 'Nasenschild eines Uhrenladens: schmiedeeiserner Arm mit achteckiger Uhr und Schild „UHREN“ – Rückseite (−Z) an die Hauswand, der Arm ragt nach +Z; das Schild ist leicht zur Straße gedreht („drehung“).',
  groesse: 1.3, griff: 'beide',
  parameter: {
    text: { typ: 'text', max_laenge: 16, standard: 'UHREN', beschreibung: 'Text auf dem Schild' },
    farbe: { typ: 'farbe', standard: '#2f5b55', beschreibung: 'Schild' },
    gold: { typ: 'farbe', standard: '#e0b54a', beschreibung: 'Rahmen und Uhr' },
    drehung: { typ: 'zahl', min: -90, max: 90, standard: 30, beschreibung: 'Schild am Haken gedreht (Grad): 0 = quer zur Wand (von der Seite lesbar), 90 = zur Straße (von vorn lesbar)' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const g = new THREE.Group();
    const eisen = bau.material('#2a2d33', { rau: 0.5, metall: 0.3 });
    const gold = bau.material(o.gold, { metall: 0.35, rau: 0.3, leuchten: 0.15, leucht_farbe: o.gold });
    g.add(bau.kiste(0.08, 0.5, 0.05, '#2a2d33', { material: eisen, pos: [0, 0.25, 0.02] }));       // Wandplatte
    g.add(bau.kiste(0.05, 0.05, 1.1, '#2a2d33', { material: eisen, pos: [0, 0.45, 0.57] }));        // Arm
    const strebe = bau.kiste(0.035, 0.035, 0.6, '#2a2d33', { material: eisen, pos: [0, 0.25, 0.28] }); strebe.rotation.x = 0.62; g.add(strebe);
    for (let i = 0; i < 3; i++) { const k = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 8), eisen); k.position.set(0, 0.36, 0.3 + i * 0.2); k.rotation.y = PI / 2; g.add(k); }
    // Schild (zweiseitig) hängt am Arm, darunter die achteckige Uhr
    const sb = 0.75, sh = 0.32;
    const schild = new THREE.Group(); schild.position.set(0, 0.42, 0.82); schild.rotation.y = (o.drehung * PI) / 180; g.add(schild);
    for (const z of [-0.012, 0.012]) schild.add(bau.kiste(0.01, 0.12, 0.01, '#2a2d33', { material: eisen, pos: [0, -0.06, z * 30] }));
    schild.add(bau.kiste(0.05, sh + 0.06, sb + 0.06, o.gold, { material: gold, pos: [0, -0.16 - sh / 2, 0] }));
    const tex = ctx.textTextur({ text: o.text, farbe: '#f2c14e', hintergrund: o.farbe, breite: 600, hoehe: 256, polster: 0.12, schrift: 'lilita', radius: 0 });
    for (const sx of [-1, 1]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(sb, sh), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.12 })); f.position.set(sx * 0.027, -0.16 - sh / 2, 0); f.rotation.y = sx * PI / 2; schild.add(f); }
    const uhr = new THREE.Group(); uhr.position.set(0, -0.16 - sh - 0.27, 0); schild.add(uhr);
    const u8 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 8, 1, false, PI / 8), gold); u8.rotation.z = PI / 2; uhr.add(u8);
    const blatt = new THREE.MeshStandardMaterial({ color: new THREE.Color('#fff6df'), emissive: new THREE.Color('#fff2d0'), emissiveIntensity: 0.4, roughness: 0.5 });
    for (const sx of [-1, 1]) {
      const b = new THREE.Mesh(new THREE.CircleGeometry(0.16, 8, PI / 8), blatt); b.position.x = sx * 0.042; b.rotation.y = sx * PI / 2; uhr.add(b);
      const zh = bau.kiste(0.004, 0.08, 0.016, '#1d1d22', { pos: [sx * 0.046, 0.035, 0.02] }); zh.rotation.x = -0.5; uhr.add(zh);
      const zm = bau.kiste(0.004, 0.12, 0.012, '#1d1d22', { pos: [sx * 0.048, 0.05, -0.01] }); zm.rotation.x = 0.2; uhr.add(zm);
    }
    return g;
  },
});

// ================================================================ wassertropfen
if (!hole('requisiten', 'wassertropfen')) registriereRequisit({
  name: 'wassertropfen', aliase: ['regentropfen', 'tropfen_gross'],
  beschreibung: 'Großer, glänzender Regentropfen, der in der Luft hängt (Zeit angehalten) – wackelt mit dem Effekt „tropfen_antippen“ (Quetschen und Strecken).',
  groesse: 0.12, griff: 'hand',
  parameter: {
    radius: { typ: 'zahl', min: 0.01, max: 1, standard: 0.04, beschreibung: 'Radius des runden Teils (m); hängt mit der Unterseite auf „pos“' },
    farbe: { typ: 'farbe', standard: '#a8d8ff', beschreibung: 'Farbe' },
  },
  baue(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const R = o.radius;
    // Tropfenform: Lathe-Profil (unten rund, oben spitz)
    const pkt = [];
    for (let i = 0; i <= 16; i++) { const a = -PI / 2 + (i / 16) * PI * 0.75; pkt.push(new THREE.Vector2(Math.cos(a) * R, R + Math.sin(a) * R)); }
    pkt.push(new THREE.Vector2(R * 0.45, R * 1.75)); pkt.push(new THREE.Vector2(0.001, R * 2.6));
    const geo = new THREE.LatheGeometry(pkt, 20);
    const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.farbe), roughness: 0.05, metalness: 0.15, transparent: true, opacity: 0.82, emissive: new THREE.Color(o.farbe), emissiveIntensity: 0.35 });
    const huelle = new THREE.Group(); huelle.position.y = R; g.add(huelle);
    const tropfen = new THREE.Mesh(geo, mat); tropfen.position.y = -R; tropfen.castShadow = false; huelle.add(tropfen);
    const glanz = new THREE.Mesh(new THREE.SphereGeometry(R * 0.22, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })); glanz.position.set(-R * 0.4, R * 0.35, R * 0.62); huelle.add(glanz);
    g.userData.wassertropfen = true; g.userData.mitte_y = R;
    g.userData.wackeln = (k, seit) => { huelle.scale.set(1 + 0.28 * k, 1 - 0.32 * k, 1 + 0.28 * k); huelle.rotation.z = seit; };
    g.userData.wackeln(0, 0);
    return g;
  },
  animiere(obj) { if (obj.userData.wassertropfen) obj.userData.wackeln(0, 0); },
});
