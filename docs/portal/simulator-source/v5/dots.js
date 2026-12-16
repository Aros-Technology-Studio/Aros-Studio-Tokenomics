/* ---------- v5 visual layer: dark stage, institutions drawn from dots ----------
   Presentation only: the 15 November logic, steps and texts are untouched.
   Palette for a dark stage (C is read when each element is drawn). */
Object.assign(C, {ink:'#E9ECF4', muted:'#8E95A5', shadow:'#000000', rail:'#3A3F4B', env:'#8FB0FF', envFill:'#16203A', goldLine:'#E1B23A'});

/* Each node gets a pictogram painted once on a small canvas and sampled into dots. */
const V5_DRAW = {
  bank(g){ // building with columns
    g.beginPath(); g.moveTo(64, 6); g.lineTo(122, 36); g.lineTo(6, 36); g.closePath(); g.fill();
    g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(64, 18); g.lineTo(98, 31); g.lineTo(30, 31); g.closePath(); g.fill(); g.globalCompositeOperation = 'source-over';
    g.fillRect(10, 40, 108, 9);
    for (let i = 0; i < 4; i++) { const x = 17 + i * 28; g.fillRect(x - 2, 52, 19, 5); g.fillRect(x + 1, 57, 13, 42); g.fillRect(x - 2, 99, 19, 5); }
    g.fillRect(7, 107, 114, 7); g.fillRect(2, 116, 124, 8);
  },
  gov(g){ // public institution: dome over columns
    g.fillRect(62, 2, 3, 18); g.fillRect(65, 2, 16, 9);
    g.beginPath(); g.arc(64, 50, 28, Math.PI, 0); g.fill();
    g.fillRect(22, 50, 84, 8);
    for (let i = 0; i < 5; i++) g.fillRect(28 + i * 17, 62, 8, 40);
    g.fillRect(14, 104, 100, 7); g.fillRect(6, 114, 116, 8);
  },
  home(g){ // the recipient's house
    g.beginPath(); g.moveTo(64, 8); g.lineTo(124, 60); g.lineTo(110, 60); g.lineTo(64, 22); g.lineTo(18, 60); g.lineTo(4, 60); g.closePath(); g.fill();
    g.fillRect(88, 16, 13, 28);
    g.beginPath(); g.moveTo(64, 30); g.lineTo(106, 64); g.lineTo(106, 120); g.lineTo(22, 120); g.lineTo(22, 64); g.closePath(); g.fill();
    g.globalCompositeOperation = 'destination-out'; g.fillRect(54, 84, 20, 36); g.fillRect(34, 70, 15, 15); g.fillRect(79, 70, 15, 15); g.globalCompositeOperation = 'source-over';
  },
  anchor(g){
    g.lineWidth = 9; g.beginPath(); g.arc(64, 19, 10, 0, Math.PI * 2); g.stroke();
    g.fillRect(59, 29, 10, 80); g.fillRect(35, 43, 58, 9);
    g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.arc(64, 75, 44, .15 * Math.PI, .85 * Math.PI); g.stroke();
    g.beginPath(); g.moveTo(11, 75); g.lineTo(26, 60); g.lineTo(33, 84); g.fill();
    g.beginPath(); g.moveTo(117, 75); g.lineTo(102, 60); g.lineTo(95, 84); g.fill();
  },
  ast(g){ g.font = '800 64px Inter, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('AST', 64, 68); },
  orb(g){ g.beginPath(); g.arc(64, 64, 54, 0, Math.PI * 2); g.fill(); }
};
const V5_PX = {};
function v5Pixels(kind){
  if (V5_PX[kind]) return V5_PX[kind];
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'); g.fillStyle = g.strokeStyle = '#fff';
  (V5_DRAW[kind] || V5_DRAW.orb)(g);
  const d = g.getImageData(0, 0, 128, 128).data, on = (x, y) => x >= 0 && y >= 0 && x < 128 && y < 128 && d[(y*128 + x)*4 + 3] > 110;
  const edge = [], fill = [];
  for (let y = 0; y < 128; y += 2) for (let x = 0; x < 128; x += 2) if (on(x, y)) (on(x-3, y) && on(x+3, y) && on(x, y-3) && on(x, y+3) ? fill : edge).push([x, y]);
  return (V5_PX[kind] = {edge, fill});
}
function v5Kind(o){
  const t = `${o.label || ''} ${o.sub || ''}`.toLowerCase();
  if (/nodechain|\bast\b/.test(t)) return 'ast';
  if (/anchor/.test(t)) return 'anchor';
  if (/wallet|recipient|beneficiar|household|person|people|citizen|family|investor|owner/.test(t)) return 'home';
  if (/bank|correspondent|lender|converting|clearing/.test(t)) return 'bank';
  if (/treasury|ministry|agency|customs|authority|registry|central|office|government|state|municipal|region|audit|debt|donor|fund|parliament|inspector|verifier|court|notary/.test(t)) return 'gov';
  return 'orb';
}
/* Dots are SVG circles inside the node body, so they float, scale and fade with it. */
function v5Dots(parent, o, r, kind){
  kind = kind || v5Kind(o);
  const {edge, fill} = v5Pixels(kind), n = kind === 'orb' ? 150 : 240, s = (r * 1.5) / 128;
  const gold = kind === 'ast', g = svgEl('g', {class:'v5dots ' + kind}, parent);
  for (let i = 0; i < n; i++) {
    const src = (i < n * .55 || !fill.length) ? edge : fill, p = src[Math.floor(Math.random() * src.length)];
    if (!p) break;
    const jx = (Math.random() - .5) * 2.2, jy = (Math.random() - .5) * 2.2;
    svgEl('circle', {cx:((p[0] + jx - 64) * s).toFixed(1), cy:((p[1] + jy - 64) * s).toFixed(1), r:(Math.random() * .7 + .9).toFixed(2),
      fill:gold ? '#F5C96A' : (kind === 'home' ? '#F5C96A' : '#AFC4FF'), opacity:(Math.random() * .45 + .55).toFixed(2)}, g);
  }
  return g;
}
