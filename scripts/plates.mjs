// Maakt van elke gerechtfoto in public/images/menu/ een vierkante uitsnede (420 px, map bord/) voor de ronde borden
// en een kleine (84 px, map bord/t/) voor de categorieknoppen. Draai opnieuw na een nieuwe foto: npm run photos.
import sharp from 'sharp';
import { mkdirSync, readdirSync } from 'fs';
const src = 'public/images/menu/', out = src + 'bord/';
mkdirSync(out + 't', { recursive: true });
for (const f of readdirSync(src).filter(f => f.endsWith('.webp'))) {
  // Eerst vierkant op eigen hoogte snijden, dan pas verkleinen: het bord vult zo de cirkel.
  const sq = await sharp(src + f).resize(420, 420, { fit: 'cover' }).toBuffer();
  await sharp(sq).webp({ quality: 70, effort: 6 }).toFile(out + f);
  await sharp(sq).resize(84, 84).webp({ quality: 70, effort: 6 }).toFile(out + 't/' + f);
}
// De grote pizza in de intro van de homepage: het bord uitgesneden uit de eigen foto (doorzichtige achtergrond).
const pizza = 'public/images/ph/pizza-salami-champignons-paprika.webp';
const mask = Buffer.from('<svg width="1200" height="1500"><ellipse cx="600" cy="886" rx="600" ry="512" transform="rotate(3 600 886)"/></svg>');
const cut = await sharp(await sharp(pizza).ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer()).extract({ left: 0, top: 370, width: 1200, height: 1036 }).png().toBuffer();
for (const [w, s] of [[1200, ''], [840, '-md'], [520, '-sm']]) await sharp(cut).resize(w).webp({ quality: 74, alphaQuality: 90, effort: 6 }).toFile(`public/images/ph/bord-pizza${s}.webp`);
