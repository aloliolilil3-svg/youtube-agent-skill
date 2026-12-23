// Requisiten für Film 096 „Minus One“ (überall nutzbar): Zahl über dem Kopf, Riss im Himmel, Goldfischglas, Münze mit Menschen-Porträt,
// endloser Schuldschein, Klötzchen-Berg. Eigene Entwürfe, rein zeitabhängig.
import { registriereRequisit } from '../registry.js';
import { grundzustand, keineVerdeckung } from '../bibliothek/teile.js';
import { goldmuenze, menschGesicht, muenzGesicht, muenzGrund } from '../figuren-extra/spukmuenzen.js';

const PI = Math.PI, F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung }), Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung });
const W = (werte, standard, beschreibung) => ({ typ: 'wahl', werte, standard, beschreibung }), B = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung }), TX = (max_laenge, standard, beschreibung) => ({ typ: 'text', max_laenge, standard, beschreibung });
const klemm = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), sanft = (u) => { const x = klemm(u); return x * x * (3 - 2 * x); };
const leg = (o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const fest = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const mischHex = (THREE, a, b, u) => `#${new THREE.Color(a).lerp(new THREE.Color(b), u).getHexString()}`;

// ---------------------------------------------------------------- Zahl über dem Kopf
registriereRequisit({
  name: 'kopfzahl', aliase: ['number_above_head', 'level_zahl'], groesse: 0.5, griff: 'hand', halte_versatz: [0, 0, 0],
  beschreibung: 'Leuchtende Zahl, die über einem Kopf schwebt (an: „figur.kopf“, schaut immer zur Kamera). Feste Zahl mit „text“ oder Zähler: „von_zahl“ → „bis_zahl“ ab „start“ (Filmsekunde) in „dauer“ Sekunden; dabei wechselt die Farbe von „farbe“ zu „farbe2“ (bei festem Text nur, wenn „start“ > 0 ist).',
  parameter: { text: TX(24, '', 'fester Text (leer = Zähler)'), von_zahl: Z(-1e12, 1e12, 0, 'Zähler: Startzahl'), bis_zahl: Z(-1e12, 1e12, 100, 'Zähler: Endzahl'), start: Z(0, 600, 0, 'Filmsekunde, ab der gezählt wird'), dauer: Z(0, 60, 1, 'Zähldauer (s)'), farbe: F('#ffd24a', 'Farbe'), farbe2: F('#ffd24a', 'Farbe am Ende (Wechsel ab „start“)'),
    hoehe: Z(0.05, 60, 0.42, 'Schrifthöhe (m)'), ueber: Z(-5, 80, 0.62, 'so weit über dem Kopf (m)'), wippen: Z(0, 1, 0.3, 'sanftes Auf und Ab'), pochen: Z(0, 1, 0, 'pulsiert (Gefahr)'), schein: Z(0, 1, 0.55, 'Lichtschein'), vorn: B(false, 'immer vor allem anderen zeichnen') },
  baue(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), c = document.createElement('canvas'); c.height = 256; c.width = 1536; const x = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, fog: false, depthWrite: false, depthTest: !o.vorn, toneMapped: false }), s = new THREE.Sprite(mat); s.renderOrder = 30; s.frustumCulled = false;
    const hc = document.createElement('canvas'); hc.width = hc.height = 128; const hx = hc.getContext('2d'), gr = hx.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,0.8)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.26)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); hx.fillStyle = gr; hx.fillRect(0, 0, 128, 128);
    const hm = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(hc), transparent: true, fog: false, depthWrite: false, depthTest: !o.vorn, blending: THREE.AdditiveBlending, toneMapped: false }), h = new THREE.Sprite(hm); h.renderOrder = 29; h.frustumCulled = false; g.add(h, s);
    const u = g.userData; u.key = '';
    u.setze = (t) => {
      const q = o.dauer > 0 ? klemm((t - o.start) / o.dauer) : t >= o.start ? 1 : 0, e = 1 - (1 - q) ** 2, n = Math.round(o.von_zahl + (o.bis_zahl - o.von_zahl) * e), txt = o.text || n.toLocaleString('en-US').replace('-', '−'), f = mischHex(THREE, o.farbe, o.farbe2, o.text && !(o.start > 0) ? 0 : klemm(q * 3)), key = `${txt}|${f}`;
      if (key !== u.key) { u.key = key; x.clearRect(0, 0, 1536, 256); x.font = '900 176px "Lilita One", "Fredoka", "Arial Black", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; const w = x.measureText(txt).width, kl = Math.min(1, 1440 / w); u.b = Math.min(1440, w); x.save(); x.translate(768, 134); x.scale(kl, 1); x.lineJoin = 'round'; x.strokeStyle = 'rgba(14,6,26,0.95)'; x.lineWidth = 40; x.strokeText(txt, 0, 0); x.shadowColor = f; x.shadowBlur = 26; x.fillStyle = f; x.fillText(txt, 0, 0); x.shadowBlur = 0; x.fillStyle = 'rgba(255,255,255,0.4)'; x.beginPath(); x.rect(-800, -80, 1600, 62); x.save(); x.clip(); x.fillText(txt, 0, 0); x.restore(); x.restore(); tex.needsUpdate = true; hm.color.set(f); }
      const p = 1 + o.pochen * 0.16 * Math.max(0, Math.sin(t * 7.5)) ** 3, H = o.hoehe * 1.45 * p, y = o.ueber + o.wippen * 0.06 * Math.min(4, 1 + o.hoehe) * Math.sin(t * 2.3 + (o.hoehe * 13 + o.ueber * 7)); s.scale.set(H * 6, H, 1); s.position.y = y; h.scale.set((u.b / 176) * o.hoehe * 1.5 + o.hoehe * 1.6, o.hoehe * 3.1, 1); h.position.y = y; hm.opacity = o.schein * (0.72 + 0.2 * Math.sin(t * 5.1) + o.pochen * 0.3 * Math.sin(t * 7.5));
    };
    u.setze(0); return keineVerdeckung(g);
  },
  animiere(g, t) { g.userData.setze(t); },
});

