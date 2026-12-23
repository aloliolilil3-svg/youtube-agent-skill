// Bauteile für die Requisiten und den Ort von Film 013 „In dieser Stadt wird jede Zeichnung lebendig“.
// Diese Datei registriert NICHTS – sie wird nur importiert (und vom Lader harmlos mitgeladen). Beim Import kein
// DOM/WebGL: alles läuft erst in baue()/animiere().
//
//   grund013(inner)            Grundzustand jedes Bild (animiere): Tür/Tor/Deckel nach „offen“, Räder still,
//                              Zeichnung nach „zeichnung“/„fortschritt“, Größe der Hülle zurück (nach „zeichnung_lebt“).
//                              Erst danach wirken die Effekte (oeffnen, bewegen, zeichnen, zeichnung_lebt) – so bleibt
//                              jedes Bild eine reine Funktion der Zeit.
//   rotstift(ctx, o)           großer roter Buntstift: Spitze im Ursprung, Stift entlang +Y (o.laenge, o.farbe)
//   gartentor(ctx, o)          weißes Lattentor mit zwei Pfosten, Flügel dreht um den linken Pfosten (userData.oeffnen)
//   haustuer(ctx, o)           Haustür mit Rahmen, Fenster und Knauf, dreht nach innen (userData.oeffnen)

import { hellig } from '../farben.js';

/** Grundzustand eines 013-Requisits (jedes Bild in animiere aufrufen). */
export function grund013(inner) {
  const u = inner.userData;
  if (u.oeffnen) { u.oeffnen(u.offen_standard ?? 0); u.offen_jetzt = u.offen_standard ?? 0; }
  if (u.raeder) for (const r of u.raeder) r.rotation.x = 0;
  if (u.zeichne) u.zeichne(u.zeichnung_standard, u.fortschritt_standard);
  if (u.grund) u.grund();
  const h = inner.parent;
  if (h && h.userData.basis_skala != null) h.scale.setScalar(h.userData.basis_skala);
}

/** Großer roter Buntstift (Spitze im Ursprung, Stift zeigt nach +Y). Sehr kurz (< 6.4 × Dicke) = Stummel: die
 *  angespitzte Spitze wird kürzer, Ring und Radiergummi bleiben (normale Längen bauen genau wie bisher). */
export function rotstift(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  const L = o.laenge ?? 0.42, r = o.dicke ?? 0.022;
  const f = o.farbe || '#e0302a';
  const tau = L >= 6.4 * r ? 1 : Math.max(0.3, (L - 2.9 * r) / (3.5 * r));
  const mine = bau.zylinder(0.0001, r * 0.3, r * 0.9 * tau, f, { segmente: 8, rau: 0.5 }); mine.position.y = r * 0.45 * tau; g.add(mine);
  const holz = bau.zylinder(r * 0.3, r, r * 2.6 * tau, '#f0c78a', { segmente: 6, rau: 0.8, flach: true }); holz.position.y = r * 0.9 * tau + r * 1.3 * tau; g.add(holz);
  const kL = Math.max(0.002, L - r * 3.5 * tau - r * 2.6);
  const koerper = bau.zylinder(r, r, kL, f, { segmente: 6, rau: 0.35, flach: true }); koerper.position.y = r * 3.5 * tau + kL / 2; g.add(koerper);
  // dunklere Kanten-Streifen (Sechskant-Glanz)
  const streif = bau.zylinder(r * 1.004, r * 1.004, kL * 0.98, '#b81f1a', { segmente: 6, rau: 0.4, flach: true, seite: 'hinten' }); streif.position.y = koerper.position.y; g.add(streif);
  const band = bau.zylinder(r * 1.06, r * 1.06, r * 1.4, '#e9b52b', { segmente: 14, rau: 0.25, metall: 0.55 }); band.position.y = L - r * 2.1; g.add(band);
  for (const dy of [-0.45, 0.45]) { const rille = bau.zylinder(r * 1.08, r * 1.08, r * 0.16, '#c9931c', { segmente: 14, metall: 0.5, rau: 0.3 }); rille.position.y = L - r * 2.1 + dy * r; g.add(rille); }
  const radier = bau.zylinder(r * 0.98, r * 0.98, r * 1.5, '#f6a5c0', { segmente: 14, rau: 0.8 }); radier.position.y = L - r * 0.75; g.add(radier);
  return g;
}

