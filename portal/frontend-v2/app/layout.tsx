import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { IBM_Plex_Mono, Sora } from 'next/font/google';
import './globals.css';

const sora = Sora({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-sora', display: 'swap' });
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex-mono', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'AST Portal — UI v2 preview', template: '%s · AST v2 preview' },
  description: 'Preview of the redesigned Aros Studio Tokenomics institutional portal. Edge only; no mint.',
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="en" className={`${sora.variable} ${plexMono.variable} js-motion antialiased`}>
    <body className="nebula min-h-dvh">
      <div className="grain pointer-events-none fixed inset-0" aria-hidden="true" />
      <div className="relative">{children}</div>
    </body>
  </html>
);

export default RootLayout;
