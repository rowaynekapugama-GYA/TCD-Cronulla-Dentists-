import Image from '@/components/Img';
import Link from 'next/link';
import type { HomePage, Card } from '@/content/types';
import { SITE_CONFIG, featureOn, isOpen, fullAddress, openingWhen } from '@/site.config';
import { heroBadge, primaryCta, bookingOpen } from '@/lib/cta';
import { Inline } from '@/components/Inline';
import HeroSlider from '@/components/HeroSlider';
import Countdown from '@/components/Countdown';
import EoiForm from '@/components/EoiForm';
import { CtaButtons, CtaBand } from '@/components/Cta';
import { I, type IconName } from '@/components/Icons';
import { providerCards } from '@/lib/providers';
import { img } from '@/lib/img';
import { imageAlt } from '@/lib/image-alt';
import { HERO_PHOTO, STREET_FRONT_PHOTO, HALLWAY_WIDE_PHOTO, TEAM_FRONT_DOOR_PHOTO, tilePhoto } from '@/lib/shoot-photos';

/** Resolve a gated card to itself, its fallback, or nothing. */
function resolveCard(c: Card): Card | null {
  if (!c.gate || featureOn(c.gate)) return c;
  return c.fallback ?? null;
}

const CATEGORY_ICONS: Record<string, IconName> = {
  'General Dentistry': 'tooth',
  'Children’s Dentistry': 'child',
  'Emergency Dentistry': 'shield',
  'Restorative Dentistry': 'implant',
  'Cosmetic Dentistry': 'star',
};
const ICON_BLOCK_ICONS: IconName[] = ['smile', 'child', 'heart', 'shield', 'moon', 'implant'];

