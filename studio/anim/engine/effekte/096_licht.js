// Lichtstimmungen für Film 096 „Minus One“ (überall nutzbar): tiefblaue Nacht mit goldenem Licht aus dem Himmelsriss, roter Alarm, goldener Friede.
import { registriereLicht, hole } from '../registry.js';
const L = (name, beschreibung, werte) => { if (!hole('licht', name)) registriereLicht({ name, beschreibung, werte: { fenster_himmel: werte.himmel_horizont, vignette: 0.42, kontrast: 1.1, sterne: 0, sonne_glanz: 0, ...werte } }); };
L('goldriss', 'Kampf-Nacht: tiefes Nachtblau, goldenes Streiflicht von hinten (der Himmel ist aufgerissen), dunkelblauer Nebel in der Tiefe, warmes Licht auf den Gesichtern.', {
  himmel_oben: '#030820', himmel_horizont: '#17407e', himmel_unten: '#0a1838', sonne_farbe: '#ffb648', sonne_staerke: 2.9, sonne_hoehe: 40, sonne_richtung: 160,
  hemi_himmel: '#7a9cf0', hemi_boden: '#3a2c50', hemi_staerke: 0.7, fuell_farbe: '#ffe6cc', fuell_staerke: 1.0, nebel_farbe: '#0b1c46', nebel_nah: 11, nebel_fern: 62,
  belichtung: 1.0, bloom_staerke: 0.42, bloom_schwelle: 0.88, saettigung: 1.22, waerme: -0.02, lampen: 0.35 });
L('rotalarm', 'Mitternacht-Alarm: fast schwarzer Himmel, blutroter Horizont, rotes Streiflicht (alle Zahlen werden rot).', {
  himmel_oben: '#08040f', himmel_horizont: '#7a1024', himmel_unten: '#1a0614', sonne_farbe: '#ff5a4a', sonne_staerke: 2.4, sonne_hoehe: 34, sonne_richtung: 155,
  hemi_himmel: '#6a62c8', hemi_boden: '#4a1830', hemi_staerke: 0.75, fuell_farbe: '#ffd9d0', fuell_staerke: 0.95, nebel_farbe: '#2a0818', nebel_nah: 12, nebel_fern: 70,
  belichtung: 1.02, bloom_staerke: 0.45, bloom_schwelle: 0.86, saettigung: 1.18, waerme: 0.02, lampen: 0.4 });
L('goldfriede', 'Nach dem Kampf: warmer, goldener Morgen, der Himmel wird hell, sanftes Gegenlicht.', {
  himmel_oben: '#3f6fc8', himmel_horizont: '#ffd08a', himmel_unten: '#c98a5a', sonne_farbe: '#ffdc9a', sonne_staerke: 2.5, sonne_hoehe: 24, sonne_richtung: 150,
  hemi_himmel: '#cfe2ff', hemi_boden: '#a07a5a', hemi_staerke: 1.0, fuell_farbe: '#ffe9cc', fuell_staerke: 1.15, nebel_farbe: '#e8b888', nebel_nah: 30, nebel_fern: 170,
  belichtung: 0.98, bloom_staerke: 0.36, bloom_schwelle: 0.9, saettigung: 1.16, waerme: 0.1, lampen: 0.2 });
