import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { href, serviceIds, services } from '../../lib/content';
import { active, holdDownload, scene, scrollToService } from './scene';

// Home page services section: real HTML list, driven together with a 3D scene (components/ServicesScene.tsx).
// The list, its gestures and its fallbacks. The drawing itself is tested in scene-3d.spec.ts.

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      'cana-consent',
      JSON.stringify({ v: 1, analytics: false, marketing: false, date: '', expires: Date.now() + 864e5 }),
    ),
  );
});

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  return errors;
}

for (const locale of ['fr', 'en'] as const) {
  test(`${locale} services stay real HTML, with every title, text and link, and no serious accessibility issue`, async ({ page }) => {
    await holdDownload(page);
    await page.goto(href(locale));
    await scrollToService(page, 2);
    await expect.poll(() => active(page)).toEqual([2]);
    for (const [index, id] of serviceIds.entries()) {
      const item = page.locator('.services-grid > li').nth(index);
      await expect(item.locator('h3')).toHaveText(services[locale][id].title);
      await expect(item.locator('p')).toHaveText(services[locale][id].summary);
      await expect(item.getByRole('link', { name: services[locale][id].title })).toHaveAttribute('href', href(locale, 'services', id));
    }
    const results = await new AxeBuilder({ page }).include(scene).analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
}

test('scrolling, pointing at a title or tabbing to a link brings its service forward', async ({ page }) => {
  await holdDownload(page);
  await page.goto('/');
  for (const index of serviceIds.keys()) {
    await scrollToService(page, index);
    await expect.poll(() => active(page)).toEqual([index]);
    await expect(page.locator(`${scene} li`).nth(index).locator('p')).toHaveCSS('opacity', '1');
  }
  await scrollToService(page, 0);
  await expect.poll(() => active(page)).toEqual([0]);
  // Two moves, as a real mouse: a single event without movement is what a scrolling page produces.
  await page.locator(`${scene} h3`).nth(3).hover();
  await page.locator(`${scene} h3`).nth(3).hover({ position: { x: 60, y: 20 } });
  await expect.poll(() => active(page)).toEqual([3]);
  await page.locator(`${scene} li a`).first().focus();
  for (let index = 1; index < 6; index += 1) {
    await page.keyboard.press('Tab');
    await expect(page.locator(`${scene} li a`).nth(index)).toBeFocused();
    await expect.poll(() => active(page)).toEqual([index]);
  }
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/services#marketing$/);
});

for (const card of ['with', 'without'] as const) {
  test(`scrolling through the services never shifts the layout, ${card} a graphics card`, async ({ page }) => {
    if (card === 'with') await holdDownload(page);
    await page.addInitScript(() => {
      const log = ((window as unknown as { shifts: number[] }).shifts = []) as number[];
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) log.push((entry as unknown as { value: number }).value);
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto('/');
    for (let i = 0; i < 26; i += 1) {
      await page.mouse.wheel(0, 120);
      await page.waitForTimeout(60);
    }
    if (card === 'without') await expect(page.locator(scene)).toHaveAttribute('data-flat', '');
    const total = await page.evaluate(() => (window as unknown as { shifts: number[] }).shifts.reduce((a, b) => a + b, 0));
    expect(total).toBeLessThan(0.01);
  });
}

async function expectEveryServiceReadable(page: Page) {
  for (const id of serviceIds) {
    const item = page.locator('.services-grid > li', { hasText: services.fr[id].title }).filter({ hasText: services.fr[id].summary });
    await expect(item.locator('p')).toBeVisible();
    await expect(item.locator('p')).toHaveCSS('opacity', '1');
    await expect(item.getByRole('link')).toHaveCSS('opacity', '1');
  }
}

test('without a graphics card, the 3D is neither downloaded nor drawn, and every service is readable', async ({ page }) => {
  const errors = collectErrors(page);
  await page.addInitScript(() => {
    const read = WebGL2RenderingContext.prototype.getParameter;
    WebGL2RenderingContext.prototype.getParameter = function (name: number) {
      return name === 0x9246 ? 'Google SwiftShader' : read.call(this, name);
    };
  });
  const scripts: string[] = [];
  await page.goto('/', { waitUntil: 'networkidle' });
  page.on('request', (request) => request.resourceType() === 'script' && scripts.push(request.url()));
  await page.mouse.wheel(0, 500);
  await expect(page.locator(scene)).toHaveAttribute('data-flat', '');
  await expect(page.locator(`${scene} canvas`)).toHaveCount(0);
  await expectEveryServiceReadable(page);
  await page.waitForLoadState('networkidle');
  expect(scripts).toEqual([]);
  expect(errors).toEqual([]);
});

test('without WebGL, every service is readable in a plain grid', async ({ page }) => {
  const errors = collectErrors(page);
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto('/');
  await page.mouse.wheel(0, 500);
  await expect(page.locator(scene)).toHaveAttribute('data-flat', '');
  await expect(page.locator(`${scene} canvas`)).toHaveCount(0);
  await expectEveryServiceReadable(page);
  await expect(page.locator(`${scene} li svg`).first()).toBeVisible();
  expect(errors).toEqual([]);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('every service is readable in a plain grid', async ({ page }) => {
    await page.goto('/');
    await expectEveryServiceReadable(page);
  });
});
