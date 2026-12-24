// Lichtstimmungen der Sagenwelt (Serien 093 „Monkey King“, 094 „God of Wrath“). Alle mit hellem Vordergrund: Gesichter
// und Fell bleiben auf dem Handy klar, egal wie dramatisch der Himmel ist.
import { registriereLicht, hole } from '../registry.js';
const L = (name, beschreibung, werte) => { if (!hole('licht', name)) registriereLicht({ name, beschreibung, werte: { fenster_himmel: werte.himmel_horizont, vignette: 0.24, kontrast: 1.05, lampen: 0.6, ...werte } }); };
L('sagentag', 'Märchenhafter Sagen-Tag: tiefblauer Himmel, warmer Horizont, klare Sonne, satte Farben.', {
  himmel_oben: '#0f6ff0', himmel_horizont: '#a9e2ff', himmel_unten: '#a9d6e8', sonne_farbe: '#fff0d2', sonne_staerke: 2.9, sonne_hoehe: 42, sonne_richtung: -38, sonne_glanz: 0.5,
  hemi_himmel: '#dff0ff', hemi_boden: '#8a9a68', hemi_staerke: 1.25, fuell_farbe: '#ffeedd', fuell_staerke: 0.7, nebel_farbe: '#b9e2f6', nebel_nah: 48, nebel_fern: 230,
  belichtung: 1.0, bloom_staerke: 0.32, bloom_schwelle: 0.88, saettigung: 1.2, waerme: 0.08 });
L('himmelslicht', 'Himmelspalast: türkis-rosa-goldener Himmel, weiches helles Licht von überall, Gold glänzt.', {
  himmel_oben: '#2f8dff', himmel_horizont: '#ffc4dc', himmel_unten: '#ffe0ea', sonne_farbe: '#fff0cf', sonne_staerke: 2.5, sonne_hoehe: 46, sonne_richtung: -35, sonne_glanz: 0.6,
  hemi_himmel: '#fff4ff', hemi_boden: '#d9b7a8', hemi_staerke: 1.35, fuell_farbe: '#ffe6d2', fuell_staerke: 0.6, nebel_farbe: '#ffd6e2', nebel_nah: 34, nebel_fern: 170,
  belichtung: 0.96, bloom_staerke: 0.36, bloom_schwelle: 0.9, saettigung: 1.18, waerme: 0.08 });
L('unterwasser', 'Unter dem Meer: türkisblauer Nebel, Licht von oben, Gold und Korallen leuchten.', {
  himmel_oben: '#2aa6d8', himmel_horizont: '#0f6ea6', himmel_unten: '#0a3f70', sonne_farbe: '#d8fbff', sonne_staerke: 2.2, sonne_hoehe: 72, sonne_richtung: -20, sonne_glanz: 0,
  hemi_himmel: '#a8f0ff', hemi_boden: '#3f7f9a', hemi_staerke: 1.55, fuell_farbe: '#ffe2c0', fuell_staerke: 1.0, nebel_farbe: '#1579ae', nebel_nah: 14, nebel_fern: 62,
  belichtung: 1.08, bloom_staerke: 0.48, bloom_schwelle: 0.86, saettigung: 1.15, waerme: -0.06, lampen: 1 });
L('totenlicht', 'Amt der Toten: violett-grünes Dunkel mit warmen Laternen; Figuren bleiben gut zu sehen.', {
  himmel_oben: '#120c2c', himmel_horizont: '#2f2a58', himmel_unten: '#141028', sonne_farbe: '#c9f2e4', sonne_staerke: 1.35, sonne_hoehe: 50, sonne_richtung: -30, sonne_glanz: 0,
  hemi_himmel: '#b7b2ff', hemi_boden: '#3f5a58', hemi_staerke: 1.0, fuell_farbe: '#ffd9a8', fuell_staerke: 0.85, nebel_farbe: '#241f48', nebel_nah: 16, nebel_fern: 60,
  belichtung: 0.98, bloom_staerke: 0.45, bloom_schwelle: 0.88, saettigung: 1.16, waerme: 0.0, lampen: 1.2 });
