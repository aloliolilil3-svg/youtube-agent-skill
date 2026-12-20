// Effekte für Film 012 „Jack hält die Zeit an“ (auch sonst nutzbar):
//   regen_steht       Regen, der in der Welt hängen bleibt: die Tropfen fallen, bremsen bei „stopp“ und schweben
//                     glitzernd still in der Luft – fest in der Welt, auch wenn die Kamera fährt oder kreist; ab
//                     „weiter“ fallen sie wieder. Mit "an": "jack" teilen sich die Tropfen um die Figur (trockener
//                     Tunnel: Jack spaziert trocken durch den Regen).
//   spritzer_steht    Wasserspritzer, der mitten in der Luft stehen bleibt: Krone über einer Pfütze (jemand springt
//                     hinein) oder Kranz rund um eine Figur (Hund schüttelt sich) – ab „weiter“ fällt er herunter.
//   tropfen_antippen  ein Requisit „wassertropfen“ wird angetippt: es wackelt (Quetschen und Strecken) und glitzert.
//
// Zeiten „stopp“ und „weiter“ sind Filmsekunden (aus zeiten.json, z. B. Beginn von S06), weil Parameter keine
// Satz-Anker auflösen. Tropfen-Bahnen sind Formeln der Zeit (kein Zustand): jedes Bild ist für sich berechenbar.

import { registriereEffekt } from '../registry.js';
import { clamp, EASING } from '../zeit.js';
import { zeitWarp, huelleSuchen, funkenWolke, festeHuelle } from './012_bausteine.js';

const PI = Math.PI;
const STOPP = { typ: 'zahl', min: 0, max: 600, standard: 0, beschreibung: 'Filmsekunde, in der die Tropfen anhalten (0 = sie hängen schon ab „von“ still)' };
const WEITER = { typ: 'zahl', min: 0, max: 600, standard: 0, beschreibung: 'Filmsekunde, ab der sie wieder fallen (0 = bleiben bis zum Ende stehen)' };

/** Tropfen-Textur: oben spitz, unten rund, hellblau mit weißem Glanzpunkt und dunklerem Rand. */
function tropfenTextur(ctx) {
  return ctx.bau.canvasTextur('012|tropfen', 64, 128, (x) => {
    x.clearRect(0, 0, 64, 128);
    const form = () => { x.beginPath(); x.moveTo(32, 4); x.bezierCurveTo(40, 34, 60, 62, 60, 88); x.bezierCurveTo(60, 108, 47, 124, 32, 124); x.bezierCurveTo(17, 124, 4, 108, 4, 88); x.bezierCurveTo(4, 62, 24, 34, 32, 4); x.closePath(); };
    const g = x.createLinearGradient(0, 20, 0, 124);
    g.addColorStop(0, '#e9f6ff'); g.addColorStop(0.55, '#9fd0f5'); g.addColorStop(1, '#5f9fd8');
    form(); x.fillStyle = g; x.fill();
    x.lineWidth = 5; x.strokeStyle = 'rgba(40,90,150,0.85)'; form(); x.stroke();
    x.fillStyle = 'rgba(255,255,255,0.95)'; x.beginPath(); x.ellipse(22, 80, 7, 12, -0.35, 0, 7); x.fill();
    x.fillStyle = 'rgba(255,255,255,0.7)'; x.beginPath(); x.arc(40, 104, 4, 0, 7); x.fill();
  });
}

/** Instanzen von Tropfen-Bildern (aufrecht, zur Kamera gedreht = um die Hochachse), alphaToCoverage-Kanten. */
function tropfenNetz(ctx, n) {
  const { THREE } = ctx;
  const mat = new THREE.MeshBasicMaterial({ map: tropfenTextur(ctx), color: 0xffffff, alphaTest: 0.35, alphaToCoverage: true, side: THREE.DoubleSide, fog: true });
  const geo = new THREE.PlaneGeometry(1, 2); geo.translate(0, 0, 0);
  const m = new THREE.InstancedMesh(geo, mat, Math.max(1, n));
  m.frustumCulled = false; m.castShadow = false; m.receiveShadow = false; m.userData.keine_verdeckung = true;
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  festeHuelle(THREE, m);
  const C = new THREE.Color(1, 1, 1);
  for (let i = 0; i < n; i++) m.setColorAt(i, C);
  return m;
}

