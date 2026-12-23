// Weitere Requisiten der Sagen-Serien (093/094): Buch der Toten, zerbrechendes Schwert, Prunkwaffen des Drachenkönigs, Fischschwarm,
// wartende Geister, Sagen-Telefone. Eigene Entwürfe, rein zeitabhängig.
import { registriereRequisit } from '../registry.js';
import { grundzustand, keineVerdeckung, instanzen } from '../bibliothek/teile.js';
import { K, wuerfel, PI, pick } from '../bibliothek/sagen.js';
import { hellig } from '../farben.js';

const F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung }), Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung }), W = (werte, standard, beschreibung) => ({ typ: 'wahl', werte, standard, beschreibung });
const klemm = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), sanft = (u) => { const x = klemm(u); return x * x * (3 - 2 * x); };
const leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };

// ---------------------------------------------------------------- Buch der Toten
registriereRequisit({
  name: 'seelenbuch', aliase: ['book_of_the_dead', 'buch_der_toten'],
  beschreibung: 'Riesiges aufgeschlagenes Buch der Toten (1.7 m breit, Ursprung = Unterkante, zum Betrachter geneigt). Rechte Seite: großer Name („name“) mit Unterzeile („zeile“); „viele“ = beide Seiten voller Namen. Effekt „oeffnen“ zieht den roten Strich durch den Namen (0–1).',
  groesse: 1.7, griff: 'beide',
  parameter: { name: { typ: 'text', max_laenge: 24, standard: 'WUKONG', beschreibung: 'großer Name rechts' }, zeile: { typ: 'text', max_laenge: 30, standard: 'AGE: 342', beschreibung: 'kleine Zeile darunter' }, seite: { typ: 'text', max_laenge: 24, standard: 'BOOK OF|THE DEAD', beschreibung: 'Text links („|“ = neue Zeile)' }, viele: { typ: 'bool', standard: false, beschreibung: 'viele Namen auf beiden Seiten' }, neigung: Z(-90, 90, 58, 'Neigung (0 = flach, 90 = senkrecht)'), offen: Z(0, 1, 0, 'Strich im Grundzustand') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), q = new THREE.Group(), B = 0.82, H = 1.12;
    q.add(leg(bau.kiste(2 * B + 0.12, H + 0.1, 0.07, '#5a1f2a', { rund: 0.03 }), 0, H / 2, -0.06), leg(bau.kiste(0.1, H + 0.12, 0.1, '#d9a531', { rund: 0.03, metall: 0.4 }), 0, H / 2, -0.05));
    for (const sx of [-1, 1]) { q.add(leg(bau.kiste(B - 0.02, H, 0.07, '#f3e6c4', { rund: 0.025, rau: 0.95 }), sx * B / 2, H / 2, 0.0, 0, sx * -0.05)); for (const y of [0.05, H - 0.05]) q.add(leg(bau.kiste(0.12, 0.12, 0.09, '#d9a531', { rund: 0.02, metall: 0.4 }), sx * (B - 0.02), y, -0.03)); }
    const text = (t, b, h, x, y, f, schrift = 'lilita') => { const tex = ctx.textTextur({ text: t, farbe: f, breite: 1024, hoehe: Math.max(64, Math.round((1024 * h) / b)), polster: 0.02, schrift, zeilen_max: 2 }), m = new THREE.Mesh(new THREE.PlaneGeometry(b, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: true, color: '#ffffff' })); m.userData.keine_verdeckung = true; m.renderOrder = 2; return leg(m, x, y, 0.062 + Math.abs(x) * 0.02, 0, x > 0 ? -0.05 : 0.05); };
    const striche = []; const strich = (x, y, b, d, w = -0.05) => { const s = bau.kiste(b, d, 0.02, '#e01f26', { rund: 0.008, leuchten: 0.35, leucht_farbe: '#ff2a2a' }); s.position.set(x, y, 0.09); s.rotation.set(0, x > 0 ? -0.05 : 0.05, w); s.castShadow = false; q.add(s); striche.push([s, x, b, striche.length]); };
    if (o.viele) { const N = ['COCO', 'BONGO', 'MIMI', 'BANANA JOE', 'KIKI', 'OLD PAPA', 'CHIP', 'ZUZU', 'BIG BO', 'LULU', 'TINY', 'MOMO']; for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) { const y = H - 0.15 - i * 0.165; q.add(text(N[i + (sx > 0 ? 6 : 0)], 0.62, 0.115, sx * B / 2, y, '#3a2320')); strich(sx * B / 2, y, 0.66, 0.026, (r() - 0.5) * 0.12); } }
    else { q.add(text(String(o.name || ' '), 0.7, 0.24, B / 2, H * 0.66, '#7d0f15')); if (o.zeile) q.add(text(String(o.zeile), 0.62, 0.12, B / 2, H * 0.42, '#3a2320')); const t = String(o.seite || '').split('|'); t.forEach((z, i) => z && q.add(text(z, 0.62, 0.14, -B / 2, H * 0.68 - i * 0.18, '#5a3a2a'))); const Ln = []; for (let i = 0; i < 3; i++) Ln.push(K(0.5 - i * 0.08, 0.016, 0.01, B / 2, H * 0.24 - i * 0.06, 0.05, '#b9a57c')); q.add(wuerfel(ctx, Ln, { schatten: false })); strich(B / 2, H * 0.66, 0.78, 0.05, 0.06); }
    q.rotation.x = -(90 - o.neigung) * (PI / 180); g.add(q);
    g.userData.offen_standard = o.offen; g.userData.oeffnen = (k) => { const n = striche.length; for (const [s, x, b, i] of striche) { const u = n > 1 ? klemm((k * (n + 1.5) - i) / 1.5) : k; s.visible = u > 0.02; s.scale.x = Math.max(0.02, u); s.position.x = x - (b / 2) * (1 - u); } };
    return keineVerdeckung(g);
  },
  animiere: grundzustand,
});

