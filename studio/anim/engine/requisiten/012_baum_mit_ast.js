// Requisit für Film 012 „Jack hält die Zeit an“ (auch sonst nutzbar):
//   baum_mit_ast – großer, eckiger Parkbaum (Stamm mit Wurzeln, Krone aus Laubklötzen) mit einem schweren Ast, der zur
//                  Seite (+X des Requisits) über den Weg ragt. Der Ast kann knacken, abbrechen, in der Luft stillstehen
//                  und ins Gras krachen – gesteuert mit dem Effekt „ast_faellt“ (effekte/012_ast_faellt.js).
//                  Die Krone wiegt sich im Wind; mit „stopp“/„weiter“ (Filmsekunden) hält auch der Wind an.
//
// Maße (Standard): Baum ≈ 7.5 m hoch, Ast-Ansatz 3.4 m, Ast 3.6 m lang. Wer unter dem Ast stehen soll (Emma), steht
// 2.2 m vom Stamm entfernt in Ast-Richtung: Baum bei "pos": [x, 0, z] mit "richtung": 0 → Spot [x + 2.2, 0, z].
// animiere() setzt jedes Bild den Grundzustand (Ast dran, Wind) – danach wirkt „ast_faellt“. Reine Funktion der Zeit.

import { registriereRequisit, hole } from '../registry.js';
import { TX } from '../bibliothek/teile.js';
import { zeitWarp } from '../effekte/012_bausteine.js';

const GRAD = Math.PI / 180;
const ELEV = 9 * GRAD;          // der Ast steigt am Ansatz leicht an
const ACHSE = 0.22;             // Scharnier (Rinde oben) liegt so weit über der Ast-Achse

