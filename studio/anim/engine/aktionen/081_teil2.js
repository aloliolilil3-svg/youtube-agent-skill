// Gesten für Film 081 Teil 2 „The Gods Made My Match“ (auch sonst nutzbar):
//   hand_oeffnen   – Riese (Körper „anime_grollo“): streckt den Arm nach vorn unten, Handfläche nach oben, und öffnet
//                    langsam die Faust (Posen-Schlüssel „faust_offen“, figuren-extra/anime_grollo_hand.js) – zeigt, was
//                    darin liegt; mit "arm": "bleibt" öffnet sich nur die Hand.
//   faust_an_brust – hält eine Faust schützend vor die Brust, Schultern etwas eingezogen (Riese mit dem letzten Bäumchen).
//   faust_heben    – reißt eine Faust hoch über den Kopf und hält sie dort, lehnt sich leicht zurück (außer Reichweite).
//   offene_haende  – Menschen: lässt die Fäuste sinken und streckt beide Hände langsam offen nach vorn (friedlich,
//                    „ich tue dir nichts“).
//   ueber_kopf_tragen – trägt etwas Langes hoch über dem Kopf (Arme senkrecht und etwas gestreckt wie bei „stemmen“),
//                    lässt die Beine frei – zusammen mit „gehen_zu“ (Riesensäge davontragen).
// Alles reine Funktionen der Zeit (lokal = Sekunden seit Beginn der Geste).

import { registriereAktion } from '../registry.js';
import { clamp, EASING } from '../zeit.js';
import { STEMMEN } from './081_aktionen.js';

const PI = Math.PI;
const sanft = EASING.sanft;

function geste(e) { return registriereAktion({ art: 'geste', modus: 'ersetzen', ein: 0.22, aus: 0.28, ...e }); }
const HAND = { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts', beschreibung: 'welche Hand' };
/** Teilpose für die rechte Seite; bei „links“ Arm und Schlüssel spiegeln. */
function seite(p, hand) {
  if (hand !== 'links') return p;
  const o = { ...p };
  if (p.arm_r) { o.arm_l = [p.arm_r[0], -p.arm_r[1], -p.arm_r[2]]; delete o.arm_r; }
  if (p.faust_offen) o.faust_offen = [p.faust_offen[1], p.faust_offen[0], 0];
  if (p.faust_glut) o.faust_glut = [p.faust_glut[1], p.faust_glut[0], 0];
  if (p.koerper) o.koerper = [p.koerper[0], -p.koerper[1], -p.koerper[2]];
  if (p.kopf) o.kopf = [p.kopf[0], -p.kopf[1], -p.kopf[2]];
  return o;
}

// ---------------------------------------------------------------- hand_oeffnen (Riese)
geste({
  name: 'hand_oeffnen', aliase: ['faust_oeffnen', 'hand_aufmachen', 'open_hand', 'zeigen_was_drin_ist'],
  beschreibung: 'Riese (Körper „anime_grollo“): streckt den Arm langsam nach vorn unten, Handfläche nach oben, und öffnet dann langsam die Faust – zeigt, was darin liegt (das Requisit dafür frei an die Stelle der Handfläche legen); mit "arm": "bleibt" öffnet sich nur die Hand. Bleibt offen, bis die Geste endet.',
  standard_dauer: 3, ein: 0.5, aus: 0.4,
  parameter: {
    hand: HAND,
    arm: { typ: 'wahl', werte: ['vorn', 'bleibt'], standard: 'vorn', beschreibung: 'vorn = Arm nach vorn unten (anbieten), bleibt = nur die Hand öffnet sich' },
    neigung: { typ: 'zahl', min: -30, max: 80, standard: 35, beschreibung: 'Grad unter der Waagrechten (Arm vorn)' },
    innen: { typ: 'zahl', min: -40, max: 40, standard: 8, beschreibung: 'Grad, die der Arm zur Körpermitte zeigt' },
    start: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'wie offen die Hand am Anfang ist (1 = schon offen, z. B. nach einem Schnitt)' },
    warten: { typ: 'zahl', min: 0, max: 5, standard: 0.5, beschreibung: 'Sekunden, bevor sich die Finger zu öffnen beginnen' },
    oeffnen: { typ: 'zahl', min: 0.1, max: 6, standard: 1.4, beschreibung: 'so lange öffnen sich die Finger (s)' },
    beugen: { typ: 'zahl', min: 0, max: 0.6, standard: 0.18, beschreibung: 'Oberkörper beugt sich zur Hand vor (Radiant)' },
    glut: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'Licht in der Faust (wie bei „faust_an_brust“), verblasst, während sie sich öffnet' },
  },
  maske: ['arm_r', 'koerper', 'kopf', 'faust_offen', 'faust_glut'],
  pose(l, d, p) {
    const k = (p.start ?? 0) + (1 - (p.start ?? 0)) * sanft(clamp((l - (p.warten ?? 0.5)) / (p.oeffnen ?? 1.4)));
    const out = { faust_offen: [Math.max(k, (p.glut ?? 0) > 0 ? 0.22 : 0), 0, 0] };
    if ((p.glut ?? 0) > 0) out.faust_glut = [p.glut * (1 - k), 0, 0];
    if (p.arm !== 'bleibt') {
      const ax = -(PI / 2 - (p.neigung ?? 35) * PI / 180);
      out.arm_r = [ax, (p.innen ?? 8) * PI / 180, 0.04];
      out.koerper = [p.beugen ?? 0.18, -0.05, 0];
      out.kopf = [0.3, 0.06, 0];
    }
    return seite(out, p.hand);
  },
});

