// Effekt für Film 012 „Jack hält die Zeit an“ (auch sonst nutzbar):
//   zeitstopp – der Moment, in dem die Zeit stehen bleibt: greller Gold-Blitz an der Uhr, Strahlen, ein goldener
//               Ring rast über das Bild und als Lichtwelle über die ganze Welt (Kugel, Ring in Uhrhöhe und über
//               den Boden), Goldfunken fliegen mit und bleiben schwebend in der Luft hängen. Solange die Zeit
//               steht, sind die Farben kühler und blasser (Vollbild-Farbstimmung; die Goldfunken leuchten darüber).
//               Bei „bis“ läuft die Zeit weiter: warmer Puls, der Ring zieht sich zusammen, die Farben kehren zurück.
//
// Benutzung: "an": "uhr1" (Requisit „taschenuhr“) oder "jack.hand_rechts"; "von" = Klick (Zeit steht),
// "bis" = Klick (Zeit läuft weiter). Die Größen von Blitz und Bildschirm-Ring richten sich nach dem Abstand der
// Kamera – in der Nahaufnahme genauso eindrucksvoll wie in der Totale. Reine Funktion der Zeit.

import { registriereEffekt } from '../registry.js';
import { clamp, EASING } from '../zeit.js';
import { farbFilter, funkenWolke, tex, leuchtMat, randKugelMat, RENDER_NACH_FILTER } from './012_bausteine.js';

const PI = Math.PI;

