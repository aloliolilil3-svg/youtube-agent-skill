// Effekt für Film 013 „In dieser Stadt wird jede Zeichnung lebendig“ (auch sonst nutzbar):
//   countdown – leuchtend roter, schwebender Zeitzähler „00:60“ über einer Schöpfung: zählt jede Sekunde („takt“)
//               von „start“ herunter bis „ende“ (z. B. 00:03 → 00:02 → 00:01 → 00:00), hüpft bei jedem Schritt,
//               wird ab „warnen_ab“ dringender und blinkt am Ende. Er schwebt über dem Ding („objekt“: Requisit oder
//               Figur – folgt ihm, auch in der Hand) und schaut immer zur Kamera. Auf dem Handy lesbar: mindestens
//               „min_bild“ der Bildbreite breit, egal wie weit die Kamera weg ist.
// Reine Funktion der Zeit: Zahl, Lage und Größe werden jedes Bild aus der Zeit berechnet; die Textur wird nur neu
// gemalt, wenn sich die angezeigte Zahl ändert.

import { registriereEffekt } from '../registry.js';
import { zielSuchen, teileVon, weltBox, tex, leuchtMat, klemm, glatt } from './013_bausteine.js';

const CB = 512, CH = 200;   // Canvas des Zählers (Seitenverhältnis 2.56)

function anzeige(n, format) {
  const z = Math.max(0, Math.round(n));
  if (format === 'minuten' || z > 99) { const m = Math.floor(z / 60), s = z % 60; return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; }
  return `00:${String(z).padStart(2, '0')}`;
}

function maleZaehler(x, text, o, dringend) {
  x.clearRect(0, 0, CB, CH);
  const r = 64;
  // dunkle Pille mit rotem Rand
  x.save();
  x.shadowColor = 'rgba(0,0,0,0.55)'; x.shadowBlur = 14; x.shadowOffsetY = 4;
  x.fillStyle = o.hintergrund; x.globalAlpha = o.deckkraft;
  x.beginPath(); x.roundRect(14, 16, CB - 28, CH - 32, r); x.fill();
  x.restore();
  x.lineWidth = 10; x.strokeStyle = o.farbe;
  x.beginPath(); x.roundRect(14, 16, CB - 28, CH - 32, r); x.stroke();
  // kleine Stoppuhr links
  const ux = 92, uy = CH / 2 + 4, ur = 34;
  x.strokeStyle = '#ffffff'; x.lineWidth = 9; x.lineCap = 'round';
  x.beginPath(); x.arc(ux, uy, ur, 0, Math.PI * 2); x.stroke();
  x.beginPath(); x.moveTo(ux, uy - ur - 4); x.lineTo(ux, uy - ur - 13); x.stroke();
  x.beginPath(); x.moveTo(ux - 12, uy - ur - 15); x.lineTo(ux + 12, uy - ur - 15); x.stroke();
  x.beginPath(); x.moveTo(ux, uy); x.lineTo(ux + 15, uy - 15); x.stroke();
  // Ziffern: rot leuchtend, weiße Kontur innen
  x.font = '400 128px "Lilita One", "Fredoka", sans-serif';
  x.textAlign = 'center'; x.textBaseline = 'middle';
  const tx = 318, ty = CH / 2 + 8;
  x.save(); x.shadowColor = o.farbe; x.shadowBlur = dringend ? 34 : 22;
  x.fillStyle = o.farbe; x.fillText(text, tx, ty);
  x.restore();
  x.lineJoin = 'round'; x.lineWidth = 5; x.strokeStyle = 'rgba(255,255,255,0.85)'; x.strokeText(text, tx, ty);
  x.fillStyle = o.farbe; x.fillText(text, tx, ty);
}

