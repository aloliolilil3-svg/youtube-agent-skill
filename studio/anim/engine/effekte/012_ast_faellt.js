// Effekt für Film 012 „Jack hält die Zeit an“ (auch sonst nutzbar):
//   ast_faellt – bewegt den schweren Ast eines Requisits „baum_mit_ast“ in drei Abschnitten (je ein Eintrag, in
//                zeitlicher Reihenfolge; jeder beginnt dort, wo der vorige aufgehört hat, und das Ergebnis bleibt):
//     "art": "knacken"  Ruck nach unten am Ansatz (Bruchstelle mit hellem Holz und Splittern), federt nach,
//                       ein paar Blätter rieseln, Holzstaub puffte aus dem Spalt.
//     "art": "fallen"   der Ast reißt ab und fällt (immer schneller) bis „ziel_hoehe“ über dem Boden – bei „bis“ friert
//                       er dort ein (Zeit angehalten); herabfallende Blätter frieren mit ein, ab „weiter“ fallen sie.
//     "art": "landen"   er fällt weiter, kracht ins Gras (nach „aufprall“ Sekunden), hüpft kurz und bleibt liegen –
//                       Staubwolke und Blätter fliegen auf.
// Die Kamera folgt dem Ast nicht (wie bei „bewegen“): auf die Figur darunter, eine feste Ansicht oder pos/blick zielen.

import { registriereEffekt } from '../registry.js';
import { clamp, EASING } from '../zeit.js';
import { BLEIBT, huelleSuchen, zeitWarp, tex, festeHuelle } from './012_bausteine.js';

const GRAD = Math.PI / 180;
const PI = Math.PI;
const ID = { typ: 'text', muster: '^[a-z][a-z0-9_]{0,23}$', muster_text: 'Requisit-ID wie im Drehbuch (z. B. "baum1").', beschreibung: 'ID eines Requisits „baum_mit_ast“ dieser Szene', pflicht: true };

const mischePose = (a, b, k) => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k, rz: a.rz + (b.rz - a.rz) * k, rx: a.rx + (b.rx - a.rx) * k, ry: a.ry + (b.ry - a.ry) * k, bruch: Math.max(a.bruch || 0, b.bruch || 0) });

