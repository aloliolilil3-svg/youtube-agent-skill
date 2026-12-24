// Requisiten für die Lebenstipp-Serie „Your Stuff Is Talking“ (Filme 098 ff.), Maßstab der Ding-Welt (Handy = 1 m):
//   lebens_hand (Riesenhand des Zuschauers: flach|halten|greifen|zeigen), lebens_anschluss (Blick in die Ladebuchse, Krümel),
//   lebens_kabel (Ladestecker am Kabel), lebens_ventilator, lebens_foen, lebens_blase (Schutzblase, bekommt Risse und platzt).
// Alles rein zeitabhängig; „oeffnen“ steuert Griff, Krümel und Risse. Eigene Entwürfe, keine Marken.
import { BAU3 } from '../bibliothek/lebens_bau.js';
import { stoff, weich, STRUKTUR } from '../bibliothek/lebens_studio.js';
import { registriereRequisit } from '../registry.js';
import { grundzustand } from '../bibliothek/teile.js';

const PI = Math.PI, F = (standard, beschreibung) => ({ typ: 'farbe', standard, beschreibung }), Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung }), J = (standard, beschreibung) => ({ typ: 'bool', standard, beschreibung });
const klemm = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), rnd = (n) => { const x = Math.sin(n * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); }, leg = (o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); return o; };
const leben = (obj, t) => { grundzustand(obj); if (obj.userData.zeit) obj.userData.zeit(t); };

