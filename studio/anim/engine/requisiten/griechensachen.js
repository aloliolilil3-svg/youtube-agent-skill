// Requisiten der Serie „Kratos“ (104): Lehm-Menschen, Titanen-Tor, Felsketten, Hammer, Feuerhalm, Feuerdorf. Eigene Entwürfe.
import { registriereRequisit } from '../registry.js';
import { grundzustand, keineVerdeckung } from '../bibliothek/teile.js';
import { K, wuerfel, PI, pick } from '../bibliothek/sagen.js';
import { hellig } from '../farben.js';
const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung });
const F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung });
const B = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung });
const punktlicht = (ctx, g, pos, { farbe, basis, weite }) => { const l = new ctx.THREE.PointLight(farbe, basis, weite, 1.2); l.position.set(...pos); g.add(l); return l; };
const klemm = (x) => Math.max(0, Math.min(1, x)), sanft = (k) => { const x = klemm(k); return x * x * (3 - 2 * x); };

// ---------------------------------------------------------------- Lehm-Menschen (Prometheus formt sie)
registriereRequisit({
  name: 'lehmmenschen', aliase: ['mud_people', 'clay_people'], groesse: 0.5,
  beschreibung: 'Gruppe winziger Menschen aus Lehm (0.42 m) mit Punkt-Augen, in Reihen. „leben“ 0 = steife Figuren, 1 = sie hüpfen und winken (mit „oeffnen“ werden sie nacheinander lebendig: springen hoch und bekommen helle Augen). „frieren“ = sie zittern eng beisammen und werden blau. Ursprung = Boden.',
  parameter: { anzahl: { typ: 'ganzzahl', min: 1, max: 40, standard: 7, beschreibung: 'wie viele' }, breite: Z(0.3, 12, 2.4, 'Breite der Gruppe (m)'), tiefe: Z(0, 8, 0.7, 'Tiefe der Gruppe (m)'), leben: Z(0, 1, 0, '0 = Lehmfiguren, 1 = lebendig'), frieren: B(false, 'zittern und blau'), jubel: B(false, 'Arme hoch und hüpfen'), farbe: F('#a8683f', 'Lehm'), krumm: B(false, 'die erste Figur ist schief und dick geraten (Kratos’ erster Versuch)') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), T = [];
    for (let i = 0; i < o.anzahl; i++) {
      const f = o.frieren ? pick(r, ['#8f9fc0', '#7f92b8', '#9aa9c8']) : hellig(o.farbe, (r() - 0.5) * 0.14), m = bau.material(f, { rau: 0.95 }), q = new THREE.Group(), innen = new THREE.Group(), kr = o.krumm && i === 0;
      const kl = (b, h, t, x, y, z) => { const e = bau.kiste(b, h, t, f, { rund: 0.03, material: m }); e.position.set(x, y, z); return e; };
      innen.add(kl(kr ? 0.24 : 0.15, 0.17, 0.11, 0, 0.19, 0), kl(0.06, 0.12, 0.07, -0.045, 0.06, 0), kl(0.06, kr ? 0.08 : 0.12, 0.07, 0.045, 0.06, 0), kl(kr ? 0.25 : 0.19, 0.17, 0.17, kr ? 0.04 : 0, 0.365, 0));
      const arme = [-1, 1].map((s) => { const a = new THREE.Group(); a.position.set(s * (kr ? 0.14 : 0.1), 0.26, 0); a.add(kl(0.05, 0.15, 0.06, 0, -0.06, 0)); innen.add(a); return a; });
      const augen = [-1, 1].map((s) => { const e = bau.kiste(0.026, 0.04, 0.012, '#1d1410', { rund: 0.005 }); e.position.set(s * 0.042 + (kr ? 0.04 : 0), 0.375, 0.087); innen.add(e); return e; });
      const mund = bau.kiste(0.055, 0.014, 0.012, '#1d1410', { rund: 0.004 }); mund.position.set(kr ? 0.04 : 0, 0.32, 0.087); innen.add(mund);
      if (kr) innen.rotation.z = -0.16; q.add(innen); const n = o.anzahl, sp = Math.max(1, Math.ceil(Math.sqrt((n * o.breite) / Math.max(0.35, o.tiefe)))), re = Math.ceil(n / sp), a = i % sp, b = Math.floor(i / sp), inR = Math.min(sp, n - b * sp);
      q.position.set(n === 1 ? 0 : ((a + 0.5) / inR - 0.5) * o.breite + (r() - 0.5) * 0.06, 0, re > 1 ? (0.5 - (b + 0.5) / re) * o.tiefe + (r() - 0.5) * 0.08 : 0); q.rotation.y = (r() - 0.5) * 0.5; q.scale.setScalar(0.9 + r() * 0.25); g.add(q); T.push({ q, innen, arme, augen, mund, ph: r() * 6, i, kr });
    }
    g.userData.T = T; g.userData.o = o; g.userData.offen_standard = o.leben; g.userData.oeffnen = (k) => { g.userData.k = k; }; g.userData.k = o.leben; return g;
  },
  animiere(g, t) {
    grundzustand(g, t); g.userData.lebt = (zeit) => {
      const { T, o, k } = g.userData; for (const e of T) {
        const l = sanft(k * (1 + 0.6) - 0.6 * (e.i / Math.max(1, T.length))), hu = (l > 0.02 && l < 0.98 ? Math.sin(l * PI) * 0.4 : 0) + (o.jubel ? Math.abs(Math.sin(zeit * 7 + e.ph)) * 0.16 : l * Math.abs(Math.sin(zeit * 3.4 + e.ph)) * 0.05);
        e.innen.position.set(o.frieren ? Math.sin(zeit * 38 + e.ph) * 0.012 : 0, o.frieren ? 0 : hu, 0); const auf = o.jubel ? 2.7 : l * (1.3 + 1.2 * Math.max(0, Math.sin(zeit * 2.2 + e.ph)));
        e.arme[0].rotation.set(o.frieren ? -1.2 : 0, 0, o.frieren ? 0.75 : -auf + Math.sin(zeit * 9 + e.ph) * 0.25 * l); e.arme[1].rotation.set(o.frieren ? -1.2 : 0, 0, o.frieren ? -0.75 : (o.jubel ? auf : l * 0.3)); const bl = (zeit * 0.4 + e.ph) % 1 < 0.05 && l > 0.5 ? 0.15 : 1; for (const a of e.augen) a.scale.set(1 + 0.3 * l, (1 + 0.3 * l) * bl, 1); e.mund.scale.set(1, 1 + 2.2 * (o.jubel ? 1 : l * 0.6), 1);
      }
    }; g.userData.zeit_t = t; g.userData.lebt(t);
    const alt = g.userData.oeffnen; if (!g.userData.verbunden) { g.userData.verbunden = true; g.userData.oeffnen = (k) => { alt(k); if (g.userData.lebt) g.userData.lebt(g.userData.zeit_t || 0); }; }
  },
});

