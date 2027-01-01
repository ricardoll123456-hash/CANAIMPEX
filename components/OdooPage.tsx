import Link from 'next/link';
import { Check } from 'lucide-react';
import { CallToAction, Heading, PageHead, Pill, SectionPhoto } from '@/components/Pages';
import { copy, href, services } from '@/lib/content';
import { photos, servicePhotos } from '@/lib/images';
import { odooPage as t } from '@/lib/odoo';
import { odooStructuredData } from '@/lib/structured-data';

const locale = 'fr';
const contact = href(locale, 'contact') + '?service=odoo';

export function OdooPage() {
  return (
    <main id="main">
      <PageHead
        title={t.title}
        accent={t.accent}
        lead={t.lead}
        photo={photos.museumOfHistory}
        locale={locale}
        above={
          <nav className="breadcrumb" aria-label="Fil d’Ariane">
            <Link href={href(locale)}>{copy[locale].home}</Link>
            <span aria-hidden="true">/</span>
            <Link href={href(locale, 'services')}>{copy[locale].services}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{services[locale].odoo.title}</span>
          </nav>
        }
      >
        <div className="buttons">
          <Pill to={contact}>{copy[locale].talk}</Pill>
        </div>
        <p className="head-note">{t.independent}</p>
      </PageHead>

      <section className="section" aria-labelledby="start-title">
        <div className="wrap">
          <span className="label">{t.startLabel}</span>
          <Heading id="start-title" text={t.startTitle} accent={t.startAccent} />
          <ul className="cards pair">
            {t.starts.map((start) => (
              <li className="card" key={start.title}>
                <h3>{start.title}</h3>
                <p>{start.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section tinted" aria-labelledby="includes-title">
        <div className="wrap with-photo-column">
          <div>
            <span className="label">{t.includesLabel}</span>
            <Heading id="includes-title" text={t.includesTitle} accent={t.includesAccent} />
            <p className="section-lead">{t.includesLead}</p>
            <ul className="checklist plain">
              {services[locale].odoo.includes.map((item) => (
                <li key={item}>
                  <Check size={20} strokeWidth={1.75} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <SectionPhoto photo={servicePhotos.odoo} locale={locale} sizes="(max-width: 980px) 92vw, 556px" />
        </div>
      </section>

      <section className="section" aria-labelledby="steps-title">
        <div className="wrap">
          <span className="label">{t.stepsLabel}</span>
          <Heading id="steps-title" text={t.stepsTitle} accent={t.stepsAccent} />
          <ol className="steps four">
            {t.steps.map((step, index) => (
              <li key={step.title}>
                <span className="step-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section tinted" aria-labelledby="questions-title">
        <div className="wrap">
          <span className="label">{t.questionsLabel}</span>
          <Heading id="questions-title" text={t.questionsTitle} accent={t.questionsAccent} />
          <ul className="cards pair">
            {t.questions.map(({ question, answer }) => (
              <li className="card" key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallToAction locale={locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: odooStructuredData() }} />
    </main>
  );
}
