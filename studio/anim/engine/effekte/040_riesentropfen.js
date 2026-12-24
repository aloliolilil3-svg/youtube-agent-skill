// Effekte für das Requisit „riesentropfen“ (Film 040, überall nutzbar):
//   riesentropfen  – ändert den Tropfen über die Zeit: wackeln, kochen (mit Dampf), Hitze links, Frost und Eiszacken
//                    rechts, auseinanderziehen, einschnüren, Tränenform, schrumpfen; mit "bleibt": true bleibt es so
//   tropfen_platzt – der Tropfen platzt in viele glitzernde Tropfen, die nach allen Seiten fliegen und dann schweben
//                    (mit dem Feld „zeitlupe“ der Einstellung wird daraus der große Moment)
// Alles ist eine reine Funktion der Zeit: Das Requisit setzt jedes Bild den Grundzustand, die Effekte geben etwas dazu.

import { registriereEffekt } from '../registry.js';
import { huelleSuchen } from './012_bausteine.js';
import { BLEIBT, glatt, klemm, feder, tex, leuchtMat } from './013_bausteine.js';

const PI = Math.PI;
const ID = { typ: 'text', muster: '^[a-z][a-z0-9_]{0,23}$', muster_text: 'Requisit-ID wie im Drehbuch (z. B. "tropfen").', beschreibung: 'ID eines Requisits „riesentropfen“ dieser Szene', pflicht: true };
const Z = (min, max, beschreibung) => ({ typ: 'zahl', min, max, standard: 0, beschreibung });
const FELDER = {
  wackeln: Z(0, 1, 'zittert und wabert stärker (0.1 = deutlich, 0.25 = heftig)'),
  kochen: Z(0, 1, 'brodelt, Blasen platzen'),
  hitze: Z(-1, 1, 'linke Seite glüht orange'),
  frost: Z(-1, 1, 'rechte Seite friert weiß'),
  eis: Z(-1.5, 1.5, 'Eiszacken schießen aus der rechten Hälfte (1 = alle)'),
  dehnen: Z(-0.9, 2, 'wird zur Seite gezogen (0.5 = deutlich)'),
  taille: Z(-0.95, 0.95, 'schnürt sich in der Mitte ein (0.6 = fast durch)'),
  traene: Z(-1, 1, 'wird oben spitz wie eine Träne'),
  klein: Z(-1, 1, 'schrumpft (0.5 = halb so groß)'),
};

/** Das riesentropfen-Objekt eines Requisits (oder null, wenn es ein anderes Requisit ist). */
function tropfenVon(huelle) { const u = huelle.children[0] && huelle.children[0].userData; return u && u.riesentropfen ? u.riesentropfen : null; }

registriereEffekt({
  name: 'riesentropfen', aliase: ['tropfen_zustand', 'grosser_tropfen_effekt'],
  beschreibung: 'Verändert den schwebenden „riesentropfen“ („requisit“): wackeln, kochen mit Dampf, Hitze links, Frost und Eiszacken rechts, auseinanderziehen, einschnüren, Tränenform, schrumpfen – mehrere Zustände auf einmal, mit "bleibt": true für den Rest der Szene.',
  standard_dauer: 1.5, welt: true, nachlauf: BLEIBT,
  parameter: {
    requisit: ID, ...FELDER,
    ein: { typ: 'zahl', min: 0.02, max: 10, standard: 0.35, beschreibung: 'Sekunden, bis die Änderung voll da ist' },
    aus: { typ: 'zahl', min: 0.02, max: 10, standard: 0.5, beschreibung: 'Sekunden zum Abklingen nach „bis“' },
    bleibt: { typ: 'bool', standard: false, beschreibung: 'bleibt nach „bis“ so (bis Szenenende)' },
    federn: { typ: 'bool', standard: false, beschreibung: 'schwingt beim Einblenden über (gut für Eiszacken und Ziehen)' },
    dampf: { typ: 'ganzzahl', min: 0, max: 200, standard: 0, beschreibung: 'Dampfwolken, die oben aufsteigen (beim Kochen 50)' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const objekt = new THREE.Group();
    const namen = Object.keys(FELDER).filter((f) => o[f]);
    const dampf = o.dampf > 0 ? ctx.partikel({ anzahl: o.dampf, form: 'wolke', farben: ['#ffffff', '#ffeede', '#e6f0ff'], beleuchtet: true, eigenlicht: 0.22, groesse: [0.16, 0.5], lebensdauer: [0.7, 1.3], emission: 'dauer', quelle: { art: 'ring', radius: 0.62 }, richtung: [0, 1, 0], streuung: 0.55, tempo: [0.8, 1.9], bremsen: 0.8, drehung: [-1, 1], kurve: 'puff' }) : null;
    if (dampf) { dampf.objekt.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5); objekt.add(dampf.objekt); }
    let huelle = null;
    const pos = new THREE.Vector3(), sk = new THREE.Vector3();
    return {
      objekt,
      update(l, info) {
        if (!huelle) huelle = huelleSuchen(objekt, o.requisit, 'riesentropfen');
        const T = tropfenVon(huelle);
        if (!T) { objekt.visible = false; return; }
        const D = Math.max(info.dauer, 1e-3);
        const ein = o.federn ? feder(l, 0.35, 0.55 / o.ein) : glatt(l / o.ein);
        const k = ein * (o.bleibt ? 1 : 1 - glatt((l - D) / o.aus));
        if (Math.abs(k) > 1e-4) { const d = {}; for (const f of namen) d[f] = o[f] * k; T.plus(d); }
        if (dampf) {
          T.mitte.getWorldPosition(pos); T.mitte.getWorldScale(sk);
          objekt.position.set(pos.x, pos.y + 0.5 * sk.y, pos.z); objekt.scale.setScalar(sk.x);
          dampf.objekt.visible = l < D + 1.4;
          if (dampf.objekt.visible) dampf.update(l, info);
        }
      },
    };
  },
});