// ---------------------------------------------------------------- Titanen-Tor (Tartaros)
registriereRequisit({
  name: 'titanentor', aliase: ['titan_prison', 'tartarus_gate'], groesse: 9,
  beschreibung: 'Riesiges Bronze-Doppeltor des Titanen-Gefängnisses (8 m breit, 9 m hoch) in einem Felsrahmen, mit Nieten und Querriegel. „offen“ 1 = Flügel weit auf (dahinter glüht es), 0 = zu; Effekt „oeffnen“ bewegt es. „beulen“ = so viele Faustabdrücke von innen drücken sich vor. Ursprung = Boden Mitte, schaut nach +Z.',
  parameter: { offen: Z(0, 1, 0, '0 = zu, 1 = auf'), beulen: { typ: 'ganzzahl', min: 0, max: 6, standard: 0, beschreibung: 'Beulen von innen' }, glut: Z(0, 2, 1, 'Leuchten hinter dem Tor'), riegel: B(true, 'Querriegel davor') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = [], f = ['#3d3444', '#4a4052', '#332b3a'];
    for (let y = 0; y < 11; y += 1.5) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) L.push(K(1.8, 1.55, 2.2 + r() * 0.8, s * (5 + i * 1.6), y - 0.2, -0.4 + r() * 0.4, pick(r, f), (r() - 0.5) * 8)); for (let x = -7; x <= 7; x += 1.9) for (let k = 0; k < 2; k++) L.push(K(2, 1.7, 2.6 + r() * 0.6, x, 9.2 + k * 1.5, -0.3 + r() * 0.4, pick(r, f), (r() - 0.5) * 8)); g.add(wuerfel(ctx, L, { rau: 0.95 }));
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 9.4), bau.material('#ff5a1a', { leuchten: 0.9 * o.glut, leucht_farbe: '#ff4a12', rau: 1, eigen: true })); gl.position.set(0, 4.6, -1.25); g.add(gl);
    const fl = [-1, 1].map((s) => {
      const q = new THREE.Group(); q.position.set(s * 4.05, 0, 0); const P = [K(4.02, 9.1, 0.42, -s * 2.02, 0, 0, '#8a6034')], N = [];
      for (const y of [0.35, 3.0, 5.7, 8.35]) P.push(K(4.0, 0.42, 0.6, -s * 2.02, y, 0, '#b07c42')); for (const x of [0.25, 3.78]) P.push(K(0.42, 9.1, 0.58, -s * x, 0, 0, '#b07c42'));
      for (const y of [0.56, 3.21, 5.91, 8.56]) for (let i = 0; i < 5; i++) N.push({ pos: [-s * (0.45 + i * 0.8), y, 0.33], s: [0.17, 0.17, 0.12], rot: 45, farbe: '#e0ac62' });
      q.add(wuerfel(ctx, P, { rau: 0.42, metall: 0.5, rund: 0.03 }), wuerfel(ctx, N, { rau: 0.35, metall: 0.55 })); const ring = bau.torus(0.42, 0.08, '#e0ac62', { metall: 0.5, rau: 0.35 }); ring.position.set(-s * 3.3, 4.2, 0.42); q.add(ring); g.add(q); return q;
    });
    const be = [[-1, 2.2, 4.6], [1, 1.8, 2.2], [1, 2.4, 6.9], [-1, 1.7, 7.2], [-1, 2.5, 1.9], [1, 2.6, 4.7]].slice(0, o.beulen).map(([s, x, y]) => { const q = new THREE.Group(); for (let i = 0; i < 4; i++) { const e = bau.kiste(0.3, 0.55, 0.5, '#a06f3b', { rund: 0.1, metall: 0.5, rau: 0.4 }); e.position.set((i - 1.5) * 0.31, 0, 0); q.add(e); } const d = bau.kiste(0.95, 0.26, 0.42, '#a06f3b', { rund: 0.1, metall: 0.5, rau: 0.4 }); d.position.set(0.1, -0.38, 0); q.add(d); q.position.set(-s * x, y, 0.3); q.rotation.z = (x - 2) * 0.6; fl[s < 0 ? 0 : 1].add(q); return q; });
    const ri = bau.kiste(6.4, 0.55, 0.42, '#d9a54f', { rund: 0.08, metall: 0.55, rau: 0.35 }); ri.position.set(0, 4.75, 0.55); ri.visible = o.riegel; g.add(ri);
    g.userData.offen_standard = o.offen; g.userData.oeffnen = (k) => { const s = klemm(k); fl[0].rotation.y = -1.75 * s; fl[1].rotation.y = 1.75 * s; ri.visible = o.riegel && s < 0.03; gl.material.emissiveIntensity = 0.9 * o.glut * (0.25 + 0.75 * s); }; g.userData.oeffnen(o.offen); void be; return g;
  },
  animiere: (g, t) => { grundzustand(g, t); },
});

