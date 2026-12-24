// Effekt „lichtstrahl“ (dazugekommen am 23.12.2026 für Film 081 „The Gods Made My Match“ – allgemein nutzbar):
//   weicher Lichtstrahl aus dem Himmel bis auf einen Punkt am Boden – heller Kern, weicher Rand, Lichtfleck am
//   Boden, Staub im Licht, sanftes Pulsieren. Er wächst von oben herab („aufbau“), bleibt bis „bis“ und blendet
//   danach weich aus („ausblenden“). Farbe frei: rot für den Brief der Götter, gold für Wunder.
//
// Technik: zwei offene Zylinder (Hülle und Kern) mit eigenem additivem Shader – hell, wo man frontal durch das
// Licht schaut, zum Rand hin weich auslaufend, oben ins Nichts verblassend; die Vorderkante des Aufbaus ist eine
// Uniform (keine Geometrie-Änderung). Staub = Instanzen mit weicher Textur, zur Kamera gedreht. Alles ist eine
// reine Funktion der Zeit (Zufall nur aus ctx.zufall beim Erzeugen).

import { registriereEffekt } from '../registry.js';
import { clamp, EASING } from '../zeit.js';

const PI = Math.PI;

const STRAHL_VS = `
uniform float hoehe;
varying vec3 vN;
varying vec3 vV;
varying float vY;
varying float vA;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * normal);
  vV = cameraPosition - wp.xyz;
  vY = clamp(position.y / hoehe, 0.0, 1.0);
  vA = atan(position.x, position.z);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const STRAHL_FS = `