registriereRequisit({
  name: 'lebens_hand', aliase: ['giant_hand', 'deine_hand'], groesse: 1.2, griff: 'beide',
  beschreibung: 'Riesige runde Trickfilm-Hand des Zuschauers mit Ärmel. „flach“ = Handfläche nach oben (Finger nach hinten, Arm kommt von der Kamera), „halten“ = umgreift ein stehendes Handy (Ursprung = Mitte des Geräts, Arm nach unten), „greifen“ = kommt von oben (Ursprung = zwischen den Fingerspitzen, Arm nach oben), „zeigen“ = Zeigefinger nach unten. „oeffnen“ schließt die Finger (1 = zu).',
  parameter: { haltung: { typ: 'wahl', werte: ['flach', 'halten', 'greifen', 'zeigen'], standard: 'flach', beschreibung: 'Haltung' }, haut: F('#f0c49c', 'Hautfarbe'), aermel: F('#2f6fdb', 'Ärmel'), buendchen: F('#ffffff', 'Bündchen'), arm: Z(0.3, 14, 3, 'Länge des Ärmels (m)'), links: J(false, 'linke Hand (gespiegelt)'), kipp: Z(-180, 180, 0, 'um die Querachse kippen (Grad)'), roll: Z(-180, 180, 0, 'zur Seite rollen (Grad)'), offen: Z(0, 1, 0, 'Grundzustand: 0 = offen, 1 = Finger zu') },
  baue(ctx, o) {
    const { THREE } = ctx, bau = BAU3, g = new THREE.Group(), q = new THREE.Group(), h = new THREE.Group(); g.add(q); q.add(h); q.rotation.set(o.kipp * PI / 180, 0, o.roll * PI / 180); if (o.links) h.scale.x = -1;
    const mh = stoff(o.haut, { rau: 0.5, samt: 0.35, samtfarbe: '#ffb09a', spiegel: 0.4, seite: 'beide' }), ma = stoff(o.aermel, { rau: 0.85, samt: 0.7, bump: STRUKTUR.strick(5, 14), bumpk: 2, spiegel: 0.25, seite: 'beide' }), mb = stoff(o.buendchen, { rau: 0.85, samt: 0.6, bump: STRUKTUR.strick(9, 1), bumpk: 2, spiegel: 0.25, seite: 'beide' });
    const k = (b, hh, t, m = mh) => (m === ma ? weich(b, hh, t * 1.2, m, 0.12, 0.95, 48) : m === mb ? weich(b * 1.32, hh * 1.1, t * 1.45, m, 0.55, 0.95, 40) : weich(b * 1.1, hh * (Math.max(b, hh, t) < 0.55 ? 1.32 : 1.1), t * 1.2, m, Math.max(b, hh, t) < 0.55 ? 0.72 : 0.62, 0.85, 32)), gl = [], G = (el, x, y, z) => { const e = new THREE.Group(); e.position.set(x, y, z); el.add(e); return e; };
    // Finger als Kette aus zwei Gliedern: richtung = Längsachse (Einheit), achse = Drehachse beim Beugen
    const finger = (el, x, y, z, L, B, acht, w0, w1) => { const a = G(el, x, y, z); a.add(leg(k(B, L * 0.55, B), 0, L * 0.26, 0)); const b = G(a, 0, L * 0.5, 0); b.add(leg(k(B * 0.94, L * 0.5, B * 0.94), 0, L * 0.23, 0)); gl.push([a, b, acht, w0, w1]); return a; };
    if (o.haltung === 'halten') {
      h.add(leg(k(0.64, 0.8, 0.17), 0, -0.12, -0.16)); h.add(leg(k(0.5, 0.2, 0.34, mb, 0.06), 0, -0.6, -0.12)); h.add(leg(k(0.62, o.arm, 0.46, ma, 0.1), 0, -0.68 - o.arm / 2, -0.12));
      for (let i = 0; i < 4; i++) { const f = G(h, 0.33, 0.17 - i * 0.155, -0.12); f.add(leg(k(0.12, 0.14, 0.32), 0, 0, 0.12)); f.add(leg(k(0.27 - (i === 3 ? 0.04 : 0), 0.14, 0.115), -0.1, 0, 0.24)); gl.push([f, null, 'y', 0.55, 0]); }
      const d = G(h, -0.33, 0.1, -0.1); d.add(leg(k(0.13, 0.16, 0.32), 0, 0, 0.1)); const e = G(d, 0, 0, 0.22); e.rotation.z = -0.9; e.add(leg(k(0.14, 0.32, 0.115), 0, 0.12, 0)); gl.push([d, null, 'y', -0.55, 0]);
    } else {
      // Grundform: Hand zeigt nach +Y, Handfläche nach +Z, Daumen bei −X (rechte Hand)
      const w = new THREE.Group(); h.add(w); const zeig = o.haltung === 'zeigen';
      w.add(leg(k(0.64, 0.62, 0.19, mh, 0.07), 0, -0.31, 0)); w.add(leg(k(0.5, 0.2, 0.34, mb, 0.06), 0, -0.7, 0)); w.add(leg(k(0.62, o.arm, 0.46, ma, 0.1), 0, -0.78 - o.arm / 2, 0));
      for (let i = 0; i < 4; i++) finger(w, (i - 1.5) * 0.16, -0.02, 0, [0.46, 0.52, 0.48, 0.38][i], 0.145, 'x', zeig ? (i === 0 ? 0 : 1.75) : o.haltung === 'greifen' ? 0.15 : 0.12, zeig ? (i === 0 ? 0 : 1.75) : o.haltung === 'greifen' ? 0.95 : 1.35);
      const d = finger(w, -0.33, -0.42, 0.03, 0.42, 0.15, 'x', 0.25, 0.7); d.rotation.order = 'ZXY'; d.userData.z = 0.75;
      if (o.haltung === 'flach') { w.rotation.x = -PI / 2; w.position.set(0, -0.1, -0.3); } else { w.rotation.x = PI; w.position.set(0, 0.5, zeig ? 0 : -0.12); if (zeig) w.position.y = 0.5; }
    }
    g.userData.offen_standard = o.offen; g.userData.oeffnen = (v) => { for (const [a, b, acht, w0, w1] of gl) { const u = w0 + (w1 - w0) * v; if (acht === 'y') a.rotation.y = u; else { a.rotation.x = u; if (b) b.rotation.x = u * 1.05; if (a.userData.z) a.rotation.z = a.userData.z; } } };
    return g;
  },
  animiere: leben,
});

