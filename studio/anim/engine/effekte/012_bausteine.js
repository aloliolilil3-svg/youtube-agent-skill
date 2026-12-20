// Bausteine für die Effekte von Film 012 „Jack hält die Zeit an“ (zeitstopp, regen_steht, goldstaub,
// fluch_bricht, ast_faellt, uhrwerk). Diese Datei registriert NICHTS – sie wird nur importiert (und vom
// Lader harmlos mitgeladen). Beim Import kein DOM/WebGL: alles läuft erst in erzeuge()/update().
//
//   huelleSuchen(objekt, id, effekt)  Hülle eines Requisits der Szene (mit klarer Fehlermeldung)
//   farbFilter(THREE)                 Farbstimmung als Vollbild-Schicht in der Szene: multipliziert die Farben
//                                     (kühler/wärmer) und hebt die Schatten an – reine Funktion der Zeit
//   funkenWolke(ctx, n, o, bahn)      viele leuchtende Funken (additiv, zur Kamera gedreht) mit eigener Bahn
//   tex(ctx, name)                    weiche Texturen: 'glanz', 'funke', 'ring', 'strahl', 'tropfen'
//   zeitWarp(t, stopp, weiter, b)     „Uhr“ einer angehaltenen Welt: läuft, bremst, steht, läuft wieder

export const BLEIBT = 1e6;
export const RENDER_NACH_FILTER = 9500;   // Magie (Gold) liegt über der Farbstimmung und bleibt leuchtend
export const RENDER_FILTER = 9000;

/** Hülle des Requisits mit dieser ID in der Szene (oder Fehler mit klarer Meldung). */
export function huelleSuchen(objekt, id, effekt) {
  let g = objekt.parent;
  while (g && !(g.name || '').startsWith('szene:')) g = g.parent;
  const h = g ? g.getObjectByName(`requisit:${id}`) : null;
  if (!h) throw new Error(`Effekt „${effekt}“: Requisit „${id}“ gibt es in dieser Szene nicht (unter "requisiten" der Szene anlegen).`);
  return h;
}

const glatt = (x) => { const u = x < 0 ? 0 : x > 1 ? 1 : x; return u * u * (3 - 2 * u); };

/**
 * Zeit einer Welt, die bei `stopp` (Filmsekunden) anhält und bei `weiter` wieder läuft – mit weichem Bremsen
 * und Anfahren (b Sekunden). Ohne Stopp (stopp ≤ 0 oder ≥ weiter > 0 …) läuft sie normal: τ = t.
 * Liefert { tau, tempo } (tempo 0..1 = wie schnell die Welt gerade läuft).
 */
export function zeitWarp(t, stopp, weiter, b = 0.18) {
  if (!(stopp > 0)) return { tau: t, tempo: 1 };
  const w = weiter > stopp ? weiter : Infinity;
  const bb = Math.max(1e-3, b);
  const intAb = (x) => { const u = Math.min(x, bb) / bb; return x <= bb ? bb * (u - u * u * u + 0.5 * u * u * u * u) : 0.5 * bb; };  // ∫(1 − glatt)
  const intAuf = (x) => { const u = Math.min(x, bb) / bb; return x <= bb ? bb * (u * u * u - 0.5 * u * u * u * u) : 0.5 * bb + (x - bb); }; // ∫ glatt
  if (t <= stopp) return { tau: t, tempo: 1 };
  if (t <= w) return { tau: stopp + intAb(t - stopp), tempo: 1 - glatt((t - stopp) / bb) };
  return { tau: stopp + 0.5 * bb + intAuf(t - w), tempo: glatt((t - w) / bb) };
}