uniform vec3 farbe;
uniform float staerke;
uniform float front;
uniform float zeit;
uniform float weich;
uniform float hoehe;
varying vec3 vN;
varying vec3 vV;
varying float vY;
varying float vA;
void main() {
  // waagrecht betrachtet: frontal durch das Licht hell, zum Rand weich auslaufend
  vec2 n = normalize(vN.xz + vec2(1e-5, 0.0));
  vec2 v = normalize(vV.xz + vec2(0.0, 1e-5));
  float mitte = pow(abs(dot(n, v)), weich);
  // oben ins Nichts verblassen, am Fuß etwas heller
  float oben = 1.0 - smoothstep(0.45, 1.0, vY);
  float fuss = 1.0 + 0.35 * (1.0 - smoothstep(0.0, 0.06, vY));
  // Aufbau von oben: sichtbar ab der Vorderkante, die Kante selbst glüht kurz
  float kante = 0.6 / hoehe;
  float da = smoothstep(front - kante, front + kante, vY);
  float spitze = front > 0.002 ? 0.8 * exp(-pow((vY - front) / (2.0 * kante), 2.0)) : 0.0;
  // ruhiges Flimmern: Lichtfäden, die langsam nach unten fließen
  float faeden = 0.9 + 0.1 * sin(vA * 7.0 + zeit * 0.8) * sin(vY * hoehe * 0.35 + zeit * 3.5);
  // ganz nah an der Kamera (oder wenn sie im Strahl steht) ausblenden – sonst wird das ganze Bild weiß
  float nah = smoothstep(0.15, 1.2, length(vV));
  float a = staerke * nah * mitte * oben * (fuss * faeden * da + spitze * da);
  gl_FragColor = vec4(farbe, clamp(a, 0.0, 3.0));
}`;

function strahlMaterial(THREE, farbe, hoehe, weich) {
  return new THREE.ShaderMaterial({
    uniforms: {
      farbe: { value: new THREE.Color(farbe) }, staerke: { value: 0 }, front: { value: 1 }, zeit: { value: 0 },
      weich: { value: weich }, hoehe: { value: hoehe },
    },
    vertexShader: STRAHL_VS, fragmentShader: STRAHL_FS,
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false,
  });
}

/** Weicher runder Fleck (für Boden-Lichtfleck und Staub), gecacht über bau.canvasTextur. */
function fleckTextur(ctx, schluessel, innen) {
  return ctx.bau.canvasTextur(`lichtstrahl|${schluessel}`, 128, 128, (x) => {
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(innen, 'rgba(255,255,255,0.55)');
    g.addColorStop(Math.min(0.95, innen + 0.35), 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  });
}

registriereEffekt({
  name: 'lichtstrahl', aliase: ['himmelsstrahl', 'lichtsaeule', 'light_beam', 'beam'],
  beschreibung: 'Weicher Lichtstrahl vom Himmel auf einen Punkt am Boden („an“ oder „pos“): heller Kern, weicher Rand, Lichtfleck am Boden, Staub im Licht, sanftes Pulsieren – wächst von oben herab („aufbau“) und blendet nach „bis“ weich aus (roter Brief der Götter: "farbe": "#e0403a"; Wunder: gold).',
  standard_dauer: 3, braucht_ort: true, nachlauf: 5, versatz_y: 0,
  parameter: {
    farbe: { typ: 'farbe', standard: '#ffd36b', beschreibung: 'Farbe des Lichts (Gold; rot wie im Vorschaubild: "#e0403a")' },
    radius: { typ: 'zahl', min: 0.1, max: 20, standard: 0.9, beschreibung: 'Radius des Strahls am Boden (m); oben etwas schmaler' },
    hoehe: { typ: 'zahl', min: 2, max: 120, standard: 45, beschreibung: 'Höhe des Strahls (m) – nach oben läuft er weich aus' },
    aufbau: { typ: 'zahl', min: 0, max: 10, standard: 0.6, beschreibung: 'Sekunden, bis der Strahl von oben den Boden erreicht (0 = sofort ganz da)' },
    pulsieren: { typ: 'zahl', min: 0, max: 1, standard: 0.25, beschreibung: 'sanftes Pulsieren der Helligkeit (0 = ruhig)' },
    staub: { typ: 'ganzzahl', min: 0, max: 600, standard: 70, beschreibung: 'Staubteilchen, die im Licht schweben' },
    helligkeit: { typ: 'zahl', min: 0.1, max: 4, standard: 1, beschreibung: 'Leuchtkraft (1 = Kern glüht leicht; nachts reicht 0.7)' },
    licht: { typ: 'zahl', min: 0, max: 4, standard: 1, beschreibung: 'farbiges Licht auf Boden und Figuren rund um den Fuß (0 = keins, spart Rechenzeit)' },
    boden: { typ: 'bool', standard: true, beschreibung: 'Fuß des Strahls auf dem Boden (y = 0) mit Lichtfleck – false: endet genau am Ziel, ohne Fleck (z. B. „pos“ in Höhe eines schwebenden Briefs wie im Vorschaubild)' },
    ausblenden: { typ: 'zahl', min: 0.05, max: 5, standard: 0.6, beschreibung: 'Sekunden zum Ausblenden nach „bis“' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const r = ctx.zufall;
    const H = o.hoehe, R = o.radius;
    const g = new THREE.Group();
    const inner = new THREE.Group();
    g.add(inner);

    // Hülle (breit, weich) und Kern (schmal, hell, fast weiß)
    const huelleGeo = new THREE.CylinderGeometry(R * 1.05, R * 1.5, H, 40, 1, true); huelleGeo.translate(0, H / 2, 0);
    const kernGeo = new THREE.CylinderGeometry(R * 0.32, R * 0.5, H, 32, 1, true); kernGeo.translate(0, H / 2, 0);
    const huelleMat = strahlMaterial(THREE, o.farbe, H, 2.2);
    const kernFarbe = new THREE.Color(o.farbe).lerp(new THREE.Color('#ffffff'), 0.12);
    const kernMat = strahlMaterial(THREE, kernFarbe, H, 3.0);
    const teile = [new THREE.Mesh(huelleGeo, huelleMat), new THREE.Mesh(kernGeo, kernMat)];
    for (const m of teile) { m.castShadow = false; m.receiveShadow = false; m.frustumCulled = false; m.userData.keine_verdeckung = true; inner.add(m); }

    // Lichtfleck am Boden
    const fleckMat = new THREE.MeshBasicMaterial({ map: fleckTextur(ctx, 'boden', 0.28), color: new THREE.Color(o.farbe), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const fleck = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), fleckMat);
    fleck.rotation.x = -PI / 2; fleck.position.y = 0.03; fleck.scale.setScalar(R * 4.2);
    fleck.castShadow = false; fleck.receiveShadow = false; fleck.userData.keine_verdeckung = true;
    if (o.boden) inner.add(fleck);

    // farbiges Licht rund um den Fuß
    const licht = o.licht > 0 ? new THREE.PointLight(new THREE.Color(o.farbe), 0, Math.max(6, R * 9), 2) : null;
    if (licht) { licht.position.set(0, Math.min(2.2, 0.6 + R), 0); inner.add(licht); }

    // Staub im Licht: schwebt langsam abwärts, kreist ein wenig, funkelt
    const N = o.staub;
    let staub = null;
    const P = [];
    if (N > 0) {
      const staubHoehe = Math.min(H * 0.8, 6 + 6 * R);
      for (let i = 0; i < N; i++) {
        P.push({ rr: R * 1.15 * Math.sqrt(r()), a: r() * 2 * PI, y: r() * staubHoehe, w: (r() - 0.5) * 0.5, sinken: 0.05 + r() * 0.12, ph: r() * 2 * PI, tw: 1.2 + r() * 3, gr: 0.6 + r() * 0.8 });
      }
      const mat = new THREE.MeshBasicMaterial({ map: fleckTextur(ctx, 'staub', 0.18), color: 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
      staub = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat, N);
      staub.frustumCulled = false; staub.castShadow = false; staub.receiveShadow = false; staub.userData.keine_verdeckung = true;
      staub.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      staub.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
      const hell = new THREE.Color(o.farbe).lerp(new THREE.Color('#ffffff'), 0.55);
      for (let i = 0; i < N; i++) staub.setColorAt(i, hell);
      staub.userData.hoehe = staubHoehe;
      inner.add(staub);
    }
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), V = new THREE.Vector3(), W = new THREE.Vector3();
    const elternQ = new THREE.Quaternion(), null4 = new THREE.Matrix4().makeScale(0, 0, 0);
    const C = new THREE.Color(), hellStaub = new THREE.Color(o.farbe).lerp(new THREE.Color('#ffffff'), 0.55);

    return {
      objekt: g,
      update(l, info) {
        const D = Math.max(info.dauer, 1e-3);
        inner.position.y = o.boden ? -g.position.y : 0;
        g.updateMatrixWorld(true);   // Staub rechnet in Weltkoordinaten – nie mit der Lage aus einem anderen Bild
        const ein = o.aufbau > 0 ? EASING.raus(clamp(l / o.aufbau)) : 1;          // 0 = noch oben, 1 = am Boden
        const aus = 1 - EASING.sanft(clamp((l - D) / o.ausblenden));
        const p = o.pulsieren;
        const puls = 1 + p * (0.3 * Math.sin(2 * PI * 0.8 * l) + 0.12 * Math.sin(2 * PI * 2.1 * l + 1.3));
        // steht die Kamera im Strahl oder direkt daneben, leiser (sonst überstrahlt er das ganze Bild)
        const kam0 = info.kamera;
        const dKam = kam0 ? Math.hypot(kam0.position.x - g.position.x, kam0.position.z - g.position.z) : 99;
        const imStrahl = 0.35 + 0.65 * EASING.sanft(clamp((dKam - 0.7 * R) / (0.7 * R)));
        const k = aus * puls * o.helligkeit * imStrahl;
        g.visible = aus > 0.002;
        if (!g.visible) return;
        const front = 1 - ein;
        huelleMat.uniforms.staerke.value = 0.2 * k; kernMat.uniforms.staerke.value = 0.55 * k;
        for (const m of [huelleMat, kernMat]) { m.uniforms.front.value = front; m.uniforms.zeit.value = l; }
        const amBoden = EASING.sanft(clamp((ein - 0.8) / 0.2));
        fleckMat.opacity = Math.min(1, 0.85 * k * amBoden);
        fleck.scale.setScalar(R * 4.2 * (0.85 + 0.15 * amBoden) * (1 + 0.04 * (puls - 1)));
        if (licht) licht.intensity = 7 * o.licht * k * amBoden;
        if (staub) {
          const kam = info.kamera;
          if (staub.parent) staub.parent.getWorldQuaternion(elternQ).invert(); else elternQ.identity();
          const hS = staub.userData.hoehe;
          const yFront = front * H;
          let n = 0;
          for (let i = 0; i < N; i++) {
            const s = P[i];
            const y = ((s.y - s.sinken * l) % hS + hS) % hS;
            if (y < yFront) { staub.setMatrixAt(i, null4); continue; }
            const a = s.a + s.w * l;
            const x = Math.sin(a) * s.rr + 0.03 * Math.sin(l * 0.9 + s.ph), z = Math.cos(a) * s.rr + 0.03 * Math.cos(l * 0.7 + s.ph);
            V.set(x, y, z);
            W.copy(V).applyMatrix4(staub.matrixWorld);
            const d = kam ? W.distanceTo(kam.position) : 5;
            const rand = Math.min(1, y / 0.4, (hS - y) / (0.25 * hS));
            const sz = Math.max(0.012, Math.min(0.22, 0.007 * d)) * s.gr * Math.max(0, rand);
            if (sz <= 1e-4) { staub.setMatrixAt(i, null4); continue; }
            if (kam) Q.copy(elternQ).multiply(kam.quaternion); else Q.identity();
            S.set(sz, sz, sz);
            M.compose(V, Q, S); staub.setMatrixAt(i, M);
            const funkeln = 0.45 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(l * s.tw + s.ph), 3);
            staub.setColorAt(i, C.copy(hellStaub).multiplyScalar(funkeln * aus * 1.6));
            n++;
          }
          staub.instanceMatrix.needsUpdate = true;
          if (staub.instanceColor) staub.instanceColor.needsUpdate = true;
          staub.visible = n > 0;
        }
      },
    };
  },
});