registriereRequisit({
  name: 'lebens_anschluss', aliase: ['charging_port'], groesse: 3, griff: 'beide',
  beschreibung: 'Riesenblick in die Ladebuchse eines Handys (Öffnung zeigt nach +Z, Ursprung = Mitte der Öffnung): Metallrahmen, goldene Kontakte, dunkler Tunnel. „oeffnen“ 0..1 lässt Reiskörner und Staub hineinrutschen, „wasser“ = Tropfen an den Wänden.',
  parameter: { wasser: J(false, 'nasse Wände'), rahmen: F('#aeb6c4', 'Rahmen'), offen: Z(0, 1, 0, 'Grundzustand (0 = sauber, 1 = voller Krümel)') },
  baue(ctx, o) {
    const { THREE } = ctx, bau = BAU3, g = new THREE.Group(), K = (b, h, t, f, x, y, z, op = {}) => { const m = bau.kiste(b, h, t, f, { rund: 0.05, ...op }); m.position.set(x, y, z); g.add(m); return m; }, B = 3.4, H = 1.5, T = 5;
    const fr = { metall: 0.55, rau: 0.35 }; K(9, 5, 0.5, '#2b2f3a', 0, H / 2 + 2.6, 0, { rau: 0.5 }); K(9, 5, 0.5, '#2b2f3a', 0, -H / 2 - 2.6, 0, { rau: 0.5 }); for (const s of [-1, 1]) K(4, H + 0.6, 0.5, '#2b2f3a', s * (B / 2 + 2.05), 0, 0, { rau: 0.5 });
    K(B + 0.5, 0.18, 0.62, o.rahmen, 0, H / 2 + 0.06, 0.03, fr); K(B + 0.5, 0.18, 0.62, o.rahmen, 0, -H / 2 - 0.06, 0.03, fr); for (const s of [-1, 1]) K(0.2, H + 0.3, 0.62, o.rahmen, s * (B / 2 + 0.12), 0, 0.03, fr);
    K(B, 0.1, T, '#3a4152', 0, H / 2, -T / 2, { rau: 0.6 }); K(B, 0.1, T, '#3a4152', 0, -H / 2, -T / 2, { rau: 0.6 }); for (const s of [-1, 1]) K(0.1, H, T, '#323849', s * B / 2, 0, -T / 2, { rau: 0.6 }); K(B, H, 0.1, '#1d2130', 0, 0, -T, { rau: 0.8 });
    K(B * 0.72, 0.24, T * 0.72, '#12151f', 0, 0.12, -T * 0.6, { rau: 0.5 }); for (let i = 0; i < 8; i++) { K(0.16, 0.05, T * 0.6, '#e9b84a', (i - 3.5) * 0.29, 0.26, -T * 0.56, { metall: 0.6, rau: 0.3, rund: 0.01, leuchten: 0.18 }); K(0.16, 0.05, T * 0.6, '#e9b84a', (i - 3.5) * 0.29, -0.02, -T * 0.56, { metall: 0.6, rau: 0.3, rund: 0.01, leuchten: 0.18 }); }
    const kr = []; for (let i = 0; i < 60; i++) { const reis = i % 5 !== 4, m = bau.kugel(reis ? 0.13 : 0.1 + 0.08 * rnd(i), reis ? '#fff7e0' : '#9b8f86', { detail: reis ? 2 : 1, rau: 0.8, flach: !reis }); if (reis) m.scale.set(1.7, 0.72, 0.72); g.add(m); kr.push([m, (rnd(i + 5) - 0.5) * (B - 0.5), -H / 2 + 0.14 + (rnd(i + 9) ** 2) * 0.55, -0.2 - rnd(i + 13) * 2.6, rnd(i + 17) * 0.72]); }
    if (o.wasser) for (let i = 0; i < 22; i++) { const m = bau.kugel(0.05 + 0.07 * rnd(i + 60), '#7cc6ff', { detail: 2, rau: 0.08, flach: false, leuchten: 0.15 }); m.position.set((rnd(i + 70) - 0.5) * (B - 0.2), rnd(i + 80) > 0.5 ? H / 2 - 0.07 : -H / 2 + 0.07, -0.1 - rnd(i + 90) * 2.4); m.scale.y = 0.6; g.add(m); }
    let v = 0; g.userData.offen_standard = o.offen; g.userData.oeffnen = (w) => { v = w; kr.forEach(([m, x, y, z, s], i) => { const u = klemm((v - s * 0.7) / 0.3), e = 1 - (1 - u) * (1 - u); m.visible = u > 0; m.position.set(x, y + (1 - e) * 0.9 + 0.1 * Math.sin(PI * klemm(u * 1.0)), z + (1 - e) * 2.6); m.rotation.set(i + e * 5, i * 2.1, i * 0.7 + e * 4); }); };
    return g;
  },
  animiere: leben,
});

