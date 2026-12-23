// Aktionen für Film 013, Teile 2 und 3 (auch sonst nutzbar): ein Hund (oder eine Hunde-Zeichnung) beißt in den
// Ärmel einer Person und zerrt daran – auf der Stelle oder er zieht sie hinter sich her.
//   aermel_zerren     (Zustand, Tiere) beißt in den Ärmel von „ziel“ und zerrt in kräftigen Rucken: Vorderbeine nach
//                     vorn gestemmt, Po tief, Kopf hoch und schüttelnd, Schwanz wedelt. Das Maul sitzt genau am
//                     Handgelenk der Person (Kopfhöhe passt sich an). Die Person bekommt „am_aermel_gezogen“ automatisch.
//                     Mit „nach“: der Hund läuft rückwärts voran und zieht die Person mit – die Person braucht dazu
//                     „mitgezogen_zu“ mit demselben Ziel und denselben von/bis (beide rechnen denselben Weg).
//   mitgezogen_zu     (Zustand, Menschen) wird am Ärmel zu „ziel“ gezogen: stolpert vorgebeugt hinterher, der Arm
//                     zeigt nach vorn zum Zieher, der andere Arm rudert.
//   am_aermel_gezogen (Geste) der Arm wird nach vorn gezogen, Oberkörper lehnt mit, kleine Rucke (kommt automatisch).
//   losreissen        (Geste) reißt den Arm mit einem Ruck los, dreht sich weg (genervt).
// Alles reine Funktionen der Zeit (Pläne einmal beim Laden; der Weg der Person ist eine feste Formel, die beide
// Aktionen gleich ausrechnen).

import { registriereAktion } from '../registry.js';
import { profil, richtungZu } from '../zustaende.js';
import { winkelLerp, normWinkel } from '../pose.js';
import { clamp, EASING } from '../zeit.js';
import { kopfGeo013 } from '../figuren-extra/013_hundekopf.js';

const PI = Math.PI;
const sanft = EASING.sanft;
const SITZ_BEIN = PI / 2 - 0.06, SITZ_NEIGUNG = 0.5;   // wie tiere.js
const zustand = (z, aend) => ({ ...z, haende: { ...z.haende }, ...aend });

// ---------------------------------------------------------------- gemeinsame Rechnung
/** Haltung der gezogenen Person (Teilpose-Werte). r = Ruck 0..1. */
export const ZUG = { lehnen: 0.24, lehnen_ruck: 0.06, arm: -0.72, arm_ruck: -0.12, dreh: 0.12 };

/** Ruck-Rhythmus: schnelles Anziehen, langsames Nachlassen (0..1), Takt nach Stärke. */
export function ruck(l, staerke = 1) {
  if (!(l > 0)) return 0;
  const T = 0.52 / clamp(0.7 + 0.3 * staerke, 0.6, 1.4);
  const ph = (l % T) / T;
  return ph < 0.24 ? sanft(ph / 0.24) : 1 - sanft((ph - 0.24) / 0.76);
}

/** Hand (Handgelenk) der gezogenen Person in ihren Koordinaten (+Z vorn, rechts = −X), k = Körpergröße (Kind 0.66). */
export function zugHand(k, seite, r) {
  const huefte = 0.74 * k, armX = 0.51 * k, armY = 0.62 * k, armL = 0.555 * k;   // wie menschMasse(); armL bis zum Ärmelbündchen
  const lean = ZUG.lehnen + ZUG.lehnen_ruck * r, alpha = ZUG.arm + ZUG.arm_ruck * r, psi = -seite * ZUG.dreh * (0.6 + 0.4 * r);
  // Arm (0, −armL, 0.02) um x gedreht, an der Schulter (seite·armX, armY, 0)
  const ax = seite * armX, ay = armY - armL * Math.cos(alpha) - 0.02 * Math.sin(alpha), az = -armL * Math.sin(alpha) + 0.02 * Math.cos(alpha);
  // Oberkörper: Euler XYZ (erst um y drehen, dann um x lehnen)
  const x1 = ax * Math.cos(psi) + az * Math.sin(psi), z1 = -ax * Math.sin(psi) + az * Math.cos(psi);
  const y2 = ay * Math.cos(lean) - z1 * Math.sin(lean), z2 = ay * Math.sin(lean) + z1 * Math.cos(lean);
  return { x: x1, y: huefte + y2, z: z2, lean, alpha, psi };
}

