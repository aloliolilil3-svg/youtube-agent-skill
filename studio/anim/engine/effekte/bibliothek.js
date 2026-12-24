// Effekte der Bibliothek.
//
// A) Bewegungs-Effekte für Requisiten: „bewegen“ (fahren, rollen, hüpfen, Bogenflug),
//    „oeffnen“ (Tür/Deckel/Klappe) und „schweben“ (Schwerkraft fällt aus). Sie verändern ein
//    vorhandenes Requisit der Szene (Parameter "requisit"/"requisiten" = ID). Deterministisch,
//    weil die Laufzeit Position und Drehung jedes Requisits in jedem Bild neu setzt (und die
//    Requisiten-Bibliothek Türen/Räder in animiere() zurückstellt) – erst danach wirken die
//    Effekte. Sie bleiben bis zum Szenenende aktiv (nachlauf), damit das Ergebnis bestehen bleibt.
//    Grenze: Die Kamera rechnet vor den Effekten – sie folgt einem bewegten Requisit nicht
//    (auf die verfolgende Figur, einen Punkt oder eine feste Ansicht zielen).
// B) Bild-Effekte: magie, frost, platsch, blasen, lichtblitz, rauch, kaelte, wind, noten,
//    muenzen, feuerwerk, staubwolke, regenbogen.

import { registriereEffekt } from '../registry.js';
import { EASING, clamp } from '../zeit.js';
import { hex } from '../farben.js';

const FARBE = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const MENGE = (standard, max = 400) => ({ typ: 'ganzzahl', min: 1, max, standard, beschreibung: 'Anzahl Teilchen' });
const STAERKE = { typ: 'zahl', min: 0.1, max: 4, standard: 1, beschreibung: 'Größe/Stärke (1 = normal)' };
const ID = { typ: 'text', muster: '^[a-z][a-z0-9_]{0,23}$', muster_text: 'Requisit-ID wie im Drehbuch (z. B. "eiswagen1").', beschreibung: 'ID eines Requisits dieser Szene' };
const BLEIBT = 1e6;   // Nachlauf: bis zum Szenenende aktiv
const VERLAUF = { typ: 'wahl', werte: ['sanft', 'linear', 'rein', 'raus', 'reinraus', 'ueber', 'feder', 'huepf'], standard: 'sanft', beschreibung: 'Verlauf der Bewegung' };

/** Hülle des Requisits mit dieser ID in der Szene (oder Fehler mit klarer Meldung). */
function requisitHuelle(objekt, id, effekt) {
  let g = objekt.parent;
  while (g && !(g.name || '').startsWith('szene:')) g = g.parent;
  const h = g ? g.getObjectByName(`requisit:${id}`) : null;
  if (!h) throw new Error(`Effekt „${effekt}“: Requisit „${id}“ gibt es in dieser Szene nicht (unter "requisiten" der Szene anlegen).`);
  return h;
}

/** Gleichverteilte Zufallswerte je Teilchen (aus ctx.zufall, beim Erzeugen festgelegt). */
function zufallsListe(ctx, n, k = 6) { const r = ctx.zufall; return Array.from({ length: n }, () => Array.from({ length: k }, () => r())); }

/** Eigene Teilchenbahnen auf dem Instanz-Mesh von ctx.partikel: bahn(i, lokal, info) → {x,y,z,s,dreh?,streck?} | null. */
function teilchen(ctx, o, bahn) {
  const { THREE } = ctx;
  const p = ctx.partikel({ anzahl: o.anzahl, form: o.form || 'funke', farben: o.farben, leuchten: o.leuchten ?? 2, groesse: [1, 1], lebensdauer: [1e6, 1e6], emission: 'stoss', beleuchtet: o.beleuchtet, eigenlicht: o.eigenlicht });
  const mesh = p.objekt;
  const C = o.farben.map((f) => new THREE.Color(hex(f)));
  for (let i = 0; i < o.anzahl; i++) mesh.setColorAt(i, C[i % C.length]);
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), QZ = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1), E = new THREE.Euler();
  const elternQ = new THREE.Quaternion();
  return {
    objekt: mesh,
    update(l, info) {
      let n = 0;
      if (mesh.parent) mesh.parent.getWorldQuaternion(elternQ).invert(); else elternQ.identity();
      for (let i = 0; i < o.anzahl; i++) {
        const b = bahn(i, l, info);
        if (!b || !(b.s > 1e-4)) { M.makeScale(0, 0, 0); mesh.setMatrixAt(i, M); continue; }
        P.set(b.x, b.y, b.z);
        if (o.billboard !== false && info && info.kamera) { Q.copy(elternQ).multiply(info.kamera.quaternion); QZ.setFromAxisAngle(Z, b.dreh || 0); Q.multiply(QZ); }
        else { E.set(b.rx || 0, b.ry || 0, b.rz || 0); Q.setFromEuler(E); }
        S.set(b.s, b.s * (b.streck || 1), b.s);
        M.compose(P, Q, S); mesh.setMatrixAt(i, M); n++;
      }
      mesh.instanceMatrix.needsUpdate = true;
      mesh.visible = n > 0;
    },
  };
}

/** Wolken-Teilchen halbdurchsichtig machen (Rauch, Nebel, Staub). */
function weich(p, deckkraft) {
  const m = p.objekt.material;
  m.transparent = true; m.opacity = deckkraft; m.depthWrite = false;
  return p;
}

