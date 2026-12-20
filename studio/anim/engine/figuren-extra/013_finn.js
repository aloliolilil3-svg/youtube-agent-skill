// Aussehen für Film 013 „In dieser Stadt wird alles lebendig, was du zeichnest“ (auch sonst nutzbar), Körper „mensch“:
//   Frisur „stufenschnitt“ (Alias „bacon“) – mittelbraune Stufenfrisur im Bacon-Stil: gewellte, geschichtete
//           Strähnen laufen vom Wirbel nach vorn und fallen als schräger Pony zur Seite (helle/dunkle Streifen
//           wie Speck), Seiten und Nacken in Stufen – Finn.
//   Motiv  „blitz_klein“ – kleiner Blitz auf der linken Brust (Logo-Stelle, frei von Kordeln und Bauchtasche des
//           Kapuzenpullis „kapuzenpulli“ aus 012_kleidung.js).
//
// Finn (Besetzung im Drehbuch):
//   { "alter": "kind", "haare": "stufenschnitt", "haarfarbe": "#8a5a33", "oberteil": "#1e88ff", "motiv": "blitz_klein",
//     "motivfarbe": "weiss", "hose": "#1d1d22", "schuhe": "weiss", "extras": ["kapuzenpulli"] }

import { registriereFrisur, registriereMotiv } from '../registry.js';
import { THREE, kiste, material, gruppe } from '../bau.js';
import { hellig } from '../farben.js';

const oben = (k) => k.mitte + k.h / 2;

// ---------------------------------------------------------------- Frisur „stufenschnitt“
const M = new THREE.Matrix4();
const V_A = new THREE.Vector3(), V_B = new THREE.Vector3(), V_UP = new THREE.Vector3();

/** Flaches Haarstück von Punkt a nach b (Breite b, Dicke d), die flache Seite zeigt nach „aussen“. */
function stueck(a, b, breite, dicke, mat, aussen, laengeExtra = 0.03) {
  V_A.set(...a); V_B.set(...b);
  const l = V_A.distanceTo(V_B) + laengeExtra;
  const r = Math.min(0.022, breite / 2 - 0.002, dicke / 2 - 0.002);
  const m = kiste(breite, dicke, l, '#000', { rund: Math.max(0.004, r), material: mat });
  V_UP.set(...aussen).normalize();
  M.lookAt(V_A, V_B, V_UP);
  m.quaternion.setFromRotationMatrix(M);
  m.position.copy(V_A).add(V_B).multiplyScalar(0.5);
  return m;
}

/** Strähne als Kette flacher Stücke durch die Punkte (abwechselnd hell/dunkel = Speck-Streifen). */
function straehne(punkte, breite, dicke, mats, start, mitte) {
  const teile = [];
  for (let i = 1; i < punkte.length; i++) {
    const a = punkte[i - 1], b = punkte[i];
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    const aussen = [m[0] - mitte[0], m[1] - mitte[1], m[2] - mitte[2]];
    teile.push(stueck(a, b, breite * (1 - 0.08 * i), dicke, mats[(start + i) % mats.length], aussen));
  }
  return teile;
}

