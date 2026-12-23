// Requisiten für „Monkey King 3“ (093, 23.12.2026): Tempel mit Affenschwanz, Verwandlungstiere, Wurfring, Kriegsfahne, Augenpaar im
// Dunkeln, Handlinien im Boden, Himmel mit Fingerabdruck und der Himmelspalast auf einer Riesenhand. Eigene Entwürfe nach der alten Sage.
import { registriereRequisit } from '../registry.js';
import { grundzustand, keineVerdeckung, instanzen } from '../bibliothek/teile.js';
import { K, wuerfel, schwungdach, pagode, saeule, PI } from '../bibliothek/sagen.js';
import { hellig } from '../farben.js';

const F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung }), Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung }), B = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung }), W = (werte, standard, beschreibung) => ({ typ: 'wahl', werte, standard, beschreibung });
const klemm = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), sanft = (u) => { const x = klemm(u); return x * x * (3 - 2 * x); };
const leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const GOLD = '#f2b632';

/** Schwanz aus Gliedern, der sich s-förmig nach oben biegt (Ursprung = Ansatz). schwung(t) bewegt ihn. */
function schwanz(ctx, farbe, n = 9, l = 0.3, d = 0.14) {
  const { THREE, bau } = ctx, w = new THREE.Group(); let p = w; const gl = [];
  for (let i = 0; i < n; i++) { const q = new THREE.Group(); q.position.y = i ? l * 0.92 : 0; const k = bau.kiste(d * (1 - i * 0.02), l, d * (1 - i * 0.02), i === n - 1 ? hellig(farbe, -0.18) : farbe, { rund: d * 0.4, rau: 0.9 }); k.position.y = l / 2; q.add(k); p.add(q); gl.push(q); p = q; }
  return { gruppe: w, ende: gl[n - 1], bewege: (t, kr = 1) => gl.forEach((q, i) => { q.rotation.x = (i < n * 0.45 ? -0.16 : 0.42) * kr + 0.05 * Math.sin(t * 2.2 - i * 0.5); q.rotation.z = 0.09 * Math.sin(t * 2.7 - i * 0.62); }) };
}