/** Weicher runder Lichtfleck (Sprite-Textur), gecacht. */
let glanzTex = null;
function glanz(ctx) {
  if (glanzTex) return glanzTex;
  glanzTex = ctx.bau.canvasTextur('effekt|glanz', 128, 128, (x) => {
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,0.5)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  });
  return glanzTex;
}

// ================================================================ A) Bewegungen
registriereEffekt({
  name: 'bewegen', aliase: ['fahren', 'fahrt', 'rollen', 'requisit_bewegen'],
  beschreibung: 'Bewegt ein Requisit zwischen „von“ und „bis“ an einen Zielpunkt – fahren (Räder drehen sich), rollen, hüpfen, im Bogen fliegen; danach bleibt es dort.',
  standard_dauer: 2, welt: true, nachlauf: BLEIBT,
  parameter: {
    requisit: { ...ID, pflicht: true },
    nach: { typ: 'vec3', pflicht: true, beschreibung: 'Zielpunkt [x, y, z] (Unterkante des Requisits)' },
    bogen: { typ: 'zahl', min: 0, max: 200, standard: 0, beschreibung: 'Flughöhe des Bogens in m (0 = bleibt am Boden)' },
    huepfer: { typ: 'ganzzahl', min: 0, max: 60, standard: 0, beschreibung: 'Anzahl Hüpfer unterwegs (Toaster, Kühlschrank auf der Flucht)' },
    huepfhoehe: { typ: 'zahl', min: 0, max: 10, standard: 0.35, beschreibung: 'Höhe der Hüpfer in m' },
    ausrichten: { typ: 'bool', standard: true, beschreibung: 'Vorderseite zeigt in Bewegungsrichtung' },
    drehen: { typ: 'zahl', min: -50, max: 50, standard: 0, beschreibung: 'Überschläge (Umdrehungen um die Querachse) unterwegs' },
    kreiseln: { typ: 'zahl', min: -50, max: 50, standard: 0, beschreibung: 'Umdrehungen um die Hochachse unterwegs' },
    wackeln: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: 'Schaukeln zur Seite (Radiant, z. B. 0.15)' },
    verlauf: VERLAUF,
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    if (!o.requisit) throw new Error('Effekt „bewegen“ braucht "requisit" (ID eines Requisits dieser Szene).');
    if (!Array.isArray(o.nach)) throw new Error('Effekt „bewegen“ braucht "nach": [x, y, z].');
    const objekt = new THREE.Group();
    const ziel = new THREE.Vector3(...o.nach);
    const ease = EASING[o.verlauf] || EASING.sanft;
    const start = new THREE.Vector3(), p = new THREE.Vector3(), d = new THREE.Vector3();
    const qy = new THREE.Quaternion(), qx = new THREE.Quaternion(), qz = new THREE.Quaternion();
    const Y = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0), Zv = new THREE.Vector3(0, 0, 1);
    let huelle = null;
    return {
      objekt,
      update(l, info) {
        if (!huelle) huelle = requisitHuelle(objekt, o.requisit, 'bewegen');
        const u = clamp(l / Math.max(info.dauer, 1e-3));
        const k = ease(u);
        start.copy(huelle.position);
        p.copy(start).lerp(ziel, k);
        if (o.bogen) p.y += o.bogen * 4 * u * (1 - u);
        if (o.huepfer && u < 1) p.y += Math.abs(Math.sin(Math.PI * o.huepfer * u)) * o.huepfhoehe;
        huelle.position.copy(p);
        d.copy(ziel).sub(start); d.y = 0;
        const gier = o.ausrichten && d.lengthSq() > 1e-6 ? Math.atan2(d.x, d.z) : huelle.rotation.y;
        qy.setFromAxisAngle(Y, gier + (o.kreiseln ? o.kreiseln * 2 * Math.PI * k : 0));
        qx.setFromAxisAngle(X, o.drehen ? o.drehen * 2 * Math.PI * k : 0);
        const wack = o.wackeln && u < 1 ? Math.sin(l * 9) * o.wackeln : 0;
        qz.setFromAxisAngle(Zv, wack);
        huelle.quaternion.copy(qy).multiply(qx).multiply(qz);
        const inner = huelle.children[0];
        const raeder = inner && inner.userData.raeder;
        if (raeder && raeder.length) {
          const s = huelle.scale.x || 1;
          const weg = Math.hypot(p.x - start.x, p.z - start.z);
          for (const r of raeder) r.rotation.x = weg / ((inner.userData.rad_radius || 0.35) * s);
        }
      },
    };
  },
});

