// Körper „himmelswuerfel“ (Film 076 „I Challenged the Moon …“, für alle Himmelsfiguren nutzbar): ein großer, runder
// Würfel mit Gesicht, der sanft schwebt – Old Moon, der Gott der Nacht. Silberner Stein mit eckigen Kratern, blaue
// Schlafmütze mit Pelzrand, drei Sternen und Bommel; hinten ein rosa Juckfleck mit Kringeln und ein Brocken Schornstein.
//   Old Moon:       { "koerper": "himmelswuerfel" }                       (Kante 3 m; "groesse": 2 = 6 m am Himmel)
//   goldene Sonne:  { "koerper": "himmelswuerfel", "farbe": "#ffa91a", "krater": false, "muetze": false, "fleck": false,
//                     "stueck": false, "leuchten": 0.12, "schein": 1.2, "leuchtfarbe": "#ff9d1a", "scheinfarbe": "#ffd98a",
//                     "augenfarbe": "#5a2a08" }
// Er hat KEINE Arme und Beine (Ursprung = Mitte der Unterseite, Blick nach +Z). Gesten, die auf den ganzen Körper wirken,
// gehen (nicken, kopfschuetteln, hopsen, brummen, drehen, schweben_zu, schubbern). Mütze und Bommel schwingen über den
// Posen-Schlüssel „muetze“ = [vor/zurück, 0, seitlich] nach (aktionen/076_aktionen.js) und immer ein wenig von selbst.
// Körperteil-Ziel „mond.ruecken“ = Mitte der Rückseite (Juckfleck). Alles ist eine reine Funktion der Zeit.

import { registriereKoerper, registriereAusdruck } from '../registry.js';
import { hex, hellig, mische } from '../farben.js';
import { kiste, material, canvasTextur } from '../bau.js';
import { baueMoebel, moebelMasse } from './moebel_tiere.js';

const PI = Math.PI;
/** Höhe der Rückenmitte (Juckfleck) als Anteil der Kante – auch für ablauf/drehbuch („mond.ruecken“). */
export const RUECKEN_HOEHE = 0.56;

