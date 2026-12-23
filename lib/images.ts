import type { Locale, ServiceId } from '@/lib/content';

/**
 * Photos of the public pages. Every file lives in public/images and is credited in
 * docs/credits-images.md (source, author, licence); a unit test fails if one is missing.
 * Sources are WebP at most 1920 px wide, except the home page's full-width photo band (3840 px, for
 * Retina and wide screens); next/image serves AVIF or WebP at the right size.
 */
export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: Record<Locale, string>;
  caption?: Record<Locale, string>;
};

const photo = (src: string, width: number, height: number, alt: Record<Locale, string>, caption?: Record<Locale, string>): Photo => ({
  src: '/images/' + src,
  width,
  height,
  alt,
  caption,
});

export const photos = {
  parliamentFromGatineau: photo('region/parlement-vu-de-gatineau.webp', 1920, 1275, {
    fr: 'La colline du Parlement et le Château Laurier au crépuscule, vus de Gatineau par-delà la rivière des Outaouais enneigée',
    en: 'Parliament Hill and the Château Laurier at dusk, seen from Gatineau across the snow-covered Ottawa River',
  }),
  museumOfHistory: photo('region/musee-canadien-histoire.webp', 1920, 1280, {
    fr: 'Le Musée canadien de l’histoire, à Gatineau, face à la rivière des Outaouais et à la colline du Parlement',
    en: 'The Canadian Museum of History in Gatineau, facing the Ottawa River and Parliament Hill',
  }),
  parliamentAndRiver: photo(
    'region/colline-parlement-riviere.webp',
    1600,
    1067,
    {
      fr: 'La colline du Parlement, sa bibliothèque et ses tours au-dessus de la rivière des Outaouais, sous un ciel bleu',
      en: 'Parliament Hill, its library and towers above the Ottawa River under a blue sky',
    },
    { fr: 'La colline du Parlement et la rivière des Outaouais', en: 'Parliament Hill and the Ottawa River' },
  ),
  gatineauParkAutumn: photo(
    'region/parc-gatineau-belvedere-automne.webp',
    3840,
    2560,
    {
      fr: 'Vue d’automne depuis un belvédère du parc de la Gatineau : forêt rouge et orangée, champs de la vallée et rivière des Outaouais au loin',
      en: 'Autumn view from a Gatineau Park lookout: red and orange forest, valley farmland and the Ottawa River in the distance',
    },
    { fr: 'Parc de la Gatineau, à l’automne', en: 'Gatineau Park in autumn' },
  ),
  pinkLake: photo('region/lac-pink-parc-gatineau.webp', 1920, 1280, {
    fr: 'Le lac Pink, dans le parc de la Gatineau : une forêt aux couleurs d’automne se reflète dans l’eau calme',
    en: 'Pink Lake in Gatineau Park: an autumn forest reflected in calm water',
  }),
  office: photo('tech/bureau-lumineux.webp', 1280, 853, {
    fr: 'Un ordinateur portable sur un bureau en bois devant une fenêtre donnant sur une forêt enneigée',
    en: 'A laptop on a wooden desk in front of a window overlooking a snowy forest',
  }),
  code: photo('tech/code-ecrans.webp', 1280, 853, {
    fr: 'Du code affiché sur deux écrans, derrière un clavier rétroéclairé',
    en: 'Code on two screens behind a backlit keyboard',
  }),
  aiLights: photo('tech/ia-lumieres.webp', 1280, 721, {
    fr: 'Une grille de petites lumières bleues qui évoque un réseau de données',
    en: 'A grid of small blue lights suggesting a data network',
  }),
  servers: photo('tech/serveurs-cables.webp', 1920, 1280, {
    fr: 'Des câbles réseau bleus branchés à des serveurs dans une salle informatique',
    en: 'Blue network cables plugged into servers in a server room',
  }),
} satisfies Record<string, Photo>;

/** One photo for each service, shown on the Services page. */
export const servicePhotos: Record<ServiceId, Photo> = {
  odoo: photo('tech/odoo-portable.webp', 1280, 853, {
    fr: 'Des mains au clavier d’un ordinateur portable, à côté d’un café et d’un carnet',
    en: 'Hands on a laptop keyboard next to a coffee and a notebook',
  }),
  ia: photo('tech/ia-circuit.webp', 1280, 961, {
    fr: 'Gros plan d’un circuit électronique bleu foncé aux contacts dorés',
    en: 'Close-up of a dark blue circuit board with gold contacts',
  }),
  formation: photo('tech/formation-atelier.webp', 1280, 853, {
    fr: 'Des notes autocollantes de couleur sur un tableau blanc, pendant un atelier',
    en: 'Colourful sticky notes on a whiteboard during a workshop',
  }),
  cyber: photo('tech/cybersecurite-circuit.webp', 1280, 854, {
    fr: 'Un schéma de circuit lumineux turquoise sur une plaque de verre, dans le noir',
    en: 'A glowing teal circuit diagram on a glass panel in the dark',
  }),
  magasin: photo('tech/magasin-boutique.webp', 1280, 880, {
    fr: 'L’intérieur clair d’une boutique, avec des présentoirs et des tablettes garnies d’articles',
    en: 'A bright shop interior with display tables and stocked shelves',
  }),
  marketing: photo('tech/marketing-tableau-de-bord.webp', 1280, 911, {
    fr: 'Un ordinateur portable affichant un tableau de bord de statistiques et ses graphiques',
    en: 'A laptop showing an analytics dashboard with charts',
  }),
};

/** Photos shown side by side under the services on the home page. */
export const workPhotos = [photos.office, photos.code, photos.aiLights];
