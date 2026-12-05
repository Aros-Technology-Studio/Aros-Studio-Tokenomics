/* ---------- v5 visual layer: dark stage (v6: participants drawn as crisp line icons) ----------
   Presentation only: the 15 November logic, steps and texts are untouched.
   Palette for a dark stage (C is read when each element is drawn). */
Object.assign(C, {ink:'#E9ECF4', muted:'#8E95A5', shadow:'#000000', rail:'#3A3F4B', env:'#8FB0FF', envFill:'#16203A', goldLine:'#E1B23A'});

/* ---------- v6 · crisp line icons (owner direction 2026-12-05: the dot pictograms are replaced everywhere) ----------
   One 24-unit icon set, used as SVG paths in the Today drawings and as Path2D on the With AFC canvas. */
const V6_ICON = {
  bank:'M3 9.5 12 4l9 5.5Z M5.5 9.5v8 M9.8 9.5v8 M14.2 9.5v8 M18.5 9.5v8 M4 17.5h16 M3 20.5h18',
  gov:'M12 2.5v3 M12 2.5h3.5v2H12 M5.5 10.5a6.5 5 0 0 1 13 0 M4 10.5h16 M6 10.5v7 M10 10.5v7 M14 10.5v7 M18 10.5v7 M4 17.5h16 M3 20.5h18',
  home:'M3 11.5 12 4l9 7.5 M5.5 9.5V20h13V9.5 M10 20v-5.5h4V20',
  wallet:'M4 7.5h14.5A1.5 1.5 0 0 1 20 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5Z M4 7.5 15.5 4v3.5 M20 11.5h-3.5a1.75 1.75 0 0 0 0 3.5H20',
  anchor:'M12 3a2 2 0 1 1 0 4a2 2 0 1 1 0-4Z M12 7v14 M8.5 10h7 M4.5 13.5a7.5 7.5 0 0 0 15 0 M2.5 15.5l2-2 2 1.5 M21.5 15.5l-2-2-2 1.5',
  person:'M12 11.5a4 4 0 1 0 0-8a4 4 0 1 0 0 8Z M4.5 20.5a7.5 7.5 0 0 1 15 0',
  users:'M9 11a3.5 3.5 0 1 0 0-7a3.5 3.5 0 1 0 0 7Z M2.5 20a6.5 6.5 0 0 1 13 0 M16 4.3a3.5 3.5 0 0 1 0 6.4 M18 13.8a6.5 6.5 0 0 1 3.5 6.2',
  company:'M3.5 20.5V9l5 3V9l5 3V6.5h7v14Z M3 20.5h18 M16 10h1.5 M16 13.5h1.5 M16 17h1.5',
  store:'M4 10.5V20h16v-9.5 M3 9.5 5 4h14l2 5.5 M3 9.5a3 3 0 0 0 6 0a3 3 0 0 0 6 0a3 3 0 0 0 6 0 M10 20v-5h4v5',
  card:'M3 6.5h18v11H3Z M3 10.5h18 M6.5 14.5h4',
  exchange:'M4 8.5h15 M15.5 5l3.5 3.5-3.5 3.5 M20 15.5H5 M8.5 12 5 15.5 8.5 19',
  network:'M12 4.5a2 2 0 1 1 0 4a2 2 0 1 1 0-4Z M5 15.5a2 2 0 1 1 0 4a2 2 0 1 1 0-4Z M19 15.5a2 2 0 1 1 0 4a2 2 0 1 1 0-4Z M11 8.3 6 15.7 M13 8.3 18 15.7 M7 17.5h10',
  shield:'M12 3 5 6v5.5c0 4.5 3 8 7 9.5 4-1.5 7-5 7-9.5V6Z M9 12l2.2 2.2L15.5 10',
  cash:'M3 7h18v10H3Z M12 9.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5Z M6 10v4 M18 10v4',
  vault:'M4 4.5h16v14H4Z M12 8a3.5 3.5 0 1 1 0 7a3.5 3.5 0 1 1 0-7Z M12 11.5h.01 M7 18.5v2 M17 18.5v2',
  doc:'M6.5 3h8l4 4v14h-12Z M14.5 3v4h4 M9 12h6 M9 15.5h6',
  coins:'M12 4c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3Z M4 7v5c0 1.7 3.6 3 8 3s8-1.3 8-3V7 M4 12v5c0 1.7 3.6 3 8 3s8-1.3 8-3v-5'
};
function v5Kind(o){
  const t = `${o.label || ''} ${o.sub || ''}`.toLowerCase();
  if (/nodechain|\bast\b/.test(t)) return 'ast';
  if (/anchor/.test(t)) return 'anchor';
  if (/custod/.test(t)) return 'vault';
  if (/wallet/.test(t)) return 'wallet';
  if (/blockchain|public network|on-chain/.test(t)) return 'network';
  if (/kyc|verifier|inspector|audit/.test(t)) return 'shield';
  if (/liquidity|clearing|exchange/.test(t)) return 'exchange';
  if (/card/.test(t)) return 'card';
  if (/cash-out|\bagent\b/.test(t)) return 'cash';
  if (/shop|merchant|store/.test(t)) return 'store';
  if (/bank|psp|rtgs/.test(t)) return 'bank';
  if (/duplicate|back office|record|ledger|matching/.test(t)) return 'doc';
  if (/donor/.test(t)) return 'coins';
  if (/beneficiar|household|citizens|people|families/.test(t)) return 'users';
  if (/\bltd\b|builders|steel|imports|trading|company|supplier|importer|exporter|applicant|contractor|firm/.test(t)) return 'company';
  if (/treasury|ministry|agency|customs|authority|registry|csd|central|office|government|state|municipal|region|holding|debt|parliament|procuring|fund/.test(t)) return 'gov';
  if (/wallet|recipient|sender|client|person|citizen|investor|owner|payer|taxpayer/.test(t)) return 'person';
  return 'company';
}
/* The icon sits inside the node body, so it floats, scales and fades with it. (Name kept from v5 for the build swaps.) */
function v5Dots(parent, o, r, kind){
  kind = kind || v5Kind(o);
  const g = svgEl('g', {class:'v6icon ' + kind}, parent);
  if (kind === 'ast') {
    const t = svgEl('text', {x:0, y:0, 'text-anchor':'middle', 'dominant-baseline':'central', 'font-size':(r*.62).toFixed(1), 'font-weight':800, 'letter-spacing':1, fill:'#F5C96A'}, g);
    t.textContent = 'AST';
    return g;
  }
  const s = (r*1.1)/24;
  svgEl('path', {d:V6_ICON[kind] || V6_ICON.company, fill:'none', stroke:kind === 'anchor' ? '#8FB0FF' : '#E6EBF7', 'stroke-width':1.5,
    'stroke-linecap':'round', 'stroke-linejoin':'round', transform:`translate(${(-12*s).toFixed(2)},${(-12*s).toFixed(2)}) scale(${s.toFixed(4)})`}, g);
  return g;
}
/* ---------- v5 · With AFC system view (owner's chosen layout), v6 clean-up ----------
   institution → AFC core (LacMusa, particle sphere with its agent hierarchy, unchanged) → intake anchor → back to the core
   → NodeChain "AST" → payout anchor → recipient. Owner direction 2026-12-05: participants are crisp icons, no background
   sparkle, streams or flash; a connecting line appears only when its action runs, drawn by the moving head, and stays after.
   The 15 November steps, captions, clock and counters drive it; this only draws. */
