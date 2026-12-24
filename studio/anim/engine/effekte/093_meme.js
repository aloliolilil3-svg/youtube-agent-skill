// Effekt „meme“ (Serien 093/094, überall nutzbar): lustige Einblendungen wie im Spiel oder Internet – eigene Zeichnungen, fest
// im Bild (bild_x/bild_y), vor allem anderen, ploppen auf und verschwinden wieder. Stile:
//   label    – fette weiße Schrift mit schwarzem Rand („YOU HAD ONE JOB“), optional Pfeil und kleine zweite Zeile
//   erfolg   – „ACHIEVEMENT UNLOCKED“-Leiste mit Pokal        fenster – altes Computer-Fenster mit Knöpfen
//   zaehler  – „AURA +1000“, zählt hoch (grün) oder runter (rot)   balken – Ladebalken („LOADING… 500 YEARS“)
//   system   – dunkle Neon-Tafel wie eine System-Meldung („ABILITY UNLOCKED“), Rahmenfarbe = balkenfarbe
//   tasten   – Tastatur-Tasten („Ctrl+C“)     chat – „WUKONG left the server“     quest – Pergament mit „!“
// Rein zeitabhängig; die Leinwand wird nur neu gemalt, wenn sich die Zahl/der Balken ändert.
import { registriereEffekt } from '../registry.js';