registriereEffekt({
  name: 'oeffnen', aliase: ['aufgehen', 'aufmachen', 'open'],
  beschreibung: 'Öffnet Tür, Deckel oder Klappe eines Requisits (Kühlschrank, Toaster, Schrank, Truhe, Waschmaschine, Karton, Aufzugtür …) zwischen „von“ und „bis“; danach bleibt es offen – mit "zu": true schließt es.',
  standard_dauer: 0.6, welt: true, nachlauf: BLEIBT,
  parameter: {
    requisit: { ...ID, pflicht: true },
    zu: { typ: 'bool', standard: false, beschreibung: 'true = schließen statt öffnen' },
    federn: { typ: 'bool', standard: true, beschreibung: 'federt am Ende nach (Comic)' },
    weit: { typ: 'zahl', min: 0.05, max: 1, standard: 1, beschreibung: 'wie weit (1 = ganz offen)' },
  },
  erzeuge(ctx, o) {
    const objekt = new ctx.THREE.Group();
    let inner = null;
    return {
      objekt,
      update(l, info) {
        if (!inner) {
          const h = requisitHuelle(objekt, o.requisit, 'oeffnen');
          inner = h.children[0];
          if (!inner || typeof inner.userData.oeffnen !== 'function') throw new Error(`Effekt „oeffnen“: Requisit „${o.requisit}“ kann sich nicht öffnen (geht z. B. mit kuehlschrank, toaster, schrank, waschmaschine, tiefkuehltruhe, karton, schatztruhe, aufzugtuer).`);
        }
        const u = clamp(l / Math.max(info.dauer, 1e-3));
        const e = o.federn ? EASING.ueber(u) : EASING.sanft(u);
        const von = inner.userData.offen_jetzt ?? 0;
        const nach = o.zu ? 0 : o.weit;
        const k = von + (nach - von) * e;
        inner.userData.oeffnen(Math.max(-0.08, Math.min(1.08, k)));
        inner.userData.offen_jetzt = nach;
      },
    };
  },
});

registriereEffekt({
  name: 'schweben', aliase: ['schwerelos', 'abheben', 'float'],
  beschreibung: 'Requisiten (Stifte, Hefte, Pausenbrot …) heben ab, schweben sanft auf und ab, drehen sich langsam und treiben auf Wunsch davon; sie bleiben bis Szenenende in der Luft (Figuren schweben mit der Aktion „schweben“).',
  standard_dauer: 1.5, welt: true, nachlauf: BLEIBT,
  parameter: {
    requisiten: { typ: 'liste', element: ID, min: 1, pflicht: true, beschreibung: 'IDs der Requisiten, z. B. ["stift1", "heft1"]' },
    hoehe: { typ: 'zahl', min: 0, max: 100, standard: 0.8, beschreibung: 'wie hoch sie steigen (m)' },
    wackeln: { typ: 'zahl', min: 0, max: 2, standard: 0.1, beschreibung: 'Auf und Ab beim Schweben (m)' },
    drehen: { typ: 'bool', standard: true, beschreibung: 'langsam taumeln' },
    versatz: { typ: 'zahl', min: 0, max: 5, standard: 0.15, beschreibung: 'Sekunden zwischen den einzelnen Requisiten' },
    treiben: { typ: 'vec3', standard: [0, 0, 0], beschreibung: 'Wegtreiben nach dem Abheben in m/s [x, y, z] (Pausenbrot fliegt davon)' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    if (!Array.isArray(o.requisiten) || !o.requisiten.length) throw new Error('Effekt „schweben“ braucht "requisiten": ["id1", …].');
    const objekt = new THREE.Group();
    const zr = zufallsListe(ctx, o.requisiten.length, 5);
    let huellen = null;
    const q = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, 'YXZ');
    return {
      objekt,
      update(l, info) {
        if (!huellen) huellen = o.requisiten.map((id) => requisitHuelle(objekt, id, 'schweben'));
        const D = Math.max(info.dauer, 1e-3);
        huellen.forEach((h, i) => {
          const li = l - i * o.versatz;
          if (li <= 0) return;
          const [a, b, c, dd, f] = zr[i];
          const k = EASING.raus(clamp(li / D));
          const t = info.t;
          const frei = Math.max(0, li - D * 0.5);
          h.position.x += Math.sin(t * 0.7 + a * 6) * 0.08 * k + o.treiben[0] * frei;
          h.position.y += k * o.hoehe * (0.75 + 0.5 * b) + Math.sin(t * 1.6 + c * 6) * o.wackeln * k + o.treiben[1] * frei;
          h.position.z += Math.cos(t * 0.6 + dd * 6) * 0.08 * k + o.treiben[2] * frei;
          if (o.drehen) {
            e.set(Math.sin(t * 0.9 + a * 6) * 0.5 * k, h.rotation.y + (t * 0.4 + f * 6) * k, Math.cos(t * 0.8 + b * 6) * 0.4 * k, 'YXZ');
            q.setFromEuler(e); h.quaternion.copy(q);
          }
        });
      },
    };
  },
});

// ================================================================ B) Bild-Effekte
registriereEffekt({
  name: 'magie', aliase: ['zauber', 'magic', 'magie_wirbel'],
  beschreibung: 'Glitzernder Zauberwirbel, der sich spiralförmig um das Ziel nach oben dreht (Verwandlung, Zauberspruch).',
  standard_dauer: 2, braucht_ort: true,
  parameter: { farbe: FARBE('#c77dff'), farbe2: FARBE('#7fd8ff'), anzahl: MENGE(70, 300), staerke: STAERKE },
  erzeuge(ctx, o) {
    const N = o.anzahl, s = o.staerke * Math.max(0.6, ctx.zielGroesse);
    const z = zufallsListe(ctx, N, 4);
    const H = 2.0 * s, R0 = 0.55 * s;
    return teilchen(ctx, { anzahl: N, form: 'funke', farben: [o.farbe, '#ffffff', o.farbe2], leuchten: 2.6 }, (i, l, info) => {
      const [a, b, c, d] = z[i];
      const strang = i % 3;
      const hoch = ((l * 0.8 + b) % 1);
      const ein = clamp(l / 0.3), aus = clamp((info.dauer - l) / 0.5);
      const w = strang * 2.094 + l * 4.5 + hoch * 5 + a * 0.6;
      const r = R0 * (1.1 - 0.6 * hoch) * (0.85 + 0.3 * c);
      const sz = 0.11 * s * (0.6 + 0.8 * d) * Math.sin(Math.PI * hoch) * Math.min(ein, aus);
      return { x: Math.cos(w) * r, y: -0.9 * s + hoch * H, z: Math.sin(w) * r, s: sz, dreh: l * 5 + a * 6 };
    });
  },
  versatz_y: 0.9,
});

