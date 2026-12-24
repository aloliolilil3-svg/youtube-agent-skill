// Schwebende Zahlen für Fähigkeiten-Geschichten (überall nutzbar):
//   plus_eins – „+1“ (oder ein kurzer Text wie „+10“, „-1“, „MAX“) ploppt über einer Figur auf, steigt hoch und
//               verschwindet; mit „anzahl“ mehrere hintereinander, mit „hochzaehlen“ +1, +2, +3 …
//   zahlen    – Kraft-Zähler über einer Figur: zählt von „start“ bis „ende“ (z. B. „POWER 7“ → „POWER 99“, das Alter
//               9 → 19), hüpft bei jedem Schritt und leuchtet am Ende groß auf.
// Beide schauen immer zur Kamera, bleiben auf dem Handy lesbar („min_bild“ der Bildbreite) und rutschen ins Bild, wenn
// der Kopf darunter oben angeschnitten ist. Reine Funktion der Zeit; die Textur wird nur neu gemalt, wenn sich der
// Text ändert.

import { registriereEffekt } from '../registry.js';
import { tex, leuchtMat, klemm, glatt, feder } from './013_bausteine.js';

const CB = 768, CH = 256;   // Canvas (3:1)

/** Text groß, mit dicker dunkler Kontur und hellem Rand; Schrift wie die Untertitel (Lilita One). */
function male(x, text, farbe, kontur) {
  x.clearRect(0, 0, CB, CH);
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  let gr = 210;
  x.font = `400 ${gr}px "Lilita One", "Fredoka", sans-serif`;
  const b = x.measureText(text).width;
  if (b > CB - 70) { gr = Math.floor((gr * (CB - 70)) / b); x.font = `400 ${gr}px "Lilita One", "Fredoka", sans-serif`; }
  const y = CH / 2 + gr * 0.04;
  x.strokeStyle = kontur; x.lineWidth = gr * 0.24; x.strokeText(text, CB / 2, y + gr * 0.04);
  x.fillStyle = farbe; x.fillText(text, CB / 2, y);
  // oben heller Glanz auf den Ziffern
  x.save(); x.globalCompositeOperation = 'source-atop';
  const v = x.createLinearGradient(0, y - gr * 0.42, 0, y + gr * 0.1);
  v.addColorStop(0, 'rgba(255,255,255,0.55)'); v.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = v; x.fillText(text, CB / 2, y);
  x.restore();
}

/** Eine Zahl als Schild, das immer zur Kamera schaut: {gruppe, setze(text, farbe), lege(ort, breite, deckkraft, kam, licht)}. */
function schild(ctx, kontur, glanz) {
  const { THREE } = ctx;
  const c = document.createElement('canvas'); c.width = CB; c.height = CH;
  const x = c.getContext('2d');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const mat = new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false, fog: false, toneMapped: false });   // immer vorne, wie eine Anzeige
  const s = new THREE.Sprite(mat); s.renderOrder = 31; s.userData.keine_verdeckung = true;
  const schein = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'glanz'), glanz, 0.4));
  schein.material.depthTest = false; schein.renderOrder = 30; schein.frustumCulled = false; schein.userData.keine_verdeckung = true;
  const g = new THREE.Group(); g.add(schein); g.add(s);
  const q = new THREE.Quaternion();
  let gemalt = null;
  return {
    gruppe: g,
    setze(text, farbe) {
      if (gemalt === text + farbe) return;
      male(x, text, farbe, kontur); t.needsUpdate = true; gemalt = text + farbe;
      schein.material.color.set(farbe);
    },
    lege(ort, breite, deckkraft, kam, licht = 0.16) {
      g.visible = deckkraft > 0.01 && breite > 1e-3;
      if (!g.visible) return;
      s.position.copy(ort); s.scale.set(breite, (breite * CH) / CB, 1); mat.opacity = deckkraft;
      g.getWorldQuaternion(q).invert();
      schein.position.copy(s.position); schein.quaternion.copy(q).multiply(kam.quaternion);
      schein.scale.set(breite * 0.95, breite * 0.6, 1); schein.material.opacity = licht * deckkraft;
    },
  };
}

/** Bildmaße am Ort der Gruppe: halbe Bildhöhe und -breite in Metern, dazu die Achsen des Bilds. */
function bildMass(THREE, gruppe, kam) {
  const p = gruppe.getWorldPosition(new THREE.Vector3());
  const d = Math.max(0.3, p.distanceTo(kam.position));
  const h = d * Math.tan((kam.fov * Math.PI) / 360);
  return { p, h, b: h * (kam.aspect || 9 / 16), oben: new THREE.Vector3(0, 1, 0).applyQuaternion(kam.quaternion), rechts: new THREE.Vector3(1, 0, 0).applyQuaternion(kam.quaternion) };
}
/** Breite in Metern: gewünschte Breite, aber mindestens „min“ und höchstens „max“ der Bildbreite. */
const lesbar = (B, breite, min, max) => klemm(breite, min * 2 * B.b, Math.max(min, max) * 2 * B.b);

