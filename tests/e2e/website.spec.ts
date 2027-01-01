import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Most tests run with a stored refusal so the consent banner does not cover the page.
test.beforeEach(async ({ page }, testInfo) => {
  if (testInfo.title.startsWith('consent')) return;
  await page.addInitScript(() =>
    localStorage.setItem(
      'cana-consent',
      JSON.stringify({ v: 1, analytics: false, marketing: false, date: '', expires: Date.now() + 864e5 }),
    ),
  );
});

const pages = {
  fr: ['/', '/services', '/a-propos', '/nous-joindre', '/conditions', '/confidentialite'],
  en: ['/en', '/en/services', '/en/about', '/en/contact', '/en/terms', '/en/privacy'],
};

/** Pages that exist in French only. */
const frenchOnly = ['/services/odoo'];
const everyPage = [...pages.fr, ...pages.en, ...frenchOnly];

for (const [locale, paths] of Object.entries(pages)) {
  for (const [index, url] of paths.entries()) {
    test(`${locale} ${url} loads with localized SEO, navigation and no serious accessibility issue`, async ({
      page,
    }) => {
      expect((await page.goto(url))?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', locale + '-CA');
      await expect(page.locator('main h1')).toHaveCount(1);
      const canonical = await page.locator('link[rel=canonical]').getAttribute('href');
      expect(new URL(canonical!).pathname).toBe(url);
      for (const [lang, expected] of [
        ['fr-CA', pages.fr[index]],
        ['en-CA', pages.en[index]],
        ['x-default', pages.fr[index]],
      ]) {
        const alternate = await page.locator(`link[hreflang="${lang}"]`).getAttribute('href');
        expect(new URL(alternate!).pathname, lang).toBe(expected);
      }
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og-(fr|en)\.jpg$/);
      await expect(page.locator('header nav a')).toHaveCount(process.env.NEXT_PUBLIC_PORTAL_URL ? 6 : 5);
      await expect(page.locator('header img[src="/brand/logo-reverse.svg"]')).toBeVisible();
      for (const scheme of ['light', 'dark'] as const) {
        await page.emulateMedia({ colorScheme: scheme });
        const results = await new AxeBuilder({ page }).analyze();
        expect(
          results.violations.filter((v) => ['serious', 'critical'].includes(v.impact || '')).map((v) => v.id),
        ).toEqual([]);
      }
    });
  }
}

test('the language link leads to the same page in the other language, even in a new tab', async ({ page, request }) => {
  for (const [from, to] of [
    [pages.fr, pages.en],
    [pages.en, pages.fr],
  ]) {
    for (const [index, url] of from.entries()) {
      // As served, before any script: what a right click, a middle click or a search engine follows.
      const html = await (await request.get(url)).text();
      const link = html.match(/<a [^>]*class="lang"[^>]*>/)?.[0] ?? '';
      expect(link.match(/ href="([^"]*)"/)?.[1], url).toBe(to[index]);
      await page.goto(url);
      await expect(page.locator('header .lang'), url).toHaveAttribute('href', to[index]);
    }
  }
  await page.goto('/services');
  const [tab] = await Promise.all([
    page.context().waitForEvent('page'),
    page.locator('header .lang').click({ button: 'middle' }),
  ]);
  await expect(tab).toHaveURL(/\/en\/services$/);
});