// ---------------------------------------------------------------- Riss im Himmel
registriereRequisit({
  name: 'himmelsriss', aliase: ['sky_crack'], groesse: 20, griff: 'beide',
  beschreibung: 'Zackiger Riss im Nachthimmel, dahinter goldenes Licht (Ursprung = Mitte, schaut nach +Z). Effekt „oeffnen“ 0→1 = er reißt auf; schwebende Himmels-Scherben treiben auseinander.',
  parameter: { laenge: Z(1, 200, 44, 'Länge (m)'), breite: Z(0.1, 60, 9, 'größte Breite, ganz offen (m)'), neigung: Z(-90, 90, 14, 'Schräglage (Grad)'), farbe: F('#ffc64a', 'Licht dahinter'), rand: F('#ff4a2a', 'glühender Rand'), nacht: F('#10153a', 'Farbe der Scherben'), offen: Z(0, 1, 0, 'schon beim Start offen'), strahlen: B(true, 'Lichtstrahlen nach unten') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(); q.rotation.z = (o.neigung * PI) / 180; g.add(q); const n = 26, P = []; for (let i = 0; i <= n; i++) { const u = i / n; P.push({ y: (0.5 - u) * o.laenge, x: (fest(i + 3) - 0.5) * o.laenge * 0.075 * (i % 2 ? 1 : -1) * Math.sin(u * PI) ** 0.4, w: Math.sin(u * PI) ** 0.75 * (0.55 + 0.75 * fest(i + 31)) }); }
    const netz = (dick, c0, c1, op, add, z) => { const geo = new THREE.BufferGeometry(), pos = new Float32Array((n + 1) * 9), col = new Float32Array((n + 1) * 9), idx = []; const a = new THREE.Color(c0), b = new THREE.Color(c1); for (let i = 0; i <= n; i++) { for (const [j, f] of [[0, b], [1, a], [2, b]]) col.set([f.r, f.g, f.b], (i * 3 + j) * 3); if (i < n) for (const j of [0, 1]) { const p = i * 3 + j; idx.push(p, p + 3, p + 1, p + 1, p + 3, p + 4); } }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.setIndex(idx); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: op < 1, opacity: op, fog: false, side: THREE.DoubleSide, toneMapped: false, depthWrite: !add, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); m.position.z = z; m.frustumCulled = false; q.add(m);
      return (k) => { for (let i = 0; i <= n; i++) { const p = P[i], w = Math.max(0, p.w * k * o.breite * 0.5 * dick + (k > 0.001 ? 0.004 * o.laenge * (dick - 0.82) : 0)); pos.set([p.x - w, p.y, 0, p.x, p.y, 0.01, p.x + w, p.y, 0], i * 9); } geo.attributes.position.needsUpdate = true; }; };
    const netze = [netz(1.34, o.rand, o.rand, 1, false, -0.12), netz(1, '#fff3c4', o.farbe, 1, false, 0)]; const hc = document.createElement('canvas'); hc.width = hc.height = 128; const x = hc.getContext('2d'), gr = x.createRadialGradient(64, 64, 2, 64, 64, 64); gr.addColorStop(0, 'rgba(255,196,90,0.75)'); gr.addColorStop(0.5, 'rgba(255,130,50,0.2)'); gr.addColorStop(1, 'rgba(255,110,40,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
    const ht = new THREE.CanvasTexture(hc), hof = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: ht, transparent: true, fog: false, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); hof.position.z = -0.4; hof.renderOrder = -5; q.add(hof);
    const st = []; if (o.strahlen) for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: ht, transparent: true, fog: false, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.2, side: THREE.DoubleSide, toneMapped: false })); m.position.set((i - 3) * o.breite * 0.32, -o.laenge * 0.5, 0.5); m.rotation.z = (i - 3) * 0.1; st.push(m); g.add(m); }
    const sch = []; for (let i = 0; i < 18; i++) { const u = (i + 0.5) / 18, p = P[Math.round(u * n)], r = o.laenge * (0.014 + 0.03 * fest(i + 70)), s = new THREE.Shape(); const e = 3 + (i % 3); for (let j = 0; j < e; j++) { const a = (j / e) * 2 * PI + fest(i * 7 + j) * 0.7, R = r * (0.6 + 0.6 * fest(i * 5 + j)); if (j) s.lineTo(Math.cos(a) * R, Math.sin(a) * R); else s.moveTo(Math.cos(a) * R, Math.sin(a) * R); }
      const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: r * 0.25, bevelEnabled: false }), bau.material(o.nacht, { rau: 0.5, leuchten: 0.5, leucht_farbe: i % 3 ? '#27306e' : o.rand })); q.add(m); sch.push({ m, p, sg: i % 2 ? 1 : -1, i }); }
    const u = g.userData; u.offen_standard = o.offen; u.stand = o.offen; u.t = 0; u.male = () => { const k = sanft(u.stand) , t = u.t, f = 1 + 0.03 * Math.sin(t * 9) * k; q.visible = u.stand > 0.002; for (const s of netze) s(k * f); hof.scale.set(o.breite * 5 * (0.25 + k), o.laenge * 1.5, 1); hof.material.opacity = 0.75 * Math.min(1, u.stand * 3); for (const s of st) { s.visible = u.stand > 0.05; s.scale.set(o.breite * 0.5 * k, o.laenge * 1.5 * k, 1); s.material.opacity = 0.16 * k * (0.8 + 0.2 * Math.sin(t * 2 + s.position.x)); }
      for (const { m, p, sg, i } of sch) { const w = p.w * o.breite * 0.5 * k; m.position.set(p.x + sg * (w * (1.15 + 0.5 * fest(i + 90)) + o.laenge * 0.03 * k), p.y + Math.sin(t * 0.6 + i) * o.laenge * 0.006, 0.6 + fest(i + 11) * 2); m.rotation.set(0.5 * Math.sin(t * 0.4 + i), 0.6 * Math.sin(t * 0.5 + i * 2), t * 0.12 * sg + i); m.scale.setScalar(0.3 + 0.7 * k); } };
    u.oeffnen = (w) => { u.stand = w; u.male(); }; return keineVerdeckung(g);
  },
  animiere(g, t) { g.userData.t = t; grundzustand(g); },
});

