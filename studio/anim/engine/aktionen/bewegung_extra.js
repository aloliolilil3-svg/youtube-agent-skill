// Weitere Zustands-Aktionen (verändern Ort, Höhe, Richtung oder Haltung): schleichen_zu,
// gleiten_zu (Schlittschuh), jagen, im_kreis_rennen, huepfen_zu, schwimmen_zu, paddeln_zu,
// schweben, schweben_zu, landen, fliegen_zu, ausrutschen, versinken.
// Ball schießen: Geste „treten“ + Effekt „bewegen“ (requisit, nach, bogen) zur selben Zeit.
//
// plane(start, p, ctx) läuft beim Laden einmal; alles Weitere ist eine reine Funktion der Zeit.
// Eigene Gangarten (schleichen, gleiten, schwimmen, paddeln, fliegen, schweben) stecken in pose(),
// gehen/rennen/jagen benutzen den Gang-Zyklus des Kerns (gang()).
// Schwebe-Haltung, Wippen und Drehung hängen von der absoluten Filmzeit ab – mehrere
// Schwebe-Aktionen hintereinander (schweben → schweben_zu → landen) gehen ohne Ruck ineinander über.

import { registriereAktion, hole } from '../registry.js';
import { richtungZu, pfad, profil } from '../zustaende.js';
import { normWinkel, winkelLerp, GRAD } from '../pose.js';
import { clamp, EASING, hash32 } from '../zeit.js';
import { schwebePose } from './gesten_extra.js';

const PI = Math.PI;
const sanft = EASING.sanft;

function zustand(z, aend) { return { ...z, haende: { ...z.haende }, ...aend }; }
function wurzelVon(start, aend) {
  return { x: start.x, y: start.y, z: start.z, richtung: start.richtung, haltung_von: start.haltung, haltung_zu: start.haltung, k: 0, sichtbar: start.sichtbar, skala: start.skala, sitz_hoehe: start.sitz_hoehe, liege_hoehe: start.liege_hoehe, liege_art: start.liege_art, ...aend };
}
function endRichtung(wert, ctx, pos) {
  if (wert == null) return null;
  if (typeof wert === 'number') return wert * GRAD;
  if (wert === 'kamera') return 0;
  const q = ctx.punkt(wert);
  if (!q) return null;
  if (Math.hypot(q.x - pos.x, q.z - pos.z) < 0.05) return q.richtung ?? null;
  return richtungZu(pos, q);
}
const ZIEL_PFLICHT = { typ: 'ziel', pflicht: true, beschreibung: 'wohin: Spot, Figur, Requisit oder [x, y, z]' };
const zustandsAktion = (e) => registriereAktion({ art: 'zustand', ...e });
/** Wie hoch über dem Boden die Brust einer Figur ist (Wasserlinie beim Paddeln). */
function brustHoehe(m) {
  if (m.art === 'vierbeiner') return m.bein.l + m.torso.h * 0.55;
  if (m.art === 'moebel') return m.hoehe * 0.45;
  return m.huefte + m.torso.h * 0.8;
}

/**
 * Weg wie bei gehen_zu (dreht sich hin, läuft mit sanftem Anfahren/Abbremsen, dreht sich am Ende
 * zum Ziel). Liefert { dauer, L, ende:{x,z}, rE, xz(l) → {x, z, richtung}, s(l), v(l), tDreh, tLauf, tEnd, zp }.
 */
function planeWeg(start, p, ctx, { tempoStd, abstandFigur = 1.25, warnTempo = null, name }) {
  const tempo = p.tempo ?? tempoStd;
  const punkte = [{ x: start.x, z: start.z }];
  for (const w of p.weg || []) { const q = ctx.punkt(w); if (q) punkte.push({ x: q.x, z: q.z }); }
  const zp = ctx.punkt(p.ziel);
  if (!zp) return null;
  let ende = { x: zp.x, z: zp.z };
  const m = ctx.masse;
  const abst = p.abstand ?? (zp.art === 'figur' ? abstandFigur * Math.max(0.8, m.skala) : zp.art === 'requisit' ? 0.55 : 0);
  if (abst > 0) {
    const vor = punkte[punkte.length - 1];
    const d = Math.hypot(ende.x - vor.x, ende.z - vor.z);
    ende = d > abst ? { x: ende.x - ((ende.x - vor.x) / d) * abst, z: ende.z - ((ende.z - vor.z) / d) * abst } : { x: vor.x, z: vor.z };
  }
  punkte.push(ende);
  const weg = pfad(punkte);
  const L = weg.laenge;
  const r0 = start.richtung;
  const kurs0 = weg.segs.length ? weg.segs[0].kurs : r0;
  const kursE = weg.segs.length ? weg.segs[weg.segs.length - 1].kurs : r0;
  let rE = endRichtung(p.ende_richtung, ctx, ende);
  if (rE == null && (zp.art === 'figur' || zp.art === 'requisit') && L > 0.01) rE = richtungZu(ende, zp);
  if (rE == null && zp.art === 'spot' && zp.richtung != null) rE = zp.richtung;
  if (rE == null) rE = kursE;
  const tDreh = L > 0.05 ? Math.min(0.35, (Math.abs(normWinkel(kurs0 - r0)) / PI) * 0.45) : 0;
  const tEnd = Math.abs(normWinkel(rE - kursE)) > 25 * GRAD ? 0.35 : 0;
  const auto = tDreh + (L > 0.01 ? L / tempo + 0.25 : 0) + tEnd;
  let dauer = ctx.dauer ?? Math.max(auto, 0.2);
  let tLauf = dauer - tDreh - tEnd;
  if (tLauf < 0.2 && L > 0.01) { tLauf = 0.2; dauer = tDreh + tLauf + tEnd; }
  const pr = profil(L, Math.max(tLauf, 1e-3));
  const v = L / Math.max(tLauf, 1e-3);
  if (warnTempo && v > warnTempo) ctx.warnung(`${ctx.figur} müsste mit ${v.toFixed(1)} m/s ${name} (${L.toFixed(1)} m in ${tLauf.toFixed(1)} s) – mehr Zeit geben.`);
  return {
    dauer, L, ende, rE, zp, tDreh, tLauf, tEnd, tempo,
    xz(l) {
      let x = start.x, z = start.z, richtung = r0;
      if (l < tDreh) richtung = winkelLerp(r0, kurs0, sanft(l / tDreh));
      else if (l < tDreh + tLauf) {
        const q = weg.bei(pr.s(l - tDreh));
        x = q.x; z = q.z; richtung = q.kurs ?? r0;
        if (tEnd === 0 && l > tDreh + tLauf - 0.3) richtung = winkelLerp(richtung, rE, sanft((l - (tDreh + tLauf - 0.3)) / 0.3));
      } else {
        x = ende.x; z = ende.z;
        richtung = tEnd > 0 ? winkelLerp(kursE, rE, sanft((l - tDreh - tLauf) / tEnd)) : rE;
      }
      return { x, z, richtung };
    },
    s(l) { return l < tDreh ? 0 : l < tDreh + tLauf ? pr.s(l - tDreh) : L; },
    v(l) { return l < tDreh || l >= tDreh + tLauf ? 0 : pr.v(l - tDreh); },
  };
}