test('the Odoo page exists in French only: reachable, honest, described to search engines, with a sound English link', async ({ page, request }) => {
  await page.goto('/');
  await page.locator('.services-grid').getByRole('link', { name: /Soutien et intégration Odoo/ }).click();
  await expect(page).toHaveURL(/\/services\/odoo$/);
  await page.goto('/services');
  await page.locator('#odoo').getByRole('link', { name: 'Soutien et intégration Odoo à Gatineau' }).click();
  await expect(page).toHaveURL(/\/services\/odoo$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr-CA');
  await expect(page.locator('h1')).toHaveText('Soutien et intégration Odoo à Gatineau');
  await expect(page.locator('.page-head')).toContainText('non partenaire officielle d’Odoo');
  await expect(page.locator('main')).toContainText('Elle n’est ni partenaire officielle d’Odoo ni certifiée par Odoo.');
  await expect(page.locator('main').getByRole('link', { name: 'Parlons de votre projet' }).first()).toHaveAttribute('href', '/nous-joindre?service=odoo');
  // Facts confirmed by the owner. Odoo Online is not one of the supported hostings.
  for (const fact of ['une autre firme', 'Odoo.sh', 'Odoo Community', 'à Gatineau ou à Ottawa']) {
    await expect(page.locator('main')).toContainText(fact);
  }
  await expect(page.locator('main')).not.toContainText(/Odoo Online|Outaouais/);
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([]);
  }

  // Fresh load: metadata as served.
  await page.goto('/services/odoo');
  expect(new URL((await page.locator('link[rel=canonical]').getAttribute('href'))!).pathname).toBe('/services/odoo');
  // The contract sets the term, the notice and price changes: the page (text, meta tags, JSON-LD) announces none of them.
  for (const part of [await page.locator('main').innerHTML(), await page.locator('head').innerHTML()]) {
    expect(part).not.toMatch(/12 mois|30 jours|prix fixe|prix est fixe/i);
  }
  await expect(page.locator('link[hreflang]')).toHaveCount(0);
  await expect(page.locator('meta[property="og:locale:alternate"]')).toHaveCount(0);
  const graph = JSON.parse((await page.locator('main script[type="application/ld+json"]').textContent())!)['@graph'];
  const organization = JSON.parse((await page.locator('body > script[type="application/ld+json"]').textContent())!)['@graph'][0];
  expect(graph[0]).toMatchObject({ '@type': 'Service', provider: { '@id': organization['@id'] } });
  expect(graph[1].itemListElement.map((crumb: { item: string }) => new URL(crumb.item).pathname)).toEqual(['/', '/services', '/services/odoo']);

  const sitemap = await (await request.get('/sitemap.xml')).text();
  const entry = sitemap.split('<url>').filter((block) => block.includes('/services/odoo'));
  expect(entry).toHaveLength(1);
  expect(entry[0]).not.toContain('hreflang');

  // English button: the Odoo section of the English Services page, whatever the anchor or query in the address.
  const served = await (await request.get('/services/odoo')).text();
  expect(served.match(/<a [^>]*class="lang"[^>]*>/)?.[0]).toContain(' href="/en/services#odoo"');
  await page.goto('/services/odoo?source=test#main');
  await page.locator('header .lang').click();
  await expect(page).toHaveURL(/\/en\/services\?source=test#odoo$/);
  await expect(page.locator('#odoo')).toBeInViewport();
  const english = await request.get('/en/services/odoo', { maxRedirects: 0 });
  expect(english.status()).toBe(307);
  expect(english.headers().location).toMatch(/\/en\/services#odoo$/);
});

test('home presents the brand slogan, six services, the method and clear pricing', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Odoo, IA et cybersécurité pour les PME, à Gatineau.');
  await expect(page.locator('.hero-slogan')).toHaveText('La techno des grands, à la taille des PME.');
  await expect(page.locator('.services-grid > li')).toHaveCount(6);
  await expect(page.locator('#methode .steps > li')).toHaveCount(3);
  await expect(page.locator('#prix')).toContainText('Prix clair');
  await expect(page.getByRole('link', { name: 'Parlons de votre projet' }).first()).toHaveAttribute('href', '/nous-joindre');
  await expect(page.getByRole('link', { name: 'Comment fonctionne le prix' })).toHaveAttribute('href', '/#prix');
  await page.goto('/en');
  await expect(page.locator('h1')).toHaveText('Odoo, AI and cybersecurity for small business in Gatineau.');
  await expect(page.locator('.hero-slogan')).toHaveText('Big-company tech, sized for small business.');
  await expect(page.getByRole('link', { name: 'How pricing works' })).toHaveAttribute('href', '/en#prix');
});

test('every page has its own descriptive title and heading, short enough for search results', async ({ page }) => {
  const seen = new Set<string>();
  for (const url of everyPage) {
    await page.goto(url);
    const title = await page.title();
    expect(title, url).toMatch(/ \| Cana Impex/);
    expect(title.length, title).toBeLessThanOrEqual(65);
    expect(seen.has(title), title).toBe(false);
    seen.add(title);
    const description = await page.locator('meta[name=description]').getAttribute('content');
    expect(description!.length, url + ' ' + description).toBeLessThanOrEqual(160);
    if (/conditions|confidentialite|terms|privacy/.test(url)) continue;
    expect(title, url).toMatch(/Odoo|Gatineau/);
    await expect(page.locator('h1'), url).toContainText(/Odoo|Gatineau/);
  }
});

test('no page promises a team or identical prices on the shelf and at checkout', async ({ page }) => {
  for (const url of everyPage) {
    await page.goto(url);
    // Visible text, meta tags and JSON-LD. “Votre équipe” and “your team” are the client's own.
    const html = await page.content();
    expect(html, url).not.toMatch(/(une|seule|notre) équipe|équipe d[’']ici|\b(by a|one|local|our) team/i);
    expect(html, url).not.toMatch(/correspond au prix en caisse|matches the price at checkout/i);
  }
});

test('no page announces a contract term, a notice period or a fixed price: the agreement sets them', async ({ page }) => {
  for (const url of everyPage) {
    await page.goto(url);
    // Visible text, meta tags and JSON-LD.
    const html = await page.content();
    expect(html, url).not.toMatch(/prix (mensuel )?(est )?fixe|fixed (monthly )?price|>Fixe,|>Fixed,/i);
    // The privacy policy has its own periods: 12 months for the sign-in log, 30 days to answer a request.
    if (/confidentialite|privacy/.test(url)) continue;
    expect(html, url).not.toMatch(/12[\s-](mois|months?)|30[\s-](jours|days?)/i);
  }
});

test('the legal pages keep their notice and say who is in charge, which suppliers are used and what the agreement sets', async ({ page }) => {
  for (const [url, notice, present, absent] of [
    ['/confidentialite', 'Modèle à faire valider',
      ['Le secrétaire de Cana Impex Group inc. est responsable', 'portail.canaimpex.com', 'qu’une empreinte, jamais le mot de passe lui-même', 'Google Analytics n’est pas utilisé.', 'Vercel (États-Unis)', 'Cloudflare (États-Unis)', 'sauvegarde chiffrée est aussi conservée sur Google Drive', 'messagerie et copies de sauvegarde chiffrées', 'Stripe (États-Unis et Canada)', '2 ans après', '6 ans après', 'avec diligence', 'LPRPDE', 'Commissariat à la protection de la vie privée du Canada'],
      /président|Loi 25|adresse postale|_ga|tenus de les protéger|nous évaluons|registre/i],
    ['/en/privacy', 'Template pending review',
      ['The Secretary of Cana Impex Group Inc. is in charge', 'portail.canaimpex.com', 'only a hash, never the password itself', 'Google Analytics is not used.', 'Vercel (United States)', 'Cloudflare (United States)', 'encrypted backup copy is also kept on Google Drive', 'email and encrypted backup copies', 'Stripe (United States and Canada)', '2 years after', '6 years after', 'promptly notify', 'PIPEDA', 'Office of the Privacy Commissioner of Canada'],
      /president|Law 25|mailing address|_ga|required to protect|we assess|register/i],
    ['/conditions', 'Modèle à faire valider',
      ['ils ne sont pas offerts aux consommateurs', 'Votre contrat signé l’emporte', 'qui dit aussi si et comment il peut changer', 'Vous les connaissez avant de signer.', 'Utilisation du site', 'ni partenaire officiel', 'NEQ 1182590993'],
      /président|font partie des présentes/i],
    ['/en/terms', 'Template pending review',
      ['they are not offered to consumers', 'Your signed agreement prevails', 'whether and how it may change', 'You know them before you sign.', 'Use of the website', 'neither an official partner', 'NEQ 1182590993'],
      /president|form part of these terms/i],
  ] as [string, string, string[], RegExp][]) {
    await page.goto(url);
    await expect(page.locator('main .notice strong'), url).toHaveText(notice);
    const main = page.locator('main');
    for (const text of present) await expect(main, url).toContainText(text);
    await expect(main, url).not.toContainText(absent);
    // Same laws in the search-result description as in the introduction.
    await expect(page.locator('meta[name=description]'), url).not.toHaveAttribute('content', /Loi 25|Law 25/);
  }
});

test('the privacy policy does not promise what is not in place about suppliers, and gives its revision date', async ({ page }) => {
  for (const [url, suppliers, updated] of [
    ['/confidentialite', /Nous communiquons des renseignements seulement aux fournisseurs/, 'Dernière mise à jour : janvier 2027'],
    ['/en/privacy', /We only share information with the suppliers/, 'Last updated: January 2027'],
  ] as [string, RegExp, string][]) {
    await page.goto(url);
    const main = page.locator('main');
    await expect(main, url).toContainText(suppliers);
    await expect(main, url).not.toContainText(/tenus de les protéger|nous évaluons|required to protect|we assess/i);
    await expect(page.locator('main .updated'), url).toHaveText(updated);
  }
});

test('no retired vehicle-export content or price appears on any page', async ({ page }) => {
  for (const url of everyPage) {
    await page.goto(url);
    const text = (await page.locator('body').innerText()).toLowerCase();
    for (const word of ['automobile', 'véhicule', 'vehicle', 'automotive', 'exportation', '$']) {
      expect(text, `${url} contains ${word}`).not.toContain(word);
    }
  }
});

test('every page places the company in Gatineau, National Capital Region, and never in Montréal', async ({ page }) => {
  const where = { fr: 'Gatineau · Région de la capitale nationale', en: 'Gatineau · National Capital Region' };
  for (const [locale, paths] of [...Object.entries(pages), ['fr', frenchOnly]] as ['fr' | 'en', string[]][]) {
    for (const url of paths) {
      await page.goto(url);
      // Visible text, title, meta tags (description, Open Graph, Twitter) and JSON-LD.
      const html = await page.content();
      expect(html, url).not.toMatch(/montr[eé]al|montr&eacute;al/i);
      await expect(page.locator('.site-footer .foot-line'), url).toContainText(where[locale]);
      const data = JSON.parse((await page.locator('body > script[type="application/ld+json"]').textContent())!);
      const service = data['@graph'].find((node: { '@type': string }) => node['@type'] === 'ProfessionalService');
      expect(service.address).toMatchObject({ addressLocality: 'Gatineau', addressRegion: 'QC', addressCountry: 'CA' });
      expect(service.areaServed.map((area: { name: string }) => area.name)).toEqual([
        'Région de la capitale nationale (Gatineau-Ottawa)',
        'Québec',
      ]);
    }
  }
  await page.goto('/');
  await expect(page.locator('.hero-support')).toContainText(where.fr);
  await expect(page.locator('.hero .banner-photo')).toHaveAttribute('src', /parlement-vu-de-gatineau\.webp/);
  await page.goto('/en');
  await expect(page.locator('.hero-support')).toContainText(where.en);
  await page.goto('/a-propos');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Gatineau/);
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /Gatineau/);
  await page.goto('/en/contact');
  await expect(page.locator('.contact-details')).toContainText(where.en);
});

test('every page uses info@canaimpex.com and never the former Gmail address', async ({ page }) => {
  for (const [locale, paths] of [...Object.entries(pages), ['fr', frenchOnly]] as ['fr' | 'en', string[]][]) {
    for (const url of paths) {
      await page.goto(url);
      expect(await page.content(), url).not.toMatch(/canaimpexgroup|gmail/i);
      const data = JSON.parse((await page.locator('body > script[type="application/ld+json"]').textContent())!);
      const emails = data['@graph']
        .filter((n: { '@type': string }) => ['Organization', 'ProfessionalService'].includes(n['@type']))
        .map((n: { email: string }) => n.email);
      expect(emails, `${locale} ${url}`).toEqual(['info@canaimpex.com', 'info@canaimpex.com']);
    }
  }
  for (const url of ['/confidentialite', '/en/privacy', '/conditions', '/en/terms']) {
    await page.goto(url);
    await expect(page.locator('main'), url).toContainText('info@canaimpex.com');
  }
});

for (const [url, t] of [
  ['/nous-joindre', { to: 'Destinataire', review: 'Relire ma demande', open: 'Ouvrir ma messagerie' }],
  ['/en/contact', { to: 'To', review: 'Review my request', open: 'Open my mail app' }],
] as const) {
  test(`${url} shows info@canaimpex.com in the email card and as the form's recipient`, async ({ page }) => {
    await page.goto(url);
    await expect(page.locator('.contact-email')).toHaveText('info@canaimpex.com');
    await expect(page.locator('.contact-email')).toHaveAttribute('href', 'mailto:info@canaimpex.com');
    await page.locator('[name=name]').fill('Test Client');
    await page.locator('[name=email]').fill('test@example.org');
    await page.locator('[name=message]').fill('Test message.');
    await page.getByRole('button', { name: t.review }).click();
    await expect(page.locator(`dt:text-is("${t.to}") + dd`)).toHaveText('info@canaimpex.com');
    const draft = new URL((await page.getByRole('link', { name: t.open }).getAttribute('href'))!);
    expect(draft.protocol).toBe('mailto:');
    expect(draft.pathname).toBe('info@canaimpex.com');
  });
}

test('French inquiry can be reviewed and corrected without delivery', async ({ page }) => {
  await page.goto('/services');
  const posts: string[] = [];
  await page.route('**/api/**', (route) => {
    if (route.request().method() === 'POST') posts.push(route.request().url());
    return route.abort();
  });
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.locator('#magasin').getByRole('link', { name: 'Parler de ce service' }).click();
  await expect(page.getByLabel('Sujet')).toHaveValue('magasin');
  await page.locator('[name=name]').fill('Test Client');
  await page.locator('[name=email]').fill('test@example.org');
  await page.locator('[name=message]').fill('Brancher nos étiquettes électroniques à Odoo.');
  await page.getByRole('button', { name: 'Relire ma demande' }).click();
  const mailApp = page.getByRole('link', { name: 'Ouvrir ma messagerie' });
  const draft = new URL((await mailApp.getAttribute('href'))!);
  expect(draft.pathname).toBe('info@canaimpex.com');
  expect(draft.searchParams.get('subject')).toContain('Automatisation en magasin');
  expect(draft.searchParams.get('body')).toContain('Brancher nos étiquettes');
  await page.getByRole('button', { name: 'Modifier ma demande' }).click();
  await expect(page.locator('[name=name]')).toHaveValue('Test Client');
  await page.locator('[name=message]').fill('a'.repeat(1900));
  await page.getByRole('button', { name: 'Relire ma demande' }).click();
  await expect(mailApp).not.toHaveAttribute('href', /body=/);
  await expect(page.getByText(/Votre message est long/)).toBeVisible();
  await page.getByRole('button', { name: 'Copier le texte' }).click();
  await expect(page.getByText('Texte copié')).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(await page.locator('textarea').inputValue());
  expect(posts).toEqual([]);
});

test('changing languages keeps the page, the chosen topic and the local draft', async ({ page }) => {
  await page.goto('/en/contact?service=cyber');
  await expect(page.getByRole('link', { name: 'info@canaimpex.com' })).toHaveAttribute(
    'href',
    'mailto:info@canaimpex.com',
  );
  await expect(page.getByLabel('Topic')).toHaveValue('cyber');
  await page.getByLabel('Topic').selectOption('formation');
  await page.locator('[name=name]').fill('Test Client');
  await page.locator('[name=email]').fill('test@example.org');
  await page.locator('[name=message]').fill('            ');
  await page.getByRole('button', { name: 'Review my request' }).click();
  await expect(page.locator('[name=message]')).toBeFocused();
  await page.locator('[name=message]').fill('Train our team on AI tools.');
  await page.getByRole('link', { name: 'Lire en français' }).click();
  await expect(page).toHaveURL(/\/nous-joindre\?service=cyber$/);
  await expect(page.getByLabel('Sujet')).toHaveValue('formation');
  await expect(page.locator('[name=message]')).toHaveValue('Train our team on AI tools.');
  expect(page.url()).not.toContain('example.org');
});

test('mobile menu opens and navigates without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu' }).press('Enter');
  await expect(page.getByRole('navigation', { name: 'Navigation principale' }).getByText('Services')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Menu' })).toBeFocused();
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('navigation', { name: 'Navigation principale' }).getByText('À propos').click();
  await expect(page).toHaveURL(/\/a-propos$/);
  for (const path of everyPage) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
});

