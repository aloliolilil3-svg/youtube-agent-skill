// Welt: Renderer (ACES, weiche Schatten), Himmel mit Verlauf/Sonne/Sternen, Nebel, Licht-
// stimmungen (registriert, mischbar), Nachbearbeitung (MSAA, Bloom, Farbe/Vignette, Übergänge).

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { CopyShader } from 'three/addons/shaders/CopyShader.js';
import { registriereLicht, registriereUebergang, hole } from './registry.js';
import { hex, mische as mischeFarbe } from './farben.js';
import { EASING, clamp } from './zeit.js';

// ---------------------------------------------------------------- Lichtstimmungen
/** Alle Werte einer Lichtstimmung mit Standard (Goldene Stunde). Farben als "#rrggbb". */
export const STIMMUNG_STANDARD = {
  himmel_oben: '#4f8fe0', himmel_horizont: '#ffd99a', himmel_unten: '#d9c7a4',
  sonne_farbe: '#ffc98a', sonne_staerke: 2.9, sonne_hoehe: 20, sonne_richtung: -40, sonne_glanz: 0.7,
  hemi_himmel: '#fff1d6', hemi_boden: '#6c7a4c', hemi_staerke: 1.0,
  fuell_farbe: '#ffe7cc', fuell_staerke: 0.45,
  nebel_farbe: '#f3d5a2', nebel_nah: 35, nebel_fern: 160,
  belichtung: 1.0, bloom_staerke: 0.38, bloom_radius: 0.55, bloom_schwelle: 0.82,
  lampen: 0, sterne: 0, fenster_himmel: '#fff4d8',
  saettigung: 1.18, waerme: 0.22, kontrast: 1.05, vignette: 0.28,
  kante_farbe: '#ffffff', kante_staerke: 0, kante2_farbe: '#ffffff', kante2_staerke: 0, // farbige Randlichter von hinten (links / rechts), 0 = aus
};

