// Requisit „weltallgesicht“ (Film 040 „There's Only One Drop of Water in Space“): das Gesicht des Weltalls. Am Anfang
// sieht man nur zwei stille Monde am Himmel – in Wahrheit sind es Augen: Sie können blinzeln, bekommen Pupillen mit
// einer Galaxie darin, schauen traurig, froh oder zur Seite; Sterne fliegen zu Brauen und einem Mund zusammen.
// Zustände (Parameter „zustand“ = Anfang, Effekt „weltallgesicht“ wechselt): monde · augen · traurig · froh · staunen · zu
// Ursprung = Mitte zwischen den beiden Augen; 1 = Radius eines Auges ("groesse": 7 → Monde mit 14 m Durchmesser, weit weg
// platzieren, z. B. "pos": [0, 38, -60]). Blick nach +Z. Lider = der Mond wird einfach „weggewischt“ (dahinter der Himmel).
// Alles ist eine reine Funktion der Zeit: animiere() setzt jedes Bild den Anfangszustand, danach wirken die Effekte.

import { registriereRequisit } from '../registry.js';
import { weltallTextur, HIMMEL_GLSL } from '../bibliothek/weltall_teile.js';
import { tex, leuchtMat } from '../effekte/013_bausteine.js';

const PI = Math.PI;
const klemm = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const glatt = (x) => { const u = klemm(x); return u * u * (3 - 2 * u); };

// auge: 0 Mond … 1 Auge mit Pupille · oben/unten: Lid 0 offen … 1 zu · schraeg: traurig (+) / streng (−) · bogen: lachende Augen
// brauen/mund: 0 Sterne verstreut … 1 am Platz · trauer: Brauen innen hoch · laecheln: −1 … +1 · schein: Gesicht im Nebel
export const GESICHT_ZUSTAENDE = {
  monde: { auge: 0, oben: 0, unten: 0, schraeg: 0, bogen: 0, brauen: 0, trauer: 0, mund: 0, laecheln: 0, schein: 0, pupille: 1 },
  augen: { auge: 1, oben: 0, unten: 0, schraeg: 0, bogen: 0, brauen: 0, trauer: 0, mund: 0, laecheln: 0, schein: 0.5, pupille: 1 },
  traurig: { auge: 1, oben: 0.30, unten: 0.04, schraeg: 1, bogen: 0, brauen: 1, trauer: 1, mund: 1, laecheln: -0.9, schein: 1, pupille: 1.05 },
  froh: { auge: 1, oben: 0, unten: 0, schraeg: 0, bogen: 1, brauen: 1, trauer: -0.35, mund: 1, laecheln: 1, schein: 1, pupille: 1.05 },
  staunen: { auge: 1, oben: 0, unten: 0, schraeg: 0, bogen: 0, brauen: 1, trauer: 0.3, mund: 0, laecheln: 0, schein: 0.8, pupille: 0.72 },
  zu: { auge: 1, oben: 1, unten: 1, schraeg: 0, bogen: 0, brauen: 0, trauer: 0, mund: 0, laecheln: 0, schein: 0.4, pupille: 1 },
};

function mondTextur(bau) {
  return bau.canvasTextur('weltallgesicht|mond', 1024, 512, (x, b, h, r) => {
    x.fillStyle = '#d3dbef'; x.fillRect(0, 0, b, h);
    for (let i = 0; i < 70; i++) { x.fillStyle = r() < 0.5 ? 'rgba(150,164,205,0.16)' : 'rgba(255,255,255,0.22)'; const s = 40 + r() * 110; x.beginPath(); x.ellipse(r() * b, h * (0.12 + 0.76 * r()), s, s * 0.6, r() * 3, 0, 7); x.fill(); }
    for (let i = 0; i < 46; i++) {
      const px = r() * b, py = h * (0.1 + 0.8 * r()), s = 7 + r() * r() * 34;
      x.fillStyle = 'rgba(96,110,166,0.62)'; x.beginPath(); x.arc(px, py, s, 0, 7); x.fill();
      x.fillStyle = 'rgba(150,164,210,0.8)'; x.beginPath(); x.arc(px + s * 0.14, py + s * 0.16, s * 0.82, 0, 7); x.fill();
    }
  });
}