/** Weiche Texturen (gecacht über bau.canvasTextur). */
export function tex(ctx, name) {
  const b = ctx.bau;
  if (name === 'glanz') return b.canvasTextur('012|fx|glanz', 128, 128, (x) => {
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.22, 'rgba(255,255,255,0.65)'); g.addColorStop(0.55, 'rgba(255,255,255,0.16)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  });
  if (name === 'funke') return b.canvasTextur('012|fx|funke', 128, 128, (x) => {
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 30);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.4, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    // vierzackiger Glitzerstern
    x.fillStyle = 'rgba(255,255,255,0.95)';
    for (const [w, h] of [[5, 60], [60, 5]]) { x.beginPath(); x.moveTo(64 - w, 64); x.quadraticCurveTo(64, 64, 64, 64 - h); x.quadraticCurveTo(64, 64, 64 + w, 64); x.quadraticCurveTo(64, 64, 64, 64 + h); x.quadraticCurveTo(64, 64, 64 - w, 64); x.fill(); }
  });
  if (name === 'ring') return b.canvasTextur('012|fx|ring', 256, 256, (x) => {
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.7, 'rgba(255,255,255,0)'); g.addColorStop(0.86, 'rgba(255,255,255,0.35)');
    g.addColorStop(0.93, 'rgba(255,255,255,1)'); g.addColorStop(0.97, 'rgba(255,255,255,0.4)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  });
  if (name === 'strahl') return b.canvasTextur('012|fx|strahl', 32, 256, (x) => {
    const g = x.createLinearGradient(0, 256, 0, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.08, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 32, 256);
    const q = x.createLinearGradient(0, 0, 32, 0);
    q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(0.5, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,1)');
    x.globalCompositeOperation = 'destination-out'; x.fillStyle = q; x.fillRect(0, 0, 32, 256);
  });
  if (name === 'blatt') return b.canvasTextur('012|fx|blatt', 64, 64, (x) => {
    x.fillStyle = '#ffffff';
    x.beginPath(); x.moveTo(32, 2); x.lineTo(60, 32); x.lineTo(32, 62); x.lineTo(4, 32); x.closePath(); x.fill();
    x.strokeStyle = 'rgba(0,0,0,0.35)'; x.lineWidth = 3; x.beginPath(); x.moveTo(32, 6); x.lineTo(32, 58); x.stroke();
  });
  throw new Error(`012_bausteine: unbekannte Textur ${name}`);
}

/**
 * Farbstimmung als zwei Vollbild-Schichten, die in der Szene als letztes gezeichnet werden (vor der Magie):
 * Bild × mult (z. B. kühler) + lift (Schatten angehoben, Bild wirkt blasser). k = 0 → keine Wirkung.
 * Die Schichten ignorieren Kamera und Lage (Vollbild im Clip-Raum) und werfen keine Schatten.
 */
export function farbFilter(THREE) {
  const g = new THREE.Group();
  const VS = 'void main(){ gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }';
  const mulMat = new THREE.ShaderMaterial({
    uniforms: { farbe: { value: new THREE.Vector3(1, 1, 1) } },
    vertexShader: VS, fragmentShader: 'uniform vec3 farbe; void main(){ gl_FragColor = vec4(farbe, 1.0); }',
    transparent: true, depthTest: false, depthWrite: false,
    blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor,
  });
  const addMat = new THREE.ShaderMaterial({
    uniforms: { farbe: { value: new THREE.Vector3(0, 0, 0) } },
    vertexShader: VS, fragmentShader: 'uniform vec3 farbe; void main(){ gl_FragColor = vec4(farbe, 1.0); }',
    transparent: true, depthTest: false, depthWrite: false,
    blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
  });
  const geo = new THREE.PlaneGeometry(1, 1);
  const mul = new THREE.Mesh(geo, mulMat), add = new THREE.Mesh(geo, addMat);
  for (const [m, r] of [[mul, RENDER_FILTER], [add, RENDER_FILTER + 1]]) {
    m.frustumCulled = false; m.renderOrder = r; m.castShadow = false; m.receiveShadow = false; m.userData.keine_verdeckung = true;
    g.add(m);
  }
  return {
    objekt: g,
    /** k 0..1; mult/lift als [r, g, b] (Wirkung bei k = 1). */
    setze(k, mult, lift) {
      const on = k > 0.002;
      mul.visible = add.visible = on;
      if (!on) return;
      mulMat.uniforms.farbe.value.set(1 + (mult[0] - 1) * k, 1 + (mult[1] - 1) * k, 1 + (mult[2] - 1) * k);
      addMat.uniforms.farbe.value.set(lift[0] * k, lift[1] * k, lift[2] * k);
    },
  };
}

/**
 * Feste, große Hüllkugel für Instanz-Meshes: three.js berechnet sie sonst einmal beim ersten Zeichnen aus den
 * gerade gesetzten Instanzen und sortiert danach durchsichtige Objekte damit – das erste gezeichnete Bild würde
 * so spätere Bilder beeinflussen (Reihenfolge beim Mischen → winzige Abweichungen zwischen Browsern).
 */
export function festeHuelle(THREE, mesh) {
  mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 1e5);
  return mesh;
}

/**
 * Viele leuchtende Funken (additiv, mit Textur, zur Kamera gedreht) auf einem InstancedMesh.
 * bahn(i, l, info) → { x, y, z, s, a?, dreh? } in Koordinaten des Effekt-Objekts (s = Größe in m, a = Helligkeit 0..2) oder null.
 * o: { farben: [..], textur: 'funke'|'glanz'|'blatt', ueberFilter: true, additiv: true, leuchten: 1.6 }
 */
export function funkenWolke(ctx, n, o, bahn) {
  const { THREE } = ctx;
  const N = Math.max(1, n);
  const mat = new THREE.MeshBasicMaterial({
    map: tex(ctx, o.textur || 'funke'), color: 0xffffff, transparent: true, depthWrite: false,
    blending: o.additiv === false ? THREE.NormalBlending : THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, toneMapped: true,
    alphaTest: o.additiv === false ? 0.3 : 0,
  });
  const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat, N);
  mesh.frustumCulled = false; mesh.castShadow = false; mesh.receiveShadow = false; mesh.userData.keine_verdeckung = true;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  festeHuelle(THREE, mesh);
  if (o.ueberFilter !== false) mesh.renderOrder = RENDER_NACH_FILTER;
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
        if (b.a != null) mesh.setColorAt(i, C.copy(farben[i % farben.length]).multiplyScalar(hell * Math.max(0, b.a)));
        sichtbar++;
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.visible = sichtbar > 0;
    },
  };
}

/** Additives, weiches Material (Ringe, Strahlen, Blitze). */
export function leuchtMat(THREE, map, farbe, deckkraft = 1) {
  return new THREE.MeshBasicMaterial({ map, color: new THREE.Color(farbe), transparent: true, opacity: deckkraft, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
}

/** Glühende Hülle mit hellem Rand (Fresnel), additiv – für Wellen und Lichtkugeln. */
export function randKugelMat(THREE, farbe) {
  return new THREE.ShaderMaterial({
    uniforms: { farbe: { value: new THREE.Color(farbe) }, deckkraft: { value: 1 }, innen: { value: 0.06 }, potenz: { value: 2.2 } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 farbe; uniform float deckkraft; uniform float innen; uniform float potenz; varying vec3 vN; varying vec3 vV; void main(){ float r = 1.0 - abs(dot(normalize(vN), normalize(vV))); float a = deckkraft * (innen + (1.0 - innen) * pow(r, potenz)); gl_FragColor = vec4(farbe * a, a); }',
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
}
