import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** Kleine versie (320 px) van een rond bord naast de gewone (480 px), voor telefoons. */
export const rondSet = (src: string | null | undefined) => {
  const s = src?.includes('/menu/rond/') ? media(src.replace('/images/', '').replace('/rond/', '/rond/s/')) : null;
  return s ? `${s} 320w, ${src} 480w` : undefined;
};

// Geeft het pad naar een bestand in public/images terug, of null als het (nog) niet bestaat.
// Zo bouwt de site altijd, ook als er een foto ontbreekt.
export function media(name: string): string | null {
  return existsSync(join(process.cwd(), 'public', 'images', name)) ? `/images/${name}` : null;
}
