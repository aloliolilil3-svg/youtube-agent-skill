// Requisit für Film 013 „In dieser Stadt wird jede Zeichnung lebendig“ (auch sonst nutzbar):
//   riesenpizza – riesiges Pizzastück mit Salami (≈ 1 m lang): dicker Rand, geschmolzener Käse mit Käsetropfen an den
//                 Seiten, Salamischeiben. „aufrecht“ (Rand unten, Spitze oben, Belag zur Kamera – so hält man es mit
//                 beiden Armen) oder „flach“ (liegt, Spitze nach vorn). „bissen“ beißt die Spitze ab (0–3).
// animiere() setzt den Grundzustand (Größe nach „zeichnung_lebt“) jedes Bild zurück.

import { registriereRequisit } from '../registry.js';
import { grund013 } from './013_bauteile.js';

const PI = Math.PI;
const L = 1.0, B = 0.8;          // Länge (Rand → Spitze), Breite am Rand

/** Umriss des Stücks in (a = quer, b = vom Rand zur Spitze); bissen schneidet die Spitze bogig ab. */
function umriss(bissen) {
  const pts = [];
  const hw = (b) => (B / 2) * (1 - b / L);
  const bc = bissen > 0 ? L - 0.17 - 0.15 * (bissen - 1) : L;
  // Rand hinten: leichter Bogen nach hinten
  for (let i = 0; i <= 12; i++) { const t = i / 12; const a = B / 2 - B * t; pts.push([a, -0.07 * Math.sin(PI * t)]); }
  // linke Seite hoch
  pts.push([-hw(bc * 0.5), bc * 0.5]);
  if (bissen > 0) {
    const h = hw(bc);
    pts.push([-h, bc]);
    // runde Bissspuren: Kreisbögen, die zum Rand hin einbuchten, mit kleinen Spitzen dazwischen
    const boegen = bissen >= 2 ? 3 : 2;
    const breite = (2 * h) / boegen, tief = 0.035 + 0.012 * bissen;
    for (let k = 0; k < boegen; k++) {
      const a0 = -h + k * breite, a1 = a0 + breite, am = (a0 + a1) / 2;
      const R = (breite * breite / 4 + tief * tief) / (2 * tief), cy = bc - tief + R;
      const w0 = Math.atan2(bc - cy, a0 - am), w1 = Math.atan2(bc - cy, a1 - am);
      for (let i = 1; i <= 8; i++) { const w = w0 + (w1 - w0) * (i / 8); pts.push([am + Math.cos(w) * R, cy + Math.sin(w) * R]); }
    }
    pts.push([h, bc]);
  } else pts.push([0, L]);
  pts.push([hw(bc * 0.5), bc * 0.5]);
  return { pts, bc };
}