const licht = (name, beschreibung, werte, aliase) => registriereLicht({ name, beschreibung, werte, aliase });
licht('goldene_stunde', 'Warmes, tiefes Sonnenlicht, lange weiche Schatten, cremiger Himmel (Standard-Look).', {}, ['golden_hour', 'golden']);
licht('tag', 'Heller Mittag: blauer Himmel, weißes Licht, kräftige Farben.', {
  himmel_oben: '#3f86e0', himmel_horizont: '#bfe2f7', himmel_unten: '#c9d3c0', sonne_farbe: '#fff4e0', sonne_staerke: 3.1, sonne_hoehe: 52, sonne_richtung: -30, sonne_glanz: 0.35,
  hemi_himmel: '#e9f3ff', hemi_boden: '#71844f', hemi_staerke: 1.15, fuell_farbe: '#ffffff', fuell_staerke: 0.4, nebel_farbe: '#cfe6f6', nebel_nah: 45, nebel_fern: 200,
  bloom_staerke: 0.22, bloom_schwelle: 0.9, waerme: 0.04, saettigung: 1.12, vignette: 0.2, fenster_himmel: '#e3f2ff',
}, ['day', 'mittag']);
licht('morgen', 'Früher Morgen: weiches, kühl-warmes Licht, zarter Himmel.', {
  himmel_oben: '#86afe3', himmel_horizont: '#f7d9c2', himmel_unten: '#d6cbbb', sonne_farbe: '#ffdcb8', sonne_staerke: 2.3, sonne_hoehe: 14, sonne_richtung: 35, sonne_glanz: 0.6,
  hemi_himmel: '#f2eefc', hemi_boden: '#6f7a60', hemi_staerke: 1.0, nebel_farbe: '#ecdcd0', nebel_nah: 25, nebel_fern: 130, waerme: 0.06, bloom_staerke: 0.35,
}, ['morning']);
licht('sonnenuntergang', 'Sonnenuntergang: orange-pinker Himmel, sehr tiefe rote Sonne.', {
  himmel_oben: '#4b4a8f', himmel_horizont: '#ff9466', himmel_unten: '#a86a6a', sonne_farbe: '#ff8a4a', sonne_staerke: 2.6, sonne_hoehe: 7, sonne_richtung: -55, sonne_glanz: 1.1,
  hemi_himmel: '#ffb995', hemi_boden: '#4a3a4f', hemi_staerke: 0.85, fuell_farbe: '#ffc2a0', fuell_staerke: 0.4, nebel_farbe: '#e9937e', nebel_nah: 25, nebel_fern: 120,
  bloom_staerke: 0.55, bloom_schwelle: 0.75, lampen: 0.45, waerme: 0.32, vignette: 0.32, fenster_himmel: '#ffc7a0',
}, ['sunset']);
licht('daemmerung', 'Blaue Stunde: lila-blauer Himmel, Lampen gehen an.', {
  himmel_oben: '#1f2b66', himmel_horizont: '#c9739a', himmel_unten: '#4a3e66', sonne_farbe: '#ff9c86', sonne_staerke: 0.9, sonne_hoehe: 3, sonne_richtung: -60, sonne_glanz: 0.8,
  hemi_himmel: '#8b8fd6', hemi_boden: '#2c2a40', hemi_staerke: 0.75, fuell_farbe: '#b9b6ff', fuell_staerke: 0.35, nebel_farbe: '#5f4f86', nebel_nah: 20, nebel_fern: 110,
  bloom_staerke: 0.65, bloom_schwelle: 0.7, lampen: 0.85, sterne: 0.25, waerme: -0.05, vignette: 0.35, fenster_himmel: '#8f7fd0',
}, ['dusk', 'blaue_stunde']);
licht('nacht', 'Nacht: dunkelblau, Mondlicht, Sterne, leuchtende Fenster und Laternen.', {
  himmel_oben: '#060a20', himmel_horizont: '#1e2b5c', himmel_unten: '#0d1022', sonne_farbe: '#a9bcff', sonne_staerke: 0.75, sonne_hoehe: 42, sonne_richtung: 30, sonne_glanz: 0.25,
  hemi_himmel: '#4655a0', hemi_boden: '#12131d', hemi_staerke: 0.55, fuell_farbe: '#8fa2ff', fuell_staerke: 0.35, nebel_farbe: '#0f1636', nebel_nah: 18, nebel_fern: 95,
  belichtung: 1.12, bloom_staerke: 0.75, bloom_schwelle: 0.62, lampen: 1, sterne: 1, saettigung: 1.0, waerme: -0.18, vignette: 0.42, fenster_himmel: '#1b2650',
}, ['night']);
licht('innen_gemuetlich', 'Gemütlich drinnen: warmes Lampenlicht, Sonne fällt durchs Fenster.', {
  himmel_oben: '#7fb0e6', himmel_horizont: '#ffe8bd', himmel_unten: '#e9d2a8', sonne_farbe: '#ffc98a', sonne_staerke: 2.4, sonne_hoehe: 24, sonne_richtung: -35,
  hemi_himmel: '#ffe9c9', hemi_boden: '#5a4636', hemi_staerke: 0.85, fuell_farbe: '#ffe1bd', fuell_staerke: 0.5, nebel_farbe: '#3a2a20', nebel_nah: 40, nebel_fern: 200,
  bloom_staerke: 0.45, bloom_schwelle: 0.8, lampen: 1, waerme: 0.3, vignette: 0.3, fenster_himmel: '#fff1cf',
}, ['cozy', 'innen']);
licht('innen_kalt', 'Kühl drinnen: bläuliches Licht (Büro, Krankenhaus, Regentag).', {
  himmel_oben: '#9db4cf', himmel_horizont: '#dfe8f2', himmel_unten: '#c3cbd3', sonne_farbe: '#e8f0ff', sonne_staerke: 1.4, sonne_hoehe: 40, sonne_richtung: -20, sonne_glanz: 0.2,
  hemi_himmel: '#dfe9ff', hemi_boden: '#3d4350', hemi_staerke: 1.05, fuell_farbe: '#e4edff', fuell_staerke: 0.45, nebel_farbe: '#2a3038', nebel_nah: 40, nebel_fern: 200,
  bloom_staerke: 0.25, bloom_schwelle: 0.88, lampen: 0.6, saettigung: 0.88, waerme: -0.3, vignette: 0.25, fenster_himmel: '#e9f1ff',
}, ['cold_interior']);
licht('innen_nacht', 'Drinnen nachts: Lampen an, draußen dunkel.', {
  himmel_oben: '#060a20', himmel_horizont: '#1e2b5c', himmel_unten: '#0d1022', sonne_farbe: '#a9bcff', sonne_staerke: 0.35, sonne_hoehe: 40, sonne_richtung: 20,
  hemi_himmel: '#7a6a9a', hemi_boden: '#20180f', hemi_staerke: 0.45, fuell_farbe: '#ffd2a0', fuell_staerke: 0.35, nebel_farbe: '#120d10', nebel_nah: 40, nebel_fern: 200,
  belichtung: 1.1, bloom_staerke: 0.6, bloom_schwelle: 0.7, lampen: 1.25, waerme: 0.25, vignette: 0.4, fenster_himmel: '#1b2650',
}, ['night_interior']);
licht('sturm', 'Sturm: grau-dunkler Himmel, flaches Licht, entsättigt.', {
  himmel_oben: '#2f3440', himmel_horizont: '#646b78', himmel_unten: '#3a3f48', sonne_farbe: '#cdd5e2', sonne_staerke: 0.7, sonne_hoehe: 45, sonne_richtung: -20, sonne_glanz: 0.05,
  hemi_himmel: '#9aa3b3', hemi_boden: '#2a2e35', hemi_staerke: 0.95, fuell_farbe: '#c9d2e0', fuell_staerke: 0.3, nebel_farbe: '#4c525d', nebel_nah: 12, nebel_fern: 70,
  bloom_staerke: 0.25, bloom_schwelle: 0.85, lampen: 0.6, saettigung: 0.72, waerme: -0.22, kontrast: 1.08, vignette: 0.38, fenster_himmel: '#8a93a3',
}, ['storm', 'gewitter']);

