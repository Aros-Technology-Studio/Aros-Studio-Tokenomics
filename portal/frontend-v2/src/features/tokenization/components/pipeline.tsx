import { PIPELINE_STEPS, pipelineStateFor, type PipelineStepState, type ProcessStatus } from '@/core/fixtures';
import { cn } from '@/core/utils';

const MARKER: Record<PipelineStepState, string> = {
  done: 'bg-ok text-on-brand',
  active: 'bg-brand text-on-brand shadow-brand',
  pending: 'bg-foreground/10 text-subtle-foreground',
  failed: 'bg-danger text-on-brand',
};

const GLYPH: Record<PipelineStepState, string> = { done: '✓', active: '●', pending: '', failed: '✕' };

type PipelineProps = { status: ProcessStatus };

export const Pipeline = ({ status }: PipelineProps) => (
  <ol className="flex flex-col">
    {PIPELINE_STEPS.map((step, index) => {
      const state = pipelineStateFor(status, index);
      const isLast = index === PIPELINE_STEPS.length - 1;
      return (
        <li key={step.id} data-stagger className="grid grid-cols-[2rem_1fr] gap-4">
          <div className="flex flex-col items-center">
            <span className={cn('flex size-8 items-center justify-center rounded-full text-xs font-semibold', MARKER[state])}>
              {GLYPH[state] || index + 1}
            </span>
            {!isLast && <span className={cn('w-px flex-1', state === 'done' ? 'bg-ok/60' : 'bg-border')} />}
          </div>
          <div className={cn('flex flex-col gap-1', !isLast && 'pb-8')}>
            <span className={cn('font-medium', state === 'pending' && 'text-muted-foreground')}>{step.title}</span>
            <span className="text-sm text-subtle-foreground">{step.detail}</span>
          </div>
        </li>
      );
    })}
  </ol>
);
