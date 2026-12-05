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
/* ---------- v5 · With AFC drawn as the particle system view (owner's chosen look) ----------
   institution (bank with columns) → AFC core with its agent hierarchy → intake anchor → back to the core
   → NodeChain written as "AST" in dots → payout anchor → recipient (a house).
   The 15 November steps, captions, clock and counters drive it; this only draws. */
function createAfcView(canvas, flow){
  const ctx = canvas.getContext('2d');
  const reduced = reduce;
  const N_ROAD = 2000, N_GLYPH = 5600, N_AMB = 200, N = N_ROAD + N_GLYPH + N_AMB;
  const rand = (a, b) => a + Math.random()*(b - a);
  const eas = t => (t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2);
  let w = 0, h = 0, dpr = 1, time = 0, last = performance.now(), progress = 0, alive = true, phase = 0, mouse = {x:-9999, y:-9999};
  const P = Array.from({length:N}, (_, i) => ({x:rand(-3,3), y:rand(-2,2), z:rand(-1,1), ox:0, oy:0, delay:Math.random()*.35,
    size:i >= N_ROAD && i < N_ROAD + N_GLYPH ? rand(.92,1.08) : rand(.7,1.35), role:i < N_ROAD ? 'road' : i < N_ROAD + N_GLYPH ? 'glyph' : 'amb',
    tx:0, ty:0, tz:0, a:1, col:'base', flow:Math.random()}));

  /* pictograms painted once, sampled into dots and extruded */
  const cut = (g, fn) => { g.save(); g.globalCompositeOperation = 'destination-out'; fn(); g.restore(); };
  const DRAW = {
    bank(g){
      g.beginPath(); g.moveTo(128, 14); g.lineTo(244, 72); g.lineTo(12, 72); g.closePath(); g.fill();
      cut(g, () => { g.beginPath(); g.moveTo(128, 36); g.lineTo(196, 62); g.lineTo(60, 62); g.closePath(); g.fill(); });
      g.fillRect(20, 80, 216, 18);
      for (let i = 0; i < 4; i++) { const x = 34 + i*56; g.fillRect(x - 4, 104, 38, 10); g.fillRect(x + 2, 114, 26, 84); g.fillRect(x - 4, 198, 38, 10); }
      g.fillRect(14, 214, 228, 14); g.fillRect(4, 232, 248, 16);
    },
    home(g){
      g.beginPath(); g.moveTo(128, 18); g.lineTo(248, 120); g.lineTo(220, 120); g.lineTo(128, 44); g.lineTo(36, 120); g.lineTo(8, 120); g.closePath(); g.fill();
      g.fillRect(176, 34, 26, 56);
      g.beginPath(); g.moveTo(128, 58); g.lineTo(212, 128); g.lineTo(212, 240); g.lineTo(44, 240); g.lineTo(44, 128); g.closePath(); g.fill();
      cut(g, () => { g.fillRect(108, 168, 40, 72); g.fillRect(68, 140, 30, 30); g.fillRect(158, 140, 30, 30); });
    },
    anchor(g){
      g.lineWidth = 20; g.beginPath(); g.arc(128, 38, 22, 0, Math.PI*2); g.stroke();
      g.fillRect(118, 58, 20, 160); g.fillRect(70, 86, 116, 18);
      g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.arc(128, 150, 88, .15*Math.PI, .85*Math.PI); g.stroke();
      g.beginPath(); g.moveTo(22, 150); g.lineTo(52, 120); g.lineTo(66, 168); g.fill();
      g.beginPath(); g.moveTo(234, 150); g.lineTo(204, 120); g.lineTo(190, 168); g.fill();
    },
    ast(g){ g.font = "800 150px Inter, 'DejaVu Sans', Arial, sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = 150; while (g.measureText('AST').width > 240 && s > 40) { s -= 6; g.font = `800 ${s}px Inter, 'DejaVu Sans', Arial, sans-serif`; } g.fillText('AST', 128, 136); }
  };
  const CACHE = {};
  const pix = name => {
    if (CACHE[name]) return CACHE[name];
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'); g.fillStyle = g.strokeStyle = '#fff'; DRAW[name](g);
    const d = g.getImageData(0, 0, 256, 256).data, on = (x, y) => x >= 0 && y >= 0 && x < 256 && y < 256 && d[(y*256 + x)*4 + 3] > 120;
    const fillPx = [], edgePx = [];
    for (let y = 0; y < 256; y += 2) for (let x = 0; x < 256; x += 2) if (on(x, y)) (on(x-2, y) && on(x+2, y) && on(x, y-2) && on(x, y+2) ? fillPx : edgePx).push([x, y]);
    return (CACHE[name] = {fillPx, edgePx});
  };
  const shape = (name, n, depth = .22) => {
    const {fillPx, edgePx} = pix(name), out = [], nEdge = Math.round(n*.3);
    for (let i = 0; i < n; i++) {
      const isEdge = i < nEdge || !fillPx.length, src = isEdge ? edgePx : fillPx;
      const [px, py] = src[Math.floor(Math.random()*src.length)] || [128, 128], j = isEdge ? .5 : 1;
      out.push([(px + rand(-j, j) - 128)/124, (py + rand(-j, j) - 128)/124, isEdge ? rand(-depth/2, depth/2) : (Math.random() < .6 ? depth/2 : -depth/2), isEdge ? 1 : 0]);
    }
    return out;
  };
  const sphere = (n, r) => { const out = [], g = Math.PI*(3 - Math.sqrt(5)); for (let i = 0; i < n; i++) { const y = 1 - (i/Math.max(1, n - 1))*2, rr = Math.sqrt(1 - y*y), t = g*i; out.push([Math.cos(t)*rr*r, y*r, Math.sin(t)*rr*r]); } return out; };

  const SYS = {inst:[-1.3, .42], core:[0, .02], left:[-.66, .76], right:[.66, .76], chain:[0, -.78], recv:[1.3, .42]};
  const T1 = [0, 1, 2].map(k => { const a = -Math.PI/2 + k*2*Math.PI/3; return [Math.cos(a)*.3, Math.sin(a)*.3]; });
  const T2 = [0, 1, 2, 3, 4, 5].map(k => { const a = -Math.PI/2 + Math.PI/6 + k*Math.PI/3; return [Math.cos(a)*.5, Math.sin(a)*.5]; });
  const streamPath = [SYS.chain, [SYS.chain[0] + .3, SYS.chain[1] + .5], SYS.right, [SYS.right[0] + .35, SYS.right[1] - .12], SYS.recv];
  const lens = [0]; for (let i = 1; i < streamPath.length; i++) lens.push(lens[i-1] + Math.hypot(streamPath[i][0] - streamPath[i-1][0], streamPath[i][1] - streamPath[i-1][1]));
  const onPath = u => { const tg = u*lens[lens.length-1]; let i = 1; while (i < lens.length - 1 && lens[i] < tg) i++; const t = (tg - lens[i-1])/((lens[i] - lens[i-1]) || 1); return [lerp(streamPath[i-1][0], streamPath[i][0], t), lerp(streamPath[i-1][1], streamPath[i][1], t)]; };
  const crypto = flow.dstKind === 'crypto';

  function assign(ph){
    const road = P.slice(0, N_ROAD), glyph = P.slice(N_ROAD, N_ROAD + N_GLYPH), amb = P.slice(N_ROAD + N_GLYPH);
    let k = 0;
    const put = (arr, n, fn) => { for (let j = 0; j < n && k < arr.length; j++, k++) fn(arr[k], j, n); };
    const obj = (name, n, c, s) => shape(name, n).map(([x, y, z, e]) => [c[0] + x*s, c[1] + y*s, z*s, e]);
    const ins = obj('bank', 460, SYS.inst, .23), rec = obj('home', 460, SYS.recv, .23);
    put(road, 460, (p, j) => { [p.tx, p.ty, p.tz, p.edge] = ins[j]; p.kind = 'obj'; p.ocx = SYS.inst[0]; p.ph = 0; p.col = ph >= 1 ? 'afc' : 'base'; p.a = 1; });
    put(road, 460, (p, j) => { [p.tx, p.ty, p.tz, p.edge] = rec[j]; p.kind = 'obj'; p.ocx = SYS.recv[0]; p.ph = 2; p.col = ph >= 6 ? 'gold' : 'dim'; p.a = ph >= 6 ? 1 : .75; });
    const aiLit = ph >= 2;
    T1.forEach(c => { const b = sphere(40, .045); put(road, 40, (p, j) => { p.tx = c[0] + b[j][0]; p.ty = c[1] + b[j][1]; p.tz = b[j][2]; p.kind = 'orbit'; p.col = aiLit ? 'afc' : 'dim'; p.a = 1; }); });
    T2.forEach(c => { const b = sphere(24, .032); put(road, 24, (p, j) => { p.tx = c[0] + b[j][0]; p.ty = c[1] + b[j][1]; p.tz = b[j][2]; p.kind = 'orbit'; p.col = aiLit ? 'base' : 'dim'; p.a = aiLit ? 1 : .6; }); });
    const leftLevel = ph >= 4 ? .78 : ph >= 3 ? .35 : .18, rightLevel = ph >= 6 ? .25 : .7;
    const anchorAt = (c, n, level, tone, ph0) => { const pts = obj('anchor', n, c, .23); put(road, n, (p, j) => {
      [p.tx, p.ty, p.tz, p.edge] = pts[j]; p.kind = 'obj'; p.ocx = c[0]; p.ph = ph0;
      const filled = p.ty > c[1] + .23 - .46*level; p.col = filled ? tone : 'dim'; p.a = filled ? 1 : .55; }); };
    anchorAt(SYS.left, 360, leftLevel, 'afc', 1);
    anchorAt(SYS.right, road.length - k, rightLevel, crypto ? 'gold' : 'afc', 3);
    k = 0;
    put(glyph, 560, p => { const u = Math.random()*Math.PI*2, y = rand(-1, 1), r = Math.sqrt(1 - y*y);
      p.tx = SYS.core[0] + Math.cos(u)*r*.16; p.ty = SYS.core[1] + y*.16; p.tz = Math.sin(u)*r*.16; p.kind = 'core'; p.col = ph >= 1 ? 'afc' : 'base'; p.a = 1; });
    // NodeChain: AST written in dots; it lights up when the proof is recorded
    const ast = obj('ast', 900, SYS.chain, .3);
    put(glyph, 900, (p, j) => { [p.tx, p.ty, p.tz, p.edge] = ast[j]; p.tz *= .4; p.col = 'gold'; p.a = ph >= 5 ? 1 : .55; p.kind = 'fixed'; });
    put(glyph, glyph.length - k, p => {
      if (ph >= 5 && ph < 7) { p.kind = 'path'; p.u = Math.random(); p.lit = ph >= 6 ? 1 : .42; p.col = 'gold'; p.tz = rand(-.02, .02); }
      else { p.kind = 'fixed'; p.tx = SYS.chain[0] + rand(-.3, .3); p.ty = SYS.chain[1] + rand(-.1, .1); p.tz = rand(-.1, .1); p.col = 'gold'; p.a = 0; }
    });
    amb.forEach(p => { if (!p.tx && !p.ty) { p.tx = rand(-3.4, 3.4); p.ty = rand(-2.2, 2.2); p.tz = rand(-1.5, 1.5); } p.a = .3; p.col = 'base'; p.kind = 'amb'; });
  }

  const COMET = {1:[SYS.inst, SYS.core, 'afc'], 3:[SYS.core, SYS.left, 'afc'], 4:[SYS.left, SYS.core, 'afc'], 5:[SYS.core, SYS.chain, 'gold'], 6:[SYS.right, SYS.recv, 'gold']};
  const COLORS = {base:[230,232,245], dim:[120,122,135], afc:[143,176,255], gold:[245,201,106]};

  function drawSys(ph, cx, cy, scale){
    const a = eas(Math.min(1, progress*1.4)), P2 = pt => [cx + pt[0]*scale, cy + pt[1]*scale];
    const rot = reduced ? 0 : time*.12, orbitPt = pt => { const c = Math.cos(rot), s = Math.sin(rot); return [SYS.core[0] + pt[0]*c - pt[1]*s, SYS.core[1] + pt[0]*s + pt[1]*c]; };
    const line = (p1, p2, color, width, alpha, dash) => { const [x1, y1] = P2(p1), [x2, y2] = P2(p2); ctx.save(); ctx.globalAlpha = alpha*a; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); };
    const label = (pt, text, color, dy, size = 12, weight = 500) => { const [x, y] = P2(pt); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = color; ctx.font = `${weight} ${size}px Inter, system-ui, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, x, y + dy); ctx.restore(); };
    const BLUE = '#8fb0ff', GOLD = '#f5c96a', DIM = 'rgba(255,255,255,0.16)', on = (c, col) => c ? col : DIM;
    const aiOn = ph >= 2;
    T1.forEach((t, i) => { const p1 = orbitPt(t); line(SYS.core, p1, aiOn ? BLUE : DIM, aiOn ? 1.6 : 1, 1); [T2[i*2], T2[i*2 + 1]].forEach(t2 => line(p1, orbitPt(t2), aiOn ? 'rgba(143,176,255,0.7)' : DIM, 1, 1)); });
    line(SYS.inst, SYS.core, on(ph >= 1, BLUE), ph === 1 ? 2.6 : 1.4, 1);
    line(SYS.core, SYS.left, on(ph >= 3, BLUE), ph === 3 || ph === 4 ? 2.6 : 1.4, 1);
    line(SYS.core, SYS.chain, on(ph >= 5, GOLD), ph === 5 ? 2.6 : 1.4, 1, [5, 5]);
    line(SYS.chain, SYS.right, on(ph >= 6, GOLD), ph === 6 ? 2.2 : 1.2, 1, [2, 6]);
    line(SYS.right, SYS.recv, on(ph >= 6, GOLD), ph === 6 ? 2.6 : 1.4, 1);
    line(SYS.core, SYS.right, on(ph >= 6, BLUE), 1, .7, [3, 6]);
    const dimT = 'rgba(244,244,245,0.6)';
    label(SYS.inst, flow.inst, ph >= 1 ? BLUE : dimT, .33*scale);
    label(SYS.core, 'LacMusa', '#ffffff', -.24*scale, 13, 600);
    label(SYS.core, 'AI agents · one hierarchy', 'rgba(244,244,245,0.5)', .62*scale, 11, 400);
    label(SYS.left, flow.left, ph >= 3 ? BLUE : dimT, .29*scale);
    label(SYS.right, flow.right, ph >= 6 ? (crypto ? GOLD : BLUE) : dimT, .29*scale);
    label(SYS.chain, 'NodeChain', GOLD, -.27*scale, 12, 600);
    if (ph >= 5) label(SYS.chain, 'immutable record · ArosCoin issued', 'rgba(245,201,106,0.75)', .25*scale, 11, 400);
    label(SYS.recv, flow.recv, ph >= 6 ? GOLD : dimT, .33*scale);
    const route = COMET[ph];
    if (route) {
      const [f, t0, tone] = route, rgb = tone === 'gold' ? '245,201,106' : '170,195,255', t = reduced ? 1 : (time*.55) % 1;
      for (let i = 0; i < 18; i++) { const tt = Math.max(0, eas(t) - i*.018), [x, y] = P2([lerp(f[0], t0[0], tt), lerp(f[1], t0[1], tt)]); ctx.fillStyle = `rgba(${rgb},${(1 - i/18)*(1 - t*.3)})`; ctx.beginPath(); ctx.arc(x, y, Math.max(.6, 5 - i*.25), 0, Math.PI*2); ctx.fill(); }
    }
    if (ph === 2 && !reduced) { const t = (time*.6) % 1, [x, y] = P2(SYS.core); ctx.save(); ctx.strokeStyle = `rgba(143,176,255,${1 - t})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, (.16 + t*.45)*scale, 0, Math.PI*2); ctx.stroke(); ctx.restore(); }
  }

  const resize = () => { dpr = Math.min(devicePixelRatio || 1, 2); const r = canvas.getBoundingClientRect(); w = Math.max(10, r.width); h = Math.max(10, r.height); canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  canvas.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  canvas.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });

  function frame(now){
    if (!alive) return;
    if (!canvas.isConnected) { alive = false; ro.disconnect(); return; }
    const dt = Math.min(.05, (now - last)/1000); last = now;
    time += reduced ? 0 : dt; progress = Math.min(1, progress + dt/(reduced ? .01 : 1.3));
    ctx.clearRect(0, 0, w, h);
    const cx = w*.5, cy = h*.53, scale = Math.min(w*.3, h*.4);
    for (let i = 0; i < N; i++) {
      const p = P[i]; let tx = p.tx, ty = p.ty, tz = p.tz, alpha = p.a, col = p.col;
      if (p.kind === 'path') { const u = (p.u + (reduced ? 0 : time*.04)) % 1; [tx, ty] = onPath(u); const lit = u <= p.lit + .001; alpha = lit ? 1 : .3; col = lit ? p.col : 'dim'; }
      if (p.kind === 'orbit' && !reduced) { const c = Math.cos(time*.12), s = Math.sin(time*.12), dx = tx - SYS.core[0], dy = ty - SYS.core[1]; tx = SYS.core[0] + dx*c - dy*s; ty = SYS.core[1] + dx*s + dy*c; }
      if (p.kind === 'obj' && !reduced) { const ang = Math.sin(time*.7 + p.ph)*.16, c = Math.cos(ang), s = Math.sin(ang), dx = tx - p.ocx; tx = p.ocx + dx*c - tz*s; tz = dx*s + tz*c; }
      if (p.kind === 'core' && !reduced) { const c = Math.cos(time*.5), s = Math.sin(time*.5), dx = tx - SYS.core[0]; tx = SYS.core[0] + dx*c - tz*s; tz = dx*s + tz*c; }
      const local = Math.min(1, Math.max(0, (progress - p.delay)/(1 - p.delay))), k = local >= 1 ? .2 : .035 + eas(local)*.14;
      p.x += (tx - p.x)*k; p.y += (ty - p.y)*k; p.z += (tz - p.z)*k;
      const persp = 2.6/Math.max(.6, 2.6 + p.z);
      let sx = cx + p.x*scale*persp, sy = cy + p.y*scale*persp;
      const dx = sx - mouse.x, dy = sy - mouse.y, dist = Math.hypot(dx, dy); let wx = 0, wy = 0;
      if (dist < 170 && dist > .1) { const f = Math.exp(-(dist*dist)/7200)*9; wx = dx/dist*f; wy = dy/dist*f; }
      p.ox += (wx - p.ox)*.12; p.oy += (wy - p.oy)*.12; sx += p.ox; sy += p.oy;
      if (alpha <= 0) continue;
      const depth = Math.min(1, Math.max(0, (1 - p.z)/2)), [r, g, b] = COLORS[col] || COLORS.base;
      const flick = p.role === 'amb' ? .6 + .4*Math.sin(time*2 + p.flow*10) : 1, strong = p.role !== 'amb', isG = p.role === 'glyph';
      ctx.globalCompositeOperation = isG ? 'lighter' : 'source-over';
      const edgeK = isG ? (p.edge === 0 ? .72 : .9) : 1;
      ctx.fillStyle = `rgba(${r},${g},${b},${Math.min(1, alpha*edgeK*(strong ? .78 + depth*.3 : .35 + depth*.5)*flick)})`;
      const rad = Math.max(.5, p.size*(isG ? .72 + depth*.32 : strong ? .85 + depth*.5 : .6 + depth*.6));
      ctx.fillRect(sx - rad, sy - rad, rad*2, rad*2);
    }
    ctx.globalCompositeOperation = 'source-over';
    drawSys(phase, cx, cy, scale);
    requestAnimationFrame(frame);
  }
  assign(0); resize(); requestAnimationFrame(frame);
  return {
    setPhase(ph){ if (ph === phase) return; phase = ph; progress = 0; assign(ph); },
    get phase(){ return phase; }
  };
}