L('ofenglut', 'Feuerschein: glühend rot-oranger Raum, warmes Licht von vorn (Götter-Ofen).', {
  himmel_oben: '#3a0d10', himmel_horizont: '#ff7a2a', himmel_unten: '#5a1408', sonne_farbe: '#ffb060', sonne_staerke: 2.5, sonne_hoehe: 30, sonne_richtung: -30, sonne_glanz: 0,
  hemi_himmel: '#ffc08a', hemi_boden: '#ff6a2a', hemi_staerke: 1.3, fuell_farbe: '#ffd9a0', fuell_staerke: 1.0, nebel_farbe: '#8a2a10', nebel_nah: 18, nebel_fern: 70,
  belichtung: 1.02, bloom_staerke: 0.5, bloom_schwelle: 0.84, saettigung: 1.15, waerme: 0.16, lampen: 1 });
L('hoehlenlicht', 'Höhle hinter dem Wasserfall: warmes Laternenlicht, kühles Blau vom Wasser.', {
  himmel_oben: '#26395a', himmel_horizont: '#6fb6d8', himmel_unten: '#2a3048', sonne_farbe: '#ffe2b0', sonne_staerke: 2.2, sonne_hoehe: 48, sonne_richtung: -32, sonne_glanz: 0,
  hemi_himmel: '#cfe6ff', hemi_boden: '#8a6a4c', hemi_staerke: 1.35, fuell_farbe: '#ffdcae', fuell_staerke: 0.95, nebel_farbe: '#3a5a7a', nebel_nah: 26, nebel_fern: 90,
  belichtung: 1.05, bloom_staerke: 0.4, bloom_schwelle: 0.86, saettigung: 1.15, waerme: 0.06, lampen: 1 });
L('zornhimmel', 'Zorn eines Gottes: dunkelroter Himmel mit glühendem Horizont, die Figuren hell davor.', {
  himmel_oben: '#3b0a22', himmel_horizont: '#ff6a3a', himmel_unten: '#6a1c2a', sonne_farbe: '#ffd0a0', sonne_staerke: 2.8, sonne_hoehe: 30, sonne_richtung: -42, sonne_glanz: 0,
  hemi_himmel: '#ffc2b0', hemi_boden: '#7a3a44', hemi_staerke: 1.4, fuell_farbe: '#ffe0cc', fuell_staerke: 1.05, nebel_farbe: '#a83a34', nebel_nah: 32, nebel_fern: 170,
  belichtung: 1.04, bloom_staerke: 0.42, bloom_schwelle: 0.86, saettigung: 1.15, waerme: 0.1 });
L('sonnenlos', 'Die Sonne ist weg: tiefblaue Dunkelheit ohne Mond und Sterne, nur kaltes Licht – trotzdem gut zu erkennen.', {
  himmel_oben: '#05081c', himmel_horizont: '#1b2650', himmel_unten: '#0b1026', sonne_farbe: '#b9c9ff', sonne_staerke: 1.9, sonne_hoehe: 38, sonne_richtung: -40, sonne_glanz: 0,
  hemi_himmel: '#8fa4f0', hemi_boden: '#34406a', hemi_staerke: 1.4, fuell_farbe: '#d9dcff', fuell_staerke: 0.9, nebel_farbe: '#121a3c', nebel_nah: 20, nebel_fern: 100,
  belichtung: 1.1, bloom_staerke: 0.6, bloom_schwelle: 0.82, saettigung: 1.05, waerme: -0.12, lampen: 1.2 });
L('ewigkeit', 'Am Ende des Himmels: zartes Gold und Lavendel, überall sanftes Licht (große Hand, fünf Säulen).', {
  himmel_oben: '#7a78d8', himmel_horizont: '#ffe2ae', himmel_unten: '#f6c9b8', sonne_farbe: '#fff0c8', sonne_staerke: 2.4, sonne_hoehe: 34, sonne_richtung: -40, sonne_glanz: 0.8,
  hemi_himmel: '#f6e6ff', hemi_boden: '#d8a878', hemi_staerke: 1.3, fuell_farbe: '#ffe8d0', fuell_staerke: 0.75, nebel_farbe: '#fbd7b8', nebel_nah: 40, nebel_fern: 230,
  belichtung: 0.98, bloom_staerke: 0.42, bloom_schwelle: 0.88, saettigung: 1.15, waerme: 0.1 });