export function stimmungWerte(name) {
  const e = hole('licht', name) || hole('licht', 'goldene_stunde');
  // Neon-Look für alle Block-Geschichten: Lichter ohne eigene Randlichter bekommen sanfte rosa/blaue Kanten (Lebenstipps nicht)
  const kante = e.werte.kante_staerke === undefined && !String(e.name).startsWith('lebens') ? { kante_farbe: '#ff8ecb', kante_staerke: 2.4, kante2_farbe: '#6cb4ff', kante2_staerke: 2.8 } : {};
  return { ...STIMMUNG_STANDARD, ...kante, ...e.werte };
}
export function mischeStimmung(A, B, k) {
  if (k <= 0) return A;
  if (k >= 1) return B;
  const o = {};
  for (const key of Object.keys(STIMMUNG_STANDARD)) {
    const a = A[key], b = B[key];
    o[key] = typeof a === 'number' ? a + (b - a) * k : mischeFarbe(a, b, k);
  }
  return o;
}

// ---------------------------------------------------------------- Übergänge
const sanft = EASING.sanft;
registriereUebergang({ name: 'schnitt', aliase: ['cut', 'keiner'], beschreibung: 'Harter Schnitt (Standard).', standard_dauer: 0 });
registriereUebergang({
  name: 'weissblitz', aliase: ['white_flash', 'blitz'], beschreibung: 'Weißer Blitz genau auf dem Schnitt – für Überraschungen, Zeitsprünge, „Was wäre wenn …“.', standard_dauer: 0.4,
  overlay(r, d) {
    if (r < -0.07 || r > d) return null;
    const k = r < 0 ? sanft((r + 0.07) / 0.07) : 1 - EASING.raus(r / d);
    return { farbe: '#ffffff', staerke: k };
  },
});
registriereUebergang({
  name: 'schwarzblende', aliase: ['fade', 'fade_black', 'abblende'], beschreibung: 'Abblenden auf Schwarz und wieder auf – für „später“, Szenenwechsel, Ende.', standard_dauer: 0.7,
  overlay(r, d) {
    const h = d / 2;
    if (r < -h || r > h) return null;
    return { farbe: '#000000', staerke: r < 0 ? sanft((r + h) / h) : 1 - sanft(r / h) };
  },
});
registriereUebergang({
  name: 'weissblende', aliase: ['fade_white'], beschreibung: 'Weich über Weiß blenden – Traum, Erinnerung, Magie.', standard_dauer: 0.8,
  overlay(r, d) {
    const h = d / 2;
    if (r < -h || r > h) return null;
    return { farbe: '#fffaf0', staerke: r < 0 ? sanft((r + h) / h) : 1 - sanft(r / h) };
  },
});
registriereUebergang({
  name: 'ueberblendung', aliase: ['dissolve', 'crossfade'], beschreibung: 'Weiche Überblendung vom alten ins neue Bild.', standard_dauer: 0.5, ueberblenden: true,
  mischung(r, d) { const h = d / 2; if (r < -h || r > h) return 0; return 1 - sanft((r + h) / d); },
});

