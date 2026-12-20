// Requisit für Film 011 „Schau dieses Geschenk nicht zu lange an“ (auch sonst nutzbar):
// christbaum – eckiger Weihnachtsbaum (in Eckhausen ist alles eckig): vier quadratische Etagen, Würfel-Kugeln,
// bunte Lichterkette, die abwechselnd funkelt, goldene Girlande und ein eckiger Stern; steht in einem roten Kübel.
// Lichter und Stern leuchten mit eigenem Material (reine Funktion der Filmzeit, siehe animiere).

import { registriereRequisit, hole } from '../registry.js';

const TAU = Math.PI * 2;

if (!hole('requisiten', 'christbaum')) registriereRequisit({
  name: 'christbaum', aliase: ['eckbaum'],
  beschreibung: 'Eckiger Weihnachtsbaum in vier quadratischen Etagen mit Würfel-Kugeln, funkelnder Lichterkette, goldener Girlande und eckigem Stern.',
  groesse: 2.3, griff: 'beide',
  parameter: {
    hoehe: { typ: 'zahl', min: 1, max: 4, standard: 2.3, beschreibung: 'Höhe bis zur Sternspitze (m)' },
    farbe: { typ: 'farbe', standard: '#2e8b3e', beschreibung: 'Nadeln' },
    topf: { typ: 'farbe', standard: '#c0392b', beschreibung: 'Kübel' },
    lichter: { typ: 'bool', standard: true, beschreibung: 'bunte Lichterkette' },
    girlande: { typ: 'bool', standard: true, beschreibung: 'goldene Girlande' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const g = new THREE.Group();
    const s = o.hoehe / 2.4;                               // gebaut für 2.4 m, dann skaliert
    const baum = new THREE.Group(); baum.scale.setScalar(s); g.add(baum);
    const r = ctx.zufall;

    // Kübel + Stamm
    baum.add(bau.klotz(0.5, 0.3, 0.5, o.topf, [0, 0, 0], { rund: 0.03, rau: 0.6 }));
    baum.add(bau.klotz(0.54, 0.05, 0.54, '#e9b52b', [0, 0.27, 0], { rund: 0.015, rau: 0.35, metall: 0.4 }));
    baum.add(bau.klotz(0.14, 0.3, 0.14, '#7a4a28', [0, 0.3, 0], { rau: 0.9 }));

    // Etagen: quadratische Pyramidenstümpfe (Zylinder mit 4 Segmenten), abwechselnd um 45° gedreht
    const etagen = [];
    for (let i = 0; i < 4; i++) {
      const y0 = 0.45 + i * 0.42, hh = i < 3 ? 0.66 : 0.55;
      const rU = 0.84 - i * 0.18, rO = i < 3 ? rU * 0.38 : 0.04;
      const drehung = i % 2 ? Math.PI / 4 : 0;
      const farbe = i % 2 ? o.farbe : `#${new THREE.Color(o.farbe).multiplyScalar(0.84).getHexString()}`;
      const geo = new THREE.CylinderGeometry(rO, rU, hh, 4, 1);
      const m = new THREE.Mesh(geo, bau.material(farbe, { rau: 0.85, flach: true }));
      m.position.y = y0 + hh / 2; m.rotation.y = drehung; baum.add(m);
      etagen.push({ y0, hh, rU, rO, drehung });
    }
    // Abstand Mitte → Oberfläche einer Etage in Richtung w (Welt-Winkel um die Hochachse) auf Höhe y
    const flaeche = (E, y, w) => {
      const f = (y - E.y0) / E.hh;
      if (f < 0 || f > 1) return 0;
      const rad = E.rU + (E.rO - E.rU) * f;                 // Umkreis-Radius (zu den Ecken)
      // Ecken liegen (lokal) bei 0°, 90° … (+Z, +X …) → Winkel relativ zur nächsten Ecke
      let phi = ((w - E.drehung) % (Math.PI / 2) + Math.PI / 2) % (Math.PI / 2);
      return rad * Math.cos(Math.PI / 4) / Math.cos(phi - Math.PI / 4);
    };
    const radiusBei = (y, w) => Math.max(0, ...etagen.map((E) => flaeche(E, y, w)));

    // Würfel-Kugeln (instanziert, je Etage einige)
    const kugelFarben = ['#e0403a', '#f2c14e', '#2f6fdb', '#e9489e', '#d8dde6', '#ffffff'];
    const liste = [];
    etagen.forEach((E, i) => {
      const n = [9, 7, 5, 3][i];
      for (let j = 0; j < n; j++) {
        const w = (j / n) * TAU + r() * 0.5 + i * 0.7;
        const y = E.y0 + E.hh * (0.22 + r() * 0.3);
        const d = flaeche(E, y, w) + 0.035;
        liste.push({ pos: [Math.sin(w) * d, y, Math.cos(w) * d], rot: [r() * 40, (w * 180) / Math.PI + 45, r() * 40], s: 0.085 + r() * 0.03, farbe: kugelFarben[(i * 3 + j) % kugelFarben.length] });
      }
    });
    const kugelGeo = new THREE.BoxGeometry(1, 1, 1);
    const kugeln = new THREE.InstancedMesh(kugelGeo, bau.material('#ffffff', { rau: 0.28, metall: 0.35 }), liste.length);
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), EU = new THREE.Euler(), SV = new THREE.Vector3(), P = new THREE.Vector3(), C = new THREE.Color();
    liste.forEach((e, i) => {
      EU.set(e.rot[0] * Math.PI / 180, e.rot[1] * Math.PI / 180, e.rot[2] * Math.PI / 180, 'YXZ'); Q.setFromEuler(EU);
      M.compose(P.set(...e.pos), Q, SV.setScalar(e.s)); kugeln.setMatrixAt(i, M); kugeln.setColorAt(i, C.set(e.farbe));
    });
    kugeln.instanceMatrix.needsUpdate = true; if (kugeln.instanceColor) kugeln.instanceColor.needsUpdate = true;
    kugeln.computeBoundingSphere(); baum.add(kugeln);

    // Girlande: goldene Spirale dicht an den Etagen
    if (o.girlande) {
      const pts = [];
      const N = 260, windungen = 3.2;
      for (let k = 0; k <= N; k++) {
        const u = k / N, y = 0.62 + u * 1.62, w = u * windungen * TAU + 0.4;
        const d = radiusBei(y, w) + 0.022;
        pts.push(new THREE.Vector3(Math.sin(w) * d, y - 0.05 * Math.sin(w * 2) ** 2, Math.cos(w) * d));
      }
      const kurve = new THREE.CatmullRomCurve3(pts);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(kurve, 420, 0.016, 6, false), bau.material('#f2c14e', { rau: 0.3, metall: 0.6, leuchten: 0.12, leucht_farbe: '#f2c14e' }));
      baum.add(tube);
    }

    // Lichterkette: vier Farbgruppen mit eigenem Material (funkeln abwechselnd)
    const gruppenMat = [];
    if (o.lichter) {
      const farben = ['#fff1b8', '#ff5a5a', '#6ab8ff', '#ffd24a'];
      const proGruppe = [[], [], [], []];
      const N = 44, windungen = 3.6;
      for (let k = 0; k < N; k++) {
        const u = (k + 0.5) / N, y = 0.58 + u * 1.6, w = u * windungen * TAU + 1.9;
        const d = radiusBei(y, w) + 0.03;
        proGruppe[k % 4].push([Math.sin(w) * d, y, Math.cos(w) * d]);
      }
      const geo = new THREE.SphereGeometry(0.034, 10, 8);
      proGruppe.forEach((pos, gi) => {
        const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(farben[gi]), emissive: new THREE.Color(farben[gi]), emissiveIntensity: 1.6, roughness: 0.4 });
        const im = new THREE.InstancedMesh(geo, mat, pos.length);
        pos.forEach((p, i) => { M.compose(P.set(...p), Q.identity(), SV.setScalar(1)); im.setMatrixAt(i, M); });
        im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.castShadow = false;
        baum.add(im); gruppenMat.push(mat);
      });
    }

    // Eckiger Stern (zwei gekreuzte Doppel-Quadrate)
    const sternMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#ffd23f'), emissive: new THREE.Color('#ffc21f'), emissiveIntensity: 1.1, roughness: 0.35, metalness: 0.3 });
    const stern = new THREE.Group(); stern.position.y = 2.24; baum.add(stern);
    for (const dreh of [0, Math.PI / 2]) {
      const ebene = new THREE.Group(); ebene.rotation.y = dreh; stern.add(ebene);
      for (const z of [0, Math.PI / 4]) {
        const q = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.05), sternMat); q.rotation.z = z; ebene.add(q);
      }
    }
    g.userData.christbaum = { gruppenMat, sternMat, stern };
    return g;
  },
  animiere(obj, t) {
    const u = obj.userData.christbaum;
    if (!u) return;
    u.gruppenMat.forEach((m, i) => { m.emissiveIntensity = 1.0 + 1.3 * (0.5 + 0.5 * Math.sin(t * 2.4 + i * 1.5708)); });
    u.sternMat.emissiveIntensity = 1.0 + 0.35 * Math.sin(t * 1.7);
    u.stern.rotation.y = 0.25 * Math.sin(t * 0.6);
  },
});