// ---------------------------------------------------------------- Kette von A nach B mit Schelle
registriereRequisit({
  name: 'felskette', aliase: ['chain', 'rock_chain'], groesse: 1,
  beschreibung: 'Dicke Kette aus eckigen Gliedern vom Ursprung (Ringöse) bis „zu“ (Versatz in m), hängt durch; am Ende eine Schelle fürs Handgelenk. „offen“ 1 = Schelle steht offen und die Kette hängt schlaff nach unten, 0 = straff und zu; Effekt „oeffnen“ bewegt es. „lang“ 0–1 (Grundstand) lässt sie nicht wachsen – dafür „wachsend“: dann schießt sie mit „oeffnen“ von 0 auf volle Länge.',
  parameter: { zu: { typ: 'vec3', standard: [1, -1, 0.3], beschreibung: 'Ende relativ zum Ursprung' }, farbe: F('#9aa2b4', 'Farbe'), glut: Z(0, 3, 0, 'Leuchten'), leucht: F('#ffb62e', 'Leuchtfarbe'), dicke: Z(0.2, 6, 1, 'Dicke'), durchhang: Z(0, 4, 0.15, 'Durchhang (m)'), offen: Z(0, 1, 0, '1 = Schelle offen, Kette schlaff'), wachsend: B(false, '„oeffnen“ zieht die Kette vom Ursprung bis zum Ende aus'), schelle: B(true, 'Schelle am Ende'), oese: B(true, 'Ringöse am Anfang') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), d = 0.055 * o.dicke, m = bau.material(o.farbe, { metall: 0.45, rau: 0.38, leuchten: o.glut, leucht_farbe: o.leucht }), E = new THREE.Vector3(...o.zu), len = E.length() + o.durchhang * 0.8, gl = 3.1 * d, n = Math.min(160, Math.max(2, Math.round(len / gl))), geo = bau.torus(d * 1.25, d * 0.42, o.farbe, { material: m }).geometry, G = [];
    for (let i = 0; i < n; i++) { const q = new THREE.Mesh(geo, m); q.scale.set(1.0, 1.55, 1.0); q.castShadow = true; g.add(q); G.push(q); }
    if (o.oese) { const p = bau.kiste(d * 5, d * 5, d * 1.6, o.farbe, { rund: d * 0.5, material: m }); g.add(p); }
    const s = new THREE.Group(), h = d * 3.1; if (o.schelle) { for (const v of [-1, 1]) { const q = new THREE.Group(); q.add(Object.assign(bau.kiste(h * 0.42, h * 1.15, h * 2.3, o.farbe, { rund: d * 0.4, material: m }))); q.children[0].position.x = v * h; const v2 = bau.kiste(h * 1.05, h * 1.15, h * 0.42, o.farbe, { rund: d * 0.4, material: m }); v2.position.set(v * h * 0.55, 0, h); q.add(v2); const v3 = v2.clone(); v3.position.z = -h; q.add(v3); s.add(q); } } g.add(s);
    const p = new THREE.Vector3(), p2 = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), S0 = new THREE.Vector3(E.x * 0.12, -E.length() * 0.95, 0.12 + Math.abs(E.z) * 0.3);
    const punkt = (u, k, z) => { const L = o.wachsend ? E : p2.lerpVectors(E, S0, k); return z.set(L.x * u, L.y * u - o.durchhang * 4 * u * (1 - u), L.z * u); };
    g.userData.offen_standard = o.offen; g.userData.oeffnen = (k0) => { const k = sanft(k0), e = o.wachsend ? k : 1; const a = new THREE.Vector3(), b = new THREE.Vector3(); G.forEach((q, i) => { const u = (i + 0.5) / n; q.visible = u <= e; punkt(u, k, a); punkt(Math.min(1, u + 0.02), k, b); q.position.copy(a); b.sub(a).normalize(); q.quaternion.setFromUnitVectors(up, b); q.rotateY(i % 2 ? PI / 2 : 0); }); punkt(o.wachsend ? Math.max(0.01, k) : 1, k, p); s.position.copy(p); s.visible = !o.wachsend || k > 0.02; if (s.children.length) { const w = o.wachsend ? 0 : k * 0.95; s.children[0].rotation.y = -w; s.children[1].rotation.y = w; } };
    g.userData.oeffnen(o.offen); return g;
  },
  animiere: (g, t) => { grundzustand(g, t); },
});

