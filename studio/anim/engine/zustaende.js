// Zustands-Aktionen: verändern, wo eine Figur ist und wie sie dasteht (gehen, rennen, drehen,
// hinsetzen, aufstehen, hinlegen, umfallen, springen, erscheinen, verschwinden, platzieren)
// und was sie in der Hand hat (aufheben, halten, ablegen, geben, werfen).
//
// plane(start, p, ctx) wird beim Laden EINMAL aufgerufen (ablauf.js) und liefert einen Plan:
//   { dauer, ende: Zustand,
//     wurzel(lokal) → {x, y, z, richtung, haltung_von, haltung_zu, k, sichtbar, skala},
//     gang?(lokal) → {art, distanz, staerke},  pose?(lokal, info) → {modus, teil, gewicht},
//     requisiten?: [{zeit, id, an?: {figur, hand}, pos?: [x,y,z], richtung?, flug?: {…}}],
//     effekte?: [{typ, zeit, an?, pos?}],  gesten_fuer?: [{figur, aktion, von, dauer, params}] }
// Alles Weitere ist eine reine Funktion der Zeit → deterministisch.
//
// Zustand: { x, y, z, richtung (Radiant; 0 = schaut nach +Z), haltung ('stehen'|'sitzen'|'liegen'),
//            sitz_hoehe, liege_hoehe, liege_art ('ruecken'|'bauch'), sichtbar, skala,
//            haende: { rechts: requisitId|null, links: requisitId|null } }

import { registriereAktion } from './registry.js';
import { normWinkel, winkelLerp, GRAD } from './pose.js';
import { clamp, EASING } from './zeit.js';

const PI = Math.PI;
const sanft = EASING.sanft;

export function richtungZu(von, zu) { return Math.atan2(zu.x - von.x, zu.z - von.z); }

/** Polylinie mit Länge und Punkt/Kurs an Strecke s. */
export function pfad(punkte) {
  const segs = [];
  let L = 0;
  for (let i = 1; i < punkte.length; i++) {
    const a = punkte[i - 1], b = punkte[i];
    const l = Math.hypot(b.x - a.x, b.z - a.z);
    if (l < 1e-6) continue;
    segs.push({ a, b, l, s0: L, kurs: Math.atan2(b.x - a.x, b.z - a.z) });
    L += l;
  }
  return {
    laenge: L,
    segs,
    bei(s) {
      if (!segs.length) return { x: punkte[0].x, z: punkte[0].z, kurs: null };
      const sc = clamp(s, 0, L);
      let i = segs.findIndex((g) => sc <= g.s0 + g.l + 1e-9);
      if (i < 0) i = segs.length - 1;
      const g = segs[i];
      const u = (sc - g.s0) / g.l;
      let kurs = g.kurs;
      // weich um Ecken: 0.35 m vor/nach einer Ecke zum nächsten Kurs überblenden
      const R = 0.35;
      if (i < segs.length - 1 && g.s0 + g.l - sc < R) {
        kurs = winkelLerp(g.kurs, segs[i + 1].kurs, 0.5 * (1 - (g.s0 + g.l - sc) / R));
      } else if (i > 0 && sc - g.s0 < R) {
        kurs = winkelLerp(segs[i - 1].kurs, g.kurs, 0.5 + 0.5 * ((sc - g.s0) / R));
      }
      return { x: g.a.x + (g.b.x - g.a.x) * u, z: g.a.z + (g.b.z - g.a.z) * u, kurs };
    },
  };
}

/** Trapez-Geschwindigkeitsprofil: Strecke L in Zeit T mit Rampen r. Liefert s(τ) und v(τ). */
export function profil(L, T, r = 0.25) {
  const rr = Math.min(r, T / 3);
  const vmax = L / Math.max(T - rr, 1e-6);
  return {
    vmax,
    s(t) {
      if (t <= 0) return 0;
      if (t >= T) return L;
      if (t < rr) return 0.5 * vmax * t * t / rr;
      if (t > T - rr) { const u = T - t; return L - 0.5 * vmax * u * u / rr; }
      return 0.5 * vmax * rr + vmax * (t - rr);
    },
    v(t) {
      if (t <= 0 || t >= T) return 0;
      if (t < rr) return vmax * t / rr;
      if (t > T - rr) return vmax * (T - t) / rr;
      return vmax;
    },
  };
}

function zustand(z, aend) { return { ...z, haende: { ...z.haende }, ...aend }; }
function fest(z) { return () => ({ x: z.x, y: z.y, z: z.z, richtung: z.richtung, haltung_von: z.haltung, haltung_zu: z.haltung, k: 0, sichtbar: z.sichtbar, skala: z.skala }); }

/** Ziel-Blickrichtung am Ende (Grad, "kamera" oder Ziel) → Radiant oder null. */
function endRichtung(wert, ctx, pos) {
  if (wert == null) return null;
  if (typeof wert === 'number') return wert * GRAD;
  if (wert === 'kamera') return 0;   // Kamera steht in der Regel vorne (+Z)
  const q = ctx.punkt(wert);
  if (!q) return null;
  if (Math.hypot(q.x - pos.x, q.z - pos.z) < 0.05) return q.richtung ?? null;
  return richtungZu(pos, q);
}

