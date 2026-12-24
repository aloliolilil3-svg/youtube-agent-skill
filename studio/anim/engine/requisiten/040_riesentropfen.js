// Requisit „riesentropfen“ (Film 040 „There's Only One Drop of Water in Space“, überall nutzbar): ein riesiger,
// schimmernder Wassertropfen, der schwebt – groß wie ein Haus oder klein wie ein Ball ("groesse" = Radius in m).
// Das Wasser bricht den Himmel (Nebel-Bild aus weltall_teile.js steht darin kopf), glänzt oben links wie gezeichnet
// und wabert immer ein wenig. Zustände (Parameter = Grundzustand, Effekt „riesentropfen“ ändert sie über die Zeit):
//   wackeln – Eigenschwingungen (Quetschen/Strecken)      kochen – Buckel, Blasen platzen an der Oberfläche
//   hitze   – die linke Seite glüht orange                frost – die rechte Seite wird weiß
//   eis     – Eiszacken schießen aus der rechten Hälfte   dehnen/taille – wird zur Seite gezogen, schnürt sich ein
//   traene  – oben spitz wie eine Träne                   klein – schrumpft (1 = ganz weg)
// Ursprung unten Mitte; Mitte bei Höhe = Radius. Alles ist eine reine Funktion der Zeit: animiere() setzt jedes Bild den
// Grundzustand, danach wirken die Effekte (sie rufen userData.riesentropfen.plus({...}) auf).

import { registriereRequisit } from '../registry.js';
import { weltallTextur, HIMMEL_GLSL, RAUSCHEN_GLSL } from '../bibliothek/weltall_teile.js';

const PI = Math.PI;
const klemm = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);

const FORM_GLSL = `
uniform float uZeit, uWackeln, uKochen, uDehnen, uTaille, uTraene, uKlein;
${RAUSCHEN_GLSL}
vec3 form(vec3 n){
  float t = uZeit, w = 0.0;
  w += 0.50 * sin(t * 3.1) * (3.0 * n.y * n.y - 1.0) * 0.5;
  w += 0.34 * sin(t * 4.3 + 1.0) * (n.x * n.x - n.z * n.z);
  w += 0.26 * sin(t * 5.7 + 2.1) * n.y * (5.0 * n.y * n.y - 3.0) * 0.5;
  w += 1.00 * sin(t * 7.9 + 0.7) * n.x * n.y * n.z;
  float r = 1.0 + uWackeln * w;
  if (uKochen > 0.001) r += uKochen * 0.26 * (rausch(n * 4.6 + vec3(0.0, -t * 2.6, t * 0.9)) - 0.42);
  vec3 p = n * r;
  float s = 1.0 + uDehnen; p.x *= s; p.yz /= sqrt(s);
  p.yz *= 1.0 - uTaille * exp(-pow(p.x / (0.40 * s), 2.0));
  float h = clamp(n.y, 0.0, 1.0);
  p.xz *= 1.0 - uTraene * 0.90 * pow(h, 1.5);
  p.y += uTraene * 1.15 * pow(h, 3.0);
  return p * (1.0 - uKlein);
}`;

const VS = `
${FORM_GLSL}
varying vec3 vWelt; varying vec3 vN; varying vec3 vNB; varying vec3 vO;
void main(){
  vec3 n = normalize(position);
  vec3 a = normalize(cross(n, abs(n.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0))), b = cross(n, a);
  vec3 p = form(n), pa = form(normalize(n + 0.03 * a)), pb = form(normalize(n + 0.03 * b));
  vec3 N = cross(pa - p, pb - p); N = length(N) > 1e-9 ? normalize(N) : n; if (dot(N, n) < 0.0) N = -N;
  vO = n; vN = normalize(mat3(modelMatrix) * N); vNB = normalize(mat3(viewMatrix) * vN);
  vec4 w = modelMatrix * vec4(p, 1.0); vWelt = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const FS = `