/** Grobe Kopf-Geometrie für andere Vierbeiner (aus den Maßen). */
function kopfGeoAus(m) {
  const g = m.skala / 0.45;
  const L0 = m.bein.l, bB = m.bein.b, H = m.torso.h, kh = m.kopf.h, kt = m.kopf.t;
  const zAbstand = Math.max(0.1, 0.34 * g - 1.8 * bB);
  const hals = { y: H * 0.72, z: zAbstand + bB * 0.5 };
  const kopfG = { y: 0.03 * g, z: 0.04 * g };
  const mund = { y: kh * 0.42 - kh * 0.24 - 0.04 * g, z: kt * 0.72 + 0.12 * g };
  return { g, L0, zAbstand, hals, kopfG, mund, rearH: bB / 2 + 0.015 * g, kopfMitte: m.kopfMitte, sitzKopf: m.kopfMitte + 0.05 * g };
}

/** Zerr-Haltung des Hundes (Teilpose); kopf = Kopfneigung (rad, − = hoch), r = Ruck, l = Zeit. */
const HUND = { bein: -0.3, koerper: -0.24, zurueck: 0.035 };
function hundPose(kopf, r, l, st, wedel = true) {
  const s = clamp(-HUND.bein / SITZ_BEIN);
  const schuett = Math.sin(2 * PI * 3.1 * l) * 0.15 * st;
  return {
    wurzel: [0, -0.006 * r, -HUND.zurueck * r * st],
    koerper: [HUND.koerper - 0.06 * r, 0.25 * schuett, 0],
    kopf: [kopf - 0.42 * s, schuett, 0.5 * schuett],
    arm_r: [-0.3, 0, 0], arm_l: [-0.3, 0, 0],
    bein_r: [HUND.bein, 0, -0.06], bein_l: [HUND.bein, 0, 0.06],
    schwanz: wedel ? [-0.25, 0.75 * Math.sin(2 * PI * 3.4 * l), 0] : [0, 0, 0],
  };
}

/** Maul des Hundes in seinen Koordinaten für Kopfneigung kopf (wie setzePose in tiere.js gerechnet). */
function maulBei(G, kopf, r = 0, st = 1) {
  const s = clamp(-HUND.bein / SITZ_BEIN);
  const yH = G.L0 - 0.006 * r - s * (G.sitzKopf - G.kopfMitte + G.L0 - G.rearH);
  const phi = -SITZ_NEIGUNG * s + 0.5 * (HUND.koerper - 0.06 * r);
  const th = kopf;                                   // = p.kopf[0] + 0.42·s (siehe hundPose)
  const my = G.mund.y * Math.cos(th) - G.mund.z * Math.sin(th), mz = G.mund.y * Math.sin(th) + G.mund.z * Math.cos(th);
  const hy = G.hals.y + G.kopfG.y + my, hz = G.hals.z + G.kopfG.z + mz;
  const Y = hy * Math.cos(phi) - hz * Math.sin(phi), Z = hy * Math.sin(phi) + hz * Math.cos(phi);
  return { y: yH + Y, z: -G.zAbstand + Z - HUND.zurueck * r * st };
}

/** Kopfneigung, bei der das Maul die Höhe y erreicht (Binärsuche zwischen −1.2 und 0.5). */
function kopfFuer(G, y, r, st) {
  let a = -1.2, b = 0.5;
  for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (maulBei(G, m, r, st).y > y) a = m; else b = m; }
  return (a + b) / 2;
}

