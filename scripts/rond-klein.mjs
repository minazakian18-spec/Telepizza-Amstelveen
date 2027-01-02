// Kleine versies van foto's voor telefoons. Draai opnieuw na een nieuwe foto in public/images/menu/rond/: node scripts/rond-klein.mjs
import sharp from 'sharp';
import { mkdirSync, readdirSync } from 'fs';
const dir = 'public/images/menu/rond/';
mkdirSync(dir + 's', { recursive: true });
await Promise.all(readdirSync(dir).filter(f => f.endsWith('.webp')).map(f => sharp(dir + f).resize(320, 320).webp({ quality: 74, alphaQuality: 90, effort: 6 }).toFile(`${dir}s/${f}`)));
await sharp('public/images/ph/pizza-vers.webp').resize(680).webp({ quality: 72, alphaQuality: 90, effort: 6 }).toFile('public/images/ph/pizza-vers-m.webp');