uniform sampler2D uHimmel; uniform vec3 uTief; uniform vec3 uHell; uniform float uHitze; uniform float uFrost; uniform float uLeuchten; uniform float uBlitz; uniform float uKochen;
varying vec3 vWelt; varying vec3 vN; varying vec3 vNB; varying vec3 vO;
${HIMMEL_GLSL}
void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition - vWelt), B = normalize(vNB);
  float c = clamp(dot(N, V), 0.0, 1.0), F = pow(1.0 - c, 2.6);
  vec3 brech = himmelFarbe(uHimmel, refract(-V, N, 0.72), 1.5);
  vec3 spieg = himmelFarbe(uHimmel, reflect(-V, N), 2.5);
  // Wasserkörper: unten hell durchleuchtet (Lichtbündel), oben tief
  float licht = smoothstep(0.75, -0.9, B.y * 0.85 - B.x * 0.35);
  vec3 col = mix(uTief, uHell, 0.18 + 0.62 * licht * (0.35 + 0.65 * c)) * (0.75 + 0.25 * uLeuchten);
  col += brech * vec3(0.75, 1.15, 1.35) * (0.55 + 0.7 * c);
  float kaustik = smoothstep(0.80, 0.985, dot(B, normalize(vec3(0.36, -0.60, 0.55))));
  col += uHell * kaustik * 0.55;
  // Rand: heller Saum wie gezeichnet
  col = mix(col, vec3(0.72, 0.96, 1.0) * 1.12, smoothstep(0.25, 0.95, F) * 0.85) + spieg * F * 0.8;
  // Hitze links, Frost rechts
  float li = smoothstep(-0.25, 0.95, -vO.x), re = smoothstep(-0.25, 0.75, vO.x);
  col = mix(col, vec3(1.0, 0.42, 0.10) * (1.05 + 0.5 * F), uHitze * li * 0.82);
  col = mix(col, vec3(0.86, 0.96, 1.0) * (0.95 + 0.25 * F), uFrost * re * 0.80);
  // Glanzlichter: großes Fenster oben links, kleines daneben, Punkt unten rechts
  float g1 = smoothstep(0.945, 0.965, dot(B, normalize(vec3(-0.46, 0.56, 0.69))));
  float g2 = smoothstep(0.988, 0.993, dot(B, normalize(vec3(-0.10, 0.74, 0.66))));
  float g3 = smoothstep(0.984, 0.992, dot(B, normalize(vec3(0.58, -0.50, 0.64))));
  col += vec3(1.35 * g1 + 1.2 * g2 + 0.7 * g3) * (1.0 - 0.78 * clamp(uKochen, 0.0, 1.0)) * (1.0 - 0.45 * uFrost);
  col = mix(col, vec3(1.6), uBlitz);
  gl_FragColor = vec4(col, 1.0);
}`;

/** form() in JS (ohne Kochen/Wackeln) – für Eiszacken und Blasen, die auf der Oberfläche sitzen. */
function formJS(n, z, aus) {
  const t = z.zeit;
  const w = 0.5 * Math.sin(t * 3.1) * (3 * n.y * n.y - 1) * 0.5 + 0.34 * Math.sin(t * 4.3 + 1) * (n.x * n.x - n.z * n.z) + 0.26 * Math.sin(t * 5.7 + 2.1) * n.y * (5 * n.y * n.y - 3) * 0.5 + Math.sin(t * 7.9 + 0.7) * n.x * n.y * n.z;
  aus.copy(n).multiplyScalar(1 + z.wackeln * w);
  const s = 1 + z.dehnen; aus.x *= s; aus.y /= Math.sqrt(s); aus.z /= Math.sqrt(s);
  const ta = 1 - z.taille * Math.exp(-((aus.x / (0.4 * s)) ** 2)); aus.y *= ta; aus.z *= ta;
  const h = klemm(n.y); const sp = 1 - z.traene * 0.9 * h ** 1.5; aus.x *= sp; aus.z *= sp; aus.y += z.traene * 1.15 * h ** 3;
  return aus.multiplyScalar(1 - z.klein);
}

const A01 = (beschreibung, standard = 0, max = 1) => ({ typ: 'zahl', min: 0, max, standard, beschreibung });

registriereRequisit({
  name: 'riesentropfen', aliase: ['grosser_tropfen', 'wasserkugel', 'giant_drop'],
  beschreibung: 'Riesiger, schimmernder Wassertropfen, der schwebt ("groesse" = Radius in m): bricht den Sternenhimmel, glänzt und wabert; kocht, vereist mit Zacken, wird auseinandergezogen oder zur Träne mit dem Effekt „riesentropfen“, platzt mit „tropfen_platzt“.',
  groesse: 2, griff: 'beide',
  parameter: {
    farbe: { typ: 'farbe', standard: '#0f5fd0', beschreibung: 'Tiefe des Wassers' },
    farbe_hell: { typ: 'farbe', standard: '#5fe0ff', beschreibung: 'helles, durchleuchtetes Wasser' },
    leuchten: { typ: 'zahl', min: 0, max: 3, standard: 1, beschreibung: 'wie hell das Wasser von innen leuchtet' },
    wackeln: A01('Grund-Wabern (0.04 = ruhig, 0.2 = zittert stark)', 0.04),
    kochen: A01('brodelt (0 … 1)'), hitze: A01('linke Seite glüht orange (0 … 1)'), frost: A01('rechte Seite weiß gefroren (0 … 1)'),
    eis: A01('Eiszacken aus der rechten Hälfte (0 … 1)', 0, 1.5), dehnen: A01('zur Seite gezogen (0.6 = deutlich)', 0, 2), taille: A01('in der Mitte eingeschnürt (0 … 0.9)', 0, 0.95),
    traene: A01('Tränenform: oben spitz (0 … 1)'), klein: A01('geschrumpft (0 = volle Größe, 1 = weg)'),
    zacken: { typ: 'ganzzahl', min: 0, max: 80, standard: 34, beschreibung: 'Anzahl Eiszacken' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const r = ctx.zufall;
    const g = new THREE.Group();
    const mitte = new THREE.Group(); mitte.position.y = 1; g.add(mitte);
    const C = (f) => ({ value: new THREE.Color(f) });
    const U = { uZeit: { value: 0 }, uWackeln: { value: 0 }, uKochen: { value: 0 }, uDehnen: { value: 0 }, uTaille: { value: 0 }, uTraene: { value: 0 }, uKlein: { value: 0 }, uHitze: { value: 0 }, uFrost: { value: 0 }, uBlitz: { value: 0 }, uLeuchten: { value: o.leuchten }, uTief: C(o.farbe), uHell: C(o.farbe_hell), uHimmel: { value: weltallTextur(bau) } };
    const wasser = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 24), new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: FS, fog: false }));
    wasser.castShadow = false; wasser.receiveShadow = false; wasser.frustumCulled = false; mitte.add(wasser);

    // Eiszacken: Sechseck-Kegel, in der rechten Hälfte verteilt, wachsen gestaffelt aus der Oberfläche
    const kegel = new THREE.ConeGeometry(0.5, 1, 6); kegel.translate(0, 0.46, 0);
    const eisMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#dff6ff'), roughness: 0.1, metalness: 0.05, emissive: new THREE.Color('#5cc4ff'), emissiveIntensity: 0.5, flatShading: true, transparent: true, opacity: 0.94 });
    const Z = Array.from({ length: o.zacken }, (_, i) => {
      const u = (i + 0.5) / o.zacken, w = i * 2.39996;                       // goldener Winkel um die +X-Achse
      const x = 1 - 1.12 * u, s = Math.sqrt(Math.max(0, 1 - x * x));
      return { n: new THREE.Vector3(x, Math.cos(w) * s, Math.sin(w) * s), l: 0.34 + 0.62 * r() * (1.15 - 0.6 * u), b: 0.16 + 0.12 * r(), start: 0.55 * u * (0.6 + 0.4 * r()), dreh: r() * 6 };
    });
    const zacken = new THREE.InstancedMesh(kegel, eisMat, Math.max(1, o.zacken)); zacken.frustumCulled = false; zacken.castShadow = false; zacken.receiveShadow = false; zacken.userData.keine_verdeckung = true; mitte.add(zacken);
    // Blasen: tauchen an der Oberfläche auf, wachsen und platzen
    const NB = 30;
    const blasenMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#d8f6ff'), roughness: 0.05, emissive: new THREE.Color('#ffb37a'), emissiveIntensity: 0.35, transparent: true, opacity: 0.72 });
    const blasen = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), blasenMat, NB); blasen.frustumCulled = false; blasen.castShadow = false; blasen.receiveShadow = false; blasen.userData.keine_verdeckung = true; mitte.add(blasen);
    const BL = Array.from({ length: NB }, () => ({ t: 0.45 + 0.5 * r(), ph: r(), s: 0.07 + 0.12 * r(), a: r() * 50 }));

    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), D = new THREE.Quaternion(), P = new THREE.Vector3(), Sk = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), n = new THREE.Vector3(), NULL = new THREE.Matrix4().makeScale(0, 0, 0);
    const FELDER = ['wackeln', 'kochen', 'hitze', 'frost', 'eis', 'dehnen', 'taille', 'traene', 'klein'];
    const z = { zeit: 0, blitz: 0, weg: false };
    const zeigen = () => {
      U.uZeit.value = z.zeit; U.uWackeln.value = z.wackeln; U.uKochen.value = klemm(z.kochen); U.uDehnen.value = z.dehnen; U.uTaille.value = klemm(z.taille, 0, 0.95); U.uTraene.value = klemm(z.traene); U.uKlein.value = klemm(z.klein, 0, 0.999); U.uHitze.value = klemm(z.hitze); U.uFrost.value = klemm(z.frost); U.uBlitz.value = klemm(z.blitz);
      mitte.visible = !z.weg && z.klein < 0.995;
      const e = z.eis; zacken.visible = e > 0.002 && o.zacken > 0;
      if (zacken.visible) {
        for (let i = 0; i < Z.length; i++) {
          const q = Z[i], k = klemm((e - q.start) / 0.45, 0, 1.6);
          if (k <= 0) { zacken.setMatrixAt(i, NULL); continue; }
          formJS(q.n, z, P); n.copy(q.n);
          Q.setFromUnitVectors(up, n).multiply(D.setFromAxisAngle(up, q.dreh));
          P.addScaledVector(n, -0.06); const b = q.b * Math.min(1, 0.4 + 0.6 * k) * (1 - z.klein);
          zacken.setMatrixAt(i, M.compose(P, Q, Sk.set(b * 2, q.l * k * (1 - z.klein), b * 2)));
        }
        zacken.instanceMatrix.needsUpdate = true;
      }
      blasen.visible = z.kochen > 0.02;
      if (blasen.visible) {
        for (let i = 0; i < NB; i++) {
          const b = BL[i], x = z.zeit / b.t + b.ph, k = Math.floor(x), u = x - k;
          const w = b.a + k * 2.399, y = Math.sin(b.a * 7 + k * 5.13) * 0.9, s = Math.sqrt(1 - y * y);
          n.set(Math.cos(w) * s, y, Math.sin(w) * s); formJS(n, z, P);
          const gr = b.s * Math.sqrt(u) * (u > 0.92 ? 0 : 1) * klemm(z.kochen * 1.4);
          blasen.setMatrixAt(i, gr > 0 ? M.compose(P, Q.identity(), Sk.setScalar(gr)) : NULL);
        }
        blasen.instanceMatrix.needsUpdate = true;
      }
    };
    g.userData.riesentropfen = {
      mitte, material: wasser.material, uniforms: U, stand: z,
      grund(t) { z.zeit = t; z.blitz = 0; z.weg = false; for (const f of FELDER) z[f] = o[f]; zeigen(); },
      /** Zustände dazugeben (Zahlen werden addiert; weg: true versteckt den Tropfen). */
      plus(d) { for (const [f, v] of Object.entries(d)) { if (f === 'weg') z.weg = z.weg || v; else z[f] = (z[f] || 0) + v; } zeigen(); },
    };
    g.userData.riesentropfen.grund(0);
    g.traverse((m) => { if (m.isMesh) m.userData.keine_verdeckung = true; });
    return g;
  },
  animiere(g, t) { g.userData.riesentropfen.grund(t); },
});
