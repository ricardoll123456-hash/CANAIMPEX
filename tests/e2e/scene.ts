import type { Page } from '@playwright/test';

export const scene = '[data-services-scene]';

/**
 * Test browsers have no graphics card and the site then shows the plain list. This makes the browser announce one,
 * so the animated layout and the scene can be tested. It changes nothing in the site.
 */
export async function announceGraphicsCard(page: Page) {
  await page.addInitScript(() => {
    const read = WebGL2RenderingContext.prototype.getParameter;
    WebGL2RenderingContext.prototype.getParameter = function (name: number) {
      return name === 0x9246 || name === this.RENDERER ? 'Test graphics card' : read.call(this, name);
    };
  });
}

/** Keeps the 3D file "still downloading": the list and its gestures must already work, and nothing is drawn. */
export async function holdDownload(page: Page) {
  await announceGraphicsCard(page);
  await page.addInitScript(() => {
    // The first script requested after the page has loaded near the section is the 3D file.
    const append = Node.prototype.appendChild;
    Node.prototype.appendChild = function <T extends Node>(node: T): T {
      if (node instanceof HTMLScriptElement && document.querySelector('[data-services-scene] canvas')) return node;
      return append.call(this, node) as T;
    };
  });
}

/** Scrolls to the part of the pinned stage that belongs to one service. */
export async function scrollToService(page: Page, index: number) {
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

export const active = (page: Page) =>
  page.locator(`${scene} li`).evaluateAll((items) => items.flatMap((item, i) => (item.hasAttribute('data-active') ? [i] : [])));
