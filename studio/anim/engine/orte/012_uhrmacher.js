// Ort für Film 012 „Jack hält die Zeit an“ (auch sonst nutzbar):
//   uhrmacherwerkstatt – gemütliche, geheimnisvolle Uhrmacher-Werkstatt mit Laden: die Rückwand voller Uhren (eckig,
//   rund, Sonne, Kuckucksuhren, Regulatoren), eine große Standuhr, Werkbank mit grüner Bankerlampe, Lupe, Zahnrädern
//   und Werkzeug an der Lochwand, Ladentheke mit Glasvitrine voller Taschenuhren, Regal und Schubladenschrank, ein
//   Schaufenster mit Regen draußen (gemalte Straße, Tropfen auf der Scheibe), Lichtstrahlen mit Staub im Licht,
//   Holzbalken, Teppich, Ladentür mit Glöckchen. Holzschild „UHRMACHER“ (Textfläche „schild“).
//
// Raum: x = −3.6…3.6, z = −2.8…2.8, Decke 3.1 m. Uhrenwand hinten (z = −2.8), Werkbank hinten links (x ≈ −2.1),
// Standuhr hinten rechts (x = 2.75), Ladentheke rechts der Mitte (x = 1.5, z = −0.55), Schaufenster in der rechten
// Wand (z −1.9…0.2), Ladentür vorn rechts (x = 2.6). Orte bewegen sich nicht: die Uhren hier stehen still – für ein
// schwingendes Pendel "standuhr": false setzen und das Requisit „standuhr“ auf den Spot „standuhr“ stellen; für
// tickende Wanduhren das Requisit „uhrenwand“ (z. B. "pos": [0.4, 1.0, -2.74]).

import { registriereOrt } from '../registry.js';
import { raum, tuer, punktlicht, leuchtMaterial, wiederhole, instanzen, setze, spot, keineVerdeckung, gruppe, TX } from '../bibliothek/teile.js';
import { baueWandUhr, baueStanduhr } from '../requisiten/012_uhrmacher.js';

const W = 7.2, T = 5.6, H = 3.1;
const PI = Math.PI;

/** Gemalte Regenstraße für hinter das Schaufenster: Häuser gegenüber mit warmen Fenstern, Laterne, Regenstriche. */
function regenStrasse(bau) {
  return bau.canvasTextur('012|werkstatt|regenstrasse', 1024, 512, (x, b, h, r) => {
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#2b3a55'); g.addColorStop(0.55, '#47597a'); g.addColorStop(1, '#2a3146');
    x.fillStyle = g; x.fillRect(0, 0, b, h);
    // Häuser gegenüber (eckig, gedeckte Farben)
    const farben = ['#5b4b6b', '#4b5f73', '#6b5a4b', '#4f6b5f', '#5f4f5f'];
    let px = -20;
    for (let i = 0; i < 7; i++) {
      const hb = 130 + r() * 70, hh = 230 + r() * 120;
      x.fillStyle = farben[i % farben.length]; x.fillRect(px, h - 90 - hh, hb, hh);
      x.fillStyle = '#3a2e3a'; x.beginPath(); x.moveTo(px - 8, h - 90 - hh); x.lineTo(px + hb / 2, h - 90 - hh - 50 - r() * 30); x.lineTo(px + hb + 8, h - 90 - hh); x.fill();
      for (let fy = 0; fy < 3; fy++) for (let fx = 0; fx < 2; fx++) {
        const an = r() < 0.6;
        x.fillStyle = an ? '#ffcf7a' : '#2f3a4f';
        x.fillRect(px + 22 + fx * (hb / 2), h - 90 - hh + 40 + fy * 80, 34, 46);
      }
      px += hb + 6;
    }
    // Gehweg und Straße mit Spiegelungen
    x.fillStyle = '#323848'; x.fillRect(0, h - 90, b, 90);
    for (let i = 0; i < 18; i++) { x.fillStyle = `rgba(255,207,122,${0.08 + r() * 0.12})`; x.fillRect(r() * b, h - 80 + r() * 70, 30 + r() * 60, 3); }
    // Laterne mit Lichthof
    const lx = b * 0.68;
    const lg = x.createRadialGradient(lx, 150, 4, lx, 150, 90); lg.addColorStop(0, 'rgba(255,220,150,0.9)'); lg.addColorStop(1, 'rgba(255,220,150,0)');
    x.fillStyle = lg; x.fillRect(lx - 100, 50, 200, 200);
    x.fillStyle = '#20242e'; x.fillRect(lx - 4, 150, 8, h - 240);
    // Regen
    x.strokeStyle = 'rgba(210,230,255,0.35)'; x.lineWidth = 1.5;
    for (let i = 0; i < 260; i++) { const sx = r() * b, sy = r() * h; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx - 4, sy + 22 + r() * 14); x.stroke(); }
  });
}

