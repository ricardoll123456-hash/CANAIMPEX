'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { copy, href, pageFromSlug, portalUrl, type Locale, type PageKey } from '@/lib/content';

/** Track C logo, reversed for the marine header and footer. */
export function Logo({ locale }: { locale: Locale }) {
  return (
    <Link className="logo" href={href(locale)} aria-label={copy[locale].name + ' — ' + copy[locale].home}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, already optimal */}
      <img src="/brand/logo-reverse.svg" alt="" width={235} height={52} />
    </Link>
  );
}

/** The page behind an address. Pre-rendered French pages see their internal address, /fr/... (proxy.ts). */
export function currentPage(pathname: string, locale: Locale): PageKey {
  const slug = pathname.replace(/^\/(fr|en)(?=\/|$)/, '').replace(/^\//, '').replace(/\/$/, '');
  return pageFromSlug(locale, slug) ?? 'home';
}

export function Header({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector('a')?.focus();
    // A tap outside the header closes the menu. Focus cannot tell us: Safari does not focus a tapped link.
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  const pathname = usePathname();
  const page = currentPage(pathname, locale);
  const t = copy[locale];
  const language: Locale = locale === 'fr' ? 'en' : 'fr';
  const languageUrl = href(language, page);
  const links: [string, string, PageKey | null][] = [
    [href(locale, 'services'), t.services, 'services'],
    [href(locale, 'home', 'methode'), t.method, null],
    [href(locale, 'home', 'prix'), t.pricing, null],
    [href(locale, 'about'), t.about, 'about'],
  ];
  return (
    <header
      ref={header}
      className={open ? 'site-header open' : 'site-header'}
      onBlur={(event) => {
        // Close only when focus moves to another element outside the menu (e.g. Tab). Safari (iPhone) does not
        // focus a tapped link: focus leaves for nowhere (relatedTarget null) on touch-down, and closing then
        // would hide the link before its click, so the tap did nothing.
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setOpen(false);
          event.currentTarget.querySelector<HTMLButtonElement>('.toggle')?.focus();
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
        <nav ref={menu} id="nav" aria-label={t.mainNav}>
          {links.map(([url, title, key]) => (
            <Link
              href={url}
              key={url}
              // "true" marks the section a service page belongs to.
              aria-current={key === page ? 'page' : key === 'services' && page === 'odoo' ? 'true' : undefined}
            >
              {title}
            </Link>
          ))}
          {portalUrl && (
            <a className="portal" href={portalUrl}>
              {t.portal}
            </a>
          )}
          <Link className="nav-cta" href={href(locale, 'contact')} aria-current={page === 'contact' ? 'page' : undefined}>
            {t.contact}
          </Link>
        </nav>
        <div className="actions">
          <a
            className="lang"
            hrefLang={language === 'fr' ? 'fr-CA' : 'en-CA'}
            lang={language === 'fr' ? 'fr-CA' : 'en-CA'}
            href={languageUrl}
            aria-label={t.switchLabel}
            onClick={(event) => {
              if (!event.metaKey && !event.ctrlKey && !event.shiftKey) {
                window.dispatchEvent(new Event('cana-language-change'));
              }
              // A page without a translation leads to a section: keep that anchor rather than the current one.
              const [path, anchor] = languageUrl.split('#');
              event.currentTarget.href = path + location.search + (anchor ? '#' + anchor : location.hash);
            }}
          >
            <Globe size={17} strokeWidth={1.75} aria-hidden="true" />
            {language.toUpperCase()}
          </a>
          <button
            className="toggle"
            type="button"
            aria-expanded={open}
            aria-controls="nav"
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X strokeWidth={1.75} /> : <Menu strokeWidth={1.75} />}
          </button>
        </div>
      </div>
    </header>
  );
}
