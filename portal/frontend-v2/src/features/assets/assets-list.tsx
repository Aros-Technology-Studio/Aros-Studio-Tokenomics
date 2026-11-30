import Link from 'next/link';
import { Stagger } from '@/core/motion';
import { PREVIEW_PROCESSES, PROCESS_TYPE_LABEL, STATUS_META } from '@/core/fixtures';
import { Badge, Card, PreviewMarker, SectionHeading } from '@/core/ui';
import { formatValuation, shortHash } from '@/core/utils';

export const AssetsList = () => (
  <Stagger className="flex flex-col gap-8">
    <SectionHeading eyebrow="Assets" title="Claims" actions={<PreviewMarker />}>
      Read-only claim projections of edge-tracked processes. These are not wallet balances.
    </SectionHeading>
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {PREVIEW_PROCESSES.map((claim) => (
        <Link
          key={claim.processId}
          href={`/tokenization/${claim.processId}`}
          data-stagger
          className="rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <Card interactive className="flex h-full flex-col gap-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <span className="font-semibold">{claim.assetName}</span>
                <span className="text-xs text-subtle-foreground">{PROCESS_TYPE_LABEL[claim.processType]}</span>
              </div>
              <Badge tone={STATUS_META[claim.status].tone}>{STATUS_META[claim.status].label}</Badge>
            </div>
            <span className="text-2xl font-semibold tabular-nums">{formatValuation(claim.valuation, claim.currency)}</span>
            <span className="mt-auto font-mono text-xs text-subtle-foreground">{shortHash(claim.documentPackageHash)}</span>
          </Card>
        </Link>
      ))}
    </div>
  </Stagger>
);