/* Which part of the system a 15 November step talks about (same rule as the screenshot version). */
function v5PhaseOf(txt){
  return /crypto anchor|convert|deliver|receives|wallet|payout|pays out|beneficiary|supplier receives|credited|credit on|output/i.test(txt) ? 6
    : /\bAST\b|ArosCoin|issu|NodeChain|PoT|record/i.test(txt) ? 5
    : /accept|funds|confirm/i.test(txt) ? 4
    : /routes?|anchor/i.test(txt) ? 3
    : /submit|request|mandate|instruct/i.test(txt) ? 1 : 2;
}
/* ---------- v5 · connects a With AFC track to the particle system view ---------- */
function v5AfcHook(T){
  const v = T.cfg.v || {}, from = T.cfg.from, to = T.cfg.to, crypto = T.def.v5key === 'fc';
  const flow = {
    inst: v.org || v.sender || 'Institution',
    recv: v.wallet || v.bene || 'Recipient',
    left: `fiat anchor · ${from}`,
    right: crypto ? `crypto anchor · ${v.crypto || 'BTC'}` : `fiat anchor · ${to}`,
    dstKind: crypto ? 'crypto' : 'fiat'
  };
  const host = T.svg.parentNode;
  T.svg.style.visibility = 'hidden';
  const cv = document.createElement('canvas'); cv.className = 'v5afc'; host.appendChild(cv);
  const via = document.createElement('div'); via.className = 'v5via';
  via.innerHTML = '<span>Client</span><i>→</i><b>Institution</b><i>→</i><span class="afc">AFC</span><small>The client never contacts AFC. Only the institution’s system does.</small>';
  host.appendChild(via);
  const view = createAfcView(cv, flow);
  const caps = T.steps.map(st => { try { return typeof st.cap === 'function' ? st.cap() : st.cap; } catch { return ''; } });
  const phases = []; caps.forEach((c, i) => phases.push(Math.max(i ? phases[i - 1] : 1, i === 0 ? 1 : v5PhaseOf(c || ''))));
  const r0 = T.render.bind(T);
  T.render = () => {
    r0();
    const ph = T.done ? 7 : (!T.started && T.idx === 0 && T.t === 0) ? 0 : phases[Math.min(T.idx, phases.length - 1)];
    view.setPhase(ph);
  };
  T.render();
}