const LAUF_PARAM = (tempoStd, max = 9) => ({
  ziel: ZIEL_PFLICHT,
  tempo: { typ: 'zahl', min: 0.2, max, standard: tempoStd, beschreibung: 'Meter pro Sekunde (nur ohne dauer/bis)' },
  weg: { typ: 'liste', element: { typ: 'ziel' }, beschreibung: 'Zwischenpunkte (Spots/Punkte) auf dem Weg' },
  abstand: { typ: 'zahl', min: 0, max: 5, beschreibung: 'bleibt so weit vor dem Ziel stehen (Standard wie gehen_zu)' },
  ende_richtung: { typ: 'richtung', beschreibung: 'Blickrichtung am Ende: Grad, "kamera" oder Ziel' },
});
function nurStehend(start, ctx, was) { if (start.haltung !== 'stehen') ctx.fehler(`${ctx.figur} ${start.haltung === 'sitzen' ? 'sitzt' : 'liegt'} gerade – vor „${was}“ erst „aufstehen“.`); }
const stehen = (start) => ({ dauer: 0.1, ende: zustand(start, {}), wurzel: () => wurzelVon(start, {}) });

// ---------------------------------------------------------------- Gangarten als Teilposen
function schleichPose(ph, k, t) {
  const s = Math.sin(ph);
  return {
    bein_r: [(-0.8 * Math.max(0, s) + 0.18 * Math.max(0, -s)) * k, 0, -0.05], bein_l: [(-0.8 * Math.max(0, -s) + 0.18 * Math.max(0, s)) * k, 0, 0.05],
    arm_r: [-1.05 + 0.12 * s, 0.32, -0.1], arm_l: [-1.05 - 0.12 * s, -0.32, 0.1],
    koerper: [0.3 * k, 0.08 * s * k, 0], kopf: [-0.12, 0.3 * Math.sin(t * 1.3), 0],
    wurzel: [0, (-0.1 + 0.035 * Math.abs(Math.cos(ph))) * k, 0],
  };
}
function gleitPose(ph, k) {
  const s = Math.sin(ph), pr = Math.max(0, s), pl = Math.max(0, -s);
  return {
    bein_r: [0.38 * pr * k, 0, -0.07 - 0.34 * pr * k], bein_l: [0.38 * pl * k, 0, 0.07 + 0.34 * pl * k],
    arm_r: [(0.5 * s - 0.15) * k, 0, -0.32 - 0.18 * pl * k], arm_l: [(-0.5 * s - 0.15) * k, 0, 0.32 + 0.18 * pr * k],
    koerper: [0.32 * k, 0.12 * s * k, 0], kopf: [-0.22 * k, -0.08 * s * k, 0],
    kippen: [0, 0, -0.08 * s * k], wurzel: [0.05 * s * k, -0.05 * k, 0],
  };
}
function paddelPose(ph, k) {
  const s = Math.sin(ph), c = Math.cos(ph);
  return {
    arm_r: [-1.25 + 0.5 * s, 0.25, -0.1 + 0.12 * c], arm_l: [-1.25 - 0.5 * s, -0.25, 0.1 + 0.12 * c],
    bein_r: [0.32 * Math.sin(2 * ph) * k, 0, -0.1], bein_l: [-0.32 * Math.sin(2 * ph) * k, 0, 0.1],
    koerper: [0.15 * k, 0, 0.04 * s * k], kopf: [-0.14 * k, 0.05 * s, 0], wurzel: [0, 0.03 * s * k, 0],
  };
}

// ---------------------------------------------------------------- schleichen / gleiten / jagen
zustandsAktion({
  name: 'schleichen_zu', aliase: ['tiptoe', 'tiptoe_to', 'sneak', 'schleichen'],
  beschreibung: 'Schleicht auf Zehenspitzen zu einem Ziel: geduckt, hohe Schritte, Hände vorn, schaut sich um.',
  parameter: LAUF_PARAM(0.75, 3),
  plane(start, p, ctx) {
    nurStehend(start, ctx, 'schleichen_zu');
    const W = planeWeg(start, p, ctx, { tempoStd: 0.75, warnTempo: 2, name: 'schleichen' });
    if (!W) return stehen(start);
    const schritt = ctx.masse.schritt * 0.7;
    return {
      dauer: W.dauer,
      ende: zustand(start, { x: W.ende.x, z: W.ende.z, richtung: W.rE }),
      wurzel: (l) => wurzelVon(start, W.xz(l)),
      pose(l, info) {
        const k = Math.min(rampeEin(l, 0.3), rampeEin(W.dauer - l, 0.3));
        return { modus: 'ersetzen', gewicht: k, teil: schleichPose((W.s(l) / schritt) * PI, 1, ctx.von + l) };
      },
    };
  },
});
function rampeEin(l, d) { return sanft(clamp(l / d)); }