// ---------------------------------------------------------------- Hammer der Götter
registriereRequisit({
  name: 'berghammer', aliase: ['mountain_hammer', 'giant_hammer'], groesse: 1.6, griff: 'hand', halte_versatz: [0, -0.35, 0.05], halte_aussen: 0.08,
  beschreibung: 'Großer Kriegshammer: Holzstiel mit Lederband, Kopf aus einem Felsblock mit Bronzebändern. „groesse“ macht ihn riesig (das Kind schleppt ihn).',
  parameter: { stein: F('#6f7688', 'Farbe des Steins'), glut: Z(0, 2, 0, 'Leuchten der Bronze') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), br = { metall: 0.5, rau: 0.35, leuchten: o.glut, leucht_farbe: '#ff9a3a' }, a = (q, x, y, z = 0) => { q.position.set(x, y, z); g.add(q); };
    a(bau.zylinder(0.045, 0.05, 1.35, '#6b4327', { segmente: 10, rau: 0.8 }), 0, 0.66); for (let i = 0; i < 4; i++) a(bau.zylinder(0.056, 0.056, 0.05, '#3a2418', { segmente: 10 }), 0, 0.22 + i * 0.11); a(bau.kugel(0.075, '#c98a3a', { detail: 1, ...br }), 0, 0);
    a(bau.kiste(0.78, 0.44, 0.44, o.stein, { rund: 0.06, rau: 0.9 }), 0, 1.4); for (const x of [-0.27, 0.27]) a(bau.kiste(0.1, 0.48, 0.48, '#c98a3a', { rund: 0.03, ...br }), x, 1.4); a(bau.kiste(0.2, 0.52, 0.2, '#c98a3a', { rund: 0.04, ...br }), 0, 1.4);
    return g;
  },
  animiere: (g, t) => { grundzustand(g, t); },
});

