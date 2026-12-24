// Requisit für Film 012 „Jack hält die Zeit an“ (auch sonst nutzbar):
//   taschenuhr – goldene, achteckige Taschenuhr (in Eckhausen ist alles eckig): Sprungdeckel mit erhabenem Herz
//                und feiner Gravur außen (auf Wunsch eine Inschrift innen), leuchtendes Zifferblatt mit römischen
//                Zahlen, tickender Sekundenzeiger, Drückerkrone mit Bügel und eine Kette, die leicht pendelt.
//
// Steuerung im Drehbuch:
//   - Deckel: Parameter „offen“ (Grundzustand 0 … 1) und Effekt „oeffnen“ (wie bei Truhe oder Kühlschrank).
//   - Zeiger, Herz und Krone: Effekt „uhrwerk“ (effekte/012_uhrwerk.js) – Zeiger bleiben stehen, laufen
//     rückwärts/vorwärts, das Herz leuchtet, die Krone wird gedrückt.
// animiere() setzt jedes Bild den Grundzustand (Deckel nach „offen“, Zeiger nach der Filmzeit, Herz nach „herz“,
// Krone oben) – erst danach wirken die Effekte. So bleibt jedes Bild eine reine Funktion der Zeit.
//
// Maße (radius 0.055): Achteck 11 cm breit, 3.4 cm dick, mit Bügel ≈ 17 cm hoch. Ursprung unten Mitte,
// Zifferblatt zeigt nach +Z (in der Hand: "richtung": 0 = zur Kamera, 180 = zur Figur, die draufschaut).

import { registriereRequisit, hole } from '../registry.js';
import { EASING } from '../zeit.js';

const PI = Math.PI;
const GRAD = PI / 180;
const ACHT = PI / 8;   // 22.5°: Achteck mit flacher Unter-/Oberkante

/** Achteck (Umkreis r) als Shape in der XY-Ebene, Kanten oben/unten/links/rechts waagrecht bzw. senkrecht. */
function achteck(THREE, r, loch = 0) {
  const s = new THREE.Shape();
  for (let k = 0; k < 8; k++) {
    const a = ACHT + (k * PI) / 4;
    if (k === 0) s.moveTo(r * Math.cos(a), r * Math.sin(a)); else s.lineTo(r * Math.cos(a), r * Math.sin(a));
  }
  s.closePath();
  if (loch > 0) {
    const h = new THREE.Path();
    for (let k = 7; k >= 0; k--) {
      const a = ACHT + (k * PI) / 4;
      if (k === 7) h.moveTo(loch * Math.cos(a), loch * Math.sin(a)); else h.lineTo(loch * Math.cos(a), loch * Math.sin(a));
    }
    h.closePath();
    s.holes.push(h);
  }
  return s;
}

/** UVs einer flachen Shape-Geometrie auf 0..1 über den Umkreis r legen (für Texturen auf Achtecken). */
function uvAufKreis(geo, r) {
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / (2 * r) + 0.5, p.getY(i) / (2 * r) + 0.5);
  uv.needsUpdate = true;
  return geo;
}

/** Herz-Form (Breite ≈ 2·s, Spitze unten), Mitte im Ursprung. */
function herzForm(THREE, s) {
  const h = new THREE.Shape();
  h.moveTo(0, -0.95 * s);
  h.bezierCurveTo(-0.35 * s, -0.55 * s, -1.05 * s, -0.15 * s, -1.0 * s, 0.38 * s);
  h.bezierCurveTo(-0.95 * s, 0.9 * s, -0.25 * s, 1.05 * s, 0, 0.55 * s);
  h.bezierCurveTo(0.25 * s, 1.05 * s, 0.95 * s, 0.9 * s, 1.0 * s, 0.38 * s);
  h.bezierCurveTo(1.05 * s, -0.15 * s, 0.35 * s, -0.55 * s, 0, -0.95 * s);
  return h;
}