zustandsAktion({
  name: 'gleiten_zu', aliase: ['skate', 'skate_to', 'schlittschuh', 'schlittern'],
  beschreibung: 'Gleitet auf Schlittschuhen (Eis) zu einem Ziel: weite seitliche Abstöße, Arme schwingen, vorgebeugt.',
  parameter: LAUF_PARAM(2.4, 9),
  plane(start, p, ctx) {
    nurStehend(start, ctx, 'gleiten_zu');
    const W = planeWeg(start, p, ctx, { tempoStd: 2.4, warnTempo: 8, name: 'gleiten' });
    if (!W) return stehen(start);
    const schritt = ctx.masse.schritt * 2.4;
    return {
      dauer: W.dauer,
      ende: zustand(start, { x: W.ende.x, z: W.ende.z, richtung: W.rE }),
      wurzel: (l) => wurzelVon(start, W.xz(l)),
      pose(l) {
        const k = Math.min(rampeEin(l, 0.35), rampeEin(W.dauer - l, 0.4));
        return { modus: 'ersetzen', gewicht: k, teil: gleitPose((W.s(l) / schritt) * PI, 1) };
      },
    };
  },
});

zustandsAktion({
  name: 'jagen', aliase: ['chase', 'chase_to', 'hinterher', 'verfolgen'],
  beschreibung: 'Jagt hinter jemandem/etwas her: rennt mit nach vorn greifenden Armen (Ziel = wo der Gejagte hinläuft; Figur als Ziel: hält knapp dahinter an).',
  parameter: LAUF_PARAM(3.8, 10),
  plane(start, p, ctx) {
    nurStehend(start, ctx, 'jagen');
    const W = planeWeg(start, p, ctx, { tempoStd: 3.8, abstandFigur: 0.9, warnTempo: 9, name: 'rennen' });
    if (!W) return stehen(start);
    const m = ctx.masse, schritt = m.schritt * 1.55;
    return {
      dauer: W.dauer,
      ende: zustand(start, { x: W.ende.x, z: W.ende.z, richtung: W.rE }),
      wurzel: (l) => wurzelVon(start, W.xz(l)),
      gang(l) {
        if (l < W.tDreh || l >= W.tDreh + W.tLauf) return null;
        return { art: 'rennen', distanz: W.s(l), staerke: clamp(W.v(l) / Math.max(W.tempo * 0.6, 0.5)), schritt };
      },
      pose(l) {
        const ph = (W.s(l) / schritt) * PI * 2;
        const k = Math.min(rampeEin(l - W.tDreh, 0.2), rampeEin(W.tDreh + W.tLauf - l, 0.25));
        if (k <= 0) return null;
        return { modus: 'ersetzen', gewicht: k, teil: { arm_r: [-1.45 + 0.22 * Math.sin(ph), 0.12, -0.06], arm_l: [-1.45 + 0.22 * Math.sin(ph + PI), -0.12, 0.06] } };
      },
    };
  },
});

zustandsAktion({
  name: 'im_kreis_rennen', aliase: ['run_in_circles', 'kreis_rennen', 'kreisen'],
  beschreibung: 'Rennt im Kreis um einen Mittelpunkt (Tisch, Baum, Figur) – zu zweit mit Versatz ergibt das die klassische Verfolgungsjagd.',
  standard_dauer: 3,
  parameter: {
    ziel: { typ: 'ziel', pflicht: true, beschreibung: 'Mittelpunkt des Kreises' },
    radius: { typ: 'zahl', min: 0.4, max: 20, standard: 1.6 },
    runden: { typ: 'zahl', min: 0.25, max: 20, beschreibung: 'Anzahl Runden (sonst aus Tempo und Dauer)' },
    tempo: { typ: 'zahl', min: 0.5, max: 10, standard: 3.4, beschreibung: 'Meter pro Sekunde' },
    drehsinn: { typ: 'wahl', werte: ['links', 'rechts'], standard: 'links', beschreibung: 'links = gegen den Uhrzeigersinn (von oben)' },
    versatz: { typ: 'winkel', min: -360, max: 360, beschreibung: 'Startwinkel auf dem Kreis (Grad, 0 = +Z-Seite); Standard: von der aktuellen Position aus' },
  },
  plane(start, p, ctx) {
    nurStehend(start, ctx, 'im_kreis_rennen');
    const zp = ctx.punkt(p.ziel);
    if (!zp) return stehen(start);
    const R = p.radius, dir = p.drehsinn === 'rechts' ? -1 : 1;
    const a0 = p.versatz != null ? p.versatz * GRAD : Math.atan2(start.x - zp.x, start.z - zp.z);
    const umfang = 2 * PI * R;
    let dauer = ctx.dauer ?? (p.runden != null ? (p.runden * umfang) / p.tempo + 0.3 : 3);
    const weg = p.runden != null ? p.runden * umfang : Math.max(0, dauer - 0.3) * p.tempo;
    const pr = profil(weg, Math.max(dauer - 0.3, 0.2), 0.3);
    const tAn = 0.3;
    const sx = start.x, sz = start.z;
    const punkt = (s) => { const a = a0 + (dir * s) / R; return { x: zp.x + Math.sin(a) * R, z: zp.z + Math.cos(a) * R, kurs: a + dir * PI / 2 }; };
    const e = punkt(weg);
    const m = ctx.masse;
    return {
      dauer,
      ende: zustand(start, { x: e.x, z: e.z, richtung: normWinkel(e.kurs) }),
      wurzel(l) {
        if (l < tAn) {
          const q = punkt(0), k = sanft(l / tAn);
          return wurzelVon(start, { x: sx + (q.x - sx) * k, z: sz + (q.z - sz) * k, richtung: winkelLerp(start.richtung, q.kurs, k) });
        }
        const q = punkt(pr.s(l - tAn));
        return wurzelVon(start, { x: q.x, z: q.z, richtung: q.kurs });
      },
      gang(l) {
        if (l < tAn) return { art: 'gehen', distanz: l * 1.2, staerke: 0.5 * (l / tAn), schritt: m.schritt };
        return { art: 'rennen', distanz: pr.s(l - tAn), staerke: clamp(pr.v(l - tAn) / Math.max(p.tempo * 0.6, 0.5)), schritt: m.schritt * 1.55 };
      },
    };
  },
});

