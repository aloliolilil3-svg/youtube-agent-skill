// Requisiten für „Your Stuff Is Talking“, Teil 2: lebens_kreuz (erster Knoten beim Schuhebinden, zwei Farben), lebens_schleife (Riesenschleife,
// dreht sich von schief nach gerade), lebens_pfeil (Leuchtpfeil, ein- oder zweiseitig), lebens_rahmen (Such-Rahmen wie im Roboterblick).
import { registriereRequisit } from '../registry.js';
import { grundzustand } from '../bibliothek/teile.js';
import { schleife } from '../figuren-extra/lebens_dinge_2.js';
const PI = Math.PI, F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung }), Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung }), J = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung });
const klemm = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), sanft = (x) => { const u = klemm(x); return u * u * (3 - 2 * u); }, leben = (obj, t) => { grundzustand(obj); if (obj.userData.zeit) obj.userData.zeit(t); };

registriereRequisit({
  name: 'lebens_kreuz', aliase: ['first_cross'], groesse: 3, griff: 'beide',
  beschreibung: 'Der allererste Knoten beim Schuhebinden, riesig und zweifarbig (Ansicht von +Z, Ursprung = Kreuzung): linker Senkel rot, rechter blau. „oben“ links = links über rechts, rechts = rechts über links. „oeffnen“: 0 = Senkel hängen auseinander, 0.7 = gekreuzt, 1 = festgezogen.',
  parameter: { oben: { typ: 'wahl', werte: ['links', 'rechts'], standard: 'links', beschreibung: 'welcher Senkel vorn liegt' }, farbe: F('#ff4d4d', 'linker Senkel'), farbe2: F('#3f9bff', 'rechter Senkel'), tafel: J(true, 'Schuhzunge dahinter'), tafelfarbe: F('#f6e7cf', 'Zunge'), schuh: F('#e0403a', 'Schuhrand'), offen: Z(0, 1, 0, 'Grundzustand') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), v = o.oben === 'links' ? 1 : -1; if (o.tafel) { const t = bau.kiste(2.5, 3.8, 0.3, o.tafelfarbe, { rund: 0.12, rau: 0.95 }); t.position.set(0, 0.1, -0.5); g.add(t); for (const s of [-1, 1]) { const r = bau.kiste(1.3, 4.6, 0.5, o.schuh, { rund: 0.16, rau: 0.8 }); r.position.set(s * 1.78, 0.1, -0.42); r.rotation.z = -s * 0.05; g.add(r); for (let i = 0; i < 4; i++) { const l = bau.torus(0.16, 0.055, '#d7dde6', { metall: 0.6, rau: 0.3 }); l.position.set(s * (1.38 + 0.02 * i), -1.45 + i * 0.78, -0.15); g.add(l); } } }
    const mats = [bau.material(o.farbe, { rau: 0.8 }), bau.material(o.farbe2, { rau: 0.8 })], N = 72, K = 9, R = 0.12, seil = mats.map((m) => { const q = new THREE.CylinderGeometry(1, 1, 1, K, N, true), e = new THREE.Mesh(q, m); e.castShadow = e.receiveShadow = true; e.frustumCulled = false; g.add(e); const kapsel = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.05, R * 0.8, 0.34, 12), bau.material('#ffffff', { rau: 0.35 })); g.add(kapsel); return { e, kapsel }; });
    // Bahn eines Senkels: s = −1 (Öse) … +1 (freies Ende); seite = +1 startet links. k = Kreuz-Fortschritt, z = Festziehen.
    const bahn = (s, seite, k, z) => { const b = seite, u = (s + 1) / 2, x0 = -b * 1.36, eng = 1 - 0.3 * z; const frei = [x0 + b * 0.12 * Math.sin(u * 4), 0.3 - u * 1.9, 0.1 + 0.12 * Math.sin(u * 3.2)], bogen = Math.sin(PI * u); const xk = x0 + b * 2.72 * u, yk = -0.45 + 1.75 * u + 0.22 * Math.sin(2 * PI * u) * eng, zk = 0.12 + b * v * 0.17 * bogen ** 3 + 0.08 * bogen; return [frei[0] + (xk - frei[0]) * k, frei[1] + (yk - frei[1]) * k, frei[2] + (zk - frei[2]) * k]; };
    const P = new THREE.Vector3(), Q = new THREE.Vector3(), T = new THREE.Vector3(), B = new THREE.Vector3(), NN = new THREE.Vector3(), Zv = new THREE.Vector3(0, 0, 1), Y = new THREE.Vector3(0, 1, 0);
    g.userData.offen_standard = o.offen; g.userData.oeffnen = (w) => { const k = sanft(w / 0.7), z = klemm((w - 0.7) / 0.3); seil.forEach(({ e, kapsel }, i) => { const seite = i === 0 ? 1 : -1, p = e.geometry.attributes.position; for (let a = 0; a <= N; a++) { const s = -1 + 2 * a / N; P.set(...bahn(s, seite, k, z)); Q.set(...bahn(Math.min(1, s + 0.01), seite, k, z)); T.set(...bahn(Math.max(-1, s - 0.01), seite, k, z)); T.subVectors(Q, T).normalize(); B.crossVectors(T, Zv).normalize(); NN.crossVectors(B, T); for (let c = 0; c <= K; c++) { const q = c / K * 2 * PI; p.setXYZ(a * (K + 1) + c, P.x + (B.x * Math.cos(q) + NN.x * Math.sin(q)) * R, P.y + (B.y * Math.cos(q) + NN.y * Math.sin(q)) * R, P.z + (B.z * Math.cos(q) + NN.z * Math.sin(q)) * R * 0.75); } } p.needsUpdate = true; e.geometry.computeVertexNormals(); kapsel.position.copy(P).addScaledVector(T, 0.14); kapsel.quaternion.setFromUnitVectors(Y, T); }); };
    return g;
  },
  animiere: leben,
});