const VS = 'varying vec3 vO; varying vec2 vUv2; varying vec3 vWelt; void main(){ vO = normalize(position); vUv2 = uv; vec4 w = modelMatrix * vec4(position, 1.0); vWelt = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';
const FS = `
uniform sampler2D uMond; uniform sampler2D uHimmel; uniform float uAuge, uOben, uUnten, uSchraeg, uBogen, uSeite, uGlanz, uPupille; uniform vec2 uBlick; uniform vec3 uIris;
varying vec3 vO; varying vec2 vUv2; varying vec3 vWelt;
${HIMMEL_GLSL}
void main(){
  float x = vO.x, y = vO.y, aa = 0.012;
  vec3 mond = texture2D(uMond, vUv2).rgb;
  float rand = 0.74 + 0.30 * smoothstep(0.0, 0.85, vO.z);
  vec3 col = mond * rand;
  // Auge: Krater verblassen, Iris (Galaxie) und Pupille
  vec2 q = vec2(x, y) - uBlick * 0.40; q /= max(0.05, uPupille);
  float d = length(q);
  vec3 weiss = mix(mond, vec3(0.93, 0.95, 1.0), 0.62) * rand;
  vec3 iris = mix(uIris * 0.55, uIris * 1.25, smoothstep(0.62, 0.30, d)) + himmelFarbe(uHimmel, vec3(q * 1.6, 0.8), 0.0) * 1.7;
  iris = mix(iris, uIris * 0.28, smoothstep(0.56, 0.64, d));
  vec3 pup = vec3(0.012, 0.014, 0.05);
  vec3 au = mix(weiss, iris, smoothstep(0.66 + aa, 0.66 - aa, d));
  au = mix(au, pup, smoothstep(0.40 + 0.02, 0.40 - 0.02, d));
  vec2 g1 = abs(q - vec2(-0.21, 0.25)), g2 = abs(q - vec2(0.20, -0.20));
  float w1 = smoothstep(0.135, 0.115, max(g1.x, g1.y)), w2 = smoothstep(0.070, 0.055, max(g2.x, g2.y));
  au += vec3(1.55) * w1 + vec3(0.95) * w2;
  col = mix(col, au, uAuge * step(0.0, vO.z)) * uGlanz;
  // Lider: oben kommt herunter (traurig: außen tiefer), unten kommt hoch, lachend: Bogen
  float kreis = sqrt(max(0.0, 1.0 - x * x));
  float yl = 0.02 - 0.54 * (1.0 - x * x);                                  // geschlossen: ein weicher Bogen nach unten
  float yo = mix(1.05, yl, uOben) - uSchraeg * uSeite * x * 0.52 * (1.0 - uUnten) - uSchraeg * 0.06;
  float yu = mix(-1.05, yl, uUnten);
  yu = mix(yu, kreis - 0.62, uBogen);
  col = mix(col, vec3(0.96, 0.94, 1.0) * uGlanz * 1.18, uBogen);          // lachend: ein heller, voller Bogen ohne Iris
  float a = smoothstep(-aa, aa, yo - y) * smoothstep(-aa, aa, y - yu);
  float saum = 1.0 - smoothstep(0.0, 0.055, min(yo - y, y - yu));
  col += vec3(0.75, 0.80, 1.0) * saum * 0.55 * clamp(uOben + uUnten + uBogen + abs(uSchraeg), 0.0, 1.0);
  float linie = smoothstep(0.82, 1.0, min(uOben, uUnten)) * smoothstep(0.050 + aa, 0.050 - aa, abs(y - yl)) * smoothstep(0.96, 0.84, abs(x));
  col = mix(col, vec3(0.88, 0.92, 1.0) * uGlanz * 1.15, linie); a = max(a, linie);
  if (a < 0.004) discard;
  gl_FragColor = vec4(col, a);
}`;

