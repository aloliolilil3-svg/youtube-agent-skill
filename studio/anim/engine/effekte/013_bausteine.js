// Bausteine für die Effekte von Film 013 „In dieser Stadt wird jede Zeichnung lebendig“ (zeichnen, zeichnung_lebt,
// countdown, wuerfel_zerfall). Diese Datei registriert NICHTS – sie wird nur importiert (und vom Lader harmlos
// mitgeladen). Beim Import kein DOM/WebGL: alles läuft erst in erzeuge()/update().
//
//   BLEIBT                         Nachlauf „bis zum Szenenende aktiv“
//   szeneVon(obj)                  Gruppe der Szene, in der obj hängt
//   zielSuchen(obj, ref, effekt)   Requisit-Hülle („requisit:<id>“) oder Figur-Wurzel („figur:<id>“) – mit Fehlermeldung
//   teileVon(wurzel)               Meshes + Umrisse in Koordinaten der Wurzel (jedes Bild neu, deterministisch)
//   lokaleBox(wurzel)              Umriss (Box3) aller sichtbaren Meshes in Koordinaten der Wurzel
//   weltMatrix(ziel), weltBox(ziel, box, aus)  Weltmatrix (Requisiten mit Grundgröße) und Box in Weltkoordinaten
//   basisSkala(huelle)             Grundgröße einer Requisit-Hülle (beim ersten Zugriff gemerkt)
//   farbenVon(wurzel)              typische Farben eines Objekts (nach Größe gewichtet)
//   tex(ctx, name)                 weiche Texturen: 'glanz', 'funke', 'ring', 'strahlen'
//   leuchtWolke(ctx, n, o, bahn)   viele additive Leucht-Teilchen (zur Kamera gedreht) mit eigener Bahn
//   wuerfelWolke(ctx, n, o, bahn)  viele kleine beleuchtete Würfel mit eigener Farbe (leicht selbstleuchtend)
//   feder(t, ueber)                gedämpfte Feder 0 → 1 mit Überschwingen (Plopp)

export const BLEIBT = 1e6;

export const glatt = (x) => { const u = x < 0 ? 0 : x > 1 ? 1 : x; return u * u * (3 - 2 * u); };
export const klemm = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);

/** Gruppe der Szene (Name „szene:…“), in der obj hängt. */
export function szeneVon(obj) {
  let g = obj.parent;
  while (g && !(g.name || '').startsWith('szene:')) g = g.parent;
  return g;
}

/** Ziel-Objekt einer ID: { art: 'requisit'|'figur', obj, id }. ref darf „figur.teil“ sein (Teil wird ignoriert). */
export function zielSuchen(obj, ref, effekt) {
  const id = String(ref).split('.')[0];
  const g = szeneVon(obj);
  if (!g) throw new Error(`Effekt „${effekt}“: keine Szene gefunden.`);
  const r = g.getObjectByName(`requisit:${id}`);
  if (r) return { art: 'requisit', obj: r, id };
  const f = g.getObjectByName(`figur:${id}`);
  if (f) return { art: 'figur', obj: f, id };
  throw new Error(`Effekt „${effekt}“: „${id}“ ist in dieser Szene weder Requisit noch Figur (unter "requisiten" bzw. "figuren" der Szene anlegen).`);
}

/**
 * Teile (Meshes) unter wurzel mit ihrer Matrix relativ zur Wurzel und ihrem Umriss – jedes Bild neu berechnet
 * (reine Funktion der aktuellen Pose, also deterministisch). Liefert { teile: [{mesh, box}], box } in Wurzel-Koordinaten.
 */
export function teileVon(THREE, wurzel) {
  const box = new THREE.Box3();
  const teile = [];
  const geh = (o, m) => {
    for (const k of o.children) {
      if (k.visible === false || k.userData.effekt013) continue;
      k.updateMatrix();
      const mk = m.clone().multiply(k.matrix);
      if ((k.isMesh || k.isInstancedMesh) && k.geometry && !k.userData.keine_box) {
        let gb;
        if (k.isInstancedMesh) { k.computeBoundingBox(); gb = k.boundingBox; }
        else { if (!k.geometry.boundingBox) k.geometry.computeBoundingBox(); gb = k.geometry.boundingBox; }
        if (gb && !gb.isEmpty()) { const b = gb.clone().applyMatrix4(mk); box.union(b); teile.push({ mesh: k, box: b }); }
      }
      geh(k, mk);
    }
  };
  geh(wurzel, new THREE.Matrix4());
  if (box.isEmpty()) box.set(new THREE.Vector3(-0.2, 0, -0.2), new THREE.Vector3(0.2, 0.4, 0.2));
  return { teile, box };
}

/** Umriss (Box3) aller sichtbaren Meshes unter wurzel in Wurzel-Koordinaten (jedes Bild neu). */
export function lokaleBox(THREE, wurzel) { return teileVon(THREE, wurzel).box; }

const ECKEN = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];

