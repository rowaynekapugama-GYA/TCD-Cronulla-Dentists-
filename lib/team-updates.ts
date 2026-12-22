/**
 * Team members added to Meet the team after the dashboard went live.
 *
 * The clinical team lives in the dashboard's Team collection (site.config.ts is the fallback when there
 * is no database). A release cannot type into the dashboard, so a new team member is described here once
 * and used in three places:
 *   - site.config.ts adds them to the fallback list;
 *   - cms/contentFixes.ts creates their Team record, once, on the first production build;
 *   - cms/sync.ts shows them on a build whose database does not have the record yet (a preview build
 *     never writes to the database).
 * After that the record in the dashboard is the source: the practice can edit, hide or reorder it.
 *
 * v2.10.1 (16 Dec 2026): Aliya Bell, Oral Health Therapist. Name, role and bio are Andrea Massey's
 * (General Manager), email of 16 Dec 2026. The bio is the practice's own wording, word for word.
 *
 * v2.10.2 (17 Dec 2026): Dr Zoe Smedley, Dentist (Associate Dentist since v2.10.6). Andrea asked for her on 16 Dec ("add Zoe") and gave
 * her full name and degree on 17 Dec. Her bio is held: the one Andrea sent was written for The Caringbah
 * Dentists and says so in its first sentence, so the card shows photo, name and role until Andrea sends
 * a Cronulla version or approves that one. To publish it, paste it into her Team record in the dashboard
 * (Bio), or into `bio` below before her record exists.
 *
 * v2.10.3 (18 Dec 2026), Andrea's answers of 18 Dec: Dr Zoe's bio is published with "The Cronulla
 * Dentists" in its first sentence where her email said "The Caringbah Dentists" ("yes use Cronulla");
 * the rest is her wording, word for word. Aliya's "to provide the best possible care" becomes "to provide
 * a high standard of care" ("yes please change"). Dr Ram Nathwani has a new headshot (sent by Andrea).
 * In a database v2.10.2 has already updated, applyTeamWording() in cms/contentFixes.ts makes these three
 * changes once, only where each field is exactly as v2.10.2 left it. Its "already done" mark is Dr Ram's
 * built-in photo, as Dr Lorna's was for v2.10.2.
 *
 * v2.10.2 also gives Dr Lorna Gladwin a new headshot. Her Team record names its built-in photo in
 * `photoPath`; the same one-time update moves it from LORNA_PHOTO_OLD to LORNA_PHOTO. That move doubles
 * as the "already done" mark: while a record still names the old headshot, this database is as v2.9.2
 * left it and the update is due; once none does, nothing here is added again, so a team member the
 * practice later deletes stays deleted.
 */

/** Dr Lorna Gladwin's headshot on her About card: the launch photo, and the one the practice sent in December 2026. */
export const LORNA_PHOTO_OLD = '/images/team-lorna.jpg';
export const LORNA_PHOTO = '/images/team/dr-lorna-gladwin.webp';
/** Dr Ram Nathwani's headshot on his About card: the launch photo, and the one the practice sent on 18 Dec 2026. */
export const RAM_PHOTO_OLD = '/images/team-ram.jpg';
export const RAM_PHOTO = '/images/team/dr-ram-nathwani.webp';
export type TeamAddition = {
  id: string;
  shortName: string;
  fullName: string;
  givenName: string;
  familyName: string;
  title: string;
  image: string;
  sameAs: string;
  alumniOf: string;
  credentials: string[];
  knowsAbout: string[];
  ahpra: string;
  bio: string[];
  hidden: boolean;
  /** Position on the page and in the dashboard. Dr Ram is 1 and Dr Lorna is 2. */
  order: number;
};

export const ALIYA: TeamAddition = {
  id: 'aliya',
  shortName: 'Aliya',
  fullName: 'Aliya Bell',
  givenName: 'Aliya',
  familyName: 'Bell',
  title: 'Oral Health Therapist',
  image: '/images/team/aliya-bell.webp',
  sameAs: '',
  alumniOf: 'Charles Sturt University',
  credentials: ['Bachelor of Oral Health (Therapy and Hygiene), Charles Sturt University'],
  knowsAbout: [],
  ahpra: '', // from the AHPRA public register, when the client supplies it
  bio: [
    'Aliya Bell completed her Bachelor of Oral Health (Therapy and Hygiene) at Charles Sturt University.',
    'With a passion for all aspects of dentistry, Aliya has a particular interest in promoting good oral health, paediatric dentistry and caring for patients with additional needs. She strives to create a welcoming and supportive environment where patients of all ages feel comfortable and at ease. Building trust through clear communication and a gentle, patient-centred approach is at the heart of her clinical care.',
    // v2.10.3: "a high standard of care" replaces "the best possible care", approved by Andrea on 18 Dec 2026
    'Aliya is a strong advocate for preventative dentistry and enjoys helping patients develop healthy habits to maintain their smiles for life. She is also passionate about continuing to expand her knowledge and skills through ongoing professional development to provide a high standard of care.',
    "When she's not in the clinic, Aliya loves spending time with family and friends and enjoying the company of her beloved cats.",
  ],
  hidden: false,
  order: 4,
};

