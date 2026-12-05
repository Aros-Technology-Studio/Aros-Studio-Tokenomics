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
