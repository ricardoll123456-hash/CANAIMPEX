export type Locale = 'fr' | 'en';
export const locales = ['fr', 'en'] as const;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://canaimpex.vercel.app').replace(
  /\/$/,
  '',
);
/** Public contact address: Nous joindre, the form's recipient, legal pages and JSON-LD. */
export const email = 'info@canaimpex.com';
/** Client portal address; the link stays hidden while NEXT_PUBLIC_PORTAL_URL is empty. */
export const portalUrl = (process.env.NEXT_PUBLIC_PORTAL_URL || '').trim();

/** Pages and their address in each language. French lives at the root, English under /en. */
export const routes = {
  home: { fr: '', en: '' },
  services: { fr: 'services', en: 'services' },
  about: { fr: 'a-propos', en: 'about' },
  contact: { fr: 'nous-joindre', en: 'contact' },
  terms: { fr: 'conditions', en: 'terms' },
  privacy: { fr: 'confidentialite', en: 'privacy' },
  received: { fr: 'demande-recue', en: 'request-received' },
  // French only for now: give it an English address here once the English text exists.
  odoo: { fr: 'services/odoo', en: null },
} as const;
export type PageKey = keyof typeof routes;
/** Pages listed in the sitemap and pre-rendered. */
export const publicPages: PageKey[] = ['home', 'services', 'odoo', 'about', 'contact', 'terms', 'privacy'];

export function hasPage(locale: Locale, page: PageKey) {
  return routes[page][locale] !== null;
}

export function href(locale: Locale, page: PageKey = 'home', hash = ''): string {
  const slug = routes[page][locale];
  // A service page not translated yet: its section of the Services page says the same in short.
  if (slug === null) return href(locale, 'services', page);
  const base = locale === 'fr' ? '/' + slug : '/en' + (slug ? '/' + slug : '');
  return base + (hash ? '#' + hash : '');
}

export function pageFromSlug(locale: Locale, slug: string): PageKey | undefined {
  return (Object.keys(routes) as PageKey[]).find((key) => routes[key][locale] === slug);
}

/** Alternate links for a page: French is the default language. A page in one language has none. */
export function alternates(page: PageKey): Record<string, string> {
  if (!locales.every((locale) => hasPage(locale, page))) return {};
  return {
    'fr-CA': href('fr', page),
    'en-CA': href('en', page),
    'x-default': href('fr', page),
  };
}

export const serviceIds = ['odoo', 'ia', 'formation', 'cyber', 'magasin', 'marketing'] as const;
export type ServiceId = (typeof serviceIds)[number];

/** Where to read about a service: its own page when it has one in this language, else its section of the Services page. */
export function serviceHref(locale: Locale, id: ServiceId) {
  return id === 'odoo' ? href(locale, 'odoo') : href(locale, 'services', id);
}

type Service = {
  title: string;
  /** Longer heading shown under the title on the Services page. */
  subtitle?: string;
  summary: string;
  intro: string;
  includes: string[];
  benefit: string;
};

