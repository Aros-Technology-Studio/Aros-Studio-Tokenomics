import { ButtonLink } from '@/core/ui';

export const Hero = () => (
  <section className="relative mx-auto flex max-w-6xl flex-col gap-8 px-4 pt-20 pb-24 md:px-6 md:pt-28">
    <span data-stagger className="w-fit rounded-full bg-surface px-3 py-1 font-mono text-xs text-muted-foreground shadow-ring">
      Aros TECHNOlogic · AST + AFC
    </span>
    <h1 data-stagger className="max-w-4xl text-5xl leading-[1.05] font-semibold tracking-tight md:text-7xl">
      Any institutional asset,{' '}
      <span className="bg-linear-to-r from-brand via-brand-2 to-gold bg-clip-text text-transparent">in any jurisdiction.</span>
    </h1>
    <p data-stagger className="max-w-xl text-lg text-muted-foreground">
      AST records already-confirmed institutional value as a living token — and NodeChain remembers every move of it.
    </p>
    <div data-stagger className="flex flex-wrap gap-3">
      <ButtonLink href="/login" size="lg" className="pr-6">
        Enter the portal <span aria-hidden="true">→</span>
      </ButtonLink>
      <ButtonLink href="#pot" size="lg" intent="secondary">
        How the gate works
      </ButtonLink>
    </div>
  </section>
);
