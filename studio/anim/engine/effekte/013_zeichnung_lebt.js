// Effekte für Film 013 „In dieser Stadt wird jede Zeichnung lebendig“ (auch sonst nutzbar):
//   bild_entsteht   – ein Bild entsteht Strich für Strich auf einem „skizzenbuch“ (Fortschritt von → bis), danach bleibt es.
//   zeichnung_lebt  – der Moment, in dem eine Zeichnung echt wird: goldene Funken explodieren aus dem Papier („an“ =
//                     das Skizzenbuch: der Stoß kommt genau aus der Seite), ein Blitz, ein Funkenstrom fliegt zum Ding,
//                     und das Ding („objekt“ = Requisit oder Figur) ploppt mit Überschwingen in die Welt – auf Wunsch
//                     erscheint es höher und fällt an seinen Platz (z. B. in die Arme: „fallen“).
// Reine Funktionen der Zeit: Größe/Lage/Sichtbarkeit des Dings werden jedes Bild neu gesetzt (die Laufzeit setzt
// Hülle bzw. Figur jedes Bild zurück; 013-Requisiten auch die Größe), Teilchenbahnen sind Formeln mit festem Zufall.

import { registriereEffekt } from '../registry.js';
import { ZEICHNUNG_NAMEN } from '../requisiten/013_zeichnungen.js';
import { BLEIBT, szeneVon, zielSuchen, teileVon, weltBox, basisSkala, feder, tex, leuchtWolke, leuchtMat, klemm, glatt } from './013_bausteine.js';

const ID = { typ: 'text', muster: '^[a-z][a-z0-9_]{0,23}$', muster_text: 'Requisit-ID wie im Drehbuch (z. B. "buch").', beschreibung: 'ID eines Requisits „skizzenbuch“ dieser Szene', pflicht: true };
const VERLAUF = { linear: (u) => u, sanft: glatt, raus: (u) => 1 - (1 - u) * (1 - u), rein: (u) => u * u };

registriereEffekt({
  name: 'bild_entsteht', aliase: ['zeichnung_entsteht', 'strich_fuer_strich'],
  beschreibung: 'Ein Bild entsteht Strich für Strich auf einem „skizzenbuch“ („requisit“ – andere Requisiten bleiben unverändert): erst die Umrisse, dann das Ausmalen – zwischen „von“ und „bis“ vom Fortschritt „von_fortschritt“ zu „bis_fortschritt“; danach bleibt es so (mehrere nacheinander in zeitlicher Reihenfolge eintragen).',
  standard_dauer: 2, welt: true, nachlauf: BLEIBT,
  parameter: {
    requisit: ID,
    zeichnung: { typ: 'wahl', werte: ZEICHNUNG_NAMEN, beschreibung: 'Bild (ohne Angabe: das Bild des Skizzenbuchs)' },
    von_fortschritt: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'Fortschritt bei „von“' },
    bis_fortschritt: { typ: 'zahl', min: 0, max: 1, standard: 1, beschreibung: 'Fortschritt bei „bis“ (0.95 = fast fertig)' },
    verlauf: { typ: 'wahl', werte: Object.keys(VERLAUF), standard: 'linear', beschreibung: 'Tempo beim Zeichnen' },
  },
  erzeuge(ctx, o) {
    const objekt = new ctx.THREE.Group();
    let inner = null;
    return {
      objekt,
      update(l, info) {
        if (inner === null) {
          const g = szeneVon(objekt);
          const h = g && g.getObjectByName(`requisit:${o.requisit}`);
          if (!h) throw new Error(`Effekt „bild_entsteht“: Requisit „${o.requisit}“ gibt es in dieser Szene nicht (unter "requisiten" der Szene anlegen).`);
          // kein Skizzenbuch (z. B. ein Toaster): nichts zu zeichnen – still ignorieren wie bei anderen Effekten
          inner = h.children[0] && typeof h.children[0].userData.zeichne === 'function' ? h.children[0] : false;
        }
        if (!inner) return;
        const u = klemm(l / Math.max(info.dauer, 1e-3));
        const p = o.von_fortschritt + (o.bis_fortschritt - o.von_fortschritt) * VERLAUF[o.verlauf](u);
        inner.userData.zeichne(o.zeichnung || inner.userData.zeichnung_standard, p);
      },
    };
  },
});

