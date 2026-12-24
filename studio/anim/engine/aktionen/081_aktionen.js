// Gesten für Film 081 „I Lift Buses, So the Gods Made My Match“ (auch sonst nutzbar):
//   stemmen          – stemmt etwas Riesiges über den Kopf (Bus): Beine breit, Arme senkrecht und ein wenig gestreckt
//                      (Posen-Schlüssel „arm_streck“, figuren-extra/081_figuren.js), damit die Hände über dem Kopf liegen;
//                      mit „stoss“ drückt er es in den ersten 0.4 s aus der Hocke hoch (Hände steigen ≈ 10 cm)
//   gegenstemmen     – stemmt sich vorgebeugt gegen etwas Großes vor sich, Arme schräg nach oben (Hörner eines Riesenstiers)
//   stupsen          – senkt den Kopf und stupst sanft mit der Nase/Stirn (Wolkenstier: Kopf tief, Nase vor)
//   wolken_aufhellen – Körper „wolkenstier“: Gewitterwolken werden hell und weich, die Blitze hören auf
// Alles reine Funktionen der Zeit (lokal = Sekunden seit Beginn der Geste).

import { registriereAktion } from '../registry.js';
import { clamp, EASING } from '../zeit.js';

const PI = Math.PI;
const sanft = EASING.sanft;
const rampe = (u, a, b) => sanft(clamp((u - a) / Math.max(b - a, 1e-6)));

function geste(e) { return registriereAktion({ art: 'geste', modus: 'ersetzen', ein: 0.22, aus: 0.28, ...e }); }

// ---------------------------------------------------------------- stemmen (über den Kopf)
// Werte für die Halte-Phase; STOSS = Dauer des Hochdrückens (s), Hände steigen dabei mit EASING „raus“.
export const STEMMEN = { streck: 0.27, streck_tief: 0.21, breit: 0.2, breit_tief: 0.58, stoss: 0.4, hoch: 0.5 };

geste({
  name: 'stemmen', aliase: ['hochstemmen', 'ueber_kopf_stemmen', 'lift_overhead', 'gewicht_heben'],
  beschreibung: 'Stemmt etwas Riesiges hoch über den Kopf (Bus, Auto, Felsblock): Beine breit, beide Arme senkrecht nach oben und etwas gestreckt (die Hände liegen dann knapp über dem Kopf – Unterkante des Gehobenen genau dort hinlegen); mit „stoss“ drückt er es in den ersten 0.4 s aus leichter Hocke hoch (Hände steigen ≈ 10 cm – das Requisit mit „bewegen“, „verlauf“: "raus" gleich lang mitgehen lassen), danach hält er es, auf Wunsch mit Zittern.',
  standard_dauer: 2, ein: 0, aus: 0.3,
  parameter: {
    start: { typ: 'wahl', werte: ['oben', 'unten'], standard: 'oben', beschreibung: 'oben = Arme sind schon im ersten Bild oben (Hook: Bus schon über dem Kopf); unten = hebt die Arme in 0.5 s hoch' },
    stoss: { typ: 'bool', standard: true, beschreibung: 'nur bei start "oben": beginnt in leichter Hocke und drückt in 0.4 s hoch (Hände +10 cm, Verlauf „raus“)' },
    zittern: { typ: 'zahl', min: 0, max: 1, standard: 0.2, beschreibung: 'Zittern vor Anstrengung in Beinen und Kopf (0 = mühelos; die Hände bleiben ruhig)' },
  },
  maske: ['arm_r', 'arm_l', 'koerper', 'kopf', 'bein_r', 'bein_l', 'wurzel'],
  pose(l, d, p, info) {
    const L = info && info.masse ? info.masse.huefte : 0.74;
    let k = 1, tief = 0, armHoch = 1;
    if (p.start === 'unten') { armHoch = EASING.raus(clamp(l / STEMMEN.hoch)); k = armHoch; }
    else if (p.stoss !== false) { const u = clamp(l / STEMMEN.stoss); tief = 1 - EASING.raus(u); }
    const breit = STEMMEN.breit + (STEMMEN.breit_tief - STEMMEN.breit) * tief;
    const streck = (STEMMEN.streck_tief + (STEMMEN.streck - STEMMEN.streck_tief) * (1 - tief)) * k;
    const z = (p.zittern ?? 0.2) * Math.sin(2 * PI * 11 * l);
    const dy = -L * (1 - Math.cos(breit));                       // Füße bleiben am Boden
    // Arme: von unten (start „unten“) bis senkrecht, leicht nach vorn und außen
    const az = -0.07 + (-(PI - 0.05) + 0.07) * armHoch;
    return {
      arm_r: [0.05 * armHoch, 0, az], arm_l: [0.05 * armHoch, 0, -az],
      arm_streck: [streck, streck, 0],
      koerper: [0.015 * tief - 0.03 * (1 - tief), 0, 0],
      kopf: [0.06 * tief - 0.08 * (1 - tief) + 0.012 * z, 0.015 * z, 0],
      bein_r: [0, 0, -breit + 0.01 * z], bein_l: [0, 0, breit - 0.01 * z],
      wurzel: [0, dy, 0],
    };
  },
});

