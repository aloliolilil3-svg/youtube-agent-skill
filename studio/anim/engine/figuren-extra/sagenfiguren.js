// (Dateiname mit „s“: muss nach kleidung.js geladen werden, damit „unterteil“ und „beine“ mitkommen.)
// Körper für die Sagen-Serien (093 „Monkey King“, 094 „God of Wrath“):
//   affe    – Klötzchen-Affe: Mensch-Gelenke, Fell, helle Herz-Gesichtsplatte, runde Ohren (2 oder 6), Schopf, Backenbart,
//             schwingender Schwanz. Alles andere (Kleidung, Aktionen, Ausdrücke) wie beim Menschen.
//   asura   – dreiköpfig und sechsarmig: Mensch plus zwei Köpfe (eigene Ausdrücke) und vier Arme, die der Pose der Hauptarme
//             versetzt folgen. „gesicht_rechts/gesicht_links“ = eigener Ausdruck oder „gleich“.
// Eigene Entwürfe nach den alten Sagen (Reise nach Westen, buddhistische Asura-Figuren), kein Film-/Spiel-Vorbild.
import { registriereAusdruck, registriereKoerper, hole } from '../registry.js';
import { kiste, kugel, zylinder, material, torus, gruppe } from '../bau.js';
import { hex, hellig } from '../farben.js';
import { zeichneGesicht, gesichtsSchluessel, quantisiereGesicht, ausdruckWerte, braueFarbe } from '../gesicht.js';

const PI = Math.PI, mensch = () => hole('koerper', 'mensch');
const mp = mensch().parameter;

registriereKoerper({
  name: 'affe', aliase: ['monkey', 'affenkoenig'],
  beschreibung: 'Klötzchen-Affe (Mensch-Gelenke, alle Kleider/Aktionen/Ausdrücke möglich): Fell, helle Gesichtsplatte, runde Ohren (2 oder 6), Schopf, Backenbart, schwingender Schwanz. Baby: alter "kind", groesse 0.7, unterteil "badehose".',
  parameter: {
    ...mp,
    fell: { typ: 'farbe', standard: '#b8732f', beschreibung: 'Fellfarbe (Kopf, Arme, Ohren, Schwanz)' },
    gesicht: { typ: 'farbe', standard: '#ffdcae', beschreibung: 'helle Gesichtsplatte' },
    ohren: { typ: 'ganzzahl', min: 2, max: 6, standard: 2, beschreibung: 'Zahl der Ohren (6 = der falsche Affenkönig)' },
    schwanz: { typ: 'bool', standard: true, beschreibung: 'Schwanz zeigen' },
    schopf: { typ: 'bool', standard: true, beschreibung: 'Haarschopf (aus bei Mützen/Helmen)' },
    frisur: { typ: 'text', max_laenge: 20, standard: 'keine', beschreibung: 'Menschen-Frisur statt Schopf, z. B. afro nach dem Blitz (dann schopf: false)' },
  },
  masse: (a) => mensch().masse(a),
  baue(ctx, a) {
    const { THREE } = ctx, fell = hex(a.fell, '#b8732f'), hell = hex(a.gesicht, '#ffdcae');
    const fig = mensch().baue(ctx, { ...a, haut: fell, haare: a.frisur && a.frisur !== 'keine' ? a.frisur : 'glatze', haarfarbe: a.haarfarbe && a.haarfarbe !== 'dunkelbraun' ? a.haarfarbe : hellig(fell, -0.32) });
    const m = fig.masse, k = m.kopf, s = m.kopfSkala, K = fig.gelenke.kopf, mitte = k.h / 2 + 0.01 * s, z = k.t / 2;
    const mat = material(hell, { rau: 0.65 }), fm = material(fell, { rau: 0.85 }), fh = material(hellig(fell, 0.13), { rau: 0.9 }), d = 0.05 * s;
    const teil = (b, h, t, x, y, zz, mm, rot = 0, rund = 0.05) => { const q = kiste(b, h, t, '#ffffff', { rund: rund * s, material: mm }); q.position.set(x, y, zz); q.rotation.z = rot; K.add(q); return q; };
    // Gesichtsplatte: zwei Augenlappen + breite Backen, alle vorn bündig; die Gesichtsebene rutscht davor
    for (const sx of [-1, 1]) teil(k.b * 0.45, k.h * 0.52, d, sx * k.b * 0.215, mitte + k.h * 0.08, z + d / 2 - 0.004, mat, 0, 0.09);
    teil(k.b * 0.84, k.h * 0.4, d, 0, mitte - k.h * 0.22, z + d / 2 - 0.004, mat, 0, 0.1);
    teil(k.b * 0.5, k.h * 0.3, d, 0, mitte - k.h * 0.02, z + d / 2 - 0.004, mat, 0, 0.02);
    const g = K.children.find((c) => c.renderOrder === 2 && c.isMesh); if (g) g.position.z = z + d + 0.001;
    if (fig.anker && fig.anker.gesicht) fig.anker.gesicht.position.z = z + d;
    // Backenbart
    for (const sx of [-1, 1]) { teil(0.09 * s, k.h * 0.34, 0.16 * s, sx * (k.b / 2 + 0.02 * s), mitte - k.h * 0.2, z * 0.42, fh, sx * 0.22); teil(0.07 * s, k.h * 0.2, 0.12 * s, sx * (k.b / 2 + 0.035 * s), mitte - k.h * 0.36, z * 0.5, fh, sx * 0.5); }
    // Ohren (Paare fächern sich auf)
    const paare = Math.max(1, Math.round((a.ohren || 2) / 2)), R = (paare > 1 ? 0.105 : 0.135) * s;
    for (let i = 0; i < paare; i++) for (const sx of [-1, 1]) {
      const w = paare > 1 ? (i - (paare - 1) / 2) * 0.78 : 0.12, o = new THREE.Group();
      const au = zylinder(R, R, 0.07 * s, '#ffffff', { segmente: 18, material: fm }); au.rotation.x = PI / 2;
      const inn = zylinder(R * 0.62, R * 0.62, 0.075 * s, '#ffffff', { segmente: 18, material: mat }); inn.rotation.x = PI / 2; inn.position.z = 0.006 * s;
      o.add(au, inn); o.position.set(sx * (k.b / 2 + R * 0.62 * Math.cos(w)), mitte + 0.05 * k.h + Math.sin(w) * (k.h * 0.36), 0.02 * s); K.add(o);
    }
    // Schopf
    if (a.schopf !== false) for (const [x, h, r, zz] of [[0, 0.2, 0, 0.1], [-0.1, 0.15, 0.35, 0.06], [0.1, 0.16, -0.35, 0.06], [0.02, 0.17, -0.1, -0.06], [-0.05, 0.12, 0.5, -0.12], [0.06, 0.11, -0.5, -0.14]]) { const q = teil(0.1 * s, h * s, 0.1 * s, x * s, mitte + k.h / 2 + h * s * 0.36, zz * s, fh, r); q.rotation.x = -0.25; }
    // Schwanz: Kette aus Würfeln am Becken
    const glieder = [];
    if (a.schwanz !== false) {
      const L = 0.17 * m.skala, w = 0.085 * m.skala; let eltern = new THREE.Group(); eltern.position.set(0, 0.06 * m.skala, -m.torso.t / 2); fig.becken.add(eltern);
      for (let i = 0; i < 7; i++) { const ge = new THREE.Group(); ge.position.y = i ? L : 0; const q = kiste(w * (1 - i * 0.05), L * 1.12, w * (1 - i * 0.05), '#ffffff', { rund: 0.03 * m.skala, material: i > 5 ? fh : fm }); q.position.y = L / 2; ge.add(q); eltern.add(ge); eltern = ge; glieder.push(ge); }
    }
    const alt = fig.setzeGesicht;
    fig.setzeGesicht = (P, t) => { alt(P, t); glieder.forEach((ge, i) => ge.rotation.set(i === 0 ? -1.95 : i < 4 ? 0.36 : 0.62, 0, 0.13 * Math.sin(t * 2.6 - i * 0.55) * (i ? 1 : 1.6))); };
    return fig;
  },
});

