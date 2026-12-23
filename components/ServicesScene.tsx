'use client';

import { useEffect, useRef } from 'react';
import type { ServicesScene as Scene } from '@/lib/services-scene';
import styles from './ServicesScene.module.css';

/**
 * Stage of the home page's services section. The list (children) is plain server-rendered HTML; this component
 * adds the 3D turntable beside it and keeps both on the same service. The 3D code is downloaded only when the
 * visitor gets near the section. Without WebGL the list is laid out as a simple grid (data-flat).
 */
export function ServicesScene({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = root.current!;
    const view = holder.current!;
    const stage = view.parentElement!;
    const items = [...track.querySelectorAll<HTMLElement>('li')];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cleanup = new AbortController();
    const { signal } = cleanup;
    let scene: Scene | null = null;
    let build = 0;
    let active = 0;
    let scrolled = -1;
    let wanted = false;
    let onScreen = false;

    function activate(index: number) {
      if (index < 0 || index === active) return;
      active = index;
      items.forEach((item, i) => item.toggleAttribute('data-active', i === index));
      scene?.setActive(index);
    }

    /** Side by side, the stage is pinned and the list stays put; stacked, the list scrolls under the scene. */
    const pinned = () => getComputedStyle(items[0]).position === 'absolute';

    function fromScroll() {
      if (reduced.matches || 'flat' in track.dataset) return;
      let index = 0;
      const box = track.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      if (pinned()) {
        const room = box.height - stage.offsetHeight;
        const passed = stage.getBoundingClientRect().top - box.top;
        index = Math.min(items.length - 1, Math.floor((passed / room) * items.length));
      } else {
        const beside = getComputedStyle(stage).display === 'grid';
        const top = beside ? view.getBoundingClientRect().top : view.getBoundingClientRect().bottom;
        const line = top + (window.innerHeight - top) * 0.36;
        items.forEach((item, i) => {
          if (item.getBoundingClientRect().top <= line) index = i;
        });
      }
      // The latest gesture wins: scrolling takes over only once it reaches another service.
      if (index !== scrolled) {
        scrolled = index;
        activate(index);
      }
    }

    function run() {
      const running = onScreen && !document.hidden;
      scene?.setRunning(running);
      track.toggleAttribute('data-running', Boolean(scene) && running && !reduced.matches);
    }

    function flatten() {
      build += 1;
      scene?.dispose();
      scene = null;
      view.replaceChildren();
      track.removeAttribute('data-ready');
      track.removeAttribute('data-running');
      track.setAttribute('data-flat', '');
    }

    async function mount() {
      const id = (build += 1);
      scene?.dispose();
      scene = null;
      track.removeAttribute('data-ready');
      const canvas = document.createElement('canvas');
      view.replaceChildren(canvas);
      try {
        const { createServicesScene } = await import('@/lib/services-scene');
        if (id !== build) return;
        const created = await createServicesScene(canvas, reduced.matches, active);
        if (id !== build) return created.dispose();
        scene = created;
        scene.setActive(active);
        canvas.addEventListener('webglcontextlost', () => id === build && flatten(), { signal });
        track.setAttribute('data-ready', '');
        run();
      } catch {
        // No WebGL, or the 3D file could not be downloaded: every service stays readable in the grid.
        if (id === build) flatten();
      }
    }

    // Download when the section gets near, and never before the visitor scrolls unless it is already in view.
    let near = false;
    function load() {
      if (wanted || !(onScreen || (near && window.scrollY > 0))) return;
      wanted = true;
      if ('requestIdleCallback' in window) window.requestIdleCallback(() => !signal.aborted && mount(), { timeout: 400 });
      else setTimeout(() => !signal.aborted && mount(), 50);
    }
    const nearby = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      load();
    }, { rootMargin: '70% 0px' });
    const visible = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      load();
      run();
    });
    nearby.observe(track);
    visible.observe(view);

    let queued = 0;
    const onScroll = () => {
      load();
      queued ||= requestAnimationFrame(() => {
        queued = 0;
        fromScroll();
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true, signal });
    window.addEventListener('resize', onScroll, { passive: true, signal });
    document.addEventListener('visibilitychange', run, { signal });
    reduced.addEventListener('change', () => wanted && !('flat' in track.dataset) && mount(), { signal });

    items.forEach((item, index) => {
      item.addEventListener('focusin', () => activate(index), { signal });
      item.addEventListener('click', () => activate(index), { signal });
      // pointermove, not pointerenter: a page scrolling under a still pointer is not a choice.
      item.addEventListener(
        'pointermove',
        (event) => {
          if (event.pointerType === 'mouse' && (event.movementX || event.movementY)) activate(index);
        },
        { signal },
      );
    });
    view.addEventListener(
      'pointermove',
      (event) => {
        if (!scene || reduced.matches || event.pointerType !== 'mouse' || !(event.movementX || event.movementY)) return;
        const index = scene.pick(event.clientX, event.clientY);
        view.style.cursor = index < 0 ? '' : 'pointer';
        activate(index);
      },
      { signal },
    );
    view.addEventListener(
      'click',
      (event) => {
        if (!scene || reduced.matches) return;
        const index = scene.pick(event.clientX, event.clientY);
        if (index < 0) return;
        activate(index);
        // Stacked layout: bring the text of the chosen object under the scene.
        if (!pinned()) items[index].scrollIntoView({ block: 'start', behavior: 'smooth' });
      },
      { signal },
    );
    fromScroll();

    return () => {
      build += 1;
      cleanup.abort();
      nearby.disconnect();
      visible.disconnect();
      cancelAnimationFrame(queued);
      scene?.dispose();
      view.replaceChildren();
    };
  }, []);

  return (
    <div className={styles.track} ref={root} data-services-scene="">
      <div className={styles.stage}>
        <div className={styles.view} ref={holder} aria-hidden="true" />
        {children}
      </div>
    </div>
  );
}
