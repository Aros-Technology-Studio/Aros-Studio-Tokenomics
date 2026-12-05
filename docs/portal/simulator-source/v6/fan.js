/* ---------- v6 · presentation layer over the owner's v5 app (content, steps, texts, timing and playback untouched) ---------- */
/* Topic cards stand on a semicircle. Mouse wheel / trackpad scroll and finger swipes turn the fan; a tap brings a card
   to the front; a tap on the front card opens it. The card markup is the one renderTopics builds.
   Motion: one requestAnimationFrame loop eases fanPos toward fanTarget and writes only transform and opacity
   (GPU-composited). No CSS transitions on the cards, no per-frame filters. */
let fanPos = 0, fanTarget = 0, fanFilter = null, fanFront = -1, fanRaf = 0, fanLast = 0, fanHold = false;
const fanCards = () => [...document.querySelectorAll('#cards .card')];
let fanList = [];
function fanLayout(){
  const cards = fanList, n = cards.length, step = innerWidth < 640 ? 9 : 11;
  if (!n) return;
  const lo = Math.floor(fanPos - 5), hi = Math.ceil(fanPos + 5);
  for (let i = 0; i < n; i++) {
    const c = cards[i];
    if (i < lo || i > hi) { if (c._fanShown !== false) { c.style.opacity = '0'; c.style.visibility = 'hidden'; c._fanShown = false; } continue; }
    const d = i - fanPos, ad = Math.min(Math.abs(d), 4.5), cl = Math.max(-4.5, Math.min(4.5, d));
    if (c._fanShown !== true) { c.style.visibility = 'visible'; c._fanShown = true; }
    c.style.transform = `translate3d(0,${(ad*8).toFixed(2)}px,0) rotate(${(cl*step).toFixed(3)}deg) scale(${(1 - ad*.035).toFixed(4)})`;
    c.style.opacity = Math.abs(d) <= 4.5 ? (1 - ad*.14).toFixed(3) : '0';
    c.style.zIndex = String(1000 - Math.round(Math.abs(d)*10));
    if (c._shade) c._shade.style.opacity = (Math.min(ad, 4.5)*.13).toFixed(3);
  }
  const k = Math.max(0, Math.min(n - 1, Math.round(fanPos)));
  if (k !== fanFront) {
    fanFront = k;
    cards.forEach((c, i) => {
      const front = i === k;
      c.classList.toggle('front', front);
      c.tabIndex = front ? 0 : -1;
      if (front) c.removeAttribute('aria-hidden'); else c.setAttribute('aria-hidden', 'true');
    });
    const cnt = $('#arcCount');
    if (cnt) cnt.textContent = `${String(k + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
  }
}
function fanTick(now){
  const dt = Math.min(64, now - (fanLast || now)); fanLast = now;
  if (!fanHold) {
    const diff = fanTarget - fanPos;
    if (Math.abs(diff) < .0015) fanPos = fanTarget;
    else fanPos += diff*(1 - Math.exp(-dt/(reduce ? 16 : 95)));
  }
  fanLayout();
  if (fanHold || fanPos !== fanTarget) fanRaf = requestAnimationFrame(fanTick);
  else { fanRaf = 0; fanLast = 0; }
}
function fanKick(){ if (!fanRaf) { fanLast = 0; fanRaf = requestAnimationFrame(fanTick); } }
function fanClamp(v, soft){ const n = fanList.length; return Math.max(soft ? -.4 : 0, Math.min(n - (soft ? .6 : 1), v)); }
function fanTo(i){
  if (!fanList.length) return;
  fanTarget = fanClamp(Math.round(i), false); fanKick();
}
{
  const base = renderTopics;
  renderTopics = function(){
    base();
    fanList = fanCards(); fanFront = -1;
    fanList.forEach((c, i) => {
      c.dataset.i = String(i);
      if (!c._shade) { const s = document.createElement('span'); s.className = 'card__shade'; s.setAttribute('aria-hidden', 'true'); c.appendChild(s); c._shade = s; }
    });
    if (fanFilter !== state.filter) { fanFilter = state.filter; fanPos = fanTarget = 0; }
    if (state.scn) { const k = fanList.findIndex(c => c.dataset.key === state.scn.key); if (k >= 0) fanPos = fanTarget = k; }
    fanPos = fanTarget = fanClamp(fanTarget, false);
    fanLayout();
  };
}
{
  const arc = $('#arc');
  let moved = false, x0 = null, y0 = 0, p0 = 0, samples = [], wheelT = 0;
  const unit = () => (innerWidth < 640 ? 150 : 190);   // pixels of finger travel per card
  // a tap on a card that is not in front brings it forward instead of opening it
  $('#cards').addEventListener('click', e => {
    const c = e.target.closest('.card'); if (!c) return;
    if (moved) { e.stopPropagation(); e.preventDefault(); return; }
    if (Number(c.dataset.i) !== fanFront) { e.stopPropagation(); e.preventDefault(); fanTo(Number(c.dataset.i)); }
  }, true);
  arc.addEventListener('pointerdown', e => {
    if (e.button && e.button !== 0) return;
    x0 = e.clientX; y0 = e.clientY; p0 = fanPos; samples = [[e.clientX, e.timeStamp]]; moved = false;
  });
  arc.addEventListener('pointermove', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    if (!moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - y0)) {
      moved = true; fanHold = true; p0 = fanPos + (dx > 0 ? 8 : -8)/unit(); arc.classList.add('dragging');
      try { arc.setPointerCapture(e.pointerId); } catch {}
      fanKick();
    }
    if (!moved) return;
    samples.push([e.clientX, e.timeStamp]); if (samples.length > 6) samples.shift();
    fanPos = fanTarget = fanClamp(p0 - dx/unit(), true);
  });
  const end = () => {
    if (x0 === null) return;
    x0 = null; arc.classList.remove('dragging');
    if (moved) {
      const a = samples[0], b = samples[samples.length - 1], vel = b && a && b[1] > a[1] ? (b[0] - a[0])/(b[1] - a[1]) : 0;
      fanHold = false; fanTo(fanPos - vel*160/unit());
      setTimeout(() => { moved = false; }, 0);
    }
  };
  arc.addEventListener('pointerup', end);
  arc.addEventListener('pointercancel', end);
  // mouse wheel and trackpad: vertical or horizontal scroll moves the target; the frame loop eases toward it
  arc.addEventListener('wheel', e => {
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (!d) return;
    // at the first or last card, scrolling further outward scrolls the page instead of trapping it
    const last = fanList.length - 1;
    if ((d < 0 && fanTarget <= 0) || (d > 0 && fanTarget >= last)) return;
    e.preventDefault();
    const px = e.deltaMode === 1 ? d*40 : e.deltaMode === 2 ? d*400 : d;
    // a mouse-wheel notch (large delta) turns exactly one card; trackpad deltas (small, many) turn the fan continuously
    if (Math.abs(px) >= 50) fanTarget = fanClamp(Math.round(fanTarget) + Math.sign(px), false);
    else fanTarget = fanClamp(fanTarget + px/180, true);
    fanKick();
    clearTimeout(wheelT); wheelT = setTimeout(() => fanTo(fanTarget), 120);
  }, {passive:false});
  document.addEventListener('keydown', e => {
    if (state.screen !== 'topics' || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    if (['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName)) return;
    e.preventDefault(); fanTo(Math.round(fanTarget) + (e.key === 'ArrowLeft' ? -1 : 1));
    if (document.activeElement && document.activeElement.classList.contains('card')) requestAnimationFrame(() => { const f = document.querySelector('#cards .card.front'); if (f) f.focus({preventScroll:true}); });
  });
  addEventListener('resize', fanLayout);
}

renderTopics();