// ---------------------------------------------------------------- Feuerhalm (gestohlene Glut im Fenchelstab)
registriereRequisit({
  name: 'feuerhalm', aliase: ['fire_stalk', 'fennel_stalk'], groesse: 0.9, griff: 'hand', halte_versatz: [0, -0.3, 0.05], halte_aussen: 0.05,
  beschreibung: 'Hohler grüner Stängel (Riesen-Fenchel), oben glimmt das gestohlene Götterfeuer als kantige Flamme mit warmem Licht. „flamme“ = Größe.',
  parameter: { flamme: Z(0, 4, 1, 'Größe der Flamme'), licht: Z(0, 3, 1, 'Stärke des Lichts') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), fl = []; const s = bau.zylinder(0.035, 0.045, 0.85, '#8fae52', { segmente: 8, rau: 0.8 }); s.position.y = 0.42; g.add(s); for (const y of [0.2, 0.45, 0.7]) { const k = bau.zylinder(0.05, 0.05, 0.03, '#6f8f3c', { segmente: 8 }); k.position.y = y; g.add(k); }
    if (o.flamme > 0) for (const [b, h, f, l] of [[0.17, 0.3, '#ff6a1a', '#ff4a0a'], [0.12, 0.24, '#ffa62e', '#ff8a1a'], [0.07, 0.17, '#fff0a8', '#ffd84a']]) { const q = bau.kiste(b * o.flamme, h * o.flamme, b * o.flamme, f, { rund: 0.02, leuchten: 1.1, leucht_farbe: l }); q.position.y = 0.86 + (h * o.flamme) / 2; keineVerdeckung(q); g.add(q); fl.push(q); }
    if (o.licht > 0 && o.flamme > 0) punktlicht(ctx, g, [0, 1.05, 0.12], { farbe: '#ffa24a', basis: 2.6 * o.licht, weite: 6 }); g.userData.fl = fl; return g;
  },
  animiere: (g, t) => { grundzustand(g, t); g.userData.fl.forEach((q, i) => { q.scale.y = 1 + 0.2 * Math.sin(t * (11 + i * 3) + i); q.rotation.y = 0.7 * i + 0.5 * Math.sin(t * 5 + i); }); },
});

