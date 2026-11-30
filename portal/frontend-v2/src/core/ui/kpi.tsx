import type { ReactNode } from 'react';
import { Card } from './card';

type KpiProps = { label: string; value: ReactNode; hint: string };

export const Kpi = ({ label, value, hint }: KpiProps) => (
  <Card data-stagger className="flex flex-col gap-2">
    <span className="text-xs font-medium tracking-wider text-muted-foreground uppercase">{label}</span>
    <span className="text-3xl font-semibold tabular-nums">{value}</span>
    <span className="font-mono text-xs text-subtle-foreground">{hint}</span>
  </Card>
);
