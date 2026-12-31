import type { MetadataRoute } from 'next';
import { alternates, hasPage, href, locales, publicPages, siteUrl } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.flatMap((page) =>
    locales.filter((locale) => hasPage(locale, page)).map((locale) => ({
      url: siteUrl + href(locale, page),
      changeFrequency: 'monthly' as const,
      priority: page === 'home' ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(alternates(page)).map(([lang, path]) => [lang, siteUrl + path]),
        ),
      },
    })),
  );
}