export const ZOE: TeamAddition = {
  id: 'zoe',
  shortName: 'Dr Zoe',
  fullName: 'Dr Zoe Smedley',
  givenName: 'Zoe',
  familyName: 'Smedley',
  title: 'Associate Dentist', // v2.10.6: the same wording as Dr Lorna's card (Andrea Massey, 21 Dec 2026)
  image: '/images/team/dr-zoe-smedley.webp',
  sameAs: '',
  alumniOf: 'University of Bristol',
  credentials: ['Bachelor of Dental Surgery with Merit, University of Bristol'],
  knowsAbout: [],
  ahpra: '', // from the AHPRA public register, when the client supplies it
  bio: [
    "Dr Zoe Smedley is delighted to be joining The Cronulla Dentists team and looking forward to getting to know the local community. Originally from the UK, Zoe recently made the move to Sydney and is excited to be starting a new chapter in Australia.",
    "Zoe graduated from the University of Bristol in 2022 with a Bachelor of Dental Surgery with Merit. Since graduating, she has developed a broad range of clinical experience across both general practice and hospital dentistry, where she cared for patients with complex medical histories and a wide variety of oral health conditions.",
    "Having worked across a number of different dental specialties, Zoe enjoys the variety that general dentistry brings and caring for patients of all ages. She has a particular interest in supporting anxious patients and helping children develop positive experiences of visiting the dentist from an early age. She believes that building trust and taking the time to understand each patient's individual needs is at the heart of good dentistry. Her approach is gentle, friendly and patient-focused, with an emphasis on making every visit as comfortable and relaxed as possible.",
    "Zoe is passionate about continually developing her clinical skills and keeping up to date with advances in dentistry. Her varied hospital experience has given her an appreciation of the importance of looking at the bigger picture when it comes to patient care, and she enjoys taking a thoughtful and holistic approach to treatment. She hopes to help patients feel informed and confident in their dental decisions, whatever their stage of life or dental needs.",
    "Outside of dentistry, Zoe enjoys keeping active and regularly visits the gym and Pilates classes. Having recently relocated to Australia, she is making the most of her new surroundings by exploring Sydney's beautiful beaches and discovering everything the local area has to offer. She also enjoys reading, baking and spending time with friends.",
  ],
  hidden: false,
  order: 3,
};

export const TEAM_ADDITIONS: TeamAddition[] = [ZOE, ALIYA];

/** The two bios as v2.10.2 left them in the Team collection, so v2.10.3 changes a bio only if nobody has since. */
export const ALIYA_BIO_V2102 = ALIYA.bio.join('\n\n').replace('to provide a high standard of care.', 'to provide the best possible care.');
export const ZOE_BIO_V2102 = '';

/** True while this database's Team collection is as v2.10.2 left it, so the v2.10.3 update is still due. */
export function teamWordingDue(team: { photoPath?: string | null }[]): boolean {
  return team.some((t) => t.photoPath === RAM_PHOTO_OLD);
}

/** The bio v2.10.3 gives a record, or null when the record is not one it changes (or has been edited). */
export function bioUpdate2103(t: { key?: string | null; bio?: string | null }): string | null {
  const bio = t.bio || '';
  if (t.key === 'zoe' && bio.trim() === ZOE_BIO_V2102) return ZOE.bio.join('\n\n');
  if (t.key === 'aliya' && bio === ALIYA_BIO_V2102) return ALIYA.bio.join('\n\n');
  return null;
}

/* ---- v2.10.6 (22 Dec 2026): Dr Zoe's title the same as Dr Lorna's ---- */
// Andrea Massey, 21 Dec 2026: "under Lorna it says associate dentists and Zoe just says dentists, can they
// please have the same wording". Dr Lorna's title stays as it is; Dr Zoe's becomes Associate Dentist.
export const ZOE_TITLE_V2102 = 'Dentist';
/** Records last saved before this release was written. A record saved in the dashboard after it is the practice's. */
const TITLE_CUTOFF = Date.parse('2026-12-21T13:00:00Z'); // 22 Dec 2026, midnight in Sydney

/** True when Dr Zoe's record still has the title v2.10.2 gave it and nobody has saved the record since. */
export function zoeTitleDue(t: { key?: string | null; title?: string | null; updatedAt?: string | null }): boolean {
  if (t.key !== 'zoe' || t.title !== ZOE_TITLE_V2102) return false;
  const saved = t.updatedAt ? Date.parse(t.updatedAt) : NaN;
  return Number.isNaN(saved) || saved < TITLE_CUTOFF;
}

