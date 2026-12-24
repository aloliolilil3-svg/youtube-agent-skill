// Körper „kritzelhund“ für Film 013, Teile 2 und 3 (auch sonst nutzbar): die krakeligen Hunde-Zeichnungen des
// Jungen „ohne Talent“ – lebendig gewordene Kinderzeichnungen von Buddy, in Stufen von schrecklich bis fast perfekt.
// Bei jeder Stufe gut zu sehen (der Hinweis für die Wendung): ROTES Halsband und große runde GOLDMARKE wie Buddy.
//   stufe 0    Kartoffel-Körper, kurze krumme Strichbeine, ein Riesenohr und ein Mini-Ohr, schiefer Kopf, ungleiche
//              Glubschaugen, langer Strich-Schwanz, doppelte Krakel-Linien, über den Rand gemalt
//   stufe 0.5  geht so: schon ein Hund, aber schief und mit krummen Beinen
//   stufe 1    fast perfekt – beinahe wie der gezeichnete Buddy (Körper „welpe“ mit "gezeichnet": 1)
// Immer im Zeichnungs-Look (013_zeichenstil.js): Bleistift-Umriss, Buntstift-Schraffur, Papier-Leuchten, zitternde
// Linien. Baut auf dem Vierbeiner aus tiere.js auf – alle Haltungen und Aktionen gehen (rennen_zu, jagen, wedeln,
// schnueffeln, bellen, aermel_zerren …), Gesicht mit allen Ausdrücken (krakelig gemalt).
//
// Beispiel: "kritzel1": { "koerper": "kritzelhund", "stufe": 0.1 }, "kritzel2": { "koerper": "kritzelhund", "stufe": 0.35, "variante": 2 }

import { registriereKoerper } from '../registry.js';
import { hex, hellig } from '../farben.js';
import { kiste, zylinder, torus, material } from '../bau.js';
import { quantisiereGesicht, gesichtsSchluessel } from '../gesicht.js';
import { baueVierbeiner, vierbeinerMasse } from './tiere.js';
import { zeichenStil, markiere } from './013_zeichenstil.js';
import { kopfGeo013 } from './013_hundekopf.js';

const PI = Math.PI;
const lerp = (a, b, u) => a + (b - a) * u;
const klemm01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);

/** Bauplan (Maße wie WELPE in 013_welpe.js) – je schlechter gezeichnet, desto pummeliger und krummer. */
function bauplan(stufe) {
  const u = klemm01(stufe ?? 0.2);
  return {
    name: 'kritzelhund', skala: 0.72, fell: '#c98a3a', fell2: '#f6ead2',
    beinL: lerp(0.17, 0.2, u), beinB: lerp(0.05, 0.11, u),
    rumpf: { b: lerp(0.42, 0.32, u), h: lerp(0.34, 0.26, u), l: lerp(0.44, 0.48, u) },
    kopf: { b: lerp(0.5, 0.44, u), h: lerp(0.46, 0.38, u), t: lerp(0.32, 0.36, u) },
    schnauze: { b: lerp(0.14, 0.22, u), h: lerp(0.11, 0.13, u), t: lerp(0.17, 0.11, u) },
    ohren: 'schlapp',
    schwanz: { l: lerp(0.44, 0.2, u), d: lerp(0.035, 0.07, u), winkel: lerp(0.05, 0.9, u), spitze: false },
  };
}

function hash01(a, b = 0, c = 0) {
  let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(c | 0, 2246822519)) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

const FARBE = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });

