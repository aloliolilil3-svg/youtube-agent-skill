// Gesichter, Teil 2: zusätzliche Gesichts-Zeichen (Wutader, Tränentropfen, Glitzeraugen,
// Schattenstriche, Verlegenheits-Striche, Schweißperlen, Augenringe), weitere Ausdrücke und
// eine Gesichtsfläche für eigene Körper (Tiere, Möbel-Haustiere).
//
// Die Zusatz-Zeichen sind normale Gesichtsparameter (Zahlen 0..1) – sie werden beim
// Ausdruckswechsel wie alle anderen weich überblendet. Gezeichnet werden sie vom Accessoire
// „gesichts_extras“, das kleidung.js jedem Menschen automatisch gibt (Tiere/Möbel binden es
// über gesichtsEbene() selbst ein).

import { registriereAusdruck, registriereAccessoire } from '../registry.js';
import { GESICHT_STANDARD, zeichneGesicht, quantisiereGesicht, gesichtsSchluessel } from '../gesicht.js';

// ---------------------------------------------------------------- neue Gesichtsparameter
export const ZUSATZ_PARAMETER = {
  ader: 'Wutader auf der Stirn (0..1)',
  tropfen: 'je ein Tränentropfen im Augenwinkel (0..1)',
  glitzer: 'Glitzer in den Augen – gerührt, begeistert, unschuldig (0..1)',
  schatten: 'blaue Schattenstriche über der Stirn – Entsetzen, Grusel (0..1)',
  roetung: 'Verlegenheits-Striche auf den Wangen (0..1)',
  schweiss2: 'zusätzliche Schweißperlen um den Kopf (0..1)',
  augenringe: 'Augenringe – müde, erschöpft (0..1)',
};
for (const k of Object.keys(ZUSATZ_PARAMETER)) if (!(k in GESICHT_STANDARD)) GESICHT_STANDARD[k] = 0;

const AUGE_X = 92, AUGE_Y = 236;

/** Hauptform der Augen (bei Überblendungen die stärkere). */
function augenForm(P) { return P.augen_b && (P.augen_k || 0) > 0.5 ? P.augen_b : P.augen; }

function tropfenPfad(x, cx, cy, r) {
  x.beginPath();
  x.moveTo(cx, cy - r * 1.9);
  x.bezierCurveTo(cx + r * 0.35, cy - r * 1.1, cx + r, cy - r * 0.55, cx + r, cy);
  x.arc(cx, cy, r, 0, Math.PI);
  x.bezierCurveTo(cx - r, cy - r * 0.55, cx - r * 0.35, cy - r * 1.1, cx, cy - r * 1.9);
  x.closePath();
}

function stern4(x, cx, cy, r) {
  x.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    const rr = i % 2 ? r * 0.28 : r;
    const px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr;
    if (i) x.lineTo(px, py); else x.moveTo(px, py);
  }
  x.closePath();
}

