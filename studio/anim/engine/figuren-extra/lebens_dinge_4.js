// Sprechende Dinge, Teil 4 (Lebenstipp 102): ding_mikrowelle, ding_wand (Mauer mit Appetit auf WLAN).
import { hex, hellig } from '../farben.js';
import { kiste, material, canvasTextur } from '../bibliothek/lebens_bau.js';
import { ding, F, J } from './lebens_dinge.js';
ding('ding_mikrowelle', ['talking_microwave'], 'Mikrowelle mit Gesicht in der Tür, Tastenfeld rechts, leuchtet.', { farbe: F('#e9edf2', 'Gehäuse') }, {
  geometrie: (g) => ({ b: 1.3 * g, h: 0.78 * g, t: 0.7 * g, gb: 0.78 * g, gh: 0.54 * g, gy: 0.4 * g, gz: 0.375 * g, armY: 0.36 * g, beinX: 0.32 * g }),
  baue({ THREE, g, a, add, eigen, gesicht, koerper }) {
    add(kiste(1.3 * g, 0.78 * g, 0.7 * g, '#fff', { rund: 0.07 * g, material: eigen(hex(a.farbe, '#e9edf2'), { rau: 0.35 }) }), 0, 0.39 * g, 0); add(kiste(0.92 * g, 0.62 * g, 0.04 * g, '#ffd36b', { rund: 0.02 * g, leuchten: 0.35 }), -0.14 * g, 0.4 * g, 0.35 * g); add(kiste(0.04 * g, 0.5 * g, 0.06 * g, '#8a93a3', { rund: 0.02 * g, metall: 0.5 }), 0.36 * g, 0.4 * g, 0.38 * g);
    add(kiste(0.2 * g, 0.1 * g, 0.02 * g, '#12303a', { leuchten: 0.2 }), 0.51 * g, 0.64 * g, 0.355 * g); for (let i = 0; i < 9; i++) add(kiste(0.05 * g, 0.05 * g, 0.03 * g, i === 8 ? '#e0403a' : '#7d8798', { rund: 0.01 * g }), (0.45 + (i % 3) * 0.062) * g, (0.5 - Math.floor(i / 3) * 0.09) * g, 0.355 * g);
    gesicht.mesh.position.set(-0.14 * g, 0.4 * g, 0.376 * g); koerper.add(gesicht.mesh); void THREE; return { gesichtPlatziert: true };
  },
});
ding('ding_wand', ['hungry_wall'], 'Backsteinmauer mit Gesicht, die WLAN frisst.', { farbe: F('#c96a4a', 'Ziegel'), biss: J(false, 'unbenutzt') }, {
  ohneBeine: true, hopp: 0.05,
  geometrie: (g) => ({ b: 1.5 * g, h: 2.3 * g, t: 0.34 * g, gb: 1.2 * g, gh: 0.95 * g, gy: 1.35 * g, gz: 0.175 * g, armY: 1.0 * g, armL: 0.5 * g, armD: 0.1 * g }),
  baue({ THREE, g, a, add }) {
    const f = hex(a.farbe, '#c96a4a'), tx = canvasTextur(`ding_wand|${f}`, 512, 768, (x, b, h) => { x.fillStyle = '#ead9c4'; x.fillRect(0, 0, b, h); for (let r = 0; r < 12; r++) for (let i = -1; i < 4; i++) { x.fillStyle = (r * 3 + i) % 4 === 0 ? hellig(f, 0.1) : f; x.beginPath(); x.roundRect(i * 170 + (r % 2 ? 85 : 0) + 5, r * 64 + 5, 160, 54, 8); x.fill(); } });
    add(kiste(1.5 * g, 2.3 * g, 0.34 * g, f, { rund: 0.04 * g, rau: 0.9 }), 0, 1.15 * g, 0); add(new THREE.Mesh(new THREE.PlaneGeometry(1.44 * g, 2.24 * g), material('#ffffff', { map: tx, rau: 0.9 })), 0, 1.15 * g, 0.1715 * g); add(kiste(1.6 * g, 0.16 * g, 0.44 * g, '#ead9c4', { rund: 0.04 * g, rau: 0.8 }), 0, 2.36 * g, 0);
  },
});