// ---------------------------------------------------------------- Feuerdorf (die ersten Feuer der Menschen)
registriereRequisit({
  name: 'feuerdorf', aliase: ['first_fires'], groesse: 20,
  beschreibung: 'Viele kleine Feuer mit Hütten im dunklen Tal (für den Ort „erdnacht“): „offen“ 0 = alles dunkel, 1 = überall Feuer; Effekt „oeffnen“ zündet sie nacheinander von vorn nach hinten an, sodass die Erde wie ein Sternenhimmel aussieht. Ursprung = Talmitte am Boden.',
  parameter: { anzahl: { typ: 'ganzzahl', min: 4, max: 220, standard: 110, beschreibung: 'wie viele Feuer' }, offen: Z(0, 1, 0, 'Anteil der brennenden Feuer'), huetten: B(true, 'kleine Hütten daneben') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = [], P = [];
    for (let i = 0; i < o.anzahl; i++) { const u = (i + 0.5) / o.anzahl, z = 1 - u * 46, w = 3 + u * 30, x = (((i * 0.61803) % 1) - 0.5) * 2 * w, h = Math.max(0, Math.abs(x) - 7) * 0.09 + (z < -6 ? (-6 - z) * 0.075 : 0); if (z > -2.5 && Math.abs(x) < 1.3) continue; const y = h * (1 + 0.5 * Math.sin(x * 0.4) * Math.cos(z * 0.3)) + 0.02, s = 0.24 + r() * 0.12 + u * 0.3; P.push({ x, y, z, s, u: P.length }); if (o.huetten && i % 2 === 0) { const hx = x + (x < 0 ? -1 : 1) * 1.15; L.push(K(1, 0.6, 0.9, hx, y - 0.05, z - 0.3, '#7a5a3e'), K(1.2, 0.22, 1.1, hx, y + 0.52, z - 0.3, '#8f7442'), K(0.7, 0.2, 0.7, hx, y + 0.72, z - 0.3, '#a08650'), K(0.28, 0.4, 0.05, hx, y - 0.02, z + 0.16, '#2a1c14')); } }
    if (L.length) g.add(wuerfel(ctx, L, { rau: 0.95 }));
    const mk = (f, l) => { const q = new THREE.InstancedMesh(bau.kiste(1, 1, 1, '#ffffff', { rund: 0.12 }).geometry, bau.material(f, { leuchten: 1.25, leucht_farbe: l, rau: 1 }), P.length); q.frustumCulled = false; q.castShadow = false; g.add(keineVerdeckung(q)); return q; }, a = mk('#ff8a2a', '#ff5a10'), b = mk('#ffe08a', '#ffc23d'), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
    const pl = punktlicht(ctx, g, [0, 1.2, -1.5], { farbe: '#ff9a4a', basis: 0, weite: 12 });
    g.userData.zeit_t = 0; g.userData.offen_standard = o.offen; g.userData.oeffnen = (k) => { g.userData.k = k; const t = g.userData.zeit_t; pl.intensity = 5 * klemm(k * 4); P.forEach((p, i) => { const e = sanft((klemm(k) * 1.12 - i / P.length) / 0.12), fl = 1 + 0.18 * Math.sin(t * 9 + i * 2.1); Q.setFromAxisAngle(Y, i + t * 1.5); M.compose(V.set(p.x, p.y + p.s * 0.75 * e * fl, p.z), Q, S.set(p.s * e + 1e-4, p.s * 1.7 * e * fl + 1e-4, p.s * e + 1e-4)); a.setMatrixAt(i, M); M.compose(V.set(p.x, p.y + p.s * 0.5 * e, p.z + p.s * 0.1), Q, S.set(p.s * 0.62 * e + 1e-4, p.s * 1.15 * e * fl + 1e-4, p.s * 0.95 * e + 1e-4)); b.setMatrixAt(i, M); }); a.instanceMatrix.needsUpdate = b.instanceMatrix.needsUpdate = true; }; g.userData.oeffnen(o.offen); return g;
  },
  animiere: (g, t) => { g.userData.zeit_t = t; grundzustand(g, t); },
});