// ---------------------------------------------------------------- Himmel
const HIMMEL_VS = `varying vec3 vRichtung; void main(){ vRichtung = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }`;
const HIMMEL_FS = `
uniform vec3 oben; uniform vec3 horizont; uniform vec3 unten; uniform vec3 sonneRichtung; uniform vec3 sonneFarbe;
uniform float glanz; uniform float sterne; varying vec3 vRichtung;
float hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
void main(){
  vec3 d = normalize(vRichtung);
  float h = d.y;
  vec3 c = h > 0.0 ? mix(horizont, oben, pow(clamp(h, 0.0, 1.0), 0.55)) : mix(horizont, unten, pow(clamp(-h * 3.0, 0.0, 1.0), 0.6));
  float s = max(dot(d, normalize(sonneRichtung)), 0.0);
  c += sonneFarbe * (pow(s, 6.0) * 0.35 + pow(s, 64.0) * 0.8) * glanz;
  c += sonneFarbe * smoothstep(0.9993, 0.9997, s) * 4.0 * glanz;
  if (sterne > 0.0 && h > 0.0) {
    vec3 q = floor(d * 220.0);
    float r = hash(q);
    float st = step(0.9965, r) * smoothstep(0.0, 0.25, h);
    c += vec3(st * (1.2 + 2.0 * fract(r * 97.0))) * sterne;
  }
  gl_FragColor = vec4(c, 1.0);
}`;

