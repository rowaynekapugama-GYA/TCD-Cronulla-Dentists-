import type { Metadata } from 'next';
import type { PageMeta } from '@/content/types';
import { resolvedMeta, canonical } from '@/lib/content';
import { SITE_CONFIG } from '@/site.config';

/**
 * Default share image: the practice's street front and sign (photo shoot, Dec 2026). It replaced the
 * logo card from scripts/make-brand-assets.py, which still said "Opening late November 2026".
 */
export const OG_IMAGE = {
  url: '/images/og-default.jpg',
  width: 1200,
  height: 630,
  alt: `${SITE_CONFIG.name} street front and sign, ${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.suburb}`,
};

/**
 * Exact meta title/description from website-copy.md + canonical + OG.
 * Note: Next.js replaces the whole `openGraph` object rather than merging it
 * with the layout's, so the image has to be repeated here on every page.
 */
export function pageMetadata(meta: PageMeta, extra: Partial<Metadata> = {}): Metadata {
  const { title, description } = resolvedMeta(meta);
  const canon = meta.canonical || canonical(meta.route);
  const og = meta.ogImage?.src
    ? { url: meta.ogImage.src, width: meta.ogImage.width || 1200, height: meta.ogImage.height || 630, alt: meta.ogImage.alt || title }
    : OG_IMAGE;
  return {
    title,
    description,
    alternates: { canonical: canon },
    openGraph: {
      title,
      description,
      url: canon,
      siteName: SITE_CONFIG.name,
      locale: 'en_AU',
      type: 'website',
      images: [og],
    },
    // A page with its own share image (the APE page) also gives X/Twitter the image's alt text.
    twitter: { card: 'summary_large_image', title, description, images: meta.ogImage?.src ? [{ url: og.url, alt: og.alt }] : [og.url] },
    ...(meta.noindex ? { robots: { index: false, follow: true } } : {}),
    ...extra,
  };
}
