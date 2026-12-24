// Deterministische Partikel: jedes Teilchen ist eine Formel der Zeit (Startwerte aus dem Seed).
// Kein Simulationszustand → jedes Bild lässt sich einzeln und in beliebiger Reihenfolge rechnen.

import * as THREE from 'three';
import { zufall, hash32, clamp } from './zeit.js';
import { hex } from './farben.js';

const FORM_GEO = {};
function formGeometrie(form) {
  if (FORM_GEO[form]) return FORM_GEO[form];
  let g;
  if (form === 'stern' || form === 'funke') {
    const s = new THREE.Shape();
    const n = form === 'funke' ? 4 : 5, r1 = 0.5, r2 = form === 'funke' ? 0.13 : 0.22;
    for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r2 : r1; const a = Math.PI / 2 + (i * Math.PI) / n; const x = Math.cos(a) * r, y = Math.sin(a) * r; if (i) s.lineTo(x, y); else s.moveTo(x, y); }
    g = new THREE.ShapeGeometry(s);
  } else if (form === 'herz') {
    const s = new THREE.Shape();
    s.moveTo(0, -0.45); s.bezierCurveTo(-0.75, 0.05, -0.35, 0.62, 0, 0.22); s.bezierCurveTo(0.35, 0.62, 0.75, 0.05, 0, -0.45);
    g = new THREE.ShapeGeometry(s, 8);
  } else if (form === 'kreis' || form === 'tropfen') g = new THREE.CircleGeometry(0.5, 14);
  else if (form === 'konfetti') g = new THREE.PlaneGeometry(0.6, 1);
  else if (form === 'strich') g = new THREE.BoxGeometry(0.035, 1, 0.035);   // von allen Seiten sichtbar (Regen, Tempo-Linien)
  else if (form === 'wolke') g = new THREE.IcosahedronGeometry(0.5, 2);
  else g = new THREE.PlaneGeometry(1, 1);
  FORM_GEO[form] = g;
  return g;
}

/**
 * o: { anzahl, form ('stern'|'funke'|'herz'|'kreis'|'konfetti'|'strich'|'wolke'|'quadrat'), farben [hex],
 *      leuchten (≥1 = glüht im Bloom), groesse [min,max] m, lebensdauer [min,max] s,
 *      emission ('stoss'|'dauer'), emissions_dauer s, quelle {art 'punkt'|'kugel'|'ring'|'box', radius, groesse [x,y,z]},
 *      richtung [x,y,z], streuung 0..1, tempo [min,max] m/s, schwerkraft m/s² (− = nach unten), bremsen 0..5,
 *      drehung [min,max] rad/s, billboard (true = immer zur Kamera), wackeln (seitliches Schwingen m),
 *      kurve ('standard'|'puff'|'puls'), beleuchtet (true = Standardmaterial), seed }
 */
