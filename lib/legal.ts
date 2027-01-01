import { email, type Locale } from './content';

export type LegalSection = { heading: string; paragraphs: string[]; items?: string[] };
/** `updated`: the page's own revision date, when it differs from the one in lib/content.ts. */
export type LegalPage = { title: string; lead: string; updated?: string; sections: LegalSection[] };

// Both pages are general templates to be validated by legal counsel. They quote no price.
export const terms: Record<Locale, LegalPage> = {
  fr: {
    title: 'Conditions de service',
    lead: 'Ces conditions décrivent de façon générale comment Cana Impex Group inc. offre ses services numériques aux entreprises.',
    sections: [
      {
        heading: 'Services',
        paragraphs: [
          'Nos services sont réservés aux entreprises et aux organisations ; ils ne sont pas offerts aux consommateurs. Les services, leur portée, leur prix et leur calendrier sont décrits dans une proposition écrite, puis dans un contrat que vous signez avant le début des travaux. Votre contrat signé l’emporte sur ces conditions et sur tout autre contenu du site.',
        ],
      },
      {
        heading: 'Prix et taxes',
        paragraphs: [
          'Le prix de votre forfait est mensuel. Il est fixé par écrit dans votre contrat, qui dit aussi si et comment il peut changer. Les taxes applicables, dont la TPS et la TVQ, sont en sus.',
          'Les travaux qui dépassent la portée prévue font l’objet d’une proposition écrite distincte, acceptée avant d’être réalisée.',
        ],
      },
      {
        heading: 'Paiement',
        paragraphs: [
          'Le paiement est mensuel et se fait par l’intermédiaire de Stripe, par débit préautorisé ou par carte de crédit. Stripe traite les données de paiement ; Cana Impex Group inc. ne conserve pas les numéros de carte ni les numéros de compte complets.',
          'En cas de paiement refusé, nous vous en avisons et convenons avec vous d’un autre moyen ; les autres conséquences d’un retard sont prévues à votre contrat.',
        ],
      },
      {
        heading: 'Durée, renouvellement et résiliation',
        paragraphs: [
          'La durée, le renouvellement, le préavis et les conditions d’une fin anticipée sont écrits dans votre contrat. Vous les connaissez avant de signer.',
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
        heading: 'Utilisation du site',
        paragraphs: [
          'Le contenu de ce site appartient à Cana Impex Group inc. ou à ses concédants. Vous pouvez le consulter et le partager par un lien. Toute copie à des fins commerciales demande notre accord écrit.',
          'Les renseignements du site sont généraux. Seuls votre proposition écrite et votre contrat signé engagent Cana Impex Group inc.',
          'Odoo est une marque d’Odoo S.A. Cana Impex Group inc. est un fournisseur indépendant : elle n’est ni partenaire officiel d’Odoo S.A. ni affiliée à celle-ci. Les autres marques appartiennent à leurs titulaires.',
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
        paragraphs: [`Pour toute question sur ces conditions, écrivez-nous à ${email}.`, 'Cana Impex Group inc. · NEQ 1182590993'],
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
          'Our services are for businesses and organizations only; they are not offered to consumers. The services, their scope, price and schedule are set out in a written proposal, then in an agreement you sign before work begins. Your signed agreement prevails over these terms and over any other content of this website.',
        ],
      },
      {
        heading: 'Pricing and taxes',
        paragraphs: [
          'Your plan has a monthly price. It is set in writing in your agreement, which also states whether and how it may change. Applicable taxes, including GST and QST, are extra.',
          'Work beyond the agreed scope is covered by a separate written proposal, accepted before it is carried out.',
        ],
      },
      {
        heading: 'Payment',
        paragraphs: [
          'Payment is monthly and is processed through Stripe, by pre-authorized debit or credit card. Stripe processes payment data; Cana Impex Group Inc. does not store card numbers or full account numbers.',
          'If a payment is declined, we will let you know and agree with you on another method; other consequences of late payment are set out in your agreement.',
        ],
      },
      {
        heading: 'Term, renewal and termination',
        paragraphs: [
          'The term, renewal, notice and early-termination conditions are set out in your agreement. You know them before you sign.',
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
        heading: 'Use of the website',
        paragraphs: [
          'The content of this website belongs to Cana Impex Group Inc. or its licensors. You may view it and share it by link. Any copying for commercial purposes requires our written consent.',
          'The information on this website is general. Only your written proposal and your signed agreement are binding on Cana Impex Group Inc.',
          'Odoo is a trademark of Odoo S.A. Cana Impex Group Inc. is an independent provider, neither an official partner of nor affiliated with Odoo S.A. Other trademarks belong to their respective owners.',
        ],
      },
      {
        heading: 'Governing law',
        paragraphs: ['These terms are governed by the laws in force in Québec and the federal laws of Canada that apply there.'],
      },
      {
        heading: 'Contact us',
        paragraphs: [`For any question about these terms, write to us at ${email}.`, 'Cana Impex Group Inc. · NEQ 1182590993'],
      },
    ],
  },
};

export const privacy: Record<Locale, LegalPage> = {
  fr: {
    title: 'Politique de confidentialité',
    updated: 'Dernière mise à jour : janvier 2027',
    lead: 'Cette politique explique quels renseignements personnels Cana Impex Group inc. recueille, pourquoi, et comment vous pouvez exercer vos droits, conformément à la Loi sur la protection des renseignements personnels dans le secteur privé du Québec et, pour les personnes à l’extérieur du Québec, à la loi fédérale (LPRPDE).',
    sections: [
      {
        heading: 'Responsable de la protection des renseignements personnels',
        paragraphs: [
          'Le secrétaire de Cana Impex Group inc. est responsable de la protection des renseignements personnels. Il veille au respect de cette politique.',
          `Courriel : ${email}, avec « Protection des renseignements personnels » dans l’objet.`,
        ],
      },
      {
        heading: 'Renseignements que nous recueillons',
        paragraphs: ['Nous recueillons seulement les renseignements nécessaires :'],
        items: [
          'Ceux que vous nous envoyez : nom, courriel, entreprise et contenu de votre message.',
          'Pour nos clients : coordonnées des personnes-ressources et renseignements de facturation. Les données de paiement sont traitées par Stripe.',
          'Quand vous utilisez l’espace client (portail.canaimpex.com) : votre courriel de connexion, votre mot de passe (nous n’en conservons qu’une empreinte, jamais le mot de passe lui-même), vos réglages de double authentification, vos demandes de soutien et un journal des connexions (date, adresse IP, appareil), pour la sécurité de votre compte. Un témoin de session vous garde connecté.',
          'Pendant nos services : nous pouvons avoir accès aux renseignements personnels contenus dans les systèmes de nos clients. Nous les traitons alors seulement pour le compte du client, selon notre contrat avec lui.',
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
          'Mesure d’audience, seulement avec votre accord : Vercel Web Analytics et Vercel Speed Insights, qui ne déposent aucun témoin. Ils mesurent les pages consultées et la vitesse du site à partir de données regroupées, sans conserver votre adresse IP. Finalité : améliorer le contenu et la performance du site. Durée de conservation : celle prévue par le service de Vercel. Selon Vercel, ces données ne permettent pas de vous identifier.',
          'Google Analytics n’est pas utilisé.',
          'Marketing : aucun outil de marketing n’est utilisé pour l’instant. S’il y en a un, il ne se chargera qu’avec votre accord.',
        ],
      },
      {
        heading: 'Retirer ou modifier votre consentement',
        paragraphs: [
          'Utilisez le lien « Gérer mes témoins » au bas de chaque page. Si vous retirez votre accord, les outils de mesure cessent de se charger. Votre choix est redemandé après 6 mois.',
        ],
      },
      {
        heading: 'Pourquoi nous les utilisons',
        paragraphs: [
          'Nous utilisons vos renseignements pour répondre à vos demandes, préparer une proposition, fournir et facturer nos services, et respecter nos obligations légales. Nous ne vendons pas vos renseignements. Nous ne vous envoyons pas de courriels de promotion sans votre consentement.',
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
          'Les données de l’espace client sont hébergées sur le serveur de Cana Impex Group inc., au Québec. Une copie de sauvegarde chiffrée est aussi conservée sur Google Drive et peut donc se trouver à l’extérieur du Québec.',
          'Nous communiquons des renseignements seulement aux fournisseurs dont nous avons besoin pour exercer nos activités. Ces fournisseurs peuvent conserver des renseignements à l’extérieur du Québec :',
        ],
        items: [
          'Vercel (États-Unis) : hébergement du site et, avec votre accord, mesure d’audience.',
          'Cloudflare (États-Unis) : acheminement des courriels et protection de l’espace client.',
          'Google (États-Unis) : messagerie et copies de sauvegarde chiffrées.',
          'Stripe (États-Unis et Canada) : paiements.',
        ],
      },
      {
        heading: 'Conservation et sécurité',
        paragraphs: [
          'Nous prenons des mesures de sécurité raisonnables, adaptées à la sensibilité des renseignements. En cas d’incident de confidentialité présentant un risque de préjudice sérieux, nous avisons avec diligence les personnes concernées et la Commission d’accès à l’information.',
          'Nous conservons les renseignements pendant les durées suivantes, puis nous les détruisons de façon sécuritaire ou les anonymisons selon la loi :',
        ],
        items: [
          'Demande sans suite : 2 ans après le dernier échange.',
          'Client : pendant le contrat, puis 6 ans après la fin de l’année d’imposition visée.',
          'Journal des connexions à l’espace client : 12 mois.',
          'Autres renseignements : le temps nécessaire aux fins indiquées ou exigé par la loi.',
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
          `Écrivez au responsable de la protection des renseignements personnels à ${email}. Nous répondons par écrit dans un délai de 30 jours. Si vous n’êtes pas satisfait de notre réponse, vous pouvez vous adresser à la Commission d’accès à l’information du Québec ou, si vous êtes à l’extérieur du Québec, au Commissariat à la protection de la vie privée du Canada.`,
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
    updated: 'Last updated: January 2027',
    lead: 'This policy explains what personal information Cana Impex Group Inc. collects, why, and how you can exercise your rights, in accordance with Québec’s Act respecting the protection of personal information in the private sector and, for people outside Québec, the federal law (PIPEDA).',
    sections: [
      {
        heading: 'Person in charge of the protection of personal information',
        paragraphs: [
          'The Secretary of Cana Impex Group Inc. is in charge of the protection of personal information and oversees compliance with this policy.',
          `Email: ${email}, with “Protection of personal information” in the subject line.`,
        ],
      },
      {
        heading: 'Information we collect',
        paragraphs: ['We only collect the information we need:'],
        items: [
          'What you send us: name, email, company and the content of your message.',
          'For our clients: contact details of the people we work with and billing information. Payment data is processed by Stripe.',
          'When you use the client area (portail.canaimpex.com): your login email, your password (we keep only a hash, never the password itself), your two-factor settings, your support requests and a sign-in log (date, IP address, device), to keep your account secure. A session cookie keeps you signed in.',
          'During our services: we may have access to personal information held in our clients’ systems. We handle it only on the client’s behalf, under our agreement with them.',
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
          'Audience measurement, only with your consent: Vercel Web Analytics and Vercel Speed Insights, which set no cookies. They measure the pages viewed and the speed of the site from aggregated data, without storing your IP address. Purpose: to improve the site’s content and performance. Retention: as provided by Vercel’s service. According to Vercel, this data does not identify you.',
          'Google Analytics is not used.',
          'Marketing: no marketing tool is used for now. If one is added, it will only load with your consent.',
        ],
      },
      {
        heading: 'Withdrawing or changing your consent',
        paragraphs: [
          'Use the “Manage cookies” link at the bottom of every page. If you withdraw your consent, measurement tools stop loading. You are asked again after 6 months.',
        ],
      },
      {
        heading: 'Why we use it',
        paragraphs: [
          'We use your information to answer your requests, prepare a proposal, provide and bill our services, and meet our legal obligations. We do not sell your information. We do not send you promotional emails without your consent.',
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
          'Client area data is hosted on Cana Impex Group Inc.’s server in Québec. An encrypted backup copy is also kept on Google Drive and may therefore be located outside Québec.',
          'We only share information with the suppliers we need to run our business. These suppliers may store information outside Québec:',
        ],
        items: [
          'Vercel (United States): website hosting and, with your consent, audience measurement.',
          'Cloudflare (United States): email routing and protection of the client area.',
          'Google (United States): email and encrypted backup copies.',
          'Stripe (United States and Canada): payments.',
        ],
      },
      {
        heading: 'Retention and security',
        paragraphs: [
          'We apply reasonable security measures suited to the sensitivity of the information. If a confidentiality incident presents a risk of serious injury, we promptly notify the people concerned and the Commission d’accès à l’information.',
          'We keep information for the following periods, then securely destroy or anonymize it as the law provides:',
        ],
        items: [
          'Request that goes no further: 2 years after our last exchange.',
          'Client: for the term of the agreement, then 6 years after the end of the tax year concerned.',
          'Client area sign-in log: 12 months.',
          'Other information: as long as needed for the stated purposes or as required by law.',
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
          `Write to the person in charge of the protection of personal information at ${email}. We reply in writing within 30 days. If you are not satisfied with our answer, you may contact the Commission d’accès à l’information du Québec or, if you are outside Québec, the Office of the Privacy Commissioner of Canada.`,
        ],
      },
      {
        heading: 'Changes',
        paragraphs: ['We may update this policy. The date of the latest update appears at the top of the page.'],
      },
    ],
  },
};