registriereEffekt({
  name: 'frost', aliase: ['vereisen', 'eis_ausbreiten', 'frost_spread'],
  beschreibung: 'Eis breitet sich kreisförmig über den Boden oder eine Wasserfläche aus (Teich friert zu) – mit Glitzern am Rand; das Eis bleibt liegen.',
  standard_dauer: 1.6, braucht_ort: true, nachlauf: BLEIBT,
  parameter: {
    radius: { typ: 'zahl', min: 0.2, max: 40, standard: 1.5, beschreibung: 'Radius in x-Richtung (m); Park-Teich: 6.2' },
    tiefe: { typ: 'zahl', min: 0, max: 40, standard: 0, beschreibung: 'Radius in z-Richtung (0 = wie radius); Park-Teich: 3.8' },
    farbe: FARBE('#d8f1ff'), glitzer: { typ: 'bool', standard: true },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const tex = ctx.bau.canvasTextur(`frost|${o.farbe}`, 512, 512, (x, b, h, r) => {
      x.clearRect(0, 0, b, h);
      const rg = x.createRadialGradient(256, 256, 120, 256, 256, 256);
      rg.addColorStop(0, o.farbe); rg.addColorStop(0.82, o.farbe); rg.addColorStop(0.9, 'rgba(255,255,255,0.85)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = rg; x.beginPath(); x.arc(256, 256, 256, 0, 7); x.fill();
      x.strokeStyle = 'rgba(255,255,255,0.8)'; x.lineWidth = 2;
      for (let i = 0; i < 30; i++) { const a = r() * 6.28, rr = 40 + r() * 190; x.beginPath(); x.arc(256, 256, rr, a, a + 0.5 + r()); x.stroke(); }
      x.strokeStyle = 'rgba(140,190,225,0.6)'; x.lineWidth = 1.5;
      for (let i = 0; i < 18; i++) { let px = 256, py = 256; const a = r() * 6.28; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 6; k++) { px += Math.cos(a + (r() - 0.5)) * 40; py += Math.sin(a + (r() - 0.5)) * 40; x.lineTo(px, py); } x.stroke(); }
    });
    const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.15, metalness: 0.05, emissive: new THREE.Color('#bfe6ff'), emissiveIntensity: 0.15, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1, 48), mat);
    disc.rotation.x = -Math.PI / 2; disc.position.y = 0.012; disc.receiveShadow = true; disc.renderOrder = 3;
    g.add(disc);
    const rx = o.radius, rz = o.tiefe || o.radius;
    const N = 40;
    const zz = zufallsListe(ctx, N, 3);
    const funken = o.glitzer ? teilchen(ctx, { anzahl: N, form: 'funke', farben: ['#ffffff', '#bfe6ff'], leuchten: 2.4 }, (i, l, info) => {
      const u = clamp(l / Math.max(info.dauer, 1e-3));
      if (u >= 1) return null;
      const k = EASING.raus(u);
      const [a, b, c] = zz[i];
      const w = a * Math.PI * 2;
      const puls = Math.sin(Math.PI * ((l * 3 + b) % 1));
      return { x: Math.cos(w) * rx * k, y: 0.1 + c * 0.35, z: Math.sin(w) * rz * k, s: 0.14 * puls, dreh: l * 4 + a * 6 };
    }) : null;
    if (funken) g.add(funken.objekt);
    return {
      objekt: g,
      update(l, info) {
        const u = clamp(l / Math.max(info.dauer, 1e-3));
        const k = Math.max(0.001, EASING.raus(u));
        disc.scale.set(rx * k, rz * k, 1);
        if (funken) funken.update(l, info);
      },
    };
  },
  versatz_y: 0,
});

registriereEffekt({
  name: 'platsch', aliase: ['splash', 'spritzer', 'wasserspritzer'],
  beschreibung: 'Wasser spritzt auf und Ringwellen laufen über die Oberfläche (jemand springt oder fällt ins Wasser).',
  standard_dauer: 1.2, braucht_ort: true,
  parameter: { farbe: FARBE('#bfe9ff'), anzahl: MENGE(60, 300), staerke: STAERKE },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const s = o.staerke;
    const g = new THREE.Group();
    const p = ctx.partikel({ anzahl: o.anzahl, form: 'tropfen', farben: [o.farbe, '#ffffff', '#7fcff0'], leuchten: 1.25, groesse: [0.06 * s, 0.14 * s], lebensdauer: [0.6, 1.05], emission: 'stoss', stoss_streuung: 0.1, quelle: { art: 'ring', radius: 0.35 * s }, richtung: [0, 1, 0], streuung: 0.45, tempo: [2.6 * s, 5.2 * s], schwerkraft: -9.8, bremsen: 0.3 });
    g.add(p.objekt);
    const ringe = [0, 0.22].map((verz) => {
      const m = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff'), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
      const r = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 48), m);
      r.rotation.x = -Math.PI / 2; r.position.y = 0.02; r.userData.keine_verdeckung = true;
      g.add(r);
      return { r, m, verz };
    });
    return {
      objekt: g,
      update(l, info) {
        p.update(l, info);
        for (const { r, m, verz } of ringe) {
          const u = clamp((l - verz) / 1.1);
          r.visible = l > verz && u < 1;
          const k = EASING.raus(u);
          r.scale.setScalar((0.3 + 2.4 * k) * s);
          m.opacity = 0.75 * (1 - u);
        }
      },
    };
  },
  versatz_y: 0,
});