// ---------------------------------------------------------------- zerbrechendes Schwert
registriereRequisit({
  name: 'bruchschwert', aliase: ['breaking_sword'], beschreibung: 'Großes Klötzchen-Schwert (1.3 m); Effekt „oeffnen“: die Klinge bricht ab und die Spitze fällt herunter.', groesse: 1.3, griff: 'hand', halte_versatz: [0, -0.08, 0.05], halte_aussen: 0.06,
  parameter: { farbe: F('#cfd8e6', 'Klinge'), griff: F('#7a4a2a', 'Griff'), offen: Z(0, 1, 0, 'Grundzustand (1 = zerbrochen)') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), sp = new THREE.Group(), kl = { metall: 0.45, rau: 0.28 };
    g.add(leg(bau.kiste(0.07, 0.24, 0.07, o.griff, { rund: 0.02 }), 0, 0.1, 0), leg(bau.kiste(0.36, 0.08, 0.1, '#f2b632', { rund: 0.025, metall: 0.4 }), 0, 0.25, 0), leg(bau.kiste(0.16, 0.42, 0.04, o.farbe, { rund: 0.01, ...kl }), 0, 0.5, 0), leg(bau.kiste(0.03, 0.42, 0.05, '#ffffff', kl), 0, 0.5, 0));
    sp.add(leg(bau.kiste(0.16, 0.48, 0.04, o.farbe, { rund: 0.01, ...kl }), 0, 0.24, 0), leg(bau.kiste(0.03, 0.48, 0.05, '#ffffff', kl), 0, 0.24, 0), leg(bau.kiste(0.112, 0.112, 0.038, o.farbe, kl), 0, 0.48, 0, 0, 0, PI / 4)); sp.position.y = 0.71; g.add(sp);
    g.userData.folgt_hand = 0.9; g.userData.offen_standard = o.offen; g.userData.oeffnen = (k) => { sp.position.set(0.55 * k, 0.71 + 0.5 * k - 2.1 * k * k, 0.12 * k); sp.rotation.z = -3.6 * k; sp.visible = k < 0.98; }; return g;
  },
  animiere: grundzustand,
});