zustandsAktion({
  name: 'huepfen_zu', aliase: ['hop_to', 'hoppeln', 'springen_zu'],
  beschreibung: 'Hüpft in großen Sprüngen zu einem Ziel (wie ein Hase, Känguru oder Möbel-Haustier).',
  parameter: {
    ziel: ZIEL_PFLICHT,
    hoehe: { typ: 'zahl', min: 0.05, max: 3, standard: 0.3, beschreibung: 'Höhe jedes Hüpfers (m)' },
    weite: { typ: 'zahl', min: 0.1, max: 4, standard: 0.6, beschreibung: 'Weite jedes Hüpfers (m)' },
    tempo: { typ: 'zahl', min: 0.5, max: 5, standard: 2, beschreibung: 'Hüpfer pro Sekunde' },
    abstand: { typ: 'zahl', min: 0, max: 5 },
    ende_richtung: { typ: 'richtung' },
  },
  plane(start, p, ctx) {
    nurStehend(start, ctx, 'huepfen_zu');
    const W = planeWeg(start, { ...p, tempo: 100 }, ctx, { tempoStd: 100 });
    if (!W) return stehen(start);
    const n = Math.max(1, Math.ceil(W.L / p.weite - 1e-6));
    const th = 1 / p.tempo;
    const tDreh = W.tDreh, tEnd = W.tEnd;
    const dauer = ctx.dauer ?? tDreh + n * th + tEnd + 0.1;
    const tH = Math.max(0.2, dauer - tDreh - tEnd - 0.1) / n;
    const bei = (l) => {
      const lh = l - tDreh;
      if (lh < 0) return { i: -1, u: 0 };
      const i = Math.min(n - 1, Math.floor(lh / tH));
      return { i, u: clamp((lh - i * tH) / tH) };
    };
    const strecke = (i, u) => { const luft = clamp((u - 0.12) / 0.76); return Math.min(W.L, (i + sanft(luft)) * (W.L / n)); };
    // Weg-Punkt an Strecke s (über das gleiche Wegprofil wie planeWeg: linear entlang der Polylinie)
    const punkte = [{ x: start.x, z: start.z }, { x: W.ende.x, z: W.ende.z }];
    const weg = pfad(punkte);
    return {
      dauer,
      ende: zustand(start, { x: W.ende.x, z: W.ende.z, richtung: W.rE }),
      wurzel(l) {
        const { i, u } = bei(l);
        if (i < 0) return wurzelVon(start, W.xz(l));
        if (l > dauer - tEnd - 0.1 && l >= tDreh + n * tH) {
          const k = tEnd > 0 ? sanft(clamp((l - (dauer - tEnd)) / tEnd)) : 1;
          const kursE = weg.segs.length ? weg.segs[0].kurs : start.richtung;
          return wurzelVon(start, { x: W.ende.x, z: W.ende.z, richtung: winkelLerp(kursE, W.rE, k) });
        }
        const q = weg.bei(strecke(i, u));
        const luft = clamp((u - 0.12) / 0.76);
        return wurzelVon(start, { x: q.x, z: q.z, y: start.y + p.hoehe * 4 * luft * (1 - luft), richtung: q.kurs ?? start.richtung });
      },
      pose(l) {
        const { i, u } = bei(l);
        if (i < 0 || l >= tDreh + n * tH) return null;
        const luft = Math.sin(PI * clamp((u - 0.12) / 0.76));
        const land = u < 0.12 ? 1 - u / 0.12 : u > 0.88 ? (u - 0.88) / 0.12 : 0;
        return { modus: 'ersetzen', gewicht: 1, teil: { bein_r: [-0.35 * luft, 0, -0.05], bein_l: [-0.35 * luft, 0, 0.05], arm_r: [-0.4 * luft, 0, -0.3 - 0.5 * luft], arm_l: [-0.4 * luft, 0, 0.3 + 0.5 * luft], koerper: [0.1 * land, 0, 0], skala: [1 + 0.06 * land, 1 - 0.09 * land, 1 + 0.06 * land] } };
      },
    };
  },
});

// ---------------------------------------------------------------- Wasser
const WASSER = { typ: 'zahl', min: -20, max: 50, beschreibung: 'Höhe der Wasseroberfläche (m). Standard: die zuletzt benutzte; Ziel im Becken (y < −0.2) → −0.12 (Freibad); sonst Höhe des Ziels (Teich 0.03)' };
const WASSER_BECKEN = -0.12;   // Freibad (orte/freibad.js): Wasseroberfläche knapp unter dem Beckenrand
function wasserHoehe(start, p, zp) {
  if (p.wasser != null) return p.wasser;
  if (start.wasser != null) return start.wasser;
  if (zp && zp.y != null && zp.y < -0.2) return WASSER_BECKEN;   // Spot im Becken (Füße unter Wasser)
  return zp && zp.y != null ? zp.y : 0;                          // z. B. Teich-Spot auf der Wasserhöhe
}

