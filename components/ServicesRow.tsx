import Image from 'next/image';
import type { Locale } from '@/lib/content';
import styles from './ServicesRow.module.css';

/** Proposals for the row under the services scene, shown with ?rangee=a, b or c until the owner chooses. */
export type RowOption = 'a' | 'b' | 'c';
export function rowOption(value: string | string[] | undefined): RowOption | undefined {
  return value === 'a' || value === 'b' || value === 'c' ? value : undefined;
}

type Item = { file: string; title: string; body: string; alt: string };
const work: Record<Locale, { label: string; note: string; items: Item[] }> = {
  fr: {
    label: 'Exemples de notre travail',
    note: 'Exemples illustrés avec des données fictives.',
    items: [
      {
        file: 'assistant-fr',
        title: 'Posez la question, l’assistant répond',
        body: 'Il lit vos données Odoo, avec les droits que vous décidez.',
        alt: 'Un écran où l’on demande « Quelles commandes sont en retard ? » ; l’assistant répond avec trois commandes fictives lues dans Odoo.',
      },
      {
        file: 'etiquette-fr',
        title: 'Le prix change dans Odoo, l’étiquette suit',
        body: 'La tablette se met à jour sans réimpression.',
        alt: 'Le prix d’un produit fictif dans Odoo, relié à une étiquette électronique en magasin qui affiche le même prix.',
      },
      {
        file: 'portail-fr',
        title: 'Votre dossier dans l’espace client',
        body: 'Factures, heures et avancement au même endroit.',
        alt: 'L’espace client avec trois factures fictives, un graphique des heures et l’avancement d’un projet.',
      },
    ],
  },
  en: {
    label: 'Examples of our work',
    note: 'Illustrated examples with fictional data.',
    items: [
      {
        file: 'assistant-en',
        title: 'Ask the question, the assistant answers',
        body: 'It reads your Odoo data, with the permissions you decide.',
        alt: 'A screen where someone asks “Which orders are late?”; the assistant answers with three fictional orders read in Odoo.',
      },
      {
        file: 'etiquette-en',
        title: 'The price changes in Odoo, the label follows',
        body: 'The shelf updates without reprinting.',
        alt: 'The price of a fictional product in Odoo, linked to an electronic shelf label showing the same price.',
      },
      {
        file: 'portail-en',
        title: 'Your file in the client portal',
        body: 'Invoices, hours and progress in one place.',
        alt: 'The client portal with three fictional invoices, an hours chart and the progress of a project.',
      },
    ],
  },
};

const steps: { file: string; alt: Record<Locale, string> }[] = [
  { file: 'ecoute', alt: { fr: 'Deux chaises autour d’une table, deux tasses et un carnet de notes.', en: 'Two chairs at a table, two mugs and a notebook.' } },
  { file: 'propose', alt: { fr: 'Un plan écrit et signé, avec une étiquette de prix.', en: 'A written, signed plan with a price tag.' } },
  { file: 'livre', alt: { fr: 'Un colis livré, avec un casque de soutien posé dessus.', en: 'A delivered parcel with a support headset on top.' } },
];

function Visual({ file, alt }: { file: string; alt: string }) {
  return (
    <Image className={styles.visual} src={`/visuals/${file}.webp`} alt={alt} width={1600} height={1200} sizes="(max-width: 700px) 100vw, 380px" quality={70} />
  );
}

/** Option A: what CANA builds, in three pictures. */
export function ServicesRow({ locale }: { locale: Locale }) {
  const t = work[locale];
  return (
    <div className={'wrap ' + styles.row} id="rangee">
      <ul className={styles.list} aria-label={t.label}>
        {t.items.map((item) => (
          <li key={item.file}>
            <Visual file={item.file} alt={item.alt} />
            <div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className={styles.note}>{t.note}</p>
    </div>
  );
}

/** Option B: the picture of one step of the method. */
export function StepVisual({ index, locale }: { index: number; locale: Locale }) {
  return <Visual file={steps[index].file} alt={steps[index].alt[locale]} />;
}
