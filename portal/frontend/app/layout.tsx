import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Sora, IBM_Plex_Mono, Inter, Noto_Sans_Georgian, Instrument_Sans, DM_Mono, Hanken_Grotesk, Fragment_Mono, Doto } from 'next/font/google';
import '../styles/globals.css';
import '../styles/theme.css';
import '../styles/starks.css';
import '../styles/kerrfield.css';
import '../styles/mh-kit.css';
import '../styles/horizon.css';
import '../styles/sluice.css';
import '../styles/landing.css';
import { AppHeader } from '../components/layout/app-header';
import { AppFooter } from '../components/layout/app-footer';
import { Providers } from '../components/providers';
import { getLook } from '../lib/look';

const sora = Sora({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-sora',
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const georgian = Noto_Sans_Georgian({
  subsets: ['georgian'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-georgian',
});

// Kerrfield template type: Instrument Sans (display/body) and DM Mono (labels).
const instrument = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-instrument',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  display: 'swap',
  variable: '--font-dm-mono',
});

// Sluice template type (second look): Hanken Grotesk, Fragment Mono, Doto pixel labels.
const hanken = Hanken_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600'], display: 'swap', variable: '--font-hanken' });
const fragment = Fragment_Mono({ subsets: ['latin'], weight: ['400'], display: 'swap', variable: '--font-fragment' });
const doto = Doto({ subsets: ['latin'], weight: ['500', '700'], display: 'swap', variable: '--font-doto' });

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-mono-ibm',
});

export const metadata: Metadata = {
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

export default async function RootLayout({ children }: { children: ReactNode }) {
  const look = await getLook();
  return (
    <html lang="en" data-look={look} className={`${sora.variable} ${ibmMono.variable} ${inter.variable} ${georgian.variable} ${instrument.variable} ${dmMono.variable} ${hanken.variable} ${fragment.variable} ${doto.variable}`} suppressHydrationWarning>
      <body>
        <Providers>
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
