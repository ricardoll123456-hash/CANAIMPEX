import Image from 'next/image';
import type { Locale } from '@/lib/content';
import styles from './ServicesRow.module.css';

type Item = { file: string; title: string; body: string; alt: string };
const work: Record<Locale, { label: string; note: string; items: Item[] }> = {
  fr: {
    label: 'Exemples de notre travail',
    note: 'Note : données fictives',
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
    note: 'Note: fictional data',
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

function Visual({ file, alt }: { file: string; alt: string }) {
  return (
    <Image className={styles.visual} src={`/visuals/${file}.webp`} alt={alt} width={1600} height={1200} sizes="(max-width: 700px) 100vw, 380px" quality={70} />
  );
}

/** The asterisk leads to the note in the footer (ExamplesNote) and never leaves the last word of the title. */
function Title({ text, note }: { text: string; note: string }) {
  const last = text.lastIndexOf(' ') + 1;
  return (
    <h3>
      {text.slice(0, last)}
      <span className={styles.last}>
        {text.slice(last)}
        <a className={styles.asterisk} href="#note-exemples" aria-label={note}>
          *
        </a>
      </span>
    </h3>
  );
}

/** Under the services scene: what CANA builds, in three pictures. */
export function ServicesRow({ locale }: { locale: Locale }) {
  const t = work[locale];
  return (
    <div className={'wrap ' + styles.row}>
      <ul className={styles.list} aria-label={t.label}>
        {t.items.map((item) => (
          <li key={item.file}>
            <Visual file={item.file} alt={item.alt} />
            <div>
              <Title text={item.title} note={t.note} />
              <p>{item.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
