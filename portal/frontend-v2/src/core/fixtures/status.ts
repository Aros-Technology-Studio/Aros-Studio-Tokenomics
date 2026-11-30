import type { BadgeTone } from '../ui';
import type { ProcessStatus, ProcessType } from './processes';

type StatusMeta = { label: string; tone: BadgeTone };

export const STATUS_META: Record<ProcessStatus, StatusMeta> = {
  pot_done: { label: 'PoT done', tone: 'ok' },
  submitted_to_core: { label: 'Handed off to Core', tone: 'brand' },
  awaiting_core: { label: 'Waiting for Core', tone: 'warn' },
  documents_pending: { label: 'Documents pending', tone: 'warn' },
  rejected: { label: 'Rejected', tone: 'danger' },
};

export const PROCESS_TYPE_LABEL: Record<ProcessType, string> = {
  primary_tokenization: 'Primary tokenization',
  revaluation: 'Revaluation',
  ownership_transfer: 'Ownership transfer',
};

export type PipelineStepState = 'done' | 'active' | 'pending' | 'failed';

export const PIPELINE_STEPS = [
  { id: 'admitted', title: 'Admitted at edge', detail: 'Valuation and package hash accepted by the BFF' },
  { id: 'core', title: 'Core hand-off', detail: 'Orchestrator received the process' },
  { id: 'pot', title: 'PoT verification', detail: 'Proof of Transaction recorded on NodeChain' },
  { id: 'settle', title: 'Economic settle', detail: 'Mint happens in Core only, after a positive PoT' },
] as const;

const REACHED_STEP: Record<ProcessStatus, number> = {
  documents_pending: 0,
  awaiting_core: 1,
  submitted_to_core: 2,
  pot_done: 3,
  rejected: 0,
};

export const pipelineStateFor = (status: ProcessStatus, index: number): PipelineStepState => {
  const reached = REACHED_STEP[status];
  if (status === 'rejected' && index === 0) return 'failed';
  if (index < reached) return 'done';
  if (index === reached && status !== 'rejected') return 'active';
  return 'pending';
};
