// Requisiten für Film 013 „In dieser Stadt wird jede Zeichnung lebendig“ (auch sonst nutzbar):
//   hundeball        – roter Gummiball mit weißem Streifen (Hund fängt ihn, liegt allein im Gras)
//   napf             – Hundenapf aus Metall, mit Futter; „lage“ stehend/umgekippt/seitlich, „verstreut“ = Futter am Boden
//   hundefoto        – Sofortbild von Buddy (zum Halten; Bild zeigt nach vorn oder zur haltenden Figur)
//   vermisst_plakat  – Vermisst-Plakat mit Buddys Bild, „VERMISST“ und Abreißzetteln – für Wände, Zäune, Laternen
//   gartentor        – weißes Lattentor mit Pfosten (öffnet mit „oeffnen“ oder Parameter „offen“)
//   haustuer         – Haustür mit Rahmen (öffnet nach innen, „oeffnen“ / „offen“)
// animiere() setzt den Grundzustand (Tor/Tür nach „offen“, Größe nach „zeichnung_lebt“) jedes Bild zurück.

import { registriereRequisit } from '../registry.js';
import { grund013, gartentor, haustuer } from './013_bauteile.js';
import { zeichneBuddyBild } from './013_zeichnungen.js';

const PI = Math.PI;

registriereRequisit({
  name: 'hundeball', aliase: ['gummiball', 'roter_ball'],
  beschreibung: 'Roter Gummiball mit weißem Streifen (Ø ≈ 0.2 m) – zum Werfen, Fangen, allein im Gras liegen.',
  groesse: 0.2, griff: 'hand', halte_versatz: [0, 0.04, 0.05],
  parameter: {
    farbe: { typ: 'farbe', standard: '#e3261f', beschreibung: 'Ball' },
    streifen: { typ: 'farbe', standard: '#ffffff', beschreibung: 'Streifen' },
    radius: { typ: 'zahl', min: 0.04, max: 1, standard: 0.1, beschreibung: 'Radius in m' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const g = new THREE.Group();
    const r = o.radius;
    const k = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), bau.material(o.farbe, { rau: 0.35 }));
    k.position.y = r; k.castShadow = k.receiveShadow = true; g.add(k);
    const band = new THREE.Mesh(new THREE.TorusGeometry(r * 1.002, r * 0.12, 8, 40), bau.material(o.streifen, { rau: 0.4 }));
    band.position.y = r; band.rotation.set(PI / 2 - 0.35, 0.4, 0); g.add(band);
    return g;
  },
  animiere: grund013,
});

