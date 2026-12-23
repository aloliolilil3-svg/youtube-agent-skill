// Requisiten für Film 013, Teile 2 und 3 (auch sonst nutzbar) – am Ententeich im Park:
//   schilf        – dichter Schilfbusch (Halme, Blätter, Rohrkolben); man kann sich dahinter verstecken. Mit „oeffnen“
//                   (oder „offen“) biegen sich die Halme in der Mitte zur Seite – wie von Händen beiseitegeschoben.
//   parklaterne   – altmodische Parklaterne mit leuchtendem Glaskopf (Dämmerung/Nacht); auf Wunsch klebt ein
//                   Vermisst-Plakat in Kinder-Augenhöhe am Mast (Buddy, Abreißzettel mit „Finn“ – der Hinweis aus Teil 1).
//   papierknaeuel – zerknüllte Zeichenblätter (misslungene Bilder), eins oder mehrere verstreut.
// animiere() setzt den Grundzustand (Schilf nach „offen“) jedes Bild zurück – danach wirkt der Effekt „oeffnen“.

import { registriereRequisit } from '../registry.js';
import { grund013 } from './013_bauteile.js';
import { plakatTextur } from './013_hundesachen.js';

const PI = Math.PI;

// ---------------------------------------------------------------- Schilf
registriereRequisit({
  name: 'schilf', aliase: ['reeds', 'schilfrohr', 'schilfbusch'],
  beschreibung: 'Dichter Schilfbusch am Ufer (Ursprung unten Mitte, Breite entlang x): Halme, Blätter und Rohrkolben – man kann sich dahinter verstecken; mit „oeffnen“ (oder „offen“) biegen sich die Halme in der Mitte zur Seite, wie von Händen beiseitegeschoben.',
  groesse: 1.5, griff: 'beide',
  parameter: {
    breite: { typ: 'zahl', min: 0.4, max: 8, standard: 1.8, beschreibung: 'Breite in m (entlang x)' },
    tiefe: { typ: 'zahl', min: 0.2, max: 3, standard: 0.6, beschreibung: 'Tiefe in m (entlang z)' },
    hoehe: { typ: 'zahl', min: 0.4, max: 3, standard: 1.5, beschreibung: 'Höhe der Halme in m (ein Kind ist 1.38 m)' },
    dichte: { typ: 'zahl', min: 5, max: 200, standard: 85, beschreibung: 'Halme pro m² (85 = dicht genug, um ein sitzendes Kind zu verstecken)' },
    offen: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: '0 = geschlossen, 1 = in der Mitte weit auseinandergebogen (Effekt „oeffnen“ macht es live)' },
    luecke: { typ: 'zahl', min: 0.1, max: 1, standard: 0.5, beschreibung: 'Anteil der Breite, der sich öffnet' },
    farbe: { typ: 'farbe', standard: '#5f9a3a', beschreibung: 'Halme' },
    kolben: { typ: 'bool', standard: true, beschreibung: 'braune Rohrkolben an den Spitzen' },
    kolbenfarbe: { typ: 'farbe', standard: '#6b4426' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const r = ctx.zufall;
    const g = new THREE.Group();
    const B = o.breite, T = o.tiefe, H = o.hoehe;
    const n = Math.max(8, Math.min(700, Math.round(B * T * o.dichte)));
    const nb = Math.round(n * 0.9);
    const halme = Array.from({ length: n }, (_, i) => ({
      x: (r() - 0.5) * B, z: (r() - 0.5) * T, h: H * (0.72 + 0.4 * r()), d: 0.016 + 0.012 * r(),
      lx: (r() - 0.5) * 0.16, lz: (r() - 0.5) * 0.16, ton: r(), kolben: i % 3 === 0,
    }));
    const blaetter = Array.from({ length: nb }, () => ({
      x: (r() - 0.5) * B, z: (r() - 0.5) * T, h: H * (0.5 + 0.45 * r()), b: 0.05 + 0.035 * r(),
      az: r() * PI * 2, neig: 0.15 + 0.35 * r(), ton: r(),
    }));
    const halmGeo = new THREE.CylinderGeometry(0.35, 1, 1, 5, 1); halmGeo.translate(0, 0.5, 0);
    const blattGeo = new THREE.PlaneGeometry(1, 1, 1, 3); blattGeo.translate(0, 0.5, 0);
    { // Blatt läuft spitz zu
      const p = blattGeo.attributes.position;
      for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - 0.85 * p.getY(i)));
      blattGeo.computeVertexNormals();
    }
    const kolbenGeo = new THREE.CylinderGeometry(1, 1, 1, 7); kolbenGeo.translate(0, 0.5, 0);
    const matH = bau.material('#ffffff', { rau: 0.9 });
    const matB = bau.material('#ffffff', { rau: 0.85, seite: 'beide' });
    const mH = new THREE.InstancedMesh(halmGeo, matH, n);
    const mB = new THREE.InstancedMesh(blattGeo, matB, nb);
    const nk = halme.filter((h) => h.kolben).length;
    const mK = o.kolben && nk ? new THREE.InstancedMesh(kolbenGeo, bau.material(o.kolbenfarbe, { rau: 0.9 }), nk) : null;
    const grund = new THREE.Color(o.farbe), C = new THREE.Color();
    halme.forEach((h, i) => mH.setColorAt(i, C.copy(grund).offsetHSL((h.ton - 0.5) * 0.04, 0, (h.ton - 0.5) * 0.12)));
    blaetter.forEach((b, i) => mB.setColorAt(i, C.copy(grund).offsetHSL(0.02 + (b.ton - 0.5) * 0.04, 0.05, (b.ton - 0.5) * 0.14 + 0.03)));
    for (const m of [mH, mB, mK]) if (m) { m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; g.add(m); }
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), P = new THREE.Vector3(), TIP = new THREE.Vector3();
    const halb = Math.max(0.15, (B * o.luecke) / 2);
    const biege = (x, i) => {
      const seite = Math.abs(x) < 1e-3 ? (i % 2 ? 1 : -1) : Math.sign(x);
      const nah = Math.max(0, 1 - Math.abs(x) / (halb + 0.3));
      return { seite, nah: Math.pow(nah, 0.6) };
    };
    g.userData.oeffnen = (k) => {
      halme.forEach((h, i) => {
        const { seite, nah } = biege(h.x, i);
        const w = k * 0.95 * nah;
        // nach außen biegen (um z) und etwas nach hinten (um x); Fuß rückt mit auseinander
        E.set(h.lx - 0.25 * w * Math.abs(seite) * 0.3, 0, h.lz - seite * w, 'XYZ');
        Q.setFromEuler(E);
        P.set(h.x + seite * 0.12 * k * nah, 0, h.z);
        S.set(h.d, h.h, h.d);
        M.compose(P, Q, S); mH.setMatrixAt(i, M);
      });
      blaetter.forEach((b, i) => {
        const { seite, nah } = biege(b.x, i + 7);
        const w = k * 0.9 * nah;
        E.set(b.neig * Math.cos(b.az), b.az, b.neig * Math.sin(b.az) - seite * w, 'XYZ');
        Q.setFromEuler(E);
        P.set(b.x + seite * 0.12 * k * nah, 0, b.z);
        S.set(b.b, b.h, 1);
        M.compose(P, Q, S); mB.setMatrixAt(i, M);
      });
      if (mK) {
        let j = 0;
        halme.forEach((h, i) => {
          if (!h.kolben) return;
          const { seite, nah } = biege(h.x, i);
          const w = k * 0.95 * nah;
          E.set(h.lx - 0.25 * w * 0.3, 0, h.lz - seite * w, 'XYZ');
          Q.setFromEuler(E);
          TIP.set(0, h.h * 0.86, 0).applyQuaternion(Q);
          P.set(h.x + seite * 0.12 * k * nah + TIP.x, TIP.y, h.z + TIP.z);
          S.set(0.032, 0.2, 0.032);
          M.compose(P, Q, S); mK.setMatrixAt(j++, M);
        });
        mK.instanceMatrix.needsUpdate = true;
      }
      mH.instanceMatrix.needsUpdate = true; mB.instanceMatrix.needsUpdate = true;
    };
    g.userData.offen_standard = o.offen;
    g.userData.oeffnen(o.offen);
    if (mH.instanceColor) mH.instanceColor.needsUpdate = true;
    if (mB.instanceColor) mB.instanceColor.needsUpdate = true;
    return g;
  },
  animiere: grund013,
});

