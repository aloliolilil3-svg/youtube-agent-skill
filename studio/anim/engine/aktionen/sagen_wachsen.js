// „wachsen“ (23.12.2026, Monkey King 3): eine Figur wird zum Riesen (oder schrumpft) und behält die Größe bis zum Szenenende.
import { registriereAktion } from '../registry.js';
import { clamp, EASING } from '../zeit.js';
const sanft = EASING.sanft;
registriereAktion({
  art: 'zustand', name: 'wachsen', aliase: ['grow', 'riesig_werden', 'schrumpfen_auf'],
  beschreibung: 'Wächst (oder schrumpft) auf das „faktor“-Fache der eigenen Größe und bleibt bis zum Szenenende so. Mit drei Rucken wie im Anime („rucke“). Soll die Figur von Anfang an riesig sein: dauer 0.05 beim Szenenstart.',
  parameter: { faktor: { typ: 'zahl', min: 0.05, max: 40, standard: 4, beschreibung: 'Zielgröße (1 = normal)' }, rucke: { typ: 'ganzzahl', min: 1, max: 6, standard: 3, beschreibung: 'in so vielen Rucken' } },
  plane(start, p, ctx) {
    const dauer = Math.max(0.01, ctx.dauer ?? 1.4), a = start.skala ?? 1, b = p.faktor, n = p.rucke;
    const kurve = (l) => { const u = clamp(l / dauer) * n, i = Math.min(n - 1, Math.floor(u)), v = clamp(u - i), s = sanft(clamp(v / 0.62)) + 0.1 * Math.sin(Math.PI * clamp((v - 0.45) / 0.55)); return a * Math.pow(b / a, clamp((i + s) / n, 0, 1.03)); };
    return {
      dauer, ende: { ...start, haende: { ...start.haende }, skala: b },
      wurzel: (l) => ({ x: start.x, y: start.y, z: start.z, richtung: start.richtung, haltung_von: start.haltung, haltung_zu: start.haltung, k: 0, sichtbar: start.sichtbar, sitz_hoehe: start.sitz_hoehe, liege_hoehe: start.liege_hoehe, liege_art: start.liege_art, skala: l >= dauer || dauer < 0.07 ? b : kurve(l) }),
      pose: (l) => { const e = sanft(clamp(l / 0.15)) * (1 - sanft(clamp((l - dauer * 0.85) / (dauer * 0.15 + 1e-6)))); return dauer < 0.1 ? null : { modus: 'addieren', gewicht: 1, teil: { arm_r: [0.1 * e, 0, -0.5 * e], arm_l: [0.1 * e, 0, 0.5 * e], kopf: [-0.18 * e, 0, 0] } }; },
    };
  },
});