// ---------------------------------------------------------------- gegenstemmen (Hörner packen)
// Die Hände greifen schulterbreit (Gesicht bleibt frei) einen quer liegenden „Griff“ vor/über dem Kopf – z. B. das
// gerade Querstück eines Horns des Wolkenstiers. „hoehe“/„vor“ = Punkt der Hände (m über dem Boden bzw. vor der
// Figur); Armwinkel und Streckung werden daraus berechnet, Vorbeugen und gestemmte Beine kommen dazu.
geste({
  name: 'gegenstemmen', aliase: ['dagegenstemmen', 'hoerner_packen', 'brace', 'gegendruecken'],
  beschreibung: 'Stemmt sich mit aller Kraft gegen etwas Großes vor sich und hält es mit beiden Händen schulterbreit vor/über dem Kopf (Querstück eines Horns beim Wolkenstier, Balken, Felsen): vorgebeugt, ein Bein weit zurück, Arme schräg nach oben (so weit gestreckt, dass die Hände den Punkt „hoehe“/„vor“ erreichen), zittert vor Anstrengung; das Gesicht bleibt zwischen den Armen frei (Ausdruck selbst setzen, z. B. „entschlossen“ oder „hauchen_kraft“).',
  standard_dauer: 2, ein: 0.2, aus: 0.3,
  parameter: {
    hoehe: { typ: 'zahl', min: 0.3, max: 2.6, standard: 1.36, beschreibung: 'Höhe der Hände über dem Boden in m (Kind: 1.36 = knapp über der Stirn; der Griff liegt darauf)' },
    vor: { typ: 'zahl', min: 0, max: 1.2, standard: 0.38, beschreibung: 'so weit vor der Figur (m, in Blickrichtung) liegen die Hände' },
    lehnen: { typ: 'zahl', min: 0, max: 0.6, standard: 0.2, beschreibung: 'wie weit vorgebeugt (Radiant)' },
    zittern: { typ: 'zahl', min: 0, max: 1, standard: 0.6, beschreibung: 'Zittern vor Anstrengung' },
  },
  maske: ['arm_r', 'arm_l', 'koerper', 'kopf', 'bein_r', 'bein_l', 'wurzel'],
  pose(l, d, p, info) {
    const R = gegenstemmenArme(info && info.masse, p);
    const z = (p.zittern ?? 0.6) * Math.sin(2 * PI * 12 * l);
    return {
      arm_r: [R.ax + 0.008 * z, 0, -0.03], arm_l: [R.ax + 0.008 * z, 0, 0.03],
      arm_streck: [R.streck, R.streck, 0],
      koerper: [R.lehnen + 0.01 * z, 0, 0.008 * z],
      kopf: [-0.06 + 0.015 * z, 0.015 * z, 0],
      bein_r: [R.hinten, 0, -0.05], bein_l: [R.vorn, 0, 0.05],
      wurzel: [0, R.dy, 0],
    };
  },
});

