/**
 * Content corrections applied to the dashboard database at build time (scripts/pull-content.ts), so a
 * change the practice asked for reaches the live site even though the live wording now lives in the
 * database rather than in the repo's JSON files. Every fix is idempotent: once applied, it finds
 * nothing to change on later builds. Edits made in the dashboard afterwards are left alone.
 *
 * 23 Oct 2026: nib removed per client request (Ram), pending nib provider approval for Cronulla.
 * Reinstate when confirmed: delete NIB_FIXES below, then put the wording back in the dashboard (or
 * restore the 2.2.3 content files and run Import > Reset from files) and restore the logo files.
 *
 * 23 Oct 2026: the dental anxiety page moved from /dental-anxiety-cronulla/ to /dental-anxiety/ for
 * The Anxious Patient Experience (TM). applyApeRename() below renames the page once (slug, route,
 * SEO title and description) and points every link in the other pages at the new address.
 *
 * 5 Nov 2026: Google Tag Manager container GTM-TNWQ82NH (Brian, Google Ads). applyGtmContainer()
 * fills the Site Settings > Tracking field once when it is blank; a different ID typed in the
 * dashboard is left alone. To remove GTM later, also blank GTM_CONTAINER below, or the next build
 * fills the field again.
 *
 * 23 Nov 2026: Dr Lorna Gladwin is an Associate Dentist at Cronulla, not a principal (Alex). The site
 * said Principal Dentist on her Team record and "led by Dr Ram Nathwani and Dr Lorna Gladwin" on the
 * homepage and About page. applyLornaAssociate() corrects both once; later dashboard edits are kept.
 *
 * 23 Nov 2026 (v2.6.2): /dental-anxiety/ matches the APE website, so its photos are APE's own.
 * applyApePhotos() swaps the old photos still stored in the dashboard, once: the page photo
 * (services/dental-anxiety-cronulla.jpg) and any tile or card that links to /dental-anxiety/ with an
 * old built-in photo (the Services page tile). A photo uploaded in the dashboard is never replaced;
 * it is reported in the build log instead.
 *
 * 24 Nov 2026 (v2.7.0): the APE photos now carry the APE source pack's file names, so the page photo
 * v2.6.2 stored (ape/ape-armchair-corner.webp) moves to ape/ape-armchair-corner-1400.webp, once, by the
 * same applyApePhotos(). Nothing else in the dashboard changes: the practice's own dental anxiety copy
 * stays there, it is just not shown on the page (site.config.ts `ape.practiceCopy`).
 *
 * 1 Dec 2026 (v2.8.0): the practice is open. applyNowOpen() switches Site Settings > Practice status from
 * "Before opening" to "Open", once: only while the opening wording still reads November 2026, so a later
 * deliberate change in the dashboard is left alone. Open mode replaces every "Opening late November"
 * line with "Now open" wording and turns on the page lines written for open mode. Any page in the
 * dashboard whose own wording still mentions opening is listed in the build log (nothing is changed).
 */
import type { Payload } from 'payload';
import { APE_OLD_SLUG, APE_ROUTE, APE_SLUG } from '../lib/ape';

type Rule = [RegExp, string];

const GTM_CONTAINER = 'GTM-TNWQ82NH';

async function applyGtmContainer(payload: Payload, context: Record<string, unknown>): Promise<number> {
  if (!GTM_CONTAINER) return 0;
  const settings = (await payload.findGlobal({ slug: 'site-settings', depth: 0, overrideAccess: true })) as any;
  if (!settings || (settings.gtmId || '').trim()) return 0;
  await payload.updateGlobal({ slug: 'site-settings', data: { gtmId: GTM_CONTAINER } as any, depth: 0, overrideAccess: true, context });
  console.log(`[content-fixes] Google Tag Manager container ${GTM_CONTAINER} added to Site Settings`);
  return 1;
}

