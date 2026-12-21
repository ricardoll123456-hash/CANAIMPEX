'use client';

import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { consentChange, readConsent, type Consent } from '@/lib/consent';

const gaId = (process.env.NEXT_PUBLIC_GA_ID || '').trim();
type GtagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };

/** Loads Google Analytics 4 with Consent Mode, only after audience-measurement consent. */
function loadGoogleAnalytics(choice: Consent) {
  const w = window as GtagWindow;
  if (!gaId || w.gtag) return;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // gtag.js expects the Arguments object itself.
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  w.gtag('consent', 'update', {
    analytics_storage: 'granted',
    ad_storage: choice.marketing ? 'granted' : 'denied',
    ad_user_data: choice.marketing ? 'granted' : 'denied',
    ad_personalization: choice.marketing ? 'granted' : 'denied',
  });
  w.gtag('js', new Date());
  w.gtag('config', gaId, { cookie_expires: 13 * 30 * 24 * 60 * 60 });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
  document.head.appendChild(script);
}

/** Removes Google Analytics cookies after consent is withdrawn. */
function clearGoogleCookies() {
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (!/^_ga/.test(name)) continue;
    const domain = location.hostname.split('.').slice(-2).join('.');
    for (const scope of ['', '; domain=' + location.hostname, '; domain=.' + domain]) {
      document.cookie = name + '=; Max-Age=0; path=/' + scope;
    }
  }
}

export function Measurement() {
  const [analytics, setAnalytics] = useState(false);
  useEffect(() => {
    const saved = readConsent();
    if (saved?.analytics) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser storage once on mount
      setAnalytics(true);
      loadGoogleAnalytics(saved);
    }
    function change(event: Event) {
      const choice = (event as CustomEvent<Consent>).detail;
      const w = window as GtagWindow;
      if (choice.analytics) {
        setAnalytics(true);
        loadGoogleAnalytics(choice);
      } else if (w.gtag || saved?.analytics || document.cookie.includes('_ga')) {
        // Scripts already loaded cannot be unloaded: deny, clear cookies and reload without them.
        w.gtag?.('consent', 'update', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
        clearGoogleCookies();
        location.reload();
      }
    }
    window.addEventListener(consentChange, change);
    return () => window.removeEventListener(consentChange, change);
  }, []);
  if (!analytics) return null;
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
