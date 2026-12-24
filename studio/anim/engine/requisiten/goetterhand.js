// Requisit „goetterhand“ (dazugekommen am 23.12.2026 für Film 081 „The Gods Made My Match“ – allgemein für eigene
// Götter nutzbar, Kat. 3): riesige Hand aus leuchtenden, halb durchsichtigen Goldwürfeln, die aus einer Wolke greift.
//   Handfläche aus 4 × 4 Würfeln, vier Finger mit je drei Gliedern, Daumen; der Unterarm löst sich nach oben in
//   schwebende Goldwürfel auf und steckt (abschaltbar) in einer warm leuchtenden Wolke. Jeder Würfel = heller Kern in
//   einer gläsernen Hülle – nachts glüht die Hand im Bloom.
//   Haltungen: „offen“ (flach, Finger leicht gespreizt), „formen“ (gewölbt wie um Lehm), „zeigen“ (Zeigefinger).
//   Wechsel zwischen „haltung“ und „haltung2“ mit dem Effekt „oeffnen“ (0 → 1, federt nach), bewegen mit „bewegen“.
//   Grundlage: Finger zeigen nach unten, Handfläche nach vorn (+Z); Ursprung = unterster Punkt der Hand (Mitte).
//   „groesse“ 1 = etwa 6 m von den Fingerspitzen bis zum Handgelenk.
//
// Alles rein zeitabhängig: grundzustand() setzt die Haltung jedes Bild neu (Leerlauf-Atmen aus der Filmzeit), erst
// danach wirkt „oeffnen“; die schwebenden Würfel sind eine Formel der Zeit.

import { registriereRequisit } from '../registry.js';
import { grundzustand } from '../bibliothek/teile.js';
import { hellig } from '../farben.js';

const W = 0.62, LUECKE = 0.06, P = W + LUECKE;       // Würfel der Handfläche (m) und Raster
const FINGER_W = 0.56;
// Glieder je Finger (m): Zeige-, Mittel-, Ring-, kleiner Finger
const GLIEDER = [[1.0, 0.7, 0.55], [1.1, 0.78, 0.6], [1.02, 0.72, 0.56], [0.78, 0.55, 0.45]];
const DAUMEN = [0.9, 0.72, 0.55];

// Haltungen: je Finger [Grundgelenk, Mittelgelenk, Endgelenk] (Beugung zur Handfläche, rad), Spreizung je Finger
// (rad, + = vom Mittelfinger weg), Daumen [Abspreizen, Beugen, Beugen, Beugen]
const HALTUNGEN = {
  offen: { beugen: [[0.06, 0.06, 0.04], [0.05, 0.05, 0.04], [0.06, 0.06, 0.04], [0.08, 0.08, 0.05]], spreizen: [0.12, 0.02, -0.08, -0.18], daumen: [0.62, 0.1, 0.12, 0.1] },
  formen: { beugen: [[0.5, 0.62, 0.4], [0.55, 0.66, 0.42], [0.58, 0.7, 0.44], [0.62, 0.72, 0.46]], spreizen: [0.04, 0.0, -0.03, -0.06], daumen: [0.32, 0.55, 0.45, 0.35] },
  zeigen: { beugen: [[0.04, 0.04, 0.02], [1.35, 1.55, 0.9], [1.4, 1.55, 0.9], [1.4, 1.5, 0.85]], spreizen: [0.04, 0.0, -0.04, -0.08], daumen: [0.18, 0.9, 0.7, 0.5] },
};

const glatt = (u) => { const x = u < 0 ? 0 : u > 1 ? 1 : u; return x * x * (3 - 2 * x); };