/** Tropfen auf der Scheibe (transparent): kleine Perlen und ein paar Rinnspuren. */
function scheibenTropfen(bau) {
  return bau.canvasTextur('012|werkstatt|scheibe', 512, 512, (x, b, h, r) => {
    x.clearRect(0, 0, b, h);
    for (let i = 0; i < 160; i++) {
      const px = r() * b, py = r() * h, s = 2 + r() * 6;
      x.fillStyle = 'rgba(225,240,255,0.5)'; x.beginPath(); x.ellipse(px, py, s * 0.8, s, 0, 0, 7); x.fill();
      x.fillStyle = 'rgba(255,255,255,0.85)'; x.beginPath(); x.arc(px - s * 0.25, py - s * 0.35, s * 0.25, 0, 7); x.fill();
    }
    x.strokeStyle = 'rgba(225,240,255,0.35)'; x.lineWidth = 3;
    for (let i = 0; i < 14; i++) { let px = r() * b, py = r() * h * 0.6; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 6; k++) { px += (r() - 0.5) * 8; py += 18 + r() * 20; x.lineTo(px, py); } x.stroke(); }
  });
}

/** Weicher Lichtstrahl (Verlauf in Längsrichtung, an den Rändern weich). */
function strahlTextur(bau) {
  return bau.canvasTextur('012|werkstatt|strahl', 64, 256, (x, b, h) => {
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, b, h);
    const q = x.createLinearGradient(0, 0, b, 0);
    q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(0.35, 'rgba(0,0,0,0)'); q.addColorStop(0.65, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,1)');
    x.globalCompositeOperation = 'destination-out'; x.fillStyle = q; x.fillRect(0, 0, b, h);
  });
}

