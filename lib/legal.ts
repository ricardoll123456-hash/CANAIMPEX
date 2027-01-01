import { email, type Locale } from './content';

export type LegalSection = { heading: string; paragraphs: string[]; items?: string[] };
export type LegalPage = { title: string; lead: string; sections: LegalSection[] };

// Both pages are general templates to be validated by legal counsel. They quote no price.
export const terms: Record<Locale, LegalPage> = {
  fr: {
    title: 'Conditions de service',
    lead: 'Ces conditions décrivent de façon générale comment Cana Impex Group inc. offre ses services numériques aux entreprises.',
    sections: [
      {
        heading: 'Services',
        paragraphs: [
          'Les services, leur portée et leur calendrier sont décrits dans une proposition écrite que vous acceptez avant le début des travaux. Cette proposition et le contrat signé font partie des présentes conditions.',
        ],
      },
      {
        heading: 'Prix et taxes',
        paragraphs: [
          'Le prix de votre forfait est fixe et mensuel. Il est indiqué dans votre proposition écrite. Les taxes applicables, dont la TPS et la TVQ, sont en sus.',
          'Les travaux qui dépassent la portée prévue font l’objet d’une proposition écrite distincte, acceptée avant d’être réalisée.',
        ],
      },
      {
        heading: 'Paiement',
        paragraphs: [
          'Le paiement est mensuel et se fait par l’intermédiaire de Stripe, par débit préautorisé ou par carte de crédit. Stripe traite les données de paiement ; Cana Impex Group inc. ne conserve pas les numéros de carte ni les numéros de compte complets.',
          'En cas de paiement refusé, nous vous en avisons et convenons avec vous d’un nouveau mode de paiement.',
        ],
      },
      {
        heading: 'Durée, renouvellement et résiliation',
        paragraphs: [
          'Le contrat est conclu pour une durée de 12 mois à compter de la date prévue à votre proposition.',
          'Un préavis écrit de 30 jours est requis pour mettre fin au contrat ou ne pas le renouveler, selon les modalités prévues à votre contrat.',
        ],
      },
      {
        heading: 'Vos responsabilités',
        paragraphs: ['Pour que nous puissions livrer les services prévus, vous vous engagez à :'],
        items: [
          'nous donner les accès et les renseignements nécessaires, dans les délais convenus ;',
          'désigner une personne-ressource dans votre entreprise ;',
          'détenir les licences des logiciels utilisés, dont Odoo, sauf entente contraire.',
        ],
      },
      {
        heading: 'Confidentialité et données',
        paragraphs: [
          'Chaque partie protège les renseignements confidentiels de l’autre. Les renseignements personnels sont traités selon notre politique de confidentialité et la loi applicable au Québec.',
        ],
      },
      {
        heading: 'Propriété intellectuelle',
        paragraphs: [
          'Vos données vous appartiennent. Les droits sur les livrables, les configurations et les outils sont précisés dans votre contrat.',
        ],
      },
      {
        heading: 'Responsabilité',
        paragraphs: [
          'Nous réalisons les services avec soin et selon les règles de l’art. Aucune mesure de sécurité informatique ne peut éliminer tout risque. Les limites de responsabilité applicables sont précisées dans votre contrat, dans la mesure permise par la loi.',
        ],
      },
      {
        heading: 'Droit applicable',
        paragraphs: [
          'Ces conditions sont régies par les lois en vigueur au Québec et les lois du Canada qui s’y appliquent.',
        ],
      },
      {
        heading: 'Nous joindre',
        paragraphs: [`Pour toute question sur ces conditions, écrivez-nous à ${email}.`],
      },
    ],
  },
  en: {
    title: 'Terms of service',
    lead: 'These terms describe, in general, how Cana Impex Group Inc. provides its digital services to businesses.',
    sections: [
      {
        heading: 'Services',
        paragraphs: [
          'The services, their scope and their schedule are set out in a written proposal that you accept before work begins. That proposal and the signed agreement form part of these terms.',
        ],
      },
      {
        heading: 'Pricing and taxes',
        paragraphs: [
          'Your plan has a fixed monthly price, stated in your written proposal. Applicable taxes, including GST and QST, are extra.',
          'Work beyond the agreed scope is covered by a separate written proposal, accepted before it is carried out.',
        ],
      },
      {
        heading: 'Payment',
        paragraphs: [
          'Payment is monthly and is processed through Stripe, by pre-authorized debit or credit card. Stripe processes payment data; Cana Impex Group Inc. does not store card numbers or full account numbers.',
          'If a payment is declined, we will let you know and agree with you on a new payment method.',
        ],
      },
      {
        heading: 'Term, renewal and termination',
        paragraphs: [
          'The agreement runs for 12 months from the date set out in your proposal.',
          'Written notice of 30 days is required to end the agreement or not renew it, as set out in your agreement.',
        ],
      },
      {
        heading: 'Your responsibilities',
        paragraphs: ['So that we can deliver the planned services, you agree to:'],
        items: [
          'give us the access and information we need, within the agreed timelines;',
          'name a contact person in your business;',
          'hold the licences for the software used, including Odoo, unless agreed otherwise.',
        ],
      },
      {
        heading: 'Confidentiality and data',
        paragraphs: [
          'Each party protects the other’s confidential information. Personal information is handled under our privacy policy and the law applicable in Québec.',
        ],
      },
      {
        heading: 'Intellectual property',
        paragraphs: [
          'Your data belongs to you. Rights to deliverables, configurations and tools are set out in your agreement.',
        ],
      },
      {
        heading: 'Liability',
        paragraphs: [
          'We perform the services with care and according to good practice. No IT security measure can remove all risk. The applicable limits of liability are set out in your agreement, to the extent permitted by law.',
        ],
      },
      {
        heading: 'Governing law',
        paragraphs: ['These terms are governed by the laws in force in Québec and the federal laws of Canada that apply there.'],
      },
      {
        heading: 'Contact us',
        paragraphs: [`For any question about these terms, write to us at ${email}.`],
      },
    ],
  },
};

