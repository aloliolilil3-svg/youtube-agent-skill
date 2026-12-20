// Gesichter für Film 013 „In dieser Stadt wird alles lebendig, was du zeichnest“ (auch sonst nutzbar):
//   Ausdrücke  „baff“ (übertriebenes Staunen), „enttaeuscht“ (Mund noch rund offen, leerer Blick), „besorgt“,
//              „traurig_traene“ (feuchte, glänzende Augen), „bissbereit“ (Mund weit auf vor dem Abbeißen),
//              „hecheln“ (Hund: Zunge raus).
//   Träne      echte kleine 3D-Träne (glänzender Tropfen mit nasser Spur), die unter einem Auge hervorquillt,
//              die Wange hinunterkullert und am Kinn abtropft. Gesteuert von der Geste „traene_kullert“
//              (aktionen/013_gesten.js) über den Posen-Schlüssel „traene“ = [w, u·w, seite·w]
//              (w = Stärke 0..1, u = Fortschritt 0..1, seite +1 = linkes Auge der Figur, −1 = rechtes) –
//              die Teilung durch w macht den Fortschritt unabhängig vom Ein-/Ausblenden der Geste.
//
// Technik wie kleidung.js / 012_alterung.js: ein Schritt hinter dem Bau des Körpers „mensch“ umhüllt
// setzePose(); ohne den Schlüssel „traene“ wird nichts gebaut und nichts verändert.

import { registriereAusdruck, hole } from '../registry.js';
import { THREE, kugel, material } from '../bau.js';
import { clamp, EASING } from '../zeit.js';

const sanft = EASING.sanft;

// ---------------------------------------------------------------- Ausdrücke
function ausdruck(name, beschreibung, werte, aliase) { registriereAusdruck({ name, beschreibung, werte, aliase }); }

ausdruck('baff', 'Völlig baff (übertriebenes Staunen): riesige Kulleraugen mit Glitzer, Brauen ganz oben, Mund weit offen wie ein großes „O“ – „Eine Riesenpizza?!“.',
  { augen: 'kreis', auge_groesse: 1.6, pupille: 0.5, braue_hoehe: 1.3, braue_winkel: 0.12, braue_dicke: 1.15, mund_form: 'o', mund_offen: 1, mund_breite: 1.65, wangen: 0.4, glitzer: 0.6 },
  ['mega_staunen', 'sprachlos', 'flabbergasted']);
ausdruck('enttaeuscht', 'Total enttäuscht, der Mund noch rund offen (gerade wollte er abbeißen): Augen halb zu und leer, Brauen schief, Schattenstriche – „Na toll …“ (für den Blick in die Kamera „blick“: "kamera" oder die Geste „anschauen“).',
  { auge_offen: 0.42, braue_winkel: 0.35, braue_hoehe: -0.25, braue_schief: 0.2, mund_form: 'o', mund_kurve: -0.4, mund_offen: 0.85, mund_breite: 1.0, wangen: 0, schatten: 0.75, glanz: 0.2 },
  ['disappointed', 'na_toll', 'enttaeuscht_mund_offen']);
ausdruck('besorgt', 'Besorgt: große Augen, Brauen innen hoch, kleiner zitternder Mund, Schweißtropfen – etwas stimmt nicht (sucht etwas, das fehlt).',
  { auge_groesse: 1.12, auge_offen: 1.1, braue_winkel: 0.9, braue_hoehe: 0.5, mund_form: 'welle', mund_kurve: -0.35, mund_breite: 0.55, wangen: 0.05, schweiss: 0.6 },
  ['worried', 'sorgenvoll']);
ausdruck('traurig_traene', 'Ganz traurig mit feuchten, glänzenden Augen: Brauen innen hoch, Blick gesenkt, zitternde Unterlippe (mit der Geste „traene_kullert“ rollt eine einzelne Träne).',
  { auge_offen: 0.92, auge_groesse: 1.1, blick_y: -0.4, braue_winkel: 1, braue_hoehe: 0.28, mund_form: 'welle', mund_kurve: -0.75, mund_breite: 0.62, glitzer: 0.85, wangen: 0.4 },
  ['feuchte_augen', 'sad_tear']);
ausdruck('bissbereit', 'Gleich wird abgebissen: Augen zu vor Vorfreude, Mund ganz weit und rund auf („Haaam!“).',
  { augen: 'bogen', braue_hoehe: 0.6, mund_form: 'o', mund_kurve: 0.2, mund_offen: 1, mund_breite: 1.45, wangen: 0.6 },
  ['mund_auf', 'about_to_bite', 'happa']);
ausdruck('hecheln', 'Fröhlich hechelnd (vor allem Hunde): Augen weit offen mit Glitzer, Maul offen, Zunge hängt heraus.',
  { auge_offen: 1.05, auge_groesse: 1.1, braue_hoehe: 0.45, mund_form: 'zunge', mund_kurve: 0.85, wangen: 0.5, glitzer: 0.45 },
  ['panting', 'hechelnd']);

// ---------------------------------------------------------------- 3D-Träne am Körper „mensch“
const mensch = hole('koerper', 'mensch');
if (!mensch) throw new Error('013_gesicht.js: Körper „mensch“ fehlt (engine/figuren.js muss zuerst geladen sein).');

