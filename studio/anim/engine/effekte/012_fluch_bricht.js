// Effekt für Film 012 „Jack hält die Zeit an“ (auch sonst nutzbar):
//   fluch_bricht – warmer, goldener Lichtausbruch für die Umarmung, die einen Zauber löst: erst glimmt ein warmes
//                  Licht um die beiden auf und ein Goldwirbel steigt empor, dann ein heller, warmer Blitz mit
//                  langsam drehenden Lichtstrahlen, einer weichen Lichtkugel, Herzen und Funken, die aufsteigen –
//                  und das ganze Bild wird für eine Weile wärmer und heller (Vollbild-Farbstimmung).
//
// Benutzung: "an": "emma" (oder eine Figur in der Mitte der Umarmung), "von" = Beginn des Aufglimmens; der Blitz
// sitzt bei „blitz_bei“ Sekunden nach „von“ (Standard 0.55) – genau dort lässt sich eine Figur unbemerkt
// austauschen (z. B. alter Jack → junger Jack mit „sofort_weg“/„sofort_da“). Reine Funktion der Zeit.

import { registriereEffekt } from '../registry.js';
import { clamp, EASING } from '../zeit.js';
import { farbFilter, funkenWolke, tex, leuchtMat, randKugelMat, festeHuelle, RENDER_NACH_FILTER } from './012_bausteine.js';

const PI = Math.PI;

