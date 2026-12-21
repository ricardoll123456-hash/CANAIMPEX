/** Cookie consent choice, kept in this browser for six months (Québec Law 25: opt-in, nothing non-essential before consent). */
export type Consent = { analytics: boolean; marketing: boolean };
type Stored = Consent & { v: 1; date: string; expires: number };

export const consentKey = 'cana-consent';
export const consentChange = 'cana-consent-change';
export const consentOpen = 'cana-consent-open';
const sixMonths = 183 * 24 * 60 * 60 * 1000;

export function readConsent(): Consent | null {
  try {
    const data = JSON.parse(localStorage.getItem(consentKey) || 'null') as Stored | null;
    if (data?.v === 1 && data.expires > Date.now() && typeof data.analytics === 'boolean' && typeof data.marketing === 'boolean') {
      return { analytics: data.analytics, marketing: data.marketing };
    }
  } catch {
    // Storage may be blocked: ask again on each visit.
  }
  return null;
}

export function saveConsent(choice: Consent) {
  const stored: Stored = { v: 1, ...choice, date: new Date().toISOString(), expires: Date.now() + sixMonths };
  try {
    localStorage.setItem(consentKey, JSON.stringify(stored));
  } catch {
    // The choice still applies to this page view.
  }
  window.dispatchEvent(new CustomEvent<Consent>(consentChange, { detail: choice }));
}