registriereOrt({
  name: 'uhrmacherwerkstatt',
  aliase: ['uhrmacher', 'uhrenladen', 'uhrmacher_werkstatt', 'clockmaker'],
  beschreibung: 'Gemütliche, geheimnisvolle Uhrmacher-Werkstatt: Wand voller Uhren, große Standuhr, Werkbank mit Bankerlampe und Lupe, Ladentheke mit Taschenuhren, Schaufenster mit Regen draußen, Staub im Licht.',
  art: 'innen',
  standard_licht: 'innen_gemuetlich',
  schatten_radius: 7,
  sonne_drehung: 125,
  kamera_grenzen: { min: [-3.45, 0.25, -2.65], max: [3.45, 2.95, 2.65] },
  vorschau: { ansicht: 'totale', spots: ['theke_hinten', 'theke_vorn'] },
  parameter: {
    wand: { typ: 'farbe', standard: '#2f5b55', beschreibung: 'Tapete (dunkles Petrol)' },
    holz: { typ: 'farbe', standard: '#6b4426', beschreibung: 'Holz von Täfelung, Theke und Möbeln' },
    teppich: { typ: 'farbe', standard: '#7a2e2e', beschreibung: 'Teppich (mit goldenem Muster)' },
    standuhr: { typ: 'bool', standard: true, beschreibung: 'große Standuhr hinten rechts (steht still); für ein schwingendes Pendel false und das Requisit „standuhr“ auf den Spot „standuhr“' },
    regen: { typ: 'bool', standard: true, beschreibung: 'draußen regnet es (gemalte Regenstraße, Tropfen auf der Scheibe); false = Himmel in der Farbe der Lichtstimmung' },
    lichtstrahlen: { typ: 'bool', standard: true, beschreibung: 'weiche Lichtstrahlen vom Schaufenster und unter der Lampe (Staub im Licht: dazu Effekt „goldstaub“)' },
  },
  spots: {
    theke_hinten: spot([1.5, 0, -1.25], 0, 'stehen', 'hinter der Ladentheke (Uhrmacher), Blick zur Kamera'),
    theke_vorn: spot([1.5, 0, 0.32], 180, 'stehen', 'vor der Theke (Kunde), schaut zum Uhrmacher'),
    theke_vorn_links: spot([0.6, 0, 0.5], 150, 'stehen', 'vor der Theke links (zweites Kind)'),
    theke_ablage: spot([1.5, 1.03, -0.5], 0, 'ablage', 'auf der Glasplatte der Theke'),
    werkbank: spot([-2.1, 0, -1.6], 180, 'stehen', 'an der Werkbank, arbeitet (Rücken zur Kamera)'),
    werkbank_sitzen: spot([-2.1, 0, -1.62], 180, 'sitzen', 'auf dem Hocker an der Werkbank', 0.62),
    werkbank_ablage: spot([-2.5, 0.9, -2.3], 0, 'ablage', 'auf der Werkbank'),
    uhrenwand: spot([0.5, 0, -1.55], 180, 'stehen', 'vor der Uhrenwand, schaut die Uhren an'),
    mitte: spot([0.2, 0, 1.0], 0, 'stehen', 'Raummitte, Blick zur Kamera'),
    fenster: spot([2.85, 0, -0.85], 90, 'stehen', 'am Schaufenster, schaut hinaus in den Regen'),
    tuer: spot([2.6, 0, 2.1], 180, 'stehen', 'gerade zur Ladentür hereingekommen'),
    regal: spot([-2.75, 0, -0.6], -90, 'stehen', 'vor dem Regal an der linken Wand'),
    standuhr: spot([2.75, 0, -2.5], 0, 'ablage', 'Platz für das Requisit „standuhr“ (mit "standuhr": false im Ort)'),
  },
  ansichten: {
    totale: { pos: [-3.2, 2.55, 2.55], blick: [1.0, 0.95, -1.9], fov: 62, beschreibung: 'aus der vorderen linken Ecke über Werkstatt, Theke und Uhrenwand' },
    theke: { pos: [-1.1, 1.5, 1.75], blick: [1.45, 1.3, -0.8], fov: 50, beschreibung: 'schräg auf die Ladentheke (Uhrmacher dahinter, Kunde davor im Profil)' },
    werkbank: { pos: [-1.2, 1.7, -0.6], blick: [-2.2, 1.0, -2.75], fov: 52, beschreibung: 'auf die Werkbank mit Lampe, Lupe und Zahnrädern' },
    uhrenwand: { pos: [0.4, 1.6, 2.3], blick: [0.3, 2.05, -2.8], fov: 62, beschreibung: 'auf die Wand voller Uhren' },
    standuhr: { pos: [0.15, 1.4, -1.75], blick: [2.75, 1.55, -2.55], fov: 50, beschreibung: 'auf die große Standuhr (hinter der Theke vorbei)' },
    fenster: { pos: [1.1, 1.5, 1.75], blick: [3.6, 1.55, -0.95], fov: 56, beschreibung: 'aufs Schaufenster mit dem Regen draußen' },
    tuer: { pos: [-0.7, 1.6, -0.7], blick: [2.6, 1.25, 2.8], fov: 56, beschreibung: 'auf die Ladentür (von innen)' },
  },
  textflaechen: {
    schild: { beschreibung: 'Holzschild über der Uhrenwand (1.6 × 0.4 m), ohne Text „UHRMACHER“' },
    zettel: { beschreibung: 'kleiner Zettel auf der Theke (0.34 × 0.22 m), ohne Text unsichtbar – z. B. „NUR IM NOTFALL!“' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const Tx = bau.TEXTUREN;
    const welt = new THREE.Group();
    const add = (m) => { welt.add(m); return m; };
    const r = ctx.zufall;
    const R = { b: W, t: T };
    const holzMat = bau.material('#ffffff', { map: Tx.holz(o.holz), rau: 0.7 });
    const holzDunkel = bau.material('#ffffff', { map: Tx.holz('#4a2e1c'), rau: 0.75 });
    const messing = bau.material('#e0b54a', { metall: 0.35, rau: 0.3, leuchten: 0.1, leucht_farbe: '#ffd27a' });

    // Raum: Tapete oben, Holzboden, dunkle Decke; Schaufenster in der rechten Wand
    const wand = bau.material('#ffffff', { map: wiederhole(ctx, Tx.tapete(o.wand, 'streifen'), 1, 1), rau: 0.95 });
    const boden = bau.material('#ffffff', { map: wiederhole(ctx, Tx.holz('#6a4a32'), 1, 1), rau: 0.8 });
    add(raum(ctx, { b: W, t: T, h: H, wand, boden, texturMeter: 1.6, bodenMeter: 2.2, decke: '#5a4030', sockel: null, oeffnungen: [{ wand: 'rechts', u0: -1.9, u1: 0.2, y0: 0.75, y1: 2.45 }] }));
    // Täfelung (Holz) bis 0.95 m an allen Wänden + Leiste
    const taef = (L, x, z, dreh) => { const g = new THREE.Group(); g.add(bau.klotz(L, 0.95, 0.04, o.holz, [0, 0, 0], { material: holzMat })); g.add(bau.klotz(L, 0.06, 0.07, '#4a2e1c', [0, 0.92, 0.01], { material: holzDunkel })); setze(g, x, 0, z, dreh); keineVerdeckung(g); return add(g); };
    taef(W - 0.1, 0, -T / 2 + 0.03, 0);
    taef(T - 0.1, -W / 2 + 0.03, 0, 90);
    taef(1.0, W / 2 - 0.03, -2.35, -90); taef(2.4, W / 2 - 0.03, 1.4, -90);
    taef(W - 0.1, 0, T / 2 - 0.03, 180);
    // Deckenbalken
    for (const z of [-1.5, 0.3, 2.0]) add(bau.klotz(W, 0.22, 0.24, '#4a2e1c', [0, H - 0.22, z], { material: holzDunkel })).userData.keine_verdeckung = true;
    // Teppich mit goldenem Muster
    const tep = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.4), bau.material('#ffffff', { map: Tx.teppich(o.teppich, '#d9b25a'), rau: 0.95 }));
    tep.rotation.x = -PI / 2; tep.position.set(0.2, 0.012, 0.9); tep.receiveShadow = true; add(tep);

    // ---- Uhrenwand (hinten): viele Uhren in drei Feldern, dazu ein großes Achteck in der Mitte
    const uhrRahmen = ['#8a5a33', '#d9a93a', '#2f6f6a', '#b5523b', '#5a3520', '#e0b54a', '#3a4a6b', '#7a2e2e'];
    const stile = ['creme', 'weiss', 'dunkel', 'creme', 'weiss'];
    const formen = ['acht', 'quadrat', 'rund', 'acht', 'sonne', 'kuckuck', 'quadrat', 'regulator', 'acht', 'rund'];
    const felder = [
      { x0: -3.35, x1: -0.95, y0: 1.95, y1: 2.95, zellen: [4, 2] },     // über der Werkbank
      { x0: -0.8, x1: 2.1, y0: 1.0, y1: 2.95, zellen: [5, 4] },         // Mitte
      { x0: 3.15, x1: 3.5, y0: 1.2, y1: 2.9, zellen: [1, 3] },          // rechts neben der Standuhr
    ];
    for (const f of felder) {
      const [nx, ny] = f.zellen;
      const cw = (f.x1 - f.x0) / nx, ch = (f.y1 - f.y0) / ny;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const cx = f.x0 + (i + 0.5) * cw, cy = f.y1 - (j + 0.5) * ch;
        if (f.zellen[0] === 5 && Math.abs(cx - 0.6) < 0.7 && Math.abs(cy - 2.2) < 0.55) continue;   // Platz für das große Achteck
        if (r() < 0.12) continue;
        let form = formen[Math.floor(r() * formen.length)];
        if (form === 'regulator' && (j > 0 || ch * ny < 1.2)) form = 'acht';
        if (form === 'kuckuck' && j === ny - 1 && f.y0 < 1.5) form = 'quadrat';
        const maxR = Math.min(cw, ch) * 0.36;
        const rr = form === 'regulator' ? Math.min(0.08, maxR) : form === 'kuckuck' ? Math.min(0.1, maxR) : maxR * (0.65 + 0.35 * r());
        const u = baueWandUhr(ctx, { form, r: rr, rahmen: uhrRahmen[Math.floor(r() * uhrRahmen.length)], stil: stile[Math.floor(r() * stile.length)], zeit: [Math.floor(r() * 12), Math.floor(r() * 12) * 5], sekunde: false });
        u.position.set(cx + (r() - 0.5) * cw * 0.18, cy + (r() - 0.5) * ch * 0.15, -T / 2 + 0.06);
        if (u.userData.pendel) u.userData.pendel.rotation.z = (r() - 0.5) * 0.3;
        keineVerdeckung(u); add(u);
      }
    }
    const gross = baueWandUhr(ctx, { form: 'acht', r: 0.42, rahmen: '#d9a93a', stil: 'creme', zeit: [11, 55] });
    gross.position.set(0.6, 2.2, -T / 2 + 0.07); keineVerdeckung(gross); add(gross);
    // Holzschild über der Uhrenwand (Textfläche)
    const schildB = 1.6, schildH = 0.4;
    add(bau.kiste(schildB + 0.1, schildH + 0.1, 0.05, '#4a2e1c', { material: holzDunkel, pos: [0.6, 2.83, -T / 2 + 0.06] }));
    const sf = new THREE.Mesh(new THREE.PlaneGeometry(schildB, schildH), new THREE.MeshStandardMaterial({ map: ctx.textTextur({ text: 'UHRMACHER', farbe: '#f2c14e', hintergrund: '#5a3520', breite: 800, hoehe: 200, polster: 0.12, schrift: 'lilita', radius: 0 }), roughness: 0.7, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.08 }));
    sf.position.set(0.6, 2.83, -T / 2 + 0.09); add(sf);
    ctx.textflaeche('schild', sf, { breite: 800, hoehe: 200, hintergrund: '#5a3520', farbe: '#f2c14e', schrift: 'lilita', leer_sichtbar: true });

    // ---- Standuhr hinten rechts (steht still – das Requisit „standuhr“ tickt)
    if (o.standuhr) { const su = baueStanduhr(ctx, { holz: '#4a2e1c', uhrzeit: '11:55' }); setze(su, 2.75, 0, -2.5); add(su); }

    // ---- Werkbank hinten links mit Lochwand, Bankerlampe, Lupe, Uhrwerk, Werkzeug
    const bank = new THREE.Group();
    bank.add(bau.klotz(2.5, 0.08, 0.8, o.holz, [0, 0.82, 0], { material: holzMat }));
    bank.add(bau.klotz(2.4, 0.66, 0.66, o.holz, [0, 0.12, -0.04], { material: holzDunkel }));
    for (let i = 0; i < 6; i++) { const sx = -1.0 + (i % 3) * 1.0, sy = 0.3 + Math.floor(i / 3) * 0.28; bank.add(bau.kiste(0.86, 0.22, 0.02, '#6b4426', { material: holzMat, pos: [sx, sy, 0.3] })); const kn = bau.kugel(0.025, '#e0b54a', { material: messing, detail: 1 }); kn.position.set(sx, sy, 0.33); bank.add(kn); }
    for (const x of [-1.2, 1.2]) bank.add(bau.klotz(0.08, 0.12, 0.7, '#4a2e1c', [x, 0, 0], { material: holzDunkel }));
    // Lochwand mit Werkzeug
    const loch = bau.canvasTextur('012|werkstatt|lochwand', 256, 128, (x, b, h) => { x.fillStyle = '#c9a26b'; x.fillRect(0, 0, b, h); x.fillStyle = 'rgba(60,40,20,0.55)'; for (let i = 0; i < 16; i++) for (let j = 0; j < 8; j++) { x.beginPath(); x.arc(8 + i * 16, 8 + j * 16, 2.2, 0, 7); x.fill(); } });
    const lw = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.78), bau.material('#ffffff', { map: loch, rau: 0.9 })); lw.position.set(0, 1.32, -0.36); bank.add(lw);
    const wz = ['#c8ccd4', '#e0403a', '#2f6fdb', '#f7cf2d', '#8c939b', '#46a83a'];
    for (let i = 0; i < 11; i++) { const lang = 0.14 + r() * 0.2; const w = bau.kiste(0.025 + r() * 0.02, lang, 0.02, wz[i % wz.length], { pos: [-1.0 + i * 0.2, 1.5 - lang / 2, -0.33], metall: 0.25, rau: 0.4 }); w.rotation.z = (r() - 0.5) * 0.3; bank.add(w); }
    // Bankerlampe (grüner Glasschirm, Messingfuß) – leuchtet warm
    const lampe = new THREE.Group();
    lampe.add(bau.zylinder(0.09, 0.11, 0.03, '#e0b54a', { material: messing, segmente: 8 }));
    lampe.add(bau.kiste(0.025, 0.36, 0.025, '#e0b54a', { material: messing, pos: [0, 0.2, 0] }));
    const schirm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, 0.13, 8, 1, true), leuchtMaterial(ctx, '#2f8f5a', { tag: 0.45, nacht: 0.9, leucht: '#3fbf7a', seite: 'beide', rau: 0.3 })); schirm.position.y = 0.4; lampe.add(schirm);
    const birne = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), leuchtMaterial(ctx, '#fff2c8', { tag: 1.4, nacht: 2.2, leucht: '#ffe3a0' })); birne.position.y = 0.36; lampe.add(birne);
    keineVerdeckung(lampe);
    setze(lampe, -0.7, 0.9, -0.15); bank.add(lampe);
    // Lupe am Arm
    const lupe = new THREE.Group();
    lupe.add(bau.kiste(0.03, 0.45, 0.03, '#b8862e', { material: messing, pos: [0, 0.22, 0] }));
    const arm = bau.kiste(0.32, 0.025, 0.025, '#b8862e', { material: messing, pos: [0.15, 0.45, 0] }); lupe.add(arm);
    const lring = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.014, 6, 16), messing); lring.position.set(0.32, 0.38, 0.02); lring.rotation.x = -0.9; lupe.add(lring);
    const lglas = new THREE.Mesh(new THREE.CircleGeometry(0.085, 16), new THREE.MeshStandardMaterial({ color: new THREE.Color('#cfe8ff'), transparent: true, opacity: 0.35, roughness: 0.05, metalness: 0.2, depthWrite: false })); lglas.position.copy(lring.position); lglas.rotation.x = -0.9 - PI / 2; lupe.add(lglas);
    keineVerdeckung(lupe);
    setze(lupe, 0.15, 0.86, -0.1); bank.add(lupe);
    // offenes Uhrwerk mit Zahnrädern auf einem Tuch
    bank.add(bau.klotz(0.5, 0.01, 0.36, '#2f5b55', [0.45, 0.86, 0.12], { rau: 1 }));
    const zahn = (rr, f, n) => { const z = new THREE.Group(); z.add(bau.zylinder(rr, rr, 0.02, f, { segmente: 16, metall: 0.35, rau: 0.35 })); for (let k = 0; k < n; k++) { const zz = bau.kiste(rr * 0.35, 0.02, rr * 0.3, f, { pos: [Math.cos((k / n) * 2 * PI) * rr, 0, Math.sin((k / n) * 2 * PI) * rr], metall: 0.35 }); zz.rotation.y = -(k / n) * 2 * PI; z.add(zz); } return z; };
    for (const [x, z, rr, f, n] of [[0.35, 0.1, 0.07, '#e0b54a', 12], [0.5, 0.2, 0.045, '#c8ccd4', 9], [0.58, 0.05, 0.035, '#e0b54a', 8], [0.28, 0.22, 0.03, '#b87333', 8]]) { const z0 = zahn(rr, f, n); z0.position.set(x, 0.875, z); bank.add(z0); }
    const offen = baueWandUhr(ctx, { form: 'acht', r: 0.1, rahmen: '#d9a93a', stil: 'weiss', zeit: [4, 20] }); offen.rotation.x = -PI / 2 + 0.25; offen.position.set(-0.25, 0.92, 0.12); bank.add(offen);
    for (let i = 0; i < 4; i++) { const t = bau.kiste(0.12 + r() * 0.06, 0.012, 0.015, ['#c8ccd4', '#e0403a', '#2f6fdb'][i % 3], { pos: [-0.95 + i * 0.07, 0.868, 0.2], metall: 0.3 }); t.rotation.y = 0.3 + r() * 0.4; bank.add(t); }
    const schraubstock = new THREE.Group(); schraubstock.add(bau.klotz(0.16, 0.08, 0.12, '#3a4a6b', [0, 0, 0], { metall: 0.3, rau: 0.4 })); schraubstock.add(bau.klotz(0.04, 0.1, 0.12, '#3a4a6b', [-0.06, 0.08, 0], { metall: 0.3 })); schraubstock.add(bau.klotz(0.04, 0.1, 0.12, '#3a4a6b', [0.06, 0.08, 0], { metall: 0.3 }));
    setze(schraubstock, 1.05, 0.86, 0.15); bank.add(schraubstock);
    setze(bank, -2.1, 0, -T / 2 + 0.42); add(bank);
    // Hocker
    add(setze(gruppe(ctx, bau.zylinder(0.2, 0.2, 0.06, '#7a2e2e', { pos: [0, 0.6, 0], segmente: 8 }), bau.zylinder(0.03, 0.03, 0.58, '#2f3238', { pos: [0, 0.29, 0], segmente: 8 }), bau.zylinder(0.18, 0.2, 0.03, '#2f3238', { pos: [0, 0.015, 0], segmente: 8 })), -2.1, 0, -1.55));
    punktlicht(ctx, welt, [-2.8, 1.35, -2.4], { farbe: '#ffd08a', basis: 1.6, weite: 4.5, abfall: 1.4 });

    // ---- Ladentheke mit Glasvitrine voller Taschenuhren
    const theke = new THREE.Group();
    theke.add(bau.klotz(2.1, 0.8, 0.66, o.holz, [0, 0, 0], { material: holzMat, rund: 0.02 }));
    theke.add(bau.klotz(2.2, 0.05, 0.72, '#4a2e1c', [0, 0.8, 0], { material: holzDunkel }));
    for (let i = 0; i < 3; i++) theke.add(bau.kiste(0.6, 0.5, 0.02, '#4a2e1c', { material: holzDunkel, pos: [-0.68 + i * 0.68, 0.42, 0.34] }));
    theke.add(bau.klotz(2.0, 0.02, 0.6, '#7a1f2e', [0, 0.85, 0], { rau: 1 }));                      // Samt
    for (const [x, z, h] of [[-1.02, 0, 0.17], [1.02, 0, 0.17], [0, -0.31, 0.17], [0, 0.31, 0.17]]) theke.add(bau.klotz(x ? 0.03 : 2.06, h, x ? 0.64 : 0.03, '#e0b54a', [x, 0.85, z], { material: messing }));
    const vglas = new THREE.Mesh(new THREE.PlaneGeometry(2.04, 0.62), new THREE.MeshStandardMaterial({ color: new THREE.Color('#d8eef8'), transparent: true, opacity: 0.18, roughness: 0.05, metalness: 0.1, depthWrite: false }));
    vglas.rotation.x = -PI / 2; vglas.position.y = 1.02; vglas.userData.keine_verdeckung = true; theke.add(vglas);
    const goldUhr = bau.material('#f2c14e', { metall: 0.35, rau: 0.3, leuchten: 0.28, leucht_farbe: '#f2c14e' });
    const blattMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#fff6df'), emissive: new THREE.Color('#fff2d0'), emissiveIntensity: 0.35, roughness: 0.5 });
    for (let i = 0; i < 7; i++) {
      const tu = new THREE.Group();
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.022, 8, 1, false, PI / 8), goldUhr); tu.add(c);
      const bl = new THREE.Mesh(new THREE.CircleGeometry(0.04, 8, PI / 8), blattMat); bl.rotation.x = -PI / 2; bl.position.y = 0.012; tu.add(bl);
      tu.rotation.set(0.35 * (r() - 0.5), r() * PI, 0.25 * (r() - 0.5));
      tu.position.set(-0.85 + i * 0.28, 0.88, (i % 2 ? -0.12 : 0.1)); theke.add(tu);
    }
    // Tischklingel und Zettel (Textfläche)
    const klingel = new THREE.Group(); klingel.add(bau.zylinder(0.06, 0.07, 0.02, '#2f3238', { segmente: 12 })); const kk = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 8, 0, 2 * PI, 0, PI / 2), messing); kk.position.y = 0.01; klingel.add(kk);
    setze(klingel, 0.78, 1.03, 0.18); theke.add(klingel);
    const zettel = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.22), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }));
    zettel.rotation.x = -PI / 2 + 0.05; zettel.rotation.z = 0.12; zettel.position.set(-0.55, 1.035, 0.16); zettel.visible = false; theke.add(zettel);
    ctx.textflaeche('zettel', zettel, { breite: 340, hoehe: 220, hintergrund: '#fff8e0', farbe: '#7a2e2e', schrift: 'hand', polster: 0.12 });
    setze(theke, 1.5, 0, -0.55); add(theke);
    // Hängelampe über der Theke
    const hl = new THREE.Group();
    hl.add(bau.zylinder(0.01, 0.01, 0.62, '#2f3238', { pos: [0, -0.31, 0], segmente: 6, schatten: false }));
    const hs = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.26, 0.2, 8, 1, true), leuchtMaterial(ctx, '#b8862e', { tag: 0.2, nacht: 0.45, leucht: '#ffd27a', seite: 'beide', rau: 0.4 })); hs.position.y = -0.72; hl.add(hs);
    const hb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), leuchtMaterial(ctx, '#fff2c8', { tag: 0.8, nacht: 1.3, leucht: '#ffe3a0' })); hb.position.y = -0.76; hl.add(hb);
    keineVerdeckung(hl); setze(hl, 1.5, H, -0.35); add(hl);
    punktlicht(ctx, welt, [1.5, H - 0.95, -0.2], { farbe: '#ffcf8a', basis: 1.35, weite: 6, abfall: 1.3 });

    // ---- linke Wand: Regal mit Uhren und Kästchen, Schubladenschrank mit Glassturz-Uhr
    const regal = new THREE.Group();
    regal.add(bau.klotz(2.0, 2.4, 0.4, o.holz, [0, 0, 0], { material: holzDunkel }));
    for (let f = 0; f < 4; f++) {
      const y = 0.35 + f * 0.55;
      regal.add(bau.klotz(1.9, 0.04, 0.36, '#6b4426', [0, y, 0.03], { material: holzMat }));
      for (let i = 0; i < 4; i++) {
        const x = -0.7 + i * 0.47 + (r() - 0.5) * 0.08;
        const art = (f + i) % 3;
        if (art === 0) { const u = baueWandUhr(ctx, { form: ['acht', 'quadrat', 'rund'][(i + f) % 3], r: 0.1 + r() * 0.04, rahmen: uhrRahmen[(i * 3 + f) % uhrRahmen.length], stil: stile[(i + f) % stile.length], zeit: [Math.floor(r() * 12), Math.floor(r() * 12) * 5] }); u.position.set(x, y + 0.17, 0.12); regal.add(u); }
        else if (art === 1) regal.add(bau.klotz(0.22, 0.14 + r() * 0.12, 0.2, ['#7a2e2e', '#2f5b55', '#3a4a6b', '#c9a26b'][i % 4], [x, y + 0.02, 0.05], { rund: 0.01, rau: 0.8 }));
        else { for (let k = 0; k < 3; k++) regal.add(bau.klotz(0.06, 0.24 + r() * 0.06, 0.2, ['#8a3b2e', '#2f4f6b', '#6b5a2e'][k], [x - 0.07 + k * 0.07, y + 0.02, 0.05], { rau: 0.9 })); }
      }
    }
    keineVerdeckung(regal);
    setze(regal, -W / 2 + 0.22, 0, -0.6, 90); add(regal);
    const schrank = new THREE.Group();
    schrank.add(bau.klotz(1.3, 1.05, 0.45, o.holz, [0, 0, 0], { material: holzDunkel }));
    for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const x = -0.52 + i * 0.26, y = 0.17 + j * 0.24; schrank.add(bau.kiste(0.22, 0.2, 0.02, '#6b4426', { material: holzMat, pos: [x, y, 0.23] })); const kn = bau.kugel(0.018, '#e0b54a', { material: messing, detail: 1 }); kn.position.set(x, y, 0.25); schrank.add(kn); }
    const sturz = new THREE.Group();
    sturz.add(bau.zylinder(0.2, 0.22, 0.05, '#4a2e1c', { material: holzDunkel, segmente: 8 }));
    const kl = baueWandUhr(ctx, { form: 'acht', r: 0.09, rahmen: '#e0b54a', stil: 'creme', zeit: [7, 35] }); kl.position.set(0, 0.2, 0); sturz.add(kl);
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.38, 8, 1, false), new THREE.MeshStandardMaterial({ color: new THREE.Color('#dff2ff'), transparent: true, opacity: 0.16, roughness: 0.05, depthWrite: false })); dome.position.y = 0.22; sturz.add(dome);
    setze(sturz, 0, 1.05, 0.0); schrank.add(sturz);
    keineVerdeckung(schrank);
    setze(schrank, -W / 2 + 0.25, 0, 1.6, 90); add(schrank);

    // ---- Schaufenster (rechte Wand): Rahmen, Sprossen, Auslage, Regenstraße dahinter, Tropfen auf der Scheibe
    const fen = new THREE.Group();
    const fb = 2.1, fh = 1.7;
    if (o.regen) {
      const bild = new THREE.Mesh(new THREE.PlaneGeometry(fb + 2.6, fh + 1.6), new THREE.MeshBasicMaterial({ map: regenStrasse(bau), fog: false }));
      bild.position.set(0, 0, -0.9); bild.userData.keine_verdeckung = true; fen.add(bild);
    } else {
      const himmel = new THREE.MeshBasicMaterial({ color: 0xfff4d8, fog: false }); ctx.fenster(himmel, 1.15);
      const bild = new THREE.Mesh(new THREE.PlaneGeometry(fb + 2.6, fh + 1.6), himmel); bild.position.set(0, 0, -0.9); bild.userData.keine_verdeckung = true; fen.add(bild);
    }
    const rahmen = '#4a2e1c';
    fen.add(bau.kiste(fb + 0.18, 0.1, 0.16, rahmen, { material: holzDunkel, pos: [0, fh / 2 + 0.05, 0] }));
    fen.add(bau.kiste(fb + 0.34, 0.08, 0.42, rahmen, { material: holzDunkel, pos: [0, -fh / 2 - 0.04, 0.12] }));
    for (const s of [-1, 1]) fen.add(bau.kiste(0.09, fh, 0.16, rahmen, { material: holzDunkel, pos: [s * (fb / 2 + 0.045), 0, 0] }));
    for (const x of [-fb / 6, fb / 6]) fen.add(bau.kiste(0.05, fh, 0.08, rahmen, { material: holzDunkel, pos: [x, 0, 0], schatten: false }));
    fen.add(bau.kiste(fb, 0.05, 0.08, rahmen, { material: holzDunkel, pos: [0, fh * 0.22, 0], schatten: false }));
    if (o.regen) {
      const tr = new THREE.Mesh(new THREE.PlaneGeometry(fb, fh), new THREE.MeshBasicMaterial({ map: wiederhole(ctx, scheibenTropfen(bau), 2, 1.6), transparent: true, depthWrite: false, fog: false }));
      tr.position.z = 0.01; tr.userData.keine_verdeckung = true; fen.add(tr);
    }
    // Auslage: Samtstufe mit Taschenuhren auf Ständern
    fen.add(bau.kiste(fb - 0.1, 0.12, 0.34, '#7a1f2e', { pos: [0, -fh / 2 + 0.06, 0.2], rau: 1 }));
    for (let i = 0; i < 4; i++) {
      const st = new THREE.Group();
      st.add(bau.kiste(0.02, 0.14, 0.02, '#e0b54a', { material: messing, pos: [0, 0.07, 0] }));
      const tu = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.022, 8, 1, false, PI / 8), goldUhr); tu.rotation.x = PI / 2; tu.position.y = 0.2; st.add(tu);
      const bl = new THREE.Mesh(new THREE.CircleGeometry(0.048, 8, PI / 8), blattMat); bl.position.set(0, 0.2, 0.012); st.add(bl);
      st.position.set(-0.75 + i * 0.5, -fh / 2 + 0.12, 0.2); st.rotation.y = 0; fen.add(st);
    }
    keineVerdeckung(fen);
    fen.position.set(W / 2, 1.6, -0.85); fen.rotation.y = -PI / 2; add(fen);

    // ---- Ladentür vorn rechts mit Glöckchen, Garderobe mit Schirm
    tuer(ctx, welt, { wand: 'vorne', u: 2.6, raum: R, farbe: '#4a2e1c', b: 0.95, h: 2.2 });
    const glocke = new THREE.Group(); glocke.add(bau.kiste(0.2, 0.02, 0.02, '#2f3238', { pos: [0, 0.1, 0] })); const gl = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.09, 8, 1, true), messing); gl.position.set(0.07, 0.04, 0); glocke.add(gl);
    keineVerdeckung(glocke); setze(glocke, 2.6, 2.35, T / 2 - 0.08); add(glocke);
    const gard = new THREE.Group(); gard.add(bau.zylinder(0.02, 0.02, 1.8, '#4a2e1c', { pos: [0, 0.9, 0], segmente: 6 })); gard.add(bau.zylinder(0.22, 0.24, 0.03, '#4a2e1c', { segmente: 8 }));
    gard.add(bau.kiste(0.3, 0.6, 0.12, '#5a4a6b', { pos: [0.08, 1.35, 0.06], rund: 0.03 }));   // Mantel
    const schirmGriff = bau.kiste(0.025, 0.85, 0.025, '#2f3238', { pos: [-0.14, 0.45, 0.05] }); schirmGriff.rotation.z = 0.12; gard.add(schirmGriff);
    keineVerdeckung(gard); setze(gard, 1.55, 0, T / 2 - 0.3); add(gard);

    // ---- Lichtstrahlen mit Staub (statisch, additiv): vom Schaufenster schräg auf den Boden, Kegel unter der Lampe
    if (o.lichtstrahlen) {
      const sm = new THREE.MeshBasicMaterial({ map: strahlTextur(bau), color: new THREE.Color('#ffe9b8').multiplyScalar(0.2), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
      const strahlen = new THREE.Group();
      for (let i = 0; i < 3; i++) {
        const p = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 3.0), sm); p.geometry = p.geometry.clone(); p.geometry.translate(0, -1.5, 0);
        p.position.set(W / 2 - 0.05, 2.25, -1.55 + i * 0.7); p.rotation.set(0, PI / 2 + 0.35 * (i - 1) * 0.3, -0.95);
        p.userData.keine_verdeckung = true; strahlen.add(p);
      }
      const km = new THREE.MeshBasicMaterial({ map: strahlTextur(bau), color: new THREE.Color('#ffd89a').multiplyScalar(0.22), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
      for (let i = 0; i < 2; i++) {
        const k = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.6), km); k.geometry = k.geometry.clone(); k.geometry.translate(0, -0.8, 0);
        k.position.set(1.5, H - 0.8, -0.6); k.rotation.y = i * PI / 2; k.userData.keine_verdeckung = true; strahlen.add(k);
      }
      strahlen.traverse((m) => { if (m.isMesh) { m.castShadow = false; m.receiveShadow = false; } });
      add(strahlen);
    }
    return welt;
  },
});