/** Zifferblatt-Textur: cremefarbenes Achteck, Minutenring, römische Zahlen, kleines „ECKHAUSEN“. */
function blattTextur(bau, farbe) {
  return bau.canvasTextur(`012|uhrblatt|${farbe}`, 512, 512, (x, b) => {
    const m = b / 2, r = b / 2;
    const acht = (rr) => { x.beginPath(); for (let k = 0; k < 8; k++) { const a = ACHT + (k * PI) / 4; const px = m + rr * Math.cos(a), py = m - rr * Math.sin(a); if (k) x.lineTo(px, py); else x.moveTo(px, py); } x.closePath(); };
    x.clearRect(0, 0, b, b);
    const g = x.createRadialGradient(m, m * 0.92, 20, m, m, r);
    g.addColorStop(0, '#fffdf4'); g.addColorStop(0.7, farbe); g.addColorStop(1, '#e9d3a0');
    x.fillStyle = g; acht(r); x.fill();
    x.strokeStyle = '#b08a3a'; x.lineWidth = 6; acht(r * 0.95); x.stroke();
    x.lineWidth = 2; acht(r * 0.78); x.stroke();
    // Minutenstriche
    x.strokeStyle = '#3a2a18';
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * 2 * PI, lang = i % 5 === 0;
      const r1 = r * (lang ? 0.79 : 0.84), r2 = r * 0.92;
      x.lineWidth = lang ? 7 : 2.5;
      x.beginPath(); x.moveTo(m + Math.sin(a) * r1, m - Math.cos(a) * r1); x.lineTo(m + Math.sin(a) * r2, m - Math.cos(a) * r2); x.stroke();
    }
    // römische Zahlen bei 12, 3, 6, 9 – sonst kleine Rauten
    x.fillStyle = '#2b1d10'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const zahlen = { 0: 'XII', 3: 'III', 6: 'VI', 9: 'IX' };
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 2 * PI, rr = r * 0.62;
      const px = m + Math.sin(a) * rr, py = m - Math.cos(a) * rr;
      if (zahlen[i]) { x.font = `400 ${i === 0 ? 70 : 64}px "Lilita One", sans-serif`; x.fillText(zahlen[i], px, py + 4); }
      else { x.save(); x.translate(px, py); x.rotate(PI / 4); x.fillRect(-9, -9, 18, 18); x.restore(); }
    }
    x.font = '400 26px "Lilita One", sans-serif'; x.fillStyle = '#7a5a2a';
    x.fillText('ECKHAUSEN', m, m + r * 0.33);
  });
}

/** Gravur auf dem Deckel: feiner Strahlenkranz (Guilloché) und zwei Ringe – Gold mit dunkleren Linien. */
function deckelTextur(bau, gold) {
  return bau.canvasTextur(`012|uhrdeckel|${gold}`, 512, 512, (x, b) => {
    const m = b / 2, r = b / 2;
    const acht = (rr) => { x.beginPath(); for (let k = 0; k < 8; k++) { const a = ACHT + (k * PI) / 4; const px = m + rr * Math.cos(a), py = m - rr * Math.sin(a); if (k) x.lineTo(px, py); else x.moveTo(px, py); } x.closePath(); };
    x.fillStyle = gold; x.fillRect(0, 0, b, b);
    const g = x.createRadialGradient(m * 0.8, m * 0.7, 10, m, m, r);
    g.addColorStop(0, 'rgba(255,255,230,0.35)'); g.addColorStop(1, 'rgba(120,70,0,0.18)');
    x.fillStyle = g; x.fillRect(0, 0, b, b);
    x.strokeStyle = 'rgba(110,70,10,0.45)'; x.lineWidth = 2;
    for (let i = 0; i < 96; i++) {
      const a = (i / 96) * 2 * PI;
      x.beginPath(); x.moveTo(m + Math.cos(a) * r * 0.3, m + Math.sin(a) * r * 0.3); x.lineTo(m + Math.cos(a) * r * 0.82, m + Math.sin(a) * r * 0.82); x.stroke();
    }
    x.strokeStyle = 'rgba(95,58,8,0.75)'; x.lineWidth = 7; acht(r * 0.9); x.stroke();
    x.lineWidth = 3; acht(r * 0.84); x.stroke();
    // kleine Punkte im Rand
    x.fillStyle = 'rgba(95,58,8,0.6)';
    for (let i = 0; i < 32; i++) { const a = (i / 32) * 2 * PI; x.beginPath(); x.arc(m + Math.cos(a) * r * 0.87, m + Math.sin(a) * r * 0.87, 4, 0, 7); x.fill(); }
  });
}