registriereEffekt({
  name: 'zeichnung_lebt', aliase: ['wird_lebendig', 'zeichnung_wird_echt'],
  beschreibung: 'Eine Zeichnung wird lebendig: goldene Funken explodieren aus dem Papier („an“, z. B. das Skizzenbuch), ein Blitz, ein Funkenstrom fliegt los – und das Ding („objekt“: Requisit oder Figur) ploppt nach „verzoegerung“ Sekunden mit Überschwingen in die Welt; mit „fallen“ erscheint es höher und fällt an seinen Platz (z. B. in die Arme).',
  standard_dauer: 1.2, nachlauf: BLEIBT,
  parameter: {
    objekt: { typ: 'ziel', beschreibung: 'Requisit-ID oder Figur, die lebendig wird – Requisit mit demselben „von“ wie der Effekt anlegen, Figur mit "sichtbar": false und „sofort_da“ zum selben Zeitpunkt (bis zum Plopp blendet der Effekt sie aus)' },
    verzoegerung: { typ: 'zahl', min: 0, max: 3, standard: 0.3, beschreibung: 'Sekunden vom Funkenstoß am Papier bis das Ding erscheint' },
    fallen: { typ: 'zahl', min: 0, max: 8, standard: 0, beschreibung: 'erscheint so viele Meter höher, schwebt kurz und fällt dann an seinen Platz (mit Stauchen beim Aufkommen)' },
    farbe: { typ: 'farbe', standard: '#ffc22e', beschreibung: 'Gold' },
    farbe2: { typ: 'farbe', standard: '#fff3b0', beschreibung: 'helles Gold (Blitz, Glanz)' },
    anzahl: { typ: 'ganzzahl', min: 10, max: 500, standard: 110, beschreibung: 'Anzahl Funken insgesamt' },
    staerke: { typ: 'zahl', min: 0.2, max: 5, standard: 1, beschreibung: 'Größe/Wucht (1 = für ein Skizzenbuch in Nahaufnahme)' },
    ueberschwingen: { typ: 'zahl', min: 0.02, max: 0.8, standard: 0.3, beschreibung: 'wie weit das Ding beim Ploppen über seine Größe hinausschießt (0.3 = 30 %)' },
    blitz: { typ: 'bool', standard: true, beschreibung: 'heller Blitz und goldenes Licht' },
    strom: { typ: 'bool', standard: true, beschreibung: 'Funkenstrom vom Papier zum Ding' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    g.userData.effekt013 = true;
    const r = ctx.zufall;
    const St = o.staerke;
    const VZ = o.verzoegerung;
    const n1 = Math.round(o.anzahl * 0.5), n2 = o.strom && o.objekt ? Math.round(o.anzahl * 0.22) : 0, n3 = o.anzahl - n1 - n2;
    const R3 = () => { let x, y, z; do { x = r() * 2 - 1; y = r() * 2 - 1; z = r() * 2 - 1; } while (x * x + y * y + z * z > 1 || x * x + y * y + z * z < 0.05); const l = Math.hypot(x, y, z); return [x / l, y / l, z / l]; };
    // Teilchen-Daten (beim Erzeugen festgelegt)
    const T1 = Array.from({ length: n1 }, () => ({ d: R3(), v: 1.6 + r() * 2.4, up: 1.6 + r() * 2.2, ox: (r() - 0.5) * 0.26, oz: (r() - 0.5) * 0.3, leben: 0.55 + r() * 0.75, gr: 0.03 + r() * 0.06, ph: r() * 6.3, tw: 8 + r() * 14, t0: r() * 0.06 }));
    const T2 = Array.from({ length: n2 }, () => ({ t0: 0.02 + r() * Math.max(0.05, VZ * 0.75), dauer: 0.2 + r() * 0.16, sx: (r() - 0.5) * 0.24, sz: (r() - 0.5) * 0.24, seite: (r() - 0.5) * 0.9, hoch: 0.35 + r() * 0.5, gr: 0.04 + r() * 0.05, ph: r() * 6.3 }));
    const T3 = Array.from({ length: n3 }, () => ({ u: [r(), r(), r()], d: R3(), v: 0.8 + r() * 1.8, leben: 0.5 + r() * 0.9, gr: 0.035 + r() * 0.06, ph: r() * 6.3, tw: 6 + r() * 12, sinken: r() < 0.4 }));

    // Sprites: Blitz am Papier, Strahlen, Ring; Blitz am Ding
    const blitzP = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'glanz'), o.farbe2));
    const strahlP = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'strahlen'), o.farbe));
    const ringP = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'ring'), o.farbe));
    const blitzD = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'glanz'), o.farbe2));
    const strahlD = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'strahlen'), o.farbe2));
    for (const m of [blitzP, strahlP, ringP, blitzD, strahlD]) { m.renderOrder = 21; m.frustumCulled = false; m.userData.keine_verdeckung = true; g.add(m); }
    const licht = o.blitz ? new THREE.PointLight(o.farbe, 0, 7, 2) : null;
    if (licht) g.add(licht);

    // Zustand dieses Bilds (jedes Bild neu berechnet)
    const Q = { quelle: new THREE.Vector3(), normal: new THREE.Vector3(0, 1, 0), ziel: new THREE.Vector3(), groesse: 1, hatZiel: false, box: new THREE.Box3() };
    const inv = new THREE.Matrix4(), P = new THREE.Vector3(), V = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3();
    const lokal = (v) => v.applyMatrix4(inv);
    const kipp = new THREE.Vector3(), quer = new THREE.Vector3();

    const funken1 = leuchtWolke(ctx, Math.max(1, n1), { farben: [o.farbe, o.farbe2, '#ffe07a'], leuchten: 1.9 }, (i, l) => {
      const p = T1[i];
      const a = l - p.t0;
      if (a < 0 || a > p.leben || i >= n1) return null;
      const k = 1.6, f = (1 - Math.exp(-k * a)) / k;
      // Startpunkt auf der Seite, Richtung: Seitennormale + Streuung
      P.copy(Q.quelle).addScaledVector(kipp, p.ox * St).addScaledVector(quer, p.oz * St);
      V.set(p.d[0], p.d[1], p.d[2]).multiplyScalar(p.v * 0.6).addScaledVector(Q.normal, p.up);
      P.addScaledVector(V, f * St);
      P.y -= 2.2 * a * a * St;
      lokal(P);
      const u = a / p.leben;
      const s = p.gr * St * Math.min(1, u / 0.08) * (1 - glatt((u - 0.6) / 0.4)) * (0.75 + 0.25 * Math.sin(a * p.tw + p.ph));
      return { x: P.x, y: P.y, z: P.z, s, a: 1.2, dreh: p.ph + a * 3 };
    });
    const funken2 = leuchtWolke(ctx, Math.max(1, n2), { farben: [o.farbe2, o.farbe], leuchten: 2.1 }, (i, l) => {
      if (i >= n2 || !Q.hatZiel) return null;
      const p = T2[i];
      const u = (l - p.t0) / p.dauer;
      if (u < 0 || u > 1.15) return null;
      const w = Math.min(1, u);
      A.copy(Q.quelle).addScaledVector(kipp, p.sx).addScaledVector(quer, p.sz);
      B.copy(Q.ziel);
      // Kontrollpunkt: Mitte, nach oben und seitlich versetzt
      V.copy(A).add(B).multiplyScalar(0.5); V.y += p.hoch + A.distanceTo(B) * 0.25; V.addScaledVector(quer, p.seite);
      const e = 1 - w;
      P.set(e * e * A.x + 2 * e * w * V.x + w * w * B.x, e * e * A.y + 2 * e * w * V.y + w * w * B.y, e * e * A.z + 2 * e * w * V.z + w * w * B.z);
      lokal(P);
      const s = p.gr * St * (u > 1 ? 1 - (u - 1) / 0.15 : 1) * (0.8 + 0.2 * Math.sin(l * 30 + p.ph));
      return { x: P.x, y: P.y, z: P.z, s, a: 1.3, dreh: p.ph };
    });
    const funken3 = leuchtWolke(ctx, Math.max(1, n3), { farben: [o.farbe, o.farbe2, '#ffffff'], leuchten: 1.8 }, (i, l) => {
      if (i >= n3 || !Q.hatZiel) return null;
      const p = T3[i];
      const a = l - VZ - (p.sinken ? 0.12 : 0);
      if (a < 0 || a > p.leben) return null;
      const b = Q.box;
      // Start auf der Oberfläche der (Welt-)Box des Dings, fliegt nach außen
      P.set(b.min.x + (b.max.x - b.min.x) * p.u[0], b.min.y + (b.max.y - b.min.y) * p.u[1], b.min.z + (b.max.z - b.min.z) * p.u[2]);
      V.copy(P).sub(Q.ziel); if (V.lengthSq() < 1e-6) V.set(p.d[0], p.d[1], p.d[2]); V.normalize().multiplyScalar(0.5).add(A.set(p.d[0], p.d[1], p.d[2]).multiplyScalar(0.5)).normalize();
      const k = p.sinken ? 3.5 : 2.2, f = (1 - Math.exp(-k * a)) / k;
      P.addScaledVector(V, p.v * f * Math.max(0.6, Q.groesse * 0.7));
      P.y -= (p.sinken ? 0.35 : 1.2) * a * a;
      lokal(P);
      const u = a / p.leben;
      const s = p.gr * Math.max(0.7, Math.min(2.2, Q.groesse * 0.75)) * St * Math.min(1, u / 0.06) * (1 - glatt((u - 0.55) / 0.45)) * (0.7 + 0.3 * Math.sin(a * p.tw + p.ph));
      return { x: P.x, y: P.y, z: P.z, s, a: 1.15, dreh: p.ph + a * 2 };
    });
    for (const w of [funken1, funken2, funken3]) g.add(w.objekt);

    let ziel = null;
    const T = new THREE.Vector3(), QR = new THREE.Quaternion(), C = new THREE.Vector3(), BU = new THREE.Vector3(), Vt = new THREE.Vector3();
    return {
      objekt: g,
      update(l, info) {
        const kam = info.kamera;
        g.updateWorldMatrix(true, false);
        inv.copy(g.matrixWorld).invert();
        // Ziel (Ding) suchen und seine Lage, Größe, Mitte dieses Bilds bestimmen
        if (o.objekt && !ziel) ziel = zielSuchen(g, o.objekt, 'zeichnung_lebt');
        Q.hatZiel = !!ziel;
        const tau = l - VZ;
        let teile = null;
        if (ziel) {
          const ob = ziel.obj;
          teile = teileVon(THREE, ob);
          weltBox(THREE, ziel, teile.box, Q.box);
          Q.box.getCenter(Q.ziel);
          const gs = new THREE.Vector3(); Q.box.getSize(gs);
          Q.groesse = Math.max(0.3, gs.x, gs.y, gs.z);
        }
        // Quelle: die Seite des nächsten Skizzenbuchs (falls „an“ eines ist) – sonst der Effekt-Punkt bzw. das Ding
        g.getWorldPosition(Q.quelle); Q.normal.set(0, 1, 0);
        const sz = szeneVon(g);
        let besteD = 0.9;
        if (sz && g.position.lengthSq() > 0) {
          for (const h of sz.children) {
            if (!(h.name || '').startsWith('requisit:') || !h.visible) continue;
            const inn = h.children[0];
            const seite = inn && inn.userData.seite;
            if (!seite) continue;
            seite.getWorldPosition(P);
            const d = P.distanceTo(Q.quelle);
            if (d < besteD) { besteD = d; Q.quelle.copy(P); seite.getWorldQuaternion(QR); Q.normal.set(0, 0, 1).applyQuaternion(QR).normalize(); }
          }
        } else if (ziel && g.position.lengthSq() === 0) Q.quelle.copy(Q.ziel);
        Q.quelle.addScaledVector(Q.normal, 0.01);
        // Richtungen in der Seitenebene
        kipp.set(1, 0, 0); if (Math.abs(Q.normal.x) > 0.9) kipp.set(0, 0, 1);
        quer.crossVectors(Q.normal, kipp).normalize(); kipp.crossVectors(quer, Q.normal).normalize();

        // Das Ding: unsichtbar bis zum Plopp, dann Feder-Plopp (+ Fallen); jedes Bild neu gesetzt
        if (ziel) {
          const ob = ziel.obj;
          if (tau < 0) ob.visible = false;
          else {
            const s = tau > 1.6 ? 1 : Math.max(1e-4, feder(tau, o.ueberschwingen));
            let sy = 1, sxz = 1, hoch = 0;
            if (o.fallen > 0) {
              const haengen = 0.28, gr = 14, tf = Math.sqrt((2 * o.fallen) / gr);
              if (tau < haengen) hoch = o.fallen + 0.05 * Math.sin(tau * 18);
              else if (tau < haengen + tf) { const a = tau - haengen; hoch = o.fallen - 0.5 * gr * a * a; }
              const nach = tau - haengen - tf;
              if (nach >= 0 && nach < 0.3) { const k = 0.22 * Math.sin(Math.PI * Math.min(1, nach / 0.22)) * (1 - nach / 0.3); sy = 1 - k; sxz = 1 + k * 0.6; }
              if (tau >= haengen && tau < haengen + tf) { sy = 1.08; sxz = 0.96; }   // beim Fallen leicht gestreckt
            }
            const basis = ziel.art === 'requisit' ? basisSkala(ob) : ob.scale.x;
            const box = teile.box;
            box.getCenter(C);
            BU.set(C.x, box.min.y, C.z);
            // Punkt p ↦ c + s·(b + S(p − b) − c): erst um den Boden stauchen, dann um die Mitte ploppen
            ob.scale.set(basis * s * sxz, basis * s * sy, basis * s * sxz);
            Vt.set(C.x + s * (BU.x - C.x) - s * sxz * BU.x, C.y + s * (BU.y - C.y) - s * sy * BU.y, C.z + s * (BU.z - C.z) - s * sxz * BU.z);
            Vt.multiplyScalar(basis).applyQuaternion(ob.quaternion);
            if (ob.parent) { T.copy(Vt); ob.position.add(T); }
            ob.position.y += hoch;
            if (hoch !== 0 || s !== 1) { Q.ziel.y += hoch; Q.box.min.y += hoch; Q.box.max.y += hoch; }
          }
        }

        // Bildbreite (m) in einem Abstand – Blitze nie größer als ein Teil davon (Nahaufnahmen bleiben sichtbar)
        const bildbreite = (pkt) => 2 * Math.max(0.15, pkt.distanceTo(kam.position)) * Math.tan((kam.fov * Math.PI) / 360) * (kam.aspect || 9 / 16);
        const kappeP = bildbreite(Q.quelle) * 0.55, kappeD = bildbreite(Q.ziel) * 0.8;
        // Blitz, Strahlen und Ring am Papier
        const qL = lokal(P.copy(Q.quelle));
        const bk = l < 0 ? 0 : Math.min(1, l / 0.06) * (1 - glatt((l - 0.06) / 0.34));
        blitzP.visible = o.blitz && bk > 0.01;
        if (blitzP.visible) { blitzP.position.copy(qL); blitzP.quaternion.copy(kam.quaternion); blitzP.scale.setScalar(Math.min(kappeP, 0.95 * St) * (0.6 + 0.4 * bk)); blitzP.material.opacity = 0.85 * bk; }
        const sk = l < 0 ? 0 : Math.min(1, l / 0.05) * (1 - glatt((l - 0.05) / 0.45));
        strahlP.visible = o.blitz && sk > 0.01;
        if (strahlP.visible) { strahlP.position.copy(qL); strahlP.quaternion.copy(kam.quaternion); strahlP.rotateZ(l * 1.6); strahlP.scale.setScalar(Math.min(kappeP * 1.3, 1.35 * St) * (0.5 + 0.7 * glatt(l / 0.3))); strahlP.material.opacity = 0.9 * sk; }
        const rk = l < 0 ? 0 : 1 - glatt(l / 0.45);
        ringP.visible = rk > 0.01;
        if (ringP.visible) {
          ringP.position.copy(qL);
          ringP.quaternion.setFromUnitVectors(V.set(0, 0, 1), Q.normal);
          ringP.scale.setScalar(Math.max(0.01, Math.min(kappeP * 1.6, 1.5 * St) * glatt(l / 0.4)));
          ringP.material.opacity = rk;
        }
        // Blitz am Ding beim Plopp
        const dk = !ziel || tau < 0 ? 0 : Math.min(1, tau / 0.05) * (1 - glatt((tau - 0.05) / 0.32));
        blitzD.visible = o.blitz && dk > 0.01;
        strahlD.visible = o.blitz && dk > 0.01;
        if (blitzD.visible) {
          const zl = lokal(A.copy(Q.ziel));
          blitzD.position.copy(zl); blitzD.quaternion.copy(kam.quaternion); blitzD.scale.setScalar(Math.min(kappeD, Q.groesse * 1.5) * (0.5 + 0.5 * dk)); blitzD.material.opacity = 0.95 * dk;
          strahlD.position.copy(zl); strahlD.quaternion.copy(kam.quaternion); strahlD.rotateZ(-tau * 1.4); strahlD.scale.setScalar(Math.min(kappeD * 1.3, Q.groesse * 2.1) * (0.6 + 0.6 * glatt(tau / 0.3))); strahlD.material.opacity = 0.8 * dk;
        }
        if (licht) {
          // goldenes Licht nur beim Plopp des Dings (am Papier wäre es zu nah und brennt das Bild aus),
          // ein Stück vor dem Ding zur Kamera hin, Stärke nach seiner Größe
          licht.visible = dk > 0.01;
          if (licht.visible) {
            A.copy(kam.position).sub(Q.ziel).normalize().multiplyScalar(Q.groesse * 0.6).add(Q.ziel);
            licht.position.copy(lokal(A));
            licht.distance = Math.max(3, Q.groesse * 5);
            licht.intensity = 2.4 * Math.min(2.2, Q.groesse) * St * dk;
          }
        }
        funken1.update(l, info);
        funken2.update(l, info);
        funken3.update(l, info);
      },
    };
  },
});