registriereRequisit({
  name: 'lebens_schleife', aliase: ['giant_bow'], groesse: 1.2, griff: 'beide',
  beschreibung: 'Riesige Schnürsenkel-Schleife (liegt in der Bildebene, Normale +Z, Ursprung = Knoten). „winkel“ → „winkel2“ (Grad) dreht sie mit „oeffnen“ (z. B. 78 = Oma-Knoten längs → 0 = quer); „locker“ = schon halb aufgegangen.',
  parameter: { farbe: F('#ffffff', 'Senkel'), winkel: Z(-180, 180, 0, 'Lage bei 0'), winkel2: Z(-180, 180, 0, 'Lage bei 1'), locker: Z(0, 1, 0, 'geht auf'), offen: Z(0, 1, 0, 'Grundzustand') },
  baue(ctx, o) { const { THREE, bau } = ctx, g = new THREE.Group(), q = schleife(THREE, 1, bau.material(o.farbe, { rau: 0.85 }), o.locker); g.add(q); let w = 0; g.userData.offen_standard = o.offen; g.userData.oeffnen = (v) => { w = v; q.rotation.z = (o.winkel + (o.winkel2 - o.winkel) * v) * PI / 180; }; g.userData.zeit = (t) => { q.rotation.x = 0.06 * Math.sin(t * 3); q.rotation.y = 0.06 * Math.sin(t * 2.2); }; return g; },
  animiere: leben,
});

