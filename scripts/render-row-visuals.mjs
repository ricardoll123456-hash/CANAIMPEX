// Renders the still 3D visuals of the home page row to public/visuals.
// Usage: node scripts/render-row-visuals.mjs [name ...]   Draft quality: DRAFT=1
import { mkdir, readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { build } from 'esbuild';
import sharp from 'sharp';

const localized = ['assistant', 'etiquette', 'portail'];
const plain = ['ecoute', 'propose', 'livre'];
const wanted = process.argv.slice(2);
const jobs = [...localized.flatMap((name) => [[name, 'fr'], [name, 'en']]), ...plain.map((name) => [name, ''])].filter(
  ([name]) => !wanted.length || wanted.includes(name),
);
const [width, height, samples] = process.env.DRAFT ? [800, 600, 16] : [1600, 1200, 96];

const bundle = await build({ entryPoints: ['scripts/row-visuals/scene.ts'], bundle: true, write: false, format: 'iife', tsconfig: 'tsconfig.json' });
const font = (await readFile('public/fonts/manrope-latin-wght-normal.woff2')).toString('base64');
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu'] });
const page = await browser.newPage();
page.on('pageerror', (error) => console.error(error.message));
await page.setContent(`<style>@font-face{font-family:Manrope;font-weight:200 800;src:url(data:font/woff2;base64,${font})}</style>`);
await page.addScriptTag({ content: bundle.outputFiles[0].text });
await mkdir('public/visuals', { recursive: true });
for (const [name, lang] of jobs) {
  const url = await page.evaluate((job) => window.renderVisual(...job), [name, lang || 'fr', width, height, samples]);
  const file = `public/visuals/${name}${lang && '-' + lang}.webp`;
  await sharp(Buffer.from(url.split(',')[1], 'base64')).webp({ quality: 92 }).toFile(file);
  console.log(file);
}
await browser.close();