// ---------------------------------------------------------------- Goldfisch
registriereRequisit({
  name: 'goldfischglas', aliase: ['goldfish_bowl', 'goldfisch'], groesse: 0.5, griff: 'beide',
  beschreibung: 'Rundes Goldfischglas mit Klötzchen-Goldfisch, Kies und Pflanze (Ursprung = Boden). „glas“ false = nur der Fisch in einer Wasserkugel (Ursprung = Mitte). „erschrocken“ = riesige Augen.',
  parameter: { groesse_glas: Z(0.05, 6, 0.42, 'Durchmesser (m)'), glas: B(true, 'mit Glas'), erschrocken: B(false, 'guckt entsetzt'), schwimmt: Z(0, 4, 1, 'wie schnell er seine Runden dreht (0 = schaut zur Kamera)'), fisch: F('#ff8a1f', 'Farbe') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), d = o.groesse_glas, r = d / 2, y0 = o.glas ? r * 0.95 : 0, w = new THREE.Mesh(new THREE.SphereGeometry(r * (o.glas ? 0.93 : 1), 28, 20), new THREE.MeshStandardMaterial({ color: '#58c4ea', transparent: true, opacity: 0.34, roughness: 0.08, emissive: '#1f7fb0', emissiveIntensity: 0.25, depthWrite: false })); w.position.y = y0; w.renderOrder = 4; g.add(w);
    if (o.glas) { const gl = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20, 0, 2 * PI, 0.62, PI - 0.62), new THREE.MeshStandardMaterial({ color: '#e8fbff', transparent: true, opacity: 0.2, roughness: 0.04, side: THREE.DoubleSide, depthWrite: false })); gl.position.y = y0; gl.renderOrder = 5; const ri = bau.torus(r * 0.585, r * 0.05, '#dff6ff', { rau: 0.1 }); ri.rotation.x = PI / 2; ri.position.y = y0 + r * 0.81; g.add(gl, ri); for (let i = 0; i < 16; i++) { const a = i * 2.4, q = r * 0.42 * Math.sqrt(fest(i)); g.add(leg(bau.kiste(r * 0.14, r * 0.1, r * 0.14, ['#e2574c', '#f2c14e', '#7fb3d5', '#ffffff'][i % 4], { rund: r * 0.02 }), Math.cos(a) * q, r * 0.2, Math.sin(a) * q, 0, i, 0)); } for (let i = 0; i < 4; i++) g.add(leg(bau.kiste(r * 0.06, r * 0.32, r * 0.06, '#3fa34d', { rund: r * 0.02 }), -r * 0.3 + (i % 2) * r * 0.06, r * (0.4 + i * 0.13), -r * 0.2, 0, 0, i % 2 ? 0.3 : -0.3)); }
    const f = new THREE.Group(), k = (b, h, t, c, op = {}) => bau.kiste(b, h, t, c, { rund: Math.min(b, h, t) * 0.25, ...op }), q = r * 0.95; f.add(k(q * 0.3, q * 0.4, q * 0.62, o.fisch), leg(k(q * 0.31, q * 0.16, q * 0.5, '#fff0d8'), 0, -q * 0.14, 0.02 * q), leg(k(q * 0.06, q * 0.24, q * 0.3, '#ffb347'), 0, q * 0.27, -q * 0.03, 0.25)); const sw = new THREE.Group(); sw.position.z = -q * 0.32; sw.add(leg(k(q * 0.06, q * 0.42, q * 0.28, '#ffb347'), 0, 0, -q * 0.12)); f.add(sw); const fl = [-1, 1].map((s) => { const e = leg(k(q * 0.2, q * 0.05, q * 0.16, '#ffb347'), s * q * 0.22, -q * 0.05, 0.04 * q); f.add(e); return [e, s]; });
    const au = o.erschrocken ? 0.125 : 0.088; for (const s of [-1, 1]) { f.add(leg(bau.kugel(q * au, '#ffffff', { rau: 0.2 }), s * q * 0.14, q * 0.09, q * 0.24), leg(bau.kugel(q * au * 0.5, '#15101c', { rau: 0.2 }), s * q * (0.14 + au * 0.35), q * 0.09, q * (0.24 + au * 0.72))); } f.add(leg(bau.kugel(q * (o.erschrocken ? 0.075 : 0.045), '#7a2010'), 0, -q * 0.09, q * 0.31)); g.add(f);
    g.userData.setze = (t) => { const a = t * 1.6 * o.schwimmt; if (o.schwimmt > 0) { f.position.set(Math.sin(a) * r * 0.36, y0 + Math.sin(t * 2.1) * r * 0.1, Math.cos(a) * r * 0.36); f.rotation.set(0, a + PI / 2, 0); } else { f.position.set(0, y0 + Math.sin(t * 2.1) * r * 0.06, 0); f.rotation.set(0, Math.sin(t * 1.4) * 0.25, 0); } sw.rotation.y = Math.sin(t * 9) * 0.5; for (const [e, s] of fl) e.rotation.z = s * 0.4 * Math.sin(t * (o.erschrocken ? 26 : 8)); }; g.userData.setze(0); return keineVerdeckung(g);
  },
  animiere(g, t) { g.userData.setze(t); },
});

