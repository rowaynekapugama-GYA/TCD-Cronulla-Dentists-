import Image from '@/components/Img';
import Link from 'next/link';
import type { ProsePage, Section } from '@/content/types';
import { SITE_CONFIG, fullAddress, isOpen } from '@/site.config';
import { cardCredentials, cardPhoto, teamPhotoAlt } from '@/lib/team-updates';
import TeamCardToggle from '@/components/TeamCardToggle';
import { Inline, Nodes, Sections, slugify } from '@/components/Inline';
import { Breadcrumb } from '@/components/Breadcrumb';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema, personSchemas } from '@/lib/schema';
import { imageAlt } from '@/lib/image-alt';
import { CtaButtons, CtaBand } from '@/components/Cta';
import { I } from '@/components/Icons';
import { MapEmbed } from '@/components/MapEmbed';
import { SHOPFRONT_PHOTO, TREATMENT_ROOM_WIDE_PHOTO } from '@/lib/shoot-photos';

export function ProseTemplate({ page }: { page: ProsePage }) {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: page.meta.title, href: page.meta.route },
  ];
  if (page.meta.slug === 'about') return <AboutPage page={page} crumbs={crumbs} />;
  if (page.meta.slug === 'parking-information') return <ParkingPage page={page} crumbs={crumbs} />;
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <header className="hero-band">
        <div className="wrap">
          <Breadcrumb items={crumbs} />
          <h1 className="h-display">{page.h1}</h1>
          {page.meta.slug === 'privacy-policy' && SITE_CONFIG.privacyLastUpdated && (
            <p className="lede">
              <strong>Last updated:</strong> {SITE_CONFIG.privacyLastUpdated}
            </p>
          )}
        </div>
      </header>
      <section className="section section-white" style={{ paddingTop: '2rem' }}>
        <div className="wrap-narrow prose">
          {page.intro?.map((t, i) => (
            <p key={i}>
              <Inline text={t} />
            </p>
          ))}
          <Sections sections={page.sections} level={2} />
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* ABOUT: practice story + Meet the Team + family/"Our practices"       */
/* ------------------------------------------------------------------ */
function AboutPage({ page, crumbs }: { page: ProsePage; crumbs: { name: string; href: string }[] }) {
  const team = page.sections.find((s) => s.heading === 'Meet the team');
  const before = page.sections.slice(0, page.sections.findIndex((s) => s === team));
  const after = page.sections.slice(page.sections.findIndex((s) => s === team) + 1);
  const lead = before[0];
  const rest = before.slice(1);

  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), ...personSchemas()]} />
      <header className="hero-band">
        <div className="wrap">
          <Breadcrumb items={crumbs} />
          <h1 className="h-display">{page.h1}</h1>
        </div>
      </header>

      <section className="section section-white" style={{ paddingTop: '2rem' }}>
        <div className="split">
          <div>
            <span className="kicker">{SITE_CONFIG.name} by {SITE_CONFIG.sister.name}</span>
            <h2 className="h-display">{spanLast(lead.heading)}</h2>
            <div className="prose" style={{ marginTop: '1.2rem' }}>
              <Nodes nodes={lead.nodes} />
            </div>
            <CtaButtons />
          </div>
          <div className="photo reveal">
            <Image src={page.dentistsImage?.src || '/images/dentists.jpg'} alt={page.dentistsImage?.alt ?? imageAlt('/images/dentists.jpg')} fill sizes="(max-width: 980px) 100vw, 45vw" style={{ objectFit: 'cover' }} />
            <div className="photo-caption">
              <span className="photo-caption-label">Dr Ram Nathwani, Dr Lorna Gladwin &amp; Dr Zoe Smedley</span>
              <span className="photo-caption-sub">{isOpen() ? 'Now open on Cronulla Street' : `Opening ${SITE_CONFIG.openingDateLabel}`}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Inside the practice: one wide photo (photo shoot, Dec 2026). */}
      <section className="section section-white photo-band" aria-label="Inside the practice">
        <div className="photo photo-wide reveal">
          <Image src={TREATMENT_ROOM_WIDE_PHOTO} alt={imageAlt(TREATMENT_ROOM_WIDE_PHOTO)} fill sizes="(max-width: 1240px) 100vw, 1160px" style={{ objectFit: 'cover' }} />
        </div>
      </section>

      <section className="section section-sand">
        <div className="wrap-narrow prose">
          <Sections sections={rest} />
        </div>
      </section>

      {/* Meet the team */}
      {team && <TeamSection section={team} />}

      <section className="section section-sand">
        <div className="wrap-narrow prose">
          <Sections sections={after} />
          <div style={{ marginTop: '2rem' }}>
            <CtaButtons />
          </div>
        </div>
      </section>

      {/* Family / Our practices, approved landing-page copy */}
      <section className="section band-dark" id="family" aria-labelledby="family-heading">
        <div className="section-head">
          <span className="kicker">One family, two practices</span>
          <h2 id="family-heading">
            A dental family the Shire <span>already knows</span>
          </h2>
          <p>
            For more than 50 years, our team has looked after families across Caringbah and the wider Sutherland Shire. We live here too, and we kept hearing the same thing from
            Cronulla locals. They wanted us closer to home.
          </p>
        </div>
        <div className="stat-row" style={{ justifyContent: 'center', marginTop: 0, marginBottom: '2.6rem' }}>
          <div>
            <div className="stat-num" style={{ color: '#fff' }}>
              50+
            </div>
            <div className="stat-label" style={{ color: 'var(--cyan-light)' }}>
              Years in the Shire
            </div>
          </div>
          <div>
            <div className="stat-num" style={{ color: '#fff' }}>
              2
            </div>
            <div className="stat-label" style={{ color: 'var(--cyan-light)' }}>
              Practices, one family
            </div>
          </div>
        </div>
        <div className="practices">
          <span className="practice" style={{ background: 'rgba(255,255,255,0.07)', borderColor: 'rgba(255,255,255,0.15)' }}>
            <div className="card-icon">
              <I name="pin" />
            </div>
            <div>
              <span className="tag">Cronulla</span>
              <h3 style={{ color: '#fff' }}>{SITE_CONFIG.name}</h3>
              <p style={{ color: 'rgba(255,255,255,0.68)' }}>{fullAddress()}</p>
            </div>
          </span>
          <a className="practice" href={SITE_CONFIG.sister.url + SITE_CONFIG.sister.utm} target="_blank" rel="noopener" style={{ background: 'rgba(255,255,255,0.07)', borderColor: 'rgba(255,255,255,0.15)' }}>
            <div className="card-icon">
              <I name="pin" />
            </div>
            <div>
              <span className="tag">Caringbah · {SITE_CONFIG.sister.heritage}</span>
              <h3 style={{ color: '#fff' }}>{SITE_CONFIG.sister.name}</h3>
              <p style={{ color: 'rgba(255,255,255,0.68)' }}>Visit thecaringbahdentists.com.au</p>
            </div>
          </a>
        </div>
      </section>
    </>
  );
}