registriereRequisit({
  name: 'napf', aliase: ['hundenapf', 'futternapf', 'dog_bowl'],
  beschreibung: 'Glänzender Hundenapf aus Metall (Ø ≈ 0.34 m), mit Futter – stehend, umgekippt oder auf der Seite; „verstreut“ legt Futterbröckchen um ihn herum (fallen gelassen).',
  groesse: 0.35, griff: 'beide', halte_versatz: [0, 0.06, 0.12],
  parameter: {
    futter: { typ: 'bool', standard: true, beschreibung: 'Futter im Napf (nur stehend)' },
    lage: { typ: 'wahl', werte: ['stehend', 'umgekippt', 'seitlich'], standard: 'stehend', beschreibung: 'stehend, umgekippt (Boden oben) oder seitlich (rollt aus)' },
    verstreut: { typ: 'bool', standard: false, beschreibung: 'Futterbröckchen liegen verstreut am Boden' },
    farbe: { typ: 'farbe', standard: '#dfe4ea', beschreibung: 'Metall' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const g = new THREE.Group();
    const napf = new THREE.Group();
    const profil = [[0.0, 0.0], [0.125, 0.0], [0.135, 0.012], [0.172, 0.075], [0.178, 0.085], [0.17, 0.088], [0.135, 0.03], [0.0, 0.026]].map(([x, y]) => new THREE.Vector2(x, y));
    const metall = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.farbe), metalness: 0.35, roughness: 0.28, side: THREE.DoubleSide, emissive: new THREE.Color('#9aa3ad'), emissiveIntensity: 0.12 });
    const schale = new THREE.Mesh(new THREE.LatheGeometry(profil, 32), metall);
    schale.castShadow = schale.receiveShadow = true; napf.add(schale);
    const rand = bau.torus(0.175, 0.008, o.farbe, { metall: 0.75, rau: 0.2 }); rand.rotation.x = PI / 2; rand.position.y = 0.084; napf.add(rand);
    // kleines Pfoten-Zeichen vorn
    const pfote = bau.canvasTextur('013|napf|pfote', 64, 64, (x) => { x.fillStyle = '#6d7580'; x.beginPath(); x.ellipse(32, 40, 13, 11, 0, 0, 7); x.fill(); for (const [a, b] of [[16, 22], [27, 15], [38, 15], [49, 22]]) { x.beginPath(); x.arc(a, b, 6, 0, 7); x.fill(); } });
    const pf = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.05), new THREE.MeshStandardMaterial({ map: pfote, transparent: true, metalness: 0.4, roughness: 0.4 }));
    pf.position.set(0, 0.05, 0.157); pf.rotation.x = -0.45; napf.add(pf);
    const r = ctx.zufall;
    const brocken = (n, flaeche) => {
      const geo = new THREE.BoxGeometry(0.024, 0.016, 0.022);
      const mat = bau.material('#8a5a33', { rau: 0.9 });
      const m = new THREE.InstancedMesh(geo, mat, n);
      const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(1, 1, 1), P = new THREE.Vector3();
      const farben = ['#8a5a33', '#a0683a', '#6f4527'];
      for (let i = 0; i < n; i++) { flaeche(P); E.set(r() * 3, r() * 3, r() * 3); Q.setFromEuler(E); M.compose(P, Q, S); m.setMatrixAt(i, M); m.setColorAt(i, new THREE.Color(farben[i % 3])); }
      m.castShadow = true; m.userData.keine_verdeckung = true;
      return m;
    };
    if (o.futter && o.lage === 'stehend') napf.add(brocken(46, (P) => { const a = r() * 2 * PI, rr = Math.sqrt(r()) * 0.13; P.set(Math.cos(a) * rr, 0.04 + r() * 0.03 + (0.13 - rr) * 0.15, Math.sin(a) * rr); }));
    if (o.lage === 'umgekippt') { napf.rotation.x = PI; napf.position.y = 0.09; }
    else if (o.lage === 'seitlich') { napf.rotation.z = PI / 2 - 0.25; napf.position.set(0.02, 0.17, 0); }
    g.add(napf);
    if (o.verstreut) g.add(brocken(34, (P) => { const a = r() * 2 * PI, rr = 0.2 + r() * 0.45; P.set(Math.cos(a) * rr, 0.008, Math.sin(a) * rr * 0.8 + 0.12); }));
    return g;
  },
  animiere: grund013,
});

registriereRequisit({
  name: 'hundefoto', aliase: ['foto_buddy', 'sofortbild'],
  beschreibung: 'Sofortbild (0.2 × 0.24 m) von Buddy, dem golden-braunen Klötzchen-Welpen mit rotem Halsband – zum Halten; das Bild zeigt nach vorn (zum Zuschauer) oder zur haltenden Figur.',
  groesse: 0.25, griff: 'hand', halte_versatz: [0, 0.12, 0.07],
  parameter: {
    zeigt: { typ: 'wahl', werte: ['vorne', 'figur'], standard: 'vorne', beschreibung: 'Bild zeigt nach vorn (zum Zuschauer) oder zur haltenden Figur' },
    rahmen: { typ: 'farbe', standard: '#fbfaf5', beschreibung: 'weißer Rand' },
  },
  baue(ctx, o) {
    const { THREE, bau } = ctx;
    const g = new THREE.Group();
    const B = 0.2, H = 0.24;
    const tex = bau.canvasTextur(`013|foto|${o.rahmen}`, 400, 480, (x) => {
      x.fillStyle = o.rahmen; x.fillRect(0, 0, 400, 480);
      zeichneBuddyBild(x, 22, 22, 356, 356);
      x.strokeStyle = 'rgba(0,0,0,0.12)'; x.lineWidth = 3; x.strokeRect(22, 22, 356, 356);
      // kleines Herz unten (Handschrift-Ecke)
      x.fillStyle = '#e0302a'; x.beginPath(); const hx = 200, hy = 430; x.moveTo(hx, hy + 14); x.bezierCurveTo(hx - 26, hy - 4, hx - 12, hy - 22, hx, hy - 8); x.bezierCurveTo(hx + 12, hy - 22, hx + 26, hy - 4, hx, hy + 14); x.fill();
    });
    const karte = new THREE.Mesh(new THREE.BoxGeometry(B, H, 0.004), [bau.material(o.rahmen), bau.material(o.rahmen), bau.material(o.rahmen), bau.material(o.rahmen), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 }), bau.material('#efeee8', { rau: 0.8 })]);
    karte.position.y = H / 2; karte.castShadow = true; g.add(karte);
    if (o.zeigt === 'figur') g.rotation.y = PI;
    return g;
  },
  animiere: grund013,
});