export function HomeTemplate({ page }: { page: HomePage }) {
  const slides = page.slides.filter((s) => !s.gate || featureOn(s.gate)).map((s) => ({ ...s, sub: <Inline text={s.sub} /> }));
  const cta = primaryCta();
  const open = isOpen();

  return (
    <>
      {/* BLOCK 1: hero. Slider and the practice hooks on the left; the team photo (photo shoot,
          Dec 2026) on the right, with the booking card along its lower edge. The card carries the
          one pair of Book online / Call buttons for this block. */}
      <header className="home-hero" id="top">
        <div className="hero-left">
          <span className="pill">
            <span className="pill-dot" />
            {heroBadge()}
          </span>
          <HeroSlider slides={slides}>
            {!open && <Countdown iso={SITE_CONFIG.openingDateTime} />}
            <div className="hero-marks">
              <div className="hero-mark">
                <I name="clock" />
                <span>{SITE_CONFIG.hooks.lateMonday}</span>
              </div>
              <div className="hero-mark">
                <I name="sun" />
                <span>{SITE_CONFIG.hooks.earlyFriday}</span>
              </div>
              <div className="hero-mark">
                <I name="check" />
                <span>Right on Cronulla Street</span>
              </div>
            </div>
          </HeroSlider>
        </div>
        <div className="hero-right">
          <figure className="hero-figure">
            <Image src={page.heroImage?.src || HERO_PHOTO} alt={page.heroImage?.alt ?? imageAlt(HERO_PHOTO)} fill priority sizes="(max-width: 1060px) 100vw, 56vw" style={{ objectFit: 'cover' }} />
            <figcaption className="hero-photo-tag">{fullAddress()}</figcaption>
          </figure>
          <div className="hero-card" id="eoi">
            {open ? (
              <div className="hero-card-row">
                <span className="card-tag">Now open</span>
                <h2>Book an appointment</h2>
                <p>
                  {SITE_CONFIG.hooks.lateMonday}. {SITE_CONFIG.hooks.earlyFriday}. Nervous patients are always welcome. We take time to explain your options clearly.
                </p>
                <CtaButtons />
              </div>
            ) : bookingOpen() ? (
              <div className="hero-card-row">
                <span className="card-tag">Opening {SITE_CONFIG.openingDateLabel}</span>
                <h2>Book your first visit</h2>
                <p>
                  You can already book for our first weeks. {SITE_CONFIG.hooks.lateMonday}. {SITE_CONFIG.hooks.earlyFriday}. Nervous patients are always welcome.
                </p>
                <CtaButtons />
              </div>
            ) : (
              <EoiForm compact openingLabel={openingWhen().replace(' 2026', '')} />
            )}
          </div>
        </div>
      </header>

      {/* BLOCK 2: payment and partner strip, once (it used to appear as cards here and again as a
          strip above the footer). */}
      <PartnerStrip />

      {/* BLOCK 3 + 4: H1, positioning, four pillars */}
      <section className="section section-white" aria-labelledby="h1">
        <div className="section-head">
          <h1 className="h-display" id="h1" style={{ fontSize: 'clamp(2rem,3.6vw,3rem)', marginBottom: '0.8rem' }}>
            {accent(page.h1)}
          </h1>
          <h2 className="kicker" style={{ fontSize: '0.8rem', marginBottom: '1rem' }}>
            {page.h2}
          </h2>
          <p className="lede" style={{ margin: '0 auto' }}>{page.h3}</p>
        </div>
        <div className="grid grid-4">
          {page.pillars.map((c, i) => (
            <div key={c.title} className="card card-plain reveal">
              <span className="card-num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{c.title}</h3>
              <p>
                <Inline text={c.text} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BLOCK 5: CTA band */}
      <CtaBand text={page.ctaBand} />

      {/* BLOCK 7: welcome */}
      <section className="section section-white" aria-labelledby="welcome">
        <div className="split">
          <div>
            <span className="kicker">{titleCase(page.welcome.h2)}</span>
            <h2 className="h-display" id="welcome">
              {accent(page.welcome.h3, true)}
            </h2>
            <div className="prose" style={{ marginTop: '1.2rem' }}>
              {page.welcome.paragraphs.map((t, i) => (
                <p key={i}>
                  <Inline text={t} />
                </p>
              ))}
            </div>
            <CtaButtons />
          </div>
          <div className="photo reveal">
            <Image src={page.welcomeImage?.src || STREET_FRONT_PHOTO} alt={page.welcomeImage?.alt ?? imageAlt(STREET_FRONT_PHOTO)} fill sizes="(max-width: 980px) 100vw, 45vw" style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      {/* BLOCK 8: four service category cards */}
      <section className="section section-sand" aria-labelledby="categories">
        <div className="section-head">
          <span className="kicker">What we do</span>
          <h2 id="categories">
            Care for <span>every stage</span>
          </h2>
        </div>
        <div className="grid grid-4">
          {page.categoryCards.map(resolveCard).filter((c): c is Card => Boolean(c)).map((c) => (
            <Link key={c.title} href={c.href || '/services/'} className="card reveal">
              <div className="card-icon">
                <I name={CATEGORY_ICONS[c.title] || 'tooth'} />
              </div>
              <h3>{c.title}</h3>
              <p>
                <Inline text={c.text} />
              </p>
              <span className="text-link">
                Read more <I name="arrow" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* BLOCK 9: six image tiles */}
      <section className="section section-white" aria-labelledby="treatments">
        <div className="section-head">
          <span className="kicker">A full range of services</span>
          <h2 id="treatments">{spanLast(page.treatments.h2)}</h2>
          <p>{page.treatments.h3}</p>
        </div>
        <div className="grid grid-3">
          {page.treatments.tiles.map((t) => (
            <Link key={t.title} href={t.href || '/services/'} className="photo-tile reveal">
              <span className="photo-tile-media">
                <Image src={t.image?.src || tilePhoto(t.href)} alt={t.image?.alt ?? imageAlt(tilePhoto(t.href))} fill sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw" style={{ objectFit: 'cover' }} />
              </span>
              <span className="photo-tile-body">
                <span className="photo-tile-title">{t.title}</span>
                <span className="photo-tile-text">
                  <Inline text={t.text} />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Inside the practice: one wide photo, no extra wording (photo shoot, Dec 2026). */}
      <section className="section section-white photo-band" aria-label="Inside the practice">
        <div className="photo photo-wide reveal">
          <Image src={HALLWAY_WIDE_PHOTO} alt={imageAlt(HALLWAY_WIDE_PHOTO)} fill sizes="(max-width: 1240px) 100vw, 1160px" style={{ objectFit: 'cover' }} />
        </div>
      </section>

      {/* BLOCK 10: six icon blocks */}
      <section className="section band-dark" aria-labelledby="good-to-know">
        <div className="section-head">
          <span className="kicker">Good to know</span>
          <h2 id="good-to-know">
            Before you <span>book</span>
          </h2>
        </div>
        <div className="grid grid-3">
          {page.iconBlocks.map((c, i) => (
            <div key={c.title} className="glass-tile reveal">
              <I name={ICON_BLOCK_ICONS[i]} />
              <h3>{c.title}</h3>
              <p>
                <Inline text={c.text} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BLOCK 11: payment plans band */}
      <section className="section section-pale" aria-labelledby="payment">
        <div className="section-head">
          <span className="kicker">Finances</span>
          <h2 id="payment">
            {accent(headingCase(page.paymentBand.h2))}
          </h2>
          {page.paymentBand.lines.map((l, i) => (
            <p key={i} style={{ marginBottom: '0.8rem' }}>
              <Inline text={l} />
            </p>
          ))}
          <div className="providers provider-strip" style={{ border: 0, paddingBottom: 0 }}>
            {(() => {
              const dc = providerCards().find((c) => c.name === 'DentiCare');
              return dc?.logo ? (
                <span className="provider-strip-logo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(dc.logo)} alt={dc.alt} loading="lazy" decoding="async" />
                </span>
              ) : (
                <span className="provider">
                  DentiCare<small>Payment plans</small>
                </span>
              );
            })()}
          </div>
          <div className="btn-row" style={{ justifyContent: 'center', marginTop: '1rem' }}>
            <Link href="/finances/" className="btn-ghost">
              Finances &amp; payment plans
            </Link>
          </div>
        </div>
      </section>

      {/* BLOCK 12: a note from the practice */}
      <section className="section section-white" aria-labelledby="note">
        <div className="split">
          <div className="photo reveal">
            <Image src={page.dentistsImage?.src || TEAM_FRONT_DOOR_PHOTO} alt={page.dentistsImage?.alt ?? imageAlt(TEAM_FRONT_DOOR_PHOTO)} fill sizes="(max-width: 980px) 100vw, 45vw" style={{ objectFit: 'cover' }} />
          </div>
          <div>
            <span className="kicker">{page.note.h3}</span>
            <h2 className="h-display" id="note">
              {accent(headingCase(page.note.h2))}
            </h2>
            <div className="prose" style={{ marginTop: '1.2rem' }}>
              {page.note.paragraphs.map((t, i) => (
                <p key={i}>
                  <Inline text={t} />
                </p>
              ))}
              <p>
                <strong>{page.note.signoff}</strong>
              </p>
            </div>
            <CtaButtons />
          </div>
        </div>
      </section>

      <p className="sr-only">
        <Link href={cta.href}>{cta.label}</Link>
      </p>
    </>
  );
}

/** DentiCare, HICAPS and the sister practice in one quiet row under the hero. */
function PartnerStrip() {
  return (
    <div className="providers provider-strip" aria-label="Payment options and our sister practice">
      {providerCards().map((p) =>
        p.logo ? (
          <span key={p.name} className="provider-strip-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(p.logo)} alt={p.alt} loading="lazy" decoding="async" />
          </span>
        ) : (
          <span key={p.name} className="provider">
            {p.name}
            <small>{p.tagline}</small>
          </span>
        ),
      )}
      <a className="provider" href={SITE_CONFIG.sister.url + SITE_CONFIG.sister.utm} target="_blank" rel="noopener" style={{ textDecoration: 'none' }}>
        {SITE_CONFIG.sister.name}
        <small>Sister practice</small>
      </a>
    </div>
  );
}

function titleCase(s: string) {
  return s
    .toLowerCase()
    .split(' ')
    .map((w) => (w.length > 2 || w === 'we' ? w.charAt(0).toUpperCase() + w.slice(1) : w))
    .join(' ')
    .replace(/^./, (c) => c.toUpperCase());
}
function spanLast(h: string) {
  const w = h.split(' ');
  return (
    <>
      {w.slice(0, -1).join(' ')} <span>{w[w.length - 1]}</span>
    </>
  );
}

/** Headings the copy doc stores in capitals read in title case on the page (as designed). */
function headingCase(s: string) {
  if (!s || s !== s.toUpperCase()) return s;
  const small = new Set(['a', 'an', 'and', 'at', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'with']);
  return s
    .toLowerCase()
    .split(' ')
    .map((w, i) => (i > 0 && small.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');
}
/** Colour one part of a heading: the word "Cronulla" (or from it to the end), otherwise the last word. */
function accent(h: string, tail = false) {
  const w = (h || '').split(' ');
  let i = w.findIndex((x) => /^cronulla$/i.test(x.replace(/[^a-z]/gi, '')));
  if (i < 0) i = w.length - 1;
  const end = tail ? w.length : i + 1;
  const before = w.slice(0, i).join(' ');
  const after = w.slice(end).join(' ');
  return (
    <>
      {before ? `${before} ` : null}
      <span>{w.slice(i, end).join(' ')}</span>
      {after ? ` ${after}` : null}
    </>
  );
}
