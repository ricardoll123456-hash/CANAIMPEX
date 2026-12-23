import { expect, test, type Page } from '@playwright/test';

// Runs on the phone projects only (WebKit iPhone 14 and Chromium Pixel 7, see playwright.config.ts).
// The client portal link is built in only when NEXT_PUBLIC_PORTAL_URL is set at build time (CI sets it).
const portal = (process.env.NEXT_PUBLIC_PORTAL_URL || '').trim();

const locales = {
  fr: { path: '/', menu: 'Menu', nav: 'Navigation principale', portal: 'Espace client', about: 'À propos', aboutPath: /\/a-propos$/, consent: 'Vos choix de témoins' },
  en: { path: '/en', menu: 'Menu', nav: 'Main navigation', portal: 'Client portal', about: 'About', aboutPath: /\/en\/about$/, consent: 'Your cookie choices' },
} as const;

// WebKit, unlike Chromium, applies the CSP upgrade-insecure-requests directive to http://localhost, so the
// local server's scripts would be requested over HTTPS and fail. Only the local test copy of the page drops it;
// the production header is unchanged (the preview and production sites are served over HTTPS).
test.beforeEach(async ({ context, baseURL }) => {
  await context.route(
    (url) => url.origin === new URL(baseURL!).origin,
    async (route) => {
      if (route.request().resourceType() !== 'document') return route.fallback();
      const response = await route.fetch({ maxRedirects: 0 });
      const headers = response.headers();
      if (headers['content-security-policy']) {
        headers['content-security-policy'] = headers['content-security-policy'].replace(/;\s*upgrade-insecure-requests/, '');
      }
      await route.fulfill({ response, headers });
    },
  );
});

async function storeRefusal(page: Page) {
  await page.addInitScript(() =>
    localStorage.setItem(
      'cana-consent',
      JSON.stringify({ v: 1, analytics: false, marketing: false, date: '', expires: Date.now() + 864e5 }),
    ),
  );
}

async function stubPortal(page: Page) {
  // The real portal is outside this site: answer locally so the test only checks that the phone leaves for it.
  await page.context().route(portal.replace(/\/web\/login.*$/, '') + '/**', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Portail</title><h1>Portail</h1>' }),
  );
}

for (const [locale, t] of Object.entries(locales)) {
  test(`${locale} tapping a mobile menu link navigates`, async ({ page }) => {
    await storeRefusal(page);
    await page.goto(t.path);
    await page.getByRole('button', { name: t.menu }).tap();
    const nav = page.getByRole('navigation', { name: t.nav });
    await nav.getByRole('link', { name: t.about }).tap();
    await expect(page).toHaveURL(t.aboutPath);
  });

  test(`${locale} tapping outside the open mobile menu closes it`, async ({ page }) => {
    await storeRefusal(page);
    await page.goto(t.path);
    const toggle = page.getByRole('button', { name: t.menu });
    await toggle.tap();
    await expect(page.getByRole('button', { name: locale === 'fr' ? 'Fermer' : 'Close' })).toHaveAttribute('aria-expanded', 'true');
    // Near the bottom of the screen, below the open menu, on the page itself.
    const { width, height } = page.viewportSize()!;
    await page.touchscreen.tap(width / 2, height - 24);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  test(`${locale} tapping the client portal in the mobile menu opens the portal`, async ({ page }) => {
    test.skip(!portal, 'NEXT_PUBLIC_PORTAL_URL is not set for this build');
    await storeRefusal(page);
    await stubPortal(page);
    await page.goto(t.path);
    await page.getByRole('button', { name: t.menu }).tap();
    const link = page.getByRole('navigation', { name: t.nav }).getByRole('link', { name: t.portal });
    await expect(link).toHaveAttribute('href', portal);
    await link.tap();
    await expect(page).toHaveURL(portal);
  });

  test(`${locale} the consent banner, before any choice, does not block the mobile menu or the portal`, async ({
    page,
  }) => {
    test.skip(!portal, 'NEXT_PUBLIC_PORTAL_URL is not set for this build');
    await stubPortal(page);
    await page.goto(t.path);
    const banner = page.getByRole('region', { name: t.consent });
    await expect(banner).toBeVisible();
    // Every link of the open menu can be reached by a tap (tap() fails when another element covers the target).
    await page.getByRole('button', { name: t.menu }).tap();
    const nav = page.getByRole('navigation', { name: t.nav });
    for (const link of await nav.getByRole('link').all()) await link.tap({ trial: true });
    // Closing the menu brings the full banner back, and nothing was decided for the visitor.
    await page.getByRole('button', { name: locale === 'fr' ? 'Fermer' : 'Close' }).tap();
    await expect(banner).toBeVisible();
    await expect(banner).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => localStorage.getItem('cana-consent'))).toBeNull();
    // The footer portal link can be scrolled above the banner and tapped.
    await page.locator('footer').getByRole('link', { name: t.portal }).tap({ trial: true });
    // And the menu portal link still leaves for the portal.
    await page.getByRole('button', { name: t.menu }).tap();
    await nav.getByRole('link', { name: t.portal }).tap();
    await expect(page).toHaveURL(portal);
  });
}

test('the services scroll under the 3D scene on a phone, without blocking the page or widening it', async ({ page }) => {
  test.setTimeout(90_000);
  await storeRefusal(page);
  await page.goto('/');
  const scene = page.locator('[data-services-scene]');
  const items = scene.locator('li');
  for (const index of [0, 3, 5]) {
    await items.nth(index).evaluate((item) => {
      const view = document.querySelector('[data-services-scene] [aria-hidden]')!;
      const top = item.getBoundingClientRect().top + scrollY - 72 - view.getBoundingClientRect().height;
      scrollTo({ top, behavior: 'instant' });
    });
    await expect(items.nth(index)).toHaveAttribute('data-active', '');
    await expect(items.nth(index).getByRole('link')).toBeInViewport();
  }
  await expect(scene).toHaveAttribute('data-ready', '', { timeout: 30_000 });
  await items.nth(5).getByRole('link').tap();
  await expect(page).toHaveURL(/\/services#marketing$/);
  await page.goBack();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
