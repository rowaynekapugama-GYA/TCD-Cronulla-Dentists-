# Changelog: The Cronulla Dentists website

## 2.10.7 - 23 Dec 2026: About page, Dr Zoe named in the first section

An update to the existing repo, on top of v2.10.6. Andrea Massey (General Manager), replying to "the
paragraph beside that photo still only mentions Dr Ram and Dr Lorna": "yes please add Dr Zoe as well".
No new wording was supplied, so the change uses only her name, the title on her card and a phrase from
her own bio.

What changed
- /about/, first section, third paragraph. Before: "The practice is led by Principal Dentist Dr Ram
  Nathwani, and Dr Lorna Gladwin joins him as Associate Dentist. Between them they bring more than twenty
  years of clinical experience, Dr Nathwani across Sydney and the Sutherland Shire and Dr Gladwin across
  hospitals and private practices in the United Kingdom and Sydney." After: "The practice is led by
  Principal Dentist Dr Ram Nathwani, and Dr Lorna Gladwin and Dr Zoe Smedley join him as Associate
  Dentists. Between them they bring more than twenty years of clinical experience, Dr Nathwani across
  Sydney and the Sutherland Shire, Dr Gladwin across hospitals and private practices in the United Kingdom
  and Sydney, and Dr Smedley across general practice and hospital dentistry."
- /about/ meta description: "Meet Dr Ram Nathwani, Dr Lorna Gladwin and Dr Zoe Smedley at The Cronulla
  Dentists, 13 Cronulla Street. Gentle, unhurried care for the Sutherland Shire." (it named Dr Ram and
  Dr Lorna only; 152 characters).
- Dashboard: the first production build saves both sentences in the About page, once, each only where it
  is still exactly as before. Wording the practice has rewritten is left alone. A preview build changes
  nothing in the dashboard and still shows the new wording.

Not changed
- The homepage sentence that names Dr Ram and Dr Lorna ("Inside, the practice has been fitted out ..."),
  the section heading, every bio, /dental-anxiety/ and every other page.

## 2.10.6 - 22 Dec 2026: About page, Dr Zoe's title, support team photos, all three dentists in the photo

An update to the existing repo, on top of v2.10.5. Andrea Massey (General Manager), 21 Dec 2026, confirmed
by Rowayne the same day as changes for The Cronulla Dentists (not Caringbah).

What changed
- Meet the team: Dr Zoe Smedley's title is Associate Dentist, the same wording as Dr Lorna Gladwin's
  (it was Dentist). It shows on her card, in her photo's alt text and as jobTitle in her Person schema.
  Dr Lorna's title is unchanged. Dashboard: the first production build changes the title in Dr Zoe's
  Team record, once, only if it still says Dentist and the record was last saved before 22 Dec 2026.
  A preview build changes nothing in the dashboard and still shows the new title.
- Our support team: the eight photos are cut again from the original photos so there is less space above
  each person's head (the top of the head now sits about 8% from the top of the tile, the same for
  everyone) and the faces are centred. The bottom edge stays where it was, so the Caringbah logo on the
  uniforms stays out of frame. Same file names, 400 x 400 WebP, sRGB, no camera or location data. Tile
  size, rounded corners, roles and names are unchanged.
- About page, the photo beside the first section: Dr Zoe Smedley added beside Dr Ram Nathwani and Dr Lorna
  Gladwin, the same framing for all three. public/images/dentists.jpg is now 1600 x 1200 (the frame on the
  page is 4:3), three portraits with narrow white gaps. The caption reads "Dr Ram Nathwani, Dr Lorna
  Gladwin & Dr Zoe Smedley" and the alt text names all three. A photo slot still holding the earlier
  built-in alt text shows the new photo and alt text (cms/sync.ts); an uploaded photo would still win.

Not changed
- The paragraph about Dr Ram and Dr Lorna in the first section of /about/, and the About page's meta
  description, both of which name only the two of them (no wording was supplied for Dr Zoe).
- Every bio, the card layout and Read more, /dental-anxiety/, The Caringbah Dentists site and every other
  page.

## 2.10.5 - 18 Dec 2026: Dr Ram and Dr Lorna's new photos in the About page header photo

An update to the existing repo, on top of v2.10.4. Rowayne, 18 Dec 2026: "Kindly use this for Dr. Ram and
Dr. Lorna's headshot", with caringbahdentist10891.jpg (sent by Andrea as Dr Ram's photo) and
caringbahdentist1238.jpg (Dr Lorna; her name is embroidered on the uniform).

What changed
- /about/: the photo of Dr Ram Nathwani and Dr Lorna Gladwin side by side, beside "A new practice, run by
  people who have been here a while", is remade from those two photos. Same file
  (public/images/dentists.jpg), same size (1600 x 1067) and layout: two portraits with a narrow white gap.
  Cut from the originals without enlarging, sRGB, no camera or location data. The image address changes
  with the new file, so browsers and Vercel show the new photo straight away.

Not changed
- The Meet the team cards: Dr Ram's and Dr Lorna's cards already show these same two photos (v2.10.3 and
  v2.10.2). The schema, the dashboard and the database (no content update in this release). The homepage,
  the About menu, /dental-anxiety/ (its photo of Dr Lorna comes from the APE website's own photos) and
  every other page.
- If a photo is ever uploaded to this slot in the dashboard (Pages > About > Photo of the dentists), that
  upload is shown instead.

## 2.10.4 - 18 Dec 2026: Meet the team cards in the Caringbah style, with Read more

An update to the existing repo, on top of v2.10.3. Rowayne, 18 Dec 2026: "with the bios can we have a
see more to expand? looks weird coz some bios are longer", and "for cronulla lets make it look like
caringbah, looks much nicer".

What changed
- /about/, Meet the team: the four clinical cards (Dr Ram Nathwani, Dr Lorna Gladwin, Dr Zoe Smedley,
  Aliya Bell) are laid out the way The Caringbah Dentists site shows its dentists, in this site's own
  colours and fonts. Each card has a portrait photo with rounded corners, the role on a small white
  label with a dot at the top of the photo, the name in white over a dark fade at the foot of the photo,
  then the first three lines of the bio and a Read more button. Read more opens the full bio in place;
  Show less closes it. Every closed card is the same height, whatever the length of the bio.
- Four across on desktop, two across on tablets, one on phones.
- Read more is a real button (keyboard and screen readers, with aria-expanded). Without JavaScript every
  bio shows in full and there is no button. Opening a card makes only that card taller: the other cards
  stay where they are, and what is below the cards moves down by the extra height.
- Portrait photos (960 x 1200, cut from the original photos, sRGB, no camera or location data) in
  public/images/team/portrait/. The square photos stay for the schema and the dashboard records. A photo
  uploaded in the dashboard is shown in the portrait frame, cropped from the top centre.
- No qualification line under the names for now: only Dr Zoe's and Aliya's were supplied as such, and
  with two cards showing one the names sat at different heights. It is one switch
  (SHOW_CARD_CREDENTIALS in lib/team-updates.ts) once the practice supplies lines for Dr Ram and Dr Lorna.

Not changed
- Every bio, word for word as in v2.10.3. The schema, the dashboard and the database: this release has no
  content update of its own. The support team, the two-portrait photo at the top of /about/,
  /dental-anxiety/ and every other page.

## 2.10.3 - 18 Dec 2026: Dr Ram Nathwani's new headshot, Dr Zoe Smedley's bio, Aliya Bell's wording

An update to the existing repo, on top of v2.10.2 (live). Andrea Massey, General Manager, answered GYA's
questions on 18 Dec 2026.

What changed
- Dr Ram Nathwani's card on /about/ shows his new headshot (public/images/team/dr-ram-nathwani.webp,
  400 x 400, cropped to the same framing as Dr Lorna's and Dr Zoe's, sRGB, no camera or location data).
  Andrea sent the photo as his new one. His label and bio are unchanged.
