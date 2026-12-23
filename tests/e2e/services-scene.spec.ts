import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { href, serviceIds, services } from '../../lib/content';

// Home page services section: real HTML list, driven together with a 3D scene (components/ServicesScene.tsx).
const scene = '[data-services-scene]';
/** CI has no graphics card: the processor compiles and draws the scene. */
const ready = { timeout: 30_000 };
test.describe.configure({ timeout: 90_000 });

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

/** Scrolls to the part of the pinned stage that belongs to one service. */
async function scrollToService(page: Page, index: number) {
  await page.evaluate(
    ([selector, i]) => {
      const track = document.querySelector<HTMLElement>(selector as string)!;
      const stage = track.firstElementChild as HTMLElement;
      const start = track.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(stage).top);
      const room = track.offsetHeight - stage.offsetHeight;
      scrollTo({ top: start + (room * (Number(i) + 0.5)) / 6, behavior: 'instant' });
    },
    [scene, index],
  );
}

const active = (page: Page) =>
  page.locator(`${scene} li`).evaluateAll((items) => items.flatMap((item, i) => (item.hasAttribute('data-active') ? [i] : [])));

for (const locale of ['fr', 'en'] as const) {
  test(`${locale} services stay real HTML, with every title, text and link, and no serious accessibility issue`, async ({ page }) => {
    await page.goto(href(locale));
    await scrollToService(page, 2);
    await expect(page.locator(scene)).toHaveAttribute('data-ready', '', ready);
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

test('services scene is downloaded near the section, follows the scroll, moves, and stops off screen', async ({ page }) => {
  const errors = collectErrors(page);
  const scripts: string[] = [];
  page.on('request', (request) => request.resourceType() === 'script' && scripts.push(request.url()));
  await page.goto('/', { waitUntil: 'networkidle' });
  const before = scripts.length;
  await page.waitForTimeout(800);
  expect(scripts.length).toBe(before);
  await expect(page.locator(`${scene} canvas`)).toHaveCount(0);
  for (const index of serviceIds.keys()) {
    await scrollToService(page, index);
    await expect.poll(() => active(page)).toEqual([index]);
    await expect(page.locator(`${scene} li`).nth(index).locator('p')).toHaveCSS('opacity', '1');
  }
  await expect(page.locator(scene)).toHaveAttribute('data-ready', '', ready);
  await expect(page.locator(scene)).toHaveAttribute('data-running', '', ready);
  expect(scripts.length).toBeGreaterThan(before);
  const canvas = page.locator(`${scene} canvas`);
  const first = await canvas.screenshot();
  await scrollToService(page, 2);
  await expect.poll(async () => (await canvas.screenshot()).equals(first)).toBe(false);
  await page.locator('.site-footer').scrollIntoViewIfNeeded();
  await expect(page.locator(scene)).not.toHaveAttribute('data-running', '');
  expect(errors).toEqual([]);
});

test('pointing at a title or an object, or tabbing to a link, brings its service forward', async ({ page }) => {
  await page.goto('/');
  await scrollToService(page, 0);
  await expect(page.locator(scene)).toHaveAttribute('data-running', '', ready);
  // Two moves, as a real mouse: a single event without movement is what a scrolling page produces.
  await page.locator(`${scene} h3`).nth(3).hover();
  await page.locator(`${scene} h3`).nth(3).hover({ position: { x: 60, y: 20 } });
  await expect.poll(() => active(page)).toEqual([3]);
  // The object on the left of the turntable is another service.
  const box = (await page.locator(`${scene} canvas`).boundingBox())!;
  await expect
    .poll(async () => {
      for (const x of [0.14, 0.17, 0.2, 0.23]) await page.mouse.move(box.x + box.width * x, box.y + box.height * 0.45);
      return (await active(page))[0];
    }, ready)
    .not.toBe(3);
  await page.locator(`${scene} li a`).first().focus();
  for (let index = 1; index < 6; index += 1) {
    await page.keyboard.press('Tab');
    await expect(page.locator(`${scene} li a`).nth(index)).toBeFocused();
    await expect.poll(() => active(page)).toEqual([index]);
  }
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/services#marketing$/);
});

test('scrolling through the services never shifts the layout', async ({ page }) => {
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
  await expect(page.locator(scene)).toHaveAttribute('data-ready', '', ready);
  const total = await page.evaluate(() => (window as unknown as { shifts: number[] }).shifts.reduce((a, b) => a + b, 0));
  expect(total).toBeLessThan(0.01);
});

async function expectEveryServiceReadable(page: Page) {
  for (const id of serviceIds) {
    const item = page.locator('.services-grid > li', { hasText: services.fr[id].title }).filter({ hasText: services.fr[id].summary });
    await expect(item.locator('p')).toBeVisible();
    await expect(item.locator('p')).toHaveCSS('opacity', '1');
    await expect(item.getByRole('link')).toHaveCSS('opacity', '1');
  }
}

test.describe('reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });
  test('services scene is one fixed picture, with every service readable', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto('/');
    await page.mouse.wheel(0, 500);
    await expect(page.locator(scene)).toHaveAttribute('data-ready', '', ready);
    await expect(page.locator(scene)).not.toHaveAttribute('data-running', '');
    await expectEveryServiceReadable(page);
    const canvas = page.locator(`${scene} canvas`);
    const first = await canvas.screenshot();
    await page.waitForTimeout(700);
    expect((await canvas.screenshot()).equals(first)).toBe(true);
    expect(errors).toEqual([]);
  });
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
