/**
 * Text of the Odoo page, in French only for now (see routes.odoo in lib/content.ts).
 * Every statement here is confirmed elsewhere on the site or by the owner: no version, response time, number of
 * projects or result is given until it is known.
 */
export const odooPage = {
  title: 'Soutien et intégration Odoo',
  accent: 'à Gatineau',
  lead: 'Implantation, configuration et soutien d’Odoo pour les PME de la Région de la capitale nationale, avec un seul interlocuteur et un prix mensuel par écrit.',
  independent: 'Entreprise indépendante, non partenaire officielle d’Odoo.',
  startLabel: 'Votre point de départ',
  startTitle: 'Nouveau ou déjà en place,',
  startAccent: 'on part de votre réalité.',
  starts: [
    {
      title: 'Vous n’avez pas encore Odoo',
      body: 'On regarde d’abord comment vous vendez, achetez, facturez et suivez votre inventaire. Vous recevez ensuite un plan d’implantation écrit, qui dit quels modules installer et dans quel ordre.',
    },
    {
      title: 'Vous utilisez déjà Odoo',
      body: 'On part de votre configuration actuelle : ce qui fonctionne, ce qui bloque et ce qui manque, même si une autre firme a commencé le projet. Le soutien couvre ensuite vos questions, les corrections et les améliorations.',
    },
  ],
  includesLabel: 'Ce qui est compris',
  includesTitle: 'Vos ventes, votre inventaire et votre comptabilité,',
  includesAccent: 'au même endroit.',
  includesLead:
    'Odoo regroupe la vente, l’inventaire, la comptabilité et la clientèle dans un seul logiciel. Nous l’adaptons à votre façon de travailler.',
  stepsLabel: 'Le déroulement',
  stepsTitle: 'De la première rencontre',
  stepsAccent: 'au soutien.',
  steps: [
    {
      title: 'On se rencontre',
      body: 'Vous montrez comment vous travaillez et ce qui vous fait perdre du temps. La rencontre peut se faire en personne, à Gatineau ou à Ottawa.',
    },
    {
      title: 'On écrit le plan',
      body: 'Les modules, les données à migrer, les branchements, le calendrier et le prix sont par écrit avant de commencer.',
    },
    {
      title: 'On configure et on migre',
      body: 'Nous configurons les modules, migrons vos données et branchons vos autres outils, selon le plan.',
    },
    {
      title: 'On forme et on reste',
      body: 'Vos employés apprennent sur leurs tâches réelles. Le soutien continue après la mise en service.',
    },
  ],
  questionsLabel: 'Bon à savoir',
  questionsTitle: 'Avant de commencer,',
  questionsAccent: 'les réponses claires.',
  questions: [
    {
      question: 'Êtes-vous un partenaire officiel d’Odoo ?',
      answer:
        'Non. Cana Impex Group inc. est une entreprise indépendante. Elle n’est ni partenaire officielle d’Odoo ni certifiée par Odoo.',
    },
    {
      question: 'Pouvez-vous reprendre un projet commencé par une autre firme ?',
      answer:
        'Oui. On regarde ensemble ce qui est en place et ce qui reste à faire, puis vous recevez un plan écrit pour la suite.',
    },
    {
      question: 'Avec quels hébergements Odoo travaillez-vous ?',
      answer: 'Odoo.sh, ou votre propre serveur, y compris avec Odoo Community.',
    },
    {
      question: 'Combien coûte le service ?',
      answer:
        'Le prix de votre forfait est mensuel. Il dépend des services choisis et il est fixé par écrit dans votre contrat, qui dit aussi si et comment il peut changer. Les taxes sont en sus.',
    },
    {
      question: 'Qui détient les licences Odoo ?',
      answer: 'Votre entreprise, sauf entente contraire. Vos données vous appartiennent.',
    },
    {
      question: 'Quelle est la durée du contrat ?',
      answer:
        'La durée, le renouvellement, le préavis et les conditions d’une fin anticipée sont écrits dans votre contrat. Vous les connaissez avant de signer.',
    },
  ],
} as const;
