// Requisiten für Film 081 Teil 2 „The Gods Made My Match“ – der Wald des Riesen (auch sonst nutzbar):
//   waldbaum    – eckiger Waldbaum wie im Ort „wald“ (Zeder aus Stufen-Kegeln oder Laubbaum): wird gefällt
//                 (Effekt „baum_faellt“: kippt um den Stumpf in seine „fallrichtung“) oder wächst nach (Effekt
//                 „oeffnen“: wächst mit Überschwingen von „wuchs“ auf volle Größe).
//   baeumchen   – winzige Klötzchen-Zeder mit Wurzelballen, leuchtet grün (der letzte Baum in der Faust des Riesen).
//   riesensaege – riesige Zwei-Mann-Säge (≈ 6 m Stahlblatt mit Zähnen, rote Griffe); „saegen“ = Hin und Her in
//                 Sägezügen pro Sekunde (0 = still, z. B. beim Tragen über dem Kopf mit "an": "max.haende").
// Alles rein zeitabhängig: animiere() stellt Wachsen/Fällen jedes Bild auf den Grundzustand, erst danach wirken die
// Effekte; das Sägen ist eine Formel der Filmzeit.

import { registriereRequisit } from '../registry.js';
import { grundzustand, TX } from '../bibliothek/teile.js';
import { hellig } from '../farben.js';

const PI = Math.PI;

// ================================================================ waldbaum
registriereRequisit({
  name: 'waldbaum', aliase: ['faellbaum', 'zeder', 'nachwachsender_baum', 'forest_tree'],
  beschreibung: 'Eckiger Waldbaum wie im Ort „wald“ (Zeder aus Stufen-Kegeln oder Laubbaum mit Rindenstamm): wird mit dem Effekt „baum_faellt“ gefällt (kippt um den Stumpf in seine „fallrichtung“ und kracht ins Gras) oder wächst mit „oeffnen“ nach (von „wuchs“ mit Überschwingen auf volle Größe).',
  groesse: 6.5, griff: 'beide',
  parameter: {
    art: { typ: 'wahl', werte: ['zeder', 'laub'], standard: 'zeder', beschreibung: 'Zeder (drei, vier Stufen-Kegel) oder Laubbaum (Kronen-Kugeln)' },
    hoehe: { typ: 'zahl', min: 1.5, max: 16, standard: 6.5, beschreibung: 'Höhe bis zur Spitze (m)' },
    wuchs: { typ: 'zahl', min: 0, max: 1, standard: 1, beschreibung: 'Grundzustand der Größe (0 = noch nicht da, 1 = ausgewachsen); der Effekt „oeffnen“ lässt ihn auf volle Größe wachsen (federt nach)' },
    gefaellt: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'Grundzustand: 0 = steht, 1 = liegt gefällt neben seinem Stumpf' },
    fallrichtung: { typ: 'winkel', standard: 90, beschreibung: 'wohin er fällt (Grad im Requisit: 0 = nach vorn/+Z, 90 = nach +X, −90 = nach −X)' },
    stumpf: { typ: 'zahl', min: 0.15, max: 1.5, standard: 0.45, beschreibung: 'Höhe der Schnittstelle über dem Boden (m) – der Stumpf bleibt stehen' },
    farbe: { typ: 'farbe', standard: '#2f7a3b', beschreibung: 'Nadeln/Laub' },
    stamm: { typ: 'farbe', standard: '#6b4426', beschreibung: 'Rinde' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const X = TX(ctx);
    const s = o.hoehe / 6.5;
    const root = new THREE.Group();
    const wachs = new THREE.Group(); root.add(wachs);                 // Wachsen: Skala um den Fuß
    const rinde = bau.material('#ffffff', { map: X.rinde(o.stamm, [1, 2]), rau: 0.95 });
    const holz = bau.material('#e2bf86', { rau: 0.85 });
    const sb = 0.5 * s;                                                 // Stammbreite
    const cut = Math.min(o.stumpf, 1.2 * s);
    // Stumpf (bleibt stehen) mit heller Schnittfläche
    const stumpf = bau.kiste(sb, cut, sb, o.stamm, { material: rinde, pos: [0, cut / 2, 0] });
    wachs.add(stumpf);
    const ring = bau.kiste(sb * 0.86, 0.012, sb * 0.86, '#e2bf86', { material: holz, pos: [0, cut + 0.006, 0] });
    wachs.add(ring);
    // Kipp-Gelenk an der Schnittstelle: dreht um die Achse quer zur Fallrichtung
    const achse = new THREE.Group(); achse.position.y = cut; achse.rotation.y = (o.fallrichtung || 0) * PI / 180; wachs.add(achse);
    const kipp = new THREE.Group(); achse.add(kipp);
    const baum = new THREE.Group(); baum.rotation.y = -achse.rotation.y; kipp.add(baum);   // Baum selbst nicht mitdrehen
    const unten = bau.kiste(sb * 0.86, 0.012, sb * 0.86, '#e2bf86', { material: holz, pos: [0, 0.004, 0] });
    baum.add(unten);
    const gruen = o.farbe;
    if (o.art === 'laub') {
      const h = 3.0 * s - cut;
      baum.add(bau.kiste(sb, h, sb, o.stamm, { material: rinde, pos: [0, h / 2, 0] }));
      const tone = [gruen, hellig(gruen, 0.12), hellig(gruen, -0.1)];
      const kr = [[0, 4.1, 0, 1.75], [0.75, 4.9, 0.3, 1.35], [-0.6, 4.6, -0.35, 1.4]];
      kr.forEach(([x, y, z, r], i) => {
        const k = bau.kugel(r * s, tone[i % 3], { detail: 1, rau: 0.9 });
        k.position.set(x * s, y * s - cut, z * s); baum.add(k);
      });
    } else {
      const h = 2.2 * s - cut;
      baum.add(bau.kiste(sb, h, sb, o.stamm, { material: rinde, pos: [0, h / 2, 0] }));
      const tone = [hellig(gruen, -0.06), gruen, hellig(gruen, 0.08), hellig(gruen, 0.16)];
      // vier Stufen-Kegel (siebeneckig wie im Wald), unten breit, oben spitz
      const stufen = [[1.95, 1.6, 2.0], [1.6, 2.75, 1.85], [1.2, 3.85, 1.7], [0.78, 4.85, 1.65]];
      stufen.forEach(([r, y, hh], i) => {
        const k = bau.zylinder(0.02 * s, r * s, hh * s, tone[i], { segmente: 7, rau: 0.9, flach: true });
        k.position.set(0, (y + hh / 2) * s - cut, 0); k.rotation.y = i * 0.45; baum.add(k);
      });
    }
    root.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    root.userData.oeffnen = (k) => { const v = Math.max(0, k); wachs.scale.setScalar(Math.max(v, 1e-4)); wachs.visible = v > 0.004; };
    root.userData.offen_standard = o.wuchs;
    root.userData.faellen = (w) => { kipp.rotation.x = w * PI / 2; };
    root.userData.faellen_standard = o.gefaellt;
    return root;
  },
  animiere(obj) {
    grundzustand(obj);
    obj.userData.faellen(obj.userData.faellen_standard || 0);
  },
});

