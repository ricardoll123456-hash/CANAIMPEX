// Generates every brand file in public/brand from the logo geometry (track C) and the brand fonts.
// Text is outlined with fontkit, so the exports need no installed or remote fonts.
import sharp from 'sharp';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {create as createFont} from 'fontkit';

const fonts = 'node_modules/@fontsource/';
const load = async (file) => createFont(await readFile(fonts + file));
const heavy = await load('manrope/files/manrope-latin-800-normal.woff2');
const bold = await load('manrope/files/manrope-latin-700-normal.woff2');
const medium = await load('manrope/files/manrope-latin-500-normal.woff2');
const serif = await load('instrument-serif/files/instrument-serif-latin-400-italic.woff2');

const color = {
  marine: '#07162D',
  bleu: '#164DCE',
  ciel: '#6D9DFF',
  encre: '#0B1424',
  blanc: '#FFFFFF',
  brume: '#C9D2E3',
};

/** Outlines a string; returns the SVG group and the advance width. */
function lettering(text, font, size, x, y, fill, spacing = 0) {
  const run = font.layout(text);
  const scale = size / font.unitsPerEm;
  let cursor = x;
  const paths = run.glyphs.map((glyph, index) => {
    const position = run.positions[index];
    const d = glyph.path.toSVG();
    const out = d
      ? `<path transform="translate(${(cursor + position.xOffset * scale).toFixed(2)} ${(y - position.yOffset * scale).toFixed(2)}) scale(${scale.toFixed(5)} ${(-scale).toFixed(5)})" d="${d}"/>`
      : '';
    cursor += position.xAdvance * scale + spacing;
    return out;
  });
  return {svg: `<g fill="${fill}">${paths.join('')}</g>`, width: cursor - x - spacing};
}

// Track C mark: three oblique bars, the short one in colour. Bars lean 24°.
const lean = Math.tan((24 * Math.PI) / 180);
function bars(x, y, height, accent, main) {
  const unit = height / 36;
  const width = 9 * unit;
  const gap = 3 * unit;
  const bottom = y + height;
  const shift = (h) => h * lean;
  const bar = (x0, from, to, fill) => {
    // x0 is the left edge on the bottom line of the mark; from/to are y coordinates.
    const a = x0 + shift(bottom - to);
    const b = x0 + shift(bottom - from);
    return `<path fill="${fill}" d="M${a.toFixed(2)} ${to.toFixed(2)}H${(a + width).toFixed(2)}L${(b + width).toFixed(2)} ${from.toFixed(2)}H${b.toFixed(2)}Z"/>`;
  };
  const step = width + gap;
  return {
    svg:
      bar(x, y + 15 * unit, bottom, accent) +
      bar(x + step, y, bottom, main) +
      bar(x + 2 * step, y, y + 28 * unit, main),
    width: 2 * step + width + shift(height),
  };
}

function mark(accent, main) {
  const m = bars(2, 2, 36, accent, main);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${(m.width + 4).toFixed(2)} 40" role="img" aria-label="Cana Impex Group inc.">${m.svg}</svg>`;
}

function tile(size = 64, inset = 0.2) {
  // Rounded marine square with the mark centred, used for favicons and app icons.
  const height = size * (1 - inset * 2) * 0.78;
  const m = bars(0, 0, height, color.ciel, color.blanc);
  const x = (size - m.width) / 2;
  const y = (size - height) / 2;
  const inner = bars(x, y, height, color.ciel, color.blanc).svg;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${size * 0.22}" fill="${color.marine}"/>${inner}</svg>`;
}

function maskable(size = 512) {
  const height = size * 0.36;
  const m = bars(0, 0, height, color.ciel, color.blanc);
  const inner = bars((size - m.width) / 2, (size - height) / 2, height, color.ciel, color.blanc).svg;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="${color.marine}"/>${inner}</svg>`;
}

function logo(text, accent, main) {
  const m = bars(2, 6, 40, accent, main);
  const x = m.width + 16;
  const name = lettering('Cana Impex', heavy, 30, x, 31, text, -1.3);
  const group = lettering('GROUP INC.', bold, 10.5, x + 1, 47, text, 4.2);
  const width = Math.ceil(x + Math.max(name.width, group.width) + 4);
  return {
    width,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="52" viewBox="0 0 ${width} 52" role="img" aria-label="Cana Impex Group inc."><title>Cana Impex Group inc.</title>${m.svg}${name.svg}${group.svg}</svg>`,
  };
}

