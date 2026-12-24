// Effekt „gedankenbild“ (überall nutzbar): eine Denkblase aus weichen weißen Würfelwolken ploppt über einer Figur auf und
// zeigt ein einfaches Bild ("an": "leo.oben") – was die Figur sich wünscht, woran sie denkt, was sie sucht. Versteht jeder ohne Text.
// Schaut immer zur Kamera, bleibt auf dem Handy groß genug („min_bild“ der Bildbreite). Reine Funktion der Zeit.

import { registriereEffekt } from '../registry.js';
import { klemm, glatt, feder } from './013_bausteine.js';

const G = 512;
const farbe = (x, f) => { x.fillStyle = f; };
const eck = (x, a, b, c, d, f, r = 14) => { farbe(x, f); x.beginPath(); x.roundRect(a, b, c, d, r); x.fill(); };
function stern(x, cx, cy, R, r, n, f) { farbe(x, f); x.beginPath(); for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r : R; x[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * q, cy + Math.sin(a) * q); } x.closePath(); x.fill(); }

/** Bilder in einem Feld von 512 × 512 (Mitte 256, nutzbar etwa 90 … 420). */
export const BILDER = {
  krone(x) { farbe(x, '#f5b91f'); x.beginPath(); x.moveTo(110, 360); x.lineTo(92, 180); x.lineTo(180, 262); x.lineTo(256, 130); x.lineTo(332, 262); x.lineTo(420, 180); x.lineTo(402, 360); x.closePath(); x.fill(); eck(x, 108, 340, 296, 52, '#e39a10', 10); for (const [a, b, c] of [[92, 172, '#4db8ff'], [256, 122, '#ff5a6e'], [420, 172, '#4db8ff']]) { farbe(x, c); x.beginPath(); x.arc(a, b, 24, 0, 7); x.fill(); } for (const [a, c] of [[176, '#ff5a6e'], [256, '#4db8ff'], [336, '#ff5a6e']]) eck(x, a - 16, 350, 32, 32, c, 6); },
  eiskrone(x) { for (const [a, h, b] of [[126, 170, 44], [190, 220, 50], [256, 286, 60], [322, 220, 50], [386, 170, 44]]) { farbe(x, '#5cc3ff'); x.beginPath(); x.moveTo(a - b, 372); x.lineTo(a, 372 - h); x.lineTo(a + b, 372); x.closePath(); x.fill(); farbe(x, '#c4ecff'); x.beginPath(); x.moveTo(a - b * 0.55, 372); x.lineTo(a, 372 - h); x.lineTo(a, 372); x.closePath(); x.fill(); } eck(x, 82, 350, 348, 50, '#3aa3ee', 12); eck(x, 96, 360, 320, 14, '#a9e0ff', 7); },
  see(x) { eck(x, 74, 250, 364, 140, '#3fb0f2', 60); x.strokeStyle = '#c9efff'; x.lineWidth = 12; x.lineCap = 'round'; for (const [a, b] of [[130, 300], [260, 340], [330, 296]]) { x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + 22, b - 16, a + 44, b); x.quadraticCurveTo(a + 66, b + 16, a + 88, b); x.stroke(); } eck(x, 200, 196, 110, 72, '#ffd23f', 24); eck(x, 268, 138, 74, 74, '#ffd23f', 24); eck(x, 334, 166, 40, 24, '#ff8a1f', 8); farbe(x, '#1d1d22'); x.beginPath(); x.arc(316, 168, 8, 0, 7); x.fill(); },
  tropfen(x) { farbe(x, '#3fb0f2'); x.beginPath(); x.moveTo(256, 96); x.bezierCurveTo(300, 190, 370, 240, 370, 306); x.arc(256, 306, 114, 0, Math.PI); x.bezierCurveTo(142, 240, 212, 190, 256, 96); x.fill(); farbe(x, 'rgba(255,255,255,0.75)'); x.beginPath(); x.ellipse(212, 296, 20, 46, 0.35, 0, 7); x.fill(); },
  blume(x) { eck(x, 246, 270, 20, 140, '#3f9b3a', 8); farbe(x, '#3f9b3a'); x.beginPath(); x.ellipse(300, 350, 46, 20, -0.5, 0, 7); x.fill(); for (let i = 0; i < 6; i++) { const a = (i / 6) * 2 * Math.PI; farbe(x, '#ff5fa2'); x.beginPath(); x.arc(256 + Math.cos(a) * 62, 200 + Math.sin(a) * 62, 42, 0, 7); x.fill(); } farbe(x, '#ffd23f'); x.beginPath(); x.arc(256, 200, 40, 0, 7); x.fill(); },
  sternblume(x) { eck(x, 246, 280, 20, 130, '#3f9b3a', 8); farbe(x, '#3f9b3a'); x.beginPath(); x.ellipse(302, 356, 46, 20, -0.5, 0, 7); x.fill(); stern(x, 256, 206, 124, 56, 5, '#ffc928'); farbe(x, '#fff6d0'); x.beginPath(); x.arc(256, 206, 30, 0, 7); x.fill(); },
  herz(x) { farbe(x, '#ff4d6d'); x.beginPath(); x.moveTo(256, 390); x.bezierCurveTo(60, 260, 110, 110, 256, 200); x.bezierCurveTo(402, 110, 452, 260, 256, 390); x.fill(); },
  stern(x) { stern(x, 256, 262, 160, 74, 5, '#ffc928'); },
  mond(x) { farbe(x, '#ffd86a'); x.beginPath(); x.arc(256, 256, 140, 0, 7); x.fill(); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(322, 216, 118, 0, 7); x.fill(); x.globalCompositeOperation = 'source-over'; },
  pizza(x) { farbe(x, '#e8a44a'); x.beginPath(); x.moveTo(256, 410); x.lineTo(110, 150); x.quadraticCurveTo(256, 90, 402, 150); x.closePath(); x.fill(); farbe(x, '#ffd86a'); x.beginPath(); x.moveTo(256, 384); x.lineTo(136, 172); x.quadraticCurveTo(256, 124, 376, 172); x.closePath(); x.fill(); for (const [a, b] of [[210, 200], [300, 210], [256, 284]]) { farbe(x, '#e0403a'); x.beginPath(); x.arc(a, b, 26, 0, 7); x.fill(); } },
  blitz(x) { farbe(x, '#ffc928'); x.beginPath(); x.moveTo(286, 90); x.lineTo(150, 286); x.lineTo(246, 286); x.lineTo(216, 420); x.lineTo(366, 212); x.lineTo(266, 212); x.closePath(); x.fill(); },
  frage(x) { x.fillStyle = '#4a6bff'; x.font = '400 330px "Lilita One", "Fredoka", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 256, 270); },
  haus(x) { eck(x, 138, 240, 236, 160, '#ffdca8', 10); farbe(x, '#e0403a'); x.beginPath(); x.moveTo(104, 252); x.lineTo(256, 118); x.lineTo(408, 252); x.closePath(); x.fill(); eck(x, 226, 300, 60, 100, '#8a5a34', 6); eck(x, 160, 276, 46, 46, '#9fd8ff', 6); eck(x, 306, 276, 46, 46, '#9fd8ff', 6); },
};

