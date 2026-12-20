// Effekt für Film 010 „Bei uns malt man mit Atemwolken“ (auch sonst nutzbar):
// Eine Atemwolke strömt aus dem Mund einer Figur und formt sich in der Luft zu einem weißen
// Wolkenbild (Herz, Stern, Tanne, Schneemann, Mond, Fisch, Katze, Wolkenberge, Riesenwolke) –
// das Bild schaut immer zur Kamera, steigt langsam auf und kann funkeln oder schneien.
// Dazu drei schlichte Formen: „woelkchen“ (ein Atemwölkchen), „dampf“ (feiner Dampf) und
// „schaldampf“ (stetiger Dampf, der aus einem Schal aufsteigt; groesse = Breite der Quelle).
//
// Benutzung: "an": "pia.gesicht" (der Effekt folgt Kopf und Blickrichtung der Figur; „mund“
// und „versatz“ sind relativ dazu) – oder "pos": [x, y, z] für ein Bild, das schon am Himmel
// hängt (dann "mund": [0, 0, 0], "versatz": [0, 0, 0] und "vorlauf" > "aufbau").
// Alles ist eine reine Funktion der Zeit (Formen aus festem Startwert, kein Zustand).

import { registriereEffekt } from '../registry.js';
import { EASING, clamp, zufall, hash32 } from '../zeit.js';
import { hex } from '../farben.js';

const FORMEN = ['herz', 'stern', 'tanne', 'schneemann', 'mond', 'fisch', 'katze', 'berge', 'riesenwolke', 'woelkchen', 'dampf', 'schaldampf'];

// ---------------------------------------------------------------- Formen (2D, beliebige Einheiten)
const inKreis = (x, y, cx, cy, r) => (x - cx) * (x - cx) + (y - cy) * (y - cy) <= r * r;
function inPolygon(x, y, p) {
  let drin = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, yi] = p[i], [xj, yj] = p[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) drin = !drin;
  }
  return drin;
}
const STERN = Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 0.48 : 1, a = Math.PI / 2 + (i * Math.PI) / 5; return [Math.cos(a) * r, Math.sin(a) * r]; });
const TANNE = [
  [[-0.8, -0.55], [0.8, -0.55], [0, 0.2]],
  [[-0.62, -0.17], [0.62, -0.17], [0, 0.6]],
  [[-0.45, 0.24], [0.45, 0.24], [0, 0.98]],
];
const FISCH_SCHWANZ = [[0.38, 0], [1.05, 0.46], [0.92, 0], [1.05, -0.46]];
const FISCH_FLOSSE = [[-0.42, 0.3], [0.12, 0.3], [-0.22, 0.66]];
const OHR_L = [[-0.74, 0.28], [-0.18, 0.62], [-0.66, 1.08]];
const OHR_R = OHR_L.map(([x, y]) => [-x, y]);
// Wolkenberge: drei spitze Gipfel mit Tälern dazwischen (Gipfel x, Höhe, Steilheit)
const BERGE = [[-0.72, 0.82, 1.55], [0.02, 1.25, 1.45], [0.74, 0.92, 1.6]];
const RIESE = [[0, 0.3, 0.62], [-0.62, 0.05, 0.47], [0.62, 0.08, 0.5], [-1.08, -0.12, 0.33], [1.1, -0.1, 0.35], [0.25, 0.72, 0.42], [-0.32, 0.62, 0.37], [0.75, 0.45, 0.3]];
const WOELKCHEN = [[0, 0, 0.35], [-0.32, -0.06, 0.25], [0.34, -0.04, 0.27], [0.06, 0.26, 0.25]];
// Augen als Lücken in der Wolke (Fisch, Katze) – so liest man die Tiere sofort
const FISCH_AUGE = [-0.6, 0.09, 0.115];
const KATZE_AUGEN = [[-0.28, 0.13, 0.125], [0.28, 0.13, 0.125]];
const KATZE_NASE = [0, -0.14, 0.085];