const ZIEL_PFLICHT = { typ: 'ziel', pflicht: true, beschreibung: 'wohin: Spot, Figur, Requisit oder [x, y, z]' };

function zustandsAktion(e) { return registriereAktion({ art: 'zustand', ...e }); }

// ---------------------------------------------------------------- gehen / rennen
function planeLaufen(art) {
  return (start, p, ctx) => {
    if (start.haltung !== 'stehen') ctx.fehler(`${ctx.figur} ${start.haltung === 'sitzen' ? 'sitzt' : 'liegt'} gerade – vorher „aufstehen“.`);
    const tempo = p.tempo ?? (art === 'rennen' ? 3.6 : 1.4);
    const punkte = [{ x: start.x, z: start.z }];
    for (const w of p.weg || []) { const q = ctx.punkt(w); if (q) punkte.push({ x: q.x, z: q.z }); }
    const zp = ctx.punkt(p.ziel);
    if (!zp) return { dauer: 0.1, ende: zustand(start, {}), wurzel: fest(start) };
    let ende = { x: zp.x, z: zp.z };
    const m = ctx.masse;
    const abst = p.abstand ?? (zp.art === 'figur' ? 1.25 * Math.max(0.8, m.skala) : zp.art === 'requisit' ? 0.55 : 0);
    if (abst > 0) {
      const vor = punkte[punkte.length - 1];
      const d = Math.hypot(ende.x - vor.x, ende.z - vor.z);
      if (d > abst) { ende = { x: ende.x - (ende.x - vor.x) / d * abst, z: ende.z - (ende.z - vor.z) / d * abst }; }
      else ende = { x: vor.x, z: vor.z };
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
    const tDreh = L > 0.05 ? Math.min(0.35, Math.abs(normWinkel(kurs0 - r0)) / PI * 0.45) : 0;
    const tEnd = Math.abs(normWinkel(rE - kursE)) > 25 * GRAD ? 0.35 : 0;
    const auto = tDreh + (L > 0.01 ? L / tempo + 0.25 : 0) + tEnd;
    let dauer = ctx.dauer ?? Math.max(auto, 0.2);
    let tLauf = dauer - tDreh - tEnd;
    if (tLauf < 0.2 && L > 0.01) { tLauf = 0.2; dauer = tDreh + tLauf + tEnd; }
    const pr = profil(L, Math.max(tLauf, 1e-3));
    const v = L / Math.max(tLauf, 1e-3);
    if (art === 'gehen' && v > 3.2) ctx.warnung(`${ctx.figur} müsste mit ${v.toFixed(1)} m/s gehen (${L.toFixed(1)} m in ${tLauf.toFixed(1)} s) – „rennen_zu“ oder mehr Zeit.`);
    if (art === 'rennen' && v > 8) ctx.warnung(`${ctx.figur} müsste mit ${v.toFixed(1)} m/s rennen – mehr Zeit geben.`);
    const schritt = art === 'rennen' ? m.schritt * 1.55 : m.schritt;
    return {
      dauer,
      ende: zustand(start, { x: ende.x, z: ende.z, richtung: rE }),
      wurzel(l) {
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
        return { x, y: start.y, z, richtung, haltung_von: 'stehen', haltung_zu: 'stehen', k: 0, sichtbar: start.sichtbar, skala: start.skala };
      },
      gang(l) {
        if (l < tDreh) return { art: 'gehen', distanz: Math.abs(normWinkel(kurs0 - r0)) * 0.35 * sanft(l / tDreh), staerke: 0.35 * Math.sin(PI * l / tDreh), schritt: m.schritt };
        if (l < tDreh + tLauf) {
          const vv = pr.v(l - tDreh);
          return { art, distanz: pr.s(l - tDreh), staerke: clamp(vv / Math.max(tempo * 0.6, 0.5)), schritt };
        }
        if (tEnd > 0) return { art: 'gehen', distanz: L + Math.abs(normWinkel(rE - kursE)) * 0.35 * ((l - tDreh - tLauf) / tEnd), staerke: 0.3 * Math.sin(PI * (l - tDreh - tLauf) / tEnd), schritt: m.schritt };
        return null;
      },
    };
  };
}

const LAUF_PARAM = (tempoStd) => ({
  ziel: ZIEL_PFLICHT,
  tempo: { typ: 'zahl', min: 0.3, max: 9, standard: tempoStd, beschreibung: 'Meter pro Sekunde (nur ohne dauer/bis)' },
  weg: { typ: 'liste', element: { typ: 'ziel' }, beschreibung: 'Zwischenpunkte (Spots/Punkte) auf dem Weg' },
  abstand: { typ: 'zahl', min: 0, max: 5, beschreibung: 'bleibt so weit vor dem Ziel stehen (Standard: 1.25 m vor Figuren – Kinder 1.0 m –, 0.55 m vor Requisiten, 0 bei Spots; Umarmen: 0.6)' },
  ende_richtung: { typ: 'richtung', beschreibung: 'Blickrichtung am Ende: Grad, "kamera" oder Ziel (Standard: zum Ziel bzw. Spot-Richtung)' },
});

zustandsAktion({
  name: 'gehen_zu', aliase: ['walk_to', 'gehen', 'laufen_zu'],
  beschreibung: 'Geht zu einem Ziel (dreht sich vorher hin). Ohne dauer/bis ergibt sich die Zeit aus Weg und Tempo.',
  parameter: LAUF_PARAM(1.4),
  plane: planeLaufen('gehen'),
});

zustandsAktion({
  name: 'rennen_zu', aliase: ['run', 'run_to', 'rennen'],
  beschreibung: 'Rennt zu einem Ziel (vorgebeugt, große Schritte).',
  parameter: LAUF_PARAM(3.6),
  plane: planeLaufen('rennen'),
});

// ---------------------------------------------------------------- drehen
zustandsAktion({
  name: 'drehen', aliase: ['turn', 'umdrehen'],
  beschreibung: 'Dreht sich auf der Stelle: zu einer Richtung (Grad), zu einem Ziel („zu“) oder um einen Winkel („um“).',
  standard_dauer: 0.5,
  parameter: {
    richtung: { typ: 'richtung', beschreibung: 'Zielrichtung in Grad (0 = zur Kamera) oder "kamera"' },
    zu: { typ: 'ziel', beschreibung: 'dreht sich zu diesem Ziel' },
    um: { typ: 'winkel', min: -720, max: 720, beschreibung: 'relativ: + = nach links (gegen den Uhrzeigersinn von oben)' },
  },
  plane(start, p, ctx) {
    let rE = start.richtung;
    if (p.um != null) rE = start.richtung + p.um * GRAD;
    else if (p.zu != null) rE = endRichtung(p.zu, ctx, start) ?? start.richtung;
    else if (p.richtung != null) rE = endRichtung(p.richtung, ctx, start) ?? start.richtung;
    else ctx.fehler('„drehen“ braucht „richtung“, „zu“ oder „um“.');
    const delta = p.um != null ? p.um * GRAD : normWinkel(rE - start.richtung);
    const dauer = ctx.dauer ?? 0.5;
    return {
      dauer,
      ende: zustand(start, { richtung: normWinkel(start.richtung + delta) }),
      wurzel(l) {
        return { x: start.x, y: start.y, z: start.z, richtung: start.richtung + delta * sanft(l / dauer), haltung_von: start.haltung, haltung_zu: start.haltung, k: 0, sichtbar: start.sichtbar, skala: start.skala };
      },
      gang(l) {
        if (start.haltung !== 'stehen') return null;
        return { art: 'gehen', distanz: Math.abs(delta) * 0.3 * sanft(l / dauer), staerke: 0.4 * Math.sin(PI * clamp(l / dauer)), schritt: ctx.masse.schritt };
      },
    };
  },
});

// ---------------------------------------------------------------- hinsetzen / aufstehen / hinlegen
zustandsAktion({
  name: 'hinsetzen', aliase: ['sit', 'sit_down', 'setzen'],
  beschreibung: 'Setzt sich auf einen Sitz-Spot (Sofa, Stuhl …) oder ohne Spot auf den Boden. Steht die Figur weit weg, vorher gehen_zu.',
  standard_dauer: 0.8,
  parameter: { spot: { typ: 'ziel', beschreibung: 'Sitz-Spot des Orts (Art „sitzen“); ohne = auf den Boden' } },
  plane(start, p, ctx) {
    let ziel = { x: start.x, z: start.z, richtung: start.richtung, hoehe: start.y || 0 };
    if (p.spot != null) {
      const q = ctx.punkt(p.spot);
      if (q) {
        ziel = { x: q.x, z: q.z, richtung: q.richtung ?? start.richtung, hoehe: q.spot && q.spot.art === 'sitzen' ? (q.spot.hoehe ?? q.y ?? 0.45) : (q.y || 0) };
        if (q.spot && q.spot.art && q.spot.art !== 'sitzen') ctx.warnung(`Spot „${p.spot}“ ist kein Sitzplatz (Art „${q.spot.art}“).`);
        const d = Math.hypot(q.x - start.x, q.z - start.z);
        if (d > 1.6) ctx.warnung(`${ctx.figur} ist ${d.toFixed(1)} m vom Sitzplatz entfernt – vorher „gehen_zu“ zum Spot, sonst rutscht die Figur hin.`);
      }
    }
    if (start.haltung === 'sitzen') ctx.warnung(`${ctx.figur} sitzt schon.`);
    const dauer = ctx.dauer ?? 0.8;
    return {
      dauer,
      ende: zustand(start, { x: ziel.x, z: ziel.z, y: 0, richtung: ziel.richtung, haltung: 'sitzen', sitz_hoehe: ziel.hoehe }),
      wurzel(l) {
        const u = l / dauer;
        const k1 = sanft(clamp(u / 0.55));
        return {
          x: start.x + (ziel.x - start.x) * k1, y: start.y * (1 - k1), z: start.z + (ziel.z - start.z) * k1,
          richtung: winkelLerp(start.richtung, ziel.richtung, sanft(clamp(u / 0.45))),
          haltung_von: start.haltung, haltung_zu: 'sitzen', k: sanft(clamp((u - 0.2) / 0.8)), sitz_hoehe: ziel.hoehe,
          sichtbar: start.sichtbar, skala: start.skala,
        };
      },
    };
  },
});

zustandsAktion({
  name: 'aufstehen', aliase: ['stand_up', 'aufwachen'],
  beschreibung: 'Steht auf (aus dem Sitzen oder Liegen) und macht einen kleinen Schritt nach vorn.',
  standard_dauer: 0.8,
  plane(start, p, ctx) {
    if (start.haltung === 'stehen') ctx.warnung(`${ctx.figur} steht schon.`);
    const dauer = ctx.dauer ?? (start.haltung === 'liegen' ? 1.1 : 0.8);
    const vor = start.haltung === 'sitzen' ? 0.32 * ctx.masse.skala : 0;
    const x1 = start.x + Math.sin(start.richtung) * vor, z1 = start.z + Math.cos(start.richtung) * vor;
    const y1 = start.haltung === 'liegen' ? (start.liege_hoehe || 0) : start.haltung === 'sitzen' ? 0 : start.y;
    return {
      dauer,
      ende: zustand(start, { x: x1, z: z1, y: y1 > 0.3 ? 0 : y1, haltung: 'stehen' }),
      wurzel(l) {
        const u = l / dauer;
        const k = sanft(clamp(u / 0.8));
        return {
          x: start.x + (x1 - start.x) * sanft(clamp((u - 0.3) / 0.7)), y: 0, z: start.z + (z1 - start.z) * sanft(clamp((u - 0.3) / 0.7)),
          richtung: start.richtung, haltung_von: start.haltung, haltung_zu: 'stehen', k,
          sitz_hoehe: start.sitz_hoehe, liege_hoehe: start.liege_hoehe, liege_art: start.liege_art,
          sichtbar: start.sichtbar, skala: start.skala,
        };
      },
    };
  },
});

zustandsAktion({
  name: 'hinlegen', aliase: ['lie_down', 'legen'],
  beschreibung: 'Legt sich hin (auf den Rücken) – auf einen Liege-Spot (Bett, Sofa) oder auf den Boden.',
  standard_dauer: 1.2,
  parameter: { spot: { typ: 'ziel', beschreibung: 'Liege-Spot des Orts (Art „liegen“); ohne = auf den Boden' } },
  plane(start, p, ctx) {
    let ziel = { x: start.x, z: start.z, richtung: start.richtung, hoehe: 0 };
    if (p.spot != null) {
      const q = ctx.punkt(p.spot);
      if (q) {
        ziel = { x: q.x, z: q.z, richtung: q.richtung ?? start.richtung, hoehe: q.spot ? (q.spot.hoehe ?? q.y ?? 0) : (q.y || 0) };
        const d = Math.hypot(q.x - start.x, q.z - start.z);
        if (d > 2.2) ctx.warnung(`${ctx.figur} ist ${d.toFixed(1)} m vom Liegeplatz entfernt – vorher „gehen_zu“.`);
      }
    }
    const dauer = ctx.dauer ?? 1.2;
    return {
      dauer,
      ende: zustand(start, { x: ziel.x, z: ziel.z, y: 0, richtung: ziel.richtung, haltung: 'liegen', liege_hoehe: ziel.hoehe, liege_art: 'ruecken' }),
      wurzel(l) {
        const u = l / dauer;
        const k1 = sanft(clamp(u / 0.5));
        const erst = u < 0.5;
        return {
          x: start.x + (ziel.x - start.x) * k1, y: 0, z: start.z + (ziel.z - start.z) * k1,
          richtung: winkelLerp(start.richtung, ziel.richtung, sanft(clamp(u / 0.4))),
          haltung_von: erst ? start.haltung : 'sitzen', haltung_zu: erst ? 'sitzen' : 'liegen',
          k: erst ? sanft(u / 0.5) : sanft((u - 0.5) / 0.5),
          sitz_hoehe: ziel.hoehe, liege_hoehe: ziel.hoehe, liege_art: 'ruecken',
          sichtbar: start.sichtbar, skala: start.skala,
        };
      },
    };
  },
});

zustandsAktion({
  name: 'umfallen', aliase: ['fall_over', 'hinfallen'],
  beschreibung: 'Kippt um wie ein Brett (nach hinten oder vorn) und bleibt liegen, bis „aufstehen“.',
  standard_dauer: 0.8,
  parameter: { nach: { typ: 'wahl', werte: ['hinten', 'vorne'], standard: 'hinten' } },
  plane(start, p, ctx) {
    if (start.haltung !== 'stehen') ctx.warnung(`${ctx.figur} steht nicht – „umfallen“ sieht nur im Stehen richtig aus.`);
    const dauer = ctx.dauer ?? 0.8;
    const bauch = p.nach === 'vorne';
    const fall = 0.78;
    return {
      dauer,
      ende: zustand(start, { haltung: 'liegen', liege_hoehe: start.y || 0, liege_art: bauch ? 'bauch' : 'ruecken' }),
      wurzel(l) {
        const u = clamp(l / dauer);
        const k = u < fall ? EASING.rein(u / fall) : 1;
        return { x: start.x, y: start.y, z: start.z, richtung: start.richtung, haltung_von: 'stehen', haltung_zu: 'liegen', k, liege_hoehe: start.y || 0, liege_art: bauch ? 'bauch' : 'ruecken', sichtbar: start.sichtbar, skala: start.skala };
      },
      pose(l) {
        const u = clamp(l / dauer);
        if (u < fall) return null;
        const b = (u - fall) / (1 - fall);
        return { modus: 'addieren', gewicht: 1, teil: { wurzel: [0, 0.07 * Math.sin(PI * b) * (1 - b), 0], arm_r: [0, 0, -0.5 * Math.sin(PI * b)], arm_l: [0, 0, 0.5 * Math.sin(PI * b)] } };
      },
    };
  },
});

// ---------------------------------------------------------------- springen
zustandsAktion({
  name: 'springen', aliase: ['jump', 'huepfen'],
  beschreibung: 'Springt in die Luft (auf der Stelle oder zu einem Ziel), Arme hoch.',
  standard_dauer: 0.9,
  parameter: {
    hoehe: { typ: 'zahl', min: 0.1, max: 6, standard: 0.7, beschreibung: 'Sprunghöhe in Metern' },
    ziel: { typ: 'ziel', beschreibung: 'Landepunkt (sonst auf der Stelle)' },
  },
  plane(start, p, ctx) {
    if (start.haltung !== 'stehen') ctx.fehler(`${ctx.figur} ${start.haltung === 'sitzen' ? 'sitzt' : 'liegt'} – vorher „aufstehen“.`);
    const dauer = Math.max(ctx.dauer ?? 0.9, 0.45);
    let ende = { x: start.x, z: start.z };
    let richtung = start.richtung;
    if (p.ziel != null) { const q = ctx.punkt(p.ziel); if (q) { ende = { x: q.x, z: q.z }; if (Math.hypot(q.x - start.x, q.z - start.z) > 0.1) richtung = richtungZu(start, q); } }
    const tA = 0.16, tL = 0.16;
    const tF = dauer - tA - tL;
    return {
      dauer,
      ende: zustand(start, { x: ende.x, z: ende.z, richtung }),
      wurzel(l) {
        let x = start.x, z = start.z, y = start.y;
        if (l > tA && l < tA + tF) {
          const u = (l - tA) / tF;
          x = start.x + (ende.x - start.x) * u; z = start.z + (ende.z - start.z) * u;
          y = start.y + p.hoehe * 4 * u * (1 - u);
        } else if (l >= tA + tF) { x = ende.x; z = ende.z; }
        return { x, y, z, richtung: winkelLerp(start.richtung, richtung, sanft(clamp(l / tA))), haltung_von: 'stehen', haltung_zu: 'stehen', k: 0, sichtbar: start.sichtbar, skala: start.skala };
      },
      pose(l) {
        const teil = keyframesSprung(l, tA, tF, tL);
        return { modus: 'ersetzen', gewicht: 1, teil };
      },
    };
  },
});

function keyframesSprung(l, tA, tF, tL) {
  const hocke = { wurzel: [0, -0.13, 0], koerper: [0.25, 0, 0], arm_r: [0.7, 0, -0.2], arm_l: [0.7, 0, 0.2], bein_r: [-0.15, 0, -0.04], bein_l: [-0.15, 0, 0.04], skala: [1.05, 0.93, 1.05] };
  const flug = { wurzel: [0, 0, 0], koerper: [-0.05, 0, 0], arm_r: [-0.3, 0, -2.6], arm_l: [-0.3, 0, 2.6], bein_r: [-0.45, 0, -0.08], bein_l: [0.25, 0, 0.08], skala: [0.96, 1.06, 0.96] };
  const land = { wurzel: [0, -0.1, 0], koerper: [0.18, 0, 0], arm_r: [-0.4, 0, -0.9], arm_l: [-0.4, 0, 0.9], bein_r: [-0.1, 0, -0.06], bein_l: [-0.1, 0, 0.06], skala: [1.06, 0.92, 1.06] };
  const ruhe = { wurzel: [0, 0, 0], koerper: [0, 0, 0], arm_r: [0, 0, -0.07], arm_l: [0, 0, 0.07], bein_r: [0, 0, 0], bein_l: [0, 0, 0], skala: [1, 1, 1] };
  const pkt = [[0, ruhe], [tA * 0.85, hocke], [tA + 0.08, flug], [tA + tF - 0.02, flug], [tA + tF + 0.06, land], [tA + tF + tL, ruhe]];
  for (let i = 1; i < pkt.length; i++) {
    if (l <= pkt[i][0]) {
      const [t0, a] = pkt[i - 1], [t1, b] = pkt[i];
      const k = sanft(clamp((l - t0) / Math.max(t1 - t0, 1e-6)));
      const o = {};
      for (const key of Object.keys(a)) o[key] = a[key].map((v, j) => v + (b[key][j] - v) * k);
      return o;
    }
  }
  return ruhe;
}

// ---------------------------------------------------------------- erscheinen / verschwinden / platzieren
zustandsAktion({
  name: 'erscheinen', aliase: ['appear', 'auftauchen'],
  beschreibung: 'Taucht mit „Plopp“ auf (wächst aus dem Nichts, optional mit Rauchwölkchen). Figur vorher in der Szene mit "sichtbar": false.',
  standard_dauer: 0.45,
  parameter: { puff: { typ: 'bool', standard: true, beschreibung: 'Rauchwölkchen dazu' } },
  plane(start, p, ctx) {
    const dauer = ctx.dauer ?? 0.45;
    return {
      dauer,
      ende: zustand(start, { sichtbar: true, skala: 1 }),
      wurzel(l) { return { x: start.x, y: start.y, z: start.z, richtung: start.richtung, haltung_von: start.haltung, haltung_zu: start.haltung, k: 0, sichtbar: true, skala: Math.max(0.001, EASING.ueber(clamp(l / dauer))) }; },
      effekte: p.puff ? [{ typ: 'puff', zeit: 0, an: ctx.figur }] : [],
    };
  },
});

zustandsAktion({
  name: 'verschwinden', aliase: ['disappear', 'weg'],
  beschreibung: 'Verschwindet mit „Plopp“ (schrumpft weg, optional mit Rauchwölkchen).',
  standard_dauer: 0.35,
  parameter: { puff: { typ: 'bool', standard: true } },
  plane(start, p, ctx) {
    const dauer = ctx.dauer ?? 0.35;
    return {
      dauer,
      ende: zustand(start, { sichtbar: false }),
      wurzel(l) {
        const u = clamp(l / dauer);
        const s = u < 0.3 ? 1 + 0.15 * sanft(u / 0.3) : 1.15 * (1 - sanft((u - 0.3) / 0.7));
        return { x: start.x, y: start.y, z: start.z, richtung: start.richtung, haltung_von: start.haltung, haltung_zu: start.haltung, k: 0, sichtbar: u < 1, skala: Math.max(0.001, s) };
      },
      effekte: p.puff ? [{ typ: 'puff', zeit: dauer * 0.7, an: ctx.figur }] : [],
    };
  },
});

zustandsAktion({
  name: 'platzieren', aliase: ['teleport', 'setzen_auf'],
  beschreibung: 'Setzt die Figur sofort an einen anderen Ort/Richtung/Haltung (für Anschlüsse zwischen Einstellungen).',
  standard_dauer: 0,
  parameter: {
    spot: { typ: 'ziel', beschreibung: 'Spot oder [x, y, z]' },
    richtung: { typ: 'richtung' },
    haltung: { typ: 'wahl', werte: ['stehen', 'sitzen', 'liegen'] },
  },
  plane(start, p, ctx) {
    let x = start.x, z = start.z, y = start.y, richtung = start.richtung, haltung = p.haltung || start.haltung;
    let hoehe = 0;
    if (p.spot != null) {
      const q = ctx.punkt(p.spot);
      if (q) { x = q.x; z = q.z; if (q.richtung != null) richtung = q.richtung; hoehe = q.spot ? (q.spot.hoehe ?? q.y ?? 0) : (q.y || 0); if (!p.haltung && q.spot && q.spot.art) haltung = q.spot.art === 'ablage' ? 'stehen' : q.spot.art; if (haltung === 'stehen') y = q.y || 0; }
    }
    if (p.richtung != null) richtung = endRichtung(p.richtung, ctx, { x, z }) ?? richtung;
    const ende = zustand(start, { x, y: haltung === 'stehen' ? y : 0, z, richtung, haltung, sitz_hoehe: hoehe, liege_hoehe: hoehe, liege_art: 'ruecken' });
    return { dauer: 0, ende, wurzel: fest(ende) };
  },
});

// ---------------------------------------------------------------- Requisiten in der Hand
function handWahl(p, ctx, id) {
  if (p.hand && p.hand !== 'auto') return p.hand;
  return ctx.requisitGriff(id) === 'beide' ? 'beide' : 'rechts';
}

zustandsAktion({
  name: 'aufheben', aliase: ['pick_up', 'nehmen_auf'],
  beschreibung: 'Bückt sich bzw. greift und nimmt ein Requisit in die Hand (es muss in Reichweite sein, ca. 1 m).',
  standard_dauer: 1.0,
  parameter: {
    requisit: { typ: 'ziel', pflicht: true, beschreibung: 'Requisit-ID' },
    hand: { typ: 'wahl', werte: ['auto', 'rechts', 'links', 'beide'], standard: 'auto' },
  },
  plane(start, p, ctx) {
    const q = ctx.punkt(p.requisit);
    const dauer = ctx.dauer ?? 1.0;
    const h = handWahl(p, ctx, p.requisit);
    let tief = true, richtung = start.richtung;
    if (q) {
      const d = Math.hypot(q.x - start.x, q.z - start.z);
      if (d > 1.3) ctx.warnung(`„${p.requisit}“ ist ${d.toFixed(1)} m von ${ctx.figur} entfernt – vorher „gehen_zu“ zum Requisit.`);
      tief = (q.y || 0) < 0.55;
      if (d > 0.15) richtung = richtungZu(start, q);
    }
    const haende = { ...start.haende };
    if (h === 'beide') { haende.rechts = p.requisit; haende.links = p.requisit; } else haende[h] = p.requisit;
    return {
      dauer,
      ende: zustand(start, { richtung, haende }),
      wurzel(l) { return { x: start.x, y: start.y, z: start.z, richtung: winkelLerp(start.richtung, richtung, sanft(clamp(l / 0.25))), haltung_von: start.haltung, haltung_zu: start.haltung, k: 0, sichtbar: start.sichtbar, skala: start.skala }; },
      pose(l) {
        const k = Math.sin(PI * clamp(l / dauer));
        const arm = tief ? [-0.95, 0, 0] : [-1.4, 0, 0];
        const teil = { koerper: [tief ? 0.85 : 0.15, 0, 0], kopf: [tief ? 0.2 : 0.1, 0, 0] };
        if (h !== 'links') teil.arm_r = [arm[0], h === 'beide' ? 0.2 : 0, 0];
        if (h !== 'rechts') teil.arm_l = [arm[0], h === 'beide' ? -0.2 : 0, 0];
        if (tief) { teil.wurzel = [0, -0.06, 0]; }
        return { modus: 'ersetzen', gewicht: k, teil };
      },
      requisiten: [{ zeit: dauer * 0.5, id: p.requisit, an: { figur: ctx.figur, hand: h } }],
    };
  },
});

zustandsAktion({
  name: 'halten', aliase: ['hold'],
  beschreibung: 'Hat ein Requisit sofort in der Hand (ohne Aufheben-Bewegung).',
  standard_dauer: 0,
  parameter: {
    requisit: { typ: 'ziel', pflicht: true, beschreibung: 'Requisit-ID' },
    hand: { typ: 'wahl', werte: ['auto', 'rechts', 'links', 'beide'], standard: 'auto' },
  },
  plane(start, p, ctx) {
    const h = handWahl(p, ctx, p.requisit);
    const haende = { ...start.haende };
    if (h === 'beide') { haende.rechts = p.requisit; haende.links = p.requisit; } else haende[h] = p.requisit;
    const ende = zustand(start, { haende });
    return { dauer: 0, ende, wurzel: fest(ende), requisiten: [{ zeit: 0, id: p.requisit, an: { figur: ctx.figur, hand: h } }] };
  },
});

function handVon(z, id) { return z.haende.rechts === id && z.haende.links === id ? 'beide' : z.haende.rechts === id ? 'rechts' : z.haende.links === id ? 'links' : null; }
function ohne(z, id) { const h = { ...z.haende }; if (h.rechts === id) h.rechts = null; if (h.links === id) h.links = null; return h; }

zustandsAktion({
  name: 'ablegen', aliase: ['put_down', 'hinstellen'],
  beschreibung: 'Stellt ein gehaltenes Requisit ab – auf einen Spot/Punkt oder vor sich auf den Boden.',
  standard_dauer: 1.0,
  parameter: {
    requisit: { typ: 'ziel', pflicht: true, beschreibung: 'Requisit-ID (muss gehalten werden)' },
    auf: { typ: 'ziel', beschreibung: 'Spot (z. B. Tisch) oder [x, y, z]; ohne = 0.5 m vor der Figur auf den Boden' },
  },
  plane(start, p, ctx) {
    if (!handVon(start, p.requisit)) ctx.fehler(`${ctx.figur} hält „${p.requisit}“ nicht (vorher aufheben/halten).`);
    const dauer = ctx.dauer ?? 1.0;
    let pos = [start.x + Math.sin(start.richtung) * 0.5, start.y || 0, start.z + Math.cos(start.richtung) * 0.5];
    if (p.auf != null) { const q = ctx.punkt(p.auf); if (q) pos = [q.x, q.y || 0, q.z]; }
    const tief = pos[1] < 0.55;
    return {
      dauer,
      ende: zustand(start, { haende: ohne(start, p.requisit) }),
      wurzel: fest(start),
      pose(l) {
        const k = Math.sin(PI * clamp(l / dauer));
        return { modus: 'ersetzen', gewicht: k, teil: { koerper: [tief ? 0.8 : 0.15, 0, 0], arm_r: [tief ? -0.95 : -1.35, 0, 0], arm_l: [tief ? -0.95 : -1.35, 0, 0], wurzel: [0, tief ? -0.06 : 0, 0] } };
      },
      requisiten: [{ zeit: dauer * 0.55, id: p.requisit, an: null, pos, richtung: start.richtung }],
    };
  },
});

zustandsAktion({
  name: 'geben', aliase: ['give', 'uebergeben'],
  beschreibung: 'Gibt ein gehaltenes Requisit einer anderen Figur (die streckt automatisch die Hand aus). Beide sollten ca. 1 m voreinander stehen.',
  standard_dauer: 1.3,
  parameter: {
    requisit: { typ: 'ziel', pflicht: true, beschreibung: 'Requisit-ID (muss gehalten werden)' },
    an: { typ: 'ziel', pflicht: true, beschreibung: 'Figur, die es bekommt' },
  },
  plane(start, p, ctx) {
    const h = handVon(start, p.requisit);
    if (!h) ctx.fehler(`${ctx.figur} hält „${p.requisit}“ nicht (vorher aufheben/halten).`);
    const dauer = ctx.dauer ?? 1.3;
    const q = ctx.punkt(p.an);
    let richtung = start.richtung;
    if (q) {
      const d = Math.hypot(q.x - start.x, q.z - start.z);
      if (d > 1.8) ctx.warnung(`${ctx.figur} steht ${d.toFixed(1)} m von „${p.an}“ entfernt – zum Geben näher ran (ca. 1 m).`);
      if (d > 0.1) richtung = richtungZu(start, q);
    }
    const empf = typeof p.an === 'string' ? p.an.split('.')[0] : null;
    return {
      dauer,
      ende: zustand(start, { richtung, haende: ohne(start, p.requisit) }),
      wurzel(l) { return { x: start.x, y: start.y, z: start.z, richtung: winkelLerp(start.richtung, richtung, sanft(clamp(l / 0.3))), haltung_von: start.haltung, haltung_zu: start.haltung, k: 0, sichtbar: start.sichtbar, skala: start.skala }; },
      pose(l) {
        const k = Math.sin(PI * clamp(l / dauer));
        const teil = h === 'links' ? { arm_l: [-1.35, -0.1, 0] } : h === 'beide' ? { arm_r: [-1.35, 0.2, 0], arm_l: [-1.35, -0.2, 0] } : { arm_r: [-1.35, 0.1, 0] };
        return { modus: 'ersetzen', gewicht: k, teil };
      },
      requisiten: empf ? [{ zeit: dauer * 0.5, id: p.requisit, an: { figur: empf, hand: ctx.requisitGriff(p.requisit) === 'beide' ? 'beide' : 'rechts' } }] : [],
      gesten_fuer: empf ? [{ figur: empf, aktion: 'nehmen', von: dauer * 0.15, dauer: dauer * 0.55, params: { hand: 'rechts' } }] : [],
    };
  },
});

zustandsAktion({
  name: 'werfen', aliase: ['throw'],
  beschreibung: 'Wirft ein gehaltenes Requisit im Bogen zu einem Ziel; ist das Ziel eine Figur, fängt sie es.',
  standard_dauer: 0.7,
  parameter: {
    requisit: { typ: 'ziel', pflicht: true, beschreibung: 'Requisit-ID (muss gehalten werden)' },
    ziel: ZIEL_PFLICHT,
    bogen: { typ: 'zahl', min: 0, max: 10, standard: 1.2, beschreibung: 'Bogenhöhe in Metern' },
  },
  plane(start, p, ctx) {
    const h = handVon(start, p.requisit);
    if (!h) ctx.fehler(`${ctx.figur} hält „${p.requisit}“ nicht (vorher aufheben/halten).`);
    const dauer = ctx.dauer ?? 0.7;
    const q = ctx.punkt(p.ziel);
    let richtung = start.richtung;
    let ziel = [start.x + Math.sin(start.richtung) * 3, 0, start.z + Math.cos(start.richtung) * 3];
    let faenger = null;
    if (q) {
      ziel = [q.x, q.art === 'figur' ? (q.y || 0) + 1.1 : (q.y || 0), q.z];
      if (q.art === 'figur') faenger = typeof p.ziel === 'string' ? p.ziel.split('.')[0] : null;
      if (Math.hypot(q.x - start.x, q.z - start.z) > 0.1) richtung = richtungZu(start, q);
    }
    const weite = Math.hypot(ziel[0] - start.x, ziel[2] - start.z);
    const flugDauer = clamp(0.35 + weite * 0.12, 0.45, 1.6);
    const tLos = dauer * 0.45;
    const evts = [{ zeit: tLos, id: p.requisit, an: null, flug: { nach: ziel, dauer: flugDauer, bogen: p.bogen, drehen: true } }];
    if (faenger) evts.push({ zeit: tLos + flugDauer, id: p.requisit, an: { figur: faenger, hand: 'rechts' } });
    else evts.push({ zeit: tLos + flugDauer, id: p.requisit, an: null, pos: ziel, richtung });
    return {
      dauer,
      ende: zustand(start, { richtung, haende: ohne(start, p.requisit) }),
      wurzel(l) { return { x: start.x, y: start.y, z: start.z, richtung: winkelLerp(start.richtung, richtung, sanft(clamp(l / 0.2))), haltung_von: start.haltung, haltung_zu: start.haltung, k: 0, sichtbar: start.sichtbar, skala: start.skala }; },
      pose(l) {
        const u = clamp(l / dauer);
        const ausholen = u < 0.4 ? sanft(u / 0.4) : 0;
        const wurf = u >= 0.4 ? Math.sin(PI * clamp((u - 0.4) / 0.6)) : 0;
        const k = Math.max(ausholen, wurf);
        const arm = u < 0.4 ? [0.9, 0, -0.3] : [-2.2, 0.1, -0.1];
        const teil = { arm_r: arm, koerper: [u < 0.4 ? -0.12 : 0.15, u < 0.4 ? -0.25 : 0.2, 0] };
        return { modus: 'ersetzen', gewicht: k, teil };
      },
      requisiten: evts,
      gesten_fuer: faenger ? [{ figur: faenger, aktion: 'nehmen', von: tLos + flugDauer - 0.35, dauer: 0.7, params: { hand: 'rechts' } }] : [],
    };
  },
});
