/* ---------- v6 · particle stage (from v3), driven by the 15 November steps; nothing in the steps changes ---------- */
/* ---------- v3 · particle stage: one point cloud that morphs from each step into the next ---------- */
const P3 = (() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hex = h => { const v = parseInt(String(h).slice(1), 16); return [v >> 16 & 255, v >> 8 & 255, v & 255]; };
  const WHITE = [236, 239, 246], ACC = {today:[255, 106, 77], next:[61, 220, 151]};
  const VIOLET = [155, 119, 240], BLUE = [79, 139, 245], ENV = [142, 197, 240], GOLD = [225, 178, 58], KRAFT = [201, 162, 107], PAPER = [242, 242, 238], GREEN = [61, 255, 150];
  const R = Math.random, TAU = Math.PI * 2;
  const rot = (p, ax, az) => { let [x, y, z] = p; const cx = Math.cos(ax), sx = Math.sin(ax); [y, z] = [y*cx - z*sx, y*sx + z*cx]; const cz = Math.cos(az), sz = Math.sin(az); [x, y] = [x*cz - y*sz, x*sz + y*cz]; return [x, y, z]; };
  const S = {
    sphere:(r=1) => { const u = R()*2 - 1, t = R()*TAU, s = Math.sqrt(1 - u*u); return [s*Math.cos(t)*r, u*r, s*Math.sin(t)*r]; },
    torus:(Rr, r, ax=0, az=0) => { const a = R()*TAU, b = R()*TAU; return rot([(Rr + r*Math.cos(b))*Math.cos(a), (Rr + r*Math.cos(b))*Math.sin(a), r*Math.sin(b)], ax, az); },
    rect:(w, h, z=0, j=.03) => [(R() - .5)*w, (R() - .5)*h, z + (R() - .5)*j],
    seg:(a, b, j=.03) => { const t = R(); return [a[0] + (b[0] - a[0])*t + (R() - .5)*j, a[1] + (b[1] - a[1])*t + (R() - .5)*j, a[2] + (b[2] - a[2])*t + (R() - .5)*j]; },
    poly:(pts, j=.04) => { const i = Math.floor(R()*(pts.length - 1)); return S.seg(pts[i], pts[i + 1], j); },
    edge:(w, h, z=0, j=.025) => { const per = 2*(w + h), d = R()*per; let x, y; if (d < w) { x = d - w/2; y = h/2; } else if (d < w + h) { x = w/2; y = h/2 - (d - w); } else if (d < 2*w + h) { x = w/2 - (d - w - h); y = -h/2; } else { x = -w/2; y = -h/2 + (d - 2*w - h); } return [x + (R() - .5)*j, y + (R() - .5)*j, z + (R() - .5)*j]; },
    box:(w, h, d) => { const f = Math.floor(R()*6), a = R() - .5, b = R() - .5; return [[w/2, a*h, b*d], [-w/2, a*h, b*d], [a*w, h/2, b*d], [a*w, -h/2, b*d], [a*w, b*h, d/2], [a*w, b*h, -d/2]][f]; },
    disk:(r, y) => { const a = R()*TAU, q = r*Math.sqrt(R()); return [q*Math.cos(a), y, q*Math.sin(a)]; },
    rim:(r, y0, y1) => { const a = R()*TAU; return [r*Math.cos(a), y0 + (y1 - y0)*R(), r*Math.sin(a)]; },
    hex:(r, y) => { for (;;) { const x = (R()*2 - 1)*r, z = (R()*2 - 1)*r; const ax = Math.abs(x), az = Math.abs(z); if (az <= r*.866 && ax*.866 + az*.5 <= r*.866) return [x, y, z]; } },
    hexSide:(r, h) => { const k = Math.floor(R()*6), a0 = k*TAU/6, a1 = a0 + TAU/6, t = R(); return [r*(Math.cos(a0)*(1 - t) + Math.cos(a1)*t), (R() - .5)*h, r*(Math.sin(a0)*(1 - t) + Math.sin(a1)*t)]; },
    trefoil:() => { const t = R()*TAU, j = () => (R() - .5)*.22; return [(Math.sin(t) + 2*Math.sin(2*t))/2.6 + j()*.4, (Math.cos(t) - 2*Math.cos(2*t))/2.6 + j()*.4, -Math.sin(3*t)/2.6 + j()*.4]; },
    helix:() => { const t = R()*TAU*1.5, s = R() < .5 ? 0 : Math.PI; if (R() < .18) { const q = R(); return [Math.cos(t)*.55*(1 - 2*q), (t/(TAU*1.5) - .5)*2.2, Math.sin(t)*.55*(1 - 2*q)]; } return [Math.cos(t + s)*.55, (t/(TAU*1.5) - .5)*2.2, Math.sin(t + s)*.55]; }
  };
  // shapes: list of [weight, part, sampler]
  const SHAPES = {
    sphere:() => [[1, 0, () => S.sphere(1)]],
    torus:() => [[1, 0, () => S.torus(.85, .3, 1.1, .2)]],
    trefoil:() => [[1, 0, S.trefoil]],
    helix:() => [[1, 0, S.helix]],
    rings:() => [[.55, 0, () => S.torus(1.05, .045, 1.2, .3)], [.45, 1, () => S.torus(.72, .045, .3, -.5)], [.0001, 0, () => S.sphere(.2)]],
    envelope:() => [[.45, 0, () => S.rect(1.8, 1.15)], [.3, 1, () => S.edge(1.8, 1.15, .02)], [.25, 1, () => R() < .5 ? S.seg([-.9, .575, .03], [0, -.1, .03]) : S.seg([.9, .575, .03], [0, -.1, .03])]],
    doc:() => [[.45, 0, () => { const p = S.rect(1.15, 1.5); if (p[0] > .3 && p[1] > .5) p[0] -= .3; return p; }], [.25, 0, () => S.poly([[-.575, .75, 0], [.3, .75, 0], [.575, .5, 0], [.575, -.75, 0], [-.575, -.75, 0], [-.575, .75, 0]], .025)], [.3, 1, () => { const row = Math.floor(R()*6); return [-.38 + R()*.76*(row === 5 ? .5 : 1), .35 - row*.18, .02]; }]],
    box:() => [[.7, 0, () => S.box(1.2, 1.1, 1.2)], [.3, 1, () => S.poly([[-.6, .55, .6], [.6, .55, .6], [.6, .55, -.6], [-.6, .55, -.6], [-.6, .55, .6]], .02)]],
    coins:() => { const L = []; for (let k = 0; k < 4; k++) { const y = -.55 + k*.3; L.push([.14, 0, () => S.disk(.78, y + .1)], [.11, 1, () => S.rim(.78, y - .1, y + .1)]); } return L; },
    coin:() => [[.4, 0, () => S.disk(.95, .12)], [.25, 0, () => S.disk(.95, -.12)], [.35, 1, () => S.rim(.95, -.12, .12)]],
    lock:() => [[.68, 0, () => S.box(1.25, .95, .45)], [.32, 1, () => { const a = R()*Math.PI, b = R()*TAU, r = .07; return [(.42 + r*Math.cos(b))*Math.cos(a), .47 + (.42 + r*Math.cos(b))*Math.sin(a), r*Math.sin(b)]; }]],
    card:() => [[.35, 0, () => S.rect(1.9, 1.2, 0, .02)], [.2, 1, () => S.edge(1.9, 1.2, .02)], [.15, 1, () => S.edge(1.7, 1.0, .02)], [.3, 1, () => S.poly([[-.35, -.02, .04], [-.08, -.3, .04], [.42, .28, .04]], .06)]],
    tick:() => [[.6, 1, () => S.poly([[-.6, .02, 0], [-.15, -.45, 0], [.7, .5, 0]], .16)], [.4, 0, () => S.torus(1.05, .04, 0, 0)]],
    hexagon:() => [[.3, 0, () => S.hex(1, .16)], [.3, 0, () => S.hex(1, -.16)], [.4, 1, () => S.hexSide(1, .32)]],
    column:() => [[.45, 0, () => { const a = R()*TAU, q = 1.35*Math.sqrt(R()); return [q*Math.cos(a), .95, q*Math.sin(a)*.55]; }], [.55, 1, () => S.rim(.13, -1, .95)]],
    layer:() => [[.5, 0, () => { const a = R()*TAU, q = 1.4*Math.sqrt(R()); return [q*Math.cos(a), .55, q*Math.sin(a)*.55]; }], [.5, 1, () => { const k = Math.floor(R()*3); const p = S.sphere(.22); return [p[0] + (k - 1)*.85, p[1] - .45, p[2]]; }]]
  };
  const KIND = {sphere:'Institution', torus:'Process step', trefoil:'Process step', helix:'Process step', rings:'Checks running', envelope:'Message', doc:'Paper document', box:'Goods', coins:'Funds', coin:'ArosCoin · PoT', lock:'Hold', card:'Checks passed', tick:'Result', hexagon:'Asset token', column:'Call to AFC', layer:'AFC · one pass'};
  const WORDS = [
    [/pay|cash|proceed|fund|coupon|redemption|refund|salary|transfer|disburse|settle|credit|liquidity/i, 'coins'],
    [/approv|sign|confirm|evidence|receipt|certif|clear|stamp|attest/i, 'card'],
    [/request|order|mandate|submit|message|notice|declar|appl|claim|invoice|filing|report/i, 'envelope'],
    [/hold|block|freez|reserve|escrow|lock/i, 'lock'],
    [/check|screen|verif|review|assess|inspect|audit|match|reconcil|kyc|aml/i, 'rings'],
    [/token|allocat|issu|mint|record|regist|ledger|bond|custody|ast\b/i, 'hexagon']
  ];
  const ROTATE = ['sphere', 'torus', 'trefoil', 'helix'];
  const lbl = n => (n && n.__label) || '';
  function figureFor(st, idx, side, prev){
    const k = st.kind || 'add', a = st.args || [], acc = ACC[side] || ACC.next;
    const f = {shape:'trefoil', cols:[WHITE, acc], label:'', kind:'', move:false};
    const set = (shape, cols, label, kind) => Object.assign(f, {shape, cols:cols || f.cols, label:label || '', kind:kind || KIND[shape]});
    const evt = (n, extra) => {
      const text = lbl(n) + ' ' + (extra || '');
      const hit = WORDS.find(([re]) => re.test(lbl(n))) || WORDS.find(([re]) => re.test(text));
      let shape = hit ? hit[1] : ROTATE[idx % ROTATE.length];
      if (shape === prev) shape = ROTATE.find(x => x !== prev && x !== ROTATE[(idx + 3) % 4]) || 'torus';
      set(shape, shape === 'coins' ? [GOLD, [166, 122, 18]] : shape === 'rings' ? [VIOLET, BLUE] : shape === 'envelope' ? [PAPER, ENV] : shape === 'lock' ? [[255, 140, 110], acc] : [WHITE, acc], `${n.__sub} · ${lbl(n)}`, lbl(n));
    };
    const isEvt = n => n && /^\d+$/.test(String(n.__sub || ''));
    if (k === 'pulse') {
      const n = a[0];
      if (isEvt(n)) evt(n, typeof a[1] === 'string' ? a[1] : '');
      else set('sphere', [WHITE, acc], lbl(n));
    }
    else if (k === 'hold') { set('lock', [[255, 140, 110], [255, 90, 60]], lbl(a[0])); f.lock = 'close'; }
    else if (k === 'release') { set('lock', [WHITE, acc], lbl(a[0]), 'Hold released'); f.lock = 'open'; }
    else if (k === 'check') set('rings', [VIOLET, BLUE], [].concat(a[0]).map(lbl).filter(Boolean).slice(0, 3).join(' · '));
    else if (k === 'stamp') { if (isEvt(a[0])) evt(a[0], typeof a[2] === 'string' ? a[2] : ''); else set('card', [WHITE, acc], lbl(a[0])); }
    else if (k === 'badge') set('tick', [WHITE, acc], (a[0] || []).map(x => lbl(x[0])).filter(Boolean).slice(0, 3).join(' · '));
    else if (k === 'travel') {
      const g = a[2] || {}, shape = g.__kind === 'doc' ? 'doc' : g.__kind === 'box' ? 'box' : g.__kind === 'coins' ? 'coins' : g.__kind === 'tokens' ? 'hexagon' : g.__kind === 'spark' ? 'sphere' : 'envelope';
      const cols = shape === 'envelope' ? [PAPER, ENV] : shape === 'doc' ? [PAPER, [150, 156, 168]] : shape === 'box' ? [KRAFT, [150, 110, 60]] : shape === 'coins' ? coinCols(g.cur) : [WHITE, acc];
      set(shape, cols, [lbl(a[0]), lbl(a[1])].filter(Boolean).join('  →  '), g.__kind === 'doc' && g.__label ? 'Document · ' + g.__label : undefined);
      if (shape === 'sphere') f.scale = .35;
      f.move = true;
    }
    else if (k === 'coins') { const g = a[0] || {}; set(g.__kind === 'tokens' ? 'hexagon' : 'coins', g.__kind === 'tokens' ? [WHITE, acc] : coinCols(g.cur), [lbl(a[1]), lbl(a[2])].filter(Boolean).join('  →  ')); f.move = true; }
    else if (k === 'api') set('column', [[120, 255, 190], GREEN], lbl(a[0]) + '  →  AFC');
    else if (k === 'onePass') set('layer', [GREEN, WHITE], 'AFC · one pass');
    else if (k === 'combined') set('card', [WHITE, GREEN], a[4] || 'AFC · one pass', 'Combined evidence');
    else if (k === 'pot') set('coin', [GOLD, [166, 122, 18]], 'Proof of Transaction record');
    else {
      // Steps without a kit name (the With AFC "n of 5" steps): the figure follows the step's own caption.
      let cap = ''; try { cap = typeof st.cap === 'function' ? st.cap() : (st.cap || ''); } catch {}
      const head = (String(cap).match(/^(\d+ of \d+ · [^.]+)/) || [])[1] || '';
      const body = String(cap).replace(/^\d+ of \d+ · [^.]+\.\s*/, '');
      const hit = WORDS.find(([re]) => re.test(head)) || WORDS.find(([re]) => re.test(body));
      let shape = hit ? hit[1] : ROTATE[idx % ROTATE.length];
      if (/issu|arosCoin|nodechain|proof/i.test(head + ' ' + body.slice(0, 60))) shape = 'coin';
      if (shape === prev && !hit) shape = ROTATE[(idx + 1) % ROTATE.length];
      set(shape, shape === 'coins' ? [GOLD, [166, 122, 18]] : shape === 'coin' ? [GOLD, [166, 122, 18]] : shape === 'rings' ? [VIOLET, BLUE] : shape === 'envelope' ? [PAPER, ENV] : [WHITE, acc], head, head ? 'With AFC' : 'Process step');
    }
    return f;
  }
  function coinCols(cur){
    const c = (C.coin && (C.coin[cur] || (cur === 'ARO' ? C.coin.ARO : C.coin.other))) || {face:'#D3D7DE', edge:'#8D949F'};
    return [hex(c.face), hex(c.edge)];
  }
  function sample(shape, n){
    const list = SHAPES[shape](), tot = list.reduce((s, x) => s + x[0], 0);
    const pos = new Float32Array(n*3), part = new Uint8Array(n);
    let i = 0;
    list.forEach(([w, pt, fn], li) => {
      const m = li === list.length - 1 ? n - i : Math.round(n*w/tot);
      for (let j = 0; j < m && i < n; j++, i++) { const p = fn(); pos[i*3] = p[0]; pos[i*3 + 1] = p[1]; pos[i*3 + 2] = p[2]; part[i] = pt; }
    });
    for (let a = n - 1; a > 0; a--) { const b = Math.floor(R()*(a + 1)); for (let c = 0; c < 3; c++) { const t = pos[a*3 + c]; pos[a*3 + c] = pos[b*3 + c]; pos[b*3 + c] = t; } const t = part[a]; part[a] = part[b]; part[b] = t; }
    return {pos, part};
  }
  const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2;
  const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;

  class Stage {
    constructor(track, panel, side){
      this.T = track; this.side = side; this.idx = -1; this.fig = null; this.t0 = performance.now(); this.alive = true;
      const host = document.createElement('div'); host.className = 'pstage';
      host.innerHTML = '<canvas aria-hidden="true"></canvas><span class="pstage__kind"></span><span class="pstage__label"></span>';
      const before = panel.querySelector('.rail'); panel.insertBefore(host, before);
      this.host = host; this.cv = host.querySelector('canvas'); this.g = this.cv.getContext('2d');
      this.kindEl = host.querySelector('.pstage__kind'); this.labEl = host.querySelector('.pstage__label');
      this.n = innerWidth < 700 ? 1200 : 2400;
      const n = this.n;
      this.cur = new Float32Array(n*3); this.from = new Float32Array(n*3); this.to = new Float32Array(n*3);
      this.cc = new Float32Array(n*3); this.cf = new Float32Array(n*3); this.ct = new Float32Array(n*3);
      this.part = new Uint8Array(n); this.delay = new Float32Array(n); this.size = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const p = S.sphere(2.6 + R()*1.2); this.cur.set(p, i*3);
        this.cc.set([90, 92, 100], i*3);
        this.delay[i] = R()*.35; this.size[i] = .6 + R()*1.1;
      }
      this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(host); this.resize();
    }
    resize(){
      const d = Math.min(2, devicePixelRatio || 1), w = this.host.clientWidth, h = this.host.clientHeight;
      this.w = w; this.h = h; this.cv.width = Math.max(1, w*d); this.cv.height = Math.max(1, h*d); this.g.setTransform(d, 0, 0, d, 0, 0);
    }
    setFigure(f, stepDur){
      this.fig = f;
      const {pos, part} = sample(f.shape, this.n);
      this.from.set(this.cur); this.cf.set(this.cc); this.to.set(pos); this.part.set(part);
      for (let i = 0; i < this.n; i++) { const c = f.cols[part[i]] || f.cols[0], k = .85 + R()*.15; this.ct[i*3] = c[0]*k; this.ct[i*3 + 1] = c[1]*k; this.ct[i*3 + 2] = c[2]*k; }
      this.mStart = performance.now();
      this.mDur = still ? 120 : Math.max(380, Math.min(900, (stepDur || 900)*.6/(state.speed || 1)));
      this.kindEl.textContent = f.kind || '';
      this.labEl.textContent = f.label || '';
    }
    frame(now){
      if (!this.alive || !this.w) return;
      const T = this.T, steps = T.steps, i = Math.min(T.idx, steps.length - 1), st = steps[i];
      if (i !== this.idx && st) { this.idx = i; this.setFigure(figureFor(st, i, this.side, this.fig && this.fig.shape), st.dur); }
      const p = T.done ? 1 : st ? clamp01(T.t/st.dur) : 0;
      const f = this.fig || {shape:'sphere'};
      const m = clamp01((now - this.mStart)/this.mDur);
      const g = this.g, w = this.w, h = this.h, n = this.n;
      const time = (now - this.t0)/1000;
      const ay = still ? .5 : time*.35 + (f.shape === 'rings' || f.shape === 'layer' ? time*.9 : 0), ax = -.28;
      const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
      const S0 = Math.min(w*.3, h*.34) * (f.scale || 1);
      let dx = 0, dy = 0, pop = 1, lift = 0, grow = 1;
      if (f.move) { const e = ease(p); dx = (-.95 + 1.9*e)*Math.min(1.6, w/S0*.32); dy = -.25*Math.sin(Math.PI*e); }
      if (f.lock === 'close') lift = .38*(1 - ease(clamp01(p*1.4)));
      if (f.lock === 'open') lift = .42*ease(p);
      if (f.shape === 'card' || f.shape === 'tick' || f.shape === 'coin') pop = .82 + .18*ease(clamp01(p*1.6));
      if (f.shape === 'column') grow = .15 + .85*ease(p);
      if (f.shape === 'sphere' && !still) pop = 1 + .045*Math.sin(time*3);
      const ox = w/2, oy = h*.47;
      g.globalCompositeOperation = 'source-over';
      g.clearRect(0, 0, w, h);
      g.globalCompositeOperation = 'lighter';
      for (let k = 0; k < n; k++) {
        const j = k*3;
        const e = ease(clamp01((m - this.delay[k])/(1 - .35)));
        const burst = 1 + .28*Math.sin(Math.PI*e)*(1 - (still ? 1 : 0));
        let tx = this.to[j], ty = this.to[j + 1], tz = this.to[j + 2];
        if (this.part[k] === 1 && lift) ty += lift;
        if (f.shape === 'column' && this.part[k] === 1) ty = -1 + (ty + 1)*grow;
        const x = (this.from[j] + (tx - this.from[j])*e)*burst, y = (this.from[j + 1] + (ty - this.from[j + 1])*e)*burst, z = (this.from[j + 2] + (tz - this.from[j + 2])*e)*burst;
        this.cur[j] = x; this.cur[j + 1] = y; this.cur[j + 2] = z;
        const r = this.cf[j] + (this.ct[j] - this.cf[j])*e, gg = this.cf[j + 1] + (this.ct[j + 1] - this.cf[j + 1])*e, b = this.cf[j + 2] + (this.ct[j + 2] - this.cf[j + 2])*e;
        this.cc[j] = r; this.cc[j + 1] = gg; this.cc[j + 2] = b;
        // rotate (y then x), project
        const X = (x*pop)*cy + (z*pop)*sy, Z0 = -(x*pop)*sy + (z*pop)*cy;
        const Y = (y*pop)*cx - Z0*sx, Z = (y*pop)*sx + Z0*cx;
        const kp = 3.2/(3.2 + Z);
        const px = ox + (X + dx)*S0*kp, py = oy + (Y + dy)*S0*kp*-1 + 0;
        const depth = clamp01((Z + 1.4)/2.8);
        g.globalAlpha = .28 + .62*(1 - depth);
        g.fillStyle = 'rgb(' + (r|0) + ',' + (gg|0) + ',' + (b|0) + ')';
        const s = this.size[k]*kp*1.15;
        g.fillRect(px, py, s, s);
      }
      g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    }
    destroy(){ this.alive = false; try { this.ro.disconnect(); } catch {} this.host.remove(); }
  }

  /* decorative star field behind the page */
  function sky(){
    const c = document.getElementById('sky'); if (!c) return;
    const g = c.getContext('2d'); let w = 0, h = 0;
    const stars = Array.from({length:240}, () => ({x:R(), y:R(), s:R()*1.1 + .3, ph:R()*TAU}));
    let mets = [];
    const size = () => { const d = Math.min(2, devicePixelRatio || 1); w = innerWidth; h = innerHeight; c.width = w*d; c.height = h*d; g.setTransform(d, 0, 0, d, 0, 0); };
    addEventListener('resize', size); size();
    let last = performance.now();
    const draw = now => {
      const dt = Math.min(50, now - last); last = now; const t = now/1000;
      g.clearRect(0, 0, w, h);
      g.fillStyle = '#FFFFFF';
      stars.forEach(s => { g.globalAlpha = still ? .5 : .3 + .35*Math.sin(t*1.3 + s.ph); g.fillRect(s.x*w, s.y*h, s.s, s.s); });
      if (!still && R() < .004) mets.push({x:R()*w, y:R()*h*.4, life:1});
      mets = mets.filter(m => (m.life -= dt*.0011) > 0);
      mets.forEach(m => { m.x -= dt*.45; m.y += dt*.27; const gr = g.createLinearGradient(m.x, m.y, m.x + 130, m.y - 78); gr.addColorStop(0, 'rgba(255,220,200,' + m.life + ')'); gr.addColorStop(1, 'rgba(255,220,200,0)'); g.globalAlpha = 1; g.strokeStyle = gr; g.lineWidth = 1; g.beginPath(); g.moveTo(m.x, m.y); g.lineTo(m.x + 130, m.y - 78); g.stroke(); });
      g.globalAlpha = 1;
      if (!still) requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }
  return {Stage, sky, still};
})();
let pst = null;