export const services: Record<Locale, Record<ServiceId, Service>> = {
  fr: {
    odoo: {
      title: 'Soutien et intégration Odoo',
      summary: 'Implantation, configuration et soutien de votre Odoo, avec un seul interlocuteur qui connaît votre entreprise.',
      intro:
        'Odoo regroupe la vente, l’inventaire, la comptabilité et la clientèle dans un seul logiciel. Nous l’adaptons à votre façon de travailler et nous restons là après la mise en service.',
      includes: [
        'Analyse de vos processus et plan d’implantation écrit',
        'Configuration des modules, migration de vos données et branchements avec vos autres outils',
        'Formation de vos employés sur leurs tâches réelles',
        'Soutien continu : questions, corrections et améliorations',
      ],
      benefit: 'Vous avez un seul interlocuteur qui connaît votre configuration.',
    },
    ia: {
      title: 'IA branchée sur Odoo',
      subtitle: 'Des indicateurs pertinents et précis pour le contexte de votre propre IA (systèmes RAG et MCP)',
      summary: 'Un assistant d’IA qui consulte vos données Odoo, avec les droits que vous décidez.',
      intro:
        'Posez une question en français, comme à un collègue : « Combien de commandes en retard cette semaine ? », « Quels clients n’ont pas payé ? ». Avec le RAG, l’IA cherche dans vos documents et vos données pour répondre avec le bon contexte. Avec le MCP, elle lit vos données Odoo en direct, avec les droits que vous décidez. Aucun fichier à exporter, aucun rapport à bâtir.',
      includes: [
        'On choisit avec vous les questions qui vous font gagner du temps : ventes, inventaire, suivi des clients',
        'Un accès sécurisé, limité selon le rôle de chaque employé',
        'Un historique de tout ce que l’assistant a consulté',
        'Un essai avec votre équipe avant le déploiement',
      ],
      benefit: 'Des réponses en quelques secondes, plutôt qu’une heure dans les rapports.',
    },
    formation: {
      title: 'Formation en IA',
      summary: 'Des ateliers pratiques pour que votre équipe utilise l’IA dans son travail de tous les jours.',
      intro:
        'Nous formons vos employés à partir de leurs propres tâches : rédiger, résumer, analyser et préparer des documents. Chaque atelier se termine par des façons de faire que l’équipe peut réutiliser.',
      includes: [
        'Ateliers en groupe, sur place ou à distance',
        'Exemples tirés de vos tâches réelles',
        'Règles d’usage claires : ce qu’on peut confier à l’IA et ce qu’on garde à l’interne',
        'Aide-mémoire remis à chaque participant',
      ],
      benefit: 'Votre équipe gagne du temps sur les tâches répétitives, en sachant ce qu’elle fait.',
    },
    cyber: {
      title: 'Cybersécurité',
      summary: 'Réduire les risques avec des mesures concrètes, vérifiées et expliquées simplement.',
      intro:
        'Aucune entreprise n’est à l’abri à 100 %. Nous réduisons les risques les plus probables pour une PME : mots de passe faibles, courriels frauduleux, sauvegardes absentes et accès trop larges.',
      includes: [
        'Portrait de vos risques et liste de mesures par ordre de priorité',
        'Double authentification, gestion des accès et des appareils',
        'Sauvegardes vérifiées et plan de reprise',
        'Sensibilisation de vos employés à l’hameçonnage',
      ],
      benefit: 'Vous savez où vous en êtes et ce qui reste à faire, par écrit.',
    },
    magasin: {
      title: 'Automatisation en magasin',
      summary: 'Étiquettes électroniques et RFID branchées sur Odoo, pour mettre à jour vos prix et compter votre inventaire plus simplement.',
      intro:
        'Les étiquettes de prix électroniques se mettent à jour depuis Odoo, sans réimpression. La RFID (identification par radiofréquence) permet de compter l’inventaire sans scanner chaque article.',
      includes: [
        'Choix du matériel selon votre magasin',
        'Installation et branchement des étiquettes électroniques à Odoo',
        'Inventaire et suivi des articles par RFID',
        'Formation du personnel et soutien après l’installation',
      ],
      benefit: 'Un outil pour réduire les écarts entre le prix en tablette et le prix en caisse.',
    },
    marketing: {
      title: 'Marketing automatisé',
      summary: 'Courriels, relances et suivis qui partent au bon moment, à partir de vos données.',
      intro:
        'Nous mettons en place des envois automatiques à partir de vos données clients : bienvenue, relance de soumission, rappel de renouvellement. Nous configurons les envois pour respecter la Loi canadienne anti-pourriel (LCAP).',
      includes: [
        'Séquences de courriels selon les gestes de vos clients',
        'Segmentation de vos listes à partir d’Odoo',
        'Gestion du consentement et du désabonnement',
        'Suivi des résultats : ouvertures, clics et demandes reçues',
      ],
      benefit: 'Vos clients reçoivent le bon message sans que vous ayez à y penser.',
    },
  },
  en: {
    odoo: {
      title: 'Odoo support and integration',
      summary: 'Setup, configuration and support for your Odoo, with one point of contact who knows your business.',
      intro:
        'Odoo brings sales, inventory, accounting and customers together in one system. We adapt it to the way you work, and we stay with you after launch.',
      includes: [
        'Review of your processes and a written implementation plan',
        'Module configuration, data migration and connections to your other tools',
        'Training for your staff on their real tasks',
        'Ongoing support: questions, fixes and improvements',
      ],
      benefit: 'You have one point of contact who knows your setup.',
    },
    ia: {
      title: 'AI connected to Odoo',
      subtitle: 'Relevant and precise metrics for your own AI context (RAG and MCP systems)',
      summary: 'An AI assistant that reads your Odoo data, with the permissions you decide.',
      intro:
        'Ask a question in plain English, the way you would ask a colleague: “How many orders are late this week?” or “Which customers haven’t paid?” With RAG, the AI searches your documents and data to answer with the right context. With MCP, it reads your Odoo data live, with the permissions you decide. No files to export, no reports to build.',
      includes: [
        'We pick the questions that save you the most time: sales, inventory, customer follow-up',
        'Secure access, limited by each employee’s role',
        'A log of everything the assistant looked up',
        'A trial with your team before rollout',
      ],
      benefit: 'Answers in seconds instead of an hour in reports.',
    },
    formation: {
      title: 'AI training',
      summary: 'Hands-on workshops so your team uses AI in its everyday work.',
      intro:
        'We train your staff using their own tasks: writing, summarizing, analyzing and preparing documents. Each workshop ends with methods the team can reuse.',
      includes: [
        'Group workshops, on site or remote',
        'Examples drawn from your real tasks',
        'Clear usage rules: what AI can handle and what stays in-house',
        'A quick-reference guide for every participant',
      ],
      benefit: 'Your team saves time on repetitive work and knows what it is doing.',
    },
    cyber: {
      title: 'Cybersecurity',
      summary: 'Lower your risk with concrete measures, verified and explained plainly.',
      intro:
        'No business is 100% safe. We reduce the risks most likely to affect a small business: weak passwords, fraudulent emails, missing backups and overly broad access.',
      includes: [
        'A risk overview and a prioritized list of measures',
        'Two-factor authentication, access and device management',
        'Tested backups and a recovery plan',
        'Phishing awareness for your staff',
      ],
      benefit: 'You know where you stand and what is left to do, in writing.',
    },
    magasin: {
      title: 'In-store automation',
      summary: 'Electronic shelf labels and RFID connected to Odoo, for simpler price updates and inventory counts.',
      intro:
        'Electronic shelf labels update from Odoo with no reprinting. RFID (radio-frequency identification) lets you count inventory without scanning each item.',
      includes: [
        'Hardware selection for your store',
        'Installation and connection of electronic labels to Odoo',
        'RFID inventory and item tracking',
        'Staff training and support after installation',
      ],
      benefit: 'A tool to reduce gaps between the shelf price and the checkout price.',
    },
    marketing: {
      title: 'Automated marketing',
      summary: 'Emails, reminders and follow-ups sent at the right time, from your own data.',
      intro:
        'We set up automatic emails based on your customer data: welcome messages, quote follow-ups, renewal reminders. We configure every send to comply with Canada’s Anti-Spam Legislation (CASL).',
      includes: [
        'Email sequences triggered by customer actions',
        'List segmentation from Odoo',
        'Consent and unsubscribe management',
        'Results tracking: opens, clicks and inquiries received',
      ],
      benefit: 'Your customers get the right message without you having to think about it.',
    },
  },
};

