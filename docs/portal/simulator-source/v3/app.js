/* ---------- v3 · particle edition: tag each step with the kit call that made it (engine untouched) ---------- */
/* Spec: docs/portal/SIMULATOR-PARTICLE-EDITION.md. Steps, timings, captions and metrics come from the engine as they are. */
{
  const k0 = kit;
  kit = function(T){
    const K = k0(T);
    Object.keys(K).forEach(name => {
      const fn = K[name];
      if (typeof fn !== 'function') return;
      K[name] = function(...a){
        const n0 = T.steps.length, r = fn.apply(this, a);
        for (let i = n0; i < T.steps.length; i++) if (!T.steps[i].kind) { T.steps[i].kind = name; T.steps[i].args = a; }
        return r;
      };
    });
    return K;
  };
  const tag = (orig, kind, f) => function(...a){ const g = orig.apply(this, a); try { g.__kind = kind; if (f) f(g, a); } catch {} return g; };
  makeNode = tag(makeNode, 'node', (g, a) => { g.__label = a[1] && a[1].label; g.__sub = a[1] && a[1].sub; });
  makeEnvelope = tag(makeEnvelope, 'envelope');
  makeDoc = tag(makeDoc, 'doc', (g, a) => { g.__label = a[1]; });
  makeBox = tag(makeBox, 'box');
  makeCoins = tag(makeCoins, 'coins');
  makeTokens = tag(makeTokens, 'tokens');
  makeSpark = tag(makeSpark, 'spark');
}

/* ---------- app: one frame, one screen at a time (topics → details → route → play → result) ---------- */
const state = {scn:null, screen:'topics', side:null, playing:false, speed:1, vals:{}, sig:{}, results:{}, filter:'all'};
let cur = null;   // the single running Track
const SCREENS = ['topics','intro','route','play'];
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* Why it went that way: shown in the result window. A scenario may set its own `why` on the route definition. */
const WHY = {
  payment:{
    today:'Funds travel hop by hop. Each intermediary holds them, screens the payment again and adds a fee, and the sender learns the outcome only when an acknowledgement travels all the way back.',
    next:'The sender’s bank clears its own compliance checks first. Then AFC runs one pass: every institution confirms its own account and liquidity at the same time. Money still moves on the institutions’ own books; AFC never holds it.'},
  lc:{
    today:'The guarantee is real, but the proof is paper. Documents are couriered and examined twice, so the importer’s funds stay blocked for as long as the paper takes.',
    next:'The LC terms become one machine-readable contract. When the carrier’s evidence arrives, both banks check it against the terms in one place. Banks keep their roles and their checks; AFC holds no funds and takes no credit risk.'},
  payroll:{
    today:'A batch is checked only when it reaches each beneficiary bank, after the money has left. A closed account turns into a return days later.',
    next:'Each beneficiary bank confirms its own account before anything moves, so a bad account is caught up front and the employer sees it at once. Banks still credit their customers on their own books.'}
};
const WHY_GENERIC = {
  today:'Each institution works from its own records and passes the case on by paper or message. Every hand-off adds a wait, a repeated check and a chance of error.',
  next:'The same institutions are connected through the AFC protocol layer. Each checks its own data once, at the same time, and the evidence is recorded. Authority and funds stay with the institutions; AFC coordinates the process and decides nothing.'
};
const whyOf = (s, side) => (s[side] && s[side].why) || (WHY[s.key] && WHY[s.key][side]) || WHY_GENERIC[side];

/* Currency options (every ISO 4217 code the browser knows), built once. */
let CUR_OPTS = null;
function currencyOptions(){
  if (CUR_OPTS) return CUR_OPTS;
  let codes = [];
  try { codes = Intl.supportedValuesOf('currency'); } catch { codes = Object.keys(RATES); }
  let names; try { names = new Intl.DisplayNames(['en'],{type:'currency'}); } catch { names = null; }
  const first = ['USD','EUR','GBP','CHF','JPY','CNY','AED','GEL'];
  const rest = codes.filter(c => !first.includes(c)).sort();
  const opt = c => `<option value="${c}">${c} — ${(names ? names.of(c) : c).replace(/</g,'&lt;')}</option>`;
  CUR_OPTS = `<optgroup label="Common">${first.map(opt).join('')}</optgroup><optgroup label="All currencies">${rest.map(opt).join('')}</optgroup>`;
  return CUR_OPTS;
}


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
    else set(ROTATE[idx % ROTATE.length], [WHITE, acc], '', 'Process step');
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

