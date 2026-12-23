import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  Blocks,
  Check,
  GraduationCap,
  Mail,
  MapPin,
  Megaphone,
  MessagesSquare,
  ScanBarcode,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import {
  copy,
  email,
  href,
  serviceIds,
  services,
  testimonial,
  type Locale,
  type ServiceId,
} from '@/lib/content';
import { photos, servicePhotos, workPhotos, type Photo } from '@/lib/images';
import type { LegalPage } from '@/lib/legal';
import { ProjectForm } from '@/components/ProjectForm';
import { ServicesRow, StepVisual, type RowOption } from '@/components/ServicesRow';
import { ServicesScene } from '@/components/ServicesScene';
import sceneStyles from '@/components/ServicesScene.module.css';

type Language = { locale: Locale };
const stroke = 1.75;
/** Delivered quality for every photo: AVIF or WebP from next/image. */
const quality = 70;

/** Full-bleed background photo of a banner; only the page's main banner is preloaded. */
function BannerPhoto({ photo, locale }: { photo: Photo; locale: Locale }) {
  return (
    <Image
      className="banner-photo"
      src={photo.src}
      alt={photo.alt[locale]}
      fill
      preload
      fetchPriority="high"
      sizes="100vw"
      quality={quality}
    />
  );
}

/** Photo inside the page, below the fold: lazy-loaded, sized to its column. */
function SectionPhoto({ photo, locale, sizes, className = 'photo' }: { photo: Photo; locale: Locale; sizes: string; className?: string }) {
  return (
    <Image
      className={className}
      src={photo.src}
      alt={photo.alt[locale]}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      quality={quality}
    />
  );
}

const icons: Record<ServiceId, LucideIcon> = {
  odoo: Blocks,
  ia: MessagesSquare,
  formation: GraduationCap,
  cyber: ShieldCheck,
  magasin: ScanBarcode,
  marketing: Megaphone,
};

/** Pill button with the brand arrow. */
export function Pill({
  to,
  children,
  variant = 'primary',
}: {
  to: string;
  children: React.ReactNode;
  variant?: 'primary' | 'ghost' | 'light';
}) {
  return (
    <Link className={'pill ' + variant} href={to}>
      {children}
      <ArrowUpRight size={18} strokeWidth={stroke} aria-hidden="true" />
    </Link>
  );
}

function Heading({
  level = 2,
  text,
  accent,
  id,
}: {
  level?: 1 | 2;
  text: string;
  accent: string;
  id?: string;
}) {
  const Tag = level === 1 ? 'h1' : 'h2';
  return (
    <Tag id={id}>
      {text} <em>{accent}</em>
    </Tag>
  );
}