/** Weg der gezogenen Person (gemeinsam für „mitgezogen_zu“ und „aermel_zerren“ mit „nach“). */
export function zugWeg(start, ziel, dauer, tempo = 1.5) {
  const dx = ziel.x - start.x, dz = ziel.z - start.z;
  const L = Math.hypot(dx, dz);
  const kurs = L > 0.01 ? Math.atan2(dx, dz) : start.richtung;
  const tDreh = L > 0.05 ? Math.min(0.3, (Math.abs(normWinkel(kurs - start.richtung)) / PI) * 0.4) : 0;
  const T = dauer ?? tDreh + L / tempo + 0.3;
  const tLauf = Math.max(0.2, T - tDreh);
  const pr = profil(L, tLauf, 0.3);
  return {
    dauer: tDreh + tLauf, L, kurs, tDreh, tLauf,
    bei(l) {
      if (l < tDreh) return { x: start.x, z: start.z, richtung: winkelLerp(start.richtung, kurs, sanft(l / tDreh)), s: 0, v: 0 };
      const s = pr.s(Math.min(l - tDreh, tLauf));
      return { x: start.x + (L > 0 ? (dx / L) * s : 0), z: start.z + (L > 0 ? (dz / L) * s : 0), richtung: kurs, s, v: pr.v(l - tDreh) };
    },
  };
}

/** Größe k der Person (Kind 0.66) aus ihrer Hand-Höhe (ablauf.js: Hand = Hüfte·0.95). */
function personK(ctx, ziel, q) {
  const qh = ctx.punkt(`${ziel}.hand_rechts`);
  const huefte = qh ? (qh.y - q.y) / 0.95 : 0.74;
  return clamp(huefte / 0.74, 0.3, 2);
}

const welt = (q, r, lx, lz) => ({ x: q.x + lx * Math.cos(r) + lz * Math.sin(r), z: q.z - lx * Math.sin(r) + lz * Math.cos(r) });

