'use client';

import { use } from 'react';
import Link from 'next/link';
import { useI18n } from '../../../../lib/i18n/context';
import { RecordView, StaleNote, usePoll, type JournalRecord } from '../../../../components/nodechain/nc';

export default function NodeByHeight({ params }: { params: Promise<{ height: string }> }) {
  const { height } = use(params);
  const { locale, tx } = useI18n();
  const { data, status, loading } = usePoll<{ record?: JournalRecord }>(`/records/height/${encodeURIComponent(height)}`, 0);
  return (
    <div className="nc-page">
      <Link href="/nodechain" className="nc-back">{tx('← Journal')}</Link>
      <StaleNote meta={data} />
      {data?.record ? (
        <RecordView r={data.record} />
      ) : (
        <p className="nc-sub">{loading || status !== 404 ? tx(loading ? 'Loading…' : 'This node cannot be shown right now. Please retry shortly.') : locale === 'ka' ? `კვანძი #${height} ჯერ არ არსებობს.` : `There is no node #${height} yet.`}</p>
      )}
    </div>
  );
}
