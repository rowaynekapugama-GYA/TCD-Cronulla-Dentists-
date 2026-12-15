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
 *
 * v2.9.1 and v2.9.2 (15 Dec 2026): nineteen service pages, and the eight of them that have a tile, show
 * their own service photo again (public/images/services/ and public/images/tiles/, as in v2.8.0). A photo of
 * the X-ray unit or the plant wall beside a treatment name looked unrelated. Those pages are listed in
 * RESTORED_SLUGS. They are no longer in STOCK_TO_SHOOT; SHOOT_TO_STOCK is the way back for a slot that
 * v2.9.0 had already moved, and RESTORED_ALT holds the treatment photos' alt text. The practice photos
 * that were on those pages stay in public/images/practice/ and in the Media library, so the practice
 * can still choose them and a slot whose wording the practice changed keeps working.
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

/** v2.9.1 and v2.9.2: service pages that show their own service photo again, with that photo's alt text. */
const RESTORED_PAGE_ALT: Record<string, string> = {
  'root-canal-therapy-cronulla': 'Root Canal Therapy at The Cronulla Dentists',
  'wisdom-teeth-removal-cronulla': 'Wisdom Teeth Removal at The Cronulla Dentists',
  'dental-crowns-bridges-cronulla': 'Crowns & Bridges in Cronulla',
  'cosmetic-dentistry-cronulla': 'Cosmetic Dentistry in Cronulla',
  'dental-veneers-cronulla': 'Dental Veneers at The Cronulla Dentists',
  'teeth-whitening-cronulla': 'Teeth Whitening in Cronulla',
  'periodontal-treatment-cronulla': 'Periodontal Treatment at The Cronulla Dentists',
  'gum-disease-treatment-cronulla': 'Gum Disease Treatment at The Cronulla Dentists',
  'gingivitis-cronulla': 'Gingivitis at The Cronulla Dentists',
  'tooth-coloured-fillings-cronulla': 'Tooth Coloured Fillings at The Cronulla Dentists',
  'restorative-dentistry-cronulla': 'Restorative Dentistry at The Cronulla Dentists',
  'dentures-cronulla': 'Dentures at The Cronulla Dentists',
  'mouth-night-guards-cronulla': 'Mouth & Night Guards at The Cronulla Dentists',
  'dental-implants-cronulla': 'Dental implants to replace missing tooth roots and support artificial teeth',
  'anti-snoring-sleep-apnoea-cronulla': 'Anti-Snoring & Sleep Apnoea at The Cronulla Dentists',
  'hygiene-treatments-cronulla': 'Hygiene Treatments at The Cronulla Dentists',
  // v2.9.2: the three general pages too, so every page in the Services menu shows a photo about its service.
  'general-dentistry-cronulla': 'General Dentistry in Cronulla',
  'childrens-dentistry-cronulla': 'Child smiling at Cronulla Dentist',
  'kids-gap-free-dentistry-cronulla': 'Kids’ Gap Free Dentistry at The Cronulla Dentists',
};
/** The eight of them with a tile. The tile wording is the v2.8.0 wording, except the cosmetic tile: its
 *  old alt said the person pictured had had cosmetic surgery, which a stock photo cannot claim. */
const RESTORED_TILE_ALT: Record<string, string> = {
  'root-canal-therapy-cronulla': 'Root Canal Therapy in Cronulla',
  'wisdom-teeth-removal-cronulla': 'Wisdom Teeth Removal in Cronulla',
  'dental-crowns-bridges-cronulla': 'Crowns & Bridges in Cronulla',
  'cosmetic-dentistry-cronulla': 'Cosmetic Dentistry in Cronulla',
  'periodontal-treatment-cronulla': 'Periodontal Treatment in Cronulla',
  'tooth-coloured-fillings-cronulla': 'Tooth Coloured Fillings in Cronulla',
  'general-dentistry-cronulla': 'Check-ups, Cleans and Everyday Dental Care',
  'childrens-dentistry-cronulla': 'Children’s Dentistry in Cronulla',
};
export const RESTORED_SLUGS = Object.keys(RESTORED_PAGE_ALT);
const isRestored = (slug: string) => slug in RESTORED_PAGE_ALT;
/** Tiles that still show a practice photo. */
const SHOOT_TILE_SLUGS = TILE_SLUGS.filter((slug) => !isRestored(slug));

/** Restored treatment photo -> its alt text. */
export const RESTORED_ALT: Record<string, string> = {
  ...Object.fromEntries(Object.entries(RESTORED_PAGE_ALT).map(([slug, alt]) => [`/images/services/${slug}.jpg`, alt])),
  ...Object.fromEntries(Object.entries(RESTORED_TILE_ALT).map(([slug, alt]) => [`/images/tiles/${slug}.jpg`, alt])),
};

