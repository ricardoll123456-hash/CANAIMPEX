import type { NextConfig } from 'next';

// French moved to the root and English to /en on 2026-12-21; vehicle exports were retired.
// Every former address answers with a permanent (308) redirect to its new equivalent.
const automotiveEn = ['/automobile', '/vehicles/:path*', '/quote', '/how-it-works', '/insights/:path*', '/services/:path+'];
const redirects: [string, string][] = [
  // Pre-2026 static site
  ['/index.html', '/en'],
  ['/Products.html', '/en'],
  ['/our-products.html', '/en'],
  ['/about.html', '/en/about'],
  ['/custom-packaging.html', '/en'],
  ['/privacy-policy.html', '/en/privacy'],
  ['/thanks.html', '/en'],
  ['/fr/index.html', '/'],
  ['/fr/produits.html', '/'],
  ['/fr/a-propos.html', '/a-propos'],
  ['/fr/emballages-personnalises.html', '/'],
  ['/fr/merci.html', '/'],
  // December 2026 site: English at the root, French under /fr
  ['/contact', '/en/contact'],
  ['/privacy', '/en/privacy'],
  ['/terms', '/en/terms'],
  ['/about', '/en/about'],
  ['/digital', '/en/services'],
  ['/request-received', '/en/request-received'],
  ['/fr/contact', '/nous-joindre'],
  ['/fr/privacy', '/confidentialite'],
  ['/fr/terms', '/conditions'],
  ['/fr/about', '/a-propos'],
  ['/fr/digital', '/services'],
  ['/fr/request-received', '/demande-recue'],
  ['/en/digital', '/en/services'],
  // Retired vehicle exports go to the home page of their language
  ...automotiveEn.map((path): [string, string] => [path, '/en']),
  ...automotiveEn.map((path): [string, string] => ['/fr' + path, '/']),
  ...automotiveEn.map((path): [string, string] => ['/en' + path, '/en']),
  // Retired content studio
  ['/studio/:path*', '/'],
];

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

const config: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return redirects.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
        ],
      },
    ];
  },
};

export default config;
