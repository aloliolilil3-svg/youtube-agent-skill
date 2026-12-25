// Der Stille: sitzt mit Kapuzenpulli und Kopfhörern auf der Bank, Augen zu, Hände in der Bauchtasche.
import * as THREE from 'three';
import { sm, sM, kap, ell, kiste, netz } from './sdf.js';
const lin = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
const PULLI = lin('#2b2d36'), BUND = lin('#1f2028'), JEANS = lin('#232a42'), SCHUH = lin('#e9e4da'), SOHLE = lin('#b9b2a6'), HAUT = lin('#d8a688'), WANGE = lin('#c9705f'), HAAR = lin('#1c1210'), INNEN = lin('#14151b');
const spiegel = (x) => Math.abs(x);
const falten = (x, y, z) => 0.0042 * Math.sin(34 * y - 16 * Math.abs(x) + 2.2 * Math.sin(11 * x + 9 * z)) * Math.max(0, 1 - Math.abs(y - 0.8) * 3.4) + 0.003 * Math.sin(44 * Math.abs(x) + 25 * y) * Math.max(0, 1 - Math.hypot(Math.abs(x) - 0.31, y - 0.77, z) * 7);
const pulli = (x, y, z) => { const a = spiegel(x);
  let d = kap(x, y, z, [0, 0.6, -0.03], [0, 1.0, -0.07], 0.185, 0.175); d = sm(d, ell(x, y, z, [0, 1.04, -0.07], [0.235, 0.12, 0.145]), 0.1);
  const arm = sm(kap(a, y, z, [0.225, 1.03, -0.07], [0.325, 0.76, 0.0], 0.085, 0.074), kap(a, y, z, [0.325, 0.76, 0.0], [0.11, 0.7, 0.19], 0.074, 0.066), 0.05); d = sm(d, arm, 0.045);
  d = sm(d, ell(x, y, z, [0, 0.7, 0.14], [0.17, 0.085, 0.09]), 0.05);                    // Bauchtasche mit Händen
  d = sm(d, ell(x, y, z, [0, 1.13, -0.05], [0.135, 0.065, 0.13]), 0.05);                 // Kragen
  return d + falten(x, y, z); };
