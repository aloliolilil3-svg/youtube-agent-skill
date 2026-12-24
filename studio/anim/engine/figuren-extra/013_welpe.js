// Körper „welpe“ für Film 013 (Buddy; auch sonst nutzbar): kleiner, knuddeliger Klötzchen-Welpe – großer Kopf,
// kurze Beine, Schlappohren in eigener (dunkler) Farbe, runde schwarze Kulleraugen mit Glanz, weißer Brustfleck,
// rotes Halsband mit großer runder Goldmarke. Baut auf dem Vierbeiner aus tiere.js auf (alle Haltungen, Trab,
// Sitzen, Liegen, Pfote heben, Schwanzwedeln nach Stimmung, Ohren je nach Stimmung) und ergänzt die Teile danach.
//
// Buddy (Besetzung): { "koerper": "welpe", "fell": "#c98a3a", "ohren": "#5a3920", "halsbandfarbe": "rot" }
// (alles andere sind schon die Standardwerte). Was er „in der Hand“ hält (Ball), trägt er im Maul.
// Gezeichneter Buddy (Teile 2 und 3): dazu "gezeichnet": 1 – Bleistift-Umriss, Buntstift-Schraffur, leichtes
// Papier-Leuchten und zitternde Trickfilm-Linien (013_zeichenstil.js); ohne „gezeichnet“ bleibt alles wie bisher.

import { registriereKoerper } from '../registry.js';
import { hex, hellig } from '../farben.js';
import { kiste, zylinder, torus, material } from '../bau.js';
import { quantisiereGesicht, gesichtsSchluessel } from '../gesicht.js';
import { baueVierbeiner, vierbeinerMasse } from './tiere.js';
import { zeichenStil, markiere } from './013_zeichenstil.js';
import { kopfGeo013 } from './013_hundekopf.js';

const PI = Math.PI;

const WELPE = {
  name: 'welpe', skala: 0.72, fell: '#c98a3a', fell2: '#f6ead2',
  beinL: 0.2, beinB: 0.11, rumpf: { b: 0.32, h: 0.26, l: 0.48 }, kopf: { b: 0.44, h: 0.38, t: 0.36 },
  schnauze: { b: 0.22, h: 0.13, t: 0.11 }, ohren: 'schlapp', schwanz: { l: 0.2, d: 0.07, winkel: 0.9, spitze: false },
};

const FARBE = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });

registriereKoerper({
  name: 'welpe', aliase: ['puppy', 'hundewelpe', 'huendchen'],
  beschreibung: 'Kleiner, knuddeliger Klötzchen-Welpe: großer Kopf, kurze Beine, Schlappohren in eigener Farbe, runde schwarze Kulleraugen, weißer Brustfleck, Halsband mit großer runder Goldmarke; wedelt mehr, wenn er sich freut (Buddy) – mit „gezeichnet“ eine lebendig gewordene Zeichnung (Bleistift-Umriss, Buntstift-Schraffur, zitternde Linien).',
  parameter: {
    groesse: { typ: 'zahl', min: 0.3, max: 4, standard: 1, beschreibung: 'Skalierung (1 = Welpe, Kopf oben ≈ 0.57 m – reicht einem Kind bis zur Hüfte)' },
    fell: FARBE('#c98a3a', 'Fellfarbe (goldbraun)'),
    fell2: FARBE('#f6ead2', 'Schnauze, Bauch und Pfoten'),
    ohren: FARBE('#5a3920', 'Schlappohren (dunkelbraun)'),
    brustfleck: FARBE('#fbf8f2', 'Brustfleck (weiß)'),
    halsband: { typ: 'bool', standard: true },
    halsbandfarbe: FARBE('rot', 'Halsband'),
    marke: FARBE('#f2c230', 'runde Hundemarke am Halsband (gold)'),
    augenfarbe: FARBE('#120c0a', 'Augen (schwarz)'),
    runde_augen: { typ: 'bool', standard: true, beschreibung: 'runde schwarze Kulleraugen mit Glanzpunkten (false = ovale Augen wie beim Hund)' },
    gezeichnet: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'lebendige Zeichnung statt echtem Hund: 1 = deutlicher Bleistift-Umriss, Buntstift-Schraffur, leichtes Papier-Leuchten und zitternde Trickfilm-Linien (0.4 = nur angedeutet); 0 = echter Buddy' },
    strich: FARBE('#2a2422', 'Farbe des Bleistift-Umrisses (nur mit „gezeichnet“)'),
    zittern: { typ: 'zahl', min: 0, max: 1, standard: 0.5, beschreibung: 'wie sehr die gezeichneten Linien zittern (Trickfilm-Look, nur mit „gezeichnet“)' },
  },
  masse: (a) => ({ ...vierbeinerMasse(WELPE, a), kopfgeo013: kopfGeo013(WELPE, a) }),
  baue: (ctx, a) => baueWelpe(ctx, a),
});