registriereEffekt({
  name: 'countdown', aliase: ['zeitzaehler', 'timer', 'rote_uhr'],
  beschreibung: 'Leuchtend roter, schwebender Zeitzähler „00:60“ über einer Schöpfung („objekt“ oder „an“): zählt jede Sekunde von „start“ bis „ende“ herunter (00:03 → 00:02 → 00:01 → 00:00), hüpft bei jedem Schritt, blinkt am Ende, schaut immer zur Kamera und bleibt auf dem Handy lesbar.',
  standard_dauer: 3, nachlauf: 0.3,
  parameter: {
    objekt: { typ: 'ziel', beschreibung: 'Requisit-ID oder Figur, über der der Zähler schwebt (folgt ihr); ohne: über „an“/„pos“' },
    start: { typ: 'ganzzahl', min: 0, max: 5999, standard: 60, beschreibung: 'Zahl bei „von“ (60 zeigt „00:60“)' },
    ende: { typ: 'ganzzahl', min: 0, max: 5999, standard: 0, beschreibung: 'kleinste Zahl – dort bleibt er stehen und blinkt' },
    takt: { typ: 'zahl', min: 0.05, max: 10, standard: 1, beschreibung: 'Sekunden pro Schritt (1 = echte Sekunden)' },
    format: { typ: 'wahl', werte: ['sekunden', 'minuten'], standard: 'sekunden', beschreibung: 'sekunden = „00:60“, minuten = „01:00“' },
    hoehe: { typ: 'zahl', min: -2, max: 10, standard: 0.18, beschreibung: 'Abstand über dem Ding (m)' },
    breite: { typ: 'zahl', min: 0, max: 10, standard: 0, beschreibung: 'Breite in m (0 = automatisch nach Größe des Dings)' },
    min_bild: { typ: 'zahl', min: 0, max: 0.9, standard: 0.32, beschreibung: 'mindestens dieser Anteil der Bildbreite (Lesbarkeit auf dem Handy)' },
    seitlich: { typ: 'zahl', min: -10, max: 10, standard: 0, beschreibung: 'im Bild nach rechts (+) bzw. links (−) verschieben (m), z. B. neben den Kopf' },
    max_bild: { typ: 'zahl', min: 0.1, max: 1, standard: 0.55, beschreibung: 'höchstens dieser Anteil der Bildbreite (riesige Dinge, nahe Kamera)' },
    im_bild: { typ: 'bool', standard: true, beschreibung: 'bleibt ganz im Bild, solange das Ding zu sehen ist (rutscht unter den oberen Rand, wenn das Ding oben angeschnitten ist)' },
    farbe: { typ: 'farbe', standard: '#ff2b2b', beschreibung: 'Ziffern und Rand' },
    hintergrund: { typ: 'farbe', standard: '#1c0d14', beschreibung: 'Pille hinter den Ziffern' },
    deckkraft: { typ: 'zahl', min: 0, max: 1, standard: 0.82, beschreibung: 'Deckkraft der Pille' },
    warnen_ab: { typ: 'ganzzahl', min: 0, max: 5999, standard: 3, beschreibung: 'ab dieser Zahl hüpft und glüht er stärker' },
    blinken: { typ: 'bool', standard: true, beschreibung: 'am Ende („ende“ erreicht) blinken' },
    einblenden: { typ: 'bool', standard: true, beschreibung: 'ploppt bei „von“ auf (false = ist sofort ganz da, z. B. im ersten Bild eines Folgeteils)' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    g.userData.effekt013 = true;
    const c = document.createElement('canvas'); c.width = CB; c.height = CH;
    const x2 = c.getContext('2d');
    const textur = new THREE.CanvasTexture(c); textur.colorSpace = THREE.SRGBColorSpace; textur.anisotropy = 4;
    const mat = new THREE.MeshBasicMaterial({ map: textur, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, toneMapped: false });
    const tafel = new THREE.Mesh(new THREE.PlaneGeometry(1, CH / CB), mat);
    tafel.renderOrder = 30; tafel.frustumCulled = false; tafel.userData.keine_verdeckung = true;
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), leuchtMat(THREE, tex(ctx, 'glanz'), o.farbe, 0.5));
    glow.renderOrder = 29; glow.frustumCulled = false;
    g.add(glow); g.add(tafel);
    let gemalt = null;
    let ziel = null;
    const W = new THREE.Vector3(), K = new THREE.Vector3(), inv = new THREE.Matrix4(), box = new THREE.Box3(), gs = new THREE.Vector3();
    const qEltern = new THREE.Quaternion();
    const schritte = Math.max(0, o.start - o.ende);
    return {
      objekt: g,
      update(l, info) {
        const kam = info.kamera;
        const D = info.dauer;
        // Zahl
        const k = Math.min(schritte, Math.floor(Math.max(0, l) / o.takt + 1e-6));
        const zahl = o.start >= o.ende ? o.start - k : o.start;
        const amEnde = k >= schritte;
        const dringend = zahl <= o.warnen_ab;
        const text = anzeige(zahl, o.format);
        if (text + dringend !== gemalt) { maleZaehler(x2, text, o, dringend); textur.needsUpdate = true; gemalt = text + dringend; }
        // Lage: über dem Ding (Welt-Box, jedes Bild neu) bzw. über dem Effekt-Punkt
        if (o.objekt && !ziel) ziel = zielSuchen(g, o.objekt, 'countdown');
        let breite = o.breite;
        g.updateWorldMatrix(true, false);
        if (ziel) {
          const t = teileVon(THREE, ziel.obj);
          weltBox(THREE, ziel, t.box, box);
          box.getSize(gs);
          W.set((box.min.x + box.max.x) / 2, box.max.y, (box.min.z + box.max.z) / 2);
          if (!breite) breite = klemm(Math.max(gs.x, gs.y, gs.z) * 0.55, 0.45, 2.4);
        } else {
          g.getWorldPosition(W);
          if (!breite) breite = klemm((info.zielGroesse || 1) * 0.55, 0.45, 2.4);
        }
        // mindestens min_bild der Bildbreite (Abstand zur Kamera)
        const d = Math.max(0.3, W.distanceTo(kam.position));
        const sicht = 2 * d * Math.tan((kam.fov * Math.PI) / 360) * (kam.aspect || 9 / 16);
        breite = Math.min(Math.max(breite, o.min_bild * sicht), Math.max(o.min_bild, o.max_bild) * sicht);
        const hoehe = breite * (CH / CB);
        W.y += o.hoehe + hoehe * 0.55;
        if (o.seitlich) W.add(K.set(1, 0, 0).applyQuaternion(kam.quaternion).multiplyScalar(o.seitlich));
        // sanftes Schweben
        W.y += 0.03 * breite * Math.sin(l * 2.4);
        if (o.im_bild) {
          // ganz ins Bild schieben (Ränder oben/seitlich, in Bildkoordinaten, dann zurück in die Welt) – aber nur,
          // wenn das Ding selbst im Bild ist (sonst gehört der Zähler zu nichts Sichtbarem)
          kam.updateMatrixWorld(); K.copy(W).project(kam);
          const imBild = K.z < 1 && Math.abs(K.x) <= 1.0 && K.y > -1.0;
          const halbH = 2 * Math.tan((kam.fov * Math.PI) / 360) * d / 2, halbB = halbH * (kam.aspect || 9 / 16);
          const hy = (hoehe * 0.62) / halbH, hx = (breite * 0.52) / halbB;
          const ymax = 1 - 0.12 - hy, xmax = 1 - 0.08 - hx;
          let dy = 0, dx = 0;
          if (imBild) {
            if (K.y > ymax) dy = ymax - K.y; else if (K.y < -0.55) dy = -0.55 - K.y;
            if (xmax > 0) { if (K.x > xmax) dx = xmax - K.x; else if (K.x < -xmax) dx = -xmax - K.x; }
          }
          if (dx || dy) {
            const oben = new THREE.Vector3(0, 1, 0).applyQuaternion(kam.quaternion), rechts = new THREE.Vector3(1, 0, 0).applyQuaternion(kam.quaternion);
            W.addScaledVector(oben, dy * halbH).addScaledVector(rechts, dx * halbB);
          }
        }
        inv.copy(g.matrixWorld).invert();
        K.copy(W).applyMatrix4(inv);
        // Hüpfer bei jedem Schritt, Plopp am Anfang, Ausblenden am Ende
        const seit = Math.max(0, l) - Math.min(k, schritte) * o.takt;
        const hupf = 1 + (dringend ? 0.26 : 0.14) * Math.exp(-seit / 0.09) * Math.cos(seit * 22) * (k > 0 ? 1 : 0);
        const ein = l < 0 ? 0 : o.einblenden === false ? 1 : 1 - Math.exp(-l / 0.05) * Math.cos(l * 18);
        const aus = 1 - glatt((l - D) / 0.25);
        const blink = amEnde && o.blinken && l > schritte * o.takt + 0.35 ? (Math.sin((l - schritte * o.takt) * Math.PI * 4.5) > -0.35 ? 1 : 0.15) : 1;
        const s = Math.max(1e-4, breite * hupf * ein * aus);
        g.getWorldQuaternion(qEltern).invert();
        tafel.position.copy(K); tafel.quaternion.copy(qEltern).multiply(kam.quaternion); tafel.scale.setScalar(s);
        mat.opacity = klemm(aus) * blink;
        glow.position.copy(K); glow.quaternion.copy(tafel.quaternion); glow.scale.set(s * 1.25, s * 0.75, s);
        glow.material.opacity = (dringend ? 0.55 : 0.32) * klemm(aus) * blink * (0.85 + 0.15 * Math.sin(l * 9));
        tafel.visible = glow.visible = aus > 0.01 && ein > 0.001;
      },
    };
  },
});