// d = Abstand der Wölkchen (kleiner = schärfere Umrisse, mehr Wölkchen), rf = Wölkchen-Radius pro Abstand
const FORM_DEF = {
  herz: { bb: [-1.2, -1.05, 1.2, 1.3], d: 0.125, rf: 0.68, drin: (x, y) => { const a = x * x + y * y - 1; return a * a * a - x * x * y * y * y <= 0; } },
  stern: { bb: [-1, -0.85, 1, 1], d: 0.1, rf: 0.66, drin: (x, y) => inPolygon(x, y, STERN) },
  tanne: { bb: [-0.85, -0.9, 0.85, 1.0], d: 0.085, rf: 0.66, drin: (x, y) => TANNE.some((t) => inPolygon(x, y, t)) || (Math.abs(x) <= 0.13 && y >= -0.88 && y <= -0.5) },
  schneemann: { bb: [-0.5, -0.96, 0.5, 1.12], d: 0.08, rf: 0.66, drin: (x, y) => inKreis(x, y, 0, -0.5, 0.45) || inKreis(x, y, 0, 0.17, 0.33) || inKreis(x, y, 0, 0.66, 0.24) || (Math.abs(x) <= 0.15 && y >= 0.86 && y <= 1.1) || (Math.abs(x) <= 0.27 && y >= 0.84 && y <= 0.92) },
  mond: { bb: [-1, -1, 1, 1], d: 0.1, rf: 0.66, drin: (x, y) => inKreis(x, y, 0, 0, 1) && !inKreis(x, y, 0.52, 0.26, 0.86) },
  fisch: { bb: [-0.95, -0.5, 1.05, 0.66], d: 0.082, rf: 0.66, drin: (x, y) => (((x + 0.2) / 0.74) ** 2 + (y / 0.44) ** 2 <= 1 || inPolygon(x, y, FISCH_SCHWANZ) || inPolygon(x, y, FISCH_FLOSSE)) && !inKreis(x, y, FISCH_AUGE[0], FISCH_AUGE[1], FISCH_AUGE[2]) },
  katze: { bb: [-0.8, -0.78, 0.8, 1.08], d: 0.08, rf: 0.66, drin: (x, y) => (inKreis(x, y, 0, 0, 0.76) || inPolygon(x, y, OHR_L) || inPolygon(x, y, OHR_R)) && !KATZE_AUGEN.some(([cx, cy, r]) => inKreis(x, y, cx, cy, r)) && !inKreis(x, y, KATZE_NASE[0], KATZE_NASE[1], KATZE_NASE[2]) },
  berge: { bb: [-1.3, -0.05, 1.3, 1.3], d: 0.075, rf: 0.7, drin: (x, y) => y >= -0.05 && Math.abs(x) <= 1.25 && BERGE.some(([px, h, st]) => y <= h - Math.abs(x - px) * st) },
  riesenwolke: { bb: [-1.45, -0.42, 1.45, 1.15], d: 0.105, rf: 0.72, drin: (x, y) => y >= -0.38 && RIESE.some(([cx, cy, r]) => inKreis(x, y, cx, cy, r)) },
  woelkchen: { bb: [-0.6, -0.32, 0.62, 0.52], d: 0.16, rf: 0.7, drin: (x, y) => WOELKCHEN.some(([cx, cy, r]) => inKreis(x, y, cx, cy, r)) },
};