function baueWelpe(ctx, a) {
  const THREE = ctx.THREE;
  const g = (a.groesse ?? 1) * WELPE.skala;
  const fig = baueVierbeiner(ctx, { ...a, halsband: false }, WELPE);
  const kopfG = fig.gelenke.kopf;
  const huefte = fig.gelenke.koerper.parent;
  const kh = WELPE.kopf.h * g, kt = WELPE.kopf.t * g, kb = WELPE.kopf.b * g;
  const kc = { y: kh * 0.42, z: kt * 0.22 };

  // 1) Schlappohren dunkel (die Ohr-Gruppen tragen userData.seite)
  const ohrMat = material(hex(a.ohren, '#5a3920'), { rau: 0.85 });
  for (const og of kopfG.children) {
    if (og.userData.seite == null) continue;
    og.traverse((o) => { if (o.isMesh) o.material = ohrMat; });
    og.scale.set(1.1, 1.12, 1.15);               // etwas größer und weicher (Welpe)
  }

  // 2) weißer Brustfleck vorn am Rumpf (Schild-Form aus zwei Klötzen)
  const B = WELPE.rumpf.b * g, H = WELPE.rumpf.h * g, L = WELPE.rumpf.l * g, bB = WELPE.beinB * g;
  const vorn = L - 0.9 * bB;                       // Vorderseite des Rumpfs (Koordinaten der Hüfte)
  const weiss = hex(a.brustfleck, '#fbf8f2');
  const matW = material(weiss, { rau: 0.85 });
  const f1 = kiste(B * 0.62, H * 0.52, 0.03 * g, weiss, { rund: 0.012 * g, material: matW }); f1.position.set(0, H * 0.5, vorn + 0.004 * g);
  const f2 = kiste(B * 0.34, H * 0.3, 0.03 * g, weiss, { rund: 0.012 * g, material: matW }); f2.position.set(0, H * 0.2, vorn + 0.002 * g);
  huefte.add(f1, f2);

  // 3) Halsband mit großer runder Goldmarke (an der Ringöse)
  if (a.halsband !== false) {
    const hf = hex(a.halsbandfarbe, '#e0403a');
    const band = kiste(kb * 0.84, 0.075 * g, kt * 0.78, hf, { rund: 0.025 * g, rau: 0.45 });
    band.position.set(0, -0.005 * g, kc.z - 0.02 * g); kopfG.add(band);
    const gold = material(hex(a.marke, '#f2c230'), { rau: 0.22, metall: 0.75, leuchten: 0.12 });
    const zMarke = kc.z - 0.02 * g + kt * 0.39 + 0.012 * g;
    const oese = torus(0.018 * g, 0.006 * g, '#f2c230', { material: gold }); oese.position.set(0, -0.045 * g, zMarke - 0.004 * g); kopfG.add(oese);
    const marke = zylinder(0.058 * g, 0.058 * g, 0.018 * g, '#f2c230', { segmente: 24, material: gold });
    marke.rotation.x = PI / 2; marke.position.set(0, -0.105 * g, zMarke); kopfG.add(marke);
    const rand = torus(0.052 * g, 0.006 * g, '#f2c230', { material: material(hellig(hex(a.marke, '#f2c230'), -0.2), { rau: 0.3, metall: 0.7 }) });
    rand.position.set(0, -0.105 * g, zMarke + 0.009 * g); kopfG.add(rand);
    for (const o of [band, oese, marke, rand]) o.castShadow = true;
    markiere(band, 'halsband');
    for (const o of [oese, marke, rand]) markiere(o, 'marke');
  }

  // 4) gezeichneter Buddy (lebendige Zeichnung): Umriss, Schraffur, Leuchten – nur mit „gezeichnet“ > 0
  const stil = (a.gezeichnet ?? 0) > 0.001
    ? zeichenStil(THREE, fig, { staerke: a.gezeichnet, dicke: 0.0155 * g, strich: hex(a.strich, '#2a2422'), zittern: a.zittern ?? 0.5, leuchten: 0.7, seed: 7 })
    : null;
  // Halsband und Marke: Grundmaterial merken – „marke_leuchten“ tauscht es nur für ein Bild aus (jedes Bild zurück)
  const glanzTeile = [];
  fig.wurzel.traverse((x) => { if (x.isMesh && (x.userData.halsband || x.userData.marke) && !x.userData.umriss013) { x.userData.mat_basis = x.material; glanzTeile.push(x); } });

  // 5) Gesicht: Schlappohren bleiben schlapp (das Aufstellen bei Staunen/Freude nur gedämpft), Brauen warm braun,
  //    runde schwarze Kulleraugen – über das gezeichnete Gesicht gemalt, mit demselben Cache-Schlüssel wie
  //    gesichtsEbene (das Bild bleibt eine reine Funktion des Ausdrucks)
  const ohren = kopfG.children.filter((o) => o.userData.seite != null);
  const gesicht = kopfG.children.find((o) => o.isMesh && o.material && o.material.map && o.material.map.isCanvasTexture);
  const tex = gesicht ? gesicht.material.map : null, x = tex ? tex.image.getContext('2d') : null;
  const augenfarbe = hex(a.augenfarbe, '#120c0a');
  const braue = hellig(hex(a.ohren, '#5a3920'), 0.12);
  const rund = a.runde_augen !== false;
  const setzeGesicht = fig.setzeGesicht;
  let letzter = '';
  fig.setzeGesicht = (P0, t) => {
    setzeGesicht(P0, t);
    for (const x of glanzTeile) x.material = x.userData.mat_basis;
    if (stil) stil.aktualisiere(t);
    for (const og of ohren) { og.rotation.z *= 0.45; og.rotation.x = Math.min(og.rotation.x, 0.04) + 0.04 * Math.sin(t * 2.7 + og.userData.seite); }
    if (!x) return;
    const P = quantisiereGesicht(P0);
    const key = gesichtsSchluessel(P, P.traenen > 0.01 ? Math.floor(t * 30) : 0);
    if (key === letzter) return;
    letzter = key;
    maleWelpenGesicht(x, P, augenfarbe, braue, rund);
    tex.needsUpdate = true;
  };
  return fig;
}