/** Zeichnet die Zusatz-Zeichen in den 512×512-Gesichts-Canvas (nach Augen, Mund, Schweiß). */
export function zeichneZusatz(x, P) {
  x.save();
  x.lineCap = 'round'; x.lineJoin = 'round';
  // Augenringe (unter den Augen)
  if (P.augenringe > 0.01) {
    x.strokeStyle = `rgba(110,80,140,${0.55 * P.augenringe})`; x.lineWidth = 8;
    for (const s of [-1, 1]) { x.beginPath(); x.arc(256 + s * AUGE_X, AUGE_Y + 8, 36, 0.35, Math.PI - 0.35); x.stroke(); }
  }
  // Schattenstriche über der Stirn
  if (P.schatten > 0.01) {
    for (let i = 0; i < 7; i++) {
      const px = 120 + i * 45;
      const g = x.createLinearGradient(0, 40, 0, 190);
      g.addColorStop(0, `rgba(60,55,150,${0.75 * P.schatten})`);
      g.addColorStop(1, 'rgba(60,55,150,0)');
      x.strokeStyle = g; x.lineWidth = 11;
      x.beginPath(); x.moveTo(px, 40); x.lineTo(px, 150 + (i % 2) * 30); x.stroke();
    }
  }
  // Verlegenheits-Striche auf den Wangen
  if (P.roetung > 0.01) {
    x.strokeStyle = `rgba(225,60,80,${0.85 * P.roetung})`; x.lineWidth = 8;
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
      const cx = 256 + s * 150 + (i - 1) * 22;
      x.beginPath(); x.moveTo(cx + 9, 300); x.lineTo(cx - 9, 336); x.stroke();
    }
  }
  // Glitzer in den Augen (nur bei offenen Augen)
  if (P.glitzer > 0.01 && ['oval', 'kreis'].includes(augenForm(P)) && P.auge_offen > 0.3) {
    x.fillStyle = `rgba(255,255,255,${0.95 * P.glitzer})`;
    for (const s of [-1, 1]) {
      const cx = 256 + s * AUGE_X + P.blick_x * 13 + 36 * (P.seitenblick || 0), cy = AUGE_Y - P.blick_y * 11;
      stern4(x, cx + 12 * P.auge_groesse, cy - 6 * P.auge_groesse, 15 * P.auge_groesse); x.fill();
      x.beginPath(); x.arc(cx - 10 * P.auge_groesse, cy + 14 * P.auge_groesse, 5 * P.auge_groesse, 0, 7); x.fill();
    }
  }
  // Tränentropfen im Augenwinkel
  if (P.tropfen > 0.01) {
    for (const s of [-1, 1]) {
      const cx = 256 + s * (AUGE_X + 30), cy = AUGE_Y + 40;
      x.fillStyle = `rgba(140,205,255,${0.95 * P.tropfen})`; x.strokeStyle = `rgba(50,120,200,${0.9 * P.tropfen})`; x.lineWidth = 4;
      tropfenPfad(x, cx, cy, 12 + 4 * P.tropfen); x.fill(); x.stroke();
      x.fillStyle = `rgba(255,255,255,${0.85 * P.tropfen})`; x.beginPath(); x.arc(cx - 4, cy - 2, 4, 0, 7); x.fill();
    }
  }
  // zusätzliche Schweißperlen
  if (P.schweiss2 > 0.01) {
    x.fillStyle = `rgba(140,200,255,${0.95 * P.schweiss2})`; x.strokeStyle = `rgba(60,120,200,${P.schweiss2})`; x.lineWidth = 4;
    for (const [cx, cy, r] of [[78, 120, 13], [58, 190, 9], [462, 230, 11]]) { tropfenPfad(x, cx, cy, r); x.fill(); x.stroke(); }
  }
  // Wutader (Kreuz aus vier Bögen, Stirn rechts im Bild)
  if (P.ader > 0.01) {
    const cx = 392, cy = 104, a = P.ader;
    x.strokeStyle = `rgba(120,0,10,${0.9 * a})`; x.lineWidth = 19;
    const boegen = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    const bogen = (dx, dy) => { x.beginPath(); x.moveTo(cx + dx * 8, cy + dy * 40); x.quadraticCurveTo(cx + dx * 12, cy + dy * 12, cx + dx * 40, cy + dy * 8); x.stroke(); };
    for (const [dx, dy] of boegen) bogen(dx, dy);
    x.strokeStyle = `rgba(240,40,45,${a})`; x.lineWidth = 11;
    for (const [dx, dy] of boegen) bogen(dx, dy);
  }
  x.restore();
}

registriereAccessoire({
  name: 'gesichts_extras', ort: 'gesicht',
  beschreibung: 'Bekommt jede Figur automatisch (nicht eintragen): zeichnet Wutader, Tränentropfen, Glitzeraugen, Schattenstriche, Verlegenheits-Striche, Schweißperlen und Augenringe, wenn ein Ausdruck sie verlangt.',
  zeichne: (x, P) => zeichneZusatz(x, P),
});

// ---------------------------------------------------------------- Gesichtsfläche für eigene Körper
/**
 * Gesichtsfläche wie beim Menschen (512×512-Canvas, nur neu gezeichnet, wenn sich der
 * gerundete Parametersatz ändert – deterministisch). Nur im Browser aufrufen.
 * o: { breite, hoehe, augenfarbe, braue, zusatz: [fn(ctx2d, P)], ohne_mund (Schnabel: Mund wird
 *      ausgespart), ausschnitt: [u0, v0, u1, v1] (Teil des Canvas, 0..1 von oben links) }
 * Liefert { mesh, canvas, textur, setze(P0, t) → P (gerundet), flaeche(breite, hoehe, ausschnitt) → weitere Ebene mit derselben Textur }.
 */
