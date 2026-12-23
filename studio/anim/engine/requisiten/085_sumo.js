// Film 085 (Teich-Monster/Kappa): Sumo-Ring, Limonaden-Tablett, Gurke und einzelne Hüte zum Fliegen oder Halten.
import { registriereRequisit } from '../registry.js';
import { kiste, zylinder, torus, material, gruppe } from '../bau.js';
import { hellig } from '../farben.js';
import { schale, deckel } from '../figuren-extra/085_kappa.js';
import * as D from '../bibliothek/dinge.js';

const Z = (min, max, standard, beschreibung) => ({ typ: 'zahl', min, max, standard, beschreibung });
registriereRequisit({ name: 'sumoring', aliase: ['dohyo'], beschreibung: 'Sumo-Ring: runder Sandkreis mit Strohseil und zwei weißen Startlinien', groesse: 4.5, griff: 'beide',
  parameter: { radius: Z(1, 4, 2.28, 'Innenradius (m)') },
  baue(ctx, o) { const g = new ctx.THREE.Group(); const R = o.radius;
    const s = zylinder(R + 0.35, R + 0.4, 0.07, '#e2c58e', { segmente: 56, rau: 1 }); s.position.y = 0.035; s.castShadow = false; g.add(s);
    const seil = torus(R, 0.075, '#c79a4e', { rau: 0.95 }); seil.rotation.x = Math.PI / 2; seil.position.y = 0.09; g.add(seil);
    for (const z of [-0.45, 0.45]) { const l = kiste(0.9, 0.012, 0.09, '#fbf7ee', { rau: 0.9 }); l.position.set(0, 0.077, z); g.add(l); }
    return g; } });
registriereRequisit({ name: 'tablett', aliase: ['tray'], beschreibung: 'Holztablett mit Gläsern voll Limonade; „kippen“ und „vor“ neigen es – die Limonade bleibt trotzdem im Glas', groesse: 0.6, griff: 'beide', halte_versatz: [0, 0.02, 0.1],
  parameter: { kippen: Z(-80, 80, 0, 'zur Seite kippen (Grad)'), vor: Z(-80, 80, 0, 'nach vorn kippen (Grad)'), glaeser: { typ: 'ganzzahl', min: 0, max: 5, standard: 3, beschreibung: 'Gläser' }, groesse_glas: Z(0.5, 3, 1.25, 'Glasgröße') },
  baue(ctx, o) { const g = new ctx.THREE.Group(); const t = new ctx.THREE.Group();
    const b = kiste(0.62, 0.03, 0.4, '#b9834f', { rund: 0.012, rau: 0.7 }); b.position.y = 0.015; t.add(b);
    for (const [bb, tt, x, z] of [[0.62, 0.02, 0, 0.19], [0.62, 0.02, 0, -0.19], [0.02, 0.4, 0.3, 0], [0.02, 0.4, -0.3, 0]]) { const r = kiste(bb, 0.055, tt, '#8a5a33', { rund: 0.006 }); r.position.set(x, 0.035, z); t.add(r); }
    for (let i = 0; i < o.glaeser; i++) { const d = D.getraenk(ctx, { farbe: '#ffd23f' }); d.scale.setScalar(o.groesse_glas); d.position.set((i - (o.glaeser - 1) / 2) * 0.19, 0.03, i % 2 ? 0.05 : -0.04); t.add(d); }
    t.rotation.z = (o.kippen * Math.PI) / 180; t.rotation.x = (o.vor * Math.PI) / 180; g.add(t); return g; } });
registriereRequisit({ name: 'gurke', aliase: ['cucumber'], beschreibung: 'Salatgurke zum Essen; „bisse“ 0–3 macht sie kürzer (helle Schnittfläche)', groesse: 0.36, griff: 'hand', halte_versatz: [0, 0.02, 0.05],
  parameter: { bisse: { typ: 'ganzzahl', min: 0, max: 3, standard: 0, beschreibung: 'wie oft abgebissen' }, quer: { typ: 'zahl', min: -180, max: 180, standard: 0, beschreibung: 'Drehung in der Hand (Grad)' } },
  baue(ctx, o) { const g = new ctx.THREE.Group(); const L = 0.36 - o.bisse * 0.08;
    const k = zylinder(0.045, 0.045, L, '#3f9a3a', { segmente: 14, rau: 0.5 }); k.position.y = L / 2; g.add(k);
    const u = zylinder(0.03, 0.045, 0.03, '#2f7a2c', { segmente: 14 }); u.rotation.x = Math.PI; u.position.y = -0.012; g.add(u);
    if (o.bisse) { const i = zylinder(0.043, 0.043, 0.012, '#d9f0a8', { segmente: 14, rau: 0.5 }); i.position.y = L + 0.004; g.add(i); } else { const s = zylinder(0.028, 0.045, 0.03, '#2f7a2c', { segmente: 14 }); s.position.y = L + 0.012; g.add(s); }
    for (let i = 0; i < 5; i++) { const a = (i / 5) * 6.283; const st = kiste(0.008, L * 0.92, 0.008, '#66b84f', {}); st.position.set(Math.cos(a) * 0.045, L / 2, Math.sin(a) * 0.045); g.add(st); }
    if (o.quer) { const h = new ctx.THREE.Group(); g.rotation.z = o.quer * Math.PI / 180; h.add(g); return h; }
    return g; } });
registriereRequisit({ name: 'hut_lose', aliase: ['loose_hat'], beschreibung: 'einzelner Hut zum Fliegen, Fallen oder Halten: Kappe, Sonnenhut, Holzdeckel oder kleine Schale', groesse: 0.5, griff: 'hand',
  parameter: { art: { typ: 'wahl', werte: ['kappe', 'sonnenhut', 'deckel', 'schale'], standard: 'kappe', beschreibung: 'was' }, farbe: { typ: 'farbe', standard: '#ff8a1f', beschreibung: 'Farbe / Band' }, mass: Z(0.3, 3, 1, 'Größe') },
  baue(ctx, o) { const g = new ctx.THREE.Group(); let t;
    if (o.art === 'kappe') { const m = kiste(0.53, 0.16, 0.49, o.farbe, { rund: 0.06, rau: 0.8 }); m.position.y = 0.08; const s = kiste(0.42, 0.028, 0.22, hellig(o.farbe, -0.15), { rund: 0.01 }); s.position.set(0, 0.03, 0.33); t = gruppe(m, s); }
    else if (o.art === 'sonnenhut') { const k = zylinder(0.52, 0.52, 0.025, '#e6c66e', { segmente: 36, rau: 0.95 }); k.position.y = 0.012; const kr = zylinder(0.3, 0.32, 0.17, '#e6c66e', { segmente: 32, rau: 0.95 }); kr.position.y = 0.1; const b = zylinder(0.325, 0.33, 0.05, o.farbe, { segmente: 32 }); b.position.y = 0.05; t = gruppe(k, kr, b); }
    else if (o.art === 'deckel') t = deckel(ctx.THREE, 0.48, 0.85, 1.55);
    else t = schale(ctx.THREE, 0.2, 0.115);
    t.scale.setScalar(o.mass); g.add(t); return g; } });
