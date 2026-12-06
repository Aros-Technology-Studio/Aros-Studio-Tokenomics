'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { NodeRow, StaleNote, ncGet, usePoll, shortHash, type ChainNode } from '../../components/nodechain/nc';

type Status = {
  tip?: { height: number; tipHash: string } | null;
  hasGenesis?: boolean;
  chain?: { ok: boolean; height: number; error?: string };
  recordCount?: number;
};

/** NodeChain journal — public, read-only, no sign-in. */
export default function NodechainHome() {
  const router = useRouter();
  const st = usePoll<Status>('/status', 10000);
  const feed = usePoll<{ nodes?: ChainNode[] }>('/nodes?limit=40', 10000);
  const [q, setQ] = useState('');
  const [verify, setVerify] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function search(e: FormEvent) {
    e.preventDefault();
    const v = q.trim();
    if (!v) return;
    if (/^\d+$/.test(v)) router.push(`/nodechain/height/${v}`);
    else if (/^AST-/i.test(v)) router.push(`/nodechain/process/${encodeURIComponent(v)}`);
    else router.push(`/nodechain/record/${encodeURIComponent(v)}`);
  }

  async function runVerify() {
    setBusy(true);
    const r = await ncGet<{ ok?: boolean; height?: number; error?: string }>('/verify');
    const when = new Date().toUTCString();
    setVerify(
      !r.ok
        ? `Verification is not available right now (${when}).`
        : r.body.ok
          ? `Chain verified up to node #${r.body.height ?? '?'} — ${when}${r.body.stale ? ' (last confirmed result)' : ''}`
          : `Verification reported a problem: ${r.body.error ?? 'unknown'} — ${when}`,
    );
    setBusy(false);
  }

  const s = st.data;
  const nodes = feed.data?.nodes ?? [];
  return (
    <div className="nc-page">
      <section className="nc-hero">
        <p className="nc-eyebrow">NodeChain · public journal</p>
        <h1>Every significant event, on the record.</h1>
        <p className="nc-sub">
          NodeChain is the sole source of truth for AST. Anyone can read it, at any time — no account needed.
        </p>
        <form className="nc-search" onSubmit={search}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Node number, record id or process id (AST-…)"
            aria-label="Search the journal"
            spellCheck={false}
          />
          <button className="primary" type="submit">Search</button>
        </form>
      </section>

      <StaleNote meta={s ?? feed.data} />

      <section className="nc-stats">
        <div><small>Latest node</small><b>{s?.tip ? `#${s.tip.height}` : st.loading ? '…' : '—'}</b></div>
        <div><small>Tip hash</small><b className="mono">{s?.tip ? shortHash(s.tip.tipHash, 14) : '—'}</b></div>
        <div><small>Records</small><b>{s?.recordCount ?? '—'}</b></div>
        <div>
          <small>Integrity</small>
          <b>{s?.chain ? (s.chain.ok ? 'Verified' : 'Problem found') : '—'}</b>
        </div>
      </section>

      <div className="nc-actions">
        <button type="button" className="nc-btn" onClick={() => void runVerify()} disabled={busy}>
          {busy ? 'Verifying…' : 'Verify the chain'}
        </button>
        {verify && <span className="nc-sub" role="status">{verify}</span>}
      </div>

      <section>
        <h2 className="nc-h2">Latest nodes <small>refreshes every 10 s</small></h2>
        {nodes.length === 0 ? (
          <p className="nc-sub">
            {feed.loading ? 'Loading…' : st.status && st.status >= 400 ? 'The journal source is not reachable right now. Please retry shortly.' : 'No nodes yet.'}
          </p>
        ) : (
          <div className="nc-list">{nodes.map((n) => <NodeRow key={n.recordId} n={n} />)}</div>
        )}
      </section>
    </div>
  );
}
