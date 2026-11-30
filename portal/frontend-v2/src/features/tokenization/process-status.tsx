import { Stagger } from '@/core/motion';
import { PROCESS_TYPE_LABEL, STATUS_META, type PreviewProcess } from '@/core/fixtures';
import { Badge, ButtonLink, Card, PreviewMarker, SectionHeading } from '@/core/ui';
import { formatDateTime, formatValuation, shortHash } from '@/core/utils';
import { Pipeline } from './components/pipeline';

type ProcessStatusViewProps = { process: PreviewProcess };

export const ProcessStatusView = ({ process }: ProcessStatusViewProps) => (
  <Stagger className="flex flex-col gap-8">
    <SectionHeading
      eyebrow={`Process · ${process.processId}`}
      title={process.assetName}
      actions={<ButtonLink href="/cabinet" intent="secondary">← Cabinet</ButtonLink>}
    >
      {PROCESS_TYPE_LABEL[process.processType]} · created {formatDateTime(process.createdAt)}
    </SectionHeading>
    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <Card data-stagger padding="lg" className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Pipeline</h2>
          <Badge tone={STATUS_META[process.status].tone}>{STATUS_META[process.status].label}</Badge>
        </div>
        <Pipeline status={process.status} />
      </Card>
      <Card data-stagger padding="lg" className="flex flex-col gap-5">
        <h2 className="text-lg font-semibold">Package</h2>
        <dl className="flex flex-col gap-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Valuation</dt>
            <dd className="font-mono tabular-nums">{formatValuation(process.valuation, process.currency)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Package hash</dt>
            <dd className="font-mono text-brand" title={process.documentPackageHash}>
              {shortHash(process.documentPackageHash)}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Last update</dt>
            <dd className="font-mono tabular-nums">{formatDateTime(process.updatedAt)}</dd>
          </div>
        </dl>
        <p className="rounded-2xl bg-background/50 p-4 text-xs text-muted-foreground shadow-ring">
          Mint is recorded by Core only after a positive PoT verdict. The portal shows status; it never issues.
        </p>
        <PreviewMarker />
      </Card>
    </div>
  </Stagger>
);