// ---------------------------------------------------------------- aermel_zerren (Zustand, Tiere)
registriereAktion({
  art: 'zustand',
  name: 'aermel_zerren', aliase: ['am_aermel_ziehen', 'sleeve_tug', 'aermel_beissen'],
  beschreibung: 'Ein Hund (welpe, kritzelhund, hund …) beißt in den Ärmel einer Person („ziel“) und zerrt in kräftigen Rucken – Vorderbeine gestemmt, Kopf hoch und schüttelnd, das Maul genau am Handgelenk; die Person bekommt „am_aermel_gezogen“ automatisch. Mit „nach“ läuft der Hund rückwärts voran und zieht die Person mit (die Person braucht dazu „mitgezogen_zu“ mit demselben Ziel und denselben von/bis).',
  standard_dauer: 2.5,
  parameter: {
    ziel: { typ: 'ziel', pflicht: true, beschreibung: 'an wessen Ärmel (Figur, steht)' },
    hand: { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts', beschreibung: 'welcher Ärmel (rechts = rechte Hand der Person)' },
    nach: { typ: 'ziel', beschreibung: 'wohin die Person gezogen wird (Spot/Punkt) – dann zieht der Hund sie mit; die Person braucht „mitgezogen_zu“ mit demselben Ziel und denselben von/bis' },
    staerke: { typ: 'zahl', min: 0, max: 2, standard: 1, beschreibung: 'wie heftig gezerrt wird (Rucke, Kopfschütteln)' },
    anlauf: { typ: 'zahl', min: 0, max: 1.5, standard: 0.3, beschreibung: 'Sekunden, in denen der Hund vom Startplatz an den Ärmel springt (0 = hält schon fest)' },
    abstand: { typ: 'zahl', min: -0.4, max: 0.4, standard: 0, beschreibung: 'Feinabstimmung: Hund steht so viel weiter weg (+) bzw. näher (−) (m)' },
    tempo: { typ: 'zahl', min: 0.3, max: 4, standard: 1.5, beschreibung: 'nur mit „nach“ ohne dauer/bis: Meter pro Sekunde (wie bei „mitgezogen_zu“)' },
  },
  plane(start, p, ctx) {
    const m = ctx.masse;
    if (m.art !== 'vierbeiner') ctx.warnung(`„aermel_zerren“ ist für Vierbeiner gedacht (welpe, kritzelhund, hund) – ${ctx.figur} hat Körper „${m.art || 'mensch'}“.`);
    if (start.haltung !== 'stehen') ctx.fehler(`${ctx.figur} ${start.haltung === 'sitzen' ? 'sitzt' : 'liegt'} gerade – vorher „aufstehen“.`);
    const ziel = typeof p.ziel === 'string' ? p.ziel.split('.')[0] : null;
    const q = ziel ? ctx.punkt(ziel) : null;
    const dauer0 = ctx.dauer ?? 2.5;
    const fest = () => ({ x: start.x, y: start.y, z: start.z, richtung: start.richtung, haltung_von: 'stehen', haltung_zu: 'stehen', k: 0, sichtbar: start.sichtbar, skala: start.skala });
    if (!q || q.art !== 'figur') {
      if (q) ctx.fehler(`„aermel_zerren“ braucht als Ziel eine Figur (hier „${p.ziel}“).`);
      return { dauer: dauer0, ende: zustand(start, {}), wurzel: fest };
    }
    const G = m.kopfgeo013 || kopfGeoAus(m);
    const st = p.staerke ?? 1;
    const seite = p.hand === 'links' ? 1 : -1;
    const k = personK(ctx, ziel, q);
    // Maul ans Handgelenk: Kopfneigung für Ruhe (r = 0) und vollen Ruck (r = 1)
    const H0 = zugHand(k, seite, 0), H1 = zugHand(k, seite, 1);
    const yBoden = q.y || 0;
    const kopf0 = kopfFuer(G, H0.y, 0, st), kopf1 = kopfFuer(G, H1.y, 1, st);
    const M0 = maulBei(G, kopf0, 0, st);
    if (Math.abs(M0.y - H0.y) > 0.05) ctx.warnung(`${ctx.figur} reicht nicht gut an den Ärmel (Maul ${M0.y.toFixed(2)} m, Hand ${H0.y.toFixed(2)} m hoch) – Größe des Hundes („groesse“) oder der Person prüfen.`);
    const vor = M0.z + (p.abstand ?? 0);
    // Weg der Person (nur mit „nach“) – dieselbe Formel wie „mitgezogen_zu“
    let weg = null;
    if (p.nach != null) {
      const zq = ctx.punkt(p.nach);
      if (zq) weg = zugWeg({ x: q.x, z: q.z, richtung: q.richtung ?? 0 }, zq, ctx.dauer, p.tempo ?? 1.5);
    }
    const dauer = weg ? weg.dauer : dauer0;
    const anlauf = Math.min(p.anlauf ?? 0.3, dauer * 0.45);
    const griff = (l) => {
      const P = weg ? weg.bei(l) : { x: q.x, z: q.z, richtung: q.richtung ?? 0, s: 0, v: 0 };
      const w = welt(P, P.richtung, H0.x, H0.z + vor);
      return { x: w.x, z: w.z, richtung: P.richtung + PI, s: P.s, v: P.v };
    };
    const g0 = griff(0);
    const d0 = Math.hypot(g0.x - start.x, g0.z - start.z);
    if (d0 > 2.5 && anlauf > 0) ctx.warnung(`${ctx.figur} ist ${d0.toFixed(1)} m vom Ärmel entfernt – vorher näher heran (rennen_zu mit "abstand": 0.6) oder mehr „anlauf“.`);
    const gE = griff(dauer);
    const tempoRueck = weg && weg.tLauf > 0 ? weg.L / weg.tLauf : 0;
    const r0 = start.richtung;
    return {
      dauer,
      ende: zustand(start, { x: gE.x, z: gE.z, richtung: gE.richtung }),
      wurzel(l) {
        const G2 = griff(l);
        if (l < anlauf) {
          const u = sanft(l / anlauf);
          return { x: start.x + (G2.x - start.x) * u, y: start.y + 0.12 * Math.sin(PI * clamp(l / anlauf)) * Math.min(1, d0), z: start.z + (G2.z - start.z) * u, richtung: winkelLerp(r0, G2.richtung, sanft(clamp(l / (anlauf * 0.7)))), haltung_von: 'stehen', haltung_zu: 'stehen', k: 0, sichtbar: start.sichtbar, skala: start.skala };
        }
        return { x: G2.x, y: start.y, z: G2.z, richtung: G2.richtung, haltung_von: 'stehen', haltung_zu: 'stehen', k: 0, sichtbar: start.sichtbar, skala: start.skala };
      },
      gang(l) {
        if (l < anlauf) return d0 > 0.05 ? { art: 'rennen', distanz: d0 * sanft(l / anlauf), staerke: Math.sin(PI * clamp(l / anlauf)), schritt: m.schritt * 1.4 } : null;
        if (!weg) return null;
        const P = weg.bei(l);
        // rückwärts: die Beine laufen rückwärts (wie „rueckwaerts_zu“)
        return P.v > 0.01 ? { art: 'gehen', distanz: -P.s, staerke: clamp(P.v / Math.max(tempoRueck * 0.6, 0.5)), schritt: m.schritt * 0.75 } : null;
      },
      pose(l) {
        const lz = l - anlauf;
        const r = lz > 0 ? ruck(lz, st) * (weg ? 0.6 : 1) : 0;
        const kopf = kopf0 + (kopf1 - kopf0) * r;
        const w = l < anlauf ? sanft(clamp((l - anlauf * 0.5) / (anlauf * 0.5 + 1e-6))) : 1 - sanft(clamp((l - (dauer - 0.12)) / 0.12));
        return { modus: 'ersetzen', gewicht: w, teil: hundPose(kopf, r, l, st) };
      },
      gesten_fuer: weg ? [] : [{ figur: ziel, aktion: 'am_aermel_gezogen', von: 0, dauer, params: { hand: p.hand || 'rechts', staerke: st, anlauf, ziel: ctx.figur } }],
    };
  },
});

// ---------------------------------------------------------------- am_aermel_gezogen (Geste, Menschen)
function gezogenPose(l, p, r) {
  const seite = p.hand === 'links' ? 1 : -1;
  const H = zugHand(0.66, seite, r);
  const anderer = [-0.35 - 0.25 * r + 0.12 * Math.sin(l * 9), 0, seite * -(0.55 + 0.25 * r)];
  const zug = [H.alpha, 0, 0];
  const teil = { koerper: [H.lean, H.psi, 0], kopf: [0.14 + 0.05 * r, 0, 0] };
  if (seite < 0) { teil.arm_r = zug; teil.arm_l = [anderer[0], 0, -anderer[2]]; } else { teil.arm_l = zug; teil.arm_r = [anderer[0], 0, anderer[2]]; }
  return teil;
}

registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.22, aus: 0.25,
  name: 'am_aermel_gezogen', aliase: ['gezerrt_werden', 'sleeve_pulled'],
  beschreibung: 'Wird am Ärmel gezogen: der Arm streckt sich nach vorn unten (zum Hund), der Oberkörper lehnt mit, bei jedem Ruck ein Stück mehr, der andere Arm rudert (kommt bei „aermel_zerren“ automatisch).',
  standard_dauer: 2, blick: true,
  parameter: {
    hand: { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts', beschreibung: 'welcher Arm gezogen wird' },
    staerke: { typ: 'zahl', min: 0, max: 2, standard: 1, beschreibung: 'Stärke der Rucke' },
    anlauf: { typ: 'zahl', min: 0, max: 1.5, standard: 0, beschreibung: 'erst nach so vielen Sekunden geht das Rucken los' },
    ziel: { typ: 'ziel', beschreibung: 'wohin geschaut wird (der Hund)' },
  },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l'],
  pose(l, d, p) {
    const lz = l - (p.anlauf ?? 0);
    const r = lz > 0 ? ruck(lz, p.staerke ?? 1) : 0;
    return gezogenPose(l, p, r);
  },
});