// ---------------------------------------------------------------- Münze mit Porträt
registriereRequisit({
  name: 'muenzmensch', aliase: ['coin_person', 'portraitmuenze'], groesse: 1, griff: 'hand',
  beschreibung: 'Goldmünze mit geprägtem Porträt eines Klötzchen-Menschen (Ursprung = Boden, steht hochkant, Porträt nach +Z). „kreiseln“ dreht sie; mit „faellt“ kreiselt sie ab „start“ aus, eiert und kippt in „dauer“ Sekunden um (Porträt oben). „bild“ zorn/froh = die Gesichter des Eintreibers.',
  parameter: { radius: Z(0.02, 20, 0.5, 'Radius (m)'), bild: W(['mensch', 'zorn', 'froh'], 'mensch', 'Prägung'), haar: W(['kurz', 'zopf', 'bob', 'tolle'], 'kurz', 'Frisur des Porträts'), gefuehl: W(['schock', 'froh'], 'schock', 'Ausdruck'), schrift: TX(40, '', 'Umschrift am Rand'), kreiseln: Z(-40, 40, 0, 'Drehung (rad/s)'), faellt: B(false, 'kreiselt aus und fällt um'), start: Z(0, 600, 0, 'Filmsekunde des Umfallens'), dauer: Z(0.3, 20, 2, 'Dauer bis sie liegt'), liegt: B(false, 'liegt flach') },
  baue(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), kipp = new THREE.Group(), r = o.radius, d = r * 0.2, R = o.schrift ? `${o.schrift} `.repeat(Math.max(1, Math.round(30 / (o.schrift.length + 1)))) : '★ ★ ★ ★ ★ ★ ★ ★ ★ ★ ';
    const v = (x) => { muenzGrund(x, R); if (o.bild === 'mensch') menschGesicht(x, o.haar, o.gefuehl); else muenzGesicht(x, o.bild); }, m = goldmuenze(THREE, r, d, [[v, o.bild === 'zorn' ? (x) => muenzGesicht(x, 'zorn', 'glut') : null], [(x) => { muenzGrund(x, R); if (o.bild === 'mensch') { x.fillStyle = '#8a5410'; x.font = '900 420px "Lilita One", "Fredoka", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('1', 512, 540); } else muenzGesicht(x, o.bild === 'zorn' ? 'froh' : 'zorn'); }, null]], { k: r > 0.3 ? 1024 : 512 }); kipp.add(m); g.add(kipp);
    g.userData.setze = (t) => { if (o.liegt) { kipp.position.y = d / 2; kipp.rotation.set(-PI / 2, 0, 0); return; } kipp.rotation.order = 'YXZ'; if (!o.faellt) { kipp.position.y = r; kipp.rotation.set(0, t * o.kreiseln, 0); return; } const u = klemm((t - o.start) / o.dauer), dreh = o.kreiseln * (t < o.start ? t - o.start : o.dauer * (1 - (1 - u) ** 2) * 0.5), n = sanft((u - 0.45) / 0.5), w = n * (PI / 2), z = u > 0.45 && u < 1 ? (1 - u) * 0.35 * Math.sin((t - o.start) * 24) : 0; kipp.rotation.set(-w + z * 0.4, dreh * (1 - n) + Math.round((dreh * n) / (2 * PI)) * 2 * PI, z); kipp.position.y = Math.max(d / 2, Math.cos(w) * r) + Math.abs(z) * r * 0.3; }; g.userData.setze(0); return g;
  },
  animiere(g, t) { g.userData.setze(t); },
});

// ---------------------------------------------------------------- endloser Schuldschein
registriereRequisit({
  name: 'schuldenrolle', aliase: ['endless_receipt', 'terms'], groesse: 3, griff: 'beide',
  beschreibung: 'Endlos langer Papierstreifen (Kleingedrucktes) – hängt von oben (Ursprung = obere Kante, Papier geht nach unten, schaut nach +Z) und rollt sich mit dem Effekt „oeffnen“ 0→1 ab; unten bleibt die Papierrolle.',
  parameter: { laenge: Z(0.5, 60, 8, 'Länge ganz ausgerollt (m)'), breite: Z(0.1, 20, 1.6, 'Breite (m)'), titel: TX(28, 'TERMS & CONDITIONS', 'Überschrift'), rot: TX(28, 'YOU OWE US EVERYTHING', 'rote Zeile (wiederholt)'), offen: Z(0, 1, 1, 'schon beim Start ausgerollt'), wehen: Z(0, 1, 0.3, 'flattert') },
  baue(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), c = document.createElement('canvas'); c.width = 512; c.height = 2048; const x = c.getContext('2d'); x.fillStyle = '#f5ecd4'; x.fillRect(0, 0, 512, 2048); x.fillStyle = '#3a2a4a'; x.textAlign = 'center'; x.font = '900 50px "Lilita One", "Fredoka", sans-serif'; const zeile = (t, y, m = 470) => { const w = x.measureText(t).width, k = Math.min(1, m / w); x.save(); x.translate(256, y); x.scale(k, 1); x.fillText(t, 0, 0); x.restore(); }; zeile(o.titel, 74); x.fillRect(28, 96, 456, 7);
    for (let y = 128, i = 0; y < 2030; y += 19, i++) { if (i % 13 === 11) { x.fillStyle = '#cf1f2e'; x.font = '900 38px "Lilita One", "Fredoka", sans-serif'; zeile(o.rot, y + 24); y += 26; continue; } x.fillStyle = 'rgba(58,42,74,0.72)'; let a = 30; while (a < 470) { const w = 12 + fest(i * 31 + a) * 58; x.fillRect(a, y, Math.min(w, 482 - a), 6); a += w + 9; } }
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; const n = 40, geo = new THREE.PlaneGeometry(o.breite, 1, 1, n), pos = geo.attributes.position, uv = geo.attributes.uv, m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, side: THREE.DoubleSide, emissive: '#6b5a3a', emissiveIntensity: 0.22 })); m.castShadow = true; m.frustumCulled = false; tex.wrapT = THREE.RepeatWrapping; const ro = ctx.bau.zylinder(o.breite * 0.11, o.breite * 0.11, o.breite * 1.02, '#f0e4c6', { segmente: 20, rau: 0.95 }); ro.rotation.z = PI / 2; g.add(m, ro);
    const u = g.userData; u.offen_standard = o.offen; u.stand = o.offen; u.t = 0; u.male = () => { const L = Math.max(0.02, o.laenge * u.stand), t = u.t, seite = o.breite * 4; for (let i = 0; i <= n; i++) { const q = i / n, y = -q * L, z = o.wehen * 0.06 * o.breite * Math.sin(q * 9 - t * 3.2) * q; for (const j of [0, 1]) { const p = i * 2 + j; pos.setXYZ(p, (j ? 0.5 : -0.5) * o.breite, y, z); uv.setXY(p, j, 1 - (q * L) / seite); } } pos.needsUpdate = uv.needsUpdate = true; geo.computeVertexNormals(); const k = 0.55 + 0.75 * (1 - u.stand); ro.scale.set(k, 1, k); ro.position.set(0, -L, o.wehen * 0.06 * o.breite * Math.sin(9 - t * 3.2) + 0.05 * o.breite); ro.rotation.x = 0; }; u.oeffnen = (w) => { u.stand = w; u.male(); }; return g;
  },
  animiere(g, t) { g.userData.t = t; grundzustand(g); },
});