registriereKoerper({
  name: 'asura', aliase: ['ashura', 'dreigesicht'],
  beschreibung: 'Dreiköpfige, sechsarmige Sagenfigur (Mensch-Gelenke, alle Kleider/Aktionen/Ausdrücke möglich). Die Seitenköpfe haben eigene Ausdrücke („gesicht_rechts/gesicht_links“, „gleich“ = wie das mittlere Gesicht), die vier Zusatzarme folgen den Hauptarmen im Fächer.',
  parameter: {
    ...mp,
    gesicht_rechts: { typ: 'text', standard: 'gleich', beschreibung: 'Ausdruck des Kopfs auf der rechten Körperseite (im Bild links) oder „gleich“' },
    gesicht_links: { typ: 'text', standard: 'gleich', beschreibung: 'Ausdruck des Kopfs auf der linken Körperseite (im Bild rechts) oder „gleich“' },
    zusatzarme: { typ: 'bool', standard: true, beschreibung: 'vier weitere Arme (false = nur zwei Arme)' },
  },
  masse: (a) => mensch().masse(a),
  baue(ctx, a) {
    const { THREE } = ctx, fig = mensch().baue(ctx, a), m = fig.masse, k = m.kopf, s = m.kopfSkala, G = fig.gelenke;
    const haut = hex(a.haut, '#f6d2b0'), mitte = k.h / 2 + 0.01 * s, q = 0.86, seiten = [];
    for (const sg of [-1, 1]) {
      const kopf = new THREE.Group(); kopf.position.set(sg * k.b * 0.68, 0, -0.1 * s); kopf.rotation.set(0, sg * 0.78, 0, 'YXZ'); kopf.scale.setScalar(q);
      const mesh = kiste(k.b, k.h, k.t, haut, { rund: 0.075 * s, rau: 0.6 }); mesh.position.y = mitte; kopf.add(mesh);
      const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
      const g = new THREE.Mesh(new THREE.PlaneGeometry(k.b * 0.88, k.h * 0.9), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      g.position.set(0, mitte, k.t / 2 + 0.0015); g.renderOrder = 2; kopf.add(g);
      const fr = hole('frisuren', a.haare || 'kurz');
      if (fr) { const h = fr.baue({ ...ctx, kopf: { b: k.b, h: k.h, t: k.t, mitte }, skala: s }, { farbe: hex(a.haarfarbe, '#5a3920'), kopf: { b: k.b, h: k.h, t: k.t, mitte, gesicht: { b: k.b * 0.88, h: k.h * 0.9, z: k.t / 2 } } }); if (h) kopf.add(h); }
      // Goldreif, Ohrringe wie beim Hauptkopf
      G.kopf.add(kopf); seiten.push({ sg, x, tex, name: sg < 0 ? a.gesicht_rechts : a.gesicht_links, key: '' });
    }
    // Zusatzarme: Kopien der Arm-Teile (Formen werden geteilt), je zwei pro Seite dahinter
    const arme = [];
    if (a.zusatzarme !== false) for (const [name, sg] of [['arm_r', -1], ['arm_l', 1]]) for (let i = 1; i <= 2; i++) {
      const o = G[name], g = new THREE.Group(); g.rotation.order = 'YXZ'; g.position.copy(o.position); g.position.z -= 0.13 * m.skala * i; g.position.x += sg * 0.045 * m.skala * i; g.position.y += 0.02 * m.skala * i;
      for (const c of o.children) if (c.isMesh || c.isGroup) g.add(c.clone()); g.scale.setScalar(0.96); G.koerper.add(g); arme.push({ g, name, sg, i });
    }
    const pose = fig.setzePose, ges = fig.setzeGesicht;
    fig.setzePose = (p) => { pose(p); for (const { g, name, sg, i } of arme) { const r = p[name], hoch = Math.min(1, Math.abs(r[0]) / 1.6 + Math.abs(r[2]) / 1.6); g.rotation.set(r[0] * (1 - 0.16 * i) - 0.1 * i, r[1], r[2] + sg * (0.36 + 0.14 * hoch) * i); } };
    const brau = braueFarbe(a.haarfarbe), aug = hex(a.augenfarbe, '#2b1d14');
    fig.setzeGesicht = (P, t) => {
      ges(P, t);
      for (const o of seiten) {
        const eigen = o.name && o.name !== 'gleich'; let W = P;
        if (eigen) { W = { ...ausdruckWerte(o.name) }; if (Math.sin(t * 1.1 + o.sg) > 0.985) W.auge = 0.1; W.mund_offen = P.mund_offen != null && W.mund_offen != null ? W.mund_offen : W.mund_offen; }
        const Q = quantisiereGesicht(W), ph = Q.traenen > 0.01 ? Math.floor(t * 30) : 0, key = gesichtsSchluessel(Q, ph);
        if (key !== o.key) { zeichneGesicht(o.x, Q, { augenfarbe: aug, braue_farbe: brau, zusatz: [], t: ph / 30 }); o.tex.needsUpdate = true; o.key = key; }
      }
    };
    return fig;
  },
});
void kugel; void torus; void gruppe;

// ---------------------------------------------------------------- Ausdrücke für die Sagen-Serien
registriereAusdruck({
  name: 'schreien', aliase: ['wutschrei', 'yelling'],
  beschreibung: 'Schreit vor Wut: Brauen tief und schräg, Mund riesengroß offen, roter Kopf, „Wut“-Zeichen.',
  werte: { auge_offen: 0.8, braue_winkel: -1, braue_hoehe: -0.4, braue_dicke: 1.4, mund_form: 'o', mund_offen: 1.55, mund_breite: 1.5, farbe_ton: '#ff3b30', farbe_ton_staerke: 0.3, symbol: 'wut', wangen: 0 },
});
registriereAusdruck({
  name: 'heulen', aliase: ['wailing'],
  beschreibung: 'Heult laut mit offenem Mund: traurige Brauen, Tränenbäche, Mund groß offen.',
  werte: { auge_offen: 0.7, braue_winkel: 1, braue_hoehe: 0.3, mund_kurve: -0.7, mund_offen: 0.95, mund_breite: 1.2, traenen: 1, wangen: 0.35 },
});
registriereAusdruck({
  name: 'kinnlade', aliase: ['jaw_drop'],
  beschreibung: 'Die Kinnlade fällt herunter: Kulleraugen mit winzigen Pupillen, Mund als langes „O“ (sprachlos).',
  werte: { augen: 'kreis', auge_groesse: 1.3, pupille: 0.32, braue_hoehe: 1, mund_form: 'o', mund_offen: 1.7, mund_breite: 0.95, wangen: 0 },
});
