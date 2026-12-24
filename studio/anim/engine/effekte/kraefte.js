// Superkraft-Effekte für Geschichten über Götter und besondere Fähigkeiten (überall nutzbar):
//   aura        – Kraft-Aura: helle Flammen-Hülle hinter der Figur, Funken steigen auf, Licht am Boden;
//                 mit „wachsen“ wird sie bis zum Ende immer größer
//   aufladen    – Energie sammeln: Lichtstreifen fliegen von allen Seiten ins Ziel, eine Kugel wächst und
//                 entlädt sich genau bei „bis“ in einem Blitz (danach passt „strahl“ oder „schockwelle“)
//   strahl      – Energie-Strahl von „an“ (z. B. einer Hand) zu „zu“ (Figur, Requisit, Spot, Punkt), folgt beiden
//   eis_zacken  – Zacken wachsen ringförmig oder als Reihe aus dem Boden (Eis, Kristall, Stein – je nach Farbe)
// Familienfreundlich: nur Licht, niemand wird verletzt. Alles ist eine reine Funktion der Zeit.

import { registriereEffekt } from '../registry.js';
import { tex, leuchtMat, leuchtWolke, klemm, glatt, feder } from './013_bausteine.js';

const PI = Math.PI;
const FARBE = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });

const ohneSchatten = (m) => { m.castShadow = false; m.receiveShadow = false; m.frustumCulled = false; m.userData.keine_verdeckung = true; return m; };

// ---------------------------------------------------------------- aura
const AURA_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
const AURA_FS = `
uniform vec3 aussen; uniform vec3 innen; uniform float zeit; uniform float kraft; uniform float versatz;
varying vec2 vUv;
float h(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float r(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
float fbm(vec2 p){ return 0.62 * r(p) + 0.38 * r(p * 2.13 + 9.7); }
void main(){
  float x = (vUv.x - 0.5) * 2.0, y = vUv.y;
  // Hülle: Körperbreite, über dem Kopf zu Zungen auslaufend
  float w = mix(0.60, 0.50, smoothstep(0.0, 0.55, y));
  w *= 1.0 - smoothstep(0.52, 1.0, y) * 0.98;
  float n = fbm(vec2(x * 2.6 + versatz, y * 2.7 - zeit * 2.1)) - 0.5;
  float m = fbm(vec2(x * 6.5 - versatz, y * 5.5 - zeit * 3.6)) - 0.5;
  float d = abs(x) - w - (n * 0.62 + m * 0.24) * (0.45 + 0.75 * y) + 0.55 * smoothstep(0.70, 0.99, y);   // oben immer spitz
  // drei klare Stufen wie gezeichnet, dazu ein weicher Schein
  float a1 = smoothstep(0.035, -0.02, d), a2 = smoothstep(-0.10, -0.15, d), a3 = smoothstep(-0.24, -0.29, d);
  float schein = smoothstep(0.38, -0.05, d) * 0.26;
  float unten = smoothstep(0.0, 0.07, y), oben = 1.0 - smoothstep(0.93, 1.0, y), rand = 1.0 - smoothstep(0.90, 1.0, abs(x));
  float maske = unten * oben * rand * kraft;
  vec3 c = mix(aussen * 0.92, mix(aussen, innen, 0.30), a2);
  c = mix(c, mix(aussen, innen, 0.66), a3);
  float a = max(schein, 0.74 * a1 + 0.10 * a2) * maske;
  gl_FragColor = vec4(c * a, a * 0.94);
}`;