// ---------------------------------------------------------------- Prunkwaffen
registriereRequisit({
  name: 'prunkwaffe', aliase: ['royal_weapon', 'dreizack'], beschreibung: 'Schwere Prunkwaffe des Drachenkönigs: „art“ dreizack | hellebarde | hammer; „laenge“ in Metern. In der Hand steht sie neben dem Körper.', groesse: 2.2, griff: 'hand', halte_versatz: [0, -0.75, 0.06], halte_aussen: 0.1,
  parameter: { art: W(['dreizack', 'hellebarde', 'hammer'], 'dreizack', 'Waffe'), laenge: Z(0.5, 8, 2.2, 'Länge (m)'), farbe: F('#5fd0e0', 'Klingen'), schaft: F('#24506a', 'Schaft'), neigen: Z(0, 1, 0.9, 'wie stark sie dem Arm folgt') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), L = o.laenge, d = 0.045 * (L / 2.2), m = { metall: 0.45, rau: 0.28, leuchten: 0.12, leucht_farbe: o.farbe }, s = L / 2.2, gold = { metall: 0.45, rau: 0.3 };
    g.add(leg(bau.zylinder(d, d, L * 0.82, o.schaft, { segmente: 12, rau: 0.4 }), 0, L * 0.41, 0), leg(bau.zylinder(d * 1.7, d * 1.7, 0.12 * s, '#f2b632', gold), 0, 0.06 * s, 0), leg(bau.zylinder(d * 1.7, d * 1.7, 0.12 * s, '#f2b632', gold), 0, L * 0.8, 0));
    if (o.art === 'dreizack') { g.add(leg(bau.kiste(0.62 * s, 0.09 * s, 0.09 * s, o.farbe, m), 0, L * 0.84, 0)); for (const x of [-0.27, 0, 0.27]) g.add(leg(bau.kiste(0.08 * s, (x ? 0.36 : 0.5) * s, 0.06 * s, o.farbe, m), x * s, L * 0.84 + (x ? 0.2 : 0.27) * s, 0), leg(bau.kiste(0.12 * s, 0.12 * s, 0.055 * s, o.farbe, m), x * s, L * 0.84 + (x ? 0.4 : 0.54) * s, 0, 0, 0, PI / 4)); }
    else if (o.art === 'hellebarde') { g.add(leg(bau.kiste(0.5 * s, 0.56 * s, 0.06 * s, o.farbe, { ...m, rund: 0.06 * s }), 0.26 * s, L * 0.88, 0), leg(bau.kiste(0.09 * s, 0.62 * s, 0.07 * s, '#ffffff', m), 0.53 * s, L * 0.88, 0, 0, 0, -0.1), leg(bau.kiste(0.3 * s, 0.12 * s, 0.06 * s, o.farbe, m), -0.16 * s, L * 0.88, 0), leg(bau.kiste(0.14 * s, 0.14 * s, 0.06 * s, o.farbe, m), 0, L * 1.0, 0, 0, 0, PI / 4)); }
    else g.add(leg(bau.kiste(0.95 * s, 0.56 * s, 0.56 * s, o.farbe, { ...m, rund: 0.07 * s }), 0, L * 0.92, 0), ...[-1, 1].map((x) => leg(bau.kiste(0.12 * s, 0.64 * s, 0.64 * s, '#f2b632', { ...gold, rund: 0.05 * s }), x * 0.4 * s, L * 0.92, 0)));
    g.userData.folgt_hand = o.neigen; return g;
  },
});