registriereEffekt({
  name: 'blasen', aliase: ['seifenblasen', 'bubbles', 'luftblasen'],
  beschreibung: 'Schillernde Seifenblasen steigen auf und wackeln dabei (verträumt, „wie Seifenblasen treiben wir …“).',
  standard_dauer: 3, braucht_ort: true,
  parameter: { anzahl: MENGE(40, 200), staerke: STAERKE },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const s = o.staerke;
    const p = ctx.partikel({ anzahl: o.anzahl, form: 'quadrat', farben: ['#ffffff', '#e6f3ff', '#ffe6fb', '#e8ffe6'], leuchten: 1, groesse: [0.16 * s, 0.36 * s], lebensdauer: [2.2, 3.4], emission: 'dauer', emissions_dauer: ctx.dauer, quelle: { art: 'kugel', radius: 0.45 * s }, richtung: [0, 1, 0], streuung: 0.35, tempo: [0.35, 0.75], wackeln: 0.18 });
    const tex = ctx.bau.canvasTextur('effekt|blase', 128, 128, (x) => {
      x.clearRect(0, 0, 128, 128);
      const g = x.createRadialGradient(64, 64, 40, 64, 64, 62);
      g.addColorStop(0, 'rgba(255,255,255,0.05)'); g.addColorStop(0.75, 'rgba(190,230,255,0.25)'); g.addColorStop(0.9, 'rgba(255,180,240,0.75)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.beginPath(); x.arc(64, 64, 63, 0, 7); x.fill();
      x.fillStyle = 'rgba(255,255,255,0.9)'; x.beginPath(); x.ellipse(44, 40, 12, 7, -0.7, 0, 7); x.fill();
    });
    p.objekt.material = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide, color: new THREE.Color(1.15, 1.15, 1.15) });
    return p;
  },
  versatz_y: 0.6,
});

registriereEffekt({
  name: 'lichtblitz', aliase: ['blitzlicht', 'flash', 'aufblitzen'],
  beschreibung: 'Greller Lichtblitz am Ziel mit Strahlen (Erleuchtung, Explosion, Foto, Wunder) – klingt schnell ab.',
  standard_dauer: 0.6, braucht_ort: true,
  parameter: { farbe: FARBE('#fff6d8'), staerke: STAERKE, strahlen: { typ: 'bool', standard: true } },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const licht = new THREE.PointLight(hex(o.farbe), 0, 9 * o.staerke, 2); g.add(licht);
    const sm = new THREE.SpriteMaterial({ map: glanz(ctx), color: new THREE.Color(hex(o.farbe)).multiplyScalar(1.6), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const sp = new THREE.Sprite(sm); g.add(sp);
    const strahlen = [];
    if (o.strahlen) {
      const sm2 = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex(o.farbe)).multiplyScalar(1.4), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
      const halter = new THREE.Group(); g.add(halter);
      for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 1), sm2); m.position.y = 0.5; const h = new THREE.Group(); h.add(m); h.rotation.z = (i / 10) * Math.PI * 2; halter.add(h); strahlen.push(m); }
      g.userData.halter = halter; g.userData.sm2 = sm2;
    }
    const basis = 1.6 * o.staerke * Math.max(0.6, ctx.zielGroesse);
    return {
      objekt: g,
      update(l, info) {
        const ein = clamp(l / 0.05);
        const k = ein * Math.exp(-Math.max(0, l - 0.05) * 5.5);
        licht.intensity = 30 * o.staerke * k;
        sp.scale.setScalar(basis * (0.6 + 1.2 * k));
        sm.opacity = Math.min(1, 1.2 * k);
        if (g.userData.halter) {
          g.userData.halter.quaternion.copy(info.kamera.quaternion);
          g.userData.halter.rotation.z += l * 0.8;
          g.userData.halter.scale.setScalar(basis * (0.5 + 1.6 * clamp(l / 0.25)));
          g.userData.sm2.opacity = 0.8 * k;
        }
        g.visible = k > 0.005;
      },
    };
  },
  versatz_y: 0,
});

registriereEffekt({
  name: 'rauch', aliase: ['qualm', 'smoke', 'dampf'],
  beschreibung: 'Aufsteigende Rauch- oder Dampfsäule (Schornstein, verbrannter Toast, heißer Kaffee, Maschine).',
  standard_dauer: 3, braucht_ort: true,
  parameter: { farbe: FARBE('#d8d4cc', 'hell = Dampf, dunkel = Qualm'), anzahl: MENGE(22, 120), staerke: STAERKE },
  erzeuge(ctx, o) {
    const s = o.staerke;
    return weich(ctx.partikel({ anzahl: o.anzahl, form: 'wolke', beleuchtet: true, eigenlicht: 0.35, farben: [o.farbe, '#bdb7ad', '#eeeae2'], groesse: [0.25 * s, 0.55 * s], lebensdauer: [1.6, 2.4], emission: 'dauer', emissions_dauer: ctx.dauer, quelle: { art: 'kugel', radius: 0.12 * s }, richtung: [0.12, 1, 0], streuung: 0.22, tempo: [0.5 * s, 0.95 * s], kurve: 'puff', drehung: [0.2, 0.8], billboard: false, wackeln: 0.12 }), 0.7);
  },
  versatz_y: 0.3,
});