// ---------------------------------------------------------------- mitgezogen_zu (Zustand, Menschen)
registriereAktion({
  art: 'zustand',
  name: 'mitgezogen_zu', aliase: ['hinterhergezogen_zu', 'pulled_to'],
  beschreibung: 'Wird am Ärmel zu einem Ziel gezogen: stolpert vorgebeugt mit kleinen schnellen Schritten hinterher, der Arm zeigt nach vorn unten zum Zieher, der andere Arm rudert – zusammen mit „aermel_zerren“ des Hundes (dort „nach“ = dasselbe Ziel, dieselben von/bis).',
  parameter: {
    ziel: { typ: 'ziel', pflicht: true, beschreibung: 'wohin (Spot oder [x, y, z]) – gleich wie „nach“ beim Hund' },
    hand: { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts', beschreibung: 'welcher Arm gezogen wird (wie „hand“ beim Hund)' },
    tempo: { typ: 'zahl', min: 0.3, max: 4, standard: 1.5, beschreibung: 'Meter pro Sekunde (nur ohne dauer/bis; gleich wie beim Hund)' },
    staerke: { typ: 'zahl', min: 0, max: 2, standard: 1, beschreibung: 'Stärke der Rucke' },
  },
  plane(start, p, ctx) {
    if (start.haltung !== 'stehen') ctx.fehler(`${ctx.figur} ${start.haltung === 'sitzen' ? 'sitzt' : 'liegt'} gerade – vorher „aufstehen“.`);
    const zq = ctx.punkt(p.ziel);
    const fest = () => ({ x: start.x, y: start.y, z: start.z, richtung: start.richtung, haltung_von: 'stehen', haltung_zu: 'stehen', k: 0, sichtbar: start.sichtbar, skala: start.skala });
    if (!zq) return { dauer: ctx.dauer ?? 1, ende: zustand(start, {}), wurzel: fest };
    const weg = zugWeg({ x: start.x, z: start.z, richtung: start.richtung }, zq, ctx.dauer, p.tempo ?? 1.5);
    const m = ctx.masse;
    const v = weg.L / Math.max(weg.tLauf, 1e-3);
    if (v > 3.2) ctx.warnung(`${ctx.figur} müsste mit ${v.toFixed(1)} m/s gezogen werden – mehr Zeit geben.`);
    const E = weg.bei(weg.dauer);
    return {
      dauer: weg.dauer,
      ende: zustand(start, { x: E.x, z: E.z, richtung: E.richtung }),
      wurzel(l) { const P = weg.bei(l); return { x: P.x, y: start.y, z: P.z, richtung: P.richtung, haltung_von: 'stehen', haltung_zu: 'stehen', k: 0, sichtbar: start.sichtbar, skala: start.skala }; },
      gang(l) {
        const P = weg.bei(l);
        if (P.v < 0.01) return null;
        return { art: P.v > 2.4 ? 'rennen' : 'gehen', distanz: P.s, staerke: clamp(P.v / Math.max(v * 0.6, 0.5)), schritt: m.schritt * 0.72 };
      },
      pose(l) {
        const r = ruck(l, p.staerke ?? 1) * 0.6;
        const w = 1 - sanft(clamp((l - (weg.dauer - 0.15)) / 0.15));
        return { modus: 'ersetzen', gewicht: w, teil: gezogenPose(l, p, r) };
      },
    };
  },
});

// ---------------------------------------------------------------- losreissen (Geste)
registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.05, aus: 0.3,
  name: 'losreissen', aliase: ['arm_losreissen', 'yank_free', 'freireissen'],
  beschreibung: 'Reißt den Arm mit einem Ruck los (z. B. vom zerrenden Hund): Arm schnellt hoch und nach hinten, der Körper dreht sich weg und lehnt zurück, dann wieder normal (Gesicht dabei: „genervt“).',
  standard_dauer: 0.75, ausdruck: 'genervt',
  parameter: {
    hand: { typ: 'wahl', werte: ['rechts', 'links', 'beide'], standard: 'rechts', beschreibung: 'welcher Arm (beide = beide Ärmel)' },
  },
  maske: ['koerper', 'kopf', 'arm_r', 'arm_l'],
  pose(l, d, p) {
    const u = clamp(l / Math.max(d, 0.3));
    // 0: noch gezogen → 0.18: Ruck (Arm hoch/hinten, Körper dreht weg) → 0.5 halten → 1 normal
    const ruckK = u < 0.18 ? sanft(u / 0.18) : u < 0.5 ? 1 : 1 - sanft((u - 0.5) / 0.5);
    const vorher = u < 0.18 ? 1 - sanft(u / 0.18) : 0;
    const arm = (s) => [ZUG.arm * vorher + 0.95 * ruckK, 0, s * (0.35 * ruckK)];
    const dreh = p.hand === 'links' ? -1 : p.hand === 'beide' ? 0 : 1;
    const teil = { koerper: [ZUG.lehnen * vorher - 0.16 * ruckK, 0.45 * dreh * ruckK, 0], kopf: [-0.08 * ruckK, -0.25 * dreh * ruckK, 0] };
    if (p.hand !== 'links') teil.arm_r = arm(-1);
    if (p.hand !== 'rechts') teil.arm_l = arm(1);
    return teil;
  },
});

export { kopfGeo013, kopfGeoAus, maulBei, kopfFuer, hundPose, gezogenPose, richtungZu };
