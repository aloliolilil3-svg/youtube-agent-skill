// Requisiten für Film 013 „In dieser Stadt wird jede Zeichnung lebendig“ (auch sonst nutzbar):
//   skizzenbuch – gelber Zeichenblock mit Spirale links; der Deckel klappt auf („offen“, Effekt „oeffnen“), auf der
//                 Seite ein Buntstift-Bild („zeichnung“, „fortschritt“), das mit dem Effekt „bild_entsteht“ Strich für
//                 Strich entsteht. Auf Wunsch liegt der große rote Stift mit der Spitze genau dort, wo gerade
//                 gezeichnet wird („stift“: true).
//   rotstift    – großer roter Buntstift (≈ 0.42 m) mit Goldring und Radiergummi: aufrecht, zum Zeichnen geneigt, liegend.
// animiere() setzt jedes Bild den Grundzustand (Deckel, Zeichnung, Stift, kein umgeblättertes Blatt) – danach wirken
// „oeffnen“, „bild_entsteht“ und „blaettern“ (eine Seite wird umgeblättert: ein Blatt dreht sich um die Spirale nach
// links, darunter liegt das nächste Bild; Blatt und umgeblätterter Stapel entstehen erst beim ersten Umblättern).
// Die Seite (Canvas 1024 × 1324) wird nur neu gemalt, wenn sich Bild oder Fortschritt ändern (kurz vor dem Rendern).

import { registriereRequisit } from '../registry.js';
import { hellig } from '../farben.js';
import { grund013, rotstift } from './013_bauteile.js';
import { ZEICHNUNG_NAMEN, zeichneSeite, spitzeBei, BLATT_ENDE } from './013_zeichnungen.js';

const PI = Math.PI;
const BB = 0.34, TT = 0.44;          // Blockgröße (x quer, z tief), Seite 1000 × 1300 Entwurfseinheiten
const SEITE_Y = 0.0251;              // Höhe der obersten Seite über dem Boden des Blocks (Block endet bei 0.0242)
const SPIRALE = 11;