registriereEffekt({
  name: 'fluch_bricht', aliase: ['zauber_loest_sich', 'liebeslicht', 'umarmungslicht'],
  beschreibung: 'Warmer, goldener Lichtausbruch, der einen Zauber löst (Umarmung): Licht glimmt auf, Goldwirbel steigt, dann warmer Blitz mit drehenden Strahlen, Lichtkugel, Herzen und Funken – das Bild wird eine Weile wärmer.',
  standard_dauer: 3, braucht_ort: true, nachlauf: 1.2,
  parameter: {
    farbe: { typ: 'farbe', standard: '#ffbf47', beschreibung: 'warmes Gold' },
    farbe2: { typ: 'farbe', standard: '#fff0c8', beschreibung: 'helles Licht im Kern' },
    blitz_bei: { typ: 'zahl', min: 0, max: 10, standard: 0.55, beschreibung: 'Sekunden nach „von“, in denen der Blitz am hellsten ist (Figur hier austauschen)' },
    blitz: { typ: 'zahl', min: 0, max: 3, standard: 1, beschreibung: 'Stärke des Blitzes (0 = keiner)' },
    warm: { typ: 'zahl', min: 0, max: 1, standard: 0.6, beschreibung: 'wie warm und hell das ganze Bild wird' },
    herzen: { typ: 'ganzzahl', min: 0, max: 80, standard: 18, beschreibung: 'Herzen, die aufsteigen' },
    funken: { typ: 'ganzzahl', min: 0, max: 600, standard: 160, beschreibung: 'Goldfunken (Wirbel und Ausbruch)' },
    hoehe: { typ: 'zahl', min: 0.5, max: 8, standard: 2.6, beschreibung: 'Höhe des Goldwirbels (m)' },
    radius: { typ: 'zahl', min: 0.2, max: 6, standard: 1.0, beschreibung: 'Radius des Wirbels und der Lichtkugel (m)' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const D = Math.max(0.6, ctx.dauer);
    const B = o.blitz_bei;
    const gold = new THREE.Color(o.farbe), hell = new THREE.Color(o.farbe2);
    const r = ctx.zufall;

    // Farbstimmung: wärmer und heller
    const filter = farbFilter(THREE); g.add(filter.objekt);
    const MULT = [1.1, 1.02, 0.84], LIFT = [0.05, 0.034, 0.012];

    // weiche Lichtkugel (Fresnel) + Glanz um die beiden
    const kugelMat = randKugelMat(THREE, gold.clone().multiplyScalar(1.3));
    kugelMat.uniforms.innen.value = 0.18; kugelMat.uniforms.potenz.value = 1.6;
    const kugel = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20), kugelMat); kugel.renderOrder = RENDER_NACH_FILTER; kugel.frustumCulled = false; g.add(kugel);
    const bb = new THREE.Group(); g.add(bb);
    const schein = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), leuchtMat(THREE, tex(ctx, 'glanz'), gold.clone().multiplyScalar(1.4)));
    schein.renderOrder = RENDER_NACH_FILTER; bb.add(schein);
    const kern = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), leuchtMat(THREE, tex(ctx, 'glanz'), hell.clone().multiplyScalar(2.4)));
    kern.renderOrder = RENDER_NACH_FILTER + 3; bb.add(kern);
    const ring = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), leuchtMat(THREE, tex(ctx, 'ring'), gold.clone().multiplyScalar(2.0)));
    ring.renderOrder = RENDER_NACH_FILTER + 2; bb.add(ring);
    const strahlenGr = new THREE.Group(); bb.add(strahlenGr);
    const strahlen = [];
    for (let i = 0; i < 18; i++) {
      const s = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'strahl'), (i % 3 ? gold : hell).clone().multiplyScalar(1.7)));
      s.geometry = s.geometry.clone(); s.geometry.translate(0, 0.5, 0); s.renderOrder = RENDER_NACH_FILTER + 1;
      const h = new THREE.Group(); h.rotation.z = (i / 18) * 2 * PI + r() * 0.2; h.add(s); strahlenGr.add(h);
      strahlen.push({ s, laenge: 0.8 + r() * 0.9, breite: 0.05 + r() * 0.06, ph: r() * 6 });
    }
    const licht = new THREE.PointLight(gold, 0, 9, 1.5); licht.position.y = 0.3; g.add(licht);

    // Goldwirbel (vor dem Blitz) und Ausbruch (danach) in einer Funkenwolke
    const NF = o.funken, NW = Math.round(NF * 0.45);
    const F = Array.from({ length: NF }, (_, i) => ({ wirbel: i < NW, a: r() * 2 * PI, h: r(), rr: 0.75 + r() * 0.5, ph: r() * 6, v: 1.4 + r() * 2.8, up: (r() - 0.25) * 1.6, gr: 0.6 + r() * 0.8, tw: 2 + r() * 5 }));
    const kamRel = new THREE.Vector3(), wp = new THREE.Vector3();
    const gross = (x, y, z, f) => { const d = Math.hypot(x - kamRel.x, y - kamRel.y, z - kamRel.z); return d < 0.12 ? 0 : Math.max(0.006, Math.min(0.12, 0.014 * d)) * f; };
    const funken = NF > 0 ? funkenWolke(ctx, NF, { farben: [o.farbe, o.farbe2, '#ffd98a'], textur: 'funke', leuchten: 1.5 }, (i, l) => {
      const f = F[i];
      if (f.wirbel) {
        // steigender Wirbel um die Mitte: läuft von Anfang an, wird nach dem Blitz weiter und löst sich auf
        const u = (l * 0.45 + f.h) % 1;
        const w = f.a + l * 3.2 + u * 6;
        const R = o.radius * (1.05 - 0.5 * u) * f.rr * (1 + 0.6 * clamp((l - B) / 1.5));
        const x = Math.cos(w) * R, z = Math.sin(w) * R, y = -0.75 + u * o.hoehe;
        const k = EASING.sanft(clamp(l / 0.35)) * Math.sin(PI * u) * (1 - clamp((l - D) / 0.9));
        return { x, y, z, s: gross(x, y, z, 1.05 * f.gr * k), a: 0.7 + 0.6 * Math.sin(l * f.tw + f.ph), dreh: f.ph + l };
      }
      const n = l - B;
      if (n < 0) return null;
      const k = 1 - Math.exp(-2.6 * n);
      const x = Math.cos(f.a) * f.v * k, z = Math.sin(f.a) * f.v * k, y = f.up * k + 0.35 * n;
      const leb = clamp(1 - (n - 1.2) / 1.4);
      return { x, y, z, s: gross(x, y, z, f.gr * leb), a: 0.7 + 0.6 * Math.sin(l * f.tw + f.ph), dreh: f.ph + l };
    }) : null;
    if (funken) g.add(funken.objekt);

    // Herzen: brechen beim Blitz heraus und steigen schaukelnd auf
    const NH = o.herzen;
    const H = Array.from({ length: NH }, () => ({ a: r() * 2 * PI, v: 0.5 + r() * 1.2, up: 0.35 + r() * 0.5, ph: r() * 6, gr: 0.7 + r() * 0.6, verz: r() * 0.5 }));
    const herzMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff5a7a').multiplyScalar(1.3), side: THREE.DoubleSide, transparent: true, depthWrite: false, fog: false });
    const herzForm = new THREE.Shape();
    herzForm.moveTo(0, -0.45); herzForm.bezierCurveTo(-0.75, 0.05, -0.35, 0.62, 0, 0.22); herzForm.bezierCurveTo(0.35, 0.62, 0.75, 0.05, 0, -0.45);
    const herzen = NH > 0 ? new THREE.InstancedMesh(new THREE.ShapeGeometry(herzForm, 8), herzMat, NH) : null;
    if (herzen) { herzen.frustumCulled = false; festeHuelle(THREE, herzen); herzen.renderOrder = RENDER_NACH_FILTER + 4; g.add(herzen); }
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), QZ = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), ZA = new THREE.Vector3(0, 0, 1);
    const null4 = new THREE.Matrix4().makeScale(0, 0, 0);
    const elternQ = new THREE.Quaternion();

    return {
      objekt: g,
      update(l, info) {
        const kam = info.kamera;
        g.getWorldPosition(wp);
        kamRel.copy(kam.position).sub(wp);
        const dist = Math.max(0.2, kamRel.length());
        const sicht = dist * Math.tan(((kam.fov || 40) * PI) / 360);
        const n = l - B;
        // Hüllkurven
        const glimm = EASING.sanft(clamp(l / Math.max(0.05, B)));
        const blitz = o.blitz * (n < 0 ? Math.pow(clamp(1 + n / 0.12), 2) : Math.exp(-n / 0.32));
        const ende = 1 - EASING.sanft(clamp((l - D) / 1.1));
        const nach = n > 0 ? 0.55 + 0.45 * Math.exp(-n / 1.2) : 1;
        // Farbstimmung
        filter.setze(o.warm * Math.min(glimm, ende) * (0.75 + 0.25 * Math.min(1, blitz)), MULT, LIFT);
        // Lichtkugel
        const R = o.radius * (0.55 + 0.6 * glimm + 0.5 * clamp(n / 0.6) * (n > 0 ? 1 : 0));
        kugel.scale.setScalar(R); kugelMat.uniforms.deckkraft.value = 0.55 * glimm * ende * nach;
        // zur Kamera gedreht: Schein, Kern, Ring, Strahlen
        g.getWorldQuaternion(bb.quaternion).invert().multiply(kam.quaternion);
        schein.scale.setScalar(Math.min(sicht * 0.9, 1.6 * o.radius + 0.6) * (0.7 + 0.3 * glimm)); schein.material.opacity = 0.55 * glimm * ende * nach;
        kern.visible = blitz > 0.01;
        if (kern.visible) { kern.scale.setScalar(Math.min(sicht * (0.3 + 0.55 * Math.min(blitz, 1.5)), 0.6 + 1.4 * Math.min(blitz, 1.5))); kern.material.opacity = Math.min(1, blitz); }
        const ur = clamp(n / 0.9);
        ring.visible = n > 0 && ur < 1;
        if (ring.visible) { ring.scale.setScalar(Math.min(sicht * 1.6, 5) * EASING.raus(ur) + 0.1); ring.material.opacity = 0.9 * (1 - ur) * Math.min(1, o.blitz + 0.2); }
        strahlenGr.rotation.z = l * 0.25;
        const sh = Math.min(sicht, 3.2);
        for (const st of strahlen) {
          const k = (n < 0 ? 0.35 * glimm * clamp((l - 0.15) / 0.3) : Math.max(0.35 * nach, Math.min(1, blitz))) * ende;
          st.s.visible = k > 0.01 && o.blitz > 0;
          if (st.s.visible) {
            const puls = 0.85 + 0.15 * Math.sin(l * 2.2 + st.ph);
            st.s.scale.set(sh * st.breite, sh * st.laenge * (0.45 + 0.75 * Math.min(1, blitz + 0.3)) * puls, 1);
            st.s.material.opacity = 0.75 * k;
          }
        }
        licht.intensity = (1.2 * glimm + 4 * Math.min(1, blitz)) * ende;
        if (funken) funken.update(l, info);
        // Herzen
        if (herzen) {
          if (herzen.parent) herzen.parent.getWorldQuaternion(elternQ).invert();
          let vis = 0;
          for (let i = 0; i < NH; i++) {
            const h = H[i];
            const m = n - h.verz;
            if (m <= 0) { herzen.setMatrixAt(i, null4); continue; }
            const k = 1 - Math.exp(-2.2 * m);
            const x = Math.cos(h.a) * h.v * k + 0.08 * Math.sin(m * 2.4 + h.ph), z = Math.sin(h.a) * h.v * k, y = 0.4 + h.up * m + 0.25 * k;
            const leb = clamp(m / 0.15) * clamp(1 - (m - 1.6) / 0.8) * ende;
            const sz = gross(x, y, z, 2.2 * h.gr * leb);
            if (sz <= 1e-4) { herzen.setMatrixAt(i, null4); continue; }
            Q.copy(elternQ).multiply(kam.quaternion); QZ.setFromAxisAngle(ZA, 0.25 * Math.sin(m * 3 + h.ph)); Q.multiply(QZ);
            P.set(x, y, z); S.setScalar(sz); M.compose(P, Q, S); herzen.setMatrixAt(i, M); vis++;
          }
          herzen.instanceMatrix.needsUpdate = true; herzen.visible = vis > 0;
        }
      },
    };
  },
});
