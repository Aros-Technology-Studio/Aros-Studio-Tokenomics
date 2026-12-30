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
