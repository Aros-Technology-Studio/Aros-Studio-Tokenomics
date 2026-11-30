import { Card } from '@/core/ui';
import { POT_STEPS } from '../consts/pot-steps';

export const PotGate = () => (
  <section id="pot" className="mx-auto flex max-w-6xl scroll-mt-24 flex-col gap-10 px-4 py-20 md:px-6">
    <div className="flex max-w-2xl flex-col gap-3">
      <span data-stagger className="font-mono text-xs tracking-widest text-brand uppercase">Proof of Transaction</span>
      <h2 data-stagger className="text-3xl font-semibold tracking-tight md:text-5xl">
        One gate. Every token, the same five steps.
      </h2>
    </div>
    <ol className="grid gap-3 md:grid-cols-5">
      {POT_STEPS.map((step) => (
        <li key={step.index} data-stagger>
          <Card interactive className="flex h-full flex-col gap-4">
            <span className="font-mono text-sm text-brand tabular-nums">{step.index}</span>
            <h3 className="text-lg font-semibold">{step.title}</h3>
            <p className="text-sm text-muted-foreground">{step.body}</p>
          </Card>
        </li>
      ))}
    </ol>
  </section>
);
