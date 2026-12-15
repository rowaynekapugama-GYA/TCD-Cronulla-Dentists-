/**
 * The practice's own photos (photo shoot, December 2026), which replaced the stock photos in v2.9.0.
 *
 * Every file lives in public/images/practice/ and was cropped for its slot from the photographer's
 * originals, encoded once as WebP, with all camera and location data removed.
 *
 * Alt text describes what the photo shows. Nobody is named: the only photo with people in it is the
 * team photo on the homepage, and one of the three people in it is not confirmed by the practice.
 *
 * STOCK_TO_SHOOT maps each retired stock photo to the photo that took its slot. cms/contentFixes.ts
 * uses it to move photo slots stored in the dashboard, once, and only where the slot still held the
 * stock photo. The Anxious Patient Experience photos (public/images/ape/) are not part of this.
 */
const P = '/images/practice';

/** Service pages and their tiles share a photo, so they share alt text. Keyed by page slug. */
const SERVICE_ALT: Record<string, string> = {
  'general-dentistry-cronulla': 'Treatment room and dental unit at The Cronulla Dentists in Cronulla',
  'childrens-dentistry-cronulla': 'A bright treatment room and dental chair at The Cronulla Dentists',
  'kids-gap-free-dentistry-cronulla': 'Dental unit and instrument tray in a treatment room at The Cronulla Dentists',
  'hygiene-treatments-cronulla': 'Gloved hands opening a sterilised instrument pack at The Cronulla Dentists',
  'gum-disease-treatment-cronulla': 'A sterilised instrument pack being opened beside the dental chair at The Cronulla Dentists',
  'gingivitis-cronulla': 'Dental mirrors, probes and tweezers set out on a tray at The Cronulla Dentists',
  'restorative-dentistry-cronulla': 'Close view of dental probes and tweezers on a tray at The Cronulla Dentists',
  'dentures-cronulla': 'Dental mirrors and hand instruments on a tray at The Cronulla Dentists',
  'mouth-night-guards-cronulla': 'Dental hand instruments laid out on a tray at The Cronulla Dentists',
  'periodontal-treatment-cronulla': 'Dental handpieces in their holders at The Cronulla Dentists',
  'tooth-coloured-fillings-cronulla': 'Dental handpieces and an instrument tray at The Cronulla Dentists',
  'root-canal-therapy-cronulla': 'The Axeos X-ray imaging unit at The Cronulla Dentists',
  'wisdom-teeth-removal-cronulla': 'Dental X-ray imaging machine in the imaging room at The Cronulla Dentists',
  'dental-implants-cronulla': 'Chin rest and bite guide on the dental X-ray machine at The Cronulla Dentists',
  'anti-snoring-sleep-apnoea-cronulla': 'Side view of the Axeos X-ray imaging unit at The Cronulla Dentists',
  'dental-crowns-bridges-cronulla': 'Dental unit and instrument tray seen through the glass wall of a treatment room at The Cronulla Dentists',
  'cosmetic-dentistry-cronulla': 'The living green wall inside The Cronulla Dentists',
  'dental-veneers-cronulla': 'Green and burgundy foliage on the living wall at The Cronulla Dentists',
  'teeth-whitening-cronulla': 'Close view of the living plant wall at The Cronulla Dentists',
  finances: 'Hallway with timber panelling and glass-walled rooms at The Cronulla Dentists',
  'payment-plans': 'Bay windows and front doors of The Cronulla Dentists on Cronulla Street',
  'emergency-dentist-cronulla': 'A team member pressing the X-ray exposure button outside a treatment room at The Cronulla Dentists',
};

/** Services that also have a 4:3 tile (homepage treatments grid and the Services page). */
const TILE_SLUGS = [
  'general-dentistry-cronulla',
  'childrens-dentistry-cronulla',
  'periodontal-treatment-cronulla',
  'tooth-coloured-fillings-cronulla',
  'root-canal-therapy-cronulla',
  'wisdom-teeth-removal-cronulla',
  'dental-crowns-bridges-cronulla',
  'cosmetic-dentistry-cronulla',
  'emergency-dentist-cronulla',
];

export const HERO_PHOTO = `${P}/team-outside-the-practice.webp`;
export const STREET_FRONT_PHOTO = `${P}/street-front.webp`;
export const STREET_FRONT_WIDE_PHOTO = `${P}/street-front-wide.webp`;
export const SHOPFRONT_PHOTO = `${P}/shopfront.webp`;
export const HALLWAY_WIDE_PHOTO = `${P}/hallway-wide.webp`;
export const TREATMENT_ROOM_PHOTO = `${P}/treatment-room.webp`;
export const TREATMENT_ROOM_WIDE_PHOTO = `${P}/treatment-room-wide.webp`;

/** Every shoot photo on the site and its alt text. */
export const SHOOT_ALT: Record<string, string> = {
  [HERO_PHOTO]: 'The Cronulla Dentists team outside the practice',
  [STREET_FRONT_PHOTO]: 'The Cronulla Dentists street front at 13 Cronulla Street, Cronulla',
  [STREET_FRONT_WIDE_PHOTO]: 'The entrance and sign of The Cronulla Dentists on Cronulla Street',
  [SHOPFRONT_PHOTO]: 'The Cronulla Dentists sign above the entrance at 13 Cronulla Street',
  [HALLWAY_WIDE_PHOTO]: 'Timber-lined hallway and glass-walled treatment rooms inside The Cronulla Dentists',
  [TREATMENT_ROOM_PHOTO]: 'A treatment room inside The Cronulla Dentists',
  [TREATMENT_ROOM_WIDE_PHOTO]: 'A treatment room at The Cronulla Dentists with the practice logo on screen',
  ...Object.fromEntries(Object.entries(SERVICE_ALT).map(([slug, alt]) => [`${P}/services/${slug}.webp`, alt])),
  ...Object.fromEntries(TILE_SLUGS.map((slug) => [`${P}/tiles/${slug}.webp`, SERVICE_ALT[slug]])),
};

/** Retired stock photo -> the shoot photo now in that slot. One to one, so the move can be undone exactly. */
export const STOCK_TO_SHOOT: Record<string, string> = {
  '/images/cronulla-beach.jpg': HERO_PHOTO,
  '/images/welcome.jpg': STREET_FRONT_PHOTO,
  ...Object.fromEntries(Object.keys(SERVICE_ALT).map((slug) => [`/images/services/${slug}.jpg`, `${P}/services/${slug}.webp`])),
  ...Object.fromEntries(TILE_SLUGS.map((slug) => [`/images/tiles/${slug}.jpg`, `${P}/tiles/${slug}.webp`])),
};

/** Tile photo for a service link such as "/root-canal-therapy-cronulla/". The APE tile keeps APE's own photo. */
export function tilePhoto(href = ''): string {
  const slug = href.replace(/\//g, '');
  return TILE_SLUGS.includes(slug) ? `${P}/tiles/${slug}.webp` : `/images/tiles/${slug}.jpg`;
}