// ---------------------------------------------------------------- Fischschwarm
registriereRequisit({
  name: 'fischschwarm', aliase: ['fish_school'], beschreibung: 'Bunte Klötzchen-Fische, die im Kreis um die Mitte schwimmen („radius“, „hoehe“ = Streuung nach oben).', groesse: 3, griff: 'beide',
  parameter: { anzahl: Z(1, 80, 18, 'Fische'), radius: Z(0.5, 20, 5, 'Kreisradius (m)'), hoehe: Z(0, 10, 2.5, 'Höhenstreuung (m)'), tempo: Z(0.02, 3, 0.35, 'Runden-Tempo'), masse: Z(0.3, 4, 1, 'Größe der Fische') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), L = [], geo = bau.kiste(1, 1, 1, '#ffffff', { rund: 0.12 }).geometry, mat = bau.material('#ffffff', { rau: 0.5, leuchten: 0.08, leucht_farbe: '#ffffff' }), n = Math.round(o.anzahl), fi = [];
    for (let i = 0; i < n; i++) { const f = pick(r, ['#ffb52e', '#ff6f5a', '#ffe14a', '#5fd8ff', '#ff8fc4', '#a8f07a']); fi.push({ a: r() * 2 * PI, d: o.radius * (0.75 + r() * 0.5), y: r() * o.hoehe, s: (0.7 + r() * 0.7) * o.masse, p: r() * 6 }); L.push({ pos: [0, 0, 0], s: [1, 1, 1], farbe: f }, { pos: [0, 0, 0], s: [1, 1, 1], farbe: hellig(f, -0.14) }, { pos: [0, 0, 0], s: [1, 1, 1], farbe: '#1d2433' }); }
    const m = instanzen(ctx, geo, mat, L, { farben: true, schatten: false }); m.frustumCulled = false; g.add(m); g.userData.fi = fi; g.userData.m = m; g.userData.tempo = o.tempo; g.userData.H = { M: new THREE.Matrix4(), P: new THREE.Vector3(), Q: new THREE.Quaternion(), E: new THREE.Euler(), S: new THREE.Vector3() }; return keineVerdeckung(g);
  },
  animiere(g, t) {
    const { fi, m, tempo, H } = g.userData; if (!fi) return;
    fi.forEach((f, i) => { const a = f.a + t * tempo, x = Math.sin(a) * f.d, z = Math.cos(a) * f.d * 0.7, y = f.y + 0.16 * Math.sin(t * 1.7 + f.p), ry = a + PI / 2, w = 0.35 * Math.sin(t * 9 + f.p), s = f.s; const setz = (k, dx, dy, dz, sx, sy, sz, dr) => { H.E.set(0, ry + dr, 0); H.Q.setFromEuler(H.E); const c = Math.cos(ry), q = Math.sin(ry); H.P.set(x + dz * q + dx * c, y + dy, z + dz * c - dx * q); H.M.compose(H.P, H.Q, H.S.set(sx, sy, sz)); m.setMatrixAt(i * 3 + k, H.M); };
      setz(0, 0, 0, 0, 0.13 * s, 0.24 * s, 0.36 * s, 0); setz(1, 0, 0, -0.26 * s, 0.05 * s, 0.26 * s, 0.17 * s, w); setz(2, 0, 0.04 * s, 0.1 * s, 0.15 * s, 0.05 * s, 0.05 * s, 0); });
    m.instanceMatrix.needsUpdate = true;
  },
});

