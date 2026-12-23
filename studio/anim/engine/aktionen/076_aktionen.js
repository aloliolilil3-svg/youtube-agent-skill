// Gesten für Film 076 „I Challenged the Moon …“ (auch sonst nutzbar):
//   schubbern    – reibt den Rücken links–rechts an etwas (Mond am Schornstein, Bär am Baum); wird addiert, geht also auch
//                  im Schweben. Beim Körper „himmelswuerfel“ schwingen Mütze und Bommel verzögert nach.
//   schrubben    – schrubbt mit einem Besen/einer Bürste etwas Großes vor sich: Arm(e) hoch, kräftige Striche links–rechts,
//                  der ganze Körper arbeitet mit
//   armdruecken  – drückt den Arm auf der Tischplatte nieder: rechter Arm gestreckt auf einen Punkt, Oberkörper vor,
//                  zittert vor Anstrengung und gewinnt am Ende auf Wunsch mit einem Ruck
// Alles reine Funktionen der Zeit (l = Sekunden seit Beginn der Geste).

import { registriereAktion } from '../registry.js';
import { clamp, EASING } from '../zeit.js';

const PI = Math.PI;
const sanft = EASING.sanft;
const rampe = (u, a, b) => sanft(clamp((u - a) / Math.max(b - a, 1e-6)));
function geste(e) { return registriereAktion({ art: 'geste', modus: 'ersetzen', ein: 0.2, aus: 0.25, ...e }); }
const TEMPO = { typ: 'zahl', min: 0.2, max: 3, standard: 1, beschreibung: 'Geschwindigkeit (1 = normal)' };

// ---------------------------------------------------------------- schubbern (Rücken reiben)
// Striche pro Sekunde und Weg als Anteil der Körperbreite; Mütze schwingt um diese Phase später.
export const SCHUBBERN = { takt: 1.7, weg: 0.085, kippen: 0.26, nach: 1.15, muetze: 0.34 };

geste({
  name: 'schubbern', aliase: ['ruecken_reiben', 'scratch_back', 'sich_kratzen_am_baum'], modus: 'addieren', ein: 0.18, aus: 0.3,
  beschreibung: 'Reibt sich den Rücken genüsslich links–rechts an etwas, das hinter ihm steht (Mond am Schornstein, Bär am Baum): schiebt sich hin und her, kippt mit, drückt nach hinten; Mütze und Bommel schwingen nach.',
  standard_dauer: 2, ausdruck: 'gluecklich',
  parameter: {
    tempo: TEMPO,
    weite: { typ: 'zahl', min: 0, max: 2, standard: 1, beschreibung: 'wie weit er hin und her reibt (1 = normal)' },
    druck: { typ: 'zahl', min: 0, max: 2, standard: 1, beschreibung: 'wie stark er sich nach hinten lehnt' },
  },
  maske: ['wurzel', 'koerper', 'kopf', 'skala'],
  pose(l, d, p, info) {
    const w = 2 * PI * SCHUBBERN.takt * p.tempo * l;
    // Striche mit kurzem Stopp an den Enden (nicht reiner Sinus): wirkt kräftiger
    const s0 = Math.sin(w), s = Math.sign(s0) * Math.pow(Math.abs(s0), 0.75), hub = Math.abs(Math.cos(w));
    const b = (info && info.masse ? info.masse.torso.b : 0.5) * p.weite;
    return {
      wurzel: [SCHUBBERN.weg * b * s, 0.028 * b * hub, -0.012 * b * p.druck],
      koerper: [-0.16 * p.druck, 0.10 * p.weite * s, SCHUBBERN.kippen * p.weite * s],
      kopf: [0, 0, -0.05 * p.weite * s],
      skala: [1 - 0.012 * hub, 1 + 0.014 * hub, 1],
      muetze: [0.06 * p.druck, 0, -SCHUBBERN.muetze * p.weite * Math.sin(w - SCHUBBERN.nach)],
    };
  },
});