// ---------------------------------------------------------------- Säulenstück und Schale mit Styx-Wasser
registriereRequisit({
  name: 'saeulenstueck', aliase: ['broken_column'], groesse: 2,
  beschreibung: 'Einzelne griechische Marmorsäule (2 m) mit goldenem Kapitell, zum Umwerfen und Zerschlagen. Ursprung = Boden.',
  parameter: { hoehe: Z(0.5, 8, 1.5, 'Höhe des Schafts (m)') },
  baue(ctx, o) { const { THREE } = ctx, g = new THREE.Group(), s = 0.55, L = [K(1.25 * s, 0.2 * s, 1.25 * s, 0, 0, 0, '#e7dfd0'), K(1.05 * s, 0.18 * s, 1.05 * s, 0, 0.2 * s, 0, '#f7f3ea')]; for (let i = 0; i < 3; i++) { const h = o.hoehe / 3; L.push(K(0.8 * s, h * 0.98, 0.8 * s, 0, 0.38 * s + i * h, 0, i % 2 ? '#f1ece0' : '#f7f3ea'), K(0.87 * s, h * 0.98, 0.4 * s, 0, 0.38 * s + i * h, 0, '#e7dfd0'), K(0.4 * s, h * 0.98, 0.87 * s, 0, 0.38 * s + i * h, 0, '#e7dfd0')); } L.push(K(1.35 * s, 0.26 * s, 1.35 * s, 0, 0.54 * s + o.hoehe, 0, '#f7f3ea')); g.add(wuerfel(ctx, L, { rau: 0.65, rund: 0.03 }), wuerfel(ctx, [K(1.02 * s, 0.17 * s, 1.02 * s, 0, 0.38 * s + o.hoehe, 0, '#f0b83c')], { metall: 0.5, rau: 0.35 })); return g; },
  animiere: (g, t) => { grundzustand(g, t); },
});
registriereRequisit({
  name: 'wasserschale', aliase: ['oath_bowl'], groesse: 1.2,
  beschreibung: 'Goldene Schale auf einem Marmorfuß, gefüllt mit türkis leuchtendem Wasser des Totenflusses (für Schwüre der Götter). Ursprung = Boden.',
  parameter: { glut: Z(0, 2, 1, 'Leuchten des Wassers') },
  baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(); g.add(wuerfel(ctx, [K(0.7, 0.14, 0.7, 0, 0, 0, '#e7dfd0'), K(0.36, 0.72, 0.36, 0, 0.14, 0, '#f7f3ea'), K(0.56, 0.1, 0.56, 0, 0.86, 0, '#e7dfd0')], { rund: 0.05 })); const s = bau.zylinder(0.52, 0.28, 0.24, '#f0b83c', { segmente: 14, metall: 0.5, rau: 0.35 }); s.position.y = 1.08; const w = bau.zylinder(0.46, 0.46, 0.03, '#19c8b4', { segmente: 14, leuchten: 0.9 * o.glut, leucht_farbe: '#14e0c4' }); w.position.y = 1.2; g.add(s, w); return g; },
  animiere: (g, t) => { grundzustand(g, t); },
});