function social(locale) {
  const fr = locale === 'fr';
  const brand = logo(color.blanc, color.ciel, color.blanc);
  const inner = brand.svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(/<title>.*?<\/title>/, '');
  const first = fr ? 'La techno des grands,' : 'Big-company tech,';
  const second = fr ? 'à la taille des PME.' : 'sized for small business.';
  const support = fr ? 'Un seul interlocuteur. Zéro jargon.' : 'One point of contact. Zero jargon.';
  const services = fr
    ? 'Odoo · IA · Cybersécurité · Automatisation en magasin'
    : 'Odoo · AI · Cybersecurity · In-store automation';
  const line1 = lettering(first, heavy, 76, 80, 300, color.blanc, -2.6);
  const line2 = lettering(second, serif, 92, 80, 398, color.ciel, -0.5);
  const line3 = lettering(support, medium, 32, 82, 478, color.brume, -0.3);
  const line4 = lettering(services, bold, 22, 82, 560, color.ciel, 0.4);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="${color.marine}"/><g transform="translate(80 72) scale(1.5)">${inner}</g>${line1.svg}${line2.svg}${line3.svg}${line4.svg}</svg>`;
}

/** Wraps PNG images in an ICO container (PNG-compressed entries are valid ICO). */
function ico(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({size, data}, index) => {
    const at = 6 + index * 16;
    header.writeUInt8(size >= 256 ? 0 : size, at);
    header.writeUInt8(size >= 256 ? 0 : size, at + 1);
    header.writeUInt16LE(1, at + 4);
    header.writeUInt16LE(32, at + 6);
    header.writeUInt32LE(data.length, at + 8);
    header.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((image) => image.data)]);
}

await mkdir('public/brand', {recursive: true});
const reverse = logo(color.blanc, color.ciel, color.blanc);
const primary = logo(color.encre, color.bleu, color.marine);
await writeFile('public/brand/logo-reverse.svg', reverse.svg);
await writeFile('public/brand/logo-primary.svg', primary.svg);
await writeFile('public/brand/mark.svg', mark(color.bleu, color.marine));
await writeFile('public/brand/mark-reverse.svg', mark(color.ciel, color.blanc));
await writeFile('public/brand/favicon.svg', tile(64));
const png = (svg, size) => sharp(Buffer.from(svg), {density: 300}).resize(size, size).png().toBuffer();
const sizes = {16: await png(tile(64), 16), 32: await png(tile(64), 32), 48: await png(tile(64), 48)};
await writeFile('public/favicon.ico', ico(Object.entries(sizes).map(([size, data]) => ({size: Number(size), data}))));
await writeFile('public/brand/favicon-32.png', sizes[32]);
await writeFile('public/brand/apple-touch-icon.png', await sharp(Buffer.from(maskable(180)), {density: 300}).resize(180, 180).png().toBuffer());
await writeFile('public/brand/icon-192.png', await png(tile(64), 192));
await writeFile('public/brand/icon-512.png', await png(tile(64), 512));
await writeFile('public/brand/icon-maskable-512.png', await png(maskable(512), 512));
for (const size of [420, 840]) {
  await sharp(Buffer.from(primary.svg), {density: 400}).resize(size).png().toFile(`public/brand/logo-${size}.png`);
}
for (const locale of ['fr', 'en']) {
  await sharp(Buffer.from(social(locale)), {density: 96}).jpeg({quality: 88, mozjpeg: true}).toFile(`public/brand/og-${locale}.jpg`);
}
console.log('Brand files written to public/brand', {logoWidth: reverse.width});
