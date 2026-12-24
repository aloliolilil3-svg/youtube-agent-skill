// Film 081 Teil 2: Licht für dunkle Riesen (Fels, Moos) – Nacht und Abenddämmerung, in denen man den Riesen auch auf dem Handy sieht.
//   riesennacht      – blaue Nacht mit kräftigem Mondlicht von der Seite und hellem Himmelslicht
//   riesendaemmerung – lila Dämmerung, aber der Vordergrund bleibt hell
//   sturm_hell       – dramatisches Gewitterlicht, in dem Gesichter und Farben klar bleiben
//   abendrot_hell    – Sonnenuntergang mit hellem Vordergrund
//   goldene_stunde_hell – warmes Sonnenlicht ohne schwarze Schatten (Straße, unter Bussen und Bäumen)
import { registriereLicht, hole } from '../registry.js';
const neu = (e) => { if (!hole('licht', e.name)) registriereLicht(e); };
neu({
  name: 'riesennacht', aliase: ['giant_night'],
  beschreibung: 'Helle Mondnacht für dunkle Riesen: tiefblauer Sternenhimmel, kräftiges Mondlicht von der Seite – Fels, Moos und Gesichter bleiben auch auf dem Handy gut zu sehen.',
  werte: {
    himmel_oben: '#0a133c', himmel_horizont: '#35529f', himmel_unten: '#17224e',
    sonne_farbe: '#d6e2ff', sonne_staerke: 2.5, sonne_hoehe: 32, sonne_richtung: -48, sonne_glanz: 0,
    hemi_himmel: '#a9bcff', hemi_boden: '#46507e', hemi_staerke: 1.7,
    fuell_farbe: '#ffe2c4', fuell_staerke: 1.25,
    nebel_farbe: '#223672', nebel_nah: 26, nebel_fern: 150,
    belichtung: 1.14, bloom_staerke: 0.55, bloom_schwelle: 0.8,
    lampen: 0.8, sterne: 1, saettigung: 1.14, waerme: -0.05, vignette: 0.26,
    fenster_himmel: '#2c4080',
  },
});
neu({
  name: 'riesendaemmerung', aliase: ['giant_dusk'],
  beschreibung: 'Lila Dämmerung mit hellem Vordergrund: der Himmel wie „daemmerung“, aber Riesen, Bäume und Kinder bleiben klar zu sehen.',
  werte: {
    himmel_oben: '#43308a', himmel_horizont: '#e58ac0', himmel_unten: '#6a4f98',
    sonne_farbe: '#ffd2b0', sonne_staerke: 2.9, sonne_hoehe: 26, sonne_richtung: -42, sonne_glanz: 0,
    hemi_himmel: '#d9b8ff', hemi_boden: '#6a5a80', hemi_staerke: 1.75,
    fuell_farbe: '#ffd9e6', fuell_staerke: 1.15,
    nebel_farbe: '#8a62ae', nebel_nah: 30, nebel_fern: 170,
    belichtung: 1.08, bloom_staerke: 0.45, bloom_schwelle: 0.85,
    lampen: 0.8, sterne: 0.6, saettigung: 1.12, waerme: 0.02, vignette: 0.24,
    fenster_himmel: '#8a6ac0',
  },
});
neu({
  name: 'sturm_hell', aliase: ['bright_storm'],
  beschreibung: 'Gewitter, bei dem man alles sieht: blaugrauer Himmel und dunkle Wolken, aber Gesichter, Kleidung und Farben bleiben klar – für Kämpfe und Action (statt „sturm“).',
  werte: {
    himmel_oben: '#2b3862', himmel_horizont: '#7c90be', himmel_unten: '#465374',
    sonne_farbe: '#eef2ff', sonne_staerke: 2.5, sonne_hoehe: 40, sonne_richtung: -38, sonne_glanz: 0,
    hemi_himmel: '#c3d0f2', hemi_boden: '#4c5470', hemi_staerke: 1.5,
    fuell_farbe: '#ffe8d0', fuell_staerke: 1.0,
    nebel_farbe: '#64749c', nebel_nah: 22, nebel_fern: 130,
    belichtung: 1.05, bloom_staerke: 0.35, bloom_schwelle: 0.86,
    lampen: 0.6, saettigung: 1.08, waerme: -0.06, kontrast: 1.07, vignette: 0.26,
    fenster_himmel: '#a9b8dc',
  },
});
neu({
  name: 'abendrot_hell', aliase: ['bright_sunset'],
  beschreibung: 'Sonnenuntergang mit hellem Vordergrund: orange-rosa Himmel, warme Kante, aber Haut und Kleidung bleiben natürlich.',
  werte: {
    himmel_oben: '#5a5cae', himmel_horizont: '#ffab7c', himmel_unten: '#b8807c',
    sonne_farbe: '#ffc08a', sonne_staerke: 2.6, sonne_hoehe: 16, sonne_richtung: -45, sonne_glanz: 0.8,
    hemi_himmel: '#ffe0cc', hemi_boden: '#7a6070', hemi_staerke: 1.35,
    fuell_farbe: '#ffe6d6', fuell_staerke: 0.85,
    nebel_farbe: '#f0a98c', nebel_nah: 30, nebel_fern: 140,
    belichtung: 1.02, bloom_staerke: 0.4, bloom_schwelle: 0.84,
    lampen: 0.4, saettigung: 1.05, waerme: 0.12, vignette: 0.24, fenster_himmel: '#ffd4b0',
  },
});
neu({
  name: 'goldene_stunde_hell', aliase: ['bright_golden_hour'],
  beschreibung: 'Warmes Sonnenlicht wie „goldene_stunde“, aber ohne schwarze Schatten: Straße, Gesichter und alles unter einem Bus oder Baum bleibt hell – gut für das erste Bild.',
  werte: {
    himmel_oben: '#4f97ea', himmel_horizont: '#ffe2ae', himmel_unten: '#dccfb2',
    sonne_farbe: '#ffd9a6', sonne_staerke: 3.1, sonne_hoehe: 30, sonne_richtung: -28, sonne_glanz: 0.5,
    hemi_himmel: '#fff4e0', hemi_boden: '#a99a7c', hemi_staerke: 1.75,
    fuell_farbe: '#fff0dd', fuell_staerke: 1.0,
    nebel_farbe: '#f5dfba', nebel_nah: 40, nebel_fern: 180,
    belichtung: 1.04, bloom_staerke: 0.3, bloom_schwelle: 0.88,
    saettigung: 1.16, waerme: 0.12, kontrast: 1.03, vignette: 0.2, fenster_himmel: '#fff4d8',
  },
});
