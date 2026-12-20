// Kleidung für die Nachbarskinder aus Film 013 (auch sonst nutzbar), Körper „mensch“:
//   goldkette – dicke goldene Gliederkette um den Hals mit großem runden Stern-Anhänger
//   sakko     – kurzes, offenes Sakko mit Revers, Goldknöpfen, Einstecktuch und langen Ärmeln (extra_farbe)
//
// Reicher Nachbarsjunge (Beispiel): { "alter": "kind", "haare": "tolle", "haarfarbe": "#e8c25a", "oberteil": "weiss",
//   "aermel": "lang", "hose": "beige", "schuhe": "braun", "extras": ["sakko", "goldkette", "sonnenbrille"],
//   "extra_farbe": "#22357a" }

import { registriereAccessoire } from '../registry.js';
import { THREE, kiste, zylinder, torus, material, gruppe, canvasTextur } from '../bau.js';
import { hellig } from '../farben.js';

const PI = Math.PI;

function medaillenTextur() {
  return canvasTextur('013|medaille_stern', 128, 128, (x, b, h) => {
    const gr = x.createRadialGradient(54, 50, 6, 64, 64, 64);
    gr.addColorStop(0, '#ffe680'); gr.addColorStop(0.55, '#f2b818'); gr.addColorStop(1, '#a86f05');
    x.fillStyle = gr; x.beginPath(); x.arc(64, 64, 64, 0, 2 * PI); x.fill();
    x.strokeStyle = '#a87508'; x.lineWidth = 7; x.beginPath(); x.arc(64, 64, 56, 0, 2 * PI); x.stroke();
    x.fillStyle = '#ffd84a'; x.strokeStyle = '#8a5a00'; x.lineWidth = 5; x.beginPath();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? 17 : 40; const w = -PI / 2 + (i * PI) / 5; const px = 64 + Math.cos(w) * r, py = 66 + Math.sin(w) * r; if (i) x.lineTo(px, py); else x.moveTo(px, py); }
    x.closePath(); x.fill(); x.stroke();
  });
}

registriereAccessoire({
  name: 'goldkette', aliase: ['gold_kette', 'bling'], ort: 'koerper',
  beschreibung: 'Dicke goldene Gliederkette um den Hals mit großem runden Stern-Anhänger – sieht reich und lässig aus.',
  baue: (c, o) => {
    const m = o.masse, s = m.skala, T = m.torso;
    const gold = material('#f2c230', { rau: 0.2, metall: 0.8, leuchten: 0.14 });
    const z = T.t / 2 + 0.018 * s;
    const kurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.15 * s, T.h + 0.004 * s, z - 0.035 * s), new THREE.Vector3(0, 0.02 * T.h, z + 0.012 * s), new THREE.Vector3(0.15 * s, T.h + 0.004 * s, z - 0.035 * s));
    const teile = [];
    const N = 18;
    for (let i = 0; i <= N; i++) {
      const u = i / N, p = kurve.getPoint(u), tg = kurve.getTangent(u);
      const ring = torus(0.027 * s, 0.012 * s, '#f2c230', { material: gold });
      ring.scale.set(1.35, 0.85, 1);
      ring.rotation.order = 'ZXY';
      ring.rotation.set(i % 2 ? PI / 2 : 0, 0, Math.atan2(tg.y, tg.x));
      ring.position.copy(p);
      teile.push(ring);
    }
    // Anhänger: dicke Münze mit Stern, an einer Öse
    const unten = kurve.getPoint(0.5);
    const muenze = zylinder(0.072 * s, 0.072 * s, 0.018 * s, '#f2c230', { segmente: 24, material: gold });
    muenze.rotation.x = PI / 2; muenze.position.set(0, unten.y - 0.09 * s, unten.z + 0.006 * s); teile.push(muenze);
    const front = new THREE.Mesh(new THREE.CircleGeometry(0.07 * s, 24), material('#ffffff', { rau: 0.3, metall: 0.45, leuchten: 0.12, map: medaillenTextur() }));
    front.position.set(0, unten.y - 0.09 * s, unten.z + 0.0155 * s); teile.push(front);
    const oese = torus(0.016 * s, 0.006 * s, '#f2c230', { material: gold }); oese.position.set(0, unten.y - 0.012 * s, unten.z + 0.004 * s); teile.push(oese);
    for (const t of teile) t.castShadow = true;
    return gruppe(teile);
  },
});

