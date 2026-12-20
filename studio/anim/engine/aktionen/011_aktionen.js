// Aktionen für Film 011 „Schau dieses Geschenk nicht zu lange an“ (auch sonst nutzbar):
// rueckwaerts_zu – geht RÜCKWÄRTS zu einem Ziel: dreht dem Weg den Rücken zu (schaut dorthin, woher sie kommt)
//                  und setzt die Füße rückwärts. Sonst wie „gehen_zu“ (Weg, Tempo, dauer/bis, ende_richtung).
// zeitung_hoch   – hält mit einer Hand eine Zeitung (vorher „halten“ mit dieser Hand) hoch vors Gesicht;
//                  die andere Hand bleibt frei (z. B. „essen“ hinter der Zeitung).

import { registriereAktion, hole } from '../registry.js';
import { richtungZu, pfad, profil } from '../zustaende.js';
import { normWinkel, winkelLerp, GRAD } from '../pose.js';
import { clamp, EASING } from '../zeit.js';

const PI = Math.PI;
const sanft = EASING.sanft;
const zustand = (z, aend) => ({ ...z, haende: { ...z.haende }, ...aend });
const fest = (z) => () => ({ x: z.x, y: z.y, z: z.z, richtung: z.richtung, haltung_von: z.haltung, haltung_zu: z.haltung, k: 0, sichtbar: z.sichtbar, skala: z.skala });

function endRichtung(wert, ctx, pos) {
  if (wert == null) return null;
  if (typeof wert === 'number') return wert * GRAD;
  if (wert === 'kamera') return 0;
  const q = ctx.punkt(wert);
  if (!q) return null;
  if (Math.hypot(q.x - pos.x, q.z - pos.z) < 0.05) return q.richtung ?? null;
  return richtungZu(pos, q);
}