const bund = (x, y, z) => ell(x, y, z, [0, 0.565, -0.02], [0.215, 0.05, 0.2]);
const jeans = (x, y, z) => { const a = spiegel(x); let d = kap(a, y, z, [0.095, 0.56, 0.0], [0.14, 0.548, 0.41], 0.1, 0.076); d = sm(d, kap(a, y, z, [0.14, 0.54, 0.41], [0.152, 0.16, 0.44], 0.073, 0.06), 0.07); d = sm(d, kap(a, y, z, [0.152, 0.15, 0.44], [0.152, 0.125, 0.44], 0.068, 0.072), 0.02); return d + 0.004 * Math.sin(70 * y + 10 * z + 6 * a) * Math.max(0, 1 - Math.abs(y - 0.2) * 7) + 0.003 * Math.sin(60 * z + 20 * a) * Math.max(0, 1 - Math.abs(z - 0.38) * 9); };
const schuh = (x, y, z) => { const a = spiegel(x); return sm(ell(a, y, z, [0.165, 0.065, 0.56], [0.064, 0.058, 0.105]), ell(a, y, z, [0.158, 0.1, 0.46], [0.06, 0.07, 0.075]), 0.05); };
const sohle = (x, y, z) => { const a = spiegel(x); return kiste(a, y, z, [0.163, 0.022, 0.525], [0.062, 0.02, 0.135], 0.02); };
const kordel = (x, y, z) => { const a = spiegel(x); return Math.min(kap(a, y, z, [0.045, 1.1, 0.075], [0.055, 0.93, 0.122], 0.007, 0.007), kap(a, y, z, [0.055, 0.93, 0.122], [0.055, 0.915, 0.124], 0.011, 0.011)); };
// Kopf: Ursprung = Nacken
const kopf = (x, y, z) => { let d = ell(x, y, z, [0, 0.185, 0.02], [0.128, 0.15, 0.135]); d = sm(d, ell(x, y, z, [0, 0.1, 0.05], [0.085, 0.06, 0.085]), 0.05); d = sm(d, ell(x, y, z, [0, 0.158, 0.158], [0.0105, 0.012, 0.012]), 0.03); return d; };
const STR = [[-0.105, 0.262, -0.112, 0.196, 0.03], [-0.075, 0.292, -0.088, 0.207, 0.034], [-0.035, 0.306, -0.052, 0.216, 0.034], [0.008, 0.31, -0.012, 0.222, 0.034], [0.05, 0.305, 0.03, 0.214, 0.034], [0.085, 0.288, 0.07, 0.21, 0.033], [0.108, 0.258, 0.108, 0.198, 0.029]];
const haar = (x, y, z) => { let d = ell(x, y, z, [0, 0.262, 0.03], [0.124, 0.082, 0.112]); for (const [a, b, c, e, r] of STR) d = sm(d, kap(x, y, z, [a, b, 0.098 - 3.2 * a * a], [c, e, 0.142 - 5.2 * c * c], r, 0.007), 0.012); return d; };
const kapuze = (x, y, z) => { const aus = sm(ell(x, y, z, [0, 0.205, -0.02], [0.178, 0.205, 0.19]), ell(x, y, z, [0, 0.27, -0.1], [0.1, 0.1, 0.13]), 0.08);
  const rand = sm(aus, ell(x, y, z, [0, 0.03, 0.0], [0.15, 0.07, 0.145]), 0.07); const inn = ell(x, y, z, [0, 0.2, 0.0], [0.15, 0.178, 0.17]); const loch = ell(x, y, z, [0, 0.188, 0.175], [0.118, 0.15, 0.16]);
  return sM(sM(rand, -inn, 0.02), -loch, 0.035) + 0.0022 * Math.sin(38 * y + 16 * z) * Math.min(1, Math.max(0, 0.14 - z) * 8); };
