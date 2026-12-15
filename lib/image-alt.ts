import { RESTORED_ALT, SHOOT_ALT } from './shoot-photos';

/**
 * Image alt text, the single source for every image that is rendered in more
 * than one place (mega-menu cards, home/services tiles, the practice photos).
 *
 * The practice's own photos (photo shoot, December 2026) replaced the stock photos
 * in v2.9.0. Their alt text describes what each photo shows and lives beside the
 * photo list in lib/shoot-photos.ts. Service-page photos also keep their alt in
 * content/pages/<slug>.json (`image.alt`), which the Services mega-menu reads.
 */
export const IMAGE_ALT: Record<string, string> = {
  ...SHOOT_ALT,
  // v2.9.1 and v2.9.2: the service photos that are back on nineteen service pages and eight tiles.
  ...RESTORED_ALT,

  // The Anxious Patient Experience page tile: APE's armchair photo and the APE site's alt text (v2.6.2).
  '/images/tiles/dental-anxiety.jpg': 'A soft cream armchair beside a small wooden table with a white vase of olive branches and a lit candle, in warm afternoon light',

  // The dentists' portraits: home page, About page and the About menu card
  '/images/dentists.jpg': 'Dr Ram Nathwani and Dr Lorna Gladwin',
};

/** Alt text for an image path, or `fallback` when the brief has no wording for it. */
export function imageAlt(src: string, fallback = ''): string {
  return IMAGE_ALT[src] ?? fallback;
}