// ---------------------------------------------------------------- Tempel mit Affenschwanz
registriereRequisit({
  name: 'affentempel', aliase: ['monkey_temple', 'verwandlungstempel'],
  beschreibung: 'Kleiner roter Tempel (3 m breit), der in Wahrheit der Affenkönig ist: zwei runde Fenster als Augen, die nervös hin und her schauen, ein Tor als Mund mit Zähnen – und hinten ragt statt einer Fahnenstange ein pelziger Affenschwanz hoch (mit Fähnchen). Effekt „oeffnen“: die Augen werden riesig (erwischt!).',
  groesse: 3, parameter: { fell: F('#b8732f', 'Farbe des Schwanzes'), dach: F('#1f8a86', 'Dachfarbe'), offen: Z(0, 1, 0, 'Grundzustand (1 = erwischt)') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), b = 3, h = 2.05, t = 2.1;
    g.add(bau.kiste(b * 1.3, 0.34, t * 1.35, '#e9e2d4', { rund: 0.06, pos: [0, 0.17, 0] }), bau.kiste(b, h, t, '#d24a34', { rund: 0.05, pos: [0, 0.34 + h / 2, 0] }));
    for (const sx of [-1, 1]) { const s = saeule(ctx, h, 0.16, '#a8261f', GOLD, sx * b * 0.47, t / 2 + 0.12, 0.34); g.add(s); }
    const d = schwungdach(ctx, b * 1.42, t * 1.6, 1.25, o.dach, GOLD); d.position.y = 0.34 + h - 0.02; g.add(d);
    // Mund = Tor mit Zähnen
    const vz = t / 2 + 0.03; g.add(bau.kiste(1.12, 0.92, 0.1, '#3a0f10', { rund: 0.05, pos: [0, 0.34 + 0.47, vz] }), bau.kiste(1.32, 0.12, 0.16, GOLD, { rund: 0.04, metall: 0.4, pos: [0, 0.34 + 0.96, vz + 0.02] }));
    for (let i = 0; i < 4; i++) g.add(bau.kiste(0.22, 0.2, 0.1, '#fff8e8', { rund: 0.04, pos: [-0.39 + i * 0.26, 0.34 + 0.81, vz + 0.06] })); for (let i = 0; i < 3; i++) g.add(bau.kiste(0.24, 0.17, 0.1, '#fff8e8', { rund: 0.04, pos: [-0.28 + i * 0.28, 0.34 + 0.1, vz + 0.06] }));
    // Augen = Fenster
    const augen = []; for (const sx of [-1, 1]) { const a = new THREE.Group(); a.position.set(sx * 0.82, 0.34 + 1.47, vz + 0.02); a.add(leg(bau.zylinder(0.36, 0.36, 0.1, GOLD, { segmente: 20, metall: 0.4 }), 0, 0, 0, PI / 2), leg(bau.zylinder(0.3, 0.3, 0.12, '#fffdf4', { segmente: 20, leuchten: 0.25 }), 0, 0, 0.02, PI / 2)); const p = new THREE.Group(); p.add(leg(bau.zylinder(0.15, 0.15, 0.04, '#c98a12', { segmente: 16 }), 0, 0, 0.1, PI / 2), leg(bau.zylinder(0.085, 0.085, 0.05, '#1d120a', { segmente: 14 }), 0, 0, 0.115, PI / 2), leg(bau.kugel(0.03, '#ffffff', { detail: 1, leuchten: 0.6 }), 0.05, 0.06, 0.14)); a.add(p); g.add(a); augen.push([a, p, sx]); }
    const s = schwanz(ctx, o.fell, 15, 0.42, 0.24); s.gruppe.position.set(1.15, 0.4, -t / 2 - 0.3); g.add(s.gruppe);
    const fahne = bau.kiste(0.9, 0.5, 0.03, '#ffcf3a', { rund: 0.01 }); fahne.position.set(0.52, 0.05, 0); s.ende.add(fahne);
    let erw = o.offen; g.userData.offen_standard = o.offen; g.userData.oeffnen = (k) => { erw = k; }; g.userData.tick = (z) => { s.bewege(z, 0.34); const u = sanft(erw), blick = u > 0.5 ? 0 : 0.11 * Math.sign(Math.sin(z * 2.6)) * Math.min(1, Math.abs(Math.sin(z * 2.6)) * 4); for (const [a, p, sx] of augen) { a.scale.setScalar(1 + 0.42 * u); p.position.x = blick; p.scale.setScalar(1 - 0.45 * u); void sx; } fahne.rotation.y = 0.35 * Math.sin(z * 4); };
    return keineVerdeckung(g);
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.tick(t); },
});

