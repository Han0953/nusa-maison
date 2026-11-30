import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { cookies } from 'next/headers';
import type { ReactNode } from 'react';
import {
  CURRENCY_COOKIE_NAME,
  LOCALE_COOKIE_NAME,
  parseCurrency,
  parseLocale,
} from '@/lib/preferences';
import { AppProviders } from '@/providers/AppProviders';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jakarta',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'NUSA MAISON · Arsitektur Kain Nusantara',
    template: '%s · NUSA MAISON',
  },
  description:
    'Rumah mode tailoring arsitektural kontemporer Nusantara berbasis tenun lurik ATBM, sutra alam Garut, pewarna soga, dan kulit samak nabati.',
  openGraph: {
    title: 'NUSA MAISON · Arsitektur Kain Nusantara',
    description:
      'Koleksi tailoring arsitektural kontemporer dengan tenun lurik ATBM, sutra alam Garut, dan kulit samak nabati.',
    images: [
      {
        url: '/images/hero/hero-aw26-desktop.webp',
        width: 1920,
        height: 1200,
        alt: 'NUSA MAISON Kampanye Arsip AW26',
      },
    ],
  },
};

const ANTI_FOUC_SCRIPT = `(function(){try{var t=localStorage.getItem('nusa-color-scheme');if(t==='light'||t==='dark'){var m=document.querySelector('meta[name="color-scheme"]');if(m){m.setAttribute('content',t);}document.documentElement.setAttribute('data-theme',t);}if(sessionStorage.getItem('nusa_announcement_dismissed')==='1'){document.documentElement.setAttribute('data-announcement-dismissed','1');}var nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];var navType=nav?nav.type:'navigate';var path=location.pathname||'/';var isAdmin=path.indexOf('/admin')===0;var seen=sessionStorage.getItem('nusa_intro_seen')==='1';var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!isAdmin&&navType!=='reload'&&!reduced&&(path==='/'||!seen)){document.documentElement.setAttribute('data-intro','active');sessionStorage.setItem('nusa_intro_seen','1');}else if(!isAdmin&&!seen){sessionStorage.setItem('nusa_intro_seen','1');}}catch(e){}})();`;

export default async function RootLayout({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const initialLocale = parseLocale(cookieStore.get(LOCALE_COOKIE_NAME)?.value);
  const initialCurrency = parseCurrency(cookieStore.get(CURRENCY_COOKIE_NAME)?.value);

  return (
    <html
      lang={initialLocale}
      suppressHydrationWarning
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: ANTI_FOUC_SCRIPT }} />
      </head>
      <body className="min-h-dvh bg-canvas text-ink font-sans antialiased">
        <AppProviders initialLocale={initialLocale} initialCurrency={initialCurrency}>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