/** Armwinkel (x, Radiant) und Streckung, damit die Hände bei vorgebeugtem Körper den Punkt hoehe/vor erreichen. */
export function gegenstemmenArme(m, p) {
  const H = m ? m.huefte : 0.74, armY = m ? m.arm.y : 0.62;
  const handL = m ? m.arm.l - 0.06 * m.skala : 0.6;
  const lehnen = p.lehnen ?? 0.2;
  const hinten = 0.42, vorn = -0.22;
  const dy = -H * (1 - Math.cos(hinten));
  const sy = H + dy + armY * Math.cos(lehnen), sz = armY * Math.sin(lehnen);     // Schultergelenk
  const vy = (p.hoehe ?? 1.36) - sy, vz = (p.vor ?? 0.38) - sz;
  const dist = Math.hypot(vy, vz);
  const welt = Math.atan2(vz, -vy);                 // Winkel des Arms von „senkrecht nach unten“ Richtung vorn
  return { ax: -(welt + lehnen), streck: clamp(dist / handL - 1, 0, 0.5), lehnen, hinten, vorn, dy };
}

// ---------------------------------------------------------------- stupsen (Nase/Stirn)
geste({
  name: 'stupsen', aliase: ['anstupsen', 'nuzzle', 'nasenstups', 'kopfstups'],
  beschreibung: 'Senkt den Kopf und stupst sanft mit Nase oder Stirn nach vorn, ein paar Mal hintereinander, und reibt den Kopf leicht hin und her (Tiere; der Wolkenstier senkt dabei den ganzen Hals – ein Kind kann ihm dann die Nase streicheln).',
  standard_dauer: 2, ein: 0.35, aus: 0.4,
  parameter: {
    anzahl: { typ: 'ganzzahl', min: 1, max: 6, standard: 2, beschreibung: 'wie oft gestupst wird' },
    tief: { typ: 'zahl', min: 0, max: 1, standard: 0.6, beschreibung: 'wie tief der Kopf sinkt (Wolkenstier: 0.6 = Nase auf Kinderkopfhöhe)' },
  },
  maske: ['koerper', 'kopf', 'wurzel'],
  pose(l, d, p) {
    const u = clamp(l / Math.max(d, 0.3));
    const ph = u * (p.anzahl ?? 2);
    const stups = Math.pow(Math.sin(PI * ph), 2);
    const t = p.tief ?? 0.6;
    return {
      koerper: [0.38 * t + 0.05 * stups, 0, 0],
      kopf: [0.12 + 0.12 * stups, 0.05 * Math.sin(2 * PI * ph), 0.1 * Math.sin(2 * PI * ph)],
      wurzel: [0, 0, 0.035 * stups],
    };
  },
});

// ---------------------------------------------------------------- wolken_aufhellen (Wolkenstier)
geste({
  name: 'wolken_aufhellen', aliase: ['beruhigen_wolken', 'aufhellen', 'calm_clouds'],
  beschreibung: 'Körper „wolkenstier“: Die Gewitterwolken werden in „uebergang“ Sekunden hell und weich (weiße Schönwetterwolke), die Blitze hören auf – wirkt, solange die Geste läuft (darum bis zum Ende der Szene laufen lassen, z. B. "bis": "S22"); andere Körper ändern sich nicht.',
  standard_dauer: 4, ein: 0, aus: 0.6,
  parameter: { uebergang: { typ: 'zahl', min: 0.1, max: 10, standard: 1.5, beschreibung: 'so lange dauert das Aufhellen (s)' } },
  maske: ['wolken_hell'],
  pose(l, d, p) { return { wolken_hell: [sanft(clamp(l / (p.uebergang ?? 1.5))), 0, 0] }; },
});
