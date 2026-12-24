// Ort „weltall“ (dazugekommen für Film 040 „There's Only One Drop of Water in Space“, für jede Weltraum-Geschichte
// nutzbar): offenes All mit buntem Nebel-Himmel und Sternen. Zwei kleine Kugel-Planeten, auf denen Figuren stehen können:
//   links der Feuerplanet (dunkler Fels, Lavarisse, kleine Vulkane), rechts der Eisplanet (Eis, Schnee, Eiszacken).
//   In der Mitte ist Platz für etwas Großes (z. B. den „riesentropfen“), darüber für „weltallgesicht“ (zwei Monde).
// Der höchste Punkt beider Planeten liegt bei y = 0 (wie der Boden anderer Orte); alles andere schwebt.
// Licht: eigene Stimmung „weltall“ (kühles Hauptlicht, violettes Fülllicht) – Figuren bleiben gut zu sehen.

import { registriereOrt, registriereLicht } from '../registry.js';
import { spot, instanzen, ellipse, keineVerdeckung, punktlicht } from '../bibliothek/teile.js';
import { himmelskugel } from '../bibliothek/weltall_teile.js';

const PI = Math.PI;
const PX = 5.4, PR = 3.4;      // Mitte der Planeten bei x = ±PX, Radius PR (oberster Punkt y = 0)

registriereLicht({
  name: 'weltall', aliase: ['outer_space', 'sternenlicht'],
  beschreibung: 'Offenes Weltall: kühles, klares Hauptlicht, violettes Fülllicht, dunkler Himmel, leuchtende Farben (passt zum Ort „weltall“).',
  werte: {
    himmel_oben: '#070a24', himmel_horizont: '#161a4a', himmel_unten: '#070a22', sonne_farbe: '#fff1de', sonne_staerke: 2.35, sonne_hoehe: 46, sonne_richtung: -28, sonne_glanz: 0,
    hemi_himmel: '#b9c2ff', hemi_boden: '#6b4a86', hemi_staerke: 1.0, fuell_farbe: '#d9b6ff', fuell_staerke: 0.6, nebel_farbe: '#0b0f30', nebel_nah: 300, nebel_fern: 900,
    belichtung: 1.12, bloom_staerke: 0.5, bloom_schwelle: 0.92, lampen: 1, sterne: 0, saettigung: 1.12, waerme: 0.0, kontrast: 1.05, vignette: 0.32, fenster_himmel: '#141a44',
  },
});

/** Punkt auf der Planetenkugel: Winkel a (0 = vorn +Z, 90 = +X) und Abstand w vom obersten Punkt (Grad). */
function aufKugel(R, a, w) {
  const A = (a * PI) / 180, W = (w * PI) / 180;
  return [Math.sin(A) * Math.sin(W) * R, Math.cos(W) * R, Math.cos(A) * Math.sin(W) * R];
}

