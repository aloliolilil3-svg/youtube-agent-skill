// Kampf-Look für alle Block-Filme (Wunsch des Besitzers, 26.12.2026: „bei jeder Blockanimation die Qualität wie bei den Battles“):
// leuchtrand = farbiger Neonrand um die ganze Silhouette eines Requisits (Riesentier, Gegner, wichtiges Ding), leicht pulsierend. Nur der Umriss leuchtet, nie Linien im Inneren.
// Dazu die Lichter kampftag, kampfabend, kampfnacht, kampfboss, kampfgold: satter Himmel, dunkler Rand, farbige Leuchtkanten, Gesichter klar.
import { registriereEffekt, registriereLicht, hole } from '../registry.js';

const G = { fenster_himmel: '#2a1a50', sonne_glanz: 0, lampen: 1, sonne_richtung: 32, sonne_hoehe: 46, nebel_nah: 30, nebel_fern: 115, bloom_radius: 0.5, bloom_schwelle: 1.15 };
const licht = (name, beschreibung, werte) => { if (!hole('licht', name)) registriereLicht({ name, beschreibung, werte: { ...G, ...werte } }); };
licht('kampftag', 'Kampf-Look bei Tag: kräftig blauer Himmel mit violett-pinkem Horizont, warmes Licht, helle Leuchtkanten (Anfang, Alltag, Humor).', { himmel_oben: '#1636c8', himmel_horizont: '#c46af0', himmel_unten: '#7a4ac0', sonne_farbe: '#ffe8c4', sonne_staerke: 2.0, fuell_farbe: '#ffe0d0', fuell_staerke: 0.7, hemi_himmel: '#a8b4ff', hemi_boden: '#9a5a90', hemi_staerke: 0.65, nebel_farbe: '#8a6ae0', bloom_staerke: 0.5, belichtung: 0.92, saettigung: 1.2, waerme: 0.03, kontrast: 1.12, vignette: 0.42, kante_farbe: '#ffb05a', kante_staerke: 4.5, kante2_farbe: '#4ad0ff', kante2_staerke: 5, sterne: 0.2 });
licht('kampfabend', 'Kampf-Look am Abend: lila-pinker Himmel, Gold auf den Gesichtern, pinke und blaue Leuchtkanten (Spannung steigt).', { himmel_oben: '#2c1a86', himmel_horizont: '#c0489a', himmel_unten: '#8a3a78', sonne_farbe: '#ffdcb0', sonne_staerke: 1.9, fuell_farbe: '#ffd8c4', fuell_staerke: 0.75, hemi_himmel: '#9a86e8', hemi_boden: '#8a3a70', hemi_staerke: 0.6, nebel_farbe: '#8a3a88', bloom_staerke: 0.6, belichtung: 0.95, saettigung: 1.18, waerme: 0.05, kontrast: 1.13, vignette: 0.46, kante_farbe: '#ff4fb4', kante_staerke: 5.5, kante2_farbe: '#40aaff', kante2_staerke: 6, sterne: 0.5 });
licht('kampfnacht', 'Kampf-Look bei Nacht: tiefblau mit eisblauen Leuchtkanten und Sternen; Gesichter bleiben klar (Geheimnis, Stille, Gefahr).', { himmel_oben: '#070b2e', himmel_horizont: '#2446a8', himmel_unten: '#101c58', sonne_farbe: '#dce4ff', sonne_staerke: 1.5, fuell_farbe: '#ecebff', fuell_staerke: 0.9, hemi_himmel: '#6a86ea', hemi_boden: '#2a3470', hemi_staerke: 0.65, nebel_farbe: '#1a2e78', bloom_staerke: 0.72, saettigung: 1.18, waerme: -0.1, kontrast: 1.12, vignette: 0.48, kante_farbe: '#38e0ff', kante_staerke: 6, kante2_farbe: '#9a6cff', kante2_staerke: 6, sterne: 1 });
licht('kampfboss', 'Kampf-Look Endgegner: dunkles Violett, rote und blaue Leuchtkanten (Schreck, größter Moment).', { himmel_oben: '#0c0426', himmel_horizont: '#6a1868', himmel_unten: '#3a0c48', sonne_farbe: '#ffd8c8', sonne_staerke: 1.7, fuell_farbe: '#ffdcd4', fuell_staerke: 0.9, hemi_himmel: '#7a60d8', hemi_boden: '#6a1c54', hemi_staerke: 0.6, nebel_farbe: '#4a1258', bloom_staerke: 0.75, saettigung: 1.2, waerme: 0, kontrast: 1.15, vignette: 0.5, kante_farbe: '#ff2a50', kante_staerke: 7, kante2_farbe: '#3a9cff', kante2_staerke: 7, sterne: 0.8 });
licht('kampfgold', 'Kampf-Look Gold: dunkler Abendhimmel, goldenes Licht, blaue Gegenkante (Wendung, Sieg, Gefühl).', { himmel_oben: '#24165a', himmel_horizont: '#e07a3a', himmel_unten: '#8a4438', sonne_farbe: '#ffd890', sonne_staerke: 2.1, fuell_farbe: '#ffe2c0', fuell_staerke: 0.75, hemi_himmel: '#c8a0c0', hemi_boden: '#8a4a30', hemi_staerke: 0.6, nebel_farbe: '#9a4a48', bloom_staerke: 0.65, belichtung: 0.95, saettigung: 1.16, waerme: 0.14, kontrast: 1.12, vignette: 0.44, kante_farbe: '#ffb030', kante_staerke: 5.5, kante2_farbe: '#5a90ff', kante2_staerke: 5.5, sterne: 0.4 });

