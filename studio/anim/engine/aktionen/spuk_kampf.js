// Kampf-Bewegungen wie im Anime (23.12.2026, Wunsch des Besitzers; überall nutzbar): Blitz-Angriff, Weggeschleudert-Werden mit Überschlag,
// Zurückrutschen auf den Füßen mit Staub. Zustands-Aktionen (ändern Ort/Haltung), reine Funktionen der Zeit.
import { registriereAktion, hole } from '../registry.js';
import { richtungZu } from '../zustaende.js';
import { winkelLerp } from '../pose.js';
import { clamp, EASING } from '../zeit.js';
const PI = Math.PI, sanft = EASING.sanft, raus = (u) => 1 - Math.pow(1 - clamp(u), 3);
const zustand = (z, a) => ({ ...z, haende: { ...z.haende }, ...a });
const wurzelVon = (s, a) => ({ x: s.x, y: s.y, z: s.z, richtung: s.richtung, haltung_von: s.haltung, haltung_zu: s.haltung, k: 0, sichtbar: s.sichtbar, skala: s.skala, sitz_hoehe: s.sitz_hoehe, liege_hoehe: s.liege_hoehe, liege_art: s.liege_art, ...a });
const ZIEL = { typ: 'ziel', pflicht: true, beschreibung: 'wohin: Spot, Figur, Requisit oder [x, y, z]' };
/** Pose, die Gehen/Leerlauf ersetzt (Gewicht 0–1); die Werte sind schon ein-/ausgeblendet, darum volles Gewicht, sobald etwas zu sehen ist. */
const ERS = (teil, g) => ({ modus: 'ersetzen', gewicht: clamp(g * 4), teil });
const effekt = (n) => !!hole('effekte', n);

registriereAktion({
  art: 'zustand', name: 'blitzschritt', aliase: ['dash', 'anime_dash'],
  beschreibung: 'Rast in Sekundenbruchteilen zum Ziel (Oberkörper weit vorgebeugt, Arme nach hinten), bremst hart ab und steht. Auch von Dach zu Dach („hoehe“ = Höhe der Füße am Ziel). Tipp: dazu „anime_tempolinien“ und danach „anime_schlag“.',
  parameter: { ziel: ZIEL, hoehe: { typ: 'zahl', min: -20, max: 200, beschreibung: 'Höhe der Füße am Ziel (m); Standard: Höhe des Ziels bzw. jetzige Höhe' }, bogen: { typ: 'zahl', min: 0, max: 30, standard: 0.15, beschreibung: 'Bogenhöhe unterwegs (m)' }, abstand: { typ: 'zahl', min: 0, max: 10, standard: 0, beschreibung: 'so weit vor dem Ziel anhalten (m)' }, blick: { typ: 'zahl', min: -360, max: 360, beschreibung: 'Blickrichtung danach in Grad (0 = zur Kamera); Standard: zum Ziel' } },
  plane(start, p, ctx) {
    const z = ctx.punkt(p.ziel); if (!z) return null; const m = ctx.masse, L0 = Math.hypot(z.x - start.x, z.z - start.z) || 1e-6, k = Math.max(0, 1 - p.abstand / L0), x1 = start.x + (z.x - start.x) * k, z1 = start.z + (z.z - start.z) * k, y1 = p.hoehe != null ? p.hoehe : z.art === 'figur' || z.y == null ? start.y : z.y;
    const dauer = Math.max(0.2, ctx.dauer ?? 0.45), tF = dauer * 0.68, kurs = L0 > 0.05 ? richtungZu(start, { x: x1, z: z1 }) : start.richtung, rE = p.blick != null ? (p.blick * PI) / 180 : kurs, eff = effekt('staubwolke') && y1 < 0.6 ? [{ typ: 'staubwolke', zeit: tF, pos: [x1, y1, z1], dauer: 0.6 }] : [];
    return {
      dauer, ende: zustand(start, { x: x1, y: y1, z: z1, richtung: rE, haltung: 'stehen', schwebt: false }),
      wurzel(l) { const u = clamp(l / tF), s = EASING.reinraus(u); return wurzelVon(start, { x: start.x + (x1 - start.x) * s, z: start.z + (z1 - start.z) * s, y: start.y + (y1 - start.y) * s + p.bogen * 4 * s * (1 - s), richtung: l < tF ? winkelLerp(start.richtung, kurs, sanft(clamp(l / (tF * 0.3)))) : winkelLerp(kurs, rE, sanft((l - tF) / (dauer - tF))) }); },
      pose(l) { const v = sanft(clamp(l / (tF * 0.25))) * (1 - sanft(clamp((l - tF * 0.8) / (dauer - tF * 0.8)))), b = clamp((l - tF * 0.8) / 0.12) * (1 - sanft(clamp((l - tF) / (dauer - tF)))), q = Math.sin(l * 46) * 0.7 * v; return ERS({ koerper: [0.85 * v - 0.2 * b, 0, 0], kopf: [-0.6 * v, 0, 0], arm_r: [1.15 * v, 0, -0.25 * v - 0.2 * b], arm_l: [1.15 * v, 0, 0.25 * v + 0.2 * b], bein_r: [-0.7 * v * (0.4 + q) - 0.35 * b, 0, -0.08], bein_l: [0.7 * v * (0.4 + q) + 0.3 * b, 0, 0.08], wurzel: [0, -0.12 * m.skala * Math.max(v * 0.5, b), 0] }, Math.max(v, b)); },
      effekte: eff,
    };
  },
});