- Dr Zoe Smedley's card shows her bio: the five paragraphs Andrea sent on 17 Dec 2026, word for word,
  except that the first sentence says she is joining "The Cronulla Dentists team" where the email said
  "The Caringbah Dentists team". Andrea's answer to "use it as is, or send a Cronulla version?" was "yes
  use Cronulla".
- Aliya Bell's bio: "to provide the best possible care" is now "to provide a high standard of care", as
  Andrea approved ("yes please change"). The rest of her bio is unchanged.
- Nothing else changed. The schema is the same apart from the address of Dr Ram's photo. /dental-anxiety/
  is not touched.

Dashboard
- The first production build makes these three changes in the Team collection, once (cms/contentFixes.ts,
  applyTeamWording): Dr Zoe's bio only if it is still empty, Aliya's only if it is still exactly as
  v2.10.2 left it, and Dr Ram's built-in photo. A bio the practice has edited in the dashboard is left as
  it is, and a photo uploaded in the dashboard still wins over the built-in one.
- A preview build does not write to the database. It shows all three changes from the repo.
- Rollback: `push-cronulla-v2.10.3.sh rollback` publishes v2.10.2 again with a fix that puts the three
  fields back as they were.

Still open
- The combined two-portrait photo at the top of /about/ still shows Dr Ram's and Dr Lorna's earlier
  headshots. Both new headshots are now in, so it can be remade if the practice wants.
- AHPRA register checks for Dr Zoe Smedley and Aliya Bell (Rowayne).

## 2.10.2 - 17 Dec 2026: Dr Lorna Gladwin's new headshot, and Dr Zoe Smedley on Meet the team

An update to the existing repo, on top of v2.10.1. From Andrea Massey, General Manager: "add the updated
photos for Ram, Lorna and add Zoe" (16 Dec 2026), and Dr Zoe Smedley's full name and degree (17 Dec 2026).

What changed
- Dr Lorna Gladwin's card on /about/ shows her new headshot (public/images/team/dr-lorna-gladwin.webp,
  400 x 400 for the 200 px slot, so it is sharp on every screen). Her label is still "Associate Dentist".
  The crop matches Dr Ram's framing. Her own name is embroidered on her scrubs and shows, as his does;
  there is no Caringbah logo in it.
  Her photo on /dental-anxiety/ is a different file and is not touched.
- A card for Dr Zoe Smedley, Dentist, after Dr Lorna and before Aliya Bell: photo, name and role, with
  no bio yet. Alt text: "Dr Zoe Smedley, Dentist at The Cronulla Dentists".
- Schema: a Person entry for Dr Zoe Smedley (jobTitle Dentist, worksFor The Cronulla Dentists) in the
  same shape as the other entries, and she is in the practice's employee list. Dr Lorna's entry is the
  same apart from the address of her photo.
- The four cards keep the two-column layout on desktop: Dr Ram and Dr Lorna, then Dr Zoe and Aliya.

Dashboard
- The first production build makes one update to the Team collection (cms/contentFixes.ts,
  applyTeamUpdate): it creates the records for Dr Zoe Smedley and Aliya Bell and points Dr Lorna's record
  at the new built-in headshot. It runs once. A photo uploaded in the dashboard still wins over the
  built-in one. Nothing the practice has edited is changed, and a team member the practice later deletes
  is not put back.
- A preview build does not write to the database. It shows all of this from the repo.
- Rollback: `push-cronulla-v2.10.2.sh rollback` publishes v2.9.2 again with a fix that removes the two
  records and points Dr Lorna's record back, so the database is as it was.

Held, on purpose
- Dr Zoe Smedley's bio. The one Andrea sent was written for The Caringbah Dentists and opens by saying
  she is joining that team. It is the practice's wording, so it is not edited; it is not published here
  until Andrea sends a Cronulla version or says to use it as it is. To publish it then, paste it into
  her Team record in the dashboard (Bio) and press Publish website.
- Her degree, "Bachelor of Dental Surgery with Merit, University of Bristol", is saved on her Team
  record. The cards on this site have no credentials line, so it does not show until her bio does.

Waiting on the practice
- Dr Zoe Smedley's bio for Cronulla, and that "Dentist" is the right label for her here.
- Dr Ram Nathwani's updated photo: no link was sent. He keeps his current photo.
- "the best possible care" in Aliya Bell's bio (see 2.10.1).
- That "Jess" is Jessica.
- AHPRA register checks for Dr Zoe Smedley and Aliya Bell (Rowayne).
- The combined two-portrait photo at the top of /about/ still shows Dr Lorna's earlier headshot. It
  can be remade once Dr Ram's new photo is in.

## 2.10.1 - 16 Dec 2026: Aliya Bell, Oral Health Therapist, on Meet the team

An update to the existing repo, on top of v2.10.0. From Andrea Massey, General Manager, by email on
16 Dec 2026, 3:31 pm: "This is Aliya's bio, please add to the website" (sent for both practices).

What changed
- /about/, Meet the team: a card for Aliya Bell, Oral Health Therapist, in the same pattern as the two
  dentists: square photo, name, role, then the bio in full. Her bio is Andrea's four paragraphs, word for
  word. Place 3 in the order is kept for Dr Zoe, so Aliya is last.
- The cards on this site have no credentials line, no Read more and no profile pages, so she has none
  either. Her degree is in the first line of her bio, as Andrea wrote it.
- Alt text: "Aliya Bell, Oral Health Therapist at The Cronulla Dentists". Dr Ram's and Dr Lorna's alt
  text is unchanged.
- Schema: a Person entry for Aliya Bell (jobTitle Oral Health Therapist, worksFor The Cronulla Dentists),
  in the same shape as the dentists' entries, and she is in the practice's employee list.