// ================================================================ baeumchen
registriereRequisit({
  name: 'baeumchen', aliase: ['setzling', 'mini_zeder', 'letzter_baum', 'sapling'],
  beschreibung: 'Winzige Klötzchen-Zeder (Stufen aus Würfeln) mit braunem Wurzelballen, die von innen grün leuchtet – der letzte kleine Baum, den jemand beschützt (in einer Hand, auf dem Boden eingepflanzt).',
  groesse: 0.5, griff: 'hand',
  parameter: {
    hoehe: { typ: 'zahl', min: 0.1, max: 3, standard: 0.5, beschreibung: 'Höhe mit Wurzelballen (m)' },
    farbe: { typ: 'farbe', standard: '#2f8f3e', beschreibung: 'Nadelgrün' },
    glut: { typ: 'farbe', standard: '#8dff7a', beschreibung: 'Farbe des Leuchtens' },
    leuchten: { typ: 'zahl', min: 0, max: 4, standard: 1, beschreibung: 'wie stark es von innen leuchtet (0 = gar nicht)' },
    erde: { typ: 'bool', standard: true, beschreibung: 'Wurzelballen (false = steckt im Boden)' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const s = o.hoehe / 0.5;
    const g = new THREE.Group();
    const glut = new THREE.Color(o.glut);
    const nadel = (f, k) => { const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(f), roughness: 0.7, emissive: glut, emissiveIntensity: k * o.leuchten }); return m; };
    let y = 0;
    if (o.erde) {
      const ballen = bau.kiste(0.17 * s, 0.09 * s, 0.17 * s, '#6b4a2a', { rund: 0.025 * s, rau: 1, pos: [0, 0.045 * s, 0] });
      g.add(ballen); y = 0.08 * s;
    }
    g.add(bau.kiste(0.045 * s, 0.12 * s, 0.045 * s, '#7a5232', { rau: 0.95, pos: [0, y + 0.06 * s, 0] }));
    // vier Stufen aus flachen Würfeln, oben ein kleiner Spitzenwürfel – Kanten leuchten etwas heller
    const stufen = [[0.32, 0.085, 0.1], [0.25, 0.08, 0.17], [0.18, 0.075, 0.24], [0.11, 0.07, 0.305], [0.05, 0.07, 0.36]];
    const tone = [hellig(o.farbe, -0.08), o.farbe, hellig(o.farbe, 0.08), hellig(o.farbe, 0.15), hellig(o.farbe, 0.22)];
    stufen.forEach(([b, h, yy], i) => {
      const m = new THREE.Mesh(bau.kiste(b * s, h * s, b * s, '#ffffff', { rund: 0.012 * s }).geometry, nadel(tone[i], 0.35 + 0.08 * i));
      m.position.set(0, y + (yy + h / 2) * s, 0); m.rotation.y = i % 2 ? PI / 4 : 0; m.castShadow = true;
      g.add(m);
    });
    // leuchtender Kern (sieht man zwischen den Stufen)
    const kern = new THREE.Mesh(new THREE.IcosahedronGeometry(0.07 * s, 1), new THREE.MeshBasicMaterial({ color: glut, transparent: true, opacity: Math.min(1, 0.55 * o.leuchten) }));
    kern.position.set(0, y + 0.2 * s, 0); kern.visible = o.leuchten > 0; g.add(kern);
    g.traverse((m) => { if (m.isMesh) m.userData.keine_verdeckung = true; });
    return g;
  },
});

