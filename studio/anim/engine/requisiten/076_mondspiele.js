// Requisiten für Film 076 „I Challenged the Moon …“ (auch sonst nutzbar):
//   schornstein – gemauerter Schornstein für jedes Dach: einzelne Ziegel mit hellen Fugen, Kappe und Tontopf; steht mit
//                 „pos“ auf dem First, kann schief stehen („schief“ 0–1 = bis 8°, im Film kippen mit dem Effekt „oeffnen“)
//                 und eine Lücke haben, in die genau der Brocken aus dem Mondrücken passt („luecke“)
//   spielbrett  – Damebrett 6 × 6 mit Holzrahmen (0.6 m), liegt auf einem Tisch
//   spielstein  – eckiger Spielstein (7 cm) mit Stufe, Silber oder Koralle; bewegen mit dem Effekt „bewegen“ + „bogen“
//   besen       – Besen mit rotem Kopf, Borsten oben; steht gehalten neben dem Kopf und neigt sich nach vorn, wenn der Arm
//                 nach vorn zeigt (Geste „schrubben“)

import { registriereRequisit } from '../registry.js';
import { hex, hellig } from '../farben.js';

const FARBE = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const ZAHL = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung });
const JA = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung });
const GRAD = Math.PI / 180;

/** Viele gleiche Klötze mit eigener Größe/Farbe als eine Gruppe: liste [{ p, s, dreh?, farbe }]. */
function klotzSchar(ctx, liste, rund, opts = {}) {
  const { THREE, bau } = ctx;
  const geo = bau.kiste(1, 1, 1, '#ffffff', { rund }).geometry;
  const im = new THREE.InstancedMesh(geo, bau.material('#ffffff', { rau: 0.85, ...opts }), Math.max(1, liste.length));
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), C = new THREE.Color();
  liste.forEach((w, i) => {
    Q.setFromEuler(E.set(...(w.dreh || [0, 0, 0])));
    im.setMatrixAt(i, M.compose(new THREE.Vector3(...w.p), Q, new THREE.Vector3(...w.s)));
    im.setColorAt(i, C.set(hex(w.farbe)));
  });
  im.castShadow = im.receiveShadow = true;
  return im;
}

