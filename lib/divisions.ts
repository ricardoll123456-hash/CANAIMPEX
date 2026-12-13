import type {Locale} from './content';

type DivisionService = {readonly title: string; readonly body: string};
type DivisionContent = {
  readonly title: string;
  readonly intro: string;
  readonly services: readonly [DivisionService, DivisionService, DivisionService];
};
type DivisionsByLocale = Record<Locale, {readonly automobile: DivisionContent; readonly digital: DivisionContent}>;

export const divisions = {
  fr: {
    automobile: {
      title: 'Exportation automobile',
      intro:
        'Nous vous aidons à trouver le véhicule qui correspond à votre budget, à vérifier son état et à organiser son exportation vers votre destination.',
      services: [
        {
          title: 'Recherche de véhicules',
          body:
            'Vous nous indiquez votre budget, la marque et le modèle souhaités, l’année, le kilométrage et vos critères essentiels. Nous ciblons les véhicules correspondants et vous présentons les options retenues avant toute décision d’achat.',
        },
        {
          title: 'État et dossier du véhicule',
          body:
            'Avant l’achat, nous rassemblons les photos, l’historique disponible, les documents de propriété et les constats sur l’état du véhicule, afin que vous preniez votre décision à partir d’un dossier clair et ordonné.',
        },
        {
          title: 'Coordination de l’exportation',
          body:
            'Selon le pays de destination, nous coordonnons avec les transporteurs l’enlèvement, le transport jusqu’au port et la préparation des documents d’exportation, puis nous vous tenons au courant à chaque étape jusqu’à l’expédition.',
        },
      ],
    },
    digital: {
      title: 'Services numériques',
      intro:
        'Nous aidons votre équipe à réduire les tâches répétitives, à suivre vos indicateurs clés et à mieux utiliser vos outils numériques au quotidien.',
      services: [
        {
          title: 'Automatisation des processus',
          body:
            'Nous analysons avec vous une tâche répétitive, comme la saisie des commandes ou les relances de factures, puis nous l’automatisons avec vos outils existants et documentons chaque étape du nouveau fonctionnement.',
        },
        {
          title: 'Tableaux de bord',
          body:
            'Nous regroupons les données de vos fichiers et de vos logiciels dans un tableau de bord lisible qui présente vos ventes, vos délais ou vos stocks, pour que vous suiviez vos indicateurs sans compilation manuelle.',
        },
        {
          title: 'Formation aux outils',
          body:
            'Nous formons votre équipe aux outils que vous utilisez ou souhaitez adopter, comme un tableur, un logiciel de gestion de la clientèle ou un assistant d’IA, à partir d’exemples pratiques tirés de vos tâches quotidiennes.',
        },
      ],
    },
  },
  en: {
    automobile: {
      title: 'Vehicle exports',
      intro:
        'We help you find a vehicle that fits your budget, review its condition and records, and coordinate its export to your destination.',
      services: [
        {
          title: 'Vehicle search',
          body:
            'Tell us your budget, preferred make and model, year range, mileage and must-have features. We look for matching vehicles and present the shortlisted options to you before any purchase decision is made.',
        },
        {
          title: 'Condition and records',
          body:
            'Before you buy, we gather photos, the available history, ownership documents and notes on the vehicle’s condition, so you can make your decision based on a clear and well-organized file.',
        },
        {
          title: 'Export coordination',
          body:
            'Depending on the destination country, we work with carriers to coordinate pickup, transport to the port and the export paperwork, then keep you informed at every step until the vehicle ships.',
        },
      ],
    },
    digital: {
      title: 'Digital services',
      intro:
        'We help your team cut down on repetitive tasks, track your key metrics and make better everyday use of your digital tools.',
      services: [
        {
          title: 'Process automation',
          body:
            'We review a repetitive task with you, such as entering orders or following up on invoices, then automate it using your existing tools and document each step of the new workflow.',
        },
        {
          title: 'Dashboards',
          body:
            'We bring together data from your spreadsheets and software into a clear dashboard showing your sales, turnaround times or inventory, so you can track your key metrics without compiling reports by hand.',
        },
        {
          title: 'Tool training',
          body:
            'We train your team on the tools you use or plan to adopt, such as spreadsheets, customer management software or AI assistants, with practical examples drawn from your own daily tasks.',
        },
      ],
    },
  },
} as const satisfies DivisionsByLocale;
