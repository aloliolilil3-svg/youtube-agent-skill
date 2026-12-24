// Requisiten Blumen (Film 040, auch sonst nutzbar) – beide reagieren auf den Effekt „oeffnen“ (0 → 1):
//   topfblume   – eine einzelne Blume in einer Teekanne oder im Topf: 0 = verwelkt (Stiel hängt, Blätter braun) … 1 = blüht
//   blumenbeet  – (Blüten rund oder als leuchtende Sternblumen) ein ganzer Garten, der in einer Welle aus dem Boden ploppt: 0 = nur Erde … 1 = alles blüht
//   strohhalm   – langer gestreifter Strohhalm mit Looping
// "offen" = Anfangszustand. Beispiel: { "typ": "oeffnen", "requisit": "garten", "von": "S21~garden", "dauer": 1.6, "federn": false }

import { registriereRequisit } from '../registry.js';
import { grundzustand } from '../bibliothek/teile.js';
import { hellig, mische } from '../farben.js';

const PI = Math.PI;
const klemm = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const glatt = (x) => { const u = klemm(x); return u * u * (3 - 2 * u); };
const plopp = (x) => { const u = klemm(x); return u <= 0 ? 0 : u >= 1 ? 1 : 1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2; };   // schießt leicht über

/** Zacke einer Sternblume: flache, eckige Spitze nach +Y (Breite, Höhe, Dicke = 1). */
let ZACKE = null;
function zackenGeo(THREE) { if (!ZACKE) { ZACKE = new THREE.ConeGeometry(0.62, 1, 4); ZACKE.rotateY(PI / 4); ZACKE.translate(0, 0.5, 0); ZACKE = ZACKE.toNonIndexed(); ZACKE.computeVertexNormals(); } return ZACKE; }

