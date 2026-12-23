// Lichtstimmungen für Gruselgeschichten (Film 095, überall nutzbar), nach dem Wunsch des Besitzers (Beispielvideos vom 23.12.2026): satte,
// dunkle Farben, helles Streiflicht von hinten, aber immer gut sichtbare Gesichter.
import { registriereLicht, hole } from '../registry.js';
const L = (name, beschreibung, werte) => { if (!hole('licht', name)) registriereLicht({ name, beschreibung, werte: { fenster_himmel: werte.himmel_horizont, vignette: 0.4, kontrast: 1.08, sterne: 0, sonne_glanz: 0, ...werte } }); };
L('gruselnacht', 'Grusel-Nacht: tiefvioletter Himmel mit Magenta am Horizont, Mondlicht als Streiflicht von hinten, violetter Nebel, leuchtende Fenster – KEINE Sterne.', {
  himmel_oben: '#150a33', himmel_horizont: '#9a2f7c', himmel_unten: '#2a1040', sonne_farbe: '#d9c4ff', sonne_staerke: 2.6, sonne_hoehe: 36, sonne_richtung: 152,
  hemi_himmel: '#a99aff', hemi_boden: '#6a2f66', hemi_staerke: 1.0, fuell_farbe: '#ffd6ea', fuell_staerke: 1.35, nebel_farbe: '#3f1a5c', nebel_nah: 13, nebel_fern: 68,
  belichtung: 1.04, bloom_staerke: 0.5, bloom_schwelle: 0.84, saettigung: 1.2, waerme: -0.04, lampen: 1.15 });
L('gruselabend', 'Unheimlicher Abend: glühend oranger Horizont unter violettem Himmel, lange Schatten, erste Lichter in den Fenstern.', {
  himmel_oben: '#3b1f72', himmel_horizont: '#ff8a4e', himmel_unten: '#6a2f5a', sonne_farbe: '#ffb27a', sonne_staerke: 2.7, sonne_hoehe: 20, sonne_richtung: 138,
  hemi_himmel: '#cbb2ff', hemi_boden: '#8a5a58', hemi_staerke: 1.15, fuell_farbe: '#ffe0c8', fuell_staerke: 1.3, nebel_farbe: '#8a4a72', nebel_nah: 18, nebel_fern: 90,
  belichtung: 1.0, bloom_staerke: 0.42, bloom_schwelle: 0.86, saettigung: 1.18, waerme: 0.12, lampen: 0.8 });
L('schreckdunkel', 'Fast ganz dunkel: nur die Gesichter vorn bekommen kaltes Licht (Lampen aus, etwas steht im Dunkeln).', {
  himmel_oben: '#05040c', himmel_horizont: '#1a1030', himmel_unten: '#07050f', sonne_farbe: '#9db4ff', sonne_staerke: 0.55, sonne_hoehe: 40, sonne_richtung: 150,
  hemi_himmel: '#5a62b0', hemi_boden: '#20183a', hemi_staerke: 0.55, fuell_farbe: '#c9d6ff', fuell_staerke: 1.0, nebel_farbe: '#090714', nebel_nah: 6, nebel_fern: 26,
  belichtung: 1.05, bloom_staerke: 0.5, bloom_schwelle: 0.8, saettigung: 1.0, waerme: -0.22, lampen: 0, vignette: 0.6 });
L('sternennacht', 'Die ersten Sterne: tiefblaue klare Nacht voller Sterne, sanftes warmes Licht auf den Gesichtern (Aufatmen nach dem Grusel).', {
  himmel_oben: '#071033', himmel_horizont: '#2c4f9a', himmel_unten: '#0d1738', sonne_farbe: '#bcd0ff', sonne_staerke: 2.0, sonne_hoehe: 44, sonne_richtung: 150,
  hemi_himmel: '#8fa8ff', hemi_boden: '#3a3f6a', hemi_staerke: 1.0, fuell_farbe: '#ffe2c4', fuell_staerke: 1.35, nebel_farbe: '#182a5c', nebel_nah: 20, nebel_fern: 110,
  belichtung: 1.06, bloom_staerke: 0.55, bloom_schwelle: 0.8, saettigung: 1.14, waerme: 0.0, lampen: 1.1, sterne: 1.6 });
L('mantellicht', 'Warmes Laternenlicht mitten in der Nacht: der Blick in den Mantel des Pfeifers (geborgen, golden), hinten violette Nacht.', {
  himmel_oben: '#1a0c38', himmel_horizont: '#7a2f74', himmel_unten: '#2a1040', sonne_farbe: '#ffd9a0', sonne_staerke: 2.0, sonne_hoehe: 40, sonne_richtung: 25,
  hemi_himmel: '#ffd0a8', hemi_boden: '#7a4a5a', hemi_staerke: 1.0, fuell_farbe: '#ffdcae', fuell_staerke: 1.1, nebel_farbe: '#3a1a50', nebel_nah: 14, nebel_fern: 60,
  belichtung: 1.0, bloom_staerke: 0.42, bloom_schwelle: 0.86, saettigung: 1.16, waerme: 0.12, lampen: 1.1 });