- Photo: public/images/team/aliya-bell.webp, 400 x 400, sRGB, no camera or location data. Her uniform
  carries The Caringbah Dentists logo and an "OHT Aliya" badge, so the crop is a little tighter than the
  dentists' photos and both are out of frame. Nothing was edited out.
- Meet the team now builds every card from the team list. A team member with no bio still gets a card
  (photo, name and role). Dr Ram's and Dr Lorna's cards come out exactly as before.

Dashboard
- Aliya is described once, in lib/team-updates.ts. The first production build creates her record in the
  dashboard's Team collection (cms/contentFixes.ts, applyTeamAdditions), only when there is no record with
  her key. From then on the practice can edit her bio, swap her photo, reorder or hide her there.
- A preview build does not write to the database. It shows her from the repo.

To confirm
- "to provide the best possible care" is in her bio as the practice wrote it. "Best" is on the AHPRA
  watch list, so it is flagged for Rowayne and Andrea. Any change goes on the Caringbah site as well.
- Aliya's AHPRA registration (Rowayne's check; not holding the release).

## 2.10.0 - 16 Dec 2026: the support team on the About page

An update to the existing repo, on top of v2.9.2 (live since the evening of 15 Dec). From Andrea Massey,
General Manager, by email on 16 Dec 2026: "for meet the team, can we show staff the way it's displayed
on Caringbah website?", with eight names, roles and a photo link for each.

What changed
- /about/, Meet the team: under the two dentists there is a new block, "Our support team", laid out the
  way The Caringbah Dentists site shows its support team. Each person has a square photo with rounded
  corners (18 px, 170 px wide, 136 px on phones), the role above the first name. First names only, no
  profile pages, no schema. Four across on desktop and tablet (4 + 4), two across on phones. Colours and
  fonts are this site's own.
- The eight people, in Andrea's order: Andrea (General Manager), Jessica, Alex and Darcee
  (Receptionists), Mya, Lily, Lauren and Sophie (Dental Assistants). Andrea wrote "Jess"; the site says
  "Jessica", to be confirmed with her.
- Photos: public/images/team/<first name>.webp, 400 x 400, cropped square around the head and shoulders
  from the photo behind each person's link, converted to sRGB (four arrived in Adobe RGB), with no camera
  or location data. Each photo was matched to its person by the link Andrea gave for that name, never by
  appearance. The originals are not in the repo.
- Alt text names the person and role, for example "Andrea, General Manager at The Cronulla Dentists".
  The practice sending the photos for the website is its approval to show these team members.
- The list lives in site.config.ts (`supportTeam`), the way Caringbah's does. It is not in the dashboard:
  to add, remove or reorder someone, edit that list and add the photo.
- site.config.ts also has an empty `teamPending` list and the About page can show a dentist from it
  (photo, name, role, and a bio once there is one). It is there for Dr Zoe and shows nothing yet.

Not changed
- The two dentists' cards, their photos, bios and schema. The dashboard and the database: this release
  makes no content update, so a second build changes nothing and a rollback has nothing to put back.
- /dental-anxiety/ (the APE page), including its own "Alex" and "Lauren", who are not linked to the new
  block. Every other page, the menus, the homepage and the photo shoot photos.

