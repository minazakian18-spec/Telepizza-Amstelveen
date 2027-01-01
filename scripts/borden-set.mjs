// Snijdt de acht borden van de homepage uit één fotoset (4 x 2, zwarte achtergrond) en de grote pizza van de intro.
// Gebruik: node scripts/borden-set.mjs <setnummer> <borden.jpg> [pizza.jpg]
import sharp from 'sharp';
import { mkdirSync } from 'fs';
const [nr, set, pizza] = process.argv.slice(2);
const names = {
  1: ['tele-pizza', 'pizza-truffel', 'pasta-carbonara', 'spare-ribs', 'pizza-popeye', 'pizza-chef', 'pasta-tartufo', 'shoarma-schotel'],
  2: ['pizza-shoarma', 'pizza-pepperoni', 'pizza-margherita', 'pizza-bbq', 'pasta-salmone', 'pasta-bolognese', 'lasagna', 'kip-shoarma-schotel'],
  3: ['hamburger-menu', 'bacon-burger', 'caprese', 'tiramisu', 'pizza-carpaccio', 'pizza-quattro-formaggi', 'pasta-gamberoni', 'pasta-pollo'],
}[nr];
const runs = (a, min) => { const r = []; let s = -1; a.forEach((v, i) => { if (v && s < 0) s = i; if ((!v || i === a.length - 1) && s >= 0) { if (i - s > min) r.push([s, i]); s = -1; } }); return r; };
const { data, info } = await sharp(set).greyscale().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;
const filled = (x0, x1, y0, y1, byCol) => [...Array(byCol ? x1 - x0 : y1 - y0)].map((_, i) => { let n = 0; for (let j = byCol ? y0 : x0; j < (byCol ? y1 : x1); j += 2) if (data[byCol ? j * W + x0 + i : (y0 + i) * W + j] > 60) n++; return n > 8; });
const cols = runs(filled(0, W, 0, H, true), 200), rows = runs(filled(0, W, 0, H, false), 200);
if (cols.length !== 4 || rows.length !== 2) throw new Error(`verwacht 4 x 2 borden, gevonden ${cols.length} x ${rows.length}`);
mkdirSync('public/images/menu/rond', { recursive: true });
const S = 480, circle = Buffer.from(`<svg width="${S}" height="${S}"><circle cx="${S / 2}" cy="${S / 2}" r="${S / 2 - 1}"/></svg>`);
for (const [i, n] of names.entries()) {
  // Exacte rand van dit bord zoeken binnen het eigen vak, 3 px naar binnen, en rond maken.
  const c = cols[i % 4], r = rows[i >> 2], m = 12, x0 = Math.max(0, c[0] - m), y0 = Math.max(0, r[0] - m), x1 = Math.min(W, c[1] + m), y1 = Math.min(H, r[1] + m);
  const bx = runs(filled(x0, x1, y0, y1, true), 200)[0], by = runs(filled(x0, x1, y0, y1, false), 200)[0];
  const sq = await sharp(set).extract({ left: x0 + bx[0] + 3, top: y0 + by[0] + 3, width: bx[1] - bx[0] - 6, height: by[1] - by[0] - 6 }).resize(S, S, { fit: 'fill' }).ensureAlpha().composite([{ input: circle, blend: 'dest-in' }]).png().toBuffer();
  await sharp(sq).webp({ quality: 76, alphaQuality: 90, effort: 6 }).toFile(`public/images/menu/rond/${n}.webp`);
}
// Grote pizza: de zwarte achtergrond (ook tussen de kaasdraden) wordt doorzichtig, donkere korst en olijven blijven staan.
if (pizza) {
  const { data: px, info: { width: w, height: h } } = await sharp(pizza).resize(1400).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const lum = i => Math.max(px[i * 3], px[i * 3 + 1], px[i * 3 + 2]), seen = new Uint8Array(w * h), bg = Buffer.alloc(w * h, 255);
  const region = (start, lim) => { const q = [start], r = []; seen[start] = 1; while (q.length) { const i = q.pop(), x = i % w; r.push(i); for (const j of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (j >= 0 && j < w * h && !seen[j] && lum(j) < lim) { seen[j] = 1; q.push(j); } } return r; };
  for (const i of region(0, 40)) bg[i] = 0;
  for (let i = 0; i < w * h; i++) if (!seen[i] && lum(i) < 9) { const r = region(i, 16); if (r.length > 260) for (const j of r) bg[j] = 0; }
  // losse kruimels buiten de pizza weghalen: alleen het grootste stuk blijft
  const lab = new Uint8Array(w * h); let best = [];
  for (let s = 0; s < w * h; s++) if (bg[s] && !lab[s]) { const q = [s], r = []; lab[s] = 1; while (q.length) { const i = q.pop(), x = i % w; r.push(i); for (const j of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (j >= 0 && j < w * h && bg[j] && !lab[j]) { lab[j] = 1; q.push(j); } } if (r.length > best.length) best = r; }
  bg.fill(0); for (const i of best) bg[i] = 255;
  // rand 2 px naar binnen en zacht
  const one = { raw: { width: w, height: h, channels: 1 } };
  const soft = await sharp(bg, one).blur(2.2).extractChannel(0).raw().toBuffer();
  const mask = Buffer.from(soft.map(v => Math.max(0, Math.min(255, (v - 165) * 3.4))));
  const cut = await sharp(await sharp(px, { raw: { width: w, height: h, channels: 3 } }).joinChannel(mask, one).png().toBuffer()).trim({ background: '#00000000', threshold: 8 }).png().toBuffer();
  for (const [s, suf] of [[1200, ''], [840, '-md'], [520, '-sm']]) { const o = await sharp(cut).resize(s).webp({ quality: 76, alphaQuality: 90, effort: 6 }).toFile(`public/images/ph/pizza-vers${suf}.webp`); console.log(suf, o.width, o.height, o.size); }
}