/** Puff-Punkte einer Form: [{x, y, z, s}] in Bildbreiten (Breite = 1, Mitte = 0), dazu Höhe/Breite. */
const FORM_CACHE = new Map();
function formPunkte(form, variante) {
  const key = `${form}|${variante}`;
  if (FORM_CACHE.has(key)) return FORM_CACHE.get(key);
  const F = FORM_DEF[form];
  const r = zufall(hash32(`atembild|${form}|${variante}`));
  const [x0, y0, x1, y1] = F.bb;
  const dy = F.d * 0.866;
  const roh = [];
  let zeile = 0;
  for (let y = y0; y <= y1 + 1e-9; y += dy, zeile++) {
    for (let x = x0 + (zeile % 2 ? F.d / 2 : 0); x <= x1 + 1e-9; x += F.d) {
      const jx = x + (r() - 0.5) * F.d * 0.32, jy = y + (r() - 0.5) * F.d * 0.32;
      const s = F.d * F.rf * (0.85 + r() * 0.35);
      const z = (r() - 0.5) * F.d * 0.7;
      if (F.drin(jx, jy)) roh.push({ x: jx, y: jy, z, s, z1: r(), z2: r(), z3: r() });
    }
  }
  let ax = Infinity, bx = -Infinity, ay = Infinity, by = -Infinity;
  for (const p of roh) { ax = Math.min(ax, p.x - p.s); bx = Math.max(bx, p.x + p.s); ay = Math.min(ay, p.y - p.s); by = Math.max(by, p.y + p.s); }
  const w = bx - ax, cx = (ax + bx) / 2, cy = (ay + by) / 2;
  const punkte = roh.map((p) => ({ ...p, x: (p.x - cx) / w, y: (p.y - cy) / w, z: p.z / w, s: p.s / w }));
  // Reihenfolge des Aufbaus: vom unteren Rand (dort kommt der Atem an) nach außen
  const ymin = Math.min(...punkte.map((p) => p.y));
  for (const p of punkte) p.rang = Math.hypot(p.x * 0.8, p.y - ymin) + p.z1 * 0.05;
  punkte.sort((a, b) => a.rang - b.rang);
  const erg = { punkte, hoehe: (by - ay) / w, ymin };
  FORM_CACHE.set(key, erg);
  return erg;
}