const wrap = (d, L) => d - L * Math.floor(d / L + 0.5);

// ================================================================ regen_steht
registriereEffekt({
  name: 'regen_steht', aliase: ['regen_stopp', 'stehender_regen', 'regen_eingefroren', 'frozen_rain'],
  beschreibung: 'Regen, der in der Welt hängen bleibt: Tropfen fallen, bremsen bei „stopp“ (Filmsekunde) und schweben glitzernd still in der Luft – fest in der Welt, auch bei Kamerafahrten; ab „weiter“ fallen sie wieder. Mit "an": Figur teilen sich die Tropfen um sie.',
  standard_dauer: 6, nachlauf: 0,
  parameter: {
    stopp: STOPP, weiter: WEITER,
    anzahl: { typ: 'ganzzahl', min: 50, max: 12000, standard: 5200, beschreibung: 'Anzahl Tropfen (nah um die Kamera dicht, weiter weg locker)' },
    radius: { typ: 'zahl', min: 2, max: 30, standard: 4.5, beschreibung: 'halbe Kantenlänge des dichten Tropfen-Würfels vor der Kamera (m); dahinter folgt eine lockere Schicht bis zum Dreifachen' },
    groesse: { typ: 'zahl', min: 0.2, max: 5, standard: 1.5, beschreibung: 'Tropfengröße (1 ≈ 2.5 cm hoch; gemalt, größer als echt)' },
    tempo: { typ: 'zahl', min: 1, max: 30, standard: 9, beschreibung: 'Fallgeschwindigkeit in m/s' },
    schraeg: { typ: 'zahl', min: -1, max: 1, standard: 0.1, beschreibung: 'Wind: Neigung der Fallrichtung (+ = nach rechts/+X)' },
    bremsen: { typ: 'zahl', min: 0.02, max: 2, standard: 0.22, beschreibung: 'Sekunden zum Abbremsen bzw. Anfahren' },
    glitzer: { typ: 'zahl', min: 0, max: 1, standard: 0.8, beschreibung: 'wie stark die stehenden Tropfen funkeln' },
    farbe: { typ: 'farbe', standard: '#ffffff', beschreibung: 'Tönung der Tropfen (weiß = hellblau wie gemalt)' },
    frei: { typ: 'zahl', min: 0, max: 3, standard: 0.6, beschreibung: 'mit "an" (Figur): so weit weichen die Tropfen um sie aus (m, 0 = gar nicht)' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const N = o.anzahl, n1 = Math.round(N * 0.78), n2 = N - n1;
    const L1 = 2 * o.radius, L2 = 6 * o.radius;
    const r = ctx.zufall;
    const T = Array.from({ length: N }, (_, i) => { const L = i < n1 ? L1 : L2; return { x: r() * L, y: r() * L, z: r() * L, ph: r() * 2 * PI, om: 1.5 + r() * 4, gr: 0.75 + r() * 0.5 }; });
    const netz = tropfenNetz(ctx, N); g.add(netz);
    const basis = new THREE.Color(o.farbe);
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), C = new THREE.Color();
    const QZ = new THREE.Quaternion(), ZA = new THREE.Vector3(0, 0, 1);
    const null4 = new THREE.Matrix4().makeScale(0, 0, 0);
    const fwd = new THREE.Vector3(), wp = new THREE.Vector3();
    return {
      objekt: g,
      update(l, info) {
        const kam = info.kamera;
        const t = info.t, von = t - l;
        const S0 = o.stopp > 0 ? o.stopp : von - 100;
        const W = o.weiter > S0 ? o.weiter : Infinity;
        const zw = zeitWarp(t, S0, W, o.bremsen);
        const tau = zw.tau, tempo = zw.tempo;
        const vf = o.tempo, sx = o.schraeg * vf;
        kam.getWorldDirection(fwd);
        g.getWorldPosition(wp);
        const hatFrei = o.frei > 0 && g.parent && g.position.lengthSq() > 0;   // „an“ gesetzt: Objekt sitzt an der Figur
        const cx = kam.position.x, cy = kam.position.y, cz = kam.position.z;
        // Würfel-Mitten: dichte Schicht knapp vor der Kamera, lockere Schicht weit davor
        const m1x = cx + fwd.x * o.radius * 0.92, m1y = cy + fwd.y * o.radius * 0.92, m1z = cz + fwd.z * o.radius * 0.92;
        const m2x = cx + fwd.x * L2 * 0.46, m2y = cy + fwd.y * L2 * 0.46, m2z = cz + fwd.z * L2 * 0.46;
        const fall = vf * tau;
        const neig = Math.atan2(o.schraeg * Math.max(tempo, 0.0), 1);
        const len = 1 + tempo * 6.5;               // Strich beim Fallen, rundes Tröpfchen im Stand
        const gw = 0.0115 * o.groesse, gh = 0.0125 * o.groesse;
        let sichtbar = 0;
        for (let i = 0; i < N; i++) {
          const d = T[i];
          const weit = i >= n1, L = weit ? L2 : L1;
          const mx = weit ? m2x : m1x, my = weit ? m2y : m1y, mz = weit ? m2z : m1z;
          let px = mx + wrap(d.x + sx * tau - mx, L), py = my + wrap(d.y - fall - my, L), pz = mz + wrap(d.z - mz, L);
          const ex = Math.max(Math.abs(px - mx), Math.abs(py - my), Math.abs(pz - mz)) / (L / 2);
          let s = 1 - EASING.sanft(clamp((ex - 0.8) / 0.2));
          if (py < 0.02) s = 0;                       // nicht unter dem Boden
          const dx = px - cx, dy = py - cy, dz = pz - cz, dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          // fallende Striche direkt vor der Linse wirken wie Kratzer: nah nur stehende Tropfen
          const nahGrenze = 0.22 + 1.6 * tempo;
          s *= clamp((dist - nahGrenze) / (0.35 + 0.6 * tempo));
          if (weit) s *= clamp((dist - o.radius * 1.05) / (o.radius * 0.5)) * 2.2;
          // trockener Tunnel um die Figur („an“)
          if (hatFrei && s > 0) {
            const rx = px - wp.x, rz = pz - wp.z, rr = Math.hypot(rx, rz);
            if (rr < o.frei && py < wp.y * 2 + 0.45) {
              // nach außen geschoben: dicht an der Figur stark, am Rand des Tunnels gar nicht mehr
              const nr = rr + (o.frei - rr) * EASING.sanft(1 - rr / o.frei);
              if (rr > 1e-4) { px = wp.x + (rx / rr) * nr; pz = wp.z + (rz / rr) * nr; } else s = 0;
            }
          }
          if (!(s > 0.01)) { netz.setMatrixAt(i, null4); continue; }
          P.set(px, py, pz).sub(wp);
          Q.setFromAxisAngle(Y, Math.atan2(cx - px, cz - pz));
          QZ.setFromAxisAngle(ZA, -neig); Q.multiply(QZ);
          S.set(gw * s * d.gr * (1 - 0.45 * tempo), gh * s * d.gr * len, 1);
          M.compose(P, Q, S); netz.setMatrixAt(i, M);
          // Funkeln der stehenden Tropfen (kurze Spitzen, die im Bloom aufglühen)
          const still = 1 - tempo;
          const fu = Math.pow(0.5 + 0.5 * Math.sin(t * d.om + d.ph), 14) * o.glitzer * still;
          C.copy(basis).multiplyScalar(0.95 + 0.25 * still + 2.6 * fu); netz.setColorAt(i, C);
          sichtbar++;
        }
        netz.instanceMatrix.needsUpdate = true;
        if (netz.instanceColor) netz.instanceColor.needsUpdate = true;
        netz.visible = sichtbar > 0;
      },
    };
  },
});