/** Bio text without the **bold** marks, for the short preview on a team card. */
function plainText(s: string): string {
  return s.replace(/\*\*/g, '');
}

function TeamSection({ section }: { section: Section }) {
  /**
   * The cards come from SITE_CONFIG.team: the dashboard's Team collection, pulled at build time, or
   * the list in site.config.ts when there is no database. Each bio comes from the team record. When a
   * record has no bio, the About page copy is used instead: a **Name** paragraph followed by bio
   * paragraphs. A team member with neither still gets a card (photo, name and role).
   *
   * v2.10.4: the cards are laid out the way The Caringbah Dentists site shows its dentists: a portrait
   * photo with the role on a small label and the name over the foot of the photo, then the first lines
   * of the bio and Read more, which opens the full bio in place. Every closed card is the same height.
   */
  const copy: { name: string; bio: string[] }[] = [];
  for (const n of section.nodes) {
    if (n.type !== 'p') continue;
    const m = n.text.match(/^\*\*(.+)\*\*$/);
    if (m) copy.push({ name: m[1], bio: [] });
    else copy[copy.length - 1]?.bio.push(n.text);
  }
  const members = SITE_CONFIG.team
    .filter((t) => !t.hidden)
    .map((t) => ({
      id: t.id,
      name: t.fullName,
      title: t.title || 'Dentist',
      image: cardPhoto(t.image || '/images/placeholder-team.jpg'),
      alt: teamPhotoAlt(t, SITE_CONFIG.name),
      credentials: cardCredentials(t),
      bio: t.bio && t.bio.length ? t.bio : copy.find((c) => c.name.includes(t.shortName))?.bio || [],
    }));
  return (
    <section className="section section-white" id={slugify(section.heading)} aria-labelledby="team-heading">
      <div className="section-head">
        <span className="kicker">The people you will see</span>
        <h2 id="team-heading">
          Meet the <span>team</span>
        </h2>
      </div>
      {/* Without JavaScript Read more cannot work, so every bio shows in full instead. */}
      <noscript>
        <style>{'.tc-card .tc-full{display:block}.tc-card .tc-preview,.tc-card .tc-toggle{display:none}'}</style>
      </noscript>
      <ul className="tc-grid">
        {members.map((m, i) => {
          const bioId = `bio-${slugify(m.name) || i}`;
          return (
            <li key={m.id || m.name} className="tc-card reveal">
              <div className="tc-photo">
                <Image src={m.image} alt={m.alt} fill sizes="(max-width: 599px) 92vw, (max-width: 1099px) 46vw, 290px" style={{ objectFit: 'cover', objectPosition: '50% 18%' }} />
                <span className="tc-role">{m.title}</span>
                <div className="tc-caption">
                  <h3>{m.name}</h3>
                  {m.credentials && <p className="tc-cred">{m.credentials}</p>}
                </div>
              </div>
              <div className="tc-body">
                {m.bio.length > 0 && (
                  <>
                    <p className="tc-preview">{m.bio.map(plainText).join(' ')}</p>
                    <div className="tc-full" id={bioId}>
                      {m.bio.map((b, k) => (
                        <p key={k}>
                          <Inline text={b} />
                        </p>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <div className="tc-foot">{m.bio.length > 0 && <TeamCardToggle bioId={bioId} name={m.name} />}</div>
            </li>
          );
        })}
      </ul>
      {SITE_CONFIG.supportTeam.length > 0 && (
        <div className="support-team" aria-labelledby="support-team-heading">
          <h3 id="support-team-heading" className="support-team-heading">
            Our support team
          </h3>
          <ul className="st-grid">
            {SITE_CONFIG.supportTeam.map((p) => (
              <li key={p.name} className="st-card reveal">
                <div className="st-photo">
                  <Image src={p.image} alt={`${p.name}, ${p.role} at ${SITE_CONFIG.name}`} fill sizes="(max-width: 640px) 136px, 170px" style={{ objectFit: 'cover' }} />
                </div>
                <div className="st-role">{p.role}</div>
                <div className="st-name">{p.name}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PARKING                                                              */
/* ------------------------------------------------------------------ */
const TRAVEL_ICON: Record<string, 'train' | 'wave' | 'pin' | 'people' | 'card' | 'clock'> = {
  'By train': 'train',
  'By ferry': 'wave',
  'By bus': 'people',
  'By car': 'pin',
  Accessibility: 'people',
  Parking: 'card',
};

function ParkingPage({ page, crumbs }: { page: ProsePage; crumbs: { name: string; href: string }[] }) {
  const cards = page.sections.filter((s) => s.heading in TRAVEL_ICON);
  const rest = page.sections.filter((s) => !(s.heading in TRAVEL_ICON));
  const parkingNotes = SITE_CONFIG.parkingNotes;
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <header className="hero-band">
        <div className="wrap">
          <Breadcrumb items={crumbs} />
          <h1 className="h-display">{page.h1}</h1>
          {page.intro?.map((t, i) => (
            <p key={i} className="lede">
              <Inline text={t} />
            </p>
          ))}
        </div>
      </header>
      <section className="section section-white" style={{ paddingTop: '2rem' }}>
        <div className="split" style={{ alignItems: 'start' }}>
          <div className="grid grid-2" style={{ margin: 0 }}>
            {parkingNotes.length > 0 && (
              <div className="card">
                <div className="card-icon">
                  <I name="card" />
                </div>
                <h2>Parking</h2>
                <div className="prose">
                  <ul>
                    {parkingNotes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            {cards.map((s) => (
              <div key={s.heading} className="card reveal">
                <div className="card-icon">
                  <I name={TRAVEL_ICON[s.heading]} />
                </div>
                <h2>{s.heading}</h2>
                <div className="prose">
                  <Nodes nodes={s.nodes} />
                </div>
              </div>
            ))}
          </div>
          <div className="stack">
            <div className="photo reveal">
              <Image src={SHOPFRONT_PHOTO} alt={imageAlt(SHOPFRONT_PHOTO)} fill sizes="(max-width: 980px) 100vw, 45vw" style={{ objectFit: 'cover' }} />
            </div>
            <MapEmbed />
          </div>
        </div>
      </section>
      <section className="section section-sand">
        <div className="wrap-narrow prose">
          <Sections sections={rest} level={2} />
          <p style={{ marginTop: '1.5rem' }}>
            <Link href="/contact/" className="text-link">
              Contact details and opening hours <I name="arrow" />
            </Link>
          </p>
        </div>
      </section>
      <CtaBand address />
    </>
  );
}

function spanLast(h: string) {
  const w = h.split(' ');
  return (
    <>
      {w.slice(0, -1).join(' ')} <span>{w[w.length - 1]}</span>
    </>
  );
}