// ---------------------------------------------------------------- tropfen_platzt
const TROPF_VS = `
varying vec3 vB; varying vec3 vV; varying float vH;
attribute float hell;
void main(){
  mat4 m = modelMatrix * instanceMatrix;
  vec4 w = m * vec4(position, 1.0); vec4 mv = viewMatrix * w;
  vB = normalize(mat3(viewMatrix) * mat3(m) * normalize(position)); vV = normalize(-mv.xyz); vH = hell;
  gl_Position = projectionMatrix * mv;
}`;
const TROPF_FS = `
uniform vec3 uTief; uniform vec3 uHell;
varying vec3 vB; varying vec3 vV; varying float vH;
void main(){
  vec3 B = normalize(vB); float c = clamp(dot(B, normalize(vV)), 0.0, 1.0);
  vec3 col = mix(uTief, uHell, 0.35 + 0.5 * smoothstep(0.7, -0.8, B.y)) ;
  col = mix(col, vec3(0.80, 0.97, 1.0) * 1.15, pow(1.0 - c, 2.0) * 0.9);
  col += vec3(1.5) * smoothstep(0.90, 0.95, dot(B, normalize(vec3(-0.45, 0.58, 0.68))));
  gl_FragColor = vec4(col * vH, 1.0);
}`;