// ---------------------------------------------------------------- Schornstein
const SEITEN = ['vorn', 'rechts', 'hinten', 'links'];
registriereRequisit({
  name: 'schornstein', aliase: ['kamin_dach', 'chimney', 'schlot'],
  beschreibung: 'Gemauerter Schornstein fürs Dach: einzelne Ziegel mit hellen Fugen, Kappe und Tontopf; auf Wunsch schief und mit einer Lücke (genau so groß wie der Brocken im Mondrücken). Kippen im Film: Effekt „oeffnen“ (0 = gerade, 1 = 8° schief).',
  groesse: 3.4, griff: 'beide',
  parameter: {
    farbe: FARBE('#a8483a', 'Ziegelfarbe (wie das Dach)'),
    fuge: FARBE('#e4d8c6', 'Fugenfarbe'),
    breite: ZAHL(0.3, 3, 0.8, 'Kantenlänge (m)'),
    hoehe: ZAHL(0.5, 8, 3.4, 'Höhe ohne Kappe (m) – so weit nach unten bauen, dass er im Dach steckt'),
    schief: ZAHL(0, 1, 0, 'wie schief er von Anfang an steht (1 = 8° zur eigenen rechten Seite)'),
    luecke: JA(false, 'oben fehlen drei Ziegel'),
    luecke_seite: { typ: 'wahl', werte: SEITEN, standard: 'vorn', beschreibung: 'Seite der Lücke' },
    topf: JA(true, 'Tontopf oben'),
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), r = ctx.zufall;
    const b = o.breite, h = o.hoehe, f = hex(o.farbe);
    const reihen = Math.max(3, Math.round(h / 0.17)), rh = h / reihen, tief = 0.055, kern = b - 2 * tief + 0.016;
    const lr = SEITEN.indexOf(o.luecke_seite), innen = o.luecke ? 0.10 : 0;
    const kopf = new THREE.Group(); g.add(kopf);
    const add = (m, x, y, z) => { m.position.set(x, y, z); kopf.add(m); return m; };
    add(bau.kiste(kern, h, kern, o.fuge, { rau: 0.98 }), 0, h / 2, 0);
    const L = [];
    for (let i = 0; i < reihen; i++) {
      const y = (i + 0.5) * rh, lang = Math.max(1, Math.round(b / 0.40));
      for (let s = 0; s < 4; s++) {
        const w = s * Math.PI / 2, c = Math.cos(w), n = Math.sin(w), versetzt = (i + s) % 2 === 1;
        // Läuferverband: Reihen abwechselnd um einen halben Stein versetzt, die Ecken greifen ineinander
        const von = -b / 2 + (versetzt ? tief : 0), bis = b / 2 - (versetzt ? 0 : tief), stein = b / lang;
        const kanten = [von];
        for (let q = versetzt ? 0.5 * stein : stein; q < b - 0.08; q += stein) { const x = -b / 2 + q; if (x > von + 0.09 && x < bis - 0.09) kanten.push(x); }
        kanten.push(bis);
        for (let j = 0; j < kanten.length - 1; j++) {
          const x = (kanten[j] + kanten[j + 1]) / 2, bx = kanten[j + 1] - kanten[j] - 0.022;
          if (o.luecke && s === lr && ((i === reihen - 4 && Math.abs(x) < b * 0.36) || (i === reihen - 5 && x > -b * 0.42 && x < b * 0.18))) continue;
          const v = b / 2 - tief / 2 + 0.004 * (r() - 0.5);
          L.push({ p: [c * x + n * v, y, -n * x + c * v], s: [bx, rh - 0.022, tief], dreh: [0, w, 0.012 * (r() - 0.5)], farbe: hellig(f, -0.10 + 0.24 * r()) });
        }
      }
    }
    kopf.add(klotzSchar(ctx, L, 0.10, { rau: 0.9 }));
    if (innen) { // dunkles Loch hinter der Lücke
      const w = lr * Math.PI / 2, l = bau.kiste(b * 0.56, rh * 1.7, 0.02, '#4a2a26', { rund: 0.008, rau: 1 });
      l.rotation.y = w; add(l, Math.sin(w) * (b / 2 - tief + 0.004), (reihen - 4) * rh, Math.cos(w) * (b / 2 - tief + 0.004));
    }
    add(bau.kiste(b * 1.10, 0.07, b * 1.10, hellig(f, -0.12), { rund: 0.02, rau: 0.9 }), 0, h + 0.02, 0);
    add(bau.kiste(b * 1.24, 0.12, b * 1.24, '#efe7da', { rund: 0.035, rau: 0.9 }), 0, h + 0.11, 0);
    if (o.topf) { add(bau.kiste(b * 0.60, 0.26, b * 0.60, '#c46a48', { rund: 0.05, rau: 0.85 }), 0, h + 0.29, 0); add(bau.kiste(b * 0.70, 0.07, b * 0.70, '#d57c58', { rund: 0.03, rau: 0.85 }), 0, h + 0.42, 0); add(bau.kiste(b * 0.42, 0.02, b * 0.42, '#2a1a18', { rau: 1 }), 0, h + 0.455, 0); }
    // schief: dreht sich um die Mitte der Unterseite; „oeffnen“ (0…1) kippt ihn im Film
    const kipp = (k) => { kopf.rotation.z = -8 * GRAD * k; };
    kipp(o.schief || 0);
    g.userData.oeffnen = kipp; g.userData.offen_jetzt = o.schief || 0;
    return g;
  },
});

// ---------------------------------------------------------------- Spielbrett und Spielstein
registriereRequisit({
  name: 'spielbrett', aliase: ['damebrett', 'game_board', 'checkers_board'],
  beschreibung: 'Damebrett 6 × 6 mit dickem Holzrahmen und Messingecken (0.6 m breit), liegt auf dem Tisch. Oberkante 4 cm über der Unterseite; Feldmitten im Abstand von 8.8 cm (x und z = ±0.044, ±0.132, ±0.22).',
  groesse: 0.56, griff: 'beide',
  parameter: { farbe: FARBE('#f4e9cf', 'helle Felder'), farbe2: FARBE('#33508f', 'dunkle Felder'), rand: FARBE('#7a4a2a', 'Holzrahmen') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), n = 6, f = 0.088, r = ctx.zufall;
    const add = (m, x, y, z) => { m.position.set(x, y, z); g.add(m); return m; };
    add(bau.kiste(0.60, 0.028, 0.60, o.rand, { rund: 0.010, rau: 0.6 }), 0, 0.014, 0);
    const L = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) L.push({ p: [(i - 2.5) * f, 0.032, (j - 2.5) * f], s: [f - 0.003, 0.014, f - 0.003], farbe: hellig(hex((i + j) % 2 ? o.farbe2 : o.farbe), 0.05 * (r() - 0.5)) });
    g.add(klotzSchar(ctx, L, 0.06, { rau: 0.55 }));
    for (const s of [-1, 1]) {
      add(bau.kiste(0.60, 0.024, 0.034, hellig(hex(o.rand), 0.06), { rund: 0.009, rau: 0.55 }), 0, 0.034, s * 0.283);
      add(bau.kiste(0.034, 0.024, 0.60, hellig(hex(o.rand), 0.06), { rund: 0.009, rau: 0.55 }), s * 0.283, 0.034, 0);
      for (const z of [-1, 1]) add(bau.kiste(0.046, 0.028, 0.046, '#e2b84a', { rund: 0.009, rau: 0.35, metall: 0.55 }), s * 0.281, 0.036, z * 0.281);
    }
    return g;
  },
});