if (!hole('requisiten', 'baum_mit_ast')) registriereRequisit({
  name: 'baum_mit_ast', aliase: ['astbaum', 'grosser_baum', 'parkbaum_ast'],
  beschreibung: 'Großer, eckiger Parkbaum mit einem schweren Ast, der zur Seite (+X) ragt – knackt, bricht ab, hängt still in der Luft und kracht ins Gras (Effekt „ast_faellt“); die Krone wiegt sich im Wind.',
  groesse: 7.5, griff: 'beide',
  parameter: {
    ast_hoehe: { typ: 'zahl', min: 2, max: 6, standard: 3.4, beschreibung: 'Höhe des Ast-Ansatzes am Stamm (m)' },
    ast_laenge: { typ: 'zahl', min: 1.5, max: 6, standard: 3.6, beschreibung: 'Länge des schweren Asts (m)' },
    stamm: { typ: 'farbe', standard: '#8a5634', beschreibung: 'Rinde' },
    laub: { typ: 'farbe', standard: '#4caf45', beschreibung: 'Laub (es gibt hellere und dunklere Klötze dazu)' },
    wind: { typ: 'zahl', min: 0, max: 2, standard: 0.5, beschreibung: 'wie stark sich Krone und Ast im Wind wiegen (0 = still)' },
    stopp: { typ: 'zahl', min: 0, max: 600, standard: 0, beschreibung: 'Filmsekunde, in der auch der Wind stillsteht (Zeit angehalten; 0 = nie)' },
    weiter: { typ: 'zahl', min: 0, max: 600, standard: 0, beschreibung: 'Filmsekunde, ab der er wieder weht (0 = bleibt still)' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const r = ctx.zufall;
    const g = new THREE.Group();
    const rinde = bau.material('#ffffff', { map: TX(ctx).rinde(o.stamm, [1, 3]), rau: 0.95, leuchten: 0.12, leucht_farbe: '#3a2414' });
    const holzHell = bau.material('#f2d6a0', { rau: 0.85, leuchten: 0.35, leucht_farbe: '#f2d6a0' });
    const gruen = [o.laub, '#5cbf4a', '#3f9b3f', '#6ccb55'];
    // Laub leuchtet ein wenig selbst: so bleiben die Unterseiten auch bei Sturm-Licht grün statt schwarz
    const laubMat = (i) => bau.material(gruen[i % gruen.length], { rau: 0.9, leuchten: 0.16, leucht_farbe: gruen[i % gruen.length] });

    // Stamm mit Wurzeln (leicht verjüngt, eckig)
    g.add(bau.klotz(1.15, 0.45, 1.15, o.stamm, [0, 0, 0], { material: rinde, rund: 0.08 }));
    for (let i = 0; i < 4; i++) {
      const w = bau.kiste(0.9, 0.3, 0.32, o.stamm, { material: rinde, rund: 0.06 });
      const a = i * Math.PI / 2 + 0.4;
      w.position.set(Math.cos(a) * 0.62, 0.12, Math.sin(a) * 0.62); w.rotation.y = -a; w.rotation.z = 0.25; g.add(w);
    }
    g.add(bau.klotz(0.78, 2.6, 0.78, o.stamm, [0, 0.4, 0], { material: rinde, rund: 0.06 }));
    g.add(bau.klotz(0.66, 2.4, 0.66, o.stamm, [0, 2.9, 0], { material: rinde, rund: 0.06 }));
    g.add(bau.klotz(0.52, 1.6, 0.52, o.stamm, [0, 5.2, 0], { material: rinde, rund: 0.05 }));
    // kleiner Gegen-Ast nach −X
    const ga = bau.kiste(1.6, 0.26, 0.26, o.stamm, { material: rinde, rund: 0.05 }); ga.position.set(-0.85, 4.6, 0.1); ga.rotation.z = -0.5; g.add(ga);

    // Krone (wiegt sich) – Laubklötze rund um die Stammspitze
    const krone = new THREE.Group(); krone.position.y = 5.0; g.add(krone);
    const kloetze = [[0, 1.6, 0, 2.6], [-1.3, 1.0, 0.4, 2.0], [1.2, 1.15, -0.3, 2.1], [0.2, 2.6, 0.3, 1.9], [-0.6, 1.4, -1.1, 1.8], [0.7, 1.5, 1.1, 1.9], [-1.9, 0.2, -0.2, 1.4], [-0.4, 0.4, 1.3, 1.3]];
    kloetze.forEach(([x, y, z, s], i) => {
      const k = bau.kiste(s, s * 0.82, s, gruen[i % 4], { material: laubMat(i), rund: 0.22 });
      k.position.set(x, y, z); k.rotation.set((r() - 0.5) * 0.4, r() * 1.2, (r() - 0.5) * 0.4); k.userData.keine_verdeckung = true;
      krone.add(k);
    });

    // Der schwere Ast: Scharnier oben am Ansatz; Pose = Verschiebung + Drehung um das Scharnier
    const L = o.ast_laenge, H = o.ast_hoehe;
    const halter = new THREE.Group(); halter.position.set(0.3, H + ACHSE, 0); g.add(halter);
    const ast = new THREE.Group(); halter.add(ast);
    const innen = new THREE.Group(); innen.position.y = -ACHSE; innen.rotation.z = ELEV; ast.add(innen);
    const seg = (x0, x1, d, neig, y = 0) => { const s = bau.kiste(x1 - x0, d, d * 0.95, o.stamm, { material: rinde, rund: Math.min(0.06, d * 0.2) }); s.position.set((x0 + x1) / 2, y, 0); s.rotation.z = neig; innen.add(s); return s; };
    const dicke = (u) => (u < 1.45 * L / 3.6 ? 0.44 : u < 2.55 * L / 3.6 ? 0.34 : 0.25);
    seg(-0.05, 1.45 * L / 3.6, 0.44, 0);
    seg(1.3 * L / 3.6, 2.6 * L / 3.6, 0.34, -0.06, -0.04);
    seg(2.45 * L / 3.6, L, 0.25, -0.12, -0.12);
    // Zweige mit Laub (über dem Ast, damit darunter Platz bleibt)
    const zweig = (x, y, z, lg, rz, ry) => { const t = bau.kiste(lg, 0.13, 0.13, o.stamm, { material: rinde, rund: 0.03 }); t.position.set(x, y, z); t.rotation.set(0, ry, rz); innen.add(t); };
    zweig(1.55 * L / 3.6, 0.35, 0.25, 0.9, 0.9, -0.6);
    zweig(2.3 * L / 3.6, 0.3, -0.25, 0.8, 0.8, 0.7);
    const blattPunkte = [];
    [[1.75, 0.62, 0.38, 0.62], [2.5, 0.55, -0.36, 0.6], [3.15, 0.3, 0.18, 0.58], [L + 0.05, 0.02, -0.06, 0.5], [2.15, 0.62, -0.02, 0.46]].forEach(([x, y, z, s], i) => {
      const xx = x * (x > L ? 1 : L / 3.6);
      const k = bau.kiste(s, s * 0.8, s, gruen[(i + 1) % 4], { material: laubMat(i + 1), rund: 0.16 });
      k.position.set(xx, y, z); k.rotation.set((r() - 0.5) * 0.5, r() * 1.4, (r() - 0.5) * 0.5); k.userData.keine_verdeckung = true;
      innen.add(k); blattPunkte.push(new THREE.Vector3(xx, y, z));
    });
    // Bruchstelle: helles Holz mit Splittern – am Stamm und am Ast-Ende (nur sichtbar, wenn der Ast geknackt ist)
    const bruchStamm = new THREE.Group(); bruchStamm.position.set(0.3, H, 0); g.add(bruchStamm);
    const bruchAst = new THREE.Group(); bruchAst.position.set(-0.03, 0, 0); innen.add(bruchAst);
    for (const [grp, sx] of [[bruchStamm, 1], [bruchAst, -1]]) {
      grp.add(bau.kiste(0.08, 0.5, 0.5, '#f2d6a0', { material: holzHell }));
      // Splitter: zackig nach außen und unten (der Spalt reißt unten auf, oben hält noch die Rinde)
      for (let i = 0; i < 11; i++) {
        const sp = bau.kiste(0.26 + r() * 0.3, 0.05 + r() * 0.04, 0.06, '#f2d6a0', { material: holzHell });
        sp.position.set(sx * (0.1 + r() * 0.06), -0.22 + r() * 0.42, (r() - 0.5) * 0.42); sp.rotation.set(r() * 0.6, (r() - 0.5) * 0.7, sx * (0.25 + r() * 0.8) * (r() < 0.5 ? 1 : -1)); grp.add(sp);
      }
      grp.visible = false;
    }

    // ---- Steuerung
    const u = g.userData;
    u.baum_ast = true;
    u.ast_laenge = L; u.ast_hoehe = H;
    u.ast = ast; u.halter = halter; u.innen = innen; u.blattPunkte = blattPunkte;
    u.dicke = dicke;
    const E = new THREE.Euler(0, 0, 0, 'YZX');
    /** Pose: { x, y, z (Verschiebung des Scharniers, m), rz (Kippen: − = Spitze runter, rad), rx (Rollen), ry (Gieren), bruch (0/1) } */
    u.setzePose = (p) => {
      ast.position.set(p.x || 0, p.y || 0, p.z || 0);
      E.set(p.rx || 0, p.ry || 0, p.rz || 0, 'YZX'); ast.quaternion.setFromEuler(E);
      bruchStamm.visible = bruchAst.visible = (p.bruch || 0) > 0.01;
      u.ast_jetzt = { x: p.x || 0, y: p.y || 0, z: p.z || 0, rz: p.rz || 0, rx: p.rx || 0, ry: p.ry || 0, bruch: p.bruch || 0 };
    };
    // Punkt im Ast (Koordinaten von „innen“) → Koordinaten des Baums (ohne Hülle) für eine Pose
    const M1 = new THREE.Matrix4(), M2 = new THREE.Matrix4(), Q = new THREE.Quaternion(), V1 = new THREE.Vector3(), S1 = new THREE.Vector3(1, 1, 1);
    u.punktInPose = (p, lokal, out) => {
      E.set(p.rx || 0, p.ry || 0, p.rz || 0, 'YZX'); Q.setFromEuler(E);
      M1.compose(V1.set(0.3 + (p.x || 0), H + ACHSE + (p.y || 0), p.z || 0), Q, S1);
      M2.compose(V1.set(0, -ACHSE, 0), Q.setFromEuler(E.set(0, 0, ELEV, 'YZX')), S1);
      return out.copy(lokal).applyMatrix4(M2).applyMatrix4(M1);
    };
    /** Tiefster Punkt der Ast-Unterseite (Baum-Koordinaten) für eine Pose – u0/u1 begrenzen die Strecke. */
    const P = new THREE.Vector3(), Lk = new THREE.Vector3();
    u.unterseite = (p, u0 = 0, u1 = L) => {
      let tief = Infinity;
      for (let k = 0; k <= 16; k++) {
        const s = u0 + ((u1 - u0) * k) / 16;
        const knick = s > 2.45 * L / 3.6 ? -0.12 : s > 1.3 * L / 3.6 ? -0.05 : 0;
        Lk.set(s, -dicke(s) / 2 + knick * 0.8, 0);
        for (const z of [-0.2, 0.2]) { Lk.z = z; tief = Math.min(tief, u.punktInPose(p, Lk, P).y); }
      }
      return tief;
    };
    u.krone = krone;
    u.wind = o.wind; u.stopp = o.stopp; u.weiter = o.weiter;
    u.setzePose({});
    return g;
  },
  animiere(obj, t) {
    const u = obj.userData;
    if (!u.baum_ast) return;
    const tau = zeitWarp(t, u.stopp, u.weiter, 0.15).tau;
    const w = u.wind;
    u.krone.rotation.z = w * (0.022 * Math.sin(tau * 1.3) + 0.009 * Math.sin(tau * 3.1 + 1));
    u.krone.rotation.x = w * 0.012 * Math.sin(tau * 1.05 + 0.4);
    u.setzePose({ rz: w * (0.018 * Math.sin(tau * 1.7 + 0.5) + 0.006 * Math.sin(tau * 4.3)), rx: w * 0.01 * Math.sin(tau * 2.1) });
  },
});