registriereRequisit({
  name: 'lebens_kabel', aliase: ['charging_cable'], groesse: 1, griff: 'hand',
  beschreibung: 'Ladestecker (Ursprung = Spitze, zeigt nach +Y) mit Kabel, das nach unten weghängt und leicht schwingt; „funken“ = kleine gelbe Funken an der Spitze.',
  parameter: { farbe: F('#f7f7f2', 'Stecker und Kabel'), laenge: Z(0.5, 12, 4, 'Kabellänge (m)'), funken: J(false, 'Funken an der Spitze'), roll: Z(-180, 180, 0, 'zur Seite rollen (Grad)'), kipp: Z(-180, 180, 0, 'nach vorn/hinten kippen (Grad)') },
  baue(ctx, o) {
    const { THREE } = ctx, bau = BAU3, g = new THREE.Group(), q = new THREE.Group(); g.add(q); q.rotation.set(o.kipp * PI / 180, 0, o.roll * PI / 180); q.add(leg(bau.kiste(0.15, 0.13, 0.05, '#c8ced8', { rund: 0.02, metall: 0.7, rau: 0.25 }), 0, -0.065, 0)); q.add(leg(bau.kiste(0.24, 0.3, 0.13, o.farbe, { rund: 0.05, rau: 0.5 }), 0, -0.27, 0)); q.add(leg(bau.zylinder(0.05, 0.04, 0.16, o.farbe, { segmente: 12, rau: 0.6 }), 0, -0.48, 0));
    const n = Math.round(o.laenge / 0.12), gl = []; let el = new THREE.Group(); el.position.y = -0.55; q.add(el); for (let i = 0; i < n; i++) { const e = new THREE.Group(); e.position.y = i ? -0.12 : 0; e.add(leg(bau.zylinder(0.035, 0.035, 0.135, o.farbe, { segmente: 8, rau: 0.6 }), 0, -0.06, 0)); el.add(e); el = e; gl.push(e); }
    const fu = []; if (o.funken) for (let i = 0; i < 10; i++) { const m = bau.kiste(0.028, 0.13, 0.028, '#ffe14a', { leuchten: 2.4, schatten: false }); q.add(m); fu.push(m); }
    g.userData.zeit = (t) => { gl.forEach((e, i) => { e.rotation.z = 0.05 * Math.sin(t * 2.4 - i * 0.35) + 0.045; e.rotation.x = 0.03 * Math.sin(t * 1.9 - i * 0.3); }); fu.forEach((m, i) => { const u = (t * 3.4 + rnd(i)) % 1, w = i * 0.63 + Math.floor(t * 3.4 + rnd(i)) * 1.7; m.position.set(Math.cos(w) * u * 0.42, 0.04 + Math.abs(Math.sin(w * 1.3)) * u * 0.42, 0.06 + Math.sin(w) * u * 0.15); m.rotation.z = -w + PI / 2 + PI; m.scale.setScalar(1 - u); }); }; return g;
  },
  animiere: leben,
});