registriereKoerper({
  name: 'kritzelhund', aliase: ['krakelhund', 'scribble_dog', 'gekritzelter_hund'],
  beschreibung: 'Lebendig gewordene Kinderzeichnung von Buddy (die krakeligen Hunde aus Film 013): je nach „stufe“ schrecklich (Kartoffel-Körper, krumme Strichbeine, Riesenohr, schiefe Glubschaugen, über den Rand gemalt) bis fast perfekt – immer mit rotem Halsband und großer runder Goldmarke, im Zeichnungs-Look (Bleistift-Umriss, Buntstift-Schraffur, zitternde Linien).',
  parameter: {
    stufe: { typ: 'zahl', min: 0, max: 1, standard: 0.2, beschreibung: 'wie gut gezeichnet: 0 = schrecklich, 0.5 = geht so, 1 = fast perfekt (beinahe wie der gezeichnete Buddy)' },
    variante: { typ: 'ganzzahl', min: 0, max: 99, standard: 0, beschreibung: 'andere Krakel bei gleicher Stufe (welches Ohr riesig ist, wie die Beine stehen, wie die Augen schielen) – für mehrere Zeichnungen nebeneinander' },
    groesse: { typ: 'zahl', min: 0.3, max: 4, standard: 1, beschreibung: 'Skalierung (1 = so groß wie Buddy)' },
    fell: FARBE('#d49440', 'Fellfarbe (Buntstift goldbraun)'),
    fell2: FARBE('#f6ead2', 'Schnauze, Bauch und Pfoten'),
    ohren: FARBE('#5a3920', 'Ohren (dunkelbraun)'),
    halsbandfarbe: FARBE('#e3261f', 'Halsband (rot wie bei Buddy)'),
    marke: FARBE('#f2c230', 'runde Hundemarke (gold wie bei Buddy)'),
    strich: FARBE('#2a2422', 'Farbe der Bleistift-Linien'),
    zittern: { typ: 'zahl', min: 0, max: 1, standard: 0.6, beschreibung: 'wie sehr die Linien zittern (Trickfilm-Look)' },
  },
  masse: (a) => ({ ...vierbeinerMasse(bauplan(a.stufe), a), kopfgeo013: kopfGeo013(bauplan(a.stufe), a) }),
  baue: (ctx, a) => baueKritzelhund(ctx, a),
});

/** Kartoffel: verbeulte Kugel (deterministisch), Halbachsen hx, hy, hz. */
function kartoffel(THREE, hx, hy, hz, seed, rauh) {
  const geo = new THREE.SphereGeometry(1, 24, 16);
  const pos = geo.attributes.position;
  const ph = [0, 1, 2, 3, 4].map((k) => hash01(seed, 91, k) * 2 * PI);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const r = 1 + rauh * (0.09 * Math.sin(2.3 * x + ph[0]) * Math.cos(1.7 * y + ph[1]) + 0.06 * Math.sin(3.1 * z + ph[2]) + 0.05 * Math.sin(4.2 * x * y + ph[3]) + 0.04 * Math.cos(2.7 * z * x + ph[4]));
    // unten etwas flacher (liegt auf den Beinen), hinten dicker (Kinder malen den Po rund)
    const flach = y < 0 ? 1 - 0.18 * (-y) : 1;
    const po = z < 0 ? 1 + 0.08 * (-z) : 1;
    pos.setXYZ(i, x * r * hx * po, y * r * hy * flach, z * r * hz);
  }
  geo.computeVertexNormals();
  geo.computeBoundingBox();
  return geo;
}