registriereRequisit({
  name: 'topfblume', aliase: ['blume_im_topf', 'teekannenblume', 'flower_pot'],
  beschreibung: 'Einzelne große Blume in einer gelben Teekanne (oder im Topf); mit dem Effekt „oeffnen“ blüht sie auf (0 = verwelkt … 1 = blüht), mit "zu": true verwelkt sie.',
  groesse: 1, griff: 'beide',
  parameter: {
    farbe: { typ: 'farbe', standard: '#ff5fa2', beschreibung: 'Blütenblätter' },
    mitte: { typ: 'farbe', standard: '#ffd23f', beschreibung: 'Blütenmitte' },
    form: { typ: 'wahl', werte: ['rund', 'stern'], standard: 'rund', beschreibung: 'Blüte: rund (8 Blätter) oder stern (Sternblume mit 5 Zacken)' },
    leuchten: { typ: 'zahl', min: 0, max: 3, standard: 0.18, beschreibung: 'wie stark die Blüte glüht, wenn sie blüht (Sternblume bei Nacht 1.2)' },
    gefaess: { typ: 'wahl', werte: ['teekanne', 'topf'], standard: 'teekanne', beschreibung: 'worin sie steht' },
    gefaessfarbe: { typ: 'farbe', standard: '#ffd23f', beschreibung: 'Farbe von Kanne oder Topf' },
    offen: { typ: 'zahl', min: 0, max: 1, standard: 1, beschreibung: 'Anfangszustand (0 = verwelkt, 1 = blüht)' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const g = new THREE.Group();
    const f = o.gefaessfarbe;
    if (o.gefaess === 'teekanne') {
      g.add(bau.klotz(0.26, 0.20, 0.22, f, [0, 0.015, 0], { rund: 0.055, rau: 0.35 }), bau.klotz(0.20, 0.03, 0.17, hellig(f, -0.18), [0, 0, 0], { rund: 0.012 }));
      const tuelle = bau.kiste(0.055, 0.16, 0.055, f, { rund: 0.02, rau: 0.35 }); tuelle.position.set(-0.165, 0.135, 0); tuelle.rotation.z = 0.75; g.add(tuelle);
      const henkel = bau.torus(0.062, 0.018, f, { rau: 0.35 }); henkel.position.set(0.145, 0.12, 0); g.add(henkel);
      for (const [x, y] of [[-0.06, 0.09], [0.05, 0.13], [0.0, 0.07]]) { const p = bau.kiste(0.036, 0.036, 0.01, '#ffffff', { rund: 0.004, schatten: false }); p.position.set(x, y, 0.112); p.rotation.z = 0.785; g.add(p); }
    } else { g.add(bau.zylinder(0.15, 0.11, 0.19, f, { segmente: 14, pos: [0, 0.095, 0] }), bau.zylinder(0.165, 0.165, 0.045, hellig(f, -0.12), { segmente: 14, pos: [0, 0.19, 0] })); }
    g.add(bau.klotz(0.19, 0.03, 0.15, '#5b3a24', [0, 0.195, 0], { rund: 0.01, rau: 1, schatten: false }));
    // Stiel aus 5 Gliedern (jedes hängt am vorigen → biegt sich weich), oben die Blüte
    const gruen = new THREE.Color('#3f9b3a'), braun = new THREE.Color('#8a7440'), stielMat = bau.material('#3f9b3a', { rau: 0.8, eigen: true });
    const NG = 5, L = 0.068, glied = [];
    let eltern = new THREE.Group(); eltern.position.y = 0.21; g.add(eltern);
    for (let i = 0; i < NG; i++) { const k = new THREE.Group(); if (i) k.position.y = L; eltern.add(k); const s = bau.kiste(0.026, L * 1.15, 0.026, '#3f9b3a', { rund: 0.008, material: stielMat }); s.position.y = L / 2; k.add(s); glied.push(k); eltern = k; }
    const blatt = [-1, 1].map((sei, i) => { const b = new THREE.Group(); b.position.set(0, L * 0.6, 0); const m = bau.kiste(0.12, 0.014, 0.055, '#3f9b3a', { rund: 0.006, material: stielMat }); m.position.x = sei * 0.062; b.add(m); glied[1 + i].add(b); return { b, sei }; });
    const kopf = new THREE.Group(); kopf.position.y = L; glied[NG - 1].add(kopf);
    const bl = new THREE.Color(o.farbe), blMat = bau.material(o.farbe, { rau: 0.6, eigen: true, leuchten: Math.max(0.01, o.leuchten) }), miMat = bau.material(o.mitte, { rau: 0.6, eigen: true, leuchten: 0.35 });
    const mitte = bau.kiste(0.075, 0.075, 0.055, o.mitte, { rund: 0.02, material: miMat }); mitte.position.z = 0.022; kopf.add(mitte);
    const blaetter = [], stern = o.form === 'stern', NP = stern ? 5 : 8;
    for (let i = 0; i < NP; i++) {
      const h = new THREE.Group(); h.rotation.z = (i / NP) * 2 * PI; const k = new THREE.Group(); k.position.y = stern ? 0.026 : 0.034;
      const m = stern ? new THREE.Mesh(zackenGeo(THREE), blMat) : bau.kiste(0.064, 0.095, 0.024, o.farbe, { rund: 0.012, material: blMat });
      if (stern) { m.scale.set(0.105, 0.135, 0.05); m.castShadow = true; } else m.position.y = 0.045;
      k.add(m); h.add(k); kopf.add(h); blaetter.push(k);
    }
    const miF = new THREE.Color(o.mitte), dunkel = new THREE.Color(mische(o.farbe, '#7a5a3a', 0.72));
    g.userData.oeffnen = (k0) => {
      const k = klemm(k0, 0, 1.08), w = 1 - Math.min(1, k);
      glied.forEach((q, i) => { q.rotation.z = -(0.03 + w * (0.24 + 0.16 * i)); q.rotation.x = 0.05 * w; });
      kopf.rotation.set(0.0, 0, w * 0.35); kopf.scale.setScalar(0.62 + 0.38 * k);
      for (const b of blaetter) b.rotation.x = -0.10 + w * 1.15;
      for (const b of blatt) b.b.rotation.z = b.sei * (0.45 - w * 1.25);
      stielMat.color.copy(gruen).lerp(braun, w * 0.8); blMat.color.copy(bl).lerp(dunkel, w * 0.85); miMat.color.copy(miF).lerp(dunkel, w * 0.6);
      blMat.emissiveIntensity = o.leuchten * k * k; miMat.emissiveIntensity = 0.35 * k;
    };
    g.userData.offen_standard = o.offen; g.userData.oeffnen(o.offen);
    return g;
  },
  animiere: grundzustand,
});

registriereRequisit({
  name: 'blumenbeet', aliase: ['garten_waechst', 'blumengarten', 'flower_garden'],
  beschreibung: 'Garten aus vielen eckigen Blumen, der mit dem Effekt „oeffnen“ in einer Welle von der Mitte nach außen aus dem Boden ploppt (0 = nichts … 1 = alles blüht).',
  groesse: 1, griff: 'keine',
  parameter: {
    breite: { typ: 'zahl', min: 0.5, max: 30, standard: 6, beschreibung: 'Breite (m)' },
    tiefe: { typ: 'zahl', min: 0.5, max: 30, standard: 3, beschreibung: 'Tiefe (m)' },
    anzahl: { typ: 'ganzzahl', min: 3, max: 600, standard: 130, beschreibung: 'Anzahl Blumen' },
    hoehe: { typ: 'zahl', min: 0.1, max: 3, standard: 0.5, beschreibung: 'Höhe der Blumen (m)' },
    farben: { typ: 'liste', element: { typ: 'farbe' }, beschreibung: 'Blütenfarben (Standard bunt)' },
    form: { typ: 'wahl', werte: ['rund', 'stern'], standard: 'rund', beschreibung: 'Blüten: rund oder stern (Sternblumen)' },
    leuchten: { typ: 'zahl', min: 0, max: 3, standard: 0, beschreibung: 'Blüten glühen in ihrer Farbe (Sternblumen bei Nacht 0.5, kräftige Farben)' },
    freihalten: { typ: 'liste', element: { typ: 'liste', element: { typ: 'zahl' } }, beschreibung: 'Kreise ohne Blumen [[x, z, radius], …] relativ zur Beetmitte (z. B. wo Figuren stehen)' },
    offen: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'Anfangszustand (0 = nichts zu sehen, 1 = alles blüht)' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const r = ctx.zufall;
    const g = new THREE.Group();
    const FA = o.farben && o.farben.length ? o.farben : ['#ff5fa2', '#ffd23f', '#ffffff', '#b06bff', '#ff7a2f', '#4db8ff', '#ff4d5e'];
    const blumen = [];
    for (let i = 0, v = 0; i < o.anzahl && v < o.anzahl * 12; v++) {
      const x = (r() - 0.5) * o.breite, z = (r() - 0.5) * o.tiefe;
      if ((o.freihalten || []).some(([a, b, q]) => Math.hypot(x - a, z - b) < q)) continue;
      if (blumen.some((b) => Math.hypot(b.x - x, b.z - z) < 0.13)) continue;
      const mitte = Math.hypot(x / o.breite, z / o.tiefe) * 2;
      blumen.push({ x, z, h: o.hoehe * (0.55 + 0.6 * r()), s: 0.75 + 0.55 * r(), w: r() * 6.28, f: FA[Math.floor(r() * FA.length)], ab: Math.min(1, mitte) * 0.62 + r() * 0.12, ph: r() * 6.28 }); i++;
    }
    const n = blumen.length, box = bau.kiste(1, 1, 1, '#ffffff', { rund: 0.12 }).geometry;
    const gruppe = (zahl, mat) => { const m = new THREE.InstancedMesh(box, mat, Math.max(1, zahl)); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; m.userData.keine_verdeckung = true; g.add(m); return m; };
    const stern = o.form === 'stern', NB = stern ? 5 : 6;
    const stiele = gruppe(n * 3, bau.material('#4aa53f', { rau: 0.85 }));
    const blMat = o.leuchten > 0 ? new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 1, 1).multiplyScalar(0.3 + 0.6 * o.leuchten) }) : bau.material('#ffffff', { rau: 0.6, eigen: true });
    const blaetter = new THREE.InstancedMesh(stern ? zackenGeo(THREE) : box, blMat, Math.max(1, n * NB)); blaetter.castShadow = o.leuchten <= 0; blaetter.receiveShadow = o.leuchten <= 0; blaetter.frustumCulled = false; blaetter.userData.keine_verdeckung = true; g.add(blaetter);
    const herz = gruppe(n, bau.material(stern ? '#fff6d0' : '#ffe27a', { rau: 0.6, leuchten: stern ? 0.8 : 0.25 }));
    const C = new THREE.Color(); blumen.forEach((b, i) => { for (let j = 0; j < NB; j++) blaetter.setColorAt(i * NB + j, C.set(hellig(b.f, (j % 2) * 0.08))); });
    const M = new THREE.Matrix4(), B = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3(), X = new THREE.Matrix4();
    const stand = { k: o.offen, t: 0 };
    const zeigen = () => {
      blumen.forEach((b, i) => {
        const u = plopp((stand.k * 1.0 - b.ab * 0.74) / 0.26), auf = plopp((stand.k - b.ab * 0.74 - 0.06) / 0.2), h = Math.max(1e-4, b.h * u);
        const wind = 0.06 * Math.sin(stand.t * 1.7 + b.ph + b.x);
        B.makeRotationFromEuler(E.set(0, b.w, wind)); B.setPosition(b.x, 0, b.z);
        stiele.setMatrixAt(i * 3, X.multiplyMatrices(B, M.compose(P.set(0, h / 2, 0), Q.identity(), S.set(0.03, h, 0.03))));
        for (const [j, sei] of [[1, -1], [2, 1]]) stiele.setMatrixAt(i * 3 + j, X.multiplyMatrices(B, M.compose(P.set(sei * 0.055, h * (0.3 + 0.12 * j), 0), Q.setFromEuler(E.set(0, 0, sei * 0.5)), S.set(0.11 * u + 1e-4, 0.016, 0.05 * u + 1e-4))));
        // Blüte schaut schräg nach oben vorn
        const bs = Math.max(1e-4, b.s * auf);
        X.makeRotationFromEuler(E.set(-0.75, -b.w + 0.5 * Math.sin(b.ph), 0)); X.setPosition(0, h, 0); X.premultiply(B); const K = X.clone();
        herz.setMatrixAt(i, M.compose(P.set(0, 0, 0.02 * bs), Q.identity(), S.set(0.075 * bs, 0.075 * bs, 0.055 * bs)).premultiply(K));
        for (let j = 0; j < NB; j++) { const w = (j / NB) * 2 * PI; blaetter.setMatrixAt(i * NB + j, stern ? M.compose(P.set(Math.sin(w) * 0.022 * bs, Math.cos(w) * 0.022 * bs, 0), Q.setFromEuler(E.set(0, 0, -w)), S.set(0.10 * bs, 0.135 * bs, 0.05 * bs)).premultiply(K) : M.compose(P.set(Math.sin(w) * 0.078 * bs, Math.cos(w) * 0.078 * bs, 0), Q.setFromEuler(E.set(0, 0, -w)), S.set(0.066 * bs, 0.092 * bs, 0.026 * bs)).premultiply(K)); }
      });
      for (const m of [stiele, blaetter, herz]) m.instanceMatrix.needsUpdate = true;
      g.visible = stand.k > 0.001;
    };
    g.userData.oeffnen = (k) => { stand.k = klemm(k); zeigen(); };
    g.userData.setzeZeit = (t) => { stand.t = t; };
    g.userData.offen_standard = o.offen; g.userData.oeffnen(o.offen);
    return g;
  },
  animiere(g, t) { g.userData.setzeZeit(t); grundzustand(g); },
});

