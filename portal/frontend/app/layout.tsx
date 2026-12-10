import type { Metadata } from 'next';
import type { ReactNode } from 'react';
// Fonts are self-hosted (app/fonts) so the production build never fetches from Google.
import localFont from 'next/font/local';
import '../styles/globals.css';
import '../styles/theme.css';
import '../styles/starks.css';
import '../styles/design.css';
import { AppHeader } from '../components/layout/app-header';
import { AppFooter } from '../components/layout/app-footer';
import { Providers } from '../components/providers';
import { getLocale } from '../lib/i18n/server';
import { localizedMetadata } from '../components/ui/localized-metadata';

const sora = localFont({
  src: './fonts/sora-latin.woff2',
  weight: '300 800',
  display: 'swap',
  variable: '--font-sora',
});

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-inter',
});

const georgian = localFont({
  src: './fonts/noto-georgian.woff2',
  weight: '400 600',
  display: 'swap',
  variable: '--font-georgian',
});

const ibmMono = localFont({
  src: [
    { path: './fonts/plexmono-400-latin.woff2', weight: '400', style: 'normal' },
    { path: './fonts/plexmono-500-latin.woff2', weight: '500', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-mono-ibm',
});

const BASE_METADATA: Metadata = {
  title: {
    default: 'Aros Studio Tokenomics (AST) — Institutional Portal',
    template: '%s · AST',
  },
  description:
    'Institutional portal for Aros Studio Tokenomics (AST). Edge admission → Core Orchestrator. No mint on the portal.',
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export function generateMetadata(): Promise<Metadata> {
  return localizedMetadata(BASE_METADATA);
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={`${sora.variable} ${ibmMono.variable} ${inter.variable} ${georgian.variable}`} suppressHydrationWarning>
      <body>
        <Providers locale={locale}>
          <div className="shell">
            <AppHeader />
            <main className="shell-main">{children}</main>
            <AppFooter />
          </div>
        </Providers>
      </body>
    </html>
  );
}
