import { expect, test } from '@playwright/test';
import { active, announceGraphicsCard, scene, scrollToService } from './scene';

// The real 3D scene, drawn. Test machines have no graphics card: their processor compiles and draws what a graphics
// card does in milliseconds, and the page freezes meanwhile (visitors in that case get the list, see lib/webgl.ts).
// Hence the longer waits here, and a project of its own that runs after every other test (playwright.config.ts).
const drawn = { timeout: 45_000 };
test.describe.configure({ mode: 'default', timeout: 120_000 });

test.beforeEach(async ({ page }) => {
  await announceGraphicsCard(page);
  await page.addInitScript(() =>
    localStorage.setItem(
      'cana-consent',
      JSON.stringify({ v: 1, analytics: false, marketing: false, date: '', expires: Date.now() + 864e5 }),
    ),
  );
});

test('the scene is downloaded near the section, moves, answers the pointer and stops off screen', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  const scripts: string[] = [];
  page.on('request', (request) => request.resourceType() === 'script' && scripts.push(request.url()));
  await page.goto('/', { waitUntil: 'networkidle' });
  const before = scripts.length;
  await page.waitForTimeout(800);
  expect(scripts.length).toBe(before);
  await expect(page.locator(`${scene} canvas`)).toHaveCount(0);
  await scrollToService(page, 3);
  await expect(page.locator(scene)).toHaveAttribute('data-ready', '', drawn);
  await expect(page.locator(scene)).toHaveAttribute('data-running', '', drawn);
  expect(scripts.length).toBeGreaterThan(before);
  const canvas = page.locator(`${scene} canvas`);
  const first = await canvas.screenshot(drawn);
  await scrollToService(page, 1);
  await expect.poll(async () => (await canvas.screenshot(drawn)).equals(first), drawn).toBe(false);
  // The object on the left of the turntable is another service.
  await expect.poll(() => active(page), drawn).toEqual([1]);
  const box = (await canvas.boundingBox())!;
  await expect
    .poll(async () => {
      for (const x of [0.14, 0.17, 0.2, 0.23]) await page.mouse.move(box.x + box.width * x, box.y + box.height * 0.45);
      return (await active(page))[0];
    }, drawn)
    .not.toBe(1);
  await page.locator('.site-footer').scrollIntoViewIfNeeded();
  await expect(page.locator(scene)).not.toHaveAttribute('data-running', '', drawn);
  expect(errors).toEqual([]);
});

test('in reduced motion, the scene is one fixed picture', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.mouse.wheel(0, 500);
  await expect(page.locator(scene)).toHaveAttribute('data-ready', '', drawn);
  await expect(page.locator(scene)).not.toHaveAttribute('data-running', '');
  await expect(page.locator(`${scene} li p`).nth(5)).toHaveCSS('opacity', '1');
  const canvas = page.locator(`${scene} canvas`);
  const first = await canvas.screenshot(drawn);
  await page.waitForTimeout(700);
  expect((await canvas.screenshot(drawn)).equals(first)).toBe(true);
});