registriereRequisit({
  name: 'strohhalm', aliase: ['trinkhalm', 'straw'],
  beschreibung: 'Langer, rot-weiß gestreifter Knick-Strohhalm: Mundstück am Ursprung (zeigt nach −Z zum Gesicht), der Halm reicht „laenge“ Meter nach +Z.',
  groesse: 1, griff: 'eine',
  parameter: { laenge: { typ: 'zahl', min: 0.2, max: 6, standard: 1.2, beschreibung: 'Länge (m)' }, farbe: { typ: 'farbe', standard: '#e0403a', beschreibung: 'Streifen' }, schleife: { typ: 'bool', standard: true, beschreibung: 'mit lustigem Looping in der Mitte' } },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const g = new THREE.Group(), L = o.laenge, P = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.0, L * 0.28)];
    if (o.schleife) { const R = Math.min(0.13, L * 0.13), z = L * 0.42; for (let i = 0; i <= 12; i++) { const a = -PI / 2 + (i / 12) * 2 * PI; P.push(new THREE.Vector3(0.05 * (i / 12), R + Math.sin(a) * R, z + Math.cos(a) * R)); } }
    P.push(new THREE.Vector3(0.05, 0.0, L * 0.66), new THREE.Vector3(0.05, 0.02, L));
    const t = bau.canvasTextur(`strohhalm|${o.farbe}`, 64, 64, (x) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, 64, 64); x.fillStyle = o.farbe; x.fillRect(0, 0, 32, 64); });
    const tx = t.clone(); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(Math.round(L * 12), 1); tx.needsUpdate = true;
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P, false, 'catmullrom', 0.4), 90, 0.017, 8), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.4 })); m.castShadow = true; m.userData.keine_verdeckung = true; g.add(m);
    return g;
  },
});