/**
 * Weltmatrix eines Ziels für Umriss-Rechnungen: bei Requisiten mit der Grundgröße aus dem Drehbuch (nicht der
 * gerade gesetzten Größe – die kann bei fremden Requisiten noch vom vorigen Bild stammen), bei Figuren die aktuelle
 * (die Laufzeit setzt sie jedes Bild neu). So hängt kein Ergebnis davon ab, welches Bild vorher gerendert wurde.
 */
export function weltMatrix(THREE, ziel, M = new THREE.Matrix4()) {
  const ob = ziel.obj || ziel;
  if (ziel.art === 'requisit') {
    const b = basisSkala(ob);
    M.compose(ob.position, ob.quaternion, new THREE.Vector3(b, b, b));
    if (ob.parent) { ob.parent.updateWorldMatrix(true, false); M.premultiply(ob.parent.matrixWorld); }
    return M;
  }
  ob.updateWorldMatrix(true, false);
  return M.copy(ob.matrixWorld);
}

/** Box in Weltkoordinaten (Ecken mit der Weltmatrix des Ziels transformiert, siehe weltMatrix). */
export function weltBox(THREE, ziel, box, aus) {
  const M = weltMatrix(THREE, ziel);
  aus.makeEmpty();
  const v = new THREE.Vector3();
  for (const [a, b, c] of ECKEN) {
    v.set(a ? box.max.x : box.min.x, b ? box.max.y : box.min.y, c ? box.max.z : box.min.z).applyMatrix4(M);
    aus.expandByPoint(v);
  }
  return aus;
}

/** Grundgröße der Requisit-Hülle (der Wert aus dem Drehbuch, beim ersten Zugriff gemerkt). */
export function basisSkala(huelle) {
  if (huelle.userData.basis_skala == null) huelle.userData.basis_skala = huelle.scale.x;
  return huelle.userData.basis_skala;
}

/** Typische Farben (Hex) eines Objekts: Material-Farben der Meshes, nach ihrer Größe gewichtet (höchstens n). */
export function farbenVon(THREE, wurzel, n = 6) {
  const gewicht = new Map();
  const B = new THREE.Box3(), S = new THREE.Vector3();
  wurzel.traverse((o) => {
    if (!(o.isMesh && o.material && o.visible !== false) || o.userData.keine_farbe) return;   // keine_farbe: z. B. Bleistift-Umrisse
    const m = Array.isArray(o.material) ? o.material[0] : o.material;
    if (!m.color || m.transparent && m.opacity < 0.5) return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    B.copy(o.geometry.boundingBox).getSize(S);
    const w = Math.max(1e-6, S.x * S.y + S.y * S.z + S.x * S.z) * (o.isInstancedMesh ? o.count : 1);
    const hex = '#' + m.color.getHexString();
    gewicht.set(hex, (gewicht.get(hex) || 0) + w);
  });
  return [...gewicht.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([h]) => h);
}

/** Gedämpfte Feder: 0 bei t = 0, schwingt über 1 hinaus (um „ueber“) und kommt bei 1 zur Ruhe. */
export function feder(t, ueber = 0.3, hz = 2.6) {
  if (t <= 0) return 0;
  const w = 2 * Math.PI * hz;
  const d = (-Math.log(Math.max(0.01, ueber)) * w) / Math.PI;
  return 1 - Math.exp(-d * t) * Math.cos(w * t);
}

/** Weiche Texturen (gecacht über bau.canvasTextur). */
export function tex(ctx, name) {
  const b = ctx.bau;
  if (name === 'glanz') return b.canvasTextur('013|fx|glanz', 128, 128, (x) => {
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.2, 'rgba(255,255,255,0.7)'); g.addColorStop(0.5, 'rgba(255,255,255,0.18)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  });
  if (name === 'funke') return b.canvasTextur('013|fx|funke', 128, 128, (x) => {
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 34);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.5)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    x.fillStyle = 'rgba(255,255,255,0.95)';
    for (const [w, h] of [[6, 62], [62, 6]]) { x.beginPath(); x.moveTo(64 - w, 64); x.quadraticCurveTo(64, 64, 64, 64 - h); x.quadraticCurveTo(64, 64, 64 + w, 64); x.quadraticCurveTo(64, 64, 64, 64 + h); x.quadraticCurveTo(64, 64, 64 - w, 64); x.fill(); }
  });
  if (name === 'ring') return b.canvasTextur('013|fx|ring', 256, 256, (x) => {
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.68, 'rgba(255,255,255,0)'); g.addColorStop(0.84, 'rgba(255,255,255,0.4)');
    g.addColorStop(0.92, 'rgba(255,255,255,1)'); g.addColorStop(0.97, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  });
  if (name === 'strahlen') return b.canvasTextur('013|fx|strahlen', 256, 256, (x) => {
    x.translate(128, 128);
    for (let i = 0; i < 12; i++) {
      x.save(); x.rotate((i / 12) * Math.PI * 2 + (i % 2) * 0.12);
      const l = i % 2 ? 92 : 126, w = i % 2 ? 7 : 11;
      const g = x.createLinearGradient(0, 0, l, 0); g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.beginPath(); x.moveTo(0, -w); x.lineTo(l, 0); x.lineTo(0, w); x.closePath(); x.fill();
      x.restore();
    }
  });
  throw new Error(`013_bausteine: unbekannte Textur ${name}`);
}