registriereEffekt({
  name: 'zeitstopp', aliase: ['zeit_anhalten', 'zeitstillstand', 'time_stop'],
  beschreibung: 'Die Zeit bleibt stehen: Gold-Blitz und Strahlen an der Uhr, ein goldener Ring rast als Welle über die Welt, Goldfunken bleiben schwebend hängen, die Farben werden kühler und blasser – bei „bis“ läuft die Zeit mit einem warmen Puls weiter.',
  standard_dauer: 3, braucht_ort: true, nachlauf: 1.2,
  parameter: {
    farbe: { typ: 'farbe', standard: '#ffc23a', beschreibung: 'Gold der Welle, der Strahlen und Funken' },
    farbe2: { typ: 'farbe', standard: '#fff2c2', beschreibung: 'helles Gold im Kern des Blitzes' },
    radius: { typ: 'zahl', min: 2, max: 200, standard: 40, beschreibung: 'so weit läuft die Lichtwelle über die Welt (m)' },
    welle: { typ: 'zahl', min: 0.2, max: 4, standard: 1.5, beschreibung: 'Sekunden, bis die Welle ganz draußen ist (sie startet langsam und wird immer schneller)' },
    kuehl: { typ: 'zahl', min: 0, max: 1, standard: 0.75, beschreibung: 'wie stark die Farben kühler und blasser werden, solange die Zeit steht (0 = gar nicht)' },
    funken: { typ: 'ganzzahl', min: 0, max: 400, standard: 110, beschreibung: 'Goldfunken, die mit der Welle fliegen und schwebend hängen bleiben' },
    funken_weite: { typ: 'zahl', min: 0.2, max: 30, standard: 3.5, beschreibung: 'so weit fliegen die Funken, bevor sie schweben (m)' },
    blitz: { typ: 'zahl', min: 0, max: 3, standard: 1, beschreibung: 'Stärke des Blitzes an der Uhr (0 = keiner)' },
    boden: { typ: 'bool', standard: true, beschreibung: 'zusätzlich ein Lichtring über den Boden (gut in der Totale)' },
    weiter: { typ: 'bool', standard: true, beschreibung: 'bei „bis“ läuft die Zeit sichtbar weiter (warmer Puls, Farben kehren zurück); false = Farben bleiben bis Szenenende kühl' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const D = Math.max(0.3, ctx.dauer);
    const gold = new THREE.Color(o.farbe), hell = new THREE.Color(o.farbe2);

    // 1) Farbstimmung (Vollbild): kühler, blasser
    const filter = farbFilter(THREE);
    g.add(filter.objekt);
    const MULT = [0.72, 0.86, 1.1], LIFT = [0.014, 0.022, 0.042];

    // 2) Lichtwelle: Fresnel-Kugel, Ring in Uhrhöhe, Ring über den Boden
    const kugelMat = randKugelMat(THREE, gold.clone().multiplyScalar(1.6));
    const kugel = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), kugelMat);
    kugel.renderOrder = RENDER_NACH_FILTER; kugel.frustumCulled = false; g.add(kugel);
    const ringMat = leuchtMat(THREE, tex(ctx, 'ring'), gold.clone().multiplyScalar(2.2));
    const ring = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), ringMat); ring.rotation.x = -PI / 2; ring.renderOrder = RENDER_NACH_FILTER; g.add(ring);
    const bodenGr = new THREE.Group(); g.add(bodenGr);
    const bodenRing = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), leuchtMat(THREE, tex(ctx, 'ring'), gold.clone().multiplyScalar(1.8)));
    bodenRing.rotation.x = -PI / 2; bodenRing.renderOrder = RENDER_NACH_FILTER; bodenGr.add(bodenRing);

    // 3) Bildschirm-Ring (immer zur Kamera, Größe nach Kameraabstand), Blitz-Kern, Strahlen
    const bb = new THREE.Group(); g.add(bb);
    const bbRing = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), leuchtMat(THREE, tex(ctx, 'ring'), gold.clone().multiplyScalar(2.4)));
    bbRing.renderOrder = RENDER_NACH_FILTER + 2; bb.add(bbRing);
    const kern = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), leuchtMat(THREE, tex(ctx, 'glanz'), hell.clone().multiplyScalar(2.6)));
    kern.renderOrder = RENDER_NACH_FILTER + 3; bb.add(kern);
    const strahlen = [];
    const r = ctx.zufall;
    for (let i = 0; i < 14; i++) {
      const s = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'strahl'), (i % 2 ? hell : gold).clone().multiplyScalar(2.2)));
      s.geometry = s.geometry.clone(); s.geometry.translate(0, 0.5, 0);
      s.renderOrder = RENDER_NACH_FILTER + 1;
      const halter = new THREE.Group(); halter.rotation.z = (i / 14) * 2 * PI + r() * 0.25; halter.add(s); bb.add(halter);
      strahlen.push({ s, laenge: 0.75 + r() * 0.6, breite: 0.035 + r() * 0.03, verz: r() * 0.06 });
    }
    // Lichtschein (kurz) – ein Punktlicht, damit Gesichter und Hände golden aufleuchten
    const licht = new THREE.PointLight(gold, 0, 7, 1.6); g.add(licht);

    const kamRel = new THREE.Vector3(), wp = new THREE.Vector3();
    // 4) Goldfunken: fliegen mit der Welle hinaus, bremsen, schweben (leicht wabernd); bei „bis“ sinken sie und verlöschen
    const N = o.funken;
    // die Hälfte bleibt nah an der Uhr (Nahaufnahme), die andere fliegt weit hinaus (Totale)
    const Z = Array.from({ length: N }, (_, i) => { const u = r() * 2 - 1, a = r() * 2 * PI, s = Math.sqrt(1 - u * u); const nah = i % 2 === 0; return { d: [Math.cos(a) * s, u * 0.75 + 0.1, Math.sin(a) * s], w: nah ? 0.07 + 0.35 * r() : o.funken_weite * (0.2 + 0.8 * Math.sqrt(r())), ph: r() * 2 * PI, gr: 0.6 + r() * 0.8, tw: 2 + r() * 4, nah }; });
    const funken = N > 0 ? funkenWolke(ctx, N, { farben: [o.farbe, o.farbe2, '#ffe08a'], textur: 'funke', leuchten: 1.25 }, (i, l, info) => {
      const z = Z[i];
      const ein = clamp(l / 0.05);
      const k = 1 - Math.exp(-3.2 * l);                 // fliegen und bremsen
      const wb = z.nah ? 0.012 : 0.06;
      const wab = wb * Math.sin(l * 1.3 + z.ph);
      let x = z.d[0] * z.w * k + wab, y = z.d[1] * z.w * k + wb * 0.8 * Math.sin(l * 0.9 + z.ph * 2), zz = z.d[2] * z.w * k + wb * Math.cos(l * 1.1 + z.ph);
      let a = 0.75 + 0.45 * Math.sin(l * z.tw + z.ph);
      if (o.weiter && l > D) { const n = l - D; y -= 0.9 * n * n; a *= Math.max(0, 1 - n / 0.9); }
      // fast gleich große Funken in jeder Einstellung: Größe wächst mit dem Abstand zur Kamera
      const d = Math.hypot(x - kamRel.x, y - kamRel.y, zz - kamRel.z);
      if (d < 0.12) return null;
      const s = Math.max(0.005, Math.min(0.13, 0.016 * d)) * z.gr * ein;
      return { x, y, z: zz, s, a, dreh: z.ph + l * 0.6 };
    }) : null;
    if (funken) g.add(funken.objekt);

    return {
      objekt: g,
      update(l, info) {
        const kam = info.kamera;
        g.getWorldPosition(wp);
        const dist = Math.max(0.15, kam.position.distanceTo(wp));
        const sicht = dist * Math.tan(((kam.fov || 40) * PI) / 360);   // halbe Bildhöhe in Höhe der Uhr (m)

        // Farbstimmung: blendet ein, während die Welle die Kamera erreicht; hält bis „bis“; blendet mit dem Puls aus
        const ein = EASING.sanft(clamp((l - 0.04) / (0.25 + 0.35 * o.welle)));
        const aus = o.weiter ? 1 - EASING.sanft(clamp((l - D - 0.05) / 0.45)) : 1;
        filter.setze(o.kuehl * Math.min(ein, aus), MULT, LIFT);

        // Lichtwelle
        const uw = clamp(l / o.welle), ew = Math.pow(uw, 1.35);
        const R = 0.05 + o.radius * ew;
        const wel = l < o.welle + 0.05;
        kugel.visible = wel; ring.visible = wel; bodenGr.visible = wel && o.boden;
        if (wel) {
          const fade = Math.pow(1 - uw, 1.1);
          kugel.scale.setScalar(R); kugelMat.uniforms.deckkraft.value = 0.95 * fade;
          ring.scale.setScalar(R); ringMat.opacity = fade;
          bodenGr.position.y = -wp.y + 0.03; bodenRing.scale.setScalar(R * 0.98); bodenRing.material.opacity = 0.9 * fade;
        }

        // Bildschirm-Ring, Kern und Strahlen zur Kamera gedreht
        g.getWorldQuaternion(bb.quaternion).invert().multiply(kam.quaternion);
        const ub = clamp(l / 0.55);
        bbRing.visible = l < 0.6;
        if (bbRing.visible) { bbRing.scale.setScalar(sicht * (0.08 + 1.5 * EASING.raus(ub))); bbRing.material.opacity = 1 - EASING.rein(ub); }
        const kb = o.blitz * Math.max(0, l < 0.06 ? l / 0.06 : 1 - EASING.raus(clamp((l - 0.06) / 0.5)));
        kern.visible = kb > 0.01;
        if (kern.visible) { kern.scale.setScalar(Math.min(sicht * (0.25 + 0.5 * kb), 0.35 + 0.9 * kb)); kern.material.opacity = Math.min(1, kb); }
        for (const st of strahlen) {
          const us = clamp((l - st.verz) / 0.5);
          const on = o.blitz > 0 && us > 0 && us < 1;
          st.s.visible = on;
          const gr = Math.min(sicht, 2.4);   // in der Totale nicht größer als ein paar Meter
          if (on) { st.s.scale.set(gr * st.breite * (1 - us * 0.5), gr * st.laenge * (0.25 + 1.1 * EASING.raus(us)), 1); st.s.material.opacity = (1 - us) * Math.min(1, o.blitz); }
        }
        licht.intensity = 3.5 * kb;

        // Bei „bis“: warmer Puls – Ring zieht sich zusammen, kurzes Aufleuchten
        if (o.weiter && l > D) {
          const n = l - D, up = clamp(n / 0.45);
          bbRing.visible = up < 1;
          if (bbRing.visible) { bbRing.scale.setScalar(sicht * (1.4 - 1.3 * EASING.raus(up))); bbRing.material.opacity = 0.9 * (1 - up); }
          const kp = 0.6 * Math.min(1, o.blitz + 0.3) * Math.max(0, n < 0.08 ? n / 0.08 : 1 - clamp((n - 0.08) / 0.4));
          kern.visible = kp > 0.01;
          if (kern.visible) { kern.scale.setScalar(Math.min(sicht * (0.2 + 0.35 * kp), 0.3 + 0.6 * kp)); kern.material.opacity = kp; }
          licht.intensity = 2.5 * kp;
        }
        kamRel.copy(kam.position).sub(wp);
        if (funken) funken.update(l, info);
      },
    };
  },
});
