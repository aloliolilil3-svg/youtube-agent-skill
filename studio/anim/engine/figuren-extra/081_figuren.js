// Figuren für Film 081 „I Lift Buses, So the Gods Made My Match“ (auch sonst nutzbar), Körper „mensch“:
//   Accessoire „blaetter_haar“ – kleine grüne Blätter und Zweiglein im Haar (Fern, Waldkinder): sieben
//               Blattzweige stecken oben, an den Seiten und hinten in der Frisur und stehen ein wenig ab
//               (passt zu langen Frisuren wie „lang“, „wellen“, „locken“). Farbe: Blattgrün in drei Tönen;
//               mit "extra_farbe" (alles außer dem Standard „rot“) bekommen die Blätter diese Farbe
//               (z. B. "orange" für Herbstlaub).
//   Arme strecken (Posen-Schlüssel „arm_streck“ = [rechts, links, 0], 0 = normal, 0.25 = 25 % länger):
//               Klötzchen-Arme reichen senkrecht nach oben nur knapp bis zur Kopfoberkante (Kinder sogar
//               9 cm darunter) – die Geste „stemmen“ (aktionen/081_aktionen.js) streckt sie darum ein wenig
//               (Squash & Stretch), damit die Hände über dem Kopf wirklich unter einem Bus liegen.
//
// Max (Besetzung): { "alter": "kind", "haare": "stoppeln", "haarfarbe": "#e3c16f", "augenfarbe": "#1f3a6b",
//   "oberteil": "rot", "motiv": "zahl", "motiv_text": "1", "motivfarbe": "weiss", "unterteil": "shorts",
//   "hose": "schwarz", "schuhe": "weiss" }
// Fern: { "alter": "kind", "haut": "mittel", "haare": "lang", "haarfarbe": "#4a2c17", "augenfarbe": "#1f4d2b",
//   "oberteil": "#3f6b2a", "aermel": "lang", "hose": "braun", "schuhe": "#e8b48a", "extras": ["blaetter_haar"] }
//
// Technik wie kleidung.js / 013_gesicht.js: ein Schritt hinter dem Bau des Körpers „mensch“ umhüllt
// setzePose(); ohne den Schlüssel „arm_streck“ wird nichts verändert.

import { registriereAccessoire, hole } from '../registry.js';
import { THREE, material, zylinder } from '../bau.js';
import { hex, hellig } from '../farben.js';

const PI = Math.PI;
const oben = (k) => k.mitte + k.h / 2;

// ---------------------------------------------------------------- Accessoire „blaetter_haar“
const blattGeoCache = new Map();
/** Blatt: spitz zulaufende Blattform (Länge l, Breite b), leicht dick, Stiel bei z = 0, Spitze bei +z. */
function blattGeo(l, b) {
  const k = `${l.toFixed(4)}|${b.toFixed(4)}`;
  if (blattGeoCache.has(k)) return blattGeoCache.get(k);
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.quadraticCurveTo(b * 0.95, l * 0.3, 0, l);
  s.quadraticCurveTo(-b * 0.95, l * 0.3, 0, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.004, l * 0.07), bevelEnabled: true, bevelThickness: l * 0.03, bevelSize: l * 0.03, bevelSegments: 1, curveSegments: 6 });
  g.translate(0, 0, -Math.max(0.004, l * 0.07) / 2);
  g.rotateX(-PI / 2);          // Blattfläche waagrecht (Normalen nach oben), Spitze nach −z …
  g.rotateY(PI);               // … und dann nach +z
  g.computeVertexNormals();
  blattGeoCache.set(k, g);
  return g;
}

function rippenGeo(b, h, t) {
  const k = `rippe|${b.toFixed(4)}|${h.toFixed(4)}|${t.toFixed(4)}`;
  if (!blattGeoCache.has(k)) blattGeoCache.set(k, new THREE.BoxGeometry(b, h, t));
  return blattGeoCache.get(k);
}

// Zweige: [x (× halbe Haarbreite), y (über der Haaroberkante, m × Skala), z (× halbe Haartiefe),
//          Gier (Grad, 0 = Spitze nach vorn +z, 90 = nach +x), Neigung (Grad, + = Spitze nach oben), Drehung um die eigene Achse (Grad),
//          Größe, Anzahl Blätter, Farbton]
const ZWEIGE = [
  [-0.55, -0.02, 0.55, -40, 30, -25, 1.1, 2, 0],   // oben vorn links (über der Stirn)
  [0.45, -0.02, 0.1, 65, 34, 15, 1.0, 2, 1],       // oben rechts
  [-0.97, -0.1, 0.35, -95, 24, 70, 1.0, 1, 2],     // links über dem Ohr, steht seitlich ab
  [0.97, -0.24, 0.2, 100, -6, -70, 0.95, 2, 0],    // rechts tiefer
  [-0.1, -0.02, -0.85, 175, 40, 0, 1.0, 1, 1],     // oben hinten
  [-0.97, -0.36, -0.45, -120, -10, 60, 0.9, 1, 0], // links hinten tiefer
  [0.62, -0.05, 0.92, 25, 12, -30, 0.85, 1, 2],    // vorn rechts am Pony (von vorn gut zu sehen)
];

