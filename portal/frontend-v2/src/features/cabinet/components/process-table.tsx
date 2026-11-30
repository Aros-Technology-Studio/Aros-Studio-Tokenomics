'use client';

import Link from 'next/link';
import { useState } from 'react';
import { PREVIEW_PROCESSES, PROCESS_TYPE_LABEL, STATUS_META, type ProcessStatus } from '@/core/fixtures';
import { Badge, Card } from '@/core/ui';
import { cn, formatDateTime, formatValuation } from '@/core/utils';

type StatusFilter = ProcessStatus | 'all';

const FILTERS: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'awaiting_core', label: 'Waiting' },
  { id: 'submitted_to_core', label: 'At Core' },
  { id: 'pot_done', label: 'PoT done' },
  { id: 'rejected', label: 'Rejected' },
];

export const ProcessTable = () => {
  const [filter, setFilter] = useState<StatusFilter>('all');
  const rows = filter === 'all' ? PREVIEW_PROCESSES : PREVIEW_PROCESSES.filter((row) => row.status === filter);

  return (
    <Card data-stagger padding="none" className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/60 p-6">
        <h2 className="text-lg font-semibold">Processes</h2>
        <div role="tablist" aria-label="Filter by status" className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-background/60 p-1 shadow-ring">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={cn(
                'min-h-9 shrink-0 rounded-full px-3 text-xs font-medium transition-[background-color,color] duration-150 ease-out',
                'outline-none focus-visible:ring-2 focus-visible:ring-brand',
                filter === item.id ? 'bg-surface-elevated text-foreground shadow-ring' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <ul className="flex flex-col md:hidden">
        {rows.map((row) => (
          <li key={row.processId} className="border-t border-border/40">
            <Link href={`/tokenization/${row.processId}`} className="flex flex-col gap-2 p-5 outline-none focus-visible:ring-2 focus-visible:ring-brand">
              <span className="flex items-center justify-between gap-3">
                <span className="font-mono text-sm text-brand">{row.processId}</span>
                <Badge tone={STATUS_META[row.status].tone}>{STATUS_META[row.status].label}</Badge>
              </span>
              <span className="text-sm">{row.assetName}</span>
              <span className="flex items-center justify-between gap-3 text-xs text-subtle-foreground">
                <span>{PROCESS_TYPE_LABEL[row.processType]}</span>
                <span className="font-mono text-sm text-foreground tabular-nums">{formatValuation(row.valuation, row.currency)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-3xl text-left text-sm">
          <thead className="text-xs tracking-wider text-subtle-foreground uppercase">
            <tr>
              <th className="px-6 py-3 font-medium">Process</th>
              <th className="px-6 py-3 font-medium">Asset</th>
              <th className="px-6 py-3 text-right font-medium">Valuation</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium">Updated</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.processId} className="border-t border-border/40 transition-colors duration-150 hover:bg-foreground/3">
                <td className="px-6 py-4">
                  <Link
                    href={`/tokenization/${row.processId}`}
                    className="font-mono text-brand underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    {row.processId}
                  </Link>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span>{row.assetName}</span>
                    <span className="text-xs text-subtle-foreground">{PROCESS_TYPE_LABEL[row.processType]}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right font-mono tabular-nums">{formatValuation(row.valuation, row.currency)}</td>
                <td className="px-6 py-4">
                  <Badge tone={STATUS_META[row.status].tone}>{STATUS_META[row.status].label}</Badge>
                </td>
                <td className="px-6 py-4 font-mono text-xs text-muted-foreground tabular-nums">{formatDateTime(row.updatedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length === 0 && <p className="p-6 text-sm text-muted-foreground">No processes with this status.</p>}
    </Card>
  );
};