zustandsAktion({
  name: 'schwimmen_zu', aliase: ['swim', 'swim_to', 'kraulen_zu'],
  beschreibung: 'Schwimmt (Kraul) zu einem Ziel im Wasser: legt sich flach aufs Wasser, Arme kreisen, Beine strampeln; am Ziel wieder aufrecht (im Wasser stehend/paddelnd).',
  parameter: { ...LAUF_PARAM(1.1, 4), wasser: WASSER },
  plane(start, p, ctx) {
    const W = planeWeg(start, p, ctx, { tempoStd: 1.1, warnTempo: 3.5, name: 'schwimmen' });
    if (!W) return stehen(start);
    const m = ctx.masse;
    const wasser = wasserHoehe(start, p, W.zp);
    const y0 = start.y, y1 = wasser - brustHoehe(m);
    const flach = m.art === 'vierbeiner' || m.art === 'moebel' ? 0 : 1;
    const schritt = m.schritt * 1.6;
    const vorKopf = (m.kopfMitte - m.huefte) * 0.55;
    return {
      dauer: W.dauer,
      ende: zustand(start, { x: W.ende.x, z: W.ende.z, y: y1, richtung: W.rE, haltung: 'stehen', wasser }),
      wurzel(l) { const k = sanft(clamp(l / 0.4)); return wurzelVon(start, { ...W.xz(l), y: y0 + (y1 - y0) * k, haltung_von: 'stehen', haltung_zu: 'stehen' }); },
      pose(l, info) {
        const k = Math.min(rampeEin(l, 0.45), rampeEin(W.dauer - l, 0.5));
        const ph = (W.s(l) / schritt) * PI + (ctx.von + l) * 2.5;
        if (!flach) return { modus: 'ersetzen', gewicht: k, teil: paddelPose(ph, 1) };
        const s = Math.sin(ph);
        return { modus: 'ersetzen', gewicht: k, teil: {
          kippen: [PI / 2 * 0.92, 0, 0.12 * s], wurzel: [0, m.torso.h * 0.8 - 0.06, -vorKopf],
          arm_r: [-PI / 2 + 1.65 * s, 0.1, -0.15], arm_l: [-PI / 2 - 1.65 * s, -0.1, 0.15],
          bein_r: [0.28 * Math.sin(3 * ph), 0, -0.06], bein_l: [-0.28 * Math.sin(3 * ph), 0, 0.06],
          kopf: [-0.55, 0.35 * Math.sin(ph), 0], koerper: [0, 0.12 * s, 0],
        } };
      },
    };
  },
});

zustandsAktion({
  name: 'paddeln_zu', aliase: ['paddle', 'paddle_to', 'hundepaddeln', 'paddeln'],
  beschreibung: 'Paddelt aufrecht (Hundepaddeln, Wassertreten) zu einem Ziel – im Wasser („wasser“) oder mitten durch die Luft („hoehe“, z. B. nach „schweben“). Ohne Ortswechsel: Ziel = eigener Platz.',
  parameter: { ...LAUF_PARAM(0.9, 4), wasser: WASSER, hoehe: { typ: 'zahl', min: -20, max: 200, beschreibung: 'in der Luft: Höhe der Füße über dem Boden am Ende (m); Standard: bleibt auf der aktuellen Höhe' } },
  plane(start, p, ctx) {
    const W = planeWeg(start, p, ctx, { tempoStd: 0.9, warnTempo: 3.5, name: 'paddeln' });
    if (!W) return stehen(start);
    const m = ctx.masse;
    let y1 = start.y, wasser = start.wasser ?? null;
    if (p.hoehe != null) y1 = p.hoehe;
    else if (p.wasser != null || start.wasser != null) { wasser = wasserHoehe(start, p, W.zp); y1 = wasser - brustHoehe(m); }
    else if (W.zp && W.zp.art === 'spot' && W.zp.y < -0.2) y1 = W.zp.y;          // Spot im Becken: Füße auf dessen Höhe
    const y0 = start.y;
    const T0 = ctx.von;
    return {
      dauer: W.dauer,
      ende: zustand(start, { x: W.ende.x, z: W.ende.z, y: y1, richtung: W.rE, haltung: 'stehen', wasser, schwebt: start.schwebt || p.hoehe != null }),
      wurzel(l) { const k = sanft(clamp(l / Math.max(0.5, W.dauer * 0.6))); return wurzelVon(start, { ...W.xz(l), y: y0 + (y1 - y0) * k + 0.03 * Math.sin((T0 + l) * 4.2), haltung_von: 'stehen', haltung_zu: 'stehen' }); },
      pose(l) {
        const k = Math.min(rampeEin(l, 0.3), rampeEin(W.dauer - l, 0.4));
        return { modus: 'ersetzen', gewicht: k, teil: paddelPose((T0 + l) * 2 * PI * 1.7, 1) };
      },
    };
  },
});

zustandsAktion({
  name: 'versinken', aliase: ['sink', 'untergehen', 'abtauchen'],
  beschreibung: 'Versinkt langsam (im Wasser, Treibsand, Schnee) – blubbernd, am Ende ragt nur noch eine Hand heraus oder die Figur ist weg.',
  standard_dauer: 1.6,
  parameter: { tiefe: { typ: 'zahl', min: 0.1, max: 6, standard: 1.8, beschreibung: 'wie tief (m)' }, weg: { typ: 'bool', standard: false, beschreibung: 'am Ende unsichtbar' }, arme: { typ: 'bool', standard: true, beschreibung: 'Arme hoch beim Versinken' } },
  plane(start, p, ctx) {
    const dauer = ctx.dauer ?? 1.6;
    return {
      dauer,
      ende: zustand(start, { y: start.y - p.tiefe, sichtbar: p.weg ? false : start.sichtbar }),
      wurzel(l) {
        const u = clamp(l / dauer);
        return wurzelVon(start, { y: start.y - p.tiefe * EASING.reinraus(u) + 0.04 * Math.sin(l * 9) * (1 - u), sichtbar: p.weg ? u < 1 : start.sichtbar });
      },
      pose(l) {
        if (!p.arme) return null;
        const k = rampeEin(l, 0.3);
        return { modus: 'ersetzen', gewicht: k, teil: { arm_r: [-0.1, 0, -2.75 + 0.2 * Math.sin(l * 10)], arm_l: [-0.1, 0, 2.75 - 0.2 * Math.sin(l * 10 + 1)] } };
      },
    };
  },
});