registriereRequisit({
  name: 'spielstein', aliase: ['damestein', 'game_piece', 'checker'],
  beschreibung: 'Eckiger Spielstein (7 cm) mit Stufe für das Spielbrett (steht mit y = 0.04 über der Brett-Unterseite), z. B. Silber "#e6ecf8" oder Koralle "#ff6a3d"; als Dame doppelt so hoch.',
  groesse: 0.07, griff: 'hand',
  parameter: { farbe: FARBE('#e6ecf8'), leuchten: ZAHL(0, 2, 0.05, 'eigenes Leuchten'), dame: JA(false, 'zwei Steine übereinander') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), f = hex(o.farbe);
    const m = { rau: 0.35, metall: 0.12, leuchten: o.leuchten, leucht_farbe: f };
    for (let e = 0; e < (o.dame ? 2 : 1); e++) {
      const y = e * 0.030;
      const a = bau.kiste(0.070, 0.022, 0.070, f, { rund: 0.007, ...m }); a.position.y = y + 0.011; g.add(a);
      const c = bau.kiste(0.052, 0.012, 0.052, hellig(f, -0.10), { rund: 0.005, ...m }); c.position.y = y + 0.023; g.add(c);
      const d = bau.kiste(0.030, 0.010, 0.030, hellig(f, 0.10), { rund: 0.004, ...m }); d.position.y = y + 0.028; d.rotation.y = Math.PI / 4; g.add(d);
    }
    return g;
  },
});

// ---------------------------------------------------------------- Besen
registriereRequisit({
  name: 'besen', aliase: ['broom', 'schrubber', 'hexenbesen'],
  beschreibung: 'Besen (1.45 m) mit rotem Kopf, Borsten oben. In der hängenden Hand steht er senkrecht neben dem Kopf (Gesicht frei), zeigt der Arm nach vorn, neigt er sich mit nach vorn (Geste „schrubben“).',
  groesse: 1.5, griff: 'hand', halte_versatz: [0, 0.06, 0.05], halte_aussen: 0.12,
  parameter: { farbe: FARBE('#f0cf73', 'Borsten'), kopf: FARBE('#d9402f', 'Besenkopf'), stiel: FARBE('#b9834f', 'Stiel'), neigen: ZAHL(0, 1, 0.45, 'wie stark er dem Arm folgt (0 = bleibt senkrecht)') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), r = ctx.zufall, f = hex(o.farbe);
    const add = (m, x, y, z) => { m.position.set(x, y, z); g.add(m); return m; };
    add(bau.zylinder(0.019, 0.019, 1.18, o.stiel, { segmente: 10, rau: 0.7 }), 0, 0.59, 0);
    add(bau.zylinder(0.022, 0.022, 0.05, o.kopf, { segmente: 10, rau: 0.6 }), 0, 0.02, 0);
    add(bau.kiste(0.075, 0.10, 0.075, hellig(hex(o.kopf), -0.14), { rund: 0.018, rau: 0.6 }), 0, 1.165, 0);
    add(bau.kiste(0.40, 0.075, 0.135, o.kopf, { rund: 0.026, rau: 0.55 }), 0, 1.235, 0);
    const L = [];
    for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) { const x = -0.17 + i * 0.0425, hh = 0.165 + 0.018 * r(); L.push({ p: [x * 1.035, 1.262 + hh / 2, (j - 0.5) * 0.060], s: [0.043, hh, 0.054], dreh: [(j - 0.5) * 0.14, 0, -x * 0.28], farbe: hellig(f, -0.14 + 0.24 * r()) }); }
    g.add(klotzSchar(ctx, L, 0.14, { rau: 0.95 }));
    g.userData.folgt_hand = o.neigen;
    return g;
  },
});