// ---------------------------------------------------------------- Parklaterne (mit Vermisst-Plakat)
registriereRequisit({
  name: 'parklaterne', aliase: ['laternenpfahl', 'lamp_post'],
  beschreibung: 'Altmodische Parklaterne (≈ 3.3 m): dunkelgrüner Mast mit Sockel und Glaskopf, der in Dämmerung und Nacht warm leuchtet (auf Wunsch mit echtem Licht); mit „plakat“ klebt ein Vermisst-Plakat in Kinder-Augenhöhe vorn am Mast (Buddys Bild, Abreißzettel mit „Finn“).',
  groesse: 3.3, griff: 'beide',
  parameter: {
    hoehe: { typ: 'zahl', min: 1.5, max: 6, standard: 3.3, beschreibung: 'Höhe in m' },
    farbe: { typ: 'farbe', standard: '#2f4a3a', beschreibung: 'Mast und Laternenkopf (dunkelgrün)' },
    licht: { typ: 'zahl', min: 0, max: 30, standard: 0, beschreibung: 'echtes warmes Licht (Stärke; 0 = nur der leuchtende Glaskopf) – höchstens 2–3 Lichter pro Szene, kostet Rechenzeit' },
    plakat: { typ: 'bool', standard: false, beschreibung: 'Vermisst-Plakat vorn am Mast' },
    plakat_hoehe: { typ: 'zahl', min: 0.3, max: 2.5, standard: 0.95, beschreibung: 'Unterkante des Plakats über dem Boden (m) – 0.95 = Augenhöhe eines Kinds' },
    ueberschrift: { typ: 'text', max_laenge: 16, standard: 'MISSING', beschreibung: 'Überschrift des Plakats' },
    name: { typ: 'text', max_laenge: 14, standard: 'BUDDY', beschreibung: 'Name auf dem Plakat' },
    text: { typ: 'text', max_laenge: 80, standard: 'Golden-brown puppy with a red collar', beschreibung: 'Beschreibung auf dem Plakat (höchstens 2 Zeilen)' },
    schraeg: { typ: 'zahl', min: -30, max: 30, standard: -4, beschreibung: 'Plakat leicht schief (Grad)' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const g = new THREE.Group();
    const Hh = o.hoehe, f = o.farbe;
    const metall = { rau: 0.45, metall: 0.35 };
    g.add(bau.klotz(0.34, 0.22, 0.34, f, [0, 0, 0], { rund: 0.03, ...metall }));
    g.add(bau.zylinder(0.13, 0.16, 0.3, f, { pos: [0, 0.37, 0], segmente: 12, ...metall }));
    const mastH = Hh - 0.9;
    g.add(bau.zylinder(0.065, 0.085, mastH, f, { pos: [0, 0.5 + mastH / 2, 0], segmente: 12, ...metall }));
    for (const y of [0.55, 0.5 + mastH - 0.05]) g.add(bau.zylinder(0.1, 0.1, 0.06, f, { pos: [0, y, 0], segmente: 12, ...metall }));
    // Laternenkopf: Glas (leuchtet nachts), Rahmen, Dach mit Kugel
    const kopfY = 0.5 + mastH;
    g.add(bau.klotz(0.3, 0.06, 0.3, f, [0, kopfY, 0], metall));
    const glas = new THREE.MeshStandardMaterial({ color: new THREE.Color('#fff3cf'), emissive: new THREE.Color('#ffcf7a'), emissiveIntensity: 0.15, roughness: 0.3 });
    if (ctx.leuchtend) ctx.leuchtend(glas, { tag: 0.15, nacht: 3.2 });
    const gl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.38, 0.3), glas); gl.position.set(0, kopfY + 0.06 + 0.19, 0); gl.castShadow = false; g.add(gl);
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(bau.klotz(0.035, 0.4, 0.035, f, [x * 0.15, kopfY + 0.05, z * 0.15], metall));
    const dach = new THREE.Mesh(new THREE.ConeGeometry(0.29, 0.22, 4), bau.material(f, metall)); dach.rotation.y = PI / 4; dach.position.set(0, kopfY + 0.55, 0); dach.castShadow = true; g.add(dach);
    const kugel = bau.kugel(0.045, f, { detail: 1, ...metall }); kugel.position.set(0, kopfY + 0.7, 0); g.add(kugel);
    if (o.licht > 0) {
      const l = new THREE.PointLight('#ffcf8a', o.licht, 9, 1.6);
      l.position.set(0, kopfY + 0.2, 0); g.add(l);
    }
    if (o.plakat) {
      const B = 0.42, H = 0.594;
      const blatt = new THREE.Mesh(new THREE.PlaneGeometry(B, H), new THREE.MeshStandardMaterial({ map: plakatTextur(ctx, { ueberschrift: o.ueberschrift, name: o.name, text: o.text, papier: '#fffdf4' }), roughness: 0.85, side: THREE.DoubleSide }));
      blatt.receiveShadow = true; blatt.castShadow = false;
      const dreh = new THREE.Group(); dreh.position.set(0, o.plakat_hoehe + H / 2, 0.092); dreh.rotation.z = (o.schraeg * PI) / 180; dreh.add(blatt);
      g.add(dreh);
    }
    return g;
  },
  animiere: grund013,
});

