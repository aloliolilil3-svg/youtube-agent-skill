// Weitere Aufdrucke vorne auf dem Oberteil („motiv“). zeichne(ctx2d, breite, hoehe, farbe, aussehen)
// malt in einen 512×512-Canvas, der schon in der Farbe des Oberteils gefüllt ist.

import { registriereMotiv } from '../registry.js';

const motiv = (name, beschreibung, zeichne) => registriereMotiv({ name, beschreibung, zeichne });

function helligkeit(hexFarbe) {
  const h = String(hexFarbe || '#ffffff').replace('#', '');
  const v = h.length === 3 ? h.split('').map((c) => parseInt(c + c, 16)) : [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return (0.299 * v[0] + 0.587 * v[1] + 0.114 * v[2]) / 255;
}
function stern(x, cx, cy, r1, r2, n = 5) {
  x.beginPath();
  for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r2 : r1; const a = -Math.PI / 2 + (i * Math.PI) / n; const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r; if (i) x.lineTo(px, py); else x.moveTo(px, py); }
  x.closePath();
}

motiv('zahl', 'Große Trikotnummer aus „motiv_text“ (Standard 10) mit Umrandung.', (x, b, h, f, a) => {
  const t = (a && a.motiv_text) || '10';
  x.font = `700 ${t.length > 2 ? 210 : 290}px "Fredoka", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineJoin = 'round'; x.lineWidth = 26; x.strokeStyle = helligkeit(f) > 0.6 ? 'rgba(20,20,30,0.85)' : 'rgba(255,255,255,0.9)';
  x.strokeText(t, b / 2, h * 0.54); x.fillStyle = f; x.fillText(t, b / 2, h * 0.54);
});
motiv('regenbogen', 'Regenbogen mit Wolken.', (x, b, h) => {
  const farben = ['#e0403a', '#ff8a1f', '#f7cf2d', '#46a83a', '#2f6fdb', '#8a4fd6'];
  x.lineWidth = 30;
  farben.forEach((c, i) => { x.strokeStyle = c; x.beginPath(); x.arc(b / 2, h * 0.68, 190 - i * 30, Math.PI, 0); x.stroke(); });
  x.fillStyle = '#ffffff';
  for (const cx of [86, 426]) for (const [dx, dy, r] of [[-30, 0, 34], [10, -14, 40], [44, 4, 30]]) { x.beginPath(); x.arc(cx + dx, h * 0.68 + dy, r, 0, 7); x.fill(); }
});
motiv('blume', 'Große Blume mit sechs Blütenblättern.', (x, b, h, f) => {
  x.fillStyle = f;
  for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; x.beginPath(); x.ellipse(b / 2 + Math.cos(a) * 88, h / 2 + Math.sin(a) * 88, 70, 52, a, 0, 7); x.fill(); }
  x.fillStyle = '#f7cf2d'; x.beginPath(); x.arc(b / 2, h / 2, 62, 0, 7); x.fill();
  x.fillStyle = 'rgba(160,90,0,0.5)'; for (let i = 0; i < 7; i++) { const a = i * 0.9; x.beginPath(); x.arc(b / 2 + Math.cos(a) * 28, h / 2 + Math.sin(a) * 28, 7, 0, 7); x.fill(); }
});
motiv('dino', 'Dinosaurier.', (x, b, h, f) => {
  x.fillStyle = f; x.beginPath();
  x.moveTo(70, 380); x.quadraticCurveTo(150, 360, 190, 300); x.quadraticCurveTo(220, 200, 300, 190);
  x.lineTo(330, 120); x.quadraticCurveTo(360, 90, 420, 100); x.quadraticCurveTo(460, 110, 455, 150); x.quadraticCurveTo(440, 175, 390, 170);
  x.lineTo(370, 200); x.quadraticCurveTo(400, 260, 380, 330); x.lineTo(390, 410); x.lineTo(350, 410); x.lineTo(340, 350);
  x.lineTo(260, 350); x.lineTo(250, 410); x.lineTo(210, 410); x.lineTo(215, 345); x.quadraticCurveTo(150, 380, 70, 380); x.closePath(); x.fill();
  x.fillStyle = 'rgba(0,0,0,0.75)'; x.beginPath(); x.arc(412, 128, 9, 0, 7); x.fill();
  x.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(230 + i * 34, 215 - i * 8); x.lineTo(250 + i * 34, 175 - i * 10); x.lineTo(268 + i * 34, 212 - i * 8); x.closePath(); x.fill(); }
});
motiv('karo', 'Kariert (Karomuster).', (x, b, h, f) => { x.fillStyle = f; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) x.fillRect(i * 64, j * 64, 64, 64); });
motiv('note', 'Zwei Musiknoten.', (x, b, h, f) => {
  x.fillStyle = f; x.strokeStyle = f; x.lineWidth = 22; x.lineCap = 'round';
  for (const cx of [190, 330]) { x.beginPath(); x.ellipse(cx, 360 - (cx - 190) * 0.25, 46, 34, -0.4, 0, 7); x.fill(); }
  x.beginPath(); x.moveTo(230, 350); x.lineTo(230, 150); x.lineTo(370, 115); x.lineTo(370, 315); x.stroke();
  x.lineWidth = 34; x.beginPath(); x.moveTo(230, 160); x.lineTo(370, 125); x.stroke();
});
motiv('sonne', 'Lachende Sonne mit Strahlen.', (x, b, h, f) => {
  x.fillStyle = f; x.strokeStyle = f; x.lineWidth = 24; x.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; x.beginPath(); x.moveTo(b / 2 + Math.cos(a) * 130, h / 2 + Math.sin(a) * 130); x.lineTo(b / 2 + Math.cos(a) * 195, h / 2 + Math.sin(a) * 195); x.stroke(); }
  x.beginPath(); x.arc(b / 2, h / 2, 110, 0, 7); x.fill();
  x.fillStyle = 'rgba(0,0,0,0.6)'; x.beginPath(); x.arc(b / 2 - 38, h / 2 - 22, 11, 0, 7); x.fill(); x.beginPath(); x.arc(b / 2 + 38, h / 2 - 22, 11, 0, 7); x.fill();
  x.strokeStyle = 'rgba(0,0,0,0.6)'; x.lineWidth = 11; x.beginPath(); x.arc(b / 2, h / 2 + 5, 52, 0.35, Math.PI - 0.35); x.stroke();
});
motiv('mond', 'Mondsichel mit Sternen.', (x, b, h, f) => {
  x.fillStyle = f; x.beginPath(); x.arc(230, 270, 150, 0, 7); x.fill();
  x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(300, 220, 135, 0, 7); x.fill(); x.globalCompositeOperation = 'source-over';
  for (const [cx, cy, r] of [[360, 330, 34], [420, 200, 24], [330, 110, 18]]) { stern(x, cx, cy, r, r * 0.45); x.fill(); }
});
motiv('eis', 'Eistüte mit drei Kugeln.', (x, b, h, f) => {
  x.fillStyle = '#d9a35b'; x.beginPath(); x.moveTo(176, 270); x.lineTo(336, 270); x.lineTo(256, 480); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(120,70,20,0.6)'; x.lineWidth = 6; for (let i = -3; i < 5; i++) { x.beginPath(); x.moveTo(190 + i * 36, 270); x.lineTo(256 + i * 18, 470); x.stroke(); }
  for (const [cx, cy, c] of [[200, 240, '#f6a5c0'], [312, 240, '#9fe8c8'], [256, 160, f]]) { x.fillStyle = c; x.beginPath(); x.arc(cx, cy, 72, 0, 7); x.fill(); }
  x.fillStyle = '#e0403a'; x.beginPath(); x.arc(270, 92, 18, 0, 7); x.fill();
});
motiv('rakete', 'Rakete mit Flammen.', (x, b, h, f) => {
  x.fillStyle = '#ff8a1f'; x.beginPath(); x.moveTo(206, 380); x.quadraticCurveTo(256, 500, 306, 380); x.closePath(); x.fill();
  x.fillStyle = '#f7cf2d'; x.beginPath(); x.moveTo(226, 380); x.quadraticCurveTo(256, 460, 286, 380); x.closePath(); x.fill();
  x.fillStyle = f; x.beginPath(); x.moveTo(256, 50); x.quadraticCurveTo(340, 160, 316, 380); x.lineTo(196, 380); x.quadraticCurveTo(172, 160, 256, 50); x.closePath(); x.fill();
  x.fillStyle = '#e0403a'; x.beginPath(); x.moveTo(196, 300); x.lineTo(140, 400); x.lineTo(200, 380); x.closePath(); x.fill(); x.beginPath(); x.moveTo(316, 300); x.lineTo(372, 400); x.lineTo(312, 380); x.closePath(); x.fill();
  x.fillStyle = '#7ec8f2'; x.strokeStyle = '#ffffff'; x.lineWidth = 12; x.beginPath(); x.arc(256, 210, 42, 0, 7); x.fill(); x.stroke();
});
motiv('fussball', 'Fußball.', (x, b, h) => {
  x.fillStyle = '#f7f7f2'; x.beginPath(); x.arc(b / 2, h / 2, 170, 0, 7); x.fill();
  x.strokeStyle = '#1d1d22'; x.lineWidth = 10; x.stroke();
  x.fillStyle = '#1d1d22';
  const fuenf = (cx, cy, r, d = -Math.PI / 2) => { x.beginPath(); for (let i = 0; i < 5; i++) { const a = d + (i * 2 * Math.PI) / 5; if (i) x.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); else x.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } x.closePath(); x.fill(); };
  fuenf(b / 2, h / 2, 52);
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; fuenf(b / 2 + Math.cos(a) * 138, h / 2 + Math.sin(a) * 138, 34, a + Math.PI / 2); }
});
motiv('pfote', 'Pfotenabdruck.', (x, b, h, f) => {
  x.fillStyle = f; x.beginPath(); x.ellipse(b / 2, h * 0.6, 100, 82, 0, 0, 7); x.fill();
  for (const [dx, dy] of [[-118, -60], [-46, -128], [46, -128], [118, -60]]) { x.beginPath(); x.ellipse(b / 2 + dx, h * 0.6 + dy, 38, 48, dx * 0.004, 0, 7); x.fill(); }
});
motiv('katze', 'Katzengesicht.', (x, b, h, f) => {
  x.fillStyle = f; x.beginPath(); x.moveTo(126, 170); x.lineTo(150, 60); x.lineTo(220, 130); x.lineTo(292, 130); x.lineTo(362, 60); x.lineTo(386, 170);
  x.quadraticCurveTo(420, 300, 256, 400); x.quadraticCurveTo(92, 300, 126, 170); x.closePath(); x.fill();
  const dunkel = helligkeit(f) > 0.6 ? 'rgba(20,20,30,0.8)' : 'rgba(255,255,255,0.85)';
  x.fillStyle = dunkel; x.beginPath(); x.ellipse(205, 230, 16, 26, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(307, 230, 16, 26, 0, 0, 7); x.fill();
  x.beginPath(); x.moveTo(240, 285); x.lineTo(272, 285); x.lineTo(256, 302); x.closePath(); x.fill();
  x.strokeStyle = dunkel; x.lineWidth = 6; for (const s of [-1, 1]) for (const dy of [-8, 12]) { x.beginPath(); x.moveTo(256 + s * 40, 300 + dy * 0.4); x.lineTo(256 + s * 150, 290 + dy * 1.6); x.stroke(); }
});
motiv('schraeg', 'Diagonale Streifen.', (x, b, h, f) => { x.fillStyle = f; for (let i = -8; i < 8; i++) { x.beginPath(); x.moveTo(i * 90, 0); x.lineTo(i * 90 + 40, 0); x.lineTo(i * 90 + 40 + h, h); x.lineTo(i * 90 + h, h); x.closePath(); x.fill(); } });