// ---------------------------------------------------------------- Verwandlungstiere (Spatz, Habicht, Fisch, Reiher)
registriereRequisit({
  name: 'verwandeltier', aliase: ['shapeshift_animal'],
  beschreibung: 'Verwandeltes Tier für die Verwandlungs-Jagd: „art“ spatz | habicht | fisch | reiher (0.5–1.6 m, Ursprung = Mitte, schaut nach +Z). Der Affenkönig behält immer seinen Affenschwanz („schwanz“); der General hat ein drittes Auge („drittes_auge“). Vögel flattern, Fische schlängeln. Mit dem Effekt „bewegen“ fliegen lassen.',
  groesse: 1, parameter: { art: W(['spatz', 'habicht', 'fisch', 'reiher'], 'spatz', 'welches Tier'), schwanz: B(false, 'Affenschwanz (verrät den Affenkönig)'), drittes_auge: B(false, 'drittes Auge auf der Stirn (der General)'), farbe: { typ: 'text', max_laenge: 12, standard: '', beschreibung: 'Hauptfarbe (#rrggbb; leer = typisch)' }, fell: F('#b8732f', 'Farbe des Affenschwanzes'), flug: Z(0, 4, 1, 'Flatter-Tempo (0 = Gleiten)') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(); g.add(q);
    const T = { spatz: { f: '#c08048', h: '#ffe0b4', k: 0.5, s: '#ffa62b', auge: '#7a3f00' }, habicht: { f: '#5b4636', h: '#e9dcc4', k: 1.25, s: '#f2b632', auge: '#1f7fd0' }, fisch: { f: '#f28a2e', h: '#ffd9a0', k: 0.62, s: '#ff6a3a', auge: '#7a3f00' }, reiher: { f: '#dfe7f2', h: '#ffffff', k: 1.3, s: '#f2a02e', auge: '#1f7fd0' } }[o.art];
    const f = o.farbe || T.f, k = T.k, fl = [], ku = (r, x, y, z, fa, e) => leg(bau.kugel(r, fa, { detail: 2, rau: 0.85, ...e }), x, y, z), augen = (y, z, x = 0.17) => { for (const s of [-1, 1]) q.add(ku(0.085, s * x, y, z, '#ffffff', { rau: 0.3 }), ku(0.05, s * (x + 0.02), y, z + 0.055, T.auge, { rau: 0.3 }), leg(bau.kiste(0.13, 0.03, 0.03, hellig(f, -0.35), { rund: 0.01 }), s * x, y + 0.1, z + 0.05, 0, 0, s * (o.drittes_auge ? 0.45 : -0.12))); if (o.drittes_auge) q.add(ku(0.075, 0, y + 0.2, z + 0.0, '#ffffff', { leuchten: 0.5 }), ku(0.045, 0, y + 0.2, z + 0.06, '#19b8ff', { leuchten: 1.2, leucht_farbe: '#19b8ff' })); };
    const fluegel = (b, l, y, z) => { for (const s of [-1, 1]) { const w = new THREE.Group(); w.position.set(s * 0.24, y, z); w.add(leg(bau.kiste(b, 0.06, l, f, { rund: 0.03 }), s * b / 2, 0, 0), leg(bau.kiste(b * 0.55, 0.05, l * 0.72, hellig(f, -0.16), { rund: 0.02 }), s * b * 1.02, 0, -l * 0.12)); q.add(w); fl.push([w, s]); } };
    if (o.art === 'fisch') {
      q.add(leg(bau.kiste(0.34, 0.6, 1.0, f, { rund: 0.15, rau: 0.5 }), 0, 0, 0), leg(bau.kiste(0.3, 0.24, 0.82, T.h, { rund: 0.1 }), 0, -0.2, 0.05), leg(bau.kiste(0.06, 0.3, 0.46, T.s, { rund: 0.02 }), 0, 0.4, -0.05, -0.25)); for (const s of [-1, 1]) { const w = new THREE.Group(); w.position.set(s * 0.17, -0.06, 0.12); w.add(leg(bau.kiste(0.3, 0.05, 0.22, T.s, { rund: 0.02 }), s * 0.14, 0, 0, 0, 0, s * -0.3)); q.add(w); fl.push([w, s]); }
      augen(0.12, 0.42, 0.15); if (!o.schwanz) q.add(leg(bau.kiste(0.06, 0.62, 0.34, T.s, { rund: 0.03 }), 0, 0.02, -0.62));
    } else {
      const lang = o.art === 'reiher'; q.add(ku(0.36, 0, 0, 0, f), ku(0.27, 0, -0.1, 0.1, T.h)); if (lang) { q.add(leg(bau.kiste(0.13, 0.62, 0.13, f, { rund: 0.05 }), 0, 0.42, 0.3, 0.35), ku(0.21, 0, 0.78, 0.44, f), leg(bau.kiste(0.08, 0.07, 0.72, T.s, { rund: 0.02 }), 0, 0.74, 0.92)); for (const s of [-1, 1]) q.add(leg(bau.kiste(0.05, 0.9, 0.05, '#4a5a78', { rund: 0.02 }), s * 0.1, -0.6, -0.12, 0.35)); augen(0.84, 0.58, 0.12); } else { q.add(ku(0.27, 0, 0.3, 0.24, f), leg(bau.kiste(0.12, 0.1, o.art === 'habicht' ? 0.26 : 0.17, T.s, { rund: 0.03 }), 0, 0.24, 0.55, o.art === 'habicht' ? 0.35 : 0)); augen(0.36, 0.42, 0.13); }
      fluegel(lang ? 0.72 : o.art === 'habicht' ? 0.86 : 0.42, lang ? 0.5 : o.art === 'habicht' ? 0.62 : 0.36, 0.06, -0.02); if (!o.schwanz) q.add(leg(bau.kiste(0.3, 0.05, 0.42, hellig(f, -0.2), { rund: 0.02 }), 0, 0.02, -0.5));
    }
    let sw = null; if (o.schwanz) { sw = schwanz(ctx, o.fell, 8, 0.17, 0.09); sw.gruppe.position.set(0, 0.04, o.art === 'fisch' ? -0.48 : -0.32); sw.gruppe.rotation.x = -1.15; q.add(sw.gruppe); }
    q.scale.setScalar(k); g.userData.tick = (t) => { const v = o.art === 'fisch' ? 9 : { spatz: 26, habicht: 13, reiher: 9 }[o.art] * o.flug, a = o.art === 'fisch' ? 0.35 : o.art === 'spatz' ? 0.8 : 0.62; for (const [w, s] of fl) w.rotation.z = s * (0.12 + a * Math.sin(t * v)); if (o.art === 'fisch') q.rotation.y = 0.2 * Math.sin(t * 9); else q.position.y = -0.05 * Math.sin(t * v) * k; if (sw) sw.bewege(t, 0.9); };
    return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.tick(t); },
});