registriereRequisit({
  name: 'goetterhand', aliase: ['goetter_hand', 'lichthand', 'god_hand'],
  beschreibung: 'Riesige Götterhand aus leuchtenden, halb durchsichtigen Goldwürfeln (1 = etwa 6 m), greift aus einer warm leuchtenden Wolke; Haltung „offen“, „formen“ oder „zeigen“, „seite“ links/rechts, Haltungswechsel zu „haltung2“ mit dem Effekt „oeffnen“, bewegen mit „bewegen“ (Ursprung = unterster Punkt der Hand).',
  groesse: 6, griff: 'beide',
  parameter: {
    seite: { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts', beschreibung: 'rechte oder linke Hand (rechts: Daumen im Bild links, solange die Handfläche zur Kamera zeigt)' },
    haltung: { typ: 'wahl', werte: ['offen', 'formen', 'zeigen'], standard: 'offen', beschreibung: 'Haltung am Anfang' },
    haltung2: { typ: 'wahl', werte: ['offen', 'formen', 'zeigen'], standard: 'formen', beschreibung: 'Haltung, zu der der Effekt „oeffnen“ wechselt' },
    wechsel: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'Grundzustand zwischen „haltung“ (0) und „haltung2“ (1)' },
    neigung: { typ: 'winkel', standard: 0, beschreibung: 'Hand zur Seite der Handfläche kippen (Grad, um den Ursprung): 0 = Finger zeigen nach unten, 90 = Finger zeigen nach vorn (Handfläche nach oben), −40 = Fingerspitzen nach hinten' },
    arm: { typ: 'zahl', min: 0, max: 12, standard: 3.5, beschreibung: 'sichtbarer Unterarm über der Hand (m bei „groesse“ 1), löst sich nach oben in Würfel auf' },
    wolke: { typ: 'bool', standard: true, beschreibung: 'leuchtende Wolke um das obere Ende des Arms (die Hand kommt aus den Wolken)' },
    farbe: { typ: 'farbe', standard: '#ffc23d', beschreibung: 'Gold der Würfel' },
    wolkenfarbe: { typ: 'farbe', standard: '#e9d3a6', beschreibung: 'Farbe der Wolke (von innen golden beleuchtet)' },
    durchsichtig: { typ: 'zahl', min: 0.1, max: 1, standard: 0.55, beschreibung: 'Deckkraft der gläsernen Würfelhüllen (1 = undurchsichtig)' },
    leuchten: { typ: 'zahl', min: 0, max: 3, standard: 1, beschreibung: 'Glühen der Würfel (nachts im Bloom; 0 = matt)' },
    licht: { typ: 'zahl', min: 0, max: 4, standard: 1, beschreibung: 'warmes Licht vor der Handfläche auf die Umgebung (0 = keins, spart Rechenzeit)' },
    schweben: { typ: 'ganzzahl', min: 0, max: 120, standard: 28, beschreibung: 'kleine Goldwürfel, die vom Arm aufsteigen' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const r = ctx.zufall;
    const sx = o.seite === 'links' ? -1 : 1;           // rechte Hand: Daumen bei −X (Bild links), links gespiegelt
    const root = new THREE.Group();
    const lage = new THREE.Group();                      // Kippen um den Ursprung (unterster Punkt)
    root.add(lage);
    const hand = new THREE.Group();
    lage.add(hand);

    const gold = new THREE.Color(o.farbe);
    const kernFarbe = new THREE.Color(hellig(o.farbe, 0.18));
    const huelleMat = new THREE.MeshStandardMaterial({ color: gold, metalness: 0.25, roughness: 0.32, emissive: gold, emissiveIntensity: 0.14 * o.leuchten, transparent: o.durchsichtig < 1, opacity: o.durchsichtig, depthWrite: o.durchsichtig >= 1 });
    const kernMat = new THREE.MeshStandardMaterial({ color: kernFarbe, roughness: 0.5, emissive: kernFarbe, emissiveIntensity: 0.5 * o.leuchten });
    const wuerfelGeo = (b, h, t, rund) => bau.kiste(b, h, t, '#ffffff', { rund }).geometry;

    /** Ein Glas-Würfel mit leuchtendem Kern, Mitte bei (x, y, z) im Elternteil. */
    function wuerfel(eltern, b, h, t, x, y, z, deck = 1) {
      const rund = 0.12 * Math.min(b, h, t);
      const huelle = new THREE.Mesh(wuerfelGeo(b, h, t, rund), deck < 1 ? huelleMat.clone() : huelleMat);
      if (deck < 1) { huelle.material.opacity = o.durchsichtig * deck; huelle.material.transparent = true; huelle.material.depthWrite = false; }
      huelle.position.set(x, y, z); huelle.castShadow = false; huelle.receiveShadow = false;
      const kern = new THREE.Mesh(wuerfelGeo(0.66 * b, 0.66 * h, 0.66 * t, 0.12 * 0.66 * Math.min(b, h, t)), deck < 1 ? kernMat.clone() : kernMat);
      if (deck < 1) { kern.material.transparent = true; kern.material.opacity = deck; kern.material.depthWrite = false; }
      kern.position.set(x, y, z); kern.castShadow = false; kern.receiveShadow = false;
      huelle.userData.keine_verdeckung = true; kern.userData.keine_verdeckung = true;
      huelle.renderOrder = 1;
      eltern.add(kern, huelle);
      return huelle;
    }

    // ------------------------------------------------ Handfläche: 4 × 4 Würfel, oben das Handgelenk (y = 4P)
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const x = sx * (-1.5 * P + i * P);
      wuerfel(hand, W, W, W, x, (j + 0.5) * P, 0);
    }
    // ------------------------------------------------ Finger (Zeigefinger auf der Daumenseite)
    const gelenke = [];   // je Finger: [Grund, Mitte, Ende] (Gruppen)
    GLIEDER.forEach((laengen, f) => {
      const x = sx * (-1.5 * P + f * P);
      const grund = new THREE.Group(); grund.position.set(x, -LUECKE / 2, 0); hand.add(grund);
      let eltern = grund;
      const kette = [];
      laengen.forEach((L, k) => {
        const gel = k === 0 ? grund : new THREE.Group();
        if (k > 0) { gel.position.set(0, -(laengen[k - 1] + LUECKE), 0); eltern.add(gel); }
        const breite = FINGER_W * (1 - 0.07 * k);
        wuerfel(gel, breite, L, breite, 0, -L / 2, 0);
        kette.push(gel);
        eltern = gel;
      });
      gelenke.push(kette);
    });
    // ------------------------------------------------ Daumen: seitlich unten an der Handfläche
    const daumenBasis = new THREE.Group();
    daumenBasis.position.set(sx * (-2 * P - 0.05), 1.15 * P, 0.1);
    hand.add(daumenBasis);
    const daumen = [];
    {
      let eltern = daumenBasis;
      DAUMEN.forEach((L, k) => {
        const gel = k === 0 ? daumenBasis : new THREE.Group();
        if (k > 0) { gel.position.set(0, -(DAUMEN[k - 1] + LUECKE), 0); eltern.add(gel); }
        const breite = 0.6 * (1 - 0.08 * k);
        wuerfel(gel, breite, L, breite, 0, -L / 2, 0);
        daumen.push(gel);
        eltern = gel;
      });
    }
    // ------------------------------------------------ Unterarm: 3 Würfel breit, löst sich nach oben auf
    const armGruppe = new THREE.Group(); hand.add(armGruppe);
    const reihen = Math.max(0, Math.round(o.arm / P));
    const armOben = 4 * P + reihen * P;
    for (let j = 0; j < reihen; j++) {
      const u = (j + 0.5) / Math.max(1, reihen);
      for (let i = 0; i < 3; i++) {
        if (u > 0.55 && r() < (u - 0.55) * 1.4) continue;      // oben fehlen immer mehr Würfel
        const deck = 1 - 0.75 * glatt((u - 0.35) / 0.65);
        const s = 1 - 0.18 * u;
        wuerfel(armGruppe, W * s, W * s, W * s, sx * (-P + i * P) + (r() - 0.5) * 0.12 * u, 4 * P + (j + 0.5) * P, (r() - 0.5) * 0.12 * u, deck);
      }
    }
    // ------------------------------------------------ schwebende Würfel (steigen vom Arm auf, Formel der Zeit)
    let schwebend = null;
    const schwebeDaten = [];
    if (o.schweben > 0) {
      for (let i = 0; i < o.schweben; i++) schwebeDaten.push({ x: (r() - 0.5) * 3 * P, z: (r() - 0.5) * 1.2 * P, y0: 2 * P + r() * (armOben - 2 * P + 1.5), v: 0.25 + r() * 0.45, ph: r() * 6.28, s: 0.12 + r() * 0.16, dreh: r() * 3 });
      schwebend = new THREE.InstancedMesh(wuerfelGeo(1, 1, 1, 0.12), kernMat, o.schweben);
      schwebend.frustumCulled = false; schwebend.castShadow = false; schwebend.receiveShadow = false;
      schwebend.userData.keine_verdeckung = true;
      schwebend.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      schwebend.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);
      hand.add(schwebend);
    }
    // ------------------------------------------------ Wolke um das obere Ende des Arms
    if (o.wolke) {
      const wolkenMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.wolkenfarbe), roughness: 1, emissive: new THREE.Color(o.wolkenfarbe), emissiveIntensity: 0.22, fog: false });
      const kugel = new THREE.IcosahedronGeometry(1, 2);
      const wy = armOben - 0.2 * P;
      for (const [dx, dy, dz, s] of [[0, 0.45, 0, 1.35], [1.3, 0.1, 0.3, 1.0], [-1.35, 0.15, 0.2, 1.05], [0.6, 1.1, -0.5, 1.0], [-0.7, 1.0, 0.5, 0.9], [2.2, 0.45, -0.6, 0.75], [-2.2, 0.5, -0.4, 0.8], [0.2, -0.05, 0.95, 0.8]]) {
        const k = new THREE.Mesh(kugel, wolkenMat);
        k.position.set(dx, wy + dy, dz); k.scale.setScalar(s); k.castShadow = false; k.receiveShadow = false; k.userData.keine_verdeckung = true;
        hand.add(k);
      }
    }
    // ------------------------------------------------ warmes Licht vor der Handfläche
    let licht = null;
    if (o.licht > 0) {
      licht = new THREE.PointLight(gold, 6 * o.licht, 22, 2);
      licht.position.set(0, 0.6 * P, 3.4);   // vor und unter der Handfläche: leuchtet auf das, was sie formt
      hand.add(licht);
    }

    // ------------------------------------------------ Haltung (rein aus k und der Filmzeit)
    const A = HALTUNGEN[o.haltung] || HALTUNGEN.offen, Bz = HALTUNGEN[o.haltung2] || HALTUNGEN.formen;
    const mix = (a, b, k) => a + (b - a) * k;
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3();
    function setzeHaltung(k, t, schweben = true) {
      const kk = Math.max(-0.1, Math.min(1.1, k));
      gelenke.forEach((kette, f) => {
        const atem = 0.035 * Math.sin(t * 1.3 + f * 0.7);
        kette.forEach((gel, j) => {
          gel.rotation.x = -(mix(A.beugen[f][j], Bz.beugen[f][j], kk) + atem * (j === 0 ? 1 : 0.6));
        });
        kette[0].rotation.z = -sx * mix(A.spreizen[f], Bz.spreizen[f], kk);
      });
      daumenBasis.rotation.z = -sx * mix(A.daumen[0], Bz.daumen[0], kk);
      daumen.forEach((gel, j) => { gel.rotation.x = -mix(A.daumen[j + 1], Bz.daumen[j + 1], kk); });
      if (schweben) hand.position.set(0.04 * Math.sin(t * 0.7), 0, 0.05 * Math.sin(t * 0.55 + 1));   // leichtes Schweben
      else hand.position.set(0, 0, 0);
      if (schwebend) {
        const hoehe = armOben + 2.2 - 2 * P;
        schwebeDaten.forEach((d, i) => {
          const y = 2 * P + (((d.y0 - 2 * P + d.v * t) % hoehe) + hoehe) % hoehe;
          const u = (y - 2 * P) / hoehe;
          const s = d.s * Math.sin(Math.PI * Math.min(1, u * 1.15));
          V.set(d.x + 0.25 * Math.sin(t * 0.8 + d.ph), y, d.z + 0.2 * Math.cos(t * 0.6 + d.ph));
          Q.setFromEuler(E.set(d.dreh + t * 0.6, t * 0.9 + d.ph, 0));
          S.setScalar(Math.max(1e-4, s));
          M.compose(V, Q, S); schwebend.setMatrixAt(i, M);
        });
        schwebend.instanceMatrix.needsUpdate = true;
      }
      if (licht) licht.intensity = 6 * o.licht * (0.9 + 0.1 * Math.sin(t * 2.1));
    }
    root.userData.t = 0;
    root.userData.offen_standard = o.wechsel;
    setzeHaltung(o.wechsel, 0, false);

    // Ursprung = unterster Punkt der Anfangshaltung (Mitte); danach kippen
    hand.updateMatrixWorld(true);
    const box = new THREE.Box3();
    hand.traverse((m) => { if (m.isMesh && !m.isInstancedMesh && m.geometry.type !== 'IcosahedronGeometry') box.expandByObject(m); });
    const versatz = new THREE.Vector3(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2);
    lage.rotation.x = -((o.neigung || 0) * Math.PI) / 180;
    root.userData.oeffnen = (k) => { setzeHaltung(k, root.userData.t); hand.position.add(versatz); };
    root.userData.oeffnen(o.wechsel);
    return root;
  },
  animiere(obj, t) {
    // Licht wirft keinen dunklen Schatten: die Laufzeit schaltet nach baue() bei allen Requisiten Schatten ein
    obj.traverse((m) => { if (m.isMesh) { m.castShadow = false; m.receiveShadow = false; } });
    obj.userData.t = t;
    grundzustand(obj);
  },
});