function blattZweig(g, laenge, anzahl, mats, ton, zweigMat) {
  const z = new THREE.Group();
  // kurzes Stielchen
  const stiel = zylinder(0.006 * g, 0.008 * g, 0.05 * g, '#6b4a2a', { material: zweigMat, segmente: 5 });
  stiel.rotation.x = PI / 2; stiel.position.z = 0.012 * g; z.add(stiel);
  for (let i = 0; i < anzahl; i++) {
    const seite = anzahl === 1 ? 0 : i === 0 ? -1 : 1;
    const l = laenge * (anzahl === 1 ? 1 : i === 0 ? 1 : 0.82);
    const b = l * 0.52;
    const m = new THREE.Mesh(blattGeo(l, b), mats[(ton + i) % mats.length]);
    m.castShadow = true; m.receiveShadow = false;
    m.position.set(0, 0.002 * g, 0.03 * g);
    m.rotation.set(-0.08 - 0.06 * i, seite * 0.48, seite * 0.35);
    z.add(m);
    // Mittelrippe (heller Strich) auf der Oberseite
    const rippe = new THREE.Mesh(rippenGeo(0.0045 * g, 0.002 * g, l * 0.8), mats[3]);
    rippe.position.set(0, l * 0.045 + 0.001 * g, l * 0.45); m.add(rippe);
  }
  return z;
}

registriereAccessoire({
  name: 'blaetter_haar', aliase: ['blaetter_im_haar', 'laub_haar', 'leaves_in_hair'],
  ort: 'kopf',
  beschreibung: 'Kleine grüne Blätter und Zweiglein stecken oben, an den Seiten und hinten im Haar und stehen ein wenig ab – Waldkind, Mädchen aus Lehm (passt zu langen Frisuren wie „lang“, „wellen“, „locken“; Farbe: Blattgrün, mit extra_farbe z. B. "orange" für Herbstlaub).',
  baue: (c, o) => {
    const k = o.kopf;
    const g = (c.skala || 1);
    const rot = hex('rot');
    const basis = o.farbe && o.farbe !== rot ? o.farbe : '#4c9a2a';
    const mats = [
      material(basis, { rau: 0.55 }),
      material(hellig(basis, 0.22), { rau: 0.55 }),
      material(hellig(basis, -0.18), { rau: 0.55 }),
      material(hellig(basis, 0.5), { rau: 0.6 }),
    ];
    const zweigMat = material('#6b4a2a', { rau: 0.9 });
    const gr = new THREE.Group(); gr.name = 'blaetter_haar';
    const hx = k.b / 2 + 0.045, hz = k.t / 2 + 0.04, top = oben(k) + 0.085;
    for (const [ux, y, uz, gier, neig, roll, s, n, ton] of ZWEIGE) {
      const z = blattZweig(g, 0.138 * g * s, n, mats, ton, zweigMat);
      z.position.set(ux * hx, top + y * g, uz * hz);
      z.rotation.order = 'YXZ';
      z.rotation.set(-neig * PI / 180, gier * PI / 180, roll * PI / 180);
      gr.add(z);
    }
    gr.traverse((m) => { if (m.isMesh) m.userData.keine_verdeckung = true; });
    return gr;
  },
});

// ---------------------------------------------------------------- Arme strecken („arm_streck“)
const mensch = hole('koerper', 'mensch');
if (!mensch) throw new Error('081_figuren.js: Körper „mensch“ fehlt (engine/figuren.js muss zuerst geladen sein).');

const baueVorher = mensch.baue;
mensch.baue = (ctx, a) => {
  const fig = baueVorher(ctx, a);
  const { arm_r, arm_l } = fig.gelenke;
  let gestreckt = false;
  const setzePose = fig.setzePose;
  fig.setzePose = (p) => {
    setzePose(p);
    const s = p.arm_streck;
    const r = Array.isArray(s) ? s[0] : 0, l = Array.isArray(s) ? s[1] : 0;
    if (r > 0.001 || l > 0.001) {
      arm_r.scale.y = 1 + Math.max(0, Math.min(0.6, r));
      arm_l.scale.y = 1 + Math.max(0, Math.min(0.6, l));
      gestreckt = true;
    } else if (gestreckt) { arm_r.scale.y = 1; arm_l.scale.y = 1; gestreckt = false; }
  };
  return fig;
};