const AUGE_X = 92, AUGE_Y = 236, BRAUE_Y = 152;

function stern4(x, cx, cy, r) {
  x.beginPath();
  for (let i = 0; i < 8; i++) {
    const w = (i * PI) / 4 - PI / 2, rr = i % 2 ? r * 0.28 : r;
    const px = cx + Math.cos(w) * rr, py = cy + Math.sin(w) * rr;
    if (i) x.lineTo(px, py); else x.moveTo(px, py);
  }
  x.closePath();
}

/** Brauen (warm braun) und runde schwarze Augen mit Glanzpunkten über das gezeichnete Gesicht malen. */
function maleWelpenGesicht(x, P, farbe, braue, rund) {
  x.save();
  x.lineCap = 'round';
  // Brauen wie gesicht.js, nur in Fellbraun (deckt die hellen Standard-Brauen)
  for (const s of [-1, 1]) {
    const bx = 256 + s * AUGE_X, by = BRAUE_Y - P.braue_hoehe * 24 - P.braue_schief * s * 13;
    x.save(); x.translate(bx, by); x.rotate(0.48 * s * P.braue_winkel);
    x.strokeStyle = braue; x.lineWidth = 15 * P.braue_dicke + 3;
    x.beginPath(); x.moveTo(-31, 3); x.quadraticCurveTo(0, -6, 31, 3); x.stroke();
    x.restore();
  }
  const form = P.augen_b && (P.augen_k || 0) > 0.5 ? P.augen_b : P.augen;
  if (rund && form === 'oval' && P.auge_offen >= 0.3) {
    const g = P.auge_groesse * 1.08, off = Math.min(1.12, P.auge_offen);
    for (const s of [-1, 1]) {
      if (s > 0 && P.zwinkern > 0.5) continue;
      const bx = 256 + s * AUGE_X + P.blick_x * 13, by = AUGE_Y - P.blick_y * 11;
      x.fillStyle = farbe;
      x.beginPath(); x.ellipse(bx, by, 36 * g, 40 * g * off, 0, 0, 2 * PI); x.fill();
      if (P.glanz > 0) {
        x.fillStyle = `rgba(255,255,255,${0.97 * P.glanz})`;
        x.beginPath(); x.arc(bx + 12 * g, by - 14 * g * Math.min(1, off), 12 * g, 0, 2 * PI); x.fill();
        x.beginPath(); x.arc(bx - 11 * g, by + 13 * g * Math.min(1, off), 5.5 * g, 0, 2 * PI); x.fill();
      }
      if (P.glitzer > 0.01) {
        x.fillStyle = `rgba(255,255,255,${0.95 * P.glitzer})`;
        stern4(x, bx + 13 * g, by - 6 * g, 16 * g); x.fill();
      }
    }
  }
  x.restore();
}