/** Weißes Lattentor: Pfosten links bei x = −b/2 (Scharnier) und rechts bei +b/2, Flügel öffnet nach −Z (k = 1 → 100°). */
export function gartentor(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  const b = o.breite ?? 1.2, h = o.hoehe ?? 1.0, f = o.farbe || '#f7f5ef';
  for (const s of [-1, 1]) {
    g.add(bau.klotz(0.14, h + 0.22, 0.14, f, [s * (b / 2 + 0.07), 0, 0], { rau: 0.6 }));
    const kappe = bau.kiste(0.18, 0.06, 0.18, f, { pos: [s * (b / 2 + 0.07), h + 0.25, 0], rau: 0.6 }); g.add(kappe);
    const kugel = bau.kugel(0.06, f, { detail: 1, rau: 0.5 }); kugel.position.set(s * (b / 2 + 0.07), h + 0.32, 0); g.add(kugel);
  }
  const fluegel = new THREE.Group();
  fluegel.position.set(-b / 2, 0, 0);
  const n = Math.max(3, Math.round(b / 0.2));
  const w = (b - 0.04) / n;
  for (let i = 0; i < n; i++) {
    const x = 0.02 + w * (i + 0.5);
    const hh = h - 0.12 + 0.1 * Math.sin((Math.PI * (i + 0.5)) / n);   // geschwungene Oberkante
    fluegel.add(bau.klotz(w * 0.62, hh, 0.045, f, [x, 0.08, 0], { rau: 0.65 }));
    const spitze = bau.kiste(w * 0.44, w * 0.44, 0.045, f, { pos: [x, 0.08 + hh, 0], rau: 0.65 }); spitze.rotation.z = Math.PI / 4; fluegel.add(spitze);
  }
  for (const y of [0.24, h - 0.26]) fluegel.add(bau.klotz(b - 0.02, 0.09, 0.04, f, [b / 2, y, -0.04], { rau: 0.65 }));
  const strebe = bau.kiste(Math.hypot(b - 0.1, h - 0.6), 0.08, 0.035, f, { pos: [b / 2, h / 2 - 0.02, -0.045], rau: 0.65 });
  strebe.rotation.z = Math.atan2(h - 0.6, b - 0.1); fluegel.add(strebe);
  const riegel = bau.kiste(0.12, 0.05, 0.05, '#8c939b', { pos: [b - 0.06, h * 0.62, 0.04], metall: 0.6, rau: 0.35 }); fluegel.add(riegel);
  g.add(fluegel);
  g.userData.fluegel = fluegel;
  g.userData.oeffnen = (k) => { fluegel.rotation.y = (o.nach_aussen ? -1 : 1) * k * (100 * Math.PI) / 180; };
  g.userData.offen_standard = o.offen ?? 0;
  g.userData.oeffnen(g.userData.offen_standard);
  return g;
}

/** Haustür mit Rahmen (b × h Öffnung), Scharnier links (x = −b/2), Tür schwingt nach −Z (ins Haus). */
export function haustuer(ctx, o = {}) {
  const { THREE, bau } = ctx;
  const g = new THREE.Group();
  const b = o.breite ?? 1.1, h = o.hoehe ?? 2.2, f = o.farbe || '#e2574c', rahmen = o.rahmen || '#ffffff';
  g.add(bau.klotz(0.12, h + 0.12, 0.2, rahmen, [-b / 2 - 0.06, 0, 0], { rau: 0.6 }));
  g.add(bau.klotz(0.12, h + 0.12, 0.2, rahmen, [b / 2 + 0.06, 0, 0], { rau: 0.6 }));
  g.add(bau.klotz(b + 0.24, 0.12, 0.2, rahmen, [0, h, 0], { rau: 0.6 }));
  const blatt = new THREE.Group();
  blatt.position.set(-b / 2, 0, 0);
  blatt.add(bau.klotz(b - 0.02, h - 0.02, 0.07, f, [b / 2, 0.01, 0], { rund: 0.015, rau: 0.45 }));
  const dunkel = o.felder || hellig(f, -0.12);
  blatt.add(bau.klotz(b * 0.62, h * 0.3, 0.012, dunkel, [b / 2, 0.18, 0.038], { rau: 0.5 }));
  // kleines Fenster oben
  const glas = new THREE.MeshStandardMaterial({ color: 0xcfe6f7, roughness: 0.12, metalness: 0.1, emissive: new THREE.Color('#ffd9a0'), emissiveIntensity: 0.05 });
  if (ctx.leuchtend) ctx.leuchtend(glas, { tag: 0.05, nacht: 1.4 });
  const fenster = new THREE.Mesh(new THREE.PlaneGeometry(b * 0.5, h * 0.2), glas); fenster.position.set(b / 2, h * 0.75, 0.037); blatt.add(fenster);
  blatt.add(bau.kiste(b * 0.56, 0.05, 0.02, rahmen, { pos: [b / 2, h * 0.75 + h * 0.1 + 0.02, 0.04] }));
  blatt.add(bau.kiste(b * 0.56, 0.05, 0.02, rahmen, { pos: [b / 2, h * 0.75 - h * 0.1 - 0.02, 0.04] }));
  const knauf = bau.kugel(0.05, '#e9b52b', { detail: 1, metall: 0.6, rau: 0.25 }); knauf.position.set(b - 0.14, h * 0.47, 0.08); blatt.add(knauf);
  g.add(blatt);
  g.userData.blatt = blatt;
  g.userData.oeffnen = (k) => { blatt.rotation.y = k * (95 * Math.PI) / 180; };
  g.userData.offen_standard = o.offen ?? 0;
  g.userData.oeffnen(g.userData.offen_standard);
  return g;
}
