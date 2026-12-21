import type { MetadataRoute } from 'next';
import { href, siteUrl } from '@/lib/content';

export default function robots(): MetadataRoute.Robots {
  return {
    rules:
      process.env.VERCEL_ENV === 'preview'
        ? { userAgent: '*', disallow: '/' }
        : {
            userAgent: '*',
            allow: '/',
            disallow: ['/api/', href('fr', 'received'), href('en', 'received')],
          },
    sitemap: siteUrl + '/sitemap.xml',
  };
}
