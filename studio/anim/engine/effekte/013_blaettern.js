// Effekte für Film 013, Teile 2 und 3 (auch sonst nutzbar):
//   blaettern      – eine Seite eines „skizzenbuch“ wird umgeblättert: das Blatt mit dem bisherigen Bild hebt sich an
//                    der Ecke, dreht sich um die Spirale nach links und bleibt dort liegen; darunter ist das nächste
//                    Bild („zeichnung“). Mehrere nacheinander (in zeitlicher Reihenfolge eintragen): Seite für Seite.
//   marke_leuchten – Halsband und runde Hundemarke einer Figur („objekt“: welpe, kritzelhund) glühen golden auf,
//                    mit Lichthof und Glitzerstern an der Marke (der Hinweis im Rückblick: „Das war Buddys Halsband!“).
// Reine Funktionen der Zeit: Skizzenbuch und Figuren setzen ihren Grundzustand jedes Bild selbst zurück (grund013 bzw.
// setzeGesicht), die Effekte verändern danach nur dieses eine Bild.

import { registriereEffekt } from '../registry.js';
import { ZEICHNUNG_NAMEN, BLATT_ENDE } from '../requisiten/013_zeichnungen.js';
import { BLEIBT, szeneVon, zielSuchen, teileVon, weltBox, tex, leuchtMat, leuchtWolke, klemm, glatt } from './013_bausteine.js';

const ID = { typ: 'text', muster: '^[a-z][a-z0-9_]{0,23}$', muster_text: 'Requisit-ID wie im Drehbuch (z. B. "buch").', beschreibung: 'ID eines Requisits „skizzenbuch“ dieser Szene', pflicht: true };

registriereEffekt({
  name: 'blaettern', aliase: ['umblaettern', 'seite_umblaettern', 'page_flip'],
  beschreibung: 'Blättert eine Seite eines „skizzenbuch“ um („requisit“): das Blatt mit dem bisherigen Bild hebt sich an der Ecke, dreht sich um die Spirale nach links und bleibt dort liegen – darunter erscheint das nächste Bild („zeichnung“, „fortschritt“). Mehrere nacheinander (in zeitlicher Reihenfolge eintragen) = Seite für Seite; andere Requisiten bleiben unverändert.',
  standard_dauer: 0.55, welt: true, nachlauf: BLEIBT,
  parameter: {
    requisit: ID,
    zeichnung: { typ: 'wahl', werte: ZEICHNUNG_NAMEN, standard: 'leer', beschreibung: 'Bild auf der nächsten Seite' },
    fortschritt: { typ: 'zahl', min: 0, max: 1, standard: 1, beschreibung: 'wie weit das nächste Bild gezeichnet ist (1 = fertig)' },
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
          if (!h) throw new Error(`Effekt „blaettern“: Requisit „${o.requisit}“ gibt es in dieser Szene nicht (unter "requisiten" der Szene anlegen).`);
          // kein Skizzenbuch (z. B. ein Toaster): nichts umzublättern – still ignorieren wie bei „bild_entsteht“
          inner = h.children[0] && typeof h.children[0].userData.blatt === 'function' ? h.children[0] : false;
        }
        if (!inner) return;
        const u = klemm(l / Math.max(info.dauer, 1e-3));
        const alt = inner.userData.seite_jetzt();
        inner.userData.zeichne(o.zeichnung, o.fortschritt);
        if (u >= 1) { inner.userData.stapel(); return; }
        // Blatt: hebt sich an, dreht schnell durch die Mitte, legt sich weich links ab
        const k = u < 0.5 ? 0.5 * Math.pow(u / 0.5, 1.6) : 1 - 0.5 * Math.pow((1 - u) / 0.5, 1.25);
        inner.userData.blatt(BLATT_ENDE * k, alt.name, alt.p);
      },
    };
  },
});