/* ----- screens ----- */
function go(name){
  state.screen = name;
  SCREENS.forEach(n => { $('#scr-' + n).hidden = n !== name; });
  const el = $('#scr-' + name);
  el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter');
  $('#homeBtn').hidden = name === 'topics';
  closeResult(); $('#legendPop').hidden = true; $('#legendBtn').setAttribute('aria-expanded', 'false');
  renderCrumb();
  const f = el.querySelector('[data-focus]'); if (f) { try { f.focus({preventScroll:true}); } catch {} }
  if (el.scrollTop) el.scrollTop = 0;
}
function renderCrumb(){
  const host = $('#crumb'); host.replaceChildren();
  const s = state.scn, add = (t, on) => { const sp = document.createElement('span'); sp.textContent = t; if (on) sp.className = 'on'; host.appendChild(sp); };
  if (!s || state.screen === 'topics') { add('Choose a topic', true); return; }
  add(s.name, state.screen === 'intro');
  if (state.screen === 'route') add('Choose what to watch', true);
  if (state.screen === 'play') add(s[state.side].tag, true);
}

/* ----- screen 1 · topic cards ----- */
const MOTIF = {
  Government:'<svg class="card__motif" width="40" height="22" viewBox="0 0 40 22" aria-hidden="true"><path d="M3,8 L20,1.5 L37,8 Z M6,10 V19 M14,10 V19 M26,10 V19 M34,10 V19 M2,20.5 H38" fill="none" stroke="#9AA1AC" stroke-width="1.3"/></svg>',
  _:'<svg class="card__motif" width="40" height="22" viewBox="0 0 40 22" aria-hidden="true"><path d="M10,11 H30" stroke="#C3C8D0" stroke-width="1.3"/><g fill="none" stroke="#9AA1AC" stroke-width="1.4"><circle cx="8" cy="11" r="6"/><circle cx="32" cy="11" r="6"/></g></svg>'
};
const GROUP_TINT = {Commercial:'#3DDC97', Government:'#E1B23A', 'Capital markets':'#9B77F0', Treasury:'#4F8BF5'};
let arcList = [], arcIdx = 0;
function renderTopics(){
  const vis = SCENARIOS.filter(s => !s.hidden);
  const groups = [...new Set(vis.map(s => s.group || 'Scenarios'))];
  const count = g => vis.filter(s => (s.group || 'Scenarios') === g).length;
  const chips = $('#chips'); chips.replaceChildren();
  [['all', 'All', vis.length], ...groups.map(g => [g, g, count(g)])].forEach(([id, label, n]) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.setAttribute('aria-pressed', String(state.filter === id));
    b.append(label + ' ');
    const c = document.createElement('span'); c.textContent = String(n); b.appendChild(c);
    b.addEventListener('click', () => { if (state.filter !== id) arcIdx = 0; state.filter = id; renderTopics(); });
    chips.appendChild(b);
  });
  const host = $('#cards'); host.replaceChildren();
  arcList = vis.filter(s => state.filter === 'all' || (s.group || 'Scenarios') === state.filter);
  if (state.scn) { const k = arcList.findIndex(x => x.key === state.scn.key); if (k >= 0) arcIdx = k; }
  arcIdx = Math.max(0, Math.min(arcIdx, arcList.length - 1));
  arcList.forEach((s, i) => {
    const g = s.group || 'Scenarios';
    const b = document.createElement('button'); b.type = 'button'; b.className = 'card'; b.dataset.key = s.key; b.dataset.i = String(i);
    b.style.setProperty('--dot', GROUP_TINT[g] || '#3DDC97');
    b.style.setProperty('--glow', (GROUP_TINT[g] || '#3DDC97') + '40');
    b.innerHTML = `<span class="card__top"><span class="card__no"></span><span class="card__tr"></span></span>
      <span class="card__body"><span class="card__nm"></span><span class="card__sb"></span></span>
      <span class="card__foot"><span class="card__grp"></span><span class="card__open">Open →</span></span>`;
    b.querySelector('.card__no').textContent = s.no; b.querySelector('.card__nm').textContent = s.name; b.querySelector('.card__sb').textContent = s.sub;
    b.querySelector('.card__grp').textContent = g;
    const r = state.results[s.key] || {}, tr = b.querySelector('.card__tr');
    if (r.today || r.next) {
      tr.className = 'card__tr card__done';
      if (r.today) { const it = document.createElement('i'); it.className = 't'; it.textContent = '✓'; it.title = 'Watched: Today'; tr.appendChild(it); }
      if (r.next) { const it = document.createElement('i'); it.className = 'n'; it.textContent = '✓'; it.title = 'Watched: ' + s.next.tag; tr.appendChild(it); }
    } else tr.innerHTML = MOTIF[g] || MOTIF._;
    b.addEventListener('click', () => { if (arcMoved) return; if (i === arcIdx) openIntro(s, true); else { arcIdx = i; layoutArc(); } });
    host.appendChild(b);
  });
  layoutArc();
}
function layoutArc(){
  const cards = [...document.querySelectorAll('#cards .card')], step = innerWidth < 640 ? 9 : 11;
  cards.forEach((c, i) => {
    const d = i - arcIdx, ad = Math.abs(d), shown = ad <= 4;
    const ang = Math.max(-4, Math.min(4, d))*step;
    c.style.transform = `rotate(${ang}deg) translateY(${Math.min(ad, 4)*8}px) scale(${1 - Math.min(ad, 4)*.035})`;
    c.style.zIndex = String(100 - ad);
    c.style.opacity = shown ? String(1 - ad*.14) : '0';
    c.style.filter = ad ? `brightness(${1 - Math.min(ad, 4)*.13})` : 'none';
    c.style.pointerEvents = shown ? 'auto' : 'none';
    c.classList.toggle('front', d === 0);
    c.tabIndex = d === 0 ? 0 : -1;
    if (d === 0) { c.removeAttribute('aria-hidden'); c.setAttribute('aria-label', `${c.querySelector('.card__nm').textContent}. Open topic`); }
    else c.setAttribute('aria-hidden', 'true');
  });
  const cnt = $('#arcCount'); if (cnt) cnt.textContent = arcList.length ? `${String(arcIdx + 1).padStart(2, '0')} / ${String(arcList.length).padStart(2, '0')}` : '';
}
function arcGo(dir){ if (!arcList.length) return; arcIdx = (arcIdx + dir + arcList.length) % arcList.length; layoutArc(); }
let arcMoved = false;
function showTopics(){
  stopRun(); state.scn = null;
  try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  $('#note').innerHTML = GENERIC_NOTE;
  renderTopics(); go('topics');
}