function felsTextur(bau, art) {
  const lava = art === 'lava' || art === 'glut';
  return bau.canvasTextur(`weltall|${art}`, 1024, 512, (x, b, h, r) => {
    if (art === 'eis') {
      x.fillStyle = '#a9dcf6'; x.fillRect(0, 0, b, h);
      for (let i = 0; i < 260; i++) { x.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.35)' : 'rgba(70,150,210,0.16)'; const s = 16 + r() * 70; x.fillRect(r() * b - s / 2, r() * h - s / 2, s, s * (0.4 + r() * 0.6)); }
      x.strokeStyle = 'rgba(255,255,255,0.75)'; x.lineWidth = 2.5;
      for (let i = 0; i < 60; i++) { let px = r() * b, py = r() * h; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 4; k++) { px += (r() - 0.5) * 90; py += (r() - 0.5) * 60; x.lineTo(px, py); } x.stroke(); }
      return;
    }
    x.fillStyle = art === 'glut' ? '#1a0602' : '#5a3a36'; x.fillRect(0, 0, b, h);
    if (art === 'lava') for (let i = 0; i < 420; i++) { x.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.22)' : 'rgba(120,82,74,0.22)'; const s = 10 + r() * 50; x.fillRect(r() * b - s / 2, r() * h - s / 2, s, s * (0.5 + r() * 0.5)); }
    if (!lava) return;
    // Lavarisse (in beiden Bildern gleich, weil derselbe Zufall nicht reicht: eigener fester Startwert)
    let sd = 4711; const q = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
    for (const [lw, f] of [[13, 'rgba(255,72,12,0.55)'], [6.5, '#ff7a1c'], [2.4, '#ffe08a']]) {
      sd = 4711; x.lineWidth = lw; x.strokeStyle = f; x.lineCap = 'square'; x.lineJoin = 'miter';
      for (let i = 0; i < 60; i++) { let px = q() * b, py = q() * h, w = q() * 6.28; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 6; k++) { w += (q() - 0.5) * 1.9; const L = 24 + q() * 52; px += Math.cos(w) * L; py += Math.sin(w) * L * 0.8; x.lineTo(px, py); } x.stroke(); }
    }
  });
}