// ---------------------------------------------------------------- Wurfring
registriereRequisit({
  name: 'wurfring', aliase: ['magic_ring', 'diamantring'], beschreibung: 'Goldener Zauber-Ring (0.8 m), der sich im Flug dreht und leuchtet – trifft den Affenkönig von hinten am Kopf. Mit „bewegen“ werfen.', groesse: 0.8,
  parameter: { farbe: F('#ffd24a', 'Farbe'), drehen: Z(0, 12, 5, 'Umdrehungen je Sekunde') },
  baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(); q.add(bau.torus(0.34, 0.07, o.farbe, { metall: 0.5, rau: 0.25, leuchten: 0.45 }), bau.torus(0.34, 0.03, '#fff6d0', { leuchten: 1.0 })); g.add(q); g.userData.tick = (t) => { q.rotation.set(1.2, 0, t * o.drehen * 2 * PI); q.rotation.y = 0.35 * Math.sin(t * o.drehen * 2 * PI); }; return keineVerdeckung(g); },
  animiere: (g, t) => { grundzustand(g, t); g.userData.tick(t); },
});

// ---------------------------------------------------------------- Kriegsfahne mit Text
registriereRequisit({
  name: 'kriegsfahne', aliase: ['war_flag', 'banner_text'], beschreibung: 'Hohe goldene Stange (4.2 m) mit wehender Fahne und Text (bis 3 Zeilen, „|“ trennt), z. B. „EQUAL TO|HEAVEN“.', groesse: 4.2,
  parameter: { text: { typ: 'text', max_laenge: 48, standard: 'EQUAL TO|HEAVEN', beschreibung: 'Text, „|“ = neue Zeile' }, farbe: F('#d62f28', 'Fahne'), textfarbe: F('#ffe27a', 'Schrift'), breite: Z(0.8, 4, 2.3, 'Fahnenbreite'), hoehe: Z(0.6, 3, 1.5, 'Fahnenhöhe'), offen: Z(0, 1, 1, 'Schrift: 0 = leer, 1 = fertig – mit „oeffnen“ wird sie von links nach rechts gemalt') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), N = 28, geo = new THREE.PlaneGeometry(o.breite, o.hoehe, N, 1), geoT = new THREE.BufferGeometry(); geoT.setAttribute('position', geo.attributes.position); geoT.setAttribute('normal', geo.attributes.normal); geoT.setAttribute('uv', geo.attributes.uv); geoT.setIndex(geo.index); const tuch = (tex, dz) => { const m = new THREE.Mesh(tex ? geoT : geo, new THREE.MeshStandardMaterial({ map: tex || null, color: tex ? '#ffffff' : o.farbe, side: THREE.DoubleSide, roughness: 0.8, transparent: !!tex, alphaTest: tex ? 0.3 : 0 })); m.position.set(o.breite / 2 + 0.04, 4.0 - o.hoehe / 2, dz); m.castShadow = !tex; return m; };
    const z = String(o.text).split('|').slice(0, 3), H = 1024 * o.hoehe / o.breite;
    const tex = bau.canvasTextur(`kriegsfahne|${o.text}|${o.textfarbe}|${o.breite}|${o.hoehe}`, 1024, Math.round(H), (x, b, h) => { x.clearRect(0, 0, b, h); x.fillStyle = o.textfarbe; x.strokeStyle = o.textfarbe; x.lineWidth = 16; x.strokeRect(34, 34, b - 68, h - 68); const zh = (h - 130) / z.length; x.textAlign = 'center'; x.textBaseline = 'middle'; z.forEach((s, i) => { let fs = zh * 0.9; x.font = `${fs}px "Lilita One", sans-serif`; const w = x.measureText(s).width; if (w > b - 150) { fs *= (b - 150) / w; x.font = `${fs}px "Lilita One", sans-serif`; } x.fillText(s, b / 2, 65 + zh * (i + 0.53)); }); });
    const a = tuch(null, 0), c = tuch(tex, 0.022); g.add(leg(bau.zylinder(0.06, 0.06, 4.2, GOLD, { segmente: 10, metall: 0.4, rau: 0.35 }), 0, 2.1, 0), leg(bau.kugel(0.13, GOLD, { detail: 2, metall: 0.4 }), 0, 4.25, 0), a, c);
    g.userData.offen_standard = o.offen; g.userData.oeffnen = (k) => { geoT.setDrawRange(0, 6 * Math.round(klemm(k) * N)); }; const p0 = Float32Array.from(geo.attributes.position.array); g.userData.tick = (t) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const u = p0[i * 3] / o.breite + 0.5; p.setZ(i, 0.2 * u * Math.sin(u * 7 - t * 7)); } p.needsUpdate = true; geo.computeVertexNormals(); }; return keineVerdeckung(g);
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.tick(t); },
});