/* ----- screen 2 · topic + the viewer's own data ----- */
function renderSetup(){
  const s = state.scn, vals = state.vals[s.key] || {};
  const f = $('#setupForm'); f.replaceChildren();
  (s.inputs || []).forEach(inp => {
    const lab = document.createElement('label'); lab.className = 'field';
    const sp = document.createElement('span'); sp.textContent = inp.label; lab.appendChild(sp);
    let el;
    if (inp.type === 'currency') { el = document.createElement('select'); el.innerHTML = currencyOptions(); }
    else if (inp.type === 'select') { el = document.createElement('select'); inp.options.forEach(o => { const op = document.createElement('option'); op.value = o; op.textContent = o; el.appendChild(op); }); }
    else {
      el = document.createElement('input');
      if (inp.type === 'amount' || inp.type === 'number') { el.type = 'number'; el.min = inp.min ?? 1; if (inp.max) el.max = inp.max; el.step = inp.step ?? (inp.type === 'amount' ? 1000 : 1); }
      else { el.type = 'text'; el.maxLength = inp.maxLength || 26; el.spellcheck = false; }
    }
    el.id = 'in-' + inp.id; el.name = inp.id; el.value = vals[inp.id] ?? inp.def;
    lab.appendChild(el);
    if (inp.hint) { const h = document.createElement('small'); h.textContent = inp.hint; lab.appendChild(h); }
    f.appendChild(lab);
  });
}
function readSetup(){
  const s = state.scn, v = {};
  (s.inputs || []).forEach(inp => {
    const el = $('#in-' + inp.id); let x = el ? el.value : inp.def;
    if (inp.type === 'amount' || inp.type === 'number') { x = Number(x); if (!isFinite(x) || x < (inp.min ?? 1)) x = inp.def; if (inp.max) x = Math.min(inp.max, x); }
    else if (inp.type === 'text') { x = String(x || '').replace(/\s+/g, ' ').trim().slice(0, inp.maxLength || 26) || inp.def; }
    v[inp.id] = x;
  });
  state.vals[s.key] = v;
  // new details → earlier results no longer describe this run
  const sig = JSON.stringify(v);
  if (state.sig[s.key] !== sig) { delete state.results[s.key]; state.sig[s.key] = sig; }
  return v;
}
function cfg(){
  const v = state.vals[state.scn.key] || {};
  const from = v.from || 'USD';
  return {from, to: v.to || from, amount: Number(v.amount) || 1000000, v};
}
function openIntro(s, fromClick){
  stopRun(); state.scn = s;
  if (fromClick) { try { history.replaceState(null, '', '#' + s.key); } catch {} }
  $('#introNo').textContent = `${s.group || 'Topic'} · ${s.no}`;
  $('#introName').textContent = s.name;
  $('#introLede').textContent = s.lede;
  $('#introToday').textContent = s.today.title;
  $('#introNextTag').textContent = s.next.tag; $('#introNext').textContent = s.next.title;
  $('#note').innerHTML = s.note;
  renderSetup(); go('intro');
}

