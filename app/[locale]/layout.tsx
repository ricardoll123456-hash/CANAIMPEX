import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { preload } from 'react-dom';
import '@/styles/fonts.css';
import '@/styles/global.css';
import { Header, Logo } from '@/components/Header';
import { ConsentBanner, ManageConsent } from '@/components/Consent';
import { ExamplesNote } from '@/components/ExamplesNote';
import { Measurement } from '@/components/Measurement';
import { structuredData } from '@/lib/structured-data';
import { copy, href, portalUrl, siteUrl, type Locale } from '@/lib/content';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const name = copy[(await params).locale === 'en' ? 'en' : 'fr'].name;
  const google = (process.env.NEXT_PUBLIC_GSC_VERIFICATION || '').trim();
  return {
    ...metadata,
    title: { default: name, template: '%s | ' + name },
    applicationName: name,
    verification: google ? { google } : undefined,
  };
}

const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [
      { url: '/brand/favicon.svg', type: 'image/svg+xml' },
      { url: '/brand/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/brand/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#07162D',
  colorScheme: 'light dark',
};

export function generateStaticParams() {
  return [{ locale: 'fr' }, { locale: 'en' }];
}

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== 'fr' && locale !== 'en') notFound();
  const t = copy[locale as Locale];
  for (const font of ['manrope-latin-wght-normal', 'instrument-serif-latin-400-italic']) {
    preload('/fonts/' + font + '.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  }
  return (
    <html lang={locale === 'fr' ? 'fr-CA' : 'en-CA'}>
      <body>
        <a className="skip" href="#main">
          {t.skip}
        </a>
        <Header locale={locale} />
        <noscript>
          <style>
            {'main form{display:none} .toggle{display:none!important} #nav{display:flex!important;flex-wrap:wrap;position:static}'}
          </style>
        </noscript>
        {children}
        <footer className="site-footer">
          <div className="wrap foot">
            <Logo locale={locale} />
            <p className="foot-line">
              © {new Date().getFullYear()} {t.name} · {t.location}
            </p>
            <nav aria-label={t.footerNav}>
              <Link href={href(locale, 'privacy')}>{t.privacy}</Link>
              <Link href={href(locale, 'terms')}>{t.terms}</Link>
              <Link href={href(locale, 'contact')}>{t.contact}</Link>
              {portalUrl && <a href={portalUrl}>{t.portal}</a>}
              <ManageConsent locale={locale} />
            </nav>
            <ExamplesNote locale={locale} />
          </div>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(locale) }} />
        <ConsentBanner locale={locale} />
        <Measurement />
      </body>
    </html>
  );
}