// ---------------------------------------------------------------- Klötzchen-Berg
registriereRequisit({
  name: 'klotzberg', aliase: ['block_mountain'], groesse: 20, griff: 'beide',
  beschreibung: 'Berg aus großen Klötzen mit Schneekappe (Ursprung = Bodenmitte). Zerfällt mit dem Effekt „wuerfel_zerfall“ (objekt).',
  parameter: { hoehe: Z(0.5, 200, 22, 'Höhe (m)'), radius: Z(0.5, 200, 17, 'Radius am Boden (m)'), stein: F('#6f7f9c', 'Steinfarbe'), schnee: F('#f4f8ff', 'Schneefarbe') },
  baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(), n = 7, h = o.hoehe / n; for (let i = 0; i < n; i++) { const r = o.radius * (1 - i / n) ** 0.92, k = Math.max(1, Math.round(4.4 * (1 - i / n))); for (let j = 0; j < k * 3; j++) { const a = (j / (k * 3)) * 2 * PI + i, q = r * (0.42 + 0.3 * fest(i * 9 + j)), b = (r / k) * 1.5 + 0.12 * o.radius; g.add(leg(bau.kiste(b, h * (1.05 + 0.5 * fest(i * 5 + j)), b * 0.92, i >= n - 3 && fest(i * 3 + j) > (n - 1 - i) * 0.3 ? o.schnee : i % 2 ? o.stein : '#5f6e8a', { rund: b * 0.04, rau: 0.95 }), Math.cos(a) * q, (i + 0.5) * h, Math.sin(a) * q, 0, a, 0)); } g.add(leg(bau.kiste(r * 1.25, h * 1.02, r * 1.15, i >= n - 2 ? o.schnee : o.stein, { rund: r * 0.05, rau: 0.95 }), 0, (i + 0.5) * h, 0, 0, i * 0.5, 0)); } return g; },
});