registriereRequisit({
  name: 'skizzenbuch', aliase: ['zeichenblock', 'sketchbook'],
  beschreibung: 'Gelber Zeichenblock (0.34 × 0.44 m) mit Spirale links: Deckel klappt auf („offen“ bzw. Effekt „oeffnen“), auf der Seite ein Buntstift-Bild (leer, pizza, sportwagen, einhorn, huhn, buddy; die Hunde des Jungen buddy_krakelig, buddy_krakelig2, buddy_mittel, buddy_besser), das mit dem Effekt „bild_entsteht“ Strich für Strich entsteht und mit „blaettern“ umgeblättert wird – auf Wunsch mit großem rotem Stift an der Zeichenspitze.',
  groesse: 0.45, griff: 'beide', halte_versatz: [0, 0.1, 0.1],
  parameter: {
    zeichnung: { typ: 'wahl', werte: ZEICHNUNG_NAMEN, standard: 'leer', beschreibung: 'Bild auf der Seite' },
    fortschritt: { typ: 'zahl', min: 0, max: 1, standard: 1, beschreibung: 'wie weit das Bild gezeichnet ist (0 = leer, 0.95 = fast fertig, 1 = fertig); der Effekt „bild_entsteht“ ändert es mit der Zeit' },
    offen: { typ: 'zahl', min: 0, max: 1, standard: 1, beschreibung: '0 = zu (gelber Deckel oben), 1 = aufgeschlagen (Deckel links daneben)' },
    neigung: { typ: 'zahl', min: -90, max: 90, standard: 0, beschreibung: 'Kippen um die vordere Kante: 0 = liegt flach, 60–80 = Seite zeigt nach vorn (Bild herzeigen)' },
    farbe: { typ: 'farbe', standard: '#f7c600', beschreibung: 'Einband' },
    stift: { typ: 'bool', standard: false, beschreibung: 'großer roter Stift liegt auf dem Block – die Spitze folgt dem Zeichnen' },
    stift_farbe: { typ: 'farbe', standard: '#e0302a', beschreibung: 'Farbe des Stifts' },
    stift_laenge: { typ: 'zahl', min: 0.04, max: 0.6, standard: 0.36, beschreibung: 'Länge des Stifts in m (kürzer = abgenutzt; 0.08 = Stummel)' },
    hand: { typ: 'bool', standard: false, beschreibung: 'Zeichenhand für Nahaufnahmen: Klötzchen-Hand mit Ärmel hält den Stift und kommt von rechts ins Bild (schaltet „stift“ ein) – die echte Figur dann außerhalb des Bilds lassen' },
    aermel: { typ: 'farbe', standard: '#1e88ff', beschreibung: 'Ärmelfarbe der Zeichenhand (wie das Oberteil der Figur)' },
    haut: { typ: 'farbe', haut: true, standard: 'hell', beschreibung: 'Hautfarbe der Zeichenhand (hell, mittel … oder #rrggbb)' },
    hand_groesse: { typ: 'zahl', min: 0.3, max: 1.6, standard: 0.66, beschreibung: 'Größe der Hand wie die Figur (0.66 = Kind, 1 = Erwachsener)' },
    papier: { typ: 'zahl', min: 0.4, max: 1, standard: 1, beschreibung: 'Helligkeit des Papiers – kleiner (z. B. 0.7), wenn das Blatt in hellem Licht weiß überstrahlt' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const g = new THREE.Group();
    const kipp = new THREE.Group(); kipp.position.set(0, 0, TT / 2); kipp.rotation.x = (o.neigung * PI) / 180; g.add(kipp);
    const inhalt = new THREE.Group(); inhalt.position.set(0, 0, -TT / 2); kipp.add(inhalt);

    // Rückwand, Papierblock (Kanten leicht gestreift)
    inhalt.add(bau.klotz(BB + 0.014, 0.008, TT + 0.014, hellig(o.farbe, -0.12), [0.002, 0, 0], { rau: 0.7 }));
    const kanten = bau.canvasTextur('013|block|kante', 64, 32, (x) => { x.fillStyle = '#f6f1e4'; x.fillRect(0, 0, 64, 32); x.fillStyle = 'rgba(150,130,100,0.35)'; for (let i = 0; i < 8; i++) x.fillRect(0, 2 + i * 4, 64, 1); });
    inhalt.add(bau.klotz(BB, 0.0162, TT, '#ffffff', [0.004, 0.008, 0], { map: kanten, rau: 0.95 }));

    // Seite mit Bild (eigenes Canvas pro Block)
    const c = document.createElement('canvas'); c.width = 1024; c.height = 1324;
    const x2 = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const sb = BB - 0.012, st = TT - 0.01;
    const seite = new THREE.Mesh(new THREE.PlaneGeometry(sb, st), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92 }));
    seite.rotation.x = -PI / 2; seite.position.set(0.006, SEITE_Y, 0);
    if (o.papier < 1) seite.material.color.multiplyScalar(o.papier);
    seite.receiveShadow = true; seite.castShadow = false;
    inhalt.add(seite);
    g.userData.seite = seite;
    const soll = { name: o.zeichnung, p: o.fortschritt }, ist = { name: null, p: -1 };
    const lochZ = Array.from({ length: SPIRALE }, (_, i) => -TT / 2 + 0.025 + (i * (TT - 0.05)) / (SPIRALE - 1));
    seite.onBeforeRender = () => {
      if (ist.name === soll.name && Math.abs(ist.p - soll.p) < 1e-5) return;
      zeichneSeite(x2, c.width, c.height, soll.name, soll.p);
      x2.fillStyle = '#6d6257';
      for (const z of lochZ) { x2.beginPath(); x2.arc(14, ((z + st / 2) / st) * c.height, 7, 0, 2 * PI); x2.fill(); }
      ist.name = soll.name; ist.p = soll.p;
      tex.needsUpdate = true;
    };

    // Spirale links
    for (const z of lochZ) { const t = bau.torus(0.0135, 0.0024, '#9aa1aa', { metall: 0.6, rau: 0.3 }); t.position.set(-BB / 2 + 0.004, 0.0165, z); inhalt.add(t); }

    // Deckel: dreht um die linke Kante (k = 0 zu, k = 1 aufgeschlagen, liegt dann links daneben)
    const dreh = new THREE.Group(); dreh.position.set(-BB / 2 - 0.004, SEITE_Y + 0.002, 0); inhalt.add(dreh);
    dreh.add(bau.klotz(BB + 0.014, 0.008, TT + 0.014, '#f3e6b5', [BB / 2 + 0.006, 0, 0], { rau: 0.85 }));
    const aussen = bau.canvasTextur(`013|deckel|${o.farbe}`, 340, 440, (x) => {
      x.fillStyle = o.farbe; x.fillRect(0, 0, 340, 440);
      x.fillStyle = 'rgba(255,255,255,0.12)'; for (let i = 0; i < 40; i++) x.fillRect(0, i * 11, 340, 4);
      x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(60, 120, 220, 130, 22); x.fill();
      x.strokeStyle = 'rgba(0,0,0,0.15)'; x.lineWidth = 5; x.stroke();
      x.fillStyle = '#2f7de1'; x.beginPath(); x.moveTo(188, 136); x.lineTo(140, 196); x.lineTo(170, 196); x.lineTo(150, 236); x.lineTo(206, 172); x.lineTo(174, 172); x.lineTo(196, 136); x.closePath(); x.fill();
      x.strokeStyle = '#e0302a'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(80, 330); x.quadraticCurveTo(170, 290, 260, 340); x.stroke();
    });
    const deckelOben = new THREE.Mesh(new THREE.PlaneGeometry(BB + 0.01, TT + 0.01), new THREE.MeshStandardMaterial({ map: aussen, roughness: 0.6 }));
    deckelOben.rotation.x = -PI / 2; deckelOben.position.set(BB / 2 + 0.006, 0.0084, 0); dreh.add(deckelOben);
    g.userData.oeffnen = (k) => { dreh.rotation.z = Math.max(-0.05, Math.min(1.02, k)) * PI * 0.994; };
    g.userData.offen_standard = o.offen;
    g.userData.oeffnen(o.offen);

    // großer roter Stift (Spitze an der Zeichenstelle)
    let stift = null, hand = null;
    if (o.stift || o.hand) { stift = rotstift(ctx, { farbe: o.stift_farbe, laenge: o.stift_laenge ?? 0.36, dicke: 0.019 }); inhalt.add(stift); }
    if (o.hand) {
      // wie der Arm einer Klötzchen-Figur (figuren.js): Hand-Klotz in Hautfarbe, Ärmel-Klotz dahinter
      const k = o.hand_groesse, ab = 0.27 * k, at = 0.29 * k, rr = 0.045 * k;
      hand = new THREE.Group();
      const hautK = bau.kiste(ab, 0.17 * k, at, o.haut, { rund: rr, rau: 0.6 }); hautK.position.y = 0; hand.add(hautK);
      const aerm = bau.kiste(ab + 0.012, 0.62 * k, at + 0.012, o.aermel, { rund: rr, rau: 0.78 }); aerm.position.y = 0.085 * k + 0.31 * k; hand.add(aerm);
      const bund = bau.kiste(ab + 0.03, 0.05 * k, at + 0.03, hellig(o.aermel, -0.15), { rund: rr * 0.6, rau: 0.8 }); bund.position.y = 0.1 * k; hand.add(bund);
      inhalt.add(hand);
    }
    const V = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
    // Stift lehnt zur rechten Hand des Zeichners (Block-rechts = +X, unten = +Z), flach genug, dass er das Bild nicht verdeckt
    const schraeg = new THREE.Vector3(0.78, 0.48, 0.4).normalize();
    const liegend = new THREE.Vector3(0.62, 0.06, 0.78).normalize();
    const armRichtung = new THREE.Vector3(0.62, 0.32, 0.72).normalize();   // Unterarm: nach rechts, zum Zeichner, leicht hoch
    const HQ = new THREE.Quaternion(), HQ2 = new THREE.Quaternion();
    g.userData.zeichne = (name, p) => {
      soll.name = name; soll.p = p;
      if (!stift) return;
      const sp = spitzeBei(name, p);
      if (sp) {
        stift.position.set(0.006 - sb / 2 + sp.u * sb, SEITE_Y + 0.001, -st / 2 + sp.v * st);
        stift.quaternion.setFromUnitVectors(Y, schraeg);
      } else {
        // Pause: Stift liegt unten rechts auf dem Block
        stift.position.set(0.006 + sb * 0.18, SEITE_Y + 0.02, st * 0.2);
        stift.quaternion.setFromUnitVectors(Y, V.copy(liegend));
      }
      if (hand) {
        // Hand greift den Stift ein Stück über der Spitze; Ärmel zeigt aus dem Bild (rechts, zum Zeichner)
        const d = sp ? schraeg : liegend;
        const sl = o.stift_laenge ?? 0.36;
        hand.position.copy(stift.position).addScaledVector(d, sl >= 0.36 ? (sp ? 0.25 : 0.27) : (sp ? sl * 0.7 : sl * 0.75));
        HQ.setFromUnitVectors(Y, armRichtung);
        HQ2.setFromAxisAngle(armRichtung, 0.5);
        hand.quaternion.copy(HQ2).multiply(HQ);
      }
    };
    g.userData.zeichnung_standard = o.zeichnung;
    g.userData.fortschritt_standard = o.fortschritt;
    g.userData.zeichne(o.zeichnung, o.fortschritt);

    // Umblättern (Effekt „blaettern“): Blatt mit dem alten Bild dreht um die Spirale nach links; links bleibt ein
    // Stapel umgeblätterter Seiten liegen. Beides wird erst beim ersten Umblättern gebaut (Teil 1 bleibt unverändert).
    g.userData.seite_jetzt = () => ({ name: soll.name, p: soll.p });
    let blatt = null, stapel = null;
    const pivot = [-BB / 2 + 0.006, SEITE_Y + 0.0009, 0];
    g.userData.blatt = (winkel, name, p) => {
      if (!blatt) { blatt = umblattBlatt(ctx, sb - 0.008, st, lochZ, true, o.papier); blatt.gruppe.position.set(...pivot); inhalt.add(blatt.gruppe); }
      blatt.setze(winkel, name, p);
    };
    g.userData.stapel = () => {
      if (!stapel) { stapel = umblattBlatt(ctx, sb - 0.008, st, lochZ, false, o.papier); stapel.gruppe.position.set(pivot[0], pivot[1] - 0.0004, pivot[2]); inhalt.add(stapel.gruppe); stapel.setze(BLATT_ENDE, null, 0); }
      stapel.gruppe.visible = true;
      g.userData.stapel_an = true;
    };
    g.userData.grund = () => {
      if (blatt) blatt.gruppe.visible = false;
      if (stapel) stapel.gruppe.visible = false;
      g.userData.stapel_an = false;
    };
    return g;
  },
  animiere: grund013,
});