const HIMMEL = {
  fuesse: false,
  geometrie(g) {
    const k = 3 * g;
    return { b: k, t: k, h: k, k, fuss: 0.03 * g, hoehe: k, gb: 0.80 * k, gh: 0.62 * k, gy: 0.57 * k, gz: k / 2 + 0.002 * k, hop: 0.05 * g, ruecken: RUECKEN_HOEHE * k, leine: [0, 0.3 * k, k / 2] };
  },
  baue({ THREE, g, G, a, koerper }) {
    const k = G.k, L = a.leuchten ?? 0.22, S = a.schein ?? 0.6;
    const f = hex(a.farbe, '#d9dee8'), kr = hex(a.akzent, '#a7b2cc');
    const schwebe = new THREE.Group(); koerper.add(schwebe);
    const add = (o, x, y, z, p = schwebe) => { o.position.set(x, y, z); p.add(o); return o; };

    // ------------------------------------------------ Stein: Kachel-Textur (weiche Quadrate), unten etwas dunkler
    const tex = canvasTextur(`himmelswuerfel|${f}`, 512, 512, (x, b, h, r) => {
      x.fillStyle = f; x.fillRect(0, 0, b, h);
      for (let i = 0; i < 74; i++) {
        const s = 16 * (1 + Math.floor(r() * 5)), px = 16 * Math.floor(r() * 32), py = 16 * Math.floor(r() * 32);
        x.globalAlpha = 0.30 + 0.3 * r(); x.fillStyle = hellig(f, r() < 0.6 ? -0.055 : 0.05);
        x.beginPath(); x.roundRect(px, py, s, s * (r() < 0.5 ? 1 : 0.75), 5); x.fill();
      }
      x.globalAlpha = 1;
      const v = x.createLinearGradient(0, 0, 0, h); v.addColorStop(0, 'rgba(255,255,255,0.10)'); v.addColorStop(0.45, 'rgba(255,255,255,0)'); v.addColorStop(1, 'rgba(40,52,110,0.22)');
      x.fillStyle = v; x.fillRect(0, 0, b, h);
    });
    const leucht = hex(a.leuchtfarbe, mische(f, '#7f98ea', 0.55));
    const stein = material('#ffffff', { rau: 0.78, map: tex, leuchten: L, leucht_farbe: leucht });
    add(kiste(k, k, k, f, { rund: 0.10 * k, material: stein }), 0, k / 2, 0);

    // ------------------------------------------------ Krater: erhöhter runder Rand, dunklerer Boden
    if (a.krater !== false) {
      const q = (r, s) => { const p = s === 'loch' ? new THREE.Path() : new THREE.Shape(), c = 0.42 * r; p.moveTo(-r + c, -r); p.lineTo(r - c, -r); p.quadraticCurveTo(r, -r, r, -r + c); p.lineTo(r, r - c); p.quadraticCurveTo(r, r, r - c, r); p.lineTo(-r + c, r); p.quadraticCurveTo(-r, r, -r, r - c); p.lineTo(-r, -r + c); p.quadraticCurveTo(-r, -r, -r + c, -r); return p; };
      const form = q(1); form.holes.push(q(0.66, 'loch'));
      const ring = new THREE.ExtrudeGeometry(form, { depth: 0.10, bevelEnabled: true, bevelThickness: 0.10, bevelSize: 0.10, bevelSegments: 3, curveSegments: 6 });
      const boden = new THREE.ShapeGeometry(q(0.78), 6);
      const mR = material(mische(f, kr, 0.45), { rau: 0.8, leuchten: L * 0.8, leucht_farbe: leucht }), mB = material(hellig(kr, -0.10), { rau: 0.95, leuchten: L * 0.45, leucht_farbe: leucht });
      const krater = (pos, r, ry) => {
        const c = new THREE.Group(); c.rotation.y = ry; add(c, ...pos);
        const m1 = new THREE.Mesh(ring, mR); m1.scale.set(r, r, r * 0.8); m1.castShadow = m1.receiveShadow = true; m1.position.z = -0.02 * r; c.add(m1);
        const m2 = new THREE.Mesh(boden, mB); m2.scale.set(r, r, 1); m2.position.z = 0.012 * r; m2.receiveShadow = true; c.add(m2);
      };
      const h = k / 2;
      for (const [x, y, r] of [[-0.365, 0.845, 0.056], [0.355, 0.135, 0.070], [-0.385, 0.155, 0.040]]) krater([x * k, y * k, h], r * k, 0);
      for (const [x, y, r] of [[-0.33, 0.80, 0.085], [0.37, 0.20, 0.070], [-0.34, 0.24, 0.100], [0.385, 0.62, 0.042], [0.03, 0.125, 0.052]]) krater([x * k, y * k, -h], r * k, PI);
      for (const s of [-1, 1]) for (const [z, y, r] of [[-0.24 * s, 0.72, 0.095], [0.20 * s, 0.34, 0.070], [0.31 * s, 0.80, 0.042]]) krater([s * h, y * k, z * k], r * k, s * PI / 2);
    }

    // ------------------------------------------------ Rückseite: rosa Juckfleck mit Kringeln, Brocken Schornstein
    const hy = RUECKEN_HOEHE * k;
    if (a.fleck !== false) {
      const rosa = material('#f48ba6', { rau: 0.85, leuchten: 0.28, leucht_farbe: '#f0708f' }), hell = material('#ffb3c4', { rau: 0.85, leuchten: 0.22, leucht_farbe: '#f0708f' }), strich = material('#c22a50', { rau: 0.8, leuchten: 0.12, leucht_farbe: '#c22a50' });
      add(kiste(0.34 * k, 0.28 * k, 0.020 * k, '#f48ba6', { rund: 0.0095 * k, material: rosa }), 0, hy, -k / 2);
      // Ränder nicht ganz gerade: kleine Kästchen ringsum (wie eine gerötete Stelle)
      for (const [x, y, b, h] of [[-0.17, 0.05, 0.05, 0.13], [0.175, -0.04, 0.045, 0.14], [-0.06, 0.145, 0.16, 0.035], [0.07, -0.145, 0.15, 0.035]]) add(kiste(b * k, h * k, 0.016 * k, '#f48ba6', { rund: 0.007 * k, material: rosa }), x * k, hy + y * k, -k / 2);
      add(kiste(0.25 * k, 0.19 * k, 0.026 * k, '#ffb3c4', { rund: 0.012 * k, material: hell }), 0, hy, -k / 2);
      // drei Kringel-Linien (Zickzack aus runden Kästchen)
      for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) {
        const w = kiste(0.066 * k, 0.017 * k, 0.014 * k, '#c22a50', { rund: 0.007 * k, material: strich });
        w.rotation.z = j % 2 ? 0.62 : -0.62; add(w, (j - 1.5) * 0.050 * k, hy + (i - 1) * 0.062 * k, -k / 2 - 0.016 * k);
      }
    }
    if (a.stueck !== false) {
      // drei Ziegel mit hellen Fugen, steckt schräg im Stein (links = vom Betrachter hinter ihm aus gesehen)
      const st = new THREE.Group(), z = hex(a.ziegel, '#a8483a'), s = a.stueck_seite === 'rechts' ? -1 : 1;
      add(st, s * 0.205 * k, hy + 0.17 * k, -k / 2 - 0.022 * k); st.rotation.set(0.10, 0, s * 0.34);
      const zm = material(z, { rau: 0.85, leuchten: 0.30, leucht_farbe: z }), zm2 = material(hellig(z, 0.10), { rau: 0.85, leuchten: 0.30, leucht_farbe: z });
      const mo = kiste(0.205 * k, 0.148 * k, 0.060 * k, '#e8dccb', { rund: 0.008 * k, rau: 0.95, leuchten: 0.16, leucht_farbe: '#e8dccb' }); st.add(mo);
      const zg = (x, y, b, m) => add(kiste(b * k, 0.064 * k, 0.080 * k, z, { rund: 0.009 * k, material: m }), x * k, y * k, -0.004 * k, st);
      zg(0, 0.036, 0.196, zm); zg(-0.053, -0.036, 0.090, zm2); zg(0.049, -0.036, 0.098, zm);
      for (const [x, y, w] of [[0.115, 0.055, 0.5], [-0.12, -0.05, -0.4]]) { const b = kiste(0.030 * k, 0.026 * k, 0.03 * k, z, { rund: 0.006 * k, material: zm }); b.rotation.z = w; add(b, x * k, y * k, 0, st); }
    }

    // ------------------------------------------------ Schlafmütze: Pelzrand aus Würfeln, drei Blöcke, Sterne, Bommel
    const M = [];
    let bommel = null;
    if (a.muetze !== false) {
      const blau = hex(a.muetzenfarbe, '#3a50b4');
      const stoff = material(blau, { rau: 0.9, leuchten: 0.16, leucht_farbe: '#4a63d8' }), stoff2 = material(hellig(blau, -0.10), { rau: 0.9, leuchten: 0.14, leucht_farbe: '#4a63d8' });
      const pelz = material('#f4f6ff', { rau: 1, leuchten: 0.14, leucht_farbe: '#c9d6ff' });
      const m0 = new THREE.Group(); add(m0, 0, 0.985 * k, 0); M.push(m0);
      add(kiste(1.03 * k, 0.12 * k, 1.03 * k, '#f4f6ff', { rund: 0.055 * k, material: pelz }), 0, 0.02 * k, 0, m0);
      // Pelzwürfel ringsum (leicht verschieden groß und gedreht)
      const n = 8, geo = kiste(1, 1, 1, '#ffffff', { rund: 0.32 }).geometry, im = new THREE.InstancedMesh(geo, pelz, 4 * n);
      const MM = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
      for (let s = 0; s < 4; s++) for (let i = 0; i < n; i++) {
        const u = ((i + 0.5) / n - 0.5) * 1.03 * k, w = s * PI / 2, v = 0.515 * k, zf = (((i * 7 + s * 3) % 5) / 5 - 0.4);
        Q.setFromEuler(E.set(0.12 * zf, w + 0.16 * zf, 0.2 * zf));
        im.setMatrixAt(s * n + i, MM.compose(new THREE.Vector3(Math.cos(w) * u + Math.sin(w) * v, (0.02 + 0.010 * zf) * k, -Math.sin(w) * u + Math.cos(w) * v), Q, new THREE.Vector3(0.150 * k, (0.142 + 0.018 * zf) * k, 0.10 * k)));
      }
      im.castShadow = im.receiveShadow = true; m0.add(im);
      const m1 = new THREE.Group(); add(m1, 0, 0.06 * k, 0, m0); M.push(m1);
      add(kiste(0.87 * k, 0.27 * k, 0.87 * k, blau, { rund: 0.085 * k, material: stoff }), 0.01 * k, 0.125 * k, 0, m1);
      const m2 = new THREE.Group(); add(m2, 0.09 * k, 0.24 * k, 0, m1); M.push(m2);
      const b2 = kiste(0.60 * k, 0.26 * k, 0.60 * k, blau, { rund: 0.080 * k, material: stoff2 }); b2.rotation.z = -0.24; add(b2, 0.05 * k, 0.085 * k, 0, m2);
      const m3 = new THREE.Group(); add(m3, 0.27 * k, 0.12 * k, 0, m2); M.push(m3);
      const b3 = kiste(0.36 * k, 0.24 * k, 0.36 * k, blau, { rund: 0.070 * k, material: stoff }); b3.rotation.z = -0.80; add(b3, 0.08 * k, 0.0, 0, m3);
      // Bommel hängt an einem kurzen Faden vom Zipfel
      bommel = new THREE.Group(); add(bommel, 0.20 * k, -0.07 * k, 0.02 * k, m3);
      add(kiste(0.022 * k, 0.10 * k, 0.022 * k, '#f4f6ff', { material: pelz }), 0, -0.05 * k, 0, bommel);
      add(kiste(0.175 * k, 0.175 * k, 0.175 * k, '#ffffff', { rund: 0.062 * k, material: pelz }), 0, -0.165 * k, 0, bommel);
      // Sterne vorn auf dem großen Block (flach, golden, leuchten leicht)
      const stern = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.46 : 1, w = PI / 2 + (i * PI) / 5; if (i) stern.lineTo(Math.cos(w) * r, Math.sin(w) * r); else stern.moveTo(Math.cos(w) * r, Math.sin(w) * r); }
      const sg = new THREE.ExtrudeGeometry(stern, { depth: 0.25, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2 }), gold = material('#ffd45e', { rau: 0.4, metall: 0.15, leuchten: 0.55, leucht_farbe: '#ffc63a' });
      for (const [x, y, r, w] of [[-0.27, 0.115, 0.048, 0.2], [0.0, 0.150, 0.056, -0.12], [0.27, 0.110, 0.046, 0.25]]) for (const v of [1, -1]) { const m = new THREE.Mesh(sg, gold); m.scale.set(r * k, r * k, 0.05 * k); m.rotation.set(0, v < 0 ? PI : 0, w * v); m.castShadow = false; add(m, (x + 0.01) * k, y * k, v * 0.432 * k, m1); }
    }

    // ------------------------------------------------ Mondschein: weicher Lichthof hinter dem Würfel
    let hof = null;
    if (S > 0.001) {
      const st = canvasTextur('himmelsschein', 256, 256, (x) => { const v = x.createRadialGradient(128, 128, 20, 128, 128, 128); v.addColorStop(0, 'rgba(255,255,255,0.85)'); v.addColorStop(0.42, 'rgba(255,255,255,0.40)'); v.addColorStop(0.72, 'rgba(255,255,255,0.10)'); v.addColorStop(1, 'rgba(255,255,255,0)'); x.clearRect(0, 0, 256, 256); x.fillStyle = v; x.fillRect(0, 0, 256, 256); });
      hof = new THREE.Sprite(new THREE.SpriteMaterial({ map: st, color: new THREE.Color(hex(a.scheinfarbe, '#8fb0ff')), transparent: true, opacity: 0.34 * S, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      hof.scale.setScalar(3.0 * k); hof.renderOrder = -1; add(hof, 0, 0.55 * k, 0);
    }

    let neig = [0, 0];
    return {
      pose({ p }) { neig = p && Array.isArray(p.muetze) ? [p.muetze[0], p.muetze[2]] : [0, 0]; },
      zeit({ t }) {
        schwebe.position.y = 0.045 * g * Math.sin(t * 1.7);
        if (M.length) {
          // Peitschen-Bewegung: jeder Teil schwingt etwas weiter und später (nur aus der Zeit und dem Posen-Schlüssel „muetze“)
          const w = (i) => 0.022 * i * Math.sin(t * 1.9 - 0.55 * i);
          M.forEach((m, i) => { const q = [0.10, 0.35, 0.60, 0.95][i] || 0; m.rotation.set(neig[0] * q * 0.7, 0, neig[1] * q + (i ? w(i) : 0)); });
          bommel.rotation.set(0.10 * Math.sin(t * 2.1) + neig[0] * 1.1, 0, 0.14 * Math.sin(t * 2.5 - 0.6) + neig[1] * 1.5 - koerper.rotation.z);
        }
        if (hof) hof.material.opacity = 0.34 * S * (0.94 + 0.06 * Math.sin(t * 1.3));
      },
    };
  },
};

registriereKoerper({
  name: 'himmelswuerfel', aliase: ['mond_figur', 'old_moon', 'sonnen_figur', 'moon_cube'],
  beschreibung: 'Himmelsfigur ohne Arme und Beine: großer, schwebender Würfel mit Gesicht (Kante 3 m × groesse). Standard = Old Moon, der Gott der Nacht: silberner Stein mit eckigen Kratern, blaue Schlafmütze mit Sternen und Bommel, hinten ein rosa Juckfleck und ein Stück Schornstein; mit "farbe" gold, "muetze": false, "krater": false, "fleck": false, "stueck": false eine Würfel-Sonne. Geste „schubbern“, Ziel "figur.ruecken".',
  parameter: {
    groesse: { typ: 'zahl', min: 0.3, max: 4, standard: 1, beschreibung: 'Skalierung (1 = Kante 3 m, 2 = 6 m am Himmel)' },
    farbe: { typ: 'farbe', standard: '#d9dee8', beschreibung: 'Farbe des Steins' },
    akzent: { typ: 'farbe', standard: '#a7b2cc', beschreibung: 'Farbe der Krater' },
    leuchten: { typ: 'zahl', min: 0, max: 2, standard: 0.22, beschreibung: 'eigenes Leuchten des Steins' },
    leuchtfarbe: { typ: 'farbe', beschreibung: 'Farbe des Leuchtens (Standard: bläulich, passend zum Stein)' },
    schein: { typ: 'zahl', min: 0, max: 3, standard: 0.6, beschreibung: 'weicher Lichthof um den Würfel (0 = aus)' },
    scheinfarbe: { typ: 'farbe', standard: '#8fb0ff', beschreibung: 'Farbe des Lichthofs' },
    augenfarbe: { typ: 'farbe', standard: '#1c2340', beschreibung: 'Augen- und Mundfarbe' },
    krater: { typ: 'bool', standard: true, beschreibung: 'eckige Krater' },
    muetze: { typ: 'bool', standard: true, beschreibung: 'Schlafmütze mit Pelzrand, Sternen und Bommel' },
    muetzenfarbe: { typ: 'farbe', standard: '#3a50b4', beschreibung: 'Farbe der Schlafmütze' },
    fleck: { typ: 'bool', standard: true, beschreibung: 'rosa Juckfleck mit Kringeln in der Rückenmitte' },
    stueck: { typ: 'bool', standard: true, beschreibung: 'Brocken Schornstein neben dem Juckfleck' },
    stueck_seite: { typ: 'wahl', werte: ['links', 'rechts'], standard: 'links', beschreibung: 'Ecke des Brockens, von hinten gesehen' },
    ziegel: { typ: 'farbe', standard: '#a8483a', beschreibung: 'Farbe des Brockens (wie der Schornstein)' },
  },
  masse: (a) => moebelMasse(HIMMEL.geometrie(a.groesse ?? 1, a)),
  baue: (ctx, a) => baueMoebel(ctx, a, HIMMEL),
});

// ---------------------------------------------------------------- Blicke zur Seite (für alle Körper mit Gesicht)
registriereAusdruck({ name: 'schaut_links', aliase: ['look_left'], beschreibung: 'Schaut deutlich nach links (vom Zuschauer aus), das ganze Gesicht wandert mit, Brauen leicht hoch, kleiner gerader Mund – sucht etwas.', werte: { blick_x: -1, seitenblick: -1, blick_y: -0.15, auge_groesse: 1.1, braue_hoehe: 0.35, braue_schief: 0.35, mund_breite: 0.6, mund_kurve: -0.05, wangen: 0.1 } });
registriereAusdruck({ name: 'schaut_rechts', aliase: ['look_right'], beschreibung: 'Schaut deutlich nach rechts (vom Zuschauer aus), das ganze Gesicht wandert mit, Brauen leicht hoch, kleiner gerader Mund – sucht etwas.', werte: { blick_x: 1, seitenblick: 1, blick_y: -0.15, auge_groesse: 1.1, braue_hoehe: 0.35, braue_schief: -0.35, mund_breite: 0.6, mund_kurve: -0.05, wangen: 0.1 } });
