import { Stagger } from '@/core/motion';
import { PREVIEW_INSTITUTION, PREVIEW_PROCESSES } from '@/core/fixtures';
import { ButtonLink, Kpi, PreviewMarker, SectionHeading } from '@/core/ui';
import { formatDateTime } from '@/core/utils';
import { ProcessTable } from './components/process-table';

const countBy = (status: string) => PREVIEW_PROCESSES.filter((row) => row.status === status).length;

const latestUpdate = PREVIEW_PROCESSES.map((row) => row.updatedAt).sort().at(-1) ?? '';

export const Cabinet = () => (
  <Stagger className="flex flex-col gap-8">
    <SectionHeading
      eyebrow={`Cabinet · ${PREVIEW_INSTITUTION.id}`}
      title={PREVIEW_INSTITUTION.displayName}
      actions={<ButtonLink href="/tokenization">New primary package</ButtonLink>}
    >
      Edge-tracked processes for your institution. Core remains the source of truth after hand-off.
    </SectionHeading>
    <div data-stagger className="flex flex-wrap items-center gap-3 rounded-2xl bg-ok/5 px-4 py-3 text-sm text-ok shadow-ring">
      <span className="size-2 rounded-full bg-ok" aria-hidden="true" />
      Core hand-off path is reachable.
      <span className="ml-auto">
        <PreviewMarker />
      </span>
    </div>
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <Kpi label="Total processes" value={PREVIEW_PROCESSES.length} hint="edge-tracked" />
      <Kpi label="At Core" value={countBy('submitted_to_core') + countBy('pot_done')} hint="submitted_to_core" />
      <Kpi label="Awaiting Core" value={countBy('awaiting_core')} hint="queued or Core down" />
      <Kpi label="Last update" value={<span className="text-lg">{formatDateTime(latestUpdate)}</span>} hint="latest process event" />
    </div>
    <ProcessTable />
  </Stagger>
);