// ---------------------------------------------------------------- schrubben (Besen, Bürste, Lappen)
geste({
  name: 'schrubben', aliase: ['scrub', 'buersten', 'kehren_hoch', 'wischen_hoch'],
  beschreibung: 'Schrubbt mit Besen, Bürste oder Lappen etwas Großes vor sich (Mondrücken, Wand, Auto): Arm(e) hoch nach vorn, kräftige Striche links–rechts, der Körper arbeitet mit. Mit „beide“ halten beide Hände den Stiel.',
  standard_dauer: 2, ausdruck: 'freude',
  parameter: {
    hand: { typ: 'wahl', werte: ['rechts', 'links', 'beide'], standard: 'rechts', beschreibung: 'welche Hand hält den Besen' },
    tempo: TEMPO,
    hoch: { typ: 'zahl', min: 0.4, max: 3, standard: 1.9, beschreibung: 'Armhöhe (1.57 = waagrecht nach vorn, 3 = senkrecht nach oben)' },
    seite: { typ: 'zahl', min: -1, max: 1, standard: 0, beschreibung: 'Versatz zur Seite (+ = zur eigenen linken Seite)' },
    weite: { typ: 'zahl', min: 0, max: 2, standard: 1, beschreibung: 'Länge der Striche' },
    auf_ab: { typ: 'bool', standard: false, beschreibung: 'true = Striche auf und ab statt links–rechts' },
  },
  maske: ['arm_r', 'arm_l', 'koerper', 'kopf', 'bein_r', 'bein_l', 'wurzel'],
  pose(l, d, p) {
    const w = 2 * PI * 2 * p.tempo * l, s = Math.sin(w), c = Math.cos(w);
    const quer = p.auf_ab ? 0 : 0.34 * p.weite * s, hub = p.auf_ab ? 0.32 * p.weite * s : 0.07 * p.weite * Math.abs(c);
    const arm = (sx) => [-(p.hoch + hub), 0.55 * p.seite + quer - 0.06 * sx, 0];
    const o = {
      koerper: [0.06 + 0.02 * Math.abs(c), 0.30 * quer + 0.25 * p.seite, -0.05 * p.weite * s],
      kopf: [-0.16, 0.12 * p.seite, 0.05 * s],
      bein_r: [-0.16, 0, -0.10], bein_l: [0.12, 0, 0.10],
      wurzel: [0.018 * p.weite * s, -0.012 - 0.012 * Math.abs(c), 0],
    };
    if (p.hand !== 'links') o.arm_r = arm(1);
    if (p.hand !== 'rechts') o.arm_l = arm(-1);
    if (p.hand === 'rechts') o.arm_l = [-0.25 - 0.1 * s, 0, 0.22 + 0.05 * c];
    if (p.hand === 'links') o.arm_r = [-0.25 + 0.1 * s, 0, -0.22 - 0.05 * c];
    return o;
  },
});

// ---------------------------------------------------------------- armdruecken
geste({
  name: 'armdruecken', aliase: ['arm_wrestling', 'arm_wrestle'],
  beschreibung: 'Armdrücken am Tisch: ein Arm gestreckt auf einen Zielpunkt der Tischplatte (sonst schräg nach vorn), Oberkörper vorgebeugt, die andere Hand stützt sich ab, zittert vor Anstrengung. „gewinnt“ = Ruck nach unten zu diesem Zeitpunkt.',
  standard_dauer: 1.6, ausdruck: 'entschlossen', ein: 0.18, aus: 0.25,
  parameter: {
    ziel: { typ: 'ziel', beschreibung: 'Punkt auf der Tischplatte (Figur, Requisit, Spot oder [x,y,z])' },
    hand: { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts', beschreibung: 'drückender Arm' },
    kraft: { typ: 'zahl', min: 0, max: 1, standard: 0.6, beschreibung: 'wie stark er zittert und sich hineinlehnt' },
    gewinnt: { typ: 'zahl', min: 0, max: 20, beschreibung: 'nach so vielen Sekunden kracht der Arm auf den Tisch (weglassen = nur drücken)' },
  },
  maske: ['arm_r', 'arm_l', 'koerper', 'kopf', 'bein_r', 'bein_l', 'wurzel'],
  pose(l, d, p, info) {
    const r = p.ziel && info.zielRichtung ? info.zielRichtung(p.ziel) : null;
    const gier = r ? clamp(r.gier, -1.1, 1.1) : 0, nick = r ? clamp(r.nick, -0.9, 0.9) : 0.35;
    const L = p.hand === 'links' ? -1 : 1, k = p.kraft;
    const z = k * (0.020 * Math.sin(2 * PI * 12 * l) + 0.014 * Math.sin(2 * PI * 7.3 * l + 1));
    const w = p.gewinnt != null ? EASING.rein(clamp((l - p.gewinnt) / 0.12)) : 0;          // Ruck nach unten
    const nach = p.gewinnt != null ? Math.sin(PI * clamp((l - p.gewinnt - 0.12) / 0.25)) : 0; // federt kurz nach
    const drueck = 0.10 * k * (0.5 - 0.5 * Math.cos(2 * PI * 0.9 * l)) * (1 - w);
    const arm = [-PI / 2 + nick + z - 0.16 * (1 - w) + 0.18 * w - 0.05 * nach, gier + 0.24 * L * w, 0];
    const stuetz = [-0.85 + 0.3 * nick, -0.30 * L, 0.10 * L];
    const o = {
      koerper: [0.20 + drueck + 0.10 * w, 0.22 * L + 0.18 * L * w, 0.03 * L * Math.sin(2 * PI * 0.9 * l) * k],
      kopf: [-0.12 - 0.05 * w, -0.14 * L, z],
      bein_r: [0.18, 0, -0.10], bein_l: [-0.14, 0, 0.10],
      wurzel: [0, -0.02 - 0.015 * w, 0.02 + 0.02 * w],
    };
    o[L > 0 ? 'arm_r' : 'arm_l'] = arm; o[L > 0 ? 'arm_l' : 'arm_r'] = stuetz;
    return o;
  },
});