registriereAktion({
  art: 'zustand', name: 'weggeschleudert', aliase: ['knockback', 'blasted_away'],
  beschreibung: 'Wird getroffen und fliegt im Bogen rückwärts zum Ziel, überschlägt sich und schlägt auf. „art“ liegt = bleibt auf dem Rücken liegen, steht = fängt sich und landet in der Hocke. Beginn = Augenblick des Treffers.',
  parameter: { ziel: ZIEL, bogen: { typ: 'zahl', min: 0, max: 30, standard: 1.4, beschreibung: 'Bogenhöhe (m)' }, hoehe: { typ: 'zahl', min: -30, max: 200, beschreibung: 'Höhe der Füße am Ziel (m)' }, drehungen: { typ: 'zahl', min: 0, max: 8, standard: 1, beschreibung: 'Überschläge' }, art: { typ: 'wahl', werte: ['liegt', 'steht'], standard: 'liegt', beschreibung: 'liegt | steht' } },
  plane(start, p, ctx) {
    const z = ctx.punkt(p.ziel); if (!z) return null; const m = ctx.masse, y1 = p.hoehe != null ? p.hoehe : z.y ?? 0, dauer = Math.max(0.5, ctx.dauer ?? 1.0), tF = dauer * 0.72, liegt = p.art === 'liegt', N = Math.round(p.drehungen), kurs = richtungZu({ x: z.x, z: z.z }, start), eff = effekt('staubwolke') ? [{ typ: 'staubwolke', zeit: tF, pos: [z.x, y1, z.z], dauer: 0.8 }] : [];
    return {
      dauer, ende: zustand(start, { x: z.x, y: liegt ? 0 : y1, z: z.z, richtung: kurs, schwebt: false, haltung: liegt ? 'liegen' : 'stehen', ...(liegt ? { liege_hoehe: y1, liege_art: 'ruecken' } : {}) }),
      wurzel(l) { const u = clamp(l / tF), s = 0.35 * u + 0.65 * raus(u), n = l > tF ? Math.sin(PI * clamp((l - tF) / (dauer - tF))) * 0.16 * m.skala : 0, y = start.y + (y1 - start.y) * u * u + p.bogen * 4 * u * (1 - u) + n, a = { x: start.x + (z.x - start.x) * s, z: start.z + (z.z - start.z) * s, richtung: winkelLerp(start.richtung, kurs, sanft(clamp(l / (0.2 * tF)))) }; if (!liegt) return wurzelVon(start, { ...a, y }); const k = sanft(clamp((l - tF * 0.55) / (tF * 0.45))); return wurzelVon(start, { ...a, y: y * (1 - k), haltung_von: 'stehen', haltung_zu: 'liegen', k, liege_hoehe: y, liege_art: 'ruecken' }); },
      pose(l) { const u = clamp(l / tF), v = 1 - sanft(clamp((l - tF) / (dauer - tF))), h = liegt ? 0 : Math.sin(PI * clamp((l - tF * 0.9) / (dauer - tF * 0.9))), w = Math.sin(l * 23) * 0.18 * v; return ERS({ kippen: [-2 * PI * N * EASING.reinraus(clamp(u / 0.92)), 0, 0], koerper: [(-0.3 + 0.0) * v + 0.45 * h, 0, 0.1 * w], kopf: [0.35 * v, 0, w], arm_r: [-1.3 * v + w, 0, -0.75 * v - 0.3 * h], arm_l: [-1.2 * v - w, 0, 0.75 * v + 0.3 * h], bein_r: [-0.85 * v + w - 0.4 * h, 0, -0.16], bein_l: [-0.5 * v - w + 0.35 * h, 0, 0.16], wurzel: [0, -0.22 * h * m.skala, 0] }, Math.min(1, l / 0.05) * Math.max(v, h)); },
      effekte: eff,
    };
  },
});