registriereEffekt({
  name: 'aura', aliase: ['kraft_aura', 'power_aura', 'energie_aura', 'superkraft'],
  beschreibung: 'Kraft-Aura um eine Figur: helle Flammen-Hülle hinter dem Körper, Funken steigen auf, Lichtschein am Boden – auch bei Tageslicht gut zu sehen. "wachsen": 1.6 = wird bis zum Ende immer größer (Kraft steigt).',
  standard_dauer: 2, braucht_ort: true, nachlauf: 0.5,
  parameter: {
    farbe: FARBE('#ffb52e', 'Farbe der Flammen (Gold; Wasser "#3aa8ff", Wut "#ff4a3a", Natur "#5fd34a", Magie "#b06bff")'),
    farbe_innen: FARBE('#fff6cf', 'heller Kern'),
    staerke: { typ: 'zahl', min: 0.2, max: 6, standard: 1, beschreibung: 'Größe (1 = passt genau um die Figur)' },
    wachsen: { typ: 'zahl', min: 0.2, max: 4, standard: 1, beschreibung: 'Größe am Ende im Vergleich zum Anfang' },
    funken: { typ: 'ganzzahl', min: 0, max: 200, standard: 26, beschreibung: 'aufsteigende Funken' },
    licht: { typ: 'zahl', min: 0, max: 4, standard: 1, beschreibung: 'farbiges Licht auf Boden und Figur (0 = keins)' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const zg = Math.max(0.3, ctx.zielGroesse);
    const g = new THREE.Group();
    const mat = new THREE.ShaderMaterial({
      uniforms: { aussen: { value: new THREE.Color(o.farbe) }, innen: { value: new THREE.Color(o.farbe_innen) }, zeit: { value: 0 }, kraft: { value: 0 }, versatz: { value: ctx.zufall() * 20 } },
      vertexShader: AURA_VS, fragmentShader: AURA_FS, transparent: true, premultipliedAlpha: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
    });
    const flamme = ohneSchatten(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat)); flamme.renderOrder = 12; g.add(flamme);
    const boden = ohneSchatten(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'glanz'), o.farbe, 0))); boden.rotation.x = -PI / 2; g.add(boden);
    const z = Array.from({ length: o.funken }, () => ({ a: ctx.zufall() * 2 * PI, r: 0.35 + 0.4 * ctx.zufall(), t: 0.7 + 0.7 * ctx.zufall(), ph: ctx.zufall(), s: 0.5 + 0.8 * ctx.zufall(), d: ctx.zufall() * 6 }));
    const funken = o.funken > 0 ? leuchtWolke(ctx, o.funken, { farben: [o.farbe, o.farbe_innen, o.farbe], textur: 'funke', leuchten: 1.5 }, (i, l) => {
      const f = z[i], u = ((l / f.t + f.ph) % 1 + 1) % 1, k = g.userData.k || 0, gr = g.userData.gr || 1;
      const rr = f.r * zg * gr * (1 + 0.25 * Math.sin(l * 3 + f.d));
      return { x: Math.cos(f.a + l * 0.7) * rr, y: zg * (-0.95 + 2.7 * gr * u), z: Math.sin(f.a + l * 0.7) * rr, s: 0.2 * zg * f.s * Math.sin(PI * u) * k, dreh: f.d + l * 2 };
    }) : null;
    if (funken) g.add(funken.objekt);
    const licht = o.licht > 0 ? new THREE.PointLight(new THREE.Color(o.farbe), 0, 5 * zg + 2, 2) : null;
    if (licht) { licht.position.y = -0.2 * zg; g.add(licht); }
    const v = new THREE.Vector3(), p = new THREE.Vector3();
    return {
      objekt: g,
      update(l, info) {
        const D = info.dauer;
        const ein = Math.max(0, feder(l, 0.22, 2.4)), aus = 1 - glatt((l - D) / 0.4);
        const gr = o.staerke * (1 + (o.wachsen - 1) * glatt(l / Math.max(0.2, D)));
        const puls = 1 + 0.045 * Math.sin(l * 11) + 0.03 * Math.sin(l * 17.3);
        g.userData.k = Math.min(1, ein) * aus; g.userData.gr = gr;
        const breite = 2.35 * zg * gr * (0.55 + 0.45 * ein) * puls, hoehe = 3.35 * zg * gr * ein * (2 - puls) * (0.35 + 0.65 * aus);
        mat.uniforms.zeit.value = l; mat.uniforms.kraft.value = Math.min(1, ein * 1.4) * aus;
        // aufrecht, zur Kamera gedreht, hinter dem Körper
        g.updateMatrixWorld(true); g.getWorldPosition(p);
        v.copy(info.kamera.position).sub(p); v.y = 0; if (v.lengthSq() < 1e-6) v.set(0, 0, 1); v.normalize();
        flamme.rotation.y = Math.atan2(v.x, v.z);
        const fuss = -1.0 * zg;
        flamme.position.set(-v.x * 0.42 * zg, fuss + hoehe / 2 - 0.06 * zg, -v.z * 0.42 * zg);
        flamme.scale.set(breite, Math.max(1e-3, hoehe), 1);
        boden.position.y = fuss + 0.035; boden.scale.setScalar(3.4 * zg * gr * ein); boden.material.opacity = 0.4 * g.userData.k * puls;
        if (funken) funken.update(l, info);
        if (licht) licht.intensity = 1.5 * o.licht * zg * gr * g.userData.k * puls;
      },
    };
  },
});

