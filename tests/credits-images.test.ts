import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { photos, servicePhotos, type Photo } from '../lib/images';

const root = process.cwd();
const imagesDir = join(root, 'public/images');
const credits = readFileSync(join(root, 'docs/credits-images.md'), 'utf8');

/** Every file under public/images, as "public/images/…" paths. */
function listImages(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return listImages(path);
    return entry.name.startsWith('.') ? [] : [relative(root, path).split('\\').join('/')];
  });
}

/** Rows of the credits table, keyed by file: the cells after the file name. */
const rows = new Map(
  credits
    .split('\n')
    .filter((line) => line.startsWith('| `public/images/'))
    .map((line) => {
      const cells = line.split('|').slice(1, -1).map((cell) => cell.trim());
      return [cells[0].replaceAll('`', ''), cells.slice(1)] as const;
    }),
);

const allowedLicences = [/\[Licence Unsplash\]\(https:\/\/unsplash\.com\/license\)/, /\[Licence Pexels\]\(https:\/\/www\.pexels\.com\/license\/?\)/, /\bCC0\b/, /domaine public/i];

describe('docs/credits-images.md', () => {
  const images = listImages(imagesDir);

  it('lists every image of public/images', () => {
    expect(images.length).toBeGreaterThan(0);
    expect(images.filter((image) => !rows.has(image))).toEqual([]);
  });

  it('lists only files that exist', () => {
    expect([...rows.keys()].filter((file) => !existsSync(join(root, file)))).toEqual([]);
  });

  it('gives a source URL, an author and a permitted licence for each image', () => {
    for (const [file, [subject, , source, author, licence]] of rows) {
      expect(subject, file).toBeTruthy();
      expect(source, file).toMatch(/\]\(https:\/\/(unsplash\.com\/photos|www\.pexels\.com\/photo|commons\.wikimedia\.org\/wiki\/File:)/);
      expect(author, file).toBeTruthy();
      expect(allowedLicences.some((pattern) => pattern.test(licence)), `${file}: ${licence}`).toBe(true);
      expect(licence, file).not.toMatch(/BY-SA|CC BY|Unsplash\+/i);
    }
  });
});

describe('lib/images.ts', () => {
  const all: Photo[] = [...Object.values(photos), ...Object.values(servicePhotos)];

  it('points to credited files whose size matches the declared width and height', async () => {
    for (const photo of all) {
      const file = 'public' + photo.src;
      expect(rows.has(file), file).toBe(true);
      const { width, height } = await sharp(join(root, file)).metadata();
      expect([width, height], file).toEqual([photo.width, photo.height]);
      // Only the full-width photo band needs more than 1920 px (Retina and wide screens).
      expect(width, file).toBeLessThanOrEqual(photo === photos.gatineauParkAutumn ? 3840 : 1920);
    }
  });

  it('describes every photo in French and in English', () => {
    for (const photo of all) {
      expect(photo.alt.fr.length, photo.src).toBeGreaterThan(20);
      expect(photo.alt.en.length, photo.src).toBeGreaterThan(20);
      expect(photo.alt.fr).not.toBe(photo.alt.en);
    }
  });
});