registriereEffekt({
  name: 'ast_faellt', aliase: ['ast_bricht', 'ast_abbrechen', 'branch_fall'],
  beschreibung: 'Bewegt den schweren Ast eines „baum_mit_ast“: „knacken“ (Ruck, Bruchstelle, Blätter), „fallen“ (reißt ab, fällt bis „ziel_hoehe“ und friert bei „bis“ ein) und „landen“ (kracht ins Gras, Staub und Blätter) – je ein Eintrag, nacheinander.',
  standard_dauer: 0.5, welt: true, nachlauf: BLEIBT,
  parameter: {
    requisit: ID,
    art: { typ: 'wahl', werte: ['knacken', 'fallen', 'landen'], standard: 'knacken', beschreibung: 'Abschnitt der Bewegung' },
    winkel: { typ: 'zahl', min: 2, max: 45, standard: 16, beschreibung: 'knacken: so viele Grad sackt der Ast am Ansatz ab' },
    ziel_hoehe: { typ: 'zahl', min: 0.3, max: 6, standard: 1.45, beschreibung: 'fallen: Höhe der Ast-Unterseite über dem Boden bei „bis“ (m) – über einem Kleinkind ≈ 1.3, über einem Kind ≈ 1.6' },
    ueber: { typ: 'zahl', min: 0.3, max: 6, standard: 1.9, beschreibung: 'fallen: an dieser Stelle des Asts (m vom Stamm) gilt „ziel_hoehe“ – dort steht die Figur darunter (2.2 m vom Stamm)' },
    weiter: { typ: 'zahl', min: 0, max: 600, standard: 0, beschreibung: 'fallen: Filmsekunde, ab der die eingefrorenen Blätter weiterfallen (0 = bleiben hängen)' },
    aufprall: { typ: 'zahl', min: 0.05, max: 3, standard: 0.18, beschreibung: 'landen: Sekunden nach „von“ bis zum Aufschlag im Gras' },
    blaetter: { typ: 'ganzzahl', min: 0, max: 200, standard: 30, beschreibung: 'Anzahl Blätter, die sich lösen' },
    staub: { typ: 'bool', standard: true, beschreibung: 'Staubwolke (knacken: Holzstaub am Spalt, landen: Staub im Gras)' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const r = ctx.zufall;
    let huelle = null, u = null, start = null;
    // Blätter (normal gemischt, eckig, grün) – Bahn: Start an einem Laubklotz, flattern sinkend; Landung flach im Gras
    const NB = o.blaetter;
    const BL = Array.from({ length: NB }, () => ({ k: Math.floor(r() * 5), ox: (r() - 0.5) * 0.9, oy: (r() - 0.5) * 0.6, oz: (r() - 0.5) * 0.9, vx: (r() - 0.5) * 1.6, vy: 0.5 + r() * 1.6, vz: (r() - 0.5) * 1.6, ph: r() * 6, fl: 0.6 + r() * 0.7, gr: 0.11 + r() * 0.07, f: r() }));
    const startPkt = Array.from({ length: NB }, () => new THREE.Vector3());
    const blattMat = new THREE.MeshStandardMaterial({ map: tex(ctx, 'blatt'), color: 0xffffff, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.85 });
    const blattNetz = NB > 0 ? new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), blattMat, NB) : null;
    if (blattNetz) {
      blattNetz.frustumCulled = false; blattNetz.castShadow = false; blattNetz.userData.keine_verdeckung = true; festeHuelle(THREE, blattNetz);
      const C = new THREE.Color(), gr = ['#3f9b3f', '#5cb848', '#368a30', '#8cc63f'];
      for (let i = 0; i < NB; i++) blattNetz.setColorAt(i, C.set(gr[i % 4]));
      g.add(blattNetz);
    }
    // Staub: weiche, beleuchtete Wölkchen
    const NS = o.staub ? (o.art === 'landen' ? 30 : o.art === 'knacken' ? 22 : 0) : 0;
    const ST = Array.from({ length: NS }, () => ({ a: r() * 2 * PI, v: 0.6 + r() * 1.6, up: 0.15 + r() * 0.6, gr: 0.16 + r() * 0.22, ph: r() * 6, u: r() }));
    const staubMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.art === 'knacken' ? '#f3dcb0' : '#e2d2b0'), roughness: 1, transparent: true, opacity: o.art === 'knacken' ? 0.5 : 0.38, depthWrite: false, emissive: new THREE.Color(o.art === 'knacken' ? '#f3dcb0' : '#a89878'), emissiveIntensity: 0.45 });
    const staubNetz = NS > 0 ? new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.5, 1), staubMat, NS) : null;
    if (staubNetz) { staubNetz.frustumCulled = false; staubNetz.castShadow = false; staubNetz.userData.keine_verdeckung = true; festeHuelle(THREE, staubNetz); g.add(staubNetz); }
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), P = new THREE.Vector3(), V = new THREE.Vector3();
    const null4 = new THREE.Matrix4().makeScale(0, 0, 0);
    const hm = new THREE.Matrix4();
    let ziel = null, ankerStaub = new THREE.Vector3();

    function zielPose(s) {
      if (o.art === 'knacken') return { ...s, y: s.y - 0.05, rz: s.rz - o.winkel * GRAD, bruch: 1 };
      if (o.art === 'fallen') {
        const p = { ...s, x: s.x + 0.22, rz: -ELEV_AUSGLEICH() * 0.55 - 0.05, rx: 9 * GRAD, ry: s.ry - 4 * GRAD, bruch: 1 };
        p.y = 0; const tief = u.unterseite(p, Math.max(0, o.ueber - 0.5), o.ueber + 0.5);
        p.y = o.ziel_hoehe - tief;
        return p;
      }
      // landen: liegt im Gras (tiefster Punkt der Unterseite knapp über dem Boden)
      const p = { ...s, x: s.x + 0.15, rz: -ELEV_AUSGLEICH() - 0.03, rx: s.rx + 7 * GRAD, ry: s.ry - 3 * GRAD, bruch: 1 };
      p.y = 0; const tief = u.unterseite(p);
      p.y = 0.02 - tief;
      return p;
    }
    const ELEV_AUSGLEICH = () => 9 * GRAD;   // Ast-Anstieg am Ansatz (siehe Requisit)

    return {
      objekt: g,
      update(l, info) {
        if (!huelle) huelle = huelleSuchen(g, o.requisit, 'ast_faellt');
        const inner = huelle.children[0];
        u = inner && inner.userData;
        if (!u || !u.baum_ast) { g.visible = false; return; }
        const D = Math.max(info.dauer, 0.05);
        start = u.ast_jetzt;                       // Ende des vorigen Abschnitts (bzw. Grundzustand)
        ziel = zielPose(start);
        let pose;
        if (o.art === 'knacken') {
          const k = l < D ? EASING.feder(clamp(l / D)) : 1;
          const knarz = l > D ? 0.012 * Math.exp(-(l - D) * 1.5) * Math.sin((l - D) * 7) : 0;
          pose = mischePose(start, ziel, k); pose.rz += knarz;
        } else if (o.art === 'fallen') {
          const x = clamp(l / D);
          const k = x * x;                         // wie im freien Fall: immer schneller – bei „bis“ eingefroren
          pose = mischePose(start, ziel, k);
          pose.rx = start.rx + (ziel.rx - start.rx) * EASING.sanft(x);
        } else {
          const A = Math.min(o.aufprall, D * 0.9);
          if (l < A) { const x = l / A; pose = mischePose(start, ziel, 0.45 * x + 0.55 * x * x); }
          else {
            const n = l - A;
            pose = { ...ziel };
            pose.y += 0.09 * Math.exp(-n * 7) * Math.abs(Math.sin(n * 13));
            pose.rz += 0.03 * Math.exp(-n * 6) * Math.sin(n * 15);
            pose.rx += 0.02 * Math.exp(-n * 6) * Math.sin(n * 11 + 1);
          }
        }
        u.setzePose(pose);

        // Blätter und Staub in Welt-Koordinaten (Effekt-Objekt bleibt im Ursprung der Szene)
        huelle.updateMatrixWorld(true);
        hm.copy(huelle.matrixWorld);
        if (blattNetz) {
          // Abschnitts-Uhr: fallen → bei „bis“ eingefroren, ab „weiter“ weiter
          const von = info.t - l;
          const a = o.art === 'fallen' ? Math.max(0, zeitWarp(info.t, von + D, o.weiter > von + D ? o.weiter : 0, 0.08).tau - von) : l;
          const frozen = o.art === 'fallen' && !(o.weiter > von + D);
          const ta = frozen ? Math.min(a, D + 0.04) : a;
          let n = 0;
          for (let i = 0; i < NB; i++) {
            const b = BL[i];
            const tt = ta - b.f * (o.art === 'landen' ? 0.05 : 0.25);
            if (tt <= 0) { blattNetz.setMatrixAt(i, null4); continue; }
            // Startpunkt: Laubklotz in der Start-Pose (landen: am Aufschlag)
            if (o.art === 'landen') u.punktInPose(ziel, u.blattPunkte[b.k], startPkt[i]);
            else u.punktInPose(start, u.blattPunkte[b.k], startPkt[i]);
            P.copy(startPkt[i]).add(V.set(b.ox, b.oy, b.oz)).applyMatrix4(hm);
            const stoss = o.art === 'landen' ? 1.0 : 0.35;
            const kx = 1 - Math.exp(-2.5 * tt);
            let x = P.x + b.vx * stoss * kx + 0.25 * Math.sin(tt * 3.1 * b.fl + b.ph);
            let z = P.z + b.vz * stoss * kx + 0.2 * Math.cos(tt * 2.7 * b.fl + b.ph);
            let y = P.y + b.vy * stoss * kx * 0.6 - 0.85 * tt;      // sinkt gemächlich (Luftwiderstand)
            let liegt = false;
            if (y < 0.012) { y = 0.012; liegt = true; }
            if (liegt) E.set(-PI / 2, b.ph, 0); else E.set(tt * 4 * b.fl + b.ph, tt * 2.6 + b.ph, Math.sin(tt * 5 + b.ph) * 0.8);
            Q.setFromEuler(E); S.setScalar(b.gr);
            M.compose(V.set(x, y, z), Q, S); blattNetz.setMatrixAt(i, M); n++;
          }
          blattNetz.instanceMatrix.needsUpdate = true; blattNetz.visible = n > 0;
        }
        if (staubNetz) {
          const A = o.art === 'landen' ? Math.min(o.aufprall, D * 0.9) : 0;
          const n = l - A;
          if (o.art === 'landen') u.punktInPose(ziel, V.set(u.ast_laenge * 0.5, -0.15, 0), ankerStaub).applyMatrix4(hm);
          else u.punktInPose(start, V.set(0.05, -0.1, 0), ankerStaub).applyMatrix4(hm);
          let k = 0;
          for (let i = 0; i < NS; i++) {
            const s = ST[i];
            if (n <= 0) { staubNetz.setMatrixAt(i, null4); continue; }
            const w = 1 - Math.exp(-3.5 * n);
            const lang = o.art === 'landen' ? u.ast_laenge * 0.55 : 0.2;
            const px = ankerStaub.x + Math.cos(s.a) * (s.v * w + lang * (s.u - 0.5) * 2 * Math.abs(Math.cos(s.a)));
            const pz = ankerStaub.z + Math.sin(s.a) * s.v * w * 0.7;
            // landen: Staubwolke steigt auf; knacken: feines Sägemehl rieselt aus dem Spalt
            const py = o.art === 'landen' ? 0.12 + s.up * w + 0.15 * n : ankerStaub.y + s.up * w * 0.25 - 1.6 * n * n;
            const leb = Math.sin(PI * clamp(n / (o.art === 'landen' ? 1.6 : 1.1)));
            const sz = o.art === 'knacken' ? (0.025 + 0.03 * s.u) * Math.min(1, leb * 3) : s.gr * (0.5 + 0.8 * w) * leb;
            if (sz <= 0.01) { staubNetz.setMatrixAt(i, null4); continue; }
            E.set(s.ph, s.ph * 2, 0); Q.setFromEuler(E); S.set(sz * 1.3, sz, sz * 1.3);
            M.compose(V.set(px, py, pz), Q, S); staubNetz.setMatrixAt(i, M); k++;
          }
          staubNetz.instanceMatrix.needsUpdate = true; staubNetz.visible = k > 0;
        }
      },
    };
  },
});