registriereEffekt({
  name: 'leuchtrand', aliase: ['neonrand', 'glow_outline'],
  beschreibung: 'Neonrand um die Silhouette eines Requisits (Riesentier, Gegner), leuchtet und pulsiert leicht; bleibt bis Szenenende.',
  standard_dauer: 0.3, welt: true, nachlauf: 999,
  parameter: {
    requisit: { ...({ typ: 'text', muster: '^[a-z][a-z0-9_]{0,23}$', muster_text: 'Requisit-ID wie im Drehbuch (z. B. "eiswagen1").', beschreibung: 'ID eines Requisits dieser Szene' }), pflicht: true },
    farbe: { typ: 'farbe', standard: '#ff4fb4', beschreibung: 'Farbe des Randes' },
    dicke: { typ: 'zahl', min: 0.01, max: 0.5, standard: 0.07, beschreibung: 'Dicke in Metern' },
    staerke: { typ: 'zahl', min: 0.2, max: 4, standard: 1.7, beschreibung: 'Leuchtkraft' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx, objekt = new THREE.Group(), farbe = new THREE.Color(o.farbe), hell = Math.min(o.staerke, 0.85 / Math.max(0.05, 0.21 * farbe.r + 0.72 * farbe.g + 0.07 * farbe.b)), U = { dicke: { value: 0 } }; let da = false;
    const m = new THREE.MeshBasicMaterial({ color: farbe.clone(), side: THREE.BackSide, fog: false, toneMapped: true });
    // Punkte entlang der Normalen hinausschieben (gleich dick in Metern); die Tiefe liegt weit hinter dem Tier, darum bleibt nur der Umriss sichtbar
    m.onBeforeCompile = (s) => { s.uniforms.dicke = U.dicke; s.vertexShader = 'uniform float dicke;\n' + s.vertexShader.replace('#include <project_vertex>', `vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
      vec3 rn = normalMatrix * normal; float rl = length(rn); if (rl > 0.0001) mvPosition.xyz += rn / rl * dicke;
      vec4 weit = projectionMatrix * vec4(mvPosition.xy, mvPosition.z - 5.0, 1.0); gl_Position = projectionMatrix * mvPosition; gl_Position.z = weit.z / weit.w * gl_Position.w;`); };
    return { objekt, update(l) {
      if (!da) { da = true; let g = objekt.parent; while (g && !(g.name || '').startsWith('szene:')) g = g.parent; const h = g?.getObjectByName(`requisit:${o.requisit}`); if (!h) throw new Error(`Effekt „leuchtrand“: Requisit „${o.requisit}“ gibt es in dieser Szene nicht.`);
        const L = []; h.traverse((x) => { if (x.isMesh && !x.isInstancedMesh && !x.isSkinnedMesh && x.geometry?.attributes?.normal && !x.userData.leuchtrand && !(x.material?.transparent) && x.material?.side !== THREE.BackSide) L.push(x); });
        for (const x of L) { const r = new THREE.Mesh(x.geometry, m); r.userData.leuchtrand = r.userData.keine_verdeckung = true; r.castShadow = r.receiveShadow = false; r.frustumCulled = false; x.add(r); } }
      const k = Math.min(1, l / 0.18); U.dicke.value = o.dicke * k * (1 + 0.18 * Math.sin(l * 7)); m.color.copy(farbe).multiplyScalar(hell * (1 + 0.15 * Math.sin(l * 7))); } };
  },
});
