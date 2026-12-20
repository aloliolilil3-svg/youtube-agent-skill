// Körper „anime_grollo“ für das Anime-Duell „Kleiner Funke gegen riesigen Berg“ (studio/anime/,
// Kämpfer: studio/anime/kaempfer.md): Grollo der Berg – ein sanfter, 4,5 m großer Wächter wie ein
// wandelnder kleiner Berg aus gebündelten sechseckigen Basaltsäulen. Riesige Schultern steigen
// hinten zu einem Gipfel-Grat an, der kleine Säulen-Kopf sitzt tief dazwischen (Gesicht mit hellgrün
// leuchtenden Augen, schwere Steinbraue), kurze, sehr dicke Arme mit klobigen Säulen-Fäusten, kurze
// Stampfbeine, Moospolster mit weißen Blümchen und ein Vogelnest auf der rechten Schulter. Die Fugen
// vorne glimmen hellgrün.
//
// Im Drehbuch: "figuren": {"grollo": {"koerper": "anime_grollo"}}. Alle Ausdrücke und Gesten
// funktionieren (Arme, Beine, Kopf); Sitzen = auf dem Boden mit den Beinen nach vorn.
// Ursprung zwischen den Füßen, Blick nach +Z, seine rechte Seite ist −X (wie beim Menschen).
// Das Nest liegt (bei Richtung 0) etwa 1,05 m rechts (−X), 3,62 m hoch und 0,1 m vor seinem Ursprung.

import { registriereKoerper, registriereAusdruck } from '../registry.js';
import { hex } from '../farben.js';
import { kiste, kugel, zylinder, material, canvasTextur } from '../bau.js';
import { gesichtsEbene } from './gesicht_extra.js';
import { symbolGruppe, masseObjekt, anker, zahlAus } from './koerper_werkzeug.js';

const PI = Math.PI;

// Grundmaße (groesse 1)
const M = {
  H: 1.25,          // Hüftgelenk über dem Boden
  beinX: 0.8,
  hals: 1.95,       // Kopfgelenk über der Hüfte
  kopfR: 0.68,      // Säulen-Kopf: Radius (Seitenlänge = Gesichtsbreite)
  kopfH: 0.9,
  kopfZ: 0.42,
  schulterX: 1.62,
  schulterY: 1.95,
  armL: 1.4,        // Schulter bis Faustmitte
};

function grolloMasse(a) {
  const g = typeof a.groesse === 'number' ? a.groesse : 1;
  return masseObjekt({
    art: 'zweibeiner',
    skala: (4.5 / 1.95) * g, kopfSkala: (M.kopfH / 0.52) * g,
    bein_b: 0.8 * g, bein_l: M.H * g, bein_t: 0.75 * g, bein_x: M.beinX * g,
    huefte: M.H * g, torso_b: 2.9 * g, torso_h: 2.3 * g, torso_t: 1.8 * g,
    arm_b: 0.72 * g, arm_l: M.armL * g, arm_x: M.schulterX * g, arm_y: M.schulterY * g,
    kopf_b: 2 * M.kopfR * g, kopf_h: M.kopfH * g, kopf_t: 1.75 * M.kopfR * g, hals: M.hals * g,
    kopfMitte: (M.H + M.hals + M.kopfH / 2) * g, augen: (M.H + M.hals + M.kopfH / 2 + 0.05) * g,
    hoehe: 4.5 * g, brust: (M.H + 1.4) * g,
    breite: 4.0 * g, schritt: 0.9 * g, reichweite: 1.5 * g,
  });
}