// ================================================================ spritzer_steht
registriereEffekt({
  name: 'spritzer_steht', aliase: ['spritzer_stopp', 'tropfenkranz', 'platsch_steht'],
  beschreibung: 'Wasserspritzer, der mitten in der Luft stehen bleibt: Krone über einer Pfütze („spritzer“) oder Tropfenkranz rund um eine Figur, die sich schüttelt („kranz“) – bei „stopp“ eingefroren, ab „weiter“ fällt er herunter.',
  standard_dauer: 3, braucht_ort: true, nachlauf: 1.2,
  parameter: {
    art: { typ: 'wahl', werte: ['spritzer', 'kranz'], standard: 'spritzer', beschreibung: 'spritzer = Krone aus einer Pfütze nach oben, kranz = Tropfen fliegen ringsum waagrecht weg (Hund schüttelt sich)' },
    stopp: { typ: 'zahl', min: 0, max: 600, standard: 0, beschreibung: 'Filmsekunde, in der der Spritzer einfriert (0 = 0.15 s nach „von“; am schönsten 0.12–0.25 s nach „von“)' },
    weiter: WEITER,
    anzahl: { typ: 'ganzzahl', min: 4, max: 400, standard: 64, beschreibung: 'Anzahl Tropfen' },
    radius: { typ: 'zahl', min: 0.05, max: 3, standard: 0.35, beschreibung: 'Startkreis (kranz: Körperumfang, spritzer: Pfützengröße) in m' },
    staerke: { typ: 'zahl', min: 0.2, max: 4, standard: 1, beschreibung: 'Wucht (Weite und Höhe)' },
    groesse: { typ: 'zahl', min: 0.2, max: 6, standard: 2.2, beschreibung: 'Tropfengröße (1 ≈ 2.5 cm hoch; gemalt, größer als echt)' },
    glitzer: { typ: 'zahl', min: 0, max: 1, standard: 0.8, beschreibung: 'Funkeln im Stillstand' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const N = o.anzahl;
    const r = ctx.zufall;
    const Tr = Array.from({ length: N }, () => {
      const a = r() * 2 * PI;
      if (o.art === 'kranz') {
        const h = (r() - 0.5) * 0.45;
        const v = (1.2 + r() * 1.5) * o.staerke;
        return { x0: Math.cos(a) * o.radius, y0: h, z0: Math.sin(a) * o.radius, vx: Math.cos(a) * v, vy: 0.7 + r() * 1.0, vz: Math.sin(a) * v, ph: r() * 6, om: 2 + r() * 4, gr: 0.6 + r() * 0.7 };
      }
      const v = (0.6 + r() * 1.3) * o.staerke, up = (2.2 + r() * 2.0) * o.staerke;
      return { x0: Math.cos(a) * o.radius * 0.6, y0: 0.02, z0: Math.sin(a) * o.radius * 0.6, vx: Math.cos(a) * v, vy: up, vz: Math.sin(a) * v, ph: r() * 6, om: 2 + r() * 4, gr: 0.6 + r() * 0.7 };
    });
    const netz = tropfenNetz(ctx, N); g.add(netz);
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), ZA = new THREE.Vector3(0, 0, 1), QZ = new THREE.Quaternion(), C = new THREE.Color();
    const null4 = new THREE.Matrix4().makeScale(0, 0, 0);
    const wp = new THREE.Vector3();
    const GRAV = 9.81;
    return {
      objekt: g,
      update(l, info) {
        const t = info.t, von = t - l;
        const S0 = o.stopp > 0 ? o.stopp : von + 0.15;
        const W = o.weiter > S0 ? o.weiter : Infinity;
        const zw = zeitWarp(t, S0, W, 0.1);
        const a = Math.max(0, zw.tau - von);         // Flugzeit (angehalten im Stillstand)
        const tempo = zw.tempo;
        g.getWorldPosition(wp);
        const boden = o.art === 'spritzer' ? 0 : -wp.y;  // Weltboden in Objektkoordinaten
        const kam = info.kamera;
        let n = 0;
        for (let i = 0; i < N; i++) {
          const d = Tr[i];
          const px = d.x0 + d.vx * a, pz = d.z0 + d.vz * a;
          const py = d.y0 + d.vy * a - 0.5 * GRAV * a * a;
          const vy = d.vy - GRAV * a;
          if (py < boden + 0.01 || a <= 0) { netz.setMatrixAt(i, null4); continue; }
          const ein = clamp(a / 0.04);
          const vges = Math.hypot(d.vx, vy, d.vz) * tempo;
          P.set(px, py + (o.art === 'spritzer' ? -wp.y : 0), pz);
          const wx = wp.x + px, wz = wp.z + pz;
          Q.setFromAxisAngle(Y, Math.atan2(kam.position.x - wx, kam.position.z - wz));
          // im Flug in Bewegungsrichtung gestreckt (seitlich gesehen grob passend), im Stand rund
          const neig = Math.atan2(Math.hypot(d.vx, d.vz), vy);
          QZ.setFromAxisAngle(ZA, tempo > 0.05 ? -neig * 0.5 : 0); Q.multiply(QZ);
          const len = 1 + Math.min(4, vges * 0.45);
          S.set(0.012 * o.groesse * d.gr * ein, 0.013 * o.groesse * d.gr * len * ein, 1);
          M.compose(P, Q, S); netz.setMatrixAt(i, M);
          const fu = Math.pow(0.5 + 0.5 * Math.sin(t * d.om + d.ph), 14) * o.glitzer * (1 - tempo);
          C.setRGB(1, 1, 1).multiplyScalar(1 + 0.2 * (1 - tempo) + 2.6 * fu); netz.setColorAt(i, C);
          n++;
        }
        netz.instanceMatrix.needsUpdate = true;
        if (netz.instanceColor) netz.instanceColor.needsUpdate = true;
        netz.visible = n > 0;
      },
    };
  },
  versatz_y: 0,
});

