import data from './data.json';

export type Locale = 'en' | 'fr';
export const vehicles = data.vehicles;
export type VehicleCategory = (typeof vehicles)[number];
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://canaimpex.vercel.app').replace(
  /\/$/,
  '',
);
export const routePaths = ['', 'automobile', 'digital', 'contact', 'privacy', 'terms'];

export function href(locale: Locale, path = '/') {
  if (locale === 'en') return path;
  return path === '/' ? '/fr' : '/fr' + path;
}

export const copy = {
  fr: {
    home: 'Accueil',
    auto: 'Automobile',
    digital: 'Numérique',
    group: 'Le groupe',
    contact: 'Nous joindre',
    privacy: 'Confidentialité',
    terms: 'Conditions d’utilisation',
    headline: 'Au-delà des',
    accent: 'frontières.',
    lead: 'Cana Impex Group inc. vous accompagne dans l’exportation de véhicules et la transformation numérique de votre entreprise.',
    discover: 'Découvrir nos services',
    project: 'Parlons de votre projet',
    about: 'Deux expertises, un même point de départ.',
    text: 'Pour exporter un véhicule, il faut connaître votre budget et votre destination. Pour automatiser une tâche, il faut voir comment votre équipe travaille. Dans les deux cas, nous commençons par vos contraintes pour vous proposer des étapes claires.',
    other: 'Découvrez aussi',
    quote: 'Demander un devis',
    draft: 'Décrivez votre besoin, puis relisez votre demande avant de l’envoyer avec votre messagerie.',
    choose: 'Quel véhicule recherchez-vous ?',
    menu: 'Menu',
    close: 'Fermer',
    skip: 'Aller au contenu',
  },
  en: {
    home: 'Home',
    auto: 'Automotive',
    digital: 'Digital',
    group: 'Our group',
    contact: 'Contact us',
    privacy: 'Privacy',
    terms: 'Terms of use',
    headline: 'Beyond',
    accent: 'borders.',
    lead: 'Cana Impex Group Inc. helps you source and export vehicles and bring digital tools into your daily operations.',
    discover: 'Explore our services',
    project: 'Tell us about your project',
    about: 'Two services, one starting point.',
    text: 'To export a vehicle, we need to know your budget and destination. To automate a task, we need to see how your team works. In both cases, we start with those details and outline the next steps with you.',
    other: 'Also explore',
    quote: 'Request a quote',
    draft: 'Describe your project, then review your request before sending it through your email app.',
    choose: 'What vehicle are you looking for?',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
  },
};