async function applyNowOpen(payload: Payload, context: Record<string, unknown>): Promise<number> {
  const settings = (await payload.findGlobal({ slug: 'site-settings', depth: 0, overrideAccess: true })) as any;
  if (!settings || settings.mode === 'open') return 0;
  const label = String(settings.openingDateLabel || '');
  if (label && !/november 2026/i.test(label)) return 0;
  await payload.updateGlobal({ slug: 'site-settings', data: { mode: 'open' } as any, depth: 0, overrideAccess: true, context });
  console.log('[content-fixes] Site Settings > Practice status set to Open ("Now open" wording on the site)');
  return 1;
}

/** Report only: page wording in the dashboard that still talks about opening. */
const OPENING_RE = /\b(late november|opening (soon|in|on|late)|we open (in|on)|doors open|register your interest|founding patients?|before we open|coming soon)\b/i;
function openingLeftovers(value: any, path: string, out: string[]) {
  if (typeof value === 'string') {
    if (OPENING_RE.test(value)) out.push(`${path}: ${value.slice(0, 90)}`);
  } else if (Array.isArray(value)) value.forEach((v, i) => openingLeftovers(v, `${path}.${i}`, out));
  else if (value && typeof value === 'object') {
    // Lines tagged for the pre-opening mode are hidden once the site is open, so they are not reported.
    if (value.mode === 'pre-opening') return;
    for (const [k, v] of Object.entries(value)) if (!SKIP_KEYS.has(k)) openingLeftovers(v, `${path}.${k}`, out);
  }
}

/** The SEO wording set when the page is renamed. Edits made in the dashboard afterwards are kept. */
const APE_META = {
  metaTitle: 'Dental Anxiety and Phobia | Trustable Dentist in Sutherland Shire',
  metaDescription:
    'Scared of the dentist? The Cronulla Dentists offer The Anxious Patient Experience™, a dedicated dental anxiety pathway for nervous patients in Cronulla.',
  primaryKeyword: 'dental anxiety Cronulla, anxious patient dentist Sutherland Shire, nervous patients dentist Cronulla',
};
const OLD_ROUTE_RE = new RegExp(`/${APE_OLD_SLUG}/`, 'g');

function relink(value: any): any {
  if (typeof value === 'string') return value.replace(OLD_ROUTE_RE, APE_ROUTE);
  if (Array.isArray(value)) return value.map(relink);
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = SKIP_KEYS.has(k) ? v : relink(v);
    return out;
  }
  return value;
}

async function applyApeRename(payload: Payload, context: Record<string, unknown>): Promise<number> {
  let changed = 0;
  const pages = await payload.find({ collection: 'pages', limit: 500, depth: 0, overrideAccess: true });
  const docs = pages.docs as any[];
  const old = docs.find((d) => d.slug === APE_OLD_SLUG);
  const already = docs.find((d) => d.slug === APE_SLUG);
  if (old && !already) {
    await payload.update({
      collection: 'pages',
      id: old.id,
      data: { slug: APE_SLUG, route: APE_ROUTE, ...APE_META, _status: 'published' } as any,
      depth: 0,
      overrideAccess: true,
      context,
    });
    console.log(`[content-fixes] dental anxiety page moved to ${APE_ROUTE} (The Anxious Patient Experience)`);
    changed++;
  }
  // Links in the other pages (home slide, services hub, about, contact) follow the page.
  for (const doc of docs) {
    const patch: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(doc)) {
      if (SKIP_KEYS.has(k)) continue;
      const r = relink(v);
      if (JSON.stringify(r) !== JSON.stringify(v)) patch[k] = r;
    }
    if (!Object.keys(patch).length) continue;
    await payload.update({ collection: 'pages', id: doc.id, data: { ...patch, _status: 'published' } as any, depth: 0, overrideAccess: true, context });
    console.log(`[content-fixes] links to the dental anxiety page updated on "${doc.slug}" (${Object.keys(patch).join(', ')})`);
    changed++;
  }
  return changed;
}