const baueVorher = mensch.baue;
mensch.baue = (ctx, a) => {
  const fig = baueVorher(ctx, a);
  traenenTechnik(fig);
  return fig;
};

// Augen im 512er-Gesichts-Canvas (wie gesicht.js): x = 256 ± 92, y = 236
const AUGE_X = 92, AUGE_Y = 236;

/** Bahn der Träne im Canvas (Pixel, x relativ zur Augenmitte nach außen) + Vorwärts-Versatz (m) + Größe + Deckkraft. */
function bahn(u) {
  if (u < 0.16) {                      // quillt unter dem Auge hervor
    const k = sanft(u / 0.16);
    return { x: 12, y: AUGE_Y + 44, vor: 0, gr: 0.35 + 0.65 * k, streck: 1, alpha: 1, spur: 0 };
  }
  if (u < 0.86) {                      // kullert die Wange hinunter (wird schneller, leicht nach außen)
    const v = (u - 0.16) / 0.7;
    const y = AUGE_Y + 44 + 200 * Math.pow(v, 1.35);
    return { x: 12 + 14 * v + 3 * Math.sin(v * 7.5), y, vor: 0, gr: 1, streck: 1.12 + 0.1 * Math.sin(Math.PI * v), alpha: 1, spur: 1 };
  }
  const w = (u - 0.86) / 0.14;         // tropft am Kinn ab
  return { x: 26, y: AUGE_Y + 244 + 90 * w * w, vor: 0.035 * w, gr: 1 - 0.25 * w, streck: 1.25, alpha: 1 - sanft(w), spur: 1 };
}

function traenenTechnik(fig) {
  const m = fig.masse, kk = m.kopfSkala, K = m.kopf;
  const kopf = fig.gelenke.kopf;
  const mitte = K.h / 2 + 0.01 * kk;                 // wie figuren.js
  const gw = K.b * 0.88, gh = K.h * 0.9;
  const zf = K.t / 2 + 0.0015;
  const lx = (px) => (px / 512) * gw;                // Canvas-Pixel → Meter (Kopf)
  const ly = (py) => mitte + ((256 - py) / 512) * gh;
  let T = null;
  const setzePose = fig.setzePose;
  fig.setzePose = (p) => {
    setzePose(p);
    const tr = p.traene;
    const w = Array.isArray(tr) ? tr[0] : 0;
    if (!(w > 0.02)) { if (T) T.g.visible = false; return; }
    if (!T) { T = baueTraene(kk); kopf.add(T.g); }
    const u = clamp(tr[1] / w), seite = tr[2] / w >= 0 ? 1 : -1;
    const b = bahn(u);
    const ex = seite * AUGE_X;                       // Augenmitte (Pixel relativ zur Gesichtsmitte)
    const x = lx(ex + seite * b.x), y = ly(b.y);
    const st = Math.min(1, w) * b.alpha;
    T.g.visible = st > 0.01;
    T.tropfen.position.set(x, y, zf + T.R * 0.42 + b.vor);
    T.tropfen.scale.set(0.85 * b.gr, 1.15 * b.gr * b.streck, 0.55 * b.gr);
    T.matT.opacity = 0.9 * st;
    T.matG.opacity = st;
    // nasse Spur vom Startpunkt bis zum Tropfen
    const y0 = ly(AUGE_Y + 44), x0 = lx(ex + seite * 12);
    const dx = x - x0, dy = y - y0, L = Math.hypot(dx, dy);
    T.spur.visible = b.spur > 0 && L > 0.004;
    if (T.spur.visible) {
      T.spur.position.set((x + x0) / 2, (y + y0) / 2, zf + 0.0012);
      T.spur.rotation.set(0, 0, Math.atan2(dx, -dy));
      T.spur.scale.set(T.R * 0.7, L, 1);
      T.matS.opacity = 0.6 * st;
    }
  };
}

function baueTraene(kk) {
  const R = 0.021 * kk;
  const g = new THREE.Group(); g.name = 'traene';
  const matT = material('#7cc8ff', { rau: 0.04, metall: 0.15, leuchten: 0.45, leucht_farbe: '#5cb4ff', deckkraft: 0.92, eigen: true });
  const matG = material('#ffffff', { rau: 0.2, leuchten: 0.9, deckkraft: 1, eigen: true });
  const matS = material('#a8dcff', { rau: 0.1, leuchten: 0.45, leucht_farbe: '#8fd0ff', deckkraft: 0.55, eigen: true });
  matS.depthWrite = false;
  const tropfen = new THREE.Group();
  const kern = kugel(R, '#bfe6ff', { material: matT, ikosaeder: false }); kern.castShadow = false;
  tropfen.add(kern);
  const glanz = kugel(R * 0.3, '#ffffff', { material: matG, ikosaeder: false }); glanz.position.set(-R * 0.32, R * 0.36, R * 0.62); glanz.castShadow = false;
  tropfen.add(glanz);
  g.add(tropfen);
  const spur = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), matS);
  spur.renderOrder = 3; spur.castShadow = false; spur.receiveShadow = false;
  g.add(spur);
  g.traverse((o) => { if (o.isMesh) o.userData.keine_verdeckung = true; });
  return { g, tropfen, spur, matT, matG, matS, R };
}