/** Glanzfleck (weich, additiv) für das leuchtende Herz. */
function glanzTextur(bau) {
  return bau.canvasTextur('012|uhrglanz', 128, 128, (x) => {
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  });
}

/** Zeigerstellung (in Umdrehungen, 0..1 = einmal herum) zur Filmzeit t bei Startzeit h0:m0. */
export function normalZeiger(t, h0 = 10, m0 = 10) {
  const f = t - Math.floor(t);
  const sprung = f < 0.09 ? EASING.ueber(f / 0.09) : 1;          // Sekundenzeiger springt mit kleinem Überschwingen
  const minuten = m0 + t / 60;
  return { s: (Math.floor(t) - 1 + sprung) / 60, m: minuten / 60, h: (h0 + minuten / 60) / 12 };
}

if (!hole('requisiten', 'taschenuhr')) registriereRequisit({
  name: 'taschenuhr', aliase: ['zauberuhr', 'pocket_watch', 'goldene_uhr'],
  beschreibung: 'Goldene, achteckige Taschenuhr mit Sprungdeckel (Herz außen), leuchtendem Zifferblatt, tickendem Sekundenzeiger, Drückerkrone und Kette – Deckel mit „oeffnen“, Zeiger/Herz/Krone mit dem Effekt „uhrwerk“.',
  groesse: 0.17, griff: 'hand', halte_versatz: [0, 0.02, 0.07],
  parameter: {
    radius: { typ: 'zahl', min: 0.02, max: 0.8, standard: 0.055, beschreibung: 'Größe: Umkreis-Radius des Achtecks in m (0.055 = echte Taschenuhr in Klötzchen-Händen)' },
    offen: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'Grundzustand des Deckels: 0 = zu (Herz sichtbar), 1 = ganz auf (Zifferblatt sichtbar); animiert: Effekt „oeffnen“' },
    uhrzeit: { typ: 'text', max_laenge: 5, standard: '10:10', muster: '^\\d{1,2}:\\d{2}$', muster_text: 'Uhrzeit als "HH:MM", z. B. "10:10".', beschreibung: 'Uhrzeit bei Filmbeginn (die Zeiger laufen von da an mit der Filmzeit)' },
    gold: { typ: 'farbe', standard: '#f2c14e', beschreibung: 'Gehäuse, Deckel, Krone, Kette' },
    herzfarbe: { typ: 'farbe', standard: '#e8604f', beschreibung: 'erhabenes Herz auf dem Deckel (Rotgold)' },
    zifferblatt: { typ: 'farbe', standard: '#fbefcf', beschreibung: 'Zifferblatt' },
    zeigerfarbe: { typ: 'farbe', standard: '#1f2a4d', beschreibung: 'Stunden- und Minutenzeiger (der Sekundenzeiger ist rot)' },
    leuchten: { typ: 'zahl', min: 0, max: 3, standard: 0.45, beschreibung: 'Eigenleuchten des Zifferblatts (gut lesbar auch im Regen)' },
    herz: { typ: 'zahl', min: 0, max: 4, standard: 0, beschreibung: 'Grund-Leuchten des Herzens (animiert: Effekt „uhrwerk“ mit "herz")' },
    kette: { typ: 'bool', standard: true, beschreibung: 'goldene Kette am Bügel' },
    gravur: { typ: 'text', max_laenge: 24, standard: '', beschreibung: 'Inschrift innen im Deckel (sichtbar, wenn er offen ist), z. B. „NUR IM NOTFALL“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const R = o.radius, f = R / 0.055;
    const D = 0.034 * f;                         // Gehäusedicke
    const ri = R * Math.cos(ACHT);               // Inkreis (Abstand Mitte → Kante)
    const g = new THREE.Group();
    const uhr = new THREE.Group(); uhr.position.y = ri; g.add(uhr);   // Mitte des Gehäuses

    const gold = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.gold), metalness: 0.35, roughness: 0.28, emissive: new THREE.Color(o.gold), emissiveIntensity: 0.3 });
    const goldDunkel = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.gold).multiplyScalar(0.78), metalness: 0.35, roughness: 0.34, emissive: new THREE.Color(o.gold), emissiveIntensity: 0.18 });

    // Gehäuse (Achteck mit Fase) + Lünette (erhabener Ring vorn) + Rückdeckel
    const geh = new THREE.ExtrudeGeometry(achteck(THREE, R * 0.97), { depth: D * 0.84, bevelEnabled: true, bevelThickness: D * 0.08, bevelSize: R * 0.03, bevelSegments: 2 });
    geh.translate(0, 0, -D * 0.42);
    const gehaeuse = new THREE.Mesh(geh, gold); uhr.add(gehaeuse);
    const lue = new THREE.ExtrudeGeometry(achteck(THREE, R * 0.95, R * 0.83), { depth: D * 0.12, bevelEnabled: true, bevelThickness: D * 0.03, bevelSize: R * 0.012, bevelSegments: 1 });
    const luenette = new THREE.Mesh(lue, goldDunkel); luenette.position.z = D * 0.48; uhr.add(luenette);

    // Zifferblatt (leuchtet leicht)
    const tex = blattTextur(bau, o.zifferblatt);
    const blattMat = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: new THREE.Color('#ffffff'), emissiveIntensity: o.leuchten, roughness: 0.55 });
    const blatt = new THREE.Mesh(uvAufKreis(new THREE.ShapeGeometry(achteck(THREE, R * 0.84)), R * 0.84), blattMat);
    blatt.position.z = D * 0.5 + 0.0006; uhr.add(blatt);

    // Zeiger (Drehpunkt in der Mitte, Uhrzeigersinn = −z-Drehung)
    const zeigerMat = bau.material(o.zeigerfarbe, { rau: 0.35, metall: 0.3 });
    const rotMat = bau.material('#d1362f', { rau: 0.4 });
    const zeiger = (laenge, breite, mat, z, schwanz = 0) => {
      const p = new THREE.Group(); p.position.z = z;
      const stab = new THREE.Mesh(new THREE.BoxGeometry(breite, laenge + schwanz, 0.0015 * f), mat); stab.position.y = (laenge - schwanz) / 2; p.add(stab);
      const spitze = new THREE.Mesh(new THREE.BoxGeometry(breite * 2.2, breite * 2.2, 0.0015 * f), mat); spitze.rotation.z = PI / 4; spitze.position.y = laenge * 0.86; p.add(spitze);
      uhr.add(p); return p;
    };
    const zh = zeiger(R * 0.46, R * 0.07, zeigerMat, D * 0.5 + 0.002 * f);
    const zm = zeiger(R * 0.7, R * 0.05, zeigerMat, D * 0.5 + 0.0035 * f);
    const zs = zeiger(R * 0.76, R * 0.022, rotMat, D * 0.5 + 0.005 * f, R * 0.2);
    zs.children[1].scale.setScalar(0.6);
    const kappe = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.06, R * 0.06, 0.004 * f, 12), gold); kappe.rotation.x = PI / 2; kappe.position.z = D * 0.5 + 0.006 * f; uhr.add(kappe);

    // Krone (Drücker) mit Bügel oben – drückt sich mit u.knopf(k) hinein
    const kroneY = ri - 0.0015 * f;
    const krone = new THREE.Group(); krone.position.y = kroneY; uhr.add(krone);
    const schaft = new THREE.Mesh(new THREE.CylinderGeometry(0.0055 * f, 0.0055 * f, 0.012 * f, 10), goldDunkel); schaft.position.y = 0.006 * f; krone.add(schaft);
    const knopf = new THREE.Mesh(new THREE.CylinderGeometry(0.011 * f, 0.011 * f, 0.012 * f, 8, 1, false, ACHT), gold); knopf.position.y = 0.017 * f; krone.add(knopf);
    for (let k = 0; k < 8; k++) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.0022 * f, 0.012 * f, 0.0022 * f), goldDunkel); const a = (k / 8) * 2 * PI; r.position.set(Math.sin(a) * 0.0112 * f, 0.017 * f, Math.cos(a) * 0.0112 * f); krone.add(r); }
    const buegel = new THREE.Mesh(new THREE.TorusGeometry(0.017 * f, 0.0032 * f, 8, 8), gold);
    buegel.position.y = kroneY + 0.04 * f; uhr.add(buegel);

    // Deckel: Scharnier links (−x), klappt zur Kamera hin auf; außen Gravur + Herz, innen Inschrift
    const scharnier = new THREE.Group(); scharnier.position.set(-ri - 0.002 * f, 0, D * 0.6); uhr.add(scharnier);
    const deckel = new THREE.Group(); deckel.position.x = ri + 0.002 * f; scharnier.add(deckel);
    const dd = 0.0065 * f;
    const dGeo = new THREE.ExtrudeGeometry(achteck(THREE, R * 0.95), { depth: dd, bevelEnabled: true, bevelThickness: 0.0015 * f, bevelSize: R * 0.02, bevelSegments: 1 });
    deckel.add(new THREE.Mesh(dGeo, gold));
    const gravurMat = new THREE.MeshStandardMaterial({ map: deckelTextur(bau, o.gold), metalness: 0.45, roughness: 0.32, emissive: new THREE.Color(o.gold), emissiveIntensity: 0.12 });
    const aussen = new THREE.Mesh(uvAufKreis(new THREE.ShapeGeometry(achteck(THREE, R * 0.9)), R * 0.9), gravurMat);
    aussen.position.z = dd + 0.0016 * f; deckel.add(aussen);
    const herzMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.herzfarbe), metalness: 0.2, roughness: 0.3, emissive: new THREE.Color('#ff9a6a'), emissiveIntensity: 0.22 });
    const herzGeo = new THREE.ExtrudeGeometry(herzForm(THREE, R * 0.3), { depth: 0.002 * f, bevelEnabled: true, bevelThickness: 0.0018 * f, bevelSize: 0.0035 * f, bevelSegments: 2 });
    const herz = new THREE.Mesh(herzGeo, herzMat); herz.position.set(0, -R * 0.02, dd + 0.0016 * f); deckel.add(herz);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glanzTextur(bau), color: new THREE.Color('#ffc65c'), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.scale.setScalar(R * 2.6); halo.position.set(0, 0, dd + 0.012 * f); halo.visible = false; halo.userData.keine_verdeckung = true; deckel.add(halo);
    const innen = new THREE.Mesh(uvAufKreis(new THREE.ShapeGeometry(achteck(THREE, R * 0.86)), R * 0.86), new THREE.MeshStandardMaterial({
      map: o.gravur ? ctx.textTextur({ text: o.gravur, farbe: '#6b4310', hintergrund: o.gold, breite: 512, hoehe: 512, polster: 0.22, schrift: 'hand', radius: 0 }) : null,
      color: o.gravur ? 0xffffff : new THREE.Color(o.gold), metalness: 0.4, roughness: 0.35, emissive: new THREE.Color(o.gold), emissiveIntensity: 0.1,
    }));
    innen.rotation.y = PI; innen.position.z = -0.0016 * f; deckel.add(innen);
    // Scharnier-Röllchen
    const rolle = new THREE.Mesh(new THREE.CylinderGeometry(0.004 * f, 0.004 * f, R * 0.55, 8), goldDunkel); rolle.position.set(0, 0, 0); scharnier.add(rolle);

    // Kette: hängt vom Bügel nach hinten unten (Glieder abwechselnd gedreht), pendelt leicht
    let kette = null;
    if (o.kette) {
      kette = new THREE.Group(); kette.position.y = kroneY + 0.055 * f; uhr.add(kette);
      const pkt = [[0, 0, 0], [0.008, -0.004, -0.016], [0.022, -0.03, -0.034], [0.036, -0.085, -0.04], [0.042, -0.15, -0.03], [0.038, -0.205, -0.018]].map(([a, b, c]) => new THREE.Vector3(a * f, b * f, c * f));
      const kurve = new THREE.CatmullRomCurve3(pkt);
      const n = 34;
      const glied = new THREE.TorusGeometry(0.0048 * f, 0.0013 * f, 6, 8);
      const im = new THREE.InstancedMesh(glied, gold, n);
      const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), S = new THREE.Vector3(1, 1, 1), T = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1), X = new THREE.Vector3(1, 0, 0);
      for (let i = 0; i < n; i++) {
        const u = (i + 0.5) / n;
        kurve.getTangentAt(u, T);
        Q.setFromUnitVectors(X, T);
        Q2.setFromAxisAngle(X, i % 2 ? PI / 2 : 0);
        Q.multiply(Q2);
        M.compose(kurve.getPointAt(u), Q, S); im.setMatrixAt(i, M);
      }
      im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.castShadow = false;
      im.userData.keine_verdeckung = true;
      kette.add(im);
      // kleiner Querbalken am Ende
      const ende = new THREE.Mesh(new THREE.BoxGeometry(0.03 * f, 0.004 * f, 0.004 * f), gold); ende.position.copy(pkt[pkt.length - 1]); kette.add(ende);
    }

    // Steuerung (siehe Kopf der Datei)
    const [h0, m0] = String(o.uhrzeit || '10:10').split(':').map(Number);
    const u = g.userData;
    u.taschenuhr = true;
    u.offen_standard = o.offen ?? 0;
    u.herz_standard = o.herz ?? 0;
    u.zeiger_versatz = { s: 0, m: 0, h: 0 };
    u.oeffnen = (k) => { scharnier.rotation.y = -Math.max(-0.05, Math.min(1.05, k)) * 165 * GRAD; };
    u.zeigerBei = (t) => normalZeiger(t, h0 || 0, m0 || 0);
    u.stelleZeiger = (t) => {
      const z = u.zeigerBei(t), v = u.zeiger_versatz;
      zs.rotation.z = -2 * PI * (z.s + v.s); zm.rotation.z = -2 * PI * (z.m + v.m); zh.rotation.z = -2 * PI * (z.h + v.h);
    };
    u.herz = (k) => {
      herzMat.emissiveIntensity = 0.22 + 2.4 * k;
      halo.visible = k > 0.02; halo.material.opacity = Math.min(1, 0.55 * k);
      halo.scale.setScalar(R * (2.2 + 0.5 * Math.min(k, 2)));
    };
    u.knopf = (k) => { krone.position.y = kroneY - 0.006 * f * Math.max(0, Math.min(1, k)); };
    u.kette = kette; u.krone = krone;
    u.oeffnen(u.offen_standard); u.offen_jetzt = u.offen_standard;
    u.stelleZeiger(0); u.herz(u.herz_standard); u.knopf(0);
    return g;
  },
  animiere(obj, t) {
    const u = obj.userData;
    if (!u.taschenuhr) return;
    u.oeffnen(u.offen_standard); u.offen_jetzt = u.offen_standard;
    u.zeiger_versatz.s = 0; u.zeiger_versatz.m = 0; u.zeiger_versatz.h = 0;
    u.stelleZeiger(t);
    u.herz(u.herz_standard); u.herz_jetzt = u.herz_standard;
    u.knopf(0);
    if (u.kette) { u.kette.rotation.z = 0.07 * Math.sin(t * 1.9); u.kette.rotation.x = 0.05 * Math.sin(t * 1.3 + 0.7); }
  },
});