registriereEffekt({
  name: 'tropfen_platzt', aliase: ['riesentropfen_platzt', 'wasser_explosion', 'drop_burst'],
  beschreibung: 'Der „riesentropfen“ („requisit“) platzt bei „von“ in viele glitzernde Tropfen, die nach allen Seiten fliegen, langsamer werden und im All schweben – mit Lichtblitz und Ring; in Zeitlupe der große Moment.',
  standard_dauer: 3, welt: true, nachlauf: BLEIBT,
  parameter: {
    requisit: ID,
    anzahl: { typ: 'ganzzahl', min: 20, max: 3000, standard: 1100, beschreibung: 'Anzahl kleiner Tropfen' },
    grosse: { typ: 'ganzzahl', min: 0, max: 60, standard: 16, beschreibung: 'dazu so viele dicke, wabernde Tropfen' },
    tempo: { typ: 'zahl', min: 0.5, max: 80, standard: 15, beschreibung: 'Anfangstempo der schnellsten Tropfen (m/s)' },
    bremsen: { typ: 'zahl', min: 0, max: 10, standard: 0.9, beschreibung: 'wie schnell sie langsamer werden (0 = fliegen ewig)' },
    farbe: { typ: 'farbe', standard: '#1c7be8', beschreibung: 'Tiefe des Wassers' },
    farbe_hell: { typ: 'farbe', standard: '#8ff0ff', beschreibung: 'helles Wasser' },
    blitz: { typ: 'zahl', min: 0, max: 2, standard: 1, beschreibung: 'Lichtblitz und Ring beim Platzen (0 = keiner)' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const r = ctx.zufall;
    const objekt = new THREE.Group();
    const mat = new THREE.ShaderMaterial({ uniforms: { uTief: { value: new THREE.Color(o.farbe) }, uHell: { value: new THREE.Color(o.farbe_hell) } }, vertexShader: TROPF_VS, fragmentShader: TROPF_FS, fog: false });
    const wolke = (n, detail, gr) => {
      const geo = new THREE.IcosahedronGeometry(1, detail);
      const hell = new Float32Array(Math.max(1, n));
      const T = Array.from({ length: n }, (_, i) => {
        const y = 1 - 2 * r(), w = r() * 2 * PI, s = Math.sqrt(1 - y * y), u = Math.cbrt(r());
        hell[i] = 0.75 + 0.55 * r();
        return { n: new THREE.Vector3(Math.cos(w) * s, y, Math.sin(w) * s), u, v: (0.22 + 0.78 * u) * (0.55 + 0.45 * r()), s: gr[0] + (gr[1] - gr[0]) * r() ** 2.2, ph: r() * 6.28, f: 3 + 4 * r(), q: new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(0.5) };
      });
      geo.setAttribute('hell', new THREE.InstancedBufferAttribute(hell, 1));
      const m = new THREE.InstancedMesh(geo, mat, Math.max(1, n)); m.count = n; m.frustumCulled = false; m.castShadow = m.receiveShadow = false; m.userData.keine_verdeckung = true;
      objekt.add(m);
      return { m, T };
    };
    const klein = wolke(o.anzahl, 1, [0.014, 0.085]), dick = wolke(o.grosse, 3, [0.11, 0.24]);
    const glanz = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'glanz'), new THREE.Color('#dff8ff').multiplyScalar(1.6), 0)); glanz.renderOrder = 24;
    const ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'ring'), new THREE.Color('#bff2ff').multiplyScalar(1.3), 0)); ring.renderOrder = 24;
    for (const m of [glanz, ring]) { m.frustumCulled = false; m.userData.keine_verdeckung = true; objekt.add(m); }
    let huelle = null;
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), V = new THREE.Vector3(), S = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), pos = new THREE.Vector3(), sk = new THREE.Vector3();
    return {
      objekt,
      update(l, info) {
        if (!huelle) huelle = huelleSuchen(objekt, o.requisit, 'tropfen_platzt');
        const T = tropfenVon(huelle);
        if (!T || l < 0) { objekt.visible = false; return; }
        objekt.visible = true;
        T.mitte.getWorldPosition(pos); T.mitte.getWorldScale(sk);
        const R = sk.x;
        T.plus({ weg: true });
        objekt.position.copy(pos);
        const b = Math.max(o.bremsen, 1e-3);
        const weg = o.tempo * (1 - Math.exp(-b * l)) / b, tempo = o.tempo * Math.exp(-b * l);
        for (const { m, T: L } of [klein, dick]) {
          const grob = m === dick.m;
          for (let i = 0; i < L.length; i++) {
            const q = L[i];
            V.copy(q.n).add(q.q).normalize();
            P.copy(q.n).multiplyScalar(R * 0.92 * q.u).addScaledVector(V, weg * q.v * (grob ? 0.42 : 1));
            P.y += 0.05 * Math.sin(l * 1.3 + q.ph);
            const v = tempo * q.v, st = 1 + Math.min(2.6, v * 0.16) * (grob ? 0.25 : 1);         // schnelle Tropfen sind langgezogen
            const s = R * q.s * (0.35 + 0.65 * glatt(l / 0.10)), wb = grob ? 0.16 * Math.sin(l * q.f + q.ph) * Math.exp(-0.5 * l) + 0.05 * Math.sin(l * q.f * 0.6) : 0;
            Q.setFromUnitVectors(up, V);
            m.setMatrixAt(i, M.compose(P, Q, S.set(s * (1 - wb) / Math.sqrt(st), s * st * (1 + wb), s * (1 - wb) / Math.sqrt(st))));
          }
          m.instanceMatrix.needsUpdate = true;
        }
        // Blitz und Ring zur Kamera
        const kb = o.blitz * (1 - glatt(l / 0.45));
        glanz.visible = ring.visible = o.blitz > 0 && l < 1.4;
        if (glanz.visible) {
          for (const m of [glanz, ring]) m.quaternion.copy(info.kamera.quaternion);
          glanz.scale.setScalar(R * (5 + 9 * glatt(l / 0.4))); glanz.material.opacity = klemm(kb);
          const kr = 1 - Math.exp(-2.6 * l); ring.scale.setScalar(R * (2 + 13 * kr)); ring.material.opacity = klemm(0.85 * o.blitz * (1 - glatt(l / 1.2)));
        }
      },
    };
  },
});
