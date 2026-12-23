// „Gezeichnet“-Look für Figuren aus Film 013 „In dieser Stadt wird jede Zeichnung lebendig“ (Teile 2 und 3):
// So sieht man immer, welcher Buddy gezeichnet ist und welcher echt. Diese Datei registriert NICHTS – sie wird
// von 013_welpe.js (Parameter „gezeichnet“) und 013_kritzelhund.js importiert (und vom Lader harmlos mitgeladen).
// Beim Import kein DOM/WebGL: alles läuft erst beim Bau der Figur im Browser.
//
//   zeichenStil(THREE, fig, o)   macht aus einer fertig gebauten Figur eine lebendige Buntstift-Zeichnung:
//     · Bleistift-Umriss: jede Fläche bekommt einen dunklen Grafit-Rand (umgestülpte Hülle, unbeleuchtet),
//     · Buntstift-Schraffur: kurze schräge Striche je Fläche und Papierkörnung auf allen Farben (Shader in Objekt-
//       Koordinaten – die Striche kleben am Körper; zu feine Striche blenden weich aus, kein Flimmern in der Totale),
//     · Papier-Leuchten: die Farben glühen ein wenig von selbst (magisch, auch in der Dämmerung gut zu sehen),
//     · „Linien-Zittern“ wie im Trickfilm: die Umrisse wackeln 8-mal pro Sekunde ein kleines bisschen,
//     · auf Wunsch (Kinderzeichnung) „über den Rand gemalt“ und doppelte Krakel-Linien.
//   Liefert { aktualisiere(t) } – die Figur ruft es in setzeGesicht() (jedes Bild) auf; reine Funktion der Zeit.
//
//   o: { staerke (0..1: wie deutlich gezeichnet), dicke (Strichbreite in m), strich (Farbe), zittern (0..1),
//        leuchten (0..1), daneben (m: so weit ist der Umriss gegen die Farbe verrutscht), doppelt (0..1: zweite,
//        verrutschte Krakel-Linie), schraffur (0..1), seed (Zahl) }
//
// Andere Effekte merken davon nichts Falsches: Umriss-Hüllen tragen userData.keine_box (Umriss-Rechnungen von
// countdown/zeichnung_lebt/wuerfel_zerfall), keine_farbe (Würfelfarben) und keine_verdeckung (Kamera-Sicht).

const STIL_CACHE = new Map();

function hash01(a, b = 0, c = 0) {
  let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(c | 0, 2246822519)) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