// ---------------------------------------------------------------- Augenpaar im Dunkeln
registriereRequisit({
  name: 'augenpaar', aliase: ['eyes_in_the_dark'], beschreibung: 'Zwei leuchtende Augen, die im Dunkeln aufgehen (Effekt „oeffnen“; schließen mit zu=true = blinzeln). Ursprung = Mitte zwischen den Augen, schauen nach +Z.', groesse: 0.7,
  parameter: { farbe: F('#ffb81f', 'Augenfarbe'), abstand: Z(0.1, 4, 0.36, 'Abstand der Augenmitten'), offen: Z(0, 1, 0, 'Grundzustand'), boese: Z(0, 1, 0.35, 'Schräge der Lider'), schwanken: Z(0, 1, 0.3, 'leichtes Schweben') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(), L = []; g.add(q); const r = o.abstand * 0.36;
    for (const s of [-1, 1]) { const a = new THREE.Group(); a.position.x = s * o.abstand / 2; a.rotation.z = -s * 0.45 * o.boese; const e = new THREE.Mesh(new THREE.CircleGeometry(r, 28), new THREE.MeshBasicMaterial({ color: o.farbe, toneMapped: false })), i = new THREE.Mesh(new THREE.CircleGeometry(r * 0.62, 24), new THREE.MeshBasicMaterial({ color: '#fff2b0', toneMapped: false })), p = new THREE.Mesh(new THREE.CircleGeometry(r * 0.27, 20), new THREE.MeshBasicMaterial({ color: '#120700' })); e.scale.y = 0.78; i.scale.y = 0.86; i.position.z = 0.004; p.position.z = 0.008; p.scale.y = 1.5; a.add(e, i, p); q.add(a); L.push(a); }
    g.userData.offen_standard = o.offen; g.userData.oeffnen = (k) => { for (const a of L) { a.scale.y = Math.max(0.001, sanft(k)); a.visible = k > 0.02; } }; g.userData.tick = (t) => { q.position.y = 0.02 * o.schwanken * Math.sin(t * 1.7); }; void bau; return keineVerdeckung(g);
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.tick(t); },
});

