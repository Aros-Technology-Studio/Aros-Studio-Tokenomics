/**
 * PREVIEW FIXTURES — illustrative edge-tracked processes for the UI v2 preview.
 * Not real institutions, not real valuations, never sent to the BFF or Core.
 */

export type ProcessStatus = 'submitted_to_core' | 'awaiting_core' | 'pot_done' | 'documents_pending' | 'rejected';

export type ProcessType = 'primary_tokenization' | 'revaluation' | 'ownership_transfer';

export type PreviewProcess = {
  processId: string;
  status: ProcessStatus;
  processType: ProcessType;
  assetName: string;
  valuation: number;
  currency: string;
  documentPackageHash: string;
  createdAt: string;
  updatedAt: string;
};

export const PREVIEW_INSTITUTION = { id: 'DEMO', displayName: 'Demo Institution' } as const;

export const PREVIEW_PROCESSES: readonly PreviewProcess[] = [
  {
    processId: 'prc_7f3a91c2',
    status: 'pot_done',
    processType: 'primary_tokenization',
    assetName: 'Office building · Lot A',
    valuation: 18_400_000,
    currency: 'EUR',
    documentPackageHash: 'sha256:9c1e4b7a2f05d3e8b61c7a94d02f3b5e8a71c6d9e0f4b2a3c5d7e9f1a2b4c6d8',
    createdAt: '2026-11-18T09:12:00Z',
    updatedAt: '2026-11-21T16:40:00Z',
  },
  {
    processId: 'prc_2b8d44e0',
    status: 'submitted_to_core',
    processType: 'primary_tokenization',
    assetName: 'Trade receivables pool Q4',
    valuation: 4_250_000,
    currency: 'USD',
    documentPackageHash: 'sha256:41ad0f93e2b7c58a16d4e09b3f7a2c81d5e6f0a9b8c7d6e5f4a3b2c1d0e9f8a7',
    createdAt: '2026-11-24T11:03:00Z',
    updatedAt: '2026-11-24T11:05:00Z',
  },
  {
    processId: 'prc_c19e07ab',
    status: 'awaiting_core',
    processType: 'revaluation',
    assetName: 'Logistics warehouse · Hub 3',
    valuation: 9_900_000,
    currency: 'EUR',
    documentPackageHash: 'sha256:e07b5c3a9d1f24e6b8a0c2d4f6e8a1b3c5d7e9f0a2b4c6d8e0f1a3b5c7d9e2f4',
    createdAt: '2026-11-27T08:47:00Z',
    updatedAt: '2026-11-27T08:47:00Z',
  },
  {
    processId: 'prc_5e60d2f9',
    status: 'documents_pending',
    processType: 'ownership_transfer',
    assetName: 'Equipment lease portfolio',
    valuation: 1_380_000,
    currency: 'GBP',
    documentPackageHash: 'sha256:5f2d8a1c7e9b3046d1a8c5e2b9f7d4a0c3e6b8f1d5a2c9e7b4f0a6d3c8e1b5f9',
    createdAt: '2026-11-28T14:20:00Z',
    updatedAt: '2026-11-29T10:02:00Z',
  },
  {
    processId: 'prc_a4471b3d',
    status: 'rejected',
    processType: 'primary_tokenization',
    assetName: 'Duplicate package (idempotency)',
    valuation: 650_000,
    currency: 'USD',
    documentPackageHash: 'sha256:a1b2c3d4e5f60718293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90',
    createdAt: '2026-11-29T17:55:00Z',
    updatedAt: '2026-11-29T17:56:00Z',
  },
];

export const findPreviewProcess = (processId: string) =>
  PREVIEW_PROCESSES.find((process) => process.processId === processId);