test('former addresses redirect permanently; sitemap, robots and manifest are current', async ({ request }) => {
  for (const [url, target] of [
    ['/fr', '/'],
    ['/fr/contact', '/nous-joindre'],
    ['/fr/digital', '/services'],
    ['/fr/automobile', '/'],
    ['/fr/services/odoo', '/services/odoo'],
    ['/services/suv', '/en'],
    ['/services/odoo/suv', '/en'],
    ['/fr/vehicles/suv', '/'],
    ['/contact', '/en/contact'],
    ['/privacy', '/en/privacy'],
    ['/digital', '/en/services'],
    ['/automobile', '/en'],
    ['/vehicles/van', '/en'],
    ['/quote', '/en'],
    ['/Products.html', '/en'],
    ['/studio', '/'],
  ]) {
    const response = await request.get(url, { maxRedirects: 0 });
    expect(response.status(), url).toBe(308);
    expect(new URL(response.headers().location, 'http://x').pathname, url).toBe(target);
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('/nous-joindre');
  expect(sitemap).toContain('/en/privacy');
  expect(sitemap).not.toMatch(/automobile|vehicle|digital/);
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap:');
  expect((await (await request.get('/manifest.webmanifest')).json()).icons.length).toBeGreaterThan(1);
  expect((await request.get('/unavailable')).status()).toBe(404);
});

test('consent banner loads nothing optional before a choice and can be reopened', async ({ page }) => {
  const optional: string[] = [];
  page.on('request', (request) => {
    if (/_vercel\/(insights|speed-insights)|googletagmanager|google-analytics/.test(request.url())) optional.push(request.url());
  });
  await page.goto('/');
  const banner = page.getByRole('region', { name: 'Vos choix de témoins' });
  await expect(banner).toBeVisible();
  for (const name of ['Tout accepter', 'Tout refuser', 'Personnaliser']) {
    await expect(banner.getByRole('button', { name })).toBeVisible();
  }
  const results = await new AxeBuilder({ page }).include('.consent').analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
  await banner.getByRole('button', { name: 'Personnaliser' }).click();
  await expect(banner.getByRole('checkbox', { name: /Mesure d’audience/ })).not.toBeChecked();
  await banner.getByRole('button', { name: 'Enregistrer mes choix' }).click();
  await expect(banner).toBeHidden();
  const stored = JSON.parse((await page.evaluate(() => localStorage.getItem('cana-consent')))!);
  expect(stored).toMatchObject({ analytics: false, marketing: false });
  expect(stored.expires - Date.now()).toBeGreaterThan(180 * 864e5);
  await page.reload();
  await expect(banner).toBeHidden();
  expect(optional).toEqual([]);
  await page.getByRole('button', { name: 'Gérer mes témoins' }).click();
  await expect(banner).toBeVisible();
  await expect(banner.getByRole('checkbox', { name: /Mesure d’audience/ })).toBeVisible();
  // Google Analytics is not used: neither language offers it.
  await expect(banner).toContainText('Vercel Web Analytics');
  await expect(banner).not.toContainText('Google');
  await page.goto('/en');
  await page.getByRole('button', { name: 'Manage cookies' }).click();
  const english = page.getByRole('region', { name: 'Your cookie choices' });
  await expect(english).toContainText('Vercel Web Analytics');
  await expect(english).not.toContainText('Google');
});

// Photos: every image loads (no broken image, no JS error) on the main pages, on desktop and mobile, in French and English.
const photoPages = {
  fr: ['/', '/services', '/services/odoo', '/a-propos', '/nous-joindre'],
  en: ['/en', '/en/services', '/en/about', '/en/contact'],
};
for (const viewport of [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  for (const [locale, urls] of Object.entries(photoPages)) {
    test(`photos load on the ${locale} main pages (${viewport.name}), with alt text and lazy loading below the fold`, async ({
      page,
    }) => {
      test.setTimeout(90_000);
      await page.setViewportSize(viewport);
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });
      page.on('response', (response) => {
        if (response.request().resourceType() === 'image' && response.status() >= 400)
          errors.push(response.status() + ' ' + response.url());
      });
      for (const url of urls) {
        await page.goto(url);
        const photos = page.locator('main img');
        expect(await photos.count(), url).toBeGreaterThanOrEqual(1);
        // Only the main banner is preloaded; every other photo waits until it nears the screen.
        await expect(page.locator('main img[fetchpriority="high"]'), url).toHaveCount(1);
        await expect(page.locator('main img:not([fetchpriority="high"]):not([loading="lazy"])'), url).toHaveCount(0);
        for (const img of await photos.all()) {
          await expect(img).toHaveAttribute('alt', /\S{3,}/);
          await img.scrollIntoViewIfNeeded();
          const src = await img.getAttribute('src');
          await expect
            .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0), { message: url + ' ' + src })
            .toBe(true);
        }
      }
      expect(errors).toEqual([]);
    });
  }
}