// ---------------------------------------------------------------- faust_an_brust (schützen)
geste({
  name: 'faust_an_brust', aliase: ['faust_schuetzen', 'an_die_brust', 'hug_fist'],
  beschreibung: 'Hält eine Faust schützend vor die Brust (etwas Kostbares darin), Schultern leicht eingezogen, Kopf etwas gesenkt – beliebig lang (Riese mit dem letzten Bäumchen).',
  standard_dauer: 3, ein: 0.35, aus: 0.35,
  parameter: {
    hand: HAND,
    innen: { typ: 'zahl', min: 0, max: 60, standard: 34, beschreibung: 'Grad, die der Arm zur Körpermitte zeigt' },
    hoch: { typ: 'zahl', min: 30, max: 120, standard: 64, beschreibung: 'Grad, die der Arm vom Hängen nach vorn oben schwingt' },
    glut: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'Riese: in der Faust leuchtet etwas (Licht zwischen den Fingern, Farbe „leuchten“ des Körpers; 0 = nichts)' },
  },
  maske: ['arm_r', 'koerper', 'kopf', 'faust_offen', 'faust_glut'],
  pose(l, d, p) {
    const out = {
      arm_r: [-(p.hoch ?? 64) * PI / 180, (p.innen ?? 34) * PI / 180, 0.12],
      koerper: [0.1, 0.06, 0],
      kopf: [0.16, 0.05, 0],
    };
    if ((p.glut ?? 0) > 0) { out.faust_offen = [0.22, 0, 0]; out.faust_glut = [p.glut * (0.85 + 0.15 * Math.sin(2 * PI * 0.8 * l)), 0, 0]; }
    return seite(out, p.hand);
  },
});

// ---------------------------------------------------------------- faust_heben
geste({
  name: 'faust_heben', aliase: ['faust_hoch', 'arm_hochreissen', 'raise_fist'],
  beschreibung: 'Reißt eine Faust schnell hoch über den Kopf und hält sie dort (außer Reichweite), lehnt sich dabei leicht zurück, der Kopf schaut hinauf; zittert ein wenig (beliebig lang).',
  standard_dauer: 2, ein: 0.25, aus: 0.4,
  parameter: {
    hand: HAND,
    zittern: { typ: 'zahl', min: 0, max: 1, standard: 0.3, beschreibung: 'Zittern vor Anspannung' },
    glut: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'Riese: in der Faust leuchtet etwas (wie bei „faust_an_brust“)' },
  },
  maske: ['arm_r', 'koerper', 'kopf', 'faust_offen', 'faust_glut'],
  pose(l, d, p) {
    const z = (p.zittern ?? 0.3) * Math.sin(2 * PI * 9 * l);
    const out = {
      arm_r: [-2.75 + 0.02 * z, 0.1, 0.18],
      koerper: [-0.1 + 0.01 * z, 0.08, 0],
      kopf: [-0.32, 0.12, 0],
    };
    if ((p.glut ?? 0) > 0) { out.faust_offen = [0.22, 0, 0]; out.faust_glut = [p.glut, 0, 0]; }
    return seite(out, p.hand);
  },
});

// ---------------------------------------------------------------- offene_haende (Menschen)
geste({
  name: 'offene_haende', aliase: ['haende_oeffnen', 'friedlich', 'open_palms'],
  beschreibung: 'Lässt die Fäuste langsam sinken und streckt beide Hände offen schräg nach vorn unten, etwas auseinander (friedlich: „ich tue dir nichts“) – beliebig lang.',
  standard_dauer: 2, ein: 0.6, aus: 0.4,
  parameter: { weite: { typ: 'zahl', min: 0, max: 1, standard: 0.5, beschreibung: 'wie weit die Hände auseinander gehen' } },
  maske: ['arm_r', 'arm_l', 'koerper', 'kopf'],
  pose(l, d, p) {
    const w = p.weite ?? 0.5;
    const atmen = 0.015 * Math.sin(2 * PI * 0.5 * l);
    return {
      arm_r: [-0.95 + atmen, 0, -0.08 - 0.3 * w],
      arm_l: [-0.95 + atmen, 0, 0.08 + 0.3 * w],
      koerper: [0.02, 0, 0],
      kopf: [0.04, 0, 0.05],
    };
  },
});

// ---------------------------------------------------------------- ueber_kopf_tragen (gehen + tragen)
geste({
  name: 'ueber_kopf_tragen', aliase: ['hoch_tragen', 'carry_overhead'],
  beschreibung: 'Trägt etwas Großes hoch über dem Kopf: beide Arme senkrecht nach oben und etwas gestreckt (die Hände liegen knapp über dem Kopf wie bei „stemmen“), Beine bleiben frei – zusammen mit „gehen_zu“ (z. B. die Riesensäge mit "an": "max.haende" davontragen).',
  standard_dauer: 3, ein: 0.3, aus: 0.3,
  parameter: {},
  maske: ['arm_r', 'arm_l', 'kopf'],
  pose(l) {
    const w = 0.02 * Math.sin(2 * PI * 1.6 * l);
    return {
      arm_r: [0.05, 0, -(PI - 0.05) + w], arm_l: [0.05, 0, PI - 0.05 - w],
      arm_streck: [STEMMEN.streck, STEMMEN.streck, 0],
      kopf: [-0.06, 0, 0],
    };
  },
});
