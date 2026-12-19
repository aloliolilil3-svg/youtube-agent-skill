// Animationen: Grundhaltungen (stehen/sitzen/liegen), Gang-Zyklus, Blick-Mathe und alle
// Kern-Gesten (winken, zeigen, nicken …). Reine Mathematik – deterministisch, in Node testbar.
//
// Eine Geste ist eine Überlagerung: pose(lokal, dauer, p, info) → Teilpose; sie wird mit
// einer Hüllkurve (ein/aus Sekunden) über die Grundpose gemischt (modus 'ersetzen') oder
// addiert (modus 'addieren'). `maske` nennt die Gelenke, die sie verändert.
// „wurzel“ (Beckenversatz) wird immer addiert und „skala“ immer multipliziert – so bleibt
// z. B. die Sitzhöhe erhalten, wenn eine Geste im Sitzen hüpft.
// Zustands-Aktionen (gehen_zu, hinsetzen …) stehen in zustaende.js.

import { registriereAktion } from './registry.js';
import { leerePose, kopiere, mische, addiere, spiegel, keyframes, normWinkel, GRAD } from './pose.js';
import { clamp, huelle, EASING } from './zeit.js';

const PI = Math.PI;

// ---------------------------------------------------------------- Grundhaltungen
/** Stehen (Idle): atmen, leichtes Pendeln, Kopf schaut sich minimal um. */
export function basisStehen(t, info) {
  const r = info.rauschen;
  const atmen = Math.sin(t * 1.9 + info.phase);
  return {
    koerper: [0.012 * atmen + 0.01 * r[0](t * 0.35), 0.025 * r[1](t * 0.3), 0.012 * r[2](t * 0.27)],
    kopf: [0.025 * r[3](t * 0.45), 0.07 * r[4](t * 0.22), 0.025 * r[5](t * 0.33)],
    arm_r: [0.035 * atmen + 0.02 * r[6](t * 0.4), 0, -0.07 - 0.015 * atmen],
    arm_l: [0.035 * atmen + 0.02 * r[7](t * 0.4), 0, 0.07 + 0.015 * atmen],
    bein_r: [0, 0, -0.025], bein_l: [0, 0, 0.025],
    wurzel: [0.012 * r[8](t * 0.2), 0.004 * atmen, 0],
    kippen: [0, 0, 0],
    skala: [1, 1, 1],
  };
}

/** Sitzen: Becken auf Sitzhöhe, Beine waagrecht nach vorn (Klötzchen haben keine Knie). */
export function basisSitzen(t, info, z) {
  const m = info.masse;
  const atmen = Math.sin(t * 1.7 + info.phase);
  const r = info.rauschen;
  const dy = (z.sitz_hoehe || 0) + m.bein.t / 2 - m.huefte;
  return {
    koerper: [-0.06 + 0.012 * atmen, 0.025 * r[1](t * 0.3), 0.01 * r[2](t * 0.27)],
    kopf: [0.04 + 0.025 * r[3](t * 0.45), 0.07 * r[4](t * 0.22), 0.02 * r[5](t * 0.33)],
    arm_r: [-0.42 + 0.02 * atmen, 0.12, -0.04],
    arm_l: [-0.42 + 0.02 * atmen, -0.12, 0.04],
    bein_r: [-PI / 2 + 0.06, 0, -0.04], bein_l: [-PI / 2 + 0.06, 0, 0.04],
    wurzel: [0, dy, 0],
    kippen: [0, 0, 0],
    skala: [1, 1, 1],
  };
}

/** Liegen (Rücken: Gesicht nach oben; Bauch: Gesicht nach unten). Füße zeigen in „richtung“. */
export function basisLiegen(t, info, z) {
  const m = info.masse;
  const atmen = Math.sin(t * 1.4 + info.phase);
  const bauch = z.liege_art === 'bauch';
  const dy = (z.liege_hoehe || 0) + m.torso.t / 2 - m.huefte;
  return {
    koerper: [0, 0, 0],
    kopf: [bauch ? 0.1 : -0.08, 0, 0.02 * atmen],
    arm_r: [0.04 * atmen, 0, -0.18], arm_l: [0.04 * atmen, 0, 0.18],
    bein_r: [0, 0, -0.06], bein_l: [0, 0, 0.06],
    wurzel: [0, dy, 0],
    kippen: [bauch ? PI / 2 : -PI / 2, 0, 0],
    skala: [1, 1 + 0.01 * atmen, 1],
  };
}