// ---------------------------------------------------------------- Schweben, Fliegen, Landen
const SCHWEBE_PARAM = {
  drehen: { typ: 'zahl', min: -360, max: 360, standard: 12, beschreibung: 'langsame Drehung um sich selbst (Grad pro Sekunde, 0 = keine)' },
  taumeln: { typ: 'zahl', min: 0, max: 1, standard: 0.45, beschreibung: 'wie stark der Körper taumelt' },
  wippen: { typ: 'zahl', min: 0, max: 1, standard: 0.07, beschreibung: 'sanftes Auf und Ab (m)' },
};
function phaseVon(ctx) { return (hash32(`schweben|${ctx.figur}`) % 1000) / 1000 * 2 * PI; }
function wippe(T, amp, ph) { return amp * Math.sin(T * 1.9 + ph); }

zustandsAktion({
  name: 'schweben', aliase: ['float', 'levitate', 'abheben'],
  beschreibung: 'Schwerelos: hebt langsam ab (auch im Sitzen), treibt in der Luft, dreht und taumelt sanft, Arme und Beine schweben. Danach schweben_zu, paddeln_zu oder landen.',
  standard_dauer: 4,
  parameter: {
    hoehe: { typ: 'zahl', min: -10, max: 200, standard: 1.2, beschreibung: 'so viele Meter steigt die Figur (0 = schwebt auf der Stelle)' },
    aufstieg: { typ: 'zahl', min: 0.1, max: 30, standard: 1.6, beschreibung: 'Sekunden für den Aufstieg' },
    ...SCHWEBE_PARAM,
  },
  plane(start, p, ctx) {
    const dauer = ctx.dauer ?? 4;
    const y0 = start.y, y1 = start.y + p.hoehe;
    const T0 = ctx.von, ph = phaseVon(ctx);
    const schonOben = !!start.schwebt;
    const auf = Math.min(p.aufstieg, dauer);
    const rate = p.drehen * GRAD;
    const ein = (l) => (schonOben ? 1 : sanft(clamp(l / Math.min(0.8, auf))));
    const drehung = (l) => (schonOben ? rate * l : rate * (l - Math.min(l, 0.8) * 0.5));
    return {
      dauer,
      ende: zustand(start, { y: y1, richtung: normWinkel(start.richtung + drehung(dauer)), schwebt: true }),
      wurzel(l) {
        const k = EASING.reinraus(clamp(l / auf));
        return wurzelVon(start, { y: y0 + (y1 - y0) * k + wippe(T0 + l, p.wippen, ph) * ein(l), richtung: start.richtung + drehung(l) });
      },
      pose(l, info) { return { modus: 'ersetzen', gewicht: ein(l), teil: schwebePose(T0 + l, info, p.taumeln, info.haltung) }; },
    };
  },
});

zustandsAktion({
  name: 'schweben_zu', aliase: ['float_to', 'drift_to', 'treiben_zu', 'davonschweben'],
  beschreibung: 'Treibt schwerelos zu einem Ziel (wie eine Seifenblase), dabei Drehen, Taumeln, Wippen; „hoehe“ = Höhe am Ende.',
  parameter: {
    ziel: ZIEL_PFLICHT,
    hoehe: { typ: 'zahl', min: -10, max: 300, beschreibung: 'Höhe der Füße am Ende (m); Standard: Höhe des Ziels, bei Zielen am Boden die aktuelle Höhe' },
    tempo: { typ: 'zahl', min: 0.1, max: 20, standard: 1.0, beschreibung: 'Meter pro Sekunde (nur ohne dauer/bis)' },
    ausrichten: { typ: 'bool', standard: false, beschreibung: 'true = dreht sich in Flugrichtung' },
    ...SCHWEBE_PARAM,
  },
  plane(start, p, ctx) {
    const zp = ctx.punkt(p.ziel);
    if (!zp) return stehen(start);
    const T0 = ctx.von, ph = phaseVon(ctx);
    let y1 = p.hoehe != null ? p.hoehe : (zp.y != null && zp.y > 0.3 ? zp.y : start.y);
    const dx = zp.x - start.x, dz = zp.z - start.z;
    const L = Math.hypot(dx, dz, y1 - start.y);
    const dauer = ctx.dauer ?? Math.max(0.5, L / p.tempo + 0.4);
    const schonOben = !!start.schwebt || start.y > 0.3;
    const rate = p.drehen * GRAD;
    const kurs = Math.hypot(dx, dz) > 0.05 ? Math.atan2(dx, dz) : start.richtung;
    const richtungBei = (l) => (p.ausrichten ? winkelLerp(start.richtung, kurs, sanft(clamp(l / 0.8))) : start.richtung) + rate * l;
    const ein = (l) => (schonOben ? 1 : sanft(clamp(l / 0.8)));
    return {
      dauer,
      ende: zustand(start, { x: zp.x, y: y1, z: zp.z, richtung: normWinkel(richtungBei(dauer)), schwebt: true }),
      wurzel(l) {
        const k = EASING.reinraus(clamp(l / dauer));
        return wurzelVon(start, { x: start.x + dx * k, y: start.y + (y1 - start.y) * k + wippe(T0 + l, p.wippen, ph) * ein(l), z: start.z + dz * k, richtung: richtungBei(l) });
      },
      pose(l, info) {
        const t = schwebePose(T0 + l, info, p.taumeln, info.haltung);
        return { modus: 'ersetzen', gewicht: ein(l), teil: t };
      },
    };
  },
});

