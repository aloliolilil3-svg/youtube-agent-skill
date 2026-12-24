// Aktionen für Film 013, Teile 2 und 3 (auch sonst nutzbar) – Wiedersehen mit dem Hund:
//   knien           (Zustand, Menschen) geht auf die Knie (oder fällt auf die Knie) und bleibt dort bis „bis“; auf
//                   Wunsch steht er am Ende wieder auf. „aufrecht“ = Oberkörper aufrecht, „fersensitz“ = sitzt auf den
//                   Fersen (zum Zeichnen am Boden). Klötzchen haben keine Knie: die Beine zeigen schräg nach hinten.
//                   Gesten (zeichnen, arme_ausbreiten, winken …) gehen dabei weiter.
//   arme_ausbreiten (Geste) breitet die Arme weit aus – „Komm her!“ (mit „winken“: die Hände winken heran).
//   abschlecken     (Geste, Tiere) schleckt jemanden ab: Kopf stupst schnell nach vorn, Zunge raus (geht auch auf dem
//                   Arm, nach „in_die_arme“).
// Reine Funktionen der Zeit.

import { registriereAktion } from '../registry.js';
import { clamp, EASING } from '../zeit.js';

const PI = Math.PI;
const sanft = EASING.sanft;
const zustand = (z, aend) => ({ ...z, haende: { ...z.haende }, ...aend });

// ---------------------------------------------------------------- knien (Zustand)
const KNIE = { aufrecht: 1.2, fersensitz: PI / 2 - 0.09 };

registriereAktion({
  art: 'zustand',
  name: 'knien', aliase: ['hinknien', 'auf_die_knie', 'kneel'],
  beschreibung: 'Geht auf die Knie (mit „fallen“: lässt sich auf die Knie fallen, federt nach) und bleibt dort bis „bis“; mit „aufstehen“ (Standard) steht er am Ende wieder auf. „aufrecht“ = Oberkörper aufrecht, „fersensitz“ = sitzt auf den Fersen (z. B. zum Zeichnen auf dem Gehweg). Gesten wie zeichnen, arme_ausbreiten, winken gehen dabei weiter. Nur für Menschen.',
  standard_dauer: 2.5,
  parameter: {
    art: { typ: 'wahl', werte: ['aufrecht', 'fersensitz'], standard: 'aufrecht', beschreibung: 'aufrecht knien oder auf den Fersen sitzen' },
    fallen: { typ: 'bool', standard: false, beschreibung: 'lässt sich schnell auf die Knie fallen (vor Freude/Verzweiflung), federt kurz nach' },
    aufstehen: { typ: 'bool', standard: true, beschreibung: 'steht in den letzten 0.45 s wieder auf (false: bleibt bis zum Ende knien – dann „bis“ ans Szenenende legen)' },
    runter: { typ: 'zahl', min: 0, max: 2, standard: 0.45, beschreibung: 'Sekunden, bis er unten ist (mit „fallen“ höchstens 0.25; 0 = kniet schon ab „von“, z. B. im ersten Bild eines Folgeteils)' },
  },
  plane(start, p, ctx) {
    const m = ctx.masse;
    if (m.art === 'vierbeiner' || m.art === 'zweibeiner') ctx.warnung(`„knien“ ist für Menschen gedacht – ${ctx.figur} ist ein Tier (dort „hinsetzen“).`);
    if (start.haltung !== 'stehen') ctx.fehler(`${ctx.figur} ${start.haltung === 'sitzen' ? 'sitzt' : 'liegt'} gerade – vorher „aufstehen“.`);
    const dauer = Math.max(ctx.dauer ?? 2.5, 0.5);
    const gamma = KNIE[p.art] ?? KNIE.aufrecht;
    const t = m.bein.t;
    // Becken so hoch, dass die schräg nach hinten zeigenden Beine (Klotz bis zur Sohle) den Boden berühren
    const becken = m.huefte * Math.cos(gamma) + 0.5 * t * Math.sin(gamma) + 0.01 * m.skala;
    const sitz = Math.max(0, becken - t / 2);
    const tRunter = Math.min(p.fallen ? Math.min(0.25, p.runter ?? 0.25) : (p.runter ?? 0.45), dauer * 0.45);
    const tAuf = p.aufstehen === false ? 0 : Math.min(0.45, dauer * 0.3);
    const tOben = dauer - tAuf;
    const runter = (l) => (tRunter <= 0 ? 1 : p.fallen ? EASING.rein(clamp(l / tRunter)) : sanft(clamp(l / tRunter)));
    // Anteil „unten“ (0 = steht, 1 = kniet)
    const unten = (l) => (l < tRunter ? runter(l) : l < tOben ? 1 : 1 - sanft(clamp((l - tOben) / Math.max(tAuf, 1e-3))));
    const ende = p.aufstehen === false ? zustand(start, { haltung: 'sitzen', sitz_hoehe: sitz, y: 0 }) : zustand(start, {});
    return {
      dauer,
      ende,
      wurzel(l) {
        const k = unten(l);
        const auf = l >= tOben && tAuf > 0;
        return {
          x: start.x, y: start.y * (1 - k), z: start.z, richtung: start.richtung,
          haltung_von: auf ? 'sitzen' : 'stehen', haltung_zu: auf ? 'stehen' : 'sitzen', k: auf ? 1 - k : k,
          sitz_hoehe: sitz, sichtbar: start.sichtbar, skala: start.skala,
        };
      },
      pose(l) {
        const k = unten(l);
        // Aufprall beim Fallen: kurz tiefer, dann federn
        const nach = l - tRunter;
        const feder = p.fallen && tRunter > 0 && nach > 0 && nach < 0.4 ? -0.05 * m.skala * Math.sin(PI * nach / 0.4) * (1 - nach / 0.4) : 0;
        const s = p.art === 'fersensitz' ? 1 : 0;
        return {
          modus: 'ersetzen', gewicht: 1,
          teil: {
            bein_r: [gamma * k, 0, -0.06 * k], bein_l: [gamma * k, 0, 0.06 * k],
            koerper: [0.05 * k + 0.04 * s * k, 0, 0],
            arm_r: [-0.12 * k, 0, -0.1], arm_l: [-0.12 * k, 0, 0.1],
            wurzel: [0, feder, -0.04 * k * m.skala],
          },
        };
      },
    };
  },
});