export function basisPose(haltung, t, info, z) {
  if (haltung === 'sitzen') return basisSitzen(t, info, z);
  if (haltung === 'liegen') return basisLiegen(t, info, z);
  return basisStehen(t, info);
}

// ---------------------------------------------------------------- Gang
/** Gang-Zyklus als Teilpose. phase in Radiant (π = ein Schritt), staerke 0..1. */
export function gangPose(phase, staerke, art = 'gehen') {
  const s = Math.sin(phase), c = Math.cos(phase);
  const renn = art === 'rennen';
  const aB = (renn ? 0.95 : 0.55) * staerke;
  const aA = (renn ? 1.05 : 0.5) * staerke;
  const lehnen = (renn ? 0.24 : 0.04) * staerke;
  const hub = (renn ? 0.075 : 0.032) * staerke;
  return {
    bein_r: [-s * aB, 0, -0.02], bein_l: [s * aB, 0, 0.02],
    arm_r: [s * aA - (renn ? 0.35 * staerke : 0), 0, -0.1], arm_l: [-s * aA - (renn ? 0.35 * staerke : 0), 0, 0.1],
    koerper: [lehnen, 0.09 * s * staerke, 0],
    kopf: [-lehnen * 0.6, -0.06 * s * staerke, 0],
    wurzel: [0, hub * Math.abs(c) - hub * 0.4, 0],
  };
}

// ---------------------------------------------------------------- Blick
/**
 * Kopf-/Körperdrehung zu einem Punkt. kopfPos = Weltposition Kopfmitte, richtung = Figur (Rad).
 * Liefert {gier, nick, rest_gier, rest_nick} (Radiant; rest = was die Augen zusätzlich machen).
 */
export function blickWinkel(kopfPos, richtung, ziel) {
  const dx = ziel[0] - kopfPos[0], dy = ziel[1] - kopfPos[1], dz = ziel[2] - kopfPos[2];
  const horiz = Math.hypot(dx, dz);
  const gier = normWinkel(Math.atan2(dx, dz) - richtung);
  const nick = -Math.atan2(dy, Math.max(horiz, 1e-6));
  // Kopf dreht bis 72°, nickt nur bis 14° – den Rest machen die Augen (sieht natürlicher aus)
  const g = clamp(gier, -1.25, 1.25), n = clamp(nick * 0.6, -0.25, 0.25);
  return { gier: g, nick: n, rest_gier: gier - g, rest_nick: nick - n, roh_gier: gier };
}

// ---------------------------------------------------------------- Hilfen für Gesten
function hand(p) { return p.hand || 'rechts'; }
/** Teilpose für die rechte Hand entwerfen; „links“ spiegelt, „beide“ legt beide übereinander. */
function seitig(p, posenRechts) {
  const h = hand(p);
  if (h === 'rechts') return posenRechts;
  const gesp = spiegel(posenRechts);
  if (h === 'links') return gesp;
  const out = { ...posenRechts };
  if (gesp.arm_l) out.arm_l = gesp.arm_l;
  return out;
}

const HAND = { typ: 'wahl', werte: ['rechts', 'links', 'beide'], standard: 'rechts', beschreibung: 'welche Hand' };
const HAND1 = { typ: 'wahl', werte: ['rechts', 'links'], standard: 'rechts', beschreibung: 'welche Hand' };
const TEMPO = { typ: 'zahl', min: 0.25, max: 4, standard: 1, beschreibung: 'Geschwindigkeit der Bewegung (1 = normal)' };

function geste(e) {
  return registriereAktion({ art: 'geste', modus: 'ersetzen', ein: 0.22, aus: 0.28, ...e });
}

// ---------------------------------------------------------------- Kern-Gesten
geste({
  name: 'winken', aliase: ['wave'],
  beschreibung: 'Winkt mit einer Hand (oder beiden) über dem Kopf.',
  standard_dauer: 1.6,
  parameter: { hand: HAND, tempo: TEMPO },
  maske: ['arm_r', 'arm_l', 'kopf'],
  pose(l, d, p) {
    const w = Math.sin(2 * PI * 2.2 * p.tempo * l);
    return seitig(p, { arm_r: [-0.25, 0, -2.55 + 0.38 * w], kopf: [-0.05, 0, 0.09] });
  },
});