/**
 * Ein Blatt Papier, das sich um die Spirale (lokale z-Achse bei x = 0) dreht: Vorderseite mit Bild (bild = true:
 * eigenes Canvas, nur neu gemalt, wenn sich Bild/Fortschritt ändern), Rückseite Papier. setze(winkel, name, p):
 * winkel 0 = liegt auf der Seite, π = liegt links; das Blatt biegt sich beim Umblättern (Ecke führt, fällt zuletzt).
 */
function umblattBlatt(ctx, B, T, lochZ, bild, papier = 1) {
  const { THREE } = ctx;
  const N = 16;
  const geo = new THREE.PlaneGeometry(1, 1, N, 1);
  const pos = geo.attributes.position;
  const gruppe = new THREE.Group();
  gruppe.visible = false;
  let tex = null, c = null, x2 = null;
  if (bild) {
    c = document.createElement('canvas'); c.width = 1024; c.height = 1324;
    x2 = c.getContext('2d');
    tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  }
  const vorne = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, color: bild ? 0xffffff : 0xfbf7ec, roughness: 0.92, side: THREE.FrontSide }));
  const hinten = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xf6f0e2, roughness: 0.95, side: THREE.BackSide }));
  for (const m of [vorne, hinten]) { if (papier < 1) m.material.color.multiplyScalar(papier); m.castShadow = true; m.receiveShadow = true; m.userData.keine_verdeckung = true; gruppe.add(m); }
  const ist = { name: null, p: -1 };
  const P = [];
  return {
    gruppe,
    setze(winkel, name, p) {
      gruppe.visible = true;
      // Bild der Vorderseite (wie die Seite: Papier, Bild, Spirallöcher)
      if (bild && name != null && (ist.name !== name || Math.abs(ist.p - p) > 1e-5)) {
        zeichneSeite(x2, c.width, c.height, name, p);
        x2.fillStyle = '#6d6257';
        for (const z of lochZ) { x2.beginPath(); x2.arc(14, ((z + T / 2) / T) * c.height, 7, 0, 2 * PI); x2.fill(); }
        ist.name = name; ist.p = p;
        tex.needsUpdate = true;
      }
      // Biegung: Spalte i hat den Winkel w(s) = winkel + 0.5·sin(2·winkel)·(s/B)^1.3 (Ecke führt, fällt zuletzt)
      let x = 0, y = 0;
      P.length = 0;
      P.push([0, 0]);
      for (let i = 1; i <= N; i++) {
        const sm = (i - 0.5) / N;
        const w = winkel + 0.5 * Math.sin(2 * winkel) * Math.pow(sm, 1.3);
        x += Math.cos(w) * (B / N); y += Math.sin(w) * (B / N);
        P.push([x, y]);
      }
      // PlaneGeometry: Reihe 0 = oben (+y → hier −z, die ferne Kante), Spalten von links (Spirale) nach rechts
      for (let r = 0; r <= 1; r++) {
        const z = r === 0 ? -T / 2 : T / 2;
        for (let i = 0; i <= N; i++) pos.setXYZ(r * (N + 1) + i, P[i][0], P[i][1], z);
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();
      geo.computeBoundingSphere();
    },
  };
}

