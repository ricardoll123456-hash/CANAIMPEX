'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { consentOpen, readConsent, saveConsent, type Consent } from '@/lib/consent';
import { href, type Locale } from '@/lib/content';

const text = {
  fr: {
    title: 'Vos choix de témoins',
    body: 'Les témoins essentiels font fonctionner le site. Avec votre accord, nous mesurons aussi l’audience pour l’améliorer. Rien d’autre ne se charge avant votre choix, et vous pouvez le modifier en tout temps avec le lien « Gérer mes témoins » au bas de la page.',
    policy: 'Politique de confidentialité',
    accept: 'Tout accepter',
    reject: 'Tout refuser',
    customize: 'Personnaliser',
    save: 'Enregistrer mes choix',
    categories: 'Catégories de témoins',
    always: 'Toujours actifs',
    essential: ['Essentiels', 'Nécessaires au fonctionnement et à la sécurité du site, et à la mémorisation de votre choix.'],
    analytics: ['Mesure d’audience', 'Statistiques de visite anonymes (Vercel Web Analytics et Speed Insights, sans témoin) et, le cas échéant, Google Analytics.'],
    marketing: ['Marketing', 'Aucun outil de marketing n’est utilisé pour l’instant. S’il y en a un un jour, il ne se chargera qu’avec votre accord.'],
    manage: 'Gérer mes témoins',
  },
  en: {
    title: 'Your cookie choices',
    body: 'Essential cookies keep the site running. With your consent, we also measure audience to improve it. Nothing else loads before you choose, and you can change your choice at any time with the “Manage cookies” link at the bottom of the page.',
    policy: 'Privacy policy',
    accept: 'Accept all',
    reject: 'Reject all',
    customize: 'Customize',
    save: 'Save my choices',
    categories: 'Cookie categories',
    always: 'Always active',
    essential: ['Essential', 'Needed for the site to work and stay secure, and to remember your choice.'],
    analytics: ['Audience measurement', 'Anonymous visit statistics (Vercel Web Analytics and Speed Insights, cookie-free) and, where enabled, Google Analytics.'],
    marketing: ['Marketing', 'No marketing tool is used for now. If one is ever added, it will only load with your consent.'],
    manage: 'Manage cookies',
  },
} as const;

export function ConsentBanner({ locale }: { locale: Locale }) {
  const t = text[locale];
  const id = useId();
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [choice, setChoice] = useState<Consent>({ analytics: false, marketing: false });
  const heading = useRef<HTMLHeadingElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const banner = useRef<HTMLElement>(null);

  // While the banner is shown, the page gets as much room at its end as the banner is tall, so every button and
  // link (the footer's client portal included) can be scrolled above it instead of staying covered.
  useEffect(() => {
    const element = banner.current;
    if (!open || !element) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      root.style.setProperty('--consent-space', element.getBoundingClientRect().height + 16 + 'px');
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--consent-space');
    };
  }, [open]);

  useEffect(() => {
    const saved = readConsent();
    // Shown after hydration only: the server cannot know the stored choice.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser storage once on mount
    if (!saved) setOpen(true);
    else setChoice(saved);
    function reopen() {
      returnFocus.current = document.activeElement as HTMLElement | null;
      setChoice(readConsent() ?? { analytics: false, marketing: false });
      setDetails(true);
      setOpen(true);
      requestAnimationFrame(() => heading.current?.focus());
    }
    window.addEventListener(consentOpen, reopen);
    return () => window.removeEventListener(consentOpen, reopen);
  }, []);

  function decide(next: Consent) {
    saveConsent(next);
    setChoice(next);
    setOpen(false);
    setDetails(false);
    returnFocus.current?.focus();
  }

  if (!open) return null;
  return (
    <section ref={banner} className="consent" role="region" aria-labelledby={id + '-title'}>
      <div className="consent-inner">
        <h2 id={id + '-title'} ref={heading} tabIndex={-1}>
          {t.title}
        </h2>
        <p>
          {t.body}{' '}
          <Link className="text-link" href={href(locale, 'privacy')}>
            {t.policy}
          </Link>
        </p>
        {details && (
          <fieldset className="consent-options">
            <legend className="visually-hidden">{t.categories}</legend>
            <div className="consent-option">
              <span className="consent-always">{t.always}</span>
              <div>
                <strong>{t.essential[0]}</strong>
                <p>{t.essential[1]}</p>
              </div>
            </div>
            {(['analytics', 'marketing'] as const).map((key) => (
              <label className="consent-option" key={key}>
                <input
                  type="checkbox"
                  checked={choice[key]}
                  onChange={(event) => setChoice({ ...choice, [key]: event.target.checked })}
                />
                <div>
                  <strong>{t[key][0]}</strong>
                  <p>{t[key][1]}</p>
                </div>
              </label>
            ))}
          </fieldset>
        )}
        <div className="consent-actions">
          <button type="button" className="consent-button" onClick={() => decide({ analytics: true, marketing: true })}>
            {t.accept}
          </button>
          <button type="button" className="consent-button" onClick={() => decide({ analytics: false, marketing: false })}>
            {t.reject}
          </button>
          {details ? (
            <button type="button" className="consent-button" onClick={() => decide(choice)}>
              {t.save}
            </button>
          ) : (
            <button type="button" className="consent-button" onClick={() => setDetails(true)}>
              {t.customize}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export function ManageConsent({ locale }: { locale: Locale }) {
  return (
    <button type="button" className="link-button" onClick={() => window.dispatchEvent(new Event(consentOpen))}>
      {text[locale].manage}
    </button>
  );
}

