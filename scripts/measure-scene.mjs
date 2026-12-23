// Cost of the services scene for the rest of the page, on the machine that runs it. Needs a local production server.
// For a machine without a graphics card, run it in a two-processor container with bundled Chromium (CI=1).
import { chromium } from '@playwright/test';

const origin = process.env.MEASURE_ORIGIN || 'http://localhost:3010';
const browser = await chromium.launch(process.env.CI ? {} : { channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.addInitScript(() => {
  window.tasks = [];
  new PerformanceObserver((list) => window.tasks.push(...list.getEntries().map((e) => [Math.round(e.startTime), Math.round(e.duration)]))).observe({ type: 'longtask', buffered: true });
});
await page.goto(origin, { waitUntil: 'networkidle' });
/** Time between two frames of the page, and delay before a timer runs. */
const pulse = (ms) =>
  page.evaluate(
    (duration) =>
      new Promise((resolve) => {
        const frames = [];
        let last = performance.now();
        const start = last;
        requestAnimationFrame(function next(now) {
          frames.push(performance.now() - last);
          last = performance.now();
          if (now - start < duration) requestAnimationFrame(next);
          else {
            frames.sort((a, b) => a - b);
            resolve({ frames: frames.length, median: Math.round(frames[frames.length >> 1]), worst: Math.round(frames.at(-1)) });
          }
        });
      }),
    ms,
  );
console.log('avant la scène', await pulse(1000));
const start = Date.now();
await page.evaluate(() => {
  const track = document.querySelector('[data-services-scene]');
  scrollTo({ top: track.getBoundingClientRect().top + scrollY - 60, behavior: 'instant' });
});
await page.waitForSelector('[data-ready], [data-flat]', { state: 'attached', timeout: 60_000 });
console.log('scène prête après', Date.now() - start, 'ms');
console.log('mise en place', await pulse(3000));
console.log('au repos', await pulse(1500));
await page.locator('[data-services-scene] h3').nth(4).hover();
await page.mouse.move(200, 400, { steps: 3 });
console.log('changement de service', await pulse(2500));
console.log('état', await page.evaluate(() => ({ ...document.querySelector('[data-services-scene]').dataset })));
console.log('tâches longues', JSON.stringify(await page.evaluate(() => window.tasks)));
await browser.close();