registriereFrisur({
  name: 'stufenschnitt', aliase: ['bacon', 'bacon_haare', 'speckfrisur'],
  beschreibung: 'Mittellange Stufenfrisur im Bacon-Stil: gewellte, geschichtete Strähnen mit hellen und dunklen Streifen laufen vom Wirbel nach vorn und fallen als schräger Pony zur Seite (im Bild links), Seiten und Nacken in Stufen – Finn.',
  baue: (c, o) => {
    const k = o.kopf, f = o.farbe, kk = k.h / 0.52, ob = oben(k);
    const B = k.b / 2, T = k.t / 2;
    const mats = [material(f, { rau: 0.68 }), material(hellig(f, 0.16), { rau: 0.68 }), material(hellig(f, -0.14), { rau: 0.7 })];
    const block = (b, h, t, ton, rund = 0.035) => kiste(b, h, t, f, { rund: Math.min(rund * kk, b / 2 - 0.002, h / 2 - 0.002, t / 2 - 0.002), material: mats[ton] });
    const teile = [];
    // Grundkappe (flach, damit die Strähnen darauf liegen), Hinterkopf, Seiten
    const kappe = block(k.b + 0.05 * kk, 0.1 * kk, k.t + 0.05 * kk, 0, 0.045); kappe.position.set(0, ob - 0.015 * kk, -0.006 * kk); teile.push(kappe);
    const hinten = block(k.b + 0.05 * kk, k.h * 0.6, 0.1 * kk, 0, 0.04); hinten.position.set(0, ob - k.h * 0.3 + 0.01 * kk, -T - 0.018 * kk); teile.push(hinten);
    // Nacken in Stufen: drei Spitzen, die nach unten auslaufen
    for (const [x, rz, ton, l] of [[-0.15, 0.22, 2, 0.15], [0, 0, 0, 0.17], [0.15, -0.22, 1, 0.15]]) {
      const n = block(0.15 * kk, l * kk, 0.085 * kk, ton, 0.03); n.position.set(x * kk, ob - k.h * 0.62, -T - 0.03 * kk); n.rotation.set(-0.3, 0, rz); teile.push(n);
    }
    // Seiten: zwei Lagen übereinander (die untere steht etwas ab → Stufen)
    for (const sg of [-1, 1]) {
      const s1 = block(0.065 * kk, k.h * 0.36, k.t * 0.7, 0, 0.025); s1.position.set(sg * (B + 0.016 * kk), ob - k.h * 0.17, -k.t * 0.15); teile.push(s1);
      const s2 = block(0.06 * kk, k.h * 0.2, k.t * 0.5, sg < 0 ? 2 : 1, 0.022); s2.position.set(sg * (B + 0.03 * kk), ob - k.h * 0.38, -k.t * 0.22); s2.rotation.z = sg * 0.12; teile.push(s2);
      const s3 = block(0.055 * kk, k.h * 0.15, 0.11 * kk, 0, 0.02); s3.position.set(sg * (B + 0.024 * kk), ob - k.h * 0.3, T * 0.42); s3.rotation.set(0.15, 0, sg * 0.18); teile.push(s3);
    }
    // Speck-Strähnen: vom Wirbel (hinten oben) wellig nach vorn, dann über die Stirn schräg zur Seite
    // (−x = rechte Seite der Figur = im Bild links). Wellen: Mitte jeder Strähne höher.
    const mitte = [0, k.mitte - 0.05 * kk, 0];
    const H = (y) => ob + y * kk;
    const reihen = [
      // [x hinten, Breite, Wellenhöhe, Länge des Ponys (0..1), Startton]
      [0.2, 0.105, 0.05, 0.55, 1],
      [0.105, 0.115, 0.066, 0.85, 0],
      [0.01, 0.12, 0.074, 1.0, 2],
      [-0.085, 0.115, 0.064, 0.9, 1],
      [-0.175, 0.105, 0.05, 0.7, 0],
    ];
    for (const [x0, br, welle, pony, ton] of reihen) {
      const x = x0 * k.b / 0.48;
      const p = [
        [x + 0.03 * kk, H(0.035), -T * 0.85],
        [x + 0.015 * kk, H(0.035 + welle), -T * 0.25],
        [x - 0.02 * kk, H(0.03 + welle * 0.7), T * 0.3],
        [x - 0.055 * kk, H(0.035), T + 0.02 * kk],
        [x - (0.1 + 0.08 * pony) * kk, H(-0.012 - 0.06 * pony), T + 0.034 * kk],
      ];
      teile.push(...straehne(p, br * kk, 0.06 * kk, mats, ton, mitte));
    }
    // großer schräger Schwung über der Stirn (im Bild links) – das Bacon-Markenzeichen
    const sw = block(0.2 * kk, 0.11 * kk, 0.075 * kk, 1, 0.035); sw.position.set(-0.13 * k.b / 0.48, ob - 0.06 * kk, T + 0.028 * kk); sw.rotation.set(0.2, 0.1, -0.42); teile.push(sw);
    const sw2 = block(0.11 * kk, 0.085 * kk, 0.06 * kk, 2, 0.025); sw2.position.set(-0.24 * k.b / 0.48, ob - 0.1 * kk, T + 0.018 * kk); sw2.rotation.set(0.15, 0.2, -0.15); teile.push(sw2);
    const sw3 = block(0.1 * kk, 0.075 * kk, 0.055 * kk, 0, 0.025); sw3.position.set(0.13 * k.b / 0.48, ob - 0.045 * kk, T + 0.02 * kk); sw3.rotation.set(0.25, -0.1, 0.3); teile.push(sw3);
    return gruppe(teile);
  },
});

// ---------------------------------------------------------------- Motiv „blitz_klein“
registriereMotiv({
  name: 'blitz_klein', aliase: ['kleiner_blitz', 'blitz_logo'],
  beschreibung: 'Kleiner Blitz auf der linken Brust (Logo-Stelle) – frei von Kordeln und Bauchtasche des Kapuzenpullis.',
  zeichne: (x, b, h, f) => {
    // Form wie das Motiv „blitz“ (spitz oben), Mitte ≈ (0.745 b, 0.42 h), Höhe ≈ 0.3 h –
    // im Bild rechts (linke Brust der Figur)
    const cx = b * 0.745, cy = h * 0.42, s = (0.3 * h) / 340;
    const P = [[33, -170], [-87, 20], [-7, 20], [-42, 170], [88, -40], [5, -40]];
    x.save();
    x.lineJoin = 'round';
    x.beginPath();
    P.forEach(([px, py], i) => { const X = cx + px * s, Y = cy + py * s; if (i) x.lineTo(X, Y); else x.moveTo(X, Y); });
    x.closePath();
    x.fillStyle = f; x.fill();
    x.restore();
  },
});
