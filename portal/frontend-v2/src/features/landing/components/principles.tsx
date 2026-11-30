import { ButtonLink, Card } from '@/core/ui';
import { PRINCIPLES } from '../consts/pot-steps';

export const Principles = () => (
  <section className="mx-auto grid max-w-6xl gap-6 px-4 py-20 md:grid-cols-[1.1fr_1fr] md:px-6">
    <div className="flex flex-col gap-5">
      <h2 data-stagger className="text-3xl font-semibold tracking-tight md:text-5xl">
        Lifecycle logic for institutional assets.
      </h2>
      <p data-stagger className="max-w-md text-muted-foreground">
        Sign in as an institution to prepare evidence packages, follow each process to Core, and read your claims.
      </p>
      <div data-stagger>
        <ButtonLink href="/login" size="lg">
          Enter the portal <span aria-hidden="true">→</span>
        </ButtonLink>
      </div>
    </div>
    <div className="flex flex-col gap-3">
      {PRINCIPLES.map((principle) => (
        <Card key={principle.title} data-stagger interactive className="flex flex-col gap-1">
          <h3 className="font-semibold">{principle.title}</h3>
          <p className="text-sm text-muted-foreground">{principle.body}</p>
        </Card>
      ))}
    </div>
  </section>
);