// ---------------------------------------------------------------- Abschlusspass (Farbe, Vignette, Übergänge)
const FINAL = {
  uniforms: {
    tDiffuse: { value: null }, tBlend: { value: null }, blend: { value: 0 },
    overlayFarbe: { value: new THREE.Color(1, 1, 1) }, overlay: { value: 0 },
    saettigung: { value: 1.1 }, waerme: { value: 0.2 }, kontrast: { value: 1.04 }, vignette: { value: 0.28 }, aspekt: { value: 9 / 16 },
    manga: { value: 0 }, mangaInvers: { value: 0 },
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
uniform sampler2D tDiffuse; uniform sampler2D tBlend; uniform float blend; uniform vec3 overlayFarbe; uniform float overlay;
uniform float saettigung; uniform float waerme; uniform float kontrast; uniform float vignette; uniform float aspekt; uniform float manga; uniform float mangaInvers; varying vec2 vUv;
vec3 grade(vec3 c){
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(l), c, saettigung);
  c *= vec3(1.0 + 0.07 * waerme, 1.0 + 0.012 * waerme, 1.0 - 0.08 * waerme);
  c = (c - 0.5) * kontrast + 0.5;
  vec2 d = (vUv - 0.5) * vec2(aspekt * 1.6, 1.0);
  float v = 1.0 - smoothstep(0.32, 0.95, length(d) * 1.2);
  return c * mix(1.0, v, vignette);
}
float hell(vec2 u){ return dot(texture2D(tDiffuse, u).rgb, vec3(0.3, 0.59, 0.11)); }
// Schwarz-Weiß-Comicbild (Effekt „manga“): Tuschelinien an den Kanten, Schwarz, Rasterpunkte und Papierweiß
vec3 comic(vec2 u, float inv){
  vec2 p = vec2(1.0 / 1080.0, 1.0 / 1920.0) * 2.2;
  float dx = hell(u + vec2(p.x, 0.0)) - hell(u - vec2(p.x, 0.0)), dy = hell(u + vec2(0.0, p.y)) - hell(u - vec2(0.0, p.y));
  float linie = smoothstep(0.07, 0.17, length(vec2(dx, dy))), l = hell(u);
  vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * (u * vec2(aspekt, 1.0)) * 150.0;
  float radius = mix(0.66, 0.12, smoothstep(0.14, 0.46, l)), punkt = smoothstep(radius - 0.06, radius + 0.06, length(fract(q) - 0.5));
  float ton = l < 0.12 ? 0.0 : (l > 0.46 ? 1.0 : punkt);
  float w = ton * (1.0 - linie);
  return vec3(mix(w, 1.0 - w, inv)) * vec3(1.0, 0.985, 0.965);
}
void main(){
  vec3 c = grade(texture2D(tDiffuse, vUv).rgb);
  if (manga > 0.0) c = mix(c, comic(vUv, mangaInvers), manga);
  if (blend > 0.0) c = mix(c, texture2D(tBlend, vUv).rgb, blend);
  c = mix(c, overlayFarbe, overlay);
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}`,
};

// ---------------------------------------------------------------- Welt
export class Welt {
  constructor({ breite = 1080, hoehe = 1920, msaa = 4, schatten = 2048, canvas = null, tonemapping = 'aces' } = {}) {
    this.breite = breite; this.hoehe = hoehe;
    const r = new THREE.WebGLRenderer({ canvas: canvas || undefined, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    r.setPixelRatio(1); r.setSize(breite, hoehe, false);
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = { aces: THREE.ACESFilmicToneMapping, neutral: THREE.NeutralToneMapping, agx: THREE.AgXToneMapping }[tonemapping] || THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer = r;
    this.canvas = r.domElement;

    const s = new THREE.Scene();
    this.szene = s;
    s.fog = new THREE.Fog(0xf3d5a2, 35, 160);
    this.kamera = new THREE.PerspectiveCamera(40, breite / hoehe, 0.05, 900);

    this.himmelUniforms = {
      oben: { value: new THREE.Color() }, horizont: { value: new THREE.Color() }, unten: { value: new THREE.Color() },
      sonneRichtung: { value: new THREE.Vector3(0, 1, 0) }, sonneFarbe: { value: new THREE.Color() }, glanz: { value: 0.6 }, sterne: { value: 0 },
    };
    const himmel = new THREE.Mesh(new THREE.SphereGeometry(600, 48, 24), new THREE.ShaderMaterial({ uniforms: this.himmelUniforms, vertexShader: HIMMEL_VS, fragmentShader: HIMMEL_FS, side: THREE.BackSide, depthWrite: false, fog: false }));
    himmel.frustumCulled = false; himmel.renderOrder = -10;
    this.himmel = himmel; s.add(himmel);

    this.hemi = new THREE.HemisphereLight(0xffffff, 0x666655, 1); s.add(this.hemi);
    const sonne = new THREE.DirectionalLight(0xffffff, 3);
    sonne.castShadow = true;
    sonne.shadow.mapSize.set(schatten, schatten);
    sonne.shadow.bias = -0.0005; sonne.shadow.normalBias = 0.025; sonne.shadow.radius = 3;
    Object.assign(sonne.shadow.camera, { near: 1, far: 140, left: -14, right: 14, top: 14, bottom: -14 });
    s.add(sonne); s.add(sonne.target);
    this.sonne = sonne;
    this.fuell = new THREE.DirectionalLight(0xffffff, 0.4); s.add(this.fuell); s.add(this.fuell.target);
    this.kanten = [0, 1].map(() => { const l = new THREE.DirectionalLight(0xffffff, 0); l.visible = false; s.add(l); s.add(l.target); return l; });

    const rt = new THREE.WebGLRenderTarget(breite, hoehe, { type: THREE.HalfFloatType, samples: msaa });
    const c = new EffectComposer(r, rt);
    c.setPixelRatio(1); c.setSize(breite, hoehe);
    this.renderPass = new RenderPass(s, this.kamera);
    c.addPass(this.renderPass);
    this.bokeh = null;
    this.bloom = new UnrealBloomPass(new THREE.Vector2(breite, hoehe), 0.38, 0.55, 0.82);
    c.addPass(this.bloom);
    c.addPass(new OutputPass());
    this.finalPass = new ShaderPass(FINAL);
    this.finalPass.uniforms.aspekt.value = breite / hoehe;
    c.addPass(this.finalPass);
    this.composer = c;

    this.blendZiel = null;
    this.kopie = null;
    this.lampen = [];
    this.stimmung = stimmungWerte('goldene_stunde');
    this._sonneRichtung = new THREE.Vector3();
  }

  /** Tiefenschärfe einschalten (kostet Zeit; nur wenn ein Drehbuch sie benutzt). */
  aktiviereUnschaerfe() {
    if (this.bokeh) return;
    this.bokeh = new BokehPass(this.szene, this.kamera, { focus: 5, aperture: 0.002, maxblur: 0.008 });
    this.bokeh.enabled = false;
    this.composer.insertPass(this.bokeh, 1);
  }

  /** Lichtstimmung anwenden. lampen: [{licht, basis}] und leuchtend: [{material, tag, nacht}] des aktiven Orts. */
  setzeStimmung(w, ort = {}) {
    this.stimmung = w;
    const U = this.himmelUniforms;
    U.oben.value.set(hex(w.himmel_oben)); U.horizont.value.set(hex(w.himmel_horizont)); U.unten.value.set(hex(w.himmel_unten));
    U.sonneFarbe.value.set(hex(w.sonne_farbe)); U.glanz.value = w.sonne_glanz; U.sterne.value = w.sterne;
    const h = (w.sonne_hoehe * Math.PI) / 180, a = (w.sonne_richtung * Math.PI) / 180;
    this._sonneRichtung.set(Math.sin(a) * Math.cos(h), Math.sin(h), Math.cos(a) * Math.cos(h)).normalize();
    U.sonneRichtung.value.copy(this._sonneRichtung);
    this.sonne.color.set(hex(w.sonne_farbe)); this.sonne.intensity = w.sonne_staerke;
    this.hemi.color.set(hex(w.hemi_himmel)); this.hemi.groundColor.set(hex(w.hemi_boden)); this.hemi.intensity = w.hemi_staerke;
    this.fuell.color.set(hex(w.fuell_farbe)); this.fuell.intensity = w.fuell_staerke;
    this.kanten.forEach((l, i) => { const st = (i ? w.kante2_staerke : w.kante_staerke) || 0; l.visible = st > 0.001; l.intensity = st; l.color.set(hex((i ? w.kante2_farbe : w.kante_farbe) || '#ffffff')); });
    this.szene.fog.color.set(hex(w.nebel_farbe)); this.szene.fog.near = w.nebel_nah; this.szene.fog.far = w.nebel_fern;
    this.renderer.toneMappingExposure = w.belichtung;
    this.bloom.strength = w.bloom_staerke; this.bloom.radius = w.bloom_radius; this.bloom.threshold = w.bloom_schwelle;
    const F = this.finalPass.uniforms;
    F.saettigung.value = w.saettigung; F.waerme.value = w.waerme; F.kontrast.value = w.kontrast; F.vignette.value = w.vignette;
    for (const l of ort.lampen || []) l.licht.intensity = l.basis * w.lampen * (l.flackern ? l.flackern() : 1);
    for (const l of ort.leuchtend || []) l.material.emissiveIntensity = l.tag + (l.nacht - l.tag) * clamp(w.lampen);
    for (const f of ort.fenster || []) f.material.color.set(hex(w.fenster_himmel)).multiplyScalar(f.staerke ?? 1);
  }

  /** Sonne + Schattenausschnitt um einen Punkt (gerastert gegen Flimmern). */
  setzeSchatten(mitte, radius = 14) {
    const s = this.sonne;
    const texel = (2 * radius) / s.shadow.mapSize.x;
    const mx = Math.round(mitte.x / texel) * texel, mz = Math.round(mitte.z / texel) * texel, my = Math.round((mitte.y || 0) / texel) * texel;
    s.target.position.set(mx, my, mz);
    s.position.set(mx, my, mz).addScaledVector(this._sonneRichtung, 60);
    const c = s.shadow.camera;
    if (c.right !== radius) { c.left = -radius; c.right = radius; c.top = radius; c.bottom = -radius; c.far = 160; c.updateProjectionMatrix(); }
    s.target.updateMatrixWorld();
  }

  /** Fülllicht kommt aus Richtung der Kamera (leicht von oben). */
  setzeFuell(kamPos, ziel) {
    this.fuell.position.copy(kamPos).add(new THREE.Vector3(0, 2.5, 0));
    this.fuell.target.position.copy(ziel);
    this.fuell.target.updateMatrixWorld();
    // Randlichter: immer hinter der Figur, links und rechts aus Sicht der Kamera
    const v = new THREE.Vector3().subVectors(ziel, kamPos); v.y = 0; if (v.lengthSq() < 1e-6) v.set(0, 0, -1); v.normalize();
    this.kanten.forEach((l, i) => { const s = i ? 1 : -1; l.position.copy(ziel).addScaledVector(v, 8); l.position.x += -v.z * s * 9; l.position.z += v.x * s * 9; l.position.y += i ? 1.6 : 2.4; l.target.position.copy(ziel); l.target.updateMatrixWorld(); });
  }

  setzeOverlay(farbe, staerke) {
    const F = this.finalPass.uniforms;
    F.overlay.value = staerke || 0;
    if (farbe) F.overlayFarbe.value.set(hex(farbe)).convertLinearToSRGB();
  }

  render() { this.composer.render(); }

  /** Aktuelles Bild in die Überblend-Textur kopieren (für „ueberblendung“). */
  merkeBildFuerBlende() {
    if (!this.blendZiel) {
      this.blendZiel = new THREE.WebGLRenderTarget(this.breite, this.hoehe, { type: THREE.UnsignedByteType });
      this.kopie = new FullScreenQuad(new THREE.ShaderMaterial(CopyShader));
    }
    // EffectComposer setzt renderToScreen jedes Mal selbst (nur der letzte Pass, wenn
    // composer.renderToScreen) – deshalb den Composer umstellen: das fertige Bild landet dann
    // in readBuffer (nach dem letzten Tausch) statt auf dem Bildschirm.
    this.composer.renderToScreen = false;
    this.composer.render();
    this.composer.renderToScreen = true;
    this.kopie.material.uniforms.tDiffuse.value = this.composer.readBuffer.texture;
    this.renderer.setRenderTarget(this.blendZiel);
    this.kopie.render(this.renderer);
    this.renderer.setRenderTarget(null);
    this.finalPass.uniforms.tBlend.value = this.blendZiel.texture;
  }
}
