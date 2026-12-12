import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import '@fontsource-variable/manrope';
import '@/styles/global.css';
import { Header, Logo } from '@/components/Header';
import { copy, href, siteUrl } from '@/lib/content';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Cana Impex Group inc.', template: '%s | Cana Impex Group inc.' },
  icons: { icon: '/brand/group.png' },
};

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'fr' }];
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
  const t = copy[locale];
  return (
    <html lang={locale}>
      <body>
        <a className="skip" href="#main">
          {t.skip}
        </a>
        <Header locale={locale} />
        <noscript>
          <style>
            {
              'main form,.toggle{display:none} @media(max-width:900px){.bar{flex-wrap:wrap;height:auto;padding:16px 0}header{position:relative;background:var(--night)}nav{display:flex;flex-wrap:wrap;width:100%}.mobile-contact{display:block}.inner{background:var(--paper);padding:0}}'
            }
          </style>
        </noscript>
        {children}
        <footer>
          <div className="wrap foot">
            <Logo locale={locale} />
            <span>© {new Date().getFullYear()} Cana Impex Group inc.</span>
            <Link href={href(locale, '/privacy')}>{t.privacy}</Link>
            <Link href={href(locale, '/terms')}>{t.terms}</Link>
            <Link href={href(locale, '/contact')}>{t.contact}</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