export function plakatTextur(ctx, o) {
  return ctx.bau.canvasTextur(`013|plakat|${o.ueberschrift}|${o.name}|${o.text}|${o.papier}`, 840, 1188, (x) => {
    x.fillStyle = o.papier; x.fillRect(0, 0, 840, 1188);
    // VERMISST
    x.textAlign = 'center'; x.textBaseline = 'middle';
    let gr = 190; x.font = `400 ${gr}px "Lilita One", sans-serif`;
    while (x.measureText(o.ueberschrift).width > 760 && gr > 40) { gr -= 6; x.font = `400 ${gr}px "Lilita One", sans-serif`; }
    x.lineJoin = 'round'; x.lineWidth = 14; x.strokeStyle = '#7a0f0c'; x.strokeText(o.ueberschrift, 420, 135);
    x.fillStyle = '#e0302a'; x.fillText(o.ueberschrift, 420, 135);
    // Bild mit Rahmen
    x.fillStyle = '#2b2522'; x.fillRect(104, 248, 632, 520);
    zeichneBuddyBild(x, 116, 260, 608, 496);
    // Name
    gr = 150; x.font = `400 ${gr}px "Lilita One", sans-serif`;
    while (x.measureText(o.name).width > 740 && gr > 40) { gr -= 6; x.font = `400 ${gr}px "Lilita One", sans-serif`; }
    x.fillStyle = '#1d1a1a'; x.fillText(o.name, 420, 858);
    // Beschreibung (Handschrift)
    x.font = '400 46px "Patrick Hand", sans-serif'; x.fillStyle = '#3a3230';
    const worte = o.text.split(' '); const zeilen = []; let z = '';
    for (const w of worte) { const p = z ? z + ' ' + w : w; if (x.measureText(p).width > 720 && z) { zeilen.push(z); z = w; } else z = p; }
    if (z) zeilen.push(z);
    zeilen.slice(0, 2).forEach((t, i) => x.fillText(t, 420, 948 + i * 50));
    // Abreißzettel mit Telefon-Zeichen
    const n = 8, w = 840 / n;
    x.strokeStyle = 'rgba(0,0,0,0.35)'; x.lineWidth = 2; x.setLineDash([8, 7]);
    x.beginPath(); x.moveTo(0, 1046); x.lineTo(840, 1046); x.stroke();
    for (let i = 1; i < n; i++) { x.beginPath(); x.moveTo(i * w, 1046); x.lineTo(i * w, 1188); x.stroke(); }
    x.setLineDash([]);
    for (let i = 0; i < n; i++) {
      const cx = i * w + w / 2;
      x.save(); x.translate(cx, 1118); x.rotate(-PI / 2);
      x.fillStyle = '#2f6fdb'; x.font = '400 30px "Patrick Hand", sans-serif'; x.fillText('Finn', 14, 0);
      x.fillStyle = '#e0302a'; x.beginPath(); x.roundRect(-58, -11, 22, 22, 5); x.fill();
      x.restore();
    }
    // Klebestreifen oben
    x.fillStyle = 'rgba(255,255,240,0.55)';
    for (const [tx, rot] of [[90, -0.5], [750, 0.5]]) { x.save(); x.translate(tx, 30); x.rotate(rot); x.fillRect(-70, -18, 140, 36); x.restore(); }
  });
}