function baueKritzelhund(ctx, a) {
  const THREE = ctx.THREE;
  const u = klemm01(a.stufe ?? 0.2);
  const schlecht = 1 - u;
  const v = (a.variante ?? 0) | 0;
  const S = bauplan(u);
  const g = (a.groesse ?? 1) * S.skala;
  const fellFarbe = '#' + new THREE.Color(hex(a.fell, '#d49440')).lerp(new THREE.Color('#f09a22'), 0.75 * (1 - u)).getHexString();
  const fig = baueVierbeiner(ctx, { ...a, fell: fellFarbe, halsband: false, muster: 'einfarbig' }, S);
  const kopfG = fig.gelenke.kopf;
  const huefte = fig.gelenke.koerper.parent;
  const kh = S.kopf.h * g, kt = S.kopf.t * g, kb = S.kopf.b * g;
  const kc = { y: kh * 0.42, z: kt * 0.22 };
  const zf = (k) => hash01(v + 3, 77, k);           // feste Zufallszahlen dieser Variante
  const seite = zf(1) < 0.5 ? 1 : -1;                // welches Ohr riesig ist

  // 1) Körper: Kartoffel statt Klotz (bis Stufe 0.55), sonst Klotz, leicht verbeult
  const rumpf = huefte.children[0], bauch = huefte.children[1];
  if (rumpf && rumpf.isMesh && schlecht > 0.45) {
    const B = S.rumpf.b * g, H = S.rumpf.h * g, L = S.rumpf.l * g;
    rumpf.geometry = kartoffel(THREE, B * 0.56, H * 0.6, L * 0.55, v + 1, 0.6 + schlecht);
    if (bauch && bauch.isMesh) bauch.visible = false;
  } else if (rumpf && rumpf.isMesh) {
    rumpf.rotation.z = (zf(2) - 0.5) * 0.08 * schlecht;
  }

  // 2) krumme Beine (fest eingebaut – die Pose dreht weiter das Gelenk), leicht ungleich lang
  const G = fig.gelenke;
  [G.arm_r, G.arm_l, G.bein_r, G.bein_l].forEach((bein, i) => {
    if (!bein) return;
    const krumm = new THREE.Group();
    for (const k of [...bein.children]) krumm.add(k);
    bein.add(krumm);
    krumm.rotation.set((zf(10 + i) - 0.5) * 0.5 * schlecht, 0, (zf(20 + i) - 0.5) * 0.65 * schlecht);
    krumm.scale.y = 1 + (zf(30 + i) - 0.5) * 0.16 * schlecht;
  });

  // 3) Kopf: verbeultes, rundes Kissen (Kinder malen Köpfe als Kreis), schief; Schnauze verrutscht; Ohren ungleich
  const kopfMesh = kopfG.children[0];
  if (kopfMesh && kopfMesh.isMesh) {
    if (schlecht > 0.25) {
      const rr = Math.min(kb, kh, kt) * lerp(0.3, 0.47, klemm01((schlecht - 0.25) / 0.6));
      const geo = kiste(kb, kh, kt, '#ffffff', { rund: rr }).geometry.clone();
      const pos = geo.attributes.position;
      const ph = [0, 1, 2].map((k) => hash01(v + 5, 61, k) * 2 * PI);
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
        const vorne = 1 - klemm01((z - kt * 0.18) / (kt * 0.3));      // Gesichtsfläche bleibt eben
        const k = 1 + 0.07 * schlecht * vorne * (Math.sin(9 * x / kb + ph[0]) * Math.cos(7 * y / kh + ph[1]) + 0.6 * Math.sin(11 * z / kt + ph[2]));
        pos.setXYZ(i, x * k, y * k, z * (vorne < 1 ? k : 1));
      }
      geo.computeVertexNormals(); geo.computeBoundingBox();
      kopfMesh.geometry = geo;
    }
    kopfMesh.rotation.z = seite * 0.16 * schlecht;
    kopfMesh.scale.set(1 + 0.1 * schlecht, 1 - 0.05 * schlecht, 1);
  }
  // Schnauze, Nase und Maul-Fläche rutschen zur Seite (Kinder treffen die Mitte nicht)
  for (const idx of [1, 2, 4]) {
    const t = kopfG.children[idx];
    if (t && t.isMesh) { t.position.x += -seite * 0.03 * g * schlecht; if (idx === 1) t.rotation.z = -seite * 0.12 * schlecht; }
  }
  const ohrMat = material(hex(a.ohren, '#5a3920'), { rau: 0.85 });
  for (const og of kopfG.children) {
    if (og.userData.seite == null) continue;
    og.traverse((o) => { if (o.isMesh) o.material = ohrMat; });
    const gross = og.userData.seite === seite;
    og.scale.set(gross ? lerp(1.6, 1.1, u) : lerp(0.75, 1.1, u), gross ? lerp(2.6, 1.12, u) : lerp(0.5, 1.12, u), gross ? lerp(1.7, 1.15, u) : lerp(0.7, 1.15, u));
  }

  // 4) Halsband rot + große runde Goldmarke (der Hinweis!) – bei schlechten Zeichnungen sogar extra groß
  const hf = hex(a.halsbandfarbe, '#e3261f');
  const band = kiste(kb * lerp(0.92, 0.84, u), lerp(0.1, 0.078, u) * g, kt * 0.8, hf, { rund: 0.025 * g, rau: 0.5 });
  band.position.set(0, -0.01 * g, kc.z - 0.02 * g); band.rotation.z = (zf(40) - 0.5) * 0.18 * schlecht; kopfG.add(band);
  const gold = material(hex(a.marke, '#f2c230'), { rau: 0.35, metall: 0.4, leuchten: 0.18 });
  const rM = lerp(0.078, 0.06, u) * g;
  const zMarke = kc.z - 0.02 * g + kt * 0.41 + 0.014 * g;
  const oese = torus(0.02 * g, 0.007 * g, '#f2c230', { material: gold }); oese.position.set(0, -0.06 * g, zMarke - 0.004 * g); kopfG.add(oese);
  const marke = zylinder(rM, rM, 0.02 * g, '#f2c230', { segmente: 22, material: gold });
  marke.rotation.x = PI / 2; marke.position.set((zf(41) - 0.5) * 0.04 * schlecht, -0.06 * g - rM - 0.01 * g, zMarke); kopfG.add(marke);
  for (const o of [band, oese, marke]) o.castShadow = true;
  markiere(band, 'halsband'); markiere(oese, 'marke'); markiere(marke, 'marke');

  // 5) Zeichnungs-Look (dicke Kinder-Striche, über den Rand gemalt, doppelte Krakel-Linien)
  const stil = zeichenStil(THREE, fig, {
    staerke: 1, dicke: lerp(0.032, 0.017, u) * g, strich: hex(a.strich, '#2a2422'), zittern: a.zittern ?? 0.6,
    leuchten: 0.75, daneben: lerp(0.05, 0.003, u) * g, doppelt: klemm01((0.7 - u) / 0.5), schraffur: lerp(1.8, 1, u), koernung: lerp(1.6, 1, u), seed: 101 + v,
  });
  const glanzTeile = [];
  fig.wurzel.traverse((x) => { if (x.isMesh && (x.userData.halsband || x.userData.marke) && !x.userData.umriss013) { x.userData.mat_basis = x.material; glanzTeile.push(x); } });

  // 6) Gesicht: krakelig gemalt (ungleiche Glubschaugen, schiefer Mund) – Cache-Schlüssel wie gesichtsEbene
  const gesicht = kopfG.children.find((o) => o.isMesh && o.material && o.material.map && o.material.map.isCanvasTexture);
  const tex = gesicht ? gesicht.material.map : null, x = tex ? tex.image.getContext('2d') : null;
  const ohren = kopfG.children.filter((o) => o.userData.seite != null);
  const setzeGesicht = fig.setzeGesicht;
  const gf = { u, v, seite, strich: hex(a.strich, '#2a2422') };
  let letzter = '';
  fig.setzeGesicht = (P0, t) => {
    setzeGesicht(P0, t);
    for (const gt of glanzTeile) gt.material = gt.userData.mat_basis;
    stil.aktualisiere(t);
    for (const og of ohren) { og.rotation.z *= 0.5; og.rotation.x = Math.min(og.rotation.x, 0.05) + 0.05 * Math.sin(t * 2.3 + og.userData.seite); }
    if (!x) return;
    const P = quantisiereGesicht(P0);
    const key = gesichtsSchluessel(P, 0) + `|${Math.floor((t + 1e-6) * 8) % 3}`;
    if (key === letzter) return;
    letzter = key;
    maleKritzelGesicht(x, P, gf, Math.floor((t + 1e-6) * 8) % 3);
    tex.needsUpdate = true;
  };
  return fig;
}

