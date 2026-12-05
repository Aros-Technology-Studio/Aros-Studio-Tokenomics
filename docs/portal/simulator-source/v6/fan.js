/* ---------- v6 · presentation layer over the 15 November app (content, steps, texts and timing untouched) ---------- */
/* Topic cards stand on a semicircle. Mouse wheel / trackpad scroll and finger swipes turn the fan; a tap brings a card
   to the front; a tap on the front card opens it. The card markup is the one renderTopics builds. */
let fanPos = 0, fanTarget = 0, fanFilter = null;
const fanCards = () => [...document.querySelectorAll('#cards .card')];
function fanLayout(){
  const cards = fanCards(), n = cards.length, step = innerWidth < 640 ? 9 : 11;
  if (!n) return;
  cards.forEach((c, i) => {
    const d = i - fanPos, ad = Math.abs(d), shown = ad <= 4.5;
    const cl = Math.max(-4.5, Math.min(4.5, d));
    c.style.transform = `rotate(${cl*step}deg) translateY(${Math.min(ad, 4.5)*8}px) scale(${1 - Math.min(ad, 4.5)*.035})`;
    c.style.zIndex = String(1000 - Math.round(ad*10));
    c.style.opacity = shown ? String(Math.max(0, 1 - ad*.14)) : '0';
    c.style.filter = ad > .05 ? `brightness(${1 - Math.min(ad, 4.5)*.13})` : 'none';
    c.style.pointerEvents = shown ? 'auto' : 'none';
    const front = Math.round(fanPos) === i;
    c.classList.toggle('front', front);
    c.tabIndex = front ? 0 : -1;
    if (front) c.removeAttribute('aria-hidden'); else c.setAttribute('aria-hidden', 'true');
  });
  const cnt = $('#arcCount'), k = Math.max(0, Math.min(n - 1, Math.round(fanPos)));
  if (cnt) cnt.textContent = `${String(k + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
}
function fanTo(i){
  const n = fanCards().length; if (!n) return;
  fanTarget = Math.max(0, Math.min(n - 1, Math.round(i)));
  fanPos = fanTarget; fanLayout();
}
{
  const base = renderTopics;
  renderTopics = function(){
    base();
    const cards = fanCards();
    cards.forEach((c, i) => { c.dataset.i = String(i); });
    if (fanFilter !== state.filter) { fanFilter = state.filter; fanPos = fanTarget = 0; }
    if (state.scn) { const k = cards.findIndex(c => c.dataset.key === state.scn.key); if (k >= 0) fanPos = fanTarget = k; }
    fanPos = fanTarget = Math.max(0, Math.min(cards.length - 1, fanTarget));
    fanLayout();
  };
}
{
  const arc = $('#arc');
  let moved = false, x0 = null, y0 = 0, p0 = 0, lastX = 0, lastT = 0, vel = 0, wheelT = 0;
  const unit = () => (innerWidth < 640 ? 150 : 190);   // pixels of finger travel per card
  // a tap on a card that is not in front brings it forward instead of opening it
  $('#cards').addEventListener('click', e => {
    const c = e.target.closest('.card'); if (!c) return;
    if (moved) { e.stopPropagation(); e.preventDefault(); return; }
    if (Number(c.dataset.i) !== Math.round(fanPos)) { e.stopPropagation(); e.preventDefault(); fanTo(Number(c.dataset.i)); }
  }, true);
  arc.addEventListener('pointerdown', e => {
    if (e.button && e.button !== 0) return;
    x0 = e.clientX; y0 = e.clientY; p0 = fanPos; lastX = e.clientX; lastT = performance.now(); vel = 0; moved = false;
  });
  arc.addEventListener('pointermove', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    if (!moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - y0)) { moved = true; arc.classList.add('dragging'); try { arc.setPointerCapture(e.pointerId); } catch {} }
    if (!moved) return;
    const n = fanCards().length, now = performance.now();
    vel = (e.clientX - lastX)/Math.max(1, now - lastT); lastX = e.clientX; lastT = now;
    fanPos = Math.max(-.4, Math.min(n - .6, p0 - dx/unit()));
    fanLayout();
  });
  const end = () => {
    if (x0 === null) return;
    x0 = null; arc.classList.remove('dragging');
    if (moved) { fanTo(fanPos - vel*120/unit()); setTimeout(() => { moved = false; }, 0); }
  };
  arc.addEventListener('pointerup', end);
  arc.addEventListener('pointercancel', end);
  // mouse wheel and trackpad: vertical or horizontal scroll turns the fan
  arc.addEventListener('wheel', e => {
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (!d) return;
    e.preventDefault();
    const n = fanCards().length, px = e.deltaMode === 1 ? d*40 : d;
    fanPos = Math.max(-.4, Math.min(n - .6, fanPos + px/240));
    fanLayout();
    clearTimeout(wheelT); wheelT = setTimeout(() => fanTo(fanPos), 140);
  }, {passive:false});
  document.addEventListener('keydown', e => {
    if (state.screen !== 'topics' || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    if (['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName)) return;
    e.preventDefault(); fanTo(Math.round(fanPos) + (e.key === 'ArrowLeft' ? -1 : 1));
    const f = document.querySelector('#cards .card.front'); if (f && document.activeElement && document.activeElement.classList.contains('card')) f.focus({preventScroll:true});
  });
  addEventListener('resize', fanLayout);
}

/* the play screen: the particle stage stands where the diagram was; the diagram, steps and counters run as before */
{
  const baseBuild = buildTrack, baseStop = stopRun;
  buildTrack = function(){
    baseBuild();
    if (pst) pst.destroy();
    pst = cur ? new P3.Stage(cur, $('#panelHost').querySelector('.panel'), state.side) : null;
  };
  stopRun = function(){ if (pst) { pst.destroy(); pst = null; } baseStop(); };
  const tick = now => { if (pst && cur) pst.frame(now); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
P3.sky();
renderTopics();