registriereRequisit({
  name: 'lebens_ventilator', aliase: ['desk_fan'], groesse: 2.2, griff: 'beide',
  beschreibung: 'Tischventilator (Ursprung = Fuß, bläst nach +Z) mit drehenden Flügeln und sichtbaren, weichen Luftstreifen.',
  parameter: { farbe: F('#7fd3c4', 'Gehäuse'), fluegel: F('#ffffff', 'Flügel'), tempo: Z(0, 40, 16, 'Drehtempo'), luft: Z(0, 12, 3.4, 'Länge der Luftstreifen (m, 0 = aus)') },
  baue(ctx, o) {
    const { THREE } = ctx, bau = BAU3, g = new THREE.Group(); g.add(leg(bau.zylinder(0.5, 0.58, 0.14, o.farbe, { segmente: 28, rau: 0.45 }), 0, 0.07, 0), leg(bau.zylinder(0.07, 0.09, 0.9, o.farbe, { segmente: 14, rau: 0.45 }), 0, 0.55, -0.05));
    const k = new THREE.Group(); k.position.set(0, 1.45, 0); k.rotation.x = 0.05; g.add(k); const mot = bau.zylinder(0.2, 0.26, 0.4, o.farbe, { segmente: 20, rau: 0.45 }); mot.rotation.x = PI / 2; k.add(leg(mot, 0, 0, -0.22));
    const dreh = new THREE.Group(); k.add(dreh); for (let i = 0; i < 4; i++) { const b = new THREE.Group(); b.rotation.z = i * PI / 2; const f = bau.kiste(0.34, 0.56, 0.03, o.fluegel, { rund: 0.015, rau: 0.4 }); f.position.set(0.03, 0.38, 0.05); f.rotation.y = 0.5; b.add(f); dreh.add(b); } const nabe = bau.zylinder(0.13, 0.13, 0.16, '#ffd23f', { segmente: 18, rau: 0.4 }); nabe.rotation.x = PI / 2; dreh.add(leg(nabe, 0, 0, 0.07));
    const mg = bau.material('#d7dde6', { metall: 0.6, rau: 0.3 }); for (const [r, z] of [[0.8, 0.02], [0.82, 0.12], [0.5, 0.2], [0.22, 0.22]]) k.add(leg(bau.torus(r, 0.018, '#fff', { material: mg }), 0, 0, z)); for (let i = 0; i < 14; i++) { const w = i * PI / 7, s = bau.kiste(0.014, 0.62, 0.014, '#fff', { material: mg }); s.position.set(Math.cos(w) * 0.51, Math.sin(w) * 0.51, 0.17); s.rotation.z = w - PI / 2; k.add(s); }
    const st = []; if (o.luft > 0) { const m = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.5, depthWrite: false }); for (let i = 0; i < 16; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.5), m.clone()); s.userData.keine_verdeckung = true; k.add(s); st.push(s); } }
    g.userData.zeit = (t) => { dreh.rotation.z = -t * o.tempo; st.forEach((s, i) => { const u = (t * 1.5 + rnd(i)) % 1, w = i * 2.4, r = 0.2 + 0.6 * rnd(i + 5); s.position.set(Math.cos(w) * r, Math.sin(w) * r + 0.05 * Math.sin(t * 6 + i), 0.3 + u * o.luft); s.material.opacity = 0.55 * Math.sin(PI * u); }); }; return g;
  },
  animiere: leben,
});

registriereRequisit({
  name: 'lebens_foen', aliase: ['hair_dryer'], groesse: 2, griff: 'hand',
  beschreibung: 'Riesiger Föhn (Ursprung = Düse, bläst nach +Z): glühende Düse, orange Hitzewellen, Griff nach unten.',
  parameter: { farbe: F('#ff5fa2', 'Gehäuse'), heiss: J(true, 'bläst heiße Luft'), weite: Z(0.5, 10, 2.6, 'Reichweite der Hitze (m)'), kipp: Z(-180, 180, 0, 'kippen (Grad, + = Düse nach unten)') },
  baue(ctx, o) {
    const { THREE } = ctx, bau = BAU3, g = new THREE.Group(), q = new THREE.Group(); g.add(q); q.rotation.x = o.kipp * PI / 180; const zy = (r1, r2, l, f, z, op = {}) => { const m = bau.zylinder(r1, r2, l, f, { segmente: 26, rau: 0.4, ...op }); m.rotation.x = PI / 2; m.position.z = z; q.add(m); return m; };
    zy(0.3, 0.36, 0.36, '#2b2f3a', -0.18); zy(0.36, 0.46, 0.9, o.farbe, -0.8); zy(0.46, 0.4, 0.3, o.farbe, -1.38); zy(0.32, 0.32, 0.04, '#2b2f3a', -1.54); if (o.heiss) { const m = zy(0.25, 0.25, 0.02, '#ff8a2a', 0.005, { leuchten: 1.5, leucht_farbe: '#ff6a1a', schatten: false }); m.userData.keine_verdeckung = true; }
    const gr = bau.kiste(0.34, 1.15, 0.34, o.farbe, { rund: 0.12, rau: 0.4 }); gr.position.set(0, -0.85, -0.95); gr.rotation.x = -0.12; q.add(gr); q.add(leg(bau.kiste(0.12, 0.26, 0.06, '#ffffff', { rund: 0.03 }), 0, -0.6, -0.76));
    const ri = []; if (o.heiss) for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 30), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ff7a2a' : '#ffc23a', transparent: true, opacity: 0.6, depthWrite: false })); m.userData.keine_verdeckung = true; q.add(m); ri.push(m); }
    g.userData.zeit = (t) => { q.position.set(0.012 * Math.sin(t * 60), 0.012 * Math.sin(t * 71), 0); ri.forEach((m, i) => { const u = (t * 1.7 + i / 6) % 1; m.position.z = 0.08 + u * o.weite; m.scale.setScalar(0.26 + 0.42 * u); m.material.opacity = 0.62 * (1 - u); }); }; return g;
  },
  animiere: leben,
});