// ================================================================ riesensaege
registriereRequisit({
  name: 'riesensaege', aliase: ['saege', 'zwei_mann_saege', 'giant_saw'],
  beschreibung: 'Riesige Zwei-Mann-Säge: langes, unten bauchiges Stahlblatt mit Zähnen und je einem roten Holzgriff an den Enden (läuft entlang x); „saegen“ = Sägezüge hin und her (0 = still – zum Tragen über dem Kopf mit "an": "max.haende", die Unterkante liegt dann auf den Händen).',
  groesse: 1, griff: 'beide', halte_versatz: [0, 0.35, 0],
  parameter: {
    laenge: { typ: 'zahl', min: 1.5, max: 12, standard: 6, beschreibung: 'Länge des Blatts (m)' },
    farbe: { typ: 'farbe', standard: '#c9ced6', beschreibung: 'Stahl' },
    griffe: { typ: 'farbe', standard: '#c0392b', beschreibung: 'Holzgriffe' },
    saegen: { typ: 'zahl', min: 0, max: 4, standard: 0, beschreibung: 'Sägezüge pro Sekunde (0 = still)' },
    hub: { typ: 'zahl', min: 0.05, max: 2, standard: 0.45, beschreibung: 'Weg eines Sägezugs zu jeder Seite (m)' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const L = o.laenge, s = L / 6;
    const root = new THREE.Group();
    const gleit = new THREE.Group(); root.add(gleit);
    // Blatt: oben gerade, unten bauchig mit Sägezähnen (Extrusion), Unterkante der Zähne bei y = 0
    const hE = 0.3 * s, hM = 0.62 * s, zahn = 0.07 * s, schritt = 0.13 * s;
    const form = new THREE.Shape();
    const unten = (x) => hM - hE - (hM - hE) * (1 - Math.pow((2 * x) / L, 2));   // 0 in der Mitte, hM−hE an den Enden
    form.moveTo(-L / 2, unten(-L / 2) + zahn + hE);
    form.lineTo(L / 2, unten(L / 2) + zahn + hE);
    form.lineTo(L / 2, unten(L / 2) + zahn);
    const n = Math.max(4, Math.floor(L / schritt));
    for (let i = 0; i < n; i++) {
      const x1 = L / 2 - ((i + 0.5) * L) / n, x2 = L / 2 - ((i + 1) * L) / n;
      form.lineTo(x1, unten(x1));
      form.lineTo(x2, unten(x2) + zahn);
    }
    form.lineTo(-L / 2, unten(-L / 2) + zahn + hE);
    const blattGeo = new THREE.ExtrudeGeometry(form, { depth: 0.035 * s, bevelEnabled: false, curveSegments: 1 });
    blattGeo.translate(0, 0, -0.0175 * s);
    blattGeo.computeVertexNormals();
    const stahl = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.farbe), metalness: 0.55, roughness: 0.32, side: THREE.DoubleSide });
    const blatt = new THREE.Mesh(blattGeo, stahl); blatt.castShadow = true; blatt.receiveShadow = true;
    gleit.add(blatt);
    // Rücken-Leiste (dunkler) oben auf dem Blatt
    gleit.add(bau.kiste(L * 0.98, 0.06 * s, 0.07 * s, hellig(o.farbe, -0.35), { metall: 0.5, rau: 0.4, pos: [0, (hM - hE) + zahn + hE - 0.03 * s, 0] }));
    // Griffe: Halter aus Metall + rote Holzgriffe (senkrecht) an beiden Enden
    for (const sx of [-1, 1]) {
      const yo = (hM - hE) + zahn + hE;
      gleit.add(bau.kiste(0.12 * s, 0.32 * s, 0.09 * s, hellig(o.farbe, -0.3), { metall: 0.5, rau: 0.4, pos: [sx * (L / 2 - 0.05 * s), yo - 0.12 * s, 0] }));
      const griff = bau.zylinder(0.055 * s, 0.055 * s, 0.62 * s, o.griffe, { segmente: 10, rau: 0.6, pos: [sx * (L / 2 + 0.02 * s), yo + 0.22 * s, 0] });
      gleit.add(griff);
      gleit.add(bau.kugel(0.07 * s, hellig(o.griffe, -0.15), { detail: 1, pos: [sx * (L / 2 + 0.02 * s), yo + 0.55 * s, 0] }));
    }
    root.userData.gleit = gleit;
    root.userData.saegen = o.saegen;
    root.userData.hub = o.hub;
    return root;
  },
  animiere(obj, t) {
    const u = obj.userData;
    u.gleit.position.x = u.saegen > 0 ? u.hub * Math.sin(2 * PI * u.saegen * t) : 0;
  },
});