registriereEffekt({
  name: 'marke_leuchten', aliase: ['halsband_leuchten', 'hundemarke_leuchtet', 'collar_glow'],
  beschreibung: 'Halsband und runde Hundemarke einer Figur („objekt“, z. B. welpe oder kritzelhund) glühen auf – golden mit Lichthof und Glitzerstern an der Marke, sanft pulsierend (Rückblick: „Das war Buddys Halsband!“); bei Figuren ohne Halsband nur der Lichthof am Hals.',
  standard_dauer: 1.6,
  parameter: {
    objekt: { typ: 'ziel', beschreibung: 'Figur mit Halsband (welpe, kritzelhund); ohne: Lichthof an „an“/„pos“' },
    farbe: { typ: 'farbe', standard: '#ffd23f', beschreibung: 'Farbe des Glühens (gold)' },
    staerke: { typ: 'zahl', min: 0.2, max: 3, standard: 1, beschreibung: 'wie hell und groß' },
    puls: { typ: 'bool', standard: true, beschreibung: 'sanft pulsieren' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    g.userData.effekt013 = true;
    const hof = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'glanz'), o.farbe, 0.8));
    const stern = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'funke'), '#fff6c8', 1));
    for (const m of [hof, stern]) { m.renderOrder = 22; m.frustumCulled = false; m.userData.keine_verdeckung = true; g.add(m); }
    const r = ctx.zufall;
    const N = 14;
    const T = Array.from({ length: N }, () => ({ a: r() * 6.28, rr: 0.4 + r() * 0.8, v: 0.25 + r() * 0.35, t0: r() * 1.2, leben: 0.6 + r() * 0.6, gr: 0.02 + r() * 0.025 }));
    const glitzer = leuchtWolke(ctx, N, { farben: [o.farbe, '#fff3b0', '#ffffff'], leuchten: 1.8 }, (i, l) => {
      const p = T[i];
      const a = ((l - p.t0) % (p.leben + 0.4) + (p.leben + 0.4)) % (p.leben + 0.4);
      if (!Q.da || a > p.leben || Q.k < 0.05) return null;
      const u = a / p.leben;
      P.copy(Q.marke).add(V.set(Math.cos(p.a) * p.rr * Q.r, (u * p.v + 0.02) * Q.r * 1.5, Math.sin(p.a) * p.rr * Q.r * 0.5));
      P.applyMatrix4(inv);
      return { x: P.x, y: P.y, z: P.z, s: p.gr * Q.k * o.staerke * Math.sin(Math.PI * u) * 1.4, a: 1.3 };
    });
    g.add(glitzer.objekt);
    const Q = { da: false, k: 0, marke: new THREE.Vector3(), r: 0.2 };
    const P = new THREE.Vector3(), V = new THREE.Vector3(), inv = new THREE.Matrix4(), box = new THREE.Box3(), qEltern = new THREE.Quaternion();
    const GLUT = new Map();
    let ziel = null, teile = null;
    return {
      objekt: g,
      update(l, info) {
        const D = info.dauer;
        const ein = glatt(l / 0.35), aus = 1 - glatt((l - D) / 0.45);
        const puls = o.puls ? 0.82 + 0.18 * Math.sin(l * 7.5) : 1;
        const k = Math.max(0, Math.min(ein, aus)) * puls;
        Q.k = k;
        g.updateWorldMatrix(true, false);
        inv.copy(g.matrixWorld).invert();
        if (o.objekt && !ziel) {
          ziel = zielSuchen(g, o.objekt, 'marke_leuchten');
          teile = [];
          ziel.obj.traverse((x) => { if (x.isMesh && (x.userData.halsband || x.userData.marke) && !x.userData.umriss013) teile.push(x); });
        }
        // Halsband und Marke glühen: eigenes Leucht-Material nur für dieses Bild (die Figur stellt jedes Bild zurück)
        let n = 0;
        Q.marke.set(0, 0, 0);
        if (teile) {
          for (const x of teile) {
            const basis = x.userData.mat_basis || x.material;
            if (!basis || !basis.isMaterial) continue;
            let m = GLUT.get(basis.uuid);
            if (!m) { m = basis.clone(); m.emissive = new THREE.Color(x.userData.marke ? o.farbe : basis.color); GLUT.set(basis.uuid, m); }
            m.emissiveIntensity = (x.userData.marke ? 1.6 : 0.9) * k * o.staerke;
            if (k > 0.01) x.material = m;
            if (x.userData.marke) { x.getWorldPosition(V); Q.marke.add(V); n++; }
          }
        }
        if (n) Q.marke.multiplyScalar(1 / n);
        else if (ziel) {
          // ohne markierte Marke: unter dem Kopf (Hals) der Figur
          const t = teileVon(THREE, ziel.obj);
          weltBox(THREE, ziel, t.box, box);
          Q.marke.set((box.min.x + box.max.x) / 2, box.min.y + (box.max.y - box.min.y) * 0.62, (box.min.z + box.max.z) / 2);
        } else g.getWorldPosition(Q.marke);
        Q.da = true;
        Q.r = ziel ? 0.16 * o.staerke : 0.25 * o.staerke;
        // Lichthof und Stern zur Kamera gedreht, ein Stück vor der Marke
        const kam = info.kamera;
        V.copy(kam.position).sub(Q.marke).normalize().multiplyScalar(0.05);
        P.copy(Q.marke).add(V).applyMatrix4(inv);
        g.getWorldQuaternion(qEltern).invert();
        hof.visible = stern.visible = k > 0.01;
        if (hof.visible) {
          hof.position.copy(P); hof.quaternion.copy(qEltern).multiply(kam.quaternion);
          hof.scale.setScalar(Math.max(0.05, 0.55 * o.staerke * (0.85 + 0.15 * puls)));
          hof.material.opacity = 0.75 * k;
          stern.position.copy(P); stern.quaternion.copy(hof.quaternion); stern.rotateZ(l * 1.2);
          stern.scale.setScalar(Math.max(0.03, 0.26 * o.staerke * (0.7 + 0.3 * Math.sin(l * 9))));
          stern.material.opacity = k;
        }
        glitzer.update(l, info);
      },
    };
  },
});