// ---------------------------------------------------------------- wartende Geister
registriereRequisit({
  name: 'wartegeister', aliase: ['ghost_queue'], beschreibung: 'Schlange kleiner, freundlicher Geister mit Wartenummer in der Hand, die leise auf und ab schweben (Reihe entlang Z, Blick −Z).', groesse: 1.2, griff: 'beide',
  parameter: { anzahl: Z(1, 24, 5, 'Geister'), abstand: Z(0.4, 3, 0.95, 'Abstand (m)'), blick: Z(-180, 180, 180, 'Blickrichtung (Grad)'), farbe: F('#dfe9ff', 'Geister') },
  baue(ctx, o) {
    const { THREE, bau, zufall: r } = ctx, g = new THREE.Group(), T = [];
    for (let i = 0; i < Math.round(o.anzahl); i++) { const q = new THREE.Group(), f = hellig(o.farbe, (r() - 0.5) * 0.1), s = 0.8 + r() * 0.35, m = { rau: 0.9, leuchten: 0.22, leucht_farbe: '#9fc4ff' };
      q.add(leg(bau.kiste(0.56, 0.72, 0.42, f, { rund: 0.16, ...m }), 0, 0.72, 0)); for (let k = -1; k <= 1; k++) q.add(leg(bau.kiste(0.17, 0.24, 0.3, f, { rund: 0.06, ...m }), k * 0.185, 0.32 - (k ? 0 : 0.05), 0));
      for (const sx of [-1, 1]) q.add(leg(bau.kiste(0.075, 0.13, 0.03, '#20253a', { rund: 0.02 }), sx * 0.12, 0.84, 0.215), leg(bau.kiste(0.12, 0.28, 0.13, f, { rund: 0.05, ...m }), sx * 0.33, 0.64, 0.06, -0.5)); q.add(leg(bau.kiste(0.1, 0.05 + r() * 0.05, 0.03, '#20253a', { rund: 0.02 }), 0, 0.7, 0.215), leg(bau.kiste(0.2, 0.13, 0.015, '#fff6d8', { rund: 0.01 }), 0.33, 0.58, 0.24, -0.3));
      q.scale.setScalar(s); q.position.set((r() - 0.5) * 0.14, 0, i * o.abstand); q.rotation.y = (o.blick * PI) / 180 + (r() - 0.5) * 0.3; g.add(q); T.push([q, r() * 6]); }
    g.userData.T = T; return keineVerdeckung(g);
  },
  animiere(g, t) { for (const [q, p] of g.userData.T || []) { q.position.y = 0.1 + 0.08 * Math.sin(t * 2.2 + p); q.rotation.z = 0.05 * Math.sin(t * 1.6 + p); } },
});

// ---------------------------------------------------------------- Sagen-Telefone
registriereRequisit({
  name: 'sagentelefon', aliase: ['shell_phone', 'bone_phone'], beschreibung: 'Lustiges Sagen-Telefon ans Ohr: „art“ muschel (Drachenkönig) | knochen (König der Toten) | gold (Himmel, mit Gabel).', groesse: 0.3, griff: 'hand',
  parameter: { art: W(['muschel', 'knochen', 'gold'], 'muschel', 'Form') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group();
    if (o.art === 'muschel') { for (let i = 0; i < 6; i++) g.add(leg(bau.kiste(0.17 - i * 0.024, 0.055, 0.14 - i * 0.018, i % 2 ? '#ff9fc0' : '#ffd9e6', { rund: 0.02 }), 0.012 * i, 0.04 + i * 0.05, 0, 0, i * 0.4, 0)); g.add(leg(bau.kiste(0.11, 0.07, 0.05, '#fff3e6', { rund: 0.02 }), 0, 0.0, 0.05)); }
    else if (o.art === 'knochen') { const f = '#f3ecda'; g.add(leg(bau.kiste(0.055, 0.3, 0.055, f, { rund: 0.02 }), 0, 0.12, 0)); for (const y of [-0.03, 0.27]) for (const sx of [-1, 1]) g.add(leg(bau.kugel(0.052, f, { detail: 1 }), sx * 0.042, y, 0)); }
    else { const m = { metall: 0.45, rau: 0.3 }; g.add(leg(bau.kiste(0.34, 0.16, 0.26, '#c8261e', { rund: 0.04 }), 0, 0.08, 0), leg(bau.kiste(0.42, 0.07, 0.09, '#f2b632', { rund: 0.03, ...m }), 0, 0.24, 0), leg(bau.zylinder(0.075, 0.075, 0.03, '#f2b632', { ...m }), 0, 0.12, 0.135, PI / 2)); for (const sx of [-1, 1]) g.add(leg(bau.kiste(0.1, 0.09, 0.11, '#f2b632', { rund: 0.03, ...m }), sx * 0.17, 0.21, 0)); }
    void sanft; return g;
  },
});