zustandsAktion({
  name: 'landen', aliase: ['land', 'herunterfallen', 'runterkommen'],
  beschreibung: 'Kommt aus der Luft herunter und landet (sanft oder „plumps“) – am Boden, auf einem Spot oder im Wasser (Spot im Becken oder „wasser“: mit Platsch).',
  parameter: {
    ziel: { typ: 'ziel', beschreibung: 'wo (Spot/Punkt; sonst senkrecht nach unten)' },
    hoehe: { typ: 'zahl', min: -20, max: 200, beschreibung: 'Landehöhe der Füße (m); Standard: Höhe des Ziels bzw. 0' },
    wasser: { typ: 'zahl', min: -20, max: 50, beschreibung: 'landet im Wasser mit dieser Oberflächenhöhe (steht danach bis zur Brust im Wasser)' },
    art: { typ: 'wahl', werte: ['sanft', 'plumps'], standard: 'sanft', beschreibung: 'sanft = schwebt herunter, plumps = fällt und federt' },
  },
  plane(start, p, ctx) {
    const zp = p.ziel != null ? ctx.punkt(p.ziel) : null;
    const m = ctx.masse;
    const x1 = zp ? zp.x : start.x, z1 = zp ? zp.z : start.z;
    let y1 = p.hoehe != null ? p.hoehe : zp && zp.y != null ? zp.y : 0;
    if (p.wasser != null) y1 = p.wasser - brustHoehe(m);
    const fall = Math.max(0, start.y - y1);
    const plumps = p.art === 'plumps';
    const tFall = plumps ? Math.max(0.35, Math.sqrt((2 * Math.max(fall, 0.05)) / 9.81) * 1.1) : Math.max(0.6, fall / 1.4);
    const dauer = ctx.dauer ?? tFall + 0.45;
    const tLand = Math.min(dauer - 0.2, dauer * (tFall / (tFall + 0.45)));
    const T0 = ctx.von, ph = phaseVon(ctx);
    const schwebte = !!start.schwebt || start.y > 0.3;
    const effekte = [];
    const imWasser = p.wasser != null || (zp && zp.y != null && zp.y < -0.2);   // Spot im Becken (Füße unter Wasser)
    if (imWasser) {
      const sp = ['platsch', 'spritzer', 'splash', 'wasserspritzer'].find((n) => hole('effekte', n));
      if (sp) effekte.push({ typ: sp, zeit: tLand * 0.85, pos: [x1, p.wasser ?? WASSER_BECKEN, z1] });
    } else if (plumps && fall > 0.3) effekte.push({ typ: 'puff', zeit: tLand, an: `${ctx.figur}.fuesse` });
    return {
      dauer,
      ende: zustand(start, { x: x1, y: y1, z: z1, schwebt: false, wasser: p.wasser ?? start.wasser }),
      wurzel(l) {
        const u = clamp(l / tLand);
        const k = plumps ? EASING.rein(u) : EASING.reinraus(u);
        const w = schwebte ? wippe(T0 + l, 0.07, ph) * (1 - sanft(u)) : 0;
        const nach = l >= tLand ? 0.05 * Math.sin(PI * clamp((l - tLand) / 0.3)) * (plumps ? 1 : 0.4) : 0;
        return wurzelVon(start, { x: start.x + (x1 - start.x) * sanft(u), z: start.z + (z1 - start.z) * sanft(u), y: start.y + (y1 - start.y) * k + w + nach });
      },
      pose(l, info) {
        const u = clamp(l / tLand);
        const auf = l >= tLand ? Math.sin(PI * clamp((l - tLand) / Math.max(0.3, dauer - tLand))) : 0;
        const flug = 1 - sanft(clamp((l - tLand) / Math.max(0.25, dauer - tLand)));
        const st = Math.sin(2 * PI * 6 * l);
        const arme = plumps ? { arm_r: [-0.2, 0, -2.3 - 0.35 * st], arm_l: [-0.2, 0, 2.3 + 0.35 * st] } : { arm_r: [-0.25, 0, -1.1], arm_l: [-0.25, 0, 1.1] };
        const teil = { ...arme, bein_r: [plumps ? -0.5 * st * (1 - u) : 0, 0, -0.12], bein_l: [plumps ? 0.5 * st * (1 - u) : 0, 0, 0.12], koerper: [-0.08, 0, 0], kopf: [0.15 * u, 0, 0] };
        if (schwebte && u < 1) {
          const s = schwebePose(T0 + l, info, 0.45, info.haltung);
          const g = 1 - sanft(clamp(u / 0.6));
          for (const k of Object.keys(s)) if (teil[k]) teil[k] = teil[k].map((v, i) => v + (s[k][i] - v) * g); else teil[k] = s[k].map((v) => v * g);
        }
        teil.wurzel = [0, -0.1 * auf * (plumps ? 1 : 0.5), 0];
        teil.skala = [1 + 0.08 * auf, 1 - 0.11 * auf, 1 + 0.08 * auf];
        return { modus: 'ersetzen', gewicht: Math.max(flug, auf), teil };
      },
      effekte,
    };
  },
});