export const copy = {
  fr: {
    name: 'Cana Impex Group inc.',
    home: 'Accueil',
    services: 'Services',
    method: 'Méthode',
    pricing: 'Prix clair',
    about: 'À propos',
    contact: 'Nous joindre',
    portal: 'Espace client',
    privacy: 'Confidentialité',
    terms: 'Conditions',
    menu: 'Menu',
    close: 'Fermer',
    skip: 'Aller au contenu',
    mainNav: 'Navigation principale',
    footerNav: 'Liens du pied de page',
    switchLabel: 'Read in English',
    location: 'Gatineau · Région de la capitale nationale',
    homeTitle: 'Odoo, IA et cybersécurité',
    homeAccent: 'pour les PME, à Gatineau.',
    slogan: 'La techno des grands,',
    sloganAccent: 'à la taille des PME.',
    support: 'Un seul interlocuteur. Zéro jargon.',
    description:
      'Odoo, IA, cybersécurité et automatisation en magasin pour les PME du Québec et du Canada. Un seul interlocuteur, un prix mensuel écrit au contrat.',
    lead: 'Six services pour les PME du Québec et du Canada, avec un seul interlocuteur, aucun jargon et un prix mensuel écrit au contrat.',
    talk: 'Parlons de votre projet',
    seePricing: 'Comment fonctionne le prix',
    servicesLabel: 'Nos services',
    servicesTitle: 'Six services,',
    servicesAccent: 'un seul interlocuteur.',
    servicesLead: 'Chaque service peut être pris seul ou réuni dans un même forfait mensuel.',
    learnMore: 'En savoir plus',
    allServices: 'Voir tous les services',
    methodLabel: 'Notre méthode',
    methodTitle: 'Trois étapes,',
    methodAccent: 'sans surprise.',
    steps: [
      {
        title: 'On écoute',
        body: 'Une rencontre pour comprendre votre entreprise, vos outils et ce qui vous fait perdre du temps.',
      },
      {
        title: 'On propose',
        body: 'Un plan et un prix mensuel, par écrit. Vous savez ce qui sera fait, quand et pour combien.',
      },
      {
        title: 'On livre et on reste',
        body: 'Nous livrons ce qui est prévu, nous formons votre équipe et nous assurons le soutien ensuite.',
      },
    ],
    priceLabel: 'Prix clair',
    priceTitle: 'Mensuel,',
    priceAccent: 'écrit au contrat.',
    priceLead:
      'Votre forfait réunit les services dont vous avez besoin, à un prix mensuel écrit au contrat avant de commencer.',
    pricePoints: [
      'Un prix mensuel, écrit au contrat',
      'Paiement mensuel par Stripe : débit préautorisé ou carte',
      'Durée, renouvellement et préavis écrits au contrat',
      'Taxes (TPS et TVQ) en sus',
    ],
    priceCta: 'Demander une proposition',
    readTerms: 'Lire les conditions',
    ctaTitle: 'Une heure pour voir',
    ctaAccent: 'ce qu’on peut simplifier.',
    ctaLead: 'Décrivez-nous votre situation. Nous vous répondons par courriel pour fixer une rencontre.',
    servicesPageTitle: 'Services Odoo, IA et cybersécurité',
    servicesPageAccent: 'pour les PME.',
    servicesPageLead:
      'Odoo, intelligence artificielle, cybersécurité, magasin et marketing : six services pour les PME, avec un seul interlocuteur.',
    includes: 'Ce qui est compris',
    askAbout: 'Parler de ce service',
    aboutTitle: 'Services numériques pour les PME,',
    aboutAccent: 'à Gatineau.',
    aboutLead:
      'Cana Impex Group inc. est une entreprise de Gatineau, dans la Région de la capitale nationale. Nous donnons aux PME du Québec et du Canada la technologie des grandes entreprises, avec un seul interlocuteur, sans jargon et à un prix mensuel écrit au contrat.',
    missionLabel: 'Notre mission',
    mission:
      'Donner aux PME du Québec et du Canada la technologie des grandes entreprises, avec un seul interlocuteur, sans jargon et à un prix mensuel écrit au contrat.',
    promiseLabel: 'Notre promesse',
    promise: 'La technologie d’une grande entreprise. Un seul interlocuteur. Un prix clair chaque mois.',
    forLabel: 'Pour qui',
    forText:
      'Les PME de 10 à 200 employés qui utilisent Odoo ou qui sont prêtes à l’adopter. Nous relions Odoo, l’IA, la sécurité et le magasin, pour que vous n’ayez pas à coordonner plusieurs fournisseurs.',
    valuesLabel: 'Nos valeurs',
    values: [
      { title: 'Clarté', body: 'Des mots simples, un plan écrit et un prix connu d’avance.' },
      { title: 'Fiabilité', body: 'Nous faisons ce qui est prévu, et nous vous disons où nous en sommes.' },
      { title: 'Proximité', body: 'Un interlocuteur d’ici, qui connaît votre entreprise et répond à vos questions.' },
    ],
    contactTitle: 'Parlons de votre projet',
    contactAccent: 'Odoo, IA ou cybersécurité.',
    contactLead:
      'Décrivez votre besoin, puis relisez votre demande avant de l’envoyer avec votre messagerie. Vous pouvez aussi nous écrire directement.',
    emailLabel: 'Courriel',
    whereLabel: 'Où nous trouver',
    template: 'Modèle à faire valider',
    templateNote:
      'Ce texte est un modèle général. Il doit être validé par un conseiller juridique avant d’être considéré comme définitif. En cas d’écart, votre contrat signé prévaut.',
    updated: 'Dernière mise à jour : décembre 2026',
    receivedTitle: 'Suivi de la demande',
    reference: 'Votre référence',
    notFound: 'Page introuvable',
    notFoundBody: 'Cette page n’existe pas ou a été déplacée.',
  },
  en: {
    name: 'Cana Impex Group Inc.',
    home: 'Home',
    services: 'Services',
    method: 'Method',
    pricing: 'Clear pricing',
    about: 'About',
    contact: 'Contact us',
    portal: 'Client portal',
    privacy: 'Privacy',
    terms: 'Terms',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    footerNav: 'Footer links',
    switchLabel: 'Lire en français',
    location: 'Gatineau · National Capital Region',
    homeTitle: 'Odoo, AI and cybersecurity',
    homeAccent: 'for small business in Gatineau.',
    slogan: 'Big-company tech,',
    sloganAccent: 'sized for small business.',
    support: 'One point of contact. Zero jargon.',
    description:
      'Odoo, AI, cybersecurity and in-store automation for SMBs in Québec and Canada. One point of contact and a monthly price set in your agreement.',
    lead: 'Six services for small and mid-sized businesses in Québec and Canada, with one point of contact, no jargon and a monthly price set in your agreement.',
    talk: 'Tell us about your project',
    seePricing: 'How pricing works',
    servicesLabel: 'Our services',
    servicesTitle: 'Six services,',
    servicesAccent: 'one point of contact.',
    servicesLead: 'Take any service on its own or combine several in a single monthly plan.',
    learnMore: 'Learn more',
    allServices: 'See all services',
    methodLabel: 'Our method',
    methodTitle: 'Three steps,',
    methodAccent: 'no surprises.',
    steps: [
      {
        title: 'We listen',
        body: 'A meeting to understand your business, your tools and what is costing you time.',
      },
      {
        title: 'We propose',
        body: 'A plan and a monthly price, in writing. You know what will be done, when and for how much.',
      },
      {
        title: 'We deliver and stay',
        body: 'We deliver what was planned, train your team and keep supporting you afterwards.',
      },
    ],
    priceLabel: 'Clear pricing',
    priceTitle: 'Monthly,',
    priceAccent: 'set in your agreement.',
    priceLead:
      'Your plan combines the services you need at a monthly price set in your agreement before we start.',
    pricePoints: [
      'A monthly price, set in your agreement',
      'Monthly payment through Stripe: pre-authorized debit or card',
      'Term, renewal and notice set out in your agreement',
      'Taxes (GST and QST) extra',
    ],
    priceCta: 'Request a proposal',
    readTerms: 'Read the terms',
    ctaTitle: 'One hour to see',
    ctaAccent: 'what we can simplify.',
    ctaLead: 'Tell us about your situation. We will reply by email to set up a meeting.',
    servicesPageTitle: 'Odoo, AI and cybersecurity services',
    servicesPageAccent: 'for small business.',
    servicesPageLead:
      'Odoo, artificial intelligence, cybersecurity, retail and marketing: six services for small and mid-sized businesses, with one point of contact.',
    includes: 'What is included',
    askAbout: 'Discuss this service',
    aboutTitle: 'Digital services for small business,',
    aboutAccent: 'in Gatineau.',
    aboutLead:
      'Cana Impex Group Inc. is a Gatineau company in the National Capital Region. We give small and mid-sized businesses in Québec and Canada the technology of large companies, with one point of contact, no jargon and a monthly price set in your agreement.',
    missionLabel: 'Our mission',
    mission:
      'To give small and mid-sized businesses in Québec and Canada the technology of large companies, with one point of contact, no jargon and a monthly price set in your agreement.',
    promiseLabel: 'Our promise',
    promise: 'Big-company technology. One point of contact. A clear price every month.',
    forLabel: 'Who we serve',
    forText:
      'Businesses with 10 to 200 employees that use Odoo or are ready to adopt it. We connect Odoo, AI, security and your store, so you do not have to coordinate several suppliers.',
    valuesLabel: 'Our values',
    values: [
      { title: 'Clarity', body: 'Plain words, a written plan and a price known in advance.' },
      { title: 'Reliability', body: 'We do what was planned, and we tell you where things stand.' },
      { title: 'Proximity', body: 'A local point of contact who knows your business and answers your questions.' },
    ],
    contactTitle: 'Tell us about your project:',
    contactAccent: 'Odoo, AI or cybersecurity.',
    contactLead:
      'Describe what you need, then review your request before sending it through your email app. You can also write to us directly.',
    emailLabel: 'Email',
    whereLabel: 'Where to find us',
    template: 'Template pending review',
    templateNote:
      'This text is a general template. It must be reviewed by legal counsel before it is considered final. If anything differs, your signed agreement prevails.',
    updated: 'Last updated: December 2026',
    receivedTitle: 'Request status',
    reference: 'Your reference',
    notFound: 'Page not found',
    notFoundBody: 'This page does not exist or has moved.',
  },
} as const;