Waiting on the practice
- Dr Lorna Gladwin's new headshot and Dr Zoe's photo. Andrea asked for both ("add the updated photos for
  Ram, Lorna and add Zoe"), but these two photos have not reached us, so Dr Lorna keeps her current
  photo and Dr Zoe is not on the site yet. No placeholder is shown for either.
- Dr Ram Nathwani's updated photo: no link was sent. He keeps his current photo.
- Dr Zoe's full name, credentials and AHPRA registration, and her bio.
- That "Jess" is Jessica.
- The combined two-portrait photo at the top of /about/ still shows both dentists' current headshots. It
  can be remade once both new headshots are in.
- The uniforms in the photos carry The Caringbah Dentists logo. The crops are head and shoulders, which
  keeps it out of frame in all eight.

Checks: tsc, a clean build with no warnings, qa:banned, qa:ape, a crawl of every page, /about/ at 1440,
768 and 390 wide, and /dental-anxiety/ compared with v2.9.2.

## 2.9.2 – 15 Dec 2026: every Services menu photo matches its service, and three team and practice photos

An update to the existing repo, on top of v2.9.1 (live since the evening of 15 Dec). Three more requests
from Rowayne on 15 Dec:

1. "The menu images are all irrelevant with its services, revert back to the old photos", and "change
   the children's dentistry and the practice photos as well".
   - General dentistry, Children's dentistry and Kids gap-free dentistry show their v2.8.0 photo and
     alt text again, and so do the General and Children's tiles (Services page). With the sixteen pages
     and six tiles in 2.9.1, that is every service page: nineteen pages and eight tiles. Files are back
     at public/images/services/<page>.jpg and public/images/tiles/<page>.jpg.
   - Still on a practice photo: Finances (hallway), Payment plans (front windows) and the emergency
     dentist page, which is switched off and whose old image was a placeholder card.
2. "Replace image here with this photo": the homepage section "Why We Opened in Cronulla" shows the team
   at the front door, under the sign (shoot photo THECRONULLADENTISTS4265,
   public/images/practice/team-at-the-front-door.webp). It replaced the two dentists' portraits in that
   section only. The About page keeps the portraits, because its caption names the two dentists.
3. "Photos here on the menu change as well": in the About menu, "The practice" shows a treatment room
   with the practice logo on the screen (MAA_1025, menu-the-practice.webp) and "Meet the team" shows
   the team photo (THECRONULLADENTISTS4285, menu-meet-the-team.webp).

New photos are WebP, cropped 4:3 from the originals, with no camera or location data. Nobody is named in
the two team photos: both show the same third team member as the banner, who the practice has not
confirmed yet. Alt text: "The Cronulla Dentists team at the front door of the practice, under the sign",
"The Cronulla Dentists team outside the practice", "A treatment room at The Cronulla Dentists, with the
practice logo on the screen".

Dashboard
- restoreTreatmentPhotos() (2.9.1) now covers the three extra pages and two extra tiles: their slots
  move back to the service photo on the next production build, once, only where a slot is exactly as
  v2.9.0 left it.
- applyHomeTeamPhoto(): the home page's note photo slot moves to the front door photo, once, only while
  it still holds the portraits with their original alt text and no uploaded photo.
- A preview build changes nothing in the dashboard and still shows the new photos.
- The practice photos that came off the service pages stay in public/images/practice/ and in the Media
  library.
- Undo: `push-cronulla-v2.9.2.sh rollback` publishes the release that was live before, with a fix that
  moves the home page note photo slot back to the portraits. That release's own update moves the
  service page slots forward again.

Not changed: layout, wording, the tile design, SEO, URLs, hours, the team list, the APE page.

## 2.9.1 – 15 Dec 2026: treatment photos back on the treatment pages and tiles

An update to the existing repo, on top of v2.9.0 (which is live). Rowayne asked for the stock photos to
be replaced by the shoot photos and for building shots through the site. He did not ask for treatment
pages to show unrelated photos: v2.9.0 put the X-ray unit on Root Canal Therapy, the plant wall on
Cosmetic Dentistry, handpieces on Periodontal Treatment, and so on.

Photos
- Sixteen treatment pages show their v2.8.0 treatment photo and alt text again: root canal therapy,
  wisdom teeth removal, crowns and bridges, cosmetic dentistry, veneers, teeth whitening, periodontal
  treatment, gum disease treatment, gingivitis, tooth coloured fillings, restorative dentistry, dentures,
  mouth and night guards, dental implants, anti-snoring and sleep apnoea, hygiene treatments. Files are
  back at public/images/services/<page>.jpg, same names and paths as before.
- Their six tiles (homepage and Services page) are back too: root canal therapy, wisdom teeth removal,
  crowns and bridges, cosmetic dentistry, periodontal treatment, tooth coloured fillings
  (public/images/tiles/<page>.jpg).
- Kept from v2.9.0: the practice's treatment-room photos on General dentistry, Children's dentistry and
  Kids gap-free dentistry and their tiles; the banner; the building shots on Home, Contact, Parking,
  About, Finances and Payment plans; the hallway and treatment-room bands; the share image; the design;
  the Media Library screen.
- Not put back: the emergency dentist page and tile. Their v2.8.0 image is a placeholder card, not a
  photo, and the page is switched off (site.config emergency: false). They keep the practice photo.
- One alt text is not the v2.8.0 wording: the cosmetic dentistry tile read "Lady smiling after a
  cosmetic surgery in Cronulla", which says a stock model had treatment. It now reads "Cosmetic
  Dentistry in Cronulla", the same as the page photo.
- The practice photos that were on those pages stay in public/images/practice/ and in the Media
  library, so the practice can still choose them.
- For GYA to review later: four of the restored stock photos show a smiling person on a treatment page
  (teeth whitening, dentures, cosmetic dentistry, wisdom teeth removal). Rowayne approved putting them
  back on 15 Dec 2026.

Dashboard
- cms/contentFixes.ts restoreTreatmentPhotos(): v2.9.0's update has already moved these slots to
  practice photos on the live database, so the next production build moves them back, once, and only
  where a slot is exactly as v2.9.0 left it (no uploaded photo, and the alt text v2.9.0 wrote). A slot
  the practice has changed is listed in the build log and left alone. A second build changes nothing.
- applyShootPhotos() no longer includes those pages, so a database v2.9.0 never touched keeps them on
  their treatment photos.
- A Vercel preview build still changes nothing in the database; cms/sync.ts shows the treatment photo
  for those slots when it reads the content.
- Undo: `push-cronulla-v2.9.1.sh rollback` publishes v2.9.0 again. Its own update moves the same slots
  forward to the practice photos on the next build.

Not changed: layout, wording, the tile design, SEO, URLs, hours, the team list, the APE page.

## 2.9.0 – 15 Dec 2026: the practice's own photos, new banner, a cleaner look

An update to the existing repo. The practice had a photo shoot (Canon R5, December 2026). Rowayne
(15 Dec): replace the stock images with the actual images including the banner, use building shots
through the site, and make the site cleaner. Goes to a preview branch first, then main once approved.

Photos
- Every stock photo is replaced by a photo from the shoot (public/images/practice/, WebP, cropped for its
  slot, encoded once, no camera or location data). lib/shoot-photos.ts lists each photo, its alt text and
  the stock photo it replaced.
- Homepage banner: the team outside the practice (file 4285, Rowayne's choice), alt "The Cronulla
  Dentists team outside the practice". Nobody is named in it: one of the three people is not confirmed.
- Building shots: the street front on the homepage welcome section and the Contact page, the sign and
  entrance on Parking, the hallway on the homepage, a treatment room on About, and the street front and
  sign as the default share image (og-default.jpg, which still said "Opening late November 2026").
- Service pages, their tiles and the Services menu show the practice: treatment rooms, instruments, the
  X-ray unit, the hallway, the living green wall. Each photo is used on at most two pages, with a
  different crop each time. Menu cards reuse the photo of the page they open.
- Kept: the dentists' own portraits (dentists.jpg, team-ram.jpg, team-lorna.jpg) and every Anxious
  Patient Experience photo (public/images/ape/, tiles/dental-anxiety.jpg). /dental-anxiety/ is unchanged.
- Held back, not on the site: photos showing reception staff, an unnamed clinician, or a person walking
  the hallway; three more team photos with the unconfirmed third person; and the front door photo, whose
  decal shows a dentist name and Friday hours that differ from the site.
- Deleted: public/images/cronulla-beach.jpg, welcome.jpg, menu-practice.jpg, team.jpg (unused), all of
  public/images/services/ and public/images/tiles/ except tiles/dental-anxiety.jpg, the stock masters in
  assets-source/, and components/ProviderCards.tsx (see Design).

Design (same brand, fonts, wording, page addresses, menu and booking flow)
- Homepage hero: the slides and practice hooks on the left, the team photo on the right, the booking card
  along the photo's lower edge. No overlay on the photo. The repeated Book online and Call pair in the
  hero is now one pair, in the card. On phones the photo comes first.
- One spacing scale for every section (--sp-y, --sp-x), wider side margins on desktop, shorter lines of
  body text, body text one weight heavier (Inter 400, was 300).
- One photo treatment: 20px corners, 4:3 or a wide band, one soft shadow. Treatment tiles show the whole
  photo with their words beneath it, where the words used to cover half the photo.
- One button shape (pill). Primary buttons are cyan with navy text (white on cyan failed AA contrast).
- Flat colour where there were gradients, glass blur and glow shadows: page headers, the navy band, cards,
  the booking card, the contact form card. The pulsing dot on the badge is still.
- Small cyan labels use a deeper cyan (--cyan-ink) so they pass AA on white and on every tint. "Closed"
  in the hours lists, the footer's small print and the partner strip are darker (or lighter on navy) for
  the same reason. Headline accents keep the brand cyan, which is below AA on white, as on the live site.
- Text over a photo sits on a shade behind the words only (the address on the phone banner, the About
  dentists caption). Both measure above 4.5:1 at every width; the About caption shade was strengthened
  because its two-line version at 320px fell to 3.2:1.
- The four homepage promises are numbered 01 to 04 without icon tiles.
- DentiCare, HICAPS and the sister practice appear once, in a strip under the hero. They used to appear
  as two cards there and again as a strip above the footer.

Dashboard
- cms/contentFixes.ts applyShootPhotos(): on the next build, every photo slot stored in the dashboard
  that still holds a stock photo moves to the photo that replaced it, with its alt text, once. A slot
  with a photo uploaded in the dashboard is never touched. A second build changes nothing.
- seedShootMedia(): adds 28 practice photos to the Media library, once (file names start tcd-practice-).
- A Vercel preview build (VERCEL_ENV=preview) changes nothing in the database: cms/sync.ts shows the new
  photo wherever a slot still holds a stock path, so the preview looks right while the live site keeps
  reading the same data.
- Fixed: the dashboard's Media Library screen (/admin/media) was missing from the repo. .gitignore had
  `media` without a leading slash, which is meant for the local uploads folder but also matched the
  screen's own folder, so its page file was never committed and the sidebar link led to a 404. The page
  file is back and .gitignore now says `/media` and `/out`. Photo slots on pages were not affected.
- No database migration.
- Undo: `push-cronulla-v2.9.0.sh rollback` publishes v2.8.1, which is v2.8.0 plus a fix that moves the
  same slots back to the stock photos. Library photos stay.

Not changed: all wording, SEO titles and descriptions, URLs, hours (Friday 7am to 3pm), the team list,
GTM and GA4, the APE banner dates, NIB (still off).

## 2.8.0 – 1 Dec 2026: Now open

The practice is open, so the site now says "Now open" instead of "Opening late November 2026".

- Practice status switched from "Before opening" to "Open" (site.config.ts default, and once in the
  dashboard's Site Settings on the next build via cms/contentFixes.ts applyNowOpen()). Open mode was
  already built in, so this one switch changes the homepage badge and booking card, the footer, the
  dentists photo caption and the contact page wording, and hides the pre-opening screen-reader line.
- Booking band on pages that have no band text of their own (Services, Contact, Blog, About and the
  other general pages) now reads "Now open on Cronulla Street. Book online or give us a call." It
  previously fell back to "Opening late November 2026. Book online now or give us a call."
- Homepage badge "Now open · Taking new patients"; footer "Now open and taking new patients."
- The build log lists any page in the dashboard whose own wording still talks about opening, so it can
  be tidied in the dashboard. Nothing is changed automatically there.
- To switch back (not expected): Site Settings > Practice status > Before opening.

## 2.7.0 – 24 Nov 2026: the APE page identical to the APE website

An update to the existing repo. Dr Lorna Gladwin (23 Nov) asked for the APE page here to match the APE
website; Rowayne's instruction (24 Nov): identical. Built from the APE source pack of 24 Nov 2026
(APE website v1.14.0), which is now the source of truth for this page.

- /dental-anxiety/: between this site's header and footer there are only the 16 sections of the APE
  home page, in the APE order, with the APE wording (content/ape.json is the pack's ape-page.json,
  unchanged), the pack's photos at the APE crops and sizes (800, 1400 and 2400 px), the APE styles
  re-ported from the pack's stylesheet (app/ape.css) and the same elements, classes, scroll reveals,
  "Read more" and FAQ viewer as the APE page (components/ape/ApeTemplate.tsx, ApeBehaviour.tsx).
- New on the page: Alex Loupos and Lauren Bright in Meet the team, as on the APE website (switch
  "Show Alex and Lauren on the APE page" in Site Settings > APE promotion, on); "Read more" on the
  three bios; the FAQ question list with one open answer, arrows and the "1 / 11" counter; and
  section 16, the APE website's footer details and disclaimer (id="ape-contact"), where both "Reach out
  to Alex" buttons now land (they went to /contact/).
- Removed from the page: the breadcrumb line, the location line under the closing Book Now (the same
  details are in section 16), the separate disclaimer strip and the hidden "Back to all services" link.
  The practice's own dental anxiety copy stays in the dashboard, switched off for this page
  (site.config.ts `ape.practiceCopy: false`).
- The five differences from the APE website, all on purpose: this site's header and footer; the page's
  own URL, title, description and H1 ("Dental Anxiety in Cronulla", one small line above the hero's
  small heading, with the hero question as an h2 in the APE h1 look); Book Now to the APE booking page
  with utm_content=ape-page in a new tab; "Reach out to Alex" to #ape-contact and "Discover the
  Experience" to #intro; no "Opening special" ribbon, FAQ note or pop-up.
- Elsewhere: the About menu APE card and the page photo use the pack's armchair files; the Book online
  pop-up shows the real rounded APE logo (was a stand-in); the share image alt text is the armchair
  alt, now also sent with the X/Twitter card (lib/meta.ts, only for a page with its own share image). Fonts: the six files the APE site serves (three unused weights removed).
- Dashboard: migration 20261124_011410_ape_team adds the new switch (additive, on by default, safe
  to run twice). cms/contentFixes.ts moves the stored page photo to the pack's file name, once.
- New check: `npm run qa:ape` (scripts/ape/tools/check-ape-match.mjs with scripts/ape/expected-text.json,
  both from the pack) compares the built page with the APE wording, photos and alt text.
- Deleted: public/images/ape/ape-armchair-corner.webp, ape-candle-book.webp, ape-textured-napkin.webp,
  ape-toothbrushes-eucalyptus.webp and team-lorna-gladwin.webp (replaced by the pack's files), and
  components/ape/fonts/playfair-display-latin-500-italic, -600-normal and -600-italic.woff2.
- Not changed: "Opening late November 2026" elsewhere on the site, the homepage banner, the pop-up
  wording and dates, the 15 and over switch (off).

## 2.6.2 – 23 Nov 2026: /dental-anxiety/ matches the APE website

Dr Lorna Gladwin (phone, 23 Nov 2026): the Cronulla APE page mentions things that are not on the APE
website and its images are old. Every section was compared with the live APE site (v1.13.0).

- The APE sections were already word for word and photo for photo with the APE site (v2.6.0/2.6.1).
  One crop corrected: the "Our approach" photo (textured napkin) now sits at 50% 62%, as on the APE site.
- Removed from the page (Cronulla only, not on the APE site): the "You are not alone in this" Cronulla
  copy, the five numbered "in detail" sections, the Cronulla booking strip ("Opening late November 2026.
  Book online now or give us a call", address, hours, Book online and Call buttons) and Related
  treatments. The page's own H1, title, description, URL, canonical and schema stay. The APE site's
  closing section ("When you are ready", Book Now to the APE booking page, utm_content=ape-page) is the
  last section, as on the APE site. Book online and Call stay in the header and footer.
- One line under that closing Book Now says where APE appointments are held, in the APE site's own
  wording: "The Cronulla Dentists, 13 Cronulla Street, Cronulla NSW 2230".
- Services page tile for the APE page: APE's armchair photo (tiles/dental-anxiety.jpg, 4:3 crop) with
  the APE site's alt text, instead of the old stock photo. The page photo field is also the armchair.
  Deleted: services/dental-anxiety-cronulla.jpg and tiles/dental-anxiety-cronulla.jpg (no longer used).
- Dashboard: cms/contentFixes.ts (applyApePhotos) swaps the old tile and page photos stored in the
  dashboard on the next build, once; a photo uploaded in the dashboard is left alone and reported.
- "Opening late November 2026" elsewhere on the site is unchanged (waiting for the opening date).

## 2.6.1 – 23 Nov 2026: v2.6.0 plus Dr Lorna Gladwin shown as Associate Dentist

The APE update (2.6.0, below) together with the 2.5.1 correction, so it can go up after 2.5.1 or on
its own in place of both.

## 2.5.1 – 23 Nov 2026: Dr Lorna Gladwin shown as Associate Dentist

Alex (23 Nov 2026): Dr Lorna is an associate dentist at The Cronulla Dentists, not a principal
alongside Dr Ram.

- Her role is now "Associate Dentist" (About page team card and the Person schema). site.config.ts
  default updated.
- Homepage and About page: "The practice is led by Dr Ram Nathwani and Dr Lorna Gladwin" is now "The
  practice is led by Principal Dentist Dr Ram Nathwani, and Dr Lorna Gladwin joins him as Associate
  Dentist." The rest of each paragraph is unchanged.
- The live wording lives in the dashboard database, so cms/contentFixes.ts (applyLornaAssociate)
  makes the same corrections there on the next build: her Team role, if it still says Principal, and
  the two sentences, if they still read as before. It runs once; later dashboard edits are kept, and
  any other wording that still puts her as a principal is reported in the build log.

## 2.6.0 – 19 Nov 2026: APE sections in the current APE style

Dr Lorna Gladwin's email of 19 Nov 2026: "update the APE bits ... as they are the old style". The APE
parts of this site were built from the APE website as it was on 15 Oct (v1.2.5); they now match the
current APE website (v1.12.0 content plus the v1.13.0 changes).

- /dental-anxiety/ APE sections: stylesheet re-ported from the current APE site (app/ape.css, only the
  rules this page uses), copy brought up to date word for word (content/ape.json): intro heading
  "The Anxious Patient Experience™ (APE)", two more nervous-system items ("People you don’t know",
  "Lack of control"), the approach text as one paragraph, "Health fund rebates are available." in the
  cost answer, "Alex, our APE Lead, is happy to talk it through with you." / "Reach out to Alex". The
  "What if your dental care..." band is now a two-tone quote with no photo, as on the APE site.
- Photos: only APE's own four (armchair corner, candle and book, textured napkin, toothbrushes and
  eucalyptus) plus Dr Lorna's current portrait. Removed the stock photos of faces and the old images:
  home-hero-calm-smile, home-heart-aligner-smile, toothpaste-smile, understanding-approach-braces-smile,
  brushing-demo, social-share.jpg, ape-logo.webp. The hands photo the APE site dropped is not used.
  The Cronulla block on the page no longer shows a photo. Share image: APE's armchair image.
- Book Now buttons on /dental-anxiety/ now carry utm_content=ape-page (still open the APE booking page
  in a new tab). The About menu's APE card uses the armchair photo.
- APE fonts (Playfair Display, Figtree) are no longer preloaded, like the launch banner's Figtree.
- Book online pop-up: the APE panel's logo is now the rounded APE logo at 48 px. Wording, dates,
  switches and tracking unchanged; the banner is unchanged.
- New switch "Show the 15 and over line" (Site Settings > APE promotion, off): shows "The Anxious
  Patient Experience is for patients aged 15 and over. Patients under 18 need a parent or guardian's
  name to book." next to the first and last Book Now on /dental-anxiety/. Waiting for Lorna's approval.
  Migration 20261119_070119_ape_age_line (additive, off by default, safe to run twice).
- House rule, no em dashes: the 106 left in the repo (code comments, IMAGES-NEEDED.md, the dashboard's
  empty-field placeholder) are now commas, colons or hyphens. Two of them reached the pages: the
  DentiCare and HICAPS logo alt text ("DentiCare: Payment plans", "HICAPS: Claim on the spot") and the
  schema description ("The Cronulla Dentists, a new dental practice at 13 Cronulla Street..."). Nothing
  else on the site changes.

## 2.5.0 – 18 Nov 2026: APE launch banner and Book Now panel

Dr Lorna Gladwin's email of 18 Nov 2026: promote The Anxious Patient Experience (APE) around its
opening at The Cronulla Dentists on 2 December 2026.

- APE links now use the live domain: site.config.ts `ape.url` https://theanxiouspatientexperience.com.au/
  and `ape.bookUrl` .../book-now/ (were the vercel.app address). This changes the three Book Now
  buttons on /dental-anxiety/. The menu link and the homepage "Nervous patients welcome" link stay on
  /dental-anxiety/ (this site).
- Homepage only: a slim APE banner above the header (navy #284858, cream text, #D2B490 button,
  Figtree), linking to the APE homepage with utm_content=banner. Dismissible for 7 days per browser,
  gentle fade (none with reduced motion), height reserved before first paint, menu sits under it and
  slides back as it scrolls away. Shorter text and button on phones.
- Book online location pop-up: an APE panel after the two location choices, with Lorna's wording
  (her "The Cronulla Dentist" corrected to "The Cronulla Dentists") ending "opening 2 December at The
  Cronulla Dentists." before 2 December and "now available at The Cronulla Dentists." from it (Sydney
  time), and a "Find out more and book" button to the APE homepage with utm_content=book-now-tab.
  The location choices, their order and their links are unchanged, and they still get the focus.
- Both run from 18 Nov to 16 Dec 2026 inclusive, checked in the visitor's browser so they stop on
  their own. Clicks push `ape_promo_click` with `placement` to the GTM dataLayer (no new tags).
- Dashboard: new Site Settings tab "APE promotion" (both the /admin dashboard and /cms) with the two
  on/off switches, start, end and APE opening dates, link and all wording. Migration
  20261118_004913_ape_promo adds the fields and fills the existing settings row once with the launch
  values; later edits in the dashboard are kept.
- New: lib/apePromo.ts, components/ape/ApePromoBanner.tsx, components/ape/promoFont.ts (Figtree, not
  preloaded on other pages).

## 2.4.1 – 11 Nov 2026: Google Search Console verification file

- Added public/google4e7c6f675ceaec49.html, Google's HTML verification file, exactly as issued (one
  line, trailing newline). Served as a plain 200 at /google4e7c6f675ceaec49.html: the middleware lets
  file paths through untouched and Next serves public files before the [slug] route.
- The file must stay for good: Google re-checks it and removing it unverifies the property.
  scripts/check-verification.mjs now runs at the start of every build and as
  `npm run qa:verification`, and fails if the file is missing or its content changes.
- Not added to the sitemap. GTM GTM-TNWQ82NH, GA4 and everything else unchanged.

## 2.4.0 – 5 Nov 2026: Google Tag Manager

- Google Tag Manager container GTM-TNWQ82NH added (Brian, Google Ads, 4 Nov 2026), using the shorter
  snippet Google now issues for new containers, as the first thing inside <head> on every page
  (components/Gtm.tsx, app/(frontend)/layout.tsx). The noscript fallback after <body> is kept.
- The live value comes from the dashboard (Site Settings > Tracking), which was blank, so
  cms/contentFixes.ts fills that field with GTM-TNWQ82NH on the next build when it is empty. The repo
  default in site.config.ts is set to the same ID.
- GA4 (G-XDZHHZLVYL) still loads directly as before. If the GTM container also fires GA4 for that ID,
  clear the GA4 field in Site Settings > Tracking and Publish, or page views are counted twice.
- Carried into this release (prepared 23 Oct 2026, never pushed): the Services page Dental Anxiety card
  now has a photo (public/images/tiles/dental-anxiety.jpg, alt text in lib/image-alt.ts; it was broken
  after the page moved to /dental-anxiety/), and the Questions section on the APE page is centred under
  its heading (app/ape.css).

## 2.3.0 – 23 Oct 2026: The Anxious Patient Experience page

New page at /dental-anxiety/ for The Anxious Patient Experience(TM) (APE), Dr Lorna Gladwin's dental
anxiety pathway, built from the APE website build v1.2.5 (15 Oct 2026).

- The page is the APE homepage rebuilt inside this site: same sections in the same order, the APE wording
  word for word (content/ape.json, trademark kept), the APE stylesheet ported with an `ape-` prefix and
  scoped to the page (app/ape.css, generated by scripts/port-ape-css.py), the APE photos copied locally
  (public/images/ape/) and the APE fonts self-hosted (components/ape/fonts, Playfair Display + Figtree).
  Nothing outside the page is affected.
- The practice's own dental anxiety copy (eyebrow, heading, hook, body, photo) and the numbered "in detail"
  sections sit between the APE "Book Now" quote band and "Meet the team", and stay editable in the dashboard
  like any other service page. The APE wording itself is fixed in the repo (it is a trademarked programme).
- The old page /dental-anxiety-cronulla/ is renamed to /dental-anxiety/ (slug, route, SEO title and
  description), with a permanent redirect from the old address. cms/contentFixes.ts applies the same rename
  and relinks the internal links in the dashboard database on the next build, once and idempotently.
- SEO: title "Dental Anxiety and Phobia | Trustable Dentist in Sutherland Shire", new meta description,
  FAQPage schema from the 11 APE questions, sitemap entry /dental-anxiety/.
- Navigation: "The Anxious Patient Experience" in the top menu after Contact (before the phone number and
  Book online), first after Home in the mobile menu, an APE image card in the About panel (replacing the
  "Nervous patients" card), "Dental Anxiety" under General & Children in the grouped services list, and an
  APE link in the footer Patients column. Desktop menu spacing tightened so the longer label fits at 1100px+.
- "Book Now" buttons open the APE website's booking page (site.config `ape.bookUrl`); "Talk to Alex" goes
  to the practice contact page.
- Only Dr Lorna Gladwin is listed under "Meet the team": the APE build marks its other two team cards as
  placeholders (no photo, "Bio coming soon"), so they are left out until the client supplies them.
- Housekeeping: three em dashes removed from components/Nav.tsx (one in the About panel footer line).

## 2.2.4 – 23 Oct 2026: nib removed

23 Oct 2026: NIB removed per client request, pending NIB provider approval. Reinstate when confirmed.

- Ram (Principal Dentist, email 23 Oct 2026): the Cronulla practice has applied to be an nib provider
  but is not approved yet, so nib comes off the website in case the application is unsuccessful.
  Cronulla only; the Caringbah site is a separate repo and is untouched. No other health fund, payment
  option or content changed.
- Home: the nib card is gone from the provider cards (DentiCare and HICAPS now sit as two centred cards;
  the grid sizes itself to the number of cards) and from the partner strip near the footer.
- Finances: meta description and the health funds paragraph no longer mention nib. Contact and Dental
  implants: the nib sentence fragment is removed; the HICAPS and DentiCare wording is unchanged.
- Logo files deleted: public/images/providers/nib.png, assets-source/providers/nib-original.png.
- Site Settings default payment lines and the dashboard help text no longer mention nib.
- The live wording is in the dashboard database, so cms/contentFixes.ts applies the same removals to
  the database on the next build (before the content pull) and logs anything it could not match.
- scripts/check-banned.mjs now fails on "nib" in any rendered page, so it cannot come back by accident.

To reinstate once approved: delete the 'nib' line in scripts/check-banned.mjs and NIB_RULES in
cms/contentFixes.ts, restore the two logo files and lib/providers.ts / the content files from the 2.2.3
commit, then put the wording back in the dashboard (Pages: Home, Finances, Contact, Dental implants;
Site Settings > Booking and payment) and Publish website.

## 2.2.3 – 28 September 2026: form emails

- Every form submission is always emailed to reception@thecronulladentists.com.au and
  rowayne@gyaclients.com (fixed in lib/relay.ts, ALWAYS_NOTIFY), plus anyone in NOTIFY_EMAIL. Addresses are
  trimmed, lower-cased, checked and de-duplicated. Rowayne, 28 Sep 2026.
- Reply-To on the notification email is the visitor, so reception can reply straight from the inbox.
- When there is no SmileOx intake address, a failed notification now counts as a failed send (the visitor
  sees the error, Enquiries shows "failed") instead of reporting success.
- docs/EMAIL-FORMS-SETUP.md: SMTP2GO domain verification, API key, Vercel settings, test and
  troubleshooting. README forms section updated; the stale VERCEL-ENV-VARIABLES.txt reference removed.

## 2.2.2 – 28 September 2026: sign-in rescue

- If the dashboard password is lost (the dashboard cannot email a reset link yet): set ADMIN_EMAIL and
  ADMIN_PASSWORD in Vercel (Production, Secret), redeploy, and sign in at /admin with exactly those. The
  account is created, or its password reset, made admin and unlocked. Delete ADMIN_PASSWORD afterwards and
  redeploy (or Publish website) to switch it off. app/api/ensure-admin/route.ts, same as Footscray.

## 2.2.1 – 28 September 2026: first-account screen closed

- The dashboard login no longer shows "No accounts yet, create the first admin at /cms" (Rowayne, after
  seeing it on the live site).
- Payload's public "create first user" is closed: /cms/create-first-user returns 404 and any account
  creation without a signed-in admin is refused (cms/collections/Users.ts, middleware.ts). Admins still add
  accounts under Users; GYA's scripts are unaffected. For a brand-new site set ALLOW_FIRST_USER=true in
  Vercel, create the first account at /cms, then delete the variable and redeploy.

## 2.2.0 – 28 September 2026: visual page editor (Coastal / Footscray style)

- Pages > a page now opens a visual editor like the Coastal Dental and Footscray dashboards: top bar
  (Pages, page name, Desktop / Mobile, save state, View, Publish website, Save changes), the real page
  on the left, and Content / SEO / Sections tabs on the right. Rowayne's feedback, 28 Sep 2026.
- Click any wording on the page and type over it. Wording the design reshapes (capitals, a coloured
  word, the bold lead-in cards in service pages) is selected on click and edited in the side panel.
  Click a photo to swap it (library or upload) and edit its alt text. Links and forms do nothing while
  editing.
- Side-panel edits show on the page straight away; structural changes (adding, removing or reordering
  sections, new photos) re-render the page in the background with the unsaved draft and swap it in at
  the same scroll position.
- Sections tab: the page top to bottom, click to jump; the page's own section list (service "In detail"
  sections, information page sections) can be dragged, added and removed; page settings live here.
- New logged-in route /edit-preview/<id>/ renders the page from the dashboard (saved, or the draft with
  ?draft=1 stored as the user's Payload preference). 404 for anyone not signed in, noindex, disallowed in
  robots.txt, GA4 and Meta Pixel switched off on it. components/EditorBridge.tsx loads only there.
- Home, Services and Contact templates moved to components/templates/ so a draft can be rendered. Home
  headings (page heading, welcome heading, payment band and note headings) now read from their dashboard
  fields instead of fixed text, so editing them changes the site. Rendered HTML of all 30 public pages
  is unchanged (compared file by file, from files and from a freshly imported database).
- Choosing a new library photo for a slot now takes that photo's alt text.

## 2.1.2 – 28 September 2026: Book online asks which location

- Clicking any Book online button or link (nav, mobile bar, CTA bands, links in the copy) now opens a
  "Select your location" pop-up: The Cronulla Dentists or The Caringbah Dentists, each opening its own
  Core Practice booking page in a new tab. Client request, 28 Sep 2026.
- Caringbah link: https://www.corepractice.is/practices/tcd/the-caringbah-dentists (same Core Practice
  account as Cronulla). Confirm with the practice.
- Buttons are unchanged underneath (they still point at the Cronulla booking page), so without JavaScript,
  or with the pop-up switched off, Book online goes straight to Cronulla as before. Ctrl/Cmd-click skips it.
- The pop-up is only rendered after a click, so the Caringbah address is not part of any page's visible
  HTML (no local-search confusion) and no Caringbah phone number is shown. Rendered HTML of all 31 pages
  is unchanged.
- Dashboard: Site Settings > Booking and payment has an on/off switch and the list of locations (name,
  address, booking link, note), drag to reorder. Migration 20260928_booking_locations.
- GA4 events book_online_click and book_online_location (with the practice chosen).

## 2.1.1 – 28 September 2026: preview fix and terminal deploy script

- Payload no longer uses the live domain as its server URL on Vercel previews (VERCEL_ENV=preview), so
  /cms first-account setup, sign-in and Import work on the `cms` preview even with NEXT_PUBLIC_SERVER_URL
  set to the live domain. Production is unchanged.
- scripts/push-to-github.sh: stage (zip to the `cms` branch, shows removed files, asks first), promote
  (fast-forward `main` to the tested `cms` commit, refuses if `main` moved), rollback, status.

## 2.1.0 – 28 September 2026: WordPress-style client dashboard

- New dashboard at /admin built for the practice (app/(dashboard) + dashboard/), matching the Coastal
  Dental standard: navy sidebar with Dashboard, Pages, Blog Posts, Media Library, Team, Enquiries, SEO,
  Site Settings, and Redirects + Users for GYA admins; top bar with View site and the signed-in user.
- Dashboard home: welcome, changes-waiting notice with Publish website, quick actions, latest enquiries,
  recently edited pages. Import / Reset from files for admins.
- Pages: each page opens as numbered, collapsed sections in page order; drag-to-reorder for detail
  sections, paragraphs, tiles, cards and slides; every photo slot has Choose from library / Upload plus
  alt text; SEO tab with character counters, Google-style snippet, share image, canonical and noindex;
  View page link.
- Blog Posts: TipTap editor (headings, lists, links, quotes, inline photos), featured image, categories,
  author, date, slug, per-post SEO and share image, draft / publish / unpublish / delete, AHPRA reminder.
  Article bodies are now sanitised HTML (allow-list) instead of Lexical JSON.
- Media Library: grid, multi-upload, edit alt text, replace a photo everywhere it is used, delete.
- Team: reorder, hide, add, edit (photo, bio, qualifications, AHPRA number). Bios seeded from the About
  page copy; the About page team cards now render from Team.
- Enquiries: list with filters, detail with notes and Followed up, CSV export (/api/enquiries-export.csv).
- SEO overview of every page with Good / Short / Too long flags; site-wide defaults.
- Site Settings in one place with tabs; Brand tab adds logo and two colour overrides; tracking IDs are
  admin-only at field level.
- Payload's own admin moved from /admin to /cms (GYA admins only).
- Migration 20260928_dashboard_fields: posts.body -> text, pages.canonical, team.bio + hidden,
  site_settings.colours, posts.og_image.
- Verified: HTML of all 31 pages identical between the file-based build and the database build, and
  identical to 2.0 (ignoring bundle chunk tags); pixel diffs at the noise floor on six pages at 1280 and 390.

## 2.0.0 – 25 September 2026: client dashboard

- Client dashboard added at /admin (Payload CMS 3.90, Neon Postgres, Vercel Blob). See README-CMS.md.
- Editable from the dashboard: every page's wording, photos and alt text, per-page SEO (title, description,
  share image, noindex), site settings (details, hours, booking link, feature switches, tracking IDs),
  team, blog articles, redirects. Drag-and-drop reordering of sections and copy blocks.