const F = '"Lilita One", "Fredoka", sans-serif';
const klemm = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const ZAHL = (z) => `${z < 0 ? '−' : ''}${String(Math.abs(Math.round(z))).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
function passend(x, text, max, px, gewicht = '400') { let s = px; do { x.font = `${gewicht} ${s}px ${F}`; s -= 4; } while (x.measureText(text).width > max && s > 18); return s + 4; }
function umriss(x, text, X, Y, fuell, dick = 18, rand = '#101014') { x.lineJoin = 'round'; x.lineWidth = dick; x.strokeStyle = rand; x.strokeText(text, X, Y); x.fillStyle = fuell; x.fillText(text, X, Y); }
const kasten = (x, a, b, w, h, r, f, rand, d) => { x.beginPath(); x.roundRect(a, b, w, h, r); if (f) { x.fillStyle = f; x.fill(); } if (rand) { x.lineWidth = d; x.strokeStyle = rand; x.stroke(); } };

// Höhe der Leinwand je Stil (Breite immer 1024)
const HOEHE = { label: 250, erfolg: 230, fenster: 470, zaehler: 250, balken: 230, tasten: 260, chat: 130, quest: 250, system: 330 };
const MALE = {
  label(x, b, h, o) {
    x.textAlign = 'center'; x.textBaseline = 'middle';
    const zwei = !!o.text2, pf = o.pfeil !== 'kein';
    let y = zwei ? h * 0.36 : h * 0.5; let max = b - 60 - (pf && (o.pfeil === 'links' || o.pfeil === 'rechts') ? 170 : 0);
    const X = b / 2 + (o.pfeil === 'links' ? 80 : o.pfeil === 'rechts' ? -80 : 0);
    passend(x, o.text, max, 132); umriss(x, o.text, X, y, o.farbe, 26);
    if (zwei) { passend(x, o.text2, max, 70); umriss(x, o.text2, X, h * 0.8, '#ffe04a', 18); }
    if (pf) { x.save(); const w = { unten: [b / 2, h - 34, Math.PI / 2], oben: [b / 2, 34, -Math.PI / 2], links: [82, h / 2, Math.PI], rechts: [b - 82, h / 2, 0] }[o.pfeil]; x.translate(w[0], w[1]); x.rotate(w[2]); x.beginPath(); x.moveTo(62, 0); x.lineTo(0, -52); x.lineTo(0, -22); x.lineTo(-58, -22); x.lineTo(-58, 22); x.lineTo(0, 22); x.lineTo(0, 52); x.closePath(); x.lineJoin = 'round'; x.lineWidth = 16; x.strokeStyle = '#101014'; x.stroke(); x.fillStyle = '#ff3b30'; x.fill(); x.restore(); }
  },
  erfolg(x, b, h, o) {
    kasten(x, 14, 14, b - 28, h - 28, 96, 'rgba(24,26,34,0.94)', '#ffc93c', 10);
    x.beginPath(); x.arc(122, h / 2, 76, 0, 7); x.fillStyle = '#ffc93c'; x.fill();
    x.fillStyle = '#7a4a00'; x.strokeStyle = '#7a4a00'; x.lineWidth = 11; x.lineCap = 'round';
    x.beginPath(); x.moveTo(90, h / 2 - 42); x.lineTo(154, h / 2 - 42); x.quadraticCurveTo(152, h / 2 + 14, 122, h / 2 + 18); x.quadraticCurveTo(92, h / 2 + 14, 90, h / 2 - 42); x.fill();
    x.beginPath(); x.arc(86, h / 2 - 22, 17, 1.6, 4.7); x.stroke(); x.beginPath(); x.arc(158, h / 2 - 22, 17, 4.7, 1.6); x.stroke();
    x.fillRect(115, h / 2 + 14, 14, 20); x.fillRect(94, h / 2 + 32, 56, 13);
    x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = '#c9ced9'; passend(x, o.text2 || 'ACHIEVEMENT UNLOCKED', b - 290, 50); x.fillText(o.text2 || 'ACHIEVEMENT UNLOCKED', 226, h * 0.33);
    x.fillStyle = o.farbe; passend(x, o.text, b - 290, 88); x.fillText(o.text, 226, h * 0.65);
  },
  fenster(x, b, h, o) {
    const N = o.nacht, FL = N ? '#23212e' : '#d6d3ce', TX = N ? '#e8e4f4' : '#1b1b1b', KN = N ? '#3a3750' : '#e6e3de';
    x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(24, 26, b - 32, h - 32);
    x.fillStyle = FL; x.fillRect(8, 8, b - 32, h - 32); x.lineWidth = 6; x.strokeStyle = N ? '#6a6488' : '#ffffff'; x.beginPath(); x.moveTo(11, h - 26); x.lineTo(11, 11); x.lineTo(b - 27, 11); x.stroke(); x.strokeStyle = '#6e6b66'; x.beginPath(); x.moveTo(b - 27, 11); x.lineTo(b - 27, h - 27); x.lineTo(11, h - 27); x.stroke();
    const g = x.createLinearGradient(0, 0, b, 0); g.addColorStop(0, N ? '#4a0f1c' : '#0a2a8a'); g.addColorStop(1, N ? '#9a2436' : '#3f8ae0'); x.fillStyle = g; x.fillRect(20, 20, b - 56, 76);
    x.textBaseline = 'middle'; x.textAlign = 'left'; x.fillStyle = '#ffffff'; passend(x, o.text2 || 'Heaven OS', b - 240, 48); x.fillText(o.text2 || 'Heaven OS', 40, 60);
    x.fillStyle = FL; x.fillRect(b - 108, 30, 60, 56); x.strokeStyle = TX; x.lineWidth = 8; x.beginPath(); x.moveTo(b - 94, 44); x.lineTo(b - 62, 72); x.moveTo(b - 62, 44); x.lineTo(b - 94, 72); x.stroke();
    x.fillStyle = '#ffcc33'; x.strokeStyle = '#1b1b1b'; x.lineWidth = 7; x.beginPath(); x.moveTo(110, 142); x.lineTo(178, 262); x.lineTo(42, 262); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#1b1b1b'; x.textAlign = 'center'; x.font = `400 86px ${F}`; x.fillText('!', 110, 216);
    x.textAlign = 'left'; x.fillStyle = TX; const z = o.text.split('|'); z.forEach((t, i) => { passend(x, t, b - 260, 66); x.fillText(t, 208, (z.length > 1 ? 162 : 204) + i * 78); });
    const kn = (o.knoepfe || 'OK').split('|'), kb = kn.length > 1 ? 270 : 320, ab = 40, s0 = (b - 16 - (kn.length * kb + (kn.length - 1) * ab)) / 2;
    kn.forEach((t, i) => { const X = s0 + i * (kb + ab), Y = h - 158; x.fillStyle = KN; x.fillRect(X, Y, kb, 96); x.lineWidth = 6; x.strokeStyle = TX; x.strokeRect(X, Y, kb, 96); x.fillStyle = TX; x.textAlign = 'center'; passend(x, t, kb - 30, 58); x.fillText(t, X + kb / 2, Y + 50); });
  },
  zaehler(x, b, h, o, wert) {
    const rauf = o.ende >= o.start, f = rauf ? '#5dff7a' : '#ff4b45';
    x.textAlign = 'center'; x.textBaseline = 'middle'; const t = `${o.text} ${o.vorzeichen && wert > 0 ? '+' : ''}${ZAHL(wert)}`;
    passend(x, t, b - 190, 138); const w = x.measureText(t).width; umriss(x, t, b / 2 - 50, h / 2, f, 26);
    x.save(); x.translate(b / 2 - 50 + w / 2 + 78, h / 2); if (!rauf) x.rotate(Math.PI); x.beginPath(); x.moveTo(0, -56); x.lineTo(48, 4); x.lineTo(20, 4); x.lineTo(20, 52); x.lineTo(-20, 52); x.lineTo(-20, 4); x.lineTo(-48, 4); x.closePath(); x.lineJoin = 'round'; x.lineWidth = 18; x.strokeStyle = '#101014'; x.stroke(); x.fillStyle = f; x.fill(); x.restore();
  },
  balken(x, b, h, o, wert) {
    x.textAlign = 'center'; x.textBaseline = 'middle'; passend(x, o.text, b - 80, 82); umriss(x, o.text, b / 2, 62, o.farbe, 20);
    kasten(x, 40, 122, b - 80, 84, 42, 'rgba(16,16,20,0.92)', '#ffffff', 8);
    const w = (b - 108) * klemm(wert / 100); if (w > 60) kasten(x, 54, 136, w, 56, 28, rgb(o.balkenfarbe)); x.font = `400 50px ${F}`; umriss(x, o.text2 || `${Math.round(wert)} %`, b / 2, 166, '#ffffff', 12);
  },
  tasten(x, b, h, o) {
    const T = o.text.split('+'), kb = Math.min(330, (b - 60 - (T.length - 1) * 80) / T.length), s0 = (b - (T.length * kb + (T.length - 1) * 80)) / 2;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    T.forEach((t, i) => { const X = s0 + i * (kb + 80); kasten(x, X, 34, kb, 206, 38, '#8d93a0'); kasten(x, X, 20, kb, 190, 38, '#f4f5f8', '#4a4f5c', 8); x.fillStyle = '#23262e'; passend(x, t, kb - 50, 104); x.fillText(t, X + kb / 2, 118); if (i) { x.font = `400 100px ${F}`; umriss(x, '+', X - 40, 118, '#ffffff', 18); } });
  },
  chat(x, b, h, o) { kasten(x, 10, 10, b - 20, h - 20, 18, 'rgba(12,14,22,0.82)'); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = o.farbe === '#ffffff' ? '#ffe04a' : o.farbe; passend(x, o.text, b - 80, 66); x.fillText(o.text, 40, h / 2 + 2); },
  system(x, b, h, o) {
    const f = o.balkenfarbe === '#5dff7a' ? '#5ff0ff' : o.balkenfarbe, e = 46, weg = (r) => { x.beginPath(); x.moveTo(r + e, r); x.lineTo(b - r, r); x.lineTo(b - r, h - r - e); x.lineTo(b - r - e, h - r); x.lineTo(r, h - r); x.lineTo(r, r + e); x.closePath(); };
    weg(16); x.fillStyle = 'rgba(10,8,34,0.9)'; x.fill(); x.lineWidth = 9; x.strokeStyle = f; x.stroke(); weg(34); x.lineWidth = 2.5; x.globalAlpha = 0.6; x.stroke(); x.globalAlpha = 0.09; x.fillStyle = f; for (let y = 44; y < h - 40; y += 12) x.fillRect(40, y, b - 80, 4); x.globalAlpha = 1;
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = f; passend(x, o.text2 || 'SYSTEM', b - 330, 54); const w = x.measureText(o.text2 || 'SYSTEM').width; x.fillText(o.text2 || 'SYSTEM', b / 2, 84); for (const s of [-1, 1]) { x.save(); x.translate(b / 2 + s * (w / 2 + 46), 84); x.rotate(Math.PI / 4); x.fillRect(-11, -11, 22, 22); x.restore(); }
    const z = o.text.split('|'); x.fillStyle = o.farbe; passend(x, z[0], b - 130, z.length > 1 ? 112 : 130); x.fillText(z[0], b / 2, z.length > 1 ? h * 0.52 : h * 0.6); if (z.length > 1) { x.fillStyle = '#cfd6ff'; passend(x, z[1], b - 130, 58); x.fillText(z[1], b / 2, h * 0.78); }
  },
  quest(x, b, h, o) {
    kasten(x, 20, 20, b - 40, h - 40, 26, '#f3dfb0', '#8a5a24', 12); x.beginPath(); x.arc(118, h / 2, 62, 0, 7); x.fillStyle = '#ffce3a'; x.fill(); x.lineWidth = 9; x.strokeStyle = '#8a5a24'; x.stroke();
    x.fillStyle = '#5a3410'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `400 100px ${F}`; x.fillText('!', 118, h / 2 + 4); x.textAlign = 'left';
    const zwei = !!o.text2; passend(x, o.text, b - 270, 84); x.fillText(o.text, 208, zwei ? h * 0.37 : h * 0.5); if (zwei) { x.fillStyle = '#8a5a24'; passend(x, o.text2, b - 270, 54); x.fillText(o.text2, 208, h * 0.69); }
  },
};
const rgb = (f) => f || '#5dff7a';
registriereEffekt({
  name: 'meme', aliase: ['einblendung', 'hud', 'pop_up'],
  beschreibung: 'Lustige Einblendung wie in Spielen/im Internet, fest im Bild und immer lesbar: „stil“ label (fette Schrift, optional Pfeil), erfolg (ACHIEVEMENT UNLOCKED), fenster (altes Computer-Fenster), zaehler (AURA +1000), balken (LOADING…), tasten (Ctrl+C), chat (… left the server), quest (SIDE QUEST), system (dunkle Neon-Tafel „ABILITY UNLOCKED“, „|“ = zweite Zeile, balkenfarbe = Rahmen) – ploppt auf und verschwindet mit „bis“.',
  standard_dauer: 1.6, welt: true, nachlauf: 0.2,
  parameter: {
    stil: { typ: 'wahl', werte: Object.keys(HOEHE), standard: 'label', beschreibung: 'Aussehen (siehe Beschreibung)' },
    text: { typ: 'text', max_laenge: 60, pflicht: true, beschreibung: 'Text (Englisch, GROSS wirkt am besten; bei „fenster“ trennt | zwei Zeilen, bei „tasten“ trennt + die Tasten)' },
    text2: { typ: 'text', max_laenge: 50, beschreibung: 'zweite Zeile bzw. Fenstertitel / Zeile über dem Erfolg' },
    nacht: { typ: 'bool', standard: false, beschreibung: 'nur „fenster“: dunkles Fenster (für Nacht- und Gruselszenen, überstrahlt nicht)' },
    knoepfe: { typ: 'text', max_laenge: 24, beschreibung: 'nur „fenster“: Knöpfe, getrennt mit | (z. B. "YES|YES")' },
    bild_x: { typ: 'zahl', min: 0, max: 1, standard: 0.5, beschreibung: 'Mitte im Bild, 0 = links, 1 = rechts' },
    bild_y: { typ: 'zahl', min: 0, max: 1, standard: 0.17, beschreibung: 'Mitte im Bild, 0 = oben, 1 = unten (Untertitel liegen bei 0.54–0.63, ab 0.8 verdeckt YouTube)' },
    breite: { typ: 'zahl', min: 0.15, max: 0.98, standard: 0.78, beschreibung: 'Breite als Anteil der Bildbreite' },
    start: { typ: 'zahl', standard: 0, beschreibung: '„zaehler“/„balken“: Anfangswert' },
    ende: { typ: 'zahl', standard: 100, beschreibung: '„zaehler“/„balken“: Endwert (Balken 0–100)' },
    zaehlzeit: { typ: 'zahl', min: 0, max: 20, standard: 0.7, beschreibung: 'Sekunden, in denen gezählt wird' },
    vorzeichen: { typ: 'bool', standard: true, beschreibung: '„zaehler“: + vor positiven Zahlen' },
    farbe: { typ: 'farbe', standard: '#ffffff', beschreibung: 'Schriftfarbe' },
    balkenfarbe: { typ: 'farbe', standard: '#5dff7a', beschreibung: 'Farbe des Ladebalkens' },
    pfeil: { typ: 'wahl', werte: ['kein', 'unten', 'oben', 'links', 'rechts'], standard: 'kein', beschreibung: 'nur „label“: roter Pfeil' },
    schraeg: { typ: 'zahl', min: -30, max: 30, standard: 0, beschreibung: 'Drehung (Grad)' },
    einblenden: { typ: 'bool', standard: true, beschreibung: 'ploppt auf (false = sofort da, z. B. nach einem Schnitt)' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx, CB = 1024, CH = HOEHE[o.stil];
    const c = document.createElement('canvas'); c.width = CB; c.height = CH; const x = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false }); mat.color.setScalar(1.18);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, CH / CB), mat); m.renderOrder = 9000; m.frustumCulled = false; m.userData.keine_verdeckung = true;
    const g = new THREE.Group(); g.add(m); let gemalt = null;
    const inv = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), z = new THREE.Quaternion(), achse = new THREE.Vector3(0, 0, 1);
    return {
      objekt: g,
      update(l, info) {
        const kam = info.kamera, D = info.dauer; kam.updateMatrixWorld();
        const u = o.zaehlzeit > 0 ? klemm(l / Math.min(o.zaehlzeit, Math.max(0.05, D))) : 1, wert = o.start + (o.ende - o.start) * (1 - Math.pow(1 - u, 2));
        const schritt = Math.abs(o.ende - o.start) > 400 ? 7 : 1, lo = Math.min(o.start, o.ende), hi = Math.max(o.start, o.ende);
        const w = o.stil === 'zaehler' ? (u < 1 ? Math.min(hi, Math.max(lo, Math.round(wert / schritt) * schritt)) : o.ende) : o.stil === 'balken' ? Math.round(wert) : 0;
        if (gemalt !== w) { x.clearRect(0, 0, CB, CH); MALE[o.stil](x, CB, CH, o, w); tex.needsUpdate = true; gemalt = w; }
        const d = 1, H = 2 * d * Math.tan((kam.fov * Math.PI) / 360), B = H * (kam.aspect || 9 / 16);
        v.set((o.bild_x - 0.5) * B, (0.5 - o.bild_y) * H, -d).applyMatrix4(kam.matrixWorld);
        g.updateWorldMatrix(true, false); inv.copy(g.matrixWorld).invert(); m.position.copy(v).applyMatrix4(inv);
        g.getWorldQuaternion(q).invert(); m.quaternion.copy(q).multiply(kam.quaternion).multiply(z.setFromAxisAngle(achse, (o.schraeg * Math.PI) / 180 + 0.012 * Math.sin(l * 5)));
        const ein = l < 0 ? 0 : o.einblenden === false ? 1 : 1 - Math.exp(-l / 0.05) * Math.cos(l * 22), aus = 1 - klemm((l - D) / 0.16);
        m.scale.setScalar(Math.max(1e-4, o.breite * B * ein * (0.85 + 0.15 * aus))); mat.opacity = aus; m.visible = aus > 0.01 && ein > 0.001;
      },
    };
  },
});