/* ----- screen 3 · Today or With AFC ----- */
function openRoute(){
  const s = state.scn; const v = readSetup();
  $('#rtTodayTitle').textContent = s.today.title;
  $('#rtNextTag').textContent = s.next.tag; $('#rtNextTitle').textContent = s.next.title;
  const r = state.results[s.key] || {};
  document.querySelectorAll('.route').forEach(b => b.classList.toggle('played', !!r[b.dataset.side]));
  const rd = $('#routeData'); rd.replaceChildren();
  rd.hidden = !(s.inputs || []).length;
  if (!rd.hidden) rd.append('Your details: ');
  (s.inputs || []).filter(i => i.type !== 'currency' || i.id === 'from').slice(0, 4).forEach((inp, n) => {
    if (n) rd.append(' · ');
    const b = document.createElement('b'); b.textContent = inp.type === 'amount' ? money(v[inp.id], v.from || 'USD') : String(v[inp.id]); rd.appendChild(b);
  });
  go('route');
}

/* ----- screen 4 · play one route ----- */
function buildTrack(){
  const host = $('#panelHost'); host.replaceChildren();
  const s = state.scn;
  cur = new Track(state.side, s[state.side], host, cfg());
  if (pst) pst.destroy();
  pst = new P3.Stage(cur, host.querySelector('.panel'), state.side);
  cur.stored = false;
  $('#continueBtn').hidden = true; $('#continueBtn').textContent = 'Continue →';
  updatePlay();
}
function startPlay(side){
  readSetup();
  state.side = side; go('play');
  buildTrack(); state.playing = true; updatePlay();
}
function stopRun(){
  cur = null; state.playing = false; if (pst) { pst.destroy(); pst = null; } $('#panelHost').replaceChildren(); $('#continueBtn').hidden = true;
}
function updatePlay(){
  if (!cur) return;
  $('#playBtn').textContent = cur.done ? 'Replay' : (state.playing ? 'Pause' : 'Play');
}
function onDone(){
  cur.stored = true; state.playing = false;
  const s = state.scn, def = s[state.side];
  (state.results[s.key] = state.results[s.key] || {})[state.side] = {rows: cur.summary(), done: cur.doneText, tag: def.tag, title: def.title};
  $('#continueBtn').hidden = false; $('#continueBtn').focus({preventScroll:true});
  updatePlay();
}