// ---------------------------------------------------------------- Handlinien im Boden (früher Hinweis)
const linie = (THREE, pkt, b, mat) => { const c = new THREE.CatmullRomCurve3(pkt.map((p) => new THREE.Vector3(p[0], 0, p[1]))), n = 40, v = [], ix = []; for (let i = 0; i <= n; i++) { const u = i / n, p = c.getPoint(u), t = c.getTangent(u), w = b * Math.sin(PI * klemm(u * 0.96 + 0.02)) ** 0.5; v.push(p.x - t.z * w, 0, p.z + t.x * w, p.x + t.z * w, 0, p.z - t.x * w); if (i < n) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); return new THREE.Mesh(g, mat); };
registriereRequisit({
  name: 'handlinien', aliase: ['palm_lines'], beschreibung: 'Drei lange, geschwungene Rillen im Boden (3.6 m), die ganz leicht pulsieren wie warme Haut – man ahnt nicht, dass es Handlinien sind (früher Hinweis in Monkey King 3). Flach auf den Boden legen.', groesse: 3.6,
  parameter: { farbe: F('#b06a3a', 'Farbe der Rillen'), puls: Z(0, 2, 1, 'Stärke des Pulsierens'), glut: F('#ff9a4a', 'Farbe des warmen Schimmers') },
  baue(ctx, o) { const { THREE } = ctx, g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: o.farbe, emissive: o.glut, emissiveIntensity: 0.2, roughness: 1, side: THREE.DoubleSide }); g.add(linie(THREE, [[-1.8, -0.3], [-0.9, -0.62], [0.2, -0.55], [1.2, -0.1], [1.7, 0.5]], 0.05, m), linie(THREE, [[-1.8, -0.1], [-0.8, 0.05], [0.3, 0.35], [1.1, 0.95]], 0.045, m), linie(THREE, [[-1.6, 0.05], [-1.1, 0.5], [-0.75, 1.1], [-0.65, 1.7]], 0.055, m)); g.position.y = 0.012; const w = new THREE.Group(); w.add(g); w.userData.tick = (t) => { const s = Math.max(0, Math.sin(t * 5.2)) ** 6 + 0.7 * Math.max(0, Math.sin(t * 5.2 - 1.0)) ** 6; m.emissiveIntensity = 0.12 + 0.95 * o.puls * s; }; return keineVerdeckung(w); },
  animiere: (g, t) => { grundzustand(g, t); g.userData.tick(t); },
});

// ---------------------------------------------------------------- Himmel mit Fingerabdruck
registriereRequisit({
  name: 'fingerhimmel', aliase: ['fingerprint_sky'], beschreibung: 'Riesiger Fingerabdruck am Himmel (leuchtende Rillen, wächst mit dem Effekt „oeffnen“ von innen nach außen auf). Groß und weit weg hinstellen („breite“ 40–120 m), schaut nach +Z.', groesse: 60,
  parameter: { breite: Z(1, 400, 60, 'Durchmesser in Metern'), farbe: F('#ffcf6a', 'Farbe der Rillen'), offen: Z(0, 1, 0, 'Grundzustand'), staerke: Z(0.1, 1, 0.8, 'Deckkraft') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), tex = bau.canvasTextur(`fingerhimmel|${o.farbe}`, 1024, 1024, (x, b) => { x.clearRect(0, 0, b, b); x.strokeStyle = o.farbe; x.lineCap = 'round'; const c = b / 2; for (let i = 0; i < 17; i++) { const R = 18 + i * 27; x.lineWidth = 11 - i * 0.12; x.beginPath(); for (let k = 0; k <= 220; k++) { const a = (k / 220) * 2 * PI, luecke = Math.sin(a * 3 + i * 2.3) > 0.985; const rr = R * (1 + 0.05 * Math.sin(a * 2 + 0.6 + i * 0.12) + 0.025 * Math.sin(a * 5 + i)), px = c + rr * 0.8 * Math.cos(a) + 6 * Math.sin(i), py = c + rr * 1.02 * Math.sin(a) + (a < PI ? i * 1.5 : 0) + 16; if (k === 0 || luecke) x.moveTo(px, py); else x.lineTo(px, py); } x.stroke(); } });
    const u = { map: { value: tex }, k: { value: o.offen }, s: { value: o.staerke } }, m = new THREE.Mesh(new THREE.PlaneGeometry(o.breite, o.breite), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: 'uniform sampler2D map; uniform float k; uniform float s; varying vec2 v; void main(){ vec4 c = texture2D(map, v); float d = length((v - 0.5) * vec2(1.2, 1.0)) * 2.0; float a = c.a * (1.0 - smoothstep(k * 1.25 - 0.22, k * 1.25, d)) * s * (1.0 - smoothstep(0.78, 1.0, d)); gl_FragColor = vec4(c.rgb * a, a); }' }));
    g.add(m); g.userData.offen_standard = o.offen; g.userData.oeffnen = (q) => { u.k.value = q; }; return keineVerdeckung(g);
  },
  animiere: grundzustand,
});

