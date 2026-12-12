import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Home, Services, Legal } from '@/components/Pages';
import { ProjectForm } from '@/components/ProjectForm';
import { copy, href, routePaths, vehicles, type Locale } from '@/lib/content';
import { divisions } from '@/lib/divisions';

type Props = {
  params: Promise<{ locale: Locale; slug?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export function generateStaticParams() {
  return routePaths.map((path) => ({ slug: path ? [path] : [] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug = [] } = await params;
  const path = slug.join('/');
  const t = copy[locale];
  if (path === 'request-received') return { robots: { index: false, follow: false } };
  if (!t || !routePaths.includes(path)) return {};
  const division = path === 'automobile' || path === 'digital' ? divisions[locale][path] : null;
  const title =
    division?.title ||
    ({ contact: t.contact, privacy: t.privacy, terms: t.terms } as Record<string, string>)[path];
  const description = division?.intro || (path === 'contact' ? t.draft : t.lead);
  const url = '/' + path;
  return {
    title: title || { absolute: 'Cana Impex Group inc.' },
    description,
    alternates: {
      canonical: href(locale, url),
      languages: { en: url, fr: href('fr', url), 'x-default': url },
    },
    openGraph: {
      title: title || 'Cana Impex Group inc.',
      description,
      url: href(locale, url),
      images: ['/images/' + (division ? path : 'montreal') + '.webp'],
    },
    robots: process.env.VERCEL_ENV === 'preview' ? { index: false, follow: false } : undefined,
  };
}

export default async function Page({ params, searchParams }: Props) {
  const { locale, slug = [] } = await params;
  const path = slug.join('/');
  const t = copy[locale];
  if (!t) notFound();
  if (!path) return <Home locale={locale} />;
  if (path === 'automobile' || path === 'digital') return <Services locale={locale} kind={path} />;
  if (path === 'privacy' || path === 'terms')
    return <Legal locale={locale} privacy={path === 'privacy'} />;
  if (path === 'request-received') {
    const { reference } = await searchParams;
    const valid = typeof reference === 'string' && /^CI-[A-F0-9]{8,12}$/.test(reference);
    return (
      <main id="main" className="inner">
        <div className="wrap reading">
          <h1>{locale === 'fr' ? 'Suivi de la demande' : 'Request status'}</h1>
          {valid && (
            <p>
              {locale === 'fr' ? 'Votre référence' : 'Your reference'} · {reference}
            </p>
          )}
          <a href={href(locale)}>{t.home}</a>
        </div>
      </main>
    );
  }
  if (path === 'about') permanentRedirect(href(locale, '/#group'));
  if (
    ['services', 'vehicles', 'insights', 'how-it-works'].includes(path) ||
    /^(services|insights)\/(vehicle-sourcing|export-shipping|vehicle-request|vehicle-inspection|export-preparation)$/.test(
      path,
    )
  ) {
    permanentRedirect(href(locale, '/automobile'));
  }
  const category = vehicles.find((item) => path === 'vehicles/' + item.slug);
  if (category) permanentRedirect(href(locale, '/contact?division=automobile&vehicle=' + category.slug));
  if (path !== 'contact' && path !== 'quote') notFound();
  const query = await searchParams;
  const vehicle = vehicles.find((item) => item.slug === query.vehicle);
  if (path === 'quote') {
    permanentRedirect(
      href(locale, '/contact?division=automobile') + (vehicle ? '&vehicle=' + vehicle.slug : ''),
    );
  }
  const division = query.division === 'digital' ? 'digital' : 'automobile';
  const recipient = process.env.QUOTE_TO_EMAIL || 'ricardo.ll@protonmail.ch';
  return (
    <main id="main" className="inner">
      <div className="wrap contact">
        <div>
          <span className="label">{t.contact}</span>
          <h1>{t.project}</h1>
          <p>{t.draft}</p>
        </div>
        <ProjectForm
          key={division + (vehicle?.slug || '')}
          locale={locale}
          division={division}
          recipient={recipient}
          vehicle={vehicle?.name[locale]}
        />
        <noscript>
          <a href={'mailto:' + recipient}>{t.contact}</a>
        </noscript>
      </div>
    </main>
  );
}
