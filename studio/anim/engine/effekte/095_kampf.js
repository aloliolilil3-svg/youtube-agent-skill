// Kampf- und Grusel-Effekte (Film 095 „Never Whistle“, überall nutzbar; Wunsch des Besitzers vom 23.12.2026: spannende Anime-Kämpfe):
//   manga      – das ganze Bild wird für einen Schlag zum Schwarz-Weiß-Comic (Tuschelinien, Raster, Papierweiß), optional abwechselnd
//                umgekehrt (weiß auf schwarz) wie die Treffer-Bilder im Anime
//   pfeifwelle – Schallringe, die von einem Mund losrasen, größer werden und am Ziel verpuffen (Pfiffe, Rufe, Schall-Kräfte)
// Rein zeitabhängig, eigene Entwürfe.
import { registriereEffekt } from '../registry.js';
const klemm = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);

registriereEffekt({
  name: 'manga', aliase: ['impact_frame', 'comicbild', 'schwarzweiss'],
  beschreibung: 'Treffer-Bild wie im Anime: das ganze Bild wird kurz zum Schwarz-Weiß-Comic mit Tuschelinien und Rasterpunkten. „wechsel“ > 0 = springt so oft pro Sekunde zwischen normal und umgekehrt (weiß auf schwarz). Kurz halten (0,1–0,6 s), höchstens 3–4 Mal im Film.',
  standard_dauer: 0.35, welt: true, nachlauf: 0,
  parameter: {
    staerke: { typ: 'zahl', min: 0, max: 1, standard: 1, beschreibung: '1 = ganz Comic, 0.5 = gemischt' },
    invers: { typ: 'bool', standard: false, beschreibung: 'startet umgekehrt (weiße Linien auf Schwarz)' },
    wechsel: { typ: 'zahl', min: 0, max: 15, standard: 0, beschreibung: 'Wechsel pro Sekunde zwischen normal und umgekehrt (0 = keiner, höchstens etwa 6: Flackerschutz)' },
  },
  erzeuge(ctx, o) {
    const g = new ctx.THREE.Group();
    return { objekt: g, update(l, info) {
      if (l < 0 || l > info.dauer || !info.bild) return;
      const n = o.wechsel > 0 ? Math.floor(l * Math.min(6, o.wechsel)) % 2 : 0;
      info.bild.manga.value = o.staerke; info.bild.mangaInvers.value = (o.invers ? 1 : 0) ^ n;
    } };
  },
});

registriereEffekt({
  name: 'pfeifwelle', aliase: ['whistle_wave', 'schallwelle', 'schallringe'],
  beschreibung: 'Schallringe, die von „an“ (z. B. "ich.gesicht") zu „zu“ rasen und dabei von „radius_start“ auf „radius“ wachsen – für Pfiffe, Rufe und Schall-Kräfte. Ohne „zu“ breiten sie sich als stehende Ringe um den Ursprung aus („flach“ = über den Boden).',
  standard_dauer: 0.9, nachlauf: 0.9, braucht_ort: true,
  parameter: {
    zu: { typ: 'ziel', beschreibung: 'wohin die Ringe fliegen (Figur, Requisit, Spot oder [x, y, z]); leer = Ringe wachsen am Ort' },
    farbe: { typ: 'farbe', standard: '#6ff2ff', beschreibung: 'Farbe der Ringe' }, farbe2: { typ: 'farbe', standard: '#ffffff', beschreibung: 'Farbe des hellen Kerns' },
    anzahl: { typ: 'ganzzahl', min: 1, max: 40, standard: 6, beschreibung: 'Ringe' }, radius_start: { typ: 'zahl', min: 0.01, max: 20, standard: 0.12, beschreibung: 'Ringradius am Mund (m)' },
    radius: { typ: 'zahl', min: 0.05, max: 80, standard: 1.1, beschreibung: 'Ringradius am Ziel (m)' }, dicke: { typ: 'zahl', min: 0.005, max: 3, standard: 0.05, beschreibung: 'Dicke des Rings am Ziel (m)' },
    flug: { typ: 'zahl', min: 0.05, max: 6, standard: 0.45, beschreibung: 'Sekunden vom Mund bis zum Ziel' }, deckkraft: { typ: 'zahl', min: 0.05, max: 1, standard: 0.85, beschreibung: 'Deckkraft' },
    flach: { typ: 'bool', standard: false, beschreibung: 'nur ohne „zu“: Ringe liegen flach (über Boden oder Dächer)' }, wellig: { typ: 'zahl', min: 0, max: 1, standard: 0.25, beschreibung: 'wie stark die Ringe zittern' },
  },
  erzeuge(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), T = [], N = Math.round(o.anzahl), geo = new THREE.TorusGeometry(1, 0.045, 8, 56), geo2 = new THREE.TorusGeometry(1, 0.13, 8, 56);
    const mat = (f, k, op) => new THREE.MeshBasicMaterial({ color: new THREE.Color(f).multiplyScalar(k), transparent: true, opacity: op, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide });
    for (let i = 0; i < N; i++) { const h = new THREE.Group(), a = new THREE.Mesh(geo, mat(o.farbe2, 1.25, 1)), b = new THREE.Mesh(geo2, mat(o.farbe, 1.1, 0.4)); for (const m of [a, b]) { m.frustumCulled = false; m.userData.keine_verdeckung = true; m.renderOrder = 40; } h.add(b, a); g.add(h); T.push({ h, a, b }); }
    const inv = new THREE.Matrix4(), z0 = new THREE.Vector3(0, 0, 1), q = new THREE.Quaternion(), d = new THREE.Vector3();
    return { objekt: g, update(l, info) {
      let L = 0; const ziel = o.zu != null ? info.ziel(o.zu) : null;
      if (ziel) { g.updateWorldMatrix(true, false); inv.copy(g.matrixWorld).invert(); d.copy(ziel.applyMatrix4(inv)); L = d.length() || 1; d.divideScalar(L); q.setFromUnitVectors(z0, d); }
      else if (o.flach) q.setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2); else q.identity();
      const D = Math.max(0.05, info.dauer);
      T.forEach(({ h, a, b }, i) => {
        const u = (l - (i / N) * D) / o.flug; if (u <= 0 || u >= 1.25) { h.visible = false; return; } h.visible = true;
        const w = klemm(u), r = o.radius_start + (o.radius - o.radius_start) * Math.pow(w, 0.85) + (u > 1 ? (u - 1) * o.radius * 1.6 : 0), auf = klemm(u / 0.12), ab = u > 0.8 ? klemm((1.25 - u) / 0.45) : 1, k = (o.dicke / 0.045) * (0.45 + 0.55 * w) / Math.max(r, 0.05);
        h.position.copy(d).multiplyScalar(L * w); if (!ziel) h.position.set(0, 0, 0); h.quaternion.copy(q);
        const zit = 1 + 0.06 * o.wellig * Math.sin(l * 47 + i * 2.1); h.scale.set(r * zit, r * (2 - zit), r * klemm(k, 0.2, 6)); a.material.opacity = o.deckkraft * auf * ab; b.material.opacity = 0.42 * o.deckkraft * auf * ab;
      });
    } };
  },
});
