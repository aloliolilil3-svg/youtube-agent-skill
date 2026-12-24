// Gemeinsame Bauteile für das Weltall (Ort „weltall“, Requisiten „riesentropfen“ und „weltallgesicht“):
// Sternenhimmel mit bunten Nebeln als Rundum-Bild (equirektangular) und GLSL-Bausteine, die ihn abtasten.
// Registriert selbst nichts; nur die Bau-Funktionen fassen Canvas/WebGL an.

/** Nebel-Himmel als Bildpunkte (1024 × 512): 3D-Rauschen auf der Kugel – nahtlos, ohne Streifen. */
function nebelBild(x, b, h) {
  let sd = 90210; const r = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
  const N = 32, T = new Float32Array(N * N * N); for (let i = 0; i < T.length; i++) T[i] = r();
  const w3 = (X, Y, Z) => {
    const xi = Math.floor(X), yi = Math.floor(Y), zi = Math.floor(Z);
    let fx = X - xi, fy = Y - yi, fz = Z - zi; fx *= fx * (3 - 2 * fx); fy *= fy * (3 - 2 * fy); fz *= fz * (3 - 2 * fz);
    const x0 = xi & 31, x1 = (xi + 1) & 31, y0 = (yi & 31) * N, y1 = ((yi + 1) & 31) * N, z0 = (zi & 31) * N * N, z1 = ((zi + 1) & 31) * N * N;
    const l = (p, q, k) => p + (q - p) * k;
    return l(l(l(T[x0 + y0 + z0], T[x1 + y0 + z0], fx), l(T[x0 + y1 + z0], T[x1 + y1 + z0], fx), fy), l(l(T[x0 + y0 + z1], T[x1 + y0 + z1], fx), l(T[x0 + y1 + z1], T[x1 + y1 + z1], fx), fy), fz);
  };
  const fbm = (X, Y, Z, n) => { let a = 0.5, v = 0, s = 0; for (let i = 0; i < n; i++) { v += a * w3(X, Y, Z); s += a; a *= 0.5; X = X * 2.03 + 7.1; Y = Y * 2.03 + 3.7; Z = Z * 2.03 + 11.3; } return v / s; };
  const stufe = (u, v, k) => { const q = Math.min(1, Math.max(0, (k - u) / (v - u))); return q * q * (3 - 2 * q); };
  const bild = x.createImageData(b, h), D = bild.data;
  for (let j = 0; j < h; j++) {
    const th = ((j + 0.5) / h) * Math.PI, y = Math.cos(th), st = Math.sin(th);
    for (let i = 0; i < b; i++) {
      const ph = ((i + 0.5) / b) * 2 * Math.PI, dx = -Math.cos(ph) * st, dz = Math.sin(ph) * st;
      const verz = fbm(dx * 2 + 5, y * 2 + 5, dz * 2 + 5, 3) - 0.5;                       // Verwirbelung
      const hoehe = y - 0.20 * Math.sin(ph + 2.6) - 0.10 + verz * 0.55;                     // Band, hinten (−Z) etwas über Augenhöhe
      const band = Math.exp(-(hoehe * hoehe) / 0.11);
      const n1 = fbm(dx * 3.2 + verz * 2 + 20, y * 3.2 + 20, dz * 3.2 + 20, 5), n2 = fbm(dx * 2.4 + 40, y * 2.4 + 41, dz * 2.4 + 42, 4), n3 = fbm(dx * 6 + 60, y * 6 + 61, dz * 6 + 62, 4);
      const wolke = band * stufe(0.34, 0.72, n1), dunkel = 1 - 0.55 * band * stufe(0.55, 0.75, n3);
      const k1 = stufe(0.40, 0.62, n2), k2 = stufe(0.56, 0.40, n2) * stufe(0.45, 0.62, n3);
      const hell = wolke * wolke * 0.55;
      const rot = 9 + wolke * (74 + 118 * k1 + 10 * k2) + hell * 110, gruen = 11 + wolke * (34 + 22 * k1 + 78 * k2) + hell * 88, blau = 40 + 18 * band + wolke * (128 + 34 * k1 + 60 * k2) + hell * 96;
      const q = (r() - 0.5) * 1.6, o = (j * b + i) * 4;                                     // Rauschen gegen Streifen
      D[o] = rot * dunkel + q; D[o + 1] = gruen * dunkel + q; D[o + 2] = blau * (0.35 + 0.65 * dunkel) + q; D[o + 3] = 255;
    }
  }
  x.putImageData(bild, 0, 0);
}