export function gesichtsEbene(THREE, o) {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const x = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const flaeche = (b, h, aus) => {
    const g = new THREE.PlaneGeometry(b, h);
    if (aus) {
      const [u0, v0, u1, v1] = aus;
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) {
        const u = uv.getX(i), v = uv.getY(i);
        uv.setXY(i, u0 + (u1 - u0) * u, 1 - (v1 - (v1 - v0) * v));
      }
      uv.needsUpdate = true;
    }
    const m = new THREE.Mesh(g, mat);
    m.renderOrder = 2; m.receiveShadow = true; m.castShadow = false;
    m.userData.keine_verdeckung = true;
    return m;
  };
  const mesh = flaeche(o.breite, o.hoehe, o.ausschnitt);
  const zusatz = [...(o.zusatz || []), zeichneZusatz];
  let letzter = '';
  return {
    mesh, canvas: c, textur: tex, flaeche,
    setze(P0, t) {
      const P = quantisiereGesicht(P0);
      const phase = P.traenen > 0.01 ? Math.floor(t * 30) : 0;
      const key = gesichtsSchluessel(P, phase);
      if (key !== letzter) {
        zeichneGesicht(x, P, { augenfarbe: o.augenfarbe || '#2b1d14', braue_farbe: o.braue || '#3a2a20', zusatz, t: phase / 30 });
        if (o.ohne_mund) {
          // Mund aussparen (Schnabel übernimmt ihn) – Tränen an den Seiten bleiben
          x.save(); x.globalCompositeOperation = 'destination-out';
          x.beginPath(); x.ellipse(256 + (P.mund_schief || 0) * 22, 372, Math.min(92, 48 + 40 * (P.mund_breite || 1)), 98, 0, 0, 7); x.fill();
          x.restore();
        }
        tex.needsUpdate = true;
        letzter = key;
      }
      return P;
    },
  };
}

// ---------------------------------------------------------------- weitere Ausdrücke
function ausdruck(name, beschreibung, werte, aliase) { registriereAusdruck({ name, beschreibung, werte, aliase }); }