registriereEffekt({
  name: 'gedankenbild', aliase: ['denkblase', 'wunschblase', 'thought_bubble'],
  beschreibung: 'Denkblase aus weißen Würfelwolken über einer Figur mit einem einfachen Bild darin – zeigt ohne Worte, was jemand sich wünscht oder woran er denkt; ploppt auf und verschwindet bei „bis“.',
  standard_dauer: 2, nachlauf: 0.3,
  parameter: {
    bild: { typ: 'wahl', werte: Object.keys(BILDER), standard: 'herz', beschreibung: 'was in der Blase zu sehen ist' },
    groesse: { typ: 'zahl', min: 0.1, max: 40, standard: 1, beschreibung: 'Breite der Blase (m)' },
    versatz: { typ: 'liste', element: { typ: 'zahl', min: -3, max: 3 }, beschreibung: 'Verschiebung im Bild [rechts, hoch] in Blasenbreiten (Standard [0.45, 0.5])' },
    min_bild: { typ: 'zahl', min: 0, max: 0.9, standard: 0.3, beschreibung: 'mindestens so viel der Bildbreite' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx;
    const objekt = new THREE.Group();
    const c = document.createElement('canvas'); c.width = c.height = G; const x = c.getContext('2d');
    // Blase: abgerundete Quadrate ringsum (eckige Wolke) mit weichem Schatten, dann das Bild
    const wolke = (f, r) => { farbe(x, f); for (const [a, b, s] of [[256, 256, 330], [130, 200, 170], [382, 200, 170], [150, 330, 170], [362, 330, 170], [256, 130, 190], [256, 390, 180]]) { x.beginPath(); x.roundRect(a - s / 2 - r, b - s / 2 - r, s + 2 * r, s + 2 * r, 54); x.fill(); } };
    wolke('rgba(70,84,130,0.55)', 9); wolke('#ffffff', 0);
    x.save(); x.translate(256, 262); x.scale(0.84, 0.84); x.translate(-256, -256); BILDER[o.bild](x); x.restore();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    const mk = (map) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, depthTest: false, fog: false, toneMapped: false, color: new THREE.Color(0.80, 0.82, 0.86) })); s.renderOrder = 29; s.userData.keine_verdeckung = true; objekt.add(s); return s; };
    const blase = mk(t);
    const p = document.createElement('canvas'); p.width = p.height = 64; const px = p.getContext('2d'); px.fillStyle = 'rgba(70,84,130,0.55)'; px.beginPath(); px.roundRect(2, 2, 60, 60, 18); px.fill(); px.fillStyle = '#ffffff'; px.beginPath(); px.roundRect(6, 6, 52, 52, 15); px.fill();
    const pt = new THREE.CanvasTexture(p); pt.colorSpace = THREE.SRGBColorSpace;
    const punkte = [0.2, 0.55].map((k) => ({ s: mk(pt), k }));
    const R = new THREE.Vector3(), U = new THREE.Vector3(), V = new THREE.Vector3(), W = new THREE.Vector3(), pos = new THREE.Vector3(), q0 = new THREE.Quaternion();
    const [vx, vy] = o.versatz || [0.45, 0.5];
    return {
      objekt,
      update(l, info) {
        const D = info.dauer, k = feder(klemm(l), 0.3, 1.9) * (1 - glatt((l - D) / 0.25)), kam = info.kamera;
        objekt.visible = l >= 0 && k > 0.004; if (!objekt.visible) return;
        kam.updateMatrixWorld(); objekt.updateWorldMatrix(true, false); objekt.getWorldPosition(pos); objekt.getWorldQuaternion(q0).invert();
        const tief = Math.max(0.1, V.copy(pos).sub(kam.position).dot(U.set(0, 0, -1).applyQuaternion(kam.quaternion)));
        const bildBreite = 2 * tief * Math.tan((kam.fov * Math.PI) / 360) * kam.aspect;
        const b = Math.max(o.groesse, o.min_bild * bildBreite);
        R.set(1, 0, 0).applyQuaternion(kam.quaternion).applyQuaternion(q0); U.set(0, 1, 0).applyQuaternion(kam.quaternion).applyQuaternion(q0);
        const schwebt = 0.02 * Math.sin(l * 2.4);
        // Blase ins Bild schieben (oben Platz lassen, nie angeschnitten); die Punkte führen von ihr zum Kopf
        const H = bildBreite / kam.aspect; V.copy(pos).sub(kam.position); W.set(1, 0, 0).applyQuaternion(kam.quaternion); const cx = V.dot(W); W.set(0, 1, 0).applyQuaternion(kam.quaternion); const cy = V.dot(W);
        const bx = klemm(cx + vx * b, -bildBreite / 2 + b * 0.54, bildBreite / 2 - b * 0.54) - cx, by = klemm(cy + vy * b, -H / 2 + b * 0.54, H * 0.46 - b * 0.54) - cy;
        blase.position.copy(R).multiplyScalar(bx).addScaledVector(U, by + schwebt * b); blase.scale.setScalar(b * k);
        for (const q of punkte) { q.s.position.copy(R).multiplyScalar(bx * q.k * 0.55).addScaledVector(U, by * q.k * 0.42 - 0.02 * b); q.s.visible = by > 0.3 * b; q.s.scale.setScalar(b * (0.06 + 0.07 * q.k) * glatt((l - q.k * 0.12) / 0.12) * (1 - glatt((l - D) / 0.2))); }
      },
    };
  },
});