// ---------------------------------------------------------------- Effekt
registriereEffekt({
  name: 'atembild', aliase: ['atemwolke', 'hauchbild', 'wolkenbild'],
  beschreibung: 'Atemwolke strömt aus dem Mund einer Figur ("an": "pia.gesicht") und formt sich zu einem weißen Wolkenbild (Herz, Stern, Tanne, Schneemann, Mond, Fisch, Katze, Wolkenberge, Riesenwolke), das zur Kamera schaut, aufsteigt und funkeln oder schneien kann; dazu „woelkchen“ und „dampf“.',
  standard_dauer: 3, braucht_ort: true, nachlauf: 0,
  parameter: {
    form: { typ: 'wahl', werte: FORMEN, standard: 'herz', beschreibung: 'Bild aus Wolke' },
    groesse: { typ: 'zahl', min: 0.05, max: 80, standard: 0.8, beschreibung: 'Breite des Bilds in m' },
    mund: { typ: 'vec3', standard: [0, -0.08, 0.25], beschreibung: 'Mund relativ zu „an“ [seitlich (+ = links der Figur), hoch, vorn] in m' },
    versatz: { typ: 'vec3', standard: [0.35, 0.55, 0.6], beschreibung: 'Bildmitte relativ zum Mund [seitlich, hoch, vorn] in m (in Blickrichtung der Figur)' },
    aufbau: { typ: 'zahl', min: 0.05, max: 30, standard: 0.8, beschreibung: 'Sekunden, bis das Bild fertig gehaucht ist' },
    steigen: { typ: 'zahl', min: -3, max: 20, standard: 0.15, beschreibung: 'Aufsteigen nach dem Aufbau (m/s)' },
    treiben: { typ: 'vec3', standard: [0, 0, 0], beschreibung: 'Wegtreiben nach dem Aufbau [x, y, z] in m/s (Welt)' },
    wachsen: { typ: 'zahl', min: 0, max: 5, standard: 0, beschreibung: 'Bild wächst nach dem Aufbau weiter (Anteil pro Sekunde, 0.1 = +10 %/s)' },
    vorlauf: { typ: 'zahl', min: 0, max: 60, standard: 0, beschreibung: 'so tun, als hätte der Effekt schon so viele Sekunden früher begonnen (Bild schon fertig)' },
    ausblenden: { typ: 'zahl', min: 0, max: 10, standard: 0.5, beschreibung: 'Sekunden zum Auflösen am Ende (0 = bleibt bis „bis“)' },
    farbe: { typ: 'farbe', standard: '#f5f8ff', beschreibung: 'Farbe der Wolke' },
    leuchten: { typ: 'zahl', min: 0, max: 4, standard: 0.45, beschreibung: 'Eigenleuchten (über 1 glüht im Bloom)' },
    strom: { typ: 'zahl', min: 0.005, max: 5, standard: 0.05, beschreibung: 'Größe eines Wölkchens direkt am Mund (m); es wächst auf dem Weg ins Bild' },
    kamera_abstand: { typ: 'zahl', min: 0, max: 20, standard: 0.9, beschreibung: 'Wölkchen und Flocken näher an der Kamera als so viele Meter werden ausgeblendet (keine Riesenflecken vor der Linse)' },
    deckkraft: { typ: 'zahl', min: 0.1, max: 1, standard: 0.94, beschreibung: '1 = ganz dicht' },
    glitzer: { typ: 'ganzzahl', min: 0, max: 80, standard: 0, beschreibung: 'Anzahl funkelnder Glanzpunkte im Bild (funkelnde Sterne)' },
    glitzerfarbe: { typ: 'farbe', standard: '#fff1a8' },
    schnee: { typ: 'ganzzahl', min: 0, max: 1500, standard: 0, beschreibung: 'Anzahl Schneeflocken, die aus dem Bild fallen (0 = kein Schnee)' },
    schnee_ab: { typ: 'zahl', min: 0, max: 60, standard: 0, beschreibung: 'Sekunden nach Effektbeginn, ab denen es schneit' },
    schnee_tempo: { typ: 'zahl', min: 0.1, max: 30, standard: 2.5, beschreibung: 'Fallgeschwindigkeit der Flocken (m/s)' },
    flocke: { typ: 'zahl', min: 0.01, max: 3, standard: 0.12, beschreibung: 'Flockengröße (m)' },
    schnee_flaeche: { typ: 'vec3', standard: [0, 0, 0], beschreibung: 'Schneefläche [Breite x, Höhe der Startschicht, Tiefe z] in m (0 = automatisch nach Bildgröße)' },
    schnee_versatz: { typ: 'vec3', standard: [0, 0, 0], beschreibung: 'Mitte der Schneefläche relativ zur Bildmitte [x, y, z] in m (Welt)' },
    variante: { typ: 'ganzzahl', min: 0, max: 9999, standard: 0, beschreibung: 'andere Puff-Anordnung derselben Form (gleiche Zahl = gleiches Bild, auch in anderen Szenen)' },
    spiegeln: { typ: 'bool', standard: false, beschreibung: 'Bild links/rechts spiegeln (z. B. Fisch schaut nach rechts)' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const farbe = new THREE.Color(hex(o.farbe));
    const W0 = o.groesse;
    const Vm = new THREE.Vector3(...o.mund), Vv = new THREE.Vector3(...o.versatz), Vt = new THREE.Vector3(...o.treiben);
    const zz = zufall(hash32(`atembild|zeit|${o.form}|${o.variante}`));

    // ---- Schaldampf: ein stetiger, gut sichtbarer Dampfstrom, der aus einem Schal (Breite = groesse) aufsteigt
    if (o.form === 'schaldampf') {
      const s = W0;
      const p = ctx.partikel({
        anzahl: 44, form: 'wolke', beleuchtet: true, eigenlicht: o.leuchten, eigenlicht_farbe: o.farbe, farben: [o.farbe, '#ffffff'],
        groesse: [0.3 * s, 0.55 * s], lebensdauer: [1.0, 1.5], emission: 'dauer', emissions_dauer: ctx.dauer + o.vorlauf,
        quelle: { art: 'box', groesse: [s, 0.1 * s / 0.4, 0.04] }, richtung: [0, 1, 0.45], streuung: 0.25, tempo: [0.12, 0.22], bremsen: 0.3,
        kurve: 'puff', drehung: [0.2, 0.7], billboard: false, wackeln: 0.035, seed: hash32(`schaldampf|${o.variante}`),
      });
      const m = p.objekt.material; m.transparent = true; m.opacity = 0.62; m.depthWrite = false;
      p.objekt.position.copy(Vm);
      g.add(p.objekt);
      return { objekt: g, folge_richtung: true, update(l, info) { p.update(l + o.vorlauf, info); } };
    }

    // ---- Dampf / Wölkchen: einfache Teilchen aus dem Mund (folgen der Figur)
    if (o.form === 'dampf' || o.form === 'woelkchen') {
      const dampf = o.form === 'dampf';
      const s = W0;
      const p = ctx.partikel({
        anzahl: dampf ? 16 : 9, form: 'wolke', beleuchtet: true, eigenlicht: o.leuchten, eigenlicht_farbe: o.farbe, farben: [o.farbe, '#ffffff'],
        groesse: dampf ? [0.18 * s, 0.4 * s] : [0.35 * s, 0.6 * s], lebensdauer: dampf ? [0.9, 1.4] : [0.9, 1.2],
        emission: dampf ? 'dauer' : 'stoss', emissions_dauer: ctx.dauer, stoss_streuung: 0.25,
        quelle: { art: 'kugel', radius: 0.05 * s }, richtung: dampf ? [0, 1, 0.25] : [0, 0.35, 1], streuung: dampf ? 0.3 : 0.25,
        tempo: dampf ? [0.25, 0.45] : [0.5, 0.9], bremsen: dampf ? 0.3 : 1.6, kurve: 'puff', drehung: [0.2, 0.6], billboard: false, wackeln: dampf ? 0.04 : 0,
      });
      const m = p.objekt.material; m.transparent = true; m.opacity = dampf ? 0.75 : 0.85; m.depthWrite = false;
      p.objekt.position.copy(Vm);
      g.add(p.objekt);
      return { objekt: g, folge_richtung: true, update(l, info) { p.update(l + o.vorlauf, info); } };
    }

    // ---- Wolkenbild
    const F = formPunkte(o.form, o.variante);
    const N = F.punkte.length;
    const mat = new THREE.MeshStandardMaterial({ color: farbe, roughness: 1, metalness: 0, emissive: farbe, emissiveIntensity: o.leuchten, transparent: o.deckkraft < 1, opacity: o.deckkraft, depthWrite: o.deckkraft >= 1 });
    const bild = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), mat, N);
    bild.frustumCulled = false; bild.castShadow = false; bild.receiveShadow = false;
    bild.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    g.add(bild);

    // Glitzer (vierzackige Funken, glühen im Bloom)
    let glitzer = null, glitzerDaten = null;
    if (o.glitzer > 0) {
      const sh = new THREE.Shape();
      for (let i = 0; i < 8; i++) { const r = i % 2 ? 0.12 : 0.5, a = Math.PI / 2 + (i * Math.PI) / 4; const x = Math.cos(a) * r, y = Math.sin(a) * r; if (i) sh.lineTo(x, y); else sh.moveTo(x, y); }
      const gm = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex(o.glitzerfarbe)).multiplyScalar(2.4), side: THREE.DoubleSide, transparent: true, depthWrite: false });
      glitzer = new THREE.InstancedMesh(new THREE.ShapeGeometry(sh), gm, o.glitzer);
      glitzer.frustumCulled = false; glitzer.renderOrder = 4;
      glitzer.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      glitzerDaten = Array.from({ length: o.glitzer }, () => ({ j: Math.floor(zz() * N), f: 1.2 + zz() * 1.6, ph: zz(), dx: (zz() - 0.5), dy: (zz() - 0.5), gr: 0.7 + zz() * 0.6 }));
      g.add(glitzer);
    }

    // Schnee aus dem Bild (Welt-Achsen, damit die Flocken bei Schnitten nicht springen)
    let schnee = null, schneeDaten = null;
    if (o.schnee > 0) {
      const sm = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff').multiplyScalar(1.15), side: THREE.DoubleSide });
      schnee = new THREE.InstancedMesh(new THREE.CircleGeometry(0.5, 8), sm, o.schnee);
      schnee.frustumCulled = false;
      schnee.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      schneeDaten = { cache: new Map() };
      g.add(schnee);
    }

    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3();
    const qi = new THREE.Quaternion(), qKam = new THREE.Quaternion();
    const rechts = new THREE.Vector3(), oben = new THREE.Vector3(), hinten = new THREE.Vector3();
    const mundW = new THREE.Vector3(), mitteW = new THREE.Vector3(), basisW = new THREE.Vector3(), tmp = new THREE.Vector3();
    const flug = Math.max(0.12, o.aufbau * 0.32), takt = Math.max(0.0, o.aufbau - flug);
    const sx = o.spiegeln ? -1 : 1;

    /** Weltlage der Bildmitte zur lokalen Zeit L (ohne Kameraabhängigkeit). */
    function mitteBei(L, objPos, objQ, aus) {
      aus.copy(Vv).applyQuaternion(objQ).add(mundW);
      const nach = Math.max(0, L - o.aufbau);
      aus.y += o.steigen * nach;
      aus.addScaledVector(Vt, nach);
      return aus;
    }
    const zuLokal = (w, objPos, out) => out.copy(w).sub(objPos).applyQuaternion(qi);

    return {
      objekt: g, folge_richtung: true,
      update(l, info) {
        const L = l + o.vorlauf;
        const objPos = g.position, objQ = g.quaternion;
        qi.copy(objQ).invert();
        mundW.copy(Vm).applyQuaternion(objQ).add(objPos);
        mitteBei(L, objPos, objQ, mitteW);
        const kam = info && info.kamera;
        if (kam) {
          qKam.copy(kam.quaternion);
          rechts.set(1, 0, 0).applyQuaternion(qKam); oben.set(0, 1, 0).applyQuaternion(qKam); hinten.set(0, 0, 1).applyQuaternion(qKam);
        } else { rechts.set(1, 0, 0); oben.set(0, 1, 0); hinten.set(0, 0, 1); }
        const W = W0 * (1 + o.wachsen * Math.max(0, L - o.aufbau));
        // Ausblenden am Ende
        const D = (info ? info.dauer : ctx.dauer) + o.vorlauf;
        const kAus = o.ausblenden > 0 ? clamp((L - (D - o.ausblenden)) / o.ausblenden) : 0;
        let n = 0;
        for (let i = 0; i < N; i++) {
          const p = F.punkte[i];
          const start = (N > 1 ? i / (N - 1) : 0) * takt;
          const a = L - start;
          if (a <= 0) { M.makeScale(0, 0, 0); bild.setMatrixAt(i, M); continue; }
          const u = clamp(a / flug);
          const wob = Math.sin(L * (1.3 + p.z2) + p.z1 * 6.28) * 0.06;
          // Ziel in Welt: Mitte + Kamera-Achsen
          P.copy(mitteW).addScaledVector(rechts, sx * p.x * W * (1 + 0.02 * wob)).addScaledVector(oben, (p.y + wob * p.s * 0.4) * W).addScaledVector(hinten, p.z * W);
          if (u < 1) { const k = EASING.raus(u); tmp.copy(mundW).lerp(P, k); tmp.y += Math.sin(Math.PI * k) * 0.12 * W * (p.z3 - 0.3); P.copy(tmp); }
          const sEnd = p.s * W;
          let s;
          if (u < 1) { const s0 = Math.min(sEnd, o.strom * (0.75 + 0.5 * p.z1)); s = s0 + (sEnd - s0) * EASING.raus(u); }
          else s = sEnd * (1 + wob * 0.6);
          if (kAus > 0) { const k = clamp(kAus * 1.4 - p.z1 * 0.4); s *= 1 - EASING.rein(k); P.addScaledVector(oben, k * 0.15 * W); }
          if (s <= 1e-4 || (kam && P.distanceTo(kam.position) < o.kamera_abstand + s)) { M.makeScale(0, 0, 0); bild.setMatrixAt(i, M); continue; }
          zuLokal(P, objPos, tmp);
          Q.identity();
          S.set(s, s * 0.92, s);
          M.compose(tmp, Q, S);
          bild.setMatrixAt(i, M); n++;
        }
        bild.instanceMatrix.needsUpdate = true;
        bild.visible = n > 0;

        // Glitzer
        if (glitzer) {
          Q.copy(qi).multiply(qKam);
          let ng = 0;
          for (let k = 0; k < glitzerDaten.length; k++) {
            const d = glitzerDaten[k];
            const p = F.punkte[d.j];
            const start = (N > 1 ? d.j / (N - 1) : 0) * takt + flug;
            const a = L - start;
            const puls = Math.pow(Math.max(0, Math.sin(Math.PI * 2 * (a * d.f + d.ph))), 3);
            let s = a > 0 ? puls * W * 0.11 * d.gr : 0;
            if (kAus > 0) s *= 1 - kAus;
            if (s <= 1e-4) { M.makeScale(0, 0, 0); glitzer.setMatrixAt(k, M); continue; }
            P.copy(mitteW).addScaledVector(rechts, sx * (p.x + d.dx * p.s) * W).addScaledVector(oben, (p.y + d.dy * p.s) * W).addScaledVector(hinten, (p.z + p.s * 1.2) * W);
            if (kam && P.distanceTo(kam.position) < o.kamera_abstand) { M.makeScale(0, 0, 0); glitzer.setMatrixAt(k, M); continue; }
            zuLokal(P, objPos, tmp);
            S.set(s, s, s);
            M.compose(tmp, Q, S);
            glitzer.setMatrixAt(k, M); ng++;
          }
          glitzer.instanceMatrix.needsUpdate = true;
          glitzer.visible = ng > 0;
        }

        // Schnee: Flocken starten unter dem Bild (Welt-Achsen x/z) und fallen bis zum Boden
        if (schnee) {
          Q.copy(qi).multiply(qKam);
          const Ls = L - o.schnee_ab;
          const Ns = o.schnee;
          const hBild = F.hoehe * W0;
          const [fx, fy, fz] = o.schnee_flaeche, [vx, vy, vz] = o.schnee_versatz;
          mitteBei(o.aufbau + 0.01, objPos, objQ, basisW);
          const fallH = Math.max(1, basisW.y + vy - 0.22 * hBild);
          const per = fallH / o.schnee_tempo;
          let ns = 0;
          for (let i = 0; i < Ns; i++) {
            const off = (i / Ns) * per;
            if (Ls < off) { M.makeScale(0, 0, 0); schnee.setMatrixAt(i, M); continue; }
            const z = Math.floor((Ls - off) / per);
            const a = Ls - off - z * per;
            const key = i * 1009 + z;
            let f = schneeDaten.cache.get(key);
            if (!f) {
              const r = zufall(hash32(`atembild|schnee|${o.variante}|${i}|${z}`));
              f = { x: r() - 0.5, z: r() - 0.5, y: r() - 0.5, gr: 0.7 + r() * 0.6, ph: r() * 6.28, v: 0.8 + r() * 0.4 };
              if (schneeDaten.cache.size > 4 * Ns) schneeDaten.cache.clear();
              schneeDaten.cache.set(key, f);
            }
            const te = L - a;
            mitteBei(te, objPos, objQ, tmp);
            const Wt = W0 * (1 + o.wachsen * Math.max(0, te - o.aufbau));
            const bx = fx > 0 ? fx : 0.9 * Wt, by = fy > 0 ? fy : 0.25 * F.hoehe * Wt, bz = fz > 0 ? fz : 0.55 * Wt;
            P.set(tmp.x + vx + f.x * bx + Math.sin(a * 1.6 + f.ph) * 0.15, tmp.y + vy - 0.22 * F.hoehe * Wt + f.y * by - o.schnee_tempo * f.v * a, tmp.z + vz + f.z * bz);
            if (P.y < 0.02 || (kam && P.distanceTo(kam.position) < o.kamera_abstand + 0.6)) { M.makeScale(0, 0, 0); schnee.setMatrixAt(i, M); continue; }
            const s = o.flocke * f.gr * Math.min(1, a / 0.3) * (kAus > 0 ? 1 - kAus : 1);
            zuLokal(P, objPos, tmp);
            S.set(s, s, s);
            M.compose(tmp, Q, S);
            schnee.setMatrixAt(i, M); ns++;
          }
          schnee.instanceMatrix.needsUpdate = true;
          schnee.visible = ns > 0;
        }
      },
    };
  },
});