/* ----- the translucent result window ----- */
function closeResult(){
  const ov = $('#overlay'); if (ov.hidden) return;
  ov.hidden = true;
  if (cur && cur.done) { $('#continueBtn').textContent = 'Show result →'; }
}
function showResult(){
  const s = state.scn, side = state.side, r = state.results[s.key] || {}, mine = r[side];
  if (!mine) return;
  const both = !!(r.today && r.next);
  const labels = [...new Set([].concat(...['today','next'].filter(k => r[k]).map(k => r[k].rows.map(x => x[0]))))];
  const val = (k, l) => ((r[k].rows.find(x => x[0] === l)) || [, '—'])[1];
  let head, body;
  if (both) {
    head = `<th>Measure</th><th>${esc(r.today.tag)}</th><th>${esc(r.next.tag)}</th>`;
    body = labels.map(l => `<tr><td>${esc(l)}</td><td class="t">${esc(val('today', l))}</td><td class="n">${esc(val('next', l))}</td></tr>`).join('');
  } else {
    head = `<th>Measure</th><th>${esc(mine.tag)}</th>`;
    body = labels.map(l => `<tr><td>${esc(l)}</td><td class="${side === 'today' ? 't' : 'n'}">${esc(val(side, l))}</td></tr>`).join('');
  }
  const prim = side === 'today' ? {id:'ovNext', t:`Next: ${s.next.tag} →`, go:() => startPlay('next')}
    : !r.today ? {id:'ovNext', t:'Next: how it runs today →', go:() => startPlay('today')}
    : {id:'ovTopics', t:'Choose another topic →', go:showTopics};
  const ov = $('#overlay');
  ov.innerHTML = `<div class="ov__card">
    <button type="button" class="ov__close" id="ovClose" aria-label="Close and look at the animation">×</button>
    <div class="ov__eyebrow"><span class="tag ${side}">${esc(mine.tag)}</span><span>${esc(s.name)} · result</span></div>
    <h3 id="ovTitle">${esc(mine.title)}</h3>
    <div class="ov__cols"><div><h4>What happened</h4><p>${esc(mine.done)}</p></div><div><h4>Why</h4><p>${esc(whyOf(s, side))}</p></div></div>
    <div><h4>${both ? 'Results, side by side' : 'Results'}</h4><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>
    <div class="ov__actions">
      <button type="button" class="btn" id="ovReplay">Replay</button>
      ${side === 'today' || !r.today ? '<button type="button" class="btn" id="ovTopics2">Choose another topic</button>' : ''}
      <button type="button" class="btn primary" id="${prim.id}">${esc(prim.t)}</button>
    </div></div>`;
  ov.hidden = false;
  $('#ovClose').addEventListener('click', closeResult);
  $('#ovReplay').addEventListener('click', () => { closeResult(); buildTrack(); state.playing = true; updatePlay(); });
  const t2 = $('#ovTopics2'); if (t2) t2.addEventListener('click', showTopics);
  $('#' + prim.id).addEventListener('click', prim.go);
  $('#' + prim.id).focus({preventScroll:true});
}