export const HERO_PHOTO = `${P}/team-outside-the-practice.webp`;
export const STREET_FRONT_PHOTO = `${P}/street-front.webp`;
export const STREET_FRONT_WIDE_PHOTO = `${P}/street-front-wide.webp`;
export const SHOPFRONT_PHOTO = `${P}/shopfront.webp`;
export const HALLWAY_WIDE_PHOTO = `${P}/hallway-wide.webp`;
export const TREATMENT_ROOM_PHOTO = `${P}/treatment-room.webp`;
export const TREATMENT_ROOM_WIDE_PHOTO = `${P}/treatment-room-wide.webp`;
/** v2.9.2: the team at the front door, beside "Why We Opened in Cronulla" on the homepage (file 4265). */
export const TEAM_FRONT_DOOR_PHOTO = `${P}/team-at-the-front-door.webp`;
/** The two-portrait photo that slot showed before, still used on the About page. */
export const DENTISTS_PHOTO = '/images/dentists.jpg';
/** v2.9.2: About menu cards. "The practice" is a treatment room (file MAA_1025), "Meet the team" the team photo (file 4285). */
export const PRACTICE_CARD_PHOTO = `${P}/menu-the-practice.webp`;
export const TEAM_CARD_PHOTO = `${P}/menu-meet-the-team.webp`;

/** Every shoot photo and its alt text, including the ones v2.9.1 took off the treatment pages. */
export const SHOOT_ALT: Record<string, string> = {
  [HERO_PHOTO]: 'The Cronulla Dentists team outside the practice',
  [STREET_FRONT_PHOTO]: 'The Cronulla Dentists street front at 13 Cronulla Street, Cronulla',
  [STREET_FRONT_WIDE_PHOTO]: 'The entrance and sign of The Cronulla Dentists on Cronulla Street',
  [SHOPFRONT_PHOTO]: 'The Cronulla Dentists sign above the entrance at 13 Cronulla Street',
  [HALLWAY_WIDE_PHOTO]: 'Timber-lined hallway and glass-walled treatment rooms inside The Cronulla Dentists',
  [TREATMENT_ROOM_PHOTO]: 'A treatment room inside The Cronulla Dentists',
  [TREATMENT_ROOM_WIDE_PHOTO]: 'A treatment room at The Cronulla Dentists with the practice logo on screen',
  [TEAM_FRONT_DOOR_PHOTO]: 'The Cronulla Dentists team at the front door of the practice, under the sign',
  [PRACTICE_CARD_PHOTO]: 'A treatment room at The Cronulla Dentists, with the practice logo on the screen',
  [TEAM_CARD_PHOTO]: 'The Cronulla Dentists team outside the practice',
  ...Object.fromEntries(Object.entries(SERVICE_ALT).map(([slug, alt]) => [`${P}/services/${slug}.webp`, alt])),
  ...Object.fromEntries(TILE_SLUGS.map((slug) => [`${P}/tiles/${slug}.webp`, SERVICE_ALT[slug]])),
};

/** Retired stock photo -> the shoot photo now in that slot. One to one, so the move can be undone exactly. */
export const STOCK_TO_SHOOT: Record<string, string> = {
  '/images/cronulla-beach.jpg': HERO_PHOTO,
  '/images/welcome.jpg': STREET_FRONT_PHOTO,
  ...Object.fromEntries(
    Object.keys(SERVICE_ALT)
      .filter((slug) => !isRestored(slug))
      .map((slug) => [`/images/services/${slug}.jpg`, `${P}/services/${slug}.webp`]),
  ),
  ...Object.fromEntries(SHOOT_TILE_SLUGS.map((slug) => [`/images/tiles/${slug}.jpg`, `${P}/tiles/${slug}.webp`])),
};

/** v2.9.1: the practice photo v2.9.0 put on a treatment page or tile -> the treatment photo that is back. */
export const SHOOT_TO_STOCK: Record<string, string> = {
  ...Object.fromEntries(RESTORED_SLUGS.map((slug) => [`${P}/services/${slug}.webp`, `/images/services/${slug}.jpg`])),
  ...Object.fromEntries(Object.keys(RESTORED_TILE_ALT).map((slug) => [`${P}/tiles/${slug}.webp`, `/images/tiles/${slug}.jpg`])),
};

/** Tile photo for a service link such as "/root-canal-therapy-cronulla/". The APE tile keeps APE's own photo. */
export function tilePhoto(href = ''): string {
  const slug = href.replace(/\//g, '');
  return SHOOT_TILE_SLUGS.includes(slug) ? `${P}/tiles/${slug}.webp` : `/images/tiles/${slug}.jpg`;
}
