import Link from 'next/link';
import type { ReactNode } from 'react';
import { CabinetNav } from '@/core/layout';
import { ButtonLink } from '@/core/ui';

const CabinetLayout = ({ children }: { children: ReactNode }) => (
  <div className="mx-auto grid min-h-dvh max-w-7xl grid-cols-1 gap-6 px-4 py-6 md:px-6 lg:grid-cols-[14rem_1fr] lg:gap-10">
    <aside className="flex flex-col gap-6 lg:sticky lg:top-6 lg:h-[calc(100dvh-3rem)]">
      <Link href="/" className="flex min-h-11 items-center gap-3" aria-label="Back to landing">
        <img src="/brand/aros-infinity-white.png" alt="" width={48} height={30} className="h-7 w-auto" />
        <span className="text-sm font-semibold">AST Cabinet</span>
      </Link>
      <CabinetNav />
      <div className="mt-auto hidden flex-col gap-3 lg:flex">
        <div className="rounded-2xl bg-surface p-4 text-xs text-muted-foreground shadow-ring">
          <span className="font-mono text-foreground">DEMO</span>
          <br />
          Demo Institution
        </div>
        <ButtonLink href="/login" intent="ghost" size="sm" className="justify-start">
          Log out
        </ButtonLink>
      </div>
    </aside>
    <main className="min-w-0 pb-16">{children}</main>
  </div>
);

export default CabinetLayout;