export function Home({ locale, row }: Language & { row?: RowOption }) {
  const t = copy[locale];
  const quote = testimonial[locale];
  return (
    <main id="main">
      <section className="hero">
        <BannerPhoto photo={photos.parliamentFromGatineau} locale={locale} />
        <div className="wrap hero-text">
          <h1>
            {t.slogan} <em>{t.sloganAccent}</em>
          </h1>
          <p className="hero-lead">{t.lead}</p>
          <div className="buttons">
            <Pill to={href(locale, 'contact')}>{t.talk}</Pill>
            <Pill to={href(locale, 'home', 'prix')} variant="light">
              {t.seePlans}
            </Pill>
          </div>
          <p className="hero-support">
            <MapPin size={16} strokeWidth={stroke} aria-hidden="true" />
            {t.location} · {t.support}
          </p>
        </div>
      </section>

      <section
        className="section"
        aria-labelledby="services-title"
        style={row === 'b' || row === 'c' ? { paddingBottom: 0 } : undefined}
      >
        <div className="wrap">
          <span className="label">{t.servicesLabel}</span>
          <Heading id="services-title" text={t.servicesTitle} accent={t.servicesAccent} />
          <p className="section-lead">{t.servicesLead}</p>
        </div>
        <ServicesScene key={locale}>
          <ul className={'services-grid ' + sceneStyles.list}>
            {serviceIds.map((id, index) => {
              const Icon = icons[id];
              const service = services[locale][id];
              return (
                <li
                  className={sceneStyles.item}
                  key={id}
                  data-active={index === 0 ? '' : undefined}
                  style={{ '--i': index } as React.CSSProperties}
                >
                  <Icon size={28} strokeWidth={stroke} aria-hidden="true" className={sceneStyles.icon} />
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <Link className={sceneStyles.link} href={href(locale, 'services', id)}>
                    {t.learnMore}
                    <span className="visually-hidden">{(locale === 'fr' ? '\u00a0: ' : ': ') + service.title}</span>
                    <ArrowUpRight size={16} strokeWidth={stroke} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </ServicesScene>
        {row === 'a' && <ServicesRow locale={locale} />}
        {!row && (
          <div className="wrap">
            <ul className="photo-strip">
              {workPhotos.map((photo) => (
                <li key={photo.src}>
                  <SectionPhoto photo={photo} locale={locale} sizes="(max-width: 640px) 100vw, 380px" />
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="section tinted" id="methode" aria-labelledby="method-title">
        <div className="wrap">
          <span className="label">{t.methodLabel}</span>
          <Heading id="method-title" text={t.methodTitle} accent={t.methodAccent} />
          <ol className="steps">
            {t.steps.map((step, index) => (
              <li key={step.title} className={row === 'b' ? 'with-visual' : undefined}>
                {row === 'b' && <StepVisual index={index} locale={locale} />}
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

      <section className="section" id="prix" aria-labelledby="price-title">
        <div className="wrap price">
          <div>
            <span className="label">{t.priceLabel}</span>
            <Heading id="price-title" text={t.priceTitle} accent={t.priceAccent} />
            <p className="section-lead">{t.priceLead}</p>
            <div className="buttons">
              <Pill to={href(locale, 'contact')}>{t.priceCta}</Pill>
              <Link className="text-link" href={href(locale, 'terms')}>
                {t.readTerms}
              </Link>
            </div>
          </div>
          <ul className="card checklist">
            {t.pricePoints.map((point) => (
              <li key={point}>
                <Check size={20} strokeWidth={stroke} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Testimonial slot: rendered only once a real client agrees to be quoted. */}
      {quote && (
        <section className="section tinted" aria-label={locale === 'fr' ? 'Témoignage' : 'Testimonial'}>
          <figure className="wrap testimonial">
            <blockquote>{quote.quote}</blockquote>
            <figcaption>{quote.author}</figcaption>
          </figure>
        </section>
      )}

      <PhotoBand photo={photos.gatineauParkAutumn} locale={locale} />

      <CallToAction locale={locale} />
    </main>
  );
}

/** Wide landscape between two sections, with a short caption. */
function PhotoBand({ photo, locale }: { photo: Photo; locale: Locale }) {
  return (
    <figure className="photo-band">
      <SectionPhoto photo={photo} locale={locale} sizes="100vw" className="photo-band-image" />
      {photo.caption && <figcaption>{photo.caption[locale]}</figcaption>}
    </figure>
  );
}

export function CallToAction({ locale }: Language) {
  const t = copy[locale];
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="wrap cta-inner">
        <Heading id="cta-title" text={t.ctaTitle} accent={t.ctaAccent} />
        <p>{t.ctaLead}</p>
        <Pill to={href(locale, 'contact')}>{t.talk}</Pill>
      </div>
    </section>
  );
}

function PageHead({
  title,
  accent,
  lead,
  photo,
  locale,
}: {
  title: string;
  accent?: string;
  lead: string;
  photo?: Photo;
  locale?: Locale;
}) {
  return (
    <section className={photo ? 'page-head with-photo' : 'page-head'}>
      {photo && locale && <BannerPhoto photo={photo} locale={locale} />}
      <div className="wrap">
        {accent ? <Heading level={1} text={title} accent={accent} /> : <h1>{title}</h1>}
        <p>{lead}</p>
      </div>
    </section>
  );
}

export function ServicesPage({ locale }: Language) {
  const t = copy[locale];
  return (
    <main id="main">
      <PageHead title={t.servicesPageTitle} lead={t.servicesPageLead} photo={photos.servers} locale={locale} />
      <div className="wrap service-list">
        {serviceIds.map((id) => {
          const Icon = icons[id];
          const service = services[locale][id];
          return (
            <section className="card service-block" id={id} key={id} aria-labelledby={id + '-title'}>
              <SectionPhoto
                photo={servicePhotos[id]}
                locale={locale}
                sizes="(max-width: 640px) 100vw, (max-width: 1220px) 92vw, 1100px"
                className="photo service-photo"
              />
              <div>
                <Icon size={32} strokeWidth={stroke} aria-hidden="true" className="card-icon" />
                <h2 id={id + '-title'}>{service.title}</h2>
                {service.subtitle && <p className="service-subtitle">{service.subtitle}</p>}
                <p>{service.intro}</p>
                <p className="benefit">{service.benefit}</p>
              </div>
              <div>
                <h3>{t.includes}</h3>
                <ul className="checklist plain">
                  {service.includes.map((item) => (
                    <li key={item}>
                      <Check size={20} strokeWidth={stroke} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Pill to={href(locale, 'contact') + '?service=' + id} variant="ghost">
                  {t.askAbout}
                </Pill>
              </div>
            </section>
          );
        })}
      </div>
      <CallToAction locale={locale} />
    </main>
  );
}

export function About({ locale }: Language) {
  const t = copy[locale];
  return (
    <main id="main">
      <PageHead title={t.aboutTitle} accent={t.aboutAccent} lead={t.aboutLead} photo={photos.museumOfHistory} locale={locale} />
      <section className="section">
        <div className="wrap about-grid">
          <div className="card">
            <span className="label">{t.missionLabel}</span>
            <p className="statement">{t.mission}</p>
          </div>
          <div className="card">
            <span className="label">{t.promiseLabel}</span>
            <p className="statement">{t.promise}</p>
          </div>
          <div className="card wide">
            <span className="label">{t.forLabel}</span>
            <p>{t.forText}</p>
          </div>
          <figure className="wide about-photo">
            <SectionPhoto photo={photos.parliamentAndRiver} locale={locale} sizes="(max-width: 1220px) 92vw, 1160px" />
            {photos.parliamentAndRiver.caption && <figcaption>{photos.parliamentAndRiver.caption[locale]}</figcaption>}
          </figure>
        </div>
      </section>
      <section className="section tinted" aria-labelledby="values-title">
        <div className="wrap">
          <span className="label" id="values-title">
            {t.valuesLabel}
          </span>
          <ul className="cards values">
            {t.values.map((value) => (
              <li className="card" key={value.title}>
                <h2>{value.title}</h2>
                <p>{value.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallToAction locale={locale} />
    </main>
  );
}

export function Contact({ locale, service }: Language & { service?: ServiceId }) {
  const t = copy[locale];
  return (
    <main id="main">
      <PageHead title={t.contactTitle} accent={t.contactAccent} lead={t.contactLead} photo={photos.pinkLake} locale={locale} />
      <div className="wrap contact">
        <aside className="contact-details" aria-label={t.contact}>
          <div className="card">
            <h2>
              <Mail size={20} strokeWidth={stroke} aria-hidden="true" />
              {t.emailLabel}
            </h2>
            <a className="contact-email" href={'mailto:' + email}>
              {email}
            </a>
          </div>
          <div className="card">
            <h2>
              <MapPin size={20} strokeWidth={stroke} aria-hidden="true" />
              {t.whereLabel}
            </h2>
            <p>{t.location}</p>
          </div>
        </aside>
        <ProjectForm key={service || 'general'} locale={locale} service={service} recipient={email} />
      </div>
    </main>
  );
}

export function Legal({ locale, page }: Language & { page: LegalPage }) {
  const t = copy[locale];
  return (
    <main id="main">
      <PageHead title={page.title} lead={page.lead} />
      <div className="wrap reading">
        <div className="notice" role="note">
          <strong>{t.template}</strong>
          <p>{t.templateNote}</p>
        </div>
        <p className="updated">{t.updated}</p>
        {page.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.items && (
              <ul>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}

export function Received({ locale, reference }: Language & { reference?: string }) {
  const t = copy[locale];
  return (
    <main id="main">
      <PageHead title={t.receivedTitle} lead={reference ? t.reference + ' · ' + reference : ''} />
      <div className="wrap reading">
        <Pill to={href(locale)}>{t.home}</Pill>
      </div>
    </main>
  );
}