registriereEffekt({
  name: 'kaelte', aliase: ['kaeltenebel', 'frostnebel', 'eisnebel', 'cold'],
  beschreibung: 'Eisiger Kältenebel quillt heraus, dazu Glitzer-Flocken (offener Kühlschrank, Tiefkühltruhe, eiskalte Figur).',
  standard_dauer: 2, braucht_ort: true,
  parameter: { farbe: FARBE('#eaf6ff'), anzahl: MENGE(20, 120), staerke: STAERKE, richtung: { typ: 'winkel', standard: 0, beschreibung: 'wohin der Nebel quillt (Grad, 0 = zur Kamera)' } },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const s = o.staerke, a = (o.richtung * Math.PI) / 180;
    const g = new THREE.Group();
    const nebel = weich(ctx.partikel({ anzahl: o.anzahl, form: 'wolke', beleuchtet: true, eigenlicht: 0.65, eigenlicht_farbe: '#dff3ff', farben: [o.farbe, '#ffffff', '#d6ecff'], groesse: [0.14 * s, 0.3 * s], lebensdauer: [1.2, 1.9], emission: 'dauer', emissions_dauer: ctx.dauer, quelle: { art: 'box', groesse: [0.6 * s, 0.8 * s, 0.2] }, richtung: [Math.sin(a), -0.35, Math.cos(a)], streuung: 0.3, tempo: [0.4 * s, 0.8 * s], schwerkraft: -0.3, bremsen: 0.8, kurve: 'puff', drehung: [0.2, 0.6], billboard: false }), 0.5);
    const flocken = ctx.partikel({ anzahl: Math.round(o.anzahl * 1.2), form: 'funke', farben: ['#ffffff', '#cfefff'], leuchten: 2.2, groesse: [0.04 * s, 0.08 * s], lebensdauer: [0.8, 1.4], emission: 'dauer', emissions_dauer: ctx.dauer, quelle: { art: 'box', groesse: [0.7 * s, 0.9 * s, 0.3] }, richtung: [Math.sin(a), 0.2, Math.cos(a)], streuung: 0.6, tempo: [0.2, 0.6], drehung: [1, 3], wackeln: 0.05 });
    g.add(nebel.objekt); g.add(flocken.objekt);
    return { objekt: g, update(l, info) { nebel.update(l, info); flocken.update(l, info); } };
  },
  versatz_y: 0.8,
});

registriereEffekt({
  name: 'wind', aliase: ['windstoss', 'sturmboee', 'gust'],
  beschreibung: 'Windstoß rund um die Kamera: weiße Windlinien und wirbelnde Blätter fliegen quer durchs Bild.',
  standard_dauer: 2.5, welt: true,
  parameter: { richtung: { typ: 'winkel', standard: 90, beschreibung: 'wohin der Wind weht (Grad: 90 = nach rechts/+X, −90 = nach links)' }, anzahl: MENGE(45, 200), blaetter: { typ: 'bool', standard: true }, staerke: STAERKE },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const s = o.staerke;
    const g = new THREE.Group();
    const dreh = new THREE.Group(); g.add(dreh);
    // Teilchen-Raum: +Y = Windrichtung (wird auf die Horizontale gedreht)
    const linien = ctx.partikel({ anzahl: o.anzahl, form: 'strich', farben: ['#ffffff'], leuchten: 1.3, groesse: [1.0, 1.8], lebensdauer: [0.45, 0.7], emission: 'dauer', emissions_dauer: ctx.dauer, quelle: { art: 'box', groesse: [6, 0.5, 4] }, richtung: [0, 1, 0], streuung: 0.02, tempo: [12 * s, 16 * s], billboard: false });
    // dünne Striche, 3–7 m vor der Kamera: wirken als Windlinien und verdecken keine Gesichter (früher 7 cm dick ab 1,5 m = weiße Balken)
    linien.objekt.geometry = new THREE.BoxGeometry(0.028, 1, 0.028);
    linien.objekt.position.y = -6;
    dreh.add(linien.objekt);
    let blaetter = null;
    if (o.blaetter) {
      blaetter = ctx.partikel({ anzahl: Math.round(o.anzahl * 0.8), form: 'konfetti', farben: ['#6cc24a', '#f7cf2d', '#ff8a1f', '#46a83a', '#c9a35e'], leuchten: 1.0, groesse: [0.12, 0.2], lebensdauer: [1.0, 1.6], emission: 'dauer', emissions_dauer: ctx.dauer, quelle: { art: 'box', groesse: [5, 0.5, 4] }, richtung: [0, 1, 0], streuung: 0.25, tempo: [6 * s, 9 * s], drehung: [4, 10], wackeln: 0.3, billboard: false });
      blaetter.objekt.position.y = -5;
      dreh.add(blaetter.objekt);
    }
    dreh.rotation.z = -Math.PI / 2;    // +Y → +X
    const yaw = ((o.richtung - 90) * Math.PI) / 180;
    return {
      objekt: g,
      update(l, info) {
        const k = info.kamera;
        const vor = new THREE.Vector3(0, 0, -1).applyQuaternion(k.quaternion); vor.y = 0; vor.normalize();
        g.position.copy(k.position).addScaledVector(vor, 5.0); g.position.y = k.position.y - 0.3;
        g.rotation.set(0, yaw, 0);
        linien.update(l, info);
        if (blaetter) blaetter.update(l, info);
      },
    };
  },
});

