import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, CarFront, Layers, MapPin } from 'lucide-react';
import { copy, href, vehicles, type Locale } from '@/lib/content';
import { divisions } from '@/lib/divisions';

type Language = { locale: Locale };
type Division = 'automobile' | 'digital';

export type PageContent = {
  seoDescription?: string;
  eyebrow: string;
  title: string;
  lead: string;
  sections: { heading: string; body: string; items: string[] }[];
};

export function Home({ locale }: Language) {
  const t = copy[locale];
  return (
    <main id="main">
      <section className="hero">
        <Image
          className="skyline"
          src="/images/montreal.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          unoptimized
        />
        <div className="wrap intro">
          <h1>
            {t.headline}
            <br />
            <em>{t.accent}</em>
          </h1>
          <p>{t.lead}</p>
          <a className="pill blue" href="#services">
            {t.discover}
            <ArrowDown size={18} />
          </a>
          <span className="location">
            <MapPin size={15} />
            Montréal, Canada
          </span>
        </div>
      </section>
      <section id="services" className="wrap choices" aria-label="Services">
        {(['automobile', 'digital'] as const).map((kind) => (
          <Link key={kind} className="choice" href={href(locale, '/' + kind)}>
            <Image
              src={'/images/' + kind + '.webp'}
              fill
              alt=""
              sizes="(max-width: 720px) 97vw, 46vw"
              unoptimized
            />
            <div className="choice-top">
              {kind === 'automobile' ? <CarFront /> : <Layers />}
              <span className="circle">
                <ArrowUpRight />
              </span>
            </div>
            <h2>{divisions[locale][kind].title}</h2>
          </Link>
        ))}
      </section>
      <section className="wrap group" id="group">
        <div>
          <span className="label">{t.group}</span>
          <h2>{t.about}</h2>
          <p>{t.text}</p>
          <Link className="pill blue" href={href(locale, '/contact')}>
            {t.project}
            <ArrowUpRight size={18} />
          </Link>
        </div>
        <Image src="/images/collaboration.webp" alt="" width={1200} height={800} unoptimized />
      </section>
    </main>
  );
}

export function Services({ locale, kind }: Language & { kind: Division }) {
  const t = copy[locale];
  const service = divisions[locale][kind];
  const alternative = kind === 'automobile' ? 'digital' : 'automobile';
  const contact = href(locale, '/contact') + '?division=' + kind;
  return (
    <main id="main">
      <section className="banner">
        <Image src={'/images/' + kind + '.webp'} alt="" fill priority sizes="100vw" unoptimized />
        <div className="wrap">
          <h1>{service.title}</h1>
          <p>{service.intro}</p>
          <Link className="pill blue" href={contact}>
            {kind === 'automobile' ? t.quote : t.project}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <div className="wrap">
        <div className="offers">
          {service.services.map((item) => (
            <section key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
            </section>
          ))}
        </div>
        {kind === 'automobile' && (
          <section className="types">
            <h2>{t.choose}</h2>
            {vehicles.map((vehicle) => (
              <Link key={vehicle.slug} href={contact + '&vehicle=' + vehicle.slug}>
                {vehicle.name[locale]} <ArrowUpRight size={20} />
              </Link>
            ))}
          </section>
        )}
        <Link className="other" href={href(locale, '/' + alternative)}>
          <span className="label">{t.other}</span>
          {divisions[locale][alternative].title}
          <ArrowUpRight />
        </Link>
      </div>
    </main>
  );
}

export function Legal({ locale, privacy }: Language & { privacy: boolean }) {
  const t = copy[locale];
  const fr = locale === 'fr';
  const text = privacy
    ? fr
      ? 'Le formulaire prépare un courriel dans votre navigateur. Vous choisissez de l’envoyer avec votre messagerie. Cana Impex Group inc. utilise les renseignements que vous envoyez pour répondre à votre demande. Pour toute question concernant vos renseignements, vous pouvez nous écrire.'
      : 'The form prepares a draft in your browser. You choose whether to send it through your email app. Cana Impex Group Inc. uses the details you send to respond to your request. Contact us with any questions about your information.'
    : fr
      ? 'Les photos illustrent nos services. Les disponibilités, les prix, les délais et les modalités de chaque projet sont à confirmer par écrit. Une demande de renseignements ne constitue pas une commande.'
      : 'The photographs illustrate our services. Availability, pricing, timing and terms for each project require written confirmation. An inquiry does not place an order.';
  return (
    <main id="main" className="inner">
      <div className="wrap reading">
        <h1>{privacy ? t.privacy : t.terms}</h1>
        <p>{text}</p>
        <Link className="pill blue" href={href(locale, '/contact')}>
          {t.contact}
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </main>
  );
}
