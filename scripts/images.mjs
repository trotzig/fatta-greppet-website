// Skapar ikoner och delningsbild. Kör `npm run images` om logotypen eller porträtten ändras.
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';

const vin = '#700018';
const fav = readFileSync('public/favicon.svg');
const square = Buffer.from(fav.toString().replace(' rx="72"', ''));
await sharp(square).resize(180).png().toFile('public/apple-touch-icon.png');
await sharp(square).resize(192).png().toFile('public/icon-192.png');
await sharp(square).resize(512).png().toFile('public/icon-512.png');

// favicon.ico: en ICO-behållare runt en 48 px PNG (Google vill ha minst 48 px)
const png = await sharp(fav).resize(48).png().toBuffer();
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(1, 4);
head[6] = 48;
head[7] = 48;
head.writeUInt16LE(1, 10);
head.writeUInt16LE(32, 12);
head.writeUInt32LE(png.length, 14);
head.writeUInt32LE(22, 18);
writeFileSync('public/favicon.ico', Buffer.concat([head, png]));

// Delningsbild 1200x630
const H = 540;
const bust = (n) => sharp(`src/assets/${n}.webp`).resize({ height: H }).png().toBuffer();
const fade = Buffer.from(
  `<svg width="432" height="${H}"><linearGradient id="g"><stop stop-opacity="0"/><stop offset=".22"/></linearGradient><rect width="432" height="${H}" fill="url(#g)"/></svg>`,
);
const max = await sharp(await bust('max')).composite([{ input: fade, blend: 'dest-in' }]).png().toBuffer();
const logo = await sharp('src/assets/logo.svg', { density: 100 }).resize({ height: 590 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: vin } })
  .composite([
    { input: max, left: 378, top: 90 },
    { input: await bust('olle'), left: 768, top: 90 },
    { input: await bust('petter'), left: 572, top: 90 },
    { input: logo, left: 34, top: 40 },
  ])
  .jpeg({ quality: 88 })
  .toFile('public/delning.jpg');