// ---------------------------------------------------------------- Riesenhand aus Münzen
registriereRequisit({
  name: 'muenzhand', aliase: ['coin_hand'], groesse: 3, griff: 'beide',
  beschreibung: 'Riesige Hand des Eintreibers: dunkle Handfläche, Finger aus Münzstapeln, Ärmel mit Schuldscheinen (Ursprung = Mitte der Handfläche, Handfläche oben, Finger nach +Z, Arm nach −Z). Effekt „oeffnen“ 0→1 = die Finger schließen sich. „lage“ schlag = Handfläche nach unten (haut auf den Boden), kante = Finger greifen über eine Kante.',
  parameter: { masse: Z(0.1, 20, 1, 'Größe (1 = Handfläche 1,5 m breit)'), lage: W(['offen', 'schlag', 'kante'], 'offen', 'Haltung'), arm: Z(0, 40, 5, 'Länge des Ärmels (Handgrößen)'), arm_neigung: Z(-90, 90, 0, 'Ärmel nach oben (+) oder unten (−) geneigt (Grad)'), offen: Z(0, 1, 0, 'schon beim Start so weit geschlossen'), spiegeln: B(false, 'andere Hand') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), q = new THREE.Group(), s = o.masse, gold = bau.material('#f0b02c', { rau: 0.34, metall: 0.38, leuchten: 0.24, leucht_farbe: '#ffae30' }), gold2 = bau.material('#dc9720', { rau: 0.34, metall: 0.38, leuchten: 0.2, leucht_farbe: '#ffae30' }), du = bau.material('#0f1330', { rau: 0.92 }), st = bau.material('#1b2145', { rau: 0.9 }); g.add(q); q.scale.set(o.spiegeln ? -s : s, s, s);
    if (o.lage === 'schlag') q.rotation.z = PI; const muenze = (r, h, i) => bau.zylinder(r, r, h, '#f0b02c', { segmente: 22, material: i % 2 ? gold2 : gold });
    q.add(leg(bau.kiste(1.5, 0.42, 1.4, '#0f1330', { rund: 0.14, material: du }), 0, -0.21, 0), leg(bau.zylinder(0.46, 0.46, 0.06, '#f0b02c', { segmente: 30, material: gold }), 0, 0.01, 0.05)); const F = [];
    const finger = (x, z, ry, n, r, rz = 0) => { const w = new THREE.Group(); w.position.set(x, -0.2, z); w.rotation.order = 'YXZ'; w.rotation.y = ry; w.rotation.z = rz; let p = w; const T = []; q.add(w); for (let j = 0; j < 3; j++) { const k = new THREE.Group(); if (j) k.position.z = n * 0.135; p.add(k); for (let i = 0; i < n; i++) k.add(leg(muenze(r * (1 - j * 0.07), 0.118, i + j), (fest(i + j * 5 + x * 9) - 0.5) * 0.03, 0, 0.07 + i * 0.135, PI / 2)); T.push(k); p = k; } F.push(T); };
    for (let i = 0; i < 4; i++) finger((i - 1.5) * 0.4, 0.68, (i - 1.5) * 0.07, i === 1 || i === 2 ? 4 : 3, 0.19); finger(-0.78, 0.05, -0.95, 3, 0.2);
    const a = new THREE.Group(); a.position.set(0, -0.2, -0.66); a.rotation.x = ((o.lage === 'schlag' ? -1 : 1) * o.arm_neigung * PI) / 180; q.add(a); if (o.arm > 0) { a.add(leg(bau.kiste(1.62, 1.05, 0.42, '#f0b02c', { rund: 0.12, material: gold }), 0, 0, -0.3), leg(bau.kiste(1.34, 0.86, o.arm, '#1b2145', { rund: 0.12, material: st }), 0, 0, -0.45 - o.arm / 2)); for (let i = 0; i < 9; i++) for (const x of [-1, 1]) { const h = 0.7 + 1.1 * fest(i * 3 + x), m = bau.kiste(0.02, h, 0.34, '#f2e6cb', { rau: 0.95 }); if (i * 0.42 < o.arm - 0.5) a.add(leg(m, x * 0.7, (o.lage === 'schlag' ? 1 : -1) * h * 0.4, -0.75 - i * 0.42)); } }
    const u = g.userData; u.offen_standard = o.offen; u.oeffnen = (w) => { F.forEach((T, i) => T.forEach((k, j) => { const d = i === 4 ? 0.75 : 1, z = o.lage === 'kante' ? 0.75 : 0.1; k.rotation.x = -(z * (j ? 0.55 : 0.4) + w * (j ? 1.05 : 0.85) * d) * (o.lage === 'kante' ? -1 : 1); })); }; u.oeffnen(o.offen); return g;
  },
  animiere: grundzustand,
});