/**
 * Rundum-Himmel (gecacht): dunkles Blau, Milchstraße in Violett/Pink/Türkis. Mit sterne = true (2048 × 1024, für die
 * Lichtbrechung im Wasser) auch eckige Sterne; ohne (1024 × 512, für die Himmelskugel – die Sterne sind dort echte Flächen).
 */
export function weltallTextur(bau, sterne = true) {
  const nebel = bau.canvasTextur('weltall|nebel', 1024, 512, (x, b, h) => nebelBild(x, b, h));
  if (!sterne) return nebel;
  return bau.canvasTextur('weltall|himmel', 2048, 1024, (x, b, h, r) => {
    x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(nebel.image, 0, 0, b, h);
    const SF = ['255,255,255', '200,220,255', '255,236,200', '255,205,225'];
    for (let i = 0; i < 1500; i++) { const s = r() < 0.86 ? 1.8 : 3; x.fillStyle = `rgba(${SF[Math.floor(r() * 4)]},${0.3 + 0.6 * r()})`; x.fillRect(r() * b, (Math.acos(1 - 2 * r()) / Math.PI) * h, s, s); }
  });
}

/** Himmelskugel (Rückseite sichtbar), Radius R; verdeckt den Himmel der Lichtstimmung. */
export function himmelskugel(ctx, R = 420, hell = 1) {
  const { THREE, bau } = ctx;
  const m = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32), new THREE.MeshBasicMaterial({ map: weltallTextur(bau, false), color: new THREE.Color(hell, hell, hell), side: THREE.BackSide, fog: false, depthWrite: false }));
  m.renderOrder = -9; m.frustumCulled = false; m.castShadow = m.receiveShadow = false; m.userData.keine_verdeckung = true;
  const g = new THREE.Group(); g.add(m);
  // Sterne als kleine Quadrate (scharf in jeder Auflösung), rund 60 große mit Strahlenkreuz
  let sd = 5150; const r = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
  const F = ['#ffffff', '#c8dcff', '#ffecc8', '#ffcde1'].map((f) => new THREE.Color(f)), C = new THREE.Color();
  const N = 1700, NG = 60, stern = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, transparent: true, depthWrite: false }), N + 2 * NG);
  const P = new THREE.Vector3(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), M = new THREE.Matrix4(), Z = new THREE.Vector3(0, 0, 1), n = new THREE.Vector3();
  const setze = (i, bx, by, k) => { n.copy(P).normalize().negate(); Q.setFromUnitVectors(Z, n); stern.setMatrixAt(i, M.compose(P, Q, S.set(bx, by, 1))); stern.setColorAt(i, C.copy(F[Math.floor(r() * F.length)]).multiplyScalar(k * hell)); };
  for (let i = 0; i < N + NG; i++) {
    const w = r() * 2 * Math.PI, y = r() < 0.45 ? (r() - 0.5) * 0.9 : 1 - 2 * r(), c = Math.sqrt(1 - y * y);
    P.set(Math.cos(w) * c, y, Math.sin(w) * c).multiplyScalar(R * 0.95);
    if (i < N) { const s = R * (0.0014 + 0.0026 * r() ** 3); setze(i, s, s, 0.35 + 0.9 * r()); }
    else { const s = R * (0.0045 + 0.004 * r()), j = N + 2 * (i - N), k = 1.1 + 0.5 * r(); setze(j, s * 3.6, s * 0.16, k * 0.8); setze(j + 1, s * 0.16, s * 3.6, k * 0.8); }
  }
  stern.renderOrder = -8.5; stern.frustumCulled = false; stern.castShadow = stern.receiveShadow = false; stern.userData.keine_verdeckung = true; g.add(stern);
  return g;
}

/** GLSL: Himmel in Richtung d abtasten (passt zur Abwicklung von THREE.SphereGeometry). */
export const HIMMEL_GLSL = `
vec2 himmelUV(vec3 d){ return vec2(fract(atan(d.z, -d.x) / 6.2831853), 1.0 - acos(clamp(d.y, -1.0, 1.0)) / 3.14159265); }
vec3 himmelFarbe(sampler2D karte, vec3 d, float lod){ return textureLod(karte, himmelUV(normalize(d)), lod).rgb; }
`;

/** GLSL: weiches 3D-Rauschen (0..1). */
export const RAUSCHEN_GLSL = `
float h31(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float rausch(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;