geste({
  name: 'zeigen', aliase: ['point'],
  beschreibung: 'Zeigt mit ausgestrecktem Arm auf ein Ziel (oder nach vorn) und schaut hin.',
  standard_dauer: 1.5,
  parameter: { ziel: { typ: 'ziel', beschreibung: 'worauf gezeigt wird (sonst nach vorn)' }, hand: { typ: 'wahl', werte: ['auto', 'rechts', 'links'], standard: 'auto', beschreibung: 'auto = Hand auf der Seite des Ziels' } },
  maske: ['arm_r', 'arm_l'],
  ein: 0.18,
  pose(l, d, p, info) {
    const r = info.zielRichtung ? info.zielRichtung(p.ziel) : null;
    const gier = r ? clamp(r.gier, -1.35, 1.35) : 0;
    const nick = r ? clamp(r.nick, -0.9, 0.9) : 0;
    const h = p.hand === 'auto' ? (gier > 0.15 ? 'links' : 'rechts') : p.hand;
    const stoss = 0.12 * Math.exp(-l * 9) * Math.sin(l * 30);
    const arm = [-PI / 2 + nick - stoss, gier, 0];
    // den Kopf dreht der Blick zum Ziel (ablauf.js legt ihn automatisch an)
    return h === 'links' ? { arm_l: arm } : { arm_r: arm };
  },
});

geste({
  name: 'nicken', aliase: ['nod'],
  beschreibung: 'Nickt zwei-, dreimal (ja).',
  standard_dauer: 1.2, modus: 'addieren', ein: 0.1, aus: 0.15,
  parameter: { tempo: TEMPO },
  maske: ['kopf'],
  pose(l, d, p) { return { kopf: [0.24 * (0.5 - 0.5 * Math.cos(2 * PI * 1.8 * p.tempo * l)), 0, 0] }; },
});

geste({
  name: 'kopfschuetteln', aliase: ['shake_head'],
  beschreibung: 'Schüttelt den Kopf (nein).',
  standard_dauer: 1.2, modus: 'addieren', ein: 0.1, aus: 0.15,
  parameter: { tempo: TEMPO },
  maske: ['kopf'],
  pose(l, d, p) { return { kopf: [0.04, 0.42 * Math.sin(2 * PI * 2.1 * p.tempo * l), 0] }; },
});

geste({
  name: 'jubeln', aliase: ['cheer'],
  beschreibung: 'Reißt beide Arme hoch und hüpft vor Freude.',
  standard_dauer: 1.8, ausdruck: 'lachen',
  parameter: { tempo: TEMPO, huepfen: { typ: 'bool', standard: true, beschreibung: 'kleine Hüpfer' } },
  maske: ['arm_r', 'arm_l', 'kopf', 'wurzel', 'koerper'],
  pose(l, d, p, info) {
    const f = p.tempo;
    const pump = Math.sin(2 * PI * 3 * f * l);
    const hops = p.huepfen && info.haltung === 'stehen' ? 0.09 * Math.abs(Math.sin(2 * PI * 1.5 * f * l)) : 0;
    return {
      arm_r: [-0.2, 0.1, -2.72 + 0.22 * pump], arm_l: [-0.2, -0.1, 2.72 - 0.22 * pump],
      kopf: [-0.18, 0, 0.06 * pump], koerper: [-0.06, 0, 0],
      wurzel: [0, hops, 0],
    };
  },
});

geste({
  name: 'schulterzucken', aliase: ['shrug'],
  beschreibung: 'Zuckt mit den Schultern, Handflächen nach oben („keine Ahnung“).',
  standard_dauer: 1.3, ausdruck: 'verwirrt',
  maske: ['arm_r', 'arm_l', 'kopf', 'koerper'],
  pose(l, d) {
    const k = Math.sin(clamp(l / Math.max(d, 0.3)) * PI);
    return {
      arm_r: [-0.55, 0.25, -0.55 - 0.1 * k], arm_l: [-0.55, -0.25, 0.55 + 0.1 * k],
      kopf: [-0.06, 0, 0.22 * k], koerper: [-0.05, 0, 0],
      wurzel: [0, 0.03 * k, 0],
    };
  },
});

geste({
  name: 'facepalm',
  beschreibung: 'Schlägt die Hand vors Gesicht (genervt, peinlich).',
  standard_dauer: 1.6, ausdruck: 'genervt', ein: 0.18,
  parameter: { hand: HAND1 },
  maske: ['arm_r', 'arm_l', 'kopf'],
  pose(l, d, p) {
    const s = 0.05 * Math.sin(2 * PI * 1.5 * l);
    return seitig(p, { arm_r: [-2.62, 0.62, 0.2], kopf: [0.32, s, 0.05] });
  },
});