registriereEffekt({
  name: 'noten', aliase: ['musik', 'musiknoten', 'melodie'],
  beschreibung: 'Bunte Musiknoten steigen tanzend auf (Eiswagen-Melodie, Singen, Radio, Spieluhr).',
  standard_dauer: 2.5, braucht_ort: true,
  parameter: { farben: { typ: 'farben', standard: ['#e9489e', '#2f6fdb', '#f7cf2d', '#46a83a', '#8a4fd6'] }, anzahl: MENGE(12, 80), staerke: STAERKE },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const s = o.staerke;
    const p = ctx.partikel({ anzahl: o.anzahl, form: 'quadrat', farben: o.farben, leuchten: 1.6, groesse: [0.2 * s, 0.32 * s], lebensdauer: [1.4, 2.0], emission: 'dauer', emissions_dauer: ctx.dauer, quelle: { art: 'kugel', radius: 0.3 * s }, richtung: [0, 1, 0], streuung: 0.3, tempo: [0.5, 0.9], wackeln: 0.22 });
    const sh = new THREE.Shape();
    sh.absellipse(0, 0, 0.2, 0.14, 0, Math.PI * 2, false, -0.4);
    const kopf = new THREE.ShapeGeometry(sh, 10);
    const hals = new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(0.15, 0.02), new THREE.Vector2(0.21, 0.02), new THREE.Vector2(0.21, 0.75), new THREE.Vector2(0.15, 0.75)]));
    const fahne = new THREE.Shape(); fahne.moveTo(0.21, 0.75); fahne.quadraticCurveTo(0.45, 0.55, 0.38, 0.32); fahne.quadraticCurveTo(0.36, 0.5, 0.21, 0.55); fahne.lineTo(0.21, 0.75);
    const geos = [kopf, hals, new THREE.ShapeGeometry(fahne, 6)].map((x) => x.toNonIndexed());
    const pos = []; for (const x of geos) pos.push(...x.attributes.position.array);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.translate(-0.2, -0.35, 0); geo.computeVertexNormals();
    p.objekt.geometry = geo;
    const g = new THREE.Group(); p.objekt.position.y = 0.55 * Math.max(0.6, ctx.zielGroesse); g.add(p.objekt);
    return { objekt: g, update: p.update };
  },
  versatz_y: 1.0,
});

registriereEffekt({
  name: 'muenzen', aliase: ['geldregen', 'coins', 'geld'],
  beschreibung: 'Goldmünzen regnen glitzernd herab (Gewinn, Schatz, „Bezahlt hat natürlich Papa“).',
  standard_dauer: 2.5, braucht_ort: true,
  parameter: { anzahl: MENGE(40, 300), staerke: STAERKE },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const s = o.staerke;
    const p = ctx.partikel({ anzahl: o.anzahl, form: 'kreis', farben: ['#ffd34d', '#f2b632', '#ffe58a'], groesse: [0.1 * s, 0.14 * s], lebensdauer: [1.2, 1.6], emission: 'dauer', emissions_dauer: ctx.dauer, quelle: { art: 'box', groesse: [1.6 * s, 0.2, 1.2 * s] }, richtung: [0, -1, 0], streuung: 0.1, tempo: [1.0, 2.0], schwerkraft: -3.5, drehung: [3, 9], billboard: false, beleuchtet: true, eigenlicht: 0.6, eigenlicht_farbe: '#ffb21a' });
    p.objekt.geometry = new THREE.CylinderGeometry(0.5, 0.5, 0.12, 16).rotateX(Math.PI / 2);
    p.objekt.material.metalness = 0.35; p.objekt.material.roughness = 0.3;
    const g = new THREE.Group();
    p.objekt.position.y = 2.6 * s;
    g.add(p.objekt);
    return { objekt: g, update(l, info) { p.update(l, info); } };
  },
  versatz_y: 0.4,
});

