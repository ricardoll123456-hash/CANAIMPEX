import { copy, email, href, serviceIds, services, siteUrl, type Locale } from './content';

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
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Région de la capitale nationale (Gatineau-Ottawa)' },
      { '@type': 'AdministrativeArea', name: 'Québec' },
    ],
    availableLanguage: ['fr-CA', 'en-CA'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.servicesPageTitle,
      itemListElement: serviceIds.map((id) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: services[locale][id].title,
          description: services[locale][id].summary,
          url: siteUrl + href(locale, 'services', id),
        },
      })),
    },
  };
  // Escape "<" so the JSON cannot close the script element.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [organization, service] }).replace(/</g, '\\u003c');
}
