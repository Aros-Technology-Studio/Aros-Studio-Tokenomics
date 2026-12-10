'use client';

import { use } from 'react';
import Link from 'next/link';
import { useI18n } from '../../../../lib/i18n/context';
import { StaleNote, safeDecode, usePoll, type JournalRecord, type ChainNode, NodeRow } from '../../../../components/nodechain/nc';

export default function NodeProcess({ params }: { params: Promise<{ processId: string }> }) {
  const { processId } = use(params);
  const { locale, tx } = useI18n();
  const id = safeDecode(processId);
  const { data, status, loading } = usePoll<{ records?: JournalRecord[]; count?: number; returned?: number }>(
    `/processes/${encodeURIComponent(id)}?limit=200`,
    0,
  );
  const rows: ChainNode[] = (data?.records ?? []).map((r) => ({
    height: r.height ?? 0,
    envelopeHash: r.envelopeHash ?? '',
    prevHash: r.prevHash ?? '',
    timestamp: r.timestampUtc ?? '',
    type: r.recordType ?? '',
    processId: r.processId ?? null,
    writer: r.writerId ?? '',
    writerRole: r.writerRole ?? '',
    recordId: r.recordId ?? `${r.height}`,
    payload: r.payload,
  }));
  return (
    <div className="nc-page">
      <Link href="/nodechain" className="nc-back">{tx('← Journal')}</Link>
      <p className="nc-eyebrow">{tx('Process timeline')}</p>
      <h1 className="nc-h1 mono">{id}</h1>
      <StaleNote meta={data} />
      {rows.length ? (
        <>
          <p className="nc-sub">
            {(() => {
              const partial = data && data.count && data.returned && data.count > data.returned;
              const n = data?.count ?? rows.length;
              return locale === 'ka'
                ? `${n} კვანძი${partial ? ` (ნაჩვენებია ბოლო ${data?.returned})` : ''}, ძველიდან ახალისკენ.`
                : `${n} nodes${partial ? ` (showing the latest ${data?.returned})` : ''}, oldest first.`;
            })()}
          </p>
          <div className="nc-list">{rows.map((n) => <NodeRow key={n.recordId} n={n} />)}</div>
        </>
      ) : (
        <p className="nc-sub">{tx(loading ? 'Loading…' : status === 404 ? 'No nodes recorded for this process id.' : 'This process cannot be shown right now. Please retry shortly.')}</p>
      )}
    </div>
  );
}