// ================================================================ tropfen_antippen
registriereEffekt({
  name: 'tropfen_antippen', aliase: ['tropfen_anstupsen', 'tropfen_wackeln'],
  beschreibung: 'Ein Requisit „wassertropfen“ wird angetippt: es wackelt mit Quetschen und Strecken nach, schaukelt ein wenig und glitzert.',
  standard_dauer: 1.2, welt: true, nachlauf: 0,
  parameter: {
    requisit: { typ: 'text', muster: '^[a-z][a-z0-9_]{0,23}$', muster_text: 'Requisit-ID wie im Drehbuch (z. B. "tropfen1").', beschreibung: 'ID eines Requisits „wassertropfen“ dieser Szene', pflicht: true },
    staerke: { typ: 'zahl', min: 0.1, max: 3, standard: 1, beschreibung: 'wie heftig er wackelt' },
    funken: { typ: 'ganzzahl', min: 0, max: 60, standard: 12, beschreibung: 'Glitzer-Funken beim Antippen' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const r = ctx.zufall;
    const Z = Array.from({ length: o.funken }, () => ({ a: r() * 2 * PI, b: (r() - 0.5) * 1.6, v: 0.05 + r() * 0.12, ph: r() * 6 }));
    const funken = o.funken > 0 ? funkenWolke(ctx, o.funken, { farben: ['#ffffff', '#cfeaff', '#fff3c0'], textur: 'funke', leuchten: 1.4, ueberFilter: false }, (i, l) => {
      const z = Z[i]; const k = 1 - Math.exp(-4 * l);
      const s = 0.012 * Math.sin(PI * clamp(l / 0.9));
      return { x: Math.cos(z.a) * z.v * k * 3, y: z.b * z.v * k * 2, z: Math.sin(z.a) * z.v * k * 3, s, dreh: z.ph + l * 3 };
    }) : null;
    if (funken) g.add(funken.objekt);
    let huelle = null;
    const pos = new THREE.Vector3();
    return {
      objekt: g,
      update(l, info) {
        if (!huelle) huelle = huelleSuchen(g, o.requisit, 'tropfen_antippen');
        const u = huelle.children[0] && huelle.children[0].userData;
        if (!u || !u.wassertropfen) { g.visible = false; return; }
        const D = Math.max(info.dauer, 0.2);
        const amp = o.staerke * Math.exp(-3.2 * l / D * 1.6) * clamp(l / 0.04);
        u.wackeln(amp * Math.sin(l * 26), amp * 0.35 * Math.sin(l * 9 + 0.6));
        huelle.getWorldPosition(pos); pos.y += u.mitte_y * (huelle.scale.y || 1);
        g.position.copy(pos);
        if (funken) funken.update(l, info);
      },
    };
  },
});