// ---------------------------------------------------------------- arme_ausbreiten (Geste)
registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.3, aus: 0.35,
  name: 'arme_ausbreiten', aliase: ['arme_auf', 'arms_wide', 'komm_her'],
  beschreibung: 'Breitet die Arme weit aus – „Komm her!“ (Wiedersehen, Willkommen); mit „winken“ winken beide Hände heran. Geht auch im Knien und Sitzen (Gesicht selbst setzen, z. B. „jubel“).',
  standard_dauer: 2,
  parameter: {
    weite: { typ: 'zahl', min: 0.3, max: 1.5, standard: 1, beschreibung: 'wie weit die Arme auseinander gehen (1 = ganz weit)' },
    winken: { typ: 'bool', standard: false, beschreibung: 'die Hände winken heran („komm, komm!“)' },
  },
  maske: ['arm_r', 'arm_l', 'koerper', 'kopf'],
  pose(l, d, p) {
    const w = p.weite ?? 1;
    const wink = p.winken ? 0.28 * Math.sin(l * 2 * PI * 1.6) : 0;
    const atmen = 0.04 * Math.sin(l * 3.1);
    return {
      arm_r: [-0.75 + wink + atmen, 0.15, -1.15 * w],
      arm_l: [-0.75 + wink + atmen, -0.15, 1.15 * w],
      koerper: [-0.05, 0, 0],
      kopf: [-0.06, 0, 0],
    };
  },
});

// ---------------------------------------------------------------- abschlecken (Geste, Tiere)
registriereAktion({
  art: 'geste', modus: 'addieren', ein: 0.12, aus: 0.25,
  name: 'abschlecken', aliase: ['ablecken', 'lecken', 'lick'],
  beschreibung: 'Schleckt jemanden ab (Hund, Welpe): der Kopf stupst schnell nach vorn und oben, Maul auf, Zunge raus (Gesicht dabei: „hecheln“) – geht auch auf dem Arm nach „in_die_arme“.',
  standard_dauer: 1.6, ausdruck: 'hecheln', mund: true,
  parameter: {
    tempo: { typ: 'zahl', min: 0.3, max: 3, standard: 1, beschreibung: 'wie schnell (1 = vier Schlecker pro Sekunde)' },
  },
  maske: ['kopf'],
  pose(l, d, p) {
    const f = 4 * (p.tempo ?? 1);
    const s = Math.max(0, Math.sin(2 * PI * f * l));
    return { kopf: [-0.2 * s, 0.05 * Math.sin(2 * PI * f * 0.5 * l), 0.04 * s] };
  },
});