registriereRequisit({
  name: 'lebens_blase', aliase: ['water_shield'], groesse: 2, griff: 'beide',
  beschreibung: 'Durchsichtige blaue Schutzblase um ein Ding (Ursprung = Mitte). „oeffnen“ 0..0.8 lässt Risse wachsen, ab 0.85 platzt sie in Scherben auseinander.',
  parameter: { radius: Z(0.2, 8, 0.95, 'Radius (m)'), farbe: F('#5ec2ff', 'Farbe'), offen: Z(0, 1, 0, 'Grundzustand') },
  baue(ctx, o) {
    const { THREE } = ctx, g = new THREE.Group(), R = o.radius, c = new THREE.Color(o.farbe), n = (m) => { m.userData.keine_verdeckung = true; m.castShadow = false; g.add(m); return m; };
    const rand = n(new THREE.Mesh(new THREE.SphereGeometry(R, 40, 28), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { f: { value: c }, a: { value: 1 } }, vertexShader: 'varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.0); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }', fragmentShader: 'uniform vec3 f; uniform float a; varying vec3 n; varying vec3 v; void main(){ float r = pow(1.0 - abs(dot(n, v)), 2.2); gl_FragColor = vec4(mix(f, vec3(1.0), r * 0.5), a * (0.10 + 0.75 * r)); }' })));
    const glanz = n(new THREE.Mesh(new THREE.SphereGeometry(R * 0.13, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.75 }))); glanz.position.set(-R * 0.5, R * 0.62, R * 0.58); glanz.scale.set(1.3, 0.7, 0.3); glanz.rotation.z = 0.6;
    const risse = [], sch = []; for (let i = 0; i < 9; i++) { const p = []; let u = 0.35 + 0.5 * rnd(i), w = -0.9 + 1.8 * rnd(i + 9), d = rnd(i + 19) * 6.28; for (let j = 0; j < 6; j++) { p.push(new THREE.Vector3(Math.sin(w) * Math.cos(u - 0.5) * R * 1.004, Math.sin(u - 0.5) * R * 1.004, Math.cos(w) * Math.cos(u - 0.5) * R * 1.004)); u += Math.sin(d) * 0.13; w += Math.cos(d) * 0.13; d += (rnd(i * 7 + j) - 0.5) * 1.6; } const m = n(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p, false, 'catmullrom', 0), 18, R * 0.012, 5), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.95 }))); risse.push(m); }
    for (let i = 0; i < 26; i++) { const m = n(new THREE.Mesh(new THREE.CircleGeometry(R * (0.1 + 0.14 * rnd(i + 30)), 3 + (i % 3)), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.8, side: THREE.DoubleSide }))); const u = i * 2.4, v = Math.acos(1 - 2 * ((i + 0.5) / 26)); m.userData.r = new THREE.Vector3(Math.cos(u) * Math.sin(v), Math.cos(v), Math.sin(u) * Math.sin(v)); sch.push(m); }
    g.userData.offen_standard = o.offen; let q = 0; g.userData.oeffnen = (w) => { q = w; const zu = w < 0.85; rand.visible = glanz.visible = zu; rand.material.uniforms.a.value = 1 - 0.35 * w; risse.forEach((m, i) => { m.visible = zu && w > 0.06 + i * 0.075; }); const k = klemm((w - 0.85) / 0.15); sch.forEach((m, i) => { m.visible = !zu && k < 1; m.position.copy(m.userData.r).multiplyScalar(R * (1 + 1.3 * k)); m.position.y -= k * k * R * 0.9; m.rotation.set(i + k * 5, i * 1.7 + k * 4, 0); m.material.opacity = 0.85 * (1 - k); }); };
    g.userData.zeit = (t) => { const s = 1 + 0.012 * Math.sin(t * 5); rand.scale.set(s, 2 - s, s); }; return g;
  },
  animiere: leben,
});