geste({
  name: 'tanzen', aliase: ['dance'],
  beschreibung: 'Tanzt im Takt: Hüfte, Arme und Beine wippen.',
  standard_dauer: 3, ausdruck: 'freude', ein: 0.3, aus: 0.3,
  parameter: { stil: { typ: 'wahl', werte: ['disco', 'huepfen', 'wackeln'], standard: 'disco' }, tempo: TEMPO },
  maske: ['arm_r', 'arm_l', 'bein_r', 'bein_l', 'kopf', 'koerper', 'wurzel'],
  pose(l, d, p) {
    const b = 2 * PI * 2.0 * p.tempo * l;   // 120 bpm
    const s = Math.sin(b), c = Math.cos(b), s2 = Math.sin(b / 2);
    if (p.stil === 'huepfen') {
      return {
        wurzel: [0, 0.11 * Math.abs(s), 0], bein_r: [-0.25 * Math.max(0, s), 0, -0.08], bein_l: [-0.25 * Math.max(0, -s), 0, 0.08],
        arm_r: [-0.3, 0, -2.4 + 0.4 * s], arm_l: [-0.3, 0, 2.4 + 0.4 * s], kopf: [0.08 * c, 0, 0.1 * s], koerper: [0, 0, 0.05 * s],
      };
    }
    if (p.stil === 'wackeln') {
      return {
        wurzel: [0.07 * s, 0.02 * Math.abs(c), 0], koerper: [0, 0.2 * s, -0.14 * s], kopf: [0, -0.2 * s, 0.15 * s],
        arm_r: [-0.4 - 0.3 * c, 0, -0.9 + 0.3 * s], arm_l: [-0.4 + 0.3 * c, 0, 0.9 + 0.3 * s],
        bein_r: [-0.1 * s, 0, -0.06], bein_l: [0.1 * s, 0, 0.06],
      };
    }
    // disco: abwechselnd zeigen nach oben rechts / unten links
    const oben = s2 > 0;
    return {
      wurzel: [0.06 * s, 0.025 * Math.abs(c), 0], koerper: [0.04, 0.12 * s, -0.08 * s], kopf: [0.1 * Math.abs(c) - 0.05, 0.1 * s, 0.1 * s],
      arm_r: oben ? [-0.4, 0, -2.6] : [-0.3, 0.3, -0.35], arm_l: oben ? [-0.3, -0.3, 0.35] : [-0.4, 0, 2.6],
      bein_r: [-0.18 * Math.max(0, s), 0, -0.05], bein_l: [-0.18 * Math.max(0, -s), 0, 0.05],
    };
  },
});

geste({
  name: 'reden', aliase: ['talk', 'talk_gesture', 'sprechen'],
  beschreibung: 'Spricht: Mund bewegt sich, dazu kleine Handbewegungen und Nicken.',
  standard_dauer: 2, ein: 0.2, aus: 0.25,
  parameter: { gesten: { typ: 'bool', standard: true, beschreibung: 'false = nur der Mund bewegt sich' }, tempo: TEMPO },
  maske: ['arm_r', 'arm_l', 'kopf'],
  mund: true,
  pose(l, d, p, info) {
    if (!p.gesten) return {};
    const r = info.rauschen;
    const a = r[9](l * 1.7 * p.tempo), b = r[10](l * 1.3 * p.tempo);
    return {
      arm_r: [-0.55 - 0.35 * Math.max(0, a), 0.25 + 0.2 * a, -0.15],
      arm_l: [-0.45 - 0.3 * Math.max(0, b), -0.25 - 0.2 * b, 0.15],
      kopf: [0.05 * Math.sin(l * 7 * p.tempo), 0.08 * b, 0.05 * a],
    };
  },
});

geste({
  name: 'klatschen', aliase: ['clap'],
  beschreibung: 'Klatscht in die Hände.',
  standard_dauer: 1.5, ausdruck: 'freude',
  parameter: { tempo: TEMPO },
  maske: ['arm_r', 'arm_l'],
  pose(l, d, p) {
    const k = 0.5 + 0.5 * Math.cos(2 * PI * 3 * p.tempo * l);
    return { arm_r: [-1.25, 0.32 + 0.33 * (1 - k), 0], arm_l: [-1.25, -0.32 - 0.33 * (1 - k), 0] };
  },
});