// ---------------------------------------------------------------- Gesicht (512er-Canvas wie gesicht.js)
const AUGE_X = 92, AUGE_Y = 236, BRAUE_Y = 160, MUND_Y = 372;

/** krakeliger Linienzug: Punkte mit leichtem Zittern (rein aus Zahlen, Bild für Bild gleich bei gleichem k). */
function krakel(x, punkte, seed, amp, zu = false) {
  x.beginPath();
  punkte.forEach(([px, py], i) => {
    const jx = (hash01(seed, i, 1) - 0.5) * 2 * amp, jy = (hash01(seed, i, 2) - 0.5) * 2 * amp;
    if (i) x.lineTo(px + jx, py + jy); else x.moveTo(px + jx, py + jy);
  });
  if (zu) x.closePath();
}
function kreisPunkte(cx, cy, rx, ry, n = 14, a0 = 0, bis = 2 * PI) {
  const p = [];
  for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * (bis - a0); p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
  return p;
}

function maleKritzelGesicht(x, P, gf, k) {
  const { u, v, seite, strich } = gf;
  const schlecht = 1 - u;
  x.clearRect(0, 0, 512, 512);
  x.save();
  x.lineCap = 'round'; x.lineJoin = 'round';
  x.strokeStyle = strich;
  const zitter = 1.6 + 2.2 * schlecht;
  const sd = 1000 + v * 37 + k * 7;
  // Augen: ungleich groß und hoch (das große Auge auf der Seite des großen Ohrs), Pupillen schielen
  const zu = P.augen === 'zu' || P.augen === 'bogen' || P.augen === 'kneifen' || P.auge_offen < 0.32;
  for (const s of [-1, 1]) {
    const gross = s === -seite;   // im Bild: Figur-links = Bild-rechts
    const r = 34 * (gross ? lerp(1.75, 1.0, u) : lerp(0.55, 1.0, u)) * (P.auge_groesse || 1);
    const cx = 256 + s * (AUGE_X + (gross ? 14 : -10) * schlecht) + P.blick_x * 10;
    const cy = AUGE_Y + (gross ? -22 : 18) * schlecht - P.blick_y * 9;
    if (zu) {
      x.lineWidth = 9;
      const froh = P.augen === 'bogen' || P.mund_kurve > 0.3;
      krakel(x, kreisPunkte(cx, cy + (froh ? 6 : 0), r * 0.9, r * (froh ? 0.75 : 0.25), 10, froh ? PI * 1.08 : 0.05, froh ? PI * 1.92 : PI - 0.05), sd + s, zitter);
      x.stroke();
      continue;
    }
    const off = Math.min(1.15, P.auge_offen ?? 1);
    if (u < 0.75) {
      // Glubschauge: weißer Augapfel, Bleistift-Rand, schwarze Pupille (schielt bei schlechten Zeichnungen)
      x.fillStyle = '#fffdf6';
      krakel(x, kreisPunkte(cx, cy, r, r * off, 16), sd + 10 + s, zitter * 0.6, true); x.fill();
      x.lineWidth = 8; x.stroke();
      const pr = r * lerp(0.42, 0.55, u);
      const sx = (s * 0.35 * schlecht + P.blick_x * 0.3) * r, sy = (s * -0.2 * schlecht - P.blick_y * 0.25) * r;
      x.fillStyle = '#1d1a1a';
      krakel(x, kreisPunkte(cx + sx, cy + sy * off, pr, pr * off, 12), sd + 20 + s, zitter * 0.4, true); x.fill();
      x.fillStyle = '#ffffff';
      x.beginPath(); x.arc(cx + sx + pr * 0.35, cy + sy * off - pr * 0.35, pr * 0.3, 0, 2 * PI); x.fill();
    } else {
      // fast perfekt: dunkle runde Kulleraugen mit Glanz (wie Buddy), nur etwas krakelig
      x.fillStyle = '#1d1a1a';
      krakel(x, kreisPunkte(cx, cy, r * 1.05, r * 1.15 * off, 16), sd + 30 + s, zitter * 0.5, true); x.fill();
      x.fillStyle = '#ffffff';
      x.beginPath(); x.arc(cx + r * 0.35, cy - r * 0.42 * off, r * 0.32, 0, 2 * PI); x.fill();
      x.beginPath(); x.arc(cx - r * 0.3, cy + r * 0.38 * off, r * 0.14, 0, 2 * PI); x.fill();
    }
    if (P.glitzer > 0.05) {
      x.fillStyle = `rgba(255,255,255,${0.9 * P.glitzer})`;
      x.beginPath(); x.arc(cx - r * 0.2, cy - r * 0.2, r * 0.18, 0, 2 * PI); x.fill();
    }
  }
  // Brauen: krakelige Striche (nur angedeutet)
  x.lineWidth = 10;
  for (const s of [-1, 1]) {
    const bx = 256 + s * AUGE_X, by = BRAUE_Y - (P.braue_hoehe || 0) * 22 + (s === seite ? 10 : -6) * schlecht;
    const w = 0.5 * s * (P.braue_winkel || 0);
    krakel(x, [[bx - 30, by + 4 + w * 18], [bx, by - 6], [bx + 30, by + 4 - w * 18]], sd + 40 + s, zitter);
    x.stroke();
  }
  // Mund (auf der Schnauze): offen mit Zunge oder ein schiefer Strich-Smiley
  const mx = 256 + (seite * 14) * schlecht, my = MUND_Y + 6 * schlecht;
  const offen = Math.max(P.mund_offen || 0, P.mund_form === 'zunge' ? 0.55 : 0, P.mund_form === 'o' ? 0.6 : 0);
  x.lineWidth = 9;
  if (offen > 0.25) {
    const h = 26 + 34 * Math.min(1, offen);
    x.fillStyle = '#5a1a1e';
    krakel(x, [[mx - 46, my - 8], [mx, my - 2 + 6 * schlecht], [mx + 46, my - 10], [mx + 30, my + h * 0.6], [mx, my + h], [mx - 32, my + h * 0.55]], sd + 50, zitter, true);
    x.fill(); x.stroke();
    if (P.mund_form === 'zunge' || offen > 0.45) {
      x.fillStyle = '#ff8fa3';
      krakel(x, kreisPunkte(mx + 4, my + h * 0.72, 22, 20, 10, 0, PI), sd + 60, zitter * 0.6);
      x.fill(); x.lineWidth = 6; x.stroke();
    }
  } else {
    const kurve = (P.mund_kurve ?? 0.5) * 22;
    krakel(x, [[mx - 50, my - kurve * 0.4 - 6 * schlecht], [mx - 24, my + kurve * 0.6], [mx, my + kurve * 0.8], [mx + 26, my + kurve * 0.5], [mx + 48, my - kurve * 0.5 + 8 * schlecht]], sd + 70, zitter);
    x.stroke();
  }
  x.restore();
}