const LORNA_ROLE = 'Associate Dentist';
const LORNA_RULES: Rule[] = [
  [/The practice is led by Dr Ram Nathwani and Dr Lorna Gladwin\.\s*Between them/g,
    'The practice is led by Principal Dentist Dr Ram Nathwani, and Dr Lorna Gladwin joins him as Associate Dentist. Between them'],
  [/The practice is led by Dr Ram Nathwani and Dr Lorna Gladwin,\s*who between them bring/g,
    'The practice is led by Principal Dentist Dr Ram Nathwani, and Dr Lorna Gladwin joins him as Associate Dentist. Between them they bring'],
];
const isLorna = (t: any) => t?.key === 'lorna' || /lorna\s+gladwin/i.test(t?.fullName || '');

function lornaText(value: any): any {
  if (typeof value === 'string') return LORNA_RULES.reduce((s, [re, to]) => s.replace(re, to), value);
  if (Array.isArray(value)) return value.map(lornaText);
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = SKIP_KEYS.has(k) ? v : lornaText(v);
    return out;
  }
  return value;
}

/** Wording that still puts Dr Lorna alongside Dr Ram as a principal or co-lead, reported rather than guessed at. */
function lornaLeftovers(value: any, path: string, out: string[]) {
  if (typeof value === 'string') {
    for (const sentence of value.split(/(?<=[.!?])\s+/)) {
      if (/lorna|gladwin/i.test(sentence) && /principal|co-?owner|led by dr ram nathwani and/i.test(sentence) && !/Associate Dentist/.test(sentence)) {
        out.push(`${path}: ${sentence.slice(0, 120)}`);
      }
    }
  } else if (Array.isArray(value)) value.forEach((v, i) => lornaLeftovers(v, `${path}.${i}`, out));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) if (!SKIP_KEYS.has(k)) lornaLeftovers(v, `${path}.${k}`, out);
}

async function applyLornaAssociate(payload: Payload, context: Record<string, unknown>): Promise<number> {
  let changed = 0;
  const team = await payload.find({ collection: 'team', limit: 50, depth: 0, overrideAccess: true });
  for (const t of team.docs as any[]) {
    if (!isLorna(t) || !/principal/i.test(t.title || '')) continue;
    await payload.update({ collection: 'team', id: t.id, data: { title: LORNA_ROLE } as any, depth: 0, overrideAccess: true, context });
    console.log(`[content-fixes] ${t.fullName}: role "${t.title}" changed to "${LORNA_ROLE}"`);
    changed++;
  }
  const pages = await payload.find({ collection: 'pages', limit: 500, depth: 0, overrideAccess: true });
  for (const doc of pages.docs as any[]) {
    const patch: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(doc)) {
      if (SKIP_KEYS.has(k)) continue;
      const r = lornaText(v);
      if (JSON.stringify(r) !== JSON.stringify(v)) patch[k] = r;
    }
    if (!Object.keys(patch).length) continue;
    await payload.update({ collection: 'pages', id: doc.id, data: { ...patch, _status: 'published' } as any, depth: 0, overrideAccess: true, context });
    console.log(`[content-fixes] Dr Lorna shown as Associate Dentist on "${doc.slug}" (${Object.keys(patch).join(', ')})`);
    changed++;
  }
  const left: string[] = [];
  const pagesAfter = await payload.find({ collection: 'pages', limit: 500, depth: 0, overrideAccess: true });
  for (const doc of pagesAfter.docs as any[]) lornaLeftovers(doc, `pages/${doc.slug}`, left);
  const teamAfter = await payload.find({ collection: 'team', limit: 50, depth: 0, overrideAccess: true });
  for (const t of teamAfter.docs as any[]) if (isLorna(t)) lornaLeftovers({ title: t.title, bio: t.bio }, `team/${t.key || t.id}`, left);
  if (left.length) console.warn(`[content-fixes] WARNING: check Dr Lorna's role in this dashboard wording:\n  ${left.join('\n  ')}`);
  return changed;
}

const APE_ARMCHAIR_ALT =
  'A soft cream armchair beside a small wooden table with a white vase of olive branches and a lit candle, in warm afternoon light';