/** Farbige Hülle einer Lichtkugel: am Rand kräftig, in der Mitte durchsichtig. */
function randMat(THREE, farbe) {
  return new THREE.ShaderMaterial({
    uniforms: { farbe: { value: new THREE.Color(farbe) }, zeit: { value: 0 } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 farbe; varying vec3 vN; varying vec3 vV; void main(){ float m = abs(dot(normalize(vN), normalize(vV))); float a = mix(0.92, 0.10, smoothstep(0.25, 0.95, m)); gl_FragColor = vec4(farbe * a, a); }',
    transparent: true, premultipliedAlpha: true, depthWrite: false, fog: false,
  });
}

// ---------------------------------------------------------------- aufladen
registriereEffekt({
  name: 'aufladen', aliase: ['energie_sammeln', 'kraft_sammeln', 'charge', 'charge_up'],
  beschreibung: 'Energie sammeln: Lichtstreifen fliegen immer schneller von allen Seiten ins Ziel (z. B. "an": "leo.hand_rechts"), eine Lichtkugel wächst und entlädt sich genau bei „bis“ in einem Blitz – direkt danach passt „strahl“ oder „schockwelle“.',
  standard_dauer: 1.5, braucht_ort: true, nachlauf: 0.45,
  parameter: {
    farbe: FARBE('#55c8ff', 'Farbe der Energie'),
    farbe_innen: FARBE('#ffffff', 'heller Kern'),
    radius: { typ: 'zahl', min: 0.3, max: 30, standard: 1.7, beschreibung: 'von so weit kommen die Streifen (m)' },
    kugel: { typ: 'zahl', min: 0, max: 10, standard: 0.32, beschreibung: 'Radius der Lichtkugel am Ende (m); 0 = keine Kugel' },
    anzahl: { typ: 'ganzzahl', min: 5, max: 300, standard: 60, beschreibung: 'Anzahl Lichtstreifen' },
    entladen: { typ: 'bool', standard: true, beschreibung: 'bei „bis“ ein Blitz mit Ring (false = die Kugel schrumpft still)' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const D0 = Math.max(0.2, ctx.dauer);
    const S = Array.from({ length: o.anzahl }, () => { const u = ctx.zufall() * 2 - 1, w = ctx.zufall() * 2 * PI, s = Math.sqrt(1 - u * u); return { x: Math.cos(w) * s, y: u, z: Math.sin(w) * s, ph: ctx.zufall(), r: 0.75 + 0.45 * ctx.zufall(), g: 0.6 + 0.7 * ctx.zufall() }; });
    const re = new THREE.Vector3(), ob = new THREE.Vector3(), P = new THREE.Vector3();
    const streifen = leuchtWolke(ctx, o.anzahl, { farben: [o.farbe, o.farbe, o.farbe_innen], textur: 'glanz', leuchten: 1.15 }, (i, l) => {
      const f = S[i];
      if (l < 0 || l > D0) return null;
      const lauf = 0.9 * l + (1.5 * l * l) / D0;                 // wird immer schneller
      const n = Math.floor(lauf + f.ph), u = lauf + f.ph - n;
      if (n === 0 && u < f.ph) return null;                      // erst starten, nicht mittendrin auftauchen
      const weg = Math.pow(1 - u, 1.35), dreh = (n * 2.4 + u * 1.2) * (i % 2 ? 1 : -1);
      const c = Math.cos(dreh), s = Math.sin(dreh), R = o.radius * f.r * weg;
      P.set((f.x * c - f.z * s) * R, f.y * R, (f.x * s + f.z * c) * R);
      const staerke = Math.sin(PI * Math.min(1, u * 1.15)) * (0.45 + 0.55 * glatt(l / D0));
      return { x: P.x, y: P.y, z: P.z, s: 0.075 * f.g * (0.6 + 0.4 * o.radius) * staerke, streck: 2.5 + 5 * u, dreh: Math.atan2(P.dot(ob), P.dot(re)) - PI / 2 };
    });
    g.add(streifen.objekt);
    const kern = ohneSchatten(new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3), new THREE.MeshBasicMaterial({ color: new THREE.Color(o.farbe_innen).multiplyScalar(1.5), transparent: true, opacity: 0.95, depthWrite: false, fog: false })));
    const huelle = ohneSchatten(new THREE.Mesh(kern.geometry, randMat(THREE, o.farbe))); huelle.renderOrder = 23; kern.renderOrder = 22;
    const hof = ohneSchatten(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'glanz'), o.farbe, 0))); hof.renderOrder = 21;
    const strahlen = ohneSchatten(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'strahlen'), o.farbe, 0))); strahlen.renderOrder = 21;
    const ring = ohneSchatten(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'ring'), new THREE.Color(o.farbe_innen).multiplyScalar(1.5), 0))); ring.renderOrder = 22;
    for (const m of [kern, huelle, hof, strahlen, ring]) g.add(m);
    const licht = new THREE.PointLight(new THREE.Color(o.farbe), 0, 4 + 3 * o.radius, 2); g.add(licht);
    const q = new THREE.Quaternion();
    return {
      objekt: g,
      update(l, info) {
        re.set(1, 0, 0).applyQuaternion(info.kamera.quaternion); ob.set(0, 1, 0).applyQuaternion(info.kamera.quaternion);
        g.getWorldQuaternion(q).invert(); q.multiply(info.kamera.quaternion);
        const u = klemm(l / D0), nach = l - D0;
        const zittern = 1 + 0.10 * Math.sin(l * 41) * u;
        const R = o.kugel * (0.12 + 0.88 * Math.pow(u, 1.6)) * zittern * klemm(l / 0.12) * (nach > 0 ? Math.max(0, 1 - nach / (o.entladen ? 0.08 : 0.35)) : 1);
        streifen.update(l, info);
        kern.visible = huelle.visible = R > 1e-3; kern.scale.setScalar(Math.max(1e-3, R * 0.6)); huelle.scale.setScalar(Math.max(1e-3, R * (1 + 0.05 * Math.sin(l * 29)))); huelle.material.uniforms.zeit.value = l;
        const blitz = nach > 0 && o.entladen ? Math.exp(-nach / 0.11) : 0;
        const gr = Math.max(o.kugel, 0.2);
        hof.quaternion.copy(q); hof.scale.setScalar(R * 5.4 + blitz * gr * 11); hof.material.opacity = Math.min(1, (nach > 0 ? 0 : 0.75 * klemm(l / 0.15)) + blitz);
        strahlen.quaternion.copy(q); strahlen.rotateZ(l * 1.4); strahlen.scale.setScalar(R * 6.5 + blitz * gr * 14); strahlen.material.opacity = 0.55 * u * (nach > 0 ? 0 : 1) + 0.9 * blitz;
        const ru = klemm(nach / 0.4);
        ring.visible = o.entladen && nach > 0 && ru < 1; ring.quaternion.copy(q); ring.scale.setScalar(gr * (2 + 13 * Math.sqrt(ru))); ring.material.opacity = 0.9 * (1 - ru);
        licht.intensity = 1.8 * u * klemm(R * 8) + 9 * blitz;
      },
    };
  },
});