/* ---- v2.10.7 (23 Dec 2026): Dr Zoe named in the About page's first section and meta description ---- */
// Andrea Massey, replying to "the paragraph beside that photo still only mentions Dr Ram and Dr Lorna":
// "yes please add Dr Zoe as well". No new wording was supplied, so the sentence gains her name, the title
// she has on her card and a phrase from her own bio ("across both general practice and hospital
// dentistry"). Nothing else in the paragraph changes.
export const ABOUT_WORDING_V2107: [string, string][] = [
  [
    'The practice is led by Principal Dentist Dr Ram Nathwani, and Dr Lorna Gladwin joins him as Associate Dentist. Between them they bring more than twenty years of clinical experience, Dr Nathwani across Sydney and the Sutherland Shire and Dr Gladwin across hospitals and private practices in the United Kingdom and Sydney.',
    'The practice is led by Principal Dentist Dr Ram Nathwani, and Dr Lorna Gladwin and Dr Zoe Smedley join him as Associate Dentists. Between them they bring more than twenty years of clinical experience, Dr Nathwani across Sydney and the Sutherland Shire, Dr Gladwin across hospitals and private practices in the United Kingdom and Sydney, and Dr Smedley across general practice and hospital dentistry.',
  ],
  [
    'Meet Dr Ram Nathwani and Dr Lorna Gladwin at The Cronulla Dentists, 13 Cronulla Street. Gentle, unhurried care for the Sutherland Shire.',
    'Meet Dr Ram Nathwani, Dr Lorna Gladwin and Dr Zoe Smedley at The Cronulla Dentists, 13 Cronulla Street. Gentle, unhurried care for the Sutherland Shire.',
  ],
];

/**
 * The About page's wording with Dr Zoe named: every string that still contains one of the two sentences
 * exactly as v2.10.6 had it gets the new sentence. Wording the practice has rewritten does not match and
 * is left alone. Keys in `skip` (ids, dates, slugs) are passed through untouched.
 */
export function aboutWording<T>(value: T, skip: Set<string> = new Set()): T {
  if (typeof value === 'string') return ABOUT_WORDING_V2107.reduce((t, [from, to]) => t.split(from).join(to), value as string) as unknown as T;
  if (Array.isArray(value)) return value.map((v) => aboutWording(v, skip)) as unknown as T;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) out[k] = skip.has(k) ? v : aboutWording(v, skip);
    return out as T;
  }
  return value;
}

/** True while this database's Team collection is as v2.9.2 left it, so the v2.10 team update is still due. */
export function teamUpdateDue(team: { photoPath?: string | null }[]): boolean {
  return team.some((t) => t.photoPath === LORNA_PHOTO_OLD);
}

const ADDED_IDS = new Set(TEAM_ADDITIONS.map((t) => t.id));

/**
 * Alt text for a card photo on /about/. The two dentists who were on the site at launch keep the alt
 * text the SEO brief gave them (their name). Anyone added since gets name, role and practice.
 */
export function teamPhotoAlt(member: { id?: string; fullName: string; title?: string }, practice: string): string {
  if (!member.id || !ADDED_IDS.has(member.id)) return member.fullName;
  return `${member.fullName}, ${member.title || 'Dentist'} at ${practice}`;
}

/* ---- v2.10.4 (18 Dec 2026): the Meet the team cards in the Caringbah style ---- */

/**
 * The cards show a portrait photo (4:5). The built-in team photos are square (they are also used in the
 * schema), so each has a portrait version cut from the same original. A photo uploaded in the dashboard
 * is used as it is, cropped to the card from the top centre.
 */
const PORTRAITS: Record<string, string> = {
  [RAM_PHOTO]: '/images/team/portrait/dr-ram-nathwani.webp',
  [LORNA_PHOTO]: '/images/team/portrait/dr-lorna-gladwin.webp',
  [ZOE.image]: '/images/team/portrait/dr-zoe-smedley.webp',
  [ALIYA.image]: '/images/team/portrait/aliya-bell.webp',
};
export function cardPhoto(image: string): string {
  return PORTRAITS[image] || image;
}

/**
 * The line under the name on a card. Only for team members whose qualification line the practice
 * supplied as such (Andrea Massey: Dr Zoe Smedley on 17 Dec 2026, Aliya Bell on 16 Dec 2026). Dr Ram's
 * and Dr Lorna's records hold qualifications drawn from their bios for the schema, which are not shown.
 * The text is the first qualification on the record, so it can be edited in the dashboard.
 * v2.10.4 ships with SHOW_CARD_CREDENTIALS off: with two of the four cards showing a line, the names
 * sat at different heights. Turn it on once the practice supplies lines for Dr Ram and Dr Lorna (add
 * their keys to CREDENTIALS_SUPPLIED and their line as the first qualification on their records).
 */
export const SHOW_CARD_CREDENTIALS = false; // off until the practice supplies a line for Dr Ram and Dr Lorna too
const CREDENTIALS_SUPPLIED = new Set([ZOE.id, ALIYA.id]);
export function cardCredentials(member: { id?: string; credentials?: string[] }): string {
  if (!SHOW_CARD_CREDENTIALS || !member.id || !CREDENTIALS_SUPPLIED.has(member.id)) return '';
  return member.credentials?.[0] || '';
}
