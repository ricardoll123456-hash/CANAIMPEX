'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowUpRight, Globe2, Menu, X } from 'lucide-react';
import { copy, href, type Locale } from '@/lib/content';

export function Logo({ locale }: { locale: Locale }) {
  return (
    <Link
      className="logo"
      href={href(locale)}
      aria-label={'Cana Impex Group inc. — ' + copy[locale].home}
    >
      <span className="symbol" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>
        Cana Impex<small>Group inc.</small>
      </span>
    </Link>
  );
}

export function Header({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const path = usePathname().replace(/^\/(fr|en)(?=\/|$)/, '') || '/';
  const t = copy[locale];
  const language = locale === 'fr' ? 'en' : 'fr';
  const links = [
    ['/', t.home],
    ['/automobile', t.auto],
    ['/digital', t.digital],
    ['/#group', t.group],
  ];
  return (
    <header
      className={open ? 'open' : ''}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setOpen(false);
          event.currentTarget.querySelector('button')?.focus();
        }
      }}
    >
      <div
        className="wrap bar"
        onClick={(event) => {
          if ((event.target as Element).closest('a')) setOpen(false);
        }}
      >
        <Logo locale={locale} />
        <nav id="nav" aria-label={locale === 'fr' ? 'Navigation principale' : 'Main navigation'}>
          {links.map(([url, title]) => (
            <Link href={href(locale, url)} key={url} aria-current={path === url ? 'page' : undefined}>
              {title}
            </Link>
          ))}
          <Link className="mobile-contact" href={href(locale, '/contact')}>
            {t.contact}
          </Link>
        </nav>
        <div className="actions">
          <a
            className="lang"
            hrefLang={language}
            href={href(language, path)}
            aria-label={language === 'en' ? 'Read in English' : 'Lire en français'}
            onClick={(event) => {
              event.currentTarget.href = href(language, path) + location.search + location.hash;
            }}
          >
            <Globe2 size={17} />
            {language.toUpperCase()}
          </a>
          <Link className="pill light" href={href(locale, '/contact')}>
            {t.contact}
            <ArrowUpRight size={18} />
          </Link>
          <button
            className="toggle"
            aria-expanded={open}
            aria-controls="nav"
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
