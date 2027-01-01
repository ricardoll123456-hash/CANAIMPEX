import { odooPage } from './odoo';
import { copy, email, href, serviceHref, serviceIds, services, siteUrl, type Locale } from './content';

// Escape "<" so the JSON cannot close the script element.
const toJson = (graph: object[]) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');

const areaServed = [
  { '@type': 'AdministrativeArea', name: 'Région de la capitale nationale (Gatineau-Ottawa)' },
  { '@type': 'AdministrativeArea', name: 'Québec' },
];

/** JSON-LD of the Odoo page: the service, offered by the organization every page describes, and the breadcrumb. */
export function odooStructuredData() {
  const t = copy.fr;
  const url = siteUrl + href('fr', 'odoo');
  const crumbs: [string, string][] = [
    [t.home, siteUrl + href('fr')],
    [t.services, siteUrl + href('fr', 'services')],
    [services.fr.odoo.title, url],
  ];
  return toJson([
    {
      '@type': 'Service',
      '@id': url + '#service',
      name: odooPage.title + ' ' + odooPage.accent,
      serviceType: services.fr.odoo.title,
      description: odooPage.lead,
      url,
      provider: { '@id': siteUrl + '/#organization' },
      areaServed,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item })),
    },
  ]);
}

/** JSON-LD for search engines: Organization and ProfessionalService, without any invented phone number. */
export function structuredData(locale: Locale) {
  const t = copy[locale];
  const address = {
    '@type': 'PostalAddress',
    addressLocality: 'Gatineau',
    addressRegion: 'QC',
    addressCountry: 'CA',
  };
  const organization = {
    '@type': 'Organization',
    '@id': siteUrl + '/#organization',
    name: 'Cana Impex Group inc.',
    url: siteUrl + href(locale),
    logo: siteUrl + '/brand/logo-840.png',
    email,
    slogan: t.slogan + ' ' + t.sloganAccent,
    address,
  };
  const service = {
    '@type': 'ProfessionalService',
    '@id': siteUrl + '/#service',
    name: 'Cana Impex Group inc.',
    description: t.description,
    url: siteUrl + href(locale),
    image: siteUrl + '/brand/og-' + locale + '.jpg',
    email,
    address,
    parentOrganization: { '@id': siteUrl + '/#organization' },
    areaServed,
    availableLanguage: ['fr-CA', 'en-CA'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.servicesLabel,
      itemListElement: serviceIds.map((id) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: services[locale][id].title,
          description: services[locale][id].summary,
          url: siteUrl + serviceHref(locale, id),
        },
      })),
    },
  };
  return toJson([organization, service]);
}
