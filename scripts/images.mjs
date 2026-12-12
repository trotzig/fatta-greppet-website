// Skapar ikoner och delningsbild. Kör `npm run images` om faviconen eller soffbilden ändras.
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';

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

// Delningsbild 1200x630, beskuren runt soffan
await sharp('src/assets/soffan.jpg')
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .jpeg({ quality: 88 })
  .toFile('public/delning.jpg');
