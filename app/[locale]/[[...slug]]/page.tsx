import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { About, Contact, Home, Legal, Received, ServicesPage } from '@/components/Pages';
import {
  alternates,
  copy,
  hasPage,
  href,
  pageDescriptions,
  pageFromSlug,
  pageTitles,
  publicPages,
  routes,
  serviceIds,
  type Locale,
  type PageKey,
  type ServiceId,
} from '@/lib/content';
import { OdooPage } from '@/components/OdooPage';
import { odooPage } from '@/lib/odoo';
import { privacy, terms } from '@/lib/legal';

type Props = {
  params: Promise<{ locale: Locale; slug?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale: Locale = params.locale === 'en' ? 'en' : 'fr';
  return [...publicPages, 'received' as const]
    .filter((page) => hasPage(locale, page))
    .map((page) => ({ slug: routes[page][locale]?.split('/').filter(Boolean) ?? [] }));
}

function resolve(locale: Locale, slug: string[] = []): PageKey | undefined {
  return pageFromSlug(locale, slug.join('/'));
}

/** Full title of the page, or its heading alone for the pages the layout completes with the company name. */
function titleFor(locale: Locale, page: PageKey) {
  const full = pageTitles[locale][page];
  if (full) return { absolute: full };
  return page === 'terms' ? terms[locale].title : page === 'privacy' ? privacy[locale].title : copy[locale].receivedTitle;
}

function descriptionFor(locale: Locale, page: PageKey) {
  const t = copy[locale];
  const short = pageDescriptions[locale][page];
  if (short) return short;
  return {
    home: t.description,
    services: t.servicesPageLead,
    odoo: odooPage.lead,
    about: t.aboutLead,
    contact: t.contactLead,
    terms: terms[locale].lead,
    privacy: privacy[locale].lead,
    received: t.description,
  }[page];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = copy[locale] && resolve(locale, slug);
  if (!page) return {};
  if (page === 'received') return { robots: { index: false, follow: false } };
  const t = copy[locale];
  const title = titleFor(locale, page);
  const description = descriptionFor(locale, page);
  const shareTitle = typeof title === 'string' ? title : title.absolute;
  const slogan = t.slogan + ' ' + t.sloganAccent;
  const url = href(locale, page);
  return {
    title,
    description,
    alternates: { canonical: url, languages: alternates(page) },
    openGraph: {
      type: 'website',
      siteName: t.name,
      locale: locale === 'fr' ? 'fr_CA' : 'en_CA',
      alternateLocale: Object.keys(alternates(page)).length ? (locale === 'fr' ? 'en_CA' : 'fr_CA') : undefined,
      title: shareTitle,
      description,
      url,
      images: [{ url: '/brand/og-' + locale + '.jpg', width: 1200, height: 630, alt: slogan }],
    },
    twitter: { card: 'summary_large_image', title: shareTitle, description },
    robots: process.env.VERCEL_ENV === 'preview' ? { index: false, follow: false } : undefined,
  };
}

export default async function Page({ params, searchParams }: Props) {
  const { locale, slug } = await params;
  if (!copy[locale]) notFound();
  const page = resolve(locale, slug);
  if (!page) notFound();
  switch (page) {
    case 'home':
      return <Home locale={locale} />;
    case 'services':
      return <ServicesPage locale={locale} />;
    case 'odoo':
      return <OdooPage />;
    case 'about':
      return <About locale={locale} />;
    case 'terms':
      return <Legal locale={locale} page={terms[locale]} />;
    case 'privacy':
      return <Legal locale={locale} page={privacy[locale]} />;
    case 'contact': {
      const { service } = await searchParams;
      const known = serviceIds.find((id) => id === service) as ServiceId | undefined;
      return <Contact locale={locale} service={known} />;
    }
    case 'received': {
      const { reference } = await searchParams;
      const valid = typeof reference === 'string' && /^CI-[A-F0-9]{8,12}$/.test(reference);
      return <Received locale={locale} reference={valid ? reference : undefined} />;
    }
  }
}