function createAfcView(canvas, flow){
  const ctx = canvas.getContext('2d');
  const reduced = reduce;
  const N_ROAD = 3*40 + 6*24, N_GLYPH = 560, N = N_ROAD + N_GLYPH;
  const rand = (a, b) => a + Math.random()*(b - a);
  const eas = t => (t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2);
  let w = 0, h = 0, dpr = 1, time = 0, last = performance.now(), progress = 0, phaseT = 0, alive = true, phase = 0, mouse = {x:-9999, y:-9999};
  // particles start inside the core and grow out into LacMusa (no screen-wide scatter)
  const P = Array.from({length:N}, (_, i) => ({x:rand(-.04,.04), y:.02 + rand(-.04,.04), z:rand(-.04,.04), ox:0, oy:0, delay:Math.random()*.35,
    size:i >= N_ROAD ? rand(.92,1.08) : rand(.7,1.35), role:i < N_ROAD ? 'road' : 'glyph', tx:0, ty:0, tz:0, a:1, col:'base'}));
  const sphere = (n, r) => { const out = [], g = Math.PI*(3 - Math.sqrt(5)); for (let i = 0; i < n; i++) { const y = 1 - (i/Math.max(1, n - 1))*2, rr = Math.sqrt(1 - y*y), t = g*i; out.push([Math.cos(t)*rr*r, y*r, Math.sin(t)*rr*r]); } return out; };

  const SYS = {inst:[-1.3, .42], core:[0, .02], left:[-.66, .76], right:[.66, .76], chain:[0, -.78], recv:[1.3, .42]};
  const T1 = [0, 1, 2].map(k => { const a = -Math.PI/2 + k*2*Math.PI/3; return [Math.cos(a)*.3, Math.sin(a)*.3]; });
  const T2 = [0, 1, 2, 3, 4, 5].map(k => { const a = -Math.PI/2 + Math.PI/6 + k*Math.PI/3; return [Math.cos(a)*.5, Math.sin(a)*.5]; });
  const crypto = flow.dstKind === 'crypto';
  const instKind = v5Kind({label:flow.inst}), recvKind = crypto ? 'wallet' : (k => ['bank','gov','company','person','users','wallet','home'].includes(k) ? k : 'person')(v5Kind({label:flow.recv}));
  const ICON2D = {}; const icon2d = k => ICON2D[k] || (ICON2D[k] = new Path2D(V6_ICON[k] || V6_ICON.company));

  // LacMusa: the core sphere and its agent hierarchy, as in the owner's file
  function assign(ph){
    const road = P.slice(0, N_ROAD), glyph = P.slice(N_ROAD);
    let k = 0;
    const put = (arr, n, fn) => { for (let j = 0; j < n && k < arr.length; j++, k++) fn(arr[k], j, n); };
    const aiLit = ph >= 2;
    T1.forEach(c => { const b = sphere(40, .045); put(road, 40, (p, j) => { p.tx = c[0] + b[j][0]; p.ty = c[1] + b[j][1]; p.tz = b[j][2]; p.kind = 'orbit'; p.col = aiLit ? 'afc' : 'dim'; p.a = 1; }); });
    T2.forEach(c => { const b = sphere(24, .032); put(road, 24, (p, j) => { p.tx = c[0] + b[j][0]; p.ty = c[1] + b[j][1]; p.tz = b[j][2]; p.kind = 'orbit'; p.col = aiLit ? 'base' : 'dim'; p.a = aiLit ? 1 : .6; }); });
    k = 0;
    put(glyph, 560, p => { const u = Math.random()*Math.PI*2, y = rand(-1, 1), r = Math.sqrt(1 - y*y);
      p.tx = SYS.core[0] + Math.cos(u)*r*.16; p.ty = SYS.core[1] + y*.16; p.tz = Math.sin(u)*r*.16; p.kind = 'core'; p.col = ph >= 1 ? 'afc' : 'base'; p.a = 1; });
  }

  const COLORS = {base:[230,232,245], dim:[120,122,135], afc:[143,176,255], gold:[245,201,106]};
  const BLUE = '#8fb0ff', GOLD = '#f5c96a';
  /* The connections. Each is drawn in the phase whose action it carries (step 'at' within that phase) and stays drawn after. */
  const EDGES = [
    {a:'inst', b:'core', ph:1, col:BLUE},
    {a:'core', b:'left', ph:3, col:BLUE},
    {a:'core', b:'chain', ph:5, col:GOLD, dash:[5, 5]},
    {a:'core', b:'right', ph:6, col:BLUE, dash:[3, 6], w:1, alpha:.7},
    {a:'chain', b:'right', ph:6, col:GOLD, dash:[2, 6], seg:0},
    {a:'right', b:'recv', ph:6, col:GOLD, seg:1}
  ];
  /* The moving head of the current action: from → to, in order. */
  const MOVES = {1:[['inst','core','afc']], 3:[['core','left','afc']], 4:[['left','core','afc']], 5:[['core','chain','gold']], 6:[['chain','right','gold'], ['right','recv','gold']]};
  const DRAW_S = 1.1;   // seconds to draw one connection

  function drawSys(ph, cx, cy, scale){
    const a = eas(Math.min(1, progress*1.4)), P2 = pt => [cx + pt[0]*scale, cy + pt[1]*scale];
    const rot = reduced ? 0 : time*.12, orbitPt = pt => { const c = Math.cos(rot), s = Math.sin(rot); return [SYS.core[0] + pt[0]*c - pt[1]*s, SYS.core[1] + pt[0]*s + pt[1]*c]; };
    const seg = (p1, p2, u, color, width, alpha, dash) => {
      if (u <= 0) return;
      const [x1, y1] = P2(p1), [x2, y2] = P2(p2);
      ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(lerp(x1, x2, u), lerp(y1, y2, u)); ctx.stroke(); ctx.restore();
    };
    const label = (pt, text, color, dy, size = 12, weight = 500) => { const [x, y] = P2(pt); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = color; ctx.font = `${weight} ${size}px Inter, system-ui, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, x, y + dy); ctx.restore(); };
    const DIM = 'rgba(255,255,255,0.16)';
    // LacMusa's agent hierarchy (unchanged)
    const aiOn = ph >= 2;
    T1.forEach((t, i) => { const p1 = orbitPt(t); seg(SYS.core, p1, 1, aiOn ? BLUE : DIM, aiOn ? 1.6 : 1, a); [T2[i*2], T2[i*2 + 1]].forEach(t2 => seg(p1, orbitPt(t2), 1, aiOn ? 'rgba(143,176,255,0.7)' : DIM, 1, a)); });
    // connections: none before their action; drawn by the head while it runs; solid after
    const segs = MOVES[ph] ? MOVES[ph].length : 1, run = reduced ? 1 : Math.min(1, phaseT/(DRAW_S*segs));
    const nodeR = .2*scale;
    const trim = (k1, k2) => { const p1 = SYS[k1], p2 = SYS[k2], d = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) || 1, r1 = k1 === 'core' ? .2 : .21, r2 = k2 === 'core' ? .2 : .21;
      return [[p1[0] + (p2[0] - p1[0])*r1/d, p1[1] + (p2[1] - p1[1])*r1/d], [p2[0] - (p2[0] - p1[0])*r2/d, p2[1] - (p2[1] - p1[1])*r2/d]]; };
    EDGES.forEach(e => {
      if (ph < e.ph) return;
      let u = 1;
      if (ph === e.ph) { const k = e.seg === undefined ? 0 : e.seg, n = segs; u = eas(Math.max(0, Math.min(1, run*n - k))); }
      const [p1, p2] = trim(e.a, e.b);
      seg(p1, p2, u, e.col, e.w || 2, e.alpha || 1, e.dash);
    });
    // participants: crisp icons in a ring; lit once their part of the flow is reached
    const node = (key, kind, lit, color) => {
      const [x, y] = P2(SYS[key]);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = '#0B0C12'; ctx.strokeStyle = lit ? color : 'rgba(255,255,255,0.22)'; ctx.lineWidth = lit ? 1.6 : 1;
      ctx.beginPath(); ctx.arc(x, y, nodeR, 0, Math.PI*2); ctx.fill(); ctx.stroke();
      if (kind === 'ast') {
        ctx.fillStyle = lit ? GOLD : 'rgba(245,201,106,0.55)'; ctx.font = `800 ${Math.round(nodeR*.78)}px Inter, system-ui, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('AST', x, y + 1);
      } else {
        const s = nodeR*1.15/24;
        ctx.translate(x - 12*s, y - 12*s); ctx.scale(s, s);
        ctx.strokeStyle = lit ? color : 'rgba(236,238,244,0.6)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.stroke(icon2d(kind));
      }
      ctx.restore();
    };
    // a participant lights up when the moving head reaches it, not before
    const ARRIVE = {inst:[1, -1], left:[3, 0], chain:[5, 0], right:[6, 0], recv:[6, 1]};
    const lit = key => { const [p0, k] = ARRIVE[key]; return ph > p0 || (ph === p0 && (k < 0 || run*segs >= k + 1)); };
    node('inst', instKind, lit('inst'), BLUE);
    node('left', 'anchor', lit('left'), BLUE);
    node('right', 'anchor', lit('right'), crypto ? GOLD : BLUE);
    node('chain', 'ast', lit('chain'), GOLD);
    node('recv', recvKind, lit('recv'), GOLD);
    const dimT = 'rgba(244,244,245,0.6)';
    label(SYS.inst, flow.inst, ph >= 1 ? BLUE : dimT, .33*scale);
    label(SYS.core, 'LacMusa', '#ffffff', -.24*scale, 13, 600);
    label(SYS.core, 'AI agents · one hierarchy', 'rgba(244,244,245,0.5)', .62*scale, 11, 400);
    label(SYS.left, flow.left, ph >= 3 ? BLUE : dimT, .29*scale);
    label(SYS.right, flow.right, ph >= 6 ? (crypto ? GOLD : BLUE) : dimT, .29*scale);
    label(SYS.chain, 'NodeChain', GOLD, -.27*scale, 12, 600);
    if (ph >= 5) label(SYS.chain, 'immutable record · ArosCoin issued', 'rgba(245,201,106,0.75)', .25*scale, 11, 400);
    label(SYS.recv, flow.recv, ph >= 6 ? GOLD : dimT, .33*scale);
    // the moving head: first pass draws the line, then it keeps running along it
    const moves = MOVES[ph];
    if (moves) {
      const total = DRAW_S*moves.length;
      let tt = phaseT < total ? phaseT/total : ((phaseT - total) % (total + .6))/total;
      if (reduced) tt = 1;
      if (tt <= 1) {
        const i = Math.max(0, Math.min(moves.length - 1, Math.floor(tt*moves.length))), local = eas(Math.min(1, tt*moves.length - i));
        const [f, t0, tone] = moves[i], [p1, p2] = trim(f, t0), rgb = tone === 'gold' ? '245,201,106' : '170,195,255';
        const [x, y] = P2([lerp(p1[0], p2[0], local), lerp(p1[1], p2[1], local)]);
        ctx.save(); ctx.fillStyle = `rgb(${rgb})`; ctx.shadowColor = `rgba(${rgb},0.8)`; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI*2); ctx.fill(); ctx.restore();
      }
    }
  }

  const resize = () => { dpr = Math.min(devicePixelRatio || 1, 2); const r = canvas.getBoundingClientRect(); w = Math.max(10, r.width); h = Math.max(10, r.height); canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  canvas.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  canvas.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });

  function frame(now){
    if (!alive) return;
    if (!canvas.isConnected) { alive = false; ro.disconnect(); return; }
    const dt = Math.max(0, Math.min(.05, (now - last)/1000)); last = now;
    time += reduced ? 0 : dt; phaseT += dt; progress = Math.min(1, progress + dt/(reduced ? .01 : 1.3));
    ctx.clearRect(0, 0, w, h);
    const cx = w*.5, cy = h*.53, scale = Math.min(w*.3, h*.4);
    drawSys(phase, cx, cy, scale);
    for (let i = 0; i < N; i++) {
      const p = P[i]; let tx = p.tx, ty = p.ty, tz = p.tz;
      if (p.kind === 'orbit' && !reduced) { const c = Math.cos(time*.12), s = Math.sin(time*.12), dx = tx - SYS.core[0], dy = ty - SYS.core[1]; tx = SYS.core[0] + dx*c - dy*s; ty = SYS.core[1] + dx*s + dy*c; }
      if (p.kind === 'core' && !reduced) { const c = Math.cos(time*.5), s = Math.sin(time*.5), dx = tx - SYS.core[0]; tx = SYS.core[0] + dx*c - tz*s; tz = dx*s + tz*c; }
      const local = Math.min(1, Math.max(0, (progress - p.delay)/(1 - p.delay))), k = local >= 1 ? .2 : .035 + eas(local)*.14;
      p.x += (tx - p.x)*k; p.y += (ty - p.y)*k; p.z += (tz - p.z)*k;
      const persp = 2.6/Math.max(.6, 2.6 + p.z);
      let sx = cx + p.x*scale*persp, sy = cy + p.y*scale*persp;
      const dx = sx - mouse.x, dy = sy - mouse.y, dist = Math.hypot(dx, dy); let wx = 0, wy = 0;
      if (dist < 170 && dist > .1) { const f = Math.exp(-(dist*dist)/7200)*9; wx = dx/dist*f; wy = dy/dist*f; }
      p.ox += (wx - p.ox)*.12; p.oy += (wy - p.oy)*.12; sx += p.ox; sy += p.oy;
      const depth = Math.min(1, Math.max(0, (1 - p.z)/2)), [r, g, b] = COLORS[p.col] || COLORS.base, isG = p.role === 'glyph';
      ctx.globalCompositeOperation = isG ? 'lighter' : 'source-over';
      ctx.fillStyle = `rgba(${r},${g},${b},${Math.min(1, p.a*(isG ? .9 : 1)*(.78 + depth*.3))})`;
      const rad = Math.max(.5, p.size*(isG ? .72 + depth*.32 : .85 + depth*.5));
      ctx.fillRect(sx - rad, sy - rad, rad*2, rad*2);
    }
    ctx.globalCompositeOperation = 'source-over';
    requestAnimationFrame(frame);
  }
  assign(0); resize(); requestAnimationFrame(frame);
  return {
    // a new step only recolours LacMusa; the particles keep their places (no re-scatter, no flash)
    setPhase(ph){ if (ph === phase) return; phase = ph; phaseT = 0;
      P.forEach(p => { if (p.kind === 'core') p.col = ph >= 1 ? 'afc' : 'base'; });
      let i = 0; P.forEach(p => { if (p.kind === 'orbit') { const big = i < 120; p.col = ph >= 2 ? (big ? 'afc' : 'base') : 'dim'; p.a = ph >= 2 || big ? 1 : .6; i++; } }); },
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
