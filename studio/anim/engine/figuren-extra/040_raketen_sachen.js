// Accessoires für Film 040 „There's Only One Drop of Water in Space“ (auch sonst nutzbar), Körper „mensch“:
//   waschmaschinenrakete – das Kind steckt bis zur Hüfte in einer fliegenden Waschmaschine: Bullauge mit kreisendem
//       Seifenwasser, rote Flossen, Düse mit flackernder Flamme (nur wenn die Figur in der Luft ist), eine Wäscheleine
//       mit Socken und Seifenblasen hinterher. Zum Fliegen die Aktionen „fliegen_zu“, „schweben_zu“ oder „schweben“.
//       Farbe der Flossen: extra_farbe (Standard rot)
//   glashelm – durchsichtiger runder Raumhelm mit Ring und Antenne (das Gesicht bleibt frei sichtbar)
// Accessoires mit Bewegung hängen userData.animiere(t) an ihre Gruppe; der Schritt unten ruft das jedes Bild auf
// (reine Funktion der Filmzeit) – so können auch spätere Accessoires flackern, wehen oder blinken.

import { registriereAccessoire, hole } from '../registry.js';
import { THREE, kiste, zylinder, torus, material } from '../bau.js';
import { hellig } from '../farben.js';

const PI = Math.PI;