registriereRequisit({
  name: 'rotstift', aliase: ['roter_stift', 'zauberstift'],
  beschreibung: 'Großer roter Buntstift (≈ 0.42 m) mit Goldring und Radiergummi – „aufrecht“ getragen (Spitze oben), zum „zeichnen“ geneigt (Spitze unten vorn), „liegend“ oder in der „faust“ (Stummel zeigen: Spitze ragt oben aus der Hand); kurz mit fester „dicke“ = abgenutzter Stummel.',
  groesse: 0.42, griff: 'hand', halte_versatz: [0, 0.02, 0.03],
  parameter: {
    haltung: { typ: 'wahl', werte: ['aufrecht', 'zeichnen', 'liegend', 'faust'], standard: 'aufrecht', beschreibung: 'aufrecht = Spitze nach oben, zeichnen = Spitze nach unten vorn, liegend = flach (z. B. auf dem Tisch), faust = in der Faust, Spitze ragt oben schräg nach vorn heraus – Arm dazu nach vorn heben (z. B. „zeigen“ zur Kamera), sonst steckt sie im Ärmel (Stummel: laenge 0.12, dicke 0.022)' },
    farbe: { typ: 'farbe', standard: '#e0302a' },
    laenge: { typ: 'zahl', min: 0.03, max: 2, standard: 0.42, beschreibung: 'Länge in Metern (abgenutzt: 0.25, 0.14, Stummel 0.06 – dazu „dicke“ 0.022, sonst wird er auch dünner)' },
    dicke: { typ: 'zahl', min: 0, max: 0.2, standard: 0, beschreibung: 'Dicke (Radius) in m; 0 = passend zur Länge wie bisher (0.022 bei 0.42 m) – für einen kurzen, abgenutzten Stift 0.022' },
  },
  baue(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const d = o.dicke > 0 ? o.dicke : 0.022 * (o.laenge / 0.42);
    const s = rotstift(ctx, { laenge: o.laenge, farbe: o.farbe, dicke: d });
    // In der Hand hängt ein Requisit 0.105 m (¼ seiner Grundgröße 0.42) unter der Hand – kurze Stifte rücken darum
    // hoch, damit die Hand sie noch greift (normale Längen bleiben genau wie bisher).
    const GRIFF = 0.105;
    if (o.haltung === 'aufrecht') { s.rotation.x = PI; s.position.y = o.laenge + Math.max(0, GRIFF - 0.6 * o.laenge); }
    else if (o.haltung === 'zeichnen') { s.rotation.x = -0.55; s.rotation.z = -0.25; s.position.y = Math.max(0, GRIFF - 0.75 * o.laenge * Math.cos(0.55)); }
    else if (o.haltung === 'faust') { s.rotation.set(PI + 0.22, 0, 0.12); s.position.y = GRIFF + 0.02 + o.laenge * 0.98; }
    else { s.rotation.z = -PI / 2; s.position.set(-o.laenge / 2, d, 0); }
    g.add(s);
    return g;
  },
  animiere: grund013,
});