registriereAccessoire({
  name: 'sakko', aliase: ['blazer', 'jackett'], ort: 'koerper',
  beschreibung: 'Kurzes, offenes Sakko mit Revers, zwei Goldknöpfen, weißem Einstecktuch und langen Ärmeln (Farbe: extra_farbe, z. B. dunkelblau) – darunter sieht man das Oberteil als Hemd.',
  baue: (c, o) => {
    const m = o.masse, s = m.skala, T = m.torso, f = o.farbe;
    const mat = material(f, { rau: 0.72 }), matD = material(hellig(f, -0.22), { rau: 0.65 });
    const gold = material('#f2c230', { rau: 0.25, metall: 0.75, leuchten: 0.1 });
    const spalt = 0.055 * s;
    const breite = T.b / 2 + 0.014 * s - spalt;
    const tiefe = T.t + 0.034 * s;
    const hoehe = T.h + 0.09 * s, yM = T.h / 2 - 0.035 * s;
    const teile = [];
    for (const sg of [-1, 1]) {
      const p = kiste(breite, hoehe, tiefe, f, { rund: 0.022 * s, material: mat }); p.position.set(sg * (spalt + breite / 2), yM, 0); teile.push(p);
      // Revers: breiter, dunkler Kragen schräg zur Mitte (bildet das V)
      const rv = kiste(0.11 * s, 0.3 * s, 0.026 * s, f, { rund: 0.01 * s, material: matD });
      rv.position.set(sg * (spalt + 0.05 * s), T.h - 0.13 * s, tiefe / 2 + 0.008 * s); rv.rotation.z = sg * 0.36; teile.push(rv);
      // Ärmel (über den Arm, kurz vor der Hand endet er – das Hemd schaut als Manschette heraus)
      const L = m.arm.l - 0.12 * s;
      const ae = kiste(m.arm.b + 0.026 * s, L, m.arm.t + 0.026 * s, f, { rund: 0.035 * s, material: mat }); ae.position.set(0, 0.06 * s - L / 2, 0);
      const ag = new THREE.Group(); ag.add(ae); ag.userData.anheften = sg < 0 ? 'arm_r' : 'arm_l'; teile.push(ag);
    }
    const ruecken = kiste(2 * spalt + 0.02 * s, hoehe, 0.03 * s, f, { material: mat }); ruecken.position.set(0, yM, -T.t / 2 - 0.016 * s); teile.push(ruecken);
    const kragen = kiste(T.b * 0.66, 0.08 * s, 0.05 * s, f, { rund: 0.02 * s, material: matD }); kragen.position.set(0, T.h + 0.03 * s, -T.t / 2 + 0.03 * s); teile.push(kragen);
    for (const y of [0.17, 0.36]) {
      const kn = zylinder(0.022 * s, 0.022 * s, 0.012 * s, '#f2c230', { segmente: 14, material: gold }); kn.rotation.x = PI / 2;
      kn.position.set(spalt + 0.03 * s, T.h * y, tiefe / 2 + 0.004 * s); teile.push(kn);
    }
    // Einstecktuch auf der linken Brust (im Bild rechts)
    const tuch = kiste(0.075 * s, 0.035 * s, 0.02 * s, '#ffffff', { rund: 0.008 * s, rau: 0.6 }); tuch.position.set(T.b * 0.27, T.h * 0.7, tiefe / 2 + 0.006 * s); teile.push(tuch);
    for (const [dx, rz] of [[-0.018, 0.4], [0.018, -0.4]]) {
      const zz = kiste(0.03 * s, 0.035 * s, 0.016 * s, '#ffffff', { rund: 0.006 * s, rau: 0.6 }); zz.position.set(T.b * 0.27 + dx * s, T.h * 0.7 + 0.025 * s, tiefe / 2 + 0.006 * s); zz.rotation.z = rz; teile.push(zz);
    }
    const tasche = kiste(0.12 * s, 0.018 * s, 0.02 * s, f, { material: matD }); tasche.position.set(T.b * 0.27, T.h * 0.66, tiefe / 2 + 0.003 * s); teile.push(tasche);
    for (const sg of [-1, 1]) {
      const pt = kiste(0.13 * s, 0.022 * s, 0.02 * s, f, { material: matD }); pt.position.set(sg * T.b * 0.28, T.h * 0.12, tiefe / 2 + 0.003 * s); teile.push(pt);
    }
    return gruppe(teile);
  },
});