registriereAccessoire({ name: 'waschmaschinenrakete', aliase: ['waschmaschine_rakete', 'washing_machine_rocket'], ort: 'koerper', beschreibung: 'Fliegende Waschmaschine, in der die Figur bis zur Hüfte steckt: Bullauge, Flossen, Düse mit Flamme (nur in der Luft), Sockenleine und Seifenblasen (Flossen: extra_farbe).', baue: (c, o) => {
  const m = o.masse, k = m.skala;
  const g = new THREE.Group();
  const H = m.huefte * 1.06, B = Math.max(m.torso.b * 1.42, 0.62 * k), T = Math.max(m.torso.t * 2.3, 0.62 * k), y1 = 0.10 * k, y0 = y1 - H;   // Oberkante knapp über der Hüfte
  const box = new THREE.Group(); box.position.y = y0; g.add(box);
  const weiss = '#f4f7fa';
  const kasten = kiste(B, H, T, weiss, { rund: 0.055 * k, rau: 0.35 }); kasten.position.y = H / 2; box.add(kasten);
  // Rand oben (Einstieg) mit Handtuch als Polster
  const rand = kiste(B * 0.94, 0.055 * k, T * 0.94, '#49b6ff', { rund: 0.026 * k, rau: 0.9 }); rand.position.y = H + 0.012 * k; box.add(rand);
  // Bedienfeld: Drehknopf, Knöpfe, Anzeige
  const vz = T / 2 + 0.004 * k;
  const feld = kiste(B * 0.9, H * 0.17, 0.02 * k, '#dfe5ea', { rund: 0.01 * k, schatten: false }); feld.position.set(0, H * 0.86, vz); box.add(feld);
  const knopf = zylinder(0.045 * k, 0.05 * k, 0.045 * k, o.farbe, { segmente: 14, schatten: false }); knopf.rotation.x = PI / 2; knopf.position.set(B * 0.30, H * 0.86, vz + 0.025 * k); box.add(knopf);
  const anzeige = kiste(B * 0.26, H * 0.085, 0.012 * k, '#7dffb0', { rund: 0.004 * k, schatten: false, leuchten: 1.0 }); anzeige.position.set(-B * 0.24, H * 0.86, vz + 0.012 * k); box.add(anzeige);
  for (let i = 0; i < 2; i++) { const b = kiste(0.035 * k, 0.035 * k, 0.03 * k, ['#ffd23f', '#49b6ff'][i], { rund: 0.008 * k, schatten: false }); b.position.set((0.02 + i * 0.065) * k, H * 0.86, vz + 0.015 * k); box.add(b); }
  // Bullauge mit Seifenwasser (Textur dreht sich)
  const R = Math.min(B, H) * 0.31, by = H * 0.42;
  const wasser = c.bau ? c.bau.canvasTextur('waschrakete|wasser', 256, 256, (x) => {
    const v = x.createRadialGradient(128, 128, 10, 128, 128, 128); v.addColorStop(0, '#8fe4ff'); v.addColorStop(1, '#2a86d8'); x.fillStyle = v; x.fillRect(0, 0, 256, 256);
    x.lineWidth = 12; x.strokeStyle = 'rgba(255,255,255,0.65)'; for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(128, 128, 38 + i * 30, i * 2.1, i * 2.1 + 3.4); x.stroke(); }
    const F = ['#ff6b8b', '#ffd23f', '#ffffff', '#ffffff', '#7ddc6a', '#ffffff']; for (let i = 0; i < 6; i++) { const w = i * 1.05; x.fillStyle = F[i]; x.beginPath(); x.arc(128 + Math.cos(w) * 66, 128 + Math.sin(w) * 66, i % 2 ? 13 : 20, 0, 7); x.fill(); }
  }) : null;
  const scheibe = new THREE.Mesh(new THREE.CircleGeometry(R, 32), new THREE.MeshStandardMaterial({ map: wasser, color: 0xffffff, roughness: 0.2, emissive: 0xffffff, emissiveMap: wasser, emissiveIntensity: 0.35 })); scheibe.position.set(0, by, vz + 0.006 * k); box.add(scheibe);
  const ring = torus(R * 1.04, 0.032 * k, '#c5ccd6', { rau: 0.25, metall: 0.35 }); ring.position.set(0, by, vz + 0.014 * k); box.add(ring);
  const glanz = new THREE.Mesh(new THREE.PlaneGeometry(R * 0.5, R * 0.16), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })); glanz.position.set(-R * 0.38, by + R * 0.48, vz + 0.022 * k); glanz.rotation.z = 0.7; box.add(glanz);
  // Flossen (Dreiecke) und Düse
  const dr = new THREE.Shape(); dr.moveTo(0, 0); dr.lineTo(0.27 * k, -0.20 * k); dr.lineTo(0.27 * k, -0.02 * k); dr.lineTo(0, H * 0.52); dr.closePath();
  const fg = new THREE.ExtrudeGeometry(dr, { depth: 0.05 * k, bevelEnabled: true, bevelThickness: 0.01 * k, bevelSize: 0.01 * k, bevelSegments: 1 }); fg.translate(0, 0, -0.025 * k);
  const fm = material(o.farbe, { rau: 0.45 });
  for (const w of [0, PI, -PI / 2]) { const f = new THREE.Mesh(fg, fm); f.castShadow = true; f.rotation.y = w; const a = w === -PI / 2 ? T / 2 : B / 2; f.position.set(Math.cos(w) * a * 0.97, 0.05 * k, -Math.sin(w) * a * 0.97 * (w === -PI / 2 ? -1 : 1)); if (w === -PI / 2) f.position.set(0, 0.05 * k, -a * 0.97), (f.rotation.y = PI / 2); box.add(f); }
  const duese = zylinder(0.13 * k, 0.21 * k, 0.17 * k, '#4d5563', { segmente: 14, metall: 0.4, rau: 0.4 }); duese.position.y = -0.075 * k; box.add(duese);
  // Flamme: Würfel, die nach unten schießen
  const NF = 16, geo = kiste(1, 1, 1, '#ffffff', { rund: 0.12 }).geometry;
  const flamme = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: 0xffffff }), NF); flamme.frustumCulled = false; flamme.castShadow = flamme.receiveShadow = false; flamme.userData.keine_verdeckung = true; box.add(flamme);
  const FF = ['#ffe07a', '#ffb52a', '#ff7a12', '#f2470f'].map((f) => new THREE.Color(f).multiplyScalar(1.35));
  // Seifenblasen hinter der Düse
  const NB = 10, blasen = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), new THREE.MeshStandardMaterial({ color: 0xdff6ff, emissive: 0x8fdcff, emissiveIntensity: 0.4, roughness: 0.05, transparent: true, opacity: 0.5, depthWrite: false }), NB); blasen.frustumCulled = false; blasen.castShadow = blasen.receiveShadow = false; blasen.userData.keine_verdeckung = true; box.add(blasen);
  // Wäscheleine: Seil um den Kasten, hinten wehen drei Socken
  const seil = kiste(B * 1.03, 0.035 * k, T * 1.03, '#d9a35a', { rund: 0.015 * k }); seil.position.y = H * 0.69; box.add(seil);
  const socken = [];
  ['#ff6b8b', '#ffd23f', '#7ddc6a', '#c77dff'].forEach((f, i) => {
    const s = new THREE.Group(); const x = i < 2 ? -B / 2 - 0.01 * k : B / 2 + 0.01 * k; s.position.set(x, H * 0.69, (i % 2 ? -0.42 : 0.10) * T);
    const rohr = kiste(0.05 * k, 0.17 * k, 0.085 * k, f, { rund: 0.02 * k }); rohr.position.y = -0.085 * k; s.add(rohr);
    const fuss = kiste(0.052 * k, 0.07 * k, 0.15 * k, f, { rund: 0.025 * k }); fuss.position.set(0, -0.16 * k, 0.035 * k); s.add(fuss);
    const bund = kiste(0.056 * k, 0.035 * k, 0.092 * k, '#ffffff', { rund: 0.01 * k }); bund.position.y = -0.02 * k; s.add(bund);
    box.add(s); socken.push({ s, ph: i * 1.7, sei: Math.sign(x) });
  });
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3(), C = new THREE.Color(), W = new THREE.Vector3();
  g.userData.animiere = (t, luft) => {
    scheibe.rotation.z = -t * 5.2;
    kasten.rotation.z = 0; box.rotation.z = 0.012 * Math.sin(t * 31) * luft; box.position.x = 0.004 * k * Math.sin(t * 47) * luft;          // wackelt wie im Schleudergang
    for (const q of socken) { q.s.rotation.z = q.sei * (0.10 + 0.42 * luft + 0.13 * Math.sin(t * 6 + q.ph)); q.s.rotation.x = 0.22 * Math.sin(t * 5 + q.ph * 2) * (0.3 + 0.7 * luft); }
    for (let i = 0; i < NF; i++) {
      const u = (((t * 3.1 + i / NF) % 1) + 1) % 1, w = i * 2.4;
      const s = k * luft * 0.22 * (1.0 - 0.85 * u) * (0.85 + 0.15 * Math.sin(t * 23 + i));
      P.set(Math.cos(w) * 0.055 * k * (1 - 0.4 * u), (-0.17 - 0.62 * u) * k, Math.sin(w) * 0.055 * k * (1 - 0.4 * u)); Q.setFromEuler(E.set(w, w + u * 2, 0));
      flamme.setMatrixAt(i, M.compose(P, Q, S.setScalar(Math.max(1e-5, s)))); const q = u * 3, j = Math.min(2, Math.floor(q)); flamme.setColorAt(i, C.copy(FF[j]).lerp(FF[j + 1], q - j));
    }
    flamme.instanceMatrix.needsUpdate = true; if (flamme.instanceColor) flamme.instanceColor.needsUpdate = true;
    for (let i = 0; i < NB; i++) {
      const u = (((t * 0.55 + i / NB) % 1) + 1) % 1, w = i * 2.39996;
      const s = k * luft * (0.022 + 0.03 * ((i * 37) % 10) / 10) * Math.min(1, u * 6) * Math.min(1, (1 - u) * 5);
      P.set(Math.cos(w) * (0.16 + 0.35 * u) * k, (-0.35 - 1.0 * u) * k, Math.sin(w) * (0.16 + 0.35 * u) * k); blasen.setMatrixAt(i, M.compose(P, Q.identity(), S.setScalar(Math.max(1e-5, s))));
    }
    blasen.instanceMatrix.needsUpdate = true;
  };
  g.userData.luft = () => { g.getWorldPosition(W); return W.y - m.huefte; };
  g.userData.animiere(0, 0);
  return g;
} });