registriereRequisit({
  name: 'lebens_pfeil', aliase: ['glow_arrow'], groesse: 1, griff: 'beide',
  beschreibung: 'Leuchtender Pfeil in der Bildebene (zeigt nach +Y, Ursprung = Mitte), „doppelt“ = Spitzen an beiden Enden, pulsiert; „roll“ dreht ihn, „kipp“ legt ihn flach.',
  parameter: { farbe: F('#ffe14a', 'Farbe'), laenge: Z(0.1, 20, 1.6, 'Länge (m)'), dicke: Z(0.02, 3, 0.14, 'Dicke (m)'), doppelt: J(false, 'zwei Spitzen'), roll: Z(-360, 360, 0, 'Drehung in der Bildebene (Grad)'), kipp: Z(-180, 180, 0, 'nach hinten kippen (Grad)') },
  baue(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), q = new THREE.Group(), d = o.dicke, L = o.laenge; g.add(q); q.rotation.order = 'XYZ'; q.rotation.set(-o.kipp * PI / 180, 0, o.roll * PI / 180);
    const form = new THREE.Shape(), k = d * 1.9, s = d * 0.5, h = L / 2, u = o.doppelt ? -h + k : -h; form.moveTo(-s, u); if (o.doppelt) { form.lineTo(-k * 0.8, u); form.lineTo(0, -h); form.lineTo(k * 0.8, u); } form.lineTo(s, u); form.lineTo(s, h - k); form.lineTo(k * 0.8, h - k); form.lineTo(0, h); form.lineTo(-k * 0.8, h - k); form.lineTo(-s, h - k); form.closePath();
    const geo = new THREE.ExtrudeGeometry(form, { depth: d * 0.35, bevelEnabled: true, bevelSize: d * 0.08, bevelThickness: d * 0.08, bevelSegments: 2 }), m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: o.farbe, emissive: new THREE.Color(o.farbe), emissiveIntensity: 0.1, roughness: 0.5 })); m.castShadow = true; m.userData.keine_verdeckung = true; q.add(m);
    g.userData.zeit = (t) => { const p = 1 + 0.07 * Math.sin(t * 9); m.scale.set(1 + 0.04 * Math.sin(t * 9), p, 1); m.material.emissiveIntensity = 0.1 + 0.08 * Math.sin(t * 9); }; return g;
  },
  animiere: leben,
});

registriereRequisit({
  name: 'lebens_rahmen', aliase: ['target_frame'], groesse: 1, griff: 'beide',
  beschreibung: 'Such-Rahmen wie im Roboterblick (vier Ecken in der Bildebene, Ursprung = Mitte): schnappt mit „oeffnen“ von groß auf Maß zu und trägt unten ein Schild mit Text.',
  parameter: { breite: Z(0.1, 20, 1, 'Breite (m)'), hoehe: Z(0.1, 20, 1, 'Höhe (m)'), farbe: F('#ff3b30', 'Farbe'), text: { typ: 'text', max_laenge: 16, standard: '', beschreibung: 'Schild unter dem Rahmen' }, offen: Z(0, 1, 0, 'Grundzustand (0 = unsichtbar)') },
  baue(ctx, o) {
    const { THREE, bau } = ctx, g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: new THREE.Color(o.farbe), transparent: true, depthTest: false, fog: false, toneMapped: false }), e = [], d = Math.min(o.breite, o.hoehe) * 0.055, l = Math.min(o.breite, o.hoehe) * 0.26; const bx = (b, h, el) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(b, h), m); q.renderOrder = 30; q.userData.keine_verdeckung = true; el.add(q); return q; };
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const q = new THREE.Group(); bx(l, d, q).position.x = -sx * (l / 2 - d / 2); bx(d, l, q).position.y = -sy * (l / 2 - d / 2); g.add(q); e.push([q, sx, sy]); }
    let s = null; if (o.text) { const hh = o.hoehe * 0.2, bb = hh * (0.62 * o.text.length + 0.7), tx = bau.canvasTextur(`lebens_rahmen|${o.text}|${o.farbe}`, 640, Math.round(640 * hh / bb), (x, b, h) => { x.fillStyle = o.farbe; x.beginPath(); x.roundRect(0, 0, b, h, h * 0.2); x.fill(); x.font = `400 ${Math.round(h * 0.78)}px "Lilita One", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#ffffff'; x.fillText(o.text, b / 2, h * 0.55, b * 0.92); }); s = new THREE.Mesh(new THREE.PlaneGeometry(bb, hh), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthTest: false, fog: false, toneMapped: false })); s.renderOrder = 31; s.position.y = -o.hoehe / 2 - hh * 0.75; s.userData.keine_verdeckung = true; g.add(s); }
    g.userData.offen_standard = o.offen; g.userData.oeffnen = (w) => { const u = sanft(w), k = 1 + 1.1 * (1 - u); g.visible = w > 0.01; m.opacity = klemm(w * 3); for (const [q, sx, sy] of e) q.position.set(sx * o.breite / 2 * k, sy * o.hoehe / 2 * k, 0); if (s) { s.visible = w > 0.85; } }; return g;
  },
  animiere: leben,
});