registriereRequisit({
  name: 'weltallgesicht', aliase: ['himmelsaugen', 'mond_augen', 'space_face'],
  beschreibung: 'Das Gesicht des Weltalls: zwei stille Monde, die in Wahrheit Augen sind – blinzeln, schauen traurig, froh oder zur Seite, Sterne formen Brauen und Mund (Zustand wechselt der Effekt „weltallgesicht“; Ursprung zwischen den Augen, 1 = Radius eines Auges).',
  groesse: 6, griff: 'beide',
  parameter: {
    zustand: { typ: 'wahl', werte: Object.keys(GESICHT_ZUSTAENDE), standard: 'monde', beschreibung: 'Anfangszustand (monde = man sieht nur zwei Monde)' },
    abstand: { typ: 'zahl', min: 2.1, max: 12, standard: 3.7, beschreibung: 'Abstand der Augenmitten (in Augen-Radien)' },
    mund_tiefe: { typ: 'zahl', min: 1.5, max: 10, standard: 4.6, beschreibung: 'wie weit der Mund unter den Augen sitzt (in Augen-Radien)' },
    iris: { typ: 'farbe', standard: '#6a4dff', beschreibung: 'Farbe der Iris' },
    glanz: { typ: 'zahl', min: 0.2, max: 3, standard: 0.9, beschreibung: 'Helligkeit der Monde' },
    hof: { typ: 'zahl', min: 0, max: 2, standard: 0.6, beschreibung: 'Lichthof um die Monde' },
    nebel: { typ: 'farbe', standard: '#7a4dff', beschreibung: 'Schimmer des Gesichts im Nebel' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const r = ctx.zufall;
    const g = new THREE.Group();
    const mond = mondTextur(bau), himmel = weltallTextur(bau);
    const geo = new THREE.SphereGeometry(1, 48, 32);
    const augen = [-1, 1].map((seite, i) => {
      const U = { uMond: { value: mond }, uHimmel: { value: himmel }, uAuge: { value: 0 }, uOben: { value: 0 }, uUnten: { value: 0 }, uSchraeg: { value: 0 }, uBogen: { value: 0 }, uSeite: { value: seite }, uGlanz: { value: o.glanz }, uPupille: { value: 1 }, uBlick: { value: new THREE.Vector2() }, uIris: { value: new THREE.Color(o.iris) } };
      const e = new THREE.Group(); e.position.x = seite * o.abstand / 2; g.add(e);
      const hof = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'glanz'), new THREE.Color('#aebcff'), 0)); hof.position.z = -1.1; hof.scale.setScalar(5.2); hof.renderOrder = -7; e.add(hof);
      const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, fog: false })); m.renderOrder = -6 + i * 0.1; e.add(m);
      return { e, U, hof, seite };
    });
    // Gesicht im Nebel: weicher violetter Schein mit Sternen-Sommersprossen
    const schein = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'glanz'), new THREE.Color(o.nebel), 0)); schein.position.set(0, -1.6, -2.2); schein.scale.set(15, 17, 1); schein.renderOrder = -8; g.add(schein);
    // Sterne (Würfelchen): je 7 pro Braue, 17 für den Mund; verstreut am Himmel, bis das Gesicht sichtbar wird
    const NB = 7, NM = 17, N = 2 * NB + NM;
    const sterne = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff6d8').multiplyScalar(1.7), fog: false }), N); sterne.frustumCulled = false; sterne.renderOrder = -5; g.add(sterne);
    const licht = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'funke'), new THREE.Color('#ffe9b0').multiplyScalar(1.1), 0.85), N); licht.frustumCulled = false; licht.renderOrder = -5; g.add(licht);
    const ST = Array.from({ length: N }, (_, i) => { const w = r() * 2 * PI, d = 4.2 + r() * 6.5; return { x0: Math.cos(w) * d, y0: -1 + Math.sin(w) * d * 0.95, ph: r() * 6.28, f: 1.5 + 2 * r(), spaet: r() * 0.35, s: 0.75 + 0.5 * r(), i }; });
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler();
    const z = { zeit: 0, bx: 0, by: 0, zl: 0, zr: 0 };
    const FELDER = Object.keys(GESICHT_ZUSTAENDE.monde);
    const zeigen = () => {
      for (const a of augen) {
        const U = a.U, zw = a.seite < 0 ? z.zl : z.zr;
        U.uAuge.value = klemm(z.auge); U.uOben.value = klemm(Math.max(z.oben, zw)); U.uUnten.value = klemm(Math.max(z.unten, zw)); U.uSchraeg.value = z.schraeg; U.uBogen.value = klemm(z.bogen) * (1 - zw); U.uPupille.value = z.pupille; U.uBlick.value.set(z.bx, z.by);
        const offen = klemm(1 - 0.5 * (U.uOben.value + U.uUnten.value));
        a.hof.material.opacity = 0.42 * o.hof * offen * (1 - 0.35 * U.uBogen.value);
      }
      schein.material.opacity = 0.34 * klemm(z.schein);
      for (let i = 0; i < N; i++) {
        const st = ST[i], braue = i < 2 * NB;
        const k0 = klemm(braue ? z.brauen : z.mund), k = glatt((k0 - st.spaet) / (1 - 0.35));
        let tx, ty;
        if (braue) {
          const sei = i < NB ? -1 : 1, u = ((i % NB) / (NB - 1) - 0.5) * 2;           // u: −1 … 1 von links nach rechts
          tx = sei * o.abstand / 2 + u * 0.98;
          const innen = -sei * u;                                                       // +1 = innen (zur Nase)
          ty = 1.62 - 0.30 * u * u + z.trauer * 0.42 * innen + 0.12 * Math.abs(z.trauer);
        } else {
          const u = ((i - 2 * NB) / (NM - 1) - 0.5) * 2;
          tx = u * 1.75; ty = -o.mund_tiefe + z.laecheln * (u * u - 0.45) * 1.05;
        }
        const wx = st.x0 + (tx - st.x0) * k, wy = st.y0 + (ty - st.y0) * k, bog = Math.sin(PI * k) * 0.8 * (st.i % 2 ? 1 : -1);
        const fl = 0.82 + 0.18 * Math.sin(z.zeit * st.f + st.ph);
        const s = st.s * (0.045 + 0.085 * k) * fl;
        P.set(wx + bog * 0.4, wy + bog, 0.2); Q.setFromEuler(E.set(0, 0, z.zeit * 0.3 + st.ph));
        sterne.setMatrixAt(i, M.compose(P, Q, S.setScalar(s)));
        licht.setMatrixAt(i, M.compose(P, Q.identity(), S.setScalar(s * (5.5 + 1.5 * k))));
      }
      sterne.instanceMatrix.needsUpdate = true; licht.instanceMatrix.needsUpdate = true;
    };
    g.userData.weltallgesicht = {
      augen, stand: z,
      grund(t) { z.zeit = t; z.bx = z.by = z.zl = z.zr = 0; Object.assign(z, GESICHT_ZUSTAENDE[o.zustand]); zeigen(); },
      /** Zum Zustand „name“ hin (k = 0 … 1). */
      hin(name, k) { const Z = GESICHT_ZUSTAENDE[name]; for (const f of FELDER) z[f] += (Z[f] - z[f]) * k; zeigen(); },
      setze(d) { Object.assign(z, d); zeigen(); },
    };
    g.userData.weltallgesicht.grund(0);
    g.traverse((m) => { if (m.isMesh) { m.userData.keine_verdeckung = true; m.castShadow = m.receiveShadow = false; m.frustumCulled = false; } });
    return g;
  },
  animiere(g, t) { g.userData.weltallgesicht.grund(t); },
});
