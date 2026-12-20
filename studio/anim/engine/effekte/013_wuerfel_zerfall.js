// Effekt für Film 013 „In dieser Stadt wird jede Zeichnung lebendig“ (auch sonst nutzbar):
//   wuerfel_zerfall – die Zeit ist um: das Ding („objekt“: Requisit oder Figur) zerplatzt in viele kleine bunte
//                     Würfel. Sie starten genau dort, wo das Ding war (in seinen Teilen und Farben, dazu bunte
//                     Würfel), fliegen auseinander, trudeln, fallen und schrumpfen weg; ein kurzer Blitz und ein paar
//                     Funken. Das Ding selbst ist ab „von“ (+ ein Bild) bis zum Szenenende unsichtbar.
// Reine Funktion der Zeit: Die Sichtbarkeit setzt die Laufzeit jedes Bild zurück (der Effekt blendet nur aus, solange
// er läuft – bis zum Szenenende); die Würfelbahnen sind Formeln mit festem Zufall.

import { registriereEffekt } from '../registry.js';
import { BLEIBT, zielSuchen, teileVon, weltBox, weltMatrix, farbenVon, tex, leuchtWolke, leuchtMat, wuerfelWolke, klemm, glatt } from './013_bausteine.js';

const BUNT = ['#ff3b30', '#ff9500', '#ffd60a', '#34c759', '#30b0ff', '#5856d6', '#ff2d92', '#ffffff'];

