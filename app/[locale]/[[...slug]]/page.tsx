import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { rowOption } from '@/components/ServicesRow';
import { About, Contact, Home, Legal, Received, ServicesPage } from '@/components/Pages';
import {
  alternates,
  copy,
  href,
  pageFromSlug,
  publicPages,
  routes,
  serviceIds,
  type Locale,
  type PageKey,
  type ServiceId,
} from '@/lib/content';
import { privacy, terms } from '@/lib/legal';

type Props = {
  params: Promise<{ locale: Locale; slug?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale: Locale = params.locale === 'en' ? 'en' : 'fr';
  return [...publicPages, 'received' as const].map((page) => {
    const slug = routes[page][locale];
    return { slug: slug ? [slug] : [] };
  });
}

function resolve(locale: Locale, slug: string[] = []): PageKey | undefined {
  if (slug.length > 1) return undefined;
  return pageFromSlug(locale, slug[0] ?? '');
}

function titleFor(locale: Locale, page: PageKey) {
  const t = copy[locale];
  return {
    home: null,
    services: t.servicesPageTitle,
    about: t.about,
    contact: t.contact,
    terms: terms[locale].title,
    privacy: privacy[locale].title,
    received: t.receivedTitle,
  }[page];
}

function descriptionFor(locale: Locale, page: PageKey) {
  const t = copy[locale];
  return {
    home: t.description,
    services: t.servicesPageLead,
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
  const slogan = t.slogan + ' ' + t.sloganAccent;
  const url = href(locale, page);
  return {
    title: title ?? { absolute: t.name + ' · ' + slogan },
    description,
    alternates: { canonical: url, languages: alternates(page) },
    openGraph: {
      type: 'website',
      siteName: t.name,
      locale: locale === 'fr' ? 'fr_CA' : 'en_CA',
      alternateLocale: locale === 'fr' ? 'en_CA' : 'fr_CA',
      title: title ? title + ' · ' + slogan : slogan,
      description,
      url,
      images: [{ url: '/brand/og-' + locale + '.jpg', width: 1200, height: 630, alt: slogan }],
    },
    twitter: { card: 'summary_large_image', title: title ?? slogan, description },
    robots: process.env.VERCEL_ENV === 'preview' ? { index: false, follow: false } : undefined,
  };
}

export default async function Page({ params, searchParams }: Props) {
  const { locale, slug } = await params;
  if (!copy[locale]) notFound();
  const page = resolve(locale, slug);
  if (!page) notFound();
  switch (page) {
    // Draft only: ?rangee=a, b or c shows one proposal for the row under the services.
    case 'home':
      return <Home locale={locale} row={rowOption((await searchParams).rangee)} />;
    case 'services':
      return <ServicesPage locale={locale} />;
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
