import { chromium } from '@playwright/test';
// Run against a built local production server (npm run start -- --port 3010).
const origin = process.env.MEASURE_ORIGIN || 'http://localhost:3010';
const browser = await chromium.launch(process.env.CI ? {} : { channel: 'chrome' });
try {
  const result = {};
  for (const [name, viewport] of [
    ['desktop', { width: 1440, height: 900 }],
    ['mobile', { width: 390, height: 844 }],
  ]) {
    const page = await browser.newPage({ viewport });
    const sizes = { js: 0, css: 0, font: 0, image: 0, document: 0 };
    page.on('response', async (response) => {
      const type = response.request().resourceType();
      const key = { script: 'js', stylesheet: 'css', font: 'font', image: 'image', document: 'document' }[type];
      if (!key) return;
      const length = Number(response.headers()['content-length']) || (await response.body().catch(() => Buffer.alloc(0))).length;
      sizes[key] += length;
    });
    await page.goto(origin, { waitUntil: 'networkidle' });
    const lcp = await page.evaluate(
      () =>
        new Promise((resolve) => {
          new PerformanceObserver((list) => resolve(Math.round(list.getEntries().at(-1).startTime))).observe({
            type: 'largest-contentful-paint',
            buffered: true,
          });
        }),
    );
    result[name] = { ...sizes, labLcpMs: lcp };
    await page.close();
  }
  console.log(JSON.stringify(result, null, 2));
} finally {
  await browser.close();
}