export function partikel(o) {
  const N = o.anzahl ?? 30;
  const form = o.form || 'kreis';
  const farben = (o.farben && o.farben.length ? o.farben : ['#ffffff']).map((f) => new THREE.Color(hex(f)));
  // beleuchtet: weiche Wölkchen (leicht selbstleuchtend, damit die Schattenseite nicht grau wird)
  const mat = o.beleuchtet
    ? new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, emissive: new THREE.Color(o.eigenlicht_farbe || '#ffffff'), emissiveIntensity: o.eigenlicht ?? 0.45 })
    : new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 1, 1).multiplyScalar(o.leuchten ?? 1), side: THREE.DoubleSide, fog: o.nebel !== false, toneMapped: true });
  const mesh = new THREE.InstancedMesh(formGeometrie(form), mat, N);
  mesh.frustumCulled = false;
  mesh.castShadow = false; mesh.receiveShadow = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const seed = o.seed ?? 1;
  const L = o.lebensdauer || [1, 1.5];
  const G = o.groesse || [0.1, 0.2];
  const T = o.tempo || [0.5, 1];
  const D = o.drehung || [0, 0];
  const per = L[1];
  const richtung = new THREE.Vector3(...(o.richtung || [0, 1, 0])).normalize();
  const g = o.schwerkraft ?? 0;
  const k = o.bremsen ?? 0;
  const dauerEmission = o.emissions_dauer ?? Infinity;

  function teilchen(i, zyklus) {
    const r = zufall(hash32(`${seed}|${i}|${zyklus}`));
    const q = o.quelle || { art: 'punkt' };
    let p;
    if (q.art === 'kugel') { const u = r() * 2 - 1, a = r() * Math.PI * 2, rr = (q.radius ?? 0.5) * Math.cbrt(r()); const s = Math.sqrt(1 - u * u); p = new THREE.Vector3(Math.cos(a) * s * rr, u * rr, Math.sin(a) * s * rr); }
    else if (q.art === 'ring') { const a = r() * Math.PI * 2; p = new THREE.Vector3(Math.cos(a) * (q.radius ?? 0.5), 0, Math.sin(a) * (q.radius ?? 0.5)); }
    else if (q.art === 'box') { const s = q.groesse || [1, 1, 1]; p = new THREE.Vector3((r() - 0.5) * s[0], (r() - 0.5) * s[1], (r() - 0.5) * s[2]); }
    else p = new THREE.Vector3();
    const st = o.streuung ?? 0.5;
    const zuf = new THREE.Vector3(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize();
    const v = richtung.clone().lerp(zuf, st).normalize().multiplyScalar(T[0] + (T[1] - T[0]) * r());
    return {
      p, v,
      leben: L[0] + (L[1] - L[0]) * r(),
      groesse: G[0] + (G[1] - G[0]) * r(),
      farbe: farben[Math.floor(r() * farben.length)],
      dreh: new THREE.Vector3((D[0] + (D[1] - D[0]) * r()) * (r() < 0.5 ? -1 : 1), (D[0] + (D[1] - D[0]) * r()) * (r() < 0.5 ? -1 : 1), (D[0] + (D[1] - D[0]) * r()) * (r() < 0.5 ? -1 : 1)),
      phase: r() * Math.PI * 2,
      start: o.emission === 'stoss' ? r() * (o.stoss_streuung ?? 0.06) : 0,
    };
  }
  // Teilchen pro Zyklus cachen (reine Funktion von i und Zyklus)
  const cache = new Map();
  const hol = (i, z) => { const key = i * 100003 + z; if (!cache.has(key)) { if (cache.size > 4 * N + 64) cache.clear(); cache.set(key, teilchen(i, z)); } return cache.get(key); };

  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e4 = new THREE.Euler(), s4 = new THREE.Vector3(), p4 = new THREE.Vector3();
  const qz = new THREE.Quaternion();
  /** tau = Sekunden seit Effektbeginn; zweites Argument: Kamera oder das info-Objekt eines Effekts ({kamera, …}). */
  function update(tau, kameraOderInfo) {
    const kamera = kameraOderInfo && kameraOderInfo.isCamera ? kameraOderInfo : kameraOderInfo && kameraOderInfo.kamera ? kameraOderInfo.kamera : null;
    let sichtbar = 0;
    for (let i = 0; i < N; i++) {
      let a, t;
      if (o.emission === 'stoss') { t = hol(i, 0); a = tau - t.start; }
      else {
        const off = (i / N) * per;
        if (tau < off) { m4.makeScale(0, 0, 0); mesh.setMatrixAt(i, m4); continue; }
        const z = Math.floor((tau - off) / per);
        a = tau - off - z * per;
        t = hol(i, z);
        if (tau - a > dauerEmission) { m4.makeScale(0, 0, 0); mesh.setMatrixAt(i, m4); continue; }
      }
      if (a < 0 || a > t.leben) { m4.makeScale(0, 0, 0); mesh.setMatrixAt(i, m4); continue; }
      const f = k > 0 ? (1 - Math.exp(-k * a)) / k : a;
      p4.copy(t.p).addScaledVector(t.v, f);
      p4.y += 0.5 * g * a * a;
      if (o.wackeln) p4.x += Math.sin(a * 3 + t.phase) * o.wackeln;
      const u = a / t.leben;
      let s;
      if (o.kurve === 'puff') s = Math.sin(Math.PI * clamp(u * 1.15)) * (0.6 + 0.6 * u);
      else if (o.kurve === 'puls') s = Math.sin(Math.PI * u) * (0.8 + 0.2 * Math.sin(a * 18 + t.phase));
      else s = Math.min(clamp(u / 0.12), 1 - clamp((u - 0.75) / 0.25));
      s *= t.groesse;
      if (o.billboard !== false && kamera) {
        q4.copy(kamera.quaternion);
        qz.setFromAxisAngle(new THREE.Vector3(0, 0, 1), t.dreh.z * a + t.phase);
        q4.multiply(qz);
      } else {
        e4.set(t.dreh.x * a + t.phase, t.dreh.y * a, t.dreh.z * a);
        q4.setFromEuler(e4);
      }
      if (o.streckung) s4.set(s, s * o.streckung, s); else s4.set(s, s, s);
      m4.compose(p4, q4, s4);
      mesh.setMatrixAt(i, m4);
      mesh.setColorAt(i, t.farbe);
      sichtbar++;
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.visible = sichtbar > 0;
  }
  // Farbe einmal setzen, damit instanceColor existiert
  for (let i = 0; i < N; i++) mesh.setColorAt(i, farben[0]);
  return { objekt: mesh, update };
}