// ---------------------------------------------------------------- zerknülltes Papier
registriereRequisit({
  name: 'papierknaeuel', aliase: ['papierkugel', 'paper_ball', 'papierball'],
  beschreibung: 'Zerknüllte Zeichenblätter (misslungene Bilder mit Bleistift-Krakeln) – eins oder mehrere um den Platz verstreut („anzahl“, „streuung“).',
  groesse: 0.4, griff: 'hand', halte_versatz: [0, 0.03, 0.05],
  parameter: {
    anzahl: { typ: 'ganzzahl', min: 1, max: 14, standard: 5, beschreibung: 'wie viele Knäuel' },
    streuung: { typ: 'zahl', min: 0, max: 3, standard: 0.6, beschreibung: 'verstreut im Umkreis von so vielen Metern' },
    ball: { typ: 'zahl', min: 0.04, max: 0.4, standard: 0.11, beschreibung: 'Durchmesser eines Knäuels (m)' },
    farbe: { typ: 'farbe', standard: '#fbf8ef', beschreibung: 'Papier' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const r = ctx.zufall;
    const g = new THREE.Group();
    const tex = bau.canvasTextur(`013|knaeuel|${o.farbe}`, 256, 256, (x, b, h, zr) => {
      x.fillStyle = o.farbe; x.fillRect(0, 0, b, h);
      x.strokeStyle = 'rgba(58,50,48,0.55)'; x.lineWidth = 4; x.lineCap = 'round';
      for (let i = 0; i < 9; i++) {
        x.beginPath(); let px = zr() * b, py = zr() * h; x.moveTo(px, py);
        for (let k = 0; k < 5; k++) { px += (zr() - 0.5) * 90; py += (zr() - 0.5) * 90; x.lineTo(px, py); }
        x.stroke();
      }
      x.fillStyle = 'rgba(208,144,62,0.45)'; for (let i = 0; i < 4; i++) { x.beginPath(); x.ellipse(zr() * b, zr() * h, 20 + zr() * 30, 12 + zr() * 20, zr() * 3, 0, 7); x.fill(); }
      x.fillStyle = 'rgba(227,38,31,0.5)'; x.fillRect(zr() * b * 0.7, zr() * h * 0.7, 40, 10);
    });
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: tex, roughness: 0.95, flatShading: true });
    // zerknitterte Kugel: Ikosaeder, Ecken nach ihrer Lage verbeult (gleiche Ecke → gleicher Versatz)
    const geo = new THREE.IcosahedronGeometry(0.5, 1);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const h = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
      const k = 0.78 + 0.34 * (h - Math.floor(h));
      p.setXYZ(i, x * k, y * k * 0.92, z * k);
    }
    geo.computeVertexNormals();
    for (let i = 0; i < o.anzahl; i++) {
      const m = new THREE.Mesh(geo, mat);
      const s = o.ball * (0.8 + 0.4 * r());
      const a = r() * PI * 2, d = i === 0 ? 0 : o.streuung * Math.sqrt(0.15 + 0.85 * r());
      m.scale.setScalar(s);
      m.position.set(Math.cos(a) * d, s * 0.44, Math.sin(a) * d);
      m.rotation.set(r() * 6.28, r() * 6.28, r() * 6.28);
      m.castShadow = true; m.receiveShadow = true;
      g.add(m);
    }
    return g;
  },
  animiere: grund013,
});