/** Schiebt `ort` (Koordinaten der Gruppe) so, dass das Schild ganz im Bild liegt: oben unter der App-Leiste, seitlich mit Rand. */
function insBild(B, kam, ort, breite) {
  const v = ort.clone().add(B.p).project(kam);
  if (v.z >= 1 || Math.abs(v.x) > 1.3 || v.y < -1) return ort;    // das Ziel selbst ist nicht im Bild
  const hy = (breite * CH) / CB / 2 / B.h, hx = breite / 2 / B.b;
  const ymax = 1 - 0.13 - hy, xmax = Math.max(0, 1 - 0.06 - hx);
  if (v.y > ymax) ort.addScaledVector(B.oben, (ymax - v.y) * B.h);
  if (Math.abs(v.x) > xmax) ort.addScaledVector(B.rechts, (Math.sign(v.x) * xmax - v.x) * B.b);
  return ort;
}

const LEBEN = 0.95;   // s, so lange lebt eine „+1“

registriereEffekt({
  name: 'plus_eins', aliase: ['plus', 'punkte', 'plus_zahl'],
  beschreibung: '„+1“ (oder ein kurzer Text) ploppt über einer Figur auf, steigt hoch und verschwindet – mehrere hintereinander mit „anzahl“, zählend mit „hochzaehlen“. Schaut immer zur Kamera. Am besten "an": "leo.oben".',
  standard_dauer: LEBEN, nachlauf: 0.2,
  parameter: {
    text: { typ: 'text', max_laenge: 8, standard: '+1', beschreibung: 'kurzer Text, z. B. "+1", "-1", "MAX"' },
    anzahl: { typ: 'ganzzahl', min: 1, max: 20, standard: 1, beschreibung: 'so viele hintereinander' },
    takt: { typ: 'zahl', min: 0.08, max: 3, standard: 0.28, beschreibung: 'Sekunden zwischen zwei Zahlen' },
    hochzaehlen: { typ: 'bool', standard: false, beschreibung: '+1, +2, +3 … (nur wenn „text“ mit einer Zahl endet)' },
    breite: { typ: 'zahl', min: 0.1, max: 6, standard: 0.9, beschreibung: 'Breite in m' },
    min_bild: { typ: 'zahl', min: 0, max: 0.8, standard: 0.3, beschreibung: 'mindestens dieser Anteil der Bildbreite (Lesbarkeit auf dem Handy)' },
    steigen: { typ: 'zahl', min: 0, max: 5, standard: 0.8, beschreibung: 'so weit steigt jede Zahl (m)' },
    streuung: { typ: 'zahl', min: 0, max: 2, standard: 0.3, beschreibung: 'seitlich versetzt, damit mehrere nebeneinander lesbar bleiben (m)' },
    farbe: { typ: 'farbe', standard: '#ffb400', beschreibung: 'Farbe der Zahl' },
    kontur: { typ: 'farbe', standard: '#3a1c00', beschreibung: 'dunkler Rand' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const m = /^(.*?)(\d+)$/.exec(o.text);
    const teile = Array.from({ length: o.anzahl }, (_, i) => {
      const s = schild(ctx, o.kontur, o.farbe);
      s.setze(o.hochzaehlen && m ? `${m[1]}${Number(m[2]) + i}` : o.text, o.farbe);
      g.add(s.gruppe);
      return { s, seite: o.anzahl > 1 ? (i % 2 ? 1 : -1) * o.streuung * ctx.zufall.zwischen(0.55, 1) : 0 };
    });
    const ort = new THREE.Vector3(), oben = new THREE.Vector3();
    return {
      objekt: g,
      update(l, info) {
        const kam = info.kamera;
        kam.updateMatrixWorld();
        const B = bildMass(THREE, g, kam);
        const b = lesbar(B, o.breite, o.min_bild, 0.7);
        teile.forEach(({ s, seite }, i) => {
          const u = (l - i * o.takt) / LEBEN;
          if (u < 0 || u > 1) { s.lege(ort, 0, 0, kam); return; }
          const hoch = 1 - Math.pow(1 - u, 2.2);
          // von knapp über dem Kopf nach oben – so weit, wie im Bild Platz ist
          ort.set(0, 0.17 * b, 0).addScaledVector(B.rechts, seite * (0.4 + 0.6 * glatt(u * 3)));
          oben.copy(ort); oben.y += o.steigen;
          insBild(B, kam, ort, b).lerp(insBild(B, kam, oben, b), hoch);
          s.lege(ort, b * Math.max(0, feder(u * LEBEN, 0.35, 3.2)), 1 - glatt((u - 0.62) / 0.38), kam);
        });
      },
    };
  },
});

registriereEffekt({
  name: 'zahlen', aliase: ['kraftzaehler', 'zaehler', 'level'],
  beschreibung: 'Kraft-Zähler über einer Figur: zählt von „start“ bis „ende“ (z. B. „POWER 7“ → „POWER 99“ oder das Alter 9 → 19), wechselt dabei die Farbe, hüpft bei jedem Schritt und leuchtet am Ziel groß auf. Schaut immer zur Kamera. Am besten "an": "leo.oben".',
  standard_dauer: 2, nachlauf: 0.3,
  parameter: {
    start: { typ: 'ganzzahl', min: -9999, max: 99999, standard: 1, beschreibung: 'erste Zahl' },
    ende: { typ: 'ganzzahl', min: -9999, max: 99999, standard: 100, beschreibung: 'letzte Zahl (auch kleiner als „start“)' },
    zaehlzeit: { typ: 'zahl', min: 0, max: 20, standard: 0, beschreibung: 'Sekunden zum Zählen (0 = zwei Drittel der Dauer); danach bleibt die Zahl stehen' },
    warten: { typ: 'zahl', min: 0, max: 10, standard: 0.3, beschreibung: 'so lange steht die erste Zahl, bevor es losgeht' },
    vor: { typ: 'text', max_laenge: 10, standard: '', beschreibung: 'Text davor, z. B. "POWER " oder "AGE "' },
    nach: { typ: 'text', max_laenge: 6, standard: '', beschreibung: 'Text dahinter, z. B. "%"' },
    breite: { typ: 'zahl', min: 0.1, max: 8, standard: 1.4, beschreibung: 'Breite in m' },
    min_bild: { typ: 'zahl', min: 0, max: 0.9, standard: 0.42, beschreibung: 'mindestens dieser Anteil der Bildbreite (Lesbarkeit auf dem Handy)' },
    hoehe: { typ: 'zahl', min: -2, max: 10, standard: 0.25, beschreibung: 'Abstand über dem Ziel (m)' },
    farbe: { typ: 'farbe', standard: '#ffffff', beschreibung: 'Farbe am Anfang' },
    farbe_ende: { typ: 'farbe', standard: '#ffb400', beschreibung: 'Farbe am Ziel' },
    kontur: { typ: 'farbe', standard: '#1c0d14', beschreibung: 'dunkler Rand' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const s = schild(ctx, o.kontur, o.farbe_ende);
    g.add(s.gruppe);
    const A = new THREE.Color(o.farbe), B = new THREE.Color(o.farbe_ende), F = new THREE.Color();
    const weit = o.ende - o.start;
    const zeit = o.zaehlzeit || Math.max(0.2, ctx.dauer * 0.66 - o.warten);
    const ort = new THREE.Vector3();
    // Fortschritt 0..1 → erst langsam, dann rasend, zum Schluss sanft
    const lauf = (u) => { const x = klemm(u); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
    return {
      objekt: g,
      update(l, info) {
        const kam = info.kamera, D = info.dauer;
        const u = lauf((l - o.warten) / zeit);
        const zahl = o.start + Math.round(weit * u);
        // Farbe in 12 Stufen (sonst würde die Textur jedes Bild neu gemalt)
        const stufe = Math.round(u * 12) / 12;
        s.setze(`${o.vor}${zahl}${o.nach}`, `#${F.copy(A).lerp(B, stufe).getHexString()}`);
        const ein = l < 0 ? 0 : Math.max(0, feder(l, 0.3, 3));
        const aus = 1 - glatt((l - D) / 0.25);
        const laeuft = u > 0 && u < 1 ? 1 : 0;
        const zittern = laeuft * 0.035 * Math.sin(l * 46);
        const fertig = l - o.warten - zeit;
        const knall = fertig >= 0 ? 0.45 * Math.exp(-fertig / 0.16) * Math.cos(fertig * 16) : 0;
        kam.updateMatrixWorld();
        const M = bildMass(THREE, g, kam);
        const ruhig = lesbar(M, o.breite, o.min_bild, 0.62);
        const b = ruhig * (1 + 0.22 * u + zittern + knall) * ein;
        ort.set(0, o.hoehe + 0.16 * ruhig + 0.02 * Math.sin(l * 2.3), 0);
        insBild(M, kam, ort, ruhig * 1.22);
        s.lege(ort, b, aus, kam, 0.12 + 0.2 * u + (fertig >= 0 ? 0.45 * Math.exp(-fertig / 0.3) : 0));
      },
    };
  },
});