// ---------------------------------------------------------------- strahl
registriereEffekt({
  name: 'strahl', aliase: ['energie_strahl', 'energiestrahl', 'power_beam', 'laser'],
  beschreibung: 'Energie-Strahl von „an“ (z. B. "leo.hand_rechts") zu „zu“ (Figur, "figur.teil", Requisit, Spot oder [x, y, z]) – schießt los, wabert, leuchtet beim Auftreffen und folgt beiden Enden. Niemand wird verletzt: für Schilde, Steine, Wolken, Türen.',
  standard_dauer: 1.2, braucht_ort: true, nachlauf: 0.35,
  parameter: {
    zu: { typ: 'ziel', pflicht: true, beschreibung: 'wo der Strahl hingeht: Figur, "figur.teil", Requisit, Spot oder [x, y, z]' },
    farbe: FARBE('#55c8ff', 'Farbe des Strahls'),
    farbe_innen: FARBE('#ffffff', 'heller Kern'),
    dicke: { typ: 'zahl', min: 0.02, max: 10, standard: 0.26, beschreibung: 'Dicke (m)' },
    tempo: { typ: 'zahl', min: 0.02, max: 5, standard: 0.16, beschreibung: 'Sekunden, bis er das Ziel erreicht' },
    auftreffen: { typ: 'bool', standard: true, beschreibung: 'Leuchten und Funken am Ziel' },
    funken: { typ: 'ganzzahl', min: 0, max: 200, standard: 36, beschreibung: 'Funken rund um den Strahl und am Ziel' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const achse = new THREE.Group(); g.add(achse);            // +Y zeigt vom Start zum Ziel
    const geo = new THREE.CylinderGeometry(1, 1, 1, 20, 24, true); geo.translate(0, 0.5, 0);
    const huelle = (farbe, hell, deckkraft, weich) => {
      const m = new THREE.ShaderMaterial({
        uniforms: { farbe: { value: new THREE.Color(farbe).multiplyScalar(hell) }, a: { value: deckkraft }, zeit: { value: 0 }, laenge: { value: 1 }, dicke: { value: 0.1 } },
        vertexShader: `uniform float zeit; uniform float laenge; uniform float dicke; varying float vRand; varying float vY;
          void main(){ float y = position.y * laenge; float ende = smoothstep(0.0, 1.6 * dicke, y);
            float w = dicke * (0.35 + 0.65 * ende) * (1.0 + 0.16 * sin(y * 7.0 / max(0.3, dicke * 3.0) - zeit * 38.0) + 0.09 * sin(y * 17.0 / max(0.3, dicke * 3.0) - zeit * 61.0));
            vec4 mv = modelViewMatrix * vec4(position.x * w, y, position.z * w, 1.0);
            vec3 n = normalize(normalMatrix * vec3(position.x, 0.0, position.z)); vRand = abs(dot(n, normalize(-mv.xyz))); vY = y;
            gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `uniform vec3 farbe; uniform float a; varying float vRand; varying float vY;
          void main(){ float k = a * ${weich ? 'pow(vRand, 1.5)' : 'smoothstep(0.05, 0.40, vRand)'}; gl_FragColor = vec4(farbe * k, k * 0.95); }`,
        transparent: true, premultipliedAlpha: true, depthWrite: false, side: THREE.FrontSide, fog: false,
      });
      const mesh = ohneSchatten(new THREE.Mesh(geo, m)); achse.add(mesh);
      return m;
    };
    const hell = '#' + new THREE.Color(o.farbe).lerp(new THREE.Color(o.farbe_innen), 0.3).getHexString();
    // dunkler Rand, satte Farbe, heller Kern – so bleibt der Strahl auch vor hellem Himmel klar zu sehen
    const aussen = huelle(o.farbe, 0.5, 0.78, false), mitte = huelle(o.farbe, 0.95, 0.96, false), kern = huelle(o.farbe_innen, 1.0, 1, false);
    achse.children[0].renderOrder = 20; achse.children[1].renderOrder = 21; achse.children[2].renderOrder = 22;
    const N = o.funken;
    const S = Array.from({ length: N }, () => ({ ph: ctx.zufall(), a: ctx.zufall() * 2 * PI, r: 0.7 + 0.9 * ctx.zufall(), g: 0.5 + ctx.zufall(), t: 0.25 + 0.3 * ctx.zufall(), v: 1.5 + 2.5 * ctx.zufall(), h: ctx.zufall() * 2 - 1 }));
    const Y = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), Z = new THREE.Vector3();
    let L = 1, spitze = 0, kraft = 0;
    const wolke = N > 0 ? leuchtWolke(ctx, N, { farben: [o.farbe, hell], textur: 'funke', leuchten: 1.1 }, (i, l) => {
      const f = S[i];
      if (i % 2 || !o.auftreffen) {                            // wirbeln um den Strahl nach vorn
        const u = (f.ph + l * (2.2 + f.g)) % 1;
        if (u > spitze) return null;
        const w = f.a + u * 9 + l * 7, rr = o.dicke * (0.75 + 0.5 * f.r);
        return { x: d.x * L * u + (e1.x * Math.cos(w) + e2.x * Math.sin(w)) * rr, y: d.y * L * u + (e1.y * Math.cos(w) + e2.y * Math.sin(w)) * rr, z: d.z * L * u + (e1.z * Math.cos(w) + e2.z * Math.sin(w)) * rr, s: o.dicke * 0.85 * f.g * kraft, dreh: w };
      }
      if (spitze < 1) return null;                             // spritzen am Ziel zurück
      const u = (f.ph + (l - o.tempo) / f.t) % 1, weit = f.v * o.dicke * 3.2 * u, w = f.a;
      return { x: Z.x + (e1.x * Math.cos(w) + e2.x * Math.sin(w)) * weit - d.x * weit * 0.5, y: Z.y + (e1.y * Math.cos(w) + e2.y * Math.sin(w)) * weit - d.y * weit * 0.5 - 0.6 * u * u * o.dicke, z: Z.z + (e1.z * Math.cos(w) + e2.z * Math.sin(w)) * weit - d.z * weit * 0.5, s: o.dicke * 1.3 * f.g * (1 - u) * kraft, dreh: w + l * 5 };
    }) : null;
    if (wolke) g.add(wolke.objekt);
    const schein = (textur, farbe, hell) => { const m = ohneSchatten(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, textur), new THREE.Color(farbe).multiplyScalar(hell), 0))); m.renderOrder = 23; g.add(m); return m; };
    const start = schein('glanz', o.farbe, 1.0), treffer = schein('glanz', o.farbe, 1.1), zacken = schein('strahlen', hell, 1.0);
    const licht = new THREE.PointLight(new THREE.Color(o.farbe), 0, 7 + 8 * o.dicke, 2); g.add(licht);
    const lichtA = new THREE.PointLight(new THREE.Color(o.farbe), 0, 4 + 4 * o.dicke, 2); g.add(lichtA);
    const q = new THREE.Quaternion(), a = new THREE.Vector3();
    return {
      objekt: g,
      update(l, info) {
        g.updateMatrixWorld(true); g.getWorldPosition(a);
        const b = info.ziel ? info.ziel(o.zu) : null;
        if (!b || l < 0) { g.visible = false; return; }
        g.visible = true;
        Z.copy(b).sub(a); L = Math.max(0.05, Z.length()); d.copy(Z).multiplyScalar(1 / L);
        e1.crossVectors(d, Math.abs(d.y) > 0.95 ? e2.set(1, 0, 0) : Y).normalize(); e2.crossVectors(d, e1).normalize();
        const D = info.dauer, nach = l - D;
        spitze = klemm(l / o.tempo); kraft = nach > 0 ? Math.max(0, 1 - nach / 0.25) : 1;
        const schub = 1 + 0.55 * Math.exp(-Math.max(0, l - o.tempo) / 0.12) * (spitze >= 1 ? 1 : 0);
        achse.quaternion.setFromUnitVectors(Y, d);
        for (const [m, breit] of [[aussen, 1.12], [mitte, 0.88], [kern, 0.30]]) { m.uniforms.zeit.value = l; m.uniforms.laenge.value = L * spitze; m.uniforms.dicke.value = Math.max(1e-4, o.dicke * 0.5 * breit * 1.6 * kraft * schub); }
        achse.visible = kraft > 0.01;
        if (wolke) wolke.update(l, info);
        g.getWorldQuaternion(q).invert(); q.multiply(info.kamera.quaternion);
        const flackern = 1 + 0.12 * Math.sin(l * 53) + 0.08 * Math.sin(l * 31);
        start.quaternion.copy(q); start.position.copy(d).multiplyScalar(0.3 * o.dicke); start.scale.setScalar(o.dicke * 4.2 * flackern * schub); start.material.opacity = 0.9 * kraft;
        const da = o.auftreffen && spitze >= 1 ? kraft : 0;
        treffer.quaternion.copy(q); treffer.position.copy(Z).addScaledVector(d, -0.5 * o.dicke); treffer.scale.setScalar(o.dicke * 7 * flackern * schub); treffer.material.opacity = 0.8 * da;
        zacken.quaternion.copy(q); zacken.rotateZ(l * 2.6); zacken.position.copy(treffer.position); zacken.scale.setScalar(o.dicke * 9.5 * (2 - flackern) * schub); zacken.material.opacity = 0.8 * da;
        licht.position.copy(Z).multiplyScalar(spitze).addScaledVector(d, -1.6 * o.dicke); licht.intensity = 1.9 * kraft * flackern * schub;
        lichtA.position.copy(d).multiplyScalar(o.dicke); lichtA.intensity = 0.9 * kraft * flackern;
      },
    };
  },
});

// ---------------------------------------------------------------- eis_zacken
registriereEffekt({
  name: 'eis_zacken', aliase: ['zacken', 'kristalle', 'eiskristalle', 'ice_spikes'],
  beschreibung: 'Zacken schießen aus dem Boden: im Kreis um das Ziel (Schutzwall) oder als Reihe in eine Richtung (Eis-Kraft) – nacheinander von innen nach außen; bleiben bis „bis“ stehen und sinken dann ein. Farbe hellblau = Eis, violett = Kristall, grau = Stein.',
  standard_dauer: 3, braucht_ort: true, nachlauf: 0.5,
  parameter: {
    farbe: FARBE('#9fe3ff', 'Farbe der Zacken'),
    form: { typ: 'wahl', werte: ['kreis', 'reihe'], standard: 'kreis', beschreibung: 'kreis = rundherum, reihe = in eine Richtung' },
    richtung: { typ: 'zahl', min: -360, max: 360, standard: 0, beschreibung: 'bei „reihe“: Grad (0 = nach vorn/+Z, 90 = nach rechts/+X)' },
    laenge: { typ: 'zahl', min: 0.2, max: 60, standard: 1.6, beschreibung: 'Radius des Kreises bzw. Länge der Reihe (m)' },
    hoehe: { typ: 'zahl', min: 0.1, max: 30, standard: 1.1, beschreibung: 'Höhe der größten Zacke (m)' },
    anzahl: { typ: 'ganzzahl', min: 3, max: 120, standard: 18, beschreibung: 'Anzahl Zacken' },
    tempo: { typ: 'zahl', min: 0.05, max: 10, standard: 0.5, beschreibung: 'Sekunden, bis alle aus dem Boden sind' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group(), innen = new THREE.Group(); g.add(innen);
    const geo = new THREE.ConeGeometry(0.5, 1, 5, 1); geo.translate(0, 0.5, 0);
    const F = new THREE.Color(o.farbe);
    const mat = new THREE.MeshStandardMaterial({ color: F, roughness: 0.18, metalness: 0.05, flatShading: true, emissive: F, emissiveIntensity: 0.28 });
    const N = o.anzahl, netz = new THREE.InstancedMesh(geo, mat, N);
    netz.castShadow = true; netz.receiveShadow = true; netz.frustumCulled = false; innen.add(netz);
    const w0 = (o.richtung * PI) / 180, r = ctx.zufall;
    const Z = Array.from({ length: N }, (_, i) => {
      const u = o.form === 'reihe' ? (i + 0.5) / N : r();
      if (o.form === 'reihe') {
        const quer = (r() - 0.5) * 0.7 * o.hoehe, weit = o.laenge * u;
        return { x: Math.sin(w0) * weit + Math.cos(w0) * quer, z: Math.cos(w0) * weit - Math.sin(w0) * quer, start: u * o.tempo, h: (0.45 + 0.55 * u) * (0.6 + 0.4 * r()), nx: 0.35 * (r() - 0.2), w: w0, d: r() * 6, b: 0.24 + 0.12 * r() };
      }
      const a = ((i + 0.6 * r()) / N) * 2 * PI, R = o.laenge * (0.82 + 0.3 * u);
      return { x: Math.sin(a) * R, z: Math.cos(a) * R, start: ((i * 7) % N) / N * o.tempo, h: 0.55 + 0.45 * r(), nx: 0.28 + 0.2 * r(), w: a, d: r() * 6, b: 0.26 + 0.12 * r() };
    });
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), A = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
    return {
      objekt: g,
      update(l, info) {
        innen.position.y = -g.position.y;                        // steht immer auf dem Boden (y = 0)
        const weg = glatt((l - info.dauer) / 0.45);
        let da = 0;
        for (let i = 0; i < N; i++) {
          const z = Z[i], k = Math.max(0, feder(l - z.start, 0.18, 3.4)) * (1 - weg);
          if (k < 1e-3) { netz.setMatrixAt(i, M.makeScale(0, 0, 0)); continue; }
          const h = o.hoehe * z.h * k, b = o.hoehe * z.b * (0.6 + 0.4 * Math.min(1, k));
          A.set(Math.cos(z.w), 0, -Math.sin(z.w)); Q.setFromAxisAngle(A, z.nx); Q.multiply(Q2.setFromAxisAngle(Y, z.d));
          M.compose(P.set(z.x, -0.03, z.z), Q, S.set(b, h, b)); netz.setMatrixAt(i, M); da++;
        }
        netz.instanceMatrix.needsUpdate = true; netz.visible = da > 0;
      },
    };
  },
});
