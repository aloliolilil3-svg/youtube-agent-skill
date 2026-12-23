// Lichtstimmungen für Film 076 „I Challenged the Moon …“ (auch sonst nutzbar):
//   vollmondnacht – helle Mondnacht ohne Mondscheibe am Himmel: dunkle Haut, Farben und Gesichter bleiben gut zu sehen; das
//                   Licht kommt gefühlt von einer Himmelsfigur (Körper „himmelswuerfel“)
//   silbertag     – die Welt ist angehalten: hell, kühl, blass, Sterne am Tag (Garten, Gesichter)
//   silberstadt   – wie silbertag, aber fast ohne Farben – für das Stadt-Luftbild, dessen Dächer sonst bunt bleiben
//   silberflug    – silbertag hoch in der Luft: dunklerer Himmel, damit sich der silberne Mond abhebt

import { registriereLicht, hole } from '../registry.js';

const SILBER = {
  himmel_oben: '#8fa3c4', himmel_horizont: '#eef3fb', himmel_unten: '#c9d2df',
  sonne_farbe: '#ffffff', sonne_staerke: 2.4, sonne_hoehe: 48, sonne_richtung: -25, sonne_glanz: 0,
  hemi_himmel: '#eef4ff', hemi_boden: '#8d96a5', hemi_staerke: 1.0,
  fuell_farbe: '#f3f6ff', fuell_staerke: 0.5,
  nebel_farbe: '#c9d5e6', nebel_nah: 70, nebel_fern: 420,
  belichtung: 0.92, bloom_staerke: 0.45, bloom_schwelle: 0.86,
  lampen: 0.2, sterne: 0.8, saettigung: 0.62, waerme: -0.12, kontrast: 1.05, vignette: 0.26,
  fenster_himmel: '#dfe8f6',
};

const neu = (e) => { if (!hole('licht', e.name)) registriereLicht(e); };

neu({
  name: 'vollmondnacht', aliase: ['mondhell', 'full_moon_night'],
  beschreibung: 'Helle Vollmondnacht ohne Mondscheibe am Himmel: tiefblau mit vielen Sternen, aber Gesichter (auch dunkle Haut) und Farben bleiben klar – für Mondfiguren und alle Nacht-Szenen mit viel Handlung.',
  werte: {
    himmel_oben: '#0a1238', himmel_horizont: '#3a55a8', himmel_unten: '#18204a',
    sonne_farbe: '#cfdcff', sonne_staerke: 1.9, sonne_hoehe: 38, sonne_richtung: -25, sonne_glanz: 0,
    hemi_himmel: '#8fa6ff', hemi_boden: '#2a3054', hemi_staerke: 1.0,
    fuell_farbe: '#ffe6cf', fuell_staerke: 1.0,
    nebel_farbe: '#1c2a63', nebel_nah: 22, nebel_fern: 120,
    belichtung: 1.15, bloom_staerke: 0.6, bloom_schwelle: 0.72,
    lampen: 0.8, sterne: 1, saettigung: 1.12, waerme: -0.06, vignette: 0.32,
    fenster_himmel: '#24346e',
  },
});
neu({
  name: 'silbertag', aliase: ['stille_welt', 'silver_day'],
  beschreibung: 'Die Welt steht still: heller, kühler, blasser Tag mit Sternen – für angehaltene Zeit im Garten oder auf der Straße (Kleidung der Hauptfiguren etwas kräftiger wählen, dann bleiben sie die einzigen Farbtupfer).',
  werte: { ...SILBER },
});
neu({
  name: 'silberstadt', aliase: ['silberne_stadt', 'silver_city'],
  beschreibung: 'Wie „silbertag“, aber fast ohne Farben – für das Luftbild der angehaltenen Stadt.',
  werte: { ...SILBER, hemi_staerke: 1.4, belichtung: 1.25, saettigung: 0.12, waerme: -0.35 },
});
neu({
  name: 'silberflug', aliase: ['silver_flight'],
  beschreibung: 'Wie „silbertag“, aber hoch in der Luft mit dunklerem Himmel und Sternen – eine helle Himmelsfigur hebt sich gut ab.',
  werte: {
    ...SILBER, himmel_oben: '#3f5a94', himmel_horizont: '#b9c9e6', himmel_unten: '#aab6cc',
    sonne_staerke: 1.9, sonne_hoehe: 42, sonne_richtung: 35, hemi_himmel: '#dfe8ff', hemi_staerke: 0.8,
    nebel_farbe: '#aebdd8', nebel_nah: 60, nebel_fern: 260, belichtung: 0.9, bloom_staerke: 0.35, bloom_schwelle: 0.9,
    sterne: 1, saettigung: 0.5, waerme: -0.2, kontrast: 1.08,
  },
});
