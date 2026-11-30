import type { ReactNode } from 'react';
import { SiteFooter, SiteHeader } from '@/core/layout';

const PublicLayout = ({ children }: { children: ReactNode }) => (
  <>
    <SiteHeader />
    <main>{children}</main>
    <SiteFooter />
  </>
);

export default PublicLayout;