- Enquiries collection: every contact/EOI form submission is stored as well as emailed.
- Blog: /blog/ index and /blog/<slug>/ articles in the site's design, appearing only once an article is
  published (footer link and sitemap entries included).
- Publish flow: Save in the dashboard, then "Publish website" triggers a Vercel rebuild (PUBLISH_HOOK_URL).
  The build pulls dashboard content into /content before building, so the public site stays static.
- Next.js 14 -> 15.4.11, React 18 -> 19. Public routes moved into app/(frontend); Payload routes in
  app/(payload). Trailing-slash redirect handled in middleware.ts so /admin and /api are unaffected.
- Meta Pixel slot added to site settings (loads only when an ID is set). robots.txt now disallows /admin/.
- Custom 404 page now covers deep paths too.
- No change to the rendered public pages: body HTML, meta tags and JSON-LD verified identical to 1.x.

## 1.x – August to September 2026

- 24 Sep: SEO brief v1.1: image alt text sitewide and Person schema on /about/.
- 22 Sep: Tuesday hours 8am to 5pm.
- 21 Sep: online booking (Core Practice) replaces expression of interest; sticky mobile Book/Call bar;
  no-gap kids hero slide; image swaps; desktop menu fix; contact form verified.
- 17 Sep: GA4 inlined; fresh private repo; SMTP2GO relay hardening.
- Aug: full 29-page site build from the client copy doc.