registriereOrt({
  name: 'weltall', aliase: ['offenes_all', 'sternenmeer', 'outer_space', 'galaxie'],
  beschreibung: 'Offenes Weltall mit buntem Nebel-Himmel und Sternen; links ein kleiner Feuerplanet mit Lava und Vulkanen, rechts ein kleiner Eisplanet, auf denen Figuren stehen – in der Mitte viel Platz (z. B. für den „riesentropfen“).',
  art: 'aussen',
  standard_licht: 'weltall',
  schatten_radius: 13,
  vorschau: { ansicht: 'totale', spots: ['feuerplanet', 'eisplanet'] },
  parameter: {
    feuerplanet: { typ: 'bool', standard: true, beschreibung: 'kleiner Feuerplanet links' },
    eisplanet: { typ: 'bool', standard: true, beschreibung: 'kleiner Eisplanet rechts' },
    see: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'See oben auf dem Feuerplaneten (0 = trocken, 1 = voll; Spot „see“)' },
    schnee: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'dicke Schneedecke auf dem Eisplaneten (0 … 1)' },
    heimat: { typ: 'bool', standard: false, beschreibung: 'kleiner blau-grüner Heimatplanet weit hinten unten' },
    brocken: { typ: 'ganzzahl', min: 0, max: 80, standard: 26, beschreibung: 'eckige Felsbrocken, die ringsum schweben' },
    himmel: { typ: 'zahl', min: 0.2, max: 2, standard: 1, beschreibung: 'Helligkeit der Nebel und Sterne' },
  },
  spots: {
    feuerplanet: spot([-PX, 0, 0], 30, 'stehen', 'oben auf dem Feuerplaneten, Blick schräg zur Kamera'),
    eisplanet: spot([PX, 0, 0], -30, 'stehen', 'oben auf dem Eisplaneten, Blick schräg zur Kamera'),
    see: spot([-PX, 0, 0], 20, 'sitzen', 'im See auf dem Feuerplaneten (mit "see": 1)', 0.02),
    mitte: spot([0, 7, 0], 0, 'ablage', 'freie Mitte zwischen den Planeten (großer Tropfen: Mitte etwa hier)'),
    vor_mitte: spot([0, 5.4, 5.5], 180, 'stehen', 'schwebt vor der Mitte, Blick hinein (Rakete vor dem Tropfen)'),
    vor_mitte_vorn: spot([0, 5.4, 5.5], 0, 'stehen', 'schwebt vor der Mitte, Blick zur Kamera'),
    links_schweben: spot([-2.6, 5.0, 4.6], 60, 'stehen', 'schwebt links vor der Mitte'),
    rechts_schweben: spot([2.6, 5.0, 4.6], -60, 'stehen', 'schwebt rechts vor der Mitte'),
    fern_unten: spot([-1.5, -16, 14], 180, 'stehen', 'weit unten (zum Heranfliegen von zu Hause)'),
    fern_oben: spot([2, 26, -14], 0, 'stehen', 'weit oben hinten'),
  },
  ansichten: {
    totale: { pos: [0, 6.2, 34], blick: [0, 6.2, 0], fov: 50, beschreibung: 'alles auf einmal: beide Planeten, die Mitte und der Himmel darüber' },
    weit: { pos: [0, 9, 52], blick: [0, 13, 0], fov: 50, beschreibung: 'von weit weg, viel Himmel über der Mitte (für das Gesicht des Weltalls)' },
    feuer: { pos: [-2.0, 2.4, 9.5], blick: [-PX, 1.6, 0], fov: 46, beschreibung: 'auf den Feuerplaneten' },
    eis: { pos: [2.0, 2.4, 9.5], blick: [PX, 1.6, 0], fov: 46, beschreibung: 'auf den Eisplaneten' },
    mitte: { pos: [0, 5.2, 15], blick: [0, 7, 0], fov: 50, beschreibung: 'auf die Mitte (den Tropfen)' },
  },
  textflaechen: {},
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const r = ctx.zufall;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    add(himmelskugel(ctx, 420, o.himmel));

    // ------------------------------------------------ Feuerplanet
    if (o.feuerplanet) {
      const p = new THREE.Group(); p.position.set(-PX, -PR, 0); add(p);
      const mat = new THREE.MeshStandardMaterial({ map: felsTextur(bau, 'lava'), emissiveMap: felsTextur(bau, 'glut'), emissive: new THREE.Color('#ffffff'), emissiveIntensity: 1.25, roughness: 0.9, flatShading: true });
      const k = new THREE.Mesh(new THREE.SphereGeometry(PR, 22, 14), mat); k.rotation.y = 0.7; k.castShadow = k.receiveShadow = true; k.scale.y = 0.995; p.add(k);
      const fels = bau.material('#6a4640', { rau: 0.95, flach: true }), lava = new THREE.MeshStandardMaterial({ color: new THREE.Color('#ff8a2a'), emissive: new THREE.Color('#ff6a14'), emissiveIntensity: 2.2, roughness: 0.6 });
      const up = new THREE.Vector3(0, 1, 0), n = new THREE.Vector3();
      const steck = (m, a, w, tief = 0) => { const q = aufKugel(PR - tief, a, w); m.position.set(...q); n.set(...q).normalize(); m.quaternion.setFromUnitVectors(up, n); p.add(m); return m; };
      // kleine Vulkane (eckige Kegel) mit glühender Öffnung
      for (const [a, w, s] of [[-100, 50, 1.0], [135, 44, 0.8], [40, 76, 0.75], [-28, 84, 0.9], [-165, 60, 0.7]]) {
        const v = new THREE.Group();
        const kegel = new THREE.Mesh(new THREE.CylinderGeometry(0.26 * s, 0.85 * s, 1.0 * s, 6), fels); kegel.position.y = 0.4 * s; kegel.castShadow = kegel.receiveShadow = true; v.add(kegel);
        const glut = new THREE.Mesh(new THREE.CylinderGeometry(0.2 * s, 0.2 * s, 0.08 * s, 6), lava); glut.position.y = 0.9 * s; v.add(glut);
        const lauf = bau.kiste(0.12 * s, 0.75 * s, 0.05 * s, '#ff8a2a', { material: lava, schatten: false }); lauf.position.set(0, 0.52 * s, 0.53 * s); lauf.rotation.x = -0.53; v.add(lauf);
        steck(v, a, w, 0.1);
      }
      // Würfel-Felsen
      const liste = [];
      for (let i = 0; i < 34; i++) { const q = aufKugel(PR - 0.06, r() * 360, 26 + r() * 95), s = 0.12 + r() * 0.26; liste.push({ pos: q, rot: [r() * 60, r() * 360, r() * 60], s: [s, s * (0.7 + r() * 0.6), s], farbe: ['#6a4a44', '#4c3532', '#7d564c'][i % 3] }); }
      p.add(instanzen(ctx, bau.kiste(1, 1, 1, '#ffffff', { rund: 0.1 }).geometry, bau.material('#ffffff', { rau: 0.95 }), liste, { farben: true }));
      if (o.see > 0) {
        const see = new THREE.Mesh(ellipse(ctx, 1.75 * Math.sqrt(o.see), 1.55 * Math.sqrt(o.see), 40, 0.05), new THREE.MeshStandardMaterial({ color: new THREE.Color('#39b4f2'), roughness: 0.08, metalness: 0.1, emissive: new THREE.Color('#1c86d6'), emissiveIntensity: 0.35 }));
        see.position.y = PR + 0.05; see.receiveShadow = true; see.userData.keine_verdeckung = true; p.add(see);
        const rand = [];
        for (let i = 0; i < 26; i++) { const a = (i / 26) * 2 * PI, k = Math.sqrt(o.see) * (1 + 0.04 * Math.sin(3 * a)); const s = 0.2 + r() * 0.16; rand.push({ pos: [Math.cos(a) * 1.8 * k, PR - 0.42 * k * k + 0.42 * k * k * 0.98 - 0.02, Math.sin(a) * 1.6 * k], rot: [0, r() * 360, 0], s: [s, s * 0.7, s], farbe: ['#5a3d38', '#4a3432', '#6b4a42'][i % 3] }); }
        p.add(instanzen(ctx, bau.kiste(1, 1, 1, '#ffffff', { rund: 0.12 }).geometry, bau.material('#ffffff', { rau: 0.9 }), rand, { farben: true }));
      }
      punktlicht(ctx, p, [0.6, PR + 1.2, 2.6], { farbe: '#ff8a3a', basis: 7, weite: 8, abfall: 1.6 });
    }

    // ------------------------------------------------ Eisplanet
    if (o.eisplanet) {
      const p = new THREE.Group(); p.position.set(PX, -PR, 0); add(p);
      const k = new THREE.Mesh(new THREE.SphereGeometry(PR, 22, 14), new THREE.MeshStandardMaterial({ map: felsTextur(bau, 'eis'), roughness: 0.22, metalness: 0.05, emissive: new THREE.Color('#4aa8e8'), emissiveIntensity: 0.16, flatShading: true })); k.rotation.y = 1.9; k.castShadow = k.receiveShadow = true; k.scale.y = 0.995; p.add(k);
      const eis = new THREE.MeshStandardMaterial({ color: new THREE.Color('#d9f4ff'), roughness: 0.12, metalness: 0.05, emissive: new THREE.Color('#66c8ff'), emissiveIntensity: 0.35, flatShading: true, transparent: true, opacity: 0.93 });
      const up = new THREE.Vector3(0, 1, 0), n = new THREE.Vector3(), Q = new THREE.Quaternion(), M = new THREE.Matrix4(), S = new THREE.Vector3(), P = new THREE.Vector3(), D = new THREE.Quaternion(), E = new THREE.Euler();
      const geo = new THREE.ConeGeometry(0.5, 1, 6); geo.translate(0, 0.42, 0);
      const Z = [];
      for (const [a, w, N, g] of [[70, 58, 6, 1.2], [-150, 52, 6, 1.1], [-40, 80, 5, 0.9], [160, 70, 5, 0.9], [15, 100, 5, 0.8], [110, 84, 4, 0.8]]) for (let i = 0; i < N; i++) Z.push([a + (r() - 0.5) * 26, w + (r() - 0.5) * 20, (0.35 + r() * 0.75) * g]);
      const zm = new THREE.InstancedMesh(geo, eis, Z.length); zm.castShadow = true; zm.receiveShadow = true;
      Z.forEach(([a, w, l], i) => { const q = aufKugel(PR - 0.05, a, w); P.set(...q); n.copy(P).normalize(); Q.setFromUnitVectors(up, n); E.set((r() - 0.5) * 0.7, r() * 6, (r() - 0.5) * 0.7); Q.multiply(D.setFromEuler(E)); S.set(0.42 * l, 1.3 * l, 0.42 * l); zm.setMatrixAt(i, M.compose(P, Q, S)); });
      p.add(zm);
      // Schneeflecken (flache, weiße Kappen); mit „schnee“ eine dicke Decke obendrauf
      const kappe = new THREE.Mesh(new THREE.SphereGeometry(PR + 0.035, 22, 6, 0, 2 * PI, 0, 0.42 + 0.75 * o.schnee), bau.material('#a8c6e6', { rau: 0.9, flach: true })); kappe.receiveShadow = true; kappe.scale.y = 0.99; p.add(kappe);
      if (o.schnee > 0) {
        const hauf = [];
        for (let i = 0; i < 46; i++) { const q = aufKugel(PR + 0.0, r() * 360, 18 + r() * 60), s = (0.16 + r() * 0.3) * (0.5 + 0.5 * o.schnee); hauf.push({ pos: q, rot: [r() * 40, r() * 360, r() * 40], s: [s * 1.3, s * 0.8, s * 1.3] }); }
        p.add(instanzen(ctx, bau.kiste(1, 1, 1, '#ffffff', { rund: 0.2 }).geometry, bau.material('#b4cee9', { rau: 0.95 }), hauf, {}));
      }
      punktlicht(ctx, p, [-0.6, PR + 1.6, 2.8], { farbe: '#8fd8ff', basis: 2.6, weite: 8, abfall: 1.6 });
    }

    // ------------------------------------------------ Heimatplanet weit hinten unten (Würfel-Erde mit Wolken)
    if (o.heimat) {
      const tx = bau.canvasTextur('weltall|heimat', 512, 256, (x, b, h, q) => { x.fillStyle = '#2f86d8'; x.fillRect(0, 0, b, h); for (let i = 0; i < 26; i++) { x.fillStyle = q() < 0.7 ? '#4fae4a' : '#d8c27a'; const w = 24 + q() * 70; x.fillRect(q() * b - w / 2, h * (0.15 + 0.7 * q()), w, 10 + q() * 34); } x.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 24; i++) x.fillRect(q() * b, q() * h, 20 + q() * 60, 6 + q() * 8); });
      const e = new THREE.Mesh(new THREE.SphereGeometry(9, 28, 18), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.8, emissive: new THREE.Color('#ffffff'), emissiveMap: tx, emissiveIntensity: 0.35, flatShading: true }));
      e.position.set(-9, -30, -26); e.rotation.set(0.5, 0.8, 0.2); e.userData.keine_verdeckung = true; add(e);
    }

    // ------------------------------------------------ schwebende Brocken (rund um die Bühne, vorn frei)
    if (o.brocken > 0) {
      const liste = [];
      for (let i = 0; i < o.brocken; i++) {
        const a = r() * 2 * PI, d = 13 + r() * 26, z = -Math.abs(Math.sin(a) * d) * 0.9 - 4, s = 0.25 + r() * r() * 1.5;
        liste.push({ pos: [Math.cos(a) * d, -12 + r() * 34, z], rot: [r() * 360, r() * 360, r() * 360], s: [s, s * (0.6 + r() * 0.5), s * (0.7 + r() * 0.5)], farbe: ['#5b5478', '#474266', '#6d6590'][i % 3] });
      }
      add(keineVerdeckung(instanzen(ctx, bau.kiste(1, 1, 1, '#ffffff', { rund: 0.16 }).geometry, bau.material('#ffffff', { rau: 0.95 }), liste, { farben: true, schatten: false })));
    }
    return welt;
  },
});