geste({
  name: 'umarmen', aliase: ['hug'],
  beschreibung: 'Umarmt eine Figur (beide sollten ganz nah voreinander stehen, ca. 0.6 m).',
  standard_dauer: 2, ausdruck: 'freude', ein: 0.35, aus: 0.35,
  parameter: { ziel: { typ: 'ziel', beschreibung: 'wen (Figur) – schaut dabei hin' } },
  maske: ['arm_r', 'arm_l', 'kopf', 'koerper'],
  pose(l) {
    const w = 0.04 * Math.sin(l * 3);
    return { arm_r: [-1.3, 0.62, 0.05], arm_l: [-1.3, -0.62, -0.05], koerper: [0.12, 0, w], kopf: [0.05, 0, 0.12] };
  },
});

geste({
  name: 'abklatschen', aliase: ['high_five'],
  beschreibung: 'High five: Hand hoch und abklatschen (Partner macht am besten gleichzeitig dasselbe).',
  standard_dauer: 1.0, ausdruck: 'lachen', ein: 0.15, aus: 0.25,
  parameter: { hand: HAND1, ziel: { typ: 'ziel', beschreibung: 'mit wem (Figur)' } },
  maske: ['arm_r', 'arm_l', 'koerper'],
  pose(l, d, p) {
    const schlag = Math.exp(-Math.pow((l - d * 0.45) * 9, 2));
    return seitig(p, { arm_r: [-2.45 - 0.25 * schlag, 0.32, 0], koerper: [0.06 * schlag, 0, 0] });
  },
});

geste({
  name: 'denken', aliase: ['think'],
  beschreibung: 'Hand ans Kinn, schaut nachdenklich nach oben.',
  standard_dauer: 2, ausdruck: 'nachdenklich',
  parameter: { hand: HAND1 },
  maske: ['arm_r', 'arm_l', 'kopf'],
  pose(l, d, p) {
    return seitig(p, { arm_r: [-2.05, 0.72, 0.15], kopf: [-0.18, -0.12, 0.14 + 0.03 * Math.sin(l * 2)] });
  },
});

geste({
  name: 'erschrecken', aliase: ['startle', 'erschrocken'],
  beschreibung: 'Zuckt zusammen und springt erschrocken zurück, Arme hoch.',
  standard_dauer: 1.0, ausdruck: 'schock', ein: 0.06, aus: 0.3,
  maske: ['arm_r', 'arm_l', 'kopf', 'koerper', 'wurzel', 'bein_r', 'bein_l'],
  pose(l, d, p, info) {
    const k = keyframes([
      [0, { wurzel: [0, 0, 0], arm_r: [0, 0, -0.1], arm_l: [0, 0, 0.1], koerper: [0, 0, 0], kopf: [0, 0, 0] }],
      [0.12, { wurzel: [0, 0.16, -0.18], arm_r: [-0.7, 0, -1.9], arm_l: [-0.7, 0, 1.9], koerper: [-0.22, 0, 0], kopf: [-0.2, 0, 0] }],
      [0.3, { wurzel: [0, 0, -0.25], arm_r: [-0.6, 0, -1.7], arm_l: [-0.6, 0, 1.7], koerper: [-0.15, 0, 0], kopf: [-0.12, 0, 0] }],
      [d, { wurzel: [0, 0, -0.25], arm_r: [-0.5, 0, -1.5], arm_l: [-0.5, 0, 1.5], koerper: [-0.1, 0, 0], kopf: [-0.08, 0, 0] }],
    ], l);
    k.bein_r = [-0.2 * clamp(l / 0.12), 0, -0.1]; k.bein_l = [0.1, 0, 0.1];
    return k;
  },
});

geste({
  name: 'lachen', aliase: ['laugh'],
  beschreibung: 'Lacht laut: Hände am Bauch, Oberkörper wackelt.',
  standard_dauer: 1.8, ausdruck: 'lachen',
  parameter: { tempo: TEMPO },
  maske: ['arm_r', 'arm_l', 'kopf', 'koerper'],
  mund: true,
  pose(l, d, p) {
    const s = Math.sin(2 * PI * 5 * p.tempo * l);
    return { arm_r: [-0.75, 0.62, 0], arm_l: [-0.75, -0.62, 0], koerper: [-0.12 + 0.05 * s, 0, 0.02 * s], kopf: [-0.2 + 0.05 * s, 0, 0.04 * s] };
  },
});

