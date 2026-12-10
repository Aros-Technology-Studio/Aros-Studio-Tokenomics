'use client';

import { use } from 'react';
import Link from 'next/link';
import { useI18n } from '../../../../lib/i18n/context';
import { RecordView, StaleNote, safeDecode, usePoll, type JournalRecord } from '../../../../components/nodechain/nc';

export default function NodeByRecord({ params }: { params: Promise<{ recordId: string }> }) {
  const { recordId } = use(params);
  const { tx } = useI18n();
  const { data, status, loading } = usePoll<{ record?: JournalRecord }>(`/records/id/${encodeURIComponent(safeDecode(recordId))}`, 0);
  return (
    <div className="nc-page">
      <Link href="/nodechain" className="nc-back">{tx('← Journal')}</Link>
      <StaleNote meta={data} />
      {data?.record ? (
        <RecordView r={data.record} />
      ) : (
        <p className="nc-sub">{tx(loading ? 'Loading…' : status === 404 ? 'No node with this record id.' : 'This node cannot be shown right now. Please retry shortly.')}</p>
      )}
    </div>
  );
}