registriereAktion({
  art: 'zustand', name: 'zurueckrutschen', aliase: ['slide_back', 'abbremsen'],
  beschreibung: 'Wird auf den Füßen nach hinten geschoben (Schallwelle, Block): tief in der Hocke, Arme vor dem Gesicht oder zum Bremsen am Boden, Blick bleibt vorn; Staub unter den Füßen.',
  parameter: { ziel: ZIEL, arme: { typ: 'wahl', werte: ['block', 'bremsen'], standard: 'block', beschreibung: 'block = Arme gekreuzt vor dem Gesicht, bremsen = eine Hand am Boden' } },
  plane(start, p, ctx) {
    const z = ctx.punkt(p.ziel); if (!z) return null; const m = ctx.masse, dauer = Math.max(0.4, ctx.dauer ?? 0.8), eff = effekt('staubwolke') ? [0.05, 0.35, 0.65].map((k) => ({ typ: 'staubwolke', zeit: k * dauer, pos: [start.x + (z.x - start.x) * raus(k), start.y, start.z + (z.z - start.z) * raus(k)], dauer: 0.6 })) : [];
    return {
      dauer, ende: zustand(start, { x: z.x, z: z.z }),
      wurzel(l) { const s = raus(l / dauer); return wurzelVon(start, { x: start.x + (z.x - start.x) * s, z: start.z + (z.z - start.z) * s }); },
      pose(l) { const e = sanft(clamp(l / 0.08)) * (1 - sanft(clamp((l - dauer * 0.82) / (dauer * 0.18)))), w = 0.03 * Math.sin(l * 70) * e * (1 - l / dauer), a = p.arme === 'block' ? { arm_r: [-1.75 * e + w, 0.75 * e, 0], arm_l: [-1.65 * e - w, -0.75 * e, 0], koerper: [0.28 * e, 0, w] } : { arm_r: [-0.35 * e, 0, -0.55 * e], arm_l: [1.0 * e, 0, 0.6 * e], koerper: [0.62 * e, 0.2 * e, w] }; return ERS({ ...a, kopf: [-0.12 * e, 0, 0], bein_r: [-0.62 * e, 0, -0.14 * e], bein_l: [0.5 * e, 0, 0.14 * e], wurzel: [0, -0.2 * e * m.skala, 0] }, e); },
      effekte: eff,
    };
  },
});
