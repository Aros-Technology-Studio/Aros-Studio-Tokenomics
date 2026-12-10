'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { NodeRow, StaleNote, ncGet, usePoll, shortHash, utcString, type ChainNode } from '../../components/nodechain/nc';
import { useI18n } from '../../lib/i18n/context';

type Status = {
  tip?: { height: number; tipHash: string } | null;
  hasGenesis?: boolean;
  chain?: { ok: boolean; height: number; error?: string };
  recordCount?: number;
};

/** NodeChain journal — public, read-only, no sign-in. */
export default function NodechainHome() {
  const router = useRouter();
  const { locale, tx } = useI18n();
  const ka = locale === 'ka';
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
    const when = utcString(locale, new Date());
    setVerify(
      !r.ok
        ? ka
          ? `გადამოწმება ამჟამად მიუწვდომელია (${when}).`
          : `Verification is not available right now (${when}).`
        : r.body.ok
          ? ka
            ? `ჯაჭვი გადამოწმებულია #${r.body.height ?? '?'} კვანძამდე — ${when}${r.body.stale ? ' (ბოლო დადასტურებული შედეგი)' : ''}`
            : `Chain verified up to node #${r.body.height ?? '?'} — ${when}${r.body.stale ? ' (last confirmed result)' : ''}`
          : ka
            ? `გადამოწმებამ პრობლემა აჩვენა: ${r.body.error ?? 'უცნობი'} — ${when}`
            : `Verification reported a problem: ${r.body.error ?? 'unknown'} — ${when}`,
    );
    setBusy(false);
  }

  const s = st.data;
  const nodes = feed.data?.nodes ?? [];
  return (
    <div className="nc-page">
      <section className="nc-hero">
        <p className="nc-eyebrow">{tx('NodeChain · public journal')}</p>
        <h1>{tx('Every significant event, on the record.')}</h1>
        <p className="nc-sub">
          {tx('NodeChain is the sole source of truth for AST. Anyone can read it, at any time — no account needed.')}
        </p>
        <form className="nc-search" onSubmit={search}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={tx('Node number, record id or process id (AST-…)')}
            aria-label={tx('Search the journal')}
            spellCheck={false}
          />
          <button className="primary" type="submit">{tx('Search')}</button>
        </form>
      </section>

      <StaleNote meta={s ?? feed.data} />

      <section className="nc-stats">
        <div><small>{tx('Latest node')}</small><b>{s?.tip ? `#${s.tip.height}` : st.loading ? '…' : '—'}</b></div>
        <div><small>{tx('Tip hash')}</small><b className="mono">{s?.tip ? tx(shortHash(s.tip.tipHash, 14)) : '—'}</b></div>
        <div><small>{tx('Records')}</small><b>{s?.recordCount ?? '—'}</b></div>
        <div>
          <small>{tx('Integrity')}</small>
          <b>{s?.chain ? tx(s.chain.ok ? 'Verified' : 'Problem found') : '—'}</b>
        </div>
      </section>

      <div className="nc-actions">
        <button type="button" className="nc-btn" onClick={() => void runVerify()} disabled={busy}>
          {tx(busy ? 'Verifying…' : 'Verify the chain')}
        </button>
        {verify && <span className="nc-sub" role="status">{verify}</span>}
      </div>

      <section>
        <h2 className="nc-h2">{tx('Latest nodes')} <small>{tx('refreshes every 10 s')}</small></h2>
        {nodes.length === 0 ? (
          <p className="nc-sub">
            {tx(feed.loading ? 'Loading…' : st.status && st.status >= 400 ? 'The journal source is not reachable right now. Please retry shortly.' : 'No nodes yet.')}
          </p>
        ) : (
          <div className="nc-list">{nodes.map((n) => <NodeRow key={n.recordId} n={n} />)}</div>
        )}
      </section>
    </div>
  );
}