ausdruck('sternchenaugen', 'Sternchenaugen mit offenem Staunemund – „Wahnsinn, will ich haben!“.', { augen: 'stern', auge_groesse: 1.3, braue_hoehe: 0.8, mund_form: 'o', mund_offen: 0.65, wangen: 0.55 }, ['starry_eyed', 'sterne_augen']);
ausdruck('jubel', 'Überglücklich: Augen ^^, Mund ganz weit auf, knallrote Wangen.', { augen: 'bogen', braue_hoehe: 0.6, mund_kurve: 1, mund_offen: 1, mund_breite: 1.3, wangen: 0.85 }, ['overjoyed', 'uebergluecklich']);
ausdruck('kichern', 'Kichert verschmitzt: Augen ^^, kleiner offener Mund, rote Wangen.', { augen: 'bogen', braue_winkel: 0.35, braue_hoehe: 0.3, mund_kurve: 0.85, mund_offen: 0.3, mund_breite: 0.65, wangen: 0.75 }, ['giggle']);
ausdruck('traenen_lachen', 'Lacht Tränen: zugekniffene Augen, Riesenlachen, Tränentropfen.', { augen: 'kneifen', braue_winkel: 0.3, braue_hoehe: 0.45, mund_kurve: 1, mund_offen: 0.95, mund_breite: 1.25, tropfen: 1, wangen: 0.8 }, ['laugh_cry', 'traenen_lachend']);
ausdruck('erleichtert', 'Erleichtert: Augen zu, kleines Lächeln, Schweißtropfen („Puh!“).', { augen: 'zu', braue_winkel: 0.55, braue_hoehe: 0.25, mund_kurve: 0.55, mund_offen: 0.12, mund_breite: 0.85, schweiss: 0.9, wangen: 0.3 }, ['relieved', 'puh']);
ausdruck('panik', 'Panik: Kulleraugen, Mund weit auf, Schweiß, Schattenstriche, „!“.', { augen: 'kreis', auge_groesse: 1.3, pupille: 0.3, braue_winkel: 1, braue_hoehe: 1, mund_kurve: -0.7, mund_offen: 1, mund_breite: 1.25, schweiss: 1, schweiss2: 1, schatten: 0.6, farbe_ton: '#c9dcff', farbe_ton_staerke: 0.3, wangen: 0, symbol: 'ausrufezeichen' }, ['panic']);
ausdruck('entsetzt', 'Entsetzt: starre Kulleraugen, blasses Gesicht, Schattenstriche.', { augen: 'kreis', auge_groesse: 1.2, pupille: 0.28, braue_winkel: 0.9, braue_hoehe: 0.8, mund_form: 'welle', mund_offen: 0.2, mund_breite: 1.1, schatten: 1, farbe_ton: '#b7c4ff', farbe_ton_staerke: 0.35, schweiss: 0.8, wangen: 0 }, ['horrified', 'grusel']);
ausdruck('lecker', 'Lecker: Augen ^^, Zunge leckt die Lippen, rote Wangen.', { augen: 'bogen', braue_hoehe: 0.45, mund_form: 'zunge', mund_kurve: 0.95, mund_schief: 0.45, mund_breite: 1.05, wangen: 0.65 }, ['yummy', 'hungrig']);
ausdruck('fies', 'Fieses Grinsen: Augen schmal, Brauen tief, breites Zähnegrinsen (hat einen Plan).', { auge_offen: 0.55, blick_x: 0.35, braue_winkel: -0.9, braue_hoehe: -0.3, braue_dicke: 1.25, mund_kurve: 1, mund_offen: 0.42, mund_breite: 1.3, mund_schief: 0.35, wangen: 0 }, ['evil', 'scheming', 'plan']);
ausdruck('gelangweilt', 'Gelangweilt: Augen halb zu, Blick zur Seite, schiefer Mund.', { auge_offen: 0.42, blick_x: -0.55, blick_y: 0.15, braue_hoehe: -0.25, mund_kurve: -0.15, mund_breite: 0.62, mund_schief: -0.35, wangen: 0.05, augenringe: 0.4 }, ['bored']);
ausdruck('skeptisch', 'Skeptisch: eine Braue hoch, Augen schmal, schiefer Mund („Ja, klar …“).', { auge_offen: 0.6, blick_x: 0.4, braue_schief: 1, braue_winkel: -0.4, braue_dicke: 1.35, mund_kurve: -0.3, mund_breite: 0.72, mund_schief: 0.75, wangen: 0.05 }, ['skeptical', 'misstrauisch']);
ausdruck('peinlich', 'Peinlich berührt: Blick weg, Wellenmund, knallrote Wangen mit Strichen, Schweiß.', { braue_winkel: 0.85, braue_hoehe: 0.3, blick_x: 0.55, blick_y: -0.35, mund_form: 'welle', mund_breite: 0.95, wangen: 1, roetung: 1, schweiss: 1 }, ['embarrassed', 'verlegen']);
ausdruck('schmollen', 'Schmollt beleidigt: Blick zur Seite, Schnute, rote Wangen.', { auge_offen: 0.85, blick_x: -0.9, blick_y: -0.1, braue_winkel: 0.6, braue_hoehe: -0.15, braue_schief: 0.3, braue_dicke: 1.2, mund_form: 'o', mund_offen: 0.05, mund_breite: 0.6, wangen: 1 }, ['pout', 'beleidigt']);
ausdruck('kuss', 'Kussmund: Augen zu, gespitzte Lippen, Herzchen.', { augen: 'zu', braue_hoehe: 0.35, mund_form: 'o', mund_offen: 0.08, mund_breite: 0.45, wangen: 0.9, symbol: 'herzen' }, ['kiss', 'kussmund']);
ausdruck('vertraeumt', 'Verträumt: Blick nach oben, sanftes Lächeln, Glitzer in den Augen.', { auge_offen: 0.62, blick_x: 0.45, blick_y: 0.95, braue_winkel: 0.45, braue_hoehe: 0.45, mund_kurve: 0.85, mund_breite: 0.85, wangen: 0.9, glitzer: 1 }, ['dreamy', 'schwaermen']);
ausdruck('unschuldig', 'Unschuldsmiene: große glitzernde Augen nach oben, winziges Lächeln („Ich war’s nicht!“).', { auge_groesse: 1.25, auge_offen: 1.15, blick_y: 0.55, braue_winkel: 0.7, braue_hoehe: 0.55, mund_kurve: 0.4, mund_breite: 0.45, wangen: 0.45, glitzer: 1 }, ['innocent']);
ausdruck('den_traenen_nah', 'Den Tränen nah: große glitzernde Augen, Tränentropfen, Wellenmund.', { auge_groesse: 1.15, auge_offen: 1.1, blick_y: -0.2, braue_winkel: 1, braue_hoehe: 0.35, mund_form: 'welle', mund_kurve: -0.6, mund_breite: 0.8, glitzer: 1, tropfen: 1, wangen: 0.35 }, ['teary', 'gleich_weinen']);
ausdruck('rasend', 'Rasend vor Wut: knallroter Kopf, Wutader, Zähne, „Wut“-Zeichen.', { auge_offen: 0.65, braue_winkel: -1, braue_hoehe: -0.6, braue_dicke: 1.5, mund_form: 'zaehne', mund_kurve: -0.6, mund_offen: 0.75, mund_breite: 1.15, farbe_ton: '#ff2a1a', farbe_ton_staerke: 0.6, ader: 1, symbol: 'wut', wangen: 0 }, ['furious', 'kocht']);
ausdruck('entschlossen', 'Entschlossen: Brauen tief, fester Blick mit Glitzer, kleines Lächeln.', { auge_offen: 0.82, braue_winkel: -0.75, braue_hoehe: -0.3, braue_dicke: 1.25, mund_kurve: 0.3, mund_breite: 0.85, mund_schief: 0.25, glitzer: 0.7, wangen: 0.1 }, ['determined', 'mutig']);
ausdruck('konzentriert', 'Konzentriert: Augen schmal, Zungenspitze im Mundwinkel.', { auge_offen: 0.55, braue_winkel: -0.45, braue_hoehe: -0.2, mund_form: 'zunge', mund_kurve: 0.2, mund_schief: 0.7, mund_breite: 0.7, wangen: 0.1 }, ['focused']);
ausdruck('hochnaesig', 'Hochnäsig: Augen zu, Brauen hoch, schiefes Lächeln.', { augen: 'zu', braue_hoehe: 0.95, braue_winkel: -0.3, braue_schief: -0.5, braue_dicke: 1.2, mund_kurve: 0.3, mund_breite: 0.72, mund_schief: 0.7, wangen: 0.1 }, ['snooty', 'eingebildet']);
ausdruck('frieren', 'Friert: zugekniffene Augen, klappernde Zähne, blaues Gesicht.', { augen: 'kneifen', braue_winkel: 0.9, braue_hoehe: 0.3, mund_form: 'zaehne', mund_offen: 0.15, mund_breite: 0.95, farbe_ton: '#8fd0ff', farbe_ton_staerke: 0.45, wangen: 0 }, ['cold', 'freezing', 'kalt']);
ausdruck('heiss', 'Viel zu heiß: halb geschlossene Augen, Zunge raus, rot, Schweiß überall.', { auge_offen: 0.5, braue_winkel: 0.6, braue_hoehe: 0.1, mund_form: 'zunge', mund_kurve: -0.35, mund_offen: 0.5, farbe_ton: '#ff6347', farbe_ton_staerke: 0.3, schweiss: 1, schweiss2: 1, wangen: 0.8 }, ['hot', 'schwitzen']);
ausdruck('erschoepft', 'Erschöpft: Augen fast zu, Augenringe, Mund offen, Schweiß.', { auge_offen: 0.32, blick_y: -0.3, braue_winkel: 0.75, mund_kurve: -0.35, mund_offen: 0.55, mund_breite: 0.9, schweiss: 1, augenringe: 1, schatten: 0.35, wangen: 0 }, ['exhausted', 'fertig']);
ausdruck('gaehnen', 'Gähnt: Augen zu, Mund weit offen, Tränchen.', { augen: 'zu', braue_winkel: 0.5, braue_hoehe: 0.3, mund_form: 'o', mund_offen: 1, mund_breite: 1.1, wangen: 0.2, tropfen: 0.5 }, ['yawn']);
ausdruck('pusten', 'Pustet: dicke Backen, spitzer Mund.', { auge_offen: 0.75, braue_hoehe: 0.2, mund_form: 'o', mund_offen: 0.05, mund_breite: 0.4, wangen: 1 }, ['blow', 'backen']);