geste({
  name: 'weinen', aliase: ['cry'],
  beschreibung: 'Weint: Hände vors Gesicht, Schultern beben.',
  standard_dauer: 2.5, ausdruck: 'weinen',
  parameter: { haende_vors_gesicht: { typ: 'bool', standard: true } },
  maske: ['arm_r', 'arm_l', 'kopf', 'koerper'],
  pose(l, d, p) {
    const s = Math.sin(2 * PI * 4.5 * l);
    const arme = p.haende_vors_gesicht ? { arm_r: [-2.4, 0.55, 0.12], arm_l: [-2.4, -0.55, -0.12] } : { arm_r: [0.05, 0, -0.05], arm_l: [0.05, 0, 0.05] };
    return { ...arme, koerper: [0.14 + 0.03 * s, 0, 0], kopf: [0.25 + 0.03 * s, 0, 0] };
  },
});

geste({
  name: 'schlafen', aliase: ['sleep'],
  beschreibung: 'Schläft ein (in jeder Haltung): Kopf sinkt, langsames Atmen, „Zzz“. Zum Liegen vorher hinlegen.',
  standard_dauer: 3, ausdruck: 'schlafen', ein: 0.6, aus: 0.4,
  maske: ['kopf', 'koerper', 'arm_r', 'arm_l'],
  pose(l, d, p, info) {
    const a = Math.sin(l * 1.6);
    if (info.haltung === 'liegen') return { kopf: [0, 0.35, 0.05 * a] };
    return { kopf: [0.38 + 0.04 * a, 0.1, 0.22], koerper: [0.08 + 0.015 * a, 0, 0.03], arm_r: [0.05, 0, -0.03], arm_l: [0.05, 0, 0.03] };
  },
});

geste({
  name: 'warten', aliase: ['idle', 'stehen_bleiben'],
  beschreibung: 'Steht entspannt und schaut sich etwas um (macht sonst nichts).',
  standard_dauer: 2, modus: 'addieren',
  maske: ['kopf'],
  pose(l, d, p, info) { return { kopf: [0, 0.25 * info.rauschen[11](l * 0.6), 0] }; },
});

geste({
  name: 'arme_verschraenken', aliase: ['cross_arms'],
  beschreibung: 'Verschränkt die Arme vor der Brust (beleidigt, cool, abwartend).',
  standard_dauer: 2.5,
  maske: ['arm_r', 'arm_l'],
  pose() { return { arm_r: [-1.32, 0.78, 0.05], arm_l: [-1.22, -0.78, -0.05] }; },
});

geste({
  name: 'haende_hoch', aliase: ['hands_up'],
  beschreibung: 'Hebt beide Hände (ergeben, „Hilfe!“, „Hurra!“).',
  standard_dauer: 1.5,
  maske: ['arm_r', 'arm_l'],
  pose(l) { const s = 0.06 * Math.sin(l * 9); return { arm_r: [-0.15, 0, -2.85 + s], arm_l: [-0.15, 0, 2.85 - s] }; },
});

geste({
  name: 'anschauen', aliase: ['look_at', 'ansehen'],
  beschreibung: 'Dreht den Kopf zu einem Ziel ("kamera" = schaut in die Kamera); mit_koerper dreht den Oberkörper mit.',
  standard_dauer: 2, ein: 0.25, aus: 0.3,
  parameter: { ziel: { typ: 'ziel', pflicht: true, beschreibung: 'wohin: Figur, Requisit, Spot, Punkt oder "kamera"' }, mit_koerper: { typ: 'bool', standard: false } },
  maske: ['kopf'],
  blick: true,
  pose() { return {}; },
});

// „nehmen“: wird von „geben“ automatisch beim Empfänger eingefügt, kann aber auch direkt benutzt werden.
geste({
  name: 'nehmen',
  beschreibung: 'Streckt die Hand aus, um etwas entgegenzunehmen.',
  standard_dauer: 1, ein: 0.2, aus: 0.3,
  parameter: { hand: HAND1 },
  maske: ['arm_r', 'arm_l'],
  pose(l, d, p) { return seitig(p, { arm_r: [-1.25, 0.15, 0] }); },
});

// ---------------------------------------------------------------- Auswertung von Gesten
/** Gewicht einer Geste zur Zeit t (Hüllkurve inkl. Ein-/Ausblenden). */
export function gestenGewicht(g, t) {
  return huelle(t - g.von, g.bis - g.von, g.ein, g.aus);
}

export { leerePose, kopiere, mische, addiere, GRAD, EASING };