test('the AI + Odoo service speaks of RAG and MCP in plain words, in French and English', async ({ page }) => {
  for (const [url, title, subtitle, bold] of [
    ['/services', 'IA branchée sur Odoo', 'Des indicateurs pertinents et précis pour le contexte de votre propre IA (systèmes RAG et MCP)', 'Des réponses en quelques secondes, plutôt qu’une heure dans les rapports.'],
    ['/en/services', 'AI connected to Odoo', 'Relevant and precise metrics for your own AI context (RAG and MCP systems)', 'Answers in seconds instead of an hour in reports.'],
  ]) {
    await page.goto(url + '#ia');
    const card = page.locator('#ia');
    await expect(card.locator('h2')).toHaveText(title);
    await expect(card.locator('.service-subtitle')).toHaveText(subtitle);
    await expect(card.locator('.benefit')).toHaveText(bold);
    await expect(card.locator('.checklist li')).toHaveCount(4);
    await expect(card).not.toContainText('Model Context Protocol');
  }
  await page.goto('/');
  await expect(page.locator('.services-grid h3').nth(1)).toHaveText('IA branchée sur Odoo');
});

test('under the services, three pictures show the work of CANA with fictional data, in French and English', async ({ page }) => {
  for (const [url, lang, titles, note, other] of [
    ['/', 'fr', ['Posez la question, l’assistant répond', 'Le prix change dans Odoo, l’étiquette suit', 'Votre dossier dans l’espace client'], '* Exemples illustrés avec des données fictives.', '/services'],
    ['/en', 'en', ['Ask the question, the assistant answers', 'The price changes in Odoo, the label follows', 'Your file in the client portal'], '* Illustrated examples with fictional data.', '/en/services'],
  ] as const) {
    await page.goto(url);
    const row = page.getByRole('list', { name: lang === 'fr' ? 'Exemples de notre travail' : 'Examples of our work' });
    await expect(row.locator('h3')).toHaveText(titles.map((title) => title + '*'));
    for (const [index, name] of ['assistant', 'etiquette', 'portail'].entries()) {
      const image = row.locator('img').nth(index);
      await expect(image).toHaveAttribute('src', new RegExp(`visuals%2F${name}-${lang}\\.webp`));
      await expect(image).toHaveAttribute('alt', /\S.{40,}/);
    }
    // The note is said once, at the very end of the footer; each asterisk leads to it.
    const footnote = page.locator('.site-footer .foot > :last-child');
    await expect(footnote).toHaveText(note);
    await expect(page.getByText(note.slice(2))).toHaveCount(1);
    const asterisks = row.getByRole('link', { name: lang === 'fr' ? 'Note : données fictives' : 'Note: fictional data' });
    await expect(asterisks).toHaveCount(3);
    for (const asterisk of await asterisks.all()) await expect(asterisk).toHaveAttribute('href', '#note-exemples');
    await asterisks.first().press('Enter');
    await expect(footnote).toBeFocused();
    await expect(footnote).toBeInViewport();
    // The pictures are only on the home page, so is the note.
    await page.goto(other);
    await expect(page.locator('.site-footer .foot-line')).toBeVisible();
    await expect(page.locator('#note-exemples')).toHaveCount(0);
  }
});