if (!hole('aktionen', 'rueckwaerts_zu')) registriereAktion({
  art: 'zustand',
  name: 'rueckwaerts_zu', aliase: ['rueckwaerts_gehen_zu'],
  beschreibung: 'Geht rückwärts zu einem Ziel: dreht dem Weg den Rücken zu und setzt die Füße rückwärts (nicht hinschauen!).',
  parameter: {
    ziel: { typ: 'ziel', pflicht: true, beschreibung: 'wohin: Spot, Figur, Requisit oder [x, y, z]' },
    tempo: { typ: 'zahl', min: 0.2, max: 3, standard: 0.9, beschreibung: 'Meter pro Sekunde (nur ohne dauer/bis)' },
    weg: { typ: 'liste', element: { typ: 'ziel' }, beschreibung: 'Zwischenpunkte (Spots/Punkte) auf dem Weg' },
    ende_richtung: { typ: 'richtung', beschreibung: 'Blickrichtung am Ende (Standard: weiter vom Weg weg)' },
  },
  plane(start, p, ctx) {
    if (start.haltung !== 'stehen') ctx.fehler(`${ctx.figur} ${start.haltung === 'sitzen' ? 'sitzt' : 'liegt'} gerade – vorher „aufstehen“.`);
    const tempo = p.tempo ?? 0.9;
    const punkte = [{ x: start.x, z: start.z }];
    for (const w of p.weg || []) { const q = ctx.punkt(w); if (q) punkte.push({ x: q.x, z: q.z }); }
    const zp = ctx.punkt(p.ziel);
    if (!zp) return { dauer: 0.1, ende: zustand(start, {}), wurzel: fest(start) };
    const ende = { x: zp.x, z: zp.z };
    punkte.push(ende);
    const weg = pfad(punkte);
    const L = weg.laenge;
    const r0 = start.richtung;
    const kurs0 = weg.segs.length ? weg.segs[0].kurs : r0;
    const kursE = weg.segs.length ? weg.segs[weg.segs.length - 1].kurs : r0;
    const blick0 = kurs0 + PI, blickE = kursE + PI;            // Rücken voran
    let rE = endRichtung(p.ende_richtung, ctx, ende);
    if (rE == null) rE = blickE;
    const tDreh = L > 0.05 ? Math.min(0.35, Math.abs(normWinkel(blick0 - r0)) / PI * 0.45) : 0;
    const tEnd = Math.abs(normWinkel(rE - blickE)) > 25 * GRAD ? 0.35 : 0;
    const auto = tDreh + (L > 0.01 ? L / tempo + 0.25 : 0) + tEnd;
    let dauer = ctx.dauer ?? Math.max(auto, 0.2);
    let tLauf = dauer - tDreh - tEnd;
    if (tLauf < 0.2 && L > 0.01) { tLauf = 0.2; dauer = tDreh + tLauf + tEnd; }
    const pr = profil(L, Math.max(tLauf, 1e-3));
    const v = L / Math.max(tLauf, 1e-3);
    if (v > 2.2) ctx.warnung(`${ctx.figur} müsste mit ${v.toFixed(1)} m/s rückwärts gehen – mehr Zeit geben.`);
    const m = ctx.masse;
    return {
      dauer,
      ende: zustand(start, { x: ende.x, z: ende.z, richtung: rE }),
      wurzel(l) {
        let x = start.x, z = start.z, richtung = r0;
        if (l < tDreh) richtung = winkelLerp(r0, blick0, sanft(l / tDreh));
        else if (l < tDreh + tLauf) {
          const q = weg.bei(pr.s(l - tDreh));
          x = q.x; z = q.z; richtung = q.kurs != null ? q.kurs + PI : blick0;
          if (tEnd === 0 && l > tDreh + tLauf - 0.3) richtung = winkelLerp(richtung, rE, sanft((l - (tDreh + tLauf - 0.3)) / 0.3));
        } else {
          x = ende.x; z = ende.z;
          richtung = tEnd > 0 ? winkelLerp(blickE, rE, sanft((l - tDreh - tLauf) / tEnd)) : rE;
        }
        return { x, y: start.y, z, richtung, haltung_von: 'stehen', haltung_zu: 'stehen', k: 0, sichtbar: start.sichtbar, skala: start.skala };
      },
      gang(l) {
        if (l < tDreh) return { art: 'gehen', distanz: Math.abs(normWinkel(blick0 - r0)) * 0.35 * sanft(l / tDreh), staerke: 0.35 * Math.sin(PI * l / tDreh), schritt: m.schritt };
        if (l < tDreh + tLauf) {
          const vv = pr.v(l - tDreh);
          // Phase läuft rückwärts → Beine schwingen wie beim Rückwärtsgehen
          return { art: 'gehen', distanz: -pr.s(l - tDreh), staerke: clamp(vv / Math.max(tempo * 0.6, 0.5)), schritt: m.schritt * 0.8 };
        }
        if (tEnd > 0) return { art: 'gehen', distanz: Math.abs(normWinkel(rE - blickE)) * 0.35 * ((l - tDreh - tLauf) / tEnd), staerke: 0.3 * Math.sin(PI * (l - tDreh - tLauf) / tEnd), schritt: m.schritt };
        return null;
      },
    };
  },
});

if (!hole('aktionen', 'zeitung_hoch')) registriereAktion({
  art: 'geste', modus: 'ersetzen', ein: 0.3, aus: 0.3,
  name: 'zeitung_hoch', aliase: ['zeitung_vors_gesicht'],
  beschreibung: 'Hält mit einer Hand eine Zeitung (vorher „halten“ mit dieser Hand) hoch vors Gesicht; die andere Hand bleibt frei.',
  standard_dauer: 3,
  parameter: { hand: { typ: 'wahl', werte: ['links', 'rechts'], standard: 'links', beschreibung: 'Hand mit der Zeitung' } },
  maske: ['arm_l', 'arm_r', 'kopf'],
  pose(l, d, p) {
    const wippen = 0.03 * Math.sin(l * 2.1);
    const arm = [-1.78 + wippen, -0.92, -0.05];   // Hand vor die Gesichtsmitte, Zeitung deckt das Gesicht
    return p.hand === 'rechts' ? { arm_r: [arm[0], -arm[1], -arm[2]], kopf: [0.04, 0, 0] } : { arm_l: arm, kopf: [0.04, 0, 0] };
  },
});