const APE_PAGE_PHOTO = { path: '/images/ape/ape-armchair-corner-1400.webp', alt: APE_ARMCHAIR_ALT };
const APE_TILE_PHOTO = { path: '/images/tiles/dental-anxiety.jpg', alt: APE_ARMCHAIR_ALT };
/** Photos of people (stock or client-supplied) used before the APE page matched the APE site. These files are gone. */
const RETIRED_PHOTOS = new Set([
  '/images/services/dental-anxiety-cronulla.jpg',
  '/images/tiles/dental-anxiety-cronulla.jpg',
  '/images/ape/home-hero-calm-smile.webp',
  // v2.6.2 pointed the page photo here; since v2.7.0 the APE photos use the source pack's file names
  '/images/ape/ape-armchair-corner.webp',
]);
/** tiles/dental-anxiety.jpg is now the armchair; only its old alt text marks it as not yet updated. */
const OLD_TILE_ALTS = new Set(['', 'A woman with long dark hair smiling warmly at home']);
const hasUpload = (img: any) => img && img.upload != null && img.upload !== '';
const isOldPhoto = (img: any, _target: { path: string; alt: string }) => {
  if (!img || hasUpload(img)) return false;
  const path = img.path || '';
  if (RETIRED_PHOTOS.has(path)) return true;
  return path === APE_TILE_PHOTO.path && OLD_TILE_ALTS.has(img.alt || '');
};

/** Swap old photos on cards that link to the APE page; returns the new value, or the same object when unchanged. */
function apeCards(value: any, notes: string[], path: string): any {
  if (Array.isArray(value)) {
    let changed = false;
    const out = value.map((v, i) => {
      const r = apeCards(v, notes, `${path}.${i}`);
      if (r !== v) changed = true;
      return r;
    });
    return changed ? out : value;
  }
  if (value && typeof value === 'object') {
    if (value.href === APE_ROUTE && value.image && typeof value.image === 'object') {
      if (isOldPhoto(value.image, APE_TILE_PHOTO)) return { ...value, image: { ...value.image, upload: null, ...APE_TILE_PHOTO } };
      if (hasUpload(value.image)) notes.push(`${path}: a photo uploaded in the dashboard, left as it is`);
      return value;
    }
    let changed = false;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      const r = SKIP_KEYS.has(k) ? v : apeCards(v, notes, `${path}.${k}`);
      if (r !== v) changed = true;
      out[k] = r;
    }
    return changed ? out : value;
  }
  return value;
}

async function applyApePhotos(payload: Payload, context: Record<string, unknown>): Promise<number> {
  let changed = 0;
  const notes: string[] = [];
  const pages = await payload.find({ collection: 'pages', limit: 500, depth: 0, overrideAccess: true });
  for (const doc of pages.docs as any[]) {
    const patch: Record<string, unknown> = {};
    if (doc.slug === APE_SLUG && doc.image) {
      if (isOldPhoto(doc.image, APE_PAGE_PHOTO)) patch.image = { ...doc.image, upload: null, ...APE_PAGE_PHOTO };
      else if (hasUpload(doc.image)) notes.push(`pages/${doc.slug}.image: a photo uploaded in the dashboard, left as it is`);
    }
    for (const [k, v] of Object.entries(doc)) {
      if (SKIP_KEYS.has(k) || k === 'image') continue;
      const r = apeCards(v, notes, `pages/${doc.slug}.${k}`);
      if (r !== v) patch[k] = r;
    }
    if (!Object.keys(patch).length) continue;
    await payload.update({ collection: 'pages', id: doc.id, data: { ...patch, _status: 'published' } as any, depth: 0, overrideAccess: true, context });
    console.log(`[content-fixes] APE photo used on "${doc.slug}" (${Object.keys(patch).join(', ')})`);
    changed++;
  }
  if (notes.length) console.warn(`[content-fixes] WARNING: check these photos for the APE page by hand:\n  ${notes.join('\n  ')}`);
  return changed;
}

/** Sentence-level removals; everything else in each sentence is kept word for word. */
const NIB_RULES: Rule[] = [
  [/We are an nib preferred provider\.\s*We also use HICAPS/gi, 'We use HICAPS'],
  [/We are an nib preferred provider,\s*and we use HICAPS/gi, 'We use HICAPS'],
  [/,?\s+nib preferred provider,/gi, ','],
];
/** Whole list items to drop (home page provider list, Site Settings payment lines). */
const NIB_ITEM = /^\s*nib(\s+preferred provider)?\s*$/i;