/* ----- loop ----- */
let last = performance.now();
function loop(now){
  const dt = Math.min(64, now - last) * state.speed; last = now;
  if (cur) {
    if (state.playing && !cur.paused) cur.advance(dt);
    cur.tick(now);
    if (cur.paused) { cur.paused = false; state.playing = false; updatePlay(); }
    if (cur.done && !cur.stored) onDone();
  }
  if (pst && cur) pst.frame(now);
  requestAnimationFrame(loop);
}
const GENERIC_NOTE = 'Illustrative model. Timings, fees and FX rates are examples, not quotes, service levels or performance claims. AFC is a logical process layer: it holds no funds, issues no money and is not a party to settlement; licensed institutions keep their roles, checks and decisions. NodeChain belongs to AST.';

/* ----- wiring ----- */
$('#homeBtn').addEventListener('click', showTopics);
$('#introBack').addEventListener('click', showTopics);
$('#introNextBtn').addEventListener('click', openRoute);
$('#setupForm').addEventListener('submit', e => { e.preventDefault(); openRoute(); });
$('#routeBack').addEventListener('click', () => go('intro'));
document.querySelectorAll('.route').forEach(b => b.addEventListener('click', () => startPlay(b.dataset.side)));
$('#speed').addEventListener('change', e => { state.speed = Number(e.target.value); });
$('#playBtn').addEventListener('click', () => {
  if (!cur) return;
  if (cur.done) { closeResult(); buildTrack(); state.playing = true; updatePlay(); return; }
  state.playing = !state.playing; cur.paused = false; updatePlay();
});
$('#stepBtn').addEventListener('click', () => {
  if (!cur) return;
  if (cur.done) { closeResult(); buildTrack(); }
  cur.paused = false; cur.stopAfterStep = !cur.done; state.playing = true; updatePlay();
});
$('#restartBtn').addEventListener('click', () => { if (!cur) return; closeResult(); buildTrack(); state.playing = true; updatePlay(); });
$('#continueBtn').addEventListener('click', showResult);
$('#legendBtn').addEventListener('click', () => {
  const p = $('#legendPop'); p.hidden = !p.hidden; $('#legendBtn').setAttribute('aria-expanded', String(!p.hidden));
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeResult(); $('#legendPop').hidden = true; $('#legendBtn').setAttribute('aria-expanded', 'false'); return; }
  if (state.screen === 'topics' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName)) { e.preventDefault(); arcGo(e.key === 'ArrowLeft' ? -1 : 1); const f = document.querySelector('#cards .card.front'); if (f && document.activeElement && document.activeElement.classList.contains('card')) f.focus({preventScroll:true}); return; }
  if (e.code === 'Space' && state.screen === 'play' && cur && !['INPUT','SELECT','BUTTON','TEXTAREA'].includes(document.activeElement.tagName)) { e.preventDefault(); $('#playBtn').click(); }
});

$('#arcPrev').addEventListener('click', () => arcGo(-1));
$('#arcNext').addEventListener('click', () => arcGo(1));
{
  const st = $('#arc'); let x0 = null, y0 = 0;
  st.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; arcMoved = false; });
  st.addEventListener('pointermove', e => { if (x0 !== null && Math.abs(e.clientX - x0) > 12 && Math.abs(e.clientX - x0) > Math.abs(e.clientY - y0)) arcMoved = true; });
  st.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (arcMoved && Math.abs(dx) > 40) arcGo(dx < 0 ? 1 : -1); setTimeout(() => { arcMoved = false; }, 0); });
  st.addEventListener('pointercancel', () => { x0 = null; arcMoved = false; });
  addEventListener('resize', layoutArc);
}
P3.sky();

renderTopics();
$('#note').innerHTML = GENERIC_NOTE;
renderCrumb();
const fromHash = SCENARIOS.find(s => !s.hidden && s.key === location.hash.slice(1));
if (fromHash) openIntro(fromHash, false);
requestAnimationFrame(loop);

// Embedded: tell the portal page how tall the content is, so its window fits without a second scrollbar.
if (document.documentElement.classList.contains('embed') && window.parent !== window) {
  const post = () => window.parent.postMessage({type:'aros-sim-height', h:Math.ceil(document.documentElement.scrollHeight)}, location.origin);
  try { new ResizeObserver(post).observe(document.body); } catch {}
  window.addEventListener('load', post); post();
}