zustandsAktion({
  name: 'fliegen_zu', aliase: ['fly', 'fly_to', 'fliegen'],
  beschreibung: 'Fliegt in einem Bogen zu einem Ziel (auch in die Höhe): Vögel/Enten flattern, Superhelden fliegen waagrecht mit ausgestrecktem Arm („stil“).',
  parameter: {
    ziel: ZIEL_PFLICHT,
    hoehe: { typ: 'zahl', min: -10, max: 300, beschreibung: 'Höhe der Füße am Ende (m); Standard: Höhe des Ziels' },
    bogen: { typ: 'zahl', min: 0, max: 50, standard: 1.2, beschreibung: 'wie hoch der Bogen über der Strecke ist (m)' },
    tempo: { typ: 'zahl', min: 0.3, max: 40, standard: 3.2, beschreibung: 'Meter pro Sekunde (nur ohne dauer/bis)' },
    stil: { typ: 'wahl', werte: ['flattern', 'superheld'], standard: 'flattern' },
  },
  plane(start, p, ctx) {
    const zp = ctx.punkt(p.ziel);
    if (!zp) return stehen(start);
    const y1 = p.hoehe != null ? p.hoehe : zp.y || 0;
    const dx = zp.x - start.x, dz = zp.z - start.z;
    const Lh = Math.hypot(dx, dz);
    const kurs = Lh > 0.05 ? Math.atan2(dx, dz) : start.richtung;
    const dauer = ctx.dauer ?? Math.max(0.8, Math.hypot(Lh, y1 - start.y) / p.tempo + 0.5);
    const tDreh = Math.min(0.3, dauer * 0.2);
    const T0 = ctx.von;
    const amBoden = y1 < 0.05;
    const hero = p.stil === 'superheld';
    return {
      dauer,
      ende: zustand(start, { x: zp.x, y: y1, z: zp.z, richtung: kurs, schwebt: !amBoden }),
      wurzel(l) {
        const u = clamp((l - tDreh) / Math.max(dauer - tDreh, 0.1));
        const k = EASING.reinraus(u);
        return wurzelVon(start, { x: start.x + dx * k, z: start.z + dz * k, y: start.y + (y1 - start.y) * k + p.bogen * 4 * k * (1 - k), richtung: winkelLerp(start.richtung, kurs, sanft(clamp(l / tDreh))) });
      },
      pose(l) {
        const u = clamp((l - tDreh) / Math.max(dauer - tDreh, 0.1));
        const g = Math.min(rampeEin(l, 0.25), amBoden ? rampeEin(1 - u, 0.12) : 1);
        if (hero) {
          return { modus: 'ersetzen', gewicht: g, teil: { kippen: [1.2 * sanft(clamp(u / 0.2)) * (amBoden ? 1 - sanft(clamp((u - 0.85) / 0.15)) : 1), 0, 0], arm_r: [-2.95, 0, -0.05], arm_l: [0.15, 0, 0.12], bein_r: [0.08, 0, -0.04], bein_l: [0.12, 0, 0.04], kopf: [-0.55, 0, 0] } };
        }
        const w = 0.5 + 0.5 * Math.sin(2 * PI * 4.5 * (T0 + l));
        return { modus: 'ersetzen', gewicht: g, teil: { arm_r: [-0.15, 0, -0.35 - 1.35 * w], arm_l: [-0.15, 0, 0.35 + 1.35 * w], koerper: [0.32, 0, 0], kopf: [-0.25, 0, 0], bein_r: [0.35, 0, -0.06], bein_l: [0.35, 0, 0.06] } };
      },
    };
  },
});

// ---------------------------------------------------------------- Missgeschicke
zustandsAktion({
  name: 'ausrutschen', aliase: ['slip', 'ausgerutscht'],
  beschreibung: 'Rutscht aus (Bananenschale, Eis): Beine fliegen nach vorn hoch, landet auf dem Rücken und bleibt liegen, bis „aufstehen“.',
  standard_dauer: 1.1,
  parameter: { rutschen: { typ: 'zahl', min: 0, max: 4, standard: 0.6, beschreibung: 'so weit rutscht die Figur nach vorn (m)' } },
  plane(start, p, ctx) {
    nurStehend(start, ctx, 'ausrutschen');
    const dauer = Math.max(0.6, ctx.dauer ?? 1.1);
    const tA = dauer * 0.45;
    const r = start.richtung;
    const x1 = start.x + Math.sin(r) * p.rutschen, z1 = start.z + Math.cos(r) * p.rutschen;
    return {
      dauer,
      ende: zustand(start, { x: x1, y: 0, z: z1, haltung: 'liegen', liege_hoehe: start.y || 0, liege_art: 'ruecken' }),
      wurzel(l) {
        const u = clamp(l / tA);
        const k = sanft(clamp((l - 0.06) / (tA - 0.06)));
        return wurzelVon(start, { x: start.x + (x1 - start.x) * sanft(u), y: (start.y || 0) * (1 - k), z: start.z + (z1 - start.z) * sanft(u), haltung_von: 'stehen', haltung_zu: 'liegen', k, liege_hoehe: start.y || 0, liege_art: 'ruecken' });
      },
      pose(l) {
        const luft = l < tA ? Math.sin(PI * clamp(l / tA)) : 0;
        const prall = l >= tA ? Math.sin(PI * clamp((l - tA) / 0.3)) * (1 - clamp((l - tA) / 0.6)) : 0;
        const st = Math.sin(2 * PI * 7 * l);
        return { modus: 'addieren', gewicht: 1, teil: { wurzel: [0, 0.35 * luft + 0.05 * prall, 0], bein_r: [-0.9 * luft, 0, -0.1 * luft], bein_l: [-0.7 * luft, 0, 0.1 * luft], arm_r: [-0.4 * luft, 0, -1.6 * luft - 0.3 * st * luft], arm_l: [-0.4 * luft, 0, 1.6 * luft + 0.3 * st * luft], kopf: [-0.25 * luft, 0, 0] } };
      },
      effekte: [{ typ: 'puff', zeit: tA, an: ctx.figur }],
    };
  },
});