/** Browser and search-result titles. The legal pages and the request status keep their heading followed by the full name. */
export const pageTitles: Record<Locale, Partial<Record<PageKey, string>>> = {
  fr: {
    home: 'Odoo, IA et cybersécurité pour PME à Gatineau | Cana Impex',
    services: 'Services Odoo, IA et cybersécurité pour PME | Cana Impex',
    odoo: 'Soutien et intégration Odoo à Gatineau | Cana Impex',
    about: 'À propos : services numériques à Gatineau | Cana Impex',
    contact: 'Nous joindre : Odoo, IA et sécurité à Gatineau | Cana Impex',
  },
  en: {
    home: 'Odoo, AI and cybersecurity for SMBs in Gatineau | Cana Impex',
    services: 'Odoo, AI and cybersecurity services for SMBs | Cana Impex',
    about: 'About us: digital services in Gatineau | Cana Impex',
    contact: 'Contact us: Odoo, AI and security in Gatineau | Cana Impex',
  },
};

/** Search-result descriptions, about 150 characters, for the pages whose introduction is longer than that. */
export const pageDescriptions: Record<Locale, Partial<Record<PageKey, string>>> = {
  fr: {
    about:
      'Cana Impex, à Gatineau, offre aux PME du Québec et du Canada la technologie des grandes entreprises, avec un seul interlocuteur et un prix écrit au contrat.',
    privacy:
      'Quels renseignements personnels Cana Impex Group inc. recueille, pourquoi, et comment exercer vos droits selon la loi du Québec et la loi fédérale (LPRPDE).',
  },
  en: {
    about:
      'Cana Impex, in Gatineau, gives SMBs in Québec and Canada big-company technology, with one point of contact and a monthly price set in your agreement.',
    privacy:
      'What personal information Cana Impex Group Inc. collects, why, and how to exercise your rights under Québec law and federal law (PIPEDA).',
  },
};

/**
 * Testimonial slot: stays empty until a real client gives written permission to be quoted.
 * Never fill it with invented content.
 */
export const testimonial: Record<Locale, { quote: string; author: string } | null> = {
  fr: null,
  en: null,
};