registriereRequisit({
  name: 'riesenpizza', aliase: ['pizzastueck', 'riesen_pizzastueck'],
  beschreibung: 'Riesiges Salami-Pizzastück (≈ 1 m): dicker Rand, Käse mit Tropfen, Salamischeiben – „aufrecht“ (Rand unten, zum Halten in beiden Armen) oder „flach“; „bissen“ beißt die Spitze ab.',
  groesse: 1.0, griff: 'beide', halte_versatz: [0, 0.08, 0.16],
  parameter: {
    lage: { typ: 'wahl', werte: ['haengend', 'aufrecht', 'flach'], standard: 'aufrecht', beschreibung: 'haengend = in beiden Armen, Rand oben unterm Kinn, Spitze unten (Gesicht bleibt frei – so fällt sie in die Arme); aufrecht = Rand unten, Spitze oben (zum Abbeißen); flach = liegt, Spitze nach vorn' },
    bissen: { typ: 'ganzzahl', min: 0, max: 3, standard: 0, beschreibung: 'so oft wurde schon abgebissen (Spitze fehlt)' },
    salami: { typ: 'ganzzahl', min: 0, max: 8, standard: 6, beschreibung: 'Anzahl Salamischeiben' },
    neigung: { typ: 'zahl', min: -60, max: 60, standard: 12, beschreibung: 'aufrecht: so viele Grad nach hinten gekippt' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const g = new THREE.Group();
    const stueck = new THREE.Group();          // in Stück-Koordinaten: x = quer, y = Rand → Spitze, z = nach oben (Belag)
    const { pts, bc } = umriss(o.bissen);
    const form = new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b)));
    // Teig
    const teig = new THREE.Mesh(new THREE.ExtrudeGeometry(form, { depth: 0.045, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2, curveSegments: 6 }), bau.material('#e6b468', { rau: 0.85 }));
    teig.castShadow = teig.receiveShadow = true; stueck.add(teig);
    // Käse (etwas kleiner, wellig) mit Tropfen an den Seiten
    const kaesePts = pts.map(([a, b]) => [a * 0.93, b * 0.97 + 0.05]).filter(([, b]) => b > 0.04);
    const kaese = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(kaesePts.map(([a, b]) => new THREE.Vector2(a, b))), { depth: 0.022, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 2 }), bau.material('#ffcf3a', { rau: 0.45 }));
    kaese.position.z = 0.05; kaese.castShadow = true; kaese.receiveShadow = true; stueck.add(kaese);
    const hw = (b) => (B / 2) * (1 - b / L) * 0.95;
    for (const [s, b, l] of [[-1, 0.26, 0.11], [1, 0.38, 0.15], [-1, 0.55, 0.09], [1, 0.66, 0.08]]) {
      if (b > bc - 0.05) continue;
      const tr = bau.kugel(0.03, '#ffcf3a', { detail: 1, rau: 0.4, flach: false }); tr.scale.set(1, l / 0.03, 0.8);
      tr.position.set(s * (hw(b) + 0.005), b - l * 0.55, 0.055); stueck.add(tr);
      const tr2 = bau.kugel(0.026, '#ffcf3a', { detail: 1, rau: 0.4, flach: false }); tr2.position.set(s * (hw(b) + 0.005), b - l * 1.08, 0.055); stueck.add(tr2);
    }
    // Rand: dicker Wulst entlang des hinteren Bogens
    const randKurve = new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => { const t = i / 12; return new THREE.Vector3(B / 2 * 0.98 - B * 0.98 * t, -0.07 * Math.sin(PI * t) + 0.035, 0.06); }));
    const rand = new THREE.Mesh(new THREE.TubeGeometry(randKurve, 24, 0.07, 10, false), bau.material('#d98e3c', { rau: 0.8 }));
    rand.castShadow = rand.receiveShadow = true; stueck.add(rand);
    for (const s of [-1, 1]) { const e = bau.kugel(0.07, '#d98e3c', { detail: 2, rau: 0.8, flach: false }); e.position.set(s * B / 2 * 0.98, 0.035, 0.06); stueck.add(e); }
    for (let i = 0; i < 5; i++) { const t = 0.15 + i * 0.17; const m = bau.kiste(0.07, 0.016, 0.012, '#b8702c', { rau: 0.9 }); m.position.set(B / 2 * 0.98 - B * 0.98 * t, -0.07 * Math.sin(PI * t) + 0.035, 0.128); m.rotation.z = 0.2 * (i % 2 ? 1 : -1); stueck.add(m); }
    // Salami
    const plaetze = [[-0.15, 0.2, 0.085], [0.14, 0.19, 0.08], [0.0, 0.36, 0.08], [-0.08, 0.53, 0.068], [0.08, 0.6, 0.062], [0.0, 0.76, 0.05], [-0.2, 0.08, 0.06], [0.22, 0.09, 0.06]];
    const salamiMat = bau.material('#c8352a', { rau: 0.55 });
    for (let i = 0; i < Math.min(o.salami, plaetze.length); i++) {
      const [a, b, r] = plaetze[i];
      if (b + r > bc - 0.02) continue;
      const sc = bau.zylinder(r, r, 0.016, '#c8352a', { material: salamiMat, segmente: 18 }); sc.rotation.x = PI / 2; sc.position.set(a, b + 0.05, 0.088); sc.castShadow = true; stueck.add(sc);
      for (let k = 0; k < 3; k++) { const w = i * 1.9 + k * 2.2; const f = bau.kugel(r * 0.13, '#8e1f1a', { detail: 0, rau: 0.6 }); f.scale.z = 0.35; f.position.set(a + Math.cos(w) * r * 0.5, b + 0.05 + Math.sin(w) * r * 0.5, 0.097); stueck.add(f); }
    }
    // Käseblasen
    for (const [a, b] of [[-0.1, 0.12], [0.2, 0.3], [-0.16, 0.42], [0.05, 0.47]]) { if (b > bc - 0.06) continue; const k = bau.kugel(0.018, '#ffe07a', { detail: 1, rau: 0.4 }); k.scale.z = 0.5; k.position.set(a, b + 0.05, 0.085); stueck.add(k); }
    // Lage: Stück-Koordinaten (x quer, y zur Spitze, z = Belag) → Requisit (Ursprung unten Mitte, vorne = +Z)
    if (o.lage === 'haengend') {
      // Rand oben auf Höhe der Hände (Hülle sitzt 0.35 × Größe unter den Händen), Spitze nach unten, Belag nach vorn
      stueck.rotation.set((-o.neigung * PI) / 180, 0, PI); stueck.position.set(0, 0.38, 0.02);
    } else if (o.lage === 'flach') {
      stueck.rotation.set(-PI / 2, 0, PI); stueck.position.set(0, 0.012, -L / 2 + 0.07);
    } else {
      stueck.rotation.x = (-o.neigung * PI) / 180; stueck.position.set(0, 0.075, 0);
    }
    g.add(stueck);
    return g;
  },
  animiere: grund013,
});
