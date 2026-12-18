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
 * v2.10.2 (17 Dec 2026): Dr Zoe Smedley, Dentist. Andrea asked for her on 16 Dec ("add Zoe") and gave
 * her full name and degree on 17 Dec. Her bio is held: the one Andrea sent was written for The Caringbah
 * Dentists and says so in its first sentence, so the card shows photo, name and role until Andrea sends
 * a Cronulla version or approves that one. To publish it, paste it into her Team record in the dashboard
 * (Bio), or into `bio` below before her record exists.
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
    'Aliya is a strong advocate for preventative dentistry and enjoys helping patients develop healthy habits to maintain their smiles for life. She is also passionate about continuing to expand her knowledge and skills through ongoing professional development to provide the best possible care.',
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
  title: 'Dentist', // as Andrea listed her; not "Associate" or "General" unless the practice says so
  image: '/images/team/dr-zoe-smedley.webp',
  sameAs: '',
  alumniOf: 'University of Bristol',
  credentials: ['Bachelor of Dental Surgery with Merit, University of Bristol'],
  knowsAbout: [],
  ahpra: '', // from the AHPRA public register, when the client supplies it
  bio: [], // held, see the note at the top of this file
  hidden: false,
  order: 3,
};

export const TEAM_ADDITIONS: TeamAddition[] = [ZOE, ALIYA];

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