registriereEffekt({
  name: 'wuerfel_zerfall', aliase: ['zerfallen', 'in_wuerfel_zerfallen', 'pixel_zerfall'],
  beschreibung: 'Die Zeit ist um: das Ding („objekt“: Requisit oder Figur) zerplatzt in viele kleine bunte Würfel (in seinen eigenen Farben und bunt), die auseinanderfliegen, trudeln und verschwinden – das Ding ist ab dann bis zum Szenenende weg.',
  standard_dauer: 1.2, nachlauf: BLEIBT,
  parameter: {
    objekt: { typ: 'ziel', beschreibung: 'Requisit-ID oder Figur, die zerfällt (ohne: nur Würfelwolke an „an“/„pos“)' },
    anzahl: { typ: 'ganzzahl', min: 10, max: 900, standard: 220, beschreibung: 'Anzahl Würfel' },
    wuerfel: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'Kantenlänge eines Würfels in m (0 = automatisch nach Größe des Dings)' },
    bunt: { typ: 'zahl', min: 0, max: 1, standard: 0.45, beschreibung: 'Anteil bunter Regenbogen-Würfel (Rest in den Farben des Dings)' },
    farben: { typ: 'farben', beschreibung: 'eigene Würfelfarben statt der Farben des Dings' },
    staerke: { typ: 'zahl', min: 0.1, max: 5, standard: 1, beschreibung: 'Wucht (wie schnell sie auseinanderfliegen)' },
    schwerkraft: { typ: 'zahl', min: 0, max: 30, standard: 5, beschreibung: 'wie schnell sie fallen (m/s²)' },
    blitz: { typ: 'bool', standard: true, beschreibung: 'kurzer heller Blitz und Funken' },
    groesse: { typ: 'zahl', min: 0.1, max: 10, standard: 1, beschreibung: 'Größe der Wolke ohne „objekt“ (m)' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    g.userData.effekt013 = true;
    const r = ctx.zufall;
    const N = o.anzahl;
    const W = Array.from({ length: N }, () => ({
      m: r(), u: [r(), r(), r()], dx: r() * 2 - 1, dy: r() * 2 - 1, dz: r() * 2 - 1, v: 0.7 + r() * 1.6, hoch: 0.6 + r() * 1.6,
      leben: 0.55 + r() * 0.75, gr: 0.6 + r() * 0.7, ax: r() * 6.3, ay: r() * 6.3, az: r() * 6.3, wx: (r() - 0.5) * 18, wy: (r() - 0.5) * 18, wz: (r() - 0.5) * 18,
      bunt: r(), fi: r(), t0: r() * 0.05,
    }));
    const nF = o.blitz ? 26 : 0;
    const F = Array.from({ length: nF }, () => ({ dx: r() * 2 - 1, dy: r() * 1.4 - 0.2, dz: r() * 2 - 1, v: 1.2 + r() * 2, leben: 0.35 + r() * 0.4, gr: 0.05 + r() * 0.06, ph: r() * 6.3 }));
    let farbListe = null;
    const farbe = (i) => {
      if (!farbListe) return BUNT[i % BUNT.length];
      const w = W[i];
      if (o.farben && o.farben.length) return o.farben[Math.floor(w.fi * o.farben.length) % o.farben.length];
      if (w.bunt < o.bunt || !farbListe.length) return BUNT[Math.floor(w.fi * BUNT.length) % BUNT.length];
      return farbListe[Math.floor(w.fi * farbListe.length) % farbListe.length];
    };
    // Zustand dieses Bilds
    const Z = { box: new THREE.Box3(), mitte: new THREE.Vector3(), groesse: 1, kante: 0.06, teile: [], gewichte: [], summe: 1 };
    const inv = new THREE.Matrix4(), P = new THREE.Vector3(), D = new THREE.Vector3(), B = new THREE.Box3();
    let wolke = null, ziel = null, bodenY = 0;
    const bahn = (i, l) => {
      const w = W[i];
      const a = l - w.t0;
      if (a < 0 || a > w.leben) return null;
      // Startpunkt: in einem Teil des Dings (nach Größe gewichtet), sonst in der Box
      let b = Z.box;
      if (Z.teile.length) {
        const ziel2 = w.m * Z.summe;
        let k = 0; while (k < Z.gewichte.length - 1 && Z.gewichte[k] < ziel2) k++;
        b = Z.teile[k];
      }
      P.set(b.min.x + (b.max.x - b.min.x) * w.u[0], b.min.y + (b.max.y - b.min.y) * w.u[1], b.min.z + (b.max.z - b.min.z) * w.u[2]);
      D.copy(P).sub(Z.mitte);
      if (D.lengthSq() < 1e-6) D.set(w.dx, w.dy, w.dz);
      D.normalize().multiplyScalar(0.65).add(P.clone().set(w.dx, w.dy * 0.6, w.dz).multiplyScalar(0.45));
      const tempo = w.v * o.staerke * Math.max(0.8, Math.min(2.5, Z.groesse * 0.9));
      const kb = 1.8, f = (1 - Math.exp(-kb * a)) / kb;
      P.addScaledVector(D, tempo * f);
      P.y += w.hoch * o.staerke * f - 0.5 * o.schwerkraft * a * a;
      const kante = Z.kante * w.gr;
      if (P.y < bodenY + kante * 0.5) P.y = bodenY + kante * 0.5;
      P.applyMatrix4(inv);
      const u = a / w.leben;
      const s = kante * Math.min(1, a / 0.05) * (1 - glatt((u - 0.55) / 0.45));
      return { x: P.x, y: P.y, z: P.z, s, rx: w.ax + w.wx * a, ry: w.ay + w.wy * a, rz: w.az + w.wz * a };
    };
    const funken = nF ? leuchtWolke(ctx, nF, { farben: ['#ffffff', '#fff3b0', '#ffd23f'], leuchten: 1.8 }, (i, l) => {
      const p = F[i];
      if (l < 0 || l > p.leben) return null;
      const f = (1 - Math.exp(-3 * l)) / 3;
      P.copy(Z.mitte).add(D.set(p.dx, p.dy, p.dz).normalize().multiplyScalar(p.v * f * Math.max(0.7, Z.groesse * 0.8)));
      P.applyMatrix4(inv);
      const u = l / p.leben;
      return { x: P.x, y: P.y, z: P.z, s: p.gr * Math.max(0.7, Z.groesse * 0.6) * (1 - u), a: 1.3, dreh: p.ph };
    }) : null;
    if (funken) g.add(funken.objekt);
    const blitzM = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'glanz'), '#fff6dc'));
    blitzM.renderOrder = 21; blitzM.frustumCulled = false; g.add(blitzM);
    return {
      objekt: g,
      update(l, info) {
        g.updateWorldMatrix(true, false);
        inv.copy(g.matrixWorld).invert();
        if (o.objekt && !ziel) ziel = zielSuchen(g, o.objekt, 'wuerfel_zerfall');
        if (ziel) {
          const ob = ziel.obj;
          const vorher = ob.visible;
          ob.visible = true;
          const t = teileVon(THREE, ob);
          ob.visible = vorher;
          weltBox(THREE, ziel, t.box, Z.box);
          // Teile in Weltkoordinaten, nach Volumen gewichtet
          Z.teile = []; Z.gewichte = []; let s = 0;
          const WM = weltMatrix(THREE, ziel);
          for (const te of t.teile) {
            B.copy(te.box).applyMatrix4(WM);
            const S = B.getSize(D);
            const v = Math.max(1e-6, (S.x + 0.02) * (S.y + 0.02) * (S.z + 0.02));
            s += Math.cbrt(v) ** 2; Z.teile.push(B.clone()); Z.gewichte.push(s);
          }
          Z.summe = s || 1;
          if (!farbListe) farbListe = farbenVon(THREE, ob, 6);
          // ab dem zweiten Bild unsichtbar (die Laufzeit setzt die Sichtbarkeit jedes Bild zurück)
          if (l >= 1 / 60) ob.visible = false;
        } else {
          g.getWorldPosition(P);
          const h = o.groesse / 2;
          Z.box.set(P.clone().addScalar(-h), P.clone().addScalar(h));
          Z.teile = []; if (!farbListe) farbListe = [];
        }
        Z.box.getCenter(Z.mitte);
        const S = Z.box.getSize(D);
        Z.groesse = Math.max(0.2, S.x, S.y, S.z);
        Z.kante = o.wuerfel > 0 ? o.wuerfel : klemm(Z.groesse / 17, 0.022, 0.25);
        bodenY = Math.min(Z.box.min.y, 0.0);
        if (!wolke) { wolke = wuerfelWolke(ctx, N, farbe, bahn); g.add(wolke.objekt); }
        wolke.update(l, info);
        if (funken) funken.update(l, info);
        const bk = o.blitz && l >= 0 ? Math.min(1, l / 0.03) * (1 - glatt((l - 0.03) / 0.22)) : 0;
        blitzM.visible = bk > 0.01;
        if (blitzM.visible) { blitzM.position.copy(Z.mitte).applyMatrix4(inv); blitzM.quaternion.copy(info.kamera.quaternion); blitzM.scale.setScalar(Z.groesse * 1.4 * (0.6 + 0.4 * bk)); blitzM.material.opacity = 0.9 * bk; }
      },
    };
  },
});
