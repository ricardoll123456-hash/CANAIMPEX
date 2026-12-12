import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const locale of ['en', 'fr']) {
  const base = locale === 'fr' ? '/fr' : '';
  for (const path of ['', '/automobile', '/digital', '/contact', '/privacy', '/terms']) {
    test(
      locale + ' ' + (path || 'home') + ' loads with localized SEO and navigation',
      async ({ page }) => {
        const url = base + path || '/';
        expect((await page.goto(url))?.status()).toBe(200);
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        await expect(page.locator('main h1')).toHaveCount(1);
        const canonical = await page.locator('link[rel=canonical]').getAttribute('href');
        expect(new URL(canonical!).pathname).toBe(url);
        await expect(page.locator('header nav a')).toHaveCount(5);
        await expect(page.locator('link[hreflang=fr]')).toHaveCount(1);
        const results = await new AxeBuilder({ page }).analyze();
        expect(
          results.violations
            .filter((v) => ['serious', 'critical'].includes(v.impact || ''))
            .map((v) => v.id),
        ).toEqual([]);
      },
    );
  }
}

test('French digital inquiry can be reviewed and corrected without delivery', async ({ page }) => {
  await page.goto('/fr');
  const posts: string[] = [];
  await page.route('**/api/**', (route) => {
    if (route.request().method() === 'POST') posts.push(route.request().url());
    return route.abort();
  });
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('link', { name: 'Services numériques' }).click();
  await page.getByRole('link', { name: 'Parlons de votre projet' }).click();
  await expect(page.getByRole('radio', { name: 'Numérique' })).toBeChecked();
  await page.locator('[name=name]').fill('Test Client');
  await page.locator('[name=email]').fill('test@example.org');
  await page.locator('[name=message]').fill('Automatiser le suivi de nos factures.');
  await page.getByRole('button', { name: 'Relire ma demande' }).click();
  const mailApp = page.getByRole('link', { name: 'Ouvrir ma messagerie' });
  const draft = await mailApp.getAttribute('href');
  expect(new URL(draft!).pathname).toBe('canaimpexgroup@gmail.com');
  expect(new URL(draft!).searchParams.get('body')).toContain('Automatiser le suivi');
  await page.getByRole('button', { name: 'Modifier ma demande' }).click();
  await expect(page.locator('[name=name]')).toHaveValue('Test Client');
  await page.locator('[name=message]').fill('a'.repeat(1900));
  await page.getByRole('button', { name: 'Relire ma demande' }).click();
  await expect(mailApp).not.toHaveAttribute('href', /body=/);
  await expect(page.getByText(/Votre message est long/)).toBeVisible();
  await page.getByRole('button', { name: 'Copier le texte' }).click();
  await expect(page.getByText('Texte copié')).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    await page.locator('textarea').inputValue(),
  );
  expect(posts).toEqual([]);
});

test('automobile selection survives a change of language', async ({ page }) => {
  await page.goto('/');
  await page.locator('main a[href="/automobile"]').click();
  await page.locator('a[href*="vehicle=suv"]').click();
  await expect(page.getByRole('link', {name: 'canaimpexgroup@gmail.com'})).toHaveAttribute(
    'href', 'mailto:canaimpexgroup@gmail.com',
  );
  await page.getByRole('link', { name: 'Lire en français' }).click();
  await expect(page.getByRole('radio', { name: 'Automobile' })).toBeChecked();
  await expect(page.getByText(/Précisez vos attentes pour VUS/)).toBeVisible();
  await page.locator('[name=name]').fill('Test Client');
  await page.locator('[name=email]').fill('test@example.org');
  await page.locator('[name=message]').fill('Je recherche un VUS.');
  await page.getByRole('button', { name: 'Relire ma demande' }).click();
  await expect(page.getByRole('link', { name: 'Ouvrir ma messagerie' })).toHaveAttribute(
    'href', /^mailto:canaimpexgroup@gmail\.com\?subject=/,
  );
});

test('mobile menu opens and navigates without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/fr');
  await page.getByRole('button', { name: 'Menu' }).press('Enter');
  await expect(page.getByRole('navigation').getByText('Accueil')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Menu' })).toBeFocused();
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('navigation').getByText('Numérique').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Services numériques');
  for (const path of ['/fr', '/fr/automobile', '/fr/digital', '/fr/contact', '/fr/terms']) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
      true,
    );
  }
});

test('changing languages keeps the chosen topic and local draft', async ({ page }) => {
  await page.goto('/digital');
  await page.locator('header .pill').click();
  await expect(page.getByRole('radio', { name: 'Digital' })).toBeChecked();
  await page.getByRole('radio', { name: 'Automotive' }).check();
  await page.locator('[name=name]').fill('Test Client');
  await page.locator('[name=email]').fill('test@example.org');
  await page.locator('[name=message]').fill('            ');
  await page.getByRole('button', { name: 'Review my request' }).click();
  await expect(page.locator('[name=message]')).toBeFocused();
  await page.locator('[name=message]').fill('Request a vehicle inspection.');
  await page.getByRole('link', { name: 'Lire en français' }).click();
  await expect(page.getByRole('radio', { name: 'Automobile' })).toBeChecked();
  await expect(page.locator('[name=message]')).toHaveValue('Request a vehicle inspection.');
  expect(page.url()).not.toContain('example.org');
});

test('legacy journeys, public sitemap and missing paths', async ({ request }) => {
  for (const [url, target] of [
    ['/Products.html', '/automobile'],
    ['/fr/about', '/fr'],
    ['/fr/vehicles/suv', '/fr/contact?division=automobile&vehicle=suv'],
    ['/quote?vehicle=van', '/contact?division=automobile&vehicle=van'],
  ]) {
    const response = await request.get(url);
    expect(response.status()).toBe(200);
    expect(response.url()).toContain(target);
  }
  expect(await (await request.get('/sitemap.xml')).text()).toContain('/fr/digital');
  expect((await request.get('/unavailable')).status()).toBe(404);
});