const SKIP_KEYS = new Set(['id', 'createdAt', 'updatedAt', '_status', 'slug', 'route', 'kind']);

function clean(value: any): any {
  if (typeof value === 'string') return NIB_RULES.reduce((s, [re, to]) => s.replace(re, to), value);
  if (Array.isArray(value)) {
    return value
      .filter((row) => !(row && typeof row === 'object' && typeof row.value === 'string' && NIB_ITEM.test(row.value)))
      .map((row) => clean(row));
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = SKIP_KEYS.has(k) ? v : clean(v);
    return out;
  }
  return value;
}

/** Top-level fields whose cleaned value differs from the stored one. */
function changedFields(doc: Record<string, any>): Record<string, unknown> {
  const patch: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(doc)) {
    if (SKIP_KEYS.has(k)) continue;
    const c = clean(v);
    if (JSON.stringify(c) !== JSON.stringify(v)) patch[k] = c;
  }
  return patch;
}

function leftovers(value: any, path: string, out: string[]) {
  if (typeof value === 'string') {
    if (/\bnib\b/i.test(value)) out.push(`${path}: ${value.slice(0, 90)}`);
  } else if (Array.isArray(value)) value.forEach((v, i) => leftovers(v, `${path}.${i}`, out));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) if (!SKIP_KEYS.has(k)) leftovers(v, `${path}.${k}`, out);
}

export async function applyContentFixes(payload: Payload): Promise<void> {
  const context = { skipMarkChanged: true };
  let changed = await applyApeRename(payload, context);
  changed += await applyGtmContainer(payload, context);
  changed += await applyLornaAssociate(payload, context);
  changed += await applyApePhotos(payload, context);
  changed += await applyNowOpen(payload, context);
  const pages = await payload.find({ collection: 'pages', limit: 500, depth: 0, overrideAccess: true });
  for (const doc of pages.docs as any[]) {
    const found: string[] = [];
    openingLeftovers(doc, doc.slug, found);
    for (const line of found.slice(0, 5)) console.warn(`[content-fixes] check "now open" wording, page "${doc.slug}": ${line}`);
  }
  for (const doc of pages.docs as any[]) {
    const patch = changedFields(doc);
    if (!Object.keys(patch).length) continue;
    await payload.update({ collection: 'pages', id: doc.id, data: { ...patch, _status: 'published' } as any, depth: 0, overrideAccess: true, context });
    console.log(`[content-fixes] nib removed from page "${doc.slug}" (${Object.keys(patch).join(', ')})`);
    changed++;
  }
  const settings = (await payload.findGlobal({ slug: 'site-settings', depth: 0, overrideAccess: true })) as any;
  if (settings) {
    const payment = clean(settings.payment || []);
    if (JSON.stringify(payment) !== JSON.stringify(settings.payment || [])) {
      await payload.updateGlobal({ slug: 'site-settings', data: { payment } as any, depth: 0, overrideAccess: true, context });
      console.log('[content-fixes] nib removed from Site Settings payment lines');
      changed++;
    }
  }
  // Anything a rule could not cover (for example wording rewritten in the dashboard) is reported, not guessed at.
  const after = await payload.find({ collection: 'pages', limit: 500, depth: 0, overrideAccess: true });
  const left: string[] = [];
  for (const doc of after.docs as any[]) leftovers(doc, `pages/${doc.slug}`, left);
  if (settings) leftovers((await payload.findGlobal({ slug: 'site-settings', depth: 0, overrideAccess: true })) as any, 'site-settings', left);
  if (left.length) console.warn(`[content-fixes] WARNING: "nib" still appears in the dashboard content:\n  ${left.join('\n  ')}`);
  console.log(`[content-fixes] ${changed ? `${changed} item(s) updated` : 'nothing to change'}${left.length ? '' : '; no nib references left'}`);
}