// ---------------------------------------------------------------- Der Himmelspalast auf einer Riesenhand
registriereRequisit({
  name: 'palmhimmel', aliase: ['heaven_in_palm'], beschreibung: 'Der ganze Himmel – Platz, Palast, Wölkchen, Fähnchen – winzig klein auf einer riesigen, golden leuchtenden offenen Hand (20 m breit, Finger ragen hinten wie fünf Säulen hoch). Ursprung = Mitte der Handfläche.', groesse: 20,
  parameter: { farbe: F('#f2b84a', 'Hand'), glut: Z(0, 2, 0.35, 'Leuchten der Hand'), schliessen: Z(0, 1, 0, 'Grundzustand: 1 = Finger biegen sich über den Palast'), palast: B(true, 'Palast auf der Hand'), abdruck: Z(0, 1.5, 0.8, 'Fingerabdrücke und Handlinien: Leuchtstärke (0 = aus)') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), M = { rau: 0.6, leuchten: o.glut, leucht_farbe: '#ff9d2e' }, FI = [], fa = o.farbe;
    const druck = bau.canvasTextur('fingerkuppe|v1', 512, 640, (x, b, h) => { x.clearRect(0, 0, b, h); x.lineCap = 'round'; for (const [f, br] of [['rgba(150,62,8,0.95)', 15], ['rgba(255,236,170,1)', 6]]) { x.strokeStyle = f; for (let i = 0; i < 11; i++) { const R = 14 + i * 24; x.lineWidth = br; x.beginPath(); for (let k = 0; k <= 160; k++) { const a = (k / 160) * 2 * PI, l = Math.sin(a * 3 + i * 2.1) > 0.97, rr = R * (1 + 0.06 * Math.sin(a * 2 + 0.5 + i * 0.15)), px = b / 2 + rr * 0.92 * Math.cos(a) + 5 * Math.sin(i), py = h * 0.5 + rr * 1.16 * Math.sin(a); if (k === 0 || l) x.moveTo(px, py); else x.lineTo(px, py); } x.stroke(); } } }), dm = new THREE.MeshBasicMaterial({ map: druck, transparent: true, opacity: Math.min(1, o.abdruck), depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }), falte = bau.material('#b06a1e', { rau: 0.9, leuchten: 0.5 * o.abdruck, leucht_farbe: '#ff8a2a' });
    if (o.abdruck > 0) { const hm = new THREE.MeshStandardMaterial({ color: '#c06a1e', emissive: '#ff8a2a', emissiveIntensity: 0.9 * o.abdruck, side: THREE.DoubleSide, roughness: 1 }), q = (l) => l.map(([x, z]) => [x * 3.7, z * 3.4 + 1.6]); for (const [l, b] of [[[[-1.8, -0.3], [-0.9, -0.62], [0.2, -0.55], [1.2, -0.1], [1.7, 0.5]], 0.17], [[[-1.8, -0.1], [-0.8, 0.05], [0.3, 0.35], [1.1, 0.95]], 0.15], [[[-1.6, 0.05], [-1.1, 0.5], [-0.75, 1.1], [-0.65, 1.7]], 0.19]]) { const n = linie(THREE, q(l), b, hm); n.position.y = 0.1; g.add(n); } }
    g.add(leg(bau.kiste(15, 3.6, 14, fa, { rund: 1.2, ...M }), 0, -1.9, 0), leg(bau.kiste(12, 1.0, 9, hellig(fa, -0.05), { rund: 0.5, ...M }), 0, -0.45, 1.2), leg(bau.kiste(8.4, 3.2, 14, fa, { rund: 1.1, ...M }), 0, -2.6, 12));
    const finger = (x, z, ry, L, d, gk) => { const w = new THREE.Group(); w.position.set(x, -1.6, z); w.rotation.y = ry; let p = w; const G = []; for (let i = 0; i < 3; i++) { const q = new THREE.Group(); q.position.y = i ? L[i - 1] * 0.93 : 0; const k = bau.kiste(d * (1 - i * 0.07), L[i], d * (1 - i * 0.07), hellig(fa, i * 0.03), { rund: d * 0.32, ...M }); k.position.y = L[i] / 2; q.add(k); if (i === 2) q.add(leg(bau.kiste(d * 0.56, L[i] * 0.4, 0.2, hellig(fa, 0.2), { rund: 0.1, ...M }), 0, L[i] * 0.72, -d * 0.43)); if (o.abdruck > 0) { if (i === 2) { const e = new THREE.Mesh(new THREE.PlaneGeometry(d * 0.74, L[i] * 0.86), dm); e.position.set(0, L[i] * 0.52, d * (1 - i * 0.07) / 2 + 0.03); q.add(e); } else for (const u of [0.9, 0.97]) q.add(leg(new THREE.Mesh(new THREE.BoxGeometry(d * 0.7, 0.07, 0.05), falte), 0, L[i] * u, d * (1 - i * 0.07) / 2)); } p.add(q); G.push(q); p = q; } g.add(w); FI.push([G, gk]); };
    for (const [x, l] of [[-5.6, 0.82], [-1.95, 1.0], [1.75, 1.08], [5.4, 0.96]]) finger(x, -6.2, -x * 0.035, [5.4 * l, 4.4 * l, 3.4 * l], 3.1, 1); finger(8.2, 2.2, -1.25, [4.6, 4.0, 3.0], 3.0, 0.8);
    if (o.palast) { const p = pagode(ctx, { b: 3.4, t: 1.9, stufen: 3, h: 1.3, dach: '#e2a92b', wand: '#fff1dc' }); p.position.set(0, 0.1, -1.6); g.add(p); for (const s of [-1, 1]) { const q = pagode(ctx, { b: 1.5, t: 1.0, stufen: 2, h: 0.8, dach: '#1f8a86', wand: '#fff1dc' }); q.position.set(s * 3.4, 0.1, -0.6); g.add(q); }
      const L = []; for (let i = -4; i <= 4; i++) for (let j = 0; j <= 4; j++) L.push(K(0.86, 0.14, 0.86, i * 0.9, 0.02, j * 0.9 + 0.4, (i + j) % 2 ? '#fff4e2' : '#f3dfc4')); for (let i = 0; i < 60; i++) L.push(K(0.09, 0.2, 0.09, -3.4 + (i % 12) * 0.62, 0.16, 1.6 + Math.floor(i / 12) * 0.42, i % 3 ? '#cfd8e6' : '#3f7fe0')); g.add(wuerfel(ctx, L));
      const C = []; for (let i = 0; i < 34; i++) { const a = i * 2.4, d = 4.4 + r() * 1.8, s = 0.5 + r() * 0.7; C.push({ pos: [Math.sin(a) * d, 0.05 + r() * 0.3, Math.cos(a) * d * 0.8 + 0.6], s: [s * 1.3, s * 0.7, s] }); } g.add(instanzen(ctx, bau.kugel(1, '#ffffff', { detail: 2 }).geometry, bau.material('#ffffff', { rau: 1, leuchten: 0.25 }), C, { schatten: false })); }
    g.userData.offen_standard = o.schliessen; g.userData.oeffnen = (k) => { for (const [G, f] of FI) { G[0].rotation.x = (0.12 + 0.35 * k) * f; G[1].rotation.x = (0.2 + 0.62 * k) * f; G[2].rotation.x = (0.24 + 0.7 * k) * f; } }; return keineVerdeckung(g);
  },
  animiere: grundzustand,
});