const HELM_VS = 'varying vec3 vN; varying vec3 vV; varying vec3 vO; void main(){ vO = normalize(position); vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }';
const HELM_FS = `
varying vec3 vN; varying vec3 vV; varying vec3 vO;
void main(){
  float c = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
  float rand = pow(1.0 - c, 3.4);
  float fleck = smoothstep(0.90, 0.94, dot(normalize(vO), normalize(vec3(-0.52, 0.62, 0.58)))) * (1.0 - smoothstep(0.975, 0.985, dot(normalize(vO), normalize(vec3(-0.44, 0.60, 0.66)))));
  float fleck2 = smoothstep(0.985, 0.992, dot(normalize(vO), normalize(vec3(0.55, -0.30, 0.78))));
  vec3 col = mix(vec3(0.72, 0.90, 1.0), vec3(1.0), fleck + fleck2) * 1.12;
  gl_FragColor = vec4(col, clamp(0.015 + rand * 0.72 + fleck * 0.55 + fleck2 * 0.45, 0.0, 0.9));
}`;

registriereAccessoire({ name: 'glashelm', aliase: ['raumhelm', 'weltraumhelm', 'space_helmet'], ort: 'kopf', beschreibung: 'Durchsichtiger runder Raumhelm mit Ring und kleiner Antenne; Gesicht und Haare bleiben sichtbar.', baue: (c, o) => {
  const K = o.kopf, s = c.skala;
  const g = new THREE.Group();
  const R = Math.max(K.b, K.h, K.t) * 0.86;
  const glas = new THREE.Mesh(new THREE.SphereGeometry(R, 40, 28), new THREE.ShaderMaterial({ vertexShader: HELM_VS, fragmentShader: HELM_FS, transparent: true, depthWrite: false, fog: false }));
  glas.position.y = K.mitte + 0.03 * s; glas.renderOrder = 6; g.add(glas);
  const kragen = torus(R * 0.62, 0.045 * s, '#f4f7fa', { rau: 0.4 }); kragen.rotation.x = PI / 2; kragen.position.y = K.mitte - R * 0.77; g.add(kragen);
  const rot = torus(R * 0.60, 0.030 * s, o.farbe, { rau: 0.4 }); rot.rotation.x = PI / 2; rot.position.y = K.mitte - R * 0.85; g.add(rot);
  const stab = zylinder(0.010 * s, 0.010 * s, 0.16 * s, '#8c93a0', { segmente: 6, schatten: false }); stab.position.set(R * 0.45, K.mitte + R * 0.88 + 0.06 * s, 0); stab.rotation.z = -0.35; g.add(stab);
  const licht = kiste(0.055 * s, 0.055 * s, 0.055 * s, '#ffd23f', { rund: 0.012 * s, schatten: false, eigen: true, leuchten: 1.2 }); licht.position.set(R * 0.45 + 0.030 * s, K.mitte + R * 0.88 + 0.15 * s, 0); licht.rotation.set(0.6, 0.6, 0); g.add(licht);
  g.traverse((q) => { if (q.isMesh) q.userData.keine_verdeckung = true; });
  g.userData.animiere = (t) => { licht.scale.setScalar(1 + 0.28 * Math.max(0, Math.sin(t * 6.5))); };
  return g;
} });

// ---------------------------------------------------------------- Zeit-Schritt für Accessoires mit userData.animiere(t, luft)
const mensch = hole('koerper', 'mensch');
if (!mensch) throw new Error('040_raketen_sachen.js: Körper „mensch“ fehlt (engine/figuren.js muss zuerst geladen sein).');
const baueVorher = mensch.baue;
mensch.baue = (ctx, a) => {
  const fig = baueVorher(ctx, a);
  const L = [];
  for (const gr of [fig.gelenke.koerper, fig.gelenke.kopf]) for (const k of gr.children) if (k.userData.animiere) L.push(k);
  if (!L.length) return fig;
  if (L.some((k) => k.userData.luft)) for (const b of [fig.gelenke.bein_r, fig.gelenke.bein_l]) b.visible = false;     // die Beine stecken in der Maschine
  const setzeGesicht = fig.setzeGesicht;
  fig.setzeGesicht = (P, t) => {
    setzeGesicht(P, t);
    for (const k of L) { const h = k.userData.luft ? k.userData.luft() : 0; k.userData.animiere(t, h < 0.12 ? 0 : h > 0.45 ? 1 : (h - 0.12) / 0.33); }
  };
  return fig;
};