registriereRequisit({
  name: 'vermisst_plakat', aliase: ['vermisst_zettel', 'suchplakat', 'missing_poster'],
  beschreibung: 'Vermisst-Plakat (0.42 × 0.59 m, Ursprung unten Mitte, Vorderseite +Z): großes rotes „VERMISST“, Buddys Bild, Name, Beschreibung und Abreißzettel – an Wände („pos“ + „richtung“), Zäune oder Laternen.',
  groesse: 0.6, griff: 'beide', halte_versatz: [0, 0.05, 0.1],
  parameter: {
    ueberschrift: { typ: 'text', max_laenge: 16, standard: 'VERMISST', beschreibung: 'große rote Überschrift' },
    name: { typ: 'text', max_laenge: 14, standard: 'BUDDY', beschreibung: 'Name unter dem Bild' },
    text: { typ: 'text', max_laenge: 80, standard: 'Golden-brauner Welpe mit rotem Halsband', beschreibung: 'Beschreibung (Handschrift, höchstens 2 Zeilen)' },
    schraeg: { typ: 'zahl', min: -30, max: 30, standard: 0, beschreibung: 'leicht schief aufgehängt (Grad)' },
    papier: { typ: 'farbe', standard: '#fffdf4', beschreibung: 'Papierfarbe' },
  },
  baue(ctx, o) {
    const { THREE } = ctx;
    const g = new THREE.Group();
    const B = 0.42, H = 0.594;
    const blatt = new THREE.Mesh(new THREE.PlaneGeometry(B, H), new THREE.MeshStandardMaterial({ map: plakatTextur(ctx, o), roughness: 0.85, side: THREE.DoubleSide }));
    blatt.receiveShadow = true;
    const dreh = new THREE.Group(); dreh.position.set(0, H / 2, 0.004); dreh.rotation.z = (o.schraeg * PI) / 180; dreh.add(blatt);
    g.add(dreh);
    return g;
  },
  animiere: grund013,
});

registriereRequisit({
  name: 'gartentor', aliase: ['zauntor', 'garden_gate'],
  beschreibung: 'Weißes Lattentor (1.2 m breit) zwischen zwei Pfosten; der Flügel dreht um den linken Pfosten nach hinten (−Z) – „offen“ 0–1 oder Effekt „oeffnen“; mit "nach_aussen": true nach vorn.',
  groesse: 1.4, griff: 'beide',
  parameter: {
    offen: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: '0 = zu, 1 = weit offen (100°)' },
    farbe: { typ: 'farbe', standard: '#f7f5ef', beschreibung: 'Farbe' },
    breite: { typ: 'zahl', min: 0.6, max: 4, standard: 1.2, beschreibung: 'Breite der Öffnung (m)' },
    hoehe: { typ: 'zahl', min: 0.5, max: 2.5, standard: 1.0, beschreibung: 'Höhe des Flügels (m)' },
    nach_aussen: { typ: 'bool', standard: false, beschreibung: 'öffnet nach vorn (+Z) statt nach hinten' },
  },
  baue: (ctx, o) => gartentor(ctx, o),
  animiere: grund013,
});

registriereRequisit({
  name: 'haustuer', aliase: ['eingangstuer', 'front_door'],
  beschreibung: 'Haustür mit weißem Rahmen, kleinem Fenster und Messingknauf (1.1 × 2.2 m); öffnet nach innen (−Z) – „offen“ 0–1 oder Effekt „oeffnen“.',
  groesse: 2.3, griff: 'beide',
  parameter: {
    offen: { typ: 'zahl', min: 0, max: 1, standard: 0, beschreibung: '0 = zu, 1 = weit offen' },
    farbe: { typ: 'farbe', standard: '#e2574c', beschreibung: 'Türblatt' },
    rahmen: { typ: 'farbe', standard: '#ffffff', beschreibung: 'Rahmen' },
  },
  baue: (ctx, o) => haustuer(ctx, o),
  animiere: grund013,
});