export function mensch(logo) {
  const g = new THREE.Group(), stoff = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.62, clearcoat: 0.25, clearcoatRoughness: 0.4, sheen: 0.4, sheenRoughness: 0.6, sheenColor: new THREE.Color('#8a9ac0') });
  const leib = new THREE.Group(); g.add(leib); const dazu = (eltern, q, c, von, bis, h) => { const m = new THREE.Mesh(netz(q, von, bis, h, typeof c === 'function' ? c : () => c), stoff); m.castShadow = m.receiveShadow = true; eltern.add(m); return m; };
  dazu(leib, pulli, PULLI, [-0.44, 0.44, -0.3], [0.44, 1.24, 0.32], 0.01); dazu(leib, bund, BUND, [-0.24, 0.49, -0.25], [0.24, 0.64, 0.22], 0.012); dazu(g, jeans, JEANS, [-0.25, 0.04, -0.14], [0.25, 0.7, 0.55], 0.01); dazu(g, schuh, SCHUH, [-0.25, -0.01, 0.36], [0.25, 0.2, 0.7], 0.0085); dazu(g, sohle, SOHLE, [-0.25, -0.01, 0.36], [0.25, 0.06, 0.7], 0.007); dazu(leib, kordel, SCHUH, [-0.08, 0.89, 0.05], [0.08, 1.12, 0.15], 0.004);
  const K = new THREE.Group(); K.position.set(0, 1.13, -0.03); g.add(K);
  const hautfarbe = (x, y, z) => { const r = Math.exp(-((Math.abs(x) - 0.068) ** 2 + (y - 0.138) ** 2) / 0.0007) * (z > 0 ? 0.7 : 0), n = Math.exp(-(x * x + (y - 0.158) ** 2) / 0.0003) * 0.25, u = Math.min(1, r + n); return HAUT.map((v, i) => v + (WANGE[i] - v) * u); };
  dazu(K, kopf, hautfarbe, [-0.15, 0.02, -0.14], [0.15, 0.35, 0.2], 0.0065); dazu(K, haar, HAAR, [-0.16, 0.17, -0.1], [0.16, 0.36, 0.19], 0.005); dazu(K, kapuze, (x, y, z) => (ell(x, y, z, [0, 0.2, 0.0], [0.153, 0.181, 0.173]) < 0 ? INNEN : PULLI), [-0.22, -0.06, -0.27], [0.22, 0.45, 0.2], 0.0065); K.scale.setScalar(1.1);
  // Gesicht: ruhige, geschlossene Augen und ein leises Lächeln
  const vorn = (x, y) => { let z = 0.2; while (z > 0 && kopf(x, y, z) > 0) z -= 0.001; return z; };
  const zug = (pts, r, f0) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, vorn(x, y) + 0.0008))); const m = new THREE.Mesh(new THREE.TubeGeometry(c, 24, r, 8), new THREE.MeshStandardMaterial({ color: f0, roughness: 0.8 })); K.add(m); };
  for (const s of [-1, 1]) { zug([[s * 0.026, 0.183], [s * 0.037, 0.176], [s * 0.052, 0.173], [s * 0.067, 0.177], [s * 0.077, 0.186]], 0.0032, '#1a0d0a'); zug([[s * 0.075, 0.183], [s * 0.084, 0.181]], 0.0022, '#1a0d0a'); zug([[s * 0.028, 0.219], [s * 0.052, 0.226], [s * 0.078, 0.217]], 0.0042, '#2a1712'); }
  zug([[-0.03, 0.112], [-0.017, 0.105], [0, 0.103], [0.017, 0.105], [0.03, 0.113]], 0.0026, '#7a2f28');
  // Kopfhörer über der Kapuze
  const schwarz = new THREE.MeshPhysicalMaterial({ color: '#15151b', roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.15 }), polster = new THREE.MeshStandardMaterial({ color: '#2a2a33', roughness: 0.8 }), gold = new THREE.MeshStandardMaterial({ color: '#000000', emissive: '#ff9a2e', emissiveIntensity: 2 });
  const buegel = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.0165, 14, 60, Math.PI), schwarz); buegel.scale.set(1, 1.09, 1.5); buegel.position.set(0, 0.2, 0.0); buegel.castShadow = true; K.add(buegel);
  for (const s of [-1, 1]) { const m = new THREE.Group(); m.position.set(s * 0.19, 0.185, 0.0); m.rotation.z = -s * Math.PI / 2; K.add(m); m.scale.setScalar(1.08);
    const prof = [[0, 0.05], [0.045, 0.05], [0.058, 0.044], [0.064, 0.03], [0.064, 0.006], [0.058, 0]].map(([r, y]) => new THREE.Vector2(r, y)); const sch = new THREE.Mesh(new THREE.LatheGeometry(prof, 48), schwarz); sch.castShadow = true; m.add(sch);
    const po = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.02, 14, 40), polster); po.rotation.x = Math.PI / 2; po.position.y = -0.006; m.add(po);
    const ri = new THREE.Mesh(new THREE.TorusGeometry(0.0515, 0.0032, 10, 60), gold); ri.rotation.x = Math.PI / 2; ri.position.y = 0.0485; m.add(ri);
    const lo = new THREE.Mesh(new THREE.CircleGeometry(0.044, 48), new THREE.MeshBasicMaterial({ map: logo, color: new THREE.Color(1.1, 1.1, 1.1) })); lo.rotation.x = -Math.PI / 2; lo.position.y = 0.0512; lo.rotation.z = s > 0 ? -Math.PI / 2 : Math.PI / 2; m.add(lo); }
  return { g, K, leib, gold };
}