/** Schraffur-Shader in ein (geklontes) Standard-Material einbauen. */
function stilMaterial(THREE, basis, o) {
  const key = `${basis.uuid}|${o.schraffur.toFixed(2)}|${o.leuchten.toFixed(2)}|${o.koernung.toFixed(2)}`;
  if (STIL_CACHE.has(key)) return STIL_CACHE.get(key);
  const m = basis.clone();
  m.roughness = Math.max(m.roughness ?? 0.8, 0.88);
  m.metalness = Math.min(m.metalness ?? 0, 0.15);          // Buntstift-Gold glänzt nicht wie Metall
  if (o.leuchten > 0) {
    m.emissive = m.color.clone();
    m.emissiveIntensity = 0.16 * o.leuchten;
  }
  const S = o.schraffur.toFixed(3), K = o.koernung.toFixed(3);
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vStrichPos;\nvarying vec3 vStrichN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvStrichPos = position;\nvStrichN = normal;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vStrichPos;
varying vec3 vStrichN;
float strichHash(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
  {
    // Buntstift-Striche: kurze schräge Striche (≈ 1.7 cm Abstand) in der Ebene der jeweiligen Fläche, jeder Strich
    // etwas anders kräftig, manche fehlen (Papier blitzt durch); dazu helle Papierkörnung. Zu fein → weich aus.
    vec3 an = abs(normalize(vStrichN));
    vec2 uv = an.z >= max(an.x, an.y) ? vStrichPos.xy : (an.x >= an.y ? vStrichPos.zy : vStrichPos.xz);
    uv *= 60.0;
    float ph = uv.x * 0.766 + uv.y * 0.643;
    float laengs = -uv.x * 0.643 + uv.y * 0.766;
    float idx = floor(ph);
    float seg = floor(laengs * 0.3 + strichHash(vec2(idx, 3.1)) * 9.0);
    float zuf = strichHash(vec2(idx, seg));
    float w = fwidth(ph);
    float f = abs(fract(ph) - 0.5) * 2.0;
    float b = 0.3 + 0.28 * zuf;
    float linie = (1.0 - smoothstep(b - w, b + w, f)) * step(0.22, zuf);
    float sicht = 1.0 - smoothstep(0.25, 0.6, w);
    vec2 kq = floor(uv * 7.0);
    float korn = strichHash(kq);
    float kornSicht = 1.0 - smoothstep(0.2, 0.7, fwidth(uv.x * 7.0) + fwidth(uv.y * 7.0));
    diffuseColor.rgb *= 1.0 - ${S} * (0.16 + 0.14 * zuf) * linie * sicht;
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.985, 0.95), ${K} * step(0.9, korn) * kornSicht * 0.5);
  }`);
  };
  m.customProgramCacheKey = () => `013_strich_${S}_${K}`;
  STIL_CACHE.set(key, m);
  return m;
}

const UMRISS_CACHE = new Map();
function umrissMaterial(THREE, farbe) {
  if (UMRISS_CACHE.has(farbe)) return UMRISS_CACHE.get(farbe);
  const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(farbe), side: THREE.BackSide });
  UMRISS_CACHE.set(farbe, m);
  return m;
}

/** Soll dieses Mesh gezeichnet werden? (Gesichtsflächen, Symbole, Effekte und schon gebaute Hüllen nicht) */
function zeichenbar(o) {
  if (!o.isMesh || o.isInstancedMesh || o.userData.umriss013 || o.userData.effekt013) return false;
  const m = Array.isArray(o.material) ? o.material[0] : o.material;
  if (!m || !m.isMeshStandardMaterial) return false;
  if (m.transparent || m.depthWrite === false) return false;      // Gesichter, Tränen, Glas
  return true;
}

/**
 * Figur (Ergebnis von baue…) in eine lebendige Zeichnung verwandeln. Muss NACH allen eigenen Teilen der Figur
 * aufgerufen werden (Halsband, Ohren …). Liefert { aktualisiere(t), huellen }.
 */
export function zeichenStil(THREE, fig, o0 = {}) {
  const o = {
    staerke: Math.max(0, Math.min(1, o0.staerke ?? 1)), dicke: o0.dicke ?? 0.011, strich: o0.strich || '#2a2422',
    zittern: o0.zittern ?? 0.5, leuchten: o0.leuchten ?? 0.6, daneben: o0.daneben ?? 0, doppelt: o0.doppelt ?? 0,
    schraffur: o0.schraffur ?? 1, koernung: o0.koernung ?? 1, seed: o0.seed ?? 1,
  };
  const st = o.staerke;
  const huellen = [];
  if (st <= 0.001) return { aktualisiere() {}, huellen };
  const meshes = [];
  fig.wurzel.traverse((x) => { if (zeichenbar(x)) meshes.push(x); });
  const strichMat = umrissMaterial(THREE, o.strich);
  const d = o.dicke * (0.35 + 0.65 * st);
  const V = new THREE.Vector3(), C = new THREE.Vector3();
  meshes.forEach((mesh, i) => {
    // 1) Buntstift-Material (eigener Klon, gecacht je Grundmaterial – das Original bleibt unberührt)
    if (Array.isArray(mesh.material)) mesh.material = mesh.material.map((m) => (m.isMeshStandardMaterial ? stilMaterial(THREE, m, { schraffur: o.schraffur * st, leuchten: o.leuchten * st, koernung: o.koernung * st }) : m));
    else mesh.material = stilMaterial(THREE, mesh.material, { schraffur: o.schraffur * st, leuchten: o.leuchten * st, koernung: o.koernung * st });
    // 2) Grafit-Umriss (umgestülpte Hülle um die Mitte der Form)
    const g = mesh.geometry;
    if (!g.boundingBox) g.computeBoundingBox();
    const bb = g.boundingBox;
    if (!bb || bb.isEmpty()) return;
    bb.getSize(V); bb.getCenter(C);
    if (Math.min(V.x, V.y, V.z) < 1e-4) return;              // flache Teile (Flächen) bekommen keinen Rand
    const lagen = o.doppelt > 0.05 ? 2 : 1;
    for (let k = 0; k < lagen; k++) {
      const h = new THREE.Mesh(g, strichMat);
      h.castShadow = false; h.receiveShadow = false;
      h.userData.umriss013 = true; h.userData.keine_box = true; h.userData.keine_farbe = true; h.userData.keine_verdeckung = true;
      h.renderOrder = mesh.renderOrder;
      const dk = k === 0 ? d : d * 0.55;
      const basis = { vx: V.x, vy: V.y, vz: V.z, cx: C.x, cy: C.y, cz: C.z };
      // verrutscht: Umriss gegen die Farbe verschoben (über den Rand gemalt) bzw. zweite Krakel-Linie
      const r1 = hash01(o.seed, i, 11 + k), r2 = hash01(o.seed, i, 23 + k), r3 = hash01(o.seed, i, 37 + k);
      const weg = k === 0 ? o.daneben : o.doppelt * 0.018 + o.daneben * 0.5;
      const ver = new THREE.Vector3((r1 - 0.5) * 2, (r2 - 0.5) * 1.2, (r3 - 0.5) * 2).multiplyScalar(weg);
      const dreh = k === 0 ? 0 : (r2 - 0.5) * 0.16 * o.doppelt;
      h.userData.stil = { basis, ver, dreh, i, k, dk };
      mesh.add(h);
      huellen.push(h);
    }
  });
  const setze = (h, kf) => {
    const { basis: b, ver, dreh, i, k, dk } = h.userData.stil;
    let jx = 0, jy = 0, jz = 0, js = 0;
    if (o.zittern > 0 && kf != null) {
      const a = o.zittern * dk;
      jx = (hash01(o.seed + 7, i * 3 + k, kf) - 0.5) * 0.7 * a;
      jy = (hash01(o.seed + 11, i * 3 + k, kf) - 0.5) * 0.7 * a;
      jz = (hash01(o.seed + 13, i * 3 + k, kf) - 0.5) * 0.7 * a;
      js = (hash01(o.seed + 17, i * 3 + k, kf) - 0.5) * 0.6 * a;
    }
    // Hülle = Form + Strichbreite (dk, zitternd um js) auf jeder Seite
    const w = dk + js;
    const sx = (b.vx + 2 * w) / b.vx, sy = (b.vy + 2 * w) / b.vy, sz = (b.vz + 2 * w) / b.vz;
    h.scale.set(sx, sy, sz);
    h.position.set(b.cx * (1 - sx) + ver.x + jx, b.cy * (1 - sy) + ver.y + jy, b.cz * (1 - sz) + ver.z + jz);
    h.rotation.set(0, dreh * 0.5, dreh);
  };
  for (const h of huellen) setze(h, null);
  let letzt = null;
  return {
    huellen,
    /** jedes Bild aufrufen (reine Funktion der Zeit): Linien-Zittern im 8er-Takt */
    aktualisiere(t) {
      if (!(o.zittern > 0)) return;
      const kf = Math.floor((t + 1e-6) * 8);
      if (kf === letzt) return;
      letzt = kf;
      for (const h of huellen) setze(h, kf);
    },
  };
}

/** Teile, die als Halsband/Marke markiert sind (für den Effekt „marke_leuchten“). */
export function markiere(obj, art) {
  obj.traverse((x) => { if (x.isMesh) x.userData[art] = true; });
  return obj;
}