/** Basalt: dunkles Grau mit senkrechten Streifen, blaugrauen Lichtkanten und hellen Flechten. */
function basaltTextur(f) {
  return canvasTextur(`anime_grollo|basalt|${f}`, 256, 512, (x, b, h, r) => {
    x.fillStyle = f; x.fillRect(0, 0, b, h);
    for (let i = 0; i < 70; i++) { x.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.12)' : 'rgba(150,170,200,0.10)'; x.fillRect(r() * b, 0, 2 + r() * 5, h); }
    for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '0,0,0'},${0.04 + r() * 0.06})`; x.fillRect(r() * b, r() * h, 2, 2); }
    // Querbrüche
    x.strokeStyle = 'rgba(15,17,22,0.55)'; x.lineWidth = 2;
    for (let i = 0; i < 6; i++) { const y = r() * h; x.beginPath(); x.moveTo(0, y); x.lineTo(b * 0.3, y + (r() - 0.5) * 10); x.lineTo(b * 0.7, y + (r() - 0.5) * 10); x.lineTo(b, y + (r() - 0.5) * 6); x.stroke(); }
    // Flechten (helle Flecken)
    for (let i = 0; i < 14; i++) { x.fillStyle = `rgba(214,220,190,${0.35 + r() * 0.3})`; x.beginPath(); x.ellipse(r() * b, r() * h, 4 + r() * 9, 3 + r() * 7, r() * 3, 0, 7); x.fill(); }
  });
}

function baueGrollo(ctx, a) {
  const THREE = ctx.THREE;
  const g = typeof a.groesse === 'number' ? a.groesse : 1;
  const m = grolloMasse(a);
  const stein = hex(a.stein, '#3b4049');
  const moosF = hex(a.moos, '#5f8f34');
  const glut = hex(a.leuchten, '#c8f56a');
  const r = (() => { let s = Math.floor(zahlAus(`${ctx.seed}|${ctx.id}|grollo`) * 1e9) || 1; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })();

  const tex = basaltTextur(stein);
  const steinMat = material('#ffffff', { map: tex, rau: 0.88 });
  const steinMat2 = material('#d7dbe3', { map: tex, rau: 0.88 });
  const kanteMat = material('#5a6270', { rau: 0.8 });
  const moosMat = material(moosF, { rau: 1, flach: true });
  const moos2Mat = material('#6f9f40', { rau: 1, flach: true });
  const blumeMat = material('#f7f7f2', { rau: 0.7, leuchten: 0.15 });
  const glutMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#1c2214'), emissive: new THREE.Color(glut), emissiveIntensity: 1.1, roughness: 0.6 });
  const nestMat = material('#7a5534', { rau: 0.95 });
  const zweigMat = material('#5e3f24', { rau: 0.95 });

  // Sechseck-Säule (flache Seite nach vorn), Unterkante bei y0
  const saeulenGeo = new Map();
  const saeule = (rad, hoehe, mat = steinMat) => {
    const k = `${rad.toFixed(3)}|${hoehe.toFixed(3)}`;
    if (!saeulenGeo.has(k)) { const geo = new THREE.CylinderGeometry(rad * 0.97, rad, hoehe, 6, 1); geo.rotateY(PI / 6); geo.translate(0, hoehe / 2, 0); saeulenGeo.set(k, geo); }
    const mesh = new THREE.Mesh(saeulenGeo.get(k), mat);
    mesh.castShadow = true; mesh.receiveShadow = true;
    return mesh;
  };
  const moosPolster = (parent, x, y, z, sx, sy, sz, blumen = 3) => {
    const p = kugel(0.5, moosF, { material: moosMat, detail: 1 }); p.scale.set(sx, sy, sz); p.position.set(x, y, z); parent.add(p);
    const p2 = kugel(0.36, '#6f9f40', { material: moos2Mat, detail: 1 }); p2.scale.set(sx * 0.9, sy * 0.9, sz * 0.8); p2.position.set(x + sx * 0.18, y + sy * 0.12, z - sz * 0.1); parent.add(p2);
    for (let i = 0; i < blumen; i++) {
      const w = r() * PI * 2, d = 0.25 + r() * 0.2;
      const bl = kugel(0.045, '#ffffff', { material: blumeMat, detail: 0 });
      bl.position.set(x + Math.cos(w) * sx * d, y + sy * 0.42, z + Math.sin(w) * sz * d); parent.add(bl);
      const mitte = kugel(0.02, '#f7cf2d', { detail: 0 }); mitte.position.copy(bl.position); mitte.position.y += 0.03; parent.add(mitte);
    }
  };

  const wurzel = new THREE.Group(); wurzel.name = `figur:${ctx.id}`;
  const kipp = new THREE.Group(); kipp.position.y = M.H * g; wurzel.add(kipp);
  const becken = new THREE.Group(); kipp.add(becken);
  const koerper = new THREE.Group(); koerper.rotation.order = 'YXZ'; becken.add(koerper);
  const inhalt = new THREE.Group(); inhalt.scale.setScalar(g); koerper.add(inhalt);

  // ---------------------------------------------------------------- Beine (Säulenbündel + Fuß)
  const bein = (sx) => {
    const grp = new THREE.Group(); grp.position.set(sx * -M.beinX * g, 0, 0); grp.rotation.order = 'YXZ';
    const inner = new THREE.Group(); inner.scale.setScalar(g); grp.add(inner);
    for (const [dx, dz, dh] of [[-0.2, 0.12, 0], [0.2, 0.12, -0.05], [0, -0.2, 0.04]]) {
      const s = saeule(0.27, M.H + 0.05 + dh); s.position.set(dx, -M.H + 0.18, dz); inner.add(s);
    }
    const fuss = kiste(1.0, 0.36, 1.3, stein, { rund: 0.1, material: steinMat2 }); fuss.position.set(0, -M.H + 0.18, 0.18); inner.add(fuss);
    for (const fx of [-0.3, 0, 0.3]) { const z = saeule(0.13, 0.22, steinMat2); z.rotation.x = PI / 2; z.position.set(fx, -M.H + 0.14, 0.84); inner.add(z); }
    becken.add(grp); return grp;
  };
  const bein_r = bein(1), bein_l = bein(-1);
  // Hüftblock (verbindet Beine und Rumpf)
  const hueft = kiste(2.3, 0.6, 1.5, stein, { rund: 0.12, material: steinMat2 }); hueft.position.set(0, 0.05, -0.05); inhalt.add(hueft);
  moosPolster(inhalt, 1.05, 0.38, 0.35, 0.9, 0.32, 0.7, 2);
  moosPolster(inhalt, -1.1, 0.34, -0.2, 0.7, 0.28, 0.6, 1);

  // ---------------------------------------------------------------- Rumpf: Berg aus Säulen
  const R = 0.3, dx = R * Math.sqrt(3), dz = R * 1.5;
  const saeulenListe = [];
  for (let zi = -3; zi <= 3; zi++) {
    for (let xi = -5; xi <= 5; xi++) {
      const x = xi * dx + (zi % 2 ? dx / 2 : 0), z = zi * dz * 0.95 - 0.05;
      const ex = x / 1.55, ez = (z + 0.05) / 0.95;
      if (ex * ex + ez * ez > 1) continue;
      const ax = Math.min(1, Math.abs(x) / 1.35);
      let h = 1.75 + 0.55 * ax * ax * (3 - 2 * ax);                  // Schultern
      if (z < 0.1) h += 1.5 * Math.max(0, 1 - Math.abs(x) / 1.15) * Math.min(1, (0.1 - z) / 0.85);   // Gipfel-Grat hinten
      if (z > 0.45) h -= 0.35 * (z - 0.45) / 0.5;                    // vorne etwas niedriger (Brust)
      h += (r() - 0.5) * 0.22;
      saeulenListe.push({ x, z, h });
    }
  }
  for (const s of saeulenListe) {
    const mesh = saeule(R * (0.93 + r() * 0.08), s.h, r() < 0.3 ? steinMat2 : steinMat);
    mesh.position.set(s.x, 0.1, s.z);
    mesh.rotation.z = (r() - 0.5) * 0.04; mesh.rotation.x = (r() - 0.5) * 0.04;
    inhalt.add(mesh);
  }
  // Bauchplatte (waagerecht, rissig) und leuchtende Fugen vorne
  const bauch = kiste(1.7, 0.5, 0.22, stein, { rund: 0.06, material: steinMat2 }); bauch.position.set(0, 0.75, 0.86); bauch.rotation.x = -0.06; inhalt.add(bauch);
  const riss = kiste(0.9, 0.035, 0.02, glut, { material: glutMat }); riss.position.set(-0.15, 0.78, 0.98); riss.rotation.z = 0.12; inhalt.add(riss);
  for (const [fx, fy, fh] of [[-0.78, 1.45, 0.85], [-0.26, 1.35, 0.7], [0.26, 1.4, 0.8], [0.78, 1.5, 0.9], [-1.08, 1.6, 0.6], [1.08, 1.55, 0.7]]) {
    const f = kiste(0.035, fh, 0.03, glut, { material: glutMat }); f.position.set(fx, fy, 0.9 - Math.abs(fx) * 0.15); inhalt.add(f);
  }
  // Moos auf den Schultern (rechts mit Nest), auf dem Grat
  moosPolster(inhalt, -1.05, 2.25, 0.05, 1.0, 0.36, 0.9, 4);
  moosPolster(inhalt, 1.05, 2.25, 0.0, 1.0, 0.36, 0.9, 4);
  moosPolster(inhalt, 0, 3.32, -0.55, 0.55, 0.22, 0.5, 2);
  // Vogelnest auf der rechten Schulter (−X)
  const nest = new THREE.Group(); nest.position.set(-1.05, 2.4, 0.1);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.075, 6, 12), nestMat); ring.rotation.x = PI / 2; ring.position.y = 0.06; ring.castShadow = true; nest.add(ring);
  const boden = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, 0.08, 10), nestMat); boden.position.y = 0.02; nest.add(boden);
  for (let i = 0; i < 9; i++) { const w = (i / 9) * PI * 2; const z = kiste(0.025, 0.025, 0.36, '#5e3f24', { material: zweigMat }); z.position.set(Math.cos(w) * 0.2, 0.08 + (i % 3) * 0.02, Math.sin(w) * 0.2); z.rotation.y = -w + 0.6; z.rotation.x = (i % 2 ? 0.25 : -0.2); nest.add(z); }
  inhalt.add(nest);

  // ---------------------------------------------------------------- Arme (kurz, sehr dick) mit Säulen-Fäusten
  const arm = (sx) => {
    const grp = new THREE.Group(); grp.position.set(sx * -M.schulterX * g, M.schulterY * g, 0.02 * g); grp.rotation.order = 'YXZ';
    const inner = new THREE.Group(); inner.scale.setScalar(g); grp.add(inner);
    const schulter = kugel(0.5, stein, { material: steinMat2, detail: 1 }); schulter.scale.set(1, 0.9, 1); schulter.position.y = 0.02; inner.add(schulter);
    const ober = saeule(0.38, 1.05); ober.position.y = -1.0; inner.add(ober);
    const ober2 = saeule(0.2, 0.9, steinMat2); ober2.position.set(sx * 0.22, -0.95, -0.18); inner.add(ober2);
    const faust = kiste(0.82, 0.72, 0.82, stein, { rund: 0.12, material: steinMat2 }); faust.position.y = -1.36; inner.add(faust);
    for (const fx of [-0.24, 0, 0.24]) { const f = saeule(0.12, 0.2, steinMat); f.rotation.x = PI / 2; f.position.set(fx, -1.5, 0.4); inner.add(f); }
    const daumen = saeule(0.12, 0.26, steinMat); daumen.rotation.z = sx * PI / 2; daumen.position.set(sx * 0.42, -1.25, 0.18); inner.add(daumen);
    const kante = kiste(0.05, 0.55, 0.03, glut, { material: glutMat }); kante.position.set(0, -0.75, 0.37); inner.add(kante);
    moosPolster(inner, 0, 0.32, 0, 0.62, 0.22, 0.6, 2);
    const hand = new THREE.Object3D(); hand.position.set(0, -1.42 * g, 0.2 * g); grp.add(hand);
    koerper.add(grp); return { grp, hand };
  };
  const ar = arm(1), al = arm(-1);

  // ---------------------------------------------------------------- Kopf: kurze Sechseck-Säule mit Gesicht
  const kopfG = new THREE.Group(); kopfG.rotation.order = 'YXZ'; kopfG.position.set(0, M.hals * g, M.kopfZ * g); koerper.add(kopfG);
  const kopfInner = new THREE.Group(); kopfInner.scale.setScalar(g); kopfG.add(kopfInner);
  const kopfMat = material('#ffffff', { map: tex, rau: 0.85, eigen: true });
  const kopfFarbe = kopfMat.color.clone();
  const kopf = saeule(M.kopfR, M.kopfH, kopfMat); kopf.position.y = 0; kopfInner.add(kopf);
  const vorn = M.kopfR * Math.cos(PI / 6);
  const braue = kiste(M.kopfR * 1.15, 0.13, 0.22, stein, { rund: 0.05, material: steinMat2 }); braue.position.set(0, M.kopfH - 0.08, vorn - 0.03); kopfInner.add(braue);
  moosPolster(kopfInner, 0, M.kopfH + 0.01, -0.12, 0.8, 0.2, 0.7, 3);
  const gesicht = gesichtsEbene(THREE, { breite: M.kopfR * 1.0, hoehe: M.kopfH * 0.76, augenfarbe: glut, braue: '#1e2126' });
  gesicht.mesh.position.set(0, M.kopfH * 0.42, vorn + 0.004);
  gesicht.mesh.material.emissive = new THREE.Color('#ffffff');
  gesicht.mesh.material.emissiveMap = gesicht.textur;
  gesicht.mesh.material.emissiveIntensity = 0.55;
  kopfInner.add(gesicht.mesh);

  // ---------------------------------------------------------------- Anker, Symbole
  const A = {};
  const kc = (M.kopfH / 2) * g;
  A.kopf = anker(THREE, kopfG, [0, kc, 0]);
  A.gesicht = anker(THREE, kopfG, [0, kc, vorn * g]);
  A.augen = anker(THREE, kopfG, [0, kc + 0.05 * g, vorn * g]);
  A.oben = anker(THREE, kopfG, [0, (M.kopfH + 0.45) * g, 0]);
  A.brust = anker(THREE, koerper, [0, 1.35 * g, 0.9 * g]);
  A.mitte = anker(THREE, koerper, [0, 0.9 * g, 0]);
  A.fuesse = anker(THREE, wurzel, [0, 0.05, 0]);
  A.hand_rechts = ar.hand; A.hand_links = al.hand;
  wurzel.userData.leinen_punkt = anker(THREE, koerper, [0, 1.2 * g, 0.9 * g]);
  const sym = symbolGruppe(THREE, m.kopfSkala * 1.1);
  sym.gruppe.position.set(0, (M.kopfH + 0.25) * g, 0); kopfG.add(sym.gruppe);

  return {
    id: ctx.id, masse: m, wurzel, kipp, becken,
    gelenke: { koerper, kopf: kopfG, arm_r: ar.grp, arm_l: al.grp, bein_r, bein_l },
    anker: A,
    setzePose(p) {
      kipp.position.set(p.wurzel[0], M.H * g + p.wurzel[1], p.wurzel[2]);
      kipp.rotation.set(p.kippen[0], p.kippen[1], p.kippen[2]);
      const sk = p.skala || [1, 1, 1]; kipp.scale.set(sk[0], sk[1], sk[2]);
      koerper.rotation.set(p.koerper[0] * 0.55, p.koerper[1] * 0.8, p.koerper[2] * 0.55);
      kopfG.rotation.set(p.kopf[0] * 0.8, p.kopf[1] * 0.85, p.kopf[2] * 0.8);
      ar.grp.rotation.set(p.arm_r[0], p.arm_r[1], p.arm_r[2] - 0.12);
      al.grp.rotation.set(p.arm_l[0], p.arm_l[1], p.arm_l[2] + 0.12);
      bein_r.rotation.set(p.bein_r[0] * 0.85, p.bein_r[1], p.bein_r[2]);
      bein_l.rotation.set(p.bein_l[0] * 0.85, p.bein_l[1], p.bein_l[2]);
    },
    setzeGesicht(P0, t) {
      const P = gesicht.setze(P0, t);
      if (P.farbe_ton && P.farbe_ton_staerke > 0.001) kopfMat.color.copy(kopfFarbe).lerp(new THREE.Color(hex(P.farbe_ton)), Math.min(1, P.farbe_ton_staerke * 0.5));
      else kopfMat.color.copy(kopfFarbe);
      sym.zeige(P, t);
    },
  };
}

registriereKoerper({
  name: 'anime_grollo',
  beschreibung: 'Grollo der Berg (Anime-Duell): 4,5 m großer, sanfter Wächter aus sechseckigen Basaltsäulen mit Gipfel-Grat, kleinem Säulen-Kopf mit hellgrün leuchtenden Augen, dicken Säulen-Fäusten, Moos mit Blümchen und Vogelnest auf der rechten Schulter.',
  parameter: {
    groesse: { typ: 'zahl', min: 0.3, max: 2, standard: 1, beschreibung: 'Skalierung (1 = 4,5 m)' },
    stein: { typ: 'farbe', standard: '#3b4049', beschreibung: 'Basaltgrau' },
    moos: { typ: 'farbe', standard: '#5f8f34', beschreibung: 'Moosgrün' },
    leuchten: { typ: 'farbe', standard: '#c8f56a', beschreibung: 'Leuchtmoos: Augen und Fugen' },
  },
  masse: (a) => grolloMasse(a),
  baue: (ctx, a) => baueGrollo(ctx, a),
});

registriereAusdruck({
  name: 'anime_augen_zu', aliase: ['anime_eyes_closed'],
  beschreibung: 'Augen ruhig geschlossen, ganz still (sammelt sich vor dem Kampf) – ohne „Zzz“.',
  werte: { augen: 'zu', braue_winkel: -0.15, braue_hoehe: -0.1, mund_kurve: 0.05, mund_offen: 0, mund_breite: 0.8, wangen: 0 },
});