registriereEffekt({
  name: 'feuerwerk', aliase: ['fireworks', 'raketen'],
  beschreibung: 'Feuerwerk: Raketen steigen auf und platzen in bunten Funkenkugeln (Fest, Held der Stadt) – am schönsten bei Licht „nacht“ oder „daemmerung“.',
  standard_dauer: 3, braucht_ort: true,
  parameter: { raketen: { typ: 'ganzzahl', min: 1, max: 12, standard: 4 }, hoehe: { typ: 'zahl', min: 2, max: 60, standard: 9, beschreibung: 'Höhe der Explosionen über dem Ziel (m)' }, breite: { typ: 'zahl', min: 0, max: 60, standard: 8, beschreibung: 'seitliche Streuung (m)' }, staerke: STAERKE },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const s = o.staerke;
    const farbSaetze = [['#ff4d6d', '#ffd23f'], ['#3ec1d3', '#ffffff'], ['#7ad151', '#ffd23f'], ['#9b5de5', '#ff8fab'], ['#ff8a1f', '#fff3a0']];
    const z = zufallsListe(ctx, o.raketen, 3);
    const licht = new THREE.PointLight('#ffffff', 0, 40, 1.5); g.add(licht);
    const raketen = z.map(([a, b, c], i) => {
      const verz = i * (ctx.dauer / Math.max(1, o.raketen)) * 0.8;
      const ziel = new THREE.Vector3((a - 0.5) * o.breite, o.hoehe * (0.8 + 0.4 * b), (c - 0.5) * o.breite * 0.4);
      const fs = farbSaetze[i % farbSaetze.length];
      const funken = ctx.partikel({ anzahl: 90, form: 'funke', farben: [...fs, '#ffffff'], leuchten: 3.2, groesse: [0.16 * s, 0.3 * s], lebensdauer: [1.1, 1.7], emission: 'stoss', stoss_streuung: 0.05, quelle: { art: 'punkt' }, richtung: [0, 1, 0], streuung: 1, tempo: [4.5 * s, 6.5 * s], schwerkraft: -3, bremsen: 1.4, drehung: [1, 4], seed: i + 11 });
      funken.objekt.position.copy(ziel);
      g.add(funken.objekt);
      const kopf = new THREE.Mesh(new THREE.SphereGeometry(0.09 * s, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(hex(fs[1])).multiplyScalar(2.5) }));
      g.add(kopf);
      return { verz, ziel, funken, kopf, farbe: new THREE.Color(hex(fs[0])) };
    });
    return {
      objekt: g,
      update(l, info) {
        let lichtK = 0; const lf = new THREE.Color(0, 0, 0);
        for (const r of raketen) {
          const steig = 0.55;
          const lr = l - r.verz;
          r.kopf.visible = lr > 0 && lr < steig;
          if (r.kopf.visible) { const u = EASING.raus(lr / steig); r.kopf.position.set(r.ziel.x * u, r.ziel.y * u, r.ziel.z * u); }
          r.funken.update(lr - steig, info);
          const blitz = lr > steig ? Math.exp(-(lr - steig) * 3) : 0;
          if (blitz > lichtK) { lichtK = blitz; lf.copy(r.farbe); }
        }
        licht.intensity = 8 * lichtK * s; licht.color.copy(lf);
        if (lichtK > 0) { const r = raketen.find((x) => x.farbe === lf) || raketen[0]; licht.position.copy(r.ziel); }
      },
    };
  },
  nachlauf: 2.2,
  versatz_y: 0,
});

registriereEffekt({
  name: 'staubwolke', aliase: ['staub', 'dust', 'bremswolke'],
  beschreibung: 'Bodennahe Staubwolke, die zur Seite aufquillt (Bremsen, Landung, Aufprall, Davonrennen).',
  standard_dauer: 1, braucht_ort: true,
  parameter: { farbe: FARBE('#d9c7a4'), anzahl: MENGE(22, 80), staerke: STAERKE },
  erzeuge(ctx, o) {
    const s = o.staerke;
    return weich(ctx.partikel({ anzahl: o.anzahl, form: 'wolke', beleuchtet: true, eigenlicht: 0.3, eigenlicht_farbe: '#fff2d8', farben: [o.farbe, '#cdb896', '#e8dcc2'], groesse: [0.3 * s, 0.6 * s], lebensdauer: [0.9, 1.4], emission: 'stoss', stoss_streuung: 0.08, quelle: { art: 'ring', radius: 0.3 * s }, richtung: [0, 0.15, 0], streuung: 0.95, tempo: [1.4 * s, 2.6 * s], bremsen: 3.5, kurve: 'puff', drehung: [0.5, 2], billboard: false }), 0.75);
  },
  versatz_y: 0.15,
});

registriereEffekt({
  name: 'regenbogen', aliase: ['rainbow'],
  beschreibung: 'Ein Regenbogen wächst als Bogen über dem Ziel auf und leuchtet sanft (Happy End, Wunder).',
  standard_dauer: 2.5, braucht_ort: true, nachlauf: 0.8,
  parameter: { radius: { typ: 'zahl', min: 0.5, max: 80, standard: 3, beschreibung: 'Radius des Bogens in m' }, richtung: { typ: 'winkel', standard: 0, beschreibung: 'Drehung des Bogens (0 = quer zur Kamera)' } },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const farben = ['#ff4d4d', '#ff9a3c', '#ffe14d', '#5fd35f', '#4da6ff', '#9b6bff'];
    const mats = [];
    farben.forEach((f, i) => {
      const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex(f)).multiplyScalar(1.25), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
      const r = o.radius * (1 - i * 0.045);
      const bogen = new THREE.Mesh(new THREE.TorusGeometry(r, o.radius * 0.022, 6, 64, Math.PI), m);
      bogen.userData.keine_verdeckung = true; g.add(bogen); mats.push(m);
    });
    g.rotation.y = (o.richtung * Math.PI) / 180;
    return {
      objekt: g,
      update(l, info) {
        const ein = EASING.sanft(clamp(l / 0.8)), aus = clamp((info.dauer + 0.8 - l) / 0.8);
        const k = Math.min(ein, aus);
        g.scale.set(1, Math.max(0.001, ein), 1);
        for (const m of mats) m.opacity = 0.7 * k;
      },
    };
  },
  versatz_y: 0,
});