export const privacy: Record<Locale, LegalPage> = {
  fr: {
    title: 'Politique de confidentialité',
    lead: 'Cette politique explique quels renseignements personnels Cana Impex Group inc. recueille, pourquoi, et comment vous pouvez exercer vos droits, conformément à la Loi sur la protection des renseignements personnels dans le secteur privé du Québec (Loi 25).',
    sections: [
      {
        heading: 'Responsable de la protection des renseignements personnels',
        paragraphs: [
          'Le responsable de la protection des renseignements personnels veille au respect de cette politique. À défaut d’une autre désignation, cette fonction est exercée par la personne ayant la plus haute autorité au sein de Cana Impex Group inc.',
          `Pour le joindre : ${email}, en indiquant « Protection des renseignements personnels » dans l’objet. Adresse postale : Gatineau (Québec), Canada, communiquée sur demande.`,
        ],
      },
      {
        heading: 'Renseignements que nous recueillons',
        paragraphs: ['Nous recueillons seulement les renseignements nécessaires :'],
        items: [
          'Ceux que vous nous envoyez : nom, courriel, entreprise et contenu de votre message.',
          'Pour nos clients : coordonnées des personnes-ressources et renseignements de facturation. Les données de paiement sont traitées par Stripe.',
          'Les données techniques de navigation enregistrées par notre hébergeur (adresse IP, type de navigateur, pages consultées), utilisées pour la sécurité et le bon fonctionnement du site.',
        ],
      },
      {
        heading: 'Témoins, stockage local et mesure d’audience',
        paragraphs: [
          'Au premier passage, une bannière vous demande votre choix. Rien de non essentiel ne se charge avant votre consentement explicite. Vous pouvez tout accepter, tout refuser ou choisir par catégorie.',
        ],
        items: [
          'Essentiels, toujours actifs : votre choix de témoins, gardé dans votre navigateur (stockage local « cana-consent ») pendant 6 mois ; et, si vous changez de langue pendant la rédaction d’une demande, votre brouillon, gardé au plus une minute puis effacé. Finalité : faire fonctionner le site et respecter votre choix.',
          'Mesure d’audience, seulement avec votre accord : Vercel Web Analytics et Vercel Speed Insights, qui ne déposent aucun témoin. Ils mesurent les pages consultées et la vitesse du site à partir de données regroupées, sans conserver votre adresse IP. Finalité : améliorer le contenu et la performance du site. Durée de conservation : celle prévue par le service de Vercel, à confirmer lors de la validation de ce modèle.',
          'Google Analytics 4, en option et seulement avec votre accord à la mesure d’audience : s’il est activé, il dépose les témoins « _ga » et « _ga_* » pour au plus 13 mois et utilise le mode consentement de Google. Finalité : statistiques de visite.',
          'Marketing : aucun outil de marketing n’est utilisé pour l’instant. S’il y en a un, il ne se chargera qu’avec votre accord.',
        ],
      },
      {
        heading: 'Retirer ou modifier votre consentement',
        paragraphs: [
          'Utilisez le lien « Gérer mes témoins » au bas de chaque page. Si vous retirez votre accord, les outils de mesure cessent de se charger et les témoins de Google Analytics sont supprimés. Votre choix est redemandé après 6 mois.',
        ],
      },
      {
        heading: 'Pourquoi nous les utilisons',
        paragraphs: [
          'Nous utilisons vos renseignements pour répondre à vos demandes, préparer une proposition, fournir et facturer nos services, et respecter nos obligations légales. Nous ne vendons pas vos renseignements.',
        ],
      },
      {
        heading: 'Consentement',
        paragraphs: [
          'En nous écrivant, vous consentez à ce que nous utilisions vos renseignements pour vous répondre. Vous pouvez retirer votre consentement en tout temps, sous réserve de nos obligations légales et contractuelles.',
        ],
      },
      {
        heading: 'Communication à des tiers',
        paragraphs: [
          'Nous communiquons des renseignements seulement aux fournisseurs dont nous avons besoin pour exercer nos activités (hébergement, messagerie, paiement et, avec votre accord, mesure d’audience), qui sont tenus de les protéger. Certains de ces fournisseurs peuvent conserver des renseignements à l’extérieur du Québec. Avant une telle communication, nous évaluons si les renseignements bénéficieront d’une protection adéquate.',
        ],
      },
      {
        heading: 'Conservation et sécurité',
        paragraphs: [
          'Nous conservons les renseignements le temps nécessaire aux fins indiquées ou exigé par la loi, puis nous les détruisons ou les anonymisons. Nous prenons des mesures de sécurité raisonnables, adaptées à leur sensibilité. En cas d’incident de confidentialité présentant un risque de préjudice sérieux, nous avisons les personnes concernées et la Commission d’accès à l’information.',
        ],
      },
      {
        heading: 'Vos droits',
        paragraphs: ['Vous pouvez en tout temps :'],
        items: [
          'demander l’accès aux renseignements que nous détenons sur vous ;',
          'les faire corriger s’ils sont inexacts, incomplets ou équivoques ;',
          'retirer votre consentement à leur utilisation ;',
          'demander la cessation de leur diffusion ou leur désindexation, lorsque la loi le permet ;',
          'demander qu’ils vous soient communiqués dans un format technologique structuré et couramment utilisé.',
        ],
      },
      {
        heading: 'Exercer vos droits ou porter plainte',
        paragraphs: [
          `Écrivez au responsable de la protection des renseignements personnels à ${email}. Nous répondons par écrit dans un délai de 30 jours. Si vous n’êtes pas satisfait de notre réponse, vous pouvez vous adresser à la Commission d’accès à l’information du Québec.`,
        ],
      },
      {
        heading: 'Modifications',
        paragraphs: [
          'Nous pouvons modifier cette politique. La date de la dernière mise à jour est indiquée en haut de la page.',
        ],
      },
    ],
  },
  en: {
    title: 'Privacy policy',
    lead: 'This policy explains what personal information Cana Impex Group Inc. collects, why, and how you can exercise your rights, in accordance with Québec’s Act respecting the protection of personal information in the private sector (Law 25).',
    sections: [
      {
        heading: 'Person in charge of the protection of personal information',
        paragraphs: [
          'The person in charge of the protection of personal information oversees compliance with this policy. Unless another person is designated, this role is held by the person with the highest authority at Cana Impex Group Inc.',
          `To reach them: ${email}, with “Protection of personal information” in the subject line. Mailing address: Gatineau, Québec, Canada, provided on request.`,
        ],
      },
      {
        heading: 'Information we collect',
        paragraphs: ['We only collect the information we need:'],
        items: [
          'What you send us: name, email, company and the content of your message.',
          'For our clients: contact details of the people we work with and billing information. Payment data is processed by Stripe.',
          'Technical browsing data recorded by our hosting provider (IP address, browser type, pages visited), used for security and to keep the site running.',
        ],
      },
      {
        heading: 'Cookies, local storage and audience measurement',
        paragraphs: [
          'On your first visit, a banner asks for your choice. Nothing non-essential loads before your explicit consent. You can accept all, reject all or choose by category.',
        ],
        items: [
          'Essential, always active: your cookie choice, kept in your browser (local storage “cana-consent”) for 6 months; and, if you switch languages while writing a request, your draft, kept for at most one minute then deleted. Purpose: to run the site and respect your choice.',
          'Audience measurement, only with your consent: Vercel Web Analytics and Vercel Speed Insights, which set no cookies. They measure the pages viewed and the speed of the site from aggregated data, without storing your IP address. Purpose: to improve the site’s content and performance. Retention: as provided by Vercel’s service, to be confirmed when this template is validated.',
          'Google Analytics 4, optional and only with your consent to audience measurement: if enabled, it sets the “_ga” and “_ga_*” cookies for at most 13 months and uses Google’s Consent Mode. Purpose: visit statistics.',
          'Marketing: no marketing tool is used for now. If one is added, it will only load with your consent.',
        ],
      },
      {
        heading: 'Withdrawing or changing your consent',
        paragraphs: [
          'Use the “Manage cookies” link at the bottom of every page. If you withdraw your consent, measurement tools stop loading and Google Analytics cookies are deleted. You are asked again after 6 months.',
        ],
      },
      {
        heading: 'Why we use it',
        paragraphs: [
          'We use your information to answer your requests, prepare a proposal, provide and bill our services, and meet our legal obligations. We do not sell your information.',
        ],
      },
      {
        heading: 'Consent',
        paragraphs: [
          'By writing to us, you consent to our using your information to reply. You may withdraw your consent at any time, subject to our legal and contractual obligations.',
        ],
      },
      {
        heading: 'Sharing with third parties',
        paragraphs: [
          'We only share information with the suppliers we need to run our business (hosting, email, payment and, with your consent, audience measurement), who are required to protect it. Some of these suppliers may store information outside Québec. Before any such transfer, we assess whether the information will be adequately protected.',
        ],
      },
      {
        heading: 'Retention and security',
        paragraphs: [
          'We keep information for as long as needed for the stated purposes or as required by law, then destroy or anonymize it. We apply reasonable security measures suited to its sensitivity. If a confidentiality incident presents a risk of serious injury, we notify the people concerned and the Commission d’accès à l’information.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: ['At any time, you may:'],
        items: [
          'ask to access the information we hold about you;',
          'have it corrected if it is inaccurate, incomplete or ambiguous;',
          'withdraw your consent to its use;',
          'ask us to stop disseminating it or to de-index it, where the law allows;',
          'ask for it in a structured, commonly used technological format.',
        ],
      },
      {
        heading: 'Exercising your rights or filing a complaint',
        paragraphs: [
          `Write to the person in charge of the protection of personal information at ${email}. We reply in writing within 30 days. If you are not satisfied with our answer, you may contact the Commission d’accès à l’information du Québec.`,
        ],
      },
      {
        heading: 'Changes',
        paragraphs: ['We may update this policy. The date of the latest update appears at the top of the page.'],
      },
    ],
  },
};