/**
 * Viele additive Leucht-Teilchen auf einem InstancedMesh (zur Kamera gedreht).
 * bahn(i, l, info) → { x, y, z, s, a?, dreh?, streck? } in Koordinaten des Effekt-Objekts (s = Größe in m, a = Helligkeit) oder null.
 * o: { farben: [...], textur: 'funke'|'glanz', leuchten: 1.6 }
 */
export function leuchtWolke(ctx, n, o, bahn) {
  const { THREE } = ctx;
  const N = Math.max(1, n);
  const mat = new THREE.MeshBasicMaterial({ map: tex(ctx, o.textur || 'funke'), color: 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
  const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat, N);
  mesh.frustumCulled = false; mesh.castShadow = false; mesh.receiveShadow = false; mesh.userData.keine_verdeckung = true;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.renderOrder = 20;
  const farben = (o.farben && o.farben.length ? o.farben : ['#ffd76a']).map((f) => new THREE.Color(f));
  const C = new THREE.Color();
  const hell = o.leuchten ?? 1.6;
  for (let i = 0; i < N; i++) mesh.setColorAt(i, C.copy(farben[i % farben.length]).multiplyScalar(hell));
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), QZ = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1);
  const elternQ = new THREE.Quaternion();
  const null4 = new THREE.Matrix4().makeScale(0, 0, 0);
  return {
    objekt: mesh,
    update(l, info) {
      let sichtbar = 0;
      if (mesh.parent) mesh.parent.getWorldQuaternion(elternQ).invert(); else elternQ.identity();
      for (let i = 0; i < N; i++) {
        const b = bahn(i, l, info);
        if (!b || !(b.s > 1e-5)) { mesh.setMatrixAt(i, null4); continue; }
        P.set(b.x, b.y, b.z);
        if (info && info.kamera) Q.copy(elternQ).multiply(info.kamera.quaternion); else Q.identity();
        QZ.setFromAxisAngle(Z, b.dreh || 0); Q.multiply(QZ);
        S.set(b.s, b.s * (b.streck || 1), b.s);
        M.compose(P, Q, S); mesh.setMatrixAt(i, M);
        mesh.setColorAt(i, C.copy(farben[i % farben.length]).multiplyScalar(hell * Math.max(0, b.a ?? 1)));
        sichtbar++;
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.visible = sichtbar > 0;
    },
  };
}

/**
 * Viele kleine Würfel (beleuchtet, mit eigener Farbe und etwas Eigenleuchten).
 * farbeVon(i) → Hex; bahn(i, l, info) → { x, y, z, s, rx, ry, rz } oder null.
 */
export function wuerfelWolke(ctx, n, farbeVon, bahn, o = {}) {
  const { THREE } = ctx;
  const N = Math.max(1, n);
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, metalness: 0.0 });
  const glut = o.glut ?? 0.45;
  mat.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n#if defined( USE_INSTANCING_COLOR ) || defined( USE_COLOR )\n totalEmissiveRadiance += vColor.rgb * ${glut.toFixed(3)};\n#endif`);
  };
  mat.customProgramCacheKey = () => `013_wuerfel_${glut.toFixed(3)}`;
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, N);
  mesh.frustumCulled = false; mesh.castShadow = false; mesh.receiveShadow = false; mesh.userData.keine_verdeckung = true;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const C = new THREE.Color();
  for (let i = 0; i < N; i++) mesh.setColorAt(i, C.set(farbeVon(i)));
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), P = new THREE.Vector3();
  const null4 = new THREE.Matrix4().makeScale(0, 0, 0);
  return {
    objekt: mesh,
    update(l, info) {
      let sichtbar = 0;
      for (let i = 0; i < N; i++) {
        const b = bahn(i, l, info);
        if (!b || !(b.s > 1e-5)) { mesh.setMatrixAt(i, null4); continue; }
        P.set(b.x, b.y, b.z); E.set(b.rx || 0, b.ry || 0, b.rz || 0); Q.setFromEuler(E); S.set(b.s, b.s, b.s);
        M.compose(P, Q, S); mesh.setMatrixAt(i, M); sichtbar++;
      }
      mesh.instanceMatrix.needsUpdate = true;
      mesh.visible = sichtbar > 0;
    },
  };
}

/** Additives, weiches Sprite-Material (Glanz, Strahlen, Ring). */
export function leuchtMat(THREE, map, farbe, deckkraft = 1) {
  return new THREE.MeshBasicMaterial({ map, color: new THREE.Color(farbe), transparent: true, opacity: deckkraft, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
}
