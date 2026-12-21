import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Cana Impex Group inc.',
    short_name: 'Cana Impex',
    description: 'La techno des grands, à la taille des PME.',
    lang: 'fr-CA',
    start_url: '/',
    display: 'browser',
    background_color: '#07162D',
    theme_color: '#07162D',
    icons: [
      { src: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/brand/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: '/brand/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
  };
}
